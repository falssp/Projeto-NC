<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **adops-dicionario-check** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# AdOps Nomes contra Dicionário

Valide nomes segmentados contra um dicionário de valores permitidos por posição (ex.: canal na posição 3, formato na 4).

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/adops-dicionario-check/

> Posições sem regra no dicionário não são validadas. A comparação diferencia caixa: valor com caixa errada é apontado como tal. Defina o separador dos nomes no campo.

## Funcionalidades
- Cole o dicionário (posição ; valor1, valor2, ...), uma linha --- e os nomes, um por linha. Ou clique em Exemplo.
- Resultados em tabelas e KPIs, com exportação em CSV e cópia em TSV
- Aceita colagem direta do Google Sheets/Excel (colunas separadas por tab)
- Offline: nada é enviado a servidor
- Uso: back office (operação)

## Arquivos

```
ferramentas/adops-dicionario-check/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/adops-dicionario-check/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/adops-dicionario-check/)
<!-- links:end -->
