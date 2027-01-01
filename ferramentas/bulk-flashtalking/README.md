<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **bulk-flashtalking** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Bulk Flashtalking

Campanhas, placements, criativos/versões e tag sets do Flashtalking em planilha, com combinação automática por tamanho.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/bulk-flashtalking/

> Estrutura Campaign → Placement/Creative → Tag Set. O botão de geração cruza placements e criativos de mesmo tamanho. Modelo de apoio: mapeie as colunas para o formato de carga da plataforma antes de subir.

## Funcionalidades
- Abas: Campaigns, Placements, Creatives, Tag Sets
- Colar direto do Google Sheets/Excel (TSV), importar CSV/TSV e preencher para baixo
- Validação ao vivo: obrigatórios, listas, datas, tamanhos, URLs, duplicados e referências entre abas
- Checagem de nomenclatura (sem espaço/acento, minúsculas, mínimo de segmentos "_")
- Gerar Tag Sets (placement × criativo de mesmo tamanho)
- Exporta CSV por aba (UTF-8) ou copia TSV para colar na planilha; datas em AAAA-MM-DD, DD/MM/AAAA ou MM/DD/AAAA
- Rascunho salvo no navegador; offline, sem envio de dados
- Uso: back office (operação)

## Arquivos

```
ferramentas/bulk-flashtalking/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/bulk-flashtalking/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/bulk-flashtalking/)
<!-- links:end -->
