<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **bulk-outbrain** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Bulk Outbrain

Campanhas e anúncios (promoted links) do Outbrain em planilha, com validação de CPC, orçamento e título.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/bulk-outbrain/

> Estrutura Campaign → Promoted Link com CPC, orçamento, segmentação e título recomendado (até 100 caracteres). Modelo de apoio: confira o mapeamento de colunas antes de importar.

## Funcionalidades
- Abas: Campaigns, Promoted Links
- Colar direto do Google Sheets/Excel (TSV), importar CSV/TSV e preencher para baixo
- Validação ao vivo: obrigatórios, listas, datas, tamanhos, URLs, duplicados e referências entre abas
- Checagem de nomenclatura (sem espaço/acento, minúsculas, mínimo de segmentos "_")
- Exporta CSV por aba (UTF-8) ou copia TSV para colar na planilha; datas em AAAA-MM-DD, DD/MM/AAAA ou MM/DD/AAAA
- Rascunho salvo no navegador; offline, sem envio de dados
- Uso: back office (operação)

## Arquivos

```
ferramentas/bulk-outbrain/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/bulk-outbrain/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/bulk-outbrain/)
<!-- links:end -->
