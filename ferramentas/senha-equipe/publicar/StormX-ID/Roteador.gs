/* Um só doGet/doPost para os dois gravadores (antes havia dois de cada no projeto, e só um valia).
   Os dois links publicados continuam os mesmos. */
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action === 'ping') return gidGet_(e);
  var bloqueio = senhaBloqueio_(e); if (bloqueio) return bloqueio;
  if (p.tab) return ansGet_(e);                 // Ad Name Sync: CSV da aba
  if (p.action) return gidGet_(e);              // Gerador: contadores
  // sem parâmetro os dois eram usados: devolve abas + contadores juntos
  var junto = JSON.parse(gidGet_(e).getContent());
  junto.tabs = JSON.parse(ansGet_(e).getContent()).tabs;
  return jsonOut(junto);
}

function doPost(e) {
  var bloqueio = senhaBloqueio_(e); if (bloqueio) return bloqueio;
  var p = {};
  try { p = JSON.parse(e.postData.contents); } catch (x) {}
  if (p._get) return doGet({ parameter: Object.assign(p._get, { senha: p.senha }) });  // leitura com senha
  return (p.tab && p.updates) ? ansPost_(e) : gidPost_(e);
}
