# 🔧 Documentação Técnica — F5 FT Flashtalking Validator | NC Tool
> Versão 1.0 · Referência para desenvolvimento e manutenção

---

## Visão Geral

| Item | Valor |
|---|---|
| Planilha original | `1Y7_1NL7Uo9HgHn7bTIqnnVZhJCogCbXI3tgasxOTN_0` |
| Tipo | GAS Web App + HTML (modeless dialog) |
| URL de acesso | https://script.google.com/macros/s/AKfycbwKsOut5TyYLf1pW_xm1He-zBvzZGYFM4KAEE5C6hssNZHsg9fL_QBXWjfF-zzIDxfXNQ/exec |
| Padrão de UI | Modeless dialog APENAS — nunca sidebar |
| Status | ✅ Completo |

---

## Arquivos GAS

| Arquivo | Responsabilidade |
|---|---|
| `Code.gs` | doGet, doPost, roteador de actions, proxy para planilha, menu onOpen |
| `Code_backup.gs` | Idêntico ao Code.gs — apenas o ID da planilha é diferente |

> ⚠️ Nunca usar sidebar. O F5 usa exclusivamente modeless dialog via `google.script.run`.

---

## Arquivos HTML

| Arquivo | Tipo | Descrição |
|---|---|---|
| `index.html` | Original ON | Serve via `doGet()` — **sem** `<!DOCTYPE html>` |
| `FT_validator.html` | Original OFF | Arquivo standalone — **com** `<!DOCTYPE html>` |
| `index_backup.html` | Backup ON | Idêntico ao `index.html` — sem DOCTYPE |
| `FT_validator_backup.html` | Backup OFF | Idêntico ao `FT_validator.html` — com DOCTYPE |

> ℹ️ ON = sem DOCTYPE (servido via doGet). OFF = com DOCTYPE (arquivo standalone).
> ℹ️ Original e Backup são byte-a-byte idênticos exceto pelo ID da planilha hardcoded no JS.

---

## IDs hardcoded

```js
// Code.gs (Original)
var SHEET_ID = '1Y7_1NL7Uo9HgHn7bTIqnnVZhJCogCbXI3tgasxOTN_0';

// Code_backup.gs (Backup)
var SHEET_ID = '(ID do backup)'; // única diferença
```

> ℹ️ No backup, APENAS o `SHEET_ID` é trocado. Todo o restante do código é idêntico ao original.

---

## Estrutura de abas da planilha

| Aba | Responsabilidade |
|---|---|
| Log | Registro histórico de todas as validações executadas |
| Exceções | Lista de exceções aprovadas — compartilhada entre Original e Backup |
| Usuarios | Cadastro de usuários e perfis de acesso |
| Config | Configurações gerais do sistema |

---

## Fluxo de validação (arquitetura)

1. HTML envia os ad names via `google.script.run` (modeless dialog) ou `fetch` (web app)
2. `Code.gs` processa, consulta dicionário e retorna resultados em JSON
3. HTML renderiza os resultados inline com badges por campo
4. Exceções são lidas da aba Exceções da planilha em tempo real

---

## Dicionário utilizado

| Item | Valor |
|---|---|
| Fonte | Dicionário Grasp 2026 (compartilhado com F2 e F3) |
| ID | `17vc4UfMz-o2Oz0unAnJlErhHd_2n34tvlFxFnPgTIok` |
| Atualização | Sincronizado via menu ou trigger — mesmo mecanismo do F3 |

---

## Coluna ADP do Flashtalking

| Coluna ADP | Letra | Campo | Observação |
|---|---|---|---|
| 51 | AZ | Placement ID | Chave única da linha |
| 28 | AB | Ad Name | Campo validado contra a NC Flashtalking |

---

## Gestão de Backup

| Item | Status |
|---|---|
| Planilha backup ID | (aguardando — não fornecido ainda) |
| `Code_backup.gs` | Idêntico ao `Code.gs` — apenas SHEET_ID diferente |
| HTML backup (ON/OFF) | Idênticos aos originais — apenas SHEET_ID no JS diferente |
| Isolamento | Original e Backup completamente independentes — zero referência cruzada |

---

## Regras inegociáveis

- **NUNCA** usar sidebar — apenas modeless dialog
- Backup não referencia o original e vice-versa
- Nunca usar `getActiveSpreadsheet()` em contexto Web App — sempre `openById(SHEET_ID)`
- `index.html` (ON) não tem DOCTYPE; `FT_validator.html` (OFF) tem DOCTYPE — única diferença

---

*Documentação Técnica F5 v1.0 | NC Tool | Unilever BR x Grasp*
