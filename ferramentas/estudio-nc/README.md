<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **estudio-nc** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Estúdio NC

Monte o dicionário da nomenclatura (posições e valores), gere nomes em lote e valide nomes existentes. Importa e exporta JSON.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/estudio-nc/

## Funcionalidades
- Dicionário por posição: nome, obrigatória (✱), lista de valores permitidos (ou livre), reordenar
- Regras globais: separador, minúsculas, sem acento/espaço
- Gerar: todas as combinações das posições (limite de 50.000), copiar ou CSV
- Validar em lote: aponta posição faltando, valor fora do dicionário, maiúscula, acento/espaço e posições a mais
- Exportar/importar o dicionário em JSON; salvo no navegador
- Uso: back office (operação)

## Arquivos

```
ferramentas/estudio-nc/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.
