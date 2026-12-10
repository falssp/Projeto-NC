# Mapa de formatos: X e Pinterest × tracking de terceiros

Material interno. Status: **confirmado** (doc oficial), **sem doc pública** (a ajuda oficial não trata por formato; não há resposta esperada das plataformas), **não listado**, **interno** (informação de operação, sem doc pública). Atualizado em dez/2026.

## Pinterest

### Tracking de terceiros

| Item | Partners | Status | Observação |
|---|---|---|---|
| Contagem de impressão (ad server) | CM360 (Doubleclick), Flashtalking, Sizmek, Trueffect | confirmado | Nível anúncio ou grupo de anúncios; o do anúncio prevalece. Innovid não aparece na lista. |
| Clique cross-domain (redirect) | CM360, FT e outros ad servers | confirmado | Descrito no nível do anúncio (URL de destino). |
| Clique paralelo | Domínios doubleclick.net, serving-sys.com, flashtalking.com | confirmado | Anúncio ou grupo; a URL não redireciona para a landing. |
| Innovid | Impressão e clique | não listado | Não consta entre os parceiros de impressão da ajuda. Sem doc pública: com o Pinterest. |

### Por formato

| Formato | Status | Observação |
|---|---|---|
| Imagem padrão | sem doc pública | A ajuda não separa por formato. |
| Vídeo (padrão e max width) | sem doc pública | Idem. |
| Carrossel | sem doc pública | Sem exceção citada na ajuda. Não prometer contagem por criativo. |
| Idea ads | confirmado | Único formato citado nos passos de impressão, clique cross-domain e paralelo. |
| Coleções e Shopping | sem doc pública | Aparecem só na seção de parâmetros dinâmicos, não de contagem de terceiros. |

## X

### Tracking de terceiros

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| CM360: tag de impressão | X compartilha impressões e engajamentos (incluindo cliques) com o CM360 | confirmado | Fonte de medição "provided". |
| CM360: tag de clique | X compartilha eventos de clique; conversão por clique exige enhanced attribution e Google tag | confirmado | Requisito de configuração do lado do anunciante. |
| Tags dinâmicas de publisher | Third-party tracking com dynamic publisher tags no CM360 | não listado | A ajuda do CM360 diz que não é suportado para X. |
| Flashtalking e Innovid | Tag de impressão de terceiros | interno | Sem doc pública encontrada. Em campanha real, o X informou via agência que só aceita a tag de impressão do CM360. Registrar o e-mail como evidência. |

### Por formato

| Formato | Status | Observação |
|---|---|---|
| Imagem e vídeo | sem doc pública | Existem como formato (specs do X), mas a página de specs não trata tag de terceiros. |
| Carrossel (2 a 6 cards) | sem doc pública | Idem. |
| Amplify (pré-roll) | sem doc pública | Formato de vídeo in-stream; contagem de terceiros não documentada nas fontes consultadas. |
| Takeovers | sem doc pública | Idem. |

## Como usar

- Antes de prometer contagem por criativo em carrossel (Pinterest) ou em qualquer formato do X com FT ou Innovid, pedir confirmação por escrito à plataforma.
- Se algum dia houver confirmação oficial, trocar "sem doc pública" por "confirmado" com a data.

## Fontes

- [Pinterest Business, Add third-party and dynamic tracking to your ads](https://help.pinterest.com/en/business/article/third-party-and-dynamic-tracking)
- [Campaign Manager 360 Help, X ads](https://support.google.com/campaignmanager/answer/6390228)
- [X Business, Creative ad specifications](https://help.x.com/en/business-and-advertising/creative-ad-specifications)
