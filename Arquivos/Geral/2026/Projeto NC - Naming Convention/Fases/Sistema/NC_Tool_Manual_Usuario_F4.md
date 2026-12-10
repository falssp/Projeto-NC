# 📘 Manual do Usuário — F4 Acessórios | NC Tool
> Versão 2.0 · Referência de uso para operadores e gerentes

---

## O que é o F4

O F4 — Acessórios é um web app que concentra ferramentas auxiliares do dia a dia para o time de mídia da Unilever BR. É acessado pelo navegador, sem precisar abrir o Google Sheets.

**Planilha base:** NC Tool | Unilever BR x Grasp [F4 — Acessórios]

---

## Ferramentas disponíveis

| Ferramenta | O que faz |
|---|---|
| **Ad Name Sync** | Compara Ad Names entre Excel (ADP) e Google Sheets pelo Placement ID — atualiza só o que existe |
| **Extrator — Campaign Local** | Lê as 6 abas do ADP e gera as linhas para a planilha Campaign Local |
| **Comparador de Estruturas** | Compara tokens entre duas strings lado a lado, posição por posição |
| **Contador de Linhas — ADP** | Lê as 6 abas do ADP e conta linhas válidas por aba |
| **Extrator — Dicionário de Influs** | Lê ADP e/ou RM e extrai links únicos de influenciadores para o Dicionário |
| **Extrator de Fórmulas** | Extrai e lista todas as fórmulas de um Excel, por aba e coluna — 100% local |
| **Extrator de Influencer** | Cola links de redes sociais, remove duplicatas e extrai perfil por plataforma |
| **Gerador de IDs** | Cria linhas e IDs SX/AMZ nas planilhas em uma operação |
| **Influencer Name Tool** | Extrai nome e seguidores a partir do link — gera linha completa para o Dicionário |
| **Mapeador RM → ADP** | Sobe o RM, define quais colunas vão para o ADP nas linhas com status "Alterar" |
| **Merge RM → ADP** | Preenche o ADP a partir do RM — novas linhas e atualizações por intervalo de linhas |

---

## Módulo: Ad Name Sync

Compara os Ad Names do arquivo ADP (Excel) com a planilha de IDs da Unilever, identificando divergências e permitindo atualizar a planilha diretamente.

### Como usar

1. Carregue um ou mais arquivos ADP (`.xlsx`) na área de upload, ou use a entrada manual (ID | Ad Name separados por tab ou `|`).
2. Selecione a aba da planilha IDs da Unilever que deseja comparar.
3. Clique em **Comparar**. O sistema identifica divergências entre Excel e Sheets.
4. Revise os resultados. Use os filtros por plataforma ou a busca por ID/Ad Name.
5. Clique em **Atualizar Sheets** para aplicar as correções (confirme no modal).

**Plataformas detectadas automaticamente:** Google · YouTube · Meta e TikTok · Programmatic · Pinterest, Snapchat e Twitter · Flashtalking

---

## Módulo: Extrator — Campaign Local

Lê as 6 abas do ADP e gera as linhas prontas para inserir na planilha Campaign Local.

### Como usar

1. Carregue um ou mais arquivos ADP (`.xlsx`) — ou use a entrada manual.
2. Clique em **Continuar →** para ver o resultado gerado.
3. Clique em **Verificar duplicatas →** para checar o que já existe na planilha.
4. Selecione a aba de destino e clique em **Confirmar e salvar**.

> ℹ️ Agência é detectada automaticamente pelo nome do arquivo (`_INI_` = Initiative, `_CAD_` = Cadastra).

---

## Módulo: Gerador de IDs

Cria linhas e IDs SX/AMZ nas planilhas do sistema em uma operação.

### Como usar

1. **Passo 1** — Selecione as plataformas e quantidades. Use o botão **Planejamento Livre** para colar uma lista.
2. **Passo 2** — Revise o resumo e clique em **Gerar IDs agora** (confirme no modal).
3. **Passo 3** — Os IDs são criados nas planilhas. Copie usando os botões de exportação.
4. **Passo 4** — Cole os Ad Names gerados para vinculá-los aos IDs (detecção automática ou por ordem).

| Tipo | Prefixo | Exemplo |
|---|---|---|
| SX (todas exceto Amazon) | SX | SX00004310 |
| AMZ (Amazon) | AMZ | AMZ000123H |

---

## Módulo: Influencer Name Tool

Extrai nome e seguidores a partir do link de perfil e gera a linha completa para o Dicionário de Influencers.

### Como usar

1. Cole o link do perfil no campo e clique em **+ Adicionar** (ou pressione Enter).
2. Adicione quantos links quiser à fila e clique em **🔍 Buscar todos**.
3. Edite os campos **A (Nome)** e **G (Seguidores)** se necessário — os demais são automáticos.
4. Confirme a linha vazia na planilha e clique em **Copiar linha(s)** para transferir.

### Botões de cópia disponíveis

| Botão | O que copia | Para onde colar |
|---|---|---|
| 📋 Copiar linha(s) | Colunas A–H completas | Dicionário de Influencers original |
| 📋 Copiar Data+Nome (A:B) | Data e Nome | Aba espelho no F4 — colunas A e B |
| 📋 Copiar Seg+Link (H:I) | Seguidores e Link | Aba espelho no F4 — colunas H e I |

