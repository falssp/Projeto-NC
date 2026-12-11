# Mapa de plataformas e formatos × tracking de terceiros

Material interno. Status: **confirmado** (doc oficial), **sem doc pública**, **não listado**. Pesquisado em dez/2026. Próximos lotes: Max, Globoplay, Apple Search Ads, retail media e DSP Yahoo.

## Índice A–Z

- Adlook (veículo)
- Adsmovil (veículo)
- Amazon Ads (veículo)
- Amazon DSP
- Apple News
- Band (veículo)
- Canal Rural (veículo)
- Clima Tempo (veículo)
- CM360 · click IDs de plataformas
- Cybba (veículo)
- Disney+
- DV360
- Eletromidia (veículo)
- Equativ (veículo)
- ESPN (veículo)
- Futbol Sites (veículo)
- GDB (veículo)
- Globo.com (veículo)
- Hands (veículo)
- HBO Max (veículo)
- Hugo Gloss (veículo)
- HYPR (veículo)
- Igoal (veículo)
- Kwai
- Kwai · specs (veículo)
- LG (veículo)
- LinkedIn
- Logan (veículo)
- Meta (Facebook e Instagram)
- Meta X (veículo)
- Microsoft Advertising (Invest, ex-Xandr)
- Netflix
- Netflix · specs (veículo)
- OLX (veículo)
- One Station Media (veículo)
- Panvel (veículo)
- Pinterest
- Pluto TV (veículo)
- Podcast (Acast)
- Reddit
- Relevan C (veículo)
- Roku
- Samsung Ads (veículo)
- Seedtag (veículo)
- Siprocal (veículo)
- Snapchat
- South Media (veículo)
- Spotify
- Spotify · specs (veículo)
- Spotify (DV360) (veículo)
- Sua Música (veículo)
- Super Interessante (veículo)
- Teads (veículo)
- Terra (veículo)
- The Trade Desk
- TikTok (auction)
- Twitch
- Twitch · specs (veículo)
- Twitter (veículo)
- Uber (veículo)
- UOL (veículo)
- Verve (veículo)
- Vivo Ads (veículo)
- Waze (veículo)
- Weach (veículo)
- Webmotors (veículo)
- X
- XT Media (veículo)
- YouTube e Google Ads
- ZAP Media (veículo)

# Parte 1 · Plataformas (documentação oficial)

## Amazon DSP

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Verificação de terceiros | DV, IAS, Adloox | confirmado | Suportada via S2S, em criativo hospedado na DSP ou em ad server de terceiro. |
| Audiências customizadas | Verificação | confirmado | Só em criativo hospedado na DSP; não vale para criativo de ad server de terceiro. |
| Ad servers aprovados | Lista de provedores | sem doc pública | A lista é por tipo de criativo e é atualizada; conferir a versão vigente antes de trafegar. |

## Apple News

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Tracker de terceiros | Impressão e clique (1x1) | confirmado | Só pixel de imagem seguro; JavaScript, iFrame e cookie não; até dois trackers por impressão e por clique, no nível da linha ou do anúncio. |
| Macros | Em tags ou VAST | não listado | Não são expandidas; remover antes de usar. |

## CM360 · click IDs de plataformas

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Click IDs mantidos na URL de destino | Snapchat (ScCID), Meta (fbclid), Reddit (rdt_cid), TikTok (ttcid), Yahoo (vmcid) | confirmado | Recurso do CM360 que detecta e preserva o ID da plataforma no clique. Outros IDs: pedir ao representante do Google. |

## Disney+

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Verificação e entrega | DoubleVerify, Moat, IAS, Adform, DCM, Extreme Reach, Flashtalking, Innovid, Jivox, Sizmek | confirmado | Anúncio de outubro de 2023; conferir a lista vigente com a Disney. |
| Programático | PMP e leilões por convite | confirmado | Mesma fonte. |

## DV360

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Tags de ad servers | Display | confirmado | Aceita tags da maioria dos ad servers e envolve a tag com macros de impressão e clique. |
| CM360 tracking ad | Tag de terceiros envolvida | confirmado | Mede no CM360 a tag de terceiros; risco de impressão duplicada e atribuição trocada, por isso o ${DC_DBM_TOKEN} é obrigatório. |
| CM360 tracking ad | YouTube, mobile e CTV | não listado | Nesse fluxo de tag envolvida, YouTube não é suportado; mobile e CTV não são suportados com a macro. |
| Embutir tracking ad | Dentro da tag de terceiros | não listado | Não embutir o tracking ad na tag de terceiros e também selecioná-lo no DV360; escolher só um. |

## Kwai

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Ad server (CM360, FT, Innovid) | Impressão e clique | sem doc pública | Sem doc pública de ad server vista; o que existe é atribuição de app (MMP) com link de clique e impressão. Tratar como interno e validar com o Kwai. |
| MMPs | Link de clique e impressão | confirmado | Adjust e Singular listam link de clique e impressão para o Kwai for Business; Singular indica que S2S não é suportado. |

