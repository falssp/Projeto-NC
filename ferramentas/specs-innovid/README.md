<!-- nav:start -->
[Projeto-NC](../../README.md) / [ferramentas](../README.md) / **specs-innovid** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Specs Innovid

Base de formatos e tags por veículo, alimentada por planilhas cadastradas por link. As planilhas são **somente lidas**.

## Acesso

🔗 **[Abrir ferramenta](https://falssp.github.io/Projeto-NC/ferramentas/specs-innovid/)**

## O que faz

- Cadastro das planilhas-fonte, uma por parceiro (ou uma por aba, usando o link com `gid`), com troca de link
- Mostra quantas abas está lendo e avisa quando há aba com specs de fora
- Verificação de mudanças: novos, alterados e sumidos, com aplicação escolhida por você
- Linha sumida da fonte só sai da base se você marcar; campo vazio não apaga dado; dá para desfazer a última aplicação
- Filtro por vários veículos, TAG e VAST; ordem dos veículos arrastando e ordenação por coluna
- Cópia, XLSX, PDF e e-mail do que está marcado, filtrado ou de tudo, na ordem da tela
- Visões salvas, escolha de colunas, destaque das novidades e botão para copiar a tabela
- Visões salvas valem em qualquer computador; backup e restauração da base em arquivo
- Aceita nomes alternativos de coluna (Publisher, Format, Tamanho/Size)
- A tela avisa quando o serviço publicado está desatualizado
- Aviso diário por e-mail quando algo mudar

## Publicar o serviço (uma vez)

1. Acesse [script.google.com](https://script.google.com) com a conta que enxerga as planilhas e clique em **Novo projeto**.
2. Cole o conteúdo de [`gas/Codigo.gs`](gas/Codigo.gs) e salve.
3. No seletor de funções escolha `configurar`, clique em **Executar**, autorize e copie a chave do registro de execução.
4. **Implantar → Nova implantação → App da Web**. Executar como: **Eu**. Quem pode acessar: **Qualquer pessoa**.
5. Copie o endereço que termina em `/exec`.
6. Abra a ferramenta, **Configurar → Conexão**, cole o endereço e a chave.

A chave é o que protege os dados e o envio de e-mail: não coloque no repositório nem em mensagens abertas.
Ao mudar o código: **Implantar → Gerenciar implantações → ✏️ → Nova versão** (o endereço não muda).

## Categoria

Ferramenta · GAS · AdOps

## Arquivos

| Arquivo | Descrição |
|---------|---------- |
| `index.html` | Tela da ferramenta |
| `gas/Codigo.gs` | Serviço que lê as planilhas, guarda a base e exporta |

<!-- links:start -->
---
## Navegação

### Arquivos

- [index.html](https://falssp.github.io/Projeto-NC/ferramentas/specs-innovid/)
- [gas/Codigo.gs](gas/Codigo.gs)
<!-- links:end -->
