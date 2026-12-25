<!-- nav:start -->
[Projeto-NC](../../../README.md) / [F2-Gerador](../../README.md) / [web](../README.md) / **config** · [⬆ Voltar](../README.md)
<!-- nav:end -->

# Config · F2 Gerador Web

Arquivos de configuração JSON por plataforma para o frontend do gerador.

## Arquivos de ambiente

| Arquivo | Descrição |
|---------|-----------|
| `env.corp.json` | Configurações do ambiente Corp (GAS URL, Planilha) |
| `env.pes.json` | Configurações do ambiente Pessoal (GAS URL, Planilha) |

## Configs por plataforma

> **Para incluir uma plataforma nova:** criar `config/{id}.json` e adicionar o `id` em `platforms.json`. Não há mais lista fixa no `engine.js`; o `sync-audit` avisa (🔴) se um JSON ficar fora do `platforms.json`.

| Arquivo | Plataforma |
|---------|-----------|
| `amazon-dsp.json` | Amazon DSP |
| `compra-direta.json` | Compra Direta |
| `dv360-prog.json` | DV360 Programático |
| `dv360-td.json` | DV360 Targeted Display |
| `dv360-yt-auction.json` | DV360 YouTube Auction |
| `dv360-yt-reserva.json` | DV360 YouTube Reserva |
| `flashtalking.json` | Flashtalking |
| `google-others.json` | Google Others |
| `google-pmax.json` | Google Performance Max |
| `google-search.json` | Google Search |
| `google-video.json` | Google Video |
| `lists.json` | Listas globais compartilhadas |
| `platforms.json` | **Lista única de plataformas** do F2 (ids e ordem da sidebar) |
| `meta.json` | Meta (Facebook/Instagram) |
| `pinterest.json` | Pinterest |
| `tiktok.json` | TikTok |
| `twitter.json` | Twitter / X |
| `twitter-amplify.json` | Twitter / X Amplify |

<!-- links:start -->
---
## Navegação

### Arquivos

<details>
<summary>Ver os 19 arquivos</summary>

- [amazon-dsp.json](amazon-dsp.json)
- [compra-direta.json](compra-direta.json)
- [dv360-prog.json](dv360-prog.json)
- [dv360-td.json](dv360-td.json)
- [dv360-yt-auction.json](dv360-yt-auction.json)
- [dv360-yt-reserva.json](dv360-yt-reserva.json)
- [env.corp.json](env.corp.json)
- [env.pes.json](env.pes.json)
- [flashtalking.json](flashtalking.json)
- [google-others.json](google-others.json)
- [google-pmax.json](google-pmax.json)
- [google-search.json](google-search.json)
- [google-video.json](google-video.json)
- [lists.json](lists.json)
- [meta.json](meta.json)
- [pinterest.json](pinterest.json)
- [tiktok.json](tiktok.json)
- [twitter-amplify.json](twitter-amplify.json)
- [twitter.json](twitter.json)

</details>
<!-- links:end -->
