const ORIGEM_ID  = '17vc4UfMz-o2Oz0unAnJlErhHd_2n34tvlFxFnPgTIok';
const DESTINO_ID = '1EpIBzL99_Dh03MySNE-hHiToeN4HiN5yeHSf6XLEEBw';

const MAX_DIAS   = 10;
const MAX_LINHAS = 200;
const TOTAL_COLS = 7;

const ORCAMENTO_SEG = 270;      // para antes do limite de 6 min; o que faltar entra na próxima execução
const INTERVALO_HORAS = 1;      // gatilho automático (antes: semanal)
const HUB_FORCAR_A_CADA_HORAS = 24; // sem mudança: só avisa o HUB 1x/dia (menos escrita = menos timeout)

const _buffer = {};

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔄 Dicionário Sync')
    .addItem('Forçar Sync Agora',          'syncManual')
    .addSeparator()
    .addItem('Instalar Trigger Automático', 'instalarTrigger')
    .addItem('Remover Triggers',           'removerTriggers')
    .addSeparator()
    .addItem('Resetar Histórico e Hashes', 'resetarHashesComConfirmacao')
    .addToUi();
}

/* ── Avisos na tela (pop-up) ─────────────────────────────────────── */
function _toast(msg, seg) {
  try { SpreadsheetApp.getActiveSpreadsheet().toast(msg, '🔄 Dicionário Sync', seg === undefined ? 5 : seg); } catch (e) {}
}

function _resumoBuffer() {
  const v = Object.values(_buffer);
  return {
    total: v.length,
    sincronizadas: v.filter(b => b.status.indexOf('SINCRONIZADA') !== -1).length,
    semAlteracao:  v.filter(b => b.status.indexOf('SEM ALTERAÇÃO') !== -1).length,
    removidas:     v.filter(b => b.status.indexOf('REMOVIDA') !== -1).length,
    erros:         v.filter(b => b.status.indexOf('ERRO') !== -1).length
  };
}

// Chamado pelo menu: roda o sync e mostra um pop-up com o resultado
function syncManual() {
  _toast('Iniciando sincronização…', -1);
  syncBlocoHash();
  const r = _resumoBuffer();
  const ui = SpreadsheetApp.getUi();
  if (r.total === 0) {
    ui.alert('🔄 Dicionário Sync', 'Nada foi sincronizado. Pode haver outra execução em andamento ou um erro (veja Execuções no Apps Script).', ui.ButtonSet.OK);
    return;
  }
  ui.alert(
    r.erros ? '⚠ Sync concluído com erros' : '✅ Sync concluído',
    'Abas processadas: ' + r.total + '\n' +
    'Atualizadas: ' + r.sincronizadas + '\n' +
    'Sem alteração: ' + r.semAlteracao + '\n' +
    'Removidas (órfãs): ' + r.removidas + '\n' +
    'Erros: ' + r.erros,
    ui.ButtonSet.OK
  );
}

