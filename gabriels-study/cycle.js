/* Line F activities: the vapour-compression cycle and the heat pump in cooling, heating and defrost. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  function svg(w, h, label) {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.setAttribute('role', 'img'); s.setAttribute('aria-label', label);
    s.classList.add('diagram'); return s;
  }
  function add(p, tag, attrs, text) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    p.append(n); return n;
  }
  const line = (p, pts, cls) => add(p, 'polyline', { points: pts.map(q => q.join(',')).join(' '), class: cls });
  function arrow(p, x, y, dir, cls) {
    const d = { r: [[-6, -6], [6, 0], [-6, 6]], l: [[6, -6], [-6, 0], [6, 6]], u: [[-6, 6], [0, -6], [6, 6]], d: [[-6, -6], [0, 6], [6, -6]] }[dir];
    add(p, 'polygon', { points: d.map(([a, b]) => `${x + a},${y + b}`).join(' '), class: 'arr ' + cls });
  }
  function button(p, label, onPick) {
    const g = add(p, 'g', { class: 'hit', tabindex: '0', role: 'button', 'aria-label': label });
    g.addEventListener('click', onPick);
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(); } });
    return g;
  }

  /* The basic cycle. Points 1 to 4 follow the refrigerant from the compressor. */
  const PARTS = {
    compressor: ['Compressor', 'Draws low pressure vapour from the evaporator and compresses it to a high pressure, high temperature vapour. The work done adds heat of compression.'],
    condenser: ['Condenser', 'Rejects heat to the air or water. The hot vapour desuperheats, condenses to a liquid at constant pressure, then subcools.'],
    metering: ['Metering device', 'Drops the pressure from the high side to the low side. Some liquid flashes to vapour, which cools the rest to evaporator temperature. Enthalpy stays the same.'],
    evaporator: ['Evaporator', 'Absorbs heat from the space or product. The cold liquid boils at constant pressure, then picks up superheat before leaving.'],
  };
  const POINTS = [
    { n: 1, name: 'Discharge line', state: 'High pressure, high temperature superheated vapour' },
    { n: 2, name: 'Liquid line', state: 'High pressure, warm subcooled liquid' },
    { n: 3, name: 'Metering device outlet', state: 'Low pressure, low temperature liquid and vapour mix' },
    { n: 4, name: 'Suction line', state: 'Low pressure, low temperature superheated vapour' },
  ];
  function drawCycle(onPick) {
    const s = svg(520, 340, 'Refrigeration cycle: compressor on the right, condenser across the top, metering device on the left, evaporator across the bottom, points 1 to 4 marked');
    line(s, [[440, 210], [440, 60], [360, 60]], 'pipe hi');
    line(s, [[160, 60], [80, 60], [80, 130]], 'pipe liq');
    line(s, [[80, 190], [80, 280], [160, 280]], 'pipe lo');
    line(s, [[360, 280], [440, 280], [440, 250]], 'pipe suc');
    arrow(s, 440, 120, 'u', 'hi'); arrow(s, 120, 60, 'l', 'liq'); arrow(s, 120, 280, 'r', 'lo'); arrow(s, 400, 280, 'r', 'suc');
    const coil = (y, key, label) => {
      const g = button(s, PARTS[key][0], () => onPick('part', key));
      add(g, 'rect', { x: 160, y: y - 22, width: 200, height: 44, rx: 6, class: 'box' });
      add(g, 'polyline', { points: [160, 180, 200, 220, 260, 300, 340, 360].map((x, i) => `${x},${y + (i % 2 ? 12 : -12)}`).join(' '), class: 'coil' });
      add(g, 'text', { x: 260, y: y + (y < 100 ? -30 : 42), 'text-anchor': 'middle', class: 't' }, label);
    };
    coil(60, 'condenser', 'Condenser (high side)'); coil(280, 'evaporator', 'Evaporator (low side)');
    const comp = button(s, 'Compressor', () => onPick('part', 'compressor'));
    add(comp, 'circle', { cx: 440, cy: 230, r: 26, class: 'box' });
    add(comp, 'text', { x: 440, y: 235, 'text-anchor': 'middle', class: 't small' }, 'COMP');
    const md = button(s, 'Metering device', () => onPick('part', 'metering'));
    add(md, 'rect', { x: 62, y: 130, width: 36, height: 60, rx: 4, class: 'box' });
    add(md, 'text', { x: 110, y: 165, class: 't small' }, 'Metering device');
    const spots = [[440, 90], [80, 95], [80, 225], [440, 268]];
    POINTS.forEach((pt, i) => {
      const g = button(s, 'Point ' + pt.n, () => onPick('point', i));
      add(g, 'circle', { cx: spots[i][0] + (i === 0 || i === 3 ? 22 : -22), cy: spots[i][1], r: 13, class: 'dot' });
      add(g, 'text', { x: spots[i][0] + (i === 0 || i === 3 ? 22 : -22), y: spots[i][1] + 5, 'text-anchor': 'middle', class: 't small' }, String(pt.n));
    });
    return s;
  }

  /* Heat pump. Flow directions for each mode. */
  const MODES = {
    cooling: { indoor: 'Evaporator', outdoor: 'Condenser', valve: 'Energized (O terminal)', ofan: 'On', aux: 'Off',
      dirs: { inH: 'r', inC: 'u', liq: 'l', outC: 'd', outH: 'r' }, hotTo: 'outdoor' },
    heating: { indoor: 'Condenser', outdoor: 'Evaporator', valve: 'De-energized (O terminal)', ofan: 'On', aux: 'As needed',
      dirs: { inH: 'l', inC: 'd', liq: 'r', outC: 'u', outH: 'l' }, hotTo: 'indoor' },
    defrost: { indoor: 'Evaporator', outdoor: 'Condenser (melting frost)', valve: 'Energized (O terminal)', ofan: 'Off', aux: 'On',
      dirs: { inH: 'r', inC: 'u', liq: 'l', outC: 'd', outH: 'r' }, hotTo: 'outdoor' },
  };
  function drawHeatPump(mode) {
    const m = MODES[mode];
    const s = svg(520, 340, `Heat pump in ${mode} mode`);
    const hotIn = m.hotTo === 'indoor';
    line(s, [[220, 60], [90, 60], [90, 90]], 'pipe ' + (hotIn ? 'hi' : 'suc'));
    line(s, [[300, 60], [430, 60], [430, 90]], 'pipe ' + (hotIn ? 'suc' : 'hi'));
    line(s, [[245, 85], [245, 150]], 'pipe hi');
    line(s, [[275, 85], [275, 150]], 'pipe suc');
    line(s, [[90, 230], [90, 290], [430, 290], [430, 230]], 'pipe liq');
    arrow(s, 155, 60, m.dirs.inH, hotIn ? 'hi' : 'suc');
    arrow(s, 365, 60, m.dirs.outH, hotIn ? 'suc' : 'hi');
    arrow(s, 245, 118, 'u', 'hi'); arrow(s, 275, 118, 'd', 'suc');
    arrow(s, 170, 290, m.dirs.liq, 'liq'); arrow(s, 350, 290, m.dirs.liq, 'liq');
    const coil = (x, label, role, dir) => {
      add(s, 'rect', { x: x - 50, y: 90, width: 100, height: 140, rx: 6, class: 'box' });
      add(s, 'polyline', { points: [100, 120, 140, 160, 180, 200, 220].map((y, i) => `${x + (i % 2 ? 30 : -30)},${y}`).join(' '), class: 'coil' });
      arrow(s, x + 40, 160, dir, 'liq');
      add(s, 'rect', { x: x - 72, y: 236, width: 144, height: 38, class: 'gap' });
      add(s, 'text', { x, y: 250, 'text-anchor': 'middle', class: 't' }, label);
      add(s, 'text', { x, y: 268, 'text-anchor': 'middle', class: 't small role' }, role);
    };
    coil(90, 'Indoor coil', m.indoor, m.dirs.inC);
    coil(430, 'Outdoor coil', m.outdoor, m.dirs.outC);
    add(s, 'rect', { x: 220, y: 35, width: 80, height: 50, rx: 6, class: 'box valve' });
    add(s, 'text', { x: 260, y: 56, 'text-anchor': 'middle', class: 't small' }, '4-way');
    add(s, 'text', { x: 260, y: 72, 'text-anchor': 'middle', class: 't small' }, 'valve');
    add(s, 'circle', { cx: 260, cy: 175, r: 26, class: 'box' });
    add(s, 'text', { x: 260, y: 180, 'text-anchor': 'middle', class: 't small' }, 'COMP');
    add(s, 'rect', { x: 245, y: 278, width: 30, height: 24, rx: 4, class: 'box' });
    add(s, 'text', { x: 260, y: 322, 'text-anchor': 'middle', class: 't small' }, 'Metering devices and check valves');
    return s;
  }
  const HP_QUESTIONS = mode => {
    const m = MODES[mode];
    return [
      { q: 'Which coil is the evaporator?', o: ['Indoor coil', 'Outdoor coil'], a: m.indoor === 'Evaporator' ? 'Indoor coil' : 'Outdoor coil',
        why: mode === 'heating' ? 'In heating, the outdoor coil absorbs heat from outdoor air.' : 'The valve sends hot gas outdoors, so the indoor coil is the evaporator.' },
      { q: 'Where does the compressor discharge (hot gas) go first?', o: ['Indoor coil', 'Outdoor coil'], a: m.hotTo === 'indoor' ? 'Indoor coil' : 'Outdoor coil',
        why: 'Hot gas always goes to the coil acting as the condenser.' },
      { q: 'Is the outdoor fan running?', o: ['Yes', 'No'], a: m.ofan === 'Off' ? 'No' : 'Yes',
        why: mode === 'defrost' ? 'The outdoor fan stops in defrost so the hot gas heat stays in the coil and melts the frost.' : 'The outdoor fan moves air over the outdoor coil in both normal modes.' },
      { q: 'On a system using the O terminal, is the reversing valve coil energized?', o: ['Yes', 'No'], a: m.valve.startsWith('Energized') ? 'Yes' : 'No',
        why: 'O energizes the valve in cooling, and defrost runs the system in cooling. Systems using B do the opposite.' },
    ];
  };
  window.Cycle = { PARTS, POINTS, MODES, drawCycle, drawHeatPump, HP_QUESTIONS };
})();
