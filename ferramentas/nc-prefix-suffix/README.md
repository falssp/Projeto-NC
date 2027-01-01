# NC Prefix / Suffix

Adiciona prefixo e sufixo às NCs com filtros de inclusão e exclusão.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/nc-prefix-suffix/

## Funcionalidades

- Configuração de prefixo e sufixo livres
- Filtro de inclusão: aplica somente se NC contiver determinado trecho
- Filtro de exclusão: ignora NCs que contiverem determinado trecho
- Preview automático (debounce 300ms) ao digitar
- Tabs: Todas / Modificadas / Ignoradas
- Copiar todas as NCs resultantes para clipboard
- Exportação CSV: nc_original, nc_resultado, status

## Arquivos

```
ferramentas/nc-prefix-suffix/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.
