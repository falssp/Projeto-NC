# NC Tool

Conjunto de ferramentas standalone de AdOps para operações de mídia digital — naming, validação, mensuração, KPIs e referências. Tudo roda direto no browser, sem instalação, sem backend.

**Deploy:** [falssp.github.io/Projeto-NC/](https://falssp.github.io/Projeto-NC/)

---

## Ferramentas AdOps Guide

As ferramentas abaixo ficam em `/ferramentas/` e cobrem o fluxo completo de AdOps:

| Ferramenta | Descrição | Link |
|---|---|---|
| 📊 Calculadora de KPIs | CPM, CPC, CPA, CTR, ROAS e VTR em todas as direções — informe dois campos e o terceiro é calculado. Inclui benchmarks BR 2024/25. | `/ferramentas/kpi-calc/` |
| 🏷️ Gerador de Naming Convention | Monte a estrutura do nome de campanha arrastando blocos, escolha o separador e gere nomes em lote. Export CSV. | `/ferramentas/naming-convention/` |
| 🚀 Checklist de Go-Live | 40+ itens em 7 categorias: tracking, criativos, segmentação, budget, brand safety, ad server e processo. Progresso visual e export .txt. | `/ferramentas/checklist-golive/` |
| 🕐 Conversor de Timezone | Converte horários entre BRT, EST, PST, GMT, CET, JST e mais 8 fusos. Gera tabela de flight por plataforma de ad server. | `/ferramentas/timezone-converter/` |
| 📐 Calculadora de Alcance & Budget | Informe budget, alcance ou impressões (dois quaisquer) e calcula o terceiro. Simula cenários e compara CPM efetivo vs. benchmark. | `/ferramentas/alcance-budget/` |
| 📖 Glossário AdTech & Mídia | 60+ termos com definições, fórmulas e exemplos. Filtros por categoria (KPI, Programática, Vídeo, Plataforma, Privacy, Estratégia). | `/ferramentas/glossario-nc/` |

Todas as ferramentas têm botão **📖 Manual** no cabeçalho, com passo a passo de uso (gerado por `scripts/add-manual.py`).

---

## Outras ferramentas no repo

O portal `/ferramentas/` também lista ferramentas para outros fluxos:

- **Naming & Taxonomia** — Creative Taxonomy, Dicionário UL, Grasp Naming, Location
- **IDs & Cruzamento** — Cruzador de IDs, Galileo IDs, Gerador de IDs UL
- **ADP & Planilhas** — Ad Name Sync, Comparador ADP, Contador ADP, Extractor de Fórmulas, Merge RM→ADP
- **Influencers** — Extrator de Influs, Extrator de Links, Influencer Name, Branded Buzz Taxonomy
- **AdOps Guide** — UTM Builder, Spec Finder, Calculadora de Mídia, Posicionamentos NC, Validador de Floodlight, Gerador de VAST Tag, Comparador de Tag, Checklist de QA, Decodificador TCF, Comparador de Plataformas, e mais

---

## Catálogos por pacote

Mais de 1.000 ferramentas, agrupadas em hubs com busca: [NC](https://falssp.github.io/Projeto-NC/ferramentas/hub-nc/) · [AdOps](https://falssp.github.io/Projeto-NC/ferramentas/hub-adops/) · [P2C](https://falssp.github.io/Projeto-NC/ferramentas/hub-p2c/) · [TI](https://falssp.github.io/Projeto-NC/ferramentas/hub-ti/) · [Dados](https://falssp.github.io/Projeto-NC/ferramentas/hub-dados/) · [Front Office](https://falssp.github.io/Projeto-NC/ferramentas/hub-fo/) · [Bulk](https://falssp.github.io/Projeto-NC/ferramentas/bulk-hub/).

Scripts de manutenção (em `scripts/`): `check-repo.py` (rodar antes de todo push), `add-manual.py`, `gen-hubs.py`, `gen-index-novo.py`.

---

## Estrutura do repositório

```
Projeto-NC/
├── index.html        # Portal principal (NC Tool)
├── Arquivos/         # ADP, RM, taxonomia e referências
├── F1-IDs-AdServer/  # IDs de ad server (Apps Script)
├── F2-Gerador/       # Gerador de nomes (Apps Script e web)
├── F3-Validador/     # Validador
├── F4-Acessorios/    # Acessórios
├── F5-Flashtalking/  # Flashtalking
├── SuperApp/         # SuperApp (Apps Script)
├── Treinamentos/     # Material interno de treinamento
├── dashboard/        # Dashboard
├── docs/             # Documentação técnica e manuais
├── ferramentas/      # Ferramentas AdOps standalone
├── scripts/          # Scripts de auditoria
├── workers/          # Cloudflare Worker
└── .github/          # Automações
```

---

## Tecnologia

- **HTML/CSS/JS puro** — sem frameworks, sem CDN, sem dependências externas
- **Offline-first** — todas as ferramentas funcionam sem conexão após o primeiro carregamento
- **Single-file** — cada ferramenta é um único `index.html` autocontido
- **Deploy via GitHub Pages** — push para `main` publica automaticamente

---

## Design

**Ferramentas AdOps Guide** usam a paleta `navy`:

```
--navy:   #0D2137
--accent: #38BDF8
--bg:     #F0F4F8
--green:  #10B981
--yellow: #F59E0B
--red:    #EF4444
```

**Portal e índice** usam a paleta `azul`:

```
--azul:   #1F36C7
--escuro: #1a237e
--bg:     #f0f2ff
```

---

## Como contribuir

1. Clone o repo: `git clone https://github.com/falssp/Projeto-NC.git`
2. Crie ou edite a ferramenta em `/ferramentas/<nome>/index.html`
3. Adicione o card correspondente em `/ferramentas/index.html`
4. Push para `main` — o GitHub Pages publica automaticamente

**Padrão das ferramentas AdOps Guide:**
- Arquivo único `index.html` autocontido
- `max-width: 1400px` no layout
- Botão `📖 Manual` no header (rode `python3 scripts/add-manual.py <pasta>` depois de criar a ferramenta)
- Paleta navy (`--navy`, `--accent`, `--bg`, etc.)
- Favicon NC inline (data URI SVG)

---

## Deploy

GitHub Pages está configurado para servir a branch `main` da raiz do repositório.

URL de produção: `https://falssp.github.io/Projeto-NC/`

Não há pipeline de build — os arquivos HTML são servidos diretamente.

---

*NC Tool © 2026 · Unilever BR × Grasp*

<!-- links:start -->
---
## Navegação

### Subpastas

- [📁 .github](.github/)
- [📁 Arquivos](Arquivos/README.md) — Arquivos · Unilever BR
- [📁 dashboard](dashboard/README.md) — Dashboard · NC Tool Unilever BR
- [📁 docs](docs/README.md) — Docs · NC Tool Unilever BR
- [📁 F1-IDs-AdServer](F1-IDs-AdServer/README.md) — F1 — IDs AdServer · NC Tool Unilever BR
- [📁 F2-Gerador](F2-Gerador/README.md) — F2 — Gerador NC · NC Tool Unilever BR
- [📁 F3-Validador](F3-Validador/README.md) — NC Tool · F3 — Validator
- [📁 F4-Acessorios](F4-Acessorios/README.md) — F4 — Acessórios · NC Tool Unilever BR
- [📁 F5-Flashtalking](F5-Flashtalking/README.md) — F5 — FT Flashtalking Validator · NC Tool Unilever BR
- [📁 ferramentas](ferramentas/README.md) — Ferramentas — NC Tool · Unilever BR
- [📁 scripts](scripts/README.md)
- [📁 SuperApp](SuperApp/README.md) — Super App · NC Tool Unilever BR
- [📁 Treinamentos](Treinamentos/README.md) — Treinamentos | NC Tool — Unilever BR × Grasp
- [📁 workers](workers/README.md) — Cloudflare Workers — nc-proxy

### Arquivos

- [CONTRIBUTING.md](CONTRIBUTING.md)
- [index.html](https://falssp.github.io/Projeto-NC/)
- [links.md](links.md)
- [sync-adp-rm.bat](sync-adp-rm.bat)
<!-- links:end -->
