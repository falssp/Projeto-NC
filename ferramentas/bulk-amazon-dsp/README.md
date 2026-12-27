<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **bulk-amazon-dsp** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Bulk Amazon DSP

Orders, line items e criativos do Amazon DSP em planilha, com validação de orçamento, lances e frequência.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/bulk-amazon-dsp/

> Estrutura Order → Line Item → Creative com orçamento, lance, frequency cap e vigência dentro da order. Modelo de apoio: confira o mapeamento de colunas antes de subir.

## Funcionalidades
- Abas: Orders, Line Items, Creatives
- Colar direto do Google Sheets/Excel (TSV), importar CSV/TSV e preencher para baixo
- Validação ao vivo: obrigatórios, listas, datas, tamanhos, URLs, duplicados e referências entre abas
- Checagem de nomenclatura (sem espaço/acento, minúsculas, mínimo de segmentos "_")
- Exporta CSV por aba (UTF-8) ou copia TSV para colar na planilha; datas em AAAA-MM-DD, DD/MM/AAAA ou MM/DD/AAAA
- Rascunho salvo no navegador; offline, sem envio de dados
- Uso: back office (operação)

## Arquivos

```
ferramentas/bulk-amazon-dsp/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/bulk-amazon-dsp/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/bulk-amazon-dsp/)
<!-- links:end -->
