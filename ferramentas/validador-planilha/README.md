<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **validador-planilha** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Validador de Planilha NC

Cole a coluna de nomes do Sheets e o dicionário do Estúdio NC: devolve OK/ERRO e o detalhe para colar de volta.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/validador-planilha/

## Funcionalidades
- Colar nomes direto da planilha (um por linha, mesma ordem)
- Dicionário JSON do Estúdio NC (colar ou importar)
- Aponta posição faltando, valor fora do dicionário, maiúscula, acento/espaço e posições a mais
- Copia a coluna Status (ou Status + detalhe) para colar ao lado dos nomes
- Uso: back office (operação)

## Arquivos

```
ferramentas/validador-planilha/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.
