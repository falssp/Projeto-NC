/*****************************************************
 * BackupPPT.gs (v2) — arquivo separado no Apps Script do HUB
 * NÃO apagar o HUB.gs — este arquivo convive com ele.
 *
 * HUB ID: 1LSsbKWvRxidKm84NC2x7ekd7GzGW01nk6EenTO3-kYA
 *
 * ORIGEM    = PPT corp (1qVFFA5ijilJBw4eapPBMe2GMnP0W8Kwx)
 * DESTINO A = cópia pessoal   (prop: PPT_DESTINO_A_ID)
 * DESTINO B = fallback Drive  (prop: PPT_DESTINO_B_ID)
 *
 * CÓPIA: makeCopy() na mesma pasta do destino. O ID muda a cada sync
 * (salvo em ScriptProperties). O arquivo antigo só vai para a lixeira
 * DEPOIS que a cópia nova existe e o ID novo foi gravado.
 * A cópia nova herda o compartilhamento (acesso geral + editores/leitores) do antigo.
 *
 * AUTOMÁTICO: gatilho DIÁRIO (3h) que só sincroniza se já passaram 30 dias
 * desde o último backup completo (manual ou automático).
 *
 * LOG: mesmo padrão das demais plataformas (nova linha no topo da aba do plano
 * e do "Geral", 100 linhas de histórico). Não reescreve mais a aba inteira.
 *****************************************************/

const PPT = {
  PLATAFORMA:      "UL | Onboarding Initiative (PPT)",   // = nome do plano em PLANOS (HUB.gs)
  ORIGEM_ID:       "1qVFFA5ijilJBw4eapPBMe2GMnP0W8Kwx",
  ORIGEM_URL:      "https://docs.google.com/presentation/d/1qVFFA5ijilJBw4eapPBMe2GMnP0W8Kwx/edit",

  DESTINO_A_ID:    "1YLvJBiATGLoTRV1TYcFtao7t8cFQwqW0_WLENJ63u9c",
  DESTINO_A_URL:   "https://docs.google.com/presentation/d/1YLvJBiATGLoTRV1TYcFtao7t8cFQwqW0_WLENJ63u9c/edit",
  DESTINO_A_LABEL: "pessoal",

  DESTINO_B_ID:    "1CqcZ9LXRdbe11Rz0sj2CVBCR2EQbmldz",
  DESTINO_B_URL:   "https://drive.google.com/file/d/1CqcZ9LXRdbe11Rz0sj2CVBCR2EQbmldz/view",
  DESTINO_B_LABEL: "fallback Drive",

  ABA_GERAL:    "Geral",
  ABA_PROPRIA:  "UL Onboarding PPT",
  TOTAL_COLS:   7,
  MAX_LINHAS:   100,     // histórico por aba (igual às outras plataformas)
  DIAS_ENTRE_BACKUPS: 30,
  TZ:           "America/Sao_Paulo",
};

// ──────────────────────────────────────────────────────────────
//  NÚCLEO: makeCopy + lixeira (resolve o 403 do PATCH em .pptx)
// ──────────────────────────────────────────────────────────────
function _pptSubstituirDestino(origemFile, destinoId, propKey) {
  const props = PropertiesService.getScriptProperties();
  try {
    const destino = DriveApp.getFileById(destinoId);   // sem acesso/inexistente → cai no catch (nunca recria por engano)
    const recriar = destino.isTrashed();               // destino jogado na lixeira na mão → recria na raiz

    const nome  = recriar ? ('Backup - ' + origemFile.getName()) : destino.getName();
    let pasta;
    if (recriar) pasta = DriveApp.getRootFolder();
    else { const ps = destino.getParents(); pasta = ps.hasNext() ? ps.next() : DriveApp.getRootFolder(); }

    const copia = origemFile.makeCopy(nome, pasta);
    props.setProperty(propKey, copia.getId());          // grava o ID novo ANTES de mexer no antigo

    let aviso = '';
    if (!recriar) {
      try { copia.setSharing(destino.getSharingAccess(), destino.getSharingPermission()); } catch (e) { aviso += ' (compartilhamento geral não copiado)'; }
      try {
        const ed = destino.getEditors().map(function (u) { return u.getEmail(); }).filter(Boolean);
        const vi = destino.getViewers().map(function (u) { return u.getEmail(); }).filter(Boolean);
        if (ed.length) copia.addEditors(ed);
        if (vi.length) copia.addViewers(vi);
      } catch (e) { aviso += ' (alguns acessos não copiados)'; }
      try { destino.setTrashed(true); } catch (e) { aviso += ' (antigo não foi para a lixeira)'; }
    }
    return {
      ok:      true,
      status:  (recriar ? "✅ OK — destino recriado" : "✅ OK") + aviso,
      novaUrl: "https://docs.google.com/presentation/d/" + copia.getId() + "/edit"
    };
  } catch (e) {
    const msg = e.message || '';
    let descricao;
    if (msg.includes('403') || msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('access')) {
      descricao = "Sem permissão de acesso";
    } else if (msg.includes('404') || msg.toLowerCase().includes('not found')) {
      descricao = "Arquivo não encontrado";
    } else if (msg.includes('500')) {
      descricao = "Erro no servidor do Google";
    } else if (msg.includes('429') || msg.toLowerCase().includes('quota')) {
      descricao = "Limite de requisições atingido";
    } else {
      descricao = msg.substring(0, 80);
    }
    return { ok: false, status: "❌ ERRO — " + descricao, novaUrl: null };
  }
}