## LinkedIn

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| CM360 | Impressão e clique | confirmado | Parceiro suportado; tags devem conter /trackimp/ (impressão) e /trackclk/ (clique); tags de monitoramento ou bloqueio não são aceitas. |
| Contagem | Impressão viewable | confirmado | No CM360 o LinkedIn usa o padrão de impressão viewable, então o total tende a ser menor. |
| DoubleVerify e IAS | Viewability e áudio em vídeo | confirmado | Suportados para vídeo. |
| Formatos | Thought leader ads e Accelerate | não listado | Third-party tracking não está disponível nesses formatos. |
| Flashtalking e Innovid | Impressão e clique | não listado | Não constam como parceiros de tracking; na API, a única plataforma de tracking é DoubleClick. |
| Método | Tags ou Destination URL | confirmado | Usar um método só: os dois juntos geram contagem em dobro. |

## Meta (Facebook e Instagram)

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| CM360 | Impressão | confirmado | Meta envia a impressão ao Google server-to-server quando o anúncio aparece na tela ou o criativo é renderizado. |
| CM360 | Clique | sem doc pública | A página do CM360 trata a contagem de cliques; conferir o texto completo e a ajuda da Meta antes de trafegar. |
| Flashtalking e Innovid | Impressão e clique | sem doc pública | Sem lista pública de ad servers vista; validar com a Meta. |

## Microsoft Advertising (Invest, ex-Xandr)

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Tag de terceiros | Clique | confirmado | Exige a macro ${CLICK_URL} (ou ${CLICK_URL_ENC} para alguns ad servers) na tag. |
| Cache buster | Impressão | confirmado | Sem ${CACHEBUSTER} a contagem de impressões pode sair errada. |
| Inserção automática de macros | Sizmek, Atlas e outros reconhecidos | confirmado | A plataforma insere ${CLICK_URL} e ${CACHEBUSTER} quando reconhece o formato da tag. |
| Impression e click trackers | Criativos de ad server externo | confirmado | Usados quando o ad server do publisher não aceita a tag da plataforma ou em campanhas fora de banner. |
| Conversão (UET) | Universal Event Tracking | confirmado | Mede conversão no site; não é tag de ad server. |

## Netflix

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| CM360 | Impressão e VAST | confirmado | Integração permite servir VAST do CM360 no inventário da Netflix e medir a entrega de impressão no CM360. |
| Innovid | Verificação de impressão | confirmado | Anunciada junto com o CM360. |
| DoubleVerify e IAS | Fraude e viewability | confirmado | Estendidos aos canais programáticos. |
| Flashtalking | Impressão | sem doc pública | Não aparece nas fontes vistas; validar. |
| Programático | Amazon, DV360, The Trade Desk, Yahoo, AJA | confirmado | Netflix amplia a oferta programática por esses DSPs. |

## Pinterest

### Tracking de terceiros

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Contagem de impressão (ad server) | CM360 (Doubleclick), Flashtalking, Sizmek, Trueffect | confirmado | Nível anúncio ou grupo de anúncios; o do anúncio prevalece. Innovid não aparece na lista. |
| Clique cross-domain (redirect) | CM360, FT e outros ad servers | confirmado | Descrito no nível do anúncio (URL de destino). |
| Clique paralelo | Domínios doubleclick.net, serving-sys.com, flashtalking.com | confirmado | Anúncio ou grupo; a URL não redireciona para a landing. |
| Innovid | Impressão e clique | não listado | Não consta entre os parceiros de impressão da ajuda. Sem doc pública: com o Pinterest. |

### Por formato

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Imagem padrão | Por formato | sem doc pública | A ajuda não separa por formato. |
| Vídeo (padrão e max width) | Por formato | sem doc pública | Idem. |
| Carrossel | Por formato | sem doc pública | Sem exceção citada na ajuda. Não prometer contagem por criativo. |
| Idea ads | Por formato | confirmado | Único formato citado nos passos de impressão, clique cross-domain e paralelo. |
| Coleções e Shopping | Por formato | sem doc pública | Aparecem só na seção de parâmetros dinâmicos, não de contagem de terceiros. |

## Podcast (Acast)

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Tracking tags | Impressão, verificação, atribuição | confirmado | URLs por posição (pre, mid, post); sem redirect VAST, porque a inserção é server-side. |

## Reddit

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Trackers de impressão e clique | Parceiros aprovados (Adjust, AppsFlyer e outros) | sem doc pública | Visto em cópia da ajuda, não na página oficial; conferir antes de usar. A ajuda cita o Campaign Manager com macros. |
| CM360 | Click ID rdt_cid | confirmado | O CM360 detecta o click ID do Reddit e o mantém na URL de destino. |
| Flashtalking e Innovid | Impressão e clique | sem doc pública | Não aparecem nas fontes vistas. |

## Roku

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Impression tag | 1x1, só impressão | confirmado | Aceita apenas tags de impressão, HTTPS, até 20 por criativo, no nível do criativo. |
| Click, quartil, VAST e VPAID | Terceiros | não listado | Não são aceitos. |