function syncBlocoHash() {

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    Logger.log('SINCRONIZAÇÃO JÁ EM EXECUÇÃO');
    return;
  }

  Object.keys(_buffer).forEach(k => delete _buffer[k]);
  const t0 = Date.now();
  let pendentes = 0;

  _garantirTrigger();

  try {

    const origem  = SpreadsheetApp.openById(ORIGEM_ID);
    const destino = SpreadsheetApp.openById(DESTINO_ID);
    const props   = PropertiesService.getScriptProperties();
    destino.getSheets().forEach(s => { if (s.getName().indexOf('_tmp_') === 0 && destino.getSheets().length > 1) { try { destino.deleteSheet(s); } catch (e) {} } });
    const monitor = getOrCreateMonitoramento(destino);

    const origemSheets = origem.getSheets();
    const origemNames  = origemSheets.map(s => s.getName());

    destino.getSheets().forEach(sh => {
      const nome = sh.getName();
      if (nome === 'MONITORAMENTO') return;
      if (!origemNames.includes(nome)) {
        destino.deleteSheet(sh);
        props.deleteProperty('hash_' + nome);
        props.deleteProperty('url_origem_' + nome);
        props.deleteProperty('url_destino_' + nome);
        bufferizar(nome, '⚠ ÓRFÃ — REMOVIDA',
          `https://docs.google.com/spreadsheets/d/${ORIGEM_ID}`,
          `https://docs.google.com/spreadsheets/d/${DESTINO_ID}`
        );
      }
    });

    let idxAba = 0;
    origemSheets.forEach(shOrigem => {
      idxAba++;

      const nome      = shOrigem.getName();
      _toast('Aba ' + idxAba + ' de ' + origemSheets.length + ': ' + nome, -1);
      const origemUrl = `https://docs.google.com/spreadsheets/d/${ORIGEM_ID}/edit#gid=${shOrigem.getSheetId()}`;

      if (Date.now() - t0 > ORCAMENTO_SEG * 1000) { pendentes++; return; } // continua na próxima execução

      try {

        let shDestino = destino.getSheetByName(nome);
        if (!shDestino) shDestino = destino.insertSheet(nome);

        let destinoUrl = `https://docs.google.com/spreadsheets/d/${DESTINO_ID}/edit#gid=${shDestino.getSheetId()}`;

        props.setProperty('url_origem_' + nome, origemUrl);
        props.setProperty('url_destino_' + nome, destinoUrl);

        const rng          = shOrigem.getDataRange();
        const values       = rng.getValues();
        const hashAtual    = gerarHash([nome, shOrigem.isSheetHidden(), shOrigem.getTabColor(),
                                        shOrigem.getMaxRows(), shOrigem.getMaxColumns(),
                                        shOrigem.getFrozenRows(), shOrigem.getFrozenColumns(),
                                        values, rng.getFormulas()]);
        const hashAnterior = props.getProperty('hash_' + nome);

        if (hashAtual === hashAnterior) {
          bufferizar(nome, '✅ SEM ALTERAÇÃO', origemUrl, destinoUrl);
          return;
        }

        // Copia a aba inteira (valores + formatação, larguras, mesclagens, validações,
        // formatação condicional) e troca a aba antiga, mantendo a posição.
        shDestino = copiarAbaComFormatacao(shOrigem, destino, nome, values);
        // a aba foi recriada: o gid mudou, então atualiza o link do destino
        destinoUrl = `https://docs.google.com/spreadsheets/d/${DESTINO_ID}/edit#gid=${shDestino.getSheetId()}`;
        props.setProperty('url_destino_' + nome, destinoUrl);

        props.setProperty('hash_' + nome, hashAtual);
        bufferizar(nome, '✅ OK — SINCRONIZADA', origemUrl, destinoUrl);

      } catch (erroAba) {
        const oUrl = props.getProperty('url_origem_' + nome) || '';
        const dUrl = props.getProperty('url_destino_' + nome) || '';
        bufferizar(nome, `❌ ERRO: ${erroAba.message}`, oUrl, dUrl);
        Logger.log(`ERRO em [${nome}]: ${erroAba.message}`);
      }
    });

    ordenarAbasAlfabetica(destino);
    aplicarVisibilidade(origemSheets, destino);
    const difs = pendentes ? [] : verificarIntegridade(origem, destino);
    difs.forEach(d => props.deleteProperty('hash_' + d.split(':')[0])); // recopia na próxima execução
    gravarHistorico(monitor, props);
    formatarMonitoramento(monitor);

    // ---- HUB: status geral consolidado ----
    var statusGeral = difs.length ? '⚠ DIFERENÇA: ' + difs.slice(0, 2).join(' | ')
      : Object.values(_buffer).some(b => b.status.indexOf('ERRO') !== -1) ? '❌ ERRO'
      : Object.values(_buffer).some(b => b.status.indexOf('SINCRONIZADA') !== -1) ? '✅ OK — SINCRONIZADA'
      : '✅ SEM ALTERAÇÃO';

    const ultHub = Number(props.getProperty('hub_ultimo') || 0);
    const hubDevido = statusGeral !== '✅ SEM ALTERAÇÃO' || (Date.now() - ultHub) > HUB_FORCAR_A_CADA_HORAS * 3600 * 1000;
    if (hubDevido) {
      const gravou = atualizarHub(
        pendentes ? statusGeral + ' (parcial)' : statusGeral,
        `https://docs.google.com/spreadsheets/d/${ORIGEM_ID}`,
        `https://docs.google.com/spreadsheets/d/${DESTINO_ID}`,
        monitor
      );
      if (gravou) props.setProperty('hub_ultimo', String(Date.now()));
    }

    const _r = _resumoBuffer();
    _toast('Concluído — ' + _r.sincronizadas + ' atualizada(s), ' + _r.semAlteracao + ' sem alteração, ' + _r.erros + ' erro(s)', 10);
    Logger.log('SINCRONIZAÇÃO CONCLUÍDA');

  } catch (erro) {
    Logger.log(`ERRO GERAL: ${erro}`);
    try {
      atualizarHub('❌ ERRO: ' + erro.message,
        `https://docs.google.com/spreadsheets/d/${ORIGEM_ID}`,
        `https://docs.google.com/spreadsheets/d/${DESTINO_ID}`, null);
    } catch (e2) {}
  } finally {
    lock.releaseLock();
  }
}

