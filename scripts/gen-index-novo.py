#!/usr/bin/env python3
"""Gera prévias redesenhadas: ferramentas/index-novo.html e Treinamentos/index-novo.html.
Lê os cartões das páginas atuais (que não são alteradas) e monta uma página nova com
busca, filtros por seção, contagem e tema claro/escuro. Rode de novo quando as páginas atuais mudarem."""
import html as H, json, os, re
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
T = lambda s: H.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", s or ""))).strip()

def parse(path):
    h = open(path, encoding="utf-8").read()
    items = []
    for sec in re.split(r'<p class="section-title">', h)[1:]:
        name = T(sec.split("</p>")[0])
        for c in re.findall(r'<div class="card[^"]*">(.*?)\n    </div>\n', sec, re.S) or []:
            pass
        for m in re.finditer(r'<div class="card[^"]*">(.*?)(?=<div class="card[ "]|</div>\s*</div>\s*<!--|\Z)', sec, re.S):
            c = m.group(1)
            ti = re.search(r'card-title">(.*?)</div>', c, re.S)
            if not ti: continue
            ty = re.search(r'card-(?:type|edition)">(.*?)</div>', c, re.S)
            de = re.search(r'<p class="card-desc">(.*?)</p>', c, re.S)
            ic = re.search(r'class="icon">(.*?)</div>', c, re.S)
            links = [(T(a[1]), a[0]) for a in re.findall(r'<a [^>]*href="([^"]+)"[^>]*>(.*?)</a>', c, re.S)]
            links = [(T(l), h) for h, l in re.findall(r'<a [^>]*href="([^"]+)"[^>]*>(.*?)</a>', c, re.S)]
            tags = [T(x) for x in re.findall(r'class="tag">(.*?)</span>', c, re.S)]
            items.append(dict(s=name, i=T(ic.group(1)) if ic else "•", t=T(ti.group(1)), k=T(ty.group(1)) if ty else "",
                              d=T(de.group(1)) if de else "", l=links[:4], g=tags))
    return items

