// ============================================================
// SYNC_ORIGINAL.gs — Campaign Local PESSOAL (espelho da CORP original)
// v8 — v7 + ignora o semáforo da original (CampaignID!Z1): não conta no hash e nunca é copiado
// v7 — mesma ideia da v6 (espelho completo, todas as abas), mais seguro e mais rápido
// Instalado na planilha PESSOAL "[UL] Inclusão Campaign Local" (Extensões → Apps Script)
//
// O que faz: deixa esta planilha EXATAMENTE igual à CORP original — abas, fórmulas,
// formatação, validações, larguras, ordem, abas ocultas, cor das abas, idioma, fuso e tema.
// Abas que não existem na original (ex.: "Cópia de ...") são removidas. O que for alterado
// AQUI é sobrescrito.
//
// Novidades da v7 (nada do que a v6 fazia foi tirado):
//  • só recopia as abas que mudaram (hash); 1x por dia recopia tudo
//  • trava (LockService): gatilho e menu nunca rodam ao mesmo tempo
//  • orçamento de tempo: se não der em uma execução, continua na próxima
//  • mantém ocultas as abas que são ocultas na original e a mesma ordem
//  • confere o resultado (abas, tamanho, visibilidade) e recopia o que ficou diferente
//  • log no HUB sem reescrever a aba "Geral" inteira
//
// Primeiro uso: cole este arquivo, rode "▶ Sincronizar tudo agora" (autorize com a conta
// que lê a original) e depois "⏱ Ativar trigger automático (6h)".
// ============================================================

// --------------- CONFIGURAÇÃO -------------------------------

const ORIGEM_ID    = '1dZ-TiUcFgjdc45Fpc9frztG1Bqsi9e0F0aAHQzXoHjw'; // corp original
const PRIMEIRO_ANO = 2026; // mantido para compatibilidade com outras ferramentas

// HUB
const HUB_ID    = '1LSsbKWvRxidKm84NC2x7ekd7GzGW01nk6EenTO3-kYA';
const PLANO_HUB = 'Campaign Local Pessoal';
const ABA_HUB   = 'Campaign Local Pessoal';

const ORDEM               = 'origem';  // 'origem' = mesma ordem da original | 'alfabetica'
const SYNC_VERSAO         = 'p1';      // mude para forçar recópia completa
// Células que NÃO fazem parte do conteúdo: a original usa CampaignID!Z1 como semáforo (trava) entre scripts.
// Se a sincronização pegasse a trava acesa, recopiaria a aba à toa e levaria a trava para o backup.
const CELULAS_IGNORADAS   = { 'CampaignID': ['Z1'] };
const INTERVALO_HORAS     = 6;         // 1, 2, 4, 6, 8 ou 12
const FULL_A_CADA_HORAS   = 24;
const ORCAMENTO_SEG       = 270;       // para antes do limite de 6 min do Apps Script
const ABAS_LOCAIS         = ['_Log_Espelho']; // abas só desta planilha (nunca apagadas)
const PROP = PropertiesService.getScriptProperties();

// --------------- MENU ---------------------------------------

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔄 Sync Campaign Local')
    .addItem('▶ Sincronizar tudo agora',          'sincronizarTudo')
    .addSeparator()
    .addItem('⏱ Ativar trigger automático (' + INTERVALO_HORAS + 'h)', 'instalarTrigger')
    .addItem('⏹ Remover trigger',                 'removerTrigger')
    .addItem('ℹ Ver status dos triggers',         'verStatusTriggers')
    .addSeparator()
    .addItem('📊 Ver status do sync',             'verStatus')
    .addItem('📜 Abrir log (aba oculta)',         'abrirLog')
    .addToUi();
}

// --------------- ENTRADAS -----------------------------------

function sincronizarTudo()       { _sincronizar({ forcar: true,  ui: true  }); }  // menu
function sincronizarAutomatico() { _sincronizar({ forcar: false, ui: false }); }  // trigger

