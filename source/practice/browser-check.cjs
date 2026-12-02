/* Browser check for the practice engine, run by test-practice.cjs --browser.
   Builds the site, serves the repo over http, and opens every lesson page that has a practice block in Chromium,
   plus a set of synthetic pages that hold one block for every form of every generator:
   no console errors, every block renders its questions, a right answer can be typed or chosen and checked with the
   keyboard alone, a wrong answer is marked, Show answer and New numbers work, progress survives a reload, the page
   works with storage blocked, nothing scrolls sideways at 375 px, targets are at least 44 px, text contrast is at
   least 4.5:1, and dark mode uses the dark site colours.
   Pages run a few at a time (PRACTICE_JOBS, default 3). The synthetic page is split into parts of
   PRACTICE_CHUNK blocks (default 16), so no one page grows too tall to screenshot or to answer in time.
   One more synthetic page holds small test generators for the engine's optional features (steps that may swap,
   cards with two right places, accepted values, percent and minus-money input, the item's own level, a wide
   table, a chart and a formula), so they are tried in the page before any bank uses them.
   Match and classify questions show radio buttons when a choice is long or the screen is under 480 px; the check
   answers both kinds with the keyboard. At 375 px it also checks that each formula marked to stay on one line
   does, that a table wider than the screen has its scroll note and takes focus, and that charts fit. */
'use strict';
const fs = require('fs');
const path = require('path');
const http = require('http');
const { execFileSync } = require('child_process');

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.woff2': 'font/woff2' };
const JOBS = Math.max(1, parseInt(process.env.PRACTICE_JOBS, 10) || 3);
const CHUNK = Math.max(1, parseInt(process.env.PRACTICE_CHUNK, 10) || 16);
const BUDGET_MS = 10 * 60 * 1000;
/* The computed background colours the site stylesheet gives the page and the practice box, as red, green, blue. */
const SITE = { light: { body: [247, 244, 241], box: [255, 255, 255] }, dark: { body: [21, 18, 16], box: [31, 27, 24] } };
const asCss = c => 'rgb' + '(' + c.join(', ') + ')';
const clear = c => /^rgba\(.*,\s*0\)$/.test(c);

/* Synthetic pages, served from memory: one block for every form of every generator, so each item type is tried.
   Two questions per block, at the lowest and the highest level. */
const FIXTURE = '__practice-all-types';
function fixtureBlocks(P) {
  const out = [];
  P.list().forEach(g => (g.forms || [null]).forEach(f => out.push('<div class="practice" data-gen="' + g.id + '" data-count="2" data-level="' +
    Math.min.apply(null, g.levels) + '-' + Math.max.apply(null, g.levels) + '"' + (f ? ' data-form="' + f + '"' : '') + '></div>')));
  return out;
}
function fixturePage(blocks, n, of) {
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Practice item types ' + n + ' of ' + of + '</title>' +
    '<link rel="stylesheet" href="brand/site.css"><script src="brand/practice.js" defer></script></head><body><main class="wrap"><article class="prose"><h2>Every item type, part ' + n + ' of ' + of + '</h2>' +
    blocks.join('\n') + '</article></main></body></html>';
}

/* The engine features page. The engine loads without defer so the test generators register before the blocks are
   drawn. Each make() returns a fixed item, apart from the first, whose number changes with the seed. */
