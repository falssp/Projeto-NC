<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **remapeador-colunas** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Remapeador de Colunas CSV

Leia uma exportação (BMS, BCS, bulk de qualquer plataforma) e devolva um CSV nas colunas exatas do modelo de destino.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/remapeador-colunas/

> Nenhum modelo oficial é embutido: o destino é sempre o cabeçalho que você colar. Confira a saída antes de subir em qualquer plataforma.

## Funcionalidades
- Carrega CSV/TSV (arquivo ou colagem), detecta o separador e trata aspas e acentos (UTF-8 ou Windows-1252)
- Mapeia por nome automaticamente (ignora acento, caixa e pontuação), com apelidos opcionais "origem = destino"
- Ajuste manual por coluna: coluna de origem, valor fixo e transformação (datas, decimal vírgula/ponto, maiúsculas, sem acento, snake)
- Avisa colunas do destino sem origem e colunas da origem não usadas
- Exporta CSV (; , ou tab), com ou sem BOM, e copia TSV
- Salva o mapeamento por perfil no navegador para reaproveitar
- Offline: nada é enviado a servidor
- Uso: back office (operação)

## Arquivos

```
ferramentas/remapeador-colunas/
├── index.html   ← Ferramenta completa (HTML + CSS + JS em arquivo único)
└── README.md
```

## Stack

Vanilla JS + CSS — offline, sem dependências externas.

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/remapeador-colunas/)

🔗 [Abrir no navegador](https://falssp.github.io/Projeto-NC/ferramentas/remapeador-colunas/)
<!-- links:end -->
