<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **dashboard-cn** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Dashboard Campaign Local (CN Code)

Dashboard para visualizar e monitorar os dados da planilha **[UL] Inclusão Campaign Local**.

## Funcionalidades

- **KPIs**: total de entradas, CN Codes OK, entradas com "Verificar Campanha", possíveis duplicatas
- **Avisos em destaque**: lista de campaigns com "Verificar Campanha" + grupos de entradas duplicadas
- **Filtros**: Brand Name, Agência, Responsável, Ano, Novo Campaign, status do CN Code, duplicatas, busca livre
- **Tabela completa** com todas as colunas da planilha

## Como funciona

O dashboard lê os dados de um **Web App** (`WEBAPP_CN.gs`) instalado no Apps Script da planilha **pessoal** "[UL] Inclusão Campaign Local". O Web App lê direto da **CORP original** (abas 2025 em diante; 2024 fica de fora por ter estrutura diferente). Se a original estiver inacessível, ele lê a própria planilha pessoal, que é uma cópia da original (mantida pelo `SYNC_ORIGINAL.gs`).

A URL do Web App fica na variável `WEBAPP_URL` do `index.html`.

## Atualizar o código do Web App (mantendo a mesma URL)

1. Cole o `WEBAPP_CN.gs` no Apps Script da planilha pessoal e salve.
2. **Implantar → Gerenciar implantações → ✏ → Versão: Nova versão → Implantar.**
3. Teste: abra a URL do Web App com `?diag=1` — mostra de qual planilha está lendo e as linhas de cada aba.

Primeira implantação: **Implantar → Nova implantação → App da Web**, executar como **Eu** e acesso **Qualquer pessoa**; cole a URL gerada em `WEBAPP_URL`.

Versão anterior do arquivo: `versoes-antigas/WEBAPP_CN_v1.gs`.

## Lógica de duplicatas

Uma entrada é considerada possível duplicata quando outra linha tem **exatamente os mesmos valores** em todos os campos, **exceto**:

- CN Code (coluna H) — preenchido automaticamente
- Campaign Name (coluna G) — identificador interno
- EXTRA (coluna D) — campo complementar

A comparação usa: Data de Inclusão, Novo Campaign Local, DE/PARA Campaign Local, DE/PARA EXTRA, Brand Name, Responsável, Agência e Obs.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/dashboard-cn/)
- [WEBAPP_CN.gs](WEBAPP_CN.gs)
- [versoes-antigas/WEBAPP_CN_v1.gs](versoes-antigas/WEBAPP_CN_v1.gs)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/dashboard-cn/)
<!-- links:end -->
