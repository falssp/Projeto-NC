# Espelhos das planilhas (origem → pessoal) + HUB

Versões finais. Tudo que a pessoal faz = cópia **exata** da origem (abas, fórmulas, formatação, ordem, ocultas, tema).
Cada execução registra no HUB (aba do plano + Geral). Sobras ("Cópia de …") são removidas.
Depois de cada cópia há **verificação de integridade** (abas, tamanho, ocultas, dados): se algo diferir, o status vira "⚠ DIFERENÇA" e a aba é recopiada na próxima execução.

| Arquivo | Onde colar | Origem → destino |
|---|---|---|
| `Espelho_Campaign_Local.gs` | Apps Script da planilha pessoal (1SfrPlVw…) | 1dZ-TiUc… → 1SfrPlVw… |
| `Espelho_IDs_Unilever_Chefe.gs` | planilha pessoal 1kcW8wlR… | 17reFaVI… → 1kcW8wlR… |
| `Espelho_IDs_Unilever_sem_AdServer.gs` | planilha pessoal 1WZf3wii… | 1qHDQx4r… → 1WZf3wii… |
| `Sync_Dicionario_Grasp.gs` | projeto "[UL] Dicionário \| Grasp 2026 — Sync" (substitui o código; mantém `doGet listarAbas` do sync-audit) | 17vc4UfM… → 1EpIBzL9… |
| `HUB.gs` | projeto "StormX \| HUB Consolidado" (substitui o código) | — |
| ~~`Espelho_Dicionario_Grasp`~~ | **não usar** (duplicaria o Sync do Grasp) | — |

## Instalar (espelhos)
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

## Glossário 2026 / Dicionário de Taxonomias UL
Projeto da planilha pessoal `1hlLAFEk…` (2 arquivos no mesmo projeto):
- `Glossario_Taxonomias.gs` — lê o glossário e publica `taxonomias-ul.html` no GitHub (só commita se mudou). **O token não fica mais no código**: crie a propriedade de script `GITHUB_TOKEN` (Configurações do projeto → Propriedades do script). Siglas de fallback corrigidas (Video→vid, Audio→aud, Search→search, Social→Socl, Retail→Retail).
- `Espelho_Glossario.gs` — espelho exato da planilha oficial `1qIJIAz8…` (sem menu; instalado pelo `setup()`).
Setup: crie `GITHUB_TOKEN` → rode `setup()` → rode `atualizarTaxonomiasForcado()` uma vez para regerar o HTML com as siglas certas.
