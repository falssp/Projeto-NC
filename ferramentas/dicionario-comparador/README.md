<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **dicionario-comparador** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Dicionário Comparador

Lê todas as abas do Dicionário e separa o que é igual do que é diferente. Roda no navegador; nenhum dado é enviado nem fica guardado no repositório.

## Acesso

🔗 **[Abrir ferramenta](https://falssp.github.io/Projeto-NC/ferramentas/dicionario-comparador/)**

## Como usar

1. No Google Sheets do Dicionário: **Arquivo → Fazer download → Microsoft Excel (.xlsx)**. O Glossário e a Documentação são opcionais, no mesmo formato.
2. Arraste os arquivos para a página.
3. Navegue pelas visões e use **Baixar Excel completo** ou **Baixar esta visão (CSV)**.

## Ler pelo link (Web App do Apps Script)

No site, os campos de link só aparecem no navegador que já guardou o endereço do Web App. Para guardar, abra uma vez a página com `#webapp=<endereço terminado em /exec>` no fim do link e confirme. O endereço não aparece na tela.

A página aberta direto não acessa planilha privada. No Web App, a leitura usa o acesso de quem publicou, e nada é escrito nas planilhas.

1. Em [script.google.com](https://script.google.com), **Novo projeto**.
2. Cole o conteúdo de `gas/Code.gs` no arquivo `Código.gs`.
3. **+ → HTML**, nome `Index`, e cole o conteúdo de `gas/Index.html`.
4. **Implantar → Nova implantação → App da Web**. Executar como: **Eu**. Quem pode acessar: **Somente eu**.
5. Autorize, abra o link gerado, cole o link do Dicionário, clique em **Ver abas**, marque e **Comparar**.

Para atualizar: cole os arquivos novos e use **Implantar → Gerenciar implantações → Editar → Nova versão**.

## Nosso Dicionário

O botão **★ Gerar nosso Dicionário** cria um arquivo novo, sem tocar no original:

- **Comum:** campos iguais em todas as abas onde existem.
- **Uma aba por plataforma:** só o que é daquela aba, nome + sigla.
- **Estruturas** e **Grafias**.
- O nome leva data e hora, então as versões anteriores ficam guardadas.

## Visões

| Visão | O que traz |
|-------|-----------|
| Resumo | Campo × situação, cor no Dicionário e em quais abas está (no Excel, matriz campo × aba) |
| Iguais | Campos com a mesma lista em todas as abas onde existem |
| Diferentes | Uma versão (V1, V2…) por lista distinta, com as abas de cada uma |
| Só em uma aba | Campos que existem em uma única aba |
| Conferir | Nome sem sigla, mesmo nome com siglas diferentes, mesma sigla em nomes diferentes |
| Estruturas | Campaign, Ad Group e Ad Name de cada aba |
| Glossário / Relações | Vêm dos arquivos opcionais |

## Regras

- **Nome + sigla** andam juntos, lidos linha a linha (inclui `Campaign-Name + Campaign-ID`).
- **Igual** compara o conjunto de linhas: ordem, maiúscula, acento e hífen no lugar de espaço não contam. Nenhuma grafia se perde: a visão **Grafias** lista todas, com as abas de cada uma.
- **O que muda** descreve, por campo diferente, o que cada versão tem a mais ou a menos.
- Um campo amarelo pode aparecer em Diferentes: a cor é do cabeçalho, a comparação é dos valores.
- Coluna com cabeçalho **riscado** no Dicionário fica fora de Iguais e Diferentes; aparece só no Resumo.
- A **cor** é a do cabeçalho no Dicionário; a situação é calculada pelos valores.

## Arquivos

| Arquivo | Descrição |
|---------|-----------|
| `index.html` · `app.js` | Página e interface |
| `core.js` | Comparação e geração do Excel |
| `xlsx-reader.js` | Leitura do .xlsx (valores, cor e risco do cabeçalho) |
| `gas/Code.gs` · `gas/Index.html` | Web App que lê pelo link |
| `build.py` | Gera `gas/Index.html` a partir dos fontes |
| `exceljs.min.js` | [ExcelJS](https://github.com/exceljs/exceljs) 4.4.0 (MIT, ver `exceljs.LICENSE`) |

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/dicionario-comparador/)
<!-- links:end -->

Versões anteriores: [versoes/](versoes/README.md)

## Desde a última vez

A aba **Desde a última vez** compara a leitura de agora com um **nosso Dicionário** gerado antes: o que entrou, saiu ou mudou de sigla, por aba. A comparação usa a aba **Base** desse arquivo (arquivos gerados antes dela não servem). Maiúscula, acento e hífen no lugar de espaço não contam.

## Formatos que o app lê

| Entrada | Observação |
|---|---|
| Link do Google Sheets | pelo Web App; traz cores e riscados |
| Excel `.xlsx` / `.xlsm` | traz cores e riscados |
| CSV, TSV, texto ou colado | um arquivo por aba; sem cores |
| ODS, HTML, Word `.docx` | sem cores; só as tabelas do documento |
| PDF | leitura aproximada: a tabela precisa caber na largura da página; confira o resultado; PDF escaneado não funciona |

Não lê: `.xls`/`.doc` antigos (salve como `.xlsx`/`.docx`), imagens e link de arquivo do Drive (baixe e solte na área).
