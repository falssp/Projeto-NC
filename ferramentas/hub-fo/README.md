<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **hub-fo** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Hub Front Office — relatórios

Resumos e comparativos prontos para enviar ao cliente. Catálogo com busca (12 ferramentas no momento).

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/hub-fo/

## Funcionalidades
- Filtro instantâneo por nome ou palavra
- Atalho para cada ferramenta do pacote
- Gerado por `scripts/gen-hubs.py` a partir de `ferramentas/index.html` (rode de novo ao criar ferramentas)
- Uso: back office (operação)

## Arquivos

```
ferramentas/hub-fo/
├── index.html   ← Catálogo (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.
