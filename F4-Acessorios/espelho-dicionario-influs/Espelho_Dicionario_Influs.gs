/**
 * ESPELHO — Dicionário de Influs (CORP → PESSOAL)
 *
 * Script VINCULADO à planilha PESSOAL (Extensões → Apps Script → cole este arquivo).
 * Copia, aba por aba, a planilha CORP (oficial) para esta planilha, incluindo
 * fórmulas (ARRAYFORMULA das colunas B–F), formatação, validações, larguras e ordem das abas.
 * Mudou algo no corp → o gatilho copia para cá. O que for alterado AQUI é sobrescrito.
 *
 * Como funciona:
 *  - A cada INTERVALO_MIN minutos o gatilho compara um "hash" (valores + fórmulas) de cada aba.
 *    Só as abas que mudaram são recopiadas (rápido).
 *  - 1x por dia (FULL_A_CADA_HORAS) recopia tudo, para pegar mudanças só de formatação.
 *  - Fonte, cores do tema, idioma e fuso da planilha seguem o corp (hoje: Calibri 11 e fuso America/Los_Angeles).
 *  - Abas que não são as oficiais (temporárias da cópia, log) nascem e ficam sempre ocultas.
 *  - Abas ocultas no corp ficam ocultas aqui (e vice-versa), a cada execução.
 *  - Abas novas no corp aparecem aqui, abas renomeadas/removidas no corp saem daqui.
 *  - Abas locais (ABAS_LOCAIS) nunca são apagadas.
 *
 * Primeiro uso: menu "🔄 Espelho Influs" → "Instalar gatilho automático" (autorize com a conta
 * que tem acesso de leitura à planilha corp) e depois "Sincronizar agora".
 */

const ORIGEM_ID = '1fWfXCc030JTV6_eEg6dPi1SZf8ecBr7d3WEnOnmSBGg'; // [UL] Dicionário_InfluencerName (CORP, oficial)
const SYNC_VERSAO = 'v5';          // mude para forçar recópia completa
const INTERVALO_MIN = 5;           // 1, 5, 10, 15 ou 30
const FULL_A_CADA_HORAS = 24;
const ABAS_LOCAIS = ['_Log_Espelho'];
const PROP = PropertiesService.getScriptProperties();

/* ─────────────── MENU ─────────────── */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔄 Espelho Influs')
    .addItem('Sincronizar agora', 'sincronizarAgora')
    .addItem('Instalar gatilho automático', 'instalarGatilho')
    .addItem('Remover gatilho', 'removerGatilho')
    .addSeparator()
    .addItem('Ver status', 'statusEspelho')
    .addItem('Abrir log (aba oculta)', 'abrirLog')
    .addToUi();
}

/* ─────────────── ENTRADAS ─────────────── */
function sincronizarAgora() { _sincronizar({ forcar: true, ui: true }); }
function sincronizarAuto()  { _sincronizar({ forcar: false, ui: false }); } // usado pelo gatilho

