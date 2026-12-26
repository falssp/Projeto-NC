<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **ul-taxonomias** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Dicionário de Taxonomias UL

Dicionário interativo de taxonomias Galileo e Freetext — Unilever BR.  
Atualização automática a partir da planilha oficial (checa todo dia; só publica quando muda).

---

## Acesso

🔗 **[https://falssp.github.io/Projeto-NC/ferramentas/ul-taxonomias/taxonomias-ul.html](https://falssp.github.io/Projeto-NC/ferramentas/ul-taxonomias/taxonomias-ul.html)**

---

## O que é

Consulta todos os parâmetros de naming (Galileo e Freetext) com siglas, descrições e plataformas.

**566 opções · 22 campos · Dark mode · Responsivo**

---

## Como usar

1. Acesse o link acima
2. Digite qualquer termo na barra de busca (campo, sigla, descrição ou plataforma)
3. Use a sidebar para filtrar por parâmetro (Galileo / Freetext) ou por plataforma
4. Clique em um card para expandir e ver todos os valores do campo
5. Use **Expandir todos** para ver tudo de uma vez

---

## Funcionalidades

- Busca em tempo real (campo, opção, sigla, descrição)
- Filtro por parâmetro na sidebar (Galileo / Freetext)
- Filtro por plataforma (14 opções)
- Expandir / recolher todos os cards
- FAQ com instruções e atalhos de teclado

---

## Arquivos

| Arquivo | Descrição |
|---|---|
| `taxonomias-ul.html` | Dicionário interativo standalone |
| `atualizar-taxonomias.gs` | Script GAS corp — lê planilha UL e commita o HTML |
| `atualizar-taxonomias-pessoal.gs` | Script GAS pessoal — mesmo funcionamento |

---

## Fontes de dados

| Item | ID |
|---|---|
| Planilha original UL | `1qIJIAz8UnYxHsRk1I5eRl1S9oPbewJhi7l7PjDnvgs0` |
| Planilha corp StormX | `1tYSRIxPXjsJNiLZ0f1bwbh_1MP74yXFc7kGrZOYL38w` |
| Planilha pessoal | `1hlLAFEkiU8bR67vCg337f9kcRGxhDeKg6XKwocE8J2Y` |

---

## Automação

| Script | Trigger | Função |
|---|---|---|
| `atualizar-taxonomias.gs` (corp) | Todo dia às 08h (só publica se mudou) | `atualizarTaxonomias` |
| `atualizar-taxonomias-pessoal.gs` (pessoal) | Todo dia às 08h (só publica se mudou) | `atualizarTaxonomias` |

### Forçar atualização manual
Planilha → Extensões → Apps Script → `atualizarTaxonomias` → Executar

<!-- links:start -->
---
## Navegação

### Arquivos

- [atualizar-taxonomias-pessoal.gs](atualizar-taxonomias-pessoal.gs)
- [atualizar-taxonomias.gs](atualizar-taxonomias.gs)
- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/ul-taxonomias/)
- [taxonomias-ul.html](https://falssp.github.io/Projeto-NC/ferramentas/ul-taxonomias/taxonomias-ul.html)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/ul-taxonomias/)
<!-- links:end -->

---

## Planilha pessoal

O script `atualizar-taxonomias-pessoal.gs` copia a aba `Galileo e Freetext` da planilha oficial para a pessoal a cada execução (só quando mudou). Isso substitui o `IMPORTRANGE` que ficava na A1. Token do GitHub em Propriedades do script (`GITHUB_TOKEN`). `atualizarTaxonomiasForcado()` publica na hora. Cada execução registra uma linha no HUB (aba **Glossário 2026** + Geral): `✅ OK — SINCRONIZADA` quando publicou, `✅ SEM ALTERAÇÃO` quando nada mudou, `❌ ERRO — …` em falha; sem isso o painel Saúde mostra o plano como PARADO.

O HTML é publicado só no `Projeto-NC` (`ferramentas/ul-taxonomias/taxonomias-ul.html`); o repo `nc-tool` não é mais usado. O token precisa de Contents: Read and write nesse repo.
