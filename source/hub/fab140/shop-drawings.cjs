'use strict';
/* The first-year shop drawings (METAL FABRICATION LEVEL 1 BLUE PRINTS / SHOP PROJECTS), worked out.
   Every answer is computed here from the drawing sizes, so a changed input changes the page.
   Used by build-formed-parts.cjs. */

const PI = Math.PI, rad = d => d * PI / 180;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const f = (n, dp) => (+n).toFixed(dp === undefined ? 2 : dp);
const mm = n => Math.round(n) + ' mm';

/* inches to the nearest 1/16", written the shop way: 1'-5 3/4" */
function inch(x, feet) {
  let s = Math.round(x * 16), neg = s < 0;
  s = Math.abs(s);
  const ft = feet ? Math.floor(s / 192) : 0;
  s -= ft * 192;
  const w = Math.floor(s / 16);
  let n = s % 16, d = 16;
  while (n && n % 2 === 0) { n /= 2; d /= 2; }
  const frac = n ? n + '/' + d : '';
  const body = (w ? String(w) : (frac && !ft ? '' : '0')) + ((w || ft) && frac ? ' ' : '') + frac + '"';
  return (neg ? '−' : '') + (ft ? ft + "'-" : '') + body;
}

const tab = (head, rows) => '<table class="pk-tab"><thead><tr>' + head.map(h => '<th>' + esc(h) + '</th>').join('') +
  '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map((c, i) => '<td>' + (i === r.length - 1 ? '<strong>' + esc(c) + '</strong>' : esc(c)) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
const note = t => '<p class="note">' + esc(t) + '</p>';
/* A part that is not settled yet: shown at the top of its section and on the section's nav link. */
const flag = t => '<p class="fp-flag" role="note"><strong>⚑ Needs to be revisited.</strong> ' + esc(t) + '</p>';
const p = t => '<p>' + esc(t) + '</p>';
const RULE = {
  tb01: 'No forming here: burn lengths and area only.',
  guard: 'Rule 1 at the two flange bends (3 mm, no radius given), Rule 3 at the R103 top: MR = IR + t ÷ 2.',
  rings: 'Cylinders: MD = ID + t for the outer ring, MD = OD − t for the inner ring.',
  saddle: 'Rolled section: the wrapper is worked on MD = ID + t through 130°.',
  frame: 'Structural angle, no forming. Long-point lengths.',
  post: 'Rule 1: ma and mb are 3 mm formed angles with no radius given, so add the inside legs.',
  divider: 'No forming. Hole positions use the shop rule for edge distance.',
  handrail: 'No forming. Pipe cut lengths from the bill.',
  stairs: 'Layout only.',
  pipe1: 'Pipe templates are wrapped on the outside, so they use π × OD.',
  elbow: 'Rolled plate: MD = OD − t. Each gore is a cylinder cut at 22.5°.',
  practice: 'Rule 1, Rule 2, Rule 3 and the cylinder rule, as set out in The rules above.'
};
const sec = (id, title, body) => '<section id="' + id + '"><h2>' + esc(title) + '</h2>' +
  (RULE[id] ? '<p class="hint"><strong>Rule used:</strong> ' + esc(RULE[id]) + '</p>' : '') + body + '</section>';

/* 16 equal stations round a pipe, 0° to 337.5° */
const stations = n => Array.from({ length: (n || 16) + 1 }, (_, i) => i * 360 / (n || 16));

/* ---------- TB-01 test burning plate (imperial) ---------- */
function burnPlate() {
  const W = 10, H = 6, ch = 1, R = 3, hole = 4, slotW = 1.5, slotC = 2, small = 15 / 16, sq = 1.375;
  const outline = (W - ch - R) + (H - ch - R) + W + H + ch * Math.SQRT2 + PI * R / 2;
  const cHole = PI * hole, cSlot = 2 * slotC + PI * slotW, cSmall = PI * small, cSq = 4 * sq;
  const total = outline + cHole + cSlot + cSmall + cSq;
  const area = W * H - ch * ch / 2 - (R * R - PI * R * R / 4);
  const net = area - PI * hole * hole / 4 - (slotC * slotW + PI * slotW * slotW / 4) - PI * small * small / 4 - sq * sq;
  return sec('tb01', 'Test burning plate TB-01 (A36)',
    p('Plate 10" × 6". 1" × 45° chamfer at the top left, R3" at the top right, Ø4" hole, a 1 1/2" wide slot with 2" between centres, a Ø15/16" hole and a 1 3/8" square.') +
    tab(['Cut', 'Worked', 'Length'], [
      ['Outside edge', '(10 − 1 − 3) + (6 − 1 − 3) + 10 + 6 + 1 × 1.414 + π × 3 ÷ 2', f(outline, 3) + '"'],
      ['Ø4" hole', 'π × 4', f(cHole, 3) + '"'],
      ['Slot', '2 × 2 + π × 1.5', f(cSlot, 3) + '"'],
      ['Ø15/16" hole', 'π × 0.9375', f(cSmall, 3) + '"'],
      ['1 3/8" square', '4 × 1.375', f(cSq, 3) + '"'],
      ['Total burn', 'add the five', f(total, 2) + '" (' + inch(total, true) + ')']]) +
    p('Area inside the outside edge: 60 − 0.5 (chamfer) − (9 − π × 9 ÷ 4) (corner) = ' + f(area, 3) + ' sq in. Less the openings: ' + f(net, 3) + ' sq in.') +
    note('The plate thickness is not on the drawing, so there is no weight. For 1/2" plate it would be ' + f(net / 144 * 40.8 * 0.5, 2) + ' lb (net ÷ 144 × 40.8 × t).'));
}

/* ---------- Coupling guard 1001 (3 mm A36) ---------- */
function couplingGuard() {
  const t = 3, Ro = 103, flange = 70, len = 186;
  const mr = Ro - t / 2, leg = 200;                    /* straight side, flange up to the arc centre height */
  const half = flange - t + leg - t + PI * mr / 2;     /* inside legs, 90° bends, half the arc */
  const endA = 200 * 300 - (200 * 100 - PI * 100 * 100 / 2) /* end plate: 200 wide, 300 tall, R100 top */
    - (60 * 200 + PI * 30 * 30 / 2);                    /* less the shaft opening, 60 wide, R30, centre 200 up */
  const kgEnd = endA * t * 7.85e-6, kgWrap = 2 * half * len * t * 7.85e-6;
  return sec('guard', 'Coupling guard 1001 (3 mm A36)',
    p('End plates R100 on top. The wrapper fits over them: outside R103, flanges 70 out, 186 long, made in two halves joined at the top with a 30° bevel. Holes Ø14, 33.5 in from the flange edge, 273 c/c.') +
    tab(['Part', 'Worked', 'Answer'], [
      ['Wrapper mean radius', '103 − 3 ÷ 2', f(mr, 1) + ' mm'],
      ['Half wrapper stretchout', '(70 − 3) + (' + leg + ' − 3) + π × 101.5 ÷ 2', f(half, 2) + ' mm → ' + mm(half)],
      ['Whole wrapper (one piece)', '2 × ' + f(half, 2), f(2 * half, 2) + ' mm → ' + mm(2 * half)],
      ['End plate area', '200 × 300 − corners − opening', Math.round(endA) + ' mm²'],
      ['Mass, 2 end plates + wrapper', '7.85 kg/dm³', f(2 * kgEnd + kgWrap, 2) + ' kg']]) +
    sketches([sketch([{ seg: flange - t, lab: String(flange - t) }, { bend: 'UP 90°' }, { seg: leg - t, lab: String(leg - t) }, { roll: PI * mr / 2, lab: f(PI * mr / 2, 1) }, ].map(it => it.roll ? Object.assign(it, { note: 'ROLL UP 90° TO 100 IR' }) : it),
      { width: len, wLab: String(len), total: f(half, 1) + ' → ' + Math.round(half), title: 'Wrapper half', req: "2 REQ'D 3 PL" })]) +
    note('The shaft opening centre is not dimensioned. It is taken at 200 up, under the R100 centre. The 30° top bevel is left out of the stretchout.'));
}

