/***************************************
 * 🚀 ID - SX e AMZ | V3 — espelho completo da Original + HUB
 * Planilha BACKUP — 1WZf3wiiZYoMqr7XH5UlUpzHggIwUTQE0JlTlhLr-46o
 * b4: lista de plataformas validadas e proteção de aba iguais às da Original
 ***************************************/

// Plataformas com validação completa de ID
const PLATAFORMAS_VALIDADAS = [
  "Amazon",
  "Band",
  "BeReal",
  "Bluesky",
  "CTV / OTT",
  "ChatGPT",
  "Compra Direta",
  "DV360",
  "Discord",
  "Display",
  "Facebook",
  "Globo",
  "Google Ads",
  "Instagram",
  "Kick",
  "Kwai",
  "LinkedIn",
  "Meta",
  "Outbrain",
  "Pinterest",
  "Programmatic",
  "Record",
  "Reddit",
  "Rumble",
  "SBT",
  "Search",
  "Snapchat",
  "Spotify",
  "Taboola",
  "Telegram",
  "Terra",
  "Threads",
  "TikTok",
  "Triller",
  "Twitch",
  "Twitter/X",
  "UOL",
  "YouTube"
];

// Colunas protegidas (A=1, B=2, C=3, E=5)
const COLUNAS_PROTEGIDAS = [1, 2, 3, 5];

/***************************************
 * 📋 MENU
 ***************************************/
function onOpen() {
  const ui = SpreadsheetApp.getUi();

  // 🧱 Menu 1: Criar Linhas — operação do dia a dia
  ui.createMenu("🧱 Criar Linhas")
    .addItem("📘 Meta",            "criarLinhasMeta")
    .addItem("🎵 TikTok",          "criarLinhasTikTok")
    .addItem("▶️ YouTube",         "criarLinhasYouTube")
    .addItem("📦 Amazon",          "criarLinhasAmazon")
    .addItem("🔍 Search",          "criarLinhasSearch")
    .addSeparator()
    .addItem("🅰️ Google Ads",      "criarLinhasGoogleAds")
    .addItem("🖥️ DV360",           "criarLinhasDV360")
    .addItem("🤝 Compra Direta",   "criarLinhasCompraDireta")
    .addSeparator()
    .addItem("💼 LinkedIn",        "criarLinhasLinkedIn")
    .addItem("📌 Pinterest",       "criarLinhasPinterest")
    .addItem("👻 Snapchat",        "criarLinhasSnapchat")
    .addItem("🎧 Spotify",         "criarLinhasSpotify")
    .addItem("✖️ Twitter/X",       "criarLinhasTwitterX")
    .addSeparator()
    .addItem("📝 Planejamento Livre", "planejamentoLivre")
    .addToUi();

  // ⚙️ Menu 2: Ferramentas — sync de IDs, diagnóstico, limpeza
  ui.createMenu("⚙️ Ferramentas")
    .addItem("🆔 Gerar IDs SX",          "syncGerarSX")
    .addItem("🆔 Gerar IDs AMZ",         "syncGerarAMZ")
    .addItem("🔧 Diagnóstico de acesso", "diagnosticarAcessoChefe")
    .addSeparator()
    .addItem("🧹 Limpar linhas em excesso", "limparLinhasExtras")
    .addToUi();

  // 🔄 Menu 3: Sync HUB — sync com a planilha Original + HUB Consolidado
  ui.createMenu("🔄 Sync HUB")
    .addItem("🔄 Sincronizar aba da Original agora", "sincronizarAbaDoOriginal")
    .addSeparator()
    .addItem("⏱ Ativar verificação automática (5min)", "instalarTriggerSync")
    .addItem("⏹ Desativar verificação automática",      "removerTriggerSync")
    .addSeparator()
    .addItem("ℹ Ver status do HUB",                       "verStatusHub")
    .addItem("📜 Abrir log do sync (aba oculta)",         "abrirLog")
    .addSeparator()
    .addItem("🔍 Diagnóstico de performance (esta planilha)", "diagnosticarPerformance")
    .addItem("🔍 Diagnóstico de performance (Original)",      "diagnosticarPerformanceOriginal")
    .addItem("🧹 Reduzir linhas vazias (Original)",            "reduzirLinhasVaziasOriginal")
    .addToUi();

  // 🔒 Menu 4: Administração — configuração e manutenção pontual
  ui.createMenu("🔒 Administração")
    .addItem("🛡️ Configurar proteções",      "configurarProtecoes")
    .addItem("⏰ Criar trigger limpeza diária", "criarTriggerLimpezaDiaria")
    .addSeparator()
    .addItem("📅 Corrigir formato coluna A",   "corrigirFormatoA")
    .addItem("🎨 Reformatar coluna E",         "reformatarColunaE")
    .addItem("🔄 Reprocessar IDs",             "reprocessarIDs")
    .addToUi();
}

/***************************************
 * 📏 GESTÃO DE TAMANHO DA PLANILHA
 ***************************************/

// Garante que existam pelo menos `qtd` linhas livres a partir de `startRow`.
// Se não houver, insere as linhas que faltarem no final da planilha.
function garantirLinhasDisponiveis(sh, startRow, qtd) {
  const necessario = startRow + qtd - 1;
  const maxRows    = sh.getMaxRows();
  if (necessario > maxRows) {
    sh.insertRowsAfter(maxRows, necessario - maxRows);
  }
}

// --- Lógica central, sem UI (usada pelas versões manual e automática) ---
// Retorna info sobre o que foi feito, ou null se não havia nada a limpar.
function _limparLinhasExtrasCore(sh, buffer) {
  const lastRow = sh.getLastRow();
  const maxRows = sh.getMaxRows();
  const manter  = lastRow + buffer;

  if (maxRows <= manter) return null;

  sh.deleteRows(manter + 1, maxRows - manter);

  return { de: maxRows, para: sh.getMaxRows(), lastRow, buffer };
}