// Compara estrutura origem × destino (abas, tamanho, ocultas, dados). Devolve a lista de diferenças.
function verificarIntegridade(origem, destino) {
  const difs = [];
  const nomes = origem.getSheets().map(s => s.getName());
  origem.getSheets().forEach(so => {
    const sd = destino.getSheetByName(so.getName());
    if (!sd) { difs.push(so.getName() + ': aba ausente'); return; }
    if (so.getMaxRows() !== sd.getMaxRows() || so.getMaxColumns() !== sd.getMaxColumns()) difs.push(so.getName() + ': tamanho');
    if (so.isSheetHidden() !== sd.isSheetHidden()) difs.push(so.getName() + ': visibilidade');
    if (so.getLastRow() !== sd.getLastRow() || so.getLastColumn() !== sd.getLastColumn()) difs.push(so.getName() + ': dados');
  });
  destino.getSheets().forEach(s => {
    if (s.getName() !== 'MONITORAMENTO' && nomes.indexOf(s.getName()) < 0) difs.push(s.getName() + ': sobra no destino');
  });
  return difs;
}

// Abas ocultas na origem ficam ocultas no destino (e vice-versa). Nunca deixa o arquivo sem aba visível.
function aplicarVisibilidade(origemSheets, destino) {
  origemSheets.forEach(so => {
    const sd = destino.getSheetByName(so.getName());
    if (!sd) return;
    try {
      if (so.isSheetHidden()) {
        const visiveis = destino.getSheets().filter(s => !s.isSheetHidden() && s.getSheetId() !== sd.getSheetId()).length;
        if (!sd.isSheetHidden() && visiveis >= 1) sd.hideSheet();
      } else if (sd.isSheetHidden()) {
        sd.showSheet();
      }
    } catch (e) { Logger.log('Visibilidade (' + so.getName() + '): ' + e.message); }
  });
}

// Deixa MONITORAMENTO em primeiro e as demais abas em ordem alfabética (A→Z)
function ordenarAbasAlfabetica(ss) {
  const nomes = ss.getSheets().map(sh => sh.getName())
    .filter(n => n !== 'MONITORAMENTO')
    .sort((x, y) => x.localeCompare(y, 'pt-BR', { sensitivity: 'base', numeric: true }));

  const ordem = ['MONITORAMENTO'].concat(nomes);
  ordem.forEach((nome, i) => {
    const sh = ss.getSheetByName(nome);
    if (!sh) return;
    if (sh.getIndex() !== i + 1) {
      ss.setActiveSheet(sh);
      ss.moveActiveSheet(i + 1);
    }
  });
}

function bufferizar(plataforma, status, origemUrl, destinoUrl) {
  _buffer[plataforma] = {
    status     : status,
    origemUrl  : origemUrl  || '',
    destinoUrl : destinoUrl || '',
    data       : new Date()
  };
}

function gravarHistorico(monitor, props) {

  const plataformas = Object.keys(_buffer);
  if (plataformas.length === 0) return;

  let historicoSalvo = [];
  try {
    const raw = props.getProperty('historico_monitor');
    if (raw) historicoSalvo = JSON.parse(raw);
  } catch(e) { historicoSalvo = []; }

  historicoSalvo = historicoSalvo.map(r => ({
    plataforma : r.plataforma,
    data       : new Date(r.data),
    status     : r.status,
    origemUrl  : r.origemUrl  || '',
    destinoUrl : r.destinoUrl || ''
  }));

  plataformas.forEach(nome => {
    const b = _buffer[nome];
    historicoSalvo.push({
      plataforma : nome,
      data       : b.data,
      status     : b.status,
      origemUrl  : b.origemUrl,
      destinoUrl : b.destinoUrl
    });
  });

  const agora   = new Date();
  const corteMs = MAX_DIAS * 24 * 60 * 60 * 1000;
  let historico = historicoSalvo.filter(r => (agora - r.data) < corteMs);

  historico.sort((a, b) => {
    if (a.plataforma < b.plataforma) return -1;
    if (a.plataforma > b.plataforma) return  1;
    return b.data - a.data;
  });

  if (historico.length > MAX_LINHAS - 1) {
    historico = historico.slice(0, MAX_LINHAS - 1);
  }

  props.setProperty('historico_monitor', JSON.stringify(
    historico.map(r => ({
      plataforma : r.plataforma,
      data       : r.data.toISOString(),
      status     : r.status,
      origemUrl  : r.origemUrl,
      destinoUrl : r.destinoUrl
    }))
  ));

  const statsMap = {};
  historico.forEach(r => {
    if (!statsMap[r.plataforma]) statsMap[r.plataforma] = { alteracoes: 0, execucoes: 0 };
    statsMap[r.plataforma].execucoes++;
    if (r.status.includes('SINCRONIZADA')) statsMap[r.plataforma].alteracoes++;
  });

  const ultimaLinha = monitor.getLastRow();
  if (ultimaLinha > 1) {
    monitor.getRange(2, 1, ultimaLinha - 1, TOTAL_COLS).clear();
  }

  if (historico.length === 0) return;

  const textos = historico.map(r => [
    r.plataforma,
    r.data,
    r.status,
    '',
    '',
    statsMap[r.plataforma].alteracoes,
    statsMap[r.plataforma].execucoes
  ]);

  monitor.getRange(2, 1, textos.length, TOTAL_COLS).setValues(textos);

  const rtOrigem = historico.map(r => [
    SpreadsheetApp.newRichTextValue()
      .setText('ABRIR')
      .setLinkUrl(r.origemUrl || `https://docs.google.com/spreadsheets/d/${ORIGEM_ID}`)
      .build()
  ]);

  const rtDestino = historico.map(r => {
    if (r.destinoUrl) {
      return [SpreadsheetApp.newRichTextValue()
        .setText('ABRIR')
        .setLinkUrl(r.destinoUrl)
        .build()];
    }
    return [SpreadsheetApp.newRichTextValue().setText('—').build()];
  });

  monitor.getRange(2, 4, historico.length, 1).setRichTextValues(rtOrigem);
  monitor.getRange(2, 5, historico.length, 1).setRichTextValues(rtDestino);

  const rtFG = historico.map(r => [
    SpreadsheetApp.newRichTextValue().setText(String(statsMap[r.plataforma].alteracoes)).build(),
    SpreadsheetApp.newRichTextValue().setText(String(statsMap[r.plataforma].execucoes)).build()
  ]);
  monitor.getRange(2, 6, historico.length, 2).setRichTextValues(rtFG);
}

