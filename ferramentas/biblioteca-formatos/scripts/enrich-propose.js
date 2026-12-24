#!/usr/bin/env node
/**
 * enrich-propose.js — Varredura assistida por IA da Biblioteca de Formatos.
 *
 * O que faz:
 *   1. Lê o index.html e extrai os formatos já existentes (para não duplicar).
 *   2. Pede a um modelo da Anthropic (com busca na web) que encontre formatos
 *      NOVOS ou correções de spec em veículos de ad tech, priorizando o Brasil.
 *   3. Valida cada proposta (14 campos, tipos, país conhecido, sem duplicata).
 *   4. Insere só o que passou, sobe a versão do rodapé e grava um resumo.
 *
 * NÃO comita nada: quem comita e abre o Pull Request é o workflow. A revisão
 * humana no PR é a trava de qualidade — a regra do projeto é que toda linha
 * cite fonte oficial, e IA pode errar.
 *
 * Variáveis de ambiente:
 *   ANTHROPIC_API_KEY  (obrigatória, exceto em SELFTEST)
 *   ANTHROPIC_MODEL    (opcional; padrão "claude-sonnet-5-6")
 *   WEB_SEARCH_TOOL    (opcional; padrão "web_search_20250305")
 *   MAX_SEARCHES       (opcional; padrão "8")
 *   SELFTEST=1         (não chama a API; usa uma proposta de exemplo p/ testar)
 *
 * Saídas (para o workflow): escreve "PROPOSTAS.md" na raiz do repo com o resumo
 * e sai com código 0 se houve propostas válidas, 20 se não houve nada a propor,
 * e 1 em erro real.
 */
"use strict";
const fs = require("fs");
const path = require("path");

const FILE = path.join(__dirname, "..", "index.html");
const RESUMO = path.join(process.cwd(), "PROPOSTAS.md");

const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-5-6";
const WEB_TOOL = process.env.WEB_SEARCH_TOOL || "web_search_20250305";
const MAX_SEARCHES = parseInt(process.env.MAX_SEARCHES || "8", 10);