// --- Versão MANUAL (menu) ---
function limparLinhasExtras(buffer = 10) {
  const sh = SpreadsheetApp.getActiveSheet();
  const ui = SpreadsheetApp.getUi();

  const resultado = _limparLinhasExtrasCore(sh, buffer);

  if (!resultado) {
    ui.alert("Nada a limpar. A planilha já está dentro do limite (" + (sh.getLastRow() + buffer) + " linhas).");
    return;
  }

  ui.alert(
    "Limpeza concluída",
    `Planilha reduzida de ${resultado.de} para ${resultado.para} linhas ` +
    `(${resultado.lastRow} com dados + ${resultado.buffer} de buffer).\n\n` +
    `Se você usa "configurarProtecoes", rode-a novamente para garantir que ` +
    `as proteções cubram corretamente as novas linhas que forem criadas.`,
    ui.ButtonSet.OK
  );
}

// --- Versão AUTOMÁTICA (gatilho diário, sem UI) ---
// Roda às 5h. Se a planilha foi editada nos últimos `minutosSeguranca`
// minutos, pula a execução por segurança (evita rodar em cima de alguém
// trabalhando de madrugada).
function limparLinhasExtrasAutomatico() {
  const buffer          = 10;
  const minutosSeguranca = 10;

  const props      = PropertiesService.getDocumentProperties();
  const ultimaEdit = Number(props.getProperty("ULTIMA_EDICAO_TS") || 0);
  const agora      = Date.now();

  if (ultimaEdit && (agora - ultimaEdit) < minutosSeguranca * 60 * 1000) {
    Logger.log("Limpeza automática pulada: edição recente detectada (" + new Date(ultimaEdit) + ").");
    return;
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(new Date().getFullYear().toString()); // aba do ano (e não "a ativa", que no gatilho é imprevisível)
  if (!sh) { Logger.log("Limpeza automática: aba do ano não encontrada."); return; }

  // Esta planilha é ESPELHO da Original: cortar linhas aqui a deixaria diferente da Original e o sync recopiaria tudo.
  // A limpeza de linhas vazias deve ser feita na Original (menu "🧹 Reduzir linhas vazias (Original)").
  try {
    if (SpreadsheetApp.openById(ORIGEM_ID).getSheetByName(sh.getName())) {
      Logger.log("Limpeza automática: aba espelhada da Original — nada a fazer aqui.");
      return;
    }
  } catch (e) { /* sem acesso à Original: segue com a limpeza local */ }

  try {
    const resultado = _limparLinhasExtrasCore(sh, buffer);
    if (resultado) {
      Logger.log(
        `Limpeza automática: ${resultado.de} -> ${resultado.para} linhas ` +
        `(${resultado.lastRow} com dados + ${resultado.buffer} de buffer).`
      );
    } else {
      Logger.log("Limpeza automática: nada a fazer.");
    }
  } catch (err) {
    Logger.log("Erro na limpeza automática: " + err);
    // Opcional: descomente para receber e-mail em caso de erro
    // MailApp.sendEmail(Session.getEffectiveUser().getEmail(), "Erro na limpeza automática", String(err));
  }
}

// --- Setup do gatilho diário (rodar UMA VEZ manualmente) ---
function criarTriggerLimpezaDiaria() {
  // Remove gatilhos antigos da mesma função para não duplicar
  ScriptApp.getProjectTriggers().forEach(t => {
    if (t.getHandlerFunction() === "limparLinhasExtrasAutomatico") {
      ScriptApp.deleteTrigger(t);
    }
  });

  ScriptApp.newTrigger("limparLinhasExtrasAutomatico")
    .timeBased()
    .atHour(5)
    .everyDays(1)
    .create();

  SpreadsheetApp.getUi().alert("Gatilho diário criado: limpeza automática às 5h.");
}

/***************************************
 * 🧱 CRIAÇÃO DE LINHAS
 ***************************************/
function criarLinhasPorPlataforma(plataforma) {
  const sh  = SpreadsheetApp.getActiveSheet();
  const ui  = SpreadsheetApp.getUi();

  const response = ui.prompt("Quantas linhas deseja criar para " + plataforma + "?");
  if (response.getSelectedButton() !== ui.Button.OK) return;

  const qtd = parseInt(response.getResponseText(), 10);
  if (isNaN(qtd) || qtd <= 0) return;

  const startRow = sh.getLastRow() + 1;
  garantirLinhasDisponiveis(sh, startRow, qtd);
  const hoje     = hojeData();
  const cor      = getCorPlataforma(plataforma);

  const linhas = Array(qtd).fill(null).map(() => [hoje, "", "", "", plataforma]);
  sh.getRange(startRow, 1, qtd, 5).setValues(linhas);
  sh.getRange(startRow, 1, qtd, 1).setNumberFormat("dd/MM/yyyy");

  const rangeE = sh.getRange(startRow, 5, qtd, 1);
  rangeE.setFontWeight("bold");
  if (cor) {
    rangeE.setBackground(cor.bg);
    rangeE.setFontColor(cor.font);
  }
}

function criarLinhasAmazon()       { criarLinhasPorPlataforma("Amazon");        }
function criarLinhasMeta()         { criarLinhasPorPlataforma("Meta");          }
function criarLinhasTikTok()       { criarLinhasPorPlataforma("TikTok");        }
function criarLinhasYouTube()      { criarLinhasPorPlataforma("YouTube");       }
function criarLinhasSearch()       { criarLinhasPorPlataforma("Search");        }
function criarLinhasGoogleAds()    { criarLinhasPorPlataforma("Google Ads");    }
function criarLinhasDV360()        { criarLinhasPorPlataforma("DV360");         }
function criarLinhasPinterest()    { criarLinhasPorPlataforma("Pinterest");     }
function criarLinhasSnapchat()     { criarLinhasPorPlataforma("Snapchat");      }
function criarLinhasTwitterX()     { criarLinhasPorPlataforma("Twitter/X");     }
function criarLinhasLinkedIn()     { criarLinhasPorPlataforma("LinkedIn");      }
function criarLinhasSpotify()      { criarLinhasPorPlataforma("Spotify");       }
function criarLinhasCompraDireta() { criarLinhasPorPlataforma("Compra Direta"); }

/***************************************
 * 🔥 PLANEJAMENTO LIVRE
 ***************************************/
function planejamentoLivre() {
  const sh  = SpreadsheetApp.getActiveSheet();
  const ui  = SpreadsheetApp.getUi();

  const response = ui.prompt("Cole os dados (um por linha ou separado por espaço)");
  if (response.getSelectedButton() !== ui.Button.OK) return;

  const texto = response.getResponseText();
  if (!texto) return;

  const tokens = texto.split(/[\n\r\s]+/).filter(t => t.trim() !== "");
  if (!tokens.length) return;

  const hoje     = hojeData();
  const startRow = sh.getLastRow() + 1;
  const n        = tokens.length;

  garantirLinhasDisponiveis(sh, startRow, n);

  const linhas = tokens.map(t => {
    const p = normalizarPlataforma(t);
    return [hoje, "", "", "", p || t];
  });
  sh.getRange(startRow, 1, n, 5).setValues(linhas);
  sh.getRange(startRow, 1, n, 1).setNumberFormat("dd/MM/yyyy");

  // Monta as 3 colunas de formatação (bg, font, weight) de uma vez
  const bgs     = new Array(n);
  const fonts   = new Array(n);
  const weights = new Array(n);

  linhas.forEach((l, i) => {
    const p   = normalizarPlataforma(l[4]);
    const cor = p ? getCorPlataforma(p) : null;
    bgs[i]     = [cor ? cor.bg   : null];
    fonts[i]   = [cor ? cor.font : null];
    weights[i] = ["bold"];
  });

  const rangeE = sh.getRange(startRow, 5, n, 1);
  rangeE.setBackgrounds(bgs);
  rangeE.setFontColors(fonts);
  rangeE.setFontWeights(weights);
}

/***************************************
 * ⚡ ON EDIT (versão em lote)
 ***************************************/
function onEdit(e) {
  // Registra o momento da última edição (usado pelo seguro da limpeza automática)
  PropertiesService.getDocumentProperties().setProperty("ULTIMA_EDICAO_TS", String(Date.now()));

  const col     = e.range.getColumn();
  const lastCol = e.range.getLastColumn();

  if (lastCol < 4 || col > 5) return;

  const sh       = e.range.getSheet();
  const rowStart = e.range.getRow();
  const numRows  = e.range.getNumRows();

  // Leitura única dos valores A:E
  const values = sh.getRange(rowStart, 1, numRows, 5).getValues();

  // Matrizes de saída (null = "não altera, mantém o que já está")
  const colA_val = new Array(numRows).fill(null);

  const colB_val = new Array(numRows).fill(null);
  const colC_val = new Array(numRows).fill(null);
  const colBC_bg = new Array(numRows).fill(null); // [bgB, bgC] ou null

  const colE_val    = new Array(numRows).fill(null);
  const colE_bg     = new Array(numRows).fill(null);
  const colE_font   = new Array(numRows).fill(null);
  const colE_weight = new Array(numRows).fill(null);
  const colE_note   = new Array(numRows).fill(null);

  let precisaFormatA  = false;
  let algumBC         = false;

  const linhasConflito = new Set();
  const idCache         = {}; // evita recalcular escreverID() duas vezes

  /***** Passo 1: detectar conflitos de ID protegido *****/
  if (col <= 4 && lastCol >= 4) {
    const conflitosRows = [];

    for (let i = 0; i < numRows; i++) {
      const B          = String(values[i][1] || "").trim();
      const C          = String(values[i][2] || "").trim();
      const D          = String(values[i][3] || "").trim();
      const E          = String(values[i][4] || "").trim();
      const plataforma = normalizarPlataforma(E);

      if ((!B && !C) || !plataforma || !D) continue;

      const resultado = escreverID(plataforma, D);
      idCache[i] = resultado;

      const mudariaB = resultado.B && resultado.B !== B;
      const mudariaC = resultado.C && resultado.C !== C;

      if (mudariaB || mudariaC) {
        conflitosRows.push(rowStart + i);
        linhasConflito.add(i);
      }
    }

    if (conflitosRows.length > 0) {
      SpreadsheetApp.getUi().alert(
        "⚠️ ID protegido",
        `O novo Ad Name nas linhas ${conflitosRows.join(", ")} geraria um ID diferente do já registrado.\n\nO ID original foi mantido. D foi atualizado normalmente.`,
        SpreadsheetApp.getUi().ButtonSet.OK
      );
    }
  }

  /***** Passo 2: montar matrizes de saída *****/
  for (let i = 0; i < numRows; i++) {
    const A = values[i][0];
    const D = String(values[i][3] || "").trim();
    const E = String(values[i][4] || "").trim();

    const plataforma = normalizarPlataforma(E);

    // E preenchido, mas inválido
    if (E && !plataforma) {
      const sugestao = sugerirPlataforma(E);
      colE_bg[i]     = "#dc2626";
      colE_font[i]   = "#ffffff";
      colE_weight[i] = "bold";
      colE_note[i]   = sugestao
        ? "Plataforma inválida. Sugestão: " + sugestao
        : "Plataforma inválida";
      colB_val[i] = "";
      colC_val[i] = "";
      continue;
    }

    // E vazio: limpa qualquer formatação residual deixada por uma
    // plataforma anterior (corrige bug de "célula suja")
    if (!plataforma) {
      colE_bg[i]     = "";
      colE_font[i]   = "";
      colE_weight[i] = "normal";
      colE_note[i]   = "";
      continue;
    }

    // E válido -> normaliza + colore
    colE_val[i]    = plataforma;
    colE_weight[i] = "bold";
    colE_note[i]   = "";
    const cor = getCorPlataforma(plataforma);
    colE_bg[i]   = cor ? cor.bg   : "";
    colE_font[i] = cor ? cor.font : "";

    // Data automática na coluna A
    if (!A) {
      colA_val[i]    = hojeData();
      precisaFormatA = true;
    }

    // ID em B/C (reaproveita cálculo do Passo 1 quando existir)
    if (D && !linhasConflito.has(i)) {
      const resultado = idCache[i] || escreverID(plataforma, D);
      colB_val[i] = resultado.B;
      colC_val[i] = resultado.C;
      colBC_bg[i] = [resultado.fundoB || "", resultado.fundoC || ""];
      algumBC = true;
    }
  }

  _flushWrites(sh, rowStart, numRows, values, {
    colA_val, colB_val, colC_val, colBC_bg,
    colE_val, colE_bg, colE_font, colE_weight, colE_note,
    precisaFormatA
  });

  if (algumBC) destacarDuplicados(sh);
}

/***************************************
 * 🔧 FLUSH (escritas em lote)
 ***************************************/
function _flushWrites(sh, rowStart, numRows, values, m) {
  const {
    colA_val, colB_val, colC_val, colBC_bg,
    colE_val, colE_bg, colE_font, colE_weight, colE_note,
    precisaFormatA
  } = m;

  // --- Coluna A (data) ---
  const algumA = colA_val.some(v => v !== null);
  if (algumA) {
    const matrizA = colA_val.map((v, i) => [v !== null ? v : values[i][0]]);
    const rangeA  = sh.getRange(rowStart, 1, numRows, 1);
    rangeA.setValues(matrizA);
    if (precisaFormatA) rangeA.setNumberFormat("dd/MM/yyyy");
  }

  // --- Colunas B e C (valor + fundo) ---
  const algumBC = colB_val.some(v => v !== null) || colC_val.some(v => v !== null);
  if (algumBC) {
    const rangeBC   = sh.getRange(rowStart, 2, numRows, 2);
    const bgAtualBC = rangeBC.getBackgrounds();

    const matrizValBC = new Array(numRows);
    const matrizBgBC  = new Array(numRows);

    for (let i = 0; i < numRows; i++) {
      matrizValBC[i] = [
        colB_val[i] !== null ? colB_val[i] : values[i][1],
        colC_val[i] !== null ? colC_val[i] : values[i][2]
      ];
      matrizBgBC[i] = colBC_bg[i] !== null ? colBC_bg[i] : bgAtualBC[i];
    }

    rangeBC.setValues(matrizValBC);
    rangeBC.setBackgrounds(matrizBgBC);
  }

  // --- Coluna E (valor + fundo + fonte + peso + nota) ---
  // colE_* são sempre totalmente preenchidos no Passo 2 (sem null),
  // exceto colE_val que pode ficar null (mantém o texto digitado).
  const algumE = colE_bg.some(v => v !== null);
  if (algumE) {
    const rangeE = sh.getRange(rowStart, 5, numRows, 1);

    const matrizVal = colE_val.map((v, i) => [v !== null ? v : values[i][4]]);
    rangeE.setValues(matrizVal);

    rangeE.setBackgrounds(colE_bg.map(v => [v]));
    rangeE.setFontColors(colE_font.map(v => [v]));
    rangeE.setFontWeights(colE_weight.map(v => [v]));
    rangeE.setNotes(colE_note.map(v => [v]));
  }
}

/***************************************
 * 🧩 LÓGICA CENTRALIZADA DE ID
 ***************************************/
function escreverID(plataforma, D) {
  const validada  = PLATAFORMAS_VALIDADAS.includes(plataforma);
  const resultado = extrairIDS(D);

  if (resultado.tipo === "SX") {
    const id = resultado.valido ? resultado.id : (validada ? "VERIFICAR ID" : resultado.id);
    return { B: id, C: "", fundoB: resultado.valido ? null : "#fecaca", fundoC: null };
  }

  if (resultado.tipo === "AMZ") {
    const id = resultado.valido ? resultado.id : (validada ? "VERIFICAR ID" : resultado.id);
    return { B: "", C: id, fundoB: null, fundoC: resultado.valido ? null : "#fecaca" };
  }

  if (validada) {
    return { B: "VERIFICAR ID", C: "VERIFICAR ID", fundoB: "#fecaca", fundoC: "#fecaca" };
  }

  return { B: "", C: "", fundoB: null, fundoC: null };
}

/***************************************
 * 📅 DATA SEM HORA
 ***************************************/
function hojeData() {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

/***************************************
 * 🧠 NORMALIZAÇÃO
 ***************************************/
function normalizarPlataforma(texto) {
  if (!texto) return "";
  const t = texto.toString().toLowerCase().trim();

  if (/\bmeta\b|facebook|\bfb\b|instagram|\big\b/.test(t))  return "Meta";
  if (/tiktok|tik\s*tok|\btt\b/.test(t))                    return "TikTok";
  if (/\bamazon\b|\bamz\b/.test(t))                         return "Amazon";
  if (/\bsa360\b|search\s*ads\s*360/.test(t))               return "Search";
  if (/\bsearch\b|\bsem\b|\bgsearch\b/.test(t))             return "Search";
  if (/youtube|\byt\b/.test(t))                             return "YouTube";
  if (/google\s*ads|googleads|\bgads\b/.test(t))            return "Google Ads";
  if (/dv\s*360|display\s*video\s*360|\bdv360\b/.test(t))   return "DV360";
  if (/pinterest|\bpin\b/.test(t))                          return "Pinterest";
  if (/snapchat|\bsnap\b/.test(t))                          return "Snapchat";
  if (/twitter|twitter\/x|\btw\b/.test(t))                  return "Twitter/X";
  if (/linkedin|\blin\b|\bli\b/.test(t))                    return "LinkedIn";
  if (/spotify|\bspot\b/.test(t))                           return "Spotify";
  if (/compra\s*direta|direct\s*buy|\bcd\b/.test(t))        return "Compra Direta";

  return "";
}

/***************************************
 * 💡 SUGESTÃO
 ***************************************/
function sugerirPlataforma(texto) {
  if (!texto) return "";
  const t = texto.toString().toLowerCase();

  if (t.includes("met") || t.includes("face") || t.includes("inst")) return "Meta";
  if (t.includes("tik"))                                              return "TikTok";
  if (t.includes("ama"))                                              return "Amazon";
  if (t.includes("sa3") || t.includes("360"))                        return "Search";
  if (t.includes("sea") || t.includes("sem"))                        return "Search";
  if (t.includes("you"))                                              return "YouTube";
  if (t.includes("goo") || t.includes("gad"))                        return "Google Ads";
  if (t.includes("dv"))                                               return "DV360";
  if (t.includes("pin"))                                              return "Pinterest";
  if (t.includes("sna"))                                              return "Snapchat";
  if (t.includes("twi") || t.includes("twx"))                        return "Twitter/X";
  if (t.includes("lin"))                                              return "LinkedIn";
  if (t.includes("spo"))                                              return "Spotify";
  if (t.includes("dir") || t.includes("comp"))                       return "Compra Direta";

  return "";
}

/***************************************
 * 🎨 CORES
 ***************************************/
function getCorPlataforma(p) {
  const cores = {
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
    "Compra Direta": { bg: "#6B7280", font: "#ffffff" },
  };
  return cores[p] || null;
}

/***************************************
 * 🔍 EXTRAÇÃO DE ID
 ***************************************/
function extrairIDS(texto) {
  const t = texto.toString().toUpperCase();

  const sx = t.match(/SX[\s\-]?(\d{1,8})/);
  if (sx) {
    const num = sx[1];
    return { tipo: "SX", id: "SX" + num.padStart(8, "0"), valido: num.length === 8 };
  }

  const amz = t.match(/AMZ[\s\-]?(\d{1,6})H?/);
  if (amz) {
    const num = amz[1];
    return { tipo: "AMZ", id: "AMZ" + num.padStart(6, "0") + "H", valido: num.length === 6 };
  }

  return { tipo: "", id: "", valido: false };
}

/***************************************
 * 🔁 DUPLICIDADE (versão em lote)
 ***************************************/
function destacarDuplicados(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;

  const range  = sheet.getRange(2, 2, lastRow - 1, 2);
  const values = range.getValues();
  const fundos = range.getBackgrounds();
  const mapa   = {};

  values.forEach((row, i) => {
    row.forEach((val, j) => {
      if (!val) return;
      if (!mapa[val]) mapa[val] = [];
      mapa[val].push({ i, j });
    });
  });

  // Limpa marcações antigas de duplicidade (preserva #fecaca de erro)
  for (let i = 0; i < fundos.length; i++) {
    for (let j = 0; j < fundos[i].length; j++) {
      if (fundos[i][j] === "#fef9c3") fundos[i][j] = null;
    }
  }

  // Marca novos duplicados
  Object.values(mapa).forEach(cells => {
    if (cells.length > 1) {
      cells.forEach(({ i, j }) => {
        if (fundos[i][j] !== "#fecaca") fundos[i][j] = "#fef9c3";
      });
    }
  });

  range.setBackgrounds(fundos);
}

/***************************************
 * 🔒 PROTEÇÃO (rodar uma vez)
 * Usa _alertSeguro para não quebrar quando chamada
 * via trigger automático (sem contexto de UI).
 * Chamada automaticamente pelo sync em cada aba de ano recopiada.
 ***************************************/
function configurarProtecoes(shArg, silencioso) {
  const sh = (shArg && shArg.getRange) ? shArg : SpreadsheetApp.getActiveSheet();
  const me = Session.getEffectiveUser();

  sh.getProtections(SpreadsheetApp.ProtectionType.RANGE).forEach(p => p.remove());

  COLUNAS_PROTEGIDAS.forEach(col => {
    const range = sh.getRange(2, col, sh.getMaxRows() - 1, 1);
    const p     = range.protect().setDescription("Col " + col + " - Bloqueado pelo script");
    p.removeEditors(p.getEditors());
    p.addEditor(me);
    if (p.canDomainEdit()) p.setDomainEdit(false);
  });

  // Igual à Original: aba bloqueada, edição só em D e E (a partir da linha 2)
  const DESC_ABA = "Planilha bloqueada - edição apenas em D e E";
  sh.getProtections(SpreadsheetApp.ProtectionType.SHEET).forEach(p => { if (p.getDescription() === DESC_ABA) p.remove(); });
  const linhasDados = sh.getMaxRows() - 1;
  if (linhasDados > 0) {
    const pa = sh.protect().setDescription(DESC_ABA);
    pa.setUnprotectedRanges([sh.getRange(2, 4, linhasDados, 1), sh.getRange(2, 5, linhasDados, 1)]);
    pa.removeEditors(pa.getEditors());
    pa.addEditor(me);
    if (pa.canDomainEdit()) pa.setDomainEdit(false);
  }

  if (silencioso !== true) _alertSeguro("Proteções configuradas com sucesso.");
}

/***************************************
 * 🛠️ UTILITÁRIOS (rodar uma vez) - versões em lote
 ***************************************/
function corrigirFormatoA() {
  const sh      = SpreadsheetApp.getActiveSheet();
  const lastRow = sh.getLastRow();
  if (lastRow < 2) return;

  const range  = sh.getRange(2, 1, lastRow - 1, 1);
  const values = range.getValues();

  const corrigidos = values.map(row => {
    const v = row[0];
    if (!(v instanceof Date)) return [v];
    return [new Date(v.getFullYear(), v.getMonth(), v.getDate())];
  });

  range.setValues(corrigidos);
  range.setNumberFormat("dd/MM/yyyy");
}

function reformatarColunaE() {
  const sh      = SpreadsheetApp.getActiveSheet();
  const lastRow = sh.getLastRow();
  if (lastRow < 2) return;

  const numRows = lastRow - 1;
  const rangeE  = sh.getRange(2, 5, numRows, 1);
  const values  = rangeE.getValues();
  const bgAtual = rangeE.getBackgrounds();
  const fcAtual = rangeE.getFontColors();
  const fwAtual = rangeE.getFontWeights();

  const novosValores = new Array(numRows);
  const novosBg      = new Array(numRows);
  const novosFc      = new Array(numRows);
  const novosFw      = new Array(numRows);

  for (let i = 0; i < numRows; i++) {
    const rawE       = values[i][0];
    const plataforma = rawE ? normalizarPlataforma(rawE) : "";

    if (!plataforma) {
      // mantém o que já está (não altera linhas sem plataforma válida)
      novosValores[i] = [rawE];
      novosBg[i]      = bgAtual[i];
      novosFc[i]      = fcAtual[i];
      novosFw[i]      = fwAtual[i];
      continue;
    }

    const cor = getCorPlataforma(plataforma);
    novosValores[i] = [plataforma];
    novosBg[i]      = [cor ? cor.bg   : null];
    novosFc[i]      = [cor ? cor.font : null];
    novosFw[i]      = ["bold"];
  }

  rangeE.setValues(novosValores);
  rangeE.setBackgrounds(novosBg);
  rangeE.setFontColors(novosFc);
  rangeE.setFontWeights(novosFw);
}

function reprocessarIDs() {
  const sh      = SpreadsheetApp.getActiveSheet();
  const lastRow = sh.getLastRow();
  if (lastRow < 2) return;

  const numRows = lastRow - 1;
  const range   = sh.getRange(2, 1, numRows, 5);
  const values  = range.getValues();

  const rangeBC  = sh.getRange(2, 2, numRows, 2);
  const valBC    = rangeBC.getValues();
  const bgBC     = rangeBC.getBackgrounds();

  let alterou = false;

  for (let i = 0; i < numRows; i++) {
    const B = values[i][1], C = values[i][2];
    const D = String(values[i][3] || "").trim();
    const E = values[i][4];

    if (!D || !E || B || C) continue;

    const plataforma = normalizarPlataforma(E);
    if (!plataforma) continue;

    const resultado = escreverID(plataforma, D);

    valBC[i] = [resultado.B, resultado.C];
    bgBC[i]  = [resultado.fundoB || null, resultado.fundoC || null];
    alterou  = true;
  }

  if (alterou) {
    rangeBC.setValues(valBC);
    rangeBC.setBackgrounds(bgBC);
  }
}

// Separador visual no menu (sem ação) — igual à Original
function noop() {}

/*****************************************************
 * 🔄 SYNC COM A PLANILHA ORIGINAL — espelho completo
 *
 * Deixa esta planilha EXATAMENTE igual à Original: todas as abas, fórmulas, formatação,
 * validações, larguras, ordem, abas ocultas, cor das abas, idioma, fuso e tema.
 * Abas que não existem na Original ("Cópia de 2026 N", restos de syncs antigos) são removidas.
 * Só recopia as abas que mudaram (hash); 1x por dia recopia tudo; tem trava e orçamento de tempo.
 * Depois de copiar uma aba de ano, reaplica as proteções (colunas A, B, C e E).
 * Trigger a cada 5 min: só segue se a Original mudou (metadado do Drive) ou venceu o fallback de 1h.
 *****************************************************/

const ORIGEM_ID          = '1qHDQx4rBJrb1bNrOIr_b_R_4qMND72ZsnyPWUSLoLkc'; // planilha ORIGINAL
const HUB_ID             = '1LSsbKWvRxidKm84NC2x7ekd7GzGW01nk6EenTO3-kYA';
const PLANO_HUB          = 'IDs da Unilever sem Ad Server';
const HUB_PLATAFORMA     = PLANO_HUB;       // nome usado por "SYNC IDs.gs"
const ABA_HUB            = PLANO_HUB;
const ORDEM              = 'origem';        // 'origem' = mesma ordem da Original | 'alfabetica'
const SYNC_VERSAO        = 'b4';            // mude para forçar recópia completa
const INTERVALO_MIN      = 5;               // verificação: 1, 5, 10, 15 ou 30
const FALLBACK_HORAS     = 1;               // sincroniza ao menos 1x por hora
const FULL_A_CADA_HORAS  = 24;
const ORCAMENTO_SEG      = 270;             // para antes do limite de 6 min do Apps Script
const ABAS_LOCAIS        = ['_Log_Espelho']; // abas só desta planilha (nunca apagadas)
const PROP               = PropertiesService.getScriptProperties();

function sincronizarAbaDoOriginal() { _sincronizar({ forcar: true,  ui: true  }); }  // menu
function verificarESincronizar()    { _sincronizar({ forcar: false, ui: false }); }  // trigger (5 min)

function _ativarAbaAno(ss) {
  try {
    const a = ss.getSheetByName(new Date().getFullYear().toString());
    if (a && !a.isSheetHidden()) ss.setActiveSheet(a);
  } catch (e) {}
}

// Data da última modificação da Original (Drive). null se não conseguir ler.
function _modificadoOrigem() {
  try { return String(DriveApp.getFileById(ORIGEM_ID).getLastUpdated().getTime()); }
  catch (e) { Logger.log('Drive: ' + e.message); return null; }
}

// --------------- NÚCLEO -------------------------------------
function _sincronizar(opts) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) { _aviso(opts, 'Já existe uma sincronização em andamento. Tente de novo em instantes.'); return; }
  const t0 = Date.now();
  try {
    const modAtual = _modificadoOrigem();
    if (!opts.forcar) {                      // verificação rápida: só segue se a original mudou, venceu o fallback ou há pendência
      const mudou   = modAtual === null || modAtual !== PROP.getProperty('origem_mod');
      const vencido = Date.now() - Number(PROP.getProperty('ultimo_sync') || 0) > FALLBACK_HORAS * 3600 * 1000;
      if (!mudou && !vencido && PROP.getProperty('forcar_prox') !== '1') { Logger.log('Sem mudança na original — nada a fazer.'); return; }
    }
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
    PROP.setProperty('ultimo_sync', String(Date.now()));
    if (!erros.length && !pendentes && !difs.length && modAtual !== null) PROP.setProperty('origem_mod', modAtual);
    _ativarAbaAno(destino);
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
  try { if (tmp.isSheetHidden() && !shOrigem.isSheetHidden()) tmp.showSheet(); } catch (e) {} // aba nova já nasce visível (a ocultação é reaplicada no fim)
  _copiarFontes(shOrigem, tmp);
  if (/^\d{4}$/.test(nome)) { try { configurarProtecoes(tmp, true); } catch (e) { Logger.log('Proteções (' + nome + '): ' + e.message); } }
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

function instalarTriggerSync() {
  removerTriggerSync(true);
  ScriptApp.newTrigger('verificarESincronizar').timeBased().everyMinutes(INTERVALO_MIN).create();
  _alertSeguro(
    '✅ Verificação automática ativada!\n\n' +
    'A cada ' + INTERVALO_MIN + ' min o script confere se a planilha original mudou.\n' +
    '• Se mudou: sincroniza na hora.\n' +
    '• Se não mudou: ainda assim confere 1x por hora (fallback).'
  );
}

function removerTriggerSync(silencioso) {
  let n = 0;
  ScriptApp.getProjectTriggers().forEach(function (t) {
    const fn = t.getHandlerFunction();
    if (fn === 'verificarESincronizar' || fn === 'sincronizarAbaDoOriginal') { ScriptApp.deleteTrigger(t); n++; }
  });
  if (silencioso !== true) _alertSeguro('⏹ Verificação automática desativada. Triggers removidos: ' + n);
}

// --------------- STATUS -------------------------------------

function _hubOrigemUrl()  { return 'https://docs.google.com/spreadsheets/d/' + ORIGEM_ID; }
function _hubDestinoUrl() { return 'https://docs.google.com/spreadsheets/d/' + SpreadsheetApp.getActiveSpreadsheet().getId(); }

function _alertSeguro(msg) {
  try { SpreadsheetApp.getUi().alert(msg); } catch (e) { Logger.log(msg); }
}

function verStatusHub() {
  const ativo = ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'verificarESincronizar'; });
  const ult = PROP.getProperty('ultimo_sync');
  const mod = PROP.getProperty('origem_mod');
  let msg = '⏱ Verificação automática: ' + (ativo ? '✅ ativa (' + INTERVALO_MIN + ' min)' : '⛔ inativa') + '\n\n';
  msg += '🕒 Último sync: ' + (ult ? new Date(Number(ult)) : '(nunca)') + '\n';
  msg += '🕒 Última modificação da original vista: ' + (mod ? new Date(Number(mod)) : '(nunca verificado)') + '\n';
  msg += '📋 Resumo: ' + (PROP.getProperty('ultimo_resumo') || '—') + '\n\n';
  msg += '🏷 Plataforma no HUB: ' + PLANO_HUB + '\n\n';
  try {
    const difs = _verificarIntegridade(SpreadsheetApp.openById(ORIGEM_ID), SpreadsheetApp.getActiveSpreadsheet());
    msg += difs.length ? '⚠️ Diferenças em relação à Original:\n' + difs.join('\n') : '✅ Em sincronia com a Original';
  } catch (e) { msg += '❌ Sem acesso à Original: ' + e.message; }
  if (!ativo) msg += '\n\n👉 Use "⏱ Ativar verificação automática (5min)" no menu Sync HUB.';
  _alertSeguro(msg);
}

