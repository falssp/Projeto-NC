<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **bulk-yahoo-dsp** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Bulk Yahoo DSP

Campanhas, line items e criativos do Yahoo DSP em planilha, com validação de canal, orçamento e lances.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/bulk-yahoo-dsp/

> Estrutura Campaign → Line Item → Creative com canal (display, vídeo, nativo, CTV), orçamento, lance e vigência dentro da campanha. Modelo de apoio: confira o mapeamento de colunas antes de importar.

## Funcionalidades
- Abas: Campaigns, Line Items, Creatives
- Colar direto do Google Sheets/Excel (TSV), importar CSV/TSV e preencher para baixo
- Validação ao vivo: obrigatórios, listas, datas, tamanhos, URLs, duplicados e referências entre abas
- Checagem de nomenclatura (sem espaço/acento, minúsculas, mínimo de segmentos "_")
- Exporta CSV por aba (UTF-8) ou copia TSV para colar na planilha; datas em AAAA-MM-DD, DD/MM/AAAA ou MM/DD/AAAA
- Rascunho salvo no navegador; offline, sem envio de dados
- Uso: back office (operação)

## Arquivos

```
ferramentas/bulk-yahoo-dsp/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/bulk-yahoo-dsp/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/bulk-yahoo-dsp/)
<!-- links:end -->
