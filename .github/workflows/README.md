<!-- nav:start -->
[Projeto-NC](../../README.md) / [.github](../) / **workflows** · [⬆ Voltar](../)
<!-- nav:end -->

# workflows

Automações do GitHub Actions.

| Arquivo | Quando roda | O que faz |
|---|---|---|
| `deploy.yml` | push na `main` (exceto só xlsx/xlsm) | Publica o GitHub Pages sem as planilhas |
| `update-latest.yml` | push de xlsx em RM/ADP ou manual | Atualiza releases, `latest.json` e o Pages |
| `sync-audit.yml` | segunda-feira, 12h UTC, ou manual | Compara as configurações do F2 com o Apps Script |
| `sync-location.yml` | diário, 06h UTC, ou manual | Atualiza o `location.json` |
| `reprocessar-location.yml` | push da planilha de Location v1 | Reprocessa a taxonomia de Location |

<!-- links:start -->
---
## Navegação

### Arquivos

- [deploy.yml](deploy.yml)
- [reprocessar-location.yml](reprocessar-location.yml)
- [sync-audit.yml](sync-audit.yml)
- [sync-location.yml](sync-location.yml)
- [update-latest.yml](update-latest.yml)
<!-- links:end -->