## Snapchat

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Tag de impressão de terceiros | Por anúncio | confirmado | A API tem campo próprio de impressão e de swipe-up por anúncio, restritos a domínios aprovados. |
| Domínios aprovados | CM360, FT, Innovid | sem doc pública | A lista de domínios aprovados não foi vista; validar quais ad servers entram. |
| Contagem de impressão | Snap Ads, Lenses e Filters | confirmado | Impressão registrada quando o criativo é renderizado. |
| Contagem de impressão | Story Ads | confirmado | Usam o padrão de impressão viewable, com menos impressões no total. |

## Spotify

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| IAS | Viewability (carrossel, vídeo, display) | confirmado | O anunciante precisa ter contrato com a IAS; a URL de tracking é colada no Ads Manager. |
| DoubleVerify | Viewability (vídeo) | confirmado | Idem, só para vídeo. |
| CM360 | Impressão e clique | confirmado | Há página própria na ajuda do CM360 para anúncios do Spotify. |
| Programático | Pixels e macros no VAST | confirmado | Toda medição de terceiros vai por pixel ou macro dentro do VAST; o Spotify não hospeda pixel de terceiros. |

## The Trade Desk

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| CM360 | Sincronização de tags | confirmado | Integração envia as tags do CM360 para o The Trade Desk automaticamente; placements arquivados não são suportados. |
| VAST | 2.0, 3.0 e 4.0 | confirmado | O padrão é 4.0 para vídeo e 2.0 para áudio. |
| Flashtalking e Innovid | Tags de criativo | sem doc pública | Não vistos nas fontes; validar no suporte da plataforma. |

## TikTok (auction)

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| CM360 (Double Click) | Impressão e clique | confirmado | Lista oficial marca impressão e clique como suportados; sem evento in-app. |
| Flashtalking | Impressão e clique | confirmado | Só campanhas de landing page; não vale para app install. |
| Innovid | Impressão e clique | sem doc pública | Não aparece nos trechos consultados da lista; validar com o TikTok. |
| Reservation ads | Parceiros suportados | sem doc pública | A lista vale só para leilão; para reservation, falar com o account manager. |

## Twitch

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Eventos de terceiros (1x1) | Impressão, clique, quartis e completes | confirmado | Para vídeo (First Impression Takeover e Premium Video). |
| Ad servers em VAST | CM360 (DCM), Amazon Ad Server, Innovid, Flashtalking | confirmado | A página da Twitch ainda cita a Sizmek. |
| VAST em vídeo | VPAID, skip, redirect e tags de 4º nível | não listado | Não são suportados; também não pode haver targeting de geo ou browser no lado do terceiro. |
| SSL | Criativo e tracking em HTTPS | confirmado | Exigência de todos os componentes. |
| Stream Display Ads | Trackers de impressão e clique | confirmado | Servidos pelo site; aceitam trackers de terceiros aprovados. |
| Tecnologia não aprovada | Qualquer | não listado | A Twitch não permite ad tech de terceiros fora da lista aprovada. |

## X

### Tracking de terceiros

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| CM360: tag de impressão | X compartilha impressões e engajamentos (incluindo cliques) com o CM360 | confirmado | Fonte de medição "provided". |
| CM360: tag de clique | X compartilha eventos de clique; conversão por clique exige enhanced attribution e Google tag | confirmado | Requisito de configuração do lado do anunciante. |
| Tags dinâmicas de publisher | Third-party tracking com dynamic publisher tags no CM360 | não listado | A ajuda do CM360 diz que não é suportado para X. |
| Flashtalking e Innovid | Tag de impressão de terceiros | interno | Sem doc pública encontrada. Em campanha real, o X informou via agência que só aceita a tag de impressão do CM360. Registrar o e-mail como evidência. |

### Por formato

| Item | Detalhe | Status | Observação |
|---|---|---|---|
| Imagem e vídeo | Por formato | sem doc pública | Existem como formato (specs do X), mas a página de specs não trata tag de terceiros. |
| Carrossel (2 a 6 cards) | Por formato | sem doc pública | Idem. |
| Amplify (pré-roll) | Por formato | sem doc pública | Formato de vídeo in-stream; contagem de terceiros não documentada nas fontes consultadas. |
| Takeovers | Por formato | sem doc pública | Idem. |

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

# Parte 2 · Veículos (specs de publisher)

Fonte: planilha de specs de publishers do Innovid, compartilhada pela agência. Não é documentação oficial dos veículos: confirmar a spec vigente com o veículo antes de usar.

## Adlook

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Vídeo 10s | 640x360 (16:9) | TAG (In-Stream Vídeo) |  | VAST/VPAID |
| Display 300x250 | 300X250 | TAG (In-Banner) |  |  |
| Display 320x50 | 320x50 | TAG (In-Banner) |  |  |
| Display 300x600 | 300x600 | TAG (In-Banner) |  |  |
| Display 728x90 | 728x90 | TAG (In-Banner) |  |  |