function getOrCreateMonitoramento(ss) {

  let sh = ss.getSheetByName('MONITORAMENTO');
  if (!sh) sh = ss.insertSheet('MONITORAMENTO', 0);

  try { ss.setActiveSheet(sh); ss.moveActiveSheet(1); } catch(e) {}

  if (sh.getLastRow() === 0) {
    sh.getRange('A1:G1').setValues([[
      'PLATAFORMA', 'ATUALIZADO EM', 'STATUS', 'ORIGEM', 'DESTINO', 'ALTERAÇÕES', 'EXECUÇÕES'
    ]]);
  }

  aplicarProtecao(sh);
  return sh;
}

function aplicarProtecao(sh) {
  sh.getProtections(SpreadsheetApp.ProtectionType.SHEET).forEach(p => p.remove());
  const p = sh.protect();
  p.setDescription('Aba gerenciada automaticamente — não editar');
  p.setWarningOnly(false);
  const eu = Session.getEffectiveUser();
  p.removeEditors(p.getEditors());
  p.addEditor(eu);
}

function formatarMonitoramento(sh) {

  const ultimaLinha = Math.max(sh.getLastRow(), 1);
  const totalCols   = sh.getMaxColumns();
  const totalLinhas = sh.getMaxRows();

  sh.setHiddenGridlines(true);
  sh.setFrozenRows(1);

  if (totalCols > TOTAL_COLS) {
    sh.deleteColumns(TOTAL_COLS + 1, totalCols - TOTAL_COLS);
  }

  const ultimaComDado = sh.getLastRow();
  const limiteLinhas  = Math.max(ultimaComDado + 1, 2);
  if (totalLinhas > limiteLinhas) {
    sh.deleteRows(limiteLinhas + 1, totalLinhas - limiteLinhas);
  }

  sh.setRowHeight(1, 36);
  sh.getRange(1, 1, 1, TOTAL_COLS)
    .setBackground('#1a237e')
    .setFontColor('#FFFFFF')
    .setFontWeight('bold')
    .setFontSize(11)
    .setVerticalAlignment('middle')
    .setHorizontalAlignment('center');

  sh.getRange(1, 1, sh.getMaxRows(), TOTAL_COLS)
    .setVerticalAlignment('middle');

  if (ultimaLinha > 1) {
    const dados   = sh.getRange(2, 1, ultimaLinha - 1, 1).getValues();
    const COR_A   = '#ffffff';
    const COR_B   = '#f0f4ff';
    let corBloco  = false;
    let plaAtual  = null;

    for (let i = 0; i < dados.length; i++) {
      const linha = i + 2;
      if (dados[i][0] !== plaAtual) {
        plaAtual = dados[i][0];
        corBloco = !corBloco;
      }
      sh.setRowHeight(linha, 28);
      sh.getRange(linha, 1, 1, TOTAL_COLS)
        .setBackground(corBloco ? COR_B : COR_A)
        .setFontColor('#212121')
        .setFontWeight('normal')
        .setFontSize(10)
        .setVerticalAlignment('middle')
        .setHorizontalAlignment('left');
    }

    sh.getRange(2, 2, ultimaLinha - 1, 1)
      .setNumberFormat('dd/MM/yyyy HH:mm:ss');

    sh.getRange(2, 4, ultimaLinha - 1, 2)
      .setHorizontalAlignment('center');

    sh.getRange(2, 6, ultimaLinha - 1, 2)
      .setHorizontalAlignment('center')
      .setFontColor('#1a237e')
      .setFontWeight('bold');

    const totalDados = dados.length;
    for (let i = 1; i < totalDados; i++) {
      if (dados[i][0] !== dados[i - 1][0] && dados[i][0] !== '') {
        sh.getRange(i + 2, 1, 1, TOTAL_COLS)
          .setBorder(true, false, false, false, false, false,
            '#1a237e', SpreadsheetApp.BorderStyle.SOLID_MEDIUM);
      }
    }
  }

  sh.setColumnWidth(1, 340);
  sh.setColumnWidth(2, 200);
  sh.setColumnWidth(3, 300);
  sh.setColumnWidth(4, 130);
  sh.setColumnWidth(5, 130);
  sh.setColumnWidth(6, 120);
  sh.setColumnWidth(7, 120);
}

