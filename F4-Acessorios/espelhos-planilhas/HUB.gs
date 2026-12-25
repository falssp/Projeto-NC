/*****************************************************
 * HUB.gs — substitui o código existente do HUB.gs
 * (arquivo principal do Apps Script do HUB)
 *
 * ATENÇÃO: substitua TODO o conteúdo do HUB.gs por este.
 *****************************************************/

// ─────────────────────────────────────────────────
//  LARGURAS FIXAS POR ABA
//  Formato: [largura, alinhamento ('c'=center, 'l'=left)]
// ─────────────────────────────────────────────────
const LARGURAS_ABAS = {
  'Referência': [
    [460, 'l'], [100, 'c'], [100, 'c'], [550, 'l'], [645, 'l']
  ],
  '_log': [
    [450, 'l'], [200, 'c'], [600, 'l'], [100, 'c'], [100, 'c'], [110, 'c'], [110, 'c']
  ]
};

const ABAS_LOG = ['Geral'].concat(
  ['Campaign Local','Campaign Local Pessoal','Dicionário - Grasp 2026','IDs da Unilever - Chefe',
   'IDs da Unilever sem Ad Server','Influencer Name','Influencer Name (antigo)','Glossário 2026',
   'UL Onboarding PPT','Location']
);

// Abas técnicas: sempre ocultas
const ABAS_OCULTAS = ['_lock'];


