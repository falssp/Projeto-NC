# Roteiro do apresentador — Dashboards para AdOps 2026

40 slides · tempo de fala estimado: 138 min (~2h18) + mini-projeto prático e perguntas.

Dica: para sessão de 90 min, pule os slides 13, 18, 20, 25, 28, 31, 32 e 37 (deixe como material de consulta).

## Abertura e base

### 1. Capa (1 min)

Boa tarde! Hoje vamos falar de quatro ferramentas que transformam dado de mídia em decisão: Data Studio, Google Sheets, Power BI e Tableau. A ideia não é decorar botão: é sair daqui sabendo escolher a ferramenta certa para cada situação e com um plano para aplicar. Um aviso rápido: o Looker Studio mudou de nome em abril de 2026 e agora é Data Studio. É o mesmo produto.

> Dica: Se alguém da turma ainda chama de Looker Studio, tudo bem: o endereço antigo redireciona.

### 2. O problema (4 min)

Antes da ferramenta, o problema. O gargalo quase nunca é falta de dado: é o loop manual. Exporta, cola no Excel, formata, manda por e-mail, o cliente pede atualização e tudo recomeça. Se cada relatório custa umas 2 horas e você tem de 3 a 5 campanhas, são de 6 a 10 horas por semana só formatando. Do outro lado, o dashboard atualiza sozinho, o cliente vê o mesmo número que você e o que você recupera é tempo de otimizar.

> Dica: Os números do slide são estimativas. Peça para a turma dizer quantas horas gasta por semana e use o número deles.

### 3. Agenda (2 min)

Vamos em quatro módulos: Data Studio, Sheets, Power BI e Tableau. Antes deles, uma base de KPIs e de design de dashboard. Depois, o que atravessa todas as ferramentas: BigQuery, qualidade, como apresentar ao cliente e um plano de 30-60-90 dias.

> Dica: Mostre a faixa azul de baixo: é o mapa do que vem fora dos módulos.

### 4. Mapa das ferramentas (5 min)

Esta é a visão geral. Data Studio e Sheets são gratuitos e você já usa. Power BI tem o Desktop grátis, mas compartilhar exige licença Pro, em torno de 14 dólares por usuário ao mês. Tableau tem o Public, gratuito mas público, e o Cloud, pago por perfil de usuário. GA4 Explorer e Metabase entram como complementos. Guarde a regra prática dos três quadros de baixo: cliente Google, Data Studio; cliente Microsoft, Power BI; precisa impressionar numa demonstração, Tableau Public com dado fictício.

> Dica: Preços mudam: se for apresentar meses depois, confirme nos sites oficiais.

### 5. KPIs de AdOps (5 min)

Todo dashboard bom começa em métrica bem definida. Percorra a tabela: fórmula, o que a métrica responde e o cuidado. Os mais traiçoeiros: VTR, porque a definição de view muda por plataforma; viewability, onde o denominador são as impressões mensuráveis; e frequência, porque o alcance único não soma entre plataformas. Fechamento: defina cada métrica uma vez, como campo calculado na fonte.

> Dica: Pergunte: 'alguém já recebeu dois CTRs diferentes para a mesma campanha?' Quase sempre sim.

### 6. Anatomia de um bom dashboard (4 min)

Três níveis: KPIs em cima, tendência no meio, detalhe embaixo. Uma pergunta por página. Todo número com contexto: meta, período anterior ou variação. Poucas cores, com significado fixo. E o teste dos 5 segundos: mostre a página a alguém por 5 segundos; se a pessoa não souber dizer se a campanha vai bem, ainda não está pronto.

> Dica: Dá para fazer o teste ao vivo com um dashboard real da empresa.

## Módulo 1: Data Studio

### 7. Seção: Data Studio (1 min)

Módulo 1: Data Studio. Aqui o foco é o avançado: blends, campos calculados, parâmetros e as novidades de 2026.

### 8. Data Studio: do básico ao avançado (4 min)