// Versão do formato de sync: mudar este valor força todas as abas a serem
// copiadas de novo na próxima execução (v3 = cópia exata com fórmulas).
const SYNC_VERSAO = 'v3-exata';

function copiarAbaComFormatacao(shOrigem, destino, nome, values) {
  const antiga = destino.getSheetByName(nome);
  const posicao = antiga ? antiga.getIndex() : destino.getNumSheets() + 1;

  const nova = shOrigem.copyTo(destino);
  nova.setName('_tmp_' + nome);

  // Cópia EXATA: mantém as fórmulas da origem (copyTo já traz fórmulas + formatação).
  // A temporária nasce oculta quando sobra outra aba visível.
  try {
    const vis = destino.getSheets().filter(s => !s.isSheetHidden() && s.getSheetId() !== nova.getSheetId() && (!antiga || s.getSheetId() !== antiga.getSheetId())).length;
    if (vis >= 1) nova.hideSheet();
  } catch (e) {}

  if (antiga) destino.deleteSheet(antiga);
  nova.setName(nome);
  try { if (nova.isSheetHidden() && !shOrigem.isSheetHidden()) nova.showSheet(); } catch (e) {}
  destino.setActiveSheet(nova);
  destino.moveActiveSheet(posicao);
  return nova;
}

function gerarHash(data) {
  const digest = Utilities.computeDigest(
    Utilities.DigestAlgorithm.MD5, SYNC_VERSAO + JSON.stringify(data)
  );
  return digest.map(b => ('0' + ((b + 256) % 256).toString(16)).slice(-2)).join('');
}

function _garantirTrigger() {
  try {
    const triggers = ScriptApp.getProjectTriggers();
    const meus = triggers.filter(t => t.getHandlerFunction() === 'syncBlocoHash');
    const props = PropertiesService.getScriptProperties();
    // o Apps Script não informa o intervalo de um gatilho: sem a marca, o gatilho antigo (semanal) é trocado
    if (!meus.length || props.getProperty('gatilho_horas') !== String(INTERVALO_HORAS)) {
      meus.forEach(t => ScriptApp.deleteTrigger(t));
      ScriptApp.newTrigger('syncBlocoHash').timeBased().everyHours(INTERVALO_HORAS).create();
      props.setProperty('gatilho_horas', String(INTERVALO_HORAS));
      Logger.log('TRIGGER AUTO-INSTALADO — a cada ' + INTERVALO_HORAS + ' h');
    }
  } catch(e) {
    Logger.log('AVISO: não foi possível garantir trigger — ' + e.message);
  }
}

function instalarTrigger() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('syncBlocoHash').timeBased().everyHours(INTERVALO_HORAS).create();
  PropertiesService.getScriptProperties().setProperty('gatilho_horas', String(INTERVALO_HORAS));
  Logger.log('TRIGGER INSTALADO — a cada ' + INTERVALO_HORAS + ' h');
}

function removerTriggers() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  Logger.log('TRIGGERS REMOVIDOS');
}

function resetarHashesComConfirmacao() {
  const ui = SpreadsheetApp.getUi();
  const resposta = ui.alert(
    '⚠ Confirmar Reset',
    'Isso apagará TODO o histórico e forçará nova sincronização completa na próxima execução.\n\nDeseja continuar?',
    ui.ButtonSet.YES_NO
  );
  if (resposta === ui.Button.YES) {
    PropertiesService.getScriptProperties().deleteAllProperties();
    ui.alert('✅ Concluído', 'Histórico e hashes removidos com sucesso.', ui.ButtonSet.OK);
    Logger.log('HASHES E HISTÓRICO REMOVIDOS — confirmado pelo usuário');
  } else {
    Logger.log('RESET CANCELADO pelo usuário');
  }
}

