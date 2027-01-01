<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **bulk-ga4-events** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Bulk GA4 Plano de Eventos

Planeje eventos, parâmetros e conversões do GA4 em planilha, com validação de nomes (snake_case, 40 caracteres) e referências.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/bulk-ga4-events/

> Valida o padrão de nomes do GA4 (começa com letra, só minúsculas, números e _; até 40 caracteres) e as referências entre eventos e parâmetros. Plano de medição de apoio: não configura nada no GA4.

## Funcionalidades
- Abas: Eventos, Parâmetros
- Colar direto do Google Sheets/Excel (TSV), importar CSV/TSV e preencher para baixo
- Validação ao vivo: obrigatórios, listas, datas, tamanhos, URLs, duplicados e referências entre abas
- Checagem de nomenclatura (sem espaço/acento, minúsculas, mínimo de segmentos "_")
- Exporta CSV por aba (UTF-8) ou copia TSV para colar na planilha; datas em AAAA-MM-DD, DD/MM/AAAA ou MM/DD/AAAA
- Rascunho salvo no navegador; offline, sem envio de dados
- Uso: back office (operação)

## Arquivos

```
ferramentas/bulk-ga4-events/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/bulk-ga4-events/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/bulk-ga4-events/)
<!-- links:end -->