/* ─────────────── NÚCLEO ─────────────── */
function _sincronizar(opts) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) { _aviso(opts, 'Já existe uma sincronização em andamento. Tente de novo em instantes.'); return; }
  const t0 = Date.now();
  try {
    let origem;
    try { origem = SpreadsheetApp.openById(ORIGEM_ID); }
    catch (e) { throw new Error('Sem acesso de leitura à planilha CORP (' + ORIGEM_ID + '). Peça acesso para esta conta. Detalhe: ' + e.message); }

    const destino = SpreadsheetApp.getActiveSpreadsheet();
    _limparTemporarias(destino);
    _copiarPropriedades(origem, destino); // fonte do tema, cores do tema, idioma e fuso

    const abas = origem.getSheets();
    const nomes = abas.map(function (s) { return s.getName(); });
    const ultimoFull = Number(PROP.getProperty('ultimo_full') || 0);
    const full = opts.forcar || (Date.now() - ultimoFull > FULL_A_CADA_HORAS * 3600 * 1000);
    const antigos = JSON.parse(PROP.getProperty('hashes') || '{}');
    const novos = {};
    let atualizadas = 0, iguais = 0, removidas = 0;
    const erros = [];

    abas.forEach(function (sh, i) {
      const nome = sh.getName();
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

    // remove abas que não existem mais no corp (menos as locais)
    if (!erros.length) {
      destino.getSheets().forEach(function (s) {
        const n = s.getName();
        if (nomes.indexOf(n) < 0 && ABAS_LOCAIS.indexOf(n) < 0 && destino.getSheets().length > 1) {
          destino.deleteSheet(s); removidas++;
        }
      });
    }

    // mesma ordem e mesma visibilidade (oculta/visível) do corp
    destino.getSheets().forEach(function (s) { if (s.isSheetHidden()) s.showSheet(); }); // precisa estar visível para reordenar
    nomes.forEach(function (n, i) {
      const s = destino.getSheetByName(n);
      if (s) { destino.setActiveSheet(s); destino.moveActiveSheet(i + 1); }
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

    PROP.setProperty('hashes', JSON.stringify(novos));
    if (full && !erros.length) PROP.setProperty('ultimo_full', String(Date.now()));
    PROP.setProperty('ultima_exec', new Date().toISOString());
    PROP.setProperty('ultimo_resumo', JSON.stringify({ atualizadas: atualizadas, iguais: iguais, removidas: removidas, erros: erros.length }));

    if (atualizadas || removidas || erros.length) {
      _log('Sync' + (full ? ' completo' : '') + ': ' + atualizadas + ' atualizada(s), ' + iguais + ' sem mudança, ' + removidas + ' removida(s), ' + erros.length + ' erro(s)' + (erros.length ? ' — ' + erros.join(' | ') : ''), destino);
    }

    const seg = Math.round((Date.now() - t0) / 1000);
    _aviso(opts,
      '✅ Espelho concluído em ' + seg + 's\n\n' +
      'Abas no corp: ' + abas.length + '\n' +
      'Atualizadas: ' + atualizadas + '\n' +
      'Sem mudança: ' + iguais + '\n' +
      'Removidas: ' + removidas + '\n' +
      'Erros: ' + erros.length + (erros.length ? '\n\n' + erros.join('\n') : ''));
  } catch (e) {
    _garantirVisivel(SpreadsheetApp.getActiveSpreadsheet());
    _log('ERRO: ' + e.message);
    _aviso(opts, '❌ ' + e.message);
    if (!opts.ui) throw e; // gatilho: deixa o erro aparecer em "Execuções"
  } finally {
    lock.releaseLock();
  }
}

/* Hash de valores + fórmulas (getFormulas sozinho devolve "" nas células sem fórmula) */
function _hashAba(sh) {
  const r = sh.getDataRange();
  const base = [SYNC_VERSAO, sh.getName(), sh.isSheetHidden(), sh.getTabColor(), sh.getMaxRows(), sh.getMaxColumns(), r.getValues(), r.getFormulas()];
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
  _copiarFontes(shOrigem, tmp);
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
    if (s.getName().indexOf('_tmp_') === 0 && _visiveisExceto(destino, [s]) >= 1) destino.deleteSheet(s);
  });
}

/* Fonte, cores do tema, idioma e fuso da planilha CORP (o padrão das células vem daqui) */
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

/* ─────────────── GATILHO ─────────────── */
function instalarGatilho() {
  removerGatilho(true);
  ScriptApp.newTrigger('sincronizarAuto').timeBased().everyMinutes(INTERVALO_MIN).create();
  _ui('Gatilho instalado: sincroniza a cada ' + INTERVALO_MIN + ' minutos.\n\nRode "Sincronizar agora" uma vez para a primeira cópia.');
}

function removerGatilho(silencioso) {
  let n = 0;
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'sincronizarAuto') { ScriptApp.deleteTrigger(t); n++; }
  });
  if (silencioso !== true) _ui(n ? 'Gatilho removido.' : 'Não havia gatilho instalado.');
}

function statusEspelho() {
  const tem = ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'sincronizarAuto'; });
  const ult = PROP.getProperty('ultima_exec');
  const res = PROP.getProperty('ultimo_resumo');
  _ui('Gatilho: ' + (tem ? 'ativo (a cada ' + INTERVALO_MIN + ' min)' : 'NÃO instalado') + '\n' +
      'Última execução: ' + (ult ? Utilities.formatDate(new Date(ult), Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm:ss') : '—') + '\n' +
      'Resumo: ' + (res || '—') + '\n' +
      'Origem (CORP): ' + ORIGEM_ID);
}

/* ─────────────── UTIL ─────────────── */
function _toast(msg, opts) {
  if (!opts || !opts.ui) return;
  try { SpreadsheetApp.getActiveSpreadsheet().toast(msg, '🔄 Espelho Influs', 5); } catch (e) {}
}
function _ui(msg) { try { SpreadsheetApp.getUi().alert(msg); } catch (e) { Logger.log(msg); } }
function _aviso(opts, msg) { if (opts && opts.ui) _ui(msg); else Logger.log(msg); }

function _log(msg, destino) {
  try {
    const ss = destino || SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName('_Log_Espelho');
    if (!sh) { sh = ss.insertSheet('_Log_Espelho'); sh.appendRow(['Quando', 'Mensagem']); sh.setFrozenRows(1); }
    sh.appendRow([new Date(), msg]);
    const extra = sh.getLastRow() - 301;
    if (extra > 0) sh.deleteRows(2, extra);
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
