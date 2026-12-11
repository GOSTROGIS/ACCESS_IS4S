'use strict';
/* A drawing for every recall, spot-the-mistake, guided, practice and check slide of the Intake 143 decks.
   module.exports(LESSONS) adds them to the lesson objects in lessons.cjs:
     recall.fig, mistake.fig, together.qfig (the guided slide; together.fig stays on the compare slide), practise[i].fig, check[i].fig.
   q-figures (deck-figs.js) show what the question gives and mark the unknown "?". They never show the answer.
   Spot-the-mistake slides show the correction on the same slide, so they may use an answer drawing from wm-draw.js.
   Every number in a label is taken from the question or its answer key in lessons.cjs. */
const bar = (parts, tot, note) => ['qbar', { parts, tot: tot || '', note: note || '' }];
const grp = (n, ln, ls, lt, note) => ['qgroups', { n, ln, ls, lt, note: note || '' }];
const ex = (e, note) => ['qexpr', { e, note: note || '' }];
const line = (lo, hi, x, lx, note, n) => ['qline', { lo, hi, x, lx, note: note || '', n: n || 10 }];
const rc = (l, w, ll, lw, inn, diag, note) => ['qrect', { l, w, ll, lw, in: inn || '', diag: diag || '', note: note || '' }];
const tri = (a, b, o) => ['qtri', Object.assign({ a, b }, o)];
const cir = (ld, asks, o) => ['qcirc', Object.assign({ ld, asks }, o || {})];
const bx = (l, w, h, ll, lw, lh, note) => ['qbox', { l, w, h, ll, lw, lh, note: note || '' }];
const cyl = (ld, ll, note, thin) => ['qcyl', { ld, ll, note: note || '', thin: thin ? 1 : 0 }];
const rule = (from, v, lv, span) => ['qrule', { from, v, lv, span: span || 1 }];
const conv = (a, b, by, by2) => ['qconv', { a, b, by: by || '', by2: by2 || '' }];
const cols = (vals, unit, note, lo) => ['qbars', { vals, unit, note: note || '', lo: lo || 0 }];
const ang = (kind, a, b, la, lb, lc) => ['qang', { kind, a, b, la, lb, lc: lc || '' }];
const grv = o => ['qgroove', o];
const fil = (a, b, la, lb, lth, note) => ['qfillet', { a, b, la, lb, lth: lth || '', note: note || '' }];
const slg = (a, lw, la, o) => ['qsling', Object.assign({ a, lw, la }, o || {})];
const beam = (L, items, dims, o) => ['qbeam', Object.assign({ L, items, dims: dims || [] }, o || {})];
const tol = (nom, meas, o) => ['qtol', Object.assign({ nom, meas: meas || '' }, o || {})];
const pan = (L, W, d, lbase, ld, o) => ['qpan', Object.assign({ L, W, d, lbase, ld }, o || {})];
const bead = (set, note) => ['qbead', { set, note: note || '' }];
const tbl = (rows, o) => ['qtable', Object.assign({ rows, head: 1 }, o || {})];
const list = (rows, o) => ['qtable', Object.assign({ rows, cw: [1.6, 1] }, o || {})];
const nest = (a, b) => ['qnest', { L: 2400, W: 1200, a, b, la: String(a), lb: String(b), lL: '2400', lW: '1200' }];
const sc = (ld, s, lr) => ['qscale', { ld, sc: s, lr }];
const off = (a, lo, lt, lr) => ['qoffset', { a, lo, lt, lr: lr || '', la: a + '°' }];
const gas = (lc, lf, asks) => ['qgas', { lc, lf, asks }];
const sym = o => ['qsym', o];
const jnt = (ll, lp, lL, note) => ['qjoint', { ll, lp, lL, note: note || '' }];
const col = (n, lh, lsec, lpl, note) => ['qcols', { n, lh, lsec, lpl, note }];
const T153 = list([['angle from vertical', 'use'], ['up to 30°', '90% of WLL'], ['over 30° to 45°', '70% of WLL'], ['over 45° to 60°', '50% of WLL'], ['over 60°', 'engineered lift only']], { head: 1, cw: [1.2, 1] });
const TRI45 = note => tri(1, 1, { lb: 'adjacent', la: 'opposite', lc: 'hypotenuse', ang: '45°', note });