Na coluna da esquerda está o que você provavelmente já faz: conectar fontes, gráficos, filtros e compartilhar. Reforce a arquitetura do dado: fonte, relatório e componente. Um campo calculado criado na fonte vale para todos os gráficos. Na direita, o que vamos aprofundar. Atenção ao Data Studio Pro: é assinatura paga, não faz parte do gratuito.

> Dica: Mostre o callout azul: nome novo e endereço novo.

### 9. Blends (5 min)

Blend é o JOIN dentro do Data Studio. Duas fontes, uma chave em comum. O caso de uso clássico em AdOps: custo e impressões do CM360 mais conversões do GA4, para ter CPA real por campanha. Três tipos: left join, inner join e o union, novidade de novembro de 2026. Cuidados: máximo de cinco fontes, chaves idênticas (maiúscula e espaço quebram o join) e chaves duplicadas multiplicam linhas.

> Dica: Se der tempo, demonstre um blend com chave com espaço sobrando para a turma ver o erro.

### 10. Campos calculados 1/2 (4 min)

Métricas derivadas, IF e CASE. CPM, CTR, VTR e CPA saem de divisões simples. Para duas saídas, IF; para três ou mais categorias, CASE. Lembre de tratar divisão por zero. E o mantra: crie na fonte de dados, não no visual.

### 11. Campos calculados 2/2 (4 min)

Aqui entra a limpeza de texto: UPPER e TRIM para normalizar, REGEXP_EXTRACT para tirar o canal de uma URL, COALESCE para o primeiro valor não nulo. Se o nome da campanha segue uma taxonomia, uma expressão regular separa cada parte em uma dimensão própria, sem retrabalho na planilha.

> Dica: Conecte com a taxonomia de nomenclatura que a equipe já usa.

### 12. Parâmetros e métricas opcionais (4 min)

Parâmetro é um valor que o visualizador escolhe e que você usa em fórmulas: um relatório, várias visões. O exemplo do slide deixa a pessoa escolher entre CTR, CPM e custo no mesmo gráfico. Cuidado: o parâmetro sozinho não filtra nada, só tem efeito se uma fórmula o usar. Para o caso simples, existe a opção de métricas opcionais no próprio gráfico.

> Dica: Os caminhos de menu mudam; teste uma vez antes de apresentar.

### 13. Desempenho e atualização (3 min)

Dashboard lento é queixa comum. Causas: muitos gráficos por página, blends pesados, fonte sem filtro de data. Soluções: resumir antes (aba CALC ou tabela no BigQuery), filtrar na fonte, extrair dados e ter menos gráficos por página. A regra: dashboard rápido é dado já resumido antes de chegar na ferramenta.

### 14. Novidades 2026 (4 min)

O que mudou em 2026: o nome voltou a ser Data Studio, em abril. O Conversational Analytics está disponível para todos e usa agentes de dados criados no BigQuery. O viewer data refresh deixa o visualizador atualizar os dados quando o editor liberar. O union em blends chegou em novembro. E o Pro é assinatura paga, por volta de 9 dólares por usuário ao mês, com workspaces de equipe e e-mail agendado com PDF.

> Dica: Se perguntarem de row-level security: no Data Studio isso depende da fonte e das credenciais; no Power BI é recurso nativo.

## Módulo 2: Google Sheets

### 15. Seção: Google Sheets (1 min)

Módulo 2: Sheets. A ideia é transformar a ferramenta que todo mundo já usa em um BI leve.

### 16. Arquitetura no Sheets (4 min)

O erro mais comum é misturar dado bruto com visual. Separe em três abas: DADOS, que ninguém edita; CALC, onde ficam QUERY e SUMIFS; e DASHBOARD, só com o visual. Fórmulas essenciais na direita. IMPORTRANGE conecta planilhas e a aba DADOS deve ser protegida.

### 17. QUERY (5 min)

QUERY é SQL dentro da planilha. Mostre a estrutura completa: SELECT, WHERE, GROUP BY, ORDER BY, LIMIT e LABEL. O número no final é a quantidade de linhas de cabeçalho. Os três exemplos da direita resolvem a maioria dos pedidos do dia a dia: top 10 por custo, filtro de mês e CTR por formato.

