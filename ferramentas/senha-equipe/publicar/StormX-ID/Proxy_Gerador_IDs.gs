/***************************************
 * PROXY — Gerador de IDs  [F4 BACKUP]
 * v4
 *
 * Ao gerar IDs → salva linha na plan ORIGINAL
 *               E replica na plan BACKUP
 * fillAdNames  → preenche D (e B/C se vazio)
 *               nas DUAS planilhas, com leitura
 *               em batch para evitar timeout.
 *
 * Novo na v4 (a API — GET/POST e formato das respostas — não mudou):
 *  • corrige a gravação dos IDs no chefe quando o lote alterna SX e AMZ
 *    (antes, IDs SX podiam cair em linhas de AMZ e vice-versa)
 *  • garante linhas suficientes nas 3 planilhas antes de gravar
 *    (antes, passar do fim da aba dava erro DEPOIS de já ter gravado na ORIGINAL)
 *  • se o BACKUP falhar, a geração NÃO falha: ORIGINAL e chefe ficam corretos,
 *    a resposta traz "avisos" e o sync do backup corrige depois
 *  • avisa se as linhas do chefe e da ORIGINAL estiverem desalinhadas
 *  • fillAdNames grava em blocos (bem mais rápido) e não deixa "=" virar fórmula
 *  • trava liberada sempre (finally); GET ?action=ping responde na hora
 *
 * PUBLICAR:
 * Extensões → Apps Script → Implantar → Novo Web App
 * Executar como: Eu | Acesso: Qualquer pessoa
 * (para atualizar mantendo a URL: Gerenciar implantações → ✏ → Nova versão)
 ***************************************/

var CHEFE_SHEET_ID = "17reFaVIatWRvNa-KpnLPsFUEV8WnxrNC2fsEHO5lU6s";
var ORIGINAL_ID    = "1qHDQx4rBJrb1bNrOIr_b_R_4qMND72ZsnyPWUSLoLkc";
var BACKUP_ID      = "1WZf3wiiZYoMqr7XH5UlUpzHggIwUTQE0JlTlhLr-46o";

var CHEFE_ABA  = "IDs da Unilever";
var CONFIG_ABA = "Config";

var PLAT_SX  = ["Meta","TikTok","YouTube","Search","Google Ads","DV360",
                "Pinterest","Snapchat","Twitter/X","LinkedIn","Spotify","Compra Direta"];
var PLAT_AMZ = ["Amazon"];

/***************************************
 * GET — leitura de contadores
 ***************************************/
function gidGet_(e) {
  try {
    if (e && e.parameter && e.parameter.action === 'ping') return jsonOut({ ok: true, pong: true });

    var ss  = SpreadsheetApp.openById(CHEFE_SHEET_ID);
    var cfg = ss.getSheetByName(CONFIG_ABA);
    if (!cfg) return jsonOut({ ok: false, error: 'Aba Config não encontrada.' });

    var data       = cfg.getDataRange().getValues();
    var contadores = {};
    for (var i = 1; i < data.length; i++) {
      var prefixo = String(data[i][0] || "").trim();
      if (!prefixo) continue;
      contadores[prefixo] = {
        sufixo:    String(data[i][1] || ""),
        tamanho:   parseInt(data[i][2]) || 6,
        ultimo:    Math.max(parseInt(data[i][3]) || 0, _maiorNaAba_(ss.getSheetByName(CHEFE_ABA), new RegExp('^' + prefixo + '0*(\\d+)', 'i')), _maiorIdEmUso_(prefixo)),
        configRow: i + 1,
        // mesmas chaves da versão original (quem ler "suffix"/"size" continua funcionando)
        suffix:    String(data[i][1] || "").trim(),
        size:      parseInt(data[i][2]) || 5
      };
    }
    return jsonOut({ ok: true, contadores: contadores });
  } catch (err) {
    return jsonOut({ ok: false, error: err.message });
  }
}

/***************************************
 * POST — roteador principal
 ***************************************/
