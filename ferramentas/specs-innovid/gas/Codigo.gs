/**
 * Specs Innovid - serviço do app (Google Apps Script, App da Web).
 * As planilhas cadastradas são SOMENTE LIDAS. A base, as fontes e o histórico
 * ficam num arquivo JSON próprio do app no Drive de quem publica.
 * Nenhum link ou dado fica no código.
 */
const ARQUIVO = 'specs-innovid-app.json';
const VERSAO = 2;   // a tela avisa quando o serviço publicado é mais antigo
const CAMPOS = ['Veículo', 'Formato', 'Dimensão', 'TAGs/Tracking', 'Quartis', 'VAST/VPAID'];

/** Rode uma vez no editor: cria a chave de acesso e mostra no registro. */
function configurar() {
  const p = PropertiesService.getScriptProperties();
  let chave = p.getProperty('CHAVE');
  if (!chave) { chave = Utilities.getUuid(); p.setProperty('CHAVE', chave); }
  Logger.log('Chave de acesso: ' + chave);
}

function doGet() { return resposta_({ ok: true, dados: 'Serviço no ar.' }); }

function doPost(e) {
  try {
    const q = JSON.parse(e.postData.contents);
    const chave = PropertiesService.getScriptProperties().getProperty('CHAVE');
    if (!chave || q.chave !== chave) throw new Error('Chave de acesso inválida.');
    const acoes = { estado: estado_, verificar: verificar_, aplicar: aplicar_, desfazer: desfazer_,
      fonte: salvarFonte_, ativar: ativarFonte_, remover: removerFonte_, visoes: salvarVisoes_, backup: backup_, restaurar: restaurar_, exportar: exportar_, enviar: enviar_, aviso: ligarAviso_ };
    if (!Object.prototype.hasOwnProperty.call(acoes, q.acao)) throw new Error('Ação desconhecida.');
    const trava = LockService.getScriptLock();
    trava.waitLock(30000);
    try { return resposta_({ ok: true, dados: acoes[q.acao](q) }); }
    finally { trava.releaseLock(); }
  } catch (err) { return resposta_({ ok: false, erro: err.message }); }
}
function resposta_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* ---------- regras (sem acesso à planilha) ---------- */
function limpar_(v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); }
function norm_(v) { return limpar_(v).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/px|\s/g, ''); }
function chave_(l) { return norm_(l[0]) + '|' + norm_(l[1]) + '|' + norm_(l[2]); }
function par_(l) { return norm_(l[0]) + '|' + norm_(l[1]); }

/** Acha o cabeçalho pelo nome das colunas; devolve null se a aba não for de specs. */
function extrair_(valores) {
  for (let i = 0; i < Math.min(valores.length, 30); i++) {
    const h = valores[i].map(norm_);
    const acha = function (f) { return h.findIndex(f); };
    const idx = [
      // nomes alternativos, para o parceiro poder renomear a coluna sem quebrar a leitura
      acha(function (x) { return /^(veiculos?|publishers?|vehicle)$/.test(x); }),
      acha(function (x) { return /^(formatos?|formats?)$/.test(x); }),
      acha(function (x) { return /^(dimens|tamanho|size)/.test(x); }),
      acha(function (x) { return /tag|tracking/.test(x) && !/vast|quarti/.test(x); }),
      acha(function (x) { return /quarti/.test(x); }),
      acha(function (x) { return x.indexOf('vast') >= 0; })
    ];
    if (idx[0] < 0 || idx[1] < 0) continue;
    return valores.slice(i + 1).map(function (r) {
      return idx.map(function (j) { return j < 0 ? '' : limpar_(r[j]); });
    }).filter(function (l) { return l[0] && (l[1] || l[2]); });
  }
  return null;
}

/** Uma linha por chave; a primeira fonte tem prioridade, as demais só preenchem vazios. */
function juntar_(listas) {
  const mapa = new Map();
  listas.forEach(function (lista) {
    lista.linhas.forEach(function (l) {
      const k = chave_(l), atual = mapa.get(k);
      if (!atual) mapa.set(k, { v: l.slice(), fonte: lista.nome });
      else l.forEach(function (x, i) { if (!atual.v[i]) atual.v[i] = x; });
    });
  });
  return mapa;
}

