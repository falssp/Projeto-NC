# Rotina de atualização da Biblioteca de Formatos

Regra do projeto: sempre complementar, nunca substituir.

Mensalmente (tarefa agendada) ou sob demanda:
1. Conferir por busca na web o que mudou nas plataformas já listadas (novos países, encerramentos, renomeações, novos formatos e specs).
2. Adicionar plataformas e formatos novos em lote, com país e observação por país; onde não houver certeza, usar "—" e "verificar".
3. Rodar a validação (14 campos por linha, sem duplicatas, todo código de país com nome) e testar a página.
4. Subir a versão no rodapé, commitar e publicar.

Ao corrigir um dado antigo, manter a linha e ajustar a observação ou o país, citando a fonte no campo de spec quando houver.

## Automação (independente do Claude)
O workflow `.github/workflows/biblioteca-formatos.yml` roda no GitHub:
- a cada push no `index.html`: valida a estrutura (`scripts/check.js`);
- todo dia 1 do mês (21h17 de Brasília): valida, verifica os links de spec e abre uma Issue "Revisão mensal" com o relatório e o checklist;
- manualmente: aba Actions, "Run workflow".
Para rodar local: `node ferramentas/biblioteca-formatos/scripts/check.js --links`.

## Enriquecimento assistido por IA (opcional, abre PR)
O workflow `.github/workflows/biblioteca-enriquecer.yml` roda `scripts/enrich-propose.js`:
toda segunda (03h17 BRT) ou na mão (aba Actions → Run workflow). Ele usa uma IA
com busca na web para propor formatos novos / specs atualizadas de fontes oficiais
e abre um **Pull Request** com as propostas (resumo em `PROPOSTAS.md`). Não comita
na main — a revisão humana no PR é a trava de qualidade.

Requisitos:
- Secret `ANTHROPIC_API_KEY` no repositório (Settings → Secrets and variables → Actions).
- Opcional: variable `ANTHROPIC_MODEL` (padrão `claude-sonnet-5-6`).
- Settings → Actions → General → "Allow GitHub Actions to create and approve pull requests" ligado.

Regras aplicadas pelo script: toda proposta precisa de spec_url de fonte oficial;
só usa códigos de país já existentes (ou BR/GLOBAL); 14 campos validados; sem duplicatas.
