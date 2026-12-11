'use strict';
/* Builds the Welder Foundation Intake 143 daily math decks in the style of the Carpentry Intake 142 decks:
   programs/welding/intake-143/PowerPoint/Day-NN_YYYY-MM-DD_Week-N.pptx (PDFs are made from these with LibreOffice).
   Every key sequence is played on the TI-30Xa engine first. Worked examples use the drawings in wm-draw.js; every recall, mistake,
   guided, practice and check slide gets its own drawing from question-figs.cjs (drawn by deck-figs.js, never showing the answer).
   Blocks whose lesson is marked noDeck (the practice quiz and the final quiz) get no slides, and a day with no other block gets no deck.
   Run from the repo root: node source/hub/weld143/decks/build-decks.cjs [dayNumber ...] */
const fs = require('fs');
const path = require('path');
const pptxgen = require('pptxgenjs');
const ROOT = path.resolve(__dirname, '../../../..');
global.TI30 = require(path.join(ROOT, 'source/calc2/ti30.js'));
const { SCHEDULE, LESSONS } = require('./lessons.cjs');
const { renderFigs, key: figKey } = require('./render-figs.cjs');
require('./question-figs.cjs')(LESSONS);
const OUT = path.join(ROOT, 'programs/welding/intake-143/PowerPoint');
const TMP = process.env.WELD_TMP || require('os').tmpdir();
const LOGO = (() => { const f = path.join(TMP, 'weld-deck-logo.png'); if (!fs.existsSync(f)) require('child_process').execFileSync('python3', ['-c', "from PIL import Image;i=Image.open('" + path.join(ROOT, 'brand/is4s-badge-1024.png') + "');i.thumbnail((180,180));i.save('" + f + "',optimize=True)"]); return f; })();

const C = { dark: '111218', light: 'F7F8FC', white: 'FFFFFF', red: 'D2181F', deep: '940010', gold: 'FFBC00', slate: '4A4E54', line: 'D9DCE3', muted: '5B6068', panel: '2A1418' };
const W = 13.333, H = 7.5, M = 0.45;
const UNITNAME = { 0: 'Course review', 1: 'Unit 1: Whole numbers, fractions and the tape', 2: 'Unit 2: Decimals, percentages and averages', 3: 'Unit 3: Units and conversions', 4: 'Unit 4: Ratio and proportion', 5: 'Unit 5: Perimeter, area and volume', 6: 'Unit 6: Weight of steel', 7: 'Unit 7: Heat input', 8: 'Unit 8: Drawings, layout and tolerances', 9: 'Unit 9: Welding symbols', 10: 'Unit 10: Angles and bevels', 11: 'Unit 11: Triangles, construction, exponents', 12: 'Unit 12: Rigging math', 13: 'Unit 13: Costing three columns' };
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/* ---------- time ---------- */
const mins = t => { const m = /(\d+):(\d+) (AM|PM)/.exec(t); let h = +m[1] % 12; if (m[3] === 'PM') h += 12; return h * 60 + +m[2]; };
const clock = n => { let h = Math.floor(n / 60), m = n % 60, ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return h + ':' + String(m).padStart(2, '0') + ' ' + ap; };
const range = (a, b) => clock(a) + '–' + clock(b);
function segments(start, end) {
  const len = end - start, prac = len - 55, parts = [['START', 5], ['RECALL', 5], ['TEACH', 15], ['TOGETHER', 15], ['PRACTISE', prac], ['CHECK', 10], ['WRAP UP', 5]];
  let t = start; const out = {};
  parts.forEach(p => { out[p[0]] = [t, t + p[1]]; t += p[1]; });
  return out;
}

/* ---------- keys ---------- */
const show = v => String(Number(Number(v).toPrecision(10)));
function checkKeys(seq, v, where) {
  const c = new global.TI30.Calc(); c.run(seq);
  if (Math.abs(c.value() - v) > 1e-6 * Math.max(1, Math.abs(v))) throw new Error('keys ' + where + ': ' + seq + ' shows ' + c.value() + ', expected ' + v);
}

