<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **ti-matriz-rbac** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# TI Matriz RBAC e Segregação de Funções

Monte a matriz perfil × permissão e detecte conflitos de segregação de funções (SoD) em cada perfil.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/ti-matriz-rbac/

> Informe os pares conflitantes no campo abaixo, no formato <code>criar_pagamento|aprovar_pagamento ; editar_taxonomia|aprovar_taxonomia</code>. Um perfil que reúna os dois lados do par é sinalizado.

## Funcionalidades
- Formato por linha: perfil ; permissão1, permissão2, ... (separe permissões por vírgula). Ou clique em Exemplo.
- Resultados em tabelas e KPIs, com exportação em CSV e cópia em TSV
- Aceita colagem direta do Google Sheets/Excel (colunas separadas por tab)
- Offline: nada é enviado a servidor
- Uso: back office (operação)

## Arquivos

```
ferramentas/ti-matriz-rbac/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/ti-matriz-rbac/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/ti-matriz-rbac/)
<!-- links:end -->
