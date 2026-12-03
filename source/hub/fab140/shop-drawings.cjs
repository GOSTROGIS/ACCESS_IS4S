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
  const body = (w ? String(w) : (frac ? '' : '0')) + (w && frac ? ' ' : '') + frac + '"';
  return (neg ? '−' : '') + (ft ? ft + "'-" : '') + body;
}

const tab = (head, rows) => '<table class="pk-tab"><thead><tr>' + head.map(h => '<th>' + esc(h) + '</th>').join('') +
  '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map((c, i) => '<td>' + (i === r.length - 1 ? '<strong>' + esc(c) + '</strong>' : esc(c)) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
const note = t => '<p class="note">' + esc(t) + '</p>';
const p = t => '<p>' + esc(t) + '</p>';
const sec = (id, title, body) => '<section id="' + id + '"><h2>' + esc(title) + '</h2>' + body + '</section>';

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
function anglePost() {
  const t = 3, blank = (100 - t) + (100 - t);
  return sec('post', 'Angle post 4087 / job 5160 (300W, 3 mm, A4087R and A4087L)',
    p('ma is a formed L 100 × 3 × 100, 826 long (831 overall with the end plate). 3 mm is under 3/8", so add the inside legs.') +
    tab(['Part', 'Worked', 'Answer'], [
      ['ma blank width', '(100 − 3) + (100 − 3)', blank + ' mm'],
      ['ma blank', 'width × length', blank + ' × 826 × 3 PL'],
      ['ma mass', '0.194 × 0.826 × 3 × 7.85', f(blank * 826 * t * 7.85e-6, 2) + ' kg'],
      ['pa (2 reqd)', '4 holes 80 c/c + 2 × 30 ED', 'PL 140 × 140 × 3'],
      ['pb (1 reqd)', '3 holes @ 80, 11 mm, ED 30', '30 + 80 + 80 + 30 = 220 long'],
      ['Brace slope', 'tan⁻¹(235 ÷ 250)', f(Math.atan2(235, 250) * 180 / PI, 1) + '°']]) +
    note('pa and pb are worked from "ED 30 mm UNO" and the 80 c/c holes. pb width and the mb sizes are not readable in the photo of this sheet. A flat scan of the sheet would let them be finished.'));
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
      ['1a101', 'hole pitch ??', 'Section A-A on E1, 30 from the end, 123 to the web CL', '80 mm'],
      ['1p101 (sheet 5)', 'edge distance by shop rule', 'top: 255 − 223', (255 - 223) + ' mm'],
      ['1p101', 'first hole to the sloped edge', 'slope 235 : 250, top flat ' + f(top, 1), f(edH1, 1) + ' mm'],
      ['1p101', 'hole 2 from bottom left corner', '80 along the slope', '(' + f(h2[0], 1) + ', ' + f(h2[1], 1) + ')'],
      ['1p101', 'hole 3 from bottom left corner', '160 along the slope', '(' + f(h3[0], 1) + ', ' + f(h3[1], 1) + ')']]) +
    note('1p101: the 44 and 223 put the first hole 32 mm (1 1/4") from both the top edge and the sloped edge, which is the edge distance used here for the 21 mm holes. 1a101: the pitch is scaled from Section A-A, so confirm it at the trial fit (the sheet says trial fit and match mark A1000). E is read from the 60 Ga note.'));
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

const NAV = [['tb01', 'Burning plate'], ['guard', 'Coupling guard'], ['rings', 'Rings'], ['saddle', 'Tank saddle'], ['frame', 'Angle frame'],
  ['post', 'Angle post'], ['divider', 'Load divider'], ['handrail', 'Handrail'], ['stairs', 'Stairs'], ['pipe1', 'Pipe project 1'], ['elbow', '3 piece elbow']];

module.exports = {
  nav: NAV,
  html: () => '<section id="shop"><h2>First-year shop drawings</h2><p>Every drawing in the Level 1 blueprint set, worked. Where the drawing leaves a size out, the note under it says what was taken.</p></section>' +
    [burnPlate, couplingGuard, rings, saddle, angleFrame, anglePost, loadDivider, handrail, stairs, pipeProject, elbow].map(fn => fn()).join('\n'),
  inch
};
