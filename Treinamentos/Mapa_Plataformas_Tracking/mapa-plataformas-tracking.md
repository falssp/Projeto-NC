# Mapa de plataformas × tracking de terceiros (lote 1)

Material interno. Status: **confirmado** (doc oficial), **validar**, **não listado**. Pesquisado em dez/2026. X e Pinterest estão no [mapa anterior](../Mapa_Formatos_X_Pinterest/mapa-formatos-x-pinterest.md). Próximos lotes: Meta, YouTube e Google, DV360, Kwai, Spotify, CTV.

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

## Fontes

- [TikTok Ads Manager, supported third-party measurement](https://ads.tiktok.com/help/article/tiktok-ads-manager-supported-3rd-party-measurement)
- [LinkedIn Help, Third-party tracking for LinkedIn Ads](https://www.linkedin.com/help/lms/answer/a423714)
- [LinkedIn Help, Get started with third-party tracking](https://www.linkedin.com/help/lms/answer/a420844)
- [Campaign Manager 360 Help, LinkedIn ads](https://support.google.com/dcm/answer/9080320)
- [Snap Marketing API, Ads](https://developers.snap.com/api/marketing-api/Ads-API/ads)
- [Campaign Manager 360 Help, Snapchat ads](https://support.google.com/campaignmanager/answer/9435455)
- [Amazon Ads, Approved third-party providers](https://advertising.amazon.com/resources/ad-policy/en/approved-3p-ad-servers)