/** base: linhas atuais. Fonte vazia nunca apaga dado; linha sumida nunca é excluída. */
function comparar_(base, fontes) {
  const naBase = new Map();
  base.forEach(function (l) { if (l[0] && !naBase.has(chave_(l))) naBase.set(chave_(l), l); });
  let novos = [], alterados = [], ausentes = [];
  fontes.forEach(function (f, k) {
    const b = naBase.get(k);
    if (!b) { novos.push({ k: k, tipo: 'novo', depois: f.v, fonte: f.fonte }); return; }
    const depois = b.map(function (x, i) {
      return f.v[i] && limpar_(x).toLowerCase() !== f.v[i].toLowerCase() ? f.v[i] : x;
    });
    if (depois.some(function (x, i) { return x !== b[i]; }))
      alterados.push({ k: k, tipo: 'alterado', antes: b, depois: depois, fonte: f.fonte });
  });
  naBase.forEach(function (l, k) { if (!fontes.has(k)) ausentes.push({ k: k, tipo: 'ausente', antes: l }); });
  // Mudança de dimensão: um único "sumido" e um único "novo" do mesmo veículo + formato.
  const conta = function (lista, campo, p) { return lista.filter(function (x) { return par_(x[campo]) === p; }); };
  ausentes.slice().forEach(function (a) {
    const p = par_(a.antes), n = conta(novos, 'depois', p);
    if (n.length === 1 && conta(ausentes, 'antes', p).length === 1) {
      const depois = n[0].depois.map(function (x, i) { return x || a.antes[i]; });
      alterados.push({ k: a.k, tipo: 'alterado', antes: a.antes, depois: depois, fonte: n[0].fonte });
      novos = novos.filter(function (x) { return x !== n[0]; });
      ausentes = ausentes.filter(function (x) { return x !== a; });
    }
  });
  return { novos: novos, alterados: alterados, ausentes: ausentes };
}

/* ---------- armazenamento do app ---------- */
function arquivoDados_() {
  const p = PropertiesService.getScriptProperties();
  const id = p.getProperty('DADOS_ID');
  if (id) return DriveApp.getFileById(id);
  const f = DriveApp.createFile(ARQUIVO, JSON.stringify({ fontes: [], base: [], anterior: null, historico: [] }), 'application/json');
  p.setProperty('DADOS_ID', f.getId());
  return f;
}
function abrir_() { return JSON.parse(arquivoDados_().getBlob().getDataAsString('UTF-8')); }
function salvar_(d) { d.historico = d.historico.slice(-500); arquivoDados_().setContent(JSON.stringify(d)); }
function hora_() { return Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'dd/MM/yyyy HH:mm'); }
function ordenar_(base) {
  return base.sort(function (a, b) { return a[0].localeCompare(b[0], 'pt-BR') || a[1].localeCompare(b[1], 'pt-BR'); });
}
function visao_(d) {
  return { versao: VERSAO, visoes: d.visoes || [], atualizado: d.atualizado || '', campos: CAMPOS, linhas: d.base, fontes: d.fontes, historico: d.historico.slice(-100).reverse(),
           podeDesfazer: !!d.anterior, email: Session.getEffectiveUser().getEmail() };
}
function estado_() { return visao_(abrir_()); }

