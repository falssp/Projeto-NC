# Roteiro de Apresentação — RM StormX e ADP
**Treinamento Unilever BR | Novembro/2026**  
Versão: v4 · 37 slides (24 principais + 13 sub-slides de taxonomia)

---

## Como usar este roteiro

- Cada seção corresponde a um slide ou grupo de slides da apresentação.
- Os **sub-slides de taxonomia (22–35)** são acessados clicando no índice do Slide 21. Navegue por eles com as setas e clique em "← Voltar ao índice" para retornar.
- Tempo estimado total: **45–60 minutos** (incluindo perguntas).

---

## Slide 1 — Capa

> *(Aguardar a turma se acomodar. Iniciar quando todos estiverem atentos.)*

Bom dia/tarde a todos. Bem-vindos ao treinamento de **Operação Unilever — Novembro de 2026**.

Hoje vamos falar especificamente sobre o fluxo de **RM_Stormx e ADP** — como preencher cada campo corretamente, quais erros evitar e como garantir a qualidade do banco de dados.

---

## Slide 2 — Identificação do Treinamento

Este treinamento cobre o processo completo do **RM_Stormx** e do **ADP**, dentro do ecossistema:

**Unilever BR → Camphouse → RM_Stormx → Stormx**

O objetivo é simples: quem sabe preencher corretamente gera banco limpo, relatório confiável e menos retrabalho.

---

## Slide 3 — Agenda

Vamos ver **7 tópicos** hoje:

1. **Fluxo Completo** — como as etapas se conectam
2. **RM × ADP** — o que cada um faz e quem preenche o quê
3. **Importação do Plano** — passo a passo do Camphouse para o RM
4. **Abas e Plataformas** — qual aba usar para cada canal
5. **Código de Cores** — o que cada cor significa no RM
6. **Validação e Erros** — como checar e o que mais erra
7. **SLAs e Prazos** — quanto tempo a Stormx tem para cada demanda

Ao final, teremos um **checklist** e veremos as **regras específicas de taxonomia por plataforma**.

---

## Slide 4 — Fluxo Completo

O fluxo tem **5 etapas**, cada uma com um responsável claro:

| Etapa | Ferramenta | Responsável |
|---|---|---|
| 1 | **Camphouse** | Fonte das informações do plano de mídia |
| 2 | **RM_Stormx** | Mídia preenche e envia para Stormx |
| 3 | **ADP** | Stormx gerencia a taxonomia e IDs |
| 4 | **Stormx** | Implementação e QA das campanhas |
| 5 | **QA Final** | Validação da string e banco de dados |

> ⚡ **Ponto importante:** qualquer campanha urgente sem taxonomia criada deve ser comunicada à Stormx por e-mail **com autorização do cliente**. O prazo máximo para regularização é de **24 horas**.

---

## Slide 5 — RM_Stormx × ADP

Duas ferramentas, papéis diferentes:

**RM_Stormx** (a mídia preenche):
- Plano de mídia importado do Camphouse
- Campos de campanha, ad group e ad name
- Datas de início e término
- Orçamento e investimento por linha
- Plataforma e formato de compra

**ADP** (a Stormx gerencia):
- Taxonomia criada pela Stormx
- Campaign Names aprovados pela Unilever
- IDs únicos por ad group e ad name
- Atualizado toda segunda-feira
- Referência para preenchimento do RM

---

## Slide 6 — Importando o Plano de Mídia

Três passos, sem pular nenhum:

**Passo 1 — Exportar do Camphouse**  
Baixe o plano de mídia atualizado em formato Excel. Certifique-se de que todos os campos obrigatórios estão preenchidos.

**Passo 2 — Copiar para o RM**  
Copie as linhas do plano exportado. Selecione as células correspondentes na aba correta do RM_Stormx.

**Passo 3 — Colar como Valores**  
Use **Colar Especial > Valores** (`Ctrl+Shift+V` ou `Alt+E+S+V`). **Nunca cole com formatação.**

> ⚠️ **Atenção:** colar com formatação quebra fórmulas e campos calculados do RM_Stormx. É um dos erros mais comuns e gera retrabalho imediato.

---

## Slide 7 — Selecionando a Aba Correta

Cada plataforma tem sua própria aba no RM_Stormx:

| Aba | Plataformas |
|---|---|
| **Google Ads** | Search, Display, PMax e Demand Gen |
| **Programmatic / DV360** | Display & Video programáticas |
| **YouTube** | YouTube, incluindo Masthead CPH |
| **Meta + TikTok** | Campanhas de redes sociais |
| **Pinterest + Snap + X** | Pinterest, Snapchat e Twitter/X |
| **Flashtalking** | Compra Direta via API Flashtalking |

