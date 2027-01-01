#!/usr/bin/env python3
"""
check-repo.py — Checagens rápidas a cada push (sem rede, sem dependências além de PyYAML).

  1. Workflows (.github/workflows/*.yml): YAML válido e com gatilho `on`
  2. F2: config/platforms.json bate com os config/{id}.json (nos dois sentidos)
  3. F2: todos os JSONs de config/ são JSON válido
  4. F5: nenhuma página (.page / #page-*) dentro de #tb (causa do bug de layout "fora da tela")
  5. ADP: latest.json válido e apontando para um arquivo que existe
  6. Links relativos em .md e .html apontando para arquivos que existem
     (conhecidos e ainda não corrigidos ficam em scripts/links-conhecidos.txt: aparecem como aviso, não falham)

Saída 0 = tudo certo; 1 = algum problema (lista no final).
"""
import json, re, sys
from urllib.parse import unquote
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
erros = []


def erro(msg):
    erros.append(msg)
    print(f'❌ {msg}')


def ok(msg):
    print(f'✅ {msg}')


# ── 1. Workflows ──────────────────────────────────────────────────────────────
try:
    import yaml
except ImportError:
    yaml = None
    erro('PyYAML não instalado (pip install pyyaml)')

if yaml:
    wfs = sorted((ROOT / '.github' / 'workflows').glob('*.y*ml'))
    bad = 0
    for wf in wfs:
        try:
            d = yaml.safe_load(wf.read_text(encoding='utf-8'))
            # `on` vira True no YAML 1.1
            if not isinstance(d, dict) or not (d.get('on') or d.get(True)):
                raise ValueError("sem gatilho 'on'")
            if not d.get('jobs'):
                raise ValueError("sem 'jobs'")
        except Exception as e:
            bad += 1
            erro(f'Workflow inválido: {wf.name} — {str(e).splitlines()[0]}')
    if not bad:
        ok(f'{len(wfs)} workflows com YAML válido')

# ── 2 e 3. F2 ─────────────────────────────────────────────────────────────────
cfg = ROOT / 'F2-Gerador' / 'web' / 'config'
if cfg.exists():
    for f in sorted(cfg.glob('*.json')):
        try:
            json.loads(f.read_text(encoding='utf-8'))
        except Exception as e:
            erro(f'JSON inválido: {f.relative_to(ROOT)} — {e}')
    manifest = json.loads((cfg / 'platforms.json').read_text(encoding='utf-8'))
    arquivos = {p.stem for p in cfg.glob('*.json')
                if not p.stem.startswith('env') and p.stem not in ('lists', 'platforms')}
    so_json = sorted(arquivos - set(manifest))
    so_manifesto = sorted(set(manifest) - arquivos)
    dup = sorted({i for i in manifest if manifest.count(i) > 1})
    if so_json:
        erro(f'JSON de plataforma fora de platforms.json (F2 não carrega): {", ".join(so_json)}')
    if so_manifesto:
        erro(f'platforms.json lista id sem arquivo: {", ".join(so_manifesto)}')
    if dup:
        erro(f'platforms.json com id repetido: {", ".join(dup)}')
    if not (so_json or so_manifesto or dup):
        ok(f'F2: {len(manifest)} plataformas em platforms.json = arquivos em config/')

# ── 4. F5: páginas dentro de #tb ──────────────────────────────────────────────
class P(HTMLParser):
    VOID = {'meta', 'link', 'br', 'hr', 'img', 'input', 'source', 'col', 'area', 'base', 'wbr'}

    def __init__(self):
        super().__init__()
        self.stack, self.problemas = [], []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        ident = a.get('id', '')
        cls = (a.get('class') or '').split()
        if tag in self.VOID:
            return
        dentro_tb = any(i == 'tb' for _, i in self.stack)
        if dentro_tb and (ident.startswith('page-') or ident.startswith('panel-') or 'page' in cls):
            self.problemas.append(ident or '.page')
        self.stack.append((tag, ident))

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]
                break


f5 = ROOT / 'F5-Flashtalking' / 'index.html'
if f5.exists():
    p = P()
    p.feed(f5.read_text(encoding='utf-8'))
    if p.problemas:
        erro(f'F5: páginas dentro de #tb (some da tela): {", ".join(p.problemas)}')
    else:
        ok('F5: #tb só contém título e ações (nenhuma página aninhada)')