/* ---------- Ring to ring (imperial and metric) ---------- */
function rings() {
  return sec('rings', 'Ring to ring (imperial and metric)',
    p('Size A, the outside of the inner ring and the inside of the outer ring, is blank on both drawings. Type it in and the stretchouts work out. Roll on the mean diameter.') +
    tab(['Version', 'Plates', 'Outer ring', 'Inner ring'], [
      ['Imperial', 'outer 4" × 1/4", inner 2" × 1/4"', 'SO = π × (A + 1/4")', 'SO = π × (A − 1/4")'],
      ['Metric', 'outer 100 × 6.4, inner 50 × 6.4', 'SO = π × (A + 6.4)', 'SO = π × (A − 6.4)']]) +
    '<div class="game"><p class="g-title">Ring calculator</p><div class="g-row">' +
    '<label>A <input id="rgA" type="number" step="any" min="0" inputmode="decimal" value="12" style="min-height:44px;width:8rem"></label>' +
    '<label><input type="radio" name="rgU" value="in" checked> inches</label><label><input type="radio" name="rgU" value="mm"> mm</label></div>' +
    '<p id="rgOut" class="g-feedback" aria-live="polite"></p></div>' +
    '<script>(function(){var a=document.getElementById("rgA"),o=document.getElementById("rgOut");' +
    'function fr(x){var s=Math.round(x*16),w=Math.floor(s/16),n=s%16,d=16;while(n&&n%2===0){n/=2;d/=2}return (w?w:"")+(w&&n?" ":"")+(n?n+"/"+d:(w?"":"0"))+"\\""}' +
    'function go(){var v=parseFloat(a.value),u=document.querySelector("input[name=rgU]:checked").value;if(!(v>0)){o.textContent="Type a size for A.";return}' +
    'var t=u==="in"?0.25:6.4,so=Math.PI*(v+t),si=Math.PI*(v-t);' +
    'o.textContent=u==="in"?"Outer ring "+so.toFixed(3)+"\\" ("+fr(so)+"), inner ring "+si.toFixed(3)+"\\" ("+fr(si)+")":"Outer ring "+so.toFixed(1)+" mm, inner ring "+si.toFixed(1)+" mm"}' +
    'a.addEventListener("input",go);document.querySelectorAll("input[name=rgU]").forEach(function(r){r.addEventListener("change",go)});go()})();</script>' +
    note('Seams: inner ring at 0°, outer ring at 180°. Weld: 1/4" fillet 2-8 (imperial), 6 fillet 50-200 (metric).'));
}

/* ---------- Tank saddle OU812 (350W, 6 mm) ---------- */
function saddle() {
  const t = 6, CL = 560, half = 330, dia = { A: 805, B: 795, C: 785, D: 775, E: 765, F: 755, G: 745, H: 735 };
  const kg = a => a * t * 7.85e-6;
  const rows = Object.keys(dia).map(k => {
    const D = dia[k], R = D / 2 + t;                     /* top of the web sits under the 6 mm wrapper */
    const h = x => CL - Math.sqrt(R * R - x * x) - t;     /* web height above the base plate at x */
    let web = 0;
    for (let i = 0; i < 660; i++) web += h(-half + i + 0.5);
    const arc = PI * (D + t) * 130 / 360;
    const stiff = 4 * (65 * h(63) - 112.5) + 4 * (65 * h(195) - 112.5);
    const total = kg(150 * arc) + kg(200 * 660) + kg(web) + kg(stiff);
    return [k + ' (ID ' + D + ')', f(arc, 1), f(h(0), 1), f(h(half), 1), f(h(63), 1), f(h(195), 1), f(total, 2) + ' kg'];
  });
  return sec('saddle', 'Tank saddle OU812 (350W, 6 mm, 2 required)',
    p('The tank centre is 560 above the bottom of the base plate. Wrapper a: PL 150 × 6 rolled through 130° to the tank ID. Base b: PL 200 × 6 × 660 (6.22 kg, check 0.2 × 0.66 × 6 × 7.85 = 6.22). Web c: PL 6 × 660, top cut to the outside of the wrapper. Stiffeners PL 65 × 6, both sides of the web at 63 (e) and 195 (d) from centre, clipped 15 × 45°.') +
    p('Wrapper length = π × (ID + 6) × 130 ÷ 360. Web or stiffener height at x from centre = 560 − √(R² − x²) − 6, with R = ID ÷ 2 + 6.') +
    tab(['Tank', 'Wrapper a', 'Web at centre', 'Web at ends (±330)', 'Stiffener e (±63)', 'Stiffener d (±195)', 'One saddle'],
      rows) +
    note('Weights are gross on 7.85 kg/dm³, clips taken off, 21 mm holes left in. Double them for the pair.'));
}

/* ---------- Angle frame 2010 ---------- */
function angleFrame() {
  const lbft = 3.19, pieces = [['Top', 12], ['Bottom', 12], ['Left side', 10], ['Right side', 10], ['Diagonal', Math.hypot(8, 6)]];
  const tot = pieces.reduce((s, q) => s + q[1], 0);
  return sec('frame', 'Angle frame 2010 (L2 × 2 × 1/4, A36)',
    p('Outside 12" × 10". Inside the 2" legs that leaves 8" × 6", so the diagonal, inside corner to inside corner, is √(8² + 6²) = 10".') +
    tab(['Piece', 'Length'], pieces.map(q => [q[0], inch(q[1])]).concat([['Total', f(tot, 2) + '" (' + inch(tot, true) + ')']])) +
    p('L2 × 2 × 1/4 weighs 3.19 lb/ft: ' + f(tot, 2) + ' ÷ 12 × 3.19 = ' + f(tot / 12 * lbft, 2) + ' lb.') +
    note('Lengths are long-point. The left corners are mitred. How the right-hand corners and the diagonal ends are cut is not clear on the drawing, so check the fit before you cut.'));
}

/* ---------- Angle post 4087 / 5160 ---------- */
/* Read from the native 4080 x 3060 photo of the sheet. mb is the long formed L (826), ma the short clip
   angle (75 TYP, 14 dia x 2 at 80, 150 to its foot, ED 30), pb the sloped gusset (3 x 11 mm holes at 80 on a
   235:250 line, 40 from the sloped edge, top hole 400 from the end and 325 up). */