function resetarHashes() {
  PropertiesService.getScriptProperties().deleteAllProperties();
  Logger.log('HASHES E HISTÓRICO REMOVIDOS');
}

/* =====================================================
   MÓDULO HUB — v2
   ===================================================== */

const HUB_ID = '1LSsbKWvRxidKm84NC2x7ekd7GzGW01nk6EenTO3-kYA';
const HUB_PLATAFORMA = 'Dicionário - Grasp 2026';

const HUB_ORDEM = [
  'Referência',
  'Geral',
  'Campaign Local',
  'Dicionário - Grasp 2026',
  'IDs da Unilever - Chefe',
  'IDs da Unilever sem Ad Server',
  'Influencer Name',
  'Mapamento de IDs'
];

const HUB_MAX_DIAS               = 10;
const HUB_MAX_EXEC_POR_PLATAFORMA = 10;
const HUB_TOTAL_COLS             = 7;

function atualizarHub(statusResumo, origemUrl, destinoUrl, monitorLocal) {
  const hub = SpreadsheetApp.openById(HUB_ID);
  if (!_hubLock(hub, 20000)) {
    Logger.log('HUB: não consegui lock global, pulando atualização do hub nesta execução');
    return false;
  }
  try {
    _atualizarHubGeral(hub, statusResumo, origemUrl, destinoUrl);
    if (monitorLocal) {
      _atualizarHubAbaPropria(hub, monitorLocal);
    } else {
      _atualizarHubAbaPropriaGenerica(hub);
    }
    _reordenarAbasHub(hub);
    return true;
  } catch (e) {
    Logger.log('ERRO HUB: ' + e.message);
    return false;
  } finally {
    _hubUnlock(hub);
  }
}

function _hubLock(hub, timeoutMs) {
  var sh = hub.getSheetByName('_lock');
  if (!sh) {
    sh = hub.insertSheet('_lock');
    try { sh.hideSheet(); } catch(e) {}
  }
  var cell = sh.getRange('A1');
  var inicio = Date.now();
  while (Date.now() - inicio < timeoutMs) {
    var val = cell.getValue();
    var ts  = parseInt(String(val), 10);
    if (!val || isNaN(ts) || (Date.now() - ts) > 30000) {
      cell.setValue(String(Date.now()));
      SpreadsheetApp.flush();
      return true;
    }
    Utilities.sleep(500 + Math.floor(Math.random() * 500));
  }
  return false;
}

function _hubUnlock(hub) {
  var sh = hub.getSheetByName('_lock');
  if (sh) sh.getRange('A1').clearContent();
}

// Mesma regra do HUB.gs (ordenarAbas): Referência, Geral, Saúde, demais A→Z (sem acento), _lock por último
function _reordenarAbasHub(hub) {
  const fixas = ['Referência', 'Geral', 'Saúde'];
  const chave = n => String(n).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const resto = hub.getSheets().map(s => s.getName())
    .filter(n => fixas.indexOf(n) < 0 && n !== '_lock')
    .sort((a, b) => { const x = chave(a), y = chave(b); return x < y ? -1 : x > y ? 1 : 0; });
  let pos = 1;
  fixas.concat(resto).concat(['_lock']).forEach(nome => {
    const sh = hub.getSheetByName(nome);
    if (sh) {
      try { hub.setActiveSheet(sh); hub.moveActiveSheet(pos); pos++; } catch (e) {}
    }
  });
}

function _getOrCreateHubSheet(hub, nome) {
  let sh = hub.getSheetByName(nome);
  if (!sh) {
    sh = hub.insertSheet(nome);
    _posicionarAba(hub, sh, nome);
  }
  return sh;
}

function _posicionarAba(hub, sh, nome) {
  _reordenarAbasHub(hub);
}

