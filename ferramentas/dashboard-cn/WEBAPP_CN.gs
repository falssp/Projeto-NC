// ============================================================
// WEBAPP_CN.gs — Dashboard Campaign Local
// Instalado na planilha PESSOAL — lê direto da CORP ORIGINAL
//
// Se a original estiver inacessível, lê esta própria planilha
// (que é uma cópia da original, mantida pelo SYNC_ORIGINAL.gs).
//
// DEPLOY (só na primeira vez, ou se mudar a URL):
//   Implantar → Nova implantação → App da Web
//   • Executar como: EU (minha conta)
//   • Quem tem acesso: Qualquer pessoa
//   Para atualizar o código mantendo a mesma URL: Implantar →
//   Gerenciar implantações → ✏ → Versão: Nova versão → Implantar.
//
// Teste rápido: abra a URL do app com  ?diag=1  (mostra as abas lidas).
// ============================================================

var WEBAPP_ORIGEM_ID    = '1dZ-TiUcFgjdc45Fpc9frztG1Bqsi9e0F0aAHQzXoHjw'; // corp original
var WEBAPP_PRIMEIRO_ANO = 2025; // 2024 excluído (estrutura diferente)

function doGet(e) {
  var p = (e && e.parameter) || {};
  var resposta;
  try {
    resposta = p.diag ? diagnostico_() : { ok: true, sync: new Date().toISOString(), rows: lerTodasAsAbas() };
    if (resposta.rows) resposta.total = resposta.rows.length;
  } catch (err) {
    resposta = { ok: false, error: err.message };
  }
  var json = JSON.stringify(resposta);
  if (p.callback && /^[\w.$]+$/.test(p.callback)) { // JSONP (só nomes de função válidos)
    return ContentService.createTextOutput(p.callback + '(' + json + ')')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}

function abrirPlanilha_() {
  try {
    return { ss: SpreadsheetApp.openById(WEBAPP_ORIGEM_ID), fonte: 'original' };
  } catch (e) {
    var local = SpreadsheetApp.getActiveSpreadsheet();   // cópia pessoal da original
    if (!local) throw new Error('Sem acesso à planilha original e sem planilha local: ' + e.message);
    return { ss: local, fonte: 'cópia pessoal' };
  }
}

function lerTodasAsAbas() {
  var ss       = abrirPlanilha_().ss;
  var tz       = ss.getSpreadsheetTimeZone();
  var anoAtual = new Date().getFullYear();
  var resultado = [];

  for (var ano = WEBAPP_PRIMEIRO_ANO; ano <= anoAtual + 1; ano++) {
    var aba = ss.getSheetByName(String(ano));
    if (!aba) continue;
    var dados = aba.getDataRange().getValues();

    // cabeçalho = primeira linha (até a 5ª) que contém "Data de Inclusão"; senão, a linha 1
    var h = 0;
    for (var k = 0; k < Math.min(5, dados.length); k++) {
      if (String(dados[k][0]).trim() === 'Data de Inclusão') { h = k; break; }
    }
    if (dados.length < h + 2) continue;
    var cab = dados[h].map(function (c) { return String(c).trim(); });

    for (var i = h + 1; i < dados.length; i++) {
      var linha = dados[i];
      var obj = {};
      var temDado = false;
      for (var j = 0; j < cab.length; j++) {
        if (!cab[j]) continue;
        var v = linha[j];
        if (v instanceof Date) v = Utilities.formatDate(v, tz, 'dd/MM'); // o dashboard completa com o ano da aba
        if (v !== '' && v !== null && v !== undefined) temDado = true;
        obj[cab[j]] = v;
      }
      if (!temDado) continue; // pula linhas totalmente vazias
      obj._ano = String(ano);
      resultado.push(obj);
    }
  }
  return resultado;
}

function diagnostico_() {
  var a = abrirPlanilha_();
  var anoAtual = new Date().getFullYear();
  var abas = [];
  for (var ano = WEBAPP_PRIMEIRO_ANO; ano <= anoAtual + 1; ano++) {
    var s = a.ss.getSheetByName(String(ano));
    abas.push({ aba: String(ano), existe: !!s, linhas: s ? s.getLastRow() : 0 });
  }
  return { ok: true, fonte: a.fonte, planilha: a.ss.getName(), abas: abas };
}
