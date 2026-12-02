/* Writing practice generators for the IS4S practice engine (brand/practice.js).
   writing-neighbour-notice-check: find the missing parts of a notice to neighbours, and check it against the allowed hours (lesson 16).
   writing-vague-or-checkable: tell a checkable needs line from a vague one, and name the flaw (lesson 17).
   writing-proof-method: match a needs line to the way it will be proven: look, measure, operate or test (lesson 17).
   writing-requirement-kind: sort needs lines into the four kinds (lesson 17).
   writing-time-impact-days: how many days the finish moves when one activity is late (lesson 18).
   writing-decision-table-lookup: read a decision table (lesson 03).
   writing-procedure-for-the-reader: pick the version of a procedure that fits the reader (lesson 03).
   writing-change-close-order: the steps in the life of a change (lesson 11).
   writing-change-status: give change log notes their status (lesson 11).
   writing-change-log-metrics: percent approved, days to a decision and the new contract value (lesson 11).
   writing-ai-summary-check: check an AI meeting summary against the notes (lesson 12).
   writing-which-log: which project log a site note goes in (lesson 12).
   All companies, people, streets and jobs are fictional. Limits in decision tables and needs lines are the fictional
   company's or job's own numbers. The construction hours are the City of Vancouver's (Noise Control By-law No. 6555,
   private property), checked 2026-11-09. */