> Usar a aba errada é um dos erros mais comuns — confirme sempre antes de começar.

---

## Slide 8 — Código de Cores do RM

O RM usa **4 cores** para sinalizar como cada campo deve ser tratado:

| Cor | Tipo | O que fazer |
|---|---|---|
| **Roxo** | Dropdown, obrigatório | Selecionar uma das opções disponíveis. Não deixar vazio. |
| **Amarelo** | Texto livre | Digitar o valor correto conforme o plano de mídia. |
| **Azul** | Automático | Nunca editar manualmente — é calculado pelo sistema. |
| **Cinza** | Stormx | Campo gerenciado exclusivamente pela Stormx. Mídia não altera. |

---

## Slide 9 — Coluna Linha G

A **Linha G** é o campo mais crítico do RM.

**O que é:** identifica o tipo de linha no plano de mídia. Cada linha representa uma configuração única de campanha, ad group e ad name na plataforma.

**Como preencher:**
1. Verificar no ADP o ID correto para cada linha
2. Cada linha do plano = um ID único
3. Nunca repetir o mesmo ID em ad groups diferentes
4. Solicitar novo ID à Stormx se não encontrar
5. Validar antes de enviar o RM completo

> ❌ **Erro mais comum:** usar o mesmo Linha G para ad groups diferentes. Isso gera duplicidade no banco e impede a correta leitura dos dados.

> **Por que é crítico:** garante a rastreabilidade de cada anúncio no banco de dados.

---

## Slide 10 — De Onde Vêm os Dropdowns

Os dropdowns do RM têm origens específicas:

| Origem | O que é |
|---|---|
| **Mandated Dimensions** | Dimensões obrigatórias definidas pela Unilever Global para toda a taxonomia. |
| **Galileo** | Ferramenta global de nomenclatura. Define a parte global da taxonomia, separada por `_`. |
| **Brand Pos Level** | Nível de posicionamento da marca. Definido pelo Global, reflete a estratégia de marca. |
| **Freetext** | Parte local da taxonomia, separada por `\|`. Pode ser alterado sem aprovação do Global. |
| **Campaign by Brand Pos** | Campanhas agrupadas por posicionamento de marca. Atualizado toda sexta pelo Global. |
| **Documentação UL** | Documentação oficial da Unilever Brasil. Fonte de verdade para regras e exceções. |

> 💡 **Dica:** o **Galileo** é a parte Global (separada por `_`) e o **Freetext** é a parte Local (separada por `|`). O Local pode ser alterado com aprovação da UL Brasil.

---

## Slide 11 — Validando a String de Taxonomia

Antes de implementar qualquer campanha, fazer **3 verificações**:

**1 — Verificar Campos Obrigatórios**  
Confirme que todos os campos roxos (dropdown obrigatório) estão preenchidos. Nenhum campo pode estar vazio ou com valor inválido.

**2 — Verificar Caracteres Especiais**  
Revise todos os campos de texto livre. Remova acentos, apóstrofos, travessões e caracteres especiais. Use apenas letras sem acento, números e hífen.

**3 — Confirmar na NC Tool**  
Cole a string gerada na NC Tool para validação final. Aguarde a confirmação de que não há erros antes de implementar na plataforma.

> ⚠️ **Atenção:** nunca implemente uma campanha sem validar a string na NC Tool. Erros de taxonomia sujam o banco e geram retrabalho.

---

## Slide 12 — Erros Recorrentes

Os **5 erros mais comuns** que encontramos no dia a dia:

**1 — Ad Name Duplicado**  
Usar o mesmo Ad Name em mais de um Ad Group. Sempre solicitar um novo ID à Stormx para cada linha.

**2 — Cópia Sem Nova Taxonomia**  
Duplicar Ad Groups na plataforma sem solicitar novo ID. Sempre solicitar nova taxonomia à Stormx.

**3 — Caractere Especial**  
Incluir acentos, apóstrofos ou símbolos. Usar apenas letras sem acento, números e hífen.

**4 — "Verificar Plano de Mídia"**  
Deixar campos com esse placeholder. Substituir por informações reais antes de implementar.

**5 — Taxonomia de Plataforma Errada**  
Aplicar a taxonomia de uma plataforma em outra. Cada plataforma tem sua estrutura específica.

---

## Slide 13 — Regras Importantes

**5 regras que não têm exceção:**

1. **Proibido subir sem taxonomia** — nenhuma campanha pode ser implementada na plataforma sem taxonomia criada pela Stormx.

