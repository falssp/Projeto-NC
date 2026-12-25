/* Núcleo do Dicionário Comparador: recebe {name,hidden,rows,colors} por aba e devolve a análise + o Excel.
   Sem dados embutidos; roda no navegador e no Node. */
(function (root) {
  'use strict';
  var SCOPE = { igual: 'Iguais', dif: 'Diferentes', unico: 'Só em uma aba', fora: 'Riscado no Dicionário' };
  var LEVEL = /^(campaign|line-item|ad-group|ad-name)/i;

  function clean(v) { return v == null ? '' : String(v).trim(); }

  function avg(list) { return list.length ? list.join('').length / list.length : 0; }

  function stem(n) { return n.toLowerCase().replace(/\([^)]*\)/g, '').replace(/short|[^a-z0-9ç]/g, ''); }
  function isShortOf(name, other) {
    if (/^campaign-name$/i.test(name)) return /^campaign-id$/i.test(other);
    return !/short/i.test(name) && /short/i.test(other) && stem(name) === stem(other);
  }
  function label(f) { return f.short ? f.name + ' + ' + f.short : f.name; }
  /* nome sem sigla, sigla sem nome, nome com duas siglas, sigla em dois nomes */
  function check(tabs, fields) {
    var found = new Map();
    function add(f, what, detail, tab) {
      var key = JSON.stringify([label(f), what, detail]);
      if (!found.has(key)) found.set(key, { field: label(f), what: what, detail: detail, tabs: [] });
      if (found.get(key).tabs.indexOf(tab) < 0) found.get(key).tabs.push(tab);
    }
    fields.forEach(function (f) {
      if (!f.short || f.scope === 'fora') return;
      f.entries.forEach(function (e) {
        var byName = new Map(), bySigla = new Map();
        e.values.forEach(function (r) {
          if (!r[1]) return add(f, 'Nome sem sigla', r[0], e.tab);
          if (!r[0]) return add(f, 'Sigla sem nome', r[1], e.tab);
          [[byName, r[0], r[1]], [bySigla, r[1], r[0]]].forEach(function (m) {
            var k = norm([m[1]]);
            if (!m[0].has(k)) m[0].set(k, { key: m[1], other: new Map() });
            m[0].get(k).other.set(norm([m[2]]), m[2]);
          });
        });
        byName.forEach(function (v) { if (v.other.size > 1) add(f, 'Mesmo nome, siglas diferentes', v.key + ' → ' + Array.from(v.other.values()).join(' / '), e.tab); });
        bySigla.forEach(function (v) { if (v.other.size > 1) add(f, 'Mesma sigla, nomes diferentes', v.key + ' ← ' + Array.from(v.other.values()).join(' / '), e.tab); });
      });
    });
    return Array.from(found.values());
  }

  /* comparação: maiúscula, acento e hífen no lugar de espaço não contam (a grafia original fica guardada em "Grafias") */
  function norm(row) { return JSON.stringify(row.map(function (v) { return v.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/([a-z0-9])-(?=[a-z0-9])/g, '$1 '); })); }

  /* registra todas as grafias de cada linha e devolve a mais usada */
  function spellings(f) {
    var all = new Map();
    f.entries.forEach(function (e) {
      e.values.forEach(function (r) {
        var k = norm(r), exact = JSON.stringify(r);
        if (!all.has(k)) all.set(k, new Map());
        if (!all.get(k).has(exact)) all.get(k).set(exact, { row: r, tabs: [] });
        var x = all.get(k).get(exact);
        if (x.tabs.indexOf(e.tab) < 0) x.tabs.push(e.tab);
      });
    });
    f.variants = []; f.best = new Map();
    all.forEach(function (m, k) {
      var list = Array.from(m.values()).sort(function (a, b) { return b.tabs.length - a.tabs.length; });
      f.best.set(k, list[0].row);
      if (list.length > 1) f.variants.push(list);
    });
  }

  function diffText(f, total) {
    if (f.groups.length < 2) return '';
    var base = f.groups[0].keys;
    var show = function (keys) { return keys.slice(0, 3).map(function (k) { return f.best.get(k).join(' = '); }).join(', ') + (keys.length > 3 ? '…' : ''); };
    return f.groups.slice(1).map(function (g, i) {
      var more = Array.from(g.keys).filter(function (k) { return !base.has(k); });
      var less = Array.from(base).filter(function (k) { return !g.keys.has(k); });
      return 'V' + (i + 2) + ' (' + where(g.tabs, total) + ') comparada com a V1: ' +
        [more.length ? 'tem ' + more.length + ' a mais (' + show(more) + ')' : '', less.length ? 'não tem ' + less.length + ' (' + show(less) + ')' : ''].filter(Boolean).join('; ');
    }).join(' | ');
  }

  function parseTab(tab) {
    var rows = tab.rows, h = -1, i, j;
    for (i = 0; i < Math.min(rows.length, 30); i++) if (clean(rows[i] && rows[i][0]) === 'Country-Code') { h = i; break; }
    if (h < 0) return null;
    var structures = [];
    for (i = 0; i < h; i++) {
      var r = rows[i] || [], label = clean(r[0]);
      if (!LEVEL.test(label)) continue;
      var f = '';
      for (j = 1; j < r.length; j++) if (clean(r[j])) { f = clean(r[j]); break; }
      if (!f || /^atualizado/i.test(f)) f = '-';
      structures.push({ level: label, formula: f });
    }
    var cols = [], fields = [], seen = {};
    (rows[h] || []).forEach(function (raw, col) {
      var name = clean(raw).replace(/\s+/g, ' ');
      if (!name) return;
      var base = name, values = [];
      for (var k = h + 1; k < rows.length; k++) values.push(clean(rows[k] && rows[k][col]));
      var mean = avg(values.filter(Boolean));
      /* cabeçalho repetido na aba: se os valores são abreviações, é a coluna "Short" */
      if (seen[base]) {
        name = mean < 0.8 * seen[base].avg ? 'Short ' + base : base + ' (2ª coluna)';
        while (seen[name]) name += ' +';
      }
      seen[name] = { avg: mean };
      cols.push({ name: name, col: col, values: values, color: ((tab.colors || [])[col] || '').toLowerCase(), struck: !!(tab.strikes || [])[col] });
    });
    for (i = 0; i < cols.length; i++) {
      var c = cols[i], next = cols[i + 1], pair = next && next.col - c.col <= 2 && isShortOf(c.name, next.name) ? next : null;
      var list = [], has = new Set();
      for (j = 0; j < c.values.length; j++) {
        var row = pair ? [c.values[j], pair.values[j]] : [c.values[j]];
        var key = JSON.stringify(row);
        if (row.some(Boolean) && !has.has(key)) { has.add(key); list.push(row); }
      }
      fields.push({ name: c.name, short: pair ? pair.name : '', color: c.color, struck: c.struck, values: list });
      if (pair) i++;
    }
    return { name: tab.name, hidden: !!tab.hidden, structures: structures, fields: fields };
  }

  function analyze(tabs) {
    var parsed = tabs.map(parseTab).filter(Boolean), map = new Map();
    parsed.forEach(function (t) {
      t.fields.forEach(function (f, pos) {
        var id = label(f);
        if (!map.has(id)) map.set(id, { name: f.name, short: f.short, order: pos, entries: [], struck: false });
        if (f.struck) map.get(id).struck = true;
        map.get(id).entries.push({ tab: t.name, color: f.color, values: f.values });
      });
    });
    var fields = Array.from(map.values()).map(function (f) {
      var groups = new Map(), colors = [];
      spellings(f);
      f.entries.forEach(function (e) {
        var keys = new Set(e.values.map(norm)), key = JSON.stringify(Array.from(keys).sort());
        if (!groups.has(key)) groups.set(key, { tabs: [], keys: keys, values: Array.from(keys).map(function (k) { return f.best.get(k); }) });
        groups.get(key).tabs.push(e.tab);
        if (e.color && e.color !== '#ffffff' && colors.indexOf(e.color) < 0) colors.push(e.color);
      });
      f.groups = Array.from(groups.values()).sort(function (a, b) { return b.tabs.length - a.tabs.length; });
      f.colors = colors;
      f.color = colors[0] || '#ffffff';
      f.tabs = f.entries.map(function (e) { return e.tab; });
      f.scope = f.struck ? 'fora' : f.tabs.length === 1 ? 'unico' : f.groups.length === 1 ? 'igual' : 'dif';
      f.common = new Set(Array.from(f.groups[0].keys).filter(function (k) { return f.groups.every(function (g) { return g.keys.has(k); }); }));
      f.diff = diffText(f, parsed.length);
      return f;
    });
    var variants = [];
    fields.forEach(function (f) {
      if (f.scope === 'fora') return;
      f.variants.forEach(function (list, i) {
        list.forEach(function (x, j) { variants.push([label(f), String(i + 1), x.row.join(' = '), j ? 'outra grafia' : 'mais usada', where(x.tabs, parsed.length)]); });
      });
    });
    return { tabs: parsed, fields: fields, total: parsed.length, checks: check(parsed, fields), variants: variants };
  }

  var HOWTO = [
    'A cor (amarelo, laranja, vermelho, branco) é só a do cabeçalho no Dicionário.',
    'A tela Diferentes compara os VALORES das abas: um campo amarelo pode aparecer nela se a lista não for igual em todas.',
    'Maiúscula, acento e hífen no lugar de espaço não contam como diferença. Todas as grafias originais ficam listadas em Grafias, com as abas de cada uma.',
    'Amarelo em Diferentes pode ser lista própria de cada aba (como Position) ou algo a ajustar no Dicionário. Veja "O que muda".'
  ];

  var COLOR_NAMES = { '#ffff00': 'Amarelo', '#ff9900': 'Laranja', '#e06666': 'Vermelho', '#ffffff': 'Branco' };
  function colorName(c) { return COLOR_NAMES[c] || c; }
  function where(tabs, total) { return tabs.length === total ? 'Todas (' + total + ')' : tabs.join(', '); }

  /* glossário: linhas Campo, Descrição, Opções, Abreviações, Relação, Significado, Plataforma (Campo vazio herda) */
  function parseGlossary(rows) {
    var out = [], campo = '', desc = '';
    (rows || []).slice(1).forEach(function (r) {
      if (clean(r[0])) { campo = clean(r[0]); desc = clean(r[1]); }
      var line = [campo, clean(r[1]) || desc, clean(r[2]), clean(r[3]), clean(r[4]), clean(r[5]), clean(r[6])];
      if (campo && line.slice(2).some(Boolean)) out.push(line);
    });
    return out;
  }

  /* ---------- Excel ---------- */
  function argb(hex) { return 'FF' + hex.replace('#', '').toUpperCase(); }
  function fill(cell, hex) { cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: argb(hex) } }; }
  function head(cell, hex) {
    fill(cell, hex || '#003087');
    cell.font = { bold: true, color: { argb: (hex && hex !== '#003087') ? 'FF000000' : 'FFFFFFFF' } };
    cell.alignment = { vertical: 'top', wrapText: true };
    cell.border = { bottom: { style: 'thin', color: { argb: 'FF808080' } }, right: { style: 'thin', color: { argb: 'FFD0D0D0' } } };
  }
  function put(cell, v) { cell.value = String(v); } /* sempre texto: nada vira fórmula */

  function listSheet(wb, title, cols) {
    var ws = wb.addWorksheet(title, { views: [{ state: 'frozen', ySplit: 3 }] }), at = 1;
    cols.forEach(function (c) {
      var heads = c.heads, n = heads.length;
      heads.forEach(function (h, p) {
        ws.getColumn(at + p).width = Math.min(48, Math.max(p ? 14 : 24, h.length + 3));
        put(ws.getCell(1, at + p), h); head(ws.getCell(1, at + p), c.color);
      });
      if (n > 1) { ws.mergeCells(2, at, 2, at + n - 1); ws.mergeCells(3, at, 3, at + n - 1); }
      put(ws.getCell(2, at), c.sub); ws.getCell(2, at).font = { italic: true, size: 9 };
      ws.getCell(2, at).alignment = { wrapText: true, vertical: 'top' };
      put(ws.getCell(3, at), c.values.length + (c.values.length === 1 ? ' valor' : ' valores')); ws.getCell(3, at).font = { size: 9, color: { argb: 'FF808080' } };
      c.values.forEach(function (r, k) {
        var odd = c.common && !c.common.has(norm(r));
        r.forEach(function (v, p) { var cell = ws.getCell(4 + k, at + p); put(cell, v); if (odd) fill(cell, '#FCE4D6'); });
      });
      at += n;
      ws.getColumn(at).width = 3; at++; /* coluna de respiro, como no Dicionário */
    });
    ws.getRow(2).height = 52;
    return ws;
  }
  function heads(f, suffix) { return f.short ? [f.name + suffix, f.short + suffix] : [f.name + suffix]; }

  function tableSheet(wb, title, header, lines, widths) {
    var ws = wb.addWorksheet(title, { views: [{ state: 'frozen', ySplit: 1 }] });
    header.forEach(function (h, i) { put(ws.getCell(1, i + 1), h); head(ws.getCell(1, i + 1)); ws.getColumn(i + 1).width = (widths && widths[i]) || 24; });
    lines.forEach(function (l, r) { l.forEach(function (v, i) { var c = ws.getCell(r + 2, i + 1); put(c, v); c.alignment = { vertical: 'top', wrapText: true }; }); });
    if (lines.length) ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: lines.length + 1, column: header.length } };
    return ws;
  }

  function sheetName(wb, base) {
    var n = base.replace(/[\\\/\?\*\[\]:]/g, '-').slice(0, 31), k = 2, out = n;
    while (wb.getWorksheet(out)) out = n.slice(0, 27) + ' ' + (k++);
    return out;
  }

  function buildWorkbook(ExcelJS, a, extra) {
    extra = extra || {};
    var wb = new ExcelJS.Workbook(), total = a.total;
    var by = function (s) { return a.fields.filter(function (f) { return f.scope === s; }).sort(function (x, y) { return x.order - y.order; }); };

    tableSheet(wb, 'Leia-me', ['Como ler'], HOWTO.map(function (t) { return [t]; }), [130]);

    /* Resumo: campo x aba */
    var ws = wb.addWorksheet('Resumo', { views: [{ state: 'frozen', ySplit: 1, xSplit: 1 }] });
    ['Campo', 'Situação', 'Cor no Dicionário', 'Nº de abas', 'Versões'].concat(a.tabs.map(function (t) { return t.name + (t.hidden ? ' (oculta)' : ''); })).forEach(function (h, i) {
      put(ws.getCell(1, i + 1), h); head(ws.getCell(1, i + 1)); ws.getColumn(i + 1).width = i === 0 ? 46 : i < 5 ? 14 : 13;
    });
    ws.getRow(1).height = 45;
    a.fields.slice().sort(function (x, y) { return x.order - y.order; }).forEach(function (f, r) {
      var row = r + 2;
      [label(f), SCOPE[f.scope], f.colors.map(colorName).join(' / ') || 'Branco', f.tabs.length, f.groups.length].forEach(function (v, i) { put(ws.getCell(row, i + 1), v); });
      fill(ws.getCell(row, 1), f.color);
      a.tabs.forEach(function (t, i) {
        var g = f.groups.findIndex(function (x) { return x.tabs.indexOf(t.name) >= 0; });
        if (g < 0) return;
        var cell = ws.getCell(row, 6 + i), e = f.entries.find(function (x) { return x.tab === t.name; });
        put(cell, (f.groups.length > 1 ? 'V' + (g + 1) + ' · ' : '✓ · ') + e.values.length);
        cell.alignment = { horizontal: 'center' };
        if (e.color) fill(cell, e.color);
      });
    });
    ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: a.fields.length + 1, column: 5 + a.tabs.length } };

    listSheet(wb, 'Iguais', by('igual').map(function (f) {
      return { heads: heads(f, ''), color: f.color, sub: where(f.tabs, total), values: f.groups[0].values };
    }));
    var dif = [];
    by('dif').forEach(function (f) {
      f.groups.forEach(function (g, i) {
        dif.push({ heads: heads(f, ' · V' + (i + 1)), color: f.color, sub: where(g.tabs, total), values: g.values, common: f.common });
      });
    });
    listSheet(wb, 'Diferentes', dif);
    listSheet(wb, 'Só em uma aba', by('unico').map(function (f) {
      return { heads: heads(f, ''), color: f.color, sub: f.tabs[0], values: f.groups[0].values };
    }));

    tableSheet(wb, 'O que muda', ['Campo', 'Versões', 'O que muda'], by('dif').map(function (f) { return [label(f), String(f.groups.length), f.diff.split(' | ').join('\n')]; }), [46, 10, 140]);
    tableSheet(wb, 'Grafias', ['Campo', 'Caso', 'Grafia', 'Uso', 'Abas'], a.variants, [44, 8, 60, 14, 90]);
    tableSheet(wb, 'Conferir', ['Campo', 'O que ver', 'Valor', 'Abas'], a.checks.map(function (c) { return [c.field, c.what, c.detail, where(c.tabs, total)]; }), [44, 32, 60, 80]);

    /* Estruturas, no formato do exemplo: rótulo em A:D e fórmula em E */
    var es = wb.addWorksheet('Estruturas'), line = 1;
    [14, 8, 8, 6, 190].forEach(function (w, i) { es.getColumn(i + 1).width = w; });
    a.tabs.forEach(function (t) {
      es.mergeCells(line, 1, line, 5);
      put(es.getCell(line, 1), t.name + (t.hidden ? ' (aba oculta no Dicionário)' : '')); head(es.getCell(line, 1)); line++;
      t.structures.forEach(function (s) {
        es.mergeCells(line, 1, line, 4);
        put(es.getCell(line, 1), s.level); put(es.getCell(line, 5), s.formula);
        es.getCell(line, 1).alignment = es.getCell(line, 5).alignment = { vertical: 'top', wrapText: true };
        es.getRow(line).height = Math.max(16, Math.ceil(s.formula.length / 180) * 16);
        line++;
      });
      line++;
    });

    if (extra.glossary && extra.glossary.length)
      tableSheet(wb, 'Glossário', ['Campo', 'Descrição', 'Opção', 'Abreviação', 'Relação', 'Significado', 'Plataforma'], extra.glossary, [26, 60, 30, 16, 22, 70, 22]);
    (extra.docs || []).forEach(function (d) {
      var rows = d.rows.filter(function (r) { return r.some(clean); });
      if (rows.length < 2) return;
      var w = Math.max.apply(null, rows.map(function (r) { return r.length; }));
      var pad = function (r) { var o = []; for (var i = 0; i < w; i++) o.push(clean(r[i])); return o; };
      tableSheet(wb, sheetName(wb, 'Rel ' + d.name), pad(rows[0]), rows.slice(1).map(pad));
    });
    return wb;
  }

  /* foto dos valores por aba, gravada na aba "Base" do nosso Dicionário para comparar depois */
  var BASE = ['Aba', 'Campo', 'Nome', 'Sigla'];
  function snapshot(a) {
    var out = [];
    a.tabs.forEach(function (t) {
      t.fields.forEach(function (f) { f.values.forEach(function (r) { out.push([t.name, label(f), r[0] || '', r[1] || '']); }); });
    });
    return out;
  }
  /* o que entrou, saiu ou trocou de sigla entre a Base antiga e a leitura de agora */
  function changes(before, now) {
    function index(rows) {
      var m = new Map();
      rows.forEach(function (r) {
        var tab = r[0] || '', field = r[1] || '', id = tab + '\u0001' + field, name = norm([r[2] || '']);
        if (!m.has(tab)) m.set(tab, new Map());
        var fields = m.get(tab);
        if (!fields.has(id)) fields.set(id, { field: field, names: new Map() });
        var names = fields.get(id).names;
        if (!names.has(name)) names.set(name, new Map());
        names.get(name).set(norm([r[3] || '']), [r[2] || '', r[3] || '']);
      });
      return m;
    }
    var old = index(before), cur = index(now), out = [];
    var text = function (map) { return Array.from(map.values()).map(function (r) { return r.filter(Boolean).join(' = '); }).join(' / '); };
    old.forEach(function (_, tab) { if (!cur.has(tab)) out.push([tab, '', 'Aba não veio nesta leitura', '', '']); });
    cur.forEach(function (fields, tab) {
      if (!old.has(tab)) { out.push([tab, '', 'Aba nova', '', '']); return; }
      var was = old.get(tab);
      new Set(Array.from(was.keys()).concat(Array.from(fields.keys()))).forEach(function (id) {
        var a = was.get(id), b = fields.get(id), field = (a || b).field;
        var an = a ? a.names : new Map(), bn = b ? b.names : new Map();
        bn.forEach(function (siglas, name) {
          if (!an.has(name)) out.push([tab, field, 'Entrou', '', text(siglas)]);
          else if (Array.from(siglas.keys()).sort().join() !== Array.from(an.get(name).keys()).sort().join()) out.push([tab, field, 'Sigla mudou', text(an.get(name)), text(siglas)]);
        });
        an.forEach(function (siglas, name) { if (!bn.has(name)) out.push([tab, field, 'Saiu', text(siglas), '']); });
      });
    });
    return out;
  }

  /* o "nosso" Dicionário: o que é comum numa aba só, e em cada aba só o que é dela */
  function buildDictionary(ExcelJS, a) {
    var wb = new ExcelJS.Workbook(), total = a.total;
    var order = function (x, y) { return x.order - y.order; };
    var common = a.fields.filter(function (f) { return f.scope === 'igual'; }).sort(order);
    listSheet(wb, 'Comum', common.map(function (f) {
      return { heads: heads(f, ''), color: f.color, sub: where(f.tabs, total), values: f.groups[0].values };
    }));
    a.tabs.forEach(function (t) {
      var own = a.fields.filter(function (f) { return f.scope !== 'igual' && f.scope !== 'fora' && f.tabs.indexOf(t.name) >= 0; }).sort(order);
      if (!own.length) return;
      listSheet(wb, sheetName(wb, t.name), own.map(function (f) {
        var e = f.entries.find(function (x) { return x.tab === t.name; }), seen = new Map();
        e.values.forEach(function (r) { var k = norm(r); seen.set(k, f.best.get(k)); });
        return { heads: heads(f, ''), color: e.color || f.color, sub: t.name, values: Array.from(seen.values()) };
      }));
    });
    var lines = [];
    a.tabs.forEach(function (t) { t.structures.forEach(function (s) { lines.push([t.name, s.level, s.formula]); }); });
    tableSheet(wb, 'Estruturas', ['Aba', 'Nível', 'Estrutura'], lines, [34, 34, 180]);
    tableSheet(wb, 'Grafias', ['Campo', 'Caso', 'Grafia', 'Uso', 'Abas'], a.variants, [44, 8, 60, 14, 90]);
    tableSheet(wb, 'Base', BASE, snapshot(a), [34, 44, 60, 24]);
    return wb;
  }

  var api = { snapshot: snapshot, changes: changes, buildDictionary: buildDictionary, HOWTO: HOWTO, norm: norm, label: label, analyze: analyze, buildWorkbook: buildWorkbook, parseGlossary: parseGlossary, colorName: colorName, where: where, SCOPE: SCOPE };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.GraspCore = api;
})(this);
