# 🔧 Documentação Técnica — NC Tool | Unilever BR x Grasp
> Versão 2.1 · Referência para desenvolvimento e manutenção · F1 + F2 + F3 + F4

---

## Stack e Arquitetura

| Camada | Tecnologia |
|--------|-----------|
| Backend | Google Apps Script (GAS) — V8 runtime |
| Frontend | HTML + CSS + JS (sidebar / modal / web app) |
| Dados | Google Sheets (Spreadsheets) |
| Dicionário | Google Sheets externo compartilhado |
| Trigger | GAS Installable Triggers (onEdit, time-based) |
| Cache | PropertiesService (F3 MergeDict) |
| Excel generation | openpyxl (Python) — onde formatação complexa é necessária |

### Princípios arquiteturais

- **Separação principal/backup:** o projeto principal tem zero referência ao backup. O backup é uma cópia com IDs hardcoded trocados.
- **Sem `getActive()` em triggers:** triggers time-based usam sempre `SpreadsheetApp.openById(ID)` com ID hardcoded.
- **Triggers instaláveis obrigatórios para hide/show de abas:** simple triggers não têm permissão suficiente.
- **`onOpen` leve:** não roda funções pesadas para evitar timeout.
- **Funções em ordem alfabética** dentro de cada bloco de seção.
- **Separadores de seção:** `/* */` com emoji e título.
- **Admin e Gerente não recebem abas individuais:** somente Operador e Dev.
- **Menu:** itens em ordem alfabética.
- **Freeze:** somente linha 1, sem freeze de colunas.

---

## F1 — Sistema de IDs AdServer

### Planilha
- **ID:** `1VBaExPGHOVYxpTyzJymrb8RuWWe34_9WBE0aC3slETU`
- **URL:** https://docs.google.com/spreadsheets/d/1VBaExPGHOVYxpTyzJymrb8RuWWe34_9WBE0aC3slETU/edit

### Arquivos GAS

| Arquivo | Responsabilidade |
|---------|-----------------|
| `Config.gs` | CONFIG central, constantes, getCorPlataforma, normalizarPlataforma, sugerirPlataforma |
| `Menu.gs` | criarMenuUsuario, criarLinhas por plataforma |
| `Geral.gs` | atualizarGeral, formatarGeral, limparDuplicadosGeral |
| `Painel.gs` | atualizarPainel |
| `Usuarios.gs` | formatarUsuarios, obterAdmins |
| `Seguranca.gs` | protegerEstrutura, _protegerGeral, _protegerPainel, _protegerUsuarios |
| `CargaInicial.gs` | cargaInicial, migrarAbasExistentes |
| `Triggers.gs` | configurarTriggers (installable onEdit) |
| `Utils.gs` | log, helpers genéricos |

### CONFIG central

```js
const CONFIG = {
  abas: { geral: "Geral", painel: "Painel", usuarios: "Usuarios" },
  colunas: {
    aba:   { adName: 4, data: 1, idAMZ: 3, idSX: 2, plataforma: 5 },
    geral: { idSX: 2, idAMZ: 3 }
  }
}
```

### Plataformas suportadas

Amazon · Compra Direta · DV360 · Google Ads · Kwai · LinkedIn · Meta · Pinterest · Search · Snapchat · Spotify · TikTok · Twitter/X · YouTube

### Comportamento do onOpen

```js
function onOpen() {
  _garantirAbasEstruturais();  // cria se não existirem
  criarMenuUsuario();          // monta menu "Criar Linhas"
  formatarUsuarios();          // formata aba Usuarios
  formatarGeral();             // formata aba Geral
  // NÃO roda funções pesadas — evitar timeout
}
```

---

## F2 — NC Tool (Generator)

### Planilha
- **ID:** `1_6SEjmDdYvSkxoLwLLpqORitM-QxX5flBpF8LoSX8Lc`
- **URL:** https://docs.google.com/spreadsheets/d/1_6SEjmDdYvSkxoLwLLpqORitM-QxX5flBpF8LoSX8Lc/edit

### Arquivos GAS

