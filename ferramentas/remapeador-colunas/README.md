<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **remapeador-colunas** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Remapeador de Colunas CSV

Leia uma exportação (BMS, BCS, bulk de qualquer plataforma) e devolva um CSV nas colunas exatas do modelo de destino.

**URL:** https://falssp.github.io/Projeto-NC/ferramentas/remapeador-colunas/

> Nenhum modelo oficial é embutido: o destino é sempre o cabeçalho que você colar. Confira a saída antes de subir em qualquer plataforma.

## Funcionalidades
- Carrega CSV/TSV (arquivo ou colagem), detecta o separador e trata aspas e acentos (UTF-8 ou Windows-1252)
- **Destino opcional:** com o cabeçalho do modelo, mapeia por nome (ignora acento/caixa, usa sinônimos de AdOps como Impressions = Impressões); sem ele, espelha a origem
- Faz tudo sozinho e deixa você mexer: renomear, reordenar, remover e adicionar colunas, escolher a coluna de origem, fixar valores e transformar (datas, decimal vírgula/ponto, maiúsculas, sem acento)
- "Padronizar" detecta colunas de data e número e converte tudo de uma vez
- Resultado editável célula a célula antes de exportar
- **Biblioteca de modelos:** 114 modelos embutidos da família `bulk-*` (versões simplificadas, confira com o oficial) e "Meus modelos" salvos no navegador, com exportar/importar em JSON para compartilhar com a equipe
- Avisos: linhas com número de colunas diferente (colunas extras viram coluna_N, nada é descartado), colunas sem origem e colunas não usadas
- Exporta CSV (; , ou tab), com ou sem BOM, e copia TSV; salva perfis de mapeamento no navegador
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
