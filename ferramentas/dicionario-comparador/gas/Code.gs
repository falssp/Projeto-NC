/**
 * Dicionário Comparador — Web App. Só LÊ as planilhas; nunca escreve nelas.
 * O HTML fica no arquivo "Index" do mesmo projeto.
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Dicionário Comparador')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function idDoLink_(link) {
  var texto = String(link || '').trim();
  var m = texto.match(/\/d\/([a-zA-Z0-9_-]{20,})/) || texto.match(/^([a-zA-Z0-9_-]{20,})$/);
  if (!m) throw new Error('Link de planilha inválido.');
  return m[1];
}

function listarAbas(link) {
  var ss = SpreadsheetApp.openById(idDoLink_(link));
  return {
    id: ss.getId(),
    nome: ss.getName(),
    abas: ss.getSheets().map(function (s) { return { nome: s.getName(), oculta: s.isSheetHidden() }; })
  };
}

/** Uma aba por chamada, para não estourar o limite de resposta. Devolve JSON em texto. */
function lerAba(id, nome) {
  var sh = SpreadsheetApp.openById(id).getSheetByName(nome);
  if (!sh) throw new Error('Aba não encontrada: ' + nome);
  var range = sh.getDataRange();
  var rows = range.getDisplayValues();
  var h = -1;
  for (var i = 0; i < Math.min(rows.length, 30); i++) {
    if (String(rows[i][0]).trim() === 'Country-Code') { h = i; break; }
  }
  var cores = [], riscos = [];
  if (h >= 0) {
    var cab = sh.getRange(h + 1, 1, 1, range.getNumColumns());
    cores = cab.getBackgrounds()[0];
    riscos = cab.getFontLines()[0].map(function (l) { return l === 'line-through'; });
  }
  /* corta as sobras vazias (as abas têm milhares de linhas em branco) */
  rows = rows.map(function (r) {
    var n = r.length;
    while (n && r[n - 1] === '') n--;
    return r.slice(0, n);
  });
  var fim = rows.length;
  while (fim && !rows[fim - 1].length) fim--;
  return JSON.stringify({ name: nome, hidden: sh.isSheetHidden(), rows: rows.slice(0, fim), colors: cores, strikes: riscos });
}