// --------------- NÚCLEO -------------------------------------
function _sincronizar(opts) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) { _aviso(opts, 'Já existe uma sincronização em andamento. Tente de novo em instantes.'); return; }
  const t0 = Date.now();
  try {
    let origem;
    try { origem = SpreadsheetApp.openById(ORIGEM_ID); }
    catch (e) { throw new Error('Sem acesso de leitura à planilha de origem (' + ORIGEM_ID + '). Peça acesso de leitura para esta conta. Detalhe: ' + e.message); }

    const destino = SpreadsheetApp.getActiveSpreadsheet();
    _limparTemporarias(destino);
    _copiarPropriedades(origem, destino); // fonte do tema, cores do tema, idioma e fuso

    const abas = origem.getSheets();
    const nomes = abas.map(function (s) { return s.getName(); });
    const ultimoFull = Number(PROP.getProperty('ultimo_full') || 0);
    const full = opts.forcar || PROP.getProperty('forcar_prox') === '1' || (Date.now() - ultimoFull > FULL_A_CADA_HORAS * 3600 * 1000);
    const antigos = JSON.parse(PROP.getProperty('hashes') || '{}');
    const novos = {};
    let atualizadas = 0, iguais = 0, removidas = 0;
    const erros = [];

    let pendentes = 0;
    abas.forEach(function (sh, i) {
      const nome = sh.getName();
      if (Date.now() - t0 > ORCAMENTO_SEG * 1000) { pendentes++; return; } // continua na próxima execução
      _toast('Aba ' + (i + 1) + ' de ' + abas.length + ': ' + nome, opts);
      try {
        const h = _hashAba(sh);
        const existe = destino.getSheetByName(nome);
        if (!full && existe && antigos[nome] === h) { novos[nome] = h; iguais++; return; }
        _copiarAba(sh, destino, nome);
        novos[nome] = h;
        atualizadas++;
      } catch (e) {
        erros.push(nome + ': ' + e.message); // sem hash → tenta de novo no próximo ciclo
      }
    });

    // remove abas que não existem mais na origem (menos as locais)
    if (!erros.length && !pendentes) {
      destino.getSheets().forEach(function (s) { if (s.isSheetHidden() && ABAS_LOCAIS.indexOf(s.getName()) < 0) { try { s.showSheet(); } catch (e) {} } });
      destino.getSheets().forEach(function (s) {
        const n = s.getName();
        // nunca apaga a última aba visível (o Sheets não permite documento sem aba visível)
        if (nomes.indexOf(n) < 0 && ABAS_LOCAIS.indexOf(n) < 0 && _visiveisExceto(destino, [s]) >= 1) {
          try { destino.deleteSheet(s); removidas++; } catch (e) { erros.push('remover ' + n + ': ' + e.message); }
        }
      });
    }

    // mesma ordem e mesma visibilidade (oculta/visível) da origem
    destino.getSheets().forEach(function (s) { if (s.isSheetHidden()) s.showSheet(); }); // precisa estar visível para reordenar
    const ordem = ORDEM === 'alfabetica'
      ? nomes.slice().sort(function (a, b) { return a.localeCompare(b, 'pt-BR'); })
      : nomes;
    let pos = 1;
    ABAS_LOCAIS.concat(ordem).forEach(function (n) { // abas locais primeiro
      if (ordem.indexOf(n) < 0 && ABAS_LOCAIS.indexOf(n) < 0) return;
      const s = destino.getSheetByName(n);
      if (s) { destino.setActiveSheet(s); destino.moveActiveSheet(pos++); }
    });
    let primeiraVisivel = null;
    abas.forEach(function (sh) {
      const s = destino.getSheetByName(sh.getName());
      if (!s) return;
      if (sh.isSheetHidden()) return;
      if (!primeiraVisivel) primeiraVisivel = s;
    });
    if (primeiraVisivel) destino.setActiveSheet(primeiraVisivel);
    abas.forEach(function (sh) {
      const s = destino.getSheetByName(sh.getName());
      if (s && sh.isSheetHidden() && primeiraVisivel) s.hideSheet();
    });
    ABAS_LOCAIS.forEach(function (n) { const l = destino.getSheetByName(n); if (l && primeiraVisivel) l.hideSheet(); });
    SpreadsheetApp.flush();

    const difs = pendentes ? [] : _verificarIntegridade(origem, destino);
    difs.forEach(function (d) { delete novos[d.split(':')[0]]; });   // recopia essas abas na próxima execução
    if (difs.length) PROP.setProperty('forcar_prox', '1');
    PROP.setProperty('hashes', JSON.stringify(novos));
    if (full && !erros.length && !pendentes) PROP.setProperty('ultimo_full', String(Date.now()));
    if (!pendentes && !difs.length) PROP.deleteProperty('forcar_prox');
    PROP.setProperty('ultima_exec', new Date().toISOString());
    PROP.setProperty('ultimo_resumo', JSON.stringify({ atualizadas: atualizadas, iguais: iguais, removidas: removidas, erros: erros.length, pendentes: pendentes }));

    if (pendentes) PROP.setProperty('forcar_prox', '1');
    if (atualizadas || removidas || erros.length || pendentes) {
      _log('Sync' + (full ? ' completo' : '') + ': ' + atualizadas + ' atualizada(s), ' + iguais + ' sem mudança, ' + removidas + ' removida(s), ' + erros.length + ' erro(s)' + (pendentes ? ', ' + pendentes + ' pendente(s) p/ próxima execução' : '') + (erros.length ? ' — ' + erros.join(' | ') : ''), destino);
    }

    if (atualizadas || removidas || erros.length || difs.length || full) {
      _logHub(difs.length ? '⚠ DIFERENÇA — ' + difs.slice(0, 2).join(' | ')
              : erros.length ? '❌ ERRO — ' + erros[0]
              : (atualizadas || removidas) ? '✅ OK — SINCRONIZADA' + (pendentes ? ' (parcial)' : '')
              : '✅ SEM ALTERAÇÃO', abas.length, atualizadas + removidas);
    }
    const seg = Math.round((Date.now() - t0) / 1000);
    _aviso(opts,
      '✅ Sincronização concluída em ' + seg + 's\n\n' +
      'Abas na origem: ' + abas.length + '\n' +
      'Atualizadas: ' + atualizadas + '\n' +
      'Sem mudança: ' + iguais + '\n' +
      'Removidas: ' + removidas + '\n' +
      'Pendentes: ' + pendentes + '\n' +
      'Erros: ' + erros.length + (erros.length ? '\n\n' + erros.join('\n') : ''));
  } catch (e) {
    _garantirVisivel(SpreadsheetApp.getActiveSpreadsheet());
    _log('ERRO: ' + e.message);
    _logHub('❌ ERRO — ' + e.message, 0, 0);
    _aviso(opts, '❌ ' + e.message);
    if (!opts.ui) throw e; // gatilho: deixa o erro aparecer em "Execuções"
  } finally {
    lock.releaseLock();
  }
}

