# NC Tool | F3 — Validator
## Manual do Usuário

---

### O que é o F3 Validator

O F3 Validator é o sistema de validação de Naming Conventions do NC Tool para Unilever BR × Grasp. Ele verifica se os strings de campanhas (Campaign Name, Placement Name, Ad Name, etc.) estão corretos conforme o dicionário NC vigente.

Acesso: via web app (link na Capa) ou pelo menu lateral da planilha.

---

### Modos de validação

#### ADP Excel
Upload do arquivo `.xlsx` com os valores calculados. O sistema detecta automaticamente as abas reconhecidas (Google, Youtube, Meta e Tiktok, Programmatic, Pinterest/Snapchat e Twitter, Flashtalking) e exibe chips para incluir ou excluir abas da validação. Resultados agrupados por ID de campanha (SX, AMZ ou número AdServer). Abas ausentes no arquivo geram avisos visíveis antes da validação.

#### Dash / QA Painel
Valida dados exportados do painel de QA. Aceita três subformatos:
- **Upload de arquivo** — `.csv` ou `.xlsx`
- **Colar tabela** — cole diretamente com Ctrl+V (primeira linha = cabeçalho com `bd_platform`, `tx_campaign`, `tx_adname`)
- **Link Google Sheets** — cole o link de uma planilha compartilhada publicamente; o sistema detecta as abas automaticamente

#### Manual / Colar
Selecione a plataforma no dropdown e cole os strings (um por linha) nos campos correspondentes. Disponível para: Flashtalking, Google Search, Meta, Pinterest/Snapchat/X, Programática/DV360, TikTok e YouTube.

#### Modo Ticket
Modo avançado para validação de deltas entre versões do ADP. Fluxo:
1. Informe o sub-ticket (ex: UL-4614) e o ticket pai (ex: UL-3801) — o Jira preenche o título automaticamente se estiver configurado
2. Selecione as abas do ADP a validar
3. Faça upload do ADP **Antes** (versão anterior) e do ADP **Depois** (versão atual)
4. O sistema detecta automaticamente o delta: strings marcadas como **criar**, **alterar** ou **cancelar**
5. Clique em **Validar delta** para validar apenas as strings alteradas
6. Cada aba gera um **card de print** com report copiável para o Jira

#### Ticket Pai
Agrega todos os sub-tickets validados na sessão atual. Exibe:
- Score médio simples por sub-ticket
- Breakdown de taxos por mídia real (Google Search, Meta, YouTube, etc.)
- Lista de sub-tickets com score individual
- Botão de exportação consolidada para Excel

#### Verificador de Hash
Confirma a integridade de um resultado após geração do print. Cole o hash do print e o log exportado da planilha (JSON) para verificar se o resultado não foi alterado. Nas versões ON (com backend), o log pode ser buscado automaticamente pelo botão **Buscar log no Sheets**.

#### Histórico
Exibe as últimas 30 validações salvas no log da planilha. Cada linha mostra fonte, arquivo ADP, data/hora, plataforma, total de strings e score. Link direto para a planilha de log completa.

---

### Filtros de plataforma

O sidebar permite filtrar os resultados por plataforma a qualquer momento após a validação:
- Todas, Flashtalking, Google, Meta e TikTok, Pinterest/Snapchat e Twitter, Programmatic, TikTok, YouTube

---

### Resultados e scores

Os cards de resultado mostram:
- **Total validados** — todas as strings processadas
- **Corretos** — strings sem erros, excluindo exceções
- **Com erros** — strings com pelo menos um erro, excluindo exceções aprovadas/em análise
- **Exceções aprovadas** — strings com erro cuja exceção foi aprovada (não contam no score)
- **Em análise** — strings com exceção pendente (não contam no score)
- **Score compliance** — calculado apenas sobre strings sem exceção ativa

Score verde ≥ 95%, amarelo ≥ 70%, vermelho < 70%.

---

### Exceções

Quando uma string tem erro mas existe justificativa válida, qualquer usuário pode solicitar uma exceção:

1. Clique em **Solicitar Exceção** na linha com erro
2. Selecione o **motivo** no dropdown
3. Cole o cabeçalho do e-mail do cliente — data, hora e remetente são preenchidos automaticamente
4. Clique em **Enviar Solicitação**

A string passa para status **Em Análise** e um e-mail é enviado para o responsável.

**Admin e Gerente** podem aprovar ou rejeitar diretamente na interface, clicando nos botões que aparecem nas linhas em análise. Ao rejeitar, é possível informar uma observação. Após 2 rejeições, a string é bloqueada e só Admin/Gerente pode desbloquear.

---

### Exportação

Após a validação, o botão **Exportar** disponibiliza:
- **Excel (.xlsx)** — três abas: Resumo, Validação completa e Somente Erros
- **Dados (.csv)** — arquivo CSV com todos os resultados
- **PDF / Imprimir** — abre o diálogo de impressão do navegador

---

### Integração Jira

Se configurado, o Jira preenche automaticamente o título do ticket ao sair do campo (onblur). Configuração:

1. No menu **NC Tool** da planilha → **Configurar Token Jira**
2. Informe o e-mail da conta Atlassian
3. Cole o API Token gerado em `id.atlassian.com/manage-profile/security/api-tokens`

O token é salvo em PropertiesService — nunca exposto no código. Para remover: menu **NC Tool** → **Remover Token Jira**.

---

### Menu NC Tool (planilha)

| Item | Perfil mínimo |
|---|---|
| Atualizar Dicionário Agora | Admin / Gerente |
| Atualizar Cache de Perfis | Dev |
| Inicializar Aba Exceções | Dev |
| Limpar Aba Arquivo / Erros / Exceções / Log | Dev |
| Repadronizar Abas | Dev |
| Instalar Trigger Arquivamento | Dev |
| Instalar Trigger Semanal | Dev |
| Configurar Token Jira | Dev |
| Remover Token Jira | Dev |