/* ---------- leitura das fontes (somente leitura) ---------- */
/** A aba tem as colunas de specs? Olha só o começo dela. */
function temSpecs_(aba) {
  const linhas = Math.min(30, aba.getLastRow()), colunas = aba.getLastColumn();
  return linhas > 0 && colunas > 0 && extrair_(aba.getRange(1, 1, linhas, colunas).getDisplayValues()) !== null;
}
/** Devolve as linhas e um resumo de quais abas foram lidas. */
function lerFonte_(link) {
  const id = (String(link).match(/\/d\/([\w-]+)/) || [])[1];
  if (!id) throw new Error('link inválido');
  const gid = (String(link).match(/gid=(\d+)/) || [])[1];
  const abas = SpreadsheetApp.openById(id).getSheets();
  const escolhidas = gid === undefined ? abas : abas.filter(function (s) { return String(s.getSheetId()) === gid; });
  // Aba apagada ou recriada: melhor avisar do que ler todas sem ninguém pedir.
  if (!escolhidas.length) throw new Error('a aba do link não existe mais (a planilha tem ' + abas.length + '). Copie o link da aba certa.');
  let linhas = [];
  const lidas = [], foraComSpecs = [];
  escolhidas.forEach(function (s) {
    const achadas = extrair_(s.getDataRange().getDisplayValues());
    if (achadas && achadas.length) { linhas = linhas.concat(achadas); lidas.push(s.getName()); }
  });
  if (!linhas.length) throw new Error('não achei as colunas Veículo e Formato');
  abas.forEach(function (s) { if (escolhidas.indexOf(s) < 0 && temSpecs_(s)) foraComSpecs.push(s.getName()); });
  let resumo = 'lendo ' + lidas.length + ' de ' + abas.length + (abas.length > 1 ? ' abas: ' : ' aba: ') + lidas.join(', ');
  if (foraComSpecs.length) resumo += ' ⚠ com specs e fora da leitura: ' + foraComSpecs.join(', ');
  return { linhas: linhas, resumo: resumo };
}
function assinatura_(linhas) {
  return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, JSON.stringify(linhas), Utilities.Charset.UTF_8));
}
/** Lê as fontes ativas, atualiza a situação delas em d e compara com a base. */
function varrer_(d) {
  const listas = [];
  let falhou = false;
  d.fontes.forEach(function (f) {
    if (!f.ativa) return;
    try {
      const lido = lerFonte_(f.link), linhas = lido.linhas, nova = assinatura_(linhas);
      f.situacao = (!f.assinatura ? 'primeira leitura' : nova === f.assinatura ? 'sem mudança' : 'MUDOU') + ' (' + linhas.length + ' linhas) · ' + lido.resumo;
      f.assinatura = nova;
      listas.push({ nome: f.nome, linhas: linhas });
    } catch (e) { f.situacao = 'ERRO: ' + e.message; falhou = true; }
    f.quando = hora_();
  });
  if (listas.length) d.atualizado = hora_();
  const r = listas.length ? comparar_(d.base, juntar_(listas)) : { novos: [], alterados: [], ausentes: [] };
  if (falhou) r.ausentes = [];   // com fonte fora do ar não dá para afirmar que sumiu
  return r;
}
function verificar_() {
  const d = abrir_(), r = varrer_(d);
  salvar_(d);
  r.estado = visao_(d);
  return r;
}
/** Aplica na base do app as chaves escolhidas, guardando a versão anterior. */
function aplicar_(q) {
  const d = abrir_(), r = varrer_(d), quer = new Set(q.ids);
  const escolha = r.alterados.concat(r.novos).filter(function (x) { return quer.has(x.k); });
  // linha que sumiu da fonte só sai da base se for marcada
  const pedidas = new Set(q.remover || []);
  const saem = r.ausentes.filter(function (x) { return pedidas.has(x.k); });
  if (escolha.length || saem.length) {
    d.anterior = d.base.map(function (l) { return l.slice(); });
    const onde = new Map();
    d.base.forEach(function (l, i) { if (!onde.has(chave_(l))) onde.set(chave_(l), i); });
    escolha.forEach(function (x) {
      if (x.tipo === 'novo') d.base.push(x.depois); else d.base[onde.get(x.k)] = x.depois;
      d.historico.push({ quando: hora_(), tipo: x.tipo, antes: (x.antes || []).join(' | '), depois: x.depois.join(' | '), fonte: x.fonte });
    });
    if (saem.length) {
      const fora = new Set(saem.map(function (x) { return x.k; }));
      d.base = d.base.filter(function (l) { return !fora.has(chave_(l)); });
      saem.forEach(function (x) { d.historico.push({ quando: hora_(), tipo: 'removido', antes: x.antes.join(' | '), depois: '', fonte: '' }); });
    }
    ordenar_(d.base);
  }
  salvar_(d);
  return { aplicados: escolha.length, removidos: saem.length, estado: visao_(d) };
}
function desfazer_() {
  const d = abrir_();
  if (!d.anterior) throw new Error('Não há o que desfazer.');
  d.base = d.anterior; d.anterior = null;
  d.historico.push({ quando: hora_(), tipo: 'desfeito', antes: '', depois: 'voltou à versão anterior', fonte: '' });
  salvar_(d);
  return visao_(d);
}

