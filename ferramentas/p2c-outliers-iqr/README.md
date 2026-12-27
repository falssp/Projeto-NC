<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **p2c-outliers-iqr** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# P2C Outliers por IQR

Encontre valores atípicos pela regra de Tukey (quartis e cercas) e veja o impacto na média.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/p2c-outliers-iqr/

> Cercas = Q1 − k·IQR e Q3 + k·IQR (k = 1,5 padrão; 3 para extremos). Não remove nada: só aponta. Confira a causa antes de excluir.

## Funcionalidades
- Formato por linha: rótulo ; valor ou apenas o valor. Ou clique em Exemplo.
- Resultados em tabelas e KPIs, com exportação em CSV e cópia em TSV
- Aceita colagem direta do Google Sheets/Excel (colunas separadas por tab)
- Offline: nada é enviado a servidor
- Uso: back office (operação)

## Arquivos

```
ferramentas/p2c-outliers-iqr/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/p2c-outliers-iqr/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/p2c-outliers-iqr/)
<!-- links:end -->
