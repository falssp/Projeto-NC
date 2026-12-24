// ============================================================
// SISTEMA_ABAS_ANO.gs — Unilever / Cadastra — Stormx
// v21 — Semáforo REAL cross-script via célula CampaignID!Z1
//        (substitui ScriptProperties — agora compartilhado de fato
//        com scripts externos que usam openById() )
//        + DocumentLock interno
//        + getDropdownData retorna abaAtiva (para dialog header)
//        H segue G | aba auto jan | bloqueio ano futuro | menu dialog
//        validação duplicata col D (Responsável = Felipe)
// v22 — desfazer ADP só apaga se o topo ainda for o que foi inserido
// v23 — ano encerrado só consulta; inclusão sempre no ano corrente;
//       ADP compara Brand + Campaign Local + Extra e deixa decidir
// ============================================================

// --------------- CONSTANTES ---------------------------------

const PRIMEIRO_ANO         = 2025;
const MARGEM_LINHAS        = 300;
const PRIMEIRA_LINHA_DADOS = 2;
const RESPONSAVEL_ALVO     = 'Felipe';

// quem continua podendo editar as abas de anos encerrados
const EDITORES_ANO_ENCERRADO = []; // e-mails, ex.: 'nome@empresa.com'

// Semáforo via célula — compartilhado com F4 Web App via mesma célula
// Célula CampaignID!Z1 está fora do alcance dos dados (col 26, linha 1)
const _LOCK_SHEET_NOME = 'CampaignID';
const _LOCK_CELL_ADDR  = 'Z1';
const _SEM_TIMEOUT     = 15000; // 15s
const _SEM_POLL        = 300;   // polling a cada 300ms
let   _semMeuTs        = null;  // token de posse desta execução

const HEADERS = [
  'Data de Inclusão',
  'Novo Campaing Local',
  'DE/PARA Campaing Local',
  'EXTRA',
  'DE/PARA EXTRA',
  'Brand Name',
  'Campaign Name',
  'CN CODE',
  'Responsável',
  'Agência',
  'Obs'
];

// --------------- ABERTURA -----------------------------------

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('📋 AdOps')
    .addItem('＋ Incluir CL', 'novaLinhaNoTopo')
    .addToUi();

  _comLock(function() {
    _ocultarColunasLock();
    _preencherCnCodeTodasAbas();
    _auditarAbas();
    _sugerirAbaAnoAtual();
  }, true);
}

// --------------- SEMÁFORO CROSS-SCRIPT VIA CÉLULA -----------
// Usa CampaignID!Z1 como mutex compartilhado.
// Funciona entre scripts separados (F4 Web App via openById e
// este script bound) porque ambos acessam a mesma célula da planilha.
// Padrão CAS: escreve timestamp → flush → lê de volta → confirma posse.
// Zombie: lock com > 30s sem liberação é descartado automaticamente.

function _celSemAcquire(ss) {
  const sheet = ss.getSheetByName(_LOCK_SHEET_NOME);
  if (!sheet) return true; // aba não existe: deixa passar sem travar

  const cell   = sheet.getRange(_LOCK_CELL_ADDR);
  const inicio = Date.now();

  while (Date.now() - inicio < _SEM_TIMEOUT) {
    SpreadsheetApp.flush();
    const atual = String(cell.getValue() || '').trim();

    // Zombie: lock > 30s sem liberação → força limpeza
    if (atual && !isNaN(atual) && Date.now() - parseInt(atual) > 30000) {
      cell.clearContent();
      SpreadsheetApp.flush();
      Utilities.sleep(150);
      continue;
    }

    if (!atual) {
      const myTs = String(Date.now());
      cell.setValue(myTs);
      SpreadsheetApp.flush();
      Utilities.sleep(100); // janela para detectar conflito com outro script
      const confirmado = String(cell.getValue() || '').trim();
      if (confirmado === myTs) { _semMeuTs = myTs; return true; } // posse confirmada
      // Outro script escreveu antes: continua esperando
    }
    Utilities.sleep(_SEM_POLL);
  }
  return false;
}

function _celSemRelease(ss) {
  try {
    const sheet = ss.getSheetByName(_LOCK_SHEET_NOME);
    if (sheet && _semMeuTs) {
      const cell = sheet.getRange(_LOCK_CELL_ADDR);
      // só libera se a posse ainda é nossa (evita apagar lock de outro script)
      if (String(cell.getValue() || '').trim() === _semMeuTs) {
        cell.clearContent();
        SpreadsheetApp.flush();
      }
    }
  } catch(e) {}
  _semMeuTs = null;
}

/**
 * Executa fn() com semáforo cross-script via célula + DocumentLock interno.
 * @param {Function} fn         - função a executar com exclusividade
 * @param {boolean}  silencioso - true = sem alert (headless/triggers)
 */