/* ---------- cadastro de fontes ---------- */
function salvarFonte_(q) {
  const nome = limpar_(q.nome), link = limpar_(q.link);
  if (!nome || !link) throw new Error('Preencha nome e link.');
  lerFonte_(link);   // só salva link que abre e tem as colunas
  const d = abrir_();
  const f = d.fontes.filter(function (x) { return x.id === q.id; })[0];
  if (f) {
    d.historico.push({ quando: hora_(), tipo: 'link trocado', antes: f.link, depois: link, fonte: nome });
    f.nome = nome; f.link = link;
  } else d.fontes.push({ id: Utilities.getUuid(), nome: nome, link: link, ativa: true, quando: '', situacao: '', assinatura: '' });
  salvar_(d);
  return visao_(d);
}
function ativarFonte_(q) {
  const d = abrir_();
  d.fontes.forEach(function (f) { if (f.id === q.id) f.ativa = !!q.ativa; });
  salvar_(d);
  return visao_(d);
}
function removerFonte_(q) {
  const d = abrir_();
  d.fontes = d.fontes.filter(function (f) { return f.id !== q.id; });   // a base não muda
  salvar_(d);
  return visao_(d);
}

/* ---------- visões salvas e backup ---------- */
function limparVisoes_(lista) {
  return (Array.isArray(lista) ? lista : []).filter(function (x) { return x && limpar_(x.nome) && x.visao; })
    .slice(-30).map(function (x) { return { nome: limpar_(x.nome), busca: String(x.busca || ''), visao: x.visao }; });
}
function salvarVisoes_(q) {
  const d = abrir_();
  d.visoes = limparVisoes_(q.visoes);
  salvar_(d);
  return visao_(d);
}
function backup_() {
  const d = abrir_();
  return { app: 'specs-innovid', quando: hora_(), base: d.base, fontes: d.fontes, visoes: d.visoes || [], historico: d.historico };
}
/** Troca base, fontes e visões pelas do arquivo. A base atual fica no "desfazer". */
function restaurar_(q) {
  const b = q.dados || {};
  const linhaOk = function (l) { return Array.isArray(l) && l.length === CAMPOS.length; };
  if (b.app !== 'specs-innovid' || !Array.isArray(b.base) || !b.base.every(linhaOk) || !Array.isArray(b.fontes))
    throw new Error('Este arquivo não é um backup do Specs Innovid.');
  const d = abrir_();
  d.anterior = d.base;
  d.base = b.base.map(function (l) { return l.map(limpar_); });
  d.fontes = b.fontes.filter(function (f) { return f && f.nome && f.link; }).map(function (f) {
    return { id: f.id || Utilities.getUuid(), nome: limpar_(f.nome), link: limpar_(f.link), ativa: !!f.ativa, quando: '', situacao: '', assinatura: '' };
  });
  d.visoes = limparVisoes_(b.visoes);
  if (Array.isArray(b.historico)) d.historico = b.historico;
  d.historico.push({ quando: hora_(), tipo: 'restaurado', antes: '', depois: 'backup de ' + limpar_(b.quando), fonte: '' });
  salvar_(d);
  return visao_(d);
}

