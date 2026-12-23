/***************************************
 * 🚀 CARGA INICIAL
 * Rodar UMA VEZ em planilhas novas
 * Popula a aba Usuarios com a equipe do ambiente (tabela AMB em 0_Ambiente.gs)
 ***************************************/

function cargaInicial() {
  const ss       = SpreadsheetApp.getActiveSpreadsheet();
  const usuarios = ss.getSheetByName(CONFIG.abas.usuarios);

  const lastRow = usuarios.getLastRow();
  if (lastRow > 1) {
    usuarios.getRange(2, 1, lastRow - 1, 9).clearContent();
  }

  if (usuarios.getMaxColumns() > 9) {
    usuarios.deleteColumns(10, usuarios.getMaxColumns() - 9);
  }

  const aprovadoPor = AMB.aprovadoPor;

  const dados = AMB.usuarios.map(function (u) { return u.concat([aprovadoPor, "", ""]); });

  usuarios.getRange(2, 1, dados.length, 9).setValues(dados);

  atualizarUsuarios();
  formatarUsuarios();
  protegerEstrutura();

  log("cargaInicial: " + dados.length + " usuarios carregados.");
  SpreadsheetApp.getUi().alert("Carga inicial concluida! " + dados.length + " usuarios cadastrados.");
}

/***************************************
 * 🔄 MIGRAR ABAS EXISTENTES
 ***************************************/

function migrarAbasExistentes() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  const fixas = [CONFIG.abas.painel, CONFIG.abas.usuarios, CONFIG.abas.geral];

  ss.getSheets().forEach(sheet => {
    const nome = sheet.getName();
    if (fixas.includes(nome)) return;
    formatarAbaUsuario(sheet);
    log("migrarAbasExistentes: " + nome + " atualizada.");
  });

  log("migrarAbasExistentes: concluida.");
}