function _comLock(fn, silencioso) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // 1. Semáforo cross-script via célula CampaignID!Z1
  if (!_celSemAcquire(ss)) {
    if (!silencioso) {
      try {
        SpreadsheetApp.getUi().alert(
          '⏳ Planilha em uso\n\n' +
          'Outra operação está sendo gravada agora.\n' +
          'Aguarde alguns segundos e tente novamente.'
        );
      } catch(e) {}
    }
    console.warn('[LOCK] Semáforo de célula não adquirido. Operação cancelada.');
    return null;
  }

  // 2. Lock nativo do documento (proteção intra-script)
  const lock = LockService.getDocumentLock();
  if (!lock.tryLock(12000)) {
    _celSemRelease(ss);
    if (!silencioso) {
      try {
        SpreadsheetApp.getUi().alert(
          '⏳ Planilha em uso\n\n' +
          'Outra operação está sendo gravada agora.\n' +
          'Aguarde alguns segundos e tente novamente.'
        );
      } catch(e) {}
    }
    console.warn('[LOCK] DocumentLock não adquirido. Operação cancelada.');
    return null;
  }

  try {
    return fn();
  } finally {
    lock.releaseLock();
    _celSemRelease(ss);
  }
}

// --------------- HELPERS ------------------------------------

function _openRange(sheet, col, minRow) {
  const totalRows = sheet.getMaxRows();
  const numRows   = Math.max(totalRows - minRow + 1, 1);
  return sheet.getRange(minRow, col, numRows, 1);
}

function _isAbaAtiva(nome) {
  return /^\d{4}$/.test(nome) && parseInt(nome, 10) >= PRIMEIRO_ANO;
}

function _jaConfigurada(sheet) {
  return sheet.getRange('A1').getValue() === HEADERS[0];
}

function _dataHoje() {
  const hoje = new Date();
  return String(hoje.getDate()).padStart(2, '0') + '/' +
         String(hoje.getMonth() + 1).padStart(2, '0');
}

function _ultimaLinhaDrops(sheet) {
  const last = Math.max(sheet.getLastRow(), PRIMEIRA_LINHA_DADOS);
  const max  = sheet.getMaxRows();
  return Math.min(last + MARGEM_LINHAS, max);
}

function _getRefSheets(ss) {
  const brandSheet = ss.getSheetByName('Brand');
  const campSheet  = ss.getSheetByName('CampaignID');
  if (!brandSheet || !campSheet) {
    const faltando = [
      !brandSheet ? 'Brand'      : null,
      !campSheet  ? 'CampaignID' : null
    ].filter(Boolean).join(', ');
    console.error('[SISTEMA_ABAS] Aba(s) não encontrada(s): ' + faltando);
    return null;
  }
  return { brandSheet, campSheet };
}

// --------------- LOOKUP CN CODE -----------------------------

function _buildCampMap(campSheet) {
  const dados = campSheet
    .getRange(2, 1, Math.max(campSheet.getLastRow() - 1, 1), 2)
    .getValues();
  const mapa = {};
  dados.forEach(function(row) {
    const chave = row[0] ? row[0].toString().trim() : '';
    if (chave) mapa[chave] = row[1] ? row[1].toString().trim() : '';
  });
  return mapa;
}

function _lookupCnCode(mapa, valorG) {
  const chave = valorG ? valorG.toString().trim() : '';
  if (!chave) return '';
  return (mapa[chave] !== undefined && mapa[chave] !== '')
    ? mapa[chave]
    : 'Verificar Campanha';
}

// Preenche H: lookup se G tem valor, '' se G vazio
function _preencherHNaAba(sheet, campSheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < PRIMEIRA_LINHA_DADOS) return;

  const mapa    = _buildCampMap(campSheet);
  const numRows = lastRow - PRIMEIRA_LINHA_DADOS + 1;
  const colG    = sheet.getRange(PRIMEIRA_LINHA_DADOS, 7, numRows, 1).getValues();
  const novosH  = colG.map(function(row) {
    const val = row[0] ? row[0].toString().trim() : '';
    return [val !== '' ? _lookupCnCode(mapa, row[0]) : ''];
  });
  sheet.getRange(PRIMEIRA_LINHA_DADOS, 8, numRows, 1).setValues(novosH);
}

function _preencherCnCodeTodasAbas() {
  const ss   = SpreadsheetApp.getActiveSpreadsheet();
  const refs = _getRefSheets(ss);
  if (!refs) return;
  ss.getSheets().forEach(function(sheet) {
    if (_isAbaAtiva(sheet.getName()) && !_anoEncerrado(sheet.getName())) {
      _preencherHNaAba(sheet, refs.campSheet);
    }
  });
}

