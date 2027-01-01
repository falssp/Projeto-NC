/* Leitor mínimo de .xlsx (valores + cor de fundo do cabeçalho), em fluxo, para planilhas grandes. */
(function (root) {
  'use strict';
  function unzip(buf) {
    var dv = new DataView(buf), u8 = new Uint8Array(buf), e = buf.byteLength - 22, files = {};
    while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw new Error('não é um arquivo .xlsx');
    var n = dv.getUint16(e + 10, true), p = dv.getUint32(e + 16, true), dec = new TextDecoder();
    for (var i = 0; i < n; i++) {
      var method = dv.getUint16(p + 10, true), size = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true),
        xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
      var name = dec.decode(u8.subarray(p + 46, p + 46 + nl));
      var start = off + 30 + dv.getUint16(off + 26, true) + dv.getUint16(off + 28, true);
      files[name] = { method: method, data: u8.subarray(start, start + size) };
      p += 46 + nl + xl + cl;
    }
    return files;
  }
  function stream(f) {
    var s = new Blob([f.data]).stream();
    if (f.method === 8) s = s.pipeThrough(new DecompressionStream('deflate-raw'));
    return s.pipeThrough(new TextDecoderStream());
  }
  async function text(f) {
    if (!f) return '';
    var r = stream(f).getReader(), out = [], c;
    while (!(c = await r.read()).done) out.push(c.value);
    return out.join('');
  }
  /* entrega cada <row>…</row> sem guardar o XML inteiro */
  async function eachRow(f, fn) {
    var r = stream(f).getReader(), buf = '', c;
    var re = /<row\b[^>]*?(?:\/>|>[\s\S]*?<\/row>)/g;
    while (!(c = await r.read()).done) {
      buf += c.value; var m, end = 0; re.lastIndex = 0;
      while ((m = re.exec(buf))) { fn(m[0]); end = re.lastIndex; }
      if (end) buf = buf.slice(end);
    }
  }
  function unesc(s) {
    return s.replace(/&(#x?[0-9a-fA-F]+|amp|lt|gt|quot|apos);/g, function (_, e) {
      if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' ? parseInt(e.slice(2), 16) : +e.slice(1));
      return { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }[e];
    }).replace(/_x([0-9A-F]{4})_/g, function (_, h) { return String.fromCharCode(parseInt(h, 16)); });
  }
  function tText(xml) {
    var out = '', re = /<t\b[^>]*?(?:\/>|>([\s\S]*?)<\/t>)/g, m;
    xml = xml.replace(/<rPh\b[\s\S]*?<\/rPh>/g, '');
    while ((m = re.exec(xml))) out += m[1] || '';
    return unesc(out);
  }
  function attr(tag, name) { var m = tag.match(new RegExp('\\s' + name + '="([^"]*)"')); return m ? unesc(m[1]) : null; }
  function colIndex(ref) { var n = 0; for (var i = 0; i < ref.length; i++) { var c = ref.charCodeAt(i); if (c < 65) break; n = n * 26 + c - 64; } return n - 1; }

  async function fills(files) {
    var st = await text(files['xl/styles.xml']), th = await text(files['xl/theme/theme1.xml']);
    var theme = (th.match(/<a:clrScheme[\s\S]*?<\/a:clrScheme>/) || [''])[0].match(/(?:srgbClr val|lastClr)="[0-9A-Fa-f]{6}"/g) || [];
    theme = theme.map(function (x) { return x.slice(-7, -1); });
    if (theme.length > 3) theme = [theme[1], theme[0], theme[3], theme[2]].concat(theme.slice(4));
    var list = ((st.match(/<fills\b[\s\S]*?<\/fills>/) || [''])[0].match(/<fill\b[^>]*?(?:\/>|>[\s\S]*?<\/fill>)/g) || []).map(function (f) {
      if (!/patternType="solid"/.test(f)) return '';
      var fg = (f.match(/<fgColor\b[^>]*>/) || [''])[0], rgb = attr(fg, 'rgb'), t = attr(fg, 'theme');
      if (rgb) return '#' + rgb.slice(-6).toLowerCase();
      return t !== null && theme[+t] ? '#' + theme[+t].toLowerCase() : '';
    });
    var xfs = ((st.match(/<cellXfs\b[\s\S]*?<\/cellXfs>/) || [''])[0].match(/<xf\b[^>]*>/g) || []);
    var fonts = ((st.match(/<fonts\b[\s\S]*?<\/fonts>/) || [''])[0].match(/<font\b[^>]*?(?:\/>|>[\s\S]*?<\/font>)/g) || []).map(function (f) {
      return /<strike\b(?![^>]*val="(0|false)")/.test(f);
    });
    return { color: xfs.map(function (x) { return list[+attr(x, 'fillId') || 0] || ''; }), strike: xfs.map(function (x) { return !!fonts[+attr(x, 'fontId') || 0]; }) };
  }

  async function read(buf, progress) {
    var files = unzip(buf), wb = await text(files['xl/workbook.xml']), rels = await text(files['xl/_rels/workbook.xml.rels']);
    var target = {};
    (rels.match(/<Relationship\b[^>]*>/g) || []).forEach(function (r) {
      var t = attr(r, 'Target'); target[attr(r, 'Id')] = t[0] === '/' ? t.slice(1) : 'xl/' + t;
    });
    var shared = ((await text(files['xl/sharedStrings.xml'])).match(/<si\b[^>]*?(?:\/>|>[\s\S]*?<\/si>)/g) || []).map(tText);
    var look = await fills(files), out = [], sheets = wb.match(/<sheet\b[^>]*>/g) || [];
    for (var i = 0; i < sheets.length; i++) {
      var name = attr(sheets[i], 'name'), rows = [], styles = [], struck = [];
      if (progress) progress(name, i + 1, sheets.length);
      await eachRow(files[target[attr(sheets[i], 'r:id')]], function (xml) {
        var rn = +(attr(xml.slice(0, xml.indexOf('>') + 1), 'r') || rows.length + 1) - 1;
        var re = /<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g, m, pos = 0, row = null, sty = rn < 30 ? [] : null, stk = [];
        while ((m = re.exec(xml))) {
          var ref = attr(m[1], 'r'), col = ref ? colIndex(ref) : pos; pos = col + 1;
          if (sty) { var xf = +attr(m[1], 's') || 0; sty[col] = look.color[xf] || ''; stk[col] = look.strike[xf]; }
          if (!m[2]) continue;
          var type = attr(m[1], 't'), v = (m[2].match(/<v>([\s\S]*?)<\/v>/) || [])[1], val;
          if (type === 'inlineStr') val = tText(m[2]);
          else if (v === undefined) continue;
          else if (type === 's') val = shared[+v];
          else if (type === 'str') val = unesc(v);
          else if (type === 'b') val = v === '1' ? 'TRUE' : 'FALSE';
          else if (type === 'e') continue;
          else val = String(+v);
          if (val !== '') (row || (row = []))[col] = val;
        }
        if (row) rows[rn] = row;
        if (sty) { styles[rn] = sty; struck[rn] = stk; }
      });
      for (var k = 0; k < rows.length; k++) if (!rows[k]) rows[k] = [];
      var h = -1;
      for (var j = 0; j < Math.min(rows.length, 30); j++) if (String(rows[j][0] || '').trim() === 'Country-Code') { h = j; break; }
      out.push({ name: name, hidden: /state="(hidden|veryHidden)"/.test(sheets[i]), rows: rows, colors: h >= 0 ? styles[h] || [] : [], strikes: h >= 0 ? struck[h] || [] : [] });
    }
    return out;
  }
  root.XlsxReader = { read: read, unzip: unzip, text: text };
})(this);
