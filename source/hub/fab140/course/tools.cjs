'use strict';
/* Hand tool drawings for the Intake 140 Tools module picture games, in the classes figs.cjs styles:
   wd-steel for steel, wd-plate for handles, wd-weld for grips, wd-hole for openings, wd-ln for edges.
   Each tool is drawn side on, 520 wide, the way it lies on a bench. module.exports = { id: () => svg } */
const D = Math.PI / 180;
const f = v => String(+(+v).toFixed(2));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const svg = (body, label, h) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 ' + (h || 240) + '" role="img" aria-label="' + esc(label) + '">' + body + '</svg>';
const ln = (x1, y1, x2, y2, c) => '<line x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '" class="' + (c || 'wd-ln') + '"/>';
const poly = (pts, c) => '<polygon points="' + pts.map(p => f(p[0]) + ',' + f(p[1])).join(' ') + '" class="' + c + '"/>';
const rect = (x, y, w, h, c, rx) => '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : '') + ' class="' + c + '"/>';
const circ = (x, y, r, c) => '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" class="' + c + '"/>';
const pth = (d, c) => '<path d="' + d + '" class="' + (c || 'wd-ln') + '"/>';
const tx = (x, y, s, c, a) => '<text x="' + f(x) + '" y="' + f(y) + '" class="' + (c || 'wd-tx') + '" text-anchor="' + (a || 'middle') + '">' + esc(s) + '</text>';
/* a polygon turned by deg about (cx, cy) */
const turn = (pts, deg, cx, cy) => pts.map(p => { const a = deg * D, x = p[0] - cx, y = p[1] - cy; return [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)]; });
const hexagon = (x, y, r, c, rot) => poly([0, 1, 2, 3, 4, 5].map(i => [x + r * Math.cos((60 * i + (rot || 0)) * D), y + r * Math.sin((60 * i + (rot || 0)) * D)]), c);

/* a pair of pliers: jaws to the left, two handles that open to the right; jaw = 'flat' | 'needle' | 'cut' */
function pliers(jaw, label, extra) {
  let b = '';
  const J = { flat: [[80, 112], [170, 104], [170, 136], [80, 128]], needle: [[30, 117], [170, 106], [170, 134], [30, 123]], cut: [[110, 104], [170, 100], [170, 140], [110, 136], [96, 120]] }[jaw];
  b += poly(J, 'wd-steel') + (jaw === 'cut' ? ln(98, 120, 168, 120, 'wd-ext') : ln(jaw === 'needle' ? 32 : 82, 120, 168, 120, 'wd-ext'));
  b += circ(190, 120, 18, 'wd-steel') + circ(190, 120, 5, 'wd-hole');
  b += poly([[200, 106], [470, 70], [476, 86], [206, 118]], 'wd-weld') + poly([[200, 134], [470, 170], [476, 154], [206, 122]], 'wd-weld');
  return svg(b + (extra || ''), label);
}

/* an open-end jaw at (x, y) facing left, s = size */
const openJaw = (x, y, s) => poly([[x - s * 1.3, y - s * 0.55], [x - s * 0.5, y - s], [x + s * 0.6, y - s * 0.8], [x + s * 0.9, y], [x + s * 0.6, y + s * 0.8], [x - s * 0.5, y + s], [x - s * 1.3, y + s * 0.55], [x - s * 0.45, y + s * 0.42], [x - s * 0.45, y - s * 0.42]], 'wd-steel');
/* a ring end at (x, y) with a 12-point opening */
const ring = (x, y, r) => circ(x, y, r, 'wd-steel') + hexagon(x, y, r * 0.55, 'wd-hole') + hexagon(x, y, r * 0.55, 'wd-hole', 30);

function squareTool(blade, stock, label, extra) {
  return svg(rect(60, 60, blade, 18, 'wd-steel') + rect(60, 60, stock[0], stock[1], stock[2] || 'wd-plate') +
    Array.from({ length: Math.floor((blade - stock[0]) / 20) }, (_, i) => ln(70 + stock[0] + i * 20, 60, 70 + stock[0] + i * 20, 68, 'wd-ext')).join('') + (extra || ''), label);
}

