#!/usr/bin/env python3
"""
update-readmes.py — Mantém as contagens dos READMEs de Arquivos/ADP e Arquivos/RM em dia.

Para cada pasta de ano com .xlsx:
  • README do ano: reescreve o bloco entre <!-- auto:start --> e <!-- auto:end -->
    (intervalo de versões, quantidade e última versão). Se o bloco ainda não existe,
    ele substitui a tabela "| Intervalo | Versões |" + linha "Última versão..." antiga.
  • README do tipo (ADP/RM): atualiza a linha "  AAAA/  → versões vX a vY" na seção Estrutura.

Idempotente. Chamado por .github/workflows/update-latest.yml (depois do update_latest.py).
Stdlib pura.
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

PARSERS = {
    'ADP': lambda n: (lambda m: (int(m[1]), int(m[2])) if m else None)(re.search(r'Merge_(\d+)_(\d+)\.xlsx$', n, re.I)),
    'RM':  lambda n: (lambda m: (int(m[1]), int(m[2] or 0)) if m else None)(re.search(r'v(\d+)(?:\.(\d+))?\.xlsx$', n, re.I)),
}

# Textos específicos por (tipo, ano). Padrão: "Última versão do ano".
ROTULO_ULTIMA = {('ADP', '2026'): 'Última versão em Excel (utilizada até o fim de 2026)'}
SUFIXO_CONTAGEM = {('RM', '2026'): ' (+ v5.2, só no OneDrive)'}
SUFIXO_PASTA = {('ADP', '2026'): ' (última em Excel; a partir de jan/2027 o ADP passa a ser o Google Sheets)'}


def fmt(tipo, v):
    return f'v{v[0]}.{v[1]}' if tipo == 'ADP' or v[1] else f'v{v[0]}'


def main():
    mudou = []
    for tipo in ('ADP', 'RM'):
        base = ROOT / 'Arquivos' / tipo
        if not base.exists():
            continue
        parse = PARSERS[tipo]
        linhas_estrutura = {}
        for yd in sorted(d for d in base.iterdir() if d.is_dir() and d.name.isdigit()):
            files = [(parse(f.name), f.name) for f in yd.glob('*.xlsx') if parse(f.name)]
            if not files:
                continue
            files.sort()
            lo, hi = files[0][0], files[-1][0]
            n = len(files)
            rng = f'{fmt(tipo, lo)} – {fmt(tipo, hi)}'
            rotulo = ROTULO_ULTIMA.get((tipo, yd.name), 'Última versão do ano')
            bloco = (
                '<!-- auto:start -->\n'
                '| Intervalo | Versões |\n|-----------|---------|\n'
                f'| {rng} | {n} versões{SUFIXO_CONTAGEM.get((tipo, yd.name), "")} |\n\n'
                f'{rotulo}: `{files[-1][1]}`\n'
                '<!-- auto:end -->'
            )
            rd = yd / 'README.md'
            if rd.exists():
                s = rd.read_text(encoding='utf-8')
                if '<!-- auto:start -->' in s:
                    novo = re.sub(r'<!-- auto:start -->.*?<!-- auto:end -->', lambda m: bloco, s, flags=re.S)
                else:
                    novo = re.sub(r'\| Intervalo \| Versões \|\n\|[-| ]+\|\n\|[^\n]*\|\n\n?Última versão[^\n]*\n',
                                  lambda m: bloco + '\n', s, count=1)
                    if novo == s:
                        print(f'ℹ {rd.relative_to(ROOT)}: sem bloco de versões (nada alterado)')
                if novo != s:
                    rd.write_text(novo, encoding='utf-8')
                    mudou.append(str(rd.relative_to(ROOT)))
            if tipo == 'ADP':
                txt = f'versões {fmt(tipo, lo)} a {fmt(tipo, hi)}'
            else:
                txt = f'versões {fmt(tipo, lo)} a {fmt(tipo, hi)}'
            linhas_estrutura[yd.name] = txt + SUFIXO_PASTA.get((tipo, yd.name), '')

        rt = base / 'README.md'
        if rt.exists() and linhas_estrutura:
            s = rt.read_text(encoding='utf-8')
            novo = s
            for ano, txt in linhas_estrutura.items():
                novo = re.sub(rf'^(  {ano}/\s+→ ).*$', lambda m: m.group(1) + txt, novo, flags=re.M)
            if novo != s:
                rt.write_text(novo, encoding='utf-8')
                mudou.append(str(rt.relative_to(ROOT)))
    print('README(s) atualizado(s):', ', '.join(mudou) if mudou else 'nenhum (já estavam em dia)')


if __name__ == '__main__':
    main()
