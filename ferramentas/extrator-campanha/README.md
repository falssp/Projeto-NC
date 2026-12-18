<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **extrator-campanha** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Extrator de Campaign Local · NC Tools

> 🔗 **[Abrir ferramenta](https://falssp.github.io/Projeto-NC/ferramentas/extrator-campanha/)**

Ferramenta HTML standalone para extrair dados de Campaign Local de arquivos ADP da Unilever e gravá-los na planilha via GAS.

Requer conexão com o Google Apps Script (GAS) principal. O parsing do ADP é 100% local via SheetJS — apenas os dados extraídos são enviados ao GAS para gravação.

---

## Arquivos

```
ferramentas/extrator-campanha/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

---

## Configuração

Edite as constantes no topo do bloco `<script>` em `index.html`:

```javascript
var F4_PROXY = 'https://script.google.com/macros/s/...';  // URL do GAS principal
var NC_TOKEN  = 'seu-token-aqui';                          // Token de acesso
```

Os valores padrão apontam para o ambiente **corp**. Para outros ambientes, substitua pelos valores correspondentes.

---

## Como usar

1. **Entrada** — carregue um ou mais arquivos ADP via drag-and-drop, ou use a entrada manual com seleção de plataforma e agência
2. **Resultado** — revise os dados extraídos, agrupados por arquivo (recolhíveis); filtre por texto, veja os totais por marca e, se quiser, baixe em CSV
3. **Duplicatas** — a ferramenta verifica automaticamente quais entradas já existem na planilha
4. **Salvar** — selecione a aba (ano) e confirme a gravação
5. **Concluído** — resumo de linhas inseridas vs. já existentes

---

## Funcionalidades

| Funcionalidade | Detalhe |
|---|---|
| Upload ADP | Vários arquivos ADP de uma vez ou aos poucos (lista com ✕ para remover e "Limpar tudo") |
| Cabeçalho por arquivo | Nas etapas Resultado e Duplicatas, as linhas aparecem agrupadas sob o nome do arquivo de origem, com contagem de linhas, repetidas e já existentes |
| Tema escuro | Cards, tabelas e modais legíveis no modo Dark |
| Entrada manual | Formulário com placeholders dinâmicos por plataforma |
| Detecção automática de abas | Reconhece Google, Programmatic, Youtube, Meta e Tiktok, Pinterest Snapchat e Twitter, Flashtalking |
| Detecção de agência | Extrai agência do nome de cada arquivo (`_INI_` → Initiative · `_CAD_` → Cadastra · `_OMN_` → Omnicom); se algum não tiver, uma seleção manual vale para os que ficaram sem |
| Deduplicação local | Evita linhas duplicadas dentro do arquivo e entre arquivos (chave: aba + Campaign Local + Extra); a linha fica no primeiro arquivo em que aparece |
| Verificação de duplicatas | Consulta o GAS antes de salvar para identificar entradas já existentes |
| Seleção de aba | Lista as abas disponíveis na planilha; pré-seleciona o ano corrente |
| Totais por marca | Chips no topo do Resultado com a contagem de linhas por Brand |
| Filtro de linhas | Busca por texto (Campaign Local, Extra, Brand, Campaign Name) escondendo grupos sem correspondência |
| Recolher arquivo | Clique no cabeçalho de cada arquivo para recolher/expandir suas linhas |
| Baixar CSV | Exporta o resultado em CSV (com o nome do arquivo em cada linha e BOM para abrir acentuado no Excel) |
| Edição inline | Campaign Local, Extra, Brand e Campaign Name editáveis direto na tabela de Resultado; a correção vale para duplicatas, cópia, CSV e salvamento |
| Aviso de campos vazios | Destaca linhas sem Brand ou Campaign Name e mostra a contagem |
| Copiar respeita o filtro | Com um filtro ativo, "Copiar" leva só as linhas visíveis |
| Marca/filtro nas Duplicatas | Chips por marca e filtro de texto também na etapa de verificação |
| Copiar resultado | Copia todas as linhas em formato TSV pronto para colar em Sheets |
| Parsing 100% local | Leitura do ADP via SheetJS — nenhum arquivo sai do browser |

---

## Mapeamento de colunas por aba

| Aba | B — Campaign Local | D — Extra | F — Brand | G — Campaign Name | Placement ID |
|---|---|---|---|---|---|
| Google | AG | AH | F | H | BG |
| Programmatic | AF | AG | G | I | BJ |
| Youtube | AE | AF | G | I | BH |
| Meta e Tiktok | AJ | AK | F | H | BI |
| Pinterest, Snapchat e Twitter | AG | AH | F | H | BE |
| Flashtalking | Z | AA | G | I | BB |

---

## Formato da linha gravada

Cada linha é gravada com os seguintes campos na planilha:

```
[Aba, Data (DD/MM), Campaign Local, "", Extra, "", Brand, Campaign Name, "", "Felipe", Agência]
```

---

## Stack

- **SheetJS** `xlsx.full.min.js` v0.18.5 — leitura de `.xlsx` (via CDN cdnjs)
- **GAS Web App** — actions `checkDuplicatas`, `getCLSheets`, `saveCampaignLocal`
- HTML + CSS + JS vanilla (sem frameworks)

---

## Também disponível no F4

Esta ferramenta existe de forma integrada no **F4 Acessórios** (módulo "Campaign Local"). A versão standalone aqui é idêntica em funcionalidade.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/extrator-campanha/)
<!-- links:end -->
