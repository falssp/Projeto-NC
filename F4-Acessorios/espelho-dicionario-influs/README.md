<!-- nav:start -->
[Projeto-NC](../../README.md) / [F4-Acessorios](../README.md) / **espelho-dicionario-influs** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Espelho do Dicionário de Influs (corp → pessoal)

Script do Apps Script para a planilha **pessoal** (backup). Copia a planilha **corp** (oficial) inteira para a pessoal e mantém as duas iguais.

| | Planilha |
|---|---|
| Corp (oficial, origem) | `1fWfXCc030JTV6_eEg6dPi1SZf8ecBr7d3WEnOnmSBGg` |
| Pessoal (backup, destino) | `1fbM3XJfe212P8i-iFaUkbb0tom4FN6kp02ReT8tUoZA` |

## O que copia

- Todas as abas, na mesma ordem: valores, fórmulas (as `ARRAYFORMULA` das colunas B–F), formatação, validações, larguras e linhas congeladas.
- A planilha pessoal também copia as propriedades da corp: fonte e cores do tema, idioma e fuso horário. A corp usa Calibri 11 e fuso `America/Los_Angeles`; uma planilha nova nasce em Arial 10, por isso o script iguala fonte e tamanho célula a célula.
- Abas ocultas no corp (hoje `Não encontrados` e `Nomes encontrados no banco - 07.05`) ficam ocultas no pessoal; se uma aba for ocultada ou reexibida no corp, o pessoal acompanha na próxima execução.
- Abas que não são as oficiais (temporárias da cópia e o log) nascem e ficam sempre ocultas.
- Aba nova no corp aparece no pessoal; aba removida ou renomeada no corp sai do pessoal.
- Abas locais (`_Log_Espelho`, sempre oculta; veja pelo menu **Abrir log**) nunca são apagadas.

## Como mantém igual

- Gatilho a cada 5 minutos compara um hash (valores + fórmulas) de cada aba e recopia só as que mudaram.
- Uma vez por dia recopia tudo, para pegar mudanças só de formatação.
- O que for alterado na planilha pessoal é sobrescrito na próxima cópia.
- O mínimo possível no Apps Script é 1 minuto; 5 minutos evita gastar cota.

## Como instalar (conta que tem leitura no corp)

1. Abra a planilha **pessoal** → Extensões → Apps Script.
2. Cole o conteúdo de `Espelho_Dicionario_Influs.gs` e salve.
3. Recarregue a planilha. No menu **🔄 Espelho Influs**, escolha **Instalar gatilho automático** e autorize.
4. Escolha **Sincronizar agora** para a primeira cópia (a aba `Página1` vazia sai sozinha).

## Limites

- Imagens soltas sobre as células não são copiadas.
- Fórmulas que referenciam outras planilhas (`IMPORTRANGE`) precisariam ser autorizadas de novo no pessoal; as fórmulas atuais usam só a própria aba.
- Este script não faz parte do `clasp push`; ele é colado à mão na planilha pessoal.

<!-- links:start -->
---
## Navegação

### Arquivos

- [Espelho_Dicionario_Influs.gs](Espelho_Dicionario_Influs.gs)
<!-- links:end -->

## Reserva de cadastro (opcional)

`Reserva_Dicionario_Influs.gs` + `DialogInfluencer.html` são o código do original (v15) sem `onOpen`, `onEdit`, auditoria de abas e proteção de anos. Servem só se o Dicionário original cair e for preciso cadastrar influenciador pelo backup.

- Cole os dois na planilha pessoal (o HTML com o nome `DialogInfluencer`) junto com o `Espelho_Dicionario_Influs.gs` atualizado (traz os itens de menu).
- Menu 🛟 Reserva → **1. Ativar cadastro**: pausa o espelho e libera **Incluir Influenciador** e **Cadastrar rede nova**.
- **2. Desativar** religa o espelho; o original sobrescreve a planilha, então passe antes o que cadastrou para o original.
- Desligada (padrão), a janela e a inserção recusam qualquer ação.
