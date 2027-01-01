#!/usr/bin/env python3
"""Adiciona (ou atualiza) o botão "📖 Manual" em cada ferramenta de ferramentas/.

- Idempotente: o bloco fica entre <!-- nc-manual:start --> e <!-- nc-manual:end -->.
- O texto do manual vem do README.md da ferramenta e da própria página (botões, campos).
- Uso:  python3 scripts/add-manual.py            (todas)
        python3 scripts/add-manual.py nc-double  (só as indicadas)
Rode depois de criar ou mudar uma ferramenta e antes de scripts/check-repo.py.
"""
import html as H
import os
import re
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "ferramentas")
START, END = "<!-- nc-manual:start -->", "<!-- nc-manual:end -->"

CSS = """<style>
.ncm-btn{position:fixed;right:max(14px,env(safe-area-inset-right,0px));bottom:max(14px,env(safe-area-inset-bottom,0px));z-index:2147483000;font:600 13px/1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#4f46e5;color:#fff;border:0;border-radius:999px;padding:11px 16px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.28)}
.ncm-btn.in{position:static;box-shadow:none;margin-right:8px;padding:8px 12px;vertical-align:middle;white-space:nowrap}.ncm-bar{display:flex;justify-content:flex-end;padding:6px 10px;background:transparent}.ncm-moved{position:static!important;inset:auto!important;transform:none!important;box-shadow:none!important;background:none!important;border:0!important;border-radius:0!important;font:inherit!important;color:inherit!important;padding:0 14px!important;margin:0!important;cursor:pointer;white-space:nowrap;flex:none;width:auto!important;height:auto!important}.ncm-moved[data-ncm]{border-left:1px solid rgba(128,128,128,.4)!important;padding-left:16px!important}.ncm-btn:hover{filter:brightness(1.1)}.ncm-btn:focus-visible{outline:3px solid #a5b4fc;outline-offset:2px}
.ncm{--m-bg:#fff;--m-fg:#0f172a;--m-fg2:#475569;--m-bd:#e2e8f0;--m-bg2:#f1f5f9;--m-ac:#4f46e5}
@media(prefers-color-scheme:dark){html:not([data-theme="light"]) .ncm{--m-bg:#0f172a;--m-fg:#f1f5f9;--m-fg2:#94a3b8;--m-bd:#334155;--m-bg2:#1e293b;--m-ac:#a5b4fc}}
html[data-theme="dark"] .ncm{--m-bg:#0f172a;--m-fg:#f1f5f9;--m-fg2:#94a3b8;--m-bd:#334155;--m-bg2:#1e293b;--m-ac:#a5b4fc}
.ncm-bk{position:fixed;inset:0;z-index:2147483001;background:rgba(0,0,0,.45);display:none}
.ncm-bk.on{display:block}
.ncm-pn{position:fixed;top:0;right:0;bottom:0;width:min(460px,100vw);z-index:2147483002;background:var(--m-bg);color:var(--m-fg);border-left:1px solid var(--m-bd);box-shadow:-8px 0 28px rgba(0,0,0,.3);overflow:auto;padding:18px 20px 28px;font:14px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;display:none}
.ncm-pn.on{display:block}
.ncm-pn h2{font-size:17px;margin:0 0 2px}.ncm-pn h3{font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:var(--m-ac);margin:18px 0 6px}
.ncm-pn p{margin:0 0 8px;color:var(--m-fg2)}.ncm-pn ol,.ncm-pn ul{margin:0 0 8px;padding-left:20px}.ncm-pn li{margin:3px 0}
.ncm-pn code{background:var(--m-bg2);border:1px solid var(--m-bd);border-radius:5px;padding:0 5px;font-size:12px}
.ncm-x{float:right;background:var(--m-bg2);color:var(--m-fg);border:1px solid var(--m-bd);border-radius:8px;padding:5px 10px;cursor:pointer;font:inherit}
.ncm-ft{margin-top:18px;padding-top:10px;border-top:1px solid var(--m-bd);font-size:12px;color:var(--m-fg2)}
@media print{.ncm-btn,.ncm-bk,.ncm-pn{display:none!important}}
</style>"""

