<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **p2c-budget-mix** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# P2C Mix de Verba (Retornos Decrescentes)

Distribua a verba entre canais com retornos decrescentes (curva de resposta) e compare com a alocação atual.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/p2c-budget-mix/

> Modelo: receita = a × custo^b por canal, com a mesma elasticidade b (entre 0 e 1; quanto menor, mais rápido satura). A alocação ótima iguala o retorno marginal entre os canais, respeitando a variação máxima por canal (use 0 para liberar). É uma simulação a partir de um único ponto por canal: use como hipótese, valide com testes.

## Funcionalidades
- Formato por linha: canal ; custo atual ; receita atual (ex.: search ; 9000 ; 27000). Ou clique em Exemplo.
- Resultados em tabelas e KPIs, com exportação em CSV e cópia em TSV
- Aceita colagem direta do Google Sheets/Excel (colunas separadas por tab)
- Offline: nada é enviado a servidor
- Uso: back office (operação)

## Arquivos

```
ferramentas/p2c-budget-mix/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/p2c-budget-mix/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/p2c-budget-mix/)
<!-- links:end -->
