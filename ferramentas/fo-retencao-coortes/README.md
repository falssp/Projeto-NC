<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **fo-retencao-coortes** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# FO Retenção por Coorte

A partir do tamanho de cada coorte e de quantos voltaram em cada marco, calcule as taxas de retenção e compare coortes.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/fo-retencao-coortes/

> Retenção = voltaram ÷ tamanho da coorte. Coortes recentes podem ainda não ter chegado ao D30: deixe vazio em vez de 0. A linha "Média ponderada" usa o tamanho de cada coorte.

## Funcionalidades
- Formato por linha: coorte ; tamanho ; voltaram D1 ; voltaram D7 ; voltaram D30 (marcos vazios são ignorados). Ou clique em Exemplo.
- Resultados em tabelas e KPIs, com exportação em CSV e cópia em TSV
- Aceita colagem direta do Google Sheets/Excel (colunas separadas por tab)
- Offline: nada é enviado a servidor
- Uso: back office (operação)

## Arquivos

```
ferramentas/fo-retencao-coortes/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/fo-retencao-coortes/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/fo-retencao-coortes/)
<!-- links:end -->