## Adsmovil

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Horizontal Instant Play HD Video | 16:9 (1920x1080) / MAX 30" | TAG (In-Stream Vídeo) |  | VAST 2.0 |
| Horizontal Dynamic End Card | 1200x800 | TAG (In-Stream Vídeo) |  | VAST 2.0 |
| Custom Overlay | 500x400 max | TAG (In-Banner) |  |  |
| iab. Banner Overlay | 728x90 | TAG (In-Banner) |  |  |
| Button Overlay |  | TAG (In-Banner) |  |  |

## Amazon Ads

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| FireTV Display |  | Tracking (Impressions and Clicks) |  |  |
| Sponsored Display |  | Não aceita Tracking/TAG |  |  |
| FireTV Tablet |  | Tracking (Impressions and Clicks) |  |  |
| Dsiplay (Desktop & Mobile) |  | TAG (In-Banner) |  |  |
| Vídeo DSP (OLV) |  | TAG (In-Stream Vídeo) |  | VAST 2.0 / VAST 3.0 |
| Streaming TV (STV) |  | TAG (In-Stream Vídeo) |  | VAST 2.0 / VAST 3.0 |
| REC |  | Tracking (Impressions and Clicks) |  |  |
| Prime Vídeo |  | TAG (In-Stream Vídeo) |  | VAST 2.0 / VAST 3.0 |
| Audio |  | Tracking (Impressions and Clicks) |  |  |
| Alexa |  | Tracking (Impressions and Clicks) |  |  |
| Responsive eCommerce |  | Tracking (Impressions and Clicks) |  |  |
| Prime Vídeo |  | TAG (In-Stream Vídeo) |  | VAST 2.0 / VAST 3.0 |

## Band

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Blast | 970x250 / 728x90 / 300x250 / 320x50 | TAG (In-Banner) |  |  |
| Billboard + Widebanner | 1190x250px ou 970x250px + 320x50px ou 320x100px | TAG (In-Banner) |  |  |
| Background | 1900x510px | Tracking (Impressions and Clicks) |  |  |
| Arroba | 300x250 | TAG (In-Banner) |  |  |
| Arroba Banner | 300x250 | TAG (In-Banner) |  |  |
| Billboard | 970x250 | TAG (In-Banner) |  |  |
| Super Banner | 728x90 | TAG (In-Banner) |  |  |
| Super Leaderboard | 970x90 | TAG (In-Banner) |  |  |
| Half Page | 300x600 | TAG (In-Banner) |  |  |
| Wide Banner/ Small Banner | 320x100 ou 320x50 | TAG (In-Banner) |  |  |
| Pré-Roll | 2:1, 16:9 | TAG (In-Stream Vídeo) |  | VAST 2.0 |

## Canal Rural

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Mega Banner | 970x250 | TAG (In-Banner) |  |  |
| Super Banner | 728x90 | TAG (In-Banner) |  |  |
| Retangulo | 300x250 | TAG (In-Banner) |  |  |
| Half Page | 300x600 | TAG (In-Banner) |  |  |
| Envelopamento |  | TAG (In-Banner) |  |  |

## Clima Tempo

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Interstitial | 300x250 | TAG (In-Banner) |  |  |
| Background Aplicativo Display | 540x233 | TAG (In-Banner) |  |  |
| Background Aesktop Display | 1918x1918 | TAG (In-Banner) |  |  |
| Push | 1x1 | Tracking (Impressions and Clicks) |  |  |

## Cybba

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
|  | 970x250 | TAG (In-Banner) |  |  |
|  | 728x90 | TAG (In-Banner) |  |  |
|  | 468x60 | TAG (In-Banner) |  |  |
|  | 234x60 | TAG (In-Banner) |  |  |
|  | 120x240 | TAG (In-Banner) |  |  |
|  | 125x125 | TAG (In-Banner) |  |  |
|  | 300x250 | TAG (In-Banner) |  |  |
|  | 160x600 | TAG (In-Banner) |  |  |
|  | 120x600 | TAG (In-Banner) |  |  |
|  | 300x600 | TAG (In-Banner) |  |  |
|  | 180x150 | TAG (In-Banner) |  |  |
|  | 336x280 | TAG (In-Banner) |  |  |
|  | 320x250 | TAG (In-Banner) |  |  |
|  | 320x50 | TAG (In-Banner) |  |  |
|  | 320x480 | TAG (In-Banner) |  |  |
|  | 320x320 | TAG (In-Banner) |  |  |
|  | 300x50 | TAG (In-Banner) |  |  |
| Vídeo |  | TAG (In-Stream Vídeo) |  | VAST/VPAID |
| CTV |  | Tracking Vídeo (In-Stream Vídeo Tracking) |  |  |

## Eletromidia

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| DOOH |  | Não aceita Tracking/TAG |  |  |

## Equativ

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Story Adz |  | Tracking (Impressions and Clicks) |  |  |
| Connected TV |  | TAG (In-Stream Vídeo) |  | VAST 2.0 |
| TV SYNC - Marca e Concorrentes |  | TAG (In-Stream Vídeo) |  | VAST/VPAID |

