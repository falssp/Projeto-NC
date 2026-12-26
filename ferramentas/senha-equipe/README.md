# Senha da equipe

Senha pedida uma vez por navegador nas telas que gravam ou leem pelos scripts do F4 e do gerador de IDs / Ad Name Sync.

- **Desligada** enquanto a propriedade de script `SENHA_EQUIPE` não existir.
- A senha é cadastrada só no Apps Script. Nunca no Git, nunca no endereço da página.
- Planilhas do chefe e scripts corp: **não são alterados**.

## A planilha do chefe é só leitura
Os códigos desta pasta **não gravam** na planilha "IDs da Unilever" do chefe.

- **Gerador de IDs:** lê o último número de lá e grava os IDs novos na "IDs da Unilever sem Ad Server" (StormX-ID) ou na F4 pessoal. O próximo ID parte do maior número encontrado nas três.
- **Ad Name Sync:** continua comparando; o botão de gravar responde que a gravação está desligada.
- **Menu Sync IDs:** só avisa para usar o Gerador.
- **Atenção:** quem gerar ID direto na planilha do chefe não enxerga os IDs novos e pode repetir um número.

## Passo a passo

### 1. StormX-ID (gerador de IDs + Ad Name Sync)
1. Abra o projeto **StormX-ID** → **Implantar → Gerenciar implantações**. Confirme que há um link começando com `AKfycbxsWw` e outro com `AKfycbzzyai`. **Se não houver, pare.**
2. `Proxy ids unilever`: troque todo o conteúdo por [este](publicar/StormX-ID/Proxy%20ids%20unilever.gs).
3. `Proxy_Gerador_IDs`: troque todo o conteúdo por [este](publicar/StormX-ID/Proxy_Gerador_IDs.gs).
4. `sync_ids_chefe`: troque todo o conteúdo por [este](publicar/StormX-ID/sync_ids_chefe.gs).
5. Crie os arquivos `Roteador` ([código](publicar/StormX-ID/Roteador.gs)) e `Senha` ([código](publicar/StormX-ID/Senha.gs)). Salve.
6. Nas duas implantações: **lápis → Versão: Nova versão → Implantar**. Os links não mudam.

### 2. F4 pessoal (projeto "NC Tool | Unilever BR x Grasp — Script F4")
1. **Gerenciar implantações**: confirme um link começando com `AKfycby6h6q`. **Se não houver, pare.**
2. Troque `Code` por [este](publicar/F4-pessoal/Code.gs) e crie `Senha` ([código](publicar/F4-pessoal/Senha.gs)).
3. Troque os HTML: [index](publicar/F4-pessoal/index.html.txt), [F4_acessorios](publicar/F4-pessoal/F4_acessorios.html.txt), [F4_acessorios_off](publicar/F4-pessoal/F4_acessorios_off.html.txt).
4. **Nova versão** na implantação. Não mexa em outros arquivos.

### 3. Menu Sync IDs (planilha pessoal "IDs da Unilever sem Ad Server")
**Extensões → Apps Script** → troque o conteúdo de `SYNC_IDs` por [este](../../F4-Acessorios/espelhos-planilhas/IDs_sem_AdServer/SYNC_IDs.gs) e salve.

### Testar antes de ligar
Gere 1 ID e confira: apareceu na "sem Ad Server", e a planilha do chefe não mudou (Arquivo → Histórico de versões). Nada deve pedir senha ainda.

### 4. Ligar
Em cada um dos dois projetos: **⚙ Configurações do projeto → Propriedades do script → Adicionar**: propriedade `SENHA_EQUIPE`, valor = a senha (a mesma nos dois). Vale na hora.

Para desligar: apague a propriedade.

## Atenção
- A cópia publicada encontrada do F4 não sabe pedir a senha no Ad Name Sync se for usada a tela antiga (F4 corp publicado, que não alteramos). Depois de ligar, use o **Ad Name Sync pelo site**.
- O gerador do F4 **pessoal** no site usa outro link (`AKfycbzeza1`), cujo projeto não foi localizado: segue sem senha.
