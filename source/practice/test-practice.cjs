/* Tests for the IS4S practice engine (brand/practice.js) and every generator bank (brand/practice/*.js).
   node source/practice/test-practice.cjs            pure tests: 500 seeds x every level x every form of every generator
   node source/practice/test-practice.cjs --browser  also builds the site and opens the lessons that use practice in
                                                     Chromium (Playwright): console, keyboard, 375 px, dark mode, storage.
   Screenshots go to the folder in PRACTICE_SHOTS, or to source/practice/shots/ when it is not set. */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.resolve(__dirname, '..', '..');
const P = require(path.join(REPO, 'brand/practice.js'));
const BANKS = fs.readdirSync(path.join(REPO, 'brand/practice')).filter(f => f.endsWith('.js')).sort();
BANKS.forEach(f => require(path.join(REPO, 'brand/practice', f)));

let fails = 0, checks = 0;
const failed = new Map();
function ok(cond, what, ctx) {
  checks++;
  if (cond) return;
  fails++;
  const k = what;
  if (!failed.has(k)) { failed.set(k, ctx); console.error('FAIL ' + what + (ctx ? '  ' + JSON.stringify(ctx).slice(0, 400) : '')); }
}
const uniq = a => new Set(a.map(x => String(x))).size === a.length;

/* ---------- answer reading ---------- */
const hItem = { type: 'number', answer: 26, dp: 0, unit: 'h', units: ['h'], unitName: 'crew-hours' };
const parse = (s, it) => P.parseNumber(s, it || hItem);
ok(parse('26').value === 26, 'reads a plain number');
ok(parse('26 h').value === 26 && parse('26 hours').value === 26 && parse('26 crew-hours').value === 26 && parse(' 26 HRS. ').value === 26, 'reads hour unit words');
ok(parse('26 days').error === 'unit', 'flags a wrong unit');
ok(parse('twenty').error === 'format' && parse('').error === 'empty', 'flags text and empty answers');
ok(parse('1 1/2').value === 1.5 && parse('3/4').value === 0.75 && parse('.5').value === 0.5 && parse('-2').value === -2, 'reads fractions, decimals and signs');
const $item = { type: 'number', answer: 1200.5, dp: 2, unit: '$', units: ['$'] };
ok(parse('$1,200.50', $item).value === 1200.5 && parse('1200.50 dollars', $item).value === 1200.5, 'reads money');
ok(parse('$26').error === 'unit', 'flags $ on a non-money answer');
ok(parse('1,20').error === 'format', 'flags a badly grouped number');
/* minus money in every common form, and slips that stay invalid */
const neg$ = { type: 'number', answer: -20, dp: 2, unit: '$', units: ['$'] };
ok(['-$20', '−$20.00', '$-20', '-20 dollars', '- $20', '-$ 20', '–$20', '−$20'].every(t => parse(t, neg$).value === -20), 'reads minus money: -$20, −$20.00, $-20, -20 dollars');
ok(parse('−$2,475', neg$).value === -2475 && parse('+$5', neg$).value === 5, 'reads grouped minus money and a plus sign');
ok(['-$-20', '--20', '$$20', '-$', '$', '-$20-', '- -20'].every(t => parse(t, neg$).error === 'format'), 'still flags malformed money');
ok(parse('-$20', hItem).error === 'unit', 'flags minus money on a non-money answer');
ok(/12\.50/.test(parse('abc', neg$).msg), 'the money example shows cents');
ok(/point for decimals, such as 37\.8/.test(parse('37,8', hItem).msg) && parse('37,8', hItem).error === 'format', 'a comma decimal gets its own message');
ok(/no space, such as 2950/.test(parse('2 950', hItem).msg) && parse('2 950', hItem).error === 'format', 'a space between thousands gets its own message');
ok(parse('18.2 percentage points', { units: ['pp'] }).value === 18.2 && parse('18.2 pp', { units: ['pp'] }).value === 18.2, 'reads percentage points when the item lists pp');

