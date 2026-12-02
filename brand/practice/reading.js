/* Reading practice generators for the IS4S practice engine (brand/practice.js).
   reading-current-drawing-check: sort prints into current, superseded or not on the log (Reading lesson 27).
   reading-revision-order: put one sheet's revisions in order, letters for review issues, numbers from revision 0 (Reading lesson 27).
   reading-match-evidence-to-criteria: match proof to the ACCESS mini standard's criteria and spot evidence that fails (Reading lesson 28, Adaptability lesson 12).
   reading-closeout-order: put close-out steps in order (Reading lesson 29).
   reading-verified-or-accepted: checked by us, accepted by the owner, or neither yet (Reading lesson 29).
   reading-go-no-go: the handover call from a readiness checklist, and the after-handover list (Reading lesson 29).
   reading-dispute-steps: the steps when two sides do not agree, cheapest first (Reading lesson 20).
   reading-local-hire-percent: a crew's share of local and Indigenous hours against a fictional clause's monthly target (Reading lesson 20).
   reading-quote-proposal-or-rfi: sort requests into quotes, proposals and construction RFIs (Reading lesson 21).
   All companies, jobs, sheets, standards, clauses and people are fictional and were written by ACCESS. */
(function (root) {
  'use strict';
  var P = root.IS4SPractice || (typeof require === 'function' ? require('../practice.js') : null);
  var U = P.util, esc = U.esc, trim = U.trim;
  function q(s) { return '‘' + String(s).replace(/\.$/, '') + '’'; }
  function lc1(s) { return /^[A-Z]{2}/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1); }

  /* ---------------- drawings and revisions (Reading lesson 27) ---------------- */
  /* The fictional companies' system: letters A, B, C for review issues, numbers 0, 1, 2 from the first issue for
     fabrication or construction. A revision is stored as a value: letters 0 to 4, numbers 100 and up. */
  var LET = ['A', 'B', 'C', 'D', 'E'];
  function revName(v) { return v < 100 ? LET[v] : String(v - 100); }
  function olderThan(v) { var out = [], k; for (k = 0; k < 3; k++) if (k < v) out.push(k); for (k = 100; k < v; k++) out.push(k); return out; }
  var DJOBS = [
    { co: 'Northshore Pipe and Steel', job: 'stair and ramp rails for a clinic', build: 'Fabrication',
      sheets: [['R-101', 'Stair 1 handrail, plan'], ['R-102', 'Stair 1 handrail, elevations'], ['R-103', 'Stair 2 guard, elevations'], ['R-104', 'Ramp handrail, plan and elevation'], ['R-105', 'Loading dock guard, plan'], ['R-106', 'Mezzanine guard, plan'], ['R-501', 'Handrail details'], ['R-502', 'Post base plate details'], ['R-503', 'Wall bracket details'], ['R-504', 'Guard infill details']] },
    { co: 'Riverbend Decks', job: 'a backyard deck', build: 'Construction',
      sheets: [['A-101', 'Deck framing plan'], ['A-102', 'Decking layout'], ['A-201', 'Deck elevations'], ['A-301', 'Stair section'], ['A-302', 'Privacy screen section'], ['A-501', 'Railing details'], ['A-502', 'Ledger details'], ['A-601', 'Hardware schedule'], ['S-101', 'Footing plan'], ['S-501', 'Footing details']] },
    { co: 'Quorvale Mechanical', job: 'a boiler room upgrade', build: 'Construction',
      sheets: [['M-001', 'Legend and general notes'], ['M-101', 'Boiler room piping plan'], ['M-102', 'Boiler room ventilation plan'], ['M-201', 'Piping sections'], ['M-301', 'Piping schematic'], ['M-501', 'Pump details'], ['M-502', 'Hanger and support details'], ['M-601', 'Equipment schedule'], ['M-602', 'Valve schedule'], ['E-101', 'Boiler room power plan']] },
    { co: 'Coastline Steel Works', job: 'a conveyor access platform', build: 'Fabrication',
      sheets: [['P-001', 'General notes'], ['P-101', 'Platform framing plan'], ['P-102', 'Platform elevations'], ['P-103', 'Access ladder elevation'], ['P-104', 'Handrail layout'], ['P-501', 'Beam connection details'], ['P-502', 'Column base details'], ['P-503', 'Ladder details'], ['P-504', 'Grating details'], ['P-601', 'Bolt schedule']] }
  ];
  var MONTHS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  function dateStr(dayOfYear) { var m = 0, d = dayOfYear; while (d > MONTHS[m]) { d -= MONTHS[m]; m++; } return '2026-' + (m < 9 ? '0' : '') + (m + 1) + '-' + (d < 10 ? '0' : '') + d; }
  function systemNote(job) {
    return '<p>' + job.co + ' (fictional) letters a sheet’s revisions <b>A, B, C</b> while it is out for review, and numbers them <b>0, 1, 2</b> from the first issue for ' + job.build.toLowerCase() + '. So every lettered revision is older than revision 0.</p>';
  }

  function drawingCheck(R, level) {
    var job = R.pick(DJOBS);
    var n = level === 1 ? R.int(5, 6) : R.int(6, 8);
    var idx = R.sample(job.sheets.map(function (_, k) { return k; }), n).sort(function (a, b) { return a - b; });
    var unlogged = job.sheets.map(function (_, k) { return k; }).filter(function (k) { return idx.indexOf(k) < 0; });
    var CUR = level === 1 ? [1, 2, 100, 100, 101, 101, 102] : [1, 2, 100, 101, 101, 102, 102, 103];
    var log = idx.map(function (k) {
      var v = R.pick(CUR);
      return { no: job.sheets[k][0], title: job.sheets[k][1], v: v, date: dateStr(R.int(244, 304)), issued: v < 100 ? 'Review' : job.build };
    });
    var m = level === 1 ? 6 : R.int(8, 10);
    var k = level === 1 ? R.int(0, 1) : R.int(1, 2);
    var rest = m - k;
    var c = R.int(Math.max(1, rest - n), Math.min(n, rest - 1)), s = rest - c;
    var curL = R.sample(log, c), supL = R.sample(log, s);
    var cards = [];
    curL.forEach(function (L) { cards.push({ no: L.no, title: L.title, v: L.v, b: 0, L: L }); });
    supL.forEach(function (L) { var v = R.pick(olderThan(L.v)); cards.push({ no: L.no, title: L.title, v: v, b: 1, L: L }); });
    R.sample(unlogged, k).forEach(function (u) { cards.push({ no: job.sheets[u][0], title: job.sheets[u][1], v: R.pick([0, 100, 101]), b: 2 }); });
    cards = R.shuffle(cards);
    var buckets = ['Current', 'Superseded', 'Not on the log'];
    var fb = [];
    cards.forEach(function (cd, ci) {
      var line = cd.L ? 'The log line for ' + cd.no + ' shows revision ' + revName(cd.L.v) + ', dated ' + cd.L.date.slice(5) + '.' : '';
      if (cd.b === 0) {
        fb.push({ card: ci, bucket: 1, hint: line + ' This print is revision ' + revName(cd.v) + ', the same, so it is current.' });
        fb.push({ card: ci, bucket: 2, hint: cd.no + ' is on the log. ' + line + ' This print matches it.' });
      } else if (cd.b === 1) {
        var why = cd.v < 100 && cd.L.v >= 100 ? ' Every lettered revision is older than revision 0.' : ' Revision ' + revName(cd.v) + ' is older.';
        fb.push({ card: ci, bucket: 0, hint: line + why + ' This print is superseded.' });
        fb.push({ card: ci, bucket: 2, hint: cd.no + ' is on the log. ' + line + ' So this print is superseded, not missing from the log.' });
      } else {
        [0, 1].forEach(function (b) { fb.push({ card: ci, bucket: b, hint: 'There is no line for ' + cd.no + ' on the log. Do not use it until the drafting office says it belongs to this job.' }); });
      }
    });
    function label(cd) { return cd.no + ' ' + cd.title + ' · rev ' + revName(cd.v); }
    return {
      type: 'classify',
      prompt: systemNote(job) + '<p>This is the drawing log for ' + job.job + ' by ' + job.co + ' (fictional).</p>' +
        U.table(['Sheet', 'Title', 'Rev', 'Date'], log.map(function (L) { return [L.no, esc(L.title), revName(L.v), L.date.slice(5)]; }), 'Drawing log') +
        '<p>Rev is the current revision. A lettered revision was issued for review, and a numbered one for ' + job.build.toLowerCase() + '. Dates are in 2026, written month-day.</p>' +
        '<p>Check each print on the ' + (job.build === 'Fabrication' ? 'shop table' : 'plan table in the site trailer') + ' against the log.</p>',
      legend: 'Is each print current, superseded, or not on the log?',
      cards: cards.map(label),
      buckets: buckets,
      answer: cards.map(function (cd) { return cd.b; }),
      steps: buckets.map(function (b, bi) {
        var list = cards.filter(function (cd) { return cd.b === bi; }).map(label);
        return [b, list.length ? list.join(', ') : 'none'];
      }).concat([['How to check', 'Find the sheet on the log. Same revision: current. Older revision: superseded. No line for the sheet: not on the log.']]),
      answerText: buckets.map(function (b, bi) { var l = cards.filter(function (cd) { return cd.b === bi; }).map(label); return b + ': ' + (l.length ? l.join(', ') : 'none'); }).join('. ') + '.',
      feedback: fb
    };
  }

  P.register({
    id: 'reading-current-drawing-check',
    skill: 'reading',
    title: 'Is this print current?',
    level: 1,
    levels: [1, 2],
    forms: ['classify'],
    make: function (R, level) { return drawingCheck(R, level); }
  });

  var LREASON = ['Issued for review', 'Reissued for review, comments added', 'Issued for tender'];
  var CHANGES = ['Post moved to clear a floor drain', 'Bracket spacing changed', 'Height note corrected', 'Base plate made thicker', 'Landing made longer', 'Bolt sizes added to the schedule', 'Infill changed to vertical pickets', 'Anchor layout changed', 'Section added at the stair', 'Support moved to clear a duct'];
  function revisionOrder(R) {
    var job = R.pick(DJOBS), sheet = R.pick(job.sheets);
    var L = R.int(1, 3), N = R.int(Math.max(1, 4 - L), Math.min(3, 6 - L));
    var ch = R.sample(CHANGES, N - 1), items = [], vals = [];
    var i;
    for (i = 0; i < L; i++) { items.push('Rev ' + LET[i] + ' · ' + LREASON[i]); vals.push(i); }
    for (i = 0; i < N; i++) { items.push('Rev ' + i + ' · ' + (i === 0 ? 'Issued for ' + job.build.toLowerCase() : ch[i - 1])); vals.push(100 + i); }
    var fb = [];
    for (i = 0; i + 1 < items.length; i++) {
      var a = vals[i], b = vals[i + 1], h;
      if (a < 100 && b >= 100) h = 'Revision ' + revName(a) + ' is a review issue, so it comes before revision 0, the first issue for ' + job.build.toLowerCase() + '. Every letter is older than every number.';
      else if (a < 100) h = 'Letters go in alphabetical order: ' + revName(a) + ' comes before ' + revName(b) + '.';
      else h = 'Numbers go up with each new issue: revision ' + revName(a) + ' comes before revision ' + revName(b) + '.';
      fb.push({ pair: [i, i + 1], hint: h });
    }
    return {
      type: 'order',
      prompt: systemNote(job) + '<p>These are the revisions of sheet <b>' + sheet[0] + ' ' + esc(sheet[1]) + '</b>, mixed up. Put them in order from oldest to newest.</p>',
      legend: 'Oldest first, newest last. Use the arrow buttons to move a revision up or down.',
      items: items,
      steps: [['Letters first', 'The review issues, in alphabetical order: ' + LET.slice(0, L).join(', ') + '.'], ['Then numbers', 'From revision 0 up: ' + vals.filter(function (v) { return v >= 100; }).map(revName).join(', ') + '.'], ['Newest', 'Rev ' + revName(vals[vals.length - 1]) + ' is the current revision. In the revision block it is the top line.']],
      answerText: vals.map(function (v) { return 'Rev ' + revName(v); }).join(', then ') + '.',
      feedback: fb
    };
  }

  P.register({
    id: 'reading-revision-order',
    skill: 'reading',
    title: 'Put the revisions in order',
    level: 1,
    levels: [1],
    forms: ['order'],
    make: function (R) { return revisionOrder(R); }
  });

  /* ---------------- the ACCESS mini standard and evidence (Reading lesson 28) ---------------- */
  var CRIT = [
    ['1.1.1', 'Work area kept clear of trip hazards'],
    ['1.1.2', 'PPE for the task worn the whole time'],
    ['1.1.3', 'Ladders set up and used to the procedure'],
    ['1.2.1', 'Tools checked, damaged tools tagged out'],
    ['1.2.2', 'Power saws used with guards working'],
    ['1.2.3', 'Tools cleaned and put away at end of shift'],
    ['2.1.1', 'Lengths measured and marked from the cut list'],
    ['2.1.2', 'Cut pieces within 3 mm of the cut list'],
    ['2.1.3', 'Offcuts sorted for reuse or waste'],
    ['2.2.1', 'Studs laid out at the drawing’s spacing'],
    ['2.2.2', 'Walls nailed to the drawing’s nailing pattern'],
    ['2.2.3', 'Walls checked for square by the diagonals']
  ];
  var CID = CRIT.map(function (c) { return c[0]; });
  function crit(id) { return CRIT[CID.indexOf(id)]; }
  /* c: the criteria a good item proves. bad: why it fails. seem: the criterion it looks like it proves. */
  var EV = [
    { t: 'A photo of you at the chop saw with the guard working, your name and the date on the back, signed by your lead hand', c: ['1.2.2'] },
    { t: 'Your daily log page, dated and signed by your lead hand: you tagged out a cracked extension cord', c: ['1.2.1'] },
    { t: 'A signed, dated note from your lead hand: you set up and used the stepladder the way the procedure shows', c: ['1.1.3'] },
    { t: 'Your end-of-shift checklist for two weeks, “tools cleaned and put away” ticked, signed by your lead hand', c: ['1.2.3'] },
    { t: 'A dated photo of your layout marks on the plates at the drawing’s stud spacing, signed by your lead hand', c: ['2.2.1'] },
    { t: 'Your lead hand’s signed check sheet, dated last week: you nailed two walls to the nailing pattern on the drawing', c: ['2.2.2'] },
    { t: 'Your daily log page, signed and dated, with the two diagonal measurements of each wall you squared', c: ['2.2.3'] },
    { t: 'A signed, dated note from your foreman: you sorted offcuts into reuse and waste bins every day this week', c: ['2.1.3'] },
    { t: 'A signed, dated note from your lead hand: you measured and marked 40 studs from the cut list with no recuts', c: ['2.1.1'] },
    { t: 'A site safety inspection form, dated and signed by the foreman: your area clear of offcuts and cords, and your PPE on', c: ['1.1.1', '1.1.2'] },
    { t: 'Your marked-up cut list, with the measured length of every piece you cut written beside it, signed and dated by your lead hand', c: ['2.1.1', '2.1.2'] },
    { t: 'A dated log page signed by your lead hand: you checked the saw before use and ran it with the guard working all shift', c: ['1.2.1', '1.2.2'] },
    { t: 'A photo of neat studs at the right spacing, with no name or date on it', bad: 'nodate', seem: '2.2.1' },
    { t: 'A photo of your crew-mate nailing a wall to the nailing pattern', bad: 'crew', seem: '2.2.2' },
    { t: 'Your signed log page about cutting stair stringers, dated three years ago', bad: 'old', seem: '2.1.1' },
    { t: 'Your forklift operator certificate', bad: 'other', seem: '1.2.1' },
    { t: 'A blurry phone photo where nobody can tell what it shows', bad: 'unreadable', seem: '1.1.1' },
    { t: 'A photo of a finished house you worked on, with nobody in it and no date', bad: 'notyou', seem: '2.2.3' }
  ];
  var BADWHY = {
    nodate: 'has no name or date, so nobody can tell it is your work or that it is recent',
    crew: 'shows a crew-mate’s work, not yours, so it cannot prove what you can do',
    old: 'is older than the 12 months this standard allows',
    other: 'is a certificate for a different task. Nothing in this standard is about forklifts',
    unreadable: 'cannot be read. Evidence must show a checker what it is',
    notyou: 'does not show you doing the work, and it has no date'
  };
  var NOT_GOOD = 'Not good evidence';
  var RULES = '<p>The ACCESS mini standard for a <b>framing helper</b> (fictional) says evidence must be from the last 12 months, readable, and clearly your own work: your name, the date and a supervisor’s signature. One piece of evidence may prove more than one criterion.</p>';

  function evidenceClassify(R, level) {
    var k = level === 1 ? 3 : 4, ng = level === 1 ? 3 : 4, nb = level === 1 ? 1 : 2, shown, good, bad;
    /* hits: the shown criteria an item proves. Level 1 uses one-criterion items only. At level 2 an item may prove two shown
       criteria, and either bucket is right for it (classify answer as a list). */
    function hits(e) { return e.c.filter(function (c) { return shown.indexOf(c) >= 0; }); }
    do {
      shown = R.sample(CID, k).sort();
      good = EV.filter(function (e) { var h = e.bad ? [] : hits(e); return h.length === 1 || (level > 1 && h.length === 2); });
      bad = EV.filter(function (e) { return e.bad && shown.indexOf(e.seem) >= 0; });
    } while (good.length < ng || bad.length < nb);
    var buckets = shown.map(function (id) { return id + ' ' + crit(id)[1]; }).concat([NOT_GOOD]);
    var cards = R.shuffle(R.sample(good, ng).concat(R.sample(bad, nb))).map(function (e) {
      return { e: e, bs: e.bad ? [shown.length] : hits(e).map(function (c) { return shown.indexOf(c); }) };
    });
    var dual = cards.some(function (cd) { return cd.bs.length > 1; });
    function ids(cd) { return cd.bs.map(function (b) { return shown[b]; }); }
    var fb = [];
    cards.forEach(function (cd, ci) {
      if (cd.e.bad) shown.forEach(function (_, bi) { fb.push({ card: ci, bucket: bi, hint: 'This item ' + BADWHY[cd.e.bad] + '. It is not good evidence.' }); });
      else {
        var list = ids(cd), what = list.map(function (id) { return lc1(crit(id)[1]) + ' (' + id + ')'; }).join(' and ');
        fb.push({ card: ci, bucket: shown.length, hint: 'This item is dated, signed and shows your own work. It is good evidence for ' + list.join(' and ') + '.' });
        shown.forEach(function (_, bi) { if (cd.bs.indexOf(bi) < 0) fb.push({ card: ci, bucket: bi, hint: 'This item shows ' + what + '.' }); });
      }
    });
    return {
      type: 'classify',
      level: level === 1 ? 1 : 2,
      prompt: RULES + '<p>Here are some of its performance criteria and some items from a learner’s proof folder. Put each item under the criterion it proves, or under ' + NOT_GOOD.toLowerCase() + '.' + (dual ? ' If an item proves two of the criteria shown, either one is right.' : '') + '</p>',
      legend: 'Which criterion does each item prove?',
      cards: cards.map(function (cd) { return cd.e.t; }),
      buckets: buckets,
      answer: cards.map(function (cd) { return cd.bs.length > 1 ? cd.bs.slice() : cd.bs[0]; }),
      steps: cards.map(function (cd) { return [cd.e.bad ? NOT_GOOD : ids(cd).join(' or '), cd.e.t + (cd.e.bad ? '. It ' + BADWHY[cd.e.bad] + '.' : '. Dated, signed and your own work.' + (cd.bs.length > 1 ? ' It proves both criteria.' : ''))]; }),
      answerText: cards.map(function (cd) { return q(cd.e.t) + ': ' + (cd.e.bad ? NOT_GOOD.toLowerCase() : ids(cd).join(' or ')); }).join('. ') + '.',
      feedback: fb
    };
  }

  function evidenceMulti(R) {
    var e = R.pick(EV.filter(function (x) { return !x.bad && x.c.length === 2; }));
    var others = R.sample(CID.filter(function (id) { return e.c.indexOf(id) < 0; }), 2);
    var opts = R.shuffle(e.c.concat(others));
    var ans = [], fb = [];
    opts.forEach(function (id, i) {
      if (e.c.indexOf(id) >= 0) { ans.push(i); fb.push({ missing: i, hint: 'One piece of evidence can prove two criteria. This item also shows ' + lc1(crit(id)[1]) + ' (' + id + '). List it under both.' }); }
      else fb.push({ choice: i, hint: 'This item does not show ' + lc1(crit(id)[1]) + '.' });
    });
    return {
      type: 'multi',
      level: 2,
      prompt: RULES + '<p>A learner has this item in their proof folder:</p><p><b>' + esc(e.t) + '.</b></p>',
      legend: 'Select every criterion this item proves.',
      options: opts.map(function (id) { return id + ' ' + crit(id)[1]; }),
      answer: ans,
      steps: [['Read the item', 'It is dated, signed and shows the learner’s own work, so it is good evidence.'], ['What it shows', e.c.map(function (id) { return id + ' ' + lc1(crit(id)[1]); }).join(', and ') + '.'], ['Rule', 'One piece of evidence may prove more than one criterion. List it under each one.']],
      answerText: 'It proves ' + e.c.join(' and ') + '.',
      feedback: fb
    };
  }

  P.register({
    id: 'reading-match-evidence-to-criteria',
    skill: 'reading',
    title: 'Match your evidence to the criteria',
    level: 1,
    levels: [1, 2],
    forms: ['classify', 'multi'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (form === 'multi' || (!form && level === 2 && R.chance(0.35))) return evidenceMulti(R);
      return evidenceClassify(R, form === 'classify' ? level : level);
    }
  });

  /* ---------------- close-out (Reading lesson 29) ---------------- */
  /* Every job is a subcontract under a general contractor, as in the lesson. */
  var CJOBS = [
    { co: 'Coastline Steel Works', job: 'a steel stair handrail at a clinic', thing: 'handrail' },
    { co: 'Quorvale Mechanical', job: 'a rooftop unit install at a dental clinic', thing: 'rooftop unit' },
    { co: 'Northshore Pipe and Steel', job: 'the ramp handrails at a community hall', thing: 'ramp handrails' },
    { co: 'Riverbend Decks', job: 'the back decks on a row of townhouses', thing: 'decks' }
  ];
  /* [step, rank]. Only steps whose order Reading 29 Key idea 2 and Document F fix. Fixing what your own check found and
     handing over the papers have the same rank: either can come first. */
  var CSTEPS = [
    ['Get the punch list from the general contractor’s walk-through', 0],
    ['Finish the open punch-list items', 1],
    ['Do your own final check of the {t} against the drawings and the checklist', 2],
    ['Fix anything your own check found', 3],
    ['Hand over the as-built drawings and the manuals', 3],
    ['Walk through the {t} with the owner’s rep', 4],
    ['The owner’s rep signs and dates the acceptance form. Write the warranty end date on the service calendar.', 5],
    ['The holdback period ends with no liens filed, and the holdback is released', 6]
  ];
  function closeoutOrder(R) {
    var job = R.pick(CJOBS), n = R.int(6, 8);
    var idx = R.sample(CSTEPS.map(function (_, k) { return k; }), n).sort(function (a, b) { return a - b; });
    var items = idx.map(function (r) { return CSTEPS[r][0].replace('{t}', job.thing); });
    var ranks = idx.map(function (r) { return CSTEPS[r][1]; });
    var fb = [];
    for (var i = 0; i + 1 < items.length; i++) fb.push({ pair: [i, i + 1], hint: 'Look again at ' + q(items[i]) + ' and ' + q(items[i + 1]) + '. Which one has to happen first?' });
    var iAcc = idx.indexOf(6), iHold = idx.indexOf(7), iOwn = idx.indexOf(2), iWalk = idx.indexOf(5), iHand = idx.indexOf(4);
    if (iAcc >= 0 && iHold >= 0) fb.push({ pair: [iAcc, iHold], hint: 'Holdback is paid after the work is accepted and the lien period runs.' });
    if (iOwn >= 0 && iWalk >= 0) fb.push({ pair: [iOwn, iWalk], hint: 'Check it yourself first so the owner finds nothing.' });
    if (iHand >= 0 && iAcc >= 0) fb.push({ pair: [iHand, iAcc], hint: 'The acceptance form is signed only after the as-built drawings and the manuals are in.' });
    return {
      type: 'order',
      prompt: '<p>' + job.co + ' (fictional) is a subcontractor closing out ' + job.job + ' for a general contractor. Put these close-out steps in the order they happen.</p>',
      legend: 'First to last. Use the arrow buttons to move a step up or down.',
      items: items,
      ranks: ranks,
      steps: items.map(function (t, k) { return ['Step ' + (k + 1), t]; }).concat([['The order', 'Punch items, your own check and its fixes, the handover papers, the owner’s walk-through and sign-off (the warranty starts that day), then the holdback.']]),
      answerText: items.map(function (t, k) { t = t.replace(/\.$/, ''); return k ? lc1(t) : t; }).join(', then ') + '.',
      feedback: fb
    };
  }

  P.register({
    id: 'reading-closeout-order',
    skill: 'reading',
    title: 'Put the close-out steps in order',
    level: 2,
    levels: [2],
    forms: ['order'],
    make: function (R) { return closeoutOrder(R); }
  });

  var VA_BUCKETS = ['Checked by us', 'Accepted by the owner', 'Neither yet'];
  /* b: 0 checked by us, 1 accepted by the owner, 2 neither yet. l: 1 plain, 2 harder. */
  var VA = [
    { t: 'Our foreman pressure-tested the new gas line and it held. The record is signed.', b: 0, l: 1 },
    { t: 'Our lead hand checked every railing post with a level and wrote it on our checklist.', b: 0, l: 1 },
    { t: 'We ran the rooftop unit for an hour and recorded the readings on our start-up sheet.', b: 0, l: 1 },
    { t: 'Our own final check of the washroom found no open items, and our lead hand signed it.', b: 0, l: 1 },
    { t: 'Our welder inspected every weld on the stair and signed our quality sheet.', b: 0, l: 2 },
    { t: 'Our crew measured the deck height at each corner, and it matched the drawing.', b: 0, l: 2 },
    { t: 'Our electrician tested the disconnect and signed our test record.', b: 0, l: 2 },
    { t: 'The owner’s rep signed the handover form for the rooftop unit, with the date.', b: 1, l: 1 },
    { t: 'The owner signed the acceptance form after the deck walk-through.', b: 1, l: 1 },
    { t: 'The owner’s rep signed off the washroom on the acceptance form.', b: 1, l: 1 },
    { t: 'The owner’s rep wrote “accepted” and the date beside the last punch-list item.', b: 1, l: 2 },
    { t: 'The building manager signed the acceptance form for the handrail and dated it.', b: 1, l: 2 },
    { t: 'The owner’s rep emailed a signed acceptance letter for the pump install.', b: 1, l: 2 },
    { t: 'The pressure test is booked for Friday.', b: 2, l: 1 },
    { t: 'The handover form is printed and waiting on the clipboard, not signed.', b: 2, l: 1 },
    { t: 'The apprentice thinks all the punch items are done.', b: 2, l: 1 },
    { t: 'The owner’s rep looked at the deck from the kitchen window and said, “Looks good.”', b: 2, l: 2 },
    { t: 'The supplier says the unit was tested at the factory.', b: 2, l: 2 },
    { t: 'The foreman says the unit should be fine, but nobody has run it yet.', b: 2, l: 2 },
    { t: 'The owner’s rep says she will walk the job next week.', b: 2, l: 2 }
  ];
  var VA_WHY = [
    ['', 'Our own crew did this and wrote it down. The owner has not signed anything, so it is checked by us, not accepted.', 'Our crew did the test or check and recorded it. That makes it checked by us.'],
    ['The owner’s side signed. That is acceptance, not our own check.', '', 'There is a signature from the owner’s side, so it has been accepted.'],
    ['Nothing has been tested or recorded by our crew yet. A plan, a guess or someone else’s test is not our check.', 'Words, plans or an unsigned form are not acceptance. The owner’s side has to sign.', '']
  ];
  function verifiedOrAccepted(R, level) {
    var pool, picks;
    do {
      pool = VA.filter(function (x) { return level > 1 || x.l === 1; });
      picks = R.sample(pool, level === 1 ? 6 : 8);
    } while ([0, 1, 2].some(function (b) { return !picks.some(function (x) { return x.b === b; }); }));
    var fb = [];
    picks.forEach(function (x, ci) { [0, 1, 2].forEach(function (w) { if (w !== x.b) fb.push({ card: ci, bucket: w, hint: q(x.t) + ': ' + VA_WHY[x.b][w] }); }); });
    return {
      type: 'classify',
      prompt: '<p><b>Checked by us</b> means our own crew tested or inspected it and wrote it down. <b>Accepted by the owner</b> means the owner or the owner’s rep signed to take the work. Anything else is <b>neither yet</b>.</p>',
      legend: 'Sort each statement.',
      cards: picks.map(function (x) { return x.t; }),
      buckets: VA_BUCKETS.slice(),
      answer: picks.map(function (x) { return x.b; }),
      steps: VA_BUCKETS.map(function (b, bi) { var l = picks.filter(function (x) { return x.b === bi; }).map(function (x) { return q(x.t); }); return [b, l.length ? l.join(', ') : 'none']; }),
      answerText: VA_BUCKETS.map(function (b, bi) { return b + ': ' + picks.filter(function (x) { return x.b === bi; }).map(function (x) { return q(x.t); }).join(', '); }).join('. ') + '.',
      feedback: fb
    };
  }

  P.register({
    id: 'reading-verified-or-accepted',
    skill: 'reading',
    title: 'Checked by us or accepted by the owner?',
    level: 1,
    levels: [1, 2],
    forms: ['classify'],
    make: function (R, level) { return verifiedOrAccepted(R, level); }
  });

  /* Six handovers, each with eight checklist items. c: critical under this company's rule. */
  var HAND = [
    { co: 'Quorvale Mechanical', job: 'a rooftop unit at a dental clinic', items: [
      ['Start-up run passed, readings signed', 1], ['Gas line pressure test record signed', 1], ['Fan belt guard and access panels back on', 1], ['Owner’s maintenance staff trained', 1],
      ['Third printed copy of the manual', 0], ['Spare filter set handed over', 0], ['Touch-up paint on the duct support', 0], ['Final photos for the job file', 0]] },
    { co: 'Coastline Steel Works', job: 'a steel stair and handrail', items: [
      ['Every handrail bracket bolted and checked', 1], ['Weld inspection done and signed', 1], ['Permanent guard on at the open side of the landing', 1], ['Every stair tread fastened', 1],
      ['Touch-up primer on two scratches', 0], ['Shop drawings marked up as built', 0], ['Spare anchor bolts handed over', 0], ['Scrap steel cleared from the loading bay', 0]] },
    { co: 'Riverbend Decks', job: 'a backyard deck', items: [
      ['Every railing post fastened and checked', 1], ['Stair handrail installed', 1], ['Permit final inspection passed', 1], ['Ledger flashing installed', 1],
      ['Leftover deck boards stacked for the owner', 0], ['Care sheet for the deck finish handed over', 0], ['Touch-up stain on two screw heads', 0], ['Gravel raked under the deck', 0]] },
    { co: 'Stonebridge Builders', job: 'a washroom renovation', items: [
      ['Water lines pressure-tested with no leaks', 1], ['Ground fault outlet tested and working', 1], ['Grab bar fastened to blocking and pull-tested', 1], ['Floor drain flows freely', 1],
      ['Grout haze cleaned off the tile', 0], ['Spare tiles labelled and left for the owner', 0], ['Paint touch-up behind the door', 0], ['Fan and fixture warranty papers handed over', 0]] },
    { co: 'Northshore Pipe and Steel', job: 'a pump install at a plant', items: [
      ['Coupling guard installed', 1], ['Rotation and bump test passed and recorded', 1], ['Alignment readings recorded on the start-up form', 1], ['Operators trained on start and stop', 1],
      ['Paint touch-up on the pump base', 0], ['Spare seal kit handed over', 0], ['Final printed copy of the manual', 0], ['Old pump hauled away', 0]] },
    { co: 'Lakeview Concrete Forming', job: 'a concrete stair and landing', items: [
      ['Shoring removed only with the engineer’s signed OK', 1], ['Guard posts cast in and checked plumb', 1], ['Edge protection on the landing until the guard is on', 1], ['Concrete test results received and passing', 1],
      ['Form marks rubbed out on the stair face', 0], ['Concrete splatter cleaned off the wall', 0], ['Leftover form plywood hauled away', 0], ['Curing blankets picked up', 0]] }
  ];
  var PRESSURE = ['The owner’s rep is waiting in the lobby.', 'The truck is booked at noon for the next job.', 'The crew has worked three long days to get here.', 'The owner wants to open on Monday.'];
  var GO = ['Go', 'Go with a written list of the open items and their dates', 'No-go'];
  function handoverStatus(R, H) {
    var critOpen = R.chance(0.25);
    var st = H.items.map(function (it) { return it[1] ? 0 : (R.chance(0.4) ? 1 : 0); });
    if (critOpen) { var cs = H.items.map(function (_, k) { return k; }).filter(function (k) { return H.items[k][1]; }); R.sample(cs, R.int(1, 2)).forEach(function (k) { st[k] = 1; }); }
    return st;
  }
  function checklist(H, st, order) {
    return U.table(['Item', 'Critical?', 'Status'], order.map(function (k) { return [esc(H.items[k][0]), H.items[k][1] ? 'Critical' : 'Non-critical', st[k] ? 'Open' : 'Done']; }), 'Handover readiness checklist');
  }
  var CRIT_RULE = '<p>In this company, an item is <b>critical</b> if it is about safety, if the owner cannot run or use the work safely on day one without it, or if it is a test the law or the contract needs. Everything else is <b>non-critical</b>.</p>';
  function goChoice(R) {
    var H = R.pick(HAND), st = handoverStatus(R, H), order = R.shuffle(H.items.map(function (_, k) { return k; }));
    var critOpen = order.filter(function (k) { return H.items[k][1] && st[k]; }), nonOpen = order.filter(function (k) { return !H.items[k][1] && st[k]; });
    var ans = critOpen.length ? 2 : nonOpen.length ? 1 : 0;
    var names = function (ks) { return ks.map(function (k) { return q(H.items[k][0]); }).join(' and '); };
    var fb = [];
    if (ans === 2) {
      fb.push({ choice: 0, hint: names(critOpen) + (critOpen.length > 1 ? ' are' : ' is') + ' critical and still open, so it is no-go. That is go fever: the owner is waiting and the crew wants to finish, but the checklist decides, not the mood.' });
      fb.push({ choice: 1, hint: names(critOpen) + (critOpen.length > 1 ? ' are' : ' is') + ' critical. A critical item cannot go on the after-handover list. It must be done first.' });
    } else if (ans === 1) {
      fb.push({ choice: 0, hint: names(nonOpen) + (nonOpen.length > 1 ? ' are' : ' is') + ' still open. Go means every item is done. Put the open items on a written list with dates.' });
      fb.push({ choice: 2, hint: 'Every critical item is done. The open items are non-critical, so they can wait on a written list with dates. No-go is for an open critical item.' });
    } else {
      fb.push({ choice: 1, hint: 'Nothing is open, so there is nothing to put on a list. The call is go.' });
      fb.push({ choice: 2, hint: 'Every item is done. The call is go.' });
    }
    return {
      type: 'choice',
      prompt: '<p>' + H.co + ' (fictional) is handing over ' + H.job + ' this morning. ' + R.pick(PRESSURE) + '</p>' + CRIT_RULE + checklist(H, st, order),
      legend: 'What is the handover call?',
      options: GO.slice(),
      answer: ans,
      steps: [['Critical items open', critOpen.length ? names(critOpen) : 'none'], ['Non-critical items open', nonOpen.length ? names(nonOpen) : 'none'], ['Rule', 'Any critical item open: no-go. All critical done and some non-critical open: go with a written list. Everything done: go.']],
      answerText: GO[ans] + '.' + (ans === 1 ? ' The list: ' + names(nonOpen) + ', each with a date.' : ans === 2 ? ' ' + names(critOpen) + ' must be done first.' : ''),
      feedback: fb
    };
  }
  function goMulti(R) {
    var H, st, order;
    do { H = R.pick(HAND); st = handoverStatus(R, H); } while (!H.items.some(function (it, k) { return !it[1] && st[k]; }));
    order = R.shuffle(H.items.map(function (_, k) { return k; }));
    var ans = [], fb = [];
    order.forEach(function (k, i) {
      var it = H.items[k];
      if (!it[1] && st[k]) { ans.push(i); fb.push({ missing: i, hint: q(it[0]) + ' is open and non-critical. Write it on the list with a date.' }); }
      else if (it[1] && st[k]) fb.push({ choice: i, hint: q(it[0]) + ' is critical. A critical item cannot go on the after-handover list. It must be done before handover.' });
      else fb.push({ choice: i, hint: q(it[0]) + ' is already done.' });
    });
    return {
      type: 'multi',
      prompt: '<p>' + H.co + ' (fictional) is getting ready to hand over ' + H.job + '. The crew is writing the list of items that may be finished after handover, each with a date.</p>' + CRIT_RULE + checklist(H, st, order),
      legend: 'Select every item that can go on the after-handover list.',
      options: order.map(function (k) { return H.items[k][0]; }),
      shuffle: false,
      answer: ans,
      steps: [['On the list', ans.map(function (i) { return H.items[order[i]][0]; }).join(', ') + '.'], ['Not on the list', 'Done items need no list. Open critical items must be done before handover, never put on the list.']],
      answerText: 'The list: ' + ans.map(function (i) { return q(H.items[order[i]][0]); }).join(', ') + ', each with a date.',
      feedback: fb
    };
  }

  P.register({
    id: 'reading-go-no-go',
    skill: 'reading',
    title: 'Go or no-go at handover',
    level: 2,
    levels: [2],
    forms: ['choice', 'multi'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (form === 'multi' || (!form && R.chance(0.35))) return goMulti(R);
      return goChoice(R);
    }
  });

  /* ---------------- disputes and a local hiring clause (Reading lesson 20) ---------------- */
  var DISPUTES = [
    { a: 'Kestrel Point Builders', b: 'Cedar Line Framing', what: 'a $600 backcharge for clean-up' },
    { a: 'Stonebridge Builders', b: 'Quorvale Mechanical', what: 'payment for an extra gas line run' },
    { a: 'Riverbend Decks', b: 'a lumber supplier', what: 'a load of warped decking boards' },
    { a: 'Coastline Steel Works', b: 'a general contractor', what: 'the cost of a two-day delay waiting for a crane' },
    { a: 'Lakeview Concrete Forming', b: 'a general contractor', what: 'an extra pour that was never written up' }
  ];
  var DSTEPS = [
    'Talk it out with the other side’s supervisor',
    'Put your side in writing, with the change order, photos and dates',
    'Meet to negotiate with the people on both sides who can decide',
    'Bring in a neutral helper, a mediator, to help both sides agree'
  ];
  var FINAL = [
    { t: 'Ask a private decision-maker, an arbitrator, to decide', note: 'This contract sends a dispute that is still not settled to arbitration.', hint: 'Arbitration is the last step in this contract. It takes time and money, so try the cheaper steps first.' },
    { t: 'Take it to court, where a judge decides', note: 'This contract does not use arbitration.', hint: 'Court is the last step. It is slow and costs more than most extras. Try the cheaper steps first.' }
  ];
  function disputeSteps(R) {
    var d = R.pick(DISPUTES), f = R.pick(FINAL);
    var chain = DSTEPS.concat([f.t]);
    var n = R.int(4, 5);
    var keep = n === 5 ? [0, 1, 2, 3, 4] : R.sample([0, 1, 2, 3], 3).sort().concat([4]);
    var items = keep.map(function (k) { return chain[k]; });
    var fb = [];
    for (var i = 0; i + 1 < items.length; i++) {
      var h = keep[i + 1] === 4 ? f.hint : keep[i + 1] === 3 && keep[i] === 2 ? 'Negotiate first, with the people who can decide. Bring in a mediator only if that fails.' : 'Look again at ' + q(items[i]) + ' and ' + q(items[i + 1]) + '. Which one is faster and cheaper?';
      fb.push({ pair: [i, i + 1], hint: h });
    }
    if (items.length > 2) fb.push({ pair: [0, items.length - 1], hint: f.hint });
    return {
      type: 'order',
      prompt: '<p>' + d.a + ' and ' + d.b + ' (both fictional) do not agree about ' + d.what + '. ' + f.note + '</p><p>Put the steps in order, from the fastest and cheapest to the slowest and most costly.</p>',
      legend: 'First to last. Use the arrow buttons to move a step up or down.',
      items: items,
      steps: items.map(function (t, k) { return ['Step ' + (k + 1), t]; }).concat([['Why', 'Each step costs more time and money than the one before. Most disputes settle at the first or second step.']]),
      answerText: items.join(', then ') + '.',
      feedback: fb
    };
  }

  P.register({
    id: 'reading-dispute-steps',
    skill: 'reading',
    title: 'When the two sides do not agree',
    level: 2,
    levels: [2],
    forms: ['order'],
    make: function (R) { return disputeSteps(R); }
  });

  var HIRE_CO = [['Stonebridge Builders', 'Lakeview Concrete Forming', 'a community centre'], ['Kestrel Point Builders', 'Cedar Line Framing', 'a row of townhouses'], ['Stonebridge Builders', 'Quorvale Mechanical', 'a public works yard'], ['Kestrel Point Builders', 'Coastline Steel Works', 'a school gym']];
  function hireData(R, want) {
    var d;
    for (;;) {
      var n = R.int(5, 9), w = [];
      for (var i = 0; i < n; i++) w.push({ h: R.step(16, 50, 2), loc: R.chance(0.4) });
      var L = 0, T = 0, nl = 0;
      w.forEach(function (x) { T += x.h; if (x.loc) { L += x.h; nl++; } });
      if (nl === 0 || nl === n) continue;
      var p = R.pick([15, 20, 25, 30, 35, 40]);
      var share = Math.round(L * 1000 / T) / 10, heads = Math.round(nl * 1000 / n) / 10;
      if (Math.abs(share - p) < 0.5 || Math.abs(heads - share) < 0.5) continue;
      if (want === 'extra' && share >= p) continue;
      var x = Math.ceil((p * T - 100 * L) / (100 - p));
      if (want === 'extra' && (x < 2 || x > 40)) continue;
      d = { w: w, n: n, L: L, T: T, nl: nl, p: p, share: share, heads: heads, x: x };
      break;
    }
    d.co = R.pick(HIRE_CO);
    return d;
  }
  function hirePrompt(d) {
    return '<p>Subcontract clause (fictional), between ' + d.co[0] + ' and ' + d.co[1] + ' for ' + d.co[2] + ': <i>Each month, at least ' + d.p + '% of the hours worked on site by the Subcontractor’s crew will be worked by local and Indigenous workers.</i></p>' +
      U.table(['Worker', 'Local or Indigenous?', 'Hours'], d.w.map(function (x, k) { return [String(k + 1), x.loc ? 'Yes' : 'No', String(x.h)]; }), 'Crew hours for one week');
  }
  function hireSums(d) {
    var lh = d.w.filter(function (x) { return x.loc; }).map(function (x) { return x.h; });
    return [['Local and Indigenous hours', (lh.length > 1 ? lh.join(' + ') + ' = ' : '') + d.L + ' h'], ['Total hours', d.w.map(function (x) { return x.h; }).join(' + ') + ' = ' + d.T + ' h']];
  }
  function f1(x) { return x.toFixed(1); }
  function hireShare(R) {
    var d = hireData(R, 'share');
    var other = d.T - d.L;
    return {
      type: 'number',
      level: 2,
      prompt: hirePrompt(d) + '<p>What percent of this week’s hours were worked by local and Indigenous workers? Round to 1 decimal place.</p>',
      label: 'Share of hours',
      answer: d.share, dp: 1, tol: 0.1, unit: '%', units: ['%'],
      steps: hireSums(d).concat([['Share', '<span style="white-space:nowrap">' + d.L + ' ÷ ' + d.T + ' × 100</span> = ' + f1(d.share) + '%']]),
      answerText: f1(d.share) + '%',
      feedback: [
        { value: d.heads, hint: 'You counted people. The target is measured in hours: add the local and Indigenous hours, then divide by the total hours.' },
        { value: Math.round(d.L * 1000 / other) / 10, hint: 'You divided by the other workers’ hours only. Divide by the total hours of the whole crew.' },
        { value: d.L, hint: 'That is the number of local and Indigenous hours. Divide it by the total hours, then multiply by 100.' }
      ]
    };
  }
  function hireMeets(R) {
    var d = hireData(R, 'meets');
    var meets = d.share >= d.p, headsMeets = d.heads >= d.p;
    var hint = headsMeets !== meets ? 'Did you count people? ' + d.nl + ' of ' + d.n + ' workers is ' + f1(d.heads) + '%, but the target is measured in hours.' : 'Work out the share of hours: ' + d.L + ' ÷ ' + d.T + ' × 100, then compare it with ' + d.p + '%.';
    return {
      type: 'choice',
      level: 2,
      prompt: hirePrompt(d) + '<p>The target is for the whole month. Is this week on track for the ' + d.p + '% monthly target?</p>',
      legend: 'Choose one answer',
      options: ['Yes, this week is on track', 'No, this week is not on track'],
      answer: meets ? 0 : 1,
      steps: hireSums(d).concat([['Share', d.L + ' ÷ ' + d.T + ' × 100 = ' + f1(d.share) + '%'], ['Compare', f1(d.share) + '% is ' + (meets ? 'at least' : 'less than') + ' ' + d.p + '%, so this week is ' + (meets ? '' : 'not ') + 'on track.']]),
      answerText: (meets ? 'Yes. ' : 'No. ') + f1(d.share) + '% of the hours this week, against a monthly target of ' + d.p + '%.',
      feedback: [{ choice: meets ? 1 : 0, hint: hint }]
    };
  }
  function hireExtra(R) {
    var d = hireData(R, 'extra');
    var t = d.p / 100, gap = d.p * d.T / 100 - d.L;
    var noGrow = Math.ceil((d.p * d.T - 100 * d.L) / 100);
    var whole = Math.ceil((d.p * d.T - d.L) / (1 - d.p));
    return {
      type: 'number',
      level: 3,
      prompt: hirePrompt(d) + '<p>The crew is under the target. It will add hours worked only by local and Indigenous workers. What is the fewest whole hours it must add to reach ' + d.p + '%? Remember that the added hours also add to the total.</p>' +
        '<p>Use: extra hours = (target as a decimal × total hours − local hours) ÷ (1 − target as a decimal). Then round up to a whole hour.</p>',
      label: 'Extra local hours',
      answer: d.x, dp: 0, unit: 'h', units: ['h'], unitName: 'hours',
      steps: hireSums(d).concat([
        ['Share now', d.L + ' ÷ ' + d.T + ' × 100 = ' + f1(d.share) + '%, under ' + d.p + '%'],
        ['Extra hours', '<span style="white-space:nowrap">(' + trim(t, 2) + ' × ' + d.T + ' − ' + d.L + ') ÷ (1 − ' + trim(t, 2) + ')</span> = ' + trim(gap, 2) + ' ÷ ' + trim(1 - t, 2) + ' = ' + trim(gap / (1 - t), 2)],
        ['Round up', d.x + ' h. Check: (' + d.L + ' + ' + d.x + ') ÷ (' + d.T + ' + ' + d.x + ') × 100 = ' + f1(Math.round((d.L + d.x) * 1000 / (d.T + d.x)) / 10) + '%']
      ]),
      answerText: d.x + ' h',
      feedback: [
        { value: noGrow, hint: 'This forgets that the added hours also make the total bigger. Divide the gap by (1 − ' + trim(t, 2) + ').' },
        { value: whole, hint: 'Write the target as a decimal, ' + trim(t, 2) + ', not as the whole number ' + d.p + '.' },
        { value: d.x - 1, hint: 'Round up. With one hour less, the share is still under ' + d.p + '%.' }
      ]
    };
  }

  P.register({
    id: 'reading-local-hire-percent',
    skill: 'reading',
    title: 'Check a local hiring target',
    level: 2,
    levels: [2, 3],
    forms: ['share', 'meets', 'extra'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = level === 3 ? 'extra' : (R.chance(0.6) ? 'share' : 'meets');
      if (form === 'extra') return hireExtra(R);
      if (form === 'meets') return hireMeets(R);
      return hireShare(R);
    }
  });

  /* ---------------- quote, proposal or construction RFI (Reading lesson 21) ---------------- */
  var QB = ['Request for a quote', 'Request for a proposal', 'Construction RFI'];
  /* b: 0 quote, 1 proposal, 2 construction RFI. l: 1 plain, 2 harder. */
  var QR = [
    { t: 'Please price 12 primed steel pipe guard posts as shown on the guard detail, delivered by April 2.', b: 0, l: 1 },
    { t: 'Send us your price for 40 sheets of 19 mm plywood, delivered Tuesday.', b: 0, l: 1 },
    { t: 'Price 30 m of 100 mm PVC drain pipe and 10 couplings, picked up at your yard.', b: 0, l: 1 },
    { t: 'What is your price to supply and install 6 interior doors from the door schedule on A-601?', b: 0, l: 1 },
    { t: 'Quote 18 m³ of 25 MPa concrete, delivered to the site on the 14th at 7:00.', b: 0, l: 2 },
    { t: 'Give us a price to paint the 4 hollow metal door frames listed in the schedule, one finish colour.', b: 0, l: 2 },
    { t: 'Please price 200 joist hangers, the model on the hardware schedule.', b: 0, l: 2 },
    { t: 'Price the rental of a 19 ft scissor lift for two weeks, delivered and picked up.', b: 0, l: 2 },
    { t: 'Water pools at the loading door every time it rains. Tell us how you would fix it, how long it would take and what it would cost.', b: 1, l: 1 },
    { t: 'The owner wants the shop to stay open during the work. Send us a plan for phasing the work, with a schedule and a price.', b: 1, l: 1 },
    { t: 'Our old boiler keeps tripping. Tell us what you would replace it with, and give us a plan and a price.', b: 1, l: 1 },
    { t: 'We need safe roof access for the maintenance crew. Propose a design, a schedule and a price.', b: 1, l: 1 },
    { t: 'The hall floor is cold in winter. Tell us your options, which one you recommend, and what each costs.', b: 1, l: 2 },
    { t: 'We want less waste going to the landfill on our jobs. Send us a plan for sorting and hauling, and your price.', b: 1, l: 2 },
    { t: 'The mezzanine needs a guard. Show us how you would build it, how long it would take and the price.', b: 1, l: 2 },
    { t: 'Tell us how you would cut the noise from the rooftop units, with a schedule and a price for your approach.', b: 1, l: 2 },
    { t: 'A-101 shows the counter 600 mm deep, but Detail 2 on A-301 shows 650 mm. Which depth is correct?', b: 2, l: 1 },
    { t: 'The shop primes the guard and the painter primes bare steel on site. Who touches up bare or damaged spots on the guard after it is installed?', b: 2, l: 1 },
    { t: 'M-201 and A-301 show the pipe sleeve in different places in the same wall. Which location is correct?', b: 2, l: 1 },
    { t: 'The door schedule lists door D4, but D4 is not on the floor plan. Where does it go?', b: 2, l: 1 },
    { t: 'The structural plan shows a beam where the mechanical plan shows the duct passing through. Can the duct go under the beam?', b: 2, l: 2 },
    { t: 'Detail 7 calls for a product that is no longer made. What may we use instead?', b: 2, l: 2 },
    { t: 'The spec section for rough carpentry does not say which nails to use for the sheathing. Which nails do you want?', b: 2, l: 2 },
    { t: 'The finish schedule says room 104 gets tile, but the room data sheet says vinyl. Which is correct?', b: 2, l: 2 }
  ];
  var QWHY = [
    'names an exact item, how many and when. The sender only wants a price for exactly that, so it is a request for a quote',
    'gives a need or a problem and asks how you would do it, how long and what it costs, so it is a request for a proposal',
    'is a question about the drawings or specs. A contractor sends it to the design team, so it is a construction RFI'
  ];
  function quoteOrRfi(R, level) {
    var pool = QR.filter(function (x) { return level > 1 || x.l === 1; }), picks;
    do { picks = R.sample(pool, level === 1 ? 6 : 8); } while ([0, 1, 2].some(function (b) { return !picks.some(function (x) { return x.b === b; }); }));
    var fb = [];
    picks.forEach(function (x, ci) { [0, 1, 2].forEach(function (w) { if (w !== x.b) fb.push({ card: ci, bucket: w, hint: q(x.t) + ' ' + QWHY[x.b] + '.' }); }); });
    return {
      type: 'classify',
      prompt: '<p>A <b>request for a quote</b> gives an exact item or job and asks for a price. A <b>request for a proposal</b> gives a need and asks for your plan and your price. A <b>construction RFI</b> is a question about the drawings or specs.</p>',
      legend: 'Which kind of request is each one?',
      cards: picks.map(function (x) { return x.t; }),
      buckets: QB.slice(),
      answer: picks.map(function (x) { return x.b; }),
      steps: QB.map(function (b, bi) { var l = picks.filter(function (x) { return x.b === bi; }).map(function (x) { return q(x.t); }); return [b, l.length ? l.join(', ') : 'none']; }),
      answerText: QB.map(function (b, bi) { return b + ': ' + picks.filter(function (x) { return x.b === bi; }).map(function (x) { return q(x.t); }).join(', '); }).join('. ') + '.',
      feedback: fb
    };
  }

  P.register({
    id: 'reading-quote-proposal-or-rfi',
    skill: 'reading',
    title: 'Quote, proposal or construction RFI?',
    level: 1,
    levels: [1, 2],
    forms: ['classify'],
    make: function (R, level) { return quoteOrRfi(R, level); }
  });

  /* ---------------- exit width from occupant load (Reading lesson 23) ----------------
     reading-exit-width: the total exit width a floor area needs, and the most one exit may count for.
     Rates and Sentence numbers: BC Building Code 2024, Division B, Article 3.4.3.2., Sentences (1) and (7),
     read 2026-11-09. Steeper stairs are labelled existing stairs in an older building, since Article 3.4.6.8. (Sentences (1) and (2))
     limits a new Part 3 stair to a 125 to 180 mm rise and a run of at least 280 mm. Floor areas, loads and exits are fictional. Width is worked in tenths of a mm, so no float noise. */
  var XUSE = [
    { u: 'an office floor', g: 'business and personal services' },
    { u: 'the sales floor of a store', g: 'mercantile' },
    { u: 'a restaurant dining room', g: 'assembly' },
    { u: 'a classroom floor in a school', g: 'assembly' },
    { u: 'a workshop floor', g: 'industrial' },
    { u: 'a warehouse floor', g: 'industrial' },
    { u: 'an apartment floor', g: 'residential' }
  ];
  /* r10: the rate in tenths of a mm per person. */
  var XTYPE = [
    { k: 'door', r10: 61, what: 'doorways', words: 'doorways' },
    { k: 'corr', r10: 61, what: 'corridors', words: 'exit corridors' },
    { k: 'stair', r10: 80, what: 'stairs', rise: [160, 165, 170, 175, 180], run: [280, 285, 290, 300] },
    { k: 'steep', r10: 92, what: 'stairs', rise: [185, 190, 195, 200], run: [250, 255, 260, 270, 280] }
  ];
  function xRule(t) {
    if (t.k === 'stair') return '8 mm per person for a stair whose steps rise not more than 180 mm and run not less than 280 mm (Clause 3.4.3.2.(1)(b))';
    if (t.k === 'steep') return '9.2 mm per person for any other stair (Clause 3.4.3.2.(1)(c))';
    return '6.1 mm per person for doorways, corridors and passageways (Clause 3.4.3.2.(1)(a))';
  }
  function xMm10(v10) { return trim(v10 / 10, 1); }
  function xCase(R, nx) {
    var use = R.pick(XUSE), t = R.pick(XTYPE);
    var load = nx === 1 ? R.int(30, 60) : R.int(6, 120) * 5;
    var d = { use: use, t: t, load: load, nx: nx };
    if (t.rise) { d.rise = R.pick(t.rise); d.run = R.pick(t.run); }
    d.w10 = load * t.r10;                       /* exact width in tenths of a mm */
    d.W = Math.ceil(d.w10 / 10);                /* rounded up to a whole mm */
    d.down = Math.floor(d.w10 / 10);
    return d;
  }
  function xExitWords(d) {
    if (d.t.rise) return 'stairs whose steps have a <b>rise of ' + d.rise + ' mm</b> and a <b>run of ' + d.run + ' mm</b>';
    return d.t.words;
  }
  function xIntro(d) {
    return '<p>' + d.use.u.charAt(0).toUpperCase() + d.use.u.slice(1) + ' (a fictional ' + d.use.g + ' occupancy in a Part 3 building) has an <b>occupant load of ' + d.load + ' persons</b>. The exits that serve it are ' + xExitWords(d) + '.</p>' +
      '<p>Article 3.4.3.2. of the BC Building Code multiplies the occupant load by 6.1 mm per person for doorways and corridors, 8 mm for a stair whose steps rise not more than 180 mm and run not less than 280 mm, and 9.2 mm for any other stair.</p>' +
      (d.t.k === 'steep' ? '<p>These are existing stairs in an older building. A new Part 3 stair must rise 125 to 180 mm and run at least 280 mm (Sentences 3.4.6.8.(1) and (2)), so the 9.2 mm rate is for stairs like these.</p>' : '');
  }
  function xSteps(d) {
    var s = [['Pick the rate', 'The exits are ' + d.t.what + (d.t.rise ? ' with a ' + d.rise + ' mm rise and a ' + d.run + ' mm run' : '') + '. Use ' + xRule(d.t) + '.'],
      ['Multiply', d.load + ' × ' + xMm10(d.t.r10) + ' = ' + xMm10(d.w10) + ' mm']];
    if (d.w10 % 10) s.push(['Round up', xMm10(d.w10) + ' mm rounds up to ' + trim(d.W, 0) + ' mm, so the width is never less than the Code number.']);
    return s;
  }
  function exitWidth(R) {
    var d = xCase(R, 2), fb = [];
    if (d.t.k === 'stair' || d.t.k === 'steep') { var dr = Math.ceil(d.load * 61 / 10); if (dr !== d.W) fb.push({ value: dr, hint: 'That is the doorway rate, 6.1 mm per person. These exits are stairs, so use ' + (d.t.k === 'stair' ? '8' : '9.2') + ' mm per person.' }); }
    if (d.t.k === 'steep') { var s8 = Math.ceil(d.load * 80 / 10); if (s8 !== d.W) fb.push({ value: s8, hint: 'The steps rise ' + d.rise + ' mm and run ' + d.run + ' mm. The 8 mm rate is only for steps that rise not more than 180 mm and run not less than 280 mm. Use 9.2 mm per person.' }); }
    if (d.t.k === 'stair') { var s9 = Math.ceil(d.load * 92 / 10); fb.push({ value: s9, hint: 'These steps rise not more than 180 mm and run not less than 280 mm, so they get the 8 mm rate, not 9.2 mm.' }); }
    if (d.t.k === 'door' || d.t.k === 'corr') fb.push({ value: d.load * 8, hint: 'That is the rate for a stair. ' + d.t.what.charAt(0).toUpperCase() + d.t.what.slice(1) + ' use 6.1 mm per person.' });
    if (d.w10 % 10) {
      if (!fb.some(function (f) { return f.value === d.down; })) fb.push({ value: d.down, hint: 'Round up, not down. ' + trim(d.down, 0) + ' mm is less than the ' + xMm10(d.w10) + ' mm the Code asks for.' });
      fb.push({ value: d.w10 / 10, hint: 'Right working. Now round ' + xMm10(d.w10) + ' up to a whole millimetre.' });
    }
    fb = fb.filter(function (f, i) { return f.value !== d.W && fb.findIndex(function (g) { return g.value === f.value; }) === i; });
    return {
      type: 'number', level: 3,
      prompt: xIntro(d) + '<p>What is the <b>minimum total width</b> the exits must give together, in millimetres? If your answer has a decimal, round up to a whole millimetre.</p>',
      label: 'Total exit width',
      answer: d.W, dp: 0, unit: 'mm', units: ['mm'],
      steps: xSteps(d).concat([['Then', 'This is the width all the exits give together. Each exit must also meet the minimum width in Table 3.4.3.2.-A. The larger number wins.']]),
      answerText: trim(d.W, 0) + ' mm',
      feedback: fb
    };
  }
  function exitHalf(R) {
    var nx = R.pick([1, 2, 2, 3, 3]), d = xCase(R, nx), fb = [];
    var half = Math.ceil(d.W / 2), ans = nx === 1 ? d.W : half;
    var how = nx === 1 ? 'The designer’s code review says <b>one exit</b> is enough for this small floor area.' : 'The designer’s code review says <b>' + nx + ' exits are required</b>.';
    if (nx === 1) fb.push({ value: half, hint: 'Sentence 3.4.3.2.(7) applies only when more than one exit is required. Here one exit is enough, so it must give the whole ' + trim(d.W, 0) + ' mm.' });
    else {
      fb.push({ value: d.W, hint: 'That is the total for all the exits. Sentence 3.4.3.2.(7) says that when more than one exit is required, each exit counts for not more than one half of the required width.' });
      if (nx === 3) { var third = Math.ceil(d.W / 3); if (third !== ans) fb.push({ value: third, hint: 'Sentence 3.4.3.2.(7) says one half, not one third. With 3 exits, each still counts for not more than half of ' + trim(d.W, 0) + ' mm.' }); }
      if (d.W % 2 && half - 1 !== ans) fb.push({ value: half - 1, hint: 'Round up, not down. ' + trim(half - 1, 0) + ' mm is less than half of ' + trim(d.W, 0) + ' mm.' });
    }
    if (d.t.k !== 'door' && d.t.k !== 'corr') {
      var dr = Math.ceil(d.load * 61 / 10), wrongRate = nx === 1 ? dr : Math.ceil(dr / 2);
      if (wrongRate !== ans) fb.push({ value: wrongRate, hint: 'That uses the doorway rate, 6.1 mm per person. These exits are stairs, so use ' + (d.t.k === 'stair' ? '8' : '9.2') + ' mm per person.' });
    }
    fb = fb.filter(function (f, i) { return f.value !== ans && fb.findIndex(function (g) { return g.value === f.value; }) === i; });
    var steps = xSteps(d);
    if (nx === 1) steps.push(['One exit', 'Only one exit is required, so Sentence 3.4.3.2.(7) does not apply. That exit counts for the whole ' + trim(d.W, 0) + ' mm.']);
    else steps.push(['Half rule', 'More than one exit is required, so each counts for not more than half (Sentence 3.4.3.2.(7)). ' + trim(d.W, 0) + ' ÷ 2 = ' + trim(d.W / 2, 1) + (d.W % 2 ? ', rounded up to ' + trim(half, 0) : '') + ' mm.' + (nx === 3 ? ' With 3 exits it is still half, not a third.' : '')]);
    steps.push(['Then', 'Check each exit against the minimum width in Table 3.4.3.2.-A. The larger number wins.']);
    return {
      type: 'number', level: 3,
      prompt: xIntro(d) + '<p>' + how + '</p><p>First find the minimum total exit width, rounded up to a whole millimetre. Then: what is the <b>most width any one exit may be counted for</b>, in millimetres? Round up to a whole millimetre.</p>',
      label: 'Most one exit counts for',
      answer: ans, dp: 0, unit: 'mm', units: ['mm'],
      steps: steps,
      answerText: trim(ans, 0) + ' mm',
      feedback: fb
    };
  }

  P.register({
    id: 'reading-exit-width',
    skill: 'reading',
    title: 'Exit width from the occupant load',
    level: 3,
    levels: [3],
    forms: ['width', 'half'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = R.chance(0.5) ? 'width' : 'half';
      return form === 'half' ? exitHalf(R) : exitWidth(R);
    }
  });

  /* ---------------- map and site plan scales (Reading lesson 26, Digital lesson 4) ----------------
     reading-map-scale: ground distance from a map length, map length from a ground distance, and the largest
     listed scale that fits a site on a sheet. Ratio scales only. All distances are worked in whole centimetres
     or tenths, so no float noise. */
  var MS = [200, 500, 1000, 2500, 5000, 10000, 20000, 50000];
  function msName(d) { return '1:' + String(d).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function msNum(d) { return U.fmt(d, 0); }
  function msPick(R, level) { return level === 1 ? R.pick([200, 500, 1000]) : level === 2 ? R.pick([1000, 2500, 5000, 10000]) : R.pick([10000, 20000, 50000]); }
  function msLen(R, level) { return level === 3 ? R.int(2, 40) / 2 : R.int(1, 30); }
  function msKind(D) { return D <= 2500 ? { doc: 'site plan', on: 'plan', thing: 'A fence line is ', end: ' long on the ground' } : { doc: D >= 10000 ? 'topographic map' : 'map', on: 'map', thing: 'Two points are ', end: ' apart on the ground' }; }
  function msGround(R, level) {
    var D = msPick(R, level), L = msLen(R, level), km = level === 3;
    var cm = L * D, m = cm / 100, ans = km ? cm / 100000 : m;
    var fb = [];
    fb.push({ value: cm, hint: L + ' × ' + msNum(D) + ' = ' + msNum(cm) + ' is in centimetres. Divide by 100 to get metres' + (km ? ', then by 1000 to get kilometres.' : '.') });
    if (km) fb.push({ value: m, hint: msNum(m) + ' is in metres. Divide by 1000 to get kilometres.' });
    else if (m / 10 !== ans) fb.push({ value: m / 10, hint: 'There are 100 cm in a metre, not 1000. Divide ' + msNum(cm) + ' cm by 100.' });
    var lab = km ? 'kilometres' : 'metres';
    return {
      type: 'number', level: level,
      prompt: '<p>A ' + msKind(D).doc + ' is drawn at <b>' + msName(D) + '</b>. You measure <b>' + trim(L, 1) + ' cm</b> on the ' + msKind(D).on + '. How far is that on the ground, in ' + lab + '?</p>',
      label: 'Ground distance',
      answer: ans, dp: 3, tol: 0, unit: km ? 'km' : 'm', units: km ? ['km', 'kilometres', 'kilometers', 'kilometre'] : ['m'], unitName: lab,
      steps: [['Multiply by the scale number', trim(L, 1) + ' cm × ' + msNum(D) + ' = ' + msNum(cm) + ' cm on the ground']].concat(
        [['Change to metres', msNum(cm) + ' ÷ 100 = ' + trim(m, 2) + ' m']],
        km ? [['Change to kilometres', trim(m, 2) + ' ÷ 1000 = ' + trim(ans, 3) + ' km']] : []),
      answerText: trim(ans, 3) + (km ? ' km' : ' m'),
      feedback: fb.filter(function (f) { return f.value !== ans; })
    };
  }
  function msMap(R, level) {
    var D = msPick(R, level), L = msLen(R, level), km = level === 3;
    var cm = L * D, m = cm / 100, G = km ? cm / 100000 : m;
    var fb = [];
    fb.push({ value: G * D, hint: 'You multiplied. The map is smaller than the ground, so divide by the scale number.' });
    var noConv = km ? G / D : m / D;
    if (noConv !== L) fb.push({ value: noConv, hint: 'Change the ground distance to centimetres first: ' + (km ? '× 1000 to get metres, then × 100.' : '× 100.') + ' Then divide by ' + msNum(D) + '.' });
    if (km) { var halfConv = m / D; if (halfConv !== L && halfConv !== noConv) fb.push({ value: halfConv, hint: 'You changed kilometres to metres but stopped there. Multiply by 100 more to get centimetres, then divide by ' + msNum(D) + '.' }); }
    fb = fb.filter(function (f, i) { return f.value !== L && fb.findIndex(function (g) { return g.value === f.value; }) === i; });
    var steps = [];
    if (km) steps.push(['Change to metres', trim(G, 3) + ' km × 1000 = ' + msNum(m) + ' m']);
    steps.push(['Change to centimetres', msNum(m) + ' m × 100 = ' + msNum(cm) + ' cm']);
    steps.push(['Divide by the scale number', msNum(cm) + ' ÷ ' + msNum(D) + ' = ' + trim(L, 1) + ' cm on the ' + msKind(D).on]);
    return {
      type: 'number', level: level,
      prompt: '<p>A ' + msKind(D).doc + ' is drawn at <b>' + msName(D) + '</b>. ' + msKind(D).thing + '<b>' + (km ? trim(G, 3) + ' km' : trim(m, 2) + ' m') + '</b>' + msKind(D).end + '. How long is that on the ' + msKind(D).on + ', in centimetres?</p>',
      label: 'Length on the ' + msKind(D).on,
      answer: L, dp: 1, tol: 0, unit: 'cm', units: ['cm'],
      steps: steps,
      answerText: trim(L, 1) + ' cm',
      feedback: fb
    };
  }
  var MSHEET = [[20, 28], [18, 24], [25, 35], [40, 28], [30, 20], [24, 18]];
  function msFits(R, level) {
    var sh = R.pick(MSHEET), w = sh[0], h = sh[1];
    var lo = level === 1 ? 0 : level === 2 ? 2 : 4;          /* first scale in the list of options */
    var nOpt = 4;
    var opts = MS.slice(lo, lo + nOpt);
    if (opts.length < nOpt) opts = MS.slice(MS.length - nOpt);
    var ai = R.int(0, nOpt - 1);                              /* the answer: any listed scale, the first and the last included */
    var Da = opts[ai], Dp = ai > 0 ? opts[ai - 1] : 0, km = level === 3;
    /* site width W (in cm on the ground): fits at Da, does not fit at Dp. Site height fits at Da. Stepped to a round number. */
    var step = km ? 10000 : (level === 1 ? 500 : 1000);      /* 0.1 km, 5 m or 10 m */
    var wMax = Math.floor(w * Da / step);
    var wMin = ai > 0 ? Math.floor(w * Dp / step) + 1 : Math.max(1, Math.ceil(wMax / 2));   /* first option: it fits, nothing larger is listed */
    var W = R.int(wMin, wMax) * step;
    var hMax = Math.floor(h * Da / step), H = R.int(Math.max(1, Math.ceil(hMax / 2)), hMax) * step;
    function sz(x) { return km ? trim(x / 100000, 1) + ' km' : trim(x / 100, 0) + ' m'; }
    function onSheet(x, D) { return x / D; }
    function fits(D) { return onSheet(W, D) <= w && onSheet(H, D) <= h; }
    var labels = opts.map(msName), fb = [];
    opts.forEach(function (D, i) {
      if (i === ai) return;
      var a = trim(onSheet(W, D), 2), b = trim(onSheet(H, D), 2);
      if (i > ai) fb.push({ choice: i, hint: 'At ' + msName(D) + ' the site does fit (' + a + ' × ' + b + ' cm), but it is drawn smaller than it needs to be. A larger scale shows more detail. Pick the largest that still fits.' });
      else fb.push({ choice: i, hint: 'At ' + msName(D) + ' the site is ' + a + ' cm wide, more than the ' + w + ' cm of space. It does not fit.' });
    });
    var steps = [['Change the site to centimetres', sz(W) + ' = ' + msNum(W) + ' cm wide, ' + sz(H) + ' = ' + msNum(H) + ' cm tall']];
    opts.forEach(function (D) {
      steps.push([msName(D), msNum(W) + ' ÷ ' + msNum(D) + ' = ' + trim(onSheet(W, D), 2) + ' cm wide, ' + msNum(H) + ' ÷ ' + msNum(D) + ' = ' + trim(onSheet(H, D), 2) + ' cm tall: ' + (fits(D) ? 'fits' : 'does not fit')]);
    });
    steps.push(['Pick', msName(Da) + ' is the largest scale that fits. A larger scale (a smaller number after the colon) shows more detail.']);
    return {
      type: 'choice', level: level,
      prompt: '<p>A ' + (km ? 'map area' : 'site') + ' is <b>' + sz(W) + ' wide</b> and <b>' + sz(H) + ' tall</b>. The space on the sheet is <b>' + w + ' cm wide</b> and <b>' + h + ' cm tall</b>. The width goes across the sheet.</p><p>Which listed scale shows it as big as possible and still fits?</p>',
      legend: 'Pick the scale.',
      options: labels,
      answer: ai,
      shuffle: false,
      steps: steps,
      answerText: msName(Da),
      feedback: fb
    };
  }

  P.register({
    id: 'reading-map-scale',
    skill: 'reading',
    title: 'Map and site plan scales',
    level: 1,
    levels: [1, 2, 3],
    forms: ['ground', 'map', 'fits'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = R.pick(level === 1 ? ['ground', 'ground', 'map'] : ['ground', 'map', 'fits']);
      if (form === 'fits') return msFits(R, level);
      if (form === 'map') return msMap(R, level);
      return msGround(R, level);
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
