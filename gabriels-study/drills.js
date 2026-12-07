/* Generated practice for Level 1 calculations (outline C1 and E1).
   Each generator returns {topic, prompt, answer, unit, work}. Answers are checked within 1 per cent. */
(function () {
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const f = (x, d) => Number(x.toFixed(d === undefined ? 2 : d)).toLocaleString('en-CA', { maximumFractionDigits: d === undefined ? 2 : d });
  const PI = Math.PI;
  const G = {
    'temperature': () => {
      const kind = pick(['CtoF', 'FtoC', 'CtoK', 'FtoR']);
      if (kind === 'CtoF') { const c = r(-40, 60); const a = c * 9 / 5 + 32;
        return { prompt: `Convert ${c} °C to °F.`, answer: a, unit: '°F', work: `°F = °C × 9/5 + 32\n   = ${c} × 1.8 + 32 = ${f(a, 1)} °F` }; }
      if (kind === 'FtoC') { const t = r(-40, 140); const a = (t - 32) * 5 / 9;
        return { prompt: `Convert ${t} °F to °C.`, answer: a, unit: '°C', work: `°C = (°F − 32) × 5/9\n   = (${t} − 32) × 5/9 = ${f(a, 1)} °C` }; }
      if (kind === 'CtoK') { const c = r(-40, 100); const a = c + 273.15;
        return { prompt: `Convert ${c} °C to kelvin.`, answer: a, unit: 'K', work: `K = °C + 273.15 = ${c} + 273.15 = ${f(a, 2)} K` }; }
      const t = r(-40, 140); const a = t + 459.67;
      return { prompt: `Convert ${t} °F to degrees Rankine.`, answer: a, unit: '°R', work: `°R = °F + 459.67 = ${t} + 459.67 = ${f(a, 2)} °R` };
    },
    'gauge and absolute pressure': () => {
      if (Math.random() < 0.5) { const g = r(5, 400); const a = g + 14.7;
        return { prompt: `A gauge reads ${g} psig. What is the absolute pressure? (Use 14.7 psi for the atmosphere.)`, answer: a, unit: 'psia', work: `psia = psig + 14.7 = ${g} + 14.7 = ${f(a, 1)} psia` }; }
      const g = r(50, 2500); const a = g + 101.3;
      return { prompt: `A gauge reads ${g} kPa. What is the absolute pressure? (Use 101.3 kPa for the atmosphere.)`, answer: a, unit: 'kPa abs', work: `kPa abs = kPa gauge + 101.3 = ${g} + 101.3 = ${f(a, 1)} kPa abs` };
    },
    'heat energy units': () => {
      const kind = pick(['tons', 'kW', 'BTUtokW']);
      if (kind === 'tons') { const t = pick([1.5, 2, 2.5, 3, 4, 5, 7.5, 10]); const a = t * 12000;
        return { prompt: `A ${t} ton unit moves how many BTU per hour?`, answer: a, unit: 'BTU/h', work: `1 ton of refrigeration = 12,000 BTU/h\n${t} × 12,000 = ${f(a, 0)} BTU/h` }; }
      if (kind === 'kW') { const k = r(2, 40); const a = k * 3412.14;
        return { prompt: `Convert ${k} kW to BTU per hour.`, answer: a, unit: 'BTU/h', work: `1 kW = 3,412.14 BTU/h\n${k} × 3,412.14 = ${f(a, 0)} BTU/h` }; }
      const b = r(6, 120) * 1000; const a = b / 3412.14;
      return { prompt: `Convert ${f(b, 0)} BTU/h to kW.`, answer: a, unit: 'kW', work: `kW = BTU/h ÷ 3,412.14\n   = ${f(b, 0)} ÷ 3,412.14 = ${f(a, 2)} kW` };
    },
    'tank capacity': () => {
      const d = r(30, 120), h = r(60, 240); const litres = PI * (d / 2) ** 2 * h / 1000;
      const unit = pick(['L', 'US gal', 'Imp gal']);
      const a = unit === 'L' ? litres : unit === 'US gal' ? litres / 3.785411784 : litres / 4.54609;
      const last = unit === 'L' ? '' : unit === 'US gal' ? `\nUS gal = L ÷ 3.785 = ${f(a, 1)} US gal` : `\nImp gal = L ÷ 4.546 = ${f(a, 1)} Imp gal`;
      return { prompt: `A vertical cylindrical tank is ${d} cm across and ${h} cm tall. How many ${unit} does it hold?`, answer: a, unit,
        work: `V = π × r² × h = π × ${d / 2}² × ${h} = ${f(litres * 1000, 0)} cm³\n1,000 cm³ = 1 L, so V = ${f(litres, 1)} L${last}` };
    },
    'Ohm’s law and power': () => {
      const kind = pick(['I', 'R', 'V', 'P']);
      const v = pick([24, 120, 208, 240]);
      if (kind === 'I') { const R = r(4, 60); const a = v / R;
        return { prompt: `${v} V is applied across a ${R} Ω load. What current flows?`, answer: a, unit: 'A', work: `I = E ÷ R = ${v} ÷ ${R} = ${f(a, 2)} A` }; }
      if (kind === 'R') { const i = r(2, 30); const a = v / i;
        return { prompt: `A heater draws ${i} A at ${v} V. What is its resistance?`, answer: a, unit: 'Ω', work: `R = E ÷ I = ${v} ÷ ${i} = ${f(a, 2)} Ω` }; }
      if (kind === 'V') { const i = r(1, 20), R = r(2, 40); const a = i * R;
        return { prompt: `${i} A flows through a ${R} Ω resistor. What is the voltage drop across it?`, answer: a, unit: 'V', work: `E = I × R = ${i} × ${R} = ${f(a, 1)} V` }; }
      const i = r(2, 30); const a = v * i;
      return { prompt: `A resistive load draws ${i} A at ${v} V. How many watts does it use?`, answer: a, unit: 'W', work: `P = E × I = ${v} × ${i} = ${f(a, 0)} W` };
    },
    'series and parallel resistance': () => {
      const rs = Array.from({ length: r(2, 3) }, () => pick([4, 6, 8, 10, 12, 15, 20, 24, 30, 40, 60]));
      if (Math.random() < 0.5) { const a = rs.reduce((s, x) => s + x, 0);
        return { prompt: `Resistors of ${rs.join(' Ω, ')} Ω are wired in series. What is the total resistance?`, answer: a, unit: 'Ω', work: `Series: R_T = ${rs.join(' + ')} = ${f(a, 2)} Ω` }; }
      const a = 1 / rs.reduce((s, x) => s + 1 / x, 0);
      return { prompt: `Resistors of ${rs.join(' Ω, ')} Ω are wired in parallel. What is the total resistance?`, answer: a, unit: 'Ω',
        work: `Parallel: 1/R_T = ${rs.map(x => '1/' + x).join(' + ')} = ${f(1 / a, 4)}\nR_T = 1 ÷ ${f(1 / a, 4)} = ${f(a, 2)} Ω\n(The total is always less than the smallest branch.)` };
    },
    'gas laws': () => {
      const kind = pick(['boyle', 'charles', 'gay']);
      if (kind === 'boyle') { const p1g = r(20, 150), v1 = r(2, 12), p2g = p1g + r(20, 150);
        const p1 = p1g + 14.7, p2 = p2g + 14.7, a = p1 * v1 / p2;
        return { prompt: `A gas fills ${v1} ft³ at ${p1g} psig. At the same temperature it is compressed to ${p2g} psig. What is the new volume?`, answer: a, unit: 'ft³',
          work: `Boyle: P1 × V1 = P2 × V2, pressures absolute.\nP1 = ${p1g} + 14.7 = ${f(p1, 1)} psia, P2 = ${p2g} + 14.7 = ${f(p2, 1)} psia\nV2 = ${f(p1, 1)} × ${v1} ÷ ${f(p2, 1)} = ${f(a, 2)} ft³` }; }
      if (kind === 'charles') { const v1 = r(2, 20), t1 = r(40, 90), t2 = t1 + r(20, 120);
        const T1 = t1 + 459.67, T2 = t2 + 459.67, a = v1 * T2 / T1;
        return { prompt: `${v1} ft³ of gas at ${t1} °F is heated to ${t2} °F at constant pressure. What is the new volume?`, answer: a, unit: 'ft³',
          work: `Charles: V1 ÷ T1 = V2 ÷ T2, temperatures absolute (°R).\nT1 = ${t1} + 459.67 = ${f(T1, 2)} °R, T2 = ${f(T2, 2)} °R\nV2 = ${v1} × ${f(T2, 2)} ÷ ${f(T1, 2)} = ${f(a, 2)} ft³` }; }
      const p1g = r(50, 250), t1 = r(10, 30), t2 = t1 + r(10, 60);
      const p1 = p1g + 101.3, T1 = t1 + 273.15, T2 = t2 + 273.15, p2 = p1 * T2 / T1, a = p2 - 101.3;
      return { prompt: `A sealed cylinder reads ${p1g} kPa at ${t1} °C. It warms to ${t2} °C. What will the gauge read?`, answer: a, unit: 'kPa',
        work: `Gay-Lussac: P1 ÷ T1 = P2 ÷ T2, absolute units.\nP1 = ${p1g} + 101.3 = ${f(p1, 1)} kPa abs, T1 = ${f(T1, 2)} K, T2 = ${f(T2, 2)} K\nP2 = ${f(p1, 1)} × ${f(T2, 2)} ÷ ${f(T1, 2)} = ${f(p2, 1)} kPa abs\nGauge = ${f(p2, 1)} − 101.3 = ${f(a, 1)} kPa` };
    },
    'sensible and latent heat': () => {
      const kind = pick(['sensible', 'melt', 'boil', 'metric']);
      if (kind === 'sensible') { const m = r(10, 500), t1 = r(40, 70), t2 = t1 + r(10, 100); const a = m * (t2 - t1);
        return { prompt: `How many BTU raise ${m} lb of water from ${t1} °F to ${t2} °F?`, answer: a, unit: 'BTU', work: `Sensible heat: Q = m × c × ΔT, c for water = 1 BTU/lb·°F\nQ = ${m} × 1 × (${t2} − ${t1}) = ${f(a, 0)} BTU` }; }
      if (kind === 'melt') { const m = r(5, 200); const a = m * 144;
        return { prompt: `How many BTU melt ${m} lb of ice at 32 °F into water at 32 °F?`, answer: a, unit: 'BTU', work: `Latent heat of fusion of water = 144 BTU/lb\nQ = ${m} × 144 = ${f(a, 0)} BTU` }; }
      if (kind === 'boil') { const m = r(2, 100); const a = m * 970;
        return { prompt: `How many BTU turn ${m} lb of water at 212 °F into steam at 212 °F?`, answer: a, unit: 'BTU', work: `Latent heat of vaporization of water ≈ 970 BTU/lb at 212 °F\nQ = ${m} × 970 = ${f(a, 0)} BTU` }; }
      const m = r(5, 300), dt = r(5, 60); const a = m * 4.186 * dt;
      return { prompt: `How many kJ raise ${m} kg of water by ${dt} °C?`, answer: a, unit: 'kJ', work: `Q = m × c × ΔT, c for water = 4.186 kJ/kg·°C\nQ = ${m} × 4.186 × ${dt} = ${f(a, 1)} kJ` };
    },
    'pressure and force': () => {
      const d = pick([1, 1.5, 2, 3, 4, 6]), p = r(20, 300); const A = PI * d * d / 4, a = p * A;
      return { prompt: `${p} psi acts on a piston ${d} in across. What total force does it make?`, answer: a, unit: 'lb',
        work: `Pascal: F = P × A\nA = π × d² ÷ 4 = π × ${d}² ÷ 4 = ${f(A, 3)} in²\nF = ${p} × ${f(A, 3)} = ${f(a, 1)} lb` };
    },
    'piping offsets': () => {
      const ang = pick([45, 60, 22.5, 30]); const k = { 45: 1.414, 60: 1.155, 22.5: 2.613, 30: 2.000 }[ang];
      const off = r(6, 48); const a = off * k;
      return { prompt: `A ${off} in offset is made with ${ang}° fittings. What is the travel (centre to centre)?`, answer: a, unit: 'in',
        work: `Travel = offset × constant. For ${ang}° the constant is ${k.toFixed(3)} (= 1 ÷ sin ${ang}°).\nTravel = ${off} × ${k.toFixed(3)} = ${f(a, 2)} in` };
    },
    'Pythagoras': () => {
      const a1 = r(6, 60), b1 = r(6, 60); const c = Math.hypot(a1, b1);
      return { prompt: `A rolling offset has ${a1} in of rise and ${b1} in of spread. What is the true offset (the diagonal of rise and spread)?`, answer: c, unit: 'in',
        work: `c = √(a² + b²) = √(${a1}² + ${b1}²) = √${a1 * a1 + b1 * b1} = ${f(c, 2)} in. This is the true offset. Travel = true offset × the fitting constant.` };
    },
  };
  window.Drills = { topics: Object.keys(G), make: t => Object.assign({ topic: t }, G[t]()) };
})();