function _pptGetDestinoId(propKey, fallbackId) {
  return PropertiesService.getScriptProperties().getProperty(propKey) || fallbackId;
}

// Faz os dois backups e registra no HUB. Devolve { resA, resB, inicio }.
function _pptExecutar(tipo) {
  const inicio = new Date();
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return { ocupado: true, inicio: inicio };
  try {
    let origemFile;
    try {
      origemFile = DriveApp.getFileById(PPT.ORIGEM_ID);
    } catch (e) {
      const err = { ok: false, status: "❌ ERRO — origem: " + String(e.message).substring(0, 80), novaUrl: null };
      _pptRegistrarLog(inicio, err.status + " (" + PPT.DESTINO_A_LABEL + ") — " + tipo, 0, PPT.ORIGEM_URL, PPT.DESTINO_A_URL);
      _pptRegistrarLog(inicio, err.status + " (" + PPT.DESTINO_B_LABEL + ") — " + tipo, 0, PPT.ORIGEM_URL, PPT.DESTINO_B_URL);
      return { resA: err, resB: err, inicio: inicio };
    }
    const resA = _pptSubstituirDestino(origemFile, _pptGetDestinoId("PPT_DESTINO_A_ID", PPT.DESTINO_A_ID), "PPT_DESTINO_A_ID");
    const resB = _pptSubstituirDestino(origemFile, _pptGetDestinoId("PPT_DESTINO_B_ID", PPT.DESTINO_B_ID), "PPT_DESTINO_B_ID");
    _pptRegistrarLog(inicio, resA.status + " (" + PPT.DESTINO_A_LABEL + ") — " + tipo, resA.ok ? 1 : 0, PPT.ORIGEM_URL, resA.novaUrl || PPT.DESTINO_A_URL);
    _pptRegistrarLog(inicio, resB.status + " (" + PPT.DESTINO_B_LABEL + ") — " + tipo, resB.ok ? 1 : 0, PPT.ORIGEM_URL, resB.novaUrl || PPT.DESTINO_B_URL);
    // o "relógio" dos 30 dias só reinicia quando os DOIS backups deram certo
    if (resA.ok && resB.ok) PropertiesService.getScriptProperties().setProperty("pptUltimaExecucaoAuto", inicio.toISOString());
    return { resA: resA, resB: resB, inicio: inicio };
  } finally {
    lock.releaseLock();
  }
}

// ──────────────────────────────────────────────────────────────
//  SINCRONIZAÇÃO MANUAL (menu 🎞️ Backup PPT → Sincronizar agora)
// ──────────────────────────────────────────────────────────────
function pptSincronizarAgora() {
  const ui = SpreadsheetApp.getUi();
  const r  = _pptExecutar("manual");
  if (r.ocupado) { ui.alert("⏳ Já existe um backup em andamento. Aguarde e tente de novo."); return; }
  const resA = r.resA, resB = r.resB;
  const ok      = resA.ok && resB.ok;
  const parcial = resA.ok || resB.ok;
  ui.alert(
    ok ? "✅ Backup concluído" : parcial ? "⚠️ Backup parcial" : "❌ Backup falhou",
    (resA.ok ? "✅" : "❌") + " " + PPT.DESTINO_A_LABEL + ": " + resA.status + "\n" +
    (resB.ok ? "✅" : "❌") + " " + PPT.DESTINO_B_LABEL + ": " + resB.status + "\n\n" +
    _pptFormatarData(r.inicio) +
    (parcial ? "\n\nℹ️ Os links de acesso ao backup são atualizados automaticamente na aba UL Onboarding PPT." : ""),
    ui.ButtonSet.OK
  );
}

