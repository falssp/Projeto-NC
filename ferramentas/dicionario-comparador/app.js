(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var C = GraspCore, grasp = null, glossary = [], docs = [], A = null, current = 'resumo', previous = null;
  /* available: abas do Dicionário; source: id da planilha quando vem por link */
  var available = [], source = null, chosen = null;
  var online = typeof google !== 'undefined' && !!(google.script && google.script.run);
  var VIEWS = [['resumo', 'Resumo'], ['igual', 'Iguais'], ['dif', 'Diferentes'], ['unico', 'Só em uma aba'], ['muda', 'O que muda'], ['novo', 'Desde a última vez'], ['graf', 'Grafias'], ['conf', 'Conferir'], ['estr', 'Estruturas'], ['glos', 'Glossário'], ['rel', 'Relações']];

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function chip(c) { return '<span class="chip" style="background:' + (/^#[0-9a-f]{6}$/.test(c) ? c : '#fff') + '"></span>'; }
  function q() { return $('q').value.trim().toLowerCase(); }
  function hit(list) { var t = q(); return !t || list.some(function (v) { return String(v).toLowerCase().indexOf(t) >= 0; }); }

  function isDictionary(tabs) { return tabs.some(function (t) { return t.rows.slice(0, 30).some(function (r) { return String(r[0] || '').trim() === 'Country-Code'; }); }); }
  /* Glossário (começa em "Campo") ou Documentação */
  function extra(tabs) {
    var first = tabs[0] && tabs[0].rows[0] || [];
    if (String(first[0]).trim() === 'Campo') glossary = C.parseGlossary(tabs[0].rows);
    else docs = tabs.filter(function (t) { return !t.hidden && !/^página/i.test(t.name) && t.rows.length > 1; });
  }

  function picker(list) {
    available = list;
    $('sheets').innerHTML = list.map(function (t, i) {
      var on = !chosen || chosen.indexOf(t.name) >= 0;
      return '<label><input type="checkbox" value="' + i + '"' + (on ? ' checked' : '') + '> ' + esc(t.name) + (t.hidden ? ' <i>(oculta)</i>' : '') + '</label>';
    }).join('');
    $('pick').classList.remove('hide'); $('drop').classList.add('hide'); $('pastebox').classList.add('hide'); $('links').classList.add('hide'); $('app').classList.add('hide');
  }

  /* junta o que veio: o que tem "Country-Code" é Dicionário; o resto é Glossário ou Documentação */
  function accept(groups) {
    var found = [], others = 0, msg = $('msg');
    groups.forEach(function (g) {
      if (!isDictionary(g.tabs)) { others++; extra(g.tabs); return; }
      g.tabs.forEach(function (t) {
        var name = t.name, n = 2;
        while (found.some(function (f) { return f.name === t.name; })) t.name = name + ' (' + n++ + ')';
        found.push(t);
      });
    });
    if (found.length) { grasp = found; source = null; chosen = null; }
    if (!grasp || source) { msg.textContent = 'Li o conteúdo, mas não achei o cabeçalho "Country-Code" do Dicionário. Envie o arquivo do Dicionário.'; return; }
    var approx = groups.some(function (g) { return g.approx; });
    msg.textContent = (approx ? 'PDF é leitura aproximada (só funciona bem se a tabela couber na largura da página): confira o resultado; para valer, prefira o link ou o Excel. ' : '') + (others && found.length ? others + ' arquivo(s) sem "Country-Code" usados como Glossário/Documentação.' : '');
    picker(grasp.map(function (t) { return { name: t.name, hidden: t.hidden }; }));
  }

  async function load(files) {
    var msg = $('msg'), groups = [], failed = [];
    for (var i = 0; i < files.length; i++) {
      var f = files[i];
      try {
        var tabs = await Readers.read(f, function (name, n, t) { msg.textContent = f.name + ': lendo ' + n + '/' + t + ' — ' + name; });
        groups.push({ tabs: tabs, approx: /\.pdf$/i.test(f.name) });
      } catch (e) { failed.push(f.name + ': ' + e.message); }
    }
    msg.textContent = '';
    if (groups.length) accept(groups);
    if (failed.length) msg.textContent += ' Não consegui ler ' + failed.join(' · ');
    $('file').value = '';
  }

  /* ---------- por link (só no Web App do Apps Script) ---------- */
  function server(fn) {
    var args = Array.prototype.slice.call(arguments, 1);
    return new Promise(function (ok, fail) {
      var r = google.script.run.withSuccessHandler(ok).withFailureHandler(fail);
      r[fn].apply(r, args);
    });
  }
  async function readSheet(id, name) { return JSON.parse(await server('lerAba', id, name)); }

  async function listTabs() {
    var msg = $('msg'), button = $('list');
    button.disabled = true;
    try {
      msg.textContent = 'Abrindo o Dicionário…';
      var info = await server('listarAbas', $('l1').value);
      var links = [$('l2').value, $('l3').value].filter(function (x) { return x.trim(); });
      for (var i = 0; i < links.length; i++) {
        var other = await server('listarAbas', links[i]), tabs = [];
        for (var k = 0; k < other.abas.length; k++) {
          msg.textContent = other.nome + ': ' + other.abas[k].nome;
          tabs.push(await readSheet(other.id, other.abas[k].nome));
        }
        extra(tabs);
      }
      source = info.id; grasp = []; chosen = null; msg.textContent = '';
      picker(info.abas.map(function (a) { return { name: a.nome, hidden: a.oculta }; }));
    } catch (e) { msg.textContent = 'Não consegui ler o link: ' + e.message; }
    button.disabled = false;
  }

  /* no site, o link é aberto no Web App, que lê com o acesso de quem está logado */
  function openWebApp() {
    var msg = $('msg');
    if (!$('l1').value.trim()) { msg.textContent = 'Cole o link do Dicionário.'; return; }
    var query = ['l1', 'l2', 'l3'].filter(function (id) { return $(id).value.trim(); })
      .map(function (id) { return id + '=' + encodeURIComponent($(id).value.trim()); }).join('&');
    msg.textContent = '';
    window.open(webApp + '?' + query, '_blank', 'noopener');
  }

  async function compare() {
    var msg = $('msg'), button = $('go');
    var names = Array.from(document.querySelectorAll('#sheets input:checked')).map(function (i) { return available[+i.value].name; });
    if (!names.length) { msg.textContent = 'Marque ao menos uma aba.'; return; }
    button.disabled = true;
    try {
      if (source) {
        for (var i = 0; i < names.length; i++) {
          if (grasp.some(function (t) { return t.name === names[i]; })) continue;
          msg.textContent = 'Lendo ' + (i + 1) + '/' + names.length + ' — ' + names[i];
          grasp.push(await readSheet(source, names[i]));
        }
      }
      chosen = names;
      var order = available.map(function (a) { return a.name; });
      var tabs = grasp.filter(function (t) { return names.indexOf(t.name) >= 0; }).sort(function (a, b) { return order.indexOf(a.name) - order.indexOf(b.name); });
      A = C.analyze(tabs);
      if (!A.total) { msg.textContent = 'Nenhuma das abas marcadas tem o cabeçalho "Country-Code".'; }
      else {
        msg.textContent = A.total < names.length ? (names.length - A.total) + ' aba(s) sem o cabeçalho "Country-Code" ficaram de fora.' : '';
        $('pick').classList.add('hide'); $('app').classList.remove('hide'); render();
      }
    } catch (e) { msg.textContent = 'Não consegui ler: ' + e.message; }
    button.disabled = false;
  }

  function fieldsOf(scope) { return A.fields.filter(function (f) { return !scope || f.scope === scope; }).sort(function (a, b) { return a.order - b.order; }); }

  /* cada visão devolve {head, lines} (para o CSV) e o HTML */
  function cards(list) {
    var head = ['Campo', 'Versão', 'Abas', 'Nome', 'Sigla'], lines = [], html = '';
    list.forEach(function (f) {
      var tip = glossary.filter(function (g) { return g[0].toLowerCase() === f.name.toLowerCase().replace(/-/g, ' ') || g[0].toLowerCase() === f.name.toLowerCase(); })[0];
      f.groups.forEach(function (g, i) {
        if (!hit([C.label(f)].concat([].concat.apply([], g.values)))) return;
        var ver = f.groups.length > 1 ? 'V' + (i + 1) : '', where = C.where(g.tabs, A.total);
        var tsv = g.values.map(function (r) { return r.join('\t'); }).join('\n');
        html += '<div class="card' + (f.short ? ' pair' : '') + '"><h3 style="background:' + (f.color === '#ffffff' || !f.color ? '#eef0fb' : f.color) + '" title="' + esc((tip ? tip[1] + ' — ' : '') + 'clique para copiar') + '" data-copy="' + esc(tsv) + '">' + esc(C.label(f)) + (ver ? ' · ' + ver : '') + '</h3><small>' + esc(where) + ' · ' + g.values.length + (g.values.length === 1 ? ' valor' : ' valores') + '</small><div class="list"><table>' +
          g.values.map(function (r) { return '<tr' + (f.groups.length > 1 && !f.common.has(C.norm(r)) ? ' class="only"' : '') + '>' + r.map(function (v) { return '<td>' + esc(v) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div></div>';
        g.values.forEach(function (r) { lines.push([C.label(f), ver, where, r[0], r[1] || '']); });
      });
    });
    return { head: head, lines: lines, html: '<div class="cards">' + (html || '<p>Nada encontrado.</p>') + '</div>' };
  }

  function table(head, lines, colors) {
    return { head: head, lines: lines, html: '<div class="wrap"><table><tr>' + head.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') + '</tr>' +
      lines.map(function (l, r) { return '<tr>' + l.map(function (v, i) { return '<td>' + (colors && i === 0 ? chip(colors[r]) : '') + esc(v) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>' };
  }

  async function readPrevious(file) {
    var msg = $('msg');
    try {
      var tabs = await XlsxReader.read(await file.arrayBuffer());
      var base = tabs.filter(function (t) { return t.name === 'Base'; })[0];
      if (!base) { msg.textContent = 'Esse arquivo não tem a aba "Base". Use um nosso Dicionário gerado a partir de agora.'; return; }
      previous = { name: file.name, rows: base.rows.slice(1).filter(function (r) { return r.length; }).map(function (r) { return [0, 1, 2, 3].map(function (i) { return r[i] || ''; }); }) };
      msg.textContent = ''; render();
    } catch (e) { msg.textContent = 'Não consegui ler o arquivo: ' + e.message; }
  }

  function howto() { return C.HOWTO.map(esc).join('<br>'); }

  function view() {
    if (current === 'resumo') {
      var list = fieldsOf().filter(function (f) { return hit([C.label(f), C.SCOPE[f.scope]]); });
      var t = table(['Campo', 'Situação', 'Cor no Dicionário', 'Abas', 'Versões', 'Onde'], list.map(function (f) {
        return [C.label(f), C.SCOPE[f.scope], f.colors.map(C.colorName).join(' / ') || 'Branco', f.tabs.length, f.groups.length,
          f.groups.length > 1 ? f.groups.map(function (g, i) { return 'V' + (i + 1) + ': ' + C.where(g.tabs, A.total); }).join(' | ') : C.where(f.tabs, A.total)];
      }), list.map(function (f) { return f.color; }));
      t.html = '<p class="note">' + A.total + ' abas lidas · ' + fieldsOf('igual').length + ' campos iguais · ' + fieldsOf('dif').length + ' diferentes · ' + fieldsOf('unico').length + ' só em uma aba · ' + fieldsOf('fora').length + ' riscados no Dicionário. <br>' + howto() + '</p>' + t.html;
      return t;
    }
    if (current === 'igual' || current === 'dif' || current === 'unico') {
      var c = cards(fieldsOf(current));
      if (current === 'dif') c.html = '<p class="note">' + howto() + '<br>V1, V2… são as versões de cada campo. Fundo laranja claro = valor que não existe em todas as versões.</p>' + c.html;
      return c;
    }
    if (current === 'muda') {
      var diffs = fieldsOf('dif').filter(function (f) { return hit([C.label(f), f.diff]); });
      var m = table(['Campo', 'Versões', 'O que muda'], diffs.map(function (f) { return [C.label(f), f.groups.length, f.diff.split(' | ').join('\n')]; }), diffs.map(function (f) { return f.color; }));
      m.html = '<p class="note">' + howto() + '</p>' + m.html.replace('<table>', '<table class="muda">');
      return m;
    }
    if (current === 'novo') {
      var pick = '<p class="note">Escolha um "nosso Dicionário" gerado antes para ver o que entrou, saiu ou mudou de sigla desde então.<br><input id="prev" type="file" accept=".xlsx">' + (previous ? ' Comparando com <b>' + esc(previous.name) + '</b>.' : '') + '</p>';
      if (!previous) return { head: [], lines: [], html: pick };
      var rows = C.changes(previous.rows, C.snapshot(A)).filter(hit);
      var n = table(['Aba', 'Campo', 'O que aconteceu', 'Antes', 'Agora'], rows);
      n.html = pick + (rows.length ? n.html : '<p class="note">Nada mudou.</p>');
      return n;
    }
    if (current === 'graf') {
      var g = table(['Campo', 'Caso', 'Grafia', 'Uso', 'Abas'], A.variants.filter(hit));
      g.html = '<p class="note">Contam como iguais, mas estão escritas de formas diferentes no Dicionário.</p>' + g.html;
      return g;
    }
    if (current === 'conf') {
      var found = A.checks.map(function (c) { return [c.field, c.what, c.detail, C.where(c.tabs, A.total)]; }).filter(hit);
      var v = table(['Campo', 'O que ver', 'Valor', 'Abas'], found);
      v.html = '<p class="note">Pares nome + sigla que não batem 1 para 1. Vale conferir no Dicionário; nem todos são erro.</p>' + v.html;
      return v;
    }
    if (current === 'estr') {
      var lines = [], html = '';
      A.tabs.forEach(function (t, i) {
        if (!hit([t.name].concat(t.structures.map(function (s) { return s.formula; })))) return;
        html += '<div class="plat"><h3>' + esc(t.name) + (t.hidden ? ' (aba oculta)' : '') + '<button data-estr="' + i + '">Copiar</button></h3><table>' +
          t.structures.map(function (s) { return '<tr><td>' + esc(s.level) + '</td><td>' + esc(s.formula) + '</td></tr>'; }).join('') + '</table></div>';
        t.structures.forEach(function (s) { lines.push([t.name, s.level, s.formula]); });
      });
      return { head: ['Aba', 'Nível', 'Estrutura'], lines: lines, html: html };
    }
    if (current === 'glos') {
      if (!glossary.length) return { head: [], lines: [], html: '<p class="note">Solte também o arquivo do Glossário (.xlsx) para ver aqui e no Excel.</p>' };
      return table(['Campo', 'Descrição', 'Opção', 'Abreviação', 'Relação', 'Significado', 'Plataforma'], glossary.filter(hit));
    }
    if (!docs.length) return { head: [], lines: [], html: '<p class="note">Solte também o arquivo da Documentação (.xlsx) para ver as relações entre campos.</p>' };
    var all = [], out = '';
    docs.forEach(function (d) {
      var rows = d.rows.filter(function (r) { return r.some(Boolean); });
      var w = Math.max.apply(null, rows.map(function (r) { return r.length; }));
      var pad = function (r) { var o = []; for (var i = 0; i < w; i++) o.push(r[i] || ''); return o; };
      var body = rows.slice(1).map(pad).filter(function (r) { return hit([d.name].concat(r)); });
      if (!body.length) return;
      out += '<p class="note"><b>' + esc(d.name) + '</b></p>' + table(pad(rows[0]), body).html.replace('class="wrap"', 'class="wrap" style="max-height:320px;margin-bottom:14px"');
      all.push([d.name].concat(pad(rows[0]))); body.forEach(function (r) { all.push([d.name].concat(r)); });
    });
    return { head: ['Relação', 'Colunas'], lines: all, html: out };
  }

  function render() {
    $('tabs').innerHTML = VIEWS.map(function (v) { return '<button data-view="' + v[0] + '"' + (v[0] === current ? ' class="on"' : '') + '>' + v[1] + '</button>'; }).join(' ');
    $('view').innerHTML = view().html;
  }

  function download(blob, name) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }
  function copy(text, el) {
    navigator.clipboard.writeText(text).then(function () {
      var old = el.textContent; el.textContent = 'Copiado ✓';
      setTimeout(function () { el.textContent = old; }, 900);
    });
  }

  $('file').addEventListener('change', function () { load(Array.from(this.files)); });
  $('pasted').addEventListener('click', function () {
    var text = $('paste').value;
    if (!text.trim()) { $('msg').textContent = 'Cole o conteúdo na caixa primeiro.'; return; }
    accept([{ tabs: Readers.text(text, 'Colado') }]);
  });
  ['dragover', 'dragleave', 'drop'].forEach(function (ev) {
    $('drop').addEventListener(ev, function (e) {
      e.preventDefault(); this.classList.toggle('over', ev === 'dragover');
      if (ev === 'drop') load(e.dataTransfer.files);
    });
  });
  $('view').addEventListener('change', function (e) { if (e.target.id === 'prev' && e.target.files[0]) readPrevious(e.target.files[0]); });
  $('q').addEventListener('input', render);
  $('choose').addEventListener('click', function () { picker(available); });
  $('again').addEventListener('click', function () {
    $('app').classList.add('hide'); $('drop').classList.remove('hide'); $('pastebox').classList.remove('hide'); $('file').value = '';
    if (online || WA.test(webApp)) $('links').classList.remove('hide');
  });
  $('go').addEventListener('click', compare);
  $('all').addEventListener('click', function () { document.querySelectorAll('#sheets input').forEach(function (i) { i.checked = true; }); });
  $('none').addEventListener('click', function () { document.querySelectorAll('#sheets input').forEach(function (i) { i.checked = false; }); });
  /* no site, a leitura por link só aparece em navegador que já guardou o Web App */
  var webApp = '', WA = /^https:\/\/script\.google\.com\/macros\/.+\/(exec|dev)$/;
  if (!online) {
    try {
      webApp = localStorage.getItem('dic-webapp') || '';
      var novo = decodeURIComponent((location.hash.match(/^#webapp=(.+)$/) || ['', ''])[1]);
      if (WA.test(novo) && novo !== webApp && confirm('Guardar neste navegador o endereço do seu Web App?')) { webApp = novo; localStorage.setItem('dic-webapp', novo); }
      if (location.hash) history.replaceState(null, '', location.pathname);
    } catch (e) { /* sem armazenamento: a leitura por link fica escondida */ }
  }
  if (online || WA.test(webApp)) $('links').classList.remove('hide');
  if (online) {
    $('list').addEventListener('click', listTabs);
    /* links que vieram da página do site */
    google.script.url.getLocation(function (loc) {
      var p = loc.parameter || {};
      ['l1', 'l2', 'l3'].forEach(function (id) { if (p[id]) $(id).value = p[id]; });
      if (p.l1) listTabs();
    });
  } else {
    $('list').addEventListener('click', openWebApp);
  }
  $('app').addEventListener('click', function (e) {
    var d = e.target.dataset;
    if (d.view) { current = d.view; render(); }
    else if (d.copy !== undefined) copy(d.copy, e.target);
    else if (d.estr !== undefined) copy(A.tabs[+d.estr].structures.map(function (s) { return s.level + '\t\t\t\t' + s.formula; }).join('\n'), e.target);
  });
  var SHEETS = ['Leia-me', 'Resumo', 'Iguais', 'Diferentes', 'Só em uma aba', 'O que muda', 'Grafias', 'Conferir', 'Estruturas', 'Glossário', 'Relações'];
  $('opts').innerHTML = SHEETS.map(function (n) { return '<label><input type="checkbox" value="' + n + '" checked> ' + n + '</label>'; }).join('');
  $('export').addEventListener('click', function () { $('panel').classList.toggle('hide'); });
  $('csv').addEventListener('click', function () {
    var v = view();
    if (!v.lines.length) return;
    var cell = function (x) { x = String(x); if (/^[=+\-@]/.test(x) && x.length > 1) x = "'" + x; return '"' + x.replace(/"/g, '""') + '"'; };
    download(new Blob(['\ufeff' + [v.head].concat(v.lines).map(function (l) { return l.map(cell).join(';'); }).join('\r\n')], { type: 'text/csv' }), 'dicionario_' + current + '.csv');
  });
  $('ours').addEventListener('click', async function () {
    var buf = await C.buildDictionary(ExcelJS, A).xlsx.writeBuffer();
    var d = new Date(), p = function (n) { return String(n).padStart(2, '0'); };
    /* nome com data e hora: uma versão nunca sobrescreve a outra */
    download(new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }),
      'Nosso_Dicionario_' + d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + '_' + p(d.getHours()) + p(d.getMinutes()) + '.xlsx');
  });
  $('xlsx').addEventListener('click', async function () {
    var on = Array.from(document.querySelectorAll('#opts input:checked')).map(function (i) { return i.value; });
    var wb = C.buildWorkbook(ExcelJS, A, { glossary: glossary, docs: docs });
    wb.worksheets.slice().forEach(function (ws) {
      if (on.indexOf(/^Rel /.test(ws.name) ? 'Relações' : ws.name) < 0) wb.removeWorksheet(ws.id);
    });
    if (!wb.worksheets.length) { $('msg').textContent = 'Marque ao menos um item com conteúdo para exportar.'; return; }
    $('msg').textContent = '';
    var buf = await wb.xlsx.writeBuffer();
    download(new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), 'Dicionario_Comparativo.xlsx');
  });
})();
