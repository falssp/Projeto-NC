#!/usr/bin/env node
// StormX – CM360xFT-IN Training Deck — visual RM_STORMX_ADP
// Layout: bold title + teal subtitle + teal separator + STORMX logo top-right
// Cards: num accent + white title + teal divider + muted body + footer copyright

const pptxgen = require('pptxgenjs');
const { applyTheme } = require('/root/.claude/skills/synced/3a4d2f51-5c81-4d0e-81d7-9f12ac9f437c_5075b268-172f-418b-8522-01c276930bdf/pptx/scripts/apply_theme.js');
const path = require('path');

const OUT = path.join(__dirname, 'StormX_-_CM360xFTIN_v01.pptx');

// ─── Colors ──────────────────────────────────────────────────────────────────
const C = {
  bg:      '0D0D14',
  bg2:     '12121C',
  bg3:     '1A1A28',
  surface: '1E1E2E',
  border:  '2A2A3E',
  teal:    '4FE0C8',
  blue:    '3FB6FF',
  violet:  'A35CFF',
  yellow:  'EBFF24',
  red:     'FF5758',
  green:   '4ADE80',
  white:   'F7F7F4',
  muted:   'CFCBE0',
  dim:     '7A7898',
};

const THEME = {
  name: 'StormXDark',
  headFontFace: 'Calibri',
  bodyFontFace: 'Calibri',
  colors: {
    dk1: C.white,   lt1: C.bg,
    dk2: C.muted,   lt2: C.bg2,
    accent1: C.teal,  accent2: C.blue,  accent3: C.violet,
    accent4: C.yellow, accent5: C.red,  accent6: C.green,
    hlink: C.blue,  folHlink: C.violet,
  },
};

// ─── Instance ────────────────────────────────────────────────────────────────
const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9';  // 10" × 5.625"
pres.author  = 'StormX Data & Tech';
pres.company = 'StormX Data &amp; Tech';
pres.subject = 'CM360 x Floodlight – Treinamento Interno';
pres.title   = 'StormX – CM360xFT-IN v01';

const W = 10, H = 5.625;

// ─── Asset paths ─────────────────────────────────────────────────────────────
const LOGO       = path.join(__dirname, 'stormx_logo_footer.png');
const BG_COVER   = path.join(__dirname, 'bg_cover.png');
const BG_CONTENT = path.join(__dirname, 'bg_content.png');
const BG_SECTION = path.join(__dirname, 'bg_section.jpg');

// ─── Layout masters ──────────────────────────────────────────────────────────
pres.defineSlideMaster({ title: 'COVER',   background: { path: BG_COVER },   objects: [] });
pres.defineSlideMaster({ title: 'DIVIDER', background: { path: BG_SECTION }, objects: [] });
pres.defineSlideMaster({ title: 'CONTENT', background: { path: BG_CONTENT }, objects: [] });

// ─── Helpers ─────────────────────────────────────────────────────────────────
function addSlide(masterName, secTitle) {
  return pres.addSlide({ masterName, sectionTitle: secTitle });
}

function rect(sl, x, y, w, h, fill, opts={}) {
  sl.addShape(pres.ShapeType.rect, { x, y, w, h, fill:{color:fill}, line:{color:fill}, ...opts });
}

function txt(sl, text, x, y, w, h, opts={}) {
  sl.addText(text, { x, y, w, h, isTextBox:true, fontFace:'Calibri', margin:0, ...opts });
}

function card(sl, x, y, w, h, fill=C.surface) {
  sl.addShape(pres.ShapeType.roundRect, { x, y, w, h, fill:{color:fill}, line:{color:C.border,pt:1}, rectRadius:0.1 });
}

function pill(sl, label, x, y, color, w=1.4) {
  sl.addShape(pres.ShapeType.roundRect, { x, y, w, h:0.3, fill:{color:'1A1A28'}, line:{color:color,pt:1.5}, rectRadius:0.15 });
  txt(sl, label, x, y, w, 0.3, { color:color, fontSize:9.5, bold:true, align:'center', valign:'middle' });
}

// Standard content page header (matches RM style)
// Big bold title on left, teal subtitle below, teal accent line above title, STORMX logo top-right
function pageHeader(sl, titleText, subtitleText, logoPath) {
  // Teal accent bar above title
  rect(sl, 0.42, 0.28, 0.5, 0.05, C.teal);
  // Big bold title
  txt(sl, titleText, 0.42, 0.35, 8.0, 0.75, { color:C.white, fontSize:34, bold:true, lineSpacingMultiple:1.1 });
  // Teal subtitle
  txt(sl, subtitleText, 0.42, 1.08, 8.0, 0.32, { color:C.teal, fontSize:13 });
  // Thin separator line
  rect(sl, 0.42, 1.44, 9.16, 0.02, C.border);
  // STORMX logo top-right
  try {
    sl.addImage({ path: logoPath, x: 8.8, y: 0.08, w: 1.0, h: 0.3 });
  } catch(e) {
    txt(sl, 'STORMX', 8.65, 0.1, 1.2, 0.3, { color:C.white, fontSize:9, bold:true });
  }
}

// Copyright footer (bottom-left, matches "All rights reserved to Stormx @2026 // Digital Forward")
function copyright(sl) {
  txt(sl, 'All rights reserved to Stormx @2026 // Digital Forward', 0.42, 5.3, 6, 0.22, { color:C.dim, fontSize:7.5 });
}

// Dica / alert banner at bottom
function tipBanner(sl, label, text, color=C.teal, iconText='⚡') {
  card(sl, 0.42, 4.78, 9.16, 0.62, C.surface);
  // icon
  txt(sl, iconText, 0.6, 4.84, 0.35, 0.35, { color:color, fontSize:13, bold:true });
  // label bold
  txt(sl, label, 1.0, 4.84, 1.1, 0.26, { color:color, fontSize:9.5, bold:true });
  // text
  txt(sl, text, 2.1, 4.84, 7.3, 0.5, { color:C.muted, fontSize:9.5, lineSpacingMultiple:1.3 });
}

// Section divider slide
function sectionDivider(secTitle, num, titleText, subtitleText) {
  pres.addSection({ title: secTitle });
  const sl = addSlide('DIVIDER', secTitle);
  txt(sl, num, 0.4, 0.9, 1.8, 2.2, { color:'3A2060', fontSize:140, bold:true, valign:'top' });
  txt(sl, 'SEÇÃO', 2.4, 1.3, 3, 0.35, { color:C.muted, fontSize:11, bold:true, charSpacing:3 });
  txt(sl, titleText, 2.4, 1.65, 7.1, 1.4, { color:C.white, fontSize:42, bold:true, lineSpacingMultiple:1.15 });
  if (subtitleText) txt(sl, subtitleText, 2.4, 3.1, 7.0, 0.45, { color:C.teal, fontSize:15 });
  try { sl.addImage({ path: LOGO, x: 8.8, y: 0.08, w: 1.0, h: 0.3 }); } catch(e) {}
  return sl;
}

