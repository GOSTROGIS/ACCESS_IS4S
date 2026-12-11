/* ACCESS asphalt work site 3D: scenario library.
 *
 * Every scenario runs in a frame laid on a real mapped road (a work line) or a construction lot:
 *   a = metres along the line, o = metres to the right of it (negative = left).
 * Machines follow keys {t, a, o}; a key with `rev` is reached in reverse; `lin` keys keep constant speed.
 * Step quotes come from the ACCESS asphalt textbook (`cite` = competency code + section heading);
 * the HUD lines describe only what the simulation shows. Speeds are time-compressed.
 */
const PI = Math.PI;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, f) => a + (b - a) * f;
const cite = (code, section) => ({ code, section });
const FACE_BACK = -PI / 2;     // signs: the board faces the model's right side; this turns it to face traffic coming from -a

/* ---------- building blocks ---------- */
function still(id, asset, a, o, yaw = 0, x = {}) { return { id, asset, yaw, keys: [{ t: 0, a, o }], ...x }; }
function path(id, asset, pts, x = {}) { return { id, asset, keys: pts.map(([t, a, o, k]) => ({ t, a, o, ...(k || {}) })), ...x }; }
function sample(fn, t0, t1, dt, o, extra = {}) {
  const out = [];
  for (let t = t0; t < t1 - 1e-6; t += dt) out.push({ t, a: fn(t), o, lin: true, ...extra });
  out.push({ t: t1, a: fn(t1), o, lin: true, ...extra });
  return out;
}
function row(prefix, asset, a0, a1, step, o, yaw = 0, x = {}) {
  const out = []; let i = 0;
  for (let a = a0; a <= a1 + 1e-6; a += step) out.push(still(`${prefix}${i++}`, asset, a, o, yaw, x));
  return out;
}
function taper(prefix, aStart, aEnd, oStart, oEnd, n) {
  return Array.from({ length: n }, (_, i) => still(`${prefix}${i}`, 'traffic-cone', lerp(aStart, aEnd, i / (n - 1)), lerp(oStart, oEnd, i / (n - 1))));
}
/* A lane closure on the right-hand lane: taper, cone line on the lane line, advance signs. */
function closure({ a0, a1, lineO = -0.15, edgeO = 3.6, taperLen = 24, step = 8, signO = 4.6, prefix = 'c' }) {
  return [
    still(prefix + 'sign0', 'sign-roadwork', a0 - taperLen - 55, signO, FACE_BACK),
    still(prefix + 'sign1', 'traffic-sign-900', a0 - taperLen - 28, signO, FACE_BACK),
    ...taper(prefix + 'tp', a0 - taperLen, a0, edgeO - 0.3, lineO, 6),
    ...row(prefix + 'ln', 'traffic-cone', a0 + step, a1, step, lineO),
    ...taper(prefix + 'end', a1 + 3, a1 + 12, lineO, edgeO - 0.3, 3)
  ];
}
/* Rolling pattern: zones of `len` metres behind a moving mat front, forward/reverse pairs on each lane. */
function rollerKeys({ t0, tEnd, z0, len, lanes, pairs = 1, v = 4, front, gap = 4, overlap = 3, start }) {
  const K = []; let t = t0, z = z0, a = start ? start[0] : z0, o = start ? start[1] : lanes[0], zi = 0;
  K.push({ t, a, o });
  const go = (na, no, extra) => { const d = Math.hypot(na - a, no - o); t += Math.max(1.2, d / v); a = na; o = no; K.push({ t, a, o, ...extra }); };
  if (Math.abs(a - z) > 0.01 || Math.abs(o - lanes[0]) > 0.01) go(z, lanes[0]);
  while (t < tEnd) {
    let tw = t; while (front(tw) < z + len + gap && tw < tEnd) tw += 1;
    if (tw >= tEnd) break;
    if (tw > t) { t = tw; K.push({ t, a, o }); }
    const order = zi % 2 ? lanes.slice().reverse() : lanes;
    for (const lane of order) {
      if (t >= tEnd) break;
      if (Math.abs(o - lane) > 0.01) go(a + 2, lane);
      for (let p = 0; p < pairs; p++) { go(z + len, o); go(z, o, { rev: true }); }
    }
    z += len - overlap; zi++;
  }
  return K;
}
/* Excavator dig-and-load cycles: dig ahead, swing to `slewDump`, dump, return. */
function digPoses(starts, n, period, slewDump, tail = {}) {
  const rest = { slew: 0, boom: 0.25, stick: 0.2, bucket: 0.4 };
  const P = [{ t: 0, ...rest }];
  for (const t0 of [].concat(starts)) {
  P.push({ t: t0, ...rest });
  for (let i = 0; i < n; i++) {
    const b = t0 + i * period;
    P.push({ t: b + period * 0.18, slew: 0, boom: -0.35, stick: 0.9, bucket: -0.7 },     // reach out and down
           { t: b + period * 0.36, slew: 0, boom: -0.25, stick: -0.1, bucket: 1.0 },     // crowd and curl
           { t: b + period * 0.58, slew: slewDump, boom: 0.45, stick: 0.25, bucket: 1.0 }, // lift and swing
           { t: b + period * 0.72, slew: slewDump, boom: 0.4, stick: 0.5, bucket: -1.0 },  // dump
           { t: b + period, slew: 0, boom: 0.15, stick: 0.4, bucket: 0.2 });               // return
  }
  P.push({ t: t0 + n * period + 2, ...rest, ...tail });
  }
  return P;
}
const people = (list) => list.map(([id, asset, a, o, yaw, x]) => still(id, asset, a, o, yaw || 0, x || {}));

