/* Lê qualquer arquivo e devolve abas no mesmo formato do XlsxReader: {name, hidden, rows, colors, strikes}. */
(function (root) {
  'use strict';
  function tab(name, rows) { return { name: name, hidden: false, rows: rows, colors: [], strikes: [] }; }
  function baseName(n) { return n.replace(/\.[^.]+$/, '').replace(/^.* - Atualizado - /, ''); /* o Google exporta "Planilha - Aba" */ }

  /* "Country-Code" fora da 1ª coluna (numeração de linha, margem): corta o que vem antes */
  function align(t) {
    for (var i = 0; i < Math.min(t.rows.length, 30); i++) {
      var k = (t.rows[i] || []).findIndex(function (v) { return String(v || '').trim() === 'Country-Code'; });
      if (k === 0) return t;
      if (k > 0) {
        t.rows = t.rows.map(function (r) { return r.slice(k); });
        t.colors = t.colors.slice(k); t.strikes = t.strikes.slice(k);
        return t;
      }
    }
    return t;
  }

  function decode(buf) {
    var u8 = new Uint8Array(buf);
    if (u8[0] === 0xff && u8[1] === 0xfe) return new TextDecoder('utf-16le').decode(buf);
    try { return new TextDecoder('utf-8', { fatal: true }).decode(buf); } catch (e) { return new TextDecoder('windows-1252').decode(buf); }
  }

  /* CSV, TSV, texto e conteúdo colado */
  function delimited(text) {
    text = text.replace(/^\ufeff/, '');
    var head = text.split(/\r?\n/).slice(0, 20).join('\n');
    var sep = ['\t', ';', ',', '|'].map(function (s) { return [s, head.split(s).length]; }).sort(function (a, b) { return b[1] - a[1]; })[0];
    sep = sep[1] > 1 ? sep[0] : '\t';
    var rows = [], row = [], cell = '', quoted = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (quoted) {
        if (c !== '"') cell += c;
        else if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false;
      } else if (c === '"' && cell === '') quoted = true;
      else if (c === sep) { row.push(cell); cell = ''; }
      else if (c === '\n') { row.push(cell.replace(/\r$/, '')); rows.push(row); row = []; cell = ''; }
      else cell += c;
    }
    if (cell !== '' || row.length) { row.push(cell.replace(/\r$/, '')); rows.push(row); }
    return rows;
  }

  function html(text, name) {
    var doc = new DOMParser().parseFromString(text, 'text/html');
    var tables = Array.from(doc.querySelectorAll('table')).map(function (tb, i, all) {
      return tab(all.length > 1 ? name + ' ' + (i + 1) : name, Array.from(tb.rows).map(function (r) { return Array.from(r.cells).map(function (c) { return c.textContent.trim(); }); }));
    });
    return tables.length ? tables : [tab(name, delimited(doc.body.textContent))];
  }

  async function xmlOf(files, path) {
    if (!files[path]) throw new Error('arquivo sem ' + path);
    return new DOMParser().parseFromString(await XlsxReader.text(files[path]), 'application/xml');
  }
  function all(node, tag) { return Array.from(node.getElementsByTagName(tag)); }

  async function ods(buf, name) {
    var doc = await xmlOf(XlsxReader.unzip(buf), 'content.xml');
    return all(doc, 'table:table').map(function (tb) {
      var rows = [], gap = 0;
      all(tb, 'table:table-row').forEach(function (r) {
        var row = [], col = 0;
        Array.from(r.children).forEach(function (c) {
          var n = +c.getAttribute('table:number-columns-repeated') || 1;
          var v = all(c, 'text:p').map(function (p) { return p.textContent; }).join('\n');
          if (v) for (var i = 0; i < Math.min(n, 100); i++) row[col + i] = v;
          col += n;
        });
        var times = +r.getAttribute('table:number-rows-repeated') || 1;
        if (!row.length) { gap += times; return; }
        for (; gap > 0 && rows.length < 100000; gap--) rows.push([]);
        for (var i = 0; i < Math.min(times, 100); i++) rows.push(row);
      });
      return tab(tb.getAttribute('table:name') || name, rows);
    });
  }

  /* Word: uma aba por tabela; sem tabela, um parágrafo por linha */
  async function docx(buf, name) {
    var doc = await xmlOf(XlsxReader.unzip(buf), 'word/document.xml');
    function para(p) { return Array.from(p.getElementsByTagName('*')).map(function (e) { return e.nodeName === 'w:t' ? e.textContent : e.nodeName === 'w:tab' ? '\t' : ''; }).join(''); }
    var tables = all(doc, 'w:tbl').map(function (tb, i, list) {
      return tab(list.length > 1 ? name + ' ' + (i + 1) : name, all(tb, 'w:tr').map(function (r) {
        return all(r, 'w:tc').map(function (c) { return all(c, 'w:p').map(para).join(' ').trim(); });
      }));
    });
    return tables.length ? tables : [tab(name, all(doc, 'w:p').map(function (p) { return para(p).split('\t'); }))];
  }

  /* PDF não tem células: a tabela é remontada pela posição do texto (aproximado) */
  async function pdf(buf, name, onProgress) {
    if (!root.pdfjsLib) throw new Error('leitor de PDF não carregou');
    var doc = await pdfjsLib.getDocument({ data: new Uint8Array(buf), isEvalSupported: false }).promise;
    var rows = [], anchors = null;
    for (var p = 1; p <= doc.numPages; p++) {
      if (onProgress) onProgress(name, p, doc.numPages);
      var items = (await (await doc.getPage(p)).getTextContent()).items.filter(function (i) { return i.str.trim(); });
      items.sort(function (a, b) { return b.transform[5] - a.transform[5] || a.transform[4] - b.transform[4]; });
      var lines = [], y = null;
      items.forEach(function (i) {
        if (y === null || Math.abs(i.transform[5] - y) > 2) { lines.push([]); y = i.transform[5]; }
        lines[lines.length - 1].push(i);
      });
      lines.forEach(function (line) {
        line.sort(function (a, b) { return a.transform[4] - b.transform[4]; });
        var cells = [], end = null;
        line.forEach(function (i) {
          var x = i.transform[4], size = Math.abs(i.transform[0]) || i.height || 8;
          if (end !== null && x - end < size * 0.6) cells[cells.length - 1].str += (x - end > size * 0.15 ? ' ' : '') + i.str;
          else cells.push({ x: x, str: i.str });
          end = x + i.width;
        });
        if (cells.some(function (c) { return c.str.trim() === 'Country-Code'; })) {
          var repeated = !!anchors;
          anchors = cells.map(function (c) { return c.x; });
          if (repeated) return;
        }
        var row = [];
        if (!anchors) row = cells.map(function (c) { return c.str.trim(); });
        else cells.forEach(function (c) {
          var k = 0;
          while (k + 1 < anchors.length && c.x >= anchors[k + 1] - 4) k++;
          row[k] = (row[k] ? row[k] + ' ' : '') + c.str.trim();
        });
        rows.push(Array.from(row, function (v) { return v || ''; }));
      });
    }
    if (!rows.length) throw new Error('PDF sem texto (imagem escaneada não dá para ler)');
    return [tab(name, rows)];
  }

  async function read(file, onProgress) {
    var name = baseName(file.name), ext = (file.name.match(/\.([^.]+)$/) || ['', ''])[1].toLowerCase();
    var buf = await file.arrayBuffer(), u8 = new Uint8Array(buf.slice(0, 4));
    var out;
    if (u8[0] === 0x25 && u8[1] === 0x50) out = await pdf(buf, name, onProgress);
    else if (u8[0] === 0x50 && u8[1] === 0x4b) {
      var files = XlsxReader.unzip(buf);
      if (files['xl/workbook.xml']) out = await XlsxReader.read(buf, onProgress);
      else if (files['word/document.xml']) out = await docx(buf, name);
      else if (files['content.xml']) out = await ods(buf, name);
      else throw new Error('arquivo compactado sem planilha nem documento dentro');
    } else if (u8[0] === 0xd0 && u8[1] === 0xcf) throw new Error('é o formato antigo do Office (.xls/.doc) — abra e salve como .xlsx ou .docx');
    else {
      if (new Uint8Array(buf.slice(0, 4000)).indexOf(0) >= 0 && u8[0] !== 0xff) throw new Error('formato sem texto para ler (imagem, vídeo etc.)');
      var text = decode(buf);
      out = /^\s*(<!doctype html|<html|<table|<meta)/i.test(text) || ext === 'html' || ext === 'htm' ? html(text, name) : [tab(name, delimited(text))];
    }
    return out.map(align);
  }

  root.Readers = { read: read, text: function (text, name) { return [align(tab(name, delimited(text)))]; } };
})(this);