/* Hash de valores + fórmulas (getFormulas sozinho devolve "" nas células sem fórmula) */
function _hashAba(sh) {
  const r = sh.getDataRange();
  const vals = r.getValues(), forms = r.getFormulas();
  (CELULAS_IGNORADAS[sh.getName()] || []).forEach(function (a1) {
    const c = sh.getRange(a1), i = c.getRow() - r.getRow(), j = c.getColumn() - r.getColumn();
    if (i >= 0 && j >= 0 && i < vals.length && j < vals[0].length) { vals[i][j] = ''; forms[i][j] = ''; }
  });
  const base = [SYNC_VERSAO, sh.getName(), sh.isSheetHidden(), sh.getTabColor(), sh.getMaxRows(), sh.getMaxColumns(), vals, forms];
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, JSON.stringify(base), Utilities.Charset.UTF_8);
  return bytes.map(function (b) { return ('0' + (b & 0xff).toString(16)).slice(-2); }).join('');
}

/* Copia a aba inteira (fórmulas, formatação, validação, larguras, abas congeladas, cor da aba) */
function _copiarAba(shOrigem, destino, nome) {
  const antiga = destino.getSheetByName(nome);
  const tmp = shOrigem.copyTo(destino);
  tmp.setName('_tmp_' + nome.substring(0, 80));
  // a temporária nasce oculta, mas só se sobrar outra aba visível além dela e da antiga
  // (o Sheets não deixa um documento sem nenhuma aba visível)
  if (_visiveisExceto(destino, [tmp, antiga]) >= 1) { try { tmp.hideSheet(); } catch (e) {} }
  if (antiga) destino.deleteSheet(antiga);
  tmp.setName(nome);
  try { if (tmp.isSheetHidden() && !shOrigem.isSheetHidden()) tmp.showSheet(); } catch (e) {} // aba nova já nasce visível (a ocultação é reaplicada no fim)
  _copiarFontes(shOrigem, tmp);
  (CELULAS_IGNORADAS[nome] || []).forEach(function (a1) { try { tmp.getRange(a1).clearContent(); } catch (e) {} });
}