/* ---------- drawing helpers ---------- */
function frame(pres, slide, o) {
  slide.background = { color: o.darkBody ? C.dark : C.light };
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: W, h: 1.25, fill: { color: C.dark }, line: { color: C.dark } });
  slide.addText(o.kicker, { x: M, y: 0.16, w: 10.8, h: 0.3, fontFace: 'Arial', fontSize: 10, bold: true, color: C.white, charSpacing: 1, margin: 0, isTextBox: true });
  slide.addText(o.title, { x: M, y: 0.48, w: 11.0, h: 0.62, fontFace: 'Arial', fontSize: 24, bold: true, color: C.white, margin: 0, fit: 'shrink', isTextBox: true });
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 12.08, y: 0.14, w: 0.98, h: 0.98, rectRadius: 0.08, fill: { color: C.white }, line: { color: C.white } });
  slide.addImage({ path: LOGO, x: 12.12, y: 0.17, w: 0.9, h: 0.9 * 939 / 1024 * 1.0, altText: 'ACCESS Indigenous Skills4Success logo' });
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: H - 0.38, w: W, h: 0.38, fill: { color: C.dark }, line: { color: C.dark } });
  const links = [['Unit page', o.links.unit], ['Numeracy Hub', o.links.hub], ['Shape Canvas', o.links.canvas], ['Curriculum', o.links.curr]];
  links.forEach((l, i) => slide.addText([{ text: l[0], options: { hyperlink: { url: l[1], tooltip: l[0] }, color: C.white, underline: { style: 'sng' } } }],
    { x: M + i * 1.55, y: H - 0.33, w: 1.45, h: 0.28, fontFace: 'Arial', fontSize: 9, margin: 0, isTextBox: true }));
  slide.addText(o.foot, { x: 8.6, y: H - 0.33, w: 4.3, h: 0.28, fontFace: 'Arial', fontSize: 9, color: C.white, align: 'right', margin: 0, isTextBox: true });
  if (o.ref) slide.addText(o.ref, { x: M, y: H - 0.72, w: 9, h: 0.28, fontFace: 'Arial', fontSize: 10, color: o.darkBody ? 'C9CCD2' : C.muted, margin: 0, isTextBox: true });
}
const panel = (pres, s, x, y, w, h, text, o) => {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: (o && o.fill) || C.deep }, line: { color: (o && o.fill) || C.deep } });
  s.addText(text, { x: x + 0.2, y: y + 0.12, w: w - 0.4, h: h - 0.24, fontFace: 'Arial', fontSize: (o && o.size) || 20, bold: !(o && o.plain), color: (o && o.color) || C.white, valign: (o && o.valign) || 'top', fit: 'shrink', margin: 0, isTextBox: true });
};
const card = (pres, s, x, y, w, h) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.1, fill: { color: C.white }, line: { color: C.line, width: 1 }, shadow: { type: 'outer', color: '000000', opacity: 0.12, blur: 6, offset: 2, angle: 90 } });
const gold = (pres, s, x, y, w, h, text, size) => panel(pres, s, x, y, w, h, text, { fill: C.gold, color: C.dark, size: size || 16, valign: 'middle' });
function numbered(pres, s, items, x, y, w, h, cols) {
  const rows = Math.ceil(items.length / cols), gw = 0.25, cw = (w - gw * (cols - 1)) / cols, ch = (h - gw * (rows - 1)) / rows;
  items.forEach((t, i) => {
    const cx = x + (i % cols) * (cw + gw), cy = y + Math.floor(i / cols) * (ch + gw);
    card(pres, s, cx, cy, cw, ch);
    s.addShape(pres.shapes.RECTANGLE, { x: cx + 0.18, y: cy + 0.2, w: 0.36, h: 0.36, fill: { color: i % 2 ? C.gold : C.red }, line: { color: i % 2 ? C.gold : C.red } });
    s.addText(String(i + 1), { x: cx + 0.18, y: cy + 0.2, w: 0.36, h: 0.36, fontFace: 'Arial', fontSize: 14, bold: true, color: i % 2 ? C.dark : C.white, align: 'center', valign: 'middle', margin: 0, isTextBox: true });
    s.addText(t, { x: cx + 0.7, y: cy + 0.14, w: cw - 0.9, h: ch - 0.28, fontFace: 'Arial', fontSize: 20, color: C.dark, valign: 'top', fit: 'shrink', margin: 0, isTextBox: true });
  });
}
function picture(s, fig, x, y, w, h, alt) {
  if (!fig) return;
  const ar = fig.w / fig.h; let pw = w, ph = w / ar; if (ph > h) { ph = h; pw = h * ar; }
  s.addImage({ path: fig.file, x: x + (w - pw) / 2, y: y + (h - ph) / 2, w: pw, h: ph, altText: alt || 'Drawing' });
}
function keycaps(pres, s, seq, v, x, y, maxW, onGold) {
  s.addText('TI-30Xa keys', { x, y, w: 3, h: 0.28, fontFace: 'Arial', fontSize: 11, bold: true, color: C.muted, margin: 0, isTextBox: true });
  let cx = x, cy = y + 0.34;
  seq.split(/\s+/).forEach(tok => {
    const cw = 0.3 + 0.12 * tok.length;
    if (cx + cw > x + maxW) { cx = x; cy += 0.5; }
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: cy, w: cw, h: 0.42, rectRadius: 0.06, fill: { color: /^[\d.]+$/.test(tok) ? C.white : 'E9EBF0' }, line: { color: C.slate, width: 1 } });
    s.addText(tok, { x: cx, y: cy, w: cw, h: 0.42, fontFace: 'Arial', fontSize: 13, bold: true, color: C.dark, align: 'center', valign: 'middle', margin: 0, isTextBox: true });
    cx += cw + 0.08;
  });
  if (v !== undefined) {
    if (cx + 1.6 > x + maxW) { cx = x; cy += 0.5; }
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: cy, w: 0.3 + 0.13 * show(v).length + 0.4, h: 0.42, rectRadius: 0.06, fill: { color: onGold ? C.dark : C.gold }, line: { color: onGold ? C.dark : C.gold } });
    s.addText(show(v), { x: cx, y: cy, w: 0.3 + 0.13 * show(v).length + 0.4, h: 0.42, fontFace: 'Arial', fontSize: 13, bold: true, color: onGold ? C.white : C.dark, align: 'center', valign: 'middle', margin: 0, isTextBox: true });
  }
  return cy + 0.5;
}

