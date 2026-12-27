<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **bulk-adform** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Bulk Adform

Campanhas, line items, banners e placements do Adform em planilha, com validação e export CSV.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/bulk-adform/

> Estrutura Campaign → Line Item → Banner/Placement com checagem de modelo de preço, orçamento e datas. Modelo de apoio: mapeie as colunas para o template/API do Adform antes de subir.

## Funcionalidades
- Abas: Campaigns, Line Items, Banners, Placements
- Colar direto do Google Sheets/Excel (TSV), importar CSV/TSV e preencher para baixo
- Validação ao vivo: obrigatórios, listas, datas, tamanhos, URLs, duplicados e referências entre abas
- Checagem de nomenclatura (sem espaço/acento, minúsculas, mínimo de segmentos "_")
- Exporta CSV por aba (UTF-8) ou copia TSV para colar na planilha; datas em AAAA-MM-DD, DD/MM/AAAA ou MM/DD/AAAA
- Rascunho salvo no navegador; offline, sem envio de dados
- Uso: back office (operação)

## Arquivos

```
ferramentas/bulk-adform/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/bulk-adform/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/bulk-adform/)
<!-- links:end -->
