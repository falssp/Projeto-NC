// Falha se algum <script> embutido em um .html tiver erro de sintaxe.
// Uso: node scripts/check-js.js
const fs = require('fs'), vm = require('vm'), cp = require('child_process');
let erros = 0;
const arquivos = cp.execSync('git ls-files -z "*.html"', { maxBuffer: 1e8 }).toString().split('\0').filter(Boolean);
for (const f of arquivos) {
  const html = fs.readFileSync(f, 'utf8');
  // comentários e valores de atributo saem antes, para um <script> de exemplo não contar
  const re = /<!--[\s\S]*?-->|<script\b([^>]*)>([\s\S]*?)<\/script\s*>|<[a-zA-Z](?:"[^"]*"|'[^']*'|[^'">])*>/gi;
  let m;
  while ((m = re.exec(html))) {
    if (m[2] === undefined) continue;
    const attrs = m[1];
    if (/\bsrc\s*=/.test(attrs) || /type\s*=\s*["'](?!(text\/javascript|application\/javascript)["'])/.test(attrs)) continue;
    const linha = html.slice(0, m.index).split('\n').length - 1;
    try { new vm.Script(m[2], { filename: f, lineOffset: linha }); }
    catch (e) { erros++; console.log(`${e.stack.split('\n')[0]}  ${e.message}`); }
  }
}
console.log(`${arquivos.length} páginas verificadas, ${erros} com erro.`);
process.exit(erros ? 1 : 0);