## ESPN

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Banner | 1280x100 | TAG (In-Banner) |  |  |
| Banner | 300x250 | TAG (In-Banner) |  |  |
| Banner | 600x500 | TAG (In-Banner) |  |  |
| Banner | 970x250 | TAG (In-Banner) |  |  |
| Banner | 970x66, | TAG (In-Banner) |  |  |
| Banner | 728x90 | TAG (In-Banner) |  |  |
| Banner | 320x50 | TAG (In-Banner) |  |  |

## Futbol Sites

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Skin | 1920x1080 | Tracking (Impressions and Clicks) |  |  |
| Interscroller | 400x900, 300x600 | Tracking (Impressions and Clicks) |  |  |
| Widget Coutdown | 300x600, 300x250 | Tracking (Impressions and Clicks) |  |  |
| Chat Box | 300x600 | Tracking (Impressions and Clicks) |  |  |
| Impact Ad | 320x480, 800x600 | Tracking (Impressions and Clicks) |  |  |
| Display | 300x600, 300x250, 320x50, 728x90, 1070x27 | TAG (In-Banner) |  |  |

## GDB

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Audio | mp3, ogg, | Tracking (Impressions and Clicks) |  |  |
| Display | 120x600, 300x250, 300x600, 320x50, 320x100, 728x90, 970x225, 970x90, 160x600 | TAG (In-Banner) |  |  |
| Native | 1600x627, 627x627, 182x182 | Tracking (Impressions and Clicks) |  |  |
| CTV |  | Tracking (Impressions and Clicks) |  |  |

## Globo.com

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| DAI |  | Tracking (Only Impressions) |  |  |
| Pause Ads |  | Tracking (Impressions and Clicks) |  |  |
| Primeirissima |  | TAG (In-Stream Vídeo) |  | VAST 3.0 / VAST 4.0 |
| Outstream / In-Feed Vídeo |  | Não aceita Tracking/TAG |  |  |
| Banner Vídeo / Home Super Premium | 1248x250 | Tracking (Impressions and Clicks) |  |  |
| Áudio |  | Não aceita Tracking/TAG | 365 Scores | Interstitial |
| Native 1200x637 |  | Tracking (Impressions and Clicks) |  |  |
| Pre Roll |  | TAG (In-Stream Vídeo) |  | VPAID |
| VIU (Entrega de Creators) |  | Não aceita Tracking/TAG |  |  |
| CTV |  | Não aceita Tracking/TAG |  |  |

## Hands

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Push Notification | 192x192 | Tracking (Only Clicks) |  |  |
| Arroba | 300x250 | Tracking (Impressions and Clicks) |  |  |
| Top | 320x50 | Tracking (Impressions and Clicks) |  |  |
| Interstitial | 320x480 | Tracking (Impressions and Clicks) |  |  |

## HBO Max

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| CTV |  | TAG (In-Stream Vídeo) |  | VAST 2.0 / VAST 3.0 |

## Hugo Gloss

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Super Banner | 728x90 | TAG (In-Banner) |  |  |
| Rodapé | 320x50 | TAG (In-Banner) |  |  |
| Full AMP | 300x450 | TAG (In-Banner) |  |  |
| Full Desk | 1190 x 648 | TAG (In-Banner) |  |  |
| Full Mobile | 336 x 596 | TAG (In-Banner) |  |  |
| Mídia Fixa | 320x50 | TAG (In-Banner) |  |  |
| Display IAB | 300x50 | TAG (In-Banner) |  |  |
| Display IAB | 320x50 | TAG (In-Banner) |  |  |
| Display IAB | 300x250 | TAG (In-Banner) |  |  |
| Display IAB | 970x250 | TAG (In-Banner) |  |  |
| Display IAB - Half Page | 300x600 | TAG (In-Banner) |  |  |
| Display IAB - Superbanner | 728x90 | TAG (In-Banner) |  |  |

## HYPR

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Display | Formatos IAB | TAG (In-Banner) |  |  |
| Vídeo | MP4 | TAG (In-Stream Vídeo) |  |  |

## Igoal

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Display | Formatos IAB | TAG (In-Banner) |  |  |
| Email marketing |  | Tracking (Only Clicks) |  |  |

## Kwai

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Vídeo |  | TAG (In-Stream Vídeo) |  | VAST 2.0 |

## LG

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Home Screen -Formato Content Store | Content Store Companion: Imagem 970×250, Vídeo Overlay proporção 16:9 · Imagem Content Store: 970×250 · Content Store Vídeo: 970×250 (969×250 aceito também) · Formato de Arquivo: Imagem: PNG/JPG; Video: MP4 | Tracking (Impressions and Clicks) |  |  |
| Home Screen -Formato de Recomendação | Dimensões: 300×250 · Formato de Arquivo: PNG/JPG/GIF | Tracking (Impressions and Clicks) |  |  |
| Home Screen -Formato Carousel | Carousel Companion: Imagem 1629×420, Video Overlay proporção 16:9 · Imagem do Carousel: 1629×420 · Vídeo do Carousel: 1629×420 (1628×420 também aceito) · Formato do Arquivo: Imagem: PNG/JPG; Video: MP4 | Tracking (Impressions and Clicks) |  |  |
| LG Channels - Vídeo | Dimensões: 1920×1080 · Formato do Arquivo: MP4 · Proporção da Tela: 16:9 | TAG (In-Stream Vídeo) |  | VAST 2.0 |

