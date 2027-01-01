#!/usr/bin/env python3
"""Pede aos buscadores para não indexar nenhuma página publicada.

Roda nos workflows, sobre a cópia que vai para o gh-pages: páginas novas já saem
com a marcação, sem precisar lembrar de colocá-la no código.

Uso: python3 scripts/noindex.py <pasta ou arquivo> [...]
"""
import os
import re
import sys

META = b'<meta name="robots" content="noindex, nofollow">'
ROBOTS = re.compile(rb'<meta\s[^>]*name\s*=\s*["\']robots["\'][^>]*>', re.I)


def marcar(html):
    # Só olha antes do primeiro <script>: "<head>" dentro de texto de JavaScript não conta
    m = re.search(rb'<script', html, re.I)
    fim = m.start() if m else len(html)
    topo, resto = html[:fim], html[fim:]
    if ROBOTS.search(topo):
        return ROBOTS.sub(META, topo, count=1) + resto
    for padrao in (rb'<head(\s[^>]*)?>', rb'<meta\s+charset[^>]*>', rb'<html(\s[^>]*)?>', rb'<!doctype[^>]*>'):
        m = re.search(padrao, topo, re.I)
        if m:
            return html[:m.end()] + META + html[m.end():]
    return META + html


def arquivos(caminho):
    if os.path.isfile(caminho):
        yield caminho
    for raiz, pastas, nomes in os.walk(caminho):
        pastas[:] = [p for p in pastas if p != '.git']
        for n in nomes:
            if n.lower().endswith(('.html', '.htm')):
                yield os.path.join(raiz, n)


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    total = 0
    for alvo in sys.argv[1:]:
        for arq in arquivos(alvo):
            with open(arq, 'rb') as f:
                antes = f.read()
            depois = marcar(antes)
            if depois != antes:
                with open(arq, 'wb') as f:
                    f.write(depois)
            total += 1
    print(f'{total} páginas marcadas como noindex.')