| Arquivo | Responsabilidade |
|---------|-----------------|
| `Core.gs` | Lógica central, syncListas, writeListRaw, setup, menu |
| `Tabs1.gs` | Amazon DSP, Compra Direta, DV360-Prog, DV360-TradeDesk, DV360-YT Auction, DV360-YT Reserva, Flashtalking |
| `Tabs2.gs` | Google Others, Google Search, Google Video, Meta, Pinterest, TikTok, Twitter |

### IDs de referência

```js
var SOURCE_ID    = '17vc4UfMz-o2Oz0unAnJlErhHd_2n34tvlFxFnPgTIok'; // Dicionário principal
var CN_SOURCE_ID = '144h_vGX9vBnxf1vENnsoseGGqt0pqxITuGuh72XbS-w'; // RM Template
```

### Aba `Dados` (cache interno)

- Aba oculta, criada/recriada por `syncListas()` / `fixDados()`
- 43 colunas, mapeadas em `LISTAS_COL`
- Se corrompida: rodar `fixDados()` → depois **Naming Tool → Configurar Ferramenta**

### Regras de campos

- **"Colunas 2" removidas** em toda a estrutura
- **Format Size vs Seconds:** controlado pelo campo `Tipo de Tag` (Tabs1 apenas; Tabs2 sem rivalidade)

---

## F3 — Validator

### Planilha
- **ID Corp (Original):** `1fAQfNJ-UkDfhCHZ2GYcxDWpsAojg7z0VglQHeXtAfSo`
- **Web App Corp:** `AKfycby9YQftWg586o1m1gPEaMyHMMYzyYUJ8MRWY0WRSv67kGAkeEX4TVPXeLbB4_I6Wv7neA/exec`

### Arquivos GAS

| Arquivo | Responsabilidade |
|---------|-----------------|
| `Code.gs` | doGet, onOpen, menu, getDicionario, fetchSheet, salvarLog, getHistorico, getLogPorHash, getConfig, getClientes, limparAbas |
| `Excecoes.gs` | CRUD de exceções: solicitar, resolver, desbloquear, listar, e-mails de notificação |
| `Jira.gs` | Integração REST API v3 Jira: jiraGetTicket, jiraGetPai, jiraGetStatus, configurarTokenJira, removerTokenJira |
| `MergeDict.gs` | Merge semanal RM Template + Dicionário → PropertiesService |
| `Setup.gs` | Criação e padronização de todas as abas da planilha |

### Arquivos HTML

| Arquivo | Inclui extras de backend |
|---------|--------------------------|
| `index.html` | ✅ saveLog, loadHist, renderHist, btn-hist, panel-hist, log-status, LOG_SHEET, loadExcecoes, loadUserPerfil |
| `F3_validator.html` | ❌ (somente lógica de validação + exceções — sem backend) |

> ⚠️ `index.html` e `F3_validator.html` devem sempre ser gerados juntos com a mesma lógica de validação.

### IDs hardcoded

| Variável | ID | Uso |
|----------|----|-----|
| `LOG_SHEET_ID` | `1fAQfNJ-UkDfhCHZ2GYcxDWpsAojg7z0VglQHeXtAfSo` | Planilha principal (Log, Erros, Exceções, Config, Clientes) |
| `DICT_ID` | `1EpIBzL99_Dh03MySNE-hHiToeN4HiN5yeHSf6XLEEBw` | Dicionário Grasp 2026 (Backup — planilha pessoal) |
| `NC_SHEET_ID` | `1VBaExPGHOVYxpTyzJymrb8RuWWe34_9WBE0aC3slETU` | Planilha F1 Corp — aba Usuarios |
| `DICT_ID` (JS) | `17vc4UfMz-o2Oz0unAnJlErhHd_2n34tvlFxFnPgTIok` | Dicionário Grasp 2026 Corp (fallback gviz) |
| `LOG_SHEET` (JS) | `1fAQfNJ-UkDfhCHZ2GYcxDWpsAojg7z0VglQHeXtAfSo` | Link para planilha de log no painel Histórico |
| `RM_ID` | `144h_vGX9vBnxf1vENnsoseGGqt0pqxITuGuh72XbS-w` | RM Template para MergeDict |
| `DICT_ID_MERGE` | `17vc4UfMz-o2Oz0unAnJlErhHd_2n34tvlFxFnPgTIok` | Dicionário para MergeDict |

