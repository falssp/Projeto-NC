#!/usr/bin/env python3
"""
check-f2.py — Abre o F2 (Chrome headless) e falha se ele estiver quebrado.

  • sobe um servidor local na pasta F2-Gerador/web
  • para corp e pessoal: a sidebar tem uma entrada por plataforma de config/platforms.json
  • clica em cada plataforma: nenhum erro de JavaScript
  • nenhum arquivo local (config/, js/) com erro 404/500
Erros de rede para hosts externos (GAS, fontes) são ignorados: o teste não depende da internet.

Uso: python3 scripts/check-f2.py   (PLAYWRIGHT_CHROME=/caminho/do/chrome para usar um Chrome do sistema)
"""
import json, os, subprocess, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
WEB = ROOT / 'F2-Gerador' / 'web'
PORT = 8791
ids = json.loads((WEB / 'config' / 'platforms.json').read_text(encoding='utf-8'))
erros = []

srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'],
                       cwd=WEB, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
try:
    with sync_playwright() as p:
        kw = {'args': ['--no-sandbox']}
        if os.environ.get('PLAYWRIGHT_CHROME'):
            kw['executable_path'] = os.environ['PLAYWRIGHT_CHROME']
        b = p.chromium.launch(**kw)
        for env in ('corp', 'pes'):
            pg = b.new_page(viewport={'width': 1400, 'height': 800})
            js_errs, local_bad = [], []
            pg.on('pageerror', lambda e: js_errs.append(str(e)))
            pg.on('response', lambda r: local_bad.append(f'{r.status} {r.url}')
                  if r.status >= 400 and r.url.startswith(f'http://127.0.0.1:{PORT}') else None)
            pg.goto(f'http://127.0.0.1:{PORT}/index.html?env={env}')
            try:
                pg.wait_for_selector('#sidebar button, .sidebar button, aside button', timeout=15000)
            except Exception:
                pass
            pg.wait_for_timeout(1500)
            n = pg.evaluate('PLATFORMS.length')
            if n != len(ids):
                erros.append(f'[{env}] sidebar/PLATFORMS tem {n} plataformas, platforms.json tem {len(ids)}')
            faltam = pg.evaluate('(ids) => ids.filter(id => !PLATFORMS.some(p => p.id === id))', ids)
            if faltam:
                erros.append(f'[{env}] plataformas não carregadas: {", ".join(faltam)}')
            for pl in pg.evaluate('PLATFORMS'):
                try:
                    pg.evaluate('(id) => selectPlatform(PLATFORMS.find(p => p.id === id))', pl['id'])
                except Exception as e:
                    erros.append(f'[{env}] erro ao abrir {pl["id"]}: {str(e).splitlines()[0]}')
            for t in ('faq', 'ia', 'main'):
                pg.evaluate(f"f2TabSwitch('{t}')")
            for e in js_errs:
                erros.append(f'[{env}] erro de JavaScript: {e.splitlines()[0]}')
            for e in local_bad:
                erros.append(f'[{env}] arquivo local com erro: {e}')
            print(f'[{env}] {n} plataformas, {len(js_errs)} erro(s) de JS, {len(local_bad)} arquivo(s) local(is) com erro')
            pg.close()
        b.close()
finally:
    srv.terminate()

for e in erros:
    print('❌', e)
if not erros:
    print('✅ F2 abre, lista todas as plataformas e navega sem erros')
sys.exit(1 if erros else 0)