// --------------- LINHA VAZIA --------------------------------

function _linhaVazia(sheet, row) {
  const vals = sheet.getRange(row, 2, 1, 10).getValues()[0];
  return vals.every(function(v) { return v === '' || v === null || v === 0; });
}

// --------------- SNAPSHOT DE ABAS ---------------------------

function _salvarSnapshotAbas() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  const nomes = ss.getSheets()
                  .map(function(s) { return s.getName(); })
                  .filter(_isAbaAtiva);
  PropertiesService.getDocumentProperties()
    .setProperty('SNAPSHOT_ABAS', JSON.stringify(nomes));
}

function _lerSnapshotAbas() {
  const raw = PropertiesService.getDocumentProperties()
                .getProperty('SNAPSHOT_ABAS');
  return raw ? JSON.parse(raw) : null;
}

// --------------- AUDITORIA: bloqueia ano futuro -------------

function _auditarAbas() {
  const ss       = SpreadsheetApp.getActiveSpreadsheet();
  const anoAtual = new Date().getFullYear();
  const atual    = ss.getSheets()
                     .map(function(s) { return s.getName(); })
                     .filter(_isAbaAtiva);
  const snap     = _lerSnapshotAbas();

  if (!snap) { _salvarSnapshotAbas(); return; }

  const adicionadas = atual.filter(function(n) { return snap.indexOf(n) === -1; });

  adicionadas.forEach(function(nome) {
    const ano   = parseInt(nome, 10);
    const sheet = ss.getSheetByName(nome);
    if (!sheet) return;

    if (ano > anoAtual) {
      ss.deleteSheet(sheet);
      try {
        SpreadsheetApp.getUi().alert(
          '⛔ Criação bloqueada\n\n' +
          'A aba "' + nome + '" não pode ser criada manualmente.\n' +
          'Ela será gerada automaticamente em 01/01/' + ano + '.'
        );
      } catch(e) {}
      _salvarSnapshotAbas();
      return;
    }

    if (!_jaConfigurada(sheet)) _setupAba(sheet);
  });

  _salvarSnapshotAbas();
}

// --------------- SUGESTÃO ABA ANO ATUAL ---------------------

function _sugerirAbaAnoAtual() {
  const ss       = SpreadsheetApp.getActiveSpreadsheet();
  const anoAtual = new Date().getFullYear().toString();
  if (ss.getSheetByName(anoAtual)) return;
  _criarAbaAno(ss, anoAtual);
}

// --------------- OCULTAR COLUNA C ---------------------------

function _ocultarColunaC(sheet) {
  try { sheet.hideColumns(3); } catch(e) {
    console.error('[SISTEMA_ABAS] Erro ao ocultar C: ' + e.message);
  }
}

// Oculta da coluna C em diante na CampaignID (Z1 é usada pelo semáforo)
function _ocultarColunasLock() {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet()
                                .getSheetByName(_LOCK_SHEET_NOME);
    if (!sheet) return;
    const total = sheet.getMaxColumns();
    if (total > 2) sheet.hideColumns(3, total - 2);
  } catch(e) {
    console.error('[SISTEMA_ABAS] Erro ao ocultar colunas do lock: ' + e.message);
  }
}

// --------------- PROTEÇÃO DO CABEÇALHO ----------------------

function _reverterCabecalho(sheet) {
  sheet.getRange(1, 1, 1, HEADERS.length)
       .setValues([HEADERS])
       .setBackground('#4a4a4a')
       .setFontColor('#ffffff')
       .setFontWeight('bold')
       .setHorizontalAlignment('center');
  sheet.setRowHeight(1, 30);
}

// --------------- VALIDAÇÕES (DROPS) -------------------------

function _aplicarDrops(sheet, brandSheet, campSheet) {
  const ultima = _ultimaLinhaDrops(sheet);
  const regras = [
    { range: 'F' + PRIMEIRA_LINHA_DADOS + ':F' + ultima, source: _openRange(brandSheet, 1, 2) },
    { range: 'G' + PRIMEIRA_LINHA_DADOS + ':G' + ultima, source: _openRange(campSheet,  1, 2) },
    { range: 'I' + PRIMEIRA_LINHA_DADOS + ':I' + ultima, source: _openRange(brandSheet, 3, 2) },
    { range: 'J' + PRIMEIRA_LINHA_DADOS + ':J' + ultima, source: _openRange(brandSheet, 5, 2) },
  ];
  regras.forEach(function(r) {
    sheet.getRange(r.range).setDataValidation(
      SpreadsheetApp.newDataValidation()
        .requireValueInRange(r.source, true)
        .setAllowInvalid(true)
        .build()
    );
  });
}

