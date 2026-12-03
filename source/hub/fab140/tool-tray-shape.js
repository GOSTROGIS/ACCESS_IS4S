  /* ---- tool tray: Steel Trades practical TT-01, 16 ga mild steel (t = 1.5 mm for every calculation) ----
     One blank, bent up: a base, two side walls with a closed safety hem folded to the inside at the top, and two
     gable ends, each with a hole for the 1" tube handle. x runs along the length, z across, y up.
     The walls run the full length and the gables sit between them, as the end view shows. Each plate is its own
     slab t thick, so the hidden-line test works on every face.
     Flat pattern by the shop rule: 16 ga is under 3/8", so add the inside legs. Each leg loses 1 × t at every
     side that has a bend (the hem too).
     Sizes A to N are the letters on the flat pattern sheet. The hem width n is not on the drawing: 12 mm is an
     estimate read from the flat pattern, to be confirmed. */
  /* The shop rule (Intake 140, lesson 7): plate up to 3/8" thick, add the inside legs. 7/16" or more, add the mean legs.
     k = 1 for inside legs (take 1 × t off each side that has a bend), k = 1/2 for mean legs. toIn: inches per unit. */
  function formK(t, u) { var toIn = { in: 1, mm: 1 / 25.4, cm: 1 / 2.54, m: 1000 / 25.4, ft: 12 }[u || 'mm'] || 1 / 25.4; return t * toIn <= 0.375 + 1e-9 ? 1 : 0.5; }
  function trayFlat(p, u) {
    var t = p.t, k = formK(t, u), C = p.w - 2 * k * t, D = p.l - 2 * k * t, Wm = p.h - 2 * k * t, N = p.n - k * t, I = Wm + N, J = p.h - k * t, G = p.p - k * t, H = p.c - k * t;
    return { k: k, C: C, D: D, Wm: Wm, N: N, I: I, J: J, G: G, H: H, K: p.p - p.c, L: p.d, M: p.m, A: D + 2 * G, B: C + 2 * I, E: D + 2 * H, F: D + 2 * J };
  }
  /* half-width of a gable at height y (outside sizes) */
  function trayHalf(p, y) {
    var a = p.w / 2 - p.t;
    return y <= p.h ? a : a + (p.m / 2 - a) * (y - p.h) / (p.p - p.h);
  }
  /* inches to the nearest 1/16, as a tape reads */
  function trayIn(mm, up) {
    var s = (up ? Math.ceil : Math.round)(mm / 25.4 * 16 - (up ? 1e-9 : 0)), w = Math.floor(s / 16), f = s - 16 * w, d = 16;
    while (f && f % 2 === 0) { f /= 2; d /= 2; }
    return (w ? w + (f ? ' ' : '') : '') + (f ? f + '/' + d : w ? '' : '0') + '"';
  }
  U({
    id: 'tool-tray', name: 'Tool tray (formed sheet, flat pattern A to N)', kind: 'solid',
    params: [P('l', 'Length (outside)', 'l', 354, [250, 500]), P('w', 'Width (outside)', 'w', 248, [150, 350]),
      P('h', 'Side wall height (outside)', 'h', 50, [35, 80]), P('p', 'Overall height to the tab', 'p', 157, [110, 220]),
      P('c', 'Height to the hole centre', 'c', 132, [90, 190]), P('m', 'Tab width', 'm', 25, [20, 40]),
      P('d', 'Hole diameter', 'd', 26, [20, 30]), P('n', 'Hem width (folded leg)', 'n', 12, [6, 16]), P('t', 'Sheet thickness', 't', 1.5, [1, 3])],
    rndOrder: ['l', 'w', 'h', 'p', 'c', 'm', 'd', 'n', 't'],
    validate: function (p) {
      if (p.t <= 0 || p.t * 8 > p.h) return { k: 't', msg: 'Sheet thickness t must be more than 0 and no more than 1/8 of the wall height h.' };
      if (p.n >= p.h - 2 * p.t) return { k: 'n', msg: 'The hem n must be shorter than the side wall h less two thicknesses.' };
      if (p.n <= p.t) return { k: 'n', msg: 'The hem n must be longer than the sheet thickness t.' };
      if (p.h >= p.p) return { k: 'p', msg: 'The overall height p must be more than the side wall height h.' };
      if (p.m >= p.w - 2 * p.t) return { k: 'm', msg: 'The tab m must be narrower than the tray.' };
      if (p.c <= p.h) return { k: 'c', msg: 'The hole centre c must be above the side walls (more than h).' };
      if (p.p - p.c <= p.d / 2 + p.t) return { k: 'c', msg: 'The hole is too close to the top of the tab: p − c must be more than half the hole d.' };
      if (trayHalf(p, p.c) <= p.d / 2 + p.t) return { k: 'd', msg: 'The hole d does not fit in the gable at that height.' };
      return null;
    },
    mesh: function (p) {
      var m = new Mesh(), t = p.t, X = p.l / 2, Z = p.w / 2, h = p.h;
      function slab(pts, dir, L) {
        var n = pts.length, b = [], tp = [], cen = [0, 0, 0];
        pts.forEach(function (q) { b.push(m.add(q)); tp.push(m.add(add(q, mul(dir, L)))); cen = add(cen, mul(q, 1 / n)); });
        cen = add(cen, mul(dir, L / 2));
        m.face(b.slice(), mul(dir, -1), null, null);
        m.face(tp.slice(), dir, null, null);
        for (var i = 0; i < n; i++) {
          var j = (i + 1) % n, q = [b[i], b[j], tp[j], tp[i]], fc = [0, 0, 0];
          q.forEach(function (id) { fc = add(fc, mul(m.v[id], 0.25)); });
          m.face(q, sub(fc, cen), null, 'side');
        }
      }
      /* base */
      slab([[-X, 0, -Z], [X, 0, -Z], [X, 0, Z], [-X, 0, Z]], [0, 1, 0], t);
      [-1, 1].forEach(function (s) {
        /* side wall, full length, outside face at z = s × Z */
        slab([[-X, t, s * Z], [X, t, s * Z], [X, h, s * Z], [-X, h, s * Z]], [0, 0, -s], t);
        /* closed hem folded down the inside of the wall, between the gables */
        slab([[-X + t, h - p.n, s * (Z - t)], [X - t, h - p.n, s * (Z - t)], [X - t, h, s * (Z - t)], [-X + t, h, s * (Z - t)]], [0, 0, -s], t);
        /* gable end between the walls, outside face at x = s × X */
        var a = Z - t, b = p.m / 2;
        slab([[-a, t], [a, t], [a, h], [b, p.p], [-b, p.p], [-a, h]].map(function (q) { return [s * X, q[1], q[0]]; }), [-s, 0, 0], t);
      });
      return m;
    },
    annot: function (p) {
      var X = p.l / 2, Z = p.w / 2, ends = [X, -X], r = p.d / 2, b = p.m / 2;
      var rim = function (x) { var a = []; for (var i = 0; i < 64; i++) { var q = 2 * PI * i / 64; a.push([x, p.c + r * Math.sin(q), r * Math.cos(q)]); } return a; };
      return {
        dims: [{ cands: [[[-X, 0, Z], [X, 0, Z]], [[-X, 0, -Z], [X, 0, -Z]]], pref: [0, 1], lab: LB('l', p.l) },
          { cands: ends.map(function (x) { return [[x, 0, -Z], [x, 0, Z]]; }), pref: [0, 1], lab: LB('w', p.w) },
          { cands: [].concat.apply([], ends.map(function (x) { return [[[x, 0, Z], [x, p.h, Z]], [[x, 0, -Z], [x, p.h, -Z]]]; })), pref: [1, 0], lab: LB('h', p.h) },
          { cands: [].concat.apply([], ends.map(function (x) { return [[[x, 0, b], [x, p.p, b]], [[x, 0, -b], [x, p.p, -b]]]; })), pref: [-1, 0], lab: LB('p', p.p) },
          { cands: ends.map(function (x) { return [[x, p.p, -b], [x, p.p, b]]; }), pref: [0, -1], lab: LB('m', p.m) }],
        lines: [{ a: [X, 0, 0], b: [X, p.c, 0], lab: LB('c', p.c), at: 0.45, noOcc: true },
          { a: [X, p.c, -r], b: [X, p.c, r], lab: LB('d', p.d), at: 0.5, noOcc: true }],
        curves: [{ pts: rim(X), closed: true }, { pts: rim(-X), closed: true }],
        dots: [[X, p.c, 0], [-X, p.c, 0]]
      };
    },
    hl: { V: ['all'], SA: ['all'] },
    calc: function (p, u) {
      var t = p.t, f = trayFlat(p, u), k2 = f.k === 1 ? '2 × t' : 't', k1 = f.k === 1 ? 't' : 't ÷ 2', toMM = { mm: 1, cm: 10, m: 1000, in: 25.4, ft: 304.8 }[u] || 1;
      var it = function (name, sym, formula, substs, val, key, up) {
        var o = item(name, sym, formula, substs, val, u, 1, key);
        o.lines.push(sym + ' ≈ ' + fmt(Math.round(val * toMM)) + ' mm, or ' + trayIn(val * toMM, up) + (up ? ' (rounded up to the next 1/16", so the tube clears)' : ' to the nearest 1/16"'));
        return o;
      };
      var gArea = f.C * f.J + (f.C + f.M) / 2 * (f.G - f.J), SA = f.C * f.D + 2 * f.D * f.I + 2 * gArea, holes = 2 * PI * p.d * p.d / 4;
      return [it('A: overall length of the blank, tab to tab', 'A', 'D + 2 × G', [v(f.D) + ' + 2 × ' + v(f.G)], f.A),
        it('B: overall width of the blank, hem edge to hem edge', 'B', 'C + 2 × I', [v(f.C) + ' + 2 × ' + v(f.I)], f.B),
        it('C: width of the base between the side bend lines', 'C', 'w − ' + k2, [v(p.w) + ' − ' + (f.k === 1 ? '2 × ' : '') + v(f.k === 1 ? t : t)], f.C),
        it('D: length of the base between the end bend lines', 'D', 'l − ' + k2, [v(p.l) + ' − ' + (f.k === 1 ? '2 × ' : '') + v(t)], f.D),
        it('E: hole centre to hole centre', 'E', 'D + 2 × H', [v(f.D) + ' + 2 × ' + v(f.H)], f.E),
        it('F: start of slope to start of slope', 'F', 'D + 2 × J', [v(f.D) + ' + 2 × ' + v(f.J)], f.F),
        it('G: end bend line to the tab', 'G', 'p − ' + k1, [v(p.p) + ' − ' + v(t) + (f.k === 1 ? '' : ' ÷ 2')], f.G),
        it('H: end bend line to the hole centre', 'H', 'c − ' + k1, [v(p.c) + ' − ' + v(t) + (f.k === 1 ? '' : ' ÷ 2')], f.H),
        it('I: side flange, base bend line to the hem edge', 'I', '(h − ' + k2 + ') + N', ['(' + v(p.h) + ' − ' + (f.k === 1 ? '2 × ' : '') + v(t) + ') + ' + v(f.N)], f.I),
        it('J: end bend line to the start of the slope', 'J', 'h − ' + k1, [v(p.h) + ' − ' + v(t) + (f.k === 1 ? '' : ' ÷ 2')], f.J),
        it('K: hole centre to the tab', 'K', 'p − c', [v(p.p) + ' − ' + v(p.c)], f.K),
        it('L: hole diameter', 'L', 'd', [v(p.d)], f.L, 'L', true),
        it('M: tab width', 'M', 'm', [v(p.m)], f.M),
        it('N: hem bend line to the hem edge', 'N', 'n − ' + k1, [v(p.n) + ' − ' + v(t) + (f.k === 1 ? '' : ' ÷ 2')], f.N),
        item('Sheet area of the flat pattern (before the holes)', 'SA', 'C × D + 2 × D × I + 2 × (C × J + (C + M) ÷ 2 × (G − J))',
          [v(f.C) + ' × ' + v(f.D) + ' + 2 × ' + v(f.D) + ' × ' + v(f.I) + ' + 2 × (' + v(f.C) + ' × ' + v(f.J) + ' + (' + v(f.C) + ' + ' + v(f.M) + ') ÷ 2 × (' + v(f.G) + ' − ' + v(f.J) + '))'], SA, u, 2),
        item('Two holes', 'Ah', '2 × π × d² ÷ 4', ['2 × π × ' + v(p.d) + '² ÷ 4'], holes, u, 2),
        item('Volume of steel (sheet area less the holes, × t)', 'V', '(SA − Ah) × t', ['(' + v(SA) + ' − ' + v(holes) + ') × ' + v(t)], (SA - holes) * t, u, 3)];
    },
    notes: ['Shop rule: plate up to 3/8" thick, add the inside legs. Each leg loses 1 × t at every side that has a bend, the hem too. (7/16" or thicker: the mean legs, t ÷ 2 a side.) Round each answer to the nearest mm only at the end.',
      'The hem width n is not given on the drawing. 12 mm is an estimate read from the flat pattern. Change n when the real size is known, and N, I and B follow.',
      'The hole d must clear the 1" (25.4 mm) tube, so 26 mm (1 1/16") is used.'],
    layout: function (p, u) { return this.calc(p, u).slice(0, 14); },
    layoutNotes: ['Bend the hems first, then the side walls, then the gable ends. Weld the four corners.'],
    net: function (p) {
      var f = trayFlat(p, 'mm'), C = f.C, D = f.D, X = D / 2, Y = C / 2, n = 128, r = p.d / 2;
      var rect = function (x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; };
      var gable = function (s) {
        var xb = s * X, xj = s * (X + f.J), xg = s * (X + f.G), b = f.M / 2;
        var pts = [[xb, -Y], [xj, -Y], [xg, -b], [xg, b], [xj, Y], [xb, Y]];
        return { pts: s > 0 ? pts : pts.slice().reverse(), role: 'gable',
          parts: [rect(Math.min(xb, xj), -Y, Math.max(xb, xj), Y), s > 0 ? [[xj, -Y], [xg, -b], [xg, b], [xj, Y]] : [[xj, Y], [xg, b], [xg, -b], [xj, -Y]]] };
      };
      var hc = [X + f.H, 0], hcl = [-X - f.H, 0], yI = Y + f.I, yW = Y + f.Wm;
      return {
        panels: [{ pts: rect(-X, -Y, X, Y), role: 'bottom' },
          { pts: rect(-X, -yW, X, -Y), role: 'wall' }, { pts: rect(-X, -yI, X, -yW), role: 'hem' },
          { pts: rect(-X, Y, X, yW), role: 'wall' }, { pts: rect(-X, yW, X, yI), role: 'hem' },
          gable(1), gable(-1)],
        prims: [{ t: 'cut', pts: circ(hc, r, n), closed: true }, { t: 'cut', pts: circ(hcl, r, n), closed: true },
          dotP(hc), dotP(hcl),
          dim([-X - f.G, yI], [X + f.G, yI], LB('A', f.A, 1, true), { side: [0, 1], offModel: true }),
          dim([-X, -yI], [X, -yI], LB('D', D, 1, true), { side: [0, -1] }),
          ann([-X / 2, -yI], [-X / 2, yI], LB('B', f.B, 1, true), { dash: true, at: 0.3 }),
          ann([X / 2, -Y], [X / 2, Y], LB('C', C, 1, true), { dash: true, at: 0.5 }),
          ann([-X - f.H, -Y / 2], [X + f.H, -Y / 2], LB('E', f.E, 1, true), { dash: true, at: 0.62 }),
          ann([-X - f.J, Y / 2], [X + f.J, Y / 2], LB('F', f.F, 1, true), { dash: true, at: 0.62 }),
          dim([X, -Y], [X + f.G, -Y], LB('G', f.G, 1, true), { side: [0, -1] }),
          dim([-X, -Y], [-X - f.H, -Y], LB('H', f.H, 1, true), { side: [0, -1] }),
          dim([-X, Y], [-X, yI], LB('I', f.I, 1, true), { side: [-1, 0] }),
          dim([X, Y], [X + f.J, Y], LB('J', f.J, 1, true), { side: [0, 1] }),
          dim([X + f.H, f.M / 2], [X + f.G, f.M / 2], LB('K', f.K, 1, true), { side: [0, 1] }),
          ann(pol(hc, r, 225), pol(hc, r, 45), LB('L', p.d, 1, true), { at: 0.5, beside: true }),
          dim([X + f.G, -f.M / 2], [X + f.G, f.M / 2], LB('M', f.M, 1, true), { side: [1, 0], offModel: true }),
          dim([-X, -yW], [-X, -yI], LB('N', f.N, 1, true), { side: [-1, 0] })]
      };
    }
  });
