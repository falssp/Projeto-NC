# Espelhos das planilhas (origem → pessoal) + HUB

Versões finais. Tudo que a pessoal faz = cópia **exata** da origem (abas, fórmulas, formatação, ordem, ocultas, tema).
Cada execução registra no HUB (aba do plano + Geral). Sobras ("Cópia de …") são removidas.
Depois de cada cópia há **verificação de integridade** (abas, tamanho, ocultas, dados): se algo diferir, o status vira "⚠ DIFERENÇA" e a aba é recopiada na próxima execução.

| Arquivo | Onde colar | Origem → destino |
|---|---|---|
| `SYNC_ORIGINAL.gs` (v7) | Apps Script da planilha pessoal "[UL] Inclusão Campaign Local" (1SfrPlVw…); menu **🔄 Sync Campaign Local**, trigger a cada 6h | 1dZ-TiUc… → 1SfrPlVw… |
| `IDS_UNILEVER_CHEFE_SYNC.gs` (v4) | Apps Script da planilha pessoal "IDs da Unilever" (1kcW8wlR…); menu **🔄 Sync IDs Unilever**, verificação a cada 5 min | 17reFaVI… → 1kcW8wlR… |
| `Espelho_IDs_Unilever_sem_AdServer.gs` | planilha pessoal 1WZf3wii… | 1qHDQx4r… → 1WZf3wii… |
| `Sync_Dicionario_Grasp.gs` | projeto "[UL] Dicionário \| Grasp 2026 — Sync" (substitui o código; mantém `doGet listarAbas` do sync-audit) | 17vc4UfM… → 1EpIBzL9… |
| `HUB.gs` | projeto "StormX \| HUB Consolidado" (substitui o código) | — |
| ~~`Espelho_Dicionario_Grasp`~~ | **não usar** (duplicaria o Sync do Grasp) | — |

## Instalar (Campaign Local pessoal — `SYNC_ORIGINAL.gs`)
Cole no Apps Script da planilha pessoal, salve, rode **🔄 Sync Campaign Local → ▶ Sincronizar tudo agora** (autorize) e depois **⏱ Ativar trigger automático (6h)**. Só recopia as abas que mudaram; 1x/dia recopia tudo. Restos da v6 (`__temp_sync__`, `__nova__…`) são limpos sozinhos. (`legado/Espelho_Campaign_Local.gs` fazia o mesmo trabalho; não instale os dois.)

## Instalar (IDs da Unilever Chefe — `IDS_UNILEVER_CHEFE_SYNC.gs`)
Cole no Apps Script da planilha pessoal, salve, rode **🔄 Sync IDs Unilever → ▶ Sincronizar agora** (autorize) e depois **⏱ Ativar verificação automática (5 min)**. A v4 copia **todas** as abas da original (inclui "Reservas") e remove sobras como "Cópia de IDs da Unilever". (`legado/Espelho_IDs_Unilever_Chefe.gs` fazia o mesmo trabalho; não instale os dois.)

## Instalar (demais espelhos)
1. Cole o arquivo no Apps Script da planilha de destino e salve.
2. Menu **🔄 Espelho → Instalar gatilho automático** (autorize com a conta que lê a origem).
3. **Sincronizar agora**. A primeira execução apaga as sobras e recria abas que faltam.

## Instalar (Grasp)
Cole no projeto do Sync → menu **🔄 Dicionário Sync → Resetar Histórico e Hashes → Instalar Trigger Automático → Forçar Sync Agora**.

## HUB
Cole e rode **🛠️ HUB → Fazer tudo**. Isso cria as abas de log que faltam, registra os planos no Geral, atualiza a Referência, ajusta larguras, monta o painel **Saúde** e liga o gatilho horário que manda e-mail (1/dia por plano) quando um plano para de rodar ou dá erro.
A abertura do HUB ficou leve (só monta o menu) para evitar o timeout do serviço Planilhas.

## Dicionário de Influs (Influencer Name)
- `Espelho_Dicionario_Influs.gs` — cola na planilha pessoal (1fbM3XJf…); origem 1fWfXCc0…; gatilho a cada 5 min. Mesmo motor dos demais (integridade, HUB, orçamento de tempo).
- `ferramentas/extrator-influs/gas/Api_Dicionario_Influs.gs` — API somente-leitura (cole no projeto já publicado e **publique nova versão**: Implantar → Gerenciar implantações → editar → Nova versão, para manter a mesma URL). Novo: `?action=status` e `detalhes` (aba e linha) nas duplicatas.

## Dicionário de Influs — _old (histórico)
Planilha pessoal antiga (1PEBpsp…), backup do Excel Online. Agora é **arquivo**: cole `Congelar_Influ_old.gs` no projeto dela (substitui o código) e rode **📦 Arquivo → Congelar**. O código anterior (Sync_pes v2) fica em `legado/Sync_pes_legado_v2.gs`.