JS = """<script>(function(){var b=document.getElementById('ncm-open'),k=document.getElementById('ncm-bk'),p=document.getElementById('ncm-pn');if(!b||!k||!p)return;var tb=null,cands=document.querySelectorAll('button,a,div,span,li');var seen=[];for(var i=0;i<cands.length;i++){var cd=cands[i];if(cd===b||cd.closest('.ncm'))continue;if(/(^|[-_ ])tab(s|-btn|-button|-item)?([-_ ]|$)/i.test(cd.getAttribute('class')||'')&&cd.parentNode&&cd.children.length<4){var P=cd.parentNode;if(seen.indexOf(P)<0){seen.push(P);P._n=0;}P._n++;}}for(i=0;i<seen.length;i++){if(seen[i]._n>=2&&!tb)tb=seen[i];}
if(tb){var kids=[].filter.call(tb.children,function(k){return /tab/i.test(k.getAttribute('class')||'');});var ref=null;for(i=kids.length-1;i>=0;i--){if(!/active|selected|\bon\b|current/i.test(kids[i].className)){ref=kids[i];break;}}ref=ref||kids[kids.length-1];b.className=(ref?ref.className:'')+' ncm-tab';b.removeAttribute('style');b.setAttribute('style','margin-left:auto;border-left:1px solid rgba(128,128,128,.4);border-radius:0;padding-left:16px;white-space:nowrap;flex:none');tb.appendChild(b);var sep='border-left:1px solid rgba(128,128,128,.4)';var hb=null,th=document.getElementById('theme-btn');var all=document.querySelectorAll('button,a');for(i=0;i<all.length;i++){var y=all[i];if(y===b||y.closest('.ncm-pn')||y.closest('.ncm-bar'))continue;var tx=(y.textContent||'').trim();if(!hb&&/^\W*como usar\W*$/i.test(tx)&&tb.contains(y)===false){hb=y;}if(!th&&/^\W*(dark|light|tema|escuro|claro)\W*$/i.test(tx)&&/theme/i.test((y.getAttribute('onclick')||'')+y.id+y.className)){th=y;}}
var cs=ref?getComputedStyle(ref):null;var fit=function(e){if(!cs)return;['fontSize','fontFamily','fontWeight','lineHeight','letterSpacing','color'].forEach(function(k){var v=cs[k];if(v)e.style.setProperty(k.replace(/[A-Z]/g,function(m){return '-'+m.toLowerCase()}),v,'important');});e.style.setProperty('padding','0 14px','important');};fit(b);var mv=function(e,sp){if(!e)return;e.classList.add('ncm-moved');e.setAttribute('style',(sp?sep+';':'')+(sp?'margin-left:auto;':''));tb.appendChild(e);fit(e);};if(hb){mv(hb,false);b.setAttribute('style',b.getAttribute('style')+';margin-right:0');}if(th){th.setAttribute('data-ncm','1');mv(th,false);th.style.cssText=sep+';';fit(th);th.style.setProperty('padding-left','16px','important');}}
else{var t=document.getElementById('theme-btn');if(!t){var bs=document.querySelectorAll('button,a');for(i=0;i<bs.length;i++){var x=bs[i];if(x===b)continue;if(/theme|dark|tema/i.test((x.id||'')+' '+(x.className&&x.className.baseVal===undefined?x.className:'')+' '+(x.textContent||'')+' '+(x.getAttribute('onclick')||''))&&!x.closest('.ncm-pn')){t=x;break;}}}if(t&&t.parentNode&&t.parentNode!==document.body){t.parentNode.insertBefore(b,t);b.classList.add('in');}else{var w=document.createElement('div');w.className='ncm-bar';w.appendChild(b);b.classList.add('in');document.body.insertBefore(w,document.body.firstChild);}}function o(){k.classList.add('on');p.classList.add('on');b.setAttribute('aria-expanded','true');var x=p.querySelector('.ncm-x');if(x)x.focus();}function c(){k.classList.remove('on');p.classList.remove('on');b.setAttribute('aria-expanded','false');b.focus();}b.addEventListener('click',o);k.addEventListener('click',c);p.querySelector('.ncm-x').addEventListener('click',c);document.addEventListener('keydown',function(e){if(e.key==='Escape'&&p.classList.contains('on'))c();});})();</script>"""