function _corrigirDrops(sheet) {
  const ss   = SpreadsheetApp.getActiveSpreadsheet();
  const refs = _getRefSheets(ss);
  if (!refs) return;
  _aplicarDrops(sheet, refs.brandSheet, refs.campSheet);
}

// --------------- FORMATAÇÃO CONDICIONAL: DUPLICATAS ---------

function _aplicarCondicionalDuplicata(sheet) {
  const ultimaLinha = _ultimaLinhaDrops(sheet);
  const dataRange   = sheet.getRange(
    PRIMEIRA_LINHA_DADOS, 1,
    ultimaLinha - PRIMEIRA_LINHA_DADOS + 1,
    HEADERS.length
  );

  const f       = PRIMEIRA_LINHA_DADOS;
  const formula =
    '=E(' +
      '$I' + f + '="' + RESPONSAVEL_ALVO + '";' +
      '$D' + f + '<>"";' +
      'CONT.SES($B:$B;$B' + f + ';$H:$H;$H' + f + ';$D:$D;$D' + f + ')>1' +
    ')';

  const novaRegra = SpreadsheetApp.newConditionalFormatRule()
    .whenFormulaSatisfied(formula)
    .setBackground('#FF6B6B')
    .setFontColor('#FFFFFF')
    .setRanges([dataRange])
    .build();

  const regras = sheet.getConditionalFormatRules().filter(function(r) {
    const style = r.getBooleanCondition();
    return !(style && String(style.getBackground()).toLowerCase() === '#ff6b6b');
  });
  regras.unshift(novaRegra);
  sheet.setConditionalFormatRules(regras);
}

// --------------- HELPER: verifica duplicata via código ------

function _isDuplicata(sheet, row) {
  const vals = sheet.getRange(row, 1, 1, HEADERS.length).getValues()[0];
  const resp = vals[8]; // col I — Responsável
  const colD = vals[3]; // col D — EXTRA
  const colB = vals[1]; // col B — Novo Campaign Local
  const colH = vals[7]; // col H — CN CODE

  if (resp !== RESPONSAVEL_ALVO || colD === '' || colD === null) return false;

  const lastRow = sheet.getLastRow();
  if (lastRow < PRIMEIRA_LINHA_DADOS) return false;

  const dados = sheet.getRange(
    PRIMEIRA_LINHA_DADOS, 1,
    lastRow - PRIMEIRA_LINHA_DADOS + 1,
    HEADERS.length
  ).getValues();

  let count = 0;
  dados.forEach(function(r, i) {
    if ((i + PRIMEIRA_LINHA_DADOS) === row) return;
    if (r[1] === colB && r[7] === colH && r[3] === colD) count++;
  });

  return count > 0;
}

// --------------- SETUP COMPLETO DA ABA ----------------------

let _setupEmAndamento = false;

function _setupAba(sheet) {
  if (_setupEmAndamento) return;
  _setupEmAndamento = true;
  try {
    const ss   = SpreadsheetApp.getActiveSpreadsheet();
    const refs = _getRefSheets(ss);
    if (!refs) return;

    _reverterCabecalho(sheet);

    const ultima = _ultimaLinhaDrops(sheet);
    sheet.getRange('A' + PRIMEIRA_LINHA_DADOS + ':A' + ultima).setNumberFormat('@STRING@');

    _aplicarDrops(sheet, refs.brandSheet, refs.campSheet);
    _preencherHNaAba(sheet, refs.campSheet);
    _ocultarColunaC(sheet);
    _aplicarCondicionalDuplicata(sheet);
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, HEADERS.length);
    _salvarSnapshotAbas();
  } finally {
    _setupEmAndamento = false;
  }
}

// --------------- CRIAR ABA DO ANO ---------------------------