/* ---------- one block ---------- */
function blockSlides(pres, ctx, blk, L, figs) {
  const seg = segments(blk.start, blk.end), id = blk.id, unitRef = UNITNAME[L.unit] || '';
  const k = (part) => id + '  •  ' + part + '  •  ' + range(seg[part][0], seg[part][1]) + '  •  ' + (seg[part][1] - seg[part][0]) + ' MIN TOTAL';
  const fig = spec => spec ? figs.get(figKey(spec[0], spec[1])) : null;
  const wf = fig(L.worked && L.worked.fig), tf = fig(L.together && L.together.fig) || wf;
  const add = (part, title, o) => { const s = pres.addSlide({ sectionTitle: id + ' ' + L.title }); ctx.n++; frame(pres, s, Object.assign({ kicker: k(part), title, ref: unitRef, links: ctx.links(L), foot: ctx.foot() }, o || {})); return s; };

  /* START */
  let s = add('START', L.title);
  panel(pres, s, M, 1.55, 7.3, 2.3, 'Today’s goal: ' + L.goal + '\n\nShare a time you have needed this in the shop; name the quantity and the unit.', { size: 18 });
  card(pres, s, M, 4.05, 7.3, 1.05);
  s.addText([{ text: unitRef + '\n', options: { bold: true } }, { text: 'Unit page, Numeracy Hub and the calculator keys are linked at the bottom of every slide.' }], { x: M + 0.2, y: 4.12, w: 6.9, h: 0.9, fontFace: 'Arial', fontSize: 14, color: C.dark, margin: 0, fit: 'shrink', isTextBox: true });
  gold(pres, s, M, 5.3, 7.3, 0.9, 'Have your notebook, pencil and calculator ready. Estimate. Show the method. Label units. Check the result.', 15);
  card(pres, s, 8.05, 1.55, 4.85, 4.65); picture(s, wf, 8.15, 1.65, 4.65, 4.45, L.title);
  s.addNotes('Start (5 min). Read the goal aloud. Ask two learners where they have used this in the shop. The drawing is from the worked example later in this block.');

  /* RECALL */
  s = add('RECALL', 'Recall and reconnect');
  const rf = fig(L.recall.fig), rw = rf ? 7.4 : 12.4;
  panel(pres, s, M, 1.55, rw, 1.9, L.recall.q, { size: 26, valign: 'middle' });
  gold(pres, s, M, 3.7, rw, 0.8, 'Answer on your own first. Then explain your method to the person beside you.', 16);
  if (rf) { card(pres, s, 8.1, 1.55, 4.8, 2.95); picture(s, rf, 8.2, 1.63, 4.6, 2.79, 'Drawing for the recall question'); }
  numbered(pres, s, L.teach.map(t => 'Today: ' + t[0]).concat(['Then practise and check on your own']), M, 4.75, 12.4, 1.75, 3);
  s.addNotes('Recall (5 min). Answer: ' + L.recall.a);

  /* TEACH */
  L.teach.forEach((t, i) => {
    s = add('TEACH', t[0]);
    if (i === 0) { numbered(pres, s, t[1], M, 1.55, 7.6, 4.9, 2); card(pres, s, 8.3, 1.55, 4.6, 4.9); picture(s, wf, 8.4, 1.65, 4.4, 4.7, t[0]); }
    else { card(pres, s, M, 1.55, 6.2, 4.9); picture(s, tf, M + 0.1, 1.65, 6.0, 4.7, t[0]); numbered(pres, s, t[1], 6.95, 1.55, 5.95, 4.9, 1); }
    s.addNotes('Teach. ' + t[1].join(' '));
  });

  /* WORKED */
  if (L.worked) {
    s = add('TEACH', 'Worked example: ' + L.worked.title);
    card(pres, s, M, 1.55, 6.6, 4.9);
    s.addText(L.worked.lines.map((ln, i) => ({ text: ln, options: { breakLine: i < L.worked.lines.length - 1, paraSpaceAfter: 8 } })), { x: M + 0.25, y: 1.7, w: 6.1, h: 2.4, fontFace: 'Arial', fontSize: 22, color: C.dark, valign: 'top', fit: 'shrink', margin: 0, isTextBox: true });
    if (L.worked.k) keycaps(pres, s, L.worked.k, L.worked.v, M + 0.25, 4.25, 6.1);
    card(pres, s, 7.3, 1.55, 5.6, 4.9); picture(s, wf, 7.4, 1.65, 5.4, 4.7, L.worked.title);
    s.addNotes('Worked example. ' + L.worked.lines.join('. ') + (L.worked.k ? '. Keys: ' + L.worked.k + ' shows ' + show(L.worked.v) : ''));
  }

  /* MISTAKE */
  s = add('TEACH', 'Spot the mistake. Explain the correction.');
  const mf = fig(L.mistake.fig), mw = mf ? 7.4 : 12.4;
  panel(pres, s, M, 1.55, mw, 2.0, L.mistake.q, { size: mf ? 20 : 22, valign: 'middle' });
  s.addText('Discuss the method before showing the correction.', { x: M, y: 3.7, w: mw - 0.4, h: 0.35, fontFace: 'Arial', fontSize: 14, color: C.muted, margin: 0, isTextBox: true });
  card(pres, s, M, 4.15, mw, 2.2);
  s.addText([{ text: 'Correction\n', options: { bold: true, color: C.red, fontSize: 14 } }, { text: L.mistake.a, options: { bold: true } }], { x: M + 0.25, y: 4.3, w: mw - 0.5, h: 1.9, fontFace: 'Arial', fontSize: mf ? 18 : 20, color: C.dark, valign: 'top', fit: 'shrink', margin: 0, isTextBox: true });
  if (mf) { card(pres, s, 8.1, 1.55, 4.8, 4.8); picture(s, mf, 8.2, 1.65, 4.6, 4.6, 'Drawing for the mistake'); }
  s.addNotes('Spot the mistake. Let the pairs find it before revealing. ' + L.mistake.a);

  /* TOGETHER */
  s = add('TOGETHER', 'Work together');
  panel(pres, s, M, 1.55, 12.4, 2.4, 'Work in pairs: one keys, one checks. Swap after each question. Say the unit out loud with every answer.', { size: 22, valign: 'middle' });
  gold(pres, s, M, 4.2, 12.4, 0.9, 'Estimate first. If the calculator answer is far from the estimate, find out why before moving on.', 16);
  s.addNotes('Together (15 min). Circulate. Ask each pair for their estimate first.');
  s = add('TOGETHER', 'Guided practice');
  const afig = fig(L.together.fig), tfig = fig(L.together.qfig) || afig; /* guided slide: the question drawing; compare slide: the answer drawing */
  card(pres, s, M, 1.55, tfig ? 6.4 : 12.4, 4.9);
  s.addText(L.together.q, { x: M + 0.25, y: 1.75, w: (tfig ? 6.4 : 12.4) - 0.5, h: 3.0, fontFace: 'Arial', fontSize: 24, color: C.dark, valign: 'top', fit: 'shrink', margin: 0, isTextBox: true });
  s.addText('Work with a partner. Take turns explaining the next step.', { x: M + 0.25, y: 5.8, w: 6, h: 0.4, fontFace: 'Arial', fontSize: 13, color: C.muted, margin: 0, isTextBox: true });
  if (tfig) { card(pres, s, 7.1, 1.55, 5.8, 4.9); picture(s, tfig, 7.2, 1.65, 5.6, 4.7, L.together.q); }
  s.addNotes('Guided practice. Answer: ' + L.together.a);
  s = add('TOGETHER', 'Compare your method');
  card(pres, s, M, 1.55, 12.4, 1.4);
  s.addText(L.together.q, { x: M + 0.25, y: 1.65, w: 11.9, h: 1.2, fontFace: 'Arial', fontSize: 20, color: C.dark, valign: 'middle', fit: 'shrink', margin: 0, isTextBox: true });
  const cfig = afig || tfig, gw = cfig ? 7.4 : 12.4;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: 3.2, w: gw, h: 3.1, rectRadius: 0.1, fill: { color: C.gold }, line: { color: C.gold } });
  s.addText([{ text: 'CHECK TOGETHER\n', options: { fontSize: 12, bold: true } }, { text: L.together.a, options: { fontSize: cfig ? 22 : 26, bold: true } }], { x: M + 0.25, y: 3.3, w: gw - 0.5, h: 1.4, fontFace: 'Arial', color: C.dark, valign: 'top', fit: 'shrink', margin: 0, isTextBox: true });
  if (L.together.k) keycaps(pres, s, L.together.k, L.together.v, M + 0.25, 4.85, gw - 0.5, true);
  if (cfig) { card(pres, s, 8.1, 3.2, 4.8, 3.1); picture(s, cfig, 8.2, 3.28, 4.6, 2.94, 'Drawing for the guided question'); }
  s.addNotes('Compare. ' + L.together.a + (L.together.k ? '. Keys: ' + L.together.k : ''));

  /* PRACTISE */
  s = add('PRACTISE', 'Your scheduled practice');
  panel(pres, s, M, 1.55, 12.4, 2.2, (L.mixed ? 'A mixed set from across the units. ' : '') + 'Work ' + L.practise.length + ' practice questions on paper first: the operation, the working and the unit. Then check each one on the calculator and on the unit page.', { size: 20, valign: 'middle' });
  gold(pres, s, M, 4.0, 12.4, 0.9, 'Solve on paper first; use the tools to check; correct one error with a written reason.', 16);
  s.addNotes('Practise (' + (seg.PRACTISE[1] - seg.PRACTISE[0]) + ' min). Answers are in the notes of each question slide.');
  s = add('PRACTISE', 'Practise in the unit page and the Numeracy Hub');
  numbered(pres, s, ['Open the unit page (link below). Work its practice set and its drawing: change one number and predict the result first.',
    'Open the Numeracy Hub (link below) and work three questions on today’s topic.',
    'Press Run on a key sequence: it plays on the TI-30Xa, the Sharp EL-531XT or the HP-15C. Use the one you own.'], M, 1.55, 7.4, 4.9, 1);
  card(pres, s, 8.1, 1.55, 4.8, 4.9); picture(s, tf, 8.2, 1.65, 4.6, 4.7, 'Practice drawing');
  s.addNotes('Learners open the unit page and the hub from the footer links.');
  L.practise.forEach((q, i) => {
    s = add('PRACTISE', 'Practise  |  Q' + (i + 1));
    const pf = fig(q.fig); /* each question has its own drawing: what is given, with the unknown marked ? */
    card(pres, s, M, 1.55, pf ? 7.4 : 12.4, 4.0);
    if (pf) { card(pres, s, 8.1, 1.55, 4.8, 4.0); picture(s, pf, 8.2, 1.65, 4.6, 3.8, 'Drawing for practice question ' + (i + 1)); }
    s.addText(q.q, { x: M + 0.3, y: 1.8, w: (pf ? 7.4 : 12.4) - 0.6, h: 3.5, fontFace: 'Arial', fontSize: 28, color: C.dark, valign: 'top', fit: 'shrink', margin: 0, isTextBox: true });
    s.addText('Write the operation, working and units before checking.', { x: M, y: 5.75, w: 12, h: 0.35, fontFace: 'Arial', fontSize: 13, color: C.muted, margin: 0, isTextBox: true });
    s.addNotes('Answer: ' + q.a + (q.k ? '. Keys: ' + q.k + ' shows ' + show(q.v) : ''));
  });

  /* CHECK */
  s = add('CHECK', 'Check independently');
  panel(pres, s, M, 1.55, 12.4, 2.3, 'Work ' + L.check.length + ' questions on your own. Include an estimate for each answer. Keep the worked examples closed.', { size: 22, fill: C.dark, valign: 'middle' });
  gold(pres, s, M, 4.1, 12.4, 0.9, 'Solve without the answers showing; include working, units and the rounding asked for.', 16);
  s.addNotes('Check (10 min). Collect or self-mark with the answers in the notes.');
  L.check.forEach((q, i) => {
    s = add('CHECK', 'Independent check  |  Q' + (i + 1));
    const kf = fig(q.fig);
    card(pres, s, M, 1.55, kf ? 7.4 : 12.4, 4.0);
    if (kf) { card(pres, s, 8.1, 1.55, 4.8, 4.0); picture(s, kf, 8.2, 1.65, 4.6, 3.8, 'Drawing for check question ' + (i + 1)); }
    s.addText(q.q, { x: M + 0.3, y: 1.8, w: (kf ? 7.4 : 12.4) - 0.6, h: 3.5, fontFace: 'Arial', fontSize: 28, color: C.dark, valign: 'middle', fit: 'shrink', margin: 0, isTextBox: true });
    s.addText('Answer independently. Keep worked solutions closed.', { x: M, y: 5.75, w: 12, h: 0.35, fontFace: 'Arial', fontSize: 13, color: C.muted, margin: 0, isTextBox: true });
    s.addNotes('Answer: ' + q.a + (q.k ? '. Keys: ' + q.k + ' shows ' + show(q.v) : ''));
  });

  /* WRAP UP */
  s = add('WRAP UP', 'Wrap up and choose the next step');
  numbered(pres, s, ['What did you learn today?', 'Where will you use it in the shop?', 'What will you check next time?'], M, 1.55, 12.4, 1.6, 3);
  card(pres, s, M, 3.4, 6.2, 2.9); picture(s, wf, M + 0.1, 3.5, 6.0, 2.7, 'Today’s drawing');
  gold(pres, s, 6.95, 3.4, 5.95, 2.9, 'Name the math and one other essential skill you used. Write your next practice step: the unit page or the Numeracy Hub.', 18);
  s.addNotes('Wrap up (5 min). Exit question: one learner names where they will use this.');
}

