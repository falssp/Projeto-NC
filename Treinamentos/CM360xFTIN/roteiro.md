# Roteiro — CM360 × Flashtalking/Innovid

**Apresentação:** CM360 × Flashtalking/Innovid  
**Audiência:** Cliente / Diretoria  
**Data base:** Dez/2026  
**Responsável:** Felipe Lima (StormX Data & Tech)

---

## Slide 01 — Capa

> Obrigado pelo tempo. O que vamos falar hoje não é sobre tecnologia — é sobre controle. Controle dos seus dados, dos seus números e da sua operação. O CM360 é o ponto de partida disso.

---

## Slide 02 — Agenda

> Em seis blocos: o contexto do mercado, o que é o CM360, a comparação com Flashtalking e Innovid, o ecossistema GMP, os perfis de operação e como a StormX implementa. Vai ficar claro por que essa decisão importa e o que muda quando ela é feita certo.

---

## Slide 03 — StormX Data & Tech

> Antes de entrar no conteúdo, contexto rápido: somos especialistas GMP no Brasil. Mais de 15 anos de AdOps acumulados na equipe, foco 100% no stack do Google — CM360, DV360, SA360 e GA4 — e comprometimento com go-live em 30 dias. Não somos uma agência de mídia; somos o parceiro técnico que faz a operação funcionar certo.

---

## Slide 04 — Seção 01: Contexto de mercado

> Vamos começar pela pergunta que a maioria dos anunciantes não faz — até que custa caro não ter feito antes.

---

## Slide 05 — A pergunta que ninguém faz

> Três problemas que se repetem em toda operação sem ad server próprio. Primeiro: relatórios que não conversam — Display, Search e Social cada um com seu número, sem cruzamento. Segundo: pagando pela mesma conversão três vezes — cada plataforma reivindica o crédito, você paga o custo de três e conta um resultado. Terceiro: dados que não são seus — sem ad server próprio, o histórico fica na plataforma. Troca de agência e o histórico vai junto. Esses três problemas têm uma causa comum, e uma solução.

---

## Slide 06 — O mesmo cliente, contado três vezes

> Exemplo concreto. Display reivindica 300 conversões. Search reivindica 280. Social reivindica 150. Somando, parece 730 conversões a um CPA de R$85. Com CM360 e deduplicação, o número real é 310 conversões únicas — CPA de R$161. A diferença não é pequena: é mais que o dobro. Decisão de budget tomada com o número errado é dinheiro desperdiçado em escala.

---

## Slide 07 — O que é o CM360

> O CM360 registra impressões e cliques de cada canal, deduplica conversões via Floodlight — uma tag própria que captura conversões independente da plataforma — e entrega um relatório unificado com Display, Search e Social em um único painel. E o ponto mais importante: a conta é do anunciante. Troca de agência não perde histórico.

---

## Slide 08 — Seção 02: CM360 vs Flashtalking / Innovid

> Agora a comparação direta. Quando usar cada um — e o que você perde sem CM360.

---

## Slide 09 — Flashtalking e Innovid

> Flashtalking e Innovid são ferramentas com casos de uso reais — com presença em CTV e DOOH. Mas esse território deixou de ser exclusivo deles: no GMP, o DV360 compra CTV e DOOH e o CM360 serve e mede de forma nativa (fontes: ajuda do DV360 sobre DOOH e CTV e blog do Google Marketing Platform, 2022 e 2025). Mas têm três limitações críticas para o mercado brasileiro. Um: X — o Twitter — confirmou à agência que a única tag de impressão de terceiros aceita é a do CM360. FT e Innovid são rejeitados. Dois: no Pinterest, a ajuda oficial lista o CM360 (e também a Flashtalking) como parceiro de contagem de impressão, sem citar exceção para o formato Carrossel; esse ponto fica a validar com o Pinterest (fonte: Pinterest Business, Add third-party and dynamic tracking to your ads). Três: sem Floodlight nativo, DV360 e SA360 perdem os sinais de bidding mais ricos — remarketing e otimização ficam cegos. Contexto: a Mediaocean comprou a Flashtalking (anúncio de 13/07/2021) e a Innovid (conclusão em 13/02/2025), e hoje as duas operam sob a mesma empresa. Fontes: comunicados da Mediaocean em mediaocean.com/flashtalking-acquisition e no comunicado de conclusão da compra da Innovid (SEC, Exhibit 99.1).