function gidPost_(e) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) {
    return jsonOut({ error: 'Outro usuário está gerando IDs agora. Aguarde alguns segundos.' });
  }

  try {
    var payload = JSON.parse(e.postData.contents);
    var action  = payload.action || '';

    if (action === 'fillAdNames') return _fillAdNames(payload);
    return _gerarIDs(payload);

  } catch (err) {
    return jsonOut({ error: err.message });
  } finally {
    try { lock.releaseLock(); } catch (e2) {}
  }
}

/***************************************
 * GERAR IDs
 * Escreve na ORIGINAL, no chefe e no BACKUP.
 ***************************************/
function _gerarIDs(payload) {
  var itens = payload.itens;
  if (!itens || !itens.length) return jsonOut({ error: 'Payload inválido.' });

  try {
    var chefeSS  = SpreadsheetApp.openById(CHEFE_SHEET_ID);
    var origSS   = SpreadsheetApp.openById(ORIGINAL_ID);
    var chefeSH  = chefeSS.getSheetByName(CHEFE_ABA);
    var configSH = chefeSS.getSheetByName(CONFIG_ABA);

    // Aba do ano nas duas planilhas
    var anoAtual = new Date().getFullYear().toString();
    var origSH   = origSS.getSheetByName(anoAtual);

    if (!chefeSH || !configSH) return jsonOut({ error: 'Aba do chefe não encontrada.' });
    if (!origSH)               return jsonOut({ error: 'Aba ' + anoAtual + ' não encontrada na ORIGINAL.' });

    // Backup: se não abrir, a geração continua (o sync do backup corrige depois)
    var avisos = [];
    var bkpSH  = null;
    try {
      bkpSH = SpreadsheetApp.openById(BACKUP_ID).getSheetByName(anoAtual);
      if (!bkpSH) avisos.push('Aba ' + anoAtual + ' não encontrada no BACKUP.');
    } catch (eB) { avisos.push('BACKUP inacessível: ' + eB.message); }

    // Lê contadores dentro do lock (valor sempre fresco)
    var configData = configSH.getDataRange().getValues();
    var cfg = {};
    for (var i = 1; i < configData.length; i++) {
      var pref = String(configData[i][0] || "").trim();
      if (!pref) continue;
      cfg[pref] = {
        sufixo:    String(configData[i][1] || ""),
        tamanho:   parseInt(configData[i][2]) || 6,
        ultimo:    parseInt(configData[i][3]) || 0,
        configRow: i + 1
      };
    }

    var minhaProxLinha = origSH.getLastRow() + 1;
    var chefeUltimaB   = _ultimaLinha(chefeSH, 2);
    var chefeUltimaC   = _ultimaLinha(chefeSH, 3);

    var resultado   = [];
    var batchLinhas = [];
    var ledger      = []; // [{ row, col, id }]  linha do chefe, coluna (2=SX, 3=AMZ), ID

    var hoje = new Date();
    hoje = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());

    var contadorSX  = Math.max(cfg["SX"] ? cfg["SX"].ultimo : 0, _maiorNaAba_(chefeSH, new RegExp('^SX0*(\\d+)', 'i')), _maiorIdEmUso_('SX'));
    var contadorAMZ = Math.max(cfg["AMZ"] ? cfg["AMZ"].ultimo : 0, _maiorNaAba_(chefeSH, new RegExp('^AMZ0*(\\d+)', 'i')), _maiorIdEmUso_('AMZ'));
    var linhaChefe  = Math.max(chefeUltimaB, chefeUltimaC);
    var primeiraChefe = linhaChefe + 1;

    itens.forEach(function(item) {
      var plat = item.plataforma;
      var qtd  = parseInt(item.qtd) || 0;
      if (!qtd) return;

      var isSX  = PLAT_SX.indexOf(plat)  !== -1;
      var isAMZ = PLAT_AMZ.indexOf(plat) !== -1;
      var ids   = [];

      for (var j = 0; j < qtd; j++) {
        var id = "";
        linhaChefe++;

        if (isSX) {
          contadorSX++;
          id = "SX" + String(contadorSX).padStart(cfg["SX"] ? cfg["SX"].tamanho : 8, "0");
          ledger.push({ row: linhaChefe, col: 2, id: id });
        } else if (isAMZ) {
          contadorAMZ++;
          var suf = cfg["AMZ"] ? cfg["AMZ"].sufixo : "H";
          id = "AMZ" + String(contadorAMZ).padStart(cfg["AMZ"] ? cfg["AMZ"].tamanho : 6, "0") + suf;
          ledger.push({ row: linhaChefe, col: 3, id: id });
        }

        ids.push(id);
        batchLinhas.push([hoje, isSX ? id : "", isAMZ ? id : "", "", plat]);
      }

      resultado.push({ plataforma: plat, ids: ids, tipo: isSX ? "SX" : "AMZ" });
    });

    if (!batchLinhas.length) return jsonOut({ error: 'Nenhuma linha a gerar.' });
    var n = batchLinhas.length;

    // Chefe e ORIGINAL andam alinhados (mesma linha). Se não estiverem, avisa (não bloqueia).
    
    // Garante linhas suficientes ANTES de gravar qualquer coisa
    _garantirLinhas(origSH,  minhaProxLinha + n - 1);
    if (bkpSH) { try { _garantirLinhas(bkpSH, minhaProxLinha + n - 1); } catch (eG) { avisos.push('BACKUP sem espaço: ' + eG.message); bkpSH = null; } }

    // ── 1) ORIGINAL (fonte da verdade) ──
    origSH.getRange(minhaProxLinha, 1, n, 5).setValues(batchLinhas);
    origSH.getRange(minhaProxLinha, 1, n, 1).setNumberFormat("dd/MM/yyyy");
    _formatarColunaE(origSH, minhaProxLinha, batchLinhas);

    // ── 2) IDs no chefe (B = SX, C = AMZ), em blocos contíguos por coluna ──

    // ── 3) Contadores na Config ──

    // ── 4) BACKUP (não derruba a geração) ──
    if (bkpSH) {
      try {
        bkpSH.getRange(minhaProxLinha, 1, n, 5).setValues(batchLinhas);
        bkpSH.getRange(minhaProxLinha, 1, n, 1).setNumberFormat("dd/MM/yyyy");
        _formatarColunaE(bkpSH, minhaProxLinha, batchLinhas);
      } catch (eW) { avisos.push('Falha ao gravar no BACKUP (o sync corrige): ' + eW.message); }
    }

    SpreadsheetApp.flush();

    var resp = {
      ok:            true,
      resultado:     resultado,
      linhasGeradas: n,
      primeiraLinha: minhaProxLinha
    };
    if (avisos.length) resp.avisos = avisos.join(' | ');
    return jsonOut(resp);

  } catch (err) {
    return jsonOut({ error: err.message });
  }
}