function anglePost() {
  const t = 3, S = Math.hypot(250, 235), ux = 250 / S, uy = 235 / S;
  const mbW = (100 - t) * 2, maW = (75 - t) * 2, maL = 30 + 80 + 150;
  /* pb in elevation, origin at the end of mb and its outside face; mb's upright leg is 100 high */
  const h1 = [400, 325], top = h1[1] + 30, left = h1[0] - 30, foot = 100;
  const xSlope = y => h1[0] + (40 * S - 250 * (y - h1[1])) / 235;      /* sloped edge: 40 off the hole line */
  const xTop = xSlope(top), xFoot = xSlope(foot);
  const pbH = top - foot, pbTop = xTop - left, pbBot = xFoot - left, pbSlope = Math.hypot(xFoot - xTop, pbH);
  const pbArea = (pbTop + pbBot) / 2 * pbH;
  const holes = [0, 1, 2].map(i => [h1[0] + 80 * i * ux - left, h1[1] - 80 * i * uy - foot]);
  const kg = a => f(a * t * 7.85e-6, 2) + ' kg';
  const sc = 0.9, X = x => 50 + x * sc, Y = y => 20 + (pbH - y) * sc;
  const pbSvg = '<svg viewBox="0 0 ' + Math.ceil(pbBot * sc + 160) + ' ' + Math.ceil(pbH * sc + 70) + '" role="img" aria-label="pb gusset plate, flat" style="max-width:520px;width:100%;height:auto;color:var(--ink)">' +
    '<polygon points="' + [[0, 0], [pbBot, 0], [pbTop, pbH], [0, pbH]].map(q => X(q[0]) + ',' + Y(q[1])).join(' ') + '" fill="var(--gold-tint)" stroke="currentColor" stroke-width="2"/>' +
    holes.map(q => '<circle cx="' + X(q[0]) + '" cy="' + Y(q[1]) + '" r="' + 5.5 * sc + '" fill="none" stroke="currentColor" stroke-width="1.5"/>').join('') +
    '<g font-size="13" fill="currentColor" font-family="var(--font-body)">' +
    '<text x="' + X(pbBot / 2) + '" y="' + (Y(0) + 18) + '" text-anchor="middle">' + f(pbBot, 0) + '</text>' +
    '<text x="' + (X(0) - 6) + '" y="' + Y(pbH / 2) + '" text-anchor="end">' + f(pbH, 0) + '</text>' +
    '<text x="' + X(pbTop / 2) + '" y="' + (Y(pbH) - 6) + '" text-anchor="middle">' + f(pbTop, 1) + '</text>' +
    '<text x="' + (X((pbTop + pbBot) / 2) + 14) + '" y="' + Y(pbH / 2) + '">' + f(pbSlope, 0) + ' (235 : 250)</text>' +
    '<text x="' + X(holes[0][0]) + '" y="' + (Y(holes[0][1]) + 22) + '" text-anchor="middle">ED 30, 30</text></g></svg>';
  return sec('post', 'Angle post 4087 / job 5160 (300W, 3 mm PL, A4087R and A4087L)',
    p('Bill of materials: ma formed L (1), mb formed L (1), pa plate (2), pb plate (1). Notes: no sharp edges, mark up all welds, ED 30 mm UNO, tack weld only, 3 mm PL, 11 mm holes in pb, 45 GOSL on ma. All the parts are 3 mm, under 3/8", so both formed angles take Rule 1: add the inside legs.') +
    '<h3>mb, the post (Formed L 100 × 3 × 100 × 826)</h3>' +
    tab(['Part', 'Worked', 'Answer'], [
      ['mb blank width', '(100 − 3) + (100 − 3)', mbW + ' mm'],
      ['mb blank', 'width × thickness × length', mbW + ' × 3 × 826 PL'],
      ['mb mass', '0.194 × 0.826 × 0.003 × 7850', kg(mbW * 826)],
      ['Ends', 'square at the A-A end, cut on a 50 : 250 slope at the C-C end', '826 long, 831 O/A']]) +
    '<h3>ma, the clip angle (Formed L 75 × 3 × 75)</h3>' +
    p('ma is drawn "75 TYP", so both legs are 75. Its two 14 mm holes are 80 apart, the lower one 150 above the foot of ma, and the top one takes the 30 mm edge distance: 30 + 80 + 150 = ' + maL + '. Its holes sit 200 from the end of mb and 190 up from the outside of mb, so ma laps 60 mm down the face of mb\'s 100 leg (190 − 150 = 40 from the bottom). Gauge 45 GOSL (note 7).') +
    tab(['Part', 'Worked', 'Answer'], [
      ['ma blank width', '(75 − 3) + (75 − 3)', maW + ' mm'],
      ['ma length', '30 + 80 + 150', maL + ' mm'],
      ['ma blank', 'width × thickness × length', maW + ' × 3 × ' + maL + ' PL'],
      ['ma holes', '14 dia × 2, 45 from the heel', '30 and 110 from the top end'],
      ['ma mass', '0.144 × 0.26 × 0.003 × 7850', kg(maW * maL)]]) +
    '<h3>pb, the sloped gusset</h3>' +
    p('pb stands on the top edge of mb\'s upright leg (SMAW 3, 25-75 both sides). Its three 11 mm holes are 80 apart on a line that slopes 235 down for every 250 along. The top hole is 400 from the end of mb and 325 up from its outside face, and the holes are 40 in from the sloped edge. With ED 30 from the top hole to the top and left edges:') +
    tab(['Size', 'Worked', 'Answer'], [
      ['Height', '325 + 30 − 100 (top of mb\'s leg)', f(pbH, 0) + ' mm'],
      ['Left edge from the end of mb', '400 − 30', f(left, 0) + ' mm'],
      ['Sloped edge, perpendicular offset', '40 from the hole line', 'line 235 : 250'],
      ['Top edge', '30 + 40 × √(250² + 235²) ÷ 235 − 30 × 250 ÷ 235', f(pbTop, 1) + ' mm'],
      ['Bottom edge', 'top edge + ' + f(pbH, 0) + ' × 250 ÷ 235', f(pbBot, 1) + ' mm'],
      ['Sloped edge length', '√(' + f(pbBot - pbTop, 1) + '² + ' + f(pbH, 0) + '²)', f(pbSlope, 1) + ' mm'],
      ['Blank to shear', 'bottom × height, then cut the slope', 'PL ' + f(Math.ceil(pbBot), 0) + ' × 3 × ' + f(pbH, 0)],
      ['Holes from the bottom-left corner', '(30, 225), then 80 along the slope', holes.map(q => '(' + f(q[0], 1) + ', ' + f(q[1], 1) + ')').join(', ')],
      ['pb mass', 'trapezoid ' + f(pbArea, 0) + ' mm² × 3 × 7.85e-6', kg(pbArea)],
      ['Slope angle', 'tan⁻¹(235 ÷ 250)', f(Math.atan2(235, 250) * 180 / PI, 1) + '°']]) +
    pbSvg +
    '<h3>pa, the end plates (2 reqd)</h3>' +
    tab(['Part', 'Worked', 'Answer'], [
      ['pa size', '30 + 80 + 30 each way (ED 30, holes 80 C/C)', 'PL 140 × 3 × 140'],
      ['pa at the square end (Section A-A)', 'one hole column 50 from the back of the upright leg, the other 80 − 50 = 30 the other side; lower row 60 from the outside of the flat leg', '10 off centre, edge 30 up'],
      ['pa at the sloped end (View C-C)', 'centred about the back of the angle (40 each side), lower row 36 from the outside of the flat leg', 'edge 36 − 30 = 6 up'],
      ['pa mass', '0.14 × 0.14 × 0.003 × 7850', kg(140 * 140)]]) +
    sketches([
      sketch([{ seg: 97, lab: '97' }, { bend: 'UP 90°' }, { seg: 97, lab: '97' }], { width: 826, wLab: '826', total: String(mbW), title: 'mb, formed L 100 × 3 × 100', req: "1 REQ'D 3 PL (R and L hand)" }),
      sketch([{ seg: 72, lab: '72' }, { bend: 'UP 90°' }, { seg: 72, lab: '72' }], { width: maL, wLab: String(maL), total: String(maW), title: 'ma, formed L 75 × 3 × 75', req: "1 REQ'D 3 PL (R and L hand)" })]) +
    note('Read from the full-resolution photo of the sheet. Two sizes are worked rather than printed: the length of ma (30 ED + 80 + 150) and the outline of pb (ED 30 to the top and left of its top hole, 40 to the sloped edge). The scaled drawing agrees with both to within a millimetre or two. The hole size in ma is printed (14 dia); pa\'s hole size is not, so take it from the mating part.'));
}

