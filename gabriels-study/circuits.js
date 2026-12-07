/* Line E activities: circuit calculations, ladder logic, C-S-R terminals, motor and relay identification. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const round = (x, d = 2) => Math.round(x * 10 ** d) / 10 ** d;
  const close = (got, want) => Number.isFinite(got) && Math.abs(got - want) <= Math.max(Math.abs(want) * 0.01, 0.005);

  function svg(w, h, label) {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', `0 0 ${w} ${h}`);
    s.setAttribute('role', 'img');
    s.setAttribute('aria-label', label);
    s.classList.add('diagram');
    return s;
  }
  function add(s, tag, attrs, text) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    s.append(n);
    return n;
  }
  const wire = (s, pts) => add(s, 'polyline', { points: pts.map(p => p.join(',')).join(' '), class: 'w' });
  function resistor(s, x, y, vertical, label) {
    if (vertical) { add(s, 'rect', { x: x - 10, y: y - 24, width: 20, height: 48, rx: 3, class: 'r' }); add(s, 'text', { x: x + 16, y: y + 5, class: 't' }, label); }
    else { add(s, 'rect', { x: x - 24, y: y - 10, width: 48, height: 20, rx: 3, class: 'r' }); add(s, 'text', { x: x, y: y - 16, 'text-anchor': 'middle', class: 't' }, label); }
  }
  function source(s, x, y, volts) {
    add(s, 'line', { x1: x - 14, y1: y - 6, x2: x + 14, y2: y - 6, class: 'w thick' });
    add(s, 'line', { x1: x - 8, y1: y + 6, x2: x + 8, y2: y + 6, class: 'w thick' });
    add(s, 'text', { x: x - 22, y: y + 4, 'text-anchor': 'end', class: 't' }, volts + ' V');
  }

  /* Activity 1: series and parallel circuits */
  function circuitProblem() {
    const kind = pick(['series', 'parallel']);
    const n = pick([2, 3]);
    const Rs = shuffle([4, 6, 8, 10, 12, 15, 20, 24, 30, 40, 60]).slice(0, n);
    const V = pick([12, 24, 120, 240]);
    const Rt = kind === 'series' ? Rs.reduce((a, b) => a + b, 0) : 1 / Rs.reduce((a, r) => a + 1 / r, 0);
    const It = V / Rt;
    const target = kind === 'series'
      ? { label: 'Voltage across R1 (V)', value: It * Rs[0], how: `V1 = I × R1 = ${round(It, 3)} × ${Rs[0]} = ${round(It * Rs[0])} V` }
      : { label: 'Current through R1 (A)', value: V / Rs[0], how: `I1 = V ÷ R1 = ${V} ÷ ${Rs[0]} = ${round(V / Rs[0], 3)} A` };
    const rtHow = kind === 'series'
      ? `Rt = ${Rs.join(' + ')} = ${round(Rt)} Ω`
      : `1/Rt = ${Rs.map(r => '1/' + r).join(' + ')}, so Rt = ${round(Rt, 3)} Ω`;
    return { kind, Rs, V, Rt, It, target, steps: [rtHow, `It = V ÷ Rt = ${V} ÷ ${round(Rt, 3)} = ${round(It, 3)} A`, target.how] };
  }
  function drawCircuit(p) {
    const s = svg(420, 220, `${p.kind} circuit, ${p.V} volt source, resistors ${p.Rs.join(', ')} ohms`);
    const L = 50, R = 390, T = 40, B = 190;
    source(s, L, 115, p.V);
    wire(s, [[L, 109], [L, T], [R, T], [R, B], [L, B], [L, 121]]);
    if (p.kind === 'series') {
      const xs = p.Rs.length === 2 ? [160, 300] : [130, 230, 330];
      p.Rs.forEach((r, i) => { add(s, 'rect', { x: xs[i] - 26, y: T - 12, width: 52, height: 24, class: 'gap' }); resistor(s, xs[i], T, false, `R${i + 1} = ${r} Ω`); });
    } else {
      const xs = p.Rs.length === 2 ? [190, 320] : [150, 250, 350];
      p.Rs.forEach((r, i) => { wire(s, [[xs[i], T], [xs[i], B]]); resistor(s, xs[i], 115, true, `R${i + 1} = ${r} Ω`); });
    }
    return s;
  }

  /* Activity 2: ladder diagram. Contacts are drawn in their shelf (de-energized) position. */
  function ladderState() {
    return { calling: Math.random() < 0.7, tripped: Math.random() < 0.3, fanOn: Math.random() < 0.4 };
  }
  function ladderAnswer(st) {
    const cr = st.calling && !st.tripped;
    return { cr, compressor: cr, fan: cr || st.fanOn, heater: !cr };
  }
  function contact(s, x, y, nc, label) {
    add(s, 'line', { x1: x - 8, y1: y - 12, x2: x - 8, y2: y + 12, class: 'w thick' });
    add(s, 'line', { x1: x + 8, y1: y - 12, x2: x + 8, y2: y + 12, class: 'w thick' });
    if (nc) add(s, 'line', { x1: x - 14, y1: y + 14, x2: x + 14, y2: y - 14, class: 'w' });
    add(s, 'text', { x, y: y - 18, 'text-anchor': 'middle', class: 't small' }, label);
  }
  function load(s, x, y, label) {
    add(s, 'circle', { cx: x, cy: y, r: 19, class: 'r' });
    add(s, 'text', { x, y: y + 5, 'text-anchor': 'middle', class: 't small' }, label);
  }
  function drawLadder() {
    const s = svg(520, 360, 'Ladder diagram with four rungs: thermostat and high pressure switch to relay coil CR; CR contact to compressor contactor; fan switch or CR contact to indoor fan; CR normally closed contact to crankcase heater');
    const L1 = 40, L2 = 480;
    add(s, 'line', { x1: L1, y1: 20, x2: L1, y2: 340, class: 'w thick' });
    add(s, 'line', { x1: L2, y1: 20, x2: L2, y2: 340, class: 'w thick' });
    add(s, 'text', { x: L1, y: 14, 'text-anchor': 'middle', class: 't small' }, 'L1');
    add(s, 'text', { x: L2, y: 14, 'text-anchor': 'middle', class: 't small' }, 'L2');
    const rung = (y, parts) => {
      wire(s, [[L1, y], [L2, y]]);
      for (const [x] of parts) add(s, 'rect', { x: x - 16, y: y - 6, width: 32, height: 12, class: 'gap' });
      for (const [x, fn] of parts) fn(x, y);
    };
    rung(60, [[130, (x, y) => contact(s, x, y, false, 'Thermostat')], [250, (x, y) => contact(s, x, y, true, 'HPS')], [430, (x, y) => load(s, x, y, 'CR')]]);
    rung(130, [[200, (x, y) => contact(s, x, y, false, 'CR')], [430, (x, y) => load(s, x, y, 'C')]]);
    rung(200, [[200, (x, y) => contact(s, x, y, false, 'CR')], [430, (x, y) => load(s, x, y, 'IFR')]]);
    wire(s, [[150, 200], [150, 256], [250, 256], [250, 200]]);
    add(s, 'rect', { x: 184, y: 250, width: 32, height: 12, class: 'gap' });
    contact(s, 200, 256, false, 'Fan ON');
    rung(320, [[200, (x, y) => contact(s, x, y, true, 'CR')], [430, (x, y) => load(s, x, y, 'CCH')]]);
    return s;
  }

  /* Activity 3: find C, S and R from three resistance readings */
  function csrProblem() {
    const cr = round(0.5 + Math.random() * 2.5, 1);
    const cs = round(cr * (1.5 + Math.random() * 2.5), 1);
    const sr = round(cr + cs, 1);
    const labels = shuffle(['C', 'S', 'R']);
    const term = {}; labels.forEach((name, i) => { term[name] = i + 1; });
    const pair = (a, b) => [term[a], term[b]].sort().join('–');
    const readings = shuffle([[pair('C', 'R'), cr], [pair('C', 'S'), cs], [pair('S', 'R'), sr]]);
    return { term, readings, cr, cs, sr };
  }

  /* Activity 4: motors and starting devices */
  const PARTS = [
    ['Split phase motor', 'A centrifugal switch drops out the start winding. There is no capacitor.'],
    ['Capacitor start motor', 'A start capacitor in series with the start winding, removed by a switch or relay once the motor is up to speed.'],
    ['PSC motor', 'A run capacitor stays in series with the start winding the whole time. Starting torque is low.'],
    ['CSR motor', 'A start capacitor and a run capacitor. Starting torque is high.'],
    ['Shaded pole motor', 'A copper ring sits on part of each pole. Used for small fans. Low efficiency.'],
    ['Current relay', 'Its coil is in series with the run winding. Its contacts are normally open and close on the high starting current.'],
    ['Potential relay', 'Its coil is wired between start and common. Its contacts are normally closed and open as the voltage across the start winding rises.'],
    ['PTC starting device', 'Its resistance rises sharply as it heats, almost stopping current to the start winding.'],
    ['Three-phase squirrel cage motor', 'Rotor bars shorted by end rings, no brushes, and you reverse it by swapping any two line leads.'],
  ];

  window.Circuits = { circuitProblem, drawCircuit, ladderState, ladderAnswer, drawLadder, csrProblem, PARTS, shuffle, close, round };
})();
