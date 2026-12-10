# Mapa de plataformas × tracking de terceiros (lotes 1 e 2)

Material interno. Status: **confirmado** (doc oficial), **validar**, **não listado**. Pesquisado em dez/2026. X e Pinterest estão no [mapa anterior](../Mapa_Formatos_X_Pinterest/mapa-formatos-x-pinterest.md). Próximos lotes: Disney+, Max, Globoplay, Twitch, Reddit, Microsoft Advertising, Apple Search Ads, Waze, Uber, retail media e DSPs (The Trade Desk, Yahoo).

## TikTok (auction)

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| CM360 (Double Click) | Impressão e clique | confirmado | Lista oficial marca impressão e clique como suportados; sem evento in-app. |
| Flashtalking | Impressão e clique | confirmado | Só campanhas de landing page; não vale para app install. |
| Innovid | Impressão e clique | validar | Não aparece nos trechos consultados da lista; validar com o TikTok. |
| Reservation ads | Parceiros suportados | validar | A lista vale só para leilão; para reservation, falar com o account manager. |

## LinkedIn

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| CM360 | Impressão e clique | confirmado | Parceiro suportado; tags devem conter /trackimp/ (impressão) e /trackclk/ (clique); tags de monitoramento ou bloqueio não são aceitas. |
| Contagem | Impressão viewable | confirmado | No CM360 o LinkedIn usa o padrão de impressão viewable, então o total tende a ser menor. |
| DoubleVerify e IAS | Viewability e áudio em vídeo | confirmado | Suportados para vídeo. |
| Formatos | Thought leader ads e Accelerate | não listado | Third-party tracking não está disponível nesses formatos. |
| Flashtalking e Innovid | Impressão e clique | não listado | Não constam como parceiros de tracking; na API, a única plataforma de tracking é DoubleClick. |
| Método | Tags ou Destination URL | confirmado | Usar um método só: os dois juntos geram contagem em dobro. |

## Snapchat

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Tag de impressão de terceiros | Por anúncio | confirmado | A API tem campo próprio de impressão e de swipe-up por anúncio, restritos a domínios aprovados. |
| Domínios aprovados | CM360, FT, Innovid | validar | A lista de domínios aprovados não foi vista; validar quais ad servers entram. |
| Contagem de impressão | Snap Ads, Lenses e Filters | confirmado | Impressão registrada quando o criativo é renderizado. |
| Contagem de impressão | Story Ads | confirmado | Usam o padrão de impressão viewable, com menos impressões no total. |

## Amazon DSP

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Verificação de terceiros | DV, IAS, Adloox | confirmado | Suportada via S2S, em criativo hospedado na DSP ou em ad server de terceiro. |
| Audiências customizadas | Verificação | confirmado | Só em criativo hospedado na DSP; não vale para criativo de ad server de terceiro. |
| Ad servers aprovados | Lista de provedores | validar | A lista é por tipo de criativo e é atualizada; conferir a versão vigente antes de trafegar. |

## Meta (Facebook e Instagram)

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| CM360 | Impressão | confirmado | Meta envia a impressão ao Google server-to-server quando o anúncio aparece na tela ou o criativo é renderizado. |
| CM360 | Clique | validar | A página do CM360 trata a contagem de cliques; conferir o texto completo e a ajuda da Meta antes de trafegar. |
| Flashtalking e Innovid | Impressão e clique | validar | Sem lista pública de ad servers vista; validar com a Meta. |

## YouTube e Google Ads

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Pixel de terceiros | Medição no YouTube | confirmado | O Google Ads não aceita mais pixel de terceiros para medição no YouTube; a medição passa pelo DV360. |
| Flashtalking, Innovid, Adform, Sizmek, Extreme Reach | 3PAS (VAST) em reservation | confirmado | Listados como provedores VAST no framework de 3PAS do YouTube. |
| Viewability | DoubleVerify, IAS, Moat | confirmado | Configurada no DV360 por line item, não por pixel. |
| Brand safety | DoubleVerify, IAS, Zefr | confirmado | Idem, via DV360. |
| Alcance | Nielsen, Comscore, Kantar | confirmado | Idem, via DV360. |
| CM360 tracking ad | In-stream, bumper e não-skippable | confirmado | Dá métricas avançadas no CM360; o clique do CM360 já vem incluso. |
| Event tag de clique | Inventário YouTube | não listado | Event tags não são suportadas para clique de terceiros no YouTube. |
| Pixel de terceiros | In-feed video | não listado | Pixels de terceiros existem para skippable, bumper e non-skippable, mas não para in-feed. |
| Google Ads com CM360 | Vídeo, Demand Gen, Performance Max | confirmado | Pixels de impressão e clique saem do CM360 com a conta do Google Ads vinculada; no Performance Max, só os criativos de display. |

## DV360

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Tags de ad servers | Display | confirmado | Aceita tags da maioria dos ad servers e envolve a tag com macros de impressão e clique. |
| CM360 tracking ad | Tag de terceiros envolvida | confirmado | Mede no CM360 a tag de terceiros; risco de impressão duplicada e atribuição trocada, por isso o ${DC_DBM_TOKEN} é obrigatório. |
| CM360 tracking ad | YouTube, mobile e CTV | não listado | Nesse fluxo de tag envolvida, YouTube não é suportado; mobile e CTV não são suportados com a macro. |
| Embutir tracking ad | Dentro da tag de terceiros | não listado | Não embutir o tracking ad na tag de terceiros e também selecioná-lo no DV360; escolher só um. |

