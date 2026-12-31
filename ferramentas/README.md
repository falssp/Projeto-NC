<!-- nav:start -->
[Projeto-NC](../README.md) / **ferramentas** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Ferramentas — NC Tool · Unilever BR

Ferramentas standalone de apoio a operações de mídia — geração de IDs, naming, taxonomias, cruzamento de planilhas e scraping de influencers.  
Cada ferramenta é um único arquivo HTML (CSS + JS inline) que roda direto no browser, independente do F4 estar aberto ou não.

---

## NC Naming Convention

Suite de ferramentas offline para criação, validação, análise e migração de naming conventions.

| Ferramenta | Descrição | Link |
|---|---|---|
| [**NC Score**](nc-score/) | Valida e pontua uma NC em tempo real — separador, segmentos, comprimento, case, chars especiais. Pesos configuráveis por regra | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-score/) |
| [**NC Diff**](nc-diff/) | Compara duas listas de NCs (antes × depois de migração) com modo exato e fuzzy (Levenshtein). Diff por segmento, KPIs e export CSV | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-diff/) |
| [**NC Glossary**](nc-glossary/) | Dicionário visual de termos NC por segmento — adicione, edite e consulte valores aceitos com exemplos e tags | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-glossary/) |
| [**NC Rulebook**](nc-rulebook/) | Editor de documentação da naming convention — separador, case, segmentos ordenados, exemplos bons/ruins, export Markdown | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-rulebook/) |
| [**NC Audit Log**](nc-audit-log/) | Timeline de ciclo de vida de NCs — criação, modificação, deprecação, restauração, review e notas. Filtros e export CSV | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-audit-log/) |
| [**NC Bulk Validator**](nc-bulk-validator/) | Valida centenas de NCs de uma vez. Score + grade (pass/warn/fail) por NC. Exporta lista OK, lista de erros e CSV completo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-bulk-validator/) |
| [**NC Pattern Finder**](nc-pattern-finder/) | Descobre padrões em listas de NCs: frequência por posição, templates recorrentes, distribuição de segmentos e comprimento, matriz de co-ocorrência | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-pattern-finder/) |
| [**NC Segment Heatmap**](nc-segment-heatmap/) | Heatmap de co-ocorrência entre dois segmentos escolhidos. Top combinações e export CSV | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-segment-heatmap/) |
| [**NC Template Builder**](nc-template-builder/) | Templates com slots fixos e variáveis. Gera produto cartesiano de NCs, preview ao vivo, estimativa de combinações, export .txt | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-template-builder/) |
| [**NC Migration Planner**](nc-migration-planner/) | Plano de migração de-para com dois modos: lista direta ou mapa por valor de segmento. Pares find-replace automáticos, export CSV e TSV | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-migration-planner/) |
| [**NC Duplicate Finder**](nc-duplicate-finder/) | Detecta NCs duplicadas exatas e similares via distância de Levenshtein. Clusters com score de similaridade, tabs por tipo, export CSV | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-duplicate-finder/) |
| [**NC Segment Normalizer**](nc-segment-normalizer/) | Pipeline de normalização configurável: minúsculas, trim, acentos, separadores alternativos, substituições customizadas. Export CSV comparativo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-segment-normalizer/) |
| [**NC Segment Stats**](nc-segment-stats/) | Estatísticas detalhadas por posição: frequência, comprimento (média, P25, mediana, P75), entropia de Shannon, export CSV | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-segment-stats/) |
| [**NC Convention Tester**](nc-convention-tester/) | Valida NCs contra regras customizáveis por posição (valores, case, comprimento, regex). Filtro por status, detalhe de violações, export CSV | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-convention-tester/) |
| [**NC Length Enforcer**](nc-length-enforcer/) | Aplica limites de comprimento (aviso/erro) com barra visual, histograma de distribuição, filtro por status e export CSV | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-length-enforcer/) |
| [**NC Segment Counter**](nc-segment-counter/) | Agrupa NCs pelo número de segmentos com donut chart SVG interativo, legenda clicável, destaque de fora-do-padrão e export CSV | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-segment-counter/) |
| [**NC Vocab Builder**](nc-vocab-builder/) | Dicionário de valores permitidos por posição — importa de NCs existentes, verifica cobertura por posição e adiciona valores desconhecidos com um clique | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-vocab-builder/) |
| [**NC Timeline**](nc-timeline/) | Mapeia NCs em grade período × grupo com bolhas coloridas, reordenação de períodos, painel de detalhes por célula e export CSV | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-timeline/) |
| [**NC Case Checker**](nc-case-checker/) | Valida o case (lowercase / UPPERCASE / TitleCase) de cada segmento por posição configurável, com tokens coloridos e export CSV | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-case-checker/) |
| [**NC Segment Map**](nc-segment-map/) | Mapa visual de valores únicos por posição × grupo — grade interativa com painel de detalhes por célula e export CSV | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-segment-map/) |
| [**NC Forbidden Chars**](nc-forbidden-chars/) | Detecta caracteres proibidos em NCs com presets rápidos e lista customizável — badges por char, filtros e export CSV | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-forbidden-chars/) |
| [**NC Prefix / Suffix**](nc-prefix-suffix/) | Adiciona prefixo e sufixo às NCs com filtros de inclusão/exclusão — preview automático, tabs por status e export CSV | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-prefix-suffix/) |
| [**NC Deduplicator**](nc-deduplicator/) | Remove duplicatas com opção case-insensitive e trim — tabs por status, contagem de ocorrências e cópia rápida das únicas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-deduplicator/) |
| [**NC Tokenizer**](nc-tokenizer/) | Chips coloridos por posição + frequência de valores por posição com barras relativas e export CSV P1–Pn | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-tokenizer/) |
| [**NC Position Swap**](nc-position-swap/) | Reordena, remove ou duplica posições de NCs por nova ordem — copiar e export CSV | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-position-swap/) |
| [**NC Length Report**](nc-length-report/) | Distribuição de comprimento das NCs — KPIs, histograma e NCs acima do limite | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-length-report/) |
| [**NC Sorter**](nc-sorter/) | Ordena NCs por texto, comprimento ou posição específica — copiar e export CSV | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sorter/) |
| [**NC Regex Tester**](nc-regex-tester/) | Testa regex contra a lista de NCs em tempo real com destaque do trecho | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-regex-tester/) |
| [**NC Find & Replace**](nc-find-replace/) | Localiza e substitui trechos em todas as NCs (texto ou regex) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-find-replace/) |
| [**NC Numbering**](nc-numbering/) | Adiciona numeração sequencial às NCs (prefixo ou sufixo) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-numbering/) |
| [**NC Case Converter**](nc-case-converter/) | Converte NCs para minúsculas, MAIÚSCULAS, Title ou kebab/snake | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-case-converter/) |
| [**NC Separator Converter**](nc-separator-converter/) | Troca o separador das NCs (ex: _ para - ou |) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-separator-converter/) |
| [**NC Clean Text**](nc-clean-text/) | Limpa espaços, acentos e caracteres especiais das NCs | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-clean-text/) |
| [**NC Split Columns**](nc-split-columns/) | Divide cada NC em colunas e exporta CSV com P1..Pn | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-split-columns/) |
| [**NC Truncate**](nc-truncate/) | Corta as NCs em um limite de caracteres | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-truncate/) |
| [**NC Extract Position**](nc-extract-position/) | Extrai o valor de uma posição de cada NC | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-extract-position/) |
| [**NC Remove Position**](nc-remove-position/) | Remove uma ou mais posições de cada NC | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-remove-position/) |
| [**NC Reverse**](nc-reverse/) | Inverte a ordem dos segmentos de cada NC | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-reverse/) |
| [**NC Preview**](nc-preview/) | Preview visual de NCs com chips coloridos por posição | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-preview/) |
| [**NC Changelog**](nc-changelog/) | Registro de mudanças na naming convention com versionamento | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-changelog/) |
| [**NC Scorecard**](nc-scorecard/) | Scorecard comparativo de múltiplas NCs lado a lado | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-scorecard/) |
| [**NC Slug**](nc-slug/) | Normaliza texto em slug: sem acentos, minúsculas, separador único | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-slug/) |
| [**NC Abbreviate**](nc-abbreviate/) | Aplica uma tabela de abreviações nas NCs | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-abbreviate/) |
| [**NC Date Stamp**](nc-date-stamp/) | Adiciona a data de hoje às NCs (prefixo ou sufixo) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-date-stamp/) |
| [**NC Wrap Segments**](nc-wrap-segments/) | Envolve cada segmento com caracteres (ex: [seg]) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-wrap-segments/) |
| [**NC Replace Position**](nc-replace-position/) | Substitui o valor de uma posição em todas as NCs | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-replace-position/) |
| [**NC Insert Position**](nc-insert-position/) | Insere um novo segmento numa posição das NCs | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-insert-position/) |
| [**NC Case Position**](nc-case-position/) | Muda a caixa de uma posição específica das NCs | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-case-position/) |
| [**NC Swap Positions**](nc-swap-positions/) | Troca duas posições de lugar em todas as NCs | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-swap-positions/) |
| [**NC Fix Separators**](nc-fix-separators/) | Corrige separadores duplicados, sobrando no início/fim e espaços | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-fix-separators/) |
| [**NC Keep Segments**](nc-keep-segments/) | Mantém só os N primeiros ou N últimos segmentos | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-keep-segments/) |
| [**NC Dedupe Segments**](nc-dedupe-segments/) | Remove segmentos repetidos em sequência (camp_camp vira camp) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-dedupe-segments/) |
| [**NC Camel Case**](nc-camel-case/) | Converte NCs para camelCase, PascalCase, kebab-case ou snake_case | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-camel-case/) |
| [**NC Segment Pad**](nc-segment-pad/) | Completa cada segmento até um tamanho mínimo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-segment-pad/) |
| [**NC Short Hash**](nc-short-hash/) | Acrescenta um hash curto estável ao final da NC | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-short-hash/) |
| [**NC Initials**](nc-initials/) | Gera as iniciais dos segmentos de cada NC | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-initials/) |
| [**NC Mask Position**](nc-mask-position/) | Mascara o valor de uma posição das NCs | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-mask-position/) |
| [**NC Join Lines**](nc-join-lines/) | Junta todas as NCs em uma única linha com delimitador | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-join-lines/) |
| [**NC Split Line**](nc-split-line/) | Divide uma linha única em várias NCs por um delimitador | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-split-line/) |
| [**NC Quote List**](nc-quote-list/) | Coloca cada NC entre aspas, com vírgula opcional | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-quote-list/) |
| [**NC SQL IN**](nc-sql-in/) | Gera uma cláusula IN (...) pronta para filtros e queries | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sql-in/) |
| [**NC Line Filter**](nc-line-filter/) | Mantém ou remove linhas que contêm um texto ou regex | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-line-filter/) |
| [**NC Shuffle**](nc-shuffle/) | Embaralha a lista de NCs ou sorteia uma amostra de N | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-shuffle/) |
| [**NC Chunk**](nc-chunk/) | Divide a lista em blocos de N NCs | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-chunk/) |
| [**NC Value Mapper**](nc-value-mapper/) | Troca valores de uma posição usando uma tabela de-para | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-value-mapper/) |
| [**NC List Compare**](nc-list-compare/) | Compara duas listas: só em A, só em B e em ambas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-list-compare/) |
| [**NC Char Stats**](nc-char-stats/) | Conta letras, dígitos, símbolos e espaços de cada NC | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-char-stats/) |
| [**NC URL Codec**](nc-url-codec/) | Codifica ou decodifica NCs para uso em URLs | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-url-codec/) |
| [**NC Base64**](nc-base64/) | Codifica ou decodifica NCs em Base64 (UTF-8) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-base64/) |
| [**NC Digits Filter**](nc-digits-filter/) | Remove dígitos, mantém só dígitos ou remove letras | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-digits-filter/) |
| [**NC Substring**](nc-substring/) | Extrai um trecho de cada NC por posição e tamanho | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-substring/) |
| [**NC Trim Edges**](nc-trim-edges/) | Remove N caracteres do início e/ou do fim das NCs | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-trim-edges/) |
| [**NC Segment Count Check**](nc-segment-count-check/) | Lista as NCs com número de segmentos diferente do esperado | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-segment-count-check/) |
| [**NC Regex Extract**](nc-regex-extract/) | Extrai o grupo de captura de uma regex de cada NC | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-regex-extract/) |
| [**NC Char Frequency**](nc-char-frequency/) | Frequência de cada caractere em toda a lista | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-char-frequency/) |
| [**NC Combinator**](nc-combinator/) | Gera todas as combinações a partir de valores por posição | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-combinator/) |
| [**NC Head Tail**](nc-head-tail/) | Pega as primeiras ou últimas N linhas, ou inverte a lista | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-head-tail/) |
| [**NC ASCII Only**](nc-ascii-only/) | Remove emojis ou qualquer caractere fora do ASCII | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-ascii-only/) |
| [**NC Whitespace**](nc-whitespace/) | Normaliza espaços: aparar, colapsar, remover tabs | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-whitespace/) |
| [**NC Range Expander**](nc-range-expander/) | Expande padrões como camp_{01-05} e {a,b,c} em listas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-range-expander/) |
| [**NC UTM From NC**](nc-utm-from-nc/) | Monta a URL com UTMs a partir das posições da NC | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-utm-from-nc/) |
| [**NC Columns Join**](nc-columns-join/) | Cola colunas do Sheets e junta em uma NC por linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-columns-join/) |
| [**NC To TSV**](nc-to-tsv/) | Divide as NCs em colunas separadas por tab, prontas para colar no Sheets | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-to-tsv/) |
| [**NC Sheet Formula**](nc-sheet-formula/) | Gera a fórmula do Sheets que monta a NC a partir das colunas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sheet-formula/) |
| [**NC Regex Builder**](nc-regex-builder/) | Infere uma regex de validação a partir de NCs de exemplo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-regex-builder/) |
| [**NC ID Generator**](nc-id-generator/) | Gera IDs curtos e únicos para usar em NCs | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-id-generator/) |
| [**NC Lookup**](nc-lookup/) | Busca cada NC numa tabela chave=valor e anexa o resultado | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-lookup/) |
| [**NC GAS Validator**](nc-gas-validator/) | Gera uma função do Apps Script que valida NCs por posição | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-gas-validator/) |
| [**NC REGEXMATCH Formula**](nc-regexmatch-formula/) | Gera a fórmula REGEXMATCH do Sheets para validar NCs | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-regexmatch-formula/) |
| [**NC Quick Audit**](nc-quick-audit/) | Auditoria rápida: espaços, caixa, acentos, símbolos, segmentos e tamanho | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-quick-audit/) |
| [**NC Unique Values**](nc-unique-values/) | Lista os valores únicos de uma posição, com contagem | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-unique-values/) |
| [**NC Version Bump**](nc-version-bump/) | Incrementa o segmento de versão (v1 vira v2) nas NCs | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-version-bump/) |
| [**NC Sequence Gaps**](nc-sequence-gaps/) | Encontra números faltando em sequências (001, 003 → 002) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sequence-gaps/) |
| [**NC Dupes Ignoring**](nc-dupes-ignoring/) | Acha NCs iguais quando se ignoram certas posições | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-dupes-ignoring/) |
| [**NC Markdown Table**](nc-markdown-table/) | Converte NCs separadas por posição em tabela Markdown ou HTML | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-markdown-table/) |
| [**NC JSON Export**](nc-json-export/) | Exporta as NCs como JSON (objetos por posição ou lista) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-json-export/) |
| [**NC Position Profile**](nc-position-profile/) | Perfil de cada posição: valores distintos, tamanho, tipo de caractere e mais comum | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-position-profile/) |
| [**NC Camel Split**](nc-camel-split/) | Separa camelCase e PascalCase em palavras com separador | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-camel-split/) |
| [**NC Period Generator**](nc-period-generator/) | Gera listas de períodos: meses, trimestres, anos, AAAAMM e semanas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-period-generator/) |
| [**NC Position Filter**](nc-position-filter/) | Filtra as NCs pelo valor de uma posição | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-position-filter/) |
| [**NC Repeated Values**](nc-repeated-values/) | Acha NCs com o mesmo valor repetido em posições diferentes | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-repeated-values/) |
| [**NC Text To NC**](nc-text-to-nc/) | Transforma textos livres em NC: sem acentos, sem palavras de ligação | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-text-to-nc/) |
| [**NC Segment Truncate**](nc-segment-truncate/) | Limita o tamanho de cada segmento a N caracteres | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-segment-truncate/) |
| [**NC Vowel Strip**](nc-vowel-strip/) | Abrevia segmentos longos removendo vogais (performance vira prfrmnc) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-vowel-strip/) |
| [**NC Sort Segments**](nc-sort-segments/) | Ordena os segmentos de cada NC em ordem alfabética | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sort-segments/) |
| [**NC Same Segments**](nc-same-segments/) | Agrupa NCs com os mesmos segmentos em ordem diferente | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-same-segments/) |
| [**NC Blacklist Check**](nc-blacklist-check/) | Sinaliza NCs que contêm palavras proibidas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-blacklist-check/) |
| [**NC Whitelist Check**](nc-whitelist-check/) | Confere se todos os segmentos estão numa lista de valores permitidos | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-whitelist-check/) |
| [**NC Top Values**](nc-top-values/) | Ranking dos valores mais usados em todas as posições | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-top-values/) |
| [**NC Crosstab**](nc-crosstab/) | Tabela cruzada de contagem entre duas posições | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-crosstab/) |
| [**NC Position Diff**](nc-position-diff/) | Mostra quais posições mudaram entre a NC antiga e a nova | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-position-diff/) |
| [**NC All Formats**](nc-all-formats/) | Mostra cada NC em todos os formatos de escrita | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-all-formats/) |
| [**NC Array Literal**](nc-array-literal/) | Converte a lista em array para JavaScript, JSON, Python ou SQL | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-array-literal/) |
| [**NC UTM Parser**](nc-utm-parser/) | Lê as UTMs de cada URL e aponta as que faltam | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-utm-parser/) |
| [**NC URL Clean**](nc-url-clean/) | Remove parâmetros de rastreio das URLs | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-url-clean/) |
| [**NC URL Parts**](nc-url-parts/) | Extrai domínio, caminho, protocolo ou número de parâmetros das URLs | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-url-parts/) |
| [**NC Date Format**](nc-date-format/) | Converte datas (dd/mm/aaaa ou aaaa-mm-dd) para o formato da NC | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-date-format/) |
| [**NC SQL Values**](nc-sql-values/) | Gera linhas VALUES (...) para INSERT a partir da lista | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sql-values/) |
| [**NC Random Generator**](nc-random-generator/) | Sorteia NCs aleatórias a partir de valores por posição | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-random-generator/) |
| [**NC Group By**](nc-group-by/) | Ordena e agrupa as NCs pelo valor de uma posição | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-group-by/) |
| [**NC Common Affix**](nc-common-affix/) | Acha o prefixo e o sufixo comuns a toda a lista | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-common-affix/) |
| [**NC Size Check**](nc-size-check/) | Extrai tamanhos LxA das NCs e aponta os fora da lista de tamanhos padrão | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-size-check/) |
| [**NC Token Extractor**](nc-token-extractor/) | Extrai de textos tamanhos, durações, datas, versões, URLs, @perfis ou #hashtags | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-token-extractor/) |
| [**NC Hashtag Builder**](nc-hashtag-builder/) | Transforma textos em hashtags em PascalCase | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-hashtag-builder/) |
| [**NC Aspect Ratio**](nc-aspect-ratio/) | Calcula a proporção e a orientação a partir de tamanhos LxA | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-aspect-ratio/) |
| [**NC HTML Options**](nc-html-options/) | Gera <option>, <li> ou <datalist> HTML a partir da lista | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-html-options/) |
| [**NC Sheet Split Formula**](nc-sheet-split-formula/) | Gera as fórmulas do Sheets para separar a NC em colunas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sheet-split-formula/) |
| [**NC Lookup Formula**](nc-xlookup-formula/) | Gera fórmulas XLOOKUP, INDEX/MATCH e PROCV para o Sheets | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-xlookup-formula/) |
| [**NC Segment Count Hist**](nc-segment-count-hist/) | Histograma de quantos segmentos têm as NCs | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-segment-count-hist/) |
| [**NC Hidden Chars**](nc-hidden-chars/) | Detecta ou remove caracteres invisíveis (NBSP, zero-width, tab, BOM) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-hidden-chars/) |
| [**NC Smart Chars**](nc-smart-chars/) | Troca aspas curvas, travessões e outros símbolos tipográficos por ASCII | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-smart-chars/) |
| [**NC Near Duplicates**](nc-near-duplicates/) | Acha NCs que só diferem por caixa, acentos ou separadores | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-near-duplicates/) |
| [**NC Closest Match**](nc-closest-match/) | Sugere a NC de referência mais parecida para cada NC | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-closest-match/) |
| [**NC Typo Finder**](nc-typo-finder/) | Acha valores quase iguais numa posição, que podem ser erros de digitação | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-typo-finder/) |
| [**NC Make Unique**](nc-make-unique/) | Torna as NCs únicas acrescentando um número às repetidas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-make-unique/) |
| [**NC Wildcard Filter**](nc-wildcard-filter/) | Filtra NCs com curinga (camp_*_q1), sem precisar de regex | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-wildcard-filter/) |
| [**NC Template Fill**](nc-template-fill/) | Monta novas NCs a partir de um modelo com {1}, {2}, {last} | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-template-fill/) |
| [**NC If Then**](nc-if-then/) | Aplica regras "se a posição X for A, então a posição Y vira B" | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-if-then/) |
| [**NC Regex Presets**](nc-regex-presets/) | Biblioteca de regex prontas para NCs, com teste na sua lista | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-regex-presets/) |
| [**NC Zip Lists**](nc-zip-lists/) | Junta duas listas linha a linha numa NC só | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-zip-lists/) |
| [**NC Col Letters**](nc-col-letters/) | Converte número de coluna em letra do Sheets e vice-versa | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-col-letters/) |
| [**NC Date Diff**](nc-date-diff/) | Calcula dias, semanas e meses cobertos entre duas datas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-date-diff/) |
| [**NC Custom Order**](nc-custom-order/) | Ordena as NCs seguindo uma ordem de prioridade que você define | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-custom-order/) |
| [**NC Regex Escape**](nc-regex-escape/) | Escapa textos para usar literalmente dentro de uma regex | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-regex-escape/) |
| [**NC JSON To Lines**](nc-json-to-lines/) | Converte um array JSON em uma lista de linhas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-json-to-lines/) |
| [**NC CSV Column**](nc-csv-column/) | Extrai uma coluna de um CSV colado | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-csv-column/) |
| [**NC List Format**](nc-list-format/) | Formata a lista com marcadores, numeração ou checklist | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-list-format/) |
| [**NC Count Substring**](nc-count-substring/) | Conta quantas vezes um trecho aparece em cada NC | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-count-substring/) |
| [**NC Find Value Position**](nc-find-value-position/) | Mostra em que posições um valor aparece em cada NC | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-find-value-position/) |
| [**NC Pad Numbers**](nc-pad-numbers/) | Completa com zeros ou remove zeros de todos os números do texto | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-pad-numbers/) |
| [**NC Strip Suffix Number**](nc-strip-suffix-number/) | Remove o número do final das NCs (_2, _03) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-strip-suffix-number/) |
| [**NC Date Range List**](nc-date-range-list/) | Lista todos os dias, semanas ou meses entre duas datas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-date-range-list/) |
| [**NC Date Info**](nc-date-info/) | Mostra dia da semana, semana ISO, trimestre e mês de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-date-info/) |
| [**NC UUID**](nc-uuid/) | Gera UUIDs v4 | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-uuid/) |
| [**NC Epoch**](nc-epoch/) | Converte timestamp Unix em data e data em timestamp | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-epoch/) |
| [**NC Merge Positions**](nc-merge-positions/) | Junta um intervalo de posições em uma só | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-merge-positions/) |
| [**NC Split Position**](nc-split-position/) | Divide uma posição em duas ou mais usando outro caractere | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-split-position/) |
| [**NC Length Range Check**](nc-length-range-check/) | Marca NCs curtas ou longas demais para um intervalo de tamanho | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-length-range-check/) |
| [**NC Roman**](nc-roman/) | Converte números em romanos e romanos em números | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-roman/) |
| [**NC First Last**](nc-first-last/) | Extrai o primeiro e/ou o último segmento de cada NC | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-first-last/) |
| [**NC Checksum Add**](nc-checksum-add/) | Acrescenta um dígito verificador no fim de cada NC | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-checksum-add/) |
| [**NC Checksum Verify**](nc-checksum-verify/) | Confere o dígito verificador gerado pelo Checksum Add | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-checksum-verify/) |
| [**NC Rot13**](nc-rot13/) | Aplica ROT13 ou cifra de César em letras | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-rot13/) |
| [**NC Hex Codec**](nc-hex-codec/) | Converte texto em bytes hexadecimais e de volta | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-hex-codec/) |
| [**NC Number Stats**](nc-number-stats/) | Soma, média, mediana, mínimo e máximo de uma lista de números | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-number-stats/) |
| [**NC Number Format**](nc-number-format/) | Converte números entre formato brasileiro e americano | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-number-format/) |
| [**NC HTML Escape**](nc-html-escape/) | Escapa ou desfaz entidades HTML | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-html-escape/) |
| [**NC JSON Escape**](nc-json-escape/) | Escapa ou desfaz texto para uso dentro de strings JSON | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-json-escape/) |
| [**NC Query Builder**](nc-query-builder/) | Monta uma URL com query string a partir de linhas chave=valor | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-query-builder/) |
| [**NC Wrap Lines**](nc-wrap-lines/) | Quebra textos longos em linhas de largura máxima | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-wrap-lines/) |
| [**NC Transpose**](nc-transpose/) | Transpõe uma grade: linhas viram colunas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-transpose/) |
| [**NC Sum Per Line**](nc-sum-per-line/) | Soma os números que aparecem em cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sum-per-line/) |
| [**NC Percent Of Total**](nc-percent-of-total/) | Mostra quanto cada número representa do total | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-percent-of-total/) |
| [**NC Percent Change**](nc-percent-change/) | Calcula a variação percentual entre dois valores por linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-percent-change/) |
| [**NC Duration Format**](nc-duration-format/) | Converte segundos em HH:MM:SS e o contrário | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-duration-format/) |
| [**NC Bytes Format**](nc-bytes-format/) | Converte bytes em KB, MB, GB com base 1024 ou 1000 | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-bytes-format/) |
| [**NC Color Hex**](nc-color-hex/) | Converte cores entre HEX e RGB | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-color-hex/) |
| [**NC Morse**](nc-morse/) | Converte texto em código Morse e de volta | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-morse/) |
| [**NC Unicode Escape**](nc-unicode-escape/) | Converte caracteres em sequências \uXXXX e de volta | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-unicode-escape/) |
| [**NC Round Numbers**](nc-round-numbers/) | Arredonda números para N casas, para baixo ou para cima | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-round-numbers/) |
| [**NC CSV Quote**](nc-csv-quote/) | Coloca cada linha entre aspas no padrão CSV | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-csv-quote/) |
| [**NC YAML List**](nc-yaml-list/) | Transforma linhas em uma lista YAML | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-yaml-list/) |
| [**NC Bool Normalize**](nc-bool-normalize/) | Padroniza sim/não, yes/no, 1/0 em um único formato | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-bool-normalize/) |
| [**NC Time 12 24**](nc-time-12-24/) | Converte horas entre 12h (AM/PM) e 24h | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-time-12-24/) |
| [**NC Base Convert**](nc-base-convert/) | Converte números entre bases de 2 a 36 | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-base-convert/) |
| [**NC Codepoints**](nc-codepoints/) | Mostra os pontos de código Unicode (U+XXXX) de cada caractere | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-codepoints/) |
| [**NC EAN Check**](nc-ean-check/) | Confere ou calcula o dígito verificador de EAN/UPC | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-ean-check/) |
| [**NC Ordinal PT**](nc-ordinal-pt/) | Transforma números em ordinais (1º, 2ª) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-ordinal-pt/) |
| [**NC Number Words PT**](nc-number-words-pt/) | Escreve números de 0 a 999.999 por extenso em português | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-number-words-pt/) |
| [**NC Collapse Repeats**](nc-collapse-repeats/) | Reduz caracteres repetidos em sequência a um só | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-collapse-repeats/) |
| [**NC Pad Line**](nc-pad-line/) | Completa cada linha até um tamanho com um caractere | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-pad-line/) |
| [**NC Repeat Lines**](nc-repeat-lines/) | Repete cada linha N vezes | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-repeat-lines/) |
| [**NC Month Names**](nc-month-names/) | Mostra nome, abreviação, trimestre e semestre de um mês | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-month-names/) |
| [**NC Date Add**](nc-date-add/) | Soma ou subtrai dias, semanas, meses ou anos de datas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-date-add/) |
| [**NC Month Bounds**](nc-month-bounds/) | Mostra o primeiro e o último dia do mês de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-month-bounds/) |
| [**NC Business Days**](nc-business-days/) | Conta dias úteis (segunda a sexta) entre duas datas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-business-days/) |
| [**NC Pattern Mask**](nc-pattern-mask/) | Mostra o padrão de cada NC: a minúscula, A maiúscula, 9 número | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-pattern-mask/) |
| [**NC SQL Like Escape**](nc-sql-like-escape/) | Escapa % e _ para uso em LIKE | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sql-like-escape/) |
| [**NC Shell Quote**](nc-shell-quote/) | Coloca textos entre aspas simples seguras para o shell | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-shell-quote/) |
| [**NC Email Domain**](nc-email-domain/) | Extrai o domínio de e-mails e confere o formato | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-email-domain/) |
| [**NC Fixed Width Split**](nc-fixed-width-split/) | Divide cada linha em campos de largura fixa | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-fixed-width-split/) |
| [**NC Swap Case**](nc-swap-case/) | Inverte maiúsculas e minúsculas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-swap-case/) |
| [**NC Levenshtein**](nc-levenshtein/) | Calcula a distância de edição entre dois textos por linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-levenshtein/) |
| [**NC Strip HTML**](nc-strip-html/) | Remove tags HTML e deixa só o texto | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-strip-html/) |
| [**NC Name Case PT**](nc-name-case-pt/) | Coloca nomes em maiúsculas iniciais respeitando de, da, do, e | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-name-case-pt/) |
| [**NC Remove Stopwords PT**](nc-remove-stopwords-pt/) | Remove palavras comuns (de, da, para, com...) de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-remove-stopwords-pt/) |
| [**NC Word Limit**](nc-word-limit/) | Mantém só as N primeiras palavras de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-word-limit/) |
| [**NC Sentence Split**](nc-sentence-split/) | Separa textos em uma frase por linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sentence-split/) |
| [**NC Sort Words**](nc-sort-words/) | Ordena as palavras dentro de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sort-words/) |
| [**NC Unique Words**](nc-unique-words/) | Remove palavras repetidas dentro de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-unique-words/) |
| [**NC Flip Lines**](nc-reverse-lines/) | Inverte a ordem das linhas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-reverse-lines/) |
| [**NC Every Nth**](nc-every-nth/) | Mantém (ou remove) uma linha a cada N | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-every-nth/) |
| [**NC Select Columns**](nc-select-columns/) | Escolhe e reordena colunas de uma grade delimitada | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-select-columns/) |
| [**NC Fill Down**](nc-fill-down/) | Preenche células vazias com o valor da linha de cima | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-fill-down/) |
| [**NC Char Classes**](nc-char-classes/) | Conta letras, números, espaços, acentos e símbolos de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-char-classes/) |
| [**NC CRC32**](nc-crc32/) | Calcula o CRC32 de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-crc32/) |
| [**NC Column Swap**](nc-column-swap/) | Troca duas colunas de lugar numa grade delimitada | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-column-swap/) |
| [**NC Pacing Calc**](nc-pacing-calc/) | Calcula pacing de verba: gasto vs tempo decorrido, com projeção | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-pacing-calc/) |
| [**NC KPI Calc**](nc-kpi-calc/) | Calcula CTR, CPC, CPM e CPA a partir dos totais | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-kpi-calc/) |
| [**NC Budget Split**](nc-budget-split/) | Divide uma verba entre itens proporcionalmente a pesos | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-budget-split/) |
| [**NC Reconcile**](nc-reconcile/) | Compara planejado x realizado e marca divergências | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-reconcile/) |
| [**NC Flight Check**](nc-flight-check/) | Valida períodos de veiculação e aponta sobreposições | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-flight-check/) |
| [**NC UTM Required Check**](nc-utm-required-check/) | Confere se as URLs têm os parâmetros UTM obrigatórios e https | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-utm-required-check/) |
| [**NC Discrepancy**](nc-discrepancy/) | Calcula a discrepância entre duas fontes de contagem | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-discrepancy/) |
| [**NC Gross Net**](nc-gross-net/) | Converte valor líquido em bruto e vice-versa com imposto ou taxa | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-gross-net/) |
| [**NC FX Convert**](nc-fx-convert/) | Converte valores com uma cotação informada por você | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-fx-convert/) |
| [**NC Budget To Imps**](nc-budget-to-imps/) | Estima impressões e cliques a partir de verba e CPM | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-budget-to-imps/) |
| [**NC Status Update**](nc-status-update/) | Monta uma mensagem de status curta para o cliente ou o time | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-status-update/) |
| [**NC Email Subject**](nc-email-subject/) | Gera assuntos de e-mail padronizados para cada campanha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-email-subject/) |
| [**NC Report Title**](nc-report-title/) | Cria títulos de relatório com o período por extenso | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-report-title/) |
| [**NC Deadline Days**](nc-deadline-days/) | Mostra quantos dias faltam (ou passaram) para cada prazo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-deadline-days/) |
| [**NC Compact Number**](nc-compact-number/) | Abrevia números grandes: 1.234.567 vira 1,2 mi | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-compact-number/) |
| [**NC Delta Text**](nc-delta-text/) | Escreve frases de variação para relatórios a partir de métrica, anterior e atual | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-delta-text/) |
| [**NC Milestone Timeline**](nc-milestone-timeline/) | Ordena marcos por data em uma linha do tempo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-milestone-timeline/) |
| [**NC RAG Status**](nc-rag-status/) | Classifica atingimento de meta em verde, amarelo ou vermelho | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-rag-status/) |
| [**NC Progress Bar**](nc-progress-bar/) | Desenha barras de progresso em texto | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-progress-bar/) |
| [**NC Action Items**](nc-action-items/) | Extrai ações, responsáveis e prazos de notas de reunião | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-action-items/) |
| [**NC Outliers**](nc-outliers/) | Aponta valores fora do padrão numa lista de números (método IQR) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-outliers/) |
| [**NC Rank Cost**](nc-rank-cost/) | Ranqueia fornecedores ou veículos por custo e mostra a distância para o melhor | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-rank-cost/) |
| [**NC Ratio Calc**](nc-ratio-calc/) | Calcula razões e percentuais entre dois valores por linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-ratio-calc/) |
| [**NC Daily Budget**](nc-daily-budget/) | Divide a verba pelos dias do flight e mostra o valor diário | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-daily-budget/) |
| [**NC Daily Needed**](nc-daily-needed/) | Calcula quanto gastar por dia até o fim do flight, a partir de hoje | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-daily-needed/) |
| [**NC Goal Calc**](nc-goal-calc/) | Relaciona verba, CPA e conversões: calcula o que falta | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-goal-calc/) |
| [**NC Sum Check**](nc-sum-check/) | Soma uma lista de valores e compara com um total esperado | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sum-check/) |
| [**NC Month Workdays**](nc-month-workdays/) | Conta dias úteis, sábados e domingos de cada mês | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-month-workdays/) |
| [**NC Flight Months**](nc-flight-months/) | Divide a verba de um flight por mês, proporcional aos dias | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-flight-months/) |
| [**NC Agenda**](nc-agenda/) | Monta horários de uma pauta a partir da duração de cada item | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-agenda/) |
| [**NC Money Format**](nc-money-format/) | Formata valores como moeda para relatórios | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-money-format/) |
| [**NC Speaking Time**](nc-speaking-time/) | Estima o tempo de fala de cada texto | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-speaking-time/) |
| [**NC Next Business Day**](nc-next-business-day/) | Acha o próximo dia útil (segunda a sexta) depois de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-next-business-day/) |
| [**NC Date Long PT**](nc-date-long-pt/) | Escreve datas por extenso em português | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-date-long-pt/) |
| [**NC Ellipsis Middle**](nc-ellipsis-middle/) | Encurta textos longos com reticências no meio | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-ellipsis-middle/) |
| [**NC Top N Summary**](nc-top-n-summary/) | Escreve uma frase com os N maiores itens e suas participações | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-top-n-summary/) |
| [**NC PP Delta**](nc-pp-delta/) | Mostra a diferença em pontos percentuais entre duas taxas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-pp-delta/) |
| [**NC Duration Sum**](nc-duration-sum/) | Soma durações em formatos mistos (1:30, 45, 2h15) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-duration-sum/) |
| [**NC Business Day Add**](nc-business-day-add/) | Soma ou subtrai dias úteis de uma data (prazos e SLAs) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-business-day-add/) |
| [**NC Reach Freq**](nc-reach-freq/) | Calcula frequência média a partir de impressões e alcance | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-reach-freq/) |
| [**NC Bid Adjust**](nc-bid-adjust/) | Aplica ajuste percentual em lances, com mínimo e máximo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-bid-adjust/) |
| [**NC Normalize Weights**](nc-normalize-weights/) | Converte pesos em percentuais que somam exatamente 100% | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-normalize-weights/) |
| [**NC Moving Average**](nc-moving-average/) | Calcula média móvel de uma série de números | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-moving-average/) |
| [**NC Pareto**](nc-pareto/) | Classifica itens em A, B e C pela participação acumulada (Pareto) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-pareto/) |
| [**NC Z Score**](nc-zscore/) | Calcula o z-score de cada valor e marca os atípicos | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-zscore/) |
| [**NC Growth Rate**](nc-growth-rate/) | Calcula a taxa de crescimento composta entre dois valores | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-growth-rate/) |
| [**NC Linear Forecast**](nc-linear-forecast/) | Projeta os próximos períodos de uma série por tendência linear | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-linear-forecast/) |
| [**NC Weekday Count**](nc-weekday-count/) | Conta quantas datas caem em cada dia da semana | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-weekday-count/) |
| [**NC Date Histogram**](nc-date-histogram/) | Conta datas por mês | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-date-histogram/) |
| [**NC Date Gaps**](nc-date-gaps/) | Acha os dias que faltam numa lista de datas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-date-gaps/) |
| [**NC Key Duplicates**](nc-key-duplicates/) | Acha linhas repetidas por uma chave composta de colunas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-key-duplicates/) |
| [**NC Range Compress**](nc-range-compress/) | Comprime números em faixas (1,2,3,5 vira 1-3, 5) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-range-compress/) |
| [**NC Weighted Average**](nc-weighted-average/) | Calcula média ponderada a partir de pares valor e peso | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-weighted-average/) |
| [**NC List To Sentence**](nc-list-to-sentence/) | Transforma uma lista em frase: A, B e C | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-list-to-sentence/) |
| [**NC Timezone Convert**](nc-timezone-convert/) | Converte horários de reunião entre fusos horários | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-timezone-convert/) |
| [**NC ICS Event**](nc-ics-event/) | Gera o texto de um arquivo .ics para convite de calendário | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-ics-event/) |
| [**NC Mailto Link**](nc-mailto-link/) | Monta um link mailto com destinatários, assunto e corpo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-mailto-link/) |
| [**NC WA Link**](nc-wa-link/) | Gera links de WhatsApp (wa.me) com mensagem pronta | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-wa-link/) |
| [**NC URL Display**](nc-url-display/) | Deixa URLs limpas para exibir (sem https, www e barra final) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-url-display/) |
| [**NC Link Builder**](nc-link-builder/) | Monta links em Markdown ou HTML a partir de texto e URL | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-link-builder/) |
| [**NC ASCII Table**](nc-ascii-table/) | Desenha uma tabela em texto alinhado para e-mails e chats | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-ascii-table/) |
| [**NC Name Parts**](nc-name-parts/) | Separa primeiro nome, último sobrenome e iniciais | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-name-parts/) |
| [**NC Greeting Line**](nc-greeting-line/) | Cria saudações personalizadas a partir de uma lista de nomes | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-greeting-line/) |
| [**NC Stars**](nc-stars/) | Transforma notas em estrelas (★★★☆☆) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-stars/) |
| [**NC ROAS**](nc-roas/) | Calcula ROAS e ROI a partir de receita e custo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-roas/) |
| [**NC Margin Markup**](nc-margin-markup/) | Calcula margem, markup e preço a partir de custo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-margin-markup/) |
| [**NC Installments**](nc-installments/) | Divide um valor em parcelas mensais com datas de vencimento | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-installments/) |
| [**NC Late Fee**](nc-late-fee/) | Calcula multa e juros de atraso com as taxas que você informar | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-late-fee/) |
| [**NC SLA Deadline**](nc-sla-deadline/) | Calcula o prazo de um SLA em horas úteis | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sla-deadline/) |
| [**NC Aging**](nc-aging/) | Classifica itens por idade (dias desde a abertura) em faixas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-aging/) |
| [**NC Threshold Flag**](nc-threshold-flag/) | Marca valores abaixo do mínimo ou acima do máximo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-threshold-flag/) |
| [**NC Bucket Histogram**](nc-bucket-histogram/) | Agrupa números em faixas e mostra a contagem de cada uma | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-bucket-histogram/) |
| [**NC Percentiles**](nc-percentiles/) | Calcula percentis (P50, P90, P95...) de uma lista de números | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-percentiles/) |
| [**NC Correlation**](nc-correlation/) | Calcula a correlação de Pearson entre duas colunas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-correlation/) |
| [**NC Cumulative By Date**](nc-cumulative-by-date/) | Soma valores por data e mostra o acumulado ao longo do tempo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-cumulative-by-date/) |
| [**NC Period Over Period**](nc-period-over-period/) | Calcula a variação percentual de cada período contra o anterior | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-period-over-period/) |
| [**NC Index 100**](nc-index-100/) | Converte uma série em índice com base 100 | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-index-100/) |
| [**NC Rank Values**](nc-rank-values/) | Mostra a posição de cada valor num ranking, com empates | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-rank-values/) |
| [**NC vCPM**](nc-vcpm/) | Calcula o vCPM a partir do CPM e da viewability | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-vcpm/) |
| [**NC Minutes Template**](nc-minutes-template/) | Monta o esqueleto de uma ata de reunião | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-minutes-template/) |
| [**NC Recap Email**](nc-recap-email/) | Monta um e-mail de resumo pós-reunião | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-recap-email/) |
| [**NC Out Of Office**](nc-out-of-office/) | Gera a mensagem de resposta automática de ausência | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-out-of-office/) |
| [**NC Date Range Text**](nc-date-range-text/) | Escreve períodos por extenso: de 21 a 27 de dezembro de 2026 | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-date-range-text/) |
| [**NC Emoji Bullets**](nc-emoji-bullets/) | Coloca marcadores com emoji no começo de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-emoji-bullets/) |
| [**NC Countdown Text**](nc-countdown-text/) | Escreve frases de contagem regressiva para eventos | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-countdown-text/) |
| [**NC Medals**](nc-medals/) | Ranqueia itens com medalhas para os três primeiros | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-medals/) |
| [**NC Trend Arrow**](nc-trend-arrow/) | Mostra setas de tendência com cor de bom ou ruim | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-trend-arrow/) |
| [**NC Sparkline**](nc-sparkline/) | Desenha um mini gráfico de linha em texto | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sparkline/) |
| [**NC Highlights Text**](nc-highlights-text/) | Escreve os destaques de uma lista: maior, menor, média e total | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-highlights-text/) |
| [**NC Title Case EN**](nc-title-case-en/) | Aplica Title Case em inglês (artigos e preposições em minúscula) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-title-case-en/) |
| [**NC Sentence Case**](nc-sentence-case/) | Deixa só a primeira letra maiúscula, preservando siglas curtas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sentence-case/) |
| [**NC Text Stats**](nc-text-stats/) | Conta palavras, frases e tempo de leitura de cada texto | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-text-stats/) |
| [**NC Signature Block**](nc-signature-block/) | Monta um bloco de assinatura de e-mail | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-signature-block/) |
| [**NC Meeting Invite Text**](nc-meeting-invite-text/) | Escreve o texto de um convite de reunião com data por extenso | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-meeting-invite-text/) |
| [**NC Max CPC**](nc-max-cpc/) | Calcula o CPC máximo para bater um CPA alvo, dada a taxa de conversão | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-max-cpc/) |
| [**NC Breakeven ROAS**](nc-breakeven-roas/) | Calcula o ROAS de equilíbrio a partir da margem | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-breakeven-roas/) |
| [**NC Weekly Rollup**](nc-weekly-rollup/) | Soma valores por semana (segunda a domingo) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-weekly-rollup/) |
| [**NC Monthly Rollup**](nc-monthly-rollup/) | Soma valores por mês e mostra a média por lançamento | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-monthly-rollup/) |
| [**NC Weekday Average**](nc-weekday-average/) | Calcula a média dos valores por dia da semana | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-weekday-average/) |
| [**NC Round Multiple**](nc-round-multiple/) | Arredonda valores para o múltiplo mais próximo (5, 10, 50...) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-round-multiple/) |
| [**NC Tiered Fee**](nc-tiered-fee/) | Calcula uma taxa escalonada por faixas de valor | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-tiered-fee/) |
| [**NC Percent Of**](nc-percent-of/) | Calcula X% de um valor, com acréscimo ou desconto | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-percent-of/) |
| [**NC Discount**](nc-discount/) | Calcula preço final com desconto ou o desconto entre dois preços | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-discount/) |
| [**NC Compound**](nc-compound/) | Calcula montante com juros compostos | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-compound/) |
| [**NC Placeholder Check**](nc-placeholder-check/) | Acha células vazias ou preenchidas com marcadores como N/A, TBD e - | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-placeholder-check/) |
| [**NC Date Validate**](nc-date-validate/) | Valida datas e converte para AAAA-MM-DD, avisando de ambiguidades | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-date-validate/) |
| [**NC Grid Profile**](nc-grid-profile/) | Perfila cada coluna de uma grade: preenchidas, vazias, distintas e numéricas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-grid-profile/) |
| [**NC Column Compare**](nc-column-compare/) | Compara duas colunas de uma grade linha a linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-column-compare/) |
| [**NC Quarter Dates**](nc-quarter-dates/) | Mostra início, fim e dias de cada trimestre | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-quarter-dates/) |
| [**NC Type Detect**](nc-type-detect/) | Detecta o tipo de cada valor: inteiro, decimal, data, e-mail, URL, booleano ou texto | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-type-detect/) |
| [**NC QA Format**](nc-qa-format/) | Formata perguntas e respostas (P: e R:) em blocos numerados | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-qa-format/) |
| [**NC Before After**](nc-before-after/) | Formata pares antes e depois como lista de mudanças | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-before-after/) |
| [**NC Pros Cons**](nc-pros-cons/) | Separa prós (+) e contras (−) em duas listas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-pros-cons/) |
| [**NC SWOT Format**](nc-swot-format/) | Organiza itens de uma matriz SWOT em quatro grupos | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-swot-format/) |
| [**NC Glossary Format**](nc-glossary-format/) | Formata glossários a partir de linhas termo = definição | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-glossary-format/) |
| [**NC Group Prefix**](nc-group-prefix/) | Agrupa linhas pelo prefixo antes de ":" e gera títulos com listas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-group-prefix/) |
| [**NC Outline Numbering**](nc-outline-numbering/) | Numera tópicos hierárquicos pela indentação (1., 1.1, 1.2) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-outline-numbering/) |
| [**NC Poll Format**](nc-poll-format/) | Formata uma enquete com opções em letras de emoji | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-poll-format/) |
| [**NC Checklist Progress**](nc-checklist-progress/) | Calcula o progresso de uma checklist em Markdown | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-checklist-progress/) |
| [**NC Mentions Tags**](nc-mentions-tags/) | Extrai @menções e #hashtags de um texto, com contagem | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-mentions-tags/) |
| [**NC Extract Contacts**](nc-extract-contacts/) | Extrai e-mails e URLs de um texto livre | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-extract-contacts/) |
| [**NC Redact Contacts**](nc-redact-contacts/) | Mascara e-mails e telefones antes de compartilhar um texto | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-redact-contacts/) |
| [**NC Time Ago**](nc-time-ago/) | Escreve datas de forma relativa: há 3 dias, há 2 meses | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-time-ago/) |
| [**NC KV Split**](nc-kv-split/) | Separa linhas chave: valor (ou chave=valor) em duas partes | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-kv-split/) |
| [**NC KV JSON**](nc-kv-json/) | Converte linhas chave: valor em um objeto JSON | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-kv-json/) |
| [**NC Min Max Norm**](nc-min-max-norm/) | Normaliza números para a escala de 0 a 1 | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-min-max-norm/) |
| [**NC Diff Consecutive**](nc-diff-consecutive/) | Calcula a diferença entre cada número e o anterior | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-diff-consecutive/) |
| [**NC Running Total**](nc-running-total/) | Mostra o total acumulado linha a linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-running-total/) |
| [**NC Top Bottom**](nc-top-bottom/) | Lista os N maiores e os N menores números | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-top-bottom/) |
| [**NC Median Mode**](nc-median-mode/) | Calcula mediana, moda e média | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-median-mode/) |
| [**NC Variance Std**](nc-variance-std/) | Calcula variância, desvio padrão e coeficiente de variação | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-variance-std/) |
| [**NC IQR Filter**](nc-iqr-filter/) | Marca valores fora da faixa de Tukey (IQR) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-iqr-filter/) |
| [**NC Sign Split**](nc-sign-split/) | Soma separadamente positivos e negativos | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sign-split/) |
| [**NC Days Until**](nc-days-until/) | Conta os dias entre hoje e cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-days-until/) |
| [**NC Age Years**](nc-age-years/) | Calcula anos completos entre cada data e hoje | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-age-years/) |
| [**NC Week Number**](nc-week-number/) | Mostra a semana ISO e o dia da semana de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-week-number/) |
| [**NC Day Of Year**](nc-day-of-year/) | Mostra o dia do ano e quantos dias faltam para o fim | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-day-of-year/) |
| [**NC Bullets To Numbered**](nc-bullets-to-numbered/) | Troca marcadores (-, *, •) por numeração | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-bullets-to-numbered/) |
| [**NC Indent Lines**](nc-indent-lines/) | Adiciona ou remove indentação em cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-indent-lines/) |
| [**NC Markdown Links**](nc-markdown-links/) | Converte linhas texto | url em links Markdown | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-markdown-links/) |
| [**NC HTML List**](nc-html-list/) | Converte linhas em lista HTML (ul ou ol) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-html-list/) |
| [**NC Quote Lines**](nc-quote-lines/) | Coloca cada linha como citação (> ) ou remove a citação | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-quote-lines/) |
| [**NC Dedupe Consecutive**](nc-dedupe-consecutive/) | Remove linhas repetidas que aparecem em sequência | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-dedupe-consecutive/) |
| [**NC Phone Format BR**](nc-phone-format-br/) | Formata telefones brasileiros como (11) 91234-5678 | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-phone-format-br/) |
| [**NC CEP Format**](nc-cep-format/) | Formata CEPs como 01310-100 | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-cep-format/) |
| [**NC Doc Mask BR**](nc-doc-mask-br/) | Aplica máscara de CPF ou CNPJ conforme a quantidade de dígitos | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-doc-mask-br/) |
| [**NC Cost Per Unit**](nc-cost-per-unit/) | Calcula o custo por unidade a partir do custo total e da quantidade | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-cost-per-unit/) |
| [**NC Days In Month**](nc-days-in-month/) | Mostra quantos dias tem o mês de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-days-in-month/) |
| [**NC Leap Year**](nc-leap-year/) | Diz se cada ano é bissexto | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-leap-year/) |
| [**NC Fiscal Quarter**](nc-fiscal-quarter/) | Mostra trimestre e semestre de cada data, com mês de início do ano configurável | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-fiscal-quarter/) |
| [**NC Date Sort**](nc-date-sort/) | Ordena datas da mais antiga para a mais recente, ou o contrário | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-date-sort/) |
| [**NC Date Min Max**](nc-date-min-max/) | Acha a primeira data, a última e o intervalo entre elas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-date-min-max/) |
| [**NC Count By Value**](nc-count-by-value/) | Conta quantas vezes cada valor aparece | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-count-by-value/) |
| [**NC Numbers Sort**](nc-numbers-sort/) | Ordena números do menor para o maior, ou o contrário | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-numbers-sort/) |
| [**NC Clamp**](nc-clamp/) | Limita números a um mínimo e a um máximo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-clamp/) |
| [**NC Ratio Simplify**](nc-ratio-simplify/) | Simplifica proporções como 1920:1080 para 16:9 | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-ratio-simplify/) |
| [**NC GCD LCM**](nc-gcd-lcm/) | Calcula o MDC e o MMC de uma lista de inteiros | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-gcd-lcm/) |
| [**NC Slug To Title**](nc-slug-to-title/) | Transforma slugs e nomes com _ ou - em títulos legíveis | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-slug-to-title/) |
| [**NC Bold Keywords**](nc-bold-keywords/) | Coloca palavras-chave em negrito (Markdown) dentro de textos | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-bold-keywords/) |
| [**NC Line Numbers**](nc-line-numbers/) | Adiciona número no começo de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-line-numbers/) |
| [**NC Sort By Length**](nc-sort-by-length/) | Ordena linhas pelo tamanho | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sort-by-length/) |
| [**NC Split To Lines**](nc-split-to-lines/) | Quebra cada linha em várias, usando um separador | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-split-to-lines/) |
| [**NC Status Emoji**](nc-status-emoji/) | Troca palavras de status por emoji (ok, atenção, erro...) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-status-emoji/) |
| [**NC CAGR**](nc-cagr/) | Calcula a taxa de crescimento composta (CAGR) entre dois valores | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-cagr/) |
| [**NC Payback**](nc-payback/) | Calcula em quantos períodos um investimento se paga | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-payback/) |
| [**NC NPV**](nc-npv/) | Calcula o valor presente líquido (VPL) de um fluxo de caixa | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-npv/) |
| [**NC Rule Of Three**](nc-rule-of-three/) | Resolve regra de três simples | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-rule-of-three/) |
| [**NC Unit Price Compare**](nc-unit-price-compare/) | Compara preço por unidade e aponta a opção mais barata | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-unit-price-compare/) |
| [**NC Moving Sum**](nc-moving-sum/) | Calcula a soma móvel em janelas de N valores | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-moving-sum/) |
| [**NC Cumulative Percent**](nc-cumulative-percent/) | Mostra o percentual de cada valor e o acumulado | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-cumulative-percent/) |
| [**NC Next Weekday**](nc-next-weekday/) | Acha a próxima ocorrência de um dia da semana a partir de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-next-weekday/) |
| [**NC Time Range Text**](nc-time-range-text/) | Escreve intervalos de horário por extenso (das 14h às 15h30) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-time-range-text/) |
| [**NC Hour Text**](nc-hour-text/) | Converte horários 14:30 em 14h30 | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-hour-text/) |
| [**NC Weekday Name**](nc-weekday-name/) | Escreve o dia da semana de cada data por extenso | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-weekday-name/) |
| [**NC Percent Text**](nc-percent-text/) | Converte frações (0,256) e percentuais em texto padrão pt-BR | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-percent-text/) |
| [**NC Stamp Lines**](nc-stamp-lines/) | Coloca a data de hoje no começo de cada linha (log de anotações) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-stamp-lines/) |
| [**NC Numbered To Bullets**](nc-numbered-to-bullets/) | Troca numeração (1., 2) por marcadores | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-numbered-to-bullets/) |
| [**NC Trim Punct**](nc-trim-punct/) | Remove pontuação do fim das linhas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-trim-punct/) |
| [**NC CSV To Bullets**](nc-csv-to-bullets/) | Transforma cada linha com itens separados por vírgula em uma lista de marcadores | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-csv-to-bullets/) |
| [**NC Break Even Units**](nc-break-even-units/) | Calcula quantas unidades são necessárias para cobrir os custos | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-break-even-units/) |
| [**NC Percent Rank**](nc-percent-rank/) | Mostra a posição percentual de cada valor dentro da lista | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-percent-rank/) |
| [**NC Range Stats**](nc-range-stats/) | Mostra mínimo, máximo, amplitude e soma de uma lista | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-range-stats/) |
| [**NC Group Aggregate**](nc-group-aggregate/) | Agrega valores por chave: soma, média, máximo, mínimo ou contagem | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-group-aggregate/) |
| [**NC Time Between**](nc-time-between/) | Calcula a duração entre dois horários | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-time-between/) |
| [**NC Time Add**](nc-time-add/) | Soma ou subtrai minutos de um horário | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-time-add/) |
| [**NC Extract Numbers**](nc-extract-numbers/) | Extrai todos os números de um texto livre | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-extract-numbers/) |
| [**NC Extract Dates**](nc-extract-dates/) | Extrai datas DD/MM/AAAA e AAAA-MM-DD de um texto livre | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-extract-dates/) |
| [**NC Wrap Quotes**](nc-wrap-quotes/) | Envolve cada linha com aspas ou outro caractere | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-wrap-quotes/) |
| [**NC Remove Numbering**](nc-remove-numbering/) | Remove numeração e marcadores do começo das linhas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-remove-numbering/) |
| [**NC Capitalize Lines**](nc-capitalize-lines/) | Coloca a primeira letra de cada linha em maiúscula | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-capitalize-lines/) |
| [**NC Char Limit Check**](nc-char-limit-check/) | Confere se cada linha cabe em um limite de caracteres | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-char-limit-check/) |
| [**NC MD To WhatsApp**](nc-md-to-whatsapp/) | Converte negrito e itálico do Markdown para o formato do WhatsApp | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-md-to-whatsapp/) |
| [**NC MD To Plain**](nc-md-to-plain/) | Remove a formatação Markdown e deixa só o texto | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-md-to-plain/) |
| [**NC Running Max**](nc-running-max/) | Mostra o maior valor visto até cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-running-max/) |
| [**NC Dense Rank**](nc-dense-rank/) | Classifica valores com ranking denso (sem pular posições após empate) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-dense-rank/) |
| [**NC Quartile Label**](nc-quartile-label/) | Classifica cada valor em Q1, Q2, Q3 ou Q4 | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-quartile-label/) |
| [**NC Sum Columns**](nc-sum-columns/) | Soma cada coluna de uma grade numérica | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sum-columns/) |
| [**NC Hours To Decimal**](nc-hours-to-decimal/) | Converte horas HH:MM em horas decimais, e o contrário | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-hours-to-decimal/) |
| [**NC Abs Values**](nc-abs-values/) | Mostra o valor absoluto e o sinal de cada número | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-abs-values/) |
| [**NC Truncate Chars**](nc-truncate-chars/) | Corta textos em um limite de caracteres sem quebrar palavras | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-truncate-chars/) |
| [**NC Remove Emoji**](nc-remove-emoji/) | Remove emojis de textos | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-remove-emoji/) |
| [**NC Plural PT**](nc-plural-pt/) | Escolhe singular ou plural conforme a quantidade | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-plural-pt/) |
| [**NC Signed Number**](nc-signed-number/) | Formata números com sinal explícito (+5, −3) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-signed-number/) |
| [**NC Extract Brackets**](nc-extract-brackets/) | Extrai o que está entre colchetes ou parênteses | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-extract-brackets/) |
| [**NC Words Per Line**](nc-words-per-line/) | Conta palavras e caracteres de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-words-per-line/) |
| [**NC Words Flip**](nc-words-flip/) | Inverte a ordem das palavras de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-words-flip/) |
| [**NC eCPM From CPC**](nc-ecpm-from-cpc/) | Converte CPC e CTR em eCPM | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-ecpm-from-cpc/) |
| [**NC CPC From CPM**](nc-cpc-from-cpm/) | Converte CPM e CTR em CPC efetivo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-cpc-from-cpm/) |
| [**NC Days To Spend**](nc-days-to-spend/) | Calcula em quantos dias um orçamento acaba dado o gasto diário | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-days-to-spend/) |
| [**NC CVR Calc**](nc-cvr-calc/) | Calcula taxa de conversão a partir de conversões e cliques (ou sessões) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-cvr-calc/) |
| [**NC AOV Calc**](nc-aov-calc/) | Calcula ticket médio (receita ÷ pedidos) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-aov-calc/) |
| [**NC CTR Lift**](nc-ctr-lift/) | Calcula o ganho relativo de uma variante sobre a base | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-ctr-lift/) |
| [**NC Split Camel**](nc-split-camel/) | Separa palavras de camelCase e PascalCase | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-split-camel/) |
| [**NC To Camel Case**](nc-to-camel-case/) | Converte frases em camelCase ou PascalCase | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-to-camel-case/) |
| [**NC Smart Quotes**](nc-smart-quotes/) | Troca aspas retas por aspas tipográficas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-smart-quotes/) |
| [**NC Normalize Punct**](nc-normalize-punct/) | Padroniza travessões, reticências e espaços especiais | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-normalize-punct/) |
| [**NC And Symbol**](nc-and-symbol/) | Troca & por "e" (ou "and") e vice-versa | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-and-symbol/) |
| [**NC Share Of Two**](nc-share-of-two/) | Mostra a participação percentual de cada um de dois valores | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-share-of-two/) |
| [**NC Split Pct**](nc-split-pct/) | Divide um valor em duas partes por percentual | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-split-pct/) |
| [**NC Weeks Between**](nc-weeks-between/) | Calcula semanas entre duas datas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-weeks-between/) |
| [**NC Months Between**](nc-months-between/) | Calcula meses entre duas datas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-months-between/) |
| [**NC Days Since**](nc-days-since/) | Conta dias desde cada data até hoje | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-days-since/) |
| [**NC Missing Numbers**](nc-missing-numbers/) | Acha números faltando em uma sequência de inteiros | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-missing-numbers/) |
| [**NC Wrap Words**](nc-wrap-words/) | Quebra cada linha a cada N palavras | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-wrap-words/) |
| [**NC Emoji Numbers**](nc-emoji-numbers/) | Troca dígitos por emojis numéricos (1️⃣ 2️⃣ 3️⃣) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-emoji-numbers/) |
| [**NC First Sentence**](nc-first-sentence/) | Extrai a primeira frase de cada texto | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-first-sentence/) |
| [**NC Sum If Contains**](nc-sum-if-contains/) | Soma os valores das linhas que contêm um texto | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sum-if-contains/) |
| [**NC Count Matches**](nc-count-matches/) | Conta quantas linhas contêm cada termo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-count-matches/) |
| [**NC Avg Per Day**](nc-avg-per-day/) | Calcula a média diária de um total em um período | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-avg-per-day/) |
| [**NC Run Rate**](nc-run-rate/) | Projeta o gasto do período com base no ritmo atual | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-run-rate/) |
| [**NC Moving Median**](nc-moving-median/) | Calcula a mediana móvel em janelas de N valores | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-moving-median/) |
| [**NC EWMA**](nc-ewma/) | Suaviza uma série com média móvel exponencial | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-ewma/) |
| [**NC Lag Values**](nc-lag-values/) | Desloca uma série N linhas para baixo (valor anterior ao lado) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-lag-values/) |
| [**NC Lines To JSON Array**](nc-lines-to-json-array/) | Converte linhas em um array JSON de textos | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-lines-to-json-array/) |
| [**NC JSON Array To Lines**](nc-json-array-to-lines/) | Converte um array JSON em uma linha por item | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-json-array-to-lines/) |
| [**NC Header Clean**](nc-header-clean/) | Padroniza nomes de colunas (minúsculas, sem acento, com _) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-header-clean/) |
| [**NC Center Lines**](nc-center-lines/) | Centraliza textos em uma largura de caracteres | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-center-lines/) |
| [**NC Natural Sort**](nc-natural-sort/) | Ordena linhas em ordem natural (item2 antes de item10) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-natural-sort/) |
| [**NC Epoch Convert**](nc-epoch-convert/) | Converte timestamp Unix em data e hora, e o contrário | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-epoch-convert/) |
| [**NC Excel Serial**](nc-excel-serial/) | Converte número serial do Excel em data, e o contrário | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-excel-serial/) |
| [**NC Excel Col**](nc-excel-col/) | Converte letra de coluna do Excel em número, e o contrário | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-excel-col/) |
| [**NC Geo Harmonic Mean**](nc-geo-harmonic-mean/) | Calcula média geométrica e harmônica | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-geo-harmonic-mean/) |
| [**NC Acronym Phrase**](nc-acronym-phrase/) | Gera siglas a partir de frases (Cost Per Click → CPC) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-acronym-phrase/) |
| [**NC Number Words EN**](nc-number-words-en/) | Escreve números inteiros por extenso em inglês | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-number-words-en/) |
| [**NC Placeholder Text**](nc-placeholder-text/) | Gera texto de preenchimento para testar layouts | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-placeholder-text/) |
| [**NC Dedupe Words**](nc-dedupe-words/) | Remove palavras repetidas dentro de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-dedupe-words/) |
| [**NC Count Char**](nc-count-char/) | Conta quantas vezes um caractere ou texto aparece em cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-count-char/) |
| [**NC Hours Between Dates**](nc-hours-between-dates/) | Calcula horas entre duas datas com hora | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-hours-between-dates/) |
| [**NC Cumulative Count**](nc-cumulative-count/) | Numera as ocorrências de cada valor (1ª, 2ª, 3ª vez...) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-cumulative-count/) |
| [**NC First Occurrence**](nc-first-occurrence/) | Marca cada linha como primeira ocorrência ou repetida | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-first-occurrence/) |
| [**NC Inverse Percent**](nc-inverse-percent/) | Descobre o valor original antes de um acréscimo ou desconto percentual | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-inverse-percent/) |
| [**NC Tax From Gross**](nc-tax-from-gross/) | Separa valor líquido e imposto de um valor bruto, dada a alíquota | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-tax-from-gross/) |
| [**NC Margin From Price**](nc-margin-from-price/) | Calcula margem e markup a partir de preço de venda e custo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-margin-from-price/) |
| [**NC Interest Simple**](nc-interest-simple/) | Calcula juros simples | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-interest-simple/) |
| [**NC Date In Range**](nc-date-in-range/) | Confere se cada data está dentro de um período | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-date-in-range/) |
| [**NC Date Clamp**](nc-date-clamp/) | Limita datas a um período (ajusta para o início ou o fim) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-date-clamp/) |
| [**NC Emails From Names**](nc-emails-from-names/) | Monta endereços de e-mail a partir de nomes e um domínio | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-emails-from-names/) |
| [**NC Username From Name**](nc-username-from-name/) | Gera nomes de usuário a partir de nomes completos | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-username-from-name/) |
| [**NC Split Name Email**](nc-split-name-email/) | Separa "Nome <email>" em nome e e-mail | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-split-name-email/) |
| [**NC Checklist From Lines**](nc-checklist-from-lines/) | Transforma linhas em checklist Markdown | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-checklist-from-lines/) |
| [**NC Attainment**](nc-attainment/) | Calcula o percentual da meta atingido | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-attainment/) |
| [**NC Over Under**](nc-over-under/) | Mostra a diferença entre realizado e meta, em valor e percentual | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-over-under/) |
| [**NC Tax Add**](nc-tax-add/) | Soma uma alíquota a cada valor | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-tax-add/) |
| [**NC Scale Values**](nc-scale-values/) | Multiplica todos os valores por um fator | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-scale-values/) |
| [**NC Offset Values**](nc-offset-values/) | Soma uma constante a todos os valores | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-offset-values/) |
| [**NC Floor Ceil**](nc-floor-ceil/) | Arredonda para baixo, para cima, trunca ou arredonda | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-floor-ceil/) |
| [**NC Round Even**](nc-round-even/) | Arredonda no estilo contábil (metade vai para o par) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-round-even/) |
| [**NC Power Values**](nc-power-values/) | Eleva cada valor a uma potência | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-power-values/) |
| [**NC Log Values**](nc-log-values/) | Calcula logaritmo natural, base 10 ou base 2 | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-log-values/) |
| [**NC Sqrt Values**](nc-sqrt-values/) | Calcula raiz quadrada de cada valor | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sqrt-values/) |
| [**NC Sci Format**](nc-sci-format/) | Converte números para notação científica | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sci-format/) |
| [**NC Prime Check**](nc-prime-check/) | Diz se cada inteiro é primo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-prime-check/) |
| [**NC Weekend Flag**](nc-weekend-flag/) | Marca cada data como dia útil ou fim de semana | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-weekend-flag/) |
| [**NC Quarter End**](nc-quarter-end/) | Mostra o último dia do trimestre de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-quarter-end/) |
| [**NC Year Progress**](nc-year-progress/) | Mostra quanto do ano já passou em cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-year-progress/) |
| [**NC Date Add Months**](nc-date-add-months/) | Soma ou subtrai meses de cada data, ajustando o fim do mês | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-date-add-months/) |
| [**NC Date Swap DM**](nc-date-swap-dm/) | Troca dia e mês em datas (DD/MM ↔ MM/DD) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-date-swap-dm/) |
| [**NC Date Compact**](nc-date-compact/) | Converte datas para AAAAMMDD | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-date-compact/) |
| [**NC YYYYMMDD Parse**](nc-yyyymmdd-parse/) | Converte AAAAMMDD para DD/MM/AAAA | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-yyyymmdd-parse/) |
| [**NC Alternate Case**](nc-alternate-case/) | Alterna maiúsculas e minúsculas letra a letra | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-alternate-case/) |
| [**NC Mirror Text**](nc-mirror-text/) | Escreve cada linha de trás para frente (letra a letra) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-mirror-text/) |
| [**NC Underline Text**](nc-underline-text/) | Coloca uma linha de = ou - sob cada título | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-underline-text/) |
| [**NC Sentence End**](nc-sentence-end/) | Garante pontuação final em cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sentence-end/) |
| [**NC Remove Digits**](nc-remove-digits/) | Remove todos os números do texto | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-remove-digits/) |
| [**NC Keep Digits**](nc-keep-digits/) | Mantém só os dígitos de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-keep-digits/) |
| [**NC Keep Letters**](nc-keep-letters/) | Mantém só letras (e espaços) de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-keep-letters/) |
| [**NC First Number**](nc-first-number/) | Extrai o primeiro número de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-first-number/) |
| [**NC Text Between**](nc-text-between/) | Extrai o texto entre dois marcadores | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-text-between/) |
| [**NC Replace Pairs**](nc-replace-pairs/) | Troca vários textos de uma vez (busca=>troca) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-replace-pairs/) |
| [**NC Wrap Tag**](nc-wrap-tag/) | Envolve cada linha em uma tag HTML | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-wrap-tag/) |
| [**NC Case Convert**](nc-case-convert/) | Converte entre snake, kebab, camel, constante e título | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-case-convert/) |
| [**NC Seconds To HMS**](nc-seconds-to-hms/) | Converte segundos em HH:MM:SS | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-seconds-to-hms/) |
| [**NC HMS To Seconds**](nc-hms-to-seconds/) | Converte HH:MM:SS (ou MM:SS) em segundos | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-hms-to-seconds/) |
| [**NC Minutes To Hours**](nc-minutes-to-hours/) | Converte minutos em horas e minutos | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-minutes-to-hours/) |
| [**NC Temperature**](nc-temperature/) | Converte entre Celsius e Fahrenheit | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-temperature/) |
| [**NC Distance Units**](nc-distance-units/) | Converte entre quilômetros e milhas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-distance-units/) |
| [**NC Weight Units**](nc-weight-units/) | Converte entre quilos e libras | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-weight-units/) |
| [**NC PX REM**](nc-px-rem/) | Converte entre px e rem | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-px-rem/) |
| [**NC Ratio Percent**](nc-ratio-percent/) | Calcula a razão a ÷ b em percentual | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-ratio-percent/) |
| [**NC Reciprocal**](nc-reciprocal/) | Calcula o inverso (1 ÷ x) de cada valor | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-reciprocal/) |
| [**NC Days To Weeks**](nc-days-to-weeks/) | Converte dias em semanas e dias | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-days-to-weeks/) |
| [**NC Days To YMD**](nc-days-to-ymd/) | Converte dias em anos, meses e dias aproximados | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-days-to-ymd/) |
| [**NC Next Month Start**](nc-next-month-start/) | Mostra o primeiro dia do mês seguinte a cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-next-month-start/) |
| [**NC Prev Month End**](nc-prev-month-end/) | Mostra o último dia do mês anterior a cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-prev-month-end/) |
| [**NC Week Bounds**](nc-week-bounds/) | Mostra segunda e domingo da semana de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-week-bounds/) |
| [**NC Trim Prefix**](nc-trim-prefix/) | Remove um prefixo do começo de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-trim-prefix/) |
| [**NC Trim Suffix**](nc-trim-suffix/) | Remove um sufixo do fim de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-trim-suffix/) |
| [**NC Left Chars**](nc-left-chars/) | Mantém os N primeiros caracteres de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-left-chars/) |
| [**NC Right Chars**](nc-right-chars/) | Mantém os N últimos caracteres de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-right-chars/) |
| [**NC Remove Between**](nc-remove-between/) | Remove trechos entre dois marcadores, inclusive os marcadores | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-remove-between/) |
| [**NC Ensure Prefix**](nc-ensure-prefix/) | Garante um prefixo em cada linha, sem duplicar | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-ensure-prefix/) |
| [**NC Ensure Suffix**](nc-ensure-suffix/) | Garante um sufixo em cada linha, sem duplicar | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-ensure-suffix/) |
| [**NC Lowercase First**](nc-lowercase-first/) | Coloca a primeira letra de cada linha em minúscula | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-lowercase-first/) |
| [**NC Upper Words**](nc-upper-words/) | Coloca siglas em maiúsculas dentro dos textos | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-upper-words/) |
| [**NC URL Host**](nc-url-host/) | Extrai o domínio (host) de cada URL | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-url-host/) |
| [**NC URL Path**](nc-url-path/) | Extrai o caminho de cada URL | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-url-path/) |
| [**NC URL Query Keys**](nc-url-query-keys/) | Lista os nomes dos parâmetros de cada URL | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-url-query-keys/) |
| [**NC Email User**](nc-email-user/) | Extrai a parte antes do @ de cada e-mail | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-email-user/) |
| [**NC File Ext**](nc-file-ext/) | Extrai a extensão de cada nome de arquivo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-file-ext/) |
| [**NC File Basename**](nc-file-basename/) | Mostra o nome do arquivo sem pasta e sem extensão | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-file-basename/) |
| [**NC Path Last**](nc-path-last/) | Mostra o último trecho de cada caminho | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-path-last/) |
| [**NC Percent Diff**](nc-percent-diff/) | Calcula a variação percentual entre dois valores (antes depois) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-percent-diff/) |
| [**NC Avg Line**](nc-avg-line/) | Calcula a média dos números de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-avg-line/) |
| [**NC Sum Line**](nc-sum-line/) | Soma os números de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sum-line/) |
| [**NC Max Line**](nc-max-line/) | Mostra o maior número de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-max-line/) |
| [**NC Min Line**](nc-min-line/) | Mostra o menor número de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-min-line/) |
| [**NC Count Numbers**](nc-count-numbers/) | Conta quantos números há em cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-count-numbers/) |
| [**NC Round Thousands**](nc-round-thousands/) | Arredonda valores para o milhar mais próximo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-round-thousands/) |
| [**NC BRL Format**](nc-brl-format/) | Formata números como moeda brasileira (R$) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-brl-format/) |
| [**NC Percent Format**](nc-percent-format/) | Formata decimais como percentual (0,25 vira 25%) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-percent-format/) |
| [**NC Days Left Month**](nc-days-left-month/) | Mostra quantos dias faltam até o fim do mês de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-days-left-month/) |
| [**NC Days Left Year**](nc-days-left-year/) | Mostra quantos dias faltam até 31/12 de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-days-left-year/) |
| [**NC Month Name**](nc-month-name/) | Mostra o nome do mês de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-month-name/) |
| [**NC Quarter Of Date**](nc-quarter-of-date/) | Mostra o trimestre (T1 a T4) de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-quarter-of-date/) |
| [**NC Semester Of Date**](nc-semester-of-date/) | Mostra o semestre (S1 ou S2) de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-semester-of-date/) |
| [**NC YYYY MM**](nc-yyyy-mm/) | Converte datas para o formato AAAA-MM | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-yyyy-mm/) |
| [**NC First Of Month**](nc-first-of-month/) | Mostra o primeiro dia do mês de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-first-of-month/) |
| [**NC Last Of Month**](nc-last-of-month/) | Mostra o último dia do mês de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-last-of-month/) |
| [**NC Title Case PT**](nc-title-case-pt/) | Coloca cada palavra com inicial maiúscula, mantendo "de", "da", "do" em minúsculas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-title-case-pt/) |
| [**NC Dash To Space**](nc-dash-to-space/) | Troca hífens por espaços | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-dash-to-space/) |
| [**NC Space To Dash**](nc-space-to-dash/) | Troca espaços por hífens | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-space-to-dash/) |
| [**NC Space To Underscore**](nc-space-to-underscore/) | Troca espaços por underscores | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-space-to-underscore/) |
| [**NC Remove Parentheses**](nc-remove-parentheses/) | Remove parênteses e o texto dentro deles | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-remove-parentheses/) |
| [**NC Extract Hashtags**](nc-extract-hashtags/) | Extrai as hashtags de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-extract-hashtags/) |
| [**NC First Word**](nc-first-word/) | Extrai a primeira palavra de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-first-word/) |
| [**NC Last Word**](nc-last-word/) | Extrai a última palavra de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-last-word/) |
| [**NC Word Count Line**](nc-word-count-line/) | Conta as palavras de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-word-count-line/) |
| [**NC Char Count Line**](nc-char-count-line/) | Conta os caracteres de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-char-count-line/) |
| [**NC Repeat Text**](nc-repeat-text/) | Repete cada linha N vezes com separador | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-repeat-text/) |
| [**NC Pad Left**](nc-pad-left/) | Completa cada linha à esquerda até um tamanho | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-pad-left/) |
| [**NC Pad Right**](nc-pad-right/) | Completa cada linha à direita até um tamanho | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-pad-right/) |
| [**NC Double**](nc-double/) | Dobra cada valor | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-double/) |
| [**NC Half**](nc-half/) | Divide cada valor por dois | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-half/) |
| [**NC Square**](nc-square/) | Eleva cada valor ao quadrado | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-square/) |
| [**NC Cube**](nc-cube/) | Eleva cada valor ao cubo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-cube/) |
| [**NC Negate**](nc-negate/) | Inverte o sinal de cada valor | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-negate/) |
| [**NC Is Even**](nc-is-even/) | Diz se cada inteiro é par ou ímpar | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-is-even/) |
| [**NC Factorial**](nc-factorial/) | Calcula o fatorial de cada inteiro (até 170) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-factorial/) |
| [**NC Fibonacci**](nc-fibonacci/) | Mostra o N-ésimo número de Fibonacci | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-fibonacci/) |
| [**NC Binary**](nc-binary/) | Converte inteiros para binário | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-binary/) |
| [**NC Hex**](nc-hex/) | Converte inteiros para hexadecimal | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-hex/) |
| [**NC Percent Of 100**](nc-percent-of-100/) | Mostra quanto falta para 100 em cada percentual | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-percent-of-100/) |
| [**NC VAT Included**](nc-vat-included/) | Soma um imposto percentual ao valor | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-vat-included/) |
| [**NC VAT Removed**](nc-vat-removed/) | Retira um imposto percentual de um valor que já o inclui | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-vat-removed/) |
| [**NC Markup**](nc-markup/) | Aplica markup percentual sobre o custo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-markup/) |
| [**NC Commission**](nc-commission/) | Calcula a comissão percentual sobre cada valor | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-commission/) |
| [**NC Hourly Rate**](nc-hourly-rate/) | Converte valor mensal em valor por hora | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-hourly-rate/) |
| [**NC Daily From Monthly**](nc-daily-from-monthly/) | Divide o valor mensal pelos dias do mês | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-daily-from-monthly/) |
| [**NC Annualize**](nc-annualize/) | Converte valor mensal em anual | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-annualize/) |
| [**NC Monthly From Annual**](nc-monthly-from-annual/) | Converte valor anual em mensal | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-monthly-from-annual/) |
| [**NC Days To Christmas**](nc-days-to-christmas/) | Conta dias até o Natal (25/12) a partir de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-days-to-christmas/) |
| [**NC Add 7 Days**](nc-add-7-days/) | Soma 7 dias a cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-add-7-days/) |
| [**NC Sub 7 Days**](nc-sub-7-days/) | Subtrai 7 dias de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-sub-7-days/) |
| [**NC Add 30 Days**](nc-add-30-days/) | Soma 30 dias a cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-add-30-days/) |
| [**NC Add 90 Days**](nc-add-90-days/) | Soma 90 dias a cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-add-90-days/) |
| [**NC Year Only**](nc-year-only/) | Extrai só o ano de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-year-only/) |
| [**NC Month Number**](nc-month-number/) | Extrai o número do mês de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-month-number/) |
| [**NC Day Number**](nc-day-number/) | Extrai o dia do mês de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-day-number/) |
| [**NC Is Leap Date**](nc-is-leap-date/) | Diz se o ano de cada data é bissexto | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-is-leap-date/) |
| [**NC ISO Date**](nc-iso-date/) | Converte datas para AAAA-MM-DD | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-iso-date/) |
| [**NC Upper First Letter**](nc-upper-first-letter/) | Coloca a primeira letra de cada linha em maiúscula | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-upper-first-letter/) |
| [**NC Strip Accents Lower**](nc-strip-accents-lower/) | Remove acentos e coloca em minúsculas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-strip-accents-lower/) |
| [**NC Trim All**](nc-trim-all/) | Apara as pontas e junta espaços repetidos | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-trim-all/) |
| [**NC Vowel Count**](nc-vowel-count/) | Conta as vogais de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-vowel-count/) |
| [**NC Digit Count**](nc-digit-count/) | Conta os dígitos de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-digit-count/) |
| [**NC Upper Count**](nc-upper-count/) | Conta as letras maiúsculas de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-upper-count/) |
| [**NC Is Palindrome**](nc-is-palindrome/) | Diz se cada texto é palíndromo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-is-palindrome/) |
| [**NC Has Digits**](nc-has-digits/) | Diz se cada linha contém números | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-has-digits/) |
| [**NC Is Email**](nc-is-email/) | Diz se cada linha parece um e-mail válido | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-is-email/) |
| [**NC Is URL**](nc-is-url/) | Diz se cada linha parece uma URL válida | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-is-url/) |
| [**NC Ends With Dot**](nc-ends-with-dot/) | Diz se cada linha termina com ponto final | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-ends-with-dot/) |
| [**NC Double Space Check**](nc-double-space-check/) | Aponta linhas com espaços duplos ou nas pontas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-double-space-check/) |
| [**NC Too Long Flag**](nc-too-long-flag/) | Marca linhas acima de um limite de caracteres | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-too-long-flag/) |
| [**NC Bracket Wrap**](nc-bracket-wrap/) | Coloca cada linha entre colchetes | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-bracket-wrap/) |
| [**NC Paren Wrap**](nc-paren-wrap/) | Coloca cada linha entre parênteses | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-paren-wrap/) |
| [**NC Pipe Wrap**](nc-pipe-wrap/) | Coloca cada linha entre barras verticais | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-pipe-wrap/) |
| [**NC CTR Calc**](nc-ctr-calc/) | Calcula o CTR a partir de cliques e impressões | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-ctr-calc/) |
| [**NC CPM Calc**](nc-cpm-calc/) | Calcula o CPM a partir de custo e impressões | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-cpm-calc/) |
| [**NC CPC Calc**](nc-cpc-calc/) | Calcula o CPC a partir de custo e cliques | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-cpc-calc/) |
| [**NC CPA Calc**](nc-cpa-calc/) | Calcula o CPA a partir de custo e conversões | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-cpa-calc/) |
| [**NC ROAS Calc**](nc-roas-calc/) | Calcula o ROAS a partir de receita e custo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-roas-calc/) |
| [**NC VTR Calc**](nc-vtr-calc/) | Calcula o VTR (views ÷ impressões) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-vtr-calc/) |
| [**NC CPV Calc**](nc-cpv-calc/) | Calcula o CPV a partir de custo e views | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-cpv-calc/) |
| [**NC CVR From Clicks**](nc-cvr-from-clicks/) | Calcula a taxa de conversão (conversões ÷ cliques) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-cvr-from-clicks/) |
| [**NC Viewability Rate**](nc-viewability-rate/) | Calcula a viewability (visíveis ÷ mensuráveis) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-viewability-rate/) |
| [**NC IVT Rate**](nc-ivt-rate/) | Calcula a taxa de tráfego inválido (IVT ÷ impressões) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-ivt-rate/) |
| [**NC Delivery Pct**](nc-delivery-pct/) | Calcula o % entregue (entregue ÷ contratado) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-delivery-pct/) |
| [**NC Discrepancy Flag**](nc-discrepancy-flag/) | Marca discrepância acima de um limite (%) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-discrepancy-flag/) |
| [**NC Pacing Ratio**](nc-pacing-ratio/) | Compara gasto real e esperado no dia N do período (gasto orçamento) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-pacing-ratio/) |
| [**NC Impressions From Budget**](nc-impressions-from-budget/) | Estima impressões a partir de orçamento e CPM | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-impressions-from-budget/) |
| [**NC Clicks From Impr**](nc-clicks-from-impr/) | Estima cliques a partir de impressões e CTR (%) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-clicks-from-impr/) |
| [**NC Conv From Clicks**](nc-conv-from-clicks/) | Estima conversões a partir de cliques e CVR (%) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-conv-from-clicks/) |
| [**NC Revenue From ROAS**](nc-revenue-from-roas/) | Estima receita a partir de custo e ROAS | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-revenue-from-roas/) |
| [**NC Cost For ROAS**](nc-cost-for-roas/) | Calcula o custo máximo para um ROAS-alvo (receita ROAS) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-cost-for-roas/) |
| [**NC Frequency Calc**](nc-frequency-calc/) | Calcula a frequência média (impressões ÷ alcance) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-frequency-calc/) |
| [**NC Reach Pct**](nc-reach-pct/) | Calcula o % de alcance (alcance ÷ universo) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-reach-pct/) |
| [**NC Cost Per Reach**](nc-cost-per-reach/) | Calcula o custo por mil pessoas alcançadas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-cost-per-reach/) |
| [**NC Engagement Rate**](nc-engagement-rate/) | Calcula a taxa de engajamento (interações ÷ alcance) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-engagement-rate/) |
| [**NC CPE Calc**](nc-cpe-calc/) | Calcula o custo por engajamento | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-cpe-calc/) |
| [**NC CPL Calc**](nc-cpl-calc/) | Calcula o custo por lead | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-cpl-calc/) |
| [**NC Lead To Sale**](nc-lead-to-sale/) | Calcula a taxa lead → venda | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-lead-to-sale/) |
| [**NC Bounce Rate**](nc-bounce-rate/) | Calcula a taxa de rejeição (rejeições ÷ sessões) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-bounce-rate/) |
| [**NC ARPU**](nc-arpu/) | Calcula a receita média por usuário | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-arpu/) |
| [**NC Churn Rate**](nc-churn-rate/) | Calcula o churn (perdidos ÷ base inicial) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-churn-rate/) |
| [**NC LTV Simple**](nc-ltv-simple/) | Estima o LTV simples (ticket médio × compras) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-ltv-simple/) |
| [**NC CAC Payback**](nc-cac-payback/) | Estima o payback em meses (CAC ÷ margem mensal) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-cac-payback/) |
| [**NC Margin Pct**](nc-margin-pct/) | Calcula a margem % (receita custo) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-margin-pct/) |
| [**NC Profit**](nc-profit/) | Calcula o lucro (receita custo) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-profit/) |
| [**NC Index Vs Base**](nc-index-vs-base/) | Calcula o índice (valor ÷ base × 100) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-index-vs-base/) |
| [**NC Share Pct**](nc-share-pct/) | Calcula a participação % (parte total) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-share-pct/) |
| [**NC Diff Abs**](nc-diff-abs/) | Calcula a diferença absoluta entre dois valores | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-diff-abs/) |
| [**NC PP Change**](nc-pp-change/) | Calcula a variação em pontos percentuais (antes depois) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-pp-change/) |
| [**NC Weekday Short**](nc-weekday-short/) | Mostra o dia da semana abreviado | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-weekday-short/) |
| [**NC Is Business Day**](nc-is-business-day/) | Diz se a data cai em dia útil (sem feriados) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-is-business-day/) |
| [**NC Prev Business Day**](nc-prev-business-day/) | Mostra o dia útil anterior (sem feriados) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-prev-business-day/) |
| [**NC Add Business Days**](nc-add-business-days/) | Soma N dias úteis à data (sem feriados) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-add-business-days/) |
| [**NC End Of Week**](nc-end-of-week/) | Mostra o domingo da semana de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-end-of-week/) |
| [**NC Days In Year**](nc-days-in-year/) | Mostra quantos dias tem o ano de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-days-in-year/) |
| [**NC Pct Of Year**](nc-pct-of-year/) | Mostra quanto do ano já passou na data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-pct-of-year/) |
| [**NC Pct Of Month**](nc-pct-of-month/) | Mostra quanto do mês já passou na data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-pct-of-month/) |
| [**NC Bimester**](nc-bimester/) | Mostra o bimestre (B1 a B6) de cada data | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-bimester/) |
| [**NC Snake Case**](nc-snake-case/) | Converte textos para snake_case sem acentos | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-snake-case/) |
| [**NC Kebab Case**](nc-kebab-case/) | Converte textos para kebab-case sem acentos | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-kebab-case/) |
| [**NC Pascal Case**](nc-pascal-case/) | Converte textos para PascalCase sem acentos | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-pascal-case/) |
| [**NC UTM Clean**](nc-utm-clean/) | Limpa valores para UTM (minúsculas, sem acento, hífen no lugar de espaço) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-utm-clean/) |
| [**NC UTM Parse**](nc-utm-parse/) | Mostra os parâmetros UTM de cada URL | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-utm-parse/) |
| [**NC UTM Missing**](nc-utm-missing/) | Aponta quais UTMs obrigatórias faltam em cada URL | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-utm-missing/) |
| [**NC URL Strip Query**](nc-url-strip-query/) | Remove parâmetros e âncora de cada URL | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-url-strip-query/) |
| [**NC URL Add HTTPS**](nc-url-add-https/) | Garante https:// no começo de cada URL | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-url-add-https/) |
| [**NC URL Trailing Slash**](nc-url-trailing-slash/) | Remove a barra final de cada URL | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-url-trailing-slash/) |
| [**NC Size Format**](nc-size-format/) | Padroniza tamanhos de criativo para LxA | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-size-format/) |
| [**NC Size Ratio**](nc-size-ratio/) | Calcula a proporção (aspect ratio) de cada tamanho LxA | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-size-ratio/) |
| [**NC Size Orientation**](nc-size-orientation/) | Diz se o tamanho é horizontal, vertical ou quadrado | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-size-orientation/) |
| [**NC Fix Encoding**](nc-fix-encoding/) | Corrige caracteres quebrados comuns (Ã£, Ã©, Ã§...) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-fix-encoding/) |
| [**NC Split First Last**](nc-split-first-last/) | Separa primeiro nome e sobrenome de cada linha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-split-first-last/) |
| [**NC Initials Caps**](nc-initials-caps/) | Gera as iniciais maiúsculas de cada nome | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-initials-caps/) |
| [**NC Mask Email**](nc-mask-email/) | Mascara o e-mail (a***@dominio.com) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-mask-email/) |
| [**NC Domain From Email**](nc-domain-from-email/) | Extrai o domínio de cada e-mail | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-domain-from-email/) |
| [**NC Ellipsis**](nc-ellipsis/) | Corta cada linha em N caracteres e adiciona reticências | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-ellipsis/) |