/* ---------- a whole day ---------- */
async function buildDay(dayNo, row, figs) {
  const [date, week, all] = row;
  const blocks = all.filter(b => !LESSONS[b[3]].noDeck), skipped = all.filter(b => LESSONS[b[3]].noDeck); /* quizzes get no slides */
  const d = new Date(date + 'T12:00:00Z'), dow = DAYS[d.getUTCDay()], long = MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate() + ', ' + d.getUTCFullYear();
  const dd = String(dayNo).padStart(2, '0'), name = 'Day-' + dd + '_' + date + '_Week-' + week;
  const pres = new pptxgen();
  pres.layout = 'LAYOUT_WIDE'; pres.author = 'ACCESS Indigenous Skills4Success'; pres.company = 'ACCESS Indigenous Skills4Success'; pres.title = 'Welder Foundation Intake 143, Day ' + dd + ': math';
  pres.theme = { headFontFace: 'Arial', bodyFontFace: 'Arial' };
  const ctx = { n: 0 };
  ctx.foot = () => 'Day ' + dd + '  •  ' + date + '  •  ' + String(ctx.n).padStart(2, '0');
  ctx.links = L => ({ unit: '../' + L.page, hub: '../../../../skills/numeracy/hub/index.html#' + (L.hub || 'basics'), canvas: '../../../../skills/numeracy/shape-canvas/index.html', curr: '../math-curriculum.html' });
  const lessons = blocks.map(b => LESSONS[b[3]]);
  const teachMin = blocks.reduce((a, b) => a + mins(b[1]) - mins(b[0]), 0);

  /* title */
  pres.addSection({ title: 'Day ' + dd });
  let s = pres.addSlide({ sectionTitle: 'Day ' + dd }); ctx.n++;
  s.background = { color: C.dark };
  s.addText('WELDER FOUNDATION  /  INTAKE 143', { x: M, y: 0.35, w: 8, h: 0.3, fontFace: 'Arial', fontSize: 11, bold: true, color: C.white, charSpacing: 1, margin: 0, isTextBox: true });
  s.addText('Day ' + dd + '  |  ' + dow, { x: M, y: 0.95, w: 7.5, h: 0.75, fontFace: 'Arial', fontSize: 36, bold: true, color: C.white, margin: 0, isTextBox: true });
  s.addText(long, { x: M, y: 1.7, w: 7.5, h: 0.4, fontFace: 'Arial', fontSize: 18, color: 'D9DCE3', margin: 0, isTextBox: true });
  s.addText(dd, { x: 5.6, y: 0.7, w: 2.6, h: 1.4, fontFace: 'Arial', fontSize: 80, bold: true, color: C.white, align: 'right', margin: 0, isTextBox: true });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 12.08, y: 0.3, w: 0.98, h: 0.98, rectRadius: 0.08, fill: { color: C.white }, line: { color: C.white } });
  s.addImage({ path: LOGO, x: 12.12, y: 0.33, w: 0.9, h: 0.825, altText: 'ACCESS Indigenous Skills4Success logo' });
  blocks.forEach((b, i) => {
    const y = 2.45 + i * 1.15;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y, w: 7.75, h: 0.98, rectRadius: 0.06, fill: { color: C.panel }, line: { color: C.panel } });
    s.addText([{ text: lessons[i].title + '\n', options: { bold: true, fontSize: 18 } }, { text: range(mins(b[0]), mins(b[1])) + '  •  ' + b[2] + '  •  ' + (mins(b[1]) - mins(b[0])) + ' min', options: { fontSize: 12 } }], { x: M + 0.25, y: y + 0.08, w: 7.3, h: 0.82, fontFace: 'Arial', color: C.white, valign: 'middle', margin: 0, fit: 'shrink', isTextBox: true });
  });
  const tfig = lessons[0].worked && lessons[0].worked.fig ? figs.get(figKey(lessons[0].worked.fig[0], lessons[0].worked.fig[1])) : null;
  if (tfig) { s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.6, y: 1.55, w: 4.3, h: 4.4, rectRadius: 0.1, fill: { color: C.white }, line: { color: C.white } }); picture(s, tfig, 8.7, 1.65, 4.1, 4.2, lessons[0].title); }
  s.addText('Week ' + week + '  •  ' + blocks.length + ' scheduled block' + (blocks.length > 1 ? 's' : '') + '  •  ' + teachMin + ' teaching minutes', { x: M, y: 6.25, w: 8, h: 0.35, fontFace: 'Arial', fontSize: 14, bold: true, color: C.white, margin: 0, isTextBox: true });
  s.addText('Estimate. Show the method. Label units. Check the result.', { x: M, y: 6.65, w: 8, h: 0.3, fontFace: 'Arial', fontSize: 12, color: 'D9DCE3', margin: 0, isTextBox: true });
  s.addNotes('Welder Foundation Intake 143, Day ' + dd + ', ' + dow + ' ' + long + '. Math blocks only; the rest of the day is on the program timetable.');

  /* timetable */
  s = pres.addSlide({ sectionTitle: 'Day ' + dd }); ctx.n++;
  frame(pres, s, { kicker: 'DAY ' + dd + '  /  WEEK ' + week + '  /  CLASS TIMETABLE', title: 'Today’s exact schedule', links: ctx.links(lessons[0]), foot: ctx.foot() });
  const cw = (12.4 - 0.3 * (blocks.length - 1)) / Math.max(blocks.length, 1);
  blocks.forEach((b, i) => {
    const x = M + i * (cw + 0.3), L = lessons[i];
    card(pres, s, x, 1.5, cw, 4.75);
    s.addText([{ text: range(mins(b[0]), mins(b[1])) + '  •  ' + (mins(b[1]) - mins(b[0])) + ' min\n', options: { bold: true, color: C.red, fontSize: 15 } }, { text: L.title, options: { bold: true, color: C.deep, fontSize: 14 } }], { x: x + 0.2, y: 1.6, w: cw - 0.4, h: 0.9, fontFace: 'Arial', margin: 0, fit: 'shrink', isTextBox: true });
    if (L.quiz) { s.addText('Final math quiz: ' + L.quiz.length + ' questions. Calculator allowed. Hand in at ' + clock(mins(b[1]) - 5) + '.', { x: x + 0.2, y: 2.7, w: cw - 0.4, h: 2, fontFace: 'Arial', fontSize: 16, color: C.dark, margin: 0, isTextBox: true }); return; }
    const sg = segments(mins(b[0]), mins(b[1]));
    const rows = Object.keys(sg).map(p => [{ text: range(sg[p][0], sg[p][1]), options: { fontSize: 11 } }, { text: p[0] + p.slice(1).toLowerCase(), options: { fontSize: 11, bold: true } }, { text: String(sg[p][1] - sg[p][0]), options: { fontSize: 11, align: 'right' } }]);
    s.addTable(rows, { x: x + 0.2, y: 2.6, w: cw - 0.4, colW: [(cw - 0.4) * 0.5, (cw - 0.4) * 0.35, (cw - 0.4) * 0.15], fontFace: 'Arial', color: C.dark, border: { type: 'solid', pt: 0.5, color: C.line }, rowH: 0.36 });
    s.addText(b[2] + '  •  ' + (UNITNAME[L.unit] || ''), { x: x + 0.2, y: 5.75, w: cw - 0.4, h: 0.3, fontFace: 'Arial', fontSize: 10, color: C.muted, margin: 0, isTextBox: true });
  });
  const off = skipped.map(b => LESSONS[b[3]].title + ' ' + range(mins(b[0]), mins(b[1])) + ': not in this deck').join('  •  ');
  if (blocks.length > 1) gold(pres, s, M, 6.35, 12.4, 0.45, 'Break: ' + range(mins(blocks[0][1]), mins(blocks[1][0])) + '  •  ' + (mins(blocks[1][0]) - mins(blocks[0][1])) + ' minutes  •  excluded from teaching time' + (off ? '  •  ' + off : ''), 12);
  else if (off) gold(pres, s, M, 6.35, 12.4, 0.45, off, 12);
  s.addNotes('Timetable for the math blocks today.');

  blocks.forEach((b, i) => {
    const L = lessons[i], blk = { id: b.id, start: mins(b[0]), end: mins(b[1]) };
    blk.id = b.lid;
    if (L.quiz) return quizSlides(pres, ctx, blk, L);
    pres.addSection({ title: b.lid + ' ' + L.title });
    blockSlides(pres, ctx, blk, L, figs);
    if (i < blocks.length - 1) {
      const s2 = pres.addSlide({ sectionTitle: b.lid + ' ' + L.title }); ctx.n++;
      frame(pres, s2, { kicker: 'DAY ' + dd + '  •  SCHEDULED BREAK', title: 'Break', links: ctx.links(L), foot: ctx.foot() });
      panel(pres, s2, M, 1.6, 12.4, 2.6, range(mins(b[1]), mins(blocks[i + 1][0])) + '\n\nReturn ready for: ' + lessons[i + 1].title, { size: 26, valign: 'middle' });
      s2.addText('This break is excluded from teaching minutes.', { x: M + 0.2, y: 4.5, w: 10, h: 0.4, fontFace: 'Arial', fontSize: 15, bold: true, color: C.dark, margin: 0, isTextBox: true });
      s2.addNotes('Break.');
    }
  });
  const file = path.join(OUT, name + '.pptx');
  await pres.writeFile({ fileName: file });
  return { file, name, slides: ctx.n };
}