PAGE = """<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="no-referrer">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>__TITLE__ · Projeto-NC (prévia)</title>
<style>
:root{--bg:#f6f7fb;--fg:#0f172a;--fg2:#5b6475;--card:#fff;--bd:#e3e7ef;--ac:#4f46e5;--ac2:#eef0ff;color-scheme:light}
[data-theme="dark"]{--bg:#0b1020;--fg:#e8ecf5;--fg2:#97a1b6;--card:#121a30;--bd:#243050;--ac:#a5b4fc;--ac2:#1b2547;color-scheme:dark}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
header{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--bd);padding:12px clamp(12px,2vw,28px)}
.row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}h1{font-size:18px;margin:0;flex:1 1 auto}h1 small{color:var(--fg2);font-weight:400;font-size:13px;margin-left:8px}
input[type=search]{flex:2 1 260px;min-width:0;padding:10px 14px;border:1px solid var(--bd);border-radius:10px;background:var(--card);color:var(--fg);font:inherit}
button,.chip{font:inherit;border:1px solid var(--bd);background:var(--card);color:var(--fg);border-radius:999px;padding:5px 12px;cursor:pointer;font-size:13px}
.chip.on{background:var(--ac);border-color:var(--ac);color:#fff}[data-theme="dark"] .chip.on{color:#0b1020}
.chips{display:flex;gap:6px;overflow-x:auto;padding:10px 0 2px;scrollbar-width:thin}.chips .chip{white-space:nowrap;flex:none}
@media(min-width:900px){.lay{display:grid;grid-template-columns:240px 1fr}aside{position:sticky;top:64px;align-self:start;max-height:calc(100vh - 64px);overflow:auto;padding:16px 8px 16px clamp(12px,2vw,28px);border-right:1px solid var(--bd)}aside .fl{display:flex;flex-direction:column}aside .chip{border-radius:8px;text-align:left;border-color:transparent;background:transparent}aside .chip.on{background:var(--ac)}}
@media(max-width:899px){aside{padding:8px clamp(12px,2vw,28px) 0}aside .fl{flex-direction:row;overflow-x:auto;gap:6px;padding-bottom:4px}aside .chip{white-space:nowrap;flex:none}}
aside h3{font-size:11px;letter-spacing:.07em;text-transform:uppercase;color:var(--fg2);margin:12px 0 6px}.fl{display:flex;gap:4px}
main{padding:16px clamp(12px,2vw,28px) 60px}#cnt{color:var(--fg2);font-size:13px;margin:0 0 12px}
h2{font-size:12px;letter-spacing:.07em;text-transform:uppercase;color:var(--ac);margin:22px 0 8px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}
.c{background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:6px;min-width:0}
.c:hover{border-color:var(--ac)}.h{display:flex;gap:10px;align-items:center}.ic{font-size:22px;width:36px;height:36px;display:grid;place-items:center;background:var(--ac2);border-radius:9px;flex:none}
.t{font-weight:600;line-height:1.25;overflow-wrap:anywhere}.k{font-size:11px;color:var(--fg2)}.d{font-size:13px;color:var(--fg2);margin:0}
.b{display:flex;gap:6px;flex-wrap:wrap;margin-top:auto}.b a{color:var(--ac);border:1px solid var(--bd);border-radius:8px;padding:3px 10px;font-size:13px;text-decoration:none;font-weight:600}
.b a:hover{background:var(--ac2)}.tg{font-size:11px;color:var(--fg2)}a.back{color:var(--fg2);text-decoration:none;font-size:13px}
</style></head><body>
<header><div class="row"><a class="back" href="__BACK__">← voltar</a><h1>__TITLE__<small id="n"></small></h1>
<input type="search" id="q" placeholder="Buscar por nome, descrição ou tag…" autocomplete="off">
<button id="theme-btn" onclick="toggleTheme()" title="Alternar tema">◑</button></div>
</header>
<div class="lay"><aside id="side"></aside><main><p id="cnt"></p><div id="out"></div></main></div>
<script>
const D=__DATA__;let sec='',typ='';
const $=i=>document.getElementById(i),E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const N=s=>s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');
function toggleTheme(){const d=document.documentElement,n=d.getAttribute('data-theme')==='dark'?'light':'dark';d.setAttribute('data-theme',n);try{localStorage.setItem('nc-theme',n)}catch(e){}}
try{const t=localStorage.getItem('nc-theme');if(t)document.documentElement.setAttribute('data-theme',t);else if(matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.setAttribute('data-theme','dark')}catch(e){}
const S=[...new Set(D.map(x=>x.s))];
const TY=Object.entries(D.reduce((a,x)=>{if(x.k)a[x.k]=(a[x.k]||0)+1;return a},{})).sort((a,b)=>b[1]-a[1]).slice(0,12);
function chips(){const cb=(v,l,n,on,k)=>'<button class="chip'+(on?' on':'')+'" data-k="'+k+'" data-v="'+E(v)+'">'+E(l)+(n?' ('+n+')':'')+'</button>';
 let h='<h3>Seção</h3><div class="fl">'+cb('','Todas','',!sec,'s')+S.map(s=>cb(s,s,D.filter(x=>x.s===s).length,sec===s,'s')).join('')+'</div>';
 if(TY.length>1)h+='<h3>Tipo</h3><div class="fl">'+cb('','Todos','',!typ,'t')+TY.map(t=>cb(t[0],t[0],t[1],typ===t[0],'t')).join('')+'</div>';
 $('side').innerHTML=h;document.querySelectorAll('#side .chip').forEach(b=>b.onclick=()=>{if(b.dataset.k==='s')sec=b.dataset.v;else typ=b.dataset.v;chips();render()})}
function render(){const q=N($('q').value.trim()),ws=q.split(/\\s+/).filter(Boolean);
 const L=D.filter(x=>(!sec||x.s===sec)&&(!typ||x.k===typ)&&ws.every(w=>N(x.t+' '+x.d+' '+x.k+' '+x.g.join(' ')+' '+x.s).includes(w)));
 $('cnt').textContent=L.length+' de '+D.length;$('n').textContent=D.length+' itens';
 let h='',cur=null;for(const x of L){if(x.s!==cur){if(cur!==null)h+='</div>';cur=x.s;h+='<h2>'+E(cur)+'</h2><div class="grid">'}
 h+='<div class="c"><div class="h"><div class="ic">'+E(x.i)+'</div><div><div class="t">'+E(x.t)+'</div><div class="k">'+E(x.k)+'</div></div></div>'+(x.d?'<p class="d">'+E(x.d)+'</p>':'')+(x.g.length?'<div class="tg">'+E(x.g.join(' · '))+'</div>':'')+'<div class="b">'+x.l.map(l=>'<a href="'+E(l[1])+'">'+E(l[0]||'Abrir')+'</a>').join('')+'</div></div>'}
 $('out').innerHTML=h+(cur!==null?'</div>':'')}
$('q').oninput=render;chips();render();
</script></body></html>"""

for path, title, back in (("ferramentas", "Ferramentas", "../"), ("Treinamentos", "Treinamentos", "../")):
    items = parse(os.path.join(R, path, "index.html"))
    out = PAGE.replace("__TITLE__", title).replace("__BACK__", back).replace("__DATA__", json.dumps(items, ensure_ascii=False).replace("</", "<\\/"))
    open(os.path.join(R, path, "index-novo.html"), "w", encoding="utf-8").write(out)
    print(path, len(items), "itens", len(out) // 1024, "KB")