function _visiveisExceto(destino, excluir) {
  const ids = excluir.filter(Boolean).map(function (s) { return s.getSheetId(); });
  return destino.getSheets().filter(function (s) { return !s.isSheetHidden() && ids.indexOf(s.getSheetId()) < 0; }).length;
}

/* Rede de segurança: nunca deixa a planilha sem aba visível nem com _tmp_ sobrando */
function _garantirVisivel(destino) {
  try {
    const todas = destino.getSheets();
    if (!todas.some(function (s) { return !s.isSheetHidden(); })) {
      const alvo = todas.filter(function (s) { return s.getName().indexOf('_tmp_') !== 0 && ABAS_LOCAIS.indexOf(s.getName()) < 0; })[0] || todas[0];
      if (alvo) alvo.showSheet();
    }
  } catch (e) {}
}

function _limparTemporarias(destino) {
  _garantirVisivel(destino);
  destino.getSheets().forEach(function (s) {
    const n = s.getName();
    const sobra = n.indexOf('_tmp_') === 0 || n.indexOf('__nova__') === 0 || n === '__temp_sync__'; // inclui restos da v6
    if (sobra && _visiveisExceto(destino, [s]) >= 1) destino.deleteSheet(s);
  });
}

/* Fonte, cores do tema, idioma e fuso da planilha de origem (o padrão das células vem daqui) */
function _copiarPropriedades(origem, destino) {
  try { if (destino.getSpreadsheetLocale() !== origem.getSpreadsheetLocale()) destino.setSpreadsheetLocale(origem.getSpreadsheetLocale()); } catch (e) {}
  try { if (destino.getSpreadsheetTimeZone() !== origem.getSpreadsheetTimeZone()) destino.setSpreadsheetTimeZone(origem.getSpreadsheetTimeZone()); } catch (e) {}
  try {
    const to = origem.getSpreadsheetTheme();
    const td = destino.getSpreadsheetTheme();
    if (!to || !td) return;
    if (td.getFontFamily() !== to.getFontFamily()) td.setFontFamily(to.getFontFamily());
    const T = SpreadsheetApp.ThemeColorType;
    [T.TEXT, T.BACKGROUND, T.ACCENT1, T.ACCENT2, T.ACCENT3, T.ACCENT4, T.ACCENT5, T.ACCENT6, T.HYPERLINK].forEach(function (tipo) {
      try { td.setConcreteColor(tipo, to.getConcreteColor(tipo)); } catch (e) {}
    });
  } catch (e) {}
}

