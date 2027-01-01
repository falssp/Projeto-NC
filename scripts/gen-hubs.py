#!/usr/bin/env python3
"""Gera hubs por pacote (hub-dados, hub-adops, hub-p2c, hub-ti, hub-fo, hub-nc) a partir dos cartões de
ferramentas/index.html; registra card, linha de tabela e 📁 (idempotente). Rode depois de criar ferramentas."""
import html as H, json, os, re
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "ferramentas")
T = lambda s: H.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", s or ""))).strip()
idx = open(os.path.join(R, "index.html"), encoding="utf-8").read()
cards = []
for m in re.finditer(r'<div class="card[^"]*">(.*?)<a class="btn" href="([^"]+)/"', idx, re.S):
    c, h = m.group(1), m.group(2)
    if "/" in h: continue
    ti = re.search(r'card-title">(.*?)</div>', c, re.S); ty = re.search(r'card-type">(.*?)</div>', c, re.S)
    de = re.search(r'card-desc">(.*?)</p>', c, re.S); ic = re.search(r'class="icon">(.*?)</div>', c, re.S)
    if ti: cards.append(dict(h=h, i=T(ic.group(1)) if ic else "•", t=T(ti.group(1)), k=T(ty.group(1)) if ty else "", d=T(de.group(1)) if de else ""))
