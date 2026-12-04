'use strict';
/* Builds programs/welding/intake-143/math-curriculum.html: the Welder Foundation math curriculum for Intake 143.
   Every unit is tied to the lines of the SkilledTradesBC Welder Foundation Program Outline (April 2020, harmonized)
   that ask for math. Resources are pages already on the site; every link is checked to exist at build time.
   Run from the repo root: node source/hub/weld143/build-math-curriculum.cjs */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '../../..');
const OUT = path.join(ROOT, 'programs/welding/intake-143/math-curriculum.html');
const OUTLINE = 'https://skilledtradesbc.ca/sites/default/files/2025-07/welder-foundation-program-outline-april-2020-harmonized.pdf';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* resources, relative to the repo root; checked below */
const L = n => {
  const dir = fs.readdirSync(path.join(ROOT, 'skills/numeracy/lessons')).find(d => d.startsWith(n + '-'));
  if (!dir) throw new Error('no numeracy lesson ' + n);
  return 'skills/numeracy/lessons/' + dir + '/learner.html';
};
const SG = f => 'programs/metal-fabrication/intake-140/study-guides/' + f;
const HUB = tab => 'skills/numeracy/hub/#' + tab;

/* status: ready = the site has worked examples and practice for every line; part = some lines; build = nothing yet */
const UNITS = [
  { n: 1, title: 'Whole numbers, fractions and the tape', status: 'ready',
    refs: ['A3 task 1: Whole numbers', 'A3 task 1: Fractions, basic mathematical functions, key terms and concepts', 'A4 task 3: Measuring tools, pocket measuring tape'],
    can: ['Add, subtract, multiply and divide whole numbers and fractions, and reduce the answer.', 'Read a tape to 1/16" and in millimetres.', 'Add and subtract fractional sizes off a drawing, for example a plate length less two root openings.'],
    res: [['Lesson 9: Reading a tape measure', L('09')], ['Lesson 10: Adding and subtracting fractions', L('10')], ['Numeracy Hub, Fabrication, Module 1: Reading the tape', HUB('fab')], ['Study guide 1: The tape and fractions', SG('lesson-01-tape-and-fractions.html')]],
    gaps: [] },
  { n: 2, title: 'Decimals, percentages and averages', status: 'ready',
    refs: ['A3 task 1: Decimals, basic mathematical functions, decimal fractions', 'A3 task 1: Fractions and decimals, convert to percentages', 'A3 task 1: Calculate averages'],
    can: ['Change a fraction to a decimal and a decimal to a fraction.', 'Change fractions and decimals to percentages, and work out a percentage of an amount.', 'Find the average of a set of readings.'],
    res: [['Unit 2 page: fractions, decimals, percentages and averages with shop examples, worked with practice', 'programs/welding/intake-143/math/unit-02-decimals-percent-average.html'], ['Lesson 11: Fractions, decimals and metric', L('11')], ['Numeracy Hub, The Basics', HUB('basics')]],
    gaps: [] },
  { n: 3, title: 'Units: feet and inches, metric and imperial', status: 'ready',
    refs: ['A3 task 1: Convert decimals to common linear measurements (i.e. feet and inches)', 'A3 task 1: Metric and Imperial measurements; convert between units, linear and volumetric', 'I3 task 5: SI metric and Imperial units on drawings, dual dimensioning, conversion chart method'],
    can: ['Write a decimal of a foot as feet and inches, and feet and inches as a decimal.', 'Convert lengths between millimetres, metres, inches and feet.', 'Convert volumes between litres, cubic metres, cubic feet and gallons.', 'Read a dual-dimensioned drawing.'],
    res: [['Unit 3 page: feet and inches, mm and inches, volume and shielding gas flow, worked with practice', 'programs/welding/intake-143/math/unit-03-units-and-conversions.html'], ['Lesson 7: SI prefixes', L('07')], ['Numeracy Hub, Unit Conversions', HUB('units')], ['Numeracy Hub, Fabrication, Module 11: Decimals of a foot', HUB('fab')], ['Study guide 2: Decimals of a foot', SG('lesson-02-decimals-of-a-foot.html')]],
    gaps: [] },
  { n: 4, title: 'Ratio and proportion', status: 'ready',
    refs: ['A3 task 1: Ratio and proportion', 'I3 task 3: Sketching to approximate scale, scale rule'],
    can: ['Write a ratio and use it to share an amount.', 'Solve a proportion for the missing number.', 'Read a scale drawing and find a full-size length.'],
    res: [['Unit 4 page: ratios, direct and inverse proportion, scale drawings, worked with practice', 'programs/welding/intake-143/math/unit-04-ratio-and-proportion.html'], ['Numeracy Hub, Fabrication, Module 8: Scale drawings', HUB('fab')]],
    gaps: [] },
  { n: 5, title: 'Perimeter, area and volume', status: 'ready',
    refs: ['A3 task 2: Geometric formulas: perimeter, area, volume', 'A3 task 2: Metric and Imperial measurements'],
    can: ['Find the perimeter of a plate or frame, which is the weld length all round.', 'Find the area of rectangles, triangles and circles, and of plate with holes cut out.', 'Find the volume of a box, a cylinder and a tank.'],
    res: [['Lesson 13: Perimeter and area', L('13')], ['Lesson 14: Volume', L('14')], ['Numeracy Hub, Volume and Layout', HUB('vlm')], ['Numeracy Hub, Fabrication, Modules 3 and 12: Area, nesting and scrap; Circles', HUB('fab')], ['Study guide 3: Circles', SG('lesson-03-circles.html')], ['Study guide 5: Area', SG('lesson-05-area.html')]],
    gaps: [] },
  { n: 6, title: 'Weight of plate, bar, shapes and pipe', status: 'ready',
    refs: ['A3 task 2: Calculate the weight of a solid', 'A7 task 1: Specifying sheet and plate sizes; bars; W, S and M shapes; angles; channel; HSS; pipe', 'A8 task 8: Load weight calculations: plate, structural steel shape, pipe'],
    can: ['Write a plate, bar or shape size the way the shop orders it.', 'Find the weight of plate and bar from its size.', 'Find the weight of a structural shape and of pipe from its size and length.'],
    res: [['Unit 6 page: plate, bar, W shapes, HSS, angle, channel and pipe, worked with practice', 'programs/welding/intake-143/math/unit-06-weight-of-steel.html'], ['Numeracy Hub, Fabrication, Modules 4 and 14: Plate and bar weight; Area and plate mass', HUB('fab')], ['Study guide 6: Plate mass', SG('lesson-06-plate-mass.html')], ['Unit 12, step 1: weight of plate, W shapes and pipe', 'programs/welding/intake-143/math/unit-12-rigging.html#weight']],
    gaps: [] },
  { n: 12, title: 'Rigging math: load weight, centre of gravity, safe working load', status: 'ready',
    refs: ['A8 objective: Perform safe working load (SWL) calculations involving geometric formulas, volumes and capacities', 'A8 task 5: Wire ropes, SWL calculations; sling angles; adjust rated capacity for sling configurations', 'A8 task 8: Centre of gravity; safe working loads, SWL ratios, WorkSafeBC regulations (Part 15)', 'A8 task 9: Plan a lift, estimate weight of load'],
    can: ['Estimate the weight of a load from its sizes.', 'Find the centre of gravity of a simple load.', 'Work out how the sling angle changes the load on each leg, and whether the slings are rated for it.', 'Check a lift against the safe working load.'],
    res: [['Unit 12 page: load weight, centre of gravity, sling angles and WorkSafeBC Table 15-3, worked with practice', 'programs/welding/intake-143/math/unit-12-rigging.html'], ['Metal Fabricator Intake 140: Rigging, hoisting and access (key points)', 'programs/metal-fabrication/intake-140/course/rigging.html']],
    gaps: [] },
  { n: 9, title: 'Welding symbols', status: 'ready',
    refs: ['I1 task 1: Standard welding symbols: arrows, supplementary symbols, weld-all-around, field weld, contour and finish', 'I1 task 2: Dimensioning of fillet welds (size, length, intermittent) and groove welds (groove size, effective throat, root opening, groove angle, backing)', 'I1 task 3: Plug, slot, spot, seam, flange and surfacing welds: size, pitch, number', 'I1 task 4: Bolted connections: thread symbols, UNC and UNF, metric threads'],
    can: ['Read every part of a welding symbol: arrow side, other side, both sides, tail, all around and field weld.', 'Turn a symbol into a weld size in inches or millimetres and a total weld length.', 'Count intermittent segments from length and pitch, and the gap between them.', 'Read a groove symbol and work out the bevel angle and the weld metal in a V.', 'Read inch and metric thread sizes and work out the pitch.'],
    res: [['Unit 9 page: every weld symbol and supplementary symbol, where the numbers go, intermittent counts, groove weld metal and thread sizes, worked with practice', 'programs/welding/intake-143/math/unit-09-welding-symbols.html'], ['Metal Fabricator Intake 140: Arc welding and welding symbols (key points and course pictures)', 'programs/metal-fabrication/intake-140/course/welding.html']],
    gaps: [] },
  { n: 10, title: 'Angles, protractors and bevels', status: 'ready',
    refs: ['I4 task 1: Basic terms; lines and points; angles and angle terms; basic theorems', 'I4 task 1: Apply the principles of angles; read protractor; calculate angles', 'B4: Cut is square (90°) or bevelled (37.5° or 30°) as per directions'],
    can: ['Name angles and use the angle rules for straight lines, triangles and parallel lines.', 'Read a protractor and a bevel protractor.', 'Find a missing angle, and the included angle of a groove from its bevels.'],
    res: [['Unit 10 page: angle rules, bevel and groove angles, bevel width, worked with practice', 'programs/welding/intake-143/math/unit-10-angles-and-bevels.html'], ['Numeracy Hub, Angles and Trig: protractor, degrees and minutes, angle relationships', HUB('angles')]],
    gaps: [] },
  { n: 11, title: 'Right triangles, geometric construction and exponents', status: 'ready',
    refs: ['I4 task 1: Right angle triangles', 'I4 task 1: Apply geometric constructions', 'I4 task 1: Exponents'],
    can: ['Use Pythagoras to find a side, and check a frame is square from its diagonals.', 'Use sine, cosine and tangent to find a side or an angle.', 'Bisect a line and an angle, and lay out a perpendicular, with a square and dividers.', 'Work with squares, cubes and powers of ten.'],
    res: [['Unit 11 page: Pythagoras, trig, fillet throat, exponents and constructions, worked with practice', 'programs/welding/intake-143/math/unit-11-triangles-construction-exponents.html'], ['Lesson 15: Right triangles and squaring', L('15')], ['Numeracy Hub, Angles and Trig: right-triangle trigonometry', HUB('angles')], ['Numeracy Hub, Fabrication, Module 5: Squaring and bracing', HUB('fab')], ['Study guide 8: Pythagoras and trusses', SG('lesson-08-pythagoras-and-trusses.html')]],
    gaps: [] },
  { n: 8, title: 'Drawings, layout and tolerances', status: 'ready',
    refs: ['I3 task 6: Types of dimensions, dimensioning curved surfaces, angular dimensioning, tolerance dimensions', 'I5 task 5: Construct template, conform to dimensional tolerances, checking layout', 'A4 achievement: fabricate a welding bevel/drill bit point gauge; layout a full-size pan'],
    can: ['Work out a missing dimension from a chain or from datum dimensions.', 'Find the largest and smallest size a tolerance allows, and check a part against it.', 'Lay out a template full size and check it.'],
    res: [['Unit 8 page: chain and datum dimensions, tolerances, pan and bevel gauge layout, worked with practice', 'programs/welding/intake-143/math/unit-08-drawings-layout-tolerances.html'], ['Numeracy Hub, Fabrication, Modules 3, 6 and 8: Layout, bending sheet and plate, scale drawings', HUB('fab')], ['Numeracy Hub, Volume and Layout', HUB('vlm')]],
    gaps: [] },
  { n: 7, title: 'Heat input', status: 'ready',
    refs: ['D5 task 2: Distortion control, rate of heat input/joules; distribute the heat input as uniformly as possible'],
    can: ['Work out heat input in joules from the volts, amps and travel speed.', 'See how a faster travel speed or a lower current changes the heat input.'],
    res: [['Unit 7 page: heat input from volts, amps and travel speed, worked with practice', 'programs/welding/intake-143/math/unit-07-heat-input.html']],
    gaps: [] },
  { n: 13, title: 'Costing and estimating: three columns with base plates', status: 'ready',
    refs: ['I7 task 1: Identify project costs: materials (weight, wastage), labour, consumables, transportation, lead time', 'I7 task 2: Calculate project cost for simple fabrication: weight; estimate labour and consumables', 'I7 achievement: cost a simple fabrication project of 3 structural columns complete with base plates, given project specifications and fixed costs'],
    can: ['Take off the steel for a small job and find its weight.', 'Allow for wastage, and price the material.', 'Estimate the labour and consumables, add shipping and handling, and total the job.'],
    res: [['Unit 13 page: the three-column job taken off, weighed and priced, worked with practice', 'programs/welding/intake-143/math/unit-13-costing-three-columns.html'], ['Lesson 22: Markup, margin and pricing a job', L('22')], ['Lesson 26: What a machine or crew costs per hour', L('26')], ['Lesson 28: Estimate a job time and cost', L('28')], ['Lesson 35: Material waste', L('35')], ['Numeracy Hub, Volume and Layout: materials takeoff', HUB('vlm')]],
    gaps: [] }
];
UNITS.sort((a, b) => a.n - b.n);

