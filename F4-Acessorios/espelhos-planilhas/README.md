# Espelhos das planilhas (origem → pessoal) + HUB

Versões finais. Tudo que a pessoal faz = cópia **exata** da origem (abas, fórmulas, formatação, ordem, ocultas, tema).
Cada execução registra no HUB (aba do plano + Geral). Sobras ("Cópia de …") são removidas.
A aba local **_Log_Espelho** (oculta; abra pelo menu → Abrir log) tem colunas Quando | Status (✅ OK / ⚠ Atenção / ❌ Erro) | Atualizadas | Sem mudança | Removidas | Erros | Mensagem, mais recente no topo, linhas de erro/atenção coloridas, erros em vermelho, filtro no cabeçalho (ex.: ver só os erros), 300 linhas de histórico. O log antigo é convertido sozinho na primeira execução.
Depois de cada cópia há **verificação de integridade** (abas, tamanho, ocultas, dados): se algo diferir, o status vira "⚠ DIFERENÇA" e a aba é recopiada na próxima execução.

| Arquivo | Onde colar | Origem → destino |
|---|---|---|
| `SYNC_ORIGINAL.gs` (v8) | Apps Script da planilha pessoal "[UL] Inclusão Campaign Local" (1SfrPlVw…); menu **🔄 Sync Campaign Local**, trigger a cada 6h | 1dZ-TiUc… → 1SfrPlVw… |
| `IDS_UNILEVER_CHEFE_SYNC.gs` (v4) | Apps Script da planilha pessoal "IDs da Unilever" (1kcW8wlR…); menu **🔄 Sync IDs Unilever**, verificação a cada 5 min | 17reFaVI… → 1kcW8wlR… |
| `IDs_sem_AdServer/ID_SX_e_AMZ.gs` (v3, b4: plataformas validadas e proteção de aba iguais à Original) + `IDs_sem_AdServer/SYNC_IDs.gs` (v2) | mesmo projeto Apps Script da planilha pessoal "IDs da Unilever sem Ad Server" (1WZf3wii…) | 1qHDQx4r… → 1WZf3wii… |
| `Sync_Dicionario_Grasp.gs` | projeto "[UL] Dicionário \| Grasp 2026 — Sync" (substitui o código; mantém `doGet listarAbas` do sync-audit) | 17vc4UfM… → 1EpIBzL9… |
| `BackupPPT.gs` (v2) | **mesmo projeto do HUB**, como arquivo separado (não substitui o `HUB.gs`); menu **🎞️ Backup PPT** | PPT 1qVFFA5i… → cópia pessoal 1YLvJBiA… + fallback Drive 1Cqc… |
| `HUB.gs` | projeto "StormX \| HUB Consolidado" (substitui o código) | — |
| ~~`Espelho_Dicionario_Grasp`~~ | **não usar** (duplicaria o Sync do Grasp) | — |

## Instalar (Campaign Local pessoal — `SYNC_ORIGINAL.gs`)
v8: ignora o semáforo da original (`CampaignID!Z1`, usado pelo `SISTEMA_ABAS_ANO.gs` v23 como trava entre scripts): a célula não entra no hash e é limpa na cópia, então o backup não recopia a `CampaignID` (7.300 linhas) à toa nem herda uma trava acesa. O código da original não foi alterado; tabs, validações (Brand/CampaignID) e a regra de duplicata já são copiados fielmente.
Cole no Apps Script da planilha pessoal, salve, rode **🔄 Sync Campaign Local → ▶ Sincronizar tudo agora** (autorize) e depois **⏱ Ativar trigger automático (6h)**. Só recopia as abas que mudaram; 1x/dia recopia tudo. Restos da v6 (`__temp_sync__`, `__nova__…`) são limpos sozinhos. (`legado/Espelho_Campaign_Local.gs` fazia o mesmo trabalho; não instale os dois.)

