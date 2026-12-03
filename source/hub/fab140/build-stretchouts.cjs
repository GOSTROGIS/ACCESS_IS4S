'use strict';
/* Builds programs/metal-fabrication/intake-140/course/stretchouts.html: stretchout calculations, explained
   at length, with every part drawn in 3D and every number worked live by stretch-lab.js.
   The numbers quoted in the text come from the same solver the page runs, so text and lab agree.
   Run from the repo root: node source/hub/fab140/build-stretchouts.cjs */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '../../..');
const LAB_SRC = fs.readFileSync(path.join(__dirname, 'stretch-lab.js'), 'utf8');
const KIT_SRC = fs.readFileSync(path.join(ROOT, 'source/calc2/calc-kit.js'), 'utf8').replace(/<\/script/gi, '<\\/script');
const L = require('./stretch-lab.js');
const OUT = path.join(ROOT, 'programs/metal-fabrication/intake-140/course/stretchouts.html');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const PI = Math.PI;
const sol = key => { L.S.u = L.P[key].u; return L.solve(L.P[key]); };
const n = (v, dp) => String(+(+v).toFixed(dp === undefined ? 2 : dp));
const PRE = require('./presets.json').presets;
const scLink = (key, text) => '<a class="g-chip sl-sc" href="../../../../skills/numeracy/shape-canvas/#sc=' + Buffer.from(JSON.stringify(Object.assign({ v: 1 }, PRE[key])), 'utf8').toString('base64url') + '" target="_blank" rel="noopener">' + esc(text) + ' in Shape Canvas</a>';
const mini = (key, mean) => '<div class="sl-mini" data-mini="' + key + '"' + (mean ? ' data-mean' : '') + '></div>';
const btn3d = (key, text) => '<button type="button" class="g-chip" data-lab="' + key + '">' + esc(text) + '</button>';
const go = list => '<p class="g-row">' + list.map(x => btn3d(x[0], x[1])).join('') + '</p>';
const tab = (head, rows) => '<table class="pk-tab"><thead><tr>' + head.map(h => '<th>' + esc(h) + '</th>').join('') + '</tr></thead><tbody>' +
  rows.map(r => '<tr>' + r.map((c, i) => '<td>' + (i === r.length - 1 ? '<strong>' + esc(c) + '</strong>' : esc(c)) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
/* every key sequence on the page is played on the TI-30Xa engine at build time and must show its answer */
global.TI30 = require(path.join(ROOT, 'source/calc2/ti30.js'));
let keyCount = 0;
const playKeys = (seq, expect, where) => {
  const c = new global.TI30.Calc(); c.run(seq);
  if (Math.abs(c.value() - expect) > 1e-6 * Math.max(1, Math.abs(expect))) throw new Error('keys ' + where + ': "' + seq + '" shows ' + c.value() + ', expected ' + expect);
  keyCount++;
};
const calc = (label, seq, expect) => { playKeys(seq, expect, label); return '<div class="sl-calc" data-klab="' + esc(label) + '" data-seq="' + esc(seq) + '"></div>'; };
const steps = list => '<ol class="sl-steps">' + list.map(s => '<li><b>' + esc(s[0]) + '</b>' + esc(s[1]) + (s[2] ? calc(s[0], s[2], s[3]) : '') + '</li>').join('') + '</ol>';
const pair = (text, key, mean) => '<div class="sl-pair"><div>' + text + '</div>' + mini(key, mean) + '</div>';

/* numbers used in the text, all from the solver */
const ang = sol('angle'), ang12 = sol('angle12'), r55 = sol('r55'), br = sol('bracket'), e33 = sol('e33'), e36 = sol('e36');
const md220 = 220 - 5, ic = PI * (md220 - 5), oc = PI * (md220 + 5);
const trueR1 = 120 + 165 - 4 * 6 + PI * 9 / 2;

const sections = [
  ['what', 'What a stretchout is', pair(
    '<p>A stretchout is the flat piece of plate that, once it is rolled or bent, becomes the part on the drawing. The drawing gives the finished part: its outside sizes, its inside sizes or its radius. The fabricator works backwards to the flat plate: how wide, how long, where every bend line goes and which way it bends.</p>' +
    '<p>The length of the plate, measured across the bends, is the <strong>stretchout length</strong>. The other way, along the bend lines, is the length of the part, and it does not change. So a part 145 high rolled into a cylinder needs a plate 145 wide. Only the stretchout has to be worked out.</p>' +
    '<p>Turn the model. Drag the slider to the left to unroll it to the flat plate, and back to roll it up. The gold dashed line is the <strong>mean line</strong>: the one line that is the same length flat and formed. The plate is drawn 4 times thicker so it shows.</p>', 'cylmm', true)],
  ['mean', 'Why the mean line', pair(
    '<p>Bend a plate and the outside of the bend is pulled in tension, so it gets longer. The inside is squeezed in compression, so it gets shorter. Somewhere between them is a line that is neither pulled nor squeezed. That is the <strong>mean line</strong>, also called the neutral axis, and it is the only length that is the same before and after forming.</p>' +
    '<p>So any length that goes through a bend or a roll is worked on the mean line. In general work the mean line is taken at <strong>0.5 t</strong>, the middle of the plate. For work that needs a high degree of accuracy on thick plate it moves toward the inside, to <strong>0.4 t</strong> from the inside face. Use 0.5 t unless the job says otherwise.</p>' +
    '<p>On the model, red is the outside, grey the inside and gold dashed the mean line. Fold it and watch the outside open up and the inside close in while the gold line keeps its length. The plate is drawn 4 times thicker here so the three lines can be told apart.</p>', 'r55', true) +
    '<h3>The guide\'s cylinder, three ways</h3>' +
    tab(['Measured on', 'Diameter', 'Circumference', 'What happens'], [
      ['Inside', '220 − 2 × 5 = 210', n(ic) + ' mm', 'too short by ' + n(PI * md220 - ic) + ': the seam will not close'],
      ['Mean line', '220 − 5 = 215', n(PI * md220) + ' mm', 'right: the plate is 145 × 5 × 675'],
      ['Outside', '220', n(oc) + ' mm', 'too long by ' + n(oc - PI * md220) + ': the ends overlap']]) +
    '<p>The difference between the three is π × t each way, no matter how big the cylinder is: π × 5 = ' + n(PI * 5) + ' mm here. On thin plate it is small. On 25 mm plate it is 78.5 mm, which is why the mean line matters.</p>'],
  ['radius', 'Dimensions of a radius', '<p>Every rolled or radiused part has three of each size: inside, mean and outside. They are always t ÷ 2 apart on a radius and t apart on a diameter. Learn this table and every stretchout question becomes the same question: find the mean size, then multiply.</p>' +
    tab(['', 'Inside', 'Mean', 'Outside'], [['Radius', 'IR (the sweep)', 'MR = IR + 1/2 t', 'OR = MR + 1/2 t'], ['Diameter', 'ID = IR × 2', 'MD = ID + t', 'OD = MD + t'], ['Circumference', 'ID × π', 'MD × π', 'OD × π']]) +
    '<p>Read it backwards too: MD = OD − t, and MR = OR − 1/2 t. A drawing that gives the outside diameter of a tank is read with MD = OD − t.</p>'],
  ['cyl', 'Cylinders, worked in full', pair(
    '<p>The guide\'s example: a cylinder 220 mm outside diameter, from 5 mm plate, 145 mm high.</p>' +
    steps([['1. Find the mean diameter.', 'The drawing gives the outside, so MD = OD − t = 220 − 5 = 215 mm.', '220 − 5 =', 215],
      ['2. Find the mean circumference.', 'MC = π × MD = 3.1416 × 215 = 675.44 mm.', '220 − 5 = × π =', PI * 215],
      ['3. Round only now.', '675 mm.'],
      ['4. Write the plate size.', 'Width × thickness × length, the long side last: 145 × 5 × 675. The long side is last so the grain direction can be read off the size.']]) +
    '<p>The calculated stretchout runs with the grain of the plate. For highly stressed jobs, pressure vessels and boilers, the rolling direction must be across the grain to keep cracking and failure down. Use some judgement on other jobs too: a long-term low stress can still fail.</p>', 'cylmm') +
    '<p class="g-row">' + scLink('so-cyl', 'Open this cylinder') + '</p>' +
    go([['e22', 'Exercise 2 · 2 in the lab'], ['e23', 'Exercise 2 · 3'], ['e24', 'Exercise 2 · 4'], ['e25', 'Exercise 2 · 5'], ['e26', 'Exercise 2 · 6']])],
  ['rule1', 'Rule 1: 90° bends in plate 3/8" (10 mm) or less', pair(
    '<p>For a 90° bend in plate 3/8" (10 mm) thick or less, work the <strong>inside</strong> size of every straight leg and add them. Each leg loses 1 × t at every side that has a bend.</p>' +
    steps([['Leg A', '120 outside − 6 = 114', '120 − 6 =', 114], ['Leg B', '165 outside − 6 = 159', '165 − 6 =', 159], ['Stretchout', '114 + 159 = ' + n(ang.total, 0) + ', plate ' + ang.plate, '( 120 − 6 ) + ( 165 − 6 ) =', 273], ['Lay out', 'Bend line at 114 from the left end, BEND UP 90°, witness marks at both edges.']]) +
    '<p><strong>Why it works.</strong> As the plate is pressed into the vee block, the two legs that were in one plane end up at 90° and the extra t comes back at the outside of the corner. That is how the 6 mm taken off each leg is returned and the outside sizes (120 and 165) are held.</p>' +
    '<p><strong>How close is it?</strong> If the corner forms to an inside radius equal to t, the true mean line is (120 − 12) + (165 − 12) + π × 9 ÷ 2 = ' + n(trueR1) + ' mm. The rule gives 273, ' + n(273 - trueR1) + ' mm more. That is the small error the guide accepts in exchange for a quick, reliable rule. It adds up with every bend and with thicker plate, so press a trial bend and check it before a run.</p>' + calc('The true mean line, inside radius = t', '( 120 − 12 ) + ( 165 − 12 ) + π × 9 ÷ 2 =', trueR1), 'angle') +
    '<h3>Many bends: the guide\'s bracket, 1/4" plate</h3>' + pair(
      '<p>Count the bends at each end of each leg. A leg with a bend at both ends loses 2 × t. A leg given as an inside size already has the plate taken off, so it is used as it is.</p>' +
      steps([['Section A', '4 − 1/4 = 3 3/4"', '4 − 0.25 =', 3.75], ['Section B', '8 1/2 − (1/4 + 1/4) = 8"', '8.5 − 0.25 − 0.25 =', 8], ['Section C', 'given as 6" inside: no calculation'], ['Section E', '8 1/2 − 1/4 = 8 1/4"', '8.5 − 0.25 =', 8.25], ['Total', '3 3/4 + 8 + 6 + 8 1/4 = 26" = 2\'-2", plate 20 × 1/4 × 2\'-2"', '3.75 + 8 + 6 + 8.25 =', 26], ['Bend directions', 'Look at the end view from one side and keep to it: DOWN 90°, UP 90°, UP 90°. Bend UP wherever you can, because a line marked DOWN has to be carried to the other face.']]) +
      '<p>The lab enters section C as 6 + 1/4 + 1/4 = 6 1/2" outside, so the same rule gives the same ' + L.frac(br.total, true) + '.</p>', 'bracket') +
    '<p class="g-row">' + scLink('so-r1', 'Open the 6 mm angle') + '</p>' +
    go([['e11', 'Exercise 1 · 1'], ['e12', 'Exercise 1 · 2'], ['e13', 'Exercise 1 · 3'], ['e14', 'Exercise 1 · 4'], ['e15', 'Exercise 1 · 5'], ['e16', 'Exercise 1 · 6'], ['e31', 'Exercise 3 · 1'], ['post', 'Angle post mb'], ['postma', 'Angle post ma']])],
  ['rule2', 'Rule 2: 90° bends in plate 7/16" (11 mm) or more', pair(
    '<p>Thick plate cannot be bent sharp without cracking at the bend line, so it is worked on the <strong>mean</strong> length: each leg loses t ÷ 2 at every side that has a bend. An inside size gains t ÷ 2 at each bend instead.</p>' +
    steps([['Leg A', '120 outside − 12 ÷ 2 = 114', '120 − 12 ÷ 2 =', 114], ['Leg B', '165 outside − 6 = 159', '165 − 12 ÷ 2 =', 159], ['Stretchout', '114 + 159 = ' + n(ang12.total, 0) + ', plate ' + ang12.plate, '( 120 − 12 ÷ 2 ) + ( 165 − 12 ÷ 2 ) =', 273], ['Inside sizes', 'In 1/2" plate a 6" inside section becomes 6 + 1/4 + 1/4 = 6 1/2". The guide\'s 1/2" bracket comes to 3 3/4 + 8 + 6 1/2 + 8 1/4 = 26 1/2" = 2\'-2 1/2".', '3.75 + 8 + ( 6 + 0.25 + 0.25 ) + 8.25 =', 26.5]]) +
    '<p>Between 3/8" and 7/16" (10 and 11 mm) there is no standard plate. If one turns up, ask which rule the shop wants.</p>', 'angle12') + '<p class="g-row">' + scLink('so-r2', 'Open the 12 mm angle') + '</p>'],
  ['rule3', 'Rule 3: a radius is given', pair(
    '<p>Any time a bend is given a radius, use the <strong>stretchout formula</strong> for that bend, whatever the thickness. Use the inside dimension method only where a corner has no radius given.</p>' +
    '<p>A radiused section is part of a full cylinder. A full cylinder is 360°, so a bend of any angle is that fraction of the full mean circumference:</p>' +
    '<p class="sl-eq">S.O. = π × MD × angle ÷ 360 = π × MR × angle ÷ 180, with MR = IR + t ÷ 2</p>' +
    '<p>Halving MD and 360 gives the MR form, which is the one to use, because drawings give a radius.</p>' +
    steps([['Straight legs', 'Each leg next to the radius loses t + R: X = 165 − (6 + 55) = 104, Y = 120 − (6 + 55) = 59', '165 − ( 6 + 55 ) =', 104], ['Mean radius', 'MR = 55 + 3 = 58', '55 + 6 ÷ 2 =', 58], ['The radius', 'S.O. = π × 58 × 90 ÷ 180 = 91.11 → 91', '( 55 + 6 ÷ 2 ) × π × 90 ÷ 180 =', PI * 58 / 2], ['Total', '104 + 59 + 91 = 254, plate ' + r55.plate, '( 165 − ( 6 + 55 ) ) + ( 120 − ( 6 + 55 ) ) + ( 55 + 6 ÷ 2 ) × π × 90 ÷ 180 =', 163 + PI * 29], ['Small radius', 'The same angle with R6 inside: 153 + 108 + π × 9 × 90 ÷ 180 (14) = 275. A radius changes the answer, so never ignore one that is given.', '( 165 − 12 ) + ( 120 − 12 ) + ( 6 + 6 ÷ 2 ) × π × 90 ÷ 180 =', 261 + PI * 4.5]]), 'r55', true) +
    '<p class="g-row">' + scLink('so-r3', 'Open the R55 angle') + '</p>' +
    go([['e32', 'Exercise 3 · 2'], ['e34', 'Exercise 3 · 4'], ['e35', 'Exercise 3 · 5'], ['e36', 'Exercise 3 · 6'], ['guard', 'Coupling guard wrapper']])],
  ['partial', 'Rolled sections and shells', pair(
    '<p>A trough or shell rolled through part of a circle is Rule 3 on its own: one radius and no straight legs. Exercise 3 · 3 is 950 inside radius through 130° in 12 mm plate.</p>' +
    steps([['Mean radius', 'MR = 950 + 12 ÷ 2 = 956', '950 + 12 ÷ 2 =', 956], ['Stretchout', 'π × 956 × 130 ÷ 180 = ' + n(e33.total) + ' → ' + Math.round(e33.total), '( 950 + 12 ÷ 2 ) × π × 130 ÷ 180 =', e33.total], ['Check by the circle', 'π × 1912 = ' + n(PI * 1912) + ' for the full circle, × 130 ÷ 360 = ' + n(PI * 1912 * 130 / 360), '1912 × π × 130 ÷ 360 =', PI * 1912 * 130 / 360], ['Plate', e33.plate]]) +
    '<p>The tank saddle wrapper is the same job: 130° rolled to the tank, worked on MD = ID + t.</p>', 'e33') +
    go([['saddle', 'Tank saddle wrapper'], ['elbow', 'The elbow shell'], ['ringO', 'Outer ring'], ['ringI', 'Inner ring']])],
  ['mixed', 'Mixed parts: sharp bends and radii together', pair(
    '<p>Most real parts mix the rules. Work each corner by its own rule, then add everything. Exercise 3 · 6 is 3 mm plate (Rule 1 for the sharp flanges) with a 90 IR and a 40 IR (Rule 3).</p>' +
    steps(e36.steps.slice(2, 10)) +
    '<p>Total ' + Math.round(e36.total) + ' mm, plate ' + e36.plate + '.</p>', 'e36')],
  ['layout', 'From the numbers to the plate', '<p>The last step is a sketch of the plate before forming that a shear operator and a press operator can work from without asking. It shows:</p><ul class="points">' +
    '<li><b>The plate size</b>Width × thickness × length, the long side last, and how many are required.</li>' +
    '<li><b>Every bend line</b>Dimensioned from one end, with a witness mark (◇) at both edges so the line can be found after the layout is rubbed off.</li>' +
    '<li><b>UP or DOWN and the angle</b>On every line. Decide which face you are looking at, then keep to it. UP wherever you can.</li>' +
    '<li><b>Radiused sections</b>Where the roll starts and stops, the inside radius and the angle.</li>' +
    '<li><b>Grain</b>The stretchout runs with the grain unless the job is highly stressed. If no grain direction is shown on the print, ask.</li></ul>' +
    '<p>The lab draws this sketch for every part, under the 3D model.</p>'],
  ['press', 'At the press brake', '<ul class="points">' +
    '<li><b>Inside radius at least t</b>Sharp bends stretch the outside so far that it can crack. A 6 mm plate bent 90° gets an inside radius of no less than 6 mm.</li>' +
    '<li><b>Vee die opening 8 × t</b>When the bend radius equals the plate thickness. 6 mm plate: 48 mm. 1/4" (6.4 mm) plate: 2".' + calc('Vee die for 6 mm plate', '8 × 6 =', 48) + '</li>' +
    '<li><b>Trial bend</b>The error grows with the thickness and the number of bends. When the size matters, press a test piece and measure it before the run.</li>' +
    '<li><b>Other things that move the bend</b>The vee opening, the type of metal and the grain. Allow for them, and form a test piece first if you can.</li></ul>'],
  ['units', 'Units and rounding', '<ul class="points">' +
    '<li><b>mm to inches</b>mm ÷ 25.4. 8 mm ÷ 25.4 = 0.315", which is 5/16".' + calc('8 mm in inches', '8 ÷ 25.4 =', 8 / 25.4) + '</li>' +
    '<li><b>Inches to mm</b>inches × 25.4. 3/8" = 9.525 mm, so 3/8" plate counts as 10 mm for the rules.' + calc('3/8" in mm', '3 ÷ 8 × 25.4 =', 9.525) + '</li>' +
    '<li><b>Round once, at the end</b>Carry the decimals through the working and round the total: to the nearest mm, or to the nearest 1/16". Rounding each leg first can be out by a sixteenth or more on a part with many bends.</li>' +
    '<li><b>Write it the shop way</b>Width in inches, thickness in inches (or gauge), length in feet and inches: 4 1/4" × 3/8" × 1\'-2".</li></ul>'],
  ['mistakes', 'Mistakes to watch for', '<ul class="points">' +
    '<li><b>Rolling to the inside or outside diameter</b>The seam will be out by π × t. Always the mean diameter.</li>' +
    '<li><b>Taking t off a leg once when it has two bends</b>Count the bends at each end of every leg.</li>' +
    '<li><b>Taking t off an inside size</b>An inside size already has the plate taken off. Use it as it is (Rule 1) or add t ÷ 2 a bend (Rule 2).</li>' +
    '<li><b>Ignoring a given radius</b>A given radius always uses the stretchout formula, even on thin plate.</li>' +
    '<li><b>Using the outside or inside radius in the formula</b>MR = IR + t ÷ 2.</li>' +
    '<li><b>Forgetting t + R</b>A leg next to a radius loses t + R, not t.</li>' +
    '<li><b>Mixing the order of the plate size</b>The long side goes last.</li>' +
    '<li><b>No bend directions</b>A plate without UP and DOWN on every line will be bent wrong half the time.</li></ul>']
];

const labHtml = '<section id="lab"><h2>The stretchout lab</h2>' +
  '<p>Pick a part, or type your own sizes. Every number below is worked again as you type, with the key presses on the TI-30Xa, the Sharp EL-531XT and the HP-15C under each step: the rule it uses, every leg, every radius, the total, the plate size and where the bend lines go. The part is drawn in 3D. Drag it to turn it, use the slider to unfold it to the flat stretchout, and press Fold to watch it form.</p>' +
  '<div class="g-row"><label class="sl-in">Part <select id="slPick" aria-label="Part to work"></select></label>' +
  '<label><input type="radio" name="slU" value="mm"> mm</label><label><input type="radio" name="slU" value="in"> inches</label></div>' +
  '<div class="sl-grid"><div class="sl-view"><canvas id="slCv" tabindex="0" aria-label="3D model of the part. Drag or use the arrow keys to turn it."></canvas>' +
  '<div class="g-row"><label class="sl-in">Flat ⟷ formed <input id="slFold" type="range" min="0" max="100" value="100"></label><button type="button" class="g-chip" id="slPlay">Fold / unfold</button>' +
  '<label><input id="slSpin" type="checkbox" checked> Turn</label><label><input id="slMean" type="checkbox" checked> Inside, mean and outside lines</label><label><input id="slThk" type="checkbox"> Draw the plate 4 × thicker</label><label><input id="slLbl" type="checkbox" checked> Stretchout sizes on the model</label></div>' +
  '<p class="g-hint">Red: the outside face and the bend lines. Grey: the inside. Gold dashed: the mean line, the one that keeps its length. The numbers on the model are the stretchout length of each leg and radius, the same as on the flat plate. Draw the plate thicker to see the three lines pull apart in a bend.</p></div>' +
  '<div class="sl-side"><p id="slAns" class="sl-ans" aria-live="polite"></p><div id="slForm" class="sl-form"></div><p id="slNote" class="note"></p></div></div>' +
  '<h3>Worked, step by step</h3><ol id="slSteps" class="sl-steps"></ol>' +
  '<h3>Inside, mean and outside</h3><div id="slCmp"></div>' +
  '<h3>The plate before forming</h3><div id="slFlat" class="sl-flat"></div>' +
  '<h3>Layout</h3><div id="slLay"></div></section>';

const style = '.sl-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;align-items:start}' +
  '.sl-view canvas,.sl-mini canvas{width:100%;height:440px;display:block;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);touch-action:none;cursor:grab}' +
  '.sl-mini canvas{height:280px}.sl-view canvas:focus-visible,.sl-mini canvas:focus-visible{outline:3px solid var(--focus);outline-offset:2px}' +
  '.sl-form{display:grid;gap:8px}.sl-in{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-weight:600}' +
  '.sl-in input[type=number],.sl-in select,.sl-j input,.sl-j select{font:inherit;min-height:44px;padding:4px 8px;border:2px solid var(--line-strong);border-radius:var(--radius);background:var(--surface);color:var(--ink);max-width:12rem}' +
  '.sl-in input[type=range]{min-width:12rem}.sl-legs{display:grid;gap:6px}' +
  '.sl-j{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:6px 10px;margin-left:14px;border-left:4px solid var(--red);background:var(--gold-tint);border-radius:var(--radius)}.sl-j input{width:6rem}' +
  '.sl-ans{font-size:1.2rem;font-weight:700;margin:0 0 10px;padding:10px 12px;background:var(--gold-tint);border-radius:var(--radius)}' +
  '.sl-steps{padding-left:0;list-style:none}.sl-steps li{padding:10px 14px;margin:0 0 8px;background:var(--surface);border:1px solid var(--line);border-left:6px solid var(--gold);border-radius:var(--radius)}.sl-steps b{display:block}' +
  '.sl-flat svg{width:100%;height:auto;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius)}' +
  '.sl-pair{display:grid;grid-template-columns:1.2fr 1fr;gap:16px;align-items:start}.sl-cap{margin:6px 0 0}.sl-eq{font-size:1.15rem;font-weight:700;padding:10px 14px;background:var(--gold-tint);border-radius:var(--radius)}' +
  '.sl-calc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;margin-top:8px}.sl-tk{padding:12px 14px;border:1px solid var(--line);border-left:4px solid var(--slate);border-radius:var(--radius);background:var(--surface)}.sl-tk[data-calc-model=el531xt]{border-left-color:var(--gold)}.sl-tk[data-calc-model=hp15c]{border-left-color:var(--red)}.sl-calc-note{margin:4px 0 0;font-size:.85rem;color:var(--muted)}.sl-steps .sl-calc b{display:inline}' +
  '@media (max-width:768px){.sl-grid,.sl-pair{grid-template-columns:1fr}.sl-view canvas{height:300px}}';

const nav = [['lab', 'The lab']].concat(sections.map(s => [s[0], s[1].replace(/:.*/, '')]));
const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Stretchout calculations in 3D · Metal Fabricator Intake 140 · ACCESS IS4S</title>
<link rel="icon" href="../../../../brand/is4s-badge.svg" type="image/svg+xml">
<link rel="stylesheet" href="../../../../brand/site.css">
<link rel="stylesheet" href="../study-guides/guide.css">
<link rel="stylesheet" href="course.css">
<style>${style}</style>
</head>
<body class="guide">
<header class="site-head">
  <div class="wrap head-inner">
    <a href="../../../../index.html"><img class="lockup" src="../../../../brand/is4s-badge.svg" alt="ACCESS Indigenous Skills4Success" width="92" height="84"></a>
    <div class="head-text">
      <p class="crumb"><a href="../index.html">← Intake 140</a> · <a href="formed-parts.html">Formed parts in 3D</a></p>
      <p class="eyebrow">Metal Fabricator Foundation · Intake 140 · Layout</p>
      <h1>Stretchout calculations in 3D</h1>
    </div>
  </div>
</header>
<main class="wrap">
<p class="goal">Work out the flat plate for any formed or rolled part, know why each rule works, and see every part fold up in 3D.</p>
<ul class="mod-nav">${nav.map(x => '<li><a href="#' + x[0] + '">' + esc(x[1]) + '</a></li>').join('')}</ul>
<p>From the learning guide, Steel Foundation and Apprenticeship Level 1, section 2: calculate and lay out stretchouts of formed plate shapes. Every model on this page is 3D: drag to turn it, slide to unfold it. Every number is worked by the page, so change a size in the lab and the whole working follows. Under each step are the key presses for the TI-30Xa, the Sharp EL-531XT and the HP-15C, with what the screen shows; Run plays them on that calculator, and the Calculator button at the bottom right opens any of the three.</p>
${labHtml}
${sections.map(s => '<section id="' + s[0] + '"><h2>' + esc(s[1]) + '</h2>' + s[2] + '</section>').join('\n')}
</main>
<footer class="site-foot">
  <div class="wrap">
    <p>ACCESS Indigenous Skills4Success. The rules are from the Steel Foundation and Apprenticeship Level 1 learning guide, section 2.</p>
  </div>
</footer>
<script id="js-calc-kit">
${KIT_SRC}
</script>
<script>
${LAB_SRC}
</script>
</body>
</html>
`;
fs.writeFileSync(OUT, page);
console.log('wrote', path.relative(ROOT, OUT), page.length, 'bytes,', keyCount, 'key sequences checked');
