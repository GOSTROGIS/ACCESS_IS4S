/* Stretchout lab: every number worked live, the part drawn in 3D, folded or flat.
   A part is a row of legs joined by bends. A bend is sharp (Rule 1 or Rule 2) or has an inside radius (Rule 3).
   A rolled part (cylinder or partial shell) is one arc. The same mean-line path drives the 3D model,
   the flat pattern and the worked steps, so they always agree. */
(function () {
  'use strict';
  const PI = Math.PI, $ = id => document.getElementById(id);
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  /* ---------- numbers ---------- */
  function frac(x, feet) {
    let s = Math.round(x * 16);
    const neg = s < 0; s = Math.abs(s);
    const ft = feet && s >= 192 ? Math.floor(s / 192) : 0;
    s -= ft * 192;
    const w = Math.floor(s / 16);
    let n = s % 16, d = 16;
    while (n && n % 2 === 0) { n /= 2; d /= 2; }
    const fr = n ? n + '/' + d : '';
    return (neg ? '−' : '') + (ft ? ft + "'-" : '') + (w ? w : (fr && !ft ? '' : '0')) + ((w || ft) && fr ? ' ' : '') + fr + '"';
  }
  const num = (v, dp) => String(+(+v).toFixed(dp === undefined ? 3 : dp));
  const S = { u: 'mm' };
  const show = (v, feet) => S.u === 'in' ? num(v) + '" (' + frac(v, feet) + ')' : num(v, 2) + ' mm';
  const short = v => S.u === 'in' ? frac(v) : String(Math.round(v * 10) / 10);
  const final = v => S.u === 'in' ? frac(v, true) : Math.round(v) + ' mm';

  /* ---------- the rules ---------- */
  function ruleFor(t) {
    const thin = S.u === 'in' ? t <= 0.375 + 1e-9 : t <= 10 + 1e-9, tt = S.u === 'in' ? frac(t) : t + ' mm';
    if (thin) return { n: 1, d: t, why: tt + ' is 3/8" (10 mm) or less, so Rule 1: add the inside legs. Each side of a leg that has a sharp bend loses 1 × t = ' + short(t) + '.' };
    return { n: 2, d: t / 2, why: tt + ' is 7/16" (11 mm) or more, so Rule 2: add the mean legs. Each side of a leg that has a sharp bend loses t ÷ 2 = ' + short(t / 2) + '.' };
  }

  /* ---------- presets: every formed part on the Formed parts page ---------- */
  const P = {
    angle: { name: 'Plain angle, 90° (guide example, Rule 1)', u: 'mm', t: 6, w: 100, k: 0.5, legs: [120, 165], j: [{ d: 'UP', r: 0 }] },
    angle12: { name: 'Plain angle in 12 mm (guide example, Rule 2)', u: 'mm', t: 12, w: 100, k: 0.5, legs: [120, 165], j: [{ d: 'UP', r: 0 }] },
    r55: { name: 'Angle with R55 (guide example, Rule 3)', u: 'mm', t: 6, w: 100, k: 0.5, legs: [120, 165], j: [{ d: 'UP', r: 55 }] },
    bracket: { name: 'Multiple bend bracket, 1/4" (guide Fig 1.8)', u: 'in', t: 0.25, w: 20, k: 0.5, legs: [4, 8.5, 6.5, 8.5], j: [{ d: 'DOWN', r: 0 }, { d: 'UP', r: 0 }, { d: 'UP', r: 0 }], note: 'Section C is 6" inside, so it is entered as 6 + 2 × 1/4 = 6 1/2" outside.' },
    e11: { name: 'Exercise 1 · 1: L 50 × 50, 6 mm', u: 'mm', t: 6, w: 200, k: 0.5, legs: [50, 50], j: [{ d: 'UP', r: 0 }] },
    e12: { name: 'Exercise 1 · 2: L 2 1/2 × 2 1/2, 3/8"', u: 'in', t: 0.375, w: 14, k: 0.5, legs: [2.5, 2.5], j: [{ d: 'UP', r: 0 }] },
    e13: { name: 'Exercise 1 · 3: channel 60 × 150 × 60, 8 mm', u: 'mm', t: 8, w: 300, k: 0.5, legs: [60, 150, 60], j: [{ d: 'UP', r: 0 }, { d: 'UP', r: 0 }] },
    e14: { name: 'Exercise 1 · 4: Z 3 × 6 × 3, 1/8"', u: 'in', t: 0.125, w: 17.5, k: 0.5, legs: [3, 6, 3], j: [{ d: 'UP', r: 0 }, { d: 'DOWN', r: 0 }] },
    e15: { name: 'Exercise 1 · 5: C 110 × 100 × 70, 5 mm', u: 'mm', t: 5, w: 210, k: 0.5, legs: [110, 100, 70], j: [{ d: 'UP', r: 0 }, { d: 'UP', r: 0 }] },
    e16: { name: 'Exercise 1 · 6: hat, 1/8"', u: 'in', t: 0.125, w: 27, k: 0.5, legs: [1.875, 4.5, 8.5, 4.5, 1.875], j: [{ d: 'DOWN', r: 0 }, { d: 'UP', r: 0 }, { d: 'UP', r: 0 }, { d: 'DOWN', r: 0 }] },
    e31: { name: 'Exercise 3 · 1: Z 100 × 165 × 140, 6 mm', u: 'mm', t: 6, w: 300, k: 0.5, legs: [100, 165, 140], j: [{ d: 'UP', r: 0 }, { d: 'DOWN', r: 0 }] },
    e32: { name: 'Exercise 3 · 2: L with R 5 1/2", 1/4"', u: 'in', t: 0.25, w: 28, k: 0.5, legs: [14.5, 17], j: [{ d: 'UP', r: 5.5 }] },
    e33: { name: 'Exercise 3 · 3: 950 IR through 130°, 12 mm', u: 'mm', t: 12, w: 1550, k: 0.5, roll: { ir: 950, deg: 130 } },
    e34: { name: 'Exercise 3 · 4: C with 3 IR, 3/8"', u: 'in', t: 0.375, w: 9.25, k: 0.5, legs: [5, 13, 14.5], j: [{ d: 'UP', r: 0 }, { d: 'UP', r: 3 }] },
    e35: { name: 'Exercise 3 · 5: flange, 90 IR through 125°, 12 mm', u: 'mm', t: 12, w: 320, k: 0.5, legs: [75, 212, 222], j: [{ d: 'UP', r: 0 }, { d: 'DOWN', r: 90, deg: 125 }], note: 'The 110 runs to where the radius starts and the 120 is the straight after it, so they are entered as outside sizes that give those straights: 110 − 6 = 104 → 104 + 6 + 102 = 212, and 120 + 102 = 222.' },
    e36: { name: 'Exercise 3 · 6: flanged U, 90 IR and 40 IR, 3 mm', u: 'mm', t: 3, w: 365, k: 0.5, legs: [70, 240, 310, 180, 64], j: [{ d: 'DOWN', r: 0 }, { d: 'UP', r: 90 }, { d: 'UP', r: 40 }, { d: 'DOWN', r: 0 }] },
    guard: { name: 'Coupling guard 1001, wrapper half, 3 mm', u: 'mm', t: 3, w: 186, k: 0.5, legs: [70, 303, 103], j: [{ d: 'UP', r: 0 }, { d: 'UP', r: 100 }], note: 'The side is 303 to the top of the wrapper (200 up to the arc centre + R103). The top is a quarter circle, R100 inside (R103 outside), so the last leg is entered as 103: it is all radius and no straight.' },
    post: { name: 'Angle post mb, formed L 100 × 3 × 100', u: 'mm', t: 3, w: 826, k: 0.5, legs: [100, 100], j: [{ d: 'UP', r: 0 }] },
    postma: { name: 'Angle post ma, formed L 75 × 3 × 75', u: 'mm', t: 3, w: 260, k: 0.5, legs: [75, 75], j: [{ d: 'UP', r: 0 }] },
    saddle: { name: 'Tank saddle wrapper a, tank A (805 ID), 6 mm', u: 'mm', t: 6, w: 150, k: 0.5, roll: { ir: 402.5, deg: 130 } },
    ringO: { name: 'Ring to ring, outer ring (A = 12"), 1/4" × 4"', u: 'in', t: 0.25, w: 4, k: 0.5, cyl: { d: 12, ref: 'ID' }, note: 'A is blank on the drawing. 12" is shown. Change the diameter to the real A.' },
    ringI: { name: 'Ring to ring, inner ring (A = 12"), 1/4" × 2"', u: 'in', t: 0.25, w: 2, k: 0.5, cyl: { d: 12, ref: 'OD' }, note: 'A is blank on the drawing. 12" is shown. Change the diameter to the real A.' },
    elbow: { name: '3 piece elbow, 278 OD, 3 mm (the full shell before the gore cuts)', u: 'mm', t: 3, w: 300, k: 0.5, cyl: { d: 278, ref: 'OD' } },
    cylmm: { name: 'Cylinder, guide example: 220 OD, 5 mm, 145 high', u: 'mm', t: 5, w: 145, k: 0.5, cyl: { d: 220, ref: 'OD' } },
    e22: { name: 'Exercise 2 · 2: 800 OD, 10 mm, 1200 long', u: 'mm', t: 10, w: 1200, k: 0.5, cyl: { d: 800, ref: 'OD' } },
    e23: { name: 'Exercise 2 · 3: 2\'-3 1/2" OD, 3/8", 3\'-6 1/2" long', u: 'in', t: 0.375, w: 42.5, k: 0.5, cyl: { d: 27.5, ref: 'OD' } },
    e24: { name: 'Exercise 2 · 4: 1714 ID, 6 mm, 3420 high', u: 'mm', t: 6, w: 3420, k: 0.5, cyl: { d: 1714, ref: 'ID' } },
    e25: { name: 'Exercise 2 · 5: 3\'-4 1/4" ID, 5/16"', u: 'in', t: 0.3125, w: 36, k: 0.5, cyl: { d: 40.25, ref: 'ID' }, note: 'No length is given, so 36" is shown. It does not change the stretchout.' },
    e26: { name: 'Exercise 2 · 6: 795 IR, 10 mm', u: 'mm', t: 10, w: 1000, k: 0.5, cyl: { d: 1590, ref: 'ID' }, note: '795 IR is 1590 ID. No length is given, so 1000 is shown.' }
  };
  let cur = null;

  /* ---------- solve the part: legs, bends, arcs and the worked steps ---------- */
  /* calculator keys, written as canonical TI-30Xa sequences; CalcKit translates them for the Sharp and the HP */
  const kn = x => String(Number(Number(x).toPrecision(10)));
  const arcX = (r, t, k, deg) => '( ' + kn(r) + ' + ' + kn(t) + ' × ' + kn(k) + ' ) × π × ' + kn(deg) + ' ÷ 180';
  function solve(p) {
    const t = p.t, k = p.k, steps = [], segs = [], lay = [];
    let total = 0;
    if (p.cyl || p.roll) {
      if (p.cyl) {
        let md;
        if (p.cyl.ref === 'OD') md = p.cyl.d - 2 * t * (1 - k);
        else if (p.cyl.ref === 'ID') md = p.cyl.d + 2 * t * k;
        else md = p.cyl.d;
        const idv = md - 2 * t * k, odv = md + 2 * t * (1 - k);
        steps.push(['What is given', 'A ' + p.cyl.ref + ' of ' + show(p.cyl.d) + ', plate ' + show(t) + ', ' + show(p.w) + ' long. Rolling stretches the outside of the plate and squeezes the inside. Only the mean line keeps its length, so the stretchout is worked on the mean diameter' + (k === 0.5 ? ', half the thickness in.' : ', taken here at 0.4 t from the inside for close work.')]);
        const mdX = p.cyl.ref === 'OD' ? kn(p.cyl.d) + ' − ' + kn(2 * t * (1 - k)) : p.cyl.ref === 'ID' ? kn(p.cyl.d) + ' + ' + kn(2 * t * k) : kn(md);
        steps.push(['Mean diameter', p.cyl.ref === 'OD' ? 'MD = OD − ' + (k === 0.5 ? 't' : '2 × 0.6 t') + ' = ' + short(p.cyl.d) + ' − ' + short(2 * t * (1 - k)) + ' = ' + show(md) :
          p.cyl.ref === 'ID' ? 'MD = ID + ' + (k === 0.5 ? 't' : '2 × 0.4 t') + ' = ' + short(p.cyl.d) + ' + ' + short(2 * t * k) + ' = ' + show(md) : 'The mean diameter is given: ' + show(md), mdX + ' =', md]);
        const mc = PI * md;
        steps.push(['Mean circumference', 'MC = π × MD = 3.1416 × ' + short(md) + ' = ' + show(mc, true) + '. Rounded for the shop only at the end: ' + final(mc) + '.', mdX + ' = × π =', mc]);
        steps.push(['Why not the inside or the outside', 'Inside circumference π × ' + short(idv) + ' = ' + short(PI * idv) + '. Outside circumference π × ' + short(odv) + ' = ' + short(PI * odv) + '. Cut to the inside and the seam will not close, by ' + short(PI * md - PI * idv) + '. Cut to the outside and it overlaps by ' + short(PI * odv - PI * md) + '.', kn(idv) + ' × π =', PI * idv]);
        segs.push({ arc: true, len: mc, r: md / 2, deg: 360, dir: 1, lab: short(mc), x: '( ' + mdX + ' ) × π' });
        lay.push(['Whole plate', 'roll to ' + short(odv) + ' OD (' + short(idv) + ' ID), seam where the ends meet']);
        total = mc;
      } else {
        const ir = p.roll.ir, deg = p.roll.deg, mr = ir + t * k, so = PI * mr * deg / 180;
        steps.push(['What is given', 'An inside radius of ' + show(ir) + ' through ' + deg + '°, plate ' + show(t) + ', ' + show(p.w) + ' long. A radius is given, so Rule 3: work the mean line.']);
        steps.push(['Mean radius', 'MR = IR + ' + k + ' × t = ' + short(ir) + ' + ' + short(t * k) + ' = ' + show(mr), kn(ir) + ' + ' + kn(t) + ' × ' + kn(k) + ' =', mr]);
        steps.push(['Stretchout of the radius', 'S.O. = π × MR × angle ÷ 180 = 3.1416 × ' + short(mr) + ' × ' + deg + ' ÷ 180 = ' + show(so, true) + '. The same thing as the full mean circumference π × ' + short(2 * mr) + ' = ' + short(PI * 2 * mr) + ' times ' + deg + '/360.', arcX(ir, t, k, deg) + ' =', so]);
        segs.push({ arc: true, len: so, r: mr, deg: deg, dir: 1, lab: short(so), x: arcX(ir, t, k, deg) });
        lay.push(['Whole plate', 'roll ' + deg + '° to ' + short(ir) + ' IR']);
        total = so;
      }
    } else {
      const R = ruleFor(t), L = p.legs, J = p.j;
      const anyR = J.some(j => j.r > 0), anyS = J.some(j => !(j.r > 0));
      steps.push(['Pick the rule', (anyS ? R.why : '') + (anyR ? (anyS ? ' ' : '') + 'A bend with its radius given uses Rule 3 whatever the thickness: each leg next to it loses t + IR, and the bend itself is worked on the mean radius.' : '')]);
      steps.push(['Why it works', anyS ? (R.n === 1 ? 'In a 90° bend the outside stretches and the inside shortens. Measuring each leg on the inside throws away the stretch that the press then puts back, so the formed part comes out to its outside sizes.' : 'Thick plate cannot be bent sharp. Working each leg to the mean line, half the thickness in, keeps the length that does not change in the bend.') : 'Every bend has its radius given, so the plate is laid out on its mean line, which keeps its length while the plate is formed.']);
      const legLen = [], legXs = [];
      L.forEach((o, i) => {
        const ends = [J[i - 1], J[i]].filter(Boolean), parts = [];
        let cut = 0;
        const kp = [];
        ends.forEach(j => { if (j.r > 0) { cut += t + j.r; parts.push('(' + short(t) + ' + ' + short(j.r) + ')'); kp.push('( ' + kn(t) + ' + ' + kn(j.r) + ' )'); } else { cut += R.d; parts.push(short(R.d)); kp.push(kn(R.d)); } });
        const v = o - cut, legX = kn(o) + (kp.length ? ' − ' + kp.join(' − ') : '');
        legLen.push(v); legXs.push(legX);
        steps.push(['Leg ' + (i + 1), 'Outside ' + short(o) + (parts.length ? ' − ' + parts.join(' − ') : '') + ' = ' + show(v) + (ends.length === 2 ? ', a bend at both ends.' : ', a bend at one end.'), legX + ' =', v]);
        if (v < -1e-9) steps.push(['Check leg ' + (i + 1), 'It comes out negative: the radius and the thickness are bigger than the leg. Check the sizes.']);
      });
      L.forEach((o, i) => {
        segs.push({ len: Math.max(0, legLen[i]), lab: short(legLen[i]), x: legXs[i] });
        total += legLen[i];
        const j = J[i];
        if (!j) return;
        const deg = j.deg || 90, dir = j.d === 'UP' ? 1 : -1;
        if (j.r > 0) {
          const mr = j.r + t * k, so = PI * mr * deg / 180;
          steps.push(['Bend ' + (i + 1) + ', the radius', 'MR = IR + ' + k + ' × t = ' + short(j.r) + ' + ' + short(t * k) + ' = ' + short(mr) + '. S.O. = π × ' + short(mr) + ' × ' + deg + ' ÷ 180 = ' + show(so), arcX(j.r, t, k, deg) + ' =', so]);
          segs.push({ arc: true, len: so, r: mr, deg: deg, dir: dir, lab: short(so), j: i, x: arcX(j.r, t, k, deg) });
          total += so;
        } else segs.push({ bend: true, deg: deg, dir: dir, j: i });
      });
    }
    let pos = 0;
    segs.forEach(s => {
      if (s.bend) { lay.push(['Bend line ' + (s.j + 1), 'at ' + short(pos) + ', ' + (s.dir > 0 ? 'UP' : 'DOWN') + ' ' + s.deg + '°, witness marks at both edges']); return; }
      if (s.arc && s.deg < 360 && s.j !== undefined) lay.push(['Radius at bend ' + (s.j + 1), 'from ' + short(pos) + ' to ' + short(pos + s.len) + ', roll ' + (s.dir > 0 ? 'UP' : 'DOWN') + ' ' + s.deg + '°']);
      pos += s.len;
    });
    const big = Math.max(total, p.w), small = Math.min(total, p.w);
    const plate = (S.u === 'in' ? frac(small, true) : Math.round(small)) + ' × ' + (S.u === 'in' ? frac(t) : t) + ' × ' + (S.u === 'in' ? frac(big, true) : Math.round(big)) + (S.u === 'mm' ? ' mm' : '');
    steps.push(['Total stretchout', segs.filter(s => !s.bend).map(s => short(s.len)).join(' + ') + ' = ' + show(total, true) + '. Round only now: ' + final(total) + '.', (() => { const xs = segs.filter(s => !s.bend && s.x && s.len > 1e-9); return xs.length > 1 ? xs.map(s => '( ' + s.x + ' )').join(' + ') + ' =' : (xs.length ? xs[0].x + ' =' : null); })(), total]);
    steps.push(['Plate size', plate + '. Width × thickness × length, the long side last so the grain can be read. The stretchout runs with the grain, unless the part is highly stressed (a pressure vessel or a boiler), when it is rolled across it.']);
    if (segs.some(s => s.bend)) steps.push(['At the press brake', 'Keep the inside radius at least t. With the radius equal to t, the vee die opening is 8 × t = ' + show(8 * t) + '. Press a trial bend first: the error grows with every bend and with the thickness.', '8 × ' + kn(t) + ' =', 8 * t]);
    return { segs, steps, lay, total, plate };
  }

  /* ---------- the mean-line path, folded by f (0 flat, 1 formed) ---------- */
  function path(segs, f) {
    let x = 0, y = 0, a = 0;
    const pts = [[0, 0]], labels = [];
    segs.forEach(s => {
      if (s.bend) { a += s.dir * s.deg * PI / 180 * f; pts[pts.length - 1][2] = 'k'; return; }
      if (s.arc) {
        const n = Math.max(8, Math.ceil(s.deg / 5)), da = s.dir * s.deg * PI / 180 * f / n, dl = s.len / n;
        for (let i = 0; i < n; i++) {
          a += da / 2; x += Math.cos(a) * dl; y += Math.sin(a) * dl; a += da / 2; pts.push([x, y]);
          if (i === Math.floor(n / 2)) labels.push([x, y, s.lab, 'arc']);
        }
        return;
      }
      if (s.len <= 1e-9) return;
      labels.push([x + Math.cos(a) * s.len / 2, y + Math.sin(a) * s.len / 2, s.lab, 'leg']);
      x += Math.cos(a) * s.len; y += Math.sin(a) * s.len; pts.push([x, y]);
    });
    pts.labels = labels;
    return pts;
  }
  /* offset the mean line by h with mitred corners */
  function offset(pts, h) {
    const n = pts.length, out = [];
    for (let i = 0; i < n; i++) {
      const p = pts[i], a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
      let d1 = i > 0 ? [p[0] - a[0], p[1] - a[1]] : [b[0] - p[0], b[1] - p[1]];
      let d2 = i < n - 1 ? [b[0] - p[0], b[1] - p[1]] : d1;
      const l1 = Math.hypot(d1[0], d1[1]) || 1, l2 = Math.hypot(d2[0], d2[1]) || 1;
      d1 = [d1[0] / l1, d1[1] / l1]; d2 = [d2[0] / l2, d2[1] / l2];
      const n1 = [-d1[1], d1[0]], n2 = [-d2[1], d2[0]];
      let m = [n1[0] + n2[0], n1[1] + n2[1]];
      const ml = Math.hypot(m[0], m[1]);
      m = ml < 1e-6 ? n1 : [m[0] / ml, m[1] / ml];
      const c = Math.max(0.25, m[0] * n1[0] + m[1] * n1[1]);
      out.push([p[0] + m[0] * h / c, p[1] + m[1] * h / c, p[2]]);
    }
    return out;
  }

  /* ---------- 3D: extrude the section and draw it back to front ---------- */
  const V = { yaw: -0.6, pitch: 0.45, spin: true, f: 1, mean: true, drag: null, thk: 1, labels: true };
  const views = [];
  function mesh(p, sol, f, thk) {
    const pts = path(sol.segs, f), t = p.t * (thk || 1), W = p.w;
    const inn = offset(pts, -t / 2), out = offset(pts, t / 2), quads = [], lines = [];
    const Q = (q, z) => [q[0], q[1], z];
    for (let i = 0; i < pts.length - 1; i++) {
      quads.push({ v: [Q(out[i], 0), Q(out[i + 1], 0), Q(out[i + 1], W), Q(out[i], W)], c: 'top' });
      quads.push({ v: [Q(inn[i], W), Q(inn[i + 1], W), Q(inn[i + 1], 0), Q(inn[i], 0)], c: 'bot' });
      quads.push({ v: [Q(inn[i], 0), Q(inn[i + 1], 0), Q(out[i + 1], 0), Q(out[i], 0)], c: 'edge' });
      quads.push({ v: [Q(out[i], W), Q(out[i + 1], W), Q(inn[i + 1], W), Q(inn[i], W)], c: 'edge' });
    }
    const e = pts.length - 1;
    quads.push({ v: [Q(inn[0], 0), Q(out[0], 0), Q(out[0], W), Q(inn[0], W)], c: 'edge' });
    quads.push({ v: [Q(out[e], 0), Q(inn[e], 0), Q(inn[e], W), Q(out[e], W)], c: 'edge' });
    pts.forEach((q, i) => { if (q[2] === 'k') lines.push([Q(out[i], 0), Q(out[i], W)]); });
    return { quads, lines, labels: pts.labels, mean: pts.map(q => Q(q, 0)), inn: inn.map(q => Q(q, 0)), out: out.map(q => Q(q, 0)) };
  }
  function draw(cv, part, V) {
    if (!cv || !part || !part.sol || !cv.clientWidth) return;
    const ctx = cv.getContext('2d'), dpr = window.devicePixelRatio || 1, Wc = cv.clientWidth, Hc = cv.clientHeight;
    if (cv.width !== Math.round(Wc * dpr) || cv.height !== Math.round(Hc * dpr)) { cv.width = Math.round(Wc * dpr); cv.height = Math.round(Hc * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, Wc, Hc);
    const m = mesh(part, part.sol, V.f, V.thk);
    const cy = Math.cos(V.yaw), sy = Math.sin(V.yaw), cp = Math.cos(V.pitch), sp = Math.sin(V.pitch);
    const all = [];
    m.quads.forEach(q => q.v.forEach(v => all.push(v)));
    const mn = [0, 1, 2].map(i => Math.min.apply(null, all.map(v => v[i]))), mx = [0, 1, 2].map(i => Math.max.apply(null, all.map(v => v[i])));
    const ctr = [0, 1, 2].map(i => (mn[i] + mx[i]) / 2), span = Math.max(mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]) || 1;
    const rot = v => {
      const x = v[0] - ctr[0], y = v[1] - ctr[1], z = v[2] - ctr[2];
      const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
      return [x1, y * cp - z1 * sp, y * sp + z1 * cp];
    };
    const sc = Math.min(Wc, Hc) * 0.74 / span;
    const prj = r => { const d = 1 + r[2] / (span * 4); return [Wc / 2 + r[0] * sc / d, Hc / 2 - r[1] * sc / d]; };
    const ink = css('--ink'), light = [0.35, 0.6, -0.72];
    const fillOf = { top: css('--surface'), bot: css('--line'), edge: css('--line-strong') };
    m.quads.map(q => {
      const r = q.v.map(rot);
      const a = [r[1][0] - r[0][0], r[1][1] - r[0][1], r[1][2] - r[0][2]], b = [r[3][0] - r[0][0], r[3][1] - r[0][1], r[3][2] - r[0][2]];
      const n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nl = Math.hypot(n[0], n[1], n[2]) || 1;
      return { p: r.map(prj), z: (r[0][2] + r[1][2] + r[2][2] + r[3][2]) / 4, lam: Math.abs((n[0] * light[0] + n[1] * light[1] + n[2] * light[2]) / nl), c: q.c };
    }).sort((A, B) => B.z - A.z).forEach(F => {
      ctx.beginPath(); F.p.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath();
      ctx.globalAlpha = 1; ctx.fillStyle = fillOf[F.c]; ctx.fill();
      ctx.globalAlpha = (1 - F.lam) * 0.5 + (F.c === 'edge' ? 0.12 : 0); ctx.fillStyle = ink; ctx.fill();
      ctx.globalAlpha = 0.22; ctx.strokeStyle = ink; ctx.lineWidth = 0.6; ctx.stroke();
    });
    ctx.globalAlpha = 1;
    const poly = (arr, color, w, dash) => { ctx.strokeStyle = color; ctx.lineWidth = w; ctx.setLineDash(dash || []); ctx.beginPath(); arr.forEach((v, i) => { const q = prj(rot(v)); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.setLineDash([]); };
    m.lines.forEach(L => poly(L, css('--red'), 2.2));
    if (V.mean) { poly(m.out, css('--red'), 2); poly(m.inn, css('--slate'), 2); poly(m.mean, css('--gold'), 3, [7, 4]); }
    if (V.labels) {
      ctx.font = '600 13px ' + css('--font-body'); ctx.textAlign = 'center';
      m.labels.forEach(lb => {
        const q = prj(rot([lb[0], lb[1], 0])), w = ctx.measureText(lb[2]).width + 10;
        ctx.globalAlpha = 0.9; ctx.fillStyle = css('--surface'); ctx.fillRect(q[0] - w / 2, q[1] - 22, w, 18);
        ctx.globalAlpha = 1; ctx.fillStyle = lb[3] === 'arc' ? css('--red-text') : css('--ink'); ctx.fillText(lb[2], q[0], q[1] - 8);
      });
      ctx.textAlign = 'left';
    }
    ctx.fillStyle = css('--muted'); ctx.font = '13px ' + css('--font-body');
    ctx.fillText((V.f >= 0.999 ? 'Formed' : V.f <= 0.001 ? 'Flat: the stretchout' : 'Forming ' + Math.round(V.f * 100) + '%') + (V.thk > 1 ? ' · thickness drawn × ' + V.thk : ''), 10, 20);
  }
  function loop(ts) {
    views.forEach(w => {
      if (!w.on) return;
      if (w.V.spin && !w.V.drag) w.V.yaw += (ts - (w.last || ts)) * 0.0004;
      w.last = ts; draw(w.cv, w.part(), w.V);
    });
    requestAnimationFrame(loop);
  }
  /* drag to turn, arrow keys too */
  function turnable(cv, V) {
    cv.addEventListener('pointerdown', e => { V.drag = [e.clientX, e.clientY, V.yaw, V.pitch]; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', e => { if (!V.drag) return; V.yaw = V.drag[2] + (e.clientX - V.drag[0]) * 0.01; V.pitch = Math.max(-1.4, Math.min(1.4, V.drag[3] + (e.clientY - V.drag[1]) * 0.01)); });
    cv.addEventListener('pointerup', () => { V.drag = null; });
    cv.addEventListener('keydown', e => {
      const d = { ArrowLeft: [-0.1, 0], ArrowRight: [0.1, 0], ArrowUp: [0, -0.1], ArrowDown: [0, 0.1] }[e.key];
      if (!d) return; V.yaw += d[0]; V.pitch = Math.max(-1.4, Math.min(1.4, V.pitch + d[1])); e.preventDefault();
    });
  }
  function watch(w) {
    views.push(w);
    if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(en => { w.on = en.isIntersecting; })).observe(w.cv);
    else w.on = true;
  }
  /* a small 3D view of one preset, with its own fold slider and the answer under it */
  function mini(el) {
    const key = el.getAttribute('data-mini'), src = P[key]; if (!src) return;
    const part = JSON.parse(JSON.stringify(src)), was = S.u;
    S.u = part.u; part.sol = solve(part); const ans = 'Stretchout ' + final(part.sol.total) + ' · plate ' + part.sol.plate; S.u = was;
    const Vm = { yaw: -0.7, pitch: 0.5, spin: true, f: 1, mean: el.hasAttribute('data-mean'), drag: null, thk: el.hasAttribute('data-mean') ? 4 : 1, labels: true };
    el.innerHTML = '<canvas class="sl-mcv" tabindex="0" aria-label="3D view of ' + esc(src.name) + '. Drag or use the arrow keys to turn it."></canvas>' +
      '<div class="g-row"><label class="sl-in">Flat ⟷ formed <input type="range" min="0" max="100" value="100" aria-label="Fold ' + esc(src.name) + '"></label>' +
      '<button type="button" class="g-chip" data-lab="' + key + '">Work it in the lab</button></div><p class="sl-cap"><strong>' + esc(src.name) + '</strong><br>' + esc(ans) + '</p>';
    const cv = el.querySelector('canvas');
    el.querySelector('input').addEventListener('input', e => { Vm.f = +e.target.value / 100; });
    turnable(cv, Vm);
    watch({ cv, V: Vm, part: () => part });
  }

  /* ---------- the flat pattern ---------- */
  function flatSvg(p, sol) {
    const W = 640, L = 40, R = 76, tot = sol.total || 1, sc = (W - L - R) / tot;
    const H = Math.max(84, Math.min(170, p.w * sc)), T = 60, B = T + H, red = 'var(--red)', x = v => L + v * sc;
    const dia = (cx, cy) => '<path d="M' + cx + ' ' + (cy - 6) + 'l5 6l-5 6l-5 -6z" fill="var(--surface)" stroke="' + red + '" stroke-width="1.4"/>';
    let o = '<rect x="' + L + '" y="' + T + '" width="' + tot * sc + '" height="' + H + '" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/>', pos = 0;
    const dims = [];
    sol.segs.forEach(s => {
      if (s.bend) {
        o += '<line x1="' + x(pos) + '" y1="' + T + '" x2="' + x(pos) + '" y2="' + B + '" stroke="' + red + '" stroke-width="1.5"/>' + dia(x(pos), T) + dia(x(pos), B) +
          '<text transform="rotate(-90 ' + (x(pos) + 15) + ' ' + (T + H / 2) + ')" x="' + (x(pos) + 15) + '" y="' + (T + H / 2) + '" font-size="13" text-anchor="middle" fill="' + red + '">' + (s.dir > 0 ? 'UP' : 'DOWN') + ' ' + s.deg + '°</text>';
        return;
      }
      if (s.arc) {
        o += '<rect x="' + x(pos) + '" y="' + T + '" width="' + s.len * sc + '" height="' + H + '" fill="var(--gold-tint)" stroke="' + red + '" stroke-dasharray="5 3"/>' +
          (s.deg < 360 ? dia(x(pos), T) + dia(x(pos), B) + dia(x(pos + s.len), T) + dia(x(pos + s.len), B) : '') +
          '<text x="' + (x(pos) + s.len * sc / 2) + '" y="' + (T + H / 2 + 4) + '" font-size="13" text-anchor="middle" fill="var(--ink)">' + (s.deg >= 360 ? 'ROLL' : 'ROLL ' + (s.dir > 0 ? 'UP' : 'DOWN')) + ' ' + s.deg + '° · MR ' + esc(short(s.r)) + '</text>';
      }
      dims.push([pos, pos + s.len, s.lab]); pos += s.len;
    });
    const dl = (a, b, y, lab) => '<line x1="' + x(a) + '" y1="' + y + '" x2="' + x(b) + '" y2="' + y + '" stroke="var(--muted)" marker-start="url(#slA)" marker-end="url(#slA)"/><text x="' + (x(a) + x(b)) / 2 + '" y="' + (y - 5) + '" font-size="13" text-anchor="middle" fill="var(--ink)">' + esc(lab) + '</text>';
    if (dims.length > 1) o += dims.map(d => dl(d[0], d[1], B + 26, d[2])).join('');
    o += dl(0, tot, T - 14, final(tot) + '  (' + short(tot) + ')');
    o += '<line x1="' + (W - R + 20) + '" y1="' + T + '" x2="' + (W - R + 20) + '" y2="' + B + '" stroke="var(--muted)" marker-start="url(#slA)" marker-end="url(#slA)"/><text x="' + (W - R + 26) + '" y="' + (T + H / 2 + 4) + '" font-size="13" fill="var(--ink)">' + esc(short(p.w)) + '</text>';
    o += '<text x="' + L + '" y="20" font-size="14" font-weight="700" fill="var(--ink)">Plate ' + esc(sol.plate) + '</text>';
    return '<svg viewBox="0 0 ' + W + ' ' + (B + 46) + '" role="img" aria-label="Flat pattern, plate ' + esc(sol.plate) + '"><defs><marker id="slA" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--muted)"/></marker></defs>' + o + '</svg>';
  }

  /* inside, mean and outside of each radius, or the shop rule against the true mean line */
  function compare(p) {
    const arcs = p.sol.segs.filter(x => x.arc);
    if (!arcs.length) {
      if (!p.legs) return '';
      const t = p.t, n = p.j.length, R = ruleFor(t);
      const trueMean = p.legs.reduce((a, b) => a + b, 0) - n * 2 * (t + t) + n * PI * (t + t * p.k) / 2;
      return '<p>Check against the true mean line: if every bend were formed to an inside radius equal to t, the mean line would be ' + esc(show(trueMean)) + ' long. The shop rule gives ' + esc(show(p.sol.total)) + ', ' + esc(show(Math.abs(p.sol.total - trueMean))) + (p.sol.total < trueMean ? ' shorter' : ' longer') + '. That gap is the cumulative error the guide warns about. It grows with the thickness and with every bend, so press a trial bend before a run. On the job and in the exam, use the rule (Rule ' + R.n + ').</p>';
    }
    return '<table class="pk-tab"><thead><tr><th>Radius</th><th>Inside (shortens)</th><th>Mean line (keeps its length)</th><th>Outside (stretches)</th></tr></thead><tbody>' + arcs.map((a, i) => {
      const ir = a.r - p.t * p.k, f = a.deg / 180 * PI;
      return '<tr><td>' + (i + 1) + ' (' + a.deg + '°)</td><td>' + esc(short(ir * f)) + '</td><td><strong>' + esc(short(a.r * f)) + '</strong></td><td>' + esc(short((ir + p.t) * f)) + '</td></tr>';
    }).join('') + '</tbody></table>';
  }

  /* ---------- the editor ---------- */
  function readForm() {
    const p = JSON.parse(JSON.stringify(cur));
    delete p.sol;
    p.t = +$('slT').value; p.w = +$('slW').value; p.k = +$('slK').value;
    if (p.cyl) { p.cyl.d = +$('slD').value; p.cyl.ref = $('slRef').value; }
    else if (p.roll) { p.roll.ir = +$('slIR').value; p.roll.deg = +$('slDeg').value; }
    else {
      p.legs = Array.from(document.querySelectorAll('[data-leg]')).map(i => +i.value);
      p.j = Array.from(document.querySelectorAll('[data-jd]')).map((s, i) => {
        const r = +document.querySelector('[data-jr="' + i + '"]').value, dg = +document.querySelector('[data-jg="' + i + '"]').value;
        return { d: s.value, r: r > 0 ? r : 0, deg: r > 0 ? (dg || 90) : 90 };
      });
    }
    return p;
  }
  function form() {
    const p = cur, u = S.u, step = u === 'in' ? 0.0625 : 1;
    const n = (id, lab, v, st, min) => '<label class="sl-in">' + lab + ' <input id="' + id + '" type="number" inputmode="decimal" step="' + (st || step) + '" min="' + (min === undefined ? 0 : min) + '" value="' + v + '"></label>';
    let h = n('slT', 'Thickness t', p.t, u === 'in' ? 0.0625 : 0.5) + n('slW', 'Length of the part (plate width)', p.w) +
      '<label class="sl-in">Mean line <select id="slK"><option value="0.5"' + (p.k === 0.5 ? ' selected' : '') + '>0.5 t, general use</option><option value="0.4"' + (p.k === 0.4 ? ' selected' : '') + '>0.4 t, close work on thick plate</option></select></label>';
    if (p.cyl) h += n('slD', 'Diameter', p.cyl.d) + '<label class="sl-in">That diameter is the <select id="slRef">' + ['ID', 'OD', 'MD'].map(r => '<option' + (r === p.cyl.ref ? ' selected' : '') + '>' + r + '</option>').join('') + '</select></label>';
    else if (p.roll) h += n('slIR', 'Inside radius IR', p.roll.ir) + n('slDeg', 'Angle of the roll (°)', p.roll.deg, 1, 1);
    else {
      h += '<div class="sl-legs">';
      p.legs.forEach((v, i) => {
        h += '<label class="sl-in">Leg ' + (i + 1) + ', outside <input data-leg="' + i + '" type="number" inputmode="decimal" step="' + step + '" min="0" value="' + v + '"></label>';
        const j = p.j[i];
        if (j) h += '<div class="sl-j"><span>Bend ' + (i + 1) + '</span><select data-jd="' + i + '" aria-label="Bend ' + (i + 1) + ' direction"><option' + (j.d === 'UP' ? ' selected' : '') + '>UP</option><option' + (j.d === 'DOWN' ? ' selected' : '') + '>DOWN</option></select>' +
          '<label>IR <input data-jr="' + i + '" type="number" inputmode="decimal" step="' + step + '" min="0" value="' + (j.r || 0) + '" aria-label="Bend ' + (i + 1) + ' inside radius, 0 for a sharp bend"></label>' +
          '<label>Angle <input data-jg="' + i + '" type="number" step="1" min="1" max="180" value="' + (j.deg || 90) + '" aria-label="Bend ' + (i + 1) + ' angle in degrees"></label></div>';
      });
      h += '<div class="g-row"><button type="button" class="g-chip" id="slAdd">+ leg</button><button type="button" class="g-chip" id="slDel">− leg</button><span class="g-hint">IR 0 means a sharp bend (Rule 1 or Rule 2), worked at 90°. Give an IR to use Rule 3 at any angle.</span></div></div>';
    }
    $('slForm').innerHTML = h;
    $('slForm').querySelectorAll('input,select').forEach(el => el.addEventListener('input', () => { const keep = { name: cur.name, note: cur.note, key: cur.key }; cur = Object.assign(readForm(), keep); run(false); }));
    const add = $('slAdd'), del = $('slDel');
    if (add) add.onclick = () => { cur = readForm(); cur.legs.push(cur.legs[cur.legs.length - 1]); cur.j.push({ d: 'UP', r: 0 }); run(true); };
    if (del) del.onclick = () => { cur = readForm(); if (cur.legs.length > 2) { cur.legs.pop(); cur.j.pop(); } run(true); };
  }
  /* ---------- the key presses on every calculator in the kit ---------- */
  function calcSlot(label, seq) { return '<div class="sl-calc" data-klab="' + esc(label) + '" data-seq="' + esc(seq) + '"></div>'; }
  function renderCalc(root) {
    const K = window.CalcKit;
    if (!K) return;
    (root || document).querySelectorAll('.sl-calc').forEach(el => {
      const list = [{ label: el.getAttribute('data-klab'), seq: el.getAttribute('data-seq') }];
      el.innerHTML = '<div class="sl-calc-grid">' + K.models().map(m => {
        const notes = K.notesFor ? K.notesFor(list[0].seq, m.id) : [];
        return K.blockHtml(list, {}, m.id).replace('class="tikeys"', 'class="sl-tk"').replace(/class="tikeys-run"/g, 'class="tikeys-run" data-model="' + m.id + '"') +
          (notes && notes.length ? '<p class="sl-calc-note">' + esc([].concat(notes).join(' ')) + '</p>' : '');
      }).join('') + '</div>';
    });
  }
  /* a Run button plays its keys on the calculator it belongs to */
  if (typeof document !== 'undefined') document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.tikeys-run[data-model]');
    if (b && window.CalcKit && window.CalcKit.getModel() !== b.getAttribute('data-model')) window.CalcKit.setModel(b.getAttribute('data-model'));
  }, true);
  function run(rebuildForm) {
    if (rebuildForm) form();
    cur.sol = solve(cur);
    $('slSteps').innerHTML = cur.sol.steps.map((s, i) => '<li><b>' + (i + 1) + '. ' + esc(s[0]) + '</b>' + esc(s[1]) + (s[2] ? calcSlot(s[0], s[2]) : '') + '</li>').join('');
    renderCalc($('slSteps'));
    $('slLay').innerHTML = '<table class="pk-tab"><thead><tr><th>Mark</th><th>Where, from the left edge</th></tr></thead><tbody>' + cur.sol.lay.map(r => '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>').join('') + '</tbody></table>';
    $('slFlat').innerHTML = flatSvg(cur, cur.sol);
    $('slNote').textContent = cur.note || '';
    $('slAns').textContent = 'Stretchout ' + final(cur.sol.total) + ' · Plate ' + cur.sol.plate;
    $('slCmp').innerHTML = compare(cur);
  }
  function load(key) {
    const src = P[key]; if (!src) return;
    cur = JSON.parse(JSON.stringify(src)); cur.key = key;
    S.u = cur.u;
    document.querySelectorAll('input[name=slU]').forEach(r => { r.checked = r.value === S.u; });
    $('slPick').value = key;
    run(true);
  }
  function init() {
    if (window.CalcKit) {
      window.CalcKit.mount({});
      /* the kit redraws every key block in the chosen model; keep these blocks one per calculator */
      window.CalcKit.onChange(() => setTimeout(() => renderCalc(document), 0));
      renderCalc(document);
    }
    const pick = $('slPick'); if (!pick) return;
    const groups = { "The guide's examples": ['angle', 'angle12', 'r55', 'bracket', 'cylmm'], 'Practice exercise 1': ['e11', 'e12', 'e13', 'e14', 'e15', 'e16'], 'Practice exercise 2': ['e22', 'e23', 'e24', 'e25', 'e26'], 'Practice exercise 3': ['e31', 'e32', 'e33', 'e34', 'e35', 'e36'], 'Shop drawings': ['guard', 'post', 'postma', 'saddle', 'ringO', 'ringI', 'elbow'] };
    pick.innerHTML = Object.keys(groups).map(g => '<optgroup label="' + esc(g) + '">' + groups[g].map(k => '<option value="' + k + '">' + esc(P[k].name) + '</option>').join('') + '</optgroup>').join('');
    pick.addEventListener('change', () => load(pick.value));
    document.querySelectorAll('input[name=slU]').forEach(r => r.addEventListener('change', () => {
      if (!r.checked || r.value === S.u) return;
      const to = r.value, fct = to === 'in' ? 1 / 25.4 : 25.4, cv = v => +(v * fct).toFixed(to === 'in' ? 4 : 1);
      const keep = { name: cur.name, note: cur.note, key: cur.key };
      cur = Object.assign(readForm(), keep); S.u = to;
      cur.t = cv(cur.t); cur.w = cv(cur.w);
      if (cur.cyl) cur.cyl.d = cv(cur.cyl.d); else if (cur.roll) cur.roll.ir = cv(cur.roll.ir); else { cur.legs = cur.legs.map(cv); cur.j.forEach(j => { j.r = cv(j.r); }); }
      run(true);
    }));
    $('slFold').addEventListener('input', e => { V.f = +e.target.value / 100; });
    $('slSpin').addEventListener('change', e => { V.spin = e.target.checked; });
    $('slMean').addEventListener('change', e => { V.mean = e.target.checked; });
    $('slThk').addEventListener('change', e => { V.thk = e.target.checked ? 4 : 1; });
    $('slLbl').addEventListener('change', e => { V.labels = e.target.checked; });
    $('slPlay').addEventListener('click', () => {
      const t0 = performance.now(), from = V.f > 0.5 ? 1 : 0;
      const tick = now => { const q = Math.min(1, (now - t0) / 2400); V.f = from ? 1 - q : q; $('slFold').value = Math.round(V.f * 100); if (q < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
    turnable($('slCv'), V);
    watch({ cv: $('slCv'), V, part: () => cur });
    document.querySelectorAll('[data-mini]').forEach(mini);
    document.querySelectorAll('[data-lab]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); load(b.getAttribute('data-lab')); $('lab').scrollIntoView({ behavior: 'smooth' }); }));
    const h = /#lab=([a-z0-9]+)/i.exec(location.hash);
    load(h && P[h[1]] ? h[1] : 'angle');
    requestAnimationFrame(loop);
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { solve, path, frac, P, S };
  else document.addEventListener('DOMContentLoaded', init);
})();
