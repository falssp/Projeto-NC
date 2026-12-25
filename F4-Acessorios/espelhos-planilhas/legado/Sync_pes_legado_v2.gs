// ============================================================
// Sync_pes.gs — BACKUP PESSOAL
// Planilha: https://docs.google.com/spreadsheets/d/1PEBpspeDx8gFUYVoVYkdJgj3E5KU2GTvf7VqBBuG9hQ
//
// Usa copyTo() para cópia exata (formatação, cores, fontes preservadas)
// Fallback: se original falhar, copia do backup corporativo
//
// FREQUÊNCIA:
//   Semanal (toda segunda, 6h)   — ano corrente
//   Anual   (janeiro, dia 1, 7h) — anos anteriores + Instruções +
//                                   Não encontrados + Nomes encontrados no banco - 07.05
//
// ABAS SEMPRE OCULTAS:
//   Não encontrados, Nomes encontrados no banco - 07.05
//
// ABAS NUNCA APAGADAS:
//   REGISTRO_INFLUENCER_TOOL
//
// CORREÇÕES v2:
//   [1] _copiarAba: copyTo() ANTES de deletar a antiga (evita erro com última aba)
//   [2] configurarTriggers: .inTimezone('America/Sao_Paulo') em ambos os triggers
//   [3] syncAnual: guard duplo (mês E dia ≤ 3) para cobrir variação de disparo
// ============================================================

var ORIGINAL_ID      = '1HlWrUbQGstYtb6NZUHpDNmVYmXJFUOyJ';
var CORPORATIVO_ID   = '1GdYeOyICum6iRi2SxqzJk0NqAr3vOvCt4T2YEDPOWXs';
var ABAS_OCULTAS     = ['Não encontrados', 'Nomes encontrados no banco - 07.05'];
var ABAS_PRESERVADAS = ['REGISTRO_INFLUENCER_TOOL'];
var ABAS_TOLERANTES  = ['Nomes encontrados no banco - 07.05', 'Instruções', 'Não encontrados'];

// Fórmulas linha 3 — duas versões por separador
var FORMULAS_2026_PTBR = {
  'B3': '=ARRAYFORMULA(IF(A3:A="";"";REGEXREPLACE(REGEXREPLACE(SUBSTITUTE(PROPER(TRIM(A3:A));" ";"_");"[._]+";"_");"_$";"")))',
  'C3': '=ARRAYFORMULA(IF(A3:A="";"";LOWER(REGEXREPLACE(SUBSTITUTE(A3:A;" ";"");"[^a-zA-Z0-9]";""))))',
  'D3': '=ARRAYFORMULA(IF(H3:H="";"";IFS(REGEXMATCH(H3:H;"facebook.com");"Facebook";REGEXMATCH(H3:H;"instagram.com");"Instagram";REGEXMATCH(H3:H;"tiktok.com");"TikTok";REGEXMATCH(H3:H;"youtube.com|youtu.be");"YouTube";REGEXMATCH(H3:H;"twitter.com|x.com");"X";REGEXMATCH(H3:H;"pinterest.com");"Pinterest";REGEXMATCH(H3:H;"linkedin.com");"LinkedIn";REGEXMATCH(H3:H;"snapchat.com");"Snapchat";REGEXMATCH(H3:H;"twitch.tv");"Twitch";TRUE;"Verificar cadastro da midia")))',
  'E3': '=ARRAYFORMULA(IF(H3:H="";"";IFS(REGEXMATCH(H3:H;"tiktok.com");IF(REGEXMATCH(H3:H;"@");REGEXEXTRACT(H3:H;"@([^/?&]+)");REGEXEXTRACT(H3:H;"tiktok.com/([^/?&@]+)"));REGEXMATCH(H3:H;"youtube.com");REGEXEXTRACT(H3:H;"youtube.com/(?:c/|channel/|user/|@)?([^/?&]+)");REGEXMATCH(H3:H;"instagram.com");REGEXEXTRACT(H3:H;"instagram.com/([^/?&]+)");REGEXMATCH(H3:H;"twitch.tv");REGEXEXTRACT(H3:H;"twitch.tv/([^/?&]+)");TRUE;"")))',
  'F3': '=ARRAYFORMULA(IF(E3:E="";"";LOWER(REGEXREPLACE(E3:E;"[^A-Za-z0-9]";""))))'
};
var FORMULAS_2026_ENUS = {
  'B3': '=ARRAYFORMULA(IF(A3:A="","",REGEXREPLACE(REGEXREPLACE(SUBSTITUTE(PROPER(TRIM(A3:A))," ","_"),"[._]+","_"),"_$","")))',
  'C3': '=ARRAYFORMULA(IF(A3:A="","",LOWER(REGEXREPLACE(SUBSTITUTE(A3:A," ",""),"[^a-zA-Z0-9]",""))))',
  'D3': '=ARRAYFORMULA(IF(H3:H="","",IFS(REGEXMATCH(H3:H,"facebook.com"),"Facebook",REGEXMATCH(H3:H,"instagram.com"),"Instagram",REGEXMATCH(H3:H,"tiktok.com"),"TikTok",REGEXMATCH(H3:H,"youtube.com|youtu.be"),"YouTube",REGEXMATCH(H3:H,"twitter.com|x.com"),"X",REGEXMATCH(H3:H,"pinterest.com"),"Pinterest",REGEXMATCH(H3:H,"linkedin.com"),"LinkedIn",REGEXMATCH(H3:H,"snapchat.com"),"Snapchat",REGEXMATCH(H3:H,"twitch.tv"),"Twitch",TRUE,"Verificar cadastro da midia")))',
  'E3': '=ARRAYFORMULA(IF(H3:H="","",IFS(REGEXMATCH(H3:H,"tiktok.com"),IF(REGEXMATCH(H3:H,"@"),REGEXEXTRACT(H3:H,"@([^/?&]+)"),REGEXEXTRACT(H3:H,"tiktok.com/([^/?&@]+)")),REGEXMATCH(H3:H,"youtube.com"),REGEXEXTRACT(H3:H,"youtube.com/(?:c/|channel/|user/|@)?([^/?&]+)"),REGEXMATCH(H3:H,"instagram.com"),REGEXEXTRACT(H3:H,"instagram.com/([^/?&]+)"),REGEXMATCH(H3:H,"twitch.tv"),REGEXEXTRACT(H3:H,"twitch.tv/([^/?&]+)"),TRUE,"")))',
  'F3': '=ARRAYFORMULA(IF(E3:E="","",LOWER(REGEXREPLACE(E3:E,"[^A-Za-z0-9]",""))))'
};

