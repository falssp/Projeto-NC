// ============================================================
// DICIONARIO_INFLUENCER.gs — Dicionário de Influenciadores
// v1 — colunas B–F calculadas por código (linha 3 liberada)
//      A → B, C   |   H → D, E, F
//      aba do ano automática | bloqueio de ano futuro
//      formatação aplicada por código
// v2 — duplicatas e cores por rede pintadas por código
// v3 — filtro fixo na linha 2
// v4 — janela Incluir Influenciador (DialogInfluencer.html)
// v5 — colar em lote aceita só o link
// v6 — nome e seguidores buscados pelo link, editáveis na janela
// v7 — handle já cadastrado bloqueia até confirmar
// v8 — prévia com as colunas A–H
// v9 — grava o link limpo do perfil; post/vídeo sem perfil é recusado
// v10 — cores das demais redes (guia Influencer_Dicionario); Facebook /pg/
// v11 — ano encerrado só para consulta; janela sempre no ano corrente;
//       cadastro de rede nova pelo menu
// v12 — janela mostra se o perfil já foi cadastrado em ano anterior
// v13 — nome reaproveitado de todas as abas de ano
// v14 — janela mantém os links não inseridos e avisa o limite de 30
// v15 — anos encerrados são protegidos já na primeira execução, não só em janeiro
// ============================================================

const PRIMEIRO_ANO   = 2026;   // 2025 e 2024 têm outro layout: não são tocadas
const LINHA_CAB      = 2;
const PRIMEIRA_LINHA = 3;
const NUM_COLS       = 8;
const LARGURAS       = [216, 228, 133, 247, 164, 143, 140, 575];

const HEADERS = [
  'Nome Do Influenciador ÚNICO ',
  'Nome_Do_Influenciador_ÚNICO ',
  'SharePoint Name',
  'Rede_Social_Instagram,_TikTok,_Etc',
  'Perfil_Na_Rede_Social',
  'Influencer Handle',
  'Qde de seguidores',
  'Link'
];

