<!-- nav:start -->
[Projeto-NC](../README.md) / **F4-Acessorios** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# F4 — Acessórios · NC Tool Unilever BR

Suite de ferramentas de apoio ao processo de naming conventions.

**Código único para os dois ambientes:** corp é o oficial (padrão) e pessoal é o backup. A mesma página e os mesmos `.gs` servem os dois; planilhas, URLs e token de cada ambiente ficam em tabelas de configuração (`AMB` em `0_Ambiente.gs` e `NC_CFG` em `index.html`). Os links antigos `/corp/` e `/pessoal/` redirecionam para a página única.

## Como o ambiente é escolhido

- **Página:** abre em corp; `?env=pessoal` abre o backup. Quando servida pelo próprio Apps Script, ele informa o ambiente sozinho.
- **Apps Script:** detecta pelo e-mail do dono do script (`@stormx.com.br` = corp, outro = pessoal). Para forçar, crie a propriedade de script `AMBIENTE` com `corp` ou `pessoal` (recomendado nos dois projetos).

## Publicar no Apps Script (clasp)

```bash
cd F4-Acessorios/ambientes/corp      # ou ambientes/pessoal
clasp push
```

Depois: **Implantar → Gerenciar implantações → Editar → Nova versão**.

---

## Links por ambiente

### Corp (felipe.lima@stormx.com.br)

| Recurso | URL |
|---------|-----|
| **GitHub Pages** | https://falssp.github.io/Projeto-NC/F4-Acessorios/ |
| **GAS Web App** | https://script.google.com/a/macros/stormx.com.br/s/AKfycbxiWW0zVuFdRJCvzwCBeH8OIqsFJyKkhqZotgHX8vrD0UARbU3SUtJ7IxZsg2BXc_QrPw/exec |
| **Planilha principal** | https://docs.google.com/spreadsheets/d/1K3wO3b8BOOQldtHv7pBtOubmhoidoZBI0Y8yk4_UnmI |
| **Planilha do chefe** | https://docs.google.com/spreadsheets/d/1qHDQx4rBJrb1bNrOIr_b_R_4qMND72ZsnyPWUSLoLkc |
| **Ping** | https://script.google.com/a/macros/stormx.com.br/s/AKfycbxiWW0zVuFdRJCvzwCBeH8OIqsFJyKkhqZotgHX8vrD0UARbU3SUtJ7IxZsg2BXc_QrPw/exec?action=ping |
| **Stats** | https://script.google.com/a/macros/stormx.com.br/s/AKfycbxiWW0zVuFdRJCvzwCBeH8OIqsFJyKkhqZotgHX8vrD0UARbU3SUtJ7IxZsg2BXc_QrPw/exec?action=stats |

### Pessoal (falssp@gmail.com)

| Recurso | URL |
|---------|-----|
| **GitHub Pages** | https://falssp.github.io/Projeto-NC/F4-Acessorios/?env=pessoal |
| **GAS Web App** | https://script.google.com/macros/s/AKfycby6h6qvXqacFrf2TmcXYaflRQp7rvhklpnR27VWhIueh9pLxWvUCRYkFToJPxYezUN7cw/exec |
| **Planilha principal** | https://docs.google.com/spreadsheets/d/16OdPmc-SeqXn1VefT0xRsIQJ-LdICRfUZnahsARuw4w |
| **Planilha do chefe** | https://docs.google.com/spreadsheets/d/17reFaVIatWRvNa-KpnLPsFUEV8WnxrNC2fsEHO5lU6s |
| **Ping** | https://script.google.com/macros/s/AKfycby6h6qvXqacFrf2TmcXYaflRQp7rvhklpnR27VWhIueh9pLxWvUCRYkFToJPxYezUN7cw/exec?action=ping |
| **Stats** | https://script.google.com/macros/s/AKfycby6h6qvXqacFrf2TmcXYaflRQp7rvhklpnR27VWhIueh9pLxWvUCRYkFToJPxYezUN7cw/exec?action=stats |

---

## Módulos

| Módulo | Descrição |
|--------|-----------|
| Gerador de IDs | Cria linhas e IDs SX/AMZ nas planilhas em uma operação |
| Ad Name Sync | Compara Ad Names entre Excel e Google Sheets pelo Placement ID |
| Campaign Local | Lê as 6 abas do ADP e gera linhas para a planilha Campaign Local |
| Mapeador RM → ADP | Copia colunas do RM para o ADP nas linhas "Alterar" (chave = 1ª coluna). Formato e fórmulas do ADP preservados, mostra antes → depois, carrega o padrão do Merge ou importa um Excel de mapeamento, salva a configuração e avisa se a versão dos arquivos não bate |
| Merge RM → ADP | Passa novas linhas, alterações e cancelamentos do RM para o ADP, com revisão antes de exportar. O ADP sai com formato, fórmulas, dropdowns e formatação condicional preservados (linhas novas ocupam as linhas livres pré-formatadas); histórico e dúvidas na própria página. Detalhes em [merge-rm-adp](../ferramentas/merge-rm-adp/README.md) |
| Dicionário de Influs | Gestão do dicionário de influencers |
| Extrator de Influencer | Extrai dados de influencers do ADP |
| Influencer Name Tool | Ferramenta de naming para influencers |
| Extrator de Fórmulas | Extrai fórmulas da planilha |
| Comparador | Compara estruturas de campanhas |
| Contador ADP | Conta linhas no ADP |
| Removedor de Caracteres | Remove caracteres especiais de strings |

