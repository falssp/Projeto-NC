/***************************************
 * PROXY — IDs da Unilever sem Ad Server
 * v4 — leitura (GET) e escrita (POST)
 *
 * Novo na v4 (API e formato das respostas não mudaram):
 *  • POST com trava (duas gravações ao mesmo tempo não se misturam)
 *  • grava em blocos (linhas seguidas num único setValues) — bem mais rápido
 *  • ignora linha < 2 (nunca sobrescreve o cabeçalho) e linha inexistente
 *  • texto começando com "=" não vira fórmula
 *  • GET ?action=ping responde na hora
 *
 * Abre a planilha do CHEFE sempre por ID (como a Original), então funciona
 * em qualquer projeto onde for colado.
 *
 * COMO REPUBLICAR APÓS ATUALIZAR:
 * 1. Extensões → Apps Script
 * 2. Cole este código, salve (Ctrl+S)
 * 3. Implantar → Gerenciar implantações
 * 4. Clique no lápis → Nova versão → Salvar
 * A URL do Web App permanece a mesma.
 ***************************************/

// ─────────────────────────────────────────────────────────────
// GET — lista abas ou retorna CSV de uma aba
// ?tab=<nome>  → CSV das cols A:E daquela aba
// (sem ?tab)   → JSON com lista de abas
// ─────────────────────────────────────────────────────────────
var _CHEFE_SHEET_ID = '17reFaVIatWRvNa-KpnLPsFUEV8WnxrNC2fsEHO5lU6s';

function ansGet_(e) {
  if (e && e.parameter && e.parameter.action === 'ping') return jsonOut({ ok: true, pong: true });
  var tab = (e && e.parameter && e.parameter.tab) ? e.parameter.tab : null;
  return tab ? getTabAsCSV(tab) : listTabs();
}

// ─────────────────────────────────────────────────────────────
// POST — atualiza col D em linhas específicas
// Body: { tab, updates: [{ row, adName }] }
// ─────────────────────────────────────────────────────────────
function ansPost_(e) {
  // A planilha do chefe é SÓ LEITURA: nada é gravado nela.
  return jsonOut({ error: 'Gravação desligada: a planilha do chefe é somente leitura. Use a comparação e ajuste onde o Ad Name é de responsabilidade do time.' });
}

// ─────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────
function listTabs() {
  var ss   = SpreadsheetApp.openById(_CHEFE_SHEET_ID);
  var tabs = ss.getSheets().map(function(s) { return s.getName(); });
  return jsonOut({ tabs: tabs });
}

function getTabAsCSV(tabName) {
  var ss    = SpreadsheetApp.openById(_CHEFE_SHEET_ID);
  var sheet = ss.getSheetByName(tabName);

  if (!sheet) return jsonOut({ error: 'Aba "' + tabName + '" não encontrada.' });

  var lastRow = sheet.getLastRow();
  var lastCol = sheet.getLastColumn();
  if (lastRow < 2 || lastCol < 4) return jsonOut({ error: 'Sem dados suficientes.' });

  var range  = sheet.getRange(1, 1, lastRow, Math.min(lastCol, 5));
  var values = range.getValues();
  var tz     = ss.getSpreadsheetTimeZone();

  var csv = values.map(function(row) {
    return row.map(function(cell) {
      var v = cell instanceof Date
        ? Utilities.formatDate(cell, tz, 'dd/MM/yyyy')
        : String(cell);
      if (v.indexOf(',') !== -1 || v.indexOf('"') !== -1 || v.indexOf('\n') !== -1) {
        v = '"' + v.replace(/"/g, '""') + '"';
      }
      return v;
    }).join(',');
  }).join('\n');

  return ContentService
    .createTextOutput(csv)
    .setMimeType(ContentService.MimeType.TEXT);
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}