// Numbered card: big accent number, bold white title, teal divider line, muted body
function numCard(sl, x, y, w, h, num, numColor, titleText, bodyText) {
  card(sl, x, y, w, h);
  txt(sl, String(num).padStart(2,'0'), x+0.18, y+0.14, 1.0, 0.52, { color:numColor, fontSize:28, bold:true });
  txt(sl, titleText, x+0.18, y+0.68, w-0.36, 0.34, { color:C.white, fontSize:11, bold:true, lineSpacingMultiple:1.1 });
  rect(sl, x+0.18, y+1.06, w-0.36, 0.025, C.border);
  txt(sl, bodyText, x+0.18, y+1.13, w-0.36, h-1.42, { color:C.muted, fontSize:9, lineSpacingMultiple:1.2 });
}

// Info card with colored header block (like slide-08: Roxo/Amarelo/Azul/Cinza)
function headerCard(sl, x, y, w, h, headerText, headerBg, titleText, bodyText) {
  card(sl, x, y, w, h);
  // Header block
  sl.addShape(pres.ShapeType.roundRect, { x, y, w, h:0.65, fill:{color:headerBg}, line:{color:headerBg,pt:0}, rectRadius:0.1 });
  rect(sl, x, y+0.45, w, 0.2, headerBg); // fill bottom of header to merge with card
  txt(sl, headerText, x, y+0.1, w, 0.45, { color:C.white, fontSize:13, bold:true, align:'center', valign:'middle' });
  // Title below header
  txt(sl, titleText, x+0.18, y+0.78, w-0.36, 0.3, { color:C.white, fontSize:10, bold:true });
  rect(sl, x+0.18, y+1.13, w-0.36, 0.025, C.border);
  txt(sl, bodyText, x+0.18, y+1.22, w-0.36, h-1.4, { color:C.muted, fontSize:9, lineSpacingMultiple:1.2 });
}

