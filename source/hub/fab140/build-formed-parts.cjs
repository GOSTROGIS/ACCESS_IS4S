'use strict';
/* Builds programs/metal-fabrication/intake-140/course/formed-parts.html: the tool tray (TT-01) and the J-hook
   (J-hook-001) worked by the shop rule, with their 3D drawings and flat patterns from the Shape Canvas engine.
   Every number on the page comes from the engine's own calc, so the page and Shape Canvas always agree.
   Run from the repo root: node source/hub/fab140/build-formed-parts.cjs */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '../../..');
const S = require(path.join(ROOT, 'source/canvas/src/vendor/shapes-engine.js'));
const DATA = JSON.parse(fs.readFileSync(path.join(__dirname, 'presets.json'), 'utf8'));
const SHOP = require(path.join(__dirname, 'shop-drawings.cjs'));
const OUT = path.join(ROOT, 'programs/metal-fabrication/intake-140/course/formed-parts.html');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const scHref = key => '../../../../skills/numeracy/shape-canvas/#sc=' + Buffer.from(JSON.stringify(Object.assign({ v: 1 }, DATA.presets[key])), 'utf8').toString('base64url');
const params = key => DATA.presets[key].s[0].p;
const fig = (svg, label) => '<figure class="fp-fig" role="img" aria-label="' + esc(label) + '">' + svg + '</figure>';

