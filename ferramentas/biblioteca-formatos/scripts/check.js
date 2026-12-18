// Validação e verificação automática da Biblioteca de Formatos (sem dependências).
// Uso: node check.js [--links]   -> imprime relatório em Markdown; sai com código 1 se houver erro de estrutura.
const fs = require("fs"), path = require("path");
const file = path.join(__dirname, "..", "index.html");
const src = fs.readFileSync(file, "utf8");
const a = src.indexOf("const DATA = ["), e = src.indexOf("\n];", a);
const D = eval(src.slice(a + 13, e + 2));
const cm = src.match(/const COUNTRIES\s*=\s*\{([\s\S]*?)\};/)[1];
const erros = [], avisos = [];
const seen = new Set();
D.forEach((r, i) => {
  const id = `#${i + 1} ${r && r[2]}`;
  if (r.length !== 14) return erros.push(`${id}: ${r.length} campos (esperado 14)`);
  if (!Array.isArray(r[4])) erros.push(`${id}: plataformas não é lista`);
  if (!Array.isArray(r[7])) erros.push(`${id}: formatos de arquivo não é lista`);
  if (typeof r[12] !== "boolean") erros.push(`${id}: campo br não é booleano`);
  if (typeof r[10] !== "string") erros.push(`${id}: campo novo2026 não é texto`);
  if (!r[13] || typeof r[13] !== "object" || !Object.keys(r[13]).length) erros.push(`${id}: sem país`);
  else for (const c of Object.keys(r[13])) if (c !== "GLOBAL" && !new RegExp(`\\b${c}\\s*:|"${c}"\\s*:`).test(cm)) erros.push(`${id}: código de país sem nome: ${c}`);
  const k = [r[0], r[1], r[2], (r[4] || []).join(",")].join("|").toLowerCase();
  if (seen.has(k)) erros.push(`${id}: duplicada`); seen.add(k);
});
const br = D.filter(r => r[12] === true || (r[13] && "BR" in r[13]));
const semSpec = br.filter(r => !r[11]).length, semPeso = br.filter(r => !r[6] || r[6] === "—").length;
const rodape = (src.match(/v(\d+\.\d+)\s*&nbsp;&middot;&nbsp;\s*Atualizado em ([a-zç]+\/\d{4})/i) || []);
let out = `# Relatório da Biblioteca de Formatos\n\n- Formatos: **${D.length}** | Brasil: **${br.length}** | Versão: v${rodape[1] || "?"} (${rodape[2] || "?"})\n- Linhas do Brasil sem link de spec oficial: **${semSpec}**; sem peso máximo: **${semPeso}**\n- Erros de estrutura: **${erros.length}**\n`;
if (erros.length) out += "\n## Erros\n" + erros.slice(0, 50).map(x => "- " + x).join("\n") + "\n";
async function links() {
  const urls = [...new Set(D.map(r => r[11]).filter(u => /^https?:/.test(u)))];
  const ruins = []; let i = 0;
  async function w() {
    while (i < urls.length) {
      const u = urls[i++];
      try {
        const c = new AbortController(), t = setTimeout(() => c.abort(), 15000);
        let res = await fetch(u, { method: "HEAD", redirect: "follow", signal: c.signal, headers: { "user-agent": "Mozilla/5.0 biblioteca-check" } });
        if (res.status === 405 || res.status === 400) res = await fetch(u, { redirect: "follow", signal: c.signal, headers: { "user-agent": "Mozilla/5.0 biblioteca-check" } });
        clearTimeout(t);
        if ([404, 410, 500, 502, 503].includes(res.status)) ruins.push(`${u} → ${res.status}`);
      } catch (err) { ruins.push(`${u} → ${err.name === "AbortError" ? "timeout" : "sem resposta"}`); }
    }
  }
  await Promise.all(Array.from({ length: 8 }, w));
  out += `\n## Links de spec (${urls.length} verificados)\n` + (ruins.length ? ruins.map(x => "- " + x).join("\n") + "\n\nObs.: 403/429 são ignorados porque muitos sites bloqueiam robôs; conferir manualmente os demais." : "Nenhum link quebrado encontrado.") + "\n";
}
(async () => { if (process.argv.includes("--links")) await links(); console.log(out); process.exit(erros.length ? 1 : 0); })();