const T = {
  'ball-peen-hammer': () => svg(rect(110, 110, 330, 22, 'wd-plate', 8) + rect(440, 106, 40, 30, 'wd-weld', 8) +
    poly([[60, 62], [150, 62], [150, 180], [60, 180]], 'wd-steel') + pth('M150 80 L196 86 L196 156 L150 162 Z', 'wd-steel') +
    pth('M60 70 C30 70 30 172 60 172 Z', 'wd-steel'), 'Ball-peen hammer'),
  sledgehammer: () => svg(rect(140, 112, 340, 20, 'wd-plate', 8) + rect(40, 70, 100, 104, 'wd-steel', 6) + ln(40, 92, 140, 92, 'wd-ext') + ln(40, 152, 140, 152, 'wd-ext'), 'Sledgehammer'),
  'chipping-hammer': () => svg(rect(220, 112, 250, 18, 'wd-weld', 8) + poly([[30, 118], [210, 104], [230, 112], [230, 130], [210, 138], [30, 124]], 'wd-steel') +
    poly([[210, 104], [214, 40], [226, 40], [230, 112]], 'wd-steel') + ln(470, 121, 490, 121, 'wd-hook'), 'Welder’s chipping hammer'),
  'adjustable-wrench': () => svg(poly([[150, 110], [470, 100], [480, 120], [470, 140], [150, 130]], 'wd-steel') + circ(470, 120, 8, 'wd-hole') +
    poly([[40, 70], [150, 70], [160, 110], [110, 112], [100, 96], [60, 96]], 'wd-steel') + poly([[40, 170], [130, 170], [150, 130], [110, 128], [98, 144], [60, 144]], 'wd-steel') +
    rect(110, 138, 40, 14, 'wd-plate') + Array.from({ length: 5 }, (_, i) => ln(116 + i * 7, 138, 116 + i * 7, 152, 'wd-ext')).join(''), 'Adjustable wrench'),
  'combination-wrench': () => svg(openJaw(70, 120, 42) + rect(100, 110, 320, 20, 'wd-steel', 6) + ring(440, 120, 34), 'Combination wrench'),
  'open-end-wrench': () => svg(openJaw(70, 120, 42) + rect(100, 110, 320, 20, 'wd-steel', 6) + '<g transform="translate(520 0) scale(-1 1)">' + openJaw(70, 120, 34) + '</g>', 'Open-end wrench'),
  'box-end-wrench': () => svg(ring(80, 120, 38) + poly([[110, 108], [410, 108], [420, 120], [410, 132], [110, 132]], 'wd-steel') + ring(440, 120, 32), 'Box-end wrench'),
  'pipe-wrench': () => svg(rect(160, 110, 320, 22, 'wd-weld', 8) + poly([[40, 60], [170, 60], [170, 108], [70, 108], [70, 84], [40, 84]], 'wd-steel') +
    poly([[40, 130], [150, 130], [150, 160], [180, 160], [180, 180], [40, 180]], 'wd-steel') + Array.from({ length: 6 }, (_, i) => poly([[74 + i * 14, 108], [81 + i * 14, 100], [88 + i * 14, 108]], 'wd-ink') + poly([[44 + i * 14, 130], [51 + i * 14, 138], [58 + i * 14, 130]], 'wd-ink')).join('') +
    rect(140, 84, 30, 24, 'wd-plate') + Array.from({ length: 4 }, (_, i) => ln(144 + i * 7, 84, 144 + i * 7, 108, 'wd-ext')).join(''), 'Pipe wrench'),
  'allen-key': () => svg(poly([[100, 60], [122, 60], [122, 170], [100, 170]], 'wd-steel') + poly([[100, 160], [440, 160], [440, 182], [100, 182]], 'wd-steel') +
    hexagon(111, 50, 12, 'wd-steel', 30) + hexagon(460, 171, 12, 'wd-steel'), 'Hex key (Allen wrench)'),
  'flat-screwdriver': () => svg(rect(300, 98, 180, 44, 'wd-weld', 14) + rect(100, 112, 200, 16, 'wd-steel') + poly([[40, 116], [100, 112], [100, 128], [40, 124]], 'wd-steel') + rect(34, 114, 6, 12, 'wd-steel') +
    tx(60, 200, 'tip, end on:', 'wd-tx wd-sm', 'start') + rect(150, 188, 50, 8, 'wd-steel'), 'Slotted (flat blade) screwdriver'),
  'phillips-screwdriver': () => svg(rect(300, 98, 180, 44, 'wd-weld', 14) + rect(100, 112, 200, 16, 'wd-steel') + poly([[44, 120], [100, 112], [100, 128]], 'wd-steel') +
    tx(60, 200, 'tip, end on:', 'wd-tx wd-sm', 'start') + poly([[175, 176], [181, 188], [193, 192], [181, 196], [175, 208], [169, 196], [157, 192], [169, 188]], 'wd-steel'), 'Phillips screwdriver'),
  'slip-joint-pliers': () => pliers('flat', 'Combination slip-joint pliers', circ(190, 120, 9, 'wd-hole') + circ(204, 120, 9, 'wd-hole')),
  'needle-nose-pliers': () => pliers('needle', 'Needle-nose pliers'),
  'diagonal-cutters': () => pliers('cut', 'Diagonal cutting pliers'),
  'locking-pliers': () => svg(poly([[60, 110], [170, 102], [170, 120], [60, 118]], 'wd-steel') + poly([[60, 124], [170, 122], [170, 140], [60, 132]], 'wd-steel') +
    poly([[170, 98], [460, 92], [470, 106], [170, 116]], 'wd-steel') + circ(480, 99, 12, 'wd-plate') + poly([[180, 136], [430, 160], [424, 172], [176, 146]], 'wd-steel') +
    poly([[300, 148], [330, 150], [326, 156]], 'wd-weld'), 'Locking (vise-grip) pliers'),
  'c-clamp': () => svg(pth('M150 40 L380 40 L380 70 L180 70 L180 170 L380 170 L380 200 L150 200 Z', 'wd-steel') + rect(360, 76, 40, 14, 'wd-steel') +
    rect(372, 90, 16, 70, 'wd-plate') + rect(360, 150, 40, 10, 'wd-steel') + rect(330, 214, 100, 10, 'wd-steel') + ln(380, 200, 380, 214, 'wd-leg'), 'C-clamp', 240),
  'spring-clamp': () => svg(poly([[60, 100], [200, 110], [300, 70], [470, 60], [470, 80], [300, 92], [210, 118]], 'wd-weld') + poly([[60, 140], [200, 130], [300, 170], [470, 180], [470, 160], [300, 148], [210, 122]], 'wd-weld') +
    rect(40, 92, 30, 14, 'wd-steel') + rect(40, 134, 30, 14, 'wd-steel') + circ(205, 120, 16, 'wd-hook'), 'Spring clamp'),
  'bench-vise': () => svg(rect(120, 170, 280, 30, 'wd-steel') + rect(150, 70, 70, 100, 'wd-steel') + rect(240, 80, 120, 90, 'wd-steel') + rect(150, 60, 70, 14, 'wd-plate') + rect(240, 70, 70, 14, 'wd-plate') +
    rect(360, 116, 110, 12, 'wd-steel') + rect(460, 96, 10, 52, 'wd-steel') + rect(220, 100, 20, 10, 'wd-ext'), 'Bench vise'),
  hacksaw: () => svg(pth('M60 160 L60 70 L420 70 L420 160', 'wd-hook') + rect(60, 150, 360, 12, 'wd-steel') + Array.from({ length: 36 }, (_, i) => poly([[62 + i * 10, 162], [67 + i * 10, 168], [72 + i * 10, 162]], 'wd-ink')).join('') +
    pth('M420 80 L470 90 L480 170 L440 170 L420 150 Z', 'wd-weld'), 'Hacksaw'),
  file: () => svg(poly([[40, 112], [330, 104], [330, 136], [40, 128]], 'wd-steel') + Array.from({ length: 28 }, (_, i) => ln(50 + i * 10, 112 - i * 0.25, 58 + i * 10, 128 + i * 0.25, 'wd-ext')).join('') +
    poly([[330, 112], [380, 116], [380, 124], [330, 128]], 'wd-steel') + rect(370, 100, 110, 40, 'wd-plate', 12) +
    tx(60, 92, 'point', 'wd-tx wd-sm') + tx(190, 92, 'face', 'wd-tx wd-sm') + tx(320, 160, 'heel', 'wd-tx wd-sm') + tx(360, 160, 'tang', 'wd-tx wd-sm', 'start') + tx(430, 160, 'handle', 'wd-tx wd-sm'), 'Parts of a file'),
  'centre-punch': () => svg(poly([[60, 120], [100, 112], [100, 128]], 'wd-steel') + rect(100, 108, 300, 24, 'wd-steel') + Array.from({ length: 12 }, (_, i) => ln(200 + i * 12, 108, 194 + i * 12, 132, 'wd-ext')).join('') +
    poly([[400, 108], [450, 112], [450, 128], [400, 132]], 'wd-steel') + tx(80, 160, '90° point', 'wd-tx wd-sm'), 'Centre punch'),
  'prick-punch': () => svg(poly([[40, 120], [110, 112], [110, 128]], 'wd-steel') + rect(110, 108, 290, 24, 'wd-steel') + Array.from({ length: 12 }, (_, i) => ln(200 + i * 12, 108, 194 + i * 12, 132, 'wd-ext')).join('') +
    poly([[400, 108], [450, 112], [450, 128], [400, 132]], 'wd-steel') + tx(80, 160, '30° to 60° point', 'wd-tx wd-sm'), 'Prick punch'),
  'drift-punch': () => svg(rect(60, 114, 140, 12, 'wd-steel') + poly([[200, 114], [250, 106], [250, 134], [200, 126]], 'wd-steel') + rect(250, 106, 160, 28, 'wd-steel') + poly([[410, 106], [450, 110], [450, 130], [410, 134]], 'wd-steel'), 'Drift punch'),
  'cold-chisel': () => svg(poly([[50, 112], [110, 108], [110, 132], [50, 128]], 'wd-steel') + rect(110, 104, 300, 32, 'wd-steel') + poly([[410, 104], [450, 110], [450, 130], [410, 136]], 'wd-steel') + ln(50, 112, 50, 128, 'wd-leg'), 'Flat cold chisel'),
  'combination-square': () => squareTool(400, [70, 60, 'wd-plate'], 'Combination square', rect(66, 104, 50, 10, 'wd-hole') + circ(100, 72, 6, 'wd-weld')),
  'try-square': () => svg(rect(60, 60, 50, 150, 'wd-plate') + rect(110, 60, 330, 14, 'wd-steel') + Array.from({ length: 16 }, (_, i) => ln(120 + i * 20, 60, 120 + i * 20, 66, 'wd-ext')).join(''), 'Try square', 230),
  'framing-square': () => svg(rect(60, 30, 26, 190, 'wd-steel') + rect(60, 194, 420, 26, 'wd-steel') + Array.from({ length: 20 }, (_, i) => ln(90 + i * 19, 194, 90 + i * 19, 202, 'wd-ext')).join('') +
    Array.from({ length: 9 }, (_, i) => ln(78, 40 + i * 19, 86, 40 + i * 19, 'wd-ext')).join(''), 'Framing square', 230),
  'tape-measure': () => svg(rect(260, 60, 140, 130, 'wd-weld', 24) + circ(330, 125, 30, 'wd-steel') + rect(40, 168, 230, 18, 'wd-plate') + rect(36, 160, 8, 28, 'wd-steel') +
    Array.from({ length: 22 }, (_, i) => ln(50 + i * 10, 168, 50 + i * 10, 174 + (i % 4 ? 0 : 6), 'wd-ext')).join('') + rect(380, 70, 18, 30, 'wd-steel'), 'Tape measure'),
  calipers: () => svg(circ(260, 40, 16, 'wd-steel') + circ(260, 40, 6, 'wd-hole') + pth('M248 52 C150 80 150 200 220 220', 'wd-pipe') + pth('M272 52 C370 80 370 200 300 220', 'wd-pipe'), 'Outside calipers'),
  'vernier-calipers': () => svg(rect(60, 80, 420, 30, 'wd-steel') + poly([[60, 110], [100, 110], [100, 200], [80, 200]], 'wd-steel') + poly([[160, 70], [230, 70], [230, 130], [190, 130], [190, 200], [170, 200], [160, 130]], 'wd-plate') +
    Array.from({ length: 40 }, (_, i) => ln(102 + i * 9, 80, 102 + i * 9, 88 + (i % 5 ? 0 : 6), 'wd-ext')).join('') + poly([[70, 80], [80, 50], [92, 50], [96, 80]], 'wd-steel'), 'Vernier calipers'),
  dividers: () => svg(circ(260, 40, 16, 'wd-steel') + rect(254, 10, 12, 18, 'wd-steel') + ln(252, 52, 170, 220, 'wd-pipe') + ln(268, 52, 350, 220, 'wd-pipe') +
    pth('M180 150 Q260 120 340 150', 'wd-hook') + rect(296, 140, 26, 16, 'wd-plate'), 'Dividers'),
  scriber: () => svg(poly([[40, 120], [120, 114], [120, 126]], 'wd-steel') + rect(120, 112, 260, 16, 'wd-steel') + Array.from({ length: 14 }, (_, i) => ln(180 + i * 10, 112, 176 + i * 10, 128, 'wd-ext')).join('') +
    pth('M380 120 L440 120 L450 70', 'wd-pipe'), 'Scriber'),
  'spirit-level': () => svg(rect(40, 100, 440, 50, 'wd-plate', 6) + rect(220, 110, 80, 30, 'wd-band', 12) + circ(262, 125, 9, 'wd-hole') + ln(248, 110, 248, 140, 'wd-ln') + ln(276, 110, 276, 140, 'wd-ln') +
    rect(70, 110, 30, 30, 'wd-band', 12) + rect(420, 110, 30, 30, 'wd-band', 12), 'Spirit level'),
  'plumb-bob': () => svg(ln(260, 10, 260, 80, 'wd-leg') + poly([[240, 80], [280, 80], [286, 130], [260, 220], [234, 130]], 'wd-plate') + rect(252, 76, 16, 12, 'wd-steel'), 'Plumb bob', 240),
  'chalk-line': () => svg(rect(80, 70, 140, 110, 'wd-weld', 30) + circ(150, 125, 26, 'wd-steel') + rect(116, 180, 30, 20, 'wd-steel') + ln(220, 125, 470, 125, 'wd-cl') + rect(466, 115, 14, 20, 'wd-steel'), 'Chalk line'),
  'angle-grinder': () => svg(rect(160, 96, 300, 56, 'wd-weld', 24) + rect(110, 90, 60, 50, 'wd-steel', 8) + ln(60, 160, 220, 160, 'wd-pipe') + rect(70, 150, 140, 18, 'wd-steel') +
    pth('M70 150 Q140 120 210 150', 'wd-hook') + rect(200, 70, 30, 30, 'wd-steel', 6), 'Angle grinder'),
  'twist-drill': () => svg(rect(320, 110, 160, 22, 'wd-steel') + poly([[40, 121], [64, 108], [320, 108], [320, 134], [64, 134]], 'wd-steel') +
    Array.from({ length: 9 }, (_, i) => pth('M' + (70 + i * 28) + ' 108 Q' + (84 + i * 28) + ' 121 ' + (80 + i * 28) + ' 134', 'wd-ext')).join('') + tx(52, 160, '118°', 'wd-tx wd-sm'), 'Twist drill bit'),
  'wire-brush': () => svg(rect(160, 96, 320, 30, 'wd-plate', 10) + rect(40, 100, 150, 22, 'wd-steel') + Array.from({ length: 28 }, (_, i) => ln(44 + i * 5, 122, 44 + i * 5, 150, 'wd-ln')).join(''), 'Wire brush')
};