---

## Offline

Rodam 100% no browser, sem configuração.

| Ferramenta | Descrição | Link |
|---|---|---|
| [**AI Detector**](ai-detector/) | Detecta conteúdo gerado por IA em vídeo, imagem, áudio e texto via APIs configuráveis | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/ai-detector/) |
| [**Calculadora AdOps**](calculadora-adops/) | 22 métricas AdOps calculadas automaticamente — CPC, CPM, CPA, CTR, ROAS, vCPM, eCPM, Ffee, ZCost e mais. Docs e benchmarks BR integrados | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/calculadora-adops/) |
| [**Branded Buzz Taxonomy**](branded-buzz-taxo/) | Preenche e gera linha de taxonomia para assets de Branded Buzz — bucket de duração automático e exportação TSV para Sheets/Excel | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/branded-buzz-taxo/branded-buzz-taxo.html) |
| [**Comparador ADP**](comparador-adp/) | Compara estrutura de duas abas ADP e aponta divergências | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/comparador-adp/) |
| [**Conditional Format Builder**](conditional-format-builder/) | Gera fórmulas de formatação condicional para Sheets/Excel — bloco linhas e bloco colunas, PT-BR ou inglês | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/conditional-format-builder/) |
| [**Contador ADP**](contador-adp/) | Conta linhas por aba e plataforma em planilhas ADP | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/contador-adp/) |
| [**Creative Taxonomy**](creative-taxonomy/) | Gera taxonomia de criativos (Plataforma + Brainsuite) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/creative-taxonomy/creative-taxonomy.html) |
| [**Cruzador de IDs**](cruzador-ids/) | Cruza IDs ADP × RM e aponta divergências | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/cruzador-ids/) |
| [**Dicionário Comparador**](dicionario-comparador/) | Compara as abas do Dicionário: iguais × diferentes, estruturas e exportação | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/dicionario-comparador/) |
| [**Extractor de Fórmulas**](extractor-formulas/) | Extrai e deduplica fórmulas de planilhas .xlsx/.xlsm por aba | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/extractor-formulas/) |
| [**Extrator de Links de Influencer**](link-extrator/) | Extrai links de perfil de influencers de planilhas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/link-extrator/) |
| [**Galileo IDs**](galileo-ids/) | Browser interativo de IDs e abreviações do sistema Galileo | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/galileo-ids/) |
| [**Grasp Naming**](grasp-naming/) | Referência de estrutura de naming por plataforma | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/grasp-naming/grasp-naming.html) |
| [**Location**](location/) | Gera o campo Location do naming (cidade, estado, região, nacional) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/location/) |
| [**Mapeador RM→ADP**](mapeador-rm/) | Aplica mapeamento de nomes RM→ADP direto no .xlsx via ZIP patch | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/mapeador-rm/) |
| [**Merge RM→ADP**](merge-rm-adp/) | Mescla dados do RM na estrutura ADP por plataforma | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/merge-rm-adp/) |
| [**Removedor de Caracteres**](char-cleaner/) | Remove/substitui caracteres especiais de textos de campanha | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/char-cleaner/) |