/* ---------- Load divider (sheets 1 to 12) ---------- */
function loadDivider() {
  const W = { d: 207, b: 133, t: 8.4, w: 5.8 };           /* CISC W200x27 */
  const start = W.w / 2 + 6;                               /* web face of 1w101 + 6 mm plate 1p100 */
  const slope = Math.hypot(50, 250) / 250 * 6;             /* 6 mm plate on the 50:250 end, measured along the flange */
  const ord = [184, 282, 393, 465];
  const [F, G, H, I] = [ord[0] - start, ord[1] - start, ord[2] - start, ord[3] - start - slope];
  const hyp = Math.hypot(250, 235), top = 328 - 255 * 250 / 235;
  const edH1 = Math.abs(((44 - top) * 235 + (223 - 255) * 250) / hyp);
  const h2 = [44 + 80 * 250 / hyp, 223 - 80 * 235 / hyp], h3 = [44 + 160 * 250 / hyp, 223 - 160 * 235 / hyp];
  const cope = W.b / 2 - W.w / 2;
  return sec('divider', 'Load divider (Fitz Ryte, job C3PO, 350W UNO)',
    '<h3>Questions A to I on sheet 3 (1W100, W200 × 27 × 450)</h3>' +
    p('A to D come from the steel data book (CISC W200 × 27). E to I come from the assembly sheets: on B1000 the ordinates run from the web centre line of 1w101, so the beam itself starts one half web plus the 6 mm end plate later.') +
    tab(['Q', 'What it is', 'Worked', 'Answer'], [
      ['A', 'Flange width b', 'data book', f(W.b, 2) + ' mm'],
      ['B', 'Depth d', 'data book', f(W.d, 2) + ' mm'],
      ['C', 'Flange thickness t', 'data book', f(W.t, 2) + ' mm'],
      ['D', 'Web thickness w', 'data book', f(W.w, 2) + ' mm'],
      ['E', 'Gauge, holes in the bottom flange', '60 Ga on the section', '60 mm'],
      ['F', 'End of beam to first FS hole', '184 − (5.8 ÷ 2 + 6)', mm(F)],
      ['G', 'End of beam to second FS hole', '282 − 8.9', mm(G)],
      ['H', 'End of beam to the NS hole', '393 − 8.9', mm(H)],
      ['I', 'End of beam to the far end, bottom flange', '465 − 8.9 − 6.12 (plate on the 50:250 slope)', mm(I)]]) +
    p('Check: I works out to the 450 on the bill of materials. The E1 ordinates 387, 485, 596 and 668 are these same points measured from the end plate of B1001 (203 to the web of 1w101).') +
    '<h3>The blanks on the other sheets</h3>' +
    tab(['Sheet', 'Blank', 'Worked', 'Answer'], [
      ['1p102 (sheet 7)', 'PL 50 × 6 × ?', 'length on the plate view', '190 mm'],
      ['1p102 weight', '0.05 × 0.006 × 0.19 × 7850', 'kg', f(0.05 * 0.006 * 0.19 * 7850, 2) + ' kg (BOM 0.44)'],
      ['1w102 (sheet 10)', 'cope length ??', '133 ÷ 2 − 5.8 ÷ 2, clears the 1w101 flange', f(cope, 1) + ' → 64 mm (same cope as 1W100 detail U, 64 × 20, R12)'],
      ['1a101 (sheet 11)', 'gauge ?? on the 76 leg', 'usual gauge, same as 1a100', '45 mm GOSL'],
      ['1a101', 'pitch on the flat leg', 'printed on sheet 11; Section A-A on E1: 30 from the end', '80 mm (holes at 30 and 110)'],
      ['1a101', 'web CL from the square end', '30 + 80 + 123 (Section A-A on E1)', '233 mm, so Ref = 300 − 233 = 67'],
      ['1a101', '?? hole to the Ref line, beam leg', 'the 1w102 top flange holes are 60 apart, centred on the web (B1001)', '30 mm each side (holes at 203 and 263)'],
      ['1p101 (sheet 5)', 'edge distance by shop rule', 'top: 255 − 223', (255 - 223) + ' mm'],
      ['1p101', 'first hole to the sloped edge', 'slope 235 : 250, top flat ' + f(top, 1), f(edH1, 1) + ' mm'],
      ['1p101', 'hole 2 from bottom left corner', '80 along the slope', '(' + f(h2[0], 1) + ', ' + f(h2[1], 1) + ')'],
      ['1p101', 'hole 3 from bottom left corner', '160 along the slope', '(' + f(h3[0], 1) + ', ' + f(h3[1], 1) + ')']]) +
    note('1p101: the 44 and 223 put the first hole 32 mm (1 1/4") from both the top edge and the sloped edge, which is the edge distance used here for the 21 mm holes. 1a101: both the 80 pitch and the 60 gauge are printed (sheet 11 and B1001), and the 45 gauge is the 45 GOSL on E1. The sheet still says trial fit and match mark A1000. E is read from the 60 Ga note.'));
}

