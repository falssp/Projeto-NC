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
  var ui      = SpreadsheetApp.getUi();
  var minhaSS = SpreadsheetApp.getActiveSpreadsheet();

  var resp = ui.prompt(
    "⟳ Sync IDs — " + tipo,
    "Quantos IDs " + tipo + " deseja gerar?",
    ui.ButtonSet.OK_CANCEL
  );
  if (resp.getSelectedButton() !== ui.Button.OK) return; // cancelado — não reporta ao HUB

  var qtd = parseInt(resp.getResponseText(), 10);
  if (isNaN(qtd) || qtd <= 0) { ui.alert("Número inválido."); return; }

  // ── Abre a planilha do chefe ──
  var chefeSS, chefeSH, configSH;
  try {
    chefeSS  = SpreadsheetApp.openById(CHEFE_SHEET_ID);
    chefeSH  = chefeSS.getSheetByName(CHEFE_ABA);
    configSH = chefeSS.getSheetByName(CONFIG_ABA);
  } catch (e) {
    var msgAbrir = "Erro ao abrir a planilha do chefe: " + e.message;
    atualizarHub('❌ ERRO (Sync IDs ' + tipo + '): ' + msgAbrir, _hubChefeUrl(), _hubDestinoUrl(), null);
    ui.alert("❌ " + msgAbrir);
    return;
  }

  if (!chefeSH) {
    var msgAba1 = "Aba '" + CHEFE_ABA + "' não encontrada.";
    atualizarHub('❌ ERRO (Sync IDs ' + tipo + '): ' + msgAba1, _hubChefeUrl(), _hubDestinoUrl(), null);
    ui.alert(msgAba1);
    return;
  }
  if (!configSH) {
    var msgAba2 = "Aba 'Config' não encontrada.";
    atualizarHub('❌ ERRO (Sync IDs ' + tipo + '): ' + msgAba2, _hubChefeUrl(), _hubDestinoUrl(), null);
    ui.alert(msgAba2);
    return;
  }

  // ── Lê Config ──
  var configData = configSH.getDataRange().getValues();
  var configRow  = tipo === "SX" ? CONFIG_SX_ROW - 1 : CONFIG_AMZ_ROW - 1;
  var linha      = configData[configRow];
  if (!linha) {
    var msgCfg = "Linha " + (configRow + 1) + " da aba Config não encontrada.";
    atualizarHub('❌ ERRO (Sync IDs ' + tipo + '): ' + msgCfg, _hubChefeUrl(), _hubDestinoUrl(), null);
    ui.alert("❌ " + msgCfg);
    return;
  }
  var prefixo    = String(linha[0] || "");
  var sufixo     = String(linha[1] || "");
  var tamanho    = parseInt(linha[2]) || (tipo === "SX" ? 8 : 6);
  var ultimo     = parseInt(linha[3]) || 0;

  // ── Determina onde gravar: depois do último ID (B ou C) da planilha do chefe ──
  var col           = tipo === "SX" ? COL_SX : COL_AMZ;
  var primeiraVazia = _proximaLinhaLivre(chefeSH);

  // Garante linhas suficientes no fim da planilha do chefe
  var maxR = chefeSH.getMaxRows();
  if (primeiraVazia + qtd - 1 > maxR) chefeSH.insertRowsAfter(maxR, primeiraVazia + qtd - 1 - maxR);

  // Segurança: nunca grava por cima de algo que já existe
  var destino = chefeSH.getRange(primeiraVazia, col, qtd, 1).getValues();
  for (var k = 0; k < destino.length; k++) {
    if (destino[k][0] !== "") {
      var msgOcupado = "A linha " + (primeiraVazia + k) + " da coluna " + (tipo === "SX" ? "B" : "C") + " já tem conteúdo. Nada foi gravado.";
      atualizarHub('❌ ERRO (Sync IDs ' + tipo + '): ' + msgOcupado, _hubChefeUrl(), _hubDestinoUrl(), null);
      ui.alert("❌ " + msgOcupado);
      return;
    }
  }

  // ── Gera os IDs ──
  var ids = [];
  for (var j = 0; j < qtd; j++) {
    var num = (ultimo + j + 1).toString().padStart(tamanho, "0");
    ids.push([prefixo + num + sufixo]);
  }

  // ── Escreve no chefe e atualiza contador ──
  try {
    chefeSH.getRange(primeiraVazia, col, qtd, 1).setValues(ids);
    configSH.getRange(configRow + 1, 4).setValue(ultimo + qtd);
    SpreadsheetApp.flush();
  } catch (e) {
    var msgEscrita = "Erro ao escrever na planilha do chefe: " + e.message;
    atualizarHub('❌ ERRO (Sync IDs ' + tipo + '): ' + msgEscrita, _hubChefeUrl(), _hubDestinoUrl(), null);
    ui.alert("❌ " + msgEscrita);
    return;
  }

  // ── Sucesso ──
  atualizarHub(
    '✅ OK — ' + qtd + ' ID' + (qtd > 1 ? 's' : '') + ' ' + tipo +
    ' gerado' + (qtd > 1 ? 's' : '') + ' (Sync IDs)',
    _hubChefeUrl(),
    _hubDestinoUrl(),
    null
  );

  var listaIDs = ids.map(function(r) { return r[0]; }).join("\n");
  ui.alert(
    "✅ " + qtd + " IDs " + tipo + " gerados",
    "Gravados na planilha do chefe a partir da linha " + primeiraVazia + ".\n\nIDs gerados:\n\n" + listaIDs,
    ui.ButtonSet.OK
  );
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