function _criarAbaAno(ss, nomeNovo) {
  if (ss.getSheetByName(nomeNovo)) return;

  const anoAnt  = (parseInt(nomeNovo, 10) - 1).toString();
  const baseAba = ss.getSheetByName(anoAnt);
  let novaAba;

  if (baseAba) {
    novaAba = baseAba.copyTo(ss);
    novaAba.setName(nomeNovo);
    ss.setActiveSheet(novaAba);
    ss.moveActiveSheet(baseAba.getIndex() + 1);

    const lastRow = novaAba.getLastRow();
    if (lastRow > 1) {
      novaAba.getRange(2, 1, lastRow - 1, novaAba.getLastColumn()).clearContent();
    }
    _reverterCabecalho(novaAba);
    _ocultarColunaC(novaAba);
    const ultima = _ultimaLinhaDrops(novaAba);
    novaAba.getRange('A' + PRIMEIRA_LINHA_DADOS + ':A' + ultima).setNumberFormat('@STRING@');
    _corrigirDrops(novaAba);
    _aplicarCondicionalDuplicata(novaAba);
  } else {
    novaAba = ss.insertSheet(nomeNovo);
    _reverterCabecalho(novaAba);
    novaAba.setFrozenRows(1);
    const ultima = _ultimaLinhaDrops(novaAba);
    novaAba.getRange('A' + PRIMEIRA_LINHA_DADOS + ':A' + ultima).setNumberFormat('@STRING@');
    const refs = _getRefSheets(ss);
    if (refs) _aplicarDrops(novaAba, refs.brandSheet, refs.campSheet);
    _ocultarColunaC(novaAba);
    _aplicarCondicionalDuplicata(novaAba);
    novaAba.autoResizeColumns(1, HEADERS.length);
  }

  _salvarSnapshotAbas();
  console.log('[SISTEMA_ABAS] Aba ' + nomeNovo + ' criada automaticamente.');
}

// --------------- TRIGGER MENSAL: aba nova em janeiro + trava --

function criarAbaAnoAutomatico() {
  _comLock(function() {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (new Date().getMonth() === 0) _criarAbaAno(ss, _anoCorrente());
    _travarAnosAnteriores(ss);
  }, true);
}

// --------------- AUTO-DATA ----------------------------------

function _preencherDataNaAba(sheet) {
  const data    = _dataHoje();
  const lastRow = sheet.getLastRow();
  if (lastRow < PRIMEIRA_LINHA_DADOS) return;

  const numLinhas = lastRow - PRIMEIRA_LINHA_DADOS + 1;
  const valores   = sheet.getRange(PRIMEIRA_LINHA_DADOS, 1, numLinhas, 11).getValues();
  const linhasParaAtualizar = [];

  for (let i = 0; i < valores.length; i++) {
    const linha  = valores[i];
    const aVazio = (linha[0] === '' || linha[0] === null || linha[0] === 0);
    if (!aVazio) continue;
    for (let j = 1; j <= 10; j++) {
      if (linha[j].toString().trim() !== '') { linhasParaAtualizar.push(i); break; }
    }
  }

  if (linhasParaAtualizar.length === 0) return;

  let grupo = [linhasParaAtualizar[0]];
  const _flush = function(g) {
    const startRow = g[0] + PRIMEIRA_LINHA_DADOS;
    const range    = sheet.getRange(startRow, 1, g.length, 1);
    range.setNumberFormat('@STRING@');
    range.setValues(g.map(function() { return [data]; }));
  };
  for (let k = 1; k < linhasParaAtualizar.length; k++) {
    if (linhasParaAtualizar[k] === linhasParaAtualizar[k - 1] + 1) {
      grupo.push(linhasParaAtualizar[k]);
    } else {
      _flush(grupo);
      grupo = [linhasParaAtualizar[k]];
    }
  }
  _flush(grupo);
}

// --------------- ANO ENCERRADO ------------------------------

function _anoCorrente() {
  return String(new Date().getFullYear());
}

function _anoEncerrado(nome) {
  return /^\d{4}$/.test(nome) && nome < _anoCorrente();
}

// Protege as abas de anos anteriores (quem criou o gatilho, o dono e a lista abaixo editam)
function _travarAnosAnteriores(ss) {
  ss.getSheets().forEach(function(sheet) {
    if (!_anoEncerrado(sheet.getName())) return;
    const ja = sheet.getProtections(SpreadsheetApp.ProtectionType.SHEET)
      .filter(function(p) { return p.getDescription() === 'Ano encerrado'; })[0];
    if (ja) {
      ja.addEditors(EDITORES_ANO_ENCERRADO);
      return;
    }
    const protecao = sheet.protect().setDescription('Ano encerrado');
    protecao.addEditor(Session.getEffectiveUser());
    protecao.removeEditors(protecao.getEditors());
    if (protecao.canDomainEdit()) protecao.setDomainEdit(false);
    protecao.addEditors(EDITORES_ANO_ENCERRADO);
  });
}

// Brand|CampaignLocal|Extra → linhas em que aparece
function _mapaExistentes(sheet) {
  const mapa = {};
  if (!sheet) return mapa;
  const qtd = sheet.getLastRow() - PRIMEIRA_LINHA_DADOS + 1;
  if (qtd < 1) return mapa;
  sheet.getRange(PRIMEIRA_LINHA_DADOS, 1, qtd, 6).getDisplayValues().forEach(function(r, i) {
    const cl = r[1].trim(), extra = r[3].trim(), brand = r[5].trim();
    if (!brand || !cl) return;
    const chave = [brand, cl, extra].join('|').toLowerCase();
    (mapa[chave] = mapa[chave] || []).push(i + PRIMEIRA_LINHA_DADOS);
  });
  return mapa;
}

