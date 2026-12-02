/* Creativity and innovation practice generators for the IS4S practice engine (brand/practice.js).
   creativity-innovation-force-field-score: add the weights of the forces for and against a change, find the net score and
     pick which force against to work on (Creativity lesson 7, form pitch, and Adaptability, form change).
   creativity-innovation-idea-grouping: sort ideas from a quiet round into the piles they belong in (Creativity lesson 3).
   creativity-innovation-benefit-type: sort what a change does into gains you can count, gains that are hard to count and
     downsides, then match a hard-to-count gain to a number that moves with it (Creativity lesson 11).
   creativity-innovation-value-add-ratio: mark the steps of a shop job as value-add or not and find the percent value-add
     (Creativity lesson 12).
   creativity-innovation-mockup-rework-cost: compare the cost of finding a defect late with the cost of a mock-up
     (Creativity lesson 13).
   creativity-innovation-serviceable-layout: pick the equipment layout the next trade can service (Creativity lesson 2).
   All companies, jobs, weights, times, costs and clearances are fictional and made up for practice. */
(function (root) {
  'use strict';
  var P = root.IS4SPractice || (typeof require === 'function' ? require('../practice.js') : null);
  var U = P.util, esc = U.esc, trim = U.trim;
  function q(s) { s = String(s).replace(/\.$/, ''); return s.charAt(0) === '“' ? s : '‘' + s + '’'; }
  function lc(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function dollars(x) { return (x < 0 ? '−' : '') + '$' + U.fmt(Math.abs(x), 0); }
  function sum(a) { return a.reduce(function (s, x) { return s + x; }, 0); }
  function idx(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
  var LETTERS = 'ABC';

  /* ---------------- forces for and against a change ---------------- */
  var FF = [
    { co: 'Coastline Steel Works', change: 'a shared tool crib with a sign-out board in the fabrication shop',
      fors: ['Less time hunting for clamps and grinders', 'Fewer tools lost each month', 'Tools get checked for damage when they come back', 'New apprentices can find tools on day one', 'Less money spent replacing tools'],
      against: ['Cost of the shelving and the board', '“We’ve always kept our own tools”', 'Half a day to set up and show everyone', 'Someone has to check the board each day', 'Worry about waiting at the crib'] },
    { co: 'Quorvale Mechanical', change: 'an app on a tablet in each truck for daily timesheets',
      fors: ['No more paper sheets lost in the truck', 'Payroll gets the hours the same day', 'Photos can go with the job notes', 'Fewer mistakes reading handwriting', 'The office stops phoning crews for missing hours'],
      against: ['Cost of the tablets and cases', 'A training day for every crew', 'Poor cell signal in basements', '“Paper works fine for us”', 'Some crew members are not used to tablets'] },
    { co: 'Northshore Pipe and Steel', change: 'a magnetic shadow board for hand tools in the pipe shop',
      fors: ['A missing tool shows right away', 'Less time looking for tools', 'The bench stays clear for fit-up', 'Fewer tools bought to replace lost ones', 'New hires learn where everything lives'],
      against: ['Cost of the board and paint', 'Ten minutes at the end of each day to hang tools back', 'Wall space the shop uses for pipe racks', '“I know where my tools are”', 'Outlines have to be repainted when tools change'] },
    { co: 'Stonebridge Builders', change: 'a five-minute pre-task huddle at the start of every shift',
      fors: ['Everyone hears the day’s plan at once', 'Hazards get named before work starts', 'Fewer trips to ask the lead hand what is next', 'Trades hear about each other’s work areas', 'New workers can ask questions early'],
      against: ['Five minutes of paid time every morning', '“We already know what we’re doing”', 'Crews start at different times', 'Noise from the other trades at the gate', 'The lead hand has to plan the day the night before'] },
    { co: 'Lakeview Concrete Forming', change: 'an aluminum forming system in place of plywood forms',
      fors: ['Forms go up faster after the first few pours', 'Less plywood thrown out after each job', 'Straighter, cleaner wall faces', 'Lighter panels to carry than wet plywood', 'Fewer nails and less cutting on site'],
      against: ['Cost of buying the panels', 'Two days to train the crew on the clamps', 'Panels have to be cleaned after every pour', '“Plywood has always worked for us”', 'A trailer is needed to move the panels'] }
  ];

  function ffForces(R, job) {
    var fN = R.int(3, 5), aN = R.int(3, 5);
    var f = R.sample(job.fors, fN).map(function (t) { return { t: t, w: R.int(1, 5) }; });
    var a = R.sample(job.against, aN).map(function (t) { return { t: t, w: R.int(1, 5) }; });
    return { f: f, a: a, F: sum(f.map(function (x) { return x.w; })), A: sum(a.map(function (x) { return x.w; })) };
  }
  function ffTables(s) {
    return U.table(['Force for', 'Weight'], s.f.map(function (x) { return [esc(x.t), String(x.w)]; }), 'Forces for the change') +
      U.table(['Force against', 'Weight'], s.a.map(function (x) { return [esc(x.t), String(x.w)]; }), 'Forces against the change');
  }
  function ffIntro(job, form) {
    return form === 'change'
      ? '<p>' + job.co + ' (fictional) is changing to <b>' + job.change + '</b>. The crew lists the forces for and against the change and weights each one from 1 (small) to 5 (big).</p>'
      : '<p>An apprentice at ' + job.co + ' (fictional) wants to pitch <b>' + job.change + '</b>. Before the pitch, she lists the forces for and against the idea and weights each one from 1 (small) to 5 (big).</p>';
  }
  function ffSumSteps(s) {
    return [
      ['Add the weights for', s.f.map(function (x) { return x.w; }).join(' + ') + ' = ' + s.F],
      ['Add the weights against', s.a.map(function (x) { return x.w; }).join(' + ') + ' = ' + s.A],
      ['Net = total for − total against', s.F + ' − ' + s.A + ' = ' + trim(s.F - s.A)]
    ];
  }

  function ffNumber(R, form) {
    var job = R.pick(FF), s = ffForces(R, job), ask = R.pick(['for', 'against', 'net']);
    var countHint = 'You counted the forces. Add their weights instead: one big force can outweigh several small ones.';
    var ans, fb = [], label, st = ffSumSteps(s);
    if (ask === 'for') { ans = s.F; label = 'Total for'; fb.push({ value: s.f.length, hint: countHint }); st = st.slice(0, 1); }
    else if (ask === 'against') { ans = s.A; label = 'Total against'; fb.push({ value: s.a.length, hint: countHint }); st = st.slice(1, 2); }
    else {
      ans = s.F - s.A; label = 'Net score';
      fb.push({ value: s.f.length - s.a.length, hint: countHint });
      fb.push({ value: s.A - s.F, hint: 'Check the order. Net = total for − total against, so subtract the total against from the total for.' });
      fb.push({ value: s.F + s.A, hint: 'The net score subtracts: total for − total against. Do not add the two sides.' });
    }
    return {
      type: 'number',
      prompt: ffIntro(job, form) + ffTables(s) + '<p>Find the <b>' + lc(label) + '</b>.' + (ask === 'net' ? ' Net = total for − total against.' : '') + '</p>',
      label: label, answer: ans, dp: 0, tol: 0,
      steps: st,
      answerText: label + ' = ' + trim(ans),
      feedback: fb
    };
  }

  /* form change: which force against to work on first for the biggest effect (the strongest one) */
  function ffChange(R) {
    var job = R.pick(FF), s, max, tries = 0;
    do {
      s = ffForces(R, job);
      max = Math.max.apply(null, s.a.map(function (x) { return x.w; }));
      tries++;
    } while (s.a.filter(function (x) { return x.w === max; }).length !== 1 && tries < 200);
    if (s.a.filter(function (x) { return x.w === max; }).length !== 1) { s.a[0].w = 5; s.a.slice(1).forEach(function (x) { if (x.w === 5) x.w = 4; }); s.A = sum(s.a.map(function (x) { return x.w; })); max = 5; }
    var min = Math.min.apply(null, s.a.map(function (x) { return x.w; }));
    var ansI = s.a.map(function (x) { return x.w; }).indexOf(max), fb = [];
    s.a.forEach(function (x, i) {
      if (i === ansI) return;
      if (x.w === min) fb.push({ choice: i, hint: q(x.t) + ' is one of the smallest forces against. The question asks for the biggest effect, so work on the strongest force against first.' });
      else fb.push({ choice: i, hint: 'There is a heavier force against than ' + q(x.t) + '. Weakening the strongest one moves the net score the most.' });
    });
    return {
      type: 'choice',
      prompt: ffIntro(job, 'change') + ffTables(s) + '<p>The crew can work on one force against first. Which one should they work on to have the biggest effect on the net score?</p>',
      legend: 'Which force against first?',
      options: s.a.map(function (x) { return x.t; }),
      answer: ansI,
      steps: ffSumSteps(s).concat([['Strongest force against', q(s.a[ansI].t) + ', weight ' + max + '. Weakening it moves the net score the most.']]),
      answerText: s.a[ansI].t + ' (weight ' + max + '), the strongest force against.',
      feedback: fb
    };
  }

  /* form pitch: which single force against, if removed, makes the net at least 1, using the smallest weight that is enough */
  var NONE_FF = 'None of them is enough. Add support first.';
  function ffPitch(R) {
    var job = R.pick(FF), wantNone = R.chance(0.2), s, net, need, cand, best, tries = 0, ok = false;
    while (!ok && tries < 1000) {
      tries++;
      s = ffForces(R, job);
      net = s.F - s.A;
      if (net > 0) continue;
      need = 1 - net;
      cand = s.a.filter(function (x) { return x.w >= need; });
      if ((cand.length === 0) !== wantNone) continue;
      if (cand.length) {
        best = Math.min.apply(null, cand.map(function (x) { return x.w; }));
        if (s.a.filter(function (x) { return x.w === best; }).length !== 1) continue;
      }
      ok = true;
    }
    if (!ok) { /* a fixed fallback that meets every rule */
      s = { f: [{ t: job.fors[0], w: 3 }, { t: job.fors[1], w: 2 }, { t: job.fors[2], w: 1 }], a: [{ t: job.against[0], w: 4 }, { t: job.against[1], w: 2 }, { t: job.against[2], w: 1 }] };
      s.F = 6; s.A = 7; net = -1; need = 2; cand = s.a.filter(function (x) { return x.w >= need; }); best = 2;
    }
    var opts = s.a.map(function (x) { return x.t; }).concat([NONE_FF]);
    var ansI = cand.length ? s.a.map(function (x) { return x.w; }).indexOf(best) : opts.length - 1;
    var fb = [];
    s.a.forEach(function (x, i) {
      if (i === ansI) return;
      if (!cand.length) fb.push({ choice: i, hint: 'Removing ' + q(x.t) + ' leaves the net at ' + trim(net) + ' + ' + x.w + ' = ' + trim(net + x.w) + '. No single force against is big enough, so add support first.' });
      else if (x.w < need) fb.push({ choice: i, hint: 'Removing ' + q(x.t) + ' leaves the net at ' + trim(net) + ' + ' + x.w + ' = ' + trim(net + x.w) + '. That is still below 1.' });
      else fb.push({ choice: i, hint: 'That works, but it is a bigger force than you need. A smaller force against is enough to make the net at least 1.' });
    });
    if (cand.length) fb.push({ choice: opts.length - 1, hint: 'One force against is enough on its own. Net after = net + weight removed. Look for a weight of at least ' + need + '.' });
    var steps = ffSumSteps(s).concat([['Net after removing one force', 'net + weight removed. To reach at least 1, the weight must be at least 1 − (' + trim(net) + ') = ' + need + '.']]);
    steps.push(cand.length
      ? ['Smallest force that is enough', q(s.a[ansI].t) + ', weight ' + best + '. Net after = ' + trim(net) + ' + ' + best + ' = ' + trim(net + best) + '.']
      : ['No force is enough', 'The strongest force against has weight ' + Math.max.apply(null, s.a.map(function (x) { return x.w; })) + ', which is less than ' + need + '. Add support for the change before pitching.']);
    return {
      type: 'choice',
      prompt: ffIntro(job, 'pitch') + ffTables(s) + '<p>She can deal with one force against completely before the pitch. Which one makes the net score at least 1 with the smallest weight removed?</p>',
      legend: 'Which force against should she deal with?',
      options: opts,
      answer: ansI,
      steps: steps,
      answerText: cand.length ? s.a[ansI].t + ' (weight ' + best + '). Net after = ' + trim(net + best) + '.' : NONE_FF,
      feedback: fb
    };
  }

  P.register({
    id: 'creativity-innovation-force-field-score',
    skill: 'creativity-innovation',
    title: 'Score the forces for and against a change',
    level: 1,
    levels: [1, 2],
    forms: ['pitch', 'change'],
    make: function (R, level, opts) {
      var form = (opts && opts.form) || R.pick(['pitch', 'change']);
      if (level === 1 || R.chance(0.3)) return ffNumber(R, form);
      return form === 'change' ? ffChange(R) : ffPitch(R);
    }
  });

  /* ---------------- grouping ideas from a quiet round ---------------- */
  /* Each problem: three piles, each with what it is about and ideas that fit it best. both: ideas that fit two piles.
     The engine accepts one pile per card, so ideas that fit two piles are named in the worked answer, not dealt as cards. */
  var IDEAS = [
    { co: 'Northshore Pipe and Steel', q: 'How might we stop losing small fittings on a piping job?',
      groups: [
        { name: 'Better containers', why: 'what the fittings are kept in', ideas: ['Trays with lids for fittings', 'Magnetic trays on the scissor lift', 'A belt pouch for fittings only', 'Labelled bins on the gang box', 'A divided case for each fitter'] },
        { name: 'Kits and counts', why: 'how many fittings go out and where they go', ideas: ['Kit the fittings for each spool from the drawing', 'Count fittings out each morning', 'A sign-out sheet for the fitting bins', 'Order fittings by the spool, not by the box', 'Mark each kit bag with its spool number'] },
        { name: 'Clean-up routines', why: 'habits at breaks and at the end of the day', ideas: ['Check the lift deck at every break', 'Sweep under the work at the end of the day', 'Return unused fittings before lunch', 'A two-minute pick-up before moving the lift', 'Check pockets and pouches before leaving the floor'] }
      ],
      both: [['Bring only one spool’s fittings to the work area at a time', 'Kits and counts', 'Clean-up routines']] },
    { co: 'Stonebridge Builders', q: 'How might we stop the crew waiting for the hoist every morning?',
      groups: [
        { name: 'Book the hoist', why: 'who gets the hoist and when', ideas: ['Book hoist times the day before', 'Post a hoist sign-up sheet at the gate', 'Ask the operator for a morning schedule', 'Give each trade a fixed hoist slot', 'Radio the operator before heading to the hoist'] },
        { name: 'Get material up early', why: 'moving material before the morning rush', ideas: ['Stage tomorrow’s material on the floor before leaving', 'Load carts the night before and park them by the hoist', 'Send up the morning’s material at the end of the day before', 'Keep a small stock of screws on every floor', 'Bundle small items into one cart load'] },
        { name: 'Change start times or places', why: 'when and where crews start the day', ideas: ['Start the drywall crew 30 minutes later', 'Have one crew start on a floor they can reach by the stairs', 'Split crew start times so not everyone needs the hoist at 7:00', 'Start the day with work on the ground floor', 'Hold the morning huddle on the work floor'] }
      ],
      both: [['Order deliveries so they arrive after the morning rush', 'Get material up early', 'Change start times or places']] },
    { co: 'Coastline Steel Works', q: 'How might we stop running out of grinder discs in the shop?',
      groups: [
        { name: 'Ordering', why: 'how and when discs are bought', ideas: ['A reorder card that goes to the office when a box is half empty', 'A standing order every two weeks', 'Order discs with the steel delivery', 'Set up an account so any lead hand can order', 'Track how many boxes a month the shop uses'] },
        { name: 'Storage you can see', why: 'where the discs are kept, so you can see what is there', ideas: ['Keep discs in clear bins by grit size', 'Clear bins so the stock shows', 'One shelf for discs only, near the weld bays', 'Label each shelf space with the disc type', 'Keep the open box and the full boxes apart'] },
        { name: 'Use fewer discs', why: 'making each disc last longer', ideas: ['Show new hires the right angle so discs wear evenly', 'Use a longer-lasting disc for heavy grinding', 'Cut cleaner so there is less to grind', 'Use a flap disc for finishing work', 'Match the disc grit to the job'] }
      ],
      both: [['Count discs on the Friday clean-up list', 'Ordering', 'Storage you can see']] },
    { co: 'Riverbend Decks', q: 'How might we stop cutting deck parts to the wrong length?',
      groups: [
        { name: 'Better cut lists', why: 'what the cut list says and how it is written', ideas: ['Print the cut list in large type', 'Write lengths in millimetres only', 'Add a sketch of each part beside its length', 'Use the same cut list layout on every job', 'Number each part on the list and on the board'] },
        { name: 'Stops and jigs', why: 'tools that set the length once', ideas: ['A stop block clamped to the saw fence', 'A story stick for the joist lengths', 'A marked jig for the stair treads', 'Set the stop once for each length in the batch', 'A cutting table with a fixed tape on it'] },
        { name: 'Check before you cut', why: 'checking the length before the saw runs', ideas: ['Measure twice, mark once', 'Cut one test piece and fit it first', 'A second person reads the length back', 'Check the tape hook before each batch', 'Dry-fit the first board of each run'] }
      ],
      both: [['Cut every part of one length before changing the stop', 'Stops and jigs', 'Better cut lists']] },
    { co: 'Lakeview Concrete Forming', q: 'How might we stop damaging forms when we strip them?',
      groups: [
        { name: 'Release and cleaning', why: 'what goes on the forms before and after a pour', ideas: ['Spray form release before every pour', 'Clean the panels right after stripping', 'Scrape off hardened concrete before it builds up', 'Keep a cleaning station by the trailer', 'Check the release coverage before the pour'] },
        { name: 'Stripping method', why: 'how the forms come off the wall', ideas: ['Use a stripping bar, not a framing hammer', 'Strip from the top down in order', 'Wait the full time before stripping', 'Two people lower each panel', 'Loosen all the ties before pulling a panel'] },
        { name: 'Storage and handling', why: 'how forms are moved and stored', ideas: ['Stack panels flat on dunnage', 'A rack in the trailer for the panels', 'Carry panels, do not drag them', 'Store ties and clamps in labelled bins', 'Cover the stack when it rains'] }
      ],
      both: [['Mark damaged panels with paint when they come off', 'Stripping method', 'Storage and handling']] },
    { co: 'Quorvale Mechanical', q: 'How might we cut down on trips back to the supplier for missing parts?',
      groups: [
        { name: 'Plan the parts list', why: 'working out what the job needs before it starts', ideas: ['Make a parts list from the drawings before the job', 'A standard parts list for each kind of job', 'The lead hand checks the list the day before', 'Note on the list what was missing last time', 'Photograph the old fixture before ordering the new one'] },
        { name: 'Stock the truck', why: 'what is kept in the truck and how it is restocked', ideas: ['A minimum stock list taped inside the truck', 'Restock the truck every Friday', 'Labelled bins in the truck for common fittings', 'Keep two of every common fitting in the truck', 'Swap out empty bins at the shop each morning'] },
        { name: 'Get parts brought to you', why: 'having the parts come to the job instead of a crew member leaving', ideas: ['Have the supplier deliver to the site', 'One driver does a parts run for all crews at noon', 'Order online for pickup ready at the counter', 'Ask the office to send parts with the next crew', 'Use a supplier’s afternoon delivery to the shop'] }
      ],
      both: [['Text the shop a photo of what is missing before leaving the site', 'Get parts brought to you', 'Plan the parts list']] }
  ];

  function ideaGroup(R) {
    var pb = R.pick(IDEAS), cards = [];
    pb.groups.forEach(function (g, gi) {
      R.sample(g.ideas, R.int(3, 4)).forEach(function (t) { cards.push({ t: t, b: gi }); });
    });
    cards = R.shuffle(cards);
    var fb = [];
    cards.forEach(function (c, ci) {
      pb.groups.forEach(function (g, gi) {
        if (gi !== c.b) fb.push({ card: ci, bucket: gi, hint: q(c.t) + ' fits the ' + pb.groups[c.b].name + ' pile better. That pile is about ' + pb.groups[c.b].why + '.' });
      });
    });
    var steps = pb.groups.map(function (g, gi) {
      return [g.name + ' (' + g.why + ')', cards.filter(function (c) { return c.b === gi; }).map(function (c) { return c.t; }).join(', ')];
    });
    pb.both.forEach(function (b) { steps.push(['An idea from the same round that fits two piles', q(b[0]) + ' could go in ' + b[1] + ' or ' + b[2] + '. Either pile is fine for an idea like that, as long as the group agrees.']); });
    return {
      type: 'classify',
      prompt: '<p>A crew at ' + pb.co + ' (fictional) ran a quiet round on the question <b>' + esc(pb.q) + '</b> Now they are grouping the sticky notes into three piles.</p><p>Put each idea in the pile it fits best.</p>',
      legend: 'Which pile does each idea go in?',
      cards: cards.map(function (c) { return c.t; }),
      buckets: pb.groups.map(function (g) { return g.name; }),
      answer: cards.map(function (c) { return c.b; }),
      steps: steps,
      answerText: pb.groups.map(function (g, gi) { return g.name + ': ' + cards.filter(function (c) { return c.b === gi; }).map(function (c) { return c.t; }).join(', '); }).join('. ') + '.',
      feedback: fb
    };
  }

  P.register({
    id: 'creativity-innovation-idea-grouping',
    skill: 'creativity-innovation',
    title: 'Group the ideas from a quiet round',
    level: 1,
    levels: [1],
    make: function (R) { return ideaGroup(R); }
  });

  /* ---------------- gains you can count, gains that are hard to count, downsides ---------------- */
  var BEN = [
    { co: 'Northshore Pipe and Steel', change: 'a magnetic tool board with shadow outlines in the pipe shop',
      count: ['Saves about 30 minutes a day of looking for tools', 'Two fewer tools bought each month', 'Tools missing on Friday drop from 6 to 1'],
      hard: [['Less frustration at the start of a job', 'Times a day someone asks “who has the …?”'], ['The shop feels tidier and safer', 'Tools found on the floor at the end of the shift'], ['New hires feel at home faster', 'Days until a new hire finds every tool without asking']],
      down: ['Takes 10 minutes at the end of each day to hang tools back', 'The board and paint cost $450', 'Outlines have to be repainted when tools change'] },
    { co: 'Ridgeline Framing', change: 'a rolling gang box on the deck near the work',
      count: ['Saves about 60 minutes of walking a day for the crew', 'Fewer boxes of screws bought each month', 'Trips to the sea-can drop from 6 to 2 a person'],
      hard: [['The crew likes it more', 'Crew members who vote to keep the box after the trial'], ['The site feels safer near the slab edge', 'Trips past the open slab edge in one morning'], ['Less rushing at the end of the day', 'Minutes past quitting time that the crew is still cleaning up']],
      down: ['Takes 10 minutes at the end of each day to roll it back and lock it up', 'If it is parked badly, it blocks part of the walkway', 'Someone has to restock it every morning'] },
    { co: 'Quorvale Mechanical', change: 'a short check sheet the crew fills in before leaving every job',
      count: ['Callbacks drop from 12 to 6 a month', 'Fewer hours billed to fix the crew’s own mistakes', 'Saves two truck trips a week'],
      hard: [['Customers trust the company more', 'Customers who book the company again within a year'], ['The crew feels prouder of the work', 'Jobs signed off on the first visit by the customer'], ['Less stress at the end of the day', 'Phone calls from the office after 4:00 about unfinished work']],
      down: ['Adds about 5 minutes to the end of every job', 'The sheet has to be printed and kept in each truck', 'Someone in the office has to file the sheets'] },
    { co: 'Riverbend Decks', change: 'a stop block on the mitre saw for repeated cuts',
      count: ['Saves about 30 seconds a cut', 'Recuts drop from 8 to 1 a day', 'Less lumber thrown out each week'],
      hard: [['Apprentices feel more confident cutting', 'Cuts an apprentice makes before asking for a check'], ['The work looks cleaner', 'Gaps the inspector flags on the decking'], ['Less arguing about whose cut was wrong', 'Recuts the crew has to sort out at the end of the day']],
      down: ['Takes 10 minutes to set up for each new length', 'The stop has to be checked against a tape each morning', 'The saw is tied up while the stop is set'] },
    { co: 'Stonebridge Builders', change: 'staging the day’s drywall mud on the floor where the crew is working',
      count: ['Saves about 45 minutes a day of trips to the first floor', 'Fewer buckets left to dry out', 'Hoist trips for mud drop from 8 to 1 a day'],
      hard: [['The tapers are less tired by the afternoon', 'Square metres taped after 2:00'], ['Less mess in the stairwell', 'Times the stairwell has to be cleaned in a week'], ['Better mood on the crew', 'Crew members who ask to stay on the taping crew next job']],
      down: ['Buckets on the floor take up work space', 'Someone has to haul the mud up first thing', 'Mud left out overnight can freeze in winter'] },
    { co: 'Coastline Steel Works', change: 'a welding fixture for the bracket job',
      count: ['Tack-welding time drops from 94 to 40 seconds a bracket', 'Brackets rejected at inspection drop from 5 to 1 a batch', 'Grinding discs used each week drop by a third'],
      hard: [['Welders feel less rushed', 'Times a week the bracket job runs past the end of the shift'], ['The brackets look more alike', 'Brackets the customer sends back as out of square'], ['Less strain from holding parts', 'Breaks taken for sore hands or wrists in a week']],
      down: ['The fixture took 45 minutes to build', 'It only fits one bracket size', 'It has to be checked for square each month'] },
    { co: 'Lakeview Concrete Forming', change: 'a cleaning station by the trailer for the form panels',
      count: ['Panels thrown out each job drop from 4 to 1', 'Saves about 20 minutes a pour on setting forms', 'Less form release used each month'],
      hard: [['The crew is less frustrated with sticky panels', 'Panels set aside as too dirty to use in a week'], ['Walls come out looking better', 'Spots the customer asks to be patched'], ['The yard feels more organized', 'Minutes spent looking for panels each morning']],
      down: ['Cleaning takes 15 minutes after each strip', 'The station uses water and needs a drain', 'The scraper and brushes have to be replaced'] },
    { co: 'Stonebridge Builders', change: 'a five-minute pre-task huddle at the start of every shift',
      count: ['Questions to the lead hand drop from 15 to 5 a day', 'Saves about 20 minutes a day of waiting for the plan', 'Work redone because of a mix-up drops from 3 to 1 a week'],
      hard: [['The crew feels more in the loop', 'Times someone starts the wrong task in a week'], ['People feel safer', 'First-aid visits in a month'], ['New workers settle in faster', 'Days until a new worker starts a task without asking']],
      down: ['Five minutes of paid time every morning', 'The lead hand has to plan the day the night before', 'Late arrivals miss part of it'] }
  ];
  var BUCK = ['Gain you can count', 'Gain that is hard to count', 'Downside'];

  function benClassify(R) {
    var imp = R.pick(BEN);
    var cards = R.sample(imp.count, 2).map(function (t) { return { t: t, b: 0 }; })
      .concat(R.sample(imp.hard, 2).map(function (h) { return { t: h[0], b: 1, s: h[1] }; }))
      .concat(R.sample(imp.down, 2).map(function (t) { return { t: t, b: 2 }; }));
    cards = R.shuffle(cards);
    var fb = [];
    cards.forEach(function (c, ci) {
      if (c.b === 0) {
        fb.push({ card: ci, bucket: 1, hint: q(c.t) + ' can be counted as written, in minutes, dollars or a tally.' });
        fb.push({ card: ci, bucket: 2, hint: q(c.t) + ' is something the change gives you, not something it costs.' });
      } else if (c.b === 1) {
        fb.push({ card: ci, bucket: 0, hint: q(c.t) + ' is real, but it is not a number as written. Pick a number that moves with it, such as ' + lc(c.s) + '.' });
        fb.push({ card: ci, bucket: 2, hint: q(c.t) + ' is a gain, even if it is hard to put a number on.' });
      } else {
        [0, 1].forEach(function (b) { fb.push({ card: ci, bucket: b, hint: q(c.t) + ' costs time, money or effort. It is a downside, even if the change is still worth it.' }); });
      }
    });
    return {
      type: 'classify',
      level: 1,
      prompt: '<p>' + imp.co + ' (fictional) tried <b>' + imp.change + '</b>. Here is what the crew says the change does. Sort each statement.</p>',
      legend: 'What kind of statement is each one?',
      cards: cards.map(function (c) { return c.t; }),
      buckets: BUCK.slice(),
      answer: cards.map(function (c) { return c.b; }),
      steps: BUCK.map(function (b, bi) { return [b, cards.filter(function (c) { return c.b === bi; }).map(function (c) { return c.t; }).join(', ')]; })
        .concat([['Test', 'Can you count it as written? It is a gain you can count. Is it a gain with no number yet? It is hard to count. Does it cost time, money or effort? It is a downside.']]),
      answerText: BUCK.map(function (b, bi) { return b + ': ' + cards.filter(function (c) { return c.b === bi; }).map(function (c) { return c.t; }).join(', '); }).join('. ') + '.',
      feedback: fb
    };
  }

  function benMatch(R) {
    var imp = R.pick(BEN), pairs = R.sample(imp.hard, 2), fb = [];
    pairs.forEach(function (p, i) {
      pairs.forEach(function (p2, j) { if (i !== j) fb.push({ left: i, right: j, hint: q(p2[1]) + ' does not move with ' + q(p[0]) + '. Ask: if this gain is real, which count would go up or down?' }); });
    });
    return {
      type: 'match',
      level: 2,
      prompt: '<p>' + imp.co + ' (fictional) tried <b>' + imp.change + '</b>. Two of the gains are hard to count. For each one, pick a number the crew can count that moves with it.</p>',
      legend: 'Which number stands in for each gain?',
      left: pairs.map(function (p) { return p[0]; }),
      right: pairs.map(function (p) { return p[1]; }),
      answer: [0, 1],
      steps: pairs.map(function (p) { return [p[0], 'Count: ' + lc(p[1]) + '. Measure it before the change, just after and a month later.']; }),
      answerText: pairs.map(function (p) { return p[0] + ': ' + lc(p[1]); }).join('. ') + '.',
      feedback: fb
    };
  }

  P.register({
    id: 'creativity-innovation-benefit-type',
    skill: 'creativity-innovation',
    title: 'Gains you can count, gains you cannot, and downsides',
    level: 1,
    levels: [1, 2],
    forms: ['classify', 'match'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (form === 'match') return benMatch(R);
      if (form === 'classify' || level === 1) return benClassify(R);
      return R.chance(0.5) ? benMatch(R) : benClassify(R);
    }
  });

  /* ---------------- percent value-add ---------------- */
  /* Steps in the order the job runs. k: va (adds value), nva (does not), insp (inspection). */
  var VA = [
    { co: 'Coastline Steel Works', job: 'a batch of 10 steel brackets', steps: [
      ['Walk to stores for flat bar', 'nva', 5, 15], ['Wait for the saw to be free', 'nva', 5, 20], ['Cut the flat bar to length', 'va', 10, 30],
      ['Move the parts to the weld bay', 'nva', 3, 10], ['Search for the right clamps', 'nva', 3, 12], ['Drill the bolt holes', 'va', 8, 25],
      ['Weld the brackets', 'va', 20, 45], ['Inspect the welds', 'insp', 5, 15], ['Prime the brackets', 'va', 10, 25], ['Carry the brackets to shipping', 'nva', 3, 10] ] },
    { co: 'Northshore Pipe and Steel', job: 'one pipe spool', steps: [
      ['Carry pipe from the rack to the saw', 'nva', 3, 10], ['Wait for the saw', 'nva', 3, 15], ['Cut the pipe', 'va', 8, 20],
      ['Look for the right fittings', 'nva', 3, 12], ['Bevel the pipe ends', 'va', 5, 15], ['Fit up the pipe and fittings', 'va', 10, 25],
      ['Weld the joints', 'va', 20, 45], ['Inspect the spool against the drawing', 'insp', 5, 12], ['Move the spool to the pickup area', 'nva', 3, 8] ] },
    { co: 'Riverbend Decks', job: 'one set of deck stairs built in the shop', steps: [
      ['Walk to the lumber rack', 'nva', 3, 10], ['Search for the stair gauges', 'nva', 3, 10], ['Lay out and cut the stringers', 'va', 15, 40],
      ['Wait for the forklift to move the lumber', 'nva', 5, 20], ['Cut the treads', 'va', 8, 20], ['Assemble the stairs', 'va', 15, 35],
      ['Check the rise and run against the drawing', 'insp', 5, 10], ['Move the stairs to the loading area', 'nva', 3, 10] ] },
    { co: 'Quorvale Mechanical', job: 'a prefabricated water heater connection kit', steps: [
      ['Walk to the truck for the pipe cutter', 'nva', 3, 10], ['Cut the copper pipe', 'va', 5, 15], ['Look for the right fittings', 'nva', 3, 12],
      ['Clean and flux the joints', 'va', 5, 15], ['Solder the joints', 'va', 15, 35], ['Wait for a free bench', 'nva', 5, 15],
      ['Pressure test and inspect the kit', 'insp', 5, 15], ['Carry the kit to the truck', 'nva', 2, 8] ] }
  ];
  var VA_B = ['Adds value', 'Does not add value'];
  var INSP_HINT = 'Inspection protects value but does not add it. Keep it short, and never skip it.';

  function vaJob(R) {
    var job, chosen, T, V, I, ans, tries = 0, ok = false;
    while (!ok && tries < 500) {
      tries++;
      job = R.pick(VA);
      var vaI = [], nvI = [], inI = -1;
      job.steps.forEach(function (s, i) { if (s[1] === 'va') vaI.push(i); else if (s[1] === 'nva') nvI.push(i); else inI = i; });
      var total = R.int(6, Math.min(9, job.steps.length));
      var nv = R.int(2, Math.min(4, vaI.length)), nn = total - 1 - nv;
      if (nn < 2 || nn > nvI.length) continue;
      var pick = R.sample(vaI, nv).concat(R.sample(nvI, nn)).concat([inI]).sort(function (a, b) { return a - b; });
      chosen = pick.map(function (i) { var s = job.steps[i]; return { t: s[0], k: s[1], m: R.int(s[2], s[3]) }; });
      T = sum(chosen.map(function (c) { return c.m; }));
      V = sum(chosen.filter(function (c) { return c.k === 'va'; }).map(function (c) { return c.m; }));
      I = sum(chosen.filter(function (c) { return c.k === 'insp'; }).map(function (c) { return c.m; }));
      ans = V / T * 100;
      ok = Math.abs((V + I) / T * 100 - ans) > 1 && Math.abs(100 - 2 * ans) > 1;
    }
    return { job: job, s: chosen, T: T, V: V, I: I, ans: ans };
  }
  function vaTable(d, showKind) {
    return U.table(showKind ? ['Step', 'Minutes', 'Adds value?'] : ['Step', 'Minutes'], d.s.map(function (c) {
      var row = [esc(c.t), String(c.m)];
      if (showKind) row.push(c.k === 'va' ? 'Yes' : c.k === 'insp' ? 'No (inspection)' : 'No');
      return row;
    }), 'Steps for ' + d.job.job);
  }
  function vaSteps(d) {
    var va = d.s.filter(function (c) { return c.k === 'va'; });
    return [
      ['Steps that add value', va.map(function (c) { return c.t; }).join(', ')],
      ['Steps that do not', d.s.filter(function (c) { return c.k !== 'va'; }).map(function (c) { return c.t + (c.k === 'insp' ? ' (inspection protects value, it does not add it)' : ''); }).join(', ')],
      ['Total minutes', d.s.map(function (c) { return c.m; }).join(' + ') + ' = ' + d.T],
      ['Value-add minutes', va.map(function (c) { return c.m; }).join(' + ') + ' = ' + d.V],
      ['Percent value-add = value-add minutes ÷ total minutes × 100', d.V + ' ÷ ' + d.T + ' × 100 = ' + trim(d.ans, 1) + '%']
    ];
  }

  function vaClassify(R) {
    var d = vaJob(R), fb = [];
    d.s.forEach(function (c, ci) {
      if (c.k === 'insp') fb.push({ card: ci, bucket: 0, hint: INSP_HINT });
      else if (c.k === 'nva') fb.push({ card: ci, bucket: 0, hint: q(c.t) + ' uses time but does not change the product. Waiting, moving, walking and searching do not add value.' });
      else fb.push({ card: ci, bucket: 1, hint: q(c.t) + ' changes the product in a way the customer is paying for, so it adds value.' });
    });
    return {
      type: 'classify',
      prompt: '<p>An apprentice at ' + d.job.co + ' (fictional) times every step of <b>' + d.job.job + '</b>.</p>' + vaTable(d, false) + '<p>Mark each step: does it add value?</p>',
      legend: 'Does each step add value?',
      cards: d.s.map(function (c) { return c.t; }),
      buckets: VA_B.slice(),
      answer: d.s.map(function (c) { return c.k === 'va' ? 0 : 1; }),
      steps: vaSteps(d).slice(0, 2).concat([['Inspection', INSP_HINT]]),
      answerText: 'Adds value: ' + d.s.filter(function (c) { return c.k === 'va'; }).map(function (c) { return c.t; }).join(', ') + '. Everything else does not, including the inspection.',
      feedback: fb
    };
  }

  function vaNumber(R) {
    var d = vaJob(R), nv = d.T - d.V;
    return {
      type: 'number',
      prompt: '<p>An apprentice at ' + d.job.co + ' (fictional) times every step of <b>' + d.job.job + '</b>.</p>' + vaTable(d, false) +
        '<p>Decide which steps add value, then find the <b>percent value-add</b> to one decimal place. Percent value-add = value-add minutes ÷ total minutes × 100.</p>',
      label: 'Percent value-add', answer: d.ans, dp: 1, tol: 0.5, unit: '%', units: ['%'],
      steps: vaSteps(d),
      answerText: trim(d.ans, 1) + '% (' + d.V + ' value-add minutes ÷ ' + d.T + ' total minutes × 100)',
      feedback: [
        { value: (d.V + d.I) / d.T * 100, hint: 'It looks like the inspection was counted as value-add. ' + INSP_HINT },
        { value: d.V / nv * 100, hint: 'Divide by the total minutes, not by the minutes that do not add value.' },
        { value: nv / d.T * 100, hint: 'That is the percent of time that does not add value. Use the value-add minutes on top.' },
        { value: d.V, hint: 'That is the value-add minutes. Divide by the total minutes and multiply by 100.' }
      ]
    };
  }

  P.register({
    id: 'creativity-innovation-value-add-ratio',
    skill: 'creativity-innovation',
    title: 'Where the time goes: percent value-add',
    level: 2,
    levels: [2],
    forms: ['classify', 'number'],
    make: function (R, level, opts) {
      var form = (opts && opts.form) || (R.chance(0.5) ? 'classify' : 'number');
      return form === 'classify' ? vaClassify(R) : vaNumber(R);
    }
  });

  /* ---------------- what a mock-up saves ---------------- */
  var MOCK = [
    { co: 'Stonebridge Builders', many: 'suites', one: 'suite', mock: 'one finished mock-up suite', defect: 'the baseboard does not meet the door casing cleanly' },
    { co: 'Stonebridge Builders', many: 'windows', one: 'window', mock: 'one mock-up window with a water test', defect: 'the sill flashing is lapped the wrong way' },
    { co: 'Coastline Steel Works', many: 'railing sections', one: 'railing section', mock: 'one installed mock-up railing section', defect: 'the post base plate hits the stair nosing' },
    { co: 'Quorvale Mechanical', many: 'washrooms', one: 'washroom', mock: 'one fully plumbed mock-up washroom', defect: 'the shower valve is set too low for the tile layout' }
  ];
  function mockNums(R) {
    var N = R.int(12, 60);
    return { N: N, n: R.int(Math.round(0.25 * N), N), R: R.step(80, 600, 10), M: R.step(300, 2500, 50) };
  }
  function mockPrompt(c, v) {
    return '<p>' + c.co + ' (fictional) has ' + v.N + ' ' + c.many + ' to finish. On this job, ' + c.defect + '. Fixing it costs ' + dollars(v.R) + ' a ' + c.one + '.</p>' +
      '<p>Without a mock-up, the problem is found after <b>' + v.n + '</b> ' + c.many + ' are installed. With ' + c.mock + ', costing ' + dollars(v.M) + ', the problem is found and fixed once, on the mock-up.</p>';
  }
  function mockSteps(v) {
    var late = v.n * v.R, withM = v.M + v.R;
    return [
      ['Cost found late = units installed × rework cost', v.n + ' × ' + dollars(v.R) + ' = ' + dollars(late)],
      ['Cost with a mock-up = mock-up cost + one rework', dollars(v.M) + ' + ' + dollars(v.R) + ' = ' + dollars(withM)],
      ['Saving = cost found late − cost with a mock-up', dollars(late) + ' − ' + dollars(withM) + ' = ' + dollars(late - withM)]
    ];
  }
  var USE_N = 'Only the units already installed when the problem is found need rework, not every unit on the job.';
  var FORGOT_M = 'The mock-up itself costs money. Add its cost to the cost with a mock-up.';
  var FORGOT_R = 'The mock-up still needs the fix once. Add one rework to the cost with a mock-up.';
  function money(ans, label, c, v, ask, fb, steps, lv) {
    return { type: 'number', level: lv || 2, prompt: mockPrompt(c, v) + '<p>' + ask + '</p>', label: label, answer: ans, dp: 0, tol: 1, unit: '$', units: ['$'], steps: steps, answerText: label + ': ' + dollars(ans), feedback: fb };
  }

  function mockLate(R) {
    var c = R.pick(MOCK), v = mockNums(R);
    return money(v.n * v.R, 'Cost found late', c, v, 'What does it cost to fix the problem if it is found late?',
      [{ value: v.N * v.R, hint: USE_N }, { value: v.n + v.R, hint: 'Multiply the units installed by the rework cost for each one.' }], mockSteps(v).slice(0, 1));
  }
  function mockWith(R) {
    var c = R.pick(MOCK), v = mockNums(R);
    return money(v.M + v.R, 'Cost with a mock-up', c, v, 'What is the cost with a mock-up?',
      [{ value: v.M, hint: FORGOT_R }, { value: v.R, hint: FORGOT_M }, { value: v.M + v.n * v.R, hint: 'With a mock-up, the problem is fixed once, on the mock-up. The other units are built right the first time.' }], mockSteps(v).slice(1, 2));
  }
  function mockSaving(R) {
    var c = R.pick(MOCK), v, s, tries = 0;
    do { v = mockNums(R); s = v.n * v.R - (v.M + v.R); tries++; } while (s <= 0 && tries < 500);
    if (s <= 0) { v = { N: 40, n: 20, R: 300, M: 1500 }; s = 4200; }
    return money(s, 'Saving', c, v, 'What does the mock-up save? Saving = cost found late − cost with a mock-up.', [
      { value: v.N * v.R - (v.M + v.R), hint: USE_N },
      { value: v.n * v.R - v.R, hint: FORGOT_M },
      { value: v.n * v.R - v.M, hint: FORGOT_R },
      { value: (v.M + v.R) - v.n * v.R, hint: 'Check the order: saving = cost found late − cost with a mock-up.' }
    ], mockSteps(v), 3);
  }
  var WORTH = ['Yes. The mock-up saves money.', 'No. The mock-up costs more than the rework it prevents.'];
  function mockWorth(R) {
    var c = R.pick(MOCK), wantYes = R.chance(0.6), v, s, tries = 0;
    do { v = mockNums(R); s = v.n * v.R - (v.M + v.R); tries++; } while ((s === 0 || (s > 0) !== wantYes) && tries < 500);
    if (s === 0 || (s > 0) !== wantYes) { v = wantYes ? { N: 40, n: 20, R: 300, M: 1500 } : { N: 48, n: 12, R: 80, M: 2000 }; s = v.n * v.R - (v.M + v.R); }
    var ans = s > 0 ? 0 : 1, sN = v.N * v.R - (v.M + v.R);
    var hint = 'Work out both costs. Cost found late = ' + v.n + ' × ' + dollars(v.R) + '. Cost with a mock-up = ' + dollars(v.M) + ' + ' + dollars(v.R) + '. Then compare them.';
    if ((sN > 0) !== (s > 0)) hint += ' ' + USE_N;
    return {
      type: 'choice',
      level: 3,
      prompt: mockPrompt(c, v) + '<p>On cost alone, is the mock-up worth it?</p>',
      legend: 'Is the mock-up worth it on cost?',
      options: WORTH.slice(),
      answer: ans,
      steps: mockSteps(v).concat([['Decide', s > 0 ? 'The saving is more than $0, so the mock-up is worth it on cost.' : 'The saving is below $0, so on cost alone the mock-up is not worth it. Check the contract and what a late problem could damage before deciding.']]),
      answerText: WORTH[ans] + ' Saving = ' + dollars(s) + '.',
      feedback: [{ choice: 1 - ans, hint: hint }]
    };
  }

  P.register({
    id: 'creativity-innovation-mockup-rework-cost',
    skill: 'creativity-innovation',
    title: 'What a mock-up saves',
    level: 2,
    levels: [2, 3],
    forms: ['late', 'mockup', 'saving', 'worth'],
    make: function (R, level, opts) {
      var form = (opts && opts.form) || (level === 2 ? R.pick(['late', 'mockup', 'saving']) : R.pick(['saving', 'worth']));
      if (form === 'late') return mockLate(R);
      if (form === 'mockup') return mockWith(R);
      if (form === 'worth') return mockWorth(R);
      return mockSaving(R);
    }
  });

  /* ---------------- can the next trade service it? ---------------- */
  var EQUIP = [
    { co: 'Quorvale Mechanical', unit: 'hot water recirculation pump', part: 'motor' },
    { co: 'Quorvale Mechanical', unit: 'heating circulator pump', part: 'motor' },
    { co: 'Northshore Pipe and Steel', unit: 'booster pump', part: 'pump' },
    { co: 'Northshore Pipe and Steel', unit: 'chilled water pump', part: 'motor' }
  ];
  var CHECKS = ['clear', 'valves', 'union', 'panel'];
  function fails(L, Rq) {
    var f = [];
    if (L.clear < Rq) f.push('clear');
    if (!L.valves) f.push('valves');
    if (!L.union) f.push('union');
    if (L.enclosed && !L.panel) f.push('panel');
    return f;
  }
  function randLayout(R) {
    var enclosed = R.chance(0.5);
    return { clear: R.step(200, 900, 50), valves: R.chance(0.6), union: R.chance(0.6), enclosed: enclosed, panel: enclosed ? R.chance(0.5) : false };
  }
  function passLayout(R, Rq) {
    var enclosed = R.chance(0.4);
    return { clear: R.step(Rq, 900, 50), valves: true, union: true, enclosed: enclosed, panel: enclosed };
  }
  function failHint(name, L, attr, e, Rq) {
    if (attr === 'clear') return name + ' has only ' + L.clear + ' mm in front of the ' + e.part + '. The manual on this job asks for at least ' + Rq + ' mm, so the ' + e.part + ' cannot come out.';
    if (attr === 'valves') return name + ' has an isolation valve on one side only. To take the unit out, the whole system has to be drained.';
    if (attr === 'union') return name + ' has no union or flange. Someone has to cut the pipe to take the unit out.';
    return name + ' looks neater, because the unit is boxed in. But with no access panel, someone has to cut the finished wall to reach it.';
  }
  function fixText(attr, Rq) {
    if (attr === 'clear') return 'Neither yet. Both need at least ' + Rq + ' mm of clear space';
    if (attr === 'valves') return 'Neither yet. Both need an isolation valve on each side';
    if (attr === 'union') return 'Neither yet. Both need a union or flange on each side';
    return 'Neither yet. Both need an access panel';
  }
  var CHECK_NAME = { clear: 'clear space', valves: 'isolation valves on both sides', union: 'a union or flange on each side', panel: 'an access panel' };

  function layoutTable(Ls, e) {
    var names = Ls.map(function (_, i) { return LETTERS.charAt(i); });
    var rows = [
      ['Clear space in front of the ' + e.part].concat(Ls.map(function (L) { return L.clear + ' mm'; })),
      ['Isolation valves'].concat(Ls.map(function (L) { return L.valves ? 'Both sides' : 'One side'; })),
      ['Union or flange on each side'].concat(Ls.map(function (L) { return L.union ? 'Yes' : 'No'; })),
      ['Boxed in behind a wall?'].concat(Ls.map(function (L) { return L.enclosed ? 'Yes' : 'No'; })),
      ['Access panel'].concat(Ls.map(function (L) { return L.enclosed ? (L.panel ? 'Yes' : 'No') : 'Not needed'; }))
    ];
    return U.table(['Check'].concat(names), rows, 'Layouts ' + names.join(', ').replace(/, ([^,]*)$/, ' and $1'));
  }

  function serviceLayout(R) {
    var e = R.pick(EQUIP), Rq = R.step(450, 750, 50), none = R.chance(0.3), Ls = [], ansI, X = null, k, i, tries;
    if (!none) {
      k = R.int(2, 3); ansI = R.int(0, k - 1);
      for (i = 0; i < k; i++) {
        if (i === ansI) { Ls.push(passLayout(R, Rq)); continue; }
        var L; tries = 0;
        do { L = randLayout(R); tries++; } while (!fails(L, Rq).length && tries < 200);
        if (!fails(L, Rq).length) L.valves = false;
        Ls.push(L);
      }
    } else {
      X = R.pick(CHECKS);
      /* Both layouts pass every check except X, so exactly one fix is right. */
      for (i = 0; i < 2; i++) {
        var M = passLayout(R, Rq);
        if (X === 'clear') M.clear = R.step(200, Rq - 50, 50);
        if (X === 'valves') M.valves = false;
        if (X === 'union') M.union = false;
        if (X === 'panel') { M.enclosed = true; M.panel = false; }
        Ls.push(M);
      }
    }
    var names = Ls.map(function (_, j) { return 'Layout ' + LETTERS.charAt(j); });
    var opts = names.slice(), fb = [];
    if (!none) opts.push('None of them passes yet');
    else { CHECKS.forEach(function (c) { opts.push(fixText(c, Rq)); }); ansI = names.length + CHECKS.indexOf(X); }
    Ls.forEach(function (L, j) {
      var f = fails(L, Rq);
      if (f.length) fb.push({ choice: j, hint: failHint(names[j], L, f[0], e, Rq) });
    });
    if (!none) fb.push({ choice: names.length, hint: 'One layout passes every check. Go down the checks for each layout again.' });
    else CHECKS.forEach(function (c, ci) {
      if (c === X) return;
      var anyFail = Ls.some(function (L) { return fails(L, Rq).indexOf(c) >= 0; });
      fb.push({ choice: names.length + ci, hint: anyFail ? 'Check that row again for both layouts.' : 'Both layouts already pass that check. Go down the table and find the check they both fail.' });
    });
    var steps = Ls.map(function (L, j) {
      var f = fails(L, Rq);
      return [names[j], f.length ? 'Fails: ' + f.map(function (a) { return CHECK_NAME[a]; }).join(', ') + '.' : 'Passes every check: at least ' + Rq + ' mm clear, valves on both sides, unions, and ' + (L.enclosed ? 'an access panel.' : 'it is not boxed in.')];
    });
    steps.push(['Answer', none ? 'Neither layout passes. Both fail on ' + CHECK_NAME[X] + ', and pass everything else, so that is the fix both need.' : names[ansI] + ' is the one the next trade can service without tearing out finished work.']);
    return {
      type: 'choice',
      prompt: '<p>' + e.co + ' (fictional) sketched ' + (Ls.length === 2 ? 'two' : 'three') + ' layouts for a <b>' + e.unit + '</b>. On this job the manual asks for at least <b>' + Rq + ' mm</b> of clear space in front of the ' + e.part + ' (job data from a fictional manual).</p>' +
        layoutTable(Ls, e) + '<p>A layout passes when it has enough clear space, isolation valves on both sides, a union or flange on each side, and an access panel if it is boxed in. Which layout can the next trade service? If neither passes, pick the fix both layouts need.</p>',
      legend: 'Which layout passes?',
      options: opts,
      answer: ansI,
      steps: steps,
      answerText: opts[ansI] + '.',
      feedback: fb
    };
  }

  P.register({
    id: 'creativity-innovation-serviceable-layout',
    skill: 'creativity-innovation',
    title: 'Can the next trade service it?',
    level: 2,
    levels: [2],
    make: function (R) { return serviceLayout(R); }
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* creativity-innovation-pitch-line-order: put the six pieces of a one-line pitch in order (Creativity lesson 7,
   "Say it in one line first"). The line: For (who), who (need), (the idea) is a (kind of thing) that (benefit).
   Unlike (what we do now), it (main difference). All crews, companies, sites and ideas are fictional. */
(function (root) {
  'use strict';
  var P = root.IS4SPractice || (typeof require === 'function' ? require('../practice.js') : null);
  var U = P.util, esc = U.esc;

  var LINES = [
    { where: 'Riverbend Decks', idea: 'a spacer jig', parts: [
      'For the deck crew at Riverbend Decks,',
      'who lose time marking each gap between deck boards,',
      'a spacer jig is a pocket tool',
      'that sets every gap the same in one move.',
      'Unlike a tape and a pencil mark,',
      'it gives the same gap at the end of the day as at the start.'] },
    { where: 'Fraser Bend Fabrication', idea: 'a clamp rail', parts: [
      'For the fitters at Fraser Bend Fabrication,',
      'who walk across the shop to find the right clamp,',
      'a clamp rail is a rack on the side of each weld table',
      'that keeps six clamps within reach.',
      'Unlike the shared clamp bin by the door,',
      'it puts the clamps where the work is.'] },
    { where: 'Granite Ridge Excavating', idea: 'a walk-around card', parts: [
      'For the operators at Granite Ridge Excavating,',
      'who forget a check when the morning is rushed,',
      'a walk-around card is a laminated pocket card',
      'that lists the machine checks in order.',
      'Unlike the binder in the site office,',
      'it rides in the cab with the operator.'] },
    { where: 'Cedar Flats Builders', idea: 'a story pole', parts: [
      'For the framers at Cedar Flats Builders,',
      'who measure the same window heights on every floor,',
      'a story pole is a marked length of 2x4',
      'that carries every height from floor to floor.',
      'Unlike measuring each opening with a tape,',
      'it gives the same heights on every floor.'] },
    { where: 'Kelmorrow Supply', idea: 'a colour code for pipe lengths', parts: [
      'For the yard staff at Kelmorrow Supply,',
      'who search the rack for the right length of pipe,',
      'a colour code is a painted band on each pipe end',
      'that shows the length from across the yard.',
      'Unlike reading the tag on every pipe,',
      'it lets you spot the right length from the forklift.'] },
    { where: 'Quorvale Mechanical', idea: 'a bin rack for the van', parts: [
      'For the plumbers at Quorvale Mechanical,',
      'who lose small fittings in the bottom of the van,',
      'a bin rack is a shelf unit for the van',
      'that gives every fitting its own labelled spot.',
      'Unlike the loose boxes on the van floor,',
      'it shows what is running low before you leave the shop.'] },
    { where: 'Kestrel Ridge Townhouses', idea: 'a delivery map', parts: [
      'For the site crew at Kestrel Ridge Townhouses,',
      'who move materials twice when a load is dropped in the wrong spot,',
      'a delivery map is a one-page site plan',
      'that shows where each kind of load goes.',
      'Unlike the driver asking at the trailer,',
      'it sends each load to the right building the first time.'] }
  ];
  var SLOT = ['For (who)', 'who (need)', '(the idea) is a (kind of thing)', 'that (benefit)', 'Unlike (what we do now)', 'it (main difference)'];
  var HINT = [
    { pair: [0, 1], hint: 'Start with who it is for. The ‘who’ piece says what those people need, so it comes right after.' },
    { pair: [1, 2], hint: 'Say the need before the idea. The listener hears the problem first, then the fix.' },
    { pair: [2, 3], hint: 'Name the idea and what kind of thing it is before you say what it does.' },
    { pair: [3, 4], hint: '‘Unlike’ came before the benefit. Say what it does before what it beats.' },
    { pair: [4, 5], hint: 'The ‘it’ piece says how the idea is different from what you do now, so it comes right after ‘Unlike’.' }
  ];

  function pitchLine(R, level) {
    var L = R.pick(LINES), lv = level === 1 ? 1 : 2, items = L.parts.slice();
    var frame = lv === 1
      ? '<p>The line follows this pattern: <b>For</b> (who), <b>who</b> (need), (the idea) <b>is a</b> (kind of thing) <b>that</b> (benefit). <b>Unlike</b> (what we do now), <b>it</b> (main difference).</p>'
      : '<p>Use the pattern for a one-line pitch from the lesson.</p>';
    return {
      type: 'order',
      level: lv,
      prompt: '<p>A worker wants to pitch <b>' + esc(L.idea) + '</b> at ' + esc(L.where) + ' (fictional). Before the full pitch, the idea goes into one line. Put the six pieces of the line in order.</p>' + frame,
      legend: 'One-line pitch, first piece to last. Use the arrow buttons to move a piece up or down.',
      items: items,
      steps: items.map(function (t, i) { return [SLOT[i], t]; }).concat([['The whole line', items.join(' ')]]),
      answerText: items.join(' '),
      feedback: HINT.map(function (f) { return { pair: f.pair.slice(), hint: f.hint }; })
    };
  }

  P.register({
    id: 'creativity-innovation-pitch-line-order',
    skill: 'creativity-innovation',
    title: 'Put the one-line pitch in order',
    level: 1,
    levels: [1, 2],
    make: function (R, level) { return pitchLine(R, level); }
  });
})(typeof window !== 'undefined' ? window : globalThis);
