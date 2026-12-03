  /* ---- J-hook: drawing J-hook-001, 1/8" A-36 plate, 6" wide ----
     A lip, a top leg and an upright leg with two sharp 90° bends (both down), then a 180° roll on an inside radius R.
     Side view in x-y (x to the right, y up, origin at the top outside corner over the lip), width along z.
     Shop rule (Intake 140, lesson 7): plate up to 3/8" thick, add the inside legs. 7/16" or more, the mean legs.
     The roll is always worked on the mean radius: MR = R + t ÷ 2, B = π × MR × 180 ÷ 180.
     Holes are placed from the bend lines. The drawing measures them from the outside faces, so take 1 × t off
     (t ÷ 2 for mean legs). The two tail corners are rounded (R r, detail A). */
  function jhFlat(p, u) {
    var t = p.t, k = formK(t, u), L1 = p.a - k * t, L2 = p.b - 2 * k * t, L3 = p.c - k * t, MR = p.R + t / 2, B = PI * MR;
    var x1 = L1, x2 = L1 + L2, x3 = x2 + L3, tot = x3 + B;
    return { k: k, L1: L1, L2: L2, L3: L3, MR: MR, B: B, x1: x1, x2: x2, x3: x3, tot: tot,
      h1: x1 + p.e1 - k * t, h2: x2 + p.e2 - k * t, y1: (p.w - p.s) / 2, y2: (p.w + p.s) / 2 };
  }
  /* inches as a tape reads them, to the nearest 1/16 (up: round up, for a hole that must clear) */
  function in16(x, up) {
    var s = (up ? Math.ceil : Math.round)(x * 16 - (up ? 1e-9 : 0)), f = s % 16, w = (s - f) / 16, d = 16;
    while (f && f % 2 === 0) { f /= 2; d /= 2; }
    var ft = Math.floor(w / 12), wi = w - 12 * ft;
    var inch = (wi || !f ? String(wi) : '') + (f ? (wi ? ' ' : '') + f + '/' + d : '') + '"';
    return ft ? ft + "'-" + inch : inch;
  }
  function jhMean(p) {
    var t = p.t, h = t / 2, b = p.b, cx = b + p.R, cy = -p.c, Rm = p.R + h, n = 48;
    var pts = [[h, -p.a], [h, -h], [b - h, -h], [b - h, cy]], roll = [];
    for (var i = 1; i <= n; i++) { var g = PI + PI * i / n; pts.push([cx + Rm * Math.cos(g), cy + Rm * Math.sin(g)]); roll.push(pts.length - 1); }
    return { pts: pts, roll: roll, c: [cx, cy] };
  }
  reg({
    id: 'j-hook', name: 'J-hook (formed plate with a roll)', kind: 'solid', unusual: true, unit: 'in',
    params: [P('w', 'Width', 'w', 6, [4, 8]), P('t', 'Plate thickness', 't', 0.125, [0.125, 0.25]),
      P('a', 'Lip (outside)', 'a', 1.125, [0.75, 1.5]), P('b', 'Top leg (outside)', 'b', 2.5, [2, 3.5]),
      P('c', 'Top to the roll centre', 'c', 4, [3, 6]), P('R', 'Inside radius of the roll (IR)', 'R', 3.3125, [2, 4]),
      P('e1', 'Lip face to the top holes', 'e1', 1.25, [0.75, 1.75]), P('d1', 'Top hole diameter', 'd1', 0.5625, [0.375, 0.75]),
      P('e2', 'Top to the upright holes', 'e2', 2, [1.5, 2.5]), P('d2', 'Upright hole diameter', 'd2', 0.6875, [0.375, 0.75]),
      P('s', 'Hole spacing (centre to centre)', 's', 3, [2, 4]), P('r', 'Tail corner radius', 'r', 0.375, [0.25, 0.5])],
    rndOrder: ['w', 't', 'a', 'b', 'c', 'R', 'e1', 'd1', 'e2', 'd2', 's', 'r'],
    validate: function (p) {
      if (p.t <= 0 || p.t * 4 > p.a) return { k: 't', msg: 'Plate t must be more than 0 and no more than a quarter of the lip a.' };
      if (p.a <= 2 * p.t) return { k: 'a', msg: 'The lip a must be longer than two thicknesses.' };
      if (p.e1 - p.d1 / 2 <= p.t || p.e1 + p.d1 / 2 >= p.b - p.t) return { k: 'e1', msg: 'The top holes must sit inside the top leg b.' };
      if (p.e2 - p.d2 / 2 <= p.t || p.e2 + p.d2 / 2 >= p.c) return { k: 'e2', msg: 'The upright holes must sit inside the upright leg, above the roll.' };
      if (p.s + Math.max(p.d1, p.d2) >= p.w) return { k: 's', msg: 'The hole spacing s must leave plate at both edges.' };
      if (2 * p.r >= p.w || p.r <= 0) return { k: 'r', msg: 'The tail corner radius r must be more than 0 and less than half the width.' };
      if (p.R <= p.t) return { k: 'R', msg: 'The roll radius R must be more than the plate thickness.' };
      return null;
    },
    mesh: function (p) {
      var m = new Mesh(), h = p.t / 2, Z = p.w / 2, pr = jhMean(p), P2 = pr.pts, n = P2.length, isRoll = {}, ids = [];
      pr.roll.forEach(function (i) { isRoll[i] = true; });
      var seg = function (i) { var a = P2[i], b = P2[i + 1], d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(d[0], d[1]); return [-d[1] / l, d[0] / l]; };
      for (var i = 0; i < n; i++) {
        var nn;
        if (i === 0) nn = seg(0);
        else if (i === n - 1) nn = seg(n - 2);
        else { var n1 = seg(i - 1), n2 = seg(i), s = [n1[0] + n2[0], n1[1] + n2[1]], l = Math.hypot(s[0], s[1]); s = [s[0] / l, s[1] / l]; var c = s[0] * n1[0] + s[1] * n1[1]; nn = [s[0] / c, s[1] / c]; }
        var q = P2[i], up = [q[0] + nn[0] * h, q[1] + nn[1] * h], dn = [q[0] - nn[0] * h, q[1] - nn[1] * h];
        var rn = null;
        if (isRoll[i] || i === 3) { var rr = [q[0] - pr.c[0], q[1] - pr.c[1]], rl = Math.hypot(rr[0], rr[1]); rn = [rr[0] / rl, rr[1] / rl, 0]; }
        ids.push({ up0: m.add([up[0], up[1], -Z], rn), up1: m.add([up[0], up[1], Z], rn), dn0: m.add([dn[0], dn[1], -Z], rn && [-rn[0], -rn[1], 0]), dn1: m.add([dn[0], dn[1], Z], rn && [-rn[0], -rn[1], 0]) });
      }
      for (var j = 0; j < n - 1; j++) {
        var A = ids[j], Bq = ids[j + 1], nv = seg(j), roll = !!isRoll[j + 1];
        m.face([A.up0, Bq.up0, Bq.up1, A.up1], [nv[0], nv[1], 0], roll ? 'rollU' : null, 'side');
        m.face([A.dn0, Bq.dn0, Bq.dn1, A.dn1], [-nv[0], -nv[1], 0], roll ? 'rollD' : null, 'side');
        m.face([A.up0, Bq.up0, Bq.dn0, A.dn0], [0, 0, -1], null, null);
        m.face([A.up1, Bq.up1, Bq.dn1, A.dn1], [0, 0, 1], null, null);
      }
      var e0 = ids[0], e1 = ids[n - 1], t0 = [P2[0][0] - P2[1][0], P2[0][1] - P2[1][1]], t1 = [P2[n - 1][0] - P2[n - 2][0], P2[n - 1][1] - P2[n - 2][1]];
      m.face([e0.up0, e0.up1, e0.dn1, e0.dn0], [t0[0], t0[1], 0], null, null);
      m.face([e1.up0, e1.up1, e1.dn1, e1.dn0], [t1[0], t1[1], 0], null, null);
      return m;
    },
    annot: function (p) {
      var Z = p.w / 2, cy = -p.c, cx = p.b + p.R, ring = function (f) { var a = []; for (var i = 0; i < 48; i++) a.push(f(2 * PI * i / 48)); return a; };
      var top = function (z, d) { return ring(function (q) { return [p.e1 + d / 2 * Math.cos(q), 0, z + d / 2 * Math.sin(q)]; }); };
      var front = function (z, d) { return ring(function (q) { return [p.b, -p.e2 + d / 2 * Math.cos(q), z + d / 2 * Math.sin(q)]; }); };
      var hz = p.s / 2, g = 1.75 * PI;
      return {
        dims: [{ cands: [[[0, 0, -Z], [0, 0, Z]], [[p.b, 0, -Z], [p.b, 0, Z]]], pref: [0, 1], lab: LB('w', p.w) },
          { cands: [[[0, 0, Z], [p.b, 0, Z]], [[0, 0, -Z], [p.b, 0, -Z]]], pref: [0, 1], lab: LB('b', p.b) },
          { cands: [[[0, 0, Z], [0, -p.a, Z]], [[0, 0, -Z], [0, -p.a, -Z]]], pref: [-1, 0], lab: LB('a', p.a) },
          { cands: [[[p.b, 0, Z], [p.b, cy, Z]], [[p.b, 0, -Z], [p.b, cy, -Z]]], pref: [-1, 0], lab: LB('c', p.c) }],
        lines: [{ a: [cx, cy, Z], b: [cx + p.R * Math.cos(g), cy + p.R * Math.sin(g), Z], lab: LB('R', p.R), at: 0.55, noOcc: true }],
        curves: [{ pts: top(-hz, p.d1), closed: true }, { pts: top(hz, p.d1), closed: true }, { pts: front(-hz, p.d2), closed: true }, { pts: front(hz, p.d2), closed: true }],
        dots: [[cx, cy, Z]]
      };
    },
    hl: { V: ['all'], SA: ['all'] },
    calc: function (p, u) {
      /* plate sizes are sixteenths and eighths: show them to 4 places (1/8 = 0.125), not rounded to 2 */
      var v = function (n) { return String(+(+n).toFixed(4)); };
      var t = p.t, f = jhFlat(p, u), toIn = { in: 1, mm: 1 / 25.4, cm: 1 / 2.54, m: 1000 / 25.4, ft: 12 }[u] || 1;
      var k1 = f.k === 1 ? 't' : 't ÷ 2', k2 = f.k === 1 ? '2 × t' : 't', tv = v(t), t2 = f.k === 1 ? '2 × ' + tv : tv, t1 = f.k === 1 ? tv : tv + ' ÷ 2';
      var it = function (name, sym, formula, substs, val, up) {
        var o = item(name, sym, formula, substs, val, u, 1);
        o.lines.push(sym + ' ≈ ' + in16(val * toIn, up) + (up ? ' (rounded up, so the bolt clears)' : ' to the nearest 1/16"') + ', ' + fmt(Math.round(val * toIn * 25.4)) + ' mm');
        return o;
      };
      var r = p.r, area = p.w * f.tot - 2 * r * r + PI * r * r / 2, holes = PI * (p.d1 * p.d1 + p.d2 * p.d2) / 2;
      return [it('Lip, inside leg', 'L1', 'a − ' + k1, [v(p.a) + ' − ' + t1], f.L1),
        it('Top leg, inside leg', 'L2', 'b − ' + k2, [v(p.b) + ' − ' + t2], f.L2),
        it('Upright leg, top bend to the start of the roll', 'L3', 'c − ' + k1, [v(p.c) + ' − ' + t1], f.L3),
        it('Mean radius of the roll', 'MR', 'R + t ÷ 2', [v(p.R) + ' + ' + tv + ' ÷ 2'], f.MR),
        it('Roll stretchout (half a circle on the mean radius)', 'B', 'π × MR × 180 ÷ 180', ['π × ' + v(f.MR)], f.B),
        it('Cut length of the plate', 'SO', 'L1 + L2 + L3 + B', [v(f.L1) + ' + ' + v(f.L2) + ' + ' + v(f.L3) + ' + ' + v(f.B)], f.tot),
        it('Top holes: bend line 1 to the hole centres', 'H1', 'e1 − ' + k1, [v(p.e1) + ' − ' + t1], p.e1 - f.k * t),
        it('Upright holes: bend line 2 to the hole centres', 'H2', 'e2 − ' + k1, [v(p.e2) + ' − ' + t1], p.e2 - f.k * t),
        it('Edge of the plate to the first hole (both rows)', 'Eh', '(w − s) ÷ 2', ['(' + v(p.w) + ' − ' + v(p.s) + ') ÷ 2'], f.y1),
        it('Top hole size', 'D1', 'd1', [v(p.d1)], p.d1, true),
        it('Upright hole size', 'D2', 'd2', [v(p.d2)], p.d2, true),
        item('Plate area (blank less the two rounded corners)', 'SA', 'w × SO − 2 × r² + π × r² ÷ 2', [v(p.w) + ' × ' + v(f.tot) + ' − 2 × ' + v(r) + '² + π × ' + v(r) + '² ÷ 2'], area, u, 2),
        item('Four holes', 'Ah', 'π × (d1² + d2²) ÷ 2', ['π × (' + v(p.d1) + '² + ' + v(p.d2) + '²) ÷ 2'], holes, u, 2),
        item('Volume of steel', 'V', '(SA − Ah) × t', ['(' + v(area) + ' − ' + v(holes) + ') × ' + tv], (area - holes) * t, u, 3)];
    },
    notes: ['Shop rule: plate up to 3/8" thick, add the inside legs. Each leg loses 1 × t at every side that has a bend. The roll is worked on the mean radius, MR = IR + t ÷ 2.',
      'Mass: 40.8 lb per square foot of 1" plate. 1/8" plate is 40.8 × 0.125 = 5.1 lb per square foot.',
      'Round to the nearest 1/16" only at the end. The bolt holes are rounded up so the bolt clears.'],
    layout: function (p, u) { return this.calc(p, u).slice(0, 11); },
    layoutNotes: ['Lay out from the lip end. Bend the lip down 90°, the top leg down 90°, then form the roll up to IR 3 5/16".'],
    net: function (p) {
      var f = jhFlat(p, 'in'), w = p.w, r = p.r, x0 = f.x3, x1 = f.tot, nA = 24, arcA = [], arcB = [];
      var rect = function (a, b, c, d) { return [[a, b], [c, b], [c, d], [a, d]]; };
      for (var i = 0; i <= nA; i++) { var q = PI / 2 * i / nA; arcA.push([x1 - r + r * Math.sin(q), r - r * Math.cos(q)]); arcB.push([x1 - r + r * Math.cos(q), w - r + r * Math.sin(q)]); }
      var roll = [[x0, 0]].concat(arcA, arcB, [[x0, w]]);
      var cA = [x1 - r, r], cB = [x1 - r, w - r];
      var holes = [[f.h1, f.y1, p.d1], [f.h1, f.y2, p.d1], [f.h2, f.y1, p.d2], [f.h2, f.y2, p.d2]];
      return {
        panels: [{ pts: rect(0, 0, f.x1, w), role: 'lip' }, { pts: rect(f.x1, 0, f.x2, w), role: 'top-leg' }, { pts: rect(f.x2, 0, f.x3, w), role: 'upright' },
          { pts: roll, role: 'roll', parts: [rect(x0, 0, x1 - r, w), rect(x1 - r, r, x1, w - r), [cA].concat(arcA), [cB].concat(arcB)] }],
        prims: holes.map(function (h) { return { t: 'cut', pts: circ([h[0], h[1]], h[2] / 2, 64), closed: true }; }).concat(holes.map(function (h) { return dotP([h[0], h[1]]); }), [
          dim([0, w], [x1, w], LB('SO', f.tot, 1, true), { side: [0, 1], offModel: true }),
          dim([0, 0], [f.x1, 0], LB('L1', f.L1, 1, true), { side: [0, -1] }),
          dim([f.x1, 0], [f.x2, 0], LB('L2', f.L2, 1, true), { side: [0, -1] }),
          dim([f.x2, 0], [f.x3, 0], LB('L3', f.L3, 1, true), { side: [0, -1] }),
          dim([f.x3, 0], [x1, 0], LB('B', f.B, 1, true), { side: [0, -1] }),
          ann([f.x1, f.y2], [f.h1, f.y2], LB('H1', f.h1 - f.x1, 1, true), { at: 0.5, beside: true }),
          ann([f.x2, f.y2], [f.h2, f.y2], LB('H2', f.h2 - f.x2, 1, true), { at: 0.5, beside: true }),
          dim([x1, 0], [x1, w], LB('w', w), { side: [1, 0], offModel: true }),
          ann([f.h2, f.y1], [f.h2, f.y2], LB('s', p.s), { dash: true, at: 0.5 })])
      };
    }
  });
