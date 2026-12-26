/**
 * ARQUIVO — [UL] Dicionário_InfluencerName_old  (substitui TODO o código do projeto desta planilha)
 *
 * Esta planilha era o backup pessoal do dicionário em Excel Online. O oficial agora é o Google Sheets
 * (1fWfXCc0…) e o backup vivo é a planilha pessoal nova (1fbM3XJf…, espelho automático).
 * Por isso esta aqui vira HISTÓRICO: nada sincroniza, nada é sobrescrito.
 *
 * Uso: menu "📦 Arquivo (histórico)" → "Congelar (remover gatilhos)" — rode uma vez.
 * (O código anterior, Sync_pes v2, está guardado no Git como Sync_pes_legado_v2.gs.)
 */

const PLANO_HUB = 'Influencer Name (antigo)';
const HUB_ID = '1LSsbKWvRxidKm84NC2x7ekd7GzGW01nk6EenTO3-kYA';

function onOpen() {
  SpreadsheetApp.getUi().createMenu('📦 Arquivo (histórico)')
    .addItem('Congelar (remover gatilhos)', 'congelar')
    .addItem('Ver status', 'status')
    .addToUi();
}

function congelar() {
  let n = 0;
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); n++; });
  _avisarHub();
  SpreadsheetApp.getUi().alert('✅ Congelado. ' + n + ' gatilho(s) removido(s). Esta planilha não sincroniza mais.');
}

function status() {
  const n = ScriptApp.getProjectTriggers().length;
  SpreadsheetApp.getUi().alert(n ? '⚠ Ainda há ' + n + ' gatilho(s). Rode "Congelar".' : '✅ Congelado: sem gatilhos.');
}

// registra "ENCERRADO" no HUB (aba do plano e Geral); nunca derruba a execução
function _avisarHub() {
  try {
    const hub = SpreadsheetApp.openById(HUB_ID);
    const agora = Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'dd/MM/yyyy HH:mm:ss');
    const linha = [PLANO_HUB, agora, '📦 ENCERRADO — histórico (substituído pelo Google Sheets oficial)', 'ABRIR', 'ABRIR', 0, 0];
    [PLANO_HUB, 'Geral'].forEach(function (nome) {
      const sh = hub.getSheetByName(nome);
      if (!sh) return;
      sh.insertRowsAfter(1, 1);
      sh.getRange(2, 1, 1, 7).setValues([linha]);
    });
  } catch (e) { Logger.log('HUB: ' + e.message); }
}
