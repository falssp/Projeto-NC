<!-- nav:start -->
[Projeto-NC](../README.md) / **F2-Gerador** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# F2 — Gerador NC · NC Tool Unilever BR

Gerador de Naming Conventions para 14 plataformas com cores oficiais de marca.
Interface web + Google Sheets como fonte de dados.

**Código único para os dois ambientes:** corp é o oficial (padrão) e pessoal é o backup. Os mesmos `.gs` servem os dois; a planilha de cada ambiente fica na tabela `AMB` de `0_Ambiente.gs`.

---

## Links por ambiente

### Corp — oficial (felipe.lima@stormx.com.br)

| Recurso | URL |
|---------|-----|
| **Página** | https://falssp.github.io/Projeto-NC/F2-Gerador/web/ (padrão) ou `?env=corp` |
| **GAS Web App** | https://script.google.com/macros/s/AKfycbzKKuKhr111DFtk5jAhx3ofQzZL78sQvliDKtxDj_FlBZmbPaLuufd6-oHxq7Tsr9sp_w/exec |
| **Planilha** | [Abrir no Drive](https://docs.google.com/spreadsheets/d/1_6SEjmDdYvSkxoLwLLpqORitM-QxX5flBpF8LoSX8Lc/edit) |
| **Script ID (clasp)** | `1ZgzaZej05txoNZ1-36NqpusrnRo4eFBgehWaN27MPfqmJbRA2nF3USA2` |

### Pessoal — backup (falssp@gmail.com)

| Recurso | URL |
|---------|-----|
| **Página** | https://falssp.github.io/Projeto-NC/F2-Gerador/web/?env=pes |
| **GAS Web App** | https://script.google.com/macros/s/AKfycby6uFxVBlvGx2bC93m1NK9ixTG8Oa61CA2qeKCEc8FR9JnGJCv5m1AlOgoq4kmzbpS3/exec |
| **Planilha** | [Abrir no Drive](https://docs.google.com/spreadsheets/d/1fOPF6JLH29rY15Obb-QC88jVGuR1t0c4wuB4SyDmqyc/edit) |
| **Script ID (clasp)** | `1b3ErH_OD3Gn1wElCuW-VPe0soE15PP_0dOvbZvbrEg-N6DpDgqVDyMMQ` |

---

## Como o ambiente é escolhido

- **Apps Script:** detecta pelo e-mail do dono do script (`@stormx.com.br` = corp, qualquer outro = pessoal). Para forçar, crie a propriedade de script `AMBIENTE` com o valor `corp` ou `pessoal` (recomendado nos dois projetos).
- **Página (`web/`):** já tinha seleção própria por `?env=` e os arquivos `config/env.corp.json` e `config/env.pes.json`.

---

## Publicar no Apps Script (clasp)

```bash
cd F2-Gerador/ambientes/corp      # ou ambientes/pessoal
clasp push
```

O `.claspignore` desta pasta garante que só os `.gs` e o `appsscript.json` sobem (a pasta `web/` não vai). Depois, no editor do Apps Script: **Implantar → Gerenciar implantações → Editar → Nova versão**.

---

## Endpoints da Web App

| Action | Parâmetros | Retorno |
|--------|-----------|---------|
| `ping` | — | `{ ok, env, version, ts }` |
| `stats` | — | `{ plataformas[], nrows, lastSync, spreadsheet, ts }` |
| `listarOpcoes` | `campo` (opcional) | Todos os campos da aba Dados, ou só o campo solicitado |

---

## Estrutura

```
F2-Gerador/
├── 0_Ambiente.gs   ← detecção do ambiente e tabela AMB (carrega primeiro)
├── Core.gs         ← config central, setup, menu, sync, onEdit, log
├── Tabs1.gs        ← Amazon DSP, Compra Direta, DV360, Flashtalking
├── Tabs2.gs        ← Google, Meta, Pinterest, TikTok, Twitter
├── WebApp.gs       ← endpoints: ping, stats, listarOpcoes
├── appsscript.json ← manifesto (Web App anônima, V8, fuso SP)
├── ambientes/      ← .clasp.json de cada ambiente
└── web/            ← interface web (index.html, config/, js/)
```

<!-- links:start -->
---
## Navegação

### Subpastas

- [📁 ambientes](ambientes/README.md) — Configuração do clasp por ambiente
- [📁 web](web/README.md) — F2 Naming Tool — Manual de Uso
<!-- links:end -->