function quizSlides(pres, ctx, blk, L) {
  pres.addSection({ title: 'Final quiz' });
  const add = (title, kicker) => { const s = pres.addSlide({ sectionTitle: 'Final quiz' }); ctx.n++; frame(pres, s, { kicker: kicker || ('FINAL MATH QUIZ  •  ' + range(blk.start, blk.end)), title, links: ctx.links(L), foot: ctx.foot() }); return s; };
  let s = add('Final math quiz: how it works');
  numbered(pres, s, ['Twenty-two questions from all thirteen units.', 'Calculator allowed. Write the operation, the working and the unit.', 'Estimate each answer first; check it against the estimate.', 'Hand in at ' + clock(blk.end - 5) + '.'], M, 1.55, 12.4, 4.6, 2);
  s.addNotes('Hand out paper. Answers are in the notes of each question slide.');
  L.quiz.forEach((q, i) => {
    s = add('Question ' + (i + 1) + ' of ' + L.quiz.length);
    card(pres, s, M, 1.55, 12.4, 4.2);
    s.addText(q.q, { x: M + 0.3, y: 1.8, w: 11.8, h: 3.7, fontFace: 'Arial', fontSize: 30, color: C.dark, valign: 'middle', fit: 'shrink', margin: 0, isTextBox: true });
    s.addText(UNITNAME[LESSONS[q.from].unit] || '', { x: M, y: 5.9, w: 10, h: 0.3, fontFace: 'Arial', fontSize: 12, color: C.muted, margin: 0, isTextBox: true });
    s.addNotes('Answer: ' + q.a + (q.k ? '. Keys: ' + q.k + ' shows ' + show(q.v) : ''));
  });
  s = add('Hand in your quiz');
  panel(pres, s, M, 1.55, 12.4, 2.4, 'Check every answer has a unit and an estimate. Hand in at ' + clock(blk.end - 5) + '.', { size: 24, valign: 'middle' });
  gold(pres, s, M, 4.2, 12.4, 1.0, 'Next: IS4S Completion on Thursday. Well done.', 18);
  s.addNotes('Collect quizzes. Answer key: ' + L.quiz.map((q, i) => (i + 1) + ') ' + q.a).join('  '));
}