const ENGINE = '__practice-engine-features.html';
const ENGINE_GENS = `(function () {
  var P = IS4SPractice, B = { steps: [['Work', '(6 + 4 × 10 + 20) ÷ 6 = 66 ÷ 6 = 11, and 65.7 × $2.14 = $140.60']], answerText: 'See the steps.' };
  function it(o) { return Object.assign({}, B, o); }
  P.register({ id: 'numeracy-zz-accept', title: 'Engine: accepted values', levels: [1], make: function (R) { var a = 4000 + R.int(0, 900); return it({ type: 'number', prompt: '<p>Work out the estimate at completion. The answer is ' + a + ' dollars.</p>', answer: a, unit: '$', units: ['$'], accept: [{ value: a - 30, tol: 5, note: 'You used the rounded CPI. That route is right too.' }] }); } });
  P.register({ id: 'numeracy-zz-rank', title: 'Engine: steps that can swap', levels: [1], make: function () { return it({ type: 'order', prompt: '<p>Put the fit-out steps in order. Two of them can happen at the same time.</p>', items: ['Frame the walls', 'Rough in the plumbing', 'Hang the HVAC ducts', 'Insulate the walls'], ranks: [0, 1, 1, 2] }); } });
  P.register({ id: 'numeracy-zz-multi', title: 'Engine: two right places', levels: [1], make: function () { return it({ type: 'classify', prompt: '<p>Sort each record by what it proves.</p>', cards: ['Photo of the beam tag', 'Signed concrete test sheet', 'Site diary page'], buckets: ['Proves the beam size is right', 'Proves the concrete strength is right', 'Proves the date of the work'], answer: [0, [1, 2], 2] }); } });
  P.register({ id: 'numeracy-zz-short', title: 'Engine: short labels', levels: [1], make: function () { return it({ type: 'classify', prompt: '<p>Sort each record by what it proves.</p>', cards: ['Beam tag photo', 'Test sheet', 'Diary page'], buckets: ['Size', 'Strength', 'Date'], answer: [0, 1, 2] }); } });
  P.register({ id: 'numeracy-zz-pct', title: 'Engine: percent input', levels: [1], make: function () { return it({ type: 'number', prompt: '<p>What percent of the plan is complete? Type a percent.</p>', answer: 70, unit: '%', units: ['%'] }); } });
  P.register({ id: 'numeracy-zz-neg', title: 'Engine: minus money', levels: [1], make: function () { return it({ type: 'number', prompt: '<p>Write the loss as a minus number of dollars.</p>', answer: -20, dp: 2, unit: '$', units: ['$'] }); } });
  P.register({ id: 'numeracy-zz-level', title: 'Engine: item level', levels: [1, 2, 3], make: function (R, lv) { return it({ type: 'number', prompt: '<p>Type 3. This item says it is level 2 when level 3 is asked for.</p>', answer: 3, level: lv === 3 ? 2 : lv }); } });
  P.register({ id: 'numeracy-zz-wide', title: 'Engine: wide content', levels: [1], make: function () {
    var head = ['Week', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Total'], rows = [['Planned', '$12,345', '$12,345', '$12,345', '$12,345', '$12,345', '$12,345', '$74,070'], ['Earned', '$11,000', '$11,000', '$11,000', '$11,000', '$11,000', '$11,000', '$66,000']];
    /* a second chart whose 12-unit text in a 640-wide viewBox would be under 10 px at 375 px, so it scrolls */
    var small = '<div class="figure-art"><svg viewBox="0 0 640 200" width="100%" role="img" aria-label="A chart with small text" xmlns="http://www.w3.org/2000/svg"><text x="20" y="40" font-size="12" fill="currentColor">Earned value (EV)</text></svg></div>';
    var svg = '<div class="figure-art" tabindex="0" role="region" aria-label="Test chart"><svg viewBox="0 0 600 300" width="100%" role="img" aria-label="A test chart" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="600" height="300" fill="none" stroke="currentColor"/><text x="20" y="40" font-size="24" fill="currentColor">Planned value</text></svg></div>';
    return it({ type: 'choice', prompt: '<p>Use the three-point estimate (O + 4M + P) ÷ 6 and the table to answer.</p>' + P.util.table(head, rows) + svg + small + '<p>' + P.util.nw('PV − EV = $8,070') + ' is the gap.</p>', options: ['Behind plan', 'Ahead of plan'], answer: 0 });
  } });
})();`;
const ENGINE_BLOCKS = [['numeracy-zz-accept', 1], ['numeracy-zz-rank', 2], ['numeracy-zz-multi', 2], ['numeracy-zz-short', 1], ['numeracy-zz-pct', 1], ['numeracy-zz-neg', 1], ['numeracy-zz-level', 1, 3], ['numeracy-zz-wide', 1]];
const EB = id => ENGINE_BLOCKS.findIndex(b => b[0] === id);
function enginePage() {
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Practice engine features</title>' +
    '<link rel="stylesheet" href="brand/site.css"><script src="brand/practice.js"></script><script>' + ENGINE_GENS + '</script></head><body><main class="wrap"><article class="prose"><h2>Engine features</h2>' +
    ENGINE_BLOCKS.map(b => '<div class="practice" data-gen="' + b[0] + '" data-count="' + b[1] + '"' + (b[2] ? ' data-level="' + b[2] + '"' : '') + '></div>').join('\n') + '</article></main></body></html>';
}

function serve(root, fixtures) {
  return new Promise(resolve => {
    const srv = http.createServer((req, res) => {
      const p = decodeURIComponent(req.url.split('?')[0]).replace(/^\/ACCESS_IS4S/, '');
      if (fixtures[p.slice(1)]) { res.writeHead(200, { 'Content-Type': 'text/html' }); return res.end(fixtures[p.slice(1)]); }
      let f = path.join(root, p);
      if (!f.startsWith(root)) { res.writeHead(403); return res.end(); }
      if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
      if (!fs.existsSync(f)) { res.writeHead(404); return res.end('not found'); }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
      fs.createReadStream(f).pipe(res);
    });
    srv.listen(0, '127.0.0.1', () => resolve(srv));
  });
}

