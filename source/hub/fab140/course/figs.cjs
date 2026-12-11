'use strict';
/* Clean drawings for the Intake 140 picture games, in place of the pictures cropped from the course scans.
   Welds, welding symbols and sling legs reuse the Welder Intake 143 drawing code (weld143/wm-draw.js and
   weld143/decks/deck-figs.js). The few drawings those files lack are added below with the same classes.
   Each drawing is a standalone SVG file with its colours inside, so course.js shows it with a plain <img>.
   module.exports = { FIGS: { id: () => svg }, match(label) -> id or null, write(dir) -> [ids] } */
const fs = require('fs');
const path = require('path');
const WELD = path.join(__dirname, '..', '..', 'weld143');
const BASE = require(path.join(WELD, 'wm-draw.js'));
const Q = require(path.join(WELD, 'decks', 'deck-figs.js'))(BASE);
const TOOLS = require('./tools.cjs');

const D = Math.PI / 180;
const f = v => String(+(+v).toFixed(2));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const svg = (w, h, body, label) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label) + '">' + body + '</svg>';
const ln = (x1, y1, x2, y2, c) => '<line x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '" class="' + (c || 'wd-ln') + '"/>';
const poly = (pts, c) => '<polygon points="' + pts.map(p => f(p[0]) + ',' + f(p[1])).join(' ') + '" class="' + c + '"/>';
const rect = (x, y, w, h, c) => '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" class="' + c + '"/>';
const circ = (x, y, r, c) => '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" class="' + c + '"/>';
const pth = (d, c) => '<path d="' + d + '" class="' + (c || 'wd-ln') + '"/>';
const tx = (x, y, s, c, a) => '<text x="' + f(x) + '" y="' + f(y) + '" class="' + (c || 'wd-tx') + '" text-anchor="' + (a || 'middle') + '">' + esc(s) + '</text>';

/* Steel sections, drawn end-on to a common scale */
function section(kind) {
  const cx = 260, cy = 150;
  let b = '';
  if (kind === 'W') b = rect(cx - 90, cy - 110, 180, 18, 'wd-steel') + rect(cx - 90, cy + 92, 180, 18, 'wd-steel') + rect(cx - 7, cy - 92, 14, 184, 'wd-steel');
  if (kind === 'S') b = poly([[cx - 55, cy - 110], [cx + 55, cy - 110], [cx + 55, cy - 98], [cx + 7, cy - 88], [cx + 7, cy + 88], [cx + 55, cy + 98], [cx + 55, cy + 110], [cx - 55, cy + 110], [cx - 55, cy + 98], [cx - 7, cy + 88], [cx - 7, cy - 88], [cx - 55, cy - 98]], 'wd-steel');
  if (kind === 'C') b = poly([[cx - 40, cy - 110], [cx + 40, cy - 110], [cx + 40, cy - 98], [cx - 26, cy - 92], [cx - 26, cy + 92], [cx + 40, cy + 98], [cx + 40, cy + 110], [cx - 40, cy + 110]], 'wd-steel');
  if (kind === 'L') b = poly([[cx - 80, cy - 100], [cx - 62, cy - 100], [cx - 62, cy + 82], [cx + 100, cy + 82], [cx + 100, cy + 100], [cx - 80, cy + 100]], 'wd-steel');
  if (kind === 'T') b = rect(cx - 100, cy - 100, 200, 20, 'wd-steel') + rect(cx - 9, cy - 80, 18, 180, 'wd-steel');
  if (kind === 'HSS') b = rect(cx - 200, cy - 80, 160, 160, 'wd-steel') + rect(cx - 186, cy - 66, 132, 132, 'wd-hole') + rect(cx + 30, cy - 100, 160, 200, 'wd-steel') + rect(cx + 44, cy - 86, 132, 172, 'wd-hole');
  if (kind === 'RD') b = circ(cx, cy, 100, 'wd-steel');
  if (kind === 'HEX') b = poly([0, 1, 2, 3, 4, 5].map(i => [cx + 105 * Math.cos((30 + 60 * i) * D), cy + 105 * Math.sin((30 + 60 * i) * D)]), 'wd-steel');
  return svg(520, 300, b, 'Steel section, end view');
}