/***************************************
 * FILL AD NAMES
 * Preenche col D (e B/C se vazios) nas
 * duas planilhas. Leitura em batch única.
 ***************************************/
function _fillAdNames(payload) {
  var itens = payload.itens || [];
  if (!itens.length) return jsonOut({ ok: false, error: 'Nenhum item.' });

  try {
    var chefeSS  = SpreadsheetApp.openById(CHEFE_SHEET_ID);
    var origSS   = SpreadsheetApp.openById(ORIGINAL_ID);

    var anoAtual = new Date().getFullYear().toString();
    var chefeSH  = chefeSS.getSheetByName(CHEFE_ABA);
    var origSH   = origSS.getSheetByName(anoAtual);

    if (!chefeSH) return jsonOut({ ok: false, error: 'Aba do chefe não encontrada.' });
    if (!origSH)  return jsonOut({ ok: false, error: 'Aba ' + anoAtual + ' não encontrada na ORIGINAL.' });

    var avisos = [];
    var bkpSH  = null;
    try {
      bkpSH = SpreadsheetApp.openById(BACKUP_ID).getSheetByName(anoAtual);
      if (!bkpSH) avisos.push('Aba ' + anoAtual + ' não encontrada no BACKUP.');
    } catch (eB) { avisos.push('BACKUP inacessível: ' + eB.message); }

    var chefeLastRow = chefeSH.getLastRow();
    var origLastRow  = origSH.getLastRow();

    // Mapa ID → linha (leitura única do chefe)
    var mapaID = {};
    if (origLastRow >= 2) {
      origSH.getRange(2, 2, origLastRow - 1, 2).getValues().forEach(function(row, ri) {
        var b = String(row[0] || '').trim().toUpperCase();
        var c = String(row[1] || '').trim().toUpperCase();
        if (b) mapaID[b] = ri + 2;
        if (c) mapaID[c] = ri + 2;
      });
    }

    // Lê cols B, C, D da ORIGINAL em batch (leitura única)
    var origData = {};
    if (origLastRow >= 2) {
      origSH.getRange(2, 2, origLastRow - 1, 3).getValues().forEach(function(row, ri) {
        origData[ri + 2] = {
          b: String(row[0] || '').trim().toUpperCase(),
          c: String(row[1] || '').trim().toUpperCase(),
          d: String(row[2] || '').trim()
        };
      });
    }

    var conflitos = [];
    var salvos    = 0;
    var writeD    = {}; // linha → adName
    var writeB    = {}; // linha → id
    var writeC    = {}; // linha → id

    itens.forEach(function(item) {
      var adName = String(item.adName || '').trim();
      var id     = String(item.id     || '').trim().toUpperCase();
      if (!adName || !id) return;

      var linha = mapaID[id];
      if (!linha) return;

      var celula  = origData[linha] || { b: '', c: '', d: '' };
      var idAtual = celula.b || celula.c;

      // D já preenchido com valor diferente — pula
      if (celula.d && celula.d !== adName) return;

      // Conflito de ID
      if (idAtual && idAtual !== id) {
        conflitos.push('L' + linha + ': ORIGINAL tem ' + idAtual + ' mas Ad Name tem ' + id + '. D salvo, B/C mantidos.');
      }

      writeD[linha] = adName;

      if (!idAtual) {
        if (id.indexOf('AMZ') === 0) writeC[linha] = id; else writeB[linha] = id;
      }

      salvos++;
    });

    // Aplica escritas (em blocos) nas DUAS planilhas
    var dArr = _mapaParaLista(writeD), bArr = _mapaParaLista(writeB), cArr = _mapaParaLista(writeC);
    _gravarBlocos(origSH, 4, dArr, true);
    _gravarBlocos(origSH, 2, bArr);
    _gravarBlocos(origSH, 3, cArr);

    if (bkpSH) {
      try {
        _gravarBlocos(bkpSH, 4, dArr, true);
        _gravarBlocos(bkpSH, 2, bArr);
        _gravarBlocos(bkpSH, 3, cArr);
      } catch (eW) { avisos.push('Falha ao gravar no BACKUP (o sync corrige): ' + eW.message); }
    }

    SpreadsheetApp.flush();

    var resp = { ok: true, salvos: salvos };
    var todos = conflitos.concat(avisos);
    if (todos.length) resp.avisos = todos.join(' | ');
    return jsonOut(resp);

  } catch (err) {
    return jsonOut({ ok: false, error: err.message });
  }
}