> Dica: Dica de demo: cole um dos exemplos numa planilha de teste e mude o filtro ao vivo.

### 18. Pacing de campanha (5 min)

Pacing responde se o gasto está no ritmo certo para fechar o orçamento. Percorra as colunas: dias decorridos, percentual do período, percentual do orçamento, pacing e projeção de fechamento. Acima de 1, gastando rápido; abaixo de 1, devagar. Os limites 0,9 e 1,1 são exemplo, a política muda por cliente. Em planilha em português, troque TODAY por HOJE e use ponto e vírgula.

### 19. SQL em cada ferramenta (4 min)

A mesma lógica em quatro lugares: SELECT, FROM, WHERE, GROUP BY, ORDER BY. O dialeto muda, a estrutura não. A regra de ouro: filtre e agregue no SQL antes de carregar. Menos linhas chegando na ferramenta significa dashboard mais rápido.

### 20. Apps Script (4 min)

Apps Script automatiza o Sheets. O exemplo carimba a data de atualização e envia um alerta de pacing por e-mail todo dia às 8h. Passo a passo: Extensões, Apps Script, colar, rodar criarGatilho uma vez e autorizar. Existem cotas diárias de e-mail e limite de tempo por execução.

> Dica: O exemplo supõe o Pacing na coluna I da aba CALC; ajuste ao seu layout.

## Módulo 3: Power BI

### 21. Seção: Power BI (1 min)

Módulo 3: Power BI, do zero. Instalação, Power Query, modelo de dados e DAX.

### 22. Lógica do Power BI (5 min)

O fluxo: fonte, Power Query, modelo de dados, relatório. Power Query é ETL visual: cada ação vira um passo rastreável. Nunca edite o dado bruto. No modelo, tabelas fato com métricas, dimensões com atributos e uma tabela calendário. Um modelo bem feito torna qualquer gráfico novo um arrastar de campos.

### 23. DAX para AdOps (6 min)

As medidas base: soma, CTR, CPM, CPA, VTR, sempre com DIVIDE para evitar divisão por zero. Comparativo de período com PREVIOUSMONTH e DATESMTD, que exigem a tabela calendário. E classificação de performance com SWITCH. Boas práticas: medidas em uma tabela separada e nomes padronizados.

> Dica: Erro clássico: somar razões. CTR total é divisão de somas, não soma de CTRs.

### 24. Power BI Service (4 min)

Do Desktop para a nuvem: publicar, agendar atualização, gateway para fontes locais e compartilhar, que em geral exige licença Pro. Row-level security: uma função com filtro por e-mail do usuário, testada com Exibir como. E o alerta: Publicar na Web deixa o relatório público; nunca use com dado de cliente. No Mac, use o Service pelo navegador.

### 25. Trilha de 6 semanas (3 min)

Um caminho realista: de 1 a 2 horas por semana. Semana 1, interface; 2, Power Query; 3, modelo; 4, DAX; 5, visuais avançados; 6, relatório real. A semana 6 é o seu portfólio.

## Módulo 4: Tableau

### 26. Seção: Tableau (1 min)

Módulo 4: Tableau. Foco em exploração e portfólio.

### 27. Tableau (4 min)

Lógica de arraste: linhas e colunas. LOD expressions fixam o nível de agregação: FIXED, INCLUDE e EXCLUDE. Quando recomendar: cliente com analytics maduro, dados multicanal, visualizações complexas e portfólio. Quando não: o dia a dia de AdOps. E o aviso: no Tableau Public, tudo é público.

> Dica: Mostre o exemplo de share of voice com FIXED.

### 28. Tableau Public (3 min)

Seis passos: instalar, conectar dado fictício, arrastar dimensão e medida, criar três planilhas, montar o dashboard com Use as Filter e publicar. Boas práticas de portfólio: contar uma história e indicar a fonte.

> Dica: Reforce: dúvida se o dado pode ser público, não publique.

## Transversal: qualidade, BigQuery, canais, cliente