/* ---------- Platform handrail PH-01 to PH-03 ---------- */
function handrail() {
  const L = [['1', 2, 36 + 3 / 8], ['3', 2, 10 + 11 / 16], ['4', 1, 30 + 5 / 8], ['5', 2, 38 + 5 / 8], ['6', 2, 12 + 1 / 8], ['7', 1, 28 + 15 / 16], ['8', 4, 3]];
  const per = L.reduce((s, q) => s + q[1] * q[2], 0), lb = 2.27, plate = 2.5 * 0.375 * 5 * 0.2836;
  return sec('handrail', 'Platform handrail assy PH-01 to PH-03 (8 required)',
    tab(['Item', 'Qty', 'Length', 'Total'], L.map(q => [q[0], String(q[1]), inch(q[2]), inch(q[1] * q[2])]).concat([['Pipe per assy', '', '', f(per, 3) + '" (' + inch(per, true) + ')']])) +
    p('One assembly uses ' + inch(per, true) + ' of 1 1/4" std pipe, which fits the 23\'-0" on the bill. Eight assemblies: ' + inch(8 * per, true) + ' of pipe, 16 long-radius 90° elbows, 16 plates 1p402 and 16 plates 1p403.') +
    p('Weight: 1 1/4" std pipe is 2.27 lb/ft, so ' + f(per / 12, 2) + ' × 2.27 = ' + f(per / 12 * lb, 1) + ' lb of pipe per assy. Each plate 2 1/2 × 3/8 × 5 is ' + f(plate, 2) + ' lb gross (1.27 on the bill, net of the holes).') +
    p('Plates 5" × 2 1/2" × 3/8" with a Ø13/16" hole 1 1/4" from one end: 1p402 has it centred on the width (1 1/4"), 1p403 has it 1" from one edge.') +
    note('Saw kerf is not counted. Allow 1/8" a cut when you lay out the stick.'));
}

/* ---------- Stairs GA ST-01 ---------- */
function stairs() {
  const o = [3.25, 37.75, 90.5, 143.25, 177.75];
  return sec('stairs', 'Stairs GA ST-01',
    p('Base frame ordinates: 0, 3 1/4", 37 3/4", 90 1/2", 143 1/4", 177 3/4". Spaces between the connection points:') +
    tab(['From', 'To', 'Space'], o.slice(1).map((v, i) => [inch(o[i]), inch(v), inch(v - o[i])]).concat([['3 1/4"', '177 3/4"', inch(177.75 - 3.25, true)]])) +
    p('The platform (item 2) is centred at 90 1/2". Each stair run (item 3) lands 52 3/4" either side of it. Handrails are 31 1/2" out to out and 28 15/16" between post centres, 12 1/8" deep, the same as PH-01.'));
}

/* ---------- Pipe project 1 (6429-2022) ---------- */
function pipeProject() {
  const R4 = 4.5 / 2, R3 = 3.5 / 2, th = rad(45);
  const lat = phi => (Math.sqrt(R4 * R4 - Math.pow(R4 * Math.sin(rad(phi)), 2)) - R4 * Math.cos(rad(phi)) * Math.cos(th)) / Math.sin(th);
  const tee = phi => Math.sqrt(R4 * R4 - Math.pow(R3 * Math.sin(rad(phi)), 2));
  const st = stations(16).slice(0, 9);
  return sec('pipe1', 'Pipe project 1 (6429-2022, A53 SCH 40)',
    p('4" SCH 40 is 4.500" OD, 3" SCH 40 is 3.500" OD. Wrap-around stretchout: π × OD = ' + f(PI * 4.5, 3) + '" for 4", ' + f(PI * 3.5, 3) + '" for 3". Divide it into 16.') +
    tab(['Item', 'Cut', 'Worked', 'Answer'], [
      ['1 (4", leg)', '45° mitre to make the 90° with item 2', '8 ± 2.25', 'long ' + inch(8 + R4) + ', short ' + inch(8 - R4)],
      ['2 (4", header)', '45° mitre at the elbow end', '16 ± 2.25', 'long ' + inch(16 + R4) + ', short ' + inch(16 - R4)],
      ['4 (4", lateral)', '45° lateral, 8" on the centre line', '8 − depth to the header at each station', 'heel ' + inch(8 - lat(0)) + ', sides ' + inch(8 - lat(90)) + ', crotch ' + inch(8 - lat(180))],
      ['3 (3", branch)', '90° on the 4" header, 6 1/2" from the centre line', '6.5 − √(2.25² − (1.75 sin φ)²)', 'shortest ' + inch(6.5 - tee(0)) + ', longest ' + inch(6.5 - tee(90))]]) +
    '<h3>Template ordinates (length from the cut end, at each station)</h3>' +
    tab(['Station', 'Item 4 lateral', 'Item 3 branch', 'Mitre (items 1 and 2, from the short side)'],
      st.map(a => [a + '°', f(8 - lat(a), 3) + '"', f(6.5 - tee(a), 3) + '"', f(R4 - R4 * Math.cos(rad(a)), 3) + '"'])) +
    p('The far half of each template (202.5° to 337.5°) mirrors the near half. Station 0° on the lateral is the heel (obtuse side), 180° is the crotch. The two pipes are the same size, so the joint is two flat planes that meet at the sides: the lateral template comes to a point at 90° and 270°. On the 3" branch, 0° and 180° lie along the header.') +
    note('The 8" on the lateral is taken to where its centre line meets the header centre line, and the 6" places that point from the centre line of item 1. The ordinates use the outside radius and ignore the wall, so grind the bevel to suit the 60° groove and the 1/4" fillets.'));
}

/* ---------- 3 piece elbow 4087 / 5160 ---------- */
function elbow() {
  const OD = 278, t = 3, r = (OD - t) / 2, R = 300, a = rad(22.5), tn = Math.tan(a);
  const so = PI * (OD - t);
  const end = phi => (R - r * Math.cos(rad(phi))) * tn;   /* 0° at the throat */
  const rb = 168.3 / 2, rh = OD / 2;
  const br = phi => 200 - Math.sqrt(rh * rh - Math.pow(rb * Math.sin(rad(phi)), 2));
  const bcd = 219, ch = bcd * Math.sin(rad(22.5)), hx = bcd / 2 * Math.cos(rad(22.5)), hy = bcd / 2 * Math.sin(rad(22.5));
  return sec('elbow', '3 piece elbow 4087 / job 5160 (300W, all 3 mm plate)',
    flag('The branch fit-up is left to the instructor (note 7), so the To Be Calculated 300, and the branch lengths that come from it, are worked on an assumption: the branch on the centre line of the horizontal leg. Confirm the fit-up with the instructor and update this section.') +
    p('278 OD, rolled from 3 mm plate. The centre lines turn on R300: the 300 from the down leg centre line to the end face, and the small square at the corner marks the bend centre. Three pieces make two cuts of 22.5° each: two end pieces of 22.5° and a middle piece of 45°.') +
    tab(['Size', 'Worked', 'Answer'], [
      ['Stretchout (mean dia)', 'π × (278 − 3)', f(so, 1) + ' mm'],
      ['End piece on the centre line', '300 × tan 22.5°', f(R * tn, 1) + ' mm'],
      ['End piece throat / back', '(300 ∓ 137.5) × tan 22.5°', f((R - r) * tn, 1) + ' / ' + f((R + r) * tn, 1) + ' mm'],
      ['Middle piece throat / back', '2 × end piece', f(2 * (R - r) * tn, 1) + ' / ' + f(2 * (R + r) * tn, 1) + ' mm'],
      ['To Be Calculated', 'branch centre line to the end of the down leg', '300 mm'],
      ['Branch, 6" SCH 40 (168.3 OD)', '200 − √(139² − (84.15 sin φ)²)', 'shortest ' + f(br(0), 1) + ', longest ' + f(br(90), 1) + ' mm to the flange face'],
      ['Flange holes', '8 on a 219 BCD, straddling the centre lines', 'at ±' + f(hx, 1) + ', ±' + f(hy, 1) + ' and ±' + f(hy, 1) + ', ±' + f(hx, 1) + ', ' + f(ch, 1) + ' apart']]) +
    '<h3>End piece ordinates (16 stations, 0° at the throat)</h3>' +
    tab(['Station', 'End piece', 'Middle piece', 'Branch to flange face'],
      stations(16).slice(0, 9).map(s => [s + '°', f(end(s), 1), f(2 * end(s), 1), f(br(s), 1)])) +
    note('To Be Calculated is taken with the branch on the centre line of the horizontal leg, which gives 300. Note 7 leaves the branch fit-up to the instructor, so confirm it. The branch lengths stop at the flange face, so take off the flange thickness when it is known. Stagger the seams near side and far side.'));
}


