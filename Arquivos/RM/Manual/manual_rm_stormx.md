# Manual do Usuário — RM StormX

> A versão e a data de atualização aparecem na versão web do manual (lidas do `latest.json`).

---

## 1. Legenda de Cores

Cada cor de célula indica quem preenche e como. Entender isso é o passo mais importante antes de começar.

| Cor | Nome | Quem preenche | Instrução |
|-----|------|---------------|-----------|
| 🔵 Azul Escuro (`#1A4775`) | Agência | Usuário | Status, Solicitado por, Datas — **obrigatório** |
| 🟢 Verde (`#93C47D`) | Plano Camphouse | Automático | Puxado via número da linha (col. H) |
| 🔷 Azul Claro (`#CFE2F3`) | Auto Camphouse | Automático | Preenchido automaticamente — **não editar** |
| 🟣 Roxo (`#B482DA`) | Dropdown obrigatório | Usuário | Selecionar via lista suspensa — não digitar |
| 🟡 Amarelo (`#FFE599`) | Preenchimento manual | Usuário | Inserir manualmente — **sem caracteres especiais** |
| 🟪 Lilás (`#D9D2E9`) | StormX | Sistema | Gerado pela StormX — **não editar** |
| 🟩 Verde Claro (`#DAF2D0`) | Condicional | Usuário | Apenas quando aplicável (ex: campos Keyword no Google Search) |

---

## 2. Fluxo de Preenchimento

Siga sempre esta ordem. Pular etapas quebra os vínculos automáticos entre as abas.

### Etapa 1 — Exportar o plano no Camphouse
No Camphouse, use a opção **Exportar StormX**. O sistema gera um arquivo Excel com todas as linhas do plano.

### Etapa 2 — Colar na aba Plano - Camphouse
Copie todos os dados do arquivo exportado e cole **a partir da célula C3** usando **Colar Especial → Valores**.

> ⚠ Nunca use Colar normal — isso copia formatação e pode quebrar as fórmulas.

### Etapa 3 — Selecionar a aba do veículo
Abra a aba correspondente à plataforma da campanha: **Google, Programmatic, YouTube, Meta e TikTok, Pinterest/Snapchat/X** ou **Flashtalking**.

### Etapa 4 — Informar o número da linha (col. H)
Na coluna **H (Linha plano)**, insira o número da linha correspondente no Plano - Camphouse. Isso aciona o preenchimento automático dos campos verdes e azuis.

### Etapa 5 — Preencher os dropdowns roxos
Selecione as opções via lista suspensa. Não digite manualmente — use apenas as opções disponíveis.

### Etapa 6 — Preencher os campos manuais amarelos
Insira os dados nos campos amarelos: link e nome do asset, format size, pilar da campanha, campos livres de nomenclatura e URL do anúncio.

> ⚠ Não use caracteres especiais: acentos, ç, / \ & ( ) ! ? @ # $ % *

### Etapa 7 — Informar os dados administrativos (cabeçalho azul escuro)
Preencha: **Status**, **Solicitado por**, **ID Jira** e **Data de Solicitação**. Status, Solicitado por e Data são obrigatórios.

### Etapa 8 — Aguardar o retorno da StormX
Os campos lilás (IDs, contadores, nomenclaturas finais, URL parametrizada e QA) são preenchidos exclusivamente pela StormX.

---

**Novas linhas no Camphouse?** Exporte o plano novamente. Copie _apenas as linhas novas_ e cole abaixo da última linha preenchida na aba Plano - Camphouse, usando Colar Especial → Valores.

---

## 3. Abas Visíveis

### CAPA
Página de identificação do arquivo.

| Campo | Célula | Instrução |
|-------|--------|-----------|
| Marca | E10 | Nome da marca/produto da campanha |
| Campanha Global | E11 | Nome da campanha conforme o naming global |
| CN Code | E12 | Código de identificação interna da campanha |

---

### Guia de Uso
Aba de referência rápida embutida na planilha. Contém o fluxo resumido de etapas. Não editar.

---

### Estrutura das Abas
Aba de documentação que descreve a finalidade de cada aba. Não editar.

---

### Plano - Camphouse
Recebe os dados exportados do Camphouse. Funciona como fonte de dados central.

**Regras críticas:**
- Colar sempre a partir de **C3**
- Usar **Colar Especial → Valores** (nunca colar com formatação)
- Não alterar a estrutura de colunas desta aba

---

### Colunas comuns a todas as abas de veículos

| Campo | Cor | Instrução |
|-------|-----|-----------|
| STATUS, Solicitado por | 🔵 Azul Escuro | Obrigatórios |
| ID Jira (col. C) | 🔵 Azul Escuro | Código do ticket Jira da solicitação |
| Data da Solicitação / Data de Entrega | 🔵 Azul Escuro | Data de envio pela agência e prazo da StormX |
| Linha plano (col. H) | 🟢 Verde | Número da linha no Plano - Camphouse — aciona a automação |
| Market L5 PCat / Campanha Local | 🟢 Verde | Puxados do plano |
| Plataforma de Compra, Objective, Audience Party, Gênero, Idades, Página Destino, Retailer, Location, Brandlift | 🔷 Azul Claro | Automáticos — não editar |
| Audience Name, Objetivo de Otimização, Position, Audience Type | 🟣 Roxo | Dropdown |
| Link do Asset, Nome do Asset | 🟡 Amarelo | URL sem espaços; nome sem caracteres especiais |
| Format Size | 🟡 Amarelo | Duração do vídeo em segundos ou `novideo` para peças sem vídeo |
| Pilar da Campanha, campos livres, URL do anúncio, ID de terceiros | 🟡 Amarelo | Composição da nomenclatura e destino |
| ID Flashtalking / Stormx, Tracking Impression, Tracking Click, nomenclaturas finais, URL Parametrizada, QA | 🟪 Lilás | Gerados pela StormX — não editar |