SHELL_FAMILIES = ("p2c-", "ti-", "adops-", "dados-", "fo-")


def txt(s, n=70):
    s = re.sub(r"<[^>]+>", " ", s or "")
    s = H.unescape(re.sub(r"\s+", " ", s)).strip()
    s = re.sub(r"^[^\w\(\[\"'À-ÿ]+", "", s).strip()
    return s if len(s) <= n else s[: n - 1] + "…"


def esc(s):
    return H.escape(s, quote=False)


def uniq(seq, limit):
    out, seen = [], set()
    for x in seq:
        k = x.lower()
        if x and k not in seen:
            seen.add(k)
            out.append(x)
        if len(out) >= limit:
            break
    return out


def read(p):
    try:
        return open(p, encoding="utf-8").read()
    except OSError:
        return ""


def parse_readme(md):
    r = {"title": "", "desc": "", "feat": [], "note": "", "cat": ""}
    m = re.search(r"^# (.+)$", md, re.M)
    if m:
        r["title"] = m.group(1).strip()
        rest = md[m.end():]
        for para in re.split(r"\n\s*\n", rest):
            p = para.strip()
            if p and not p.startswith(("**URL", ">", "<!--", "[", "##", "🔗", "|", "```", "-")):
                r["desc"] = re.sub(r"\s+", " ", p)
                break
    m = re.search(r"^## Funcionalidades\s*\n(.*?)(?=^## |\Z)", md, re.M | re.S)
    if m:
        r["feat"] = [re.sub(r"\s+", " ", x).strip() for x in re.findall(r"^[-*] (.+)$", m.group(1), re.M)]
    m = re.search(r"^> (.+)$", md, re.M)
    if m:
        r["note"] = m.group(1).strip()
    m = re.search(r"^## Categoria\s*\n+(.+)$", md, re.M)
    if m:
        r["cat"] = m.group(1).strip()
    return r


def parse_page(h):
    h = re.sub(r"<script\b.*?</script>", " ", h, flags=re.S | re.I)
    h = re.sub(r"<style\b.*?</style>", " ", h, flags=re.S | re.I)
    skip = re.compile(r"tema|theme|^◑$|^🌓|fechar|^×$|^x$", re.I)
    btns = uniq([txt(x, 48) for x in re.findall(r"<button\b[^>]*>(.*?)</button>", h, re.S | re.I)
                 if not skip.search(txt(x, 48))], 14)
    prim = re.search(r"<button\b[^>]*class=\"[^\"]*(?:primary|pri)\b[^\"]*\"[^>]*>(.*?)</button>", h, re.S | re.I)
    labels = uniq([txt(x, 56) for x in re.findall(r"<label\b[^>]*>(.*?)</label>", h, re.S | re.I)], 14)
    heads = uniq([txt(x, 56) for x in re.findall(r"<h[23]\b[^>]*>(.*?)</h[23]>", h, re.S | re.I)]
                 + [txt(x, 56) for x in re.findall(r"<div class=\"sec\">(.*?)</div>", h, re.S | re.I)], 12)
    ph = uniq([H.unescape(x) for x in re.findall(r"<textarea\b[^>]*placeholder=\"([^\"]*)\"", h, re.I)], 2)
    tabs = uniq([txt(x, 30) for x in re.findall(r"<button\b[^>]*class=\"[^\"]*tab[^\"]*\"[^>]*>(.*?)</button>", h, re.S | re.I)], 10)
    return {"btns": btns, "prim": txt(prim.group(1), 48) if prim else "", "labels": labels, "heads": heads, "ph": ph, "tabs": tabs}


def li(items):
    return "<ul>" + "".join("<li>%s</li>" % i for i in items) + "</ul>"