async function main() {
  const only = process.argv.slice(2).map(Number).filter(Boolean);
  /* lesson ids and key checks */
  const weekCount = {};
  SCHEDULE.forEach(row => row[2].forEach(b => { weekCount[row[1]] = (weekCount[row[1]] || 0) + 1; b.lid = 'W' + String(row[1]).padStart(2, '0') + '-L' + String(weekCount[row[1]]).padStart(2, '0'); if (!LESSONS[b[3]]) throw new Error('no lesson ' + b[3]); }));
  let nk = 0; const specs = [];
  Object.entries(LESSONS).forEach(([id, L]) => {
    [L.worked, L.together, L.recall, L.mistake].concat(L.practise || [], L.check || [], L.quiz || []).forEach(x => { if (x && x.k) { checkKeys(x.k, x.v, id); nk++; } if (x && x.fig) specs.push(x.fig); if (x && x.qfig) specs.push(x.qfig); });
  });
  const figs = await renderFigs(specs, path.join(TMP, 'weld-deck-figs'));
  fs.mkdirSync(OUT, { recursive: true });
  const made = [];
  const DECKS = SCHEDULE.filter(row => row[2].some(b => !LESSONS[b[3]].noDeck)); /* a day with only a quiz has no deck */
  for (let i = 0; i < DECKS.length; i++) if (!only.length || only.includes(i + 1)) made.push(await buildDay(i + 1, DECKS[i], figs));
  made.forEach(m => console.log(m.name, m.slides, 'slides'));
  /* remove decks that are no longer on the list (PowerPoint and PDF) */
  const keep = new Set(DECKS.map((row, i) => 'Day-' + String(i + 1).padStart(2, '0') + '_' + row[0] + '_Week-' + row[1]));
  [OUT, path.join(ROOT, 'programs/welding/intake-143/PDF')].forEach(dir => { if (fs.existsSync(dir)) fs.readdirSync(dir).forEach(f => { if (/^Day-\d\d_/.test(f) && !keep.has(f.replace(/\.(pptx|pdf)$/, ''))) { fs.unlinkSync(path.join(dir, f)); console.log('removed', f); } }); });
  /* the deck list on the Intake 143 page, between markers */
  const idx = path.join(ROOT, 'programs/welding/intake-143/index.html');
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const list = DECKS.map((row, i) => { const nm = 'Day-' + String(i + 1).padStart(2, '0') + '_' + row[0] + '_Week-' + row[1];
    return '<li><span class="day">Day ' + String(i + 1).padStart(2, '0') + ' · ' + row[0] + '</span><span class="topic">' + esc(row[2].filter(b => !LESSONS[b[3]].noDeck).map(b => LESSONS[b[3]].title).join(' · ')) + '</span><span class="get"><a href="PDF/' + nm + '.pdf">PDF</a><a href="PowerPoint/' + nm + '.pptx">PowerPoint</a></span></li>'; }).join('');
  const first = new Date(DECKS[0][0] + 'T12:00:00Z'), last = new Date(DECKS[DECKS.length - 1][0] + 'T12:00:00Z'), dm = d => d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()];
  const quizzes = SCHEDULE.map(row => row[2].filter(b => LESSONS[b[3]].noDeck).map(b => { const d = new Date(row[0] + 'T12:00:00Z'); return LESSONS[b[3]].title.toLowerCase() + ' on ' + dm(d); })).reduce((a, b) => a.concat(b), []);
  const sec = '<!-- decks:start --><section id="decks"><h2>Daily math decks</h2><p>' + DECKS.length + ' decks, one for each day with a math lesson on the Intake 143 timetable, ' + dm(first) + ' to ' + dm(last) + ' ' + last.getUTCFullYear() + '. Every block is timed like the Carpentry decks (start, recall, teach, together, practise, check, wrap up). Each recall, mistake, practice and check slide has its own drawing, with the unknown marked “?”. The TI-30Xa keys and the answers are in the speaker notes.</p><p>The order mirrors the Carpentry intake with welding examples: whole numbers and the calculator first, then fractions, decimals, percent, units, ratio, scale and formulas, then perimeter, area, volume and weight. Angles and Pythagoras come in week 5 and trig in week 6, ahead of bevels, fillet throats, pipe offsets and sling angles.' + (quizzes.length ? ' The ' + quizzes.join(' and the ') + ' are not slide decks.' : '') + '</p><ol class="decks">' + list + '</ol></section><!-- decks:end -->';
  let html = fs.readFileSync(idx, 'utf8');
  html = /<!-- decks:start -->[\s\S]*<!-- decks:end -->/.test(html) ? html.replace(/<!-- decks:start -->[\s\S]*<!-- decks:end -->/, sec) : html.replace('<section id="lines">', sec + '<section id="lines">');
  fs.writeFileSync(idx, html);
  console.log(nk, 'key sequences checked;', figs.size, 'drawings');
}
main().catch(e => { console.error(e); process.exit(1); });