/* Garante fonte e tamanho idênticos célula a célula (o padrão do corp é Calibri 11; o de uma planilha nova é Arial 10) */
function _copiarFontes(shOrigem, shDestino) {
  try {
    const nl = Math.min(shOrigem.getLastRow(), shDestino.getMaxRows());
    const nc = Math.min(shOrigem.getLastColumn(), shDestino.getMaxColumns());
    if (nl < 1 || nc < 1 || nl * nc > 400000) return;
    const o = shOrigem.getRange(1, 1, nl, nc);
    const d = shDestino.getRange(1, 1, nl, nc);
    d.setFontFamilies(o.getFontFamilies());
    d.setFontSizes(o.getFontSizes());
  } catch (e) { Logger.log('Fontes (' + shOrigem.getName() + '): ' + e.message); }
}

// --------------- TRIGGER ------------------------------------

function instalarTrigger() {
  removerTrigger(true);
  ScriptApp.newTrigger('sincronizarAutomatico').timeBased().everyHours(INTERVALO_HORAS).create();
  _ui('✅ Trigger ativado — sincroniza a cada ' + INTERVALO_HORAS + 'h.\n\nRode "Sincronizar tudo agora" uma vez para a primeira cópia.');
}

function removerTrigger(silencioso) {
  let n = 0;
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'sincronizarAutomatico') { ScriptApp.deleteTrigger(t); n++; }
  });
  if (silencioso !== true) _ui(n ? 'Trigger removido.' : 'Não havia trigger instalado.');
}

function verStatusTriggers() {
  const ativo = ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'sincronizarAutomatico'; });
  const ult = PROP.getProperty('ultima_exec');
  _ui('Sync automático (' + INTERVALO_HORAS + 'h): ' + (ativo ? '✅ ativo' : '⭕ inativo') + '\n' +
      'Última execução: ' + (ult ? Utilities.formatDate(new Date(ult), Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm:ss') : '—') + '\n' +
      'Resumo: ' + (PROP.getProperty('ultimo_resumo') || '—'));
}

// --------------- STATUS -------------------------------------

function verStatus() {
  let origSS;
  try { origSS = SpreadsheetApp.openById(ORIGEM_ID); }
  catch (e) { _ui('❌ Sem acesso à original.\n\n' + e.message); return; }

  const destSS    = SpreadsheetApp.getActiveSpreadsheet();
  const nomesOrig = origSS.getSheets().map(function (s) { return s.getName(); });
  const nomesDest = destSS.getSheets().map(function (s) { return s.getName(); })
    .filter(function (n) { return ABAS_LOCAIS.indexOf(n) === -1 && n.indexOf('_tmp_') !== 0; });
  const faltando = nomesOrig.filter(function (n) { return nomesDest.indexOf(n) === -1; });
  const extras   = nomesDest.filter(function (n) { return nomesOrig.indexOf(n) === -1; });
  const difs     = _verificarIntegridade(origSS, destSS);

  let msg = '📋 Na original: ' + nomesOrig.length + ' abas\n📋 Nesta cópia: ' + nomesDest.length + ' abas\n\n';
  if (faltando.length) msg += '🆕 Faltando:\n' + faltando.join('\n') + '\n\n';
  if (extras.length)   msg += '⚠️ Extras:\n'   + extras.join('\n')   + '\n\n';
  if (difs.length)     msg += '⚠️ Diferenças:\n' + difs.join('\n')   + '\n\n';
  if (!faltando.length && !extras.length && !difs.length) msg += '✅ Em sincronia com a original';
  _ui('Status — Campaign Local Pessoal\n\n' + msg);
}

/* Compara estrutura origem × destino (abas, linhas, colunas, ocultas). Devolve lista de diferenças. */
function _verificarIntegridade(origem, destino) {
  const difs = [];
  origem.getSheets().forEach(function (so) {
    const sd = destino.getSheetByName(so.getName());
    if (!sd) { difs.push(so.getName() + ': aba ausente'); return; }
    if (so.getMaxRows() !== sd.getMaxRows() || so.getMaxColumns() !== sd.getMaxColumns()) difs.push(so.getName() + ': tamanho');
    if (so.isSheetHidden() !== sd.isSheetHidden()) difs.push(so.getName() + ': visibilidade');
    if (so.getLastRow() !== sd.getLastRow() || so.getLastColumn() !== sd.getLastColumn()) difs.push(so.getName() + ': dados');
  });
  const nomes = origem.getSheets().map(function (s) { return s.getName(); });
  destino.getSheets().forEach(function (s) {
    if (nomes.indexOf(s.getName()) < 0 && ABAS_LOCAIS.indexOf(s.getName()) < 0) difs.push(s.getName() + ': sobra no destino');
  });
  return difs;
}

/* ─────────────── LOG NO HUB (nunca derruba a sincronização) ─────────────── */
function _logHub(status, nAbas, nAlteracoes) {
  try {
    const hub = SpreadsheetApp.openById(HUB_ID);
    const agora = Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'dd/MM/yyyy HH:mm:ss');
    const exec = Number(PROP.getProperty('hub_execs') || 0) + 1;
    PROP.setProperty('hub_execs', String(exec));
    const linha = [PLANO_HUB, agora, status, 'ABRIR', 'ABRIR', nAlteracoes, exec];
    const origemUrl = 'https://docs.google.com/spreadsheets/d/' + ORIGEM_ID;
    let destinoUrl = '';
    try { destinoUrl = SpreadsheetApp.getActiveSpreadsheet().getUrl(); } catch (e) {}
    [ABA_HUB, 'Geral'].forEach(function (nome) {
      const sh = hub.getSheetByName(nome);
      if (!sh) return;
      _hubEscreverLinha(sh, linha, origemUrl, destinoUrl, 100);
    });
  } catch (e) { Logger.log('HUB: ' + e.message); }
}

