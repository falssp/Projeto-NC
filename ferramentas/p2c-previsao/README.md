<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **p2c-previsao** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# P2C Previsão Simples

Projete os próximos períodos com tendência linear, média móvel e faixa de incerteza, a partir da série histórica.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/p2c-previsao/

> Previsão linear simples: não captura sazonalidade nem eventos. A faixa usa ±1,96 desvios do erro de ajuste e é uma estimativa grosseira. Para séries sazonais, divida pelo índice sazonal antes (veja a ferramenta de sazonalidade).

## Funcionalidades
- Formato por linha: período ; valor (ex.: Jan ; 1200) ou apenas o valor. Ou clique em Exemplo.
- Resultados em tabelas e KPIs, com exportação em CSV e cópia em TSV
- Aceita colagem direta do Google Sheets/Excel (colunas separadas por tab)
- Offline: nada é enviado a servidor
- Uso: back office (operação)

## Arquivos

```
ferramentas/p2c-previsao/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/p2c-previsao/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/p2c-previsao/)
<!-- links:end -->