2. **Nunca reduzir por conta própria** — qualquer ajuste no plano de mídia deve ser comunicado à Stormx antes de ser implementado.

3. **Campaign Name genérico é temporário** — "Always On Non Search" só é aceito quando o Campaign Name oficial ainda não foi aprovado pelo Global.

4. **Campaign Local = Campaign Name global** — o Campaign Local deve sempre ser idêntico ao Campaign Name global enviado pela Unilever.

5. **Genérica em feriado: corrigir em 24h** — taxonomia genérica usada em feriados ou finais de semana deve ser corrigida em até 24 horas úteis.

---

## Slide 14 — Responsabilidades

Quem faz o quê:

**Mídia:**
- Preenche o RM_Stormx
- Importa o plano do Camphouse
- Solicita taxonomia via Jira
- Implementa na plataforma

**Stormx AdOps:**
- Cria a taxonomia
- Gera os IDs únicos
- Atualiza o ADP
- Revisa a string de taxonomia

**Unilever Global:**
- Aprova os Campaign Names
- Define as Mandated Dimensions
- Envia atualizações toda sexta-feira
- Fonte de verdade para nomenclatura

---

## Slide 15 — BRD / INF / UGC

Existem **3 classificações** de influenciador:

- **BRD** — Branded content. Não deve haver link de influenciador associado.
- **INF** — Influencer pago. Obrigatório informar o link do influenciador no RM.
- **UGC** — User Generated Content. Obrigatório informar o link do criador no RM.

> Se a campanha for INF ou UGC, o link é campo obrigatório. Se for BRD, o campo deve ficar vazio.

---

## Slide 16 — SLAs: RM Geral

Prazos padrão para o RM geral (em dias úteis):

| Volume de linhas | Prazo |
|---|---|
| Até 10 linhas | 1 dia útil |
| 11 a 40 linhas | 2 dias úteis |
| 41 a 100 linhas | 3 dias úteis |
| 101 a 200 linhas | 4 dias úteis |
| 201 a 500 linhas | 5 dias úteis |

> ⚠️ **Atenção:** SLAs contados em dias úteis. Para RMs acima de 500 linhas, o prazo deve ser combinado diretamente com a Stormx.

---

## Slide 17 — SLAs: RM Geral (continuação)

> *(Este slide complementa os SLAs — verificar se há conteúdo adicional na apresentação visual.)*

Reforçando: os prazos acima são para o fluxo padrão. Urgências devem ser comunicadas por e-mail com aprovação do cliente.

---

## Slide 18 — SLAs: Flashtalking

Flashtalking tem prazos específicos:

| Volume de linhas | Prazo |
|---|---|
| Até 10 linhas | 2 dias úteis |
| 11 a 50 linhas | 3 dias úteis |
| 51 a 150 linhas | 5 dias úteis |
| 151+ linhas | A combinar |

**Regras gerais dos SLAs:**
- SLAs em dias úteis, excluindo feriados
- Envio do RM até as 12h para SLA no mesmo dia
- RMs incompletos reiniciam o prazo
- Urgências comunicadas por e-mail com aprovação do cliente
- Prazos maiores negociados diretamente com a Stormx

---

## Slide 19 — Checklist Final

Antes de enviar o RM, conferir todos os itens:

**Preenchimento:**
- ✅ Plano importado corretamente do Camphouse
- ✅ Aba correta selecionada para a plataforma
- ✅ Todos os campos roxos preenchidos
- ✅ Nenhum caractere especial ou acento
- ✅ Ad Names únicos por Ad Group

**Validação e envio:**
- ✅ Campaign Name conforme o ADP
- ✅ Campaign Local = Campaign Name Global
- ✅ Links de influenciador informados (INF/UGC)
- ✅ String validada na NC Tool
- ✅ RM enviado para Stormx com antecedência

> **RM validada = taxonomia correta = banco limpo = relatório confiável**

---

## Slide 20 — Regras de Taxonomia (introdução)

Agora vamos para a parte de **referência por plataforma** — as regras específicas de como preencher, nomear ou adaptar a taxonomia em cenários específicos.

O próximo slide é um **índice clicável**. Você pode navegar diretamente para a plataforma que quiser ver.

---

## Slide 21 — Índice de Regras de Taxonomia

> *(Slide clicável — apresentar o índice e explicar a navegação antes de clicar.)*

Temos **9 categorias** com regras específicas:

| Categoria | Nº de regras |
|---|---|
| **Geral** | 3 regras (4 sub-slides) |
| **Google** | 2 regras |
| **Influenciadores** | 2 regras |
| **Twitter** | 1 regra |
| **TikTok** | 3 regras |
| **YouTube** | 1 regra |
| **Kwai** | 1 regra |
| **Spotify** | 1 regra |
| **Flashtalking** | 1 regra |