def steps_for(name, rd, pg, raw):
    b = lambda s: "<b>%s</b>" % esc(s)
    others = [x for x in pg["btns"] if x != pg["prim"]]
    if name.startswith("nc-"):
        s = ["Cole os valores na caixa da esquerda, <b>um por linha</b>."
             + (" Exemplo de formato: <code>%s</code>." % esc(pg["ph"][0].split("\n")[0]) if pg["ph"] else "")]
        if pg["labels"]:
            s.append("Se houver campos de ajuste (%s), preencha antes de aplicar." % ", ".join(esc(x) for x in pg["labels"][:5]))
        s.append("Clique em %s." % b(pg["prim"] or "Aplicar"))
        s.append("Confira o resultado linha a linha e os totais na tela.")
        cp = [x for x in others if re.search(r"copi|csv|baix|export", x, re.I)]
        s.append("Use %s para levar o resultado ao Sheets ou ao seu arquivo." % (" ou ".join(b(x) for x in cp[:3]) if cp else "os botões de copiar e exportar"))
        return s
    if name.startswith("bulk-"):
        return [
            "Escolha a <b>aba</b> da entidade que quer preencher (por exemplo, campanhas, depois anúncios).",
            "Preencha a grade, ou cole direto do Google Sheets/Excel, ou use %s." % b("Importar CSV/TSV"),
            "Use o botão de preencher para baixo (⬇) no cabeçalho da coluna, %s e %s para ganhar tempo." % (b("+ Linha"), "duplicar linha"),
            "Acompanhe o painel de <b>validação</b>: erros (vermelho) impedem o upload; avisos (amarelo) são recomendações.",
            "Quando os erros forem zero, use %s ou %s." % (b("Exportar CSV da aba"), b("Exportar todas as abas")),
            "Antes de subir na plataforma, confirme as colunas com o modelo oficial dela (esta página usa um modelo simplificado).",
        ]
    if name in ("remapeador-colunas",):
        return [
            "Cole (ou carregue) a exportação na caixa <b>1. Origem</b>, com cabeçalho.",
            "Em <b>2. Destino</b> cole o cabeçalho do modelo, ou escolha um da <b>Biblioteca de modelos</b>. Sem destino, a ferramenta espelha a origem.",
            "Confira o <b>mapeamento automático</b> na tabela: troque a coluna de origem, fixe valores, renomeie, reordene ou remova colunas.",
            "Use <b>Padronizar</b> para converter datas e números de uma vez.",
            "Corrija qualquer célula direto em <b>Resultado</b>, se precisar.",
            "Escolha separador e codificação e clique em <b>Baixar CSV</b> (ou copie o TSV).",
        ]
    if name.startswith(SHELL_FAMILIES):
        fmt = next((f for f in rd["feat"] if re.search(r"formato|cole|preencha|uma por linha|um por linha", f, re.I)), "")
        fmt = re.sub(r"\s*Ou clique em Exemplo\.?", "", fmt)
        s = ["Leia a linha de formato no topo da página%s." % (": <i>%s</i>" % esc(fmt) if fmt else "")]
        if "noinp" in raw:
            s = ["A ferramenta não tem caixa de dados: preencha os <b>parâmetros</b> e o resultado se atualiza sozinho."]
        else:
            s.append("Cole os dados (do Google Sheets ou Excel, ou texto) na caixa, ou clique em %s para ver um caso pronto." % b("Exemplo"))
            s.append("Ajuste os <b>parâmetros</b> abaixo da caixa, se houver.")
            s.append("Clique em %s." % b("Calcular"))
        s.append("Leia os <b>indicadores</b> no topo e as <b>tabelas</b> logo abaixo.")
        s.append("Use %s ou %s para levar o resultado à planilha." % (b("Exportar CSV"), b("Copiar TSV")))
        return s
    # genérico (páginas feitas à mão)
    s = ["Abra a ferramenta e leia o título e a descrição no topo."]
    if pg["tabs"]:
        s.append("Navegue pelas abas: %s." % ", ".join(esc(x) for x in pg["tabs"][:8]))
    if pg["labels"]:
        s.append("Preencha os campos: %s." % ", ".join(esc(x) for x in pg["labels"][:8]))
    if pg["prim"]:
        s.append("Acione %s para gerar o resultado." % b(pg["prim"]))
    elif pg["btns"]:
        s.append("Use os botões da tela (%s)." % ", ".join(esc(x) for x in pg["btns"][:5]))
    s.append("Confira o resultado e, se houver, copie ou exporte pelos botões correspondentes.")
    return s