---

## Slide 10 — Caso real: Kwai × FT/Innovid

> Caso real, dados reais. Campanha ativa no Kwai com contadores Innovid e Flashtalking. A FT registrou 17,3 milhões de ad requests. O Kwai registrou 14,5 milhões de impressões — uma discrepância de 19,3%. Por quê? A FT conta no momento do ad request, no servidor. O Kwai só conta após renderização no app. Em scroll rápido, parte dos ads nunca chega a aparecer na tela — mas a FT já contabilizou. O CM360 não elimina essa diferença de contagem: o que ele muda é que impressão e conversão (Floodlight) ficam na mesma conta, com os mesmos dados no DV360 e SA360, e a diferença passa a ser medida numa única fonte, sem dupla contagem entre ad servers. Fonte dos números do caso: comunicação da plataforma.

---

## Slide 11 — X (Twitter): único ad server aceito

> Isso não é opinião técnica — é uma confirmação direta da plataforma X para a equipe da agência em uma campanha de um cliente. A resposta foi explícita: a única tag de impressão de terceiros aceita e integrada é a do Google Campaign Manager 360. FT e Innovid são rejeitados. Para qualquer campanha em X que precise de mensuração independente — deduplicação, Brand Safety ou relatório unificado — CM360 não é opcional.

---

## Slide 12 — Comparativo de capacidades

> Tabela direta. X: CM360 sim, FT não, Innovid não. Pinterest: CM360 sim, FT sim (listada pelo Pinterest), Innovid a validar. DV360/SA360: CM360 nativo, FT e Innovid limitados. Floodlight: apenas CM360. Remarketing e bidding signals: apenas CM360. Conta do anunciante: apenas CM360.

---

## Slide 13 — A regra prática para o mercado BR

> Regra simples: se a operação roda X, ou depende de DV360 e SA360 — CM360 é insubstituível. Não é uma preferência técnica, é uma limitação das plataformas e do ecossistema.

---

## Slide 14 — Seção 03: O ecossistema GMP

> Agora o quadro completo — como CM360, DV360, SA360 e GA4 se conectam.

---

## Slide 15 — DV360: Display & Video 360

> Com CM360, o DV360 acessa inventário premium — YouTube, Gmail, Display — com audiências de remarketing Floodlight e bidding otimizado por conversão real. Sem CM360, essas audiências e sinais não existem.

---

## Slide 16 — SA360: Search Ads 360

> SA360 gerencia Google Ads e Microsoft Ads em um único workflow. Com Floodlight, o bidding usa CPA real — não conversões duplicadas de cada canal. Relatório cruzado com Display via CM360, atribuição data-driven com sinal limpo.

---

## Slide 17 — Floodlight: o elo central do GMP

> Floodlight é a peça central. Registra e deduplica todas as conversões — é a fonte de verdade. Alimenta DV360 com audiências e sinais de bid. Alimenta SA360 para bid e atribuição em Search. E fecha o loop no GA4 — audiências, conversões e comportamento de site em um único sinal para todo o GMP. Sem Floodlight, DV360 e SA360 otimizam com conversões duplicadas. Com Floodlight, o algoritmo recebe sinal limpo e a performance real sobe.

---

## Slide 18 — Seção 04: Stacks e perfis de operação

> Qual combinação faz sentido para cada anunciante.

---

## Slide 19 — Três níveis de stack GMP

> Três níveis. Nível 1 — CM360 solo: tracking unificado, Floodlight e relatórios cross-canal. Ponto de partida para qualquer anunciante. Nível 2 — CM360 + DV360: soma inventário premium e bidding inteligente. É o mais adotado no mercado BR. Nível 3 — Stack completa com SA360: controle total de Display, Video e Search em um único ecossistema.

---

## Slide 20 — Modelo de conta: a decisão mais importante

> Antes do stack, essa decisão. Conta no CNPJ do anunciante: dados históricos ficam com você, troca de agência sem perda, auditoria independente. Conta no CNPJ da agência: dados ficam com a agência, troca de agência é histórico zerado, sem acesso direto do anunciante. Essa decisão parece burocrática — mas é o que define se os dados da operação são um ativo do anunciante ou um refém da relação comercial com a agência.

---

## Slide 21 — Perfis de operação: quem usa CM360 e por quê