/* ---------- The rules (Steel Foundation & App Level 1, section 2, C-33 to C-55) ---------- */
function rules() {
  const vee = t => 8 * t;
  return '<h3>The rules, from the learning guide (section 2, formed plate shapes)</h3>' +
    '<ul class="points">' +
    '<li><b>Rule 1: 3/8" (10 mm) or less, a 90° bend</b>Work the inside size of every straight leg and add them. Each side of a leg that has a bend loses 1 × t. Example: L 120 × 165 in 6 mm is (120 − 6) + (165 − 6) = 114 + 159 = 273, plate 100 × 6 × 273.</li>' +
    '<li><b>Rule 2: 7/16" (11 mm) or more, a 90° bend</b>Work the mean length: each side of a leg that has a bend loses t ÷ 2. Example: L 120 × 165 in 12 mm is (120 − 6) + (165 − 6) = 273, plate 100 × 12 × 273. An inside size gains t ÷ 2 at each bend: 6" inside in 1/2" plate is 6 + 1/4 + 1/4 = 6 1/2".</li>' +
    '<li><b>Rule 3: a radius is given</b>Use the stretchout formula on the radius, whatever the thickness. Straight leg = outside size − (t + R). Mean radius MR = IR + t ÷ 2. S.O. = π × MR × angle ÷ 180. Example: 120 × 165 in 6 mm with R55 is 59 + 104 + π × 58 × 90 ÷ 180 (91) = 254. With R6 it is 108 + 153 + 14 = 275.</li>' +
    '<li><b>Cylinders and rolled shells</b>Work on the mean line, taken at 0.5 t (0.4 t from the inside for close work on thick plate). MD = ID + t = OD − t, and the mean circumference MC = π × MD. Example: 220 OD in 5 mm is π × 215 = 675.44, plate 145 × 5 × 675.</li>' +
    '<li><b>Writing the plate size</b>Width × thickness × length, the long side always last so the grain can be checked (the answer sheet writes L 50 × 50 × 200 long as 88 × 6 × 200). The stretchout runs with the grain. For highly stressed work (pressure vessels, boilers) roll across the grain. In inches: width in inches, thickness in inches (gauge), length in feet and inches.</li>' +
    '<li><b>Marking the plate</b>Mark every bend line with witness marks (◇) at both edges and say UP or DOWN TO 90°. Bend up wherever you can, because a DOWN line has to be carried to the other face.</li>' +
    '<li><b>The press brake</b>Keep the inside radius at least t. When the radius equals t, the vee-block die opening is 8 × t: 6 mm plate needs ' + vee(6) + ' mm, 1/4" plate needs ' + inch(vee(0.25)) + '. The error grows with the thickness and the number of bends, so press a trial bend before a run.</li>' +
    '<li><b>mm to inches</b>mm ÷ 25.4. 8 mm ÷ 25.4 = 0.315", so 5/16".</li></ul>' +
    '<h3>Dimensions of a radius</h3>' +
    tab(['', 'Inside', 'Mean', 'Outside'], [
      ['Radius', 'IR (the sweep)', 'IR + 1/2 t', 'MR + 1/2 t'],
      ['Diameter', 'IR × 2', 'ID + t', 'MD + t'],
      ['Circumference', 'ID × π', 'MD × π', 'OD × π']]) +
    p('Read back: MD = OD − t. Use the mean line for anything that gets rolled or bent.');
}


/* Flat plate sketch, the way the learning guide draws it: bend lines with witness marks (◇) at both
   edges, UP or DOWN on each line, a shaded band for a rolled section, the legs dimensioned along the
   bottom, the stretchout on top and the width on the side. items: {seg, lab} | {bend: 'UP 90°'} | {roll, lab, note} */
let skN = 0;
function sketch(items, o) {
  const id = 'da' + (++skN), W = 560, L = 44, R = 64, total = items.reduce((a, it) => a + (it.seg || it.roll || 0), 0);
  const sc = (W - L - R) / total, H = Math.max(70, Math.min(150, o.width * sc)), T = 62, B = T + H;
  const x = v => L + v * sc, dia = (cx, cy) => '<path d="M' + cx + ' ' + (cy - 6) + 'l5 6l-5 6l-5 -6z" fill="var(--surface)" stroke="var(--red)" stroke-width="1.4"/>';
  let pos = 0, out = '';
  const dimsTxt = [];
  items.forEach(it => {
    if (it.bend) {
      out += '<line x1="' + x(pos) + '" y1="' + T + '" x2="' + x(pos) + '" y2="' + B + '" stroke="var(--red)" stroke-width="1.4"/>' + dia(x(pos), T) + dia(x(pos), B) +
        '<text x="' + (x(pos) + 4) + '" y="' + (T + H / 2) + '" font-size="13" fill="var(--red)" transform="rotate(-90 ' + (x(pos) + 4) + ' ' + (T + H / 2) + ')" text-anchor="middle" dy="10">' + esc(it.bend) + '</text>';
      return;
    }
    const len = it.seg || it.roll;
    if (it.roll) {
      out += '<rect x="' + x(pos) + '" y="' + T + '" width="' + len * sc + '" height="' + H + '" fill="var(--gold-tint)" stroke="var(--red)" stroke-dasharray="5 3"/>' +
        dia(x(pos), T) + dia(x(pos), B) + dia(x(pos + len), T) + dia(x(pos + len), B) +
        '<text x="' + (x(pos) + len * sc / 2) + '" y="' + (T + H / 2) + '" font-size="13" text-anchor="middle" fill="var(--ink)">' + esc(it.note) + '</text>';
    }
    dimsTxt.push([pos, pos + len, it.lab]);
    pos += len;
  });
  const dimLine = (a, b, y, lab) => '<line x1="' + x(a) + '" y1="' + y + '" x2="' + x(b) + '" y2="' + y + '" stroke="var(--muted)" marker-start="url(#' + id + ')" marker-end="url(#' + id + ')"/>' +
    '<text x="' + (x(a) + x(b)) / 2 + '" y="' + (y - 4) + '" font-size="13" text-anchor="middle" fill="var(--ink)">' + esc(lab) + '</text>';
  let dims = dimsTxt.map(d => dimLine(d[0], d[1], B + 24, d[2])).join('');
  dims += dimLine(0, total, T - 12, o.total);
  dims += '<line x1="' + (W - R + 18) + '" y1="' + T + '" x2="' + (W - R + 18) + '" y2="' + B + '" stroke="var(--muted)" marker-start="url(#' + id + ')" marker-end="url(#' + id + ')"/>' +
    '<text x="' + (W - R + 24) + '" y="' + (T + H / 2 + 4) + '" font-size="13" fill="var(--ink)">' + esc(o.wLab) + '</text>';
  return '<figure class="fp-fig" role="img" aria-label="' + esc('Flat plate for ' + o.title + ': ' + o.total) + '"><svg viewBox="0 0 ' + W + ' ' + (B + 44) + '" xmlns="http://www.w3.org/2000/svg" font-family="var(--font-body, Arial, sans-serif)">' +
    '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--muted)"/></marker></defs>' +
    '<rect x="' + L + '" y="' + T + '" width="' + total * sc + '" height="' + H + '" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/>' +
    out + '<text x="' + L + '" y="16" font-size="13" font-weight="700" fill="var(--ink)">' + esc(o.title) + '  ·  ' + esc(o.req) + '</text>' + dims + '</svg></figure>';
}
const sketches = list => '<div class="fp-sk">' + list.join('') + '</div>';