**Total: 20 regras vigentes** em **9 categorias**

> Seguir essas regras garante banco limpo e relatórios confiáveis.

---

## Sub-slides: Geral (Slides 22–25)

> *(Acessado pelo índice. Navegar com as setas. Clicar "← Voltar ao índice" para retornar.)*

### Slide 22 — Geral | Regra 1 de 4: Taxonomia por Plataforma + Ad Name Duplicado

**Taxonomia por Plataforma:**
- Cada plataforma tem sua própria estrutura de quebra de taxonomia — elas **não são intercambiáveis**.
- Não é permitido, em nenhuma hipótese, utilizar a taxonomia de uma plataforma em outra.
- Confirme sempre a estrutura específica da plataforma antes de implementar.
- ⚠️ Proibido subir campanha sem taxonomia criada pela Stormx.
- Exceção: campanha urgente → comunicar a Stormx por e-mail com autorização do cliente. Prazo de até 24h.

**Ad Name Duplicado entre Ad Groups:**
- Cada Ad Group deve ter seu próprio Ad Name, com um ID correspondente e exclusivo.
- Não é permitido utilizar o mesmo Ad Name em mais de um Ad Group, mesmo quando o asset é idêntico.

### Slide 23 — Geral | Regra 2 de 4: Cópia de Ad Group ou Ad Name

- Duplicar Ad Groups ou Ad Names diretamente na plataforma descaracteriza a taxonomia da Stormx.
- Mesmo quando a configuração é a mesma, é obrigatório solicitar uma nova taxonomia à Stormx.
- ⚠️ Nunca duplicar Ad Groups ou Ad Names — sempre solicitar nova taxonomia à Stormx.

### Slide 24 — Geral | Regra 3 de 4: Proibição de Caractere Especial

