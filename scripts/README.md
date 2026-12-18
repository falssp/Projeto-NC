<!-- nav:start -->
[Projeto-NC](../README.md) / **scripts** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# scripts

Scripts de manutenção: verificam se o F2 Gerador está alinhado com o Apps Script e a planilha de taxonomia.

- `sync-audit.py`: usado pelo workflow `sync-audit.yml`.
- `sync-audit.js` e `package.json`: versão em Node, que lê a planilha pela API do Google.
- `sync-baseline.json`: base de comparação da auditoria.
- `check-js.js`: procura erro de sintaxe no JavaScript das páginas (usado pelo workflow `check-js.yml`).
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
