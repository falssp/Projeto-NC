# Cola rápida e quiz — Dashboards para AdOps 2026

## Cola rápida

### Data Studio: campos calculados

- `CTR = SUM(Clicks) / SUM(Impressions)`
- `CPM = SUM(Cost) / SUM(Impressions) * 1000`
- `CPA = SUM(Cost) / SUM(Conversions)`
- `Seguro: CASE WHEN SUM(Impressions)=0 THEN 0 ELSE SUM(Clicks)/SUM(Impressions) END`
- Canal: REGEXP_EXTRACT(Campaign, r"_([A-Za-z]+)_")
- Limpeza: UPPER(TRIM(Campaign))

### Google Sheets

- `=QUERY(DADOS!A:H; "select B, sum(E) where A >= date '2026-12-01' group by B order by sum(E) desc limit 10"; 1)`
- `=SUMIFS(Custo; Campanha; A2; Data; ">="&B1)`
- `=IFERROR(E2/D2; 0)`
- `Pacing = (gasto/orçamento) / (dias decorridos/dias totais)`
- Em planilha em português: use ; e HOJE() no lugar de TODAY()

### Power BI (DAX)

- `CTR = DIVIDE(SUM(Fato[Clicks]); SUM(Fato[Impressions]))`
- `CPM = DIVIDE(SUM(Fato[Cost]); SUM(Fato[Impressions])) * 1000`
- `Mês anterior = CALCULATE([Custo]; PREVIOUSMONTH(Calendario[Data]))`
- `Acumulado no mês = CALCULATE([Custo]; DATESMTD(Calendario[Data]))`
- `Regra: razão = divisão de somas, nunca soma de razões`

### Tableau

- `Share fixo: SUM([Custo]) / SUM({ FIXED : SUM([Custo]) })`
- `Por campanha: { FIXED [Campanha] : SUM([Custo]) }`
- INCLUDE / EXCLUDE ajustam o nível sem fixar tudo
- Tableau Public: tudo que você publica é público

### Checklist antes de enviar

- Totais batem com a origem
- Fuso e período conferidos
- Mesma atribuição em todas as páginas
- Filtros testados
- Link aberto em janela anônima
- Credenciais da fonte definidas

## Quiz (15 perguntas)

1. Qual é o novo nome do Looker Studio?
2. Por que CTR total no Power BI não deve ser a soma dos CTRs?
3. Um blend retorna vazio. Qual a causa mais provável?
4. Onde criar campos calculados no Data Studio?
5. O que o último número de um QUERY indica?
6. Pacing 1,25 significa o quê?
7. Para que serve a tabela calendário no Power BI?
8. Qual risco do Publicar na Web no Power BI?
9. Quando usar Tableau Public?
10. Por que filtrar e agregar no SQL antes de carregar?
11. Quais as duas formas de a credencial da fonte funcionar no Data Studio?
12. O que é o teste dos 5 segundos?
13. Qual o roteiro de apresentação ao cliente?
14. Por que o BigQuery como central ajuda?
15. Por que testar o link em janela anônima?

## Gabarito

1. Data Studio (renomeado em abril de 2026).
2. Razão se calcula dividindo as somas (DIVIDE(SUM, SUM)); somar razões distorce o total.
3. Chaves diferentes entre as fontes (maiúscula/minúscula, espaço sobrando). Normalize com UPPER e TRIM.
4. Na fonte de dados, para valer em todos os gráficos.
5. A quantidade de linhas de cabeçalho.
6. Gasto acima do ritmo esperado: está gastando rápido demais.
7. Habilita funções de tempo como PREVIOUSMONTH e DATESMTD.
8. Torna o relatório público; nunca usar com dado de cliente.
9. Portfólio com dado fictício ou público; tudo é público.
10. Menos linhas na ferramenta, dashboard mais rápido e, no BigQuery, menor custo.
11. Do proprietário ou do visualizador.
12. Se alguém não souber dizer em 5 segundos se a campanha vai bem, o dashboard não está pronto.
13. Conclusão, evidência, causa, ação e decisão.
14. Métricas calculadas uma vez em views, consumidas por todas as ferramentas.
15. Confirma que o cliente consegue abrir sem suas permissões.