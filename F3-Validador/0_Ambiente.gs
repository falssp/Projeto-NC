// ============================================================
// NC Tool | F3 — Validator — AMBIENTE (carrega primeiro)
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
    rotulo:      'Corp (Original)',
    logSheetId:  '1fAQfNJ-UkDfhCHZ2GYcxDWpsAojg7z0VglQHeXtAfSo',
    dictId:      '17vc4UfMz-o2Oz0unAnJlErhHd_2n34tvlFxFnPgTIok',
    email:       'felipe.lima@stormx.com.br',
    usuarioSeed: ['USR001','Felipe','Lima','felipe.lima@stormx.com.br','Admin','Usuário corp']
  },
  pessoal: {
    rotulo:      'Pessoal (Backup)',
    logSheetId:  '1Dthsg7TWuYfQi-QU1yCkRJEhFdXKQ3I1wNO5Y90CCEQ',
    dictId:      '17vc4UfMz-o2Oz0unAnJlErhHd_2n34tvlFxFnPgTIok',
    email:       'falssp@gmail.com',
    usuarioSeed: ['U001','Felipe','Lima','falssp@gmail.com','Dev','Usuário pessoal']
  }
}[AMBIENTE];
var AMBIENTE_ENV = AMBIENTE === 'corp' ? 'corp' : 'pes';   // valor devolvido em "env" pelo Web App