## Instalar (IDs da Unilever Chefe — `IDS_UNILEVER_CHEFE_SYNC.gs`)
Cole no Apps Script da planilha pessoal, salve, rode **🔄 Sync IDs Unilever → ▶ Sincronizar agora** (autorize) e depois **⏱ Ativar verificação automática (5 min)**. A v4 copia **todas** as abas da original (inclui "Reservas") e remove sobras como "Cópia de IDs da Unilever". (`legado/Espelho_IDs_Unilever_Chefe.gs` fazia o mesmo trabalho; não instale os dois.)

## Instalar (IDs da Unilever sem Ad Server)
Cole `ID_SX_e_AMZ.gs` e `SYNC_IDs.gs` no mesmo projeto da planilha pessoal (substituem os atuais) e rode **🔄 Sync HUB → 🔄 Sincronizar aba da Original agora** e depois **⏱ Ativar verificação automática (5min)**.
- O sync agora é **espelho completo**: remove as ~36 abas "Cópia de 2026 N" acumuladas e reaplica as proteções (colunas A, B, C e E) em cada aba de ano recopiada.
- A limpeza automática de linhas (5h) não corta mais a aba espelhada — isso é feito na Original (menu **🧹 Reduzir linhas vazias (Original)**).
- `SYNC_IDs.gs`: o ID novo vai depois do último ID do chefe (antes usava a 1ª célula vazia da coluna e podia gravar por cima de IDs existentes).
- Proxies (Web Apps): `ferramentas/gerador-ids-ul/gas/PROXY_Gerador_IDs_F4_BACKUP.gs` e `ferramentas/ad-name-sync/gas/PROXY_IDs_sem_AdServer.gs` — publicar nova versão mantém a URL. (`legado/Espelho_IDs_Unilever_sem_AdServer.gs` fazia o sync; não instale junto.)

## Instalar (Backup do PPT Onboarding — `BackupPPT.gs`)
Cole no projeto Apps Script do HUB como arquivo **separado** (o `HUB.gs` continua como está), salve e rode **🎞️ Backup PPT → ▶ Sincronizar agora** e depois **⏰ Ativar trigger mensal**.
- O backup faz uma cópia nova do PPT nos 2 destinos (pessoal e fallback Drive). O **ID do destino muda a cada backup**; o link novo fica na aba **UL Onboarding PPT** (coluna DESTINO). A cópia herda o compartilhamento do arquivo anterior.
- O arquivo antigo só vai para a lixeira depois que a cópia nova existe. Se você jogar o destino na lixeira, o próximo backup recria na raiz do Drive.
- O gatilho agora é **diário (3h)** e só faz o backup quando passaram **30 dias** do último backup bem-sucedido (antes era semanal e caía a cada ~5 semanas). Manual também reinicia a contagem. Se falhar, tenta de novo no dia seguinte.
- Log igual ao das outras plataformas: 1 linha nova no topo (aba **UL Onboarding PPT** + **Geral**), 100 linhas de histórico; não reescreve mais a aba inteira. O plano agora aparece como `UL | Onboarding Initiative (PPT)`, igual à aba Referência.

## Instalar (demais espelhos)
1. Cole o arquivo no Apps Script da planilha de destino e salve.
2. Menu **🔄 Espelho → Instalar gatilho automático** (autorize com a conta que lê a origem).
3. **Sincronizar agora**. A primeira execução apaga as sobras e recria abas que faltam.

## Instalar (Grasp)
Cole no projeto do Sync → menu **🔄 Dicionário Sync → Resetar Histórico e Hashes → Instalar Trigger Automático → Forçar Sync Agora**.

**Abas ocultas:** `Campaign Local` e `Influencer Name (antigo)` (paradas) e `_lock`. Nada é apagado; para ver, use o menu de abas do Sheets.

## Resumo semanal do HUB
Toda segunda, a partir das 9h, o HUB manda um e-mail com a situação de todos os planos, mesmo sem problema. **Se não chegar, o monitoramento parou:** rode **🛠️ HUB → 🔄 Fazer tudo** (religa o gatilho).

## Alertas "PARADO" do HUB
Sem mudança na origem, os espelhos registram no HUB só **1x/dia**. O limite de cada plano (`limiteH` em `PLANOS`, `HUB.gs`) precisa ser maior que 24h + o intervalo do gatilho: Campaign Local Pessoal = 32h.