/* every math line in the outline, and the unit that covers it */
const MAP = [
  ['A3', 'Fractions: basic functions, averages, key terms, convert to percentages and decimals', [1, 2]],
  ['A3', 'Decimals: basic functions, decimal fractions, convert to feet and inches, convert to percentages', [2, 3]],
  ['A3', 'Whole numbers', [1]],
  ['A3', 'Ratio and proportion', [4]],
  ['A3', 'Metric and Imperial measurements; convert linear and volumetric measurements', [3]],
  ['A3', 'Geometric formulas: perimeter, area, volume', [5]],
  ['A3', 'Calculate the weight of a solid', [6]],
  ['A4', 'Measuring tools and systems of measuring; bevel/drill point gauge and pan layout', [1, 8]],
  ['A7', 'Specifying sheet, plate, bar, shape, tube and pipe sizes', [6]],
  ['A8', 'SWL calculations, sling angles, rated capacity for sling configurations', [12]],
  ['A8', 'Load weight (plate, shape, pipe), centre of gravity, SWL ratios, estimate weight of load', [6, 12]],
  ['D5', 'Rate of heat input/joules', [7]],
  ['I1', 'Welding symbols: standard and supplementary symbols; dimensioning of fillet, groove, plug, slot, spot and seam welds; bolted connections', [9]],
  ['I3', 'Scale rule; SI and Imperial units on drawings; dual dimensioning; tolerance and angular dimensions', [3, 4, 8]],
  ['I4', 'Angles, angle terms, theorems, protractor, calculate angles', [10]],
  ['I4', 'Right angle triangles, geometric constructions, exponents', [11]],
  ['I5', 'Templates, dimensional tolerances, checking layout', [8]],
  ['I7', 'Project costs and the cost of a simple fabrication', [13]]
];