/* ---------- engine features: built with normalize(), the same path generate() uses ---------- */
const N = (it, seed) => P.normalize(it, seed || 7);
const base = { prompt: 'A test item for the engine features only.', steps: [['Step', 'work']], answerText: 'x' };
/* percent typed as a decimal */
const pct = () => N(Object.assign({ type: 'number', answer: 70, unit: '%', units: ['%'] }, base));
let r = P.check(pct(), '0.7');
ok(r.status === 'invalid' && r.message === 'You typed a decimal. As a percent that is 70%.', 'a percent typed as its decimal gets a specific message, not a wrong', r);
r = P.check(pct(), '0.65');
ok(r.status === 'wrong' && r.hints.includes('You typed a decimal. As a percent that is 65%.'), 'a wrong decimal for a percent gets the decimal hint', r);
ok(P.check(pct(), '70 %').ok && P.check(pct(), '7').status === 'wrong', 'a percent still reads 70 % and marks other numbers wrong');
const pctOwn = N(Object.assign({ type: 'number', answer: 70, unit: '%', units: ['%'], feedback: [{ value: 0.7, hint: 'Own hint.' }] }, base));
r = P.check(pctOwn, '0.7');
ok(r.status === 'wrong' && r.hints.length === 1 && r.hints[0] === 'Own hint.', 'a generator hint for the decimal wins over the engine hint', r);
ok(P.check(N(Object.assign({ type: 'number', answer: -330, dp: 2, unit: '$', units: ['$'] }, base)), '330').hints.some(h => /needs a minus sign/.test(h)), 'a missing minus sign gets the sign hint');
/* a percent over 100 typed as its decimal (1.08 for 108%) gets the same treatment as one under 100 */
const pct108 = () => N(Object.assign({ type: 'number', answer: 108, unit: '%', units: ['%'] }, base));
r = P.check(pct108(), '1.08');
ok(r.status === 'invalid' && r.message === 'You typed it as a decimal, not a percent. As a percent that is 108%.', 'a percent over 100 typed as its decimal gets the decimal message', r);
r = P.check(N(Object.assign({ type: 'number', answer: 285.66, dp: 2, unit: '%', units: ['%'] }, base)), '2.8566');
ok(r.status === 'invalid' && /285\.66%/.test(r.message), 'a two-place percent over 100 typed as its decimal gets the decimal message', r);
ok(P.check(pct108(), '0.7').hints.includes('You typed a decimal. As a percent that is 70%.') && P.check(pct108(), '1.5').status === 'wrong' && !P.check(pct108(), '1.5').hints.length && P.check(pct108(), '108%').ok, 'a decimal over 1 that is not the answer stays wrong with no decimal hint');
r = P.check(N(Object.assign({ type: 'table', head: ['Code', 'Used'], rows: [['A', { answer: 123.53, dp: 2, unit: '%', units: ['%'] }]] }, base)), ['1.2353']);
ok(r.status === 'wrong' && r.hints.includes('You typed it as a decimal, not a percent. As a percent that is 123.53%.'), 'a table percent over 100 typed as its decimal gets the decimal hint', r);
/* a comma used as a decimal point before three digits (100,936 for 100.936) */
const elev = () => N(Object.assign({ type: 'number', answer: 100.936, dp: 3, unit: 'm', units: ['m'] }, base));
r = P.check(elev(), '100,936');
ok(r.status === 'wrong' && r.hints.join() === 'A comma is read as thousands, so 100,936 is read as 100936. For decimals, use a point, such as 100.936.', 'a three-place comma decimal gets its own hint', r);
ok(P.check(elev(), '100,875').hints.length === 1 && P.check(elev(), '100.936').ok && P.check(elev(), '100,936 m').status === 'wrong', 'the comma hint shows for any value of that size and the point form is right');
ok(!P.check(elev(), '1,009').hints.length && !P.check(N(Object.assign({ type: 'number', answer: 1.25, dp: 2, unit: 'm', units: ['m'] }, base)), '1,250').hints.length, 'no comma hint when the reading is not about 1000 times the answer, or for fewer than 3 places');
ok(P.check(N(Object.assign({ type: 'number', answer: 100.936, dp: 3, feedback: [{ value: 100936, hint: 'Own hint.' }] }, base)), '100,936').hints.join() === 'Own hint.', 'a generator hint for the thousands reading wins over the comma hint');
ok(parse('100,936', { dp: 3, answer: 100.936 }).value === 100936 && parse('1,200', hItem).comma === undefined, 'the thousands reading stays the value read');
r = P.check(N(Object.assign({ type: 'table', head: ['Station', 'Elevation'], rows: [['BM', { answer: 100.9, dp: 3, unit: 'm', units: ['m'] }], ['TP1', { answer: 100.5, dp: 3, unit: 'm', units: ['m'] }]] }, base)), ['100.900', '100,500']);
ok(r.status === 'wrong' && r.hints.join() === 'A comma is read as thousands, so 100,500 is read as 100500. For decimals, use a point, such as 100.500.', 'a table cell with a three-place comma decimal gets the comma hint', r);
/* E1: accept */
const acc = () => N(Object.assign({ type: 'number', answer: 4321, unit: '$', units: ['$'], accept: [4300, { value: 4290, tol: 5, note: 'You used the rounded CPI.' }], feedback: [{ value: 4300, hint: 'dropped' }, { value: 4000, hint: 'Too low.' }] }, base));
ok(P.check(acc(), '4321').ok && P.check(acc(), '$4,300').ok, 'an accepted value is right');
r = P.check(acc(), '4294');
ok(r.ok && r.note === 'You used the rounded CPI.', 'an accepted value within its own tol is right and shows its note', r);
ok(P.check(acc(), '4301').status === 'wrong' && P.check(acc(), '4280').status === 'wrong', 'values outside every tolerance stay wrong');
ok(acc().feedback.length === 1 && acc().feedback[0].value === 4000, 'a hint for an accepted value is dropped');
ok(P.key(acc()) === '$4,321.00', 'the key is still the main answer');
const tAcc = () => N(Object.assign({ type: 'table', head: ['Line', 'CPI', 'EAC'], rows: [['A', { answer: 0.85, dp: 2 }, { answer: 1176.47, dp: 2, unit: '$', units: ['$'], accept: [{ value: 1176.47 * 0.85 / 0.849, tol: 0.6, note: 'Rounded route.' }] }]] }, base));
ok(P.check(tAcc(), ['0.85', '1176.47']).ok, 'a table keyed answer passes with accept present');
r = P.check(tAcc(), ['0.85', String(1176.47 * 0.85 / 0.849)]);
ok(r.ok && r.note === 'Rounded route.', 'a table cell accepts its listed value and shows the note', r);
ok(P.check(tAcc(), ['0.85', '1100']).status === 'wrong', 'a table cell outside accept stays wrong');
ok(P.check(tAcc(), ['0.0085', '1176.47']).status === 'wrong', 'a table cell with no % does not get the percent message');
/* E2: ranks on order items */
const ord = s0 => N(Object.assign({ type: 'order', items: ['Frame the walls', 'Rough in the plumbing', 'Hang the HVAC ducts', 'Insulate'], ranks: [0, 1, 1, 2], feedback: [{ pair: [1, 2], hint: 'tied' }, { pair: [0, 3], hint: 'Frame first.' }] }, base), s0);
ok(P.check(ord(), [0, 1, 2, 3]).ok && P.check(ord(), [0, 2, 1, 3]).ok, 'steps with the same rank may change places');
r = P.check(ord(), [0, 2, 1, 3]);
ok(r.note === '‘Rough in the plumbing’ and ‘Hang the HVAC ducts’ can go in either order.', 'a right order names the steps that can go in either order', r);
r = P.check(ord(), [1, 0, 2, 3]);
ok(r.status === 'wrong' && r.parts.join() === 'false,false,true,true', 'a step out of its rank is wrong and marked', r);
ok(ord().feedback.length === 1 && ord().feedback[0].hint === 'Frame first.', 'a pair hint inside one rank is dropped');
ok(Array.from({ length: 300 }, (_, k) => ord(k + 1)).every(it => !P.check(it, it._start).ok), 'a ranked order never starts in a right order');
ok(P.tieNotes(N(Object.assign({ type: 'order', items: ['a', 'b', 'c', 'd'], ranks: [0, 1, 1, 1] }, base))).join() === '‘b’, ‘c’ and ‘d’ can go in any order.', 'three tied steps can go in any order');
ok(P.check(N(Object.assign({ type: 'order', items: ['a', 'b', 'c'] }, base)), [1, 0, 2]).status === 'wrong', 'an order item with no ranks needs the exact order');
/* E3: more than one right bucket per classify card */
const cl = () => N(Object.assign({ type: 'classify', cards: ['Photo of the beam', 'Signed test sheet', 'Site diary'], buckets: ['Size', 'Strength', 'Date'], answer: [0, [1, 2], 2], feedback: [{ card: 1, bucket: 2, hint: 'dropped' }, { card: 0, bucket: 1, hint: 'Not strength.' }] }, base));
ok(P.check(cl(), [0, 1, 2]).ok && P.check(cl(), [0, 2, 2]).ok, 'a card with two right buckets is right in either');
ok(P.check(cl(), [0, 0, 2]).status === 'wrong' && P.check(cl(), [0, 0, 2]).parts.join() === 'true,false,true', 'a card in a bucket not listed is wrong');
ok(JSON.stringify(P.key(cl())) === '[0,1,2]' && P.check(cl(), P.key(cl())).ok, 'the key takes the first listed bucket and passes');
ok(cl().feedback.length === 1 && cl().feedback[0].hint === 'Not strength.' && P.check(cl(), [1, 1, 2]).hints.join() === 'Not strength.', 'a hint for a right bucket is dropped, others still fire');
ok(P.check(cl(), [0, 2, 2]).note === '‘Signed test sheet’ fits ‘Strength’ or ‘Date’.', 'a right answer names the cards that fit more than one place');
/* level: make() may set item.level */
P.register({ id: 'numeracy-zz-engine-level', title: 'Engine level test', levels: [1, 2, 3], make: (R, lv) => Object.assign({ type: 'number', answer: 1, level: lv === 3 ? 2 : undefined }, base) });
ok(P.generate('numeracy-zz-engine-level', 1, 3).level === 2 && P.generate('numeracy-zz-engine-level', 1, 1).level === 1, 'the item level is the one make() returns, else the level asked for');
P.unregister('numeracy-zz-engine-level');
ok(!P.get('numeracy-zz-engine-level'), 'a test generator is taken back out');
/* radios for long labels */
ok(P.useRadios({ type: 'classify', buckets: ['Yes', 'A label that is longer than twenty-eight'] }) && !P.useRadios({ type: 'classify', buckets: ['Yes', 'No'] }) && P.useRadios({ type: 'match', right: ['a', 'b'] }, true) && !P.useRadios({ type: 'choice', options: ['x'] }, true), 'match and classify use radios for long labels or a narrow screen');
/* formulas kept on one line */
const nws = t => P.util.nwSplit(t).filter(b => b.nw).map(b => b.t);
ok(nws('PERT = (O + 4M + P) ÷ 6 = 11 h').join('|') === '(O + 4M + P) ÷ 6', 'a bracketed formula and what follows it stay together');
ok(nws('65.7 × $2.14 = $140.60').join('|') === '65.7 × $2.14' && nws('a re-check of the job-site').length === 0, 'a product is kept together, hyphenated words are not touched');
const long = '1,200 + 3,400 + 5,600 + 7,800 + 9,000 + 11,000 = 38,000';
ok(P.util.nwSplit(long).map(b => b.t).join('') === long && nws(long).every(t => t.length <= 24) && nws(long).length === 2, 'a long sum is cut into parts of 24 characters or fewer that join back exactly', P.util.nwSplit(long));
ok(P.util.nw('(a + b) ÷ 2') === '<span class="px-nw">(a + b) ÷ 2</span>', 'nw() marks a formula for the generators');