| Alerta | O que fazer |
|---|---|
| Campaign Local Pessoal parado há 8–30h | Colar o `HUB.gs` novo e rodar **🛠️ HUB → 🔄 Fazer tudo** |
| Dicionário Grasp parado | Colar o `Sync_Dicionario_Grasp.gs` e rodar **🔄 Dicionário Sync → Forçar Sync Agora** (troca o gatilho semanal antigo pelo horário) |
| Glossário "nunca" | Colar o `ferramentas/ul-taxonomias/atualizar-taxonomias-pessoal.gs`, salvar e rodar `atualizarTaxonomias` (liga o gatilho diário e registra) |

## HUB
Cole e rode **🛠️ HUB → Fazer tudo**. Isso cria as abas de log que faltam, registra os planos no Geral, atualiza a Referência, ajusta larguras, monta o painel **Saúde** e liga o gatilho horário que manda e-mail (1/dia por plano) quando um plano para de rodar ou dá erro.
A abertura do HUB ficou leve (só monta o menu) para evitar o timeout do serviço Planilhas.

**Formato dos logs (Geral + abas de plano).** Todo script que grava no HUB (os 4 espelhos, `Sync_Dicionario_Grasp`, `BackupPPT`, `UL_Location`, Glossário) usa o mesmo `_hubEscreverLinha`: a linha nova entra no topo **já no formato padrão** (fundo claro, ❌ vermelho, ⚠ amarelo, data formatada, ABRIR com link, números centralizados em azul) — antes ela herdava o azul escuro do cabeçalho e perdia os links. O `HUB.gs` tem `normalizarLogs()`, que refaz o formato, os links ABRIR e o cabeçalho de todas as abas de log (e cria o cabeçalho em aba vazia); roda no **Fazer tudo**, em **↔️ Ajustar larguras**, em **🧹 Corrigir formato dos logs** e de hora em hora junto com o painel Saúde.

**`_Log_Espelho` (planilha pessoal):** 7 colunas (Quando · Status · Atualizadas · Sem mudança · Removidas · Erros · Mensagem), mais novo no topo, 300 linhas, sem colunas/linhas vazias sobrando, larguras que cabem na tela sem rolagem, altura de linha automática. Se o layout da aba estiver diferente (script antigo), ele é migrado sozinho na próxima execução que registrar algo.

**Ordem das abas do HUB:** Referência, Geral, **Saúde**, depois as demais em ordem alfabética (sem acento) e a `_lock` oculta por último. `ordenarAbas()` no `HUB.gs` (roda no Fazer tudo, em Ajustar larguras, ao criar aba nova e no menu **🔠 Ordenar abas**); o `Sync_Dicionario_Grasp.gs` usa a mesma regra em `_reordenarAbasHub`, para os dois não brigarem. O padrão também fixa cada aba de log em 7 colunas e sem linhas vazias sobrando (Glossário e Influencer Name (antigo) estavam com 1000 linhas / 26 colunas).

## Dicionário de Influs (Influencer Name)
- `Espelho_Dicionario_Influs.gs` — cola na planilha pessoal (1fbM3XJf…); origem 1fWfXCc0…; gatilho a cada 5 min. Mesmo motor dos demais (integridade, HUB, orçamento de tempo).
- `ferramentas/extrator-influs/gas/Api_Dicionario_Influs.gs` — API somente-leitura (cole no projeto já publicado e **publique nova versão**: Implantar → Gerenciar implantações → editar → Nova versão, para manter a mesma URL). Novo: `?action=status` e `detalhes` (aba e linha) nas duplicatas.

## Dicionário de Influs — _old (histórico)
Planilha pessoal antiga (1PEBpsp…), backup do Excel Online. Agora é **arquivo**: cole `Congelar_Influ_old.gs` no projeto dela (substitui o código) e rode **📦 Arquivo → Congelar**. O código anterior (Sync_pes v2) fica em `legado/Sync_pes_legado_v2.gs`.
