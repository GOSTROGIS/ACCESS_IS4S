/* Which textbook 3D scene goes with a question. Each competency lists its scenes with the words that point to
   them. The scene whose words appear most in the question and its answer wins, and the first scene listed is the
   fallback for that competency. A competency with no scene gets no 3D button.
   Study3D.button(card, q) adds a "See it in 3D" button that loads the shared engine only when it is pressed. */
(function () {
  'use strict';
  const M = {
    A1: [['a1-hazard-map', ['hazard', 'long-term', 'short-term', 'confined', 'risk']], ['a1-whmis-pictograms', ['pictogram', 'symbol', 'diamond', 'border']],
      ['a1-whmis-supplier-label', ['supplier label', 'supplier', 'signal word', 'hazard statement', 'precautionary']], ['a1-whmis-workplace-label', ['workplace label', 'decant']],
      ['a1-elevation-hazards', ['ladder', 'fall', 'roof', 'elevat', 'harness', 'restraint', 'arrest', 'skylight']]],
    A2: [['a2-ppe-head-to-toe', ['ppe', 'hard hat', 'boot', 'glove', 'glasses', 'hearing', 'vest']], ['a2-respirator-types', ['respirator', 'scba', 'fit test', 'oxygen', 'cartridge', 'papr']]],
    A3: [['a3-lockout-steps', ['lock', 'energy', 'verify', 'isolat', 'capacitor', 'disconnect']], ['a3-group-hasp', ['hasp', 'group', 'several', 'more than one']]],
    A4: [['a4-fire-triangle', ['triangle', 'fuel', 'heat', 'oxygen', 'tetrahedron']], ['a4-fire-classes', ['class']], ['a4-pass', ['pass', 'extinguisher', 'pull', 'aim', 'sweep', 'squeeze']]],
    B1: [['b1-tubing-tools', ['tube', 'tubing', 'flare', 'swage', 'cutter', 'bender', 'reamer']], ['b1-level-plumb', ['level', 'plumb']]],
    B2: [['b2-gfci', ['gfci', 'ground fault', 'cord', 'power tool', 'extension']], ['b2-press-fitting', ['press']]],
    B3: [['b3-oxyfuel-setup', ['regulator', 'cylinder', 'hose', 'torch', 'acetylene', 'oxygen', 'flashback']], ['b3-flame-types', ['flame', 'neutral', 'carburizing', 'oxidizing']],
      ['b3-capillary-joint', ['capillary', 'joint', 'alloy', 'flux', 'solder', 'braze', 'nitrogen']]],
    B4: [['b4-gauge-manifold', ['manifold', 'gauge', 'hose', 'charging']], ['b4-evacuation', ['vacuum', 'evacuat', 'micron', 'pump']], ['b4-push-pull', ['push', 'pull', 'recover']]],
    B5: [['b5-bourdon-tube', ['bourdon', 'gauge', 'pressure']], ['b5-meter-connections', ['meter', 'amp', 'volt', 'ohm', 'clamp', 'continuity']], ['b5-micrometer-reading', ['micrometer', 'caliper', 'thimble']]],
    B6: [['b6-aerial-lifts', ['lift', 'boom', 'scissor', 'aerial']], ['b6-ladder-angle', ['ladder', '4 to 1', 'angle']], ['b6-scaffold-parts', ['scaffold', 'plank', 'guardrail', 'toe board']]],
    B7: [['b7-sling-angle', ['sling', 'rigging', 'lift', 'angle', 'hoist']]],
    B8: [['b8-bas-network', ['bas', 'building automation', 'network', 'controller', 'sensor']]],
    C1: [['c1-heating-curve', ['latent', 'sensible', 'boil', 'melt', 'saturat', 'superheat', 'subcool', 'state']], ['c1-heat-transfer', ['conduction', 'convection', 'radiation', 'heat transfer']],
      ['c1-pressure-scales', ['psig', 'psia', 'kpa', 'absolute', 'atmospher', 'vacuum', 'pressure']], ['c1-offsets', ['offset', 'travel']], ['c1-pipe-measurements', ['pipe size', 'outside diameter', 'nominal']]],
    C2: [['c2-ortho-to-iso', ['isometric', 'orthographic', 'view', 'projection']], ['c2-line-types', ['line', 'dashed', 'hidden', 'centre line', 'center line']]],
    C3: [['c3-safety-groups', ['safety group', 'a1', 'a2l', 'a3', 'b1', 'b2', 'toxic', 'flammab']], ['c3-refrigerant-numbering', ['number', 'blend', 'zeotrop', 'azeotrop', 'series', 'glide']]],
    C7: [['c7-thread-tape', ['thread', 'tape', 'sealant', 'npt', 'clockwise']]],
    C8: [['c8-compressor-types', ['compressor', 'scroll', 'recip', 'rotary', 'screw', 'hermetic']], ['c8-condenser-types', ['condenser', 'air-cooled', 'water-cooled', 'evaporative']],
      ['c8-evaporator-types', ['evaporator', 'coil', 'defrost']], ['c8-txv-forces', ['txv', 'thermostatic', 'bulb', 'equaliz', 'spring']],
      ['c8-metering-family', ['metering', 'capillary', 'piston', 'orifice', 'expansion device', 'eev', 'electronic']]],
    C9: [['c9-hangers', ['hanger', 'support', 'strap', 'clamp', 'spacing']]],
    C10: [['c10-valve-types', ['valve', 'ball', 'gate', 'globe', 'check', 'service valve', 'schrader']]],
    E1: [['e1-series-parallel', ['series', 'parallel', 'resist', 'ohm', 'current']], ['e1-atom', ['atom', 'electron', 'proton', 'conductor', 'insulator']],
      ['e1-single-phase-3wire', ['240', '120', 'neutral', 'single-phase', 'single phase']], ['e1-wye-delta', ['wye', 'delta', 'three-phase', '3-phase', 'three phase']],
      ['e1-control-transformer', ['transformer', '24 v', '24v', 'primary', 'secondary']], ['e1-relay-wiring', ['relay', 'contactor', 'coil', 'contacts']]],
    E2: [['e2-ladder-cooling', ['ladder', 'diagram', 'schematic', 'rung']], ['e2-voltage-test', ['test', 'tester', 'meter', 'live', 'dead']]],
    E3: [['e3-single-phase-motors', ['psc', 'capacitor', 'split', 'shaded', 'motor']], ['e3-potential-relay', ['potential relay', 'potential', 'start relay', 'start capacitor']],
      ['e3-winding-resistance', ['winding', 'common', 'start winding', 'run winding', 'ohm']], ['e3-start-stop', ['start-stop', 'start/stop', 'stop button', 'holding', 'seal-in', 'three-wire']]],
    E4: [['e4-thermostat-wiring', ['thermostat', 'terminal', 'r ', 'y ', 'g ', 'w ', 'c wire', '24']], ['e4-pressure-differential', ['differential', 'cut-in', 'cut-out', 'pressure control', 'pressure switch', 'oil']]],
    F1: [['f1-heat-pump', ['heat pump', 'reversing', 'defrost', 'heating mode']]],
    F2: [['f2-basic-cycle', ['cycle', 'compressor', 'condenser', 'evaporator', 'metering']], ['f2-ph-chart', ['p-h', 'pressure-enthalpy', 'enthalpy', 'chart', 'diagram']]],
    G2: [['g2-medium-temp-system', ['pump down', 'pumpdown', 'solenoid', 'receiver', 'medium']], ['g2-suction-riser', ['riser', 'trap', 'oil return']],
      ['g2-head-pressure', ['head pressure', 'flood', 'ambient', 'fan cycling']]],
    H1: [['h1-joint-methods', ['joint', 'press', 'flare', 'braze', 'thread', 'groove', 'flange']], ['h1-firestop-penetration', ['firestop', 'fire stop', 'penetration', 'fire separation']]],
    H2: [['h2-heatpump-tstat', ['thermostat', 'heat pump', 'o ', 'b ', 'aux', 'emergency']]],
    L1: [['l1-delta-t', ['delta', 'temperature split', 'temperature difference', 'airflow', 'filter']]],
  };
  function pick(q) {
    if (window.RACLEVEL && window.RACLEVEL !== 1) return null;   // the scenes follow the Level 1 outline
    const list = M[q.c]; if (!list) return null;
    const text = (' ' + q.q + ' ' + (q.o ? q.o[0] : '') + ' ' + (q.why || '') + ' ').toLowerCase();
    let best = list[0], score = 0;
    for (const s of list) { const n = s[1].reduce((a, w) => a + (text.includes(w) ? 1 : 0), 0); if (n > score) { best = s; score = n; } }
    return best[0];
  }
  // the engine module is loaded once, the first time any button is pressed. The page carries the import map for three.
  let engine = null;
  const base = (document.currentScript && document.currentScript.src) ? new URL('.', document.currentScript.src).href : '';
  const load = () => {
    if (!engine) {
      engine = import(base + 'textbook/3d/tb3d.js');
    }
    return engine;
  };
  const webgl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
  // the generated calculation drills go by topic
  const TOPIC = {
    'temperature': 'c1-heating-curve', 'sensible and latent heat': 'c1-heating-curve',
    'gauge and absolute pressure': 'c1-pressure-scales', 'gas laws': 'c1-pressure-scales',
    'pressure and force': 'b5-bourdon-tube', 'piping offsets': 'c1-offsets', 'Pythagoras': 'c1-offsets',
    'series and parallel resistance': 'e1-series-parallel', 'Ohm’s law and power': 'e1-series-parallel',
    'heat energy units': 'c1-heat-transfer',
  };
  function button(card, q) {
    const scene = typeof q === 'string' ? q : pick(q);
    if (!scene || !webgl) return null;
    const host = document.createElement('div'); host.className = 'tb3d-host live3d study-3d'; host.hidden = true;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ghost study-3d-btn'; b.textContent = 'See it in 3D';
    let live = null;
    b.addEventListener('click', async () => {
      if (live) { live.destroy(); live = null; host.hidden = true; b.textContent = 'See it in 3D'; return; }
      host.hidden = false; b.textContent = 'Hide the 3D model';
      try { const mod = await load(); live = await mod.mount(host, scene, {}); }
      catch (err) { console.error(err); host.hidden = true; b.textContent = 'See it in 3D'; b.disabled = true; }
    });
    b._destroy = () => { if (live) { live.destroy(); live = null; } };
    card.append(b, host);
    return b;
  }
  // a flashcard term has only its line, so it gets a scene only when its words point to one of that line's scenes
  function forTerm(t) {
    if (window.RACLEVEL && window.RACLEVEL !== 1) return null;
    const text = (' ' + t.term + ' ' + t.def + ' ').toLowerCase();
    let best = null, score = 0;
    for (const c of Object.keys(M)) if (c[0] === t.line) for (const sc of M[c]) {
      const name = ' ' + t.term.toLowerCase() + ' ';
      const has = (str, w) => new RegExp('(^|[^a-z0-9])' + w.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(str);
      const n = sc[1].reduce((a, w) => w.trim().length < 3 ? a : a + (has(text, w) ? 1 : 0) + (has(name, w) ? 2 : 0), 0);
      if (n > score) { best = sc[0]; score = n; }
    }
    return score >= 2 ? best : null;
  }
  // give back the WebGL contexts of any open models before a page clears a box
  const clear = root => root.querySelectorAll('.study-3d-btn').forEach(x => x._destroy && x._destroy());
  window.Study3D = { pick, button, clear, map: M, topic: t => TOPIC[t] || null, forTerm };
})();