## Logan

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Pré Roll | (16:9) / 640x960px / 30" | TAG (In-Stream Vídeo) |  | VAST/VPAID |
| Push | Smartphone: 320x480px / Tablet: 768x1024px | Tracking (Impressions and Clicks) |  |  |
| Full Banner | 320x480px, 320x568px, 480x320px, 568x320px | TAG (In-Banner) |  |  |
| Video - Connectec TV | MP4 | TAG (In-Stream Vídeo) |  |  |

## Meta X

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Vídeo | 1920x1080 | TAG (In-Stream Vídeo) |  | VAST 2.0 |

## Netflix

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| File |  | Não aceita Tracking/TAG |  |  |
| Vídeo |  | Não aceita Tracking/TAG |  |  |
| Áudio |  | Não aceita Tracking/TAG |  |  |

## OLX

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Native Display | 174x432 | Tracking (Impressions and Clicks) |  |  |
| Search |  | Não aceita Tracking/TAG |  |  |

## One Station Media

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Rich Media | Imagens: 640x854 Vídeo: 480x720 Fundo: 1 fundo de 640x960 | TAG (In-Stream Vídeo) |  | VAST 2.0 |
| Video 10" | 640x360 / 360x640 | TAG (In-Stream Vídeo) |  | VAST 2.0 |

## Panvel

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Display via DV360 | Formatos IAB | TAG (In-Banner) |  |  |
| Email marketing |  | Tracking (Only Clicks) |  |  |
| Video via DV360 | video | TAG (In-Stream Vídeo) |  | VAST 4.0 |

## Pluto TV

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Vídeo |  | TAG (In-Stream Vídeo) |  | VAST 2.0 |
| Vídeo - CTV |  | TAG (In-Stream Vídeo) |  | VAST 2.0 |

## Relevan C

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| On Site | Formatos IAB | TAG (In-Banner) |  |  |
| Programática -Display | Formatos IAB | TAG (In-Banner) |  |  |
| Programática com Audiência Específica |  | Tracking (Only Clicks) |  |  |

## Samsung Ads

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Vídeo em SmartTV (CTV) |  | TAG (In-Stream Vídeo) |  | VAST 2.0 |
| 1st Screen Ad-Tile | Launcher: 480 x 270px / Wide Banner: 960 x 270px / Extra Wide Banner: 1840 x 320px | Tracking (Impressions and Clicks) |  |  |
| 1st Screen Immersive Plus (2020-2021) & Masthead (2022+) | Immersive Banner: 3840 x 2160px | Tracking (Impressions and Clicks) |  |  |
| TVPlus |  | TAG (In-Stream Vídeo) |  | VAST 2.0 |

## Seedtag

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Native |  | Tracking (Impressions and Clicks) |  |  |
| Contextual Branded Video (CBV) |  | Tracking Vídeo (In-Stream Vídeo Tracking) |  |  |
| Contextual Engagement Video (CEV) |  | Tracking Vídeo (In-Stream Vídeo Tracking) |  |  |
| Contextual Outstream Video (COV) |  | TAG (In-Stream Vídeo) |  | VAST/VPAID |

## Siprocal

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Push |  | Tracking (Impressions and Clicks) |  |  |

## South Media

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Connected TV (CTV) |  | TAG (In-Stream Vídeo) |  | VAST 2.0 |
| Banner Display |  | TAG (In-Banner) |  |  |
| Vídeo |  | TAG (In-Stream Vídeo) |  | VAST/VPAID |

## Spotify

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Vídeo Takeover |  | Tracking (Impressions and Clicks) |  |  |
| Opt-In |  | Tracking (Impressions and Clicks) |  |  |
| Vídeo e Audio |  | Tracking (Impressions and Clicks) | Sim |  |

## Spotify (DV360)

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Áudio |  | TAG (In-Stream Vídeo) |  | VAST 2.0 |
| Vídeo |  | TAG (In-Stream Vídeo) |  | VAST 2.0 |
| Overlay Mobile |  | Tracking (Impressions and Clicks) |  |  |
| Overlay Desktop | 800x435 | Tracking (Impressions and Clicks) |  |  |
| Overlay Desktop | 728x90 | TAG (In-Banner) |  |  |

