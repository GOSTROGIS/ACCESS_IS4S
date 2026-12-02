/* Digital practice generators for the IS4S practice engine (brand/practice.js).
   digital-ai-type-match: sort site AI tools into four jobs, writes or draws, predicts, recognizes, runs a machine or a step (lesson 22).
   digital-ai-check-or-act: decide what happens next with an AI output (lesson 22).
   digital-ai-trial-payback: does a two-week AI tool trial pay, and keep, trial longer or drop (lesson 16).
   digital-skill-matrix-assign: pick a lead for each task from a skills matrix by the company's rules (lesson 18).
   digital-pick-latest-file: pick the current file by the company's file-name rule (lesson 1).
   All companies, people and jobs are fictional. All numbers are practice numbers. */
(function (root) {
  'use strict';
  var P = root.IS4SPractice || (typeof require === 'function' ? require('../practice.js') : null);
  var U = P.util, esc = U.esc, trim = U.trim, money = U.money;
  function q(s) { return '‘' + String(s).replace(/\.$/, '') + '’'; }
  /* money with the minus sign in front of the dollar sign */
  function sm(x) { return x < 0 ? '−' + money(-x) : money(x); }

  /* ---------------- four jobs AI does ---------------- */
  var TYPES = ['Writes or draws new things', 'Predicts what will happen', 'Recognizes things in photos and sound', 'Runs a machine or a step by itself'];
  var WHY_TYPE = [
    'makes something new that did not exist before: text, a picture or a plan. That is writing or drawing.',
    'looks at numbers over time to say what will happen next. That is a prediction.',
    'spots or names something in a picture or a sound right now. That is recognizing.',
    'does the action itself, with no person pressing each button. That is running a machine or a step.'
  ];
  var TOOLS = [
    [ // writes or draws
      'A chatbot drafts a toolbox talk on ladder safety.',
      'An AI meeting summary lists the action items after a coordination call.',
      'An app draws three layout options for a shop floor from a hand sketch.',
      'A chatbot writes a first draft of the risk list for a pump install.',
      'An assistant drafts an email to a supplier about a late order.'
    ],
    [ // predicts
      'A telematics system warns that a loader’s hydraulic pump may fail within 50 operating hours.',
      'A scheduling tool warns that Friday’s crane delivery will probably be late.',
      'A cost tool reads past jobs and warns that this job will likely run over budget.',
      'A sensor system on a shop compressor warns that a bearing is likely to wear out next month.',
      'A planning tool reads the forecast and warns that Thursday’s concrete pour will probably be rained out.'
    ],
    [ // recognizes
      'A gate camera flags a worker with no hard hat.',
      'A camera flags a person inside the pump boom’s swing zone.',
      'A tablet app counts the electrical boxes installed on level 2 from progress photos.',
      'An app turns the foreman’s voice note into typed text.',
      'A phone app reads the serial number off a pump nameplate in a photo.'
    ],
    [ // runs
      'A grade-control system holds the excavator bucket to the design depth by itself.',
      'A saw cuts a list of 40 lengths with no one pressing start for each cut.',
      'A robot welder follows a programmed path around a bracket.',
      'A plasma table cuts base plates from a drawing file with no one guiding the torch.',
      'A conveyor sorter pushes each bundle of studs to the right bay by itself.'
    ]
  ];
  function typeHint(c, w) {
    if (c === 1 && w === 2) return 'It looks at numbers over time to say what will happen next. That is a prediction, not recognizing.';
    if (c === 2 && w === 1) return 'It spots something in a picture or a sound right now. That is recognizing, not a prediction.';
    return 'This tool ' + WHY_TYPE[c];
  }

  function typeMatch(R) {
    var pick = [0, 1, 2, 3].map(function (c) { return { t: R.pick(TOOLS[c]), c: c }; });
    pick = R.shuffle(pick);
    var fb = [];
    pick.forEach(function (x, i) { for (var w = 0; w < 4; w++) if (w !== x.c) fb.push({ left: i, right: w, hint: typeHint(x.c, w) }); });
    return {
      type: 'match',
      level: 1,
      prompt: '<p>Each tool below is used on a site or in a shop. Ask: what does the tool give me? New text or pictures, a warning about the future, a name or count for what is there now, or an action?</p>',
      legend: 'Match each tool to the job it does. Each job is used once.',
      left: pick.map(function (x) { return x.t; }),
      right: TYPES.slice(),
      answer: pick.map(function (x) { return x.c; }),
      steps: pick.map(function (x) { return [TYPES[x.c], x.t + ' It ' + WHY_TYPE[x.c].split('. That')[0] + '.']; }),
      answerText: pick.map(function (x) { return q(x.t) + ': ' + TYPES[x.c].toLowerCase(); }).join('. ') + '.',
      feedback: fb
    };
  }

  function typeClassify(R) {
    var cards = [0, 1, 2, 3].map(function (c) { return { t: R.pick(TOOLS[c]), c: c }; });
    var rest = [];
    TOOLS.forEach(function (list, c) { list.forEach(function (t) { if (!cards.some(function (x) { return x.t === t; })) rest.push({ t: t, c: c }); }); });
    cards = R.shuffle(cards.concat(R.sample(rest, 2)));
    var fb = [];
    cards.forEach(function (x, i) { for (var w = 0; w < 4; w++) if (w !== x.c) fb.push({ card: i, bucket: w, hint: typeHint(x.c, w) }); });
    return {
      type: 'classify',
      level: 2,
      prompt: '<p>Six AI tools a crew might meet this year. Sort each one by the job it does for you. A job can have more than one tool.</p>',
      legend: 'Which job does each tool do?',
      cards: cards.map(function (x) { return x.t; }),
      buckets: TYPES.slice(),
      answer: cards.map(function (x) { return x.c; }),
      steps: TYPES.map(function (b, bi) {
        var list = cards.filter(function (x) { return x.c === bi; }).map(function (x) { return x.t.replace(/\.$/, ''); });
        return [b, list.length ? list.join('. ') + '.' : 'none'];
      }).concat([['Test', 'New text or pictures: writes. A warning about the future: predicts. A name or count for what is there now: recognizes. An action: runs.']]),
      answerText: TYPES.map(function (b, bi) { var l = cards.filter(function (x) { return x.c === bi; }); return l.length ? b + ': ' + l.map(function (x) { return q(x.t); }).join(', ') : ''; }).filter(Boolean).join('. ') + '.',
      feedback: fb
    };
  }

  P.register({
    id: 'digital-ai-type-match',
    skill: 'digital',
    title: 'Which job does this AI tool do?',
    level: 1,
    levels: [1, 2],
    forms: ['match', 'classify'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = level === 1 ? 'match' : 'classify';
      return form === 'match' ? typeMatch(R) : typeClassify(R);
    }
  });

  /* ---------------- check or act ---------------- */
  var NEXT = ['Act now, then check', 'Draft: a person checks before use', 'A qualified person must verify', 'Do not use: privacy or policy problem'];
  var NEXT_WHY = [
    'someone may be in danger right now, so stop the hazard first and check the system after',
    'it is a draft that can be wrong, so a person checks it before anyone uses it',
    'a wrong number here can hurt someone or cost real money, so a qualified person checks it before anyone relies on it',
    'it holds private information in the wrong place or breaks the employer’s AI rules, so it is not used'
  ];
  /* t: the AI output, l: 1 plain or 2 harder, why: the reason for its bucket */
  var OUTPUTS = [
    [ // act now
      { t: 'The exclusion-zone camera alarms: a person is inside the pump boom’s swing zone.', l: 1, why: 'When someone is in danger right now, stop the work first and check the system after.' },
      { t: 'The camera on the crane alarms that someone is walking under the load.', l: 1, why: 'A person under a load is in danger now. Stop the lift first, then check what the camera saw.' },
      { t: 'The AI camera on a loader alarms that a person is behind the machine.', l: 1, why: 'Stop the loader first. A false alarm costs a minute. A missed person can cost a life.' },
      { t: 'A smoke-spotting camera in the shop flags smoke near the paint booth.', l: 2, why: 'Fire can spread in seconds. Act on the alarm first, then find out whether it was real.' },
      { t: 'A fall-detection app on a worker’s phone flags that the worker fell and has not moved.', l: 2, why: 'Someone may be hurt right now. Go to them or call for help first, then check the app.' },
      { t: 'A camera flags a worker at the open edge of the second floor with no harness.', l: 2, why: 'A fall can happen any second. Get the worker back from the edge first, then check the system.' }
    ],
    [ // draft
      { t: 'An AI meeting summary lists “framing inspection booked for Thursday”.', l: 1, why: 'A summary can get a day wrong. Check it with the person who booked the inspection before the crew plans around it.' },
      { t: 'A tablet app counts 46 boxes installed on level 2 from progress photos.', l: 1, why: 'A photo count can miss boxes in the dark or behind insulation. A person checks it before it goes on a claim.' },
      { t: 'A chatbot drafts the risk list for a pump install.', l: 1, why: 'An AI risk list is a first draft. Check it against your own list and the site before you use it.' },
      { t: 'A chatbot drafts a toolbox talk handout on ladder use.', l: 1, why: 'It is a draft. A person checks the rules in it against the official source before the talk.' },
      { t: 'A scheduling tool predicts the crane delivery will be a day late.', l: 2, why: 'A prediction is a reason to check, not a fact. Call the supplier before you move the crew.' },
      { t: 'An AI tool turns the foreman’s voice note into a written daily report.', l: 2, why: 'Speech-to-text can mishear numbers and names. The foreman reads it before it is signed.' }
    ],
    [ // qualified person verifies
      { t: 'A chatbot gives a torque value for the anchor bolts on a column base plate.', l: 1, why: 'A wrong torque can kill. Check the manufacturer’s spec or ask the journeyperson.' },
      { t: 'A chatbot gives a wire size for a new 40 A circuit.', l: 1, why: 'A wrong wire size can start a fire. The electrician checks it against the code and the drawings.' },
      { t: 'A chatbot gives the pipe size for a new gas line to a furnace.', l: 1, why: 'Gas work is checked by a qualified gas fitter. A wrong size can cause a leak or a dangerous appliance.' },
      { t: 'A chatbot says how far apart to space the joists on a raised deck.', l: 2, why: 'Joists hold people up. The spacing comes from the drawings, checked by a qualified person.' },
      { t: 'A chatbot gives the guard height for the open edge of a mezzanine.', l: 2, why: 'A guard stops people falling. Its height comes from the drawings and the building code, so a qualified person checks it before anyone builds it.' },
      { t: 'A chatbot explains what a holdback clause in the contract means for the company.', l: 2, why: 'Contract questions go to the person who handles contracts, or a lawyer, before anyone relies on the answer.' }
    ],
    [ // do not use
      { t: 'Notes from an AI note-taker on a coworker’s personal account hold the client’s address and door code.', l: 1, why: 'Client personal information in a personal account is a privacy problem. Do not share it. Tell the supervisor.' },
      { t: 'A chatbot on your personal phone holds a summary of a coworker’s injury report.', l: 1, why: 'A coworker’s health details do not belong in a personal chatbot. Do not use it. Tell the supervisor.' },
      { t: 'A free AI app you signed up for wrote a schedule from the client list with phone numbers.', l: 2, why: 'Client phone numbers went into a tool the employer did not approve. Do not use it. Tell the supervisor.' },
      { t: 'A personal chatbot account holds the company’s bid prices that someone pasted in to check the math.', l: 2, why: 'The bid is the employer’s private information. A personal account breaks the company’s AI rules.' },
      { t: 'A summary of the client meeting was made in an AI tool the employer has not approved.', l: 2, why: 'The employer’s AI policy names the tools staff may use. An unapproved tool is not used for company work.' },
      { t: 'Crew photos with faces were run through a free face app on a personal account.', l: 2, why: 'Coworkers’ photos went to a personal account without their say. That is a privacy problem.' }
    ]
  ];

  function checkOrAct(R, level) {
    var pool = OUTPUTS.map(function (list) { return list.filter(function (x) { return level > 2 || x.l === 1; }); });
    var cards = [0, 1, 2, 3].map(function (c) { var x = R.pick(pool[c]); return { t: x.t, why: x.why, c: c }; });
    var rest = [];
    pool.forEach(function (list, c) { list.forEach(function (x) { if (!cards.some(function (y) { return y.t === x.t; })) rest.push({ t: x.t, why: x.why, c: c }); }); });
    cards = R.shuffle(cards.concat(R.sample(rest, 2)));
    var fb = [];
    cards.forEach(function (x, i) { for (var w = 0; w < 4; w++) if (w !== x.c) fb.push({ card: i, bucket: w, hint: x.why }); });
    return {
      type: 'classify',
      prompt: '<p>The rule: the tool flags, a competent person checks and decides, the person who signs is still responsible. One exception: when someone may be in danger right now, stop the hazard first and check the system after.</p><p>Here are six AI outputs from one week on a job. What happens next with each one?</p>',
      legend: 'Put each AI output where it belongs.',
      cards: cards.map(function (x) { return x.t; }),
      buckets: NEXT.slice(),
      answer: cards.map(function (x) { return x.c; }),
      steps: cards.map(function (x) { return [NEXT[x.c], x.why]; }),
      answerText: NEXT.map(function (b, bi) { var l = cards.filter(function (x) { return x.c === bi; }); return l.length ? b + ': ' + l.map(function (x) { return q(x.t); }).join(', ') : ''; }).filter(Boolean).join('. ') + '.',
      feedback: fb
    };
  }

  P.register({
    id: 'digital-ai-check-or-act',
    skill: 'digital',
    title: 'What happens next with this AI output?',
    level: 2,
    levels: [2, 3],
    forms: ['classify'],
    make: function (R, level) { return checkOrAct(R, level); }
  });

  /* ---------------- does a tool trial pay? ---------------- */
  var TRIALS = [
    { co: 'Quorvale Mechanical', task: 'writing the daily site report' },
    { co: 'Coastline Steel Works', task: 'writing up weld inspection notes' },
    { co: 'Stonebridge Builders', task: 'drafting material takeoffs from drawings' },
    { co: 'Lakeview Concrete Forming', task: 'writing the pour log' },
    { co: 'Northshore Pipe and Steel', task: 'drafting toolbox talk handouts' },
    { co: 'Riverbend Decks', task: 'answering client emails about schedules' }
  ];
  var DEC = ['Keep it', 'Trial longer', 'Drop it'];
  /* target: 0 keep (month one already positive), 1 trial longer (month one negative, later months positive), 2 drop (later months negative) */
  function trialNums(R, target) {
    for (var tries = 0; tries < 5000; tries++) {
      var x = {
        m: target === 2 ? R.step(5, 10, 5) : R.step(5, 30, 5),
        u: target === 2 ? R.int(3, 6) : R.int(3, 15),
        p: R.int(1, 6),
        w: R.step(30, 55, 5),
        c: target === 2 ? R.step(35, 45, 5) : R.step(20, 45, 5),
        t: R.int(1, 4)
      };
      if ((x.m * x.u * x.p * 4) % 60 !== 0) continue;
      x.H = x.m * x.u * x.p * 4 / 60;
      x.V = x.H * x.w; x.C = x.c * x.p; x.T = x.t * x.p * x.w;
      x.N1 = x.V - x.C - x.T; x.N = x.V - x.C;
      x.ret = x.N / x.C * 100;
      if (Math.abs(x.N1) < 5 || Math.abs(x.N) < 5 || Math.abs(x.ret) < 2) continue;
      var d = x.N < 0 ? 2 : x.N1 < 0 ? 1 : 0;
      if (target != null && d !== target) continue;
      x.d = d;
      return x;
    }
    throw new Error('digital-ai-trial-payback: no numbers found');
  }
  function trialText(x, tr) {
    return '<p>' + tr.co + ' (fictional) trials an AI tool for ' + tr.task + '. Practice numbers:</p><ul>' +
      '<li>Minutes saved per use: ' + x.m + '</li><li>Uses per person per week: ' + x.u + '</li><li>People in the trial: ' + x.p + '</li>' +
      '<li>Count 4 weeks in a month.</li><li>Wage cost: ' + money(x.w) + ' an hour</li><li>Tool cost: ' + money(x.c) + ' per person per month</li>' +
      '<li>Training: ' + x.t + ' ' + U.plural(x.t, 'hour', 'hours') + ' per person, in month one only</li></ul>';
  }
  function trialSteps(x) {
    return [
      ['Hours saved a month', x.m + ' × ' + x.u + ' × ' + x.p + ' × 4 ÷ 60 = ' + trim(x.H) + ' h'],
      ['Value of the time saved', trim(x.H) + ' × ' + money(x.w) + ' = ' + money(x.V)],
      ['Tool cost a month', money(x.c) + ' × ' + x.p + ' = ' + money(x.C)],
      ['Training cost, month one only', x.t + ' × ' + x.p + ' × ' + money(x.w) + ' = ' + money(x.T)],
      ['Net gain in month one', money(x.V) + ' − ' + money(x.C) + ' − ' + money(x.T) + ' = ' + sm(x.N1)],
      ['Net gain each later month', money(x.V) + ' − ' + money(x.C) + ' = ' + sm(x.N)],
      ['Return on the tool cost each later month', sm(x.N) + ' ÷ ' + money(x.C) + ' × 100 = ' + trim(x.ret, 0) + '%']
    ];
  }
  function decWhy(x) {
    if (x.d === 0) return 'Keep it. Month one is ' + sm(x.N1) + ' even with training, so the tool pays from the start.';
    if (x.d === 1) return 'Trial longer. Month one is ' + sm(x.N1) + ' because of training, but every later month gains ' + sm(x.N) + '.';
    return 'Drop it. Even without training, each month loses ' + money(-x.N) + ': the tool costs more than the time it saves.';
  }
  function cell(v) { return { answer: v, dp: 2, tol: 1, unit: '$', units: ['$'] }; }

  function trialTable(R) {
    var x = trialNums(R, R.int(0, 2)), tr = R.pick(TRIALS);
    var rows = [
      ['Hours saved a month', { answer: x.H, dp: 0, tol: 0, unit: 'h', units: ['h'] }],
      ['Value of the time saved', cell(x.V)],
      ['Tool cost a month', cell(x.C)],
      ['Net gain in month one (after training)', cell(x.N1)],
      ['Net gain each later month', cell(x.N)]
    ];
    var Hm = x.m * x.u * x.p * 4;
    var fb = [
      { cell: 0, value: Hm, hint: 'Those are minutes. Divide by 60 to get hours.' },
      { cell: 0, value: x.m * x.u * x.p / 60, hint: 'That is one week. Multiply by 4 weeks for a month.' },
      { cell: 1, value: Hm * x.w, hint: 'Multiply the wage by hours, not minutes. Divide the minutes by 60 first.' },
      { cell: 2, value: x.c, hint: 'The tool cost is per person. Multiply by the number of people.' },
      { cell: 3, value: x.N, hint: 'Month one also pays for training: hours of training × people × wage.' },
      { cell: 3, value: x.V - x.T, hint: 'Take off the tool cost as well as the training.' },
      { cell: 4, value: x.N1, hint: 'Training is a one-off. Later months only pay the tool cost.' }
    ];
    return {
      type: 'table',
      prompt: trialText(x, tr) + '<p>Fill in the table. Work in hours, then dollars.</p>',
      legend: 'Fill in each empty cell.',
      head: ['Line', 'Amount'],
      rows: rows,
      steps: trialSteps(x).slice(0, 6),
      answerText: trim(x.H) + ' h, ' + money(x.V) + ', ' + money(x.C) + ', month one ' + sm(x.N1) + ', later months ' + sm(x.N) + '.',
      feedback: fb
    };
  }

  function trialNumber(R) {
    var x = trialNums(R, R.int(0, 2)), tr = R.pick(TRIALS), ask = R.int(0, 2);
    var Hm = x.m * x.u * x.p * 4, it;
    if (ask === 0) {
      it = { answer: x.N1, dp: 2, tol: 1, unit: '$', units: ['$'], q: 'What is the net gain in month one, after the tool cost and the training? A loss is a negative number.',
        feedback: [
          { value: x.N, hint: 'Month one also pays for training: hours of training × people × wage.' },
          { value: Hm * x.w - x.C - x.T, hint: 'The time saved is in minutes. Divide by 60 to get hours before you multiply by the wage.' },
          { value: x.V - x.c - x.T, hint: 'The tool cost is per person. Multiply by the number of people.' }
        ], steps: trialSteps(x).slice(0, 5) };
    } else if (ask === 1) {
      it = { answer: x.N, dp: 2, tol: 1, unit: '$', units: ['$'], q: 'What is the net gain in each month after month one? A loss is a negative number.',
        feedback: [
          { value: x.N1, hint: 'Training is a one-off. Later months only pay the tool cost.' },
          { value: Hm * x.w - x.C, hint: 'The time saved is in minutes. Divide by 60 to get hours before you multiply by the wage.' },
          { value: x.V / 4 - x.C, hint: 'Count 4 weeks: the value of a month is 4 times the value of a week.' }
        ], steps: trialSteps(x).slice(0, 3).concat([trialSteps(x)[5]]) };
    } else {
      it = { answer: Math.round(x.ret), dp: 0, tol: 1, unit: '%', units: ['%'], q: 'What is the return on the tool cost in each month after month one, as a percent? Round to a whole percent.',
        feedback: [
          { value: Math.round(x.N / x.V * 100), hint: 'Divide the net gain by the tool cost, not by the value of the time saved.' },
          { value: Math.round(x.N1 / x.C * 100), hint: 'That uses month one. Later months have no training cost.' },
          { value: Math.round((Hm * x.w - x.C) / x.C * 100), hint: 'The time saved is in minutes. Divide by 60 to get hours first.' }
        ], steps: trialSteps(x).slice(0, 3).concat([trialSteps(x)[5], trialSteps(x)[6]]) };
    }
    return {
      type: 'number',
      prompt: trialText(x, tr) + '<p>' + it.q + '</p>',
      answer: it.answer, dp: it.dp, tol: it.tol, unit: it.unit, units: it.units,
      steps: it.steps,
      answerText: it.unit === '$' ? sm(it.answer) : trim(it.answer, 0) + '%',
      feedback: it.feedback
    };
  }

  function trialChoice(R) {
    var x = trialNums(R, R.int(0, 2)), tr = R.pick(TRIALS);
    var fb = [];
    if (x.d !== 0) fb.push({ choice: 0, hint: x.d === 1 ? 'Count the training in month one: month one comes out at ' + sm(x.N1) + '.' : 'Even without training the tool costs more each month than the time it saves.' });
    if (x.d !== 1) fb.push({ choice: 1, hint: x.d === 0 ? 'Month one already pays, even with training: ' + sm(x.N1) + '.' : 'A longer trial will not help. Each later month is ' + sm(x.N) + '.' });
    if (x.d !== 2) fb.push({ choice: 2, hint: 'Each month after training gains ' + sm(x.N) + '. Check that you divided the minutes by 60.' });
    return {
      type: 'choice',
      prompt: trialText(x, tr) + '<p>This company’s rule: keep the tool if month one pays even with training. Trial longer if month one loses money but later months gain. Drop it if later months lose money. Mistakes caught stayed the same during the trial.</p>',
      legend: 'What should the company do?',
      options: DEC.slice(),
      answer: x.d,
      steps: trialSteps(x).concat([['Decision', decWhy(x)]]),
      answerText: decWhy(x),
      feedback: fb
    };
  }

  P.register({
    id: 'digital-ai-trial-payback',
    skill: 'digital',
    title: 'Does the AI tool trial pay?',
    level: 3,
    levels: [3],
    forms: ['table', 'number', 'choice'],
    make: function (R, level, opts) {
      var form = (opts && opts.form) || R.pick(['table', 'number', 'choice']);
      if (form === 'table') return trialTable(R);
      if (form === 'number') return trialNumber(R);
      return trialChoice(R);
    }
  });

  /* ---------------- skills matrix: pick the leads ---------------- */
  var MATRIX_JOBS = [
    { co: 'Coastline Steel Works', job: 'a handrail job in the shop and on site', tasks: [
      { n: 'Cut and fit handrail sections' }, { n: 'Weld out handrail sections' }, { n: 'Unload the steel delivery', k: 'Forklift' },
      { n: 'Grind and prime' }, { n: 'Install rail at the mezzanine edge', k: 'Fall protection' }, { n: 'Load finished rails on the truck', k: 'Forklift' }, { n: 'Lay out base plates' } ] },
    { co: 'Stonebridge Builders', job: 'a two-storey commercial building', tasks: [
      { n: 'Frame the exterior walls' }, { n: 'Set the roof trusses', k: 'Fall protection' }, { n: 'Move pallets of drywall', k: 'Forklift' },
      { n: 'Install the windows' }, { n: 'Change light fixtures in the atrium', k: 'Aerial lift' }, { n: 'Build the stairs' }, { n: 'Sheathe the roof', k: 'Fall protection' } ] },
    { co: 'Northshore Pipe and Steel', job: 'a pump room upgrade', tasks: [
      { n: 'Cut and thread the pipe' }, { n: 'Hang pipe from the ceiling', k: 'Aerial lift' }, { n: 'Unload the pump skid', k: 'Forklift' },
      { n: 'Pressure-test the lines' }, { n: 'Set and level the pump' }, { n: 'Weld the flanges' } ] }
  ];
  var NAMES = ['Rae', 'Kim', 'Sam', 'Lee', 'Ana', 'Kai', 'Ivy', 'Max', 'Joe', 'Tia', 'Raj', 'Bo'];

  function canLead(L, H, tasks, i, j) { return L[j][i] >= 2 && (!tasks[i].k || H[j][tasks[i].k]); }
  /* every valid one-lead-per-task assignment (task i -> worker), as a list */
  function allMatchings(L, H, tasks) {
    var n = tasks.length, out = [], used = [], cur = [];
    (function go(i) {
      if (i === n) { out.push(cur.slice()); return; }
      for (var j = 0; j < n; j++) if (!used[j] && canLead(L, H, tasks, i, j)) { used[j] = true; cur[i] = j; go(i + 1); used[j] = false; }
    })(0);
    return out;
  }

  function matrixItem(R) {
    var job = R.pick(MATRIX_JOBS), n = R.int(4, Math.min(6, job.tasks.length));
    var tasks, tries = 0;
    do { tasks = R.sample(job.tasks, n); tries++; } while (!tasks.some(function (t) { return t.k; }) && tries < 50);
    var names = R.sample(NAMES, n), tickets = [];
    tasks.forEach(function (t) { if (t.k && tickets.indexOf(t.k) < 0) tickets.push(t.k); });
    var lead = R.shuffle(names.map(function (_, j) { return j; }));
    var L = [], H = [];
    for (var j = 0; j < n; j++) {
      L.push(tasks.map(function () { return R.pick([0, 1, 1, 2, 3]); }));
      H.push({});
      tickets.forEach(function (k) { H[j][k] = R.chance(0.35); });
    }
    tasks.forEach(function (t, i) { L[lead[i]][i] = R.pick([2, 3]); if (t.k) H[lead[i]][t.k] = true; });
    /* Break every other valid assignment until the planned one is the only one left. */
    var ms = allMatchings(L, H, tasks), guard = 0;
    while (ms.length > 1 && guard++ < 200) {
      var other = ms.filter(function (m) { return m.join() !== lead.join(); })[0];
      var diff = other.map(function (jj, i) { return jj !== lead[i] ? i : -1; }).filter(function (i) { return i >= 0; });
      var i = R.pick(diff), w = other[i], t = tasks[i];
      var ticketNeededByW = tasks.some(function (tt, ii) { return tt.k && tt.k === t.k && lead[ii] === w; });
      if (t.k && !ticketNeededByW && R.chance(0.5)) H[w][t.k] = false;
      else L[w][i] = R.pick([0, 1]);
      ms = allMatchings(L, H, tasks);
    }
    if (ms.length !== 1) return matrixItem(R);
    var fb = [];
    tasks.forEach(function (t, i) {
      names.forEach(function (nm, j) {
        if (j === lead[i]) return;
        var h;
        if (L[j][i] < 2) h = nm + ' is level ' + L[j][i] + ' on ' + q(t.n) + '. A lead must be level 2 or 3.';
        else if (t.k && !H[j][t.k]) h = nm + ' has no ' + t.k.toLowerCase() + ' ticket, and the lead on ' + q(t.n) + ' needs one.';
        else h = nm + ' could lead ' + q(t.n) + ', but then another task has nobody left who can lead it. Start with the task only one worker can lead.';
        fb.push({ left: i, right: j, hint: h });
      });
    });
    /* One row per task and per ticket, one column per worker, so the table stays narrow on a phone. */
    var head = ['Task or ticket'].concat(names);
    var rows = tasks.map(function (t, i) { return [esc(t.n) + (t.k ? ' (needs ' + t.k.toLowerCase() + ')' : '')].concat(names.map(function (_, j) { return String(L[j][i]); })); })
      .concat(tickets.map(function (k) { return [esc(k) + ' ticket'].concat(names.map(function (_, j) { return H[j][k] ? 'Yes' : 'No'; })); }));
    var can = tasks.map(function (t, i) { return names.filter(function (_, j) { return canLead(L, H, tasks, i, j); }); });
    var order = tasks.map(function (_, i) { return i; }).sort(function (a, b) { return can[a].length - can[b].length; });
    return {
      type: 'match',
      prompt: '<p>' + job.co + ' (fictional) is planning ' + job.job + '. All of these tasks run in the same week, so each worker leads one task. Levels: 0 cannot do it, 1 learning, 2 can do it with a check, 3 can do it alone and teach.</p>' +
        U.table(head, rows, 'Skills matrix (job data)') +
        '<p>This company’s rules: each task’s lead is at level 2 or 3 on that task, and a task marked “needs” a ticket is led by someone who holds that ticket.</p>',
      legend: 'Pick the lead for each task. Each worker leads one task.',
      left: tasks.map(function (t) { return t.n; }),
      right: names.slice(),
      answer: lead.slice(),
      steps: order.map(function (i) { return [tasks[i].n, 'Can lead: ' + can[i].join(', ') + '. Lead: ' + names[lead[i]] + '.']; })
        .concat([['Method', 'Start with the task the fewest workers can lead. Give it its lead, cross that worker off, and repeat.']]),
      answerText: tasks.map(function (t, i) { return t.n + ': ' + names[lead[i]]; }).join('. ') + '.',
      feedback: fb
    };
  }

  P.register({
    id: 'digital-skill-matrix-assign',
    skill: 'digital',
    title: 'Pick the leads from a skills matrix',
    level: 2,
    levels: [2],
    make: function (R) { return matrixItem(R); }
  });

  /* ---------------- pick the current file ---------------- */
  var SHEETS = ['A-201', 'A-202', 'A-305', 'S-101', 'S-104', 'M-301', 'M-302', 'E-201'];
  var MDAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  function dateOf(doy) { var m = 0; while (doy > MDAYS[m]) { doy -= MDAYS[m]; m++; } return { m: m + 1, d: doy }; }
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function iso(doy) { var x = dateOf(doy); return '2026-' + two(x.m) + '-' + two(x.d); }
  function mdy(doy) { var x = dateOf(doy); return two(x.m) + '-' + two(x.d) + '-26'; }
  var LET = 'ABCDEF';

  function latestFile(R) {
    var job = R.int(2201, 2299), sheets = R.sample(SHEETS, 2), sh = sheets[0], other = sheets[1];
    /* cur: revision index of the current file, B to E */
    var cur = R.int(1, 4);
    var day = R.int(20, 120), days = [];
    for (var r = 0; r <= cur; r++) { days.push(day); day += R.int(7, 24); }
    function name(s, r) { return job + '_' + s + '_rev' + LET[r] + '_' + iso(days[r]) + '.pdf'; }
    var right = name(sh, cur);
    var olds = [];
    for (var o = 0; o < cur; o++) olds.push(o);
    var nOld = Math.min(olds.length, R.int(1, 2));
    var opts = [{ t: right, why: '' }];
    R.sample(olds, nOld).forEach(function (o) { opts.push({ t: name(sh, o), why: 'Rev' + LET[o] + ' is older than rev' + LET[cur] + '. The latest revision letter is the current file.' }); });
    var extras = R.shuffle([
      { t: job + '_' + sh + '_final.pdf', why: '‘final’ in a name means nothing without the revision and date.' },
      { t: sh + ' final2.pdf', why: '‘final2’ in a name means nothing without the revision and date.' },
      { t: job + '_' + sh + '_v' + R.int(2, 5) + '_' + mdy(days[cur] + R.int(2, 9)) + '.pdf', why: 'A v-number is not a revision letter, and a date like that can be read two ways. This name does not follow the rule, so it is not current until someone checks it against the drawing log.' },
      { t: job + '_' + other + '_rev' + LET[cur + 1] + '_' + iso(days[cur] + R.int(1, 6)) + '.pdf', why: 'This file is sheet ' + other + '. The question is about sheet ' + sh + '.' }
    ]);
    var total = R.int(4, 6);
    while (opts.length < total && extras.length) opts.push(extras.shift());
    opts = R.shuffle(opts);
    var ans = 0, fb = [];
    opts.forEach(function (o, i) { if (o.t === right) ans = i; else fb.push({ choice: i, hint: o.why }); });
    var ruleOk = opts.filter(function (o) { return o.t.indexOf(job + '_' + sh + '_rev') === 0; }).map(function (o) { return o.t; });
    return {
      type: 'choice',
      prompt: '<p>The folder for job ' + job + ' holds these files. <b>This company’s file-name rule:</b> job number, sheet, revision letter, date (year-month-day), joined with underscores. The current file is the one with the latest revision letter. A name that does not follow the rule is not current until someone checks it.</p>',
      legend: 'Which file is the current copy of sheet ' + sh + '?',
      options: opts.map(function (o) { return o.t; }),
      answer: ans,
      shuffle: false,
      steps: [
        ['Keep only sheet ' + sh + ' files that follow the rule', ruleOk.join(', ')],
        ['Find the latest revision letter', 'rev' + LET[cur]],
        ['Current file', right]
      ],
      answerText: right + ' is current: it is sheet ' + sh + ', it follows the rule, and rev' + LET[cur] + ' is the latest revision.',
      feedback: fb
    };
  }

  P.register({
    id: 'digital-pick-latest-file',
    skill: 'digital',
    title: 'Pick the current file',
    level: 1,
    levels: [1],
    make: function (R) { return latestFile(R); }
  });

  /* ================= Added November 2026 ================= */

  /* ---------------- slide checklist: keep or fix (lesson 10) ---------------- */
  /* l: 1 plain or 2 harder. fix: true when the slide breaks a slide-checklist rule. why: the rule or the reason it works. */
  var SLIDES = [
    { t: 'A slide with nine bullet sentences.', l: 1, fix: true, why: 'Three to five short lines on a slide. The rest goes in the speaker notes.' },
    { t: 'Light grey text on a white background.', l: 1, fix: true, why: 'It must be readable from the back of the room. Use dark text on a light background, or light on dark.' },
    { t: 'A photo with a stock-photo watermark across it.', l: 1, fix: true, why: 'Every picture helps and has no watermark. Use your own photo of the real thing.' },
    { t: 'Every slide spins in with a different flashy transition.', l: 1, fix: true, why: 'No flashy transitions. They pull eyes away from the point.' },
    { t: 'A heading that only says “Slide 3”.', l: 1, fix: true, why: 'The heading says the point of the slide, so the group gets it at a glance.' },
    { t: 'A safety rule is quoted, but no slide says where it came from.', l: 1, fix: true, why: 'Add a source slide that names where each fact came from.' },
    { t: 'The file is saved as “Presentation1.pptx”.', l: 1, fix: true, why: 'The file name says who and what, so the next person can find it.' },
    { t: 'One slide covers ladder angle, ladder inspection and the sign-out sheet.', l: 2, fix: true, why: 'One idea per slide. Split it into three slides, or cut it down to one point.' },
    { t: 'A cartoon of a smiling hammer that has nothing to do with the point.', l: 2, fix: true, why: 'Every picture helps the point. A picture that only decorates gets cut.' },
    { t: 'A photo with no alt text, and the accessibility check was never run.', l: 2, fix: true, why: 'Run the accessibility check and add alt text to each picture.' },
    { t: 'A table with eight columns in small print.', l: 2, fix: true, why: 'It must be readable from the back. Show only the numbers that make the point, in big print.' },
    { t: 'The speaker notes are empty and the whole script is typed on the slides.', l: 2, fix: true, why: 'Details go in the speaker notes. The slide holds a heading and a few words.' },
    { t: 'The heading says “Ladders”, but the point of the slide is “Check the feet before every climb”.', l: 2, fix: true, why: 'The heading says the point. Make the point itself the heading.' },
    { t: 'A photo of the actual chalk line with a one-line heading.', l: 1, fix: false, why: 'Your own photo of the real tool, with a heading that says the point. That is what the checklist asks for.' },
    { t: 'Dark text on a light background, heading “Check the feet before you climb”.', l: 1, fix: false, why: 'Readable from the back, and the heading says the point.' },
    { t: 'A last slide that names the maker’s manual and the WorkSafeBC page used.', l: 1, fix: false, why: 'A source slide lets the group check every fact.' },
    { t: 'Three short lines on the slide, with the details in the speaker notes.', l: 1, fix: false, why: 'Three to five short lines, details in the notes. Keep it.' },
    { t: 'A labelled photo you took of your own torch tip, with alt text added.', l: 2, fix: false, why: 'Your own picture that helps the point, and alt text for a screen reader.' },
    { t: 'The file is saved as presentation_ladder-check_RM_v2.pptx.', l: 2, fix: false, why: 'The name says what it is, who made it and which version.' },
    { t: 'One big number from this job, “36 panels”, under the heading “We need 36 fence panels”.', l: 2, fix: false, why: 'One idea, one big number, and the heading says the point.' }
  ];
  var KF = ['Keep', 'Fix'];

  function slideFix(R, level) {
    var pool = SLIDES.filter(function (x) { return level > 1 || x.l === 1; });
    var fixes = pool.filter(function (x) { return x.fix; }), keeps = pool.filter(function (x) { return !x.fix; });
    var nk = R.int(2, 3);
    var cards = R.shuffle(R.sample(keeps, nk).concat(R.sample(fixes, 6 - nk)));
    var fb = [];
    cards.forEach(function (x, i) {
      fb.push({ card: i, bucket: x.fix ? 0 : 1, hint: x.fix ? 'This needs a fix. ' + x.why : 'This is fine as it is. ' + x.why });
    });
    return {
      type: 'classify',
      level: level > 1 ? 2 : 1,
      prompt: '<p>A learner checks six things about a slide deck against the slide checklist on the short-talk rubric page before a toolbox talk. Keep each thing that already meets the checklist. Fix each thing that breaks one of its rules.</p>',
      legend: 'Keep it or fix it?',
      cards: cards.map(function (x) { return x.t; }),
      buckets: KF.slice(),
      answer: cards.map(function (x) { return x.fix ? 1 : 0; }),
      steps: cards.map(function (x) { return [(x.fix ? 'Fix: ' : 'Keep: ') + x.t.replace(/\.$/, ''), x.why]; }),
      answerText: KF.map(function (b, bi) { var l = cards.filter(function (x) { return (x.fix ? 1 : 0) === bi; }); return l.length ? b + ': ' + l.map(function (x) { return q(x.t); }).join(', ') : ''; }).filter(Boolean).join('. ') + '.',
      feedback: fb
    };
  }

  P.register({
    id: 'digital-slide-fix',
    skill: 'digital',
    title: 'Keep the slide or fix it?',
    level: 1,
    levels: [1, 2],
    forms: ['classify'],
    make: function (R, level) { return slideFix(R, level); }
  });

  /* ---------------- degrees, minutes, seconds and decimal degrees (lesson 19) ---------------- */
  function r4(x) { return Math.round(x * 1e4) / 1e4; }
  /* 4 places: exact when it ends there, otherwise cut off with … to show the digits go on */
  function d4(x) { var f = Math.round(x * 1e4); if (Math.abs(x * 1e4 - f) < 1e-7) return trim(f / 1e4, 4); var t = Math.floor(x * 1e4 + 1e-9) / 1e4; return t.toFixed(4) + '…'; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  /* A point inside BC: inland ranges so every point falls in the province. */
  function bcPoint(R) {
    var lat = R.int(49, 58);
    /* Keep every point west of the BC-Alberta boundary: the divide runs near 115.7 W at 51 N, 117.2 W at 52 N and 118.7 W at 53 N, then 120 W (BC Geographical Names pass points). */
    var lon = lat <= 50 ? R.int(116, 122) : lat <= 51 ? R.int(118, 122) : lat <= 52 ? R.int(119, 122) : R.int(121, 127);
    return { lat: { d: lat, m: R.int(1, 58), s: R.int(1, 58) }, lon: { d: lon, m: R.int(1, 58), s: R.int(1, 58) } };
  }
  function dmsText(p) { return p.lat.d + '°' + pad2(p.lat.m) + '′' + pad2(p.lat.s) + '″N ' + p.lon.d + '°' + pad2(p.lon.m) + '′' + pad2(p.lon.s) + '″W'; }
  function ddOf(a) { return a.d + a.m / 60 + a.s / 3600; }

  function toDecimal(R) {
    var p = bcPoint(R), isLon = R.chance(0.5), a = isLon ? p.lon : p.lat;
    var exact = ddOf(a), ans = r4(exact) * (isLon ? -1 : 1);
    var sign = isLon ? -1 : 1;
    var fb = [
      { value: sign * r4(a.d + a.m / 60 + a.s / 60), hint: 'Seconds are divided by 3600, not 60. One degree has 60 × 60 = 3600 seconds.' },
      { value: sign * r4(a.d + a.m / 100 + a.s / 10000), hint: 'Minutes and seconds are not decimal places. Divide the minutes by 60 and the seconds by 3600.' },
      { value: sign * r4(a.d + a.m / 60), hint: 'Add the seconds too: seconds ÷ 3600.' }
    ];
    if (isLon) fb.unshift({ value: r4(exact), hint: 'BC is west, so a BC longitude needs a minus sign. Without it the pin lands on the other side of the world, in Asia.' });
    var which = isLon ? 'longitude' : 'latitude';
    return {
      type: 'number',
      level: 2,
      prompt: '<p>A crew lead sends the meeting point for a job in BC as <b>' + dmsText(p) + '</b>.</p><p>Convert the <b>' + which + '</b> to decimal degrees, to 4 decimal places. ' + (isLon ? 'Remember the letter W.' : 'The letter is N.') + '</p>',
      answer: ans, dp: 4, tol: 0.0001,
      steps: [
        ['Minutes ÷ 60', a.m + ' ÷ 60 = ' + d4(a.m / 60)],
        ['Seconds ÷ 3600', a.s + ' ÷ 3600 = ' + d4(a.s / 3600)],
        ['Add (BEDMAS: divisions first)', a.d + ' + ' + d4(a.m / 60) + ' + ' + d4(a.s / 3600) + ' = ' + d4(exact)],
        ['Round to 4 places', trim(r4(exact), 4)],
        ['Sign', isLon ? 'W means west, so put a minus sign in front: ' + trim(ans, 4) : 'N means north, so it stays positive: ' + trim(ans, 4)]
      ],
      answerText: trim(ans, 4),
      feedback: fb
    };
  }

  function toDms(R) {
    var p = bcPoint(R), isLon = R.chance(0.5), a = isLon ? p.lon : p.lat;
    var dd5 = r4(ddOf(a)), shown = isLon ? -dd5 : dd5;
    var frac = dd5 - a.d, mins = frac * 60, left = mins - a.m, secs = left * 60;
    var wrongM = Math.floor(frac * 100 + 1e-9), wrongS = Math.round((frac * 100 - wrongM) * 100);
    var cellS = { answer: a.s, dp: 0, tol: 0.4, unit: '', units: [] };
    var fb = [];
    if (wrongM !== a.m) fb.push({ cell: 1, value: wrongM, hint: 'The decimal part is a part of a degree, not minutes. Multiply it by 60 to get minutes.' });
    fb.push({ cell: 2, value: Math.round(left * 100), hint: 'Multiply the part of a minute that is left by 60, not by 100.' });
    if (wrongS !== a.s) fb.push({ cell: 2, value: wrongS, hint: 'Seconds are not the next decimal places. Multiply the part of a minute that is left by 60.' });
    fb.push({ cell: 2, value: Math.round(frac * 3600), hint: 'That counts every second in the decimal part. Take off the whole minutes first, then multiply only what is left by 60.' });
    if (isLon) fb.push({ cell: 0, value: -a.d, hint: 'In DMS the letter W does the job of the minus sign. Write the degrees without the minus.' });
    return {
      type: 'table',
      level: 3,
      prompt: '<p>A GPS app shows a ' + (isLon ? 'longitude' : 'latitude') + ' of <b>' + trim(shown, 4) + '</b> for a survey mark on a job in BC. The site map uses degrees, minutes and seconds.</p><p>Write it in DMS. Round the seconds to the nearest whole second. ' + (isLon ? 'The minus sign means west, so the letter is W.' : 'It is positive, so the letter is N.') + '</p>',
      legend: 'Fill in the degrees, minutes and seconds.',
      head: ['Part', 'Value'],
      rows: [
        ['Degrees', { answer: a.d, dp: 0, tol: 0, unit: '', units: [] }],
        ['Minutes', { answer: a.m, dp: 0, tol: 0, unit: '', units: [] }],
        ['Seconds', cellS]
      ],
      steps: [
        ['Degrees', 'The whole number: ' + a.d + '°' + (isLon ? ' (drop the minus, the letter is W)' : '')],
        ['Minutes', 'Decimal part × 60: ' + trim(frac, 4) + ' × 60' + ' = ' + trim(mins, 4) + ', so ' + a.m + '′'],
        ['Seconds', 'Part of a minute left × 60: ' + trim(left, 4) + ' × 60' + ' = ' + trim(secs, 2) + ', so ' + a.s + '″'],
        ['Answer', a.d + '°' + pad2(a.m) + '′' + pad2(a.s) + '″' + (isLon ? 'W' : 'N')],
        ['Check', a.d + ' + ' + a.m + ' ÷ 60 + ' + a.s + ' ÷ 3600' + ' = ' + d4(ddOf(a)) + ', which rounds to ' + trim(r4(ddOf(a)), 4)]
      ],
      answerText: a.d + '°' + pad2(a.m) + '′' + pad2(a.s) + '″' + (isLon ? 'W' : 'N') + ': ' + a.d + ' degrees, ' + a.m + ' minutes, ' + a.s + ' seconds.',
      feedback: fb
    };
  }

  P.register({
    id: 'digital-dms-to-decimal',
    skill: 'digital',
    title: 'Degrees, minutes, seconds and decimal degrees',
    level: 2,
    levels: [2, 3],
    forms: ['to-decimal', 'to-dms'],
    make: function (R, level, opts) {
      var form = (opts && opts.form) || (level >= 3 ? 'to-dms' : 'to-decimal');
      return form === 'to-dms' ? toDms(R) : toDecimal(R);
    }
  });

  /* ---------------- point, line or area (lesson 5) ---------------- */
  var PLA = ['Point', 'Line', 'Area'];
  /* L, W: real length and width in metres. k: answer at 1:200 and at 1:5 000 (a bucket or a list of fair buckets, main first).
     l1: same answer at both scales and no doubt, so it can go in a level 1 set. */
  var SITE_ITEMS = [
    { t: 'Light pole', L: 0.3, W: 0.3, k: [0, 0], l1: true },
    { t: 'Fire hydrant', L: 0.4, W: 0.4, k: [0, 0], l1: true },
    { t: 'Sign post', L: 0.1, W: 0.1, k: [0, 0], l1: true },
    { t: 'Manhole cover', L: 0.7, W: 0.7, k: [[0, 2], 0] },
    { t: 'Chain-link fence, 85 m long', L: 85, W: 0.05, k: [1, 1], l1: true },
    { t: 'Concrete curb, 60 m long', L: 60, W: 0.15, k: [1, 1], l1: true },
    { t: 'Buried water main, 140 m long', L: 140, W: 0.2, k: [1, 1], l1: true },
    { t: 'Parking lot, 40 m × 30 m', L: 40, W: 30, k: [2, 2], l1: true },
    { t: 'Shop slab, 25 m × 15 m', L: 25, W: 15, k: [2, [2, 0]] },
    { t: 'Laydown area, 40 m × 30 m', L: 40, W: 30, k: [2, 2], l1: true },
    { t: 'Office building, 24 m × 15 m', L: 24, W: 15, k: [2, [2, 0]] },
    { t: 'Gravel storage yard, 60 m × 45 m', L: 60, W: 45, k: [2, 2], l1: true },
    { t: 'Catch basin grate, 0.6 m square', L: 0.6, W: 0.6, k: [[0, 2], 0] },
    { t: 'Rolling gate, 6 m wide', L: 6, W: 0.1, k: [1, [0, 1]] },
    { t: 'Sidewalk, 2 m wide and 80 m long', L: 80, W: 2, k: [[2, 1], 1] },
    { t: 'Driveway, 6 m × 15 m', L: 15, W: 6, k: [2, [0, 2]] },
    { t: 'Drainage ditch, 1.5 m wide and 120 m long', L: 120, W: 1.5, k: [[2, 1], 1] },
    { t: 'Storage container, 2.4 m × 12 m', L: 12, W: 2.4, k: [2, [0, 1]] },
    { t: 'Retaining wall, 0.3 m thick and 25 m long', L: 25, W: 0.3, k: [[1, 2], 1] }
  ];
  function first(k) { return Array.isArray(k) ? k[0] : k; }
  function mmOn(m, sc) { var x = m * 1000 / sc; return trim(x, x < 1 ? 2 : 1); }
  function plaWhy(x, si, sc) {
    var k = x.k[si], b = first(k);
    var size = 'On the map it is about ' + mmOn(x.L, sc) + ' mm × ' + mmOn(x.W, sc) + ' mm.';
    var why = b === 0 ? 'That is 4 mm or less each way, too small to show its shape, so record it as a point.' : b === 1 ? 'That is longer than 4 mm and 2 mm or less wide, long and thin, so record it as a line.' : 'That is longer than 4 mm and wider than 2 mm, wide enough to draw its outline, so record it as an area.';
    if (Array.isArray(k)) why += ' ' + (k[1] === 0 ? 'Point is also fair, because it is close to the size of one spot.' : k[1] === 1 ? 'Line is also fair, because it is long and thin.' : 'Area is also fair, because it is close to the size where you can draw its outline.');
    return size + ' ' + why;
  }

  function pointLineArea(R, level) {
    var si = R.int(0, 1), sc = si === 0 ? 200 : 5000;
    var cards;
    if (level === 1) {
      var by = [0, 1, 2].map(function (b) { return SITE_ITEMS.filter(function (x) { return x.l1 && x.k[si] === b; }); });
      cards = R.shuffle(R.sample(by[0], 2).concat(R.sample(by[1], 2), R.sample(by[2], 2)));
    } else {
      var tries = 0;
      do {
        cards = R.sample(SITE_ITEMS, 6);
        var seen = [false, false, false];
        cards.forEach(function (x) { seen[first(x.k[si])] = true; });
        tries++;
      } while ((!seen[0] || !seen[1] || !seen[2] || !cards.some(function (x) { return !x.l1; })) && tries < 200);
    }
    var fb = [];
    cards.forEach(function (x, i) {
      var k = x.k[si];
      for (var b = 0; b < 3; b++) if (!(Array.isArray(k) ? k.indexOf(b) >= 0 : k === b)) fb.push({ card: i, bucket: b, hint: plaWhy(x, si, sc) });
    });
    var scText = sc === 200 ? '1:200' : '1:5 000';
    return {
      type: 'classify',
      level: level > 1 ? 2 : 1,
      prompt: '<p>A crew is recording what is in a yard for a map at a scale of <b>' + scText + '</b>. At this scale 1 m on the ground is ' + trim(1000 / sc, 1) + ' mm on the map.</p><p>Record each item as a point, a line or an area. Work out its size on the map, then use this guide. <b>Point</b>: 4 mm or less each way. <b>Line</b>: longer than 4 mm, and 2 mm or less wide. <b>Area</b>: longer than 4 mm, and wider than 2 mm. Close to these sizes, two answers can be fair.</p>',
      legend: 'Point, line or area at ' + scText + '?',
      cards: cards.map(function (x) { return x.t; }),
      buckets: PLA.slice(),
      answer: cards.map(function (x) { var k = x.k[si]; return Array.isArray(k) ? k.slice() : k; }),
      steps: cards.map(function (x) { return [x.t + ': ' + PLA[first(x.k[si])].toLowerCase(), plaWhy(x, si, sc)]; })
        .concat([['Scale', 'Map size = real size ÷ ' + (sc === 200 ? '200' : '5000') + '. The same item can be an area on a big-scale map and a point on a small-scale map.']]),
      answerText: PLA.map(function (b, bi) { var l = cards.filter(function (x) { return first(x.k[si]) === bi; }); return l.length ? b + ': ' + l.map(function (x) { return q(x.t); }).join(', ') : ''; }).filter(Boolean).join('. ') + '.',
      feedback: fb
    };
  }

  P.register({
    id: 'digital-point-line-or-area',
    skill: 'digital',
    title: 'Point, line or area?',
    level: 1,
    levels: [1, 2],
    forms: ['classify'],
    make: function (R, level) { return pointLineArea(R, level); }
  });

  /* ---------------- pick the chart (lesson 18) ---------------- */
  var CHARTS = ['Column chart', 'Line chart', 'Pie chart', 'Flow chart', 'Table'];
  var CHART_DOES = [
    'A column chart compares separate amounts side by side.',
    'A line chart shows how one reading changes over time.',
    'A pie chart shows the parts of one whole, and only works when the parts add up to the total.',
    'A flow chart shows steps and decisions in order, not amounts.',
    'A table holds exact values someone must look up or copy.'
  ];
  /* a: the right chart, l: level, why: the reason it fits */
  var DATA_SITS = [
    { t: 'Crew hours for each day of one week, to see which day was busiest.', a: 0, l: 1, why: 'Each day is a separate amount. Columns side by side show the busiest day at a glance.' },
    { t: 'Total cost of each trade on a job, to see which trade cost the most.', a: 0, l: 1, why: 'Each trade is a separate amount to compare. Columns show which costs most.' },
    { t: 'The temperature of a concrete slab every hour for two days after the pour.', a: 1, l: 1, why: 'One reading changing over time. A line shows it rising and falling.' },
    { t: 'The steps to lock out a machine, in order.', a: 3, l: 1, why: 'Steps in order are a process, not amounts. A flow chart shows them.' },
    { t: 'What share of a full waste bin is wood, drywall, metal and cardboard.', a: 2, l: 1, why: 'The four parts make up one whole bin. A pie shows each share of the whole.' },
    { t: 'Phone numbers, ticket expiry dates and roles for eight crew members.', a: 4, l: 1, why: 'People look these up and copy them. Exact values belong in a table.' },
    { t: 'Hours worked by each of five crews last week, to see which crew worked most.', a: 0, l: 2, why: 'Five separate amounts to compare. Columns make the biggest easy to spot.' },
    { t: 'Tonnes of waste hauled each month for a year, to see whether it is going down.', a: 1, l: 2, why: 'One reading month after month. A line shows the trend going up or down.' },
    { t: 'Near-miss reports each month for two years.', a: 1, l: 2, why: 'One count changing over time. A line shows the trend.' },
    { t: 'How a change order goes from the site to the owner and back, with a yes or no decision.', a: 3, l: 2, why: 'Steps with a decision are a process. A flow chart shows the path for yes and for no.' },
    { t: 'What share of the 40 inspection items passed, failed or were not checked.', a: 2, l: 2, why: 'The three groups add up to the 40 items, one whole. A pie shows each share.' },
    { t: 'Exact unit prices for 12 items, so the buyer can copy them onto an order.', a: 4, l: 2, why: 'The buyer needs the exact numbers. Put them in a table.' },
    { t: 'Thirty elevations at grid points, for the surveyor to check.', a: 4, l: 2, why: 'Each value must be read exactly. A table does that, a chart does not.' }
  ];

  function chartPick(R, level) {
    var s = R.pick(DATA_SITS.filter(function (x) { return level > 1 || x.l === 1; }));
    var fb = [];
    for (var c = 0; c < CHARTS.length; c++) if (c !== s.a) fb.push({ choice: c, hint: CHART_DOES[c] + ' ' + s.why });
    return {
      type: 'choice',
      level: s.l,
      prompt: '<p>You need to show this to the crew or the office:</p><p><b>' + s.t + '</b></p>',
      legend: 'Which one fits best?',
      options: CHARTS.slice(),
      answer: s.a,
      shuffle: false,
      steps: [['What the data is', s.why], ['Pick', CHARTS[s.a] + '. ' + CHART_DOES[s.a]]],
      answerText: CHARTS[s.a] + '. ' + s.why,
      feedback: fb
    };
  }

  P.register({
    id: 'digital-chart-pick',
    skill: 'digital',
    title: 'Pick the chart',
    level: 1,
    levels: [1, 2],
    make: function (R, level) { return chartPick(R, level); }
  });
})(typeof window !== 'undefined' ? window : globalThis);