function _getFormulas2026() {
  var locale = SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetLocale();
  return (locale === 'en_US') ? FORMULAS_2026_ENUS : FORMULAS_2026_PTBR;
}

// ── HELPERS ──────────────────────────────────────────────────
function _anoCorrente() { return new Date().getFullYear(); }
function _mesAtual()    { return new Date().getMonth() + 1; }
function _diaAtual()    { return new Date().getDate(); }

function _montarGrupoSemanal() { return [String(_anoCorrente())]; }

function _montarGrupoAnual() {
  var ano = _anoCorrente(), anos = [];
  for (var a = ano - 1; a >= ano - 2; a--) anos.push(String(a));
  return anos.concat(['Instruções', 'Não encontrados', 'Nomes encontrados no banco - 07.05']);
}

function _todasAbas() {
  return _montarGrupoSemanal().concat(_montarGrupoAnual());
}

// ── MENU ─────────────────────────────────────────────────────
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔄 Sync Pessoal')
    .addItem('▶ Sincronizar tudo (1ª vez)', 'sincronizarTudo')
    .addSeparator()
    .addItem('▶ Atualizar agora — Semanal (' + _anoCorrente() + ')', 'syncSemanalForcado')
    .addItem('▶ Atualizar agora — Anual (anos anteriores + extras)', 'syncAnualForcado')
    .addSeparator()
    .addItem('⏱ Instalar triggers', 'configurarTriggers')
    .addItem('ℹ Ver status dos triggers', 'verStatusTriggers')
    .addSeparator()
    .addItem('🧹 Ocultar abas + Limpar duplicatas', 'ocultarAbasELimpar')
    .addToUi();
}