/* check every resource exists */
UNITS.forEach(u => u.res.forEach(r => {
  const f = r[1].split('#')[0];
  if (!fs.existsSync(path.join(ROOT, f.endsWith('/') ? f + 'index.html' : f))) throw new Error('missing resource ' + r[1]);
}));
MAP.forEach(m => m[2].forEach(n => { if (!UNITS.find(u => u.n === n)) throw new Error('no unit ' + n); }));

const STATUS = { ready: ['Ready', 'Worked examples and practice are on the site.'], part: ['Partly built', 'Some lines have material; the gaps are listed.'], build: ['To build', 'Nothing on the site yet.'] };
const rel = p => '../../../' + p;
const unitHtml = u => '<section class="wc-unit" id="u' + u.n + '"><h3><span class="wc-n">Unit ' + u.n + '</span> ' + esc(u.title) +
  ' <span class="wc-s wc-' + u.status + '">' + STATUS[u.status][0] + '</span></h3>' +
  '<p class="wc-h">From the program outline</p><ul class="wc-refs">' + u.refs.map(r => '<li>' + esc(r) + '</li>').join('') + '</ul>' +
  '<p class="wc-h">The learner can</p><ul>' + u.can.map(c => '<li>' + esc(c) + '</li>').join('') + '</ul>' +
  (u.res.length ? '<p class="wc-h">On the site now</p><ul class="wc-res">' + u.res.map(r => '<li><a href="' + esc(rel(r[1])) + '">' + esc(r[0]) + '</a></li>').join('') + '</ul>' : '') +
  (u.gaps.length ? '<p class="wc-h">Still to build</p><ul class="wc-gaps">' + u.gaps.map(g => '<li>' + esc(g) + '</li>').join('') + '</ul>' : '') +
  '</section>';

