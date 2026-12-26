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
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) {
    return jsonOut({ error: 'Outra gravação em andamento. Tente de novo em alguns segundos.' });
  }
  try {
    var payload = JSON.parse(e.postData.contents);
    var tabName = payload.tab;
    var updates = payload.updates;

    if (!tabName || !updates || !updates.length) {
      return jsonOut({ error: 'Parâmetros inválidos.' });
    }

    var ss    = SpreadsheetApp.openById(_CHEFE_SHEET_ID);
    var sheet = ss.getSheetByName(tabName);

    if (!sheet) {
      return jsonOut({ error: 'Aba "' + tabName + '" não encontrada.' });
    }

    // Filtra (linha >= 2, dentro da aba, com Ad Name) e ordena por linha
    var maxRow = sheet.getMaxRows();
    var sorted = updates
      .map(function(u) { return { row: parseInt(u.row, 10), adName: String(u.adName === undefined || u.adName === null ? '' : u.adName) }; })
      .filter(function(u) { return u.row >= 2 && u.row <= maxRow && u.adName; })
      .sort(function(a, b) { return a.row - b.row; });

    if (!sorted.length) {
      return jsonOut({ updated: 0, tab: tabName });
    }

    // Grava em blocos de linhas consecutivas (coluna D)
    var i = 0;
    while (i < sorted.length) {
      var j = i;
      while (j + 1 < sorted.length && sorted[j + 1].row === sorted[j].row + 1) j++;
      var bloco = [];
      for (var k = i; k <= j; k++) {
        var v = sorted[k].adName;
        bloco.push([v.charAt(0) === '=' ? "'" + v : v]); // "=" não vira fórmula
      }
      sheet.getRange(sorted[i].row, 4, bloco.length, 1).setValues(bloco);
      i = j + 1;
    }

    SpreadsheetApp.flush();
    return jsonOut({ updated: sorted.length, tab: tabName });

  } catch (err) {
    return jsonOut({ error: err.message });
  } finally {
    try { lock.releaseLock(); } catch (e2) {}
  }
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