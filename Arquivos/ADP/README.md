<!-- nav:start -->
[Projeto-NC](../../README.md) / [Arquivos](../README.md) / **ADP** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# ADP · String Tool Merge

Ferramenta de geração de strings para Ad Platform — integra dados do Camphouse e exporta para CM360 / DV360.

## Link de download

| Recurso | URL |
|---------|-----|
| **Download (versão mais recente)** | https://falssp.github.io/Projeto-NC/Arquivos/ADP/ |
| **Manual de uso** | https://falssp.github.io/Projeto-NC/Arquivos/ADP/Manual/manual_adp_stormx.html |

A página lê `latest.json` automaticamente e oferece sempre o arquivo mais novo, independente do ano.

## Estrutura

```
ADP/
  index.html    → página de download (até 31/12/2026 oferece o Excel; a partir de 01/01/2027 o botão principal abre o ADP em Google Sheets e o Excel 6.1 fica como versão legada/desatualizada; a página explica o menu ADP › Estrutura e setup › 10a para criar um novo ADP)
  latest.json   → aponta para a versão mais recente (atualizado pelo GitHub Actions)
  Manual/       → manual interativo (manual_adp_stormx.html)
  2025/         → versões v12.4 a v15.8
  2026/         → versões v1.0 a v6.1 (última em Excel; a partir de jan/2027 o ADP passa a ser o Google Sheets)
  2027/         → (pasta criada — a partir de jan/2027 o ADP passa a ser o Google Sheets)
```

## Como adicionar nova versão

1. Faça upload do novo `.xlsx` na pasta do ano correspondente (ex: `ADP/2026/`)
2. O GitHub Actions detecta o push e atualiza `latest.json` automaticamente
3. O botão de download na página já reflete a nova versão

<!-- links:start -->
---
## Navegação

### Subpastas

- [📁 2025](2025/README.md) — ADP 2025
- [📁 2026](2026/README.md) — ADP 2026
- [📁 2027](2027/README.md) — ADP 2027
- [📁 Manual](Manual/README.md) — Manual ADP StormX
  - [manual_adp_stormx.html](https://falssp.github.io/Projeto-NC/Arquivos/ADP/Manual/manual_adp_stormx.html)

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/Arquivos/ADP/)
- [latest.json](latest.json)
- [years.json](years.json)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/Arquivos/ADP/)
<!-- links:end -->
