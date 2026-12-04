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
  function pth(d, c) { return '<path d="' + d + '" class="' + (c || 'wd-ln') + '"/>'; }
  /* AWS A2.4 weld symbol shapes, drawn on a reference line at height y; d = 1 hangs below (arrow side), -1 sits above (other side) */
  function wshape(t, x, y, d) {
    var Y = function (v) { return f(y + d * v, 2); }, X = function (v) { return f(x + v, 2); };
    switch (t) {
      case 'fillet': return poly([[x - 9, y], [x - 9, y + d * 18], [x + 9, y]], 'wd-ln');
      case 'square': return ln(x - 4, y, x - 4, y + d * 16) + ln(x + 4, y, x + 4, y + d * 16);
      case 'V': return ln(x, y, x - 11, y + d * 18) + ln(x, y, x + 11, y + d * 18);
      case 'bevel': return ln(x - 6, y, x - 6, y + d * 18) + ln(x - 6, y, x + 8, y + d * 18);
      case 'U': return ln(x, y, x, y + d * 6) + pth('M' + X(-11) + ' ' + Y(18) + ' C' + X(-11) + ' ' + Y(5) + ' ' + X(11) + ' ' + Y(5) + ' ' + X(11) + ' ' + Y(18));
      case 'J': return ln(x - 6, y, x - 6, y + d * 18) + pth('M' + X(-6) + ' ' + Y(6) + ' C' + X(5) + ' ' + Y(6) + ' ' + X(9) + ' ' + Y(10) + ' ' + X(9) + ' ' + Y(18));
      case 'flareV': return pth('M' + X(-12) + ' ' + Y(0) + ' Q' + X(-2) + ' ' + Y(9) + ' ' + X(-12) + ' ' + Y(18)) + pth('M' + X(12) + ' ' + Y(0) + ' Q' + X(2) + ' ' + Y(9) + ' ' + X(12) + ' ' + Y(18));
      case 'flareBevel': return ln(x - 7, y, x - 7, y + d * 18) + pth('M' + X(9) + ' ' + Y(0) + ' Q' + X(-1) + ' ' + Y(9) + ' ' + X(9) + ' ' + Y(18));
      case 'plug': return rect(x - 10, d > 0 ? y : y - 8, 20, 8, 'wd-ln');
      case 'spot': return circ(x, y + d * 9, 9, 'wd-ln');
      case 'seam': return circ(x, y + d * 9, 9, 'wd-ln') + ln(x - 14, y + d * 6, x + 14, y + d * 6) + ln(x - 14, y + d * 12, x + 14, y + d * 12);
      case 'stud': return circ(x, y + d * 9, 9, 'wd-ln') + ln(x - 6.4, y + d * 2.6, x + 6.4, y + d * 15.4) + ln(x - 6.4, y + d * 15.4, x + 6.4, y + d * 2.6);
      case 'back': return pth('M' + X(-9) + ' ' + Y(0) + ' C' + X(-9) + ' ' + Y(12) + ' ' + X(9) + ' ' + Y(12) + ' ' + X(9) + ' ' + Y(0));
      case 'melt': return pth('M' + X(-9) + ' ' + Y(0) + ' C' + X(-9) + ' ' + Y(12) + ' ' + X(9) + ' ' + Y(12) + ' ' + X(9) + ' ' + Y(0) + ' Z', 'wd-ink');
      case 'surf': return pth('M' + X(-14) + ' ' + Y(0) + ' C' + X(-14) + ' ' + Y(10) + ' ' + X(0) + ' ' + Y(10) + ' ' + X(0) + ' ' + Y(0) + ' C' + X(0) + ' ' + Y(10) + ' ' + X(14) + ' ' + Y(10) + ' ' + X(14) + ' ' + Y(0));
      case 'insert': return rect(x - 6, d > 0 ? y : y - 12, 12, 12, 'wd-ln');
      case 'backing': return rect(x - 12, d > 0 ? y : y - 8, 24, 8, 'wd-ln');
      case 'spacer': return rect(x - 12, y - 6, 24, 12, 'wd-ln');
      default: return '';
    }
  }
  var WNAME = { fillet: 'fillet', square: 'square groove', V: 'V-groove', bevel: 'bevel groove', U: 'U-groove', J: 'J-groove', flareV: 'flare-V groove', flareBevel: 'flare-bevel groove',
    plug: 'plug or slot', spot: 'spot or projection', seam: 'seam', stud: 'stud', back: 'back or backing', surf: 'surfacing' };
  var GROOVE = { square: 1, V: 1, bevel: 1, U: 1, J: 1, flareV: 1, flareBevel: 1 };
  /* one full welding symbol: reference line, arrow, tail, weld symbol(s), dimensions and supplementary symbols */
  function wsymbol(o) {
    var y = 120, x0 = 120, x1 = 380, cx = 250, b = '', t = o.type, two = o.side === 'both', sides = two ? [1, -1] : [o.side === 'other' ? -1 : 1];
    if (t === 'stud' || t === 'surf') sides = [1];
    b += ln(x0, y, x1, y) + ln(x1, y, x1 + 60, y + 60) + poly([[x1 + 60, y + 60], [x1 + 46, y + 54], [x1 + 54, y + 46]], 'wd-ink');
    if (o.tail) b += ln(x0, y, x0 - 18, y - 18) + ln(x0, y, x0 - 18, y + 18) + tx(x0 - 24, y + 5, o.tail, 'wd-tx', 'end');
    if (+o.around) b += circ(x1, y, 8, 'wd-ln');
    if (+o.field) b += ln(x1, y, x1, y - 34) + poly([[x1, y - 34], [x1 - 18, y - 28], [x1, y - 22]], 'wd-ink');
    sides.forEach(function (d, i) {
      var sx = cx + (two && +o.stag && i === 1 ? 26 : 0), lab = d > 0 ? 18 : -5, gr = GROOVE[t];
      b += wshape(t, sx, y, d);
      var left = (o.S || '') + (gr && o.E ? ' (' + o.E + ')' : '');
      if (left) b += tx(sx - 18, y + d * 13 + (d > 0 ? 4 : 2), left, 'wd-tx wd-big', 'end');
      var right = (o.L || '') + (o.P ? '-' + o.P : '');
      if (right) b += tx(sx + 18, y + d * 13 + (d > 0 ? 4 : 2), right, 'wd-tx wd-big', 'start');
      if (gr && o.R) b += tx(sx, y + d * 31 + (d > 0 ? 4 : 0), o.R, 'wd-dt');
      if (gr && o.A) b += tx(sx, y + d * (o.R ? 47 : 33) + (d > 0 ? 4 : 0), o.A + '°', 'wd-dt');
      if ((t === 'spot' || t === 'plug' || t === 'stud') && o.N) b += tx(sx, y + d * 34 + (d > 0 ? 4 : 0), '(' + o.N + ')', 'wd-dt');
      if (o.cont && o.cont !== 'none') {
        var cy = y + d * 26, cx2 = sx;
        if (o.cont === 'flat') b += ln(cx2 - 11, cy, cx2 + 11, cy);
        else b += pth('M' + f(cx2 - 11, 2) + ' ' + f(cy, 2) + ' Q' + f(cx2, 2) + ' ' + f(cy + d * (o.cont === 'convex' ? 8 : -8), 2) + ' ' + f(cx2 + 11, 2) + ' ' + f(cy, 2));
        if (o.fin) b += tx(cx2, cy + d * 14 + (d > 0 ? 4 : 0), o.fin, 'wd-dt');
      }
    });
    if (o.melt && GROOVE[t] && !two) b += wshape('melt', cx, y, o.side === 'other' ? 1 : -1);
    return b;
  }
  function wsread(o) {
    var t = o.type, side = o.side === 'both' ? 'both sides' : o.side === 'other' ? 'the other side (away from the arrow)' : 'the arrow side';
    if (t === 'stud' || t === 'surf') side = 'the arrow side';
    var s = (WNAME[t] || t) + ' weld on ' + side;
    if (o.S) s += ', size ' + o.S + (GROOVE[t] && o.E ? ' (weld ' + o.E + ')' : '');
    if (GROOVE[t] && o.R) s += ', root opening ' + o.R;
    if (GROOVE[t] && o.A) s += ', groove angle ' + o.A + '°';
    if (o.L && o.P) s += ', ' + o.L + ' long every ' + o.P + ' centre to centre' + (!isNaN(+o.L) && !isNaN(+o.P) ? ' (gap ' + f(o.P - o.L, 2) + ')' : '') + (o.side === 'both' ? (+o.stag ? ', staggered' : ', chain') : '');
    else if (o.L) s += ', ' + o.L + ' long';
    else if (o.P) s += ', pitch ' + o.P + ' centre to centre';
    else if (!{ spot: 1, plug: 1, stud: 1, surf: 1 }[t] && !+o.around) s += ', full length of the joint';
    if (o.N) s += ', ' + o.N + ' welds';
    if (+o.around) s += ', all around';
    if (+o.field) s += ', field weld';
    if (o.cont && o.cont !== 'none') s += ', ' + (o.cont === 'flat' && t !== 'fillet' ? 'flush' : o.cont) + ' finish' + (o.fin ? ' by ' + ({ C: 'chipping', G: 'grinding', H: 'hammering', M: 'machining', R: 'rolling', P: 'planishing', U: 'any method' }[o.fin] || o.fin) : '');
    if (o.melt && GROOVE[t]) s += ', melt-through on the back';
    return s.charAt(0).toUpperCase() + s.slice(1) + '.';
  }
  function wrap(s, n) { var w = s.split(' '), out = [], cur = ''; w.forEach(function (x) { if ((cur + ' ' + x).trim().length > n) { out.push(cur.trim()); cur = x; } else cur += ' ' + x; }); if (cur.trim()) out.push(cur.trim()); return out; }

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
    /* Unit 5: a rolled ring, its three diameters and the stretchout on the mean line */
    ring: function (g) {
      var id = g('id'), t = g('t'), md = id + t, od = id + 2 * t, so = Math.PI * md, R = 95 / (od / 2), cx = 130, cy = 130, b = '';
      b += circ(cx, cy, od / 2 * R, 'wd-steel') + circ(cx, cy, id / 2 * R, 'wd-hole') + '<circle cx="' + cx + '" cy="' + cy + '" r="' + f(md / 2 * R, 2) + '" class="wd-avg" fill="none"/>';
      b += ln(cx - md / 2 * R, cy, cx + md / 2 * R, cy, 'wd-dim') + tx(cx, cy - 8, 'MD ' + f(md, 1), 'wd-dt');
      var w = Math.min(250, so / Math.max(so, 1) * 250), h = Math.max(t * R, 6);
      b += rect(250, 110, w, h, 'wd-plate') + dim(250, 110, 250 + w, 110, 'stretchout ' + f(so, 1), -22) + dim(250 + w, 110, 250 + w, 110 + h, 't ' + f(t, 1), 14);
      b += tx(20, 262, 'ID ' + f(id, 1) + ' + t = MD ' + f(md, 1) + ' · π × ' + f(md, 1) + ' = ' + f(so, 1) + ' · OD ' + f(od, 1), 'wd-tx', 'start');
      return svg(520, 280, b, 'Ring stretchout ' + f(so, 1));
    },
    /* Unit 9: a 45 degree pipe offset */
    offset: function (g) {
      var o = g('o'), a = Math.min(Math.max(g('a') || 45, 5), 85), tr = o / Math.sin(a * D), run = o / Math.tan(a * D), s = 170 / Math.max(o, 1), sx = Math.min(s, 300 / Math.max(run, 1)), sc = Math.min(s, sx);
      var x0 = 60, y0 = 220, x1 = x0 + 80, x2 = x1 + run * sc, y1 = y0 - o * sc, b = '';
      b += '<polyline points="' + [x0, y0, x1, y0, x2, y1, x2 + 80, y1].map(function (v) { return f(v, 2); }).join(' ') + '" class="wd-pipe" fill="none"/>';
      b += ln(x1, y0, x2, y0, 'wd-ext') + ln(x2, y0, x2, y1, 'wd-ext');
      b += dim(x1, y0, x2, y0, 'run ' + f(run, 1), 22) + dim(x2, y0, x2, y1, 'offset ' + f(o, 1), 22) + tx((x1 + x2) / 2 - 14, (y0 + y1) / 2 - 10, 'travel ' + f(tr, 1), 'wd-dt', 'end');
      b += arc(x1, y0, 40, 0, -a) + tx(x1 + 46, y0 - 8, f(a, 1) + '°', 'wd-tx wd-sm', 'start');
      b += tx(20, 30, 'Travel = offset ÷ sin ' + f(a, 1) + '° = ' + f(o, 1) + ' × ' + f(1 / Math.sin(a * D), 3) + ' = ' + f(tr, 1), 'wd-tx wd-big', 'start');
      return svg(520, 270, b, 'Pipe offset, travel ' + f(tr, 1));
    },
    /* Unit 5 and 12: rectangles nested on a plate, both ways round */
    nest: function (g) {
      var L = g('L'), W = g('W'), a = g('a'), c = g('b');
      var n1 = Math.floor(L / a) * Math.floor(W / c), n2 = Math.floor(L / c) * Math.floor(W / a), rot = n2 > n1, pa = rot ? c : a, pb = rot ? a : c, n = Math.max(n1, n2);
      var s = Math.min(440 / L, 190 / W), b = rect(40, 40, L * s, W * s, 'wd-no'), nx = Math.floor(L / pa), ny = Math.floor(W / pb);
      for (var i = 0; i < nx; i++) for (var j = 0; j < ny; j++) b += rect(40 + i * pa * s, 40 + j * pb * s, pa * s - 1, pb * s - 1, (i + j) % 2 ? 'wd-plate' : 'wd-sheet');
      var used = n * a * c, scrap = (1 - used / (L * W)) * 100;
      b += tx(20, 262, n + ' parts ' + a + ' × ' + c + ' (' + nx + ' × ' + ny + (rot ? ', turned' : '') + ') · scrap ' + f(scrap, 1) + '% (red)', 'wd-tx wd-big', 'start');
      return svg(520, 280, b, n + ' parts from the plate');
    },
    /* Unit 1: a square, its side and its area: squares and square roots */
    square: function (g) {
      var a = g('s'), A = a * a, S = 180, x = 170, y = 40, b = rect(x, y, S, S, 'wd-plate');
      b += dim(x, y + S, x + S, y + S, 'side ' + f(a, 1), 22) + dim(x, y + S, x, y, 'side ' + f(a, 1), -22);
      b += tx(x + S / 2, y + S / 2 + 6, 'A = ' + f(A, 1), 'wd-tx wd-big');
      b += tx(20, 24, f(a, 1) + '² = ' + f(A, 1) + '  ·  √' + f(A, 1) + ' = ' + f(a, 1), 'wd-tx', 'start');
      return svg(520, 280, b, 'Square side ' + f(a, 1) + ', area ' + f(A, 1));
    },
    /* Unit 9: a full welding symbol from the inputs, read out in words */
    wsym: function (g) {
      var o = { type: g('type') || 'fillet', side: g('side') || 'arrow', S: String(g('S', 1) || ''), E: String(g('E', 1) || ''), R: String(g('R', 1) || ''), A: String(g('A', 1) || ''),
        L: String(g('L', 1) || ''), P: String(g('P', 1) || ''), N: String(g('N', 1) || ''), around: g('around'), field: g('field'), stag: g('stag'), cont: g('cont') || 'none', fin: String(g('fin', 1) || ''), tail: String(g('tail', 1) || ''), melt: +g('melt') };
      var b = '<g transform="translate(-91 -38.5) scale(1.35)">' + wsymbol(o) + '</g>', lines = wrap(wsread(o), 66);
      lines.forEach(function (l, i) { b += tx(20, 236 + i * 18, l, 'wd-tx', 'start'); });
      return svg(520, 280, b, wsread(o));
    },
    /* Unit 9: every basic and supplementary symbol, arrow side, with its name */
    wschart: function () {
      var list = [['fillet', 'Fillet'], ['square', 'Square groove'], ['V', 'V-groove'], ['bevel', 'Bevel groove'], ['U', 'U-groove'], ['J', 'J-groove'], ['flareV', 'Flare-V'], ['flareBevel', 'Flare-bevel'],
        ['plug', 'Plug or slot'], ['spot', 'Spot or projection'], ['seam', 'Seam'], ['stud', 'Stud'], ['back', 'Back or backing weld'], ['surf', 'Surfacing'], ['melt', 'Melt-through'], ['insert', 'Consumable insert'],
        ['backing', 'Backing'], ['spacer', 'Spacer'], ['around', 'Weld all around'], ['field', 'Field weld'], ['flat', 'Flat or flush contour'], ['convex', 'Convex contour'], ['concave', 'Concave contour'], ['tail', 'Tail: process, note']];
      var b = '', cw = 130, ch = 90;
      list.forEach(function (it, i) {
        var c = i % 4, r = Math.floor(i / 4), x = c * cw + 65, y = r * ch + 28, k = it[0];
        b += rect(c * cw + 4, r * ch + 4, cw - 8, ch - 8, 'wd-cell');
        if (k === 'around') { b += ln(x - 40, y, x + 20, y) + ln(x + 20, y, x + 36, y + 16) + circ(x + 20, y, 7, 'wd-ln'); }
        else if (k === 'field') { b += ln(x - 40, y, x + 20, y) + ln(x + 20, y, x + 36, y + 16) + ln(x + 20, y, x + 20, y - 22) + poly([[x + 20, y - 22], [x + 6, y - 17], [x + 20, y - 12]], 'wd-ink'); }
        else if (k === 'tail') { b += ln(x - 30, y, x + 36, y) + ln(x - 30, y, x - 42, y - 12) + ln(x - 30, y, x - 42, y + 12); }
        else if (k === 'flat' || k === 'convex' || k === 'concave') { b += ln(x - 40, y, x + 40, y) + wshape('fillet', x, y, 1) + (k === 'flat' ? ln(x - 11, y + 26, x + 11, y + 26) : pth('M' + f(x - 11) + ' ' + f(y + 26) + ' Q' + f(x) + ' ' + f(y + 26 + (k === 'convex' ? 8 : -8)) + ' ' + f(x + 11) + ' ' + f(y + 26))); }
        else if (k === 'melt' || k === 'insert' || k === 'backing') { b += ln(x - 40, y, x + 40, y) + wshape('V', x, y, 1) + wshape(k, x, y, -1); }
        else if (k === 'spacer') { b += ln(x - 40, y, x - 12, y) + ln(x + 12, y, x + 40, y) + wshape('V', x, y - 6, -1) + wshape('V', x, y + 6, 1) + wshape('spacer', x, y, 1); }
        else if (k === 'back') { b += ln(x - 40, y, x + 40, y) + wshape('V', x, y, -1) + wshape('back', x, y, 1); }
        else { b += ln(x - 40, y, x + 40, y) + wshape(k, x, y, 1); }
        b += tx(c * cw + 65, r * ch + ch - 10, it[1], 'wd-tx wd-sm');
      });
      return svg(520, 6 * ch + 8, b, 'Chart of the AWS A2.4 weld symbols and supplementary symbols, drawn on the arrow side');
    },
    /* Unit 9: intermittent weld segments along a joint, with a segment at each end */
    intermit: function (g) {
      var L = g('L'), l = g('l'), p = g('p'), both = +g('both'), stag = +g('stag');
      var segs = function (start) { var out = [], k = 0; while (start + k * p + l <= L + 1e-9 && k < 400) { out.push(start + k * p); k++; } if (!out.length || out[out.length - 1] + l < L - 1e-9) out.push(L - l); return out; };
      var a = segs(0), bb = both ? segs(stag ? p / 2 : 0) : [], s = 460 / L, x0 = 30, y = 110, h = 30, b = rect(x0, y, L * s, h, 'wd-sheet');
      a.forEach(function (v) { b += rect(x0 + v * s, y - 10, l * s, 10, 'wd-weld'); });
      bb.forEach(function (v) { b += rect(x0 + v * s, y + h, l * s, 10, 'wd-weld'); });
      b += dim(x0, y + h + 10, x0 + L * s, y + h + 10, 'joint ' + f(L, 2), 26);
      if (a.length > 1) b += dim(x0 + (a[0] + l / 2) * s, y - 10, x0 + (a[1] + l / 2) * s, y - 10, 'pitch ' + f(p, 2), -20);
      var tot = (a.length + bb.length) * l;
      b += tx(20, 236, a.length + ' segments' + (both ? ' on top, ' + bb.length + ' underneath' : '') + ' · ' + f(l, 2) + ' long · gap ' + f(p - l, 2), 'wd-tx', 'start');
      b += tx(20, 258, 'Total weld ' + f(tot, 2) + ' of ' + f(L * (both ? 2 : 1), 2) + ' (' + f(tot / (L * (both ? 2 : 1)) * 100, 0) + '% of continuous)', 'wd-tx wd-big', 'start');
      return svg(520, 280, b, a.length + ' intermittent weld segments, total weld ' + f(tot, 2));
    },
    /* Unit 1: pieces cut from a bar, with the offcut */
    cutbar: function (g) {
      var L = g('L'), p = g('p'), k = g('kerf') || 0, n = Math.floor((L + k) / (p + k)), used = n * p + Math.max(n - 1, 0) * k, off = L - used - (n ? k : 0), s = 440 / L, b = '', x = 40;
      for (var i = 0; i < n; i++) { b += rect(x, 70, p * s, 46, i % 2 ? 'wd-plate' : 'wd-sheet'); if (p * s > 26) b += tx(x + p * s / 2, 99, String(i + 1), 'wd-tx wd-sm'); x += (p + k) * s; }
      if (off > 0) b += rect(40 + (L - off) * s, 70, off * s, 46, 'wd-no');
      b += dim(40, 70, 480, 70, f(L, 0) + ' bar', -22) + dim(40, 116, 40 + p * s, 116, f(p, 0), 22);
      b += tx(20, 200, n + ' pieces of ' + f(p, 0) + ' = ' + f(n * p, 0) + ' · offcut ' + f(Math.max(off, 0), 0) + (k ? ' (kerf ' + k + ' a cut)' : ''), 'wd-tx wd-big', 'start');
      return svg(520, 220, b, n + ' pieces from the bar');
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
    /* Unit 2: a fraction as a bar of equal parts, its decimal and its percentage */
    frac: function (g) {
      var n = Math.max(0, Math.round(g('n'))), d = Math.min(Math.max(Math.round(g('d')), 1), 64), v = n / d, b = '', w = 440 / d;
      for (var i = 0; i < d; i++) b += rect(40 + i * w, 50, w, 44, i < n ? 'wd-plate' : 'wd-sheet');
      for (var k = 0; k <= 10; k++) { var x = 40 + k * 44; b += ln(x, 120, x, k % 5 ? 128 : 134, 'wd-ext') + tx(x, 150, k * 10 + '%', 'wd-tx wd-sm'); }
      b += ln(40, 120, 480, 120, 'wd-dim') + poly([[40 + Math.min(v, 1) * 440, 118], [34 + Math.min(v, 1) * 440, 104], [46 + Math.min(v, 1) * 440, 104]], 'wd-badm');
      b += tx(20, 30, n + '/' + d + ' = ' + n + ' ÷ ' + d + ' = ' + f(v, 4) + ' = ' + f(v * 100, 2) + '%', 'wd-tx wd-big', 'start');
      b += tx(20, 185, 'Each part is 1/' + d + ' = ' + f(100 / d, 3) + '% of the whole', 'wd-tx', 'start');
      return svg(520, 200, b, n + ' over ' + d + ' is ' + f(v * 100, 2) + ' percent');
    },
    /* Unit 2 and 3: a cylinder split by a gas mix, with its contents */
    mix: function (g) {
      var pa = Math.min(Math.max(g('pa'), 0), 100), vol = g('vol'), x0 = 200, y0 = 40, H = 200, Wc = 90, ha = H * pa / 100;
      var b = '<rect x="' + x0 + '" y="' + y0 + '" width="' + Wc + '" height="' + H + '" rx="30" class="wd-sheet"/>';
      b += rect(x0 + 4, y0 + H - ha, Wc - 8, ha - 4, 'wd-steel') + rect(x0 + 4, y0 + 20, Wc - 8, Math.max(H - ha - 20, 0), 'wd-plate') + rect(x0 + 30, y0 - 18, 30, 20, 'wd-steel');
      b += tx(x0 + Wc + 16, y0 + H - ha / 2, 'argon ' + f(pa, 1) + '% = ' + f(vol * pa / 100, 1) + ' L', 'wd-tx', 'start');
      b += tx(x0 + Wc + 16, y0 + 20 + (H - ha - 20) / 2, 'CO₂ ' + f(100 - pa, 1) + '% = ' + f(vol * (100 - pa) / 100, 1) + ' L', 'wd-tx', 'start');
      b += tx(20, 275, 'Cylinder ' + f(vol, 0) + ' L of gas · ratio ' + f(pa, 1) + ' : ' + f(100 - pa, 1), 'wd-tx wd-big', 'start');
      return svg(520, 290, b, 'Gas mix ' + f(pa, 1) + ' percent argon');
    },
    /* Unit 3: flowmeter and how long the cylinder lasts */
    gas: function (g) {
      var cfh = g('cfh'), ft3 = g('ft3'), lpm = cfh * 0.4719, L = ft3 * 28.317, hrs = ft3 / Math.max(cfh, 0.01), b = '';
      b += rect(60, 40, 40, 200, 'wd-sheet');
      for (var i = 0; i <= 60; i += 10) { var y = 240 - i / 60 * 200; b += ln(100, y, 112, y, 'wd-ext') + tx(118, y + 4, i + ' CFH', 'wd-tx wd-sm', 'start'); }
      b += circ(80, 240 - Math.min(cfh, 60) / 60 * 200, 14, 'wd-cg');
      b += tx(200, 70, cfh + ' CFH × 0.4719 = ' + f(lpm, 2) + ' L/min', 'wd-tx wd-big', 'start');
      b += tx(200, 110, ft3 + ' ft³ × 28.317 = ' + f(L, 0) + ' L in the cylinder', 'wd-tx', 'start');
      b += tx(200, 150, ft3 + ' ÷ ' + cfh + ' = ' + f(hrs, 2) + ' h of arc time', 'wd-tx wd-big', 'start');
      var bw = Math.min(hrs / 12, 1) * 280; b += rect(200, 180, 280, 24, 'wd-sheet') + rect(200, 180, bw, 24, 'wd-bar') + tx(200, 228, '0 h', 'wd-tx wd-sm', 'start') + tx(480, 228, '12 h', 'wd-tx wd-sm', 'end');
      return svg(520, 260, b, cfh + ' CFH, cylinder lasts ' + f(hrs, 2) + ' hours');
    },
    /* Unit 4: sharing an amount by a ratio */
    ratio: function (g) {
      var a = Math.max(g('a'), 0), c = Math.max(g('b'), 0), T = g('tot'), parts = a + c || 1, one = T / parts, b = '', pw = 440 / parts, x = 40;
      for (var i = 0; i < Math.min(parts, 60); i++) { b += rect(40 + i * pw, 60, pw, 44, i < a ? 'wd-steel' : 'wd-plate'); }
      b += dim(40, 104, 40 + a * pw, 104, f(a * one, 2), 20) + dim(40 + a * pw, 104, 480, 104, f(c * one, 2), 20);
      b += tx(20, 34, f(a, 2) + ' : ' + f(c, 2) + ' → ' + f(parts, 2) + ' parts · one part = ' + f(T, 2) + ' ÷ ' + f(parts, 2) + ' = ' + f(one, 3), 'wd-tx wd-big', 'start');
      return svg(520, 170, b, 'Ratio ' + a + ' to ' + c + ' of ' + T);
    },
    /* Unit 6: a plate in isometric with its sizes and weight */
    plate: function (g) {
      var t = g('t'), w = g('w'), l = g('l'), kg = t * w * l / 1e9 * 7850, k = 300 / Math.max(l, w, 1), c = Math.cos(30 * D), sn = 0.5;
      var P = function (x, y, z) { return [150 + (x - y) * c * k * 0.8, 200 + (x + y) * sn * k * 0.8 - z * k * 0.8 - 60]; }, T = Math.max(t, 1);
      var top = [P(0, 0, T), P(l, 0, T), P(l, w, T), P(0, w, T)], fr = [P(0, w, 0), P(l, w, 0), P(l, w, T), P(0, w, T)], sd = [P(l, 0, 0), P(l, w, 0), P(l, w, T), P(l, 0, T)];
      var b = poly(top, 'wd-sheet') + poly(fr, 'wd-plate') + poly(sd, 'wd-steel');
      b += tx((fr[0][0] + fr[1][0]) / 2, (fr[0][1] + fr[1][1]) / 2 + 22, 'l ' + f(l, 0), 'wd-dt') + tx((sd[1][0] + sd[0][0]) / 2 + 26, (sd[1][1] + sd[0][1]) / 2 + 14, 'w ' + f(w, 0), 'wd-dt', 'start') + tx(fr[0][0] - 8, fr[0][1], 't ' + f(t, 1), 'wd-dt', 'end');
      b += tx(20, 260, f(l / 1000, 3) + ' × ' + f(w / 1000, 3) + ' × ' + f(t / 1000, 4) + ' m × 7850 = ' + f(kg, 2) + ' kg', 'wd-tx wd-big', 'start');
      return svg(520, 280, b, 'Plate ' + t + ' by ' + w + ' by ' + l + ', ' + f(kg, 2) + ' kilograms');
    },
    /* Unit 7: load angle factor against sling angle */
    curve: function (g) {
      var a = Math.min(Math.max(g('a'), 0), 75), X = function (d) { return 50 + d / 75 * 420; }, Y = function (v) { return 240 - (v - 1) / 3 * 200; }, b = '', pts = [];
      [[0, 30, 'wd-band'], [30, 45, 'wd-sheet'], [45, 60, 'wd-plate']].forEach(function (z) { b += rect(X(z[0]), 40, X(z[1]) - X(z[0]), 200, z[2]); });
      b += rect(X(60), 40, X(75) - X(60), 200, 'wd-no');
      for (var d = 0; d <= 75; d += 1) pts.push(f(X(d), 2) + ',' + f(Y(1 / Math.cos(d * D)), 2));
      b += '<polyline points="' + pts.join(' ') + '" class="wd-leg"/>' + ln(50, 240, 470, 240, 'wd-dim') + ln(50, 40, 50, 240, 'wd-dim');
      [0, 15, 30, 45, 60, 75].forEach(function (d) { b += tx(X(d), 258, d + '°', 'wd-tx wd-sm'); });
      [1, 2, 3, 4].forEach(function (v) { b += tx(44, Y(v) + 4, String(v), 'wd-tx wd-sm', 'end'); });
      var fa = 1 / Math.cos(a * D); b += circ(X(a), Y(fa), 7, 'wd-cg') + tx(X(a) + 10, Y(fa) - 10, '× ' + f(fa, 3), 'wd-tx wd-big', 'start');
      b += tx(60, 58, '90%', 'wd-tx wd-sm', 'start') + tx(X(30) + 6, 58, '70%', 'wd-tx wd-sm', 'start') + tx(X(45) + 6, 58, '50%', 'wd-tx wd-sm', 'start') + tx(X(60) + 6, 58, 'not allowed', 'wd-tx wd-sm wd-warn', 'start');
      b += tx(260, 282, 'Angle from vertical · curve = load angle factor (tension multiplier) · bands = Table 15-3 WLL', 'wd-tx wd-sm');
      return svg(520, 292, b, 'Load angle factor ' + f(fa, 3) + ' at ' + a + ' degrees');
    },
    /* Unit 8: angles on a straight line and in a triangle */
    angles: function (g) {
      var a = Math.min(Math.max(g('a'), 1), 179), c = Math.min(Math.max(g('c'), 1), 178), b = '';
      b += ln(30, 120, 230, 120) + ln(130, 120, 130 + 90 * Math.cos(-a * D), 120 + 90 * Math.sin(-a * D)) + arc(130, 120, 30, 0, -a) + arc(130, 120, 44, -a, -180);
      b += tx(130 + 40 * Math.cos(-a / 2 * D), 120 + 40 * Math.sin(-a / 2 * D), f(a, 1) + '°', 'wd-tx wd-sm') + tx(130 + 56 * Math.cos(-(a + 180) / 2 * D), 120 + 56 * Math.sin(-(a + 180) / 2 * D), f(180 - a, 1) + '°', 'wd-dt');
      b += tx(130, 160, 'a + b = 180°', 'wd-tx', 'middle');
      var A = Math.max(1, Math.min(c, 178 - 1)), B = Math.max(1, Math.min(a, 179 - A)), C = 180 - A - B, base = 200, p0 = [290, 210], p1 = [490, 210];
      var hx = base * Math.sin(B * D) / Math.sin(C * D), p2 = [p0[0] + hx * Math.cos(A * D), p0[1] - hx * Math.sin(A * D)];
      var sc = Math.min(1, 170 / Math.max(p0[1] - p2[1], 1)); p2 = [p0[0] + (p2[0] - p0[0]) * sc, p0[1] - (p0[1] - p2[1]) * sc]; p1 = [p0[0] + base * sc, 210];
      b += poly([p0, p1, p2], 'wd-sheet') + tx(p0[0] + 22, p0[1] - 6, f(A, 1) + '°', 'wd-tx wd-sm', 'start') + tx(p1[0] - 22, p1[1] - 6, f(B, 1) + '°', 'wd-tx wd-sm', 'end') + tx(p2[0], p2[1] + 26, f(C, 1) + '°', 'wd-dt');
      b += tx(390, 240, f(A, 1) + ' + ' + f(B, 1) + ' + ' + f(C, 1) + ' = 180°', 'wd-tx');
      return svg(520, 260, b, 'Angles on a line and in a triangle');
    },
    /* Unit 9: bisecting a line with dividers, step by step */
    bisect: function (g) {
      var st = Math.min(Math.max(Math.round(g('step')), 1), 3), A = [100, 150], B = [420, 150], r = 200, b = ln(A[0], A[1], B[0], B[1]) + circ(A[0], A[1], 4, 'wd-cg') + circ(B[0], B[1], 4, 'wd-cg') + tx(A[0], A[1] + 22, 'A', 'wd-tx') + tx(B[0], B[1] + 22, 'B', 'wd-tx');
      var hm = Math.sqrt(r * r - 160 * 160), M = [260, 150 - hm], N = [260, 150 + hm];
      if (st >= 1) b += arc(A[0], A[1], r, -60, -30) + arc(A[0], A[1], r, 30, 60);
      if (st >= 2) b += arc(B[0], B[1], r, -150, -120) + arc(B[0], B[1], r, 120, 150) + circ(M[0], M[1], 4, 'wd-cg') + circ(N[0], N[1], 4, 'wd-cg');
      if (st >= 3) b += ln(M[0], M[1] - 10, N[0], N[1] + 10, 'wd-cl') + rect(260, 136, 14, 14, 'wd-sq') + tx(270, 175, 'centre, at 90°', 'wd-dt', 'start');
      var say = ['', 'Step 1: dividers set past half of AB; swing arcs from A above and below.', 'Step 2: same setting; swing arcs from B. They cross the first arcs.', 'Step 3: join the two crossings. That line halves AB at 90°.'][st];
      b += tx(20, 290, say, 'wd-tx', 'start');
      return svg(520, 305, b, say);
    },
    /* Unit 10: a chain of dimensions with one missing */
    chain: function (g) {
      var tot = g('tot'), parts = String(g('parts', true)).split(/[,\s]+/).filter(Boolean), known = 0, miss = -1;
      parts.forEach(function (p, i) { if (p === '?') miss = i; else known += +p; });
      var vals = parts.map(function (p) { return p === '?' ? tot - known : +p; }), s = 440 / Math.max(tot, 1), x = 40, b = rect(40, 70, 440, 30, 'wd-sheet');
      vals.forEach(function (v, i) { var w = v * s; b += ln(x, 60, x, 110, 'wd-ext') + dim(x, 70, x + w, 70, (i === miss ? '? = ' : '') + f(v, 1), -20); if (i === miss) b += rect(x, 70, w, 30, 'wd-band'); x += w; });
      b += ln(x, 60, x, 110, 'wd-ext') + dim(40, 100, 480, 100, 'overall ' + f(tot, 1), 30);
      b += tx(20, 190, miss >= 0 ? 'Missing = ' + f(tot, 1) + ' − ' + f(known, 1) + ' = ' + f(tot - known, 1) : 'Chain adds to ' + f(known, 1) + (Math.abs(known - tot) > 1e-9 ? ', not ' + f(tot, 1) + ': check the drawing' : ''), 'wd-tx wd-big', 'start');
      return svg(520, 210, b, 'Chain dimensions');
    },
    /* Unit 10: a bevel and drill point gauge */
    gauge: function (g) {
      var bev = g('bev'), dp = g('dp'), b = '', x0 = 60, y0 = 60;
      b += poly([[x0, y0], [x0 + 400, y0], [x0 + 400, y0 + 150], [x0, y0 + 150]], 'wd-sheet');
      var h = 70, wb = h / Math.tan((90 - bev) * D); b += poly([[x0 + 60, y0 + 150], [x0 + 60 + wb, y0 + 150 - h], [x0 + 60 + wb, y0 + 150]], 'wd-hole');
      b += tx(x0 + 60 + wb + 8, y0 + 150 - h / 2, f(bev, 1) + '° bevel (notch ' + f(90 - bev, 1) + '°)', 'wd-dt', 'start');
      var half = dp / 2, hh = 70, ww = hh * Math.tan(half * D), cx = x0 + 320;
      b += poly([[cx - ww, y0], [cx, y0 + hh], [cx + ww, y0]], 'wd-hole') + ln(cx, y0 - 10, cx, y0 + hh + 20, 'wd-cl') + tx(cx, y0 + hh + 36, f(dp, 0) + '° point: ' + f(half, 1) + '° each side', 'wd-dt');
      b += tx(20, 250, 'The gauge plate with the notches cut out. Hold the bevel or the drill in the notch: no light = the angle is right.', 'wd-tx wd-sm', 'start');
      return svg(520, 265, b, 'Bevel and drill point gauge');
    },
    /* Unit 11: heat input against travel speed */
    hcurve: function (g) {
      var V = g('hiV'), A = g('hiA'), L = g('hiL'), T = g('hiT'), S = L / T * 60, H = 60 * V * A / (1000 * S), mx = g('max') || 0;
      var s0 = Math.max(S * 0.3, 1), s1 = S * 2.5, h1 = 60 * V * A / (1000 * s0), X = function (v) { return 60 + (v - s0) / (s1 - s0) * 410; }, Y = function (v) { return 240 - v / h1 * 190; }, pts = [];
      for (var i = 0; i <= 60; i++) { var v = s0 + (s1 - s0) * i / 60; pts.push(f(X(v), 2) + ',' + f(Y(60 * V * A / (1000 * v)), 2)); }
      var b = ln(60, 240, 470, 240, 'wd-dim') + ln(60, 40, 60, 240, 'wd-dim') + '<polyline points="' + pts.join(' ') + '" class="wd-leg"/>';
      if (mx > 0 && mx < h1) { b += ln(60, Y(mx), 470, Y(mx), 'wd-avg') + tx(470, Y(mx) - 6, 'WPS max ' + mx, 'wd-tx wd-sm wd-warn', 'end'); var smin = 60 * V * A / (1000 * mx); if (smin > s0 && smin < s1) b += ln(X(smin), Y(mx), X(smin), 240, 'wd-ext') + tx(X(smin), 256, 'slowest ' + f(smin, 0), 'wd-tx wd-sm'); }
      b += circ(X(S), Y(H), 7, 'wd-cg') + tx(X(S) + 10, Y(H) - 10, f(H, 3) + ' at ' + f(S, 0), 'wd-tx wd-big', 'start');
      b += tx(265, 285, 'Travel speed (length per minute) →   heat input ↑   faster travel, less heat', 'wd-tx wd-sm');
      return svg(520, 295, b, 'Heat input against travel speed');
    },
    /* Unit 12: where the money goes */
    cost: function (g) {
      var n = g('cCn'), bp = String(g('cBp', true)).split(/[x×*\s]+/).filter(Boolean).map(Number); if (bp.length !== 3) bp = [20, 300, 300];
      var w = n * g('cCl') * g('cCk') + n * bp[0] * bp[1] * bp[2] / 1e9 * 7850, buy = w * (1 + g('cWa') / 100);
      var it = [['Material', buy * g('cPr'), 'wd-steel'], ['Labour', n * g('cHr') * g('cRt'), 'wd-plate'], ['Consumables', n * g('cCo') * g('cCp'), 'wd-weld'], ['Transport', g('cTr'), 'wd-bar']];
      var T = it.reduce(function (a, q) { return a + q[1]; }, 0), x = 40, b = '';
      it.forEach(function (q, i) { var wd = T > 0 ? q[1] / T * 440 : 0; b += rect(x, 50, wd, 50, q[2]); b += rect(40 + i * 110, 130, 16, 16, q[2]) + tx(62 + i * 110, 143, q[0], 'wd-tx wd-sm', 'start') + tx(40 + i * 110, 166, '$' + q[1].toFixed(2), 'wd-tx wd-sm', 'start') + tx(40 + i * 110, 184, f(T ? q[1] / T * 100 : 0, 1) + '%', 'wd-tx wd-sm', 'start'); x += wd; });
      b += tx(20, 32, 'Total $' + T.toFixed(2), 'wd-tx wd-big', 'start') + tx(20, 214, 'Steel ' + f(w, 2) + ' kg + ' + g('cWa') + '% wastage = ' + f(buy, 2) + ' kg to buy', 'wd-tx', 'start');
      return svg(520, 230, b, 'Cost breakdown, total ' + T.toFixed(2) + ' dollars');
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