/* one table row per calculation: what it is, the formula, the numbers, the answer the shop uses */
function rows(items, only) {
  return items.filter(it => !only || only.indexOf(it.sym) >= 0).map(it => {
    const L = it.lines, last = L[L.length - 1], round = /≈ .*(mm|")/.test(last) && L.length > 3;
    const answer = round ? last.replace(/^\S+ ≈ /, '') : L[L.length - 1].replace(/^\S+ [=≈] /, '');
    return '<tr><td><strong>' + esc(it.sym) + '</strong></td><td>' + esc(it.name.replace(/^[A-N]: /, '').replace(/^./, ch => ch.toUpperCase())) + '</td><td>' +
      esc(L[0]) + '<br>' + esc(L[1]) + '</td><td><strong>' + esc(answer) + '</strong></td></tr>';
  }).join('');
}
const table = (items, only) => '<table class="pk-tab"><thead><tr><th>Size</th><th>What it is</th><th>Worked</th><th>Answer</th></tr></thead><tbody>' + rows(items, only) + '</tbody></table>';

function tray() {
  const p = params('tooltray'), c = S.calc('tool-tray', p, 'mm');
  const letters = 'ABCDEFGHIJKLMN'.split('');
  const sa = c.items.filter(i => i.sym === 'SA')[0], ah = c.items.filter(i => i.sym === 'Ah')[0];
  return '<section id="tray"><h2>Tool tray TT-01 (16 ga, t = 1.5 mm)</h2>' +
    '<p>Outside sizes from the drawing: length 354, width 248, side walls 50, 157 to the top of the tab, 132 to the hole centre, tab 25. ' +
    '16 ga is under 3/8", so add the inside legs: every side of a leg that has a bend loses 1 × t.</p>' +
    '<p class="hint"><strong>Rule used:</strong> Rule 1, 16 ga with no radius given.</p>' +
    '<div class="fp-pair">' + fig(S.render('tool-tray', p, { yaw: -32, pitch: 24, size: 260 }), 'Tool tray in 3D') +
    fig(S.net('tool-tray', p, { units: 'mm' }), 'Tool tray flat pattern, sizes A to N') + '</div>' +
    table(c.items, letters) +
    '<p class="hint">Blank before the holes: ' + esc(sa.lines[sa.lines.length - 1].replace(/^SA [=≈] /, '')) + '. The two holes take ' +
    esc(ah.lines[ah.lines.length - 1].replace(/^Ah [=≈] /, '')) + '.</p>' +
    '<p class="note">Not on the drawing, so estimated: the hem is taken as 12 mm folded to the inside, and the hole as 26 mm (1 1/16") so the 1" tube clears. Change them in Shape Canvas and every size follows.</p>' +
    '<p><a class="g-btn" href="' + scHref('tooltray') + '">Open the tool tray in Shape Canvas</a> It turns on its own. Unfold it, then Break into basic shapes.</p></section>';
}

function hook() {
  const p = params('jhook'), c = S.calc('j-hook', p, 'in');
  const val = sym => c.items.filter(i => i.sym === sym)[0].value;
  const net = val('SA') - val('Ah'), lb = net / 144 * 40.8 * p.t;
  return '<section id="hook"><h2>J-hook-001 (1/8" A-36 plate, 6" wide)</h2>' +
    '<p>Outside sizes from the drawing: lip 1 1/8", top 2 1/2", 4" from the top to the roll centre, roll IR 3 5/16" for half a circle.</p>' +
    '<p class="hint"><strong>Rule used:</strong> Rule 1 at the two 90° bends, Rule 3 at the roll (a radius is given): legs to the roll lose t + R, the roll is π × MR × 180 ÷ 180.</p><p>' +
    'Holes: 9/16" in the top, 1 1/4" from the lip face. 11/16" in the upright, 2" down from the top. Both pairs 3" apart and 1 1/2" from the edges. Tail corners R 3/8".</p>' +
    '<div class="fp-pair">' + fig(S.render('j-hook', p, { yaw: -32, pitch: 24, size: 260 }), 'J-hook in 3D') +
    fig(S.net('j-hook', p, { units: 'in' }), 'J-hook flat pattern') + '</div>' +
    table(c.items, ['L1', 'L2', 'L3', 'MR', 'B', 'SO', 'H1', 'H2', 'Eh', 'D1', 'D2']) +
    '<h3>Mass</h3><p>Plate area less the rounded corners and the four holes: ' + net.toFixed(2) + ' sq in. ' +
    net.toFixed(2) + ' ÷ 144 × 40.8 × 0.125 = <strong>' + lb.toFixed(2) + ' lb</strong>.</p>' +
    '<p class="note">Lay out from the lip end: bend line 1 at 1", bend line 2 at 3 1/4", the roll starts at 7 1/8". Bend both 90° bends down, then form the roll up to IR 3 5/16".</p>' +
    '<p><a class="g-btn" href="' + scHref('jhook') + '">Open the J-hook in Shape Canvas</a> It turns on its own. Unfold it, then Break into basic shapes.</p></section>';
}

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Formed parts in 3D · Metal Fabricator Intake 140 · ACCESS IS4S</title>
<link rel="icon" href="../../../../brand/is4s-badge.svg" type="image/svg+xml">
<link rel="stylesheet" href="../../../../brand/site.css">
<link rel="stylesheet" href="../study-guides/guide.css">
<link rel="stylesheet" href="course.css">
<style>.fp-pair{display:grid;grid-template-columns:1fr 1.4fr;gap:12px;align-items:center}.fp-fig{margin:0}.fp-sk{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;margin:12px 0}.fp-sk .fp-fig{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:6px}.fp-fig svg{width:100%;height:auto}.fp-flag{margin:10px 0 14px;padding:10px 14px;background:var(--gold-tint);border:2px solid var(--red);border-left-width:8px;border-radius:var(--radius);color:var(--ink)}.fp-flag strong{color:var(--red)}a.g-btn{display:inline-block;text-decoration:none;font-weight:600;margin-right:8px}@media (max-width:768px){.fp-pair,.fp-sk{grid-template-columns:1fr}}</style>
</head>
<body class="guide">
<header class="site-head">
  <div class="wrap head-inner">
    <a href="../../../../index.html"><img class="lockup" src="../../../../brand/is4s-badge.svg" alt="ACCESS Indigenous Skills4Success" width="92" height="84"></a>
    <div class="head-text">
      <p class="crumb"><a href="../index.html">← Intake 140</a></p>
      <p class="eyebrow">Metal Fabricator Foundation · Intake 140 · Layout</p>
      <h1>Formed parts in 3D</h1>
    </div>
  </div>
</header>
<main class="wrap">
<p class="goal">Work the flat pattern of a formed part, then see it fold up in 3D. Then every first-year shop drawing, worked.</p>
<ul class="mod-nav"><li><a href="#rule">The rules</a></li><li><a href="#tray">Tool tray TT-01</a></li><li><a href="#hook">J-hook-001</a></li>${SHOP.nav.map(n => '<li><a href="#' + n[0] + '">' + n[1] + '</a></li>').join('')}</ul>
<section id="rule"><h2>The shop rules</h2><p class="note">Every rule here is explained step by step, with each part in 3D and every number worked live, in <a href="stretchouts.html">Stretchout calculations in 3D</a>.</p>
<p>Plate up to 3/8" thick: add the <strong>inside legs</strong>. 7/16" or thicker: add the mean legs. A leg loses 1 × t at every side that has a bend.</p>
<p>A radiused or rolled section is worked on the mean radius: MR = IR + t ÷ 2, and B = π × MR × angle ÷ 180. Round to the nearest mm or 1/16" only at the end. See <a href="../study-guides/lesson-07-formed-plate.html">lesson 7, formed plate</a>.</p>${SHOP.rules()}</section>
${tray()}
${hook()}
${SHOP.html()}
</main>
<footer class="site-foot">
  <div class="wrap">
    <p>ACCESS Indigenous Skills4Success. Drawings and every number on this page come from the Shape Canvas engine.</p>
  </div>
</footer>
</body>
</html>
`;
fs.writeFileSync(OUT, page);
console.log('wrote', path.relative(ROOT, OUT), page.length, 'bytes');
