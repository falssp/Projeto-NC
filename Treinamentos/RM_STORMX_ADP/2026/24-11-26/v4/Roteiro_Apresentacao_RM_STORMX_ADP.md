# Roteiro de Apresentação — RM_Stormx e ADP
**Treinamento Unilever / Operação Stormx | Novembro 2026**

---

## Como usar este roteiro

- Tempo estimado: **35–45 minutos** (incluindo perguntas)
- Slides numerados entre colchetes: `[S1]`, `[S2]`…
- Texto em *itálico* = sugestão de fala, adapte ao seu estilo
- **Negrito** = ponto crítico, não pule

---

## Abertura [S1 — Capa]

> *"Bom dia/tarde a todos. Hoje vamos fazer o treinamento de RM_Stormx e ADP — como preencher corretamente cada campo, onde buscar as informações e como evitar os erros mais comuns que a gente vê no dia a dia."*

> *"Esse treinamento é importante porque o que a gente faz aqui no preenchimento do RM impacta diretamente a qualidade do banco de dados da Unilever. Dados errados = relatório errado = decisão errada. Então a gente vai cobrir tudo com calma."*

---

## [S2 — Título interno]

> *"Antes de começar, se tiver alguma dúvida ao longo do treinamento, pode perguntar na hora. A gente prefere resolver no momento do que gerar dúvida depois."*

---

## [S3 — Agenda]

> *"Vamos ver sete tópicos hoje:"*

1. **Fluxo completo** — de onde vêm os dados e quem faz o quê
2. **RM × ADP** — a diferença entre as duas ferramentas
3. **Importação do plano** — como trazer o plano do Camphouse corretamente
4. **Abas e plataformas** — qual aba usar para cada canal
5. **Código de cores** — o que cada cor significa no RM
6. **Validação e erros** — como validar e os erros mais comuns
7. **SLAs e prazos** — quanto tempo temos para cada entrega

---

## 01 — Fluxo Completo [S4]

> *"O fluxo começa no Camphouse. É lá que ficam as informações do plano de mídia que a Unilever aprova. A gente não inventa nada — tudo parte do que está no Camphouse."*

> *"Do Camphouse, a mídia importa o plano para o RM_Stormx e preenche os campos. Depois, a Stormx pega esse RM e gerencia a taxonomia no ADP — cria os IDs, define as strings de nomenclatura. Aí a campanha vai para a plataforma, e a Stormx faz o QA."*

> *"Um ponto importante: **nenhuma campanha sobe para a plataforma sem taxonomia criada pela Stormx**. Se for urgente, o caminho é e-mail para a Stormx com autorização do cliente. Prazo máximo de 24 horas para regularizar."*

**Pausa para perguntas rápidas se necessário.**

---

## 02 — RM × ADP [S5]

> *"RM_Stormx e ADP são ferramentas diferentes com responsáveis diferentes."*

> *"O **RM_Stormx** é preenchido pela mídia. É o plano de mídia em formato de planilha — campanha, ad group, ad name, datas, orçamento, plataforma."*

> *"O **ADP** é gerenciado pela Stormx. É onde ficam a taxonomia, os Campaign Names aprovados pela Unilever e os IDs únicos. O ADP é **atualizado toda segunda-feira** e é a referência que vocês devem usar para preencher o RM."*

> *"Ou seja: sempre que tiverem dúvida sobre o Campaign Name ou o ID correto, o primeiro lugar a olhar é o ADP."*

---

## 03 — Importando o Plano de Mídia [S6]

> *"Agora um passo a passo prático de como importar o plano do Camphouse para o RM."*

**Passo 01 — Exportar do Camphouse:**
> *"Baixem o plano atualizado em Excel. Confiram que todos os campos obrigatórios estão preenchidos antes de continuar."*

**Passo 02 — Copiar para o RM:**
> *"Copiem as linhas do plano exportado. Vão até a aba correta no RM_Stormx e selecionem as células correspondentes."*

**Passo 03 — Colar como Valores:**
> *"Aqui está o ponto mais crítico: **Ctrl+Shift+V ou Alt+E+S+V** — Colar Especial como Valores. NUNCA colem com formatação."*

> *"Se colarem com formatação, vocês vão quebrar as fórmulas e os campos calculados do RM. Isso gera retrabalho para todo mundo. Então: sempre colar especial como valores."*

---

## 04 — Abas e Plataformas [S7]

> *"O RM tem uma aba para cada plataforma ou grupo de plataformas. Usar a aba errada é um dos erros mais comuns que a gente vê."*

