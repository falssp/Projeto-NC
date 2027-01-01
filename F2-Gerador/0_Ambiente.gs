// ============================================================
// NC Tool | Unilever BR x Grasp — F2 — AMBIENTE (carrega primeiro)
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
  corp:    { spreadsheetId: '1_6SEjmDdYvSkxoLwLLpqORitM-QxX5flBpF8LoSX8Lc', rotulo: 'CORP (felipe.lima@stormx.com.br)' },
  pessoal: { spreadsheetId: '1fOPF6JLH29rY15Obb-QC88jVGuR1t0c4wuB4SyDmqyc', rotulo: 'PESSOAL (falssp@gmail.com)' }
}[AMBIENTE];
var AMBIENTE_ENV = AMBIENTE === 'corp' ? 'corp' : 'pes';   // valor devolvido em "env" pelo Web App