module.exports = T;

/* course picture names (lower case) → drawing; checked against the Intake 140 figure names */
module.exports.MATCH = [
  [/^hammers$/, 'ball-peen-hammer'], [/^sledgehammer$/, 'sledgehammer'], [/^chipping hammers$/, 'chipping-hammer'],
  [/^(adjustable wrench|crescent wrench)$/, 'adjustable-wrench'], [/^combination wrenches$/, 'combination-wrench'], [/^open-end wrench$/, 'open-end-wrench'],
  [/^(box end wrench|box-end wrench)$/, 'box-end-wrench'], [/^pipe wrench$/, 'pipe-wrench'], [/^(allen wrench|hexagon key\/ ?allen wrenche?s?)$/, 'allen-key'],
  [/^blade screwdrivers$/, 'flat-screwdriver'], [/^phillips screwdriver$/, 'phillips-screwdriver'],
  [/^combination slip-joint pliers$/, 'slip-joint-pliers'], [/^needle nose pliers$/, 'needle-nose-pliers'], [/^diagonal cutting pliers$/, 'diagonal-cutters'],
  [/^(locking pliers|locking or vise-grip pliers)$/, 'locking-pliers'], [/^(c-clamp|c-clamps)$/, 'c-clamp'], [/^spring clamp$/, 'spring-clamp'], [/^bench vise$/, 'bench-vise'],
  [/^(hacksaw|adjustable hacksaw)$/, 'hacksaw'], [/^parts of the file$/, 'file'], [/^(centre punch|centre punches)$/, 'centre-punch'], [/^prick punch$/, 'prick-punch'],
  [/^drift punch$/, 'drift-punch'], [/^chisel types$/, 'cold-chisel'], [/^combination square$/, 'combination-square'], [/^try square$/, 'try-square'],
  [/^framing square$/, 'framing-square'], [/^(measuring tapes|pocket tape)$/, 'tape-measure'], [/^calipers$/, 'calipers'], [/^vernier calipers$/, 'vernier-calipers'],
  [/^dividers$/, 'dividers'], [/^scribers$/, 'scriber'], [/^(spirit level|spirit levels)$/, 'spirit-level'], [/^plumb bob$/, 'plumb-bob'], [/^chalk line$/, 'chalk-line'],
  [/^angle grinder$/, 'angle-grinder'], [/^twist drill bits$/, 'twist-drill'], [/^wire brushes$/, 'wire-brush']
];