/* The five basic joints, each in section with its name */
function joints(only) {
  const J = {
    butt: (x, y) => rect(x - 70, y, 68, 16, 'wd-steel') + rect(x + 2, y, 68, 16, 'wd-steel'),
    tee: (x, y) => rect(x - 70, y + 20, 140, 16, 'wd-steel') + rect(x - 8, y - 40, 16, 60, 'wd-steel'),
    lap: (x, y) => rect(x - 70, y + 8, 100, 16, 'wd-steel') + rect(x - 30, y - 8, 100, 16, 'wd-steel'),
    corner: (x, y) => rect(x - 60, y + 20, 110, 16, 'wd-steel') + rect(x + 50, y - 40, 16, 76, 'wd-steel'),
    edge: (x, y) => rect(x - 70, y - 10, 140, 16, 'wd-steel') + rect(x - 70, y + 8, 140, 16, 'wd-steel')
  };
  if (only) return svg(260, 140, J[only](130, 60), only + ' joint');
  const names = [['butt', 'Butt'], ['tee', 'Tee'], ['lap', 'Lap'], ['corner', 'Corner'], ['edge', 'Edge']];
  let b = '';
  names.forEach((n, i) => { const x = 90 + (i % 3) * 170, y = i < 3 ? 70 : 210; b += J[n[0]](x + (i < 3 ? 0 : 85), y) + tx(x + (i < 3 ? 0 : 85), y + 62, n[1], 'wd-tx wd-big'); });
  return svg(520, 300, b, 'The five basic joints');
}

function fireTriangle() {
  const b = poly([[260, 30], [440, 270], [80, 270]], 'wd-band') + tx(260, 160, 'FIRE', 'wd-tx wd-big') +
    tx(150, 140, 'HEAT', 'wd-tx wd-big', 'end') + tx(370, 140, 'OXYGEN', 'wd-tx wd-big', 'start') + tx(260, 296, 'FUEL', 'wd-tx wd-big');
  return svg(520, 310, b, 'Fire triangle: heat, oxygen and fuel');
}

/* Neutral, carburizing and oxidizing oxy-acetylene flames */
function flames() {
  const flame = (y, inner, feather, name) => rect(20, y - 9, 70, 18, 'wd-steel') +
    pth('M90 ' + (y - 9) + ' Q' + (90 + inner * 0.6) + ' ' + (y - 30) + ' ' + (90 + inner * 2.6) + ' ' + y + ' Q' + (90 + inner * 0.6) + ' ' + (y + 30) + ' 90 ' + (y + 9) + ' Z', 'wd-band') +
    (feather ? pth('M90 ' + (y - 7) + ' Q' + (90 + feather * 0.5) + ' ' + (y - 18) + ' ' + (90 + feather) + ' ' + y + ' Q' + (90 + feather * 0.5) + ' ' + (y + 18) + ' 90 ' + (y + 7) + ' Z', 'wd-sheet') : '') +
    pth('M90 ' + (y - 6) + ' Q' + (90 + inner * 0.5) + ' ' + (y - 10) + ' ' + (90 + inner) + ' ' + y + ' Q' + (90 + inner * 0.5) + ' ' + (y + 10) + ' 90 ' + (y + 6) + ' Z', 'wd-weld') +
    tx(20, y - 26, name, 'wd-tx wd-big', 'start');
  const b = flame(60, 50, 0, 'Neutral') + flame(160, 46, 120, 'Carburizing (excess acetylene)') + flame(260, 30, 0, 'Oxidizing (excess oxygen)');
  return svg(520, 300, b, 'Three types of oxy-acetylene flame');
}

/* Plate positions for groove welds: 1G flat, 2G horizontal, 3G vertical, 4G overhead */
function positions() {
  const P = [['1G flat', (x, y) => rect(x - 70, y, 66, 14, 'wd-steel') + rect(x + 4, y, 66, 14, 'wd-steel') + ln(x, y - 30, x, y - 4, 'wd-leg')],
    ['2G horizontal', (x, y) => rect(x - 7, y - 60, 14, 56, 'wd-steel') + rect(x - 7, y + 4, 14, 56, 'wd-steel') + ln(x - 40, y, x - 12, y, 'wd-leg')],
    ['3G vertical', (x, y) => rect(x - 70, y - 30, 66, 60, 'wd-plate') + rect(x + 4, y - 30, 66, 60, 'wd-plate') + ln(x, y + 40, x, y - 40, 'wd-cl')],
    ['4G overhead', (x, y) => rect(x - 70, y - 14, 66, 14, 'wd-steel') + rect(x + 4, y - 14, 66, 14, 'wd-steel') + ln(x, y + 26, x, y + 4, 'wd-leg')]];
  let b = '';
  P.forEach((p, i) => { const x = 130 + (i % 2) * 260, y = 80 + Math.floor(i / 2) * 160; b += p[1](x, y) + tx(x, y + 78, p[0], 'wd-tx wd-big'); });
  return svg(520, 340, b, 'Groove weld test positions 1G to 4G');
}