/* Compatibilidade com "SYNC IDs.gs": registra um evento no HUB (aba do plano + Geral) */
function atualizarHub(statusResumo, origemUrl, destinoUrl, monitorLocal) {
  _logHub(statusResumo, 0, String(statusResumo).indexOf('OK') !== -1 ? 1 : 0);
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
  try { SpreadsheetApp.getActiveSpreadsheet().toast(msg, '🔄 Sync HUB', 5); } catch (e) {}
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

/***************************************
 * 🧹 REDUZIR LINHAS VAZIAS — PLANILHA ORIGINAL
 * (a "esta planilha" já é coberta pelo
 * "🧹 Limpar linhas em excesso" + trigger diário)
 ***************************************/
const _BUFFER_LINHAS_VAZIAS = 2000;

function _reduzirLinhasVaziasDeAba(sh, buffer) {
  const lastRow = sh.getLastRow();
  const maxRow  = sh.getMaxRows();
  const manter  = lastRow + buffer;

  if (maxRow <= manter) {
    return { removidas: 0, antes: maxRow, depois: maxRow, lastRow: lastRow };
  }

  const remover = maxRow - manter;
  sh.deleteRows(manter + 1, remover);
  return { removidas: remover, antes: maxRow, depois: sh.getMaxRows(), lastRow: lastRow };
}

function reduzirLinhasVaziasOriginal() {
  const ORIGINAL_ID_LOCAL = '1qHDQx4rBJrb1bNrOIr_b_R_4qMND72ZsnyPWUSLoLkc';
  const anoAtual = new Date().getFullYear().toString();

  try {
    const ssOriginal = SpreadsheetApp.openById(ORIGINAL_ID_LOCAL);
    const sh = ssOriginal.getSheetByName(anoAtual);
    if (!sh) { _alertSeguro('Aba "' + anoAtual + '" não encontrada na planilha ORIGINAL.'); return; }

    const r = _reduzirLinhasVaziasDeAba(sh, _BUFFER_LINHAS_VAZIAS);

    if (r.removidas === 0) {
      _alertSeguro('Nada para reduzir na ORIGINAL — aba "' + anoAtual + '" já está com ' + r.antes + ' linhas (dados até a linha ' + r.lastRow + ').');
      return;
    }

    _alertSeguro(
      '✅ Removidas ' + r.removidas + ' linhas vazias da aba "' + anoAtual + '" na planilha ORIGINAL.\n\n' +
      'Antes: ' + r.antes + ' linhas alocadas\n' +
      'Agora: ' + r.depois + ' linhas alocadas\n' +
      '(dados até a linha ' + r.lastRow + ', + ' + _BUFFER_LINHAS_VAZIAS + ' de margem)\n\n' +
      'Obs: proteções de intervalo da ORIGINAL não foram tocadas — se houver alguma cobrindo essas linhas, talvez precise revisar manualmente lá.'
    );
  } catch (e) {
    _alertSeguro(
      '❌ Erro ao reduzir linhas na ORIGINAL: ' + e.message +
      '\n\nSe houver proteções de intervalo na ORIGINAL cobrindo essas linhas, pode ser necessário removê-las antes (na própria planilha Original).'
    );
  }
}

/***************************************
 * 🔍 DIAGNÓSTICO DE PERFORMANCE — genérico
 ***************************************/
function _diagnosticoAba(ss, anoAtual, label) {
  let msg = '';

  const abas = ss.getSheets();
  msg += '📄 [' + label + '] Total de abas: ' + abas.length + '\n';
  msg += '   ' + abas.map(function(s) { return s.getName(); }).join(', ') + '\n\n';

  const orfas = abas.filter(function(s) { return s.getName().indexOf('__nova_') === 0 || s.getName().indexOf('__temp') === 0; });
  if (orfas.length) {
    msg += '⚠️ Abas órfãs encontradas: ' + orfas.map(function(s){return s.getName();}).join(', ') + '\n\n';
  }

  const aba = ss.getSheetByName(anoAtual);
  if (aba) {
    const lastRow = aba.getLastRow();
    const lastCol = aba.getLastColumn();
    const maxRow  = aba.getMaxRows();
    const maxCol  = aba.getMaxColumns();

    msg += '📊 Aba "' + anoAtual + '":\n';
    msg += '   Dados reais: ' + lastRow + ' linhas x ' + lastCol + ' colunas\n';
    msg += '   Alocado: ' + maxRow + ' linhas x ' + maxCol + ' colunas\n';

    if (maxRow > lastRow + 500 || maxCol > lastCol + 5) {
      msg += '   ⚠️ Tem bastante espaço "vazio" alocado além dos dados — isso pode deixar a planilha mais pesada.\n';
    }

    const regrasCF = aba.getConditionalFormatRules();
    msg += '   🎨 Regras de formatação condicional: ' + regrasCF.length + '\n';

    const protecoes = aba.getProtections(SpreadsheetApp.ProtectionType.RANGE);
    msg += '   🔒 Proteções de intervalo: ' + protecoes.length + '\n';
  } else {
    msg += '⚠️ Aba "' + anoAtual + '" não encontrada nesta planilha.\n';
  }

  return msg;
}

function diagnosticarPerformance() {
  const ssBackup = SpreadsheetApp.getActiveSpreadsheet();
  const anoAtual = new Date().getFullYear().toString();
  _alertSeguro(_diagnosticoAba(ssBackup, anoAtual, 'BACKUP — esta planilha'));
}

function diagnosticarPerformanceOriginal() {
  const ORIGINAL_ID_LOCAL = '1qHDQx4rBJrb1bNrOIr_b_R_4qMND72ZsnyPWUSLoLkc';
  const anoAtual = new Date().getFullYear().toString();

  try {
    const ssOriginal = SpreadsheetApp.openById(ORIGINAL_ID_LOCAL);
    _alertSeguro(_diagnosticoAba(ssOriginal, anoAtual, 'ORIGINAL'));
  } catch (e) {
    _alertSeguro('❌ Erro ao acessar a ORIGINAL: ' + e.message);
  }
}
