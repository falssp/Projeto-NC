<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **adp-builder** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# ADP Builder

Fonte única das listas do ADP — recebe as colunas (de todas as abas) vindas do Grasp ou do [Taxonomy Builder](../taxonomy-builder/README.md), deduplica os valores, calcula o escopo (🟡 todas · 🟠 algumas · 🔴 única) e gera o JSON que o ADP carrega. Roda local no navegador; o Grasp é só leitura.

## Acesso

🔗 **[Abrir ferramenta](https://falssp.github.io/Projeto-NC/ferramentas/adp-builder/)**

## Categoria

Ferramenta · AdOps

## Como usar

1. **Entrada** — importe o JSON/CSV do Taxonomy Builder (cliente = aba) ou cole do Grasp. Várias abas num colar só: separe os blocos com `## NomeDaAba`; ou use a tabela longa `aba | coluna | valor`.
2. **Auditoria** — confira colunas, escopo, grupo e quantidade de valores.
3. **Gerar pro ADP** — copie o JSON e cole na aba `_Entrada` do ADP (A1); depois rode **ADP → Carregar do Builder**.

## Arquivos

| Arquivo | Descrição |
|---------|---------- |
| `index.html` | Página web / ferramenta interativa |

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/adp-builder/)
<!-- links:end -->