/* Grava 1 linha no topo de uma aba de log do HUB já no formato padrão.
   (insertRowsAfter copia o formato do cabeçalho; aqui o formato é refeito explicitamente) */
function _hubEscreverLinha(sh, linha, origemUrl, destinoUrl, maxLinhas) {
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, 7).setValues([['PLATAFORMA', 'ATUALIZADO EM', 'STATUS', 'ORIGEM', 'DESTINO', 'ALTERAÇÕES', 'EXECUÇÕES']])
      .setBackground('#1a237e').setFontColor('#FFFFFF').setFontWeight('bold').setHorizontalAlignment('center');
    sh.setFrozenRows(1);
  }
  sh.insertRowsAfter(1, 1);
  const status = String(linha[2]);
  const cor = status.indexOf('❌') === 0 ? '#ffebee' : status.indexOf('⚠') === 0 ? '#fff8e1' : '#f0f4ff';
  sh.getRange(2, 1, 1, 7).setValues([linha])
    .setBackground(cor).setFontColor('#212121').setFontWeight('normal').setFontStyle('normal').setFontLine('none').setFontSize(10)
    .setVerticalAlignment('middle').setHorizontalAlignment('left').setWrap(false);
  sh.getRange(2, 2).setNumberFormat('dd/MM/yyyy HH:mm:ss').setHorizontalAlignment('center');
  sh.getRange(2, 4, 1, 2).setHorizontalAlignment('center');
  sh.getRange(2, 6, 1, 2).setHorizontalAlignment('center').setFontColor('#1a237e').setFontWeight('bold');
  if (origemUrl)  sh.getRange(2, 4).setRichTextValue(SpreadsheetApp.newRichTextValue().setText('ABRIR').setLinkUrl(origemUrl).build());
  if (destinoUrl) sh.getRange(2, 5).setRichTextValue(SpreadsheetApp.newRichTextValue().setText('ABRIR').setLinkUrl(destinoUrl).build());
  sh.setRowHeight(2, 28);
  const extra = sh.getLastRow() - (maxLinhas + 1);
  if (extra > 0) sh.deleteRows(maxLinhas + 2, extra);
}

