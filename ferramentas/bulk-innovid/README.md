<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **bulk-innovid** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Bulk Innovid

Campanhas, placements de vídeo, criativos e atribuições do Innovid em planilha, com combinação por duração.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/bulk-innovid/

> Estrutura Campaign → Placement/Creative → Assignment, com duração, pixels de tracking e pesos. O botão de geração cruza placements e criativos de mesma duração. Modelo de apoio: mapeie as colunas para o formato da plataforma antes de subir.

## Funcionalidades
- Abas: Campaigns, Placements, Creatives, Assignments
- Colar direto do Google Sheets/Excel (TSV), importar CSV/TSV e preencher para baixo
- Validação ao vivo: obrigatórios, listas, datas, tamanhos, URLs, duplicados e referências entre abas
- Checagem de nomenclatura (sem espaço/acento, minúsculas, mínimo de segmentos "_")
- Gerar Assignments (placement × criativo de mesma duração)
- Exporta CSV por aba (UTF-8) ou copia TSV para colar na planilha; datas em AAAA-MM-DD, DD/MM/AAAA ou MM/DD/AAAA
- Rascunho salvo no navegador; offline, sem envio de dados
- Uso: back office (operação)

## Arquivos

```
ferramentas/bulk-innovid/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/bulk-innovid/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/bulk-innovid/)
<!-- links:end -->
