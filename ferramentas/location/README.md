<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **location** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Location Taxonomy · Unilever BR

Ferramenta web para geração do campo **Location** em campanhas Unilever BR.

🔗 **[Abrir ferramenta](https://falssp.github.io/Projeto-NC/ferramentas/location/)**

---

## Valores gerados

| Nível | Formato | Exemplo | Máx. |
|-------|---------|---------|------|
| Nacional | `nac` | `nac` | 1 |
| Região | `reg-xx` | `reg-se`, `reg-se-co` | 3 |
| Estado | `est-xx` | `est-sp`, `est-sp-rj` | 3 |
| Cidade | `cid-xxx` | `cid-sao`, `cid-sao-rec` | 3 |

Múltiplos valores do mesmo nível separados por `-`. Níveis não se misturam.

---

## Arquivos

```
location/
├── index.html                  ← Interface web (URL canônica)
├── location.json               ← Base de dados (Nacional, Região, Estado, Cidade)
├── municipios.json             ← Base de municípios BR (IBGE 2024, 5.499 cidades)
├── mapa-brasil.json            ← Geometria dos 27 estados para o mapa da página (svg-maps, CC BY 4.0)
├── cidades-geo.json            ← Posição de cada município no mapa (coordenadas IBGE, já projetadas)
├── cidades-extra.json          ← Dados extras por município/UF (cód. IBGE, lat/lon, DDD, capital, fuso) usados só na exportação
├── atualizar_extras.py         ← Busca na API do IBGE população, área, PIB e divisões e grava em cidades-extra.json (workflow mensal)
├── iata.json                   ← Cidades com aeroporto (aba Cidades IATA do xlsx exportado)
├── validar_ibge.py             ← Compara location.json com a lista oficial do IBGE (gera VALIDACAO_IBGE.md)
├── UL_Location_IBGE.gs         ← Apps Script: importarIBGE() acrescenta na planilha os municípios que faltam
├── UL_Location_Taxonomy.xlsx   ← Referência de valores + fluxo de alterações
│
├── UL_Location.gs              ← Apps Script principal
├── UL_Location_Corp.gs         ← Apps Script — backend corporativo
├── UL_Location_Corp.html       ← Interface — ambiente Corp
├── UL_Location_Pessoal.gs      ← Apps Script — backend pessoal
├── UL_Location_Pessoal.html    ← Interface — ambiente Pessoal
├── v1_CORP_location.gs         ← Apps Script legado (Corp)
├── v1_PESSOAL_location.gs      ← Apps Script legado (Pessoal)
│
├── reprocessar_location.py     ← Script para atualizar a base a partir do Excel
├── ABAS_CONTEUDO.md            ← Estrutura das abas do Sheets
└── faq.html                    ← Perguntas frequentes
```

---

## Como usar (ferramenta web)

1. Acesse o link acima
2. Clique em **Acesso rápido** para valores frequentes, ou navegue pelas tabs
3. Clique em **Copiar** (ou `Ctrl+Enter`) e cole no NC Tool
4. Valores recentes ficam salvos como chips no topo

---

## Atualizar a base

```bash
# Coloque o Excel e o municipios.json na mesma pasta e execute:
python reprocessar_location.py
# Revise municipios_updated.json gerado
# Renomeie para municipios.json e suba no GitHub
```

---

## Deploy GAS (opcional)

**Corp:**
1. Criar Sheets `[UL] Taxonomia_Location` com abas do `ABAS_CONTEUDO.md`
2. Apps Script → colar `UL_Location_Corp.gs` + `UL_Location_Corp.html`
3. Publicar → Web App → Executar como: **Eu** · Acesso: **Organização**

**Pessoal:**
1. Criar Sheets `[Felipe] Taxonomia_Location`
2. Colar `UL_Location_Pessoal.gs` + `UL_Location_Pessoal.html`
3. Menu 📍 UL Location → **Configurar espelho da Corp** → colar URL da Corp
4. Publicar → Web App → Acesso: **Somente eu**

## Web App usado pelo GitHub Actions (`UL_Location.gs`)
Cole `UL_Location.gs` (+ `UL_Location.html`; no Apps Script o arquivo HTML se chama `index` — o código também aceita `Index` e `UL_Location`) no projeto Apps Script da planilha **UL_Location_Taxonomy** e publique **nova versão** do Web App (Gerenciar implantações → Nova versão: a URL não muda).
- O workflow `sync-location.yml` chama `?action=json` todo dia às 6h UTC e commita `location.json`.
- **Proteção:** se a base vier incompleta (menos de 1 nacional, 5 regiões, 27 estados ou 5.000 cidades — por exemplo, aba renomeada), o Web App devolve erro, o workflow falha na validação e o `location.json` anterior é mantido.
- **HUB:** cada chamada registra uma linha na aba **Location** e na **Geral** (o painel Saúde lê a Geral; antes só a aba Location era preenchida e o plano aparecia como "PARADO"). Status de erro começam com `❌ ERRO`.
- Menu **📍 UL Location → Testar base e registrar no HUB** confere a base e registra sem publicar nada.
- `UL_Location.html` (v2): corrigido o prefixo da região — a planilha traz `reg-se` e a tela gerava `reg-reg-se`; o filtro de região no nível Estado também não achava nenhum estado.
- Linhas com Status preenchido (ex.: `REMOVER`) ficam fora do JSON.

<!-- links:start -->
---
## Navegação

### Arquivos

- [ABAS_CONTEUDO.md](ABAS_CONTEUDO.md)
- [faq.html](https://falssp.github.io/Projeto-NC/ferramentas/location/faq.html)
- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/location/)
- [location.json](location.json)
- [municipios.json](municipios.json)
- [mapa-brasil.json](mapa-brasil.json)
- [cidades-geo.json](cidades-geo.json)
- [reprocessar_location.py](reprocessar_location.py)
- [UL_Location.gs](UL_Location.gs)
- [UL_Location_Corp.gs](UL_Location_Corp.gs)
- [UL_Location_Corp.html](https://falssp.github.io/Projeto-NC/ferramentas/location/UL_Location_Corp.html)
- [UL_Location_Pessoal.gs](UL_Location_Pessoal.gs)
- [UL_Location_Pessoal.html](https://falssp.github.io/Projeto-NC/ferramentas/location/UL_Location_Pessoal.html)
- [UL_Location_Taxonomy.xlsx](UL_Location_Taxonomy.xlsx)
- [v1_CORP_location.gs](v1_CORP_location.gs)
- [v1_PESSOAL_location.gs](v1_PESSOAL_location.gs)
<!-- links:end -->


## Exportar dados (botão ⬇ Exportar na página)
Escolha o que sair (Nacional, Regiões, Estados, Cidades), filtre por região ou estados (nenhum marcado = todos) e as colunas
(Tipo, Código, Nome, UF, Estado, Região). Saída em **Excel no mesmo modelo do `UL_Location_Taxonomy.xlsx`** (Capa, Nacional, Regiões, Estados, Cidades, Cidades IATA, com as mesmas colunas e visual), CSV (`;`), JSON ou cópia para colar na planilha. O Excel é montado no navegador, sem biblioteca externa.

## Manter a lista igual à do IBGE
- **Mensal (automático):** o workflow `validar-ibge.yml` roda `validar_ibge.py` todo dia 1, salva `VALIDACAO_IBGE.md` e abre uma issue se houver divergência.
- **Atualizar a planilha:** no Apps Script da planilha, adicione o arquivo `UL_Location_IBGE.gs`, rode `importarIBGE()` (acrescenta só o que falta, nunca apaga) e, se quiser, rode `criarGatilhoMensalIBGE()` uma vez para repetir todo dia 1.
- O `location.json` é regenerado da planilha todo dia (workflow `sync-location.yml`).

**Colunas extras (opcionais):** Cód. IBGE, Latitude, Longitude, DDD, Capital?, Fuso horário, Sigla IATA, População (Censo 2022), Área, Densidade, PIB, Microrregião, Mesorregião, Região imediata e Região intermediária (as de população em diante são preenchidas pelo workflow `atualizar-extras.yml`, dia 2 de cada mês ou manual). No Excel entram no fim das abas Cidades e Estados, sem mexer nas colunas do modelo.
**Sem planilha criada?** O botão *Copiar + abrir planilha nova* copia os dados e abre um Google Sheets em branco: é só clicar na A1 e colar.