/* ---------- scenarios ---------- */
export function buildScenarios(KNOW) {
  const S = [];

  /* 1. Paving train: tack, paver, truck exchanges, breakdown and finish rolling, handwork. */
  S.push({
    id: 'paving-train', group: 'Asphalt paving', area: 'annacis',
    title: 'Paving train: one lane, three trucks',
    codes: ['A1', 'A3', 'I1', 'I4', 'I7', 'K1', 'L5', 'B7'],
    summary: 'A single-lane closure on Annacis Parkway. The paver starts from its blocks, three haul trucks exchange at the hopper, a breakdown roller works close behind and a finish roller follows. Watch the coverage map build pass by pass.',
    build() {
      const p0 = 33.6, v = 0.75, tStart = 36, tStop = 165;
      const P = t => p0 + v * clamp(t - tStart, 0, tStop - tStart);
      const mat = t => P(t) - 3.5;
      const dock = 8.1;
      const truck = (id, tIn, tDock, tOut) => {
        const wait = P(tIn + 14) + 42;
        return path(id, 'tipper-26t', [
          [tIn, -60, -1.75], [tIn + 12, wait - 12, -1.75], [tIn + 15, wait, 1.75],
          [tDock - 6, wait, 1.75], [tDock, P(tDock) + dock, 1.75, { rev: true }],
          ...sample(t => P(t) + dock, tDock + 1, tOut, 2, 1.75).map(k => [k.t, k.a, k.o, { lin: true }]),
          [tOut + 6, P(tOut) + 30, -1.75], [tOut + 18, 260, -1.75]
        ], { from: tIn, until: tOut + 18 });
      };
      const paver = path('paver', 'paver-tracked', [[0, p0, 1.75], ...sample(P, tStart, tStop, 2, 1.75).map(k => [k.t, k.a, k.o, { lin: true }]), [tStop + 20, P(tStop), 1.75]]);
      const breakdown = { id: 'breakdown', asset: 'roller-tandem-cb13', keys: rollerKeys({ t0: 46, tEnd: 190, z0: 31, len: 14, lanes: [0.95, 2.55], pairs: 1, v: 5.5, front: mat, gap: 2, start: [18, 1.75] }) };
      const finish = { id: 'finish', asset: 'roller-tandem-cb7', keys: rollerKeys({ t0: 86, tEnd: 190, z0: 31, len: 24, lanes: [0.85, 1.75, 2.65], pairs: 1, v: 4.5, front: t => mat(t) - 22, gap: 0, start: [12, 1.75] }) };
      return {
        duration: 190, focus: [55, 0], follow: 'paver',
        strips: [
          { tex: 'tack', a0: 22, a1: 172, o0: 0, o1: 3.5, layer: 1, opacity: 0.85 },
          { tex: 'asphalt-fresh', a0: 30, a1: t => mat(t), o0: 0, o1: 3.5, layer: 2, from: tStart }
        ],
        coverage: [{ a0: 30, a1: 132, o0: 0, o1: 3.5, from: 40, rollers: [{ id: 'breakdown', width: 2.1 }, { id: 'finish', width: 1.7 }] }],
        actors: [
          ...closure({ a0: 8, a1: 172, prefix: 'tc' }),
          still('flag0', 'person-traffic-marshal', -28, -4.2, 0), still('flag1', 'person-traffic-marshal', 188, 4.2, PI),
          still('spot', 'person-banksman', 0, 4.4, 0, { keys: sample(t => P(t) + 6, 0, 190, 4, 4.4) }),
          path('screed', 'person-operative', sample(t => P(t) - 3.3, 0, 190, 4, 3.75).map(k => [k.t, k.a, k.o, { lin: true }])),
          path('raker', 'person-groundworker', sample(t => Math.max(30, P(t) - 7), 0, 190, 4, 3.25).map(k => [k.t, k.a, k.o, { lin: true }])),
          paver, truck('truck1', 6, 33, 74), truck('truck2', 50, 84, 116), truck('truck3', 92, 126, 160),
          breakdown, finish,
          still('pickup', 'pickup-double-cab', -8, 5.2, 0)
        ],
        steps: [
          { t: 0, title: 'Lane closed, alternating traffic', hud: 'Taper, cone line and advance signs; a traffic control person at each end of the closure.', cite: cite('B7', 'Review TCP training content'), focus: [0, 0] },
          { t: 5, title: 'Tack on the existing surface', hud: 'Tack is already on the lane ahead of the paver (the distributor truck is not modelled).', cite: cite('I1', 'Place prime and tack') },
          { t: 12, title: 'Screed on its blocks', hud: 'The paver waits at the start line, screed set on blocks for the starting thickness.', cite: cite('I1', 'Lower Screed'), focus: [34, 0] },
          { t: 22, title: 'First truck backs to the hopper', hud: 'The truck passes in the open lane, pulls in ahead and reverses to the push rollers on the spotter\'s signals.', cite: cite('I1', 'Place Haul Truck Loads'), focus: [44, 0] },
          { t: 36, title: 'Paving starts', hud: 'The paver pushes the truck; the mat (dark) grows behind the screed.', cite: cite('I1', 'Place the asphalt product') },
          { t: 56, title: 'Breakdown rolling', hud: 'The first roller works short zones close to the screed, forward and reverse on each half of the lane.', cite: cite('L5', 'Maintain efficient patterns'), focus: [40, 0] },
          { t: 72, title: 'Truck exchange', hud: 'Truck 1 pulls away empty; truck 2 waits ahead, then reverses in when signalled.', cite: cite('I4', 'The transition process'), focus: [70, 0] },
          { t: 98, title: 'Finish roller joins', hud: 'The second roller follows on cooler mat; the coverage colours count passes.', cite: cite('I1', 'Compact asphalt') },
          { t: 104, title: 'Handwork at the edge', hud: 'The raker follows the screed end along the outside edge.', cite: cite('K1', 'Typical raker duties') },
          { t: 126, title: 'Third load', hud: 'The last truck docks; the paver keeps a steady speed.', cite: cite('I7', 'Standard moves') },
          { t: 165, title: 'Paver stops, rolling continues', hud: 'Rolling continues to the end of the mat.', cite: cite('A3', 'Follow the mixture inside the paver') }
        ],
        checks: [{ code: 'I1', n: 0 }, { code: 'L5', n: 0 }, { code: 'I4', n: 1 }]
      };
    }
  });

  /* 2. Truck exchange in detail: signals, sampling, segregation. */
  S.push({
    id: 'truck-exchange', group: 'Asphalt paving', area: 'still-creek',
    title: 'Haul trucks at the hopper',
    codes: ['B2', 'I3', 'I4', 'E3', 'G4', 'G3'],
    summary: 'A slower look at the truck exchange on Still Creek Avenue: the spotter\'s position, the truck\'s blind side, a truck sample taken before discharge and why the hopper must not run empty.',
    build() {
      const p0 = 40, v = 0.45, tStart = 30, tStop = 150;
      const P = t => p0 + v * clamp(t - tStart, 0, tStop - tStart);
      const dock = 8.1;
      return {
        duration: 160, focus: [52, 0], follow: 'truckA',
        strips: [
          { tex: 'tack', a0: 34, a1: 150, o0: 0, o1: 5, layer: 1, opacity: 0.85 },
          { tex: 'asphalt-fresh', a0: 36.5, a1: t => P(t) - 3.5, o0: 0.5, o1: 4.5, layer: 2, from: tStart }
        ],
        actors: [
          ...closure({ a0: 14, a1: 150, edgeO: 5, prefix: 'tc' }),
          path('paver', 'paver-tracked', [[0, p0, 2.5], ...sample(P, tStart, tStop, 2, 2.5).map(k => [k.t, k.a, k.o, { lin: true }]), [tStop + 10, P(tStop), 2.5]]),
          path('truckA', 'tipper-26t', [[0, -50, -2.5], [10, 70, -2.5], [13, 82, 2.5], [18, 82, 2.5], [28, P(28) + dock, 2.5, { rev: true }],
            ...sample(t => P(t) + dock, 29, 84, 2, 2.5).map(k => [k.t, k.a, k.o, { lin: true }]), [90, P(84) + 30, -2.5], [102, 240, -2.5]], { until: 102 }),
          path('truckB', 'tipper-18t', [[50, -50, -2.5], [62, P(64) + 30, -2.5], [65, P(65) + 42, 2.5], [86, P(65) + 42, 2.5], [94, P(94) + dock, 2.5, { rev: true }],
            ...sample(t => P(t) + dock, 95, 158, 2, 2.5).map(k => [k.t, k.a, k.o, { lin: true }])], { from: 50 }),
          path('spot', 'person-banksman', [[0, 60, 5.6], ...sample(t => P(t) + 7, 20, 158, 4, 5.6).map(k => [k.t, k.a, k.o, { lin: true }])]),
          path('sampler', 'person-engineer-surveying', [[0, 92, 6.2], [18, 92, 6.2], [22, 86, 5.4], [27, 86, 5.4], [31, 96, 6.6], [160, 96, 6.6]]),
          path('screed', 'person-operative', sample(t => P(t) - 3.3, 0, 160, 4, 4.75).map(k => [k.t, k.a, k.o, { lin: true }])),
          still('flag0', 'person-traffic-marshal', -20, -5.6, 0), still('flag1', 'person-traffic-marshal', 168, 5.6, PI)
        ],
        steps: [
          { t: 0, title: 'Truck in the open lane', hud: 'The loaded truck travels past the work under traffic control.', cite: cite('B2', 'Equipment specific hazards') },
          { t: 13, title: 'One signaller, in the mirror', hud: 'The spotter stands where the driver can see them in the mirror and well clear of the reversing path.', cite: cite('I4', 'Signals/communication'), focus: [70, 0] },
          { t: 18, title: 'Sample before discharge', hud: 'The sampler steps in only while the truck is stopped and the spotter has stopped all movement.', cite: cite('E3', 'Mix sampling') },
          { t: 22, title: 'Reverse to the push rollers', hud: 'The truck backs slowly and stops just short of the paver; the paver picks it up.', cite: cite('B2', 'Consequences of lapses in communication') },
          { t: 30, title: 'Discharge while pushed', hud: 'The paver pushes the truck as it unloads.', cite: cite('I3', 'Awareness of machine-specific safety') },
          { t: 64, title: 'Next truck waits ahead', hud: 'Truck B waits clear of the paver; truck A is still discharging.', cite: cite('I4', 'Positioning of haul trucks') },
          { t: 84, title: 'Keep the hopper fed', hud: 'Truck A leaves; the paver keeps paving from the hopper while B reverses in.', cite: cite('G4', 'Define Section 502') },
          { t: 100, title: 'Tonnage and application rate', hud: 'Each load ticket belongs to a measured piece of mat.', cite: cite('G3', 'Define Section 502') }
        ],
        checks: [{ code: 'B2', n: 0 }, { code: 'E3', n: 0 }, { code: 'G4', n: 0 }]
      };
    }
  });

  /* 3. Cold milling with sweeper. */
  S.push({
    id: 'milling', group: 'Milling and reclaiming', area: 'river-road',
    title: 'Cold milling a lane',
    codes: ['H1', 'H2', 'H3', 'H5', 'H6', 'B3'],
    summary: 'A cold planer removes the old surface from one lane of River Road. A haul truck travels with it, a ground crew member checks depth beside the cut and a road sweeper follows to clean the milled surface.',
    build() {
      const p0 = 22, v = 0.55, tStart = 26, tStop = 170;
      const P = t => p0 + v * clamp(t - tStart, 0, tStop - tStart);
      return {
        duration: 180, focus: [50, 0], follow: 'planer',
        strips: [{ tex: 'asphalt-milled', a0: 16, a1: t => P(t) - 1.5, o0: 0.6, o1: 2.6, layer: 1, from: tStart }],
        actors: [
          ...closure({ a0: 6, a1: 150, lineO: -0.15, edgeO: 5.6, signO: 6.6, prefix: 'tc' }),
          path('planer', 'planer-2m', [[0, p0, 1.6], ...sample(P, tStart, tStop, 2, 1.6).map(k => [k.t, k.a, k.o, { lin: true }]), [tStop + 10, P(tStop), 1.6]]),
          path('truck', 'tipper-26t', [[0, p0 + 18, 1.6], [12, p0 + 18, 1.6], ...sample(t => P(t) + 15, tStart, 120, 2, 1.6).map(k => [k.t, k.a, k.o, { lin: true }]), [128, P(120) + 40, 1.6], [140, 260, 1.6]], { until: 140 }),
          path('truck2', 'tipper-26t', [[110, -50, -3], [124, P(124) + 10, -3], [128, P(128) + 15, 1.6], ...sample(t => P(t) + 15, 130, 180, 2, 1.6).map(k => [k.t, k.a, k.o, { lin: true }])], { from: 110 }),
          path('sweeper', 'truck-road-sweeper', [[0, 2, 1.6], [40, 2, 1.6], ...sample(t => Math.max(2, P(t) - 26), 40, 180, 2, 1.6).map(k => [k.t, k.a, k.o, { lin: true }])]),
          path('groundman', 'person-groundworker', [[0, 12, 3.6], ...sample(t => P(t) - 2, 24, 180, 4, 3.4).map(k => [k.t, k.a, k.o, { lin: true }])]),
          still('stakes', 'person-engineer-surveying', 30, 6.8, PI / 2),
          still('flag0', 'person-traffic-marshal', -30, -6.4, 0), still('flag1', 'person-traffic-marshal', 168, 6.4, PI)
        ],
        steps: [
          { t: 0, title: 'Job plan for the cut', hud: 'Lane closure up, machine on its approach, discharge truck in position.', cite: cite('H2', 'Interpret and follow job plan') },
          { t: 6, title: 'Read the stakes', hud: 'The grade person at the edge reads the offset stakes for depth and line.', cite: cite('H5', 'Interpret stakes'), focus: [30, 3] },
          { t: 14, title: 'Engage the rotor', hud: 'Everyone stands clear while the operator lowers the cutter.', cite: cite('H6', 'Engage teeth'), focus: [22, 0] },
          { t: 26, title: 'Move forward on the line', hud: 'The milled lane (grooved texture) appears behind the machine.', cite: cite('H6', 'Move forward') },
          { t: 40, title: 'Ground crew checks depth', hud: 'The ground crew member walks beside the cut, outside the machine path.', cite: cite('H3', 'The role of ground men') },
          { t: 52, title: 'Control the depth', hud: 'Depth is checked against the reference, not by eye.', cite: cite('H6', 'Control depth') },
          { t: 70, title: 'Sweeper follows', hud: 'The sweeper cleans the milled surface behind the planer.', cite: cite('B3', 'Dangers associated with vehicle movement') },
          { t: 120, title: 'Truck change', hud: 'The full truck leaves; the next truck enters ahead of the planer.', cite: cite('H3', 'Hand signals communication') },
          { t: 150, title: 'Know the machine', hud: 'Noise, vibration or a warning on the display stops the cut for a check.', cite: cite('H1', 'Potential failures') }
        ],
        checks: [{ code: 'H6', n: 0 }, { code: 'H2', n: 0 }, { code: 'B3', n: 0 }]
      };
    }
  });

  /* 4. Transport: paver onto a low-loader; the planer waits for its float. */
  S.push({
    id: 'transport', group: 'Transport', area: 'portside',
    title: 'Loading a paver for transport',
    codes: ['I9', 'H8', 'B9'],
    summary: 'On Portside Road the paver is driven onto a low-loader and the combination leaves; the cold planer and the crew pickup wait their turn. Ramps and tie-downs are not modelled: they are named in the steps.',
    build() {
      const T = 70, deck = 1.1, onDeck = -4.0;      // trailer centre, deck height, paver centre on the deck
      const trailer = t => t < 120 ? T : T + 1.2 * (t - 120) * (t - 120) / 40;
      return {
        duration: 175, focus: [62, 0], follow: 'paver',
        actors: [
          ...closure({ a0: -10, a1: 110, prefix: 'tc' }),
          path('trailer', 'artic-lowloader-empty', [[0, T, 1.75], [120, T, 1.75], ...sample(trailer, 121, 175, 2, 1.75).map(k => [k.t, k.a, k.o, { lin: true }])]),
          path('paver', 'paver-tracked', [[0, 40, 1.75], [30, 40, 1.75], [44, T - 8.2 - 4.2, 1.75], [62, T + onDeck, 1.75, { y: deck }], [120, T + onDeck, 1.75, { y: deck }],
            ...sample(t => trailer(t) + onDeck, 121, 175, 2, 1.75).map(k => [k.t, k.a, k.o, { lin: true, y: deck }])]),
          still('guide', 'person-banksman', T - 16, 4.3, PI * 0.9),
          path('operator', 'person-operative', [[0, 36, 4.2], [26, 36, 4.2], [30, 40, 2.9], [120, 40, 2.9]], { until: 30 }),
          path('driver', 'person-operative', [[0, T + 3, 3.4], [70, T + 3, 3.4], [74, T - 3, 3.4], [100, T - 10, 3.4], [112, T + 5, 3.4]], { until: 116 }),
          still('planer', 'planer-2m', 14, 1.75, 0),
          still('pickup', 'pickup-double-cab', -6, 1.75, 0),
          still('flag', 'person-traffic-marshal', -40, -4.3, 0)
        ],
        steps: [
          { t: 0, title: 'Measure the load', hud: 'The paver and trailer are measured against the route before anything moves.', cite: cite('I9', 'Compliance with wide load regulations') },
          { t: 14, title: 'Who does what', hud: 'Operator on the paver, driver at the truck, one ground guide behind the trailer.', cite: cite('I9', 'Roles and responsibilities'), focus: [T - 14, 0] },
          { t: 26, title: 'Transport configuration', hud: 'Screed raised, extensions in, loose items stowed before the climb.', cite: cite('I9', 'Prepare machine for transport') },
          { t: 30, title: 'Drive on, slowly', hud: 'The paver climbs onto the deck on the guide\'s signals (ramps not modelled).', cite: cite('I9', 'Loading and unloading') },
          { t: 70, title: 'Secure the load', hud: 'The driver checks securement and walks around the combination.', cite: cite('H8', 'Roles and responsibilities') },
          { t: 112, title: 'Away under traffic control', hud: 'The low-loader pulls out of the closure.', cite: cite('H8', 'Prepare machine for transport') },
          { t: 140, title: 'Light vehicles too', hud: 'The crew pickup is a light vehicle with its own ratings and checks.', cite: cite('B9', 'under 5000 kg'), focus: [0, 0] }
        ],
        checks: [{ code: 'I9', n: 0 }, { code: 'H8', n: 0 }, { code: 'B9', n: 0 }]
      };
    }
  });

  /* 5. Traffic control setup on a multi-lane arterial. */
  S.push({
    id: 'traffic-control', group: 'Safety', area: 'lougheed',
    title: 'Setting up a lane closure',
    codes: ['B7', 'B1', 'K2', 'L2'],
    summary: 'A crew closes the curb lane of Lougheed Highway: signs first, then the taper and the cone line, placed from the protected side. Traffic keeps moving in the open lanes.',
    build() {
      const place = (i, a, o) => still('cone' + i, 'traffic-cone', a, o, 0, { from: 18 + i * 2.2 });
      const cones = [];
      for (let i = 0; i < 6; i++) cones.push(place(i, 40 + i * 5, lerp(7.2, 3.9, i / 5)));
      for (let i = 0; i < 14; i++) cones.push(place(6 + i, 70 + i * 9, 3.9));
      const traffic = [];
      for (let i = 0; i < 7; i++) {
        const t0 = i * 11;
        traffic.push(path('car' + i, 'pickup-double-cab', [[t0, -60, i % 2 ? -1.8 : 2.1, { lin: true }], [t0 + 8, 120, i % 2 ? -1.8 : 2.1, { lin: true }], [t0 + 14, 260, i % 2 ? -1.8 : 2.1, { lin: true }]], { from: t0, until: t0 + 14 }));
      }
      return {
        duration: 85, focus: [70, 0], follow: 'tcp',
        actors: [
          still('sign0', 'sign-roadwork', -20, 8.6, FACE_BACK, { from: 4 }),
          still('sign1', 'traffic-sign-900', 10, 8.6, FACE_BACK, { from: 9 }),
          still('light', 'traffic-light-portable', 30, 8.6, FACE_BACK, { from: 14 }),
          ...cones,
          path('setter', 'person-groundworker', [[0, -24, 9.2], [4, -20, 9.2], [9, 10, 9.2], [14, 30, 9.2], ...cones.map((c, i) => [18 + i * 2.2, c.keys[0].a - 1, c.keys[0].o + 0.8])]),
          still('truck', 'pickup-double-cab', 26, 9.6, 0),
          still('tcp', 'person-traffic-marshal', 34, 9.0, PI / 2),
          ...traffic
        ],
        steps: [
          { t: 0, title: 'Plan before the first device', hud: 'The setup follows the approved traffic control layout for this road.', cite: cite('B7', 'Traffic control procedures'), focus: [0, 0] },
          { t: 4, title: 'Advance signs first', hud: 'Signs go up in the order drivers will meet them.', cite: cite('B7', 'Review TCP regulations') },
          { t: 14, title: 'Taper from the shoulder', hud: 'The setter works from the curb side, facing traffic.', cite: cite('B7', 'Review TCP training content'), focus: [45, 4] },
          { t: 30, title: 'Cone line', hud: 'The cone line separates the work lane from the open lanes.', cite: cite('B1', 'Recognize the site and machine') },
          { t: 50, title: 'Escape routes', hud: 'The crew knows where to go if a vehicle enters the closure.', cite: cite('K2', 'Traffic control requirements') },
          { t: 64, title: 'Machines inside the plan', hud: 'Rollers and pavers work only inside the closed lane.', cite: cite('L2', 'Traffic control requirements') }
        ],
        checks: [{ code: 'B7', n: 0 }, { code: 'B7', n: 1 }, { code: 'K2', n: 0 }]
      };
    }
  });

  /* 6. Compaction pattern on a laid mat, with density checks. */
  S.push({
    id: 'compaction', group: 'Compaction', area: 'portside',
    title: 'Rolling pattern and density',
    codes: ['L1', 'L2', 'L3', 'L5', 'E4', 'G5'],
    summary: 'Two rollers work a freshly laid lane on Portside Road in a planned pattern. The coverage map counts each pass; a technician tests temperature and density behind the rollers.',
    build() {
      const front = t => 40 + 1.0 * t;
      return {
        duration: 150, focus: [60, 0], follow: 'r1',
        strips: [{ tex: 'asphalt-fresh', a0: 20, a1: t => Math.min(150, front(t)), o0: 0, o1: 3.5, layer: 2 }],
        coverage: [{ a0: 20, a1: 150, o0: 0, o1: 3.5, from: 0, rollers: [{ id: 'r1', width: 2.1 }, { id: 'r2', width: 1.7 }] }],
        actors: [
          ...closure({ a0: 0, a1: 160, prefix: 'tc' }),
          path('paver', 'paver-tracked', [[0, 43.5, 1.75, { lin: true }], [110, 153.5, 1.75, { lin: true }], [150, 153.5, 1.75]]),
          { id: 'r1', asset: 'roller-tandem-cb13', keys: rollerKeys({ t0: 4, tEnd: 150, z0: 20, len: 20, lanes: [0.95, 2.55], pairs: 2, v: 5, front, gap: 3, start: [12, 1.75] }) },
          { id: 'r2', asset: 'roller-tandem-cb7', keys: rollerKeys({ t0: 40, tEnd: 150, z0: 20, len: 26, lanes: [0.85, 1.75, 2.65], pairs: 1, v: 5, front: t => front(t) - 30, gap: 0, start: [8, 1.75] }) },
          path('tech', 'person-engineer-surveying', [[0, 8, 4.4], [50, 8, 4.4], [60, 26, 4.2], [70, 26, 2.2], [80, 26, 4.2], [95, 44, 4.2], [105, 44, 1.4], [115, 44, 4.2], [150, 60, 4.4]]),
          still('flag0', 'person-traffic-marshal', -20, -4.2, 0)
        ],
        steps: [
          { t: 0, title: 'Agree the pattern', hud: 'Each roller has its lane, direction-change points and radio channel.', cite: cite('L3', 'Communication techniques') },
          { t: 4, title: 'Breakdown roller close behind', hud: 'Forward-reverse pairs on each half of the lane, overlapping in the middle.', cite: cite('L1', 'Basic functions') },
          { t: 20, title: 'Read the coverage map', hud: 'Red = one pass, through to blue = six or more.', cite: cite('L3', 'Effective rolling pattern'), focus: [35, 2] },
          { t: 40, title: 'Second roller, finish passes', hud: 'The smaller roller follows on cooler mat to finish the surface.', cite: cite('L5', 'Maintain efficient patterns') },
          { t: 55, title: 'Blind areas and stops', hud: 'The technician only crosses the mat when both operators have seen them.', cite: cite('L2', 'Machine-specific safety') },
          { t: 62, title: 'Test temperature and density', hud: 'Tests behind the rollers give feedback on the pattern.', cite: cite('L5', 'Test density') },
          { t: 90, title: 'Two ways to measure', hud: 'Gauge readings and cores answer different questions.', cite: cite('E4', 'Two methods') },
          { t: 110, title: 'What the specification asks', hud: 'Density is judged against the specification reference for the mix.', cite: cite('G5', 'Define Section 502') }
        ],
        checks: [{ code: 'L3', n: 0 }, { code: 'E4', n: 0 }, { code: 'G5', n: 0 }]
      };
    }
  });

  /* 7. Handwork, joints and small equipment. */
  S.push({
    id: 'handwork', group: 'Handwork and screed', area: 'still-creek',
    title: 'Edges, joints and handwork',
    codes: ['K1', 'K2', 'K3', 'J5', 'G6', 'I2'],
    summary: 'A compact paver places a narrow strip along the edge of Still Creek Avenue. Rakers set the joint and the edge, the screed operator checks depth and a trench roller and plate compactor reach what the tandem roller cannot.',
    build() {
      const P = t => 30 + 0.45 * clamp(t - 14, 0, 120);
      return {
        duration: 150, focus: [45, 2], follow: 'mini',
        strips: [
          { tex: 'asphalt-fresh', a0: 20, a1: 150, o0: -0.5, o1: 3.0, layer: 1 },
          { tex: 'tack', a0: 26, a1: 150, o0: 3.0, o1: 4.8, layer: 1, opacity: 0.85 },
          { tex: 'asphalt-fresh', a0: 27.8, a1: t => P(t) - 2.2, o0: 3.0, o1: 4.8, layer: 2, from: 14 }
        ],
        actors: [
          ...closure({ a0: 12, a1: 150, lineO: -0.8, edgeO: 5, prefix: 'tc' }),
          path('mini', 'paver-mini', [[0, 30, 3.9], ...sample(P, 14, 134, 2, 3.9).map(k => [k.t, k.a, k.o, { lin: true }]), [150, P(150), 3.9]]),
          path('skid', 'skid-steer-s650', [[0, 46, 4.2], [14, 46, 4.2], ...sample(t => P(t) + 5.2, 15, 150, 3, 4.2).map(k => [k.t, k.a, k.o, { lin: true, rev: true }])], { yaw: PI }),
          path('rake1', 'person-groundworker', sample(t => Math.max(28, P(t) - 4), 0, 150, 3, 3.0).map(k => [k.t, k.a, k.o, { lin: true }])),
          path('rake2', 'person-groundworker', sample(t => Math.max(28, P(t) - 7.5), 0, 150, 3, 5.1).map(k => [k.t, k.a, k.o, { lin: true }])),
          path('screed', 'person-operative', sample(t => P(t) - 2.6, 0, 150, 3, 5.3).map(k => [k.t, k.a, k.o, { lin: true }])),
          path('trench', 'trench-roller', [[0, 26, 4.4], [40, 26, 4.4], [52, 40, 4.4], [64, 26, 4.4, { rev: true }], [80, 50, 4.4], [96, 30, 4.4, { rev: true }], [116, 62, 4.4], [136, 36, 4.4, { rev: true }], [150, 60, 4.4]]),
          path('plate', 'plate-compactor', [[0, 24, 5.0], [60, 24, 5.0], [80, 30, 4.9], [100, 24, 4.9], [120, 34, 4.9], [150, 30, 4.9]]),
          still('tandem', 'roller-tandem-cb2', 24, 1.6, 0),
          still('flag', 'person-traffic-marshal', 2, -2.6, 0)
        ],
        steps: [
          { t: 0, title: 'Read the small-area plan', hud: 'Edge strip, joint to the existing mat, tie-ins at the start.', cite: cite('K2', 'Interpret job planning') },
          { t: 8, title: 'A smaller paver for a narrow strip', hud: 'A compact paver fed by a skid steer.', cite: cite('I2', 'Types of paving machines'), focus: [32, 3] },
          { t: 14, title: 'Set the screed and go', hud: 'The screed operator watches the end gate and the joint.', cite: cite('J5', 'Set-up screed') },
          { t: 30, title: 'Rakers on the joint', hud: 'One raker works the longitudinal joint, one the outside edge.', cite: cite('K1', 'Typical raker duties') },
          { t: 48, title: 'Bumping the joint', hud: 'Local adjustment of loose mat, not raking it across.', cite: cite('K3', 'Common techniques') },
          { t: 64, title: 'Check depth of mat', hud: 'The screed operator probes the loose depth behind the screed.', cite: cite('J5', 'Check depth of mat') },
          { t: 80, title: 'Small compaction tools', hud: 'Trench roller and plate compactor at the edge and the start joint.', cite: cite('K3', 'Common hand work crew duties') },
          { t: 104, title: 'Heat and fumes', hud: 'Handwork is close to hot mix and moving machines.', cite: cite('K2', 'Raker-specific safety hazards') },
          { t: 120, title: 'Ride quality', hud: 'A poor joint shows up in the profile measurement.', cite: cite('G6', 'Define Section 502') }
        ],
        checks: [{ code: 'K3', n: 0 }, { code: 'K1', n: 0 }, { code: 'G6', n: 0 }]
      };
    }
  });

  /* 8. Screed width, stakes and line on a wide road. */
  S.push({
    id: 'screed-line', group: 'Handwork and screed', area: '264-street',
    title: 'Screed, stakes and line',
    codes: ['J1', 'J3', 'I6', 'I2', 'A5', 'F2', 'H5'],
    summary: 'A wheeled paver lays a 4.5 m pass on 264 Street, steering to a stringline set from offset stakes. The grade person reads the stakes; the screed operator works the extension and the depth.',
    build() {
      const P = t => 26 + 0.6 * clamp(t - 20, 0, 140);
      const stakes = row('stake', 'traffic-cone', 20, 120, 20, 8.6, 0, { lift: 0 });
      return {
        duration: 170, focus: [50, 2], follow: 'paver',
        strips: [
          { tex: 'base-gravel', a0: 10, a1: 160, o0: 0, o1: 7.5, layer: 1 },
          { tex: 'asphalt-fresh', a0: 22.5, a1: t => P(t) - 3.5, o0: 0.3, o1: 4.8, layer: 2, from: 20 }
        ],
        actors: [
          ...closure({ a0: 6, a1: 160, lineO: -0.3, edgeO: 7.4, signO: 8.4, prefix: 'tc' }),
          ...stakes,
          path('paver', 'paver-wheeled', [[0, 26, 2.55], ...sample(P, 20, 160, 2, 2.55).map(k => [k.t, k.a, k.o, { lin: true }]), [170, P(170), 2.55]]),
          path('truck', 'tipper-26t', [[0, 34.1, 2.55], ...sample(t => P(t) + 8.1, 20, 90, 2, 2.55).map(k => [k.t, k.a, k.o, { lin: true }]), [96, P(90) + 30, -3], [110, 260, -3]], { until: 110 }),
          path('screed', 'person-operative', sample(t => P(t) - 3.3, 0, 170, 3, 5.1).map(k => [k.t, k.a, k.o, { lin: true }])),
          path('grade', 'person-engineer-surveying', [[0, 18, 9.4], [12, 18, 9.4], [24, 40, 9.4], [40, 40, 9.4], [60, 60, 9.4], [80, 80, 9.4], [100, 100, 9.4], [120, 120, 9.4], [170, 120, 9.4]]),
          still('super', 'person-supervisor', 16, 9.8, PI / 2)
        ],
        steps: [
          { t: 0, title: 'Which project, which drawings', hud: 'Plan, profile and cross-section describe the same place.', cite: cite('A5', 'Read three views') },
          { t: 6, title: 'Stakes at an offset', hud: 'Orange markers stand in for the offset stakes along the shoulder.', cite: cite('H5', 'Abbreviations used on stakes'), focus: [20, 7] },
          { t: 12, title: 'From control to stakes', hud: 'The grade person turns the survey control into usable marks.', cite: cite('F2', 'Define role of Grade Person') },
          { t: 20, title: 'Follow the line', hud: 'The paver steers to its reference with small, smooth corrections.', cite: cite('I6', 'Fundamentals of paver operation') },
          { t: 34, title: 'Screed width and extensions', hud: 'The pass width is set by the screed and its extension.', cite: cite('J1', 'Screed categories') },
          { t: 56, title: 'Thickness and width', hud: 'The screed operator checks loose depth and the edge against the plan.', cite: cite('J3', 'Maintain mat thickness') },
          { t: 80, title: 'Tractor, screed and feed', hud: 'Hopper, conveyors and augers feed the screed.', cite: cite('I2', 'Major components') },
          { t: 110, title: 'Talk in short messages', hud: 'Side, station, observation, request.', cite: cite('J3', 'Communication techniques') }
        ],
        checks: [{ code: 'I6', n: 0 }, { code: 'J3', n: 0 }, { code: 'F2', n: 0 }]
      };
    }
  });

  /* 9. Base and final grade on a lot. */
  S.push({
    id: 'grade-prep', group: 'Grade and earthworks', area: 'lot-burnaby',
    title: 'Base and final grade',
    codes: ['F1', 'F2', 'F3'],
    summary: 'On a Burnaby construction lot the base course for a parking area is brought to final grade: the grader trims, the water truck conditions the gravel, a single-drum roller compacts and the grade person checks crossfall before paving.',
    build() {
      const passes = [];
      for (let i = 0; i < 6; i++) { const o = -10 + i * 3.6; passes.push([10 + i * 18, -34, o, i ? { rev: true } : {}], [18 + i * 18, 34, o]); }
      const rolls = [];
      for (let i = 0; i < 8; i++) { const o = -11 + i * 3; rolls.push([30 + i * 14, 34, o], [36 + i * 14, -34, o + 3, { rev: true }]); }
      return {
        duration: 150, focus: [0, 0], follow: 'grader',
        strips: [
          { tex: 'earth', a0: -50, a1: 50, o0: -26, o1: 26, layer: 0 },
          { tex: 'base-gravel', a0: -38, a1: 38, o0: -14, o1: 14, layer: 1 }
        ],
        actors: [
          path('grader', 'motor-grader-140', [[0, -40, -10], ...passes]),
          path('water', 'truck-tanker-water', [[0, -44, 18], [20, -44, 18], [34, 40, 16], [44, 40, -16], [64, -40, -17], [76, -40, 17], [96, 40, 16], [150, 40, 16]]),
          path('roller', 'roller-single-drum', [[0, -40, -18], [20, -40, -18], [26, -34, -11], ...rolls]),
          path('grade', 'person-engineer-surveying', [[0, -36, 16], [40, -36, 16], [50, -20, 15.2], [70, -20, 15.2], [80, 0, 15.2], [100, 0, 15.2], [110, 20, 15.2], [150, 20, 15.2]]),
          still('cb', 'person-groundworker', 26, -16, PI),
          still('pile', 'stockpile-crushed', 44, -22, 0),
          still('pickup', 'pickup-double-cab', -46, -20, PI / 2)
        ],
        steps: [
          { t: 0, title: 'Water has to go somewhere', hud: 'The finished surface sheds water by crossfall to an approved low point.', cite: cite('F1', 'Proper road drainage') },
          { t: 10, title: 'Base under the asphalt', hud: 'The grader trims the gravel base in overlapping passes.', cite: cite('F1', 'Base') },
          { t: 20, title: 'Fine grading', hud: 'High spots come off, low spots are filled with approved material.', cite: cite('F3', 'Fine grading') },
          { t: 30, title: 'Compact the base', hud: 'The single-drum roller follows the grader; the water truck conditions the surface.', cite: cite('F1', 'Sub-base') },
          { t: 50, title: 'Check against the plans', hud: 'The grade person checks elevations against the drawing, not by eye.', cite: cite('F2', 'Confirm plans') },
          { t: 80, title: 'Boning the crossfall', hud: 'Sight rails compare intermediate levels with the design grade.', cite: cite('F3', 'Boning crown') },
          { t: 100, title: 'Utilities to grade', hud: 'Catch basins and lids are raised or set before paving.', cite: cite('F3', 'Check and raise utilities') },
          { t: 120, title: 'Mark the limit of paving', hud: 'The paving limits are laid out from the approved alignment.', cite: cite('F3', 'Limit of asphalt layout') }
        ],
        checks: [{ code: 'F1', n: 0 }, { code: 'F2', n: 0 }, { code: 'F3', n: 0 }]
      };
    }
  });

  /* 10. Earthworks: excavator loading an articulated hauler; dozer at the fill. */
  S.push({
    id: 'earthworks', group: 'Grade and earthworks', area: 'lot-surrey',
    title: 'Cut, load, haul, spread',
    codes: ['B2', 'F1', 'B1'],
    summary: 'On a Surrey construction lot an excavator loads an articulated dump truck from the cut; the truck hauls to the fill area where a dozer spreads and a roller compacts. A spotter manages the loading area.',
    build() {
      const cyc = 9, loads = [16, 62, 108];
      // in along the haul road, load beside the excavator, loop round to the fill, back to the haul road
      const trip = (t) => [[t - 16, 45, -20], [t - 10, 20, -20], [t - 4, -2, -6.8], [t, -14, -6.8], [t + 4 * cyc, -14, -6.8],
        [t + 4 * cyc + 5, -34, -6.8], [t + 4 * cyc + 9, -44, 6], [t + 4 * cyc + 13, -30, 22], [t + 4 * cyc + 20, 20, 22], [t + 4 * cyc + 23, 30, 14], [t + 4 * cyc + 28, 30, 14], [t + 4 * cyc + 32, 50, 0], [t + 4 * cyc + 37, 45, -20]];
      const adt1 = path('adt1', 'adt-730', [...trip(16), [92, 45, -20], ...trip(108)]);
      const adt2 = path('adt2', 'adt-730', [[0, 45, -20], [46, 45, -20], ...trip(62)], { from: 40 });
      return {
        duration: 150, focus: [8, 0], follow: 'exc',
        strips: [
          { tex: 'earth', a0: -50, a1: 55, o0: -30, o1: 30, layer: 0 },
          { tex: 'base-gravel', a0: -45, a1: 50, o0: -24, o1: -16, layer: 1 }
        ],
        actors: [
          { id: 'exc', asset: 'excavator-30t', yaw: PI, keys: [{ t: 0, a: -14, o: 0 }], poses: digPoses(loads, 4, cyc, -PI / 2) },
          adt1, adt2,
          still('spoil1', 'stockpile-spoil', 22, 19, 0, { from: 80 }),
          still('spoil2', 'stockpile-spoil', 21, 12, 0, { from: 126 }),
          path('dozer', 'dozer-d6', [[0, 12, 30], [82, 12, 30], [90, 24, 30], [96, 14, 30, { rev: true }], [104, 26, 32], [110, 16, 32, { rev: true }], [128, 16, 32], [136, 28, 30], [142, 16, 30, { rev: true }], [150, 26, 32]]),
          path('roller', 'roller-single-drum', [[0, 40, 34], [100, 40, 34], [110, 20, 36, { rev: true }], [120, 42, 36], [130, 20, 38, { rev: true }], [140, 42, 38], [150, 24, 38, { rev: true }]]),
          still('spot', 'person-banksman', -6, -14, PI / 2),
          path('water', 'truck-tanker-water', [[0, -44, -20], [30, -44, -20], [60, 46, -20], [90, -44, -20, { rev: true }], [150, -44, -20]]),
          still('pickup', 'pickup-double-cab', -40, 22, 0)
        ],
        steps: [
          { t: 0, title: 'Orientation to this site', hud: 'Haul route, loading area, fill area and pedestrian route are agreed first.', cite: cite('B1', 'Begin with the work') },
          { t: 6, title: 'Truck to the loading position', hud: 'The dump truck pulls alongside the excavator on the spotter\'s signal.', cite: cite('B2', 'Equipment specific hazards'), focus: [-10, -6] },
          { t: 16, title: 'Load over the side', hud: 'The excavator swings over the truck body; nobody stands in the swing radius.', cite: cite('B2', 'Consequences of lapses') },
          { t: 60, title: 'Haul to the fill', hud: 'The loaded truck travels the haul road to the fill area.', cite: cite('F1', 'Sub grade'), focus: [20, 6] },
          { t: 74, title: 'Spread and compact', hud: 'The dozer spreads the load; the roller compacts in lifts.', cite: cite('F1', 'Sub-base') },
          { t: 100, title: 'Dust on the haul road', hud: 'The water truck keeps the haul road damp.', cite: cite('B1', '7.2') }
        ],
        checks: [{ code: 'B2', n: 1 }, { code: 'F1', n: 1 }]
      };
    }
  });

  /* 11. Pit, crushing and the asphalt plant. */
  S.push({
    id: 'pit-plant', group: 'Plant and materials', area: 'lot-langley',
    title: 'Pit, crusher and asphalt plant',
    codes: ['C1', 'C2', 'C3', 'C4', 'D1', 'D2', 'D3', 'E1', 'E2', 'G1', 'G2', 'B8'],
    summary: 'A Langley lot set up as a pit and plant site: an excavator feeds the cone crusher, a wheel loader builds stockpiles and feeds the plant, a technician samples aggregate and a haul truck loads mix at the plant.',
    build() {
      const loader = [];
      for (let i = 0; i < 6; i++) { const t = 10 + i * 22; loader.push([t, 26, -14], [t + 5, 18, -14, { rev: true }], [t + 11, 2, 8], [t + 14, 2, 8], [t + 18, 14, -4, { rev: true }], [t + 22, 26, -14]); }
      return {
        duration: 150, focus: [0, 0], follow: 'loader',
        strips: [{ tex: 'base-gravel', a0: -50, a1: 55, o0: -32, o1: 30, layer: 0 }],
        actors: [
          still('plant', 'asphalt-plant', -18, 16, 0),
          still('crusher', 'cone-40t', 34, -22, PI),
          still('pileA', 'stockpile-aggregate-15m', 32, -6, 0),
          still('pileS', 'stockpile-sand', 16, -26, 0),
          still('pileC', 'stockpile-crushed', 48, 8, 0),
          { id: 'exc', asset: 'excavator-20t', yaw: 0, keys: [{ t: 0, a: 50, o: -22 }], poses: digPoses(6, 14, 10, PI / 2) },
          path('loader', 'wheel-loader-950', [[0, 26, -14], ...loader]),
          path('truck', 'tipper-26t', [[0, -50, -6], [20, -50, -6], [34, -18, 6], [60, -18, 6], [74, 20, 14], [88, 60, 24]], { until: 88 }),
          path('truck2', 'tipper-18t', [[80, -50, -6], [94, -18, 6], [150, -18, 6]], { from: 80 }),
          path('tech', 'person-engineer-surveying', [[0, 22, -2], [30, 22, -2], [40, 10, 0], [70, 10, 0], [80, -6, 4], [150, -6, 4]]),
          still('tank', 'propane-tank-1000', -40, 8, 0),
          still('cage', 'propane-cage', -42, 3, 0),
          still('worker', 'person-groundworker', 28, -30, 0)
        ],
        steps: [
          { t: 0, title: 'Pit and quarry', hud: 'Excavated deposit goes to the crusher; finished products go to stockpiles.', cite: cite('C1', 'Gravel pits') },
          { t: 6, title: 'Feed the crusher', hud: 'The excavator feeds the cone crusher from the pit face.', cite: cite('C1', 'Crushing equipment'), focus: [40, -18] },
          { t: 14, title: 'Noise and nip points', hud: 'Crushing and conveyors stay guarded; people stay out of the loader routes.', cite: cite('B8', 'Site specific hazards') },
          { t: 24, title: 'Stockpiles by product', hud: 'Each pile is one product, kept apart to avoid mixing.', cite: cite('C1', 'Explain stockpiling'), focus: [28, -10] },
          { t: 34, title: 'Know the product', hud: 'Crushed, screened and washed products behave differently.', cite: cite('C2', 'Common products') },
          { t: 42, title: 'Sample the aggregate', hud: 'The technician samples by the specified method and location.', cite: cite('E2', 'Aggregate sampling') },
          { t: 52, title: 'Into the plant', hud: 'The loader feeds the cold-feed bins.', cite: cite('C3', 'The operation of a drum plant'), focus: [-12, 10] },
          { t: 62, title: 'The mix design', hud: 'Aggregate skeleton, binder and air voids, set by the design.', cite: cite('E1', 'Asphalt/aggregate composition') },
          { t: 72, title: 'Reclaimed asphalt', hud: 'RAP replaces some new material when the design allows it.', cite: cite('D2', 'Use of recycled materials in hot mix') },
          { t: 82, title: 'Dust and emissions', hud: 'The baghouse captures dust from the drying process.', cite: cite('D3', 'Use of Bag house') },
          { t: 92, title: 'Load-out to the truck', hud: 'The next truck loads at the plant for the paving site.', cite: cite('C4', 'Engineer Specs') },
          { t: 104, title: 'Green properties', hud: 'Recycling and reuse are part of the product\'s story.', cite: cite('D1', 'Define Green properties') },
          { t: 116, title: 'Gradation and audits', hud: 'Test results are traced to lots and records.', cite: cite('G1', 'The audit process') },
          { t: 128, title: 'Binder content', hud: 'Asphalt content is compared with the approved content.', cite: cite('G2', 'Define Section 502') },
          { t: 138, title: 'Fuel on site', hud: 'Storage containment depends on the container type.', cite: cite('D2', 'Type 1 storage'), focus: [-38, 6] }
        ],
        checks: [{ code: 'C1', n: 0 }, { code: 'C3', n: 0 }, { code: 'E2', n: 0 }, { code: 'D3', n: 0 }]
      };
    }
  });

  /* 12. Night paving: fatigue and weather. */
  S.push({
    id: 'night-shift', group: 'Safety', area: 'annacis',
    title: 'Night shift paving',
    codes: ['B10', 'B6', 'B7', 'I7'],
    summary: 'The same paving train at night: work lights on the machines, a longer closure and a crew managing fatigue and changing weather through the shift.',
    build() {
      const P = t => 34 + 0.55 * clamp(t - 10, 0, 120);
      const mat = t => P(t) - 3.5;
      return {
        duration: 140, focus: [50, 0], follow: 'paver', env: 'night',
        strips: [
          { tex: 'tack', a0: 22, a1: 170, o0: 0, o1: 3.5, layer: 1, opacity: 0.85 },
          { tex: 'asphalt-fresh', a0: 30.5, a1: mat, o0: 0, o1: 3.5, layer: 2, from: 10 }
        ],
        coverage: [{ a0: 30, a1: 100, o0: 0, o1: 3.5, from: 20, visible: false, rollers: [{ id: 'roller', width: 2.1 }] }],
        actors: [
          ...closure({ a0: 0, a1: 172, prefix: 'tc' }),
          path('paver', 'paver-tracked', [[0, 34, 1.75], ...sample(P, 10, 130, 2, 1.75).map(k => [k.t, k.a, k.o, { lin: true }]), [140, P(140), 1.75]], { light: true }),
          path('truck', 'tipper-26t', [[0, 42.1, 1.75], ...sample(t => P(t) + 8.1, 10, 70, 2, 1.75).map(k => [k.t, k.a, k.o, { lin: true }]), [76, P(70) + 30, -1.75], [90, 260, -1.75]], { until: 90 }),
          { id: 'roller', asset: 'roller-tandem-cb13', light: true, keys: rollerKeys({ t0: 20, tEnd: 140, z0: 31, len: 18, lanes: [0.95, 2.55], pairs: 1, v: 4, front: mat, gap: 3, start: [18, 1.75] }) },
          path('screed', 'person-operative', sample(t => P(t) - 3.3, 0, 140, 4, 3.75).map(k => [k.t, k.a, k.o, { lin: true }])),
          still('flag0', 'person-traffic-marshal', -30, -4.2, 0), still('flag1', 'person-traffic-marshal', 190, 4.2, PI),
          still('foreman', 'person-supervisor', 20, 5.0, PI / 2),
          still('pickup', 'pickup-double-cab', 12, 5.6, 0, { light: true })
        ],
        steps: [
          { t: 0, title: 'Night work changes the hazards', hud: 'Lower visibility for drivers and crew; the closure is lit and longer.', cite: cite('B7', 'Review TCP training content') },
          { t: 10, title: 'Paving under lights', hud: 'Machine lights mark the work area.', cite: cite('I7', 'Standard moves') },
          { t: 30, title: 'Sleep debt', hud: 'The foreman checks how the crew slept before the shift.', cite: cite('B10', 'Define mental fatigue'), focus: [20, 4] },
          { t: 55, title: 'A schedule that helps', hud: 'Shift length, breaks and the drive home are part of the plan.', cite: cite('B10', 'Define a work schedule') },
          { t: 80, title: 'Cold and heat on the body', hud: 'Hot mix beside a cold night: layers and breaks.', cite: cite('B6', 'The effects of temperature') },
          { t: 100, title: 'Drink water', hud: 'Water is on the truck and breaks are planned.', cite: cite('B6', 'The importance of proper hydration') },
          { t: 120, title: 'Training to recognise fatigue', hud: 'Know the signs in yourself and in others.', cite: cite('B10', 'Discuss available training') }
        ],
        checks: [{ code: 'B10', n: 0 }, { code: 'B6', n: 0 }]
      };
    }
  });

  /* 13. End of shift: shutdown, cleaning, maintenance, propane. */
  S.push({
    id: 'shutdown', group: 'Maintenance and shutdown', area: 'lot-burnaby',
    title: 'End of shift: shutdown and service',
    codes: ['H4', 'H7', 'I5', 'I8', 'J2', 'J4', 'J6', 'L4', 'L6', 'B5', 'B3', 'B4'],
    summary: 'The paving spread parks on a Burnaby lot at the end of the shift. Operators shut down in sequence, the screed is cleaned, machines are serviced from their charts and the propane cylinders go back to their cage.',
    build() {
      return {
        duration: 150, focus: [0, 0], follow: 'paver',
        strips: [{ tex: 'base-gravel', a0: -45, a1: 45, o0: -22, o1: 22, layer: 0 }],
        actors: [
          path('paver', 'paver-tracked', [[0, -40, -8], [14, -6, -8], [150, -6, -8]]),
          path('roller1', 'roller-tandem-cb13', [[0, -44, -2], [18, 2, -2], [150, 2, -2]]),
          path('roller2', 'roller-tandem-cb7', [[0, -48, 3], [22, 8, 3], [150, 8, 3]]),
          path('planer', 'planer-2m', [[0, -46, 10], [26, 4, 10], [150, 4, 10]]),
          path('sweeper', 'truck-road-sweeper', [[0, -48, 16], [30, 10, 16], [150, 10, 16]]),
          still('hammer', 'excavator-hammer-20t', 28, -14, PI),
          still('tank', 'propane-tank-1000', -20, 18, 0),
          path('cage', 'propane-cage', [[0, -24, 14], [150, -24, 14]]),
          path('op1', 'person-operative', [[0, -12, -11], [16, -12, -11], [30, -10, -11], [44, -2, -11], [60, -10, -11], [80, -10, -6], [150, -10, -6]]),
          path('op2', 'person-operative', [[0, 6, -5], [22, 6, -5], [40, 10, -5], [70, 10, 0.2], [150, 10, 0.2]]),
          path('mech', 'person-groundworker', [[0, 18, 6], [60, 18, 6], [80, 8, 6.8], [100, 0, 6.8], [120, -4, 13.5], [150, -4, 13.5]]),
          path('prop', 'person-groundworker', [[0, -14, 18], [110, -14, 18], [124, -22, 16], [150, -22, 16]]),
          still('super', 'person-supervisor', 20, 18, PI)
        ],
        steps: [
          { t: 0, title: 'Park where it belongs', hud: 'Each machine goes to its designated, stable parking spot.', cite: cite('I8', 'Shut-down procedures') },
          { t: 12, title: 'Paver shutdown', hud: 'The paver stops, screed down, controls in their parked state.', cite: cite('J6', 'Shut down procedures'), focus: [-6, -8] },
          { t: 18, title: 'Roller shutdown', hud: 'The rollers park with access for service and refuelling.', cite: cite('L6', 'Shut-down procedures') },
          { t: 26, title: 'Planer shutdown', hud: 'The planer parks clear of traffic and pedestrians.', cite: cite('H7', 'Shut down procedures') },
          { t: 32, title: 'Clean the screed', hud: 'Buildup comes off with the approved method and product.', cite: cite('J6', 'Clean screed after use') },
          { t: 44, title: 'Heat and pinch points', hud: 'The screed plates stay hot long after shutdown.', cite: cite('J2', 'Machine-specific safety hazards') },
          { t: 56, title: 'Grease from the chart', hud: 'Lubrication points and intervals come from the machine\'s chart.', cite: cite('I5', 'Service lubrication') },
          { t: 68, title: 'Screed plates', hud: 'Inspect and maintain the screed plate.', cite: cite('J4', 'Maintain screed plate') },
          { t: 80, title: 'Roller service', hud: 'Spray system, scrapers and fluids.', cite: cite('L4', 'Add fluids') },
          { t: 92, title: 'Planer service', hud: 'Air intake restriction indicator and pre-cleaner.', cite: cite('H4', 'Service air intake') },
          { t: 104, title: 'Sweeper parked', hud: 'Brush raised and stopped before anyone approaches.', cite: cite('B3', 'Dangers associated with moving parts') },
          { t: 110, title: 'Propane back to the cage', hud: 'Cylinders are stored upright in the ventilated cage.', cite: cite('B5', 'Proper storage and handling'), focus: [-22, 15] },
          { t: 128, title: 'Breaking tools', hud: 'The hammer on this excavator is hydraulic; the outline\'s handheld air hammer is not modelled.', cite: cite('B4', 'Noise and vibration'), focus: [26, -12] }
        ],
        checks: [{ code: 'I8', n: 0 }, { code: 'B5', n: 0 }, { code: 'B4', n: 0 }]
      };
    }
  });

  /* 14. Patch: break out, clean, place, compact. */
  S.push({
    id: 'patch', group: 'Handwork and screed', area: 'still-creek',
    title: 'Utility cut patch',
    codes: ['B4', 'K3', 'B3', 'F3', 'L1'],
    summary: 'A trench patch on Still Creek Avenue: the broken material is removed, the base is trimmed, mix is placed by hand and compacted with small equipment before the lane reopens.',
    build() {
      return {
        duration: 120, focus: [60, 2], follow: 'exc',
        strips: [
          { tex: 'earth', a0: 52, a1: 70, o0: 0.8, o1: 3.6, layer: 1, until: 40 },
          { tex: 'base-gravel', a0: 52, a1: 70, o0: 0.8, o1: 3.6, layer: 1, from: 40 },
          { tex: 'asphalt-fresh', a0: 52, a1: t => clamp(52 + (t - 62) * 0.6, 52, 70), o0: 0.8, o1: 3.6, layer: 2, from: 62 }
        ],
        actors: [
          ...closure({ a0: 36, a1: 86, lineO: -0.3, edgeO: 5, taperLen: 18, step: 6, prefix: 'tc' }),
          { id: 'exc', asset: 'excavator-hammer-20t', yaw: 0, keys: [{ t: 0, a: 46, o: 2.2 }, { t: 30, a: 46, o: 2.2 }, { t: 38, a: 32, o: 2.2, rev: true }], poses: [{ t: 0, boom: 0.1, stick: 0.4, bucket: 0.2 }, { t: 4, boom: -0.25, stick: 0.6, bucket: -0.3 }, { t: 26, boom: -0.2, stick: 0.5, bucket: -0.3 }, { t: 30, boom: 0.3, stick: 0.2, bucket: 0.3 }] },
          path('skid', 'skid-steer-s650', [[0, 78, 2.2], [30, 78, 2.2], [36, 70, 2.2], [40, 76, 2.2, { rev: true }], [44, 70, 2.2], [48, 78, 2.2, { rev: true }], [60, 82, 2.2]]),
          path('truck', 'tipper-18t', [[0, 90, 2.2], [56, 90, 2.2], [62, 80, 2.2, { rev: true }], [100, 80, 2.2], [108, 100, 2.2], [120, 200, 2.2]]),
          path('rake1', 'person-groundworker', [[0, 74, 4.6], [62, 74, 4.6], [70, 60, 3.0], [90, 66, 1.6], [120, 66, 1.6]]),
          path('rake2', 'person-groundworker', [[0, 76, 4.8], [62, 76, 4.8], [72, 55, 1.4], [92, 62, 3.2], [120, 62, 3.2]]),
          path('plate', 'plate-compactor', [[0, 72, 4.8], [44, 72, 4.8], [50, 60, 2.2], [58, 54, 2.2]], { until: 60 }),
          path('trench', 'trench-roller', [[0, 84, 4.4], [94, 84, 4.4], [100, 70, 2.2], [104, 52, 2.2], [108, 70, 2.2, { rev: true }], [112, 52, 2.2], [120, 70, 2.2, { rev: true }]]),
          still('flag', 'person-traffic-marshal', 10, -3, 0)
        ],
        steps: [
          { t: 0, title: 'Break out the old surface', hud: 'A hydraulic breaker breaks the patch area; the outline\'s handheld air hammer is not modelled.', cite: cite('B4', 'Hazards of flying debris'), focus: [50, 2] },
          { t: 30, title: 'Clean out', hud: 'The skid steer removes the broken material.', cite: cite('B3', 'Effects of noise and dust') },
          { t: 44, title: 'Base to grade', hud: 'The base is brought up and compacted with the plate compactor.', cite: cite('F3', 'Fine grading') },
          { t: 62, title: 'Place by hand', hud: 'Mix from the truck is placed and raked into the patch.', cite: cite('K3', 'Common hand work crew duties'), focus: [60, 2] },
          { t: 96, title: 'Compact the patch', hud: 'A trench roller compacts the narrow area.', cite: cite('L1', 'Types of Compaction Rollers') }
        ],
        checks: [{ code: 'K3', n: 1 }, { code: 'B4', n: 1 }]
      };
    }
  });

  /* 15. Industry tour: roles, history and future, on a working site. */
  S.push({
    id: 'site-tour', group: 'Industry', area: 'lougheed',
    title: 'Site walk: the trade and the industry',
    codes: ['A1', 'A2', 'A4', 'A5', 'A6', 'B1'],
    summary: 'A supervisor walks a new crew member along a paving job on Lougheed Highway: who does what, how the road is built in layers, where the trade came from and where it is going.',
    build() {
      const P = t => 60 + 0.4 * clamp(t, 0, 140);
      return {
        duration: 140, focus: [70, 4], follow: 'super',
        strips: [
          { tex: 'asphalt-milled', a0: 40, a1: 200, o0: 4, o1: 7.4, layer: 1 },
          { tex: 'asphalt-fresh', a0: 50, a1: t => P(t) - 3.5, o0: 4, o1: 7.4, layer: 2 }
        ],
        actors: [
          ...closure({ a0: 30, a1: 200, lineO: 3.8, edgeO: 7.6, signO: 8.6, prefix: 'tc' }),
          path('paver', 'paver-tracked', sample(P, 0, 140, 2, 5.7).map(k => [k.t, k.a, k.o, { lin: true }])),
          path('truck', 'tipper-26t', sample(t => P(t) + 8.1, 0, 140, 2, 5.7).map(k => [k.t, k.a, k.o, { lin: true }])),
          { id: 'roller', asset: 'roller-tandem-cb13', keys: rollerKeys({ t0: 0, tEnd: 140, z0: 50, len: 16, lanes: [4.95, 6.45], pairs: 1, v: 3.5, front: t => P(t) - 3.5, gap: 3 }) },
          path('super', 'person-supervisor', [[0, 34, 8.4], [20, 34, 8.4], [40, 52, 8.4], [70, 52, 8.4], [90, 70, 8.4], [140, 70, 8.4]]),
          path('new', 'person-groundworker', [[0, 33, 9.2], [20, 33, 9.2], [40, 51, 9.2], [70, 51, 9.2], [90, 69, 9.2], [140, 69, 9.2]]),
          still('tcp', 'person-traffic-marshal', 24, 8.8, 0)
        ],
        steps: [
          { t: 0, title: 'What this road is for', hud: 'Start with the purpose, then the material, then the machines.', cite: cite('A1', 'Start with the purpose') },
          { t: 14, title: 'Orientation before work', hud: 'Hazards, controls and who to ask.', cite: cite('B1', 'Safety orientation') },
          { t: 28, title: 'Layers under the surface', hud: 'Surface, base and subbase do different jobs.', cite: cite('A5', 'Distinguish the supporting layers'), focus: [52, 6] },
          { t: 46, title: 'Roles and handovers', hud: 'Paver operator, screed, rakers, rollers, trucks and traffic control depend on each other.', cite: cite('A4', 'Understand the role and the handover') },
          { t: 70, title: 'Where roads came from', hud: 'Roads have always followed materials, movement and power.', cite: cite('A2', 'Ask what a road was built to do') },
          { t: 96, title: 'Where the trade is going', hud: 'New methods are tested against a defined need.', cite: cite('A6', 'Turn a promising idea') },
          { t: 118, title: 'Shared safety system', hud: 'Planning, equipment, supervision and reporting all count.', cite: cite('A4', 'Treat health and safety') }
        ],
        checks: []
      };
    }
  });

  // keep only steps/codes that exist in the textbook data
  for (const s of S) s.codes = s.codes.filter(c => KNOW.competencies[c]);
  return S;
}
