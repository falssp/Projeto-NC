// ============================================================
// UL_Location.gs
// Projeto: [UL] Taxonomia_Location
// Apps Script: cole junto com UL_Location.html
// Planilha: UL_Location_Taxonomy (Gmail)
// ============================================================

// Estrutura da planilha UL_Location_Taxonomy:
//   Nacional:  A=sigla  B=label
//   Regiões:   A=sigla  B=label   D=status
//   Estados:   A=sigla  B=UF      C=label(nome)  D=região  E=status
//   Cidades:   A=sigla  B=label   C=UF           H=status
// STATUS vazio = ativo; preenchido = marcado para alteração → excluído
const CFG = {
  NACIONAL: { nome: 'Nacional', SIGLA: 0, LABEL: 1, STATUS: -1 },
  REGIAO:   { nome: 'Regiões',  SIGLA: 0, LABEL: 1, STATUS:  3 },
  ESTADO:   { nome: 'Estados',  SIGLA: 0, LABEL: 2, STATUS:  4 },
  CIDADE:   { nome: 'Cidades',  SIGLA: 0, LABEL: 1, STATUS:  7, UF: 2 },
};

// ------------------------------------------------------------
// HUB de logs — mesmo padrão das outras plataformas:
// 1 linha nova no topo da aba "Location" E da aba "Geral" (o painel Saúde lê o Geral),
// 100 linhas de histórico em cada.
// ------------------------------------------------------------
const HUB_ID    = '1LSsbKWvRxidKm84NC2x7ekd7GzGW01nk6EenTO3-kYA';
const HUB_ABA   = 'Location';
const HUB_PLANO = 'Location (Taxonomy)';           // = nome do plano em PLANOS (HUB.gs)
const HUB_MAX_LINHAS = 100;
const JSON_GITHUB_URL = 'https://github.com/falssp/Projeto-NC/blob/main/ferramentas/location/location.json';

// Mínimos aceitáveis: abaixo disso o JSON NÃO é publicado (evita o GitHub Actions
// commitar uma base vazia se alguém renomear/apagar uma aba).
const MINIMOS = { nacional: 1, regiao: 5, estado: 27, cidade: 5000 };

function logHub_(status, alteracoes) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const hub   = SpreadsheetApp.openById(HUB_ID);
    const prop  = PropertiesService.getScriptProperties();
    const exec  = Number(prop.getProperty('hub_execs') || 0) + 1;
    prop.setProperty('hub_execs', String(exec));
    const url   = ScriptApp.getService().getUrl() || '';
    const agora = Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'dd/MM/yyyy HH:mm:ss');
    const linha = [HUB_PLANO, agora, status, 'ABRIR', 'ABRIR', alteracoes, exec];

    [HUB_ABA, 'Geral'].forEach(function (nome) {
      const sh = hub.getSheetByName(nome);
      if (!sh) return;
      _hubEscreverLinha(sh, linha, url, JSON_GITHUB_URL, HUB_MAX_LINHAS);
    });
  } catch (err) {
    console.warn('logHub_ falhou: ' + err);
  } finally {
    try { lock.releaseLock(); } catch (e) {}
  }
}

// Conta os itens e confere os mínimos. Devolve { total, problemas[] }
function conferirDados_(dados) {
  const n = {
    nacional: (dados.nacional || []).length,
    regiao:   (dados['região'] || []).length,
    estado:   (dados.estado || []).length,
    cidade:   (dados.cidade || []).length,
  };
  const problemas = Object.keys(MINIMOS).filter(function (k) { return n[k] < MINIMOS[k]; })
    .map(function (k) { return k + ': ' + n[k] + ' (mín. ' + MINIMOS[k] + ')'; });
  return { total: n.nacional + n.regiao + n.estado + n.cidade, problemas: problemas };
}