// Role card with icon+title (like slide-14: Midia / Stormx AdOps / Unilever Global)
function roleCard(sl, x, y, w, h, iconText, iconColor, titleText, bullets) {
  card(sl, x, y, w, h);
  txt(sl, iconText, x+0.2, y+0.2, 0.55, 0.55, { fontSize:20, color:iconColor });
  txt(sl, titleText, x+0.2, y+0.78, w-0.4, 0.36, { color:iconColor, fontSize:14, bold:true });
  rect(sl, x+0.2, y+1.2, w-0.4, 0.025, C.border);
  bullets.forEach((b, i) => {
    txt(sl, '• ' + b, x+0.2, y+1.28+i*0.36, w-0.4, 0.33, { color:C.muted, fontSize:9.5, lineSpacingMultiple:1.2 });
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 01 — CAPA
// ─────────────────────────────────────────────────────────────────────────────
pres.addSection({ title: 'Capa' });
{
  const sl = addSlide('COVER', 'Capa');
  // Left text block (bottom-right of slide, matching RM cover style)
  txt(sl, 'CM360', 4.8, 3.3, 5.0, 0.95, { color:C.teal, fontSize:52, bold:true });
  txt(sl, 'x Floodlight', 4.8, 4.2, 5.0, 0.6, { color:C.white, fontSize:32, bold:true });
  txt(sl, 'StormX Data & Tech', 4.8, 4.88, 4.8, 0.3, { color:C.muted, fontSize:11 });
  try { sl.addImage({ path: LOGO, x: 8.8, y: 0.08, w: 1.0, h: 0.3 }); } catch(e) {}
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 02 — AGENDA
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = addSlide('CONTENT', 'Capa');
  pageHeader(sl, 'Agenda', 'O que vamos cobrir hoje', LOGO);

  const items = [
    { num:'01', label:'Contexto de mercado',          color:C.teal },
    { num:'02', label:'O que é o CM360',              color:C.blue },
    { num:'03', label:'CM360 vs FT / Innovid',        color:C.violet },
    { num:'04', label:'O ecossistema GMP',            color:C.yellow },
    { num:'05', label:'Stacks e perfis de operação',  color:C.teal },
    { num:'06', label:'Como a StormX implementa',     color:C.green },
  ];

  const cols = 3, cw = 2.9, ch = 1.45, gx = 0.2, gy = 0.18;
  const startX = 0.42, startY = 1.6;

  items.forEach((item, i) => {
    const col = i % cols, row = Math.floor(i / cols);
    const x = startX + col*(cw+gx), y = startY + row*(ch+gy);
    card(sl, x, y, cw, ch);
    txt(sl, item.num, x+0.18, y+0.12, 0.6, 0.42, { color:item.color, fontSize:22, bold:true });
    txt(sl, item.label, x+0.18, y+0.62, cw-0.36, 0.55, { color:C.white, fontSize:12, bold:true, lineSpacingMultiple:1.3 });
  });

  copyright(sl);
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 03 — QUEM SOMOS
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = addSlide('CONTENT', 'Capa');
  pageHeader(sl, 'StormX Data & Tech', 'Especialistas GMP no Brasil', LOGO);

  // 4 stat cards
  const stats = [
    { val:'15+',  label:'Anos de AdOps',     sub:'experiência acumulada da equipe', color:C.teal },
    { val:'GMP',  label:'Stack Completo',    sub:'CM360 · DV360 · SA360 · GA4', color:C.blue },
    { val:'BR',   label:'Foco Local',        sub:'mercado brasileiro, compliance LGPD', color:C.violet },
    { val:'30d',  label:'Go-live Garantido', sub:'do diagnóstico ao primeiro relatório', color:C.yellow },
  ];
  const sw=2.1, sh=1.1, sgx=0.17, sY=1.6;
  stats.forEach((s, i) => {
    const sx=0.42+i*(sw+sgx);
    card(sl, sx, sY, sw, sh);
    rect(sl, sx, sY, sw, 0.07, s.color);
    txt(sl, s.val, sx+0.12, sY+0.1, sw-0.24, 0.42, { color:s.color, fontSize:22, bold:true });
    txt(sl, s.label, sx+0.12, sY+0.56, sw-0.24, 0.26, { color:C.white, fontSize:9.5, bold:true });
    txt(sl, s.sub, sx+0.12, sY+0.82, sw-0.24, 0.22, { color:C.muted, fontSize:8.5 });
  });

  // 3 pillar cards
  const pilares = [
    { title:'Implementação CM360', body:'Configuração de conta, hierarquia de anunciantes, Floodlight tags e integrações DV360/Google Ads — do zero ao produção em 30 dias.', color:C.teal },
    { title:'Taxonomia & Ad Server', body:'Estrutura de nomenclatura padronizada, templates de naming convention e validação automatizada de ad names.', color:C.blue },
    { title:'Treinamento & Capacitação', body:'Certificação de equipes no GMP, formação de operadores CM360/DV360 e suporte técnico continuado pós-implementação.', color:C.violet },
  ];
  const pw=2.9, ph=1.55, pgx=0.18, pY=2.85;
  pilares.forEach((p, i) => {
    const px=0.42+i*(pw+pgx);
    card(sl, px, pY, pw, ph);
    rect(sl, px, pY, pw, 0.06, p.color);
    txt(sl, p.title, px+0.15, pY+0.12, pw-0.3, 0.28, { color:p.color, fontSize:10, bold:true });
    rect(sl, px+0.15, pY+0.46, pw-0.3, 0.025, C.border);
    txt(sl, p.body, px+0.15, pY+0.54, pw-0.3, 0.92, { color:C.muted, fontSize:9, lineSpacingMultiple:1.2 });
  });

  copyright(sl);
}

// ─────────────────────────────────────────────────────────────────────────────
// SEÇÃO 01 — CONTEXTO DE MERCADO
// ─────────────────────────────────────────────────────────────────────────────
sectionDivider('Contexto', '01', 'Contexto de mercado',
  'Por que o ad server importa mais do que nunca');

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 05 — A PERGUNTA QUE NINGUÉM FAZ
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = addSlide('CONTENT', 'Contexto');
  pageHeader(sl, 'A pergunta que ninguém faz', 'Contexto de mercado', LOGO);

  const cards = [
    { num:1, color:C.red, title:'Relatórios que não conversam', body:'Display, Search e Social cada um com seu próprio número — sem cruzamento entre canais.' },
    { num:2, color:C.red, title:'Pagando 3x pela mesma conversão', body:'Cada plataforma reivindica o crédito. Você paga o custo de três e conta um resultado.' },
    { num:3, color:C.red, title:'Dados que não são seus', body:'Sem ad server próprio, o histórico fica na plataforma. Troca de agência = zero de continuidade.' },
  ];

  const cw=2.9, ch=2.68, gx=0.17, startX=0.42, startY=1.6;
  cards.forEach((c, i) => {
    numCard(sl, startX+i*(cw+gx), startY, cw, ch, c.num, c.color, c.title, c.body);
  });

  tipBanner(sl, 'Insight', 'Seus relatórios mostram resultados. Mas o que eles escondem? Essa pergunta custa caro quando não é feita.', C.yellow, '💡');
  copyright(sl);
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 06 — DEDUPLICAÇÃO NA PRÁTICA
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = addSlide('CONTENT', 'Contexto');
  pageHeader(sl, 'O mesmo cliente, contado três vezes', 'Deduplicação na prática', LOGO);

  // Channel cards (3 sources)
  const channels = [
    { label:'Display', conv:'300', cpa:'R$83',  color:C.blue },
    { label:'Search',  conv:'280', cpa:'R$71',  color:C.violet },
    { label:'Social',  conv:'150', cpa:'R$133', color:C.yellow },
  ];
  const cw=2.1, ch=1.6, startX=0.42, y=1.62;
  channels.forEach((ch2, i) => {
    const x = startX + i*(cw+0.15);
    card(sl, x, y, cw, ch);
    txt(sl, ch2.label, x+0.12, y+0.1, cw-0.24, 0.26, { color:ch2.color, fontSize:11, bold:true });
    txt(sl, ch2.conv, x+0.12, y+0.4, cw-0.24, 0.55, { color:C.white, fontSize:32, bold:true });
    txt(sl, 'conversões reivindicadas', x+0.12, y+0.98, cw-0.24, 0.26, { color:C.muted, fontSize:9 });
    txt(sl, `CPA ${ch2.cpa}`, x+0.12, y+1.28, cw-0.24, 0.26, { color:C.muted, fontSize:9 });
  });

  txt(sl, '→', 7.0, 2.1, 0.5, 0.5, { color:C.dim, fontSize:22, bold:true });

  // CM360 real
  card(sl, 7.55, y, 2.05, ch);
  sl.addShape(pres.ShapeType.roundRect, { x:7.55, y:y, w:2.05, h:ch, fill:{color:'0D0D14'}, line:{color:C.teal,pt:2}, rectRadius:0.1 });
  txt(sl, 'CM360 Real', 7.67, y+0.1, 1.85, 0.26, { color:C.teal, fontSize:11, bold:true });
  txt(sl, '310', 7.67, y+0.4, 1.85, 0.55, { color:C.white, fontSize:32, bold:true });
  txt(sl, 'conversões únicas reais', 7.67, y+0.98, 1.85, 0.26, { color:C.muted, fontSize:9 });
  txt(sl, 'CPA R$161', 7.67, y+1.28, 1.85, 0.26, { color:C.muted, fontSize:9 });

  // Insight cards bottom
  const inY = 3.42;
  card(sl, 0.42, inY, 4.5, 1.0);
  rect(sl, 0.42, inY, 4.5, 0.07, C.red);
  txt(sl, '⚠  Sem deduplicação', 0.6, inY+0.12, 4.0, 0.28, { color:C.red, fontSize:11, bold:true });
  txt(sl, '730 conversões "somadas"  ·  CPA R$85 aparente (errado)', 0.6, inY+0.46, 4.1, 0.45, { color:C.muted, fontSize:10 });

  card(sl, 5.08, inY, 4.5, 1.0);
  rect(sl, 5.08, inY, 4.5, 0.07, C.teal);
  txt(sl, '✓  Com CM360', 5.26, inY+0.12, 4.0, 0.28, { color:C.teal, fontSize:11, bold:true });
  txt(sl, '310 conversões reais  ·  CPA R$161 confiável (decisão correta)', 5.26, inY+0.46, 4.1, 0.45, { color:C.muted, fontSize:10 });

  copyright(sl);
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 07 — O QUE É O CM360
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = addSlide('CONTENT', 'Contexto');
  pageHeader(sl, 'O que é o CM360', 'Contexto de mercado', LOGO);

  // Left col: list
  txt(sl, 'O que registra', 0.42, 1.6, 4.0, 0.28, { color:C.teal, fontSize:10.5, bold:true });
  const items = [
    'Impressões e cliques de cada canal',
    'Conversões deduplicadas (Floodlight)',
    'View-through e click-through',
    'Cross-device e cross-channel paths',
    'Dados de frequência e alcance unificado',
  ];
  items.forEach((item, i) => {
    txt(sl, `• ${item}`, 0.42, 1.92+i*0.4, 4.2, 0.37, { color:C.muted, fontSize:10, lineSpacingMultiple:1.2 });
  });

  // Right col: 3 cards
  const rcards = [
    { title:'Floodlight', body:'Tag própria que captura conversões em qualquer canal, sem depender da plataforma.', color:C.teal },
    { title:'Relatório unificado', body:'Um único painel com Display, Search e Social — sem planilhas coladas.', color:C.blue },
    { title:'Dados do anunciante', body:'A conta é do anunciante. Troca de agência não perde histórico.', color:C.violet },
  ];
  const rx=4.75, rcw=4.85, rch=1.05, rgy=0.17;
  rcards.forEach((c, i) => {
    const ry=1.6+i*(rch+rgy);
    card(sl, rx, ry, rcw, rch);
    rect(sl, rx, ry, rcw, 0.06, c.color);
    txt(sl, c.title, rx+0.18, ry+0.12, rcw-0.36, 0.26, { color:c.color, fontSize:10.5, bold:true });
    rect(sl, rx+0.18, ry+0.44, rcw-0.36, 0.025, C.border);
    txt(sl, c.body, rx+0.18, ry+0.52, rcw-0.36, 0.44, { color:C.muted, fontSize:9, lineSpacingMultiple:1.2 });
  });

  copyright(sl);
}

// ─────────────────────────────────────────────────────────────────────────────
// SEÇÃO 02 — CM360 VS FLASHTALKING / INNOVID
// ─────────────────────────────────────────────────────────────────────────────
sectionDivider('CM360 vs FT/Innovid', '02', 'CM360 vs Flashtalking / Innovid',
  'Quando usar cada um — e o que você perde sem CM360');

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 09 — FT/INNOVID CONTEXTO
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = addSlide('CONTENT', 'CM360 vs FT/Innovid');
  pageHeader(sl, 'Flashtalking e Innovid', 'CM360 vs Flashtalking / Innovid', LOGO);

  // Left: 2 info cards
  const infoCards = [
    { title:'Mesma empresa', body:'Em 2023 Publicis adquiriu a Flashtalking. Innovid permanece independente mas com foco em CTV/streaming.', color:C.blue },
    { title:'Forte em CTV / DOOH', body:'Ambas cresceram em connected TV e mídia digital-out-of-home — território onde o CM360 ainda é secundário.', color:C.violet },
  ];
  const lw=4.3, lch=1.35, lgy=0.28;
  infoCards.forEach((c, i) => {
    const ly=1.6+i*(lch+lgy);
    card(sl, 0.42, ly, lw, lch);
    rect(sl, 0.42, ly, lw, 0.06, c.color);
    txt(sl, c.title, 0.6, ly+0.12, lw-0.36, 0.26, { color:c.color, fontSize:10.5, bold:true });
    rect(sl, 0.6, ly+0.44, lw-0.36, 0.025, C.border);
    txt(sl, c.body, 0.6, ly+0.52, lw-0.36, 0.76, { color:C.muted, fontSize:9, lineSpacingMultiple:1.25 });
  });

  // Right: 3 warning cards
  const warnings = [
    { label:'X (Twitter): CM360 exclusivo', body:'X confirmou à Omnicom: "a única tag de impressão de terceiros aceita é a do Google Campaign Manager 360." FT e Innovid são rejeitados.', color:C.red },
    { label:'Pinterest: carrossel sem contador', body:'Formato Carrossel não suporta tags de terceiros no nível de anúncio. Tracking fica agregado, não por criativo.', color:C.red },
    { label:'Sem Floodlight nativo', body:'Sem a tag CM360, DV360 e SA360 perdem os sinais de bidding mais ricos. Listas de remarketing e otimização de lances ficam cegas.', color:C.red },
  ];
  const rw=4.85, rch=1.1, rgy=0.22, rx=4.75;
  warnings.forEach((w, i) => {
    const ry=1.6+i*(rch+rgy);
    card(sl, rx, ry, rw, rch);
    rect(sl, rx, ry, rw, 0.06, w.color);
    txt(sl, '✗  '+w.label, rx+0.18, ry+0.12, rw-0.36, 0.28, { color:w.color, fontSize:9.5, bold:true });
    rect(sl, rx+0.18, ry+0.46, rw-0.36, 0.025, C.border);
    txt(sl, w.body, rx+0.18, ry+0.53, rw-0.36, 0.49, { color:C.muted, fontSize:8.5, lineSpacingMultiple:1.2 });
  });

  copyright(sl);
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 10 — CASO REAL: KWAI × FT/INNOVID
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = addSlide('CONTENT', 'CM360 vs FT/Innovid');
  pageHeader(sl, 'Caso real: Kwai × FT/Innovid', 'Discrepância de dados na prática', LOGO);

  // Context banner
  card(sl, 0.42, 1.6, 9.16, 0.62);
  rect(sl, 0.42, 1.6, 9.16, 0.07, C.violet);
  txt(sl, 'Campanha ativa no Kwai (formato EyeMax-Flow, in-feed video 10s) com contadores Innovid/FT implementados pela equipe de mídia.', 0.6, 1.72, 8.8, 0.42, { color:C.muted, fontSize:9.5, lineSpacingMultiple:1.4 });

  // 4 number cards
  const numCards = [
    { label:'FT · Ads Requested', val:'17.387.809', sub:'soma 3 placements', color:C.red },
    { label:'Kwai · Impressões', val:'14.573.933', sub:'plataforma de mídia', color:C.teal },
    { label:'Discrepância', val:'+19,3%', sub:'FT acima do Kwai', color:C.yellow },
    { label:'FT · Cliques', val:'830.483', sub:'igual ao Kwai — campo correto', color:C.blue },
  ];
  const nw=2.1, nh=1.1, ngx=0.17, nY=2.4;
  numCards.forEach((n, i) => {
    const nx=0.42+i*(nw+ngx);
    card(sl, nx, nY, nw, nh);
    rect(sl, nx, nY, nw, 0.07, n.color);
    txt(sl, n.val, nx+0.12, nY+0.12, nw-0.24, 0.42, { color:n.color, fontSize:19, bold:true });
    txt(sl, n.label, nx+0.12, nY+0.56, nw-0.24, 0.26, { color:C.white, fontSize:9.5, bold:true });
    txt(sl, n.sub, nx+0.12, nY+0.82, nw-0.24, 0.22, { color:C.muted, fontSize:8.5 });
  });

  // 2 diagnosis cards
  const diags = [
    { title:'Por que a FT conta mais', body:'FT/Innovid registra a impressão no momento do ad request (servidor). O Kwai só conta após renderização no app. Em scroll rápido, parte dos ads nunca aparece na tela — mas a FT já contabilizou.', color:C.red },
    { title:'O que o CM360 resolve', body:'Com Floodlight como counter, o dado vem de uma única fonte agnóstica — independente de o ad server ser Kwai, Meta ou qualquer DSP. Sem dupla contagem, sem reconciliação manual.', color:C.teal },
  ];
  const dw=4.4, dh=1.3, dY=3.65;
  diags.forEach((d, i) => {
    const dx=0.42+i*(dw+0.2);
    card(sl, dx, dY, dw, dh);
    rect(sl, dx, dY, dw, 0.07, d.color);
    txt(sl, d.title, dx+0.18, dY+0.14, dw-0.36, 0.28, { color:d.color, fontSize:10.5, bold:true });
    rect(sl, dx+0.18, dY+0.48, dw-0.36, 0.025, C.border);
    txt(sl, d.body, dx+0.18, dY+0.56, dw-0.36, 0.65, { color:C.muted, fontSize:9, lineSpacingMultiple:1.35 });
  });

  copyright(sl);
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 11 — X (TWITTER) CM360 EXCLUSIVO
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = addSlide('CONTENT', 'CM360 vs FT/Innovid');
  pageHeader(sl, 'X (Twitter): único ad server aceito', 'CM360 vs Flashtalking / Innovid', LOGO);

  // Context banner
  card(sl, 0.42, 1.6, 9.16, 0.62);
  rect(sl, 0.42, 1.6, 9.16, 0.07, C.violet);
  txt(sl, 'Campanha Dove / Diná 2026 — Unilever Brasil via Omnicom / Initiative. Equipe solicita implementação de tag de impressão de terceiros na plataforma X Ads.', 0.6, 1.72, 8.8, 0.42, { color:C.muted, fontSize:9.5, lineSpacingMultiple:1.4 });

  // Quote card
  card(sl, 0.42, 2.38, 9.16, 1.08);
  rect(sl, 0.42, 2.38, 0.07, 1.08, C.yellow);
  txt(sl, '"', 0.68, 2.38, 0.5, 0.65, { color:C.yellow, fontSize:36, bold:true });
  txt(sl, 'a única tag de impressão de terceiros aceita e integrada com a nossa plataforma é a do Google Campaign Manager 360. Tags de outro ad server não são aceitas.', 1.3, 2.46, 7.9, 0.72, { color:C.white, fontSize:11, italic:true, lineSpacingMultiple:1.5 });
  // attribution removed per request

  // Impact cards
  const impacts = [
    { title:'FT e Innovid: rejeitados pela plataforma', body:'X recusa qualquer tag de ad server que não seja CM360. Se a operação usa FT/Innovid, as impressões em X ficam sem contador de terceiros — relatório cego.', color:C.red },
    { title:'CM360 como pré-requisito para X Ads', body:'Para qualquer campanha em X que precise de mensuração independente — deduplicação, Brand Safety ou relatório unificado — CM360 não é opcional. É o único caminho.', color:C.teal },
  ];
  const iw=4.4, ih=1.1, iY=3.6;
  impacts.forEach((d, i) => {
    const ix=0.42+i*(iw+0.2);
    card(sl, ix, iY, iw, ih);
    rect(sl, ix, iY, iw, 0.07, d.color);
    txt(sl, d.title, ix+0.18, iY+0.14, iw-0.36, 0.28, { color:d.color, fontSize:10, bold:true });
    rect(sl, ix+0.18, iY+0.48, iw-0.36, 0.025, C.border);
    txt(sl, d.body, ix+0.18, iY+0.56, iw-0.36, 0.46, { color:C.muted, fontSize:9.5, lineSpacingMultiple:1.3 });
  });

  copyright(sl);
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 12 — COMPARATIVO TABLE
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = addSlide('CONTENT', 'CM360 vs FT/Innovid');
  pageHeader(sl, 'Comparativo de capacidades', 'CM360 vs Flashtalking / Innovid', LOGO);

  const tableRows = [
    ['Critério',           'CM360',       'Flashtalking',   'Innovid'],
    ['X (Twitter)',        '✓',           '✗',              '✗'],
    ['Pinterest',          '✓',           '✗',              'parcial'],
    ['DV360 / SA360',      'nativo',      'limitado',       'limitado'],
    ['Floodlight',         'nativo',      '✗',              '✗'],
    ['Remarketing listas', '✓',           '✗',              '✗'],
    ['Bidding signals',    '✓',           '✗',              '✗'],
    ['Deduplicação',       '✓',           'parcial',        'parcial'],
    ['Presença BR',        'forte',       'média',          'baixa'],
    ['Conta do anunciante','✓',           '✗',              '✗'],
  ];

  const colW = [2.7, 2.1, 2.1, 2.1];
  const rowH = 0.36;
  const startX = 0.42, startY = 1.6;

  tableRows.forEach((row, ri) => {
    const y = startY + ri*rowH;
    const isHeader = ri === 0;
    const bgColor = isHeader ? C.bg3 : (ri%2===0 ? C.bg2 : C.bg);
    let x = startX;
    row.forEach((cell, ci) => {
      sl.addShape(pres.ShapeType.rect, { x, y, w:colW[ci], h:rowH, fill:{color:bgColor}, line:{color:C.border,pt:0.5} });
      let color = C.muted;
      if (isHeader) color = C.white;
      else if (ci===0) color = C.muted;
      else if (cell==='✓' || cell==='nativo' || cell==='forte') color = C.green;
      else if (cell==='✗') color = C.red;
      else if (cell==='parcial' || cell==='limitado' || cell==='média') color = C.yellow;
      else if (cell==='baixa') color = C.red;
      txt(sl, cell, x+0.1, y, colW[ci]-0.2, rowH, { color, fontSize:isHeader?10:9, bold:isHeader, valign:'middle' });
      x += colW[ci];
    });
  });

  copyright(sl);
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 13 — REGRA PRÁTICA
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = addSlide('CONTENT', 'CM360 vs FT/Innovid');
  pageHeader(sl, 'A regra prática para o mercado BR', 'CM360 vs Flashtalking / Innovid', LOGO);

  const rcards = [
    { num:1, color:C.teal, title:'Cobertura', body:'X e Pinterest só convertem com CM360. FT bloqueia ambos.' },
    { num:2, color:C.blue, title:'Integração nativa', body:'DV360 e SA360 leem Floodlight direto — sem CM360, perde o sinal de bid.' },
    { num:3, color:C.violet, title:'Dados do anunciante', body:'Com CM360, o histórico fica com você — não com a agência.' },
  ];
  const cw=2.9, ch=2.45, gx=0.27, startX=0.42, startY=1.6;
  rcards.forEach((c, i) => {
    numCard(sl, startX+i*(cw+gx), startY, cw, ch, c.num, c.color, c.title, c.body);
  });

  tipBanner(sl, 'Regra', 'Se a operação roda X, Pinterest ou depende de DV360/SA360 — CM360 é insubstituível.', C.teal, '⚡');
  copyright(sl);
}

// ─────────────────────────────────────────────────────────────────────────────
// SEÇÃO 03 — O ECOSSISTEMA GMP
// ─────────────────────────────────────────────────────────────────────────────
sectionDivider('Ecossistema GMP', '03', 'O ecossistema GMP',
  'Como CM360, DV360, SA360 e GA4 se conectam');

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 15 — DV360
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = addSlide('CONTENT', 'Ecossistema GMP');
  pageHeader(sl, 'DV360 — Display & Video 360', 'O ecossistema GMP', LOGO);

  txt(sl, 'O que acessa via CM360', 0.42, 1.6, 4.0, 0.28, { color:C.blue, fontSize:10.5, bold:true });
  const items = [
    'Inventário premium (YouTube, Gmail, Display)',
    'Audiências de remarketing Floodlight',
    'Bidding otimizado por conversão real',
    'Relatório unificado com Search',
    'Brand safety e viewability integrados',
  ];
  items.forEach((item, i) => {
    txt(sl, `• ${item}`, 0.42, 1.92+i*0.4, 4.2, 0.37, { color:C.muted, fontSize:10, lineSpacingMultiple:1.2 });
  });

  const rcards = [
    { title:'Inventário premium', body:'YouTube, Gmail, parceiros Google e DSPs de terceiros — tudo em um único lugar.', color:C.blue },
    { title:'Bidding inteligente', body:'Floodlight alimenta os algoritmos de DV360 com sinal de conversão real.', color:C.teal },
    { title:'Audiências', body:'Listas de remarketing criadas no CM360 e aplicadas diretamente no DV360.', color:C.violet },
  ];
  const rw=4.85, rch=1.05, rgy=0.17, rx=4.75;
  rcards.forEach((c, i) => {
    const ry=1.6+i*(rch+rgy);
    card(sl, rx, ry, rw, rch);
    rect(sl, rx, ry, rw, 0.06, c.color);
    txt(sl, c.title, rx+0.18, ry+0.12, rw-0.36, 0.26, { color:c.color, fontSize:10.5, bold:true });
    rect(sl, rx+0.18, ry+0.44, rw-0.36, 0.025, C.border);
    txt(sl, c.body, rx+0.18, ry+0.52, rw-0.36, 0.44, { color:C.muted, fontSize:9, lineSpacingMultiple:1.2 });
  });

  copyright(sl);
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 16 — SA360
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = addSlide('CONTENT', 'Ecossistema GMP');
  pageHeader(sl, 'SA360 — Search Ads 360', 'O ecossistema GMP', LOGO);

  txt(sl, 'O que conecta ao CM360', 0.42, 1.6, 4.0, 0.28, { color:C.violet, fontSize:10.5, bold:true });
  const items = [
    'Google Ads + Microsoft Ads em um painel',
    'Floodlight como sinal de conversão cross-canal',
    'Bidding unificado por ROAS ou CPA real',
    'Relatórios cruzados com Display (via CM360)',
    'Atribuição data-driven com sinal Floodlight',
  ];
  items.forEach((item, i) => {
    txt(sl, `• ${item}`, 0.42, 1.92+i*0.4, 4.2, 0.37, { color:C.muted, fontSize:10, lineSpacingMultiple:1.2 });
  });

  const rcards = [
    { title:'Google + Microsoft', body:'SA360 gerencia buscas em ambas as plataformas com um único workflow.', color:C.violet },
    { title:'Floodlight cross-canal', body:'O mesmo Floodlight alimenta DV360 e SA360 — sinal unificado.', color:C.teal },
    { title:'Eficiência', body:'Bidding por CPA real, não por conversões duplicadas de cada canal.', color:C.blue },
  ];
  const rw=4.85, rch=1.05, rgy=0.17, rx=4.75;
  rcards.forEach((c, i) => {
    const ry=1.6+i*(rch+rgy);
    card(sl, rx, ry, rw, rch);
    rect(sl, rx, ry, rw, 0.06, c.color);
    txt(sl, c.title, rx+0.18, ry+0.12, rw-0.36, 0.26, { color:c.color, fontSize:10.5, bold:true });
    rect(sl, rx+0.18, ry+0.44, rw-0.36, 0.025, C.border);
    txt(sl, c.body, rx+0.18, ry+0.52, rw-0.36, 0.44, { color:C.muted, fontSize:9, lineSpacingMultiple:1.2 });
  });

  copyright(sl);
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 17 — FLOODLIGHT ELO CENTRAL
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = addSlide('CONTENT', 'Ecossistema GMP');
  pageHeader(sl, 'Floodlight — o elo central do GMP', 'O ecossistema GMP', LOGO);

  const hubs = [
    { title:'CM360', body:'Registra e deduplica todas as conversões. Fonte de verdade.', color:C.teal, x:0.42 },
    { title:'DV360', body:'Recebe audiências e sinais de bid do Floodlight.', color:C.blue, x:3.62 },
    { title:'SA360', body:'Usa Floodlight para bid e atribuição em Search.', color:C.violet, x:6.82 },
  ];
  const cw=2.9, ch=1.55, y=1.6;
  hubs.forEach(h => {
    card(sl, h.x, y, cw, ch);
    rect(sl, h.x, y, cw, 0.07, h.color);
    txt(sl, h.title, h.x+0.18, y+0.15, cw-0.36, 0.34, { color:h.color, fontSize:14, bold:true });
    rect(sl, h.x+0.18, y+0.56, cw-0.36, 0.025, C.border);
    txt(sl, h.body, h.x+0.18, y+0.65, cw-0.36, 0.68, { color:C.muted, fontSize:10, lineSpacingMultiple:1.3 });
  });

  txt(sl, '→', 3.35, 2.2, 0.4, 0.4, { color:C.dim, fontSize:16, bold:true });
  txt(sl, '→', 6.55, 2.2, 0.4, 0.4, { color:C.dim, fontSize:16, bold:true });

  // GA4 card
  card(sl, 0.42, 3.48, 9.16, 1.0);
  rect(sl, 0.42, 3.48, 9.16, 0.07, C.green);
  txt(sl, 'GA4 — Google Analytics 4', 0.6, 3.6, 3, 0.3, { color:C.green, fontSize:11, bold:true });
  txt(sl, 'GA4 recebe eventos de Floodlight e fecha o loop: audiências, conversões e comportamento de site em um único sinal para todo o GMP.', 0.6, 3.92, 8.8, 0.38, { color:C.muted, fontSize:10, lineSpacingMultiple:1.3 });

  tipBanner(sl, 'Insight-chave', 'Sem Floodlight, DV360 e SA360 otimizam com base em conversões de plataforma — que podem ser duplicadas. Com Floodlight, o algoritmo recebe o sinal limpo e a performance real sobe.', C.yellow, '💡');
  copyright(sl);
}

