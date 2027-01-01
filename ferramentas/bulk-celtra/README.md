<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **bulk-celtra** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Bulk Celtra

Campanhas, placements e criativos do Celtra em planilha, com validação de formato, tamanho e tag.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/bulk-celtra/

> Estrutura Campaign → Placement → Creative com checagem de formato, tipo de tag e referências. Modelo de apoio: mapeie as colunas para o fluxo de carga da plataforma antes de subir.

## Funcionalidades
- Abas: Campaigns, Placements, Creatives
- Colar direto do Google Sheets/Excel (TSV), importar CSV/TSV e preencher para baixo
- Validação ao vivo: obrigatórios, listas, datas, tamanhos, URLs, duplicados e referências entre abas
- Checagem de nomenclatura (sem espaço/acento, minúsculas, mínimo de segmentos "_")
- Exporta CSV por aba (UTF-8) ou copia TSV para colar na planilha; datas em AAAA-MM-DD, DD/MM/AAAA ou MM/DD/AAAA
- Rascunho salvo no navegador; offline, sem envio de dados
- Uso: back office (operação)

## Arquivos

```
ferramentas/bulk-celtra/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/bulk-celtra/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/bulk-celtra/)
<!-- links:end -->