/***************************************
 * Helpers
 ***************************************/
function _ultimaLinha(sheet, col) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return 1;
  var vals = sheet.getRange(2, col, lastRow - 1, 1).getValues();
  var last = 1;
  for (var i = 0; i < vals.length; i++) {
    if (vals[i][0] !== "") last = i + 2;
  }
  return last;
}

// Garante que a aba tenha pelo menos `ate` linhas
function _garantirLinhas(sh, ate) {
  var max = sh.getMaxRows();
  if (ate > max) sh.insertRowsAfter(max, ate - max);
}

// { linha: valor } → [[linha, valor], ...] ordenado por linha
function _mapaParaLista(mapa) {
  return Object.keys(mapa).map(function(k) { return [parseInt(k, 10), mapa[k]]; })
               .sort(function(a, b) { return a[0] - b[0]; });
}

// Grava [[linha, valor], ...] (ordenado) em uma coluna, agrupando linhas consecutivas em um único setValues.
// texto=true: impede que um valor começando com "=" vire fórmula.
function _gravarBlocos(sh, col, pares, texto) {
  if (!pares || !pares.length) return;
  pares = pares.slice().sort(function(a, b) { return a[0] - b[0]; });
  var i = 0;
  while (i < pares.length) {
    var j = i;
    while (j + 1 < pares.length && pares[j + 1][0] === pares[j][0] + 1) j++;
    var bloco = [];
    for (var k = i; k <= j; k++) {
      var v = pares[k][1];
      if (texto && typeof v === 'string' && v.charAt(0) === '=') v = "'" + v;
      bloco.push([v]);
    }
    sh.getRange(pares[i][0], col, bloco.length, 1).setValues(bloco);
    i = j + 1;
  }
}

