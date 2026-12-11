<!-- nav:start -->
[Projeto-NC](../../README.md) / [Arquivos](../README.md) / **RM** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# RM · Requisição de Material

Planilha RM StormX — geração automática de nomenclaturas para campanhas Unilever BR.

## Links

| Recurso | URL |
|---------|-----|
| **Download (versão mais recente)** | https://falssp.github.io/Projeto-NC/Arquivos/RM/ |
| **Manual de uso** | https://falssp.github.io/Projeto-NC/Arquivos/RM/Manual/manual_rm_stormx.html |

## Estrutura

```
RM/
  index.html    → página de download (com link para o Manual)
  latest.json   → aponta para a versão mais recente (atualizado pelo GitHub Actions)
  Manual/       → manual interativo (manual_rm_stormx.html)
  2025/         → (sem versões — histórico pré-repositório)
  2026/         → versões v1 a v6.1
  2027/         → (pasta criada — aguardando primeira versão)
```

## Como adicionar nova versão

1. Faça upload do novo `.xlsx` na pasta do ano correspondente (ex: `RM/2026/`)
2. O GitHub Actions detecta o push e atualiza `latest.json` automaticamente
3. O botão de download na página e no Manual já refletem a nova versão (o Manual não cita ano nem versão fixos)

<!-- links:start -->
---
## Navegação

### Subpastas

- [📁 2025](2025/README.md) — RM 2025
- [📁 2026](2026/README.md) — RM 2026
- [📁 2027](2027/README.md) — RM 2027
- [📁 Manual](Manual/README.md) — Manual RM StormX · Unilever BR
  - [manual_rm_stormx.html](https://falssp.github.io/Projeto-NC/Arquivos/RM/Manual/manual_rm_stormx.html)

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/Arquivos/RM/)
- [latest.json](latest.json)
- [years.json](years.json)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/Arquivos/RM/)
<!-- links:end -->