### Estrutura de abas da planilha

| Aba | Colunas principais | Descrição |
|-----|--------------------|-----------|
| Dashboard | — | Fórmulas de resumo (GERAL, ÚLTIMA VALIDAÇÃO, REGRA MAIS FREQUENTE) |
| Log | ID, Timestamp, Usuário, Cliente, Fonte, Arquivo, Plataforma, Total, Corretos, Erros, Score% | Registro de cada validação |
| Erros | LogID, Timestamp, Cliente, Plataforma, Nível, String, Regra, Campo, Valor, Mensagem, Sugestão | Detalhamento de cada erro |
| Exceções | TX Key, Ad Name, Plataforma, Estrutura, Motivo, Data E-mail, Assunto E-mail, Remetente, Solicitado Por, Data Solicitação, Aprovado Por, Data Aprovação, Status | Gestão de exceções |
| Arquivo | Mesmas colunas do Log | Logs arquivados (> 6 meses) |
| Config | Chave, Valor, Observação | Configurações de regras e thresholds |
| Clientes | Cliente, ID_Dicionario, ID_RM_Template, Plataformas_Ativas, Ativo, Notas | Clientes cadastrados |

### Fluxo de validação (frontend)

1. Usuário seleciona modo e fornece dados
2. `runVal()` chama `valADP()`, `valManual()` ou `valCSV()` conforme o modo
3. Cada string passa por `valStr()` (validação NC) e `valId()` (validação de ID)
4. `isSkip()` filtra strings de template/placeholder antes de validar
5. `renderRes()` exibe os resultados agrupados por ID (modo ADP) ou em tabela plana
6. `saveLog()` envia o payload para `salvarLog()` no backend via `google.script.run`
7. Log salvo aparece no painel **Histórico** via `loadHist()` → `getHistorico(30)`

### Regras de validação

| Regra | Campo | Descrição |
|-------|-------|-----------|
| `REL0` | Campaign Code | Campaign Name/Insertion Order deve começar com `cnXXXXXX` |
| `VAL-CL` | CampaignLocal | Slug deve estar na lista de CampaignLocal do dicionário |
| `VAL-MKT` | Market (PCAT) | Market deve estar no dicionário ou ser `br`/`na` |
| `VAL-BUY` | Buy Model | Buy Model deve estar na lista `ALL_BM` ou `ALL_BT` |
| `VAL-OBJ` | Objetivo | Objetivo deve estar na lista `ALL_OBJ` |
| `WARN-PLAT` | Plataforma | String parece ser de outra plataforma que a selecionada |
| `WARN-ID` / `INFO-ID` | ID | ID ausente, fora do padrão ou pendente de AdServer |

### Mapeamento ADP por aba

| Aba ADP | Plataforma | Colunas validadas | Coluna ID | Coluna Status |
|---------|------------|-------------------|-----------|---------------|
| Google | google | CW, CX, CY, CZ | CY | BG |
| Youtube | youtube | DB, DC, DD, DE, DF, DG | DF | BH |
| Meta e Tiktok | meta | DB, DC, DD | DD | BI |
| Programmatic | programatica | DE–DL | DH | BK |
| Pinterest, Snapchat e Twitter | pinterest | CY, CZ, DA | DA | BF |
| Flashtalking | flashtalking | CX, CY, CZ, DA, DB | CZ | BA |

### Modo Ticket — arquitetura

O Modo Ticket compara dois arquivos ADP (Antes × Depois) e produz um delta classificado:

- **criar** — linha com status `criar` no Depois, ou presente no Depois mas ausente no Antes
- **alterar** — linha presente em ambos com campos diferentes, ou status `alterar`
- **cancelar** — linha com status `cancelar`, ou presente no Antes mas ausente no Depois

O agrupamento por ID usa `_extractIdFromAdName()` que reconhece SX+8 dígitos, AMZ+6 dígitos+H ou número ≥ 6 dígitos.

Discriminador de mídia real por aba (`PLAT_COL`): Google=col D, Programmatic=col AJ, Meta e Tiktok=col A, Pinterest=col A. Abas sem discriminador (Youtube, Flashtalking) usam o nome da aba como mídia.

Cada aba validada gera um card com report copiável para o Jira e hash de integridade (FNV duplo + timestamp).