/* ---------- Practice exercises 1 to 3 (C-53 to C-55), worked by the rules ---------- */
function practice() {
  const r1 = (outs, t, bends) => outs.map((o, i) => o - t * bends[i]);          /* rule 1, bends per leg */
  const arc = (ir, t, deg) => PI * (ir + t / 2) * deg / 180;
  const sum = a => a.reduce((x, y) => x + y, 0);
  /* exercise 1 */
  const e1 = [
    ['1) L 50 × 50, 6 mm, 200 long', 'Rule 1', (50 - 6) + ' + ' + (50 - 6), (88) + ' mm', '88 × 6 × 200, one bend UP 90° (answer sheet: 88 × 6 × 200)'],
    ['2) L 2 1/2 × 2 1/2, 3/8", 14 long', 'Rule 1 (3/8" is the limit)', '2 1/8 + 2 1/8', inch(4.25), '4 1/4 × 3/8 × 1\'-2" (answer sheet: 4 1/4"), one bend UP'],
    ['3) Channel 60 × 150 × 60, 8 mm, 300 long', 'Rule 1', '52 + 134 + 52', sum(r1([60, 150, 60], 8, [1, 2, 1])) + ' mm', '238 × 8 × 300, two bends UP'],
    ['4) Z 3 × 6 × 3, 1/8", 17 1/2 long', 'Rule 1', '2 7/8 + 5 3/4 + 2 7/8', inch(sum(r1([3, 6, 3], 0.125, [1, 2, 1]))), '11 1/2 × 1/8 × 1\'-5 1/2", one bend UP and one DOWN'],
    ['5) C 110 × 100 × 70, 5 mm, 210 long', 'Rule 1', '105 + 90 + 65', sum(r1([110, 100, 70], 5, [1, 2, 1])) + ' mm', '210 × 5 × 260, two bends UP'],
    ['6) Hat 1 7/8, 4 1/2, 8 1/2, 4 1/2, 1 7/8, 1/8", 27 long', 'Rule 1', '1 3/4 + 4 1/4 + 8 1/4 + 4 1/4 + 1 3/4', inch(sum(r1([1.875, 4.5, 8.5, 4.5, 1.875], 0.125, [1, 2, 2, 2, 1])), true), '1\'-8 1/4" × 1/8 × 2\'-3", flanges DOWN, sides UP']];
  /* exercise 2, cylinders */
  const so = md => PI * md;
  const e2 = [
    ['1) 18" ID, 26 1/4 long', 'thickness not given', 'π × (18 + t)', 'needs t', 'for 1/4" plate: ' + inch(so(18.25), true)],
    ['2) 800 OD, 10 mm, 1200 long', 'MD = 800 − 10 = 790', 'π × 790', f(so(790), 1) + ' mm', '1200 × 10 × ' + Math.round(so(790))],
    ['3) 2\'-3 1/2" OD, 3/8", 3\'-6 1/2" long', 'MD = 27.5 − 0.375 = 27.125', 'π × 27.125', f(so(27.125), 3) + '"', '3\'-6 1/2" × 3/8 × ' + inch(so(27.125), true)],
    ['4) 1714 ID, 6 mm, 3420 high', 'MD = 1714 + 6 = 1720', 'π × 1720', f(so(1720), 1) + ' mm', '3420 × 6 × ' + Math.round(so(1720))],
    ['5) 3\'-4 1/4" ID, 5/16"', 'MD = 40.25 + 0.3125 = 40.5625', 'π × 40.5625', f(so(40.5625), 3) + '"', 'MC = ' + inch(so(40.5625), true)],
    ['6) 795 IR, 10 mm', 'MD = 2 × 795 + 10 = 1600', 'π × 1600', f(so(1600), 1) + ' mm', 'stretchout ' + Math.round(so(1600)) + ' mm']];
  /* exercise 3, all rules */
  const p2 = [14.5 - (0.25 + 5.5), arc(5.5, 0.25, 90), 17 - (0.25 + 5.5)];
  const p4 = [5 - 0.375, 13 - 0.375 - (0.375 + 3), arc(3, 0.375, 90), 14.5 - (0.375 + 3)];
  const p5 = [75 - 6, 110 - 6, arc(90, 12, 125), 120];
  const p6 = [70 - 3, 240 - 3 - (3 + 90), arc(90, 3, 90), 310 - (3 + 90) - (3 + 40), arc(40, 3, 90), 180 - 3 - (3 + 40), 64 - 3];
  const e3 = [
    ['1) Z 100 × 165 × 140, 6 mm, 300 long', 'Rule 1', '94 + 153 + 134', sum(r1([100, 165, 140], 6, [1, 2, 1])) + ' mm', '300 × 6 × 381'],
    ['2) L 14 1/2 × 17, R 5 1/2, 1/4", 2\'-4 long', 'Rule 3', '8 3/4 + π × 5 5/8 × 90 ÷ 180 (' + f(p2[1], 3) + ') + 11 1/4', inch(sum(p2), true), '2\'-4" × 1/4 × ' + inch(sum(p2), true)],
    ['3) 950 IR through 130°, 12 mm, 1550 long', 'Rule 3', 'π × 956 × 130 ÷ 180', f(arc(950, 12, 130), 1) + ' mm', '1550 × 12 × ' + Math.round(arc(950, 12, 130))],
    ['4) C 5 × 13 × 14 1/2, 3 IR at the bottom, 3/8", 9 1/4 long', 'Rule 1 at the top, Rule 3 at the radius', '4 5/8 + 9 1/4 + ' + f(p4[2], 3) + ' + 11 1/8', inch(sum(p4), true), '9 1/4 × 3/8 × ' + inch(sum(p4), true)],
    ['5) 75 flange, 110 to the radius, 90 IR through 125°, 120 straight, 12 mm, 320 long', 'Rule 2 at the top, Rule 3 at the radius', '69 + 104 + ' + f(p5[2], 1) + ' + 120', mm(sum(p5)), '320 × 12 × ' + Math.round(sum(p5))],
    ['6) 70, 240, 90 IR, 310, 40 IR, 180, 64, 3 mm, 365 long', 'Rule 1 at the flanges, Rule 3 at the radii', '67 + 144 + ' + f(p6[2], 1) + ' + 174 + ' + f(p6[4], 1) + ' + 134 + 61', mm(sum(p6)), '365 × 3 × ' + Math.round(sum(p6))]];
  const mmL = v => Math.round(v) + '', inL = v => inch(v), inF = v => inch(v, true);
  const flat = (parts, bends, lab) => parts.reduce((a, v, i) => a.concat(i ? [{ bend: bends[i - 1] }] : [], [{ seg: v, lab: lab(v) }]), []);
  const sk1 = [
    sketch(flat([44, 44], ['UP 90°'], mmL), { width: 200, wLab: '200', total: '88', title: 'Ex 1 · 1', req: "1 REQ'D 6 PL" }),
    sketch(flat([2.125, 2.125], ['UP 90°'], inL), { width: 14, wLab: '1\'-2"', total: inL(4.25), title: 'Ex 1 · 2', req: "1 REQ'D 3/8 PL" }),
    sketch(flat([52, 134, 52], ['UP 90°', 'UP 90°'], mmL), { width: 300, wLab: '300', total: '238', title: 'Ex 1 · 3', req: "1 REQ'D 8 PL" }),
    sketch(flat([2.875, 5.75, 2.875], ['UP 90°', 'DOWN 90°'], inL), { width: 17.5, wLab: '1\'-5 1/2"', total: inL(11.5), title: 'Ex 1 · 4', req: "1 REQ'D 1/8 PL" }),
    sketch(flat([105, 90, 65], ['UP 90°', 'UP 90°'], mmL), { width: 210, wLab: '210', total: '260', title: 'Ex 1 · 5', req: "1 REQ'D 5 PL" }),
    sketch(flat([1.75, 4.25, 8.25, 4.25, 1.75], ['DOWN 90°', 'UP 90°', 'UP 90°', 'DOWN 90°'], inL), { width: 27, wLab: '2\'-3"', total: inF(20.25), title: 'Ex 1 · 6', req: "1 REQ'D 1/8 PL" })];
  const sk3 = [
    sketch(flat([94, 153, 134], ['UP 90°', 'DOWN 90°'], mmL), { width: 300, wLab: '300', total: '381', title: 'Ex 3 · 1', req: "1 REQ'D 6 PL" }),
    sketch([{ seg: p2[0], lab: inL(p2[0]) }, { roll: p2[1], lab: inL(p2[1]), note: 'ROLL UP 90° TO 5 1/2 IR' }, { seg: p2[2], lab: inL(p2[2]) }], { width: 28, wLab: '2\'-4"', total: inF(sum(p2)), title: 'Ex 3 · 2', req: "1 REQ'D 1/4 PL" }),
    sketch([{ roll: arc(950, 12, 130), lab: mmL(arc(950, 12, 130)), note: 'ROLL 130° TO 950 IR' }], { width: 1550, wLab: '1550', total: mmL(arc(950, 12, 130)), title: 'Ex 3 · 3', req: "1 REQ'D 12 PL" }),
    sketch([{ seg: p4[0], lab: inL(p4[0]) }, { bend: 'UP 90°' }, { seg: p4[1], lab: inL(p4[1]) }, { roll: p4[2], lab: inL(p4[2]), note: 'ROLL UP 90° TO 3 IR' }, { seg: p4[3], lab: inL(p4[3]) }], { width: 9.25, wLab: '9 1/4"', total: inF(sum(p4)), title: 'Ex 3 · 4', req: "1 REQ'D 3/8 PL" }),
    sketch([{ seg: p5[0], lab: mmL(p5[0]) }, { bend: 'UP 90°' }, { seg: p5[1], lab: mmL(p5[1]) }, { roll: p5[2], lab: mmL(p5[2]), note: 'ROLL DOWN 125° TO 90 IR' }, { seg: p5[3], lab: mmL(p5[3]) }], { width: 320, wLab: '320', total: mmL(sum(p5)), title: 'Ex 3 · 5', req: "1 REQ'D 12 PL" }),
    sketch([{ seg: p6[0], lab: mmL(p6[0]) }, { bend: 'DOWN 90°' }, { seg: p6[1], lab: mmL(p6[1]) }, { roll: p6[2], lab: mmL(p6[2]), note: 'UP 90° · 90 IR' }, { seg: p6[3], lab: mmL(p6[3]) }, { roll: p6[4], lab: mmL(p6[4]), note: 'UP 90° · 40 IR' }, { seg: p6[5], lab: mmL(p6[5]) }, { bend: 'DOWN 90°' }, { seg: p6[6], lab: mmL(p6[6]) }], { width: 365, wLab: '365', total: mmL(sum(p6)), title: 'Ex 3 · 6', req: "1 REQ'D 3 PL" })];
  return sec('practice', 'Practice exercises 1 to 3, worked by the rules',
    p('From the learning guide, pages C-53 to C-55. Plate sizes are width × thickness × length, the long side last.') +
    '<h3>Practice exercise 1: 90° bends</h3>' + tab(['Shape', 'Rule', 'Legs', 'Stretchout', 'Plate and forming'], e1) +
    '<h3>Plates before forming, exercise 1</h3>' + sketches(sk1) +
    '<h3>Practice exercise 2: cylinders</h3>' + tab(['Cylinder', 'Mean diameter', 'Worked', 'Stretchout', 'Plate'], e2) +
    '<h3>Practice exercise 3: all rules</h3>' + tab(['Shape', 'Rule', 'Worked', 'Stretchout', 'Plate'], e3) +
    '<h3>Plates before forming, exercise 3</h3>' + sketches(sk3) +
    note('Checks: exercise 1 numbers 1, 2, 3 and 6 match the answer sheet and the class notes (88, 4 1/4", 238, 1\'-8 1/4"). Read from the sketches, so check them: on exercise 1 number 5 the small return at the bottom is taken as the end of the 70 leg. On exercise 3 number 2 the 5 1/2" is taken as the inside radius and the 17\' as 17". On number 4 the 5\' is taken as a 5" top flange. On number 5 the 110 runs to where the radius starts and the 120 from there to the end. On number 6 the 90 IR is the left corner and the 40 IR the right one. Exercise 2 number 1 gives no thickness.'));
}

const NAV = [['practice', 'Practice exercises'], ['tb01', 'Burning plate'], ['guard', 'Coupling guard'], ['rings', 'Rings'], ['saddle', 'Tank saddle'], ['frame', 'Angle frame'],
  ['post', 'Angle post'], ['divider', 'Load divider'], ['handrail', 'Handrail'], ['stairs', 'Stairs'], ['pipe1', 'Pipe project 1'], ['elbow', '3 piece elbow ⚑']];

module.exports = {
  nav: NAV,
  rules,
  practice,
  html: () => '<section id="shop"><h2>First-year shop drawings</h2><p>Every drawing in the Level 1 blueprint set, worked. Where the drawing leaves a size out, the note under it says what was taken.</p></section>' +
    [practice, burnPlate, couplingGuard, rings, saddle, angleFrame, anglePost, loadDivider, handrail, stairs, pipeProject, elbow].map(fn => fn()).join('\n'),
  inch
};