// ── TRIGGERS ─────────────────────────────────────────────────
// CORREÇÃO [2]: .inTimezone('America/Sao_Paulo') garante horário BR
function configurarTriggers() {
  var fns = ['syncSemanal', 'syncAnual'];
  ScriptApp.getProjectTriggers().forEach(function(t) {
    if (fns.indexOf(t.getHandlerFunction()) !== -1) ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('syncSemanal')
    .timeBased()
    .onWeekDay(ScriptApp.WeekDay.MONDAY)
    .atHour(6)
    .inTimezone('America/Sao_Paulo')
    .create();
  ScriptApp.newTrigger('syncAnual')
    .timeBased()
    .onMonthDay(1)
    .atHour(7)
    .inTimezone('America/Sao_Paulo')
    .create();
  SpreadsheetApp.getUi().alert(
    '✅ Triggers instalados (2 no total):\n' +
    '• Semanal (' + _anoCorrente() + '): toda segunda às 6h (America/Sao_Paulo)\n' +
    '• Anual: dia 1 de cada mês às 7h (America/Sao_Paulo) — executa só em janeiro'
  );
}

function verStatusTriggers() {
  var triggers = ScriptApp.getProjectTriggers();
  var fns      = ['syncSemanal', 'syncAnual'];
  var labels   = ['Semanal', 'Anual'];
  var msg = 'Status dos triggers:\n';
  fns.forEach(function(fn, i) {
    var ativo = triggers.some(function(t) { return t.getHandlerFunction() === fn; });
    msg += (ativo ? '✅ ' : '⚠️ ') + labels[i] + (ativo ? ' ativo' : ' NÃO instalado') + '\n';
  });
  msg += '\nUse "Instalar triggers" para (re)instalar.';
  SpreadsheetApp.getUi().alert(msg);
}

// ── GRUPOS ───────────────────────────────────────────────────
function sincronizarTudo() {
  var r = _syncAbas(_todasAbas());
  SpreadsheetApp.getUi().alert(
    r.erros.length > 0
      ? '⚠️ Concluído com erros em: ' + r.erros.join(', ')
      : '✅ Sincronização completa!\n' + new Date()
  );
}

function syncSemanal()        { _syncAbas(_montarGrupoSemanal()); }
function syncSemanalForcado() {
  _syncAbas(_montarGrupoSemanal());
  SpreadsheetApp.getUi().alert('✅ Semanal (' + _anoCorrente() + ') atualizado!\n' + new Date());
}

// CORREÇÃO [3]: guard duplo — mês = janeiro E dia ≤ 3 (cobre variação de disparo do trigger)
function syncAnual() {
  if (_mesAtual() !== 1 || _diaAtual() > 3) {
    Logger.log('Anual: fora do ciclo (mês=' + _mesAtual() + ', dia=' + _diaAtual() + '). Pulado.');
    return;
  }
  _syncAbas(_montarGrupoAnual());
}
function syncAnualForcado() {
  _syncAbas(_montarGrupoAnual());
  SpreadsheetApp.getUi().alert('✅ Anual (anos anteriores + extras) atualizado!\n' + new Date());
}

// ── NÚCLEO: copyTo() ─────────────────────────────────────────
function _syncAbas(nomes) {
  var proprio = SpreadsheetApp.getActiveSpreadsheet();
  var erros   = [], fallbacks = [];

  var original;
  try { original = SpreadsheetApp.openById(ORIGINAL_ID); }
  catch(e) { original = null; Logger.log('Original inacessível: ' + e.message); }

  nomes.forEach(function(nome) {
    var ok = false;

    // Tentativa 1: copiar do original
    if (original) {
      try {
        var abaOrig = original.getSheetByName(nome);
        if (!abaOrig) throw new Error('Aba não encontrada no original');
        ok = _copiarAba(abaOrig, proprio, nome);
        if (ok && nome === String(_anoCorrente())) _aplicarFormulas2026(proprio, nome);
      } catch(e) {
        Logger.log('✗ Original/' + nome + ': ' + e.message);
      }
    }

    // Tentativa 2: fallback do backup corp
    if (!ok) {
      try {
        var corp = SpreadsheetApp.openById(CORPORATIVO_ID);
        var abaCorp = corp.getSheetByName(nome);
        if (!abaCorp) throw new Error('Aba não encontrada no corp');
        ok = _copiarAba(abaCorp, proprio, nome);
        if (ok) {
          fallbacks.push(nome);
          Logger.log('✔ Fallback corp: ' + nome);
          if (nome === String(_anoCorrente())) _aplicarFormulas2026(proprio, nome);
        }
      } catch(e) {
        Logger.log('✗ Fallback/' + nome + ': ' + e.message);
      }
    }

    if (!ok) {
      if (ABAS_TOLERANTES.indexOf(nome) !== -1) {
        Logger.log('  (tolerada — falha silenciosa): ' + nome);
      } else {
        erros.push(nome);
      }
    }
  });

  // Ocultar e limpar
  _aplicarOcultacao(proprio);

  // Remover abas obsoletas
  var todasConhecidas = _todasAbas();
  proprio.getSheets().forEach(function(s) {
    var n = s.getName();
    if (todasConhecidas.indexOf(n) === -1 &&
        ABAS_PRESERVADAS.indexOf(n) === -1 &&
        proprio.getSheets().length > 1) {
      try { proprio.deleteSheet(s); }
      catch(e) {}
    }
  });

  // Reordenar abas
  _reordenarAbas(proprio);

  // Ocultar APÓS reordenação (moveActiveSheet pode revelar abas)
  ABAS_OCULTAS.forEach(function(nome) {
    var aba = proprio.getSheetByName(nome);
    if (!aba) return;
    try {
      var ancora = proprio.getSheetByName(String(_anoCorrente())) || proprio.getSheets()[0];
      if (ancora && ancora.getSheetId() !== aba.getSheetId()) {
        proprio.setActiveSheet(ancora);
        SpreadsheetApp.flush();
      }
      if (!aba.isSheetHidden()) aba.hideSheet();
    } catch(e) { Logger.log('Ocultar pos-reorder ' + nome + ': ' + e.message); }
  });

  SpreadsheetApp.flush();
  return { erros: erros, fallbacks: fallbacks };
}

// ── HELPER: copiar aba com copyTo() ──────────────────────────
// CORREÇÃO [1]: copyTo() ANTES de deletar a antiga
// Evita erro fatal quando a planilha tem apenas 1 aba (Sheets não permite deletar a última)
function _copiarAba(abaOrigem, destino, nome) {
  var antiga = destino.getSheetByName(nome);
  var indice = antiga ? antiga.getIndex() : destino.getSheets().length + 1;

  // 1) Copia primeiro com nome temporário
  var copia = abaOrigem.copyTo(destino);
  copia.setName(nome + '__tmp__');

  // 2) Agora é seguro deletar a antiga (já existe pelo menos a cópia tmp)
  if (antiga) {
    var outra = destino.getSheets().filter(function(s) {
      return s.getSheetId() !== antiga.getSheetId();
    })[0];
    if (outra) destino.setActiveSheet(outra);
    destino.deleteSheet(antiga);
  }

  // 3) Renomeia e posiciona
  copia.setName(nome);
  destino.setActiveSheet(copia);
  destino.moveActiveSheet(indice);
  Logger.log('✔ ' + nome);
  return true;
}

// ── HELPER: fórmulas linha 3 ─────────────────────────────────
function _aplicarFormulas2026(proprio, nome) {
  try {
    var aba = proprio.getSheetByName(nome);
    if (!aba) return;
    var lastRow = aba.getLastRow();
    if (lastRow >= 4) aba.getRange(4, 2, lastRow - 3, 5).clearContent();
    var f2026 = _getFormulas2026();
    Object.keys(f2026).forEach(function(cel) {
      aba.getRange(cel).setFormula(f2026[cel]);
    });
  } catch(e) { Logger.log('Fórmulas 2026: ' + e.message); }
}

// ── HELPER: ocultar abas ─────────────────────────────────────
function _aplicarOcultacao(proprio) {
  var aba2026 = proprio.getSheetByName(String(_anoCorrente()));
  if (aba2026) proprio.setActiveSheet(aba2026);
  SpreadsheetApp.flush();
  Utilities.sleep(500);
  ABAS_OCULTAS.forEach(function(nome) {
    var aba = proprio.getSheetByName(nome);
    if (!aba) return;
    try {
      if (!aba.isSheetHidden()) {
        aba.hideSheet();
        SpreadsheetApp.flush();
      }
    } catch(e) { Logger.log('Não ocultou ' + nome + ': ' + e.message); }
  });
}

// ── REORDENAR ABAS ───────────────────────────────────────────
function _reordenarAbas(proprio) {
  var ordem = [String(_anoCorrente()), String(_anoCorrente()-1), String(_anoCorrente()-2),
               'Instruções', 'Não encontrados', 'Nomes encontrados no banco - 07.05'];
  var pos = 1;
  ordem.forEach(function(nome) {
    var aba = proprio.getSheetByName(nome);
    if (!aba) return;
    try {
      proprio.setActiveSheet(aba);
      proprio.moveActiveSheet(pos);
      pos++;
    } catch(e) { Logger.log('Reordenar ' + nome + ': ' + e.message); }
  });
  var reg = proprio.getSheetByName('REGISTRO_INFLUENCER_TOOL');
  if (reg) {
    try {
      proprio.setActiveSheet(reg);
      proprio.moveActiveSheet(proprio.getSheets().length);
    } catch(e) {}
  }
}

// ── MANUTENÇÃO ───────────────────────────────────────────────
function ocultarAbasELimpar() {
  var proprio = SpreadsheetApp.getActiveSpreadsheet();
  var abasConhecidas = _todasAbas().concat(ABAS_PRESERVADAS);

  proprio.getSheets().forEach(function(s) {
    var n = s.getName();
    if (abasConhecidas.indexOf(n) === -1 &&
        /^\d+\s+\d{4}/.test(n) &&
        proprio.getSheets().length > 1) {
      try { proprio.deleteSheet(s); }
      catch(e) {}
    }
  });

  _aplicarOcultacao(proprio);
  SpreadsheetApp.flush();

  var msg = '✅ Concluído.\n';
  var ocultadas = ABAS_OCULTAS.filter(function(n) {
    var a = proprio.getSheetByName(n);
    return a && a.isSheetHidden();
  });
  if (ocultadas.length) msg += 'Ocultas: ' + ocultadas.join(', ');
  SpreadsheetApp.getUi().alert(msg);
}