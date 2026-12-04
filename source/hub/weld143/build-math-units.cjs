'use strict';
/* Builds the Welder Foundation Intake 143 math unit pages under programs/welding/intake-143/math/.
   Unit 12: rigging math. Unit 7: heat input. Every number in the text is worked here, and every key sequence
   is played on the TI-30Xa engine at build time and must show the answer the text gives.
   Run from the repo root: node source/hub/weld143/build-math-units.cjs */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '../../..');
const OUTDIR = path.join(ROOT, 'programs/welding/intake-143/math');
const DRAW_SRC = fs.readFileSync(path.join(__dirname, 'wm-draw.js'), 'utf8');
const KIT_SRC = fs.readFileSync(path.join(ROOT, 'source/calc2/calc-kit.js'), 'utf8').replace(/<\/script/gi, '<\\/script');
global.TI30 = require(path.join(ROOT, 'source/calc2/ti30.js'));

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const r = (v, dp) => +(+v).toFixed(dp === undefined ? 2 : dp);
const D = Math.PI / 180;
let keyCount = 0;
const calc = (label, seq, expect) => {
  const c = new global.TI30.Calc(); c.run(seq);
  if (Math.abs(c.value() - expect) > 1e-6 * Math.max(1, Math.abs(expect))) throw new Error('keys "' + seq + '" show ' + c.value() + ', expected ' + expect);
  keyCount++;
  return '<div class="sl-calc" data-klab="' + esc(label) + '" data-seq="' + esc(seq) + '"></div>';
};
/* a worked step: [title, text, keys, expected value] */
const steps = list => '<ol class="wm-steps">' + list.map(s => '<li><b>' + esc(s[0]) + '</b>' + s[1] + (s[2] ? calc(s[0], s[2], s[3]) : '') + '</li>').join('') + '</ol>';
const tab = (head, rows) => '<table class="wm-tab"><thead><tr>' + head.map(h => '<th>' + esc(h) + '</th>').join('') + '</tr></thead><tbody>' +
  rows.map(row => '<tr>' + row.map(c => '<td>' + esc(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
const practice = list => '<ol class="wm-prac">' + list.map(p => '<li>' + p[0] + '<details><summary>Answer</summary>' + p[1] + '</details></li>').join('') + '</ol>';
const src = list => '<ul>' + list.map(s => '<li><a href="' + esc(s[1]) + '" rel="noopener">' + esc(s[0]) + '</a>' + (s[2] ? ': ' + esc(s[2]) : '') + '</li>').join('') + '</ul>';

const WSBC = 'https://www.worksafebc.com/en/law-policy/occupational-health-safety/searchable-ohs-regulation/ohs-regulation/part-15-rigging';
const OUTLINE = 'https://skilledtradesbc.ca/sites/default/files/2025-07/welder-foundation-program-outline-april-2020-harmonized.pdf';

/* ===================== Unit 12: rigging ===================== */
const STEEL = 7850;                                 /* kg per cubic metre */
const plate = 2.4 * 1.2 * 0.012 * STEEL;            /* 271.296 kg */
const wKgM = 26.6, wLen = 6, beam = wKgM * wLen;    /* W200x27, CISC table mass */
const bp = 0.3 * 0.3 * 0.02 * STEEL;                /* base plate 300 x 300 x 20 */
const cg = (bp * 0.01 + beam * (0.02 + wLen / 2)) / (bp + beam);
const pipeKgM = 0.02466 * 7.11 * (168.3 - 7.11);    /* NPS 6 Sch 40 */
const pipe = pipeKgM * 6;
const share = plate / 2;
const leg45 = share / Math.cos(45 * D);
const swl45 = 500 * 0.70;
const ihsa = [0, 30, 45, 60].map(a => [a, 500 / Math.cos(a * D)]);  /* angle from vertical, 1000 lb two legs */

const u7 = {
  file: 'unit-12-rigging.html', n: 12, title: 'Rigging math: load weight, centre of gravity, safe working load',
  goal: 'Estimate what a load weighs, find where it balances, and check that the slings are rated for the load on each leg at the angle they hang.',
  refs: 'Outline competency A8: perform safe working load calculations; wire rope SWL; sling angles and rated capacity; centre of gravity; WorkSafeBC Part 15; plan a lift and estimate the weight of the load.',
  sections: [
    ['weight', 'Step 1: what does the load weigh?',
      '<p>Every lift starts with the weight. Steel weighs <strong>7850 kg per cubic metre</strong>. Work every size in metres, find the volume, then multiply by 7850.</p>' +
      '<h3>Plate</h3><p>A plate 2400 × 1200 × 12 mm. In metres: 2.4 × 1.2 × 0.012.</p>' +
      steps([['Volume × density', 'Mass = 2.4 × 1.2 × 0.012 × 7850 = <strong>' + r(plate, 1) + ' kg</strong>', '2.4 × 1.2 × .012 × 7850 =', plate]]) +
      '<h3>Structural shapes: read it off the name</h3><p>Canadian W, S, HP and C shapes are named by depth and mass: in <strong>W200x27</strong>, 200 is the nominal depth in mm and 27 is the mass in kg per metre, rounded. The CISC section table gives the exact mass, 26.6 kg/m. Angles and HSS are named by their sizes, so their mass comes from the table.</p>' +
      steps([['Mass per metre × length', 'A W200x27 beam 6 m long: 26.6 × 6 = <strong>' + r(beam, 1) + ' kg</strong>', '26.6 × 6 =', beam]]) +
      '<h3>Pipe</h3><p>For steel pipe, mass per metre = <strong>0.02466 × t × (OD − t)</strong>, with the outside diameter OD and the wall t in millimetres. This is the ASME B36.10 formula; the pipe tables are worked from it. NPS 6 Schedule 40 is 168.3 mm OD with a 7.11 mm wall.</p>' +
      steps([['Mass per metre', '0.02466 × 7.11 × (168.3 − 7.11) = ' + r(pipeKgM, 2) + ' kg/m', '.02466 × 7.11 × ( 168.3 − 7.11 ) =', pipeKgM],
        ['× length', 'A 6 m length: ' + r(pipeKgM, 2) + ' × 6 = <strong>' + r(pipe, 1) + ' kg</strong>', '.02466 × 7.11 × ( 168.3 − 7.11 ) × 6 =', pipe]]) +
      '<p class="note">These are calculated weights. Real steel varies a little with mill tolerance, and coatings, fittings and anything welded on add weight. When the weight is close to a rating, round up, never down.</p>'],
    ['cg', 'Step 2: where does it balance?',
      '<p>The <strong>centre of gravity</strong> (CG) is the balance point. Hook over the CG and the load hangs level; hook off it and the load tilts toward the heavy end until the CG is under the hook. For one plain piece the CG is in the middle. For pieces welded together, take moments from one end:</p>' +
      '<p class="wm-eq">CG = (w₁ × x₁ + w₂ × x₂ + …) ÷ (w₁ + w₂ + …)</p>' +
      '<p>where each w is the weight of a piece and each x is the distance from the end to that piece\'s own centre.</p>' +
      '<p>A column: the W200x27 above, 6 m long (' + r(beam, 1) + ' kg), with a base plate 300 × 300 × 20 mm welded on the end. The plate weighs 0.3 × 0.3 × 0.02 × 7850 = ' + r(bp, 2) + ' kg. Measure from the bottom of the plate: the plate\'s centre is 0.01 m up, the beam\'s centre is 0.02 + 3 = 3.02 m up.</p>' +
      steps([['Base plate weight', '0.3 × 0.3 × 0.02 × 7850 = ' + r(bp, 2) + ' kg', '.3 × .3 × .02 × 7850 =', bp],
        ['Moments ÷ total weight', '(' + r(bp, 2) + ' × 0.01 + ' + r(beam, 1) + ' × 3.02) ÷ (' + r(bp, 2) + ' + ' + r(beam, 1) + ') = <strong>' + r(cg, 3) + ' m</strong> from the bottom', '( 14.13 × .01 + 159.6 × 3.02 ) ÷ ( 14.13 + 159.6 ) =', (14.13 * 0.01 + 159.6 * 3.02) / (14.13 + 159.6)]]) +
      '<p>The CG has moved ' + r((3.02 - cg) * 1000, 0) + ' mm toward the plate end, from the middle of the beam. Set the hook or the choker over that point to lift it level.</p>'],
    ['angle', 'Step 3: the sling angle',
      '<p>A load hung straight down on two legs puts half its weight in each leg. Spread the legs out and each leg pulls sideways as well as up. Only the upward part holds the load, so <strong>the tension in each leg goes up as the legs spread</strong>, even though the load has not changed.</p>' +
      '<p class="wm-eq">Tension in each leg = (load ÷ number of legs) ÷ cos (angle from vertical)</p>' +
      '<p>The same thing measured from the horizontal: tension = (load ÷ legs) × L ÷ H, where L is the sling length and H the height from the hook to the load. L ÷ H is the <em>load angle factor</em>. Both ways give the same answer.</p>' +
      '<h3>A 1000 lb load on a two-leg sling</h3>' +
      tab(['Leg angle from vertical', 'Same angle from horizontal', 'Load angle factor', 'Tension in each leg'],
        ihsa.map(a => [a[0] + '°', (90 - a[0]) + '°', r(1 / Math.cos(a[0] * D), 3).toFixed(3), r(a[1], 0) + ' lb'])) +
      '<p>At 60° from vertical, each leg of a two-leg sling carries the <strong>whole</strong> load. Past that, the tension climbs very fast.</p>' +
      steps([['Tension at 45° from vertical', '1000 ÷ 2 ÷ cos 45° = ' + r(500 / Math.cos(45 * D), 1) + ' lb in each leg', '1000 ÷ 2 ÷ 45 cos =', 500 / Math.cos(45 * D)]]) +
      '<p class="note">Set the calculator to degrees (DEG on the screen) before any trig. Measure the angle from vertical for the WorkSafeBC table below; many rigging cards measure it from horizontal, so check which one a chart uses.</p>'],
    ['wll', 'Step 4: is the sling rated for it? WorkSafeBC Part 15',
      '<p>Every sling is marked with its working load limit (WLL), the most it may carry hanging straight. In BC the rules are in Part 15 of the Occupational Health and Safety Regulation:</p>' +
      '<ul><li><strong>15.33</strong>: the WLL of a sling assembly must not exceed the WLL of any part of it; a sling with more than 3 legs is rated as if only 3 legs carry the load; no single leg of a bridle may carry more than its own WLL.</li>' +
      '<li><strong>15.34</strong>: if a sling lifts at an angle from vertical, the design factors must be kept and the WLL must be reduced, either by a qualified person or the manufacturer, or by Table 15-3.</li></ul>' +
      '<h3>Table 15-3: WLL reductions for slings at an angle</h3>' +
      tab(['Angle between the sling leg and vertical', 'Reduce WLL to'], [['up to 30°', '90%'], ['over 30° up to 45°', '70%'], ['over 45° up to 60°', '50%'], ['over 60°', 'not permitted unless part of an engineered lift']]) +
      '<h3>The full check, worked</h3><p>The ' + r(plate, 1) + ' kg plate is lifted on a two-leg bridle, each leg marked WLL 500 kg, the legs hanging 45° from vertical.</p>' +
      steps([['Share per leg', r(plate, 1) + ' ÷ 2 = ' + r(share, 1) + ' kg', '271.296 ÷ 2 =', share],
        ['Tension in each leg', r(share, 1) + ' ÷ cos 45° = ' + r(leg45, 1) + ' kg', '271.296 ÷ 2 ÷ 45 cos =', leg45],
        ['Reduced WLL (Table 15-3, over 30° up to 45°: 70%)', '500 × 0.70 = ' + r(swl45, 0) + ' kg', '500 × .7 =', swl45],
        ['Compare', r(leg45, 1) + ' kg is under ' + r(swl45, 0) + ' kg, so the slings are rated for this lift. Each leg is at ' + r(leg45 / swl45 * 100, 0) + '% of its reduced WLL.', '271.296 ÷ 2 ÷ 45 cos ÷ 350 × 100 =', leg45 / swl45 * 100]]) +
      '<p>Part 15 also sets the minimum design factor (breaking strength ÷ WLL) in Table 15-1: 5 for wire rope, synthetic web, roundslings and fibre rope slings, 4 for alloy steel chain slings, and at least 10 for anything supporting workers. That factor is already built into the WLL on the tag; you do not divide by it again.</p>'],
    ['try', 'Work it yourself',
      '<div class="wm-live" id="rigLive"><div class="wm-in"><label>Load, kg <input type="number" id="rgW" value="' + r(plate, 1) + '" min="0" step="any"></label>' +
      '<label>Legs carrying it <select id="rgN"><option>1</option><option selected>2</option><option>3</option><option value="3">4 (counted as 3, 15.33)</option></select></label>' +
      '<label>Angle from vertical, ° <input type="number" id="rgA" value="45" min="0" max="89" step="any"></label>' +
      '<label>WLL on each tag, kg <input type="number" id="rgL" value="500" min="0" step="any"></label></div>' +
      '<p id="rgOut" class="wm-ans" aria-live="polite"></p></div>' +
      practice([
        ['A plate 3000 × 1500 × 10 mm. What does it weigh?', '3 × 1.5 × 0.01 × 7850 = <strong>' + r(3 * 1.5 * 0.01 * STEEL, 2) + ' kg</strong>' + calc('Plate', '3 × 1.5 × .01 × 7850 =', 3 * 1.5 * 0.01 * STEEL)],
        ['Eight lengths of NPS 6 Schedule 40 pipe, 6 m each. What does the bundle weigh?', r(pipeKgM, 2) + ' kg/m × 6 × 8 = <strong>' + r(pipeKgM * 48, 0) + ' kg</strong>' + calc('Bundle', '.02466 × 7.11 × ( 168.3 − 7.11 ) × 48 =', pipeKgM * 48)],
        ['A 1200 kg load on a two-leg sling, legs 30° from vertical. What is the tension in each leg?', '1200 ÷ 2 ÷ cos 30° = <strong>' + r(600 / Math.cos(30 * D), 1) + ' kg</strong>' + calc('Tension', '1200 ÷ 2 ÷ 30 cos =', 600 / Math.cos(30 * D))],
        ['Same load, but the legs are 55° from vertical and each is tagged 1000 kg. Is it allowed?', 'Tension: 1200 ÷ 2 ÷ cos 55° = ' + r(600 / Math.cos(55 * D), 1) + ' kg. Table 15-3, over 45° up to 60°: reduce to 50%, so 500 kg. ' + r(600 / Math.cos(55 * D), 1) + ' kg is over 500 kg: <strong>not allowed</strong>. Use longer slings to bring the angle down, or heavier slings.' + calc('Tension', '1200 ÷ 2 ÷ 55 cos =', 600 / Math.cos(55 * D))],
        ['A frame 4 m long: 120 kg spread evenly, plus a 60 kg gearbox whose centre is 0.5 m from the left end. How far from the left end is the CG?', '(120 × 2 + 60 × 0.5) ÷ 180 = <strong>' + r((240 + 30) / 180, 2) + ' m</strong>' + calc('CG', '( 120 × 2 + 60 × .5 ) ÷ 180 =', 1.5)]])]
  ],
  sources: [['WorkSafeBC OHS Regulation, Part 15: Rigging', WSBC, '15.6 and Table 15-1, 15.33, 15.34 and Table 15-3'],
    ['ASME B36.10: Welded and Seamless Wrought Steel Pipe', 'https://www.botopsteelpipes.com/wp-content/uploads/2024/08/ASME-B36.10-2022.pdf', 'section 6, plain-end mass 0.02466 (D − t) t'],
    ['CISC: Readily available W-shapes', 'https://www.cisc-icca.ca/wp-content/uploads/2018/08/ReadilyAvailable-W.pdf'],
    ['Procut Steel: structural steel size and weight chart (CISC table masses)', 'https://procutsteel.com/blog/structural-steel-size-weight-chart/', 'W200x27 = 26.6 kg/m; steel 7850 kg/m³'],
    ['SkilledTradesBC Welder Foundation Program Outline, April 2020', OUTLINE, 'competency A8']],
  script: `(function(){var $=function(i){return document.getElementById(i)};function go(){var w=+$('rgW').value,n=+$('rgN').value,a=+$('rgA').value,L=+$('rgL').value;if(!(w>0&&n>0&&L>0)||a<0||a>=90){$('rgOut').textContent='Enter a load, a WLL and an angle under 90°.';return}
var t=w/n/Math.cos(a*Math.PI/180),p=a<=30?.9:a<=45?.7:a<=60?.5:0,red=L*p;var s='Each leg carries '+t.toFixed(1)+' kg. ';
if(!p){s+='Over 60° from vertical: not permitted unless part of an engineered lift (Table 15-3).'}else{s+='Table 15-3 reduces the '+L+' kg WLL to '+(p*100)+'% = '+red.toFixed(0)+' kg. '+(t<=red?'Rated for it ('+(t/red*100).toFixed(0)+'% of the reduced WLL).':'NOT rated for it: over by '+(t-red).toFixed(1)+' kg.')}$('rgOut').textContent=s}
['rgW','rgN','rgA','rgL'].forEach(function(i){$(i).addEventListener('input',go)});go()})();`
};

/* ===================== Unit 7: heat input ===================== */
const hi1 = 60 * 24 * 180 / (1000 * 150);     /* welding.org.au example: kJ/mm */
const hiIn = 60 * 24 * 150 / 8;                /* J/in */
const u11 = {
  file: 'unit-07-heat-input.html', n: 7, title: 'Heat input',
  goal: 'Work out the heat a weld puts into the plate from the volts, the amps and the travel speed, and see what each setting does to it.',
  refs: 'Outline competency D5 task 2: distortion control, rate of heat input in joules; distribute the heat input as uniformly as possible.',
  sections: [
    ['why', 'Why heat input matters',
      '<p>Every weld puts heat into the plate. The more heat per length of weld, the wider the hot zone, the more the plate shrinks as it cools and the more it pulls out of shape. That is distortion, and controlling heat input is one of the main ways to control it. A welding procedure (WPS) often gives a heat input range, so a welder needs to be able to work it out from the machine settings.</p>'],
    ['formula', 'The formula',
      '<p>Heat input is the energy of the arc, in joules, for each millimetre (or inch) of weld. The arc puts out volts × amps joules every second. Divide by how fast you travel and you get joules per length.</p>' +
      '<p class="wm-eq">Heat input (kJ/mm) = (60 × volts × amps) ÷ (1000 × travel speed in mm/min)</p>' +
      '<p>The 60 turns minutes into seconds, and the 1000 turns joules into kilojoules. With the travel speed in inches per minute, the same formula gives kJ per inch. Leave out the 1000 to get joules.</p>' +
      tab(['Symbol', 'Means', 'Read it from'], [['V', 'arc volts', 'the meter or the machine setting'], ['A', 'welding amps', 'the meter or the machine setting'], ['S', 'travel speed, length per minute', 'length of weld ÷ arc time × 60']]) +
      '<h3>Travel speed from a timed run</h3><p>Time a run with a stopwatch and measure the bead. Travel speed = length ÷ seconds × 60. Count arc-on time only, not time spent changing rods or chipping slag. When you weave, only the forward progress along the joint counts, not the side-to-side motion.</p><p class="note">The voltmeter on the machine reads a little high because the cables drop some voltage. For a close figure, read the volts as near the arc as you can and use the average amps.</p>'],
    ['worked', 'Worked examples',
      '<h3>Metric</h3><p>A 300 mm run takes 120 seconds at 180 amps and 24 volts.</p>' +
      steps([['Travel speed', '300 ÷ 120 × 60 = 150 mm/min', '300 ÷ 120 × 60 =', 150],
        ['Heat input', '(60 × 24 × 180) ÷ (1000 × 150) = <strong>' + r(hi1, 3) + ' kJ/mm</strong>, which is ' + r(hi1 * 1000, 0) + ' J for every millimetre of weld', '60 × 24 × 180 ÷ ( 1000 × 150 ) =', hi1]]) +
      '<h3>Imperial</h3><p>24 volts, 150 amps, travel 8 inches per minute.</p>' +
      steps([['Heat input', '(60 × 24 × 150) ÷ 8 = <strong>' + r(hiIn, 0) + ' J/in</strong> = ' + r(hiIn / 1000, 0) + ' kJ/in', '60 × 24 × 150 ÷ 8 =', hiIn]]) +
      '<h3>What each setting does</h3>' +
      tab(['Change', 'Heat input', 'Why'], [['Travel twice as fast', 'halves', 'S is on the bottom'], ['Amps up 10%', 'up 10%', 'A is on the top'], ['Volts up 10%', 'up 10%', 'V is on the top'], ['Weave a wide bead (slower travel along the joint)', 'goes up', 'the arc stays longer on each mm']]) +
      '<p>So to cut distortion: run the current the procedure allows at the low end, travel faster with stringer beads rather than slow wide weaves, and spread the welds around the part (balance and back-step) so the heat is put in as evenly as possible.</p>'],
    ['codes', 'Arc energy and efficiency factors',
      '<p>The formula above gives the <strong>arc energy</strong>. The AWS and ASME Section IX use it as written. European standards (EN 1011-1) multiply it by a thermal efficiency factor k for the process: 1.0 for submerged arc, 0.8 for SMAW, GMAW and FCAW, 0.6 for GTAW. Always use the method the WPS names; do not mix them.</p>' +
      steps([['The metric example with k = 0.8 (GMAW, EN 1011-1)', r(hi1, 3) + ' × 0.8 = ' + r(hi1 * 0.8, 4) + ' kJ/mm', '60 × 24 × 180 ÷ ( 1000 × 150 ) × .8 =', hi1 * 0.8]])],
    ['try', 'Work it yourself',
      '<div class="wm-live"><div class="wm-in"><label>Volts <input type="number" id="hiV" value="24" step="any" min="0"></label><label>Amps <input type="number" id="hiA" value="180" step="any" min="0"></label>' +
      '<label>Length of run <input type="number" id="hiL" value="300" step="any" min="0"></label><label>Arc time, s <input type="number" id="hiT" value="120" step="any" min="0"></label>' +
      '<label>Units <select id="hiU"><option value="mm">mm</option><option value="in">inches</option></select></label></div><p id="hiOut" class="wm-ans" aria-live="polite"></p></div>' +
      practice([
        ['22 volts, 200 amps, travel 250 mm/min. Heat input in kJ/mm?', '(60 × 22 × 200) ÷ (1000 × 250) = <strong>' + r(60 * 22 * 200 / 250000, 3) + ' kJ/mm</strong>' + calc('Heat input', '60 × 22 × 200 ÷ ( 1000 × 250 ) =', 60 * 22 * 200 / 250000)],
        ['A 450 mm run takes 90 seconds. What is the travel speed?', '450 ÷ 90 × 60 = <strong>300 mm/min</strong>' + calc('Speed', '450 ÷ 90 × 60 =', 300)],
        ['28 volts, 250 amps, 12 in/min. Heat input in kJ/in?', '(60 × 28 × 250) ÷ (1000 × 12) = <strong>' + r(60 * 28 * 250 / 12000, 0) + ' kJ/in</strong>' + calc('Heat input', '60 × 28 × 250 ÷ ( 1000 × 12 ) =', 60 * 28 * 250 / 12000)],
        ['The WPS allows at most 1.5 kJ/mm. At 24 V and 180 A, what is the slowest travel speed you can use?', 'Turn the formula round: S = (60 × 24 × 180) ÷ (1000 × 1.5) = <strong>' + r(60 * 24 * 180 / 1500, 1) + ' mm/min</strong>. Any slower and the heat input goes over 1.5.' + calc('Slowest speed', '60 × 24 × 180 ÷ ( 1000 × 1.5 ) =', 60 * 24 * 180 / 1500)]])]
  ],
  sources: [['R. Scott Funderburk, Key Concepts: Heat input (AWS Welding Innovation)', 'https://app.aws.org/mwf/attachments/64/225564/keyconcepts2.pdf', 'H = 60 E I ÷ 1000 S; measuring volts, amps and travel speed'],
    ['Australian Welding Institute: travel speed and heat input calculator', 'https://welding.org.au/tools/travel-speed-calculator', 'worked example 300 mm in 120 s at 180 A, 24 V = 1.728 kJ/mm arc energy; k by process'],
    ['SkilledTradesBC Welder Foundation Program Outline, April 2020', OUTLINE, 'competency D5']],
  script: `(function(){var $=function(i){return document.getElementById(i)};function go(){var V=+$('hiV').value,A=+$('hiA').value,L=+$('hiL').value,T=+$('hiT').value,u=$('hiU').value;if(!(V>0&&A>0&&L>0&&T>0)){$('hiOut').textContent='Enter volts, amps, a length and a time.';return}
var S=L/T*60,H=60*V*A/(1000*S);$('hiOut').textContent='Travel speed '+S.toFixed(1)+' '+u+'/min · heat input '+H.toFixed(3)+' kJ/'+u+' ('+(H*1000).toFixed(0)+' J/'+u+')'}['hiV','hiA','hiL','hiT','hiU'].forEach(function(i){$(i).addEventListener('input',go)});go()})();`
};

const RENDER = `(function(){function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function render(){var K=window.CalcKit;if(!K)return;document.querySelectorAll('.sl-calc').forEach(function(el){var list=[{label:el.getAttribute('data-klab'),seq:el.getAttribute('data-seq')}];
el.innerHTML='<div class="sl-calc-grid">'+K.models().map(function(m){var notes=K.notesFor?K.notesFor(list[0].seq,m.id):[];return K.blockHtml(list,{},m.id).replace('class="tikeys"','class="sl-tk"').replace(/class="tikeys-run"/g,'class="tikeys-run" data-model="'+m.id+'"')+(notes&&notes.length?'<p class="sl-calc-note">'+esc([].concat(notes).join(' '))+'</p>':'')}).join('')+'</div>'})}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.tikeys-run[data-model]');if(b&&window.CalcKit&&window.CalcKit.getModel()!==b.getAttribute('data-model'))window.CalcKit.setModel(b.getAttribute('data-model'))},true);
if(window.CalcKit){window.CalcKit.mount({});window.CalcKit.onChange(function(){setTimeout(render,0)});render()}})();`;

const style = '.wm-steps,.wm-prac{padding-left:0;list-style:none}.wm-steps li,.wm-prac li{padding:10px 14px;margin:0 0 8px;background:var(--surface);border:1px solid var(--line);border-left:6px solid var(--gold);border-radius:var(--radius)}.wm-steps b{display:block}' +
  '.wm-prac{counter-reset:p}.wm-prac li{counter-increment:p}.wm-prac li::before{content:counter(p) ". ";font-weight:700}.wm-prac summary{cursor:pointer;font-weight:700;color:var(--red-text);min-height:44px;display:flex;align-items:center}' +
  '.wm-eq{font-size:1.15rem;font-weight:700;padding:10px 14px;background:var(--gold-tint);border-radius:var(--radius)}' +
  '.wm-tab{width:100%;border-collapse:collapse;margin:8px 0 16px}.wm-tab th,.wm-tab td{border:1px solid var(--line);padding:6px 8px;text-align:left}.wm-tab th{background:var(--bg)}' +
  '.wm-live{padding:12px 14px;border:2px solid var(--gold);border-radius:var(--radius);background:var(--surface);margin:0 0 16px}.wm-in{display:flex;flex-wrap:wrap;gap:12px}.wm-in label{display:flex;flex-direction:column;font-weight:600;gap:4px}' +
  '.wm-in input,.wm-in select{font:inherit;min-height:44px;padding:4px 8px;border:2px solid var(--line-strong);border-radius:var(--radius);background:var(--surface);color:var(--ink);max-width:12rem}' +
  '.wm-ans{font-size:1.1rem;font-weight:700;margin:10px 0 0;padding:10px 12px;background:var(--gold-tint);border-radius:var(--radius)}' +
  '.sl-calc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;margin-top:8px}.sl-tk{padding:12px 14px;border:1px solid var(--line);border-left:4px solid var(--slate);border-radius:var(--radius);background:var(--surface)}.sl-tk[data-calc-model=el531xt]{border-left-color:var(--gold)}.sl-tk[data-calc-model=hp15c]{border-left-color:var(--red)}.sl-calc-note{margin:4px 0 0;font-size:.85rem;color:var(--muted)}.wm-steps .sl-calc b{display:inline}' +
  '.wd{margin:12px 0 18px;padding:12px 14px;border:1px solid var(--line);border-left:6px solid var(--slate);border-radius:var(--radius);background:var(--surface)}.wd figcaption{color:var(--muted);font-size:.9rem;margin-top:6px}.wd-svg svg{width:100%;height:auto;display:block;background:var(--bg);border-radius:var(--radius);margin-top:8px}' +
  '.wd-ln,.wd-leg{stroke:var(--ink);stroke-width:2.5;fill:none}.wd-bad{stroke:var(--red)}.wd-ext{stroke:var(--muted);stroke-width:1}.wd-dim{stroke:var(--slate);stroke-width:1.2}.wd-cl{stroke:var(--red);stroke-width:1.5;stroke-dasharray:8 4 2 4}.wd-arc{stroke:var(--red-text);stroke-width:1.5;fill:none}' +
  '.wd-steel{fill:var(--slate);stroke:var(--ink);stroke-width:1}.wd-plate{fill:var(--gold);stroke:var(--ink);stroke-width:1}.wd-sheet{fill:var(--gold-tint);stroke:var(--ink);stroke-width:1.5}.wd-weld{fill:var(--red);stroke:var(--ink);stroke-width:1}.wd-hole{fill:var(--bg)}.wd-hook{fill:none;stroke:var(--ink);stroke-width:3}.wd-cg{fill:var(--red);stroke:var(--surface);stroke-width:2}.wd-sq{fill:none;stroke:var(--ink)}' +
  '.wd-throat{stroke:var(--gold);stroke-width:3}.wd-bend{stroke:var(--red);stroke-width:1.5;stroke-dasharray:6 4}.wd-band{fill:var(--gold-tint);stroke:var(--gold);stroke-width:2}.wd-okm{fill:var(--slate)}.wd-badm{fill:var(--red)}.wd-bar{fill:var(--slate)}.wd-avg{stroke:var(--red);stroke-width:2.5;stroke-dasharray:6 3}.wd-bead{fill:var(--red)}.wd-no{fill:var(--red);opacity:.18}.wd-pipe{fill:none;stroke:var(--slate);stroke-width:14;stroke-linejoin:round}' +
  '.wd-ink{fill:var(--ink);stroke:var(--ink);stroke-width:1}.wd-cell{fill:var(--surface);stroke:var(--line);stroke-width:1}' +
  '.wd-tx,.wd-dt{font:600 14px var(--font-body);fill:var(--ink)}.wd-dt{font-size:13px;fill:var(--red-text)}.wd-sm{font-size:12px;font-weight:400}.wd-big{font-size:16px;font-weight:700}.wd-on{fill:var(--surface)}.wd-good{fill:var(--slate)}.wd-warn{fill:var(--red-text)}';

const build = u => {
  const nav = u.sections.map(s => '<li><a href="#' + s[0] + '">' + esc(s[1].replace(/:.*/, '')) + '</a></li>').join('') + '<li><a href="#sources">Sources</a></li>';
  const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Unit ${u.n}: ${esc(u.title)} · Welder Foundation Intake 143 · ACCESS IS4S</title>
<link rel="icon" href="../../../../brand/is4s-badge.svg" type="image/svg+xml">
<link rel="stylesheet" href="../../../../brand/site.css">
<style>${style}</style>
</head>
<body>
<header class="site-head">
  <div class="wrap head-inner">
    <a href="../../../../index.html"><img class="lockup" src="../../../../brand/is4s-badge.svg" alt="ACCESS Indigenous Skills4Success" width="92" height="84"></a>
    <div class="head-text">
      <p class="crumb"><a href="../index.html">← Intake 143</a> · <a href="../math-curriculum.html#u${u.n}">Math curriculum</a></p>
      <p class="eyebrow">Welder Foundation · Intake 143 · Math unit ${u.n}</p>
      <h1>${esc(u.title)}</h1>
      <p class="lede">${esc(u.goal)}</p>
    </div>
  </div>
</header>
<main class="wrap">
<p class="about">${esc(u.refs)} Under each worked step are the key presses for the TI-30Xa, the Sharp EL-531XT and the HP-15C, with what the screen shows.</p>
<ul class="mod-nav">${nav}</ul>
${u.sections.map(s => '<section id="' + s[0] + '"><h2>' + esc(s[1]) + '</h2>' + s[2] + '</section>').join('\n')}
<section id="sources"><h2>Sources</h2>${src(u.sources)}<p>Checked 2026-12-04.</p></section>
</main>
<footer class="site-foot"><div class="wrap"><p>ACCESS Indigenous Skills4Success. Welder Foundation math, Intake 143.</p></div></footer>
<script id="js-calc-kit">
${KIT_SRC}
</script>
<script>
${RENDER}
${u.script}
${DRAW_SRC}
</script>
</body>
</html>
`;
  fs.mkdirSync(OUTDIR, { recursive: true });
  fs.writeFileSync(path.join(OUTDIR, u.file), page);
  console.log('wrote', path.relative(ROOT, path.join(OUTDIR, u.file)), page.length, 'bytes');
};
const more = require('./units-more.cjs')({ calc, steps, tab, practice, r, D, OUTLINE });
/* dynamic drawings: [unit number, section id, figure name, caption, own inputs, linked input ids] */
const sel = (k, label, opts, v) => '<label>' + esc(label) + ' <select data-k="' + k + '">' + opts.map(o => '<option value="' + esc(o[0]) + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select></label>';
const num = (k, label, v) => '<label>' + esc(label) + ' <input type="number" step="any" data-k="' + k + '" value="' + v + '"></label>';
const fig = (name, cap, inputs, link) => '<figure class="wd" data-fig="' + name + '"' + (link ? ' data-link="' + link + '"' : '') + '>' + (inputs ? '<div class="wm-in">' + inputs + '</div>' : '') + '<div class="wd-svg"></div><figcaption>' + esc(cap) + '</figcaption></figure>';
const FIGS = [
  [12, 'angle', fig('sling', 'Change the angle, the load or the slings: the drawing, the tension and the Table 15-3 check follow.', num('a', 'Angle from vertical, °', 45) + num('w', 'Load, kg', 271.3) + sel('n', 'Legs', [['1', '1'], ['2', '2'], ['3', '3 (or more, counted as 3)']], '2') + num('wll', 'WLL on each tag, kg', 500))],
  [12, 'cg', fig('cg', 'The column drawn lying down, base plate on the left. Change the sizes and watch the centre of gravity move.', num('L', 'Beam length, m', 6) + num('kgm', 'Beam kg/m', 26.6) + num('pt', 'Plate thickness, mm', 20) + num('pw', 'Plate width, mm', 300) + num('pl', 'Plate length, mm', 300))],
  [7, 'try', fig('heat', 'Drawn from the inputs above.', '', 'hiV,hiA,hiL,hiT,hiU')],
  [2, 'try', fig('avg', 'Each reading as a bar, with the average across them. Drawn from the readings above.', '', 'avIn')],
  [2, 'fd', fig('frac', 'A fraction drawn as equal parts, with its decimal and percentage on the scale.', num('n', 'Top (numerator)', 3) + num('d', 'Bottom (denominator)', 8))],
  [2, 'pct', fig('mix', 'A gas mix is a percentage split of what is in the cylinder.', num('pa', 'Argon, %', 75) + num('vol', 'Cylinder contents, L', 2265))],
  [3, 'gas', fig('gas', 'The flowmeter setting, what it is in litres per minute, and how long the cylinder lasts.', num('cfh', 'Flow, CFH', 20) + num('ft3', 'Cylinder, ft³', 80))],
  [4, 'ratio', fig('ratio', 'The amount cut into equal parts, then shared by the ratio.', num('a', 'First part', 3) + num('b', 'Second part', 1) + num('tot', 'Amount to share', 120))],
  [6, 'plate', fig('plate', 'A plate in 3D (isometric), with its weight worked from the sizes (mm).', num('t', 'Thickness', 12) + num('w', 'Width', 200) + num('l', 'Length', 450))],
  [12, 'weight', fig('plate', 'The plate from step 1 in 3D. Change the sizes (mm) and the weight follows.', num('t', 'Thickness', 12) + num('w', 'Width', 1200) + num('l', 'Length', 2400))],
  [12, 'wll', fig('curve', 'The tension multiplier rises slowly, then very fast. The bands are the Table 15-3 WLL reductions.', num('a', 'Angle from vertical, °', 45))],
  [10, 'rules', fig('angles', 'Angles on a straight line add to 180°, and so do the angles in a triangle.', num('a', 'Angle a (line), and second triangle angle, °', 52) + num('c', 'First triangle angle, °', 90))],
  [11, 'cons', fig('bisect', 'Bisecting a line with dividers, one step at a time.', sel('step', 'Step', [['1', '1: arcs from A'], ['2', '2: arcs from B'], ['3', '3: join the crossings']], '3'))],
  [8, 'dims', fig('chain', 'A chain of dimensions: put ? for the missing one.', num('tot', 'Overall', 1200) + '<label>Chain, left to right <input type="text" data-k="parts" value="150, ?, 300, 150"></label>')],
  [8, 'gauge', fig('gauge', 'The gauge plate: the bevel notch and the drill point notch.', num('bev', 'Bevel, °', 37.5) + num('dp', 'Drill point, °', 118))],
  [7, 'try', fig('hcurve', 'Heat input falls as travel speed rises. Set a WPS maximum to see the slowest speed you may use.', num('max', 'WPS maximum, kJ per unit (0 = none)', 1.5), 'hiV,hiA,hiL,hiT')],
  [13, 'try', fig('cost', 'Where the money goes, from the rates above.', '', 'cCn,cCl,cCk,cBp,cWa,cPr,cHr,cRt,cCo,cCp,cTr')],
  [3, 'mmin', fig('tape', 'An inch rule over a millimetre rule, to the same scale. Type a size in inches (up to 6).', num('in', 'Size, inches', 2.375))],
  [4, 'scale', fig('scale', 'The drawing length and the real length at the scale you pick.', num('d', 'On the drawing, mm', 45) + num('k', 'Scale 1 :', 10))],
  [6, 'shapes', fig('shape', 'The section, its mass per metre and the weight of the length you enter.', sel('shape', 'Section', [['W', 'W200x27'], ['HSS', 'HSS 102x102x6.4'], ['C', 'C200x17'], ['L', 'L102x102x9.5'], ['PIPE', 'NPS 6 Sch 40 pipe'], ['PL', 'PL 20 × 300']], 'W') + num('len', 'Length, m', 3))],
  [10, 'width', fig('groove', 'The joint in section, drawn to scale from your sizes (mm).', num('t', 'Plate thickness', 12) + num('land', 'Land (root face)', 2) + num('gap', 'Root opening', 3) + num('ang', 'Bevel angle, °', 30) + sel('type', 'Joint', [['v', 'Single V (both bevelled)'], ['bevel', 'Single bevel (one bevelled)']], 'v'))],
  [11, 'pyth', fig('tri', 'Type two sides; the drawing, the long side and the angle follow.', num('a', 'Rise (vertical side)', 1.2) + num('b', 'Run (horizontal side)', 1.6))],
  [11, 'fillet', fig('fillet', 'A fillet weld in a T joint, drawn to scale. Make the legs unequal to see the throat change.', num('a', 'Vertical leg, mm', 6) + num('b', 'Horizontal leg, mm', 6))],
  [8, 'tol', fig('tol', 'The tolerance band from the inputs above, with the measured size marked.', '', 'tlS,tlP,tlM,tlX')],
  [8, 'pan', fig('pan', 'The flat blank, to scale: notches cut out, bend lines dashed.', num('L', 'Base length', 300) + num('W', 'Base width', 200) + num('d', 'Depth of sides', 50))],
  [13, 'try', fig('column', 'The columns as priced above: change the count, the length or the plate.', '', 'cCn,cCl,cBp')]
];
const sym = require('./units-symbols.cjs')({ calc, steps, tab, practice, r, D, OUTLINE, fig, num, sel });
const all = more.concat([u7, u11], sym);
FIGS.forEach(f => { const u = all.find(x => x.n === f[0]); const s = u && u.sections.find(x => x[0] === f[1]); if (!s) throw new Error('no section ' + f[0] + ' ' + f[1]); s[2] += f[2]; });
all.forEach(build);
console.log(keyCount, 'key sequences checked on the TI-30Xa engine');
