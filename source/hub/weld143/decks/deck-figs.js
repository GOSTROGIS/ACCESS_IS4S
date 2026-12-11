'use strict';
/* Question drawings for the Intake 143 decks. Each one shows the sizes a question gives and marks the unknown "?":
   it never shows the answer, so it can sit on a practice or check slide. The worked-example drawings (with their
   answers) stay in ../wm-draw.js. Same CSS classes as wm-draw.js, so the colours match the unit pages.
   module.exports = base => figures; a figure is name(g) -> svg string, g(k) reads one parameter. */
const NS = 'http://www.w3.org/2000/svg';
const D = Math.PI / 180;
const f = (v, dp) => String(+(+v).toFixed(dp === undefined ? 1 : dp));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const svg = (w, h, body, label) => '<svg xmlns="' + NS + '" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label) + '">' + body + '</svg>';
const ln = (x1, y1, x2, y2, c) => '<line x1="' + f(x1, 2) + '" y1="' + f(y1, 2) + '" x2="' + f(x2, 2) + '" y2="' + f(y2, 2) + '" class="' + (c || 'wd-ln') + '"/>';
const poly = (pts, c) => '<polygon points="' + pts.map(p => f(p[0], 2) + ',' + f(p[1], 2)).join(' ') + '" class="' + c + '"/>';
const rect = (x, y, w, h, c, rx) => '<rect x="' + f(x, 2) + '" y="' + f(y, 2) + '" width="' + f(Math.max(w, 0), 2) + '" height="' + f(Math.max(h, 0), 2) + '"' + (rx ? ' rx="' + rx + '"' : '') + ' class="' + c + '"/>';
const tx = (x, y, s, c, a) => '<text x="' + f(x, 2) + '" y="' + f(y, 2) + '" class="' + (c || 'wd-tx') + '" text-anchor="' + (a || 'middle') + '">' + esc(s) + '</text>';
const circ = (x, y, r, c) => '<circle cx="' + f(x, 2) + '" cy="' + f(y, 2) + '" r="' + f(r, 2) + '" class="' + c + '"/>';
const ell = (x, y, rx, ry, c) => '<ellipse cx="' + f(x, 2) + '" cy="' + f(y, 2) + '" rx="' + f(rx, 2) + '" ry="' + f(ry, 2) + '" class="' + c + '"/>';
const pth = (d, c) => '<path d="' + d + '" class="' + (c || 'wd-ln') + '"/>';
function dim(x1, y1, x2, y2, s, off) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, ux = -dy / L, uy = dx / L, nx = ux * off, ny = uy * off, sg = off < 0 ? -1 : 1;
  const a = [x1 + nx, y1 + ny], b = [x2 + nx, y2 + ny], tk = p => ln(p[0] - ux * 5, p[1] - uy * 5, p[0] + ux * 5, p[1] + uy * 5, 'wd-dim');
  const vx = ux * sg, vy = uy * sg, mx = (a[0] + b[0]) / 2 + vx * 8, my = (a[1] + b[1]) / 2 + vy * 8;
  const anchor = Math.abs(vx) > 0.7 ? (vx > 0 ? 'start' : 'end') : 'middle';
  return ln(x1, y1, a[0] + vx * 4, a[1] + vy * 4, 'wd-ext') + ln(x2, y2, b[0] + vx * 4, b[1] + vy * 4, 'wd-ext') + ln(a[0], a[1], b[0], b[1], 'wd-dim') + tk(a) + tk(b) +
    (s ? tx(mx, my + (vy > 0.7 ? 12 : vy < -0.7 ? -2 : 5), s, 'wd-dt wd-big', anchor) : '');
}
function arc(cx, cy, r, a1, a2) { /* degrees, 0 = right, clockwise on screen */
  const p = a => [cx + r * Math.cos(a * D), cy + r * Math.sin(a * D)], s = p(a1), e = p(a2);
  return '<path d="M' + f(s[0], 2) + ' ' + f(s[1], 2) + ' A' + r + ' ' + r + ' 0 ' + (Math.abs(a2 - a1) > 180 ? 1 : 0) + ' ' + (a2 > a1 ? 1 : 0) + ' ' + f(e[0], 2) + ' ' + f(e[1], 2) + '" class="wd-arc"/>';
}
const arrow = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), h = 10; return ln(x1, y1, x2, y2) + poly([[x2, y2], [x2 - h * Math.cos(a - 0.4), y2 - h * Math.sin(a - 0.4)], [x2 - h * Math.cos(a + 0.4), y2 - h * Math.sin(a + 0.4)]], 'wd-ink'); };
const ask = (x, y, s, a) => s ? tx(x, y, s, 'wd-dt wd-big', a || 'start') : '';
const isq = s => /\?/.test(String(s));
const box = (x, y, w, h, s, c) => rect(x, y, w, h, c || 'wd-cell', 8) + tx(x + w / 2, y + h / 2 + 6, s, 'wd-tx wd-big');