# ── 5. ADP latest.json ────────────────────────────────────────────────────────
lj = ROOT / 'Arquivos' / 'ADP' / 'latest.json'
if lj.exists():
    try:
        d = json.loads(lj.read_text(encoding='utf-8'))
        alvo = ROOT / 'Arquivos' / 'ADP' / d['path']
        if alvo.exists():
            ok(f'ADP: latest.json → {d["path"]} existe')
        else:
            erro(f'ADP: latest.json aponta para arquivo inexistente: {d["path"]}')
    except Exception as e:
        erro(f'ADP: latest.json inválido — {e}')

# ── 6. Links relativos quebrados (.md e .html) ───────────────────────────────
SKIP_DIRS = {'.git', 'node_modules'}
conhecidos = set()
kf = ROOT / 'scripts' / 'links-conhecidos.txt'
if kf.exists():
    conhecidos = {l.strip() for l in kf.read_text(encoding='utf-8').splitlines() if l.strip() and not l.startswith('#')}


def alvo_existe(base, link):
    """O link é relativo ao arquivo; '/Projeto-NC/x' é a raiz do site (= raiz do repo)."""
    for cand in (link, link.split('#')[0].split('?')[0]):   # arquivos com '#' no nome existem
        if not cand:
            return True
        cand = unquote(cand)
        if cand.startswith('/Projeto-NC/') or cand == '/Projeto-NC':
            t = ROOT / cand[len('/Projeto-NC'):].lstrip('/')
        elif cand.startswith('/'):
            t = ROOT / cand.lstrip('/')
        else:
            t = base / cand
        if t.exists():
            return True
    return False


novos, antigos, total = [], [], 0
for f in ROOT.rglob('*'):
    if f.suffix not in ('.md', '.html') or any(part in SKIP_DIRS for part in f.parts) or not f.is_file():
        continue
    txt = f.read_text(encoding='utf-8', errors='ignore')
    if f.suffix == '.md':
        txt = re.sub(r'```.*?```', '', txt, flags=re.S)
        links = re.findall(r'\]\(([^)\s]+)', txt)
    else:
        txt = re.sub(r'<script.*?</script>', '', txt, flags=re.S)
        links = re.findall(r'(?:href|src)="([^"]+)"', txt)
    for l in links:
        if re.match(r'^(https?:|mailto:|javascript:|data:|tel:|//|#|\{|<)', l) or '${' in l or '+' in l:
            continue
        if '/' not in l and '.' not in l:   # placeholder tipo (url)
            continue
        total += 1
        if not alvo_existe(f.parent, l):
            item = f'{f.relative_to(ROOT).as_posix()} -> {l}'
            (antigos if item in conhecidos else novos).append(item)
for item in novos:
    erro(f'Link quebrado: {item}')
for item in antigos:
    print(f'⚠️  Link quebrado conhecido (links-conhecidos.txt): {item}')
if not novos:
    ok(f'{total} links relativos conferidos, nenhum quebrado novo')

# ── 7. Segurança e dark mode nas ferramentas ─────────────────────────────────
isentas = set()
_iso = ROOT / 'scripts' / 'seguranca-isentas.txt'
if _iso.exists():
    isentas = {l.strip() for l in _iso.read_text(encoding='utf-8').splitlines() if l.strip() and not l.startswith('#')}
sem_csp, sem_dark, sem_view = [], [], []
for f in (ROOT / 'ferramentas').rglob('*.html'):
    rel = f.relative_to(ROOT).as_posix()
    if '/versoes/' in rel or rel in isentas:
        continue
    t = f.read_text(encoding='utf-8', errors='replace')
    if 'http-equiv="refresh"' in t or 'google.script.run' in t:
        continue
    if 'name="viewport"' not in t:
        sem_view.append(rel)
    if 'Content-Security-Policy' not in t:
        sem_csp.append(rel)
    if 'data-theme' not in t:
        sem_dark.append(rel)
for r in sem_csp:
    erro(f'Sem CSP (copiar meta da seção 1 de ferramentas/SECURITY.md): {r}')
for r in sem_dark:
    erro(f'Sem dark mode (#theme-btn + toggleTheme, ver SECURITY.md): {r}')
for r in sem_view:
    erro(f'Sem meta viewport (celular): {r}')
if not sem_csp and not sem_dark and not sem_view:
    ok('Todas as ferramentas têm CSP, dark mode e viewport')

print()
if erros:
    print(f'{len(erros)} problema(s).')
    sys.exit(1)
print('Tudo certo.')
