<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **adops-ivt-credito** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# AdOps IVT e Crédito Devido

Calcule as taxas de tráfego inválido (GIVT e SIVT) por campanha e o crédito a pedir pelas impressões inválidas.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/adops-ivt-credito/

> IVT total = (GIVT + SIVT) ÷ impressões. Crédito = inválidas ÷ 1000 × CPM. Alvo de IVT é seu (padrão 2%): políticas de crédito e o que conta como inválido variam por contrato e fornecedor de verificação.

## Funcionalidades
- Formato por linha: campanha ; impressões ; GIVT ; SIVT ; CPM. Ou clique em Exemplo.
- Resultados em tabelas e KPIs, com exportação em CSV e cópia em TSV
- Aceita colagem direta do Google Sheets/Excel (colunas separadas por tab)
- Offline: nada é enviado a servidor
- Uso: back office (operação)

## Arquivos

```
ferramentas/adops-ivt-credito/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/adops-ivt-credito/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/adops-ivt-credito/)
<!-- links:end -->