## Sua Música

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Background |  | Tracking (Impressions and Clicks) |  |  |
| Background / Fullbg | 1700 x 1000 px | Tracking (Impressions and Clicks) |  |  |
| Background / Imagem de Fundo | 1900 x 1000 px | Tracking (Impressions and Clicks) |  |  |
| Backgroung / TopBanner | 1200 x 320 px | Tracking (Impressions and Clicks) |  |  |
| Pop Up | 780 x 430 px e 320 x 480 px | Tracking (Impressions and Clicks) |  |  |
| Display Billboard | 970 x 250px | TAG (In-Banner) |  |  |
| Display Super Banner | 728 x 90px | TAG (In-Banner) |  |  |
| Display Retângulo | 300 x 250 px | TAG (In-Banner) |  |  |
| Display Leaderboard | 970 x 90px | TAG (In-Banner) |  |  |
| Display Half Page | 300 x 600 px | TAG (In-Banner) |  |  |
| Display Mobile Banner | 320 x 100 px | TAG (In-Banner) |  |  |
| Display Retângulo Médio | 300 x 250 px | TAG (In-Banner) |  |  |
| Interstitial | 320 x 480px | Tracking (Impressions and Clicks) |  |  |
| Pre-Roll | Até 640 x 480px | TAG (In-Stream Vídeo) |  | VAST 2.0 |
| Audio Ads | 300 x 250px | TAG (In-Stream Vídeo) |  | VAST 2.0 |
| Widget Vídeo | 380 x 115px | Tracking (Only Clicks) |  |  |
| Slide Principal | 780 x 430px | Não aceita Tracking/TAG |  |  |
| Patricínio Player |  | Não aceita Tracking/TAG |  |  |
| Envelopamento de Sessão |  | Não aceita Tracking/TAG |  |  |
| Branded Channel + Playlists |  | Não aceita Tracking/TAG |  |  |
| Destaques nas Notícias |  | Não aceita Tracking/TAG |  |  |
| Quadro de Stories Patrocinado |  | Não aceita Tracking/TAG |  |  |
| Post Patrocinado |  | Não aceita Tracking/TAG |  |  |
| Push Notification | 500 x 500px | Não aceita Tracking/TAG |  |  |

## Super Interessante

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| 728x90 | 728x90 | TAG (In-Banner) |  |  |
| 300x250 | 300x250 | TAG (In-Banner) |  |  |
| 320x100 | 320x100 | TAG (In-Banner) |  |  |
| 320x50 | 320x50 | TAG (In-Banner) |  |  |
| 300x600 | 300x600 | TAG (In-Banner) |  |  |

## Teads

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Display (peça feita pela Teads) |  | Tracking (Impressions and Clicks) |  |  |
| Vídeo (peça feita pela Teads) |  | Tracking Vídeo (In-Stream Vídeo Tracking) |  |  |
| Native | formato produzido por eles | Tracking (Impressions and Clicks) |  |  |
| Display ( Inread scroller) | 700x394 | TAG (In-Banner) |  |  |
| Video |  | TAG (In-Stream Vídeo) |  | VPAID |

## Terra

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| SMS |  | Tracking (Only Clicks) |  |  |
| SMS |  | Tracking (Only Clicks) |  |  |
| Formatos IAB |  | TAG (In-Banner) |  |  |
| Homeday | 520x924 | Tracking (Impressions and Clicks) |  |  |
| Flouter | 970x250 ou 1260x400 / 320x250 | Tracking (Impressions and Clicks) |  |  |
| Vídeo |  | TAG (In-Stream Vídeo) |  | VAST/VPAID |

## Twitch

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Vídeo |  | TAG (In-Stream Vídeo) |  | VAST 3.0 |

## Twitter

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Promoted Trends | Hashtag promovida de até 16 caracteres; · Descrição até 30 caracteres | Tracking (Impressions and Clicks) |  |  |
| First View | Até 280 caracteres · Imagens: Você pode incluir até quatro imagens em cada tweet. · Formato: São aceitos os formatos JPEG, GIF e PNG. · Tamanho: · Post com imagem: 600 x 335 px (16:9) ou 1200 x 1200 px (1:1). · Post com link e imagem: 800 x 418 px (1.91:1) ou 800 x 800 px (1:1). · Vídeos: · Formatos: MP4 e MOV · Duração: Até 15 segundos · Tamanho: ideal 30MB · Resolução: · Mínima: 720 x 1280 · Máxima: 1920 x 1200 ou 1200 x 1900. | Tracking (Impressions and Clicks) |  |  |
| Spotlight Takeover e diária | Mídia: imagem ou vídeo de até 3min · Proporção: 16:9 (para imagem ou vídeo) · Tamanho do arquivo: 15 MB para video · O criativo deve ser enviado no formato de Darkpost. | Tracking (Impressions and Clicks) |  |  |
| Brand mission |  | Tracking (Impressions and Clicks) |  |  |

## Uber

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Vídeo |  | Tracking (Impressions and Clicks) |  |  |
| Vídeo |  | Tracking (Impressions and Clicks) |  |  |
| Display - Dispatch | 975x861 | Tracking (Impressions and Clicks) |  |  |
| Display - En route | 420x420 | Tracking (Impressions and Clicks) |  |  |
| Display - On trip | 1146x393 | Tracking (Impressions and Clicks) |  |  |

