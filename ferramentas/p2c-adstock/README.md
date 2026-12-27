<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **p2c-adstock** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# P2C Adstock e Saturação

Aplique adstock (efeito residual da mídia) e curva de saturação de Hill a uma série de investimento.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/p2c-adstock/

> Adstock: a_t = x_t + decaimento·a_{t−1}. Saturação de Hill: a^S ÷ (a^S + K^S). K = ponto de meia saturação (0 usa a média do adstock). É transformação de insumo de MMM, não um modelo completo.

## Funcionalidades
- Formato por linha: período ; investimento ou apenas o valor. Ou clique em Exemplo.
- Resultados em tabelas e KPIs, com exportação em CSV e cópia em TSV
- Aceita colagem direta do Google Sheets/Excel (colunas separadas por tab)
- Offline: nada é enviado a servidor
- Uso: back office (operação)

## Arquivos

```
ferramentas/p2c-adstock/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/p2c-adstock/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/p2c-adstock/)
<!-- links:end -->