| Aba | Plataformas |
|-----|-------------|
| 01 — Google Ads | Search, Display, PMax, Demand Gen |
| 02 — Programmatic / DV360 | Display & Video programático |
| 03 — YouTube | YouTube + Masthead CPH |
| 04 — Meta + TikTok | Meta e TikTok |
| 05 — Pinterest + Snap + X | Pinterest, Snapchat, Twitter/X |
| 06 — Flashtalking | Compra Direta via API |

> *"Antes de qualquer coisa, confiram em qual aba vocês estão. É básico mas acontece muito de preencher na aba errada."*

---

## 05 — Código de Cores [S8]

> *"O RM usa um código de cores para indicar como cada campo deve ser preenchido. É importante que todos conheçam esse código."*

- 🟣 **Roxo** — Dropdown, obrigatório. Clique e selecione uma das opções disponíveis.
- 🟡 **Amarelo** — Texto livre. Digite o valor conforme o plano de mídia.
- 🔵 **Azul** — Automático. Nunca editar manualmente — é calculado pelo sistema.
- ⬜ **Cinza** — Campo da Stormx. Mídia não toca nesse campo.

> *"Se virem um campo roxo em branco, parem e preencham. Campo roxo em branco = RM incompleto = SLA reinicia."*

---

## Coluna Linha G [S9]

> *"A Coluna Linha G é um campo crítico que merece atenção especial."*

> *"O Linha G identifica o tipo de linha no plano de mídia. Cada linha do plano tem um ID único, e esse ID garante a rastreabilidade de cada anúncio no banco de dados."*

> *"O erro mais comum: usar o mesmo Linha G para ad groups diferentes. Isso gera duplicidade no banco e impede a leitura correta dos dados."*

**Como preencher:**
1. Verificar no ADP o ID correto para cada linha
2. Cada linha do plano = um ID único
3. Nunca repetir o mesmo ID em ad groups diferentes
4. Se não encontrar, solicitar novo ID à Stormx
5. Validar antes de enviar o RM completo

---

## De Onde Vêm os Dropdowns [S10]

> *"Os campos roxos (dropdowns) têm opções que vêm de fontes específicas. É bom entender de onde vêm para saber onde buscar quando tiverem dúvida."*

- **Mandated Dimensions** — Dimensões obrigatórias definidas pela Unilever Global
- **Galileo** — Ferramenta de nomenclatura global. É a **parte global** da taxonomia, separada por `_`
- **Brand Pos Level** — Posicionamento de marca, definido pelo Global
- **Freetext** — Parte **local** da taxonomia, separada por `|`. Pode ser alterado com aprovação UL Brasil
- **Campaign by Brand Pos** — Atualizado toda sexta-feira pelo Global
- **Documentação UL** — Fonte de verdade para regras e exceções

> *"Resumindo: o Galileo é a parte global (separador `_`) e o Freetext é a parte local (separador `|`). O local pode ser ajustado com aprovação da UL Brasil."*

---

## 06 — Validando a String [S11]

> *"Antes de implementar qualquer campanha, a string de taxonomia precisa ser validada. Três passos:"*

**01 — Verificar campos obrigatórios:**
> *"Todos os campos roxos preenchidos. Nenhum vazio ou com valor inválido."*

**02 — Verificar caracteres especiais:**
> *"Sem acentos, apóstrofos, travessões. Só letras sem acento, números e hífen."*

**03 — Confirmar na NC Tool:**
> *"Colem a string gerada na NC Tool. Aguardem a confirmação de que não há erros **antes** de implementar na plataforma."*

> *"**Nunca implementem sem validar na NC Tool.** Erros de taxonomia sujam o banco e geram retrabalho para toda a cadeia."*

---

## Erros Recorrentes [S12]

> *"Esses são os erros que a gente vê com mais frequência. Vou falar um por um."*

1. **Ad Name Duplicado** — Mesmo Ad Name em mais de um Ad Group. Sempre solicitar novo ID à Stormx para cada linha.

2. **Cópia Sem Nova Taxonomia** — Duplicar Ad Groups sem pedir novo ID. Mesmo que a configuração seja idêntica, nova taxonomia é obrigatória.

3. **Caractere Especial** — Acento, apóstrofo, símbolo. Só letras sem acento, números e hífen.

4. **"Verificar Plano de Mídia"** — Deixar esse placeholder nos campos. Substituir por informações reais antes de implementar.

