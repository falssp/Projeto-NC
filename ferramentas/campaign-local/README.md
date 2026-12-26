<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **campaign-local** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# campaign-local

Arquivos de Apps Script do controle de Campaign Local (não é uma página do Pages).

- `SISTEMA_ABAS_ANO.gs`: abas por ano, bloqueio de ano futuro, validação de duplicata e trava compartilhada via `CampaignID!Z1`.
- `DialogNovaLinha.html`: janela "Nova(s) Linha(s)" aberta pelo menu da planilha.
- Ano encerrado fica protegido, só para consulta; a janela grava sempre no ano corrente.
- Importar ADP: compara Brand + Campaign Local + Extra; o que já existe aparece com a linha e só entra se marcado. Desfazer só apaga se o topo não mudou.

**Como publicar:** na planilha, abra Extensões → Apps Script, cole cada arquivo com o mesmo nome e salve.

<!-- links:start -->
---
## Navegação

### Arquivos

- [DialogNovaLinha.html](https://falssp.github.io/Projeto-NC/ferramentas/campaign-local/DialogNovaLinha.html)
- [SISTEMA_ABAS_ANO.gs](SISTEMA_ABAS_ANO.gs)
<!-- links:end -->