/* WCAG contrast of two computed rgb() colours */
function lum(c) { const m = c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]; }
function contrast(a, b) { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }

/* Wait until every block on the page has drawn its questions or its error message, not just the first one. */
async function allDrawn(page) {
  await page.waitForFunction(() => Array.prototype.every.call(document.querySelectorAll('.practice'), e => e.querySelector('.px-item, .px-error')), null, { timeout: 30000 });
}

module.exports = async function ({ REPO, P }) {
  const { chromium } = require('playwright');
  const t0 = Date.now();
  let checks = 0, fails = 0;
  const ok = (cond, what, ctx) => { checks++; if (!cond) { fails++; console.error('FAIL ' + what + (ctx ? '  ' + JSON.stringify(ctx).slice(0, 400) : '')); } };
  const SHOTS = process.env.PRACTICE_SHOTS || path.join(__dirname, 'shots');
  fs.mkdirSync(SHOTS, { recursive: true });

  execFileSync('python3', [path.join(REPO, 'source/site/build_pages.py')], { stdio: 'inherit' });
  /* every built lesson page that asks for practice */
  const pages = [];
  for (const skill of fs.readdirSync(path.join(REPO, 'skills')).sort()) {
    const d = path.join(REPO, 'skills', skill, 'lessons');
    if (!fs.existsSync(d)) continue;
    for (const l of fs.readdirSync(d).sort()) {
      const f = path.join(d, l, 'learner.html');
      if (fs.existsSync(f) && /<div\b[^>]*\bclass="practice"/.test(fs.readFileSync(f, 'utf8'))) pages.push({ rel: path.relative(REPO, f).split(path.sep).join('/'), name: skill + '-' + l.slice(0, 2) });
    }
  }
  ok(pages.length >= 3, 'at least three lessons use practice', pages.map(p => p.rel));
  for (const p of pages) ok(fs.readFileSync(path.join(REPO, p.rel), 'utf8').includes('brand/practice.js" defer></script>'), 'the build put the engine in the head', p.rel);
  const lessonCount = pages.length;

  const blocks = fixtureBlocks(P), fixtures = {}, parts = Math.ceil(blocks.length / CHUNK);
  for (let n = 1; n <= parts; n++) {
    const rel = FIXTURE + '-' + n + '.html';
    fixtures[rel] = fixturePage(blocks.slice((n - 1) * CHUNK, n * CHUNK), n, parts);
    pages.push({ rel, name: 'all-types-' + n, fixture: true });
  }
  fixtures[ENGINE] = enginePage();
  pages.push({ rel: ENGINE, name: 'engine-features', fixture: true, engine: true });
  const seenTypes = new Set();
  const STATS = [];

  /* Checks for the engine features page, at 1100 px after every question was answered with its key. */
  async function engineChecks(page, pg) {
    const fbOf = async id => ({ text: (await page.textContent('#' + id + ' .px-fb')).trim(), cls: await page.getAttribute('#' + id + ' .px-fb', 'class') });
    async function typeIn(id, v) { await page.fill('#' + id + '-a', ''); await page.focus('#' + id + '-a'); await page.keyboard.type(v); await page.keyboard.press('Enter'); return fbOf(id); }
    /* an accepted value is right and shows its note */
    const acc = 'px' + EB('numeracy-zz-accept') + '-0', a0 = await page.evaluate(() => IS4SPractice.rendered()[0].items[0].answer);
    let f = await typeIn(acc, String(a0 - 31));
    ok(/^Right\./.test(f.text) && /rounded CPI/.test(f.text), 'an accepted value is right in the page and shows its note', f);
    f = await typeIn(acc, String(a0 - 60));
    ok(/^Not yet/.test(f.text), 'a value outside accept is still wrong in the page', f);
    /* a percent typed as a decimal */
    const pct = 'px' + EB('numeracy-zz-pct') + '-0';
    f = await typeIn(pct, '0.7');
    ok(f.text === 'You typed a decimal. As a percent that is 70%.' && /px-hint/.test(f.cls) && await page.getAttribute('#' + pct + '-a', 'aria-invalid') === null, 'a percent typed as a decimal gets the decimal message, not Not yet', f);
    /* minus money */
    const neg = 'px' + EB('numeracy-zz-neg') + '-0';
    for (const v of ['-$20', '−$20.00', '$-20', '-20 dollars']) { f = await typeIn(neg, v); ok(/^Right\./.test(f.text), 'minus money is read in the page: ' + v, f); }
    f = await typeIn(neg, '20');
    ok(/^Not yet/.test(f.text) && /minus sign/.test(f.text), 'a missing minus sign gets the sign hint in the page', f);
    /* steps that may swap: the worked answer says so */
    const rk = 'px' + EB('numeracy-zz-rank') + '-0';
    ok(/can go in either order/.test(await page.textContent('#' + rk + '-sol')), 'the worked answer says which steps can go in either order', { id: rk });
    /* two right places: radio buttons for long labels, and the worked answer names both */
    const mu = 'px' + EB('numeracy-zz-multi') + '-0';
    ok(await page.$eval('#' + mu + '-s0', e => e.tagName) === 'FIELDSET' && await page.$$eval('#' + mu + ' .px-card legend', l => l.length) === 3, 'long classify labels are drawn as one radio group per card, each with a legend', { id: mu });
    ok(/fits ‘Proves the concrete strength is right’ or ‘Proves the date of the work’/.test(await page.textContent('#' + mu + '-sol')), 'the worked answer names a card with two right places', { id: mu });
    /* a radio group marked wrong */
    await page.check('#' + mu + '-s0-o2'); await page.click('#' + mu + ' .px-primary');
    ok(await page.$eval('#' + mu + '-s0', e => e.classList.contains('px-off')) && await page.getAttribute('#' + mu + '-s0-o2', 'aria-invalid') === 'true', 'a wrong radio group is marked, and its buttons are aria-invalid', { id: mu });
    /* the item level */
    const lv = 'px' + EB('numeracy-zz-level') + '-0';
    ok((await page.textContent('#' + lv + ' .px-lv')) === 'Level 2', 'the label shows level 2 for an item that says it is level 2, on a level 3 block', { id: lv });
    /* short labels stay a drop-down at this width; at 375 px they become radio buttons and keep the choice */
    const sh = 'px' + EB('numeracy-zz-short') + '-0';
    ok(await page.$eval('#' + sh + '-s0', e => e.tagName) === 'SELECT', 'short classify labels stay a drop-down on a wide screen', { id: sh });
    await page.selectOption('#' + sh + '-s0', '2');
    await page.setViewportSize({ width: 375, height: 800 });
    await page.waitForFunction(id => document.querySelector('#' + id + '-s0') && document.querySelector('#' + id + '-s0').tagName === 'FIELDSET', sh);
    ok(await page.$eval('#' + sh + '-s0-o2', e => e.checked), 'a choice is kept when the screen narrows and the drop-down becomes radio buttons', { id: sh });
    await page.setViewportSize({ width: 1100, height: 900 });
    await page.waitForFunction(id => document.querySelector('#' + id + '-s0').tagName === 'SELECT', sh);
    ok(await page.$eval('#' + sh + '-s0', e => e.value) === '2', 'a choice is kept when the screen widens again', { id: sh });
    /* the wide table fits at 1100 px, so its scroll note is hidden */
    const wd = 'px' + EB('numeracy-zz-wide') + '-0';
    ok(await page.$eval('#' + wd + ' .px-scroll', e => e.hidden), 'the scroll note is hidden when the table fits', { id: wd });
  }

  const srv = await serve(REPO, fixtures);
  const base = 'http://127.0.0.1:' + srv.address().port + '/ACCESS_IS4S/';
  const browser = await chromium.launch();

  async function checkPage(pg) {
    const ctx = await browser.newContext({ viewport: { width: 1100, height: 900 } });
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', e => errors.push(String(e && e.stack || e)));
    await page.goto(base + pg.rel);
    await allDrawn(page);
    const blocks = await page.$$eval('.practice', els => els.map(e => ({ gen: e.getAttribute('data-gen'), form: e.getAttribute('data-form'), want: Math.max(1, Math.min(20, parseInt(e.getAttribute('data-count'), 10) || 4)), got: e.querySelectorAll('.px-item').length, btns: e.querySelectorAll('.px-item .px-btn').length, error: !!e.querySelector('.px-error') })));
    blocks.forEach(b => ok(!b.error && b.got === b.want && b.btns >= b.got * 3, 'every question renders with Check, New numbers and Show answer', Object.assign({ page: pg.rel }, b)));

    /* answer every question on the page with the keyboard only */
    const items = await page.evaluate(() => IS4SPractice.rendered().map((x, b) => x.items.map((it, i) => ({ type: it.type, key: IS4SPractice.key(it), answer: it.answer, ranks: it.ranks, order: it._order, start: it._start, ropt: it._rorder, nb: (it.buckets || []).length, radios: x.radios[i], level: it.level, label: (document.querySelector('#px' + b + '-' + i + ' .px-lv') || {}).textContent }))));
    /* the level label shows the level of the item drawn */
    items.forEach((qs, b) => qs.forEach((it, i) => ok(it.label === 'Level ' + it.level, 'the level label shows the item level', { page: pg.rel, id: 'px' + b + '-' + i, label: it.label, level: it.level })));
    /* a drop-down never holds a choice longer than the radio-button limit */
    const longOpt = await page.$$eval('.practice .px-pairs select option', (os, max) => os.filter(o => o.value !== '' && o.textContent.trim().length > max).map(o => o.textContent.trim()).slice(0, 3), await page.evaluate(() => IS4SPractice.RADIO_LABEL));
    ok(!longOpt.length, 'long match and classify choices are radio buttons, not a drop-down', { page: pg.rel, longOpt });
    for (let b = 0; b < items.length; b++) for (let i = 0; i < items[b].length; i++) {
      const it = items[b][i], id = 'px' + b + '-' + i, sel = '#' + id;
      const type = it.type;
      seenTypes.add(type);
      if (type === 'number') {
        await page.focus(sel + '-a');
        await page.keyboard.type('999999');
        await page.keyboard.press('Enter');
        ok(/^Not yet/.test(await page.textContent(sel + ' .px-fb')), 'a wrong number is marked Not yet', { page: pg.rel, id });
        ok(await page.getAttribute(sel + '-a', 'aria-invalid') === 'true', 'a wrong answer box is marked invalid', { page: pg.rel, id });
        await page.fill(sel + '-a', '');
        await page.focus(sel + '-a');
        await page.keyboard.type(it.key);
        await page.keyboard.press('Enter');
      } else if (type === 'table') {
        for (let n = 0; n < it.key.length; n++) { await page.focus(sel + '-t' + n); await page.keyboard.type(it.key[n]); }
        await page.keyboard.press('Enter');
      } else if (type === 'choice' || type === 'multi') {
        const radios = await page.$$(sel + ' .px-opts input');
        if (type === 'choice') {
          /* arrow keys move through a radio group and select as they go */
          await radios[0].focus();
          await page.keyboard.press('Space');
          const pos = it.order.indexOf(it.key);
          for (let k = 0; k < pos; k++) await page.keyboard.press('ArrowDown');
        } else {
          for (let k = 0; k < radios.length; k++) {
            const v = +(await radios[k].getAttribute('value'));
            if (it.key.includes(v)) { await radios[k].focus(); await page.keyboard.press('Space'); }
          }
        }
        await page.focus(sel + ' .px-primary'); await page.keyboard.press('Enter');
      } else if (type === 'classify' || type === 'match') {
        for (let r = 0; r < it.key.length; r++) {
          /* a card with more than one right place is put in the last one listed, to try the other route */
          const want = type === 'classify' && Array.isArray(it.answer[r]) ? it.answer[r][it.answer[r].length - 1] : it.key[r];
          const opts = type === 'classify' ? Array.from({ length: it.nb }, (_, k) => k) : it.ropt;
          if (it.radios) {
            /* a radio group: Space picks the first button, the arrow keys move the choice */
            await page.focus(sel + '-s' + r + ' input');
            await page.keyboard.press('Space');
            for (let k = 0; k < opts.indexOf(want); k++) await page.keyboard.press('ArrowDown');
            const v = await page.$eval(sel + '-s' + r, e => { const c = e.querySelector('input:checked'); return c ? c.value : null; });
            ok(v !== null && +v === want, 'a radio group can be set with the arrow keys', { page: pg.rel, id, r, v, want });
          } else {
            await page.focus(sel + '-s' + r);
            for (let k = 0; k <= opts.indexOf(want); k++) await page.keyboard.press('ArrowDown');
            const v = await page.$eval(sel + '-s' + r, e => e.value);
            ok(+v === want, 'a select can be set with the arrow keys', { page: pg.rel, id, r, v, want });
          }
        }
        await page.focus(sel + ' .px-primary'); await page.keyboard.press('Enter');
      } else if (type === 'order') {
        /* move each step up with its button until it sits in its place; where two steps share a rank, put them
           the other way round, which is also right */
        const goal = it.start.map((_, k) => k);
        if (it.ranks) { const t = it.ranks.findIndex((v, k) => k > 0 && v === it.ranks[k - 1]); if (t > 0) [goal[t - 1], goal[t]] = [goal[t], goal[t - 1]]; }
        for (let target = 0; target < it.start.length; target++) {
          for (let guard = 0; guard < 12; guard++) {
            const texts = await page.$$eval(sel + ' .px-step-t', e => e.map(x => x.textContent));
            const want = await page.evaluate(([b, i, t]) => IS4SPractice.rendered()[b].items[i].items[t], [b, i, goal[target]]);
            const at = texts.indexOf(want);
            if (at === target) break;
            await page.focus(sel + ' .px-step:nth-child(' + (at + 1) + ') button[data-dir="up"]');
            await page.keyboard.press('Enter');
            ok(await page.evaluate(() => document.activeElement && document.activeElement.classList.contains('px-move')), 'focus stays on a move button', { page: pg.rel, id });
          }
        }
        await page.focus(sel + ' .px-primary'); await page.keyboard.press('Enter');
      }
      const fb = await page.textContent(sel + ' .px-fb');
      ok(/^Right\./.test(fb), 'the keyed answer is accepted in the page by keyboard', { page: pg.rel, id, type, fb, key: it.key });
      if (it.ranks && new Set(it.ranks).size < it.ranks.length) ok(/can go in (either|any) order/.test(fb), 'a right order says which steps can go in either order', { page: pg.rel, id, fb });
      ok(await page.isVisible(sel + ' .px-done'), 'a right answer shows Done', { page: pg.rel, id });
    }
    const progs = await page.$$eval('.px-prog', e => e.map(x => x.textContent));
    ok(progs.length === items.length && progs.every((t, k) => t === 'Right so far: ' + items[k].length + ' of ' + items[k].length), 'progress counts every right answer', { page: pg.rel, progs });
    if (pg.engine) await engineChecks(page, pg);

    /* Show answer and New numbers on the first question */
    await page.focus('#px0-0 .px-btn[aria-controls]'); await page.keyboard.press('Enter');
    ok(await page.isVisible('#px0-0-sol') && await page.getAttribute('#px0-0 .px-btn[aria-controls]', 'aria-expanded') === 'true', 'Show answer opens the worked steps', { page: pg.rel });
    ok((await page.$$('#px0-0-sol .px-steps li')).length >= 1, 'the worked steps are listed', { page: pg.rel });
    const before = await page.innerHTML('#px0-0 .px-body');
    await page.click('#px0-0 .px-btns .px-btn:nth-child(2)');
    ok(await page.innerHTML('#px0-0 .px-body') !== before, 'New numbers changes the question', { page: pg.rel });

    await page.locator('.practice').first().screenshot({ path: path.join(SHOTS, 'engine-' + pg.name + '-light.png') });

    /* progress survives a reload */
    await page.reload();
    await allDrawn(page);
    ok(/Right so far: [1-9]/.test(await page.textContent('.px-prog')), 'progress is kept after a reload', { page: pg.rel });
    ok(!errors.length, 'no console errors', { page: pg.rel, errors });
    await ctx.close();

    /* storage blocked */
    const c2 = await browser.newContext();
    await c2.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('storage blocked'); } }); });
    const p2 = await c2.newPage(); const e2 = [];
    p2.on('console', m => { if (m.type() === 'error') e2.push(m.text()); }); p2.on('pageerror', e => e2.push(String(e)));
    await p2.goto(base + pg.rel); await allDrawn(p2);
    const drawn2 = await p2.$$eval('.practice', els => els.every(e => e.querySelector('.px-item') && !e.querySelector('.px-error')));
    await p2.click('#px0-0 .px-primary');
    ok(drawn2 && !e2.length && (await p2.textContent('#px0-0 .px-fb')).length > 0, 'works with storage blocked', { page: pg.rel, drawn2, e2 });
    await c2.close();

    /* 375 px, light and dark */
    for (const scheme of ['light', 'dark']) {
      const c3 = await browser.newContext({ viewport: { width: 375, height: 800 }, colorScheme: scheme, reducedMotion: 'reduce', deviceScaleFactor: 2 });
      const p3 = await c3.newPage(); const e3 = [];
      p3.on('console', m => { if (m.type() === 'error') e3.push(m.text()); }); p3.on('pageerror', e => e3.push(String(e)));
      await p3.goto(base + pg.rel); await allDrawn(p3);
      /* open every worked answer and mark a wrong answer, so the widest content is on screen */
      await p3.$$eval('.practice .px-btn[aria-controls]', bs => bs.forEach(b => b.click()));
      if (await p3.$('#px0-1 .px-primary')) await p3.click('#px0-1 .px-primary'); else await p3.click('#px0-0 .px-primary');
      const w = await p3.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, wide: Array.from(document.querySelectorAll('.practice *')).filter(e => { const r = e.getBoundingClientRect(); return r.right > document.documentElement.clientWidth + 1 && !e.closest('.table-wrap, .figure-art, pre'); }).map(e => { const b = e.closest('.practice'); return (e.className || e.tagName) + ' in ' + (b && b.getAttribute('data-gen')) + (b && b.getAttribute('data-form') ? '/' + b.getAttribute('data-form') : ''); }).slice(0, 5) }));
      ok(w.sw <= w.cw && !w.wide.length, 'no sideways scroll at 375 px (' + scheme + ')', Object.assign({ page: pg.rel }, w));
      const small = await p3.$$eval('.practice button, .practice select, .practice input[type=text], .practice .px-opt', els => els.filter(e => e.offsetParent).map(e => { const r = e.getBoundingClientRect(), b = e.closest('.practice'); return [e.className || e.tagName, Math.round(r.width), Math.round(r.height), b && b.getAttribute('data-gen')]; }).filter(x => x[1] < 44 || x[2] < 44));
      ok(!small.length, 'touch targets are at least 44 px (' + scheme + ')', { page: pg.rel, small: small.slice(0, 5) });
      const col = await p3.evaluate(() => {
        const cs = e => getComputedStyle(e), px = document.querySelector('.practice'), b = document.querySelector('.practice .px-primary'), btn = document.querySelector('.practice .px-btn:not(.px-primary)'), fb = document.querySelector('.practice .px-fb.px-no') || document.querySelector('.practice .px-fb');
        return { body: cs(document.body).backgroundColor, box: cs(px).backgroundColor, ink: cs(px).color, pb: cs(b).backgroundColor, pc: cs(b).color, bb: cs(btn).backgroundColor, bc: cs(btn).color, fbb: cs(fb).backgroundColor, fbc: cs(fb).color, motion: cs(document.querySelector('.px-bar span')).transitionDuration };
      });
      ok(col.body === asCss(SITE[scheme].body) && col.box === asCss(SITE[scheme].box), scheme + ' mode uses the ' + scheme + ' site colours', Object.assign({ page: pg.rel }, col));
      ok(contrast(col.ink, col.box) >= 4.5 && contrast(col.pc, col.pb) >= 4.5 && contrast(col.bc, col.bb) >= 4.5 && contrast(col.fbc, clear(col.fbb) ? col.box : col.fbb) >= 4.5, 'text contrast is at least 4.5:1 (' + scheme + ')', Object.assign({ page: pg.rel }, col));
      ok(col.motion === '0s', 'reduced motion turns off the progress animation (' + scheme + ')', Object.assign({ page: pg.rel }, col));
      ok(!e3.length, 'no console errors at 375 px (' + scheme + ')', { page: pg.rel, e3 });
      const narrow = await p3.evaluate(() => {
        const vis = e => e.offsetParent !== null;
        const box = e => e.closest('.practice').getBoundingClientRect();
        const name = e => { const b = e.closest('.practice'); return b.getAttribute('data-gen') + (b.getAttribute('data-form') ? '/' + b.getAttribute('data-form') : ''); };
        /* a formula marked to stay together sits on one line */
        const broken = Array.from(document.querySelectorAll('.practice .px-nw')).filter(vis).filter(e => e.getClientRects().length > 1).map(e => e.textContent + ' in ' + name(e)).slice(0, 5);
        const nws = document.querySelectorAll('.practice .px-nw').length;
        /* a table wider than its box shows the scroll note and takes keyboard focus */
        const wide = Array.from(document.querySelectorAll('.practice .table-wrap, .practice .figure-art')).filter(vis).filter(w => w.scrollWidth > w.clientWidth + 1);
        const noTip = wide.filter(w => { const t = w.previousElementSibling; return !(t && t.classList.contains('px-scroll') && !t.hidden && vis(t)) || w.getAttribute('tabindex') !== '0'; }).map(name).slice(0, 5);
        const tipOnNarrow = Array.from(document.querySelectorAll('.practice .px-scroll')).filter(t => !t.hidden && t.nextElementSibling && t.nextElementSibling.scrollWidth <= t.nextElementSibling.clientWidth + 1).map(name).slice(0, 5);
        /* a chart scales to the box; the smallest chart text after scaling, in px */
        let minText = Infinity;
        const bigSvg = Array.from(document.querySelectorAll('.practice svg')).filter(vis).filter(svg => {
          const r = svg.getBoundingClientRect(), vb = svg.viewBox && svg.viewBox.baseVal, k = vb && vb.width ? r.width / vb.width : 1;
          svg.querySelectorAll('text').forEach(t => { const f = parseFloat(t.getAttribute('font-size') || getComputedStyle(t).fontSize); if (f) minText = Math.min(minText, f * k); });
          return r.width > box(svg).width + 1 && !svg.closest('.figure-art');
        }).map(name).slice(0, 5);
        const selects = Array.from(document.querySelectorAll('.practice .px-pairs select')).map(name).slice(0, 5);
        return { broken, nws, wide: wide.length, noTip, tipOnNarrow, bigSvg, minText: minText === Infinity ? null : Math.round(minText * 10) / 10, selects };
      });
      ok(!narrow.broken.length, 'formulas kept together stay on one line at 375 px (' + scheme + ')', Object.assign({ page: pg.rel }, narrow));
      ok(!narrow.noTip.length && !narrow.tipOnNarrow.length, 'a table wider than the screen shows its scroll note and takes focus, and only then (' + scheme + ')', Object.assign({ page: pg.rel }, narrow));
      ok(!narrow.bigSvg.length && (narrow.minText == null || narrow.minText >= 9.95), 'charts scale to the box, or scroll in it when scaling would make text smaller than 10 px (' + scheme + ')', Object.assign({ page: pg.rel }, narrow));
      ok(!narrow.selects.length, 'match and classify use radio buttons under 480 px (' + scheme + ')', Object.assign({ page: pg.rel }, narrow));
      if (scheme === 'light') STATS.push({ page: pg.rel, nw: narrow.nws, wideTables: narrow.wide, minSvgText: narrow.minText });
      if (pg.engine && scheme === 'light') {
        ok(narrow.wide >= 2 && narrow.nws >= 3, 'the engine page shows a wide table, a scrolling chart and kept-together formulas at 375 px', narrow);
        ok(await p3.$eval('#px' + EB('numeracy-zz-wide') + '-0 .figure-art', e => e.scrollWidth <= e.clientWidth + 1 && e.querySelector('svg').getBoundingClientRect().width <= e.clientWidth + 1), 'a chart with large enough text scales to fit at 375 px', {});
        ok(narrow.minText != null, 'the engine page chart has text to measure', narrow);
      }
      await p3.locator('.practice').first().screenshot({ path: path.join(SHOTS, 'engine-' + pg.name + '-375-' + scheme + '.png') });
      await c3.close();
    }
  }

  try {
    /* a small pool of workers over one browser */
    let next = 0, done = 0;
    async function worker() {
      while (next < pages.length) {
        const pg = pages[next++];
        try { await checkPage(pg); } catch (e) { ok(false, 'the page check runs to the end', { page: pg.rel, err: String(e && e.message || e).split('\n')[0] }); }
        done++;
        if (done % 10 === 0) console.log('browser check: ' + done + ' of ' + pages.length + ' pages, ' + Math.round((Date.now() - t0) / 1000) + ' s');
      }
    }
    await Promise.all(Array.from({ length: JOBS }, worker));
    ok(P.TYPES.every(t => seenTypes.has(t)), 'the pages show every item type', { seen: [...seenTypes] });
    const ms = Date.now() - t0;
    console.log('browser check: ' + lessonCount + ' lesson pages, ' + parts + ' all-types pages (' + blocks.length + ' blocks) and the engine features page in ' + Math.round(ms / 1000) + ' s, ' + JOBS + ' at a time');
    const svgs = STATS.filter(x => x.minSvgText != null).sort((a, b) => a.minSvgText - b.minSvgText);
    console.log('browser check at 375 px: ' + STATS.reduce((n, x) => n + x.nw, 0) + ' formulas kept together, ' + STATS.reduce((n, x) => n + x.wideTables, 0) + ' tables wider than the screen' +
      (svgs.length ? ', smallest chart text ' + svgs[0].minSvgText + ' px (' + svgs[0].page + ')' : ''));
    if (process.env.PRACTICE_STATS) fs.writeFileSync(process.env.PRACTICE_STATS, JSON.stringify(STATS, null, 1));
    ok(ms < BUDGET_MS, 'the browser check finishes within 10 minutes', { seconds: Math.round(ms / 1000) });
  } finally {
    await browser.close();
    srv.close();
  }
  return { checks, fails };
};
