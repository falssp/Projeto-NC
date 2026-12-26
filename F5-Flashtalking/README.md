<!-- nav:start -->
[Projeto-NC](../README.md) / **F5-Flashtalking** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# F5 — FT Flashtalking Validator · NC Tool Unilever BR

Validador de specs de criativos para a plataforma Flashtalking.
Verifica dimensões, formatos, pesos e requisitos técnicos por tipo de criativo.

**Código único para os dois ambientes:** corp é o oficial (padrão) e pessoal é o backup. A mesma página e o mesmo Apps Script servem os dois; só mudam as URLs, a planilha e o admin, que ficam numa tabela de configuração dentro do código.

---

## Links por ambiente

### Corp — oficial (felipe.lima@stormx.com.br)

| Recurso | URL |
|---------|-----|
| **Página** | https://falssp.github.io/Projeto-NC/F5-Flashtalking/ (o link antigo `/corp/` redireciona para cá) |
| **GAS Web App** | https://script.google.com/macros/s/AKfycbwKsOut5TyYLf1pW_xm1He-zBvzZGYFM4KAEE5C6hssNZHsg9fL_QBXWjfF-zzIDxfXNQ/exec |
| **Planilha** | [Abrir no Drive](https://docs.google.com/spreadsheets/d/1Y7_1NL7Uo9HgHn7bTIqnnVZhJCogCbXI3tgasxOTN_0/edit) |
| **Admin** | `felipe.lima@stormx.com.br` |

### Pessoal — backup (falssp@gmail.com)

| Recurso | URL |
|---------|-----|
| **Página** | https://falssp.github.io/Projeto-NC/F5-Flashtalking/?env=pessoal (o link antigo `/pessoal/` redireciona para cá) |
| **GAS Web App** | https://script.google.com/macros/s/AKfycbym0772425DQEUrNQn9TZc6C-wdRuqU1_erQVSoWzV-MEBbyCN4DOfJkaSd90cdVZHjSA/exec |
| **Planilha** | [Abrir no Drive](https://docs.google.com/spreadsheets/d/1YZ3tFDlt3yP5xtNVpSMhyS-cxG3QHBlN5nr_z-yJi2s/edit) |
| **Admin** | `falssp@gmail.com` |

---

## Como o ambiente é escolhido

- **Página:** abre em corp; `?env=pessoal` abre o backup. Quando a página é servida pelo próprio Apps Script, ele informa o ambiente sozinho.
- **Apps Script:** detecta pelo e-mail do dono do script (`@stormx.com.br` = corp, qualquer outro = pessoal). Para forçar, crie a propriedade de script `AMBIENTE` com o valor `corp` ou `pessoal`.
- **Para mudar um valor** (URL, planilha, admin): edite a tabela `AMB` no topo de `Code.gs` e a tabela `NC_URLS` em `index.html`.

---

## Publicar no Apps Script (clasp)

```bash
cd F5-Flashtalking/ambientes/corp      # ou ambientes/pessoal
clasp push
```

O `.claspignore` desta pasta garante que só `Code.gs`, `index.html` e `appsscript.json` sobem.

Depois, no editor do Apps Script: **Implantar → Gerenciar implantações → Editar → Nova versão**.

---

## Estrutura

```
F5-Flashtalking/
├── Code.gs, index.html, appsscript.json   ← código único (a página e o Apps Script)
├── ambientes/   ← .clasp.json de cada ambiente (corp e pessoal)
├── offline/     ← versão offline (standalone, sem backend)
├── docs/        ← dicionário de dados, documentação técnica e manual
├── corp/        ← só redireciona para a página (link antigo)
└── pessoal/     ← só redireciona para a página com ?env=pessoal (link antigo)
```

<!-- links:start -->
---
## Navegação

### Subpastas

- [📁 ambientes](ambientes/README.md) — Configuração do clasp por ambiente
- [📁 offline](offline/README.md) — Versão offline
- [📁 docs](docs/README.md) — Documentação
- [📁 corp](corp/README.md) — Redirecionamento do link antigo (oficial)
- [📁 pessoal](pessoal/README.md) — Redirecionamento do link antigo (backup)
<!-- links:end -->
