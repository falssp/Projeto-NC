<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **merge-rm-adp** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Merge RM→ADP · NC Tools

> 🔗 **[Abrir ferramenta](https://falssp.github.io/Projeto-NC/ferramentas/merge-rm-adp/)**

Ferramenta HTML standalone que passa as linhas do **RM** (relatório de mídia, fonte) para o **ADP** (UNCC Digital Platform String Tool, destino) — novas linhas, alterações e cancelamentos — com uma etapa de **revisão antes de exportar**. O ADP sai com **formato, fórmulas, validações (dropdowns) e formatação condicional intactos**.

Funciona 100% no navegador — nenhum dado sai do computador. Requer arquivos `.xlsx` locais.

---

## Arquivos

```
ferramentas/merge-rm-adp/
├── index.html                    ← Ferramenta completa (HTML + CSS + JS em arquivo único)
├── mapeamento_RM_ADP_v3.xlsx     ← Referência dos mapeamentos coluna a coluna (RM v6.0 → ADP v5.2), conferida com os arquivos reais
├── mapeamento_RM_ADP_v2.xlsx     ← Versão anterior (mantida; letras do RM/ADP desatualizadas — use a v3)
└── README.md
```

---

## Como usar

1. **Carregar arquivos** — arraste ou clique para carregar o RM (`RM*.xlsx`) e o ADP (`UNCC*.xlsx`). Se estiverem nos slots trocados, a ferramenta oferece trocar.
2. **Selecionar abas e intervalo de linhas** — clique nas abas (ou em "Todas") e, se quiser, informe de qual a qual linha do RM processar.
3. **▶ Analisar** — nada é gravado ainda. A ferramenta lê o status da coluna A do RM:
   - `Solicitado para StormX` → **nova linha** no ADP
   - `Alterar` → atualiza a linha do ADP que tem a mesma chave (Ad Name)
   - `Cancelar` → marca a linha do ADP como `Cancelar`
4. **Revisar** — aprove ou rejeite cada mudança (✓/✕), filtre por tipo, aprove/rejeite em bloco. Linhas `Alterar`/`Cancelar` sem chave no ADP aparecem num aviso.
5. **✓ Confirmar e exportar** — baixa dois arquivos: `…_MERGED.xlsx` (ADP) e `…_ATUALIZADO.xlsx` (RM com o status trocado para *Concluído Stormx / Alterado / Cancelado*).

Na tela final ainda dá para **baixar só algumas plataformas** (export parcial) e, na aba **🕓 Histórico**, ver as execuções da sessão e exportar o log em CSV.

---

## Onde as linhas novas entram no ADP

O ADP já vem com linhas **pré-formatadas** abaixo dos dados (fórmulas de nome, dropdowns, cores). As linhas novas são gravadas **nessas linhas livres**, em ordem, preenchendo só as colunas mapeadas — assim tudo o que já existe na linha continua funcionando. Só quando as livres acabam a ferramenta cria linhas novas, **clonando a última linha de dados** (fórmulas ajustadas para a nova linha, dropdowns e formatação condicional estendidos).

Uma linha é "livre" quando as colunas de entrada (campos **COPIAR** que ficam vazios na linha-modelo) estão vazias.

---

## Cores no ADP

| Cor | Significado |
|---|---|
| Verde | Campo copiado em linha nova |
| Azul | Campo atualizado (`Alterar`) |
| Vermelho claro | Linha marcada `Cancelar` |
| Amarelo | Coluna **REVISAR** (nomes gerados, URL parametrizada…) |

### Colunas REVISAR

São colunas que o ADP calcula por fórmula (Campaign Name, Ad Set/Placement Name, Ad Name…). Por padrão a caixa **"Manter fórmulas do ADP nas colunas REVISAR"** fica marcada: a fórmula **não é apagada**, a célula só fica amarela, e o valor que veio do RM sai num **relatório CSV** (botão na tela final) para você conferir lado a lado. Desmarcando a caixa, o valor do RM substitui a fórmula (comportamento antigo).

Campos **COPIAR** (ex.: Buy Type, Parameterized URL) sempre gravam o valor do RM.

---

## Abas e chaves

| Aba (ADP) | Aba no RM | Chave RM | Chave ADP (Ad Name) | Special Instructions ADP |
|---|---|---|---|---|
| Google | Google | AZ | BF | BG |
| Programmatic | Programmatic | BD | BI | BJ |
| Youtube | YouTube | AW | BG | BH |
| Meta e Tiktok | Meta e Tiktok | AX | BH | BI |
| Pinterest, Snapchat e Twitter | Pinterest, Snapchat e X | BC | BD | BE |
| Flashtalking | Flashtalking | AX | AY | BB |

O cabeçalho do ADP fica na linha 14 e os dados começam na linha 15. O RM tem cabeçalho na linha 1. Os mapeamentos campo a campo estão em `mapeamento_RM_ADP_v3.xlsx`.

> Sempre que o RM ou o ADP mudarem de versão, confira/atualize `MRG_COLS` e `MRG_MAPS` no `index.html` e o `mapeamento_RM_ADP_v3.xlsx`. A ferramenta avisa se as abas tiverem menos colunas que o esperado.

---

## Cuidados

- O arquivo gerado tem as fórmulas das linhas novas **recalculadas ao abrir** no Excel (pode pedir para salvar ao fechar).
- Se um campo **COPIAR** cair numa célula com fórmula compartilhada, a ferramenta converte as demais células do grupo em fórmulas comuns antes de sobrescrever.
- Aba do RM com nome diferente do ADP é reconhecida pelos apelidos `YouTube` e `Pinterest, Snapchat e X`.
- Os arquivos originais nunca são alterados — sempre sai um arquivo novo.

---

## Stack

- **SheetJS** `xlsx.full.min.js` v0.18.5 — leitura dos valores
- **JSZip** v3.10.1 — edição direta do XML do `.xlsx` (estilos, fórmulas, validações e formatação condicional preservados)
- HTML + CSS + JS vanilla (sem frameworks)

---

## Também disponível no F4

Esta ferramenta existe de forma integrada no **F4 Acessórios** (módulo "Merge RM→ADP").

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/merge-rm-adp/)
- [mapeamento_RM_ADP_v3.xlsx](mapeamento_RM_ADP_v3.xlsx)
- [mapeamento_RM_ADP_v2.xlsx](mapeamento_RM_ADP_v2.xlsx)
<!-- links:end -->