> Três perfis mais comuns. Anunciante com múltiplas agências: CM360 centraliza tracking e elimina sobreposição de dados. Agência buscando diferenciação: oferecer CM360 como serviço posiciona como parceiro estratégico, não só executor. Operação migrando in-house: CM360 garante portabilidade — histórico, audiências e relatórios ficam com o anunciante.

---

## Slide 22 — Posicionamento StormX no GMP

> Especialização GMP — foco total no ecossistema Google. Dados como ativo do anunciante, não da ferramenta. Setup correto desde o início — Floodlight, hierarquia de conta, integrações. Auditoria de contas existentes e migração sem perda de histórico. Operação com visão de negócio e capacitação de equipes internas.

---

## Slide 23 — Por que ter equipe interna de AdOps capacitada

> Essa pergunta aparece sempre: "não precisamos ter um time de AdOps — a agência faz isso." A resposta é: depende do que você quer controlar. O ecossistema GMP — CM360, DV360, SA360 — tem uma curva de aprendizado real. Um profissional terceirizado começa do zero toda vez que troca de cliente. Equipe interna acumula contexto — sabe por que o naming foi definido assim, sabe qual Floodlight mede o quê, sabe interpretar um relatório de Ad Verification sem ligar para o fornecedor. Falando especificamente de Ad Verification: viewability, brand safety e IVT precisam de quem entende a campanha. Um número de viewability sozinho não significa nada sem o contexto do inventário. E naming convention — a taxonomia de nomenclatura — é a base de qualquer relatório confiável. Um campo errado contamina todas as análises. Essa é uma decisão com impacto duradouro, e quem toma essa decisão precisa estar dentro de casa. Resultado: controle total do ciclo, da tag ao relatório, com rastreabilidade, histórico e capacidade de resposta que nenhum modelo terceirizado garante na mesma velocidade.

---

## Slide 24 — Por que a operação é humana, não automatizada por IA

> A outra pergunta frequente: "por que não usar IA para configurar as campanhas?" A resposta começa antes do CM360. O plano de mídia chega do cliente — em formato proprietário, sem estrutura padronizada. Cada entrega tem campos diferentes, nomes distintos, lógica própria. IA não consegue mapear isso sem contexto humano. A segunda razão é a plataforma Camphouse — onde vivem o briefing e a aprovação de materiais. Não existe API pública. Acesso é exclusivamente via interface web. A extração de dados é manual, feita pelo operador a cada ciclo. Não tem como automatizar o que não tem integração. E a terceira razão é a consequência de erro: um campo incorreto no naming contamina o relatório inteiro. Um Floodlight mal configurado invalida toda a mensuração de conversão. IA não assume responsabilidade — o operador humano sim, e é quem corrige antes de ir ao ar. IA entra como apoio — revisão de padrões, detecção de inconsistências — mas a decisão final, a interpretação do plano e a configuração das tags são sempre de responsabilidade do operador capacitado.

---

## Slide 25 — Vantagem operacional: CM360 como ad server primário

> Hoje, com o FT/IN como ad server, cada placement é criado três vezes: no FT/IN, no CM360 para mensuração e no ADP para nomenclatura. Com o CM360 como primário, o operador cadastra advertiser e campanha uma única vez; o bulk sheet gera todos os placements, o Ad Verification é ativado na campanha inteira e as tags saem em massa. Passe pela tabela linha a linha: criação de placements, Ad Verification nativo, tags para o veículo e inventários restritivos, como o Amazon DSP, onde a tag nativa do CM360 é aceita sem workaround. Feche com o resultado prático: menos horas de trafficking, menos risco de inconsistência entre sistemas e menos sincronização manual entre verificação, ad serving e nomenclatura.

---

## Slide 26 — Caso real: Amazon DSP, quando o ad server terceiro atrasa a entrada no ar