// ─────────────────────────────────────────────────
//  PLANOS — fonte única: Referência, abas de log e Geral
//  aba = nome da aba de log no HUB ('' = não tem aba própria)
// ─────────────────────────────────────────────────
const HUB_URL = 'https://docs.google.com/spreadsheets/d/';
const PLANOS = [
  { plano: 'Geral', aba: '', origem: '', destino: '', trigger: '—',
     obs: 'Aba consolidada (log de todas as plataformas)' },
  { plano: 'Campaign Local', aba: 'Campaign Local',
     origem: HUB_URL + '1dZ-TiUcFgjdc45Fpc9frztG1Bqsi9e0F0aAHQzXoHjw',
     destino: HUB_URL + '1SfrPlVwEhRw2IAtAOCVv_Itx-znz4XB3I25FoUbFdcc/edit?gid=397344097',
     trigger: 'Diário (+ anual / semanal conforme aba)', obs: '—' },
  { plano: 'Campaign Local Pessoal', aba: 'Campaign Local Pessoal',
     origem: '',
     destino: HUB_URL + '1SfrPlVwEhRw2IAtAOCVv_Itx-znz4XB3I25FoUbFdcc/edit?gid=397344097',
     trigger: 'A cada 6h', obs: 'Cópia pessoal da Campaign Local' },
  { plano: 'Dicionário - Grasp 2026', aba: 'Dicionário - Grasp 2026',
     origem: HUB_URL + '17vc4UfMz-o2Oz0unAnJlErhHd_2n34tvlFxFnPgTIok',
     destino: HUB_URL + '1EpIBzL99_Dh03MySNE-hHiToeN4HiN5yeHSf6XLEEBw/edit?gid=152563975',
     trigger: 'Semanal (segunda 9h) + manual', obs: '—' },
  { plano: 'IDs da Unilever - Chefe', aba: 'IDs da Unilever - Chefe',
     origem: HUB_URL + '17reFaVIatWRvNa-KpnLPsFUEV8WnxrNC2fsEHO5lU6s',
     destino: HUB_URL + '1kcW8wlRXFua9RV24BI7c7FqbsMN-90ywxq7VCmQoQXI/edit?gid=1885166653',
     trigger: 'A cada hora (fallback)', obs: '—' },
  { plano: 'IDs da Unilever sem Ad Server', aba: 'IDs da Unilever sem Ad Server',
     origem: HUB_URL + '1qHDQx4rBJrb1bNrOIr_b_R_4qMND72ZsnyPWUSLoLkc',
     destino: HUB_URL + '1WZf3wiiZYoMqr7XH5UlUpzHggIwUTQE0JlTlhLr-46o/edit?gid=1272417989',
     trigger: 'A cada hora (fallback)', obs: 'Adicionado em 13/06 — confirmar origem/destino' },
  { plano: 'Influencer Name', aba: 'Influencer Name',
     origem: HUB_URL + '1fWfXCc030JTV6_eEg6dPi1SZf8ecBr7d3WEnOnmSBGg',
     destino: HUB_URL + '1fbM3XJfe212P8i-iFaUkbb0tom4FN6kp02ReT8tUoZA/edit?gid=1867246301',
     trigger: 'Espelho automático a cada 5 min (pessoal ← corp)',
     obs: 'Origem = Google Sheets oficial (substituiu o Excel Online). Destino = backup espelho' },
  { plano: 'Influencer Name (antigo)', aba: 'Influencer Name (antigo)',
     origem: HUB_URL + '1HlWrUbQGstYtb6NZUHpDNmVYmXJFUOyJ',
     destino: HUB_URL + '1PEBpspeDx8gFUYVoVYkdJgj3E5KU2GTvf7VqBBuG9hQ/edit?gid=1453213596',
     trigger: 'Encerrado (histórico)', obs: 'Excel Online antigo e cópia _old' },
  { plano: 'Glossário 2026', aba: 'Glossário 2026',
     origem: '',
     destino: HUB_URL + '1hlLAFEkiU8bR67vCg337f9kcRGxhDeKg6XKwocE8J2Y/edit?gid=0',
     trigger: 'Confirmar', obs: 'Cópia de [UL] Glossário 2026 — informar a origem corp' },
  { plano: 'Mapamento de IDs', aba: '',
     origem: HUB_URL + '1qHDQx4rBJrb1bNrOIr_b_R_4qMND72ZsnyPWUSLoLkc/edit?pli=1&gid=0#gid=0',
     destino: HUB_URL + '1WZf3wiiZYoMqr7XH5UlUpzHggIwUTQE0JlTlhLr-46o',
     trigger: 'Pendente — hub ainda não integrado', obs: '—' },
  { plano: 'UL | Onboarding Initiative (PPT)', aba: 'UL Onboarding PPT',
     origem: 'https://docs.google.com/presentation/d/1qVFFA5ijilJBw4eapPBMe2GMnP0W8Kwx/edit',
     destino: 'https://docs.google.com/presentation/d/1YLvJBiATGLoTRV1TYcFtao7t8cFQwqW0_WLENJ63u9c/edit',
     trigger: 'Mensal + manual', obs: 'Backup PPT: tenta cópia pessoal, fallback Drive' },
  { plano: 'Location (Taxonomy)', aba: 'Location',
     origem: 'https://script.google.com/macros/s/AKfycbxSadtiYgYohvVsFYNgpWEb0M5Pz9QA3igXIvpL97BY4BADd2l5Zc2Zyrpzr2UfvKkc7g/exec',
     destino: HUB_URL + '1KngK88Y8CebqnrBavAFmwiUCKEqsv4_2tSMxpN3oEJE',
     trigger: 'Diário 6h UTC (GitHub Actions)',
     obs: 'GAS serve JSON → GitHub Actions commita location.json' }
];

// Cria a aba de log de cada plano que ainda não tem, e registra o plano no Geral
function criarAbasFaltantes() {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try { return _criarAbasFaltantes(); } finally { lock.releaseLock(); }
}

function _criarAbasFaltantes() {
  const hub = SpreadsheetApp.getActiveSpreadsheet();
  const geral = hub.getSheetByName('Geral');
  const cab = [['PLATAFORMA', 'ATUALIZADO EM', 'STATUS', 'ORIGEM', 'DESTINO', 'ALTERAÇÕES', 'EXECUÇÕES']];
  const criadas = [];
  const agora = Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'dd/MM/yyyy HH:mm:ss');

  // garante cabeçalho do Geral
  if (geral && geral.getLastRow() === 0) geral.getRange(1, 1, 1, 7).setValues(cab);

  const noGeral = geral ? geral.getRange(2, 1, Math.max(geral.getLastRow() - 1, 1), 1).getValues().flat() : [];

  PLANOS.forEach(p => {
    if (!p.aba) return;
    let sh = hub.getSheetByName(p.aba);
    if (!sh) {
      sh = hub.insertSheet(p.aba);
      sh.getRange(1, 1, 1, 7).setValues(cab)
        .setBackground('#1a237e').setFontColor('#FFFFFF').setFontWeight('bold');
      sh.setFrozenRows(1);
      sh.setHiddenGridlines(true);
      if (sh.getMaxColumns() > 7) sh.deleteColumns(8, sh.getMaxColumns() - 7);
      criadas.push(p.aba);
    }
    // registra no Geral se o plano ainda não aparece lá
    if (geral && noGeral.indexOf(p.plano) === -1 && noGeral.indexOf(p.aba) === -1) {
      geral.insertRowsAfter(1, 1);
      geral.getRange(2, 1, 1, 7).setValues([[p.plano, agora, '🆕 CADASTRADA NO HUB', 'ABRIR', 'ABRIR', 0, 0]]);
      noGeral.push(p.plano);
    }
  });
  return criadas;
}

