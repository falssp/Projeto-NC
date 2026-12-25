# Espelhos das planilhas (origem → pessoal) + HUB

Um script por planilha pessoal (container-bound), todos com o mesmo código e só a configuração do topo diferente.
Deixa o destino **exatamente igual** à origem (abas, fórmulas, formatação, ordem, ocultas, tema) e remove sobras ("Cópia de …").
Registra o resultado na aba do plano e no Geral do HUB.

| Arquivo | Origem | Destino |
|---|---|---|
| `Espelho_Campaign_Local.gs` | 1dZ-TiUc… | 1SfrPlVw… |
| `Espelho_Dicionario_Grasp.gs` | 17vc4UfM… | 1EpIBzL9… (aba local MONITORAMENTO, ordem alfabética) |
| `Espelho_IDs_Unilever_Chefe.gs` | 17reFaVI… | 1kcW8wlR… |
| `Espelho_IDs_Unilever_sem_AdServer.gs` | 1qHDQx4r… | 1WZf3wii… |
| `HUB.gs` | — | HUB Consolidado (Referência, abas de log, Geral) |

Instalar: colar no Apps Script da planilha de destino → menu 🔄 Espelho → Instalar gatilho → Sincronizar agora.

## Dicionário Grasp
O sync do Grasp já existe (projeto "[UL] Dicionário | Grasp 2026 — Sync", com `doGet listarAbas` usado pelo sync-audit). Use `Sync_Dicionario_Grasp.gs` (versão ajustada do código atual) e **não** instale `Espelho_Dicionario_Grasp.gs` junto: os dois sincronizariam o mesmo destino.
