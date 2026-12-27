<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **p2c-anomalias** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# P2C Detector de Anomalias

Encontre dias fora do padrão em uma série (z-score e z robusto por mediana/MAD) e veja a variação contra a média móvel.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/p2c-anomalias/

> O z robusto (mediana e MAD) resiste a picos extremos que distorcem a média. Marque como anomalia quando |z| ≥ limite (padrão 3 e 3,5). Revise cada caso: pode ser campanha, feriado ou falha de medição.

## Funcionalidades
- Formato por linha: data ; valor (ex.: 01/01/2027 ; 1200) ou apenas o valor. Ou clique em Exemplo.
- Resultados em tabelas e KPIs, com exportação em CSV e cópia em TSV
- Aceita colagem direta do Google Sheets/Excel (colunas separadas por tab)
- Offline: nada é enviado a servidor
- Uso: back office (operação)

## Arquivos

```
ferramentas/p2c-anomalias/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/p2c-anomalias/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/p2c-anomalias/)
<!-- links:end -->