## Spotify

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| IAS | Viewability (carrossel, vídeo, display) | confirmado | O anunciante precisa ter contrato com a IAS; a URL de tracking é colada no Ads Manager. |
| DoubleVerify | Viewability (vídeo) | confirmado | Idem, só para vídeo. |
| CM360 | Impressão e clique | confirmado | Há página própria na ajuda do CM360 para anúncios do Spotify. |
| Programático | Pixels e macros no VAST | confirmado | Toda medição de terceiros vai por pixel ou macro dentro do VAST; o Spotify não hospeda pixel de terceiros. |

## Kwai

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Ad server (CM360, FT, Innovid) | Impressão e clique | validar | Sem doc pública de ad server vista; o que existe é atribuição de app (MMP) com link de clique e impressão. Tratar como interno e validar com o Kwai. |
| MMPs | Link de clique e impressão | confirmado | Adjust e Singular listam link de clique e impressão para o Kwai for Business; Singular indica que S2S não é suportado. |

## Netflix

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| CM360 | Impressão e VAST | confirmado | Integração permite servir VAST do CM360 no inventário da Netflix e medir a entrega de impressão no CM360. |
| Innovid | Verificação de impressão | confirmado | Anunciada junto com o CM360. |
| DoubleVerify e IAS | Fraude e viewability | confirmado | Estendidos aos canais programáticos. |
| Flashtalking | Impressão | validar | Não aparece nas fontes vistas; validar. |
| Programático | Amazon, DV360, The Trade Desk, Yahoo, AJA | confirmado | Netflix amplia a oferta programática por esses DSPs. |

## Roku

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Impression tag | 1x1, só impressão | confirmado | Aceita apenas tags de impressão, HTTPS, até 20 por criativo, no nível do criativo. |
| Click, quartil, VAST e VPAID | Terceiros | não listado | Não são aceitos. |

## Apple News

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Tracker de terceiros | Impressão e clique (1x1) | confirmado | Só pixel de imagem seguro; JavaScript, iFrame e cookie não; até dois trackers por impressão e por clique, no nível da linha ou do anúncio. |
| Macros | Em tags ou VAST | não listado | Não são expandidas; remover antes de usar. |

## Podcast (Acast)

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Tracking tags | Impressão, verificação, atribuição | confirmado | URLs por posição (pre, mid, post); sem redirect VAST, porque a inserção é server-side. |

## Fontes

- [TikTok Ads Manager, supported third-party measurement](https://ads.tiktok.com/help/article/tiktok-ads-manager-supported-3rd-party-measurement)
- [LinkedIn Help, Third-party tracking for LinkedIn Ads](https://www.linkedin.com/help/lms/answer/a423714)
- [LinkedIn Help, Get started with third-party tracking](https://www.linkedin.com/help/lms/answer/a420844)
- [Campaign Manager 360 Help, LinkedIn ads](https://support.google.com/dcm/answer/9080320)
- [Snap Marketing API, Ads](https://developers.snap.com/api/marketing-api/Ads-API/ads)
- [Campaign Manager 360 Help, Snapchat ads](https://support.google.com/campaignmanager/answer/9435455)
- [Amazon Ads, Approved third-party providers](https://advertising.amazon.com/resources/ad-policy/en/approved-3p-ad-servers)
- [Campaign Manager 360 Help, Meta ads](https://support.google.com/campaignmanager/answer/9715284)
- [YouTube, third-party ad serving vendors](https://developers.google.com/third-party-ads/youtube-vendors)
- [DV360 Help, third-party measurement on YouTube](https://support.google.com/displayvideo/answer/9741375)
- [DV360 Help, YouTube campaigns](https://support.google.com/displayvideo/answer/13853322)
- [Google Ads Help, third-party measurement request](https://support.google.com/google-ads/answer/6161966)
- [DV360 Help, prevent misplaced attribution for third-party tags](https://support.google.com/displayvideo/answer/9280273)
- [DV360 Help, third-party display tags](https://support.google.com/displayvideo/answer/7129061)
- [Campaign Manager 360 Help, YouTube tracking ads](https://support.google.com/campaignmanager/answer/7450497)
- [Spotify Ads, third-party viewability](https://adshelp.spotify.com/HelpCenter/s/article/Third-party-Viewability-Measurement-US)
- [Spotify Ads, programmatic measurement](https://ads.spotify.com/en-GB/programmatic-advertising/private-marketplaces)
- [Campaign Manager 360 Help, Spotify ads](https://support.google.com/campaignmanager/answer/16586143)
- [Adjust, Kwai for Business](https://help.adjust.com/en/partner-setup/kwai-for-business)
- [Singular, Kwai attribution](https://support.singular.net/hc/en-us/articles/26009506314267-Kwai-Attribution-Integration)
- [Netflix, upfront e capacidades](https://about.netflix.com/news/netflix-closes-successful-upfront-and-expands-advertiser-capabilities)
- [Google, CM360 e Netflix](https://blog.google/products/marketingplatform/360/campaign-manager-360-expands-partnerships/)
- [Netflix, terceira temporada de anúncios](https://about.netflix.com/news/netflix-third-season-of-ads-and-a-look-ahead-at-whats-next)
- [Roku Ads, measuring with third-party solutions](https://help.ads.roku.com/en/articles/10386309-measuring-campaigns-with-third-party-solutions)
- [Apple, third-party ad tracking](https://support.apple.com/guide/adguide/apd2f76c9d45/icloud)
- [Acast, tracking and attribution](https://learn.acast.com/en/articles/6949216-ad-manager-tracking-and-attribution)
