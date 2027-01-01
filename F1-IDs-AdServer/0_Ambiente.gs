// ============================================================
// NC Tool | F1 — IDs AdServer — AMBIENTE (carrega primeiro)
// Código único para os dois ambientes: corp = oficial · pessoal = backup.
// ============================================================
/* Ordem de detecção: propriedade de script AMBIENTE ('corp'|'pessoal'),
   depois a planilha à qual o script está vinculado, depois o dono do script
   (@stormx.com.br = corp). Sem nenhum dado, cai em corp. */
function _ambienteNome_() {
  try {
    var p = PropertiesService.getScriptProperties().getProperty('AMBIENTE');
    if (p === 'corp' || p === 'pessoal') return p;
  } catch (e) {}
  try {
    var id = SpreadsheetApp.getActiveSpreadsheet().getId();
    if (id === '1VBaExPGHOVYxpTyzJymrb8RuWWe34_9WBE0aC3slETU') return 'corp';
    if (id === '1vGM_se-b1rechwv91WnSw-SW2XQFJ4DN4FPWqrEMkq8') return 'pessoal';
  } catch (e) {}
  var email = '';
  try { email = Session.getEffectiveUser().getEmail() || ''; } catch (e) {}
  return (email && !/@stormx\.com\.br$/i.test(email)) ? 'pessoal' : 'corp';
}
var AMBIENTE = _ambienteNome_();

var AMB = {
  corp: {
    sheetId:     '1VBaExPGHOVYxpTyzJymrb8RuWWe34_9WBE0aC3slETU',
    aprovadoPor: 'carolina.dobner@stormx.com.br',
    usuarios: [
      ['carolina.dobner', 'Carolina', 'Dobner',  'carolina.dobner@stormx.com.br', 'Admin',    'Ativo'],
      ['aline.calderan',  'Aline',    'Calderan', 'aline.calderan@stormx.com.br',  'Admin',    'Ativo'],
      ['felipe.lima',     'Felipe',   'Lima',     'felipe.lima@stormx.com.br',     'Dev',      'Ativo'],
      ['tiago.santos',    'Tiago',    'Santos',   'tiago.santos@stormx.com.br',    'Gerente',  'Ativo'],
      ['marcos.santos',   'Marcos',   'Santos',   'marcos.santos@stormx.com.br',   'Operador', 'Ativo'],
      ['joao.braga',      'Joao',     'Braga',    'joao.braga@stormx.com.br',      'Operador', 'Ativo']
    ]
  },
  pessoal: {
    sheetId:     '1vGM_se-b1rechwv91WnSw-SW2XQFJ4DN4FPWqrEMkq8',
    aprovadoPor: 'admin@empresa.com.br',
    usuarios: [
      ['', '', '', 'admin1@empresa.com.br',    'Admin',    'Ativo'],
      ['', '', '', 'admin2@empresa.com.br',    'Admin',    'Ativo'],
      ['', '', '', 'dev@empresa.com.br',       'Dev',      'Ativo'],
      ['', '', '', 'gerente@empresa.com.br',   'Gerente',  'Ativo'],
      ['', '', '', 'operador1@empresa.com.br', 'Operador', 'Ativo'],
      ['', '', '', 'operador2@empresa.com.br', 'Operador', 'Ativo']
    ]
  }
}[AMBIENTE];
var AMBIENTE_ENV = AMBIENTE === 'corp' ? 'corp' : 'pes';   // valor devolvido em "env" pelo Web App
