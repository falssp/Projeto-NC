<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **bulk-criteo** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Bulk Criteo

Campanhas, ad sets e anúncios do Criteo em planilha, com validação de objetivo, orçamento e lances.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/bulk-criteo/

> Estrutura Campaign → Ad Set → Ad com objetivo, orçamento, lance/meta e vigência dentro da campanha. Modelo de apoio: confira o mapeamento de colunas antes de importar.

## Funcionalidades
- Abas: Campaigns, Ad Sets, Ads
- Colar direto do Google Sheets/Excel (TSV), importar CSV/TSV e preencher para baixo
- Validação ao vivo: obrigatórios, listas, datas, tamanhos, URLs, duplicados e referências entre abas
- Checagem de nomenclatura (sem espaço/acento, minúsculas, mínimo de segmentos "_")
- Exporta CSV por aba (UTF-8) ou copia TSV para colar na planilha; datas em AAAA-MM-DD, DD/MM/AAAA ou MM/DD/AAAA
- Rascunho salvo no navegador; offline, sem envio de dados
- Uso: back office (operação)

## Arquivos

```
ferramentas/bulk-criteo/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/bulk-criteo/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/bulk-criteo/)
<!-- links:end -->