5. **Taxonomia de Plataforma Errada** — Colocar taxonomia de uma plataforma em outra. Cada plataforma tem sua estrutura.

> *"Se vocês ficarem atentos a esses cinco pontos, a grande maioria dos problemas já é resolvida."*

---

## Regras Importantes [S13]

> *"Algumas regras que precisam ficar gravadas:"*

1. **Proibido subir sem taxonomia** — Sem exceção. Se for urgente, e-mail para a Stormx.
2. **Nunca reduzir por conta própria** — Qualquer ajuste no plano = comunicar à Stormx antes.
3. **Campaign Name genérico é temporário** — "Always On Non Search" só enquanto o Global não aprovou o nome oficial.
4. **Campaign Local = Campaign Name global** — Idênticos. Sem adaptação.
5. **Genérica em feriado: corrigir em 24h** — Taxonomia genérica usada em feriado/fim de semana precisa ser corrigida em até 24 horas úteis.

---

## Responsabilidades [S14]

> *"Quem faz o quê:"*

- **Mídia** → preenche o RM, importa o plano, solicita taxonomia via Jira, implementa na plataforma
- **Stormx AdOps** → cria a taxonomia, gera os IDs, atualiza o ADP, revisa a string
- **Unilever Global** → aprova os Campaign Names, define as Mandated Dimensions, envia atualizações toda sexta

---

## BRD / INF / UGC [S15]

> *"Classificação de conteúdo — importante para quem trabalha com campanhas de influenciadores."*

- **BRD (Brand Say)** — Conteúdo patrocinado pela marca, sem influenciador. **Sem link de influenciador.**
- **INF** — Com influenciador. **Link obrigatório.**
- **UGC** — Conteúdo do influenciador com @handle. **Link obrigatório.** O Influencer Handle substitui o Influencer Name.

> *"INF e UGC sem link = taxonomia incompleta. O banco não consegue identificar o influenciador corretamente."*

---

## Datas e Alterações [S16]

> *"Três situações de prazo que costumam gerar dúvida:"*

1. **Taxonomia genérica → 24h** — Implementou com genérica (feriado, urgência)? Corrigir em 24 horas úteis.
2. **Campaign Name oficial** — Assim que chegar do Global, todas as taxonomias relacionadas atualizar.
3. **Twitter Amplify retroativo** — Campanhas sem Publisher correto precisam ser corrigidas retroativamente. Contatar a Stormx.

---

## 07 — SLAs: RM Completa [S17]

> *"Os prazos da Stormx para retorno do RM dependem do volume de linhas:"*

| Volume | Prazo |
|--------|-------|
| Até 10 linhas | 1 dia útil |
| 11 a 40 linhas | 2 dias úteis |
| 41 a 100 linhas | 3 dias úteis |
| 101 a 200 linhas | 4 dias úteis |
| 201 a 500 linhas | 5 dias úteis |
| Acima de 500 | A combinar com a Stormx |

> *"Todos os prazos são em dias úteis. Para RMs acima de 500 linhas, entrem em contato com a Stormx para combinar o prazo antes de enviar."*

---

## SLAs: Flashtalking [S18]

> *"Flashtalking tem SLA específico:"*

| Volume | Prazo |
|--------|-------|
| Até 10 linhas | 2 dias úteis |
| 11 a 50 linhas | 3 dias úteis |
| 51 a 150 linhas | 5 dias úteis |
| 151+ linhas | A combinar |

**Regras gerais:**
- SLAs em dias úteis, excluindo feriados
- **Envio do RM até as 12h** para SLA contar no mesmo dia
- RMs incompletos reiniciam o prazo
- Urgências por e-mail com aprovação do cliente

---

## Checklist Final [S19]

> *"Antes de enviar qualquer RM para a Stormx, passem por esse checklist:"*

**Preenchimento:**
- [ ] Plano importado corretamente do Camphouse
- [ ] Aba correta selecionada para a plataforma
- [ ] Todos os campos roxos preenchidos
- [ ] Nenhum caractere especial ou acento
- [ ] Ad Names únicos por Ad Group

**Validação e envio:**
- [ ] Campaign Name conforme o ADP
- [ ] Campaign Local = Campaign Name Global
- [ ] Links de influenciador informados (INF/UGC)
- [ ] String validada na NC Tool
- [ ] RM enviado com antecedência (respeitando o SLA)

> *"RM validada = taxonomia correta = banco limpo = relatório confiável."*

---

## Regras de Taxonomia [S20–S35]