// ------------------------------------------------------------
// Web App
// ------------------------------------------------------------
function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || '';

  if (action === 'json') {
    let dados;
    try {
      dados = getDados_();
    } catch (err) {
      logHub_('❌ ERRO — ao ler a planilha: ' + String(err).substring(0, 120), 0);
      return ContentService.createTextOutput(JSON.stringify({ erro: String(err) }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    const conf = conferirDados_(dados);
    if (conf.problemas.length) {
      // não publica base incompleta: o workflow falha na validação e o location.json anterior é mantido
      logHub_('❌ ERRO — base incompleta, não publicada (' + conf.problemas.join('; ') + ')', conf.total);
      return ContentService.createTextOutput(JSON.stringify({ erro: 'base incompleta', detalhe: conf.problemas }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    logHub_('✅ OK — SINCRONIZADA', conf.total);
    return ContentService
      .createTextOutput(JSON.stringify(dados))
      .setMimeType(ContentService.MimeType.JSON);
  }

  // o arquivo HTML do projeto chama "index" (aceita também "Index" e "UL_Location")
  let nomeHtml = 'index';
  ['index', 'Index', 'UL_Location'].some(function (n) {
    try { HtmlService.createHtmlOutputFromFile(n); nomeHtml = n; return true; } catch (err) { return false; }
  });
  return HtmlService
    .createHtmlOutputFromFile(nomeHtml)
    .setTitle('UL · Taxonomia Location')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// ------------------------------------------------------------
// Leitura
// ------------------------------------------------------------
function getDados_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return {
    geradoEm: new Date().toISOString(),
    nacional: lerAba_(ss, CFG.NACIONAL),
    região:   lerAba_(ss, CFG.REGIAO),
    estado:   lerAba_(ss, CFG.ESTADO),
    cidade:   lerAba_(ss, CFG.CIDADE),
    iata:     lerIata_(ss),
  };
}

// Aba "Cidades IATA": A=sigla B=IATA C=cidade D=UF G=status → [sigla, IATA, cidade, UF]
function lerIata_(ss) {
  try {
    const aba = ss.getSheetByName('Cidades IATA');
    if (!aba) return [];
    return aba.getDataRange().getValues().slice(1)
      .filter(r => r[0] && !r[6])
      .map(r => [String(r[0]).trim().toLowerCase(), String(r[1]).trim().toUpperCase(),
                 String(r[2]).trim(), String(r[3]).trim().toUpperCase()]);
  } catch(e) { console.error('Erro ao ler Cidades IATA: ' + e); return []; }
}

function lerAba_(ss, cfg) {
  try {
    const aba = ss.getSheetByName(cfg.nome);
    if (!aba) { console.warn(`Aba não encontrada: ${cfg.nome}`); return []; }
    const rows = aba.getDataRange().getValues().slice(1);
    return rows
      .filter(r => r[cfg.SIGLA] && (cfg.STATUS < 0 || !r[cfg.STATUS]))
      .map(r => {
        const sigla = String(r[cfg.SIGLA]).trim().toLowerCase();
        const obj   = { sigla, label: String(r[cfg.LABEL]).trim() };
        // Estado: deriva UF da sigla (est-sp → SP)
        if (sigla.startsWith('est-')) obj.uf = sigla.slice(4).toUpperCase();
        // Cidade: lê UF da coluna C
        else if (sigla.startsWith('cid-') && cfg.UF >= 0 && r[cfg.UF])
          obj.uf = String(r[cfg.UF]).trim().toUpperCase();
        return obj;
      });
  } catch(e) {
    console.error(`Erro ao ler "${cfg.nome}": ${e}`);
    return [];
  }
}

// Chamado pelo HTML via google.script.run
function getDados() { return getDados_(); }

// ------------------------------------------------------------
// Menu
// ------------------------------------------------------------
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('📍 UL Location')
    .addItem('Abrir ferramenta', 'abrirApp_')
    .addItem('Ver URL do Web App', 'verUrl_')
    .addItem('Testar base e registrar no HUB', 'testarBase')
    .addToUi();
}

function abrirApp_() {
  const url = ScriptApp.getService().getUrl();
  SpreadsheetApp.getUi().showModalDialog(
    HtmlService.createHtmlOutput(`<script>window.open('${url}','_blank');google.script.host.close();<\/script>`),
    'Abrindo...'
  );
}

function verUrl_() {
  SpreadsheetApp.getUi().alert('URL do Web App:\n\n' + ScriptApp.getService().getUrl());
}

// Menu: confere a base (mínimos) e registra o resultado no HUB, sem publicar nada
function testarBase() {
  const dados = getDados_();
  const conf = conferirDados_(dados);
  const ok = !conf.problemas.length;
  logHub_(ok ? '✅ OK — TESTE MANUAL' : '❌ ERRO — base incompleta (' + conf.problemas.join('; ') + ')', conf.total);
  SpreadsheetApp.getUi().alert(ok
    ? '✅ Base OK: ' + conf.total + ' itens (' + (dados.cidade || []).length + ' cidades, ' + (dados.iata || []).length + ' IATA).'
    : '❌ Base incompleta:\n' + conf.problemas.join('\n'));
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
