// ============================================================
// UL_Location_IBGE.gs   (arquivo NOVO — cole como um arquivo a mais
// no mesmo projeto Apps Script da planilha UL_Location_Taxonomy)
//
// importarIBGE(): lê a lista oficial de municípios do IBGE e
// ACRESCENTA na aba "Cidades" os que ainda não existem (ADICIONAR).
// Nunca apaga nem altera linhas existentes. Grafias diferentes
// ficam só no log (Ver > Registros de execução).
// criarGatilhoMensalIBGE(): roda importarIBGE() todo dia 1.
// ============================================================
const IBGE_URL = 'https://servicodados.ibge.gov.br/api/v1/localidades/municipios';

function normIBGE_(s) {
  return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ').trim();
}
function slugIBGE_(s) { return normIBGE_(s).replace(/ /g, '-'); }

function importarIBGE() {
  const resp = UrlFetchApp.fetch(IBGE_URL, { muteHttpExceptions: true });
  if (resp.getResponseCode() !== 200) throw new Error('IBGE respondeu ' + resp.getResponseCode());
  const munis = JSON.parse(resp.getContentText());

  const aba = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Cidades');
  const dados = aba.getDataRange().getValues().slice(1);
  const tem = new Set(dados.map(r => normIBGE_(r[1]) + '|' + String(r[2]).toUpperCase()));

  const novas = [];
  munis.forEach(m => {
    const uf = (m.microrregiao ? m.microrregiao.mesorregiao.UF
      : m['regiao-imediata']['regiao-intermediaria'].UF);
    const chave = normIBGE_(m.nome) + '|' + uf.sigla;
    if (tem.has(chave)) return;
    novas.push(['cid-' + slugIBGE_(m.nome), m.nome, uf.sigla, uf.nome, uf.regiao.nome, 'Não', '', '']);
  });

  if (novas.length) {
    aba.getRange(aba.getLastRow() + 1, 1, novas.length, 8).setValues(novas);
  }
  console.log('IBGE: ' + munis.length + ' municípios · adicionados: ' + novas.length);
  novas.forEach(n => console.log('  + ' + n[1] + ' / ' + n[2]));
  return novas.length;
}

function criarGatilhoMensalIBGE() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'importarIBGE')
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('importarIBGE').timeBased().onMonthDay(1).atHour(6).create();
}