// --------------- MENU: abre diálogo de nova linha -----------

function novaLinhaNoTopo() {
  // Nota: o lock real está em processarNovasLinhas (chamado pelo dialog).
  // novaLinhaNoTopo apenas abre o dialog — não escreve nada aqui.
  const html = HtmlService.createHtmlOutputFromFile('DialogNovaLinha')
    .setWidth(680)
    .setHeight(540);
  SpreadsheetApp.getUi().showModalDialog(html, 'Nova linha no topo');
}

// --------------- SERVER: dados para os dropdowns ------------

function getDropdownData() {
  const ss        = SpreadsheetApp.getActiveSpreadsheet();
  const refs      = _getRefSheets(ss);
  if (!refs) return { brands: [], camps: [], resps: [], agencias: [], abaAtiva: '' };

  const { brandSheet, campSheet } = refs;

  function _col(sheet, col) {
    const last = Math.max(sheet.getLastRow() - 1, 0);
    if (last === 0) return [];
    return sheet.getRange(2, col, last, 1).getValues()
      .map(function(r) { return r[0] ? r[0].toString().trim() : ''; })
      .filter(function(v) { return v !== ''; });
  }

  // Mapeamento fixo e-mail → nome do responsável
  const EMAIL_RESP_MAP = {
    'joao.braga@stormx.com.br':     'João',
    'felipe.lima@stormx.com.br':    'Felipe',
    'marcos.santos@stormx.com.br':  'Marcão',
    'carolina.dobner@stormx.com.br':'Carolina'
  };
  let currentResp = '';
  try {
    const email = (
      Session.getActiveUser().getEmail() ||
      Session.getEffectiveUser().getEmail() || ''
    ).toLowerCase().trim();
    currentResp = EMAIL_RESP_MAP[email] || '';
  } catch(e) { /* sem permissão de email: silencioso */ }

  // destino é sempre o ano corrente, esteja a pessoa na aba que estiver
  const abaDestino = _anoCorrente();
  if (!ss.getSheetByName(abaDestino)) {
    _comLock(function() { _criarAbaAno(ss, abaDestino); }, true);
  }

  // Brand|CampaignLocal|Extra → onde já existe
  const existentes = _mapaExistentes(ss.getSheetByName(abaDestino));
  const anteriores = {};
  ss.getSheets()
    .map(function(s) { return s.getName(); })
    .filter(function(n) { return _isAbaAtiva(n) && _anoEncerrado(n); })
    .sort()
    .forEach(function(n) {
      const mapa = _mapaExistentes(ss.getSheetByName(n));
      Object.keys(mapa).forEach(function(k) {
        anteriores[k] = n + ', linha ' + mapa[k][0]; // fica o ano mais novo
      });
    });

  return {
    brands:      _col(brandSheet, 1),
    camps:       _col(campSheet,  1),
    resps:       _col(brandSheet, 3),
    agencias:    _col(brandSheet, 5),
    currentResp: currentResp,
    abaAtiva:    abaDestino,
    existentes:  existentes,
    anteriores:  anteriores
  };
}

// --------------- SERVER: insere linhas (menu) ---------------

function processarNovasLinhas(dados) {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(_anoCorrente());
  if (!sheet) return { ok: false, msg: 'Aba do ano não encontrada. Feche e abra a janela.' };

  const resNL = _comLock(function() {
    const qtd    = Math.min(Math.max(parseInt(dados.qty, 10) || 1, 1), 20);
    sheet.insertRows(PRIMEIRA_LINHA_DADOS, qtd);

    const refs   = _getRefSheets(ss);
    const mapa   = refs ? _buildCampMap(refs.campSheet) : {};
    const cnCode = dados.colG ? _lookupCnCode(mapa, dados.colG) : '';
    const hoje   = _dataHoje();

    // dExtras: array com um valor de D por linha
    const dExtras = Array.isArray(dados.dExtras) ? dados.dExtras : [];

    // Batch write: monta matriz A–K para inserção de uma vez
    const batch = [];
    for (let i = 0; i < qtd; i++) {
      batch.push([
        hoje,                             // A — data
        dados.colB    || '',              // B — Novo Campaign Local
        dados.colC    || '',              // C — DE/PARA Campaign Local (opcional)
        dExtras[i]    || '',              // D — EXTRA (por linha)
        dados.colE    || '',              // E — DE/PARA EXTRA
        dados.colF    || '',              // F — Brand Name
        dados.colG    || '',              // G — Campaign Name
        cnCode,                           // H — CN CODE (lookup de G)
        dados.colI    || '',              // I — Responsável
        dados.colJ    || '',              // J — Agência
        dados.colK    || ''               // K — Obs
      ]);
    }

    const range = sheet.getRange(PRIMEIRA_LINHA_DADOS, 1, qtd, 11);
    range.setValues(batch);
    // Garante col A como texto (formato dd/mm)
    sheet.getRange(PRIMEIRA_LINHA_DADOS, 1, qtd, 1).setNumberFormat('@STRING@');

    _corrigirDrops(sheet);
    ss.setActiveSheet(sheet);
    return { ok: true, msg: qtd + (qtd === 1 ? ' linha inserida' : ' linhas inseridas') + ' em ' + sheet.getName() + '!' };
  });
  return resNL || { ok: false, msg: '⏳ Planilha em uso. Nada foi inserido, tente novamente.' };
}