/* ---------- every generator ---------- */
const TEXT_KEYS = ['prompt', 'answerText', 'legend', 'caption', 'label'];
function texts(it) {
  const out = [];
  TEXT_KEYS.forEach(k => it[k] != null && out.push(String(it[k])));
  (it.steps || []).forEach(s => (Array.isArray(s) ? s : [s]).forEach(x => out.push(String(x))));
  ['options', 'cards', 'buckets', 'left', 'right', 'items', 'head'].forEach(k => (it[k] || []).forEach(x => out.push(String(x))));
  (it.rows || []).forEach(r => r.forEach(c => out.push(c && typeof c === 'object' ? '' : String(c))));
  (it.feedback || []).forEach(f => out.push(String(f.hint)));
  return out;
}
/* float noise: a long tail of decimals, an exponent, or a value that did not exist */
const NOISE = /\d\.\d{5,}|\d(?:\.\d+)?e[+-]?\d|\bNaN\b|\bundefined\b|\bInfinity\b|\[object|\bnull\b|00000000\d|99999999\d/;
function finiteNums(it) {
  const nums = [];
  if (it.type === 'number') nums.push(it.answer, it.tol);
  (it.accept || []).forEach(a => nums.push(typeof a === 'number' ? a : a.value));
  (it.feedback || []).forEach(f => f.value != null && nums.push(f.value));
  (it.rows || []).forEach(r => r.forEach(c => { if (typeof c === 'number') nums.push(c); else if (c && typeof c === 'object') nums.push(c.answer, c.tol); }));
  return nums.every(n => typeof n === 'number' && isFinite(n));
}
/* A wrong answer for each type, built from the key */
function wrongAnswer(it) {
  const k = P.key(it);
  switch (it.type) {
    case 'number': return String(it.answer + Math.max(1, Math.abs(it.answer)) * 0.5 + 1);
    case 'choice': return (it.answer + 1) % it.options.length;
    case 'multi': { const all = it.options.map((_, i) => i).filter(i => !it.answer.includes(i)); return all.length ? k.concat([all[0]]) : k.slice(1); }
    case 'order': { if (it.ranks) return k.slice().reverse(); const a = k.slice(); [a[0], a[1]] = [a[1], a[0]]; return a; }
    case 'match': { const a = k.slice(); [a[0], a[1]] = [a[1], a[0]]; return a; }
    case 'classify': { const a = k.slice(), ok0 = [].concat(it.answer[0]); a[0] = it.buckets.map((_, b) => b).find(b => !ok0.includes(b)); return a; }
    case 'table': { const a = k.slice(); a[0] = String(it.answer[0] + 7); return a; }
  }
}
function wellFormed(it, ctx) {
  ok(P.TYPES.includes(it.type), 'known type', ctx);
  ok(typeof it.prompt === 'string' && it.prompt.length > 20, 'has a prompt', ctx);
  ok(Array.isArray(it.steps) && it.steps.length >= 1 && it.steps.every(s => (Array.isArray(s) ? s.join('') : String(s)).trim().length > 0), 'has solution steps', ctx);
  ok(typeof it.answerText === 'string' && it.answerText.trim().length > 0, 'has answer text', ctx);
  ok(finiteNums(it), 'numbers are finite', ctx);
  ok(Number.isInteger(it.level) && it.level >= 1 && it.level <= 3, 'the item level is 1, 2 or 3', ctx);
  const bad = texts(it).find(t => NOISE.test(P.util.strip(t)));
  ok(!bad, 'no float noise or missing values in text', Object.assign({ text: bad }, ctx));
  switch (it.type) {
    case 'number': ok(typeof it.answer === 'number' && it.tol >= 0 && it.tol < Math.max(1, Math.abs(it.answer)), 'number answer and tolerance', ctx); break;
    case 'choice': ok(it.options.length >= 2 && uniq(it.options) && Number.isInteger(it.answer) && it.answer >= 0 && it.answer < it.options.length, 'choices unique and include the answer', ctx); break;
    case 'multi': ok(it.options.length >= 2 && uniq(it.options) && it.answer.length >= 1 && it.answer.every(a => Number.isInteger(a) && a >= 0 && a < it.options.length) && uniq(it.answer), 'multi options unique and answers valid', ctx); break;
    case 'order': ok(it.items.length >= 3 && uniq(it.items) && !P.check(it, it._start).ok, 'order steps unique and shown out of order', ctx);
      if (it.ranks) ok(it.ranks.length === it.items.length && it.ranks.every((v, k) => typeof v === 'number' && (k === 0 || v >= it.ranks[k - 1])) && new Set(it.ranks).size >= 2, 'order ranks: one per step, never falling, at least two ranks', ctx);
      break;
    case 'match': ok(it.left.length >= 2 && it.left.length === it.right.length && uniq(it.left) && uniq(it.right) && it.answer.every(a => a >= 0 && a < it.right.length) && uniq(it.answer), 'match lines and choices unique', ctx); break;
    case 'classify': ok(it.cards.length >= 2 && uniq(it.cards) && uniq(it.buckets) && it.buckets.length >= 2 && it.answer.length === it.cards.length && it.answer.every(a => [].concat(a).length >= 1 && [].concat(a).length < it.buckets.length && uniq([].concat(a)) && [].concat(a).every(b => Number.isInteger(b) && b >= 0 && b < it.buckets.length)), 'classify cards and buckets unique, answers valid', ctx); break;
    case 'table': ok(it._blanks.length >= 1 && it.rows.every(r => r.length === it.head.length), 'table has blanks and full rows', ctx); break;
  }
}
function feedbackFires(it, ctx) {
  const k = P.key(it);
  (it.feedback || []).forEach((f, n) => {
    let a;
    switch (it.type) {
      case 'number': a = String(f.value); break;
      case 'table': a = k.slice(); a[f.cell] = String(f.value); break;
      case 'choice': a = f.choice; break;
      case 'multi': a = f.choice != null ? k.concat([f.choice]) : k.filter(x => x !== f.missing); if (!a.length) return; break;
      case 'order': a = k.slice(); { const i = a.indexOf(f.pair[0]), j = a.indexOf(f.pair[1]); [a[i], a[j]] = [a[j], a[i]]; } break;
      case 'match': a = k.slice(); a[f.left] = f.right; break;
      case 'classify': a = k.slice(); a[f.card] = f.bucket; break;
    }
    const r = P.check(it, a);
    ok(r.status === 'wrong', 'a known wrong answer is marked wrong', Object.assign({ n, f, a, status: r.status }, ctx));
    ok(r.hints.includes(f.hint), 'a known wrong answer gets its hint', Object.assign({ n, f, a, hints: r.hints }, ctx));
  });
}

const SEEDS = 500;
const summary = [];
P.list().forEach(g => {
  const forms = [null].concat(g.forms || []);
  const types = new Set();
  let items = 0;
  P.levelsFor(g).forEach(level => forms.forEach(form => {
    for (let s = 1; s <= SEEDS; s++) {
      const seed = (s * 2654435761) >>> 0;
      const ctx = { gen: g.id, level, form, seed };
      let it;
      try { it = P.generate(g.id, seed, level, form ? { form } : {}); } catch (e) { ok(false, 'generate does not throw', Object.assign({ err: String(e && e.stack) }, ctx)); continue; }
      items++; types.add(it.type);
      ok(JSON.stringify(P.generate(g.id, seed, level, form ? { form } : {})) === JSON.stringify(it), 'same seed gives the same item', ctx);
      wellFormed(it, ctx);
      const right = P.check(it, P.key(it));
      ok(right.ok && right.status === 'right', 'the keyed answer passes', Object.assign({ key: P.key(it), status: right.status, msg: right.message }, ctx));
      /* every value an item lists in accept is right too */
      if (it.type === 'number' && it.accept) ok(it.accept.every(a => P.check(it, String(typeof a === 'number' ? a : a.value)).ok), 'every accepted value passes', ctx);
      if (it.type === 'table') it._blanks.forEach((b, n) => b.cell.accept && ok(b.cell.accept.every(a => { const x = P.key(it).slice(); x[n] = String(typeof a === 'number' ? a : a.value); return P.check(it, x).ok; }), 'every accepted cell value passes', ctx));
      const wrong = P.check(it, wrongAnswer(it));
      ok(!wrong.ok && wrong.status === 'wrong', 'a wrong answer fails', Object.assign({ a: wrongAnswer(it), status: wrong.status }, ctx));
      feedbackFires(it, ctx);
    }
  }));
  ok(g.skill === P.skillOf(g.id), 'generator id starts with its skill', { gen: g.id });
  summary.push(g.id + ': ' + items + ' items, types ' + [...types].sort().join(', '));
});
const allTypes = new Set();
P.list().forEach(g => P.levelsFor(g).forEach(l => [null].concat(g.forms || []).forEach(f => { for (let s = 1; s <= 40; s++) allTypes.add(P.generate(g.id, s, l, f ? { form: f } : {}).type); })));
ok(P.TYPES.every(t => allTypes.has(t)), 'the demo generators use every item type', { missing: P.TYPES.filter(t => !allTypes.has(t)) });

summary.forEach(l => console.log(l));
console.log(`pure tests: ${checks} checks, ${fails} failed (${BANKS.length} banks: ${BANKS.join(', ')})`);

if (process.argv.includes('--browser')) {
  require('./browser-check.cjs')({ REPO, P }).then(r => {
    console.log(`browser check: ${r.checks} checks, ${r.fails} failed`);
    process.exit(fails || r.fails ? 1 : 0);
  }, e => { console.error(e); process.exit(1); });
} else process.exit(fails ? 1 : 0);