> Um caso real, sem identificar origem. Um vídeo de 30 segundos entregue por tag VAST do FT/IN, com o Ad Verification envelopado, foi reprovado pela Amazon DSP, que apontou os domínios do verificador como não aprovados. No segundo dia, o contorno manual: remover o envelopamento, enviar o contador do verificador separado, criar uma nova linha de contador no ADP e refazer a tag com as macros ajustadas. No terceiro dia, a causa apareceu, e era uma exceção de estrutura: a homologação da Amazon exigiu um código customizado, e a tag criada no publisher padrão da agência não atende a ele. Recriada no publisher da própria Amazon, envelopada no domínio aprovado e sem contador separado, a tag passou. Enquanto isso, o ad server confirmava a homologação com a Amazon e o verificador confirmava a macro S2S correta: cada time provou o seu lado. [Momento leve, se a sala estiver receptiva: "virou batata quente — cada um confirma que o seu lado está certo e passa a bola pro outro, até alguém ter a paciência de isolar o problema." Sorria, deixe a sala rir e volte para o ponto.] E o efeito chega nos dados: as linhas da Amazon passam a vir pela API com outra identificação, o que pode afetar o recebimento e o processamento pelo time de analytics. O display foi liberado na sequência, com o verificador confirmando a macro S2S nos dois formatos. A leitura: três dias, quatro times e uma exceção de estrutura para liberar uma única tag de vídeo. Cada camada entre a campanha e a DSP é mais um domínio para homologar. Com o CM360 como primário, essa cadeia fica mais curta.

---

## Slide 27 — Recomendação: migrar para o CM360 como ad server primário

> Aqui está a recomendação. Migrar para o CM360 como ad server primário por plataforma, a começar pelas que o FT/IN não atende bem. O FT/IN segue onde já entrega, sem ruptura de contrato: é coexistência, não substituição total. Cinco razões: um sistema a menos e menos pontos de falha; mensuração única, sem discrepância entre FT/IN e CM360 a cada fechamento; dado na conta da própria operação, pronto para BigQuery e Looker Studio; independência do contrato, do SLA e do roadmap do FT/IN; e uma transição em fases. Sobre a transição: proponha uma campanha piloto, operação em paralelo para validar os números e só então a migração do restante do portfólio, com a equipe interna já capacitada conduzindo cada etapa. Termine pedindo a decisão: consolidar tudo no CM360.

---

## Slide 28 — Seção 05: Objeções executivas

> As dúvidas mais comuns — com resposta direta.

---

## Slide 29 — As objeções mais difíceis

> Duas objeções que sempre aparecem. Primeira: "FT/IN já está pago no pacote, CM360 é mais caro." O CPM isolado não conta a história completa. Com DV360 e Google Ads — que provavelmente já operam — CM360 vem no bundle GMP, diluindo o custo marginal. Some o custo de reconciliação manual de dados entre plataformas e o risco de dupla contagem de conversões: o custo total real costuma favorecer o CM360. Segunda: "Temos contrato global com FT/Innovid." Honestidade é o melhor caminho — a decisão final pode não estar na mesa local. O que fazer: documentar o caso técnico e financeiro, usar o caso como exemplo concreto e posicionar para o próximo ciclo de revisão de contratos. Uma vitória local bem documentada vira argumento global.

---

## Slide 30 — Convencer quem decide sem entender ad server

> O decisor tem visão de negócio, não de tecnologia. Dois princípios para essa conversa. Primeiro: evite falar de tags, impressões ou CPM. Fale em: "hoje dependemos do número que o fornecedor nos dá — sem forma de auditar." Depois mostre o caso real: discrepância expressiva, R$ pagos por ads que nunca apareceram na tela. Risco financeiro é uma linguagem que qualquer diretor entende. Segundo: prepare um one-pager para ele usar internamente — (1) "Problema: pagamos por impressões que não são entregues" com o número do caso real; (2) "Solução: fonte única de dados independente do fornecedor." Ele não precisa saber o que é CM360 — precisa conseguir explicar o problema.

---

## Slide 31 — Seção 06: Como a StormX implementa

> Do diagnóstico ao go-live em 30 dias.

---

## Slide 32 — Timeline de implementação

> Semanas 1 e 2: auditoria — diagnóstico de contas existentes, levantamento de Floodlights, mapeamento de integrações. Semana 3: implementação das tags CM360 em produção, validação com parceiro de verificação. Semana 4: treinamento da equipe interna, configuração de relatórios e dashboards. Go-live: primeira campanha rodando com CM360, suporte StormX nas primeiras semanas. Pré-requisitos: acesso ao Google Marketing Platform, contrato de licença CM360 e equipe técnica do anunciante ou agência parceira.

---

## Slide 33 — Próximos passos

> A pergunta que fica: qual é o custo de continuar sem CM360? Já vimos — dupla contagem, dados que ficam com a agência, X sem mensuração. O primeiro passo é uma auditoria do setup atual. Sem compromisso — mas com clareza de onde estão os riscos e o que muda com a migração. stormx.com.br.