// --------------- SERVER: insere linhas do ADP ---------------
// payload: { linhas:[{colB,colD,colF,colG},...], colC, colE, colI, colJ, colK, aba }
// Extra "na" ou vazio já vem sanitizado como '' pelo dialog.

function processarLinhasADP(payload) {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  const nomeAba = payload.aba || _anoCorrente();
  if (_anoEncerrado(nomeAba)) return { ok: false, msg: 'O ano ' + nomeAba + ' foi encerrado. Feche e abra a janela.' };
  const sheet = ss.getSheetByName(nomeAba);
  if (!sheet || !_isAbaAtiva(nomeAba)) return { ok: false, msg: 'Aba inválida.' };

  const linhas = Array.isArray(payload.linhas) ? payload.linhas : [];
  if (!linhas.length) return { ok: false, msg: 'Nenhuma linha selecionada.' };

  const resADP = _comLock(function() {
    const qtd  = linhas.length;
    sheet.insertRows(PRIMEIRA_LINHA_DADOS, qtd);

    const refs = _getRefSheets(ss);
    const mapa = refs ? _buildCampMap(refs.campSheet) : {};
    const hoje = _dataHoje();

    const batch = linhas.map(function(l) {
      const cnCode = l.colG ? _lookupCnCode(mapa, l.colG) : '';
      return [
        hoje,                   // A — data
        l.colB    || '',        // B — Campaign Local
        payload.colC || '',     // C — DE/PARA (compartilhado)
        l.colD    || '',        // D — Extra (por linha; "na" já veio como "")
        payload.colE || '',     // E — DE/PARA EXTRA (compartilhado)
        l.colF    || '',        // F — Brand
        l.colG    || '',        // G — Campaign Global
        cnCode,                 // H — CN CODE
        payload.colI || '',     // I — Responsável (compartilhado)
        payload.colJ || '',     // J — Agência (compartilhado)
        payload.colK || ''      // K — Obs (compartilhado)
      ];
    });

    sheet.getRange(PRIMEIRA_LINHA_DADOS, 1, qtd, 11).setValues(batch);
    sheet.getRange(PRIMEIRA_LINHA_DADOS, 1, qtd, 1).setNumberFormat('@STRING@');
    _corrigirDrops(sheet);
    return { ok: true, msg: qtd + (qtd === 1 ? ' linha inserida' : ' linhas inseridas') + ' do ADP!' };
  });
  return resADP || { ok: false, msg: '⏳ Planilha em uso. Nada foi inserido, tente novamente.' };
}

// --------------- SERVER: desfaz última importação ADP -------
// payload: { qtd: N, aba: 'nomeAba', linhas: [{colB,colD,colF},...] }
// Remove as primeiras N linhas de dados (topo da aba) só se ainda forem
// as que processarLinhasADP inseriu (compara B, D e F).