HUBS = {
 "hub-dados": ("Hub Dados — Excel sem Excel", "🧮", ("dados-",), "Limpar, cruzar, agrupar e comparar tabelas no navegador."),
 "hub-adops": ("Hub AdOps — operação de campanhas", "🛠️", ("adops-", "flights-", "calculadora-"), "Conciliação, flights, macros, validadores e calculadoras do dia a dia."),
 "hub-p2c": ("Hub P2C — análise e performance", "📈", ("p2c-",), "Pacing, budget, testes, atribuição e estatística aplicada à mídia."),
 "hub-ti": ("Hub TI — ITIL, acessos e segurança", "🔐", ("ti-", "itil", "gestao-acessos", "incidentes", "iso27001", "nist", "lgpd", "auditoria-ti", "riscos", "sla-", "revisao-acessos", "matriz-rbac", "risco-mudanca", "jml-", "mttr", "disponibilidade"), "Gestão de serviços, acessos, riscos e conformidade."),
 "hub-fo": ("Hub Front Office — relatórios", "📊", ("fo-",), "Resumos e comparativos prontos para enviar ao cliente."),
 "hub-nc": ("Hub NC — nomenclatura por linha", "🏷️", ("nc-",), "Mais de 600 transformações de nomenclatura: uma por linha, copiar ou exportar CSV."),
}
PAGE = """<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="no-referrer"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>__T__</title>
<style>
:root{--bg:#f6f7fb;--fg:#0f172a;--fg2:#5b6475;--card:#fff;--bd:#e3e7ef;--ac:#4f46e5;--ac2:#eef0ff;color-scheme:light}
[data-theme="dark"]{--bg:#0b1020;--fg:#e8ecf5;--fg2:#97a1b6;--card:#121a30;--bd:#243050;--ac:#a5b4fc;--ac2:#1b2547;color-scheme:dark}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:16px clamp(12px,2vw,28px) 60px}
.row{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:6px}h1{font-size:20px;margin:0;flex:1 1 auto}a.back{color:var(--fg2);text-decoration:none;font-size:13px}
p.s{color:var(--fg2);margin:0 0 12px}input{flex:1 1 260px;width:100%;padding:10px 14px;border:1px solid var(--bd);border-radius:10px;background:var(--card);color:var(--fg);font:inherit;margin-bottom:6px}
button{font:inherit;border:1px solid var(--bd);background:var(--card);color:var(--fg);border-radius:999px;padding:5px 12px;cursor:pointer}
#c{color:var(--fg2);font-size:13px;margin:6px 0 10px}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}
a.c{background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:6px;color:inherit;text-decoration:none;min-width:0}a.c:hover{border-color:var(--ac)}
.h{display:flex;gap:10px;align-items:center}.ic{font-size:22px;width:36px;height:36px;display:grid;place-items:center;background:var(--ac2);border-radius:9px;flex:none}.t{font-weight:600;overflow-wrap:anywhere}.k{font-size:11px;color:var(--fg2)}.d{font-size:13px;color:var(--fg2);margin:0}
</style></head><body>
<div class="row"><a class="back" href="../">← ferramentas</a><h1>__I__ __T__</h1><button id="theme-btn" onclick="toggleTheme()" title="Alternar tema">◑</button></div>
<p class="s">__D__ Tudo roda no seu navegador.</p><input type="search" id="q" placeholder="Buscar nesta coleção…" autocomplete="off"><div id="c"></div><div class="grid" id="g"></div>
<script>
const D=__DATA__,$=i=>document.getElementById(i),E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),N=s=>s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');
function toggleTheme(){const n=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',n);try{localStorage.setItem('nc-theme',n)}catch(e){}}
try{const t=localStorage.getItem('nc-theme');if(t)document.documentElement.setAttribute('data-theme',t);else if(matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.setAttribute('data-theme','dark')}catch(e){}
function r(){const w=N($('q').value).split(/\\s+/).filter(Boolean),L=D.filter(x=>w.every(z=>N(x.t+' '+x.d+' '+x.k+' '+x.h).includes(z)));$('c').textContent=L.length+' de '+D.length;
$('g').innerHTML=L.map(x=>'<a class="c" href="../'+E(x.h)+'/"><div class="h"><div class="ic">'+E(x.i)+'</div><div><div class="t">'+E(x.t)+'</div><div class="k">'+E(x.k)+'</div></div></div>'+(x.d?'<p class="d">'+E(x.d)+'</p>':'')+'</a>').join('')}
$('q').oninput=r;r();
</script></body></html>"""
RD = open(os.path.join(R, "README.md"), encoding="utf-8").read()
for slug, (title, icon, pre, desc) in HUBS.items():
    items = [c for c in cards if c["h"].startswith(pre) and c["h"] != slug]
    d = os.path.join(R, slug); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(PAGE.replace("__T__", title).replace("__I__", icon).replace("__D__", H.escape(desc)).replace("__DATA__", json.dumps(items, ensure_ascii=False).replace("</", "<\\/")))
    open(os.path.join(d, "README.md"), "w", encoding="utf-8").write(f"""<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **{slug}** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# {title}

{desc} Catálogo com busca ({len(items)} ferramentas no momento).

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/{slug}/

## Funcionalidades
- Filtro instantâneo por nome ou palavra
- Atalho para cada ferramenta do pacote
- Gerado por `scripts/gen-hubs.py` a partir de `ferramentas/index.html` (rode de novo ao criar ferramentas)
- Uso: back office (operação)

## Arquivos

```
ferramentas/{slug}/
├── index.html   ← Catálogo (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.
""")
    if f'href="{slug}/"' not in idx:
        card = f'''    <div class="card cat-adops">
      <div class="card-head">
        <div class="icon">{icon}</div>
        <div>
          <div class="card-title">{H.escape(title)}</div>
          <div class="card-type">Hub</div>
        </div>
      </div>
      <p class="card-desc">{H.escape(desc)}</p>
      <a class="btn" href="{slug}/" target="_blank">Abrir</a>
    </div>

'''
        k = idx.index('<div class="card cat-adops">\n      <div class="card-head">\n        <div class="icon">🧰</div>')
        idx = idx[:k] + card + idx[k:]
    if f"({slug}/)" not in RD:
        row = f"| [**{title}**]({slug}/) | {desc} | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/{slug}/) |\n"
        k = RD.index("| [**Hub de Bulk Sheets**]"); RD = RD[:k] + row + RD[k:]
        k = RD.index("- [📁 bulk-hub]"); RD = RD[:k] + f"- [📁 {slug}]({slug}/README.md) — {title}\n" + RD[k:]
    print(slug, len(items))
open(os.path.join(R, "index.html"), "w", encoding="utf-8").write(idx)
open(os.path.join(R, "README.md"), "w", encoding="utf-8").write(RD)
