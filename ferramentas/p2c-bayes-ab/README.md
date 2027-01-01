<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **p2c-bayes-ab** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# P2C A/B Bayesiano

Probabilidade de cada variante superar o controle, lift esperado e risco de escolher a variante errada.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/p2c-bayes-ab/

> Priors Beta(1,1) e aproximação normal dos posteriores, boa com amostras médias/grandes. Probabilidade ≥ 95% costuma ser considerada forte. Não é a mesma coisa que p-valor.

## Funcionalidades
- Formato por linha: variante ; amostra ; conversões. A primeira linha é o controle. Ou clique em Exemplo.
- Resultados em tabelas e KPIs, com exportação em CSV e cópia em TSV
- Aceita colagem direta do Google Sheets/Excel (colunas separadas por tab)
- Offline: nada é enviado a servidor
- Uso: back office (operação)

## Arquivos

```
ferramentas/p2c-bayes-ab/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/p2c-bayes-ab/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/p2c-bayes-ab/)
<!-- links:end -->