// ──────────────────────────────────────────────────────────────
//  SINCRONIZAÇÃO AUTOMÁTICA (trigger)
// ──────────────────────────────────────────────────────────────
function pptSincronizarAutomatico() {
  _pptExecutar("mensal");
}

// Gatilho DIÁRIO: só executa quando passaram DIAS_ENTRE_BACKUPS desde o último backup bem-sucedido.
// Se o último falhou, tenta de novo no dia seguinte.
function pptVerificarESincronizar() {
  const ultima = PropertiesService.getScriptProperties().getProperty("pptUltimaExecucaoAuto");
  if (ultima && (new Date() - new Date(ultima)) / 86400000 < PPT.DIAS_ENTRE_BACKUPS) {
    Logger.log("⏭️ PPT: ainda não passaram " + PPT.DIAS_ENTRE_BACKUPS + " dias."); return;
  }
  pptSincronizarAutomatico();
}

// ──────────────────────────────────────────────────────────────
//  TRIGGER (menu: ⏰ Ativar trigger mensal / 🗑️ Remover trigger)
// ──────────────────────────────────────────────────────────────
function pptConfigurarTriggerMensal() {
  pptRemoverTrigger(true);
  ScriptApp.newTrigger("pptVerificarESincronizar").timeBased().everyDays(1).atHour(3).create();
  SpreadsheetApp.getUi().alert("⏰ Trigger ativado!",
    "O script confere todo dia (~3h) e faz o backup a cada " + PPT.DIAS_ENTRE_BACKUPS + " dias.\n" +
    "Para fazer um backup já, use ▶ Sincronizar agora.", SpreadsheetApp.getUi().ButtonSet.OK);
}

function pptRemoverTrigger(silencioso) {
  silencioso = silencioso === true;
  let removidos = 0;
  for (const t of ScriptApp.getProjectTriggers()) {
    if (t.getHandlerFunction() === "pptVerificarESincronizar") { ScriptApp.deleteTrigger(t); removidos++; }
  }
  if (!silencioso) {
    SpreadsheetApp.getUi().alert("🗑️ Trigger removido",
      removidos > 0 ? "Trigger desativado." : "Nenhum trigger ativo encontrado.",
      SpreadsheetApp.getUi().ButtonSet.OK);
  }
}

// ──────────────────────────────────────────────────────────────
//  LOG NO HUB — mesmo padrão das outras plataformas:
//  insere 1 linha no topo (aba do plano + Geral), mantém MAX_LINHAS.
//  Não limpa nem reformata a aba (larguras/cores são do HUB.gs).
// ──────────────────────────────────────────────────────────────
function _pptRegistrarLog(dataHora, status, alteracoes, origemUrl, destinoUrl) {
  try {
    const hub  = SpreadsheetApp.getActiveSpreadsheet();
    const prop = PropertiesService.getScriptProperties();
    const exec = Number(prop.getProperty("ppt_execs") || 0) + 1;
    prop.setProperty("ppt_execs", String(exec));
    const linha = [PPT.PLATAFORMA, _pptFormatarData(dataHora), status, 'ABRIR', 'ABRIR', alteracoes, exec];

    [PPT.ABA_PROPRIA, PPT.ABA_GERAL].forEach(function (nome) {
      let sh = hub.getSheetByName(nome);
      if (!sh && nome === PPT.ABA_PROPRIA) {
        sh = hub.insertSheet(nome);
        sh.getRange(1, 1, 1, PPT.TOTAL_COLS).setValues([["PLATAFORMA", "ATUALIZADO EM", "STATUS", "ORIGEM", "DESTINO", "ALTERAÇÕES", "EXECUÇÕES"]])
          .setBackground('#1a237e').setFontColor('#FFFFFF').setFontWeight('bold').setHorizontalAlignment('center');
        sh.setFrozenRows(1);
      }
      if (!sh) return;
      _hubEscreverLinha(sh, linha, origemUrl || PPT.ORIGEM_URL, destinoUrl || PPT.DESTINO_A_URL, PPT.MAX_LINHAS);
    });
  } catch (e) {
    Logger.log("PPT Backup — erro ao registrar log: " + e.message);
  }
}

function _pptAplicarCor(aba, linhaNum, status) {
  let cor = "#ffffff";
  if (status.startsWith("✅")) cor = "#e8f5e9";
  else if (status.startsWith("❌")) cor = "#ffebee";
  else if (status.startsWith("⚠")) cor = "#fff8e1";
  aba.getRange(linhaNum, 1, 1, PPT.TOTAL_COLS).setBackground(cor);
}

function _pptFormatarData(data) {
  return Utilities.formatDate(data, PPT.TZ, "dd/MM/yyyy HH:mm:ss");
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
