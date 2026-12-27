<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **bulk-google-gam** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Bulk Google Ad Manager

Orders, line items e criativos do Google Ad Manager em planilha, com validação de prioridade, tipo e vigência.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/bulk-google-gam/

> Estrutura Order → Line Item → Creative com checagem de tipo de line item, prioridade (1–16), tamanhos e referências. Não é o template oficial de importação do Ad Manager: use para montar e validar e depois mapeie para a importação/API.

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
ferramentas/bulk-google-gam/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/bulk-google-gam/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/bulk-google-gam/)
<!-- links:end -->
