/* Collaboration practice generators for the IS4S practice engine (brand/practice.js).
   Lesson 16 (job board and stand-up): collaboration-kanban-pull, collaboration-board-status, collaboration-standup-sort,
     collaboration-meeting-purpose.
   Lesson 17 (sizing cards): collaboration-sizing-order, collaboration-vote-round.
   Lesson 18 (lead a small crew): collaboration-lead-style-match.
   Lesson 19 (who can approve what): collaboration-approve-or-escalate (form ladder, and form risk-limit for Communication 11).
   Lesson 20 (pull-plan): collaboration-pull-plan-order, collaboration-percent-plan-complete.
   Appends: collaboration-decision-method (06), collaboration-paper-or-head (07), collaboration-interface-match (10),
     collaboration-communication-channels (11), collaboration-raci-check (13), collaboration-job-phase-order and
     collaboration-gate-order (14), collaboration-ready-or-not (15).
   All companies, people, jobs, limits and rates are fictional. Dollar limits and the 1.5 overtime rate are each job's own numbers. */
(function (root) {
  'use strict';
  var P = root.IS4SPractice || (typeof require === 'function' ? require('../practice.js') : null);
  var U = P.util, esc = U.esc, trim = U.trim, money = U.money;
  function q(s) { return '‘' + String(s).replace(/\.$/, '') + '’'; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  /* the level the item really is, shown in the question header */
  function lvl(item, l) { item.level = l; return item; }
  /* A plain table: every cell a td except the header. */
  function grid(head, rows, caption) {
    return '<div class="table-wrap"><table>' + (caption ? '<caption>' + caption + '</caption>' : '') + '<thead><tr>' + head.map(function (h) { return '<th scope="col">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  var NAMES = ['Mara', 'Dev', 'Tess', 'Jay', 'Ravi', 'Lena', 'Kim', 'Owen', 'Lou', 'Noor', 'Eli', 'Ana', 'Kai', 'Rose', 'Ben', 'Sam'];

  /* ======================= Lesson 16: the job board ======================= */
  var COLS = ['Ready', 'Doing', 'Waiting on', 'Done'];
  /* Crews and their cards. Each card is one place and one task, with the crew-hours it usually takes. */
  var CREWS = [
    { co: 'Lakehead Interiors', what: 'a drywall crew boarding and taping suites', unit: 'Suite', tasks: ['board the walls', 'board the ceiling', 'tape', 'sand'], first: 101, check: 'site check',
      blockers: [{ b: 'the electrician', s: 'electrician', holds: ['board the walls', 'board the ceiling'] },
        { b: 'the insulation inspector', s: 'insulation inspector', holds: ['board the walls', 'board the ceiling'] },
        { b: 'a delivery of drywall', s: 'drywall delivery', holds: ['board the walls', 'board the ceiling'] },
        { b: 'the plumber’s pressure test', s: 'plumber’s test', holds: ['board the walls'] },
        { b: 'a scissor lift', s: 'scissor lift', holds: ['board the ceiling', 'tape', 'sand'] }] },
    { co: 'Coastline Steel Works', what: 'a shop crew building steel handrails', unit: 'Order', tasks: ['cut the pipe', 'fit and weld', 'grind the welds', 'prime'], first: 21, check: 'weld check',
      blockers: [{ b: 'a delivery of primer', s: 'primer delivery', holds: ['prime'] },
        { b: 'a delivery of pipe', s: 'pipe delivery', holds: ['cut the pipe'] },
        { b: 'the engineer’s answer about the post spacing', s: 'engineer', holds: ['cut the pipe', 'fit and weld'] },
        { b: 'the welding inspector', s: 'weld inspector', holds: ['grind the welds', 'prime'] },
        { b: 'the overhead crane', s: 'crane', holds: ['fit and weld'] }] },
    { co: 'Cedar Flats Builders', what: 'a framing crew on a row of townhouses', unit: 'Unit', tasks: ['frame the walls', 'sheath the walls', 'install blocking', 'frame the stairs'], first: 1, check: 'site check',
      blockers: [{ b: 'the site super’s layout check', s: 'layout check', holds: ['frame the walls', 'frame the stairs'] },
        { b: 'a delivery of lumber', s: 'lumber delivery', holds: ['frame the walls', 'frame the stairs', 'install blocking'] },
        { b: 'the engineer’s answer about a beam', s: 'engineer', holds: ['frame the walls'] },
        { b: 'a forklift to lift the sheathing', s: 'forklift', holds: ['sheath the walls'] },
        { b: 'the plumber’s fixture layout', s: 'plumber’s layout', holds: ['install blocking'] }] },
    { co: 'Northshore Pipe and Steel', what: 'a pipe crew building spools in the shop', unit: 'Spool', tasks: ['cut and bevel', 'fit up', 'weld out', 'pressure test'], first: 11, check: 'weld check',
      blockers: [{ b: 'a delivery of flanges', s: 'flange delivery', holds: ['fit up'] },
        { b: 'the engineer’s answer about the spool length', s: 'engineer', holds: ['cut and bevel', 'fit up'] },
        { b: 'the welding inspector', s: 'weld inspector', holds: ['pressure test'] },
        { b: 'a free welding bay', s: 'welding bay', holds: ['weld out'] },
        { b: 'the test pump', s: 'test pump', holds: ['pressure test'] }] }
  ];
  /* Each card is a different unit, so no unit sits in two columns at once. */
  function makeCards(R, crew, n) {
    var units = R.sample(Array.apply(null, Array(30)).map(function (_, k) { return crew.first + k; }), n);
    return units.map(function (u) { var t = R.pick(crew.tasks); return { u: u, task: t, text: crew.unit + ' ' + u + ', ' + t, h: R.int(3, 16) }; });
  }
  /* A blocker always holds up the task on its card: pick one that lists the task. */
  function blockerFor(R, crew, task) { return R.pick(crew.blockers.filter(function (x) { return x.holds.indexOf(task) >= 0; })); }
  function boardHtml(cols, cap) {
    var n = Math.max.apply(null, cols.map(function (c) { return c.length; })), rows = [];
    for (var i = 0; i < Math.max(1, n); i++) rows.push(cols.map(function (c) { return c[i] != null ? c[i] : ''; }));
    return grid(['Ready', 'Doing', 'Waiting on', 'Done'], rows, cap);
  }

  function kanbanNext(R, level) {
    var crew = R.pick(CREWS), people = R.sample(NAMES, R.int(2, 4)), limit = level === 1 ? 1 : R.int(1, 2);
    var kase = level === 1 ? R.pick(['pull', 'pull', 'help', 'blocked']) : R.pick(['pull', 'help', 'blocked', 'blocked']);
    var nReady = kase === 'help' ? 0 : R.int(3, 8);
    var cards = makeCards(R, crew, nReady + people.length * limit + 6);
    var ready = cards.slice(0, nReady);
    if (nReady) {
      /* the top card is never the quickest one, so "easiest" is a real trap */
      var minK = 1; for (var k = 2; k < ready.length; k++) if (ready[k].h < ready[minK].h) minK = k;
      if (ready[0].h <= ready[minK].h) ready[0].h = ready[minK].h + R.int(2, 6);
    }
    var pool = cards.slice(nReady), doing = [], waiting = [], done = [];
    var me = people[0], blockerObj = null, blocker = null, myCard = null;
    people.forEach(function (p, i) {
      var c = i === 0 ? (kase === 'blocked' ? limit : limit - 1) : R.int(1, limit);
      for (var j = 0; j < c; j++) { var cd = pool.shift(); doing.push(cd.text + ' (' + p + ')'); if (i === 0 && kase === 'blocked' && j === 0) myCard = cd; }
    });
    if (kase === 'blocked') {
      blockerObj = blockerFor(R, crew, myCard.task); blocker = blockerObj.b;
      /* the top Ready card must be one the crew can do while this blocker is out */
      if (blockerObj.holds.indexOf(ready[0].task) >= 0) {
        ready[0].task = R.pick(crew.tasks.filter(function (t) { return blockerObj.holds.indexOf(t) < 0; }));
        ready[0].text = crew.unit + ' ' + ready[0].u + ', ' + ready[0].task;
      }
    }
    var finished = kase === 'blocked' ? null : pool.shift();
    for (var w = R.int(0, 2); w > 0; w--) { var wc = pool.shift(); waiting.push(wc.text + ': ' + blockerFor(R, crew, wc.task).s); }
    for (var d = R.int(1, 2); d > 0; d--) done.push(pool.shift().text);
    if (finished) done.push(finished.text);
    var readyTxt = ready.map(function (c) { return c.text + ' (' + c.h + ' h)'; });
    var other = people[1];
    var story;
    if (kase === 'blocked') story = me + ' cannot go on with <b>' + esc(myCard.text) + '</b>. It is waiting on ' + blocker + '.';
    else story = me + ' has just finished <b>' + esc(finished.text) + '</b> and moved it to Done.' + (kase === 'help' ? ' Ready is empty.' : '');
    var top = nReady ? ready[0].text : null, easy = nReady ? ready[minK].text : null;
    var fb = [], ans, opts, hints;
    var WAIT = 'Wait for the lead hand to assign the next task';
    var WAITH = 'On this board, people pull their own next card. The lead hand’s job is to clear blockers, not to hand out every task.';
    if (kase === 'pull') {
      ans = 'Pull the top Ready card, ' + q(top);
      opts = [ans, 'Start ' + q(easy) + ', the quickest card in Ready', 'Help a crewmate finish their card, even though cards are ready', WAIT];
      hints = ['The top card is first because it matters most to the job, not because it is quick.', 'Helping is for when you are at your limit or Ready is empty. Here you have room and there is a ready card, so pull the top one.', WAITH];
    } else if (kase === 'help') {
      ans = 'Help finish or unblock a card already in Doing or Waiting on';
      opts = [ans, 'Touch up a card that is already in Done', 'Take a break until new cards go up in Ready', WAIT];
      hints = ['Done work is finished and checked. Help with work that is still open.', 'Ready is empty, but the crew still has open cards. Help finish one: that is swarming.', WAITH];
    } else {
      ans = 'Move the card to Waiting on, write ' + q(blocker) + ' on it, then pull the top Ready card, ' + q(top);
      opts = [ans, 'Leave the card in Doing and start ' + q(easy) + ', the quickest card in Ready', 'Leave the blocked card in Doing and start a second card from the top of Ready', WAIT];
      hints = ['The quick card is not the top card, and the blocked card must not sit in Doing. Move it to Waiting on, then pull the top card.', 'Now two jobs are open and one cannot move. A blocked card goes to Waiting on with who it waits for, so the lead hand can chase the blocker.', WAITH];
    }
    hints.forEach(function (h, i) { fb.push({ choice: i + 1, hint: h }); });
    var why = kase === 'pull' ? me + ' is below the limit of ' + limit + ' and Ready has cards, so ' + me + ' pulls the top one.' :
      kase === 'help' ? 'Ready is empty, so ' + me + ' helps finish a card that is already started. That is swarming.' :
      'A stuck card goes to Waiting on with the name of who it waits for. That frees ' + me + ' to pull the top Ready card.';
    return {
      type: 'choice',
      prompt: '<p>' + crew.co + ' (fictional) has ' + crew.what + '. The crew runs its week from a board. Its limit is <b>' + limit + ' ' + U.plural(limit, 'card', 'cards') + ' in Doing per person</b>. Ready lists the top card first. Hours in brackets are the usual crew-hours for a card.</p>' +
        boardHtml([readyTxt, doing, waiting, done]) + '<p>' + story + '</p>',
      legend: 'What does ' + me + ' do next?',
      options: opts,
      shuffle: true,
      answer: 0,
      steps: [['Check the limit', me + ' can have ' + limit + ' ' + U.plural(limit, 'card', 'cards') + ' in Doing.'], ['Check Ready', nReady ? 'Ready has ' + nReady + ' cards. The top one is ' + q(top) + '.' : 'Ready is empty.'], ['Next move', why]],
      answerText: ans + '. ' + why,
      feedback: fb
    };
  }

  function kanbanRule(R, level) {
    var crew = R.pick(CREWS), people = R.sample(NAMES, 4), cards = makeCards(R, crew, 8), blocker = R.pick(crew.blockers).b;
    var a = people[0], b = people[1], c = people[2], d = people[3];
    var legit = [
      a + ' moves a finished card to Done and pulls the top Ready card',
      b + ' writes ' + q(blocker) + ' on a stuck card and moves it to Waiting on',
      c + ' is at the limit, so ' + c + ' helps a crewmate finish a card before starting a new one',
      'A card that failed its check goes back to Doing with ' + d + '’s name on it',
      'At the stand-up the lead hand takes the blockers: makes the calls and chases the late delivery'
    ];
    var bad = [
      { t: d + ' skips the top Ready card and starts a quicker one further down', h: 'The top card is first because it matters most to the job. Skipping it for a quicker one breaks the rule.' },
      { t: d + '’s card is blocked, so ' + d + ' leaves it in Doing and starts a second card', h: 'Now two jobs are half done. The blocked card goes to Waiting on with who it waits for.' },
      { t: d + ' finishes a card and waits by the trailer for the lead hand to say what is next', h: 'People pull their own next card. Waiting to be told costs the crew time.' },
      { t: d + ' leaves a card that failed its check in Done', h: 'Done means done and checked. Failed work goes back to Doing.' }
    ];
    var x = R.pick(bad), ok = R.sample(legit, 3);
    var opts = [x.t].concat(ok);
    var fb = ok.map(function (o, i) { return { choice: i + 1, hint: q(o) + ' follows the board rules.' }; });
    return {
      type: 'choice',
      prompt: '<p>' + crew.co + ' (fictional) runs its work from a four-column board: Ready, Doing, Waiting on, Done. The crew’s limit is ' + (level === 1 ? 'one card' : 'two cards') + ' in Doing per person. Here are four moves from one morning.</p>',
      legend: 'Which move breaks the crew’s rules?',
      options: opts,
      shuffle: true,
      answer: 0,
      steps: [['The move that breaks a rule', x.t + '.'], ['Why', x.h], ['The others', 'The other three moves follow the board rules.']],
      answerText: x.t + '. ' + x.h,
      feedback: fb
    };
  }

  P.register({
    id: 'collaboration-kanban-pull',
    skill: 'collaboration',
    title: 'Pull the next card on the job board',
    level: 1,
    levels: [1, 2],
    forms: ['next', 'rule'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = R.chance(level === 1 ? 0.25 : 0.35) ? 'rule' : 'next';
      return form === 'rule' ? kanbanRule(R, level) : kanbanNext(R, level);
    }
  });

  /* Card notes that tell you the column. f: a failed check (goes back to Doing). w: waiting. */
  /* Each crew has its own notes, so a drywall suite never reads like a welded spool. Columns: Ready, Doing, Waiting on, Done. */
  var NOTES = {
    'Lakehead Interiors': [
      ['board is stacked in the suite, nobody has started', 'next up, everything is here', 'area clear, not started'],
      ['second coat of mud going on today', 'boarding the north wall, two walls left', 'Noor is taping the ceiling now', 'site check failed, being fixed'],
      ['waiting on the electrician to move a box', 'cannot board until the insulation inspector comes', 'on hold until the plumber’s pressure test', 'out of drywall, delivery at noon'],
      ['passed the site check, area swept', 'sanded, checked and signed off', 'site check passed, ready for the painter']
    ],
    'Coastline Steel Works': [
      ['pipe is on the rack, nobody has started', 'next up, cut list printed', 'drawings checked, not started'],
      ['half the brackets welded', 'Kim is grinding the welds now', 'Ravi is fitting it up this morning', 'weld check failed, being fixed'],
      ['waiting on the powder coater', 'waiting on the engineer’s answer', 'out of pipe, delivery at noon', 'waiting on the welding inspector'],
      ['weld check passed and tagged', 'primed and checked, ready to ship', 'delivered and signed for by the client']
    ],
    'Cedar Flats Builders': [
      ['lumber is on the floor, nobody has started', 'next up, layout is snapped', 'drawings checked, area clear, not started'],
      ['framing the walls, two walls left', 'Owen is sheathing the back wall now', 'blocking half done', 'site check failed, being fixed'],
      ['cannot close in until the framing inspector comes', 'waiting on the engineer’s answer about the beam', 'out of studs, delivery at noon', 'waiting on the plumber’s sleeves in the floor'],
      ['framing inspected and signed', 'passed the site check, area swept', 'stairs framed and checked']
    ],
    'Northshore Pipe and Steel': [
      ['pipe and fittings on the rack, nobody has started', 'next up, spool drawing checked', 'cut list printed, not started'],
      ['Ravi is fitting it up this morning', 'root pass done, filling the welds now', 'beveling the ends now', 'weld check failed, being fixed'],
      ['waiting on the flanges', 'waiting on the engineer’s answer', 'on hold until the forklift is free', 'waiting on the test pump'],
      ['pressure test passed and tagged', 'weld check passed and tagged', 'checked against the drawing and tagged']
    ]
  };
  function boardStatus(R) {
    var crew = R.pick(CREWS), notes = NOTES[crew.co], nums = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 8).sort(function (a, b) { return a - b; });
    var cols, used = {}, cards = [];
    /* every column at least once and at most three times, so each card gets its own note */
    do { cols = [0, 1, 2, 3, R.int(0, 3), R.int(0, 3), R.int(1, 2), R.int(0, 3)]; } while ([0, 1, 2, 3].some(function (c) { return cols.filter(function (x) { return x === c; }).length > 3; }));
    cols = R.shuffle(cols);
    cols.forEach(function (col, i) {
      var note; do { note = R.pick(notes[col]); } while (used[note]);
      used[note] = 1;
      cards.push({ text: crew.unit + ' ' + (crew.first + nums[i] - 1) + ': ' + note, col: col, failed: /failed/.test(note), wait: col === 2 });
    });
    var fb = [];
    cards.forEach(function (c, i) {
      if (c.wait) fb.push({ card: i, bucket: 1, hint: q(c.text) + ' is blocked. Move it to Waiting on and name who it waits for.' });
      if (c.failed) fb.push({ card: i, bucket: 3, hint: q(c.text) + ': failed work goes back to Doing.' });
      if (c.col === 0) fb.push({ card: i, bucket: 1, hint: q(c.text) + ' has not been started, so it is still in Ready.' });
      if (c.col === 3) fb.push({ card: i, bucket: 1, hint: q(c.text) + ' is finished and checked, so it is Done.' });
    });
    return {
      type: 'classify',
      prompt: '<p>' + crew.co + ' (fictional) is moving its board to a new wall. Each sticky note says where the work is.</p><p>Put each card in its column.</p>',
      legend: 'Which column does each card go in?',
      cards: cards.map(function (c) { return c.text; }),
      buckets: COLS.slice(),
      answer: cards.map(function (c) { return c.col; }),
      steps: COLS.map(function (b, bi) { var l = cards.filter(function (c) { return c.col === bi; }).map(function (c) { return c.text.split(':')[0]; }); return [b, l.length ? l.join(', ') : 'none']; })
        .concat([['Remember', 'Blocked means Waiting on. A failed check goes back to Doing. Done means done and checked.']]),
      answerText: COLS.map(function (b, bi) { return b + ': ' + (cards.filter(function (c) { return c.col === bi; }).map(function (c) { return c.text.split(':')[0]; }).join(', ') || 'none'); }).join('. ') + '.',
      feedback: fb
    };
  }

  function boardLimit(R) {
    var crew = R.pick(CREWS), people = R.sample(NAMES, 3), cards = makeCards(R, crew, 6), broken = R.chance(0.6), who = R.int(0, 2);
    var doing = [], k = 0;
    people.forEach(function (p, i) { var n = broken && i === who ? 2 : R.int(0, 1); for (var j = 0; j < n; j++) doing.push(cards[k++].text + ' (' + p + ')'); });
    if (!doing.length) doing.push(cards[k++].text + ' (' + people[0] + ')');
    var ready = cards.slice(k, k + 2).map(function (c) { return c.text; });
    var opts = ['No, everyone is within the limit'].concat(people.map(function (p) { return 'Yes, ' + p + ' has too many cards in Doing'; }));
    var ans = broken ? who + 1 : 0, fb = [];
    opts.forEach(function (o, i) {
      if (i === ans) return;
      fb.push({ choice: i, hint: i === 0 ? 'Count the cards with ' + people[who] + '’s name in Doing. The limit is one.' : 'Count the cards with ' + people[i - 1] + '’s name in Doing. ' + (broken ? 'It is someone else who is over.' : 'Nobody has more than one.') });
    });
    return {
      type: 'choice',
      prompt: '<p>' + crew.co + ' (fictional) has a limit of <b>one card in Doing per person</b>.</p>' + boardHtml([ready, doing, [], []]),
      legend: 'Is the Doing limit broken?',
      options: opts,
      answer: ans,
      steps: people.map(function (p) { var n = doing.filter(function (t) { return t.indexOf('(' + p + ')') >= 0; }).length; return [p, n + ' ' + U.plural(n, 'card', 'cards') + ' in Doing']; })
        .concat([['Answer', broken ? people[who] + ' is over the limit of one. Help finish one before starting another.' : 'Nobody has more than one card in Doing.']]),
      answerText: opts[ans] + '.',
      feedback: fb
    };
  }

  /* Events applied in order to a board with a whole-shop limit on Doing. */
  function boardEvents(R) {
    var crew = R.pick(CREWS), n = R.int(8, 12), L = R.int(2, 4), people = R.sample(NAMES, 4);
    var cards = []; for (var i = 0; i < n; i++) cards.push({ id: i, text: crew.unit + ' ' + (crew.first + i) });
    var ready = [], doing = [], waiting = [], done = [];
    var order = R.shuffle(cards.map(function (c) { return c.id; }));
    var nd = R.int(1, L), nw = R.int(1, 2), ndn = R.int(1, 3);
    order.forEach(function (id, k) { if (k < nd) doing.push(id); else if (k < nd + nw) waiting.push(id); else if (k < nd + nw + ndn) done.push(id); else ready.push(id); });
    if (!ready.length) { ready.push(done.pop()); }
    var start = { ready: ready.slice(), doing: doing.slice(), waiting: waiting.slice(), done: done.slice() };
    var tx = function (id) { return cards[id].text; };
    var events = [], fb = [], flags = {};
    var ne = R.int(3, 5), guard = 0;
    while (events.length < ne && guard++ < 60) {
      var kind = R.pick(['finish', 'fail', 'arrive', 'block', 'pull', 'pull']);
      if (kind === 'finish' && doing.length) { var f = R.pick(doing); doing.splice(doing.indexOf(f), 1); done.push(f); events.push(tx(f) + ' is finished and passes its check.'); flags[f] = 'finished'; }
      else if (kind === 'fail' && done.length && doing.length < L) { var g = R.pick(done); done.splice(done.indexOf(g), 1); doing.push(g); events.push('The ' + crew.check + ' on ' + tx(g) + ' fails.'); flags[g] = 'failed'; }
      else if (kind === 'arrive' && waiting.length) { var a = R.pick(waiting); waiting.splice(waiting.indexOf(a), 1); ready.unshift(a); events.push('What ' + tx(a) + ' was waiting on has arrived. The card goes to the top of Ready.'); flags[a] = 'arrived'; }
      else if (kind === 'block' && doing.length) { var b = R.pick(doing); doing.splice(doing.indexOf(b), 1); waiting.push(b); events.push(tx(b) + ' is stuck: waiting on ' + R.pick(crew.blockers).b + '.'); flags[b] = 'blocked'; }
      else if (kind === 'pull' && ready.length) {
        var p = R.pick(people), t = ready[0];
        if (doing.length < L) { ready.shift(); doing.push(t); events.push(p + ' pulls the top Ready card.'); flags[t] = 'pulled'; }
        else { events.push(p + ' wants to start the top Ready card, ' + tx(t) + ', but Doing has ' + doing.length + ' cards.'); flags[t] = 'full'; }
      }
    }
    var colOf = {}; ready.forEach(function (id) { colOf[id] = 0; }); doing.forEach(function (id) { colOf[id] = 1; }); waiting.forEach(function (id) { colOf[id] = 2; }); done.forEach(function (id) { colOf[id] = 3; });
    cards.forEach(function (c) {
      var f = flags[c.id];
      if (f === 'blocked' && colOf[c.id] === 2) fb.push({ card: c.id, bucket: 1, hint: tx(c.id) + ' is blocked. Move it to Waiting on and name who it waits for.' });
      if (f === 'failed' && colOf[c.id] === 1) fb.push({ card: c.id, bucket: 3, hint: tx(c.id) + ' failed its check. Failed work goes back to Doing.' });
      if (f === 'full' && colOf[c.id] === 0) fb.push({ card: c.id, bucket: 1, hint: 'Doing was full when ' + tx(c.id) + ' was wanted. Finish one first: it stays in Ready.' });
      if (f === 'arrived' && colOf[c.id] === 0) fb.push({ card: c.id, bucket: 2, hint: 'What ' + tx(c.id) + ' was waiting for has arrived, so it is no longer waiting.' });
    });
    var startHtml = boardHtml([start.ready.map(tx), start.doing.map(tx), start.waiting.map(tx), start.done.map(tx)], 'The board at 7:00');
    return {
      type: 'classify',
      prompt: '<p>' + crew.co + ' (fictional) has a shop limit of <b>' + L + ' cards in Doing</b>.</p>' + startHtml +
        '<p>These things happen in order:</p><ol>' + events.map(function (e) { return '<li>' + e + '</li>'; }).join('') + '</ol><p>Where is each card at the end?</p>',
      legend: 'Final column for each card',
      cards: cards.map(function (c) { return c.text; }),
      buckets: COLS.slice(),
      answer: cards.map(function (c) { return colOf[c.id]; }),
      steps: events.map(function (e, k) { return ['Event ' + (k + 1), e]; }).concat(COLS.map(function (b, bi) { var l = cards.filter(function (c) { return colOf[c.id] === bi; }).map(function (c) { return c.text; }); return ['End: ' + b, l.length ? l.join(', ') : 'none']; }))
        .concat([['Check', 'Doing ends with ' + doing.length + ' ' + U.plural(doing.length, 'card', 'cards') + ', not above the limit of ' + L + '.']]),
      answerText: COLS.map(function (b, bi) { return b + ': ' + (cards.filter(function (c) { return colOf[c.id] === bi; }).map(function (c) { return c.text; }).join(', ') || 'none'); }).join('. ') + '.',
      feedback: fb
    };
  }

  P.register({
    id: 'collaboration-board-status',
    skill: 'collaboration',
    title: 'Keep the job board up to date',
    level: 1,
    levels: [1, 2],
    forms: ['status', 'limit', 'events'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = level === 1 ? (R.chance(0.3) ? 'limit' : 'status') : (R.chance(0.7) ? 'events' : 'status');
      /* each form is one level whatever level is asked for */
      if (form === 'limit') return lvl(boardLimit(R), 1);
      if (form === 'events') return lvl(boardEvents(R), 2);
      return lvl(boardStatus(R), 1);
    }
  });

  /* Stand-up lines. b: 0 say it at the stand-up, 1 parking lot after, 2 stop now and report, 3 not for the stand-up. l: level. */
  var SU_BUCKETS = ['Say it at the stand-up', 'Parking lot after', 'Stop now and report', 'Not for the stand-up'];
  var SU = [
    { t: 'Finished the 104 walls. On 105 today.', b: 0, l: 1 },
    { t: 'On the stair stringers today. Nothing in my way.', b: 0, l: 1 },
    { t: 'Stuck on spool 12. Still waiting on the flanges.', b: 0, l: 1 },
    { t: 'Done the blocking in unit 3. Starting unit 4.', b: 0, l: 1 },
    { t: 'I need the inspection booked for suite 106 before I can board it.', b: 0, l: 1 },
    { t: 'Finished priming order 22. Order 23 is next for me.', b: 0, l: 1 },
    { t: 'Waiting on the electrician in unit 2. That card is in Waiting on.', b: 0, l: 2 },
    { t: 'Half done the north wall. On it again today, should finish by lunch.', b: 0, l: 2 },
    { t: 'Can I get ten minutes with you about the fire-rated wall detail?', b: 1, l: 1 },
    { t: 'I want to show you three ways we could stack the drywall to save trips.', b: 1, l: 1 },
    { t: 'Let me tell you the whole story of how the screw gun broke and what the shop said.', b: 3, l: 2 },
    { t: 'We need to work out the corner bead detail with the taper. It might take a while.', b: 1, l: 1 },
    { t: 'I think the cut list has an error on row 14. Can we go over it after?', b: 1, l: 2 },
    { t: 'Here is everything I tried on the pump alignment yesterday, step by step.', b: 1, l: 2 },
    { t: 'Can the three of us look at the drywall stocking plan after this?', b: 1, l: 2 },
    { t: 'There is a guardrail missing at the stair opening on level 3.', b: 2, l: 1 },
    { t: 'The extension cord in the hallway has cut insulation.', b: 2, l: 1 },
    { t: 'I smelled gas near the furnace room on my way in.', b: 2, l: 1 },
    { t: 'The trench by the gate has no shoring and the wall is starting to slough.', b: 2, l: 2 },
    { t: 'A floor opening in unit 5 has its cover kicked aside.', b: 2, l: 1 },
    { t: 'The scaffold tag on the east wall is red.', b: 2, l: 2 },
    { t: 'The other crew is lazy, you should see their suites.', b: 3, l: 1 },
    { t: 'Did you hear what Sam said about the foreman’s truck?', b: 3, l: 1 },
    { t: 'This is the worst job I have ever been on.', b: 3, l: 1 },
    { t: 'Whoever made this schedule has never held a hammer.', b: 3, l: 2 },
    { t: 'Kai was late again yesterday, everyone saw it.', b: 3, l: 2 },
    { t: 'My weekend was great, let me tell you about the game.', b: 3, l: 1 },
    { t: 'The plumbers always wreck our walls, they do it on purpose.', b: 3, l: 2 }
  ];
  P.register({
    id: 'collaboration-standup-sort',
    skill: 'collaboration',
    title: 'Sort what belongs at the stand-up',
    level: 1,
    levels: [1, 2],
    make: function (R, level) {
      var pool = SU.filter(function (x) { return x.l <= level; }), pick;
      do { pick = R.sample(pool, 6); } while (new Set(pick.map(function (x) { return x.b; })).size < 3);
      var fb = [];
      pick.forEach(function (x, i) {
        if (x.b === 2) [0, 1, 3].forEach(function (w) { fb.push({ card: i, bucket: w, hint: q(x.t) + ' is unsafe. Safety does not wait for the morning meeting: stop and report it now.' }); });
        if (x.b === 1) fb.push({ card: i, bucket: 0, hint: q(x.t) + ' needs more than a sentence. Name it in one line, then take it to the parking lot.' });
        if (x.b === 3) fb.push({ card: i, bucket: 0, hint: q(x.t) + ' is gossip, blame or a story that does not help anyone do the work today. If the crew needs to know something from it, one line is enough.' });
        if (x.b === 0) fb.push({ card: i, bucket: 1, hint: q(x.t) + ' is one short line about done, doing or blocked. Say it at the stand-up.' });
      });
      return {
        type: 'classify',
        prompt: '<p>A crew stands at the job board for its ten-minute stand-up. Each person says what they finished, what they are on today and what is in their way. Anything longer goes on the parking lot for after.</p><p>Where does each line belong?</p>',
        legend: 'Sort each line',
        cards: pick.map(function (x) { return x.t; }),
        buckets: SU_BUCKETS.slice(),
        answer: pick.map(function (x) { return x.b; }),
        steps: SU_BUCKETS.map(function (b, bi) { var l = pick.filter(function (x) { return x.b === bi; }).map(function (x) { return q(x.t); }); return [b, l.length ? l.join(', ') : 'none']; })
          .concat([['Rule', 'One line each on done, doing and blocked. Long talks go to the parking lot. Anything unsafe is reported now.']]),
        answerText: SU_BUCKETS.map(function (b, bi) { var l = pick.filter(function (x) { return x.b === bi; }).map(function (x) { return q(x.t); }); return b + ': ' + (l.length ? l.join(', ') : 'none'); }).join('. ') + '.',
        feedback: fb
      };
    }
  });

  var MEETINGS = [
    ['Pre-job start-up', 'Before the job starts: the scope, the schedule, the site rules and who is who'],
    ['Daily safety huddle', 'Before a task: the hazards, the controls and who does what today'],
    ['Stand-up at the board', 'Every morning, ten minutes: what is done, what is next, what is stuck'],
    ['Weekly coordination meeting', 'Once a week: the foremen of every trade plan the next week together'],
    ['Toolbox talk', 'A short talk that teaches one safety topic'],
    ['Close-out and debrief', 'At the end of the job: what went well and what to change next time'],
    ['Pull-plan session', 'Every trade works backward from a milestone and says what it needs first'],
    ['Owner’s walk-through', 'The owner walks the work with the contractor and points out what needs fixing']
  ];
  P.register({
    id: 'collaboration-meeting-purpose',
    skill: 'collaboration',
    title: 'Match each meeting to its purpose',
    level: 1,
    levels: [1, 2],
    make: function (R, level) {
      var pool = level === 1 ? MEETINGS.slice(0, 6) : MEETINGS, pick = R.sample(pool, level === 1 ? 4 : 5), fb = [];
      pick.forEach(function (m, i) {
        pick.forEach(function (o, j) { if (i !== j) fb.push({ left: i, right: j, hint: 'The ' + m[0].toLowerCase() + ' is for this: ' + m[1].charAt(0).toLowerCase() + m[1].slice(1) + '.' }); });
      });
      return {
        type: 'match',
        prompt: '<p>A job has several kinds of meetings. Each one has its own purpose. The job board never replaces the safety huddle.</p>',
        legend: 'Match each meeting to its purpose',
        left: pick.map(function (m) { return m[0]; }),
        right: pick.map(function (m) { return m[1]; }),
        answer: pick.map(function (_, k) { return k; }),
        steps: pick.map(function (m) { return [m[0], m[1]]; }),
        answerText: pick.map(function (m) { return m[0] + ': ' + m[1].charAt(0).toLowerCase() + m[1].slice(1); }).join('. ') + '.',
        feedback: fb
      };
    }
  });

  /* ======================= Lesson 17: sizing ======================= */
  var BANDS = [['XS', 0, 4], ['S', 5, 8], ['M', 9, 16], ['L', 17, 32], ['XL', 33, 999]];
  function bandOf(h) { for (var i = 0; i < BANDS.length; i++) if (h <= BANDS[i][2]) return i; return 4; }
  var SIZE_JOBS = [
    { co: 'Cedar Flats Builders', job: 'a duplex', tasks: [['Snap lines and lay out the plates', 3, 8], ['Frame the exterior walls', 30, 60], ['Frame the interior walls', 18, 40], ['Sheath the exterior walls', 12, 24], ['Set the roof trusses', 14, 30], ['Install blocking and backing', 6, 12], ['Frame the stairs', 8, 16], ['Clean up and stack the offcuts', 1, 4], ['Sheath the roof', 10, 22]] },
    { co: 'Salal Fencing', job: 'a backyard fence', tasks: [['Mark the post locations', 1, 3], ['Dig the post holes', 6, 14], ['Set the posts in concrete', 8, 16], ['Fasten the rails', 5, 10], ['Nail on the pickets', 12, 24], ['Hang the gate', 2, 5], ['Walk the fence with the owner', 1, 2]] },
    { co: 'Coastline Steel Works', job: '20 handrail sections', tasks: [['Cut the pipe', 4, 10], ['Fit up the sections', 12, 24], ['Weld out the sections', 24, 48], ['Grind and clean the welds', 10, 20], ['Prime the sections', 4, 8], ['Load the truck', 1, 3], ['Install on site', 30, 50]] },
    { co: 'Quorvale Mechanical', job: 'a washroom renovation', tasks: [['Demolish the old fixtures', 4, 8], ['Rough in the drains and vents', 10, 18], ['Rough in the water lines', 6, 12], ['Pressure-test the piping', 1, 3], ['Set the toilet and vanity', 3, 6], ['Install the shower valve and trim', 4, 8], ['Clean up and hand over', 1, 3]] }
  ];
  function bandText() { return BANDS.map(function (b, i) { return b[0] + (i === 0 ? ' up to 4' : i === 4 ? ' more than 32' : ' ' + b[1] + ' to ' + b[2]); }).join(', '); }
  function sizingCards(R) {
    var job = R.pick(SIZE_JOBS), n = Math.min(job.tasks.length, R.int(6, 8)), cards, tries = 0;
    do {
      cards = R.sample(job.tasks, n).map(function (t) { return { t: t[0], h: R.int(t[1], t[2]) }; });
      tries++;
    } while (new Set(cards.map(function (c) { return c.h; })).size < n && tries < 50);
    if (new Set(cards.map(function (c) { return c.h; })).size < n) { cards.sort(function (a, b) { return a.h - b.h; }); for (var i = 1; i < cards.length; i++) if (cards[i].h <= cards[i - 1].h) cards[i].h = cards[i - 1].h + 1; }
    return { job: job, cards: cards };
  }
  function sizingOrder(R) {
    var s = sizingCards(R), sorted = s.cards.slice().sort(function (a, b) { return a.h - b.h; }), fb = [];
    for (var k = 0; k + 1 < sorted.length; k++) fb.push({ pair: [k, k + 1], hint: q(sorted[k].t) + ' (' + sorted[k].h + ' h) is smaller than ' + q(sorted[k + 1].t) + ' (' + sorted[k + 1].h + ' h), a gap of ' + (sorted[k + 1].h - sorted[k].h) + ' ' + U.plural(sorted[k + 1].h - sorted[k].h, 'crew-hour', 'crew-hours') + '. Put it first.' });
    return {
      type: 'order',
      prompt: '<p>' + s.job.co + ' (fictional) is sizing ' + s.job.job + '. Here are the crew-hours each task took on the last job like it:</p>' +
        grid(['Task', 'Past crew-hours'], R.shuffle(s.cards).map(function (c) { return [esc(c.t), String(c.h)]; })) + '<p>Lay the cards out from smallest to largest.</p>',
      legend: 'Smallest to largest. Use the arrow buttons to move a card up or down.',
      items: sorted.map(function (c) { return c.t; }),
      steps: sorted.map(function (c, i) { return [String(i + 1), c.t + ': ' + c.h + ' h']; }),
      answerText: sorted.map(function (c) { return c.t + ' (' + c.h + ' h)'; }).join(', then ') + '.',
      feedback: fb
    };
  }
  function sizingBands(R) {
    var s = sizingCards(R), fb = [];
    s.cards.forEach(function (c, i) {
      var b = bandOf(c.h);
      [b - 1, b + 1].forEach(function (w) { if (w >= 0 && w < 5) fb.push({ card: i, bucket: w, hint: q(c.t) + ' took ' + c.h + ' ' + U.plural(c.h, 'crew-hour', 'crew-hours') + '. ' + BANDS[b][0] + ' is ' + (b === 0 ? 'up to 4' : b === 4 ? 'more than 32' : BANDS[b][1] + ' to ' + BANDS[b][2]) + ' crew-hours.' }); });
    });
    return {
      type: 'classify',
      prompt: '<p>' + s.job.co + ' (fictional) turns past crew-hours into T-shirt sizes: <b>' + bandText() + '</b> crew-hours.</p>' +
        '<p>Here are the crew-hours each task took on the last job like ' + s.job.job + '. Give each card its size.</p>',
      legend: 'Which size is each card?',
      cards: s.cards.map(function (c) { return c.t + ' (' + c.h + ' h)'; }),
      buckets: BANDS.map(function (b) { return b[0]; }),
      answer: s.cards.map(function (c) { return bandOf(c.h); }),
      steps: BANDS.map(function (b, bi) { var l = s.cards.filter(function (c) { return bandOf(c.h) === bi; }).map(function (c) { return c.t + ' (' + c.h + ' h)'; }); return [b[0], l.length ? l.join(', ') : 'none']; }),
      answerText: s.cards.map(function (c) { return c.t + ': ' + BANDS[bandOf(c.h)][0]; }).join('. ') + '.',
      feedback: fb
    };
  }
  P.register({
    id: 'collaboration-sizing-order',
    skill: 'collaboration',
    title: 'Put task cards in size order',
    level: 1,
    levels: [1],
    forms: ['order', 'classify'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = R.chance(0.5) ? 'order' : 'classify';
      return form === 'classify' ? sizingBands(R) : sizingOrder(R);
    }
  });

  var SCALE = [1, 2, 3, 5, 8, 13];
  var VOTE_TASKS = ['Frame the stairs', 'Set the roof trusses', 'Sheath the exterior walls', 'Weld out the handrail sections', 'Rough in the drains', 'Hang the overhead door', 'Pour the garage slab', 'Install the kitchen cabinets', 'Tape and mud suite 4'];
  function votesTable(names, votes) { return grid(names, [votes.map(String)]); }
  function voteWho(R) {
    var names = R.sample(NAMES, 5), v, tries = 0;
    do {
      v = names.map(function () { return SCALE[R.int(0, 5)]; });
      var lo = Math.min.apply(null, v), hi = Math.max.apply(null, v);
      var ok = lo < hi && v.filter(function (x) { return x === lo; }).length === 1 && v.filter(function (x) { return x === hi; }).length === 1 && SCALE.indexOf(hi) - SCALE.indexOf(lo) >= 2;
    } while (!ok && ++tries < 200);
    lo = Math.min.apply(null, v); hi = Math.max.apply(null, v);
    var a = names[v.indexOf(lo)], b = names[v.indexOf(hi)];
    var mids = names.filter(function (n, i) { return v[i] !== lo && v[i] !== hi; });
    var mid = mids[0];
    var task = R.pick(VOTE_TASKS);
    var opts = [a + ' (lowest, ' + lo + ') and ' + b + ' (highest, ' + hi + ')', mid + ', whose card is in the middle', 'Everyone in turn, starting with the lead hand', 'Nobody. Take the middle card and move on'];
    return {
      type: 'choice',
      prompt: '<p>A crew sizes the task <b>' + q(task) + '</b> with a secret vote on the cards 1, 2, 3, 5, 8, 13. Everyone shows their card at the same time.</p>' + votesTable(names, v),
      legend: 'Who explains first?',
      options: opts,
      shuffle: true,
      answer: 0,
      steps: [['Lowest card', a + ' with ' + lo], ['Highest card', b + ' with ' + hi], ['Why', 'The people at the ends often know something the others do not. They explain, then everyone votes again.']],
      answerText: opts[0] + '. They explain, then everyone votes again.',
      feedback: [
        { choice: 1, hint: 'The middle vote is not the answer. The outliers speak first: the lowest and the highest.' },
        { choice: 2, hint: 'The lead hand should not set the number before others speak. The lowest and highest explain first.' },
        { choice: 3, hint: 'Taking the middle card skips what the lowest and highest voters know. They explain first.' }
      ]
    };
  }
  function voteAgreed(R) {
    var names = R.sample(NAMES, R.int(4, 5)), want = R.chance(0.45), v, tries = 0;
    do {
      var base = R.int(0, 5);
      v = names.map(function () { return SCALE[Math.max(0, Math.min(5, base + R.int(want ? 0 : -2, want ? 1 : 2)))]; });
      var span = SCALE.indexOf(Math.max.apply(null, v)) - SCALE.indexOf(Math.min.apply(null, v));
    } while ((want ? span > 1 : span <= 1) && ++tries < 200);
    var lo = Math.min.apply(null, v), hi = Math.max.apply(null, v), sp = SCALE.indexOf(hi) - SCALE.indexOf(lo), agreed = sp <= 1;
    var avg = v.reduce(function (s, x) { return s + x; }, 0) / v.length;
    var opts = ['Yes, the crew has agreed', 'No, the lowest and highest explain and everyone votes again', 'Take the average of the cards, ' + trim(avg, 1)];
    var ans = agreed ? 0 : 1;
    var fb = [{ choice: 2, hint: 'The middle or the average is not the answer. The crew agrees, or the lowest and highest explain and everyone votes again.' }];
    fb.push(agreed ? { choice: 1, hint: 'All the cards are ' + (lo === hi ? 'the same' : lo + ' or ' + hi + ', which sit next to each other on the scale') + '. That is agreement.' }
      : { choice: 0, hint: lo + ' and ' + hi + ' are not next to each other on the scale 1, 2, 3, 5, 8, 13. Vote again after the lowest and highest explain.' });
    return {
      type: 'choice',
      prompt: '<p>This crew’s rule: the crew has agreed when all the cards show the same number, or show only two numbers that sit next to each other on the scale 1, 2, 3, 5, 8, 13.</p>' + votesTable(names, v),
      legend: 'Has the crew agreed?',
      options: opts,
      answer: ans,
      steps: [['Lowest and highest', lo + ' and ' + hi], ['Places on the scale', lo === hi ? 'The same card.' : (sp === 1 ? 'Next to each other.' : (sp - 1) + ' ' + U.plural(sp - 1, 'card sits', 'cards sit') + ' between them.')], ['Answer', agreed ? 'Agreed. The crew picks one of the numbers and moves on.' : 'Not agreed. The lowest and highest explain, then everyone votes again.']],
      answerText: opts[ans] + '.',
      feedback: fb
    };
  }
  P.register({
    id: 'collaboration-vote-round',
    skill: 'collaboration',
    title: 'Read a secret-vote sizing round',
    level: 1,
    levels: [1, 2],
    forms: ['who', 'agreed'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = level === 1 ? (R.chance(0.7) ? 'who' : 'agreed') : (R.chance(0.6) ? 'agreed' : 'who');
      return form === 'agreed' ? lvl(voteAgreed(R), 2) : lvl(voteWho(R), 1);
    }
  });

  /* ======================= Lesson 18: lead a small crew ======================= */
  /* ACCESS's own three ways (lesson 18). Not a branded leadership model. */
  var WAYS = ['Show first', 'Check as they go', 'Hand it over'];
  var WAY_DO = ['show the task, watch them do it, check each step', 'explain why it is done this way, let them do it, check at set points', 'agree on the result and the deadline, check the finished work'];
  var WORKERS = [
    { w: 'a new first-year apprentice', base: 0, jp: false },
    { w: 'a second-year apprentice', base: 1, jp: false },
    { w: 'a journeyperson in their first week with this shop', base: 1, jp: true },
    { w: 'an experienced journeyperson who has been with this shop for years', base: 2, jp: true }
  ];
  var LEAD_TASKS = [
    { t: 'cut and install blocking', s: false }, { t: 'build a set of footing forms', s: false }, { t: 'fit up a handrail section', s: false },
    { t: 'cut a set of stair stringers', s: false }, { t: 'run conduit along a wall', s: false }, { t: 'lay out a floor', s: false },
    { t: 'put up a rolling scaffold that must be inspected and tagged before use', s: true }, { t: 'rig a load for a crane lift, with a check before the lift goes', s: true },
    { t: 'lock out a pump for repair, with a check of the locks before work starts', s: true }, { t: 'set up a trench box that must be checked before anyone goes in', s: true }
  ];
  P.register({
    id: 'collaboration-lead-style-match',
    skill: 'collaboration',
    title: 'Match the way you lead to the worker and the task',
    level: 2,
    levels: [2],
    make: function (R) {
      var wk = R.pick(WORKERS), kind = R.pick(['before', 'first', 'safety']);
      var task = kind === 'safety' ? R.pick(LEAD_TASKS.filter(function (x) { return x.s; })) : R.pick(LEAD_TASKS.filter(function (x) { return !x.s; }));
      var name = R.pick(NAMES), ans = wk.base, why = [];
      why.push(['Start from the person', cap(wk.w) + ' starts at ' + WAYS[wk.base].toLowerCase() + '.']);
      if (kind === 'first') { ans = Math.max(0, ans - 1); why.push(['First time on this task', 'Move one step toward show first' + (wk.base === 0 ? ', but nobody goes below show first.' : '.')]); }
      else if (kind === 'safety' && !wk.jp) { ans = Math.max(0, ans - 1); why.push(['Safety-critical with a hold point', 'Below journeyperson, so move one step toward show first' + (wk.base === 0 ? ', but nobody goes below show first.' : '.')]); }
      else if (kind === 'safety') why.push(['Safety-critical with a hold point', 'This worker is a journeyperson, so the way does not move. The check itself still happens.']);
      else why.push(['Done it before', 'Nothing moves.']);
      why.push(['Way', WAYS[ans] + ': ' + WAY_DO[ans] + '.']);
      var fb = [];
      WAYS.forEach(function (_, i) {
        if (i === ans) return;
        var h;
        if (i > ans) h = kind === 'safety' && !wk.jp && i === wk.base ? 'A safety-critical task with a hold point moves one step toward show first for anyone below journeyperson.' :
          kind === 'first' ? 'This is their first time on this task. They need to see more before they are left with it.' : 'That is less direction than ' + wk.w + ' needs here. They need to see it or be checked more first.';
        else h = 'That is too much direction for ' + wk.w + ' on this task. It slows the job and costs trust.';
        fb.push({ choice: i, hint: h });
      });
      var taskLine = kind === 'first' ? name + ' has never done this task before.' : kind === 'before' ? name + (wk.base === 0 ? ' has done this task once before.' : ' has done this task many times.') : name + ' has done it before, but it is safety-critical with a hold point.';
      return {
        type: 'choice',
        prompt: '<p>You are the lead hand. ' + name + ' is ' + wk.w + '. Today ' + name + ' will ' + task.t + '. ' + taskLine + '</p>' +
          '<p>The crew rule: start from the person (new apprentice: show first, second-year apprentice: check as they go, journeyperson new to the shop: check as they go, experienced and with the shop for years: hand it over). A first-time task moves one step toward show first. A safety-critical task with a hold point moves one step toward show first for anyone below journeyperson. Nobody goes below show first.</p>',
        legend: 'Which way fits?',
        options: WAYS.slice(),
        answer: ans,
        steps: why,
        answerText: WAYS[ans] + '. ' + why.map(function (s) { return s[1]; }).join(' '),
        feedback: fb
      };
    }
  });

  /* ======================= Lesson 19: who can approve what ======================= */
  var LEVELS = ['lead hand', 'foreman', 'superintendent', 'project manager'];
  var A_DECIDE = 'I decide', A_FORE = 'Ask the foreman', A_SUPER = 'Push it up to the superintendent', A_PM = 'Push it up to the project manager',
    A_OWNER = 'Written change request to the owner’s rep', A_STOP = 'Stop the work and report it now', A_SPLIT = 'Split it into two orders so it stays under my limit';
  var LEVEL_ANS = [A_DECIDE, A_FORE, A_SUPER, A_PM];
  var CONSUMABLES = ['saw blades and caulking', 'a box of screws and a tube of sealant', 'drill bits and anchors', 'grinding discs and welding wire'];
  var PURCHASES = ['extra lumber for the stairs', 'engineered beams', 'a load of drywall', 'steel plate for base plates', 'a new set of shoring jacks', 'insulation for two units'];
  var RENTALS = ['a scissor lift', 'a mini excavator', 'a telehandler', 'a concrete saw', 'a plate compactor', 'a boom lift'];
  var SAFETY = ['A guardrail is down at the edge of the second floor.', 'An extension cord in the walkway has frayed insulation.', 'The trench wall by the gate is unsupported and starting to slough.', 'A floor opening has its cover kicked aside.'];
  var OWNER = ['The owner walks by and asks the crew to add a window in unit 3.', 'The owner’s rep asks your crew to frame a pass-through between the kitchen and dining room.', 'The owner asks for an extra outlet in every bedroom.'];
  function ladderText(L1, L2, L3) {
    return grid(['Who', 'Can approve on this job'], [
      ['Lead hand', 'Consumables up to ' + dol(L1) + '. The order of tasks inside the day.'],
      ['Foreman', 'Purchases, rentals and overtime up to ' + dol(L2) + '. Moving a task inside its float.'],
      ['Superintendent', 'Anything up to ' + dol(L3) + '. Anything that moves a milestone.'],
      ['Project manager', 'Anything over ' + dol(L3) + '.'],
      ['Owner’s rep', 'Any change to what the owner gets, on a signed change request.']
    ]);
  }
  function dol(x) { return money(x).replace(/\.00$/, ''); }
  function levelFor(C, L1, L2, L3, minLevel) { var l = C <= L1 ? 0 : C <= L2 ? 1 : C <= L3 ? 2 : 3; return Math.max(l, minLevel || 0); }
  function ladderItem(R, level) {
    var L1 = R.pick([150, 250, 500]), L2 = R.pick([1500, 2500, 5000]), L3 = R.pick([10000, 25000]);
    var role = R.int(0, 1), roleName = LEVELS[role];
    var kind = level === 3 ? R.pick(['rental', 'overtime', 'overtime', 'material', 'slip']) : R.pick(['material', 'material', 'rental', 'overtime', 'slip', 'owner', 'safety']);
    var C = null, steps = [], text, ansText, why, c15 = null, minLevel = 0, crew, hrs, rate, days, dr;
    if (kind === 'material') {
      var tgt = R.int(0, 3);
      C = tgt === 0 ? R.step(40, L1, 5) : tgt === 1 ? R.step(L1 + 5, L2, 5) : tgt === 2 ? R.step(L2 + 50, L3, 50) : R.step(L3 + 500, 30000 > L3 + 500 ? 30000 : L3 + 5000, 500);
      var small = C <= L1;
      if (!small) minLevel = 1;
      text = 'The crew needs ' + (small ? R.pick(CONSUMABLES) : R.pick(PURCHASES)) + ' for ' + money(C) + '.';
      steps.push(['Amount', money(C)]);
    } else if (kind === 'rental') {
      days = R.int(1, 10); dr = R.step(85, 650, 5); C = days * dr; minLevel = 1;
      text = 'The crew needs ' + R.pick(RENTALS) + ' for ' + days + ' ' + U.plural(days, 'day', 'days') + ' at ' + dol(dr) + ' a day.';
      steps.push(['Rental = days × rate', days + ' × ' + money(dr) + ' = ' + money(C)]);
    } else if (kind === 'overtime') {
      crew = R.int(2, 6); hrs = R.int(1, 4); rate = R.int(32, 48); C = U.clean(crew * hrs * rate * 1.5); c15 = crew * hrs * rate; minLevel = 1;
      text = 'Overtime to finish the roof: ' + crew + ' workers, ' + hrs + ' ' + U.plural(hrs, 'hour', 'hours') + ' each, at ' + dol(rate) + ' an hour. On this job overtime is paid at 1.5 times the rate.';
      steps.push(['Overtime = people × hours × rate × 1.5', crew + ' × ' + hrs + ' × ' + money(rate) + ' × 1.5'], ['Multiply left to right', crew * hrs + ' × ' + money(rate) + ' = ' + money(c15)], ['Times 1.5', money(c15) + ' × 1.5 = ' + money(C)]);
    }
    if (level === 3 && (kind === 'rental' || kind === 'overtime') && R.chance(0.5)) {
      var wr = kind === 'overtime' ? [{ value: c15, hint: 'You forgot × 1.5. On this job overtime is paid at 1.5 times the rate.' }, { value: U.clean(c15 * 2), hint: 'This job pays overtime at 1.5 times the rate, not double.' }, { value: U.clean(crew * hrs * 1.5), hint: 'Multiply by the hourly rate too: people × hours × rate × 1.5.' }]
        : [{ value: dr, hint: 'That is one day. Rental = days × rate.' }, { value: days + dr, hint: 'Multiply the days by the rate, do not add them.' }];
      return {
        type: 'number',
        prompt: '<p>Stonebridge Builders (fictional). ' + text + '</p>',
        legend: 'What does it cost?',
        answer: C, dp: 2, tol: 0.01, unit: '$', units: ['$'],
        steps: steps.concat([['Check', 'Work to the cent. This is the amount you take to the person who can approve it.']]),
        answerText: money(C) + '.',
        feedback: wr
      };
    }
    var ans, fb = {};
    if (kind === 'safety') {
      text = R.pick(SAFETY); ans = A_STOP; why = 'Safety is never a money decision. Stop the work and report it to your supervisor right away.';
    } else if (kind === 'owner') {
      text = R.pick(OWNER); ans = A_OWNER; why = 'It changes what the owner gets. The person asking is not always the person who can approve. It goes on a signed change request.';
      fb[A_DECIDE] = 'The person asking is not always the person who can approve. A change to what the owner gets needs a signed change request.';
    } else if (kind === 'slip') {
      var d = R.int(1, 5), f = R.int(0, 4); var inside = d <= f;
      text = 'A delivery is ' + d + ' ' + U.plural(d, 'day', 'days') + ' late. The task it holds up has ' + f + ' ' + U.plural(f, 'day', 'days') + ' of float.';
      var lv = inside ? 1 : 2;
      ans = lv <= role ? A_DECIDE : LEVEL_ANS[lv];
      why = inside ? 'The slip fits inside the float, so it is the foreman’s call to move the task.' : 'The slip is bigger than the float, so a milestone moves. That goes to the superintendent.';
      steps.push(['Delay and float', d + ' ' + U.plural(d, 'day', 'days') + ' late, ' + f + ' ' + U.plural(f, 'day', 'days') + ' of float: ' + (inside ? 'inside the float' : 'bigger than the float')]);
      if (!inside) fb[A_DECIDE] = 'The slip is bigger than the float, so the milestone moves. Push it up to the superintendent.';
    } else {
      var lvl = levelFor(C, L1, L2, L3, minLevel);
      ans = lvl <= role ? A_DECIDE : LEVEL_ANS[lvl];
      why = money(C) + ' is a ' + LEVELS[lvl] + ' decision on this ladder' + (minLevel && C <= L1 ? ' (a lead hand approves consumables only)' : '') + '. You are the ' + roleName + '.';
      steps.push(['Level', cap(LEVELS[lvl]) + (lvl <= role ? ': at or below your level' : '')]);
      if (kind === 'overtime') { var l15 = levelFor(c15, L1, L2, L3, minLevel); var a15 = l15 <= role ? A_DECIDE : LEVEL_ANS[l15]; if (a15 !== ans) fb[a15] = 'Check the amount. Did you forget × 1.5? ' + money(c15) + ' × 1.5 = ' + money(C) + '.'; }
      if (lvl > role) fb[A_DECIDE] = money(C) + ' is over your limit as ' + roleName + '.';
    }
    var opts = [A_DECIDE, A_FORE, A_SUPER, A_PM, A_OWNER, A_STOP];
    if (role === 1) opts.splice(1, 1);
    if (kind === 'material' && C > LEVEL_LIMIT(role, L1, L2)) { opts.push(A_SPLIT); fb[A_SPLIT] = 'Splitting one purchase into two to stay under a limit is not allowed. The limit is for the whole purchase.'; }
    if (kind !== 'safety') fb[A_STOP] = (fb[A_STOP] || 'Nothing here is unsafe. Use the ladder.');
    else opts.forEach(function (o) { if (o !== A_STOP) fb[o] = 'A safety problem is never a cost decision. Stop the work and report it now.'; });
    var feedback = [];
    opts.forEach(function (o, i) { if (o !== ans && fb[o]) feedback.push({ choice: i, hint: fb[o] }); });
    return {
      type: 'choice',
      prompt: '<p>Stonebridge Builders (fictional) gives every crew this ladder. You are the <b>' + roleName + '</b>.</p>' + ladderText(L1, L2, L3) +
        '<p>Safety is never a money decision. Splitting a purchase to stay under a limit is not allowed.</p><p>' + text + '</p>',
      legend: 'What do you do?',
      options: opts,
      answer: opts.indexOf(ans),
      steps: steps.concat([['Decision', ans + '. ' + why]]),
      answerText: ans + '. ' + why,
      feedback: feedback
    };
  }
  function LEVEL_LIMIT(role, L1, L2) { return role === 0 ? L1 : L2; }

  var RISKS = [
    'The tile for unit 2 may arrive late', 'A rented lift could break down mid-week', 'Rain may soak the subfloor before the roof is on',
    'The new apprentice may cut the stringers wrong', 'The steel supplier may short the order', 'The crane may be booked by another job',
    'The paint colour may need a second coat', 'The pump could fail during the slab pour', 'The inspector may ask for more photos',
    'The fittings order may come with the wrong size', 'Wind may stop the roof sheathing', 'The drawings may change for the stair landing'
  ];
  var SAFE_RISKS = ['A guardrail may be removed by another trade', 'Silica dust from cutting could reach the next room', 'A ladder is being used near the open floor edge', 'The trench may need shoring after the rain'];
  var RL = ['Mine to decide', 'Push it up before I commit', 'Stop and report now'];
  function dayWord(d) { return trim(d) + ' ' + U.plural(d, 'day', 'days'); }
  /* Level 3 shows each cost as a product, so the learner works out the cost first. */
  function costText(c, level) { return level === 3 && !c.safe ? c.n + ' × ' + dol(c.cost / c.n) : dol(c.cost); }
  function riskLimit(R, level) {
    var M = R.pick([500, 1000, 1500, 2000]), T = R.pick([0.5, 1, 2]), cards = [], used = {};
    var nSafe = R.chance(0.6) ? 1 : 0;
    for (var i = 0; i < 5; i++) {
      var safe = i < nSafe, t;
      do { t = safe ? R.pick(SAFE_RISKS) : R.pick(RISKS); } while (used[t]);
      used[t] = 1;
      var cost = R.step(100, 5000, 50), delay = R.step(0, 4, 0.5);
      if (!safe && R.chance(0.2)) cost = M;
      if (!safe && R.chance(0.15)) delay = T;
      var b = safe ? 2 : (cost > M || delay > T) ? 1 : 0;
      cards.push({ t: t, cost: cost, delay: delay, safe: safe, b: b });
    }
    if (!cards.some(function (c) { return c.b === 0; })) { var k = nSafe; cards[k].cost = R.step(100, M, 50); cards[k].delay = R.step(0, T, 0.5); cards[k].b = 0; }
    cards.forEach(function (c) { c.n = R.pick([2, 5].concat(c.cost % 4 === 0 ? [4] : [])); });
    cards = R.shuffle(cards);
    var label = function (c, i) { return 'Card ' + (i + 1) + ': ' + c.t + '. Cost ' + costText(c, level) + ', delay ' + dayWord(c.delay) + (c.safe ? '. Safety flag.' : '.'); };
    var fb = [];
    cards.forEach(function (c, i) {
      if (c.safe) { fb.push({ card: i, bucket: 0, hint: 'Card ' + (i + 1) + ' has a safety flag. Report it now, whatever the cost.' }); fb.push({ card: i, bucket: 1, hint: 'Card ' + (i + 1) + ' has a safety flag. Do not wait on the money: report it now.' }); return; }
      if (c.b === 1 && c.cost <= M) fb.push({ card: i, bucket: 0, hint: 'Card ' + (i + 1) + ': the cost is inside the limit, but the delay is over ' + dayWord(T) + '. Either limit is enough to push it up.' });
      else if (c.b === 1) fb.push({ card: i, bucket: 0, hint: 'Card ' + (i + 1) + ': ' + dol(c.cost) + ' is over the money limit of ' + dol(M) + '. Push it up before you commit.' });
      if (c.b === 0 && (c.cost === M || c.delay === T)) fb.push({ card: i, bucket: 1, hint: 'Card ' + (i + 1) + ' is exactly at the limit. At the limit is still yours: only over the limit goes up.' });
      else if (c.b === 0) fb.push({ card: i, bucket: 1, hint: 'Card ' + (i + 1) + ' is inside both limits. It is yours to decide.' });
    });
    return {
      type: 'classify',
      prompt: '<p>You are the lead hand. On this job a risk is yours to decide while its cost is <b>' + dol(M) + ' or less</b> and its delay is <b>' + dayWord(T) + ' or less</b>. Over either limit, push it up before you commit. A card with a safety flag means stop and report it now.</p>' + (level === 3 ? '<p>Work out each cost first. Multiply before you compare.</p>' : ''),
      legend: 'Sort each risk card',
      cards: cards.map(label),
      buckets: RL.slice(),
      answer: cards.map(function (c) { return c.b; }),
      steps: cards.map(function (c, i) { return ['Card ' + (i + 1), c.safe ? 'Safety flag: stop and report now.' : (level === 3 ? c.n + ' × ' + dol(c.cost / c.n) + ' = ' + dol(c.cost) + '. ' : '') + dol(c.cost) + (c.cost > M ? ' is over ' : ' is within ') + dol(M) + ', ' + dayWord(c.delay) + (c.delay > T ? ' is over ' : ' is within ') + dayWord(T) + ': ' + RL[c.b].charAt(0).toLowerCase() + RL[c.b].slice(1) + '.']; }),
      answerText: cards.map(function (c, i) { return 'Card ' + (i + 1) + ': ' + RL[c.b]; }).join('. ') + '.',
      feedback: fb
    };
  }
  P.register({
    id: 'collaboration-approve-or-escalate',
    skill: 'collaboration',
    title: 'Decide, ask first or push it up',
    level: 2,
    levels: [2, 3],
    forms: ['ladder', 'risk-limit'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (form === 'risk-limit') return riskLimit(R, level);
      return ladderItem(R, level);
    }
  });

  /* ======================= Lesson 20: pull-plan ======================= */
  /* Each chain is in build order, as [note, rank]. A note needs every note with a lower rank.
     Notes with the same rank need the same notes and are needed by the same notes, so they can go in either order. */
  var PULL = [
    { m: 'Drywall ready to board', job: 'an office fit-out', chain: [['Lay out the walls on the floor', 0], ['Frame the walls and bulkheads', 1], ['Hang the HVAC ducts in the ceiling', 2], ['Rough in the plumbing in the walls', 2], ['Rough in the electrical around the ducts and pipes', 3], ['Rough-in inspections pass', 4], ['Insulate and vapour-barrier the outside walls', 5], ['Insulation and vapour barrier inspection passes', 6]] },
    { m: 'Garage slab poured', job: 'a detached garage', chain: [['Clear and level the site', 0], ['Dig out for the slab', 1], ['Set the drain sleeve through the slab area', 2], ['Place and compact the gravel base', 3], ['Build the edge forms', 4], ['Place the rebar', 5], ['With the forms and rebar in, book the form inspection', 6], ['Form inspection passes', 7]] },
    { m: 'Roof dried in', job: 'a two-storey house', chain: [['Frame the first-floor walls', 0], ['Frame the second floor', 1], ['Frame the second-floor walls', 2], ['Set the roof trusses', 3], ['Brace the trusses', 4], ['Sheath the roof', 5], ['Install the ice and water membrane at the eaves', 6], ['Lay the underlayment', 7]] },
    { m: 'Pump ready to start', job: 'a pump replacement in a plant', chain: [['Lock out the old pump', 0], ['Disconnect and remove the old pump', 1], ['Set the new base and grout it', 2], ['Set the pump and motor on the base', 3], ['Connect the suction and discharge piping', 4], ['Wire the motor', 4], ['Do the final alignment and check rotation with the coupling off', 5], ['Install the coupling and its guard', 6]] }
  ];
  P.register({
    id: 'collaboration-pull-plan-order',
    skill: 'collaboration',
    title: 'Place pull-plan notes backward from the milestone',
    level: 2,
    levels: [2],
    make: function (R) {
      var s = R.pick(PULL), n = R.int(6, 8);
      var idx = R.sample(s.chain.map(function (_, k) { return k; }), n).sort(function (a, b) { return a - b; });
      var fwdN = idx.map(function (k) { return s.chain[k]; }), backN = fwdN.slice().reverse();
      var back = backN.map(function (x) { return x[0]; }), top = backN[0][1], fb = [];
      var ranks = backN.map(function (x) { return top - x[1]; });
      for (var k = 0; k + 1 < back.length; k++) if (ranks[k] !== ranks[k + 1]) fb.push({ pair: [k, k + 1], hint: q(back[k + 1]) + ' has to be done before ' + q(back[k]) + ' can start. Working back from the milestone, ' + q(back[k]) + ' goes up first.' });
      var tied = ranks.some(function (r, k) { return k > 0 && r === ranks[k - 1]; });
      return {
        level: 2,
        ranks: tied ? ranks : undefined,
        type: 'order',
        prompt: '<p>A superintendent runs a pull-plan session for <b>' + s.job + '</b> (fictional). The milestone on the wall is <b>' + s.m + '</b>.</p><p>Place the notes working backward: first the note right before the milestone, last the first task of the job.</p>',
        legend: 'From the milestone backward. Use the arrow buttons to move a note up or down.',
        items: back,
        steps: back.map(function (t, i) { return [(i + 1) + (i === 0 ? ' (right before the milestone)' : ''), t]; }).concat([['Check', 'Read from the bottom up, that is the build order.' + (tied ? ' Two trades that each need only the same note before them can go in either order.' : '')]]),
        answerText: 'Backward from ' + q(s.m) + ': ' + back.join(', then ') + '.',
        feedback: fb
      };
    }
  });

  var MISS = ['Material late', 'Trade before not done', 'Crew short', 'Drawing changed', 'Inspection not booked'];
  function ppcNumber(R, level) {
    var n, k, h;
    if (level === 1) { n = R.pick([10, 20, 25]); k = R.int(Math.ceil(n * 0.5), n - 1); h = 0; }
    else { n = R.int(8, 20); k = R.int(Math.ceil(n * 0.4), n - 1); h = Math.min(R.int(1, 2), n - k); }
    var v = Math.round(k / n * 1000) / 10;
    var fb = [{ value: Math.round((n - k) / n * 1000) / 10, hint: 'That is the percent missed. Work out promises kept ÷ promises made × 100.' },
      { value: Math.round(n / k * 1000) / 10, hint: 'Divide the other way: promises kept ÷ promises made.' }];
    if (h) fb.push({ value: Math.round((k + h) / n * 1000) / 10, hint: 'A half-done task is not kept. Count only the tasks that are fully done.' });
    fb.push({ value: k, hint: 'That is how many were kept. Turn it into a percent: ÷ ' + n + ' × 100.' });
    var who = R.pick(['A framing crew', 'A drywall crew', 'The trades on a fit-out', 'A shop crew', 'A pipe crew']);
    return {
      type: 'number',
      prompt: '<p>' + who + ' promised <b>' + n + '</b> tasks for the week. At the end of the week <b>' + k + '</b> were fully done' + (h ? ', <b>' + h + '</b> ' + U.plural(h, 'was', 'were') + ' half done' : '') + ' and the rest were not started.</p>',
      legend: 'What percent of promises were kept? Round to 1 decimal place.',
      answer: v, dp: 1, tol: 0.1, unit: '%', units: ['%'],
      steps: [['Promises kept', k + (h ? ' (half-done tasks do not count)' : '')], ['Divide', k + ' ÷ ' + n + ' = ' + trim(k / n, 4)], ['Times 100', trim(k / n, 4) + ' × 100 = ' + trim(v, 1) + '%']],
      answerText: trim(v, 1) + '%.',
      feedback: fb
    };
  }
  function ppcReason(R) {
    var reasons = R.sample(MISS, 4), counts, tries = 0;
    do { counts = reasons.map(function () { return R.int(0, 5); }); var mx = Math.max.apply(null, counts); } while ((counts.filter(function (c) { return c === mx; }).length > 1 || mx === 0) && ++tries < 100);
    mx = Math.max.apply(null, counts);
    var ans = counts.indexOf(mx), total = counts.reduce(function (s, c) { return s + c; }, 0), fb = [];
    reasons.forEach(function (r, i) { if (i !== ans) fb.push({ choice: i, hint: r + ' caused ' + counts[i] + ' ' + U.plural(counts[i], 'miss', 'misses') + '. ' + reasons[ans] + ' caused ' + mx + '.' }); });
    return {
      type: 'choice',
      prompt: '<p>A crew missed ' + total + ' promises this week. The superintendent sorted the misses by reason:</p>' + grid(['Reason', 'Misses'], reasons.map(function (r, i) { return [r, String(counts[i])]; })),
      legend: 'Which reason should the crew fix first?',
      options: reasons.slice(),
      answer: ans,
      steps: reasons.map(function (r, i) { return [r, String(counts[i])]; }).concat([['Most common', reasons[ans] + ', with ' + mx + ' of the ' + total + ' misses']]),
      answerText: reasons[ans] + '. It caused the most misses (' + mx + ' of ' + total + ').',
      feedback: fb
    };
  }
  P.register({
    id: 'collaboration-percent-plan-complete',
    skill: 'collaboration',
    title: 'Count the promises kept',
    level: 1,
    levels: [1, 2],
    forms: ['number', 'reason'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = level === 1 ? 'number' : (R.chance(0.7) ? 'number' : 'reason');
      return form === 'reason' ? lvl(ppcReason(R), 2) : ppcNumber(R, level);
    }
  });

  /* ======================= Lesson 6 append: pick how to decide ======================= */
  var DM = ['The lead hand decides', 'Ask the expert', 'Vote', 'Everyone agrees'];
  var DM_WHEN = ['safety is involved, or time is short and someone has to call it now', 'it is a technical question and one person knows best', 'the stakes are low and any answer works', 'everyone will live with it every day, so the crew has to buy in'];
  /* s: safety (the competent person decides, never a vote) */
  var DM_BANK = [
    [ // lead hand decides
      { t: 'The wind picks up while a load is in the air.', s: true }, { t: 'A worker wants to skip the guardrail for a ten-minute task at the slab edge.', s: true },
      { t: 'Rain is coming in 20 minutes and the crew must pick which wall to wrap first.', s: false }, { t: 'The pump truck can only reach one pour this morning, and someone has to say which one goes first.', s: false },
      { t: 'The concrete truck is here early and someone has to say which pour starts first.', s: false }, { t: 'The rented lift is booked for one hour and two crews both want it first.', s: false }
    ],
    [ // ask the expert
      { t: 'Which anchor holds in this old brick wall?' }, { t: 'Which welding process to use on a thin stainless bracket.' }, { t: 'Whether the beam can take a new opening below it.' },
      { t: 'Which sealant works with this roofing membrane.' }, { t: 'How tight to torque the flange bolts on the new pump.' }, { t: 'Whether the old wiring in the wall can stay.' }
    ],
    [ // vote
      { t: 'Pizza or subs for the Friday crew lunch.' }, { t: 'What music plays in the shop at lunch.' }, { t: 'What colour to paint the crew’s gang box.' },
      { t: 'Which day this month to have the crew barbecue.' }, { t: 'What to name the crew’s group chat.' }, { t: 'Which of two equal parking spots the crew truck uses.' }
    ],
    [ // everyone agrees
      { t: 'How the crew shares the weekend clean-up shifts for the next three months.' }, { t: 'The crew’s ground rules for clean-up at the end of each day.' },
      { t: 'How the crew takes turns on the dirty jobs for the rest of the job.' }, { t: 'What time the crew starts each day this summer.' },
      { t: 'How the crew will share the one company truck for the whole job.' }, { t: 'The crew’s rule for phones on site.' }
    ]
  ];
  P.register({
    id: 'collaboration-decision-method',
    skill: 'collaboration',
    title: 'Pick how the crew decides',
    level: 2,
    levels: [2],
    make: function (R) {
      var c = R.int(0, 3), x = R.pick(DM_BANK[c]), fb = [];
      DM.forEach(function (m, w) {
        if (w === c) return;
        var h = c === 0 && x.s && w === 2 ? 'Safety is not a popularity contest. The competent person decides, and anyone can stop unsafe work.' :
          c === 0 ? 'There is no time for that here, or it is about safety. Someone has to call it now.' :
          c === 1 ? 'It is a technical question. Ask the person who knows the answer best.' :
          c === 2 ? 'The stakes are low and any answer works. A quick vote is fine.' :
          'Everyone will live with this every day, so the crew needs to buy in. Talk it through until everyone can live with it.';
        fb.push({ choice: w, hint: h });
      });
      return {
        type: 'choice',
        prompt: '<p>A crew has to make a choice. Before anyone talks it through, the crew agrees how it will decide.</p><p><b>' + x.t + '</b></p>',
        legend: 'Which way should the crew decide?',
        options: DM.slice(),
        answer: c,
        steps: [['What kind of choice', cap(DM_WHEN[c]) + '.'], ['Way', DM[c] + '.']],
        answerText: DM[c] + '. It fits because ' + DM_WHEN[c] + '.',
        feedback: fb
      };
    }
  });

  /* ======================= Lesson 7 append: paper or head ======================= */
  var PH = ['Written down', 'In someone’s hands and head'];
  var PH_BANK = [
    { t: 'The torque value for the flange bolts on the manufacturer’s sheet', b: 0, h: 'It is printed on the manufacturer’s sheet, so anyone can look it up.' },
    { t: 'The stair rise and run on the stamped drawing', b: 0, h: 'It is on the drawing, so anyone can look it up.' },
    { t: 'The company’s lockout procedure', b: 0, h: 'It is a written company procedure.' },
    { t: 'The nailing schedule in the building code', b: 0, h: 'It is in the code, a written document.' },
    { t: 'The paint colour in the finish schedule', b: 0, h: 'It is written in the finish schedule.' },
    { t: 'The safe work procedure for the chop saw', b: 0, h: 'It is a written procedure.' },
    { t: 'The weld size on the shop drawing', b: 0, h: 'It is on the shop drawing.' },
    { t: 'The inspection list on the building permit', b: 0, h: 'It is printed on the permit.' },
    { t: 'The cure time on the bag of grout', b: 0, h: 'It is printed on the bag.' },
    { t: 'The crane’s load chart', b: 0, h: 'It is a written chart that comes with the crane.' },
    { t: 'The delivery address and gate code in the job binder', b: 0, h: 'It is written in the job binder.' },
    { t: 'The overtime rule in the company handbook', b: 0, h: 'It is written in the handbook.' },
    { t: 'How a good weld sounds while you run the bead', b: 1, h: 'Nobody wrote it down. You learn it by welding beside someone who knows.' },
    { t: 'Where the old pipes hide in this building', b: 1, h: 'It lives in the heads of the people who have worked in the building. Write down what you can.' },
    { t: 'How the old compressor sounds just before it trips', b: 1, h: 'It is something people know from being there.' },
    { t: 'Which corner of the basement floods in a heavy rain', b: 1, h: 'People know it from experience. It is worth writing down.' },
    { t: 'How much to pre-bend conduit so it springs back to the right angle', b: 1, h: 'It is a feel learned in the hands.' },
    { t: 'Which supplier’s studs always come crooked', b: 1, h: 'It is crew know-how from past deliveries.' },
    { t: 'How tight is tight enough on a fitting you can feel', b: 1, h: 'It is a feel learned by doing it beside someone.' },
    { t: 'The trick for marking stringers so none gets flipped', b: 1, h: 'It is a journeyperson’s tip until someone writes a job note.' },
    { t: 'Which inspector likes to see photos before the visit', b: 1, h: 'It is something the crew knows from past jobs.' },
    { t: 'How to tell by the smell that the motor windings are getting hot', b: 1, h: 'It is experience, learned on the job.' },
    { t: 'The fastest way to load the truck so the first items out are on top', b: 1, h: 'It is crew know-how, until someone writes it down.' },
    { t: 'When the concrete is ready to float by pressing it with your thumb', b: 1, h: 'It is a feel learned by working beside a finisher.' }
  ];
  P.register({
    id: 'collaboration-paper-or-head',
    skill: 'collaboration',
    title: 'Paper or head: where crew know-how lives',
    level: 1,
    levels: [1],
    make: function (R) {
      var pick;
      do { pick = R.sample(PH_BANK, 8); } while (pick.every(function (x) { return x.b === pick[0].b; }));
      return {
        type: 'classify',
        prompt: '<p>Some of what a crew knows is written down, where anyone can look it up. Some of it lives in people’s hands and heads, and leaves when they do unless someone learns it and writes down what can be written.</p>',
        legend: 'Where does each piece of know-how live?',
        cards: pick.map(function (x) { return x.t; }),
        buckets: PH.slice(),
        answer: pick.map(function (x) { return x.b; }),
        steps: PH.map(function (b, bi) { var l = pick.filter(function (x) { return x.b === bi; }).map(function (x) { return x.t; }); return [b, l.length ? l.join(', ') : 'none']; }),
        answerText: PH.map(function (b, bi) { return b + ': ' + pick.filter(function (x) { return x.b === bi; }).map(function (x) { return x.t; }).join(', '); }).join('. ') + '.',
        feedback: pick.map(function (x, i) { return { card: i, bucket: 1 - x.b, hint: x.h }; })
      };
    }
  });

  /* ======================= Lesson 10 append: interfaces ======================= */
  var IF_BANK = [
    ['Blocking in the wall for the upper cabinets', 'Framer', 'the cabinet installer needs something solid to screw into before the wall is boarded'],
    ['Blocking for the grab bars in a washroom', 'Framer', 'the grab bars need solid backing before the wall is closed'],
    ['An opening in the floor framing for the shower drain', 'Framer', 'the plumber needs the opening before rough-in'],
    ['Backing for a wall-hung sink', 'Framer', 'the sink needs solid backing before the wall is closed'],
    ['A rough opening framed for the window', 'Framer', 'the window installer needs the opening the right size'],
    ['A sleeve through the slab for the drain', 'Plumber', 'the concrete crew pours around it, so it must be set before the pour'],
    ['Water and drain lines stubbed out under the sink location', 'Plumber', 'the cabinet installer and the countertop need them in the right place'],
    ['The tub set and tested before the wall is boarded', 'Plumber', 'the drywall and tile crews need it in before they close the wall'],
    ['A gas line run to the range location', 'Plumber', 'the appliance installer needs it there before the range goes in'],
    ['A dedicated circuit and box for the dishwasher', 'Electrician', 'the appliance cannot be connected without it'],
    ['An outlet box set at the height the tile layout needs', 'Electrician', 'the tile setter needs the box on a grout line, not in the middle of a tile'],
    ['Wiring for the exhaust fan before the ceiling is boarded', 'Electrician', 'the drywall crew cannot close the ceiling until it is in'],
    ['Boxes for the light fixtures in the ceiling', 'Electrician', 'the drywall crew cuts around them when it boards'],
    ['A disconnect for the rooftop unit', 'Electrician', 'the HVAC crew needs power to start the unit'],
    ['Walls boarded and taped so the cabinets can go on', 'Drywall crew', 'the cabinet installer hangs the cabinets on finished walls'],
    ['Backer board on the shower walls', 'Drywall crew', 'the tile setter needs a solid, water-resistant base', 'tile'],
    ['Ceiling boarded so the light trims can go on', 'Drywall crew', 'the electrician finishes the lights on a closed ceiling'],
    ['Base cabinets set and level so the countertop can be measured', 'Cabinet installer', 'the countertop fabricator measures from the set cabinets'],
    ['The sink base cabinet in place so the plumber can hook up the drain', 'Cabinet installer', 'the plumber needs the cabinet set to finish the drain'],
    ['The roof curb for the rooftop unit flashed and sealed', 'Roofer', 'the HVAC crew needs the curb flashed and sealed before the unit is set'],
    ['Roof flashing around the plumbing vents', 'Roofer', 'the vents leak until the roofer flashes them'],
    ['Duct runs in the ceiling before the electrical rough-in', 'HVAC crew', 'the electrician routes wire and boxes around the ducts'],
    ['The size and spot of the supply grille marked on the bulkhead framing', 'HVAC crew', 'the drywall crew needs the size and spot before it boards the bulkhead and cuts the opening'],
    ['Embed plates cast into the wall for the steel beam', 'Concrete crew', 'the steel crew welds the beam seat to the plates'],
    ['Anchor bolts set in the footing for the steel columns', 'Concrete crew', 'the steel erector bolts the column base plates to them'],
    ['The slab poured and cured so the framers can snap lines', 'Concrete crew', 'the framers need a hard, flat floor to lay out on'],
    ['Steel column base plates set and grouted', 'Steel erector', 'the framers and the deck crew build on the steel'],
    ['Vapour barrier sealed around every box', 'Insulator', 'the inspector checks it before the drywall goes on'],
    ['Primer on the walls so the tile adhesive bonds', 'Painter', 'the tile setter needs a sealed surface where the spec calls for it'],
    ['Floor tile set and grouted so the vanity can sit on it', 'Tile setter', 'the cabinet installer sets the vanity on the finished floor']
  ];
  P.register({
    id: 'collaboration-interface-match',
    skill: 'collaboration',
    title: 'Who provides it at the interface',
    level: 1,
    levels: [1, 2],
    make: function (R, level) {
      var n = level === 1 ? 4 : 5, pick, seen;
      /* On some jobs the tile setter installs the backer board, so that card never shares an item with the tile setter. */
      do {
        pick = []; seen = {};
        R.shuffle(IF_BANK).forEach(function (x) { if (pick.length < n && !seen[x[1]]) { seen[x[1]] = 1; pick.push(x); } });
      } while (pick.some(function (x) { return x[3] === 'tile'; }) && seen['Tile setter']);
      var fb = [];
      pick.forEach(function (x, i) { pick.forEach(function (_, j) { if (i !== j) fb.push({ left: i, right: j, hint: q(x[0]) + ' comes from the ' + (x[1] === 'HVAC crew' ? x[1] : x[1].toLowerCase()) + ': ' + x[2] + '.' }); }); });
      return {
        type: 'match',
        prompt: '<p>An interface is a place where one trade’s work has to be there before another trade can do theirs. Match each one to the trade that must provide it.</p>',
        legend: 'Who provides it?',
        left: pick.map(function (x) { return x[0]; }),
        right: pick.map(function (x) { return x[1]; }),
        answer: pick.map(function (_, k) { return k; }),
        steps: pick.map(function (x) { return [x[0], x[1] + ', because ' + x[2] + '.']; }),
        answerText: pick.map(function (x) { return x[0] + ': ' + x[1]; }).join('. ') + '.',
        feedback: fb
      };
    }
  });

  /* ======================= Lesson 11 append: communication channels ======================= */
  function ch(n) { return n * (n - 1) / 2; }
  P.register({
    id: 'collaboration-communication-channels',
    skill: 'collaboration',
    title: 'Count the communication channels on a crew',
    level: 2,
    levels: [2, 3],
    make: function (R, level) {
      var n = R.int(3, 30), who = R.pick(['A framing crew', 'A shop', 'A fit-out crew', 'A pipe crew', 'A paving crew', 'A shutdown crew']);
      if (level === 2) {
        var a = ch(n);
        return {
          type: 'number',
          prompt: '<p>' + who + ' has <b>' + n + '</b> people. Every pair of people is one channel a message can travel along.</p><p>Channels = n × (n − 1) ÷ 2</p>',
          legend: 'How many channels are there?',
          answer: a, dp: 0, unit: 'channels', units: ['channels'], unitName: 'channels',
          steps: [['Brackets first', n + ' − 1 = ' + (n - 1)], ['Multiply', n + ' × ' + (n - 1) + ' = ' + n * (n - 1)], ['Divide by 2', n * (n - 1) + ' ÷ 2 = ' + a]],
          answerText: a + ' channels.',
          feedback: [
            { value: n * (n - 1), hint: 'Not halved. n × (n − 1) counts each pair twice, Ana to Ben and Ben to Ana. Divide by 2.' },
            { value: n * n, hint: 'Work the brackets first: n × (n − 1), not n × n.' },
            { value: n - 1, hint: 'That is the channels from one person only. Count every pair on the crew.' },
            { value: n * n / 2, hint: 'Use n − 1 in the brackets, not n.' }
          ]
        };
      }
      var k = R.int(1, 5), b = ch(n), c = ch(n + k), inc = c - b;
      return {
        type: 'number',
        prompt: '<p>' + who + ' has <b>' + n + '</b> people. Then <b>' + k + '</b> more ' + U.plural(k, 'person joins', 'people join') + '.</p><p>Channels = n × (n − 1) ÷ 2</p>',
        legend: 'How many more channels are there now?',
        answer: inc, dp: 0, unit: 'channels', units: ['channels'], unitName: 'channels',
        steps: [['Before', n + ' × ' + (n - 1) + ' ÷ 2 = ' + b], ['After', (n + k) + ' × ' + (n + k - 1) + ' ÷ 2 = ' + c], ['Increase', c + ' − ' + b + ' = ' + inc]],
        answerText: inc + ' more channels (from ' + b + ' to ' + c + ').',
        feedback: [
          { value: c, hint: 'That is the total now. The question asks how many more: subtract the channels before.' },
          { value: k * (n - 1), hint: k === 1 ? 'The new person talks to all ' + n + ' people already there, so that is ' + n + ' new channels, not ' + (n - 1) + '. Work out before and after, then subtract.' : 'The new people also talk to each other, and each one talks to everyone. Work out the channels before and after, then subtract.' },
          { value: k, hint: 'That is the number of new people, not new channels. Work out before and after, then subtract.' },
          { value: c * 2 - b * 2, hint: 'Not halved. Divide each count by 2.' }
        ]
      };
    }
  });

  /* ======================= Lesson 13: RACI check ======================= */
  var RACI_JOBS = [
    { co: 'Riverbend Decks', tasks: ['Order the lumber', 'Book the footing inspection', 'Dig and pour the footings', 'Set the posts and beams', 'Hang the joists', 'Cut the stair stringers', 'Choose the railing style', 'Check the railing before handover'] },
    { co: 'Ironwood Fabrication', tasks: ['Cut the pipe', 'Fit up the sections', 'Weld the sections', 'Grind the welds', 'Check against the shop drawing', 'Prime the sections', 'Load the truck', 'Book the delivery'] },
    { co: 'Cedar Flats Builders', tasks: ['Order the trusses', 'Frame the walls', 'Set the trusses', 'Book the framing inspection', 'Sheath the roof', 'Install blocking', 'Clean up the site', 'Sign off the framing'] }
  ];
  var RACI_PEOPLE = ['Sam (foreman)', 'Ana (lead hand)', 'Lena (journeyperson)', 'Kyle (apprentice)', 'Ravi (labourer)'];
  var FAULTS = ['Follows the rules', 'Two A’s', 'No A', 'No R'];
  function validRow(R, np, forceAR) {
    var a = R.int(0, np - 1), row = [], i;
    for (i = 0; i < np; i++) row.push(R.pick(['C', 'I', '', '']));
    var ar = forceAR || R.chance(0.35);
    row[a] = ar ? 'A/R' : 'A';
    if (!ar) { var others = []; for (i = 0; i < np; i++) if (i !== a) others.push(i); R.sample(others, R.int(1, 2)).forEach(function (k) { row[k] = 'R'; }); }
    return row;
  }
  function counts(row) { var A = 0, Rr = 0; row.forEach(function (c) { if (c === 'A' || c === 'A/R') A++; if (c === 'R' || c === 'A/R') Rr++; }); return { A: A, R: Rr }; }
  function faultOf(row) { var c = counts(row); return c.A > 1 ? 1 : c.A === 0 ? 2 : c.R === 0 ? 3 : 0; }
  function breakRow(R, row, f) {
    var i, a = row.findIndex(function (c) { return c === 'A' || c === 'A/R'; });
    if (f === 1) { var free = []; for (i = 0; i < row.length; i++) if (row[i] !== 'R' && row[i] !== 'A' && row[i] !== 'A/R') free.push(i); if (!free.length) return false; row[R.pick(free)] = 'A'; if (counts(row).R === 0) return false; }
    if (f === 2) { if (row[a] === 'A/R') row[a] = 'R'; else row[a] = 'C'; }
    if (f === 3) { for (i = 0; i < row.length; i++) { if (row[i] === 'R') row[i] = R.pick(['C', 'I']); if (row[i] === 'A/R') row[i] = 'A'; } }
    return faultOf(row) === f;
  }
  function raciChart(R, nRows, np, faultsWanted) {
    var job = R.pick(RACI_JOBS), people = RACI_PEOPLE.slice(0, np), tasks = R.sample(job.tasks, nRows), rows = [], fIdx = R.sample(tasks.map(function (_, k) { return k; }), faultsWanted);
    tasks.forEach(function (t, k) {
      var row, f = fIdx.indexOf(k) >= 0 ? R.int(1, 3) : 0, tries = 0;
      do { row = validRow(R, np); } while (f && !breakRow(R, row, f) && ++tries < 30);
      rows.push({ t: t, cells: row, f: faultOf(row) });
    });
    return { job: job, people: people, rows: rows };
  }
  /* first names in the head row, so the chart fits a phone. The roles go in a line above it. */
  function chartHtml(ch) {
    return '<p>' + ch.people.join(', ') + '.</p>' + grid(['Task'].concat(ch.people.map(function (p) { return p.split(' (')[0]; })), ch.rows.map(function (r) { return [esc(r.t)].concat(r.cells); }));
  }
  function rowWhy(r) { var c = counts(r.cells); return c.A + ' ' + U.plural(c.A, 'A', 'A’s') + ' and ' + c.R + ' ' + U.plural(c.R, 'R', 'R’s') + (r.cells.indexOf('A/R') >= 0 ? ' (A/R counts as one A and one R)' : ''); }
  function raciClassify(R, level) {
    var ch = raciChart(R, R.int(5, 8), R.int(4, 5), R.int(1, 3));
    var buckets = level === 1 ? ['Follows the rules', 'Needs a fix'] : FAULTS.slice();
    var ans = ch.rows.map(function (r) { return level === 1 ? (r.f ? 1 : 0) : r.f; }), fb = [];
    ch.rows.forEach(function (r, i) {
      var hasAR = r.cells.indexOf('A/R') >= 0;
      buckets.forEach(function (_, b) {
        if (b === ans[i]) return;
        if (!r.f && hasAR && (b === 1)) fb.push({ card: i, bucket: b, hint: q(r.t) + ': A/R in one box is one A and one R, not two A’s. This row follows the rules.' });
        else fb.push({ card: i, bucket: b, hint: q(r.t) + ' has ' + rowWhy(r) + '.' });
      });
    });
    return {
      type: 'classify',
      prompt: '<p>' + ch.job.co + ' (fictional) drew this RACI chart. The rules: <b>exactly one A</b> and <b>at least one R</b> on every task. A/R in one box counts as one A and one R.</p>' + chartHtml(ch),
      legend: level === 1 ? 'Which rows need a fix?' : 'What is wrong with each row?',
      cards: ch.rows.map(function (r) { return r.t; }),
      buckets: buckets,
      answer: ans,
      steps: ch.rows.map(function (r, i) { return [r.t, rowWhy(r) + '. ' + buckets[ans[i]] + '.']; }),
      answerText: ch.rows.map(function (r, i) { return r.t + ': ' + buckets[ans[i]]; }).join('. ') + '.',
      feedback: fb
    };
  }
  function raciChoice(R) {
    var ch = raciChart(R, R.int(4, 6), 4, 0), k = R.int(0, ch.rows.length - 1), f = R.chance(0.25) ? 0 : R.int(1, 3), row, tries = 0;
    if (f === 0) row = validRow(R, 4, true);
    else do { row = validRow(R, 4); } while (!breakRow(R, row, f) && ++tries < 30);
    ch.rows[k].cells = row; ch.rows[k].f = faultOf(row);
    var r = ch.rows[k], ans = r.f, opts = ['Nothing, it follows the rules', 'It has two A’s', 'It has no A', 'It has no R'], fb = [];
    opts.forEach(function (_, i) {
      if (i === ans) return;
      fb.push({ choice: i, hint: (ans === 0 && i === 1 && r.cells.indexOf('A/R') >= 0) ? 'A/R in one box is one A and one R, not two A’s.' : 'Count again: the row has ' + rowWhy(r) + '.' });
    });
    return {
      type: 'choice',
      prompt: '<p>' + ch.job.co + ' (fictional) drew this RACI chart. The rules: exactly one A and at least one R on every task.</p>' + chartHtml(ch) + '<p>Look at the row <b>' + esc(r.t) + '</b>.</p>',
      legend: 'What is wrong with this row?',
      options: opts,
      answer: ans,
      steps: [['Count the letters', rowWhy(r)], ['Rule check', opts[ans] + '.']],
      answerText: opts[ans] + '. The row has ' + rowWhy(r) + '.',
      feedback: fb
    };
  }
  P.register({
    id: 'collaboration-raci-check',
    skill: 'collaboration',
    title: 'Check a RACI chart against the rules',
    level: 1,
    levels: [1, 2],
    forms: ['classify', 'choice'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = level === 1 ? 'classify' : (R.chance(0.6) ? 'classify' : 'choice');
      return form === 'choice' ? lvl(raciChoice(R), 2) : raciClassify(R, level);
    }
  });

  /* ======================= Lesson 14 append: the life of a job, gates ======================= */
  var PHASES = ['Owner’s idea', 'Design', 'Permits', 'Tender', 'Contract award', 'Build', 'Final inspections and commissioning', 'Handover and close-out', 'Warranty'];
  var PHASE_JOBS = ['a community centre', 'a fire hall', 'a school gym', 'a small clinic', 'a library', 'a recreation centre'];
  P.register({
    id: 'collaboration-job-phase-order',
    skill: 'collaboration',
    title: 'Put the life of a job in order',
    level: 1,
    levels: [1],
    make: function (R) {
      var idx = R.sample(PHASES.map(function (_, k) { return k; }), 6).sort(function (a, b) { return a - b; });
      var items = idx.map(function (k) { return PHASES[k]; }), fb = [];
      for (var k = 0; k + 1 < items.length; k++) fb.push({ pair: [k, k + 1], hint: 'Look again at ' + q(items[k]) + ' and ' + q(items[k + 1]) + '. Which one has to happen first?' });
      var d = items.indexOf('Design'), t = items.indexOf('Tender');
      if (d >= 0 && t >= 0) fb.push({ pair: [d, t], hint: 'Tender comes after design: bidders need the drawings to price the job.' });
      var b = items.indexOf('Build'), h = items.indexOf('Handover and close-out');
      if (b >= 0 && h >= 0) fb.push({ pair: [b, h], hint: 'The owner gets the keys after the building is built and inspected.' });
      return {
        type: 'order',
        prompt: '<p>An owner is having ' + R.pick(PHASE_JOBS) + ' built, design-bid-build, as in lesson 14. Put these stages of the job’s life in order.</p>',
        legend: 'First to last. Use the arrow buttons to move a stage up or down.',
        items: items,
        steps: items.map(function (s, i) { return [String(i + 1), s]; }),
        answerText: items.join(', then ') + '.',
        feedback: fb
      };
    }
  });

  /* Each job: steps in order, with the index of the booking step, the gate and the cover-up step. */
  var GATE_JOBS = [
    { job: 'pouring the footings for a garage', steps: ['Dig the footing trench', 'Build the footing forms', 'Place the rebar', 'With the rebar placed, book the form inspection', 'Form inspection passes', 'Pour the concrete', 'Strip the forms'], book: 3, gate: 4, cover: 5, fix: 'Fix the forms or rebar, then book the re-inspection', failName: 'the form inspection' },
    { job: 'roughing in the plumbing in a washroom', steps: ['Frame the walls', 'Run the drains, vents and water lines', 'Test the piping', 'With the piping tested, book the rough-in inspection', 'Rough-in inspection passes', 'Close in the wall with insulation and drywall', 'Set the fixtures'], book: 3, gate: 4, cover: 5, fix: 'Fix the piping, then book the re-inspection', failName: 'the rough-in inspection' },
    { job: 'roughing in the wiring in a basement suite', steps: ['Set the boxes', 'Pull the wire', 'Make up the grounds and splices in the boxes', 'With the splices made up, book the rough-wiring inspection', 'Rough-wiring inspection passes', 'Insulate and board the walls', 'Install the devices and cover plates'], book: 3, gate: 4, cover: 5, fix: 'Fix the wiring, then book the re-inspection', failName: 'the rough-wiring inspection' },
    { job: 'insulating the outside walls of a house', steps: ['Install the batt insulation', 'Install the vapour barrier and seal the laps', 'Seal around the boxes and pipes', 'With every box and pipe sealed, book the insulation and vapour barrier inspection', 'Insulation and vapour barrier inspection passes', 'Hang the drywall', 'Tape and mud the drywall'], book: 3, gate: 4, cover: 5, fix: 'Fix the vapour barrier, then book the re-inspection', failName: 'the insulation and vapour barrier inspection' },
    { job: 'starting up a new pump', steps: ['Lock out the motor', 'Set the motor on its base and bolt it down', 'Align the shafts and write down the readings', 'With the readings written down, ask the lead hand to check the alignment', 'The lead hand checks and signs the readings', 'Install the coupling guard', 'Remove the locks and start the pump with everyone clear'], book: 3, gate: 4, cover: 5, fix: 'Re-align the shafts, then ask for the check again', failName: 'the lead hand’s alignment check' },
    { job: 'framing the walls of a house', steps: ['Snap the wall lines on the subfloor', 'Frame and stand the walls', 'Install the hold-downs and nail off the shear walls', 'With the nailing done, book the framing inspection', 'Framing inspection passes', 'Install the insulation', 'Hang the drywall'], book: 3, gate: 4, cover: 5, fix: 'Fix the nailing or the hold-downs, then book the re-inspection', failName: 'the framing inspection' },
    { job: 'laying a new sewer line to a house', steps: ['Dig the trench', 'Lay the pipe on its bedding', 'Make up and test the joints', 'With the joints tested, book the sewer inspection', 'Sewer inspection passes', 'Backfill the trench', 'Patch the driveway'], book: 3, gate: 4, cover: 5, fix: 'Fix the pipe or the joints, then book the re-inspection', failName: 'the sewer inspection' }
  ];
  function gateOrder(R) {
    var g = R.pick(GATE_JOBS), keep = g.steps.map(function (_, k) { return k; });
    if (R.chance(0.5)) { var drop = R.pick([0, 1, 2, 6].filter(function (k) { return k !== g.book && k !== g.gate && k !== g.cover; })); keep.splice(keep.indexOf(drop), 1); }
    var items = keep.map(function (k) { return g.steps[k]; }), at = function (k) { return keep.indexOf(k); }, fb = [];
    for (var k = 0; k + 1 < items.length; k++) fb.push({ pair: [k, k + 1], hint: 'Look again at ' + q(items[k]) + ' and ' + q(items[k + 1]) + '. Which one has to be done first?' });
    fb.push({ pair: [at(g.gate), at(g.cover)], hint: 'Nothing covers the work until the gate passes. ' + q(g.steps[g.cover]) + ' comes after ' + q(g.steps[g.gate]) + '.' });
    fb.push({ pair: [at(g.book), at(g.cover)], hint: 'The check is booked before the work is covered, never after.' });
    fb.push({ pair: [at(g.book), at(g.gate)], hint: 'A check cannot pass before it is booked.' });
    return {
      type: 'order',
      prompt: '<p>A crew is ' + g.job + ' (fictional job). One step is a gate: the work does not go on until a check passes. Put the steps in order.</p>',
      legend: 'First to last. Use the arrow buttons to move a step up or down.',
      items: items,
      steps: items.map(function (s, i) { return [String(i + 1) + (s === g.steps[g.gate] ? ' (the gate)' : ''), s]; }),
      answerText: items.join(', then ') + '. The gate is ' + q(g.steps[g.gate]) + '.',
      feedback: fb
    };
  }
  function gateBranch(R) {
    var g = R.pick(GATE_JOBS);
    var opts = [g.fix, cap(g.steps[g.cover].charAt(0).toLowerCase() + g.steps[g.cover].slice(1)) + ' anyway. The check can be done later', 'Book the next inspection on the list and keep going', 'Ask the inspector to pass it this time'];
    return {
      type: 'choice',
      prompt: '<p>A crew is ' + g.job + ' (fictional job). They booked the check, but <b>' + g.failName + ' fails</b>.</p>',
      legend: 'What is the next step?',
      options: opts,
      shuffle: true,
      answer: 0,
      steps: [['A failed gate', 'The work does not go on.'], ['Next step', g.fix + '.'], ['Then', 'Only after it passes: ' + g.steps[g.cover].charAt(0).toLowerCase() + g.steps[g.cover].slice(1) + '.']],
      answerText: g.fix + '. Nothing covers the work until the gate passes.',
      feedback: [
        { choice: 1, hint: 'Nothing covers the work until the gate passes. Covering it hides the problem the check found.' },
        { choice: 2, hint: 'The failed check comes first. Fix it and re-book before you move on.' },
        { choice: 3, hint: 'The check failed for a reason. Fix every item on the list, then re-book.' }
      ]
    };
  }
  P.register({
    id: 'collaboration-gate-order',
    skill: 'collaboration',
    title: 'Book it, pass the gate, then cover it',
    level: 1,
    levels: [1, 2],
    forms: ['order', 'branch'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = level === 1 ? 'order' : (R.chance(0.5) ? 'branch' : 'order');
      return form === 'branch' ? lvl(gateBranch(R), 2) : lvl(gateOrder(R), 1);
    }
  });

  /* ======================= Lesson 15 append: ready or not ======================= */
  var CHECKS = [
    { n: 'Material', t: ['the material is on site where it is needed', 'the material was delivered to the floor yesterday'], f: ['the material is still at the supplier', 'the material is in the shop, not on site'] },
    { n: 'Information', t: ['the drawing is the current revision', 'the latest drawing and the instructions are in the binder'], f: ['the only drawing on site is an old revision', 'the engineer has not answered the question about the detail'] },
    { n: 'Permit', t: ['the inspection it needs is booked', 'no permit or inspection is needed for this task'], f: ['the inspection it needs has not been booked', 'the hot work permit has not been issued'] },
    { n: 'Area', t: ['the area is clear and the trade before is finished', 'the area is swept and nobody else is working there'], f: ['the electricians are still working in the area', 'the painter’s gear is still in the room'] },
    { n: 'Tools and equipment', t: ['the tools and equipment are here and working', 'every tool on the task list is here and charged'], f: ['the only lift on site is tagged out for repair', 'a tool the task needs is at the shop for repair'] }
  ];
  var READY_TASKS = ['Board suite 5', 'Frame the wall in unit 2', 'Weld out order 24', 'Install the handrail on the east stair', 'Set the pump on its base', 'Hang the upper cabinets in unit 3', 'Run conduit in the mechanical room'];
  function cardHtml(task, flags, R) {
    return '<p>Task card: <b>' + task + '</b></p><ul>' + CHECKS.map(function (c, i) { return '<li>' + c.n + ': ' + R.pick(flags[i] ? c.t : c.f) + '.</li>'; }).join('') + '</ul>';
  }
  function readyItem(R) {
    var flags = [true, true, true, true, true], allOk = R.chance(0.3);
    if (!allOk) R.sample([0, 1, 2, 3, 4], R.int(1, 2)).forEach(function (k) { flags[k] = false; });
    var task = R.pick(READY_TASKS), html = cardHtml(task, flags, R), missing = CHECKS.filter(function (_, i) { return !flags[i]; }).map(function (c) { return c.n.toLowerCase(); });
    var opts = ['Ready: it can go in Doing', 'Not ready: it goes to Waiting on'], ans = allOk ? 0 : 1;
    return {
      type: 'choice',
      prompt: '<p>A task is ready only when all five checks pass: material, information, permit, area, tools and equipment.</p>' + html,
      legend: 'Is this task ready to start?',
      options: opts,
      answer: ans,
      steps: CHECKS.map(function (c, i) { return [c.n, flags[i] ? 'passes' : 'fails']; }).concat([['Answer', allOk ? 'All five pass: ready.' : 'Not ready. The ' + missing.join(' and ') + ' ' + U.plural(missing.length, 'check fails', 'checks fail') + '.']]),
      answerText: opts[ans] + '.' + (allOk ? '' : ' The ' + missing.join(' and ') + ' ' + U.plural(missing.length, 'check fails', 'checks fail') + '.'),
      feedback: [allOk ? { choice: 1, hint: 'All five checks pass, so it is ready to start.' } : { choice: 0, hint: 'One missing item means the card goes to Waiting on, not Doing.' }]
    };
  }
  function missingItem(R) {
    var flags = [true, true, true, true, true], miss = R.int(0, 4); flags[miss] = false;
    var task = R.pick(READY_TASKS), html = cardHtml(task, flags, R), fb = [];
    CHECKS.forEach(function (c, i) { if (i !== miss) fb.push({ choice: i, hint: 'The ' + c.n.toLowerCase() + ' check passes. Read each line again and find the one that is a no.' }); });
    return {
      type: 'choice',
      prompt: '<p>This card is not ready to start. One check fails.</p>' + html,
      legend: 'Which check fails?',
      options: CHECKS.map(function (c) { return c.n; }),
      answer: miss,
      steps: CHECKS.map(function (c, i) { return [c.n, flags[i] ? 'passes' : 'fails']; }).concat([['So', 'The card goes to Waiting on until the ' + CHECKS[miss].n.toLowerCase() + ' check passes.']]),
      answerText: CHECKS[miss].n + '. The card goes to Waiting on, not Doing.',
      feedback: fb
    };
  }
  P.register({
    id: 'collaboration-ready-or-not',
    skill: 'collaboration',
    title: 'Is the task ready to start?',
    level: 1,
    levels: [1, 2],
    forms: ['ready', 'missing'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = level === 1 ? 'ready' : (R.chance(0.6) ? 'missing' : 'ready');
      return form === 'missing' ? lvl(missingItem(R), 2) : lvl(readyItem(R), 1);
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