/* ─────────────── UTIL ─────────────── */
function _toast(msg, opts) {
  if (!opts || !opts.ui) return;
  try { SpreadsheetApp.getActiveSpreadsheet().toast(msg, '🔄 Sync Campaign Local', 5); } catch (e) {}
}
function _ui(msg) { try { SpreadsheetApp.getUi().alert(msg); } catch (e) { Logger.log(msg); } }
function _aviso(opts, msg) { if (opts && opts.ui) _ui(msg); else Logger.log(msg); }

/* ── Log local (_Log_Espelho): Quando | Status | contagens | Mensagem — mais recente no topo, 300 linhas ── */
const LOG_ABA = '_Log_Espelho';
const LOG_COLS = ['Quando', 'Status', 'Atualizadas', 'Sem mudança', 'Removidas', 'Erros', 'Mensagem'];
const LOG_N = LOG_COLS.length;
const LOG_LARG = [150, 105, 115, 125, 105, 70, 670]; // soma 1340 px: ocupa a tela sem barra de rolagem
const LOG_MAX = 300; // linhas de histórico

function _statusLog(msg) {
  const m = String(msg || '');
  if (/^ERRO|❌|Falha/i.test(m)) return { icone: '❌ Erro', cor: '#ffebee' };
  if (/DIFEREN|⚠|pendente|[1-9]\d* erro\(s\)/i.test(m)) return { icone: '⚠ Atenção', cor: '#fff8e1' };
  return { icone: '✅ OK', cor: null };
}

// "Sync completo: 6 atualizada(s), 0 sem mudança, 1 removida(s), 0 erro(s)" → [6, 0, 1, 0]
function _contagensLog(msg) {
  const m = String(msg || '').match(/(\d+) atualizada\(s\),\s*(\d+) sem mudan[çc]a,\s*(\d+) removida\(s\),\s*(\d+) erro\(s\)/i);
  return m ? [+m[1], +m[2], +m[3], +m[4]] : ['', '', '', ''];
}

function _linhaLog(quando, msg) {
  return [quando, _statusLog(msg).icone].concat(_contagensLog(msg), [String(msg)]);
}

// formatação de UMA linha de dados (a linha inserida herda o estilo do cabeçalho, por isso tudo é definido)
function _formatarLinhaLog(sh, linha, qtd, msgs) {
  const r = sh.getRange(linha, 1, qtd, LOG_N);
  r.setFontSize(10).setFontColor('#212121').setFontWeight('normal').setVerticalAlignment('middle')
    .setHorizontalAlignment('center').setBackground(null);
  sh.getRange(linha, 1, qtd, 1).setNumberFormat('dd/MM/yyyy HH:mm:ss');
  sh.getRange(linha, 2, qtd, 1).setFontWeight('bold');
  sh.getRange(linha, 7, qtd, 1).setWrap(true).setHorizontalAlignment('left');
  msgs.forEach(function (m, i) {
    const st = _statusLog(m);
    if (st.cor) sh.getRange(linha + i, 1, 1, LOG_N).setBackground(st.cor);
    if (_contagensLog(m)[3] > 0) sh.getRange(linha + i, 6).setFontColor('#c62828').setFontWeight('bold');
  });
}

