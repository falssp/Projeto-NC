<!-- nav:start -->
[Projeto-NC](../README.md) / **scripts** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# scripts

Scripts de manutenção: verificam se o F2 Gerador está alinhado com o Apps Script e a planilha de taxonomia.

- `sync-audit.py`: usado pelo workflow `sync-audit.yml`.
- `sync-audit.js` e `package.json`: versão em Node, que lê a planilha pela API do Google.
- `sync-baseline.json`: base de comparação da auditoria.
- `check-js.js`: procura erro de sintaxe no JavaScript das páginas (usado pelo workflow `check-js.yml`).
- `check-repo.py`: checagens rápidas a cada push (workflow `check-repo.yml`): YAML dos workflows, `platforms.json` do F2 × arquivos de `config/`, F5 sem páginas dentro de `#tb`, `latest.json` do ADP e links relativos quebrados (os já conhecidos ficam em `links-conhecidos.txt` e só avisam).
- `check-f2.py`: abre o F2 (corp e pessoal) no Chrome headless; falha se faltar plataforma da sidebar, houver erro de JavaScript ou arquivo local com erro (roda no `check-repo.yml`; local: `PLAYWRIGHT_CHROME=/usr/bin/google-chrome python3 scripts/check-f2.py`).
- `check-virada-adp.py`: confere as páginas publicadas na virada do ADP para o Sheets (workflow `check-virada-adp.yml`; `--modo sheets` testa antes da data).
- `update-readmes.py`: atualiza intervalo, quantidade e última versão nos READMEs de `Arquivos/ADP` e `Arquivos/RM` (chamado pelo `update-latest.yml`).
- `noindex.py`: na publicação, pede aos buscadores para não indexar as páginas (usado pelos workflows que publicam o Pages).

<!-- links:start -->
---
## Navegação

### Arquivos

- [check-js.js](check-js.js)
- [noindex.py](noindex.py)
- [package.json](package.json)
- [sync-audit.js](sync-audit.js)
- [sync-audit.py](sync-audit.py)
- [sync-baseline.json](sync-baseline.json)
<!-- links:end -->
