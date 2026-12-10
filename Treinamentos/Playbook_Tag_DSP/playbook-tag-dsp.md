# Playbook — Tag de ad server rejeitada em DSP/plataforma (caso Amazon DSP)

Documento interno. Players identificados apenas de forma genérica: IN/FT (ad server de terceiros), DoubleVerify (DV), agência. Sem cliente, marca, campanha ou IDs.

## 1. Caso de referência
- Tag de vídeo VAST 30s do ad server IN/FT, com wrapper DV, rejeitada pela Amazon DSP (domínios de verificação não aprovados).
- Tentativa 1: tag sem wrapper + contador DV separado → exigiu nova linha de ADP e ajuste de macros/pipes.
- Tentativa 2: tag S2S com contador separado no campo de terceiros → rejeitada (DV confirmou a macro S2S; ad server confirmou a homologação).
- Tag com wrapper, sem contador separado → aprovada.
- Explicação oficial do CS do ad server: a homologação Amazon exige código customizado; a estrutura padrão de publisher não funciona na Amazon DSP, então as linhas são recriadas com a Amazon como publisher. Domínio aprovado: vfw.amazon-adsystem.com; o domínio padrão da DV é rejeitado. Efeito colateral: as linhas Amazon passam a vir via API com outra identificação, o que pode afetar o processamento de dados do time de analytics.

### Etapa do verificador (atualização)
- A geração da tag no portal do DV falhou três vezes porque o ID da campanha do ad server não estava vinculado à campanha criada no portal. O Account Manager do DV fez um resync e o fluxo seguiu.
- O DV confirmou que a tag S2S correta é a hospedada no domínio da DSP: a URL deve começar com o domínio da DSP, e não com domínios genéricos (tps, cdn).
- A tag de vídeo envelopada foi confirmada pelo DV. A tag de display também foi confirmada no dia seguinte: contém a macro S2S da DSP, embora o domínio dela seja diferente do padrão do vídeo. Conclusão prática: o critério é a macro S2S da DSP, e o prefixo da URL pode variar por formato; na dúvida, pedir a confirmação do verificador por formato.

## 2. Perguntas em aberto (respostas honestas)
**O CM360 evitaria?** Provavelmente reduziria o risco, mas não está provado.
- A Amazon lista o CM360 como ad server aprovado (exige cachebuster). O IN/FT também consta como aprovado.
- A Amazon diz suportar verificação de terceiros via S2S em criativos hospedados em ad server de terceiros. Outra nota da mesma página restringe verificação em campanhas de audiência custom a criativos hospedados na própria Amazon DSP. Os dois textos precisam ser validados com a Amazon para o caso real.
- Nenhuma evidência de que DV S2S sobre tag de CM360 na Amazon DSP funcione sem atrito. Tratar como hipótese a testar.

**Causa raiz?** Segundo o CS do ad server: estrutura de publisher padrão incompatível com a homologação Amazon (exige customização). A rejeição do wrapper DV decorre do domínio de verificação não aprovado. Causa raiz confirmada pelo fornecedor, não por teste independente.

**Quem "errou"?** Ninguém de forma clara. O gap foi de pré-validação: a restrição só apareceu na veiculação. Não havia checklist por DSP exigido antes do trafficking.

## 3. Checklist antes de traffickar em DSP nova (ou pouco usada)
1. Consultar a lista de ad servers/verificadores aprovados da plataforma.
2. Perguntar ao suporte da DSP: wrapper de verificação é aceito? Qual domínio? Há restrição por tipo de audiência?
3. Perguntar ao ad server: precisa de estrutura/publisher customizado para esta DSP? Impacto em API, nomenclatura e dados?
4. Pedir ao verificador a tag específica da DSP (S2S), não a padrão, e conferir a URL: deve apontar para o domínio da DSP, não para domínios genéricos.
5. Confirmar que o ID da campanha está vinculado no portal do verificador. Se a geração falhar, pedir resync ao Account Manager.
6. Testar 1 criativo de cada formato (display, vídeo, CTV) antes de gerar todas as linhas.
7. Alinhar com analytics se a identificação das linhas muda.
8. Registrar prazo de homologação no cronograma (pedir com antecedência).

## 4. Por DSP: tabela viva
| DSP/Plataforma | Ad server aceito | Verificação | Restrições conhecidas | Última validação |
|---|---|---|---|---|
| Amazon DSP | CM360, IN/FT (com customização) | DV/IAS/Adloox via S2S | domínio aprovado próprio; estrutura de publisher custom | 2026-12 |
| X | CM360 (única tag de impressão de terceiros aceita) | — | IN/FT rejeitados | confirmar |

## 5. Uso
Documento para ser mantido pela operação e levado a futuras conversas com clientes e agências, independente de quem opera o ad server. Atualizar a tabela a cada novo caso.
