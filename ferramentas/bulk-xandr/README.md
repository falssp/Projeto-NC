<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **bulk-xandr** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Bulk Xandr / Microsoft Invest

Insertion orders, line items e criativos do Xandr (Microsoft Invest) em planilha, com validação de orçamento, lances e referências.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/bulk-xandr/

> Estrutura Advertiser → Insertion Order → Line Item → Creative com orçamento, lance base/máximo e vigência dentro da IO. Modelo de apoio: confira o mapeamento de colunas antes de importar.

## Funcionalidades
- Abas: Insertion Orders, Line Items, Creatives
- Colar direto do Google Sheets/Excel (TSV), importar CSV/TSV e preencher para baixo
- Validação ao vivo: obrigatórios, listas, datas, tamanhos, URLs, duplicados e referências entre abas
- Checagem de nomenclatura (sem espaço/acento, minúsculas, mínimo de segmentos "_")
- Exporta CSV por aba (UTF-8) ou copia TSV para colar na planilha; datas em AAAA-MM-DD, DD/MM/AAAA ou MM/DD/AAAA
- Rascunho salvo no navegador; offline, sem envio de dados
- Uso: back office (operação)

## Arquivos

```
ferramentas/bulk-xandr/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/bulk-xandr/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/bulk-xandr/)
<!-- links:end -->
