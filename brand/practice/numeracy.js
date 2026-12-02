/* Numeracy practice generators for the IS4S practice engine (brand/practice.js).
   numeracy-pert-duration: three-point (PERT) estimates, (O + 4M + P) ÷ 6 with BEDMAS, for Numeracy lesson 28.
   The rest of the file holds the generators added for lessons 18 to 21, 25, 26, 28, 29 and 35 to 43 (see the block comment below).
   All companies are fictional and all numbers are made up for practice. */
(function (root) {
  'use strict';
  var P = root.IS4SPractice || (typeof require === 'function' ? require('../practice.js') : null);
  var U = P.util, trim = U.trim;

  /* Trade tasks and sensible ranges for the most likely time M. */
  var HOURS = [
    { co: 'Riverbend Decks', task: 'Install decking on a new deck', m: [16, 40] },
    { co: 'Riverbend Decks', task: 'Frame the floor of a backyard deck', m: [12, 30] },
    { co: 'Cedar Flats Builders', task: 'Hang drywall in a basement suite', m: [24, 60] },
    { co: 'Cedar Flats Builders', task: 'Insulate and vapour-barrier a basement', m: [12, 28] },
    { co: 'Cedar Flats Builders', task: 'Install the kitchen cabinets in a new house', m: [8, 20] },
    { co: 'Quorvale Mechanical', task: 'Rough in the plumbing for a washroom', m: [10, 24] },
    { co: 'Quorvale Mechanical', task: 'Replace a sump pump and its piping', m: [6, 14] },
    { co: 'Tidewater Electric', task: 'Pull wire and set boxes for a small renovation', m: [12, 30] },
    { co: 'Coastline Steel Works', task: 'Weld and grind 10 handrail sections', m: [20, 40] },
    { co: 'Coastline Steel Works', task: 'Fabricate a pair of steel stair stringers', m: [10, 24] }
  ];
  var DAYS = [
    { co: 'Cedar Flats Builders', task: 'Frame the walls of a detached garage', m: [3, 8] },
    { co: 'Cedar Flats Builders', task: 'Shingle a garage roof', m: [2, 5] },
    { co: 'Cedar Flats Builders', task: 'Form and pour the basement walls', m: [5, 10] },
    { co: 'Cedar Flats Builders', task: 'Tape, mud and sand the drywall in a house', m: [4, 8] },
    { co: 'Riverbend Decks', task: 'Get roof trusses delivered after the order goes in', m: [8, 15] },
    { co: 'Quorvale Mechanical', task: 'Install the heating system in a new house', m: [4, 9] }
  ];
  var JOBS3 = [
    { co: 'Cedar Flats Builders', job: 'a detached garage', acts: ['Footings and slab', 'Frame the walls and set the trusses', 'Roofing and siding'] },
    { co: 'Quorvale Mechanical', job: 'a washroom renovation', acts: ['Demolition', 'Rough-in plumbing', 'Tile and fixtures'] },
    { co: 'Coastline Steel Works', job: 'a steel handrail', acts: ['Shop fabrication', 'Prime and deliver', 'Install on site'] }
  ];
  var UNIT = { h: { unit: 'h', units: ['h'], unitName: 'crew-hours', word: 'crew-hours' }, days: { unit: 'days', units: ['days'], unitName: 'working days', word: 'working days' } };

  /* O, M and P for one task. P is further from M than O is, as on most jobs. div makes O + 4M + P a multiple of div. */
  function three(R, lo, hi, div) {
    var M = R.int(lo, hi);
    var a = R.int(1, Math.max(1, Math.floor(M * 0.25)));
    var O = M - a;
    if (O < 1) { O = 1; a = M - 1; }
    var b = R.int(a + 1, Math.max(a + 2, Math.round(M * 0.9)));
    var Pp = M + b;
    if (div) Pp += (div - (O + 4 * M + Pp) % div) % div;
    return { O: O, M: M, P: Pp };
  }
  function pertSteps(t, unitWord, dp) {
    var four = 4 * t.M, s = t.O + four + t.P, v = s / 6;
    var st = [
      ['Write the formula.', 'PERT = (O + 4M + P) ÷ 6'],
      ['Multiply inside the brackets first.', '4 × ' + t.M + ' = ' + four],
      ['Add inside the brackets.', t.O + ' + ' + four + ' + ' + t.P + ' = ' + s],
      ['Divide the whole bracket by 6.', s + ' ÷ 6 = ' + (s % 6 === 0 ? trim(v, 0) : trim(v, 3) + '…')]
    ];
    if (dp && s % 6 !== 0) st.push(['Round to one decimal place.', trim(v, 1) + ' ' + unitWord]);
    st.push(['On a calculator, key the brackets.', '( ' + t.O + ' + 4 × ' + t.M + ' + ' + t.P + ' ) ÷ 6 =']);
    return st;
  }
  function pertWrongs(t) {
    var s = t.O + 4 * t.M + t.P;
    return [
      { value: (t.O + t.M + t.P) / 3, hint: 'That is the simple average, (O + M + P) ÷ 3. PERT counts M four times and divides by 6.' },
      { value: s, hint: 'You found the bracket, O + 4M + P. Now divide the whole bracket by 6.' },
      { value: t.O + 4 * t.M + t.P / 6, tol: 0.05, hint: 'Only P was divided by 6. Key the brackets so the whole sum is divided: ( O + 4 × M + P ) ÷ 6.' },
      { value: (t.O + t.M + t.P) / 6, hint: 'Multiply M by 4 inside the brackets before you add.' },
      { value: s / 3, hint: 'Divide by 6, not 3. The weights 1 + 4 + 1 add up to 6.' },
      { value: t.M, hint: 'That is the most likely number on its own. PERT also uses the best case and the worst case.' }
    ];
  }

  function pertNumber(R, level) {
    var hrs = level === 1 ? R.chance(0.5) : R.chance(0.7);
    var c = R.pick(hrs ? HOURS : DAYS), u = hrs ? UNIT.h : UNIT.days;
    var lo = c.m[0], hi = level === 1 ? Math.round((c.m[0] + c.m[1]) / 2) : c.m[1];
    var t = three(R, lo, hi, level === 1 ? 6 : 0);
    var s = t.O + 4 * t.M + t.P;
    if (level !== 1 && s % 6 === 0) { t.P += 1; s += 1; }
    var v = s / 6, dp = level === 1 ? 0 : 1;
    var fb = pertWrongs(t);
    if (dp) fb.push({ value: Math.round(v), hint: 'Round to one decimal place, not to a whole number.' });
    return {
      type: 'number',
      prompt: '<p>' + c.co + ' (fictional) is estimating how long it will take to <b>' + c.task.charAt(0).toLowerCase() + c.task.slice(1) + '</b>. The lead hand gives three numbers in ' + u.word + ':</p>' +
        '<p class="px-given">O = ' + t.O + ', M = ' + t.M + ', P = ' + t.P + '</p>' +
        '<p>Find the PERT average, (O + 4M + P) ÷ 6' + (dp ? ', to one decimal place' : '') + '.</p>',
      label: 'PERT average', answer: v, dp: dp, tol: dp ? 0.05 : 0, unit: u.unit, units: u.units, unitName: u.unitName,
      steps: pertSteps(t, u.unit, dp),
      answerText: trim(v, dp) + ' ' + u.word,
      feedback: fb
    };
  }

  function pertDays(R) {
    var c = R.pick(HOURS), W = R.pick([2, 3, 4]), H = R.pick([8, 10]);
    var t = three(R, c.m[0], c.m[1], 0), s = t.O + 4 * t.M + t.P, v = s / 6, per = W * H, x = v / per, d = Math.ceil(x - 1e-9);
    var simple = (t.O + t.M + t.P) / 3;
    var st = pertSteps(t, 'h', 0);
    st.pop();
    st.push(['Crew-hours in one working day = workers × hours per day.', W + ' × ' + H + ' = ' + per]);
    st.push(['Working days = PERT crew-hours ÷ crew-hours per day.', (s % 6 === 0 ? trim(v, 0) : trim(v, 3) + '…') + ' ÷ ' + per + ' = ' + trim(x, 2) + (Math.abs(x - Math.round(x)) > 1e-9 ? '…' : '')]);
    st.push(['Round up to whole working days.', d + ' working ' + U.plural(d, 'day', 'days')]);
    return {
      type: 'number',
      prompt: '<p>' + c.co + ' (fictional) is estimating how long it will take to <b>' + c.task.charAt(0).toLowerCase() + c.task.slice(1) + '</b>. The three-point estimate in crew-hours is:</p>' +
        '<p class="px-given">O = ' + t.O + ', M = ' + t.M + ', P = ' + t.P + '</p>' +
        '<p>A crew of ' + W + ' works ' + H + '-hour days. Use the PERT average to find how many working days to book. Round up to whole days.</p>',
      label: 'Working days', answer: d, dp: 0, tol: 0, unit: 'days', units: ['days'], unitName: 'working days',
      steps: st,
      answerText: d + ' working ' + U.plural(d, 'day', 'days') + ' (PERT ' + trim(v, 2) + ' crew-hours ÷ ' + per + ' = ' + trim(x, 2) + ', rounded up)',
      feedback: [
        { value: Math.floor(x + 1e-9), hint: 'Round up, not down. The crew still has work left on the last day, so that day has to be booked.' },
        { value: x, tol: 0.01, hint: 'Round up to whole working days. A crew is booked by the day.' },
        { value: v, tol: 0.05, hint: 'That is the PERT time in crew-hours. Divide by workers × hours per day to get working days.' },
        { value: Math.ceil(simple / per - 1e-9), hint: 'Use the PERT average, (O + 4M + P) ÷ 6, not the simple average.' },
        { value: Math.ceil(v / H - 1e-9), hint: 'You divided by the hours in a day only. Divide by workers × hours per day: ' + W + ' × ' + H + ' = ' + per + '.' }
      ]
    };
  }

  function pertTable(R) {
    var j = R.pick(JOBS3), rows = [], steps = [], fb = [], total = 0, totalM = 0, totalSimple = 0;
    j.acts.forEach(function (name, k) {
      var t = three(R, 1, 6, 3), s = t.O + 4 * t.M + t.P, v = s / 6, L = 'ABC'.charAt(k);
      total += v; totalM += t.M; totalSimple += (t.O + t.M + t.P) / 3;
      rows.push([L + ' ' + name, t.O, t.M, t.P, { answer: v, dp: 1, tol: 0.05, unit: 'days', units: ['days'] }]);
      steps.push([L + ': (' + t.O + ' + 4 × ' + t.M + ' + ' + t.P + ') ÷ 6', '4 × ' + t.M + ' = ' + 4 * t.M + ', then ' + t.O + ' + ' + 4 * t.M + ' + ' + t.P + ' = ' + s + ', then ' + s + ' ÷ 6 = ' + trim(v, 1)]);
      fb.push({ cell: k, value: (t.O + t.M + t.P) / 3, hint: 'Row ' + L + ': that is the simple average. PERT is (O + 4M + P) ÷ 6.' });
      fb.push({ cell: k, value: s, hint: 'Row ' + L + ': divide the bracket by 6.' });
      fb.push({ cell: k, value: (t.O + t.M + t.P) / 6, hint: 'Row ' + L + ': multiply M by 4 inside the brackets.' });
    });
    rows.push(['Total, A + B + C', '', '', '', { answer: total, dp: 1, tol: 0.05, unit: 'days', units: ['days'] }]);
    steps.push(['Total', rows.slice(0, 3).map(function (r) { return trim(r[4].answer, 1); }).join(' + ') + ' = ' + trim(total, 1) + ' working days']);
    fb.push({ cell: 3, value: totalM, hint: 'For the total, add the PERT averages, not the most likely numbers.' });
    fb.push({ cell: 3, value: totalSimple, hint: 'For the total, add the PERT averages, not the simple averages.' });
    return {
      type: 'table',
      prompt: '<p>' + j.co + ' (fictional) plans ' + j.job + ' as three activities, one after another. The numbers are in working days. Fill in the PERT average for each activity and the total, to one decimal place.</p>',
      caption: 'Three-point estimate for ' + j.job + ', in working days',
      head: ['Activity', 'O', 'M', 'P', 'PERT (days)'],
      rows: rows,
      steps: steps,
      answerText: 'A ' + trim(rows[0][4].answer, 1) + ', B ' + trim(rows[1][4].answer, 1) + ', C ' + trim(rows[2][4].answer, 1) + ', total ' + trim(total, 1) + ' working days',
      feedback: fb
    };
  }

  /* Form simple: the simple average and the PERT average side by side, for one task. */
  function pertSimple(R) {
    var hrs = R.chance(0.6), c = R.pick(hrs ? HOURS : DAYS), u = hrs ? UNIT.h : UNIT.days;
    var t = three(R, c.m[0], c.m[1], 0), s3 = t.O + t.M + t.P, s6 = t.O + 4 * t.M + t.P, a = s3 / 3, v = s6 / 6;
    var cell = function (x) { return { answer: x, dp: 1, tol: 0.05, unit: u.unit, units: u.units }; };
    return {
      type: 'table',
      prompt: '<p>' + c.co + ' (fictional) is estimating how long it will take to <b>' + c.task.charAt(0).toLowerCase() + c.task.slice(1) + '</b>. The lead hand gives three numbers in ' + u.word + ':</p>' +
        '<p class="px-given">O = ' + t.O + ', M = ' + t.M + ', P = ' + t.P + '</p>' +
        '<p>Find the simple average and the PERT average, to one decimal place.</p>',
      caption: 'Two ways to combine a three-point estimate, in ' + u.word, head: ['Average', u.word.charAt(0).toUpperCase() + u.word.slice(1)],
      rows: [['Simple, (O + M + P) ÷ 3', cell(a)], ['PERT, (O + 4M + P) ÷ 6', cell(v)]],
      steps: [['Simple average: add, then divide by 3.', t.O + ' + ' + t.M + ' + ' + t.P + ' = ' + s3 + ', and ' + s3 + ' ÷ 3 = ' + trim(a, 1)]].concat(pertSteps(t, u.unit, 1)),
      answerText: 'Simple ' + trim(a, 1) + ', PERT ' + trim(v, 1) + ' ' + u.word,
      feedback: [
        { cell: 0, value: s3, hint: 'Divide the sum by 3.' },
        { cell: 0, value: v, hint: 'That is the PERT average. The simple average counts M once and divides by 3.' },
        { cell: 1, value: a, hint: 'That is the simple average. PERT counts M four times and divides by 6.' },
        { cell: 1, value: t.O + 4 * t.M + t.P / 6, hint: 'BEDMAS, brackets first: key ( O + 4 × M + P ) ÷ 6 so the whole sum is divided.' },
        { cell: 1, value: s6 / 3, hint: 'Divide by 6, not 3. The weights 1 + 4 + 1 add to 6.' },
        { cell: 1, value: (t.O + t.M + t.P) / 6, hint: 'Multiply M by 4 inside the brackets before you add.' }
      ]
    };
  }

  P.register({
    id: 'numeracy-pert-duration',
    skill: 'numeracy',
    title: 'Three-point estimates with PERT',
    level: 2,
    levels: [1, 2, 3],
    forms: ['number', 'days', 'table', 'simple'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (form === 'simple') return pertSimple(R);
      if (form === 'table') return pertTable(R);
      if (form === 'days') return pertDays(R);
      if (form === 'number' || level < 3) return pertNumber(R, Math.min(level, 2));
      return R.chance(0.5) ? pertDays(R) : pertTable(R);
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* ---------------------------------------------------------------------------------------------------------------
   Generators added for the PMI-topics round (lessons 18 to 21, 25, 26, 28, 29 appends and new lessons 35 to 43).
   Every company, job, price, rate, band, fee and multiplier below is made up by ACCESS for practice and is labelled
   in the item as this fictional company's own number (job data). The one outside figure is the CO2 per litre of fuel
   in numeracy-idling-fuel-cost form co2, from Natural Resources Canada (checked 2026-11-09, see that generator).
   --------------------------------------------------------------------------------------------------------------- */
(function (root) {
  'use strict';
  var P = root.IS4SPractice || (typeof require === 'function' ? require('../practice.js') : null);
  var U = P.util, trim = U.trim, esc = U.esc, fmt = U.fmt, plural = U.plural;

  function ceil(x) { return Math.ceil(U.clean(x) - 1e-9); }
  function floor(x) { return Math.floor(U.clean(x) + 1e-9); }
  function rnd(x, dp) { var f = Math.pow(10, dp || 0), v = U.clean(x) * f; return (v < 0 ? -Math.round(-v) : Math.round(v)) / f; }
  function r2(x) { return rnd(x, 2); }
  /* $1,234 or $1,234.50, with a minus sign in front of the $ */
  function dol(x) { var a = Math.abs(r2(x)); return (x < 0 && a > 0 ? '−' : '') + '$' + (Math.abs(a - Math.round(a)) < 1e-9 ? fmt(a, 0) : fmt(a, 2)); }
  function sgn(x, f) { return x < 0 ? '−' + f(-x) : f(x); }
  function pct(x, dp) { return trim(x, dp == null ? 1 : dp) + '%'; }
  function n(x, dp) { return trim(x, dp == null ? 2 : dp); }
  /* "12.5" or "12.5833…" when the value has more digits than shown. With "…" the shown digits are cut off, not rounded,
     so 4.4997 shows as 4.499… and never as a rounded 4.500… */
  function cut(x, dp) { var f = Math.pow(10, dp || 0), v = Math.floor(U.clean(Math.abs(x) * f) + 1e-9) / f; return x < 0 ? -v : v; }
  function nd(x, dp) { return Math.abs(U.clean(x) - rnd(x, dp)) > 1e-9 ? trim(cut(x, dp), dp) + '…' : trim(x, dp); }
  /* money with cents, or more digits and … when the value runs on */
  function m4(x) { return Math.abs(U.clean(x) - r2(x)) < 1e-9 ? U.money(x) : U.money(cut(x, 2)) + '…'; }
  /* "an 8%", "an 11%", "an 18%", "an 80%": the article for a number said aloud */
  function an(x) { var s = String(x); return s.charAt(0) === '8' || s === '11' || s === '18' ? 'an' : 'a'; }
  /* a percent with exactly one decimal place, minus sign as −: 17.0%, −4.5% */
  function pct1(x) { return U.fmt(x, 1) + '%'; }
  /* Lower-case the first letter, but keep an acronym such as GST or PO as written. */
  function lc(s) { return /^[A-Z][A-Z]/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function sum(a) { return a.reduce(function (s, v) { return s + v; }, 0); }
  function tbl(head, rows, caption) { return U.table(head, rows, caption); }
  function letters(k) { return 'ABCDEFGHIJKLMNOP'.charAt(k); }
  /* number item specs */
  function $cell(v) { return { answer: r2(v), dp: 0, tol: 1, unit: '$', units: ['$'] }; }
  function pcell(v, tol) { return { answer: v, dp: 1, tol: tol == null ? 0.1 : tol, unit: '%', units: ['%'] }; }
  function money(o) { o.type = 'number'; o.answer = r2(o.answer); o.dp = 0; o.tol = o.tol == null ? 1 : o.tol; o.unit = '$'; o.units = ['$']; return o; }
  function percent(o) { o.type = 'number'; o.dp = o.dp == null ? 1 : o.dp; o.tol = o.tol == null ? 0.1 : o.tol; o.unit = '%'; o.units = ['%']; return o; }
  function plain(o) { o.type = 'number'; o.dp = o.dp || 0; if (o.tol == null) o.tol = 0; return o; }
  function days(o) { o.type = 'number'; o.dp = o.dp || 0; if (o.tol == null) o.tol = 0; o.unit = 'days'; o.units = ['days']; o.unitName = 'working days'; return o; }
  function hours(o) { o.type = 'number'; o.dp = o.dp || 0; if (o.tol == null) o.tol = 0; o.unit = 'h'; o.units = ['h']; o.unitName = 'hours'; return o; }
  function choice(o) { o.type = 'choice'; return o; }
  /* When two known wrong answers give the same number, keep only the first hint, so a learner never gets two at once. */
  function dedupe(it) {
    var seen = {};
    it.feedback = (it.feedback || []).filter(function (f) {
      var k = f.value != null ? (f.cell != null ? f.cell + '|' : '') + rnd(f.value, 6) : f.choice != null ? 'c' + f.choice : f.card != null ? f.card + '>' + f.bucket : null;
      if (k == null) return true;
      if (seen[k]) return false;
      seen[k] = 1; return true;
    });
    return it;
  }
  /* The real level of an item, for the forms that give the same item at two levels (shown in the question header). */
  var LEVELOF = {
    'numeracy-production-duration': function (it, level) { return level > 1 ? (it.label === 'Labour cost' ? 3 : 2) : 0; },
    'numeracy-contract-type-cost': function (it) { return it.type === 'table' ? 3 : 2; },
    'numeracy-scurve-read': function (it) { return it.prompt.indexOf('<svg') >= 0 ? 3 : 0; },
    'numeracy-cost-of-quality': function (it) { return it.type === 'table' ? 3 : 2; },
    'numeracy-roi-payback-bcr': function (it, level, o) { return o.form === 'double-count' ? 3 : 0; },
    'numeracy-wbs-rollup': function (it) { return it.type === 'choice' ? 2 : 1; },
    'numeracy-life-cycle-cost': function (it) { return it.label === 'Difference' || it.label === 'Years' ? 3 : 2; },
    'numeracy-pay-to-reduce-risk': function (it, level, o) { return (o.form || (level === 2 ? 'standby' : 'reduce')) === 'reduce' && it.label !== 'Expected cost, risk it' ? 3 : 2; }
  };
  function reg(id, title, levels, forms, make) {
    P.register({ id: id, skill: 'numeracy', title: title, level: levels[0], levels: levels, forms: forms || undefined, make: function (R, level, o) {
      var it = dedupe(make(R, level, o || {})), f = LEVELOF[id], L = f && f(it, level, o || {});
      if (L) it.level = L;
      return it;
    } });
  }

  /* ============ Numeracy 28 append: production rates, crew size, WBS roll-up ============ */

  /* numeracy-production-duration: crew-hours = quantity ÷ rate, working days, labour cost */
  var PROD = [
    { co: 'Cedar Flats Builders', task: 'hang drywall board in a new house', unit: 'm²', per: 'm² per worker-hour', q: [200, 2000], r: [4, 10] },
    { co: 'Salal Fencing', task: 'build a board fence around a school yard', unit: 'm', per: 'metres per worker-hour', q: [50, 400], r: [2, 6] },
    { co: 'Tidewater Electric', task: 'drill and set concrete anchors for a cable tray', unit: 'anchors', per: 'anchors per worker-hour', q: [50, 600], r: [8, 15] },
    { co: 'Quorvale Mechanical', task: 'hang pipe hangers in a parkade', unit: 'hangers', per: 'hangers per worker-hour', q: [50, 500], r: [4, 12] }
  ];
  function prodItem(R, level, form) {
    var j = R.pick(PROD), Q, Rt, t = 0;
    do { Rt = R.int(j.r[0], j.r[1]); Q = R.step(j.q[0], j.q[1], 10); } while ((Q * 10) % Rt !== 0 && ++t < 200);
    if ((Q * 10) % Rt !== 0) Q = Rt * 10 * R.int(Math.ceil(j.q[0] / (Rt * 10)), Math.max(Math.ceil(j.q[0] / (Rt * 10)), Math.floor(j.q[1] / (Rt * 10))));
    var w = level === 1 ? R.int(1, 2) : R.int(1, 5), h = level === 1 ? 8 : R.pick([8, 10]), wage = R.int(35, 70);
    var H = Q / Rt, per = w * h, D = ceil(H / per), cost = Math.round(H * wage);
    var ask = form || (level === 1 ? (R.chance(0.5) ? 'hours' : 'days') : level === 2 ? 'days' : 'cost');
    var given = '<p class="px-given">Quantity ' + fmt(Q, 0) + ' ' + j.unit + ', crew rate ' + Rt + ' ' + j.per +
      (ask !== 'hours' ? ', crew of ' + w + ', ' + h + '-hour days' : '') + (ask === 'cost' ? ', labour $' + wage + ' an hour' : '') + '</p>';
    var intro = '<p>' + j.co + ' (fictional) is estimating how long it will take to ' + j.task + '. The rate comes from this company\'s own job records.</p>' + given;
    var st = [['Crew-hours = quantity ÷ rate.', fmt(Q, 0) + ' ÷ ' + Rt + ' = ' + trim(H, 1) + ' crew-hours']];
    if (ask === 'hours') return hours({ prompt: intro + '<p>How many crew-hours does the work take? Give one decimal place if needed.</p>', label: 'Crew-hours', answer: H, dp: 1, tol: 0.1, unitName: 'crew-hours',
      steps: st, answerText: trim(H, 1) + ' crew-hours',
      feedback: [{ value: Q * Rt, hint: 'The rate is per hour, so divide the quantity by it. Multiplying gives a number far too big.' }, { value: Rt / Q, hint: 'Divide the quantity by the rate, not the rate by the quantity.' }] });
    st.push(['Crew-hours in one day = workers × hours per day.', w + ' × ' + h + ' = ' + per]);
    st.push(['Working days = crew-hours ÷ crew-hours per day, rounded up.', trim(H, 1) + ' ÷ ' + per + ' = ' + nd(H / per, 2) + ', so ' + D + ' working ' + plural(D, 'day', 'days')]);
    if (ask === 'days') return days({ prompt: intro + '<p>How many working days should the crew be booked for? Round up to whole days.</p>', label: 'Working days', answer: D,
      steps: st, answerText: D + ' working ' + plural(D, 'day', 'days'),
      feedback: [
        { value: ceil(Q * Rt / per), hint: 'The rate is per hour, so divide the quantity by it: ' + fmt(Q, 0) + ' ÷ ' + Rt + '.' },
        { value: ceil(H / (w * w * h)), hint: 'You divided by the crew twice. Crew-hours ÷ (workers × hours per day), once.' },
        { value: floor(H / per), hint: 'Round up. A part day is still a day on site.' },
        { value: ceil(H / h), hint: 'Divide by workers × hours per day, ' + w + ' × ' + h + ' = ' + per + ', not by the hours in a day only.' },
        { value: H, tol: 0.05, hint: 'That is the crew-hours. Divide by the crew-hours in one day to get working days.' }
      ] });
    st.push(['Labour cost = crew-hours × hourly rate.', trim(H, 1) + ' × $' + wage + ' = ' + dol(H * wage) + ', to the dollar ' + dol(cost)]);
    return money({ prompt: intro + '<p>What is the labour cost of the work, to the dollar?</p>', label: 'Labour cost', answer: cost,
      steps: st, answerText: dol(cost) + ' (' + trim(H, 1) + ' crew-hours × $' + wage + ')',
      feedback: [
        { value: Q * wage, hint: 'Multiply the crew-hours by the hourly rate, not the quantity.' },
        { value: D * wage, hint: 'You used working days. The hourly rate is paid on crew-hours: ' + trim(H, 1) + ' × $' + wage + '.' },
        { value: Q * Rt * wage, hint: 'The rate is per hour, so divide the quantity by it first to get crew-hours.' }
      ] });
  }
  reg('numeracy-production-duration', 'Crew-hours, days and cost from a production rate', [1, 2, 3], ['days', 'cost'], function (R, level, o) {
    return prodItem(R, level, o.form);
  });

  /* numeracy-crew-days: a bigger crew is not proportionally faster (this company's efficiency table) */
  var CREWJOB = [
    ['Cedar Flats Builders', 'frame the walls of a two-storey house'], ['Riverbend Decks', 'build a large wraparound deck'],
    ['Coastline Steel Works', 'install a steel mezzanine railing'], ['Quorvale Mechanical', 'rough in the plumbing for a six-unit row house'],
    ['Lakeview Concrete Forming', 'form the walls of a basement']
  ];
  reg('numeracy-crew-days', 'Crew size, efficiency and working days', [2], null, function (R) {
    var j = R.pick(CREWJOB), d = j[0] === 'Coastline Steel Works' ? 5 : R.pick([4, 5, 6]), eff = [100, 100 - d, 100 - 2 * d, 100 - 3 * d, 100 - 4 * d];
    var E = R.int(24, 400), w = R.int(2, 5), h = R.pick([8, 10]), e = eff[w - 1];
    var perDay = w * h * e / 100, x = E * 100 / (w * h * e), D = ceil(x);
    return days({
      prompt: '<p>' + j[0] + ' (fictional) needs ' + E + ' crew-hours to ' + j[1] + '. A bigger crew gets in each other\'s way, so this company uses its own efficiency table:</p>' +
        tbl(['Workers', 'Efficiency'], eff.map(function (v, i) { return [String(i + 1), v + '%']; })) +
        '<p>The crew is ' + w + ' workers on ' + h + '-hour days. How many working days should be booked? Round up.</p>',
      label: 'Working days', answer: D,
      steps: [
        ['Find the efficiency for ' + w + ' workers in the table.', e + '%'],
        ['Useful crew-hours per day = workers × hours × efficiency ÷ 100.', w + ' × ' + h + ' × ' + e + ' ÷ 100 = ' + n(perDay)],
        ['Days = crew-hours ÷ useful crew-hours per day.', E + ' ÷ ' + n(perDay) + ' = ' + nd(x, 2)],
        ['Round up to whole days.', D + ' working ' + plural(D, 'day', 'days')]
      ],
      answerText: D + ' working ' + plural(D, 'day', 'days') + ' (' + E + ' ÷ ' + n(perDay) + ' = ' + nd(x, 2) + ', rounded up)',
      feedback: [
        { value: ceil(E / (w * h)), hint: 'You left out the efficiency. ' + w + ' workers work at ' + e + '%, so they get less than ' + (w * h) + ' useful crew-hours a day.' },
        { value: floor(x), hint: 'Round up. A part day is still a booked day.' },
        { value: x, tol: 0.01, hint: 'Round up to whole working days.' },
        { value: ceil(E / w), hint: 'Divide by the useful crew-hours per day (workers × hours × efficiency ÷ 100), not by the workers only.' },
        { value: ceil(E * e / 100 / (w * h)), hint: 'The efficiency makes each day give fewer useful hours, so it goes on the bottom line: workers × hours × ' + e + ' ÷ 100.' }
      ]
    });
  });

  /* numeracy-wbs-rollup: package costs or hours roll up to parents and a grand total. One printed subtotal is wrong. */
  var WBSJOBS = [
    { co: 'Riverbend Decks', job: 'a backyard deck', parents: [
      ['Footings and frame', [['Post holes and piers', 6, 16, 400, 1500], ['Posts and beams', 8, 20, 800, 2500], ['Ledger board', 3, 8, 200, 700], ['Joists and blocking', 10, 24, 900, 3000]]],
      ['Decking and stairs', [['Deck boards', 12, 32, 1500, 5000], ['Stair stringers', 3, 8, 250, 800], ['Stair treads', 3, 8, 250, 900], ['Fascia boards', 3, 8, 200, 700]]],
      ['Railings and close-out', [['Railing posts', 4, 10, 300, 1200], ['Balusters and top rail', 8, 20, 800, 3000], ['Final inspection', 1, 3, 150, 400], ['Cleanup and handover', 2, 6, 150, 500]]]] },
    { co: 'Coastline Steel Works', job: 'a steel handrail', parents: [
      ['Shop fabrication', [['Cut and fit the tube', 8, 24, 600, 2000], ['Weld the sections', 16, 40, 1200, 3500], ['Grind the welds', 6, 16, 400, 1200], ['Prime the sections', 4, 10, 300, 900]]],
      ['Site install', [['Deliver to site', 2, 4, 200, 500], ['Drill and set anchors', 4, 10, 300, 900], ['Bolt up the sections', 6, 16, 500, 1400], ['Touch-up paint', 2, 6, 150, 450]]],
      ['Close-out', [['Inspection', 1, 3, 150, 450], ['As-built note', 1, 2, 100, 250], ['Handover to the owner', 1, 2, 100, 250], ['Site cleanup', 2, 4, 100, 350]]]] },
    { co: 'Quorvale Mechanical', job: 'a washroom rough-in', parents: [
      ['Drainage', [['Drain and vent piping', 8, 20, 800, 2500], ['Floor drain', 2, 5, 200, 600], ['Clean-out', 1, 3, 100, 350], ['Drain test', 1, 3, 100, 300]]],
      ['Water supply', [['Hot and cold lines', 6, 14, 600, 1800], ['Shut-off valves', 1, 4, 150, 450], ['Hose bibb', 1, 2, 100, 250], ['Pressure test', 1, 3, 100, 300]]],
      ['Fixtures and close-out', [['Set the fixtures', 6, 14, 700, 2500], ['Final inspection', 1, 2, 150, 400], ['Cleanup', 2, 4, 100, 300], ['Owner walk-through', 1, 2, 100, 200]]]] },
    { co: 'Tidewater Electric', job: 'a panel change in a house', parents: [
      ['Planning', [['Permit and load calculation', 2, 4, 200, 600], ['Book the utility disconnect', 1, 2, 100, 250], ['Order the panel', 1, 2, 800, 2000]]],
      ['Changeover', [['Remove the old panel', 3, 6, 300, 700], ['Mount the new panel', 3, 8, 300, 900], ['Reconnect the circuits', 6, 14, 600, 1600], ['New grounding', 2, 5, 250, 700]]],
      ['Close-out', [['Label the circuits', 1, 3, 100, 300], ['Inspection', 1, 2, 150, 400], ['Cleanup', 1, 3, 100, 250], ['Owner handover', 1, 2, 100, 200]]]] }
  ];
  function swapDigits(R, v) {
    var s = String(v), opts = [];
    for (var i = 0; i + 1 < s.length; i++) if (s[i] !== s[i + 1] && !(i === 0 && s[1] === '0')) opts.push(i);
    if (!opts.length) return null;
    var k = R.pick(opts), a = s.split(''), t = a[k]; a[k] = a[k + 1]; a[k + 1] = t;
    return +a.join('');
  }
  reg('numeracy-wbs-rollup', 'Roll up a WBS and find the wrong subtotal', [1, 2], ['dollars', 'hours'], function (R, level, o) {
    var hrs = o.form === 'hours', j = R.pick(WBSJOBS), fmtv = hrs ? function (v) { return v + ' h'; } : dol;
    var parents = j.parents.map(function (p, k) {
      var kids = R.sample(p[1].map(function (_, i) { return i; }), R.int(2, Math.min(4, p[1].length))).sort(function (a, b) { return a - b; }).map(function (i) { var w = p[1][i]; return { name: w[0], v: hrs ? R.int(w[1], w[2]) : R.step(w[3], w[4], 50) }; });
      return { label: '1.' + (k + 1) + ' ' + p[0], kids: kids, sub: sum(kids.map(function (c) { return c.v; })) };
    });
    var bad = R.int(0, 2), B = parents[bad], printed = null, how;
    if (R.chance(0.5)) { printed = swapDigits(R, B.sub); how = 'swap'; }
    if (printed == null || printed === B.sub) { var drop = R.pick(B.kids); printed = B.sub - drop.v; how = 'drop'; }
    parents.forEach(function (p, k) { p.printed = k === bad ? printed : p.sub; });
    var total = sum(parents.map(function (p) { return p.sub; })), printedSum = sum(parents.map(function (p) { return p.printed; }));
    var rows = [];
    parents.forEach(function (p) {
      rows.push(['<b>' + esc(p.label) + '</b>', 'Subtotal', '<b>' + fmtv(p.printed) + '</b>']);
      p.kids.forEach(function (c, i) { rows.push([p.label.split(' ')[0] + '.' + (i + 1) + ' ' + esc(c.name), 'Work package', fmtv(c.v)]); });
    });
    var intro = '<p>' + j.co + ' (fictional) has broken ' + j.job + ' into a work breakdown structure. The ' + (hrs ? 'labour hours' : 'costs') + ' for each work package are listed under their parent, with the parent subtotal the office typed in.</p>' +
      tbl(['WBS', 'Line', hrs ? 'Hours' : 'Cost'], rows);
    var st = parents.map(function (p) { return [p.label, p.kids.map(function (c) { return hrs ? c.v : dol(c.v); }).join(' + ') + ' = ' + fmtv(p.sub) + (p.sub !== p.printed ? ' (printed ' + fmtv(p.printed) + ', wrong)' : ' (matches)')]; });
    st.push(['Grand total = the sum of every work package, each counted once.', parents.map(function (p) { return fmtv(p.sub); }).join(' + ') + ' = ' + fmtv(total)]);
    var askChoice = level === 2 && R.chance(0.5);
    if (askChoice) {
      var fb = [];
      parents.forEach(function (p, k) { if (k !== bad) fb.push({ choice: k, hint: 'Add the packages under ' + p.label + ': ' + p.kids.map(function (c) { return hrs ? c.v : dol(c.v); }).join(' + ') + ' = ' + fmtv(p.sub) + '. That matches its printed subtotal.' }); });
      return choice({ prompt: intro + '<p>One printed subtotal is wrong. Which parent is it?</p>', legend: 'Which subtotal is wrong?',
        options: parents.map(function (p) { return p.label; }), answer: bad, steps: st,
        answerText: B.label + '. Its packages add to ' + fmtv(B.sub) + ', not ' + fmtv(printed) + (how === 'drop' ? ' (one package was left out).' : ' (two digits were swapped).'), feedback: fb });
    }
    var fbn = [
      { value: printedSum, hint: 'You trusted the printed subtotals. Add the packages yourself: one subtotal does not match its packages.' },
      { value: total + printedSum, hint: 'You added the parent subtotals and their packages together. Count each package once, either through its parent or on its own.' },
      { value: 2 * total, hint: 'You counted each package twice, once on its own and once inside its parent. Each package has one home.' }
    ];
    parents.forEach(function (p) { p.kids.forEach(function (c) { fbn.push({ value: total + c.v, hint: 'One package was counted twice. Each package has one home in the WBS, so it is added once.' }); }); });
    var it = { prompt: intro + '<p>Find the grand total for the job. Check each subtotal as you go.</p>', label: 'Grand total', answer: total, steps: st,
      answerText: fmtv(total) + '. The printed subtotal for ' + B.label + ' is wrong: its packages add to ' + fmtv(B.sub) + '.', feedback: fbn };
    return hrs ? hours(it) : money(Object.assign(it, { tol: 0 }));
  });

  /* ============ Numeracy 38: ballpark, budget or firm price ============ */

  /* This company's own range bands (ACCESS job data, lopsided because jobs run over more often than under).
     None of these pairs is a band from any published estimating guide. */
  var BANDS = {
    ballpark: { name: 'ballpark (a phone photo, no drawings)', pairs: [[30, 60], [35, 60], [30, 65], [35, 70]] },
    budget: { name: 'budget (a sketch with sizes)', pairs: [[15, 35], [20, 35], [20, 40], [15, 40]] },
    firm: { name: 'firm price (stamped drawings)', pairs: [[5, 15], [5, 20], [10, 20]] }
  };
  /* Riverbend Decks' own bands, exactly as lesson 38 gives them. Each other company has one fixed set of its own,
     taken from the pairs above, so a company's bands never change from item to item. */
  var RIVERBANDS = { ballpark: [20, 40], budget: [10, 20], firm: [5, 8] };
  var COBANDS = {
    'Riverbend Decks': RIVERBANDS,
    'Cedar Flats Builders': { ballpark: [30, 60], budget: [15, 35], firm: [5, 15] },
    'Coastline Steel Works': { ballpark: [35, 60], budget: [20, 35], firm: [10, 20] },
    'Quorvale Mechanical': { ballpark: [30, 65], budget: [20, 40], firm: [5, 20] },
    'Lakeview Concrete Forming': { ballpark: [35, 70], budget: [15, 40], firm: [5, 15] }
  };
  var RANGEJOB = [['Riverbend Decks', 'a deck with stairs'], ['Cedar Flats Builders', 'a detached garage'], ['Coastline Steel Works', 'a steel stair and landing'],
    ['Quorvale Mechanical', 'a boiler room upgrade'], ['Lakeview Concrete Forming', 'a basement foundation']];
  reg('numeracy-estimate-range', 'Write an estimate as a range', [2], null, function (R) {
    var stage = R.pick(['ballpark', 'budget', 'firm']), b = BANDS[stage], pr = R.pick(b.pairs), j = R.pick(RANGEJOB);
    pr = COBANDS[j[0]][stage];
    var lo = pr[0], hi = pr[1];
    var isDays = R.chance(0.3), pt = isDays ? R.int(5, 60) : R.step(2000, 90000, 100);
    var L = pt * (100 - lo) / 100, H = pt * (100 + hi) / 100, f = isDays ? function (v) { return n(v) + ' crew-days'; } : dol;
    var cell = function (v) { return isDays ? { answer: v, dp: 2, tol: 0.5, unit: 'days', units: ['days'] } : $cell(v); };
    return {
      type: 'table',
      prompt: '<p>' + j[0] + ' (fictional) has a ' + b.name + ' estimate of <b>' + f(pt) + '</b> for ' + j[1] + '.</p>' +
        '<p>This company writes a ' + stage + ' estimate as a range: <b>' + lo + '% under</b> to <b>' + hi + '% over</b> the estimate. (These bands are the company\'s own numbers.)</p>' +
        '<p>Find the low end and the high end of the range.</p>',
      caption: 'The range to give the owner', head: ['End of the range', isDays ? 'Crew-days' : 'Amount'],
      rows: [['Low end', cell(L)], ['High end', cell(H)]],
      steps: [
        ['Low end = estimate × (1 − ' + lo + ' ÷ 100).', f(pt) + ' × ' + n(1 - lo / 100) + ' = ' + f(L)],
        ['High end = estimate × (1 + ' + hi + ' ÷ 100).', f(pt) + ' × ' + n(1 + hi / 100) + ' = ' + f(H)],
        ['Why lopsided?', 'Jobs run over more often than they run under, so the high side is wider.']
      ],
      answerText: f(L) + ' to ' + f(H),
      feedback: [
        { cell: 1, value: pt * (100 + lo) / 100, hint: 'You used ' + lo + '% on the high side too. The band is lopsided: ' + hi + '% over, because jobs run over more often than under.' },
        { cell: 0, value: pt * (100 - hi) / 100, hint: 'The low side uses ' + lo + '%, not ' + hi + '%. The band is lopsided.' },
        { cell: 1, value: pt * (100 - hi) / 100, hint: 'On the high side, add ' + hi + '%. Do not subtract it.' },
        { cell: 1, value: pt * (1 + hi), hint: 'Change the percent to a decimal first: ' + hi + '% is ' + n(hi / 100) + '. Your answer is far too big.' },
        { cell: 0, value: pt * lo / 100, hint: 'That is the amount to take off. Subtract it from the estimate to get the low end.' },
        { cell: 1, value: pt * hi / 100, hint: 'That is the amount to add. Add it to the estimate to get the high end.' }
      ]
    };
  });

  /* numeracy-round-early-estimate: an early number rounds up to a sensible step */
  reg('numeracy-round-early-estimate', 'Round an early estimate up', [1, 2], null, function (R, level) {
    var step = level === 1 ? R.pick([100, 1000]) : R.pick([100, 500, 500, 1000]), sc = step * 100;
    var rem = R.chance(0.7) ? R.int(1, sc / 2 - 1) : R.int(sc / 2 + 1, sc - 1);
    var k = R.int(Math.ceil(300000 / sc), Math.floor(9000000 / sc) - 1), cents = k * sc + rem, total = cents / 100;
    var up = (k + 1) * step, j = R.pick(RANGEJOB);
    var fb = [
      { value: Math.round(total / step) * step, hint: 'You rounded to the nearest $' + fmt(step, 0) + '. An early number rounds up, never down.' },
      { value: k * step, hint: 'That rounds down. An early number rounds up, never down.' },
      { value: total, tol: 0.5, hint: 'Round it up to the next $' + fmt(step, 0) + '. Cents make an early number look more exact than it is.' }
    ];
    [100, 500, 1000].forEach(function (s2) { if (s2 !== step) fb.push({ value: ceil(total / s2) * s2, hint: 'Check the step: this company rounds this estimate up to the next $' + fmt(step, 0) + '.' }); });
    return money({
      prompt: '<p>The take-off for ' + j[1] + ' by ' + j[0] + ' (fictional) adds up to <b>' + U.money(total) + '</b>. The drawings are not finished yet, so this company rounds the number <b>up</b> to the next $' + fmt(step, 0) + ' before it goes to the owner.</p><p>What number goes to the owner?</p>',
      label: 'Rounded estimate', answer: up, tol: 0, level: step === 500 ? 2 : 1,
      steps: [['How many steps of $' + fmt(step, 0) + '?', U.money(total) + ' ÷ ' + fmt(step, 0) + ' = ' + nd(total / step, 2)], ['Round the number of steps up.', (k + 1) + ' steps'], ['Multiply back.', (k + 1) + ' × $' + fmt(step, 0) + ' = ' + dol(up)]],
      answerText: dol(up), feedback: fb
    });
  });

  /* numeracy-calibration-factor: total actual ÷ total estimated from past jobs, applied to a new estimate */
  var PASTJOBS = ['Library ramp handrail', 'Community hall stair rail', 'Clinic balcony rail', 'School gate frames', 'Warehouse mezzanine rail', 'Arena bleacher rail', 'Rec centre pool rail'];
  reg('numeracy-calibration-factor', 'A correction factor from past jobs', [2, 3], ['hours', 'days'], function (R, level, o) {
    var isDays = o.form === 'days' || (!o.form && level === 3 && R.chance(0.5)), u = isDays ? 'days' : 'h', word = isDays ? 'working days' : 'crew-hours';
    var jobs, sE, sA, fac, f2, nw, corr, t = 0;
    do {
      var nj = level === 2 ? R.int(3, 4) : R.int(4, 6);
      jobs = R.sample(PASTJOBS, nj).map(function (name) {
        var e = isDays ? R.step(2, 15, 0.5) : R.int(20, 200), a = isDays ? Math.round(e * R.dec(0.85, 1.6, 2) * 2) / 2 : Math.round(e * R.dec(0.85, 1.6, 2));
        return { name: name, e: e, a: a };
      });
      sE = sum(jobs.map(function (x) { return x.e; })); sA = sum(jobs.map(function (x) { return x.a; }));
      fac = sA / sE; f2 = rnd(fac, 2); nw = isDays ? R.int(3, 20) : R.int(20, 300); corr = ceil(nw * fac);
    } while ((ceil(nw * f2) !== corr || Math.abs(fac - 1) < 0.02) && ++t < 100);
    var avgR = sum(jobs.map(function (x) { return x.a / x.e; })) / jobs.length, ucell = isDays ? { unit: 'days', units: ['days'] } : { unit: 'h', units: ['h'] };
    return {
      type: 'table',
      prompt: '<p>Coastline Steel Works (fictional) pulled these handrail jobs from its job-cost file, in ' + word + ':</p>' +
        tbl(['Past job', 'Estimated', 'Actual'], jobs.map(function (x) { return [esc(x.name), n(x.e, 1), n(x.a, 1)]; }).concat([['<b>Total</b>', '<b>' + n(sE, 1) + '</b>', '<b>' + n(sA, 1) + '</b>']])) +
        '<p>The new handrail is estimated at <b>' + nw + ' ' + word + '</b>. Find the correction factor (total actual ÷ total estimated, 2 decimal places) and the corrected estimate, rounded up.</p>',
      caption: 'Correction from past jobs', head: ['Quantity', 'Answer'],
      rows: [['Correction factor', { answer: fac, dp: 2, tol: 0.01 }], ['Corrected estimate', Object.assign({ answer: corr, dp: 0, tol: 0 }, ucell)]],
      steps: [
        ['Factor = total actual ÷ total estimated.', n(sA, 1) + ' ÷ ' + n(sE, 1) + ' = ' + nd(fac, 4) + ', about ' + n(f2)],
        ['Corrected = new estimate × factor.', nw + ' × ' + nd(fac, 4) + ' = ' + nd(nw * fac, 2)],
        ['Round up.', corr + ' ' + word],
        ['Watch out.', 'A past-job ratio breaks when the new job adds a crane, a permit or a long drive. Check that the jobs really match.']
      ],
      answerText: 'Factor ' + n(f2) + ', corrected estimate ' + corr + ' ' + word,
      feedback: [
        { cell: 0, value: sE / sA, hint: 'Upside down. The jobs took ' + (fac > 1 ? 'more' : 'less') + ' than estimated, so the factor should be ' + (fac > 1 ? 'more' : 'less') + ' than 1. Divide total actual by total estimated.' },
        { cell: 0, value: avgR, tol: 0.01, hint: 'You averaged each job\'s ratio. That gives a small job as much weight as a big one. Use the totals: total actual ÷ total estimated.' },
        { cell: 1, value: floor(nw * fac), hint: 'Round up. A corrected estimate is not rounded down.' },
        { cell: 1, value: ceil(nw + (sA - sE) / jobs.length), hint: 'You added the average difference. A correction factor multiplies: new estimate × factor.' },
        { cell: 1, value: ceil(nw / fac), hint: 'Multiply the new estimate by the factor. Dividing moves it the wrong way.' },
        { cell: 1, value: nw * fac, tol: 0.01, hint: 'Round up to whole ' + (isDays ? 'days' : 'hours') + '.' }
      ]
    };
  });

  /* numeracy-quote-vs-estimate: check supplier quotes against your own estimate with this company's band */
  var QUOTEJOB = ['supply and install a steel stair', 'supply and place the concrete for a slab', 'supply and install the windows for a garage', 'supply and hang the overhead door', 'supply and install a backflow preventer'];
  reg('numeracy-quote-vs-estimate', 'Check quotes against your estimate', [2], null, function (R) {
    var est = R.step(1000, 20000, 100), band = R.pick([10, 15, 20]), job = R.pick(QUOTEJOB), offs, t = 0;
    var BK = ['Inside the band', 'Suspiciously low', 'High'];
    function bucketOf(off) { return off < -band ? 1 : off > band ? 2 : 0; }
    do {
      offs = R.sample([-40, -35, -30, -25, -20, -15, -10, -5, 0, 5, 10, 15, 20, 25, 30, 35, 40], 3);
      if (R.chance(0.4)) offs[R.int(0, 2)] = R.pick([-band, band]);
    } while ((new Set(offs).size < 3 || new Set(offs.map(bucketOf)).size < 2) && ++t < 100);
    var qs = offs.map(function (off, i) { return { name: 'Quote ' + letters(i), off: off, v: est * (100 + off) / 100 }; });
    var fb = [];
    qs.forEach(function (q, ci) {
      var right = bucketOf(q.off), viaQuote = (est - q.v) / q.v * 100, baseB = viaQuote > band + 1e-9 ? 1 : viaQuote < -band - 1e-9 ? 2 : 0;
      if (baseB !== right) fb.push({ card: ci, bucket: baseB, hint: q.name + ': work the percent on your own estimate, not on the quote. (' + dol(q.v) + ' − ' + dol(est) + ') ÷ ' + dol(est) + ' × 100 = ' + sgn(q.off, function (x) { return x + '%'; }) + '.' });
      if (right === 1) fb.push({ card: ci, bucket: 0, hint: q.name + ' is ' + (-q.off) + '% under your estimate. A low quote is not a bargain until you know what it left out.' });
      BK.forEach(function (_, b) { if (b !== right) fb.push({ card: ci, bucket: b, hint: q.name + ' is ' + Math.abs(q.off) + '% ' + (q.off < 0 ? 'under' : q.off > 0 ? 'over' : 'off') + ' your estimate. The band is ' + band + '% each way, and a quote right on the edge counts as inside.' }); });
    });
    return {
      type: 'classify',
      prompt: '<p>Your own estimate to ' + job + ' is <b>' + dol(est) + '</b>. This company\'s rule: a quote within <b>' + band + '%</b> of your estimate, either way, is inside the band. A quote exactly on the edge counts as inside.</p>' +
        '<p>Sort each supplier quote.</p>' + tbl(['Quote', 'Amount'], qs.map(function (q) { return [q.name, dol(q.v)]; })),
      legend: 'Where does each quote go?', cards: qs.map(function (q) { return q.name + ': ' + dol(q.v); }), buckets: BK,
      answer: qs.map(function (q) { return bucketOf(q.off); }),
      steps: qs.map(function (q) { return [q.name, '(' + dol(q.v) + ' − ' + dol(est) + ') ÷ ' + dol(est) + ' × 100 = ' + sgn(q.off, function (x) { return x + '%'; }) + ', so ' + lc(BK[bucketOf(q.off)])]; })
        .concat([['Next step', 'Ask the low supplier what is left out of the quote, and ask the high one why.']]),
      answerText: qs.map(function (q) { return q.name + ' ' + lc(BK[bucketOf(q.off)]); }).join(', ') + '.',
      feedback: fb
    };
  });

  /* numeracy-escalate-old-price: bring an old unit price up to today, year on year, with a location factor */
  var OLDRATE = [
    { what: 'placing and finishing concrete', per: 'm³', r: [150, 300] }, { what: 'hanging and taping drywall', per: 'm²', r: [20, 60] },
    { what: 'a chain-link fence', per: 'm', r: [40, 120] }, { what: 'a concrete curb', per: 'm', r: [60, 160] }
  ];
  reg('numeracy-escalate-old-price', 'Bring an old unit price up to today', [3], null, function (R) {
    var o = R.pick(OLDRATE), rate = R.int(o.r[0], o.r[1]), y = R.int(1, 3), e = R.int(2, 6), f = R.dec(0.9, 1.15, 2);
    if (Math.abs(f - 1) < 0.005) f = 1.05;
    var mult = Math.pow(1 + e / 100, y), esc_ = rate * mult, ans = r2(esc_ * f), g = 1 + e / 100;
    var st = [['Yearly multiplier = 1 + ' + e + ' ÷ 100.', n(g)]];
    var run = rate;
    for (var k = 1; k <= y; k++) { var nx = run * g; st.push(['Year ' + k + '.', m4(run) + ' × ' + n(g) + ' = ' + m4(nx)]); run = nx; }
    st.push(['Apply the location factor once.', m4(esc_) + ' × ' + n(f) + ' = ' + m4(esc_ * f)]);
    st.push(['Round to the cent.', U.money(ans)]);
    return money({
      prompt: '<p>A unit price in Lakeview Concrete Forming\'s (fictional) cost book for ' + o.what + ' is <b>$' + rate + ' per ' + o.per + '</b>. It is ' + y + ' ' + plural(y, 'year', 'years') + ' old.</p>' +
        '<p>This company uses its own numbers: prices rise <b>' + e + '% a year</b>, year on year, and the new job\'s town has a location factor of <b>' + n(f) + '</b>.</p>' +
        '<p>Find today\'s unit price for the new job: rate × (1 + ' + e + ' ÷ 100)' + (y > 1 ? '<sup>' + y + '</sup>' : '') + ' × ' + n(f) + ', to the cent. Powers come before multiplying (BEDMAS).</p>',
      label: 'Unit price today', answer: ans, tol: 0.01, steps: st, answerText: U.money(ans) + ' per ' + o.per,
      feedback: [
        { value: r2(rate * (1 + y * e / 100) * f), hint: 'You added ' + y + ' × ' + e + '% once. Prices rise year on year: each year\'s rise is on the year before, so multiply by ' + n(g) + ' once for each year.' },
        { value: r2(esc_), hint: 'You left out the location factor. Multiply by ' + n(f) + ' at the end.' },
        { value: r2(rate * Math.pow(g + (f - 1), y)), hint: 'The location factor is not a yearly percent. Escalate first, then multiply by ' + n(f) + ' once.' },
        { value: r2(esc_ + f), hint: 'The location factor multiplies the price. It is not added on.' },
        { value: r2(esc_ * (1 + f / 100)), hint: 'The location factor is a multiplier (' + n(f) + '), not a percent to add.' }
      ]
    });
  });

  /* numeracy-pert-spread: PERT average, spread (P − O) ÷ 6 and the likely range */
  var SPREADTASK = ['Pour and strip the basement walls', 'Get the steel stair through the shop', 'Rough in a three-storey walk-up', 'Frame a detached garage', 'Get a building permit back from the city'];
  reg('numeracy-pert-spread', 'PERT average, spread and likely range', [3], null, function (R) {
    var O, M, Pp, t = 0;
    do { O = R.int(1, 30); var k = R.int(1, 5); Pp = O + 6 * k; M = R.int(O + 1, Pp - 1); } while (((O + 4 * M + Pp) % 3 !== 0 || Pp > 60 || Pp - M <= M - O) && ++t < 300);
    var s = O + 4 * M + Pp, E = s / 6, sp = (Pp - O) / 6, task = R.pick(SPREADTASK), c = function (v) { return { answer: v, dp: 2, tol: 0.01, unit: 'days', units: ['days'] }; };
    var spM = (Pp - M) / 6;
    return {
      type: 'table',
      prompt: '<p>The three-point estimate to <b>' + lc(task) + '</b> is O = ' + O + ', M = ' + M + ', P = ' + Pp + ' working days.</p>' +
        '<p>Find the PERT average E = (O + 4M + P) ÷ 6, the spread = (P − O) ÷ 6, and the likely range from E − spread to E + spread.</p>',
      caption: 'PERT average and spread, in working days', head: ['Quantity', 'Days'],
      rows: [['PERT average E', c(E)], ['Spread', c(sp)], ['Low end, E − spread', c(E - sp)], ['High end, E + spread', c(E + sp)]],
      steps: [
        ['Multiply inside the brackets first.', '4 × ' + M + ' = ' + 4 * M],
        ['Add, then divide by 6.', O + ' + ' + 4 * M + ' + ' + Pp + ' = ' + s + ', and ' + s + ' ÷ 6 = ' + n(E)],
        ['Spread = (P − O) ÷ 6.', '(' + Pp + ' − ' + O + ') ÷ 6 = ' + (Pp - O) + ' ÷ 6 = ' + n(sp)],
        ['Likely range.', n(E) + ' − ' + n(sp) + ' = ' + n(E - sp) + ' to ' + n(E) + ' + ' + n(sp) + ' = ' + n(E + sp) + ' days']
      ],
      answerText: 'E = ' + n(E) + ', spread = ' + n(sp) + ', likely range ' + n(E - sp) + ' to ' + n(E + sp) + ' working days',
      feedback: [
        { cell: 0, value: s / 3, hint: 'Divide by 6, not 3. The weights 1 + 4 + 1 add to 6.' },
        { cell: 0, value: 4 * (O + M + Pp) / 6, hint: 'BEDMAS: only M is multiplied by 4, inside the brackets, before you add.' },
        { cell: 0, value: O + 4 * M + Pp / 6, hint: 'Key the brackets so the whole sum is divided by 6: ( O + 4 × M + P ) ÷ 6.' },
        { cell: 1, value: spM, hint: 'The spread uses the whole gap from best to worst: P − O, not P − M.' },
        { cell: 1, value: (Pp - O) / 3, hint: 'Divide the gap P − O by 6.' },
        { cell: 2, value: E - spM, hint: 'Use the spread (P − O) ÷ 6 = ' + n(sp) + '.' },
        { cell: 3, value: E + spM, hint: 'Use the spread (P − O) ÷ 6 = ' + n(sp) + '.' }
      ]
    };
  });

  /* numeracy-dice-schedule-sim: ten pre-rolled trials show how often a plan built on likely numbers finishes on time */
  var DICEJOB = [['a deck', ['Frame the deck', 'Lay the deck boards', 'Install the railings']], ['a garage slab', ['Excavate and form', 'Place the rebar', 'Pour and finish']],
    ['a washroom', ['Rough in the plumbing', 'Tile the floor and walls', 'Set the fixtures']]];
  reg('numeracy-dice-schedule-sim', 'Roll the dice on a schedule', [3], null, function (R) {
    var job = R.pick(DICEJOB), tasks = job[1].map(function (name) { var b = R.int(1, 4), l = b + R.int(0, 3), w = l + R.int(1, 6); return { name: name, b: b, l: l, w: w }; });
    var trials = [], k;
    for (k = 0; k < 10; k++) trials.push(tasks.map(function () { return R.int(1, 6); }));
    function d(tk, roll) { return roll === 1 ? tk.b : roll === 6 ? tk.w : tk.l; }
    var totals = trials.map(function (tr) { return sum(tr.map(function (roll, i) { return d(tasks[i], roll); })); });
    var sL = sum(tasks.map(function (x) { return x.l; })), sW = sum(tasks.map(function (x) { return x.w; }));
    var inRange = totals.filter(function (v) { return v >= sL && v < sW; }), D = inRange.length && R.chance(0.6) ? R.pick(inRange) : R.int(sL, sW - 1);
    var on = totals.filter(function (v) { return v <= D; }).length, lt = totals.filter(function (v) { return v < D; }).length;
    var diceOn = trials.filter(function (tr) { return sum(tr) <= D; }).length;
    return percent({
      prompt: '<p>A crew plans ' + job[0] + ' as three tasks, one after another. Each task has a best, likely and worst time in working days:</p>' +
        tbl(['Task', 'Best (roll 1)', 'Likely (roll 2 to 5)', 'Worst (roll 6)'], tasks.map(function (x) { return [x.name, x.b, x.l, x.w]; })) +
        '<p>The class rolled one die per task, ten times. A roll of 1 means the best time, 2 to 5 the likely time, 6 the worst time.</p>' +
        tbl(['Trial'].concat(tasks.map(function (x, i) { return 'Roll, task ' + (i + 1); })), trials.map(function (tr, i) { return [String(i + 1)].concat(tr.map(String)); })) +
        '<p>The deadline is <b>' + D + ' working days</b>. In what percent of the trials did the job finish on or before the deadline?</p>',
      label: 'Percent on time', answer: on * 10, dp: 0, tol: 0,
      steps: trials.map(function (tr, i) { return ['Trial ' + (i + 1), tr.map(function (roll, j) { return d(tasks[j], roll); }).join(' + ') + ' = ' + totals[i] + (totals[i] <= D ? ', on time' : ', late')]; })
        .concat([['Count and change to a percent.', on + ' of 10 on time, ' + on + ' ÷ 10 × 100 = ' + on * 10 + '%'], ['The plan.', 'All likely times add to ' + sL + ' days. A plan built on "most likely" numbers often finishes late.']]),
      answerText: (on * 10) + '% (' + on + ' of 10 trials finished in ' + D + ' days or less)',
      feedback: [
        { value: diceOn * 10, hint: 'A roll is not a number of days. Turn each roll into the task\'s best, likely or worst time first.' },
        { value: lt * 10, hint: 'On time means on or before the deadline: a total equal to ' + D + ' counts.' },
        { value: on, hint: 'That is the number of trials. Change it to a percent: ÷ 10 × 100.' }
      ]
    });
  });

  /* ============ Numeracy 39: five contract types on one sidewalk job ============ */
  var CTYPES = ['Fixed price', 'Unit price', 'Cost-plus a fee', 'Time and materials', 'Time and materials with a cap'];
  var CSHORT = ['Fixed price', 'Unit price', 'Cost-plus', 'T&M', 'T&M with a cap'];
  var WHO = ['The contractor', 'The owner', 'The owner up to the cap, then the contractor for the part over it'];
  function contractJob(R, needOver) {
    var J = {};
    J.He = R.step(20, 200, 5); J.c = R.int(45, 70); J.r = R.step(75, 120, 5); J.Qe = R.int(10, 80); J.m = R.step(150, 260, 10); J.k = R.int(8, 20);
    J.Ha = Math.round(J.He * R.dec(1.05, 1.4, 2)); J.Qa = Math.round(J.Qe * R.dec(0.85, 1.25, 2) * 2) / 2; J.g = R.dec(1, 1.15, 2);
    J.estCost = J.He * J.c + J.Qe * J.m;
    J.AC = J.Ha * J.c + J.Qa * J.m;
    J.F = Math.round(J.estCost * (1 + J.k / 100) / 10) * 10;
    J.u = Math.round(J.F / J.Qe);
    J.TM = r2(J.Ha * J.r + J.Qa * J.m * (1 + J.k / 100));
    J.C = Math.round((J.He * J.r + J.Qe * J.m * (1 + J.k / 100)) * J.g / 100) * 100;
    J.paid = [J.F, r2(J.Qa * J.u), r2(J.AC * (1 + J.k / 100)), J.TM, Math.min(J.TM, J.C)];
    J.who = [0, 0, 1, 1, J.TM > J.C ? 2 : 1];
    return J;
  }
  function contractTerms(J, t) {
    return [
      'Fixed price: <b>' + dol(J.F) + '</b>, set at signing.',
      'Unit price: <b>' + dol(J.u) + ' per m³</b> of concrete placed, measured on site.',
      'Cost-plus: the actual cost on the receipts and time sheets, plus ' + an(J.k) + ' <b>' + J.k + '%</b> fee.',
      'Time and materials: <b>' + dol(J.r) + ' an hour</b> on the daily time sheets, plus concrete at cost with ' + an(J.k) + ' <b>' + J.k + '%</b> markup on the concrete only.',
      'Time and materials with a not-to-exceed cap of <b>' + dol(J.C) + '</b>: ' + dol(J.r) + ' an hour plus concrete at cost with ' + an(J.k) + ' ' + J.k + '% markup on the concrete only, but never more than the cap.'
    ][t];
  }
  function contractPaidSteps(J, t) {
    var mk = 1 + J.k / 100;
    return [
      ['Fixed price', 'The owner pays the price agreed at signing: ' + dol(J.F)],
      ['Unit price', 'Concrete actually placed × unit price = ' + n(J.Qa, 1) + ' × ' + dol(J.u) + ' = ' + dol(J.paid[1])],
      ['Cost-plus', 'Actual cost × (1 + ' + J.k + ' ÷ 100) = ' + dol(J.AC) + ' × ' + n(mk) + ' = ' + dol(J.paid[2])],
      ['Time and materials', 'Hours × rate + concrete × (1 + ' + J.k + ' ÷ 100) = ' + J.Ha + ' × ' + dol(J.r) + ' + ' + n(J.Qa, 1) + ' × ' + dol(J.m) + ' × ' + n(mk) + ' = ' + dol(J.TM)],
      ['Capped', 'The smaller of the bill (' + dol(J.TM) + ') and the cap (' + dol(J.C) + ') = ' + dol(J.paid[4])]
    ][t];
  }
  reg('numeracy-contract-type-cost', 'Who pays when the job runs over: five contract types', [2, 3], ['one-type', 'compare'], function (R, level, o) {
    var form = o.form || (level === 2 ? 'one-type' : R.pick(['one-type', 'compare'])), ask = form === 'one-type' ? R.pick(['pay', 'pay', 'profit', 'who']) : null;
    var J = contractJob(R, ask === 'who'), mk = 1 + J.k / 100;
    var acStep = ['Actual cost', J.Ha + ' h × ' + dol(J.c) + ' + ' + n(J.Qa, 1) + ' m³ × ' + dol(J.m) + ' = ' + dol(J.AC)];
    var intro = '<p>A contractor (fictional) is pricing a concrete sidewalk and curb. The estimate: <b>' + J.He + ' hours</b> of labour at the company\'s own labour cost of ' + dol(J.c) + ' an hour, and <b>' + J.Qe + ' m³</b> of concrete at ' + dol(J.m) + ' per m³. The company adds ' + J.k + '% for overhead and profit.</p>' +
      '<p>The job runs over: the crew works <b>' + J.Ha + ' hours</b> and places <b>' + n(J.Qa, 1) + ' m³</b> of concrete. All numbers are made up for practice.</p>';
    if (form === 'compare') {
      var rows = CSHORT.map(function (name, t) { return [name, $cell(J.paid[t]), $cell(J.paid[t] - J.AC)]; });
      var fb = [
        { cell: 0, value: J.paid[2], hint: 'Fixed price: the price was fixed at signing. The owner pays ' + dol(J.F) + ' and the contractor eats the overrun.' },
        { cell: 2, value: J.Qe * J.u, hint: 'Unit price pays for what was actually placed: ' + n(J.Qa, 1) + ' m³, not the ' + J.Qe + ' m³ in the take-off.' },
        { cell: 4, value: J.estCost * mk, hint: 'Cost-plus follows the receipts. Add the fee to the actual cost, not the estimate.' },
        { cell: 6, value: (J.Ha * J.r + J.Qa * J.m) * mk, hint: 'This clause marks up the concrete only. The hourly rate already includes overhead and profit.' },
        { cell: 8, value: J.TM, hint: 'Do not forget the cap. The owner never pays more than ' + dol(J.C) + '.' }
      ];
      CTYPES.forEach(function (_, t) { fb.push({ cell: 2 * t + 1, value: J.paid[t] - J.estCost, hint: 'Profit = what the owner pays − the actual cost (' + dol(J.AC) + '), not the estimated cost.' }); });
      return {
        type: 'table',
        prompt: intro + '<ul>' + CTYPES.map(function (_, t) { return '<li>' + contractTerms(J, t) + '</li>'; }).join('') + '</ul>' +
          '<p>For each contract type, find what the owner pays and the contractor\'s profit (paid − actual cost). Write a loss as a minus number.</p>',
        caption: 'One overrun, five contracts', head: ['Contract', 'Owner pays', 'Profit'], rows: rows,
        steps: [acStep].concat(CTYPES.map(function (_, t) { var s = contractPaidSteps(J, t); return [s[0], s[1] + ', profit ' + dol(J.paid[t]) + ' − ' + dol(J.AC) + ' = ' + dol(J.paid[t] - J.AC)]; })),
        answerText: CTYPES.map(function (name, t) { return name + ': owner pays ' + dol(J.paid[t]) + ', profit ' + dol(J.paid[t] - J.AC); }).join('. ') + '.',
        feedback: fb
      };
    }
    var t = R.int(0, 4), terms = '<p>The contract: ' + contractTerms(J, t) + '</p>';
    if (ask === 'who') {
      var fbw = [], ans = J.who[t];
      WHO.forEach(function (_, w) {
        if (w === ans) return;
        var why = [
          'Under a fixed price the owner pays the price set at signing. The contractor carried the risk of extra hours.',
          'Under a unit price the owner pays per m³ placed. Extra hours do not change the bill, so the contractor paid for them.',
          'Under cost-plus the owner pays every actual cost plus the fee, so the owner paid for the extra hours.',
          'Under time and materials every hour on the time sheet is billed, so the owner paid for the extra hours.',
          J.TM > J.C ? 'The bill (' + dol(J.TM) + ') went over the cap (' + dol(J.C) + '). The owner paid up to the cap and the contractor paid for the rest.' : 'The bill (' + dol(J.TM) + ') stayed under the cap (' + dol(J.C) + '), so the owner paid for all the extra hours.'
        ][t];
        fbw.push({ choice: w, hint: why });
      });
      return choice({ prompt: intro + terms + '<p>Who paid for the extra hours?</p>', legend: 'Who paid for the extra hours?', options: WHO, answer: ans,
        steps: [acStep, contractPaidSteps(J, t)], answerText: WHO[ans] + '.', feedback: fbw });
    }
    var paid = J.paid[t], pfb = [];
    if (ask === 'pay') {
      if (t === 0) pfb.push({ value: J.paid[2], hint: 'The price was fixed at signing. The owner pays ' + dol(J.F) + ' and the contractor eats the overrun.' }, { value: J.TM, hint: 'The price was fixed at signing. Hours do not change a fixed price.' });
      if (t === 1) pfb.push({ value: J.Qe * J.u, hint: 'Unit price pays for what was actually placed: ' + n(J.Qa, 1) + ' m³, not the take-off quantity.' }, { value: J.F, hint: 'This is a unit price contract, not a fixed price. Multiply the quantity placed by the unit price.' });
      if (t === 2) pfb.push({ value: J.estCost * mk, hint: 'Cost-plus follows the receipts. Add the fee to the actual cost, not the estimate.' }, { value: J.AC, hint: 'Add the ' + J.k + '% fee to the actual cost.' });
      if (t >= 3) pfb.push({ value: (J.Ha * J.r + J.Qa * J.m) * mk, hint: 'This clause marks up the concrete only. The hourly rate already includes overhead and profit.' },
        { value: J.Ha * J.c + J.Qa * J.m * mk, hint: 'Bill the hours at the charge-out rate, ' + dol(J.r) + ' an hour, not the company\'s own labour cost.' },
        { value: J.Ha * J.r + J.Qa * J.m, hint: 'Add the ' + J.k + '% markup to the concrete.' });
      if (t === 4) { pfb.push({ value: J.TM, hint: 'Do not forget the cap. The owner never pays more than ' + dol(J.C) + '.' }); pfb.push({ value: J.C, hint: 'The cap is a limit, not the bill. The owner pays the time and materials bill when it is under the cap.' }); }
      return money({ prompt: intro + terms + '<p>What does the owner pay?</p>', label: 'Owner pays', answer: paid, steps: [contractPaidSteps(J, t)], answerText: dol(paid), feedback: pfb });
    }
    return money({ prompt: intro + terms + '<p>What is the contractor\'s profit, paid − actual cost? Write a loss as a minus number.</p>', label: 'Contractor profit', answer: paid - J.AC,
      steps: [acStep, contractPaidSteps(J, t), ['Profit = paid − actual cost.', dol(paid) + ' − ' + dol(J.AC) + ' = ' + dol(paid - J.AC)]],
      answerText: dol(paid - J.AC) + (paid < J.AC ? ' (a loss)' : ''),
      feedback: [{ value: paid - J.estCost, hint: 'Profit is measured against the actual cost (' + dol(J.AC) + '), not the estimated cost.' }, { value: J.AC - paid, hint: 'Paid − actual cost. Check the sign: a loss is a minus number.' }, { value: paid, hint: 'That is what the owner pays. Take off the actual cost.' }] });
  });

  /* ============ Numeracy 40: a dollar value on job risks ============ */
  var RISKS = ['Rain floods the excavation and it has to be pumped out', 'The rebar delivery is late and the crew waits', 'A form panel blows out during the pour', 'The inspector asks for changes to the footing steel',
    'The excavator hits a large boulder', 'The pump truck breaks down on pour day', 'Groundwater seeps into the footing trench', 'A crew member is off sick for three days'];
  var OPPS = ['Order the rebar early for a supplier discount', 'Reuse the wall forms from the last job', 'Finish a day early and return the rental forms sooner'];
  reg('numeracy-risk-allowance', 'Expected cost of risks and a risk allowance', [2, 3], null, function (R, level) {
    var nr = level === 2 ? R.int(3, 5) : R.int(3, 4);
    var risks = R.sample(RISKS, nr).map(function (name) { var p = R.step(5, 60, 5), c = R.step(100, 6000, 50); return { name: name, p: p, c: c, ev: p * c / 100 }; });
    var opp = null;
    if (level === 3) { var op = R.step(10, 60, 5), s = R.step(100, 1500, 50); opp = { name: R.pick(OPPS), p: op, c: -s, ev: -op * s / 100 }; }
    var all = opp ? risks.concat([opp]) : risks, A = sum(all.map(function (x) { return x.ev; }));
    var rows = all.map(function (x) { return [esc(x.name) + (x.c < 0 ? ' (opportunity)' : ''), x.p + '%', x.c < 0 ? 'saves ' + dol(-x.c) : dol(x.c)]; });
    var intro = '<p>Lakeview Concrete Forming (fictional) is pricing a basement foundation. Its risk register has these entries (chances and costs are the estimator\'s own judgement):</p>' +
      tbl(['Entry', 'Chance', 'Cost if it happens'], rows);
    var st = all.map(function (x) { return [x.name, x.p + ' ÷ 100 × ' + dol(Math.abs(x.c)) + ' = ' + dol(Math.abs(x.ev)) + (x.c < 0 ? ', entered as −' + dol(-x.ev) : '')]; });
    st.push(['Allowance = the sum' + (opp ? ', with the opportunity subtracted' : '') + '.', all.map(function (x) { return dol(x.ev); }).join(' + ').replace(/\+ −/g, '− ') + ' = ' + dol(A)]);
    var fbA = [
      { value: sum(all.map(function (x) { return x.p * x.c; })), hint: 'Change each percent to a decimal first: 30% is 0.30. Your answer is 100 times too big.' },
      { value: sum(risks.map(function (x) { return x.c; })) + (opp ? opp.c : 0), hint: 'You added the full costs as if every risk will happen. Weight each cost by its chance.' },
      { value: A / all.length, hint: 'That is the average. The allowance is the sum of the expected costs.' }
    ];
    if (opp) fbA.push({ value: A - 2 * opp.ev, hint: 'An opportunity saves money, so its expected value is subtracted, not added.' });
    all.forEach(function (x) { fbA.push({ value: A - x.ev, hint: 'Check you included every entry. Did you leave out ‘' + x.name + '’?' }); });
    if (level === 2) return money({ prompt: intro + '<p>Find the risk allowance: the sum of chance × cost for every risk.</p>', label: 'Risk allowance', answer: A, steps: st, answerText: dol(A), feedback: fbA });
    var sub = R.step(5000, 60000, 500), c = 5, flat = sub * c / 100, diff = flat - A, ask = R.pick(['allowance', 'diff', 'choice']);
    var intro3 = intro + '<p>The job subtotal is ' + dol(sub) + '. The company usually adds a flat ' + c + '% contingency.</p>';
    st.push(['Flat contingency = subtotal × ' + c + ' ÷ 100.', dol(sub) + ' × ' + c + ' ÷ 100 = ' + dol(flat)]);
    st.push(['Difference = flat − allowance.', dol(flat) + ' − ' + dol(A) + ' = ' + dol(diff)]);
    if (Math.abs(diff) < 1) diff = 0;
    if (ask === 'allowance') return money({ prompt: intro3 + '<p>Find the risk allowance (chance × cost for each entry, with the opportunity subtracted).</p>', label: 'Risk allowance', answer: A, steps: st, answerText: dol(A), feedback: fbA });
    if (ask === 'diff') return money({ prompt: intro3 + '<p>Find the flat contingency minus the risk allowance. Write a shortfall as a minus number.</p>', label: 'Flat − allowance', answer: diff, steps: st, answerText: dol(diff),
      feedback: [{ value: A - flat, hint: 'Flat contingency − allowance. Check the order and the sign.' }, { value: flat - (A - 2 * opp.ev), hint: 'Subtract the opportunity in the allowance, do not add it.' }, { value: flat, hint: 'Take the risk allowance off the flat contingency.' }] });
    var covers = flat >= A;
    return choice({ prompt: intro3 + '<p>Does the flat ' + c + '% contingency cover the expected cost of the listed risks?</p>', legend: 'Does the flat contingency cover the risks?',
      options: ['Yes, the flat contingency covers it', 'No, it falls short'], answer: covers ? 0 : 1, steps: st,
      answerText: (covers ? 'Yes' : 'No') + '. Flat ' + dol(flat) + ', allowance ' + dol(A) + '.',
      feedback: [{ choice: covers ? 1 : 0, hint: 'Compare the flat contingency (' + dol(flat) + ') with the risk allowance (' + dol(A) + '). The allowance is the better supported number, because it is built from the listed risks.' }] });
  });

  /* numeracy-budget-buildup: packages + contingency = the crew's budget, + reserve = the total the company holds */
  var PKGS = ['Excavation', 'Footings', 'Foundation walls', 'Damp-proofing', 'Drain tile', 'Backfill', 'Slab on grade', 'Form rental'];
  reg('numeracy-budget-buildup', 'Build up a budget: contingency and reserve', [2, 3], null, function (R, level) {
    var pk = R.sample(PKGS.map(function (_, i) { return i; }), R.int(3, level === 2 ? 4 : 6)).sort(function (a, b) { return a - b; }).map(function (i) { return { name: PKGS[i], v: R.step(500, 15000, 50) }; });
    var c = R.int(5, 15), res = R.int(3, 10), S = sum(pk.map(function (x) { return x.v; })), B = Math.round(S * (1 + c / 100)), T = Math.round(B * (1 + res / 100));
    var ask = level === 2 ? 'budget' : R.pick(['budget', 'total']);
    var st = [['Subtotal = the work packages added.', pk.map(function (x) { return dol(x.v); }).join(' + ') + ' = ' + dol(S)],
      ['Crew budget = subtotal × (1 + ' + c + ' ÷ 100), to the dollar.', dol(S) + ' × ' + n(1 + c / 100) + ' = ' + dol(B)]];
    if (ask === 'total') st.push(['Total with reserve = crew budget × (1 + ' + res + ' ÷ 100), to the dollar.', dol(B) + ' × ' + n(1 + res / 100) + ' = ' + dol(T)]);
    var fb = [{ value: Math.round(S * (1 + (c + res) / 100)), hint: 'Close, but each percent has a different base here. Contingency is on the subtotal, and the reserve is on the crew budget.' }];
    if (ask === 'budget') {
      fb.push({ value: T, hint: 'The crew is measured against the budget without the reserve. The reserve is held by the company for surprises nobody could list.' });
      pk.forEach(function (x) { fb.push({ value: S + x.v * c / 100, hint: 'Contingency goes on the whole subtotal, not on one line.' }); });
      fb.push({ value: S, hint: 'Add the ' + c + '% contingency to the subtotal.' });
    } else {
      fb.push({ value: Math.round(S * (1 + res / 100)), hint: 'Add the contingency first. The reserve goes on top of the crew budget.' }, { value: B, hint: 'That is the crew budget. The company also holds ' + an(res) + ' ' + res + '% reserve on top.' });
    }
    return money({
      prompt: '<p>Lakeview Concrete Forming (fictional) is building the budget for a basement foundation. The work packages are:</p>' + tbl(['Work package', 'Cost'], pk.map(function (x) { return [x.name, dol(x.v)]; })) +
        '<p>On this job the company adds <b>' + c + '% contingency</b> for the listed risks. Subtotal + contingency is the budget the crew is measured against. On top, the company holds ' + an(res) + ' <b>' + res + '% reserve</b> on the crew budget for surprises nobody could list.</p>' +
        '<p>' + (ask === 'budget' ? 'Find the crew budget, to the dollar.' : 'Find the total the company holds, crew budget plus reserve, to the dollar.') + '</p>',
      label: ask === 'budget' ? 'Crew budget' : 'Total with reserve', answer: ask === 'budget' ? B : T, steps: st, answerText: dol(ask === 'budget' ? B : T), feedback: fb
    });
  });

  /* numeracy-pay-to-reduce-risk: expected cost before and after a response */
  var STANDBY = [['rent a standby pump for the pour week', 'the main pump breaks down and the pour has to be redone'], ['rent a standby generator for the heated slab', 'the power fails and the slab freezes'],
    ['keep a spare welding machine on site', 'the machine fails and the crew loses the crane booking']];
  var REDUCE = [['pay for a second soil test before digging', 'the footings have to be redesigned after digging'], ['add a tarp and heater crew for the cold week', 'frozen concrete has to be torn out'],
    ['hire a locator to mark buried services', 'the excavator cuts a buried line'], ['pay the supplier to deliver the trusses a week early', 'a late delivery stops the framing crew']];
  reg('numeracy-pay-to-reduce-risk', 'Pay to reduce a risk, or risk it?', [2, 3], ['standby', 'reduce'], function (R, level, o) {
    var form = o.form || (level === 2 ? 'standby' : 'reduce'), sc = R.pick(form === 'standby' ? STANDBY : REDUCE), p, F, A, p2, before, after, t = 0;
    do { p = R.step(10, 80, 5); F = R.step(500, 20000, 250); A = R.step(100, 5000, 50); p2 = form === 'standby' ? 0 : R.step(0, Math.min(30, p - 5), 5); before = p * F / 100; after = A + p2 * F / 100; } while (Math.abs(before - after) < 1 && ++t < 50);
    var worth = after < before, ask = R.pick(level === 2 ? ['before', 'after', 'choice'] : ['after', 'choice', 'choice']);
    var intro = '<p>A foreman can <b>' + sc[0] + '</b> for <b>' + dol(A) + '</b>. If nothing is done, there is ' + an(p) + ' <b>' + p + '%</b> chance that ' + sc[1] + ', which would cost <b>' + dol(F) + '</b>.' +
      (form === 'standby' ? ' With the standby in place, that cost is avoided.' : ' With the response, the chance drops to <b>' + p2 + '%</b>.') + ' (The chances and costs are this job\'s own estimates.)</p>';
    var st = [['Expected cost if you risk it = chance × cost.', p + ' ÷ 100 × ' + dol(F) + ' = ' + dol(before)],
      ['Expected cost with the response = response cost + new chance × cost.', dol(A) + ' + ' + p2 + ' ÷ 100 × ' + dol(F) + ' = ' + dol(after)],
      ['Compare.', worth ? dol(after) + ' is less than ' + dol(before) + ': pay for the response.' : dol(after) + ' is more than ' + dol(before) + ': on average, risk it.']];
    if (!worth && F > 5 * A) st.push(['Think about the bad day.', 'The average favours risking it, but ' + dol(F) + ' is more than 5 times the response cost. Ask whether the business could survive the bad day.']);
    if (ask === 'before') return money({ prompt: intro + '<p>What is the expected cost if the foreman risks it?</p>', label: 'Expected cost, risk it', answer: before, steps: st.slice(0, 1), answerText: dol(before),
      feedback: [{ value: p * F, hint: 'Change ' + p + '% to ' + n(p / 100) + ' first. Your answer is 100 times too big.' }, { value: F, hint: 'Weight the cost by its chance: it only happens ' + p + '% of the time.' }] });
    if (ask === 'after') return money({ prompt: intro + '<p>What is the expected cost if the foreman pays for the response?</p>', label: 'Expected cost with the response', answer: after, steps: st.slice(0, 2), answerText: dol(after),
      feedback: [{ value: p2 * F / 100, hint: 'Add the response cost, ' + dol(A) + '. You pay it for sure.' }, { value: A + p2 * F, hint: 'Change ' + p2 + '% to a decimal first.' }, { value: A + before, hint: 'Use the new chance, ' + p2 + '%, after the response.' }] });
    var fb = [{ choice: worth ? 1 : 0, hint: 'Compare the expected costs: ' + dol(after) + ' with the response, ' + dol(before) + ' if you risk it.' }];
    if (!worth && A < F) fb.push({ choice: 0, hint: 'Compare the response cost with the expected cost, ' + p + '% × ' + dol(F) + ' = ' + dol(before) + ', not with the full ' + dol(F) + '.' });
    if (!worth && F > 5 * A) fb.push({ choice: 0, hint: 'The average favours risking it, but ask whether the business could survive the bad day.' });
    return choice({ prompt: intro + '<p>On expected cost alone, what should the foreman do?</p>', legend: 'Pay for the response or risk it?', options: ['Pay for the response', 'Risk it'], answer: worth ? 0 : 1,
      steps: st, answerText: (worth ? 'Pay for the response' : 'Risk it, on average') + '. ' + dol(after) + ' with the response, ' + dol(before) + ' without.', feedback: fb });
  });

  /* numeracy-contingency-drawdown: contingency left and percent used, against percent complete */
  var DRAWS = ['Pumping out the excavation after rain', 'Extra rebar the inspector asked for', 'A form panel repair', 'Standby time waiting for the pump truck', 'Hauling away a boulder', 'Extra gravel under a soft spot'];
  reg('numeracy-contingency-drawdown', 'Watch the contingency', [2, 3], null, function (R, level) {
    var sub, c, C, draws, used, comp, pu, t = 0;
    do {
      sub = R.step(10000, 80000, 1000); c = R.int(5, 12); C = sub * c / 100;
      draws = R.sample(DRAWS, R.int(2, 5)).map(function (name) { return { name: name, v: R.step(100, 2500, 50) }; });
      used = sum(draws.map(function (x) { return x.v; })); comp = R.step(20, 90, 5); pu = used / C * 100;
    } while ((used >= C || Math.abs(pu - comp) < 1) && ++t < 200);
    var left = C - used, warn = pu > comp, ask = level === 2 ? R.pick(['left', 'pct']) : R.pick(['pct', 'choice', 'choice']);
    var intro = '<p>Lakeview Concrete Forming (fictional) set ' + an(c) + ' <b>' + c + '%</b> contingency on a job subtotal of <b>' + dol(sub) + '</b>. So far the foreman has drawn on it for:</p>' +
      tbl(['Draw', 'Amount'], draws.map(function (x) { return [x.name, dol(x.v)]; })) + '<p>The job is <b>' + comp + '% complete</b>.</p>';
    var st = [['Contingency = subtotal × ' + c + ' ÷ 100.', dol(sub) + ' × ' + c + ' ÷ 100 = ' + dol(C)], ['Used = the draws added.', draws.map(function (x) { return dol(x.v); }).join(' + ') + ' = ' + dol(used)],
      ['Left = contingency − used.', dol(C) + ' − ' + dol(used) + ' = ' + dol(left)], ['Percent used = used ÷ contingency × 100.', dol(used) + ' ÷ ' + dol(C) + ' × 100 = ' + pct(pu)],
      ['Compare with percent complete.', pct(pu) + (warn ? ' used is more than ' : ' used is not more than ') + comp + '% complete' + (warn ? ': warn the boss.' : ': on track.')]];
    if (ask === 'left') return money({ prompt: intro + '<p>How much contingency is left?</p>', label: 'Contingency left', answer: left, steps: st.slice(0, 3), answerText: dol(left),
      feedback: [{ value: sub - used, hint: 'Take the draws off the contingency (' + dol(C) + '), not off the whole subtotal.' }, { value: C, hint: 'Take the draws off the contingency.' }] });
    if (ask === 'pct') return percent({ prompt: intro + '<p>What percent of the contingency has been used? One decimal place.</p>', label: 'Percent used', answer: pu, steps: st.slice(0, 4), answerText: pct1(pu),
      feedback: [{ value: used / sub * 100, hint: 'Divide by the contingency (' + dol(C) + '), not by the subtotal.' }, { value: left / C * 100, hint: 'That is the percent left. The question asks for the percent used.' }] });
    return choice({ prompt: intro + '<p>Should the foreman warn the boss?</p>', legend: 'Warn the boss or on track?', options: ['Warn the boss: contingency is being used faster than the work is done', 'On track: keep watching'], answer: warn ? 0 : 1,
      steps: st, answerText: (warn ? 'Warn the boss' : 'On track') + ': ' + pct(pu) + ' of the contingency used at ' + comp + '% complete.',
      feedback: [{ choice: warn ? 1 : 0, hint: warn ? pct(pu) + ' of the contingency is gone, but only ' + comp + '% of the job is done. Used is running ahead of complete.' : 'Only ' + pct(pu) + ' is used at ' + comp + '% complete. Warn when used runs ahead of complete, not below it.' }] });
  });

  /* ============ Numeracy 41: how much progress can you claim ============ */
  var MILESTONES = [
    { co: 'Quorvale Mechanical', what: 'a run of pipe spools', ms: ['Cut', 'Fit', 'Weld', 'Test', 'Paint'] },
    { co: 'Coastline Steel Works', what: 'a stair and landing', ms: ['Cut and drill', 'Fit up', 'Weld', 'Grind and prime', 'Install'] },
    { co: 'Northshore Pipe and Steel', what: 'a pipe rack', ms: ['Cut', 'Fit', 'Weld', 'Inspect'] }
  ];
  function weights(R, k) {
    var w, t = 0;
    do { w = []; for (var i = 0; i < k; i++) w.push(R.step(10, 40, 5)); } while (sum(w) !== 100 && ++t < 500);
    if (sum(w) !== 100) { w = []; for (var j = 0; j < k - 1; j++) w.push(Math.floor(100 / k / 5) * 5); w.push(100 - sum(w)); }
    return w;
  }
  reg('numeracy-progress-method', 'How much progress can you claim?', [2], null, function (R) {
    var isH = R.chance(0.35), method = R.pick(['0/100', '50/50', 'weighted', 'units', 'percent']), f = isH ? function (v) { return n(v, 1) + ' h'; } : dol;
    var budget, earned, prompt, st, fb = [], unitSpec = isH ? hours : money;
    if (method === '0/100' || method === '50/50') {
      budget = isH ? R.int(10, 200) : R.step(1000, 20000, 100);
      var status = R.pick(['started', 'started', 'finished', 'not started']);
      earned = status === 'finished' ? budget : status === 'not started' ? 0 : method === '50/50' ? budget / 2 : 0;
      prompt = '<p>Quorvale Mechanical (fictional) claims progress on a ' + (method === '0/100' ? 'small task that fits inside one week' : 'two-week task') + ' with the <b>' + method + '</b> rule: ' +
        (method === '0/100' ? 'nothing until it is finished, then 100%.' : '50% when it starts, the other 50% when it finishes.') + ' The task\'s budget is <b>' + f(budget) + '</b>.</p>' +
        '<p>Status today: <b>' + (status === 'started' ? 'started, about two-thirds done' : status) + '</b>. How much progress can be claimed?</p>';
      st = [['Rule ' + method + '.', method === '0/100' ? '0 until finished, the full budget when finished.' : 'Half when started, the full budget when finished.'], ['Status: ' + status + '.', f(earned)]];
      if (status === 'started' && method === '0/100') fb.push({ value: budget / 2, hint: 'Under 0/100 there is no half credit. Nothing is claimed until the task is finished.' }, { value: budget * 2 / 3, hint: 'Under 0/100 a task is claimed only when it is finished, however far along it looks.' });
      if (status === 'started' && method === '50/50') fb.push({ value: budget * 2 / 3, hint: 'Under 50/50 a started task earns exactly half, however far along it looks.' }, { value: 0, hint: 'Under 50/50 the first half is claimed when the task starts.' });
    } else if (method === 'weighted') {
      var M = R.pick(MILESTONES), w = M.co === 'Quorvale Mechanical' ? [10, 20, 40, 15, 15] : weights(R, M.ms.length), done = R.int(1, M.ms.length - 1);
      budget = isH ? 20 * R.int(1, 10) : R.step(1000, 20000, 100);
      var wd = sum(w.slice(0, done)); earned = budget * wd / 100;
      prompt = '<p>' + M.co + ' (fictional) claims progress on ' + M.what + ' with weighted milestones the company sets:</p>' +
        tbl(['Milestone', 'Weight', 'Status'], M.ms.map(function (m, i) { return [m, w[i] + '%', i < done ? 'done' : i === done ? 'in progress' : 'not started']; })) +
        '<p>The budget is <b>' + f(budget) + '</b>. How much progress can be claimed?</p>';
      st = [['Add the weights of the milestones that are done.', w.slice(0, done).join(' + ') + ' = ' + wd + '%'], ['Earned = budget × weights done ÷ 100.', f(budget) + ' × ' + wd + ' ÷ 100 = ' + f(earned)]];
      fb.push({ value: budget * (wd + w[done]) / 100, hint: 'The ' + M.ms[done] + ' milestone is still in progress. A milestone counts only when it is done.' }, { value: budget * done / M.ms.length, hint: 'Use the weights, not a count of milestones. Each milestone has its own weight.' });
    } else if (method === 'units') {
      var N = R.int(6, 20), nd_ = R.int(1, N - 1), per = isH ? R.int(4, 12) : R.step(200, 1500, 50), guess = R.step(20, 90, 10);
      if (Math.abs(guess - nd_ / N * 100) < 5) guess = guess > 50 ? guess - 20 : guess + 20;
      budget = N * per; earned = nd_ * per;
      prompt = '<p>Northshore Pipe and Steel (fictional) is building <b>' + N + ' identical spools</b> with a budget of ' + f(budget) + ' (' + f(per) + ' each). Progress is claimed by <b>units complete</b>.</p>' +
        '<p>Today ' + nd_ + ' spools are finished and tested. The foreman says the work is "about ' + guess + '% done". How much progress can be claimed?</p>';
      st = [['Units complete.', nd_ + ' of ' + N], ['Earned = budget × units done ÷ total units.', f(budget) + ' × ' + nd_ + ' ÷ ' + N + ' = ' + f(earned)]];
      fb.push({ value: budget * guess / 100, hint: 'The method is units complete. Count the finished spools, not the foreman\'s guess.' }, { value: nd_, hint: 'That is the number of spools. Change it to ' + (isH ? 'hours' : 'dollars') + ': units done × ' + f(per) + '.' });
    } else {
      var pc = R.step(10, 90, 5);
      budget = isH ? 20 * R.int(1, 10) : R.step(1000, 20000, 100); earned = budget * pc / 100;
      prompt = '<p>A foreman at Cedar Flats Builders (fictional) reports a framing task as <b>' + pc + '% complete</b>. The company accepts a foreman\'s percent on this task, and the superintendent will check it on the walk-through. The budget is <b>' + f(budget) + '</b>. How much progress can be claimed?</p>';
      st = [['Earned = budget × percent ÷ 100.', f(budget) + ' × ' + pc + ' ÷ 100 = ' + f(earned)], ['A warning.', 'A foreman\'s percent is the weakest method. It needs a check.']];
      fb.push({ value: budget * pc, hint: 'Change ' + pc + '% to ' + n(pc / 100) + ' first.' });
    }
    var it = { prompt: prompt, label: 'Progress claimed', answer: earned, tol: isH || earned === 0 ? 0.5 : 1, steps: st, answerText: f(earned), feedback: fb };
    return isH ? hours(Object.assign(it, { dp: 1 })) : money(it);
  });

  /* numeracy-apportioned-effort: inspection earns a share of the welding it checks */
  reg('numeracy-apportioned-effort', 'Earned value for inspection hours', [2], null, function (R) {
    var bac = R.step(4000, 40000, 500), ev = R.step(2000, Math.min(30000, bac - 500), 100), sh = R.int(5, 15), ans = sh / 100 * ev, ib = sh / 100 * bac;
    return money({
      prompt: '<p>Coastline Steel Works (fictional) budgets weld inspection at <b>' + sh + '%</b> of the welding it checks (the company\'s own rule). The welding budget is <b>' + dol(bac) + '</b>, so the inspection budget is ' + dol(ib) + '.</p>' +
        '<p>So far the welding has earned <b>' + dol(ev) + '</b>. How much earned value can the inspection claim?</p>',
      label: 'Inspection earned value', answer: ans,
      steps: [['Inspection earns its share of the welding progress.', sh + ' ÷ 100 × ' + dol(ev) + ' = ' + dol(ans)]],
      answerText: dol(ans),
      feedback: [{ value: ib, hint: 'That is the whole inspection budget. Inspection earns its share of the welding actually done: ' + sh + '% of ' + dol(ev) + '.' }, { value: sh * ev, hint: 'Change ' + sh + '% to ' + n(sh / 100) + ' first.' }, { value: ev, hint: 'Take ' + sh + '% of the welding earned value.' }]
    });
  });

  /* numeracy-cost-code-hours: add a week of time sheets by cost code */
  var CODESETS = [
    { co: 'Quorvale Mechanical', codes: [['210', 'Underground drain'], ['220', 'Water lines'], ['230', 'Vents'], ['240', 'Fixtures'], ['250', 'Testing']] },
    { co: 'Coastline Steel Works', codes: [['310', 'Cut and fit'], ['320', 'Weld'], ['330', 'Grind and prime'], ['340', 'Site install'], ['350', 'Inspection']] },
    { co: 'Cedar Flats Builders', codes: [['410', 'Wall framing'], ['420', 'Roof framing'], ['430', 'Sheathing'], ['440', 'Windows and doors'], ['450', 'Cleanup']] }
  ];
  var WORKERS = ['Dana', 'Ravi', 'Jesse', 'Marie', 'Tom', 'Leah'], DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  reg('numeracy-cost-code-hours', 'Total a time sheet by cost code', [1, 2], null, function (R, level) {
    var cs = R.pick(CODESETS), codes = R.sample(cs.codes.map(function (_, i) { return i; }), R.int(3, level === 1 ? 3 : 4)).sort(function (a, b) { return a - b; }).map(function (i) { return cs.codes[i]; });
    var ws, lines, tot, byW, tries = 0;
    do {
    ws = R.sample(WORKERS, R.int(2, 3)); lines = []; tot = codes.map(function () { return 0; }); byW = {};
    ws.forEach(function (w) {
      var grid = {}; byW[w] = codes.map(function () { return 0; });
      DAYS.forEach(function (d, di) {
        var c1 = R.int(0, codes.length - 1), split = R.chance(0.5), a = split ? R.int(1, 7) : 8;
        grid[c1] = grid[c1] || [0, 0, 0, 0, 0]; grid[c1][di] += a;
        if (split) { var c2 = (c1 + R.int(1, codes.length - 1)) % codes.length; grid[c2] = grid[c2] || [0, 0, 0, 0, 0]; grid[c2][di] += 8 - a; }
      });
      Object.keys(grid).sort().forEach(function (k) { var hrs = grid[k], s = sum(hrs); tot[+k] += s; byW[w][+k] += s; lines.push([w, codes[+k][0], hrs]); });
    });
    } while (tot.some(function (h) { return h === 0; }) && ++tries < 100);
    var bud = tot.map(function (h) { return Math.max(4, Math.round(h * R.dec(0.7, 1.4, 2))); });
    var rows = codes.map(function (c, i) { var r = [c[0] + ' ' + c[1], String(bud[i]), { answer: tot[i], dp: 0, tol: 0, unit: 'h', units: ['h'] }]; if (level === 2) r.push(pcell(tot[i] / bud[i] * 100)); return r; });
    var fb = [];
    codes.forEach(function (c, i) {
      var cell = level === 2 ? 2 * i : i;
      ws.forEach(function (w) { if (byW[w][i] > 0 && byW[w][i] < tot[i]) fb.push({ cell: cell, value: tot[i] - byW[w][i], hint: 'Code ' + c[0] + ': you missed ' + w + '\'s row. Add every worker\'s hours on this code.' }); });
      ws.forEach(function (w) { var wt = sum(byW[w]); fb.push({ cell: cell, value: wt, hint: 'That is ' + w + '\'s total for the week. Add the hours per cost code, across all workers.' }); });
      if (level === 2) fb.push({ cell: cell + 1, value: bud[i] / tot[i] * 100, hint: 'Code ' + c[0] + ': divide the hours used by the budgeted hours, not the other way round.' });
    });
    return {
      type: 'table',
      prompt: '<p>' + cs.co + ' (fictional) books every hour to a cost code from the job\'s work breakdown. Here is the crew\'s time sheet for the week:</p>' +
        tbl(['Worker', 'Code'].concat(DAYS.map(function (d) { return d.charAt(0); })), lines.map(function (l) { return [l[0], l[1]].concat(l[2].map(function (h) { return h ? String(h) : '–'; })); })) +
        '<p>Total the hours for each cost code' + (level === 2 ? ', and find each code\'s hours as a percent of its budgeted hours (one decimal place)' : '') + '.</p>',
      caption: 'Hours by cost code', head: ['Code', 'Budget (h)', 'Used (h)'].concat(level === 2 ? ['% of budget'] : []), rows: rows,
      steps: codes.map(function (c, i) {
        var parts = lines.filter(function (l) { return l[1] === c[0]; }).map(function (l) { return l[0] + ' (' + l[2].filter(Boolean).join(' + ') + ')'; });
        return [c[0] + ' ' + c[1], parts.join(' + ') + ' = ' + tot[i] + ' h' + (level === 2 ? ', and ' + tot[i] + ' ÷ ' + bud[i] + ' × 100 = ' + pct(tot[i] / bud[i] * 100) : '')];
      }),
      answerText: codes.map(function (c, i) { return c[0] + ': ' + tot[i] + ' h' + (level === 2 ? ' (' + pct1(tot[i] / bud[i] * 100) + ')' : ''); }).join(', '),
      feedback: fb
    };
  });

  /* numeracy-ev-hours: earned value in labour hours */
  reg('numeracy-ev-hours', 'Earned value in labour hours', [2, 3], null, function (R, level) {
    var N, hpu, pl, dn, ah, t = 0;
    do { N = R.int(6, 20); hpu = R.int(4, 12); pl = R.int(2, N); dn = Math.max(1, Math.min(N, pl + R.int(-3, 2))); ah = Math.round(dn * hpu * R.dec(0.8, 1.3, 2)); } while ((ah === dn * hpu || dn === pl) && ++t < 50);
    var EV = dn * hpu, PV = pl * hpu, cpi = EV / ah, spi = EV / PV, BAC = N * hpu, fc = BAC / cpi;
    var ask = level === 2 ? R.pick(['ev', 'cpi', 'spi']) : R.pick(['cpi', 'fc', 'fc']);
    var intro = '<p>Quorvale Mechanical (fictional) is installing <b>' + N + ' identical pump skids</b>, budgeted at <b>' + hpu + ' labour hours each</b>. The schedule says ' + pl + ' should be done by now. The crew has finished <b>' + dn + '</b> and booked <b>' + ah + ' hours</b> so far.</p>';
    var st = [['EV(h) = units done × hours per unit.', dn + ' × ' + hpu + ' = ' + EV + ' h'], ['PV(h) = units planned × hours per unit.', pl + ' × ' + hpu + ' = ' + PV + ' h'],
      ['CPI = EV(h) ÷ actual hours.', EV + ' ÷ ' + ah + ' = ' + nd(cpi, 3)], ['SPI = EV(h) ÷ PV(h).', EV + ' ÷ ' + PV + ' = ' + nd(spi, 3)],
      ['Forecast hours = budget hours ÷ CPI.', N + ' × ' + hpu + ' = ' + BAC + ' h, and ' + BAC + ' ÷ ' + nd(cpi, 3) + ' = ' + n(fc, 1) + ' h']];
    if (ask === 'ev') return hours({ prompt: intro + '<p>What is the earned value in hours, EV(h)?</p>', label: 'EV in hours', answer: EV, steps: st.slice(0, 1), answerText: EV + ' h',
      feedback: [{ value: dn, hint: 'That is units. Change it to hours: units done × ' + hpu + ' h.' }, { value: PV, hint: 'That is the planned value. Earned value uses the units actually done.' }, { value: ah, hint: 'That is the actual hours. Earned value is the budget for the work done.' }] });
    if (ask === 'cpi' || ask === 'spi') {
      var isC = ask === 'cpi', v = isC ? cpi : spi;
      return plain({ prompt: intro + '<p>Find the ' + (isC ? 'cost performance index, CPI = EV(h) ÷ actual hours' : 'schedule performance index, SPI = EV(h) ÷ PV(h)') + ', to 2 decimal places.</p>', label: isC ? 'CPI' : 'SPI', answer: v, dp: 2, tol: 0.01,
        steps: isC ? [st[0], st[2]] : [st[0], st[1], st[3]], answerText: fmt(v, 2),
        feedback: isC ? [{ value: ah / EV, hint: 'Upside down: CPI = EV ÷ actual. A CPI over 1 should be good news.' }, { value: dn / ah, hint: 'Change units done to hours first: ' + dn + ' × ' + hpu + ' = ' + EV + ' h.' }]
          : [{ value: PV / EV, hint: 'Upside down: SPI = EV ÷ PV.' }, { value: EV / ah, hint: 'That is the CPI. The SPI compares with the plan, PV.' }] });
    }
    return hours({ prompt: intro + '<p>If the crew keeps working at this rate, how many hours will the whole job take? Forecast = (units × hours per unit) ÷ CPI, using the CPI straight from the calculator. Round to the nearest hour.</p>',
      label: 'Forecast hours', answer: fc, tol: 1, accept: Math.abs(BAC / rnd(cpi, 2) - fc) > 1 ? [{ value: BAC / rnd(cpi, 2), tol: 1, note: 'You used the CPI rounded to 2 decimal places. That is close enough here. The CPI straight from the calculator gives ' + n(fc, 1) + ' h.' }] : undefined, steps: st.slice(0, 1).concat([st[2], st[4]]), answerText: n(fc, 1) + ' h, about ' + Math.round(fc) + ' h',
      feedback: [{ value: BAC * cpi, hint: 'Divide by the CPI. A poor CPI must raise the forecast.' }, { value: N / cpi, hint: 'Use the budget in hours, ' + N + ' × ' + hpu + ' = ' + BAC + ' h, not the number of units.' }, { value: BAC, hint: 'That is the budget. Divide it by the CPI to forecast.' }] });
  });

  /* Accept the route with the CPI rounded to 2 decimal places, with a note, when it lands more than the item's tolerance away. */
  function accept(it, alt, exact) {
    if (Math.abs(r2(alt) - r2(exact)) > (it.tol || 0)) it.accept = [{ value: r2(alt), tol: 1, note: 'You used the CPI rounded to 2 decimal places. That is close enough here. The CPI straight from the calculator gives ' + dol(exact) + '.' }];
    return it;
  }

  /* ============ Numeracy 29 append ============ */
  /* numeracy-ev-indices: PV, EV, AC, variances, indexes, EAC and VAC, as in lesson 29 Part B */
  var EVUNITS = [['Coastline Steel Works', 'handrail sections', 'section'], ['Northshore Pipe and Steel', 'pipe spools', 'spool'], ['Cedar Flats Builders', 'wall panels', 'panel'], ['Riverbend Decks', 'deck sections', 'section']];
  reg('numeracy-ev-indices', 'Earned value: variances, indexes and forecast', [2, 3], null, function (R, level) {
    var j = R.pick(EVUNITS), N, ub, pl, dn, AC, EV, PV, t = 0;
    do { N = R.int(6, 20); ub = R.step(200, 2000, 50); pl = R.int(2, N); dn = Math.max(1, Math.min(N, pl + R.int(-3, 2))); EV = dn * ub; PV = pl * ub; AC = Math.round(EV * R.dec(0.8, 1.25, 2) / 10) * 10; } while ((AC === EV || dn === pl) && ++t < 100);
    var BAC = N * ub, CV = EV - AC, SV = EV - PV, cpi = EV / AC, spi = EV / PV, EAC = BAC / cpi, VAC = BAC - EAC;
    var ask = level === 2 ? R.pick(['PV', 'EV', 'CV', 'SV', 'CPI', 'SPI', 'cost', 'sched']) : R.pick(['CPI', 'EAC', 'EAC', 'VAC', 'cost', 'sched']);
    var intro = '<p>' + j[0] + ' (fictional) is building <b>' + N + ' ' + j[1] + '</b> with a budget of <b>' + dol(ub) + ' a ' + j[2] + '</b>. At the status date the schedule says <b>' + pl + '</b> should be done. The crew has finished <b>' + dn + '</b>, and the work so far has cost <b>' + dol(AC) + '</b>.</p>';
    var S = {
      BAC: ['BAC = units × budget per unit.', N + ' × ' + dol(ub) + ' = ' + dol(BAC)], PV: ['PV = units planned × budget per unit.', pl + ' × ' + dol(ub) + ' = ' + dol(PV)],
      EV: ['EV = units done × budget per unit.', dn + ' × ' + dol(ub) + ' = ' + dol(EV)], CV: ['CV = EV − AC.', dol(EV) + ' − ' + dol(AC) + ' = ' + dol(CV)],
      SV: ['SV = EV − PV.', dol(EV) + ' − ' + dol(PV) + ' = ' + dol(SV)], CPI: ['CPI = EV ÷ AC.', dol(EV) + ' ÷ ' + dol(AC) + ' = ' + nd(cpi, 3)],
      SPI: ['SPI = EV ÷ PV.', dol(EV) + ' ÷ ' + dol(PV) + ' = ' + nd(spi, 3)], EAC: ['EAC = BAC ÷ CPI, using the CPI straight from the calculator.', dol(BAC) + ' ÷ ' + nd(cpi, 3) + ' = ' + dol(EAC)],
      VAC: ['VAC = BAC − EAC.', dol(BAC) + ' − ' + dol(EAC) + ' = ' + dol(VAC)]
    };
    function ix(name, v, q, steps, fb) { return plain({ prompt: intro + '<p>' + q + ' Give 2 or 3 decimal places.</p>', label: name, answer: v, dp: 3, tol: 0.005, steps: steps, answerText: name + ' = ' + nd(v, 3), feedback: fb }); }
    function mo(name, v, q, steps, fb) { return money({ prompt: intro + '<p>' + q + '</p>', label: name, answer: v, steps: steps, answerText: name + ' = ' + dol(v), feedback: fb }); }
    switch (ask) {
      case 'PV': return mo('PV', PV, 'What is the planned value, PV?', [S.PV], [{ value: EV, hint: 'That is the earned value. PV uses the units the schedule says should be done.' }, { value: BAC, hint: 'That is the whole budget. PV is the budget for the work planned by now.' }]);
      case 'EV': return mo('EV', EV, 'What is the earned value, EV?', [S.EV], [{ value: PV, hint: 'That is the planned value. EV uses the units actually done.' }, { value: AC, hint: 'That is the actual cost. EV is the budget for the work done.' }]);
      case 'CV': return mo('CV', CV, 'What is the cost variance, CV = EV − AC? Write a minus number if it is over budget.', [S.EV, S.CV], [{ value: -CV, hint: 'CV = EV − AC, in that order. A minus answer means over budget.' }, { value: SV, hint: 'That is the schedule variance. Cost compares EV with AC.' }]);
      case 'SV': return mo('SV', SV, 'What is the schedule variance, SV = EV − PV? Write a minus number if it is behind.', [S.EV, S.PV, S.SV], [{ value: CV, hint: 'Schedule compares with the plan, PV, not with the actual cost.' }, { value: -SV, hint: 'SV = EV − PV, in that order. A minus answer means behind.' }]);
      case 'CPI': return ix('CPI', cpi, 'Find the cost performance index, CPI = EV ÷ AC.', [S.EV, S.CPI], [{ value: AC / EV, hint: 'Upside down. CPI = EV ÷ AC, so a CPI over 1 means good news.' }, { value: spi, hint: 'That is the SPI. CPI compares EV with the actual cost.' }]);
      case 'SPI': return ix('SPI', spi, 'Find the schedule performance index, SPI = EV ÷ PV.', [S.EV, S.PV, S.SPI], [{ value: PV / EV, hint: 'Upside down. SPI = EV ÷ PV.' }, { value: cpi, hint: 'That is the CPI. SPI compares EV with the plan, PV.' }]);
      case 'EAC': return accept(mo('EAC', EAC, 'If the job keeps costing what it costs now, what is the estimate at completion, EAC = BAC ÷ CPI? Use the CPI straight from the calculator.', [S.BAC, S.EV, S.CPI, S.EAC],
        [{ value: BAC * cpi, hint: 'Divide, do not multiply. A poor CPI must raise the forecast.' }, { value: BAC, hint: 'That is the budget. Divide it by the CPI.' }]), BAC / rnd(cpi, 2), EAC);
      case 'VAC': return accept(mo('VAC', VAC, 'Find the variance at completion, VAC = BAC − EAC, where EAC = BAC ÷ CPI. Use the CPI straight from the calculator. Write a minus number for an overrun.', [S.BAC, S.EV, S.CPI, S.EAC, S.VAC],
        [{ value: -VAC, hint: 'VAC = BAC − EAC, in that order. An overrun is a minus number.' }, { value: BAC - BAC * cpi, hint: 'EAC = BAC ÷ CPI. Divide, do not multiply.' }]), BAC - BAC / rnd(cpi, 2), VAC);
      case 'cost': return choice({ prompt: intro + '<p>Is the job over or under budget so far?</p>', legend: 'Over or under budget?', options: ['Over budget', 'Under budget'], answer: CV < 0 ? 0 : 1, steps: [S.EV, S.CV, S.CPI],
        answerText: (CV < 0 ? 'Over budget' : 'Under budget') + ': CV = ' + dol(CV) + ', CPI = ' + nd(cpi, 3) + '.', feedback: [{ choice: CV < 0 ? 1 : 0, hint: 'Compare EV (' + dol(EV) + ') with AC (' + dol(AC) + '). The work done is worth ' + dol(EV) + ' and cost ' + dol(AC) + '.' }] });
      default: return choice({ prompt: intro + '<p>Is the job ahead of or behind schedule?</p>', legend: 'Ahead or behind?', options: ['Ahead of schedule', 'Behind schedule'], answer: SV > 0 ? 0 : 1, steps: [S.EV, S.PV, S.SV],
        answerText: (SV > 0 ? 'Ahead' : 'Behind') + ': SV = ' + dol(SV) + '.', feedback: [{ choice: SV > 0 ? 1 : 0, hint: 'Compare the work done (' + dn + ') with the work planned (' + pl + '). Schedule compares EV with PV, not with the cost.' }] });
    }
  });

  /* numeracy-percent-complete-vs-spent: lesson 29 Part A, with its wording */
  var UNITJOBS = [
    { who: 'An electrician', what: 'conduit installed', u: 'm', uw: 'metre', q: [600, 2000], r: [6, 12] },
    { who: 'A drywall crew', what: 'board hung', u: 'm²', uw: 'square metre', q: [400, 1500], r: [9, 16] },
    { who: 'A forming crew', what: 'formwork', u: 'm²', uw: 'square metre', q: [300, 900], r: [24, 40] },
    { who: 'A fence crew', what: 'fence built', u: 'm', uw: 'metre', q: [100, 600], r: [30, 60] }
  ];
  reg('numeracy-percent-complete-vs-spent', 'Percent complete, percent spent and the projected total', [2], null, function (R) {
    var j = R.pick(UNITJOBS), Q = R.step(j.q[0], j.q[1], 50), er = R.int(j.r[0], j.r[1]), dn = R.step(Math.ceil(Q * 0.2 / 50) * 50, Math.floor(Q * 0.8 / 50) * 50, 50), ar, t = 0;
    do { ar = Math.round(er * R.dec(0.8, 1.3, 2) * 2) / 2; } while (Math.abs(ar - er) < 0.25 && ++t < 50);
    if (ar === er) ar = er + 1;
    var B = Q * er, C = dn * ar, pc = dn / Q * 100, ps = C / B * 100, left = Q - dn, projA = C + left * ar, projE = C + left * er;
    var ask = R.pick(['pc', 'ps', 'rate', 'projA', 'projE', 'ou', 'which']);
    var intro = '<p>' + j.who + ' (fictional) has an estimate of ' + fmt(Q, 0) + ' ' + j.u + ' of ' + j.what + ' at ' + U.money(er) + ' a ' + j.uw + ' for labour. So far, ' + fmt(dn, 0) + ' ' + j.u + ' is done and labour has cost ' + dol(C) + '. Made-up rates for practice.</p>';
    var S = {
      B: ['Estimated cost = quantity × estimate rate.', fmt(Q, 0) + ' × ' + U.money(er) + ' = ' + dol(B)],
      pc: ['Percent complete = quantity done ÷ total quantity × 100.', fmt(dn, 0) + ' ÷ ' + fmt(Q, 0) + ' × 100 = ' + pct(pc, 2)],
      ps: ['Percent spent = cost to date ÷ estimated cost × 100.', dol(C) + ' ÷ ' + dol(B) + ' × 100 = ' + pct(ps, 2)],
      rate: ['Actual unit rate = cost to date ÷ quantity done.', dol(C) + ' ÷ ' + fmt(dn, 0) + ' = ' + U.money(ar)],
      left: ['Quantity left = total quantity − quantity done.', fmt(Q, 0) + ' − ' + fmt(dn, 0) + ' = ' + fmt(left, 0) + ' ' + j.u],
      projA: ['Projected total at the actual rate = cost to date + quantity left × actual rate.', dol(C) + ' + ' + fmt(left, 0) + ' × ' + U.money(ar) + ' = ' + dol(projA)],
      projE: ['Projected total at the estimate rate = cost to date + quantity left × estimate rate.', dol(C) + ' + ' + fmt(left, 0) + ' × ' + U.money(er) + ' = ' + dol(projE)],
      ou: ['Projected over or under = projected total − estimated cost.', dol(projA) + ' − ' + dol(B) + ' = ' + dol(projA - B) + (projA > B ? ', over' : ', under')]
    };
    switch (ask) {
      case 'pc': return percent({ prompt: intro + '<p>What is the percent complete? One decimal place.</p>', label: 'Percent complete', answer: pc, steps: [S.pc], answerText: pct1(pc),
        feedback: [{ value: ps, hint: 'That is the percent spent. Percent complete uses quantities only.' }, { value: dn / Q, tol: 0.001, hint: 'Multiply by 100 to make it a percent.' }] });
      case 'ps': return percent({ prompt: intro + '<p>What is the percent spent? One decimal place.</p>', label: 'Percent spent', answer: ps, steps: [S.B, S.ps], answerText: pct1(ps),
        feedback: [{ value: pc, hint: 'That is the percent complete. Percent spent = cost to date ÷ estimated cost × 100.' }, { value: B / C * 100, hint: 'Upside down: cost to date ÷ estimated cost.' }] });
      case 'rate': return money({ prompt: intro + '<p>What is the actual unit rate, to the cent?</p>', label: 'Actual unit rate', answer: ar, tol: 0.01, steps: [S.rate], answerText: U.money(ar) + ' a ' + j.uw,
        feedback: [{ value: dn / C, tol: 0.001, hint: 'Upside down: cost to date ÷ quantity done.' }, { value: C / Q, tol: 0.01, hint: 'Divide by the quantity done (' + fmt(dn, 0) + '), not the total quantity.' }, { value: er, tol: 0.01, hint: 'That is the estimate rate. The actual rate comes from the cost so far.' }] });
      case 'projA': return money({ prompt: intro + '<p>The reason for the cost will carry on. Price the work left at the <b>actual</b> rate. What is the projected total?</p>', label: 'Projected total', answer: projA, steps: [S.rate, S.left, S.projA], answerText: dol(projA),
        feedback: [{ value: projE, hint: 'The reason carries on, so use the actual rate for the work left.' }, { value: B, hint: 'You used the estimate rate for the whole job, including the work already done. Start from the real cost to date.' }, { value: left * ar, hint: 'That is the cost to finish. Add the cost to date.' }] });
      case 'projE': return money({ prompt: intro + '<p>The reason for the cost is over (a one-time delay). Price the work left at the <b>estimate</b> rate. What is the projected total?</p>', label: 'Projected total', answer: projE, steps: [S.left, S.projE], answerText: dol(projE),
        feedback: [{ value: projA, hint: 'The reason is over, so price the work left at the estimate rate.' }, { value: B, hint: 'You used the estimate rate for the work already done too. The cost to date is real money: start from ' + dol(C) + '.' }, { value: left * er, hint: 'That is the cost to finish. Add the cost to date.' }] });
      case 'ou': return money({ prompt: intro + '<p>Price the work left at the actual rate. What is the projected over or under? A plus answer is over budget, a minus answer is under.</p>', label: 'Projected over or under', answer: projA - B, steps: [S.B, S.rate, S.left, S.projA, S.ou], answerText: dol(projA - B) + (projA > B ? ' (over)' : ' (under)'),
        feedback: [{ value: B - projA, hint: 'Projected total − estimated cost, in that order. Over budget is a plus answer.' }, { value: 0, hint: 'You used the estimate rate for work already done. Use the real cost to date and the actual rate.' }, { value: projE - B, hint: 'This question prices the work left at the actual rate.' }] });
      default:
        var more = ps > pc;
        return choice({ prompt: intro + '<p>Percent complete is ' + pct(pc) + '. Percent spent is ' + pct(ps) + '. Is the work costing more or less than planned so far?</p>', legend: 'More or less than planned?',
          options: ['More than planned: percent spent is bigger than percent complete', 'Less than planned: percent spent is not bigger than percent complete', 'Less than planned: percent spent is still under 100%'], answer: more ? 0 : 1,
          steps: [S.pc, S.ps, ['Compare the two percentages.', pct(ps) + ' spent against ' + pct(pc) + ' complete.']], answerText: (more ? 'More' : 'Less') + ' than planned: ' + pct(ps) + ' spent for ' + pct(pc) + ' complete.',
          feedback: [{ choice: 2, hint: 'Compare percent spent with percent complete, not with 100. A job can be under 100% spent and still losing money.' }, { choice: more ? 1 : 0, hint: 'Compare: ' + pct(ps) + ' spent against ' + pct(pc) + ' complete.' }] });
    }
  });

  /* ============ Numeracy 42: forecasts, the to-complete index and the S-curve ============ */
  var CAUSES = {
    keeps: 'The crew is slower than estimated on every wall, and the walls left are the same kind.',
    onetime: 'A crane broke down for two days. That is over, and the work left should go at the estimated rate.',
    reprice: 'The crew re-priced all the work left from scratch.'
  };
  function evSet(R, lo, hi) {
    var BAC, PV, EV, AC, t = 0;
    do { BAC = R.step(lo || 10000, hi || 200000, 1000); PV = Math.round(BAC * R.dec(0.3, 0.8, 2) / 100) * 100; EV = Math.round(PV * R.dec(0.75, 1.15, 2) / 100) * 100; AC = Math.round(EV * R.dec(0.85, 1.3, 2) / 100) * 100; }
    while ((EV === AC || EV === PV || AC >= BAC || EV >= BAC) && ++t < 100);
    return { BAC: BAC, PV: PV, EV: EV, AC: AC, cpi: EV / AC, spi: EV / PV };
  }
  reg('numeracy-ev-forecast', 'Can we still finish on budget? Three forecasts', [3], null, function (R) {
    var E = evSet(R, 20000, 80000), cause = R.pick(['keeps', 'onetime', 'reprice']), left = E.BAC - E.EV, X = Math.round(left * R.dec(0.95, 1.3, 2) / 100) * 100;
    var eacK = E.BAC / E.cpi, eacO = E.AC + left, eacR = E.AC + X, eac = cause === 'keeps' ? eacK : cause === 'onetime' ? eacO : eacR, tcpi = left / (E.BAC - E.AC);
    var ask = R.pick(['CV', 'SV', 'CPI', 'SPI', 'ETC', 'EAC', 'EAC', 'VAC', 'TCPI']);
    if (ask === 'ETC' && cause !== 'keeps') cause = 'keeps', eac = eacK;
    var intro = '<p>Riverbend Decks (fictional) is building a two-storey deck. At Friday\'s status date:</p><p class="px-given">BAC ' + dol(E.BAC) + ', PV ' + dol(E.PV) + ', EV ' + dol(E.EV) + ', AC ' + dol(E.AC) + '</p>' +
      '<p>The cause of the gap: ' + CAUSES[cause] + (cause === 'reprice' ? ' Their new estimate to complete is <b>' + dol(X) + '</b>.' : '') + '</p>';
    var S = {
      CV: ['CV = EV − AC.', dol(E.EV) + ' − ' + dol(E.AC) + ' = ' + dol(E.EV - E.AC)], SV: ['SV = EV − PV.', dol(E.EV) + ' − ' + dol(E.PV) + ' = ' + dol(E.EV - E.PV)],
      CPI: ['CPI = EV ÷ AC.', dol(E.EV) + ' ÷ ' + dol(E.AC) + ' = ' + nd(E.cpi, 3)], SPI: ['SPI = EV ÷ PV.', dol(E.EV) + ' ÷ ' + dol(E.PV) + ' = ' + nd(E.spi, 3)],
      ETC: ['ETC = (BAC − EV) ÷ CPI.', '(' + dol(E.BAC) + ' − ' + dol(E.EV) + ') ÷ ' + nd(E.cpi, 3) + ' = ' + dol(left / E.cpi)],
      EAC: cause === 'keeps' ? ['The overrun keeps going: EAC = BAC ÷ CPI.', dol(E.BAC) + ' ÷ ' + nd(E.cpi, 3) + ' = ' + dol(eacK)]
        : cause === 'onetime' ? ['A one-time event: EAC = AC + (BAC − EV).', dol(E.AC) + ' + (' + dol(E.BAC) + ' − ' + dol(E.EV) + ') = ' + dol(eacO)]
          : ['Re-priced: EAC = AC + the new estimate to complete.', dol(E.AC) + ' + ' + dol(X) + ' = ' + dol(eacR)],
      VAC: ['VAC = BAC − EAC.', dol(E.BAC) + ' − ' + dol(eac) + ' = ' + dol(E.BAC - eac)],
      TCPI: ['TCPI = (BAC − EV) ÷ (BAC − AC).', '(' + dol(E.BAC) + ' − ' + dol(E.EV) + ') ÷ (' + dol(E.BAC) + ' − ' + dol(E.AC) + ') = ' + dol(left) + ' ÷ ' + dol(E.BAC - E.AC) + ' = ' + nd(tcpi, 3)]
    };
    var otherEac = [{ value: eacK, hint: 'The cause decides the forecast. ' + (cause === 'onetime' ? 'A one-time event is over, so the work left goes at the budget rate: AC + (BAC − EV).' : 'The crew re-priced the rest, so use AC + their new estimate.') },
      { value: eacO, hint: cause === 'keeps' ? 'The cause keeps going, so the work left will cost what it costs now: BAC ÷ CPI.' : 'The crew re-priced the rest, so use AC + their new estimate.' },
      { value: eacR, hint: 'There is no new estimate here. Pick the forecast that fits the cause.' }];
    function idx(name, v, steps, fb) { return plain({ prompt: intro + '<p>Find ' + name + ' to 2 decimal places.</p>', label: cap(name), answer: v, dp: 2, tol: 0.01, steps: steps, answerText: cap(name) + ' = ' + fmt(v, 2), feedback: fb }); }
    function mo(name, v, steps, fb) { return money({ prompt: intro + '<p>Find ' + name + '. Write a minus number where it is bad news.</p>', label: cap(name), answer: v, steps: steps, answerText: cap(name) + ' = ' + dol(v), feedback: fb }); }
    switch (ask) {
      case 'CV': return mo('the cost variance, CV', E.EV - E.AC, [S.CV], [{ value: E.AC - E.EV, hint: 'EV and AC are swapped. CV = EV − AC.' }, { value: E.EV - E.PV, hint: 'That is SV. Cost compares EV with AC.' }]);
      case 'SV': return mo('the schedule variance, SV', E.EV - E.PV, [S.SV], [{ value: E.EV - E.AC, hint: 'That is CV. Schedule compares EV with the plan, PV.' }, { value: E.PV - E.EV, hint: 'SV = EV − PV, in that order.' }]);
      case 'CPI': return idx('the cost performance index, CPI', E.cpi, [S.CPI], [{ value: E.AC / E.EV, hint: 'EV and AC are swapped. CPI = EV ÷ AC.' }]);
      case 'SPI': return idx('the schedule performance index, SPI', E.spi, [S.SPI], [{ value: E.PV / E.EV, hint: 'Upside down. SPI = EV ÷ PV.' }, { value: E.cpi, hint: 'That is the CPI.' }]);
      case 'ETC': return accept(money({ prompt: intro + '<p>Find the estimate to complete if the overrun keeps going, ETC = (BAC − EV) ÷ CPI. Use the CPI straight from the calculator.</p>', label: 'ETC', answer: left / E.cpi, steps: [S.CPI, S.ETC], answerText: 'ETC = ' + dol(left / E.cpi),
        feedback: [{ value: left * E.cpi, hint: 'Divide by the CPI, do not multiply.' }, { value: left, hint: 'That is the budget for the work left. Divide it by the CPI.' }, { value: E.BAC / E.cpi, hint: 'That is the EAC for the whole job. ETC is the work left only.' }] }), left / rnd(E.cpi, 2), left / E.cpi);
      case 'EAC': var eacIt = money({ prompt: intro + '<p>Find the estimate at completion, EAC, using the forecast that fits the cause. If you divide by the CPI, use the CPI straight from the calculator.</p>', label: 'EAC', answer: eac, steps: (cause === 'keeps' ? [S.CPI] : []).concat([S.EAC]), answerText: 'EAC = ' + dol(eac),
        feedback: otherEac.concat(cause === 'keeps' ? [] : [{ value: E.BAC / rnd(E.cpi, 2), tol: 0.5, hint: 'The cause decides the forecast, and this one does not divide by the CPI.' }]).concat([{ value: E.BAC * E.cpi, hint: 'Divide by the CPI. A poor CPI must raise the forecast.' }]) });
        return cause === 'keeps' ? accept(eacIt, E.BAC / rnd(E.cpi, 2), eac) : eacIt;
      case 'VAC': var vacIt = money({ prompt: intro + '<p>Find the variance at completion, VAC = BAC − EAC, using the EAC that fits the cause. If you divide by the CPI, use the CPI straight from the calculator. An overrun is a minus number.</p>', label: 'VAC', answer: E.BAC - eac, steps: (cause === 'keeps' ? [S.CPI] : []).concat([S.EAC, S.VAC]), answerText: 'VAC = ' + dol(E.BAC - eac),
        feedback: otherEac.map(function (f) { return { value: E.BAC - f.value, hint: f.hint }; }).concat([{ value: eac - E.BAC, hint: 'VAC = BAC − EAC, in that order.' }]) });
        return cause === 'keeps' ? accept(vacIt, E.BAC - E.BAC / rnd(E.cpi, 2), E.BAC - eac) : vacIt;
      default: return idx('the to-complete performance index, TCPI', tcpi, [S.TCPI], [{ value: (E.BAC - E.AC) / left, hint: 'Upside down. TCPI = work left (BAC − EV) ÷ money left (BAC − AC).' },
        { value: left / (eacK - E.AC), hint: 'This TCPI is about landing on the original budget, so use BAC, not the EAC.' }]);
    }
  });

  /* numeracy-tcpi-realistic: is the efficiency needed on the rest realistic, or is it time for a change request? */
  reg('numeracy-tcpi-realistic', 'Is the to-complete index realistic?', [3], null, function (R) {
    var E, lim, tc, t = 0;
    do { E = evSet(R); lim = R.pick([1.05, 1.1, 1.15]); tc = (E.BAC - E.EV) / (E.BAC - E.AC); } while (Math.abs(tc - lim) < 0.015 && ++t < 100);
    var need = tc > lim, ask = R.pick(['num', 'choice']);
    var intro = '<p>Quorvale Mechanical (fictional) is part way through a boiler room job.</p><p class="px-given">BAC ' + dol(E.BAC) + ', EV ' + dol(E.EV) + ', AC ' + dol(E.AC) + '</p>' +
      '<p>This company\'s rule: if the to-complete index is above <b>' + n(lim) + '</b>, the foreman asks for a change request instead of promising to catch up.</p>';
    var st = [['Work left = BAC − EV.', dol(E.BAC) + ' − ' + dol(E.EV) + ' = ' + dol(E.BAC - E.EV)], ['Money left = BAC − AC.', dol(E.BAC) + ' − ' + dol(E.AC) + ' = ' + dol(E.BAC - E.AC)],
      ['TCPI = work left ÷ money left.', dol(E.BAC - E.EV) + ' ÷ ' + dol(E.BAC - E.AC) + ' = ' + nd(tc, 3)],
      ['Compare with ' + n(lim) + '.', need ? 'Above the limit: ask for a change request.' : 'Not above the limit: realistic.' + (tc < 1 ? ' Below 1, the rest can even cost a little more per unit of work than planned.' : '')]];
    if (ask === 'num') return plain({ prompt: intro + '<p>Find the TCPI = (BAC − EV) ÷ (BAC − AC), to 2 decimal places.</p>', label: 'TCPI', answer: tc, dp: 2, tol: 0.01, steps: st.slice(0, 3), answerText: 'TCPI = ' + nd(tc, 3),
      feedback: [{ value: (E.BAC - E.AC) / (E.BAC - E.EV), hint: 'Upside down: work left (BAC − EV) goes on top, money left (BAC − AC) on the bottom.' }, { value: E.EV / E.AC, hint: 'That is the CPI, how the crew has done so far. TCPI is how it must do on the rest.' }] });
    return choice({ prompt: intro + '<p>Work out the TCPI, then decide.</p>', legend: 'Realistic, or a change request?', options: ['Realistic: keep going and keep watching', 'Ask for a change request'], answer: need ? 1 : 0, steps: st,
      answerText: (need ? 'Ask for a change request' : 'Realistic') + ': TCPI = ' + nd(tc, 3) + ', limit ' + n(lim) + '.',
      feedback: [{ choice: need ? 0 : 1, hint: need ? 'TCPI ' + nd(tc, 2) + ' means every dollar left must buy ' + nd(tc, 2) + ' dollars of work. That is above this company\'s limit of ' + n(lim) + '.' : (tc < 1 ? 'A TCPI below 1 means the rest can cost more per unit of work than planned and still land on budget. ' : '') + 'TCPI ' + nd(tc, 2) + ' is not above the limit of ' + n(lim) + '.' }] });
  });

  /* numeracy-scurve-read: weekly spend, running totals and the S-shaped curve */
  function scurveData(R, chart) {
    var nW = R.int(6, 10), base = R.step(1000, 8000, 500), pv = [], ev = [], ac = [], i;
    for (i = 0; i < nW; i++) pv.push(Math.max(100, Math.round(base * (0.25 + Math.sin(Math.PI * (i + 0.5) / nW)) * R.dec(0.9, 1.1, 2) / 100) * 100));
    var k = R.int(3, nW - 1);
    for (i = 0; i < k; i++) ev.push(Math.round(pv[i] * R.dec(0.85, 1.15, 2) / 100) * 100);
    if (!chart) { for (i = 0; i < k; i++) ac.push(Math.round(ev[i] * R.dec(0.9, 1.2, 2) / 100) * 100); }
    else {
      /* For the chart, build AC so the week it crosses EV is clear to the eye: below EV before it, well above after. */
      var c = R.chance(0.2) ? k : R.int(1, k - 1), gap = 0, BACp = sum(pv), m = Math.ceil(BACp * 0.04 / 100) * 100;
      for (i = 0; i < k; i++) {
        var a;
        if (i < c) a = Math.round(ev[i] * R.dec(0.75, 0.88, 2) / 100) * 100;
        else if (i === c) a = ev[i] + gap + m + R.int(0, 3) * 100;
        else a = Math.round(ev[i] * R.dec(1.0, 1.2, 2) / 100) * 100;
        /* Week 1 points sit too close together to read, so AC is kept below EV there and the prompt says so. */
        if (i === 0 && c > 0) a = Math.min(a, ev[0] - 100);
        ac.push(a); gap += ev[i] - a;
      }
    }
    function cum(a) { var s = 0; return a.map(function (v) { s += v; return s; }); }
    var cpv = cum(pv), cev = cum(ev), cac = cum(ac), BAC = cpv[nW - 1], half = 0;
    while (cpv[half] < BAC / 2) half++;
    var cross = -1;
    for (i = 0; i < k; i++) if (cac[i] > cev[i]) { cross = i; break; }
    return { nW: nW, k: k, pv: pv, ev: ev, ac: ac, cpv: cpv, cev: cev, cac: cac, BAC: BAC, half: half, cross: cross };
  }
  function niceStep(maxV) { var raw = maxV / 5, p = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), m = raw / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; }
  /* Drawn in a 366-unit viewBox so 12-unit text stays at 10 px or more when the chart shrinks to a phone's 305 px box. */
  function scurveSvg(D) {
    var W = 366, H = 300, L = 64, B = 248, T = 12, Rr = 356, st = niceStep(D.BAC * 1.05), top = Math.ceil(D.BAC * 1.05 / st) * st;
    function x(w) { return rnd(L + (Rr - L) * w / D.nW, 1); }
    function y(v) { return rnd(B - (B - T) * v / top, 1); }
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="S-curve chart: running totals of planned value for every week, and earned value and actual cost up to week ' + D.k + '. A dashed line marks half of the budget." xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif" style="max-width:440px">';
    s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#ffffff"/>';
    for (var g = 0; g <= top + 1e-9; g += st) s += '<line x1="' + L + '" y1="' + y(g) + '" x2="' + Rr + '" y2="' + y(g) + '" stroke="#dddddd"/><text x="' + (L - 4) + '" y="' + (y(g) + 4) + '" font-size="12" text-anchor="end" fill="#222222">' + dol(g) + '</text>';
    for (var w = 0; w <= D.nW; w++) s += '<line x1="' + x(w) + '" y1="' + B + '" x2="' + x(w) + '" y2="' + (B + 4) + '" stroke="#222222"/>' + (w ? '<text x="' + x(w) + '" y="' + (B + 17) + '" font-size="12" text-anchor="middle" fill="#222222">' + w + '</text>' : '');
    s += '<text x="' + ((L + Rr) / 2) + '" y="' + (B + 36) + '" font-size="12" text-anchor="middle" fill="#222222">End of week</text>';
    s += '<line x1="' + L + '" y1="' + y(D.BAC / 2) + '" x2="' + Rr + '" y2="' + y(D.BAC / 2) + '" stroke="#555555" stroke-dasharray="2 4" stroke-width="2"/><text x="' + (L + 6) + '" y="' + (y(D.BAC / 2) - 5) + '" font-size="12" fill="#555555">Half of BAC</text>';
    function line(c, color, dash, mark) {
      var pts = [[x(0), y(0)]].concat(c.map(function (v, i) { return [x(i + 1), y(v)]; }));
      var out = '<polyline points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '" fill="none" stroke="' + color + '" stroke-width="2.5"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
      pts.slice(1).forEach(function (p) { out += mark === 'c' ? '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.5" fill="' + color + '"/>' : mark === 's' ? '<rect x="' + rnd(p[0] - 3.5, 1) + '" y="' + rnd(p[1] - 3.5, 1) + '" width="7" height="7" fill="' + color + '"/>' : '<path d="M' + p[0] + ',' + rnd(p[1] - 4.5, 1) + ' l4.5,8 l-9,0 z" fill="' + color + '"/>'; });
      return out;
    }
    s += line(D.cpv, '#1f4e8c', '', 'c') + line(D.cev, '#2e7d32', '7 4', 's') + line(D.cac, '#a3271d', '2 4', 't');
    var lx = Rr - 154, ly = B - 64;
    s += '<rect x="' + lx + '" y="' + ly + '" width="150" height="58" fill="#ffffff" stroke="#bbbbbb"/>' +
      '<line x1="' + (lx + 6) + '" y1="' + (ly + 14) + '" x2="' + (lx + 30) + '" y2="' + (ly + 14) + '" stroke="#1f4e8c" stroke-width="2.5"/><circle cx="' + (lx + 18) + '" cy="' + (ly + 14) + '" r="3.5" fill="#1f4e8c"/><text x="' + (lx + 36) + '" y="' + (ly + 18) + '" font-size="12" fill="#222222">Planned (PV)</text>' +
      '<line x1="' + (lx + 6) + '" y1="' + (ly + 31) + '" x2="' + (lx + 30) + '" y2="' + (ly + 31) + '" stroke="#2e7d32" stroke-width="2.5" stroke-dasharray="7 4"/><rect x="' + (lx + 14.5) + '" y="' + (ly + 27.5) + '" width="7" height="7" fill="#2e7d32"/><text x="' + (lx + 36) + '" y="' + (ly + 35) + '" font-size="12" fill="#222222">Earned (EV)</text>' +
      '<line x1="' + (lx + 6) + '" y1="' + (ly + 48) + '" x2="' + (lx + 30) + '" y2="' + (ly + 48) + '" stroke="#a3271d" stroke-width="2.5" stroke-dasharray="2 4"/><path d="M' + (lx + 18) + ',' + (ly + 43.5) + ' l4.5,8 l-9,0 z" fill="#a3271d"/><text x="' + (lx + 36) + '" y="' + (ly + 52) + '" font-size="12" fill="#222222">Actual cost (AC)</text>';
    return '<div class="figure-art" style="overflow-x:auto" tabindex="0" role="region" aria-label="S-curve chart">' + s + '</svg></div>';
  }
  function clearChart(D) {
    var m = D.BAC * 0.04, last = D.cross >= 0 ? D.cross : D.k - 1, st = niceStep(D.BAC * 1.05), top = Math.ceil(D.BAC * 1.05 / st) * st;
    /* The EV squares and AC triangles need 9 drawing units between them (236 units of height) so they do not overlap. */
    m = Math.max(m, 9 * top / 236);
    if (D.half > 0 && D.BAC / 2 - D.cpv[D.half - 1] < m) return false;
    if (D.cpv[D.half] - D.BAC / 2 < m) return false;
    for (var i = 1; i <= last; i++) if (Math.abs(D.cac[i] - D.cev[i]) < m) return false;
    if (D.cross === 0) return false;
    return true;
  }
  reg('numeracy-scurve-read', 'Read an S-curve: PV, EV and AC', [2, 3], ['table', 'chart'], function (R, level, o) {
    var form = o.form || (level === 2 ? 'table' : R.pick(['table', 'chart'])), D, t = 0;
    do { D = scurveData(R, form === 'chart'); } while (((form === 'chart' && !clearChart(D)) || D.cpv.some(function (v) { return v * 2 === D.BAC; })) && ++t < 2000);
    if (form === 'chart' && !clearChart(D)) form = 'table';
    var crossOpts = [], wk;
    for (wk = 1; wk <= D.k; wk++) crossOpts.push('Week ' + wk);
    crossOpts.push('AC stays at or below EV up to week ' + D.k);
    var crossAns = D.cross >= 0 ? D.cross : D.k;
    var intro = '<p>Riverbend Decks (fictional) planned a two-storey deck over ' + D.nW + ' weeks. The budget at completion is <b>' + dol(D.BAC) + '</b>. Each Friday the foreman adds up the earned value and the actual cost. The status date is the end of week ' + D.k + '.</p>';
    var cross = ['First week the running AC is above the running EV.', D.cross >= 0 ? 'Week ' + (D.cross + 1) + ': AC ' + dol(D.cac[D.cross]) + ' is above EV ' + dol(D.cev[D.cross]) + '.' : 'AC never goes above EV up to week ' + D.k + '.'];
    var halfSt = ['Half of BAC = ' + dol(D.BAC) + ' ÷ 2 = ' + dol(D.BAC / 2) + '.', 'The running PV first passes it in week ' + (D.half + 1) + ' (' + dol(D.cpv[D.half]) + ').'];
    if (form === 'chart') {
      var askC = R.pick(['half', 'cross']);
      var pr = intro + scurveSvg(D);
      if (askC === 'half') return plain({ prompt: pr + '<p>In which week does the planned value line first pass the dashed half-of-budget line?</p>', label: 'Week', answer: D.half + 1, steps: [halfSt], answerText: 'Week ' + (D.half + 1),
        feedback: [{ value: D.half, hint: 'Off by one week. Find the first week whose point is above the dashed line.' }, { value: D.half + 2, hint: 'Off by one week. The line passes half earlier.' }, { value: Math.ceil(D.nW / 2), hint: 'Half the budget is not always spent at half the time. Read where the PV line meets the dashed line.' }] });
      return choice({ prompt: pr + '<p>At the end of week 1 the actual cost is below the earned value, but the two points sit almost on top of each other. In which week does the actual cost line first go above the earned value line?</p>', legend: 'First week AC is above EV', options: crossOpts, answer: crossAns, steps: [cross], answerText: crossOpts[crossAns] + '.',
        feedback: crossOpts.map(function (_, i) { return { choice: i, hint: 'Look again at each week\'s points. Cost is over budget where the AC line (triangles) sits above the EV line (squares). The PV line does not decide cost.' }; }) });
    }
    var rows = [];
    for (wk = 0; wk < D.nW; wk++) rows.push(['Week ' + (wk + 1), dol(D.pv[wk]), wk < D.k ? dol(D.ev[wk]) : '–', wk < D.k ? dol(D.ac[wk]) : '–']);
    var pr2 = intro + tbl(['Week', 'Planned this week', 'Earned this week', 'Actual this week'], rows) + '<p>The S-curve plots the running totals of these numbers.</p>';
    var ask = R.pick(level === 2 ? ['cumpv', 'half', 'sv', 'cv'] : ['cumpv', 'sv', 'cv', 'cross', 'cross']);
    var q = R.int(2, Math.min(D.nW, D.k + 2)) - 1, kk = D.k - 1;
    function runSt(name, arr, w) { return ['Running ' + name + ' to week ' + (w + 1) + '.', arr.slice(0, w + 1).map(dol).join(' + ') + ' = ' + dol(sum(arr.slice(0, w + 1)))]; }
    switch (ask) {
      case 'cumpv': return money({ prompt: pr2 + '<p>What is the running total of planned value at the end of week ' + (q + 1) + '?</p>', label: 'Running PV', answer: D.cpv[q], tol: 0, steps: [runSt('PV', D.pv, q)], answerText: dol(D.cpv[q]),
        feedback: [{ value: D.pv[q], hint: 'That is the weekly bar. The S-curve uses the running total: add every week up to week ' + (q + 1) + '.' }].concat(q > 0 ? [{ value: D.cpv[q - 1], hint: 'Off by one week. Include week ' + (q + 1) + '.' }] : []).concat(q + 1 < D.nW ? [{ value: D.cpv[q + 1], hint: 'Off by one week. Stop at week ' + (q + 1) + '.' }] : []) });
      case 'half': return plain({ prompt: pr2 + '<p>In which week does the running planned value first pass half of the budget?</p>', label: 'Week', answer: D.half + 1, steps: [runSt('PV', D.pv, D.half), halfSt], answerText: 'Week ' + (D.half + 1),
        feedback: [{ value: D.half, hint: 'Off by one week. The running total is still under half at the end of that week.' }, { value: Math.ceil(D.nW / 2), hint: 'Half the budget is not always spent at half the time. Add the running total week by week.' }] });
      case 'sv': return money({ prompt: pr2 + '<p>What is the schedule variance, SV = EV − PV, at the end of week ' + D.k + '? Use running totals. Write a minus number if behind.</p>', label: 'SV', answer: D.cev[kk] - D.cpv[kk], tol: 0,
        steps: [runSt('EV', D.ev, kk), runSt('PV', D.pv, kk), ['SV = EV − PV.', dol(D.cev[kk]) + ' − ' + dol(D.cpv[kk]) + ' = ' + dol(D.cev[kk] - D.cpv[kk])]], answerText: 'SV = ' + dol(D.cev[kk] - D.cpv[kk]),
        feedback: [{ value: D.ev[kk] - D.pv[kk], hint: 'Those are the weekly numbers. Use the running totals to the end of week ' + D.k + '.' }, { value: D.cpv[kk] - D.cev[kk], hint: 'SV = EV − PV, in that order.' }, { value: D.cev[kk] - D.cac[kk], hint: 'That is the cost variance. Schedule compares EV with PV.' }] });
      case 'cv': return money({ prompt: pr2 + '<p>What is the cost variance, CV = EV − AC, at the end of week ' + D.k + '? Use running totals. Write a minus number if over budget.</p>', label: 'CV', answer: D.cev[kk] - D.cac[kk], tol: 0,
        steps: [runSt('EV', D.ev, kk), runSt('AC', D.ac, kk), ['CV = EV − AC.', dol(D.cev[kk]) + ' − ' + dol(D.cac[kk]) + ' = ' + dol(D.cev[kk] - D.cac[kk])]], answerText: 'CV = ' + dol(D.cev[kk] - D.cac[kk]),
        feedback: [{ value: D.cpv[kk] - D.cac[kk], hint: 'The gap between PV and AC is not cost variance. Cost variance is EV against AC.' }, { value: D.ev[kk] - D.ac[kk], hint: 'Those are the weekly numbers. Use the running totals.' }, { value: D.cac[kk] - D.cev[kk], hint: 'CV = EV − AC, in that order.' }] });
      default: return choice({ prompt: pr2 + '<p>Using running totals, in which week is the actual cost first above the earned value?</p>', legend: 'First week AC is above EV', options: crossOpts, answer: crossAns,
        steps: [['Running EV', D.cev.map(dol).join(', ')], ['Running AC', D.cac.map(dol).join(', ')], cross], answerText: crossOpts[crossAns] + '.',
        feedback: crossOpts.map(function (_, i) { return { choice: i, hint: 'Compare the running AC with the running EV week by week. Cost is over where AC is above EV. The PV does not decide cost.' }; }) });
    }
  });

  /* numeracy-variance-flag: report a variance by this company's threshold or colour bands */
  var BLINES = ['Concrete', 'Rebar', 'Formwork labour', 'Excavation', 'Backfill', 'Pump truck', 'Drain tile', 'Damp-proofing'];
  reg('numeracy-variance-flag', 'Flag a variance: threshold and colour bands', [2], ['budget-line', 'cv-band'], function (R, level, o) {
    var form = o.form || R.pick(['budget-line', 'cv-band']), asNum = R.chance(0.4);
    if (form === 'budget-line') {
      var thr = R.pick([5, 10]), lines, t = 0;
      do {
        lines = R.sample(BLINES, R.int(4, 6)).map(function (nm) { var b = R.step(800, 25000, 100), a = Math.round(b * R.dec(0.8, 1.25, 2) / 10) * 10; return { nm: nm, b: b, a: a, v: (a - b) / b * 100 }; });
      } while ((lines.some(function (l) { return Math.abs(Math.abs(l.v) - thr) < 0.3 || l.a === l.b; }) || !lines.some(function (l) { return l.v < -thr; })) && ++t < 300);
      var totB = sum(lines.map(function (l) { return l.b; }));
      var introB = '<p>Lakeview Concrete Forming (fictional) checks each budget line every month. This company\'s rule: report any line whose variance is more than <b>' + thr + '%</b> either way.</p>' +
        '<p>Watch the sign. Here variance = actual − budget, so a plus means over budget. The earned value lessons subtract the other way (EV − AC), so there a minus means over budget.</p>' +
        tbl(['Line', 'Budget', 'Actual'], lines.map(function (l) { return [l.nm, dol(l.b), dol(l.a)]; }));
      var stB = lines.map(function (l) { return [l.nm, '(' + dol(l.a) + ' − ' + dol(l.b) + ') ÷ ' + dol(l.b) + ' × 100 = ' + pct1(l.v) + (Math.abs(l.v) > thr ? ', report it' : ', inside')]; });
      if (asNum) {
        var L = R.pick(lines);
        return percent({ prompt: introB + '<p>What is the variance percent for <b>' + L.nm + '</b>, (actual − budget) ÷ budget × 100? One decimal place, minus for an under-run.</p>', label: 'Variance percent', answer: L.v, steps: [stB[lines.indexOf(L)]], answerText: pct1(L.v),
          feedback: [{ value: (L.a - L.b) / L.a * 100, hint: 'Divide by the budget, not the actual. The plan is the yardstick.' }, { value: -L.v, hint: 'Check the sign: actual − budget. An under-run is a minus number.' }, { value: (L.a - L.b) / totB * 100, hint: 'Divide by this line\'s budget, not the total of all lines.' }] });
      }
      var BKb = ['Report it', 'Inside the threshold'], fbB = [];
      lines.forEach(function (l, i) {
        var rep = Math.abs(l.v) > thr;
        if (rep && l.v < 0) fbB.push({ card: i, bucket: 1, hint: l.nm + ' is ' + pct1(-l.v) + ' under budget. A big under-run is a signal too: maybe work was missed or not yet billed.' });
        var viaA = (l.a - l.b) / l.a * 100;
        if ((Math.abs(viaA) > thr) !== rep) fbB.push({ card: i, bucket: rep ? 1 : 0, hint: l.nm + ': divide by the budget, not the actual. The plan is the yardstick.' });
        fbB.push({ card: i, bucket: rep ? 1 : 0, hint: l.nm + ' is ' + pct1(l.v) + '. The rule is more than ' + thr + '% either way.' });
      });
      return { type: 'classify', prompt: introB + '<p>Sort each line.</p>', legend: 'Report it or not?', cards: lines.map(function (l) { return l.nm + ': budget ' + dol(l.b) + ', actual ' + dol(l.a); }), buckets: BKb,
        answer: lines.map(function (l) { return Math.abs(l.v) > thr ? 0 : 1; }), steps: stB, answerText: lines.map(function (l) { return l.nm + (Math.abs(l.v) > thr ? ' report' : ' inside'); }).join(', ') + '.', feedback: fbB };
    }
    var g = R.pick([[5, 10], [4, 8]]), cvco = g[0] === 5 ? 'Riverbend Decks' : 'Cedar Flats Builders', wks, t2 = 0;
    do {
      wks = R.sample([1, 2, 3, 4, 5, 6, 7, 8], R.int(4, 5)).sort(function (a, b) { return a - b; }).map(function (w) { var ev = R.step(2000, 40000, 100), ac = Math.round(ev * R.dec(0.85, 1.2, 2) / 10) * 10; return { w: w, ev: ev, ac: ac, cv: (ev - ac) / ev * 100 }; });
    } while ((wks.some(function (x) { var a = Math.abs(x.cv); return Math.abs(a - g[0]) < 0.3 || Math.abs(a - g[1]) < 0.3; }) || new Set(wks.map(function (x) { var a = Math.abs(x.cv); return a <= g[0] ? 0 : a <= g[1] ? 1 : 2; })).size < 2) && ++t2 < 300);
    function band(x) { var a = Math.abs(x.cv); return a <= g[0] ? 0 : a <= g[1] ? 1 : 2; }
    var BK = ['Green', 'Yellow', 'Red'], bac = sum(wks.map(function (x) { return x.ev; })) * 2;
    var introC = '<p>' + cvco + ' (fictional) colours each work package\'s cost variance with its own bands: <b>green</b> within ' + g[0] + '%, <b>yellow</b> more than ' + g[0] + '% up to ' + g[1] + '%, <b>red</b> beyond ' + g[1] + '%, either way. CV percent = (EV − AC) ÷ EV × 100.</p>' +
      tbl(['Status date', 'EV to date', 'AC to date'], wks.map(function (x) { return ['Week ' + x.w, dol(x.ev), dol(x.ac)]; }));
    var stC = wks.map(function (x) { return ['Week ' + x.w, '(' + dol(x.ev) + ' − ' + dol(x.ac) + ') ÷ ' + dol(x.ev) + ' × 100 = ' + sgn(rnd(x.cv, 1), function (v) { return pct(v); }) + ', ' + lc(BK[band(x)])]; });
    if (asNum) {
      var X = R.pick(wks);
      return percent({ prompt: introC + '<p>What is the CV percent at week ' + X.w + '? One decimal place, minus when over budget. The budget at completion is ' + dol(bac) + '.</p>', label: 'CV percent', answer: X.cv, steps: [stC[wks.indexOf(X)]], answerText: pct1(X.cv),
        feedback: [{ value: (X.ev - X.ac) / X.ac * 100, hint: 'Divide by EV, not AC. The plan for the work done is the yardstick.' }, { value: (X.ev - X.ac) / bac * 100, hint: 'Divide by EV, the work done so far, not the budget at completion.' }, { value: -X.cv, hint: 'Check the sign: EV − AC. Over budget is a minus number.' }] });
    }
    var fbC = [];
    wks.forEach(function (x, i) { BK.forEach(function (_, b) { if (b !== band(x)) fbC.push({ card: i, bucket: b, hint: 'Week ' + x.w + ' is ' + sgn(rnd(x.cv, 1), function (v) { return pct(v); }) + '. ' + (x.cv > 0 && b < band(x) ? 'A big under-run is a signal too. ' : '') + 'Use the size, either way: ' + pct(Math.abs(rnd(x.cv, 1))) + '.' }); }); });
    return { type: 'classify', prompt: introC + '<p>Colour each status date.</p>', legend: 'Which colour?', cards: wks.map(function (x) { return 'Week ' + x.w + ': EV ' + dol(x.ev) + ', AC ' + dol(x.ac); }), buckets: BK,
      answer: wks.map(band), steps: stC, answerText: wks.map(function (x) { return 'Week ' + x.w + ' ' + lc(BK[band(x)]); }).join(', ') + '.', feedback: fbC };
  });

  /* ============ Numeracy 43: line of balance ============ */
  var LOBPAIRS = [['framing', 'insulation'], ['insulation', 'drywall'], ['drywall', 'painting'], ['plumbing rough-in', 'insulation']];
  reg('numeracy-line-of-balance', 'Line of balance: when can the next trade start?', [3], null, function (R) {
    var N = R.int(4, 12), tA = R.int(1, 4), tB = R.int(1, 4), b = R.int(0, 3), pr = R.pick(LOBPAIRS);
    while (tA === tB) tB = R.int(1, 4);
    var fast = tB < tA, S = fast ? N * tA + b - (N - 1) * tB : tA + b, Fin = S + N * tB;
    var S1 = tA + b, Sn = (N - 1) * tA + b - (N - 1) * tB;
    var st = [['Trade A (' + pr[0] + ') finishes unit i on day i × ' + tA + '.', 'Unit 1 on day ' + tA + ', unit ' + N + ' on day ' + N * tA + '.'],
      ['Trade B (' + pr[1] + ') must start each unit at least ' + b + ' ' + plural(b, 'day', 'days') + ' after A finishes it.', 'B starts unit i on day S + (i − 1) × ' + tB + '.'],
      fast ? ['B is faster than A, so B catches A at the last unit. Check unit ' + N + '.', 'S + (' + N + ' − 1) × ' + tB + ' ≥ ' + N + ' × ' + tA + ' + ' + b + ', so S = ' + N * tA + ' + ' + b + ' − ' + (N - 1) * tB + ' = ' + S]
        : ['B is not faster than A, so the first unit decides. Check unit 1.', 'S ≥ 1 × ' + tA + ' + ' + b + ', so S = ' + S],
      ['B finishes = S + N × ' + tB + '.', S + ' + ' + N + ' × ' + tB + ' = ' + Fin]];
    return {
      type: 'table',
      prompt: '<p>A builder (fictional) is building <b>' + N + ' identical townhouse units</b>. Two trades work through them in order. Times per unit are this job\'s own numbers:</p>' +
        '<p class="px-given">Trade A, ' + pr[0] + ': ' + tA + ' ' + plural(tA, 'day', 'days') + ' a unit. Trade B, ' + pr[1] + ': ' + tB + ' ' + plural(tB, 'day', 'days') + ' a unit. Buffer between trades: ' + b + ' ' + plural(b, 'day', 'days') + '.</p>' +
        '<p>Count days from day 0, as in the scheduling lessons. Trade A starts unit 1 on day 0 and works with no breaks. Trade B must also work with no breaks once it starts, and never closer than the buffer behind A. Find B\'s start day S and its finish day.</p>',
      caption: 'Trade B on the line of balance', head: ['Day', 'Answer'],
      rows: [['B start day, S', { answer: S, dp: 0, tol: 0, unit: 'days', units: ['days'] }], ['B finish day', { answer: Fin, dp: 0, tol: 0, unit: 'days', units: ['days'] }]],
      steps: st, answerText: 'B starts on day ' + S + ' and finishes on day ' + Fin,
      feedback: [
        { cell: 0, value: S1, hint: fast ? 'B is faster than A, so B catches A at the last unit. Start B late enough that it never runs into A.' : 'Check the first unit again.' },
        { cell: 1, value: S1 + N * tB, hint: fast ? 'B catches A at the last unit, so its start must move later. Work the start from unit ' + N + '.' : 'Finish = S + N × ' + tB + '.' },
        { cell: 0, value: S - b, hint: 'Add the ' + b + '-day buffer between the trades.' },
        { cell: 1, value: Fin - b, hint: 'Add the ' + b + '-day buffer between the trades.' },
        { cell: 0, value: Sn, hint: 'Count all ' + N + ' units of A: A finishes the last unit on day ' + N + ' × ' + tA + ' = ' + N * tA + '.' },
        { cell: 1, value: S + (N - 1) * tB, hint: 'B works all ' + N + ' units: finish = S + ' + N + ' × ' + tB + '.' }
      ]
    };
  });

  /* ============ Numeracy 18 to 21 appends: networks, passes, float, constraints, status ============ */
  /* Day-number rule from lesson 20: count from day 0, EF = ES + Dur, a plain FS successor starts at the predecessor's EF. */
  /* Each network is a real build order: an activity only waits for work it truly needs. Durations are drawn within a
     sensible range for each activity, in working days. Every network has one start and one finish, as lesson 19 asks. */
  var NETTPL = [
    { co: 'Riverbend Decks', acts: [['Lay out and dig post holes', 1, 2, []], ['Pour pier footings', 1, 2, [0]], ['Order railing hardware', 3, 9, [0]], ['Frame posts, beams and joists', 2, 5, [1]], ['Install decking', 2, 4, [3]], ['Install railings', 1, 3, [4, 2]]] },
    { co: 'Riverbend Decks', acts: [['Lay out and dig post holes', 1, 2, []], ['Pour pier footings', 1, 2, [0]], ['Order railing hardware', 1, 1, [0]], ['Railing hardware delivery', 3, 8, [2]], ['Frame posts, beams and joists', 2, 5, [1]], ['Install decking', 2, 4, [4]], ['Install railings', 1, 3, [5, 3]]] },
    { co: 'Riverbend Decks', acts: [['Lay out and dig post holes', 1, 2, []], ['Pour pier footings', 1, 2, [0]], ['Order railing hardware', 1, 1, [0]], ['Railing hardware delivery', 3, 8, [2]], ['Set posts and beams', 1, 3, [1]], ['Install joists', 1, 3, [4]], ['Install decking', 2, 4, [5]], ['Build stairs', 1, 3, [5]], ['Install railings', 1, 3, [6, 7, 3]]] },
    { co: 'Cedar Flats Builders', acts: [['Excavate and form footings', 1, 3, []], ['Pour footings and slab', 1, 3, [0]], ['Order roof trusses', 4, 10, [0]], ['Frame the walls', 2, 5, [1]], ['Set the trusses', 1, 2, [3, 2]], ['Roofing and siding', 3, 6, [4]]] },
    { co: 'Cedar Flats Builders', acts: [['Excavate and form footings', 1, 3, []], ['Pour footings and slab', 1, 3, [0]], ['Order roof trusses', 1, 1, [0]], ['Truss delivery', 4, 10, [2]], ['Frame the walls', 2, 5, [1]], ['Set the trusses', 1, 2, [4, 3]], ['Roofing and siding', 3, 6, [5]]] },
    { co: 'Cedar Flats Builders', acts: [['Excavate and form footings', 1, 3, []], ['Pour footings and slab', 1, 3, [0]], ['Order roof trusses', 1, 1, [0]], ['Truss delivery', 4, 10, [2]], ['Frame the walls', 2, 5, [1]], ['Set the trusses', 1, 2, [4, 3]], ['Install doors and windows', 1, 2, [4]], ['Roofing and siding', 3, 6, [5]], ['Final inspection', 1, 1, [6, 7]]] },
    { co: 'Quorvale Mechanical', acts: [['Lay out the washroom', 1, 1, []], ['Demolition', 1, 3, [0]], ['Order fixtures', 3, 10, [0]], ['Rough-in plumbing', 2, 4, [1]], ['Close in the walls', 2, 4, [3]], ['Set fixtures', 1, 3, [4, 2]]] },
    { co: 'Quorvale Mechanical', acts: [['Lay out the washroom', 1, 1, []], ['Demolition', 1, 3, [0]], ['Order fixtures', 1, 1, [0]], ['Fixture delivery', 3, 9, [2]], ['Rough-in plumbing', 2, 4, [1]], ['Inspection of rough-ins', 1, 1, [4]], ['Drywall and paint', 3, 5, [5]], ['Set fixtures', 1, 3, [6, 3]]] },
    { co: 'Quorvale Mechanical', acts: [['Lay out the washroom', 1, 1, []], ['Demolition', 1, 3, [0]], ['Order fixtures', 1, 1, [0]], ['Fixture delivery', 3, 9, [2]], ['Rough-in plumbing', 2, 4, [1]], ['Rough-in electrical', 1, 3, [1]], ['Inspection of rough-ins', 1, 1, [4, 5]], ['Drywall and paint', 3, 5, [6]], ['Set fixtures', 1, 3, [7, 3]]] }
  ];
  var NETCOS = ['Riverbend Decks', 'Cedar Flats Builders', 'Quorvale Mechanical'];
  /* small: the six-activity networks (level 2). Otherwise the bigger networks, which have an order and delivery chain. */
  function makeNet(R, small) {
    var job = R.pick(NETTPL.filter(function (j) { return small ? j.acts.length === 6 : j.acts.length > 6; })), A, t = 0;
    do {
      A = job.acts.map(function (x, k) { return { id: letters(k), name: x[0], d: R.int(x[1], x[2]), pred: x[3].slice().sort(function (p, q) { return p - q; }), succ: [] }; });
      A.forEach(function (a, k) { a.pred.forEach(function (p) { A[p].succ.push(k); }); });
      netPasses(A);
    } while (!A.some(function (a) { return a.TF > 0; }) && ++t < 200);
    return { job: job, A: A, len: Math.max.apply(null, A.map(function (a) { return a.EF; })) };
  }
  function netPasses(A, useMin) {
    A.forEach(function (a) { a.ES = a.pred.length ? A[a.pred[0]].EF : 0; a.pred.forEach(function (p) { a.ES = useMin ? Math.min(a.ES, A[p].EF) : Math.max(a.ES, A[p].EF); }); a.EF = a.ES + a.d; });
    var len = Math.max.apply(null, A.map(function (a) { return a.EF; }));
    for (var i = A.length - 1; i >= 0; i--) {
      var a = A[i];
      a.LF = a.succ.length ? Math.min.apply(null, a.succ.map(function (s) { return A[s].LS; })) : len;
      a.LS = a.LF - a.d; a.TF = a.LS - a.ES;
      a.FF = a.succ.length ? Math.min.apply(null, a.succ.map(function (s) { return A[s].ES; })) - a.EF : len - a.EF;
    }
    return len;
  }
  function netTable(N) {
    return tbl(['ID', 'Activity', 'Days', 'Prede&shy;cessors'], N.A.map(function (a) { return [a.id, esc(a.name), String(a.d), a.pred.length ? a.pred.map(letters).join(', ') : 'none']; }));
  }
  function netWrongs(N) {
    var A = N.A, n = A.length, paths = [];
    (function walk(i, path) { path = path.concat([i]); if (!A[i].succ.length) { paths.push(path); return; } A[i].succ.forEach(function (s) { walk(s, path); }); })(0, []);
    var most = paths.reduce(function (b, p) { var L = sum(p.map(function (i) { return A[i].d; })); return !b || p.length > b.c || (p.length === b.c && L < b.L) ? { c: p.length, L: L } : b; }, null);
    var copy = A.map(function (a) { return { d: a.d, pred: a.pred, succ: a.succ }; });
    return { total: sum(A.map(function (a) { return a.d; })), most: most.L, minLen: netPasses(copy, true) };
  }
  function passSteps(N) {
    var A = N.A;
    return A.map(function (a) {
      var f = a.pred.length ? (a.pred.length > 1 ? 'merge of ' + a.pred.map(function (p) { return letters(p) + ' (EF ' + A[p].EF + ')'; }).join(' and ') + ', take the largest: ' : 'follows ' + letters(a.pred[0]) + ': ') + 'ES = ' + a.ES : 'start: ES = 0';
      return [a.id + ' ' + a.name, f + ', EF = ' + a.ES + ' + ' + a.d + ' = ' + a.EF + '. LF = ' + a.LF + ', LS = ' + a.LS + ', TF = ' + a.TF];
    }).concat([['Project duration', 'The largest EF: ' + N.len + ' working days. Critical path: ' + A.filter(function (a) { return a.TF === 0; }).map(function (a) { return a.id; }).join(', ') + '.']]);
  }
  var CRIT = ['Critical (TF = 0)', 'Not critical (has float)'];
  reg('numeracy-forward-backward-pass', 'Forward and backward pass', [2, 3], null, function (R, level) {
    var N = makeNet(R, level === 2), A = N.A, W = netWrongs(N), ask = R.pick(level === 2 ? ['len', 'es', 'classify'] : ['len', 'table', 'table', 'classify', 'one']);
    var intro = '<p>' + N.job.co + ' (fictional) has this predecessor table. All links are finish-to-start with no lag. Use the day-number rule from lesson 20: the first activity has ES = 0, EF = ES + Dur, and a successor\'s ES is its predecessor\'s EF.</p>' + netTable(N);
    var st = passSteps(N);
    var lenFb = [{ value: W.total, hint: 'You added every duration. Parallel paths overlap in time, so the duration is the longest path, not the sum.' },
      { value: W.most, hint: 'That path has the most activities, but not the most days. The critical path is the longest in days.' },
      { value: W.minLen, hint: 'At a merge, take the largest EF of the predecessors. An activity waits for its latest predecessor.' }];
    if (ask === 'len') return days({ prompt: intro + '<p>Run the forward pass. How many working days does the job take?</p>', label: 'Project duration', answer: N.len, steps: st, answerText: N.len + ' working days', feedback: lenFb });
    var merges = A.filter(function (a) { return a.pred.length > 1 && Math.min.apply(null, a.pred.map(function (p) { return A[p].EF; })) !== a.ES; });
    if (ask === 'es' || ask === 'one') {
      if (ask === 'es' && merges.length) {
        var m = R.pick(merges), mn = Math.min.apply(null, m.pred.map(function (p) { return A[p].EF; }));
        return days({ prompt: intro + '<p>What is the early start (ES) of activity ' + m.id + ', ' + esc(lc(m.name)) + '?</p>', label: 'ES of ' + m.id, answer: m.ES, steps: st, answerText: 'ES = ' + m.ES,
          feedback: [{ value: mn, hint: m.id + ' is a merge. Take the largest predecessor EF, not the smallest: it waits for the latest one.' }, { value: m.ES + 1, hint: 'There is no +1 with our day-number rule. ES of a successor = the predecessor\'s EF.' }, { value: m.EF, hint: 'That is the early finish. ES is when it can start.' }] });
      }
      var x = R.pick(A.filter(function (a) { return a.TF > 0; })), which = R.pick(['LS', 'TF']);
      var bursts = x.succ.length > 1;
      return days({ prompt: intro + '<p>Run both passes. What is the ' + (which === 'LS' ? 'late start (LS)' : 'total float (TF)') + ' of activity ' + x.id + ', ' + esc(lc(x.name)) + '?</p>', label: which + ' of ' + x.id, answer: x[which], steps: st, answerText: which + ' = ' + x[which],
        feedback: [{ value: which === 'LS' ? x.ES : 0, hint: which === 'LS' ? 'That is the early start. LS = LF − Dur, from the backward pass.' : 'This activity is not on the critical path. TF = LS − ES.' },
          { value: which === 'LS' ? x.LF : x.LF - x.ES, hint: which === 'LS' ? 'That is the late finish. LS = LF − Dur.' : 'TF = LS − ES, or LF − EF. Do not mix a late finish with an early start.' }]
          .concat(bursts ? [{ value: which === 'LS' ? Math.max.apply(null, x.succ.map(function (s) { return A[s].LS; })) - x.d : Math.max.apply(null, x.succ.map(function (s) { return A[s].LS; })) - x.EF, hint: 'At a burst, take the smallest LS of the successors. The activity must not hold up any of them.' }] : []) });
    }
    if (ask === 'classify') {
      var fb = [];
      A.forEach(function (a, i) { fb.push({ card: i, bucket: a.TF === 0 ? 1 : 0, hint: a.id + ' has TF = ' + a.LS + ' − ' + a.ES + ' = ' + a.TF + '. ' + (a.TF === 0 ? 'No float: it is critical.' : 'It has float, so it is not critical.') }); });
      return { type: 'classify', prompt: intro + '<p>Run both passes, then sort each activity.</p>', legend: 'Critical or not?', cards: A.map(function (a) { return a.id + ' ' + a.name; }), buckets: CRIT,
        answer: A.map(function (a) { return a.TF === 0 ? 0 : 1; }), steps: st, answerText: 'Critical: ' + A.filter(function (a) { return a.TF === 0; }).map(function (a) { return a.id; }).join(', ') + '. Not critical: ' + A.filter(function (a) { return a.TF > 0; }).map(function (a) { return a.id; }).join(', ') + '.', feedback: fb };
    }
    var rows = A.map(function (a) { var c = function (v) { return { answer: v, dp: 0, tol: 0 }; }; return [a.id, String(a.d), c(a.ES), c(a.EF), c(a.LS), c(a.LF), c(a.TF)]; });
    var tfb = [];
    A.forEach(function (a, i) {
      if (a.pred.length > 1) { var mn2 = Math.min.apply(null, a.pred.map(function (p) { return A[p].EF; })); tfb.push({ cell: 5 * i, value: mn2, hint: a.id + ' is a merge: take the largest predecessor EF.' }); }
      if (a.succ.length > 1) { var mx = Math.max.apply(null, a.succ.map(function (s) { return A[s].LS; })); tfb.push({ cell: 5 * i + 3, value: mx, hint: a.id + ' is a burst: take the smallest successor LS.' }); }
      tfb.push({ cell: 5 * i + 4, value: a.LF - a.ES, hint: a.id + ': TF = LS − ES, or LF − EF.' });
    });
    return { type: 'table', prompt: intro + '<p>Fill in the forward pass (ES, EF) and the backward pass (LS, LF), then the total float. The activities are listed by ID, as in the table above.</p>', caption: 'Forward and backward pass, in working days',
      head: ['ID', 'Dur', 'ES', 'EF', 'LS', 'LF', 'TF'], rows: rows, steps: st, answerText: 'Project duration ' + N.len + ' days. ' + A.map(function (a) { return a.id + ' ' + a.ES + '/' + a.EF + '/' + a.LS + '/' + a.LF + ', TF ' + a.TF; }).join('. ') + '.', feedback: tfb };
  });

  reg('numeracy-free-vs-total-float', 'Free float and total float', [3], null, function (R) {
    var N, xs, t = 0;
    do { N = makeNet(R, false); xs = N.A.filter(function (a) { return a.TF > 0 && a.FF !== a.TF; }); } while (!xs.length && ++t < 50);
    if (!xs.length) xs = N.A.filter(function (a) { return a.TF > 0; });
    var A = N.A, x = R.pick(xs), ask = R.chance(0.75) ? 'FF' : 'TF', st = passSteps(N);
    var ffStep = [x.id + ' free float', x.succ.length ? 'Smallest successor ES (' + x.succ.map(function (s) { return letters(s) + ' ' + A[s].ES; }).join(', ') + ') − EF ' + x.EF + ' = ' + x.FF : 'No successor: duration ' + N.len + ' − EF ' + x.EF + ' = ' + x.FF];
    var maxES = x.succ.length ? Math.max.apply(null, x.succ.map(function (s) { return A[s].ES; })) - x.EF : null;
    return days({
      prompt: '<p>' + N.job.co + ' (fictional) has this predecessor table. All links are finish-to-start with no lag. Use the day-number rule from lesson 20.</p>' + netTable(N) +
        '<p>Run both passes. What is the ' + (ask === 'FF' ? '<b>free float</b>' : '<b>total float</b>') + ' of activity ' + x.id + ', ' + esc(lc(x.name)) + '?</p>',
      label: ask + ' of ' + x.id, answer: x[ask], steps: st.concat([ffStep, [x.id + ' total float', 'TF = LS − ES = ' + x.LS + ' − ' + x.ES + ' = ' + x.TF]]), answerText: ask + ' = ' + x[ask] + ' (FF ' + x.FF + ', TF ' + x.TF + ')',
      feedback: ask === 'FF' ? [{ value: x.TF, hint: 'That is the total float, how far ' + x.id + ' can slip before the job is late. Free float is how far it can slip before any successor starts late.' }].concat(maxES != null ? [{ value: maxES, hint: 'Use the smallest successor ES. ' + x.id + ' must not make any successor start late.' }] : [])
        : [{ value: x.FF, hint: 'That is the free float. Total float = LS − ES.' }]
    });
  });

  /* numeracy-crash-cheapest: crash the critical path at the lowest cost */
  var CRASHJOBS = [
    { co: 'Riverbend Decks', path: ['Set posts and beams', 'Install joists', 'Install decking', 'Install railings', 'Build stairs'], side: 'Order railing hardware' },
    { co: 'Cedar Flats Builders', path: ['Frame the walls', 'Set the trusses', 'Sheathe the roof', 'Shingle the roof', 'Hang the drywall'], side: 'Build the garden shed' },
    { co: 'Lakeview Concrete Forming', path: ['Excavate', 'Form the footings', 'Pour the footings', 'Form the walls', 'Pour the walls'], side: 'Install the drain tile' }
  ];
  reg('numeracy-crash-cheapest', 'Crash the schedule at the lowest cost', [3], ['slope'], function (R, level, o) {
    var job = R.pick(CRASHJOBS), np = R.int(3, 5), slopes = R.sample([100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750, 800, 850, 900], np + 1).sort(function (a, b) { return a - b; });
    var side = { name: job.side, s: slopes[0], mx: R.int(1, 3), crit: false };
    var acts = R.shuffle(slopes.slice(1)).map(function (s, i) { return { name: job.path[i], s: s, mx: R.int(1, 3), crit: true }; });
    var avail = sum(acts.map(function (a) { return a.mx; })), k = R.int(1, Math.min(4, avail)), fl = k + R.int(1, 4);
    var isSlope = o.form === 'slope';
    acts.concat([side]).forEach(function (a) { a.nd = a.mx + R.int(1, 4); a.nc = R.step(800, 4000, 100); a.cd = a.nd - a.mx; a.cc = a.nc + a.s * a.mx; });
    function greedy(list, ignoreMax) { var left = k, cost = 0, plan = []; list.slice().sort(function (a, b) { return a.s - b.s; }).forEach(function (a) { var d = Math.min(left, ignoreMax ? left : a.mx); if (d > 0) { cost += d * a.s; left -= d; plan.push([a, d]); } }); return { cost: cost, plan: plan }; }
    var G = greedy(acts), all = acts.concat([side]);
    var rows = all.map(function (a) { return isSlope ? [esc(a.name), a.nd + ' → ' + a.cd, dol(a.nc) + ' → ' + dol(a.cc), a.crit ? '0' : String(fl)] : [esc(a.name), dol(a.s), String(a.mx), a.crit ? '0' : String(fl)]; });
    var prompt = '<p>' + job.co + ' (fictional) must finish <b>' + k + ' working ' + plural(k, 'day', 'days') + '</b> sooner. The critical path is one chain: ' + acts.map(function (a) { return a.name; }).join(', ') + '. ' + job.side + ' is on a side path. The costs are made up for practice.</p>' +
      tbl(isSlope ? ['Activity', 'Days, normal → crash', 'Cost, normal → crash', 'Total float'] : ['Activity', 'Cost per day saved', 'Most days it can save', 'Total float'], rows);
    var st = (isSlope ? all.map(function (a) { return ['Cost slope, ' + a.name, '(' + dol(a.cc) + ' − ' + dol(a.nc) + ') ÷ (' + a.nd + ' − ' + a.cd + ') = ' + dol(a.s) + ' a day']; }) : [])
      .concat([['Skip the side path.', job.side + ' has ' + fl + ' days of float. Crashing it would not move the finish.']])
      .concat(G.plan.map(function (p) { return ['Crash ' + p[0].name + ', the cheapest critical activity left.', p[1] + ' × ' + dol(p[0].s) + ' = ' + dol(p[1] * p[0].s)]; }))
      .concat([['Total extra cost.', (G.plan.length > 1 ? G.plan.map(function (p) { return dol(p[1] * p[0].s); }).join(' + ') + ' = ' : '') + dol(G.cost)]]);
    if (R.chance(0.35)) {
      var cheapest = acts.reduce(function (b, a) { return a.s < b.s ? a : b; }), opts = all.map(function (a) { return a.name; }), ans = all.indexOf(cheapest), fb = [];
      all.forEach(function (a, i) { if (i !== ans) fb.push({ choice: i, hint: a.crit ? a.name + ' costs ' + dol(a.s) + ' a day. ' + cheapest.name + ' is cheaper.' : a.name + ' is not critical. It has ' + fl + ' days of float, so crashing it would not move the finish.' }); });
      return choice({ prompt: prompt + '<p>Which activity do you crash first?</p>', legend: 'Crash first', options: opts, answer: ans, shuffle: true, steps: st, answerText: cheapest.name + ', the critical activity with the lowest cost per day (' + dol(cheapest.s) + ').', feedback: fb });
    }
    var withSide = greedy(all), maxFirst = (function () { var left = k, cost = 0; acts.slice().sort(function (a, b) { return b.s - a.s; }).forEach(function (a) { var d = Math.min(left, a.mx); cost += d * a.s; left -= d; }); return cost; })();
    return money({ prompt: prompt + '<p>What is the lowest extra cost to finish ' + k + ' ' + plural(k, 'day', 'days') + ' sooner?</p>', label: 'Extra cost', answer: G.cost, tol: 0, steps: st, answerText: dol(G.cost),
      feedback: [{ value: withSide.cost, hint: job.side + ' is not critical. Crashing it does not move the finish date, so the money is wasted.' }, { value: maxFirst, hint: 'Start with the lowest cost per day, not the highest.' },
        { value: greedy(acts, true).cost, hint: 'Each activity can only save so many days. Check the most days it can save, then move to the next cheapest.' }] });
  });

  /* numeracy-negative-float: the owner's finish date is earlier than the calculated finish */
  reg('numeracy-negative-float', 'Negative float from an owner\'s finish date', [2], null, function (R) {
    var calc = R.int(20, 60), dlt = R.int(3, 8) * (R.chance(0.7) ? -1 : 1), req = calc + dlt, fl = req - calc, rec = Math.max(0, -fl), ask = R.pick(['float', 'recover']);
    var co = R.pick(NETCOS);
    var intro = '<p>' + co + ' (fictional) ran the forward pass: the job finishes on <b>day ' + calc + '</b>. The owner\'s move-in date needs it finished by <b>day ' + req + '</b>. The backward pass starts from the owner\'s date. Use the owner\'s date as the upper limit on every LF.</p>';
    var st = [['Float on the critical path = required finish − calculated finish.', req + ' − ' + calc + ' = ' + U.fmt(fl, 0)], ['Days to recover.', fl < 0 ? 'The float is ' + U.fmt(fl, 0) + ', so the crew must recover ' + rec + ' days.' : 'The float is not negative, so nothing needs recovering.']];
    if (ask === 'float') return days({ prompt: intro + '<p>What is the total float on the critical path? Write a minus number if it is negative.</p>', label: 'Float', answer: fl, steps: st.slice(0, 1), answerText: U.fmt(fl, 0) + ' days',
      feedback: [{ value: -fl, hint: 'Required finish − calculated finish, in that order. When the owner\'s date is earlier, the float is negative.' }, { value: 0, hint: 'The critical path has zero float only when the backward pass starts from the calculated finish. Here it starts from the owner\'s date.' }] });
    return days({ prompt: intro + '<p>How many working days does the crew need to recover? Write 0 if none.</p>', label: 'Days to recover', answer: rec, steps: st, answerText: rec + ' days',
      feedback: fl < 0 ? [{ value: fl, hint: 'Give the recovery as a plus number of days: the size of the negative float.' }] : [{ value: fl, hint: 'The owner\'s date is later than the calculated finish, so there is float to spare and nothing to recover.' }] });
  });

  /* numeracy-date-constraint: start-no-earlier-than */
  var SNET = [['Footing inspection', function (d) { return 'the inspector\'s first free slot is working day ' + (d + 1); }], ['Set the steel beams', function (d) { return 'the steel arrives at the end of day ' + d; }],
    ['Pour the slab', function (d) { return 'the pump truck is booked from working day ' + (d + 1); }], ['Install the windows', function (d) { return 'the windows arrive at the end of day ' + d; }]];
  reg('numeracy-date-constraint', 'Dates you cannot move: start no earlier than', [2], null, function (R) {
    var c = R.pick(SNET), les = R.int(5, 30), con = R.int(3, 35), d = R.int(1, 6);
    while (con === les) con = R.int(3, 35);
    var ES = Math.max(les, con), EF = ES + d, other = ES === les ? con : les;
    return {
      type: 'table',
      prompt: '<p>Activity <b>' + c[0] + '</b> takes ' + d + ' ' + plural(d, 'day', 'days') + '. The forward pass through its predecessors gives a logic early start of <b>ES = ' + les + '</b>. It also has a start-no-earlier-than constraint: ' + c[1](con) + ', entered in the schedule as <b>ES no earlier than ' + con + '</b>. Use the day-number rule from lesson 20.</p><p>Find its ES and EF.</p>',
      caption: 'With the constraint', head: ['Value', 'Day'], rows: [['ES', { answer: ES, dp: 0, tol: 0 }], ['EF', { answer: EF, dp: 0, tol: 0 }]],
      steps: [['ES = the larger of the logic ES and the constraint day.', 'larger of ' + les + ' and ' + con + ' = ' + ES], ['EF = ES + Dur.', ES + ' + ' + d + ' = ' + EF]],
      answerText: 'ES ' + ES + ', EF ' + EF,
      feedback: [{ cell: 0, value: other, hint: other === con ? 'The logic ES is later than the constraint. The constraint only stops an earlier start: take the larger.' : 'The activity cannot start before the constraint day. Take the larger of the two.' },
        { cell: 1, value: other + d, hint: 'Add the duration to the ES you chose, ' + ES + '.' }, { cell: 1, value: ES + d - 1, hint: 'Our day-number rule: EF = ES + Dur, with no −1.' }]
    };
  });

  /* numeracy-status-update: forecast finish and finish variance from remaining days or percent complete */
  var STATACT = ['Frame the walls', 'Rough-in plumbing', 'Install the roof trusses', 'Hang the drywall', 'Pour and finish the slab', 'Install the handrail'];
  reg('numeracy-status-update', 'Weekly status update: forecast finish and variance', [2], null, function (R) {
    var name = R.pick(STATACT), dur = R.int(3, 15), bs = R.int(5, 40), bf = bs + dur, as = bs + R.int(-1, 3), S, wk, rem, pc = null, t = 0;
    do {
      S = as + R.int(1, dur - 1); wk = S - as; pc = null;
      if (R.chance(0.5)) rem = Math.max(1, dur - wk + R.int(-3, 3));
      else { var p0 = wk / dur * 100; pc = R.step(Math.max(10, Math.ceil((p0 - 20) / 10) * 10), Math.min(90, Math.floor((p0 + 20) / 10) * 10), 10); rem = ceil(dur * (1 - pc / 100)); }
    } while ((S + rem === bf) && ++t < 50);
    var fc = S + rem, v = fc - bf;
    var info = pc == null ? 'the foreman says <b>' + rem + ' working ' + plural(rem, 'day', 'days') + '</b> of work ' + plural(rem, 'remains', 'remain') : 'the foreman reports <b>' + pc + '% of the work</b> done (the activity was planned at ' + dur + ' days)';
    var st = (pc == null ? [] : [['Remaining days = duration × (1 − percent ÷ 100), rounded up.', dur + ' × ' + n(1 - pc / 100) + ' = ' + n(dur * (1 - pc / 100)) + ', so ' + rem]])
      .concat([['Forecast finish = status day + remaining days (work resumes on day ' + (S + 1) + ').', S + ' + ' + rem + ' = day ' + fc], ['Finish variance = forecast − baseline finish.', fc + ' − ' + bf + ' = ' + U.fmt(v, 0) + (v > 0 ? ' (late)' : v < 0 ? ' (early)' : '')]]);
    var fb = [{ cell: 0, value: fc - 1, hint: 'The status date is the end of day ' + S + '. That day is already worked, so do not count it again: work resumes on day ' + (S + 1) + '.' },
      { cell: 1, value: bf - fc, hint: 'Forecast − baseline, in that order. A late finish is a plus number.' }, { cell: 1, value: fc - 1 - bf, hint: 'Check the forecast first: status day + remaining days.' }];
    if (pc != null) { var remT = dur - wk; fb.push({ cell: 0, value: S + remT, hint: 'Use the percent of work done, not the days that have gone by.' }); }
    return {
      type: 'table',
      prompt: '<p>A Gantt chart shows <b>' + name + '</b> with a baseline of ' + dur + ' working days, from working day ' + (bs + 1) + ' to day ' + bf + ' (finish day ' + bf + '). It actually started on working day ' + (as + 1) + '. The status date is the <b>end of working day ' + S + '</b>, and ' + info + '.</p>' +
        '<p>Find the forecast finish day and the finish variance in working days (late is a plus number).</p>',
      caption: 'Status update', head: ['Value', 'Working days'], rows: [['Forecast finish day', { answer: fc, dp: 0, tol: 0 }], ['Finish variance', { answer: v, dp: 0, tol: 0 }]],
      steps: st, answerText: 'Forecast finish day ' + fc + ', variance ' + (v > 0 ? '+' : '') + U.fmt(v, 0) + ' ' + plural(Math.abs(v), 'day', 'days'), feedback: fb
    };
  });

  /* numeracy-network-errors: find the logic error in a predecessor table */
  var BASENETS = [
    { name: 'deck', rows: [['A', 'Lay out and dig post holes', 1, []], ['B', 'Pour pier footings', 1, ['A']], ['C', 'Footing inspection', 1, ['B']], ['D', 'Set posts and beams', 2, ['C']], ['E', 'Install joists', 2, ['D']], ['F', 'Install decking', 2, ['E']], ['G', 'Cut stair stringers', 1, ['A']], ['H', 'Build stairs', 1, ['F', 'G']], ['I', 'Install railings', 2, ['F']], ['J', 'Final inspection', 1, ['H', 'I']]], insp: 'C' },
    { name: 'washroom rough-in', rows: [['A', 'Lay out fixture locations', 1, []], ['B', 'Cut floor openings', 1, ['A']], ['C', 'Install drain and vent pipe', 3, ['B']], ['D', 'Plumbing rough-in inspection', 1, ['C']], ['E', 'Install water lines', 2, ['B']], ['F', 'Pressure test the water lines', 1, ['E']], ['G', 'Close in the walls', 2, ['D', 'F']], ['H', 'Set fixtures', 2, ['G']]], insp: 'D' },
    { name: 'steel handrail', rows: [['A', 'Field measure', 1, []], ['B', 'Shop drawings', 2, ['A']], ['C', 'Order steel', 3, ['B']], ['D', 'Fabricate sections', 4, ['C']], ['E', 'Shop weld inspection', 1, ['D']], ['F', 'Prime and deliver', 1, ['E']], ['G', 'Set anchors on site', 1, ['B']], ['H', 'Install the handrail', 2, ['F', 'G']], ['I', 'Final walk-through', 1, ['H']]], insp: 'E' }
  ];
  var ERRTYPES = ['An open end: a missing successor', 'A loop: two activities wait for each other', 'An inspection typed as a lag'];
  var ERRWHY = ['An open end hides delay: nothing waits for it, so if it runs late no later activity moves, and nobody sees it until it pushes past the finish.', 'A loop cannot be calculated: each activity waits for the other, so the schedule never gets a date.',
    'Work typed as a lag hides a crew and an inspector. The finish date can be wrong: a late or failed inspection cannot move it, because nobody books or tracks an inspection hidden in a lag.'];
  var ERRLOOK = ['Look for an activity that later work should wait for, but that no other row lists as a predecessor. The job\'s last activity is meant to have no successor.', 'Look for two rows that each list the other as a predecessor.', 'Look for a lag such as FS+1 with a note about an inspection, where the inspection is not its own row.'];
  reg('numeracy-network-errors', 'Find the logic error', [2], ['type', 'row'], function (R, level, o) {
    var base = R.pick(BASENETS), rows = base.rows.map(function (r) { return { id: r[0], name: r[1], d: r[2], p: r[3].slice(), note: '' }; });
    var form = o.form || R.pick(['type', 'row']), et = form === 'row' ? R.pick([0, 2]) : R.int(0, 2), bad;
    function byId(id) { return rows.filter(function (r) { return r.id === id; })[0]; }
    if (et === 0) {
      var cands = rows.filter(function (r, i) { return i > 0 && i < rows.length - 1 && r.p.length === 1 && rows.some(function (s) { return s.p.indexOf(r.id) >= 0; }); });
      var X = R.pick(cands);
      rows.forEach(function (s) { var k = s.p.indexOf(X.id); if (k >= 0) { s.p.splice(k, 1); X.p.forEach(function (q) { if (s.p.indexOf(q) < 0) s.p.push(q); }); s.p.sort(); } });
      bad = X.id;
    } else if (et === 1) {
      var Y = R.pick(rows.filter(function (r, i) { return i > 1 && r.p.length; })), Pp = byId(Y.p[0]);
      Pp.p.push(Y.id); bad = Y.id;
    } else {
      var I = byId(base.insp), nxt = rows.filter(function (s) { return s.p.indexOf(I.id) >= 0; })[0];
      nxt.p = nxt.p.map(function (q) { return q === I.id ? I.p[0] + ' FS+' + I.d : q; }); nxt.note = 'lag waits for the ' + I.name.toLowerCase();
      rows = rows.filter(function (r) { return r !== I; }); bad = nxt.id;
    }
    var html = tbl(['ID', 'Activity', 'Days', 'Prede&shy;cessors'], rows.map(function (r) { return [r.id, esc(r.name), String(r.d), (r.p.length ? r.p.join(', ') : 'none') + (r.note ? ' (' + r.note + ')' : '')]; }));
    var intro = '<p>A scheduler typed this predecessor table for a ' + base.name + ' (fictional job). It has one logic error.</p>' + html;
    var st = [['The error', ERRTYPES[et] + (et === 0 || et === 2 ? ', in row ' + bad : '') + '.'], ['What it does to the finish date', ERRWHY[et]]];
    if (form === 'row') {
      var opts = rows.map(function (r) { return r.id + ' ' + r.name; }), ans = rows.map(function (r) { return r.id; }).indexOf(bad), fb = [];
      opts.forEach(function (_, i) { if (i !== ans) fb.push({ choice: i, hint: ERRLOOK[et] + ' Row ' + rows[i].id + ' is fine.' }); });
      return choice({ prompt: intro + '<p>The error is <b>' + lc(ERRTYPES[et]) + '</b>.' + (et === 0 ? ' It is an activity with no successor that later work should wait for, not the job\'s finishing activity.' : '') + ' Which row is it in?</p>', legend: 'Which row?', options: opts, answer: ans, steps: st, answerText: 'Row ' + bad + '. ' + ERRWHY[et], feedback: fb });
    }
    var fbt = [];
    ERRTYPES.forEach(function (_, i) { if (i !== et) fbt.push({ choice: i, hint: ERRLOOK[i] + ' That is not in this table.' }); });
    return choice({ prompt: intro + '<p>What kind of error is it?</p>', legend: 'What is wrong?', options: ERRTYPES, answer: et, steps: st, answerText: ERRTYPES[et] + '. ' + ERRWHY[et], feedback: fbt });
  });

  /* ============ Numeracy 35: material waste ============ */
  function t2(x) { return U.fmt(x, 2); }
  /* The hauler's prices and rules are this fictional job's own data. No region or bylaw is named. */
  var STREAMS = [['wood', 'Clean wood', 0.8, 3.5], ['metal', 'Metal', 0.1, 1.0], ['drywall', 'Drywall', 0.3, 2.0], ['cardboard', 'Cardboard', 0.05, 0.4]];
  reg('numeracy-waste-diversion-rate', 'Diversion rate and the hauler\'s bill', [2, 3], null, function (R, level) {
    var fee = { wood: R.step(70, 100, 5), metal: R.step(0, 20, 5), drywall: R.step(110, 140, 5), cardboard: R.step(20, 50, 5), garbage: R.step(160, 200, 5) };
    var tn = {}, T, g;
    STREAMS.forEach(function (s) { tn[s[0]] = R.dec(s[2], s[3], 2); });
    tn.garbage = R.dec(0.5, 4, 2); g = tn.garbage;
    var keys = ['wood', 'metal', 'drywall', 'cardboard', 'garbage'], label = { wood: 'Clean wood', metal: 'Metal', drywall: 'Drywall', cardboard: 'Cardboard', garbage: 'Mixed garbage' };
    T = rnd(sum(keys.map(function (k) { return tn[k]; })), 2);
    var dv = (T - g) / T * 100, bill = r2(sum(keys.map(function (k) { return tn[k] * fee[k]; })));
    var ms = R.pick(['wood', 'drywall', 'cardboard', 'metal']), m = Math.min(R.dec(0.1, 1, 2), rnd(g - 0.05, 2)), save = r2(m * (fee.garbage - fee[ms])), ndv = (T - g + m) / T * 100;
    var tbl1 = tbl(['Stream', 'Tonnes', 'Fee per tonne'], keys.map(function (k) { return [label[k], t2(tn[k]), dol(fee[k])]; }));
    var intro = '<p>A small contractor (fictional) is renovating the washroom block of a community centre. The hauler\'s tickets for the job show these tonnes. The fees are this hauler\'s prices on this job.</p>' + tbl1;
    var stT = ['Total tonnes = all streams added.', keys.map(function (k) { return t2(tn[k]); }).join(' + ') + ' = ' + t2(T) + ' t'];
    var stD = ['Diversion rate = (total − garbage) ÷ total × 100.', '(' + t2(T) + ' − ' + t2(g) + ') ÷ ' + t2(T) + ' × 100 = ' + pct1(dv)];
    var stB = ['Bill = tonnes × fee for each stream, added.', keys.map(function (k) { return t2(tn[k]) + ' × ' + dol(fee[k]); }).join(' + ') + ' = ' + dol(bill)];
    if (level === 2) {
      return { type: 'table', prompt: intro + '<p>Find the total tonnes, the diversion rate (the share kept out of the landfill, one decimal place) and the hauler\'s bill.</p>', caption: 'The waste numbers', head: ['Quantity', 'Answer'],
        rows: [['Total tonnes', { answer: T, dp: 2, tol: 0.01, unit: 't', units: ['t'] }], ['Diversion rate', pcell(dv)], ['Hauler\'s bill', $cell(bill)]], steps: [stT, stD, stB],
        answerText: t2(T) + ' t, ' + pct1(dv) + ' diverted, bill ' + dol(bill),
        feedback: [{ cell: 0, value: T - g, hint: 'Add every stream, including the mixed garbage.' }, { cell: 1, value: (T - g) / g * 100, hint: 'Divide by the total tonnes, not by the garbage.' }, { cell: 1, value: g / T * 100, hint: 'That is the share sent to the landfill. Diversion is total − garbage on the top line.' },
          { cell: 1, value: (T - g) / T, tol: 0.001, hint: 'Multiply by 100 to give a percent.' }, { cell: 2, value: T * fee.garbage, hint: 'Each stream has its own fee. Multiply each stream\'s tonnes by its own fee.' }] };
    }
    var stS = ['Saving = tonnes moved × (garbage fee − ' + label[ms].toLowerCase() + ' fee).', t2(m) + ' × (' + dol(fee.garbage) + ' − ' + dol(fee[ms]) + ') = ' + dol(save)];
    var stN = ['New diversion rate: the total stays the same, ' + t2(m) + ' t moves out of garbage.', '(' + t2(T) + ' − ' + t2(g) + ' + ' + t2(m) + ') ÷ ' + t2(T) + ' × 100 = ' + pct1(ndv)];
    return { type: 'table', prompt: intro + '<p>Next week the crew sorts <b>' + t2(m) + ' t</b> of ' + label[ms].toLowerCase() + ' out of the mixed garbage into its own bin. Find the hauler\'s bill this week, the saving from the move, and the new diversion rate (one decimal place).</p>',
      caption: 'Moving one stream out of garbage', head: ['Quantity', 'Answer'], rows: [['Hauler\'s bill this week', $cell(bill)], ['Saving from the move', $cell(save)], ['New diversion rate', pcell(ndv)]], steps: [stB, stT, stS, stN],
      answerText: 'Bill ' + dol(bill) + ', saving ' + dol(save) + ', new diversion rate ' + pct1(ndv),
      feedback: [{ cell: 1, value: m * (fee[ms] - fee.garbage), hint: 'Garbage fee − ' + label[ms].toLowerCase() + ' fee: the garbage fee is the higher one, so the saving is a plus number.' }, { cell: 1, value: m * fee.garbage, hint: 'The moved tonnes still cost the ' + label[ms].toLowerCase() + ' fee. The saving is the difference between the two fees.' },
        { cell: 2, value: (T - g + m) / (T + m) * 100, hint: 'The total stays the same. Moving tonnes between streams does not add any waste.' }, { cell: 2, value: dv, hint: 'Move the ' + t2(m) + ' t out of garbage first, then work the rate.' }, { cell: 2, value: (T - g) / (T - m) * 100, hint: 'The total stays the same. Take the moved tonnes off the garbage only.' }, { cell: 0, value: T * fee.garbage, hint: 'Each stream has its own fee.' }] };
  });

  /* numeracy-sort-site-waste: sort site waste by the bins on site this week */
  var WASTE = [
    { t: 'Clean lumber offcut, 300 mm long', s: 'wood' }, { t: 'Clean 2x6, 2.4 m long, the framer can use it for blocking', s: 'reuse' },
    { t: 'Painted trim', s: 'garbage', note: 'painted' }, { t: 'Pressure-treated offcut', s: 'garbage', note: 'treated' },
    { t: 'Drywall scrap', s: 'drywall' }, { t: 'Copper wire offcuts', s: 'metal' }, { t: 'Steel stud offcuts', s: 'metal' }, { t: 'Full-length steel studs left over, straight and clean', s: 'reuse' },
    { t: 'Flattened cardboard boxes', s: 'cardboard' }, { t: 'Shrink wrap', s: 'garbage' }, { t: 'Aerosol can, partly full', s: 'haz' }, { t: 'Oily rags', s: 'haz', note: 'rags' },
    { t: 'Half can of solvent', s: 'haz' }, { t: 'Used batteries', s: 'haz' }, { t: 'Bent nails swept into a bucket', s: 'metal' },
    { t: 'PVC pipe offcut', s: 'garbage' }, { t: 'Asphalt shingle scraps', s: 'garbage' }, { t: 'Full sheet of plywood, clean and dry', s: 'reuse', note: 'sheet' },
    { t: 'Wood pallet', s: 'wood' }, { t: 'Plastic paint pail with dried latex paint', s: 'garbage' }, { t: 'Fluorescent tube', s: 'haz' }
  ];
  var BINNAME = { wood: 'Clean wood bin', metal: 'Metal bin', drywall: 'Drywall bin', cardboard: 'Cardboard bin' };
  reg('numeracy-sort-site-waste', 'Sort the site waste', [1, 2], null, function (R, level) {
    var bins = R.sample(['wood', 'metal', 'drywall', 'cardboard'], level === 1 ? R.int(3, 4) : 2).sort();
    var reuse = R.sample(WASTE.filter(function (w) { return w.s === 'reuse'; }), R.int(1, 2)), haz = R.sample(WASTE.filter(function (w) { return w.s === 'haz'; }), R.int(1, 2));
    var rest = R.sample(WASTE.filter(function (w) { return w.s !== 'reuse' && w.s !== 'haz'; }), 8 - reuse.length - haz.length), items = R.shuffle(reuse.concat(haz, rest));
    var buckets = ['Reuse on this job'].concat(bins.map(function (b) { return BINNAME[b]; })).concat(['Ask the super: no bin for it this week', 'Keep separate: follow the SDS or the site procedure', 'Garbage bin']);
    var iAsk = buckets.length - 3, iHaz = buckets.length - 2, iG = buckets.length - 1;
    function where(w) { if (w.s === 'reuse') return 0; if (w.s === 'haz') return iHaz; if (w.s === 'garbage') return iG; var k = bins.indexOf(w.s); return k >= 0 ? k + 1 : iAsk; }
    var fb = [];
    items.forEach(function (w, ci) {
      var b = where(w);
      if (w.note === 'rags') fb.push({ card: ci, bucket: iG, hint: 'Oily rags can catch fire on their own. Keep them separate in the container the employer\'s procedure names, never in the garbage.' });
      if (w.note === 'treated' && bins.indexOf('wood') >= 0) fb.push({ card: ci, bucket: 1 + bins.indexOf('wood'), hint: 'This hauler takes clean, unpainted, untreated wood only. Treated wood goes in the garbage bin on this job.' });
      if (w.note === 'painted' && bins.indexOf('wood') >= 0) fb.push({ card: ci, bucket: 1 + bins.indexOf('wood'), hint: 'This hauler takes clean, unpainted wood only. Painted wood goes in the garbage bin on this job.' });
      if (w.s === 'reuse') for (var j = 1; j < buckets.length; j++) fb.push({ card: ci, bucket: j, hint: 'This piece is good enough to use on this job. Throwing it away wastes material the job already paid for.' });
      if (w.s === 'haz' && w.note !== 'rags') fb.push({ card: ci, bucket: iG, hint: 'This is hazardous. Keep it separate and follow its safety data sheet (SDS): never a bin, never a drain.' });
      if (b === iAsk) for (var q = 1; q <= bins.length; q++) fb.push({ card: ci, bucket: q, hint: 'There is no bin for this stream this week. Do not put it in another stream\'s bin: ask the super.' });
      if (b > 0 && b <= bins.length) fb.push({ card: ci, bucket: iG, hint: 'There is a bin for this on site this week. Keeping it out of the garbage is cheaper and keeps it out of the landfill.' });
    });
    return {
      type: 'classify',
      prompt: '<p>A small contractor (fictional) is renovating a community centre washroom block. This week the site has these bins: <b>' + bins.map(function (b) { return BINNAME[b].toLowerCase(); }).join(', ') + '</b>, and a garbage bin.</p>' +
        '<p>The hauler\'s rules on this job: only clean, unpainted, untreated wood goes in a wood bin, and painted or treated wood goes in the garbage. Anything with no bin this week goes to the super, not into another bin. Hazardous items stay out of every bin.</p><p>Sort each item.</p>',
      legend: 'Where does each item go?', cards: items.map(function (w) { return w.t; }), buckets: buckets, answer: items.map(where),
      steps: buckets.map(function (bk, k) { var l = items.filter(function (w) { return where(w) === k; }).map(function (w) { return w.t; }); return [bk, l.length ? l.join(', ') : 'nothing this time']; }),
      answerText: items.map(function (w) { return w.t + ': ' + lc(buckets[where(w)]); }).join('. ') + '.', feedback: fb
    };
  });

  /* ============ Numeracy 36: burn-up and burndown ============ */
  var BURNUNITS = [['drywall sheets', 'A taping crew', 'finished'], ['pipe hangers', 'A pipefitting crew', 'hung'], ['concrete anchors', 'An electrical crew', 'set'], ['welded handrail posts', 'A welding crew', 'welded'], ['ceiling tiles', 'A ceiling crew', 'installed']];
  function avgOk(rem, tot, d) { var a = rnd(tot / d, 1); return ceil(rem / (tot / d)) === ceil(rem / a); }
  reg('numeracy-burnup-forecast', 'Burn-up: count finished units and forecast the finish', [2, 3], null, function (R, level) {
    var u = R.pick(BURNUNITS), S, d, r, cnt, done, A, Ad, rem, t = 0;
    do {
      S = R.step(120, 480, 10); d = R.int(3, 8); r = R.int(15, 60);
      cnt = []; for (var i = 0; i < d; i++) cnt.push(Math.round(r * R.dec(0.8, 1.2, 2)));
      done = sum(cnt); A = level === 3 ? Math.max(5, Math.round(S * R.dec(0.03, 0.15, 2) / 5) * 5) : (R.chance(0.5) ? 0 : Math.round(S * R.dec(0.03, 0.15, 2) / 5) * 5); Ad = R.int(1, d - 1); rem = S + A - done;
    } while ((rem <= 0 || done > 0.85 * S || !avgOk(rem, done, d) || rem % (done / d) === 0) && ++t < 300);
    var avg = done / d, avg1 = rnd(avg, 1), left = ceil(rem / avg), fin = d + left;
    var ask = level === 2 ? R.pick(['done', 'avg', 'rem', 'left']) : R.pick(['left', 'fin', 'fin']);
    var intro = '<p>' + u[1] + ' (fictional) has <b>' + S + ' ' + u[0] + '</b> to do. Each afternoon the foreman counts the units ' + u[2] + ':</p>' +
      tbl(['Day', cap('Units ' + u[2])], cnt.map(function (c, i) { return [String(i + 1), String(c)]; })) +
      (A ? '<p>On day ' + Ad + ' the owner added <b>' + A + ' more ' + u[0] + '</b>. The total scope line jumps up.</p>' : '<p>The scope has not changed.</p>');
    var st = [['Done = the daily counts added.', cnt.join(' + ') + ' = ' + done], ['Average per day = done ÷ days.', done + ' ÷ ' + d + ' = ' + nd(avg, 2) + ', about ' + n(avg1, 1)],
      ['Remaining = total scope − done.', (A ? '(' + S + ' + ' + A + ')' : S) + ' − ' + done + ' = ' + rem], ['Days left = remaining ÷ average, rounded up.', rem + ' ÷ ' + n(avg1, 1) + ' = ' + nd(rem / avg1, 2) + ', so ' + left],
      ['Finish day = days worked + days left.', d + ' + ' + left + ' = day ' + fin]];
    var common = [{ value: ceil((S - done) / avg), hint: 'Use the new scope. The owner added ' + A + ' units, so the top line moved.' }, { value: floor(rem / avg), hint: 'Round up. A part day of work still takes a day.' },
      { value: ceil(rem / r), hint: 'Use the real average from the counts, not the planned rate.' }, { value: ceil(rem / (done / (d - 1))), hint: 'Divide the units done by the ' + d + ' days actually worked.' }];
    switch (ask) {
      case 'done': return plain({ prompt: intro + '<p>How many units are done so far?</p>', label: 'Units done', answer: done, steps: st.slice(0, 1), answerText: done + ' ' + u[0], feedback: [{ value: done - cnt[d - 1], hint: 'Add every day, including day ' + d + '.' }, { value: cnt[d - 1], hint: 'That is the last day only. A burn-up keeps a running total.' }] });
      case 'avg': return plain({ prompt: intro + '<p>What is the average finished per day? One decimal place.</p>', label: 'Average per day', answer: avg, dp: 1, tol: 0.1, steps: st.slice(0, 2), answerText: n(avg1, 1) + ' a day',
        feedback: [{ value: done / (d - 1), hint: 'Divide by the number of days worked, ' + d + '.' }, { value: r, hint: 'Use the real counts, not a planned rate.' }] });
      case 'rem': return plain({ prompt: intro + '<p>How many units are left?</p>', label: 'Units left', answer: rem, steps: st.slice(0, 1).concat([st[2]]), answerText: rem + ' ' + u[0],
        feedback: [{ value: S - done, hint: 'The owner added ' + A + ' units. Take the done units off the new total.' }, { value: done, hint: 'That is the number done. Take it off the total scope.' }] });
      case 'left': return days({ prompt: intro + '<p>At the average so far, how many more working days will the crew need? Round up.</p>', label: 'Days left', answer: left, steps: st.slice(0, 4), answerText: left + ' working ' + plural(left, 'day', 'days'), feedback: common });
      default: return days({ prompt: intro + '<p>At the average so far, on which working day will the crew finish? (Days worked + days left, rounded up.)</p>', label: 'Finish day', answer: fin, steps: st, answerText: 'Day ' + fin,
        feedback: common.map(function (f) { return { value: d + f.value, hint: f.hint }; }).concat([{ value: left, hint: 'That is the days left. Add the ' + d + ' days already worked.' }]) });
    }
  });

  reg('numeracy-punch-list-burndown', 'Burndown: will the punch list be done by handover?', [2], null, function (R) {
    var N, d, cl, tot, rem, H, t = 0;
    do { N = R.int(30, 120); d = R.int(3, 6); cl = []; for (var i = 0; i < d; i++) cl.push(R.int(4, 15)); tot = sum(cl); rem = N - tot; H = R.int(2, 10); }
    while ((rem <= 0 || !avgOk(rem, tot, d) || cl[d - 1] === rnd(tot / d, 1)) && ++t < 300);
    var a = tot / d, a1 = rnd(a, 1), D = ceil(rem / a), ok = D <= H, ask = R.pick(['rem', 'avg', 'D', 'choice', 'choice']);
    var intro = '<p>Cedar Flats Builders (fictional) started the handover punch list on a house with <b>' + N + ' items</b>. Each afternoon the super counts the items closed:</p>' +
      tbl(['Day', 'Items closed'], cl.map(function (c, i) { return [String(i + 1), String(c)]; })) + '<p>Handover is in <b>' + H + ' working days</b>.</p>';
    var st = [['Items left = start − items closed.', N + ' − (' + cl.join(' + ') + ') = ' + N + ' − ' + tot + ' = ' + rem], ['Average closed per day.', tot + ' ÷ ' + d + ' = ' + nd(a, 2) + ', about ' + n(a1, 1)],
      ['Days needed = items left ÷ average, rounded up.', rem + ' ÷ ' + n(a1, 1) + ' = ' + nd(rem / a1, 2) + ', so ' + D], ['Compare with handover.', D + (ok ? ' is not more than ' : ' is more than ') + H + (ok ? ': on time.' : ': late, tell the PM now.')]];
    switch (ask) {
      case 'rem': return plain({ prompt: intro + '<p>How many items are left?</p>', label: 'Items left', answer: rem, steps: st.slice(0, 1), answerText: rem + ' items', feedback: [{ value: tot, hint: 'That is the number closed. Take it off the ' + N + ' items.' }] });
      case 'avg': return plain({ prompt: intro + '<p>What is the average closed per day? One decimal place.</p>', label: 'Average per day', answer: a, dp: 1, tol: 0.1, steps: st.slice(0, 2), answerText: n(a1, 1) + ' a day', feedback: [{ value: cl[d - 1], hint: 'Use the average of all the days, not the last day only.' }] });
      case 'D': return days({ prompt: intro + '<p>At the average so far, how many working days will the rest take? Round up.</p>', label: 'Days needed', answer: D, steps: st.slice(0, 3), answerText: D + ' working ' + plural(D, 'day', 'days'),
        feedback: [{ value: floor(rem / a), hint: 'Round up. Rounding down leaves you one day short.' }, { value: ceil(rem / cl[d - 1]), hint: 'Use the average of all the days, not the last day\'s count.' }, { value: ceil(N / a), hint: 'Divide the items left (' + rem + '), not the items you started with.' }] });
      default: return choice({ prompt: intro + '<p>At the average so far, will the punch list be done by handover?</p>', legend: 'On time?', options: ['Yes, on time', 'No, it will be late'], answer: ok ? 0 : 1, steps: st,
        answerText: (ok ? 'On time' : 'Late') + ': ' + D + ' ' + plural(D, 'day', 'days') + ' needed, ' + H + ' ' + plural(H, 'day', 'days') + ' to handover.', feedback: [{ choice: ok ? 1 : 0, hint: 'Work it out: ' + rem + ' items ÷ ' + n(a1, 1) + ' a day = ' + nd(rem / a1, 2) + ', rounded up to ' + D + ' ' + plural(D, 'day', 'days') + '. Compare with ' + H + '.' }] });
    }
  });

  /* ============ Numeracy 37: what quality really costs ============ */
  var CQB = ['Preventing', 'Checking', 'Failure caught in the shop', 'Failure found by the customer'];
  var CQITEMS = [
    ['Welder certification course', 0], ['Building a jig for the railing posts', 0], ['Writing a weld procedure for a new joint', 0], ['Training a helper on the plasma table', 0], ['Pre-job meeting to walk through the drawings', 0],
    ['Servicing the welding machines on schedule', 0], ['Buying a fit-up fixture', 0], ['Reviewing the shop drawings with the customer before cutting', 0],
    ['Weld inspection by a certified inspector', 1], ['Pressure test on the pipe spools', 1], ['Measuring every post before shipping', 1], ['Dye-penetrant test on the welds', 1], ['Checking incoming steel against the mill certificates', 1],
    ['Final dimension check before painting', 1], ['Third-party inspection of the stair stringers', 1],
    ['Scrap steel from a mis-cut', 2], ['Regrinding a bad weld', 2], ['Re-drilling a mis-drilled base plate', 2], ['Repainting a run that peeled in the shop', 2], ['Overtime to redo a wrong batch', 2], ['Replacing a plate warped by overheating', 2], ['Welding wire and gas for redone welds', 2],
    ['Site repair trip for a handrail that did not fit', 3], ['Warranty callback for rust at the welds', 3], ['Crane rental to swap a wrong beam on site', 3], ['Discount given after a late, reworked delivery', 3], ['Next job lost after the customer complained', 3], ['Shipping a replacement part to site', 3], ['Customer\'s lost day while a gate was refitted', 3]
  ];
  reg('numeracy-cost-of-quality', 'Sort and total the cost of quality', [2, 3], ['classify', 'table'], function (R, level, o) {
    var form = o.form || (level === 2 ? 'classify' : 'table'), items, t = 0;
    do { items = R.sample(CQITEMS, form === 'classify' ? R.int(8, 10) : 8).map(function (x) { return { t: x[0], b: x[1], v: R.step(100, 8000, 50) }; }); } while (new Set(items.map(function (x) { return x.b; })).size < 4 && ++t < 100);
    var intro = '<p>Coastline Steel Works (fictional) sorts its quality money into four buckets: preventing problems, checking for them, failures caught in the shop, and failures found by the customer.</p>';
    if (form === 'classify') {
      var fb = [];
      items.forEach(function (x, i) {
        if (x.b === 1) fb.push({ card: i, bucket: 0, hint: 'Inspection finds problems, it does not stop them happening. ' + x.t + ' is checking.' });
        if (x.b === 3) fb.push({ card: i, bucket: 2, hint: x.t + ': the customer found this one, after it left the shop.' });
        if (x.b === 2) fb.push({ card: i, bucket: 3, hint: x.t + ': this was caught before anything left the shop.' });
        if (x.b === 0) fb.push({ card: i, bucket: 1, hint: x.t + ' stops problems before they start. That is preventing.' });
      });
      return { type: 'classify', prompt: intro + '<p>Sort each cost.</p>', legend: 'Which bucket?', cards: items.map(function (x) { return x.t + ', ' + dol(x.v); }), buckets: CQB, answer: items.map(function (x) { return x.b; }),
        steps: CQB.map(function (bk, k) { var l = items.filter(function (x) { return x.b === k; }); return [bk, l.length ? l.map(function (x) { return x.t; }).join(', ') : 'none']; }),
        answerText: CQB.map(function (bk, k) { return bk + ': ' + items.filter(function (x) { return x.b === k; }).map(function (x) { return x.t; }).join(', '); }).join('. ') + '.', feedback: fb };
    }
    var tots = CQB.map(function (_, k) { return sum(items.filter(function (x) { return x.b === k; }).map(function (x) { return x.v; })); }), all = sum(tots);
    var CQS = ['Preventing', 'Checking', 'Shop failures', 'Customer failures'];
    var rows = CQB.map(function (bk, k) { return [CQS[k], $cell(tots[k]), pcell(tots[k] / all * 100)]; }), fbt = [];
    CQB.forEach(function (_, k) { fbt.push({ cell: 2 * k + 1, value: tots[k] / all, tol: 0.001, hint: 'Multiply by 100 to give a percent.' }); fbt.push({ cell: 2 * k + 1, value: all / tots[k], hint: 'Bucket total ÷ total of all quality cost, not the other way round.' }); });
    var insp = items.filter(function (x) { return x.b === 1; });
    if (insp.length) fbt.push({ cell: 0, value: tots[0] + insp[0].v, hint: 'Inspection finds problems, it does not stop them happening. It belongs in checking.' });
    var cb = items.filter(function (x) { return x.b === 3; });
    if (cb.length) fbt.push({ cell: 4, value: tots[2] + cb[0].v, hint: 'A cost the customer found belongs in the last bucket, not in shop failures.' });
    return { type: 'table', prompt: intro + tbl(['Cost', 'Amount'], items.map(function (x) { return [x.t, dol(x.v)]; })) + '<p>Sort the costs, then find each bucket\'s total and its percent of all quality cost (one decimal place).</p>',
      caption: 'Quality cost by bucket', head: ['Bucket', 'Total', 'Percent'], rows: rows,
      steps: CQB.map(function (bk, k) { var l = items.filter(function (x) { return x.b === k; }); return [bk, (l.length > 1 ? l.map(function (x) { return dol(x.v); }).join(' + ') + ' = ' : '') + dol(tots[k]) + ', ' + dol(tots[k]) + ' ÷ ' + dol(all) + ' × 100 = ' + pct1(tots[k] / all * 100)]; }),
      answerText: CQB.map(function (bk, k) { return bk + ' ' + dol(tots[k]) + ' (' + pct1(tots[k] / all * 100) + ')'; }).join(', '), feedback: fbt };
  });

  reg('numeracy-cost-of-change', 'Fix it early: what a late fix costs', [2], null, function (R) {
    var cl = R.chance(0.4), s = R.step(50, 600, 10), ms = cl ? 5 : R.int(3, 6), mh = cl ? 12 : R.int(8, 15), site = s * ms, ho = s * mh, ask = R.pick(['site', 'ho', 'save']);
    var intro = '<p>' + (cl ? 'Coastline Steel Works (fictional) finds a bad weld on a railing.' : 'Northshore Pipe and Steel (fictional) finds a bad weld on a pipe spool.') + ' Fixing it in the shop costs <b>' + dol(s) + '</b>. From its own job records, the company uses these multipliers: the same fix costs <b>' + ms + ' times</b> as much on site and <b>' + mh + ' times</b> as much after handover.</p>';
    var st = [['Site cost = shop cost × ' + ms + '.', dol(s) + ' × ' + ms + ' = ' + dol(site)], ['After handover = shop cost × ' + mh + '.', dol(s) + ' × ' + mh + ' = ' + dol(ho)], ['Saving from fixing it in the shop = after-handover cost − shop cost.', dol(ho) + ' − ' + dol(s) + ' = ' + dol(ho - s)]];
    if (ask === 'site') return money({ prompt: intro + '<p>What would the fix cost on site?</p>', label: 'Site cost', answer: site, steps: st.slice(0, 1), answerText: dol(site), feedback: [{ value: s + ms, hint: 'Multiply by the multiplier, do not add it.' }, { value: ho, hint: 'That is the after-handover cost. Use the site multiplier, ' + ms + '.' }] });
    if (ask === 'ho') return money({ prompt: intro + '<p>What would the fix cost after handover?</p>', label: 'After handover', answer: ho, steps: [st[1]], answerText: dol(ho), feedback: [{ value: s + mh, hint: 'Multiply by the multiplier, do not add it.' }, { value: site, hint: 'That is the site cost. Use the after-handover multiplier, ' + mh + '.' }] });
    return money({ prompt: intro + '<p>How much does the company save by fixing it in the shop instead of after handover?</p>', label: 'Saving', answer: ho - s, steps: st.slice(1), answerText: dol(ho - s),
      feedback: [{ value: ho, hint: 'That is the after-handover cost. Take off the shop cost you still pay.' }, { value: mh - s, hint: 'Multiply the shop cost by ' + mh + ' first, then subtract.' }, { value: ho - site, hint: 'Compare the shop fix with the after-handover fix, not the site fix.' }] });
  });

  /* numeracy-qa-or-qc: checking the process or checking the product, plus grade is not quality */
  var QAQC = [
    ['The foreman checks the welder\'s ticket before the job starts', 0], ['The lead hand watches the crew follow the written torque sequence on the flange bolts', 0], ['The lead hand checks the weld procedure is posted at each station', 0],
    ['The super checks the pump operator signed the pre-pour checklist', 0], ['The office checks the shop\'s calibration records are up to date', 0], ['The foreman watches a new hand set up the jig to the written steps', 0],
    ['The PM checks that each stage is signed off on the quality plan', 0], ['The super confirms the crew had the fall-arrest training the procedure asks for', 0], ['The lead hand checks the rod oven is on and at the set temperature', 0],
    ['The foreman checks the crew is using the approved drawing revision', 0], ['The QC hand checks the fitters use the right gauge in the procedure', 0], ['The super audits that daily pre-use checks are filled in', 0],
    ['The inspector measures the weld leg with a gauge', 1], ['The pipe holds the test pressure for the time in the test plan', 1], ['The fitter checks each post is plumb with a level', 1],
    ['The QC hand measures the railing height at every post', 1], ['A dye test shows no cracks in the weld', 1], ['The super checks the slab is flat with a straightedge', 1],
    ['A torque wrench check shows every bolt at the set torque', 1], ['The finished stair is measured against the drawing', 1], ['The paint thickness is measured with a gauge', 1],
    ['The electrician tests the new circuit before it is energized', 1], ['A sample beam is pulled and measured before shipping', 1], ['The owner\'s inspector checks the gate swings and latches', 1]
  ];
  var GRADE = [
    ['A basic galvanized railing meets every point of its spec. A stainless steel railing was installed out of plumb, past the spec limit.', ['The galvanized railing is lower grade but higher quality.', 'The stainless railing is higher quality because it costs more.', 'Both are the same quality because both are railings.'], 0],
    ['A plain concrete sidewalk meets its spec. A stamped, coloured patio has cracks wider than the spec allows.', ['The stamped patio is higher quality because it looks better.', 'The plain sidewalk is lower grade but higher quality.', 'Neither can be judged without a price.'], 1],
    ['A builder-grade faucet installed with no leaks meets the plumbing spec. A designer faucet drips at the joint.', ['The designer faucet is higher grade but lower quality.', 'The designer faucet is higher quality because it is a better brand.', 'Grade and quality mean the same thing.'], 0],
    ['A vinyl plank floor is laid flat with tight joints, as the spec asks. A hardwood floor has gaps between boards wider than the spec allows.', ['The hardwood floor is higher quality because hardwood is the better material.', 'The vinyl floor is lower grade but higher quality.', 'Both floors are the same quality because both cover the room.'], 1],
    ['A plain steel gate is welded, painted and swings freely, as its spec asks. A custom wrought-iron gate drags on the ground and will not latch.', ['The custom gate is higher grade but lower quality.', 'The custom gate is higher quality because it took more skill to make.', 'The plain gate is lower quality because it is plain.'], 0],
    ['A basic vinyl window is installed level and sealed, and passes its water test. A triple-pane window leaks at the corner in the same test.', ['The triple-pane window is higher quality because it has more glass.', 'Neither can be judged without knowing the price of each.', 'The vinyl window is lower grade but higher quality.'], 2],
    ['Standard 2x6 framing is plumb and nailed to the drawing. Premium engineered studs in the next wall are out of plumb past the limit.', ['The premium wall is higher grade but lower quality.', 'The premium wall is higher quality because engineered studs cost more.', 'Grade and quality mean the same thing.'], 0]
  ];
  reg('numeracy-qa-or-qc', 'Check the process or check the product?', [1, 2], ['classify', 'grade'], function (R, level, o) {
    var form = o.form || (level === 2 && R.chance(0.3) ? 'grade' : 'classify');
    if (form === 'grade') {
      var g = R.pick(GRADE), fb = [];
      g[1].forEach(function (_, i) { if (i !== g[2]) fb.push({ choice: i, hint: 'Grade is the class of material or finish. Quality is how well the work meets its spec. A low-grade item can be high quality.' }); });
      return choice({ level: 2, prompt: '<p>' + g[0] + '</p><p>Which statement is right?</p>', legend: 'Grade or quality?', options: g[1], answer: g[2], shuffle: true,
        steps: [['Grade', 'The class of material or finish: basic, standard, premium.'], ['Quality', 'How well the finished work meets its spec.']], answerText: g[1][g[2]], feedback: fb });
    }
    var items = R.sample(QAQC, level === 1 ? 6 : 8), BK = ['Checks the process', 'Checks the product'], fbc = [];
    items.forEach(function (x, i) { fbc.push({ card: i, bucket: 1 - x[1], hint: x[1] === 0 ? 'This checks how the work is done (people, procedures, tools), before or while it happens. That is checking the process.' : 'This measures or tests the finished work itself. That is checking the product.' }); });
    return { type: 'classify', prompt: '<p>Northshore Pipe and Steel (fictional) runs two kinds of quality checks. Some check the <b>process</b>: was the right procedure followed by the right people with the right tools? Some check the <b>product</b>: does the finished work measure up?</p><p>Sort each check.</p>',
      legend: 'Process or product?', cards: items.map(function (x) { return x[0]; }), buckets: BK, answer: items.map(function (x) { return x[1]; }),
      steps: BK.map(function (bk, k) { return [bk, items.filter(function (x) { return x[1] === k; }).map(function (x) { return x[0]; }).join('. ') || 'none']; }),
      answerText: items.map(function (x) { return x[0] + ': ' + lc(BK[x[1]]); }).join('. ') + '.', feedback: fbc };
  });

  /* ============ Numeracy 25 append: life-cycle cost, ROI and benefit-cost ratio ============ */
  var LCC = [
    { what: 'site work lights', it: 'them', a: 'halogen work light', b: 'LED work light', pa: [40, 120], pb: [150, 400], na: [1, 3], nb: [5, 10], ma: [60, 200], mb: [10, 50] },
    { what: 'a dewatering pump', it: 'it', a: 'light-duty pump', b: 'heavy-duty pump', pa: [300, 900], pb: [1200, 4000], na: [2, 4], nb: [8, 15], ma: [200, 600], mb: [50, 180] },
    { what: 'deck boards for a 20 m² deck', it: 'them', a: 'pressure-treated boards', b: 'composite boards', pa: [800, 1600], pb: [2200, 4000], na: [8, 12], nb: [20, 25], ma: [150, 400], mb: [5, 40] },
    { what: 'a shop air compressor', it: 'it', a: 'small compressor', b: 'large compressor', pa: [400, 1200], pb: [1500, 4000], na: [3, 6], nb: [8, 15], ma: [300, 900], mb: [100, 280] }
  ];
  reg('numeracy-life-cycle-cost', 'Cheapest to buy or cheapest to own?', [2, 3], null, function (R, level) {
    var c = R.pick(LCC), Pa, Pb, na, nb, Ma, Mb, H, ba, bb, La, Lb, t = 0;
    do {
      Pa = R.step(c.pa[0], c.pa[1], 10); Pb = R.step(c.pb[0], c.pb[1], 10); na = R.int(c.na[0], c.na[1]); nb = R.int(Math.max(c.nb[0], na + 1), c.nb[1]); Ma = R.step(c.ma[0], c.ma[1], 5); Mb = R.step(c.mb[0], c.mb[1], 5);
      H = R.int(5, 20); ba = ceil(H / na); bb = ceil(H / nb); La = Pa * ba + Ma * H; Lb = Pb * bb + Mb * H;
    } while ((La === Lb || Pa >= Pb || Ma <= Mb || (level === 2 && (na >= H))) && ++t < 200);
    var cheaper = La < Lb ? 0 : 1, both = na >= H && nb >= H, cross = (Pb - Pa) / (Ma - Mb);
    var ask = level === 2 ? R.pick(['lccA', 'lccB', 'choice']) : R.pick(both ? ['diff', 'cross', 'choice'] : ['diff', 'diff', 'choice']);
    var intro = '<p>Riverbend Decks (fictional) is choosing ' + c.what + ' and plans to keep using ' + c.it + ' for <b>' + H + ' years</b>. Prices, lives and running costs are made up for practice. No discounting: a dollar is a dollar in any year.</p>' +
      tbl(['Option', 'Price', 'Lasts', 'Per year'], [[cap(c.a), dol(Pa), na + ' ' + plural(na, 'year', 'years'), dol(Ma)], [cap(c.b), dol(Pb), nb + ' ' + plural(nb, 'year', 'years'), dol(Mb)]]);
    var st = [['Buys of the ' + c.a + ' = ' + H + ' ÷ ' + na + ', rounded up.', nd(H / na, 2) + ' → ' + ba], ['Buys of the ' + c.b + ' = ' + H + ' ÷ ' + nb + ', rounded up.', nd(H / nb, 2) + ' → ' + bb],
      ['Life-cycle cost, ' + c.a + ' = price × buys + running × years.', dol(Pa) + ' × ' + ba + ' + ' + dol(Ma) + ' × ' + H + ' = ' + dol(La)], ['Life-cycle cost, ' + c.b + '.', dol(Pb) + ' × ' + bb + ' + ' + dol(Mb) + ' × ' + H + ' = ' + dol(Lb)],
      ['Compare.', 'Cheaper to own: the ' + (cheaper ? c.b : c.a) + ', by ' + dol(Math.abs(La - Lb)) + '.']];
    function lccFb(P, n_, M, b) { return [{ value: P + M * H, hint: 'It wears out after ' + n_ + ' ' + plural(n_, 'year', 'years') + '. Count every replacement: ' + H + ' ÷ ' + n_ + ', rounded up, = ' + b + ' buys.' }, { value: P * floor(H / n_) + M * H, hint: 'Round the number of buys up. Part of a life still needs a whole new one.' }, { value: P * b + M * n_, hint: 'Multiply the running cost by the ' + H + ' years you keep using it, not by its life.' }, { value: P * b, hint: 'Add the running cost for every year.' }]; }
    if (ask === 'lccA') return money({ prompt: intro + '<p>What is the life-cycle cost of the ' + c.a + ' over ' + H + ' years?</p>', label: 'Life-cycle cost', answer: La, steps: [st[0], st[2]], answerText: dol(La), feedback: lccFb(Pa, na, Ma, ba) });
    if (ask === 'lccB') return money({ prompt: intro + '<p>What is the life-cycle cost of the ' + c.b + ' over ' + H + ' years?</p>', label: 'Life-cycle cost', answer: Lb, steps: [st[1], st[3]], answerText: dol(Lb), feedback: lccFb(Pb, nb, Mb, bb) });
    if (ask === 'diff') return money({ prompt: intro + '<p>How much cheaper to own is the better option over ' + H + ' years?</p>', label: 'Difference', answer: Math.abs(La - Lb), steps: st, answerText: dol(Math.abs(La - Lb)),
      feedback: [{ value: Pb - Pa, hint: 'That compares the prices only. Compare the life-cycle costs.' }, { value: Math.abs((Pa + Ma * H) - (Pb + Mb * H)), hint: 'Count the replacements each option needs over ' + H + ' years.' }] });
    if (ask === 'cross') return plain({ prompt: intro + '<p>Neither option wears out in ' + H + ' years. After how many years does the ' + c.b + ' catch up, (price B − price A) ÷ (running A − running B)? One decimal place.</p>', label: 'Years', answer: cross, dp: 1, tol: 0.1,
      steps: [['Extra price of B.', dol(Pb) + ' − ' + dol(Pa) + ' = ' + dol(Pb - Pa)], ['Saving a year with B.', dol(Ma) + ' − ' + dol(Mb) + ' = ' + dol(Ma - Mb)], ['Years to catch up.', dol(Pb - Pa) + ' ÷ ' + dol(Ma - Mb) + ' = ' + nd(cross, 2)]], answerText: nd(cross, 1) + ' years',
      feedback: [{ value: (Ma - Mb) / (Pb - Pa), hint: 'Upside down: extra price ÷ saving a year.' }, { value: Pb / (Ma - Mb), hint: 'Use the extra price, B − A, not B\'s whole price.' }] });
    return choice({ prompt: intro + '<p>Over ' + H + ' years, which is cheaper to own?</p>', legend: 'Cheaper to own', options: [cap(c.a), cap(c.b)], answer: cheaper, steps: st, answerText: cap(cheaper ? c.b : c.a) + ': ' + dol(Math.min(La, Lb)) + ' against ' + dol(Math.max(La, Lb)) + '.',
      feedback: [{ choice: 1 - cheaper, hint: cheaper === 1 ? 'The ' + c.a + ' is cheaper to buy, but count the replacements and running cost: ' + dol(La) + ' against ' + dol(Lb) + '.' : 'The ' + c.b + ' lasts longer and costs less to run, but over ' + H + ' years it still costs more: ' + dol(Lb) + ' against ' + dol(La) + '.' }] });
  });

  var ROIBUY = [['a pipe threading machine', 'less time paying a shop to thread pipe', 'Shop fees saved', 'Trips to the shop saved'], ['a rotating laser level', 'less time setting out by hand', 'Layout labour saved', 'Rework from layout errors saved'], ['a forklift ticket course for two hands', 'no more paying for a rented operator', 'Rented operator saved', 'Waiting time saved'], ['a second welding machine', 'less waiting at the one machine', 'Waiting time saved', 'Overtime saved'], ['a trailer for hauling forms', 'no more rented flat-deck trips', 'Flat-deck rental saved', 'Fuel saved']];
  reg('numeracy-roi-payback-bcr', 'Payback, return on investment and benefit-cost ratio', [2, 3], ['double-count'], function (R, level, o) {
    var b = R.pick(ROIBUY), C = R.step(1000, 20000, 250), s = R.step(100, 2000, 25), L = R.int(12, 60), t = 0;
    while ((C % s === 0 || Math.abs(s * L - C) < 50) && ++t < 100) { C = R.step(1000, 20000, 250); s = R.step(100, 2000, 25); }
    var dbl = o.form === 'double-count', s1 = 0, s2 = 0;
    if (dbl) {
      /* Counted once the purchase does not pay back. Counted twice it looks like it does. */
      t = 0;
      do { s = R.step(150, 1000, 25); L = R.int(12, 36); var cLo = Math.ceil(s * L * 1.1 / 250) * 250, cHi = Math.floor(s * L * 1.9 / 250) * 250; C = cLo <= cHi ? R.step(cLo, cHi, 250) : 0; }
      while ((C < 1000 || C > 20000 || C % s === 0) && ++t < 200);
      s1 = R.step(50, s - 50, 25); s2 = s - s1;
    }
    var pb = ceil(C / s), B = s * L, roi = (B - C) / C * 100, bcr = B / C, worth = B > C;
    var lines = dbl ? tbl(['Benefit', 'A month'], [[b[2], dol(s1)], [b[3], dol(s2)], ['Total saving from the purchase', dol(s1 + s2)]]) : '';
    var intro = '<p>A contractor (fictional) is thinking of buying ' + b[0] + ' for <b>' + dol(C) + '</b>. It should save money through ' + b[1] + (dbl ? '. The estimator listed these benefits:</p>' + lines + '<p>' : ': <b>' + dol(s) + ' a month</b>. ') + 'It will be used for <b>' + L + ' months</b>. (Made-up numbers.)</p>';
    var st = (dbl ? [['Monthly saving, counted once.', dol(s1) + ' + ' + dol(s2) + ' = ' + dol(s) + ' (the total line repeats them)']] : [])
      .concat([['Payback months = price ÷ monthly saving, rounded up.', dol(C) + ' ÷ ' + dol(s) + ' = ' + nd(C / s, 2) + ', so ' + pb + ' ' + plural(pb, 'month', 'months')], ['Total benefit = monthly saving × months.', dol(s) + ' × ' + L + ' = ' + dol(B)],
        ['ROI = (benefit − cost) ÷ cost × 100. Brackets first.', '(' + dol(B) + ' − ' + dol(C) + ') ÷ ' + dol(C) + ' × 100 = ' + sgn(rnd(roi, 1), function (x) { return pct(x); })], ['BCR = benefit ÷ cost.', dol(B) + ' ÷ ' + dol(C) + ' = ' + nd(bcr, 2)],
        ['Worth it?', worth ? 'ROI above 0 and BCR above 1: yes.' : 'ROI below 0 and BCR below 1: no, it does not pay back in ' + L + ' months.']]);
    var ask = level === 2 && !dbl ? R.pick(['pb', 'roi', 'bcr', 'choice']) : R.pick(['roi', 'bcr', 'choice', 'pb']);
    var dblFb = dbl ? function (f) { return f; } : null, s2x = 2 * s;
    switch (ask) {
      case 'pb': return plain({ prompt: intro + '<p>How many months until it pays for itself? Round up.</p>', label: 'Payback months', answer: pb, unit: 'months', units: ['months', 'month'],
        steps: st.slice(0, dbl ? 2 : 1).concat([['Compare with how long it is used.', pb > L ? pb + ' ' + plural(pb, 'month', 'months') + ' is longer than the ' + L + ' months it will be used, so it never pays for itself on these numbers.' : pb + ' ' + plural(pb, 'month', 'months') + ' is within the ' + L + ' months it will be used, so it pays for itself before it is done.']]),
        answerText: pb + ' ' + plural(pb, 'month', 'months') + (pb > L ? ', longer than the ' + L + ' months it will be used, so it never pays for itself' : ''),
        feedback: [{ value: floor(C / s), hint: 'Round up. At the end of that month the saving is still short of the price.' }, { value: C / s, tol: 0.01, hint: 'Round up to whole months.' }].concat(dbl ? [{ value: ceil(C / s2x), hint: 'The total line repeats the first two lines. Count each saving once: ' + dol(s) + ' a month.' }] : []) });
      case 'roi': return percent({ prompt: intro + '<p>What is the return on investment, ROI = (benefit − cost) ÷ cost × 100? One decimal place, minus if it loses money.</p>', label: 'ROI', answer: roi, steps: st, answerText: pct1(roi),
        feedback: [{ value: (B - C) / B * 100, hint: 'Divide by the cost (' + dol(C) + '), not by the total benefit.' }, { value: Math.abs(roi), hint: 'The benefit is less than the cost, so the ROI is a minus number.' }, { value: B / C * 100, hint: 'Take the cost off the benefit first: (benefit − cost).' }].concat(dbl ? [{ value: (s2x * L - C) / C * 100, hint: 'The total line repeats the first two. Count each saving once.' }] : []) });
      case 'bcr': return plain({ prompt: intro + '<p>What is the benefit-cost ratio, BCR = benefit ÷ cost? Two decimal places.</p>', label: 'BCR', answer: bcr, dp: 2, tol: 0.01, steps: st, answerText: nd(bcr, 2),
        feedback: [{ value: C / B, hint: 'Upside down: benefit ÷ cost. A BCR above 1 means it pays.' }, { value: (B - C) / C, hint: 'BCR is the whole benefit ÷ cost, with nothing taken off first.' }].concat(dbl ? [{ value: s2x * L / C, hint: 'The total line repeats the first two. Count each saving once.' }] : []) });
      default: return choice({ prompt: intro + '<p>Over the ' + L + ' months, is it worth buying?</p>', legend: 'Worth it?', options: ['Yes, the benefit is bigger than the cost', 'No, the benefit is smaller than the cost'], answer: worth ? 0 : 1, steps: st,
        answerText: (worth ? 'Yes' : 'No') + ': benefit ' + dol(B) + ', cost ' + dol(C) + '.', feedback: [{ choice: worth ? 1 : 0, hint: 'Total benefit = ' + dol(s) + ' × ' + L + ' = ' + dol(B) + '. Compare it with the cost, ' + dol(C) + '.' + (dbl ? ' Count each saving once.' : '') }] });
    }
  });

  /* ============ Numeracy 26 append: what idling costs ============ */
  /* Form co2 uses Natural Resources Canada's figures, checked 2026-11-09:
     "Gasoline engines produce 2.3 kg of CO2 per litre of gasoline consumed. Diesel engines produce 2.7 kg of CO2 per litre of diesel fuel consumed."
     https://natural-resources.canada.ca/sites/www.nrcan.gc.ca/files/oee/pdf/transportation/fuel-efficient-technologies/autosmart_factsheet_9_e.pdf
     The idle rates and the fuel price are this fictional company's own numbers (job data). */
  var IDLERS = [['pickup truck', 'gasoline', 1.5, 2.5], ['crew van', 'gasoline', 1.5, 2.5], ['mini excavator', 'diesel', 2, 4], ['skid steer loader', 'diesel', 2, 4]];
  reg('numeracy-idling-fuel-cost', 'What idling costs in fuel', [2], ['co2'], function (R, level, o) {
    var v = R.pick(IDLERS), r = R.dec(v[2], v[3], 1), tm = R.step(15, 120, 5), d = R.int(5, 60), p = R.dec(1.6, 2.2, 2), L = r * tm / 60 * d, cost = Math.round(L * p), co2 = o.form === 'co2';
    var f = v[1] === 'diesel' ? 2.7 : 2.3, kg = L * f, ask = co2 ? 'co2' : R.pick(['litres', 'cost']);
    var intro = '<p>A ' + v[0] + ' at a site gate idles about <b>' + tm + ' minutes a day</b> while the crew waits for deliveries. The company\'s fleet records say it burns about <b>' + n(r, 1) + ' L of ' + v[1] + ' an idle hour</b>. The job runs <b>' + d + ' working days</b>. ' +
      (ask === 'cost' ? 'The company prices fuel at <b>' + U.money(p) + ' a litre</b> for this quarter\'s jobs. ' : '') + '(Company numbers, made up for practice.)</p>' +
      (co2 ? '<p>Natural Resources Canada says burning a litre of ' + v[1] + ' makes about ' + n(f, 1) + ' kg of CO2.</p>' : '');
    var st = [['Hours idling a day = minutes ÷ 60.', tm + ' ÷ 60 = ' + nd(tm / 60, 3)], ['Litres = rate × hours a day × days.', n(r, 1) + ' × ' + nd(tm / 60, 3) + ' × ' + d + ' = ' + nd(L, 2) + ' L']];
    if (ask === 'litres') return plain({ prompt: intro + '<p>How many litres does the idling burn over the job? One decimal place.</p>', label: 'Litres', answer: L, dp: 1, tol: Math.max(0.05, L * 0.01), unit: 'L', units: ['L', 'litres', 'litre', 'l'], steps: st, answerText: n(L, 1) + ' L',
      feedback: [{ value: r * tm * d, hint: 'The rate is per hour. Change the minutes to hours first: ÷ 60. Your answer is 60 times too big.' }, { value: r * tm / 60, hint: 'That is one day. Multiply by the ' + d + ' days.' }] });
    if (ask === 'cost') return money({ prompt: intro + '<p>What does the idling cost in fuel over the job, to the dollar?</p>', label: 'Fuel cost', answer: cost, tol: Math.max(1, cost * 0.01), steps: st.concat([['Cost = litres × price, to the dollar.', nd(L, 2) + ' × ' + U.money(p) + ' = ' + m4(L * p) + ', so ' + dol(cost)]]), answerText: dol(cost),
      feedback: [{ value: r * tm * d * p, hint: 'The rate is per hour. Change the minutes to hours first: ÷ 60. Your answer is 60 times too big.' }, { value: r * tm / 60 * p, hint: 'That is one day. Multiply by the ' + d + ' days.' }, { value: L * p / 100, hint: 'The price is per litre, not per 100 litres.' }] });
    return plain({ prompt: intro + '<p>How many kilograms of CO2 does the idling make over the job? Round to the nearest kilogram.</p>', label: 'CO2', answer: kg, dp: 0, tol: Math.max(1, kg * 0.01), unit: 'kg', units: ['kg'], steps: st.concat([['CO2 = litres × ' + n(f, 1) + ' kg a litre, to the nearest kilogram.', nd(L, 2) + ' × ' + n(f, 1) + ' = ' + nd(kg, 1) + ' kg, so ' + Math.round(kg) + ' kg']]), answerText: Math.round(kg) + ' kg',
      feedback: [{ value: kg / 1000, tol: 0.01, hint: 'That is in tonnes. The question asks for kilograms: 1 t = 1,000 kg.' }, { value: r * tm * d * f, hint: 'Change the minutes to hours first: ÷ 60.' }, { value: L * (f === 2.7 ? 2.3 : 2.7), hint: 'Use the figure for ' + v[1] + ', ' + n(f, 1) + ' kg a litre.' }] });
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* ---------------------------------------------------------------------------------------------------------------
   Generators added for the November 2026 round: Numeracy 09, 22 to 27, 30 to 32 and 34 appends, new lessons 44
   (take-off of a small foundation) and 45 (check an invoice before you pay it), and Collaboration 14 (bid bond).
   Every company, job, price, rate and rule of thumb here is made up by ACCESS for practice and is labelled in the
   item as job data or the company's own rule. Outside facts, each checked 2026-11-09:
   - Builders Lien Act, SBC 1997 c. 45, s. 1 (2), https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/97045_01 :
     "a head contract, contract or subcontract is substantially performed if the work to be done under that contract is
     capable of completion or correction at a cost of not more than (a) 3% of the first $500 000 of the contract price,
     (b) 2% of the next $500 000 of the contract price, and (c) 1% of the balance of the contract price."
   - CCDC 220 Bid Bond, 2024 specimen on the Surety Association of Canada site,
     https://www.suretycanada.com/common/Uploaded%20files/SAC-Files/PDFs/CCDC220-EN-2024-20240402-for-publication-Specimen.pdf :
     "the Principal and the Surety will pay to the Obligee the difference in money between the amount of the bid of the
     Principal and the amount for which the Obligee legally contracts with another party ... The Principal and Surety shall
     not be liable for a greater sum than the Bond Amount." The items still give the bond's wording as job data.
   - Input Tax Credit Information (GST/HST) Regulations, s. 3 (b), https://laws-lois.justice.gc.ca/eng/regulations/SOR-91-45/section-3.html :
     for $100 or more, the supporting document shows "the registration number assigned under section 241 of the Act to the supplier".
   - WorkSafeBC, Why do I need a clearance letter?, https://www.worksafebc.com/en/insurance/why-clearance-letter :
     "If you hire a registered subcontractor who is not making required payments to WorkSafeBC, you could be liable for
     insurance premiums relating to the work or service they provided to you." and "always get a clearance letter before
     and after you receive services from a subcontractor."
   - Rebar masses (kg/m) are the hub's CSA G30.18 figures (source/hub/conops/conops.js, RSIC / IAAC Standards Practice Manual).
   Holdback (10%) and GST (5%) follow Numeracy 23, cash flow follows Numeracy 27, control chart rules follow Numeracy 30.
   --------------------------------------------------------------------------------------------------------------- */
(function (root) {
  'use strict';
  var P = root.IS4SPractice || (typeof require === 'function' ? require('../practice.js') : null);
  var U = P.util, trim = U.trim, fmt = U.fmt, plural = U.plural;

  function ceil(x) { return Math.ceil(U.clean(x) - 1e-9); }
  function floor(x) { return Math.floor(U.clean(x) + 1e-9); }
  function rnd(x, dp) { var f = Math.pow(10, dp || 0), v = U.clean(x) * f; return (v < 0 ? -Math.round(-v) : Math.round(v)) / f; }
  function r2(x) { return rnd(x, 2); }
  function cents(x) { return Math.abs(U.clean(x * 100) - Math.round(x * 100)) < 1e-6; }
  /* $1,234 or $1,234.50, minus sign in front */
  function dol(x) { var a = Math.abs(r2(x)); return (x < 0 && a > 0 ? '−' : '') + '$' + (Math.abs(a - Math.round(a)) < 1e-9 ? fmt(a, 0) : fmt(a, 2)); }
  /* always with cents */
  function dc(x) { var a = Math.abs(r2(x)); return (x < 0 && a > 0 ? '−' : '') + '$' + fmt(a, 2); }
  /* With "…" the shown digits are cut off, not rounded, so 4.49967 shows as 4.499… at 3 places, never as a rounded 4.500… */
  function cut(x, dp) { var f = Math.pow(10, dp || 0), v = Math.floor(U.clean(Math.abs(x) * f) + 1e-9) / f; return x < 0 ? -v : v; }
  function nd(x, dp) { return Math.abs(U.clean(x) - rnd(x, dp)) > 1e-9 ? fmt(cut(x, dp), dp) + '…' : trim(x, dp); }
  function f3(x) { return fmt(x, 3); }
  function sgn3(x) { return (x > 0 ? '+' : '') + f3(x); }
  function sum(a) { return a.reduce(function (s, v) { return s + v; }, 0); }
  function tbl(head, rows, caption) { return U.table(head, rows, caption); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  /* Lower-case the first letter, but keep an acronym such as GST or PO as written. */
  function lc(s) { return /^[A-Z][A-Z]/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1); }
  function $cell(v, tol) { return { answer: r2(v), dp: 2, tol: tol == null ? 0.01 : tol, unit: '$', units: ['$'] }; }
  function ncell(v, dp, tol, unit, units) { var c = { answer: v, dp: dp, tol: tol }; if (unit) { c.unit = unit; c.units = units || [unit]; } return c; }
  function money(o) { o.type = 'number'; o.answer = r2(o.answer); o.dp = 2; o.tol = o.tol == null ? 0.01 : o.tol; o.unit = '$'; o.units = ['$']; return o; }
  function plain(o) { o.type = 'number'; o.dp = o.dp || 0; if (o.tol == null) o.tol = 0; return o; }
  var M3 = { unit: 'm³', units: ['m3'], unitName: 'cubic metres' }, M2 = { unit: 'm²', units: ['m2'], unitName: 'square metres' };
  function withUnit(o, u) { o.unit = u.unit; o.units = u.units; o.unitName = u.unitName; return o; }
  function dedupe(it) {
    var seen = {};
    it.feedback = (it.feedback || []).filter(function (f) {
      var k = f.value != null ? (f.cell != null ? f.cell + '|' : '') + rnd(f.value, 6) : f.choice != null ? 'c' + f.choice : f.missing != null ? 'm' + f.missing : f.card != null ? f.card + '>' + f.bucket : null;
      if (k == null) return true;
      if (seen[k]) return false;
      seen[k] = 1; return true;
    });
    return it;
  }
  /* make() returns the item with its real level in it.level */
  function reg(id, title, levels, forms, make) {
    P.register({ id: id, skill: 'numeracy', title: title, level: levels[0], levels: levels, forms: forms || undefined, make: function (R, level, o) {
      var it = dedupe(make(R, level, o || {}));
      if (it.level == null) it.level = level;
      return it;
    } });
  }
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function dateText(t) { var d = new Date(t); return MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate() + ', ' + d.getUTCFullYear(); }
  var DAY = 86400000;

  /* ============ Numeracy 26 append: owning and operating cost, and the tire or track set ============ */
  /* [machine, tires or tracks, fuel burn low and high in litres an hour (made-up but sized to the machine)] */
  var MACHINES = [['compact track loader', 'tracks', 5, 10], ['mini excavator', 'tracks', 3, 6], ['skid steer loader', 'tires', 5, 9], ['backhoe loader', 'tires', 7, 12], ['small dozer', 'tracks', 8, 14], ['wheel loader', 'tires', 9, 16]];
  reg('numeracy-owning-cost-per-hour', 'Owning and operating cost per hour', [2, 3], ['cost', 'tires-off'], function (R, level, o) {
    var form = o.form || (level === 3 ? 'tires-off' : 'cost'), off = form === 'tires-off', m = R.pick(MACHINES), d, t = 0;
    function draw() {
      var x = { price: R.step(40000, 240000, 2000), sp: R.step(20, 40, 5), life: R.step(4000, 10000, 1000), hrs: R.step(800, 1600, 100), yearly: R.step(3000, 12000, 100),
        L: R.int(m[2], m[3]), fp: R.step(1.70, 2.10, 0.05), set: R.step(1200, 6000, 100), last: R.step(1000, 3000, 100), rep: R.step(2, 9, 0.25) };
      x.salv = x.price * x.sp / 100; x.dep = (x.price - (off ? x.set : 0) - x.salv) / x.life; x.fixed = x.yearly / x.hrs;
      return x;
    }
    do { d = draw(); } while (!(cents(d.dep) && cents(d.fixed) && cents((d.price - d.salv) / d.life)) && ++t < 10000);
    if (!(cents(d.dep) && cents(d.fixed))) { d = { price: 96000, sp: 35, life: 6000, hrs: 1000, yearly: 7800, L: m[2], fp: 1.85, set: 3600, last: 1800, rep: 4.5, salv: 33600 }; d.dep = (d.price - (off ? d.set : 0) - d.salv) / d.life; d.fixed = d.yearly / d.hrs; }
    var fuel = d.L * d.fp, tires = d.set / d.last, own = d.dep + d.fixed, op = fuel + tires + d.rep, tot = own + op, sw = m[1];
    var lines = [d.dep, d.fixed, fuel, tires, d.rep].map(r2), rTot = sum(lines);
    var given = tbl(['Data', 'Value'], [['Purchase price', dc(d.price)], ['Salvage value', d.sp + '% of the price'], ['Life', fmt(d.life, 0) + ' hours'], ['Hours used a year', fmt(d.hrs, 0) + ' hours'],
      ['Insurance, interest and storage', dc(d.yearly) + ' a year'], ['Fuel', d.L + ' L an hour at ' + dc(d.fp) + ' a litre'], [cap(sw), dc(d.set) + ' a set, lasts ' + fmt(d.last, 0) + ' hours'], ['Repairs and maintenance', dc(d.rep) + ' an hour']]);
    var prompt = '<p>Granite Ridge Excavating (fictional) owns a ' + m[0] + '. These are the company\'s numbers for it (job data).</p>' + given +
      (off ? '<p>The purchase price included the first set of ' + sw + '. The ' + sw + ' are also costed per hour as an operating cost, so take the set off the price before you work out depreciation. Use the salvage value as given.</p>' : '') +
      '<p>Fill in the cost per hour of each line, to the cent.</p>';
    var cap$ = function (v) { return $cell(v); };
    var totCell = $cell(tot);
    /* Only the tires or tracks line can round, so the two routes rarely differ by more than the cell's own tolerance. The note shows only when they do. */
    if (Math.abs(rTot - tot) > 0.01 + 1e-9) totCell.accept = [{ value: rTot, tol: 0.02, note: 'You rounded each line first. That route is right too.' }];
    var rows = [['Depreciation', cap$(d.dep)], ['Yearly fixed costs', cap$(d.fixed)], ['Fuel', cap$(fuel)], [cap(sw), cap$(tires)], ['Repairs', dc(d.rep)],
      ['Owning cost', cap$(own)], ['Operating cost', cap$(op)], ['Machine cost per hour', totCell]];
    var steps = [['Salvage value = price × salvage percent.', dc(d.price) + ' × ' + trim(d.sp / 100, 2) + ' = ' + dc(d.salv)],
      off ? ['Depreciation = (price − ' + sw + ' set − salvage) ÷ life.', '(' + dc(d.price) + ' − ' + dc(d.set) + ' − ' + dc(d.salv) + ') ÷ ' + fmt(d.life, 0) + ' = ' + dc(d.price - d.set - d.salv) + ' ÷ ' + fmt(d.life, 0) + ' = ' + dc(d.dep)]
        : ['Depreciation = (price − salvage) ÷ life.', '(' + dc(d.price) + ' − ' + dc(d.salv) + ') ÷ ' + fmt(d.life, 0) + ' = ' + dc(d.price - d.salv) + ' ÷ ' + fmt(d.life, 0) + ' = ' + dc(d.dep)],
      ['Fixed costs = yearly costs ÷ hours used a year.', dc(d.yearly) + ' ÷ ' + fmt(d.hrs, 0) + ' = ' + dc(d.fixed)],
      ['Fuel = litres an hour × price a litre.', d.L + ' × ' + dc(d.fp) + ' = ' + dc(fuel)],
      [cap(sw) + ' = cost of a set ÷ hours it lasts.', dc(d.set) + ' ÷ ' + fmt(d.last, 0) + ' = ' + (cents(tires) ? dc(tires) : '$' + trim(tires, 4) + '…, about ' + dc(tires))],
      ['Owning cost = depreciation + fixed costs.', dc(d.dep) + ' + ' + dc(d.fixed) + ' = ' + dc(own)],
      ['Operating cost = fuel + ' + sw + ' + repairs.', dc(fuel) + ' + ' + dc(tires) + ' + ' + dc(d.rep) + ' = ' + dc(op)],
      ['Machine cost per hour = owning + operating, without the operator.', dc(own) + ' + ' + dc(op) + ' = ' + dc(tot)]];
    var fb = [
      { cell: 0, value: (d.price + d.salv) / d.life, hint: 'Salvage is what you get back, so it comes off the price.' },
      { cell: 1, value: d.yearly / d.life, hint: 'Yearly costs are spread over the hours used in one year, not over the life of the machine.' },
      { cell: 2, value: d.L, hint: 'That is the litres. Multiply the litres an hour by the price a litre.' },
      { cell: 3, value: d.set, hint: 'Divide the cost of a set by the hours it lasts.' }
    ];
    if (off) fb.push({ cell: 0, value: (d.price - d.salv) / d.life, hint: 'The set is already costed per hour as an operating cost. Take it off the price first.' });
    return { type: 'table', level: off ? 3 : 2, prompt: prompt, caption: 'Cost per hour of the ' + m[0], head: ['Line', '$ an hour'], rows: rows, steps: steps,
      answerText: 'Depreciation ' + dc(d.dep) + ', fixed ' + dc(d.fixed) + ', fuel ' + dc(fuel) + ', ' + sw + ' ' + dc(tires) + ', owning ' + dc(own) + ', operating ' + dc(op) + ', machine cost ' + dc(tot) + ' an hour', feedback: fb };
  });

  /* ============ Numeracy 26 append: how much a machine moves in an hour ============ */
  var KMH = [2.4, 3.0, 3.6, 4.8, 6.0, 7.2, 9.0];
  reg('numeracy-machine-cycle-production', 'How much a machine moves in an hour', [2, 3], null, function (R, level) {
    var di = R.step(15, 60, 5), i = R.int(0, KMH.length - 2), j = R.int(i + 1, KMH.length - 1), ps = KMH[i], rs = KMH[j], fx = R.step(0.2, 0.4, 0.05), ld = R.step(1.5, 4.5, 0.1);
    var pm = ps * 1000 / 60, rm = rs * 1000 / 60, pt = di / pm, rt = di / rm, cyc = pt + rt + fx;
    var eff = level === 3 ? R.pick([45, 50]) : 60, pass = eff / cyc, prod = pass * ld;
    var mach = R.pick(['dozer', 'small dozer', 'track dozer']);
    var intro = '<p>Granite Ridge Excavating (fictional) has a ' + mach + ' pushing gravel on a yard. The job data:</p>' +
      tbl(['Data', 'Value'], [['Push distance', di + ' m'], ['Push speed', trim(ps, 1) + ' km/h'], ['Return speed', trim(rs, 1) + ' km/h'], ['Fixed time a pass (turn, shift, lower the blade)', trim(fx, 2) + ' min'], ['Load a pass', trim(ld, 1) + ' m³']]);
    var steps = [['Speed in metres a minute = km/h × 1000 ÷ 60.', 'Push: ' + trim(ps, 1) + ' × 1000 ÷ 60 = ' + nd(pm, 2) + ' m a minute. Return: ' + trim(rs, 1) + ' × 1000 ÷ 60 = ' + nd(rm, 2) + ' m a minute'],
      ['Push time and return time = distance ÷ speed.', di + ' ÷ ' + nd(pm, 2) + ' = ' + nd(pt, 3) + ' min, and ' + di + ' ÷ ' + nd(rm, 2) + ' = ' + nd(rt, 3) + ' min'],
      ['Cycle = push + return + fixed.', nd(pt, 3) + ' + ' + nd(rt, 3) + ' + ' + trim(fx, 2) + ' = ' + nd(cyc, 3) + ' min'],
      ['Passes an hour = working minutes ÷ cycle.', eff + ' ÷ ' + nd(cyc, 3) + ' = ' + nd(pass, 2) + (eff !== 60 ? ' (this job works a ' + eff + '-minute hour)' : '')],
      ['Production = passes × load.', nd(pass, 2) + ' × ' + trim(ld, 1) + ' = ' + nd(prod, 2) + ' m³ an hour']];
    var noConv = eff / (di / ps + di / rs + fx) * ld, noFix = eff / (pt + rt) * ld, c2 = r2(cyc), alt = eff / c2 * ld;
    if (level !== 3) {
      var it = withUnit(plain({ prompt: intro + '<p>How many cubic metres does it move in an hour? One decimal place.</p>', label: 'Production', answer: prod, dp: 1, tol: 0.5, steps: steps, answerText: trim(prod, 1) + ' m³ an hour',
        feedback: [{ value: noConv, tol: 0.5, hint: 'Change km/h to metres a minute first: km/h × 1000 ÷ 60.' }, { value: noFix, tol: 0.5, hint: 'Add the fixed time to every pass. The cycle is push + return + fixed.' }, { value: pass, tol: 0.5, hint: 'That is passes an hour. Multiply by the load a pass.' }] }), M3);
      if (Math.abs(alt - prod) > 1e-9) it.accept = [{ value: alt, tol: 0.5, note: 'You rounded the cycle time first. That is close enough.' }];
      it.level = 2;
      return it;
    }
    var V = R.step(600, 3000, 50), hx = V / prod, H = ceil(hx * 2) / 2, H60 = ceil(V / (60 / cyc * ld) * 2) / 2, Halt = ceil(V / alt * 2) / 2;
    steps.push(['Hours = volume ÷ production, rounded up to the half hour.', fmt(V, 0) + ' ÷ ' + nd(prod, 2) + ' = ' + nd(hx, 2) + ' h, so ' + trim(H, 1) + ' h']);
    var it3 = plain({ prompt: intro + '<p>This job works a <b>' + eff + '-minute hour</b> (job data). The pad needs <b>' + fmt(V, 0) + ' m³</b> moved. How many hours should be booked, rounded up to the half hour?</p>', label: 'Hours', answer: H, dp: 1, tol: 0, unit: 'h', units: ['h'], unitName: 'hours', steps: steps, answerText: trim(H, 1) + ' h',
      feedback: [{ value: H60, hint: 'This job works a ' + eff + '-minute hour. Use ' + eff + ' working minutes, not 60.' }, { value: floor(hx * 2) / 2, hint: 'Round up to the half hour. Rounding down leaves part of the pad unfinished.' },
        { value: hx, tol: 0.01, hint: 'Round up to the next half hour.' }, { value: ceil(V / (eff / (pt + rt) * ld) * 2) / 2, hint: 'Add the fixed time to every pass. The cycle is push + return + fixed.' },
        { value: ceil(V / noConv * 2) / 2, hint: 'Change km/h to metres a minute first: km/h × 1000 ÷ 60.' }] });
    if (Halt !== H) it3.accept = [{ value: Halt, tol: 0, note: 'You rounded the cycle time first. That is close enough.' }];
    it3.level = 3;
    return it3;
  });

  /* ============ Numeracy 44: take-off of a small foundation ============ */
  /* Plan of a rectangle with one or two recesses, drawn in a 360-unit viewBox with 13-unit text. */
  function planSvg(L, W, recs) {
    var VW = 360, VH = 250, ml = 46, mt = 40, aw = 280, ah = 170, s = Math.min(aw / L, ah / W), x0 = ml, y0 = mt, x1 = rnd(ml + L * s, 1), y1 = rnd(mt + W * s, 1);
    function X(v) { return rnd(x0 + v * s, 1); }
    var pts = [[x0, y0]];
    var top = recs.filter(function (r) { return r.side === 'top'; }).sort(function (a, b) { return a.at - b.at; });
    var bot = recs.filter(function (r) { return r.side === 'bot'; }).sort(function (a, b) { return b.at - a.at; });
    top.forEach(function (r) { var dy = rnd(y0 + r.d * s, 1); pts.push([X(r.at), y0], [X(r.at), dy], [X(r.at + r.w), dy], [X(r.at + r.w), y0]); });
    pts.push([x1, y0], [x1, y1]);
    bot.forEach(function (r) { var dy = rnd(y1 - r.d * s, 1); pts.push([X(r.at + r.w), y1], [X(r.at + r.w), dy], [X(r.at), dy], [X(r.at), y1]); });
    pts.push([x0, y1]);
    var g = '<svg viewBox="0 0 ' + VW + ' ' + VH + '" width="100%" role="img" aria-label="Plan of the outside of the foundation wall, ' + trim(L, 1) + ' m by ' + trim(W, 1) + ' m, with ' + recs.length + ' ' + plural(recs.length, 'recess', 'recesses') + ' as dimensioned" xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif" style="max-width:440px">';
    g += '<rect x="0" y="0" width="' + VW + '" height="' + VH + '" fill="#ffffff"/>';
    g += '<polygon points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '" fill="#eef3f8" stroke="#222222" stroke-width="2"/>';
    g += '<line x1="' + x0 + '" y1="' + (y0 - 18) + '" x2="' + x1 + '" y2="' + (y0 - 18) + '" stroke="#555555"/><text x="' + rnd((x0 + x1) / 2, 1) + '" y="' + (y0 - 23) + '" font-size="13" text-anchor="middle" fill="#222222">' + trim(L, 1) + ' m</text>';
    g += '<line x1="' + (x0 - 18) + '" y1="' + y0 + '" x2="' + (x0 - 18) + '" y2="' + y1 + '" stroke="#555555"/><text x="' + (x0 - 23) + '" y="' + rnd((y0 + y1) / 2, 1) + '" font-size="13" text-anchor="middle" fill="#222222" transform="rotate(-90 ' + (x0 - 23) + ' ' + rnd((y0 + y1) / 2, 1) + ')">' + trim(W, 1) + ' m</text>';
    var nb = 0;
    recs.forEach(function (r) {
      var cx = rnd(X(r.at + r.w / 2), 1), lbl = 'recess ' + trim(r.d, 1) + ' m deep';
      if (r.side === 'bot') { g += '<text x="' + cx + '" y="' + rnd(y1 + 17 + 16 * nb, 1) + '" font-size="13" text-anchor="middle" fill="#a3271d">' + lbl + '</text>'; nb++; }
      else g += '<text x="' + cx + '" y="' + rnd(y0 + r.d * s + 17, 1) + '" font-size="13" text-anchor="middle" fill="#a3271d">' + lbl + '</text>';
    });
    g += '<text x="' + rnd((x0 + x1) / 2, 1) + '" y="' + rnd((y0 + y1) / 2 + 5, 1) + '" font-size="13" text-anchor="middle" fill="#555555">outside face of wall</text>';
    return '<div class="figure-art" style="overflow-x:auto" tabindex="0" role="region" aria-label="Foundation plan">' + g + '</svg></div>';
  }
  function outline(R, level) {
    var L = R.step(6, 14, 0.1), W = R.step(4, Math.min(9, L - 1), 0.1), n = level === 3 ? R.int(1, 2) : 1, recs = [];
    var sides = n === 2 ? R.pick([['bot', 'bot'], ['bot', 'top']]) : ['bot'];
    sides.forEach(function (sd, k) {
      var d = R.step(0.4, Math.min(1.5, W / 3), 0.1), w, at;
      if (n === 2 && sides[0] === sides[1]) { w = R.step(1, Math.max(1, L / 4 - 0.4), 0.1); at = k === 0 ? R.step(0.8, L / 2 - w - 0.4, 0.1) : R.step(L / 2 + 0.4, L - w - 0.8, 0.1); }
      else { w = R.step(1.2, Math.max(1.2, L / 3), 0.1); at = R.step(1, L - w - 1, 0.1); }
      recs.push({ side: sd, d: d, w: w, at: at });
    });
    var t = R.step(150, 300, 50);
    return { L: L, W: W, recs: recs, t: t, Pout: 2 * (L + W) + 2 * sum(recs.map(function (r) { return r.d; })) };
  }
  reg('numeracy-centreline-perimeter', 'Outside and centreline perimeter of a foundation', [2, 3], null, function (R, level) {
    var o = outline(R, level), tm = o.t / 1000, cl = o.Pout - 4 * tm, rd = sum(o.recs.map(function (r) { return r.d; }));
    var dlist = o.recs.map(function (r) { return trim(r.d, 1); });
    var cell = function (v) { return ncell(v, 3, 0.002, 'm', ['m']); };
    return { type: 'table', level: o.recs.length > 1 ? 3 : 2,
      prompt: '<p>A contractor (fictional) is taking off the foundation for a storage shop on its own yard. The plan shows the outside face of the foundation wall. Every corner is square. The wall is <b>' + o.t + ' mm</b> thick.</p>' + planSvg(o.L, o.W, o.recs) +
        '<p>Find the outside perimeter and the centreline perimeter, in metres to 3 decimal places.</p>',
      caption: 'Perimeters of the foundation wall', head: ['Perimeter', 'Metres'], rows: [['Outside', cell(o.Pout)], ['Centreline', cell(cl)]],
      steps: [['Outside perimeter = 2 × (L + W) + 2 × (sum of recess depths). The recess widths do not change it.', '2 × (' + trim(o.L, 1) + ' + ' + trim(o.W, 1) + ') + 2 × ' + (dlist.length > 1 ? '(' + dlist.join(' + ') + ')' : dlist[0]) + ' = ' + trim(2 * (o.L + o.W), 1) + ' + ' + trim(2 * rd, 1) + ' = ' + f3(o.Pout) + ' m'],
        ['Wall thickness in metres.', o.t + ' mm ÷ 1000 = ' + trim(tm, 3) + ' m'],
        ['Centreline = outside perimeter − 4 × wall thickness. This works for any outline with only square corners.', f3(o.Pout) + ' − 4 × ' + trim(tm, 3) + ' = ' + f3(o.Pout) + ' − ' + trim(4 * tm, 3) + ' = ' + f3(cl) + ' m']],
      answerText: 'Outside ' + f3(o.Pout) + ' m, centreline ' + f3(cl) + ' m',
      feedback: [{ cell: 0, value: 2 * (o.L + o.W), hint: 'Each recess adds its depth twice, once going in and once coming out. Add 2 × the recess depths.' },
        { cell: 1, value: 2 * (o.L + o.W) - 4 * tm, hint: 'Start from the full outside perimeter, with the recesses counted.' },
        { cell: 1, value: o.Pout - 8 * tm, hint: 'Take off 4 × the wall thickness, not 8 ×. Each outside corner takes off one thickness and each inside corner of a recess adds one back, so any outline with only square corners nets 4.' },
        { cell: 1, value: o.Pout, hint: 'That is the outside perimeter. The centreline runs through the middle of the wall: take off 4 × the thickness.' },
        { cell: 1, value: o.Pout - 4 * o.t, hint: 'Change the wall thickness to metres first: ' + o.t + ' mm = ' + trim(tm, 3) + ' m.' }] };
  });

  /* numeracy-dimension-check: the strings on opposite sides add to the same total */
  function cutInto(R, total, n) {
    for (var t = 0; t < 400; t++) {
      var cuts = [];
      for (var k = 0; k < n - 1; k++) cuts.push(R.step(600, total - 600, 50));
      cuts.sort(function (a, b) { return a - b; });
      var parts = [], prev = 0;
      cuts.concat([total]).forEach(function (c) { parts.push(c - prev); prev = c; });
      if (parts.every(function (p) { return p >= 600 && p <= 4800; })) return parts;
    }
    return null;
  }
  reg('numeracy-dimension-check', 'Check a dimension string', [1, 2], null, function (R, level) {
    var A, B, tries = 0;
    do {
      A = []; var na = R.int(3, 4);
      for (var k = 0; k < na; k++) A.push(R.step(600, 4800, 50));
      B = cutInto(R, sum(A), R.int(3, 4));
    } while ((!B || B.join() === A.join()) && ++tries < 200);
    if (!B || B.join() === A.join()) { A = [2400, 3600, 1200]; B = [1850, 2400, 2950]; }
    var T = sum(A), miss = R.int(0, B.length - 1), known = B.filter(function (_, k) { return k !== miss; }), ans = B[miss];
    var side = R.pick([['north', 'south'], ['east', 'west']]);
    var bTxt = B.map(function (b, k) { return k === miss ? '<b>?</b>' : fmt(b, 0); }).join(' + ');
    var prompt = '<p>A take-off sheet (fictional job) has a plan with strings of dimensions in millimetres along two opposite sides of a building. The strings on opposite sides must add to the same total.</p>' +
      '<p class="px-given">' + cap(side[0]) + ' side: ' + A.map(function (a) { return fmt(a, 0); }).join(' + ') + (level === 1 ? ' = ' + fmt(T, 0) : '') + '<br>' + cap(side[1]) + ' side: ' + bTxt + '</p>' +
      '<p>One dimension on the ' + side[1] + ' side is missing. What must it be, in millimetres?</p>';
    var steps = (level === 1 ? [] : [['Total of the full side.', A.map(function (a) { return fmt(a, 0); }).join(' + ') + ' = ' + fmt(T, 0) + ' mm']])
      .concat([['Add the known strings on the other side.', known.map(function (b) { return fmt(b, 0); }).join(' + ') + ' = ' + fmt(sum(known), 0) + ' mm'],
        ['Missing = full side total − known strings.', fmt(T, 0) + ' − ' + fmt(sum(known), 0) + ' = ' + fmt(ans, 0) + ' mm'],
        ['Check.', B.map(function (b) { return fmt(b, 0); }).join(' + ') + ' = ' + fmt(T, 0) + ' mm, the same as the ' + side[0] + ' side']]);
    return { type: 'number', level: level, prompt: prompt, label: 'Missing dimension', answer: ans, dp: 0, tol: 0, unit: 'mm', units: ['mm'], steps: steps, answerText: fmt(ans, 0) + ' mm',
      feedback: [{ value: T + sum(known), hint: 'Subtract the known strings from the full side\'s total. Adding them makes the number too big.' },
        { value: sum(known), hint: 'That is the total of the known strings. Subtract it from the ' + side[0] + ' side\'s total, ' + fmt(T, 0) + ' mm.' },
        { value: sum(known) - T, hint: 'Take the known strings off the full side\'s total, not the other way round. A length is never a minus number.' }] };
  });

  /* numeracy-foundation-quantities: footing concrete to order, wall forms, slab sundries */
  reg('numeracy-foundation-quantities', 'Foundation quantities from the centreline', [2, 3], ['footing', 'forms', 'slab'], function (R, level, o) {
    var form = o.form || (level === 2 ? R.pick(['footing', 'forms']) : R.pick(['footing', 'forms', 'slab'])), lvl3 = level === 3;
    var L = R.step(6, 14, 0.1), W = R.step(4, Math.min(9, L - 1), 0.1), t = R.step(150, 300, 50), tm = t / 1000, Pout = 2 * (L + W), cl, clGiven;
    if (form !== 'slab' && !lvl3) { cl = R.dec(20, 45, 2); clGiven = true; } else { cl = Pout - 4 * tm; clGiven = false; }
    var job = '<p>A contractor (fictional) is taking off a small rectangular storage shop on its own yard. ';
    var clIntro = clGiven ? 'The centreline perimeter of the foundation wall is <b>' + trim(cl, 2) + ' m</b>.</p>'
      : 'The outside of the foundation wall is <b>' + trim(L, 1) + ' m × ' + trim(W, 1) + ' m</b>, every corner square, and the wall is <b>' + t + ' mm</b> thick.</p>';
    var clSteps = clGiven ? [] : [['Centreline = 2 × (L + W) − 4 × wall thickness.', '2 × (' + trim(L, 1) + ' + ' + trim(W, 1) + ') − 4 × ' + trim(tm, 3) + ' = ' + trim(Pout, 1) + ' − ' + trim(4 * tm, 3) + ' = ' + trim(cl, 3) + ' m']];
    if (form === 'footing') {
      var fw = R.step(400, 800, 50), fd = R.step(200, 300, 50), waste = R.pick([5, 10]), V = cl * fw / 1000 * fd / 1000, Vw = V * (1 + waste / 100), ord = ceil(Vw * 2) / 2;
      var wr = function (v) { return ceil(v * (1 + waste / 100) * 2) / 2; };
      var fbF = [{ value: floor(Vw * 2) / 2, hint: 'Round up to the supplier\'s next 0.5 m³. Rounding down leaves the footing short.' }, { value: Vw, tol: 0.01, hint: 'Now round up to the supplier\'s step of 0.5 m³.' },
        { value: ceil(V * 2) / 2, hint: 'Add the ' + waste + '% waste before you round up.' }, { value: wr(cl * fw * fd), hint: 'Change millimetres to metres first: ' + fw + ' mm = ' + trim(fw / 1000, 3) + ' m.' }];
      if (!clGiven) fbF.push({ value: wr(Pout * fw / 1000 * fd / 1000), hint: 'Use the centreline perimeter, not the outside perimeter. The outside face counts the corners twice.' });
      return withUnit(plain({ level: lvl3 ? 3 : 2, prompt: job + clIntro + '<p>The footing is <b>' + fw + ' mm wide × ' + fd + ' mm deep</b> and runs under the wall on the centreline. On this job, add <b>' + waste + '%</b> for waste, and the supplier sells concrete in steps of <b>0.5 m³</b> (job data). How much concrete should be ordered?</p>',
        label: 'Concrete to order', answer: ord, dp: 1, tol: 0, steps: clSteps.concat([['Footing volume = centreline × width × depth, in metres.', trim(cl, 3) + ' × ' + trim(fw / 1000, 3) + ' × ' + trim(fd / 1000, 3) + ' = ' + nd(V, 3) + ' m³'],
          ['Add the waste.', nd(V, 3) + ' × ' + trim(1 + waste / 100, 2) + ' = ' + nd(Vw, 3) + ' m³'], ['Round up to the next 0.5 m³.', trim(ord, 1) + ' m³']]), answerText: trim(ord, 1) + ' m³ to order', feedback: fbF }), M3);
    }
    if (form === 'forms') {
      var h = R.step(0.9, 1.8, 0.1), A = 2 * h * cl, fbW = [{ value: h * cl, hint: 'A wall is formed on both faces. Contact area = 2 × height × centreline.' }];
      if (!clGiven) fbW.push({ value: 2 * h * Pout, hint: 'Use the centreline perimeter. The outside face is longer and the inside face is shorter, and the centreline is their average.' });
      return withUnit(plain({ level: lvl3 ? 3 : 2, prompt: job + clIntro + '<p>The foundation wall is <b>' + trim(h, 1) + ' m</b> high. What is the form contact area, both faces, in square metres to 2 decimal places?</p>',
        label: 'Form area', answer: A, dp: 2, tol: 0.01, steps: clSteps.concat([['Form contact area = 2 faces × height × centreline.', '2 × ' + trim(h, 1) + ' × ' + trim(cl, 3) + ' = ' + nd(A, 2) + ' m²']]), answerText: trim(A, 2) + ' m²', feedback: fbW }), M2);
    }
    var gd = R.step(100, 200, 25), lap = R.step(5, 15, 1), iL = L - 2 * tm, iW = W - 2 * tm, area = iL * iW, grav = area * gd / 1000, poly = area * (1 + lap / 100);
    var c2 = function (v, u) { var c = ncell(v, 2, 0.01); c.unit = u.unit; c.units = u.units; return c; };
    return { type: 'table', level: 3, prompt: job + clIntro + '<p>The slab sits inside the wall on <b>' + gd + ' mm</b> of gravel with poly under it. The spec notes say to add <b>' + lap + '%</b> to the poly area for laps (job data). Fill in the quantities to 2 decimal places.</p>',
      caption: 'Slab sundries', head: ['Item', 'Quantity'], rows: [['Inside area (m²)', c2(area, M2)], ['Gravel (m³)', c2(grav, M3)], ['Poly (m²)', c2(poly, M2)]],
      steps: [['Inside length and width = outside − 2 × wall.', trim(L, 1) + ' − 2 × ' + trim(tm, 3) + ' = ' + trim(iL, 3) + ' m, and ' + trim(W, 1) + ' − 2 × ' + trim(tm, 3) + ' = ' + trim(iW, 3) + ' m'],
        ['Inside area = length × width.', trim(iL, 3) + ' × ' + trim(iW, 3) + ' = ' + nd(area, 2) + ' m²'],
        ['Gravel = area × depth in metres.', nd(area, 2) + ' × ' + trim(gd / 1000, 3) + ' = ' + nd(grav, 2) + ' m³'],
        ['Poly = area × (1 + lap ÷ 100).', nd(area, 2) + ' × ' + trim(1 + lap / 100, 2) + ' = ' + nd(poly, 2) + ' m²']],
      answerText: 'Area ' + trim(area, 2) + ' m², gravel ' + trim(grav, 2) + ' m³, poly ' + trim(poly, 2) + ' m²',
      feedback: [{ cell: 0, value: L * W, hint: 'The slab is inside the wall. Take 2 × the wall thickness off each outside dimension.' }, { cell: 0, value: (L - tm) * (W - tm), hint: 'Take the wall off both ends: 2 × the thickness from each dimension.' },
        { cell: 1, value: area * gd, hint: 'Change the gravel depth to metres first: ' + gd + ' mm = ' + trim(gd / 1000, 3) + ' m.' }, { cell: 2, value: area + lap, hint: 'The lap is a percent of the area, not square metres. Multiply by (1 + ' + lap + ' ÷ 100).' },
        { cell: 2, value: area * lap / 100, hint: 'That is only the lap. Add it to the area: area × (1 + lap ÷ 100).' }] };
  });

  /* numeracy-rebar-count: cross bars in a footing */
  var BARS = { '10M': 0.785, '15M': 1.570, '20M': 2.355 };
  reg('numeracy-rebar-count', 'Count the cross bars in a footing', [2, 3], null, function (R, level) {
    var loop = level === 3 && R.chance(0.4), run, sp, tries = 0;
    do { run = loop ? R.step(10, 18, 0.1) : R.step(3, 18, 0.1); sp = R.step(200, 400, 50); } while (U.clean(run * 1000 % sp) === 0 && R.chance(0.8) && ++tries < 50);
    var cv = R.pick([50, 75]), fw = R.step(400, 800, 50), size = R.pick(fw >= 600 ? Object.keys(BARS) : ['10M', '15M']), kg = BARS[size];
    var sp2 = U.clean(run * 1000 / sp), n = loop ? ceil(sp2) : ceil(sp2) + 1, len = (fw - 2 * cv) / 1000, tl = n * len, mass = tl * kg;
    var prompt = '<p>A footing on a fictional job is <b>' + fw + ' mm</b> wide. Cross bars (' + size + ') run across the footing at <b>' + sp + ' mm</b> spacing ' +
      (loop ? 'all the way around a closed loop whose centreline is <b>' + trim(run, 1) + ' m</b> long.' : 'along a straight run of <b>' + trim(run, 1) + ' m</b>, with a bar at each end.') +
      ' The drawing notes say the cover is <b>' + cv + ' mm</b> at each end of a bar (job data). The hub gives ' + size + ' as <b>' + trim(kg, 3) + ' kg/m</b>.</p><p>Fill in the table. Lengths in metres, mass in kilograms to 1 decimal place.</p>';
    var rows = [['Number of bars', ncell(n, 0, 0)], ['Length of each bar (m)', ncell(len, 3, 0.001, 'm', ['m'])], ['Total length (m)', ncell(tl, 2, 0.01, 'm', ['m'])], ['Mass (kg)', ncell(mass, 1, 0.1, 'kg', ['kg'])]];
    var steps = [['Spaces = run ÷ spacing, in the same units.', fmt(run * 1000, 0) + ' mm ÷ ' + sp + ' = ' + (Math.abs(sp2 - Math.round(sp2)) < 1e-9 ? trim(sp2, 0) + ' exactly' : nd(sp2, 2) + ', rounded up to ' + ceil(sp2))],
      loop ? ['On a closed loop the last bar would land on the first, so bars = spaces.', ceil(sp2) + ' bars'] : ['On an open run, bars = spaces + 1.', ceil(sp2) + ' + 1 = ' + n + ' bars'],
      ['Length = footing width − 2 × cover.', fw + ' − 2 × ' + cv + ' = ' + (fw - 2 * cv) + ' mm = ' + trim(len, 3) + ' m'],
      ['Total length = bars × length.', n + ' × ' + trim(len, 3) + ' = ' + trim(tl, 3) + ' m'],
      ['Mass = total length × kg/m.', trim(tl, 3) + ' × ' + trim(kg, 3) + ' = ' + nd(mass, 2) + ' kg']];
    var fb = [{ cell: 1, value: (fw - cv) / 1000, hint: 'Take the cover off both ends of the bar: width − 2 × cover.' }, { cell: 1, value: fw / 1000, hint: 'Take the cover off both ends: width − 2 × cover.' },
      { cell: 0, value: loop ? floor(sp2) : floor(sp2) + 1, hint: 'Round the spaces up. Rounding down leaves a gap wider than the spacing.' }];
    if (!loop) fb.push({ cell: 0, value: ceil(sp2), hint: 'On an open run, add 1 bar: there is a bar at each end.' });
    else fb.push({ cell: 0, value: ceil(sp2) + 1, hint: 'On a closed loop do not add 1. The last bar would sit on top of the first.' });
    return { type: 'table', level: level, prompt: prompt, caption: size + ' cross bars', head: ['Item', 'Amount'], rows: rows, steps: steps,
      answerText: n + ' bars, ' + trim(len, 3) + ' m each, ' + trim(tl, 2) + ' m in all, ' + trim(mass, 1) + ' kg', feedback: fb };
  });

  /* ============ Numeracy 31 append: grid cut and fill for a pad ============ */
  /* weight of a station = number of pad cells that touch it. cells[r][c] true when that cell is part of the pad. */
  function weights(cells) {
    var R0 = cells.length, C0 = cells[0].length, w = [];
    for (var i = 0; i <= R0; i++) { w.push([]); for (var j = 0; j <= C0; j++) { var n = 0; [[i - 1, j - 1], [i - 1, j], [i, j - 1], [i, j]].forEach(function (p) { if (p[0] >= 0 && p[1] >= 0 && p[0] < R0 && p[1] < C0 && cells[p[0]][p[1]]) n++; }); w[i].push(n); } }
    return w;
  }
  function gridSvg(cells, w, names, sp) {
    var R0 = cells.length, C0 = cells[0].length, VW = 300, s = Math.min(200 / C0, 190 / R0), x0 = 40, y0 = 30, VH = Math.round(y0 + R0 * s + 46);
    var g = '<svg viewBox="0 0 ' + VW + ' ' + VH + '" width="100%" role="img" aria-label="Grid of ' + sp + ' m squares. Shaded squares are the pad. Each station where grid lines meet on the pad is labelled." xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif" style="max-width:380px">';
    g += '<rect x="0" y="0" width="' + VW + '" height="' + VH + '" fill="#ffffff"/>';
    for (var i = 0; i < R0; i++) for (var j = 0; j < C0; j++) g += '<rect x="' + rnd(x0 + j * s, 1) + '" y="' + rnd(y0 + i * s, 1) + '" width="' + rnd(s, 1) + '" height="' + rnd(s, 1) + '" fill="' + (cells[i][j] ? '#dbe7f3' : '#ffffff') + '" stroke="#999999"/>';
    for (i = 0; i <= R0; i++) for (j = 0; j <= C0; j++) if (w[i][j] > 0) {
      var cx = rnd(x0 + j * s, 1), cy = rnd(y0 + i * s, 1);
      g += '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#1f4e8c"/><text x="' + rnd(cx + 5, 1) + '" y="' + rnd(cy - 5, 1) + '" font-size="12" fill="#222222">' + names[i][j] + '</text>';
    }
    g += '<text x="' + rnd(x0 + C0 * s / 2, 1) + '" y="' + (VH - 12) + '" font-size="12" text-anchor="middle" fill="#222222">Each square is ' + sp + ' m by ' + sp + ' m</text>';
    return '<div class="figure-art" style="overflow-x:auto" tabindex="0" role="region" aria-label="Pad grid">' + g + '</svg></div>';
  }
  function gname(i, j) { return 'ABCDEFG'.charAt(i) + (j + 1); }
  reg('numeracy-grid-cut-fill', 'Grid cut and fill for a pad', [2, 3], ['weight'], function (R, level, o) {
    var form = o.form || (level === 2 ? 'weight' : 'table'), sp = R.pick([5, 10]);
    if (form === 'weight') {
      var R0 = 3, C0 = R.pick([3, 4]), cells = [], i, j;
      for (i = 0; i < R0; i++) { cells.push([]); for (j = 0; j < C0; j++) cells[i].push(true); }
      var cr = R.pick([[0, 0], [0, C0 - 1], [R0 - 1, 0], [R0 - 1, C0 - 1]]), bw = R.int(1, C0 - 2), bh = R.int(1, 2);
      for (i = 0; i < bh; i++) for (j = 0; j < bw; j++) cells[cr[0] === 0 ? i : R0 - 1 - i][cr[1] === 0 ? j : C0 - 1 - j] = false;
      var w = weights(cells), names = [], all = [];
      for (i = 0; i <= R0; i++) { names.push([]); for (j = 0; j <= C0; j++) { names[i].push(gname(i, j)); if (w[i][j] > 0) all.push({ n: gname(i, j), w: w[i][j] }); } }
      var pick = [];
      [1, 2, 3, 4].forEach(function (k) { var c = R.shuffle(all.filter(function (a) { return a.w === k; })); pick = pick.concat(c.slice(0, k === 3 ? 1 : 2)); });
      pick = R.shuffle(pick);
      var buckets = ['Weight 1', 'Weight 2', 'Weight 3', 'Weight 4'], fb = [];
      pick.forEach(function (c, ci) {
        for (var b = 0; b < 4; b++) if (b !== c.w - 1) fb.push({ card: ci, bucket: b, hint: c.w === 3 && b === 3 ? 'Station ' + c.n + ' is an inside corner of the L. Only 3 pad squares touch it, so its weight is 3.' : 'Count the shaded squares that touch station ' + c.n + ': ' + c.w + '.' });
      });
      return { type: 'classify', level: 2, prompt: '<p>A gravel pad (fictional job) is L-shaped on a ' + sp + ' m grid. For a grid volume, each station gets a weight: the number of pad squares that touch it. A corner of the pad is 1, an edge is 2, an inside corner of the L is 3 and a station inside the pad is 4.</p>' + gridSvg(cells, w, names, sp) + '<p>Give each station its weight.</p>',
        legend: 'Weight of each station', cards: pick.map(function (c) { return 'Station ' + c.n; }), buckets: buckets, answer: pick.map(function (c) { return c.w - 1; }),
        steps: [1, 2, 3, 4].map(function (k) { var l = pick.filter(function (c) { return c.w === k; }).map(function (c) { return c.n; }); return ['Weight ' + k + (k === 1 ? ' (outside corner)' : k === 2 ? ' (edge)' : k === 3 ? ' (inside corner)' : ' (inside the pad)'), l.length ? l.join(', ') : 'none of these']; }),
        answerText: pick.map(function (c) { return c.n + ': ' + c.w; }).join(', '), feedback: fb };
    }
    var rows0 = 3, cols0 = R.pick([3, 4]), st = [], pz, t = 0, cut, fill;
    do {
      st = [];
      for (var a = 0; a < rows0; a++) for (var b2 = 0; b2 < cols0; b2++) st.push({ n: gname(a, b2), e: R.dec(99.5, 101.5, 3), w: (a === 0 || a === rows0 - 1 ? 1 : 2) * (b2 === 0 || b2 === cols0 - 1 ? 1 : 2) });
      var mean = sum(st.map(function (x) { return x.e; })) / st.length;
      pz = rnd(mean + R.dec(-0.2, 0.2, 2), 2);
      st.forEach(function (x) { x.d = rnd(x.e - pz, 3); x.p = rnd(x.w * x.d, 3); });
      cut = sum(st.filter(function (x) { return x.d > 0; }).map(function (x) { return x.p; }));
      fill = -sum(st.filter(function (x) { return x.d < 0; }).map(function (x) { return x.p; }));
    } while ((cut < 0.3 || fill < 0.3 || st.some(function (x) { return x.d === 0; })) && ++t < 200);
    var q = sp * sp / 4, Vc = q * cut, Vf = q * fill, net = Vc - Vf, rows = [], fb2 = [], k = 0;
    var grid = st.map(function (x) { return [x.n, f3(x.e)]; });
    st.forEach(function (x) {
      rows.push([x.n, ncell(x.d, 3, 0.0005, 'm', ['m']), ncell(x.w, 0, 0), ncell(x.p, 3, 0.001, 'm', ['m'])]);
      fb2.push({ cell: k, value: -x.d, hint: 'Depth = existing − proposed. A station above the pad is cut, a plus number.' });
      fb2.push({ cell: k + 2, value: x.d, hint: 'Multiply the depth by the weight.' });
      k += 3;
    });
    var vcell = function (v) { return ncell(v, 1, 0.05, 'm³', ['m3']); };
    rows.push(['Cut volume', '', '', vcell(Vc)], ['Fill volume', '', '', vcell(Vf)], ['Surplus, cut − fill', '', '', vcell(net)]);
    var cutAll1 = q * sum(st.filter(function (x) { return x.d > 0; }).map(function (x) { return x.d; }));
    fb2.push({ cell: k, value: cutAll1, hint: 'Use the weights. A station inside the grid counts for more squares than a corner.' },
      { cell: k, value: sp * sp * cut, hint: 'Each station holds a quarter of each square it touches: multiply by the square\'s area ÷ 4.' },
      { cell: k, value: q * (cut - fill), hint: 'Work the cut stations and the fill stations separately. Netting them first gives the surplus, not the cut.' },
      { cell: k + 1, value: -Vf, hint: 'Write the fill volume as a plus number. The minus sign only tells you it is fill.' });
    var cs = st.filter(function (x) { return x.d > 0; }), fs = st.filter(function (x) { return x.d < 0; });
    return { type: 'table', level: 3, prompt: '<p>A gravel laydown pad (fictional job) is ' + (cols0 - 1) * sp + ' m × ' + (rows0 - 1) * sp + ' m on a ' + sp + ' m grid. The proposed pad is flat at <b>' + f3(pz) + '</b>. The grid has rows A to ' + 'ABC'.charAt(rows0 - 1) + ' and columns 1 to ' + cols0 + '. Existing ground elevations:</p>' +
        tbl(['Station', 'Existing'], grid) +
        '<p>For each station find the depth (existing − proposed, plus is cut), its weight (corner 1, edge 2, inside 4) and weight × depth. Then the cut and fill volumes and the surplus, in m³ to 1 decimal place. Square area ÷ 4 = ' + trim(q, 2) + ' m².</p>',
      caption: 'Grid volume sheet', head: ['Station', 'Depth', 'Weight', 'w × d'], rows: rows,
      steps: [['Depth at each station = existing − proposed.', st.map(function (x) { return x.n + ' ' + sgn3(x.d); }).join(', ')],
        ['Weight × depth.', st.map(function (x) { return x.n + ' ' + x.w + ' × ' + sgn3(x.d) + ' = ' + sgn3(x.p); }).join(', ')],
        ['Cut: add the plus products, then × square area ÷ 4.', '(' + cs.map(function (x) { return f3(x.p); }).join(' + ') + ') × ' + trim(q, 2) + ' = ' + f3(cut) + ' × ' + trim(q, 2) + ' = ' + nd(Vc, 2) + ' m³'],
        ['Fill: add the minus products as plus numbers, then × square area ÷ 4.', '(' + fs.map(function (x) { return f3(-x.p); }).join(' + ') + ') × ' + trim(q, 2) + ' = ' + f3(fill) + ' × ' + trim(q, 2) + ' = ' + nd(Vf, 2) + ' m³'],
        ['Surplus to haul = cut − fill (bank volume). A minus number means fill must be brought in. This is an estimator\'s method: close, not exact.', nd(Vc, 2) + ' − ' + nd(Vf, 2) + ' = ' + nd(net, 2) + ' m³']],
      answerText: 'Cut ' + trim(Vc, 1) + ' m³, fill ' + trim(Vf, 1) + ' m³, surplus ' + trim(net, 1) + ' m³', feedback: fb2 };
  });

  /* ============ Numeracy 31: level book and rod readings ============ */
  reg('numeracy-level-book', 'Level book: HI, elevations and the arithmetic check', [2, 3], ['book', 'rod'], function (R, level, o) {
    var form = o.form || (level === 3 ? 'book' : R.pick(['book', 'rod']));
    var BM = R.dec(95, 105, 3);
    if (form === 'rod') {
      var BS = R.dec(0.5, 3.5, 3), HI = BM + BS, des, FS, t = 0;
      /* The ground at the stake is drawn within 0.6 m of the design, as on a pad that has been rough graded. */
      do { des = rnd(BM + R.dec(-1.2, 1.2, 3), 3); FS = rnd(HI - des - R.dec(-0.6, 0.6, 3), 3); } while ((Math.abs(HI - FS - des) < 0.01 || Math.abs(HI - FS - des) > 0.6 || FS < 0.3 || FS > 4 || HI - des < 0.4 || HI - des > 3.9) && ++t < 200);
      var gr = rnd(HI - FS, 3), dif = rnd(gr - des, 3), mm = Math.round(Math.abs(dif) * 1000), rodR = rnd(HI - des, 3), ask = R.pick(['reading', 'cutfill']);
      var intro = '<p>A gravel pad on a fictional job has a design elevation of <b>' + f3(des) + '</b>. The benchmark is <b>' + f3(BM) + '</b>. The level is set up and the backsight on the benchmark reads <b>' + f3(BS) + '</b>.</p>';
      var st = [['HI = benchmark + BS.', f3(BM) + ' + ' + f3(BS) + ' = ' + f3(HI)]];
      if (ask === 'reading') return plain({ level: 2, prompt: intro + '<p>What rod reading do you need on top of a grade stake set at the design elevation? Three decimal places.</p>', label: 'Rod reading', answer: rodR, dp: 3, tol: 0.0005, unit: 'm', units: ['m'],
        steps: st.concat([['Rod reading needed = HI − design elevation.', f3(HI) + ' − ' + f3(des) + ' = ' + f3(rodR)]]), answerText: f3(rodR) + ' m',
        feedback: [{ value: rnd(des - HI, 3), hint: 'Rod reading = HI − design, in that order. A rod reading is never a minus number.' }, { value: rnd(BM - des, 3), hint: 'Use the HI, the benchmark plus the backsight, not the benchmark alone.' }, { value: rnd(HI + des, 3), hint: 'Subtract the design elevation from the HI: rod reading = HI − design.' }] });
      var opts = ['Cut ' + mm + ' mm', 'Fill ' + mm + ' mm', 'At design height'], ans = dif > 0 ? 0 : 1;
      return { type: 'choice', level: 2, prompt: intro + '<p>The rod reading on a stake at one corner, from the same setup, is <b>' + f3(FS) + '</b>. Is that corner cut or fill, and by how much?</p>', legend: 'Cut or fill at the stake', options: opts, answer: ans,
        steps: st.concat([['Ground = HI − rod reading.', f3(HI) + ' − ' + f3(FS) + ' = ' + f3(gr)], ['Ground − design. Plus is cut, minus is fill.', f3(gr) + ' − ' + f3(des) + ' = ' + sgn3(dif) + ', so ' + opts[ans].toLowerCase()]]),
        answerText: opts[ans] + ' (ground ' + f3(gr) + ', design ' + f3(des) + ')',
        feedback: [{ choice: 1 - ans, hint: 'Ground − design = ' + sgn3(dif) + '. Plus means the ground is too high, so dig it down (cut). Minus means build it up (fill).' }, { choice: 2, hint: 'A rod reading is subtracted: ground elevation = HI − reading. Work it out and compare it with the design.' }] };
    }
    var n = level === 3 ? R.int(3, 4) : 2, bs = [], fs = [], tt = 0;
    do { bs = []; fs = []; for (var i = 0; i < n; i++) { bs.push(R.dec(0.5, 3.5, 3)); fs.push(R.dec(0.5, 3.5, 3)); } } while (bs.some(function (b, k) { return Math.abs(b - fs[k]) < 0.05; }) && ++tt < 100);
    var rows = [], fb = [], c = 0, el = BM, steps = [], his = [];
    var names = ['BM'].concat(Array.apply(null, Array(n - 1)).map(function (_, k) { return 'TP' + (k + 1); })).concat(['Stake']);
    for (i = 0; i <= n; i++) {
      var row = [names[i]], hasBS = i < n, hasFS = i > 0;
      if (hasFS) { var e0 = rnd(his[i - 1] - fs[i - 1], 3); steps.push([names[i] + ' elevation = HI − FS.', f3(his[i - 1]) + ' − ' + f3(fs[i - 1]) + ' = ' + f3(e0)]); el = e0; }
      if (hasBS) { var hi = rnd(el + bs[i], 3); his.push(hi); steps.push([(i ? 'Move the level. ' : '') + 'HI = ' + names[i] + ' elevation + BS.', f3(el) + ' + ' + f3(bs[i]) + ' = ' + f3(hi)]); }
      row.push(hasBS ? f3(bs[i]) : '');
      if (hasBS) { row.push(ncell(his[i], 3, 0.0005)); fb.push({ cell: c, value: rnd(el - bs[i], 3), hint: 'A backsight is added: HI = elevation + BS.' }); c++; } else row.push('');
      row.push(hasFS ? f3(fs[i - 1]) : '');
      if (i === 0) row.push(f3(BM)); else { row.push(ncell(el, 3, 0.0005)); fb.push({ cell: c, value: rnd(his[i - 1] + fs[i - 1], 3), hint: 'A foresight is subtracted: elevation = HI − FS.' }); c++; }
      rows.push(row);
    }
    var sB = rnd(sum(bs), 3), sF = rnd(sum(fs), 3), chk = rnd(sB - sF, 3);
    rows.push(['Check', ncell(sB, 3, 0.0005), '', ncell(sF, 3, 0.0005), ncell(chk, 3, 0.0005)]);
    fb.push({ cell: c + 2, value: rnd(sB + sF, 3), hint: 'The check is sum of BS − sum of FS. It must equal last elevation − first elevation.' }, { cell: c + 2, value: rnd(sF - sB, 3), hint: 'Sum of BS − sum of FS, in that order.' });
    steps.push(['Arithmetic check: sum of BS − sum of FS = last − first.', f3(sB) + ' − ' + f3(sF) + ' = ' + sgn3(chk) + ', and ' + f3(el) + ' − ' + f3(BM) + ' = ' + sgn3(rnd(el - BM, 3)) + '. They match.']);
    return { type: 'table', level: level === 3 ? 3 : 2, prompt: '<p>A crew on a fictional job carries an elevation from the benchmark (<b>' + f3(BM) + '</b>) to a footing stake' + (n > 1 ? ' through ' + (n - 1) + ' turning ' + plural(n - 1, 'point', 'points') : '') + '. Fill in every HI and elevation, then the check row: the sum of the BS, the sum of the FS, and sum of BS − sum of FS in the Elevation column.</p>',
      caption: 'Level book', head: ['Point', 'BS', 'HI', 'FS', 'Elevation'], rows: rows, steps: steps,
      answerText: 'HI ' + his.map(f3).join(', ') + '. Stake elevation ' + f3(el) + '. Check ' + f3(sB) + ' − ' + f3(sF) + ' = ' + sgn3(chk), feedback: fb };
  });

  /* ============ Numeracy 32: percent grade ============ */
  var GRADES = [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8];
  /* [job, lowest and highest grade in percent that makes sense for it] */
  var GJOBS = [['a driveway from the garage slab to the curb', 1, 8], ['a gravel path to a shed', 1, 5], ['a sidewalk along a building', 1, 2], ['the ground away from a foundation', 2, 8], ['a drain trench', 0.5, 2]];
  reg('numeracy-percent-grade', 'Percent grade, 1 in n, fall and angle', [1, 2, 3], ['grade', 'one-in', 'fall', 'angle'], function (R, level, o) {
    var form = o.form || (level === 1 ? 'grade' : level === 2 ? R.pick(['grade', 'one-in', 'fall']) : R.pick(['angle', 'slope'])), gj = R.pick(GJOBS), job = gj[0];
    var lv = o.form ? (form === 'angle' ? 3 : form === 'grade' && level === 1 ? 1 : 2) : level;
    var run, rise, e1, e2, gp, t = 0;
    if (lv === 1) { run = R.int(5, 60); gp = R.pick(GRADES.filter(function (x) { return x >= gj[1] && x <= gj[2]; })); rise = rnd(run * gp / 100, 3); }
    else { do { run = R.step(5, 60, 0.5); rise = R.dec(Math.max(0.05, run * gj[1] / 100), Math.max(0.06, Math.min(4, run * gj[2] / 100)), 3); } while ((rise / run * 100 < gj[1] || rise / run * 100 > gj[2]) && ++t < 100); }
    e1 = R.dec(98, 104, 3); e2 = rnd(e1 - rise, 3);
    var g = rise / run * 100, n1 = run / rise, ang = Math.atan(rise / run) * 180 / Math.PI;
    var intro = '<p>On a fictional job, ' + job + ' runs from a point at elevation <b>' + f3(e1) + '</b> down to a point at <b>' + f3(e2) + '</b>. ';
    var riseSt = ['Rise = higher − lower elevation.', f3(e1) + ' − ' + f3(e2) + ' = ' + f3(rise) + ' m'];
    var pct = function (o2) { o2.type = 'number'; o2.unit = '%'; o2.units = ['%']; return o2; };
    if (form === 'grade' || form === 'one-in') {
      var it = form === 'grade' ? pct({ prompt: intro + 'The horizontal distance between them is <b>' + trim(run, 1) + ' m</b>.</p><p>What is the grade in percent, to 2 decimal places?</p>', label: 'Grade', answer: g, dp: 2, tol: 0.01,
        steps: [riseSt, ['Grade = rise ÷ run × 100.', f3(rise) + ' ÷ ' + trim(run, 1) + ' × 100 = ' + nd(g, 2) + '%, falling toward the lower point']], answerText: trim(g, 2) + '%',
        feedback: [{ value: run / rise * 100, hint: 'Rise ÷ run, not run ÷ rise. The rise is the small number.' }, { value: g / 100, tol: 0.0001, hint: 'Multiply by 100 to give a percent.' }, { value: run / rise, tol: 0.01, hint: 'That is n in "1 in n". The grade in percent is rise ÷ run × 100.' }] })
        : plain({ prompt: intro + 'The horizontal distance between them is <b>' + trim(run, 1) + ' m</b>.</p><p>Write the slope as 1 in n. What is n, to 2 decimal places?</p>', label: 'n', answer: n1, dp: 2, tol: 0.01,
          steps: [riseSt, ['n = run ÷ rise.', trim(run, 1) + ' ÷ ' + f3(rise) + ' = ' + nd(n1, 2) + ', so 1 in ' + trim(n1, 2)]], answerText: '1 in ' + trim(n1, 2),
          feedback: [{ value: rise / run, tol: 0.0001, hint: 'Run ÷ rise, so n is the bigger number.' }, { value: g, tol: 0.01, hint: 'That is the grade in percent. For 1 in n, n = run ÷ rise.' }] });
      it.level = lv; return it;
    }
    if (form === 'fall') {
      var gg = R.step(gj[1], gj[2], 0.5), len = R.step(5, 60, 0.5), fall = gg / 100 * len;
      return plain({ level: 2, prompt: '<p>On a fictional job, the drawing says ' + job + ' falls at <b>' + trim(gg, 1) + '%</b> over a horizontal distance of <b>' + trim(len, 1) + ' m</b>.</p><p>How much does it fall, in metres to 3 decimal places?</p>', label: 'Fall', answer: fall, dp: 3, tol: 0.0005, unit: 'm', units: ['m'],
        steps: [['Fall = grade ÷ 100 × length.', trim(gg, 1) + ' ÷ 100 × ' + trim(len, 1) + ' = ' + f3(fall) + ' m']], answerText: f3(fall) + ' m',
        feedback: [{ value: gg * len, hint: 'The grade is a percent. Divide it by 100 first.' }, { value: len / gg, hint: 'Multiply the length by the grade ÷ 100.' }] });
    }
    if (form === 'angle') return plain({ level: 3, prompt: intro + 'The horizontal distance between them is <b>' + trim(run, 1) + ' m</b>.</p><p>What is the angle of the slope in degrees, to 2 decimal places? (Calculator in degree mode.)</p>', label: 'Angle', answer: ang, dp: 2, tol: 0.01, unit: '°', units: ['°', 'degrees', 'deg'], unitName: 'degrees',
      steps: [riseSt, ['Angle = tan⁻¹(rise ÷ run).', 'tan⁻¹(' + f3(rise) + ' ÷ ' + trim(run, 1) + ') = ' + nd(ang, 2) + '°']], answerText: trim(ang, 2) + '°',
      feedback: [{ value: g, tol: 0.01, hint: 'That is the grade in percent. Percent is not degrees: angle = tan⁻¹(rise ÷ run).' }, { value: Math.atan(run / rise) * 180 / Math.PI, tol: 0.01, hint: 'Rise ÷ run inside the tan⁻¹, not run ÷ rise.' }, { value: Math.atan(rise / run), tol: 0.0001, hint: 'Your calculator is in radians. Switch it to degree mode.' }] });
    var Ls = Math.sqrt(run * run + rise * rise), Lsr = rnd(Ls, 3), hz = Math.sqrt(Lsr * Lsr - rise * rise), g2 = rise / hz * 100;
    return pct({ level: 3, prompt: intro + 'A tape laid along the ground between them reads <b>' + f3(Lsr) + ' m</b>.</p><p>What is the grade in percent, to 2 decimal places? Grade uses the horizontal distance.</p>', label: 'Grade', answer: g2, dp: 2, tol: 0.01,
      steps: [riseSt, ['Horizontal run = √(slope length² − rise²).', '√(' + f3(Lsr) + '² − ' + f3(rise) + '²) = ' + nd(hz, 3) + ' m'], ['Grade = rise ÷ run × 100.', f3(rise) + ' ÷ ' + nd(hz, 3) + ' × 100 = ' + nd(g2, 2) + '%']], answerText: trim(g2, 2) + '%',
      feedback: [{ value: rise / Lsr * 100, tol: 0.005, hint: 'The tape was along the slope. Find the horizontal run first: √(slope length² − rise²).' }, { value: hz / rise * 100, hint: 'Rise ÷ run, not run ÷ rise.' }] });
  });

  /* ============ Numeracy 34 append: coordinates, azimuth and the nearest extinguisher ============ */
  function quadOf(dN, dE) { return (dN >= 0 ? 'N' : 'S') + (dE >= 0 ? 'E' : 'W'); }
  function azOf(q, b) { return q === 'NE' ? b : q === 'SE' ? 180 - b : q === 'SW' ? 180 + b : 360 - b; }
  function deg(x) { return x * 180 / Math.PI; }
  function twoPoints(R) {
    var N1 = R.dec(5000, 5500, 3), E1 = R.dec(5000, 5500, 3), dN, dE, t = 0;
    do { dN = R.dec(-150, 150, 3); dE = R.dec(-150, 150, 3); } while ((Math.abs(dN) < 5 || Math.abs(dE) < 5 || Math.abs(Math.abs(dN) - Math.abs(dE)) < 2) && ++t < 100);
    var N2 = rnd(N1 + dN, 3), E2 = rnd(E1 + dE, 3);
    return { N1: N1, E1: E1, N2: N2, E2: E2, dN: rnd(N2 - N1, 3), dE: rnd(E2 - E1, 3) };
  }
  function ptTxt(name, N, E) { return name + ': N ' + fmt(N, 3) + ' E ' + fmt(E, 3); }
  reg('numeracy-coordinates-azimuth', 'Inverse: distance and azimuth from coordinates', [2, 3], ['inverse', 'bearing', 'quadrant'], function (R, level, o) {
    var form = o.form || (level === 3 ? 'inverse' : R.pick(['bearing', 'quadrant']));
    if (form === 'bearing') {
      var q = R.pick(['NE', 'SE', 'SW', 'NW']), b = R.dec(5, 85, 2), az = rnd(azOf(q, b), 2), btxt = q.charAt(0) + ' ' + trim(b, 2) + '° ' + q.charAt(1);
      if (R.chance(0.6)) return plain({ level: 2, prompt: '<p>A layout sheet (fictional job) gives the direction of a line as the bearing <b>' + btxt + '</b>. What is its azimuth, in degrees to 2 decimal places?</p>', label: 'Azimuth', answer: az, dp: 2, tol: 0.005, unit: '°', units: ['°', 'degrees', 'deg'], unitName: 'degrees',
        steps: [['Quadrant ' + q + '. Use the table: NE = β, SE = 180° − β, SW = 180° + β, NW = 360° − β.', (q === 'NE' ? trim(b, 2) : q === 'SE' ? '180 − ' + trim(b, 2) : q === 'SW' ? '180 + ' + trim(b, 2) : '360 − ' + trim(b, 2)) + ' = ' + trim(az, 2) + '°']], answerText: trim(az, 2) + '°',
        feedback: [{ value: b, hint: 'The bearing angle is measured from north or south. An azimuth is measured clockwise from north, so use the quadrant rule.' }, { value: rnd(180 + b, 2), hint: 'S … E is the SE quadrant: azimuth = 180° − β.' }, { value: rnd(180 - b, 2), hint: 'S … W is the SW quadrant: azimuth = 180° + β.' }, { value: rnd(360 - b, 2), hint: 'Check the quadrant letters. 360° − β is for N … W only.' }] });
      return plain({ level: 2, prompt: '<p>A line on a fictional site has an azimuth of <b>' + trim(az, 2) + '°</b>. Write it as a bearing. What is the bearing angle β, in degrees to 2 decimal places? (Name the letters in your head too.)</p>', label: 'Bearing angle', answer: b, dp: 2, tol: 0.005, unit: '°', units: ['°', 'degrees', 'deg'], unitName: 'degrees',
        steps: [['Find the quadrant from the azimuth: 0 to 90 NE, 90 to 180 SE, 180 to 270 SW, 270 to 360 NW.', trim(az, 2) + '° is in ' + q], ['Turn the table round: NE β = az, SE β = 180° − az, SW β = az − 180°, NW β = 360° − az.', 'β = ' + trim(b, 2) + '°, bearing ' + btxt]], answerText: btxt,
        feedback: [{ value: az, hint: 'A bearing angle is 0° to 90°, from north or south. Use the quadrant to turn the azimuth into β.' }, { value: rnd(Math.abs(180 - az), 2), hint: 'Check the quadrant. 180° − az works for SE only.' }] });
    }
    var p = twoPoints(R), qq = quadOf(p.dN, p.dE), beta = deg(Math.atan(Math.abs(p.dE) / Math.abs(p.dN))), azm = azOf(qq, beta), dist = Math.sqrt(p.dN * p.dN + p.dE * p.dE);
    var pts = '<p class="px-given">' + ptTxt('Control point CP', p.N1, p.E1) + '<br>' + ptTxt('Stake S', p.N2, p.E2) + '</p>';
    var dSt = ['ΔN = N of S − N of CP, ΔE = E of S − E of CP.', 'ΔN = ' + fmt(p.N2, 3) + ' − ' + fmt(p.N1, 3) + ' = ' + sgn3(p.dN) + ', ΔE = ' + fmt(p.E2, 3) + ' − ' + fmt(p.E1, 3) + ' = ' + sgn3(p.dE)];
    var qSt = ['The signs give the quadrant.', 'ΔN is ' + (p.dN > 0 ? '+, north' : '−, south') + ', ΔE is ' + (p.dE > 0 ? '+, east' : '−, west') + ', so ' + qq];
    if (form === 'quadrant') {
      var Q = ['NE', 'SE', 'SW', 'NW'], ai = Q.indexOf(qq);
      return { type: 'choice', level: 2, prompt: '<p>A fictional site has these two points.</p>' + pts + '<p>Going from CP to S, which way does the line run?</p>', legend: 'Quadrant of the line from CP to S', options: ['NE', 'SE', 'SW', 'NW'], answer: ai,
        steps: [dSt, qSt], answerText: qq,
        feedback: Q.map(function (x, k) { return { choice: k, hint: x.charAt(0) !== qq.charAt(0) ? 'Look at ΔN = ' + sgn3(p.dN) + '. Plus is north, minus is south. Read the N and E labels, not the order of the numbers.' : 'Look at ΔE = ' + sgn3(p.dE) + '. Plus is east, minus is west.' }; }) };
    }
    var swapped = azOf(qq, deg(Math.atan(Math.abs(p.dN) / Math.abs(p.dE))));
    return { type: 'table', level: 3, prompt: '<p>A fictional site has these two points.</p>' + pts + '<p>Inverse from CP to S. ΔN and ΔE in metres to 3 decimal places (with a minus sign where needed), the distance to 3 decimal places and the azimuth in degrees to 2 decimal places.</p>',
      caption: 'Inverse from CP to S', head: ['Item', 'Value'],
      rows: [['ΔN (m)', ncell(p.dN, 3, 0.0005, 'm', ['m'])], ['ΔE (m)', ncell(p.dE, 3, 0.0005, 'm', ['m'])], ['Distance (m)', ncell(dist, 3, 0.002, 'm', ['m'])], ['Azimuth (°)', ncell(azm, 2, 0.01, '°', ['°', 'degrees', 'deg'])]],
      steps: [dSt, ['Distance = √(ΔN² + ΔE²).', '√(' + f3(Math.abs(p.dN)) + '² + ' + f3(Math.abs(p.dE)) + '²) = ' + nd(dist, 3) + ' m'], ['β = tan⁻¹(|ΔE| ÷ |ΔN|), sizes only.', 'tan⁻¹(' + f3(Math.abs(p.dE)) + ' ÷ ' + f3(Math.abs(p.dN)) + ') = ' + nd(beta, 2) + '°'], qSt,
        ['Azimuth from the quadrant table.', (qq === 'NE' ? nd(beta, 2) : qq === 'SE' ? '180 − ' + nd(beta, 2) : qq === 'SW' ? '180 + ' + nd(beta, 2) : '360 − ' + nd(beta, 2)) + ' = ' + nd(azm, 2) + '°']],
      answerText: 'ΔN ' + sgn3(p.dN) + ', ΔE ' + sgn3(p.dE) + ', distance ' + f3(dist) + ' m, azimuth ' + trim(azm, 2) + '°',
      feedback: [{ cell: 0, value: -p.dN, hint: 'Going from CP to S: N of S − N of CP.' }, { cell: 1, value: -p.dE, hint: 'Going from CP to S: E of S − E of CP.' }, { cell: 2, value: -dist, hint: 'A distance is never a minus number.' },
        { cell: 3, value: beta, tol: 0.01, hint: 'That is the bearing angle β. Use the quadrant (' + qq + ') to turn it into an azimuth.' }, { cell: 3, value: swapped, tol: 0.01, hint: 'β = tan⁻¹(ΔE ÷ ΔN). You have ΔN and ΔE swapped.' }] };
  });

  var STATIONS = ['saw', 'drill press', 'welding bay', 'grinding bench', 'press brake', 'paint booth'];
  reg('numeracy-nearest-point-check', 'Is every station close to an extinguisher?', [2, 3], ['fails', 'distance'], function (R, level, o) {
    var form = o.form || R.pick(['fails', 'distance']), ns = level === 3 ? R.int(5, 6) : 4, nx = level === 3 ? 3 : 2, lim = R.int(8, 15), st, ex, t = 0;
    function dist(a, b) { return Math.sqrt((a.N - b.N) * (a.N - b.N) + (a.E - b.E) * (a.E - b.E)); }
    function near(s) { var m = Infinity; ex.forEach(function (e) { m = Math.min(m, dist(s, e)); }); return m; }
    var ok = false;
    while (!ok && t++ < 500) {
      ex = []; st = [];
      for (var k = 0; k < nx; k++) ex.push({ n: 'X' + (k + 1), N: R.int(0, 30), E: R.int(0, 30) });
      var names = R.sample(STATIONS, ns);
      for (k = 0; k < ns; k++) st.push({ n: 'S' + (k + 1) + ' ' + names[k], N: R.int(0, 30), E: R.int(0, 30) });
      var nf = st.filter(function (s) { return near(s) > lim + 1e-9; }).length;
      ok = nf >= 1 && nf <= (ns >= 5 ? ns - 2 : ns - 1) && st.every(function (s) { var d = near(s); return Math.abs(d - lim) > 0.3 || Math.abs(d - lim) < 1e-9; }) && st.every(function (s) { return near(s) > 0; });
    }
    var tbl2 = tbl(['Point', 'N (m)', 'E (m)'], ex.map(function (e) { return ['Extinguisher ' + e.n, e.N, e.E]; }).concat(st.map(function (s) { return ['Station ' + s.n, s.N, s.E]; })));
    var intro = '<p>Fraser Bend Fabrication (fictional) has drawn its shop floor on a 1 m grid. The shop\'s rule (job data): every work station must be no more than <b>' + lim + ' m</b> from an extinguisher, measured as a straight line. A station exactly at ' + lim + ' m passes.</p>' + tbl2;
    var f12 = ['Remember.', 'A straight line is the shortest a walk could be, so a station that fails on a straight line fails for sure, and a station that passes still needs the walking route checked.'];
    var dSteps = st.map(function (s) { return ['Station ' + s.n, ex.map(function (e) { return e.n + ': √(' + Math.abs(s.N - e.N) + '² + ' + Math.abs(s.E - e.E) + '²) = ' + nd(dist(s, e), 2) + ' m'; }).join(', ') + '. Nearest ' + nd(near(s), 2) + ' m, ' + (near(s) > lim + 1e-9 ? 'over ' + lim + ' m: fails' : 'no more than ' + lim + ' m: passes')]; });
    if (form === 'distance') {
      var s0 = R.pick(st), dmin = near(s0), d1 = dist(s0, ex[0]);
      var fbD = [{ value: Math.abs(s0.N - ex[0].N) + Math.abs(s0.E - ex[0].E), hint: 'A straight line is the hypotenuse: √(ΔN² + ΔE²), not ΔN + ΔE.' }, { value: dmin * dmin, hint: 'Take the square root at the end.' }];
      if (Math.abs(d1 - dmin) > 0.01) fbD.unshift({ value: d1, tol: 0.01, hint: 'That is the distance to X1 only. Work out the distance to every extinguisher and take the nearest.' });
      return plain({ level: level, prompt: intro + '<p>How far is station ' + s0.n + ' from its nearest extinguisher, in metres to 2 decimal places?</p>', label: 'Distance', answer: dmin, dp: 2, tol: 0.01, unit: 'm', units: ['m'],
        steps: [dSteps[st.indexOf(s0)], ['Distance = √(ΔN² + ΔE²) to each extinguisher. Keep the smallest.', nd(dmin, 2) + ' m'], f12], answerText: trim(dmin, 2) + ' m', feedback: fbD });
    }
    var fails = [], fb = [];
    st.forEach(function (s, k) {
      var d = near(s), d1x = dist(s, ex[0]);
      if (d > lim + 1e-9) { fails.push(k); fb.push({ missing: k, hint: 'Station ' + s.n + ' is ' + nd(d, 2) + ' m from its nearest extinguisher, over the ' + lim + ' m rule.' }); }
      else if (Math.abs(d - lim) < 1e-9) fb.push({ choice: k, hint: 'Station ' + s.n + ' is exactly ' + lim + ' m away. At the limit passes, over it fails.' });
      else if (d1x > lim + 1e-9) fb.push({ choice: k, hint: 'Station ' + s.n + ' is far from X1, but another extinguisher is only ' + nd(d, 2) + ' m away. Use the nearest one.' });
      else fb.push({ choice: k, hint: 'Station ' + s.n + ' is ' + nd(d, 2) + ' m from its nearest extinguisher, within the rule.' });
    });
    return { type: 'multi', level: level, prompt: intro + '<p>Which stations fail the shop\'s rule? Select all that fail.</p>', legend: 'Stations that fail', options: st.map(function (s) { return 'Station ' + s.n; }), answer: fails,
      steps: dSteps.concat([['Stations that fail.', fails.map(function (k) { return st[k].n; }).join(', ')], f12]), answerText: 'Fail: ' + fails.map(function (k) { return 'station ' + st[k].n; }).join(', '), feedback: fb };
  });

  /* ============ Numeracy 09 append: three kinds of measuring mistake ============ */
  /* Each story: [text, kind]. kind 0 slip, 1 steady error, 2 normal scatter. Every story is a measuring story.
     ERRS2 (level 2 only) need the test the lesson gives: would measuring again catch it, would another tape catch it, or is it a millimetre or two? */
  var ERRS = [
    ['Kim reads 1 690 mm on the tape and writes 1 960 mm on the cut list.', 0], ['Sam reads a wall at 3 045 mm but types 3 405 into the phone.', 0],
    ['A length is called out as "two-four-oh-five" and written down as 2 450.', 0], ['Lee counts the metre marks wrong once and writes 4 210 for a 3 210 mm opening.', 0],
    ['Ana writes the height of window A in the box for window B.', 0], ['Jo measures one header from the wrong pencil line and gets 1 140 mm instead of 1 240 mm.', 0],
    ['A helper reads the tape upside down once and writes 9 where the mark says 6.', 0], ['Dee skips a 100 mm mark once and writes down one rail 100 mm short.', 0],
    ['The hook on Pat\'s tape is bent, so every length Pat measures is 3 mm long.', 1], ['An old tape has been stretched, and every long length it gives comes out a little short.', 1],
    ['A tape with a loose hook is used for inside measurements, so every inside reading comes out 2 mm short.', 1],
    ['A plan drawn at 1:100 is read as if it were 1:50, so every length taken off it is half what it should be.', 1, 'Measuring again off the same plan with the same scale gives the same wrong answer, so it is steady. Check one length against a dimension written on the plan.'],
    ['A worker "burns" the first 100 mm of a worn tape but forgets to take the 100 mm off, every time.', 1], ['A laser measure is set to measure from its back but is held from its front, so every reading is too long by the same amount.', 1],
    ['Every inside measurement is read with the case length added wrong, by the same 5 mm each time.', 1], ['A crew uses a tape whose first metre was cut off and glued back crooked, so every reading past it is off by the same amount.', 1],
    ['Three careful readings of the same wall: 4 212, 4 214 and 4 213 mm.', 2], ['Two workers measure the same opening with care and get 902 and 903 mm.', 2],
    ['A long room measured twice with care reads 7 388 and 7 390 mm.', 2], ['Three workers measure the same stud with care and get 2 399, 2 401 and 2 400 mm.', 2],
    ['A slab measured three times at the same spot reads 101, 102 and 101 mm thick.', 2], ['A 3 m board measured three times reads 3 001, 3 000 and 3 001 mm.', 2],
    ['Two careful tape readings of a footing width give 600 and 601 mm.', 2], ['The same pipe measured on Monday and on Tuesday reads 1 525 and 1 526 mm.', 2]
  ];
  var ERRS2 = [
    ['Two readings of the same opening with the same tape: 1 204 mm, then 1 304 mm.', 0, 'Readings 100 mm apart are not scatter. One of them is a misread: measure again to find out which.'],
    ['Three readings of a slab edge: 3 605, 3 606 and 3 065 mm.', 0, 'Two readings agree within a millimetre and one is 540 mm off. That one is a slip with two digits swapped. Measure again.'],
    ['A reading of 2 438 mm goes on the list for a wall that two other tapes put at 2 483 mm. Measuring again with the first tape gives 2 483 mm.', 0, 'Measuring again with the same tape gave the right number, so it was a one-time slip, not the tape.'],
    ['Every length Jun takes agrees with his own second reading, but each is 4 mm longer than the same length on the site\'s checked tape.', 1, 'Jun\'s readings agree with each other, so measuring again does not catch it. They are all 4 mm off the checked tape the same way: a steady error.'],
    ['Mia\'s readings always agree with her own second reading, but her tape shows 1 000 mm where the shop\'s steel rule shows 997 mm.', 1, 'Measuring again with the same tape gives the same answer, so it does not catch this. The check against the steel rule shows every reading is off the same way: a steady error.'],
    ['Two tapes that were both checked this morning read the same rough opening as 2 450 and 2 451 mm.', 2, 'Two checked tapes a millimetre apart is normal scatter. Take the average.'],
    ['A 6 m wall is measured with care four times: 6 002, 6 000, 6 001 and 6 003 mm.', 2, 'The readings go up and down by a millimetre or two. That is normal scatter. Take the average.']
  ];
  reg('numeracy-error-type', 'Slip, steady error or normal scatter?', [1, 2], null, function (R, level) {
    var pick = [];
    [0, 1, 2].forEach(function (b) {
      var easy = ERRS.filter(function (e) { return e[1] === b; });
      if (level === 2) pick = pick.concat(R.sample(easy, 1), R.sample(ERRS2.filter(function (e) { return e[1] === b; }), 1));
      else pick = pick.concat(R.sample(easy, 2));
    });
    pick = R.shuffle(pick);
    var buckets = ['Slip', 'Steady error', 'Normal scatter'], catchIt = ['measure again', 'check against another tape or a known length', 'take the average'], fb = [];
    pick.forEach(function (e, ci) {
      if (e[1] === 1) fb.push({ card: ci, bucket: 0, hint: e[2] || 'Measuring again with the same tape gives the same wrong answer, so it is steady. Check against another tape or a known length.' }, { card: ci, bucket: 2, hint: e[2] || 'Every reading is off the same way. That is a steady error, not scatter.' });
      if (e[1] === 0) fb.push({ card: ci, bucket: 1, hint: e[2] || 'It happened once: a wrong digit, line or box. That is a slip. Measuring again catches it.' }, { card: ci, bucket: 2, hint: e[2] || 'Scatter is a millimetre or two between careful readings. This is a wrong number written once: a slip.' });
      if (e[1] === 2) fb.push({ card: ci, bucket: 0, hint: e[2] || 'Careful readings a millimetre or two apart are normal. Take the average.' }, { card: ci, bucket: 1, hint: e[2] || 'The readings go up and down a little, not all off the same way. That is normal scatter.' });
    });
    return { type: 'classify', level: level, prompt: '<p>Six short stories from fictional job sites. Sort each one: a slip (a one-time mistake), a steady error (the same mistake every time) or normal scatter (small differences between careful readings).</p>',
      legend: 'What kind of measuring mistake?', cards: pick.map(function (e) { return e[0]; }), buckets: buckets, answer: pick.map(function (e) { return e[1]; }),
      steps: buckets.map(function (bk, k) { return [bk + ': ' + catchIt[k] + '.', pick.filter(function (e) { return e[1] === k; }).map(function (e) { return e[0]; }).join(' ')]; }),
      answerText: pick.map(function (e) { return buckets[e[1]]; }).join(', '), feedback: fb };
  });

  /* ============ Numeracy 23 append: substantially performed, the 3-2-1 test (Builders Lien Act s. 1 (2)) ============ */
  function spLimit(Pr) { return 0.03 * Math.min(Pr, 500000) + 0.02 * Math.max(0, Math.min(Pr, 1000000) - 500000) + 0.01 * Math.max(0, Pr - 1000000); }
  function spSteps(Pr) {
    var a = 0.03 * Math.min(Pr, 500000), b = 0.02 * Math.max(0, Math.min(Pr, 1000000) - 500000), c = 0.01 * Math.max(0, Pr - 1000000), parts = ['3% × ' + dol(Math.min(Pr, 500000)) + ' = ' + dol(a)];
    if (Pr > 500000) parts.push('2% × ' + dol(Math.min(Pr, 1000000) - 500000) + ' = ' + dol(b));
    if (Pr > 1000000) parts.push('1% × ' + dol(Pr - 1000000) + ' = ' + dol(c));
    return [['The test (Builders Lien Act, s. 1 (2)): 3% of the first $500,000, 2% of the next $500,000, 1% of the rest.', parts.join(', ')], ['Limit = the parts added.', parts.length > 1 ? [a, b, c].slice(0, parts.length).map(dol).join(' + ') + ' = ' + dol(spLimit(Pr)) : dol(a)]];
  }
  reg('numeracy-substantial-performance', 'Substantially performed or not: the 3-2-1 test', [2, 3], ['limit', 'decide', 'reverse'], function (R, level, o) {
    var form = o.form || (level === 2 ? R.pick(['limit', 'decide']) : R.pick(['limit', 'decide', 'reverse'])), lv = form === 'reverse' ? 3 : level;
    var Pr = lv === 2 ? R.step(300000, 1000000, 10000) : R.step(300000, 3000000, 10000), lim = spLimit(Pr), left, t = 0;
    var pass = R.chance(0.5);
    do { left = R.step(2000, 40000, 100); } while ((left <= lim) !== pass && ++t < 300);
    if (left === lim) left += 100;
    var who = R.pick(['subcontract', 'contract']), intro = '<p>A fictional ' + who + ' has a price of <b>' + dol(Pr) + '</b>. ';
    var wrongs = [{ value: 0.03 * Pr, hint: '3% applies to the first $500,000 only. The next $500,000 is at 2% and the rest at 1%.' }, { value: 0.06 * Pr, hint: 'Do not add the percents. Each percent goes on its own slice of the price.' }];
    if (Pr < 1000000 && Pr > 500000) wrongs.push({ value: 25000, hint: 'Only the part of the price over $500,000 gets 2%: ' + dol(Pr) + ' − $500,000 = ' + dol(Pr - 500000) + '.' });
    if (Pr < 500000) wrongs.push({ value: 15000, hint: 'The price is under $500,000, so 3% applies to the price itself and there is no 2% slice.' });
    if (form === 'limit') return money({ level: lv, prompt: intro + '</p><p>Under the BC <i>Builders Lien Act</i> test, what is the most the work left to do can cost and the ' + who + ' still be substantially performed?</p>', label: 'Limit', answer: lim, tol: 0.5,
      steps: spSteps(Pr), answerText: dol(lim), feedback: wrongs });
    if (form === 'decide') {
      var yes = left <= lim;
      return { type: 'choice', level: lv, prompt: intro + 'The payment certifier\'s list of work left to finish or fix is priced at <b>' + dol(left) + '</b>.</p><p>Is the ' + who + ' substantially performed under the BC <i>Builders Lien Act</i> test?</p>', legend: 'Substantially performed?',
        options: ['Yes, substantially performed', 'No, not yet substantially performed'], answer: yes ? 0 : 1,
        steps: spSteps(Pr).concat([['Compare the work left with the limit.', dol(left) + (yes ? ' is not more than ' : ' is more than ') + dol(lim) + ': ' + (yes ? 'substantially performed' : 'not yet')]]),
        answerText: (yes ? 'Yes' : 'No') + ': ' + dol(left) + ' left against a limit of ' + dol(lim) + '.',
        feedback: [{ choice: yes ? 1 : 0, hint: 'Work out the limit slice by slice: ' + dol(lim) + '. Then compare it with the ' + dol(left) + ' left.' }] };
    }
    var listed = R.step(1000, Math.max(1000, Math.floor(lim * 0.8 / 100) * 100), 100), room = lim - listed;
    return money({ level: 3, prompt: intro + 'The deficiency list priced so far comes to <b>' + dol(listed) + '</b>, and the consultant is still walking the job.</p><p>The most the list can be is the 3-2-1 limit. How much more work can be added to the list before the ' + who + ' is no longer substantially performed?</p>', label: 'Room left', answer: room, tol: 0.5,
      steps: spSteps(Pr).concat([['Room left = limit − listed so far.', dol(lim) + ' − ' + dol(listed) + ' = ' + dol(room)]]), answerText: dol(room) + ' (limit ' + dol(lim) + ')',
      feedback: [{ value: lim, hint: 'That is the most the whole list can be. Take off what is already listed.' }, { value: 0.03 * Pr - listed, hint: '3% applies to the first $500,000 only.' }] });
  });

  /* numeracy-progress-claim-holdback: follows Numeracy 23's worked example (holdback 10%, GST 5% on the claim less holdback) */
  var SOV = [['Floor framing', 'Wall framing', 'Roof framing', 'Sheathing', 'Stairs and blocking'], ['Footings', 'Foundation walls', 'Slab on grade', 'Stairs', 'Pads and curbs'], ['Rough-in', 'Fixtures', 'Venting', 'Testing', 'Hot water tank']];
  reg('numeracy-progress-claim-holdback', 'Progress claim: holdback, GST and amount due', [2], null, function (R) {
    var sov = R.pick(SOV), nL = R.int(3, 5), lines = [], t = 0, claim;
    do {
      lines = sov.slice(0, nL).map(function (nm) { var pv = R.step(0, 80, 10), now = Math.min(100, pv + R.step(0, 60, 10)); return { nm: nm, v: R.step(5000, 60000, 1000), pv: pv, now: now }; });
      claim = sum(lines.map(function (l) { return l.v * (l.now - l.pv) / 100; }));
    } while (claim < 5000 && ++t < 100);
    var co = R.step(1000, 8000, 500), prev = sum(lines.map(function (l) { return l.v * l.pv / 100; })), todate = sum(lines.map(function (l) { return l.v * l.now / 100; })) + co;
    var cl = todate - prev, hb = cl * 0.1, net = cl - hb, gst = net * 0.05, due = net + gst;
    var trade = sov[0] === 'Floor framing' ? 'framing' : sov[0] === 'Footings' ? 'concrete' : 'plumbing', subName = trade === 'framing' ? 'Coastline Framing (fictional)' : trade === 'plumbing' ? 'Quorvale Mechanical (fictional)' : 'A concrete subcontractor (fictional)';
    var given = tbl(['Line', 'Value', 'Done, last month → now'], lines.map(function (l) { return [l.nm, dol(l.v), l.pv + '% → ' + l.now + '%']; }).concat([['CO-1 (approved)', dol(co), '0% → 100%']]));
    return { type: 'table', level: 2, prompt: '<p>' + subName + ' has a ' + trade + ' subcontract with Northbank Builders (fictional). Here is the schedule of values for this month\'s claim. Change order CO-1 was approved and the work was done this month.</p>' + given +
        '<p>Fill in the claim, to the cent. Holdback is 10% of this month\'s claim. GST is 5% of the claim less holdback.</p>',
      caption: 'Progress claim', head: ['Line', 'Amount'],
      rows: [['Work to date', $cell(todate)], ['Previous claims', $cell(prev)], ['This month\'s claim', $cell(cl)], ['Holdback 10%', $cell(hb)], ['Net claim', $cell(net)], ['GST 5%', $cell(gst)], ['Amount due', $cell(due)]],
      steps: [['Work to date = each line × percent done now, plus CO-1.', lines.map(function (l) { return dol(l.v) + ' × ' + l.now + '%'; }).join(' + ') + ' + ' + dol(co) + ' = ' + dc(todate)],
        ['Previous claims = each line × percent done last month.', lines.map(function (l) { return dol(l.v) + ' × ' + l.pv + '%'; }).join(' + ') + ' = ' + dc(prev)],
        ['This month\'s claim = work to date − previous.', dc(todate) + ' − ' + dc(prev) + ' = ' + dc(cl)], ['Holdback = claim × 0.10.', dc(cl) + ' × 0.10 = ' + dc(hb)],
        ['Net claim = claim − holdback.', dc(cl) + ' − ' + dc(hb) + ' = ' + dc(net)], ['GST = net claim × 0.05.', dc(net) + ' × 0.05 = ' + dc(gst)], ['Amount due = net claim + GST.', dc(net) + ' + ' + dc(gst) + ' = ' + dc(due)]],
      answerText: 'To date ' + dc(todate) + ', previous ' + dc(prev) + ', claim ' + dc(cl) + ', holdback ' + dc(hb) + ', net ' + dc(net) + ', GST ' + dc(gst) + ', due ' + dc(due),
      feedback: [{ cell: 0, value: todate - co, hint: 'Add the approved change order CO-1. Its work is done.' }, { cell: 2, value: todate, hint: 'Take off what was claimed in earlier months. This claim = work to date − previous.' },
        { cell: 5, value: cl * 0.05, hint: 'Holdback comes off first. GST is 5% of the net claim, the claim less holdback.' }, { cell: 6, value: cl * 1.05, hint: 'Take the 10% holdback off before you add GST.' }, { cell: 3, value: todate * 0.1, hint: 'Holdback is 10% of this month\'s claim, not of all the work to date.' }] };
  });

  /* ============ Collaboration 14: bid bond (the bond's wording is given as job data) ============ */
  reg('numeracy-bid-bond-damages', 'Bid bond: what the surety pays when the low bidder walks', [3], null, function (R) {
    var bids = [], t = 0;
    var pc = R.pick([5, 10]), big = R.chance(0.5);
    do {
      var lo = R.step(180000, 760000, 500);
      bids = [lo, lo + (big ? R.step(Math.ceil(lo * pc / 100 / 500) * 500 + 500, Math.round(lo * 0.2 / 500) * 500 + 1000, 500) : R.step(500, Math.max(500, Math.floor(lo * pc / 100 / 500) * 500 - 500), 500))];
      for (var k = 0; k < 2; k++) bids.push(bids[1] + R.step(500, Math.round(lo * 0.15 / 500) * 500, 500));
      bids = bids.map(function (b) { return Math.min(b, 900000); }).sort(function (a, b) { return a - b; });
    } while ((bids[1] === bids[0] || bids[2] === bids[1] || bids[3] === bids[2]) && ++t < 300);
    var bond = bids[0] * pc / 100, gap = bids[1] - bids[0], dam = Math.min(gap, bond), names = R.shuffle(['A', 'B', 'C', 'D']).map(function (x) { return 'Bidder ' + x; });
    var order = R.shuffle([0, 1, 2, 3]);
    var bt = tbl(['Bidder', 'Bid'], order.map(function (i) { return [names[i] + ' (fictional)', dol(bids[i])]; }));
    return money({ level: 3, prompt: '<p>An owner (fictional) asked for bids on a small building. Each bidder gave a bid bond for <b>' + pc + '%</b> of its bid (job data).</p>' + bt +
        '<p>' + names[0] + ' has the low bid but will not sign the contract. The owner signs with the next lowest bidder. The bond says: <i>"the surety pays the owner the difference between this bid and the amount the owner contracts for with another bidder, up to the bond amount."</i></p><p>How much does the surety for ' + names[0] + ' pay the owner?</p>',
      label: 'Surety pays', answer: dam, tol: 0.5,
      steps: [['Bond amount = ' + pc + '% of the low bid.', dol(bids[0]) + ' × ' + trim(pc / 100, 2) + ' = ' + dol(bond)], ['Difference = next lowest bid − low bid.', dol(bids[1]) + ' − ' + dol(bids[0]) + ' = ' + dol(gap)],
        ['The surety pays the difference, up to the bond amount: the smaller of the two.', 'Smaller of ' + dol(gap) + ' and ' + dol(bond) + ' = ' + dol(dam)]],
      answerText: dol(dam), feedback: [{ value: bond, hint: 'The bond amount is the most it pays. Here the difference is smaller, so it pays the difference.' }, { value: gap, hint: 'The surety pays the difference only up to the bond amount, ' + dol(bond) + '.' },
        { value: bids[3] - bids[0], hint: 'The owner signs with the next lowest bidder, not the highest.' }] });
  });

  /* ============ Numeracy 45: trade and cash discounts (prices before GST) ============ */
  var YARDITEMS = ['pressure-treated lumber for a deck', 'framing lumber for a garage', 'cedar fence boards and posts', 'plywood and joist hangers', 'decking and stair stringers'];
  reg('numeracy-trade-cash-discount', 'Trade discounts, cash discount and the amount due', [2, 3], ['net', 'due', 'table'], function (R, level, o) {
    var form = o.form || (level === 2 ? R.pick(['net', 'due']) : R.pick(['net', 'due', 'table'])), two = level === 3 || form === 'table';
    var list = R.step(200, 8000, 20), d1 = R.step(10, 40, 5), d2 = two ? R.pick([5, 10]) : 0, terms = R.pick([[2, 10], [1, 15]]), cd = terms[0], win = terms[1];
    var after1 = list * (1 - d1 / 100), net = after1 * (1 - d2 / 100);
    var inv = Date.UTC(2027, R.int(0, 11), R.int(1, 28)), off = R.pick([R.int(3, win - 1), win, win + 1, R.int(win + 2, 25)]), pay = inv + off * DAY, inside = off <= win;
    var due = inside ? r2(net * (1 - cd / 100)) : r2(net), item = R.pick(YARDITEMS), last = inv + win * DAY;
    var intro = '<p>Kelmorrow Supply (fictional) sells Riverbend Decks (fictional) ' + item + '. The list price is <b>' + dc(list) + '</b>. Riverbend\'s contractor discount on this product line is <b>' + d1 + '%</b>' + (two ? ', and Tidewater gives a further <b>' + d2 + '%</b> on this order' : '') +
      '. The invoice is dated <b>' + dateText(inv) + '</b> with terms <b>' + cd + '/' + win + ', n/30</b>: ' + cd + '% off if paid within ' + win + ' days, the full amount due in 30 days. All amounts are before GST.</p>';
    var nSteps = [['Price after the first discount = list × (1 − ' + d1 + '%).', dc(list) + ' × ' + trim(1 - d1 / 100, 2) + ' = ' + dc(after1)]];
    if (two) nSteps.push(['The second discount comes off the already-reduced price.', dc(after1) + ' × ' + trim(1 - d2 / 100, 2) + ' = ' + dc(net)]);
    var dSteps = [['Count the days. Day 1 is the day after the invoice date.', 'From ' + dateText(inv) + ' to ' + dateText(pay) + ' is ' + off + ' days. The last day for the cash discount is ' + dateText(last) + '.'],
      inside ? ['Paid inside the ' + win + ' days, so take ' + cd + '% off.', dc(net) + ' × ' + trim(1 - cd / 100, 2) + ' = ' + dc(due)] : ['Paid after day ' + win + ', so no cash discount.', 'Due: ' + dc(net)]];
    var fbNet = [{ value: list * (1 - (d1 + d2) / 100), hint: 'Do not add the two discounts. The second comes off the already-reduced price.' }, { value: list * d1 / 100, hint: 'That is the discount itself. Take it off the list price.' }];
    if (form === 'net') return money({ level: two ? 3 : 2, prompt: intro + '<p>What is the net price before any cash discount?</p>', label: 'Net price', answer: net, steps: nSteps, answerText: dc(net), feedback: two ? fbNet : fbNet.slice(1) });
    var fbDue = inside ? [{ value: net, hint: 'Paid on day ' + off + ', inside the ' + win + ' days, so take the ' + cd + '% off.' }] : [{ value: net * (1 - cd / 100), hint: off === win + 1 ? 'Count again. Day 1 is the day after the invoice date, so this payment is on day ' + off + ', one day late for the discount.' : 'The payment is on day ' + off + ', after the ' + win + '-day window. No cash discount.' }];
    if (two) fbDue.push({ value: list * (1 - (d1 + d2) / 100) * (inside ? 1 - cd / 100 : 1), hint: 'Do not add the trade discounts. The second comes off the already-reduced price.' });
    if (form === 'due') return money({ level: two ? 3 : 2, prompt: intro + '<p>Riverbend pays on <b>' + dateText(pay) + '</b>. How much does it pay?</p>', label: 'Amount paid', answer: due, steps: nSteps.concat(dSteps), answerText: dc(due), feedback: fbDue });
    return { type: 'table', level: 3, prompt: intro + '<p>Riverbend pays on <b>' + dateText(pay) + '</b>. Fill in the table, to the cent. Write 0 for the cash discount if none applies.</p>', caption: 'Invoice from Kelmorrow Supply', head: ['Line', 'Amount'],
      rows: [['After the ' + d1 + '% discount', $cell(after1)], ['Net price', $cell(net)], ['Cash discount', $cell(net - due)], ['Amount paid', $cell(due)]], steps: nSteps.concat(dSteps).concat([['Cash discount = net − amount paid.', dc(net) + ' − ' + dc(due) + ' = ' + dc(net - due)]]),
      answerText: 'After first discount ' + dc(after1) + ', net ' + dc(net) + ', cash discount ' + dc(net - due) + ', paid ' + dc(due),
      feedback: [{ cell: 1, value: list * (1 - (d1 + d2) / 100), hint: 'Do not add the two discounts. The second comes off the already-reduced price.' }].concat(inside ? [{ cell: 2, value: 0, hint: 'Paid on day ' + off + ', inside the window, so the ' + cd + '% applies.' }] : [{ cell: 2, value: r2(net * cd / 100), hint: off === win + 1 ? 'Day 1 is the day after the invoice date, so this is day ' + off + ', one day late.' : 'Paid after the window, so no cash discount.' }]) };
  });

  /* numeracy-invoice-hold-or-pay: the GC's checklist (company rule) built on facts checked 2026-11-09 (see the block comment) */
  var PROBS = ['No PO number', 'Due date before the invoice date', 'No GST registration number', 'GST worked on the wrong amount', 'An arithmetic error in the total', 'Insurance certificate expired', 'No WorkSafeBC clearance letter'];
  var SUBS = [['Kinnick Drywall', 'Supply and hang drywall, level 2'], ['Shorepine Painting', 'Prime and paint corridor walls'], ['Westfall Insulation', 'Batt insulation and vapour barrier'], ['Rocky Point Tile', 'Tile washroom floors and walls']];
  reg('numeracy-invoice-hold-or-pay', 'Pay or hold: check a subcontractor\'s invoice', [2, 3], null, function (R, level) {
    var pool = level === 2 ? [0, 1, 2, 3, 4, 5] : [0, 1, 2, 3, 4, 5, 6], np = level === 2 ? R.int(0, 2) : R.int(0, 3), plant = R.sample(pool, np).sort(function (a, b) { return a - b; });
    var has = function (k) { return plant.indexOf(k) >= 0; }, sub = R.pick(SUBS);
    var l1 = R.step(4000, 30000, 50), l2 = R.step(500, 6000, 50), sub0 = l1 + l2, gst = has(3) ? r2(l1 * 0.05) : r2(sub0 * 0.05), tot = sub0 + gst;
    if (has(4)) tot += R.pick([-1, 1]) * R.step(90, 900, 90);
    var inv = Date.UTC(2027, R.int(0, 11), R.int(5, 25)), dueD = has(1) ? inv - R.int(3, 20) * DAY : inv + 30 * DAY, ins = has(5) ? inv - R.int(5, 60) * DAY : inv + R.int(60, 300) * DAY;
    var po = 'PO-' + R.int(2100, 2999), gstNo = String(R.int(100000000, 999999999)) + ' RT0001';
    var rows = [['Invoice number', 'INV-' + R.int(100, 999)], ['Invoice date', dateText(inv)], ['Due date', dateText(dueD)], ['PO number', has(0) ? '(blank)' : po], ['GST registration no.', has(2) ? '(blank)' : gstNo],
      [sub[1], dc(l1)], ['Extra work, approved change order', dc(l2)], ['Subtotal', dc(sub0)], ['GST 5%', dc(gst)], ['Total', dc(tot)]];
    var card = tbl(['From ' + sub[0] + ' (fictional)', 'To Northbank Builders (fictional)'], rows, 'Invoice') +
      '<p>Attached: insurance certificate, expiry date <b>' + dateText(ins) + '</b>.' + (level === 3 ? (has(6) ? ' No WorkSafeBC clearance letter is on file.' : ' A WorkSafeBC clearance letter addressed to Northbank, showing "active and in good standing", is on file.') : '') + '</p>';
    var rule = '<p>Northbank\'s rule for paying a sub\'s invoice: a PO number, a due date after the invoice date, the sub\'s GST registration number (the Canada Revenue Agency needs it on invoices of $100 or more before the buyer can claim the GST back), GST at 5% of the subtotal, lines that add up, an insurance certificate that has not expired' +
      (level === 3 ? ', and a WorkSafeBC clearance letter for the sub (if a registered sub does not pay its premiums, WorkSafeBC can hold the prime contractor liable for them)' : '') + '.</p>';
    var opts = PROBS.slice(0, level === 2 ? 6 : 7).concat(['Pay as it is']), payI = opts.length - 1, ans = plant.length ? plant : [payI];
    var why = ['The PO number box is ' + (has(0) ? 'empty' : 'filled in: ' + po), 'The due date ' + dateText(dueD) + ' is ' + (has(1) ? 'before' : 'after') + ' the invoice date ' + dateText(inv), 'The GST registration number is ' + (has(2) ? 'missing' : 'shown'),
      'GST should be ' + dc(sub0) + ' × 0.05 = ' + dc(sub0 * 0.05) + '. The invoice shows ' + dc(gst), 'The total should be ' + dc(sub0) + ' + ' + dc(gst) + ' = ' + dc(sub0 + gst) + '. The invoice shows ' + dc(tot),
      'The insurance certificate expires ' + dateText(ins) + ', ' + (has(5) ? 'before' : 'after') + ' the invoice date', 'The clearance letter is ' + (has(6) ? 'not on file' : 'on file')];
    var fb = [];
    opts.forEach(function (op, k) {
      if (k === payI) { if (plant.length) fb.push({ choice: k, hint: 'There is at least one problem, so the invoice cannot be paid as it is. Hold it and ask for a corrected invoice.' }); return; }
      if (has(k)) fb.push({ missing: k, hint: (k === 1 ? 'Check the dates. ' : '') + why[k] + '.' });
      else fb.push({ choice: k, hint: why[k] + '. That one is right.' });
    });
    if (!plant.length) fb.push({ missing: payI, hint: 'Every check passes, so this invoice can be paid as it is.' });
    return { type: 'multi', level: level, prompt: rule + card + '<p>Which problems does this invoice have? Select every problem, or "Pay as it is" if there are none.</p>', legend: 'Problems with the invoice', options: opts, answer: ans,
      steps: why.slice(0, level === 2 ? 6 : 7).map(function (w, k) { return [PROBS[k] + '?', w + (has(k) ? '. Problem.' : '. OK.')]; }).concat([['Decision.', plant.length ? 'Hold the invoice and ask for a corrected one.' : 'Pay as it is.']]),
      answerText: plant.length ? 'Hold: ' + plant.map(function (k) { return lc(PROBS[k]); }).join(', ') : 'Pay as it is', feedback: fb };
  });

  /* ============ Numeracy 22: markup and margin ============ */
  var MITEMS = ['a set of deck stairs', 'a steel handrail', 'a fence repair', 'a shed floor', 'a bathroom fan install', 'a gate and posts', 'a small concrete pad'];
  reg('numeracy-markup-margin', 'Markup or margin: price a job', [2, 3], ['price-from-markup', 'price-from-margin', 'table'], function (R, level, o) {
    var form = o.form || (level === 2 ? R.pick(['price-from-markup', 'price-from-margin']) : R.pick(['price-from-margin', 'table'])), it = R.pick(MITEMS), cost = R.step(50, 5000, 10);
    var intro = '<p>A small contractor (fictional) prices ' + it + '. The cost of the job is <b>' + dc(cost) + '</b>.</p>';
    if (form === 'price-from-markup') {
      var mu = R.step(10, 50, 5), pr = cost * (1 + mu / 100);
      return money({ level: 2, prompt: intro + '<p>The company adds a <b>' + mu + '% markup</b>. What is the price, to the cent?</p>', label: 'Price', answer: pr, steps: [['Price = cost × (1 + markup).', dc(cost) + ' × ' + trim(1 + mu / 100, 2) + ' = ' + dc(pr)]], answerText: dc(pr),
        feedback: [{ value: cost / (1 - mu / 100), hint: 'That is the margin formula. A markup is a percent of the cost: price = cost × (1 + markup).' }, { value: cost * mu / 100, hint: 'That is the profit only. Add it to the cost.' }] });
    }
    if (form === 'price-from-margin') {
      var mg = R.step(10, 40, 5), p2 = cost / (1 - mg / 100);
      return money({ level: 2, prompt: intro + '<p>The owner wants a <b>' + mg + '% margin</b> on the price. What is the price, to the cent?</p>', label: 'Price', answer: p2, steps: [['Price = cost ÷ (1 − margin).', dc(cost) + ' ÷ ' + trim(1 - mg / 100, 2) + ' = ' + nd(p2, 2) + ', to the cent ' + dc(p2)], ['Check the margin: (price − cost) ÷ price × 100.', '(' + dc(p2) + ' − ' + dc(cost) + ') ÷ ' + dc(p2) + ' × 100 = ' + trim(mg, 2) + '%']], answerText: dc(p2),
        feedback: [{ value: cost * (1 + mg / 100), hint: 'Margin is a share of the price, not of the cost. Price = cost ÷ (1 − margin).' }, { value: cost * (1 - mg / 100), hint: 'Divide by (1 − margin), do not multiply.' }] });
    }
    var mu3 = R.step(10, 60, 5), p3 = r2(cost * (1 + mu3 / 100)), prof = p3 - cost, muP = prof / cost * 100, mgP = prof / p3 * 100;
    var pc = function (v) { return { answer: v, dp: 2, tol: 0.01, unit: '%', units: ['%'] }; };
    return { type: 'table', level: 3, prompt: intro + '<p>The quote to the customer is <b>' + dc(p3) + '</b> before GST. Fill in the profit, the markup and the margin. Percents to 2 decimal places.</p>', caption: 'Markup and margin on one job', head: ['Item', 'Value'],
      rows: [['Profit ($)', $cell(prof)], ['Markup (%)', pc(muP)], ['Margin (%)', pc(mgP)]],
      steps: [['Profit = price − cost.', dc(p3) + ' − ' + dc(cost) + ' = ' + dc(prof)], ['Markup = profit ÷ cost × 100.', dc(prof) + ' ÷ ' + dc(cost) + ' × 100 = ' + nd(muP, 2) + '%'], ['Margin = profit ÷ price × 100.', dc(prof) + ' ÷ ' + dc(p3) + ' × 100 = ' + nd(mgP, 2) + '%'], ['The markup is bigger than the margin, because the cost is smaller than the price.', 'Say which one you mean.']],
      answerText: 'Profit ' + dc(prof) + ', markup ' + trim(muP, 2) + '%, margin ' + trim(mgP, 2) + '%',
      feedback: [{ cell: 1, value: mgP, hint: 'Markup divides the profit by the cost.' }, { cell: 2, value: muP, hint: 'Margin divides the profit by the price.' }, { cell: 1, value: prof / cost, tol: 0.0001, hint: 'Multiply by 100 for a percent.' }] };
  });

  /* ============ Numeracy 24: simple interest ============ */
  /* What the loan is for, with a believable price range for each (made-up numbers) */
  var LOANFOR = [['a tool kit', 1500, 6000], ['a welder', 2000, 8000], ['a used trailer', 5000, 18000], ['a compressor and nailers', 1500, 5000]];
  reg('numeracy-simple-interest', 'Simple interest on a loan for tools', [1, 2], ['interest', 'total', 'rate'], function (R, level, o) {
    var form = o.form || R.pick(['interest', 'total', 'rate']), loan = R.pick(LOANFOR), Pp = R.step(loan[1], loan[2], 100), r = R.step(3, 12, 0.5), mo = level === 1 ? R.pick([6, 12, 18, 24, 36]) : R.pick([3, 4, 5, 7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 19, 20, 21, 22, 23, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35]);
    var I = Pp * r / 100 * mo / 12, lend = R.pick(['A tool supplier', 'A family member', 'An equipment dealer', 'A credit union']), what = loan[0];
    var odd = mo % 3 !== 0, tR = rnd(mo / 12, 2), IR = Pp * r / 100 * tR;
    var intro = '<p>' + lend + ' (fictional) lends a worker <b>' + dc(Pp) + '</b> for ' + what + ' at simple interest' + (form === 'rate' ? '' : ' of <b>' + trim(r, 1) + '% a year</b>') + ' for <b>' + mo + ' months</b>.' + (odd && form !== 'rate' ? ' Keep the time in years unrounded (months ÷ 12).' : '') + '</p>';
    var fbR = odd && Math.abs(r2(IR) - r2(I)) >= 0.01 ? { value: IR, hint: 'Do not round the time. ' + mo + ' ÷ 12 = ' + nd(mo / 12, 4) + ', or work it as principal × rate × months ÷ 12.' } : null;
    var tSt = ['Time in years = months ÷ 12.', mo + ' ÷ 12 = ' + nd(mo / 12, 4)], iSt = ['Interest = principal × rate × time.', dc(Pp) + ' × ' + trim(r / 100, 4) + ' × ' + nd(mo / 12, 4) + ' = ' + dc(I)];
    if (form === 'interest') return money({ level: level, prompt: intro + '<p>How much interest is paid, to the cent?</p>', label: 'Interest', answer: I, steps: [tSt, iSt], answerText: dc(I),
      feedback: [{ value: Pp * r / 100 * mo, hint: 'The rate is a year. Change the months to years first: months ÷ 12.' }, { value: Pp * r * mo / 12, hint: 'Write the rate as a decimal: ' + trim(r, 1) + '% = ' + trim(r / 100, 4) + '.' }, { value: Pp + I, hint: 'That is the total paid back. The question asks for the interest only.' }].concat(fbR ? [fbR] : []) });
    if (form === 'total') return money({ level: level, prompt: intro + '<p>How much is paid back in total, to the cent?</p>', label: 'Total paid back', answer: Pp + I, steps: [tSt, iSt, ['Total = principal + interest.', dc(Pp) + ' + ' + dc(I) + ' = ' + dc(Pp + I)]], answerText: dc(Pp + I),
      feedback: [{ value: I, hint: 'That is the interest. Add the amount borrowed.' }, { value: Pp + Pp * r / 100 * mo, hint: 'Change the months to years first: months ÷ 12.' }, { value: Pp + Pp * r * mo / 12, hint: 'Write the rate as a decimal before you multiply.' }].concat(fbR ? [{ value: Pp + IR, hint: fbR.hint }] : []) });
    return { type: 'number', level: 2, prompt: intro + '<p>The interest comes to <b>' + dc(I) + '</b>. What is the yearly interest rate, in percent to 1 decimal place?</p>', label: 'Rate', answer: r, dp: 1, tol: 0.05, unit: '%', units: ['%'],
      steps: [tSt, ['Rate = interest ÷ (principal × time) × 100.', dc(I) + ' ÷ (' + dc(Pp) + ' × ' + nd(mo / 12, 4) + ') × 100 = ' + trim(r, 1) + '%']], answerText: trim(r, 1) + '% a year',
      feedback: [{ value: I / (Pp * mo) * 100, tol: 0.05, hint: 'Use the time in years, months ÷ 12, not the months.' }, { value: I / Pp * 100, tol: 0.05, hint: 'Divide by the time in years too. That is the rate for the whole loan, not a year.' }] };
  });

  /* ============ Numeracy 25: break-even in units ============ */
  var BEITEMS = [['a welding jig and set-up', 'railing brackets', 'bracket'], ['a cutting template and set-up', 'stair stringers', 'stringer'], ['a bending die', 'pipe guards', 'guard'], ['a router jig', 'cabinet doors', 'door']];
  reg('numeracy-break-even-units', 'Break-even: how many pieces to cover the jig', [2], ['units', 'profit'], function (R, level, o) {
    var form = o.form || R.pick(['units', 'profit']), b = R.pick(BEITEMS), F = R.step(400, 6000, 50), p, v, t = 0;
    do { p = R.int(8, 60); v = R.int(2, 30); } while ((p - v < 3 || U.clean(F % (p - v)) === 0) && ++t < 200);
    var c = p - v, be = ceil(F / c), intro = '<p>A small shop (fictional) pays <b>' + dol(F) + '</b> for ' + b[0] + ' to make ' + b[1] + '. Each ' + b[2] + ' costs <b>' + dol(v) + '</b> in material and labour and sells for <b>' + dol(p) + '</b>.</p>';
    var cSt = ['Contribution per ' + b[2] + ' = price − variable cost.', dol(p) + ' − ' + dol(v) + ' = ' + dol(c)];
    if (form === 'units') return plain({ level: 2, prompt: intro + '<p>How many ' + b[1] + ' must the shop sell to break even? Round up to a whole piece.</p>', label: 'Pieces', answer: be, unit: 'pieces', units: ['pieces', 'piece', b[1], b[2]], unitName: b[1],
      steps: [cSt, ['Break-even = fixed cost ÷ contribution, rounded up.', dol(F) + ' ÷ ' + dol(c) + ' = ' + nd(F / c, 2) + ', so ' + be]], answerText: be + ' ' + b[1],
      feedback: [{ value: ceil(F / p), hint: 'Divide by the contribution, price − variable cost, not by the price. Each piece also costs money to make.' }, { value: floor(F / c), hint: 'Round up. One piece short of break-even still loses money.' }, { value: F / c, tol: 0.01, hint: 'Round up to a whole piece.' }] });
    var N = R.step(Math.max(10, be - 40), be + 200, 10), prof = N * c - F;
    return { type: 'number', level: 2, prompt: intro + '<p>What is the profit if the shop sells <b>' + N + '</b> ' + b[1] + '? Write a minus number for a loss.</p>', label: 'Profit', answer: prof, dp: 0, tol: 0.5, unit: '$', units: ['$'],
      steps: [cSt, ['Profit = pieces × contribution − fixed cost.', N + ' × ' + dol(c) + ' − ' + dol(F) + ' = ' + dol(N * c) + ' − ' + dol(F) + ' = ' + dol(prof)]], answerText: dol(prof),
      feedback: [{ value: N * p - F, hint: 'Each piece also costs ' + dol(v) + ' to make. Use the contribution, price − variable cost.' }, { value: N * c, hint: 'Take off the fixed cost of ' + b[0].replace(/^an? /, 'the ') + ', ' + dol(F) + '.' }] };
  });

  /* ============ Numeracy 30: read a control chart (only the two signals Numeracy 30 teaches) ============ */
  function ccSvg(pts, CL, UCL, LCL, unit) {
    var VW = 360, VH = 250, L = 52, Rr = 300, T = 16, B = 206, span = (UCL - LCL) * 0.75, top = UCL + span / 2, bot = LCL - span / 2;
    function x(i) { return rnd(L + (Rr - L) * (i + 0.5) / pts.length, 1); }
    function y(v) { return rnd(T + (B - T) * (top - v) / (top - bot), 1); }
    var s = '<svg viewBox="0 0 ' + VW + ' ' + VH + '" width="100%" role="img" aria-label="Control chart of ' + pts.length + ' sample averages with a centre line and upper and lower control limits" xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif" style="max-width:440px">';
    s += '<rect x="0" y="0" width="' + VW + '" height="' + VH + '" fill="#ffffff"/><line x1="' + L + '" y1="' + B + '" x2="' + Rr + '" y2="' + B + '" stroke="#777777"/><line x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + B + '" stroke="#777777"/>';
    [[UCL, 'UCL', '#a3271d', '6 4'], [CL, 'CL', '#3d5f86', ''], [LCL, 'LCL', '#a3271d', '6 4']].forEach(function (l) {
      s += '<line x1="' + L + '" y1="' + y(l[0]) + '" x2="' + Rr + '" y2="' + y(l[0]) + '" stroke="' + l[2] + '" stroke-width="2"' + (l[3] ? ' stroke-dasharray="' + l[3] + '"' : '') + '/>' +
        '<text x="' + (Rr + 4) + '" y="' + rnd(y(l[0]) - 2, 1) + '" font-size="12" font-weight="bold" fill="' + l[2] + '">' + l[1] + '</text><text x="' + (Rr + 4) + '" y="' + rnd(y(l[0]) + 12, 1) + '" font-size="12" fill="' + l[2] + '">' + trim(l[0], 1) + '</text>';
    });
    s += '<text x="' + (L - 4) + '" y="' + rnd(y(top) + 4, 1) + '" font-size="12" text-anchor="end" fill="#555555">' + trim(top, 1) + '</text><text x="' + (L - 4) + '" y="' + rnd(y(bot) + 4, 1) + '" font-size="12" text-anchor="end" fill="#555555">' + trim(bot, 1) + '</text>';
    s += '<polyline points="' + pts.map(function (v, i) { return x(i) + ',' + y(v); }).join(' ') + '" fill="none" stroke="#555555" stroke-width="1.5"/>';
    pts.forEach(function (v, i) {
      var out = v > UCL || v < LCL;
      s += '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="4" fill="' + (out ? '#a3271d' : '#cfe0f2') + '" stroke="' + (out ? '#7a1a13' : '#3d5f86') + '" stroke-width="1.5"/>';
      if (i % 2 === 0 || i === pts.length - 1) s += '<text x="' + x(i) + '" y="' + (B + 16) + '" font-size="12" text-anchor="middle" fill="#555555">' + (i + 1) + '</text>';
    });
    s += '<text x="' + rnd((L + Rr) / 2, 1) + '" y="' + (B + 36) + '" font-size="12" text-anchor="middle" fill="#222222">Sample number (average, ' + unit + ')</text>';
    return '<div class="figure-art" style="overflow-x:auto" tabindex="0" role="region" aria-label="Control chart">' + s.replace(/<\/text>/g, ' </text>') + '</svg></div>';
  }
  var CCJOBS = [['studs cut to 2,400 mm', 'mm', 2400, 3], ['joists cut to 3,600 mm', 'mm', 3600, 3], ['plates cut to 900 mm', 'mm', 900, 2], ['rails cut to 1,800 mm', 'mm', 1800, 2.5]];
  reg('numeracy-control-chart-read', 'Read a control chart: signal or normal variation?', [2], null, function (R) {
    var j = R.pick(CCJOBS), CL = j[2], h = j[3], UCL = CL + h, LCL = CL - h, n = R.int(12, 15), pat = R.pick(['out', 'run', 'none', 'none']), pts = [], i, t = 0, ok = false;
    function inside() { return rnd(CL + R.dec(-h * 0.8, h * 0.8, 1), 1); }
    function longestRun(a) { var best = 0, cur = 0, side = 0; a.forEach(function (v) { var s = v > CL ? 1 : v < CL ? -1 : 0; if (s && s === side) cur++; else { cur = s ? 1 : 0; side = s; } best = Math.max(best, cur); }); return best; }
    while (!ok && t++ < 300) {
      pts = [];
      for (i = 0; i < n; i++) pts.push(inside());
      var outAt = -1;
      if (pat === 'out') { outAt = R.int(Math.floor(n / 2), n - 1); pts[outAt] = rnd(R.chance(0.5) ? UCL + R.dec(0.2, h * 0.4, 1) : LCL - R.dec(0.2, h * 0.4, 1), 1); }
      if (pat === 'run') { var st0 = R.int(0, n - 8), sd = R.chance(0.5) ? 1 : -1; for (i = st0; i < st0 + 8; i++) pts[i] = rnd(CL + sd * R.dec(0.2, h * 0.8, 1), 1); }
      if (pat === 'none') { var nearAt = R.int(2, n - 2); pts[nearAt] = rnd(R.chance(0.5) ? UCL - R.dec(0.1, 0.3, 1) : LCL + R.dec(0.1, 0.3, 1), 1); }
      var outs = pts.filter(function (v) { return v > UCL || v < LCL; }).length, run = longestRun(pts);
      ok = pts.every(function (v) { return v !== CL && v !== UCL && v !== LCL; }) && (pat === 'out' ? outs === 1 && run < 8 : pat === 'run' ? outs === 0 && run >= 8 : outs === 0 && run < 8);
    }
    var ask = R.chance(0.6) ? 'pattern' : 'action', signal = pat !== 'none';
    var prompt = '<p>A wall-panel shop (fictional) checks ' + j[0] + '. Each hour the lead hand measures 5 pieces and plots their average. Centre line ' + trim(CL, 1) + ', UCL ' + trim(UCL, 1) + ', LCL ' + trim(LCL, 1) + ' ' + j[1] + '.</p>' + ccSvg(pts, CL, UCL, LCL, j[1]) +
      '<p class="px-given">Sample averages: ' + pts.map(function (v) { return trim(v, 1); }).join(', ') + '</p>';
    var desc = pat === 'out' ? 'Sample ' + (pts.findIndex(function (v) { return v > UCL || v < LCL; }) + 1) + ' is outside a control limit.' : pat === 'run' ? 'There are 8 or more points in a row on the same side of the centre line.' : 'Every point is inside the limits and there is no run of 8 on one side. A point close to a limit is still inside it.';
    var steps = [['Rule 1: is any point outside a control limit?', pat === 'out' ? desc : 'No.'], ['Rule 2: are 8 points in a row on the same side of the centre line?', pat === 'run' ? 'Yes.' : 'No.'], ['So', signal ? 'a signal: stop and look for the cause.' : 'normal variation: keep running and leave the process alone.']];
    if (ask === 'pattern') {
      var opts = ['One point outside a control limit', '8 points in a row on one side of the centre line', 'No signal, only normal variation'], a = pat === 'out' ? 0 : pat === 'run' ? 1 : 2;
      return { type: 'choice', level: 2, prompt: prompt + '<p>What does the chart show?</p>', legend: 'What the chart shows', options: opts, answer: a, steps: steps, answerText: opts[a] + '. ' + desc,
        feedback: [{ choice: 0, hint: pat === 'none' ? 'A point close to a limit is still inside it. Only a point outside a limit is a signal.' : 'Check each point against the UCL and the LCL. None is outside.' }, { choice: 1, hint: 'Count the points in a row on one side of the centre line. It takes 8.' }, { choice: 2, hint: pat === 'out' ? 'One point is past a control limit. That is a signal.' : 'Count the points in a row on one side of the centre line: there are 8 or more. That is a signal.' }] };
    }
    var o2 = ['Stop and look for the cause', 'Keep running, leave the process alone'], b = signal ? 0 : 1;
    return { type: 'choice', level: 2, prompt: prompt + '<p>What should the crew do?</p>', legend: 'What to do', options: o2, answer: b, steps: steps, answerText: o2[b] + '. ' + desc,
      feedback: [{ choice: 0, hint: 'Every point is inside the limits with no run of 8. Adjusting for normal variation adds more variation. A point near a limit is still inside it.' }, { choice: 1, hint: signal ? desc + ' That is a signal: stop and look for the cause.' : '' }] };
  });

  /* ============ Numeracy 27: will the job run out of cash (conventions of Numeracy 27's worked example) ============ */
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  reg('numeracy-cash-flow-low-month', 'Cash flow: find the low month and the credit line', [2, 3], null, function (R, level) {
    var nm = level === 2 ? 4 : R.int(5, 6), lag = level === 2 ? 1 : R.pick([1, 2]), m0 = R.int(2, 5), t = 0, d;
    function draw() {
      var x = { open: R.step(2000, 10000, 500), claims: [], mat: [], other: [] }, work = nm - lag - 1;
      for (var i = 0; i < nm; i++) {
        var w = i < Math.max(1, work);
        x.claims.push(w ? R.step(10000, 40000, 1000) : 0);
        x.mat.push(w ? R.step(2000, 12000, 500) : 0);
        x.other.push(w ? R.step(6000, 14000, 100) : R.step(1000, 3000, 100));
      }
      x.gstM = R.int(2, nm - 2); x.gst = R.step(1000, 3500, 10);
      x.hbM = nm - 1;
      x.inn = []; x.out = []; x.close = [];
      var bal = x.open, hb = sum(x.claims) * 0.1;
      x.hbPay = hb * 1.05;
      for (i = 0; i < nm; i++) {
        var a = (i - lag >= 0 ? x.claims[i - lag] * 0.945 : 0) + (i === x.hbM ? x.hbPay : 0), b = (i > 0 ? x.mat[i - 1] : 0) + x.other[i] + (i === x.gstM ? x.gst : 0);
        bal += a - b; x.inn.push(a); x.out.push(b); x.close.push(bal);
      }
      x.low = Math.min.apply(null, x.close); x.lowM = x.close.indexOf(x.low);
      return x;
    }
    var later = R.chance(0.5);
    do { d = draw(); } while ((d.low >= 0 || d.close.filter(function (c) { return c === d.low; }).length > 1 || d.claims[0] === 0 || (later && t < 300 && d.lowM === 0)) && ++t < 400);
    var mn = function (i) { return MON[(m0 + i) % 12]; }, cush = 5000, need = -d.low + cush, line = ceil(need / 5000) * 5000;
    var given = tbl(['Month', 'Claim', 'Material', 'Other out'], d.claims.map(function (c, i) { return [mn(i), dol(c), dol(d.mat[i]), dol(d.other[i])]; }));
    var prompt = '<p>Kestrel Roofing (fictional) plans ' + nm + ' months, starting with <b>' + dol(d.open) + '</b> in the bank on the first of ' + MONTHS[(m0) % 12] + '.</p>' + given +
      '<ul><li>Work claimed at the end of each month is paid by the general contractor <b>' + (lag === 1 ? '30' : '60') + ' days</b> later (' + lag + ' month' + (lag === 1 ? '' : 's') + ' after), less 10% holdback, plus 5% GST on what it pays: claim × 0.945.</li>' +
      '<li>Material is delivered in the month shown and paid the next month (net 30).</li><li>"Other out" (net pay, payroll remittance, loan, insurance) is paid in the month shown.</li>' +
      '<li>The bookkeeper remits <b>' + dol(d.gst) + '</b> of GST in ' + mn(d.gstM) + '.</li><li>The holdback on all the claims is paid with 5% GST in ' + mn(d.hbM) + '.</li></ul>' +
      '<p>Fill in money in, money out and the balance at the end of each month' + (level === 3 ? ', then the lowest balance and the line of credit the owner should ask for: the shortfall (the lowest balance as a plus number) plus a $5,000 cushion, rounded up to the bank\'s next $5,000 step (job data)' : ', then the lowest balance') + '.</p>';
    var rows = [], fb = [], c = 0;
    d.claims.forEach(function (_, i) {
      rows.push([mn(i), $cell(d.inn[i], 1), $cell(d.out[i], 1), $cell(d.close[i], 1)]);
      var billed = d.claims[i] * 0.945 + (i === d.hbM ? d.hbPay : 0);
      if (Math.abs(billed - d.inn[i]) > 0.5) fb.push({ cell: c, value: billed, hint: 'A claim is paid ' + lag + ' month' + (lag === 1 ? '' : 's') + ' after it is billed, not in the month billed.' });
      if (i === d.hbM) fb.push({ cell: c, value: d.inn[i] - d.hbPay, hint: 'The holdback is paid in ' + mn(i) + ': add it, with GST.' });
      if (i > 0 && d.mat[i] !== d.mat[i - 1]) fb.push({ cell: c + 1, value: d.out[i] - d.mat[i - 1] + d.mat[i], hint: 'Material is paid the month after it is delivered.' });
      c += 3;
    });
    rows.push(['Lowest balance', '', '', $cell(d.low, 1)]);
    fb.push({ cell: c, value: -d.low, hint: 'The lowest balance is below zero. Write it with a minus sign.' });
    if (level === 3) {
      rows.push(['Credit line', '', '', $cell(line, 1)]);
      fb.push({ cell: c + 1, value: need, hint: 'The bank sets limits in steps of $5,000. Round up to the next step.' }, { cell: c + 1, value: ceil(-d.low / 5000) * 5000, hint: 'The shortfall is ' + dol(-d.low) + '. Add the cushion to the shortfall: ' + dol(-d.low) + ' + $5,000 = ' + dol(need) + ', then round up to the next $5,000.' }, { cell: c + 1, value: -d.low, hint: 'Add the $5,000 cushion, then round up to the next $5,000.' });
    }
    var steps = d.claims.map(function (_, i) {
      var ins = []; if (i - lag >= 0 && d.claims[i - lag]) ins.push(dol(d.claims[i - lag]) + ' × 0.945 = ' + dol(d.claims[i - lag] * 0.945)); if (i === d.hbM) ins.push('holdback ' + dol(sum(d.claims) * 0.1) + ' × 1.05 = ' + dol(d.hbPay));
      var outs = []; if (i > 0 && d.mat[i - 1]) outs.push('material ' + dol(d.mat[i - 1])); outs.push('other ' + dol(d.other[i])); if (i === d.gstM) outs.push('GST ' + dol(d.gst));
      return [mn(i), 'In: ' + (ins.length ? ins.join(' + ') : '$0') + (ins.length > 1 ? ' = ' + dol(d.inn[i]) : '') + '. Out: ' + outs.join(' + ') + (outs.length > 1 ? ' = ' + dol(d.out[i]) : '') + '. Balance: ' + dol(i ? d.close[i - 1] : d.open) + ' + ' + dol(d.inn[i]) + ' − ' + dol(d.out[i]) + ' = ' + dol(d.close[i])];
    });
    steps.push(['Lowest balance.', mn(d.lowM) + ': ' + dol(d.low)]);
    if (level === 3) steps.push(['Credit line = shortfall (the lowest balance as a plus number) + $5,000 cushion, rounded up to the next $5,000.', dol(-d.low) + ' + $5,000 = ' + dol(need) + ', so ' + dol(line)]);
    return { type: 'table', level: level, prompt: prompt, caption: 'Cash flow forecast', head: ['Month', 'In', 'Out', 'Close'], rows: rows, steps: steps,
      answerText: 'Lowest ' + mn(d.lowM) + ' at ' + dol(d.low) + (level === 3 ? ', credit line ' + dol(line) : ''), feedback: fb };
  });

  /* ============ Numeracy 13 append (December 2026): outside and inside perimeter with bump-outs, recesses and corner notches ============ */
  /* Sizes in mm on a main rectangle L x W (x to the east, y to the south). feats: { kind: 'bump' | 'recess', side: 'N' | 'E' | 'S', at, w, d }
     and an optional notch { a, b } cut from the north-east corner. perimRing(k) walks the outline clockwise from the north-west corner,
     offset k mm into the building: k = 0 is the outside face, k = t is the inside face. */
  function perimRing(L, W, feats, notch, k) {
    var pts = [[k, k]];
    feats.filter(function (f) { return f.side === 'N'; }).forEach(function (f) {
      pts.push([f.at - k, k], [f.at - k, f.d + k], [f.at + f.w + k, f.d + k], [f.at + f.w + k, k]);
    });
    if (notch) pts.push([L - notch.a - k, k], [L - notch.a - k, notch.b + k], [L - k, notch.b + k]);
    else pts.push([L - k, k]);
    feats.filter(function (f) { return f.side === 'E'; }).forEach(function (f) {
      if (f.kind === 'recess') pts.push([L - k, f.at - k], [L - f.d - k, f.at - k], [L - f.d - k, f.at + f.w + k], [L - k, f.at + f.w + k]);
      else pts.push([L - k, f.at + k], [L + f.d - k, f.at + k], [L + f.d - k, f.at + f.w - k], [L - k, f.at + f.w - k]);
    });
    pts.push([L - k, W - k]);
    feats.filter(function (f) { return f.side === 'S'; }).forEach(function (f) {
      if (f.kind === 'recess') pts.push([f.at + f.w + k, W - k], [f.at + f.w + k, W - f.d - k], [f.at - k, W - f.d - k], [f.at - k, W - k]);
      else pts.push([f.at + f.w - k, W - k], [f.at + f.w - k, W + f.d - k], [f.at + k, W + f.d - k], [f.at + k, W - k]);
    });
    pts.push([k, W - k]);
    return pts;
  }
  function ringSides(pts) {
    return pts.map(function (p, i) { var q = pts[(i + 1) % pts.length]; return Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]); });
  }
  function mm(x) { return fmt(x, 0).replace(/,/g, ' '); }
  function sideName(s) { return { N: 'north', E: 'east', S: 'south' }[s]; }
  function perimSvg(o) {
    var out = perimRing(o.L, o.W, o.feats, o.notch, 0), inn = perimRing(o.L, o.W, o.feats, o.notch, o.t);
    var maxX = Math.max.apply(null, out.map(function (p) { return p[0]; })), maxY = Math.max.apply(null, out.map(function (p) { return p[1]; }));
    var east = o.feats.some(function (f) { return f.side === 'E'; }), ml = 46, mt = 40, aw = east ? 180 : 280, ah = 170, s = Math.min(aw / maxX, ah / maxY), VW = 360, VH = rnd(mt + maxY * s + 40, 0);
    function X(v) { return rnd(ml + v * s, 1); }
    function Y(v) { return rnd(mt + v * s, 1); }
    function poly(p) { return p.map(function (q) { return X(q[0]) + ',' + Y(q[1]); }).join(' '); }
    var desc = 'Plan of the outside of the walls. The main part is ' + mm(o.L) + ' mm by ' + mm(o.W) + ' mm' +
      o.feats.map(function (f) { return ', with a ' + (f.kind === 'bump' ? 'bump-out' : 'recess') + ' ' + mm(f.d) + ' mm deep on the ' + sideName(f.side) + ' wall'; }).join('') +
      (o.notch ? ', and a notch cut out of the north-east corner' : '') + '. The grey band is the wall.';
    var g = '<svg viewBox="0 0 ' + VW + ' ' + VH + '" width="100%" role="img" aria-label="' + desc + '" xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif" style="max-width:440px">';
    g += '<rect x="0" y="0" width="' + VW + '" height="' + VH + '" fill="#ffffff"/>';
    g += '<polygon points="' + poly(out) + '" fill="#d9d9d9" stroke="#222222" stroke-width="2"/>';
    g += '<polygon points="' + poly(inn) + '" fill="#ffffff" stroke="#222222" stroke-width="1"/>';
    g += '<line x1="' + X(0) + '" y1="' + (mt - 18) + '" x2="' + X(o.L) + '" y2="' + (mt - 18) + '" stroke="#555555"/><text x="' + X(o.L / 2) + '" y="' + (mt - 23) + '" font-size="13" text-anchor="middle" fill="#222222">' + mm(o.L) + '</text>';
    g += '<line x1="' + (ml - 18) + '" y1="' + Y(0) + '" x2="' + (ml - 18) + '" y2="' + Y(o.W) + '" stroke="#555555"/><text x="' + (ml - 23) + '" y="' + Y(o.W / 2) + '" font-size="13" text-anchor="middle" fill="#222222" transform="rotate(-90 ' + (ml - 23) + ' ' + Y(o.W / 2) + ')">' + mm(o.W) + '</text>';
    o.feats.forEach(function (f) {
      var lbl = (f.kind === 'bump' ? 'bump-out ' : 'recess ') + mm(f.d) + ' deep';
      if (f.side === 'S') g += '<text x="' + X(f.at + f.w / 2) + '" y="' + rnd(Y(o.W + (f.kind === 'bump' ? f.d : 0)) + 17, 1) + '" font-size="13" text-anchor="middle" fill="#a3271d">' + lbl + '</text>';
      else if (f.side === 'N') g += '<text x="' + rnd(Math.max(X(f.at + f.w / 2), ml + 6 + lbl.length * 3.6), 1) + '" y="' + rnd(Y(f.d) + 18, 1) + '" font-size="13" text-anchor="middle" fill="#a3271d">' + lbl + '</text>';
      else g += '<text x="' + rnd(X(o.L + (f.kind === 'bump' ? f.d : 0)) + 6, 1) + '" y="' + rnd(Y(f.at + f.w / 2) + 4, 1) + '" font-size="13" text-anchor="start" fill="#a3271d">' + lbl + '</text>';
    });
    if (o.notch) g += '<text x="' + rnd(X(o.L - o.notch.a) - 6, 1) + '" y="' + rnd(Y(o.notch.b / 2) + 4, 1) + '" font-size="13" text-anchor="end" fill="#a3271d">corner notch</text>';
    return '<div class="figure-art" style="overflow-x:auto" tabindex="0" role="region" aria-label="Building plan">' + g + '</svg></div>';
  }
  /* level 1: plain rectangle. level 2: one bump-out or recess. level 3: two on different walls, or a corner notch and one more. */
  function perimJob(R, level) {
    var L = R.step(8000, 14000, 100), W = R.step(5000, Math.min(10000, L - 1000), 100), t = R.step(150, 300, 50), feats = [], notch = null;
    function feat(kind, side) {
      var run = side === 'E' ? W : L, w = R.step(1500, Math.min(3600, run - 3000), 100), at = R.step(1000, run - w - 1000, 100);
      var d = kind === 'bump' ? R.step(600, 1800, 100) : R.step(600, Math.min(1500, Math.floor(((side === 'E' ? L : W) / 3) / 100) * 100), 100);
      return { kind: kind, side: side, at: at, w: w, d: d };
    }
    if (level === 2) feats.push(R.pick([function () { return feat('bump', 'S'); }, function () { return feat('bump', 'E'); }, function () { return feat('recess', 'N'); }, function () { return feat('recess', 'E'); }, function () { return feat('recess', 'S'); }])());
    if (level === 3) {
      var combo = R.pick(['bS-rN', 'bE-rN', 'bS-rE', 'notch-bS', 'notch-rS']);
      if (combo === 'bS-rN') feats.push(feat('recess', 'N'), feat('bump', 'S'));
      if (combo === 'bE-rN') feats.push(feat('recess', 'N'), feat('bump', 'E'));
      if (combo === 'bS-rE') feats.push(feat('recess', 'E'), feat('bump', 'S'));
      if (combo.indexOf('notch') === 0) {
        notch = { a: R.step(2000, Math.floor(L / 3 / 100) * 100, 100), b: R.step(1500, Math.floor(W / 2.5 / 100) * 100, 100) };
        feats.push(feat(combo === 'notch-bS' ? 'bump' : 'recess', 'S'));
      }
    }
    var depths = feats.map(function (f) { return f.d; }), Dsum = sum(depths);
    var Pout = 2 * (L + W) + 2 * Dsum, Pin = Pout - 8 * t;
    var outSides = ringSides(perimRing(L, W, feats, notch, 0)), inSides = ringSides(perimRing(L, W, feats, notch, t));
    /* the drawn outline must give the same answers as the rules, or the item is wrong */
    if (sum(outSides) !== Pout || sum(inSides) !== Pin) throw new Error('numeracy-inside-perimeter: outline and rule disagree');
    var turns = outSides.length, inner = (turns - 4) / 2;
    return { L: L, W: W, t: t, feats: feats, notch: notch, depths: depths, Dsum: Dsum, Pout: Pout, Pin: Pin, outSides: outSides, corners: turns, outsideCorners: turns - inner, insideCorners: inner };
  }
  function perimData(o) {
    var rows = [['Main part, north and south walls', mm(o.L) + ' long'], ['Main part, east and west walls', mm(o.W) + ' long']];
    o.feats.forEach(function (f) { rows.push([cap(f.kind === 'bump' ? 'bump-out' : 'recess') + ' on the ' + sideName(f.side) + ' wall', mm(f.w) + ' wide, ' + mm(f.d) + ' deep']); });
    if (o.notch) rows.push(['Notch cut out of the north-east corner', mm(o.notch.a) + ' along the north wall, ' + mm(o.notch.b) + ' down the east wall']);
    rows.push(['Wall thickness', mm(o.t)]);
    return tbl(['Part', 'Size (mm)'], rows, 'Sizes to the outside of the walls');
  }
  function perimSteps(o) {
    var m = function (v) { return trim(v / 1000, 3); }, tm = o.t / 1000, steps = [];
    steps.push(['Main rectangle: 2 × (L + W).', '2 × (' + m(o.L) + ' + ' + m(o.W) + ') = ' + m(2 * (o.L + o.W)) + ' m']);
    if (o.feats.length) steps.push(['Each bump-out or recess adds its two side walls: 2 × its depth. Its width is already in the main wall.', '2 × ' + (o.depths.length > 1 ? '(' + o.depths.map(m).join(' + ') + ')' : m(o.depths[0])) + ' = ' + m(2 * o.Dsum) + ' m']);
    if (o.notch) steps.push(['The notch at the corner adds nothing. Its two walls replace the two pieces of wall cut away.', '+ 0 m']);
    steps.push(['Outside perimeter.', m(2 * (o.L + o.W)) + (o.Dsum ? ' + ' + m(2 * o.Dsum) : '') + ' = ' + m(o.Pout) + ' m']);
    steps.push(['Check by walking around every wall (mm).', o.outSides.map(mm).join(' + ') + ' = ' + mm(o.Pout) + ' mm']);
    steps.push(['Wall thickness in metres.', o.t + ' mm ÷ 1000 = ' + trim(tm, 3) + ' m']);
    var cornerNote = o.corners > 4 ? ' This outline has ' + o.outsideCorners + ' outside corners and ' + o.insideCorners + ' inside ' + plural(o.insideCorners, 'corner', 'corners') + ': ' + o.outsideCorners + ' − ' + o.insideCorners + ' = 4.' : '';
    steps.push(['Inside perimeter = outside − 8 × wall thickness.' + cornerNote, m(o.Pout) + ' − 8 × ' + trim(tm, 3) + ' = ' + m(o.Pout) + ' − ' + trim(8 * tm, 3) + ' = ' + m(o.Pin) + ' m']);
    steps.push(['Check with inside sizes: 2 × (inside length + inside width)' + (o.Dsum ? ' + 2 × the depths, which stay the same inside' : '') + '.',
      '2 × (' + m(o.L - 2 * o.t) + ' + ' + m(o.W - 2 * o.t) + ')' + (o.Dsum ? ' + ' + m(2 * o.Dsum) : '') + ' = ' + m(o.Pin) + ' m']);
    return steps;
  }
  reg('numeracy-inside-perimeter', 'Outside and inside perimeter with bump-outs and recesses', [1, 2, 3], ['baseboard'], function (R, level, opt) {
    var o = perimJob(R, level), tm = o.t / 1000, P = o.Pout / 1000, Pi = o.Pin / 1000, D = o.Dsum / 1000, rect = 2 * (o.L + o.W) / 1000;
    var Wsum = sum(o.feats.map(function (f) { return f.w; })) / 1000;
    var intro = '<p>Cedar Flats Builders (fictional) has the plan below. Every corner is square. Sizes are to the outside of the walls.</p>' + perimSvg(o) + perimData(o);
    function off(v, ans) { return Math.abs(v - ans) > 0.002; }
    if (opt.form === 'baseboard') {
      var n = R.int(1, 2), dw = R.pick([800, 900]), B = Pi - n * dw / 1000, open = n * dw / 1000;
      var steps = perimSteps(o).slice(-3);
      steps.unshift(['Outside perimeter: 2 × (L + W)' + (o.Dsum ? ' + 2 × the bump-out and recess depths' : '') + '.', (o.Dsum ? trim(rect, 3) + ' + ' + trim(2 * D, 3) + ' = ' : '') + trim(P, 3) + ' m']);
      steps.push(['Baseboard = inside perimeter − door openings.', trim(Pi, 3) + ' − ' + (n > 1 ? n + ' × ' + trim(dw / 1000, 3) : trim(dw / 1000, 3)) + ' = ' + trim(B, 3) + ' m']);
      var fb = [[P - open, 'Baseboard runs on the inside face of the walls. Use the inside perimeter: outside − 8 × wall thickness.'], [Pi, 'Take out the door ' + plural(n, 'opening', 'openings') + '. There is no baseboard across a door.'],
        [P - 4 * tm - open, 'Outside − 4 thicknesses is the centreline. The inside face is 8 thicknesses less than the outside.'], [Pi - dw / 1000, 'There are ' + n + ' door openings. Take out each one.'],
        [rect - 8 * tm - open, 'Add 2 × the depth of each bump-out and recess before you take off the walls.'],
        [P, 'Use the inside face, then take out the doors.'], [P - 4 * tm, 'That is the centreline with no doors taken out. Use the inside face, 8 thicknesses off, then take out each door.']];
      var it = plain({ prompt: intro + '<p>Baseboard runs along the inside face of the outside walls, except across <b>' + n + ' door ' + plural(n, 'opening', 'openings') + '</b>' + (n > 1 ? ', each' : '') + ' <b>' + dw + ' mm</b> wide. How many metres of baseboard are needed? Give the answer in metres to 3 decimal places.</p>',
        label: 'Baseboard', answer: B, dp: 3, tol: 0.002, unit: 'm', units: ['m'], unitName: 'metres', steps: steps, answerText: trim(B, 3) + ' m',
        feedback: fb.filter(function (f) { return off(f[0], B); }).map(function (f) { return { value: f[0], tol: 0.002, hint: f[1] }; }).concat(off(B * 1000, B) ? [{ value: B * 1000, tol: 1, hint: 'That looks like millimetres. Give the answer in metres: divide by 1000.' }] : []) });
      it.level = level;
      return it;
    }
    var cell = function (v) { return ncell(v, 3, 0.002, 'm', ['m']); }, fb2 = [];
    function add(c, v, ans, hint) { if (off(v, ans)) fb2.push({ cell: c, value: v, hint: hint }); }
    add(0, rect, P, 'Each bump-out or recess adds its two side walls. Add 2 × each depth to 2 × (L + W).');
    add(0, P + Wsum, P, 'Do not add the width of a bump-out or recess. Its width is already in the length of the main wall.');
    if (o.notch) add(0, P + 2 * o.notch.b / 1000, P, 'A notch cut out of a corner adds nothing. Its two walls replace the two pieces of wall that were cut away.');
    add(0, P - D, P, 'Each bump-out or recess has two side walls. Add 2 × its depth, not 1 ×.');
    if (o.notch) add(0, P + 2 * o.notch.a / 1000, P, 'A notch cut out of a corner adds nothing. Its two walls replace the two pieces of wall that were cut away.');
    add(0, P * 1000, P, 'That looks like millimetres. Give the answer in metres: divide by 1000.');
    add(1, P - 4 * tm, Pi, 'Outside − 4 thicknesses is the centreline, the middle of the wall. The inside face is 8 thicknesses less than the outside.');
    add(1, P, Pi, 'That is the outside perimeter. The inside face is shorter: take off 8 × the wall thickness.');
    add(1, Pi - 4 * tm * o.feats.length, Pi, 'Each inside corner gains back 2 wall thicknesses, so the depths of the bump-outs and recesses stay the same on the inside. In all, take off 8 thicknesses: 2 at each outside corner, less 2 back at each inside corner.');
    add(1, rect - 8 * tm, Pi, 'Start from the full outside perimeter, with 2 × each depth added, then take off 8 thicknesses.');
    add(1, Pi * 1000, Pi, 'That looks like millimetres. Give the answer in metres: divide by 1000.');
    return { type: 'table', level: level,
      prompt: intro + '<p>Find the outside perimeter and the inside perimeter of the walls, in metres to 3 decimal places.</p>',
      caption: 'Perimeters of the walls', head: ['Perimeter', 'Metres'], rows: [['Outside', cell(P)], ['Inside', cell(Pi)]],
      steps: perimSteps(o), answerText: 'Outside ' + trim(P, 3) + ' m, inside ' + trim(Pi, 3) + ' m', feedback: fb2 };
  });
})(typeof window !== 'undefined' ? window : globalThis);