### 29. Qualidade e governança (4 min)

Antes de enviar ao cliente, o checklist: totais batem com a origem, fuso e datas, mesma atribuição, métricas iguais em todas as páginas, filtros testados, sem erros, celular e tela cheia, e link aberto em janela anônima. Governança: credenciais da fonte (do proprietário ou do visualizador), compartilhar com pessoas específicas, LGPD, aba LEIAME e cópia antes de mexer.

> Dica: Peça a alguém para abrir o link em janela anônima agora.

### 30. BigQuery como central (4 min)

Uma fonte para todas as ferramentas: as views calculam as métricas uma vez e Data Studio, Power BI e Tableau só consomem. Atenção ao custo: a consulta é cobrada pelo volume lido, então selecione só as colunas necessárias, filtre por data e aponte para tabelas resumidas.

### 31. Outros canais (3 min)

Como trazer Meta, TikTok, LinkedIn: exportação manual, conectores nativos, conectores de parceiros (pagos), Apps Script com API ou pipeline para o BigQuery. Cuidado com o conector de parceiro: o dado do cliente passa por terceiro. Confira contrato e LGPD.

### 32. Erros comuns (3 min)

Tabela de consulta rápida. Os três que mais aparecem: número diferente da plataforma de origem (período, fuso, atribuição), blend vazio (chave com caixa ou espaço diferente) e CTR total errado no Power BI (soma de razões).

> Dica: Fica bom como material de apoio depois do treinamento.

### 33. Como apresentar ao cliente (4 min)

Dashboard não substitui a conversa. Roteiro de cinco passos: conclusão, evidência, causa, ação e decisão. O exemplo do slide é ilustrativo. Evite ler número por número e chegar sem recomendação.

> Dica: Peça para um voluntário treinar o roteiro com um caso real.

## Fechamento

### 34. Quando usar o quê 1/2 (3 min)

O guia de decisão. Relatório de campanha Google: Data Studio. Dado manual: Sheets. Cruzar duas fontes sem banco: blend. Relatório corporativo ou cliente Microsoft: Power BI. Segurança por linha: Power BI com RLS.

### 35. Quando usar o quê 2/2 (3 min)

Volume alto com SQL direto: Power BI com BigQuery. Visualização avançada: Tableau. Portfólio: Tableau Public. Funis de comportamento: GA4 Explorer. Time técnico com banco próprio: Metabase. A regra de ouro está no quadro verde.

### 36. Calculadora de ROI (4 min)

Vamos medir quanto tempo o dashboard devolve. Use os números da turma: campanhas, horas por relatório e relatórios por mês. Os valores iniciais são hipóteses. O resultado mostra horas liberadas por mês e em quantos meses a montagem se paga.

> Dica: Dica: clique no campo para digitar; Esc volta a navegar com as setas.

### 37. Glossário (2 min)

Referência rápida de termos: métrica, dimensão, granularidade, fato e dimensão, chave, join, union, ETL, RLS. Quando o cliente disser que o número está errado, pergunte primeiro pela granularidade e pela definição da métrica.

### 38. Plano de 30-60-90 dias (3 min)

Dias 1 a 30: Data Studio sólido, com um dashboard real e QA em toda entrega. Dias 31 a 60: camadas no Sheets, pacing com alerta e primeiras consultas no BigQuery. Dias 61 a 90: Power BI e Tableau Public, e a mesma entrega comparada nas três ferramentas.

### 39. Mini-projeto (3 min)

Seis etapas em 60 minutos: dados no Sheets, resumo com QUERY, conectar ao Data Studio, scorecards e gráfico, controles e campos calculados, QA e compartilhamento. Combine com a turma quando será feito.

> Dica: Esta é a parte prática: o tempo do roteiro cobre só a explicação.

### 40. Encerramento (2 min)

Comece pelo que você já usa. A progressão: Data Studio, depois Sheets em camadas, depois Power BI, depois Tableau Public. Os recursos de estudo e os datasets estão no slide. Obrigado!

> Dica: Deixe o slide aberto durante as perguntas.