## UOL

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Cutting Edge + Viewport | 1190x250 | Tracking (Impressions and Clicks) |  |  |
| Cutting Edge (sem expansão) | 1190x250 | TAG (In-Banner) |  |  |
| Cutting Edge (com expansão) | Retraído: 1190x250 Expandido(opcional): 1190x460/ Mobile: 336x450 e 300x450 | Tracking (Impressions and Clicks) |  |  |

## Verve

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| 300x600 | 300x600 | TAG (In-Banner) |  |  |
| 320x100 | 320x100 | TAG (In-Banner) |  |  |
| 320x50 | 320x50 | TAG (In-Banner) |  |  |
| 300x50 | 300x50 | TAG (In-Banner) |  |  |
| 970x250 | 970x250 | TAG (In-Banner) |  |  |
| 320x480 | 320x480 | TAG (In-Banner) |  |  |
| 350x250 | 350x250 | TAG (In-Banner) |  |  |
| 300x250 | 300x250 | TAG (In-Banner) |  |  |
| 728x90 | 728x90 | TAG (In-Banner) |  |  |
| 320x320 | 320x320 | TAG (In-Banner) |  |  |
| 160x600 | 160x600 | TAG (In-Banner) |  |  |
| Vídeo |  | TAG (In-Stream Vídeo) |  | VAST/VPAID |

## Vivo Ads

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Video |  | Tracking (Impressions and Clicks) |  |  |

## Waze

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Takeover Premium |  | Não aceita Tracking/TAG |  |  |
| In-app Pins, Takeovers |  | Não aceita Tracking/TAG |  |  |

## Weach

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| IAB | 300X250, 320X100, 320X50, 320X480, 250,250, 300X600, 728X90, 970X250 | Tracking (Only Clicks) |  |  |

## Webmotors

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
|  | 1920x320 | Tracking (Impressions and Clicks) |  |  |
|  | 560x280 | Tracking (Impressions and Clicks) |  |  |

## XT Media

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
|  | 300 x 250px | TAG (In-Banner) |  |  |
|  | 728 x 90px | TAG (In-Banner) |  |  |
|  | 160 x 600px | TAG (In-Banner) |  |  |
|  | 300 x 600px | TAG (In-Banner) |  |  |
|  | 400 x 300px | TAG (In-Banner) |  |  |
|  | 320 x 50px | TAG (In-Banner) |  |  |
|  | 300 x 50px | TAG (In-Banner) |  |  |
|  | 970 x 90px | TAG (In-Banner) |  |  |
|  | 970 x 250px | TAG (In-Banner) |  |  |
| Vídeo |  | TAG (In-Stream Vídeo) |  | VAST/VPAID |

## ZAP Media

| Formato | Dimensão | Tracking | Quartis | VAST |
|---|---|---|---|---|
| Direct Message Card | 640x640 | Tracking (Only Clicks) |  |  |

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
- [Pinterest Business, Add third-party and dynamic tracking to your ads](https://help.pinterest.com/en/business/article/third-party-and-dynamic-tracking)
- [Campaign Manager 360 Help, X ads](https://support.google.com/campaignmanager/answer/6390228)
- [X Business, Creative ad specifications](https://help.x.com/en/business-and-advertising/creative-ad-specifications)
- [CM360 Help, click IDs de terceiros na URL de destino](https://support.google.com/campaignmanager/answer/16742554)
- [Reddit Ads, third-party measurement (cópia da ajuda)](https://papaya-kheer-4b8a70.netlify.app/advertise/campaign-setup/third-party-measurement)
- [Microsoft Learn, click tracking (Invest)](https://learn.microsoft.com/en-us/xandr/invest/click-tracking)
- [Microsoft Learn, impression e click trackers (Invest)](https://learn.microsoft.com/en-us/xandr/invest/working-with-impression-and-click-trackers)
- [Microsoft Learn, inserção automática de macros](https://learn.microsoft.com/en-us/xandr/monetize/auto-macro-insertion)
- [CM360 Help, integração com The Trade Desk](https://support.google.com/campaignmanager/answer/15639560)
- [Amazon Ads, Twitch First Impression Takeover](https://advertising.amazon.com/resources/ad-specs/twitch/first-impression)
- [Twitch Advertising, First Impression Takeover](https://twitchadvertising.tv/ad-products/first-impression-takeover/)
- [Amazon Ads, Twitch Stream Display Ads](https://advertising.amazon.com/en-ca/resources/ad-specs/twitch/stream-display-ads)
- [Disney Advertising, Disney+ automação e medição (out/2023)](https://press.disneyadvertising.com/disney+-expands-advertising-automation-and-measurement-capabilities,-10-months-after-successful-avod-launch)
- [Planilha de specs de publishers do Innovid, compartilhada pela agência (dez/2026), material interno](https://docs.google.com/spreadsheets/d/1jLQW_auMaVPMKsut8B2bUGgAZEGvRyTo-pX3hDd1e9M/edit?gid=0)
