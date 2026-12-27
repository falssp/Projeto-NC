<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **p2c-coorte** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# P2C Coortes de Retenção

Tabela de retenção por coorte (mês 0, 1, 2...) com mapa de calor e curva média ponderada.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/p2c-coorte/

> Cada valor é o nº de usuários ainda ativos no período; o mês 0 é o tamanho da coorte (100%). A curva média pesa pelo tamanho de cada coorte que já chegou àquele período.

## Funcionalidades
- Formato por linha: coorte ; tamanho ; ativos mês 1 ; ativos mês 2 ; ... (ex.: Jan ; 1000 ; 420 ; 310 ; 260). Ou clique em Exemplo.
- Resultados em tabelas e KPIs, com exportação em CSV e cópia em TSV
- Aceita colagem direta do Google Sheets/Excel (colunas separadas por tab)
- Offline: nada é enviado a servidor
- Uso: back office (operação)

## Arquivos

```
ferramentas/p2c-coorte/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/p2c-coorte/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/p2c-coorte/)
<!-- links:end -->