**Não usar:**
- Acentos (á, é, í, ó, ú)
- Apóstrofo (')
- Travessão

**Atenção:**
- Para duração, use `s`. Ex: `10s`, não `10'`
- Use apenas hífen (`-`), nunca travessão.

### Slide 25 — Geral | Regra 4 de 4: Taxonomia Genérica + Campaign Name e Campaign Local

**Taxonomia Genérica:**
- Ad Names sem taxonomia comprometem o banco. Taxonomia genérica aceita apenas em casos específicos.
- Obrigatório solicitar ajuste para versão correta em até 24h úteis.
- Quando aceita: implementação em feriado/final de semana sem informações completas; campanha urgente sem informações ou criativo disponível.

**Campaign Name e Campaign Local:**
- O Campaign Name é o nome global, definido pela Unilever. O Campaign Local deve ser **igual** ao Campaign Name global.
- ⚠️ Proibido Campaign Name genérico, exceto quando não aprovado pelo Global.
- Assim que o Global enviar o nome oficial, ajustar todas as taxonomias.
- Exceção: se o Campaign Local precisar ser diferente, enviar aprovação do cliente para carolina.dobner@Stormx.com.br.

---

## Sub-slides: Google (Slide 26)

### Slide 26 — Google | PMax / Search / Demand Gen

**PMax:**
- O PMax não possui Ad Group, impedindo identificação correta no banco.
- Incluir Format Type Local no Campaign. Preencher `google-pmax` no ADP. Publisher: `google-pmax`.
- PMax terá uma quebra a mais de freetext: o Format Type Local (`pmax`).

**Search:**
- O campo Publisher deve ser preenchido como `google-search`.

**Demand Gen:**
- Demand Gen pode veicular em Google e YouTube — o Publisher precisa refletir essa origem.
- Quando Plataforma = Google: Google → `google-ads` | YouTube → `youtube`.
- Verificar sempre o Publisher original antes de definir o valor final.

---

## Sub-slides: Influenciadores (Slide 27)

### Slide 27 — Influenciadores | Classificação e Post Type

**Classificação e Taxonomia por Handle:**
- Com Influencer Handle, a quebra Influencer Name cai; o `@` passa para Influencer-Handle do Galileo.
- Se BRD: não deve haver link de influenciador.
- Se houver influenciador: informar link e usar INF ou UGC.

**Influencer Post Type:**
- O Influencer Post Type aceita opções específicas por valor de Influencer:
  - `bsay`: só na
  - `bhamp`: dark ou boosted
  - `ihamp`: dark ou boosted
- Usado em Social: Meta, TikTok, Pinterest e Twitter.

---

## Sub-slides: Twitter (Slide 28)

### Slide 28 — Twitter | Amplify

- Campanhas Twitter Amplify sem Ad Name não são reconhecidas corretamente.
- Preenchimento obrigatório de `amplify` na RM e no ADP para gerar automaticamente `twitter-amplify` no Ad Group Extra.

---

## Sub-slides: TikTok (Slides 29–31)

### Slide 29 — TikTok | 1 de 3: Branded Mission e Branded Buzz

- Esses Position não são mais preenchidos em Compra Direta.
- Solicitar apenas taxonomia de TikTok, implementada na própria plataforma.
- ⚠️ Não é mais necessário solicitar taxonomia de Compra Direta — solicitar na aba de TikTok.

### Slide 30 — TikTok | 2 de 3: TikTok Search

- Inclusão de Position específico para TikTok Search.
- Usar o Position `TikTok-Search`.

### Slide 31 — TikTok | 3 de 3: TikTok Shop

- TikTok Shop ainda não permite extração via API; dados preenchidos manualmente.
- Só possui taxonomia de Campaign. Usar Campaign padrão de TikTok com Publisher, Format e Location.

**Campaign na Plataforma:**
```
CN-Code-Campaign-Name_Brand-Name_Market-Short-Name-(PCat)_Objective_CampaignLocal | Brandlift-YesorNo | Publisher | Format | Location | Pilar-da-Campanha | MidiaCampaignLocal-Extra
```

**Campaign planilha manual:**
```
CN-Code-Campaign-Name_Market-Short-Name-(PCat)_Brand-Name_Buy-Model_Objective_CampaignLocal|Brandlift-YesorNo|Pilar-da-Campanha|MidiaCampaignLocal-Extra
```

- ⚠️ Solicitar na aba de TikTok. Position: `TikTok-Shop-Skippable`.

---

## Sub-slides: YouTube (Slide 32)

### Slide 32 — YouTube | Masthead CPH

- YouTube Masthead CPH não é mais preenchido em Compra Direta.
- Solicitar apenas taxonomia de YouTube, implementada na plataforma.
- ⚠️ Inclusão do Buying Type: `cph`. Não é mais necessário solicitar Compra Direta. Solicitar na aba de YouTube.

---

## Sub-slides: Kwai (Slide 33)

### Slide 33 — Kwai | EyeMax

- Regra para Ad Group de Reserva com Position EyeMax.
- Nas linhas de Reserva com Position `EyeMax`, o Creative Name do Ad Group é substituído por `eyemax`.
- Obs: substituição válida apenas para Reserva com Position EyeMax.

---

## Sub-slides: Spotify (Slide 34)

### Slide 34 — Spotify | Positions

- Novos Positions para Spotify com mesmo Placement Global.
- `Feed-Display`, `Feed-Video` e `Carousel` devem ser usados com Placement Global `in-Feed`.

---

## Sub-slides: Flashtalking (Slide 35)

### Slide 35 — Flashtalking | Limitações de Taxonomia via API

- Compra direta via API da Flashtalking não segue estrutura padrão; só reconhece Campaign e Placement.
- Ad Group e Ad Name são unificados em Placement Name.
- Campaign tem limitações; alguns campos preenchidos como `na`.
- Os campos `na` substituem informações que mudariam entre linhas de uma mesma campanha.

---

## Slide 36 — Recap Final

> *(Voltar ao deck principal após os sub-slides. Este é o slide de fechamento do conteúdo.)*

Recapitulando os 4 pilares do treinamento:

**Fluxo Completo**  
Camphouse → RM_Stormx → ADP → Stormx → QA. Cada etapa tem um responsável definido.

**Regras de Preenchimento**  
Sem taxonomia, sem implementação. Caracteres especiais proibidos. Campaign Local = Campaign Name Global.

**SLAs e Prazos**  
RM até 10 linhas: 1 dia útil. Flashtalking 51 a 150 linhas: 5 dias úteis. Urgências por e-mail com aprovação.

**Responsabilidades**  
Mídia preenche e envia. Stormx cria taxonomia e gera IDs. Unilever Global aprova Campaign Names.

---

## Slide 37 — Encerramento

> *(Slide final de agradecimento.)*

Obrigado a todos pela participação!

Dúvidas sobre o RM_Stormx ou sobre casos específicos? Falar com a Stormx AdOps pelo Jira ou pelo e-mail de urgências.

**Lembrem:** RM validada = taxonomia correta = banco limpo = relatório confiável.

---

*Roteiro gerado para uso interno — Stormx AdOps × Unilever BR × Grasp | Nov/2026*