function isoAxes() {
  const cx = 260, cy = 170, L = 130;
  const b = ln(cx, cy, cx, cy - L, 'wd-leg') + ln(cx, cy, cx + L * Math.cos(30 * D), cy + L * Math.sin(30 * D), 'wd-leg') + ln(cx, cy, cx - L * Math.cos(30 * D), cy + L * Math.sin(30 * D), 'wd-leg') +
    tx(cx + 40, cy + 6, '120°', 'wd-tx') + tx(cx - 40, cy + 6, '120°', 'wd-tx') + tx(cx, cy + 50, '120°', 'wd-tx') + ln(60, cy + L * Math.sin(30 * D), 460, cy + L * Math.sin(30 * D), 'wd-ext') +
    tx(cx + 150, cy + 62, '30°', 'wd-tx') + tx(cx - 150, cy + 62, '30°', 'wd-tx');
  return svg(520, 260, b, 'Isometric axes 120 degrees apart');
}

/* Sling hitches on a round load: vertical, choker and basket */
function hitches(only) {
  const H = {
    vertical: x => circ(x, 40, 11, 'wd-hook') + ln(x, 51, x, 150, 'wd-leg') + rect(x - 40, 150, 80, 60, 'wd-steel'),
    choker: x => circ(x, 40, 11, 'wd-hook') + ln(x, 51, x, 140, 'wd-leg') + circ(x, 180, 40, 'wd-steel') + pth('M' + (x - 40) + ' 180 A40 40 0 1 0 ' + x + ' 140', 'wd-leg'),
    basket: x => circ(x, 40, 11, 'wd-hook') + ln(x, 51, x - 40, 180, 'wd-leg') + ln(x, 51, x + 40, 180, 'wd-leg') + circ(x, 180, 40, 'wd-steel') + pth('M' + (x - 40) + ' 180 A40 40 0 0 0 ' + (x + 40) + ' 180', 'wd-leg')
  };
  if (only) return svg(260, 240, H[only](130), only + ' hitch');
  return svg(520, 260, H.vertical(90) + H.choker(260) + H.basket(430) + tx(90, 250, 'Vertical', 'wd-tx wd-big') + tx(260, 250, 'Choker', 'wd-tx wd-big') + tx(430, 250, 'Basket', 'wd-tx wd-big'), 'Vertical, choker and basket hitches');
}

function intermittent() {
  let b = rect(40, 96, 440, 16, 'wd-steel');
  [0, 1, 2, 3].forEach(i => { b += rect(40 + i * 120, 84, 60, 12, 'wd-weld'); });
  return svg(520, 150, b, 'Intermittent welds along a joint');
}

/* welding symbols drawn by the Intake 143 code, without the read-out under them */
const sym = o => () => Q.qsym(k => o[k]);

const FIGS = {
  'w-shape': () => section('W'), 's-beam': () => section('S'), channel: () => section('C'), angle: () => section('L'), tee: () => section('T'),
  tubing: () => section('HSS'), 'round-bar': () => section('RD'), 'hex-bar': () => section('HEX'),
  joints: () => joints(), 'butt-joint': () => joints('butt'), 'lap-joint': () => joints('lap'),
  fillet: () => Q.qfillet(k => ({ a: 10, b: 10, la: '', lb: '', lth: '', note: '' })[k]),
  'fillet-unequal': () => Q.qfillet(k => ({ a: 8, b: 14, la: '', lb: '', lth: '', note: '' })[k]),
  'fillet-dims': () => Q.qfillet(k => ({ a: 10, b: 10, la: 'leg', lb: 'leg', lth: 'throat', note: '' })[k]),
  groove: () => Q.qgroove(k => ({ t: 12, land: 2, gap: 3, ang: 30, type: 'V' })[k]),
  'sym-fillet': sym({ type: 'fillet', side: 'arrow', S: '6', tail: '' }),
  'sym-around': sym({ type: 'fillet', side: 'arrow', S: '6', around: 1 }),
  'sym-plug': sym({ type: 'plug', side: 'arrow', S: '20', N: '4', A: '', L: '', P: '' }),
  'sym-bevel-convex': sym({ type: 'bevel', side: 'arrow', S: '10', cont: 'convex', fin: 'G' }),
  'sym-groove-size': sym({ type: 'V', side: 'arrow', S: '10', E: '12', R: '3', A: '60' }),
  'sym-complex': sym({ type: 'V', side: 'both', S: '10', R: '3', A: '60', field: 1, around: 0 }),
  'fire-triangle': fireTriangle, flames, positions, 'iso-axes': isoAxes,
  hitches: () => hitches(), choker: () => hitches('choker'), basket: () => hitches('basket'),
  bridle: () => Q.qsling(k => ({ a: 30, lw: '', la: '', lt: ' ', note: '' })[k]),
  intermittent
};
for (const k of Object.keys(TOOLS)) if (typeof TOOLS[k] === 'function') FIGS[k] = TOOLS[k];

