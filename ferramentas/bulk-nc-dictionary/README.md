<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **bulk-nc-dictionary** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Bulk Dicionário de Valores NC

Monte o dicionário de valores permitidos por campo da nomenclatura (NC), valide o padrão dos códigos e exporte em CSV.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/bulk-nc-dictionary/

> Cada linha é um valor permitido de um campo da NC (ex.: canal = display), com código curto, descrição e status. Valida o padrão do código (minúsculas e números, sem espaço/acento) e a lista de status.

## Funcionalidades
- Abas: Valores
- Colar direto do Google Sheets/Excel (TSV), importar CSV/TSV e preencher para baixo
- Validação ao vivo: obrigatórios, listas, datas, tamanhos, URLs, duplicados e referências entre abas
- Checagem de nomenclatura (sem espaço/acento, minúsculas, mínimo de segmentos "_")
- Exporta CSV por aba (UTF-8) ou copia TSV para colar na planilha; datas em AAAA-MM-DD, DD/MM/AAAA ou MM/DD/AAAA
- Rascunho salvo no navegador; offline, sem envio de dados
- Uso: back office (operação)

## Arquivos

```
ferramentas/bulk-nc-dictionary/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/bulk-nc-dictionary/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/bulk-nc-dictionary/)
<!-- links:end -->