const count = s => UNITS.filter(u => u.status === s).length;
const style = '.wc-unit{border:1px solid var(--line);border-left:6px solid var(--gold);border-radius:var(--radius);background:var(--surface);padding:12px 16px;margin:0 0 14px}' +
  '.wc-unit h3{margin:0 0 6px;display:flex;flex-wrap:wrap;gap:8px;align-items:baseline}.wc-n{color:var(--red-text)}' +
  '.wc-s{font-size:.8rem;font-weight:700;padding:2px 8px;border-radius:var(--radius);border:1px solid var(--line-strong)}' +
  '.wc-ready{background:var(--slate);color:var(--surface);border-color:var(--slate)}.wc-part{background:var(--gold-tint);color:var(--ink);border-color:var(--gold)}.wc-build{background:var(--surface);color:var(--red-text);border-color:var(--red)}' +
  '.wc-h{margin:10px 0 2px;font-weight:700}.wc-refs li{color:var(--muted)}.wc-gaps li::marker{content:"⚑ "}' +
  '.wc-tab{width:100%;border-collapse:collapse;margin:8px 0 18px}.wc-tab th,.wc-tab td{border:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}.wc-tab th{background:var(--bg)}' +
  '.wc-seq{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;padding:0;list-style:none}.wc-seq li{border:1px solid var(--line);border-radius:var(--radius);padding:8px 10px;background:var(--surface)}.wc-seq a{font-weight:700}';

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Math curriculum · Welder Foundation Intake 143 · ACCESS IS4S</title>
<link rel="icon" href="../../../brand/is4s-badge.svg" type="image/svg+xml">
<link rel="stylesheet" href="../../../brand/site.css">
<style>${style}</style>
</head>
<body>
<header class="site-head">
  <div class="wrap head-inner">
    <a href="../../../index.html"><img class="lockup" src="../../../brand/is4s-badge.svg" alt="ACCESS Indigenous Skills4Success" width="92" height="84"></a>
    <div class="head-text">
      <p class="crumb"><a href="index.html">← Intake 143</a></p>
      <p class="eyebrow">Programs · Welder Foundation · Intake 143</p>
      <h1>Math curriculum</h1>
      <p class="lede">The math a Welder Foundation learner needs, taken line by line from the SkilledTradesBC program outline.</p>
    </div>
  </div>