### Integração Jira

- **Base URL:** `https://storm-x.atlassian.net`
- **API:** REST v3
- **Projeto:** `UL`

Credenciais salvas em `PropertiesService` sob as chaves `JIRA_API_TOKEN` e `JIRA_EMAIL`. Autenticação via Basic Auth (base64 de `email:token`).

`_jiraExtrairKey()` aceita:
- Key direta: `UL-4614`
- URL browse: `.../browse/UL-4614`
- URL com query param: `?selectedIssue=UL-4614`

Ao preencher um sub-ticket no Modo Ticket, o ticket pai é preenchido automaticamente se retornado pelo Jira.

### MergeDict — dicionário dinâmico

`mergeDict()` roda todo domingo às 3h via trigger instalado por `instalarTriggerMerge()`. Lê:
1. RM Template (todas as abas) — colunas Campaign Name (col 87) e Campaign ID (col 88)
2. Dicionário Grasp 2026 — todas as abas com cabeçalhos `campaignname`/`campaignlocal` e `campaignid`

Os slugs são salvos em `PropertiesService` em chunks de 8000 chars (chave `DICT_CAMPAIGNS`). O HTML carrega via `getDicionario('CampaignLocal')` no init; fallback via gviz se sem backend.

### Gestão de exceções

| Status | Descrição |
|--------|-----------|
| Em Análise | Solicitação enviada, aguardando decisão de Admin/Gerente |
| Aprovado | Exceção aceita — string não conta no score nem como erro |
| Rejeitado | Exceção recusada — string volta a contar como erro |

Limite de rejeições: 2. Após 2 rejeições a string é bloqueada. Só Admin/Gerente pode desbloquear via `desbloquearExcecao()`.

E-mail de notificação enviado via `MailApp` para `felipe.lima@stormx.com.br` na solicitação, e para o solicitante na resolução.

TX Key gerado por hash FNV-32 dos campos: adName + plataforma + assuntoEmail + dataEmail, prefixado com `EX-`.

### Triggers instalados (F3)

| Função | Frequência | Instalação |
|--------|-----------|------------|
| `mergeDict` | Todo domingo às 3h | `instalarTriggerMerge()` |
| `arquivarLogsAntigos` | Dia 1 de cada mês às 3h | `instalarTriggerArquivamento()` |

### Perfis de usuário

Perfis lidos da aba Usuarios da planilha F1 Corp (`NC_SHEET_ID`). Cache por e-mail em `PropertiesService` sob `PERFIL_email`. Perfil `Dev` é tratado como `Admin` em `perfilEfetivo`.

| Perfil | Pode validar | Pode solicitar exceção | Pode aprovar/rejeitar | Acessa menu Dev |
|--------|-------------|----------------------|----------------------|----------------|
| Operador | ✅ | ✅ | ❌ | ❌ |
| Gerente | ✅ | ✅ | ✅ | ❌ |
| Admin | ✅ | ✅ | ✅ | ❌ |
| Dev | ✅ | ✅ | ✅ | ✅ |

---

## F4 — Acessórios

### Planilha
- **ID:** `1K3wO3b8BOOQldtHv7pBtOubmhoidoZBI0Y8yk4_UnmI`
- **URL:** https://docs.google.com/spreadsheets/d/1K3wO3b8BOOQldtHv7pBtOubmhoidoZBI0Y8yk4_UnmI/edit
- **Backup ID:** `16OdPmc-SeqXn1VefT0xRsIQJ-LdICRfUZnahsARuw4w`

### Arquivos GAS

| Arquivo | Responsabilidade |
|---------|-----------------|
| `Code.gs` | doGet, doPost, proxy para planilhas externas, gerenciamento de sessão |
| `Dicionario.gs` | montarDicionario, funções auxiliares — SEM doGet/doPost |

### IDs de planilhas referenciadas em Code.gs

```js
var MINHA_SHEET_ID = '...';  // planilha do usuário logado
var CHEFE_SHEET_ID = '...';  // planilha do gestor
var CL_SHEET_ID    = '...';  // planilha de Campaign Local
var DIC_SHEET_ID   = '...';  // dicionário de influencers
```

