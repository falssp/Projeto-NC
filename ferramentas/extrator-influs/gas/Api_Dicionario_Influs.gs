/**
 * API somente-leitura do Dicionário de Influs — usada pelo Extrator de Influs (standalone).
 *
 * Projeto Apps Script VINCULADO à planilha do Dicionário (Extensões → Apps Script).
 * Lê todas as abas de ano (2024, 2025, 2026...) e devolve só os links já cadastrados.
 * Não grava nada. Não exige o F4.
 *
 * Publicar: Implantar → Nova implantação → Tipo "App da Web"
 *           Executar como: Eu · Quem pode acessar: Qualquer pessoa
 *
 * Endpoints:
 *   GET  ?action=ping
 *   GET  ?action=status                    → { ok, abas: [{aba, linhas}], total }
 *   GET  ?action=list                      → { ok, total, links: [...] }
 *   POST {action:'checkDicDuplicatas', itens:[{h,f,d}]} → { ok, duplicatas: [...], detalhes: [{item, aba, linha}] }
 */

const COL_REDE = 4;      // D  (Rede social)
const COL_HANDLE = 6;    // F  (Influencer Handle)
const COL_LINK = 8;      // H  (Link)
const PRIMEIRA_LINHA = 3; // cabeçalho na linha 2; os dados começam na linha 3 (o original grava os novos cadastros ali)
const PRIMEIRO_ANO = 2026; // 2024 e 2025 têm outro layout: sem Handle (F) e sem Link (H); o handle sai do Perfil (E)

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || '';
  try {
    if (action === 'ping') return _out({ ok: true, planilha: SpreadsheetApp.getActive().getName() });
    if (action === 'status') {
      const b = _carregar();
      return _out({ ok: true, total: b.links.length, abas: b.abas });
    }
    if (action === 'list') {
      const base = _carregar();
      return _out({ ok: true, total: base.links.length, links: base.links });
    }
    return _out({ ok: false, error: 'Ação inválida. Use ?action=ping ou ?action=list.' });
  } catch (err) {
    return _out({ ok: false, error: err.message });
  }
}

function doPost(e) {
  try {
    const p = JSON.parse(e.postData.contents);
    if (p.action !== 'checkDicDuplicatas') return _out({ ok: false, error: 'Ação inválida.' });
    const itens = p.itens || (p.links || []).map(function (l) { return { h: l, f: '', d: '' }; });
    const base = _carregar();
    const vistos = {}, duplicatas = [], detalhes = [];
    itens.forEach(function (it) {
      const h = _canon(it.h);
      const f = String(it.f || '').trim().toLowerCase();
      const d = String(it.d || '').trim().toLowerCase();
      const kh = h ? 'h:' + h : null;
      const kfd = (f && d) ? 'fd:' + f + '|' + d : null;
      const chave = kh || kfd;
      if (!chave || vistos[chave]) return;
      vistos[chave] = true;
      const achou = (kh && base.chaves[kh]) || (kfd && base.chaves[kfd]);
      if (achou) { duplicatas.push(it.h || it.f); detalhes.push({ item: it.h || it.f, aba: achou.aba, linha: achou.linha }); }
    });
    return _out({ ok: true, duplicatas: duplicatas, detalhes: detalhes });
  } catch (err) {
    return _out({ ok: false, error: err.message });
  }
}

/* Lê todas as abas cujo nome é um ano (4 dígitos) */
function _carregar() {
  const ss = SpreadsheetApp.getActive();
  const links = [], chaves = {}, abas = [];
  ss.getSheets().forEach(function (sh) {
    if (!/^\d{4}$/.test(sh.getName())) return;
    const n = sh.getLastRow() - PRIMEIRA_LINHA + 1;
    if (n < 1) return;
    const nomeAba = sh.getName();
    const antiga = parseInt(nomeAba, 10) < PRIMEIRO_ANO;
    const v = sh.getRange(PRIMEIRA_LINHA, COL_REDE, n, COL_LINK - COL_REDE + 1).getValues();
    abas.push({ aba: nomeAba, linhas: n });
    v.forEach(function (r, i) {
      const pos = { aba: nomeAba, linha: PRIMEIRA_LINHA + i };
      const rede = String(r[0] || '').trim();
      // abas antigas: Perfil (E) sem pontuação, igual ao original; não têm coluna de link
      const handle = antiga
        ? String(r[1] || '').replace(/[^A-Za-z0-9]/g, '')
        : String(r[COL_HANDLE - COL_REDE] || '').trim();
      const link = antiga ? '' : String(r[COL_LINK - COL_REDE] || '').trim();
      if (link) { links.push(link); chaves['h:' + _canon(link)] = chaves['h:' + _canon(link)] || pos; }
      if (handle && rede) chaves['fd:' + handle.toLowerCase() + '|' + rede.toLowerCase()] = chaves['fd:' + handle.toLowerCase() + '|' + rede.toLowerCase()] || pos;
    });
  });
  return { links: links, chaves: chaves, abas: abas };
}

function _canon(url) {
  return String(url || '').trim().toLowerCase()
    .replace(/^https?:\/\/(www\.)?/, '')
    .replace(/[?#].*$/, '')
    .replace(/\/+$/, '');
}

function _out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