function _atualizarHubGeral(hub, status, origemUrl, destinoUrl) {

  const sh = _getOrCreateHubSheet(hub, 'Geral');

  if (sh.getLastRow() === 0) {
    sh.getRange('A1:G1').setValues([[
      'PLATAFORMA', 'ATUALIZADO EM', 'STATUS', 'ORIGEM', 'DESTINO', 'ALTERAÇÕES', 'EXECUÇÕES'
    ]]);
  }

  const lastRow = sh.getLastRow();
  let outras = [];
  let proprias = [];

  if (lastRow > 1) {
    const dados = sh.getRange(2, 1, lastRow - 1, HUB_TOTAL_COLS).getValues();
    const rtD   = sh.getRange(2, 4, lastRow - 1, 1).getRichTextValues();
    const rtE   = sh.getRange(2, 5, lastRow - 1, 1).getRichTextValues();

    for (let i = 0; i < dados.length; i++) {
      if (dados[i][0] !== HUB_PLATAFORMA) {
        outras.push({
          plataforma : dados[i][0],
          data       : new Date(dados[i][1]),
          status     : dados[i][2],
          origemUrl  : rtD[i][0].getLinkUrl() || '',
          destinoUrl : rtE[i][0].getLinkUrl() || '',
          alteracoes : dados[i][5],
          execucoes  : dados[i][6]
        });
      } else {
        proprias.push({ data: new Date(dados[i][1]), status: dados[i][2] });
      }
    }
  }

  proprias.unshift({ data: new Date(), status: status });

  const agora   = new Date();
  const corteMs = HUB_MAX_DIAS * 24 * 60 * 60 * 1000;
  proprias = proprias.filter(r => (agora - r.data) < corteMs);
  proprias = proprias.slice(0, HUB_MAX_EXEC_POR_PLATAFORMA);

  const execucoes  = proprias.length;
  const alteracoes = proprias.filter(r => r.status.includes('SINCRONIZADA')).length;

  const novasProprias = proprias.map(r => ({
    plataforma : HUB_PLATAFORMA,
    data       : r.data,
    status     : r.status,
    origemUrl  : origemUrl  || '',
    destinoUrl : destinoUrl || '',
    alteracoes : alteracoes,
    execucoes  : execucoes
  }));

  const todas = outras.concat(novasProprias);
  todas.sort((a, b) => {
    const ia = HUB_ORDEM.indexOf(a.plataforma);
    const ib = HUB_ORDEM.indexOf(b.plataforma);
    if (ia !== ib) return ia - ib;
    return b.data - a.data;
  });

  if (sh.getLastRow() > 1) {
    sh.getRange(2, 1, sh.getLastRow() - 1, HUB_TOTAL_COLS).clear();
  }
  if (todas.length === 0) return;

  const textos = todas.map(r => [r.plataforma, r.data, r.status, '', '', r.alteracoes, r.execucoes]);
  sh.getRange(2, 1, textos.length, HUB_TOTAL_COLS).setValues(textos);

  const rtOrigem = todas.map(r => [
    SpreadsheetApp.newRichTextValue().setText('ABRIR').setLinkUrl(r.origemUrl || '#').build()
  ]);
  const rtDestino = todas.map(r => [
    SpreadsheetApp.newRichTextValue().setText('ABRIR').setLinkUrl(r.destinoUrl || '#').build()
  ]);
  sh.getRange(2, 4, todas.length, 1).setRichTextValues(rtOrigem);
  sh.getRange(2, 5, todas.length, 1).setRichTextValues(rtDestino);

  _formatarHubGeral(sh, todas);
}

function _formatarHubGeral(sh, todas) {

  sh.setHiddenGridlines(true);
  sh.setFrozenRows(1);

  sh.setRowHeight(1, 36);
  sh.getRange(1, 1, 1, HUB_TOTAL_COLS)
    .setBackground('#1a237e')
    .setFontColor('#FFFFFF')
    .setFontWeight('bold')
    .setFontSize(11)
    .setVerticalAlignment('middle')
    .setHorizontalAlignment('center');

  sh.getRange(1, 1, sh.getMaxRows(), HUB_TOTAL_COLS).setVerticalAlignment('middle');

  const COR_A = '#ffffff';
  const COR_B = '#f0f4ff';
  let corBloco = false;
  let plaAtual = null;

  for (let i = 0; i < todas.length; i++) {
    const linha = i + 2;
    if (todas[i].plataforma !== plaAtual) {
      plaAtual = todas[i].plataforma;
      corBloco = !corBloco;
    }
    sh.setRowHeight(linha, 28);
    sh.getRange(linha, 1, 1, HUB_TOTAL_COLS)
      .setBackground(corBloco ? COR_B : COR_A)
      .setFontColor('#212121')
      .setFontWeight('normal')
      .setFontSize(10)
      .setVerticalAlignment('middle')
      .setHorizontalAlignment('left');
  }

  sh.getRange(2, 2, todas.length, 1).setNumberFormat('dd/MM/yyyy HH:mm:ss');
  sh.getRange(2, 4, todas.length, 2).setHorizontalAlignment('center');
  sh.getRange(2, 6, todas.length, 2)
    .setHorizontalAlignment('center')
    .setFontColor('#1a237e')
    .setFontWeight('bold');

  for (let i = 1; i < todas.length; i++) {
    if (todas[i].plataforma !== todas[i - 1].plataforma) {
      sh.getRange(i + 2, 1, 1, HUB_TOTAL_COLS)
        .setBorder(true, false, false, false, false, false,
          '#1a237e', SpreadsheetApp.BorderStyle.SOLID_MEDIUM);
    }
  }

  sh.setColumnWidth(1, 220);
  sh.setColumnWidth(2, 160);
  sh.setColumnWidth(3, 220);
  sh.setColumnWidth(4, 90);
  sh.setColumnWidth(5, 90);
  sh.setColumnWidth(6, 100);
  sh.setColumnWidth(7, 100);

  const totalLinhas = sh.getMaxRows();
  const limite = Math.max(todas.length + 1, 2);
  if (totalLinhas > limite) sh.deleteRows(limite + 1, totalLinhas - limite);

  const totalCols = sh.getMaxColumns();
  if (totalCols > HUB_TOTAL_COLS) sh.deleteColumns(HUB_TOTAL_COLS + 1, totalCols - HUB_TOTAL_COLS);
}