// ─────────────────────────────────────────────────
//  ONOPEN — roda automaticamente ao abrir o HUB
// ─────────────────────────────────────────────────
function onOpen() {
  const ui = SpreadsheetApp.getUi();

  ui.createMenu('🛠️ HUB')
    .addItem('➕ Criar abas faltantes + Geral', 'criarAbasFaltantes')
    .addItem('📋 Atualizar aba Referência', 'criarOuAtualizarReferencia')
    .addItem('↔️ Ajustar larguras (todas as abas)', 'ajustarTodasAsAbas')
    .addSeparator()
    .addItem('🔄 Fazer tudo (abas + Referência + larguras)', 'rotinaCompleta')
    .addToUi();

  ui.createMenu('🎞️ Backup PPT')
    .addItem('▶ Sincronizar agora', 'pptSincronizarAgora')
    .addSeparator()
    .addItem('⏰ Ativar trigger mensal', 'pptConfigurarTriggerMensal')
    .addItem('🗑️ Remover trigger', 'pptRemoverTrigger')
    .addToUi();
  // (não ajusta abas aqui: abrir o HUB tem que ser leve, senão estoura o tempo do serviço Planilhas)
}

// ─────────────────────────────────────────────────
//  ROTINA COMPLETA
// ─────────────────────────────────────────────────
function _retry(fn, tentativas) {
  tentativas = tentativas || 4;
  for (let i = 1; i <= tentativas; i++) {
    try { return fn(); }
    catch (e) {
      const msg = String(e && e.message || e);
      if (i === tentativas || !/tempo limite|timed out|Service Spreadsheets|temporar/i.test(msg)) throw e;
      Utilities.sleep(2000 * i);   // espera e tenta de novo (outros scripts podem estar gravando no HUB)
    }
  }
}

function rotinaCompleta() {
  _retry(criarAbasFaltantes);
  _retry(criarOuAtualizarReferencia);
  _retry(ajustarTodasAsAbas);
  SpreadsheetApp.getUi().alert('✅ Pronto! Referência atualizada e larguras ajustadas em todas as abas.');
}

// ─────────────────────────────────────────────────
//  CRIAR / ATUALIZAR ABA "Referência"
// ─────────────────────────────────────────────────
function criarOuAtualizarReferencia() {
  const hub = SpreadsheetApp.getActiveSpreadsheet();
  let sh = hub.getSheetByName('Referência');
  if (!sh) sh = hub.insertSheet('Referência');

  const COLS = 5;

  const dados = PLANOS;

  sh.clear();
  sh.getRange('A1:E1').setValues([['PLANO', 'ORIGEM', 'DESTINO', 'TRIGGER(S)', 'OBSERVAÇÕES']]);

  const textos = dados.map(d => [d.plano, '', '', d.trigger, d.obs]);
  sh.getRange(2, 1, textos.length, COLS).setValues(textos);

  const rtOrigem = dados.map(d => [
    d.origem
      ? SpreadsheetApp.newRichTextValue().setText('ABRIR').setLinkUrl(d.origem).build()
      : SpreadsheetApp.newRichTextValue().setText('—').build()
  ]);
  const rtDestino = dados.map(d => [
    d.destino
      ? SpreadsheetApp.newRichTextValue().setText('ABRIR').setLinkUrl(d.destino).build()
      : SpreadsheetApp.newRichTextValue().setText('—').build()
  ]);
  sh.getRange(2, 2, dados.length, 1).setRichTextValues(rtOrigem);
  sh.getRange(2, 3, dados.length, 1).setRichTextValues(rtDestino);

  _formatarReferencia(sh, dados.length);
}

