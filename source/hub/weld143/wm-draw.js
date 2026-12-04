/* Dynamic SVG drawings for the Welder Intake 143 math units.
   A figure is <figure class="wd" data-fig="name" data-link="id,id">: its own inputs carry data-k="key";
   data-link names inputs elsewhere on the page (read by id). Every change redraws the SVG. Colours come from CSS classes. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function f(v, dp) { return String(+(+v).toFixed(dp === undefined ? 1 : dp)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function svg(w, h, body, label) { return '<svg xmlns="' + NS + '" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label) + '">' + body + '</svg>'; }
  function ln(x1, y1, x2, y2, c) { return '<line x1="' + f(x1, 2) + '" y1="' + f(y1, 2) + '" x2="' + f(x2, 2) + '" y2="' + f(y2, 2) + '" class="' + (c || 'wd-ln') + '"/>'; }
  function poly(pts, c) { return '<polygon points="' + pts.map(function (p) { return f(p[0], 2) + ',' + f(p[1], 2); }).join(' ') + '" class="' + c + '"/>'; }
  function rect(x, y, w, h, c) { return '<rect x="' + f(x, 2) + '" y="' + f(y, 2) + '" width="' + f(Math.max(w, 0), 2) + '" height="' + f(Math.max(h, 0), 2) + '" class="' + c + '"/>'; }
  function tx(x, y, s, c, a) { return '<text x="' + f(x, 2) + '" y="' + f(y, 2) + '" class="' + (c || 'wd-tx') + '" text-anchor="' + (a || 'middle') + '">' + esc(s) + '</text>'; }
  function circ(x, y, r, c) { return '<circle cx="' + f(x, 2) + '" cy="' + f(y, 2) + '" r="' + f(r, 2) + '" class="' + c + '"/>'; }
  /* a dimension line with end ticks and its text, pushed off the object by off along the normal */
  function dim(x1, y1, x2, y2, s, off) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, ux = -dy / L, uy = dx / L, nx = ux * off, ny = uy * off, sg = off < 0 ? -1 : 1;
    var a = [x1 + nx, y1 + ny], b = [x2 + nx, y2 + ny], tk = function (p) { return ln(p[0] - ux * 5 - dx / L * 0, p[1] - uy * 5, p[0] + ux * 5, p[1] + uy * 5, 'wd-dim'); };
    var mx = (a[0] + b[0]) / 2 + ux * sg * 8, my = (a[1] + b[1]) / 2 + uy * sg * 8, vx = ux * sg, vy = uy * sg;
    var anchor = Math.abs(vx) > 0.7 ? (vx > 0 ? 'start' : 'end') : 'middle';
    return ln(x1, y1, a[0] + ux * sg * 4, a[1] + uy * sg * 4, 'wd-ext') + ln(x2, y2, b[0] + ux * sg * 4, b[1] + uy * sg * 4, 'wd-ext') + ln(a[0], a[1], b[0], b[1], 'wd-dim') + tk(a) + tk(b) +
      (s ? tx(mx, my + (vy > 0.7 ? 12 : vy < -0.7 ? -2 : 5), s, 'wd-dt', anchor) : '');
  }
  function arc(cx, cy, r, a1, a2) { /* degrees, 0 = right, measured clockwise on screen */
    var p = function (a) { return [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)]; }, s = p(a1), e = p(a2);
    return '<path d="M' + f(s[0], 2) + ' ' + f(s[1], 2) + ' A' + r + ' ' + r + ' 0 ' + (Math.abs(a2 - a1) > 180 ? 1 : 0) + ' ' + (a2 > a1 ? 1 : 0) + ' ' + f(e[0], 2) + ' ' + f(e[1], 2) + '" class="wd-arc"/>';
  }
  var D = Math.PI / 180;

  var FIGS = {
    /* Unit 7: a two-leg bridle at an angle from vertical */
    sling: function (g) {
      var a = Math.min(Math.max(g('a'), 0), 80), W = g('w'), n = g('n') || 2, wll = g('wll');
      var t = W / n / Math.cos(a * D), p = a <= 30 ? 0.9 : a <= 45 ? 0.7 : a <= 60 ? 0.5 : 0, red = wll * p, ok = p && t <= red;
      var hx = 260, hy = 40, Ls = 170, dx = Ls * Math.sin(a * D), dy = Ls * Math.cos(a * D), by = hy + dy, bw = Math.max(2 * dx + 60, 120);
      var b = circ(hx, hy - 12, 12, 'wd-hook') + ln(hx, hy, hx, hy - 4);
      var legs = n === 1 ? [0] : n === 2 ? [-1, 1] : [-1, 0, 1];
      legs.forEach(function (s) { b += ln(hx, hy, hx + s * dx, by, ok ? 'wd-leg' : 'wd-leg wd-bad'); });
      b += rect(hx - bw / 2, by, bw, 50, 'wd-steel') + tx(hx, by + 30, f(W, 0) + ' kg', 'wd-tx wd-on');
      b += ln(hx, hy, hx, by + 2, 'wd-cl');
      if (a > 0 && n > 1) b += arc(hx, hy, 60, 90, 90 - a) + tx(hx + 64 * Math.sin(a * D / 2) + 14, hy + 64 * Math.cos(a * D / 2), f(a, 0) + '°', 'wd-tx', 'start');
      b += tx(hx + (n > 1 ? dx : 0) / 2 + (n > 1 ? 50 : 70), hy + dy / 2, 'T = ' + f(t, 1) + ' kg', 'wd-tx wd-big', 'start');
      b += tx(20, 260, 'Each leg: ' + f(W, 0) + ' ÷ ' + n + ' ÷ cos ' + f(a, 0) + '° = ' + f(t, 1) + ' kg', 'wd-tx', 'start');
      b += tx(20, 282, p ? 'Table 15-3: WLL ' + f(wll, 0) + ' × ' + (p * 100) + '% = ' + f(red, 0) + ' kg → ' + (ok ? 'rated for it' : 'NOT rated for it') : 'Over 60° from vertical: not permitted unless engineered', ok ? 'wd-tx wd-good' : 'wd-tx wd-warn', 'start');
      return svg(520, 300, b, 'Sling legs at ' + f(a, 0) + ' degrees from vertical, tension ' + f(t, 1) + ' kg per leg');
    },
    /* Unit 7: column lying flat with a base plate, CG marked */
    cg: function (g) {
      var L = g('L'), kgm = g('kgm'), pt = g('pt') / 1000, pw = g('pw') / 1000, pl = g('pl') / 1000;
      var beam = L * kgm, plate = pw * pl * pt * 7850, x = (plate * pt / 2 + beam * (pt + L / 2)) / (plate + beam), tot = pt + L;
      var s = 440 / tot, x0 = 40, y0 = 90, bh = 40, ph = Math.min(pw * s * 0.6 + 60, 110);
      var b = rect(x0, y0 + bh / 2 - ph / 2, Math.max(pt * s, 3), ph, 'wd-plate') + rect(x0 + pt * s, y0, L * s, bh, 'wd-steel');
      b += ln(x0 + x * s, y0 - 40, x0 + x * s, y0 + bh + 40, 'wd-cl') + circ(x0 + x * s, y0 + bh / 2, 7, 'wd-cg') + tx(x0 + x * s, y0 - 46, 'CG', 'wd-tx wd-big');
      b += ln(x0 + (pt + L / 2) * s, y0 + bh + 6, x0 + (pt + L / 2) * s, y0 + bh + 18, 'wd-ext') + tx(x0 + (pt + L / 2) * s, y0 + bh + 30, 'middle of beam', 'wd-tx wd-sm');
      b += dim(x0, y0 + bh + 40, x0 + x * s, y0 + bh + 40, f(x, 3) + ' m', 18);
      b += tx(20, 260, 'Beam ' + f(beam, 1) + ' kg · plate ' + f(plate, 2) + ' kg · CG ' + f(x, 3) + ' m from the plate end', 'wd-tx', 'start');
      return svg(520, 280, b, 'Centre of gravity ' + f(x, 3) + ' metres from the base plate end');
    },
    /* Unit 8: a groove joint in section */
    groove: function (g) {
      var t = g('t'), land = Math.min(Math.max(g('land'), 0), t), gap = Math.max(g('gap'), 0), ang = Math.min(Math.max(g('ang'), 0), 60), two = g('type') !== 'bevel';
      var wmm = (t - land) * Math.tan(ang * D), span = (two ? 2 : 1) * wmm + gap, s = Math.min(130 / t, 300 / Math.max(span, 0.1)), cx = 260, y0 = 70, H = t * s, w = wmm * s, G = gap * s / 2, pw = 150, Ls = land * s;
      var L = [[cx - G - pw, y0], [cx - G - (two ? w : 0), y0], [cx - G, y0 + H - Ls], [cx - G, y0 + H], [cx - G - pw, y0 + H]];
      var R = [[cx + G, y0 + H], [cx + G, y0 + H - Ls], [cx + G + w, y0], [cx + G + pw, y0], [cx + G + pw, y0 + H]];
      var b = poly(L, 'wd-steel') + poly(R, 'wd-steel');
      b += dim(cx - G - pw, y0, cx - G - pw, y0 + H, 't ' + f(t, 1), 18);
      if (land > 0) b += dim(cx + G + pw, y0 + H, cx + G + pw, y0 + H - Ls, 'land ' + f(land, 1), 18);
      if (gap > 0) b += dim(cx - G, y0 + H, cx + G, y0 + H, 'gap ' + f(gap, 1), 22);
      b += dim(cx - G - (two ? w : 0), y0, cx + G + w, y0, f(span, 2) + ' across the top', -22);
      b += ln(cx + G, y0 + H - Ls, cx + G, y0 - 4, 'wd-ext') + arc(cx + G, y0 + H - Ls, Math.min(70, (H - Ls) * 0.9), -90, -90 + ang) + tx(cx + G + Math.max(w * 0.5, 10) + 8, y0 + (H - Ls) * 0.35, f(ang, 1) + '°', 'wd-tx wd-big', 'start');
      b += tx(20, 262, (two ? 'Single V: groove angle 2 × ' + f(ang, 1) + '° = ' + f(2 * ang, 1) + '°' : 'Single bevel: groove angle = ' + f(ang, 1) + '°') + ' · bevel face ' + f(wmm, 2) + ' wide', 'wd-tx', 'start');
      return svg(520, 280, b, (two ? 'V groove' : 'Bevel groove') + ', groove angle ' + f(two ? 2 * ang : ang, 1) + ' degrees');
    },
    /* Unit 9: fillet weld in a T joint */
    fillet: function (g) {
      var a = g('a'), c = g('b'), th = a * c / Math.hypot(a, c), s = 150 / Math.max(a, c, 1), x0 = 200, y0 = 200;
      var b = rect(40, y0, 440, 30, 'wd-steel') + rect(x0 - 24, 30, 24, y0 - 30, 'wd-steel');
      b += poly([[x0, y0], [x0, y0 - a * s], [x0 + c * s, y0]], 'wd-weld');
      var fx = (x0 + c * s * a * a / (a * a + c * c)), fy = y0 - a * s * c * c / (a * a + c * c);
      b += ln(x0, y0, fx, fy, 'wd-throat') + tx(fx + 18, fy - 8, 'throat ' + f(th, 2), 'wd-tx wd-big', 'start');
      b += dim(x0, y0 - a * s, x0, y0, 'leg ' + f(a, 1), 40) + dim(x0, y0, x0 + c * s, y0, 'leg ' + f(c, 1), 48);
      b += tx(20, 300, a === c ? 'Equal legs: throat = 0.707 × ' + f(a, 1) + ' = ' + f(th, 2) : 'Throat = ' + f(a, 1) + ' × ' + f(c, 1) + ' ÷ √(' + f(a, 1) + '² + ' + f(c, 1) + '²) = ' + f(th, 2), 'wd-tx', 'start');
      return svg(520, 312, b, 'Fillet weld with legs ' + f(a, 1) + ' and ' + f(c, 1) + ', throat ' + f(th, 2));
    },
    /* Unit 9: right triangle */
    tri: function (g) {
      var a = g('a'), c = g('b'), h = Math.hypot(a, c), ang = Math.atan2(a, c) / D, s = Math.min(380 / c, 190 / a), x0 = 70, y0 = 230;
      var b = poly([[x0, y0], [x0 + c * s, y0], [x0 + c * s, y0 - a * s]], 'wd-plate') + rect(x0 + c * s - 14, y0 - 14, 14, 14, 'wd-sq');
      b += dim(x0, y0, x0 + c * s, y0, f(c, 3), 22) + dim(x0 + c * s, y0, x0 + c * s, y0 - a * s, f(a, 3), 22) + dim(x0, y0, x0 + c * s, y0 - a * s, 'c = ' + f(h, 3), -20);
      b += arc(x0, y0, 46, 0, -ang) + tx(x0 + 58, y0 - 10, f(ang, 2) + '°', 'wd-tx', 'start');
      b += tx(20, 300, 'c = √(' + f(a, 3) + '² + ' + f(c, 3) + '²) = ' + f(h, 3) + ' · angle = tan⁻¹(' + f(a, 3) + ' ÷ ' + f(c, 3) + ') = ' + f(ang, 2) + '°', 'wd-tx', 'start');
      return svg(520, 312, b, 'Right triangle, hypotenuse ' + f(h, 3));
    },
    /* Unit 10: pan blank with notches and bend lines */
    pan: function (g) {
      var L = g('L'), W = g('W'), d = g('d'), BL = L + 2 * d, BW = W + 2 * d, s = Math.min(400 / BL, 190 / BW), x0 = 60, y0 = 40, P = function (x, y) { return [x0 + x * s, y0 + y * s]; };
      var pts = [[d, 0], [d + L, 0], [d + L, d], [BL, d], [BL, d + W], [d + L, d + W], [d + L, BW], [d, BW], [d, d + W], [0, d + W], [0, d], [d, d]].map(function (p) { return P(p[0], p[1]); });
      var b = poly(pts, 'wd-sheet');
      [[d, d, d + L, d], [d, d + W, d + L, d + W], [d, d, d, d + W], [d + L, d, d + L, d + W]].forEach(function (q) { var a = P(q[0], q[1]), e = P(q[2], q[3]); b += ln(a[0], a[1], e[0], e[1], 'wd-bend'); });
      var A = P(0, BW), B = P(BL, BW), C = P(BL, 0);
      b += dim(A[0], A[1], B[0], B[1], f(BL, 1), 22) + dim(B[0], B[1], C[0], C[1], f(BW, 1), 22);
      var n1 = P(0, 0); b += tx(n1[0] + d * s / 2, n1[1] + d * s / 2 + 4, d + '×' + d, 'wd-tx wd-sm');
      b += tx(x0 + BL * s / 2, y0 + BW * s / 2 + 5, 'base ' + f(L, 1) + ' × ' + f(W, 1), 'wd-tx');
      b += tx(20, 300, 'Blank ' + f(BL, 1) + ' × ' + f(BW, 1) + ' · diagonal ' + f(Math.hypot(BL, BW), 1) + ' · dashed = bend lines, sides fold up', 'wd-tx', 'start');
      return svg(520, 312, b, 'Pan blank ' + f(BL, 1) + ' by ' + f(BW, 1));
    },
    /* Unit 10: the tolerance band on a number line, linked to the tolerance inputs */
    tol: function (g) {
      var S = g('tlS'), p = g('tlP'), m = g('tlM'), x = g('tlX'), lo = S - m, hi = S + p, span = Math.max(p + m, 0.001), a = lo - span * 0.6, z = hi + span * 0.6;
      var X = function (v) { return 40 + (Math.min(Math.max(v, a), z) - a) / (z - a) * 440; }, ok = x >= lo - 1e-9 && x <= hi + 1e-9;
      var b = ln(30, 80, 490, 80, 'wd-dim') + rect(X(lo), 66, X(hi) - X(lo), 28, 'wd-band');
      [[lo, f(lo, 3)], [S, f(S, 3)], [hi, f(hi, 3)]].forEach(function (q) { b += ln(X(q[0]), 60, X(q[0]), 100, 'wd-ext') + tx(X(q[0]), 118, q[1], 'wd-tx wd-sm'); });
      b += poly([[X(x), 58], [X(x) - 8, 42], [X(x) + 8, 42]], ok ? 'wd-okm' : 'wd-badm') + tx(X(x), 34, 'measured ' + f(x, 3) + (ok ? ' ✓' : ' ✗'), ok ? 'wd-tx wd-good' : 'wd-tx wd-warn');
      return svg(520, 140, b, 'Tolerance band ' + f(lo, 3) + ' to ' + f(hi, 3) + ', measured ' + f(x, 3));
    },
    /* Unit 6: cross sections */
    shape: function (g) {
      var k = g('shape'), n = g('len'), b = '', cx = 150, cy = 140, kg = 0, lab = '';
      var S = { W: [207, 133, 26.6, 'W200x27'], HSS: [102, 102, 18.2, 'HSS 102x102x6.4'], C: [200, 60, 17.1, 'C200x17 (schematic)'], L: [102, 102, 14.6, 'L102x102x9.5'] }[k];
      if (k === 'PIPE') { var od = 168.3, t = 7.11, sc = 1.2; b = circ(cx, cy, od / 2 * sc, 'wd-steel') + circ(cx, cy, (od / 2 - t) * sc, 'wd-hole') + dim(cx - od / 2 * sc, cy + od / 2 * sc + 4, cx + od / 2 * sc, cy + od / 2 * sc + 4, 'OD 168.3', 16); kg = 0.02466 * t * (od - t); lab = 'NPS 6 Sch 40, wall 7.11'; }
      else if (k === 'PL') { b = rect(40, cy - 10, 220, 20, 'wd-steel') + dim(40, cy - 10, 260, cy - 10, '300 wide', -20) + dim(260, cy - 10, 260, cy + 10, '20', -22); kg = 0.3 * 0.02 * 7850; lab = 'PL 20 × 300'; }
      else {
        var d = S[0], w = S[1], sc2 = 0.95, x = cx - w * sc2 / 2, y = cy - d * sc2 / 2, tf = 8.4 * sc2, tw = 5.8 * sc2;
        if (k === 'W') b = rect(x, y, w * sc2, tf, 'wd-steel') + rect(x, y + d * sc2 - tf, w * sc2, tf, 'wd-steel') + rect(cx - tw / 2, y + tf, tw, d * sc2 - 2 * tf, 'wd-steel');
        if (k === 'HSS') b = rect(x, y, w * sc2, d * sc2, 'wd-steel') + rect(x + 6.4 * sc2, y + 6.4 * sc2, (w - 12.8) * sc2, (d - 12.8) * sc2, 'wd-hole');
        if (k === 'C') b = rect(x, y, w * sc2, tf, 'wd-steel') + rect(x, y + d * sc2 - tf, w * sc2, tf, 'wd-steel') + rect(x, y, tw * 1.3, d * sc2, 'wd-steel');
        if (k === 'L') b = rect(x, y, 9.5 * sc2, d * sc2, 'wd-steel') + rect(x, y + d * sc2 - 9.5 * sc2, w * sc2, 9.5 * sc2, 'wd-steel');
        b += dim(x + w * sc2, y, x + w * sc2, y + d * sc2, String(d), -20) + dim(x, y + d * sc2, x + w * sc2, y + d * sc2, String(w), 20);
        kg = S[2]; lab = S[3];
      }
      b += tx(300, 90, lab, 'wd-tx wd-big', 'start') + tx(300, 120, f(kg, 2) + ' kg/m', 'wd-tx wd-big', 'start') + tx(300, 150, '× ' + f(n, 2) + ' m = ' + f(kg * n, 2) + ' kg', 'wd-tx wd-big', 'start') + tx(300, 180, '= ' + f(kg * n * 2.2046, 1) + ' lb', 'wd-tx', 'start');
      return svg(520, 300, b, lab + ', ' + f(kg * n, 2) + ' kilograms');
    },
    /* Unit 12: column elevation, linked to the costing inputs */
    column: function (g) {
      var n = g('cCn'), L = g('cCl'), bp = String(g('cBp', true)).split(/[x×*\s]+/).filter(Boolean).map(Number);
      if (bp.length !== 3) bp = [20, 300, 300];
      var s = 200 / (L * 1000 + bp[0]), y1 = 240, b = '';
      var cols = Math.min(Math.max(Math.round(n) || 1, 1), 6);
      for (var i = 0; i < cols; i++) {
        var cx = 90 + i * (cols > 1 ? 340 / (cols - 1) : 0) + (cols === 1 ? 170 : 0), pw = Math.max(bp[1] * s * 2.2, 20), ph = Math.max(bp[0] * s, 4), cw = Math.max(133 * s * 2.2, 10);
        b += rect(cx - pw / 2, y1 - ph, pw, ph, 'wd-plate') + rect(cx - cw / 2, y1 - ph - L * 1000 * s, cw, L * 1000 * s, 'wd-steel');
        if (i === 0) b += dim(cx - pw / 2 - 6, y1 - ph - L * 1000 * s, cx - pw / 2 - 6, y1 - ph, f(L * 1000, 0), 20) + tx(cx, y1 + 18, 'PL ' + bp.join(' × '), 'wd-tx wd-sm');
      }
      b += tx(20, 22, cols + ' × W column ' + f(L, 2) + ' m on a base plate ' + bp.join(' × ') + ' mm', 'wd-tx', 'start');
      return svg(520, 270, b, cols + ' columns ' + f(L, 2) + ' metres long');
    },
    /* Unit 4: scale */
    scale: function (g) {
      var d = g('d'), k = g('k'), real = d * k, w = Math.min(Math.max(d * 4, 30), 440);
      var b = rect(40, 50, w, 26, 'wd-plate') + dim(40, 76, 40 + w, 76, 'drawing ' + f(d, 2) + ' mm', 22);
      b += rect(40, 150, 440, 26, 'wd-steel') + dim(40, 176, 480, 176, 'real ' + f(real, 1) + ' mm', 22);
      b += tx(20, 30, 'Scale 1 : ' + f(k, 0) + ' → real = drawing × ' + f(k, 0), 'wd-tx', 'start');
      return svg(520, 230, b, 'At 1 to ' + f(k, 0) + ', ' + f(d, 2) + ' millimetres on the drawing is ' + f(real, 1) + ' millimetres');
    },
    /* Unit 2: readings with their average, linked to the averaging input */
    avg: function (g) {
      var a = String(g('avIn', true)).split(/[,\s]+/).filter(Boolean).map(Number).filter(isFinite);
      if (!a.length) return svg(520, 60, tx(260, 30, 'Type some readings', 'wd-tx'), 'No readings');
      var mx = Math.max.apply(null, a), mn = Math.min.apply(null, a), av = a.reduce(function (x, y) { return x + y; }, 0) / a.length;
      var lo = mn - (mx - mn || 1) * 0.5, hi = mx + (mx - mn || 1) * 0.3, Y = function (v) { return 220 - (v - lo) / (hi - lo) * 180; }, bw = Math.min(60, 420 / a.length - 8), b = '';
      a.forEach(function (v, i) { var x = 60 + i * (420 / a.length); b += rect(x, Y(v), bw, 220 - Y(v), 'wd-bar') + tx(x + bw / 2, Y(v) - 6, f(v, 2), 'wd-tx wd-sm'); });
      b += ln(50, Y(av), 490, Y(av), 'wd-avg') + tx(490, Y(av) - 6, 'average ' + f(av, 3), 'wd-tx wd-big', 'end') + ln(50, 220, 490, 220, 'wd-dim');
      return svg(520, 240, b, a.length + ' readings, average ' + f(av, 3));
    },
    /* Unit 3: an inch rule over a millimetre rule, with the size marked on both */
    tape: function (g) {
      var v = Math.max(0, Math.min(g('in'), 6)), x0 = 30, sc = 460 / 6, b = rect(x0, 40, 460, 60, 'wd-sheet') + rect(x0, 140, 460, 60, 'wd-sheet');
      for (var i = 0; i <= 96; i++) { var x = x0 + i / 16 * sc, h = i % 16 ? (i % 8 ? (i % 4 ? (i % 2 ? 8 : 12) : 18) : 24) : 32; b += ln(x, 40, x, 40 + h, 'wd-ext'); if (!(i % 16)) b += tx(x + (i ? 0 : 6), 88, String(i / 16), 'wd-tx wd-sm'); }
      for (var m = 0; m <= 152; m++) { var xm = x0 + m / 25.4 * sc, hm = m % 10 ? (m % 5 ? 8 : 14) : 22; b += ln(xm, 200, xm, 200 - hm, 'wd-ext'); if (!(m % 20)) b += tx(xm + (m ? 0 : 8), 160, String(m), 'wd-tx wd-sm'); }
      var n16 = Math.round(v * 16), X = x0 + v * sc, w = Math.floor(n16 / 16), r = n16 % 16, gc = function (a, c) { return c ? gc(c, a % c) : a; }, k = r ? gc(r, 16) : 1;
      b += ln(X, 30, X, 212, 'wd-cl') + tx(Math.min(X + 6, 400), 26, f(v, 4) + '″ ≈ ' + (w || !r ? w : '') + (r ? (w ? ' ' : '') + r / k + '/' + 16 / k : '') + '″ = ' + f(v * 25.4, 2) + ' mm', 'wd-tx wd-big', 'start');
      b += tx(x0, 128, 'inches, marked to 1/16', 'wd-tx wd-sm', 'start') + tx(x0, 228, 'millimetres', 'wd-tx wd-sm', 'start');
      return svg(520, 240, b, f(v, 4) + ' inches is ' + f(v * 25.4, 2) + ' millimetres');
    },
    /* Unit 11: a timed run on a plate, coloured by heat input */
    heat: function (g) {
      var V = g('hiV'), A = g('hiA'), L = g('hiL'), T = g('hiT'), S = L / T * 60, H = 60 * V * A / (1000 * S), u = g('hiU', true);
      var lvl = Math.max(0, Math.min(1, H / 3)), bw = 10 + lvl * 30, b = rect(30, 60, 460, 110, 'wd-plate');
      b += '<rect x="40" y="' + f(115 - bw / 2) + '" width="420" height="' + f(bw) + '" rx="' + f(bw / 2) + '" class="wd-bead" style="opacity:' + f(0.35 + lvl * 0.65, 2) + '"/>';
      b += dim(40, 115 + bw / 2, 460, 115 + bw / 2, f(L, 1) + ' ' + u + ' in ' + f(T, 0) + ' s', 170 - (115 + bw / 2) + 18);
      b += tx(20, 30, 'Travel ' + f(S, 1) + ' ' + u + '/min · ' + f(V, 1) + ' V × ' + f(A, 0) + ' A → ' + f(H, 3) + ' kJ/' + u, 'wd-tx wd-big', 'start');
      b += tx(20, 240, 'Wider, darker bead = more heat per ' + u + ' (drawn to show the trend, not to scale)', 'wd-tx wd-sm', 'start');
      return svg(520, 250, b, 'Heat input ' + f(H, 3) + ' kilojoules per ' + u);
    }
  };

  function hook(fig) {
    var name = fig.getAttribute('data-fig'), out = fig.querySelector('.wd-svg'), link = (fig.getAttribute('data-link') || '').split(',').filter(Boolean);
    function get(k, raw) {
      var el = fig.querySelector('[data-k="' + k + '"]') || document.getElementById(k);
      if (!el) return raw ? '' : 0;
      return raw || el.tagName === 'SELECT' && isNaN(+el.value) || el.type === 'text' ? el.value : +el.value;
    }
    function draw() { try { out.innerHTML = FIGS[name](get); } catch (e) { out.textContent = 'Check the numbers.'; } }
    fig.querySelectorAll('[data-k]').forEach(function (el) { el.addEventListener('input', draw); });
    link.forEach(function (id) { var el = document.getElementById(id); if (el) el.addEventListener('input', draw); });
    draw();
  }
  if (typeof document !== 'undefined') document.querySelectorAll('figure.wd[data-fig]').forEach(hook);
  if (typeof module !== 'undefined') module.exports = FIGS;
})();