(function (root) {
  'use strict';
  var P = root.IS4SPractice || (typeof require === 'function' ? require('../practice.js') : null);
  var U = P.util, esc = U.esc;
  function q(s) { return '‘' + String(s).replace(/\.$/, '') + '’'; }
  var WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function ymd(y, m, d) { var t = new Date(Date.UTC(y, m - 1, d)); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), w: t.getUTCDay() }; }
  function dtext(x) { return WEEK[x.w] + ', ' + MON[x.m - 1] + ' ' + x.d; }
  function clock(mins) { var h = Math.floor(mins / 60), mm = mins % 60, h12 = h % 12 === 0 ? 12 : h % 12; return h12 + ':' + (mm < 10 ? '0' : '') + mm + ' ' + (h >= 12 ? 'pm' : 'am'); }
  function lower1(s) { return s.charAt(0).toLowerCase() + s.slice(1); }

  /* ---------------- notice to neighbours ---------------- */
  /* City of Vancouver, construction noise on private property: Monday to Friday 7:30 am to 8:00 pm, Saturday 10:00 am to 8:00 pm,
     none on a Sunday or holiday. The dates used (April 5 to May 14, 2027) hold no holiday. */
  var HOURS = { 1: [450, 1200], 2: [450, 1200], 3: [450, 1200], 4: [450, 1200], 5: [450, 1200], 6: [600, 1200], 0: null };
  var RULE = '<p>This job is on private property in the City of Vancouver. The city allows construction noise there <b>Monday to Friday from 7:30 am to 8:00 pm</b> and <b>Saturday from 10:00 am to 8:00 pm</b>, and none on a Sunday or a holiday.</p>';
  var CO = ['Stonebridge Builders', 'Lakeview Concrete Forming', 'Northshore Pipe and Steel', 'Riverbend Decks'];
  var STREETS = ['Kestrel Ridge Lane', 'Salal Crescent', 'Heron Bay Road', 'Cedar Bend Street', 'Alder Point Drive'];
  var PEOPLE = ['Dana Fraser', 'Sam Okafor', 'Rita Lam', 'Jesse Paul', 'Nadia Petrov', 'Ana Moreno', 'Theo Brooks', 'Mei Chen'];
  var WORK = [
    { what: 'A crane will lift the roof trusses onto the new house.', where: 'on the lot, with the truss delivery truck parked in the back lane', notice: 'engine noise from the crane, and the delivery truck taking up half of the back lane', todo: 'Please do not park in the back lane while the crane is working.' },
    { what: 'A concrete pump truck will pour the concrete for the garage slab.', where: 'at the back of the lot, with the pump truck at the lane entrance', notice: 'engine noise from the pump truck, and concrete trucks waiting in the lane', todo: 'Please keep the back lane clear of parked cars.' },
    { what: 'A concrete saw will cut out the old concrete driveway.', where: 'at the front of the lot, beside the sidewalk', notice: 'loud saw noise, some dust, and water from the saw running along the gutter', todo: 'Please keep your front windows closed while the saw is running.' },
    { what: 'An excavator will dig the trench for the new sewer line.', where: 'along the back of the lot, beside the lane', notice: 'engine noise from the excavator, and a dump truck coming and going in the lane', todo: 'Please keep children and pets back from the fence while the excavator is working.' },
    { what: 'A forklift will unload the steel beams and set them in place.', where: 'on the lot, with the steel truck unloading from the back lane', notice: 'forklift engine noise and back-up beeping, and the steel truck in the lane', todo: 'Please drive slowly past the lot and wait for the crew to wave you through.' }
  ];
  var PARTS = ['What is happening', 'When (date, start and end time)', 'Where', 'What you will notice', 'What you may need to do', 'Who to call (a name and a phone number)'];
  var VAGUE = [
    ['Some construction work is coming up.'],
    ['This will happen early next week, early in the morning.', 'This will happen soon, for a few days.', 'Work starts next week, first thing.'],
    ['The work is next door.'],
    ['It might be a bit loud.'],
    null,
    ['Call our office if you have questions.', 'Questions? Ask the crew.']
  ];
  var MISS = [
    'Look for a plain sentence that says what the work is.',
    '“Early morning”, “next week” and “soon” are not times. The When part needs the day, the date, and a start and end time.',
    'Look for the address and the part of the lot, street or lane.',
    'Look for what the neighbours will hear, see or put up with: noise, dust, trucks, a blocked lane.',
    'Look for something the neighbours are asked to do, such as move a car or close their windows.',
    'Look for a person’s name and a phone number. “Call our office” or “ask the crew” is not enough.'
  ];
  var BLAME = ['The owner wants this done fast, so sorry for the noise.', 'Heads up: big truss pick with the 40-tonne.', 'The architect changed the plans again, so this is not our fault.'];

  function noticeJob(R, dayKind) {
    var co = R.pick(CO), w = R.int(0, WORK.length - 1), work = WORK[w];
    var addr = R.int(10, 98) + ' ' + R.pick(STREETS), who = R.pick(PEOPLE), phone = '604-555-01' + R.int(10, 99);
    var off, x, tries = 0;
    do { off = R.int(0, 39); x = ymd(2027, 4, 5 + off); tries++; } while (tries < 200 && !(dayKind === 'any' || (dayKind === 'weekday' ? x.w >= 1 && x.w <= 5 : dayKind === 'sat' ? x.w === 6 : x.w === 0)));
    var dur = 1;
    if (x.w >= 1 && x.w <= 5) dur = Math.min(R.int(1, 3), 6 - x.w);
    return { co: co, work: work, addr: addr, who: who, phone: phone, start: x, dur: dur, last: ymd(x.y, x.m, x.d + dur - 1) };
  }
  function whenLine(J, s, e) {
    if (J.dur === 1) return 'This will happen on ' + dtext(J.start) + ', from ' + clock(s) + ' to ' + clock(e) + '.';
    return 'This will happen from ' + dtext(J.start) + ', to ' + dtext(J.last) + ', from ' + clock(s) + ' to ' + clock(e) + ' each day.';
  }
  function partLines(J, s, e) {
    return [J.work.what, whenLine(J, s, e), 'The work is ' + J.work.where + ' at ' + J.addr + '.',
      'You will notice ' + J.work.notice + '.', J.work.todo, 'Questions? Call ' + J.who + ', site supervisor, at ' + J.phone + '.'];
  }
  function noticeHtml(J, lines) {
    return '<blockquote><p><b>' + esc(J.co) + ': notice to neighbours</b></p>' + lines.map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') + '<p>Thank you for your patience.</p></blockquote>';
  }

  function noticeMulti(R) {
    var J = noticeJob(R, R.chance(0.8) ? 'weekday' : 'sat');
    var win = HOURS[J.start.w], s = win[0] + 30 * R.int(1, 3), e = s + 60 * R.int(4, 8);
    var lines = partLines(J, s, e);
    var nrem = R.chance(0.5) ? 1 : 2, rem = R.sample([0, 1, 2, 3, 4, 5], nrem).sort();
    var shown = [];
    lines.forEach(function (l, k) {
      if (rem.indexOf(k) < 0) shown.push(l);
      else if (VAGUE[k] && R.chance(0.6)) shown.push(R.pick(VAGUE[k]));
    });
    var blame = R.chance(0.35) ? R.pick(BLAME) : null;
    if (blame) shown.splice(R.int(1, shown.length), 0, blame);
    var opts = PARTS.map(function (p) { return 'Missing or too vague: ' + lower1(p); }).concat(['It blames someone or uses site jargon']);
    var ans = rem.slice(), fb = [];
    if (blame) ans.push(6);
    rem.forEach(function (k) { fb.push({ missing: k, hint: MISS[k] }); });
    [0, 1, 2, 3, 4, 5].forEach(function (k) { if (rem.indexOf(k) < 0) fb.push({ choice: k, hint: 'This part is there: ' + q(lines[k]) + '.' }); });
    if (blame) fb.push({ missing: 6, hint: q(blame) + ' blames someone or uses jargon. Leave it out of anything the neighbours read.' });
    else fb.push({ choice: 6, hint: 'Read it again. Every line is plain and polite, with no blame and no jargon.' });
    return {
      type: 'multi',
      prompt: '<p>' + esc(J.co) + ' (fictional) hung this notice on the doors next to the lot.</p>' + noticeHtml(J, shown) +
        '<p>A notice to neighbours needs six parts: what is happening, when, where, what you will notice, what you may need to do, and who to call.</p>',
      legend: 'Select every problem with this notice.',
      options: opts,
      shuffle: false,
      answer: ans,
      steps: PARTS.map(function (p, k) { return [p, rem.indexOf(k) < 0 ? 'There: ' + lines[k] : 'Missing or too vague. A full version: ' + lines[k]]; })
        .concat([['Blame or jargon', blame ? 'Yes: ' + blame : 'None']]),
      answerText: 'The problems are: ' + ans.map(function (k) { return lower1(opts[k]); }).join(', ') + '.',
      feedback: fb
    };
  }

  function noticeChoice(R) {
    var r = R(), kind = r < 0.6 ? 'weekday' : r < 0.9 ? 'sat' : 'sun';
    var J = noticeJob(R, kind), win = HOURS[J.start.w], s, e, tries = 0;
    var dayName = J.start.w === 6 ? 'Saturday' : J.start.w === 0 ? 'Sunday' : 'weekday';
    do {
      if (kind === 'weekday') { s = R.pick([390, 420, 450, 480, 510]); e = R.pick([900, 960, 1020, 1230, 1260]); }
      else if (kind === 'sat') { s = R.pick([480, 540, 600, 660]); e = R.pick([900, 960, 1080, 1230]); }
      else { s = R.pick([540, 600]); e = R.pick([900, 960]); }
      tries++;
    } while (win && s < win[0] && e > win[1] && tries < 50);
    if (win && s < win[0] && e > win[1]) e = 960;
    var ans = !win ? 3 : s < win[0] ? 1 : e > win[1] ? 2 : 0;
    var opts = ['It fits the allowed hours.', 'It breaks the allowed hours: it starts too early.', 'It breaks the allowed hours: it ends too late.', 'It breaks the allowed hours: no construction noise is allowed that day.'];
    var winText = win ? clock(win[0]) + ' to ' + clock(win[1]) + ' on a ' + dayName : 'none at all on a Sunday';
    var why = [
      'Both ' + clock(s) + ' and ' + clock(e) + ' are inside ' + winText + '.',
      'A ' + clock(s) + ' start is before ' + (win ? clock(win[0]) : '') + ', the earliest noisy work may start on a ' + dayName + '.',
      'The work runs to ' + clock(e) + ', after the 8:00 pm end.',
      dtext(J.start) + ' is a Sunday. No construction noise is allowed on private property on a Sunday, at any time.'
    ];
    var fb = [];
    for (var k = 0; k < 4; k++) if (k !== ans) fb.push({ choice: k, hint: k === 0 ? why[ans] : (ans === 0 ? 'Check both times again. ' + why[0] : why[ans]) });
    return {
      type: 'choice',
      prompt: RULE + noticeHtml(J, partLines(J, s, e)),
      legend: 'Does the work in this notice fit the allowed hours?',
      options: opts,
      answer: ans,
      steps: [['Day', dtext(J.start) + (J.dur > 1 ? ' to ' + dtext(J.last) : '') + (win ? ' (' + (J.start.w === 6 ? 'Saturday' : 'weekdays') + ')' : ' (Sunday)')],
        ['Allowed', win ? clock(win[0]) + ' to ' + clock(win[1]) : 'No construction noise'],
        ['Work', clock(s) + ' to ' + clock(e)],
        ['Result', opts[ans] + ' ' + why[ans]]],
      answerText: opts[ans] + ' ' + why[ans],
      feedback: fb
    };
  }

  P.register({
    id: 'writing-neighbour-notice-check',
    skill: 'writing',
    title: 'Check a notice to neighbours',
    level: 2,
    levels: [2],
    forms: ['multi', 'choice'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = R.chance(0.5) ? 'multi' : 'choice';
      return form === 'choice' ? noticeChoice(R) : noticeMulti(R);
    }
  });

  /* ---------------- needs lines: checkable or vague ---------------- */
  /* ok(v): a checkable line. noNum: no number or clear yes or no. two(v): two needs in one line. noCond(v): a number with its
     condition left out (cond says what is missing). mean: a word with two meanings (meanWhy says the two). All numbers are
     the fictional job's own spec. */
  var NEEDS = [
    { lo: 50, hi: 200, st: 10, ok: function (v) { return 'The parts shelf holds ' + v + ' kg per metre, with the uprights 1.2 m apart.'; }, noNum: 'The parts shelf is strong enough for heavy stuff.', two: function (v) { return 'The parts shelf holds ' + v + ' kg per metre and looks tidy.'; }, noCond: function (v) { return 'The parts shelf holds ' + v + ' kg.'; }, cond: 'over what length of shelf, and with the uprights how far apart?' },
    { lo: 100, hi: 300, st: 25, ok: function (v) { return 'The workbench top holds ' + v + ' kg spread evenly along its 1.8 m length.'; }, noNum: 'The workbench is sturdy.', two: function (v) { return 'The workbench holds ' + v + ' kg spread evenly and has nice drawers.'; }, noCond: function (v) { return 'The workbench holds ' + v + ' kg.'; }, cond: 'spread out or all in one spot, and over what length?' },
    { lo: 810, hi: 920, st: 10, ok: function (v) { return 'The storage room door has a clear opening ' + v + ' mm wide.'; }, noNum: 'The storage room door is wide enough.', two: function (v) { return 'The storage room door is ' + v + ' mm wide and closes quietly.'; } },
    { lo: 0, hi: 0, st: 1, ok: function () { return 'The deck boards are stained and sealed on all four sides.'; }, noNum: 'The deck boards look nice.', two: function () { return 'The deck boards are stained and the stair lights work.'; }, mean: 'The deck boards are finished.', meanWhy: '“finished” can mean installed, or stained and sealed' },
    { lo: 20, hi: 60, st: 10, ok: function (v) { return 'When a hose runs on the west roof for ' + v + ' minutes, no drips show on the ceiling below.'; }, noNum: 'The roof does not leak much.', two: function () { return 'The west roof does not leak and the gutters are cleaned out.'; }, noCond: function () { return 'No drips show on the ceiling below the west roof.'; }, cond: 'under what rain or hose test, and for how long?' },
    { lo: 2, hi: 5, st: 1, ok: function (v) { return 'The kitchen is closed for no more than ' + v + ' working days during the job.'; }, noNum: 'The kitchen is closed as little as possible.', two: function (v) { return 'The kitchen is closed for no more than ' + v + ' working days and the crew keeps it clean.'; } },
    { lo: 700, hi: 1000, st: 50, ok: function (v) { return 'The new water piping holds ' + v + ' kPa for 15 minutes with no drop on the gauge.'; }, noNum: 'The new water piping holds pressure fine.', two: function (v) { return 'The new water piping holds ' + v + ' kPa for 15 minutes and is neatly strapped.'; }, noCond: function (v) { return 'The new water piping holds ' + v + ' kPa.'; }, cond: 'for how long, and with what reading on the gauge?' },
    { lo: 300, hi: 800, st: 50, ok: function (v) { return 'The bench lighting gives ' + v + ' lux at the bench top.'; }, noNum: 'The bench lights are brighter.', two: function (v) { return 'The bench lights give ' + v + ' lux at the bench top and are cheap to run.'; }, noCond: function (v) { return 'The lighting gives ' + v + ' lux.'; }, cond: 'where is the light measured, and which lights?' },
    { lo: 6, hi: 20, st: 2, ok: function (v) { return 'The guard mesh openings are no bigger than ' + v + ' mm.'; }, noNum: 'The guard mesh is small enough.', two: function (v) { return 'The guard mesh openings are no bigger than ' + v + ' mm and the guard is easy to take off.'; } },
    { lo: 0, hi: 0, st: 1, ok: function () { return 'The handrail is primed grey on all faces.'; }, noNum: 'The handrail looks good.', two: function () { return 'The handrail is primed grey and the welds are smooth.'; }, mean: 'The handrail is done.', meanWhy: '“done” can mean welded, primed, installed or checked' },
    { lo: 10, hi: 25, st: 5, ok: function (v) { return 'The overhead door opens fully in ' + v + ' seconds or less from the wall button.'; }, noNum: 'The overhead door opens quickly.', two: function (v) { return 'The overhead door opens fully in ' + v + ' seconds and runs quietly.'; }, noCond: function (v) { return 'The overhead door opens part way or fully in ' + v + ' seconds.'; }, cond: 'opens fully or part way, and from which button?' },
    { lo: 3, hi: 6, st: 1, ok: function (v) { return 'The meeting room has ' + v + ' duplex receptacles on the east wall, spaced evenly.'; }, noNum: 'The meeting room has enough outlets.', two: function (v) { return 'The meeting room has ' + v + ' receptacles on the east wall and good lighting.'; } },
    { lo: 7, hi: 28, st: 7, ok: function (v) { return 'The garage slab is poured by Friday, May ' + v + ', 2027.'; }, noNum: 'The garage slab is poured ASAP.', two: function (v) { return 'The garage slab is poured by Friday, May ' + v + ', 2027, and the site is cleaned up.'; } },
    { lo: 40, hi: 80, st: 10, ok: function (v) { return 'The storage room holds ' + v + ' stacked chairs with the door closed.'; }, noNum: 'The storage room is big enough.', two: function (v) { return 'The storage room holds ' + v + ' stacked chairs and is well lit.'; } },
    { lo: 50, hi: 150, st: 10, ok: function (v) { return 'The exhaust fan moves at least ' + v + ' litres of air per second on its high setting.'; }, noNum: 'The exhaust fan is powerful.', two: function (v) { return 'The exhaust fan moves ' + v + ' litres of air per second on high and is quiet.'; }, noCond: function (v) { return 'The exhaust fan moves ' + v + ' litres of air per second on one of its settings.'; }, cond: 'on which setting: low or high?' }
  ];
  var FLAW = ['Checkable', 'No number or clear yes or no', 'Two meanings', 'Two needs in one line', 'Missing a condition'];
  function needLine(R, n, kind) {
    var v = n.hi > 0 ? R.step(n.lo, n.hi, n.st) : 0;
    if (kind === 0) return n.ok(v);
    if (kind === 1) return n.noNum;
    if (kind === 2) return n.mean;
    if (kind === 3) return n.two(v);
    return n.noCond(v);
  }
  function kindsOf(n) { var k = [0, 1, 3]; if (n.mean) k.push(2); if (n.noCond) k.push(4); return k; }
  function flawWhy(n, kind, line) {
    if (kind === 0) return q(line) + ' has a number or a clear yes or no, one need, and its condition, so it can be checked.';
    if (kind === 1) return q(line) + ' has no number. Words like “strong”, “sturdy”, “nice”, “big enough”, “quickly” and “ASAP” cannot be measured.';
    if (kind === 2) return q(line) + ' can be read two ways: ' + n.meanWhy + '. Put it in the word list or say exactly what is meant.';
    if (kind === 3) return q(line) + ' holds two needs in one line. Split it into two lines and check each one.';
    return q(line) + ' has a number, but it is missing a condition: ' + n.cond;
  }

  function vagueClassify(R) {
    var idx = R.sample(NEEDS.map(function (_, k) { return k; }), R.int(5, 6)), cards = [], tries = 0;
    do {
      cards = idx.map(function (i) { var n = NEEDS[i], kind = R.chance(0.4) ? 0 : R.pick(kindsOf(n).filter(function (k) { return k > 0; })); return { n: n, kind: kind, text: needLine(R, n, kind) }; });
      tries++;
    } while (tries < 30 && (cards.filter(function (c) { return c.kind === 0; }).length < 1 || cards.filter(function (c) { return c.kind > 0; }).length < 2));
    if (!cards.some(function (c) { return c.kind === 0; })) { cards[0].kind = 0; cards[0].text = needLine(R, cards[0].n, 0); }
    var fb = cards.map(function (c, ci) { return { card: ci, bucket: c.kind === 0 ? 1 : 0, hint: flawWhy(c.n, c.kind, c.text) }; });
    return {
      type: 'classify',
      prompt: '<p>A crew lead wrote these lines for a needs list. A line is <b>checkable</b> when it has one meaning, a number or a clear yes or no, one need, and every condition it needs. A line with a number is still vague if it leaves out a condition, such as which setting, over what length or for how long. All numbers are this job’s own spec.</p>',
      legend: 'Is each line checkable or vague?',
      cards: cards.map(function (c) { return c.text; }),
      buckets: ['Checkable', 'Vague'],
      answer: cards.map(function (c) { return c.kind === 0 ? 0 : 1; }),
      steps: cards.map(function (c) { return [c.kind === 0 ? 'Checkable' : 'Vague: ' + lower1(FLAW[c.kind]), c.text]; }),
      answerText: cards.map(function (c) { return c.text + ' ' + (c.kind === 0 ? 'Checkable.' : 'Vague (' + lower1(FLAW[c.kind]) + ').'); }).join(' '),
      feedback: fb
    };
  }
  function vagueChoice(R) {
    var n = R.pick(NEEDS), kind = R.chance(0.2) ? 0 : R.pick(kindsOf(n).filter(function (k) { return k > 0; }));
    var line = needLine(R, n, kind);
    var opts = ['Nothing. It is checkable.', 'It has no number or clear yes or no.', 'It can be read two ways.', 'It holds two needs in one line.', 'It is missing a condition.'];
    var fb = [];
    for (var k = 0; k < 5; k++) if (k !== kind) fb.push({ choice: k, hint: flawWhy(n, kind, line) });
    return {
      type: 'choice',
      prompt: '<p>Check this line from a needs list. A line with a number is still vague if it leaves out a condition, such as which setting, over what length or for how long. All numbers are this job’s own spec.</p><blockquote><p>' + esc(line) + '</p></blockquote>',
      legend: 'What is wrong with this line?',
      options: opts,
      shuffle: false,
      answer: kind,
      steps: [['Line', line], ['Check', flawWhy(n, kind, line)]],
      answerText: opts[kind] + ' ' + flawWhy(n, kind, line),
      feedback: fb
    };
  }
  P.register({
    id: 'writing-vague-or-checkable',
    skill: 'writing',
    title: 'Checkable or vague?',
    level: 2,
    levels: [2],
    forms: ['classify', 'choice', 'action'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = R.chance(0.5) ? 'classify' : 'choice';
      if (form === 'action') return vagueAction(R);
      return form === 'choice' ? vagueChoice(R) : vagueClassify(R);
    }
  });

  /* ---------------- how each line is proven ---------------- */
  var WAYS = ['Look', 'Measure or calculate', 'Operate', 'Test'];
  var PROOF = [
    ['The handrail is primed grey on all faces.', 'Every anchor bolt has a washer and a nut in place.', 'The exterior trim is painted white.', 'The fire extinguisher is mounted beside the shop door.', 'The new receptacles have their cover plates on.', 'The pipe labels show the direction of flow.', 'The conveyor guard is painted safety yellow.', 'The kitchen floor drain has a removable grate.'],
    ['The storage room door is 900 mm wide.', 'The top shelf is 1.8 m above the floor.', 'The guard mesh openings are no bigger than 12 mm.', 'The drain line drops 40 mm over its 2 m run.', 'The bracket holes are 150 mm apart, centre to centre.', 'The slab is 100 mm thick at every edge.', 'The receptacle boxes are 400 mm above the finished floor.', 'The two handrail sections are 4.2 m and 3.6 m long.'],
    ['The overhead door opens and closes with the wall button.', 'The exhaust fan starts when the range hood switch is turned on.', 'The emergency stop button stops the conveyor.', 'The gate latch closes by itself when the gate swings shut.', 'Each new breaker switches its circuit on and off.', 'The ball valve goes from fully open to fully closed in a quarter turn.', 'The window opens and locks from inside.'],
    ['The new piping holds 1.5 times its working pressure for 15 minutes with no drop on the gauge (this job’s spec).', 'When a hose runs on the west roof for 30 minutes, no drips show inside.', 'The shelf holds a 200 kg test load for 24 hours without bending.', 'The floor drain takes a full bucket of water without backing up.', 'A sample weld passes the shop’s bend test.', 'Each anchor holds the pull test load on this job’s spec sheet.', 'The shower pan holds water for 24 hours with no drop in level.']
  ];
  var WAYWHY = [
    'it checks that something is there, or has the right finish',
    'it is a size, a distance or a number you work out',
    'it is something that moves or switches, so you run it',
    'it needs a set condition, such as a load, a pressure or water, and a pass or fail'
  ];
  function proofHint(line, w) { return q(line) + ' is ' + (w === 2 ? 'an ' : 'a ') + WAYS[w].toLowerCase() + ' line: ' + WAYWHY[w] + '.'; }
  function proofItems(R, n) {
    var out = [], ways = n === 4 ? R.shuffle([0, 1, 2, 3]) : R.shuffle([0, 1, 2, 3].concat([R.int(0, 3), R.int(0, 3)]));
    var used = {};
    ways.forEach(function (w) { var line, t = 0; do { line = R.pick(PROOF[w]); t++; } while (used[line] && t < 30); used[line] = 1; out.push({ line: line, w: w }); });
    return out;
  }
  function proofMatch(R) {
    var it = proofItems(R, 4), fb = [];
    it.forEach(function (x, li) { for (var r = 0; r < 4; r++) if (r !== x.w) fb.push({ left: li, right: r, hint: proofHint(x.line, x.w) }); });
    return {
      type: 'match',
      level: 2,
      prompt: '<p>Each line in a needs list needs a way to prove it is done: <b>look</b>, <b>measure or calculate</b>, <b>operate</b> or <b>test</b>. Each way is used once here.</p>',
      legend: 'How will each line be proven?',
      left: it.map(function (x) { return x.line; }),
      right: WAYS.slice(),
      answer: it.map(function (x) { return x.w; }),
      steps: it.map(function (x) { return [WAYS[x.w], x.line]; }),
      answerText: it.map(function (x) { return x.line + ' ' + WAYS[x.w] + '.'; }).join(' '),
      feedback: fb
    };
  }
  function proofClassify(R) {
    var it = proofItems(R, 6), fb = [];
    it.forEach(function (x, ci) { for (var b = 0; b < 4; b++) if (b !== x.w) fb.push({ card: ci, bucket: b, hint: proofHint(x.line, x.w) }); });
    return {
      type: 'classify',
      level: 3,
      prompt: '<p>Each line in a needs list needs a way to prove it is done. <b>Look</b> is for something being there or a finish. <b>Measure or calculate</b> is for a size or a number. <b>Operate</b> is for something that moves or switches. <b>Test</b> is for a pass or fail under a set condition.</p>',
      legend: 'How will each line be proven?',
      cards: it.map(function (x) { return x.line; }),
      buckets: WAYS.slice(),
      answer: it.map(function (x) { return x.w; }),
      steps: it.map(function (x) { return [WAYS[x.w], x.line]; }),
      answerText: it.map(function (x) { return x.line + ' ' + WAYS[x.w] + '.'; }).join(' '),
      feedback: fb
    };
  }
  P.register({
    id: 'writing-proof-method',
    skill: 'writing',
    title: 'How will each line be proven?',
    level: 2,
    levels: [2, 3],
    forms: ['match', 'classify'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = level === 2 ? 'match' : 'classify';
      return form === 'classify' ? proofClassify(R) : proofMatch(R);
    }
  });

  /* ---------------- four kinds of line ---------------- */
  var KINDS = ['What it must do or hold', 'How well, or under what conditions', 'Only while the work is going on', 'Rule that limits the wishes'];
  var KINDLINES = [
    ['The main room seats 30 people at tables.', 'The storage room holds 60 stacked chairs.', 'The workshop has 6 receptacles along the bench wall.', 'The shed stores two ride-on mowers.', 'The conveyor carries boxes from the dock to the packing line.', 'The kitchen has a double sink and a dishwasher.', 'The deck has stairs down to the garden.', 'The mezzanine has a guard along its open edge.', 'The garage fits two cars side by side.', 'The pump moves water from the sump to the storm drain.', 'The shelf holds 150 kg per metre with the uprights 1.2 m apart.'],
    ['The floor shows no marks after a loaded cart is rolled across it 20 times.', 'The ceiling stays dry when rain blows from the west.', 'The pump runs 8 hours a day without overheating.', 'The roof stays watertight in winds up to 90 km/h.', 'The door seals keep out drafts when it is −10 °C outside.', 'The lights reach full brightness within 2 seconds of the switch.', 'The wall paint stands up to washing once a week.', 'The conveyor moves 20 boxes a minute.', 'The heater keeps the shop at 18 °C when it is −5 °C outside.', 'The deck boards stay flat after a summer in full sun.'],
    ['The kitchen stays usable every weekday until noon while the work goes on.', 'The fire exit stays clear at all times during the work.', 'The board’s Tuesday meeting can use the side room every week until the job ends.', 'The crew parks only on the east side of the lot until the job is done.', 'Line 2 at the plant keeps running during the guard install.', 'Water is off for no more than 2 hours on any day of the job.', 'Neighbours get a notice 2 days before each noisy day of the job.', 'Dust stays behind the plastic wall until the job is done.', 'The tenant’s front entrance stays open during business hours while the crew works.', 'The site is swept clean at the end of every work day of the job.'],
    ['Noisy work happens only in the hours the city noise bylaw allows.', 'The outside colour stays the same unless the building owner agrees in writing, as the lease says.', 'The guard meets the plant’s guarding spec, sheet G-2.', 'The stair and guard meet the building code for this building.', 'The new sign follows the city’s sign bylaw.', 'The new deck meets the setbacks in the city zoning bylaw.', 'The electrical work is done under the electrical permit for this job.', 'The tree on the property line stays, as the city tree permit says.', 'Only the materials named in the contract are used, unless a change is approved.', 'The new fence stays inside the lot lines on the survey, as the contract says.']
  ];
  var KINDWHY = [
    'it says what the finished work does or holds',
    'it says how well the work performs, or the condition it must stand up to',
    'it ends when the job ends, so it is about how and when the work is done, not what is built',
    'it comes from a code, a bylaw, a permit, a lease, a contract or the owner’s spec, and it limits what can be done'
  ];
  P.register({
    id: 'writing-requirement-kind',
    skill: 'writing',
    title: 'Sort needs lines into four kinds',
    level: 2,
    levels: [2],
    make: function (R) {
      var kinds = R.shuffle([0, 1, 2, 3].concat([R.int(0, 3), R.int(0, 3)])), used = {}, cards = [];
      kinds.forEach(function (k) { var t, n = 0; do { t = R.pick(KINDLINES[k]); n++; } while (used[t] && n < 30); used[t] = 1; cards.push({ text: t, k: k }); });
      var fb = [];
      cards.forEach(function (c, ci) {
        for (var b = 0; b < 4; b++) if (b !== c.k) {
          var h = q(c.text) + ' is a “' + KINDS[c.k].toLowerCase() + '” line: ' + KINDWHY[c.k] + '.';
          if (c.k === 2 && b === 1) h = q(c.text) + ' is a during-the-work line, not a how-well line, because it ends when the job ends.';
          fb.push({ card: ci, bucket: b, hint: h });
        }
      });
      return {
        type: 'classify',
        prompt: '<p>Sort these lines from needs lists into the four kinds of line. If a line comes from the code, a bylaw, a permit, the lease or the contract, it is a rule, even when it only lasts while the work goes on.</p>',
        legend: 'Which kind is each line?',
        cards: cards.map(function (c) { return c.text; }),
        buckets: KINDS.slice(),
        answer: cards.map(function (c) { return c.k; }),
        steps: cards.map(function (c) { return [KINDS[c.k], c.text]; }),
        answerText: cards.map(function (c) { return c.text + ' ' + KINDS[c.k] + '.'; }).join(' '),
        feedback: fb
      };
    }
  });

  /* ---------------- days the finish moves ---------------- */
  /* Each network: [id, name, predecessors, [shortest, longest] duration]. Finish-to-start links, no lags. */
  var NETS = [
    { co: 'Northshore Pipe and Steel', job: 'steel handrail', acts: [
      ['A', 'Approve shop drawings', [], [2, 4]], ['B', 'Order and receive steel', [], [4, 7]], ['C', 'Fabricate the sections', ['A', 'B'], [6, 9]],
      ['D', 'Prime the sections', ['C'], [1, 2]], ['E', 'Stair ready for anchors (by others)', [], [10, 16]], ['F', 'Install the handrail', ['D', 'E'], [2, 3]], ['G', 'Final check and touch-up', ['F'], [1, 1]]] },
    { co: 'Riverbend Decks', job: 'backyard deck', acts: [
      ['A', 'Dig and pour the footings', [], [2, 4]], ['B', 'Order and receive the lumber', [], [3, 6]], ['C', 'Frame the deck', ['A', 'B'], [3, 5]],
      ['D', 'Lay the deck boards', ['C'], [2, 4]], ['E', 'Build the stairs', ['C'], [1, 3]], ['F', 'Install the railings', ['D', 'E'], [2, 3]], ['G', 'Final inspection', ['F'], [1, 1]]] },
    { co: 'Stonebridge Builders', job: 'detached garage', acts: [
      ['A', 'Dig and pour the footings', [], [3, 5]], ['B', 'Order and receive the roof trusses', [], [6, 12]], ['C', 'Pour the slab', ['A'], [2, 3]],
      ['D', 'Frame the walls', ['C'], [3, 5]], ['E', 'Set the roof trusses', ['D', 'B'], [1, 2]], ['F', 'Roof and shingles', ['E'], [2, 4]]] },
    { co: 'Quorvale Mechanical', job: 'pump replacement', acts: [
      ['A', 'Order and receive the new pump', [], [5, 10]], ['B', 'Build the pump base', [], [2, 4]], ['C', 'Shut down and drain the old pump', ['B'], [1, 2]],
      ['D', 'Remove the old pump', ['C'], [1, 1]], ['E', 'Set and align the new pump', ['A', 'D'], [2, 3]], ['F', 'Pipe and test', ['E'], [1, 2]], ['G', 'Start up and hand over', ['F'], [1, 1]]] }
  ];
  function passes(acts, dur) {
    var n = acts.length, id = acts.map(function (a) { return a[0]; }), ES = [], EF = [], LS = [], LF = [], TF = [], FF = [];
    for (var i = 0; i < n; i++) { ES[i] = 0; acts[i][2].forEach(function (p) { ES[i] = Math.max(ES[i], EF[id.indexOf(p)]); }); EF[i] = ES[i] + dur[i]; }
    var T = Math.max.apply(null, EF);
    for (i = n - 1; i >= 0; i--) {
      var succ = []; for (var j = 0; j < n; j++) if (acts[j][2].indexOf(id[i]) >= 0) succ.push(j);
      LF[i] = succ.length ? Math.min.apply(null, succ.map(function (s) { return LS[s]; })) : T;
      LS[i] = LF[i] - dur[i]; TF[i] = LS[i] - ES[i];
      FF[i] = succ.length ? Math.min.apply(null, succ.map(function (s) { return ES[s]; })) - EF[i] : T - EF[i];
    }
    return { T: T, TF: TF, FF: FF };
  }
  P.register({
    id: 'writing-time-impact-days',
    skill: 'writing',
    title: 'How many days does the finish move?',
    level: 3,
    levels: [3],
    make: function (R) {
      var net = R.pick(NETS), acts = net.acts, dur = acts.map(function (a) { return R.int(a[3][0], a[3][1]); });
      var pp = passes(acts, dur), crit = [], slack = [];
      acts.forEach(function (_, i) { (pp.TF[i] === 0 ? crit : slack).push(i); });
      var x = (slack.length && R.chance(0.6)) ? R.pick(slack) : R.pick(crit), tf = pp.TF[x], ff = pp.FF[x];
      var k = R.int(1, 8), ans = Math.max(0, k - tf);
      var rows = acts.map(function (a, i) { return [a[0] + '. ' + esc(a[1]), a[2].length ? a[2].join(' and ') : 'none', String(dur[i]), String(pp.TF[i]), String(pp.FF[i])]; });
      var fb = [{ value: k, hint: 'Not every delay moves the finish. Subtract the activity’s total float first: ' + k + ' − ' + tf + '.' }];
      if (ff !== tf) fb.push({ value: Math.max(0, k - ff), hint: 'You used free float. Free float only says whether the next activity starts late. The finish depends on total float: ' + tf + ' ' + U.plural(tf, 'day', 'days') + '.' });
      if (tf > 0) fb.push({ value: k + tf, hint: 'Float soaks up the delay, so subtract it. Do not add it.' });
      return {
        type: 'number',
        prompt: '<p>' + net.co + ' (fictional) is building a ' + net.job + '. The schedule is in working days, with finish-to-start links. The job takes ' + pp.T + ' working days.</p>' +
          U.table(['Activity', 'Needs', 'Days', 'TF', 'FF'], rows) + '<p>TF is total float. FF is free float.</p>' +
          '<p>Activity <b>' + acts[x][0] + '. ' + esc(acts[x][1]) + '</b> will finish <b>' + k + ' working ' + U.plural(k, 'day', 'days') + ' late</b>. Nothing else changes. How many working days does the finish of the whole job move?</p>',
        label: 'Days the finish moves',
        answer: ans,
        dp: 0,
        unit: 'days',
        units: ['days'],
        steps: [['Total float of ' + acts[x][0], tf + ' ' + U.plural(tf, 'day', 'days')],
          ['Days late − total float', k + ' − ' + tf + ' = ' + U.trim(k - tf)],
          ['Finish moves', ans === 0 ? 'The answer is 0 or less, so the float covers the delay. The finish does not move: 0 days.' : ans + ' working ' + U.plural(ans, 'day', 'days') + ', from day ' + pp.T + ' to day ' + (pp.T + ans) + '.']],
        answerText: ans + ' working ' + U.plural(ans, 'day', 'days'),
        feedback: fb
      };
    }
  });

  /* ---------------- decision tables ---------------- */
  /* c: the conditions, each [column heading, yes sentence, no sentence]. A sentence may hold {v}, filled from yv or nv.
     rows: [values, action], value 1 yes, 0 no, null does not matter. The rows never overlap. Limits are the company's own rules. */
  var TABLES = [
    { co: 'Lakeview Concrete Forming', title: 'Outdoor pour', c: [
      ['Footing inspection passed', 'The footing inspection passed this morning.', 'The footing inspection has not happened yet.'],
      ['Pump booked and confirmed', 'The pump company has confirmed the pump for the pour.', 'The pump is booked, but the pump company has not confirmed it.'],
      ['Overnight low at or above 5 °C', 'The forecast low tonight is {v} °C.', 'The forecast low tonight is {v} °C.', [5, 12], [-4, 4]],
      ['Rain expected during the pour', 'Rain is forecast during the pour.', 'No rain is forecast.']],
      rows: [[[0, null, null, null], 'Do not pour. Book the inspection.'], [[1, 0, null, null], 'Do not pour. Confirm the pump.'],
        [[1, 1, 0, null], 'Pour only with the cold-weather plan the supervisor has approved.'], [[1, 1, 1, 1], 'Pour, with tarps and the finishers’ rain plan ready.'], [[1, 1, 1, 0], 'Pour as planned.']] },
    { co: 'Stonebridge Builders', title: 'Crane lift', c: [
      ['Lift plan reviewed with the crew', 'The operator has gone over the lift plan with the crew.', 'Nobody has gone over the lift plan with the crew yet.'],
      ['Wind gusts below 40 km/h', 'Gusts are {v} km/h.', 'Gusts are {v} km/h.', [10, 35], [45, 70]],
      ['Area under the load barricaded', 'The area under the load is barricaded.', 'The barricades are still on the truck.']],
      rows: [[[0, null, null], 'Stop. Go over the lift plan with the crew first.'], [[1, 0, null], 'Wait. Check the wind again in 30 minutes.'],
        [[1, 1, 0], 'Put up the barricades, then make the lift.'], [[1, 1, 1], 'Make the lift.']] },
    { co: 'Quorvale Mechanical', title: 'Hot work outside the shop', c: [
      ['Signed hot work permit', 'The hot work permit is signed.', 'The hot work permit is not signed yet.'],
      ['Anything that can burn moved or covered', 'Everything that can burn has been moved away or covered.', 'There are cardboard boxes stacked beside the work.'],
      ['Fire watch person assigned', 'A fire watch person has been named for the job.', 'Nobody has been named as fire watch.'],
      ['Fire extinguisher at the work', 'A fire extinguisher is at the work.', 'The nearest fire extinguisher is in the truck.']],
      rows: [[[0, null, null, null], 'Do not start. Get the permit signed.'], [[1, 0, null, null], 'Do not start. Move or cover anything that can burn.'],
        [[1, 1, 0, null], 'Do not start. Name a fire watch person.'], [[1, 1, 1, 0], 'Do not start. Bring a fire extinguisher to the work.'], [[1, 1, 1, 1], 'Start the hot work.']] },
    { co: 'Coastline Steel Works', title: 'Working alone in the shop', c: [
      ['Working alone', 'You are the only person in the shop.', 'Two other welders are in the shop with you.'],
      ['Task is on the company’s high-risk list', 'The task is on the company’s high-risk list.', 'The task is not on the company’s high-risk list.'],
      ['Checked in with the office in the last 2 hours', 'You checked in with the office {v} minutes ago.', 'Your last check-in was {v} hours ago.', [15, 90], [3, 5]]],
      rows: [[[0, null, null], 'Work as normal. No extra check-in is needed.'], [[1, 1, null], 'Do not start. Get a second worker.'],
        [[1, 0, 1], 'Keep working. Check in again within 2 hours.'], [[1, 0, 0], 'Call the office now to check in.']] },
    { co: 'Northshore Pipe and Steel', title: 'Pressure test of new piping', c: [
      ['Test gauge in date', 'The test gauge was checked last month and is in date.', 'The test gauge is past its check date.'],
      ['New piping isolated from the live system', 'The valves to the live system are closed and tagged.', 'The valve to the live system is still open.'],
      ['Area clear and signs posted', 'The area is clear and the test signs are up.', 'Another trade is working beside the piping.']],
      rows: [[[0, null, null], 'Do not test. Swap in a gauge that is in date.'], [[1, 0, null], 'Do not test. Close and tag the valves to the live system.'],
        [[1, 1, 0], 'Do not test. Clear the area and post the signs.'], [[1, 1, 1], 'Start the pressure test.']] }
  ];
  function yn(v) { return v === 1 ? 'Yes' : v === 0 ? 'No' : '–'; }
  /* Short column heads, so the table fits a phone. */
  var CSHORT = {
    'Footing inspection passed': 'Inspection passed',
    'Pump booked and confirmed': 'Pump confirmed',
    'Overnight low at or above 5 °C': 'Low 5 °C or more',
    'Rain expected during the pour': 'Rain expected',
    'Lift plan reviewed with the crew': 'Plan gone over',
    'Wind gusts below 40 km/h': 'Gusts under 40 km/h',
    'Area under the load barricaded': 'Area barricaded',
    'Signed hot work permit': 'Permit signed',
    'Anything that can burn moved or covered': 'Things that burn moved',
    'Fire watch person assigned': 'Fire watch named',
    'Fire extinguisher at the work': 'Extinguisher at the work',
    'Working alone': 'Alone',
    'Task is on the company’s high-risk list': 'High-risk task',
    'Checked in with the office in the last 2 hours': 'Checked in within 2 h',
    'Test gauge in date': 'Gauge in date',
    'New piping isolated from the live system': 'Piping isolated',
    'Area clear and signs posted': 'Area clear, signs up'
  };
  function chead(c) { return CSHORT[c[0]] || c[0]; }
  function sentence(R, c, v) {
    var s = v ? c[1] : c[2];
    if (s.indexOf('{v}') >= 0) { var r = v ? c[3] : c[4], n = R.int(r[0], r[1]); s = s.replace('{v}', n < 0 ? '−' + (-n) : String(n)); }
    return s;
  }
  P.register({
    id: 'writing-decision-table-lookup',
    skill: 'writing',
    title: 'Read a decision table',
    level: 1,
    levels: [1, 2],
    make: function (R, level) {
      var pool = TABLES.filter(function (t) { return level > 1 || t.c.length === 3; }), T = R.pick(pool);
      var sit = T.c.map(function () { return R.chance(0.65) ? 1 : 0; });
      if (level > 1 && R.chance(0.6)) {
        sit = T.c.map(function () { return 1; });
        sit[R.int(1, T.c.length - 1)] = R.chance(0.5) ? 0 : 1;
      }
      var ans = -1;
      T.rows.forEach(function (row, r) { if (row[0].every(function (v, k) { return v === null || v === sit[k]; })) ans = r; });
      var fb = [];
      T.rows.forEach(function (row, r) {
        if (r === ans) return;
        var k = row[0].findIndex(function (v, kk) { return v !== null && v !== sit[kk]; });
        fb.push({ choice: r, hint: 'Look again at “' + chead(T.c[k]) + '”. In this case it is ' + yn(sit[k]) + ', so row ' + (r + 1) + ' does not match.' });
      });
      var head = ['Row'].concat(T.c.map(chead)).concat(['What to do']);
      var rows = T.rows.map(function (row, r) { return [String(r + 1)].concat(row[0].map(yn)).concat([esc(row[1])]); });
      return {
        type: 'choice',
        prompt: '<p>' + T.co + ' (fictional) uses this decision table: <b>' + T.title + '</b>. The limits are this company’s own rules. A dash means that condition does not matter on that row.</p>' +
          U.table(head, rows) + '<p><b>Today:</b> ' + T.c.map(function (c, k) { return esc(sentence(R, c, sit[k])); }).join(' ') + '</p>',
        legend: 'What does the crew do?',
        options: T.rows.map(function (row) { return row[1]; }),
        shuffle: true,
        answer: ans,
        steps: T.c.map(function (c, k) { return [chead(c), yn(sit[k])]; }).concat([['Matching row', 'Row ' + (ans + 1) + ': ' + T.rows[ans][1]]]),
        answerText: 'Row ' + (ans + 1) + '. ' + T.rows[ans][1],
        feedback: fb
      };
    }
  });

  /* ---------------- write for the reader ---------------- */
  /* s: the index of the safety step in both versions. long: for a first-week helper. short: a checklist for an experienced hand. */
  var PROCS = [
    { title: 'Change a chop saw blade', trade: 'carpentry', s: 0,
      long: ['Unplug the saw. Do not just switch it off. A switched-off saw can be bumped on.', 'Press the arbor lock button and hold it in, so the blade cannot turn.', 'Loosen the arbor bolt with the blade wrench, the way the saw’s manual shows.', 'Lift the guard and take off the outer washer and the old blade.', 'Fit the new blade with its teeth pointing the same way as the arrow on the guard.', 'Refit the washer, tighten the bolt, lower the guard and plug the saw back in.'],
      short: ['Unplug the saw.', 'Lock the arbor, remove the bolt, washer and old blade.', 'Fit the new blade, teeth with the guard arrow.', 'Refit the washer and bolt, tighten, lower the guard.', 'Plug in.'] },
    { title: 'Change a grinder disc', trade: 'fabrication', s: 0,
      long: ['Unplug the grinder. Do not just switch it off.', 'Check that the new disc is rated for at least the speed on the grinder’s label. If it is not, do not use it.', 'Press the spindle lock and hold it in.', 'Loosen the flange nut with the pin wrench and take off the old disc.', 'Fit the new disc and tighten the flange nut.', 'Check that the guard is between you and the disc, then plug the grinder in.'],
      short: ['Unplug the grinder.', 'Check the disc speed rating against the grinder label.', 'Lock the spindle, remove the nut and old disc.', 'Fit the new disc, tighten the nut.', 'Check the guard, plug in.'] },
    { title: 'Replace a receptacle', trade: 'electrical', s: 0,
      long: ['Turn off the breaker for the circuit, put your lock and tag on it, and prove the receptacle is dead with a tester that you have checked on a live outlet.', 'Take off the cover plate and unscrew the receptacle from the box.', 'Note which wire goes on which screw, then take the wires off.', 'Connect the wires to the new receptacle the same way.', 'Fold the wires into the box and screw the receptacle and cover plate on.', 'Remove your lock and tag, turn the breaker on and test the receptacle.'],
      short: ['Lock out the breaker and prove the receptacle dead.', 'Remove the plate and the old receptacle.', 'Move the wires to the new receptacle, same screws.', 'Fit the receptacle and plate.', 'Remove your lock, power up, test.'] },
    { title: 'Replace a valve on a water line', trade: 'piping', s: 0,
      long: ['Close the valves on both sides of the old valve and open the drain until the gauge reads zero.', 'Put a bucket under the old valve and wrap a rag around the joints.', 'Loosen the unions on both sides of the old valve and take it out.', 'Clean the threads and put new thread sealant on them.', 'Fit the new valve with its flow arrow pointing the way the water flows, and tighten the unions.', 'Close the drain, open the valves slowly and check every joint for leaks.'],
      short: ['Isolate both sides and drain to zero.', 'Remove the old valve.', 'Clean the threads, apply sealant.', 'Fit the new valve, arrow with the flow.', 'Close the drain, open slowly, check for leaks.'] },
    { title: 'Clear a jam on a conveyor', trade: 'millwright', s: 0,
      long: ['Press stop, lock out the conveyor at its disconnect with your own lock and tag, and press start to prove it will not run.', 'Take off the guard over the jammed section with the tool it needs.', 'Pull out the jammed boxes by hand. Do not reach past the rollers.', 'Check the belt and rollers for damage and write down anything you find.', 'Put the guard back on and tighten every fastener.', 'Remove your lock and tag, warn the crew and restart the conveyor.'],
      short: ['Stop, lock out and try start.', 'Remove the guard.', 'Clear the jam.', 'Check the belt and rollers.', 'Refit the guard.', 'Remove your lock, warn the crew, restart.'] },
    { title: 'Change a MIG contact tip', trade: 'welding', s: 0,
      long: ['Turn off the welder at its switch and let the gun cool before you touch the nozzle.', 'Pull off the nozzle by twisting it.', 'Unscrew the old contact tip with welding pliers.', 'Check that the new tip is the right size for the wire on the spool.', 'Screw in the new tip snug, but not tight, and push the nozzle back on.', 'Turn the welder on and run a short test bead on scrap.'],
      short: ['Welder off, let the gun cool.', 'Remove the nozzle and old tip.', 'Check the tip size against the wire.', 'Fit the new tip and nozzle.', 'Power on, test bead on scrap.'] }
  ];
  var READERS = [
    { who: 'a first-week helper who has never done this job', want: 0 },
    { who: 'a third-year apprentice who has done this job many times', want: 2 }
  ];
  function listHtml(steps) { return '<ol>' + steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>'; }
  P.register({
    id: 'writing-procedure-for-the-reader',
    skill: 'writing',
    title: 'Write for the reader',
    level: 2,
    levels: [2],
    make: function (R) {
      var p = R.pick(PROCS), rd = R.pick(READERS);
      var drop = function (a) { return a.filter(function (_, i) { return i !== p.s; }); };
      /* kinds: 0 detailed and safe, 1 detailed without the safety step, 2 checklist and safe, 3 checklist without the safety step */
      var vers = [p.long, drop(p.long), p.short, drop(p.short)];
      var order = R.shuffle([0, 1, 2, 3]), ans = order.indexOf(rd.want);
      var safe = p.long[p.s];
      var why = [
        rd.want === 0 ? '' : 'This version is safe, but a third-year apprentice who has done the job many times works faster from the checklist. Save the detail for a newer reader.',
        'This version drops the safety step ' + q(safe) + '. Every version needs it, before the action it controls.',
        rd.want === 2 ? '' : 'A first-week helper has never done this job. The checklist leaves out the how and the why a new helper needs.',
        'This version is a checklist, and it also drops the safety step ' + q(safe) + '.'
      ];
      var fb = [];
      order.forEach(function (kind, i) { if (i !== ans) fb.push({ choice: i, hint: why[kind] }); });
      return {
        type: 'choice',
        prompt: '<p>A lead hand has four versions of the procedure <b>' + lower1(p.title) + '</b> (' + p.trade + '). The reader is <b>' + rd.who + '</b>.</p>' +
          order.map(function (kind, i) { return '<p><b>Version ' + (i + 1) + '</b></p>' + listHtml(vers[kind]); }).join(''),
        legend: 'Which version should this reader get?',
        options: order.map(function (_, i) { return 'Version ' + (i + 1); }),
        shuffle: false,
        answer: ans,
        steps: [['Reader', rd.want === 0 ? 'New to the job: give the detailed version.' : 'Has done the job many times: give the checklist.'],
          ['Safety step', q(safe) + ' must be there, before the action it controls.'],
          ['Answer', 'Version ' + (ans + 1) + ' is the ' + (rd.want === 0 ? 'detailed version' : 'checklist') + ' that keeps the safety step first.']],
        answerText: 'Version ' + (ans + 1) + ': the ' + (rd.want === 0 ? 'detailed version' : 'checklist') + ' that keeps the safety step first.',
        feedback: fb
      };
    }
  });

  /* [change, tags]. A note with a tag is only paired with a change that has that tag: plumb (the plumber prices it), elec (the
     electrician prices it), struct (a beam or header is involved), lease (work inside a leased unit). */
  var CHG = [['Add a second set of deck stairs', []], ['Cedar fascia in place of painted fascia', []], ['Move the partition 300 mm north', ['lease']], ['Add 4 receptacles in the meeting room', ['elec', 'lease']], ['Change the overhead door to the side wall', ['struct']], ['Add a window to the north wall', ['struct']], ['Paint the guard a different colour from the spec', []], ['Add a floor drain in the garage', ['plumb']], ['Upgrade the shelving to a heavier rack', []], ['Add a hose bib on the back wall', ['plumb']], ['Extend the handrail to the landing', []], ['Add blocking for wall cabinets', []]];
  /* ---------------- the life of a change ---------------- */
  var LIFE = [
    'Write the change request: what, where, why.',
    'Check the details with the person who asked.',
    'Price the impact: cost and days.',
    'Get the decision signed by the person who can approve.',
    'Add the amount to the budget and the weekly planned spend.',
    'Build the change.',
    'Check what was built against the approved request.',
    'Update the drawings, the WBS and the estimate to match the checked work.',
    'Mark the change Closed in the change log.'
  ];
  /* Other wordings of the same nine steps, for the order form, so New numbers gives a fresh set. Same order, same meaning. */
  var LIFE2 = [
    'Write up the change: what it is, where it goes and why.',
    'Go over the details with the person who asked for the change.',
    'Work out what the change costs and how many days it adds.',
    'Get the signature of the person who can approve the change.',
    'Put the change amount in the budget and in that week’s planned spend.',
    'Build the change on site.',
    'Check the built change against the signed request.',
    'Mark up the drawings, the WBS and the estimate to match the checked work.',
    'Change the status to Closed in the change log, with the date.'
  ];
  var LIFEWHY = [
    '',
    'it needs a written request to check',
    'you cannot price it until the details are agreed',
    'nobody can approve a change that has no price and no days',
    'the budget changes only after the change is approved',
    'no signature and no budget line, no start',
    'there is nothing to check until it is built',
    'the records show what was really built, so the check comes first',
    'a change is closed only when it is built, checked and in the records'
  ];
  var NOTLIFE = ['Start the work on a verbal yes.', 'Bill the owner before the price is agreed.', 'Erase a rejected request from the change log.', 'Let the person who asked sign the approval, even if they cannot approve.'];
  var NOTWHY = ['A verbal yes is not an approval. No signature, no start.', 'The price is agreed and signed first. Then it can be billed.', 'Never erase a request. Mark it Rejected and keep it in the log.', 'Only the person named in the contract, or the person your boss names, can approve a change.'];
  P.register({
    id: 'writing-change-close-order',
    skill: 'writing',
    title: 'The life of a change',
    level: 2,
    levels: [2],
    forms: ['order', 'choice'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = R.chance(0.7) ? 'order' : 'choice';
      if (form === 'choice') {
        var real = R.sample(LIFE.map(function (_, k) { return k; }), 3), bad = R.int(0, NOTLIFE.length - 1);
        var cards = R.shuffle(real.map(function (k) { return { t: LIFE[k], k: k }; }).concat([{ t: NOTLIFE[bad], k: -1 }]));
        var ans = cards.findIndex(function (c) { return c.k < 0; }), fb = [];
        cards.forEach(function (c, i) { if (c.k >= 0) fb.push({ choice: i, hint: q(c.t) + ' is a real step: step ' + (c.k + 1) + ' of 9 in the life of a change.' }); });
        return {
          type: 'choice',
          prompt: '<p>Three of these cards are steps in the life of a change, from the request to closing it in the change log. One card does not belong.</p>',
          legend: 'Which card does not belong?',
          options: cards.map(function (c) { return c.t; }),
          answer: ans,
          steps: [['Does not belong', NOTLIFE[bad]], ['Why', NOTWHY[bad]]],
          answerText: q(NOTLIFE[bad]) + '. ' + NOTWHY[bad],
          feedback: fb
        };
      }
      var n = R.int(7, 9), idx = R.sample(LIFE.map(function (_, k) { return k; }), n).sort(function (a, b) { return a - b; });
      var items = idx.map(function (k) { return R.chance(0.5) ? LIFE2[k] : LIFE[k]; }), fb2 = [];
      for (var k = 0; k + 1 < idx.length; k++) fb2.push({ pair: [k, k + 1], hint: q(items[k + 1]) + ' came too early: ' + LIFEWHY[idx[k + 1]] + '.' });
      return {
        type: 'order',
        prompt: '<p>A change on a job runs from the request to closing it in the change log. The change: <b>' + esc(lower1(R.pick(CHG)[0])) + '</b>. Put these steps in order, first to last.</p>',
        legend: 'Put the steps in order. Use the arrow buttons to move a step up or down.',
        items: items,
        steps: items.map(function (t, i) { return ['Step ' + (i + 1), t]; }),
        answerText: items.join(' Then: '),
        feedback: fb2
      };
    }
  });

  /* ---------------- change log status ---------------- */
  var STAT = ['Pending', 'Approved', 'Rejected', 'Closed'];
  var NOTES = [
    [['Waiting for the plumber’s price.', 'plumb'], ['Waiting for the electrician’s price.', 'elec'], 'Price sent to the owner on Monday. No answer yet.', 'Owner wants to think about it over the weekend.', ['Engineer has to check the header size before we can price it.', 'struct'], 'Sent to the project manager for signature.', 'Owner asked for a second price with cheaper material.'],
    ['Owner signed on Tuesday. Crew starts Thursday.', 'Project manager signed. Material ordered.', 'Signed and added to the budget. Work starts next week.', 'Approved and signed. Half built.', 'Signed by the owner. Not started yet.', 'Approved. Built, but not checked yet.'],
    ['Owner said no. Too expensive.', 'Project manager turned it down. Stay with the original drawings.', 'Owner decided not to go ahead.', ['Not approved. The lease does not allow it.', 'lease'], ['Rejected. The engineer says the header cannot be changed there.', 'struct'], 'Owner said no for now. Keep the original design.'],
    ['Built, checked against the request, drawings updated.', 'Done and checked. WBS and estimate updated. Log closed.', 'Built and checked by the lead hand. Records updated.', 'Checked against the signed request and the drawing. All records updated.', 'Built, inspected and marked up on the drawings. Nothing left to do.', 'Built and checked. Estimate line added. Closed.']
  ];
  var STATWHY = [
    'nobody has signed it yet, so it is still pending',
    'it is signed, but it is not yet built and checked, so it is approved, not closed',
    'the person who can approve said no, so it is rejected',
    'it is built, checked and in the records, so it is closed'
  ];
  P.register({
    id: 'writing-change-status',
    skill: 'writing',
    title: 'Give each change its status',
    level: 2,
    levels: [2],
    make: function (R) {
      var n = R.int(6, 10), st = R.shuffle([0, 1, 2, 3].concat(Array.apply(null, Array(n - 4)).map(function () { return R.int(0, 3); })));
      var descs = R.sample(CHG, n), usedNote = {}, cards = [];
      st.forEach(function (s, i) {
        var fits = NOTES[s].filter(function (x) { return typeof x === 'string' || descs[i][1].indexOf(x[1]) >= 0; }).map(function (x) { return typeof x === 'string' ? x : x[0]; });
        var note, t = 0; do { note = R.pick(fits); t++; } while (usedNote[note] && t < 30); usedNote[note] = 1;
        var cr = 'CR-' + (i + 1 < 10 ? '0' : '') + (i + 1);
        cards.push({ text: cr + ': ' + descs[i][0] + '. Note: ' + note, s: s, cr: cr });
      });
      var fb = [];
      cards.forEach(function (c, ci) { for (var b = 0; b < 4; b++) if (b !== c.s) fb.push({ card: ci, bucket: b, hint: c.cr + ': ' + STATWHY[c.s] + '.' + (c.s === 1 && b === 3 ? ' Approved is not closed until it is built and checked.' : '') }); });
      return {
        type: 'classify',
        prompt: '<p>Here are the notes from a change log on a fictional job. Give each change its status.</p>',
        legend: 'What is the status of each change?',
        cards: cards.map(function (c) { return c.text; }),
        buckets: STAT.slice(),
        answer: cards.map(function (c) { return c.s; }),
        steps: cards.map(function (c) { return [c.cr + ': ' + STAT[c.s], STATWHY[c.s].charAt(0).toUpperCase() + STATWHY[c.s].slice(1) + '.']; }),
        answerText: cards.map(function (c) { return c.cr + ' ' + STAT[c.s]; }).join(', ') + '.',
        feedback: fb
      };
    }
  });

  /* ---------------- change log numbers ---------------- */
  function iso(d) { return '10-' + (d < 10 ? '0' : '') + d; }
  P.register({
    id: 'writing-change-log-metrics',
    skill: 'writing',
    title: 'Work out the change log numbers',
    level: 2,
    levels: [2],
    forms: ['percent', 'days', 'value'],
    make: function (R, level, opts) {
      var form = (opts && opts.form) || R.pick(['percent', 'days', 'value']);
      var n = R.int(6, 12), st = R.shuffle(['Approved', 'Approved', 'Rejected', 'Pending'].concat(Array.apply(null, Array(n - 4)).map(function () { return R.pick(['Approved', 'Approved', 'Rejected', 'Pending']); })));
      var orig = R.step(48000, 250000, 1000);
      var log = st.map(function (s) {
        var raised = R.int(1, 20), dec = s === 'Pending' ? null : raised + R.int(1, 9);
        return { raised: raised, dec: dec, amt: R.step(200, 6000, 10), s: s };
      });
      log.sort(function (a, b) { return a.raised - b.raised; });
      log.forEach(function (r, i) { r.cr = 'CR-' + (i + 1 < 10 ? '0' : '') + (i + 1); });
      var decided = log.filter(function (r) { return r.s !== 'Pending'; }), appr = log.filter(function (r) { return r.s === 'Approved'; });
      var rej = log.filter(function (r) { return r.s === 'Rejected'; }), pend = log.filter(function (r) { return r.s === 'Pending'; });
      var sum = function (a, f) { return a.reduce(function (t, r) { return t + f(r); }, 0); };
      /* Only the columns each question needs, so the table fits a phone. */
      var tbl = form === 'days' ? U.table(['CR', 'Raised', 'Decided', 'Status'], log.map(function (r) { return [r.cr, iso(r.raised), r.dec ? iso(r.dec) : '', r.s]; })) + '<p>All dates are in October 2026, written month-day.</p>'
        : U.table(['CR', 'Amount', 'Status'], log.map(function (r) { return [r.cr, '$' + U.fmt(r.amt, 0), r.s]; }));
      var base = '<p>Here are the columns you need from the change log for a fictional job. The original contract value is ' + U.money(orig) + '.</p>' + tbl;
      var item;
      if (form === 'percent') {
        var pct = appr.length / decided.length * 100;
        item = { prompt: base + '<p>What percent of the <b>decided</b> requests were approved? Round to 1 decimal place.</p>', answer: U.clean(pct), dp: 1, tol: 0.1, unit: '%', units: ['%'],
          steps: [['Decided requests', decided.length + ' (Approved or Rejected. Pending is not decided.)'], ['Approved', String(appr.length)], ['Percent', appr.length + ' ÷ ' + decided.length + ' × 100 = ' + U.trim(pct, 1) + '%']],
          feedback: [{ value: U.clean(appr.length / log.length * 100), hint: 'You divided by every request. Pending requests are not decided yet, so leave them out of the base.' },
            { value: U.clean(rej.length / decided.length * 100), hint: 'That is the percent rejected. Count the approved requests.' }] };
      } else if (form === 'days') {
        var days = sum(decided, function (r) { return r.dec - r.raised; }), avg = days / decided.length;
        var aDays = sum(appr, function (r) { return r.dec - r.raised; }) / appr.length;
        item = { prompt: base + '<p>What is the average number of days from raised to decided, for the <b>decided</b> requests? Round to 1 decimal place.</p>', answer: U.clean(avg), dp: 1, tol: 0.1, unit: 'days', units: ['days'],
          steps: [['Days for each decided request', decided.map(function (r) { return r.cr + ' ' + (r.dec - r.raised); }).join(', ')], ['Total', decided.map(function (r) { return r.dec - r.raised; }).join(' + ') + ' = ' + days], ['Average', days + ' ÷ ' + decided.length + ' = ' + U.trim(avg, 1) + ' days']],
          feedback: [{ value: U.clean(aDays), hint: 'You averaged only the approved requests. Rejected requests were decided too, so count them.' },
            { value: days, hint: 'That is the total. Divide by the number of decided requests to get the average.' }] };
      } else {
        var va = sum(appr, function (r) { return r.amt; }), vp = sum(pend, function (r) { return r.amt; }), vr = sum(rej, function (r) { return r.amt; });
        item = { prompt: base + '<p>What is the contract value now?</p>', answer: orig + va, dp: 0, tol: 1, unit: '$', units: ['$'],
          steps: [['Approved amounts', appr.map(function (r) { return U.money(r.amt); }).join(' + ') + ' = ' + U.money(va)], ['New contract value', U.money(orig) + ' + ' + U.money(va) + ' = ' + U.money(orig + va)]],
          feedback: [{ value: orig + va + vp, hint: 'You added the pending amounts. Only approved changes change the contract value.' },
            { value: orig + va + vr, hint: 'You added the rejected amounts. A rejected change does not change the contract value.' },
            { value: orig + va + vp + vr, hint: 'You added every amount. Only approved changes count.' }] };
      }
      item.type = 'number';
      item.label = form === 'percent' ? 'Percent approved' : form === 'days' ? 'Average days' : 'Contract value';
      item.answerText = form === 'value' ? U.money(item.answer) : U.trim(item.answer, 1) + (form === 'percent' ? '%' : ' days');
      return item;
    }
  });

  /* ---------------- check an AI meeting summary ---------------- */
  /* November 2026. Decisions: { f(day) or text }. Actions: { o: owner index, task, due }. fake: decisions nobody made. */
  var MEETS = [
    { name: 'Weekly coordination, Unit 104 fit-out, Brightwater Plaza', day: 23, people: ['Leo Brandt', 'Tasha Bell', 'Mina Cho', 'Kofi Mensah'], items: [
      { f: function (d) { return 'Taping starts in Room 104 on ' + d + '.'; }, day: 24 },
      { o: 3, task: 'finish boarding Room 106', due: 25 },
      { o: 2, task: 'install the lights in Room 104', due: 27 },
      { o: 0, task: 'send the paint colours to the tenant', due: 24 },
      { f: function (d) { return 'The ceiling grid goes up in Room 105 on ' + d + '.'; }, day: 26 },
      { o: 1, task: 'remove the framing scrap bin', due: 24 },
      { f: function (d) { return 'The final walk-through is on ' + d + '.'; }, day: 30 }],
      fake: ['The team agreed to work on Saturday, November 28.', 'The team agreed to move the garbage bin to the back lane.'] },
    { name: 'Job start meeting, backyard deck, Riverbend Decks', day: 3, people: ['Jesse Paul', 'Carla Moon', 'Devin Ross', 'Aisha Khan'], items: [
      { f: function (d) { return 'The footings are poured on ' + d + '.'; }, day: 5 },
      { o: 2, task: 'book the footing inspection', due: 4 },
      { o: 1, task: 'order the joist hangers', due: 4 },
      { f: function (d) { return 'Framing starts on ' + d + '.'; }, day: 9 },
      { o: 3, task: 'confirm the lumber delivery', due: 6 },
      { o: 0, task: 'call the owner about where the stairs go', due: 3 }],
      fake: ['The team agreed to switch to cedar decking.', 'The owner agreed to pay for a second set of stairs.'] },
    { name: 'Shop meeting, Coastline Steel Works', day: 9, people: ['Owen Clarke', 'Priya Das', 'Leon Ward', 'Sofia Ruiz'], items: [
      { f: function (d) { return 'The stair guard order ships on ' + d + '.'; }, day: 13 },
      { o: 1, task: 'cut the guard posts', due: 10 },
      { o: 2, task: 'weld the guard panels', due: 12 },
      { o: 3, task: 'book the galvanizer', due: 9 },
      { f: function (d) { return 'Bay 3 is closed for the crane inspection on ' + d + '.'; }, day: 12 },
      { o: 0, task: 'send the shop drawings for sign-off', due: 10 }],
      fake: ['The team agreed to buy a new plasma table.', 'The team agreed to start a night shift next week.'] },
    { name: 'Pump changeout coordination, Quorvale Mechanical', day: 18, people: ['Hana Sato', 'Ravi Mehta', 'Ben Fisher', 'Leah Wong'], items: [
      { f: function (d) { return 'The plant shuts down line 2 on ' + d + '.'; }, day: 21 },
      { o: 1, task: 'confirm the new pump delivery', due: 19 },
      { o: 2, task: 'build the pump base', due: 20 },
      { o: 3, task: 'write the lockout plan', due: 19 },
      { f: function (d) { return 'Start-up is on ' + d + '.'; }, day: 23 },
      { o: 0, task: 'book the crane for the lift', due: 19 },
      { o: 2, task: 'bring the laser alignment kit', due: 21 }],
      fake: ['The team agreed to replace both pumps.', 'The plant agreed to pay for overtime.'] },
    { name: 'Pour planning, Lakeview Concrete Forming', day: 5, people: ['Dale Brooks', 'Nina Patel', 'Sam Lee', 'Jo Martin'], items: [
      { f: function (d) { return 'The slab pour is on ' + d + '.'; }, day: 10 },
      { o: 1, task: 'book the pump truck', due: 6 },
      { o: 2, task: 'order the rebar chairs', due: 6 },
      { o: 3, task: 'call the inspector for the rebar inspection', due: 9 },
      { f: function () { return 'The finishers start at 7:30 am on pour day.'; }, day: null },
      { o: 0, task: 'send the neighbours a notice', due: 6 }],
      fake: ['The team agreed to pour on a Saturday.', 'The team agreed to switch to a ready-mix supplier across town.'] }
  ];
  function nov(d) { return dtext(ymd(2026, 11, d)); }
  function shiftDay(R, d) { var n, t = 0; do { n = d + (R.chance(0.5) ? 1 : -1) * R.int(1, 7); t++; } while ((n < 1 || n > 30 || n === d) && t < 40); return (n < 1 || n > 30 || n === d) ? (d < 24 ? d + 7 : d - 7) : n; }
  function sumLine(M, it, owner, day) {
    if (it.f) return it.f(day == null ? null : nov(day));
    return M.people[owner] + ' will ' + it.task + ' by ' + nov(day) + '.';
  }
  function notesHtml(M) {
    var dec = M.items.filter(function (it) { return it.f; }), act = M.items.filter(function (it) { return !it.f; });
    return '<p><b>Your notes: ' + esc(M.name) + ', ' + nov(M.day) + '</b></p><p><b>Decisions</b></p><ol>' + dec.map(function (it) { return '<li>' + esc(it.f(it.day == null ? null : nov(it.day))) + '</li>'; }).join('') + '</ol>' +
      U.table(['Action', 'Owner', 'Due'], act.map(function (it) { return [esc(it.task.charAt(0).toUpperCase() + it.task.slice(1)), esc(M.people[it.o]), nov(it.due)]; }));
  }
  var AIB = ['Correct', 'Wrong owner', 'Wrong date', 'Nobody decided this'];
  var AIWHY = [
    'it matches your notes: the same owner, the same date, and it was decided',
    'the owner in the summary is not the person who took the job in your notes',
    'the date in the summary is not the date in your notes',
    'it is not in your notes at all. Nobody made that decision'
  ];
  function aiClassify(R) {
    var M = R.pick(MEETS), nerr = R.int(2, 3);
    var acts = [], dated = [];
    M.items.forEach(function (it, i) { if (!it.f) acts.push(i); if (it.f ? it.day != null : true) dated.push(i); });
    var kinds = [], errAt = {};
    for (var e = 0; e < nerr; e++) kinds.push(e === 0 ? 1 : e === 1 ? 2 : R.int(1, 3));
    kinds = R.shuffle(kinds);
    var fakeCount = 0;
    kinds.forEach(function (k) {
      if (k === 3) { fakeCount++; return; }
      var pool = (k === 1 ? acts : dated).filter(function (i) { return errAt[i] == null; });
      if (pool.length) errAt[R.pick(pool)] = k; else fakeCount++;
    });
    var lines = M.items.map(function (it, i) {
      var k = errAt[i] || 0, owner = it.o, day = it.f ? it.day : it.due;
      if (k === 1) owner = R.pick([0, 1, 2, 3].filter(function (o) { return o !== it.o; }));
      if (k === 2) day = shiftDay(R, day);
      return { text: sumLine(M, it, owner, day), k: k };
    });
    R.sample(M.fake, Math.min(fakeCount, M.fake.length)).forEach(function (f) { lines.splice(R.int(0, lines.length), 0, { text: f, k: 3 }); });
    var fb = [];
    lines.forEach(function (l, ci) { for (var b = 0; b < 4; b++) if (b !== l.k) fb.push({ card: ci, bucket: b, hint: q(l.text) + ': ' + AIWHY[l.k] + '.' }); });
    return {
      type: 'classify',
      prompt: notesHtml(M) + '<p>An AI tool wrote a summary of the same meeting. Check each line of the summary against your notes.</p>',
      legend: 'Is each summary line right? If not, what is wrong?',
      cards: lines.map(function (l) { return l.text; }),
      buckets: AIB.slice(),
      answer: lines.map(function (l) { return l.k; }),
      steps: lines.map(function (l) { return [AIB[l.k], l.text]; }).concat([['Then', 'Check the other way too: go down your notes and make sure every decision and action is in the summary.']]),
      answerText: lines.map(function (l) { return q(l.text) + ' ' + AIB[l.k].toLowerCase(); }).join('. ') + '.',
      feedback: fb
    };
  }
  function aiChoice(R) {
    var M = R.pick(MEETS), acts = [];
    M.items.forEach(function (it, i) { if (!it.f) acts.push(i); });
    var gone = R.pick(acts), lines = [];
    M.items.forEach(function (it, i) { if (i !== gone) lines.push(sumLine(M, it, it.o, it.f ? it.day : it.due)); });
    if (R.chance(0.5)) lines.splice(R.int(0, lines.length), 0, R.pick(M.fake));
    var opts = acts.map(function (i) { var it = M.items[i]; return M.people[it.o] + ': ' + it.task + ', ' + nov(it.due); });
    var ans = acts.indexOf(gone), fb = [];
    acts.forEach(function (i, k) { if (i !== gone) fb.push({ choice: k, hint: q(opts[k]) + ' is in the summary. Check the summary against your list both ways: what is missing matters as much as what is wrong.' }); });
    return {
      type: 'choice',
      prompt: notesHtml(M) + '<p>An AI tool wrote this summary of the same meeting:</p><ol>' + lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ol>',
      legend: 'Which action item from your notes is missing from the summary?',
      options: opts,
      answer: ans,
      steps: [['Check the other way', 'Go down the action table in your notes and find each action in the summary.'], ['Missing', opts[ans]]],
      answerText: 'Missing: ' + opts[ans] + '.',
      feedback: fb
    };
  }
  P.register({
    id: 'writing-ai-summary-check',
    skill: 'writing',
    title: 'Check an AI meeting summary',
    level: 2,
    levels: [2],
    forms: ['classify', 'choice'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = R.chance(0.6) ? 'classify' : 'choice';
      return form === 'choice' ? aiChoice(R) : aiClassify(R);
    }
  });

  /* ---------------- which log ---------------- */
  var LOGS = ['Risk register', 'Issue log', 'Change log', 'Assumption log', 'Lessons learned'];
  var LOGNOTES = [
    ['If the crane is late, the trusses sit in the rain.', 'Rain next week could soak the drywall stored in the garage.', 'The steel supplier may run short of 2 in square tube next month.', 'If the inspector is booked up, the pour could slip a week.', 'The new apprentice could cut the stair stringers wrong.', 'A windy forecast could stop the roof work on Friday.', 'If the pump breaks during the pour, the slab could get a cold joint.', 'The tile might arrive in the wrong colour again.'],
    ['The back door does not lock.', 'The Room 106 header is 50 mm lower than the drawing.', 'The forklift has a flat tire this morning.', 'The bin truck could not get in yesterday because a car was parked in front of the bin.', 'Two of the delivered windows have cracked glass.', 'The site toilet was not emptied this week.', 'The east fence panel blew down overnight.', 'The new pump vibrates at start-up.'],
    ['The tenant wants two more outlets in the meeting room.', 'The owner wants cedar decking in place of pressure-treated.', 'The super asked us to move the partition 300 mm north.', 'The owner wants a second set of stairs.', 'The client asked us to finish a week earlier than the contract date.', 'The plant wants the guard painted a different colour from the spec.', 'The owner wants the garage door moved to the side wall.', 'The architect added a window to the north wall.'],
    ['Our price counts on the elevator being free for deliveries before 9:00 am.', 'We assume the stair is ready for anchors on day 12.', 'We are counting on 120 V power within 15 m of the work.', 'The schedule assumes the owner picks the tile by Friday.', 'We assume the soil is firm enough without extra digging.', 'Our crew count assumes two apprentices are back from school next week.', 'We are counting on access through the rear loading door.', 'The price assumes work is on day shift only.'],
    ['Next time, check the header heights before the framing inspection.', 'Next time, book the pump the week before.', 'Next job, order the tile two weeks earlier.', 'Next time, take photos of the vapour barrier before the drywall goes up.', 'On the next job, put the bin where trucks can reach it.', 'Next time, confirm the stair-ready date in writing.', 'Next time, label every pipe before the ceiling closes.', 'Next job, get the notice to neighbours out a week ahead.']
  ];
  var LOGWHY = [
    'it might happen, but it has not happened yet',
    'it has already happened and is not fixed yet',
    'someone wants to change the scope, the price or the time, so it starts as a change request',
    'it is something the price or the schedule counts on being true',
    'it is about what to do differently next time'
  ];
  P.register({
    id: 'writing-which-log',
    skill: 'writing',
    title: 'Which log does it go in?',
    level: 1,
    levels: [1, 2],
    make: function (R, level) {
      var nb = level === 1 ? 3 : 5, n = level === 1 ? 6 : 8;
      var ks = R.shuffle([0, 1, 2, 3, 4].slice(0, nb).concat(Array.apply(null, Array(n - nb)).map(function () { return R.int(0, nb - 1); })));
      var used = {}, cards = [];
      ks.forEach(function (k) { var t, c = 0; do { t = R.pick(LOGNOTES[k]); c++; } while (used[t] && c < 30); used[t] = 1; cards.push({ text: t, k: k }); });
      var fb = [];
      cards.forEach(function (c, ci) {
        for (var b = 0; b < nb; b++) if (b !== c.k) {
          var h = q(c.text) + ' goes in the ' + LOGS[c.k].toLowerCase() + ': ' + LOGWHY[c.k] + '.';
          if ((c.k === 0 && b === 1) || (c.k === 1 && b === 0)) h = 'Has it happened yet? ' + (c.k === 1 ? 'Yes: ' + q(c.text) + ' is happening now, so it goes in the issue log.' : 'No: ' + q(c.text) + ' might happen, so it goes in the risk register.');
          fb.push({ card: ci, bucket: b, hint: h });
        }
      });
      return {
        type: 'classify',
        prompt: '<p>A lead hand jotted these site notes. Each one belongs in one project record. When you are not sure if it is a risk or an issue, ask: “Has it happened yet?”</p>',
        legend: 'Which log does each note go in?',
        cards: cards.map(function (c) { return c.text; }),
        buckets: LOGS.slice(0, nb),
        answer: cards.map(function (c) { return c.k; }),
        steps: cards.map(function (c) { return [LOGS[c.k], c.text]; }),
        answerText: cards.map(function (c) { return q(c.text) + ': ' + LOGS[c.k].toLowerCase(); }).join('. ') + '.',
        feedback: fb
      };
    }
  });

  /* ================= Added November 2026 =================
     writing-email-build: sort the facts from a site conversation into one email, a separate message or leave out (form
       keep-cut), and put the parts of an email in order (form order) (lesson 06).
     writing-posting-required-or-asset: sort the lines of a job posting into required and nice to have (lesson 08).
     writing-report-part-match: match sentences from an incident report to the part they belong in (lesson 13).
     writing-vague-or-checkable, form action: could a trade start from this action line, or would they have to call (lesson 14).
     All companies, people, sites, dates, phone numbers and prices are fictional. */

  /* ---------------- from a conversation to one email ---------------- */
  /* Each talk: who wrote the email, to whom, about what, the email in seven parts, and the fact cards from the talk.
     inF: goes in this email. sepF: a real message on another topic. outF: chat, guesses or blame. */
  var TALKS = [
    { site: 'Kestrel Ridge Townhouses', talk: 'Lead hand Rosa Martin and superintendent Glen Hart', writer: 'Rosa', reader: 'her framing crew', topic: 'the Building C truss lift', need: 'to be ready for the truss lift',
      mail: ['Subject: Building C truss lift moved to Tuesday, crane at 7:30 am', 'Hi team,', 'The Building C roof truss lift has moved from Monday to Tuesday.', 'The crane sets up in the south lane at 7:30 am. Four of us work the top plates, and the rest land trusses on the ground.', 'If you cannot make it on Tuesday, call me by 3:00 pm Monday.', 'Thanks, everyone.', 'Rosa Martin, Lead Hand, 604-555-0147'],
      inF: ['The truss lift moved from Monday to Tuesday.', 'The crane sets up in the south lane at 7:30 am.', 'Keep the south lane clear of trucks on Tuesday.', 'Bring your fall protection harness and lanyard.', 'Four framers work the top plates. The rest land trusses on the ground.', 'If you cannot make it, call Rosa at 604-555-0147 by 3:00 pm Monday.'],
      sepF: ['The portable toilet service moved to Friday morning this week.', 'Time sheets for this week are due Friday at noon.'],
      outF: ['Glen thinks the crane company always shows up late.', 'Glen caught two fish on his weekend trip.', 'The crane operator used to work for another company.'] },
    { site: 'Riverbend Decks', talk: 'Foreman Jesse Paul and the office manager', writer: 'Jesse', reader: 'his deck crew', topic: 'the ramp job at 14 Salal Crescent', need: 'to start the ramp job',
      mail: ['Subject: Salal Crescent ramp starts Monday, meet at the yard at 7:00 am', 'Hi crew,', 'The ramp job at 14 Salal Crescent now starts on Monday, one day early.', 'Meet at the yard at 7:00 am to load the trailer. The lumber is on site under the blue tarp.', 'Text me by Friday at 3:00 pm to say you can make it.', 'Thank you,', 'Jesse Paul, Foreman, Riverbend Decks, 604-555-0122'],
      inF: ['The ramp job at 14 Salal Crescent starts Monday, not Tuesday.', 'Meet at the yard at 7:00 am to load the trailer.', 'The lumber is already on site, under the blue tarp.', 'Park on the street, not in the owner’s driveway.', 'Bring your own drill and a full set of bits.', 'If you are sick on Monday, text Jesse before 6:30 am so he can find someone for the ramp.'],
      sepF: ['The yard gate code changes next week.', 'Pay stubs are ready in the office.'],
      outF: ['Jesse finds the owner very chatty.', 'Jesse thinks the last crew built the old ramp badly.', 'The owner’s dog is called Biscuit.'] },
    { site: 'Fraser Bend Fabrication', talk: 'Shop manager Dale Okafor and lead hand Rena Thomas', writer: 'Dale', reader: 'the welders', topic: 'the Saturday shift', need: 'to work the Saturday shift',
      mail: ['Subject: Saturday shift, 7:00 am to 1:00 pm, to finish the stair order', 'Hi everyone,', 'We need three welders on Saturday, 7:00 am to 1:00 pm, to finish the stair order.', 'Use the side door. The shop pays Saturday hours as overtime.', 'Sign the sheet on the shop door by Thursday at 3:00 pm if you can come.', 'Thanks for helping out,', 'Dale Okafor, Shop Manager, Fraser Bend Fabrication, ext. 204'],
      inF: ['There is a Saturday shift this week to finish the stair order.', 'Saturday hours are 7:00 am to 1:00 pm.', 'Three welders are needed. Sign the sheet on the shop door if you can come.', 'The shop pays Saturday hours as overtime.', 'On Saturday, use the side door. The front office stays locked.', 'Bring your own lunch on Saturday. The lunchroom fridge is being cleaned.'],
      sepF: ['New safety glasses came in. Pick them up from the crib.', 'The parking lot gets repainted next Tuesday.'],
      outF: ['Dale thinks the customer changed the stair drawings too many times.', 'The forklift is Dale’s favourite machine in the shop.', 'Somebody left a coffee cup on the plasma table again.'] },
    { site: 'Granite Ridge Excavating', talk: 'Foreman Pat Nguyen and the dispatcher', writer: 'Pat', reader: 'the trench crew', topic: 'the move to the Heron Bay subdivision', need: 'to start the trench on Wednesday',
      mail: ['Subject: Excavator to Heron Bay lot 12 on Wednesday, meet there at 7:30 am', 'Hi all,', 'On Wednesday the excavator moves to lot 12 at the Heron Bay subdivision, to dig the water service trench.', 'The operator and two labourers meet at lot 12 at 7:30 am. Bring a shovel and a grade rod.', 'Reply by Tuesday at noon to say you got this.', 'Thanks,', 'Pat Nguyen, Foreman, Granite Ridge Excavating, 604-555-0175'],
      inF: ['The excavator moves to lot 12 at the Heron Bay subdivision on Wednesday.', 'The operator and two labourers meet at lot 12 at 7:30 am.', 'Lot 12 has no washroom yet. Use the one at lot 10.', 'The trench line is marked with stakes.', 'Bring a shovel and a grade rod.'],
      sepF: ['Time sheets are due Friday at noon.', 'The office is closed Friday afternoon.'],
      outF: ['Pat thinks the Heron Bay super is hard to work for.', 'The float truck driver is new this month.', 'It might rain, or it might not.'] },
    { site: 'Cedar Flats', talk: 'Site superintendent Ana Moreno and the drywall supplier', writer: 'Ana', reader: 'the boarding crew', topic: 'boarding Unit 3', need: 'to start boarding Unit 3',
      mail: ['Subject: Unit 3 boarding starts Tuesday at 7:30 am', 'Hello boarding crew,', 'Boarding in Unit 3 starts on Tuesday at 7:30 am.', 'The drywall arrives Monday and will be stacked flat on the second floor, against the north wall.', 'Tell me by Monday at noon who is coming on Tuesday.', 'Thank you,', 'Ana Moreno, Site Superintendent, Cedar Flats, 604-555-0138'],
      inF: ['The drywall for Unit 3 arrives Monday at 9:00 am.', 'The boarding crew starts in Unit 3 on Tuesday at 7:30 am.', 'The sheets go on the second floor, stacked flat against the north wall.', 'Bring your own screw guns. The site has extra batteries.', 'Tell Ana by Monday at noon who is coming.'],
      sepF: ['The site fence gets a new gate on Thursday.', 'The first aid kit moved to the trailer door.'],
      outF: ['Ana is tired of trades leaving coffee cups in the units.', 'The last drywall supplier was cheaper.', 'The owner of Unit 3 drives a red truck.'] },
    { site: 'Kelmorrow Supply', talk: 'Yard lead Kim Ortiz and the branch manager', writer: 'Kim', reader: 'the yard drivers', topic: 'Monday’s yard closure', need: 'to plan their pickups',
      mail: ['Subject: Yard closed Monday, pickups move to Tuesday from 7:00 am', 'Hi drivers,', 'The yard is closed to pickups all day Monday so the racks can be checked.', 'Monday pickups move to Tuesday, from 7:00 am. Use the south gate.', 'Call the front counter at 604-555-0190 by Friday to change a pickup time.', 'Thanks for your patience,', 'Kim Ortiz, Yard Lead, Kelmorrow Supply'],
      inF: ['The yard is closed to pickups all day Monday for the rack check.', 'Monday pickups move to Tuesday, starting at 7:00 am.', 'On Tuesday, use the south gate. The north gate stays shut.', 'Call the front counter at 604-555-0190 to change a pickup time.', 'Bring your pickup slips on Tuesday. Nothing leaves without one.'],
      sepF: ['The staff barbecue is Friday at noon.', 'New yard vests are in the lunchroom.'],
      outF: ['Kim thinks the racks should have been checked years ago.', 'A customer’s truck had a flat tire last week.', 'The front counter got a new coffee machine.'] }
  ];
  var MAILPART = ['Subject line', 'Greeting', 'Main point', 'Details', 'What I need and by when', 'Thanks', 'Name and contact'];
  var KEEP = ['In this email', 'Separate message', 'Leave out'];
  function keepHint(T, t, k, b) {
    if (k === 0) return b === 1 ? q(t) + ' is about ' + T.topic + ', so it belongs in this email.' : 'The reader needs ' + q(t) + ' ' + T.need + '. Keep it in the email.';
    if (k === 1) return b === 0 ? q(t) + ' is real news, but it is a different topic. Send it on its own, so replies do not get mixed up.' : 'People do need to know ' + q(t) + ', just not in this email. Send it as its own message.';
    return b === 0 ? 'Would ' + T.reader.replace(/^(her|his) /, 'the ') + ' need this ' + T.need + '? ' + q(t) + ' is chat, a guess or blame. Leave it out.' : 'Nobody needs ' + q(t) + ' to do their job. Leave it out of every message.';
  }
  function emailKeepCut(R) {
    var T = R.pick(TALKS), nIn = R.int(4, 5), nOut = R.int(1, 2);
    var cards = R.sample(T.inF, nIn).map(function (t) { return { t: t, k: 0 }; })
      .concat([{ t: R.pick(T.sepF), k: 1 }])
      .concat(R.sample(T.outF, nOut).map(function (t) { return { t: t, k: 2 }; }));
    cards = R.shuffle(cards);
    var fb = [];
    cards.forEach(function (c, ci) { for (var b = 0; b < 3; b++) if (b !== c.k) fb.push({ card: ci, bucket: b, hint: keepHint(T, c.t, c.k, b) }); });
    return {
      type: 'classify',
      level: 2,
      prompt: '<p>' + esc(T.talk) + ' talked about ' + esc(T.topic) + ' at ' + esc(T.site) + ' (fictional). ' + esc(T.writer) + ' is writing one email to ' + esc(T.reader) + ' about ' + esc(T.topic) + '. Here are the facts from the talk.</p>' +
        '<p>A fact goes <b>in this email</b> when the reader needs it ' + esc(T.need) + '. A fact on another topic that people still need goes in a <b>separate message</b>. Chat, guesses and blame are <b>left out</b>.</p>',
      legend: 'Where does each fact go?',
      cards: cards.map(function (c) { return c.t; }),
      buckets: KEEP.slice(),
      answer: cards.map(function (c) { return c.k; }),
      steps: cards.map(function (c) { return [KEEP[c.k], c.t]; }).concat([['Why', 'One topic per message. The email is only about ' + T.topic + '. Other news goes in its own message, and chat, guesses and blame stay out.']]),
      answerText: KEEP.map(function (bk, b) { var l = cards.filter(function (c) { return c.k === b; }).map(function (c) { return q(c.t); }); return bk + ': ' + l.join(', ') + '.'; }).join(' '),
      feedback: fb
    };
  }
  function emailOrder(R) {
    var T = R.pick(TALKS), items = T.mail.slice();
    var fb = [
      { pair: [0, 1], hint: 'The subject line comes first. It is what the reader sees in the inbox.' },
      { pair: [1, 2], hint: 'Open with the greeting, then give the point.' },
      { pair: [2, 3], hint: 'Lead with the point. The details come after the reader knows what the email is about.' },
      { pair: [2, 4], hint: 'Lead with the point. Say what is happening before you ask for anything.' },
      { pair: [3, 5], hint: 'The thanks comes after the details, just before your name.' },
      { pair: [4, 5], hint: 'The thanks comes after what you need, just before your name.' },
      { pair: [5, 6], hint: 'Your name and contact go last, under the thanks.' }
    ];
    return {
      type: 'order',
      level: 1,
      prompt: '<p>' + esc(T.writer) + ' wrote an email to ' + esc(T.reader) + ' about ' + esc(T.topic) + ' (' + esc(T.site) + ', fictional). The parts got mixed up. Put them in order, first to last.</p>',
      legend: 'Put the parts of the email in order. Use the arrow buttons to move a part up or down.',
      items: items,
      ranks: [0, 1, 2, 3, 3, 4, 5],
      steps: items.map(function (t, i) { return [MAILPART[i], t]; }),
      answerText: items.join(' Then: '),
      feedback: fb
    };
  }
  P.register({
    id: 'writing-email-build',
    skill: 'writing',
    title: 'Build an email from a site conversation',
    level: 1,
    levels: [1, 2],
    forms: ['keep-cut', 'order'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = level === 1 ? 'order' : 'keep-cut';
      return form === 'order' ? emailOrder(R) : emailKeepCut(R);
    }
  });

  /* ---------------- job posting: required or nice to have ---------------- */
  var POSTJOBS = [['Fraser Bend Fabrication', 'Shop helper'], ['Riverbend Decks', 'Deck builder’s helper'], ['Granite Ridge Excavating', 'Construction labourer'],
    ['Kelmorrow Supply', 'Yard worker'], ['Cedar Flats', 'Framing labourer'], ['Coastline Steel Works', 'Welder’s helper']];
  /* [item, plural, nice]: nice is 1 when a shop might list it as nice to have. The rest are always required. */
  var POSTITEMS = [['steel-toed boots', 1, 0], ['a valid driver’s licence', 0, 1], ['a first aid certificate', 0, 1], ['forklift experience', 0, 1],
    ['basic hand and power tool skills', 1, 0], ['the ability to read a tape measure', 0, 0], ['reliable attendance', 0, 0], ['your own way to get to the job site', 0, 1],
    ['experience on a construction site', 0, 1], ['a fall protection certificate', 0, 1], ['the ability to work Monday to Friday, 7:00 am to 3:30 pm', 0, 0],
    ['welding experience', 0, 1], ['your own basic hand tools', 1, 1], ['experience reading drawings', 0, 1], ['the ability to work some Saturdays', 0, 1]];
  function cap1(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  var REQT = [
    { cue: 'must', f: function (x) { return 'You must have ' + x[0] + '.'; } },
    { cue: 'required', f: function (x) { return cap1(x[0]) + (x[1] ? ' are' : ' is') + ' required.'; } },
    { cue: 'must have', f: function (x) { return 'Must have: ' + x[0] + '.'; } },
    { cue: 'you need', f: function (x) { return 'You need ' + x[0] + '.'; } }
  ];
  var NICET = [
    { cue: 'an asset', f: function (x) { return cap1(x[0]) + (x[1] ? ' are' : ' is') + ' an asset.'; } },
    { cue: 'preferred', f: function (x) { return cap1(x[0]) + (x[1] ? ' are' : ' is') + ' preferred.'; } },
    { cue: 'nice to have', f: function (x) { return 'Nice to have: ' + x[0] + '.'; } },
    { cue: 'a bonus', f: function (x) { return cap1(x[0]) + ' would be a bonus.'; } }
  ];
  var RQB = ['Required', 'Nice to have'];
  P.register({
    id: 'writing-posting-required-or-asset',
    skill: 'writing',
    title: 'Required or nice to have?',
    level: 2,
    levels: [2],
    make: function (R) {
      var J = R.pick(POSTJOBS), n = R.int(6, 8), nNice = R.int(2, n - 3);
      var niceItems = R.sample(POSTITEMS.filter(function (x) { return x[2]; }), nNice);
      var reqItems = R.sample(POSTITEMS.filter(function (x) { return niceItems.indexOf(x) < 0; }), n - nNice);
      var mixed = R.shuffle(niceItems.map(function (x) { return [x, 1]; }).concat(reqItems.map(function (x) { return [x, 0]; })));
      var items = mixed.map(function (m) { return m[0]; }), kinds = mixed.map(function (m) { return m[1]; });
      var prefDone = false;
      var cards = items.map(function (x, i) {
        var tp;
        if (kinds[i] === 1 && !prefDone) { tp = NICET[1]; prefDone = true; } else tp = R.pick(kinds[i] ? NICET : REQT);
        return { t: tp.f(x), k: kinds[i], cue: tp.cue };
      });
      var fb = cards.map(function (c, ci) {
        var h = c.k === 0 ? '“' + cap1(c.cue) + '” means you have to have it to get the job. ' + q(c.t) + ' is required.'
          : c.cue === 'preferred' ? '“Preferred” means the shop would like it, not that you must have it. ' + q(c.t) + ' is nice to have.'
          : '“' + cap1(c.cue) + '” means it would help you stand out, but you can get the job without it. ' + q(c.t) + ' is nice to have.';
        return { card: ci, bucket: 1 - c.k, hint: h };
      });
      return {
        type: 'classify',
        level: 2,
        prompt: '<p><b>' + esc(J[0]) + ': ' + esc(J[1]) + '</b> (fictional posting). Here are the lines from the “What you need” part of the posting.</p>' +
          '<p>Words such as <b>must</b>, <b>required</b> and <b>you need</b> mean the shop requires it. Words such as <b>an asset</b>, <b>preferred</b>, <b>nice to have</b> and <b>a bonus</b> mean it is nice to have.</p>',
        legend: 'Is each line required, or nice to have?',
        cards: cards.map(function (c) { return c.t; }),
        buckets: RQB.slice(),
        answer: cards.map(function (c) { return c.k; }),
        steps: cards.map(function (c) { return [RQB[c.k] + ' (“' + c.cue + '”)', c.t]; }).concat([['Then', 'Make sure your résumé proves every required line. Use your cover letter to point to a nice-to-have you can offer.']]),
        answerText: RQB.map(function (bk, b) { return bk + ': ' + cards.filter(function (c) { return c.k === b; }).map(function (c) { return q(c.t); }).join(', ') + '.'; }).join(' '),
        feedback: fb
      };
    }
  });

  /* ---------------- which part of a report ---------------- */
  /* Five fictional incident reports. For each part, two sentences: 0 summary, 1 finding, 2 conclusion, 3 recommendation, 4 not needed. */
  var RPARTS = ['Summary', 'Finding', 'Conclusion', 'Recommendation', 'Not needed'];
  var REPORTS = [
    { co: 'Fraser Bend Fabrication', what: 'a steel plate that slid off a cart in Bay 3', s: [
      ['A plate slid off a cart in Bay 3 on November 12, nobody was hurt, and we recommend side stops on every cart.', 'A falling plate missed a helper in Bay 3 because the cart had no side stops, and side stops will fix it.'],
      ['The cart in Bay 3 has no side stops on its top shelf.', 'The plate that fell is 150 mm wider than the cart.'],
      ['The plate slid because it was wider than the cart and nothing held it in place.', 'The causes were a plate too wide for the cart and the missing side stops.'],
      ['Dale Okafor will order side stops for all three carts by Friday, November 20.', 'Rena Thomas will mark the largest plate size on each cart by Monday, November 16.'],
      ['The helper should have watched where he was walking.', 'The cart was painted green last spring.']] },
    { co: 'Riverbend Decks', what: 'a ladder that slipped on a wet deck', s: [
      ['A ladder slipped on a wet deck on May 6, the worker stepped down unhurt, and we recommend a daily check of ladder feet.', 'Worn ladder feet slipped on wet boards on May 6, nobody was hurt, and the ladder is being replaced.'],
      ['Both rubber feet on the ladder were worn smooth.', 'The deck boards were wet from rain at 7:40 am.'],
      ['The ladder slipped because its worn feet could not grip the wet boards.', 'The cause was worn ladder feet on a wet surface.'],
      ['Jesse Paul will replace the worn ladder by Monday, May 10.', 'Each lead hand will check ladder feet at the start of every shift, starting May 7.'],
      ['This kind of thing always happens on our jobs.', 'The homeowner was very friendly.']] },
    { co: 'Granite Ridge Excavating', what: 'an excavator bucket that swung close to a labourer', s: [
      ['On June 3 the bucket swung within 1 m of a labourer at lot 12, nobody was hurt, and we recommend marking the swing area.', 'The swing area at lot 12 was not marked, the bucket came within 1 m of a labourer, and cones and tape will fix it.'],
      ['The labourer was 1 m from the bucket when it stopped.', 'No cones or tape marked the swing area on June 3.'],
      ['The near miss happened because the swing area was not marked.', 'The cause was an unmarked swing area, not one person’s mistake.'],
      ['Pat Nguyen will mark the swing area with cones and tape on every dig, starting June 4.', 'The office will add the swing area to the start-of-day talk by June 7.'],
      ['The operator is careless and should be sent home.', 'Lot 12 has a nice view of the river.']] },
    { co: 'Cedar Flats', what: 'a drywall stack that tipped over in Unit 3', s: [
      ['A drywall stack tipped over in Unit 3 on October 8, it missed a worker by 2 m, and we recommend stacking sheets flat.', 'Drywall stored on edge fell over in Unit 3, nobody was hurt, and all drywall will now be stacked flat.'],
      ['The sheets were stacked on edge against a stud wall.', 'The stack that fell held 30 sheets.'],
      ['The stack tipped because the sheets stood on edge with nothing holding them.', 'The cause was how the sheets were stored: on edge and not braced.'],
      ['Ana Moreno will tell every crew in writing to stack drywall flat, by October 9.', 'Ana Moreno will ask the supplier to deliver drywall flat on pallets, before the October 15 order.'],
      ['The boarders never listen.', 'The delivery truck was a new model.']] },
    { co: 'Lakeview Painting', what: 'a pile of rags left beside a space heater', s: [
      ['Rags were found beside a running heater in Unit 104 on November 25, nothing caught fire, and we recommend a closed metal can for rags.', 'Used rags were left by a heater because there was no rag can, and a can is now on order.'],
      ['The rags were 300 mm from a running space heater.', 'The site had no closed can for used rags.'],
      ['The rags ended up by the heater because there was nowhere safe to put them.', 'The cause was the missing rag can, not one painter.'],
      ['Nadia Fox will bring a closed metal rag can to Unit 104 by November 26.', 'Leo Brandt will move the space heater out of the paint area by noon on November 26.'],
      ['Painters are always messy.', 'The heater was bought last winter.']] }
  ];
  var RWHY = [
    'it sums up the whole report in one line: what happened, the cause and the fix. It goes first',
    'it is one fact that was checked, with a number, a place or a time',
    'it states the cause without blaming anyone, and it asks nobody to do anything',
    'it says who will do what, and by when',
    'it blames a person or does not help fix anything, so it stays out of the report'
  ];
  function rpHint(t, k, b) {
    if (k === 3 && b === 2) return 'Does ' + q(t) + ' tell someone what to do and by when? Then it is a recommendation.';
    if (k === 2 && b === 3) return q(t) + ' names the cause, but it asks nobody to do anything. That makes it a conclusion.';
    if (k === 4 && (b === 1 || b === 2)) return q(t) + ' may sound like a fact or a cause, but it blames a person or does not help. Leave it out.';
    if (k === 0 && b === 1) return q(t) + ' covers the whole report, not one checked fact. It is the summary.';
    if (k === 4) return q(t) + ' is not needed: ' + RWHY[4] + '.';
    return q(t) + ' is a ' + RPARTS[k].toLowerCase() + ': ' + RWHY[k] + '.';
  }
  P.register({
    id: 'writing-report-part-match',
    skill: 'writing',
    title: 'Which part of the report?',
    level: 2,
    levels: [2],
    make: function (R) {
      var Rp = R.pick(REPORTS), order = R.shuffle([0, 1, 2, 3, 4]);
      var lines = order.map(function (k) { return { t: R.pick(Rp.s[k]), k: k }; }), fb = [];
      lines.forEach(function (l, li) { for (var b = 0; b < 5; b++) if (b !== l.k) fb.push({ left: li, right: b, hint: rpHint(l.t, l.k, b) }); });
      return {
        type: 'match',
        level: 2,
        prompt: '<p>These sentences come from a report by ' + esc(Rp.co) + ' (fictional) about ' + esc(Rp.what) + '.</p>' +
          '<p><b>Summary</b>: the whole report in a line. <b>Finding</b>: one fact that was checked. <b>Conclusion</b>: the cause, with no blame. <b>Recommendation</b>: who does what by when. <b>Not needed</b>: blame, or a fact that does not help.</p>',
        legend: 'Which part of the report does each sentence belong in?',
        left: lines.map(function (l) { return l.t; }),
        right: RPARTS.slice(),
        answer: lines.map(function (l) { return l.k; }),
        steps: [0, 1, 2, 3, 4].map(function (k) { var l = lines.filter(function (x) { return x.k === k; })[0]; return [RPARTS[k], l.t]; })
          .concat([['Order in the report', 'Summary first (written last), then the findings, the conclusion and the numbered recommendations. Leave out what is not needed.']]),
        answerText: lines.map(function (l) { return q(l.t) + ': ' + RPARTS[l.k].toLowerCase(); }).join('. ') + '.',
        feedback: fb
      };
    }
  });

  /* ---------------- could a trade start from this action line? (form action of writing-vague-or-checkable) ---------------- */
  /* ok: a line that names what, where, how much and which material or finish. bad: a short version, with what it leaves out. */
  var ACTLINES = [
    { ok: 'Patch the dent in the corner bead beside door 104, about 300 mm long (measure it before you cut), prime it, then apply two coats of the eggshell on the colour schedule.', bad: [['Paint the wall.', 'which wall, and what finish?'], ['Fix the corner bead.', 'which corner, how big a dent, and what finish after?']] },
    { ok: 'Sand the four patches on the meeting room east wall smooth, then apply one coat of primer.', bad: [['Sand the patches.', 'which patches, on which wall, and what comes after?'], ['Prime the meeting room.', 'which walls, and which primer?']] },
    { ok: 'Caulk the 2.4 m gap between the reception counter and the north wall with white paintable caulk.', bad: [['Caulk the counter.', 'which gap, how long, and with what caulk?']] },
    { ok: 'Replace the cracked 600 mm by 600 mm ceiling tile above the washroom door with a matching tile from the spare box.', bad: [['Replace the ceiling tile.', 'which tile, and with what?']] },
    { ok: 'Re-hang door 106 so the gap at the top is an even 6 mm, then adjust the closer so the door latches.', bad: [['Fix the door.', 'which door, and what is wrong with it?']] },
    { ok: 'Install 3 m of cove base along the east wall of Room 105, in the grey on the finish schedule.', bad: [['Put in the base.', 'which room, how much, and what colour?']] },
    { ok: 'Scrape the dried mud off the four floor tiles in front of the washroom sink with a plastic scraper.', bad: [['Clean up the floor.', 'where, which mess, and with what?']] },
    { ok: 'Touch up the three scuffs on the hallway south wall, between doors 102 and 103, with the eggshell on the colour schedule.', bad: [['Touch up the hallway.', 'which wall, how many spots, and what paint?']] },
    { ok: 'Tighten the loose handrail bracket at the second step of the rear stair and replace its missing screw.', bad: [['Check the handrail.', 'which handrail, and what is wrong with it?']] },
    { ok: 'Cover the reception floor with protection board from the front door to the counter before painting starts.', bad: [['Protect the floor.', 'which floor, how much of it, and with what?']] }
  ];
  var ACTB = ['A trade could start', 'Would have to call'];
  function vagueAction(R) {
    var picks = R.sample(ACTLINES, 6), nBad = R.int(2, 4), kinds = R.shuffle([0, 1, 2, 3, 4, 5].map(function (i) { return i < nBad ? 1 : 0; }));
    var cards = picks.map(function (a, i) { if (kinds[i] === 0) return { t: a.ok, k: 0 }; var b = R.pick(a.bad); return { t: b[0], k: 1, miss: b[1] }; });
    var fb = cards.map(function (c, ci) {
      return { card: ci, bucket: 1 - c.k, hint: c.k === 1 ? 'It starts with a verb, but ' + c.miss : q(c.t) + ' names what, where, how much and which material or finish. A trade could start without calling you.' };
    });
    return {
      type: 'classify',
      level: 2,
      prompt: '<p>These action lines come from site visit reports on a fictional job. A trade can start from a line that says <b>what</b> to do, <b>where</b>, <b>how much</b>, and <b>which material or finish</b>. If one of these is missing, they would have to call you.</p>',
      legend: 'Could a trade start from each line?',
      cards: cards.map(function (c) { return c.t; }),
      buckets: ACTB.slice(),
      answer: cards.map(function (c) { return c.k; }),
      steps: cards.map(function (c) { return [ACTB[c.k], c.k === 1 ? c.t + ' Missing: ' + c.miss : c.t]; }),
      answerText: ACTB.map(function (bk, b) { return bk + ': ' + cards.filter(function (c) { return c.k === b; }).map(function (c) { return q(c.t); }).join(', ') + '.'; }).join(' '),
      feedback: fb
    };
  }
})(typeof window !== 'undefined' ? window : globalThis);