> ℹ️ Cloud Run é opcional. Sem ele, os campos A (Nome) e G (Seguidores) chegam vazios e precisam ser preenchidos à mão.

---

## Módulo: Extrator — Dicionário de Influencers

Lê o ADP e/ou RM e extrai links únicos de influenciadores para o Dicionário.

### Modos de entrada

| Modo | Fonte |
|---|---|
| 📋 RM | Upload do arquivo RM (`.xlsx`) ou link Google Sheets |
| 📊 ADP | Upload do arquivo ADP — extrai handles das colunas de influencer (inf/ugc) |
| 📋📊 RM + ADP | Ambos — mescla automática de links únicos |
| ✏ Manual | Cole links de perfil, um por linha |

---

## Módulo: Merge RM → ADP

Transfere linhas do arquivo RM para o ADP, processando automaticamente o status de cada linha.

### Como usar

1. Carregue o arquivo RM (fonte) na área esquerda.
2. Carregue o arquivo ADP (destino) na área direita.
3. Selecione as abas (ou clique em **Todas**) e defina o intervalo de linhas se necessário.
4. Clique em **▶ Processar** e revise o resultado.
5. Baixe o ADP com **⬇ Baixar ADP** e o RM atualizado com **⬇ Baixar RM**.

### Regras de processamento

| Status RM (col A) | O que acontece no ADP | Status RM após |
|---|---|---|
| `Solicitado para Stormx` | Nova linha inserida no ADP | Concluído Stormx |
| `Alterar` | Linha existente atualizada + Special Instructions = "Alterar" | Alterado |
| `Cancelar` | Special Instructions = "Cancelar" | Cancelado |
| *(qualquer outro)* | Linha ignorada | Sem alteração |

> ℹ️ O merge roda localmente no navegador — nenhum dado é enviado para servidores externos.

---

## Módulo: Mapeador RM → ADP

Permite configurar livremente quais colunas do RM devem ser copiadas para o ADP nas linhas com status "Alterar".

### Como usar

1. Suba o RM — as abas detectadas são listadas automaticamente.
2. Para cada aba, indique os pares de colunas RM → ADP (ex: `AT → BF`).
3. Suba o ADP.
4. Clique em **▶ Processar** e baixe o ADP atualizado.

---

## Módulo: Comparador de Estruturas

Compara token a token duas listas de strings (ex: ad names de fontes diferentes), posição por posição.

### Como usar

1. Selecione a origem A e origem B (ADP, AdServer, RM, Planilha, Plataforma, Livre).
2. Cole os valores nos painéis esquerdo e direito — um por linha, em ordem correspondente.
3. Escolha o separador e clique em **🔀 Comparar**.
4. Filtre por Idênticos, Divergentes ou Ausentes clicando nos cards de resumo.

---

## Módulo: Contador de Linhas — ADP

Lê as 6 abas do ADP e conta linhas válidas (coluna D preenchida), excluindo as linhas de exemplo fixas do topo.

| Aba | Linhas de exemplo (não contadas) | Dados a partir da linha |
|---|---|---|
| Google, Programmatic, Youtube, Flashtalking | 15 e 16 | 17 |
| Meta e Tiktok, Pinterest, Snapchat e Twitter | 15 a 19 | 20 |

---

## Módulo: Extrator de Fórmulas

Extrai e lista todas as fórmulas de um arquivo Excel (`.xlsx`/`.xlsm`), organizadas por aba e coluna. 100% local — nenhum dado é enviado.

### Como usar

1. Carregue o arquivo Excel.
2. Selecione as abas desejadas (use **"Só com fórmulas"** para filtrar rapidamente).
3. Clique em **Extrair**.
4. Exporte o resultado como PDF (guia), HTML navegável ou JSON estruturado.

---

## Perfis de acesso no F4

| Perfil | O que pode fazer |
|---|---|
| **Admin** | Acesso completo — configurações e dados de todos os usuários |
| **Dev** | Acesso completo + funções técnicas |
| **Gerente** | Visualização e uso de todas as ferramentas |
| **Operador** | Uso das ferramentas — sem configurações |

---

## Perguntas Frequentes

**O merge altera o arquivo original?**
Não. A ferramenta gera novos arquivos para download. Os originais não são alterados.

**Por que uma linha aparece como Erro no resultado do merge?**
A chave (ID) da linha do RM não foi encontrada no ADP. Verifique se o ID está correto e se a aba selecionada é a correta.

**Handles com traço (-) não aparecem. Por quê?**
Handles com traço são filtrados automaticamente pois indicam perfis inválidos ou inativos.

**Posso carregar o mesmo arquivo de novo?**
Sim. Clique em Limpar para resetar a ferramenta e carregue os arquivos novamente.

**O Extrator de Fórmulas envia meus dados para algum servidor?**
Não. O processamento é 100% local no navegador. Nenhum dado trafega para servidores externos.

---

*Manual do Usuário F4 v2.0 | NC Tool | Unilever BR x Grasp*