### Google
Search, Display, Video e demais campanhas Google Ads.
Exclusivos: **Publisher**, **Buy Type**, **Format Type (GL)** (🟣 dropdown); **Keyword Type** e **Keyword Match** (apenas Search). StormX gera Campaign Name, Ad Set/Placement Name, Ad name e Campaign - Reduzido (deals do YouTube).

### Programmatic
DSPs e mídia programática (DV360, Amazon DSP, Meli Ads etc.).
Exclusivos: **Buy Model**, **Format Type (GL)**, **Amazon Product**, **Buying Type**, **Format Group**, **Tipo de Tag** (🟣 dropdown); **Tag ou Contador?** (🔷 automático); **IO - Campo Livre** e **Line Item - Campo Livre** (🟡). StormX gera Campaign, Insertion Order, Line Item, Creative/Ad e os reduzidos de Amazon e Meli Ads.

### YouTube
Estrutura similar ao Google, sem campos de Keyword. StormX gera Campaign, Insertion Order, Line Item, Ad Group, Creative/Ad, IO Reduzido (deals do YouTube) e as colunas de compra direta de Masthead CPH.

### Meta e TikTok
Exclusivos (🟣 dropdown): **Collaborative Account Type**, **Collaborative Ads**, **Add-on (TikTok)**, **Format Type - TiktokShop**, **Influencer-Post-Type**, **Creative-Exchange**, **Influ Brand**. StormX gera Campaign Name, Ad Set/Placement Name, Ad Name, as colunas de Branded Mission e Buzz (compra direta) e Campaign Tiktokshop.

### Pinterest, Snapchat e X
Similar ao Meta e TikTok. Exclusivos: **Publisher** e **Tipo de Tag** (🟣 dropdown), **Tag ou Contador?** (🔷 automático). Faturamento, Impressão e Custo Unitário vêm do plano. StormX gera também as versões Pinterest - Compra Direta.

### Flashtalking
Ad server. Exclusivos: **Format Type** e **Tipo de Tag** (🟣 dropdown), **Tag ou Contador?** (🔷 automático), **Título Globo** (🟪 StormX). StormX gera também Campaign Reduzido - Meli Ads e Kwai e Ad Name Reduzido - Kwai.

---

## 4. O que Fazer / Não Fazer

### ✅ Fazer
- Usar sempre **Colar Especial → Valores** ao colar dados do Camphouse
- Colar na célula **C3** da aba Plano - Camphouse
- Informar a **Linha do Plano (col. H)** antes de qualquer outro campo nos veículos
- Usar **somente as opções de dropdown** nos campos roxos
- Preencher **Status, Solicitado por, ID Jira e Data** em toda solicitação
- Para novas linhas do Camphouse: colar **abaixo da última linha** existente

### ❌ Não Fazer
- **Não editar** células de cor azul claro ou lilás
- **Não usar caracteres especiais** nos campos amarelos: `/ \ & ( ) ! ? @ # $ % * ç` e acentos
- **Não colar com formatação** — sempre usar Colar Especial → Valores
- **Não apagar linhas** preenchidas sem alinhamento com a StormX
- **Não reorganizar** colunas nem alterar a ordem das abas
- **Não usar a mesma linha** do plano em abas de veículos diferentes

---

## 5. Abas Ocultas — Referência

Não devem ser editadas. São a infraestrutura da planilha.

| Aba | Função |
|-----|--------|
| `Dados` | Base central com listas de valores válidos para todos os dropdowns e preenchimentos automáticos |
| `Taxonomy_FT_CampaignLocal` | Regras de composição de nomenclaturas (taxonomia) — define como Campaign, IO, Line Item e Ad Name são gerados automaticamente pela StormX |
| `Plataforma x Format Group x For…` | Plataforma, Format Group, Format Type abreviado e tipo de Format Size |
| `Plataforma x Format Type GL` | Plataforma e Format Type (GL) com abreviação e tipo de Format Size |
| `Publisher x Buy Model` | Buy Model de cada Publisher |
| `Influencer Post Type x Influenc…` | Regra entre Influencer-Post-Type e tipo de handle |
| `Market Name x Brand Name` | Division, Brand Name e Market Name (PCAT) |
| `Position x Placement` | Veículo, Position, Placement Local/Global, skip do vídeo e Format Type |

> Se um dropdown aparecer vazio ou uma fórmula retornar erro, verifique se as abas ocultas estão presentes. Reabrir uma cópia limpa do arquivo resolve na maioria dos casos.
