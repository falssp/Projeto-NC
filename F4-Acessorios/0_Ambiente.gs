// ============================================================
// NC Tool | Unilever BR x Grasp — F4 — AMBIENTE (carrega primeiro)
// Código único para os dois ambientes: corp = oficial · pessoal = backup.
// ============================================================
/* ─── AMBIENTE (corp = oficial · pessoal = backup) ───
   Detecta pelo dono do script (@stormx.com.br = corp). Para forçar, defina a
   propriedade de script AMBIENTE = 'corp' ou 'pessoal'. */
function _ambienteNome_() {
  try {
    var p = PropertiesService.getScriptProperties().getProperty('AMBIENTE');
    if (p === 'corp' || p === 'pessoal') return p;
  } catch (e) {}
  var email = '';
  try { email = Session.getEffectiveUser().getEmail() || ''; } catch (e) {}
  // sem e-mail (alguns gatilhos simples) cai em corp; no pessoal prefira definir a propriedade AMBIENTE
  return (email && !/@stormx\.com\.br$/i.test(email)) ? 'pessoal' : 'corp';
}
var AMBIENTE = _ambienteNome_();

var AMB = {
  corp: {
    principalId: '1K3wO3b8BOOQldtHv7pBtOubmhoidoZBI0Y8yk4_UnmI',   // planilha principal (dicionário, histórico, exportador, influencer, validador)
    minhaId:     '1WZf3wiiZYoMqr7XH5UlUpzHggIwUTQE0JlTlhLr-46o',
    chefeId:     '1kcW8wlRXFua9RV24BI7c7FqbsMN-90ywxq7VCmQoQXI',
    dicId:       '1fWfXCc030JTV6_eEg6dPi1SZf8ecBr7d3WEnOnmSBGg',   // Dicionário de Influs (Google Sheets, oficial)
    token:       '9ba40c66efec04b4f348282400f98cdbeb8ece88a735ab67'
  },
  pessoal: {
    principalId: '16OdPmc-SeqXn1VefT0xRsIQJ-LdICRfUZnahsARuw4w',
    minhaId:     '16OdPmc-SeqXn1VefT0xRsIQJ-LdICRfUZnahsARuw4w',
    chefeId:     '17reFaVIatWRvNa-KpnLPsFUEV8WnxrNC2fsEHO5lU6s',
    dicId:       '1fbM3XJfe212P8i-iFaUkbb0tom4FN6kp02ReT8tUoZA',   // Dicionário de Influs (cópia/backup — espelha o corp)
    token:       '3ac945c58610c4889b8e8c6c73af89adbb15af2738dbbae5'
  }
}[AMBIENTE];