module.exports = function (BASE) {
  return {
    /* a bar split into labelled parts: parts = [[label, size], ...], tot = label of the whole */
    qbar: g => {
      const parts = g('parts'), sum = parts.reduce((a, p) => a + p[1], 0) || 1; let x = 40, b = '';
      parts.forEach((p, i) => { const w = p[1] / sum * 440, lab = String(p[0]);
        b += rect(x, 80, w, 50, isq(lab) ? 'wd-band' : i % 2 ? 'wd-plate' : 'wd-sheet');
        b += w > lab.length * 8.5 + 8 ? tx(x + w / 2, 111, lab, 'wd-tx wd-big') : ln(x + w / 2, 80, x + w / 2, 62 - (i % 2) * 18, 'wd-ext') + tx(x + w / 2, 56 - (i % 2) * 18, lab, 'wd-tx');
        x += w; });
      if (g('tot')) b += dim(40, 130, 480, 130, String(g('tot')), 24);
      b += ask(40, 200, g('note'));
      return svg(520, 215, b, 'Bar model');
    },
    /* n equal groups: n to draw, ln = label for how many, ls = label on each, lt = label of the total */
    qgroups: g => {
      const n = Math.max(1, Math.round(g('n'))), m = Math.min(n, 10), gap = 6, w = (440 - gap * (m - 1)) / m, ls = String(g('ls')); let b = '';
      for (let i = 0; i < m; i++) { const x = 40 + i * (w + gap), dots = n > m && i === m - 2;
        b += rect(x, 80, w, 54, dots ? 'wd-cell' : i % 2 ? 'wd-plate' : 'wd-sheet', 4) + (dots ? tx(x + w / 2, 113, '…', 'wd-tx wd-big') : w > ls.length * 8 + 6 ? tx(x + w / 2, 113, ls, 'wd-tx') : ''); }
      b += tx(40, 62, String(g('ln')), 'wd-tx wd-big', 'start') + (w <= ls.length * 8 + 6 ? tx(480, 62, 'each: ' + ls, 'wd-tx', 'end') : '');
      b += dim(40, 134, 480, 134, String(g('lt')), 24) + ask(40, 205, g('note'));
      return svg(520, 220, b, 'Equal groups');
    },
    /* an expression as key tiles, shaded by rank: brackets, powers and roots, times and divide, plus and minus */
    qexpr: g => {
      const toks = String(g('e')).split(/\s+/), ws = toks.map(t => 26 + t.length * 13), tot = ws.reduce((a, w) => a + w + 8, -8), sc = Math.min(1, 460 / tot); let x = 260 - tot * sc / 2, b = '';
      toks.forEach((t, i) => { const w = ws[i] * sc, c = /^[()]$/.test(t) ? 'wd-band' : /[²√^]/.test(t) ? 'wd-no' : /^[×÷]$/.test(t) ? 'wd-plate' : /^[+−]$/.test(t) ? 'wd-sheet' : 'wd-cell';
        b += rect(x, 60, w, 54, c, 6) + tx(x + w / 2, 95, t, 'wd-tx wd-big'); x += w + 8 * sc; });
      const key = [['wd-band', 'brackets'], ['wd-no', 'powers, roots'], ['wd-plate', '× ÷'], ['wd-sheet', '+ −']];
      key.forEach((k, i) => { b += rect(40 + i * 118, 158, 18, 18, k[0], 3) + tx(64 + i * 118, 172, (i + 1) + ' ' + k[1], 'wd-tx wd-sm', 'start'); });
      b += ask(40, 34, g('note') || 'Which step comes first?');
      return svg(520, 195, b, 'The calculation ' + g('e'));
    },
    /* a number line from lo to hi with a marker: rounding and estimating */
    qline: g => {
      const lo = g('lo'), hi = g('hi'), n = g('n') || 10, x = g('x'), X = v => 50 + (v - lo) / (hi - lo) * 420; let b = ln(50, 110, 470, 110);
      for (let i = 0; i <= n; i++) { const v = lo + (hi - lo) * i / n, big = i === 0 || i === n || (n % 2 === 0 && i === n / 2); b += ln(X(v), 110, X(v), big ? 132 : 122, 'wd-dim'); }
      b += tx(50, 152, String(g('ll') || lo), 'wd-tx wd-big') + tx(470, 152, String(g('lh') || hi), 'wd-tx wd-big');
      b += poly([[X(x), 106], [X(x) - 8, 88], [X(x) + 8, 88]], 'wd-badm') + tx(Math.min(Math.max(X(x), 90), 430), 76, String(g('lx') || x), 'wd-tx wd-big');
      b += ask(40, 190, g('note'));
      return svg(520, 205, b, 'Number line');
    },
    /* a rectangle in plan: l across, w up; diag draws the corner-to-corner line */
    qrect: g => {
      const l = g('l'), w = g('w'), s = Math.min(380 / l, 170 / w), W = l * s, Hh = w * s, x0 = 260 - W / 2 - 14, y0 = 46; let b = rect(x0, y0, W, Hh, 'wd-sheet');
      b += dim(x0, y0 + Hh, x0 + W, y0 + Hh, String(g('ll')), 24) + dim(x0 + W, y0 + Hh, x0 + W, y0, String(g('lw')), 24);
      if (g('diag')) b += ln(x0, y0 + Hh, x0 + W, y0, 'wd-cl') + tx(x0 + W / 2 - 10, y0 + Hh / 2 - 10, String(g('diag')), 'wd-dt wd-big', 'end');
      if (g('in')) b += tx(x0 + W / 2, y0 + Hh / 2 + (g('diag') ? 26 : 6), String(g('in')), 'wd-tx wd-big');
      b += ask(30, y0 + Hh + 78, g('note'));
      return svg(520, y0 + Hh + 92, b, 'Rectangle');
    },
    /* a right triangle: a up, b across; la, lb, lc label the sides, ang labels the angle at the left */
    qtri: g => {
      const a = g('a'), c = g('b'), s = Math.min(360 / c, 180 / a), x0 = 80, y0 = 225, X = x0 + c * s, Y = y0 - a * s, A = Math.atan2(a, c) / D;
      let b = poly([[x0, y0], [X, y0], [X, Y]], 'wd-plate') + rect(X - 14, y0 - 14, 14, 14, 'wd-sq');
      if (g('lb')) b += dim(x0, y0, X, y0, String(g('lb')), 24);
      if (g('la')) b += dim(X, y0, X, Y, String(g('la')), 24);
      if (g('lc')) b += dim(x0, y0, X, Y, String(g('lc')), -22);
      if (g('ang')) b += arc(x0, y0, 44, 0, -A) + tx(x0 + 54, y0 - 9, String(g('ang')), 'wd-tx wd-big', 'start');
      b += ask(30, 284, g('note'));
      return svg(520, 298, b, 'Right triangle');
    },
    /* a circle, pipe or ring: ld labels the diameter; inner (0 to 1) draws a bore, lt labels the wall */
    qcirc: g => {
      const cx = 170, cy = 125, r = 88, inner = g('inner') || 0; let b = circ(cx, cy, r, inner ? 'wd-steel' : 'wd-sheet');
      if (inner) b += circ(cx, cy, r * inner, 'wd-hole') + (g('lt') ? ln(cx + r * inner, cy - 30, cx + r + 34, cy - 60, 'wd-ext') + tx(cx + r + 38, cy - 58, String(g('lt')), 'wd-tx', 'start') : '');
      b += ln(cx - r, cy, cx + r, cy, 'wd-cl') + circ(cx, cy, 3, 'wd-ink') + (g('ld') ? dim(cx - r, cy + r, cx + r, cy + r, String(g('ld')), 22) : '');
      (g('asks') || []).forEach((s, i) => { b += tx(300, 96 + i * 34, String(s), isq(s) ? 'wd-dt wd-big' : 'wd-tx wd-big', 'start'); });
      return svg(520, 262, b, 'Circle');
    },
    /* a box in isometric: l along, w deep, h up (drawing proportions), with ll, lw, lh labels */
    qbox: g => {
      const cl = (v, lo, hi) => Math.min(Math.max(v, lo), hi), m = Math.max(g('l'), g('w'), g('h')), l = cl(g('l') / m * 260, 40, 260), w = cl(g('w') / m * 260, 26, 130), h = cl(g('h') / m * 260, 10, 130);
      const dx = w * 0.7, dy = w * 0.45, x0 = 250 - (l + dx) / 2, y0 = 60 + dy + h; let b = '';
      b += poly([[x0, y0], [x0 + l, y0], [x0 + l, y0 - h], [x0, y0 - h]], 'wd-sheet') + poly([[x0, y0 - h], [x0 + l, y0 - h], [x0 + l + dx, y0 - h - dy], [x0 + dx, y0 - h - dy]], 'wd-plate') + poly([[x0 + l, y0], [x0 + l + dx, y0 - dy], [x0 + l + dx, y0 - h - dy], [x0 + l, y0 - h]], 'wd-steel');
      b += dim(x0, y0, x0 + l, y0, String(g('ll')), 22) + dim(x0 + l, y0, x0 + l + dx, y0 - dy, String(g('lw')), 22) + dim(x0, y0, x0, y0 - h, String(g('lh')), -22);
      b += ask(30, y0 + 74, g('note'));
      return svg(520, y0 + 88, b, 'Box');
    },
    /* a cylinder lying down: ld labels the diameter, ll the length */
    qcyl: g => {
      const x0 = 110, x1 = 400, cy = 110, r = g('thin') ? 26 : 62, rx = r * 0.36; let b = '';
      b += rect(x0, cy - r, x1 - x0, 2 * r, 'wd-sheet') + ell(x1, cy, rx, r, 'wd-sheet') + ell(x0, cy, rx, r, 'wd-plate');
      b += dim(x0 - rx, cy + r, x0 - rx, cy - r, String(g('ld')), 20) + dim(x0, cy + r, x1, cy + r, String(g('ll')), 24);
      b += ask(30, cy + r + 76, g('note'));
      return svg(520, cy + r + 90, b, 'Cylinder');
    },
    /* an inch rule marked to 1/16 from `from` to `from + span`, with a pointer at v */
    qrule: g => {
      const from = g('from') || 0, span = g('span') || 2, v = g('v'), sc = 440 / span, x0 = 40; let b = rect(x0, 70, 440, 70, 'wd-sheet');
      for (let i = 0; i <= span * 16; i++) { const x = x0 + i / 16 * sc, h = i % 16 ? (i % 8 ? (i % 4 ? (i % 2 ? 12 : 20) : 28) : 38) : 50; b += ln(x, 70, x, 70 + h, 'wd-dim'); if (!(i % 16)) b += tx(Math.min(Math.max(x, x0 + 10), x0 + 430), 134, String(from + i / 16), 'wd-tx wd-big'); }
      if (v || v === 0) { const X = x0 + (v - from) * sc; b += poly([[X, 68], [X - 8, 48], [X + 8, 48]], 'wd-badm') + tx(Math.min(Math.max(X, 70), 450), 38, String(g('lv') || '?'), 'wd-dt wd-big'); }
      b += tx(x0, 164, 'inches, marked to 1/16', 'wd-tx wd-sm', 'start') + ask(40, 198, g('note'));
      return svg(520, 212, b, 'Inch rule');
    },
    /* a conversion: a -> b with the fact on the arrow line */
    qconv: g => {
      let b = box(30, 60, 170, 64, String(g('a')), 'wd-sheet') + arrow(214, 92, 304, 92) + box(320, 60, 170, 64, String(g('b')), 'wd-band');
      if (g('by')) b += tx(260, 160, String(g('by')), 'wd-tx');
      if (g('by2')) b += tx(260, 182, String(g('by2')), 'wd-tx');
      return svg(520, 200, b, 'Conversion');
    },
    /* readings as columns, each with its value; the average is the question */
    qbars: g => {
      const v = g('vals'), lo = g('lo') || 0, hi = Math.max.apply(null, v), n = v.length, w = Math.min(60, 380 / n - 14), x0 = 260 - n * (w + 14) / 2 + 7; let b = ln(40, 190, 480, 190, 'wd-dim');
      v.forEach((y, i) => { const h = 20 + (y - lo) / (hi - lo || 1) * 100, x = x0 + i * (w + 14); b += rect(x, 190 - h, w, h, i % 2 ? 'wd-plate' : 'wd-bar') + tx(x + w / 2, 182 - h, String(y), 'wd-tx'); });
      b += ask(40, 34, g('note')) + (g('unit') ? tx(480, 212, String(g('unit')), 'wd-tx wd-sm', 'end') : '');
      return svg(520, 222, b, 'Readings');
    },
    /* angles: kind line (two angles on a straight line), tri (a triangle), point (three round a point) */
    qang: g => {
      const k = g('kind'), a = g('a'), bb = g('b'); let b = '';
      if (k === 'line') { const cx = 250, cy = 190, r = 150; b += ln(60, cy, 440, cy) + ln(cx, cy, cx + r * Math.cos(a * D), cy - r * Math.sin(a * D)) + arc(cx, cy, 48, 0, -a) + arc(cx, cy, 36, -a, -180);
        b += tx(cx + 66 * Math.cos(a * D / 2), cy - 66 * Math.sin(a * D / 2) + 5, String(g('la')), isq(g('la')) ? 'wd-dt wd-big' : 'wd-tx wd-big') + tx(cx - 58 * Math.cos((180 - a) * D / 2), cy - 58 * Math.sin((180 - a) * D / 2) + 5, String(g('lb')), isq(g('lb')) ? 'wd-dt wd-big' : 'wd-tx wd-big'); return svg(520, 225, b, 'Angles on a straight line'); }
      if (k === 'point') { const cx = 260, cy = 125, r = 100, as = [0, a, a + bb], ls = [g('la'), g('lb'), g('lc')]; as.forEach(t => { b += ln(cx, cy, cx + r * Math.cos(t * D), cy - r * Math.sin(t * D)); });
        [[0, a], [a, a + bb], [a + bb, 360]].forEach((p, i) => { const m = (p[0] + p[1]) / 2; b += arc(cx, cy, 30 + i * 6, -p[0], -p[1]) + tx(cx + 62 * Math.cos(m * D), cy - 62 * Math.sin(m * D) + 5, String(ls[i]), isq(ls[i]) ? 'wd-dt wd-big' : 'wd-tx wd-big'); }); return svg(520, 250, b, 'Angles around a point'); }
      const base = 340, x0 = 90, y0 = 215, h = base / (1 / Math.tan(a * D) + 1 / Math.tan(bb * D)), sc = Math.min(1, 165 / h), ax = x0 + h * sc / Math.tan(a * D), ay = y0 - h * sc, x1 = x0 + base * sc;
      b += poly([[x0, y0], [x1, y0], [ax, ay]], 'wd-plate') + arc(x0, y0, 36, 0, -a) + arc(x1, y0, 36, -180, -180 + bb);
      b += tx(x0 + 50, y0 - 10, String(g('la')), 'wd-tx wd-big', 'start') + tx(x1 - 50, y0 - 10, String(g('lb')), 'wd-tx wd-big', 'end') + tx(ax, ay + 44, String(g('lc')), isq(g('lc')) ? 'wd-dt wd-big' : 'wd-tx wd-big');
      return svg(520, 240, b, 'Angles in a triangle');
    },
    /* a groove joint in section; labels lt (thickness), lland, lgap, lang (bevel), ltop (across the top), lgr (groove angle); type v or bevel */
    qgroove: g => {
      const t = g('t'), land = g('land'), gap = g('gap'), ang = g('ang'), two = g('type') !== 'bevel', wmm = (t - land) * Math.tan(ang * D), span = (two ? 2 : 1) * wmm + gap;
      const s = Math.min(120 / t, 260 / Math.max(span, 0.1)), cx = 260, y0 = 78, H = t * s, w = wmm * s, G = Math.max(gap * s / 2, 0.6), pw = 150, Ls = land * s;
      let b = poly([[cx - G - pw, y0], [cx - G - (two ? w : 0), y0], [cx - G, y0 + H - Ls], [cx - G, y0 + H], [cx - G - pw, y0 + H]], 'wd-steel') + poly([[cx + G, y0 + H], [cx + G, y0 + H - Ls], [cx + G + w, y0], [cx + G + pw, y0], [cx + G + pw, y0 + H]], 'wd-steel');
      if (g('lt')) b += dim(cx - G - pw, y0 + H, cx - G - pw, y0, String(g('lt')), 20);
      if (g('lland')) b += dim(cx + G + pw, y0 + H, cx + G + pw, y0 + H - Ls, String(g('lland')), 20);
      if (g('lgap')) b += dim(cx - G, y0 + H, cx + G, y0 + H, String(g('lgap')), 24);
      if (g('ltop')) b += dim(cx - G - (two ? w : 0), y0, cx + G + w, y0, String(g('ltop')), -22);
      if (g('lang')) b += ln(cx + G, y0 + H - Ls, cx + G, y0 - 6, 'wd-ext') + arc(cx + G, y0 + H - Ls, Math.min(64, (H - Ls) * 0.85), -90, -90 + ang) + tx(cx + G + w + 14, y0 + 24, String(g('lang')), isq(g('lang')) ? 'wd-dt wd-big' : 'wd-tx wd-big', 'start');
      if (g('lgr')) b += tx(cx, y0 - 44, String(g('lgr')), isq(g('lgr')) ? 'wd-dt wd-big' : 'wd-tx wd-big');
      b += ask(30, y0 + H + 72, g('note'));
      return svg(520, y0 + H + 86, b, two ? 'V groove in section' : 'Bevel groove in section');
    },
    /* a fillet weld in a T joint: la (upright leg), lb (flat leg), lth (throat) */
    qfillet: g => {
      const a = g('a'), bb = g('b'), s = 150 / Math.max(a, bb), x0 = 230, y0 = 190, A = a * s, B = bb * s;
      let b = rect(60, y0, 400, 30, 'wd-steel') + rect(x0 - 30, 30, 30, y0 - 30, 'wd-steel') + poly([[x0, y0], [x0 + B, y0], [x0, y0 - A]], 'wd-weld');
      const k = A * B / (A * A + B * B), fx = x0 + k * A, fy = y0 - k * B;
      b += dim(x0, y0, x0 + B, y0, String(g('lb')), 46) + dim(x0 - 30, y0, x0 - 30, y0 - A, String(g('la')), 22);
      if (g('lth')) b += ln(x0, y0, fx, fy, 'wd-throat') + ln(fx, fy, fx + 70, fy - 46, 'wd-ext') + tx(fx + 74, fy - 48, String(g('lth')), isq(g('lth')) ? 'wd-dt wd-big' : 'wd-tx wd-big', 'start');
      b += ask(30, 280, g('note'));
      return svg(520, 294, b, 'Fillet weld in a T joint');
    },
    /* a two-leg sling: a = degrees from vertical; lw load, la angle, lt tension, lwll tag on the leg */
    qsling: g => {
      const a = g('a'), hx = 220, hy = 44, Ls = 150, dx = Ls * Math.sin(a * D), dy = Ls * Math.cos(a * D), by = hy + dy, bw = Math.max(2 * dx + 50, 130);
      let b = circ(hx, hy - 12, 12, 'wd-hook') + ln(hx, hy, hx - dx, by, 'wd-leg') + ln(hx, hy, hx + dx, by, 'wd-leg') + rect(hx - bw / 2, by, bw, 46, 'wd-steel') + tx(hx, by + 29, String(g('lw')), 'wd-tx wd-on') + ln(hx, hy, hx, by, 'wd-cl');
      if (a > 0) b += arc(hx, hy, 56, 90, 90 - a) + tx(hx + 62 * Math.sin(a * D / 2) + 12, hy + 62 * Math.cos(a * D / 2) + 4, String(g('la')), 'wd-tx wd-big', 'start');
      b += tx(Math.max(hx + dx + 34, 350), hy + dy / 2 - 8, String(g('lt') || 'T = ?'), 'wd-dt wd-big', 'start');
      if (g('lwll')) b += tx(Math.max(hx + dx + 34, 350), hy + dy / 2 + 16, String(g('lwll')), 'wd-tx', 'start');
      b += ask(30, by + 80, g('note'));
      return svg(520, by + 94, b, 'Two-leg sling');
    },
    /* a beam with loads along it: L = length, items = [[x, label], ...]; the balance point is the question */
    qbeam: g => {
      const L = g('L'), X = x => 60 + x / L * 400; let b = rect(60, 120, 400, 22, 'wd-steel');
      (g('items') || []).forEach((it, i) => { b += arrow(X(it[0]), 62, X(it[0]), 116) + tx(Math.min(Math.max(X(it[0]), 90), 430), 50 - (i % 2) * 0, String(it[1]), 'wd-tx wd-big'); });
      (g('dims') || []).forEach((d, i) => { b += dim(X(d[0]), 142, X(d[1]), 142, String(d[2]), 22 + i * 26); });
      if (!g('plain')) b += poly([[260, 146], [248, 170], [272, 170]], 'wd-badm');
      b += ask(30, 248, g('note') || (g('plain') ? '' : 'Where does it balance? CG = ?'));
      return svg(520, 262, b, 'Loads along a beam');
    },
    /* a tolerance band: nominal in the middle, the two limits to find, the measured size beside it */
    qtol: g => {
      let b = ln(50, 110, 470, 110) + rect(150, 92, 220, 36, 'wd-band') + ln(260, 84, 260, 136, 'wd-cl');
      b += tx(260, 72, String(g('nom')), 'wd-tx wd-big') + tx(150, 156, String(g('llo') || 'lower = ?'), 'wd-dt wd-big') + tx(370, 156, String(g('lhi') || 'upper = ?'), 'wd-dt wd-big');
      if (g('meas')) b += box(170, 182, 180, 42, 'measured ' + g('meas'), 'wd-sheet');
      return svg(520, g('meas') ? 240 : 176, b, 'Tolerance band');
    },
    /* a pan blank: base L by W, sides d deep; labels on the base and the depth, the blank size to find */
    qpan: g => {
      const L = g('L'), W = g('W'), d = g('d'), BL = L + 2 * d, BW = W + 2 * d, s = Math.min(360 / BL, 170 / BW), x0 = 260 - BL * s / 2, y0 = 50, P = (x, y) => [x0 + x * s, y0 + y * s];
      let b = poly([P(d, 0), P(d + L, 0), P(d + L, d), P(BL, d), P(BL, d + W), P(d + L, d + W), P(d + L, BW), P(d, BW), P(d, d + W), P(0, d + W), P(0, d), P(d, d)], 'wd-sheet');
      b += ln.apply(null, P(d, d).concat(P(d + L, d), 'wd-bend')) + ln.apply(null, P(d, d + W).concat(P(d + L, d + W), 'wd-bend')) + ln.apply(null, P(d, d).concat(P(d, d + W), 'wd-bend')) + ln.apply(null, P(d + L, d).concat(P(d + L, d + W), 'wd-bend'));
      b += tx(x0 + BL * s / 2, y0 + BW * s / 2 + 5, 'base ' + g('lbase'), 'wd-tx wd-big');
      b += dim(P(0, d)[0], P(0, d)[1], P(d, d)[0], P(d, d)[1], String(g('ld')), -(d * s + 16));
      b += dim(P(0, BW)[0], P(0, BW)[1], P(BL, BW)[0], P(BL, BW)[1], String(g('lbl') || 'blank = ?'), 24) + dim(P(BL, BW)[0], P(BL, BW)[1], P(BL, 0)[0], P(BL, 0)[1], String(g('lbw') || '?'), 24);
      return svg(520, y0 + BW * s + 62, b, 'Pan blank');
    },
    /* a weld bead being laid on a plate, with the settings in boxes; the heat input or speed is the question */
    qbead: g => {
      let b = poly([[60, 150], [400, 150], [460, 110], [120, 110]], 'wd-sheet') + poly([[60, 150], [400, 150], [400, 164], [60, 164]], 'wd-steel');
      b += pth('M110 132 C160 122 230 122 300 132', 'wd-throat') + '<path d="M110 132 C160 126 230 126 300 132" style="stroke:var(--red);stroke-width:9;fill:none;stroke-linecap:round"/>' + ln(300, 132, 330, 70) + arrow(318, 52, 372, 52);
      (g('set') || []).forEach((s, i) => { b += box(30 + i * 156, 186, 148, 40, String(s), isq(s) ? 'wd-band' : 'wd-cell'); });
      b += ask(30, 34, g('note'));
      return svg(520, 240, b, 'A weld run with its settings');
    },
    /* a small table: rows of cells; a cell with ? is shaded */
    qtable: g => {
      const rows = g('rows'), nc = Math.max.apply(null, rows.map(r => r.length)), cw = g('cw') || rows[0].map(() => 1), tw = cw.reduce((a, c) => a + c, 0), rh = Math.min(40, 200 / rows.length); let b = '';
      rows.forEach((r, i) => { let x = 30; for (let j = 0; j < nc; j++) { const w = cw[j] / tw * 460, c = String(r[j] === undefined ? '' : r[j]);
        b += rect(x, 24 + i * rh, w, rh, g('head') && i === 0 ? 'wd-plate' : isq(c) ? 'wd-band' : 'wd-cell') + tx(j ? x + w - 10 : x + 10, 24 + i * rh + rh / 2 + 5, c, g('head') && i === 0 ? 'wd-tx' : isq(c) ? 'wd-dt wd-big' : 'wd-tx', j ? 'end' : 'start'); x += w; } });
      return svg(520, 24 + rows.length * rh + 24, b, 'Table');
    },
    /* one part on a plate: how many fit? */
    qnest: g => {
      const L = g('L'), W = g('W'), a = g('a'), bb = g('b'), s = Math.min(400 / L, 180 / W), x0 = 260 - L * s / 2, y0 = 44;
      let b = rect(x0, y0, L * s, W * s, 'wd-sheet') + rect(x0, y0, a * s, bb * s, 'wd-plate') + '<rect x="' + f(x0 + a * s, 2) + '" y="' + f(y0, 2) + '" width="' + f(a * s, 2) + '" height="' + f(bb * s, 2) + '" style="fill:none;stroke:var(--slate);stroke-dasharray:5 4"/>';
      b += tx(x0 + a * s / 2, y0 + bb * s / 2 + 5, g('la') + ' × ' + g('lb'), 'wd-tx wd-sm') + dim(x0, y0 + W * s, x0 + L * s, y0 + W * s, String(g('lL')), 24) + dim(x0 + L * s, y0 + W * s, x0 + L * s, y0, String(g('lW')), 24);
      b += ask(30, y0 + W * s + 74, g('note') || 'How many parts fit?');
      return svg(520, y0 + W * s + 88, b, 'A part on a plate');
    },
    /* a line on a drawing, the scale, and the real part */
    qscale: g => {
      let b = rect(30, 40, 180, 130, 'wd-cell', 6) + ln(60, 100, 180, 100) + dim(60, 100, 180, 100, String(g('ld')), 22) + tx(120, 62, 'drawing', 'wd-tx wd-sm') + box(60, 180, 120, 34, String(g('sc')), isq(g('sc')) ? 'wd-band' : 'wd-plate');
      b += arrow(222, 100, 262, 100) + rect(276, 84, 214, 32, 'wd-steel') + dim(276, 116, 490, 116, String(g('lr')), 22) + tx(383, 62, 'real part', 'wd-tx wd-sm');
      return svg(520, 228, b, 'Scale drawing');
    },
    /* a pipe offset: lo offset, lt travel, lr run, la fitting angle */
    qoffset: g => {
      const a = g('a'), o = 110, run = Math.min(o / Math.tan(a * D), 260), x0 = 250 - run / 2, y0 = 190;
      let b = pth('M40 ' + y0 + ' L' + f(x0, 1) + ' ' + y0 + ' L' + f(x0 + run, 1) + ' ' + (y0 - o) + ' L480 ' + (y0 - o), 'wd-pipe');
      b += ln(x0, y0, x0 + run, y0, 'wd-ext') + ln(x0 + run, y0, x0 + run, y0 - o, 'wd-ext') + arc(x0, y0, 40, 0, -Math.atan2(o, run) / D) + tx(x0 + 48, y0 - 8, String(g('la')), 'wd-tx wd-big', 'start');
      b += dim(x0 + run, y0, x0 + run, y0 - o, String(g('lo')), 26) + (g('lr') ? dim(x0, y0, x0 + run, y0, String(g('lr')), 26) : '') + dim(x0, y0, x0 + run, y0 - o, String(g('lt')), -26);
      return svg(520, 250, b, 'Pipe offset');
    },
    /* a gas cylinder with a flowmeter: lc contents, lf flow, and the question */
    qgas: g => {
      let b = rect(80, 70, 80, 150, 'wd-steel', 30) + rect(108, 46, 24, 26, 'wd-steel', 4) + rect(132, 52, 60, 10, 'wd-plate') + rect(192, 26, 20, 60, 'wd-cell', 4) + circ(202, 60, 6, 'wd-badm');
      b += tx(120, 150, String(g('lc')), 'wd-tx wd-on');
      b += tx(228, 60, String(g('lf')), isq(g('lf')) ? 'wd-dt wd-big' : 'wd-tx wd-big', 'start');
      (g('asks') || []).forEach((s, i) => { b += tx(228, 120 + i * 32, String(s), isq(s) ? 'wd-dt wd-big' : 'wd-tx wd-big', 'start'); });
      return svg(520, 240, b, 'Shielding gas cylinder and flowmeter');
    },
    /* the welding symbol on its own, without the read-out in words */
    qsym: g => BASE.wsym(g).replace(/<text x="20" y="2\d\d"[^>]*>[^<]*<\/text>/g, '').replace('viewBox="0 0 520 280"', 'viewBox="0 0 520 235"'),
    /* an intermittent weld: the first segments with their length and pitch, and the joint length */
    qjoint: g => {
      let b = rect(40, 96, 440, 16, 'wd-steel');
      [0, 1, 2].forEach(i => { b += rect(40 + i * 110, 84, 46, 12, 'wd-weld'); });
      b += tx(390, 80, '…', 'wd-tx wd-big') + rect(434, 84, 46, 12, 'wd-weld');
      b += dim(40, 84, 86, 84, String(g('ll')), -20) + dim(63, 84, 173, 84, String(g('lp')), -46) + dim(40, 112, 480, 112, String(g('lL')), 26);
      b += ask(30, 196, g('note') || 'How many segments? How much weld?');
      return svg(520, 210, b, 'Intermittent weld along a joint');
    },
    /* columns in elevation, each on a base plate, with the labels a takeoff needs */
    qcols: g => {
      const n = Math.min(Math.round(g('n')), 6), gap = 400 / n; let b = ln(40, 200, 480, 200, 'wd-dim');
      for (let i = 0; i < n; i++) { const x = 60 + gap * i + gap / 2 - 20; b += rect(x - 14, 190, 46, 10, 'wd-plate') + rect(x, 50, 18, 140, 'wd-steel'); }
      b += dim(60 + gap / 2 - 20, 190, 60 + gap / 2 - 20, 50, String(g('lh')), 24) + tx(260, 32, String(g('lsec')), 'wd-tx wd-big') + tx(260, 226, String(g('lpl')), 'wd-tx');
      b += ask(30, 256, g('note'));
      return svg(520, 270, b, 'Columns with base plates');
    }
  };
};