> ⚠️ No backup, apenas esses 4 IDs são trocados. O restante do código é idêntico ao original.

### Módulo Merge RM→ADP

**Arquitetura:** 100% client-side (HTML + JS + SheetJS + JSZip). Nenhum dado trafega para servidor.

**Mapeamento de abas RM → ADP:**

```js
var MRG_RM_TO_ADP = {
  'YouTube': 'Youtube',
  'Pinterest, Snapchat e X': 'Pinterest, Snapchat e Twitter'
};
```

**Colunas-chave por aba:**

| Aba ADP | rmKey | adpKey | adpSpc (Special Instructions) |
|---------|-------|--------|-------------------------------|
| Google | AT | BF | BG |
| Programmatic | AW | BJ | BK |
| Youtube | AQ | BG | BH |
| Meta e Tiktok | AS | BH | BI |
| Pinterest, Snapchat e Twitter | AV | BE | BF |
| Flashtalking | AR | AZ | BA |

**Estratégia de output (ZIP patch):**
A ferramenta não regenera o XLSX do zero — faz patch cirúrgico no ZIP original para preservar fórmulas, formatação e validações de dados existentes.

### Módulo Dicionário de Influencers

**Modos de entrada:**
- **ADP:** carrega arquivo Excel, extrai handles/links de coluna específica por plataforma
- **Manual:** aceita links colados (um por linha, separados por vírgula, ou formato markdown `[texto](url)`)

**Estrutura de saída (colunas A–H):**

| Col | Campo |
|-----|-------|
| A | Nome (entrada livre) |
| B | Nome formatado (PROPER case) |
| C | Handle |
| D | Plataforma |
| E | URL base |
| F | Link completo (base + handle) |
| G | Seguidores |
| H | Link do perfil |

> Handles contendo `-` são filtrados automaticamente (indicam perfis inválidos/inativos).

---

## Dicionário Principal (Grasp 2026)

- **ID:** `17vc4UfMz-o2Oz0unAnJlErhHd_2n34tvlFxFnPgTIok`
- Compartilhado entre F2 e F3
- Estrutura: `Aba_Origem | Dimensao | Valor_Longo | Valor_Short`
- 910 linhas (após deduplicação por primeira ocorrência)

---

## Gestão de Triggers

| Trigger | Fase | Tipo | Instalado por |
|---------|------|------|---------------|
| onEdit (abas usuário) | F1 | Installable | `configurarTriggers()` |
| MergeDict domingo 3h | F3 | Time-based | `instalarTriggerMerge()` |
| Arquivamento mensal | F3 | Time-based | `instalarTriggerArquivamento()` |

---

## Gestão de Versões / Backup

### IDs hardcoded por fase

| Fase | Arquivo | Variáveis |
|------|---------|-----------|
| F2 | `Core.gs` | SOURCE_ID, CN_SOURCE_ID |
| F3 | `Code.gs` | LOG_SHEET_ID, DICT_ID, NC_SHEET_ID |
| F3 | `Excecoes.gs` | LOG_SHEET_ID, NC_SHEET_ID |
| F3 | `MergeDict.gs` | RM_ID, DICT_ID_MERGE |
| F3 | `Setup.gs` | SETUP_SHEET_ID |
| F4 | `Code.gs` | MINHA_SHEET_ID, CHEFE_SHEET_ID, CL_SHEET_ID, DIC_SHEET_ID |

### Status de backup por fase

| Fase | Status |
|------|--------|
| F1 | Não necessário — sem IDs críticos hardcoded |
| F2 | ✅ Backup gerado |
| F3 | ✅ Backup gerado (Original + Backup para Code.gs, Excecoes.gs, Setup.gs) |
| F4 | ⏳ Aguardando IDs das 4 planilhas backup |

---

## Padrões de Código

```js
/* =======================================
 * 📋 SEÇÃO — Título da seção
 * ======================================= */

// Funções em ordem alfabética dentro de cada seção
function _funcaoPrivada() { /* prefixo _ para funções internas */ }
function funcaoPublica()  { /* sem prefixo para funções chamáveis */ }

// Logs sempre via função utilitária
log("nomeFuncao: mensagem descritiva");
```

---

*Documentação Técnica v2.1 | NC Tool | Unilever BR x Grasp*