function _formatarReferencia(sh, n) {
  const COLS = 5;

  sh.setHiddenGridlines(true);
  sh.setFrozenRows(1);

  sh.setRowHeight(1, 36);
  sh.getRange(1, 1, 1, COLS)
    .setBackground('#1a237e')
    .setFontColor('#FFFFFF')
    .setFontWeight('bold')
    .setFontSize(11)
    .setVerticalAlignment('middle')
    .setHorizontalAlignment('center')
    .setWrap(false);

  const COR_A = '#ffffff';
  const COR_B = '#f0f4ff';

  sh.setRowHeight(2, 32);
  sh.getRange(2, 1, 1, COLS)
    .setBackground('#e8eaf6')
    .setFontColor('#1a237e')
    .setFontWeight('bold')
    .setFontSize(10)
    .setVerticalAlignment('middle')
    .setHorizontalAlignment('left')
    .setWrap(false);

  for (let i = 1; i < n; i++) {
    const linha = i + 2;
    sh.setRowHeight(linha, 32);
    sh.getRange(linha, 1, 1, COLS)
      .setBackground(i % 2 === 0 ? COR_A : COR_B)
      .setFontColor('#212121')
      .setFontWeight('normal')
      .setFontSize(10)
      .setVerticalAlignment('middle')
      .setHorizontalAlignment('left')
      .setWrap(false);
  }

  // ORIGEM e DESTINO centralizadas
  sh.getRange(2, 2, n, 2).setHorizontalAlignment('center');
  sh.getRange(1, 1, sh.getMaxRows(), COLS).setVerticalAlignment('middle');

  const totalLinhas = sh.getMaxRows();
  const limite = Math.max(n + 1, 2);
  if (totalLinhas > limite) sh.deleteRows(limite + 1, totalLinhas - limite);

  const totalCols = sh.getMaxColumns();
  if (totalCols > COLS) sh.deleteColumns(COLS + 1, totalCols - COLS);

  // Larguras fixas da aba Referência
  _aplicarLargurasFix(sh);
}

// ─────────────────────────────────────────────────
//  LARGURAS FIXAS — aplica config mapeada para a aba
//  Retorna true se a aba tem config definida
// ─────────────────────────────────────────────────
function _aplicarLargurasFix(sh) {
  const nome   = sh.getName();
  const config = LARGURAS_ABAS[nome] || (ABAS_LOG.includes(nome) ? LARGURAS_ABAS['_log'] : null);
  if (!config) return false;

  const lastRow = sh.getLastRow();

  config.forEach(([largura, align], i) => {
    sh.setColumnWidth(i + 1, largura);
    if (align === 'c' && lastRow > 1) {
      sh.getRange(2, i + 1, lastRow - 1, 1).setHorizontalAlignment('center');
    }
  });

  return true;
}

// ─────────────────────────────────────────────────
//  AJUSTAR TODAS AS ABAS
// ─────────────────────────────────────────────────
function ajustarTodasAsAbas() {
  const hub  = SpreadsheetApp.getActiveSpreadsheet();
  const abas = hub.getSheets();

  abas.forEach(sh => {
    if (ABAS_OCULTAS.includes(sh.getName())) {
      if (!sh.isSheetHidden() && hub.getSheets().filter(s => !s.isSheetHidden()).length > 1) sh.hideSheet();
      return;
    }
    const lastCol = sh.getLastColumn();
    const lastRow = sh.getLastRow();
    if (lastCol === 0 || lastRow === 0) return;

    // Remove colunas em branco além do conteúdo
    const totalCols = sh.getMaxColumns();
    if (totalCols > lastCol) {
      sh.deleteColumns(lastCol + 1, totalCols - lastCol);
    }

    sh.getRange(1, 1, lastRow, lastCol)
      .setWrap(false)
      .setVerticalAlignment('middle');

    // Cabeçalho sempre centralizado
    sh.getRange(1, 1, 1, lastCol).setHorizontalAlignment('center');

    // Aplica larguras fixas mapeadas
    _aplicarLargurasFix(sh);

  });
  SpreadsheetApp.flush();
}