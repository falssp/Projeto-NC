<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **bulk-x-ads** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Bulk X Ads

Campanhas, grupos de anúncios e posts promovidos do X em planilha, com validação de objetivo, lance e texto do post.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/bulk-x-ads/

> Estrutura Campaign → Ad Group → Ad com objetivo, orçamento, tipo de lance e limite de texto do post (280 caracteres). Modelo de apoio: confira o mapeamento de colunas antes de importar.

## Funcionalidades
- Abas: Campaigns, Ad Groups, Promoted Posts
- Colar direto do Google Sheets/Excel (TSV), importar CSV/TSV e preencher para baixo
- Validação ao vivo: obrigatórios, listas, datas, tamanhos, URLs, duplicados e referências entre abas
- Checagem de nomenclatura (sem espaço/acento, minúsculas, mínimo de segmentos "_")
- Exporta CSV por aba (UTF-8) ou copia TSV para colar na planilha; datas em AAAA-MM-DD, DD/MM/AAAA ou MM/DD/AAAA
- Rascunho salvo no navegador; offline, sem envio de dados
- Uso: back office (operação)

## Arquivos

```
ferramentas/bulk-x-ads/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/bulk-x-ads/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/bulk-x-ads/)
<!-- links:end -->
