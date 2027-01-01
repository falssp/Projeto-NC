<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **p2c-ewma** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# P2C Suavização Exponencial (EWMA)

Suavize uma série com média móvel exponencial e compare com a média móvel simples e o valor bruto.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/p2c-ewma/

> EWMA: s_t = α·x_t + (1−α)·s_{t−1}. α alto reage rápido; α baixo suaviza mais. A última coluna é o desvio do valor contra a tendência suavizada.

## Funcionalidades
- Formato por linha: período ; valor ou apenas o valor. Ou clique em Exemplo.
- Resultados em tabelas e KPIs, com exportação em CSV e cópia em TSV
- Aceita colagem direta do Google Sheets/Excel (colunas separadas por tab)
- Offline: nada é enviado a servidor
- Uso: back office (operação)

## Arquivos

```
ferramentas/p2c-ewma/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/p2c-ewma/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/p2c-ewma/)
<!-- links:end -->
