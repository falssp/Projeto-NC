<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **bulk-google-cm360** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Bulk CM360 (estilo Bulkdozer)

Monte campanhas, placements, criativos e ads do Campaign Manager 360 em planilha, valide e exporte CSV por aba.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/bulk-google-cm360/

> Inspirada no fluxo do Bulkdozer (Google): abas Campaigns, Placement Groups, Placements, Creatives, Event Tags e Ads, com validação cruzada entre elas. Os nomes das colunas seguem o vocabulário do CM360 de forma simplificada, não são o template oficial do Bulkdozer: confira o mapeamento antes de subir.

## Funcionalidades
- Abas: Campaigns, Placement Groups, Placements, Creatives, Event Tags, Ads
- Colar direto do Google Sheets/Excel (TSV), importar CSV/TSV e preencher para baixo
- Validação ao vivo: obrigatórios, listas, datas, tamanhos, URLs, duplicados e referências entre abas
- Checagem de nomenclatura (sem espaço/acento, minúsculas, mínimo de segmentos "_")
- Gerar Ads (placement × criativo de mesmo tamanho)
- Exporta CSV por aba (UTF-8) ou copia TSV para colar na planilha; datas em AAAA-MM-DD, DD/MM/AAAA ou MM/DD/AAAA
- Rascunho salvo no navegador; offline, sem envio de dados
- Uso: back office (operação)

## Arquivos

```
ferramentas/bulk-google-cm360/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/bulk-google-cm360/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/bulk-google-cm360/)
<!-- links:end -->