/* course picture names → drawing; a name not listed here becomes text */
const MATCH = [
  [/^(wide flange|the w)$/, 'w-shape'], [/^(s-beam|the standard beam \(s\))$/, 's-beam'], [/^(channel shape|standard channel \(c\))$/, 'channel'],
  [/^angle shape$/, 'angle'], [/^tee shape$/, 'tee'], [/^square and rectangular tubing$/, 'tubing'], [/^round bar$/, 'round-bar'], [/^hexagon bar$/, 'hex-bar'],
  [/^(five basic weld joints|the five basic joints)$/, 'joints'], [/^fillet weld$/, 'fillet'], [/^fillet weld with unequal legs$/, 'fillet-unequal'],
  [/^fillet weld dimensions$/, 'fillet-dims'], [/^(groove welds|cross-section of a groove weld)$/, 'groove'],
  [/^elements of a welding symbol$/, 'sym-fillet'], [/^weld-all-around symbol on a welding symbol$/, 'sym-around'],
  [/^plug welding symbol giving four dimensions$/, 'sym-plug'], [/^bevel weld ground convex contour symbol$/, 'sym-bevel-convex'],
  [/^specifying groove weld sizes$/, 'sym-groove-size'], [/^complex welding symbol$/, 'sym-complex'],
  [/^fire triangle$/, 'fire-triangle'], [/^types of flame$/, 'flames'], [/^welding positions for butt joints$/, 'positions'], [/^isometric axes$/, 'iso-axes'],
  [/^three types of slings$/, 'hitches'], [/^(pair of choker hitches|double choker hitches)$/, 'choker'], [/^double basket hitch$/, 'basket'],
  [/^bridle hitches$/, 'bridle'], [/^intermittent welds$/, 'intermittent']
].concat(TOOLS.MATCH);
const match = label => { const l = label.trim().toLowerCase(); const m = MATCH.find(r => r[0].test(l)); return m ? m[1] : null; };

const STYLE = '<style>svg{--ink:#1A1512;--slate:#4A4E54;--red:#D2181F;--red-text:#B5141B;--gold:#FFBC00;--gold-tint:#FFF8E6;--line:#E5E0DA;--muted:#625D58;--bg:#F7F4F1;--surface:#FFFFFF;--font-body:Arial,Helvetica,sans-serif}' +
  '.wd-ln,.wd-leg{stroke:var(--ink);stroke-width:2.5;fill:none}.wd-ext{stroke:var(--muted);stroke-width:1}.wd-dim{stroke:var(--slate);stroke-width:1.2}.wd-cl{stroke:var(--red);stroke-width:1.5;stroke-dasharray:8 4 2 4}.wd-arc{stroke:var(--red-text);stroke-width:1.5;fill:none}' +
  '.wd-steel{fill:var(--slate);stroke:var(--ink);stroke-width:1}.wd-plate{fill:var(--gold);stroke:var(--ink);stroke-width:1}.wd-sheet{fill:var(--gold-tint);stroke:var(--ink);stroke-width:1.5}.wd-weld{fill:var(--red);stroke:var(--ink);stroke-width:1}.wd-hole{fill:var(--surface)}.wd-hook{fill:none;stroke:var(--ink);stroke-width:3}' +
  '.wd-throat{stroke:var(--gold);stroke-width:3}.wd-band{fill:var(--gold-tint);stroke:var(--gold);stroke-width:2}.wd-badm{fill:var(--red)}.wd-pipe{fill:none;stroke:var(--slate);stroke-width:12;stroke-linecap:round;stroke-linejoin:round}.wd-ink{fill:var(--ink);stroke:var(--ink);stroke-width:1}' +
  '.wd-tx,.wd-dt{font:600 14px var(--font-body);fill:var(--ink)}.wd-dt{font-size:13px;fill:var(--red-text)}.wd-sm{font-size:12px;font-weight:400}.wd-big{font-size:16px;font-weight:700}.wd-on{fill:var(--surface)}</style>';

/* a white card behind the drawing, the shared style inside it */
function standalone(s) {
  const vb = s.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
  return s.replace(/(<svg[^>]*>)/, '$1' + STYLE + '<rect x="' + vb[0] + '" y="' + vb[1] + '" width="' + vb[2] + '" height="' + vb[3] + '" fill="white"/>');
}

function write(dir, ids) {
  fs.mkdirSync(dir, { recursive: true });
  for (const f of fs.readdirSync(dir)) if (f.endsWith('.svg')) fs.unlinkSync(path.join(dir, f));
  for (const id of ids) fs.writeFileSync(path.join(dir, id + '.svg'), standalone(FIGS[id]()) + '\n');
  return ids;
}

module.exports = { FIGS, match, write };

if (require.main === module) {
  const out = process.argv[2] || path.join(__dirname, 'fig-preview');
  console.log(write(out, Object.keys(FIGS)).length + ' drawings in ' + out);
}
