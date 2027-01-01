<!-- nav:start -->
[Projeto-NC](../README.md) / **F1-IDs-AdServer** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# F1 — IDs AdServer · NC Tool Unilever BR

Planilha de gestão de IDs únicos por campanha/plataforma.
Garante unicidade de IDs por operador, plataforma e ciclo de campanha.

---

## Ambientes (código único)

O mesmo código atende os dois ambientes: **corp é o oficial (padrão)** e **pessoal é o backup**.

| Ambiente | Página | Planilha |
|---|---|---|
| Link do CORP (oficial) | [F1-IDs-AdServer/](https://falssp.github.io/Projeto-NC/F1-IDs-AdServer/) (o link antigo `/corp/` redireciona) | [Abrir no Drive](https://docs.google.com/spreadsheets/d/1VBaExPGHOVYxpTyzJymrb8RuWWe34_9WBE0aC3slETU/edit) |
| Backup — link do PES (não usado no dia a dia) | [F1-IDs-AdServer/?env=pessoal](https://falssp.github.io/Projeto-NC/F1-IDs-AdServer/?env=pessoal) (o link antigo `/pessoal/` redireciona) | [Abrir no Drive](https://docs.google.com/spreadsheets/d/1vGM_se-b1rechwv91WnSw-SW2XQFJ4DN4FPWqrEMkq8/edit) |

- **Apps Script:** detecta o ambiente pela propriedade de script `AMBIENTE` (`corp` ou `pessoal`); sem ela, pela planilha vinculada e depois pelo dono (`@stormx.com.br` = corp). Os valores de cada ambiente ficam na tabela `AMB` de `0_Ambiente.gs`.
- **Página:** abre em corp; `?env=pessoal` abre o backup (URLs em `NC_URLS` no `index.html`).
- **Publicar:** `cd F1-IDs-AdServer/ambientes/corp` (ou `pessoal`) e `clasp push`.

---

## Estrutura de arquivos

```
F1-IDs-AdServer/
├── 0_Ambiente.gs        ← detecção do ambiente e tabela AMB (carrega primeiro)
├── Config.gs            ← configurações centrais, IDs, plataformas, geração
├── Main.gs              ← onOpen, onEdit, onChange, triggers, log
├── Painel.gs            ← dashboard executivo com contagem por plataforma
├── Usuarios.gs          ← gestão de usuários, perfis, proteções e e-mails
├── AbasUsuarios.gs      ← menu, criação de linhas, onEdit por aba, formatação
├── Geral.gs / GeralSync.gs ← aba Geral e consolidação das abas de usuário
├── Setup.gs             ← carga inicial da equipe (vem da tabela AMB)
├── Plataformas.gs       ← cores brand, normalização e sugestão de plataforma
├── Seguranca.gs         ← proteção de abas estruturais
├── WebApp.gs            ← API para o portal (usa AMB.sheetId)
├── index.html           ← página (corp por padrão, ?env=pessoal)
├── ambientes/           ← .clasp.json de cada ambiente
├── corp/                ← só redireciona (link antigo)
└── pessoal/             ← só redireciona para ?env=pessoal (link antigo)
```

---

## Unificação Corp × Pessoal

Os arquivos de script eram iguais nos dois lados, exceto formatação e comentários. As diferenças reais eram a planilha, a URL do Web App, o rótulo e a equipe da carga inicial, que agora vêm da tabela `AMB`. `Utils.gs` e `CargaInicial.gs` (só no pessoal) repetiam funções de `Main.gs` e `Setup.gs` e não entraram.

<!-- links:start -->
---
## Navegação

### Subpastas

- [📁 ambientes](ambientes/README.md) — Configuração do clasp por ambiente
- [📁 corp](corp/README.md) — Redirecionamento do link antigo (oficial)
- [📁 pessoal](pessoal/README.md) — Redirecionamento do link antigo (backup)

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/F1-IDs-AdServer/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/F1-IDs-AdServer/)
<!-- links:end -->