> *"Agora vamos para as regras de taxonomia por plataforma. Vou passar pelas principais — para as demais, o material está disponível na apresentação."*

### Geral

**Taxonomia por Plataforma:**
> *"Cada plataforma tem sua própria estrutura. Não é possível usar a taxonomia de uma plataforma em outra, em nenhuma hipótese."*

**Ad Name Duplicado:**
> *"Cada Ad Group precisa de um Ad Name próprio, com ID exclusivo. Mesmo asset, Ad Group diferente → novo ID."*

**Cópia de Ad Group:**
> *"Duplicar na plataforma sem solicitar nova taxonomia é proibido. Sempre pedir nova taxonomia à Stormx."*

**Caracteres Especiais:**
> *"Sem acentos, apóstrofos, travessão. Para duração: '10s', não '10''. Use hífen, nunca travessão."*

**Taxonomia Genérica:**
> *"Aceita apenas em casos específicos (feriado sem informações, urgência sem criativo). Corrigir em 24h úteis."*

**Campaign Name:**
> *"Proibido Campaign Name genérico, exceto quando o Global ainda não aprovou. Assim que chegar o nome oficial, atualizar tudo."*

---

### Google

- **PMax** — Incluir Format Type Local no Campaign. Publisher: `google-pmax`. Quebra extra de freetext: `pmax`.
- **Search** — Publisher: `google-search`.
- **Demand Gen** — Google → `google-ads` | YouTube → `youtube`.

---

### Influenciadores

- Com Influencer Handle: Influencer Name cai; `@handle` vai para Influencer-Handle do Galileo.
- **Influencer Post Type:** `bsay` → só `na` | `bhamp` → `dark` ou `boosted` | `ihamp` → `dark` ou `boosted`.
- Usado em Social: Meta, TikTok, Pinterest e Twitter.

---

### Twitter

- **Amplify** — Preencher "amplify" na RM e no ADP para gerar automaticamente "twitter-amplify" no Ad Group Extra.

---

### TikTok

- **Branded Mission e Branded Buzz** — Não mais em Compra Direta. Solicitar na aba de TikTok.
- **TikTok Search** — Position: `TikTok-Search`.
- **TikTok Shop** — Só taxonomia de Campaign. Position: `TikTok-Shop-Skippable`.

---

### YouTube

- **Masthead CPH** — Não mais em Compra Direta. Incluir Buying Type: `cph`. Solicitar na aba de YouTube.

---

### Kwai

- **EyeMax** — Linhas de Reserva com Position EyeMax: Creative Name do Ad Group substituído por `eyemax`.

---

### Spotify

- **Feed-Display, Feed-Video, Carousel** — Usar Placement Global `in-Feed`.

---

### Flashtalking

- API só reconhece Campaign e Placement. Ad Group e Ad Name unificados em Placement Name. Campos que mudariam entre linhas: preencher como `na`.

---

## Recap Final [S36]

> *"Para fechar, os quatro pontos principais:"*

1. **Fluxo** — Camphouse → RM_Stormx → ADP → Stormx → QA. Cada etapa tem responsável.
2. **Regras** — Sem taxonomia, sem subida. Sem caractere especial. Campaign Local = Campaign Name Global.
3. **SLAs** — RM até 10 linhas: 1 dia. Flashtalking 51–150: 5 dias. Urgências por e-mail.
4. **Responsabilidades** — Mídia preenche e envia. Stormx cria e gerencia. Unilever aprova.

---

## Encerramento [S37]

> *"Ficou alguma dúvida? Pode perguntar agora ou entrar em contato com a Stormx via Jira a qualquer momento."*

> *"O material dessa apresentação vai ficar disponível para consulta. E lembrando: sempre que tiverem dúvida sobre Campaign Name ou ID, o ADP é a primeira referência — atualizado toda segunda-feira."*

> *"Obrigado a todos!"*

---

## Contatos e referências

- **Dúvidas de taxonomia:** Abrir chamado via Jira para a equipe Stormx AdOps
- **Campaign Local diferente do Global:** Enviar aprovação do cliente para `carolina.dobner@stormx.com.br`
- **Urgências:** E-mail para Stormx com autorização do cliente
- **ADP:** Atualizado toda segunda-feira — referência para Campaign Names e IDs
- **Documentação UL:** Fonte de verdade para regras e exceções

---

*Roteiro gerado a partir da apresentação RM_STORMX_ADP_Treinamento_Completo.pptx*
*Stormx @2026 // Digital Forward*