// ─────────────────────────────────────────────────────────────────────────────
// SEÇÃO 04 — STACKS E PERFIS
// ─────────────────────────────────────────────────────────────────────────────
sectionDivider('Stacks e Perfis', '04', 'Stacks e perfis de operação',
  'Qual combinação faz sentido para cada anunciante');

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 19 — TRÊS NÍVEIS DE STACK
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = addSlide('CONTENT', 'Stacks e Perfis');
  pageHeader(sl, 'Três níveis de stack GMP', 'Stacks e perfis de operação', LOGO);

  const stacks = [
    { level:'Nível 1', label:'CM360 Solo', desc:'Tracking unificado, Floodlight e relatórios cross-canal. Ponto de partida para qualquer anunciante.', tools:'CM360', color:C.teal, badge:null },
    { level:'Nível 2', label:'CM360 + DV360', desc:'Soma o inventário premium e bidding inteligente por Display e Video. Mais adotado no mercado BR.', tools:'CM360 + DV360', color:C.blue, badge:'Mais adotado' },
    { level:'Nível 3', label:'Stack Completa', desc:'CM360 + DV360 + SA360: controle total de Display, Video e Search em um único ecossistema.', tools:'CM360 + DV360 + SA360', color:C.violet, badge:null },
  ];

  const cw=2.9, ch=3.0, gx=0.2, startX=0.42, startY=1.6;
  stacks.forEach((s, i) => {
    const x=startX+i*(cw+gx);
    card(sl, x, startY, cw, ch);
    rect(sl, x, startY, cw, 0.07, s.color);
    txt(sl, s.level, x+0.18, startY+0.15, cw-0.36, 0.28, { color:s.color, fontSize:11, bold:true });
    txt(sl, s.label, x+0.18, startY+0.48, cw-0.36, 0.38, { color:C.white, fontSize:14, bold:true });
    txt(sl, s.tools, x+0.18, startY+0.9, cw-0.36, 0.3, { color:s.color, fontSize:10 });
    rect(sl, x+0.18, startY+1.26, cw-0.36, 0.025, C.border);
    txt(sl, s.desc, x+0.18, startY+1.34, cw-0.36, 1.35, { color:C.muted, fontSize:10, lineSpacingMultiple:1.4 });
    if (s.badge) {
      sl.addShape(pres.ShapeType.roundRect, { x:x+0.18, y:startY+2.6, w:cw-0.36, h:0.28, fill:{color:s.color}, line:{color:s.color,pt:1}, rectRadius:0.1 });
      txt(sl, s.badge, x+0.18, startY+2.6, cw-0.36, 0.28, { color:'0D0D14', fontSize:9, bold:true, align:'center', valign:'middle' });
    }
  });

  copyright(sl);
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 20 — MODELO DE CONTA
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = addSlide('CONTENT', 'Stacks e Perfis');
  pageHeader(sl, 'Modelo de conta: a decisão mais importante', 'Stacks e perfis de operação', LOGO);

  const models = [
    {
      title:'✅  Conta patrocinada',
      sub:'(Recomendado)',
      items:['Conta no CNPJ do anunciante','Dados históricos ficam com o anunciante','Troca de agência sem perda de dados','Auditoria e controle independente'],
      color:C.green, x:0.42,
    },
    {
      title:'⚠   Conta independente da agência',
      sub:'(Risco)',
      items:['Dados ficam com a agência','Troca de agência = histórico zerado','Sem acesso direto ao anunciante','Sem possibilidade de auditoria'],
      color:C.red, x:5.0,
    },
  ];

  models.forEach(m => {
    const ch=3.3;
    card(sl, m.x, 1.6, 4.5, ch);
    rect(sl, m.x, 1.6, 4.5, 0.07, m.color);
    txt(sl, m.title, m.x+0.18, 1.74, 4.2, 0.32, { color:m.color, fontSize:12, bold:true });
    txt(sl, m.sub, m.x+0.18, 2.1, 4.2, 0.26, { color:C.muted, fontSize:9.5, bold:true, charSpacing:1 });
    rect(sl, m.x+0.18, 2.42, 4.14, 0.025, C.border);
    m.items.forEach((item, i) => {
      txt(sl, `• ${item}`, m.x+0.18, 2.5+i*0.42, 4.1, 0.38, { color:C.muted, fontSize:10, lineSpacingMultiple:1.3 });
    });
  });

  copyright(sl);
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 21 — PERFIS DE OPERAÇÃO
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = addSlide('CONTENT', 'Stacks e Perfis');
  pageHeader(sl, 'Perfis de operação — quem usa CM360 e por quê', 'Stacks e perfis de operação', LOGO);

  const perfis = [
    { num:1, color:C.teal,   title:'Anunciante com múltiplas agências', body:'CM360 centraliza tracking e elimina sobreposição de dados entre as agências. Relatório consolidado único.' },
    { num:2, color:C.blue,   title:'Agência buscando diferenciação',     body:'Oferecer CM360 como serviço posiciona a agência como parceira estratégica, não só executora de mídia.' },
    { num:3, color:C.violet, title:'Operação migrando in-house',         body:'CM360 garante portabilidade dos dados — histórico, audiências e relatórios ficam com o anunciante.' },
  ];

  const cw=2.9, ch=2.7, gx=0.2, startX=0.42, startY=1.6;
  perfis.forEach((p, i) => {
    numCard(sl, startX+i*(cw+gx), startY, cw, ch, p.num, p.color, p.title, p.body);
  });

  copyright(sl);
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 22 — POSICIONAMENTO STORMX
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = addSlide('CONTENT', 'Stacks e Perfis');
  pageHeader(sl, 'Posicionamento StormX no GMP', 'Stacks e perfis de operação', LOGO);

  const leftCards = [
    { title:'Especialização GMP', body:'Foco total no ecossistema Google Marketing Platform — CM360, DV360, SA360 e GA4.', color:C.teal },
    { title:'Setup correto', body:'Configuração de Floodlight, hierarquia de conta e integrações desde o início.', color:C.teal },
    { title:'Operação e estratégia', body:'Gestão do dia a dia com visão de negócio — não só execução técnica.', color:C.teal },
  ];
  const rightCards = [
    { title:'Dados como ativo', body:'Estruturamos dados para que fiquem com o anunciante — não presos na ferramenta.', color:C.blue },
    { title:'Auditoria e migração', body:'Diagnóstico de contas existentes e migração sem perda de histórico.', color:C.blue },
    { title:'Capacitação', body:'Treinamentos internos para equipes de marketing e comercial.', color:C.blue },
  ];

  const cw=4.3, ch=1.05, gy=0.17, startY=1.6;
  leftCards.forEach((c, i) => {
    card(sl, 0.42, startY+i*(ch+gy), cw, ch);
    rect(sl, 0.42, startY+i*(ch+gy), cw, 0.06, c.color);
    txt(sl, c.title, 0.6, startY+i*(ch+gy)+0.12, cw-0.36, 0.26, { color:c.color, fontSize:10.5, bold:true });
    rect(sl, 0.6, startY+i*(ch+gy)+0.44, cw-0.36, 0.025, C.border);
    txt(sl, c.body, 0.6, startY+i*(ch+gy)+0.52, cw-0.36, 0.46, { color:C.muted, fontSize:9, lineSpacingMultiple:1.2 });
  });

  rightCards.forEach((c, i) => {
    card(sl, 4.88, startY+i*(ch+gy), cw, ch);
    rect(sl, 4.88, startY+i*(ch+gy), cw, 0.06, c.color);
    txt(sl, c.title, 5.06, startY+i*(ch+gy)+0.12, cw-0.36, 0.26, { color:c.color, fontSize:10.5, bold:true });
    rect(sl, 5.06, startY+i*(ch+gy)+0.44, cw-0.36, 0.025, C.border);
    txt(sl, c.body, 5.06, startY+i*(ch+gy)+0.52, cw-0.36, 0.46, { color:C.muted, fontSize:9, lineSpacingMultiple:1.2 });
  });

  copyright(sl);
}

