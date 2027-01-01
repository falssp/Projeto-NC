#!/usr/bin/env python3
"""
check-virada-adp.py — Confere se a virada do ADP para o Google Sheets funcionou nas páginas publicadas.

Abre a página de download e o manual (Chrome headless via Playwright) e confirma:
  • download: o botão principal abre o Google Sheets e o Excel 6.1 aparece como legado/desatualizado
  • manual:   o aviso "O ADP agora é a planilha em Google Sheets" está visível

Uso:  python3 scripts/check-virada-adp.py [BASE_URL] [--modo sheets]
  BASE_URL padrão: https://falssp.github.io/Projeto-NC/Arquivos/ADP
  --modo sheets  força o modo de janeiro (para testar antes da data)
Sai com código 1 se algo falhar (o GitHub avisa por e-mail quando o workflow falha).
"""
import sys
from playwright.sync_api import sync_playwright

args = [a for a in sys.argv[1:] if not a.startswith('--') and a != 'sheets']
base = (args[0] if args else 'https://falssp.github.io/Projeto-NC/Arquivos/ADP').rstrip('/')
modo = '?modo=sheets' if '--modo' in sys.argv else ''
erros = []


def falha(m):
    erros.append(m)
    print('❌', m)


def ok(m):
    print('✅', m)


with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox'])
    pg = b.new_page()
    pg.goto(f'{base}/index.html{modo}', wait_until='networkidle')
    pg.wait_for_timeout(1500)
    btn = pg.locator('#adp-btn')
    href = btn.get_attribute('href') or ''
    txt = btn.inner_text()
    if href.startswith('https://docs.google.com/spreadsheets/d/') and 'Google Sheets' in txt:
        ok(f'Download: botão principal abre o Sheets ({txt.strip()})')
    else:
        falha(f'Download: botão principal NÃO abre o Sheets (texto="{txt.strip()}", href="{href[:80]}")')
    if pg.locator('#legacy').is_visible() and 'desatualizada' in pg.locator('#legacy').inner_text():
        ok('Download: Excel 6.1 aparece como legado/desatualizado')
    else:
        falha('Download: bloco do Excel legado não está visível')
    if pg.locator('#howto').is_visible():
        ok('Download: explicação do menu "Criar novo ADP" visível')
    else:
        falha('Download: explicação do menu "Criar novo ADP" não está visível')

    pg.goto(f'{base}/Manual/manual_adp_stormx.html{modo}', wait_until='networkidle')
    pg.wait_for_timeout(1000)
    aviso = pg.locator('#aviso-sheets-txt').inner_text()
    if 'agora é a planilha em Google Sheets' in aviso:
        ok('Manual: aviso do Sheets visível')
    else:
        falha(f'Manual: aviso do Sheets não é o de janeiro ("{aviso[:60]}...")')
    b.close()

print()
sys.exit(1 if erros else 0)