function desfazADP(payload) {
  const ss      = SpreadsheetApp.getActiveSpreadsheet();
  const nomeAba = payload.aba || _anoCorrente();
  if (_anoEncerrado(nomeAba)) return { ok: false, msg: 'O ano ' + nomeAba + ' foi encerrado.' };
  const sheet   = ss.getSheetByName(nomeAba);
  if (!sheet || !_isAbaAtiva(nomeAba)) return { ok: false, msg: 'Aba inválida.' };

  const qtd = parseInt(payload.qtd, 10) || 0;
  if (qtd <= 0) return { ok: false, msg: 'Nada a desfazer.' };

  const lastRow = sheet.getLastRow();
  if (lastRow < PRIMEIRA_LINHA_DADOS) return { ok: false, msg: 'Aba sem dados.' };

  const disponivel = lastRow - PRIMEIRA_LINHA_DADOS + 1;
  const remover    = Math.min(qtd, disponivel);

  const okDesfaz = _comLock(function() {
    // se outra pessoa inseriu no topo depois, não apaga nada
    const esperadas = Array.isArray(payload.linhas) ? payload.linhas : [];
    const topo = sheet.getRange(PRIMEIRA_LINHA_DADOS, 1, remover, 6).getDisplayValues();
    const igual = esperadas.length === remover && topo.every(function(r, i) {
      const l = esperadas[i];
      return [[r[1], l.colB], [r[3], l.colD], [r[5], l.colF]].every(function(p) {
        return String(p[0]).trim() === String(p[1] || '').trim();
      });
    });
    if (!igual) return 'mudou';
    sheet.deleteRows(PRIMEIRA_LINHA_DADOS, remover);
    _corrigirDrops(sheet);
    return true;
  });
  if (!okDesfaz) return { ok: false, msg: '⏳ Planilha em uso. Nada foi removido, tente novamente.' };
  if (okDesfaz === 'mudou') return { ok: false, msg: 'O topo da aba mudou. Apague as linhas manualmente.' };

  return { ok: true, msg: remover + ' linha(s) removida(s). Importação desfeita.' };
}

// --------------- TRIGGER onEdit -----------------------------

function onEdit(e) {
  if (!e || !e.range) return;

  const range = e.range;
  const sheet = range.getSheet();
  const nome  = sheet.getName();
  if (!_isAbaAtiva(nome)) return;

  const col     = range.getColumn();
  const row     = range.getRow();
  const numRows = range.getNumRows();
  const numCols = range.getNumColumns();

  if (!_jaConfigurada(sheet)) { _comLock(function(){ _setupAba(sheet); }, true); return; }
  if (row === 1)              { _comLock(function(){ _reverterCabecalho(sheet); }, true); return; }
  if (col === 1)              { _comLock(function(){ sheet.getRange(row, 1, numRows, 1).clearContent(); }, true); if (numCols === 1) return; }

  _comLock(function() {
    const ss   = SpreadsheetApp.getActiveSpreadsheet();
    const refs = _getRefSheets(ss);

    // Col G → atualiza H
    const colFim = col + numCols - 1;
    if (col <= 7 && colFim >= 7 && refs) {
      const mapa          = _buildCampMap(refs.campSheet);
      const primeiraLinha = Math.max(row, PRIMEIRA_LINHA_DADOS);
      const ultimaLinha   = row + numRows - 1;
      const nLinG         = ultimaLinha - primeiraLinha + 1;
      if (nLinG > 0) {
        const colGvals = sheet.getRange(primeiraLinha, 7, nLinG, 1).getValues();
        const novosH   = colGvals.map(function(r) {
          const g = r[0];
          return [(g !== '' && g !== null) ? _lookupCnCode(mapa, g) : ''];
        });
        sheet.getRange(primeiraLinha, 8, nLinG, 1).setValues(novosH); // 1 escrita
      }
    }

    // Drops
    const dropCols = { 6: true, 7: true, 9: true, 10: true };
    if (dropCols[col] && !range.getDataValidation()) { _corrigirDrops(sheet); }

    // Auto-data (em lote: 1 leitura + 1 escrita)
    if (row >= PRIMEIRA_LINHA_DADOS) {
      const primeiraA = Math.max(row, PRIMEIRA_LINHA_DADOS);
      const ultimaA   = row + numRows - 1;
      const nLinA     = ultimaA - primeiraA + 1;
      if (nLinA > 0) {
        const bloco = sheet.getRange(primeiraA, 1, nLinA, 11).getValues();
        const hoje  = _dataHoje();
        const colA  = sheet.getRange(primeiraA, 1, nLinA, 1);
        colA.setNumberFormat('@STRING@');
        const saidaA = bloco.map(function(linha) {
          let vazia = true;
          for (let j = 1; j <= 10; j++) {
            const v = linha[j];
            if (!(v === '' || v === null || v === 0)) { vazia = false; break; }
          }
          if (vazia) return [''];                                   // limpa A
          if (linha[0].toString().trim() === '') return [hoje];     // preenche data
          return [linha[0]];                                        // mantém
        });
        colA.setValues(saidaA);
      }
    }
  }, true);

  // Alerta duplicata FORA do lock (apenas leitura + UI)
  if (col === 4 && row >= PRIMEIRA_LINHA_DADOS) {
    for (let r = row; r < row + numRows; r++) {
      if (_isDuplicata(sheet, r)) {
        try {
          SpreadsheetApp.getUi().alert(
            '⚠️ Linha duplicada\n\n' +
            'A combinação de Campaign Local (B), CN CODE (H) e EXTRA (D) já existe.\n' +
            'A linha foi destacada em vermelho.'
          );
        } catch(e2) {}
        break;
      }
    }
  }
}