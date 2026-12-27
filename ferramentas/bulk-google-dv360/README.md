<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **bulk-google-dv360** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Bulk DV360 (estilo SDF simplificado)

Estruture campanhas, Insertion Orders, Line Items e criativos do Display & Video 360 e valide antes de montar o SDF.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/bulk-google-dv360/

> Estrutura Campaign → Insertion Order → Line Item → Creative com checagem de datas, referências e orçamento. Não gera o SDF oficial: use este modelo para montar e validar os dados e depois transponha para o template SDF da própria plataforma.

## Funcionalidades
- Abas: Campaigns, Insertion Orders, Line Items, Creatives
- Colar direto do Google Sheets/Excel (TSV), importar CSV/TSV e preencher para baixo
- Validação ao vivo: obrigatórios, listas, datas, tamanhos, URLs, duplicados e referências entre abas
- Checagem de nomenclatura (sem espaço/acento, minúsculas, mínimo de segmentos "_")
- Exporta CSV por aba (UTF-8) ou copia TSV para colar na planilha; datas em AAAA-MM-DD, DD/MM/AAAA ou MM/DD/AAAA
- Rascunho salvo no navegador; offline, sem envio de dados
- Uso: back office (operação)

## Arquivos

```
ferramentas/bulk-google-dv360/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/bulk-google-dv360/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/bulk-google-dv360/)
<!-- links:end -->
