<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **ti-criticidade-servicos** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# TI Criticidade de Serviços (BIA)

Classifique serviços por criticidade a partir de impacto financeiro, usuários, RTO e RPO, para priorizar recuperação e investimento.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/ti-criticidade-servicos/

> Score de 0 a 100: ponderação normalizada (impacto 40%, usuários 25%, RTO curto 20%, RPO curto 15%). Tiers: 1 (≥ 70), 2 (≥ 45), 3 (resto). Pesos e cortes são sugestão: valide com a área de negócio.

## Funcionalidades
- Formato por linha: serviço ; RTO (h) ; RPO (h) ; usuários ; impacto financeiro por hora. Ou clique em Exemplo.
- Resultados em tabelas e KPIs, com exportação em CSV e cópia em TSV
- Aceita colagem direta do Google Sheets/Excel (colunas separadas por tab)
- Offline: nada é enviado a servidor
- Uso: back office (operação)

## Arquivos

```
ferramentas/ti-criticidade-servicos/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/ti-criticidade-servicos/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/ti-criticidade-servicos/)
<!-- links:end -->
