<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **mapeador-rm** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Mapeador RM → ADP · NC Tools

> 🔗 **[Abrir ferramenta](https://falssp.github.io/Projeto-NC/ferramentas/mapeador-rm/)**

Ferramenta HTML standalone offline para copiar valores de colunas do RM para o ADP, usando mapeamento configurável por aba. Funciona 100% no browser — nenhum arquivo sai do computador.

---

## Arquivos

```
ferramentas/mapeador-rm/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

---

## Como usar

1. **RM** — carregue o arquivo RM (.xlsx) via drag-and-drop; a ferramenta detecta automaticamente as abas ADP presentes
2. **Mapeamento** — para cada aba detectada, configure os pares de colunas: qual coluna do RM será copiada para qual coluna do ADP (ex: `A` → `BF`)
3. **ADP** — carregue o arquivo ADP (.xlsx) que receberá os valores
4. **Resultado** — processe e baixe o ADP atualizado

---

## Funcionalidades

| Funcionalidade | Detalhe |
|---|---|
| Upload RM/ADP | Drag-and-drop de arquivos .xlsx |
| Detecção automática de abas | Reconhece Google, Programmatic, Youtube, Meta e Tiktok, Pinterest, Snapchat e Twitter, Flashtalking |
| Mapeamento configurável | N pares RM col → ADP col por aba; adicione quantos pares precisar |
| Correspondência por chave | Linhas com `Alterar` no RM são casadas com o ADP pelo valor da 1ª coluna do mapeamento (busca a partir da linha 15 do ADP) |
| Configuração salva | Os pares de colunas da última execução voltam sozinhos (navegador); botão para limpar |
| Padrão do Merge | Um clique carrega o mapeamento padrão RM v6.0 → ADP v5.2 em todas as abas |
| Importar mapeamento | Lê as linhas `COPIAR` de um Excel de mapeamento (`merge-rm-adp/mapeamento_RM_ADP_v3.xlsx`) |
| Aviso de versão | Avisa se coluna mapeada não existe, se falta aba no ADP ou se A1 do RM não é STATUS |
| Antes → depois | A tabela de resultado mostra cada campo alterado; linhas já iguais ao RM não são gravadas |
| Destaque | Células alteradas ficam em azul no ADP (opção no passo 3) |
| Aviso de fórmula | Se a célula de destino tinha fórmula, o resultado avisa (`⚠ fórmula`) antes do download |
| Patch direto no XML | Preserva estilos, bordas, fórmulas, dropdowns e formatação condicional do ADP — só as células mapeadas mudam |
| 100% offline | Nenhum dado sai do browser; sem dependências de rede além dos CDNs de carregamento |

---

## Mapeamento de nomes de abas

O RM usa nomes de aba diferentes do ADP em dois casos:

| Nome no RM | Nome no ADP |
|---|---|
| YouTube | Youtube |
| Pinterest, Snapchat e X | Pinterest, Snapchat e Twitter |

A ferramenta converte automaticamente.

---

## Cuidados

- O arquivo baixado é recalculado ao abrir no Excel (pode pedir para salvar ao fechar).
- A busca da chave no ADP começa na linha 15 (cabeçalho do modelo UNCC na linha 14).
- Os arquivos originais nunca são alterados — sai um arquivo novo `…_MAPEADO.xlsx`.

---

## Stack

- **SheetJS** `xlsx.full.min.js` v0.18.5 — leitura de `.xlsx` (via CDN cdnjs)
- **JSZip** v3.10.1 — edição direta do XML do `.xlsx`, preservando formatação (via CDN cdnjs)
- HTML + CSS + JS vanilla (sem frameworks)

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/mapeador-rm/)
<!-- links:end -->