function _prepararLog(sh) {
  if (sh.getMaxColumns() < LOG_N) sh.insertColumnsAfter(sh.getMaxColumns(), LOG_N - sh.getMaxColumns());
  const cab = sh.getRange(1, 1, 1, LOG_N).getValues()[0];
  if (cab.join('|') === LOG_COLS.join('|') && sh.getFrozenRows() === 1 && sh.getColumnWidth(7) === LOG_LARG[6] && sh.getMaxColumns() === LOG_N) return;

  // migra qualquer formato anterior (Quando|Mensagem · Quando|Status|Mensagem · atual), mais novo no topo
  const n = sh.getLastRow() - 1;
  let linhas = [];
  if (n > 0) {
    const colMsg = cab[6] === 'Mensagem' ? 7 : (cab[2] === 'Mensagem' ? 3 : 2);
    linhas = sh.getRange(2, 1, n, LOG_N).getValues()
      .filter(function (r) { return r[0] !== '' || r[colMsg - 1] !== ''; })
      .map(function (r) { return _linhaLog(r[0], r[colMsg - 1]); });
    // ordena do mais novo para o mais antigo (aceita Date ou texto dd/MM/yyyy HH:mm:ss)
    const t = function (x) {
      if (x instanceof Date) return x.getTime();
      const m = String(x).match(/^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?/);
      return m ? new Date(+m[3], +m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0)).getTime() : 0;
    };
    linhas = linhas.map(function (l, i) { return { l: l, k: t(l[0]), i: i }; })
      .sort(function (a, b) { return (b.k - a.k) || (a.i - b.i); })
      .map(function (x) { return x.l; })
      .slice(0, LOG_MAX);
  }
  const filtro = sh.getFilter(); if (filtro) filtro.remove();
  sh.clear();
  sh.getRange(1, 1, 1, LOG_N).setValues([LOG_COLS])
    .setBackground('#1a237e').setFontColor('#FFFFFF').setFontWeight('bold').setFontSize(11)
    .setHorizontalAlignment('center').setVerticalAlignment('middle').setWrap(true);
  sh.setRowHeight(1, 34);
  sh.setFrozenRows(1);
  sh.setHiddenGridlines(true);
  LOG_LARG.forEach(function (w, i) { sh.setColumnWidth(i + 1, w); });
  if (linhas.length) {
    sh.getRange(2, 1, linhas.length, LOG_N).setValues(linhas);
    _formatarLinhaLog(sh, 2, linhas.length, linhas.map(function (l) { return l[6]; }));
    try { sh.autoResizeRows(2, linhas.length); } catch (e) {} // altura certa para mensagens longas
  }
  sh.getRange(1, 1, Math.max(2, linhas.length + 1), LOG_N).createFilter(); // permite filtrar por status/erros
  if (sh.getMaxColumns() > LOG_N) sh.deleteColumns(LOG_N + 1, sh.getMaxColumns() - LOG_N); // sem as 19 colunas vazias
}

function _log(msg, destino) {
  try {
    const ss = destino || SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(LOG_ABA);
    if (!sh) sh = ss.insertSheet(LOG_ABA);
    _prepararLog(sh);
    sh.insertRowsAfter(1, 1);
    sh.getRange(2, 1, 1, LOG_N).setValues([_linhaLog(new Date(), msg)]);
    _formatarLinhaLog(sh, 2, 1, [String(msg)]);
    try { sh.autoResizeRows(2, 1); } catch (e) {} // a linha nova herdaria a altura do cabeçalho
    const extra = sh.getLastRow() - (LOG_MAX + 1);
    if (extra > 0) sh.deleteRows(LOG_MAX + 2, extra);
    const sobra = sh.getMaxRows() - Math.max(sh.getLastRow(), 2);
    if (sobra > 0) sh.deleteRows(Math.max(sh.getLastRow(), 2) + 1, sobra); // sem as ~1000 linhas vazias
    if (!sh.isSheetHidden() && ss.getSheets().length > 1) sh.hideSheet(); // log fica sempre oculto
  } catch (e) {}
}

/* Mostra o log na tela; volta a ficar oculto na próxima sincronização que registrar algo */
function abrirLog() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName('_Log_Espelho');
  if (!sh) { _ui('Ainda não há log.'); return; }
  if (sh.isSheetHidden()) sh.showSheet();
  ss.setActiveSheet(sh);
}
