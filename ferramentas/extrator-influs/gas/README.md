<!-- nav:start -->
[Projeto-NC](../../../README.md) / [ferramentas](../../README.md) / [extrator-influs](../README.md) / **gas** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Extrator de Influs — API do Dicionário

Apps Script mínimo, **só leitura**, que alimenta a lista "Links já cadastrados" do Extrator. Substitui a dependência do F4.

## Como publicar (uma vez por ambiente)

1. Abra a planilha do Dicionário de Influs (corp ou pessoal) → Extensões → Apps Script.
2. Cole o conteúdo de `Api_Dicionario_Influs.gs` e salve.
3. Implantar → Nova implantação → **App da Web** → Executar como: **Eu** · Quem pode acessar: **Qualquer pessoa**.
4. Copie a URL terminada em `/exec` e coloque em `DIC_API` do ambiente correspondente em `../index.html` (`NC_CFG`).
5. Teste abrindo `URL?action=list` no navegador: deve aparecer `{"ok":true,"total":...,"links":[...]}`.

## O que faz

- Lê todas as abas de ano (`2024`, `2025`, `2026`...), a partir da linha 3 (o cadastro novo entra ali). Em 2026+: colunas D (rede), F (handle) e H (link). Em 2024/2025 (outro layout, sem Handle nem Link): o handle sai do Perfil (E), sem pontuação, igual ao original.
- `GET ?action=list` devolve os links cadastrados; `POST checkDicDuplicatas` confere itens por link ou por handle+rede.
- Não grava nada e não usa token: quem tiver a URL consegue ler a lista de links (que são perfis públicos).

<!-- links:start -->
---
## Navegação

### Arquivos

- [Api_Dicionario_Influs.gs](Api_Dicionario_Influs.gs)
<!-- links:end -->
