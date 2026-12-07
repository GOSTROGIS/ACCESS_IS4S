/* Numeracy Hub, HVAC trades math tab. Formulas and constants follow the SkilledTradesBC
   refrigeration mechanic formula sheet. Every task makes fresh numbers and shows the working. */
(function () {
  'use strict';
  var STORE = 'hub.hvac.v1';
  var S = {};
  try { S = JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { S = {}; }
  function save() { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) { /* storage blocked */ } }

  function ri(a, b, step) { step = step || 1; var n = Math.floor((b - a) / step) + 1; return a + step * Math.floor(Math.random() * n); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function r(x, dp) { var f = Math.pow(10, dp); return Math.round(x * f) / f; }
  function f(x, dp) { return Number(r(x, dp == null ? 2 : dp)).toLocaleString('en-CA', { maximumFractionDigits: dp == null ? 2 : dp }); }

  /* Links leave the Hub frame (a srcdoc page) so they are made absolute against the Hub's own address. */
  function hubBase() {
    try { if (window.parent && window.parent !== window) return window.parent.location.href.split('#')[0]; } catch (e) { /* cross-origin */ }
    return location.href;
  }
  function link(rel) { try { return new URL(rel, hubBase()).href; } catch (e) { return rel; } }
  var GS = '../../../gabriels-study/competency.html?c=';

  var T = [
    { id: 'sens', grp: 'Air side', name: 'Sensible heat in an air stream', formula: 'Q = 1.08 × CFM × ΔT', comp: 'C1',
      gen: function () { var cfm = ri(400, 2400, 50), t1 = ri(68, 78), t2 = ri(52, 60), dt = t1 - t2, q = 1.08 * cfm * dt;
        return { q: 'An air handler moves ' + f(cfm, 0) + ' CFM. Return air is ' + t1 + ' °F and supply air is ' + t2 + ' °F. How much sensible heat is the coil removing?', ans: q, unit: 'Btuh',
          work: ['ΔT = ' + t1 + ' − ' + t2 + ' = ' + dt + ' °F', 'Q = 1.08 × ' + f(cfm, 0) + ' × ' + dt, 'Q = ' + f(q, 0) + ' Btuh'] }; } },
    { id: 'total', grp: 'Air side', name: 'Total heat from enthalpy', formula: 'Q = 4.5 × CFM × Δh', comp: 'C1',
      gen: function () { var cfm = ri(800, 2000, 100), h1 = r(ri(280, 320) / 10, 1), h2 = r(ri(200, 240) / 10, 1), dh = r(h1 - h2, 1), q = 4.5 * cfm * dh;
        return { q: 'A coil handles ' + f(cfm, 0) + ' CFM of standard air. Entering air enthalpy is ' + h1 + ' Btu/lb and leaving air is ' + h2 + ' Btu/lb. Find the total heat removed.', ans: q, unit: 'Btuh',
          work: ['Δh = ' + h1 + ' − ' + h2 + ' = ' + dh + ' Btu/lb', 'Q = 4.5 × ' + f(cfm, 0) + ' × ' + dh, 'Q = ' + f(q, 0) + ' Btuh'] }; } },
    { id: 'tons', grp: 'Air side', name: 'Btuh to tons', formula: 'tons = Btuh ÷ 12,000', comp: 'C1',
      gen: function () { var b = ri(18, 120) * 1000, t = b / 12000;
        return { q: 'A rooftop unit is rated ' + f(b, 0) + ' Btuh. What is that in tons of refrigeration?', ans: t, unit: 'tons', dp: 2,
          work: ['1 ton = 12,000 Btuh', 'tons = ' + f(b, 0) + ' ÷ 12,000 = ' + f(t, 2)] }; } },
    { id: 'cfm', grp: 'Air side', name: 'Airflow in a duct', formula: 'CFM = V × A', comp: 'C1',
      gen: function () { var w = ri(10, 24, 2), h = ri(6, 14, 2), v = ri(500, 900, 50), a = w * h / 144, q = v * a;
        return { q: 'A ' + w + ' in × ' + h + ' in duct carries air at ' + v + ' ft/min. Find the airflow.', ans: q, unit: 'CFM', dp: 0,
          work: ['A = ' + w + ' × ' + h + ' ÷ 144 = ' + f(a, 3) + ' ft²', 'CFM = ' + v + ' × ' + f(a, 3), 'CFM = ' + f(q, 0)] }; } },
    { id: 'vel', grp: 'Air side', name: 'Velocity from velocity pressure', formula: 'V = 4005 × √VP', comp: 'B5',
      gen: function () { var vp = pick([0.02, 0.03, 0.04, 0.05, 0.06, 0.08, 0.1]), v = 4005 * Math.sqrt(vp);
        return { q: 'A pitot tube reads a velocity pressure of ' + vp + ' in w.c. in standard air. Find the air velocity.', ans: v, unit: 'ft/min', dp: 0,
          work: ['√' + vp + ' = ' + f(Math.sqrt(vp), 4), 'V = 4005 × ' + f(Math.sqrt(vp), 4) + ' = ' + f(v, 0) + ' ft/min'] }; } },
    { id: 'oa', grp: 'Air side', name: 'Outdoor air percentage', formula: 'OA % = OA CFM ÷ total CFM × 100', comp: 'C1',
      gen: function () { var tot = ri(1000, 4000, 100), oaC = Math.round(tot * ri(10, 35) / 100 / 10) * 10, p = oaC / tot * 100;
        return { q: 'A unit supplies ' + f(tot, 0) + ' CFM and the outdoor air damper lets in ' + f(oaC, 0) + ' CFM. What percentage is outdoor air?', ans: p, unit: '%', dp: 1,
          work: ['OA % = ' + f(oaC, 0) + ' ÷ ' + f(tot, 0) + ' × 100', 'OA % = ' + f(p, 1) + ' %'] }; } },
    { id: 'water', grp: 'Water side', name: 'Heat in a water loop', formula: 'Q = 500 × USGPM × ΔT', comp: 'C1',
      gen: function () { var g = ri(4, 40), t1 = ri(42, 48), dt = ri(8, 14), q = 500 * g * dt;
        return { q: 'Chilled water flows at ' + g + ' USGPM. It enters the coil at ' + t1 + ' °F and leaves at ' + (t1 + dt) + ' °F. How much heat does the water pick up?', ans: q, unit: 'Btuh', dp: 0,
          work: ['ΔT = ' + (t1 + dt) + ' − ' + t1 + ' = ' + dt + ' °F', 'Q = 500 × ' + g + ' × ' + dt + ' = ' + f(q, 0) + ' Btuh'] }; } },
    { id: 'head', grp: 'Water side', name: 'Pressure from a column of water', formula: 'psi = 0.433 × feet of head', comp: 'C1',
      gen: function () { var ft = ri(12, 90), p = 0.433 * ft;
        return { q: 'The top of a hydronic system is ' + ft + ' ft above the boiler gauge. What static pressure does that column of water put on the gauge?', ans: p, unit: 'psi', dp: 1,
          work: ['psi = 0.433 × ' + ft, 'psi = ' + f(p, 1)] }; } },
    { id: 'usg', grp: 'Water side', name: 'Litres to US gallons', formula: 'US gal = L ÷ 3.785', comp: 'C1',
      gen: function () { var L = ri(20, 400, 5), g = L / 3.785;
        return { q: 'A glycol system holds ' + L + ' L. How many US gallons is that?', ans: g, unit: 'US gal', dp: 1,
          work: ['1 US gallon = 3.785 L', 'US gal = ' + L + ' ÷ 3.785 = ' + f(g, 1)] }; } },
    { id: 'cond', grp: 'Building', name: 'Heat through a wall', formula: 'Q = U × A × ΔT,  U = 1 ÷ R', comp: 'C1',
      gen: function () { var R = pick([12, 14, 20, 22, 24, 28]), w = ri(20, 60), h = ri(8, 10), ti = 70, to = ri(-10, 20, 5), A = w * h, U = 1 / R, q = U * A * (ti - to);
        return { q: 'A wall is ' + w + ' ft long and ' + h + ' ft high with a total R-value of R-' + R + '. Inside is ' + ti + ' °F and outside is ' + to + ' °F. Find the heat loss.', ans: q, unit: 'Btuh', dp: 0,
          work: ['U = 1 ÷ ' + R + ' = ' + f(U, 4), 'A = ' + w + ' × ' + h + ' = ' + A + ' ft²', 'ΔT = ' + ti + ' − (' + to + ') = ' + (ti - to) + ' °F', 'Q = ' + f(U, 4) + ' × ' + A + ' × ' + (ti - to) + ' = ' + f(q, 0) + ' Btuh'] }; } },
    { id: 'psia', grp: 'Refrigerant', name: 'Gauge to absolute pressure', formula: 'psia = psig + 14.7', comp: 'C1',
      gen: function () { var g = ri(30, 420), a = g + 14.7;
        return { q: 'The suction gauge reads ' + g + ' psig. What is the absolute pressure?', ans: a, unit: 'psia', dp: 1,
          work: ['psia = ' + g + ' + 14.7 = ' + f(a, 1)] }; } },
    { id: 'sh', grp: 'Refrigerant', name: 'Superheat', formula: 'Superheat = suction line temp − saturated suction temp', comp: 'F2',
      gen: function () { var sat = ri(30, 50), sh = ri(6, 20), line = sat + sh;
        return { q: 'Saturated suction temperature from the gauge is ' + sat + ' °F. The suction line at the evaporator outlet measures ' + line + ' °F. Find the superheat.', ans: sh, unit: '°F', dp: 0,
          work: ['Superheat = ' + line + ' − ' + sat + ' = ' + sh + ' °F'] }; } },
    { id: 'sc', grp: 'Refrigerant', name: 'Subcooling', formula: 'Subcooling = saturated condensing temp − liquid line temp', comp: 'F2',
      gen: function () { var sat = ri(95, 125), sc = ri(5, 16), line = sat - sc;
        return { q: 'Saturated condensing temperature from the gauge is ' + sat + ' °F. The liquid line at the condenser outlet measures ' + line + ' °F. Find the subcooling.', ans: sc, unit: '°F', dp: 0,
          work: ['Subcooling = ' + sat + ' − ' + line + ' = ' + sc + ' °F'] }; } },
    { id: 'ctof', grp: 'Refrigerant', name: 'Celsius to Fahrenheit', formula: '°F = °C × 1.8 + 32', comp: 'C1',
      gen: function () { var c = ri(-40, 60), F = c * 1.8 + 32;
        return { q: 'A walk-in cooler display reads ' + c + ' °C. What is that in °F?', ans: F, unit: '°F', dp: 1,
          work: ['°F = ' + c + ' × 1.8 + 32', '°F = ' + f(c * 1.8, 1) + ' + 32 = ' + f(F, 1)] }; } },
    { id: 'kpa', grp: 'Refrigerant', name: 'kPa to psi', formula: 'psi = kPa × 0.145', comp: 'C1',
      gen: function () { var k = ri(200, 3000, 25), p = k * 0.145;
        return { q: 'A metric gauge reads ' + f(k, 0) + ' kPa. What is that in psi?', ans: p, unit: 'psi', dp: 1,
          work: ['psi = ' + f(k, 0) + ' × 0.145 = ' + f(p, 1)] }; } },
    { id: 'force', grp: 'Mechanical', name: 'Force on a piston or diaphragm', formula: 'F = P × A', comp: 'C1',
      gen: function () { var d = pick([1, 1.5, 2, 2.5, 3]), p = ri(20, 300, 10), A = Math.PI * d * d / 4, F = p * A;
        return { q: 'A ' + d + ' in diameter bellows sees ' + p + ' psi. What force does it make?', ans: F, unit: 'lb', dp: 1,
          work: ['A = π × ' + d + '² ÷ 4 = ' + f(A, 3) + ' in²', 'F = ' + p + ' × ' + f(A, 3) + ' = ' + f(F, 1) + ' lb'] }; } },
    { id: 'pulley', grp: 'Mechanical', name: 'Fan pulley speed', formula: 'd₁ × rpm₁ = d₂ × rpm₂', comp: 'E3',
      gen: function () { var d1 = pick([3, 3.5, 4, 4.5, 5]), rpm1 = pick([1140, 1725, 1750]), d2 = pick([6, 7, 8, 9, 10, 12]), rpm2 = d1 * rpm1 / d2;
        return { q: 'A ' + rpm1 + ' rpm motor has a ' + d1 + ' in pulley. The fan pulley is ' + d2 + ' in. How fast does the fan turn?', ans: rpm2, unit: 'rpm', dp: 0,
          work: ['rpm₂ = d₁ × rpm₁ ÷ d₂', 'rpm₂ = ' + d1 + ' × ' + rpm1 + ' ÷ ' + d2 + ' = ' + f(rpm2, 0) + ' rpm'] }; } },
    { id: 'expand', grp: 'Mechanical', name: 'Pipe expansion', formula: 'ΔL = L × ΔT × α', comp: 'H1',
      gen: function () { var Lft = ri(40, 200, 10), t1 = ri(50, 70), t2 = ri(140, 200, 10), a = 0.0000094, dL = Lft * 12 * (t2 - t1) * a;
        return { q: 'A ' + Lft + ' ft copper hot gas line warms from ' + t1 + ' °F to ' + t2 + ' °F. Use α = 0.0000094 in/in·°F for copper. How much does it grow, in inches?', ans: dL, unit: 'in', dp: 2,
          work: ['L = ' + Lft + ' × 12 = ' + (Lft * 12) + ' in', 'ΔT = ' + t2 + ' − ' + t1 + ' = ' + (t2 - t1) + ' °F', 'ΔL = ' + (Lft * 12) + ' × ' + (t2 - t1) + ' × 0.0000094 = ' + f(dL, 2) + ' in'] }; } },
    { id: 'grade', grp: 'Mechanical', name: 'Condensate drain slope', formula: 'drop = run × grade', comp: 'H1',
      gen: function () { var run = ri(6, 40), g = pick([[1 / 8, '1/8'], [1 / 4, '1/4']]), drop = run * g[0];
        return { q: 'A condensate drain runs ' + run + ' ft at a slope of ' + g[1] + ' in per foot. How much must it drop over the run?', ans: drop, unit: 'in', dp: 2,
          work: ['drop = ' + run + ' × ' + g[1] + ' = ' + f(drop, 2) + ' in'] }; } },
    { id: 'ohm', grp: 'Electrical', name: 'Ohm’s law', formula: 'V = I × R', comp: 'E1',
      gen: function () { var R = pick([4, 6, 8, 10, 12, 16, 20, 24]), V = pick([24, 120, 208, 240]), I = V / R;
        return { q: 'A ' + V + ' V circuit feeds a heating element measured at ' + R + ' Ω. What current does it draw?', ans: I, unit: 'A', dp: 2,
          work: ['I = V ÷ R', 'I = ' + V + ' ÷ ' + R + ' = ' + f(I, 2) + ' A'] }; } },
    { id: 'watt', grp: 'Electrical', name: 'Power of a resistive heater', formula: 'P = V × I', comp: 'E1',
      gen: function () { var V = pick([120, 208, 240]), I = ri(5, 40), P = V * I;
        return { q: 'An electric strip heater on ' + V + ' V draws ' + I + ' A. Find its power in watts.', ans: P, unit: 'W', dp: 0,
          work: ['P = ' + V + ' × ' + I + ' = ' + f(P, 0) + ' W'] }; } },
    { id: 'kwbtu', grp: 'Electrical', name: 'Electric heat to Btuh', formula: 'Btuh = W × 3.412', comp: 'E1',
      gen: function () { var kw = pick([5, 7.5, 10, 15, 20]), b = kw * 1000 * 3.412;
        return { q: 'A ' + kw + ' kW electric furnace runs at full output. How many Btuh is that?', ans: b, unit: 'Btuh', dp: 0, tol: 0.002,
          work: ['W = ' + kw + ' × 1,000 = ' + f(kw * 1000, 0) + ' W', 'Btuh = ' + f(kw * 1000, 0) + ' × 3.412 = ' + f(b, 0)], note: 'The formula sheet prints 3.414. Both answers are accepted.' }; } },
    { id: 'w3', grp: 'Electrical', name: 'Three-phase heater power', formula: 'W = V × A × 1.73', comp: 'E1',
      gen: function () { var V = pick([208, 480, 600]), A = ri(10, 60), W = V * A * 1.73;
        return { q: 'A balanced three-phase resistive heater on ' + V + ' V draws ' + A + ' A per line. Find the power.', ans: W, unit: 'W', dp: 0,
          work: ['W = ' + V + ' × ' + A + ' × 1.73 = ' + f(W, 0) + ' W'] }; } }
  ];

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function num(s) { s = String(s).replace(/,/g, '').replace(/\s/g, '').replace(/[−–]/g, '-'); return s === '' ? NaN : Number(s); }

  var root = document.getElementById('hv-tasks');
  var groups = {};
  T.forEach(function (t) {
    if (!groups[t.grp]) {
      var sec = el('section', 'part'); sec.id = 'g-' + t.grp.toLowerCase().replace(/\W+/g, '-');
      sec.appendChild(el('h2', null, t.grp));
      var grid = el('div', 'hv-grid'); sec.appendChild(grid); root.appendChild(sec); groups[t.grp] = grid;
    }
    var card = el('article', 'card hv-card');
    card.appendChild(el('h3', null, t.name));
    card.appendChild(el('p', 'hv-formula', t.formula));
    var q = el('p', 'hv-q'); card.appendChild(q);
    var row = el('div', 'hv-row');
    var inp = el('input'); inp.type = 'text'; inp.inputMode = 'decimal'; inp.setAttribute('aria-label', 'Your answer for ' + t.name);
    var unit = el('span', 'hv-unit');
    var chk = el('button', 'btn primary', 'Check'); chk.type = 'button';
    var show = el('button', 'btn', 'Show working'); show.type = 'button';
    var nw = el('button', 'btn', 'New numbers'); nw.type = 'button';
    row.append(inp, unit, chk, show, nw); card.appendChild(row);
    var fb = el('p', 'hv-fb'); fb.setAttribute('aria-live', 'polite'); card.appendChild(fb);
    var wk = el('ol', 'hv-work'); wk.hidden = true; card.appendChild(wk);
    var lk = el('p', 'hv-link'); var a = el('a', null, 'Study ' + t.comp + ' in Gabriel’s Study'); a.href = link(GS + t.comp); a.target = '_top'; lk.appendChild(a); card.appendChild(lk);
    var cur;
    function fresh() {
      cur = t.gen(); q.textContent = cur.q; unit.textContent = cur.unit; inp.value = ''; fb.textContent = ''; fb.className = 'hv-fb';
      wk.textContent = ''; wk.hidden = true; show.textContent = 'Show working';
      cur.work.forEach(function (w) { wk.appendChild(el('li', null, w)); });
      if (cur.note) wk.appendChild(el('li', 'hv-note', cur.note));
    }
    chk.addEventListener('click', function () {
      var v = num(inp.value);
      if (isNaN(v)) { fb.textContent = 'Type a number first.'; fb.className = 'hv-fb no'; return; }
      var tol = Math.max(Math.abs(cur.ans) * (cur.tol || 0.005), Math.pow(10, -(cur.dp == null ? 0 : cur.dp)) / 2 + 1e-9);
      var ok = Math.abs(v - cur.ans) <= tol;
      fb.textContent = ok ? 'Right. ' + f(cur.ans, cur.dp == null ? 0 : cur.dp) + ' ' + cur.unit : 'Not yet. Check each step, or press Show working.';
      fb.className = 'hv-fb ' + (ok ? 'ok' : 'no');
      if (ok) { S[t.id] = (S[t.id] || 0) + 1; save(); score(); }
    });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') chk.click(); });
    show.addEventListener('click', function () { wk.hidden = !wk.hidden; show.textContent = wk.hidden ? 'Show working' : 'Hide working'; });
    nw.addEventListener('click', fresh);
    fresh();
    groups[t.grp].appendChild(card);
  });
  function score() {
    var done = T.filter(function (t) { return S[t.id]; }).length;
    document.getElementById('hv-n').textContent = done;
    document.getElementById('hv-total').textContent = T.length;
    document.getElementById('hv-fill').style.width = (done / T.length * 100) + '%';
  }
  document.getElementById('hv-reset').addEventListener('click', function () { S = {}; save(); score(); });
  document.querySelectorAll('[data-rel]').forEach(function (a) { a.href = link(a.getAttribute('data-rel')); a.target = '_top'; });
  score();
})();