/* ---------- exportação ---------- */
function cores_(coluna, valor) {
  const v = norm_(valor);
  if (!v) return ['#ffffff', '#000000'];
  if (coluna === 3) {
    if (v.indexOf('naoaceita') === 0) return ['#8b0000', '#ffffff'];
    if (v.indexOf('tag') === 0) return ['#d4edbc', '#11734b'];
    return ['#ffe5a0', '#473821'];
  }
  if (coluna === 4) return ['#e6e6e6', '#000000'];
  if (coluna === 5) {
    if (v.indexOf('vpaid') >= 0) return ['#bfe1f6', '#0a53a8'];
    if (v === 'vast2.0') return ['#ffe5a0', '#473821'];
    return ['#753800', '#ffffff'];
  }
  return ['#ffffff', '#000000'];
}
/** Planilha nova e formatada com o selecionado (chaves) ou tudo (null). */
function montar_(chaves, colunas) {
  let cols = CAMPOS.map(function (c, i) { return i; });
  if (colunas && colunas.length) cols = cols.filter(function (i) { return colunas.indexOf(i) >= 0; });
  const so = function (l) { return cols.map(function (i) { return l[i]; }); };
  let linhas = abrir_().base;
  if (chaves) {   // respeita a ordem escolhida na tela
    const porChave = new Map();
    linhas.forEach(function (l) { porChave.set(chave_(l), l); });
    linhas = chaves.map(function (k) { return porChave.get(k); }).filter(Boolean);
  }
  if (!linhas.length) throw new Error('Nada para exportar.');
  const ss = SpreadsheetApp.create('Specs Innovid ' + hora_());
  const aba = ss.getSheets()[0].setName('Specs');
  const tudo = [so(CAMPOS)].concat(linhas.map(so));
  const faixa = aba.getRange(1, 1, tudo.length, cols.length);
  faixa.setNumberFormat('@').setValues(tudo)
    .setHorizontalAlignment('center').setVerticalAlignment('middle').setWrap(true)
    .setBorder(true, true, true, true, true, true, '#d0d4dc', SpreadsheetApp.BorderStyle.SOLID);
  const fundo = [], letra = [];
  linhas.forEach(function (l) {
    const par = cols.map(function (i) { return cores_(i, l[i]); });
    fundo.push(par.map(function (c) { return c[0]; }));
    letra.push(par.map(function (c) { return c[1]; }));
  });
  aba.getRange(2, 1, linhas.length, cols.length).setBackgrounds(fundo).setFontColors(letra);
  aba.getRange(1, 1, 1, cols.length).setBackground('#0D2137').setFontColor('#ffffff').setFontWeight('bold');
  const larguras = [160, 260, 220, 210, 100, 130];
  cols.forEach(function (i, n) { aba.setColumnWidth(n + 1, larguras[i]); });
  aba.setFrozenRows(1);
  SpreadsheetApp.flush();
  return ss;
}
function arquivo_(ss, tipo) {
  if (tipo !== 'xlsx' && tipo !== 'pdf') throw new Error('Formato inválido.');
  let url = 'https://docs.google.com/spreadsheets/d/' + ss.getId() + '/export?format=' + tipo;
  if (tipo === 'pdf') url += '&size=A4&portrait=false&fitw=true&gridlines=false&sheetnames=false&printtitle=false';
  return UrlFetchApp.fetch(url, { headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() } })
    .getBlob().setName('Specs Innovid.' + tipo);
}
function descartar_(ss) { DriveApp.getFileById(ss.getId()).setTrashed(true); }
function exportar_(q) {
  const ss = montar_(q.chaves, q.colunas);
  if (q.tipo === 'copia') return { url: ss.getUrl() };
  try {
    const blob = arquivo_(ss, q.tipo);
    return { nome: blob.getName(), mime: blob.getContentType(), base64: Utilities.base64Encode(blob.getBytes()) };
  } finally { descartar_(ss); }
}
function enviar_(q) {
  const para = limpar_(q.para).replace(/;/g, ',');
  if (!/^[^@\s,]+@[^@\s,]+\.[^@\s,]+(\s*,\s*[^@\s,]+@[^@\s,]+\.[^@\s,]+)*$/.test(para)) throw new Error('E-mail inválido.');
  if (!q.tipos || !q.tipos.length) throw new Error('Escolha XLSX, PDF ou os dois.');
  const ss = montar_(q.chaves, q.colunas);
  try {
    MailApp.sendEmail({ to: para, subject: q.assunto || 'Specs Innovid', body: q.mensagem || 'Segue em anexo.',
                        attachments: q.tipos.map(function (t) { return arquivo_(ss, t); }) });
  } finally { descartar_(ss); }
  return 'E-mail enviado para ' + para;
}

/* ---------- aviso diário (só avisa, não muda a base) ---------- */
function ligarAviso_() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'avisoDiario') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('avisoDiario').timeBased().everyDays(1).atHour(8).create();
  return 'Aviso diário ligado (por volta das 8h).';
}
function avisoDiario() {
  const d = abrir_(), r = varrer_(d);
  salvar_(d);
  const erros = d.fontes.filter(function (f) { return f.ativa && f.situacao.indexOf('ERRO') === 0; });
  if (!r.novos.length && !r.alterados.length && !erros.length) return;
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'Specs Innovid: há mudanças nas fontes',
    r.novos.length + ' novos, ' + r.alterados.length + ' alterados.\n' +
    d.fontes.map(function (f) { return f.nome + ': ' + f.situacao; }).join('\n') +
    '\n\nAbra o app para revisar e aplicar.');
}