// ---------- 1. Ler estado atual ----------
function carregar() {
  const src = fs.readFileSync(FILE, "utf8");
  const a = src.indexOf("const DATA = [");
  const e = src.indexOf("\n];", a);
  if (a < 0 || e < 0) throw new Error("Não achei o array DATA no index.html");
  const DATA = eval(src.slice(a + 13, e + 2));
  const cm = (src.match(/const COUNTRIES\s*=\s*\{([\s\S]*?)\};/) || [])[1] || "";
  const paises = new Set();
  for (const m of cm.matchAll(/["']?([A-Z]{2})["']?\s*:/g)) paises.add(m[1]);
  paises.add("GLOBAL");
  return { src, e, DATA, paises };
}

const chave = (r) => [r[0], r[1], r[2], (r[4] || []).join(",")].join("|").toLowerCase();

// ---------- validação (espelha scripts/check.js) ----------
function valida(r, paises, existentes) {
  if (!Array.isArray(r) || r.length !== 14) return "não tem 14 campos";
  if (!Array.isArray(r[4]) || !r[4].length) return "plataformas inválidas";
  if (!Array.isArray(r[7])) return "formatos de arquivo inválidos";
  if (typeof r[12] !== "boolean") return "campo br não é booleano";
  if (typeof r[10] !== "string") return "campo novo2026 não é texto";
  if (!r[13] || typeof r[13] !== "object" || !Object.keys(r[13]).length) return "sem país";
  for (const c of Object.keys(r[13])) if (!paises.has(c)) return "país desconhecido: " + c + " (use só códigos já existentes, BR ou GLOBAL)";
  if (!r[11] || !/^https?:\/\//.test(r[11])) return "sem link de spec oficial (obrigatório)";
  if (existentes.has(chave(r))) return "duplicata de formato existente";
  return null;
}

// ---------- 2. Prompt + chamada à Anthropic ----------
function instrucoes(DATA) {
  const plataformas = [...new Set(DATA.map((r) => (r[4] || [])[0]).filter(Boolean))].sort();
  return `Você mantém uma biblioteca de formatos de mídia digital (publicidade). Cada formato é uma linha com EXATAMENTE 14 campos, nesta ordem:
[tipo, formato, nome, categoria, [plataformas], proporcao, peso_max, [formatos_arquivo], lead_time, notas, novo2026, spec_url, br(boolean), pais(objeto {CODIGO:"obs"})].

Regras OBRIGATÓRIAS:
- SEMPRE complementar, NUNCA substituir. Proponha só formatos NOVOS ou correções que não existam ainda.
- PRIORIDADE Brasil (br=true e/ou país "BR"); o resto do mundo é complemento.
- Toda linha DEVE ter spec_url de FONTE OFICIAL da plataforma (documentação de anunciantes). Sem fonte oficial, NÃO proponha a linha.
- Onde não tiver certeza de peso/lead/spec, use "—" nos campos de medida, mas spec_url continua obrigatório.
- No campo pais, use SOMENTE códigos de país de 2 letras que já existam na biblioteca, ou "BR", ou "GLOBAL". Não invente códigos novos.
- peso_max é texto (ex.: "150 KB", "1 GB", "—"). novo2026 é "true" ou "". br é booleano JSON.
- Não cite nomes de cliente, marca, campanha, pessoa ou agência. Só players de ad tech de forma genérica.

Plataformas JÁ cobertas (não repita o óbvio; procure o que falta ou mudou): ${plataformas.join(", ")}.

Use a busca na web para conferir specs atuais em fontes oficiais. Proponha no MÁXIMO 15 linhas, as de maior valor para o mercado brasileiro.

Responda SOMENTE com um bloco \`\`\`json contendo um array de linhas (cada uma um array de 14 campos), nada mais.`;
}

async function chamarAPI(DATA) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) throw new Error("ANTHROPIC_API_KEY não definida");
  const body = {
    model: MODEL,
    max_tokens: 8000,
    tools: [{ type: WEB_TOOL, name: "web_search", max_uses: MAX_SEARCHES }],
    messages: [{ role: "user", content: instrucoes(DATA) }],
  };
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`API ${res.status}: ${(await res.text()).slice(0, 500)}`);
  const json = await res.json();
  return (json.content || []).filter((b) => b.type === "text").map((b) => b.text).join("\n");
}

function extrairJSON(texto) {
  const m = texto.match(/```json\s*([\s\S]*?)```/) || texto.match(/(\[[\s\S]*\])/);
  if (!m) return null;
  try { return JSON.parse(m[1]); } catch { return null; }
}

// ---------- 3. Inserir + versão ----------
function inserir(linhas) {
  let src = fs.readFileSync(FILE, "utf8");
  const e = src.indexOf("\n];", src.indexOf("const DATA = ["));
  const hoje = new Date().toISOString().slice(0, 10);
  const bloco =
    `\n  // === Propostas automáticas ${hoje} (revisar antes do merge) ===\n` +
    linhas.map((r) => "  " + JSON.stringify(r) + ",").join("\n");
  src = src.slice(0, e) + bloco + src.slice(e);
  // sobe a versão do rodapé: vX.Y -> vX.(Y+1)
  src = src.replace(/v(\d+)\.(\d+)(\s*&nbsp;)/, (_, x, y, tail) => `v${x}.${+y + 1}${tail}`);
  fs.writeFileSync(FILE, src);
}

// ---------- principal ----------
(async () => {
  const { DATA, paises } = carregar();
  const existentes = new Set(DATA.map(chave));

  let bruto;
  if (process.env.SELFTEST === "1") {
    bruto = JSON.stringify([
      // proposta de exemplo só para exercitar validação/inserção (não é real)
      ["Display", "Variável", "__SELFTEST__ Formato de Teste", "Teste", ["PlataformaTeste"], "—", "—", ["JPG"], "—", "linha de autoteste", "", "https://example.com/spec", true, { BR: "" }],
      ["Display", "Variável", "__SELFTEST__ País Inválido", "Teste", ["PlataformaTeste"], "—", "—", ["JPG"], "—", "deve ser rejeitada", "", "https://example.com/spec", false, { ZZ: "" }],
    ]);
  } else {
    const texto = await chamarAPI(DATA);
    bruto = texto;
  }

  const propostas = Array.isArray(bruto) ? bruto : extrairJSON(bruto);
  if (!propostas || !propostas.length) {
    fs.writeFileSync(RESUMO, "# Propostas automáticas\n\nNenhuma proposta válida nesta rodada.\n");
    console.log("Sem propostas.");
    process.exit(20);
  }

  const aceitas = [], recusadas = [];
  for (const r of propostas) {
    const erro = valida(r, paises, existentes);
    if (erro) { recusadas.push({ nome: (r && r[2]) || "?", erro }); continue; }
    aceitas.push(r);
    existentes.add(chave(r)); // evita duplicata dentro do mesmo lote
  }

  let md = `# Propostas automáticas — ${new Date().toISOString().slice(0, 10)}\n\n`;
  md += `Modelo: ${process.env.SELFTEST === "1" ? "SELFTEST" : MODEL}\n\n`;
  md += `## Aceitas (${aceitas.length})\n`;
  md += aceitas.length ? aceitas.map((r) => `- **${r[2]}** (${r[4].join(", ")}) — ${r[11]}`).join("\n") + "\n" : "_nenhuma_\n";
  md += `\n## Recusadas (${recusadas.length})\n`;
  md += recusadas.length ? recusadas.map((x) => `- ${x.nome}: ${x.erro}`).join("\n") + "\n" : "_nenhuma_\n";
  md += `\n> Revise cada linha aceita antes do merge. A regra do projeto é que toda linha cite fonte oficial.\n`;
  fs.writeFileSync(RESUMO, md);

  if (!aceitas.length) { console.log("Nenhuma proposta passou na validação."); process.exit(20); }

  inserir(aceitas);
  console.log(`Inseridas ${aceitas.length} proposta(s). Resumo em PROPOSTAS.md`);
  process.exit(0);
})().catch((err) => { console.error("ERRO:", err.message); process.exit(1); });