---

## GAS

Dependem de Web App Google Apps Script. Endpoints configurados no topo de cada `index.html`.

| Ferramenta | Descrição | Link |
|---|---|---|
| [**Ad Name Sync**](ad-name-sync/) | Sincroniza Ad Names entre planilhas RM e ADP | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/ad-name-sync/) |
| [**Dashboard Jira**](dashboard-jira/) | Sincroniza subtasks do Jira com Google Sheets | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/dashboard-jira/) |
| [**Extrator de Campaign Local**](extrator-campanha/) | Extrai dados de Campaign Local das planilhas | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/extrator-campanha/) |
| [**Extrator de Influs**](extrator-influs/) | Extrai influencers do RM/ADP e valida duplicatas no dicionário | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/extrator-influs/) |
| [**Gerador de IDs UL**](gerador-ids-ul/) | Gera e registra IDs SX/AMZ nas planilhas em uma operação | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/gerador-ids-ul/) |
| [**Specs Innovid**](specs-innovid/) | Formatos e tags por veículo a partir de planilhas cadastradas por link, com exportação e e-mail | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/specs-innovid/) |
| [**Gerador NC**](nc-tool-gerador/) | Gera nomenclaturas para 14 plataformas (standalone do F2) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-tool-gerador/) |
| [**Validador NC**](nc-tool-validador/) | Valida Ad Names e nomenclaturas contra o dicionário (standalone do F3) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-tool-validador/) |
| [**Validador Flashtalking**](nc-tool-validador-ft/) | Valida specs de criativos Flashtalking (standalone do F5) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nc-tool-validador-ft/) |