// [rede, domínio que identifica, regex que extrai o perfil]
const REDES = [
  ['BeReal',    /bereal\.com/i,          /bereal\.com\/([^\/?&#]+)/i],
  ['Bluesky',   /bsky\.app/i,            /bsky\.app\/(?:profile\/)?([^\/?&#]+)/i],
  ['Discord',   /discord\.(gg|com)/i,    /discord\.(?:gg|com)\/(?:invite\/)?([^\/?&#]+)/i],
  ['Facebook',  /facebook\.com/i,        /facebook\.com\/(?:pg\/)?([^\/?&#]+)/i],
  ['Instagram', /instagram\.com/i,       /instagram\.com\/@?([^\/?&#]+)/i],
  ['Kick',      /kick\.com/i,            /kick\.com\/([^\/?&#]+)/i],
  ['Kwai',      /kwai\.com/i,            /kwai\.com\/@?([^\/?&#]+)/i],
  ['LinkedIn',  /linkedin\.com/i,        /linkedin\.com\/(?:in\/|company\/)?([^\/?&#]+)/i],
  ['Pinterest', /pinterest\.com/i,       /pinterest\.com\/([^\/?&#]+)/i],
  ['Reddit',    /reddit\.com/i,          /reddit\.com\/(?:u(?:ser)?|r)\/([^\/?&#]+)/i],
  ['Rumble',    /rumble\.com/i,          /rumble\.com\/c\/([^\/?&#]+)/i],
  ['Snapchat',  /snapchat\.com/i,        /snapchat\.com\/(?:add\/)?([^\/?&#]+)/i],
  ['Spotify',   /open\.spotify\.com/i,   /open\.spotify\.com\/(?:show|artist)\/([^\/?&#]+)/i],
  ['Substack',  /substack\.com/i,        /(?:\/\/)?(?:www\.)?([^.\/]+)\.substack\.com/i],
  ['Telegram',  /(\/\/|^)t\.me\//i,      /t\.me\/([^\/?&#]+)/i],
  ['Threads',   /threads\.(net|com)/i,   /threads\.(?:net|com)\/@?([^\/?&#]+)/i],
  ['TikTok',    /tiktok\.com/i,          /tiktok\.com\/([^\/?&@#]+)/i],
  ['Triller',   /triller\.co/i,          /triller\.co\/@?([^\/?&#]+)/i],
  ['Twitch',    /twitch\.tv/i,           /twitch\.tv\/([^\/?&#]+)/i],
  ['Twitter',   /twitter\.com/i,         /twitter\.com\/([^\/?&#]+)/i],
  ['X',         /(\/\/|\.|^)x\.com/i,    /x\.com\/([^\/?&#]+)/i],
  ['YouTube',   /youtube\.com|youtu\.be/i, /youtube\.com\/(?:c\/|channel\/|user\/|@)?@?([^\/?&#]+)/i]
];

// Cor de fundo e do texto da coluna D, por rede
const CORES_REDE = [
  [['TikTok'],            '#000000', '#ffffff'],
  [['Instagram'],         '#f4cccc', '#ff0000'],
  [['Facebook'],          '#0000ff', '#ffffff'],
  [['Twitter', 'X'],      '#00ffff', '#ffffff'],
  [['Pinterest'],         '#ff0000', '#ffffff'],
  [['Twitch'],            '#9900ff', '#ffffff'],
  [['YouTube'],           '#ff0000', '#ffffff'],
  [['Kwai'],              '#ff9900', '#ffffff'],
  [['LinkedIn'],          '#1c4587', '#ffffff'],
  [['Snapchat'],          '#ffff00', '#000000'],
  [['BeReal'], '#1c1c1c', '#ffffff'],
  [['Bluesky'], '#0085ff', '#ffffff'],
  [['Discord'], '#5865f2', '#ffffff'],
  [['Kick'], '#53fc18', '#000000'],
  [['Reddit'], '#ff4500', '#ffffff'],
  [['Rumble'], '#85c742', '#000000'],
  [['Spotify'], '#1db954', '#ffffff'],
  [['Substack'], '#ff6719', '#ffffff'],
  [['Telegram'], '#26a5e4', '#ffffff'],
  [['Threads'], '#101010', '#ffffff'],
  [['Triller'], '#ff0050', '#ffffff']
];

// quem continua podendo editar as abas de anos encerrados
const EDITORES_ANO_ENCERRADO = []; // e-mails, ex.: 'nome@empresa.com'

const COR_DUPLICATA = '#b7e1cd';

// --------------- CÁLCULOS (substituem as fórmulas) ----------

// A → [B, C]
function _calcNome(valorA) {
  const texto = String(valorA || '').replace(/ +/g, ' ').replace(/^ | $/g, '');
  if (!texto) return ['', ''];
  const proprio = texto.toLowerCase().replace(/(^|[^\p{L}])(\p{L})/gu,
    function(m, antes, letra) { return antes + letra.toUpperCase(); });
  const b = proprio.replace(/ /g, '_').replace(/[._]+/g, '_').replace(/_$/, '');
  return [b, b.replace(/_/g, '').toLowerCase()];
}

// H → [D, E, F]
function _calcLink(valorH) {
  const link = String(valorH || '').trim();
  if (!link) return ['', '', ''];

  const rede = _redes().filter(function(r) { return r[1].test(link); })[0];
  if (!rede) return ['Verificar cadastro da mídia', '', ''];

  let perfil = '';
  if (rede[0] === 'YouTube' && /youtube\.com\/(watch|shorts|embed|playlist|results)/i.test(link)) {
    perfil = '⚠️ link de vídeo — informe o canal';
  } else if (rede[0] === 'Instagram' && /instagram\.com\/(p|reel|reels|tv|explore|share)([\/?#]|$)/i.test(link)) {
    perfil = '⚠️ link de post — informe o perfil';
  } else if (rede[0] === 'TikTok' && /(\/\/(vm|vt)\.tiktok\.com|tiktok\.com\/(t|video|tag|music)\/)/i.test(link)) {
    perfil = '⚠️ link de vídeo — informe o perfil';
  } else {
    const stories = rede[0] === 'Instagram' ? link.match(/instagram\.com\/stories\/([^\/?&#]+)/i) : null;
    const arroba = rede[0] === 'TikTok' ? link.match(/@([^\/?&#]+)/) : null;
    const m = stories || arroba || link.match(rede[2]);
    perfil = m ? m[1] : '';
  }
  const handle = perfil.indexOf('⚠️') === 0 ? '' : perfil.replace(/[^A-Za-z0-9]/g, '');
  return [rede[0], perfil, handle];
}

// Link do perfil, sem vídeo nem parâmetros (usado só nos cadastros pela janela)
function _linkPerfil(rede, perfil, link) {
  if (rede === 'TikTok') return 'https://www.tiktok.com/@' + perfil + '/';
  if (rede === 'Instagram') return 'https://www.instagram.com/' + perfil + '/';
  if (rede === 'YouTube') {
    const antigo = link.match(/youtube\.com\/(channel|c|user)\/([^\/?&#]+)/i);
    return 'https://www.youtube.com/' + (antigo ? antigo[1] + '/' + antigo[2] : '@' + perfil) + '/';
  }
  if (/profile\.php\?/i.test(link)) return link; // o perfil está no parâmetro
  if (rede === 'Facebook') return 'https://www.facebook.com/' + perfil + '/';
  return link.replace(/[?#].*$/, '');
}

// --------------- REDES CADASTRADAS PELO MENU ----------------

let _extrasCache = null;

function _extras() {
  if (_extrasCache) return _extrasCache;
  try {
    _extrasCache = JSON.parse(PropertiesService.getDocumentProperties().getProperty('REDES_EXTRAS') || '[]');
  } catch (e) {
    return [];
  }
  return _extrasCache;
}

function _redes() {
  return REDES.concat(_extras().map(function(x) {
    const d = x.d.replace(/\./g, '\\.');
    return [x.n, new RegExp('(//|\\.)' + d, 'i'), new RegExp(d + '/@?([^\\/?&#]+)', 'i')];
  }));
}

function _cores() {
  return CORES_REDE.concat(_extras().map(function(x) { return [[x.n], x.cor, '#ffffff']; }));
}

// "https://www.vimeo.com/fulano" → { d: 'vimeo.com', n: 'Vimeo', perfil: 'fulano' }
function _lerRedeNova(link) {
  const m = String(link || '').trim()
    .match(/^(?:https?:\/\/)?(?:www\.)?([a-z0-9-]+(?:\.[a-z0-9-]+)+)\/@?([^\/?&#]+)/i);
  if (!m) return null;
  const d = m[1].toLowerCase();
  const nome = d.split('.')[0];
  return { d: d, n: nome.charAt(0).toUpperCase() + nome.slice(1), perfil: m[2] };
}

function cadastrarRede() {
  const ui = SpreadsheetApp.getUi();
  const resp = ui.prompt('Cadastrar rede nova',
    'Cole o link de um perfil da rede (ex.: https://www.vimeo.com/fulano)', ui.ButtonSet.OK_CANCEL);
  if (resp.getSelectedButton() !== ui.Button.OK) return;

  const link = resp.getResponseText().trim();
  const nova = _lerRedeNova(link);
  if (!nova) return ui.alert('Link não reconhecido. Use o link de um perfil, com o nome depois da barra.');
  const completo = /^https?:/i.test(link) ? link : 'https://' + link;
  const jaExiste = _redes().filter(function(r) {
    return r[1].test(completo) || r[0].toLowerCase() === nova.n.toLowerCase();
  })[0];
  if (jaExiste) return ui.alert('A rede ' + jaExiste[0] + ' já está cadastrada.');

  const ok = ui.alert('Confirmar rede',
    'Rede: ' + nova.n + '\nSite: ' + nova.d + '\nPerfil lido do link: ' + nova.perfil, ui.ButtonSet.YES_NO);
  if (ok !== ui.Button.YES) return;

  const lista = _extras().concat([{ n: nova.n, d: nova.d, cor: '#5b6af0' }]);
  PropertiesService.getDocumentProperties().setProperty('REDES_EXTRAS', JSON.stringify(lista));
  _extrasCache = lista;
  ui.alert(nova.n + ' cadastrada. Já pode usar os links em Incluir Influenciador.');
}

// --------------- ANO ENCERRADO ------------------------------

function _anoCorrente() {
  return String(new Date().getFullYear());
}

function _anoEncerrado(nome) {
  return /^\d{4}$/.test(nome) && nome < _anoCorrente();
}

// Protege as abas de anos anteriores (dono da planilha continua podendo editar)
function _travarAnosAnteriores(ss) {
  ss.getSheets().forEach(function(sheet) {
    if (!_anoEncerrado(sheet.getName())) return;
    const ja = sheet.getProtections(SpreadsheetApp.ProtectionType.SHEET)
      .filter(function(p) { return p.getDescription() === 'Ano encerrado'; })[0];
    if (ja) {
      if (EDITORES_ANO_ENCERRADO.length) ja.addEditors(EDITORES_ANO_ENCERRADO);
      return;
    }
    const protecao = sheet.protect().setDescription('Ano encerrado');
    protecao.addEditor(Session.getEffectiveUser());
    protecao.removeEditors(protecao.getEditors());
    if (protecao.canDomainEdit()) protecao.setDomainEdit(false);
    if (EDITORES_ANO_ENCERRADO.length) protecao.addEditors(EDITORES_ANO_ENCERRADO);
  });
}

// --------------- ESCRITA ------------------------------------

function _comLock(fn) {
  const lock = LockService.getDocumentLock();
  if (!lock.tryLock(20000)) {
    SpreadsheetApp.getActiveSpreadsheet().toast('Planilha em uso. Use AdOps → Recalcular aba.', '⏳', 8);
    return;
  }
  try { return fn(); } finally { lock.releaseLock(); }
}

function _isAbaAtiva(nome) {
  return /^\d{4}$/.test(nome) && parseInt(nome, 10) >= PRIMEIRO_ANO;
}

function _calcularNomes(sheet, linha, qtd) {
  const saida = sheet.getRange(linha, 1, qtd, 1).getValues()
    .map(function(r) { return _calcNome(r[0]); });
  sheet.getRange(linha, 2, qtd, 2).setNumberFormat('@').setValues(saida);
}

function _calcularLinks(sheet, linha, qtd) {
  const saida = sheet.getRange(linha, 8, qtd, 1).getValues()
    .map(function(r) { return _calcLink(r[0]); });
  sheet.getRange(linha, 4, qtd, 3).setNumberFormat('@').setValues(saida);
}

function _recalcularAba(sheet) {
  const qtd = sheet.getLastRow() - PRIMEIRA_LINHA + 1;
  if (qtd < 1) return;
  _calcularNomes(sheet, PRIMEIRA_LINHA, qtd);
  _calcularLinks(sheet, PRIMEIRA_LINHA, qtd);
}

// --------------- FORMATAÇÃO ---------------------------------

function _cabecalho(sheet) {
  sheet.getRange(LINHA_CAB, 1, 1, NUM_COLS)
    .setValues([HEADERS])
    .setBackgrounds([['#b4c6e7', '#00ffff', '#00ffff', '#00ffff', '#00ffff', '#00ffff', '#b4c6e7', '#b4c6e7']])
    .setFontWeight('bold')
    .setFontColor('#000000')
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle');
}

function _formatar(sheet) {
  if (sheet.getMaxColumns() < NUM_COLS) {
    sheet.insertColumnsAfter(sheet.getMaxColumns(), NUM_COLS - sheet.getMaxColumns());
  }
  const n = sheet.getMaxRows() - PRIMEIRA_LINHA + 1;

  sheet.getRange(1, 1, sheet.getMaxRows(), NUM_COLS)
    .setFontFamily('Calibri')
    .setFontSize(10)
    .setBorder(true, true, true, true, true, true, '#000000', SpreadsheetApp.BorderStyle.DOTTED);
  sheet.getRange(1, 1, 1, NUM_COLS).merge().setBackground('#b4c6e7');
  _cabecalho(sheet);

  sheet.getRange(PRIMEIRA_LINHA, 1, n, NUM_COLS)
    .setVerticalAlignment('middle')
    .setHorizontalAlignment('left');
  sheet.getRange(PRIMEIRA_LINHA, 4, n, 1).setHorizontalAlignment('center');
  sheet.getRange(PRIMEIRA_LINHA, 7, n, 1).setHorizontalAlignment('center').setNumberFormat('#,##0');
  sheet.getRange(PRIMEIRA_LINHA, 8, n, 1).setVerticalAlignment('bottom').setFontColor('#0563c1');

  LARGURAS.forEach(function(w, i) { sheet.setColumnWidth(i + 1, w); });
  sheet.setFrozenRows(LINHA_CAB);
  sheet.setHiddenGridlines(true);
  sheet.setConditionalFormatRules([]);
  _garantirFiltro(sheet);
  _pintar(sheet);
}

// Cores por rede (D) e duplicatas (F e H), no lugar da formatação condicional
function _pintar(sheet) {
  const n = sheet.getMaxRows() - PRIMEIRA_LINHA + 1;
  const dados = sheet.getRange(PRIMEIRA_LINHA, 1, n, NUM_COLS).getValues();
  const txt = function(v) { return String(v).toLowerCase(); };

  // chaves iguais às das antigas fórmulas (sem diferenciar maiúsculas)
  const chaveLink   = function(r) { return txt(r[7]).replace(/\//g, '') + '|' + txt(r[3]); };
  const chavePerfil = function(r) { return txt(r[3]) + '|' + txt(r[4]); };

  const links = new Map(), perfis = new Map();
  dados.forEach(function(r) {
    links.set(chaveLink(r), (links.get(chaveLink(r)) || 0) + 1);
    perfis.set(chavePerfil(r), (perfis.get(chavePerfil(r)) || 0) + 1);
  });

  const estilos = dados.map(function(r) {
    return _cores().filter(function(c) { return c[0].indexOf(r[3]) !== -1; })[0];
  });

  sheet.getRange(PRIMEIRA_LINHA, 4, n, 1)
    .setBackgrounds(estilos.map(function(c) { return [c ? c[1] : '#ffffff']; }))
    .setFontColors(estilos.map(function(c) { return [c ? c[2] : '#000000']; }))
    .setFontWeights(estilos.map(function(c) { return [c ? 'bold' : 'normal']; }));

  sheet.getRange(PRIMEIRA_LINHA, 6, n, 1).setBackgrounds(dados.map(function(r) {
    return [r[5] !== '' && links.get(chaveLink(r)) > 1 ? COR_DUPLICATA : '#ffffff'];
  }));
  sheet.getRange(PRIMEIRA_LINHA, 8, n, 1).setBackgrounds(dados.map(function(r) {
    return [r[4] !== '' && perfis.get(chavePerfil(r)) > 1 ? COR_DUPLICATA : '#ffffff'];
  }));
}

// --------------- FILTRO FIXO NA LINHA 2 ---------------------

function _filtroOk(sheet) {
  const f = sheet.getFilter();
  if (!f) return false;
  const r = f.getRange();
  return r.getRow() === LINHA_CAB && r.getColumn() === 1 &&
         r.getNumColumns() === NUM_COLS && r.getLastRow() >= sheet.getLastRow();
}

// Recria o filtro se foi removido ou movido, mantendo o que estava filtrado
function _garantirFiltro(sheet) {
  if (_filtroOk(sheet)) return;
  const criterios = [];
  const antigo = sheet.getFilter();
  if (antigo) {
    const r = antigo.getRange();
    for (let c = r.getColumn(); c <= Math.min(r.getLastColumn(), NUM_COLS); c++) {
      const crit = antigo.getColumnFilterCriteria(c);
      if (crit) criterios.push([c, crit.copy().build()]);
    }
    antigo.remove();
  }
  const novo = sheet.getRange(LINHA_CAB, 1, sheet.getMaxRows() - LINHA_CAB + 1, NUM_COLS).createFilter();
  criterios.forEach(function(x) { novo.setColumnFilterCriteria(x[0], x[1]); });
}

// Remover filtro não dispara onEdit: a checagem roda no próximo clique
function onSelectionChange(e) {
  if (!e || !e.range) return;
  const sheet = e.range.getSheet();
  if (!_isAbaAtiva(sheet.getName()) || _anoEncerrado(sheet.getName()) || _filtroOk(sheet)) return;
  _comLock(function() { _garantirFiltro(sheet); });
}

// --------------- ABAS DE ANO --------------------------------

function _criarAbaAno(ss, nome) {
  if (ss.getSheetByName(nome)) return;
  const base = ss.getSheetByName(String(parseInt(nome, 10) - 1));
  let nova;
  if (base && _isAbaAtiva(base.getName())) {
    nova = base.copyTo(ss).setName(nome);
    ss.setActiveSheet(nova);
    ss.moveActiveSheet(base.getIndex()); // ano novo à esquerda do anterior
    const qtd = nova.getMaxRows() - PRIMEIRA_LINHA + 1;
    nova.getRange(PRIMEIRA_LINHA, 1, qtd, NUM_COLS).clearContent();
    if (nova.getFilter()) nova.getFilter().remove(); // não herda o que estava filtrado
  } else {
    nova = ss.insertSheet(nome);
  }
  _formatar(nova);
  _salvarSnapshot(ss);
}

function _abasAtivas(ss) {
  return ss.getSheets().map(function(s) { return s.getName(); }).filter(_isAbaAtiva);
}

function _salvarSnapshot(ss) {
  PropertiesService.getDocumentProperties()
    .setProperty('SNAPSHOT_ABAS', JSON.stringify(_abasAtivas(ss)));
}

// Remove aba de ano futuro criada manualmente
function _auditarAbas(ss) {
  const raw = PropertiesService.getDocumentProperties().getProperty('SNAPSHOT_ABAS');
  if (raw) {
    const antes = JSON.parse(raw);
    const anoAtual = new Date().getFullYear();
    _abasAtivas(ss).forEach(function(nome) {
      if (antes.indexOf(nome) !== -1 || parseInt(nome, 10) <= anoAtual) return;
      ss.deleteSheet(ss.getSheetByName(nome));
      ss.toast('A aba ' + nome + ' será criada automaticamente em 01/01/' + nome + '.', '⛔ Criação bloqueada', 10);
    });
  }
  _salvarSnapshot(ss);
}

// --------------- GATILHOS -----------------------------------

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('📋 AdOps')
    .addItem('＋ Incluir Influenciador', 'abrirDialogInfluencer')
    .addItem('↻ Recalcular aba', 'recalcularAbaAtual')
    .addItem('⚙ Cadastrar rede nova', 'cadastrarRede')
    .addToUi();

  _comLock(function() {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    _auditarAbas(ss);
    _criarAbaAno(ss, String(new Date().getFullYear()));
    _abasAtivas(ss).forEach(function(nome) {
      if (!_anoEncerrado(nome)) _garantirFiltro(ss.getSheetByName(nome));
    });
  });
}

function onEdit(e) {
  if (!e || !e.range) return;
  const range = e.range;
  const sheet = range.getSheet();
  if (!_isAbaAtiva(sheet.getName())) return;

  const col1 = range.getColumn(), col2 = range.getLastColumn();
  const lin1 = range.getRow(),    lin2 = range.getLastRow();

  _comLock(function() {
    if (lin1 <= LINHA_CAB && lin2 >= LINHA_CAB) _cabecalho(sheet);

    const linha = Math.max(lin1, PRIMEIRA_LINHA);
    const fim   = Math.min(lin2, Math.max(sheet.getLastRow(), lin1));
    const qtd   = fim - linha + 1;
    if (qtd >= 1 && col1 <= 3 && col2 >= 1) _calcularNomes(sheet, linha, qtd); // A, B ou C
    if (qtd >= 1 && ((col1 <= 6 && col2 >= 4) || (col1 <= 8 && col2 >= 8))) _calcularLinks(sheet, linha, qtd); // D, E, F ou H
    if (col2 >= 4) _pintar(sheet);
    _garantirFiltro(sheet);
  });
}

function recalcularAbaAtual() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getActiveSheet();
  if (!_isAbaAtiva(sheet.getName())) {
    ss.toast('Use apenas nas abas de ano a partir de ' + PRIMEIRO_ANO + '.');
    return;
  }
  if (_anoEncerrado(sheet.getName())) {
    ss.toast('Ano encerrado: aba só para consulta.');
    return;
  }
  _comLock(function() {
    _recalcularAba(sheet);
    _formatar(sheet);
    ss.toast('Aba recalculada.', '✅');
  });
}

function criarAbaAnoAutomatico() {
  _comLock(function() {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (new Date().getMonth() === 0) _criarAbaAno(ss, _anoCorrente());
    _travarAnosAnteriores(ss);
  });
}

// --------------- JANELA: INCLUIR INFLUENCIADOR --------------

function abrirDialogInfluencer() {
  const html = HtmlService.createHtmlOutputFromFile('DialogInfluencer')
    .setWidth(1600).setHeight(720);
  SpreadsheetApp.getUi().showModalDialog(html, 'Incluir Influenciador');
}

// sempre o ano corrente, esteja a pessoa na aba que estiver
function getAbaDestino() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ano = _anoCorrente();
  if (!ss.getSheetByName(ano)) _comLock(function() { _criarAbaAno(ss, ano); });
  return ano;
}

// "36.700", "36700", "300k", "1,2 mi" → número | '' se vazio | null se inválido
function _numSeguidores(valor) {
  const t = String(valor || '').toLowerCase().replace(/\s/g, '');
  if (!t) return '';
  const m = t.match(/^(\d+(?:[.,]\d+)?)(k|mil|m|mi)$/);
  if (m) return Math.round(parseFloat(m[1].replace(',', '.')) * (m[2] === 'k' || m[2] === 'mil' ? 1000 : 1000000));
  if (/^\d+$/.test(t) || /^\d{1,3}([.,]\d{3})+$/.test(t)) return Number(t.replace(/[.,]/g, ''));
  return null;
}

// Calcula as colunas e aponta problemas, sem gravar nada
// handle → ['2026, linha 9 (TikTok)', '2025, linha 5 (Instagram)'] — só informação
function _anosAnteriores(ss, ano) {
  const achados = {};
  ss.getSheets()
    .filter(function(s) { return /^\d{4}$/.test(s.getName()) && s.getName() < ano; })
    .sort(function(a, b) { return b.getName().localeCompare(a.getName()); })
    .forEach(function(sheet) {
      const nomeAba = sheet.getName();
      const qtd = sheet.getLastRow() - PRIMEIRA_LINHA + 1;
      if (qtd < 1) return;
      // 2024 e 2025 não têm a coluna Handle: sai do Perfil (coluna E)
      const colHandle = _isAbaAtiva(nomeAba) ? 5 : 4;
      const vistos = {};
      sheet.getRange(PRIMEIRA_LINHA, 1, qtd, 6).getValues().forEach(function(r, i) {
        const handle = String(r[colHandle]).replace(/[^A-Za-z0-9]/g, '').toLowerCase();
        if (!handle || vistos[handle]) return; // uma linha por ano
        vistos[handle] = true;
        (achados[handle] = achados[handle] || [])
          .push(nomeAba + ', linha ' + (i + PRIMEIRA_LINHA) + ' (' + r[3] + ')');
      });
    });
  return achados;
}

function _avaliar(sheet, itens) {
  const antigos = _anosAnteriores(sheet.getParent(), sheet.getName());
  const chave = function(rede, perfil) { return (rede + '|' + perfil).toLowerCase(); };
  // onde cada handle já aparece na aba (só leitura: nada existente é alterado)
  const existentes = {};
  const ultima = sheet.getLastRow();
  if (ultima >= PRIMEIRA_LINHA) {
    sheet.getRange(PRIMEIRA_LINHA, 4, ultima - PRIMEIRA_LINHA + 1, 3).getValues()
      .forEach(function(r, i) {
        const handle = String(r[2]).toLowerCase();
        if (!handle) return;
        (existentes[handle] = existentes[handle] || [])
          .push('linha ' + (i + PRIMEIRA_LINHA) + ' (' + r[0] + ')');
      });
  }

  const noLote = {};
  return itens.slice(0, 100).map(function(item) {
    const limpa = function(v) { return String(v || '').trim().replace(/^[=+]+/, ''); };
    const nome = limpa(item.nome), link = limpa(item.link);
    const bc = _calcNome(nome), def = _calcLink(link);
    const seguidores = _numSeguidores(item.seguidores);
    const k = chave(def[0], def[1]);

    let erro = '';
    if (!nome && !item.semNomeOk) erro = 'Falta o nome';
    else if (!link) erro = 'Falta o link';
    else if (def[0] === 'Verificar cadastro da mídia') erro = 'Rede não reconhecida';
    else if (!def[1] || def[1].indexOf('⚠️') === 0) erro = 'Use o link do perfil ou canal';
    else if (seguidores === null) erro = 'Seguidores inválido';
    else if (noLote[k]) erro = 'Repetido nesta lista';
    if (!erro) noLote[k] = true;

    const onde = existentes[def[2].toLowerCase()];
    const aviso = !erro && onde
      ? 'Já existe: ' + onde.slice(0, 3).join(', ') + (onde.length > 3 ? '…' : '')
      : '';

    const gravar = def[2] ? _linkPerfil(def[0], def[1], link) : link;

    return {
      erro: erro,
      aviso: aviso,
      anterior: !erro && antigos[def[2].toLowerCase()]
        ? 'Já cadastrada em ' + antigos[def[2].toLowerCase()].join(' · ')
        : '',
      original: String(item.original || item.link || '').trim(),
      linha: [nome, bc[0], bc[1], def[0], def[1], def[2], seguidores === null ? '' : seguidores, gravar]
    };
  });
}

// --------------- BUSCA DE DADOS PELO LINK -------------------
// TikTok: oEmbed oficial (só nome)          — sem chave
// YouTube: serviço "YouTube Data API v3"    — nome e inscritos
// Instagram: Business Discovery (opcional)  — nome e seguidores, só conta
//   profissional; exige IG_USER_ID e IG_TOKEN nas Propriedades do script

// Nome já cadastrado para o mesmo handle em qualquer aba de ano
function _nomesCadastrados(ss) {
  const nomes = {};
  _abasAtivas(ss).forEach(function(aba) {
    const sheet = ss.getSheetByName(aba);
    const qtd = sheet.getLastRow() - PRIMEIRA_LINHA + 1;
    if (qtd < 1) return;
    sheet.getRange(PRIMEIRA_LINHA, 1, qtd, 6).getValues().forEach(function(r) {
      if (!r[0] || !r[5]) return;
      const handle = String(r[5]).toLowerCase(), nome = String(r[0]).trim();
      if (!nomes[handle] || nome.length > nomes[handle].length) nomes[handle] = nome;
    });
  });
  // 2024 e 2025: o nome sai do Nome_Único (C) e só vale se não houver um mais novo
  ss.getSheets()
    .filter(function(s) { return /^\d{4}$/.test(s.getName()) && !_isAbaAtiva(s.getName()); })
    .sort(function(a, b) { return b.getName().localeCompare(a.getName()); })
    .forEach(function(sheet) {
      const qtd = sheet.getLastRow() - PRIMEIRA_LINHA + 1;
      if (qtd < 1) return;
      sheet.getRange(PRIMEIRA_LINHA, 1, qtd, 5).getValues().forEach(function(r) {
        const handle = String(r[4]).replace(/[^A-Za-z0-9]/g, '').toLowerCase();
        const nome = String(r[2]).replace(/_+/g, ' ').trim();
        if (handle && nome && nome.charAt(0) !== '#' && !nomes[handle]) nomes[handle] = nome;
      });
    });
  return nomes;
}

function _limparNome(nome) {
  return String(nome || '').split(/[|•(]/)[0]
    .replace(/[^\p{L}\p{M}\p{N} .'\-]/gu, '')
    .replace(/\s+/g, ' ').trim();
}

function _buscarNaRede(rede, perfil, link) {
  if (rede === 'TikTok') {
    const url = 'https://www.tiktok.com/oembed?url=' +
                encodeURIComponent('https://www.tiktok.com/@' + perfil);
    const r = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
    if (r.getResponseCode() !== 200) return {};
    return { nome: JSON.parse(r.getContentText()).author_name };
  }
  if (rede === 'YouTube' && typeof YouTube !== 'undefined') {
    const canal = link.match(/\/channel\/([^\/?&#]+)/);
    const res = YouTube.Channels.list('snippet,statistics',
      canal ? { id: canal[1] } : { forHandle: '@' + perfil });
    const item = res.items && res.items[0];
    if (!item) return {};
    return {
      nome: item.snippet.title,
      seguidores: item.statistics.hiddenSubscriberCount ? '' : Number(item.statistics.subscriberCount)
    };
  }
  if (rede === 'Instagram') {
    const props = PropertiesService.getScriptProperties();
    const id = props.getProperty('IG_USER_ID'), token = props.getProperty('IG_TOKEN');
    if (!id || !token || !/^[\w.]+$/.test(perfil)) return {};
    const url = 'https://graph.facebook.com/v25.0/' + id + '?fields=' +
      encodeURIComponent('business_discovery.username(' + perfil + '){name,followers_count}');
    const r = UrlFetchApp.fetch(url, {
      headers: { Authorization: 'Bearer ' + token }, muteHttpExceptions: true
    });
    if (r.getResponseCode() !== 200) return {};
    const d = JSON.parse(r.getContentText()).business_discovery || {};
    return { nome: d.name, seguidores: d.followers_count };
  }
  return {};
}

// Avalia os links e completa nome/seguidores quando houver de onde buscar
function previewInfluencers(aba, itens) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(aba);
  const cadastrados = _nomesCadastrados(ss);

  const completos = itens.slice(0, 30).map(function(item) {
    const def = _calcLink(item.link);
    let nome = item.nome, seguidores = item.seguidores;
    if (def[2]) {
      nome = nome || cadastrados[def[2].toLowerCase()] || '';
      if (!nome || !seguidores) {
        try {
          const achado = _buscarNaRede(def[0], def[1], item.link);
          nome = nome || _limparNome(achado.nome);
          seguidores = seguidores || achado.seguidores || '';
        } catch (e) {
          console.warn('[BUSCA] ' + def[0] + ' ' + def[1] + ': ' + e.message);
        }
      }
    }
    return { nome: nome, link: item.link, seguidores: seguidores, semNomeOk: true };
  });

  return _avaliar(sheet, completos);
}

// Rode uma vez pelo editor para autorizar a busca e ver se o TikTok responde
function testarBusca() {
  console.log(_buscarNaRede('TikTok', 'tiktok', ''));
}

// Insere no topo (linha 3) somente os itens sem problema
function inserirInfluencers(aba, itens) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(aba);
  if (_anoEncerrado(aba)) return { ok: false, msg: 'O ano ' + aba + ' foi encerrado. Feche e abra a janela.' };
  if (!sheet || !_isAbaAtiva(aba)) return { ok: false, msg: 'Aba inválida.' };

  const res = _comLock(function() {
    // handle já cadastrado só entra se a pessoa marcou "cadastrar mesmo assim"
    const linhas = _avaliar(sheet, itens)
      .filter(function(x, i) { return !x.erro && (!x.aviso || itens[i].forcar); })
      .map(function(x) { return x.linha; });
    if (!linhas.length) return { ok: false, msg: 'Nenhuma linha válida para inserir.' };

    const qtd = linhas.length;
    sheet.insertRowsBefore(PRIMEIRA_LINHA, qtd);
    sheet.getRange(PRIMEIRA_LINHA, 2, qtd, 5).setNumberFormat('@');
    sheet.getRange(PRIMEIRA_LINHA, 1, qtd, NUM_COLS).setValues(linhas);
    _formatar(sheet);
    return {
      ok: true,
      inseridas: linhas,
      msg: qtd + (qtd === 1 ? ' linha inserida!' : ' linhas inseridas!')
    };
  });
  return res || { ok: false, msg: '⏳ Planilha em uso. Nada foi inserido, tente novamente.' };
}

// Só remove se o topo ainda for exatamente o que foi inserido (linha inteira)
function desfazerInfluencers(aba, inseridas) {
  if (_anoEncerrado(aba)) return { ok: false, msg: 'O ano ' + aba + ' foi encerrado.' };
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(aba);
  const res = _comLock(function() {
    const topo = sheet.getRange(PRIMEIRA_LINHA, 1, inseridas.length, NUM_COLS).getValues();
    const igual = topo.every(function(r, i) {
      return r.every(function(v, c) { return String(v) === String(inseridas[i][c]); });
    });
    if (!igual) return { ok: false, msg: 'O topo da aba mudou. Apague as linhas manualmente.' };
    sheet.deleteRows(PRIMEIRA_LINHA, inseridas.length);
    _pintar(sheet);
    return { ok: true, msg: 'Inclusão desfeita.' };
  });
  return res || { ok: false, msg: '⏳ Planilha em uso. Nada foi removido.' };
}

// --------------- RODAR UMA VEZ ------------------------------
// Faz backup, troca as fórmulas por valores, formata e cria o acionador.

function configurarPlanilha() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('2026');
  if (!sheet) throw new Error('Aba 2026 não encontrada.');

  _comLock(function() {
    if (!ss.getSheetByName('Backup 2026')) {
      sheet.copyTo(ss).setName('Backup 2026').hideSheet();
    }
    sheet.getRange(PRIMEIRA_LINHA, 2, sheet.getMaxRows() - PRIMEIRA_LINHA + 1, 5).clearContent();
    SpreadsheetApp.flush();
    _recalcularAba(sheet);
    _formatar(sheet);
    _salvarSnapshot(ss);
  });

  const jaTem = ScriptApp.getProjectTriggers().some(function(t) {
    return t.getHandlerFunction() === 'criarAbaAnoAutomatico';
  });
  if (!jaTem) {
    ScriptApp.newTrigger('criarAbaAnoAutomatico').timeBased().onMonthDay(1).atHour(7).create();
  }
  ss.toast('Configuração concluída.', '✅', 8);
}