// ─────────────────────────────────────────────────────────────────────────────
// SEÇÃO 05 — OBJEÇÕES EXECUTIVAS
// ─────────────────────────────────────────────────────────────────────────────
sectionDivider('Objeções Executivas', '05', 'Objeções executivas',
  'As dúvidas mais comuns — com resposta');

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 24 — OBJEÇÕES: CUSTO & CONTRATO GLOBAL
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = addSlide('CONTENT', 'Objeções Executivas');
  pageHeader(sl, 'As objeções mais difíceis', 'Objeções executivas', LOGO);

  // Objeção 1
  card(sl, 0.42, 1.6, 9.16, 1.5);
  rect(sl, 0.42, 1.6, 9.16, 0.07, C.yellow);
  txt(sl, 'Q: "O CM360 é mais caro — FT/Innovid já está pago no pacote."', 0.6, 1.72, 8.8, 0.32, { color:C.yellow, fontSize:11, bold:true });
  rect(sl, 0.6, 2.1, 8.8, 0.025, C.border);
  txt(sl, 'O CPM de ad serving isolado não conta a história completa. FT/IN cobra por impressão em cada plataforma; com DV360 e Google Ads — que vocês já operam — o CM360 vem no bundle GMP, diluindo o custo marginal. Some o custo de reconciliação manual de dados entre plataformas (horas de analista), o risco de dupla contagem de conversões e a ausência de um único ponto de verdade: o TCO real costuma favorecer o CM360.', 0.6, 2.18, 8.8, 0.85, { color:C.muted, fontSize:9.5, lineSpacingMultiple:1.4 });

  // Objeção 2
  card(sl, 0.42, 3.25, 9.16, 1.5);
  rect(sl, 0.42, 3.25, 9.16, 0.07, C.violet);
  txt(sl, 'Q: "Temos contrato global com FT/Innovid — a decisão não é local."', 0.6, 3.37, 8.8, 0.32, { color:C.violet, fontSize:11, bold:true });
  rect(sl, 0.6, 3.75, 8.8, 0.025, C.border);
  txt(sl, 'Esta é a objeção mais estrutural, e honestidade é o melhor caminho: a decisão final não está na mesa do time local. O que podemos fazer agora é plantar a semente — documentar o caso técnico e financeiro, mapear os ganhos reais (caso Kwai é um exemplo concreto) e posicionar a discussão para o próximo ciclo de revisão de contratos. Uma vitória local bem documentada vira argumento global.', 0.6, 3.83, 8.8, 0.85, { color:C.muted, fontSize:9.5, lineSpacingMultiple:1.4 });

  copyright(sl);
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 25 — DIRETOR SEM PERFIL TÉCNICO
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = addSlide('CONTENT', 'Objeções Executivas');
  pageHeader(sl, 'Convencer quem decide sem saber o que é ad server', 'Objeções executivas', LOGO);

  // Contexto
  card(sl, 0.42, 1.6, 9.16, 0.62);
  rect(sl, 0.42, 1.6, 9.16, 0.07, C.red);
  txt(sl, 'O decisor tem visão de negócio, não de tecnologia. Slides técnicos não vendem — slides que mostram risco e controle, sim.', 0.6, 1.72, 8.8, 0.42, { color:C.muted, fontSize:9.5, lineSpacingMultiple:1.4 });

  const abordagens = [
    {
      num:1,
      title:'O argumento certo para esse perfil',
      body:'Evite falar de tags, impressões ou CPM. Fale em: "hoje dependemos do número que o fornecedor nos dá — sem forma de auditar". Depois mostre o caso Kwai: 19% de discrepância, R$ pagos por ads que nunca apareceram na tela. Risco financeiro é uma linguagem que qualquer diretor entende.',
      color:C.teal,
    },
    {
      num:2,
      title:'Dois slides que ele consegue reproduzir',
      body:'Prepare um one-pager para ele usar internamente: (1) "Problema: pagamos por impressões que não são entregues" com o número do caso real; (2) "Solução: fonte única de dados independente do fornecedor". Ele não precisa saber o que é CM360 — precisa conseguir explicar o problema.',
      color:C.blue,
    },
  ];

  const dw=4.4, dh=2.2, dY=2.4;
  abordagens.forEach((d, i) => {
    const dx=0.42+i*(dw+0.2);
    numCard(sl, dx, dY, dw, dh, d.num, d.color, d.title, d.body);
  });

  copyright(sl);
}