---

## Offline + Cloud Run

Roda local mas pode chamar serviço de scraping externo (opcional — funciona sem ele).

| Ferramenta | Descrição | Link |
|---|---|---|
| [**Influencer Name**](influ-name/) | Padroniza nomes de influencers e extrai handles/seguidores | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/influ-name/) |

---

## Offline + GAS

Interface offline com atualização automática via GAS.

| Ferramenta | Descrição | Link |
|---|---|---|
| [**Dicionário de Taxonomias UL**](ul-taxonomias/) | Dicionário interativo de todos os parâmetros Galileo e Freetext | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/ul-taxonomias/taxonomias-ul.html) |
| [**ADP Builder**](adp-builder/) | Fonte única das listas do ADP — importa colunas de todas as abas (Grasp/Taxonomy Builder), deduplica, calcula escopo e gera o JSON pro ADP | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adp-builder/) |
| [**Location**](location/) | Gera o campo Location do naming (cidade, estado, região, nacional) | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/location/) |

---

## Referência

Ferramentas de consulta e aprendizado.

| Ferramenta | Descrição | Link |
|---|---|---|
| [**Excel Reference**](excel-reference/) | Referência completa de fórmulas Excel/Sheets — trilíngue (PT/EN/ES), exemplos, modo flashcard e assistente IA | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/excel-reference/) |
| [**Bulk CM360 (estilo Bulkdozer)**](bulk-google-cm360/) | Monte campanhas, placements, criativos e ads do Campaign Manager 360 em planilha, valide e exporte CSV por aba. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-google-cm360/) |
| [**Bulk DV360 (estilo SDF simplificado)**](bulk-google-dv360/) | Estruture campanhas, Insertion Orders, Line Items e criativos do Display & Video 360 e valide antes de montar o SDF. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-google-dv360/) |
| [**Bulk Google Ad Manager**](bulk-google-gam/) | Orders, line items e criativos do Google Ad Manager em planilha, com validação de prioridade, tipo e vigência. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-google-gam/) |
| [**Bulk Adform**](bulk-adform/) | Campanhas, line items, banners e placements do Adform em planilha, com validação e export CSV. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-adform/) |
| [**Bulk Flashtalking**](bulk-flashtalking/) | Campanhas, placements, criativos/versões e tag sets do Flashtalking em planilha, com combinação automática por tamanho. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-flashtalking/) |
| [**Bulk Innovid**](bulk-innovid/) | Campanhas, placements de vídeo, criativos e atribuições do Innovid em planilha, com combinação por duração. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-innovid/) |
| [**Bulk Sizmek (legado)**](bulk-sizmek/) | Campanhas, placements, criativos e ads no modelo Sizmek, útil para organizar e migrar estruturas legadas. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-sizmek/) |
| [**Bulk Celtra**](bulk-celtra/) | Campanhas, placements e criativos do Celtra em planilha, com validação de formato, tamanho e tag. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-celtra/) |
| [**Bulk Google Ads (Search)**](bulk-google-ads/) | Campanhas, grupos de anúncios, palavras-chave, anúncios responsivos (RSA) e negativas do Google Ads, com limites de caracteres validados. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-google-ads/) |
| [**Bulk Meta Ads**](bulk-meta-ads/) | Campanhas, conjuntos de anúncios e anúncios do Meta (Facebook e Instagram) em planilha, com validação de objetivo, orçamento e textos. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-meta-ads/) |
| [**Bulk TikTok Ads**](bulk-tiktok-ads/) | Campanhas, grupos de anúncios e anúncios do TikTok em planilha, com validação de objetivo, orçamento e texto. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-tiktok-ads/) |
| [**Bulk LinkedIn Ads**](bulk-linkedin-ads/) | Grupos de campanha, campanhas e anúncios do LinkedIn em planilha, com validação de objetivo, formato e textos. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-linkedin-ads/) |
| [**Bulk The Trade Desk**](bulk-ttd/) | Campanhas, ad groups e criativos do The Trade Desk em planilha, com validação de KPI, canal, lances e referências. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-ttd/) |
| [**Bulk Amazon DSP**](bulk-amazon-dsp/) | Orders, line items e criativos do Amazon DSP em planilha, com validação de orçamento, lances e frequência. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-amazon-dsp/) |
| [**Bulk Pinterest Ads**](bulk-pinterest-ads/) | Campanhas, grupos de anúncios e anúncios do Pinterest em planilha, com validação de objetivo, orçamento e textos. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-pinterest-ads/) |
| [**Bulk Snapchat Ads**](bulk-snap-ads/) | Campanhas, ad squads e anúncios do Snapchat em planilha, com validação de objetivo, lances e textos. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-snap-ads/) |
| [**Bulk Microsoft Advertising**](bulk-microsoft-ads/) | Campanhas, grupos de anúncios, palavras-chave e anúncios responsivos do Microsoft Advertising, com limites de caracteres validados. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-microsoft-ads/) |
| [**Bulk X Ads**](bulk-x-ads/) | Campanhas, grupos de anúncios e posts promovidos do X em planilha, com validação de objetivo, lance e texto do post. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-x-ads/) |
| [**Bulk Reddit Ads**](bulk-reddit-ads/) | Campanhas, ad groups e anúncios do Reddit em planilha, com validação de objetivo, orçamento e texto. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-reddit-ads/) |
| [**Bulk Taboola**](bulk-taboola/) | Campanhas e itens de anúncio (título + imagem) do Taboola em planilha, com validação de CPC, orçamento e texto. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-taboola/) |
| [**Bulk Outbrain**](bulk-outbrain/) | Campanhas e anúncios (promoted links) do Outbrain em planilha, com validação de CPC, orçamento e título. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-outbrain/) |
| [**Bulk StackAdapt**](bulk-stackadapt/) | Campanhas, line items e criativos do StackAdapt em planilha, com validação de canal, orçamento e lances. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-stackadapt/) |
| [**Bulk Criteo**](bulk-criteo/) | Campanhas, ad sets e anúncios do Criteo em planilha, com validação de objetivo, orçamento e lances. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-criteo/) |
| [**Bulk Spotify Ads**](bulk-spotify-ads/) | Campanhas, ad sets e anúncios de áudio e vídeo do Spotify em planilha, com validação de formato, duração e orçamento. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-spotify-ads/) |
| [**Bulk Amazon Sponsored Ads**](bulk-amazon-sponsored/) | Campanhas, grupos, produtos, palavras-chave e negativas de Sponsored Products/Brands em planilha, com validação de lance e orçamento. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-amazon-sponsored/) |
| [**Bulk Mercado Livre Ads**](bulk-mercadolivre-ads/) | Campanhas de Product Ads e Brand Ads do Mercado Livre em planilha, com validação de orçamento, ACOS alvo e anúncios. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-mercadolivre-ads/) |
| [**Bulk Shopee Ads**](bulk-shopee-ads/) | Campanhas de anúncios de produto e de busca da Shopee em planilha, com validação de orçamento, lance e produtos. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-shopee-ads/) |
| [**Bulk Kwai Ads**](bulk-kwai-ads/) | Campanhas, grupos de anúncios e criativos do Kwai em planilha, com validação de objetivo, orçamento e lance. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-kwai-ads/) |
| [**Bulk Xandr / Microsoft Invest**](bulk-xandr/) | Insertion orders, line items e criativos do Xandr (Microsoft Invest) em planilha, com validação de orçamento, lances e referências. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-xandr/) |
| [**Bulk Yahoo DSP**](bulk-yahoo-dsp/) | Campanhas, line items e criativos do Yahoo DSP em planilha, com validação de canal, orçamento e lances. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-yahoo-dsp/) |
| [**Bulk GA4 Plano de Eventos**](bulk-ga4-events/) | Planeje eventos, parâmetros e conversões do GA4 em planilha, com validação de nomes (snake_case, 40 caracteres) e referências. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-ga4-events/) |
| [**Bulk GTM Plano de Tags**](bulk-gtm-plan/) | Planeje tags, gatilhos e variáveis do Google Tag Manager em planilha, com validação de nomenclatura e referências. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-gtm-plan/) |
| [**Bulk Matriz de UTMs**](bulk-utm-matrix/) | Monte a matriz de campanhas × links com UTMs padronizadas, valide e gere as URLs finais em CSV. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-utm-matrix/) |
| [**Bulk Plano de Mídia**](bulk-media-plan/) | Monte o plano de mídia por canal, veículo e flight, com validação de verba, KPI e períodos dentro da campanha. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-media-plan/) |
| [**Bulk Matriz de Criativos**](bulk-creative-matrix/) | Monte a matriz de criativos por formato, tamanho e peça, com validação de tamanho, duração, peso e nomenclatura. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-creative-matrix/) |
| [**Bulk Plano de Audiências**](bulk-audience-plan/) | Planeje audiências por plataforma (first-party, lookalike, interesse, retargeting) com tamanho, janela e validação. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-audience-plan/) |
| [**Bulk Plano de Conversões**](bulk-floodlight-plan/) | Planeje atividades Floodlight e eventos de conversão (pixels) com contagem, janelas e referências por campanha. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-floodlight-plan/) |
| [**Bulk Dicionário de Valores NC**](bulk-nc-dictionary/) | Monte o dicionário de valores permitidos por campo da nomenclatura (NC), valide o padrão dos códigos e exporte em CSV. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-nc-dictionary/) |
| [**Hub Dados — Excel sem Excel**](hub-dados/) | Limpar, cruzar, agrupar e comparar tabelas no navegador. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/hub-dados/) |
| [**Hub AdOps — operação de campanhas**](hub-adops/) | Conciliação, flights, macros, validadores e calculadoras do dia a dia. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/hub-adops/) |
| [**Hub P2C — análise e performance**](hub-p2c/) | Pacing, budget, testes, atribuição e estatística aplicada à mídia. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/hub-p2c/) |
| [**Hub TI — ITIL, acessos e segurança**](hub-ti/) | Gestão de serviços, acessos, riscos e conformidade. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/hub-ti/) |
| [**Hub Front Office — relatórios**](hub-fo/) | Resumos e comparativos prontos para enviar ao cliente. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/hub-fo/) |
| [**Hub NC — nomenclatura por linha**](hub-nc/) | Mais de 600 transformações de nomenclatura: uma por linha, copiar ou exportar CSV. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/hub-nc/) |
| [**Estúdio NC**](estudio-nc/) | Monte o dicionário da nomenclatura (posições e valores), gere nomes em lote e valide nomes existentes. Importa e exporta JSON. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/estudio-nc/) |
| [**Validador de Planilha NC**](validador-planilha/) | Cole a coluna de nomes do Sheets e o dicionário do Estúdio NC: devolve OK/ERRO e o detalhe para colar de volta. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/validador-planilha/) |
| [**Nomes Parecidos**](nomes-parecidos/) | Acha nomes duplicados disfarçados: iguais ignorando caixa, acento e separador, ou com poucas letras de diferença. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/nomes-parecidos/) |
| [**Hub de Bulk Sheets**](bulk-hub/) | Catálogo com busca de todas as ferramentas bulk | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/bulk-hub/) |
| [**P2C Modelos de Atribuição**](p2c-modelos/) | Compare primeiro toque, último toque, linear, decaimento temporal e posição (em U) a partir dos caminhos de conversão. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-modelos/) |
| [**P2C Conversões Assistidas**](p2c-assistidas/) | Veja, por canal, conversões de último clique, primeiro toque e assistidas, e a razão assistida ÷ último toque. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-assistidas/) |
| [**P2C Atribuição Markov**](p2c-markov/) | Atribuição por cadeia de Markov: efeito de remoção de cada canal sobre a probabilidade de conversão. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-markov/) |
| [**P2C Sequências e Comprimento**](p2c-sequencias/) | Top caminhos, comprimento médio, taxa de toque único, primeiros e últimos toques e transições mais comuns. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-sequencias/) |
| [**P2C Sobreposição de Canais**](p2c-overlap/) | Matriz de sobreposição: em quantas conversões dois canais aparecem juntos (P(coluna | linha) e Jaccard). | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-overlap/) |
| [**P2C Janela de Conversão**](p2c-janela/) | Distribuição do tempo entre o primeiro toque e a conversão e janela de lookback sugerida (P50, P80, P90, P95). | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-janela/) |
| [**P2C Funil e Quedas**](p2c-funil/) | Taxa de passagem entre etapas do funil, queda acumulada e maior vazamento. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-funil/) |
| [**P2C Teste A/B**](p2c-teste-ab/) | Significância de testes A/B de taxa (CTR, CVR): diferença, lift, intervalo de confiança e p-valor. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-teste-ab/) |
| [**P2C Lift Incremental**](p2c-lift-incremental/) | Teste de incrementalidade (teste × controle): conversões incrementais, lift, p-valor e iROAS. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-lift-incremental/) |
| [**P2C Tamanho de Amostra**](p2c-amostra/) | Calcule a amostra necessária por variante em um teste A/B de taxa, a partir da taxa base e do efeito mínimo detectável. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-amostra/) |
| [**P2C ROI por Canal**](p2c-roi-canal/) | CPA, ROAS, participação de verba × receita e índice de eficiência por canal, com sugestão de realocação. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-roi-canal/) |
| [**P2C Coortes de Retenção**](p2c-coorte/) | Tabela de retenção por coorte (mês 0, 1, 2...) com mapa de calor e curva média ponderada. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-coorte/) |
| [**P2C LTV e CAC**](p2c-ltv-cac/) | Projete LTV, razão LTV÷CAC e payback a partir de ARPU, margem, churn e CAC, com projeção mês a mês. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-ltv-cac/) |
| [**P2C Índice de Sazonalidade**](p2c-sazonalidade/) | Índice sazonal por período (valor ÷ média × 100), picos, vales e amplitude, a partir de uma série. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-sazonalidade/) |
| [**P2C Pacing de Flights**](p2c-pacing-flight/) | Compare gasto real × esperado por flight, projete o gasto final e calcule a verba diária necessária para fechar. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-pacing-flight/) |
| [**P2C Distribuição de Frequência**](p2c-frequencia-dist/) | A partir de quantos usuários viram o anúncio N vezes: alcance 1+, frequência efetiva (N+) e impressões desperdiçadas. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-frequencia-dist/) |
| [**P2C Mix de Verba (Retornos Decrescentes)**](p2c-budget-mix/) | Distribua a verba entre canais com retornos decrescentes (curva de resposta) e compare com a alocação atual. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-budget-mix/) |
| [**P2C Detector de Anomalias**](p2c-anomalias/) | Encontre dias fora do padrão em uma série (z-score e z robusto por mediana/MAD) e veja a variação contra a média móvel. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-anomalias/) |
| [**P2C Correlação e Regressão**](p2c-correlacao/) | Correlação de Pearson e Spearman, regressão linear simples, R² e previsão para um valor de X. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-correlacao/) |
| [**P2C Previsão Simples**](p2c-previsao/) | Projete os próximos períodos com tendência linear, média móvel e faixa de incerteza, a partir da série histórica. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-previsao/) |
| [**P2C Distribuição Diária de Verba**](p2c-distribuicao-verba/) | Distribua uma verba por dia do flight com curva uniforme, front-loaded, back-loaded ou em sino, e veja o acumulado. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-distribuicao-verba/) |
| [**P2C Intervalo de Confiança de Taxas**](p2c-intervalo-confianca/) | Intervalo de confiança (Wilson) para CTR, CVR e outras taxas, com margem de erro e leitura de precisão. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-intervalo-confianca/) |
| [**P2C Pareto 80/20**](p2c-pareto/) | Ordene itens (campanhas, sites, criativos) por valor e veja o acumulado, classes A/B/C e a concentração. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-pareto/) |
| [**P2C Break-even de ROAS e CPA**](p2c-break-even/) | Descubra o ROAS mínimo e o CPA máximo para não ter prejuízo, a partir de ticket e margem. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-break-even/) |
| [**P2C vCPM e Qualidade de Mídia**](p2c-vcpm/) | Calcule CPM, vCPM (custo por mil impressões visíveis), % mensurável e % visível por campanha. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-vcpm/) |
| [**P2C Ranking Multimétrica**](p2c-ranking-score/) | Ranqueie campanhas ou fornecedores por várias métricas ao mesmo tempo, com pesos e sentido (maior ou menor é melhor). | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-ranking-score/) |
| [**P2C Curva de Alcance por Investimento**](p2c-curva-alcance/) | Ajuste alcance = a × investimento^b e estime alcance adicional e custo por mil novos alcançados para novos níveis de verba. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-curva-alcance/) |
| [**P2C Funil Reverso de Metas**](p2c-meta-conversoes/) | A partir de uma meta de conversões, calcule cliques, impressões e verba necessários com as taxas e o CPM esperados. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-meta-conversoes/) |
| [**P2C Share of Voice vs Share of Market**](p2c-share-of-voice/) | Compare participação em investimento (SOV) com participação de mercado (SOM) e veja o excesso de voz por marca. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-share-of-voice/) |
| [**P2C Razão Agregada vs Média das Razões**](p2c-razao-agregada/) | Compare a taxa agregada (soma ÷ soma) com a média simples das taxas e veja o efeito de campanhas pequenas (paradoxo de Simpson). | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-razao-agregada/) |
| [**P2C Teste A/B com Múltiplas Variantes**](p2c-multi-comparacao/) | Compare várias variantes com o controle e corrija o p-valor por comparações múltiplas (Bonferroni e Holm). | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-multi-comparacao/) |
| [**P2C A/B Bayesiano**](p2c-bayes-ab/) | Probabilidade de cada variante superar o controle, lift esperado e risco de escolher a variante errada. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-bayes-ab/) |
| [**P2C Suavização Exponencial (EWMA)**](p2c-ewma/) | Suavize uma série com média móvel exponencial e compare com a média móvel simples e o valor bruto. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-ewma/) |
| [**P2C Adstock e Saturação**](p2c-adstock/) | Aplique adstock (efeito residual da mídia) e curva de saturação de Hill a uma série de investimento. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-adstock/) |
| [**P2C Payback, VPL e TIR**](p2c-payback-npv/) | Fluxos de caixa por período: payback simples e descontado, VPL e TIR de uma ação ou investimento. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-payback-npv/) |
| [**P2C Outliers por IQR**](p2c-outliers-iqr/) | Encontre valores atípicos pela regra de Tukey (quartis e cercas) e veja o impacto na média. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-outliers-iqr/) |
| [**P2C Discrepância entre Sistemas**](p2c-discrepancia/) | Compare impressões ou cliques entre dois sistemas (ex.: ad server × DSP) e sinalize o que passa da tolerância. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-discrepancia/) |
| [**P2C Percentis e Distribuição**](p2c-percentis/) | Percentis (1 a 99), média, desvio, coeficiente de variação e histograma de uma lista de valores. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-percentis/) |
| [**TI Matriz de Prioridade ITIL**](ti-matriz-prioridade/) | Calcule a prioridade de incidentes (P1 a P4) por impacto × urgência e o SLA de resolução correspondente. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/ti-matriz-prioridade/) |
| [**TI SLA de Incidentes**](ti-sla-incidentes/) | Meça o tempo de resolução de cada incidente contra o SLA da sua prioridade e veja violações e chamados abertos. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/ti-sla-incidentes/) |
| [**TI Revisão de Acessos**](ti-revisao-acessos/) | Cole a lista de acessos e encontre contas inativas, perfis administrativos, acessos duplicados e usuários com excesso de privilégio. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/ti-revisao-acessos/) |
| [**TI Matriz RBAC e Segregação de Funções**](ti-matriz-rbac/) | Monte a matriz perfil × permissão e detecte conflitos de segregação de funções (SoD) em cada perfil. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/ti-matriz-rbac/) |
| [**TI Risco de Mudança (ITIL)**](ti-risco-mudanca/) | Pontue cada requisição de mudança e classifique como padrão, normal ou de alto risco, com o nível de aprovação sugerido. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/ti-risco-mudanca/) |
| [**TI Entrada, Mudança e Saída (JML)**](ti-jml-acessos/) | Compare os acessos atuais com os esperados do cargo e gere a lista de concessões e revogações por pessoa. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/ti-jml-acessos/) |
| [**TI MTTR, MTBF e Disponibilidade**](ti-mttr-mtbf/) | A partir do histórico de indisponibilidades, calcule MTTR, MTBF e a disponibilidade do período. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/ti-mttr-mtbf/) |
| [**TI Calculadora de Disponibilidade (SLA)**](ti-disponibilidade-sla/) | Quanta indisponibilidade cada SLA permite por ano, mês, semana e dia, e a disponibilidade de componentes em série ou paralelo. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/ti-disponibilidade-sla/) |
| [**Remapeador de Colunas CSV**](remapeador-colunas/) | Leia uma exportação (BMS, BCS, bulk de qualquer plataforma) e devolva um CSV nas colunas exatas do modelo de destino. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/remapeador-colunas/) |
| [**Dados Agrupar e Somar**](dados-agrupar/) | Agrupe uma tabela por uma coluna e some, tire a média, conte ou ache máximo e mínimo de outra. Um "tabela dinâmica" rápida. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/dados-agrupar/) |
| [**Dados Achar Duplicados**](dados-duplicados/) | Encontre linhas duplicadas por uma ou mais colunas-chave, com contagem e as linhas onde aparecem. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/dados-duplicados/) |
| [**Dados PROCV entre Duas Tabelas**](dados-procv/) | Cruze duas tabelas por uma chave (como PROCV/JOIN) e veja o que bateu, o que não achou e o resultado combinado. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/dados-procv/) |
| [**Dados Comparar Listas**](dados-comparar-listas/) | Compare duas listas (ex.: criativos no plano × no ad server) e veja o que está só em uma, só na outra ou nas duas. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/dados-comparar-listas/) |
| [**Dados Comparar Cabeçalhos**](dados-comparar-cabecalhos/) | Compare o cabeçalho de um arquivo com o do modelo e veja colunas faltando, sobrando, fora de ordem ou quase iguais. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/dados-comparar-cabecalhos/) |
| [**Dados Dividir Coluna**](dados-dividir-coluna/) | Divida uma coluna por um separador (ex.: o nome de campanha por _) em várias colunas e copie o resultado. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/dados-dividir-coluna/) |
| [**Dados Resumo das Colunas**](dados-resumo-colunas/) | Perfil rápido de uma tabela: tipo de cada coluna, vazios, valores distintos, mínimo, máximo e os valores mais frequentes. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/dados-resumo-colunas/) |
| [**Dados Transpor Tabela**](dados-transpor/) | Troque linhas por colunas de uma tabela colada e exporte o resultado. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/dados-transpor/) |
| [**AdOps Verificador de Macros em Tags**](adops-macros-tag/) | Cole tags ou URLs de clique (uma por linha) e veja as macros encontradas, colchetes desbalanceados, http e espaços. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-macros-tag/) |
| [**AdOps Sobreposição e Buracos de Flights**](adops-flights-sobreposicao/) | Encontre flights que se sobrepõem e buracos de dias sem veiculação dentro de um mesmo grupo. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-flights-sobreposicao/) |
| [**AdOps Tamanhos de Criativo**](adops-tamanhos/) | Classifique tamanhos (LxA) como padrão IAB ou não, com orientação, proporção e área. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-tamanhos/) |
| [**AdOps Peso de Criativos**](adops-peso-criativo/) | Compare o peso de cada arquivo com o limite do seu tipo e veja quem estoura. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-peso-criativo/) |
| [**AdOps Validador de Nomes em Lote**](adops-validador-nomes/) | Valide uma lista de nomes (campanhas, placements, criativos) contra regras de separador, segmentos, tamanho, caixa e caracteres. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-validador-nomes/) |
| [**AdOps Validador de URLs em Lote**](adops-validador-urls/) | Cole URLs de destino e veja protocolo, domínio, parâmetros UTM faltando, parâmetros repetidos, espaços e tamanho. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-validador-urls/) |
| [**AdOps Verba Mensal por Flight**](adops-verba-mensal/) | Distribua a verba de cada flight pelos meses, proporcional aos dias, e some o total mensal (útil para forecast e faturamento). | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-verba-mensal/) |
| [**AdOps Durações de Vídeo**](adops-duracao-video/) | Classifique durações de criativos de vídeo como padrão (6, 10, 15, 20, 30, 45, 60 s) e veja o mais próximo e o custo relativo. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-duracao-video/) |
| [**AdOps Conciliação de Faturamento**](adops-conciliacao-faturamento/) | Compare o que foi faturado com o que seria devido pela entrega real (impressões ÷ 1000 × CPM) e veja a diferença por campanha. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-conciliacao-faturamento/) |
| [**AdOps Make-good e Prorrogação**](adops-make-good/) | Para campanhas com entrega abaixo do contratado, calcule o déficit, o ritmo necessário e quantos dias a mais ou qual compensação seria preciso. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-make-good/) |
| [**AdOps CPM Efetivo de Pacote**](adops-cpm-efetivo-pacote/) | Calcule o CPM efetivo de um pacote que mistura itens pagos e bonificados, e o desconto real frente à tabela. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-cpm-efetivo-pacote/) |
| [**AdOps Bruto, Líquido, Fee e Impostos**](adops-bruto-liquido/) | Converta entre mídia líquida, bruta (com comissão), fee e valor da nota, e descubra quanto sobra de mídia em um orçamento. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-bruto-liquido/) |
| [**AdOps Prazo de Entrega de Criativos**](adops-prazo-criativos/) | Confira se os criativos chegaram com o prazo de dias úteis exigido antes da veiculação, considerando feriados informados. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-prazo-criativos/) |
| [**AdOps Entrega Diária vs Plano**](adops-entrega-diaria/) | Compare a entrega diária com o plano, acumule e destaque dias abaixo do esperado e a tendência de fechamento. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-entrega-diaria/) |
| [**AdOps Fill Rate e eCPM de Inventário**](adops-fill-rate/) | Do lado do publisher: fill rate, eCPM e RPM por bloco de inventário, com as perdas por não preenchimento. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-fill-rate/) |
| [**AdOps IVT e Crédito Devido**](adops-ivt-credito/) | Calcule as taxas de tráfego inválido (GIVT e SIVT) por campanha e o crédito a pedir pelas impressões inválidas. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-ivt-credito/) |
| [**FO Resumo de Campanha para o Cliente**](fo-resumo-campanha/) | A partir dos números por canal, gere os KPIs consolidados, a tabela por canal e um texto pronto para colar no e-mail ou relatório. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/fo-resumo-campanha/) |
| [**FO Comparativo entre Períodos**](fo-comparativo-periodos/) | Compare métricas entre dois períodos, com variação absoluta e percentual, avaliação (melhora ou piora) e frases prontas. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/fo-comparativo-periodos/) |
| [**FO Meta × Realizado (Semáforo)**](fo-meta-realizado/) | Calcule o atingimento de cada KPI contra a meta, respeitando o sentido (maior ou menor é melhor), com semáforo. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/fo-meta-realizado/) |
| [**Dados Formatar Números**](dados-formatar-numeros/) | Converta uma lista de números entre os formatos brasileiro (1.234,56) e internacional (1,234.56), e sinalize os ambíguos. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/dados-formatar-numeros/) |
| [**Dados Normalizar Datas**](dados-normalizar-datas/) | Converta datas em formatos misturados para um padrão único (ISO, brasileiro ou americano) e mostre o dia da semana. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/dados-normalizar-datas/) |
| [**Dados Limpar Texto em Lote**](dados-limpar-texto/) | Limpe uma lista de textos: espaços, acentos, caixa, caracteres especiais e separadores, com antes e depois lado a lado. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/dados-limpar-texto/) |
| [**Dados Gerar Combinações**](dados-combinacoes/) | Gere todas as combinações de várias listas (ex.: veículos × formatos × tamanhos) aplicando um modelo de nome. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/dados-combinacoes/) |
| [**Dados Gerador de Calendário**](dados-calendario/) | Gere uma lista de datas entre dois dias (diária, semanal, quinzenal ou mensal) com dia da semana, semana ISO, mês e trimestre. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/dados-calendario/) |
| [**TI Validador de Matriz RACI**](ti-matriz-raci/) | Valide uma matriz RACI: exatamente um Accountable por atividade, ao menos um Responsible, e a carga de cada pessoa. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/ti-matriz-raci/) |
| [**TI Inventário de Licenças**](ti-licencas/) | Compare licenças compradas com as em uso e veja ociosas, estouros e a economia possível por software. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/ti-licencas/) |
| [**TI Planejamento de Capacidade**](ti-capacidade/) | Projete quando cada recurso (armazenamento, licenças, cota) atinge o limite com base no uso atual e no crescimento mensal. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/ti-capacidade/) |
| [**TI Criticidade de Serviços (BIA)**](ti-criticidade-servicos/) | Classifique serviços por criticidade a partir de impacto financeiro, usuários, RTO e RPO, para priorizar recuperação e investimento. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/ti-criticidade-servicos/) |
| [**TI Conferência de Backups vs RPO**](ti-backup-rpo/) | Compare a data do último backup bem-sucedido de cada sistema com o RPO combinado e veja quem está fora. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/ti-backup-rpo/) |
| [**TI Matriz de Riscos (Inerente e Residual)**](ti-matriz-risco/) | Calcule o risco inerente (probabilidade × impacto) e o residual após controles, com classificação e priorização. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/ti-matriz-risco/) |
| [**TI Custo de Incidentes**](ti-custo-incidente/) | Estime o custo de cada incidente (produtividade perdida, equipe de resposta e receita afetada) para justificar prevenção. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/ti-custo-incidente/) |
| [**TI Progresso de OKRs**](ti-okr-progresso/) | Calcule o progresso de cada resultado-chave (KR) entre o ponto de partida e a meta, e a média por objetivo. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/ti-okr-progresso/) |
| [**AdOps UTMs em Colunas**](adops-utm-lote/) | Quebre uma lista de URLs em colunas: domínio, caminho, cada UTM e os demais parâmetros, pronta para copiar para planilha. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-utm-lote/) |
| [**AdOps Nomes contra Dicionário**](adops-dicionario-check/) | Valide nomes segmentados contra um dicionário de valores permitidos por posição (ex.: canal na posição 3, formato na 4). | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-dicionario-check/) |
| [**AdOps Conferência de VAST**](adops-vast-check/) | Cole o XML de uma tag VAST e veja versão, duração, arquivos de mídia, trackers, clique e alertas comuns. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-vast-check/) |
| [**P2C Intervalo de Confiança de CPA**](p2c-cpa-intervalo/) | Estime a faixa provável do CPA de cada campanha a partir de custo e conversões, e veja se a diferença entre elas é relevante. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-cpa-intervalo/) |
| [**P2C Efeito Mínimo Detectável e Poder**](p2c-mde-poder/) | Com a amostra que você tem, descubra o menor lift detectável e o poder estatístico para lifts de 5% a 50%. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/p2c-mde-poder/) |
| [**Dados Comparar Duas Tabelas (Diff)**](dados-comparar-tabelas/) | Compare duas versões de uma tabela pela chave: linhas novas, removidas e células alteradas. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/dados-comparar-tabelas/) |
| [**Dados Ordenar e Filtrar**](dados-ordenar-filtrar/) | Filtre linhas por uma condição em uma coluna e ordene o resultado por outra, sem abrir planilha. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/dados-ordenar-filtrar/) |
| [**Dados Tabela Cruzada (Pivot)**](dados-pivot/) | Cruze duas colunas (linhas × colunas) e some, conte ou tire a média de uma terceira, com totais. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/dados-pivot/) |
| [**AdOps Testador de Regex em Lote**](adops-regex-teste/) | Teste uma expressão regular contra uma lista de textos e veja quem casa por inteiro, parcialmente ou não, com os grupos capturados. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-regex-teste/) |
| [**Dados Amostra Aleatória**](dados-amostra/) | Sorteie N linhas de uma lista ou tabela de forma reproduzível (com semente), mantendo ou não a ordem original. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/dados-amostra/) |
| [**Dados Concatenar Colunas**](dados-concatenar/) | Monte uma nova coluna juntando outras com um modelo (ex.: {1}_{2}_{3}), linha a linha, e copie o resultado. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/dados-concatenar/) |
| [**Dados Contar Valores**](dados-contar-valores/) | Conte quantas vezes cada valor aparece em uma coluna, com percentual e acumulado. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/dados-contar-valores/) |
| [**AdOps Conciliação em 3 Vias**](adops-conciliacao-3vias/) | Cruze ad server, DSP e nota faturada: discrepância entre os sistemas, valor devido por cada fonte e o que foi cobrado a mais. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-conciliacao-3vias/) |
| [**FO Top e Bottom Performers**](fo-top-bottom/) | Liste os melhores (top) e os piores (bottom) itens — campanhas, criativos, placements — por uma métrica, com a participação de cada um no total. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/fo-top-bottom/) |
| [**FO Comparação Lado a Lado**](fo-lado-a-lado/) | Compare duas campanhas, canais ou fornecedores lado a lado: valor de cada um, diferença, índice B÷A e quem vence em cada métrica. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/fo-lado-a-lado/) |
| [**FO Destaques por Dia**](fo-destaques-dias/) | A partir de uma série diária, ache os melhores e piores dias, a média, a tendência da última semana e o dia da semana que mais rende. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/fo-destaques-dias/) |
| [**AdOps Posição: Topo × Lateral × Rodapé**](adops-posicoes/) | Compare o desempenho por posição do anúncio na página (topo, lateral, rodapé ou outras) e veja onde a verba rende mais. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-posicoes/) |
| [**AdOps Fila de Tarefas e Prazos**](adops-fila-tarefas/) | Ordene as tarefas da operação por prazo e prioridade e veja a data prevista de cada uma, dado o tempo disponível por dia. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-fila-tarefas/) |
| [**FO Participação: Verba × Resultado por Canal**](fo-participacao-canal/) | Compare a fatia da verba com a fatia do resultado de cada canal e ache quem entrega mais (ou menos) do que custa. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/fo-participacao-canal/) |
| [**FO Funil de Conversão**](fo-funil/) | Informe as etapas do funil e veja a taxa entre etapas, a taxa acumulada e onde está a maior perda. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/fo-funil/) |
| [**FO Contribuição para o Crescimento**](fo-contribuicao-crescimento/) | Compare dois períodos por canal e veja quanto cada um contribuiu para a alta ou queda do total. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/fo-contribuicao-crescimento/) |
| [**FO Previsão de Fechamento do Mês**](fo-previsao-fechamento/) | Com o que já foi entregue até hoje, projete o fechamento do período e veja o ritmo necessário para bater a meta. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/fo-previsao-fechamento/) |
| [**AdOps Cobertura de Criativos por Placement**](adops-cobertura-criativos/) | Confira se cada placement tem o número mínimo de criativos ativos e quais tamanhos estão faltando. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-cobertura-criativos/) |
| [**AdOps Rotação de Criativos por Peso**](adops-rotacao-peso/) | Converta os pesos de rotação em percentuais e em impressões esperadas por criativo, e compare com a entrega real. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-rotacao-peso/) |
| [**AdOps Frequência e Efeito do Cap**](adops-frequency-cap/) | A partir da distribuição de frequência, calcule a frequência média e quantas impressões estão acima de um cap escolhido. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-frequency-cap/) |
| [**AdOps Janelas de Veiculação**](adops-janela-veiculacao/) | Para cada campanha, veja duração, dias úteis e fins de semana, quantos dias faltam e quais encerram em breve. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-janela-veiculacao/) |
| [**AdOps CPM Acima do Teto**](adops-cpm-teto/) | Compare o CPM real de cada linha com o teto combinado e calcule quanto foi gasto acima do teto. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-cpm-teto/) |
| [**FO Texto de Insights**](fo-texto-insights/) | Informe as métricas de dois períodos e receba destaques e pontos de atenção em frases prontas para o relatório ao cliente. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/fo-texto-insights/) |
| [**FO Retenção por Coorte**](fo-retencao-coortes/) | A partir do tamanho de cada coorte e de quantos voltaram em cada marco, calcule as taxas de retenção e compare coortes. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/fo-retencao-coortes/) |
| [**AdOps Checklist de QA com Progresso**](adops-checklist-qa/) | Cole os itens do QA com o status de cada um e veja o progresso, o que bloqueia o lançamento e o que falta conferir. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-checklist-qa/) |
| [**AdOps Carga de Trabalho por Pessoa**](adops-carga-pessoa/) | Some as horas das tarefas por responsável e compare com a capacidade do período para ver quem está sobrecarregado. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-carga-pessoa/) |
| [**AdOps Aging de Pendências**](adops-aging-pendencias/) | Classifique pendências por idade (0–2, 3–7, 8–14, 15+ dias) e veja as mais antigas e quanto cada faixa pesa. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-aging-pendencias/) |
| [**AdOps Escala de Plantão**](adops-escala-plantao/) | Gere uma escala de plantão em rodízio entre as pessoas, por dia, com a contagem de plantões de cada uma. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-escala-plantao/) |
| [**AdOps Cobertura de Equipe (Férias e Folgas)**](adops-cobertura-equipe/) | A partir das ausências de cada pessoa, veja quantas pessoas estão disponíveis em cada dia e quais dias ficam abaixo do mínimo. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-cobertura-equipe/) |
| [**FO Verba Necessária para a Meta**](fo-verba-necessaria/) | Informe a meta de resultado e o custo por resultado atual e veja a verba necessária, com cenários de eficiência melhor ou pior. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/fo-verba-necessaria/) |
| [**AdOps Prioridade de Otimização**](adops-prioridade-otimizacao/) | Compare o CPA de cada linha com a meta e ordene por desperdício estimado: onde ajustar primeiro rende mais. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-prioridade-otimizacao/) |
| [**AdOps Horas Trabalhadas na Semana**](adops-horas-semana/) | Some as horas lançadas por pessoa e por dia da semana e aponte quem passou da carga semanal. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-horas-semana/) |
| [**AdOps Conversão de Moedas**](adops-conversao-moeda/) | Converta uma lista de valores em várias moedas para reais usando as cotações que você informar, com total por moeda. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-conversao-moeda/) |
| [**FO Mapa de Calor: Dia × Horário**](fo-mapa-calor-horario/) | A partir de resultados por dia da semana e hora, monte a matriz dia × faixa de horas e destaque os melhores horários. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/fo-mapa-calor-horario/) |
| [**AdOps Tempo de Aprovação**](adops-tempo-aprovacao/) | Meça quanto tempo cada criativo ou item leva da entrega à aprovação, a mediana, o percentil 90 e o que estourou o prazo. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-tempo-aprovacao/) |
| [**FO Mensagem Rápida de Resultados**](fo-mensagem-rapida/) | Transforme uma lista de métricas em uma mensagem curta e organizada para enviar por WhatsApp, Slack ou e-mail. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/fo-mensagem-rapida/) |
| [**AdOps Prazo em Dias Úteis**](adops-prazo-dias-uteis/) | Some ou subtraia dias úteis de uma data (pulando fins de semana e os feriados que você listar) ou conte os dias úteis entre duas datas. | [🔗 Abrir](https://falssp.github.io/Projeto-NC/ferramentas/adops-prazo-dias-uteis/) |

<!-- links:start -->
---
## Navegação

### Subpastas

- [📁 ad-name-sync](ad-name-sync/README.md) — Ad Name Sync · NC Tools
- [📁 adops-aging-pendencias](adops-aging-pendencias/README.md) — AdOps Aging de Pendências
- [📁 adops-bruto-liquido](adops-bruto-liquido/README.md) — AdOps Bruto, Líquido, Fee e Impostos
- [📁 adops-carga-pessoa](adops-carga-pessoa/README.md) — AdOps Carga de Trabalho por Pessoa
- [📁 adops-checklist-qa](adops-checklist-qa/README.md) — AdOps Checklist de QA com Progresso
- [📁 adops-cobertura-criativos](adops-cobertura-criativos/README.md) — AdOps Cobertura de Criativos por Placement
- [📁 adops-cobertura-equipe](adops-cobertura-equipe/README.md) — AdOps Cobertura de Equipe (Férias e Folgas)
- [📁 adops-conciliacao-3vias](adops-conciliacao-3vias/README.md) — AdOps Conciliação em 3 Vias
- [📁 adops-conciliacao-faturamento](adops-conciliacao-faturamento/README.md) — AdOps Conciliação de Faturamento
- [📁 adops-conversao-moeda](adops-conversao-moeda/README.md) — AdOps Conversão de Moedas
- [📁 adops-cpm-efetivo-pacote](adops-cpm-efetivo-pacote/README.md) — AdOps CPM Efetivo de Pacote
- [📁 adops-cpm-teto](adops-cpm-teto/README.md) — AdOps CPM Acima do Teto
- [📁 adops-dicionario-check](adops-dicionario-check/README.md) — AdOps Nomes contra Dicionário
- [📁 adops-duracao-video](adops-duracao-video/README.md) — AdOps Durações de Vídeo
- [📁 adops-entrega-diaria](adops-entrega-diaria/README.md) — AdOps Entrega Diária vs Plano
- [📁 adops-escala-plantao](adops-escala-plantao/README.md) — AdOps Escala de Plantão
- [📁 adops-fila-tarefas](adops-fila-tarefas/README.md) — AdOps Fila de Tarefas e Prazos
- [📁 adops-fill-rate](adops-fill-rate/README.md) — AdOps Fill Rate e eCPM de Inventário
- [📁 adops-flights-sobreposicao](adops-flights-sobreposicao/README.md) — AdOps Sobreposição e Buracos de Flights
- [📁 adops-frequency-cap](adops-frequency-cap/README.md) — AdOps Frequência e Efeito do Cap
- [📁 adops-horas-semana](adops-horas-semana/README.md) — AdOps Horas Trabalhadas na Semana
- [📁 adops-ivt-credito](adops-ivt-credito/README.md) — AdOps IVT e Crédito Devido
- [📁 adops-janela-veiculacao](adops-janela-veiculacao/README.md) — AdOps Janelas de Veiculação
- [📁 adops-macros-tag](adops-macros-tag/README.md) — AdOps Verificador de Macros em Tags
- [📁 adops-make-good](adops-make-good/README.md) — AdOps Make-good e Prorrogação
- [📁 adops-peso-criativo](adops-peso-criativo/README.md) — AdOps Peso de Criativos
- [📁 adops-posicoes](adops-posicoes/README.md) — AdOps Posição: Topo × Lateral × Rodapé
- [📁 adops-prazo-criativos](adops-prazo-criativos/README.md) — AdOps Prazo de Entrega de Criativos
- [📁 adops-prazo-dias-uteis](adops-prazo-dias-uteis/README.md) — AdOps Prazo em Dias Úteis
- [📁 adops-prioridade-otimizacao](adops-prioridade-otimizacao/README.md) — AdOps Prioridade de Otimização
- [📁 adops-regex-teste](adops-regex-teste/README.md) — AdOps Testador de Regex em Lote
- [📁 adops-rotacao-peso](adops-rotacao-peso/README.md) — AdOps Rotação de Criativos por Peso
- [📁 adops-tamanhos](adops-tamanhos/README.md) — AdOps Tamanhos de Criativo
- [📁 adops-tempo-aprovacao](adops-tempo-aprovacao/README.md) — AdOps Tempo de Aprovação
- [📁 adops-utm-lote](adops-utm-lote/README.md) — AdOps UTMs em Colunas
- [📁 adops-validador-nomes](adops-validador-nomes/README.md) — AdOps Validador de Nomes em Lote
- [📁 adops-validador-urls](adops-validador-urls/README.md) — AdOps Validador de URLs em Lote
- [📁 adops-vast-check](adops-vast-check/README.md) — AdOps Conferência de VAST
- [📁 adops-verba-mensal](adops-verba-mensal/README.md) — AdOps Verba Mensal por Flight
- [📁 adp-builder](adp-builder/README.md) — ADP Builder
- [📁 adops-mensuracao](adops-mensuracao/README.md) — AdOps Mensuração
- [📁 adserver-map](adserver-map/README.md) — Mapa de Ad Servers
- [📁 agenda-nc](agenda-nc/README.md) — Agenda de NC
- [📁 ai-detector](ai-detector/README.md) — AI Detector · NC Tools
- [📁 ai-gov-ref](ai-gov-ref/README.md) — Governança de IA — Referência
- [📁 alcance-budget](alcance-budget/README.md) — Calculadora de Alcance e Budget
- [📁 analisador-atribuicao](analisador-atribuicao/README.md) — Atribuição Multi-Touch
- [📁 analisador-criativos](analisador-criativos/README.md) — Analisador de Criativos
- [📁 analisador-discrepancia](analisador-discrepancia/README.md) — Analisador de Discrepância
- [📁 analisador-floodlight](analisador-floodlight/README.md) — Analisador de Floodlight
- [📁 analisador-funil](analisador-funil/README.md) — 📊 Analisador de Funil de Conversão
- [📁 analisador-nc](analisador-nc/README.md) — Analisador de NC
- [📁 analisador-p2c](analisador-p2c/README.md) — Analisador de Path to Conversion
- [📁 analisador-qualidade-lead](analisador-qualidade-lead/README.md) — Analisador de Qualidade de Lead
- [📁 analisador-relatorio-csv](analisador-relatorio-csv/README.md) — Analisador de Relatório de Plataforma
- [📁 analisador-sazonalidade](analisador-sazonalidade/README.md) — Sazonalidade
- [📁 analisador-viewability](analisador-viewability/README.md) — Analisador de Viewability
- [📁 arquitetura-ref](arquitetura-ref/README.md) — Arquitetura Empresarial — Referência
- [📁 audience-overlap](audience-overlap/README.md) — Calculadora de Audience Overlap
- [📁 auditor-vast](auditor-vast/README.md) — Auditor de Tag VAST
- [📁 auditoria-ti-ref](auditoria-ti-ref/README.md) — Auditoria de TI — Referência
- [📁 benchmarks-br](benchmarks-br/README.md) — 📊 Benchmarks de Mercado Digital BR
- [📁 biblioteca-formatos](biblioteca-formatos/README.md)
- [📁 brand-safety-checklist](brand-safety-checklist/README.md) — Brand Safety Checklist
- [📁 brand-safety-report](brand-safety-report/README.md) — Relatório de Brand Safety
- [📁 branded-buzz-taxo](branded-buzz-taxo/README.md) — Branded Buzz Taxonomy
- [📁 brief-criativo](brief-criativo/README.md) — Brief de Criativo
- [📁 budget-distribuidor](budget-distribuidor/README.md) — Distribuidor de Budget
- [📁 bulk-adform](bulk-adform/README.md) — Bulk Adform
- [📁 bulk-amazon-dsp](bulk-amazon-dsp/README.md) — Bulk Amazon DSP
- [📁 bulk-amazon-sponsored](bulk-amazon-sponsored/README.md) — Bulk Amazon Sponsored Ads
- [📁 bulk-audience-plan](bulk-audience-plan/README.md) — Bulk Plano de Audiências
- [📁 bulk-celtra](bulk-celtra/README.md) — Bulk Celtra
- [📁 bulk-creative-matrix](bulk-creative-matrix/README.md) — Bulk Matriz de Criativos
- [📁 bulk-criteo](bulk-criteo/README.md) — Bulk Criteo
- [📁 bulk-flashtalking](bulk-flashtalking/README.md) — Bulk Flashtalking
- [📁 bulk-floodlight-plan](bulk-floodlight-plan/README.md) — Bulk Plano de Conversões
- [📁 bulk-ga4-events](bulk-ga4-events/README.md) — Bulk GA4 Plano de Eventos
- [📁 bulk-google-ads](bulk-google-ads/README.md) — Bulk Google Ads (Search)
- [📁 bulk-google-cm360](bulk-google-cm360/README.md) — Bulk CM360 (estilo Bulkdozer)
- [📁 bulk-google-dv360](bulk-google-dv360/README.md) — Bulk DV360 (estilo SDF simplificado)
- [📁 bulk-google-gam](bulk-google-gam/README.md) — Bulk Google Ad Manager
- [📁 bulk-gtm-plan](bulk-gtm-plan/README.md) — Bulk GTM Plano de Tags
- [📁 fo-contribuicao-crescimento](fo-contribuicao-crescimento/README.md) — FO Contribuição para o Crescimento
- [📁 fo-destaques-dias](fo-destaques-dias/README.md) — FO Destaques por Dia
- [📁 fo-funil](fo-funil/README.md) — FO Funil de Conversão
- [📁 fo-lado-a-lado](fo-lado-a-lado/README.md) — FO Comparação Lado a Lado
- [📁 fo-mapa-calor-horario](fo-mapa-calor-horario/README.md) — FO Mapa de Calor: Dia × Horário
- [📁 fo-mensagem-rapida](fo-mensagem-rapida/README.md) — FO Mensagem Rápida de Resultados
- [📁 fo-participacao-canal](fo-participacao-canal/README.md) — FO Participação: Verba × Resultado por Canal
- [📁 fo-previsao-fechamento](fo-previsao-fechamento/README.md) — FO Previsão de Fechamento do Mês
- [📁 fo-retencao-coortes](fo-retencao-coortes/README.md) — FO Retenção por Coorte
- [📁 fo-texto-insights](fo-texto-insights/README.md) — FO Texto de Insights
- [📁 fo-top-bottom](fo-top-bottom/README.md) — FO Top e Bottom Performers
- [📁 fo-verba-necessaria](fo-verba-necessaria/README.md) — FO Verba Necessária para a Meta
- [📁 hub-dados](hub-dados/README.md) — Hub Dados — Excel sem Excel
- [📁 hub-adops](hub-adops/README.md) — Hub AdOps — operação de campanhas
- [📁 hub-p2c](hub-p2c/README.md) — Hub P2C — análise e performance
- [📁 hub-ti](hub-ti/README.md) — Hub TI — ITIL, acessos e segurança
- [📁 hub-fo](hub-fo/README.md) — Hub Front Office — relatórios
- [📁 hub-nc](hub-nc/README.md) — Hub NC — nomenclatura por linha
- [📁 estudio-nc](estudio-nc/README.md) — Estúdio NC
- [📁 validador-planilha](validador-planilha/README.md) — Validador de Planilha NC
- [📁 nomes-parecidos](nomes-parecidos/README.md) — Nomes Parecidos
- [📁 bulk-hub](bulk-hub/README.md) — Hub de Bulk Sheets
- [📁 bulk-innovid](bulk-innovid/README.md) — Bulk Innovid
- [📁 bulk-kwai-ads](bulk-kwai-ads/README.md) — Bulk Kwai Ads
- [📁 bulk-linkedin-ads](bulk-linkedin-ads/README.md) — Bulk LinkedIn Ads
- [📁 bulk-media-plan](bulk-media-plan/README.md) — Bulk Plano de Mídia
- [📁 bulk-mercadolivre-ads](bulk-mercadolivre-ads/README.md) — Bulk Mercado Livre Ads
- [📁 bulk-meta-ads](bulk-meta-ads/README.md) — Bulk Meta Ads
- [📁 bulk-microsoft-ads](bulk-microsoft-ads/README.md) — Bulk Microsoft Advertising
- [📁 bulk-nc-dictionary](bulk-nc-dictionary/README.md) — Bulk Dicionário de Valores NC
- [📁 bulk-outbrain](bulk-outbrain/README.md) — Bulk Outbrain
- [📁 bulk-pinterest-ads](bulk-pinterest-ads/README.md) — Bulk Pinterest Ads
- [📁 bulk-reddit-ads](bulk-reddit-ads/README.md) — Bulk Reddit Ads
- [📁 bulk-rename-nc](bulk-rename-nc/README.md) — Renomeador NC em Massa
- [📁 bulk-shopee-ads](bulk-shopee-ads/README.md) — Bulk Shopee Ads
- [📁 bulk-sizmek](bulk-sizmek/README.md) — Bulk Sizmek (legado)
- [📁 bulk-snap-ads](bulk-snap-ads/README.md) — Bulk Snapchat Ads
- [📁 bulk-spotify-ads](bulk-spotify-ads/README.md) — Bulk Spotify Ads
- [📁 bulk-stackadapt](bulk-stackadapt/README.md) — Bulk StackAdapt
- [📁 bulk-taboola](bulk-taboola/README.md) — Bulk Taboola
- [📁 bulk-tiktok-ads](bulk-tiktok-ads/README.md) — Bulk TikTok Ads
- [📁 bulk-trafficking](bulk-trafficking/README.md) — Editor de Trafficking em Lote
- [📁 bulk-ttd](bulk-ttd/README.md) — Bulk The Trade Desk
- [📁 bulk-utm-matrix](bulk-utm-matrix/README.md) — Bulk Matriz de UTMs
- [📁 bulk-x-ads](bulk-x-ads/README.md) — Bulk X Ads
- [📁 bulk-xandr](bulk-xandr/README.md) — Bulk Xandr / Microsoft Invest
- [📁 bulk-yahoo-dsp](bulk-yahoo-dsp/README.md) — Bulk Yahoo DSP
- [📁 calculadora-adops](calculadora-adops/README.md) — Calculadora AdOps
- [📁 calculadora-alcance](calculadora-alcance/README.md) — Calculadora de Alcance e Cobertura
- [📁 calculadora-alcance-cobertura](calculadora-alcance-cobertura/README.md) — Calculadora de Alcance e Cobertura
- [📁 calculadora-atencao](calculadora-atencao/README.md) — Atenção
- [📁 calculadora-brand-lift](calculadora-brand-lift/README.md) — Calculadora Brand Lift
- [📁 calculadora-brand-safety](calculadora-brand-safety/README.md) — Brand Safety
- [📁 calculadora-budget-mix](calculadora-budget-mix/README.md) — Calculadora de Budget Mix
- [📁 calculadora-cpa-meta](calculadora-cpa-meta/README.md) — Calculadora de CPA Meta
- [📁 calculadora-cpm](calculadora-cpm/README.md) — Calculadora CPM/CPC/CPA
- [📁 calculadora-cpm-cpc](calculadora-cpm-cpc/README.md) — Calculadora CPM / CPC / CPA
- [📁 calculadora-cpm-efetivo](calculadora-cpm-efetivo/README.md) — Calculadora de CPM Efetivo
- [📁 calculadora-cpv-video](calculadora-cpv-video/README.md) — Calculadora CPV / VCR
- [📁 calculadora-cross-device](calculadora-cross-device/README.md) — Cross-Device
- [📁 calculadora-ctr-otimizacao](calculadora-ctr-otimizacao/README.md) — Calculadora de CTR e Otimização
- [📁 calculadora-frequencia](calculadora-frequencia/README.md) — Calculadora de Frequência
- [📁 calculadora-frequencia-cap](calculadora-frequencia-cap/README.md) — Calculadora de Frequency Cap
- [📁 calculadora-grp](calculadora-grp/README.md) — Calculadora de GRP/TRP
- [📁 calculadora-incrementalidade](calculadora-incrementalidade/README.md) — Calculadora de Incrementalidade
- [📁 calculadora-lift](calculadora-lift/README.md) — Calculadora de Lift / Incrementalidade
- [📁 calculadora-ltv-cac](calculadora-ltv-cac/README.md) — Calculadora de LTV e CAC
- [📁 calculadora-metricas](calculadora-metricas/README.md) — Calculadora de Métricas
- [📁 calculadora-midia](calculadora-midia/README.md) — Calculadora de Mídia
- [📁 calculadora-pacing](calculadora-pacing/README.md) — Pacing
- [📁 calculadora-reach](calculadora-reach/README.md) — Calculadora de Reach & Frequency
- [📁 calculadora-remarketing](calculadora-remarketing/README.md) — Remarketing
- [📁 calculadora-roas](calculadora-roas/README.md) — 💰 Calculadora de ROAS e Break-even
- [📁 calculadora-roas-breakeven](calculadora-roas-breakeven/README.md) — Calculadora ROAS / Break-even
- [📁 calculadora-roas-mer](calculadora-roas-mer/README.md) — Calculadora de ROAS e MER
- [📁 calculadora-share-of-voice](calculadora-share-of-voice/README.md) — Share of Voice
- [📁 calculadora-verba](calculadora-verba/README.md) — Calculadora de Verba
- [📁 calculadora-viewability](calculadora-viewability/README.md) — Calculadora de Viewability
- [📁 calendario-sazonalidade](calendario-sazonalidade/README.md) — Calendário de Sazonalidade
- [📁 campaign-local](campaign-local/README.md)
- [📁 campaign-setup-guide](campaign-setup-guide/README.md) — Campaign Setup Guide
- [📁 char-cleaner](char-cleaner/README.md) — Removedor de Caracteres · NC Tools
- [📁 checklist-campanha](checklist-campanha/README.md) — Checklist de Campanha
- [📁 checklist-encerramento](checklist-encerramento/README.md) — Checklist de Encerramento de Campanha
- [📁 checklist-golive](checklist-golive/README.md) — Checklist de Go-Live
- [📁 checklist-preflight](checklist-preflight/README.md) — Checklist de Pre-flight
- [📁 checklist-qa](checklist-qa/README.md) — QA Checklist
- [📁 checklist-tag-impl](checklist-tag-impl/README.md) — ✅ Checklist de Implementação de Tag
- [📁 cloud-gov-ref](cloud-gov-ref/README.md) — Governança Cloud — Referência
- [📁 cobit-ref](cobit-ref/README.md) — COBIT 2019 — Referência
- [📁 comparador-adp](comparador-adp/README.md) — Comparador de Estruturas · NC Tools
- [📁 comparador-atribuicao](comparador-atribuicao/README.md) — ⏱️ Comparador de Janelas de Atribuição
- [📁 comparador-nc](comparador-nc/README.md) — Comparador de NC
- [📁 comparador-plataformas](comparador-plataformas/README.md) — Comparador de Plataformas
- [📁 comparador-tag](comparador-tag/README.md) — Comparador de Tag
- [📁 compliance-br-ref](compliance-br-ref/README.md) — Conformidade Regulatória BR — Referência
- [📁 conditional-format-builder](conditional-format-builder/README.md) — Conditional Format Builder — NC Tool · Unilever BR
- [📁 consolidador-multiplataforma](consolidador-multiplataforma/README.md) — Consolidador Multi-Plataforma
- [📁 contador-adp](contador-adp/README.md) — Contador ADP · NC Tools
- [📁 continuidade-ref](continuidade-ref/README.md) — Continuidade de Negócios — Referência
- [📁 conversor-fusos](conversor-fusos/README.md) — Conversor de Fusos
- [📁 conversor-metricas](conversor-metricas/README.md) — 🔢 Conversor de Métricas
- [📁 conversor-sep](conversor-sep/README.md) — Conversor de Separador
- [📁 cpm-calc](cpm-calc/README.md) — Calculadora CPM Equivalente
- [📁 creative-taxonomy](creative-taxonomy/README.md) — Creative Taxonomy
- [📁 cruzador-ids](cruzador-ids/README.md) — 🔗 Cruzador de IDs — ADP × RM
- [📁 dados-agrupar](dados-agrupar/README.md) — Dados Agrupar e Somar
- [📁 dados-amostra](dados-amostra/README.md) — Dados Amostra Aleatória
- [📁 dados-calendario](dados-calendario/README.md) — Dados Gerador de Calendário
- [📁 dados-combinacoes](dados-combinacoes/README.md) — Dados Gerar Combinações
- [📁 dados-comparar-cabecalhos](dados-comparar-cabecalhos/README.md) — Dados Comparar Cabeçalhos
- [📁 dados-comparar-listas](dados-comparar-listas/README.md) — Dados Comparar Listas
- [📁 dados-comparar-tabelas](dados-comparar-tabelas/README.md) — Dados Comparar Duas Tabelas (Diff)
- [📁 dados-concatenar](dados-concatenar/README.md) — Dados Concatenar Colunas
- [📁 dados-contar-valores](dados-contar-valores/README.md) — Dados Contar Valores
- [📁 dados-dividir-coluna](dados-dividir-coluna/README.md) — Dados Dividir Coluna
- [📁 dados-duplicados](dados-duplicados/README.md) — Dados Achar Duplicados
- [📁 dados-formatar-numeros](dados-formatar-numeros/README.md) — Dados Formatar Números
- [📁 dados-limpar-texto](dados-limpar-texto/README.md) — Dados Limpar Texto em Lote
- [📁 dados-normalizar-datas](dados-normalizar-datas/README.md) — Dados Normalizar Datas
- [📁 dados-ordenar-filtrar](dados-ordenar-filtrar/README.md) — Dados Ordenar e Filtrar
- [📁 dados-pivot](dados-pivot/README.md) — Dados Tabela Cruzada (Pivot)
- [📁 dados-procv](dados-procv/README.md) — Dados PROCV entre Duas Tabelas
- [📁 dados-resumo-colunas](dados-resumo-colunas/README.md) — Dados Resumo das Colunas
- [📁 dados-transpor](dados-transpor/README.md) — Dados Transpor Tabela
- [📁 dashboard-cn](dashboard-cn/README.md) — Dashboard Campaign Local (CN Code)
- [📁 dashboard-jira](dashboard-jira/README.md) — [UL] Dashboard_Taxonomias
- [📁 decodificador-tcf](decodificador-tcf/README.md) — Decodificador TCF Consent String
- [📁 decodificador-url](decodificador-url/README.md) — Decodificador de URL de Tracking
- [📁 decodificador-vast](decodificador-vast/README.md) — Decodificador VAST
- [📁 decodificador-vast-url](decodificador-vast-url/README.md) — Decodificador de VAST URL
- [📁 detector-discrepancia](detector-discrepancia/README.md) — Detector de Discrepância
- [📁 devsecops-ref](devsecops-ref/README.md) — DevSecOps — Referência
- [📁 dicionario-comparador](dicionario-comparador/README.md) — Dicionário Comparador
- [📁 dict-cross](dict-cross/README.md) — Dict Cross
- [📁 discrepancia](discrepancia/README.md) — Troubleshooter de Discrepância
- [📁 excel-reference](excel-reference/README.md) — Excel Reference — NC Tool · Unilever BR
- [📁 exportador-nc](exportador-nc/README.md) — Exportador NC — Documento de Nomenclatura
- [📁 extractor-formulas](extractor-formulas/README.md) — Extractor de Fórmulas · Planilhas
- [📁 extrator-campanha](extrator-campanha/README.md) — Extrator de Campaign Local · NC Tools
- [📁 extrator-influs](extrator-influs/README.md) — Extrator de Influs · NC Tools
- [📁 floodlight-plan](floodlight-plan/README.md) — Gerador de Floodlight Plan
- [📁 fo-comparativo-periodos](fo-comparativo-periodos/README.md) — FO Comparativo entre Períodos
- [📁 fo-meta-realizado](fo-meta-realizado/README.md) — FO Meta × Realizado (Semáforo)
- [📁 fo-resumo-campanha](fo-resumo-campanha/README.md) — FO Resumo de Campanha para o Cliente
- [📁 fornecedores-ref](fornecedores-ref/README.md) — Gestão de Fornecedores — Referência
- [📁 freq-calculator](freq-calculator/README.md) — Calculadora de Frequência
- [📁 galileo-ids](galileo-ids/README.md) — Galileo IDs · Ferramentas NC Tool
- [📁 gerador-audiences](gerador-audiences/README.md) — Gerador de Audiências
- [📁 gerador-dicionario-dados](gerador-dicionario-dados/README.md) — Dicionário de Dados AdOps
- [📁 gerador-floodlight](gerador-floodlight/README.md) — 🏷️ Gerador de Tag Floodlight em Lote
- [📁 gerador-ids-ul](gerador-ids-ul/README.md) — Gerador de IDs UL · NC Tools
- [📁 gerador-naming-convention](gerador-naming-convention/README.md) — Gerador de Naming Convention
- [📁 gerador-nc](gerador-nc/README.md) — Gerador NC — Combinatório de Nomenclaturas
- [📁 gerador-nc-bulk](gerador-nc-bulk/README.md) — Gerador NC Bulk
- [📁 gerador-nomenclatura](gerador-nomenclatura/README.md) — 🏷️ Gerador de Nomenclatura em Lote
- [📁 gerador-plano-midia](gerador-plano-midia/README.md) — Gerador de Plano de Mídia
- [📁 gerador-plano-teste-ab](gerador-plano-teste-ab/README.md) — Gerador de Plano de Teste A/B
- [📁 gerador-proposta-midia](gerador-proposta-midia/README.md) — 📄 Gerador de Proposta de Mídia
- [📁 gerador-qr](gerador-qr/README.md) — Gerador de QR Code
- [📁 gerador-tag-script](gerador-tag-script/README.md) — Gerador de Tag Script
- [📁 gerador-utm](gerador-utm/README.md) — 🔗 Gerador de UTM em Lote
- [📁 gerador-utm-bulk](gerador-utm-bulk/README.md) — Gerador UTM em Massa
- [📁 gerador-vast](gerador-vast/README.md) — Gerador de VAST Tag
- [📁 gestao-acessos](gestao-acessos/README.md) — Gestão de Acessos
- [📁 glossario-adtech](glossario-adtech/README.md) — Glossário AdTech
- [📁 glossario-nc](glossario-nc/README.md) — Glossário AdTech
- [📁 governanca-ti](governanca-ti/README.md) — Governança de TI — Hub de Ferramentas
- [📁 grasp-naming](grasp-naming/README.md) — Grasp Naming
- [📁 green-it-ref](green-it-ref/README.md) — Green IT e Sustentabilidade — Referência
- [📁 historico-nc](historico-nc/README.md) — Histórico NC — Snapshots de Nomenclatura
- [📁 incidentes-ref](incidentes-ref/README.md) — Resposta a Incidentes — Referência
- [📁 influ-name](influ-name/README.md) — Influencer Name · NC Tools
- [📁 influencer-formulas](influencer-formulas/README.md) — Gerador de Fórmulas — Influencer Dicionário · NC Tools
- [📁 inspector-tag-cm360](inspector-tag-cm360/README.md) — Inspector de Tag CM360
- [📁 iso27001-ref](iso27001-ref/README.md) — ISO 27001:2022 — Referência
- [📁 itam-ref](itam-ref/README.md) — Gestão de Ativos de TI — Referência
- [📁 itil-ref](itil-ref/README.md) — ITIL 4 — Referência
- [📁 kpi-calc](kpi-calc/README.md) — Calculadora de KPIs
- [📁 lgpd-ref](lgpd-ref/README.md) — LGPD / GDPR — Referência de Privacidade
- [📁 link-extrator](link-extrator/README.md) — Extrator de Links de Influencer · NC Tools
- [📁 location](location/README.md) — Location Taxonomy · Unilever BR
- [📁 mapeador-pixels](mapeador-pixels/README.md) — Mapeador de Pixels
- [📁 mapeador-rm](mapeador-rm/README.md) — Mapeador RM → ADP · NC Tools
- [📁 merge-rm-adp](merge-rm-adp/README.md) — Merge RM→ADP · NC Tools
- [📁 monitor-campanha](monitor-campanha/README.md) — 🩺 Monitor de Saúde de Campanha
- [📁 monitor-viewability](monitor-viewability/README.md) — Viewability
- [📁 naming-audit](naming-audit/README.md) — Naming Audit
- [📁 naming-convention](naming-convention/README.md) — Naming Convention Builder
- [📁 nc-audit-log](nc-audit-log/README.md) — NC Audit Log
- [📁 nc-bulk-validator](nc-bulk-validator/README.md) — NC Bulk Validator
- [📁 nc-case-checker](nc-case-checker/README.md) — NC Case Checker
- [📁 nc-changelog](nc-changelog/README.md) — NC Changelog
- [📁 nc-convention-tester](nc-convention-tester/README.md) — NC Convention Tester
- [📁 nc-diff](nc-diff/README.md) — NC Diff
- [📁 nc-duplicate-finder](nc-duplicate-finder/README.md) — NC Duplicate Finder
- [📁 nc-glossary](nc-glossary/README.md) — NC Glossary
- [📁 nc-length-enforcer](nc-length-enforcer/README.md) — NC Length Enforcer
- [📁 nc-migration-planner](nc-migration-planner/README.md) — NC Migration Planner
- [📁 nc-pattern-finder](nc-pattern-finder/README.md) — NC Pattern Finder
- [📁 nc-preview](nc-preview/README.md) — NC Preview
- [📁 nc-rulebook](nc-rulebook/README.md) — NC Rulebook
- [📁 nc-score](nc-score/README.md) — NC Score
- [📁 nc-scorecard](nc-scorecard/README.md) — NC Scorecard
- [📁 nc-segment-counter](nc-segment-counter/README.md) — NC Segment Counter
- [📁 nc-segment-heatmap](nc-segment-heatmap/README.md) — NC Segment Heatmap
- [📁 nc-segment-map](nc-segment-map/README.md) — NC Segment Map
- [📁 nc-forbidden-chars](nc-forbidden-chars/README.md) — NC Forbidden Chars
- [📁 nc-prefix-suffix](nc-prefix-suffix/README.md) — NC Prefix / Suffix
- [📁 nc-deduplicator](nc-deduplicator/README.md) — NC Deduplicator
- [📁 nc-tokenizer](nc-tokenizer/README.md) — NC Tokenizer
- [📁 nc-position-swap](nc-position-swap/README.md) — NC Position Swap
- [📁 nc-length-report](nc-length-report/README.md) — NC Length Report
- [📁 nc-sorter](nc-sorter/README.md) — NC Sorter
- [📁 nc-regex-tester](nc-regex-tester/README.md) — NC Regex Tester
- [📁 nc-find-replace](nc-find-replace/README.md) — NC Find & Replace
- [📁 nc-numbering](nc-numbering/README.md) — NC Numbering
- [📁 nc-case-converter](nc-case-converter/README.md) — NC Case Converter
- [📁 nc-separator-converter](nc-separator-converter/README.md) — NC Separator Converter
- [📁 nc-clean-text](nc-clean-text/README.md) — NC Clean Text
- [📁 nc-split-columns](nc-split-columns/README.md) — NC Split Columns
- [📁 nc-truncate](nc-truncate/README.md) — NC Truncate
- [📁 nc-extract-position](nc-extract-position/README.md) — NC Extract Position
- [📁 nc-remove-position](nc-remove-position/README.md) — NC Remove Position
- [📁 nc-reverse](nc-reverse/README.md) — NC Reverse
- [📁 nc-segment-normalizer](nc-segment-normalizer/README.md) — NC Segment Normalizer
- [📁 nc-segment-stats](nc-segment-stats/README.md) — NC Segment Stats
- [📁 nc-template-builder](nc-template-builder/README.md) — NC Template Builder
- [📁 nc-timeline](nc-timeline/README.md) — NC Timeline
- [📁 nc-vocab-builder](nc-vocab-builder/README.md) — NC Vocab Builder
- [📁 nc-tool-gerador](nc-tool-gerador/README.md) — Gerador NC · NC Tools
- [📁 nc-tool-validador](nc-tool-validador/README.md) — Validador NC · NC Tools
- [📁 nc-tool-validador-ft](nc-tool-validador-ft/README.md) — Validador Flashtalking · NC Tools
- [📁 nc-slug](nc-slug/README.md) — NC Slug
- [📁 nc-abbreviate](nc-abbreviate/README.md) — NC Abbreviate
- [📁 nc-date-stamp](nc-date-stamp/README.md) — NC Date Stamp
- [📁 nc-wrap-segments](nc-wrap-segments/README.md) — NC Wrap Segments
- [📁 nc-replace-position](nc-replace-position/README.md) — NC Replace Position
- [📁 nc-insert-position](nc-insert-position/README.md) — NC Insert Position
- [📁 nc-case-position](nc-case-position/README.md) — NC Case Position
- [📁 nc-swap-positions](nc-swap-positions/README.md) — NC Swap Positions
- [📁 nc-fix-separators](nc-fix-separators/README.md) — NC Fix Separators
- [📁 nc-keep-segments](nc-keep-segments/README.md) — NC Keep Segments
- [📁 nc-dedupe-segments](nc-dedupe-segments/README.md) — NC Dedupe Segments
- [📁 nc-camel-case](nc-camel-case/README.md) — NC Camel Case
- [📁 nc-segment-pad](nc-segment-pad/README.md) — NC Segment Pad
- [📁 nc-short-hash](nc-short-hash/README.md) — NC Short Hash
- [📁 nc-initials](nc-initials/README.md) — NC Initials
- [📁 nc-mask-position](nc-mask-position/README.md) — NC Mask Position
- [📁 nc-join-lines](nc-join-lines/README.md) — NC Join Lines
- [📁 nc-split-line](nc-split-line/README.md) — NC Split Line
- [📁 nc-quote-list](nc-quote-list/README.md) — NC Quote List
- [📁 nc-sql-in](nc-sql-in/README.md) — NC SQL IN
- [📁 nc-line-filter](nc-line-filter/README.md) — NC Line Filter
- [📁 nc-shuffle](nc-shuffle/README.md) — NC Shuffle
- [📁 nc-chunk](nc-chunk/README.md) — NC Chunk
- [📁 nc-value-mapper](nc-value-mapper/README.md) — NC Value Mapper
- [📁 nc-list-compare](nc-list-compare/README.md) — NC List Compare
- [📁 nc-char-stats](nc-char-stats/README.md) — NC Char Stats
- [📁 nc-url-codec](nc-url-codec/README.md) — NC URL Codec
- [📁 nc-base64](nc-base64/README.md) — NC Base64
- [📁 nc-digits-filter](nc-digits-filter/README.md) — NC Digits Filter
- [📁 nc-substring](nc-substring/README.md) — NC Substring
- [📁 nc-trim-edges](nc-trim-edges/README.md) — NC Trim Edges
- [📁 nc-segment-count-check](nc-segment-count-check/README.md) — NC Segment Count Check
- [📁 nc-regex-extract](nc-regex-extract/README.md) — NC Regex Extract
- [📁 nc-char-frequency](nc-char-frequency/README.md) — NC Char Frequency
- [📁 nc-combinator](nc-combinator/README.md) — NC Combinator
- [📁 nc-head-tail](nc-head-tail/README.md) — NC Head Tail
- [📁 nc-ascii-only](nc-ascii-only/README.md) — NC ASCII Only
- [📁 nc-whitespace](nc-whitespace/README.md) — NC Whitespace
- [📁 nc-range-expander](nc-range-expander/README.md) — NC Range Expander
- [📁 nc-utm-from-nc](nc-utm-from-nc/README.md) — NC UTM From NC
- [📁 nc-columns-join](nc-columns-join/README.md) — NC Columns Join
- [📁 nc-to-tsv](nc-to-tsv/README.md) — NC To TSV
- [📁 nc-sheet-formula](nc-sheet-formula/README.md) — NC Sheet Formula
- [📁 nc-regex-builder](nc-regex-builder/README.md) — NC Regex Builder
- [📁 nc-id-generator](nc-id-generator/README.md) — NC ID Generator
- [📁 nc-lookup](nc-lookup/README.md) — NC Lookup
- [📁 nc-gas-validator](nc-gas-validator/README.md) — NC GAS Validator
- [📁 nc-regexmatch-formula](nc-regexmatch-formula/README.md) — NC REGEXMATCH Formula
- [📁 nc-quick-audit](nc-quick-audit/README.md) — NC Quick Audit
- [📁 nc-unique-values](nc-unique-values/README.md) — NC Unique Values
- [📁 nc-version-bump](nc-version-bump/README.md) — NC Version Bump
- [📁 nc-sequence-gaps](nc-sequence-gaps/README.md) — NC Sequence Gaps
- [📁 nc-dupes-ignoring](nc-dupes-ignoring/README.md) — NC Dupes Ignoring
- [📁 nc-markdown-table](nc-markdown-table/README.md) — NC Markdown Table
- [📁 nc-json-export](nc-json-export/README.md) — NC JSON Export
- [📁 nc-position-profile](nc-position-profile/README.md) — NC Position Profile
- [📁 nc-camel-split](nc-camel-split/README.md) — NC Camel Split
- [📁 nc-period-generator](nc-period-generator/README.md) — NC Period Generator
- [📁 nc-position-filter](nc-position-filter/README.md) — NC Position Filter
- [📁 nc-repeated-values](nc-repeated-values/README.md) — NC Repeated Values
- [📁 nc-text-to-nc](nc-text-to-nc/README.md) — NC Text To NC
- [📁 nc-segment-truncate](nc-segment-truncate/README.md) — NC Segment Truncate
- [📁 nc-vowel-strip](nc-vowel-strip/README.md) — NC Vowel Strip
- [📁 nc-sort-segments](nc-sort-segments/README.md) — NC Sort Segments
- [📁 nc-same-segments](nc-same-segments/README.md) — NC Same Segments
- [📁 nc-blacklist-check](nc-blacklist-check/README.md) — NC Blacklist Check
- [📁 nc-whitelist-check](nc-whitelist-check/README.md) — NC Whitelist Check
- [📁 nc-top-values](nc-top-values/README.md) — NC Top Values
- [📁 nc-crosstab](nc-crosstab/README.md) — NC Crosstab
- [📁 nc-position-diff](nc-position-diff/README.md) — NC Position Diff
- [📁 nc-all-formats](nc-all-formats/README.md) — NC All Formats
- [📁 nc-array-literal](nc-array-literal/README.md) — NC Array Literal
- [📁 nc-utm-parser](nc-utm-parser/README.md) — NC UTM Parser
- [📁 nc-url-clean](nc-url-clean/README.md) — NC URL Clean
- [📁 nc-url-parts](nc-url-parts/README.md) — NC URL Parts
- [📁 nc-date-format](nc-date-format/README.md) — NC Date Format
- [📁 nc-sql-values](nc-sql-values/README.md) — NC SQL Values
- [📁 nc-random-generator](nc-random-generator/README.md) — NC Random Generator
- [📁 nc-group-by](nc-group-by/README.md) — NC Group By
- [📁 nc-common-affix](nc-common-affix/README.md) — NC Common Affix
- [📁 nc-size-check](nc-size-check/README.md) — NC Size Check
- [📁 nc-token-extractor](nc-token-extractor/README.md) — NC Token Extractor
- [📁 nc-hashtag-builder](nc-hashtag-builder/README.md) — NC Hashtag Builder
- [📁 nc-aspect-ratio](nc-aspect-ratio/README.md) — NC Aspect Ratio
- [📁 nc-html-options](nc-html-options/README.md) — NC HTML Options
- [📁 nc-sheet-split-formula](nc-sheet-split-formula/README.md) — NC Sheet Split Formula
- [📁 nc-xlookup-formula](nc-xlookup-formula/README.md) — NC Lookup Formula
- [📁 nc-segment-count-hist](nc-segment-count-hist/README.md) — NC Segment Count Hist
- [📁 nc-hidden-chars](nc-hidden-chars/README.md) — NC Hidden Chars
- [📁 nc-smart-chars](nc-smart-chars/README.md) — NC Smart Chars
- [📁 nc-near-duplicates](nc-near-duplicates/README.md) — NC Near Duplicates
- [📁 nc-closest-match](nc-closest-match/README.md) — NC Closest Match
- [📁 nc-typo-finder](nc-typo-finder/README.md) — NC Typo Finder
- [📁 nc-make-unique](nc-make-unique/README.md) — NC Make Unique
- [📁 nc-wildcard-filter](nc-wildcard-filter/README.md) — NC Wildcard Filter
- [📁 nc-template-fill](nc-template-fill/README.md) — NC Template Fill
- [📁 nc-if-then](nc-if-then/README.md) — NC If Then
- [📁 nc-regex-presets](nc-regex-presets/README.md) — NC Regex Presets
- [📁 nc-zip-lists](nc-zip-lists/README.md) — NC Zip Lists
- [📁 nc-col-letters](nc-col-letters/README.md) — NC Col Letters
- [📁 nc-date-diff](nc-date-diff/README.md) — NC Date Diff
- [📁 nc-custom-order](nc-custom-order/README.md) — NC Custom Order
- [📁 nc-regex-escape](nc-regex-escape/README.md) — NC Regex Escape
- [📁 nc-json-to-lines](nc-json-to-lines/README.md) — NC JSON To Lines
- [📁 nc-csv-column](nc-csv-column/README.md) — NC CSV Column
- [📁 nc-list-format](nc-list-format/README.md) — NC List Format
- [📁 nc-count-substring](nc-count-substring/README.md) — NC Count Substring
- [📁 nc-find-value-position](nc-find-value-position/README.md) — NC Find Value Position
- [📁 nc-pad-numbers](nc-pad-numbers/README.md) — NC Pad Numbers
- [📁 nc-strip-suffix-number](nc-strip-suffix-number/README.md) — NC Strip Suffix Number
- [📁 nc-date-range-list](nc-date-range-list/README.md) — NC Date Range List
- [📁 nc-date-info](nc-date-info/README.md) — NC Date Info
- [📁 nc-uuid](nc-uuid/README.md) — NC UUID
- [📁 nc-epoch](nc-epoch/README.md) — NC Epoch
- [📁 nc-merge-positions](nc-merge-positions/README.md) — NC Merge Positions
- [📁 nc-split-position](nc-split-position/README.md) — NC Split Position
- [📁 nc-length-range-check](nc-length-range-check/README.md) — NC Length Range Check
- [📁 nc-roman](nc-roman/README.md) — NC Roman
- [📁 nc-first-last](nc-first-last/README.md) — NC First Last
- [📁 nc-checksum-add](nc-checksum-add/README.md) — NC Checksum Add
- [📁 nc-checksum-verify](nc-checksum-verify/README.md) — NC Checksum Verify
- [📁 nc-rot13](nc-rot13/README.md) — NC Rot13
- [📁 nc-hex-codec](nc-hex-codec/README.md) — NC Hex Codec
- [📁 nc-number-stats](nc-number-stats/README.md) — NC Number Stats
- [📁 nc-number-format](nc-number-format/README.md) — NC Number Format
- [📁 nc-html-escape](nc-html-escape/README.md) — NC HTML Escape
- [📁 nc-json-escape](nc-json-escape/README.md) — NC JSON Escape
- [📁 nc-query-builder](nc-query-builder/README.md) — NC Query Builder
- [📁 nc-wrap-lines](nc-wrap-lines/README.md) — NC Wrap Lines
- [📁 nc-transpose](nc-transpose/README.md) — NC Transpose
- [📁 nc-sum-per-line](nc-sum-per-line/README.md) — NC Sum Per Line
- [📁 nc-percent-of-total](nc-percent-of-total/README.md) — NC Percent Of Total
- [📁 nc-percent-change](nc-percent-change/README.md) — NC Percent Change
- [📁 nc-duration-format](nc-duration-format/README.md) — NC Duration Format
- [📁 nc-bytes-format](nc-bytes-format/README.md) — NC Bytes Format
- [📁 nc-color-hex](nc-color-hex/README.md) — NC Color Hex
- [📁 nc-morse](nc-morse/README.md) — NC Morse
- [📁 nc-unicode-escape](nc-unicode-escape/README.md) — NC Unicode Escape
- [📁 nc-round-numbers](nc-round-numbers/README.md) — NC Round Numbers
- [📁 nc-csv-quote](nc-csv-quote/README.md) — NC CSV Quote
- [📁 nc-yaml-list](nc-yaml-list/README.md) — NC YAML List
- [📁 nc-bool-normalize](nc-bool-normalize/README.md) — NC Bool Normalize
- [📁 nc-time-12-24](nc-time-12-24/README.md) — NC Time 12 24
- [📁 nc-base-convert](nc-base-convert/README.md) — NC Base Convert
- [📁 nc-codepoints](nc-codepoints/README.md) — NC Codepoints
- [📁 nc-ean-check](nc-ean-check/README.md) — NC EAN Check
- [📁 nc-ordinal-pt](nc-ordinal-pt/README.md) — NC Ordinal PT
- [📁 nc-number-words-pt](nc-number-words-pt/README.md) — NC Number Words PT
- [📁 nc-collapse-repeats](nc-collapse-repeats/README.md) — NC Collapse Repeats
- [📁 nc-pad-line](nc-pad-line/README.md) — NC Pad Line
- [📁 nc-repeat-lines](nc-repeat-lines/README.md) — NC Repeat Lines
- [📁 nc-month-names](nc-month-names/README.md) — NC Month Names
- [📁 nc-date-add](nc-date-add/README.md) — NC Date Add
- [📁 nc-month-bounds](nc-month-bounds/README.md) — NC Month Bounds
- [📁 nc-business-days](nc-business-days/README.md) — NC Business Days
- [📁 nc-pattern-mask](nc-pattern-mask/README.md) — NC Pattern Mask
- [📁 nc-sql-like-escape](nc-sql-like-escape/README.md) — NC SQL Like Escape
- [📁 nc-shell-quote](nc-shell-quote/README.md) — NC Shell Quote
- [📁 nc-email-domain](nc-email-domain/README.md) — NC Email Domain
- [📁 nc-fixed-width-split](nc-fixed-width-split/README.md) — NC Fixed Width Split
- [📁 nc-swap-case](nc-swap-case/README.md) — NC Swap Case
- [📁 nc-levenshtein](nc-levenshtein/README.md) — NC Levenshtein
- [📁 nc-strip-html](nc-strip-html/README.md) — NC Strip HTML
- [📁 nc-name-case-pt](nc-name-case-pt/README.md) — NC Name Case PT
- [📁 nc-remove-stopwords-pt](nc-remove-stopwords-pt/README.md) — NC Remove Stopwords PT
- [📁 nc-word-limit](nc-word-limit/README.md) — NC Word Limit
- [📁 nc-sentence-split](nc-sentence-split/README.md) — NC Sentence Split
- [📁 nc-sort-words](nc-sort-words/README.md) — NC Sort Words
- [📁 nc-unique-words](nc-unique-words/README.md) — NC Unique Words
- [📁 nc-reverse-lines](nc-reverse-lines/README.md) — NC Flip Lines
- [📁 nc-every-nth](nc-every-nth/README.md) — NC Every Nth
- [📁 nc-select-columns](nc-select-columns/README.md) — NC Select Columns
- [📁 nc-fill-down](nc-fill-down/README.md) — NC Fill Down
- [📁 nc-char-classes](nc-char-classes/README.md) — NC Char Classes
- [📁 nc-crc32](nc-crc32/README.md) — NC CRC32
- [📁 nc-column-swap](nc-column-swap/README.md) — NC Column Swap
- [📁 nc-pacing-calc](nc-pacing-calc/README.md) — NC Pacing Calc
- [📁 nc-kpi-calc](nc-kpi-calc/README.md) — NC KPI Calc
- [📁 nc-budget-split](nc-budget-split/README.md) — NC Budget Split
- [📁 nc-reconcile](nc-reconcile/README.md) — NC Reconcile
- [📁 nc-flight-check](nc-flight-check/README.md) — NC Flight Check
- [📁 nc-utm-required-check](nc-utm-required-check/README.md) — NC UTM Required Check
- [📁 nc-discrepancy](nc-discrepancy/README.md) — NC Discrepancy
- [📁 nc-gross-net](nc-gross-net/README.md) — NC Gross Net
- [📁 nc-fx-convert](nc-fx-convert/README.md) — NC FX Convert
- [📁 nc-budget-to-imps](nc-budget-to-imps/README.md) — NC Budget To Imps
- [📁 nc-status-update](nc-status-update/README.md) — NC Status Update
- [📁 nc-email-subject](nc-email-subject/README.md) — NC Email Subject
- [📁 nc-report-title](nc-report-title/README.md) — NC Report Title
- [📁 nc-deadline-days](nc-deadline-days/README.md) — NC Deadline Days
- [📁 nc-compact-number](nc-compact-number/README.md) — NC Compact Number
- [📁 nc-delta-text](nc-delta-text/README.md) — NC Delta Text
- [📁 nc-milestone-timeline](nc-milestone-timeline/README.md) — NC Milestone Timeline
- [📁 nc-rag-status](nc-rag-status/README.md) — NC RAG Status
- [📁 nc-progress-bar](nc-progress-bar/README.md) — NC Progress Bar
- [📁 nc-action-items](nc-action-items/README.md) — NC Action Items
- [📁 nc-outliers](nc-outliers/README.md) — NC Outliers
- [📁 nc-rank-cost](nc-rank-cost/README.md) — NC Rank Cost
- [📁 nc-ratio-calc](nc-ratio-calc/README.md) — NC Ratio Calc
- [📁 nc-daily-budget](nc-daily-budget/README.md) — NC Daily Budget
- [📁 nc-daily-needed](nc-daily-needed/README.md) — NC Daily Needed
- [📁 nc-goal-calc](nc-goal-calc/README.md) — NC Goal Calc
- [📁 nc-sum-check](nc-sum-check/README.md) — NC Sum Check
- [📁 nc-month-workdays](nc-month-workdays/README.md) — NC Month Workdays
- [📁 nc-flight-months](nc-flight-months/README.md) — NC Flight Months
- [📁 nc-agenda](nc-agenda/README.md) — NC Agenda
- [📁 nc-money-format](nc-money-format/README.md) — NC Money Format
- [📁 nc-speaking-time](nc-speaking-time/README.md) — NC Speaking Time
- [📁 nc-next-business-day](nc-next-business-day/README.md) — NC Next Business Day
- [📁 nc-date-long-pt](nc-date-long-pt/README.md) — NC Date Long PT
- [📁 nc-ellipsis-middle](nc-ellipsis-middle/README.md) — NC Ellipsis Middle
- [📁 nc-top-n-summary](nc-top-n-summary/README.md) — NC Top N Summary
- [📁 nc-pp-delta](nc-pp-delta/README.md) — NC PP Delta
- [📁 nc-duration-sum](nc-duration-sum/README.md) — NC Duration Sum
- [📁 nc-business-day-add](nc-business-day-add/README.md) — NC Business Day Add
- [📁 nc-reach-freq](nc-reach-freq/README.md) — NC Reach Freq
- [📁 nc-bid-adjust](nc-bid-adjust/README.md) — NC Bid Adjust
- [📁 nc-normalize-weights](nc-normalize-weights/README.md) — NC Normalize Weights
- [📁 nc-moving-average](nc-moving-average/README.md) — NC Moving Average
- [📁 nc-pareto](nc-pareto/README.md) — NC Pareto
- [📁 nc-zscore](nc-zscore/README.md) — NC Z Score
- [📁 nc-growth-rate](nc-growth-rate/README.md) — NC Growth Rate
- [📁 nc-linear-forecast](nc-linear-forecast/README.md) — NC Linear Forecast
- [📁 nc-weekday-count](nc-weekday-count/README.md) — NC Weekday Count
- [📁 nc-date-histogram](nc-date-histogram/README.md) — NC Date Histogram
- [📁 nc-date-gaps](nc-date-gaps/README.md) — NC Date Gaps
- [📁 nc-key-duplicates](nc-key-duplicates/README.md) — NC Key Duplicates
- [📁 nc-range-compress](nc-range-compress/README.md) — NC Range Compress
- [📁 nc-weighted-average](nc-weighted-average/README.md) — NC Weighted Average
- [📁 nc-list-to-sentence](nc-list-to-sentence/README.md) — NC List To Sentence
- [📁 nc-timezone-convert](nc-timezone-convert/README.md) — NC Timezone Convert
- [📁 nc-ics-event](nc-ics-event/README.md) — NC ICS Event
- [📁 nc-mailto-link](nc-mailto-link/README.md) — NC Mailto Link
- [📁 nc-wa-link](nc-wa-link/README.md) — NC WA Link
- [📁 nc-url-display](nc-url-display/README.md) — NC URL Display
- [📁 nc-link-builder](nc-link-builder/README.md) — NC Link Builder
- [📁 nc-ascii-table](nc-ascii-table/README.md) — NC ASCII Table
- [📁 nc-name-parts](nc-name-parts/README.md) — NC Name Parts
- [📁 nc-greeting-line](nc-greeting-line/README.md) — NC Greeting Line
- [📁 nc-stars](nc-stars/README.md) — NC Stars
- [📁 nc-roas](nc-roas/README.md) — NC ROAS
- [📁 nc-margin-markup](nc-margin-markup/README.md) — NC Margin Markup
- [📁 nc-installments](nc-installments/README.md) — NC Installments
- [📁 nc-late-fee](nc-late-fee/README.md) — NC Late Fee
- [📁 nc-sla-deadline](nc-sla-deadline/README.md) — NC SLA Deadline
- [📁 nc-aging](nc-aging/README.md) — NC Aging
- [📁 nc-threshold-flag](nc-threshold-flag/README.md) — NC Threshold Flag
- [📁 nc-bucket-histogram](nc-bucket-histogram/README.md) — NC Bucket Histogram
- [📁 nc-percentiles](nc-percentiles/README.md) — NC Percentiles
- [📁 nc-correlation](nc-correlation/README.md) — NC Correlation
- [📁 nc-cumulative-by-date](nc-cumulative-by-date/README.md) — NC Cumulative By Date
- [📁 nc-period-over-period](nc-period-over-period/README.md) — NC Period Over Period
- [📁 nc-index-100](nc-index-100/README.md) — NC Index 100
- [📁 nc-rank-values](nc-rank-values/README.md) — NC Rank Values
- [📁 nc-vcpm](nc-vcpm/README.md) — NC vCPM
- [📁 nc-minutes-template](nc-minutes-template/README.md) — NC Minutes Template
- [📁 nc-recap-email](nc-recap-email/README.md) — NC Recap Email
- [📁 nc-out-of-office](nc-out-of-office/README.md) — NC Out Of Office
- [📁 nc-date-range-text](nc-date-range-text/README.md) — NC Date Range Text
- [📁 nc-emoji-bullets](nc-emoji-bullets/README.md) — NC Emoji Bullets
- [📁 nc-countdown-text](nc-countdown-text/README.md) — NC Countdown Text
- [📁 nc-medals](nc-medals/README.md) — NC Medals
- [📁 nc-trend-arrow](nc-trend-arrow/README.md) — NC Trend Arrow
- [📁 nc-sparkline](nc-sparkline/README.md) — NC Sparkline
- [📁 nc-highlights-text](nc-highlights-text/README.md) — NC Highlights Text
- [📁 nc-title-case-en](nc-title-case-en/README.md) — NC Title Case EN
- [📁 nc-sentence-case](nc-sentence-case/README.md) — NC Sentence Case
- [📁 nc-text-stats](nc-text-stats/README.md) — NC Text Stats
- [📁 nc-signature-block](nc-signature-block/README.md) — NC Signature Block
- [📁 nc-meeting-invite-text](nc-meeting-invite-text/README.md) — NC Meeting Invite Text
- [📁 nc-max-cpc](nc-max-cpc/README.md) — NC Max CPC
- [📁 nc-breakeven-roas](nc-breakeven-roas/README.md) — NC Breakeven ROAS
- [📁 nc-weekly-rollup](nc-weekly-rollup/README.md) — NC Weekly Rollup
- [📁 nc-monthly-rollup](nc-monthly-rollup/README.md) — NC Monthly Rollup
- [📁 nc-weekday-average](nc-weekday-average/README.md) — NC Weekday Average
- [📁 nc-round-multiple](nc-round-multiple/README.md) — NC Round Multiple
- [📁 nc-tiered-fee](nc-tiered-fee/README.md) — NC Tiered Fee
- [📁 nc-percent-of](nc-percent-of/README.md) — NC Percent Of
- [📁 nc-discount](nc-discount/README.md) — NC Discount
- [📁 nc-compound](nc-compound/README.md) — NC Compound
- [📁 nc-placeholder-check](nc-placeholder-check/README.md) — NC Placeholder Check
- [📁 nc-date-validate](nc-date-validate/README.md) — NC Date Validate
- [📁 nc-grid-profile](nc-grid-profile/README.md) — NC Grid Profile
- [📁 nc-column-compare](nc-column-compare/README.md) — NC Column Compare
- [📁 nc-quarter-dates](nc-quarter-dates/README.md) — NC Quarter Dates
- [📁 nc-type-detect](nc-type-detect/README.md) — NC Type Detect
- [📁 nc-qa-format](nc-qa-format/README.md) — NC QA Format
- [📁 nc-before-after](nc-before-after/README.md) — NC Before After
- [📁 nc-pros-cons](nc-pros-cons/README.md) — NC Pros Cons
- [📁 nc-swot-format](nc-swot-format/README.md) — NC SWOT Format
- [📁 nc-glossary-format](nc-glossary-format/README.md) — NC Glossary Format
- [📁 nc-group-prefix](nc-group-prefix/README.md) — NC Group Prefix
- [📁 nc-outline-numbering](nc-outline-numbering/README.md) — NC Outline Numbering
- [📁 nc-poll-format](nc-poll-format/README.md) — NC Poll Format
- [📁 nc-checklist-progress](nc-checklist-progress/README.md) — NC Checklist Progress
- [📁 nc-mentions-tags](nc-mentions-tags/README.md) — NC Mentions Tags
- [📁 nc-extract-contacts](nc-extract-contacts/README.md) — NC Extract Contacts
- [📁 nc-redact-contacts](nc-redact-contacts/README.md) — NC Redact Contacts
- [📁 nc-time-ago](nc-time-ago/README.md) — NC Time Ago
- [📁 nc-kv-split](nc-kv-split/README.md) — NC KV Split
- [📁 nc-kv-json](nc-kv-json/README.md) — NC KV JSON
- [📁 nc-min-max-norm](nc-min-max-norm/README.md) — NC Min Max Norm
- [📁 nc-diff-consecutive](nc-diff-consecutive/README.md) — NC Diff Consecutive
- [📁 nc-running-total](nc-running-total/README.md) — NC Running Total
- [📁 nc-top-bottom](nc-top-bottom/README.md) — NC Top Bottom
- [📁 nc-median-mode](nc-median-mode/README.md) — NC Median Mode
- [📁 nc-variance-std](nc-variance-std/README.md) — NC Variance Std
- [📁 nc-iqr-filter](nc-iqr-filter/README.md) — NC IQR Filter
- [📁 nc-sign-split](nc-sign-split/README.md) — NC Sign Split
- [📁 nc-days-until](nc-days-until/README.md) — NC Days Until
- [📁 nc-age-years](nc-age-years/README.md) — NC Age Years
- [📁 nc-week-number](nc-week-number/README.md) — NC Week Number
- [📁 nc-day-of-year](nc-day-of-year/README.md) — NC Day Of Year
- [📁 nc-bullets-to-numbered](nc-bullets-to-numbered/README.md) — NC Bullets To Numbered
- [📁 nc-indent-lines](nc-indent-lines/README.md) — NC Indent Lines
- [📁 nc-markdown-links](nc-markdown-links/README.md) — NC Markdown Links
- [📁 nc-html-list](nc-html-list/README.md) — NC HTML List
- [📁 nc-quote-lines](nc-quote-lines/README.md) — NC Quote Lines
- [📁 nc-dedupe-consecutive](nc-dedupe-consecutive/README.md) — NC Dedupe Consecutive
- [📁 nc-phone-format-br](nc-phone-format-br/README.md) — NC Phone Format BR
- [📁 nc-cep-format](nc-cep-format/README.md) — NC CEP Format
- [📁 nc-doc-mask-br](nc-doc-mask-br/README.md) — NC Doc Mask BR
- [📁 nc-cost-per-unit](nc-cost-per-unit/README.md) — NC Cost Per Unit
- [📁 nc-days-in-month](nc-days-in-month/README.md) — NC Days In Month
- [📁 nc-leap-year](nc-leap-year/README.md) — NC Leap Year
- [📁 nc-fiscal-quarter](nc-fiscal-quarter/README.md) — NC Fiscal Quarter
- [📁 nc-date-sort](nc-date-sort/README.md) — NC Date Sort
- [📁 nc-date-min-max](nc-date-min-max/README.md) — NC Date Min Max
- [📁 nc-count-by-value](nc-count-by-value/README.md) — NC Count By Value
- [📁 nc-numbers-sort](nc-numbers-sort/README.md) — NC Numbers Sort
- [📁 nc-clamp](nc-clamp/README.md) — NC Clamp
- [📁 nc-ratio-simplify](nc-ratio-simplify/README.md) — NC Ratio Simplify
- [📁 nc-gcd-lcm](nc-gcd-lcm/README.md) — NC GCD LCM
- [📁 nc-slug-to-title](nc-slug-to-title/README.md) — NC Slug To Title
- [📁 nc-bold-keywords](nc-bold-keywords/README.md) — NC Bold Keywords
- [📁 nc-line-numbers](nc-line-numbers/README.md) — NC Line Numbers
- [📁 nc-sort-by-length](nc-sort-by-length/README.md) — NC Sort By Length
- [📁 nc-split-to-lines](nc-split-to-lines/README.md) — NC Split To Lines
- [📁 nc-status-emoji](nc-status-emoji/README.md) — NC Status Emoji
- [📁 nc-cagr](nc-cagr/README.md) — NC CAGR
- [📁 nc-payback](nc-payback/README.md) — NC Payback
- [📁 nc-npv](nc-npv/README.md) — NC NPV
- [📁 nc-rule-of-three](nc-rule-of-three/README.md) — NC Rule Of Three
- [📁 nc-unit-price-compare](nc-unit-price-compare/README.md) — NC Unit Price Compare
- [📁 nc-moving-sum](nc-moving-sum/README.md) — NC Moving Sum
- [📁 nc-cumulative-percent](nc-cumulative-percent/README.md) — NC Cumulative Percent
- [📁 nc-next-weekday](nc-next-weekday/README.md) — NC Next Weekday
- [📁 nc-time-range-text](nc-time-range-text/README.md) — NC Time Range Text
- [📁 nc-hour-text](nc-hour-text/README.md) — NC Hour Text
- [📁 nc-weekday-name](nc-weekday-name/README.md) — NC Weekday Name
- [📁 nc-percent-text](nc-percent-text/README.md) — NC Percent Text
- [📁 nc-stamp-lines](nc-stamp-lines/README.md) — NC Stamp Lines
- [📁 nc-numbered-to-bullets](nc-numbered-to-bullets/README.md) — NC Numbered To Bullets
- [📁 nc-trim-punct](nc-trim-punct/README.md) — NC Trim Punct
- [📁 nc-csv-to-bullets](nc-csv-to-bullets/README.md) — NC CSV To Bullets
- [📁 nc-break-even-units](nc-break-even-units/README.md) — NC Break Even Units
- [📁 nc-percent-rank](nc-percent-rank/README.md) — NC Percent Rank
- [📁 nc-range-stats](nc-range-stats/README.md) — NC Range Stats
- [📁 nc-group-aggregate](nc-group-aggregate/README.md) — NC Group Aggregate
- [📁 nc-time-between](nc-time-between/README.md) — NC Time Between
- [📁 nc-time-add](nc-time-add/README.md) — NC Time Add
- [📁 nc-extract-numbers](nc-extract-numbers/README.md) — NC Extract Numbers
- [📁 nc-extract-dates](nc-extract-dates/README.md) — NC Extract Dates
- [📁 nc-wrap-quotes](nc-wrap-quotes/README.md) — NC Wrap Quotes
- [📁 nc-remove-numbering](nc-remove-numbering/README.md) — NC Remove Numbering
- [📁 nc-capitalize-lines](nc-capitalize-lines/README.md) — NC Capitalize Lines
- [📁 nc-char-limit-check](nc-char-limit-check/README.md) — NC Char Limit Check
- [📁 nc-md-to-whatsapp](nc-md-to-whatsapp/README.md) — NC MD To WhatsApp
- [📁 nc-md-to-plain](nc-md-to-plain/README.md) — NC MD To Plain
- [📁 nc-running-max](nc-running-max/README.md) — NC Running Max
- [📁 nc-dense-rank](nc-dense-rank/README.md) — NC Dense Rank
- [📁 nc-quartile-label](nc-quartile-label/README.md) — NC Quartile Label
- [📁 nc-sum-columns](nc-sum-columns/README.md) — NC Sum Columns
- [📁 nc-hours-to-decimal](nc-hours-to-decimal/README.md) — NC Hours To Decimal
- [📁 nc-abs-values](nc-abs-values/README.md) — NC Abs Values
- [📁 nc-truncate-chars](nc-truncate-chars/README.md) — NC Truncate Chars
- [📁 nc-remove-emoji](nc-remove-emoji/README.md) — NC Remove Emoji
- [📁 nc-plural-pt](nc-plural-pt/README.md) — NC Plural PT
- [📁 nc-signed-number](nc-signed-number/README.md) — NC Signed Number
- [📁 nc-extract-brackets](nc-extract-brackets/README.md) — NC Extract Brackets
- [📁 nc-words-per-line](nc-words-per-line/README.md) — NC Words Per Line
- [📁 nc-words-flip](nc-words-flip/README.md) — NC Words Flip
- [📁 nc-ecpm-from-cpc](nc-ecpm-from-cpc/README.md) — NC eCPM From CPC
- [📁 nc-cpc-from-cpm](nc-cpc-from-cpm/README.md) — NC CPC From CPM
- [📁 nc-days-to-spend](nc-days-to-spend/README.md) — NC Days To Spend
- [📁 nc-cvr-calc](nc-cvr-calc/README.md) — NC CVR Calc
- [📁 nc-aov-calc](nc-aov-calc/README.md) — NC AOV Calc
- [📁 nc-ctr-lift](nc-ctr-lift/README.md) — NC CTR Lift
- [📁 nc-split-camel](nc-split-camel/README.md) — NC Split Camel
- [📁 nc-to-camel-case](nc-to-camel-case/README.md) — NC To Camel Case
- [📁 nc-smart-quotes](nc-smart-quotes/README.md) — NC Smart Quotes
- [📁 nc-normalize-punct](nc-normalize-punct/README.md) — NC Normalize Punct
- [📁 nc-and-symbol](nc-and-symbol/README.md) — NC And Symbol
- [📁 nc-share-of-two](nc-share-of-two/README.md) — NC Share Of Two
- [📁 nc-split-pct](nc-split-pct/README.md) — NC Split Pct
- [📁 nc-weeks-between](nc-weeks-between/README.md) — NC Weeks Between
- [📁 nc-months-between](nc-months-between/README.md) — NC Months Between
- [📁 nc-days-since](nc-days-since/README.md) — NC Days Since
- [📁 nc-missing-numbers](nc-missing-numbers/README.md) — NC Missing Numbers
- [📁 nc-wrap-words](nc-wrap-words/README.md) — NC Wrap Words
- [📁 nc-emoji-numbers](nc-emoji-numbers/README.md) — NC Emoji Numbers
- [📁 nc-first-sentence](nc-first-sentence/README.md) — NC First Sentence
- [📁 nc-sum-if-contains](nc-sum-if-contains/README.md) — NC Sum If Contains
- [📁 nc-count-matches](nc-count-matches/README.md) — NC Count Matches
- [📁 nc-avg-per-day](nc-avg-per-day/README.md) — NC Avg Per Day
- [📁 nc-run-rate](nc-run-rate/README.md) — NC Run Rate
- [📁 nc-moving-median](nc-moving-median/README.md) — NC Moving Median
- [📁 nc-ewma](nc-ewma/README.md) — NC EWMA
- [📁 nc-lag-values](nc-lag-values/README.md) — NC Lag Values
- [📁 nc-lines-to-json-array](nc-lines-to-json-array/README.md) — NC Lines To JSON Array
- [📁 nc-json-array-to-lines](nc-json-array-to-lines/README.md) — NC JSON Array To Lines
- [📁 nc-header-clean](nc-header-clean/README.md) — NC Header Clean
- [📁 nc-center-lines](nc-center-lines/README.md) — NC Center Lines
- [📁 nc-natural-sort](nc-natural-sort/README.md) — NC Natural Sort
- [📁 nc-epoch-convert](nc-epoch-convert/README.md) — NC Epoch Convert
- [📁 nc-excel-serial](nc-excel-serial/README.md) — NC Excel Serial
- [📁 nc-excel-col](nc-excel-col/README.md) — NC Excel Col
- [📁 nc-geo-harmonic-mean](nc-geo-harmonic-mean/README.md) — NC Geo Harmonic Mean
- [📁 nc-acronym-phrase](nc-acronym-phrase/README.md) — NC Acronym Phrase
- [📁 nc-number-words-en](nc-number-words-en/README.md) — NC Number Words EN
- [📁 nc-placeholder-text](nc-placeholder-text/README.md) — NC Placeholder Text
- [📁 nc-dedupe-words](nc-dedupe-words/README.md) — NC Dedupe Words
- [📁 nc-count-char](nc-count-char/README.md) — NC Count Char
- [📁 nc-hours-between-dates](nc-hours-between-dates/README.md) — NC Hours Between Dates
- [📁 nc-cumulative-count](nc-cumulative-count/README.md) — NC Cumulative Count
- [📁 nc-first-occurrence](nc-first-occurrence/README.md) — NC First Occurrence
- [📁 nc-inverse-percent](nc-inverse-percent/README.md) — NC Inverse Percent
- [📁 nc-tax-from-gross](nc-tax-from-gross/README.md) — NC Tax From Gross
- [📁 nc-margin-from-price](nc-margin-from-price/README.md) — NC Margin From Price
- [📁 nc-interest-simple](nc-interest-simple/README.md) — NC Interest Simple
- [📁 nc-date-in-range](nc-date-in-range/README.md) — NC Date In Range
- [📁 nc-date-clamp](nc-date-clamp/README.md) — NC Date Clamp
- [📁 nc-emails-from-names](nc-emails-from-names/README.md) — NC Emails From Names
- [📁 nc-username-from-name](nc-username-from-name/README.md) — NC Username From Name
- [📁 nc-split-name-email](nc-split-name-email/README.md) — NC Split Name Email
- [📁 nc-checklist-from-lines](nc-checklist-from-lines/README.md) — NC Checklist From Lines
- [📁 nc-attainment](nc-attainment/README.md) — NC Attainment
- [📁 nc-over-under](nc-over-under/README.md) — NC Over Under
- [📁 nc-tax-add](nc-tax-add/README.md) — NC Tax Add
- [📁 nc-scale-values](nc-scale-values/README.md) — NC Scale Values
- [📁 nc-offset-values](nc-offset-values/README.md) — NC Offset Values
- [📁 nc-floor-ceil](nc-floor-ceil/README.md) — NC Floor Ceil
- [📁 nc-round-even](nc-round-even/README.md) — NC Round Even
- [📁 nc-power-values](nc-power-values/README.md) — NC Power Values
- [📁 nc-log-values](nc-log-values/README.md) — NC Log Values
- [📁 nc-sqrt-values](nc-sqrt-values/README.md) — NC Sqrt Values
- [📁 nc-sci-format](nc-sci-format/README.md) — NC Sci Format
- [📁 nc-prime-check](nc-prime-check/README.md) — NC Prime Check
- [📁 nc-weekend-flag](nc-weekend-flag/README.md) — NC Weekend Flag
- [📁 nc-quarter-end](nc-quarter-end/README.md) — NC Quarter End
- [📁 nc-year-progress](nc-year-progress/README.md) — NC Year Progress
- [📁 nc-date-add-months](nc-date-add-months/README.md) — NC Date Add Months
- [📁 nc-date-swap-dm](nc-date-swap-dm/README.md) — NC Date Swap DM
- [📁 nc-date-compact](nc-date-compact/README.md) — NC Date Compact
- [📁 nc-yyyymmdd-parse](nc-yyyymmdd-parse/README.md) — NC YYYYMMDD Parse
- [📁 nc-alternate-case](nc-alternate-case/README.md) — NC Alternate Case
- [📁 nc-mirror-text](nc-mirror-text/README.md) — NC Mirror Text
- [📁 nc-underline-text](nc-underline-text/README.md) — NC Underline Text
- [📁 nc-sentence-end](nc-sentence-end/README.md) — NC Sentence End
- [📁 nc-remove-digits](nc-remove-digits/README.md) — NC Remove Digits
- [📁 nc-keep-digits](nc-keep-digits/README.md) — NC Keep Digits
- [📁 nc-keep-letters](nc-keep-letters/README.md) — NC Keep Letters
- [📁 nc-first-number](nc-first-number/README.md) — NC First Number
- [📁 nc-text-between](nc-text-between/README.md) — NC Text Between
- [📁 nc-replace-pairs](nc-replace-pairs/README.md) — NC Replace Pairs
- [📁 nc-wrap-tag](nc-wrap-tag/README.md) — NC Wrap Tag
- [📁 nc-case-convert](nc-case-convert/README.md) — NC Case Convert
- [📁 nc-seconds-to-hms](nc-seconds-to-hms/README.md) — NC Seconds To HMS
- [📁 nc-hms-to-seconds](nc-hms-to-seconds/README.md) — NC HMS To Seconds
- [📁 nc-minutes-to-hours](nc-minutes-to-hours/README.md) — NC Minutes To Hours
- [📁 nc-temperature](nc-temperature/README.md) — NC Temperature
- [📁 nc-distance-units](nc-distance-units/README.md) — NC Distance Units
- [📁 nc-weight-units](nc-weight-units/README.md) — NC Weight Units
- [📁 nc-px-rem](nc-px-rem/README.md) — NC PX REM
- [📁 nc-ratio-percent](nc-ratio-percent/README.md) — NC Ratio Percent
- [📁 nc-reciprocal](nc-reciprocal/README.md) — NC Reciprocal
- [📁 nc-days-to-weeks](nc-days-to-weeks/README.md) — NC Days To Weeks
- [📁 nc-days-to-ymd](nc-days-to-ymd/README.md) — NC Days To YMD
- [📁 nc-next-month-start](nc-next-month-start/README.md) — NC Next Month Start
- [📁 nc-prev-month-end](nc-prev-month-end/README.md) — NC Prev Month End
- [📁 nc-week-bounds](nc-week-bounds/README.md) — NC Week Bounds
- [📁 nc-trim-prefix](nc-trim-prefix/README.md) — NC Trim Prefix
- [📁 nc-trim-suffix](nc-trim-suffix/README.md) — NC Trim Suffix
- [📁 nc-left-chars](nc-left-chars/README.md) — NC Left Chars
- [📁 nc-right-chars](nc-right-chars/README.md) — NC Right Chars
- [📁 nc-remove-between](nc-remove-between/README.md) — NC Remove Between
- [📁 nc-ensure-prefix](nc-ensure-prefix/README.md) — NC Ensure Prefix
- [📁 nc-ensure-suffix](nc-ensure-suffix/README.md) — NC Ensure Suffix
- [📁 nc-lowercase-first](nc-lowercase-first/README.md) — NC Lowercase First
- [📁 nc-upper-words](nc-upper-words/README.md) — NC Upper Words
- [📁 nc-url-host](nc-url-host/README.md) — NC URL Host
- [📁 nc-url-path](nc-url-path/README.md) — NC URL Path
- [📁 nc-url-query-keys](nc-url-query-keys/README.md) — NC URL Query Keys
- [📁 nc-email-user](nc-email-user/README.md) — NC Email User
- [📁 nc-file-ext](nc-file-ext/README.md) — NC File Ext
- [📁 nc-file-basename](nc-file-basename/README.md) — NC File Basename
- [📁 nc-path-last](nc-path-last/README.md) — NC Path Last
- [📁 nc-percent-diff](nc-percent-diff/README.md) — NC Percent Diff
- [📁 nc-avg-line](nc-avg-line/README.md) — NC Avg Line
- [📁 nc-sum-line](nc-sum-line/README.md) — NC Sum Line
- [📁 nc-max-line](nc-max-line/README.md) — NC Max Line
- [📁 nc-min-line](nc-min-line/README.md) — NC Min Line
- [📁 nc-count-numbers](nc-count-numbers/README.md) — NC Count Numbers
- [📁 nc-round-thousands](nc-round-thousands/README.md) — NC Round Thousands
- [📁 nc-brl-format](nc-brl-format/README.md) — NC BRL Format
- [📁 nc-percent-format](nc-percent-format/README.md) — NC Percent Format
- [📁 nc-days-left-month](nc-days-left-month/README.md) — NC Days Left Month
- [📁 nc-days-left-year](nc-days-left-year/README.md) — NC Days Left Year
- [📁 nc-month-name](nc-month-name/README.md) — NC Month Name
- [📁 nc-quarter-of-date](nc-quarter-of-date/README.md) — NC Quarter Of Date
- [📁 nc-semester-of-date](nc-semester-of-date/README.md) — NC Semester Of Date
- [📁 nc-yyyy-mm](nc-yyyy-mm/README.md) — NC YYYY MM
- [📁 nc-first-of-month](nc-first-of-month/README.md) — NC First Of Month
- [📁 nc-last-of-month](nc-last-of-month/README.md) — NC Last Of Month
- [📁 nc-title-case-pt](nc-title-case-pt/README.md) — NC Title Case PT
- [📁 nc-dash-to-space](nc-dash-to-space/README.md) — NC Dash To Space
- [📁 nc-space-to-dash](nc-space-to-dash/README.md) — NC Space To Dash
- [📁 nc-space-to-underscore](nc-space-to-underscore/README.md) — NC Space To Underscore
- [📁 nc-remove-parentheses](nc-remove-parentheses/README.md) — NC Remove Parentheses
- [📁 nc-extract-hashtags](nc-extract-hashtags/README.md) — NC Extract Hashtags
- [📁 nc-first-word](nc-first-word/README.md) — NC First Word
- [📁 nc-last-word](nc-last-word/README.md) — NC Last Word
- [📁 nc-word-count-line](nc-word-count-line/README.md) — NC Word Count Line
- [📁 nc-char-count-line](nc-char-count-line/README.md) — NC Char Count Line
- [📁 nc-repeat-text](nc-repeat-text/README.md) — NC Repeat Text
- [📁 nc-pad-left](nc-pad-left/README.md) — NC Pad Left
- [📁 nc-pad-right](nc-pad-right/README.md) — NC Pad Right
- [📁 nc-double](nc-double/README.md) — NC Double
- [📁 nc-half](nc-half/README.md) — NC Half
- [📁 nc-square](nc-square/README.md) — NC Square
- [📁 nc-cube](nc-cube/README.md) — NC Cube
- [📁 nc-negate](nc-negate/README.md) — NC Negate
- [📁 nc-is-even](nc-is-even/README.md) — NC Is Even
- [📁 nc-factorial](nc-factorial/README.md) — NC Factorial
- [📁 nc-fibonacci](nc-fibonacci/README.md) — NC Fibonacci
- [📁 nc-binary](nc-binary/README.md) — NC Binary
- [📁 nc-hex](nc-hex/README.md) — NC Hex
- [📁 nc-percent-of-100](nc-percent-of-100/README.md) — NC Percent Of 100
- [📁 nc-vat-included](nc-vat-included/README.md) — NC VAT Included
- [📁 nc-vat-removed](nc-vat-removed/README.md) — NC VAT Removed
- [📁 nc-markup](nc-markup/README.md) — NC Markup
- [📁 nc-commission](nc-commission/README.md) — NC Commission
- [📁 nc-hourly-rate](nc-hourly-rate/README.md) — NC Hourly Rate
- [📁 nc-daily-from-monthly](nc-daily-from-monthly/README.md) — NC Daily From Monthly
- [📁 nc-annualize](nc-annualize/README.md) — NC Annualize
- [📁 nc-monthly-from-annual](nc-monthly-from-annual/README.md) — NC Monthly From Annual
- [📁 nc-days-to-christmas](nc-days-to-christmas/README.md) — NC Days To Christmas
- [📁 nc-add-7-days](nc-add-7-days/README.md) — NC Add 7 Days
- [📁 nc-sub-7-days](nc-sub-7-days/README.md) — NC Sub 7 Days
- [📁 nc-add-30-days](nc-add-30-days/README.md) — NC Add 30 Days
- [📁 nc-add-90-days](nc-add-90-days/README.md) — NC Add 90 Days
- [📁 nc-year-only](nc-year-only/README.md) — NC Year Only
- [📁 nc-month-number](nc-month-number/README.md) — NC Month Number
- [📁 nc-day-number](nc-day-number/README.md) — NC Day Number
- [📁 nc-is-leap-date](nc-is-leap-date/README.md) — NC Is Leap Date
- [📁 nc-iso-date](nc-iso-date/README.md) — NC ISO Date
- [📁 nc-upper-first-letter](nc-upper-first-letter/README.md) — NC Upper First Letter
- [📁 nc-strip-accents-lower](nc-strip-accents-lower/README.md) — NC Strip Accents Lower
- [📁 nc-trim-all](nc-trim-all/README.md) — NC Trim All
- [📁 nc-vowel-count](nc-vowel-count/README.md) — NC Vowel Count
- [📁 nc-digit-count](nc-digit-count/README.md) — NC Digit Count
- [📁 nc-upper-count](nc-upper-count/README.md) — NC Upper Count
- [📁 nc-is-palindrome](nc-is-palindrome/README.md) — NC Is Palindrome
- [📁 nc-has-digits](nc-has-digits/README.md) — NC Has Digits
- [📁 nc-is-email](nc-is-email/README.md) — NC Is Email
- [📁 nc-is-url](nc-is-url/README.md) — NC Is URL
- [📁 nc-ends-with-dot](nc-ends-with-dot/README.md) — NC Ends With Dot
- [📁 nc-double-space-check](nc-double-space-check/README.md) — NC Double Space Check
- [📁 nc-too-long-flag](nc-too-long-flag/README.md) — NC Too Long Flag
- [📁 nc-bracket-wrap](nc-bracket-wrap/README.md) — NC Bracket Wrap
- [📁 nc-paren-wrap](nc-paren-wrap/README.md) — NC Paren Wrap
- [📁 nc-pipe-wrap](nc-pipe-wrap/README.md) — NC Pipe Wrap
- [📁 nc-ctr-calc](nc-ctr-calc/README.md) — NC CTR Calc
- [📁 nc-cpm-calc](nc-cpm-calc/README.md) — NC CPM Calc
- [📁 nc-cpc-calc](nc-cpc-calc/README.md) — NC CPC Calc
- [📁 nc-cpa-calc](nc-cpa-calc/README.md) — NC CPA Calc
- [📁 nc-roas-calc](nc-roas-calc/README.md) — NC ROAS Calc
- [📁 nc-vtr-calc](nc-vtr-calc/README.md) — NC VTR Calc
- [📁 nc-cpv-calc](nc-cpv-calc/README.md) — NC CPV Calc
- [📁 nc-cvr-from-clicks](nc-cvr-from-clicks/README.md) — NC CVR From Clicks
- [📁 nc-viewability-rate](nc-viewability-rate/README.md) — NC Viewability Rate
- [📁 nc-ivt-rate](nc-ivt-rate/README.md) — NC IVT Rate
- [📁 nc-delivery-pct](nc-delivery-pct/README.md) — NC Delivery Pct
- [📁 nc-discrepancy-flag](nc-discrepancy-flag/README.md) — NC Discrepancy Flag
- [📁 nc-pacing-ratio](nc-pacing-ratio/README.md) — NC Pacing Ratio
- [📁 nc-impressions-from-budget](nc-impressions-from-budget/README.md) — NC Impressions From Budget
- [📁 nc-clicks-from-impr](nc-clicks-from-impr/README.md) — NC Clicks From Impr
- [📁 nc-conv-from-clicks](nc-conv-from-clicks/README.md) — NC Conv From Clicks
- [📁 nc-revenue-from-roas](nc-revenue-from-roas/README.md) — NC Revenue From ROAS
- [📁 nc-cost-for-roas](nc-cost-for-roas/README.md) — NC Cost For ROAS
- [📁 nc-frequency-calc](nc-frequency-calc/README.md) — NC Frequency Calc
- [📁 nc-reach-pct](nc-reach-pct/README.md) — NC Reach Pct
- [📁 nc-cost-per-reach](nc-cost-per-reach/README.md) — NC Cost Per Reach
- [📁 nc-engagement-rate](nc-engagement-rate/README.md) — NC Engagement Rate
- [📁 nc-cpe-calc](nc-cpe-calc/README.md) — NC CPE Calc
- [📁 nc-cpl-calc](nc-cpl-calc/README.md) — NC CPL Calc
- [📁 nc-lead-to-sale](nc-lead-to-sale/README.md) — NC Lead To Sale
- [📁 nc-bounce-rate](nc-bounce-rate/README.md) — NC Bounce Rate
- [📁 nc-arpu](nc-arpu/README.md) — NC ARPU
- [📁 nc-churn-rate](nc-churn-rate/README.md) — NC Churn Rate
- [📁 nc-ltv-simple](nc-ltv-simple/README.md) — NC LTV Simple
- [📁 nc-cac-payback](nc-cac-payback/README.md) — NC CAC Payback
- [📁 nc-margin-pct](nc-margin-pct/README.md) — NC Margin Pct
- [📁 nc-profit](nc-profit/README.md) — NC Profit
- [📁 nc-index-vs-base](nc-index-vs-base/README.md) — NC Index Vs Base
- [📁 nc-share-pct](nc-share-pct/README.md) — NC Share Pct
- [📁 nc-diff-abs](nc-diff-abs/README.md) — NC Diff Abs
- [📁 nc-pp-change](nc-pp-change/README.md) — NC PP Change
- [📁 nc-weekday-short](nc-weekday-short/README.md) — NC Weekday Short
- [📁 nc-is-business-day](nc-is-business-day/README.md) — NC Is Business Day
- [📁 nc-prev-business-day](nc-prev-business-day/README.md) — NC Prev Business Day
- [📁 nc-add-business-days](nc-add-business-days/README.md) — NC Add Business Days
- [📁 nc-end-of-week](nc-end-of-week/README.md) — NC End Of Week
- [📁 nc-days-in-year](nc-days-in-year/README.md) — NC Days In Year
- [📁 nc-pct-of-year](nc-pct-of-year/README.md) — NC Pct Of Year
- [📁 nc-pct-of-month](nc-pct-of-month/README.md) — NC Pct Of Month
- [📁 nc-bimester](nc-bimester/README.md) — NC Bimester
- [📁 nc-snake-case](nc-snake-case/README.md) — NC Snake Case
- [📁 nc-kebab-case](nc-kebab-case/README.md) — NC Kebab Case
- [📁 nc-pascal-case](nc-pascal-case/README.md) — NC Pascal Case
- [📁 nc-utm-clean](nc-utm-clean/README.md) — NC UTM Clean
- [📁 nc-utm-parse](nc-utm-parse/README.md) — NC UTM Parse
- [📁 nc-utm-missing](nc-utm-missing/README.md) — NC UTM Missing
- [📁 nc-url-strip-query](nc-url-strip-query/README.md) — NC URL Strip Query
- [📁 nc-url-add-https](nc-url-add-https/README.md) — NC URL Add HTTPS
- [📁 nc-url-trailing-slash](nc-url-trailing-slash/README.md) — NC URL Trailing Slash
- [📁 nc-size-format](nc-size-format/README.md) — NC Size Format
- [📁 nc-size-ratio](nc-size-ratio/README.md) — NC Size Ratio
- [📁 nc-size-orientation](nc-size-orientation/README.md) — NC Size Orientation
- [📁 nc-fix-encoding](nc-fix-encoding/README.md) — NC Fix Encoding
- [📁 nc-split-first-last](nc-split-first-last/README.md) — NC Split First Last
- [📁 nc-initials-caps](nc-initials-caps/README.md) — NC Initials Caps
- [📁 nc-mask-email](nc-mask-email/README.md) — NC Mask Email
- [📁 nc-domain-from-email](nc-domain-from-email/README.md) — NC Domain From Email
- [📁 nc-ellipsis](nc-ellipsis/README.md) — NC Ellipsis
- [📁 nist-csf](nist-csf/README.md) — NIST CSF 2.0 — Referência
- [📁 okr-ref](okr-ref/README.md) — OKR para AdOps — Referência
- [📁 p2c-adstock](p2c-adstock/README.md) — P2C Adstock e Saturação
- [📁 p2c-amostra](p2c-amostra/README.md) — P2C Tamanho de Amostra
- [📁 p2c-anomalias](p2c-anomalias/README.md) — P2C Detector de Anomalias
- [📁 p2c-assistidas](p2c-assistidas/README.md) — P2C Conversões Assistidas
- [📁 p2c-bayes-ab](p2c-bayes-ab/README.md) — P2C A/B Bayesiano
- [📁 p2c-break-even](p2c-break-even/README.md) — P2C Break-even de ROAS e CPA
- [📁 p2c-budget-mix](p2c-budget-mix/README.md) — P2C Mix de Verba (Retornos Decrescentes)
- [📁 p2c-coorte](p2c-coorte/README.md) — P2C Coortes de Retenção
- [📁 p2c-correlacao](p2c-correlacao/README.md) — P2C Correlação e Regressão
- [📁 p2c-cpa-intervalo](p2c-cpa-intervalo/README.md) — P2C Intervalo de Confiança de CPA
- [📁 p2c-curva-alcance](p2c-curva-alcance/README.md) — P2C Curva de Alcance por Investimento
- [📁 p2c-discrepancia](p2c-discrepancia/README.md) — P2C Discrepância entre Sistemas
- [📁 p2c-distribuicao-verba](p2c-distribuicao-verba/README.md) — P2C Distribuição Diária de Verba
- [📁 p2c-ewma](p2c-ewma/README.md) — P2C Suavização Exponencial (EWMA)
- [📁 p2c-frequencia-dist](p2c-frequencia-dist/README.md) — P2C Distribuição de Frequência
- [📁 p2c-funil](p2c-funil/README.md) — P2C Funil e Quedas
- [📁 p2c-intervalo-confianca](p2c-intervalo-confianca/README.md) — P2C Intervalo de Confiança de Taxas
- [📁 p2c-janela](p2c-janela/README.md) — P2C Janela de Conversão
- [📁 p2c-lift-incremental](p2c-lift-incremental/README.md) — P2C Lift Incremental
- [📁 p2c-ltv-cac](p2c-ltv-cac/README.md) — P2C LTV e CAC
- [📁 p2c-markov](p2c-markov/README.md) — P2C Atribuição Markov
- [📁 p2c-mde-poder](p2c-mde-poder/README.md) — P2C Efeito Mínimo Detectável e Poder
- [📁 p2c-meta-conversoes](p2c-meta-conversoes/README.md) — P2C Funil Reverso de Metas
- [📁 p2c-modelos](p2c-modelos/README.md) — P2C Modelos de Atribuição
- [📁 p2c-multi-comparacao](p2c-multi-comparacao/README.md) — P2C Teste A/B com Múltiplas Variantes
- [📁 p2c-outliers-iqr](p2c-outliers-iqr/README.md) — P2C Outliers por IQR
- [📁 p2c-overlap](p2c-overlap/README.md) — P2C Sobreposição de Canais
- [📁 p2c-pacing-flight](p2c-pacing-flight/README.md) — P2C Pacing de Flights
- [📁 p2c-pareto](p2c-pareto/README.md) — P2C Pareto 80/20
- [📁 p2c-payback-npv](p2c-payback-npv/README.md) — P2C Payback, VPL e TIR
- [📁 p2c-percentis](p2c-percentis/README.md) — P2C Percentis e Distribuição
- [📁 p2c-previsao](p2c-previsao/README.md) — P2C Previsão Simples
- [📁 p2c-ranking-score](p2c-ranking-score/README.md) — P2C Ranking Multimétrica
- [📁 p2c-razao-agregada](p2c-razao-agregada/README.md) — P2C Razão Agregada vs Média das Razões
- [📁 p2c-roi-canal](p2c-roi-canal/README.md) — P2C ROI por Canal
- [📁 p2c-sazonalidade](p2c-sazonalidade/README.md) — P2C Índice de Sazonalidade
- [📁 p2c-sequencias](p2c-sequencias/README.md) — P2C Sequências e Comprimento
- [📁 p2c-share-of-voice](p2c-share-of-voice/README.md) — P2C Share of Voice vs Share of Market
- [📁 p2c-teste-ab](p2c-teste-ab/README.md) — P2C Teste A/B
- [📁 p2c-vcpm](p2c-vcpm/README.md) — P2C vCPM e Qualidade de Mídia
- [📁 pacing-simulator](pacing-simulator/README.md) — Simulador de Pacing
- [📁 padroes-nc](padroes-nc/README.md) — Padrões de NC
- [📁 pixel-tester](pixel-tester/README.md) — Pixel Tester
- [📁 planejador-audiencia](planejador-audiencia/README.md) — Planejador de Audiência
- [📁 planejador-full-funnel](planejador-full-funnel/README.md) — 🎯 Planejador de Campanha Full-Funnel
- [📁 planejador-voo](planejador-voo/README.md) — Planejador de Voo (Flight)
- [📁 posicionamentos-nc](posicionamentos-nc/README.md) — Posicionamentos NC
- [📁 projetos-ref](projetos-ref/README.md) — Gestão de Projetos de TI — Referência
- [📁 proposta-midia](proposta-midia/README.md) — Gerador de Proposta de Mídia
- [📁 qa-checklist](qa-checklist/README.md) — QA Checklist Pré-Launch
- [📁 rastreador-criativos](rastreador-criativos/README.md) — 🎨 Rastreador de Performance de Criativos
- [📁 rastreador-orcamento](rastreador-orcamento/README.md) — Rastreador de Orçamento
- [📁 rastreador-redirect](rastreador-redirect/README.md) — Rastreador de Redirect
- [📁 relatorio-executivo](relatorio-executivo/README.md) — Gerador de Relatório Executivo
- [📁 relatorio-nc](relatorio-nc/README.md) — Relatório de Taxonomia
- [📁 relatorio-performance](relatorio-performance/README.md) — Relatório de Performance
- [📁 relatorio-pos-voo](relatorio-pos-voo/README.md) — ✈️ Relatório Pós-Voo de Campanha
- [📁 relatorio-tag](relatorio-tag/README.md) — Relatório de Tag
- [📁 remapeador-colunas](remapeador-colunas/README.md) — Remapeador de Colunas CSV
- [📁 riscos-ref](riscos-ref/README.md) — Gestão de Riscos — Referência
- [📁 seg-analyzer](seg-analyzer/README.md) — Analisador de Segmentos
- [📁 segment-coverage](segment-coverage/README.md) — Segment Coverage
- [📁 similarity-checker](similarity-checker/README.md) — Similarity Checker
- [📁 simulador-bid](simulador-bid/README.md) — Simulador de Bid
- [📁 simulador-bid-cpm](simulador-bid-cpm/README.md) — Simulador de Bid / CPM
- [📁 simulador-budget-pacing](simulador-budget-pacing/README.md) — Simulador de Budget Pacing
- [📁 simulador-frequencia](simulador-frequencia/README.md) — Simulador de Frequência
- [📁 simulador-funil](simulador-funil/README.md) — Simulador de Funil
- [📁 simulador-funil-conversao](simulador-funil-conversao/README.md) — Simulador de Funil de Conversão
- [📁 simulador-incrementalidade](simulador-incrementalidade/README.md) — Incrementalidade
- [📁 simulador-leilao](simulador-leilao/README.md) — Simulador de Leilão CPM
- [📁 simulador-leilao-programatico](simulador-leilao-programatico/README.md) — Leilão Programático
- [📁 simulador-mix-midia](simulador-mix-midia/README.md) — Simulador de Mix de Mídia
- [📁 simulador-pacing](simulador-pacing/README.md) — 📈 Simulador de Pacing
- [📁 simulador-rtb](simulador-rtb/README.md) — Simulador de Leilão RTB
- [📁 simulador-video](simulador-video/README.md) — 🎬 Simulador de Campanha de Vídeo
- [📁 simulador-viewability](simulador-viewability/README.md) — Simulador de Viewability
- [📁 spec-finder](spec-finder/README.md) — Spec Finder
- [📁 specs-criativos](specs-criativos/README.md) — Specs de Criativos
- [📁 specs-innovid](specs-innovid/README.md) — Specs Innovid
- [📁 tag-generator](tag-generator/README.md) — Gerador de Tag Tracker
- [📁 tag-inspector](tag-inspector/README.md) — 🔬 Tag Inspector
- [📁 taxonomy-builder](taxonomy-builder/README.md) — Taxonomy Builder
- [📁 term-health-check](term-health-check/README.md) — Term Health Check
- [📁 ti-backup-rpo](ti-backup-rpo/README.md) — TI Conferência de Backups vs RPO
- [📁 ti-capacidade](ti-capacidade/README.md) — TI Planejamento de Capacidade
- [📁 ti-criticidade-servicos](ti-criticidade-servicos/README.md) — TI Criticidade de Serviços (BIA)
- [📁 ti-custo-incidente](ti-custo-incidente/README.md) — TI Custo de Incidentes
- [📁 ti-disponibilidade-sla](ti-disponibilidade-sla/README.md) — TI Calculadora de Disponibilidade (SLA)
- [📁 ti-jml-acessos](ti-jml-acessos/README.md) — TI Entrada, Mudança e Saída (JML)
- [📁 ti-licencas](ti-licencas/README.md) — TI Inventário de Licenças
- [📁 ti-matriz-prioridade](ti-matriz-prioridade/README.md) — TI Matriz de Prioridade ITIL
- [📁 ti-matriz-raci](ti-matriz-raci/README.md) — TI Validador de Matriz RACI
- [📁 ti-matriz-rbac](ti-matriz-rbac/README.md) — TI Matriz RBAC e Segregação de Funções
- [📁 ti-matriz-risco](ti-matriz-risco/README.md) — TI Matriz de Riscos (Inerente e Residual)
- [📁 ti-mttr-mtbf](ti-mttr-mtbf/README.md) — TI MTTR, MTBF e Disponibilidade
- [📁 ti-okr-progresso](ti-okr-progresso/README.md) — TI Progresso de OKRs
- [📁 ti-revisao-acessos](ti-revisao-acessos/README.md) — TI Revisão de Acessos
- [📁 ti-risco-mudanca](ti-risco-mudanca/README.md) — TI Risco de Mudança (ITIL)
- [📁 ti-sla-incidentes](ti-sla-incidentes/README.md) — TI SLA de Incidentes
- [📁 timezone-converter](timezone-converter/README.md) — Conversor de Timezone
- [📁 trafficking-sheet](trafficking-sheet/README.md) — Trafficking Sheet Generator
- [📁 ul-taxonomias](ul-taxonomias/README.md) — Dicionário de Taxonomias UL
- [📁 utm-builder](utm-builder/README.md) — UTM Builder v2.5
- [📁 validador-consent](validador-consent/README.md) — Validador de Consent String (TCF)
- [📁 validador-floodlight](validador-floodlight/README.md) — Validador de Floodlight
- [📁 vast-chain-debugger](vast-chain-debugger/README.md) — VAST Chain Debugger
- [📁 vast-wrapper-builder](vast-wrapper-builder/README.md) — VAST Wrapper Builder
- [📁 viabilidade-adops](viabilidade-adops/README.md) — Viabilidade AdOps
- [📁 viewability-calc](viewability-calc/README.md) — Calculadora de Viewability
- [📁 viewability-map](viewability-map/README.md) — Viewability & Brand Safety Map

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/)
- [README-adops-suite.md](README-adops-suite.md)
- [SECURITY.md](SECURITY.md)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/)
<!-- links:end -->