---

## Equivalentes standalone

Cada módulo do F4 tem uma versão standalone em `ferramentas/`. O F4 continua como backup.

| Módulo do F4 | Standalone |
|---|---|
| Ad Name Sync | [ad-name-sync](https://falssp.github.io/Projeto-NC/ferramentas/ad-name-sync/) |
| Gerador de IDs | [gerador-ids-ul](https://falssp.github.io/Projeto-NC/ferramentas/gerador-ids-ul/) |
| Extrator — Campaign Local | [extrator-campanha](https://falssp.github.io/Projeto-NC/ferramentas/extrator-campanha/) |
| Mapeador RM → ADP | [mapeador-rm](https://falssp.github.io/Projeto-NC/ferramentas/mapeador-rm/) |
| Merge RM → ADP | [merge-rm-adp](https://falssp.github.io/Projeto-NC/ferramentas/merge-rm-adp/) |
| Extrator — Dicionário de Influs | [extrator-influs](https://falssp.github.io/Projeto-NC/ferramentas/extrator-influs/) |
| Extrator de Influencer | [link-extrator](https://falssp.github.io/Projeto-NC/ferramentas/link-extrator/) |
| Influencer Name Tool | [influ-name](https://falssp.github.io/Projeto-NC/ferramentas/influ-name/) |
| Contador de Linhas — ADP | [contador-adp](https://falssp.github.io/Projeto-NC/ferramentas/contador-adp/) |
| Comparador de Estruturas | [comparador-adp](https://falssp.github.io/Projeto-NC/ferramentas/comparador-adp/) |
| Extrator de Fórmulas | [extractor-formulas](https://falssp.github.io/Projeto-NC/ferramentas/extractor-formulas/) |
| Gerador de Fórmulas — Influencer | [influencer-formulas](https://falssp.github.io/Projeto-NC/ferramentas/influencer-formulas/) |
| Removedor de Caracteres | [char-cleaner](https://falssp.github.io/Projeto-NC/ferramentas/char-cleaner/) |

> O Gerador de IDs standalone grava no Web App do corp, onde está o sequencial do chefe.

## Arquivos no repo

```
F4-Acessorios/
├── 0_Ambiente.gs, Code.gs, DicionarioCondicional.gs, ExportadorDicionario.gs,
│   Historico.gs, InfluencerNameTool.gs, Menu.gs, ValidadorLinks.gs   # backend GAS único
├── index.html          # frontend único (ON)
├── appsscript.json     # manifest GAS
├── .claspignore        # só o código sobe no clasp push
├── ambientes/          # .clasp.json de cada ambiente (corp e pessoal)
├── offline/            # F4_acessorios.html — versão OFF
├── docs/               # dicionário de dados, documentação técnica e manual
├── corp/               # só redireciona para a página (link antigo)
└── pessoal/            # só redireciona para a página com ?env=pessoal
```

---

## Endpoints da API

| Endpoint | Autenticação | Resposta |
|----------|-------------|---------|
| `?action=ping` | Nenhuma | `{ ok, fase, env, ts }` |
| `?action=stats` | Nenhuma | `{ ok, ultimaOperacao, totalMes, totalOperacoes }` |
| `?action=contadores` | Token obrigatório | `{ ok, contadores }` |
| `?action=list` | Token obrigatório | Links da planilha |
| POST (todos) | Token obrigatório | Depende da action |

Token via `?token=NC_TOKEN` (GET) ou campo `token` (POST). Pedido sem token é recusado.

> ⚠ O token fica dentro de páginas públicas: barra pedido às cegas, não quem ler o código. `?action=ping`, `?action=stats` e a tela continuam abertos.

---

## Keep Alive

Trigger instalado: `setupKeepAliveTrigger()` — roda a cada 30 minutos.
Mantém o script aquecido para evitar timeout na primeira chamada.

<!-- links:start -->
---
## Navegação

### Subpastas

- [📁 ambientes](ambientes/README.md) — Configuração do clasp por ambiente
- [📁 offline](offline/README.md) — Versão offline
- [📁 docs](docs/README.md) — Documentação
- [📁 espelho-dicionario-influs](espelho-dicionario-influs/README.md) — Script que espelha o Dicionário de Influs do corp para o pessoal
- [📁 corp](corp/README.md) — Redirecionamento do link antigo (oficial)
- [📁 pessoal](pessoal/README.md) — Redirecionamento do link antigo (backup)

### Arquivos

- [offline/F4_acessorios.html](https://falssp.github.io/Projeto-NC/F4-Acessorios/offline/F4_acessorios.html)
<!-- links:end -->
