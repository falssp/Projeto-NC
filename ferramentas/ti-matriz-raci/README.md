<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **ti-matriz-raci** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# TI Validador de Matriz RACI

Valide uma matriz RACI: exatamente um Accountable por atividade, ao menos um Responsible, e a carga de cada pessoa.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/ti-matriz-raci/

> Regras: 1 e apenas 1 A por atividade, pelo menos 1 R, e A e R podem ser a mesma pessoa. Sinaliza papéis inválidos e pessoas sobrecarregadas (muitos R).

## Funcionalidades
- Formato por linha: atividade ; pessoa:papel, pessoa:papel, ... com papéis R, A, C ou I (ex.: Ana:R, Bruno:A). Ou clique em Exemplo.
- Resultados em tabelas e KPIs, com exportação em CSV e cópia em TSV
- Aceita colagem direta do Google Sheets/Excel (colunas separadas por tab)
- Offline: nada é enviado a servidor
- Uso: back office (operação)

## Arquivos

```
ferramentas/ti-matriz-raci/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/ti-matriz-raci/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/ti-matriz-raci/)
<!-- links:end -->
