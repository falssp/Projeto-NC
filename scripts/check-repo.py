#!/usr/bin/env python3
"""
check-repo.py — Checagens rápidas a cada push (sem rede, sem dependências além de PyYAML).

  1. Workflows (.github/workflows/*.yml): YAML válido e com gatilho `on`
  2. F2: config/platforms.json bate com os config/{id}.json (nos dois sentidos)
  3. F2: todos os JSONs de config/ são JSON válido
  4. F5: nenhuma página (.page / #page-*) dentro de #tb (causa do bug de layout "fora da tela")
  5. ADP: latest.json válido e apontando para um arquivo que existe

Saída 0 = tudo certo; 1 = algum problema (lista no final).
"""
import json, sys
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

print()
if erros:
    print(f'{len(erros)} problema(s).')
    sys.exit(1)
print('Tudo certo.')
