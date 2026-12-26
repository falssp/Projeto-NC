/***************************************
 * SYNC IDs — Gera IDs na planilha do chefe
 * e retorna para uso no Ad Name da sua plan
 * + report pro HUB Consolidado (sucesso/erro)
 *
 * v2 — o ID novo agora vai SEMPRE depois do último ID da planilha do chefe
 *      (colunas B e C), em vez da 'primeira célula vazia' da coluna.
 *      Antes, os buracos da coluna B (linhas que só têm ID AMZ) faziam o
 *      script gravar por cima de IDs já existentes.
 *
 * Depende de funções/constantes já definidas em
 * "ID - SX e AMZ.gs" (mesmo projeto):
 *   atualizarHub(), _alertSeguro(), HUB_PLATAFORMA, HUB_ID
 *
 * _hubDestinoUrl() é definida AQUI para não depender
 * de estar no mesmo contexto de execução que o outro .gs.
 ***************************************/

var CHEFE_SHEET_ID = "17reFaVIatWRvNa-KpnLPsFUEV8WnxrNC2fsEHO5lU6s";
var CHEFE_ABA      = "IDs da Unilever";
var CONFIG_ABA     = "Config";

var CONFIG_AMZ_ROW = 2;
var CONFIG_SX_ROW  = 3;

var COL_SX  = 2; // B
var COL_AMZ = 3; // C

/***************************************
 * URLs pro HUB
 ***************************************/
function _hubChefeUrl() {
  return 'https://docs.google.com/spreadsheets/d/' + CHEFE_SHEET_ID;
}

// Definida localmente: não depende do outro .gs estar no mesmo
// contexto de execução (trigger, execução manual, etc.)
function _hubDestinoUrl() {
  return 'https://docs.google.com/spreadsheets/d/' + SpreadsheetApp.getActiveSpreadsheet().getId();
}

/***************************************
 * ENTRY POINTS
 ***************************************/
function syncGerarSX()  { _syncGerar("SX");  }
function syncGerarAMZ() { _syncGerar("AMZ"); }

/***************************************
 * CORE
 ***************************************/
function _syncGerar(tipo) {
  // A planilha do chefe é SÓ LEITURA: este menu não grava mais nela.
  SpreadsheetApp.getUi().alert('A planilha do chefe é somente leitura. Gere os IDs ' + tipo + ' pelo Gerador de IDs.');
}

/***************************************
 * Próxima linha livre = depois do último ID em B ou C (mesma regra do proxy)
 ***************************************/
function _proximaLinhaLivre(sheet) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return 2;
  var vals = sheet.getRange(2, COL_SX, lastRow - 1, 2).getValues(); // B e C
  var ultima = 1;
  for (var i = 0; i < vals.length; i++) {
    if (vals[i][0] !== "" || vals[i][1] !== "") ultima = i + 2;
  }
  return ultima + 1;
}

/***************************************
 * DIAGNÓSTICO
 ***************************************/
function diagnosticarAcessoChefe() {
  var ui = SpreadsheetApp.getUi();
  try {
    var ss     = SpreadsheetApp.openById(CHEFE_SHEET_ID);
    var config = ss.getSheetByName(CONFIG_ABA);
    if (!config) {
      atualizarHub('❌ ERRO (Diagnóstico): Aba Config não encontrada.', _hubChefeUrl(), _hubDestinoUrl(), null);
      ui.alert("❌ Aba Config não encontrada.");
      return;
    }
    var data   = config.getDataRange().getValues();
    var resumo = data.slice(1).map(function(l) {
      return l[0] + l[1] + " → último: " + l[3];
    }).join("\n");

    atualizarHub('✅ OK — Diagnóstico de acesso ao chefe', _hubChefeUrl(), _hubDestinoUrl(), null);
    ui.alert("✅ Acesso OK\n\nContadores atuais:\n" + resumo);
  } catch (e) {
    atualizarHub('❌ ERRO (Diagnóstico): ' + e.message, _hubChefeUrl(), _hubDestinoUrl(), null);
    ui.alert("❌ Sem acesso: " + e.message);
  }
}