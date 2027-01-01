<!-- nav:start -->
[Projeto-NC](../README.md) / [docs](README.md) / **MAPA-DO-SISTEMA.md** · [⬆ Voltar](README.md)
<!-- nav:end -->

# Mapa do sistema

Uma folha com o que roda, onde roda, quando roda e quem é avisado. Sem e-mails, IDs de planilha ou links internos: esses detalhes ficam no repositório privado.

Última revisão: dezembro de 2026.

---

## 1. Ferramentas e onde ficam

| Ferramenta | O que faz | Onde fica |
|---|---|---|
| F1 IDs / AdServer | Geração de IDs | GitHub Pages (`F1-IDs-AdServer/`) |
| F2 Gerador | Gera Campaign, Ad Group e Ad names por plataforma | GitHub Pages (`F2-Gerador/web/`), corp e pessoal pelo parâmetro `?env=` |
| F3 Validador | Valida nomes | GitHub Pages (`F3-Validador/`) |
| F5 Flashtalking | Validador de specs de criativos | GitHub Pages (`F5-Flashtalking/`) |
| ADP | String Tool Merge: até 2026 em Excel (última v6.1), a partir de jan/2027 em Google Sheets | Download em `Arquivos/ADP/`; planilha no Drive; scripts no Apps Script da própria planilha |
| NC Tool (GAS) | Listas e regras de naming, lidas pelo F2 | Apps Script publicado (corp e pessoal separados) |
| Dicionário ADP (original) | Fonte das listas do ADP | Planilha original da Unilever/Grasp. **Somente leitura**: nunca escrever nela nem alterar o código original |

Regras que valem sempre:
- **Corp nunca enxerga Pessoal.** Os ambientes são isolados.
- Os `.gs` do NC Tool não são alterados pelo repositório.
- A planilha original só é lida; mudanças vão para a cópia/backup.

## 2. Automações no GitHub

| Workflow | Quando roda | Para que serve | Se falhar |
|---|---|---|---|
| `check-repo` | todo push e PR | YAML dos workflows, `platforms.json` do F2, estrutura do F5, `latest.json` do ADP, links relativos quebrados, F2 aberto no Chrome | push fica vermelho; ver o log da etapa que falhou |
| `check-js` | push/PR com `.html` | erro de sintaxe no JavaScript das páginas | idem |
| `deploy` | todo push na `main` | publica o Pages (sem planilhas, com `noindex`) | site não atualiza |
| `update-latest` | push de `.xlsx` em RM/ADP, 1º/jan, manual | cria release, atualiza `latest.json`, READMEs de contagem e o Pages | página de download pode ficar na versão antiga |
| `sync-audit` | segunda 09h (Brasília) e manual | compara os configs do F2 com o GAS e a planilha; abre/atualiza uma Issue `sync-audit` só com divergência 🔴 | resolver a Issue; 🟡 é só informativo |
| `check-virada-adp` | 02/01 09h (Brasília) e manual | confere que download e manual publicados já apontam para o Sheets | e-mail do GitHub de workflow falho |
| `revisao-trimestral` | dia 1 de jan/abr/jul/out | abre Issue com checklist atribuída ao responsável | — |
| `sync-location`, `reprocessar-location`, `atualizar-extras`, `validar-ibge`, `biblioteca-formatos` | diário/mensal/push, conforme o arquivo | dados de Location, IBGE e Biblioteca de Formatos | ver a Issue ou o log |

Avisos: o GitHub envia e-mail de falha para a conta que mantém o agendamento (confira em Settings › Notifications › Actions) e de Issues atribuídas.

## 3. Automações no Apps Script do ADP

| O quê | Quando | Observação |
|---|---|---|
| `onEdit`, `onChange`, `onOpen` | a cada edição/abertura | instalados pelo menu `ADP › Estrutura e setup › 5` |
| `backupMensal` | dia 1, 03h (Brasília) | copia o Modelo para a pasta privada de backups; guarda as 12 últimas; instalado pelo mesmo menu 5 |
| Menus `ADP`, `UNCC`, `AdServer` | ao abrir | só para a equipe autorizada (`STORMX_EDITORS`) |

Os gatilhos rodam como a conta de quem os instalou. Se essa pessoa sair, é preciso reinstalar com outra conta (menu 5 e conferir a pasta de backups).

## 4. Datas que importam

| Data | O que acontece |
|---|---|
| 01/01/2027 | Página de download do ADP e manual passam a apontar para o Google Sheets; Excel 6.1 fica como legado |
| 02/01/2027 | `check-virada-adp` confere a virada |
| Dia 1 de cada mês | Backup mensal do Modelo (Apps Script) |
| Dia 1 de jan/abr/jul/out | Issue de revisão trimestral |
| Toda segunda | `sync-audit` |

## 5. Tarefas comuns

**Incluir uma plataforma nova no F2:** criar `F2-Gerador/web/config/{id}.json` e adicionar o `id` em `config/platforms.json`. O `check-repo` e o `sync-audit` avisam se um ficar sem o outro.

**Subir uma versão nova do ADP em Excel (legado):** colocar o `.xlsx` na pasta do ano. O `update-latest` cuida do resto.

**Criar um novo ADP (Sheets):** pelo menu `ADP › Estrutura e setup › 10 › 10a` (só equipe autorizada).

**Restaurar o Modelo:** menu `20b` mostra a pasta de backups; abrir a cópia com a data desejada, conferir e usar "Fazer uma cópia", ou compartilhar essa cópia no lugar do Modelo e atualizar o `ADP_ID`.

## 6. Teste de restauração (fazer uma vez, depois de cada mudança grande)

1. Rodar o menu `20a` (backup agora) no Modelo.
2. Abrir a cópia gerada na pasta de backups.
3. Conferir: todas as abas (visíveis e ocultas), os menus `ADP`/`UNCC`/`AdServer`, as proteções das abas e as fórmulas da Home.
4. Se algo faltar, registrar aqui e ajustar o backup.

## 7. Quando algo quebra

| Sintoma | Onde olhar |
|---|---|
| Push vermelho | log do `check-repo`: diz qual checagem falhou |
| F2 sem uma plataforma | `config/platforms.json` e o `{id}.json` correspondente |
| Página do F5 com o topo cortado | `#tb` só pode ter título e ações; as páginas ficam fora dele |
| Download do ADP mostra versão antiga | Ctrl+F5; conferir o último run do `update-latest` |
| Issue `sync-audit` aberta | corpo da Issue lista as divergências 🔴 |
