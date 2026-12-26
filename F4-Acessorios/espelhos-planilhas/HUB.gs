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
// '_lock' é técnica; as outras estão paradas (ficam ocultas, nada é apagado)
const ABAS_OCULTAS = ['Campaign Local', 'Influencer Name (antigo)', '_lock'];


// ─────────────────────────────────────────────────
//  PLANOS — fonte única: Referência, abas de log e Geral
//  aba = nome da aba de log no HUB ('' = não tem aba própria)
// ─────────────────────────────────────────────────
const HUB_URL = 'https://docs.google.com/spreadsheets/d/';
const PLANOS = [
  { plano: 'Geral', aba: '', origem: '', destino: '', trigger: '—',
     obs: 'Aba consolidada (log de todas as plataformas)' },
  { plano: 'Campaign Local', aba: 'Campaign Local',   // original (sem log próprio): quem registra é o 'Campaign Local Pessoal'
     origem: HUB_URL + '1dZ-TiUcFgjdc45Fpc9frztG1Bqsi9e0F0aAHQzXoHjw',
     destino: HUB_URL + '1SfrPlVwEhRw2IAtAOCVv_Itx-znz4XB3I25FoUbFdcc/edit?gid=397344097',
     trigger: 'Diário (+ anual / semanal conforme aba)', obs: '—' },
  // sem mudança o sync só registra 1x/dia: intervalo máximo = 24h + ciclo de 6h
  { plano: 'Campaign Local Pessoal', limiteH: 32, aba: 'Campaign Local Pessoal',
     origem: HUB_URL + '1dZ-TiUcFgjdc45Fpc9frztG1Bqsi9e0F0aAHQzXoHjw',
     destino: HUB_URL + '1SfrPlVwEhRw2IAtAOCVv_Itx-znz4XB3I25FoUbFdcc/edit?gid=397344097',
     trigger: 'A cada 6h (sem mudança, registra 1x/dia)', obs: 'Cópia pessoal da Campaign Local' },
  { plano: 'Dicionário - Grasp 2026', limiteH: 26, aba: 'Dicionário - Grasp 2026',
     origem: HUB_URL + '17vc4UfMz-o2Oz0unAnJlErhHd_2n34tvlFxFnPgTIok',
     destino: HUB_URL + '1EpIBzL99_Dh03MySNE-hHiToeN4HiN5yeHSf6XLEEBw/edit?gid=152563975',
     trigger: 'A cada hora (sem mudança, registra 1x/dia) + manual', obs: '—' },
  { plano: 'IDs da Unilever - Chefe', limiteH: 26, aba: 'IDs da Unilever - Chefe',
     origem: HUB_URL + '17reFaVIatWRvNa-KpnLPsFUEV8WnxrNC2fsEHO5lU6s',
     destino: HUB_URL + '1kcW8wlRXFua9RV24BI7c7FqbsMN-90ywxq7VCmQoQXI/edit?gid=1885166653',
     trigger: 'A cada hora (fallback)', obs: '—' },
  { plano: 'IDs da Unilever sem Ad Server', limiteH: 26, aba: 'IDs da Unilever sem Ad Server',
     origem: HUB_URL + '1qHDQx4rBJrb1bNrOIr_b_R_4qMND72ZsnyPWUSLoLkc',
     destino: HUB_URL + '1WZf3wiiZYoMqr7XH5UlUpzHggIwUTQE0JlTlhLr-46o/edit?gid=1272417989',
     trigger: 'A cada hora (fallback)', obs: '—' },
  { plano: 'Influencer Name', limiteH: 26, aba: 'Influencer Name',
     origem: HUB_URL + '1fWfXCc030JTV6_eEg6dPi1SZf8ecBr7d3WEnOnmSBGg',
     destino: HUB_URL + '1fbM3XJfe212P8i-iFaUkbb0tom4FN6kp02ReT8tUoZA/edit?gid=1867246301',
     trigger: 'Espelho automático a cada 5 min (pessoal ← corp)',
     obs: 'Origem = Google Sheets oficial (substituiu o Excel Online). Destino = backup espelho' },
  { plano: 'Influencer Name (antigo)', aba: 'Influencer Name (antigo)',
     origem: HUB_URL + '1HlWrUbQGstYtb6NZUHpDNmVYmXJFUOyJ',
     destino: HUB_URL + '1PEBpspeDx8gFUYVoVYkdJgj3E5KU2GTvf7VqBBuG9hQ/edit?gid=1453213596',
     trigger: 'Encerrado (histórico)', obs: 'Excel Online antigo e cópia _old' },
  { plano: 'Glossário 2026', limiteH: 50, aba: 'Glossário 2026',
     origem: HUB_URL + '1qIJIAz8UnYxHsRk1I5eRl1S9oPbewJhi7l7PjDnvgs0',
     destino: HUB_URL + '1hlLAFEkiU8bR67vCg337f9kcRGxhDeKg6XKwocE8J2Y/edit?gid=0',
     trigger: 'Diário 8h (publica o HTML do dicionário no GitHub se mudou)',
     obs: 'Alimenta o Dicionário de Taxonomias UL (taxonomias-ul.html)' },
  { plano: 'UL | Onboarding Initiative (PPT)', aba: 'UL Onboarding PPT',
     origem: 'https://docs.google.com/presentation/d/1qVFFA5ijilJBw4eapPBMe2GMnP0W8Kwx/edit',
     destino: 'https://docs.google.com/presentation/d/1YLvJBiATGLoTRV1TYcFtao7t8cFQwqW0_WLENJ63u9c/edit',
     trigger: 'Mensal + manual', obs: 'Backup PPT: tenta cópia pessoal, fallback Drive' },
  { plano: 'Location (Taxonomy)', limiteH: 50, aba: 'Location',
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
  if (criadas.length) ordenarAbas();
  return criadas;
}


// ─────────────────────────────────────────────────
//  SAÚDE — painel + alerta por e-mail quando um plano para de rodar
//  limiteH (em PLANOS) = horas máximas sem registro no Geral
// ─────────────────────────────────────────────────
const ABA_SAUDE = 'Saúde';

function _parseData(v) {
  if (v instanceof Date) return v;
  const m = String(v).match(/(\d{2})\/(\d{2})\/(\d{4})[ T](\d{2}):(\d{2})(?::(\d{2}))?/);
  return m ? new Date(+m[3], +m[2] - 1, +m[1], +m[4], +m[5], +(m[6] || 0)) : null;
}

function _estadoPlanos() {
  const hub = SpreadsheetApp.getActiveSpreadsheet();
  const geral = hub.getSheetByName('Geral');
  const ult = {};
  if (geral && geral.getLastRow() > 1) {
    geral.getRange(2, 1, geral.getLastRow() - 1, 3).getValues().forEach(r => {
      const d = _parseData(r[1]);
      if (!d || String(r[2]).indexOf('🆕') === 0) return;
      if (!ult[r[0]] || d > ult[r[0]].data) ult[r[0]] = { data: d, status: String(r[2]) };
    });
  }
  const agora = new Date();
  return PLANOS.filter(p => p.limiteH).map(p => {
    const u = ult[p.plano];
    const horas = u ? (agora - u.data) / 3600000 : null;
    const erro = u && /ERRO|DIFEREN/.test(u.status);
    const parado = horas === null || horas > p.limiteH;
    return { plano: p.plano, limiteH: p.limiteH, data: u ? u.data : null, status: u ? u.status : '— sem registro —',
             horas: horas, situacao: erro ? '🔴 COM ERRO' : parado ? '🟠 PARADO' : '🟢 OK' };
  });
}

function atualizarPainelSaude() {
  const hub = SpreadsheetApp.getActiveSpreadsheet();
  let sh = hub.getSheetByName(ABA_SAUDE);
  if (!sh) { sh = hub.insertSheet(ABA_SAUDE); ordenarAbas(); }
  const est = _estadoPlanos();
  const linhas = est.map(e => [e.plano, e.situacao, e.data || '—', e.horas === null ? '—' : Math.round(e.horas * 10) / 10, e.limiteH, e.status]);
  sh.clear();
  sh.getRange(1, 1, 1, 6).setValues([['PLANO', 'SITUAÇÃO', 'ÚLTIMO REGISTRO', 'HORAS SEM RODAR', 'LIMITE (h)', 'ÚLTIMO STATUS']])
    .setBackground('#1a237e').setFontColor('#FFFFFF').setFontWeight('bold').setHorizontalAlignment('center');
  if (linhas.length) {
    sh.getRange(2, 1, linhas.length, 6).setValues(linhas).setVerticalAlignment('middle');
    sh.getRange(2, 3, linhas.length, 1).setNumberFormat('dd/MM/yyyy HH:mm:ss');
    sh.getRange(2, 2, linhas.length, 4).setHorizontalAlignment('center');
  }
  sh.setFrozenRows(1); sh.setHiddenGridlines(true);
  // mesmo visual das abas de log: cabeçalho 36px/11pt, linhas 28px/10pt, fundo claro, 🔴 vermelho / 🟠 amarelo
  sh.setRowHeight(1, 36);
  sh.getRange(1, 1, 1, 6).setFontSize(11).setVerticalAlignment('middle').setWrap(false);
  if (linhas.length) {
    const fundos = linhas.map(l => {
      const c = String(l[1]).indexOf('🔴') === 0 ? '#ffebee' : String(l[1]).indexOf('🟠') === 0 ? '#fff8e1' : '#f0f4ff';
      return [c, c, c, c, c, c];
    });
    sh.getRange(2, 1, linhas.length, 6).setBackgrounds(fundos).setFontColor('#212121').setFontSize(10)
      .setFontWeight('normal').setVerticalAlignment('middle').setWrap(false);
    sh.getRange(2, 1, linhas.length, 1).setHorizontalAlignment('left');
    sh.getRange(2, 6, linhas.length, 1).setHorizontalAlignment('left');
    sh.getRange(2, 4, linhas.length, 2).setFontColor('#1a237e').setFontWeight('bold');
    sh.setRowHeights(2, linhas.length, 28);
  }
  [260, 130, 170, 150, 100, 360].forEach((w, i) => sh.setColumnWidth(i + 1, w));
  if (sh.getMaxRows() > linhas.length + 1) sh.deleteRows(linhas.length + 2, sh.getMaxRows() - linhas.length - 1);
  if (sh.getMaxColumns() > 6) sh.deleteColumns(7, sh.getMaxColumns() - 6);
  return est;
}

// Roda de hora em hora: atualiza o painel e manda 1 e-mail por dia por plano com problema
function verificarSaudeHub() {
  try { normalizarLogs(); } catch (e) { Logger.log('normalizarLogs: ' + e.message); }   // linhas novas dos scripts nascem certas; isto é só a rede de segurança
  _ocultarAbas();
  const est = atualizarPainelSaude();
  const prop = PropertiesService.getScriptProperties();
  const agora = Date.now();
  try { _resumoSemanal(est, prop); } catch (e) { Logger.log('Resumo semanal: ' + e.message); }
  const problemas = est.filter(e => e.situacao !== '🟢 OK').filter(e => {
    const k = 'alerta_' + e.plano;
    if (agora - Number(prop.getProperty(k) || 0) < 24 * 3600 * 1000) return false;
    prop.setProperty(k, String(agora));
    return true;
  });
  est.filter(e => e.situacao === '🟢 OK').forEach(e => prop.deleteProperty('alerta_' + e.plano));
  if (!problemas.length) return;
  const corpo = problemas.map(e => e.situacao + ' ' + e.plano + ' — último registro: ' +
    (e.data ? Utilities.formatDate(e.data, 'America/Sao_Paulo', 'dd/MM/yyyy HH:mm') : 'nunca') +
    ' (limite ' + e.limiteH + 'h) — ' + e.status).join('\n');
  try {
    MailApp.sendEmail(Session.getEffectiveUser().getEmail(), '⚠ HUB: ' + problemas.length + ' plano(s) com problema',
      corpo + '\n\nPainel: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl());
  } catch (e) { Logger.log('E-mail: ' + e.message); }
}

// Segunda, a partir das 9h: e-mail com a situação de todos os planos, mesmo sem problema.
// Se ele não chegar, o próprio monitoramento parou.
function _resumoSemanal(est, prop) {
  const tz = 'America/Sao_Paulo', hoje = new Date();
  if (Utilities.formatDate(hoje, tz, 'u') !== '1' || Number(Utilities.formatDate(hoje, tz, 'H')) < 9) return;
  const dia = Utilities.formatDate(hoje, tz, 'yyyy-MM-dd');
  if (prop.getProperty('resumo_semanal') === dia) return;
  const ruins = est.filter(e => e.situacao !== '🟢 OK').length;
  const linhas = est.map(e => e.situacao + ' ' + e.plano + ' — último registro: ' +
    (e.data ? Utilities.formatDate(e.data, tz, 'dd/MM/yyyy HH:mm') : 'nunca'));
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(),
    'HUB: resumo semanal — ' + (ruins ? ruins + ' plano(s) com problema' : 'tudo OK'),
    linhas.join('\n') + '\n\nPainel: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl());
  prop.setProperty('resumo_semanal', dia);   // só marca depois de enviar
}

function instalarGatilhoSaude() {
  ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === 'verificarSaudeHub') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('verificarSaudeHub').timeBased().everyHours(1).create();
}

// ─────────────────────────────────────────────────
//  ONOPEN — roda automaticamente ao abrir o HUB
// ─────────────────────────────────────────────────
function onOpen() {
  const ui = SpreadsheetApp.getUi();

  ui.createMenu('🛠️ HUB')
    .addItem('➕ Criar abas faltantes + Geral', 'criarAbasFaltantes')
    .addItem('📋 Atualizar aba Referência', 'criarOuAtualizarReferencia')
    .addItem('🩺 Atualizar painel de saúde', 'atualizarPainelSaude')
    .addItem('↔️ Ajustar larguras (todas as abas)', 'ajustarTodasAsAbas')
    .addItem('🧹 Corrigir formato dos logs', 'corrigirLogsMenu')
    .addItem('🔠 Ordenar abas (Referência, Geral, Saúde, A→Z)', 'ordenarAbas')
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
  _retry(atualizarPainelSaude);
  ordenarAbas();            // Saúde pode ter sido criada agora
  instalarGatilhoSaude();   // alerta por e-mail liga junto, sem passo avulso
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
//  FORMATO PADRÃO DOS LOGS (Geral + 1 aba por plano)
//  Os scripts de backup inserem a linha nova no topo; o Sheets copia o formato
//  da linha 1 (cabeçalho azul) para ela. Aqui o formato é refeito do zero:
//  fundo claro (alterna por plataforma no Geral), ❌ vermelho, ⚠ amarelo,
//  datas formatadas, ABRIR com link, números centralizados em azul.
// ─────────────────────────────────────────────────
const LOCATION_JSON_URL = 'https://github.com/falssp/Projeto-NC/blob/main/ferramentas/location/location.json';
const CAB_LOG = ['PLATAFORMA', 'ATUALIZADO EM', 'STATUS', 'ORIGEM', 'DESTINO', 'ALTERAÇÕES', 'EXECUÇÕES'];

// ─────────────────────────────────────────────────
//  ORDEM DAS ABAS: Referência, Geral, Saúde, depois as demais em ordem alfabética
//  (sem acento / sem maiúscula), e a _lock (oculta) por último.
//  O Sync_Dicionario_Grasp usa a mesma regra em _reordenarAbasHub.
// ─────────────────────────────────────────────────
const ABAS_FIXAS_INICIO = ['Referência', 'Geral', 'Saúde'];

function _chaveAba(n) {
  return String(n).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function ordenarAbas() {
  const hub = SpreadsheetApp.getActiveSpreadsheet();
  const nomes = hub.getSheets().map(s => s.getName());
  const resto = nomes
    .filter(n => ABAS_FIXAS_INICIO.indexOf(n) < 0 && ABAS_OCULTAS.indexOf(n) < 0)
    .sort((a, b) => { const x = _chaveAba(a), y = _chaveAba(b); return x < y ? -1 : x > y ? 1 : 0; });
  let pos = 1;
  ABAS_FIXAS_INICIO.concat(resto).concat(ABAS_OCULTAS).forEach(nome => {
    const sh = hub.getSheetByName(nome);
    if (!sh) return;
    try { hub.setActiveSheet(sh); hub.moveActiveSheet(pos); pos++; } catch (e) {}
  });
  const ref = hub.getSheetByName('Referência');
  if (ref) { try { hub.setActiveSheet(ref); } catch (e) {} }
  _ocultarAbas();   // ativar uma aba oculta a reexibe: ocultar de novo no fim
}

function _ocultarAbas() {
  const hub = SpreadsheetApp.getActiveSpreadsheet();
  ABAS_OCULTAS.forEach(nome => {
    const sh = hub.getSheetByName(nome);
    if (sh && !sh.isSheetHidden()) { try { sh.hideSheet(); } catch (e) {} }
  });
}

function corrigirLogsMenu() {
  const r = normalizarLogs();
  SpreadsheetApp.getUi().alert('🧹 Logs corrigidos\n\n' + r.join('\n'));
}

function normalizarLogs() {
  const hub = SpreadsheetApp.getActiveSpreadsheet();
  const rel = [];
  ABAS_LOG.forEach(nome => {
    const sh = hub.getSheetByName(nome);
    if (!sh) { rel.push(nome + ': aba não existe'); return; }
    try { rel.push(nome + ': ' + _normalizarAbaLog(sh, nome === 'Geral')); }
    catch (e) { rel.push(nome + ': ERRO ' + e.message); }
  });
  return rel;
}

function _corLinhaLog(status, base) {
  const st = String(status);
  if (st.indexOf('❌') === 0) return '#ffebee';
  if (st.indexOf('⚠') === 0) return '#fff8e1';
  return base;
}

function _normalizarAbaLog(sh, ehGeral) {
  const COLS = 7;
  if (sh.getMaxColumns() < COLS) sh.insertColumnsAfter(sh.getMaxColumns(), COLS - sh.getMaxColumns());

  // cabeçalho (a aba pode ter sido criada vazia por fora)
  let msg = '';
  if (sh.getLastRow() === 0) { sh.getRange(1, 1, 1, COLS).setValues([CAB_LOG]); msg = 'cabeçalho criado, '; }
  sh.setRowHeight(1, 36);
  sh.getRange(1, 1, 1, COLS)
    .setBackground('#1a237e').setFontColor('#FFFFFF').setFontWeight('bold').setFontSize(11)
    .setVerticalAlignment('middle').setHorizontalAlignment('center').setWrap(false);
  sh.setFrozenRows(1);
  sh.setHiddenGridlines(true);

  // tamanho padrão: 7 colunas e sem linhas vazias sobrando (algumas abas estavam com 1000 linhas / 26 colunas)
  const alvoLin = Math.max(sh.getLastRow(), 2);
  if (sh.getMaxRows() > alvoLin) sh.deleteRows(alvoLin + 1, sh.getMaxRows() - alvoLin);
  if (sh.getMaxColumns() > COLS) sh.deleteColumns(COLS + 1, sh.getMaxColumns() - COLS);

  const n = sh.getLastRow() - 1;
  if (n < 1) return msg + 'sem linhas';

  const vals = sh.getRange(2, 1, n, COLS).getValues();
  const rtD  = sh.getRange(2, 4, n, 1).getRichTextValues();
  const rtE  = sh.getRange(2, 5, n, 1).getRichTextValues();

  // fundo: Geral alterna por bloco de plataforma; abas de plano usam um tom único
  let bloco = false, atual = null;
  const fundos = vals.map(r => {
    if (ehGeral && r[0] !== atual) { atual = r[0]; bloco = !bloco; }
    const base = ehGeral ? (bloco ? '#f0f4ff' : '#ffffff') : '#f0f4ff';
    const c = _corLinhaLog(r[2], base);
    return [c, c, c, c, c, c, c];
  });
  const todo = sh.getRange(2, 1, n, COLS);
  todo.setBackgrounds(fundos)
    .setFontColor('#212121').setFontWeight('normal').setFontStyle('normal').setFontSize(10)
    .setVerticalAlignment('middle').setHorizontalAlignment('left').setWrap(false);
  sh.getRange(2, 1, n, 3).setFontLine('none');
  sh.getRange(2, 6, n, 2).setFontLine('none');
  sh.getRange(2, 2, n, 1).setNumberFormat('dd/MM/yyyy HH:mm:ss').setHorizontalAlignment('center');
  sh.getRange(2, 4, n, 2).setHorizontalAlignment('center');
  sh.getRange(2, 6, n, 2).setHorizontalAlignment('center').setFontColor('#1a237e').setFontWeight('bold');
  sh.setRowHeights(2, n, 28);

  // ABRIR com link: refaz só onde falta (texto "ABRIR" sem link, ou URL solta)
  let refeitos = 0;
  const abaNome = sh.getName();
  const refazer = (rt, col, i) => {
    const cel = rt[i][0];
    const t = String(vals[i][col] || '').trim();
    let url = cel.getLinkUrl() || '';
    if (!url) {
      if (/^https?:\/\//.test(t)) url = t;
      else if (/location\.json/i.test(t)) url = LOCATION_JSON_URL;
      else if (t === 'ABRIR') {
        const p = PLANOS.filter(x => x.plano === vals[i][0])[0] || PLANOS.filter(x => x.aba === abaNome)[0];
        url = p ? (col === 3 ? p.origem : p.destino) : '';
      }
    }
    if (!url || (t === 'ABRIR' && cel.getLinkUrl())) return cel;   // já está certo
    refeitos++;
    return SpreadsheetApp.newRichTextValue().setText('ABRIR').setLinkUrl(url).build();
  };
  const novoD = vals.map((_, i) => [refazer(rtD, 3, i)]);
  const novoE = vals.map((_, i) => [refazer(rtE, 4, i)]);
  if (refeitos) {
    sh.getRange(2, 4, n, 1).setRichTextValues(novoD);
    sh.getRange(2, 5, n, 1).setRichTextValues(novoE);
  }
  return msg + n + ' linha(s) padronizadas' + (refeitos ? ', ' + refeitos + ' link(s) refeito(s)' : '');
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
  ordenarAbas();
  normalizarLogs();   // formato padrão das linhas, links ABRIR e cabeçalhos de todas as abas de log
  SpreadsheetApp.flush();
}