function _atualizarHubAbaPropriaGenerica(hub) {
  const geral = hub.getSheetByName('Geral');
  if (!geral) return;

  const lastRow = geral.getLastRow();
  if (lastRow < 2) return;

  const dados = geral.getRange(2, 1, lastRow - 1, HUB_TOTAL_COLS).getValues();
  const rtD   = geral.getRange(2, 4, lastRow - 1, 1).getRichTextValues();
  const rtE   = geral.getRange(2, 5, lastRow - 1, 1).getRichTextValues();

  let linhas = [];
  for (let i = 0; i < dados.length; i++) {
    if (dados[i][0] === HUB_PLATAFORMA) {
      linhas.push({
        plataforma : dados[i][0],
        data       : new Date(dados[i][1]),
        status     : dados[i][2],
        origemUrl  : rtD[i][0].getLinkUrl() || '',
        destinoUrl : rtE[i][0].getLinkUrl() || '',
        alteracoes : dados[i][5],
        execucoes  : dados[i][6]
      });
    }
  }
  if (linhas.length === 0) return;

  const sh = _getOrCreateHubSheet(hub, HUB_PLATAFORMA);

  if (sh.getLastRow() === 0) {
    sh.getRange('A1:G1').setValues([[
      'PLATAFORMA', 'ATUALIZADO EM', 'STATUS', 'ORIGEM', 'DESTINO', 'ALTERAÇÕES', 'EXECUÇÕES'
    ]]);
  }
  if (sh.getLastRow() > 1) {
    sh.getRange(2, 1, sh.getLastRow() - 1, HUB_TOTAL_COLS).clear();
  }

  const textos = linhas.map(r => [r.plataforma, r.data, r.status, '', '', r.alteracoes, r.execucoes]);
  sh.getRange(2, 1, textos.length, HUB_TOTAL_COLS).setValues(textos);

  const rtOrigem = linhas.map(r => [
    SpreadsheetApp.newRichTextValue().setText('ABRIR').setLinkUrl(r.origemUrl || '#').build()
  ]);
  const rtDestino = linhas.map(r => [
    SpreadsheetApp.newRichTextValue().setText('ABRIR').setLinkUrl(r.destinoUrl || '#').build()
  ]);
  sh.getRange(2, 4, linhas.length, 1).setRichTextValues(rtOrigem);
  sh.getRange(2, 5, linhas.length, 1).setRichTextValues(rtDestino);

  _formatarHubGeral(sh, linhas);
}

function _atualizarHubAbaPropria(hub, monitorLocal) {
  const novo = monitorLocal.copyTo(hub);
  novo.setName('_tmp_' + HUB_PLATAFORMA);
  const antigo = hub.getSheetByName(HUB_PLATAFORMA);
  if (antigo) hub.deleteSheet(antigo);
  novo.setName(HUB_PLATAFORMA);
  _posicionarAba(hub, novo, HUB_PLATAFORMA);
}

/* =====================================================
   ENDPOINT PÚBLICO — listarAbas
   Retorna os nomes de todas as abas da planilha original.
   Usado pelo sync-audit (GitHub Actions) para detectar
   novas plataformas que ainda não têm JSON no F2.

   Deploy: Implantar → App da Web → Executar como: Eu
           Acesso: Qualquer pessoa
   ===================================================== */

function doGet(e) {
  const action = e && e.parameter && e.parameter.action;

  if (action === 'listarAbas') {
    try {
      const origem = SpreadsheetApp.openById(ORIGEM_ID);
      const abas   = origem.getSheets().map(s => s.getName());
      return ContentService
        .createTextOutput(JSON.stringify({ abas: abas }))
        .setMimeType(ContentService.MimeType.JSON);
    } catch (err) {
      return ContentService
        .createTextOutput(JSON.stringify({ error: err.message }))
        .setMimeType(ContentService.MimeType.JSON);
    }
  }

  return ContentService
    .createTextOutput(JSON.stringify({ error: 'acao_desconhecida' }))
    .setMimeType(ContentService.MimeType.JSON);
}