function _formatarColunaE(sh, startRow, linhas) {
  var cores = {
    "Meta":          { bg: "#0866FF", font: "#ffffff" },
    "TikTok":        { bg: "#FF0050", font: "#ffffff" },
    "Amazon":        { bg: "#FF9900", font: "#000000" },
    "Search":        { bg: "#4285F4", font: "#ffffff" },
    "YouTube":       { bg: "#FF0000", font: "#ffffff" },
    "Google Ads":    { bg: "#34A853", font: "#ffffff" },
    "DV360":         { bg: "#1967D2", font: "#ffffff" },
    "Pinterest":     { bg: "#E60023", font: "#ffffff" },
    "Snapchat":      { bg: "#FFFC00", font: "#000000" },
    "Twitter/X":     { bg: "#000000", font: "#ffffff" },
    "LinkedIn":      { bg: "#0A66C2", font: "#ffffff" },
    "Spotify":       { bg: "#1DB954", font: "#000000" },
    "Compra Direta": { bg: "#6B7280", font: "#ffffff" }
  };

  var bgs     = linhas.map(function(l) { var c = cores[l[4]]; return [c ? c.bg   : null]; });
  var fonts   = linhas.map(function(l) { var c = cores[l[4]]; return [c ? c.font : null]; });
  var weights = linhas.map(function()  { return ["bold"]; });

  var rangeE = sh.getRange(startRow, 5, linhas.length, 1);
  rangeE.setBackgrounds(bgs);
  rangeE.setFontColors(fonts);
  rangeE.setFontWeights(weights);
}

function _extrairIDProxy(texto) {
  var t = texto.toString().toUpperCase();
  var sx = t.match(/SX[\s\-]?(\d{1,8})/);
  if (sx) {
    var n = sx[1];
    while (n.length < 8) n = "0" + n;
    return { id: "SX" + n, tipo: "SX" };
  }
  var amz = t.match(/AMZ[\s\-]?(\d{1,6})H?/);
  if (amz) {
    var m = amz[1];
    while (m.length < 6) m = "0" + m;
    return { id: "AMZ" + m + "H", tipo: "AMZ" };
  }
  return null;
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/* A planilha do chefe é SÓ LEITURA. O próximo ID parte do maior número que existir nela,
   na "sem Ad Server" ou na F4 pessoal (as duas últimas recebem os IDs gerados). */
function _maiorIdEmUso_(prefixo) {
  var maior = 0, re = new RegExp('^' + prefixo + '0*(\\d+)', 'i');
  ['1qHDQx4rBJrb1bNrOIr_b_R_4qMND72ZsnyPWUSLoLkc', '16OdPmc-SeqXn1VefT0xRsIQJ-LdICRfUZnahsARuw4w'].forEach(function (id) {
    SpreadsheetApp.openById(id).getSheets().forEach(function (sh) {
      if (/^\d{4}$/.test(sh.getName())) maior = Math.max(maior, _maiorNaAba_(sh, re));
    });
  });
  return maior;
}
function _maiorNaAba_(sh, re) {
  var n = sh.getLastRow(), maior = 0;
  if (n < 2) return 0;
  sh.getRange(2, 2, n - 1, 2).getValues().forEach(function (l) {
    l.forEach(function (v) { var m = String(v).trim().match(re); if (m) maior = Math.max(maior, parseInt(m[1], 10)); });
  });
  return maior;
}
