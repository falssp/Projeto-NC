# Roteiro — Playbook: tag aprovada no ad server, rejeitada na DSP

Material interno. Players só de forma genérica: IN/FT, DoubleVerify (DV), agência. Duração sugerida: 10 a 15 minutos.

## Slide 1 — Capa
Hoje é um caso que pode acontecer em qualquer DSP nova: a tag passa no ad server e é rejeitada na plataforma. Vamos ver o caso, a causa, o que não sabemos e o que fazer antes da próxima.

## Slide 2 — O problema
A tag funciona e passa nos testes internos. A DSP rejeita ao subir o criativo, e o wrapper de verificação costuma ser o gatilho. O problema aparece perto do início da campanha, com retrabalho de linhas, macros, pipes e impacto em analytics.
[Momento leve, se a sala estiver receptiva: "virou batata quente — cada um confirma que o seu lado está certo e passa a bola pro outro, até alguém ter a paciência de isolar o problema." Sorria e volte ao ponto.]

## Slide 3 — O caso
Quatro tentativas. Vídeo VAST 30s do IN/FT com wrapper DV: rejeitado por domínio de verificação não aprovado. Sem wrapper e com contador DV separado: retrabalho. S2S com contador separado: rejeitado, embora DV e ad server tenham confirmado que estava correto. Wrapper sem contador separado: aprovado.

## Slide 4 — Causa raiz
Segundo o CS do ad server: a homologação da DSP exige código customizado; a estrutura padrão de publisher não funciona; as linhas são recriadas com a DSP como publisher; o domínio aprovado é o da DSP e o da DV é rejeitado. Efeito colateral: linhas via API com outra identificação, possível impacto no processamento de analytics. Deixe claro que é a explicação do fornecedor, não um teste nosso. Ninguém errou de forma clara; faltou pré-validação.

## Slide 5 — O que ainda não sabemos
O CM360 evitaria? É hipótese. A DSP lista o CM360 e o IN/FT como aprovados e diz aceitar verificação S2S em ad server de terceiros. Mas há uma nota restringindo verificação em audiência custom a criativos hospedados na própria DSP, e não há evidência de que DV S2S sobre CM360 funcione sem atrito. Validar com a DSP no caso real.

## Slide 6 — Checklist pré-trafficking
Oito itens: lista de aprovados; perguntas à DSP (wrapper, domínio, restrição por audiência); perguntas ao ad server (estrutura customizada, API, nomenclatura); tag S2S específica do verificador, conferindo que a URL aponta para o domínio da DSP; ID da campanha vinculado no portal do verificador (se falhar, pedir resync); teste de um criativo por formato antes de gerar tudo; alinhamento com analytics; prazo de homologação no cronograma.

## Slide 7 — Tabela por DSP
Documento vivo. Amazon DSP e X preenchidas; o resto a confirmar. Cada caso novo vira uma linha.

## Slide 8 — Próximos passos
Usar o checklist, registrar rejeições na tabela, pedir homologação com antecedência. Com fornecedores: levar o CM360 como opção a testar, sem prometer, e pedir confirmação por escrito.