// ─────────────────────────────────────────────────────────────────────────────
// SEÇÃO 06 — COMO A STORMX IMPLEMENTA
// ─────────────────────────────────────────────────────────────────────────────
sectionDivider('Como a StormX Implementa', '06', 'Como a StormX implementa',
  'Do diagnóstico ao go-live em 30 dias');

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 27 — TIMELINE
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = addSlide('CONTENT', 'Como a StormX Implementa');
  pageHeader(sl, 'Timeline de implementação — 30 dias', 'Como a StormX implementa', LOGO);

  const steps = [
    { num:1, week:'Semanas 1–2', label:'Auditoria',    desc:'Diagnóstico de contas existentes, levantamento de Floodlights e mapeamento de integrações.', color:C.teal },
    { num:2, week:'Semana 3',    label:'Floodlights',  desc:'Implementação das tags CM360 em produção. Validação com parceiro de verificação.', color:C.blue },
    { num:3, week:'Semana 4',    label:'Capacitação',  desc:'Treinamento da equipe interna. Configuração de relatórios e dashboards.', color:C.violet },
    { num:4, week:'Go-live',     label:'Operação',     desc:'Primeira campanha rodando com CM360. Suporte StormX nas primeiras semanas.', color:C.green },
  ];

  const cw=2.1, ch=2.4, gx=0.24, startX=0.42, startY=1.6;
  steps.forEach((s, i) => {
    const x=startX+i*(cw+gx);
    card(sl, x, startY, cw, ch);
    rect(sl, x, startY, cw, 0.07, s.color);
    // Number circle
    sl.addShape(pres.ShapeType.ellipse, { x:x+(cw/2)-0.28, y:startY+0.18, w:0.56, h:0.56, fill:{color:s.color}, line:{color:s.color,pt:1} });
    txt(sl, String(s.num), x+(cw/2)-0.28, startY+0.18, 0.56, 0.56, { color:'0D0D14', fontSize:14, bold:true, align:'center', valign:'middle' });
    txt(sl, s.week,  x+0.1, startY+0.86, cw-0.2, 0.26, { color:s.color, fontSize:9, bold:true });
    txt(sl, s.label, x+0.1, startY+1.14, cw-0.2, 0.3, { color:C.white, fontSize:12, bold:true });
    rect(sl, x+0.1, startY+1.5, cw-0.2, 0.025, C.border);
    txt(sl, s.desc,  x+0.1, startY+1.58, cw-0.2, 0.62, { color:C.muted, fontSize:9, lineSpacingMultiple:1.2 });
  });

  tipBanner(sl, 'Pré-requisitos', 'Acesso ao Google Marketing Platform · Contrato de licença CM360 · Equipe técnica do anunciante ou agência parceira StormX', C.teal, '📋');
  copyright(sl);
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE 28 — FECHAMENTO
// ─────────────────────────────────────────────────────────────────────────────
{
  const sl = addSlide('COVER', 'Como a StormX Implementa');
  txt(sl, 'Próximos passos', 4.8, 2.6, 5.0, 0.35, { color:C.teal, fontSize:12, bold:true });
  txt(sl, 'Vamos começar?', 4.8, 3.0, 5.0, 0.6, { color:C.white, fontSize:28, bold:true });
  txt(sl, 'stormx.com.br', 4.8, 3.65, 5.0, 0.3, { color:C.muted, fontSize:10 });
  try { sl.addImage({ path: LOGO, x: 8.8, y: 0.08, w: 1.0, h: 0.3 }); } catch(e) {}
}

// ─────────────────────────────────────────────────────────────────────────────
// WRITE + APPLY THEME
// ─────────────────────────────────────────────────────────────────────────────
(async () => {
  await pres.writeFile({ fileName: OUT });
  console.log('PPTX written to', OUT);
  await applyTheme(OUT, THEME);
  console.log('Theme applied');
})();
