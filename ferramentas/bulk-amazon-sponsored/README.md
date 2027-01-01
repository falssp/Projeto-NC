<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **bulk-amazon-sponsored** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Bulk Amazon Sponsored Ads

Campanhas, grupos, produtos, palavras-chave e negativas de Sponsored Products/Brands em planilha, com validação de lance e orçamento.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/bulk-amazon-sponsored/

> Estrutura Campaign → Ad Group → Product Ads/Keywords/Negatives com orçamento diário, lance e tipo de correspondência. Modelo de apoio no estilo da planilha de ação em massa: confira o mapeamento de colunas antes de importar.

## Funcionalidades
- Abas: Campaigns, Ad Groups, Product Ads, Keywords, Negative Keywords
- Colar direto do Google Sheets/Excel (TSV), importar CSV/TSV e preencher para baixo
- Validação ao vivo: obrigatórios, listas, datas, tamanhos, URLs, duplicados e referências entre abas
- Checagem de nomenclatura (sem espaço/acento, minúsculas, mínimo de segmentos "_")
- Exporta CSV por aba (UTF-8) ou copia TSV para colar na planilha; datas em AAAA-MM-DD, DD/MM/AAAA ou MM/DD/AAAA
- Rascunho salvo no navegador; offline, sem envio de dados
- Uso: back office (operação)

## Arquivos

```
ferramentas/bulk-amazon-sponsored/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/bulk-amazon-sponsored/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/bulk-amazon-sponsored/)
<!-- links:end -->