</header>
<main class="wrap">
<p class="about">The outline asks for math in two competencies: A3, basic trade math, and I4, angles, triangles and geometric construction. It also asks for calculations in rigging (A8), drawings (I3), welding symbols (I1), layout (I5), distortion (D5) and costing (I7). Thirteen units cover all of it, numbered in the order the Intake 143 math blocks teach them: number and units first, then measurement, weight, heat input, drawings and welding symbols, then angles, triangles and trig, with rigging and costing last. Line A and Line I are each 7% of the 840 hours of technical training, about 59 hours each. The math is part of those hours. The outline does not give the math its own hours.</p>
<section id="state"><h2>Where the curriculum stands</h2>
<p>${count('ready')} units are ready, ${count('part')} are partly built and ${count('build')} are still to build. Each unit lists the outline lines it covers, what the learner can do at the end, the material already on the site and what is still missing (⚑).</p>
<ol class="wc-seq">${UNITS.map(u => '<li><a href="#u' + u.n + '">Unit ' + u.n + ': ' + esc(u.title) + '</a><br><span class="wc-s wc-' + u.status + '">' + STATUS[u.status][0] + '</span></li>').join('')}</ol></section>
<section id="units"><h2>The units</h2>
${UNITS.map(unitHtml).join('\n')}</section>
<section id="map"><h2>Every math line in the outline</h2>
<p>Each line of the program outline that asks for a calculation, and the unit that teaches it.</p>
<table class="wc-tab"><thead><tr><th>Competency</th><th>Outline content</th><th>Unit</th></tr></thead><tbody>
${MAP.map(m => '<tr><td>' + m[0] + '</td><td>' + esc(m[1]) + '</td><td>' + m[2].map(n => '<a href="#u' + n + '">' + n + '</a>').join(', ') + '</td></tr>').join('')}
</tbody></table></section>
<section id="sources"><h2>Source</h2>
<p>SkilledTradesBC: <a href="${OUTLINE}">Welder Foundation Program Outline, April 2020 (harmonized)</a>. Competencies A3, A4, A7, A8, D5, I3, I4, I5 and I7. Checked 2026-12-04.</p></section>
</main>
<footer class="site-foot">
  <div class="wrap">
    <p>ACCESS Indigenous Skills4Success. Pages marked 🔒 are for instructors and ask for the instructor code.</p>
  </div>
</footer>
</body>
</html>
`;
fs.writeFileSync(OUT, page);
console.log('wrote', path.relative(ROOT, OUT), page.length, 'bytes;', UNITS.length, 'units,', MAP.length, 'outline lines');
