<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **adops-fila-tarefas** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# AdOps Fila de Tarefas e Prazos

Ordene as tarefas da operação por prazo e prioridade e veja a data prevista de cada uma, dado o tempo disponível por dia.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/adops-fila-tarefas/

> Ordem: prazo mais próximo primeiro; em empate, maior prioridade. A data prevista usa só dias úteis (seg a sex), sem feriados. Ajuste as horas úteis por dia e a data de início (vazio = hoje no relógio do seu computador).

## Funcionalidades
- Formato por linha: tarefa ; prazo ; horas ; prioridade (prioridade 1 = alta, 3 = baixa; vazio = 2). Ex.: subir bulk dv360 ; 12/02/2027 ; 3 ; 1. Ou clique em Exemplo.
- Resultados em tabelas e KPIs, com exportação em CSV e cópia em TSV
- Aceita colagem direta do Google Sheets/Excel (colunas separadas por tab)
- Offline: nada é enviado a servidor
- Uso: back office (operação)

## Arquivos

```
ferramentas/adops-fila-tarefas/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/adops-fila-tarefas/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/adops-fila-tarefas/)
<!-- links:end -->
