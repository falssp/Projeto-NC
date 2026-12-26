/* Senha da equipe: confere ANTES de qualquer leitura ou gravação.
   Sem a propriedade de script SENHA_EQUIPE, nada é bloqueado. A senha nunca vai para o Git. */
function senhaBloqueio_(e) {
  var certa = PropertiesService.getScriptProperties().getProperty('SENHA_EQUIPE');
  if (!certa) return null;
  var dada = (e && e.parameter && e.parameter.senha) || '';
  if (!dada && e && e.postData) { try { dada = JSON.parse(e.postData.contents).senha || ''; } catch (x) {} }
  if (dada === certa) return null;
  return ContentService
    .createTextOutput(JSON.stringify({ ok: false, error: 'SENHA_EQUIPE: senha da equipe ausente ou incorreta' }))
    .setMimeType(ContentService.MimeType.JSON);
}