def build(name, readme, page_html):
    rd = parse_readme(readme)
    pg = parse_page(page_html)
    title = rd["title"] or (re.search(r"<title>(.*?)</title>", page_html, re.S | re.I) or [None, name])[1]
    title = txt(title, 90)
    desc = rd["desc"]
    if not desc:
        m = re.search(r'<meta name="description" content="([^"]*)"', page_html, re.I)
        desc = H.unescape(m.group(1)) if m else ""
    raw = "noinp" if re.search(r"NOINP=true", page_html) else ""
    steps = steps_for(name, rd, pg, raw)
    out = ["<h2>📖 Manual: %s</h2>" % esc(title)]
    if desc:
        out.append("<p>%s</p>" % esc(desc))
    out.append("<h3>Passo a passo</h3><ol>%s</ol>" % "".join("<li>%s</li>" % s for s in steps))
    feats = [f for f in rd["feat"] if not f.lower().startswith("uso:")]
    if feats:
        out.append("<h3>O que a ferramenta oferece</h3>" + li(esc(f) for f in feats[:10]))
    if rd["note"]:
        out.append("<h3>Atenção</h3><p>%s</p>" % esc(re.sub(r"</?code>", "", rd["note"])))
    use = next((f for f in rd["feat"] if f.lower().startswith("uso:")), "")
    if not name.startswith(("nc-", "bulk-")) and not name.startswith(SHELL_FAMILIES) and pg["heads"]:
        out.append("<h3>Seções da página</h3>" + li(esc(x) for x in pg["heads"][:8]))
    out.append("<h3>Dicas gerais</h3>" + li([
        "O botão <b>🌓</b> troca entre tema claro e escuro (a escolha fica salva neste navegador).",
        "Tudo roda no seu navegador: os dados não são enviados a nenhum servidor.",
        "Cole direto do Google Sheets ou Excel quando a ferramenta aceitar colunas.",
    ]))
    ft = esc(use[5:].strip()) if use else ""
    out.append('<div class="ncm-ft">%sPasta: <code>ferramentas/%s/</code> · tecle <b>Esc</b> para fechar.</div>' % ("Uso: %s · " % ft if ft else "", esc(name)))
    panel = "".join(out)
    return (START + "\n" + CSS + '\n<div class="ncm"><button type="button" class="ncm-btn" id="ncm-open" aria-haspopup="dialog" aria-expanded="false" title="Como usar esta ferramenta">📖 Manual</button>'
            '<div class="ncm-bk" id="ncm-bk"></div><aside class="ncm-pn" id="ncm-pn" role="dialog" aria-label="Manual de uso"><button type="button" class="ncm-x">Fechar ✕</button>'
            + panel + "</aside></div>\n" + JS + "\n" + END)


def apply(name):
    p = os.path.join(ROOT, name, "index.html")
    if not os.path.isfile(p):
        return None
    h = read(p)
    block = build(name, read(os.path.join(ROOT, name, "README.md")), h)
    if START in h and END in h:
        new = re.sub(re.escape(START) + r".*?" + re.escape(END), lambda m: block, h, flags=re.S)
    elif re.search(r"</body>", h, re.I):
        i = h.lower().rfind("</body>")
        new = h[:i] + block + "\n" + h[i:]
    else:
        new = h + "\n" + block + "\n"
    if new != h:
        open(p, "w", encoding="utf-8").write(new)
        return True
    return False


def main():
    names = sys.argv[1:] or sorted(d for d in os.listdir(ROOT) if os.path.isdir(os.path.join(ROOT, d)))
    ch = sk = 0
    for n in names:
        r = apply(n)
        if r is None:
            sk += 1
        elif r:
            ch += 1
    print("manual: %d atualizadas, %d sem alteração/ignoradas" % (ch, len(names) - ch))


if __name__ == "__main__":
    main()