const F = {
  whole: { recall: grp(6, '6 groups', '45', '?'), mistake: ['cutbar', { L: 6000, p: 450, kerf: 0 }],
    together: bar([['300', 300], ['300', 300], ['300', 300], ['…', 1500]], '2400 mm bar', '3 mm saw kerf at every cut. Pieces = ?'),
    practise: [bar([['112', 112], ['98', 98], ['104', 104], ['120', 120], ['96', 96]], '? kg'), bar([['4', 4], ['4', 4], ['4', 4], ['…', 13]], '25 kg box', '3 jobs a week. Full weeks = ?')],
    check: [bar([['300', 300], ['300', 300], ['…', 1800]], '2400 mm bar', 'Pieces = ?'), grp(14, '14 welders', '3 a day', '5 days: ? discs')] },
  calc: { recall: grp(6, '6 boxes', '48', 'about ? rods'), mistake: ex('120 − 20 ÷ 4', '÷ comes before −'), together: ex('6 × 48 − 15'),
    practise: [ex('250 − 3 × 45'), ex('( 250 − 3 ) × 45'), rc(14, 14, '14', '14', 'area = ?')], check: [ex('36 + 64 ÷ 8'), ex('√ ( 4 × 9 )')] },
  estim: { recall: bar([['450', 450], ['450', 450], ['450', 450], ['…', 4650]], '6 m bar', 'Pieces = ?'), mistake: line(271, 272, 271.296, '271.296 kg', 'A lift plan rounds up'),
    together: line(100, 200, 168.3, '168.3', 'Round 3.14 and 168.3, then multiply'),
    practise: [line(18.4, 18.5, 18.437, '18.437'), line(20, 30, 29, '29', '612 ÷ 29 is about 600 ÷ ?')], check: [line(152, 153, 152.46, '152.46'), ex('7.85 × 0.36 × 12', 'Round each number first')] },
  order: { recall: grp(21, '21 groups', '48', 'about ?'), mistake: ex('6000 − 4 × 450', '× comes before −'),
    together: bar([['450 + 3', 453], ['450 + 3', 453], ['450 + 3', 453], ['450 + 3', 453], ['450 + 3', 453], ['?', 135]], '2400 mm bar', 'Offcut = ?'),
    practise: [ex('12 + 8 × 3'), rc(900, 600, '900', '600', 'P = 2 × (900 + 600) = ?')], check: [ex('100 − 6 ÷ 2'), ex('3 × ( 250 + 2 ) + 40')] },
  roots: { recall: ex('2 × ( 600 + 400 )'), mistake: ['square', { s: 6 }], together: rc(1, 1, '?', '?', 'area 2500 mm²'),
    practise: [rc(1, 1, '14', '14', 'area = ?'), rc(1, 1, '?', '?', 'area 144')], check: [ex('2 × 2 × 2 × 2 × 2', '2⁵ is five 2s multiplied'), ex('√ ( 9² + 12² )')] },
  frac: { recall: rule(0, 0.5, '8/16'), mistake: rule(3, 3.625, '3 10/16″'), together: rule(4, 4.6875, '4 11/16″ = ? mm'),
    practise: [rule(0, 0.75, '12/16'), rule(1, 1.875, '1 7/8″'), conv('5/16″', '? mm', '1 in = 25.4 mm'), rule(2, 2.6875, '2.6875″')], check: [rule(0, 0.875, '14/16'), conv('3 1/4″', '? mm', '1 in = 25.4 mm')] },
  fracadd: { recall: rule(0, 0.375, '3/8 = ?/16'), mistake: bar([['5/8 = 10/16', 10], ['3/16', 3]], '13/16'), together: bar([['2 3/4', 2.75], ['1 5/16', 1.3125], ['7/8', 0.875]], '? ″'),
    practise: [bar([['1 3/16', 1.1875], ['?', 2.3125]], '3 1/2″'), bar([['5 3/8', 5.375], ['5 3/8', 5.375], ['5 3/8', 5.375]], '?', 'Add a 1/8″ kerf for each of the 3 cuts')],
    check: [bar([['7/8', 14], ['3/16', 3]], '? ″'), bar([['4 7/16', 4.4375], ['?', 5.5625]], '10″')] },
  fracmul: { recall: bar([['5/16', 5], ['3/8', 6]], '?'), mistake: grp(24, '36″ bar', '1 1/2', '36 ÷ 1.5 = 24 pieces'), together: grp(5, '5 equal spaces', '?', '47 1/4″'),
    practise: [grp(8, '8 pieces', '2 3/4', '? ″'), bar([['3/4 = ?', 24], ['', 8]], '32″')], check: [grp(40, '? tabs', '3/8', '15″'), grp(5, '5 pieces', '1 5/8', '? ″')] },
  fdp: { recall: rule(0, 0.375, '3/8 = 0.?'), mistake: bar([['$1.85', 1.85], ['+ $0.20', 0.2]], '$2.05 per kg', 'Percent change = change ÷ old price × 100'), together: rule(0, 0.4375, '7/16'),
    practise: [bar([['12 kg', 12], ['', 228]], '240 kg order', 'Scrap = ? %'), bar([['90%', 90], ['10% CO₂ = ? L', 10]], '3540 L')], check: [rule(0, 0.8125, '0.8125″ = ?/16'), bar([['18 kg used', 18], ['', 7]], '25 kg box', 'Used = ? %')] },
  avg: { recall: bar([['25% = ?', 20], ['', 60]], '80'), mistake: cols([24, 25, 24, 2], 'V', 'One reading does not belong'), together: cols([9.6, 9.8, 9.5, 9.7, 9.9], 'mm', 'Average = ?', 9),
    practise: [cols([150, 160, 145, 155], 'mm/min', 'Average = ?', 120), bar([['30 h done', 30], ['', 10]], '40 h job', 'Done = ? %')], check: [cols([22, 24, 23, 25], 'V', 'Average = ?', 18), bar([['price = ?', 95], ['5% off', 5]], '$480 order')] },
  ftin: { recall: grp(3, '3 ft', '12 in', '? in'), mistake: conv('0.35 ft', '4.2 in', '× 12: twelve inches in a foot'), together: conv('5′-7 1/2″', '? ft', 'inches ÷ 12 = part of a foot'),
    practise: [conv('12.6 ft', '12′- ? ″', 'decimal part × 12 = inches'), conv('150 mm', '? in', '1 in = 25.4 mm')], check: [conv('1/2″', '? mm', '1 in = 25.4 mm'), conv('20 ft', '? m', '1 ft = 0.3048 m')] },
  metric: { recall: cols([9.6, 9.8, 9.7], 'mm', 'Average = ?', 9), mistake: rc(1, 1, '1 m = 1000 mm', '1000 mm', '1 m² = 1 000 000 mm²'), together: conv('8478 g', '? kg', '1 kg = 1000 g'),
    practise: [conv('0.75 m', '? mm', '1 m = 1000 mm'), conv('1.2 m²', '? mm²', '1 m² = 1 000 000 mm²')], check: [conv('3500 mL', '? L', '1 L = 1000 mL'), conv('0.002 m³', '? L', '1 m³ = 1000 L')] },
  gas: { recall: bx(1, 1, 1, '1 m', '1 m', '1 m', '1 m³ = ? litres'), mistake: conv('15 L/min', '31.8 CFH', '1 CFH = 0.4719 L/min'), together: gas('125 ft³', '25 CFH', ['lasts ? h of arc']),
    practise: [conv('12 L/min', '? CFH', '1 CFH = 0.4719 L/min'), bx(1.2, 0.8, 0.6, '1.2 m', '0.8 m', '0.6 m', '? litres')], check: [conv('30 CFH', '? L/min', '1 CFH = 0.4719 L/min'), gas('300 ft³', '30 CFH', ['lasts ? h of arc'])] },
  gasuse: { recall: conv('20 CFH', '? L/min', '1 CFH = 0.4719 L/min'), mistake: bar([['arc on: gas flows', 1], ['arc off: no gas', 2]], '8-hour shift'), together: gas('', '25 CFH', ['3.5 h of arc', 'used = ? ft³']),
    practise: [gas('', '12 L/min', ['45 min of arc', 'used = ? L']), bar([['540', 540], ['540', 540], ['…', 2460]], '3540 L cylinder', 'Full jobs = ?')], check: [gas('', '18 L/min', ['2 h of arc', 'used = ? L']), conv('125 ft³', '? L', '1 ft³ = 28.317 L')] },
  ratio: { recall: bar([['75', 75], ['25', 25]], '', '75 : 25 = ? : ?'), mistake: tbl([['welders', 'hours'], ['3', '16'], ['4', '12']]), together: tbl([['weld', 'rods'], ['1.5 m', '12'], ['4 m', '?']]),
    practise: [bar([['90', 90], ['10', 10]], '', '90 : 10 = ? : ?'), tbl([['wire', 'brackets'], ['7 kg', '21'], ['15 kg', '?']])], check: [tbl([['fitters', 'hours'], ['2', '9'], ['3', '?']]), bar([['4 parts = ?', 4], ['1 part = ?', 1]], '200 L')] },
  scale: { recall: sc('1 mm', '1 : 10', '? mm'), mistake: sc('60 mm', '1 : 20', '1200 mm'), together: sc('2 3/8″', '1/4″ = 1′-0″', '?'),
    practise: [sc('60 mm', '1 : ?', '1200 mm'), sc('64 mm', '1 : 5', '? mm')], check: [sc('37 mm', '1 : 50', '? mm'), sc('3 1/4″', '1/2″ = 1′-0″', '?')] },
  formula: { recall: rc(1, 1, '?', '?', 'area 144'), mistake: rc(1.2, 0.6, '1.2 m', '0.6 m', 'P = 2 × (L + W)'), together: conv('0.02 m³', '? kg', 'weight = volume × 7850'),
    practise: [rc(2.5, 0.6, '2.5 m', 'W = ?', 'A = 1.5 m²'), rc(2400, 1200, '2400', '1200', 'P = ?')], check: [cir('D = ?', ['C = 942.5 mm', 'C = π × D']), bx(2, 1, 0.01, '2 m', '1 m', '0.01 m', 'V = ? m³')] },
  area: { recall: rc(3, 2, '3 m', '2 m', 'A = ?'), mistake: cir('600 mm', ['r = 300 mm', 'A = π × r²']), together: rc(1200, 800, '1200', '800', 'P = ?   A = ?'),
    practise: [cir('168.3 mm', ['weld round it = ?'], { inner: 0.9 }), cir('400 mm', ['A = ? m²'])], check: [rc(450, 250, '450', '250', 'P = ?'), tri(0.4, 0.5, { la: '0.4 m', lb: '0.5 m', note: 'A = ? m²' })] },
  circ: { recall: tri(200, 300, { la: '200', lb: '300', note: 'A = ?' }), mistake: ['ring', { id: 210, t: 5 }], together: cir('OD 168.3 mm', ['weld length = ?'], { inner: 0.9 }),
    practise: [cir('', ['ID 500 mm', '10 mm plate', 'stretchout = ?'], { inner: 0.86 }), cir('250 mm', ['A = ? mm²'])], check: [cir('OD 400 mm', ['8 mm plate', 'stretchout = ?'], { inner: 0.88 }), cir('60.3 mm', ['C = ?'], { inner: 0.85 })] },
  vol: { recall: rc(2, 1.5, '2 m', '1.5 m', 'A = ?'), mistake: bx(2.4, 1.2, 0.012, '2.4 m', '1.2 m', '12 mm = 0.012 m'), together: cyl('0.6 m', '1.5 m', '? litres'),
    practise: [bx(1.2, 0.8, 0.6, '1.2 m', '0.8 m', '0.6 m', '? litres'), bx(3, 0.5, 0.1, '3 m', '50 mm', '10 mm', 'V = ? m³')], check: [cyl('25 mm', '6 m', 'V = ? m³', 1), conv('0.25 m³', '? L', '1 m³ = 1000 L')] },
  nest: { recall: rc(2400, 1200, '2400', '1200', 'A = ? m²'), mistake: ['nest', { L: 2400, W: 1200, a: 450, b: 250 }], together: nest(300, 200),
    practise: [nest(500, 350), bar([['12 parts', 2.1], ['scrap = ? %', 0.78]], '2.88 m² plate')], check: [nest(400, 400), nest(600, 250)] },
  wplate: { recall: bx(1, 1, 1, '1 m', '1 m', '1 m', '1 m³ of steel = ? kg'), mistake: bx(300, 300, 20, '300 mm = 0.3 m', '0.3 m', '20 mm = 0.02 m'), together: cyl('25 mm', '6 m', 'Weight = ? kg', 1),
    practise: [bx(300, 300, 20, '300', '300', '20', 'Weight = ? kg'), bx(3, 0.5, 0.1, '3 m', '50', '10', 'Weight = ? kg')], check: [cyl('20 mm', '1.5 m', 'Weight = ? kg', 1), bx(3000, 1500, 10, '3000', '1500', '10', 'Weight = ? kg')] },
  wshape: { recall: tbl([['designation', 'what the 27 means'], ['W200x27', '?']]), mistake: ['shape', { shape: 'W', len: 6 }], together: cir('OD 168.3 mm', ['6 m long', 'weight = ? kg'], { inner: 0.915, lt: 'wall 7.11 mm' }),
    practise: [tbl([['shape', 'kg/m', 'length', 'kg'], ['C200x17', '17.1', '5 m', '?']]), tbl([['shape', 'kg/m', 'length', 'kg'], ['L102x102x9.5', '14.6', '2.4 m', '?']], { cw: [1.6, 1, 1, 1] })],
    check: [tbl([['shape', 'kg/m', 'pieces', 'length', 'kg'], ['C200x17', '17.1', '6', '4.5 m', '?']]), conv('26.6 kg/m', '? lb/ft', 'kg/m × 0.672 = lb/ft')] },
  deposit: { recall: tri(6, 6, { la: '6', lb: '6', note: 'A = ? mm²' }), mistake: bar([['weld metal', 60], ['stubs, spatter, slag', 40]], 'electrodes bought'), together: fil(8, 8, '8', '8', '', '5 m of weld: ? kg'),
    practise: [fil(10, 10, '10', '10', '', '3 m of weld: ? kg'), bar([['weld metal 2.5 kg', 90], ['', 10]], 'wire to order = ? kg', '90% of the wire ends up in the weld')],
    check: [fil(5, 5, '5', '5', '', '20 m of weld: ? kg'), bar([['weld metal 1.9625 kg', 60], ['', 40]], 'electrodes to order = ? kg', '60% of the electrode ends up in the weld')] },
  heat: { recall: bead([], 'Heat goes in along the weld'), mistake: conv('2.5 mm/s', '150 mm/min', '× 60: sixty seconds in a minute'), together: bead(['24 V', '150 A', '8 in/min'], 'H = ? kJ/in'),
    practise: [bead(['22 V', '200 A', '250 mm/min'], 'H = ? kJ/mm'), bead(['450 mm', '90 s', '? mm/min'])], check: [bead(['28 V', '250 A', '12 in/min'], 'H = ? kJ/in'), bead(['same volts', 'same amps', 'speed × 2'], 'H = ?')] },
  wps: { recall: bead(['24 V', '180 A', '150 mm/min'], 'H = ? kJ/mm'), mistake: tbl([['process', 'k'], ['SAW', '1.0'], ['SMAW, GMAW, FCAW', '0.8'], ['GTAW', '0.6']], { cw: [2, 1] }), together: bead(['24 V', '180 A', '150 mm/min'], '× k = 0.8: H = ? kJ/mm'),
    practise: [bead(['22 V', '200 A', '? mm/min'], 'WPS maximum 1.2 kJ/mm'), conv('1.0 kJ/mm', '? kJ/mm', 'heat input = arc energy × k', 'GTAW: k = 0.6')], check: [bead(['25 V', '160 A', '? in/min'], 'WPS maximum 30 kJ/in'), bead(['same volts', 'amps + 10%', 'same speed'], 'H = ?')] },
  chain: { recall: bar([['150', 150], ['?', 600], ['300', 300], ['150', 150]], '1200'), mistake: beam(400, [[50, '50'], [175, '175'], [320, '320']], [], { plain: 1, note: 'Every size is measured from the left edge' }),
    together: bar([['600', 600], ['600', 600], ['?', 750], ['450', 450]], 'overall 2400'),
    practise: [beam(460, [[75, '75'], [225, '225'], [400, '400']], [], { plain: 1, note: 'From the datum edge. Spacings = ?' }), bar([['125', 125], ['?', 650], ['125', 125]], 'overall 900')],
    check: [bar([['450', 450], ['700', 700], ['700', 700], ['?', 1150]], 'overall 3000'), bar([['300', 300], ['400', 400], ['250', 250]], 'overall 960 ?')] },
  tol: { recall: tol('250', '', { llo: ' ', lhi: '250 + 1.5 = ?' }), mistake: ['tol', { tlS: 1500, tlP: 3, tlM: 3, tlX: 1496.5 }], together: tol('600 +0 / −2', '600.8'),
    practise: [tol('75 ± 0.5'), bar([['± 0.8', 1], ['± 0.8', 1], ['± 0.8', 1], ['± 0.8', 1], ['± 0.8', 1]], 'worst stack = ± ?')], check: [tol('320 ± 2', '321.9'), tol('45° ± 1°', '43.5°')] },
  symread: { recall: tol('250 ± 1.5', '', { llo: ' ', lhi: 'largest = ?' }), mistake: sym({ type: 'fillet', side: 'other' }), together: sym({ type: 'fillet', side: 'both', S: '6' }),
    practise: [sym({ type: 'fillet', side: 'arrow', S: '5/16', L: '8' }), sym({ type: 'fillet', side: 'arrow', around: 1 })], check: [sym({ type: 'fillet', side: 'arrow', S: '3/8', around: 1, field: 1 }), sym({ type: 'fillet', side: 'both', S: '8', L: '450' })] },
  symint: { recall: sym({ type: 'fillet', side: 'arrow' }), mistake: jnt('2', '6 pitch', '', 'Gap = pitch − length = 4″'), together: jnt('50', '150 pitch', '1200 mm joint'),
    practise: [jnt('3', '8 pitch', '48″ joint', 'How many segments?'), sym({ type: 'spot', side: 'arrow', N: '6', P: '40' })], check: [sym({ type: 'fillet', side: 'both', L: '2', P: '6' }), jnt('75', '250 pitch', '', 'Gap = ?')] },
  angles: { recall: ang('line', 90, 0, '?', '?'), mistake: conv('45′', '0.75°', '60 minutes = 1 degree'), together: ang('line', 53, 0, '?', '127°'),
    practise: [ang('tri', 65, 72, '65°', '72°', '?'), conv('15° 20′', '? °', 'minutes ÷ 60 = part of a degree')], check: [ang('point', 120, 95, '120°', '95°', '?'), conv('37.5°', '37° ? ′', 'decimal part × 60 = minutes')] },
  pyth: { recall: rc(1, 1, '5', '5', 'area = ?'), mistake: tri(2, 1.5, { la: '?', lb: '1.5 m', lc: '2.5 m' }), together: rc(2.4, 1.8, '2.4 m', '1.8 m', '', '?'),
    practise: [tri(600, 800, { la: '600', lb: '800', lc: '?' }), tri(500, 1200, { la: '500', lb: '?', lc: '1300' })], check: [rc(1200, 900, '1200', '900', '', '?'), rc(4, 3, ' ', ' ', 'other diagonal: 1497', '1503')] },
  cons: { recall: tri(3, 4, { la: '3', lb: '4', lc: '5' }), mistake: ['bisect', { step: 3 }], together: ['bisect', { step: 1 }],
    practise: [tri(300, 400, { la: '300', lb: '400', lc: '?' }), ang('line', 75, 0, '75° ÷ 2 = ?', ' ')], check: [tri(3, 4, { la: '3 × 0.25', lb: '4 × 0.25', lc: '5 × 0.25' }), bar([['?', 320], ['?', 320]], '640 mm')] },
  pan: { recall: pan(300, 200, 50, '300 × 200', '50', { lbl: '300 + 2 × 50 = ?', lbw: ' ' }), mistake: ['pan', { L: 300, W: 200, d: 50 }], together: pan(500, 250, 40, '500 × 250', '40'),
    practise: [pan(300, 200, 50, 'area left = ?', '50', { lbl: '400', lbw: '300' }), rc(580, 330, '580', '330', '', '?')], check: [pan(250, 250, 30, '250 × 250', '30'), rc(580, 330, ' ', ' ', 'other diagonal: 671', '667')] },
  trig: { recall: rc(4, 3, '4', '3', '', '?'), mistake: tri(1, 1.732, { la: 'opposite', lb: 'adjacent', lc: 'hypotenuse', ang: '30°', note: 'In DEG: sin 30° = 0.5' }), together: tri(300, 1200, { la: '300', lb: '1200', ang: '?' }),
    practise: [tri(600, 1039, { la: '600', lc: '?', ang: '30°' }), tri(574, 819, { lb: '?', lc: '1000', ang: '35°' })], check: [tri(500, 500, { la: '500', lb: '500', ang: '?' }), tri(1.732, 1, { la: '?', lc: '2 m', ang: '60°' })] },
  bevel: { recall: ang('line', 52, 0, '52°', '?'), mistake: ['groove', { t: 12, land: 2, gap: 3, ang: 30, type: 'v' }], together: grv({ t: 8, land: 1.5, gap: 2.5, ang: 37.5, type: 'v', lang: '37.5°', lgr: 'groove angle = ?' }),
    practise: [grv({ t: 12, land: 2, gap: 3, ang: 35, type: 'v', lang: '?', lgr: 'groove angle 70°' }), grv({ t: 10, land: 1.5, gap: 0, ang: 37.5, type: 'bevel', lt: '10', lland: '1.5', lang: '37.5°', ltop: '?' })],
    check: [grv({ t: 12, land: 2, gap: 3, ang: 45, type: 'bevel', lang: '45°', lgr: 'groove angle = ?' }), grv({ t: 16, land: 2, gap: 3, ang: 30, type: 'v', lt: '16', lland: '2', lgap: '3', lang: '30°', ltop: '?' })] },
  gauge: { recall: ang('tri', 31, 31, ' ', ' ', '118° ÷ 2 = ?'), mistake: ['gauge', { bev: 37.5, dp: 118 }], together: conv('30° bevel', 'notch = ? °', 'notch from the face = 90° − bevel'),
    practise: [ang('tri', 22.5, 22.5, ' ', ' ', '135° ÷ 2 = ?'), conv('45° bevel', 'notch = ? °', 'notch from the face = 90° − bevel')], check: [conv('22.5° bevel', 'notch = ? °', 'notch from the face = 90° − bevel'), ang('tri', 31, 31, ' ', ' ', '59° + 59° = ?')] },
  fillet: { recall: TRI45('cos 45° = ?'), mistake: ['fillet', { a: 6, b: 6 }], together: fil(6, 8, '6', '8', 'throat = ?'),
    practise: [fil(8, 8, '8', '8', 'throat = ?'), conv('0.25 m²', '? mm²', '1 m² = 10⁶ mm²')], check: [fil(1, 1, '3/8″', '3/8″', 'throat = ?'), ex('1.5 × 10³', '10³ = 10 × 10 × 10')] },
  symgroove: { recall: tri(1, 1.732, { la: 'opposite', lb: 'adjacent', ang: '30°', note: 'tan 30° = ?' }), mistake: sym({ type: 'V', side: 'arrow', A: '60' }),
    practise: [grv({ t: 10, land: 0, gap: 2, ang: 45, type: 'bevel', lt: '10', lgap: '2', lang: '45°', note: 'Area = ? mm²' }), grv({ t: 12, land: 2, gap: 3, ang: 30, type: 'v', lgr: 'area 93.7 mm²', note: '2 m of weld: ? kg' })],
    check: [sym({ type: 'V', side: 'arrow', A: '70' }), grv({ t: 10, land: 0, gap: 0, ang: 30, type: 'v', lt: '10', lgr: '60°', note: 'Area = ? mm²' })] },
  offset: { recall: TRI45('sin 45° = ?'), mistake: ['offset', { o: 300, a: 45 }], together: off(60, '250', 'travel = ?'),
    practise: [off(45, '400', 'travel = ?'), off(22.5, '200', 'travel = ?')], check: [off(45, '350', ' ', 'run = ?'), off(45, 'offset', '? × offset')] },
  cg: { recall: bx(2400, 1200, 12, '2400', '1200', '12', 'Weight = ? kg'), mistake: ['cg', { L: 6, kgm: 26.6, pt: 20, pw: 300, pl: 300 }], together: beam(4, [[0.5, '60 kg'], [2, '120 kg']], [[0, 0.5, '0.5 m'], [0, 4, '4 m']]),
    practise: [bx(3000, 1500, 10, '3000', '1500', '10', 'Weight = ? kg'), cir('OD 168.3 mm', ['8 pipes, 6 m each', 'weight = ? kg'], { inner: 0.915, lt: 'wall 7.11 mm' })],
    check: [beam(2, [[0, '100 kg'], [2, '300 kg']], [[0, 2, '2 m']]), tbl([['shape', 'kg/m', 'length', 'kg'], ['W200x27', '26.6', '9 m', '?']])] },
  sling: { recall: TRI45('cos 45° = ?'), mistake: T153, together: slg(55, '1200 kg', '55°', { lwll: 'each leg tagged 1000 kg' }),
    practise: [slg(30, '1200 kg', '30°'), slg(60, 'load', '60°', { lt: 'factor = ?' })], check: [slg(40, '800 kg', '40°', { lwll: 'each leg tagged 1000 kg' }), conv('4 legs fitted', '? legs count', 'WorkSafeBC OHS Regulation, section 15.33')] },
  lift: { recall: slg(35, 'load', '35°', { lt: 'Table 15-3: ? % of WLL' }), mistake: ['curve', { a: 45 }], together: slg(30, '6 × 18.2 kg/m × 6 m', '30°', { lwll: 'each leg tagged 500 kg' }),
    practise: [slg(50, '655.2 kg', '50°', { lwll: 'each leg tagged 500 kg' }), slg(30, 'load', '30°', { lt: 'factor = ?' })], check: [slg(45, '2000 kg', '45°', { lwll: 'each leg tagged 2000 kg' }), slg(0, 'load', '0°', { lt: 'factor = ?' })] },
  takeoff: { recall: tbl([['shape', 'kg/m'], ['W200x27', '?']]), mistake: ['column', { cCn: 3, cCl: 3, cBp: '20 x 300 x 300' }], together: col(4, '3.6 m', '4 × W200x27 (26.6 kg/m)', 'base plates 14.13 kg each', 'Weight = ? kg'),
    practise: [bar([['439.56 kg', 100], ['+ 10%', 10]], 'to buy = ? kg'), bx(350, 350, 25, '350', '350', '25', 'Weight = ? kg')], check: [col(2, '4 m', '2 × W200x27 (26.6 kg/m)', 'base plates 14.13 kg each', 'Weight = ? kg'), bar([['200 kg', 100], ['+ 15%', 15]], 'to buy = ? kg')] },
  price: { recall: tbl([['steel to buy', '$/kg', 'material'], ['309.97 kg', '$2.00', '?']]), mistake: bar([['steel in the job', 100], ['+ 10%', 10]], 'steel to buy and to price'), together: tbl([['columns', 'h each', 'rate', 'labour'], ['3', '2.5', '$72/h', '?']]),
    practise: [tbl([['columns', 'h each', 'rate', 'labour'], ['4', '2.5', '$65/h', '?']]), tbl([['columns', 'kg each', '$/kg', 'consumables'], ['4', '1.2', '$9', '?']])],
    check: [tbl([['steel to buy', '$/kg', 'material'], ['483.52 kg', '$2.20', '?']]), list([['Material', '$1063.74'], ['Labour', '$650.00'], ['Consumables', '$43.20'], ['Transportation', '$150.00'], ['Total', '?']])] },
  project: { recall: list([['Cost line 1', '?'], ['Cost line 2', '?'], ['Cost line 3', '?'], ['Cost line 4', '?']]), mistake: tbl([['columns', 'h each', 'labour hours'], ['3', '2.5', '7.5']]), together: col(3, '3.6 m', '3 × W200x27', 'PL 20 × 300 × 300 each', 'Total cost = ?'),
    practise: [tbl([['steel to buy', '$/kg', 'material'], ['309.969 kg', '$2.40', '?']]), bar([['labour $487.50', 487.5], ['', 802.34]], 'total $1289.84', 'Labour = ? %')],
    check: [list([['Total now', '$1289.84'], ['Transportation now', '$150'], ['Transportation doubled', '$300'], ['New total', '?']]), col(5, '3 m', '5 × W200x27 (26.6 kg/m)', 'base plates 14.13 kg each', 'Add 10% wastage: buy ? kg')] },
  markup: { recall: list([['Material', '$619.94'], ['Labour', '$487.50'], ['Consumables', '$32.40'], ['Transportation', '$150.00'], ['Total', '?']]), mistake: bar([['cost $1289.84', 1289.84], ['profit $257.97', 257.97]], 'price $1547.81', 'Margin = profit ÷ price'),
    together: bar([['cost $850', 850], ['+ 25%', 212.5]], 'price = ?'),
    practise: [bar([['cost $2400', 2400], ['+ 15%', 360]], 'price = ?'), bar([['cost $2400', 85], ['15% of price', 15]], 'price = ?')], check: [bar([['cost $1200', 1200], ['profit', 300]], 'price $1500', 'Markup = ? %'), bar([['cost $1200', 1200], ['profit', 300]], 'price $1500', 'Margin = ? %')] }
};

module.exports = function (LESSONS) {
  Object.keys(F).forEach(id => {
    const L = LESSONS[id], m = F[id]; if (!L) throw new Error('question-figs: no lesson ' + id);
    if (m.recall) L.recall.fig = m.recall;
    if (m.mistake) L.mistake.fig = m.mistake;
    if (m.together) L.together.qfig = m.together;
    ['practise', 'check'].forEach(k => { if ((m[k] || []).length !== L[k].length) throw new Error('question-figs: ' + id + '.' + k + ' has ' + L[k].length + ' questions, ' + (m[k] || []).length + ' drawings'); m[k].forEach((fg, i) => { L[k][i].fig = fg; }); });
  });
  return Object.keys(F);
};
