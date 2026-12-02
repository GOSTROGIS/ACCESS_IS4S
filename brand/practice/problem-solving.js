/* Problem solving practice generators for the IS4S practice engine (brand/practice.js).
   problem-solving-wbs-sort: sort the pieces of a small job into the branches of its work breakdown structure (lesson 11),
     with three more forms of the same idea: pieces or activities, piece to activity, and build order.
   problem-solving-risk-response: name the response (avoid, reduce, share, accept) a crew chose for a site risk (lesson 12).
     Two forms added in 2026-11 come only when a block asks for them by name: escalate (a response over the lead hand's
     spending limit is handed up) and opportunity (make sure it happens, make it more likely or bigger, team up, take it
     if it comes). Lesson 12's added practice blocks pin them with data-form. With no form, every level gives the same
     items as the first version of this bank, apart from the article in the multi legend (an avoid, an accept).
   Added 2026-11, after the risk-response generator: wbs-error-spot, wbs-cut-type, weighted-score, pareto, five-whys-chain,
     root-or-symptom, problem-cost, failure-priority, job-stage-sort, plan-or-adapt, dependency-type, threat-or-opportunity,
     risk-score-rank, risk-register-update, risk-category-sort, assumption-to-risk, residual-secondary, moscow-budget,
     moscow-sort, kano-sort, bottleneck-line, multitask-cost, capacity-bottleneck, cost-of-delay-order, thinking-trap-match,
     leading-or-lagging, metric-trap, cpi-spi-quadrant, ev-drilldown, variance-action, bid-no-bid, site-environment-placement.
   All companies and jobs are fictional. */
(function (root) {
  'use strict';
  var P = root.IS4SPractice || (typeof require === 'function' ? require('../practice.js') : null);
  var U = P.util, esc = U.esc;
  function q(s) { return '‘' + String(s).replace(/\.$/, '') + '’'; }

  /* ---------------- work breakdown structure ---------------- */
  /* Each job: its branches with the pieces under each, pieces from outside the contract, the build order of its
     main activities (each one needs the one before it), and pieces with the activity that builds each one. */
  var JOBS = [
    { name: 'Backyard deck', co: 'Riverbend Decks',
      branches: [
        ['Footings', ['Post holes', 'Pier footings', 'Concrete tubes']],
        ['Frame', ['Posts and beams', 'Joists', 'Ledger board', 'Rim joists']],
        ['Decking', ['Deck boards', 'Picture-frame border boards']],
        ['Stairs', ['Stair stringers', 'Stair treads']],
        ['Railings', ['Railing posts', 'Balusters', 'Top rail']],
        ['Close-out', ['Final inspection', 'Cleanup and handover']]
      ],
      extra: ['The owner’s new hot tub', 'A new fence along the back lane', 'Repainting the house siding'],
      chain: ['Dig the post holes', 'Pour the pier footings', 'Set the posts and beams', 'Hang the joists', 'Fasten the deck boards', 'Pass the final inspection', 'Hand the deck over to the owner'],
      pairs: [['Pier footings', 'Pour the pier footings'], ['Joists', 'Hang the joists'], ['Deck boards', 'Fasten the deck boards'], ['Stair stringers', 'Cut the stair stringers'], ['Balusters', 'Install the balusters'], ['Final inspection', 'Book the final inspection']] },
    { name: 'Detached garage', co: 'Cedar Flats Builders',
      branches: [
        ['Foundation', ['Strip footings', 'Slab on grade', 'Gravel base under the slab']],
        ['Framing', ['Wall framing', 'Roof trusses', 'Wall sheathing']],
        ['Roofing', ['Roof underlayment', 'Shingles', 'Drip edge']],
        ['Doors and windows', ['Overhead door', 'Side entry door', 'Window']],
        ['Electrical', ['Lights and outlets', 'Feeder cable from the house']],
        ['Close-out', ['Final inspection', 'Cleanup and handover']]
      ],
      extra: ['A new paved driveway', 'Repairs to the house roof', 'The owner’s new workbench and tools'],
      chain: ['Dig the footings', 'Pour the footings', 'Pour the slab', 'Frame the walls', 'Set the roof trusses', 'Shingle the roof', 'Pass the final inspection'],
      pairs: [['Strip footings', 'Pour the strip footings'], ['Wall framing', 'Frame the walls'], ['Roof trusses', 'Set the roof trusses'], ['Shingles', 'Lay the shingles'], ['Overhead door', 'Hang the overhead door'], ['Lights and outlets', 'Wire the lights and outlets']] },
    { name: 'Backyard fence and gate', co: 'Salal Fencing',
      branches: [
        ['Layout', ['Property line check', 'String lines and post marks']],
        ['Posts', ['Post holes', 'Fence posts set in concrete']],
        ['Panels', ['Rails', 'Pickets']],
        ['Gate', ['Gate frame', 'Hinges and latch']],
        ['Close-out', ['Owner walk-through', 'Cleanup']]
      ],
      extra: ['The neighbour’s new garden shed', 'Trimming the owner’s hedge', 'A new patio'],
      chain: ['Check the property line', 'Mark the post locations', 'Dig the post holes', 'Set the posts in concrete', 'Fasten the rails', 'Nail on the pickets', 'Walk through the fence with the owner'],
      pairs: [['Post holes', 'Dig the post holes'], ['Fence posts set in concrete', 'Set the posts in concrete'], ['Rails', 'Fasten the rails'], ['Pickets', 'Nail on the pickets'], ['Hinges and latch', 'Mount the hinges and latch'], ['Owner walk-through', 'Walk through the fence with the owner']] }
  ];
  var OUT = 'Not part of this job';
  function num(k) { return '1.' + (k + 1); }
  function tree(job, branches) {
    return '<pre class="px-tree">1     ' + esc(job.name) + '\n' + branches.map(function (b) { return num(b.k) + '   ' + esc(b.name); }).join('\n') + '</pre>';
  }

  function wbsClassify(R, level) {
    var job = R.pick(JOBS);
    var nb = level === 1 ? 3 : level === 2 ? 4 : 5, per = 2;
    var ks = R.sample(job.branches.map(function (_, k) { return k; }), nb).sort(function (a, b) { return a - b; });
    var branches = ks.map(function (k) { return { k: k, name: job.branches[k][0], pieces: job.branches[k][1] }; });
    var cards = [];
    branches.forEach(function (b) { R.sample(b.pieces, Math.min(per, b.pieces.length)).forEach(function (p) { cards.push({ text: p, bucket: branches.indexOf(b) }); }); });
    var buckets = branches.map(function (b) { return num(b.k) + ' ' + b.name; });
    if (level === 3) {
      buckets.push(OUT);
      R.sample(job.extra, R.int(1, 2)).forEach(function (p) { cards.push({ text: p, bucket: buckets.length - 1 }); });
    }
    cards = R.shuffle(cards);
    var fb = [];
    cards.forEach(function (c, ci) {
      if (level === 3 && c.bucket === buckets.length - 1) {
        branches.forEach(function (_, bi) { fb.push({ card: ci, bucket: bi, hint: q(c.text) + ' is not in this contract. In the 100 percent check, if the owner did not pay for it, it does not belong.' }); });
      } else {
        if (level === 3) fb.push({ card: ci, bucket: buckets.length - 1, hint: q(c.text) + ' is part of the job the owner is paying for, so it needs a home in the WBS.' });
        var closeK = branches.map(function (b) { return b.name; }).indexOf('Close-out');
        if (closeK >= 0 && c.bucket === closeK) branches.forEach(function (_, bi) { if (bi !== closeK) fb.push({ card: ci, bucket: bi, hint: 'Inspections, cleanup and handover are the pieces people forget. They go under Close-out.' }); });
      }
    });
    return {
      type: 'classify',
      prompt: '<p>' + job.co + ' (fictional) is breaking a <b>' + job.name.toLowerCase() + '</b> into a work breakdown structure. Here are the big pieces:</p>' + tree(job, branches) +
        '<p>Put each smaller piece under its branch.' + (level === 3 ? ' One or two cards are not part of this job.' : '') + '</p>',
      legend: 'Where does each piece go?',
      cards: cards.map(function (c) { return c.text; }),
      buckets: buckets,
      answer: cards.map(function (c) { return c.bucket; }),
      steps: buckets.map(function (b, bi) {
        var list = cards.filter(function (c) { return c.bucket === bi; }).map(function (c) { return c.text; });
        return [b, list.length ? list.join(', ') : 'none'];
      }).concat([['Check', 'Every card has one home, and nothing outside the contract is in the WBS.']]),
      answerText: buckets.map(function (b, bi) { return b + ': ' + cards.filter(function (c) { return c.bucket === bi; }).map(function (c) { return c.text; }).join(', '); }).join('. ') + '.',
      feedback: fb
    };
  }

  function wbsMulti(R) {
    var job = R.pick(JOBS);
    /* Close-out and layout pieces such as a final inspection read like actions, so they are left out here. */
    var pieces = R.sample(job.branches.filter(function (b) { return b[0] !== 'Close-out' && b[0] !== 'Layout'; }).reduce(function (a, b) { return a.concat(b[1]); }, []), R.int(3, 4));
    var acts = R.sample(job.chain.filter(function (a) { return pieces.indexOf(a) < 0; }), 3);
    var opts = R.shuffle(pieces.map(function (p) { return { t: p, piece: true }; }).concat(acts.map(function (a) { return { t: a, piece: false }; })));
    var ans = [], fb = [];
    opts.forEach(function (o, i) {
      if (o.piece) { ans.push(i); fb.push({ missing: i, hint: q(o.t) + ' is a thing you hand over, so it is a piece.' }); }
      else fb.push({ choice: i, hint: q(o.t) + ' starts with an action word. It is an activity for the schedule, not a piece.' });
    });
    return {
      type: 'multi',
      prompt: '<p>' + job.co + ' (fictional) is listing the work for a <b>' + job.name.toLowerCase() + '</b>. A WBS lists <b>pieces</b>: the things you hand over, written as things. A schedule lists <b>activities</b>: actions, written as a verb and a thing.</p>',
      legend: 'Select every piece. Leave the activities unselected.',
      options: opts.map(function (o) { return o.t; }),
      answer: ans,
      steps: [['Pieces (things)', pieces.join(', ')], ['Activities (actions)', acts.join(', ')], ['Test', 'An activity starts with a verb: dig, pour, set, hang, fasten.']],
      answerText: 'The pieces are ' + opts.filter(function (o) { return o.piece; }).map(function (o) { return o.t; }).join(', ') + '.',
      feedback: fb
    };
  }

  function wbsMatch(R, level) {
    var job = R.pick(JOBS), pairs = R.sample(job.pairs, level === 2 ? 4 : 5);
    return {
      type: 'match',
      prompt: '<p>Each lowest piece in a WBS becomes one or more activities, written as a verb and a thing. Match each piece of the ' + esc(job.name.toLowerCase()) + ' by ' + job.co + ' (fictional) to the activity that builds it.</p>',
      legend: 'Which activity builds each piece?',
      left: pairs.map(function (p) { return p[0]; }),
      right: pairs.map(function (p) { return p[1]; }),
      answer: pairs.map(function (_, k) { return k; }),
      steps: pairs.map(function (p) { return [p[0], p[1]]; }),
      answerText: pairs.map(function (p) { return p[0] + ': ' + p[1]; }).join('. ') + '.'
    };
  }

  function wbsOrder(R) {
    var job = R.pick(JOBS), n = R.int(5, 6);
    var idx = R.sample(job.chain.map(function (_, k) { return k; }), n).sort(function (a, b) { return a - b; });
    var items = idx.map(function (k) { return job.chain[k]; });
    var fb = [];
    for (var k = 0; k + 1 < items.length; k++) fb.push({ pair: [k, k + 1], hint: 'Look again at ' + q(items[k]) + ' and ' + q(items[k + 1]) + '. Which one has to be done before the other can start?' });
    return {
      type: 'order',
      prompt: '<p>' + job.co + ' (fictional) has turned the WBS for a <b>' + job.name.toLowerCase() + '</b> into activities. Put these activities in the order the crew does them. Each one needs the one before it.</p>',
      legend: 'Build order, first to last. Use the arrow buttons to move an activity up or down.',
      items: items,
      steps: items.map(function (t, i) { return ['Step ' + (i + 1), t]; }),
      answerText: items.join(', then ') + '.',
      feedback: fb
    };
  }

  P.register({
    id: 'problem-solving-wbs-sort',
    skill: 'problem-solving',
    title: 'Sort a job into a work breakdown structure',
    level: 1,
    levels: [1, 2, 3],
    forms: ['classify', 'multi', 'match', 'order'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = level === 1 ? 'classify' : level === 2 ? R.pick(['classify', 'classify', 'multi', 'match']) : R.pick(['classify', 'match', 'order']);
      if (form === 'multi') return wbsMulti(R);
      if (form === 'match') return wbsMatch(R, level < 3 ? 2 : 3);
      if (form === 'order') return wbsOrder(R);
      return wbsClassify(R, level);
    }
  });

  /* ---------------- risk responses ---------------- */
  var RESP = ['Avoid', 'Reduce', 'Share', 'Accept'];
  var DEF = [
    'change the plan so the risk cannot happen',
    'make the risk less likely or less serious',
    'give the risk to someone better placed to handle it, by agreement (some companies call this transfer)',
    'live with the risk and keep an if-then backup ready'
  ];
  /* r: the risk as cause, event, effect. d: what the crew decides. why: how the decision works. s: the decision on its own.
     l: 1 for a plain case, 2 for a harder one. */
  var RISKS = [
    [ // Avoid
      { r: 'Cutting a new door into a bearing wall would need an engineered beam, and the beam could take three weeks to arrive.', d: 'The owner agrees to put the door in a non-bearing wall instead, so no beam is needed.', why: 'With the door in a non-bearing wall there is no beam to wait for, so the delay cannot happen.', s: 'Move the new door to a non-bearing wall, so no engineered beam is needed.', l: 1 },
      { r: 'Lifting the roof trusses over the neighbour’s yard could swing a load into their greenhouse.', d: 'The crane sets every truss from the street side, so no load ever passes over the neighbour’s yard.', why: 'The load never goes over the yard, so it cannot hit the greenhouse.', s: 'Lift every truss from the street side, so nothing passes over the neighbour’s yard.', l: 1 },
      { r: 'Handrail sections cut from the old drawings could come out the wrong length if the stair was built differently.', d: 'No steel is cut until the stair is measured on site and the shop drawings are updated.', why: 'Nothing is cut from the old numbers, so a wrong length from them cannot happen.', s: 'Measure the stair on site before any steel is cut.', l: 1 },
      { r: 'Pouring the front steps on site in November could leave the concrete exposed to frost before it cures.', d: 'The company orders precast concrete steps instead of pouring them on site.', why: 'No concrete is poured on site, so none can freeze while it cures.', s: 'Switch to precast steps, so no concrete is poured on site in the cold.', l: 2 },
      { r: 'A gas line run through the attic could be crushed when the insulators walk on the joists.', d: 'The gas fitter runs the line along the outside wall of the garage instead of through the attic.', why: 'There is no gas line in the attic, so nobody can step on it.', s: 'Run the gas line along the outside wall instead of through the attic.', l: 2 },
      { r: 'A roofing subcontractor the company has never used might not show up, and the roof would wait.', d: 'The roofing goes to the company’s own roofing crew, who are already booked for that week.', why: 'The untested subcontractor is not on the job, so they cannot fail to show up.', s: 'Drop the untested subcontractor and use the company’s own booked roofing crew.', l: 2 }
    ],
    [ // Reduce
      { r: 'The tile shop is short-staffed, so the floor tile could arrive late and the tiler would wait.', d: 'The tile is ordered two weeks early, and the shop confirms the delivery date by email.', why: 'The tile can still be late, but ordering early makes that less likely.', s: 'Order the tile two weeks early and get the delivery date confirmed.', l: 1 },
      { r: 'Two new apprentices may cut the stair stringers wrong and waste lumber.', d: 'The lead hand lays out and checks the first stringer, and the apprentices use it as a pattern.', why: 'A mistake is still possible, but a checked pattern makes it much less likely.', s: 'Have the lead hand cut and check one stringer for the apprentices to copy.', l: 1 },
      { r: 'Rain could soak the new plywood subfloor before the roof is on.', d: 'The crew keeps tarps on site and covers the floor at the end of every day.', why: 'It can still rain, but covered plywood stays drier, so the damage is smaller.', s: 'Keep tarps on site and cover the subfloor every evening.', l: 1 },
      { r: 'The rented concrete pump could break down in the middle of the slab pour.', d: 'A second pump is booked to stand by on the morning of the pour.', why: 'A pump can still break, but the standby pump makes the damage much smaller.', s: 'Book a standby pump for the morning of the pour.', l: 2 },
      { r: 'A leak in the new water piping would mean opening up finished walls.', d: 'The plumber pressure-tests each section of new piping before the drywall goes up.', why: 'A joint can still leak, but finding it before the walls are closed makes it quick and cheap to fix.', s: 'Pressure-test the new piping before the walls are closed in.', l: 2 },
      { r: 'If the conveyor’s drive shaft breaks during the shutdown, a new one takes two weeks to arrive and the line stays down.', d: 'The millwrights buy a spare drive shaft and keep it in stores before the shutdown starts.', why: 'The shaft can still break, but with a spare on hand the line is down for hours, not weeks.', s: 'Keep a spare drive shaft in stores before the shutdown.', l: 2 },
      { r: 'A welder may misread the drawing and weld a frame to the wrong size.', d: 'A second welder checks every measurement against the drawing before the tack welds are welded out.', why: 'A misread is still possible, but the second check catches it while it is easy to fix.', s: 'Have a second welder check the measurements before welding out.', l: 2 }
    ],
    [ // Share
      { r: 'The steel supplier may deliver the beams late and hold up framing.', d: 'The supplier agrees in writing to a delivery date and gives a discount for each day it is late.', why: 'The supplier now carries the cost of a late delivery, by agreement.', s: 'Get the supplier to agree in writing to a delivery date, with a discount for each late day.', l: 1 },
      { r: 'The crew could scratch or dent the client’s new hardwood floors while installing cabinets.', d: 'The company buys insurance that pays for damage to the client’s property.', why: 'If damage happens, the insurer pays. Someone else carries the cost, by agreement.', s: 'Buy insurance that covers damage to the client’s property.', l: 1 },
      { r: 'The fire alarm tie-in is new to the company’s electricians and could fail inspection.', d: 'The tie-in is subcontracted to a fire alarm company that does them every week, under a contract that makes them responsible for passing the inspection.', why: 'A company better placed to do the work has agreed to carry the risk.', s: 'Subcontract the fire alarm tie-in to a specialist who is responsible for passing inspection.', l: 1 },
      { r: 'The excavation for the garage could hit rock, and the crew has no machine to break it.', d: 'The company hires an excavation subcontractor on a fixed-price contract that includes breaking any rock.', why: 'The excavator has agreed to deal with any rock for a set price, so the risk is theirs.', s: 'Hire an excavator on a fixed price that includes any rock.', l: 2 },
      { r: 'The rented scissor lift could break down and stop the ceiling work.', d: 'The rental agreement makes the rental company replace a broken lift within four hours.', why: 'The rental company has agreed to handle a breakdown, so the risk is passed to them.', s: 'Use a rental agreement that makes the rental company replace a broken lift within four hours.', l: 2 },
      { r: 'The price of copper wire could jump before the job’s material is bought.', d: 'The electrical wholesaler agrees in writing to hold today’s price for 60 days.', why: 'The wholesaler carries the price risk for 60 days, by agreement.', s: 'Get the wholesaler to hold today’s wire price in writing for 60 days.', l: 2 }
    ],
    [ // Accept
      { r: 'One of the two drywall tapers may be away for a family event this month, which would slow the taping.', d: 'The plan stays as it is. If the taper is away, the other taper works the Saturday.', why: 'Nothing changes ahead of time. The crew lives with the risk and has an if-then backup.', s: 'Leave the plan as it is. If a taper is away, the other one works Saturday.', l: 1 },
      { r: 'A few studs in the next lumber load may be crooked, which wastes a few boards.', d: 'The crew keeps working. If a stud is crooked, it is set aside for blocking.', why: 'The cost is small, so the crew lives with it and has a simple backup.', s: 'Keep going, and set any crooked studs aside for blocking.', l: 1 },
      { r: 'The gravel truck could come up to an hour late, so the crew waits.', d: 'Nothing changes. If the truck is late, the crew sorts and stacks material while they wait.', why: 'The cost of waiting is small, so the crew keeps the risk with an if-then backup.', s: 'Change nothing. If the truck is late, sort and stack material while waiting.', l: 1 },
      { r: 'The owner may not like the paint colour once it is on the wall and ask for one more coat.', d: 'The painters go ahead as planned. If the owner asks, they paint one more coat and bill it as an extra.', why: 'Nothing is done ahead of time. If it happens, there is a plan for it.', s: 'Paint as planned. If the owner wants a change, do one more coat as an extra.', l: 2 },
      { r: 'The inspector may ask for extra photos of the vapour barrier before signing off.', d: 'The plan stays the same. If the inspector asks, the lead hand takes the photos the same day.', why: 'The crew lives with the risk and has a quick backup ready.', s: 'Keep the plan. If the inspector asks for photos, take them the same day.', l: 2 },
      { r: 'The forklift battery sometimes runs low late in the day, which slows unloading.', d: 'The crew works as usual. If the battery runs low, they finish the last loads with a pallet jack.', why: 'Nothing changes ahead of time. If the battery runs low, there is a backup.', s: 'Keep working, and use a pallet jack if the forklift battery runs low.', l: 2 }
    ]
  ];
  /* What to say when a learner picks response w and the answer is c. */
  var WHY_NOT = [
    ['', 'Avoid means the plan changes so the risk cannot happen at all. Here the risk can still happen, it is just less likely or less serious.', 'Avoid means the crew changes its own plan so the risk is gone. Here the risk still exists, but someone else has agreed to carry it.', 'Avoid means the plan changes so the risk cannot happen. Here nothing changes ahead of time.'],
    ['Reduce makes a risk less likely or less serious. This decision goes further: the risk cannot happen any more.', '', 'The crew does not make the risk smaller itself. Someone else agrees to carry it.', 'Reduce means acting now to make the risk less likely or less serious. Here the crew does nothing until it happens.'],
    ['No one else takes the risk on. The crew changes its own plan so the risk is gone.', 'No one else agrees to carry the risk. The crew does something itself to make it less likely or less serious.', '', 'No one else takes the risk on. The crew keeps it and has an if-then backup.'],
    ['The crew does not just live with it. The plan changes so the risk cannot happen.', 'The crew acts now, before anything goes wrong, to make the risk less likely or less serious. Accept means no action until it happens.', 'The crew does not keep the risk. Someone else agrees to carry it.', '']
  ];

  function riskChoice(R, level) {
    var c = R.int(0, 3), pool = RISKS[c].filter(function (x) { return level > 1 || x.l === 1; }), x = R.pick(pool);
    var fb = [];
    for (var w = 0; w < 4; w++) if (w !== c) fb.push({ choice: w, hint: WHY_NOT[w][c] });
    return {
      type: 'choice',
      prompt: '<p><b>Risk:</b> ' + x.r + '</p><p><b>What the crew decides:</b> ' + x.d + '</p>',
      legend: 'Which response is this?',
      options: RESP.slice(),
      answer: c,
      steps: [['What the decision does', x.why], [RESP[c], 'To ' + RESP[c].toLowerCase() + ' a risk is to ' + DEF[c] + '.']],
      answerText: RESP[c] + '. ' + x.why,
      feedback: fb
    };
  }

  function riskMulti(R) {
    var c = R.int(0, 3), k = R.int(1, 2);
    var mine = R.sample(RISKS[c], k).map(function (x) { return { s: x.s, c: c }; });
    var others = [];
    [0, 1, 2, 3].forEach(function (o) { if (o !== c) others = others.concat(RISKS[o].map(function (x) { return { s: x.s, c: o }; })); });
    var opts = R.shuffle(mine.concat(R.sample(others, 4 - k)));
    var ans = [], fb = [];
    opts.forEach(function (o, i) {
      if (o.c === c) { ans.push(i); fb.push({ missing: i, hint: 'Look again. Another decision on the list is meant to ' + DEF[c].split(' (')[0] + '.' }); }
      else fb.push({ choice: i, hint: q(o.s) + ' is ' + (o.c === 0 || o.c === 3 ? 'an ' : 'a ') + RESP[o.c].toLowerCase() + ' response: it is meant to ' + DEF[o.c].split(' (')[0] + '.' });
    });
    return {
      type: 'multi',
      prompt: '<p>A lead hand wrote these four decisions in the risk register for different risks on the same job. To <b>' + RESP[c].toLowerCase() + '</b> a risk is to ' + DEF[c] + '.</p>',
      legend: 'Select every decision that is ' + (c === 0 || c === 3 ? 'an ' : 'a ') + RESP[c].toLowerCase() + ' response.',
      options: opts.map(function (o) { return o.s; }),
      shuffle: false,
      answer: ans,
      steps: opts.map(function (o) { return [RESP[o.c], o.s]; }),
      answerText: 'The ' + RESP[c].toLowerCase() + ' ' + U.plural(ans.length, 'response is', 'responses are') + ': ' + opts.filter(function (o) { return o.c === c; }).map(function (o) { return q(o.s); }).join(' and ') + '.',
      feedback: fb
    };
  }

  P.register({
    id: 'problem-solving-risk-response',
    skill: 'problem-solving',
    title: 'Name the risk response',
    level: 1,
    levels: [1, 2, 3],
    forms: ['choice', 'multi', 'escalate', 'opportunity'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (form === 'escalate') return riskEscalate(R);
      if (form === 'opportunity') return riskOpportunity(R);
      /* With no form set, every level gives exactly the items of the first version (choice, and multi half the time at
         level 3). The escalate and opportunity forms come only when a block names them. */
      if (form === 'multi' || (!form && level === 3 && R.chance(0.5))) return riskMulti(R);
      return riskChoice(R, level);
    }
  });

  /* =====================================================================================================
     Generators added for the PMI-informed round (2026-11). Every bank below is written fresh by ACCESS on
     fictional trade jobs. Ids, hosts and specs are in the problem-solving build packet.
     ===================================================================================================== */
  var money = U.money, trim = U.trim;
  function cash(v) { v = U.clean(v); return v === Math.round(v) ? '$' + U.fmt(v, 0) : money(v); }
  function cap(s) { s = String(s); return s.charAt(0).toUpperCase() + s.slice(1); }
  function lc(s) { s = String(s); return s.charAt(0).toLowerCase() + s.slice(1); }
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
  function range(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
  function stop(s) { s = String(s); return /[.!?”)]$/.test(s) ? s : s + '.'; }
  /* A classify item from cards { t, b, why, no }. why says why the card goes in bucket b (starts in lower case).
     Every wrong bucket gets a hint: the card's own note for that bucket (no[w]) if it has one, else o.hint, else the why. */
  function sortItem(o) {
    var cards = o.cards, fb = [];
    cards.forEach(function (c, ci) {
      o.buckets.forEach(function (_, w) {
        if (w === c.b) return;
        var h = (c.no && c.no[w]) || (o.hint && o.hint(c, w)) || stop(q(c.t) + ': ' + c.why);
        fb.push({ card: ci, bucket: w, hint: h });
      });
    });
    return {
      type: 'classify',
      prompt: o.prompt,
      legend: o.legend,
      cards: cards.map(function (c) { return c.t; }),
      buckets: o.buckets.slice(),
      answer: cards.map(function (c) { return c.b; }),
      steps: (o.pre || []).concat(cards.map(function (c) { return [c.t, stop(o.buckets[c.b] + ': ' + c.why)]; })).concat(o.post || []),
      answerText: o.buckets.map(function (b, bi) {
        var l = cards.filter(function (c) { return c.b === bi; }).map(function (c) { return q(c.t); });
        return l.length ? b + ': ' + l.join(', ') : '';
      }).filter(Boolean).join('. ') + '.',
      feedback: fb
    };
  }
  /* A match item where each left line has one right line. hintFor(i, j) says why line i is not right[j]. */
  function matchItem(o) {
    var fb = [];
    o.left.forEach(function (_, i) { o.right.forEach(function (_, j) { if (j !== o.answer[i]) fb.push({ left: i, right: j, hint: o.hintFor(i, j) }); }); });
    return {
      type: 'match', prompt: o.prompt, legend: o.legend, left: o.left, right: o.right, answer: o.answer,
      steps: o.steps, answerText: o.answerText, feedback: fb
    };
  }

  /* ---------------- find the flaw in a WBS (lesson 11 append) ---------------- */
  /* Each job: branches of pieces (things), the action version of some pieces, and pieces outside the contract.
     Close-out is always the last branch of a correct WBS. */
  var WJOBS = [
    { name: 'Backyard deck', co: 'Riverbend Decks',
      br: [['Footings', ['Post holes', 'Pier footings', 'Footing tubes']], ['Frame', ['Posts and beams', 'Joists', 'Ledger board']], ['Decking', ['Deck boards', 'Border boards']],
        ['Stairs', ['Stair stringers', 'Stair treads']], ['Railings', ['Railing posts', 'Balusters', 'Top rail']]],
      close: ['Final inspection', 'Cleanup and handover'],
      verb: { 'Post holes': 'Dig the post holes', 'Pier footings': 'Pour the pier footings', 'Joists': 'Hang the joists', 'Deck boards': 'Fasten the deck boards', 'Stair stringers': 'Cut the stair stringers', 'Balusters': 'Install the balusters', 'Posts and beams': 'Set the posts and beams', 'Top rail': 'Fasten the top rail' },
      extra: ['The owner’s new hot tub', 'Repainting the house siding', 'A new fence along the back lane'] },
    { name: 'Steel handrail for a stair', co: 'Northshore Pipe and Steel',
      br: [['Drawings', ['Shop drawings', 'Site measurements']], ['Fabrication', ['Handrail sections', 'Wall brackets', 'Base plates']], ['Finish', ['Shop primer coat', 'Touch-up paint']],
        ['Install', ['Anchors', 'Installed handrail']]],
      close: ['General contractor sign-off', 'Cleanup and handover'],
      verb: { 'Shop drawings': 'Draw the shop drawings', 'Site measurements': 'Measure the stair on site', 'Handrail sections': 'Weld the handrail sections', 'Wall brackets': 'Make the wall brackets', 'Base plates': 'Cut the base plates', 'Shop primer coat': 'Prime the sections', 'Anchors': 'Drill and set the anchors' },
      extra: ['A steel gate for the parking lot', 'Repairs to the building’s fire escape', 'Painting the stairwell walls'] },
    { name: 'Washroom plumbing rough-in', co: 'Quorvale Mechanical',
      br: [['Drain and vent', ['Drain lines', 'Vent stack', 'Cleanout']], ['Water supply', ['Hot water lines', 'Cold water lines', 'Shut-off valves']], ['Fixture rough-ins', ['Toilet flange', 'Shower valve body', 'Sink stub-outs']]],
      close: ['Rough-in inspection', 'Cleanup and handover'],
      verb: { 'Drain lines': 'Run the drain lines', 'Vent stack': 'Install the vent stack', 'Hot water lines': 'Run the hot water lines', 'Shut-off valves': 'Solder the shut-off valves', 'Toilet flange': 'Set the toilet flange', 'Shower valve body': 'Mount the shower valve body', 'Sink stub-outs': 'Cap the sink stub-outs' },
      extra: ['New tile on the washroom floor', 'A new kitchen faucet', 'Fixing the owner’s garden hose bib'] },
    { name: 'House electrical panel change', co: 'Tidewater Electric',
      br: [['Paperwork', ['Electrical permit', 'Load calculation']], ['New panel', ['Panel and main breaker', 'Branch breakers', 'Panel labels']], ['Service', ['Meter base', 'Service mast']],
        ['Circuits', ['Reconnected circuits', 'Grounding conductor']]],
      close: ['Final inspection', 'Cleanup and handover'],
      verb: { 'Load calculation': 'Work out the load', 'Panel and main breaker': 'Mount the panel', 'Branch breakers': 'Install the branch breakers', 'Panel labels': 'Label the panel', 'Meter base': 'Replace the meter base', 'Reconnected circuits': 'Reconnect the circuits', 'Grounding conductor': 'Run the grounding conductor' },
      extra: ['A hot tub circuit the owner may add next year', 'Wiring the neighbour’s garage', 'New pot lights in the kitchen'] }
  ];
  var FLAWS = ['A line is an action, not a piece', 'A parent has only one piece under it', 'A piece is in two places', 'The inspection and close-out are missing', 'A piece is not part of this job', 'The numbers are out of order'];
  var FLAW_ABSENT = ['Every line is written as a thing you hand over, not an action.', 'Every branch that has pieces under it has two or more.', 'No piece shows up twice.', 'The inspection and the close-out are both there.', 'Everything listed is part of what the owner is paying for.', 'The numbers run in order down every branch.'];
  var FLAW_LOOK = ['Look for a line that starts with an action word', 'Look for a branch with only one piece under it', 'Look for a piece that shows up twice', 'Look for the inspection and cleanup', 'Look for something the owner is not paying for', 'Read the numbers down each branch'];
  var FLAW_SITE = ['an action hides the piece it builds, so a piece nobody wrote down becomes a task nobody did',
    'a parent with one child is the same work twice on paper, which adds tracking and helps nobody',
    'two crews end up on one task, and the piece is priced twice',
    'nobody books the inspection or the cleanup, so the job never closes out',
    'the crew does work the owner is not paying for',
    'people look in the wrong place, and hours get charged to the wrong piece'];

  function wbsFragment(R, flaw) {
    var job = R.pick(WJOBS);
    var nb = Math.min(job.br.length, R.int(3, 4));
    var ks = R.sample(range(job.br.length), nb).sort(function (a, b) { return a - b; });
    var br = ks.map(function (k) {
      var kids = job.br[k][1], n = Math.min(kids.length, R.int(2, 3));
      var pick = R.sample(range(kids.length), n).sort(function (a, b) { return a - b; });
      return { name: job.br[k][0], kids: pick.map(function (i) { return kids[i]; }) };
    });
    if (flaw !== 3) br.push({ name: 'Close-out', kids: job.close.slice(), close: true });
    var mark = null;
    var main = br.filter(function (b) { return !b.close; });
    if (flaw === 0) {
      var withVerb = [];
      main.forEach(function (b) { b.kids.forEach(function (k, i) { if (job.verb[k]) withVerb.push({ b: b, i: i }); }); });
      var v = R.pick(withVerb);
      v.b.kids[v.i] = job.verb[v.b.kids[v.i]];
      mark = { b: v.b, i: v.i };
    } else if (flaw === 1) {
      var ob = R.pick(main);
      ob.kids = [R.pick(ob.kids)];
      mark = { b: ob, i: -1 };
    } else if (flaw === 2) {
      var two = R.sample(main, 2), piece = R.pick(two[0].kids);
      two[1].kids.push(piece);
    } else if (flaw === 4) {
      var eb = R.pick(main);
      eb.kids.push(R.pick(job.extra));
      mark = { b: eb, i: eb.kids.length - 1 };
    }
    var lines = [{ n: '1', t: job.name, top: true }];
    br.forEach(function (b, bi) {
      var bn = '1.' + (bi + 1);
      lines.push({ n: bn, t: b.name, b: b, i: -1 });
      b.kids.forEach(function (k, ki) { lines.push({ n: bn + '.' + (ki + 1), t: k, b: b, i: ki }); });
    });
    var partner = null;
    if (flaw === 5) {
      var nbk = main.filter(function (b) { return b.kids.length >= 2; });
      var sb = R.pick(nbk), at = R.int(0, sb.kids.length - 2);
      var li = lines.filter(function (l) { return l.b === sb && l.i === at; })[0], lj = lines.filter(function (l) { return l.b === sb && l.i === at + 1; })[0];
      var tn = li.n; li.n = lj.n; lj.n = tn;
      mark = { b: sb, i: at }; partner = lj;
    }
    var flawLine = mark ? lines.filter(function (l) { return l.b === mark.b && l.i === mark.i; })[0] : null;
    return { job: job, lines: lines, flawLine: flawLine, partner: partner };
  }
  function wbsTree(lines) {
    return '<pre class="px-tree">' + lines.map(function (l) { return esc(l.n) + '     ' + esc(l.t); }).join('\n') + '</pre>';
  }
  function wbsErrorFlaw(R) {
    var flaw = R.int(0, 5), f = wbsFragment(R, flaw);
    var fb = [];
    FLAWS.forEach(function (_, w) { if (w !== flaw) fb.push({ choice: w, hint: FLAW_ABSENT[w] + ' ' + FLAW_LOOK[flaw] + '.' }); });
    var where = f.flawLine ? 'Line ' + f.flawLine.n + ' ' + q(f.flawLine.t) : flaw === 2 ? 'The repeated piece' : 'The end of the list';
    return {
      type: 'choice',
      prompt: '<p>A new estimator at ' + f.job.co + ' (fictional) wrote this WBS for a <b>' + esc(f.job.name.toLowerCase()) + '</b>. It has one problem.</p>' + wbsTree(f.lines),
      legend: 'What is wrong with this WBS?',
      options: FLAWS.slice(),
      answer: flaw,
      steps: [['Check each rule', 'Things not actions, two or more pieces under a parent, each piece in one place, inspection and close-out there, nothing outside the job, numbers in order.'],
        ['The rule it breaks', FLAWS[flaw] + '. ' + where + '.'], ['What it causes on site', cap(FLAW_SITE[flaw]) + '.']],
      answerText: FLAWS[flaw] + '. On site, ' + FLAW_SITE[flaw] + '.',
      feedback: fb
    };
  }
  function wbsErrorWhere(R) {
    var flaw = R.pick([0, 1, 4, 5]), f = wbsFragment(R, flaw);
    var others = f.lines.filter(function (l) { return !l.top && l !== f.flawLine && l !== f.partner; });
    var opts = R.shuffle([f.flawLine].concat(R.sample(others, 3)));
    var ans = opts.indexOf(f.flawLine), fb = [];
    opts.forEach(function (l, i) { if (i !== ans) fb.push({ choice: i, hint: 'Line ' + l.n + ' ' + q(l.t) + ' is fine. ' + FLAW_LOOK[flaw] + '.' }); });
    return {
      type: 'choice',
      prompt: '<p>' + f.job.co + ' (fictional) is checking this WBS for a <b>' + esc(f.job.name.toLowerCase()) + '</b>. The checker says: <b>' + lc(FLAWS[flaw]) + '</b>.</p>' + wbsTree(f.lines),
      legend: 'Which line has the problem?',
      options: opts.map(function (l) { return l.n + ' ' + l.t; }),
      answer: ans,
      steps: [['Rule to check', FLAW_LOOK[flaw] + '.'], ['The line', f.flawLine.n + ' ' + f.flawLine.t], ['What it causes on site', cap(FLAW_SITE[flaw]) + '.']],
      answerText: 'Line ' + f.flawLine.n + ' ' + q(f.flawLine.t) + '. On site, ' + FLAW_SITE[flaw] + '.',
      feedback: fb
    };
  }
  P.register({
    id: 'problem-solving-wbs-error-spot',
    skill: 'problem-solving',
    title: 'Find the flaw in a work breakdown structure',
    level: 2,
    levels: [2],
    forms: ['flaw', 'where'],
    make: function (R, level, opts) {
      var form = (opts && opts.form) || R.pick(['flaw', 'flaw', 'where']);
      return form === 'where' ? wbsErrorWhere(R) : wbsErrorFlaw(R);
    }
  });

  /* ---------------- three ways to cut the same job (lesson 11 append) ---------------- */
  var CUTS = [
    { co: 'Stonebridge Builders', job: 'a four-unit townhouse', loc: ['Unit 1', 'Unit 2', 'Unit 3', 'Unit 4'], del: ['Foundations', 'Wall and floor framing', 'Roofing', 'Interior finishes'], ph: ['Site prep', 'Rough-in', 'Close-in', 'Finish'] },
    { co: 'Harbourline Interiors', job: 'a three-floor office fit-out', loc: ['Floor 1', 'Floor 2', 'Floor 3'], del: ['Partition walls', 'Ceilings', 'Doors and hardware', 'Flooring'], ph: ['Demolition', 'Rough-in', 'Finishes', 'Close-out'] },
    { co: 'Coastline Steel Works', job: 'railings for a parkade', loc: ['Level P1 stairs', 'Level P2 stairs', 'Ramp', 'Main entrance'], del: ['Handrail sections', 'Guardrail panels', 'Wall brackets', 'Base plates'], ph: ['Design', 'Fabrication', 'Installation', 'Close-out'] },
    { co: 'Quorvale Mechanical', job: 'plumbing for a school renovation', loc: ['North wing', 'South wing', 'Gym', 'Staff room'], del: ['Drain piping', 'Water piping', 'Fixtures', 'Hot water tank'], ph: ['Underground', 'Rough-in', 'Finish', 'Start-up'] },
    { co: 'Tidewater Electric', job: 'wiring for a new duplex', loc: ['Side A', 'Side B', 'Shared garage'], del: ['Service and panels', 'Branch wiring', 'Light fixtures', 'Smoke alarms'], ph: ['Temporary power', 'Rough-in', 'Finish', 'Close-out'] },
    { co: 'Riverbend Decks', job: 'new decks on three strata buildings', loc: ['Building A', 'Building B', 'Building C'], del: ['Footings', 'Frames', 'Decking', 'Railings'], ph: ['Tear-out', 'Structure', 'Finish', 'Close-out'] }
  ];
  var CUT_NAMES = ['By location', 'By deliverable', 'By phase'];
  var CUT_CLUE = ['names places on the job (units, floors, wings, buildings), so it is cut by location',
    'names things you hand over, written as nouns, so it is cut by deliverable',
    'names stages in time (rough-in, finish, close-out), so it is cut by phase'];
  P.register({
    id: 'problem-solving-wbs-cut-type',
    skill: 'problem-solving',
    title: 'Name how a WBS is cut',
    level: 2,
    levels: [2],
    forms: ['match'],
    make: function (R) {
      var c = R.pick(CUTS), lists = [c.loc, c.del, c.ph];
      var order = R.shuffle([0, 1, 2]);
      var left = order.map(function (k, i) { return 'List ' + 'ABC'.charAt(i) + ': ' + lists[k].map(function (t, j) { return '1.' + (j + 1) + ' ' + t; }).join(', '); });
      return matchItem({
        prompt: '<p>Three estimators at ' + c.co + ' (fictional) each cut <b>' + c.job + '</b> into big pieces a different way. Every list is a fair WBS. Name how each one is cut.</p>',
        legend: 'How is each list cut?',
        left: left,
        right: CUT_NAMES.slice(),
        answer: order.slice(),
        hintFor: function (i) { return 'List ' + 'ABC'.charAt(i) + ' ' + CUT_CLUE[order[i]] + '.'; },
        steps: order.map(function (k, i) { return ['List ' + 'ABC'.charAt(i), CUT_NAMES[k] + ': it ' + CUT_CLUE[k] + '.']; }).concat([['When each helps', 'By location when crews work one area at a time, by deliverable to price and check each piece, by phase when inspections split the job into stages.']]),
        answerText: order.map(function (k, i) { return 'List ' + 'ABC'.charAt(i) + ' is ' + CUT_NAMES[k].toLowerCase(); }).join(', ') + '.'
      });
    }
  });

  /* ---------------- weighted decision table with the current way (lesson 6 append) ---------------- */
  var WDEC = [
    { co: 'Northshore Pipe and Steel', what: 'a steel pipe supplier for the 10-section handrail job', opts: ['Kinsol Steel', 'Brackendale Metals', 'Sumas Supply'], cur: 'Our current supplier',
      crit: ['Delivery time', 'Mill certificates', 'Distance from the shop', 'Local or Indigenous-owned business', 'Takes back packaging and offcuts', 'Account terms'], must: 'deliver within', time: 'Delivery time', price: [3800, 5200] },
    { co: 'Riverbend Decks', what: 'a way to fasten deck boards on next season’s decks', opts: ['Hidden clip system', 'Face screws with a jig', 'Pneumatic deck nailer'], cur: 'Hand-screwing, as we do now',
      crit: ['Speed on site', 'Look of the finished deck', 'Ease for apprentices', 'Callbacks for loose boards', 'Takes back packaging and offcuts', 'Tool upkeep'], must: 'be on site within', time: 'none', price: [1200, 2600] },
    { co: 'Quorvale Mechanical', what: 'a scissor lift for a ceiling piping job', opts: ['Cascade Lift Rentals', 'Harrison Equipment', 'Pemberton Hire'], cur: 'Our old lift, as we do now',
      crit: ['Delivery time', 'Breakdown service', 'Platform height', 'Local or Indigenous-owned business', 'Charging time', 'Safety check records'], must: 'be on site within', time: 'Delivery time', price: [900, 2200] },
    { co: 'Coastline Steel Works', what: 'a finish for 40 steel gate frames', opts: ['Silverdale Coatings', 'Agassiz Finishing', 'Ladner Powder Coat'], cur: 'Painting in our own shop, as we do now',
      crit: ['Turnaround time', 'Finish quality', 'Distance from the shop', 'Takes back packaging and offcuts', 'Local or Indigenous-owned business', 'Touch-up help on site'], must: 'be back within', time: 'Turnaround time', price: [2400, 4600] }
  ];
  function weights5(R, n) {
    for (var t = 0; t < 200; t++) {
      var u = range(n).map(function () { return 1; }), left = 20 - n;
      while (left > 0) { u[R.int(0, n - 1)]++; left--; }
      var mx = Math.max.apply(null, u);
      if (u.filter(function (x) { return x === mx; }).length === 1) return u.map(function (x) { return x * 5; });
    }
    var w = range(n).map(function () { return 5; }); w[0] = 100 - 5 * (n - 1); return w;
  }
  function wsBuild(R, level) {
    for (var t = 0; t < 300; t++) {
      var d = R.pick(WDEC);
      var names = d.opts.concat([d.cur]);
      var nc = level === 2 ? R.int(3, 4) : R.int(4, 6);
      var crit = ['Price'].concat(R.sample(d.crit, nc - 1));
      crit = R.shuffle(crit);
      var w = weights5(R, nc);
      var prices = R.sample(range(Math.floor((d.price[1] - d.price[0]) / 50) + 1).map(function (k) { return d.price[0] + 50 * k; }), 4);
      var rank = prices.slice().sort(function (a, b) { return a - b; });
      var mustOn = R.chance(0.5), days = null, N = null, fail = -1;
      if (mustOn) {
        fail = R.int(0, 3);
        days = names.map(function () { return R.int(2, 7); });
        N = Math.max.apply(null, days.filter(function (_, o) { return o !== fail; })) + R.int(0, 2);
        days[fail] = N + R.int(1, 4);
      }
      /* Price scores follow the prices, and a time score follows the days when the days are shown: fewest days score 5. */
      var sc = crit.map(function (c) {
        return names.map(function (_, o) {
          if (c === 'Price') return 5 - rank.indexOf(prices[o]);
          if (days && c === d.time) return 5 - days.filter(function (v) { return v < days[o]; }).length;
          return R.int(1, 5);
        });
      });
      var tot = names.map(function (_, o) { return sum(crit.map(function (_, k) { return w[k] * sc[k][o]; })); });
      var top = w.indexOf(Math.max.apply(null, w));
      var alive = range(4).filter(function (o) { return o !== fail; });
      var best = alive.slice().sort(function (a, b) { return tot[b] - tot[a] || sc[top][b] - sc[top][a]; });
      /* A tie on the top total would need a tie-break rule the lesson does not teach, so ties are never generated. */
      if (tot[best[0]] === tot[best[1]]) continue;
      return { d: d, names: names, crit: crit, w: w, sc: sc, tot: tot, prices: prices, days: days, N: N, fail: fail, win: best[0], top: top };
    }
    return null;
  }
  /* The options are columns A to D, named in a key line above the tables, so both tables fit a phone. */
  function wsTable(x, wOverride) {
    var w = wOverride || x.w, L = ['A', 'B', 'C', 'D'];
    var info = U.table(['Option', 'Price'].concat(x.days ? ['Working days'] : []), x.names.map(function (n, o) { return ['<b>' + L[o] + '</b> ' + esc(n), '$' + U.fmt(x.prices[o], 0)].concat(x.days ? [String(x.days[o])] : []); }), 'What each option offers');
    var t = U.table(['What matters', 'Wt'].concat(L), x.crit.map(function (c, k) { return [c, String(w[k])].concat(x.sc[k].map(String)); }), 'Scores: 1 is poor, 5 is best. Wt is the weight.');
    return info + t;
  }
  function wsIntro(x) {
    return '<p>' + x.d.co + ' (fictional) is choosing ' + x.d.what + '. Option D is <b>the current way</b>: a change has to beat it.' +
      (x.days ? ' <b>Must:</b> it has to ' + x.d.must + ' ' + x.N + ' working days.' : '') + '</p>';
  }
  function wsProducts(x, o) { return x.crit.map(function (_, k) { return x.w[k] + ' × ' + x.sc[k][o]; }).join(' + '); }
  function wsSteps(x) {
    var st = [];
    if (x.days) st.push(['Check the must first', esc(x.names[x.fail]) + ' needs ' + x.days[x.fail] + ' working days, more than ' + x.N + ', so it is out no matter its score.']);
    range(4).forEach(function (o) { if (o !== x.fail) st.push([esc(x.names[o]), wsProducts(x, o) + ' = ' + x.tot[o]]); });
    st.push(['Highest total', esc(x.names[x.win]) + ' with ' + x.tot[x.win] + '.']);
    return st;
  }
  function wsNumber(R, x) {
    var o = R.int(0, 3), raw = sum(x.crit.map(function (_, k) { return x.sc[k][o]; }));
    return {
      type: 'number',
      prompt: wsIntro(x) + wsTable(x) + '<p>Work out the weighted total for <b>' + esc(x.names[o]) + '</b>.</p>',
      answer: x.tot[o], dp: 0, tol: 0,
      steps: [['Multiply each weight by the score, then add (BEDMAS)', wsProducts(x, o)], ['Products', x.crit.map(function (_, k) { return String(x.w[k] * x.sc[k][o]); }).join(' + ') + ' = ' + x.tot[o]]],
      answerText: 'The weighted total for ' + esc(x.names[o]) + ' is ' + x.tot[o] + '.',
      feedback: [{ value: raw, hint: 'That is the scores added without the weights. Multiply each score by its weight first, then add (BEDMAS).' },
        { value: raw + 100, hint: 'The weights were added to the scores. Multiply each weight by its score, then add the products.' }]
    };
  }
  function wsChoice(R, x) {
    var raw = range(4).map(function (o) { return sum(x.crit.map(function (_, k) { return x.sc[k][o]; })); });
    var rawBest = raw.indexOf(Math.max.apply(null, raw)), cheap = x.prices.indexOf(Math.min.apply(null, x.prices));
    var fb = [];
    range(4).forEach(function (o) {
      if (o === x.win) return;
      var hs = [];
      if (o === x.fail) hs.push(esc(x.names[o]) + ' needs ' + x.days[o] + ' working days, more than the must of ' + x.N + '. An option that fails a must is out, whatever its total.');
      if (o === rawBest && o !== x.fail) hs.push('Without the weights ' + esc(x.names[o]) + ' looks best, but the weights say what matters most. Multiply first, then add.');
      if (o === cheap && o !== x.fail) hs.push(esc(x.names[o]) + ' is the cheapest, but price is only one row. Picking the cheapest by habit skips everything else the crew said matters.');
      if (!hs.length) hs.push(esc(x.names[o]) + ' totals ' + x.tot[o] + ', which is less than ' + x.tot[x.win] + '.');
      hs.forEach(function (h) { fb.push({ choice: o, hint: h }); });
    });
    return {
      type: 'choice',
      prompt: wsIntro(x) + wsTable(x) + '<p>Which option should the crew choose?</p>',
      legend: 'Choose the option with the best fit',
      options: x.names.map(esc),
      answer: x.win,
      steps: wsSteps(x),
      answerText: esc(x.names[x.win]) + ', with a weighted total of ' + x.tot[x.win] + (x.win === 3 ? '. The current way wins, so no change is needed' : '') + '.',
      feedback: fb
    };
  }
  function wsWeights(R, x) {
    var w = x.w.slice(), k = R.int(0, w.length - 1), up = w[k] === 5 ? true : R.chance(0.5);
    w[k] += up ? 5 : -5;
    var s = sum(w), opts = [100, 95, 105, 110].map(function (v) { return v === 100 ? 'They add up to 100. Go ahead and score.' : 'They add up to ' + v + '. Fix the weights before scoring.'; });
    var vals = [100, 95, 105, 110], ans = vals.indexOf(s), fb = [];
    vals.forEach(function (v, i) {
      if (i === ans) return;
      fb.push({ choice: i, hint: v === 100 ? 'Add them again: ' + w.join(' + ') + ' = ' + s + '. Weights that do not add to 100 bend every total, so fix them first.' : 'Add the weights again, one at a time: ' + w.join(' + ') + ' = ' + s + '.' });
    });
    return {
      type: 'choice',
      prompt: wsIntro(x) + wsTable(x, w) + '<p>Before anyone multiplies, check the weights.</p>',
      legend: 'What do the weights add up to?',
      options: opts, answer: ans,
      steps: [['Add the weights', w.join(' + ') + ' = ' + s], ['Rule', 'The weights must add up to 100 before you score. Talk to the foreman about which weight is ' + (s > 100 ? '5 too high' : '5 too low') + '.']],
      answerText: 'They add up to ' + s + ', not 100, so fix the weights before scoring.',
      feedback: fb
    };
  }
  P.register({
    id: 'problem-solving-weighted-score',
    skill: 'problem-solving',
    title: 'Score options in a weighted decision table',
    level: 2,
    levels: [2, 3],
    forms: ['number', 'choice', 'weights'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = level === 3 && R.chance(0.2) ? 'weights' : R.pick(['number', 'choice']);
      var x = wsBuild(R, form === 'weights' ? 3 : level);
      if (form === 'weights') { var wi = wsWeights(R, x); wi.level = 3; return wi; }
      return form === 'number' ? wsNumber(R, x) : wsChoice(R, x);
    }
  });

  /* ---------------- Pareto table (lesson 13 append) ---------------- */
  var PARETO = [
    { co: 'Coastline Steel Works', what: 'rejected parts over a month', types: ['Weld undercut', 'Wrong length', 'Burrs not ground off', 'Holes in the wrong place', 'Paint runs', 'Bent tabs', 'Missing tack welds'] },
    { co: 'Stonebridge Builders', what: 'deficiencies at a townhouse walk-through', types: ['Drywall dents', 'Paint touch-ups', 'Loose trim', 'Doors that do not latch', 'Missing cover plates', 'Caulking gaps', 'Scratched floors'] },
    { co: 'Quorvale Mechanical', what: 'pressure-test failures over a season', types: ['Leaking solder joints', 'Loose compression fittings', 'Cracked fittings', 'Missing pipe straps', 'Unlabelled valves', 'Wrong drain slope', 'Unglued joints'] },
    { co: 'Riverbend Decks', what: 'callbacks from last year’s decks', types: ['Squeaky boards', 'Loose railings', 'Popped screws', 'Stain wearing off', 'Uneven stair treads', 'Gaps at the house wall', 'Wobbly posts'] }
  ];
  function paretoBuild(R) {
    var c = R.pick(PARETO), n = R.int(5, 7);
    var counts = R.sample(range(59).map(function (k) { return k + 2; }), n).sort(function (a, b) { return b - a; });
    var names = R.sample(c.types, n);
    var total = sum(counts), run = 0;
    var rp = counts.map(function (v) { run += v; return run / total * 100; });
    var j = 0; while (rp[j] < 80 - 1e-9) j++;
    return { c: c, names: names, counts: counts, total: total, rp: rp, j: j };
  }
  function paretoTable(x, shuffled, R) {
    var idx = shuffled ? R.shuffle(range(x.names.length)) : range(x.names.length);
    return U.table(['Type', 'Count'], idx.map(function (i) { return [esc(x.names[i]), String(x.counts[i])]; }), 'Tally from ' + x.c.co + ' (fictional)');
  }
  function paretoSorted(x) {
    var run = 0;
    /* The counts are in the question's table, so this table gives the running total and percent only (it fits a phone). */
    return U.table(['Type', 'Total so far', '% so far'], x.names.map(function (nm, i) { run += x.counts[i]; return [esc(nm), String(run), trim(x.rp[i], 1) + '%']; }), 'Running total and running percent, largest count first');
  }
  function paretoOrder(R, x) {
    var items = x.names.map(function (nm, i) { return nm + ' (' + x.counts[i] + ')'; }), fb = [];
    for (var k = 0; k + 1 < items.length; k++) fb.push({ pair: [k, k + 1], hint: q(x.names[k]) + ' has ' + x.counts[k] + ', more than ' + q(x.names[k + 1]) + ' with ' + x.counts[k + 1] + '. The bigger count goes first.' });
    fb.push({ pair: [0, items.length - 1], hint: 'A Pareto chart puts the tallest bar on the left. Start with the largest count, not the smallest.' });
    return {
      type: 'order',
      prompt: '<p>' + x.c.co + ' (fictional) tallied ' + x.c.what + '.</p>' + paretoTable(x, true, R) + '<p>Put the types in Pareto order, the way the bars go on the chart from left to right.</p>',
      legend: 'Pareto order, left to right. Use the arrow buttons to move a type up or down.',
      items: items,
      steps: [['Rule', 'Largest count first, smallest last.'], ['Order', items.join(', ')]],
      answerText: items.join(', then ') + '.',
      feedback: fb
    };
  }
  function paretoNumber(R, x) {
    var k = R.int(1, x.names.length - 2), run = sum(x.counts.slice(0, k + 1));
    return {
      type: 'number',
      prompt: '<p>' + x.c.co + ' (fictional) tallied ' + x.c.what + ' and sorted them largest first.</p>' + U.table(['Type', 'Count'], x.names.map(function (nm, i) { return [esc(nm), String(x.counts[i])]; })) +
        '<p>The total is ' + x.total + '. What is the <b>running percent</b> at ' + q(x.names[k]) + '? Round to one decimal place.</p>',
      answer: Number(trim(x.rp[k], 1).replace(/,/g, '')), dp: 1, tol: 0.1, unit: '%', units: ['%'],
      steps: [['Running total up to that type', x.counts.slice(0, k + 1).join(' + ') + ' = ' + run], ['Divide by the grand total, then times 100', run + ' ÷ ' + x.total + ' × 100 = ' + trim(x.rp[k], 1) + '%']],
      answerText: trim(x.rp[k], 1) + '% of all the problems are in the first ' + (k + 1) + ' types.',
      feedback: [{ value: Number(trim(x.counts[k] / x.total * 100, 1)), hint: 'That is the percent for ' + q(x.names[k]) + ' on its own. The running percent adds every type before it too.' },
        { value: run, hint: 'That is the running total of counts. Divide it by ' + x.total + ', then multiply by 100.' }]
    };
  }
  function paretoChoice(R, x) {
    var j = x.j, pool = range(x.names.length).filter(function (i) { return i !== j; });
    var near = pool.filter(function (i) { return Math.abs(i - j) === 1; }), far = pool.filter(function (i) { return Math.abs(i - j) > 1; });
    var pick = near.concat(R.sample(far, Math.max(0, 3 - near.length))).slice(0, 3);
    var opts = R.shuffle([j].concat(pick)), fb = [];
    opts.forEach(function (i, oi) {
      if (i === j) return;
      fb.push({ choice: oi, hint: i < j ? 'At ' + q(x.names[i]) + ' the running percent is ' + trim(x.rp[i], 1) + '%, still under 80. Keep adding types.' : 'The running percent already reached 80 at ' + q(x.names[j]) + ' (' + trim(x.rp[j], 1) + '%). Stop at the first type that reaches 80.' });
    });
    return {
      type: 'choice',
      prompt: '<p>' + x.c.co + ' (fictional) tallied ' + x.c.what + ' and sorted them largest first.</p>' + U.table(['Type', 'Count'], x.names.map(function (nm, i) { return [esc(nm), String(x.counts[i])]; })) +
        '<p>The crew will work first on the types that make up about 80 percent of the problems: every type up to and including the first one whose running percent reaches 80. Which type is the last one on that list?</p>',
      legend: 'Last type in the 80 percent group',
      options: opts.map(function (i) { return x.names[i]; }),
      answer: opts.indexOf(j),
      steps: [['Running percents', paretoSorted(x)], ['First to reach 80', x.names[j] + ' at ' + trim(x.rp[j], 1) + '%']],
      answerText: q(x.names[j]) + ': the first ' + (j + 1) + ' types make up ' + trim(x.rp[j], 1) + '% of the problems.',
      feedback: fb
    };
  }
  P.register({
    id: 'problem-solving-pareto',
    skill: 'problem-solving',
    title: 'Sort problems in a Pareto table',
    level: 2,
    levels: [2],
    forms: ['order', 'number', 'choice'],
    make: function (R, level, opts) {
      var form = (opts && opts.form) || R.pick(['order', 'number', 'choice']), x = paretoBuild(R);
      return form === 'order' ? paretoOrder(R, x) : form === 'number' ? paretoNumber(R, x) : paretoChoice(R, x);
    }
  });

  /* ---------------- ask why until you reach something you can fix (lesson 13 append) ---------------- */
  /* Each chain: the problem first, then each line is the direct cause of the line above it. The last line is a cause
     the crew or the company can change. side: a result of the problem, which is not a cause. */
  var WHYS = [
    { trade: 'millwright', co: 'a packing plant maintenance crew', links: ['The conveyor at the packing plant stopped for three hours on Tuesday.', 'The drive chain came off the sprocket.', 'The chain had stretched and was running loose.', 'Nobody had checked the chain tension in two months.', 'The tension check is not on the weekly maintenance sheet.', 'The sheet was written before this conveyor was installed and was never updated.'], side: 'The packing line ran overtime on Wednesday to catch up.' },
    { trade: 'millwright', co: 'a water plant maintenance crew', links: ['A new pump at the water plant failed after six weeks.', 'Its bearings overheated.', 'The pump and motor shafts were out of line.', 'The coupling was lined up with a straight edge instead of a dial indicator.', 'The dial indicator kit was away for repair that week.', 'The shop has one kit and no plan for when it is out.'], side: 'The plant had to rent a standby pump.' },
    { trade: 'carpentry', co: 'Riverbend Decks', links: ['The deck stairs failed the final inspection.', 'The steps were not all the same height.', 'The stringers were cut from a layout that was off on every step.', 'The layout was marked with a tape and pencil, not a framing square with stair gauges.', 'The stair gauges were missing from the job trailer.', 'Nobody checks a tool list when the trailer is restocked.'], side: 'The owner’s move-in date was pushed back a week.' },
    { trade: 'carpentry', co: 'Stonebridge Builders', links: ['Two rooms of subfloor squeaked at the walk-through.', 'The sheets in those rooms were not glued to the joists.', 'The glue ran out partway through the floor.', 'The spare tubes were left at the shop.', 'The crew loads the truck from memory each morning.', 'There is no loading list for subfloor days.'], side: 'The finish flooring crew had to be rebooked.' },
    { trade: 'fabrication', co: 'Northshore Pipe and Steel', links: ['Six handrail sections came back from site because they did not fit.', 'They were 20 mm too short.', 'They were cut to the length on an old drawing.', 'The shop was working from a printed copy that had since been revised.', 'The revised drawing went to the office email, not to the shop floor.', 'The company has no step for getting drawing changes to the shop.'], side: 'The general contractor held back part of the payment.' },
    { trade: 'fabrication', co: 'Coastline Steel Works', links: ['A batch of brackets failed the weld inspection.', 'The welds had small gas holes in them.', 'The shielding gas was not covering the weld.', 'A floor fan was blowing across the weld bench.', 'The fan was put there in a hot week to cool the welders.', 'The shop has no layout that keeps fans away from the weld benches.'], side: 'The brackets were shipped two days late.' },
    { trade: 'piping', co: 'Quorvale Mechanical', links: ['A threaded gas fitting bubbled during the leak test.', 'The thread sealant did not cover the threads all the way around.', 'The sealant in the can had dried and gone lumpy.', 'The can had been left open in the van for weeks.', 'Nobody checks the sealants when the van is restocked.', 'The van restock list does not include sealants or their dates.'], side: 'The gas fitter had to come back the next morning.' },
    { trade: 'piping', co: 'Quorvale Mechanical', links: ['Water backed up in a new floor drain.', 'The drain line had a low spot where water sat.', 'A hanger was missing, so the pipe sagged.', 'The hangers ran out before the run was done.', 'The take-off counted hangers for the old, shorter run.', 'Take-offs are not redone when the drawings change.'], side: 'The ceiling under the drain got a water stain.' },
    { trade: 'electrical', co: 'Tidewater Electric', links: ['The breaker for the kitchen counter keeps tripping.', 'The circuit is carrying more than it was planned for.', 'A second microwave and a kettle were plugged into it.', 'The owner did not know which outlets share a circuit.', 'The panel labels were never filled in at handover.', 'Labelling the panel is not on the close-out checklist.'], side: 'The owner phoned the office three times to complain.' },
    { trade: 'electrical', co: 'Tidewater Electric', links: ['The inspector failed the second-floor rough-in.', 'Several boxes had no bonding jumpers.', 'A new worker roughed in that floor alone.', 'He had not been shown how the company bonds boxes.', 'The lead hand was on another site that week.', 'New workers have no checklist or buddy when the lead hand is away.'], side: 'The insulation crew lost two days.' },
    { trade: 'drywall', co: 'Harbourline Interiors', links: ['The new ceiling cracked along the tape joints.', 'The tape lifted where the mud dried too fast.', 'The heaters ran on high the day after taping.', 'The site was being dried out to meet the paint date.', 'The paint date was set before taping finished late.', 'The schedule is not updated when one trade finishes late.'], side: 'The painter charged for a second visit.' },
    { trade: 'drywall', co: 'Harbourline Interiors', links: ['Three days were lost waiting for drywall on the third floor.', 'The boom truck could not reach the third-floor window.', 'A power line was in the way of the boom.', 'Nobody checked the unloading spot before the order went in.', 'The order was phoned in without a site plan.', 'The company’s order form does not ask where the truck will unload.'], side: 'The tapers were sent to another job.' }
  ];
  var BLAME = ['The apprentice was careless.', 'The new worker did not care about quality.', 'The lead hand should have known better.', 'Someone was not paying attention.', 'The crew was lazy that day.'];
  function noDot(s) { return String(s).replace(/\.$/, ''); }
  function whysOrder(R) {
    var c = R.pick(WHYS), items = c.links.slice(), fb = [];
    for (var k = 0; k + 1 < items.length; k++) fb.push({ pair: [k, k + 1], hint: 'Read those two lines from the bottom up with “so”: “' + noDot(items[k + 1]) + ', so ' + lc(noDot(items[k])) + '.” Each line answers why for the line above it.' });
    fb.push({ pair: [0, items.length - 1], hint: 'Start at the top with the problem people saw, then ask why. The cause you can fix comes last.' });
    return {
      type: 'order',
      prompt: '<p>' + cap(c.co) + ' (fictional) asked “What led to that?” until they reached something they could fix. Put the chain in order: the problem at the top, then each answer under the line it explains.</p>',
      legend: 'Problem first, root cause last. Use the arrow buttons to move a line up or down.',
      items: items,
      steps: items.map(function (t, i) { return [i === 0 ? 'Problem' : i === items.length - 1 ? 'Root cause (we can fix this)' : 'Why ' + i, t]; }).concat([['Read it back from the bottom', noDot(items[items.length - 1]) + ', so ' + lc(noDot(items[items.length - 2])) + ', and so on up to the problem.']]),
      answerText: 'From the problem down: ' + items.map(function (t, i) { return i ? lc(noDot(t)) : noDot(t); }).join(', because ') + '.',
      feedback: fb
    };
  }
  function whysOdd(R) {
    var c = R.pick(WHYS), blame = R.chance(0.6), odd = blame ? R.pick(BLAME) : c.side;
    var cards = R.shuffle(c.links.map(function (t, i) { return { t: t, i: i }; }).concat([{ t: odd, i: -1 }]));
    var ans = 0, fb = [];
    cards.forEach(function (x, k) {
      if (x.i < 0) { ans = k; return; }
      fb.push({ choice: k, hint: x.i === 0 ? q(x.t) + ' is the problem at the top of the chain.' : q(x.t) + ' answers why ' + lc(noDot(c.links[x.i - 1])) + ', so it belongs in the chain.' });
    });
    var why = blame ? 'A person’s mistake is a reason to ask why again, not a root cause. Ask what let it happen.' : 'It is a result of the problem, not a cause of it. It does not answer why for any line.';
    return {
      type: 'choice',
      prompt: '<p>' + cap(c.co) + ' (fictional) wrote these cards while asking why after a problem. One card does not belong in the chain.</p>',
      legend: 'Which card should be left out?',
      options: cards.map(function (x) { return x.t; }),
      answer: ans,
      steps: c.links.map(function (t, i) { return [i === 0 ? 'Problem' : 'Why ' + i, t]; }).concat([['Leave out', q(odd) + '. ' + why]]),
      answerText: 'Leave out ' + q(odd) + '. ' + why,
      feedback: fb
    };
  }
  P.register({
    id: 'problem-solving-five-whys-chain',
    skill: 'problem-solving',
    title: 'Put a why chain in order',
    level: 2,
    levels: [2],
    forms: ['order', 'choice'],
    make: function (R, level, opts) { return ((opts && opts.form) || R.pick(['order', 'order', 'choice'])) === 'choice' ? whysOdd(R) : whysOrder(R); }
  });

  var RS_B = ['Symptom (what people see)', 'Middle cause', 'Root cause the crew can fix'];
  P.register({
    id: 'problem-solving-root-or-symptom',
    skill: 'problem-solving',
    title: 'Symptom, middle cause or root cause',
    level: 1,
    levels: [1, 2],
    forms: ['classify'],
    make: function (R, level) {
      var c = R.pick(WHYS), n = c.links.length;
      var cards = c.links.map(function (t, i) {
        var b = i === 0 ? 0 : i === n - 1 ? 2 : 1;
        var no = {};
        if (b === 0) { no[2] = q(t) + ' is what people saw first. Calling it the root stops you too early: keep asking why.'; no[1] = q(t) + ' is the problem people saw. Nothing in the chain is above it.'; }
        if (b === 1) { no[0] = q(t) + ' explains why something happened, so it is a cause, not what people saw.'; no[2] = q(t) + ' still has a why behind it: ' + q(c.links[i + 1]) + '. Keep going.'; }
        if (b === 2) { no[0] = q(t) + ' is at the bottom of the chain, not what people saw first.'; no[1] = 'Nothing sits under ' + q(t) + ' in the chain, and the company can change it. That makes it the root.'; }
        return { t: t, b: b, no: no, why: b === 0 ? 'the problem people saw first' : b === 2 ? 'the last answer, and something the crew or company can change' : 'it explains the line above it and has a why of its own' };
      });
      if (level === 2) cards = R.shuffle(cards);
      return sortItem({
        prompt: '<p>' + cap(c.co) + ' (fictional) asked why until they reached something they could fix. ' + (level === 1 ? 'The lines are in chain order, top to bottom.' : 'The lines are mixed up.') + ' Sort each line.</p>',
        legend: 'Where does each line go?',
        buckets: RS_B, cards: cards
      });
    }
  });

  /* ---------------- what the problem costs (lesson 1 append) ---------------- */
  /* h: the hours lost each time, lowest and highest, for that kind of stop. */
  var PCOST = [
    { thing: 'The shop band saw blade breaks', who: 'fitters', fix: 'the blade is changed and the cut is restarted', h: [0.5, 1.5] },
    { thing: 'The site compressor trips its breaker', who: 'framers', fix: 'someone resets it and the nailers fill up again', h: [0.25, 0.75] },
    { thing: 'The forklift will not start on cold mornings', who: 'labourers', fix: 'it is boosted and warmed up', h: [0.5, 1.5] },
    { thing: 'The pipe threader’s chuck slips on large pipe', who: 'pipefitters', fix: 'the jaws are cleaned and reset', h: [0.25, 1] },
    { thing: 'The site gate key goes missing', who: 'crew members', fix: 'someone brings a spare from the office', h: [0.25, 1] },
    { thing: 'The scissor lift is not charged at start time', who: 'electricians', fix: 'it charges enough to work', h: [0.5, 2] }
  ];
  var PSTMT = [
    ['The shop band saw blade breaks twice a week.', 'Two fitters stand idle while the blade is changed.', 'About $1,440 a month in wages paid for no work.'],
    ['The site gate key goes missing most mornings.', 'The crew waits at the fence until a spare arrives.', 'Close to 10 crew-hours lost each month.'],
    ['Drywall deliveries come without a set time.', 'The boom truck waits on the street while the crew finishes other work.', 'Standby charges of $180 an hour on the truck.'],
    ['The pipe threader’s chuck slips on large pipe.', 'Threads come out ragged and have to be cut again.', 'Two lengths of pipe scrapped every week.'],
    ['The cold saw runs out of coolant by Thursday.', 'Cuts leave big burrs that must be ground off.', 'An extra blade a month and an hour a day of grinding.'],
    ['The lift charger cord does not reach the plug.', 'The lift is flat most mornings.', 'Two electricians lose an hour every morning.'],
    ['The stringer cut list has no rise or run on it.', 'The apprentice phones the lead hand for numbers on every stair.', 'Half an hour of two people’s time on each stair.'],
    ['The generator fuel can is often empty at start time.', 'Nobody can run a saw until someone drives for fuel.', 'Up to 45 minutes of a five-person crew each time.']
  ];
  var PC_B = ['The problem', 'What it causes', 'What it costs the job'];
  var PC_WHY = ['the thing that goes wrong, in plain words', 'what people can see happen because of it', 'the hours, money or material it uses up'];
  function pcostNumber(R) {
    /* No more than 10 hours lost a week for each worker: h × n stays at 10 or less. */
    var x = R.pick(PCOST), h = R.step(x.h[0], x.h[1], 0.25), n = R.int(2, Math.min(10, Math.floor(10 / h))), p = R.int(1, 4), r = R.step(45, 95, 5), w = R.int(4, 20);
    var cost = U.clean(h * n * p * r * w), hrs = U.clean(h * n * p * w);
    return {
      type: 'number',
      prompt: '<p>' + x.thing + ' about <b>' + n + ' times a week</b>. Each time, <b>' + p + ' ' + (p === 1 ? x.who.replace(/s$/, '') : x.who) + '</b> stop for <b>' + trim(h) + ' ' + U.plural(h, 'hour', 'hours') + '</b> while ' + x.fix + '. On this job, labour costs <b>' + cash(r) + ' an hour</b> for each worker.</p><p>What does the problem cost over <b>' + w + ' weeks</b>?</p>',
      answer: cost, dp: 2, tol: 1, unit: '$', units: ['$'],
      steps: [['Hours lost each week', trim(h) + ' h × ' + n + ' times × ' + p + ' ' + U.plural(p, 'worker', 'workers') + ' = ' + trim(h * n * p) + ' h'],
        ['Hours lost over ' + w + ' weeks', trim(h * n * p) + ' × ' + w + ' = ' + trim(hrs) + ' h'],
        ['Cost (multiply, BEDMAS)', trim(hrs) + ' × ' + cash(r) + ' = ' + cash(cost)]],
      answerText: cash(cost) + ' over ' + w + ' weeks (' + trim(hrs) + ' worker-hours).',
      feedback: [{ value: U.clean(h * n * r * w), hint: 'Count every worker who stops: multiply by ' + p + ' too.' },
        { value: U.clean(h + n + p + r + w), hint: 'These numbers are multiplied, not added. Hours each time × times a week × workers × rate × weeks.' },
        { value: U.clean(h * p * r * w), hint: trim(h) + ' ' + U.plural(h, 'hour', 'hours') + ' is the time lost each time it happens, not each week. Multiply by ' + n + ' times a week too.' },
        { value: U.clean(h * n * p * r), hint: 'That is the cost for one week. Multiply by ' + w + ' weeks.' }]
    };
  }
  function pcostSort(R) {
    var sets = R.sample(PSTMT, 2), cards = [];
    sets.forEach(function (s) { s.forEach(function (t, b) { cards.push({ t: t, b: b, why: PC_WHY[b] }); }); });
    return sortItem({
      prompt: '<p>A good problem statement has three parts: the problem, what it causes that people can see, and what that costs the job. These pieces come from two problem statements on fictional jobs. Sort each piece.</p>',
      legend: 'Which part is each piece?',
      buckets: PC_B, cards: R.shuffle(cards),
      post: [['Then', 'The crew agrees the full statement before anyone suggests a fix.']]
    });
  }
  P.register({
    id: 'problem-solving-problem-cost',
    skill: 'problem-solving',
    title: 'Say what a problem costs',
    level: 2,
    levels: [2],
    forms: ['number', 'classify'],
    make: function (R, level, opts) { return ((opts && opts.form) || R.pick(['number', 'number', 'classify'])) === 'classify' ? pcostSort(R) : pcostNumber(R); }
  });

  /* ---------------- rate how it could fail (lesson 5 append) ---------------- */
  var FAILS = [
    { m: 'a water pump', modes: ['The shaft seal starts leaking', 'A bearing wears out', 'The impeller clogs with debris', 'The coupling insert cracks', 'The motor overheats', 'The suction line draws in air'] },
    { m: 'a plant conveyor', modes: ['The belt tracks off to one side', 'The drive chain stretches', 'An idler roller seizes', 'The belt splice tears', 'The gearbox runs low on oil', 'The pull-cord stop switch sticks'] },
    { m: 'a shop air compressor', modes: ['The tank drain valve sticks closed', 'The drive belt glazes and slips', 'The pressure switch fails', 'The intake filter clogs', 'The safety valve sticks', 'The oil level runs low'] }
  ];
  function failBuild(R) {
    for (var t = 0; t < 200; t++) {
      var x = R.pick(FAILS), n = R.int(3, 4);
      var modes = R.sample(x.modes, n).map(function (nm) { var b = R.int(1, 10), o = R.int(1, 10), s = R.int(1, 10); return { nm: nm, b: b, o: o, s: s, p: b * o * s }; });
      var ps = modes.map(function (m) { return m.p; });
      if (new Set(ps).size !== ps.length) continue;
      return { x: x, modes: modes };
    }
    return null;
  }
  function failTable(f) {
    return U.table(['Way it could fail', 'How bad (1 to 10)', 'How often (1 to 10)', 'How hard to spot (1 to 10)'], f.modes.map(function (m) { return [m.nm, String(m.b), String(m.o), String(m.s)]; }), '10 is the worst on every scale. For hard to spot, 10 means you will not see it coming.');
  }
  function failNumber(R) {
    var f = failBuild(R), m = R.pick(f.modes);
    return {
      type: 'number',
      prompt: '<p>A maintenance crew is rating ' + f.x.m + ' before it fails.</p>' + failTable(f) + '<p>Work out the priority number for ' + q(m.nm) + '.</p>',
      answer: m.p, dp: 0, tol: 0,
      steps: [['Priority = how bad × how often × how hard to spot', m.b + ' × ' + m.o + ' × ' + m.s + ' = ' + m.p]],
      answerText: 'The priority number for ' + q(m.nm) + ' is ' + m.p + '.',
      feedback: [{ value: m.b + m.o + m.s, hint: 'Multiply the three ratings, do not add them.' },
        { value: m.b * m.o * (11 - m.s), hint: 'For how hard to spot, 10 means hardest to spot, which is worse. Use the rating as it is, do not flip it.' },
        { value: m.b * m.o, hint: 'Use all three ratings. How hard it is to spot matters too.' }]
    };
  }
  function failOrder(R) {
    var f = failBuild(R), ms = f.modes.slice().sort(function (a, b) { return b.p - a.p; }), fb = [];
    var items = ms.map(function (m) { return m.nm; });
    for (var k = 0; k + 1 < ms.length; k++) fb.push({ pair: [k, k + 1], hint: q(ms[k].nm) + ' scores ' + ms[k].b + ' × ' + ms[k].o + ' × ' + ms[k].s + ' = ' + ms[k].p + ', more than ' + ms[k + 1].p + ' for ' + q(ms[k + 1].nm) + '. Multiply all three ratings, then put the biggest first.' });
    return {
      type: 'order',
      prompt: '<p>A maintenance crew is rating ' + f.x.m + ' before it fails.</p>' + failTable(f) + '<p>Put the ways it could fail in the order the crew should inspect them, highest priority number first.</p>',
      legend: 'Inspect first to last. Use the arrow buttons to move a line up or down.',
      items: items,
      steps: ms.map(function (m) { return [m.nm, m.b + ' × ' + m.o + ' × ' + m.s + ' = ' + m.p]; }),
      answerText: ms.map(function (m) { return m.nm + ' (' + m.p + ')'; }).join(', then ') + '.',
      feedback: fb
    };
  }
  P.register({
    id: 'problem-solving-failure-priority',
    skill: 'problem-solving',
    title: 'Rate how a machine could fail',
    level: 3,
    levels: [3],
    forms: ['number', 'order'],
    make: function (R, level, opts) { return ((opts && opts.form) || R.pick(['number', 'order'])) === 'order' ? failOrder(R) : failNumber(R); }
  });

  /* ---------------- job stages (lesson 7 append) ---------------- */
  var STAGE_B = ['Start', 'Plan', 'Do', 'Check', 'Close'];
  var STAGE_WHY = ['it settles what the job is, why it is needed or who pays, before any planning', 'it decides how, when or with what, before the work starts', 'it is the hands-on work itself', 'it compares the work with the plan or the drawing to catch problems', 'it wraps the job up: handover, paperwork, returns or lessons'];
  var STAGES = [
    ['Meet the owner to find out what deck they want and why', 'Get the signed contract and deposit for the deck', 'Confirm who pays for the handrail: the owner or the general contractor', 'Get the work order for the pump change from the plant manager', 'Agree with the client on what is in and out of the job', 'Find out who will sign off the handrail for the client', 'Find out why the pump needs changing and how soon', 'Get the owner’s go-ahead to price the deck'],
    ['Write the WBS for the deck', 'Book the concrete truck for the footing pour', 'Order the steel pipe for the handrail', 'Write the lockout steps for the pump change', 'Make the cut list for the stair stringers', 'Book the crane to set the new pump', 'Set the dates for fabrication and install', 'Decide where the old pump will be set down'],
    ['Pour the pier footings', 'Weld the handrail sections', 'Lock out and drain the old pump', 'Fasten the deck boards', 'Set the new pump on its base', 'Install the handrail on site', 'Hang the joists', 'Line up the new pump and motor'],
    ['Measure the stair rise before the inspector comes', 'Check the handrail height against the drawing', 'Run the new pump and read the vibration', 'Compare the hours used with the estimate after week one', 'Walk the deck to find deficiencies before handover', 'Check each weld against the drawing before priming', 'Pressure-test the new pump piping', 'Look over the footing holes before calling for inspection'],
    ['Hand the deck over to the owner with the care sheet', 'Send the final invoice for the handrail', 'Return the rented rigging', 'File the pump change records and the new pump manual', 'Write down what the crew would do differently next time', 'Get the general contractor’s sign-off on the handrail', 'Remove the locks and hand the pump back to operations', 'Clear the site and haul away the offcuts']
  ];
  P.register({
    id: 'problem-solving-job-stage-sort',
    skill: 'problem-solving',
    title: 'Sort job activities by stage',
    level: 1,
    levels: [1],
    forms: ['classify'],
    make: function (R) {
      var pool = [];
      STAGES.forEach(function (l, b) { l.forEach(function (t) { pool.push({ t: t, b: b, why: STAGE_WHY[b] }); }); });
      var cards = [];
      STAGE_B.forEach(function (_, b) { cards.push(R.pick(pool.filter(function (c) { return c.b === b; }))); });
      cards = cards.concat(R.sample(pool.filter(function (c) { return cards.indexOf(c) < 0; }), 5));
      return sortItem({
        prompt: '<p>Every job moves through five stages: <b>start</b> (what and why, who pays), <b>plan</b>, <b>do</b>, <b>check</b> and <b>close</b>. These activities come from a deck, a steel handrail and a pump change (all fictional). Put each one in its stage.</p>',
        legend: 'Which stage is each activity in?',
        buckets: STAGE_B, cards: R.shuffle(cards)
      });
    }
  });

  /* ---------------- how much to plan up front (lesson 7 append) ---------------- */
  var PA_B = ['Plan it all up front', 'Open up and look first', 'Plan the next two weeks, then re-plan', 'Show a sample first', 'Build one, check it, then the rest'];
  var PA_WHY = ['the what and the how are both clear, so the whole job can be planned now',
    'the how is hidden behind something you can open, so a small look comes before the plan',
    'the later work depends on decisions or conditions that only come week by week, so plan the next two weeks in detail and re-plan as each week comes closer',
    'the client is not sure what they want, so a sample settles the what before the plan',
    'the same unit is built many times, so the first one is checked before the rest are planned and built'];
  var PA = [
    ['A detached garage from stamped drawings the owner has signed', 'A 10-section handrail from approved shop drawings', 'Roughing in a washroom in a new house still at framing, with approved drawings', 'Replacing a pump with the same model on the same base', 'A garden shed from a kit design the company has built before'],
    ['Moving a wall in a 1920s house where nobody knows what is inside it', 'Fixing a sagging floor in an old store when the joists cannot be seen', 'Rewiring an old house where the wiring is hidden behind plaster', 'Finding a leak somewhere under a tiled bathroom floor', 'Replacing rotten deck framing when only the boards can be seen'],
    ['A school renovation done over the summer while the owner releases rooms a few at a time', 'A long pipeline job where the engineer issues the next section of drawings every two weeks', 'A shoreline walkway where tides and weather change the work every week', 'A tenant fit-out where the tenant keeps adding rooms as leases are signed', 'A plant shutdown where the operators set the next work window each Friday'],
    ['A custom railing for a client who cannot decide on a style', 'Kitchen cabinets for an owner who is unsure of the colour and the handles', 'A feature wall for a café owner who says “I will know it when I see it”', 'A gate for a strata council that cannot agree on a look', 'A cedar fence where the owner has not chosen a stain colour'],
    ['40 identical decks in a new townhouse complex', '24 identical steel stair stringers for an apartment building', '12 washrooms that are all the same in a new motel', '30 identical handrail sections for a parkade', '16 identical balcony railings on a new building']
  ];
  P.register({
    id: 'problem-solving-plan-or-adapt',
    skill: 'problem-solving',
    title: 'How much to plan up front',
    level: 2,
    levels: [2, 3],
    forms: ['classify'],
    make: function (R, level) {
      var pool = [];
      PA.forEach(function (l, b) { l.forEach(function (t) { pool.push({ t: t, b: b, why: PA_WHY[b] }); }); });
      var bs = level === 2 ? [0, 1, 3, 4].concat(R.sample([0, 1, 3, 4], 2)) : range(5).concat([R.int(0, 4)]);
      var cards = [];
      bs.forEach(function (b) { cards.push(R.pick(pool.filter(function (c) { return c.b === b && cards.indexOf(c) < 0; }))); });
      var buckets = level === 2 ? [0, 1, 3, 4] : range(5);
      cards = R.shuffle(cards).map(function (c) {
        var no = {};
        if (c.b === 1) no[buckets.indexOf(0)] = q(c.t) + ': nobody knows what is behind it yet. Find out before you lock the plan.';
        if (c.b === 0) buckets.forEach(function (bb, k) { if (bb !== 0) no[k] = q(c.t) + ': the drawings or the model already say what and how, so the whole job can be planned now.'; });
        return { t: c.t, b: buckets.indexOf(c.b), why: c.why, no: no };
      });
      return sortItem({
        prompt: '<p>Some jobs can be planned all at once and some cannot. For each job, choose how much to plan up front.</p>',
        legend: 'How should each job be planned?',
        buckets: buckets.map(function (b) { return PA_B[b]; }), cards: cards
      });
    }
  });

  /* ---------------- which link can you change (lesson 10 append) ---------------- */
  var DEP_B = ['Required by the work', 'Our choice', 'Set by someone outside the crew'];
  var DEP_WHY = ['the work itself sets this order, so no amount of planning changes it', 'the crew usually works this way, but it could be done another way', 'a person outside the crew sets this one, so it takes a phone call before it can change'];
  var DEPS = [
    ['Concrete cures before the forms come off', 'Footings are poured before the posts go on', 'Drywall mud dries before it is sanded', 'Walls are framed before the roof trusses go on', 'Pipe is cut before it is threaded', 'Primer dries before the top coat goes on', 'Joists are hung before the deck boards go down', 'A weld cools before it is ground', 'The pump base is levelled before the pump is set on it', 'Holes are dug before the footings are poured'],
    ['We usually paint the walls before the trim goes on', 'We frame the bedrooms before the kitchen', 'We weld every section before we prime any', 'We finish the north deck before starting the south one', 'We rough in the upstairs before the main floor', 'We hang all the upper cabinets before any lowers', 'We cut every stair stringer before any treads', 'We tile the shower before the bathroom floor', 'We set all the fence posts before hanging any gate', 'We grind all the brackets before drilling any'],
    ['The inspector signs off the framing before the drywall goes up', 'The general contractor approves the shop drawings before steel is cut', 'The utility disconnects the power before the panel change', 'The city issues the permit before digging starts', 'The owner picks the tile before the tiler is booked', 'The engineer approves the beam size before it is ordered', 'The plant manager sets the shutdown window before the pump change', 'The strata council approves the stain colour before staining', 'The gas company marks its lines before the trench is dug', 'The general contractor gives access to the stairwell before install']
  ];
  function depPool() { var p = []; DEPS.forEach(function (l, b) { l.forEach(function (t) { p.push({ t: t, b: b, why: DEP_WHY[b] }); }); }); return p; }
  function depSort(R) {
    var pool = depPool(), cards = [];
    [0, 1, 2].forEach(function (b) { cards = cards.concat(R.sample(pool.filter(function (c) { return c.b === b; }), 2)); });
    cards = cards.concat(R.sample(pool.filter(function (c) { return cards.indexOf(c) < 0; }), 2));
    cards = R.shuffle(cards).map(function (c) {
      var no = {};
      if (c.b === 0) no[1] = q(c.t) + ': the work itself sets this one. A cure or a dry time cannot be overlapped by planning.';
      if (c.b === 2) no[1] = q(c.t) + ': someone outside the crew sets this one. The crew cannot change it without a phone call first.';
      return { t: c.t, b: c.b, why: c.why, no: no };
    });
    return sortItem({
      prompt: '<p>Before you resequence or overlap work on a late job, sort each link. Only the crew’s own choices are easy to change.</p>',
      legend: 'What kind of link is each one?',
      buckets: DEP_B, cards: cards
    });
  }
  function depPickOne(R) {
    var pool = depPool(), mine = R.pick(pool.filter(function (c) { return c.b === 1; }));
    var others = R.sample(pool.filter(function (c) { return c.b === 0; }), R.int(1, 2));
    others = others.concat(R.sample(pool.filter(function (c) { return c.b === 2; }), 3 - others.length));
    var opts = R.shuffle([mine].concat(others)), fb = [];
    opts.forEach(function (c, i) {
      if (c === mine) return;
      fb.push({ choice: i, hint: c.b === 0 ? q(c.t) + ': the work itself sets this one. You cannot overlap a cure or a dry time to save a day.' : q(c.t) + ': someone outside the crew sets this one. Changing it takes a phone call first, so it is not the easy link.' });
    });
    return {
      type: 'choice',
      prompt: '<p>A job is one day behind. The lead hand wants to change one link in the plan to win the day back, without asking anyone outside the crew.</p>',
      legend: 'Which link can the crew change on its own?',
      options: opts.map(function (c) { return c.t; }),
      answer: opts.indexOf(mine),
      steps: opts.map(function (c) { return [c.t, DEP_B[c.b] + ': ' + c.why + '.']; }),
      answerText: q(mine.t) + ' is the crew’s own choice, so it is the easy link to change.',
      feedback: fb
    };
  }
  P.register({
    id: 'problem-solving-dependency-type',
    skill: 'problem-solving',
    title: 'Which link can you change?',
    level: 2,
    levels: [2],
    forms: ['classify', 'choice'],
    make: function (R, level, opts) { return ((opts && opts.form) || R.pick(['classify', 'classify', 'choice'])) === 'choice' ? depPickOne(R) : depSort(R); }
  });

  /* ---------------- risk response, level 3 forms added in 2026-11 (lesson 12 append) ---------------- */
  /* Escalate: the lead hand may spend up to a limit on a risk response. Over the limit, the risk is handed up and the
     superintendent owns it. Each card: the risk, what the crew wants to do (t: 0 avoid, 1 reduce, 2 share, 3 accept),
     the cost range of that decision, and the likelihood and impact on lesson 12's 1 to 3 scale. */
  var ESC = [
    { r: 'The crane may not be able to set the trusses past the power line on the north side.', d: 'Switch to a smaller crane set up on the south side, away from the line.', t: 0, c: [600, 2400], L: 2, I: 3 },
    { r: 'Pouring the garage slab in a cold snap could crack it.', d: 'Pour the slab in April, after the frost season, and pay the plant’s fee for changing the order.', t: 0, c: [300, 1800], L: 2, I: 3 },
    { r: 'Cutting the handrail steel from the old drawings could give wrong lengths.', d: 'Pay a surveyor to measure the stair before any steel is cut.', t: 0, c: [400, 1600], L: 3, I: 2 },
    { r: 'The lumber yard is busy, so the framing package may arrive late.', d: 'Order the lumber two weeks early and pay the yard to store it.', t: 1, c: [200, 1400], L: 2, I: 2, early: true },
    { r: 'Rain may soak the subfloor before the roof is on.', d: 'Rent a set of heavy tarps and cover the floor every evening.', t: 1, c: [300, 1800], L: 3, I: 2 },
    { r: 'The concrete pump could break down in the middle of the pour.', d: 'Book a standby pump for the morning of the pour.', t: 1, c: [600, 2600], L: 1, I: 3 },
    { r: 'The steel supplier may deliver the beams late.', d: 'Pay a little more to a supplier that agrees in writing to a date, with a discount for each late day.', t: 2, c: [300, 2000], L: 2, I: 3 },
    { r: 'The crew could damage the client’s new floors while installing cabinets.', d: 'Buy insurance that pays for damage to the client’s property.', t: 2, c: [200, 1200], L: 2, I: 2 },
    { r: 'The excavation could hit rock the crew cannot break.', d: 'Hire an excavator on a fixed price that includes breaking any rock.', t: 2, c: [800, 3000], L: 2, I: 3 },
    { r: 'A taper may be away this month, which would slow the taping.', d: 'Keep the plan. If the taper is away, pay the other taper to work Saturday.', t: 3, c: [200, 900], L: 2, I: 1 },
    { r: 'The gravel truck could be an hour late, so the crew waits.', d: 'Change nothing. If the truck is late, pay the crew to sort and stack material while they wait.', t: 3, c: [100, 600], L: 2, I: 1 },
    { r: 'The inspector may ask for more photos of the vapour barrier.', d: 'Keep the plan. If the inspector asks, the lead hand takes the photos that day.', t: 3, c: [100, 400], L: 1, I: 1 }
  ];
  var RESP5 = RESP.concat(['Escalate']);
  function riskEscalate(R) {
    var x = R.pick(ESC), lims = [500, 1000, 1500, 2000], L, cost, lim;
    /* About 45 in 100 items are escalations, by cost, by score or both. The rest stay inside both lines. */
    var byScore = x.I >= 2, byCost = x.c[1] > 500, esc = (byScore || byCost) && R.chance(0.45);
    if (esc && byCost && (!byScore || R.chance(0.6))) {
      cost = R.step(Math.max(x.c[0], 550), x.c[1], 50);
      lim = R.pick(lims.filter(function (l) { return cost > l; }));
      L = R.int(1, 3);
    } else if (esc) {
      L = R.int(Math.ceil(6 / x.I), 3);
      cost = R.step(x.c[0], x.c[1], 50);
      lim = R.pick(lims);
    } else {
      L = R.int(1, Math.min(3, Math.floor(5 / x.I)));
      cost = R.step(x.c[0], Math.min(x.c[1], 2000), 50);
      lim = R.pick(lims.filter(function (l) { return cost <= l; }));
    }
    var S = L * x.I, over = cost > lim, high = S >= 6, ans = over || high ? 4 : x.t, fb = [];
    var why = over ? 'This costs ' + cash(cost) + ', which is over the lead hand’s ' + cash(lim) + ' limit.' : '';
    if (high) why += (why ? ' It also scores ' : 'This risk scores ') + S + ', and any risk that scores 6 or more goes to the superintendent the day it is found.';
    RESP5.forEach(function (_, w) {
      if (w === ans) return;
      var h;
      if (ans === 4) h = why + ' Whatever the response, it is not the lead hand’s call: escalate it and name who owns it now.';
      else if (w === 4) h = cash(cost) + ' is inside the lead hand’s ' + cash(lim) + ' limit and the score of ' + S + ' is under 6, so the lead hand can act. Name the response the crew chose.';
      else if (w === 2 && x.t === 1) h = 'Sharing moves who pays if it happens. Reducing makes it less likely. Here the crew acts to make it less likely.';
      else h = WHY_NOT[w][x.t];
      fb.push({ choice: w, hint: h });
      if (w === 3 && high) fb.push({ choice: w, hint: 'A high risk is never just accepted and watched. This one scores ' + S + ', so it goes up the same day.' });
    });
    return {
      type: 'choice', level: 3,
      prompt: '<p>The rules on this job (the fictional company’s job data): the lead hand may spend up to <b>' + cash(lim) + '</b> on a risk response without asking, and <b>any risk that scores 6 or more goes to the superintendent the day it is found</b>. A risk over either line is <b>escalated</b>: handed up to the superintendent, who then owns it.</p>' +
        '<p><b>Risk:</b> ' + x.r + ' Likelihood ' + L + ', impact ' + x.I + ', score ' + S + '.</p><p><b>What the crew wants to do:</b> ' + x.d + ' It would cost about ' + cash(cost) + '.</p>',
      legend: 'What happens with this risk?',
      options: RESP5.slice(),
      answer: ans,
      steps: [['Check the score', L + ' × ' + x.I + ' = ' + S + (high ? ', which is 6 or more.' : ', which is under 6.')], ['Check the cost', cash(cost) + (over ? ' is more than ' : ' is not more than ') + cash(lim) + '.'],
        ans === 4 ? ['Escalate', 'Hand it up to the superintendent the day it is found, and write the new owner in the register.'] : [RESP[x.t], 'The lead hand can approve it. To ' + RESP[x.t].toLowerCase() + ' a risk is to ' + DEF[x.t] + '.']],
      answerText: ans === 4 ? 'Escalate. ' + why + ' The superintendent decides and owns it now.' : RESP[x.t] + '. The score is under 6 and the cost is inside the limit, so the lead hand goes ahead with a plan meant to ' + DEF[x.t].split(' (')[0] + '.',
      feedback: fb
    };
  }
  /* Opportunities: risks that would help the job. t: 0 make sure it happens, 1 make it more likely or bigger, 2 team up, 3 take it if it comes. */
  var OPP = ['Make sure it happens', 'Make it more likely or bigger', 'Team up', 'Take it if it comes'];
  var OPP_DEF = ['change the plan so the good thing is certain', 'act now so the good thing is more likely or bigger', 'work with someone better placed to capture it, by agreement', 'do nothing ahead of time, but be ready to use it if it comes'];
  var OPP_DID = ['changes the plan so the good thing is sure to happen', 'acts now to make the good thing more likely or bigger, but it is still not certain', 'works with someone else, by agreement, to capture it', 'does nothing ahead of time and is just ready to use it'];
  var OPPS = [
    { r: 'The lumber yard gives 8 percent off if the whole framing order is in by Friday.', d: 'The lead hand finishes the take-off Thursday and sends the full order that day.', t: 0 },
    { r: 'The city waives the second inspection fee if both inspections are done in one visit.', d: 'Ask the city to inspect both items in one visit, and have both ready the day before.', t: 0 },
    { r: 'The rental shop gives one free day on a lift booked for two full weeks before the end of the month.', d: 'Book the lift for the full two weeks before the month ends, since the ceiling work needs it that long anyway.', t: 0 },
    { r: 'A full bundle of decking costs less per board than loose boards.', d: 'Buy a full bundle for this deck and the next one, since both contracts are signed.', t: 0 },
    { r: 'A dry week could let the footing pour go two days early.', d: 'Have the forms and rebar ready by Tuesday, so the crew can pour on the first dry day.', t: 1 },
    { r: 'The client may add a second deck if they like the first.', d: 'Send the client photos at each stage, and a price for the second deck before the first is done.', t: 1 },
    { r: 'The gas supplier may move the shop to a lower price list if it buys more this quarter.', d: 'Move next quarter’s gas order up, so the shop reaches the level sooner.', t: 1 },
    { r: 'The framing could finish a week early if the roof trusses arrive early.', d: 'Send the signed truss drawings back the same day and ask the truss plant to build this order first.', t: 1 },
    { r: 'A large steel order gets a much lower price, but the shop needs only half of it.', d: 'Split the order with another fabrication shop under a written agreement, so both get the low price.', t: 2 },
    { r: 'The pump maker gives free training if ten people sign up, but the crew has only four.', d: 'Join with two other maintenance crews in town, so the class fills and everyone trains free.', t: 2 },
    { r: 'A full-day crane booking costs less per lift than three short bookings.', d: 'Share a full-day crane with the roofing subcontractor on the same site and split the cost by agreement.', t: 2 },
    { r: 'A full roll-off bin costs less per load than two half bins, but this job fills only half of one.', d: 'Share one bin with the drywall contractor on the same site, under a written split of the cost.', t: 2 },
    { r: 'The concrete plant sometimes sells leftover concrete cheap at the end of the day.', d: 'Change nothing. If the plant calls with leftover concrete, use it for the shed pad.', t: 3 },
    { r: 'The tile shop may have extra tile from a cancelled order.', d: 'Keep the plan. If the shop calls, buy the extra tile for the next bathroom.', t: 3 },
    { r: 'The inspector may be nearby and able to come a day early.', d: 'Keep the schedule. If the inspector calls, be ready to show the work a day early.', t: 3 },
    { r: 'The client may decide to have the whole house repainted, not just the new room.', d: 'Keep the plan. If the client asks, price the extra rooms that week.', t: 3 }
  ];
  function riskOpportunity(R) {
    var x = R.pick(OPPS), opts = OPP.concat(['Reduce']), fb = [];
    opts.forEach(function (_, w) {
      if (w === x.t) return;
      fb.push({ choice: w, hint: w === 4 ? 'This is a good risk. For good risks, make it more likely or bigger, do not reduce it.' : OPP[w] + ' means to ' + OPP_DEF[w] + '. Here the crew ' + OPP_DID[x.t] + '.' });
    });
    return {
      type: 'choice', level: 3,
      prompt: '<p>An <b>opportunity</b> is a risk that would help the job. Name the response the crew chose.</p><p><b>Opportunity:</b> ' + x.r + '</p><p><b>What the crew decides:</b> ' + x.d + '</p>',
      legend: 'Which response is this?',
      options: opts,
      answer: x.t,
      steps: [['What the decision does', 'The crew ' + OPP_DID[x.t] + '.'], [OPP[x.t], 'To respond this way is to ' + OPP_DEF[x.t] + '.']],
      answerText: OPP[x.t] + '. The crew ' + OPP_DID[x.t] + '.',
      feedback: fb
    };
  }

  /* ---------------- threat, opportunity, issue or fact (lesson 12 append) ---------------- */
  var TO_B = ['Threat (might happen, would hurt)', 'Opportunity (might happen, would help)', 'Issue (already happened)', 'Fact (certain, plan for it)'];
  var TO_WHY = ['it might happen and it would hurt the job', 'it might happen and it would help the job', 'it already happened, so it needs action now', 'it will happen for sure, so plan for it'];
  var TO = [
    ['The steel delivery might be a week late.', 'The crane could be booked by another job on lift day.', 'Rain may delay the footing pour.', 'The inspector might ask for changes to the stair.', 'The new apprentice may not have his required ticket by Monday.', 'Lumber prices could go up before we order.', 'The new pump may not fit the old base.', 'The client might change the tile after it is ordered.', 'A wall may hide rot that needs repair.', 'The boom truck might not reach the third floor.'],
    ['A dry week could let the pour go early.', 'The yard may give a discount if the order is in by Friday.', 'The client might add a second deck.', 'The inspector may be able to come a day early.', 'The supplier might have leftover tile at half price.', 'A second crew could free up next week to help.', 'The new nailer may speed up the decking.', 'The city might waive the second inspection fee.', 'The neighbour may want a matching fence built at the same time.', 'Steel prices could drop before we order.'],
    ['The inspector failed the framing this morning.', 'Two sheets of plywood arrived cracked.', 'The concrete truck broke down on the way yesterday.', 'The client changed the paint colour last week.', 'The compressor quit at noon.', 'The steel arrived 20 mm short.', 'Two stringers were cut too short on Tuesday.', 'The permit ran out last Friday.', 'The crane did not show up today.', 'Water got into the panel overnight.'],
    ['Monday next week is a statutory holiday.', 'On this job, deliveries are not allowed from 8 to 9 a.m. on school days.', 'The plant shutdown is set for 6 a.m. Saturday.', 'In late November the sun sets before 4:30 p.m.', 'The road to the site has a posted 10-tonne weight limit.', 'The price on the signed lumber quote holds for 30 days.', 'The building is occupied, so on this job work stops at 5 p.m. every day.', 'The only welder’s approved holiday is the last week of the job.', 'The forms stay on for seven days on this job’s pour plan.', 'The owner is away for the whole month the job runs.']
  ];
  P.register({
    id: 'problem-solving-threat-or-opportunity',
    skill: 'problem-solving',
    title: 'Threat, opportunity, issue or fact',
    level: 1,
    levels: [1, 2],
    forms: ['classify'],
    make: function (R, level) {
      /* Level 1: threat, opportunity and issue, two cards each. Level 2 adds the fact bucket. */
      var pool = [], nb = level === 1 ? 3 : 4;
      TO.forEach(function (l, b) { l.forEach(function (t) { pool.push({ t: t, b: b, why: TO_WHY[b] }); }); });
      var cards = [];
      range(nb).forEach(function (b) { cards = cards.concat(R.sample(pool.filter(function (c) { return c.b === b; }), 2)); });
      cards = R.shuffle(cards).map(function (c) {
        var no = {};
        if (c.b === 2) no[0] = q(c.t) + ': it already happened, so it is an issue, not a risk.';
        if (c.b === 3) no[0] = q(c.t) + ': it will happen for sure, so it is a fact to plan for, not a risk.';
        if (c.b === 1) no[0] = q(c.t) + ': it is uncertain, but it would help the job. That makes it an opportunity.';
        if (c.b === 0) no[1] = q(c.t) + ': if it happens, it hurts the job. That makes it a threat.';
        return { t: c.t, b: c.b, why: c.why, no: no };
      });
      return sortItem({
        prompt: '<p>A lead hand is sorting this week’s notes for the risk register and the issue log. Sort each note.</p>',
        legend: 'What is each note?',
        buckets: TO_B.slice(0, nb), cards: cards,
        post: [['Where they go', 'Threats and opportunities go in the risk register. Issues go in the issue log.' + (nb === 4 ? ' Facts go straight into the plan.' : '')]]
      });
    }
  });

  /* ---------------- score and rank risks (lesson 12 append) ---------------- */
  var RCARDS = ['The lumber delivery is late', 'Rain delays the footing pour', 'The footing inspection fails', 'A framer is off sick', 'Wrong joist hangers are sent', 'The crane is booked by another job', 'The steel arrives late', 'The rails do not fit the stair', 'The stairwell is not ready on install day', 'The only welder is off sick', 'The primer is the wrong colour', 'The pump does not fit the old base', 'The shutdown window is cut short', 'A seal kit is missing from the parts order', 'The client changes the tile', 'The tile arrives cracked', 'The plumber’s pressure test fails', 'The boom truck cannot reach the floor', 'The permit is late', 'The concrete pump breaks down', 'A wall hides rot', 'The power cannot be shut off for a full day', 'The drywall crew runs behind', 'The paint does not cure in the cold', 'The scissor lift breaks down', 'Copper prices jump', 'The owner pays late', 'The surveyor cannot come this week', 'The gate key goes missing', 'The forklift will not start'];
  function bandOf(S, five) { return five ? (S >= 15 ? 2 : S >= 5 ? 1 : 0) : (S >= 6 ? 2 : S >= 3 ? 1 : 0); }
  var BANDS = ['Low', 'Medium', 'High'];
  function scaleNote(five) {
    return five ? 'On this job’s 1 to 5 scale (fictional company rule): score 1 to 4 is low, 5 to 12 is medium, 15 or more is high.' : 'On the 1 to 3 scale from lesson 12: score 1 or 2 is low, 3 or 4 is medium, 6 or 9 is high.';
  }
  function rsCards(R, n, five) {
    var hi = five ? 5 : 3;
    for (var t = 0; t < 300; t++) {
      var cs = R.sample(RCARDS, n).map(function (nm) { var L = R.int(1, hi), I = R.int(1, hi); return { nm: nm, L: L, I: I, S: L * I, d: R.int(1, 30) }; });
      var keyOf = function (c) { return c.S + '|' + c.d + '|' + c.I; };
      if (new Set(cs.map(keyOf)).size !== cs.length) continue;
      return cs;
    }
    return null;
  }
  function rsNumber(R, five) {
    var c = rsCards(R, 1, five)[0];
    return {
      type: 'number',
      prompt: '<p><b>Risk:</b> ' + c.nm + '. Likelihood ' + c.L + ', impact ' + c.I + ' (both on a 1 to ' + (five ? 5 : 3) + ' scale).</p><p>What is the risk score?</p>',
      answer: c.S, dp: 0, tol: 0,
      steps: [['Risk score = likelihood × impact', c.L + ' × ' + c.I + ' = ' + c.S]],
      answerText: 'The score is ' + c.L + ' × ' + c.I + ' = ' + c.S + '.',
      feedback: [{ value: c.L + c.I, hint: 'Multiply, do not add: likelihood × impact.' }]
    };
  }
  function rsBand(R, five) {
    var c = rsCards(R, 1, five)[0], b = bandOf(c.S, five), fb = [];
    [0, 1, 2].forEach(function (w) {
      if (w === b) return;
      fb.push({ choice: w, hint: !five && c.S === 4 && w === 2 ? '4 is medium on this scale. High starts at 6.' : 'The score is ' + c.L + ' × ' + c.I + ' = ' + c.S + '. ' + scaleNote(five) });
    });
    return {
      type: 'choice',
      prompt: '<p><b>Risk:</b> ' + c.nm + '. Likelihood ' + c.L + ', impact ' + c.I + '.</p><p>' + scaleNote(five) + '</p>',
      legend: 'Is this risk low, medium or high?',
      options: BANDS.slice(), answer: b,
      steps: [['Score', c.L + ' × ' + c.I + ' = ' + c.S], ['Band', BANDS[b]]],
      answerText: BANDS[b] + '. The score is ' + c.S + '.',
      feedback: fb
    };
  }
  function rsOrder(R, five, level) {
    var n = level === 1 ? 4 : R.int(4, 6), cs = rsCards(R, n, five);
    var srt = cs.slice().sort(function (a, b) { return b.S - a.S || a.d - b.d || b.I - a.I; }), fb = [];
    for (var k = 0; k + 1 < srt.length; k++) {
      var a = srt[k], b = srt[k + 1];
      fb.push({ pair: [k, k + 1], hint: a.S !== b.S ? q(a.nm) + ' scores ' + a.S + ', more than ' + b.S + ' for ' + q(b.nm) + '. Highest score first.' :
        a.d !== b.d ? q(a.nm) + ' and ' + q(b.nm) + ' both score ' + a.S + '. ' + q(a.nm) + ' could hit in ' + a.d + ' ' + U.plural(a.d, 'day', 'days') + ', sooner than ' + b.d + '. Deal first with the risk that could hit soonest.' :
          q(a.nm) + ' and ' + q(b.nm) + ' tie on score and days. ' + q(a.nm) + ' has the higher impact, so it goes first.' });
    }
    fb.push({ pair: [0, srt.length - 1], hint: 'Rank from the highest score down, not from the lowest up.' });
    return {
      type: 'order',
      prompt: '<p>Rank these risks for the planning meeting. Highest score first. If two risks tie, the one that could hit soonest goes first. If they still tie, the higher impact goes first.</p>' +
        U.table(['Risk', 'Likeli&shy;hood', 'Impact', 'Days'], R.shuffle(cs).map(function (c) { return [c.nm, String(c.L), String(c.I), String(c.d)]; }), 'Days: how many days until the risk could happen'),
      legend: 'Highest priority first. Use the arrow buttons to move a risk up or down.',
      items: srt.map(function (c) { return c.nm; }),
      steps: srt.map(function (c) { return [c.nm, c.L + ' × ' + c.I + ' = ' + c.S + ', could hit in ' + c.d + ' ' + U.plural(c.d, 'day', 'days')]; }),
      answerText: srt.map(function (c) { return c.nm + ' (' + c.S + ')'; }).join(', then ') + '.',
      feedback: fb
    };
  }
  P.register({
    id: 'problem-solving-risk-score-rank',
    skill: 'problem-solving',
    title: 'Score and rank job risks',
    level: 1,
    levels: [1, 2, 3],
    forms: ['number', 'choice', 'order'],
    make: function (R, level, opts) {
      var form = (opts && opts.form) || (level === 1 ? R.pick(['number', 'choice']) : R.pick(['number', 'choice', 'order', 'order'])), five = level === 3;
      var it = form === 'number' ? rsNumber(R, five) : form === 'choice' ? rsBand(R, five) : rsOrder(R, five, level);
      /* A score or a band on the 1 to 3 scale is the same item at levels 1 and 2, so it says level 1. */
      if (form !== 'order' && !five) it.level = 1;
      return it;
    }
  });

  /* ---------------- keep the register alive (lesson 17) ---------------- */
  var UPD_B = ['Close it (can no longer happen)', 'Move it to the issue log (it happened)', 'Raise the score', 'Lower the score', 'No change'];
  var UPD_WHY = ['the work is done or the date has passed, so it can no longer happen', 'it happened, so it is now an issue that needs action', 'its warning sign showed up, so it is more likely or more serious now', 'something this week made it less likely or less serious', 'nothing in this week’s log is about it'];
  /* Each risk: its name, its score on lesson 12's 1 to 3 scale (so it can still go up or down), one log line for each of
     close, issue, raise and lower, and two lists that keep one week's log true to itself:
     imp: for each of the four log lines, the risks it also settles. Footings poured, framing under way or a crew sent to
     install all mean earlier risks can no longer happen, so those risks are left out of that week's cards.
     st: what each of the four log lines says about the job. Two lines whose words are in one clash pair cannot both
     be in the same week's log. */
  var REG = {
    deck: { co: 'Riverbend Decks', job: 'backyard deck',
      clash: [['pourTried', 'failedInsp'], ['pourTried', 'notInspected'], ['poured', 'failedInsp'], ['poured', 'notInspected'],
        ['framing', 'noLumber'], ['framing', 'notPoured'], ['framing', 'notInspected'], ['framing', 'failedInsp']],
      risks: [
        { r: 'Rain delays the footing pour', s: 6, e: ['The footings were poured on Monday afternoon in dry weather.', 'Heavy rain on Tuesday stopped the footing pour.', 'The forecast now shows rain every day this week.', 'The forecast changed to dry for the whole week.'],
          imp: [['The footing inspection fails'], ['The footing inspection fails'], [], []], st: [['poured'], ['pourTried', 'notPoured'], ['notPoured'], ['notPoured']] },
        { r: 'The lumber delivery is late', s: 4, e: ['The lumber arrived on Wednesday as booked.', 'The booked delivery day came and went with no lumber.', 'The yard says its trucks are short of drivers this week.', 'The yard confirmed the delivery time by email.'],
          imp: [[], [], [], []], st: [['lumber'], ['noLumber'], ['noLumber'], ['noLumber']] },
        { r: 'The footing inspection fails', s: 3, e: ['The inspector passed the footing holes on Monday morning.', 'The inspector failed two holes for soft soil.', 'The crew found soft soil at the bottom of one hole.', 'The crew checked every hole for depth and firm soil.'],
          imp: [[], [], [], []], st: [['inspected'], ['failedInsp'], ['notInspected'], ['notInspected']] },
        { r: 'A framer is off sick and framing slows', s: 2, e: ['The framing was finished on Friday.', 'One framer called in sick on Wednesday, and framing slowed.', 'A flu is going around the crew.', 'A worker from the other site is free all week as backup.'],
          imp: [['The lumber delivery is late', 'Wrong joist hangers are sent', 'Rain delays the footing pour', 'The footing inspection fails'], ['The lumber delivery is late', 'Rain delays the footing pour', 'The footing inspection fails'], [], []], st: [['framed'], ['framing'], [], []] },
        { r: 'Wrong joist hangers are sent', s: 2, e: ['The hangers arrived and match the order.', 'The hangers arrived in the wrong size.', 'The supplier says it is out of the usual hanger and may substitute.', 'The supplier sent a photo of the packed hangers matching the order.'],
          imp: [[], [], [], []], st: [['hangers'], ['hangersWrong'], ['noHangers'], ['noHangers']] },
        { r: 'The owner changes the railing style', s: 4, e: ['The railings were installed and the owner signed off.', 'The owner asked today for glass panels instead of balusters.', 'The owner sent photos of glass railings and asked about prices.', 'The owner confirmed in writing that the baluster style is final.'],
          imp: [['Rain delays the footing pour', 'The lumber delivery is late', 'The footing inspection fails', 'A framer is off sick and framing slows', 'Wrong joist hangers are sent'], [], [], []], st: [['railsDone'], [], [], []] }
      ] },
    rail: { co: 'Northshore Pipe and Steel', job: 'stair handrail',
      clash: [['noSteel', 'welded'], ['noSteel', 'welding'], ['noSteel', 'primed'], ['noSteel', 'priming'], ['noSteel', 'installing'],
        ['noSteel', 'blockedDry'], ['noSteel', 'blockedLock'], ['installing', 'blockedDry'], ['installing', 'blockedLock'],
        ['installing', 'stairNotReady'], ['installing', 'welding'], ['installing', 'priming'], ['welding', 'primed'],
        ['blockedDry', 'blockedLock']],
      risks: [
        { r: 'The rails do not fit the stair', s: 6, e: ['All ten rails were installed and passed the check.', 'Two rails were 20 mm short at install.', 'The general contractor says the stair was built differently from the drawing.', 'The stair was measured on site and the drawings were updated.'],
          imp: [['The steel comes late', 'The stairwell is not ready on install day', 'The only certified welder is off sick', 'The primer is the wrong colour', 'The stairwell is locked on install day'], ['The steel comes late', 'The stairwell is not ready on install day', 'The only certified welder is off sick', 'The primer is the wrong colour', 'The stairwell is locked on install day'], [], []], st: [['installed'], ['installing'], [], []] },
        { r: 'The steel comes late', s: 6, e: ['The steel was delivered on Monday.', 'The promised delivery date passed and no steel came.', 'The supplier says the mill is behind.', 'The supplier confirmed a ship date in writing.'],
          imp: [[], [], [], []], st: [['steel'], ['noSteel'], ['noSteel'], ['noSteel']] },
        { r: 'The stairwell is not ready on install day', s: 4, e: ['The stairwell drywall was finished and checked on Wednesday.', 'The install crew arrived and the stairwell was not finished.', 'The drywall crew is a week behind on the floor below.', 'The general contractor added a second taper to the stairwell.'],
          imp: [[], ['The steel comes late', 'The only certified welder is off sick', 'The primer is the wrong colour'], [], []], st: [['stairReady'], ['blockedDry'], ['stairNotReady'], ['stairNotReady']] },
        { r: 'The only certified welder is off sick', s: 2, e: ['All the welding was finished on Tuesday.', 'The welder is home sick today and welding has stopped.', 'The welder says he feels a cold coming on.', 'A second welder passed the company weld test this week.'],
          imp: [['The steel comes late'], ['The steel comes late'], [], []], st: [['welded'], ['welding'], [], []] },
        { r: 'The primer is the wrong colour', s: 2, e: ['The primed rails were approved by the general contractor.', 'The primer came in grey, not red, and four rails are already primed.', 'The paint shop says it may have to substitute the colour.', 'The paint shop confirmed the red primer is in stock and set aside for this job.'],
          imp: [['The steel comes late', 'The only certified welder is off sick'], ['The steel comes late'], [], []], st: [['primed'], ['priming'], [], []] },
        { r: 'The stairwell is locked on install day', s: 3, e: ['The handrail install was finished on Thursday.', 'The stairwell was locked when the crew arrived to install.', 'The general contractor says another trade needs the stairwell that week.', 'The general contractor booked the stairwell for us in writing.'],
          imp: [['The rails do not fit the stair', 'The steel comes late', 'The stairwell is not ready on install day', 'The only certified welder is off sick', 'The primer is the wrong colour'], ['The steel comes late', 'The only certified welder is off sick', 'The primer is the wrong colour'], [], []], st: [['installed'], ['blockedLock'], [], []] }
      ] }
  };
  /* Draw the risks and their tags for one week. A log line drops the risks it also settles, unless they are tagged close
     too. A week whose log lines clash, or that ends up too short, is drawn again. */
  function regWeek(R, job, level) {
    var lo = level === 2 ? 4 : 5;
    for (var t = 0; t < 500; t++) {
      var rs = R.sample(job.risks, level === 2 ? R.int(4, 5) : R.int(5, 6));
      var tags = rs.map(function () { return R.int(0, 4); });
      var gone = {};
      rs.forEach(function (x, i) { if (tags[i] < 4) x.imp[tags[i]].forEach(function (nm) { gone[nm] = true; }); });
      var keep = rs.map(function (x, i) { return !gone[x.r] || tags[i] === 0; });
      rs = rs.filter(function (_, i) { return keep[i]; });
      tags = tags.filter(function (_, i) { return keep[i]; });
      if (rs.length < lo || tags.every(function (g) { return g === 4; })) continue;
      var said = [];
      rs.forEach(function (x, i) { if (tags[i] < 4) said = said.concat(x.st[tags[i]]); });
      if (job.clash.some(function (c) { return said.indexOf(c[0]) >= 0 && said.indexOf(c[1]) >= 0; })) continue;
      return { rs: rs, tags: tags };
    }
    return null;
  }
  P.register({
    id: 'problem-solving-risk-register-update',
    skill: 'problem-solving',
    title: 'Update the risk register for the week',
    level: 2,
    levels: [2, 3],
    forms: ['classify'],
    make: function (R, level) {
      var job = REG[R.pick(['deck', 'rail'])], wk = regWeek(R, job, level), rs = wk.rs, tags = wk.tags;
      var log = [];
      var cards = rs.map(function (x, i) {
        var b = tags[i], ev = b < 4 ? x.e[b] : null;
        if (ev) log.push(ev);
        var no = {};
        if (b === 1) [0, 2, 3, 4].forEach(function (w) { no[w] = q(ev) + ': it already happened, so it is not a risk any more. Move it to the issue log and act on it now.'; });
        if (b === 0) no[4] = q(ev) + ': the work is done, so this risk can no longer happen. Close it.';
        if (b === 2) no[4] = q(ev) + ': that is its warning sign. Raise the score.';
        if (b === 4) [0, 1, 2, 3].forEach(function (w) { no[w] = 'Nothing in this week’s log is about ' + q(lc(x.r)) + ', so it stays as it is.'; });
        return { t: x.r + ' (score ' + x.s + ')', b: b, why: UPD_WHY[b] + (ev ? ' (' + q(ev) + ')' : ''), no: no };
      });
      return sortItem({
        prompt: '<p>' + job.co + ' (fictional) checks the risk register for the ' + job.job + ' at every planning meeting. Here is this week’s log:</p><ul>' + R.shuffle(log).map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul><p>Decide what happens to each risk in the register.</p>',
        legend: 'What happens to each risk?',
        buckets: UPD_B, cards: cards
      });
    }
  });

  /* ---------------- find risks with the prompt card (lesson 17) ---------------- */
  var CAT_B = ['Site and weather', 'People and crew', 'Material and delivery', 'Tools and equipment', 'Drawings and specs', 'Permits and inspections', 'Client and money'];
  var CAT = [
    [['The lot slopes, so the downhill footings may need to go deeper than drawn.', 'slopes'], ['A week of rain could turn the backyard into mud.', 'rain'], ['The lot has no flat spot for the crew’s job trailer.', 'no flat spot for the trailer'], ['Frost could get into the footing holes overnight.', 'frost'], ['The neighbour’s tree roots may be in the way of a post hole.', 'tree roots'], ['The only way in is a narrow side yard.', 'narrow side yard']],
    [['The lead hand is booked on another job the second week.', 'lead hand'], ['The two apprentices have never built stairs.', 'apprentices'], ['A labourer may leave for a higher-paying job.', 'labourer'], ['The crew is short one person on Fridays.', 'short one person'], ['Only one worker knows the deck layout method.', 'only one worker'], ['The crew has worked six days a week for a month and is tired.', 'tired']],
    [['The lumber yard may send wet boards.', 'lumber yard'], ['The composite decking has a three-week lead time.', 'lead time'], ['The joist hangers may come in the wrong size.', 'joist hangers'], ['The yard may send the decking in two loads a day apart.', 'two loads'], ['The concrete plant may run short of ready-mix in the busy season.', 'ready-mix'], ['The screws for the hidden clips are back-ordered.', 'back-ordered']],
    [['The rented auger may break on rocky ground.', 'auger'], ['The mitre saw blade is getting dull.', 'saw blade'], ['The compressor trips its breaker on cold mornings.', 'compressor'], ['The laser level has not been checked this year.', 'laser level'], ['There is only one impact driver for three framers.', 'impact driver'], ['The truck’s ladder rack is loose.', 'ladder rack']],
    [['Two drawings show different beam sizes for the same span.', 'two drawings'], ['The spec does not say which stain colour to use.', 'spec'], ['Two pages of the plans show different stair widths.', 'plans'], ['The railing detail is missing from the drawing set.', 'railing detail'], ['The joist spacing on the drawing does not match the decking maker’s instructions.', 'joist spacing on the drawing'], ['The crew’s copy of the drawing is an old revision.', 'old revision']],
    [['The building permit may not be issued before the start date.', 'building permit'], ['The inspector may not come the day the holes are dug.', 'inspector'], ['The city may ask for an engineer’s letter for the tall posts.', 'the city may ask'], ['The final inspection could be booked weeks out.', 'final inspection'], ['The footing inspection may fail if the holes are not deep enough.', 'footing inspection'], ['The permit card may not be posted when the inspector arrives.', 'permit card']],
    [['The owner may change the railing style halfway through.', 'owner may change'], ['The owner may pay the second instalment late.', 'pay'], ['The quote did not include the stairs the owner now wants.', 'quote'], ['The owner is away and cannot answer questions for two weeks.', 'owner is away'], ['The deposit has not been paid yet.', 'deposit'], ['The owner wants the deck done before a family event.', 'owner wants']]
  ];
  P.register({
    id: 'problem-solving-risk-category-sort',
    skill: 'problem-solving',
    title: 'Sort risks with the prompt card',
    level: 1,
    levels: [1, 2],
    forms: ['classify'],
    make: function (R, level) {
      /* Level 1: four of the seven categories, two risks each. Level 2: all seven categories, eight risks. */
      var bs = level === 1 ? R.sample(range(7), 4).sort(function (a, b) { return a - b; }) : range(7), pool = [];
      CAT.forEach(function (l, b) { if (bs.indexOf(b) >= 0) l.forEach(function (c) { pool.push({ t: c[0], b: b, clue: c[1] }); }); });
      var picked = level === 1 ? bs.reduce(function (a, b) { return a.concat(R.sample(pool.filter(function (c) { return c.b === b; }), 2)); }, []) : R.sample(pool, 8);
      var cards = R.shuffle(picked).map(function (c) { return { t: c.t, b: bs.indexOf(c.b), why: '“' + c.clue + '” points to ' + lc(CAT_B[c.b]) }; });
      return sortItem({
        prompt: '<p>Riverbend Decks (fictional) is about to build a deck on a sloped lot. The crew used the seven-category prompt card to find risks. Put each risk under its category on the card.' + (level === 1 ? ' Only four of the seven categories are used here.' : '') + '</p>',
        legend: 'Which category is each risk?',
        buckets: bs.map(function (b) { return CAT_B[b]; }), cards: cards
      });
    }
  });

  /* ---------------- from assumption to risk (lesson 17) ---------------- */
  var AS_B = ['Log as a risk', 'Note only', 'Fact'];
  var ASSUME = [
    [{ a: 'The lumber truck can turn into the lane.', c: 'Nobody has checked. The lane is narrow with a pole at the corner. If the truck cannot turn in, the load is carried in by hand.', f: ['Because the lane is narrow with a pole at the corner', 'the lumber truck may not be able to turn in', 'which would mean carrying the whole load in by hand'] },
      { a: 'The soil at footing depth is firm.', c: 'No test hole has been dug, and the lot was filled years ago. Soft soil means deeper holes and a failed inspection.', f: ['Because the lot was filled years ago', 'the footing holes may hit soft soil', 'which would mean deeper holes and a failed inspection'] },
      { a: 'The old house wall can carry the deck ledger.', c: 'Nobody has opened the siding on the 70-year-old house. A rotten rim joist would stop the ledger going on.', f: ['Because the 70-year-old wall has not been opened', 'the rim joist may be rotten', 'which would stop the ledger going on until the wall is repaired'] },
      { g: 'steel', a: 'The steel will arrive on Monday.', c: 'The supplier has not confirmed and was three days late last month. The welders have nothing else to do that week.', f: ['Because the supplier has not confirmed and was late last month', 'the steel may arrive late', 'which would leave the welders with no work'] },
      { a: 'The stairwell drywall will be done before install day.', c: 'The drywall crew is behind on the floor below. If it is not done, the install crew is sent home.', f: ['Because the drywall crew is behind on the floor below', 'the stairwell may not be finished on install day', 'which would send the install crew home'] },
      { g: 'pump', a: 'The old pump base is level.', c: 'Nobody has put a level on it, and the floor around it is cracked. A base out of level means the new pump cannot be lined up.', f: ['Because the floor around the old base is cracked', 'the base may be out of level', 'which would stop the new pump being lined up'] },
      { g: 'power', a: 'The power can be off for the whole day of the panel change.', c: 'The tenant upstairs works from home and has not been asked. If they say no, the work is split over two days.', f: ['Because the tenant upstairs has not been asked', 'the power may not be allowed off for a full day', 'which would split the panel change over two days'] },
      { g: 'crane', a: 'The crane can set up on the street.', c: 'No street-use permit has been applied for. Without one, the lift cannot happen on the booked day.', f: ['Because no street-use permit has been applied for', 'the crane may not be allowed on the street', 'which would cancel the lift on the booked day'] },
      { g: 'stain', a: 'The owner will choose the stain by next week.', c: 'The owner has changed their mind twice, and the stain must be ordered ten days ahead.', f: ['Because the owner has changed their mind twice', 'the stain choice may come late', 'which would hold up the finish coat'] },
      { g: 'ticket', a: 'The apprentice’s required ticket will be renewed in time.', c: 'This month’s course is full. Without the ticket the apprentice cannot work on the roof.', f: ['Because this month’s course is full', 'the apprentice’s ticket may not be renewed in time', 'which would keep the apprentice off the roof'] }],
    [{ a: 'The lunch trailer will go on the north side.', c: 'It could end up on the south side, and that would change nothing for the job.' },
      { a: 'The crew will park on Elm Street.', c: 'If Elm Street is full, there is a lot one block away with plenty of room.' },
      { a: 'The scrap bin will be swapped on Thursday.', c: 'If it is swapped Friday instead, the bin is only half full, so there is room.' },
      { a: 'The owner will want the old deck boards kept.', c: 'If not, they go in the bin already on site. Either way there is no cost.' },
      { a: 'The supplier will send its blue truck.', c: 'Any of its trucks fits the lane, so it does not matter which one comes.' },
      { a: 'The primer will come in 4-litre cans.', c: 'If it comes in 20-litre pails instead, the painter just pours it off.' },
      { a: 'The general contractor’s office will be in the trailer.', c: 'If it moves into the building, the crew still signs in at the gate as usual.' },
      { a: 'The inspector will be the same one as last time.', c: 'Any inspector checks against the same rules, so it changes nothing.' },
      { a: 'The owner will be home on install day.', c: 'The crew has the gate code and the layout is signed off, so nobody needs to be home.' },
      { a: 'The toolbox talk will be held in the garage.', c: 'If the garage is full, the talk is held on the driveway. Either spot works.' }],
    [{ a: 'The concrete is booked for 7 a.m. Tuesday.', c: 'The plant sent a written confirmation yesterday.' },
      { a: 'The lot is 15 m wide.', c: 'The surveyor’s certificate shows it.' },
      { a: 'The stair has 12 risers.', c: 'The lead hand counted them on site this morning.' },
      { a: 'The building permit has been issued.', c: 'The permit card is posted at the front of the lot.' },
      { g: 'steel', a: 'The steel shipped on Friday.', c: 'The supplier emailed the shipping notice with a tracking number.' },
      { g: 'pump', a: 'The new pump fits the old bolt pattern.', c: 'The millwright measured the bolt holes, and the maker confirmed the pattern in writing.' },
      { g: 'stain', a: 'The client chose the cedar stain.', c: 'The client signed the colour sheet on Monday.' },
      { g: 'power', a: 'The tenant agreed to a full-day power shutdown.', c: 'The property manager sent the tenant’s written OK.' },
      { g: 'ticket', a: 'The apprentice has the required ticket.', c: 'The ticket card was checked and copied into the site file.' },
      { g: 'crane', a: 'The street-use permit for the crane is approved.', c: 'The approved permit is in the truck.' }]
  ];
  function asCard(x) { return x.a + ' What we know: ' + x.c; }
  function asSort(R) {
    /* Two cards about the same thing (g) would contradict each other, so only one of them is used. */
    var cards = [], used = {};
    [0, 1, 2].forEach(function (b) {
      R.shuffle(ASSUME[b]).filter(function (x) { if (x.g && used[x.g]) return false; return true; }).slice(0, 2).forEach(function (x) { if (x.g) used[x.g] = true; cards.push({ x: x, b: b }); });
    });
    cards = R.shuffle(cards).map(function (k) {
      var x = k.x, no = {};
      if (k.b === 0) { no[1] = q(x.a) + ': it could be wrong, and it would hurt the job if it is. Two yes answers put it on the register as a risk.'; no[2] = q(x.a) + ': nobody has confirmed it, so it is not a fact yet.'; }
      if (k.b === 1) { no[0] = q(x.a) + ': it could be wrong, but it would not hurt the job if it is. Note it, but it does not need a register line.'; no[2] = q(x.a) + ': nobody has confirmed it. It is a harmless guess, not a fact.'; }
      if (k.b === 2) { no[0] = q(x.a) + ': the context says it is already confirmed. A confirmed fact is not a risk.'; no[1] = q(x.a) + ': it has been confirmed, so it is a fact for the plan.'; }
      return { t: asCard(x), b: k.b, why: k.b === 0 ? 'it could be wrong and it would hurt the job' : k.b === 1 ? 'it could be wrong, but it would not hurt the job' : 'it is already confirmed', no: no };
    });
    return sortItem({
      prompt: '<p>Ask two questions of each line in the assumption log. Could this be wrong? Would it hurt the job if it is? Two yes answers mean it goes on the risk register. If it is already confirmed, it is a fact.</p>',
      legend: 'What happens to each assumption?',
      buckets: AS_B, cards: cards
    });
  }
  function asOrder(R) {
    var x = R.pick(ASSUME[0]);
    return {
      type: 'order',
      prompt: '<p>This assumption could be wrong, and it would hurt the job: ' + asCard(x) + '</p><p>Put the three parts in order to write it as a risk: <b>because</b> (cause), <b>may</b> (event), <b>which would</b> (effect).</p>',
      legend: 'Cause, event, effect. Use the arrow buttons to move a part up or down.',
      items: x.f.slice(),
      steps: [['Cause', x.f[0]], ['Event', x.f[1]], ['Effect', x.f[2]], ['Risk', x.f[0] + ', ' + x.f[1] + ', ' + x.f[2] + '.']],
      answerText: x.f[0] + ', ' + x.f[1] + ', ' + x.f[2] + '.',
      feedback: [{ pair: [0, 1], hint: 'The cause, starting with “Because”, comes first. The event, with “may”, comes after it.' },
        { pair: [1, 2], hint: 'The event, with “may”, comes before the effect, with “which would”.' },
        { pair: [0, 2], hint: 'The effect, with “which would”, goes last, not first.' }]
    };
  }
  P.register({
    id: 'problem-solving-assumption-to-risk',
    skill: 'problem-solving',
    title: 'Turn assumptions into risks',
    level: 2,
    levels: [2],
    forms: ['classify', 'order'],
    make: function (R, level, opts) { return ((opts && opts.form) || R.pick(['classify', 'classify', 'order'])) === 'order' ? asOrder(R) : asSort(R); }
  });

  /* ---------------- residual and secondary risk (lesson 17) ---------------- */
  var RS2_B = ['Residual (what is left of the same risk)', 'Secondary (a new risk the fix created)', 'Gone (the fix took care of it)'];
  /* Each pair: the risk, the response, two residual lines, two secondary lines and one gone line. */
  var RESID = [
    { r: 'The footing pour slips because of rain.', d: 'Reduce: book the pour for the driest day and keep tarps on site.', res: ['The pour may still slip a day if the forecast is wrong.', 'A sudden shower during the pour could still mark the surface.'], sec: ['Wet tarps around the forms are a slip hazard for the finishers.', 'Moving the pour day at short notice may bring a fee from the plant.'], gone: 'Booking the pour for a day the forecast already shows as wet.' },
    { r: 'Rain soaks the subfloor before the roof is on.', d: 'Reduce: cover the subfloor with tarps every evening.', res: ['Rain during the work day can still wet the sheets before the tarps go on.', 'A strong wind could lift a tarp overnight and let water in.'], sec: ['Wet tarps on the floor are a slip hazard in the morning.', 'Folding and storing the tarps adds half an hour to every day.'], gone: 'Overnight dew settling on bare sheets.' },
    { r: 'The lumber delivery is late and framing waits.', d: 'Reduce: order a week early and confirm by phone.', res: ['The yard could still send the truck late on the day.', 'The yard could still run short of one size and send it a day later.'], sec: ['Lumber that arrives a week early has to be stored and covered on a tight lot.', 'Boards sitting on site for a week may warp in the sun.'], gone: 'Finding out on delivery day that the order was never placed.' },
    { r: 'Handrail sections built from the old drawings do not fit.', d: 'Avoid: measure the stair on site before any steel is cut.', res: ['A mistake in the site measurements could still give a wrong length.', 'Another trade could still change the stair after it is measured.'], sec: ['Waiting for the site measurements pushes the start of fabrication back two days.', 'The fitter who measures is away from the shop for half a day.'], gone: 'Rails cut to numbers from an out-of-date drawing.' },
    { r: 'The concrete pump breaks down in the middle of the pour.', d: 'Reduce: book a standby pump for the morning of the pour.', res: ['Both pumps could have trouble on the same morning.', 'Switching to the standby pump still stops the pour for a short time.'], sec: ['The standby pump takes the only spot for the second concrete truck.', 'The standby pump is charged for even if it is never used.'], gone: 'A long wait for a pump to come from across town after a breakdown.' },
    { r: 'The excavation hits rock the crew cannot break.', d: 'Share: hire an excavator on a fixed price that includes any rock.', res: ['Rock could still slow the dig by a day or two.', 'The dig could still stop while the rock breaker is brought in.'], sec: ['A disagreement over what counts as rock could come up with the excavator.', 'The rock breaker’s noise could bring complaints from the neighbours.'], gone: 'The company paying for rock breaking out of its own pocket.' },
    { r: 'Tools are stolen from the site overnight.', d: 'Reduce: lock the tools in a job box chained to a post.', res: ['A determined thief could still cut the chain.', 'Tools left out at lunch could still go missing.'], sec: ['Locking and unlocking the box adds time at the start and end of each day.', 'If the only key is lost, nobody can get their tools.'], gone: 'Tools left lying on the ground overnight.' },
    { r: 'The only certified welder is off sick and welding stops.', d: 'Reduce: send a second welder to pass the company weld test.', res: ['Both welders could be off on the same day.', 'If one welder is sick for weeks, the other could still fall behind on the welding.'], sec: ['The second welder is off the shop floor on test day.', 'If the second welder fails the test, a retest has to be paid for.'], gone: 'All the welding depending on one person.' },
    { r: 'The crew damages the client’s new floors while installing cabinets.', d: 'Share: buy insurance that covers damage to the client’s property.', res: ['A scratch can still happen and upset the client.', 'Fixing a damaged floor could still delay the handover.'], sec: ['A claim could raise next year’s insurance price.', 'The crew might take less care because the insurance will pay.'], gone: 'The company paying the full repair bill itself.' },
    { r: 'Frost gets into fresh concrete for the front steps.', d: 'Reduce: pour on site under insulated blankets with a heater until the concrete has cured.', res: ['A heater could run out of fuel overnight and let frost in.', 'Frost could still get in at an edge the blankets do not cover.'], sec: ['A fuel-burning heater adds a fire and carbon monoxide hazard on site.', 'Blankets and a heater add a rental cost each day.'], gone: 'Fresh concrete left open to frost overnight.' },
    { r: 'The client changes the paint colour after the walls are done.', d: 'Accept: if the client asks, do one more coat and bill it as an extra.', res: ['The client may still ask for a change.', 'An extra coat would still add a day to the job.'], sec: ['The client may argue about paying for the extra.', 'Paint for the extra coat may not be in stock that week.'], gone: 'The company paying for the extra coat itself.' },
    { r: 'The rented scissor lift breaks down and stops the ceiling work.', d: 'Share: the rental agreement makes the rental company replace a broken lift within four hours.', res: ['Work could still stop for up to four hours.', 'A second breakdown the same week could still stop work again.'], sec: ['The agreement with the fast-replacement clause costs more each week.', 'The replacement lift may be a model the crew has not used.'], gone: 'Waiting days for a repair with no lift on site.' },
    { r: 'Apprentices cut the stair stringers wrong and waste lumber.', d: 'Reduce: the lead hand cuts and checks one stringer as a pattern.', res: ['A traced line could still be cut on the wrong side.', 'A crooked board could still give a stringer that does not match.'], sec: ['The lead hand is off the framing for an hour to make the pattern.', 'If the pattern has a mistake, every stringer copies it.'], gone: 'Each apprentice working out the rise and run on their own.' },
    { r: 'Copper prices jump before the job’s wire is bought.', d: 'Share: the wholesaler holds today’s price in writing for 60 days.', res: ['If the job runs past 60 days, the price could still jump.', 'Extra wire needed later could still cost more.'], sec: ['The company must buy from this wholesaler even if another has a better deal.', 'A deposit may be needed to hold the price.'], gone: 'A price jump on the wire ordered in the next 60 days.' },
    { r: 'Insulators crush the gas line in the attic.', d: 'Reduce: mark the line’s route on the attic joists and screw a protective plate over it where people walk.', res: ['An insulator could still step on a part of the line the plates do not cover.', 'Insulation blown over the marks could hide the route before the last trade is in.'], sec: ['The plates and marking add half a day of labour.', 'A screw for a plate could nick the line if it is set carelessly.'], gone: 'Insulators walking the attic with no idea where the line runs.' }
  ];
  P.register({
    id: 'problem-solving-residual-secondary',
    skill: 'problem-solving',
    title: 'Residual, secondary or gone',
    level: 3,
    levels: [3],
    forms: ['classify'],
    make: function (R) {
      var x = R.pick(RESID), risk = noDot(x.r);
      var cards = x.res.map(function (t) { return { t: t, b: 0 }; }).concat(x.sec.map(function (t) { return { t: t, b: 1 }; })).concat([{ t: x.gone, b: 2 }]);
      cards = R.shuffle(cards).map(function (c) {
        var no = {};
        if (c.b === 0) { no[1] = q(c.t) + ': this is still the same risk, ' + lc(risk) + ', just smaller. That is residual. Secondary is a new risk the fix created.'; no[2] = q(c.t) + ': the fix makes this smaller, but it can still happen.'; }
        if (c.b === 1) { no[0] = q(c.t) + ': this is a new risk that came with the fix, not what is left of the old one. Residual is what is left of the same risk, secondary is a new risk the fix created.'; no[2] = q(c.t) + ': this did not exist before the fix. It is a new risk to log.'; }
        if (c.b === 2) { no[0] = q(c.t) + ': the fix takes care of this part completely.'; no[1] = q(c.t) + ': this is part of the old risk, and the fix removed it.'; }
        return { t: c.t, b: c.b, no: no, why: c.b === 0 ? 'what is left of the same risk after the fix' : c.b === 1 ? 'a new risk that came with the fix' : 'the fix took care of this part' };
      });
      return sortItem({
        prompt: '<p><b>Risk:</b> ' + x.r + '</p><p><b>Response:</b> ' + x.d + '</p><p>After the response, the crew looks at what is left. Sort each line.</p>',
        legend: 'What is each line?',
        buckets: RS2_B, cards: cards,
        post: [['Next', 'Residual risk stays on the register with a new, lower score. A secondary risk gets its own line in the register.']]
      });
    }
  });

  /* ---------------- must, should, could, won't this time (lesson 18) ---------------- */
  var MS_B = ['Must', 'Should', 'Could', 'Won’t this time'];
  var MS_RULE = ['without it the job fails, is unsafe or is not legal', 'it is important, but the job still works without it', 'it is nice to have if money is left', 'it is kept on the list for later, not done now'];
  /* b: 0 Must, 1 Should, 2 Could, 3 Won't. c: what happens without it. */
  var MSJ = [
    { co: 'The community hall board', place: 'the community hall', items: [
      { n: 'Handrail on the front ramp', c: 'without it, the inspector will not pass the ramp', b: 0, p: [800, 2400] },
      { n: 'Fix the roof leak over the kitchen', c: 'without it, water keeps rotting the ceiling and the kitchen has to close', b: 0, p: [1500, 4000] },
      { n: 'Replace the dead exit sign', c: 'without it, the hall is not safe to open', b: 0, p: [150, 400] },
      { n: 'Fire-rated door to the furnace room', c: 'without it, the fire inspector will not let the hall open', b: 0, p: [1200, 2500] },
      { n: 'Insulate the attic', c: 'without it, the hall still works, but the heating bill stays high', b: 1, p: [1500, 3500] },
      { n: 'New kitchen counter', c: 'without it, the old counter still works but is hard to keep clean', b: 1, p: [1200, 3000] },
      { n: 'LED lights in the main room', c: 'without them, the old lights still work but use more power', b: 1, p: [800, 2500] },
      { n: 'New front doors', c: 'without them, the old doors still lock but let in drafts', b: 1, p: [2000, 4500] },
      { n: 'Paint the main room', c: 'the board would like it, and nothing changes if it waits', b: 2, p: [800, 2000] },
      { n: 'Coat hooks along the hallway', c: 'nice to have if money is left', b: 2, p: [100, 400] },
      { n: 'New stage curtains', c: 'the board would like them, and the old ones still close', b: 2, p: [1000, 3000] },
      { n: 'Bike rack by the door', c: 'nice to have if money is left', b: 2, p: [200, 600] },
      { n: 'A new sound system', c: 'the board agreed to leave it for next year’s grant', b: 3, p: [2500, 6000] },
      { n: 'Pave the back lot', c: 'kept on the list for a later job', b: 3, p: [5000, 12000] },
      { n: 'A second storage shed', c: 'not this time, it is on the list for later', b: 3, p: [2000, 5000] }] },
    { co: 'Coastline Steel Works', place: 'the fabrication bay', items: [
      { n: 'Guard for the cold saw', c: 'without it, the saw is not safe to run', b: 0, p: [300, 900] },
      { n: 'New welding cables', c: 'the old ones have bare spots and are not safe to use', b: 0, p: [300, 800] },
      { n: 'Fix the jammed bay door', c: 'without it, steel cannot come into the bay, so the upgrade fails', b: 0, p: [800, 2500] },
      { n: 'Repair the fume fan over the weld station', c: 'without it, the crew cannot weld in the bay', b: 0, p: [600, 2000] },
      { n: 'A second welding table', c: 'work still gets done without it, just slower', b: 1, p: [1200, 3000] },
      { n: 'Better lights over the fit-up bench', c: 'the bench still works without them, but small marks are hard to see', b: 1, p: [500, 1500] },
      { n: 'A jib crane at the weld station', c: 'without it, the crew lifts with the forklift, which is slower', b: 1, p: [3000, 6000] },
      { n: 'Paint the floor lines', c: 'nice to have if money is left', b: 2, p: [300, 900] },
      { n: 'A tool board by the saw', c: 'the crew would like it', b: 2, p: [150, 400] },
      { n: 'A radio for the bay', c: 'nice to have if money is left', b: 2, p: [100, 300] },
      { n: 'A plasma cutting table', c: 'the owner agreed to wait until next year', b: 3, p: [8000, 20000] },
      { n: 'A second bay door', c: 'kept on the list for a later upgrade', b: 3, p: [6000, 12000] },
      { n: 'An air-conditioned lunchroom', c: 'not this time, it is on the list for later', b: 3, p: [3000, 8000] }] }
  ];
  function msPick(R, job, counts) {
    var out = [];
    counts.forEach(function (n, b) { out = out.concat(R.sample(job.items.filter(function (x) { return x.b === b; }), n)); });
    return out;
  }
  function msBuild(R, level) {
    for (var t = 0; t < 300; t++) {
      var job = R.pick(MSJ), nS = R.int(2, 3), nC = level === 2 ? 1 : R.int(1, 2);
      var it = msPick(R, job, [R.int(1, 2), nS, nC, 1]).map(function (x) { return { n: x.n, b: x.b, c: R.step(x.p[0], x.p[1], 50) }; });
      var M = sum(it.filter(function (x) { return x.b === 0; }).map(function (x) { return x.c; }));
      var Sh = sum(it.filter(function (x) { return x.b === 1; }).map(function (x) { return x.c; }));
      var B = Math.floor((M + R.step(0.2, 0.8, 0.05) * Sh) / 100) * 100;
      if (B < M) continue;
      var T = M, bought = it.map(function (x) { return x.b === 0; }), skipped = [];
      [1, 2].forEach(function (b) { it.forEach(function (x, i) { if (x.b !== b) return; if (T + x.c <= B) { T += x.c; bought[i] = true; } else skipped.push(i); }); });
      /* The Musts never use up the whole budget: at least one Should or Could is bought and at least one is skipped. */
      if (T === M || !skipped.length) continue;
      return { job: job, it: it, M: M, B: B, T: T, bought: bought, skipped: skipped };
    }
    return null;
  }
  function msTable(x) {
    return U.table(['Item', 'Sort', 'Cost'], x.it.map(function (y) { return [y.n, MS_B[y.b], cash(y.c)]; }), 'Shoulds and Coulds are listed in the customer’s order');
  }
  function msSteps(x) {
    var st = [['Musts first', x.it.filter(function (y) { return y.b === 0; }).map(function (y) { return cash(y.c); }).join(' + ') + ' = ' + cash(x.M) + ', which fits the ' + cash(x.B) + ' budget.']], T = x.M;
    x.it.forEach(function (y, i) {
      if (y.b === 0 || y.b === 3) return;
      if (x.bought[i]) { T += y.c; st.push([y.n + ' (' + MS_B[y.b] + ')', 'Add ' + cash(y.c) + ': running total ' + cash(T) + '.']); }
      else st.push([y.n + ' (' + MS_B[y.b] + ')', cash(T) + ' + ' + cash(y.c) + ' = ' + cash(T + y.c) + ', over ' + cash(x.B) + '. Skip it and try the next one.']);
    });
    st.push(['Won’t this time', 'Never bought now. It stays on the list for later.']);
    return st;
  }
  function msMulti(R, x) {
    var fb = [], ans = [];
    var firstSkip = x.skipped.length ? Math.min.apply(null, x.skipped) : 99;
    x.it.forEach(function (y, i) {
      if (x.bought[i]) {
        ans.push(i);
        if (y.b === 0) fb.push({ missing: i, hint: q(y.n) + ' is a Must. Musts are bought first, always.' });
        else if (y.b === 1) fb.push({ missing: i, hint: i > firstSkip ? 'Do not stop at the first Should that does not fit. ' + q(y.n) + ' comes later on the list and still fits, so buy it.' : q(y.n) + ' is a Should and it fits, so it comes before any Could.' });
        else fb.push({ missing: i, hint: 'After the Shoulds there is still room for ' + q(y.n) + '.' });
      } else {
        if (y.b === 3) fb.push({ choice: i, hint: q(y.n) + ' is a Won’t this time. It stays on the list for later and is never bought now.' });
        else fb.push({ choice: i, hint: 'When its turn comes, ' + q(y.n) + ' would take the total over the ' + cash(x.B) + ' budget. Skip it and try the next item.' });
      }
    });
    return {
      type: 'multi',
      prompt: '<p>' + x.job.co + ' (fictional) has a budget of <b>' + cash(x.B) + '</b> for ' + x.job.place + '. Buy the Musts first, then the Shoulds in the customer’s order while the running total stays at or under the budget, then the Coulds the same way. Skip an item that does not fit and try the next one.</p>' + msTable(x),
      legend: 'Select every item that gets bought',
      options: x.it.map(function (y) { return y.n; }),
      shuffle: false,
      answer: ans,
      steps: msSteps(x),
      answerText: 'Buy ' + x.it.filter(function (_, i) { return x.bought[i]; }).map(function (y) { return q(y.n); }).join(', ') + ', for ' + cash(x.T) + '.',
      feedback: fb
    };
  }
  function msNumber(R, x) {
    var T = x.M, stopT = x.M, stopped = false;
    x.it.forEach(function (y) { if (y.b !== 1 || stopped) return; if (stopT + y.c <= x.B) stopT += y.c; else stopped = true; });
    var cf = x.M;
    [2, 1].forEach(function (b) { x.it.forEach(function (y) { if (y.b === b && cf + y.c <= x.B) cf += y.c; }); });
    var wont = sum(x.it.filter(function (y) { return y.b === 3; }).map(function (y) { return y.c; }));
    var all = sum(x.it.filter(function (y) { return y.b !== 3; }).map(function (y) { return y.c; }));
    return {
      type: 'number',
      prompt: '<p>' + x.job.co + ' (fictional) has a budget of <b>' + cash(x.B) + '</b> for ' + x.job.place + '. Buy the Musts first, then the Shoulds in the customer’s order while the running total stays at or under the budget, then the Coulds the same way. Skip an item that does not fit and try the next one.</p>' + msTable(x) + '<p>What is the total spent?</p>',
      answer: x.T, dp: 2, tol: 0, unit: '$', units: ['$'],
      steps: msSteps(x).concat([['Total spent', cash(x.T)]]),
      answerText: cash(x.T) + ', on ' + x.it.filter(function (_, i) { return x.bought[i]; }).map(function (y) { return q(y.n); }).join(', ') + '.',
      feedback: [{ value: stopT, hint: 'Do not stop at the first Should that does not fit. Skip it, try the next Should, then the Coulds.' },
        { value: cf, hint: 'Shoulds come before Coulds. Add every Should that fits before you look at the Coulds.' },
        { value: x.T + wont, hint: 'Never add a Won’t this time. It stays on the list for later.' },
        { value: all, hint: 'The running total has to stay at or under the ' + cash(x.B) + ' budget. Skip any item that would take it over.' }]
    };
  }
  P.register({
    id: 'problem-solving-moscow-budget',
    skill: 'problem-solving',
    title: 'Fit the list to the budget',
    level: 2,
    levels: [2, 3],
    forms: ['multi', 'number'],
    make: function (R, level, opts) { var x = msBuild(R, level); return ((opts && opts.form) || R.pick(['multi', 'number'])) === 'number' ? msNumber(R, x) : msMulti(R, x); }
  });
  P.register({
    id: 'problem-solving-moscow-sort',
    skill: 'problem-solving',
    title: 'Must, should, could or won’t this time',
    level: 1,
    levels: [1, 2],
    forms: ['classify'],
    make: function (R, level) {
      /* Level 1: one card for each sort and two more (six cards). Level 2: two cards for each sort (eight cards). */
      var job = R.pick(MSJ), it = msPick(R, job, level === 1 ? [1, 1, 1, 1] : [2, 2, 2, 2]);
      if (level === 1) it = it.concat(R.sample(job.items.filter(function (x) { return it.indexOf(x) < 0; }), 2));
      var cards = R.shuffle(it).map(function (x) { return { t: x.n + ': ' + x.c + '.', b: x.b, cons: x.c, why: MS_RULE[x.b] }; });
      return sortItem({
        hint: function (c) { return 'The note says “' + c.cons + '”. That means ' + MS_RULE[c.b] + ', so it is ' + (c.b === 3 ? 'a Won’t this time' : 'a ' + MS_B[c.b]) + '.'; },
        prompt: '<p>' + x0(job) + ' Sort each item. A code or safety problem is always a Must. Something the customer would like, with nothing lost if it waits, is a Could.</p>',
        legend: 'Must, Should, Could or Won’t this time?',
        buckets: MS_B, cards: cards
      });
    }
  });
  function x0(job) { return job.co + ' (fictional) has a needs list for ' + job.place + ' that costs more than the money it has.'; }

  /* ---------------- expected, more is better, pleasant surprise (lesson 18, level 3) ---------------- */
  var KANO_B = ['Expected', 'More is better', 'Pleasant surprise'];
  var KANO_WHY = ['nobody thanks you for it, but everyone complains if it is missing', 'the more of it, the happier people are', 'nobody asked for it and nobody would complain without it, but people are glad to find it'];
  var KANO = [
    ['A level floor in the hall', 'Doors that close and latch', 'Deck boards that do not wobble', 'Railings at the right height', 'Outlets that work', 'A kitchen tap that does not drip', 'Stairs with even steps', 'A roof that does not leak', 'Lights that come on at the switch', 'A clean site at handover', 'Cabinet drawers that slide shut', 'Windows that open and lock', 'Heat that comes on when the thermostat is turned up', 'A hot water tap that runs hot'],
    ['More seating in the hall', 'More light in the work bay', 'More counter space in the kitchen', 'A bigger deck', 'Faster finish on the job', 'Lower heating bills', 'More storage shelves', 'A quieter bathroom fan', 'More outlets along the bench', 'A longer warranty', 'More parking spaces', 'Wider deck stairs', 'Thicker insulation in the attic'],
    ['A coat hook rail by the hall door', 'A built-in bench on the deck', 'Motion lights on the deck stairs', 'A charging drawer in the kitchen', 'A step stool that folds into the cabinet base', 'A magnet strip for tools over the bench', 'A thank-you card with the care instructions', 'Photos of the pipes and wires inside the walls before they were closed', 'A key hook inside the hall closet', 'Leftover tile saved and labelled for later repairs', 'A bottle opener mounted on a deck post', 'A small shelf over the washer for detergent', 'The paint colours written inside the panel door']
  ];
  P.register({
    id: 'problem-solving-kano-sort',
    skill: 'problem-solving',
    title: 'Expected, more is better or pleasant surprise',
    level: 3,
    levels: [3],
    forms: ['classify'],
    make: function (R) {
      var cards = [];
      [0, 1, 2].forEach(function (b) { R.sample(KANO[b], 2).forEach(function (t) { cards.push({ t: t, b: b, why: KANO_WHY[b] }); }); });
      cards = R.shuffle(cards).map(function (c) {
        var no = {};
        if (c.b === 0) [1, 2].forEach(function (w) { no[w] = q(c.t) + ': people complain if it is missing and nobody thanks you for it. That makes it expected, even if the customer never mentioned it.'; });
        return { t: c.t, b: c.b, why: c.why, no: no };
      });
      return sortItem({
        prompt: '<p>Customers react to features in three ways. <b>Expected:</b> nobody thanks you, but everyone complains if it is missing. <b>More is better:</b> the more you give, the happier people are. <b>Pleasant surprise:</b> nobody asked, but people are glad to find it. These features come from fictional hall, deck, kitchen and shop jobs.</p>',
        legend: 'How will customers react to each feature?',
        buckets: KANO_B, cards: cards
      });
    }
  });

  /* ---------------- find the bottleneck in a line (lesson 19 part A) ---------------- */
  var LINES = [
    { co: 'Coastline Steel Works', what: 'handrail brackets', st: ['Cut', 'Fit', 'Weld', 'Grind', 'Prime'] },
    { co: 'Northshore Pipe and Steel', what: 'threaded pipe nipples', st: ['Cut', 'Thread', 'Assemble', 'Pressure test'] },
    { co: 'Cedar Flats Builders', what: 'drawer boxes', st: ['Cut', 'Assemble', 'Sand', 'Finish'] }
  ];
  function blBuild(R) {
    for (var t = 0; t < 300; t++) {
      var L = R.pick(LINES), rates = L.st.map(function () { return 2 * R.int(2, 7); });
      var mn = Math.min.apply(null, rates);
      if (rates.filter(function (r) { return r === mn; }).length !== 1) continue;
      return { L: L, rates: rates, b: rates.indexOf(mn), h: R.pick([8, 10]) };
    }
    return null;
  }
  function blTable(x) { return U.table(['Station', 'Parts an hour'], x.L.st.map(function (s, i) { return [s, String(x.rates[i])]; }), x.L.co + ' (fictional), ' + x.L.what + ', in station order'); }
  function blIntro(x) { return '<p>' + x.L.co + ' (fictional) makes ' + x.L.what + '. Every part goes through each station in order. The line has been running all week, so parts flow steadily from station to station.</p>' + blTable(x); }
  function blChoice(R, x) {
    var fb = [];
    x.L.st.forEach(function (s, i) { if (i !== x.b) fb.push({ choice: i, hint: q(s) + ' makes ' + x.rates[i] + ' an hour. Look for the lowest rate: the line is only as fast as its slowest step.' }); });
    return {
      type: 'choice', prompt: blIntro(x) + '<p>Which station is the bottleneck?</p>', legend: 'The bottleneck is',
      options: x.L.st.slice(), answer: x.b,
      steps: [['Lowest rate', x.L.st[x.b] + ' at ' + x.rates[x.b] + ' an hour'], ['Why it matters', 'The whole line can only ship as fast as its slowest station.']],
      answerText: x.L.st[x.b] + ', at ' + x.rates[x.b] + ' parts an hour.',
      feedback: fb
    };
  }
  function blNumber(R, x, level) {
    var kinds = ['ship'];
    if (x.b > 0) kinds.push('wait');
    if (level === 3) kinds.push('help');
    var k = R.pick(kinds), b = x.rates[x.b], st = x.L.st, h = x.h, fb = [], ans, prompt, steps, text;
    if (k === 'ship') {
      ans = b * h;
      prompt = '<p>How many ' + x.L.what + ' can the line ship in ' + (h === 8 ? 'an ' : 'a ') + h + '-hour shift?</p>';
      steps = [['Bottleneck', st[x.b] + ' at ' + b + ' an hour'], ['Shipped', b + ' × ' + h + ' h = ' + ans]];
      text = ans + ' ' + x.L.what + '. The line ships at the bottleneck’s rate.';
      var avg = sum(x.rates) / x.rates.length;
      fb.push({ value: U.clean(avg * h), hint: 'Do not average the rates. The line is only as fast as its slowest step.' });
      fb.push({ value: sum(x.rates) * h, hint: 'Do not add the rates. Every part goes through every station, so the slowest station sets the pace.' });
      fb.push({ value: Math.max.apply(null, x.rates) * h, hint: 'That is the fastest station. The line ships at the slowest station’s rate.' });
      fb.push({ value: b, hint: 'That is one hour. Multiply by the ' + h + '-hour shift.' });
    } else if (k === 'wait') {
      var up = x.rates.slice(0, x.b), arr = Math.min.apply(null, up), prev = x.rates[x.b - 1];
      ans = (arr - b) * h;
      prompt = '<p>Parts pile up in front of the ' + st[x.b].toLowerCase() + ' station. How many extra parts pile up there during one ' + h + '-hour shift?</p>';
      steps = [['Parts arriving each hour', arr === prev ? st[x.b - 1] + ' sends ' + arr + ' an hour' : 'Upstream can only pass on ' + arr + ' an hour, the rate of its slowest station'], ['Parts the bottleneck takes each hour', String(b)], ['Extra parts in one shift', '(' + arr + ' − ' + b + ') × ' + h + ' = ' + ans]];
      text = ans + ' extra parts pile up in front of ' + st[x.b].toLowerCase() + ' during the shift.';
      if (prev !== arr) fb.push({ value: (prev - b) * h, hint: st[x.b - 1] + ' can only pass on what reaches it. An earlier station is slower, so fewer parts arrive.' });
      fb.push({ value: arr - b, hint: 'That is the pile for one hour. Multiply by the ' + h + '-hour shift.' });
      fb.push({ value: arr * h, hint: 'Subtract what the bottleneck takes each hour. Only the extra parts pile up.' });
    } else {
      var X = R.chance(0.6) ? x.b : R.pick(range(st.length).filter(function (i) { return i !== x.b; })), pct = R.pick([25, 50]);
      var nr = x.rates.slice(); nr[X] = U.clean(nr[X] * (1 + pct / 100));
      var nmin = Math.min.apply(null, nr);
      ans = U.clean(nmin * h);
      prompt = '<p>A helper joins the ' + st[X].toLowerCase() + ' station and raises its rate by ' + pct + ' percent. How many ' + x.L.what + ' can the line ship in ' + (h === 8 ? 'an ' : 'a ') + h + '-hour shift now?</p>';
      steps = [['New rate at ' + st[X].toLowerCase(), x.rates[X] + ' × ' + trim(1 + pct / 100) + ' = ' + trim(nr[X])], ['Check every rate', 'The slowest is now ' + trim(nmin) + ' an hour (' + st[nr.indexOf(nmin)].toLowerCase() + ')'], ['Shipped', trim(nmin) + ' × ' + h + ' h = ' + trim(ans)]];
      text = trim(ans) + ' ' + x.L.what + (X === x.b ? '.' : '. Output did not change, because the helper is not at the slowest station.');
      if (X === x.b && nr[X] > nmin) fb.push({ value: U.clean(nr[X] * h), hint: 'Now a different station is slowest. Check every rate after the change.' });
      if (X !== x.b) fb.push({ value: U.clean(nr[X] * h), hint: 'Output did not change. The helper is not at the slowest station, so the line still waits on ' + st[x.b].toLowerCase() + '.' });
      if (X === x.b) fb.push({ value: b * h, hint: 'The helper is at the bottleneck, so its rate goes up. Use the new rates.' });
    }
    return { type: 'number', prompt: blIntro(x) + prompt, answer: ans, dp: 1, tol: 0, steps: steps, answerText: text, feedback: fb, helper: k === 'help' };
  }
  function blHelper(R, x) {
    var fb = [], mx = Math.max.apply(null, x.rates);
    x.L.st.forEach(function (s, i) {
      if (i === x.b) return;
      fb.push({ choice: i, hint: x.rates[i] === mx ? q(s) + ' is the fastest station. A helper there does not change output: the line still waits on the slowest step.' : q(s) + ' makes ' + x.rates[i] + ' an hour, more than the slowest station. A helper there leaves output the same.' });
    });
    return {
      type: 'choice', prompt: blIntro(x) + '<p>The shop has one helper for the day. Where should the helper go to ship more parts?</p>', legend: 'Put the helper at',
      options: x.L.st.slice(), answer: x.b,
      steps: [['Find the slowest station', x.L.st[x.b] + ' at ' + x.rates[x.b] + ' an hour'], ['Help there', 'Only a gain at the bottleneck raises output, until another station becomes the slowest.']],
      answerText: 'At ' + x.L.st[x.b].toLowerCase() + ', the bottleneck. Help anywhere else changes nothing.',
      feedback: fb
    };
  }
  P.register({
    id: 'problem-solving-bottleneck-line',
    skill: 'problem-solving',
    title: 'Find the bottleneck in a line',
    level: 2,
    levels: [2, 3],
    forms: ['choice', 'number', 'helper'],
    make: function (R, level, opts) {
      var x = blBuild(R), form = (opts && opts.form) || (level === 2 ? R.pick(['choice', 'number', 'number']) : R.pick(['number', 'number', 'helper']));
      var it = form === 'choice' ? blChoice(R, x) : form === 'helper' ? blHelper(R, x) : blNumber(R, x, level);
      /* Naming the bottleneck and the ship and pile sums are level 2. Moving the helper is level 3. */
      it.level = form === 'helper' || it.helper ? 3 : 2;
      delete it.helper;
      return it;
    }
  });

  /* ---------------- the cost of juggling jobs (lesson 19 part B) ---------------- */
  function hm(h) { var m = Math.round(h * 60); return Math.floor(m / 60) + ' h ' + (m % 60) + ' min'; }
  P.register({
    id: 'problem-solving-multitask-cost',
    skill: 'problem-solving',
    title: 'One at a time or juggle?',
    level: 3,
    levels: [3],
    forms: ['number', 'choice'],
    make: function (R, level, opts) {
      var D = R.int(2, 5), s = R.pick([12, 15, 18, 24, 30]), form = (opts && opts.form) || R.pick(['number', 'number', 'choice']);
      var oneAll = U.clean(3 * D + 2 * s / 60), rotFirst = U.clean((3 * D - 2) + (3 * D - 3) * s / 60), rotAll = U.clean(3 * D + (3 * D - 1) * s / 60);
      var intro = '<p>A welder at Coastline Steel Works (fictional) has three small repair jobs for three different clients. Each job takes <b>' + D + ' hours</b> of welding. Every switch from one job to another costs <b>' + s + ' minutes</b>: put the tools away, find the next drawing, set up again.</p>' +
        '<p><b>Way 1:</b> finish one job, then the next, then the last. <b>Way 2:</b> rotate, one hour on each job in turn, until all three are done.</p>';
      var steps = [['Way 1 switches', '2 switches × ' + s + ' min = ' + (2 * s) + ' min'], ['Way 1', 'first job done at ' + D + ' h, all done at ' + (3 * D) + ' h + ' + (2 * s) + ' min = ' + trim(oneAll, 2) + ' h'],
        ['Way 2 switches', (3 * D) + ' one-hour turns need ' + (3 * D - 1) + ' switches. The first job finishes on turn ' + (3 * D - 2) + ', after ' + (3 * D - 3) + ' switches.'],
        ['Way 2', 'first job done at ' + (3 * D - 2) + ' h + ' + ((3 * D - 3) * s) + ' min = ' + trim(rotFirst, 2) + ' h, all done at ' + (3 * D) + ' h + ' + ((3 * D - 1) * s) + ' min = ' + trim(rotAll, 2) + ' h']];
      if (form === 'choice') {
        return {
          type: 'choice', prompt: intro, legend: 'Which way gets the first finished job to its client sooner?',
          options: ['Way 1, one at a time', 'Way 2, rotate every hour', 'Both the same'], answer: 0,
          steps: steps,
          answerText: 'Way 1. The first client gets their job at ' + D + ' h instead of ' + trim(rotFirst, 2) + ' h, and all three are done sooner too.',
          feedback: [{ choice: 1, hint: 'Rotating feels fair, but it makes all three clients wait longer for their first finished job: ' + trim(rotFirst, 2) + ' h instead of ' + D + ' h.' },
            { choice: 2, hint: 'Switching is not free. Every switch costs ' + s + ' minutes, so count the switches each way.' }]
        };
      }
      var k = R.pick(['oneAll', 'rotFirst', 'rotAll']);
      var ask = { oneAll: ['When are all three jobs done with way 1?', oneAll, 3 * D], rotFirst: ['When is the first job done with way 2?', rotFirst, 3 * D - 2], rotAll: ['When are all three jobs done with way 2?', rotAll, 3 * D] }[k];
      var fb = [{ value: ask[2], hint: 'Every switch costs ' + s + ' minutes. Count the switches and add their time.' }];
      if (k === 'rotAll') fb.push({ value: U.clean(3 * D + 3 * D * s / 60), hint: 'There is one switch fewer than turns: ' + (3 * D) + ' turns need ' + (3 * D - 1) + ' switches.' });
      if (k === 'oneAll') fb.push({ value: U.clean(3 * D + 3 * s / 60), hint: 'Three jobs one after another need only 2 switches.' });
      return {
        type: 'number', prompt: intro + '<p>' + ask[0] + ' Answer in hours, to two decimal places.</p>',
        answer: ask[1], dp: 2, tol: 0.1, unit: 'h', units: ['h'],
        steps: steps, answerText: trim(ask[1], 2) + ' h (' + hm(ask[1]) + ').', feedback: fb
      };
    }
  });

  /* ---------------- the ticketed-worker bottleneck (lesson 19 part C) ---------------- */
  /* Short job names keep the week table narrow enough for a phone. */
  var CAPJOBS = ['Railings', 'Stairs', 'Balconies'];
  function holds(B) { return B === 1 ? 'holds' : 'hold'; }
  function capJobsText(J) { return J === 2 ? 'two jobs on: hall railings and warehouse stairs' : 'three jobs on: hall railings, warehouse stairs and strata balconies'; }
  function capCell(a, t) { return a + ' (' + t + ')'; }
  function capBuild(R) {
    for (var t = 0; t < 400; t++) {
      var W = R.int(4, 6), J = R.int(2, 3), C = R.int(5, 9), B = R.int(1, 3);
      var dem = range(J).map(function () { return range(W).map(function () { var a = R.int(1, 6); return { a: a, t: Math.min(a, R.int(0, 3)) }; }); });
      var all = range(W).map(function (w) { return sum(dem.map(function (d) { return d[w].a; })); });
      var tk = range(W).map(function (w) { return sum(dem.map(function (d) { return d[w].t; })); });
      var sa = all.map(function (v) { return Math.max(0, v - C); }), stt = tk.map(function (v) { return Math.max(0, v - B); });
      var SA = sum(sa), ST = sum(stt);
      if (SA === ST || SA + ST === 0) continue;
      return { W: W, J: J, C: C, B: B, dem: dem, all: all, tk: tk, sa: sa, st: stt, SA: SA, ST: ST };
    }
    return null;
  }
  function capTable(x) {
    return U.table(['Week'].concat(CAPJOBS.slice(0, x.J)), range(x.W).map(function (w) { return [String(w + 1)].concat(x.dem.map(function (d) { return capCell(d[w].a, d[w].t); })); }), 'Workers needed each week. The number in brackets is how many of them must hold the required ticket.');
  }
  function capIntro(x) { return '<p>Coastline Steel Works (fictional) has ' + capJobsText(x.J) + '. It has <b>' + x.C + ' workers</b>, and <b>' + x.B + '</b> of them ' + holds(x.B) + ' the ticket these jobs require.</p>' + capTable(x); }
  function capSteps(x) {
    return range(x.W).map(function (w) { return ['Week ' + (w + 1), 'all workers ' + x.all[w] + ' needed, short ' + x.sa[w] + '. Ticketed ' + x.tk[w] + ' needed, short ' + x.st[w] + '.']; });
  }
  function capNumber(R, x) {
    var ticket = R.chance(0.6), arr = ticket ? x.st : x.sa, need = ticket ? x.tk : x.all, have = ticket ? x.B : x.C;
    var weeks = range(x.W).filter(function (w) { return arr[w] > 0; });
    var w = weeks.length ? R.pick(weeks) : R.int(0, x.W - 1);
    return {
      type: 'number', level: 2, prompt: capIntro(x) + '<p>In week ' + (w + 1) + ', how many ' + (ticketed(ticket)) + ' is the shop short? (Type 0 if it has enough.)</p>',
      answer: arr[w], dp: 0, tol: 0,
      steps: [['Needed in week ' + (w + 1), x.dem.map(function (d) { return String(ticket ? d[w].t : d[w].a); }).join(' + ') + ' = ' + need[w]], ['Short', 'the larger of 0 and ' + need[w] + ' − ' + have + ' = ' + arr[w]]],
      answerText: arr[w] + ' ' + (arr[w] === 1 ? (ticket ? 'ticketed worker' : 'worker') : ticketed(ticket)) + ' short in week ' + (w + 1) + '.',
      feedback: [{ value: need[w], hint: 'That is how many are needed. Subtract the ' + have + ' the shop has.' },
        { value: have - need[w], hint: 'Subtract the other way: needed minus what the shop has. If the shop has enough, the shortage is 0.' },
        { value: (ticket ? x.sa : x.st)[w], hint: ticket ? 'That is the shortage of all workers. The question asks about ticketed workers.' : 'That is the ticketed shortage. The question asks about all workers.' }]
    };
  }
  function ticketed(t) { return t ? 'ticketed workers' : 'workers in all'; }
  function capPool(R, x) {
    var ans = x.ST > x.SA ? 1 : 0, fb = [];
    fb.push({ choice: 1 - ans, hint: ans === 1 ? 'Headcount is short by ' + x.SA + ' worker-weeks in all, but the ticketed pool is short by ' + x.ST + '. Count the ticketed workers too, not only heads.' : 'The ticketed pool is short by ' + x.ST + ' worker-weeks, but headcount is short by ' + x.SA + '. Here the whole crew is the tighter pool.' });
    fb.push({ choice: 2, hint: 'Look again week by week. In all, the shop is short ' + x.SA + ' worker-weeks of headcount and ' + x.ST + ' of ticketed workers.' });
    return {
      type: 'choice', level: 2, prompt: capIntro(x) + '<p>Add up the shortages over all the weeks. Which pool is the bottleneck?</p>', legend: 'The bottleneck is',
      options: ['All workers (headcount)', 'Ticketed workers', 'Neither: the shop has enough every week'], answer: ans,
      steps: capSteps(x).concat([['Totals', 'headcount short ' + x.SA + ' worker-weeks, ticketed short ' + x.ST + ' worker-weeks']]),
      answerText: (ans === 1 ? 'Ticketed workers' : 'All workers') + '. Total shortage: headcount ' + x.SA + ', ticketed ' + x.ST + ' worker-weeks.',
      feedback: fb
    };
  }
  /* Level 3: one task in each job can slide later inside its float. Exactly one listed move clears every shortage. */
  function capMove(R) {
    for (var t = 0; t < 600; t++) {
      var W = R.int(4, 6), J = R.int(2, 3), C = R.int(5, 9), B = R.int(1, 3);
      var base = range(J).map(function () { return range(W).map(function () { var a = R.int(1, 3); return { a: a, t: Math.min(a, R.int(0, 1)) }; }); });
      var tasks = range(J).map(function (j) { return { j: j, w: R.int(0, W - 2), a: R.int(1, 2), t: 1, f: R.int(0, 2) }; });
      var load = function (tk) {
        return range(W).map(function (w) {
          var a = sum(base.map(function (d) { return d[w].a; })), k = sum(base.map(function (d) { return d[w].t; }));
          tk.forEach(function (z) { if (z.w === w) { a += z.a; k += z.t; } });
          return { a: a, t: k };
        });
      };
      var short = function (L) { return L.map(function (v) { return Math.max(0, v.a - C) + Math.max(0, v.t - B); }); };
      var now = short(load(tasks));
      if (sum(now) === 0) continue;
      var moves = [];
      tasks.forEach(function (z, zi) {
        for (var m = 1; m <= 3; m++) {
          if (z.w + m > W - 1) break;
          var tk2 = tasks.map(function (y, yi) { return yi === zi ? { j: y.j, w: y.w + m, a: y.a, t: y.t, f: y.f } : y; });
          var s2 = short(load(tk2));
          moves.push({ zi: zi, m: m, inF: m <= z.f, clears: sum(s2) === 0, fixesOld: s2[z.w] === 0 && now[z.w] > 0, s2: s2 });
        }
      });
      var good = moves.filter(function (mv) { return mv.inF && mv.clears; });
      if (good.length !== 1) continue;
      var beyond = moves.filter(function (mv) { return !mv.inF && mv.clears; });
      var broke = moves.filter(function (mv) { return mv.inF && !mv.clears && mv.fixesOld; });
      var rest = moves.filter(function (mv) { return !mv.clears && beyond.indexOf(mv) < 0 && broke.indexOf(mv) < 0; });
      var d = [];
      if (beyond.length) d.push(R.pick(beyond));
      if (broke.length) d.push(R.pick(broke));
      d = d.concat(R.sample(rest, 3 - d.length));
      if (d.length < 3 || !beyond.length && !broke.length) continue;
      return { W: W, J: J, C: C, B: B, base: base, tasks: tasks, now: now, good: good[0], d: d, load: load(tasks) };
    }
    return null;
  }
  function capMoveItem(R) {
    var x = capMove(R);
    var name = function (mv) { var z = x.tasks[mv.zi]; return 'Slide the ' + CAPJOBS[z.j].toLowerCase() + ' task ' + mv.m + ' ' + U.plural(mv.m, 'week', 'weeks') + ' later, to week ' + (z.w + mv.m + 1); };
    var opts = R.shuffle([x.good].concat(x.d)), fb = [];
    opts.forEach(function (mv, i) {
      if (mv === x.good) return;
      var z = x.tasks[mv.zi], h;
      if (!mv.inF) h = 'That task has ' + z.f + ' ' + U.plural(z.f, 'week', 'weeks') + ' of float. Sliding it ' + mv.m + ' would make the job late.';
      else if (mv.fixesOld) h = 'That fixes week ' + (z.w + 1) + ' but breaks week ' + (z.w + mv.m + 1) + '. Check every week after the move.';
      else h = 'After that move the shop is still short in ' + mv.s2.map(function (v, w) { return v > 0 ? 'week ' + (w + 1) : ''; }).filter(Boolean).join(' and ') + '.';
      fb.push({ choice: i, hint: h });
    });
    var table = U.table(['Week'].concat(CAPJOBS.slice(0, x.J)), range(x.W).map(function (w) { return [String(w + 1)].concat(x.base.map(function (d) { return capCell(d[w].a, d[w].t); })); }), 'Steady crew needed each week. The number in brackets is how many of them must hold the required ticket.');
    var tl = '<ul>' + x.tasks.map(function (z) { return '<li>' + CAPJOBS[z.j] + ': a task in week ' + (z.w + 1) + ' needs ' + z.a + ' more ' + U.plural(z.a, 'worker', 'workers') + ', ' + z.t + ' of them ticketed. Float: ' + z.f + ' ' + U.plural(z.f, 'week', 'weeks') + '.</li>'; }).join('') + '</ul>';
    return {
      type: 'choice', level: 3,
      prompt: '<p>Coastline Steel Works (fictional) has ' + capJobsText(x.J) + '. It has <b>' + x.C + ' workers</b>, and <b>' + x.B + '</b> of them ' + holds(x.B) + ' the ticket these jobs require.</p>' + table + '<p>On top of the steady crew, each job has one task that can slide later, but only inside its float:</p>' + tl + '<p>Which move clears every shortage without making a job late?</p>',
      legend: 'Choose the move',
      options: opts.map(name), answer: opts.indexOf(x.good),
      steps: range(x.W).map(function (w) { return ['Week ' + (w + 1) + ' now', x.load[w].a + ' workers (' + x.load[w].t + ' ticketed) against ' + x.C + ' (' + x.B + ' ticketed)']; }).concat([['The move', name(x.good) + '. It stays inside its float, and no week is short after it.']]),
      answerText: name(x.good) + '.',
      feedback: fb
    };
  }
  P.register({
    id: 'problem-solving-capacity-bottleneck',
    skill: 'problem-solving',
    title: 'Find the people bottleneck',
    level: 2,
    levels: [2, 3],
    forms: ['number', 'choice', 'move'],
    make: function (R, level, opts) {
      var form = (opts && opts.form) || (level === 2 ? R.pick(['number', 'choice']) : R.pick(['choice', 'move', 'move']));
      if (form === 'move') return capMoveItem(R);
      var x = capBuild(R);
      return form === 'number' ? capNumber(R, x) : capPool(R, x);
    }
  });

  /* ---------------- which job first when waiting costs money (lesson 19 part D) ---------------- */
  var CODJ = ['Gate repair for the school', 'Ramp railing for the clinic', 'Brackets for the sawmill', 'Stair nosings for the library', 'Guard for the plant conveyor', 'Balcony rail for the strata'];
  function codTotal(js, ord) { var t = 0, day = 0; ord.forEach(function (i) { day += js[i].d; t += day * js[i].c; }); return t; }
  function codBuild(R) {
    for (var t = 0; t < 300; t++) {
      var js = R.sample(CODJ, 3).map(function (n) { return { n: n, d: R.int(1, 5), c: R.step(100, 1500, 50) }; });
      var rs = js.map(function (j) { return j.c / j.d; });
      if (new Set(rs.map(function (r) { return r.toFixed(6); })).size < 3) continue;
      var best = range(3).sort(function (a, b) { return rs[b] - rs[a]; });
      return { js: js, rs: rs, best: best };
    }
    return null;
  }
  function codTable(x) { return U.table(['Job', 'Days of work', 'Cost of each day the client waits'], x.js.map(function (j) { return [j.n, String(j.d), cash(j.c)]; })); }
  function codSteps(x) {
    var st = x.js.map(function (j, i) { return [j.n, cash(j.c) + ' ÷ ' + j.d + ' = ' + cash(x.rs[i]) + ' per day of work']; });
    var day = 0;
    st.push(['Order', x.best.map(function (i) { return x.js[i].n; }).join(', then ')]);
    st.push(['Delay cost', x.best.map(function (i) { day += x.js[i].d; return 'done day ' + day + ' × ' + cash(x.js[i].c); }).join(' + ') + ' = ' + cash(codTotal(x.js, x.best))]);
    return st;
  }
  P.register({
    id: 'problem-solving-cost-of-delay-order',
    skill: 'problem-solving',
    title: 'Which job first when waiting costs money',
    level: 3,
    levels: [3],
    forms: ['order', 'number'],
    make: function (R, level, opts) {
      var x = codBuild(R), form = (opts && opts.form) || R.pick(['order', 'number']);
      var intro = '<p>One crew at Coastline Steel Works (fictional) has three small jobs, done one after another. Each client loses money for every day they wait for their job to be finished.</p>' + codTable(x);
      if (form === 'order') {
        var items = x.best.map(function (i) { return x.js[i].n; }), fb = [];
        for (var k = 0; k < 2; k++) {
          var a = x.js[x.best[k]], b = x.js[x.best[k + 1]];
          fb.push({ pair: [k, k + 1], hint: b.d < a.d ? 'Short is not always first. Ask what each day of waiting costs: ' + q(a.n) + ' loses ' + cash(x.rs[x.best[k]]) + ' per day of work, ' + q(b.n) + ' ' + cash(x.rs[x.best[k + 1]]) + '.' :
            b.c > a.c ? 'A long job holds up the others. Divide the cost per day by the days: ' + q(a.n) + ' comes to ' + cash(x.rs[x.best[k]]) + ', ' + q(b.n) + ' to ' + cash(x.rs[x.best[k + 1]]) + '.' :
              q(a.n) + ' costs more per day of waiting and is no longer, so it goes first.' });
        }
        return {
          type: 'order', prompt: intro + '<p>Put the jobs in the order that loses the least money in total. Divide each job’s cost per day of waiting by its days of work. Highest first.</p>',
          legend: 'First job to last. Use the arrow buttons to move a job up or down.',
          items: items, steps: codSteps(x), answerText: items.join(', then ') + '. Total delay cost ' + cash(codTotal(x.js, x.best)) + '.', feedback: fb
        };
      }
      var tot = codTotal(x.js, x.best);
      var sh = range(3).sort(function (a, b) { return x.js[a].d - x.js[b].d || x.js[b].c - x.js[a].c; }), ex = range(3).sort(function (a, b) { return x.js[b].c - x.js[a].c || x.js[a].d - x.js[b].d; });
      return {
        type: 'number', prompt: intro + '<p>Do the jobs in the best order: highest cost per day of waiting ÷ days of work first. A job’s delay cost is the day it is finished × its cost per day. What is the total delay cost for all three?</p>',
        answer: tot, dp: 2, tol: 1, unit: '$', units: ['$'],
        steps: codSteps(x), answerText: cash(tot) + ', doing ' + x.best.map(function (i) { return x.js[i].n; }).join(', then ') + '.',
        feedback: [{ value: codTotal(x.js, sh), hint: 'That is shortest job first. Short is not always first: divide each cost per day by the days of work.' },
          { value: codTotal(x.js, ex), hint: 'That is the most expensive wait first. A long job holds up the others, so divide the cost per day by the days.' },
          { value: codTotal(x.js, [0, 1, 2]), hint: 'That is the order in the table. Sort by cost per day ÷ days, highest first.' }]
      };
    }
  });

  /* ---------------- thinking traps in estimates and decisions (lesson 20) ---------------- */
  var TRAPS = ['Hopeful estimate (optimism)', 'First number sticks (anchoring)', 'Money already spent (sunk cost)', 'Everyone agrees to keep the peace (groupthink)', 'How it is worded (framing)', 'Padding'];
  var TRAP_SHORT = ['hopeful estimate', 'first number sticks', 'money already spent', 'everyone agrees to keep the peace', 'how it is worded', 'padding'];
  var TRAP_FIX = ['check the hours on past jobs before you promise', 'have each person write a number before anyone speaks', 'ask “if we were starting today, would we choose this?”', 'name one person to argue the other side', 'say it both ways', 'state a range out loud instead of hiding extra time'];
  /* k: trap (6 is a fair estimate). clue: the words that give it away. */
  var TRAPCARDS = [
    { k: 0, t: 'The taper says the mudding will take two days. The last four suites like it took three.', clue: 'the last four suites like it took three' },
    { k: 0, t: '“We’ll have the deck framed by Friday,” says the foreman, though rain is forecast and the crew is one short.', clue: 'rain is forecast and the crew is one short, yet the date did not move' },
    { k: 0, t: 'The estimator prices the handrail at the hours it would take if nothing went wrong.', clue: 'if nothing went wrong' },
    { k: 1, t: 'The owner says, “I was thinking about $8,000.” Every estimate in the room ends up close to $8,000.', clue: 'every estimate ends up near the owner’s first number' },
    { k: 1, t: 'The super opens the meeting with “This should be a two-week job.” Nobody strays far from two weeks after that.', clue: 'nobody strays far from the first number said' },
    { k: 1, t: 'The old quote said 40 hours. The new estimator starts from 40 and adjusts a little, though this job is twice the size.', clue: 'starts from 40 and adjusts a little' },
    { k: 2, t: '“We already put $6,000 into the old excavator, so we have to fix the hydraulics too.”', clue: 'we already put $6,000 into it' },
    { k: 2, t: 'The shop keeps using a jig that wastes an hour a day, because it took a week to build.', clue: 'because it took a week to build' },
    { k: 2, t: '“We’ve spent three days on this layout, so we can’t change it now,” though the new drawing shows a better way.', clue: 'we’ve spent three days on this layout' },
    { k: 3, t: 'Nobody questions the lead hand’s plan for the crane lift. Two workers have doubts but say nothing.', clue: 'two workers have doubts but say nothing' },
    { k: 3, t: 'The crew agrees fast so the meeting can end. Later, three people say they saw a problem.', clue: 'agrees fast so the meeting can end' },
    { k: 3, t: 'At the toolbox talk, everyone nods along, because the foreman does not like being questioned.', clue: 'everyone nods along' },
    { k: 4, t: 'One supplier says “95 percent of our valves pass the test.” Another says “1 in 20 fails.” The crew picks the first, sure it is better.', clue: '95 percent pass and 1 in 20 fails are the same fact' },
    { k: 4, t: 'The client says yes to a “$500 savings” option, then says no to the same option when told it “cuts the stain from two coats to one.”', clue: 'the same option, worded two ways, gets two answers' },
    { k: 4, t: 'A report says the job is “85 percent on time.” The crew is surprised to hear that 15 percent of tasks were late.', clue: '85 percent on time means 15 percent late' },
    { k: 5, t: 'The framer adds a day “just in case.” The roofer, the drywaller and the painter each do the same, and nobody says so.', clue: 'each trade adds a day just in case and nobody says so' },
    { k: 5, t: 'Every trade quietly rounds its time up, and the schedule grows by a week nobody can explain.', clue: 'quietly rounds its time up' },
    { k: 5, t: 'The estimator adds 20 percent to each line without telling anyone, then the manager adds 15 percent on top.', clue: 'adds 20 percent without telling anyone' },
    { k: 6, t: 'The lead hand checks the last three jobs, uses their average, and says “three days, maybe four if the inspector is late.”', clue: 'past jobs and an honest range' },
    { k: 6, t: 'Each crew member writes a number first. The group talks about the high and low numbers before agreeing.', clue: 'numbers written before anyone speaks' },
    { k: 6, t: 'The estimator gives a range, 30 to 38 hours, and says what would push it to the top of the range.', clue: 'a range said out loud, with the reason' },
    { k: 6, t: 'The foreman compares the new deck with two past decks of the same size and adds time for the extra stairs.', clue: 'past jobs of the same size, adjusted for the difference' }
  ];
  function trapMatch(R) {
    var ks = R.sample([0, 1, 2, 3, 4, 5], 5);
    var cards = ks.map(function (k) { return R.pick(TRAPCARDS.filter(function (c) { return c.k === k; })); });
    var right = R.shuffle(ks);
    return matchItem({
      prompt: '<p>Each story shows a thinking trap that bends numbers or choices on a job. Match each story to its trap.</p>',
      legend: 'Which trap is each story?',
      left: cards.map(function (c) { return c.t; }),
      right: right.map(function (k) { return TRAPS[k]; }),
      answer: cards.map(function (c) { return right.indexOf(c.k); }),
      hintFor: function (i) { var c = cards[i]; return 'The clue: “' + c.clue + '”. That is the ' + TRAP_SHORT[c.k] + ' trap. Fix: ' + TRAP_FIX[c.k] + '.'; },
      steps: cards.map(function (c) { return [TRAPS[c.k], 'Clue: “' + c.clue + '”. Fix: ' + TRAP_FIX[c.k] + '.']; }),
      answerText: 'In the order of the stories: ' + cards.map(function (c) { return TRAP_SHORT[c.k]; }).join(', ') + '.'
    });
  }
  var BIAS_B = ['First number sticks (anchoring)', 'Hopeful estimate (optimism)', 'Padding', 'Fair estimate'];
  var BIAS_K = [1, 0, 5, 6];
  function trapBias(R) {
    var cards = [];
    BIAS_K.forEach(function (k) { cards.push(R.pick(TRAPCARDS.filter(function (c) { return c.k === k; }))); });
    cards = cards.concat(R.sample(TRAPCARDS.filter(function (c) { return BIAS_K.indexOf(c.k) >= 0 && cards.indexOf(c) < 0; }), R.int(1, 2)));
    return sortItem({
      prompt: '<p>An estimate can be bent by a thinking trap, or it can be fair. Sort each estimate.</p>',
      legend: 'What kind of estimate is each one?',
      buckets: BIAS_B,
      cards: R.shuffle(cards).map(function (c) { var b = BIAS_K.indexOf(c.k); return { t: c.t, b: b, why: 'the clue is “' + c.clue + '”' + (c.k === 6 ? '' : '. Fix: ' + TRAP_FIX[c.k]) }; })
    });
  }
  P.register({
    id: 'problem-solving-thinking-trap-match',
    skill: 'problem-solving',
    title: 'Spot the thinking trap',
    level: 2,
    levels: [2],
    forms: ['match', 'bias'],
    make: function (R, level, opts) { return ((opts && opts.form) || R.pick(['match', 'match', 'bias'])) === 'bias' ? trapBias(R) : trapMatch(R); }
  });

  /* ---------------- leading and lagging signs (lesson 21) ---------------- */
  var LL_B = ['Leading (counts a step that helps prevent harm, such as reporting)', 'Lagging (counts what already went wrong)'];
  /* Leading signs that count a report of something that nearly went wrong: level 2 only. */
  var LL_HARD = ['Near misses reported', 'Reported hazards fixed within 24 hours'];
  var LL = [
    ['Pre-task cards completed each day', 'Near misses reported', 'Inspections done on the scheduled day', 'Deliveries confirmed two days ahead', 'Toolbox talks held this week', 'Equipment pre-use checks signed', 'Workers trained before starting a new task', 'Drawings checked against the site before cutting', 'Look-ahead plans updated each Friday', 'Housekeeping walks done each day', 'Lockout checks done before each repair', 'Reported hazards fixed within 24 hours', 'Weld procedures reviewed before each new job', 'Fall-protection gear checked each morning', 'Material orders placed on the look-ahead date'],
    ['Injuries this month', 'Deficiencies found at handover', 'Days the job finished late', 'Dollars over budget at close-out', 'Callbacks after handover', 'Lost-time injuries this year', 'Concrete trucks turned away', 'Rework hours last month', 'Failed inspections this quarter', 'Customer complaints received', 'Parts rejected at the weld check', 'Tools reported stolen', 'Material thrown out as waste', 'Days lost to equipment breakdowns', 'Warranty claims paid']
  ];
  P.register({
    id: 'problem-solving-leading-or-lagging',
    skill: 'problem-solving',
    title: 'Leading or lagging?',
    level: 1,
    levels: [1, 2],
    forms: ['classify'],
    make: function (R, level) {
      /* Level 1: three of each, from the plainer leading signs. Level 2: four of each, and reports of near misses or hazards can come up. */
      var k = level === 1 ? 3 : 4, lead = level === 1 ? LL[0].filter(function (t) { return LL_HARD.indexOf(t) < 0; }) : LL[0];
      var cards = R.sample(lead, k).map(function (t) { return { t: t, b: 0, why: LL_HARD.indexOf(t) >= 0 ? 'reporting is a step that helps prevent harm, so it is leading, even though the thing reported nearly went wrong' : 'this counts a prevention step, so it is leading' }; })
        .concat(R.sample(LL[1], k).map(function (t) { return { t: t, b: 1, why: 'this counts something that already happened, so it is lagging' }; }));
      return sortItem({
        prompt: '<p>A <b>lagging</b> sign counts what already went wrong. A <b>leading</b> sign counts what is being done to stop it going wrong. Sort these site measures.</p>',
        legend: 'Leading or lagging?',
        buckets: LL_B, cards: R.shuffle(cards)
      });
    }
  });

  /* ---------------- four ways numbers mislead (lesson 21) ---------------- */
  var MT_R = ['Looks good but tells nothing', 'People work to the number', 'Shames the crew', 'Moves together, but one does not cause the other'];
  var MT_WHY = ['the number looks good but does not show whether the work is going well', 'people changed what they did to make the number look good', 'the number points at people, so the crew starts hiding problems', 'two things moved together, but one did not cause the other'];
  var MTRAP = [
    { k: 0, t: 'The office counts toolbox talks held, but never asks what hazard each talk covered.', better: 'count the hazards raised at each talk and fixed' },
    { k: 0, t: 'The shop posts “zero injuries this month” for a month when it was closed for two weeks.', better: 'injuries per 1,000 hours worked, with near misses beside it' },
    { k: 0, t: 'The site counts emails sent to the client as a sign of good communication.', better: 'client questions answered within one day' },
    { k: 1, t: 'The crew was praised for fewer first-aid reports. Then small cuts stopped being reported at all.', better: 'first-aid reports and near misses reported, with praise for reporting' },
    { k: 1, t: 'Welders were paid by the number of brackets a day, and weld rejects doubled.', better: 'brackets that pass inspection' },
    { k: 1, t: 'The goal was inspections booked on time, so the crew booked inspections before the work was ready.', better: 'inspections passed the first time' },
    { k: 2, t: 'A chart in the shop office ranks each welder by rejected welds this month.', better: 'rejected welds by cause, so the cause gets fixed' },
    { k: 2, t: 'The weekly report names the apprentice who caused the most rework.', better: 'rework hours by task, so the crew can fix the method' },
    { k: 2, t: 'Each crew’s late days are read out at the all-hands meeting.', better: 'late days by cause, talked over with each crew' },
    { k: 3, t: 'Jobs with more coffee breaks finished faster, so the boss adds breaks to speed up every job. The faster jobs were also the smaller ones.', better: 'compare jobs of the same size and crew before deciding' },
    { k: 3, t: 'Weeks with more safety posters had fewer injuries, but those were also the weeks with the lightest work.', better: 'injuries per hour worked, comparing similar weeks' },
    { k: 3, t: 'Crews with newer trucks had fewer late days, so the company plans new trucks for everyone. The newer trucks went to the crews on the closest jobs.', better: 'late days for crews with the same travel distance' }
  ];
  P.register({
    id: 'problem-solving-metric-trap',
    skill: 'problem-solving',
    title: 'How numbers mislead',
    level: 2,
    levels: [2, 3],
    forms: ['match'],
    make: function (R) {
      var cards = [0, 1, 2, 3].map(function (k) { return R.pick(MTRAP.filter(function (c) { return c.k === k; })); });
      cards = R.shuffle(cards);
      /* One level of difficulty only: the item says level 2 whatever level the block asks for. */
      return Object.assign(matchItem({
        prompt: '<p>Each story shows a number that misleads. Match each story to the way it misleads.</p>',
        legend: 'How does each number mislead?',
        left: cards.map(function (c) { return c.t; }),
        right: MT_R.slice(),
        answer: cards.map(function (c) { return c.k; }),
        hintFor: function (i) { var c = cards[i]; return 'In this one, ' + MT_WHY[c.k] + '. That is “' + MT_R[c.k].toLowerCase() + '”. A better measure: ' + c.better + '.'; },
        steps: cards.map(function (c) { return [MT_R[c.k], cap(MT_WHY[c.k]) + '. Better measure: ' + c.better + '.']; }),
        answerText: cards.map(function (c) { return MT_R[c.k]; }).join(', ') + ', in the order of the stories.'
      }), { level: 2 });
    }
  });

  /* ---------------- CPI and SPI to a fix (lesson 22) ---------------- */
  var QB = ['Over budget and behind', 'Over budget and ahead', 'Under budget and behind', 'Under budget and ahead'];
  var QCAUSE = [
    ['Walls framed to an old drawing had to be torn out and rebuilt', 'Rework after a failed inspection', 'A bad take-off, so the crew stopped for material bought at a rush price', 'The crew stood around on paid time waiting for a late delivery'],
    ['Overtime to catch up after a slow start', 'An extra crew brought in to get ahead', 'Weekend work paid at a higher rate to beat the rain'],
    ['A smaller crew of apprentices: cheaper per hour, but slower', 'The material came in cheaper than the estimate, but it arrived a week late', 'The crew used a cheaper rented lift, and the rental saved more than the extra set-up time cost, but the work went slower'],
    ['A wall was simpler to build than the drawing showed', 'A new nailer sped up the work', 'The crew has built this exact layout many times']
  ];
  var ELEMS = ['Demolition', 'Framing', 'Electrical', 'Plumbing', 'Drywall', 'Doors and trim', 'Painting', 'Flooring'];
  function qIndex(cpi, spi) { return (cpi < 1 ? 0 : 2) + (spi < 1 ? 0 : 1); }
  function idx2(R) { var v = R.dec(0.7, 1.3, 2); while (v === 1) v = R.dec(0.7, 1.3, 2); return v; }
  function qText(cpi, spi) { return 'CPI ' + U.fmt(cpi, 2) + ' is ' + (cpi < 1 ? 'below 1, so over budget' : 'above 1, so under budget') + '. SPI ' + U.fmt(spi, 2) + ' is ' + (spi < 1 ? 'below 1, so behind schedule' : 'above 1, so ahead of schedule') + '.'; }
  function cpiSort(R) {
    var els = R.sample(ELEMS, R.int(4, 6)), cards = els.map(function (e) { var c = idx2(R), s = idx2(R); return { e: e, c: c, s: s, b: qIndex(c, s) }; });
    return sortItem({
      prompt: '<p>Stonebridge Builders (fictional) checks the cost and schedule index for each part of a small fit-out. CPI below 1 means over budget. SPI below 1 means behind schedule.</p>',
      legend: 'Which box is each part in?',
      buckets: QB,
      cards: cards.map(function (x) {
        var no = {}, swapped = qIndex(x.s, x.c);
        if (swapped !== x.b) no[swapped] = 'Check which index is which. CPI is cost: below 1 is over budget. SPI is schedule: below 1 is behind, not over budget.';
        return { t: x.e + ': CPI ' + U.fmt(x.c, 2) + ', SPI ' + U.fmt(x.s, 2), b: x.b, why: 'the numbers say: ' + qText(x.c, x.s), no: no };
      })
    });
  }
  function cpiCause(R) {
    var e = R.pick(ELEMS), c = idx2(R), s = idx2(R), b = qIndex(c, s);
    var opts = [0, 1, 2, 3].map(function (k) { return { k: k, t: R.pick(QCAUSE[k]) }; });
    opts = R.shuffle(opts);
    var fb = [];
    opts.forEach(function (o, i) { if (o.k !== b) fb.push({ choice: i, hint: 'That cause would leave the work ' + QB[o.k].toLowerCase() + '. ' + qText(c, s) }); });
    return {
      type: 'choice',
      prompt: '<p>On a small fit-out by Stonebridge Builders (fictional), <b>' + e + '</b> shows <b>CPI ' + U.fmt(c, 2) + '</b> and <b>SPI ' + U.fmt(s, 2) + '</b>.</p>',
      legend: 'Which cause fits these numbers best?',
      options: opts.map(function (o) { return o.t; }),
      answer: opts.map(function (o) { return o.k; }).indexOf(b),
      steps: [['Read the numbers', qText(c, s)], ['Box', QB[b]], ['Likely cause', opts.filter(function (o) { return o.k === b; })[0].t]],
      answerText: QB[b] + ': ' + lc(opts.filter(function (o) { return o.k === b; })[0].t) + '.',
      feedback: fb
    };
  }
  P.register({
    id: 'problem-solving-cpi-spi-quadrant',
    skill: 'problem-solving',
    title: 'From CPI and SPI to a likely cause',
    level: 2,
    levels: [2],
    forms: ['classify', 'choice'],
    make: function (R, level, opts) { return ((opts && opts.form) || R.pick(['classify', 'choice'])) === 'choice' ? cpiCause(R) : cpiSort(R); }
  });

  /* ---------------- drill into the earned value report (lesson 22) ---------------- */
  function evBuild(R) {
    for (var t = 0; t < 300; t++) {
      var els = R.sample(ELEMS, R.int(4, 6)).map(function (e) {
        var pv = R.step(2000, 20000, 500), ev = Math.round(pv * R.dec(0.7, 1.2, 2) / 100) * 100, ac = Math.round(ev * R.dec(0.75, 1.3, 2) / 100) * 100;
        return { e: e, pv: pv, ev: ev, ac: ac, cv: ev - ac, sv: ev - pv };
      });
      var cvs = els.map(function (x) { return x.cv; }), svs = els.map(function (x) { return x.sv; });
      var mcv = Math.min.apply(null, cvs), msv = Math.min.apply(null, svs);
      if (mcv >= 0 || msv >= 0) continue;
      if (cvs.filter(function (v) { return v === mcv; }).length > 1 || svs.filter(function (v) { return v === msv; }).length > 1) continue;
      return { els: els, cvAt: cvs.indexOf(mcv), svAt: svs.indexOf(msv) };
    }
    return null;
  }
  function evTable(x) { return U.table(['Piece', 'PV ($)', 'EV ($)', 'AC ($)'], x.els.map(function (y) { return [y.e.replace('Demolition', 'Demo&shy;lition').replace('Electrical', 'Elec&shy;trical'), U.fmt(y.pv, 0), U.fmt(y.ev, 0), U.fmt(y.ac, 0)]; }), 'Weekly cost report, Stonebridge Builders (fictional), in dollars'); }
  function signed(v) { return (v < 0 ? '−' : '') + cash(Math.abs(v)); }
  function evNumber(R, x) {
    var y = R.pick(x.els), cv = R.chance(0.5);
    var ans = cv ? y.cv : y.sv;
    return {
      type: 'number',
      prompt: evTable(x) + '<p>Work out the <b>' + (cv ? 'cost variance (CV = EV − AC)' : 'schedule variance (SV = EV − PV)') + '</b> for <b>' + y.e + '</b>. A negative answer needs its minus sign.</p>',
      answer: ans, dp: 0, tol: 0, unit: '$', units: ['$'],
      steps: [[cv ? 'CV = EV − AC' : 'SV = EV − PV', cv ? cash(y.ev) + ' − ' + cash(y.ac) + ' = ' + signed(ans) : cash(y.ev) + ' − ' + cash(y.pv) + ' = ' + signed(ans)],
        ['Read it', ans < 0 ? (cv ? 'Negative: the work done cost more than it was worth.' : 'Negative: less work is done than planned by now.') : (cv ? 'Zero or positive: on or under budget.' : 'Zero or positive: on or ahead of schedule.')]],
      answerText: (cv ? 'CV' : 'SV') + ' for ' + y.e + ' is ' + signed(ans) + '.',
      feedback: [{ value: -ans, hint: 'Check the order: ' + (cv ? 'EV minus AC' : 'EV minus PV') + '. The sign tells you which way it went.' },
        { value: cv ? y.ev - y.pv : y.ev - y.ac, hint: cv ? 'That is the schedule variance. Cost variance uses AC: EV − AC.' : 'That is the cost variance. Schedule variance uses PV: EV − PV.' }]
    };
  }
  function evChoice(R, x) {
    var cv = R.chance(0.5), at = cv ? x.cvAt : x.svAt, fb = [];
    var bigAC = x.els.map(function (y) { return y.ac; }).indexOf(Math.max.apply(null, x.els.map(function (y) { return y.ac; })));
    var bigPV = x.els.map(function (y) { return y.pv; }).indexOf(Math.max.apply(null, x.els.map(function (y) { return y.pv; })));
    x.els.forEach(function (y, i) {
      if (i === at) return;
      if (cv && i === bigAC) fb.push({ choice: i, hint: q(y.e) + ' spent the most, but the question is the biggest overrun. Work out CV = EV − AC for each element.' });
      else if (!cv && i === bigPV) fb.push({ choice: i, hint: q(y.e) + ' has the most work planned, but the question is how far behind it is. Work out SV = EV − PV for each element.' });
      else fb.push({ choice: i, hint: q(y.e) + ' has ' + (cv ? 'CV ' + signed(y.cv) : 'SV ' + signed(y.sv)) + '. Look for the most negative one.' });
    });
    return {
      type: 'choice',
      prompt: evTable(x) + '<p>Which element ' + (cv ? 'causes most of the cost overrun (the most negative CV)?' : 'is furthest behind schedule (the most negative SV)?') + '</p>',
      legend: cv ? 'Biggest cost overrun' : 'Furthest behind',
      options: x.els.map(function (y) { return y.e; }), answer: at,
      steps: x.els.map(function (y) { return [y.e, cv ? 'CV = ' + cash(y.ev) + ' − ' + cash(y.ac) + ' = ' + signed(y.cv) : 'SV = ' + cash(y.ev) + ' − ' + cash(y.pv) + ' = ' + signed(y.sv)]; }),
      answerText: x.els[at].e + ', with ' + (cv ? 'CV ' + signed(x.els[at].cv) : 'SV ' + signed(x.els[at].sv)) + '.',
      feedback: fb
    };
  }
  P.register({
    id: 'problem-solving-ev-drilldown',
    skill: 'problem-solving',
    title: 'Find the element behind the overrun',
    level: 2,
    levels: [2, 3],
    forms: ['number', 'choice'],
    /* One level of difficulty only: the item says level 2 whatever level the block asks for. */
    make: function (R, level, opts) { var x = evBuild(R), it = ((opts && opts.form) || R.pick(['number', 'choice'])) === 'choice' ? evChoice(R, x) : evNumber(R, x); it.level = 2; return it; }
  });

  /* ---------------- from variance to action (lesson 22) ---------------- */
  var VA_R = ['Re-sequence the work', 'Add crew', 'Write a change request', 'Fix the take-off', 'Nothing yet: inside the threshold'];
  var VA_WHY = ['other work is ready while one piece waits', 'the work is all there, but there are not enough hands', 'the client or the engineer changed the scope', 'the estimate counted the material wrong', 'the variance is inside the company’s threshold, so watch it for now'];
  var VA = [
    ['Drywall is waiting on one late inspection, but the next floor is ready to start.', 'The painters are waiting on trim in one room while three other rooms are ready.', 'The steel for the north stair is late, but the south stair material is here.'],
    ['One finisher is doing all the taping on three floors.', 'Framing is two days behind with a crew of two on a job planned for three.', 'There is only one fitter to install 30 handrail sections.'],
    ['The client asked for two extra windows after framing started.', 'The owner wants glass railings instead of the balusters in the contract.', 'The engineer added a beam that is not in the signed drawings.'],
    ['Every week the crew runs short of drywall screws, because the order was figured for half the area.', 'Material costs are over because the estimate left out the stair stringers.', 'The job keeps buying more concrete because the slab thickness was read from the wrong page.'],
    ['Framing is 2 percent over budget. This company reports at 5 percent.', 'Painting is half a day behind on a three-week job. This company acts at two days.', 'Electrical is $150 over on a $12,000 line. This company reports at 5 percent.']
  ];
  P.register({
    id: 'problem-solving-variance-action',
    skill: 'problem-solving',
    title: 'From a variance to an action',
    level: 2,
    levels: [2],
    forms: ['match'],
    make: function (R) {
      var ks = R.shuffle([0, 1, 2, 3, 4]), cards = ks.map(function (k) { return { k: k, t: R.pick(VA[k]) }; });
      return matchItem({
        prompt: '<p>The weekly report for a Stonebridge Builders (fictional) job shows five variances. Match each cause to the first action.</p>',
        legend: 'What is the first action?',
        left: cards.map(function (c) { return c.t; }),
        right: VA_R.slice(),
        answer: cards.map(function (c) { return c.k; }),
        hintFor: function (i, j) { var c = cards[i]; return j === 2 && c.k !== 2 ? 'A change request is for a change in scope, not for slow or short work. Here ' + VA_WHY[c.k] + '.' : 'Here ' + VA_WHY[c.k] + ', so the first action is: ' + VA_R[c.k].toLowerCase() + '.'; },
        steps: cards.map(function (c) { return [VA_R[c.k], cap(VA_WHY[c.k]) + '.']; }),
        answerText: cards.map(function (c) { return VA_R[c.k]; }).join(', ') + ', in the order of the causes.'
      });
    }
  });

  /* ---------------- take it or pass (lesson 23) ---------------- */
  var BIDJ = ['Community centre handrail', 'Warehouse mezzanine', 'Strata balcony repair', 'Clinic ramp railing'];
  var BID_B = ['Bid', 'Bid later (move the start)', 'Pass'];
  function pctTxt(m) { return (m < 0 ? '\u2212' + (-m) : String(m)) + '%'; }
  function mScore(m) { return m >= 20 ? 5 : m >= 15 ? 4 : 3; }
  function tScore(km) { return km <= 50 ? 5 : km <= 150 ? 3 : 1; }
  function bidScore(j) { return 30 * j.fit + 30 * mScore(j.m) + 20 * j.v + 20 * tScore(j.km); }
  function bidFits(j, start, booked, C, B, extra) {
    for (var w = start; w < start + j.d; w++) {
      if (w > 5) return { ok: false, w: w, kind: 'window' };
      var a = booked[w].a + j.n + (extra ? extra[w].a : 0), k = booked[w].t + j.t + (extra ? extra[w].t : 0);
      if (a > C) return { ok: false, w: w, kind: 'crew' };
      if (k > B) return { ok: false, w: w, kind: 'ticket' };
    }
    return { ok: true };
  }
  /* Lesson 23: drop a job that fails margin or risk. The people must is checked for each job against the work already
     booked. Bid the highest score that passes every must. Bid later a job that fails only on people, if a start up to
     2 weeks later fits together with the job the shop bids (both jobs on top of the booked work). Pass on the rest. */
  function bidBuild(R) {
    for (var tr = 0; tr < 2000; tr++) {
      var nj = R.int(3, 4), C = R.int(6, 8), Bt = R.int(2, 3);
      var booked = range(6).map(function () { return { a: R.int(1, 4), t: R.int(0, 1) }; });
      var js = R.sample(BIDJ, nj).map(function (nm) {
        return { nm: nm, n: R.int(2, 4), t: R.int(0, 2), d: R.int(1, 3), s: R.int(0, 3), km: R.step(5, 400, 5), m: R.int(-5, 25), r: R.int(1, 9), v: R.int(1, 5), fit: R.int(1, 5) };
      });
      js.forEach(function (j) {
        j.mustFail = j.m < 10 || j.r > 6;
        j.cap = bidFits(j, j.s, booked, C, Bt);
        j.shift = 0;
      });
      var full = js.filter(function (j) { return !j.mustFail && j.cap.ok; }).sort(function (a, b) { return bidScore(b) - bidScore(a); });
      if (!full.length) continue;
      /* The crew of the job the shop bids, week by week, so a later start is checked with both jobs on. */
      var tj = full[0], topLoad = range(6).map(function (w) { var on = w >= tj.s && w < tj.s + tj.d; return { a: on ? tj.n : 0, t: on ? tj.t : 0 }; });
      js.forEach(function (j) {
        if (!j.mustFail && !j.cap.ok && j.cap.kind !== 'window') for (var m = 1; m <= 2; m++) if (!j.shift && bidFits(j, j.s + m, booked, C, Bt, topLoad).ok) j.shift = m;
        j.tag = j.mustFail ? 2 : j.cap.ok ? 0 : j.shift ? 1 : 3;
      });
      if (js.some(function (j) { return j.tag === 3; })) continue;
      var later = js.filter(function (j) { return j.tag === 1; });
      if (!full.length || later.length !== 1) continue;
      if (full.length > 1 && bidScore(full[0]) === bidScore(full[1])) continue;
      if (full.length + later.length === nj) { if (full.length < 2) continue; }
      var top = full[0];
      js.forEach(function (j) { j.b = j === top ? 0 : j.tag === 1 ? 1 : 2; });
      return { js: js, C: C, B: Bt, booked: booked, top: top, low: later[0], full: full };
    }
    return null;
  }
  function bidIntro(x) {
    /* One row per fact and one column per job (A, B, C, D, named in a key line), so the table fits a phone. */
    var L = x.js.map(function (_, i) { return 'ABCD'.charAt(i); });
    var facts = [['Start week', function (j) { return String(j.s + 1); }], ['Weeks', function (j) { return String(j.d); }], ['Crew a week', function (j) { return String(j.n); }],
      ['Ticketed a week', function (j) { return String(j.t); }], ['Distance', function (j) { return j.km + ' km'; }], ['Margin', function (j) { return pctTxt(j.m); }],
      ['Highest risk score', function (j) { return String(j.r); }], ['Fit', function (j) { return String(j.fit); }], ['Value beyond money', function (j) { return String(j.v); }]];
    var jt = '<p>' + x.js.map(function (j, i) { return '<b>' + L[i] + '</b> = ' + j.nm; }).join(', ') + '.</p>' +
      U.table(['Job'].concat(L), facts.map(function (f) { return [f[0]].concat(x.js.map(f[1])); }), 'Fit and value are scored 1 to 5');
    var bt = U.table(['Week', 'Crew already booked', 'Ticketed already booked'], x.booked.map(function (b, w) { return ['Week ' + (w + 1), String(b.a), String(b.t)]; }));
    return '<p>Coastline Steel Works (fictional) has ' + x.js.length + ' invitations to bid in the same month. The shop has <b>' + x.C + ' workers</b> a week, and <b>' + x.B + '</b> of them hold the required ticket. Company rules (job data): minimum margin <b>10%</b>, risk score limit <b>6</b>.</p>' + jt + bt +
      '<p>Musts: margin at least 10%, highest risk score not more than 6, and the job’s crew added to the work already booked stays within the shop’s workers and ticketed workers every week. Score each job that passes: fit × 30, margin × 30, value beyond money × 20, travel × 20. Margin scores 5 from 20%, 4 from 15% to 19%, 3 from 10% to 14%. Travel scores 5 up to 50 km, 3 up to 150 km, 1 beyond.</p>' +
      '<p>Decide: <b>bid</b> the job with the top score that passes every must. <b>Bid later</b> a job that fails only on people, if a start up to 2 weeks later fits together with the job you bid. <b>Pass</b> on the rest.</p>';
  }
  function bidSteps(x) {
    var st = [];
    x.js.forEach(function (j) {
      if (j.mustFail) st.push([j.nm, j.m < 10 ? 'Margin ' + pctTxt(j.m) + ' is below the 10% minimum: pass.' : 'Highest risk score ' + j.r + ' is more than 6: pass.']);
      else if (j.tag === 1) st.push([j.nm, 'Margin and risk pass, but in week ' + (j.cap.w + 1) + ' the booked work plus this job needs more ' + (j.cap.kind === 'ticket' ? 'ticketed workers' : 'workers') + ' than the shop has. Starting ' + j.shift + ' ' + U.plural(j.shift, 'week', 'weeks') + ' later fits, together with ' + x.top.nm + ': bid later.']);
      else st.push([j.nm, 'Passes every must. Score: 30 × ' + j.fit + ' + 30 × ' + mScore(j.m) + ' + 20 × ' + j.v + ' + 20 × ' + tScore(j.km) + ' = ' + bidScore(j) + '.']);
    });
    st.push(['Decision', 'Bid ' + x.top.nm + ', the top score of the jobs that pass every must. Bid ' + x.low.nm + ' later. Pass on the rest.']);
    return st;
  }
  function bidSort(R, x) {
    var cards = R.shuffle(x.js).map(function (j) {
      var no = {};
      if (j.mustFail) [0, 1].forEach(function (w) { no[w] = j.m < 10 ? q(j.nm) + ': its margin of ' + pctTxt(j.m) + ' is below the 10% minimum. A big job below the minimum still loses money, so pass.' : q(j.nm) + ': its highest risk score of ' + j.r + ' is more than 6, so pass.'; });
      else if (j.b === 1) { no[0] = j.cap.kind === 'ticket' ? q(j.nm) + ': in week ' + (j.cap.w + 1) + ', the booked work plus this job needs more ticketed workers than the shop has. Check the ticketed workers, not just the crew.' : q(j.nm) + ': in week ' + (j.cap.w + 1) + ', the booked work plus this job needs more workers than the shop has.'; no[2] = q(j.nm) + ' fails only on people, and it fits if it starts ' + j.shift + ' ' + U.plural(j.shift, 'week', 'weeks') + ' later, together with ' + q(x.top.nm) + '. Offer a later start instead of passing.'; }
      else if (j.b === 0) [1, 2].forEach(function (w) { no[w] = q(j.nm) + ' passes every must and has the top score, ' + bidScore(j) + ', so bid it.'; });
      else [0, 1].forEach(function (w) { no[w] = q(j.nm) + ' passes every must, but it scores ' + bidScore(j) + ', less than ' + bidScore(x.top) + ' for ' + q(x.top.nm) + '. The shop bids the top job and passes on this one.'; });
      return { t: j.nm, b: j.b, no: no, why: j.b === 0 ? 'it passes every must and has the top score' : j.b === 1 ? 'it fails only on people, and a later start fits' : j.mustFail ? 'it fails a must' : 'it passes the musts but scores lower than the job the shop bids' };
    });
    return sortItem({ prompt: bidIntro(x) + '<p>Check the musts, score the jobs that pass, then decide with the rule above. Sort each job.</p>', legend: 'Bid, bid later or pass?', buckets: BID_B, cards: cards, post: bidSteps(x) });
  }
  function bidNumber(R, x) {
    var j = R.pick(x.full), s = bidScore(j);
    return {
      type: 'number', prompt: bidIntro(x) + '<p>Work out the score for <b>' + j.nm + '</b> (job ' + 'ABCD'.charAt(x.js.indexOf(j)) + ').</p>',
      answer: s, dp: 0, tol: 0,
      steps: [['Margin score', j.m + '% scores ' + mScore(j.m)], ['Travel score', j.km + ' km scores ' + tScore(j.km)], ['Score (multiply, then add)', '30 × ' + j.fit + ' + 30 × ' + mScore(j.m) + ' + 20 × ' + j.v + ' + 20 × ' + tScore(j.km) + ' = ' + s]],
      answerText: j.nm + ' scores ' + s + '.',
      feedback: [{ value: s + 20 * j.v, hint: 'Value beyond money is counted once, at 20.' },
        { value: j.fit + mScore(j.m) + j.v + tScore(j.km), hint: 'Multiply each score by its weight first, then add (BEDMAS).' },
        { value: 30 * j.fit + 30 * j.m + 20 * j.v + 20 * tScore(j.km), hint: 'Turn the margin percent into a score first: ' + j.m + '% scores ' + mScore(j.m) + '.' }]
    };
  }
  P.register({
    id: 'problem-solving-bid-no-bid',
    skill: 'problem-solving',
    title: 'Bid, bid later or pass',
    level: 3,
    levels: [3],
    forms: ['classify', 'number'],
    make: function (R, level, opts) { var x = bidBuild(R); return ((opts && opts.form) || R.pick(['classify', 'classify', 'number'])) === 'number' ? bidNumber(R, x) : bidSort(R, x); }
  });

  /* ---------------- keep the site from polluting the street (lesson 14 append) ---------------- */
  /* Kestrel Ridge Construction's next lot: 40 m by 30 m, (0, 0) at the south-west corner, x metres east, y metres north.
     The street and its catch basin run along the south edge (y = 0), and the lot slopes down toward the street, as in
     lesson 14. The washout rules are lesson 14's four: far enough from the catch basin, far enough from the neighbour's
     window wall, outside the tree's drip line, and outside the building footprint. The distances are this fictional
     company's rules (job data). */
  var FOOT = { x0: 4, y0: 4, x1: 28, y1: 18 };
  function envBuild(R) {
    for (var t = 0; t < 500; t++) {
      var xb = 2 * R.int(2, 18), wall = R.pick(['east', 'north']);
      var tree = { x: 2 * R.int(1, 19), y: 2 * R.int(1, 14), r: R.int(3, 6) }, R1 = R.int(10, 20), R2 = R.int(5, 10), gate = 2 * R.int(15, 19);
      if (tree.x >= FOOT.x0 - tree.r && tree.x <= FOOT.x1 + tree.r && tree.y >= FOOT.y0 - tree.r && tree.y <= FOOT.y1 + tree.r) continue;
      var pts = [];
      for (var x = 0; x <= 40; x += 2) for (var y = 2; y <= 30; y += 2) {
        /* A spot inside the footprint is only kept as a spot that fails the footprint rule. Footprint spots stay 2 m
           inside its edges, so the reason is plain. */
        var inF = x >= FOOT.x0 && x <= FOOT.x1 && y >= FOOT.y0 && y <= FOOT.y1;
        if (inF && (x < FOOT.x0 + 2 || x > FOOT.x1 - 2 || y < FOOT.y0 + 2 || y > FOOT.y1 - 2)) continue;
        var d1 = Math.sqrt((x - xb) * (x - xb) + y * y), d2 = wall === 'east' ? 40 - x : 30 - y, dt = Math.sqrt((x - tree.x) * (x - tree.x) + (y - tree.y) * (y - tree.y));
        if (Math.abs(d1 - R1) < 0.6 || Math.abs(dt - tree.r) < 0.6 || x === xb || dt < 1) continue;
        var f = [];
        if (d1 < R1) f.push('basin');
        if (d2 < R2) f.push('window');
        if (dt < tree.r) f.push('tree');
        if (inF) f.push('footprint');
        pts.push({ x: x, y: y, d1: d1, d2: d2, dt: dt, inF: inF, f: f });
      }
      var good = pts.filter(function (p) { return !p.f.length; });
      var kinds = R.shuffle(['basin', 'window', 'tree', 'footprint']), bad = [];
      kinds.forEach(function (k) { if (bad.length < 3) { var c = pts.filter(function (p) { return p.f.length === 1 && p.f[0] === k; }); if (c.length) bad.push(R.pick(c)); } });
      if (!good.length || bad.length < 3) continue;
      var spots = R.shuffle([R.pick(good)].concat(bad));
      return { xb: xb, wall: wall, tree: tree, R1: R1, R2: R2, gate: gate, spots: spots, pass: spots.filter(function (p) { return !p.f.length; })[0] };
    }
    return null;
  }
  function envName(x, p) { return 'Spot ' + 'ABCD'.charAt(x.spots.indexOf(p)) + ' (' + p.x + ', ' + p.y + ')'; }
  function envIntro(x) {
    return '<p>Kestrel Ridge Construction (fictional) is setting up a concrete washout on a 40 m by 30 m lot. The south-west corner is (0, 0), x is metres east and y is metres north. The building footprint runs from (4, 4) to (28, 18).</p>' +
      U.table(['Feature', 'Where'], [['Catch basin in the street curb', '(' + x.xb + ', 0)'], ['Neighbour’s window wall', x.wall === 'east' ? 'along the east lot line, x = 40' : 'along the north lot line, y = 30'], ['Protected tree', 'trunk at (' + x.tree.x + ', ' + x.tree.y + '), drip line ' + x.tree.r + ' m out from the trunk'], ['Slope', 'down toward the street, so water runs south toward the catch basin'], ['Site gate', '(' + x.gate + ', 0)']]) +
      '<p><b>This company’s rules for the washout (job data):</b> at least <b>' + x.R1 + ' m</b> in a straight line from the catch basin, at least <b>' + x.R2 + ' m</b> from the neighbour’s window wall, outside the tree’s drip line, and outside the building footprint.</p>';
  }
  function envChoice(R, x) {
    var gd = x.spots.map(function (p) { return Math.abs(p.x - x.gate) + p.y; }), near = gd.indexOf(Math.min.apply(null, gd)), fb = [];
    x.spots.forEach(function (p, i) {
      if (p === x.pass) return;
      var k = p.f[0], h;
      if (k === 'basin') h = envName(x, p) + ' is only ' + trim(p.d1, 1) + ' m from the catch basin, short of ' + x.R1 + ' m. Measure the straight line: √(difference in x² + difference in y²).';
      else if (k === 'window') h = envName(x, p) + ' is only ' + p.d2 + ' m from the neighbour’s window wall, short of ' + x.R2 + ' m.';
      else if (k === 'tree') h = envName(x, p) + ' is ' + trim(p.dt, 1) + ' m from the trunk, inside the ' + x.tree.r + ' m drip line.';
      else h = envName(x, p) + ' is inside the building footprint, which runs from (4, 4) to (28, 18). The building goes there, so the washout cannot.';
      if (i === near) h += ' It is the handiest spot from the gate, but handy is not the test.';
      fb.push({ choice: i, hint: h });
    });
    return {
      type: 'choice', prompt: envIntro(x) + '<p>Which candidate spot passes every rule?</p>', legend: 'Where does the washout go?',
      options: x.spots.map(function (p) { return envName(x, p); }), answer: x.spots.indexOf(x.pass),
      steps: x.spots.map(function (p) { return [envName(x, p), 'basin ' + trim(p.d1, 1) + ' m, window wall ' + p.d2 + ' m, tree ' + trim(p.dt, 1) + ' m, ' + (p.inF ? 'inside' : 'outside') + ' the footprint: ' + (p.f.length ? 'fails' : 'passes')]; }),
      answerText: envName(x, x.pass) + '. It passes all four rules. Write it in the assumption log with the distances you checked.',
      feedback: fb
    };
  }
  function envNumber(R, x) {
    var p = R.pick(x.spots), dx = Math.abs(p.x - x.xb), dy = p.y, d = Number(trim(p.d1, 1).replace(/,/g, ''));
    return {
      type: 'number', prompt: envIntro(x) + '<p>How far is ' + envName(x, p) + ' from the catch basin in a straight line? Round to one decimal place.</p>',
      answer: d, dp: 1, tol: 0.1, unit: 'm', units: ['m'],
      steps: [['Differences (bigger minus smaller)', 'x: ' + Math.max(p.x, x.xb) + ' − ' + Math.min(p.x, x.xb) + ' = ' + dx + ', y: ' + p.y + ' − 0 = ' + dy], ['Square, add, then square root (BEDMAS)', '√(' + dx + '² + ' + dy + '²) = √(' + (dx * dx) + ' + ' + (dy * dy) + ') = √' + (dx * dx + dy * dy) + ' = ' + trim(p.d1, 1) + ' m']],
      answerText: trim(p.d1, 1) + ' m.',
      feedback: [{ value: dx + dy, hint: 'That is the distance along the grid lines. Rules use the straight line: √(difference in x² + difference in y²).' },
        { value: dx * dx + dy * dy, hint: 'Take the square root at the end.' },
        { value: dy, hint: 'Use both differences, x and y, not just how far north the spot is.' }]
    };
  }
  P.register({
    id: 'problem-solving-site-environment-placement',
    skill: 'problem-solving',
    title: 'Place the concrete washout',
    level: 2,
    levels: [2, 3],
    forms: ['choice', 'number'],
    /* The distance alone is level 2. Checking four spots against all four rules is level 3. */
    make: function (R, level, opts) { var x = envBuild(R), num = ((opts && opts.form) || (level === 2 ? R.pick(['number', 'choice']) : 'choice')) === 'number', it = num ? envNumber(R, x) : envChoice(R, x); it.level = num ? 2 : 3; return it; }
  });

  /* ================= Added 2026-11-09 (assignments round): is-is-not, screen-then-score, data-check,
     save-or-cut-corner, quote-levelling. New generators only, so every generator above gives the same items. ================= */

  /* ---------------- is and is not (lesson 5 append) ---------------- */
  /* Each scenario: two things the crew can compare (a: where or which unit, b: which size, area or shift), and changes
     that each touch a set of a-values and b-values. One change is the real cause: the faults are exactly where it
     reaches. A cause fits only if it covers every Is value and no Is not value, on both lists and in time. */
  var ALL = 'all';
  var IIN = [
    { co: 'Quorvale Mechanical', what: 'new press-fit copper joints in a four-storey building', fault: 'leaks', one: 'leak',
      a: { q: 'Which floors', pre: 'on', v: ['floor 1', 'floor 2', 'floor 3', 'floor 4'] },
      b: { q: 'Which pipe sizes', pre: 'on', v: ['the 15 mm lines', 'the 20 mm lines', 'the 25 mm lines'] },
      c: [{ t: 'The crew on floors 3 and 4 started using a new 25 mm jaw set', a: [2, 3], b: [2] },
        { t: 'The crew on floors 1 and 2 started using a new 15 mm jaw set', a: [0, 1], b: [0] },
        { t: 'The crew on floors 1 and 2 opened a new box of 20 mm and 25 mm couplings', a: [0, 1], b: [1, 2] },
        { t: 'A new box of 25 mm fittings was opened and shared with every floor', a: ALL, b: [2] },
        { t: 'The crew on floors 3 and 4 switched to a new press tool for every size', a: [2, 3], b: ALL },
        { t: 'The test pump was set to a higher pressure for the whole building', a: ALL, b: ALL }] },
    { co: 'Fraser Bend Fabrication', what: 'the main breakers on three shop circuits', fault: 'trips', one: 'trip',
      a: { q: 'Which circuits', pre: 'on', v: ['the weld bay circuit', 'the saw bay circuit', 'the paint room circuit'] },
      b: { q: 'Which shifts', pre: 'on', v: ['the day shift', 'the evening shift'] },
      c: [{ t: 'The evening shift started running a second welder on the weld bay circuit', a: [0], b: [1] },
        { t: 'The evening cleaner started plugging a floor scrubber into the weld bay and saw bay outlets', a: [0, 1], b: [1] },
        { t: 'The day shift started running a portable heater in the paint room', a: [2], b: [0] },
        { t: 'The day shift started using a bigger chop saw in the saw bay', a: [1], b: [0] },
        { t: 'A new welder was added to the weld bay and runs on both shifts', a: [0], b: ALL },
        { t: 'A new air compressor started running all day on the shop’s main panel', a: ALL, b: ALL }] },
    { co: 'Cedar Flats Builders', what: 'new floor tile in four townhouse units', fault: 'cracks', one: 'crack',
      a: { q: 'Which units', pre: 'in', v: ['unit A', 'unit B', 'unit C', 'unit D'] },
      b: { q: 'Which rooms', pre: 'in', v: ['the kitchen', 'the bathroom', 'the entry'] },
      c: [{ t: 'Units C and D had kitchen tile laid before the subfloor glue had cured', a: [2, 3], b: [0] },
        { t: 'Units A and B had the entry tile laid by a new installer', a: [0, 1], b: [2] },
        { t: 'Unit A’s kitchen and bathroom were tiled with a new batch of mortar', a: [0], b: [0, 1] },
        { t: 'Every bathroom got a new, thinner backer board', a: ALL, b: [1] },
        { t: 'Units C and D were framed with joists from a new supplier', a: [2, 3], b: ALL },
        { t: 'The heat was turned up in every unit to dry the paint', a: ALL, b: ALL }] },
    { co: 'Fraser Bend Fabrication', what: 'steel brackets welded in three weld bays', fault: 'porous welds', one: 'porous weld',
      a: { q: 'Which bays', pre: 'in', v: ['bay 1', 'bay 2', 'bay 3'] },
      b: { q: 'Which benches', pre: 'at', v: ['the benches near the big door', 'the benches at the back wall'] },
      c: [{ t: 'A new fan by the big door started blowing across bay 2’s bench', a: [1], b: [0] },
        { t: 'Bay 1 moved a bench to the back wall, under a new exhaust hood that pulls hard', a: [0], b: [1] },
        { t: 'Bays 1 and 2 started cleaning plate near the door with a new spray degreaser', a: [0, 1], b: [0] },
        { t: 'The big door was propped open for the warm weather', a: ALL, b: [0] },
        { t: 'Bays 2 and 3 switched to a new shielding gas cylinder', a: [1, 2], b: ALL },
        { t: 'The shop switched to a new brand of steel plate for every job', a: ALL, b: ALL }] },
    { co: 'Riverbend Decks', what: 'three chop saws at the yard', jn: 'on', fault: 'out-of-square cuts', one: 'out-of-square cut',
      a: { q: 'Which saws', pre: 'on', v: ['saw 1', 'saw 2', 'saw 3'] },
      b: { q: 'Which stock', pre: 'on', v: ['the 2x6 stock', 'the 2x10 stock'] },
      c: [{ t: 'Saw 2 got a new 2x10 stop block', a: [1], b: [1] },
        { t: 'Saws 1 and 3 got new 2x6 stop blocks, set by a new apprentice', a: [0, 2], b: [0] },
        { t: 'Saw 1 was moved, and its 2x10 outfeed support now sits low', a: [0], b: [1] },
        { t: 'A new load of 2x10 stock arrived for every saw', a: ALL, b: [1] },
        { t: 'Saw 2 got a new blade', a: [1], b: ALL },
        { t: 'The yard floor under every saw station was resurfaced', a: ALL, b: ALL }] },
    { co: 'Granite Ridge Excavating', what: 'three trash pumps keeping a site excavation dry', fault: 'prime losses', one: 'loss of prime',
      a: { q: 'Which pumps', pre: 'on', v: ['pump A', 'pump B', 'pump C'] },
      b: { q: 'Which sumps', pre: 'at', v: ['the north sump', 'the south sump'] },
      c: [{ t: 'Pump A got a new suction hose and clamp for the south sump', a: [0], b: [1] },
        { t: 'Pump C got a longer suction hose for the north sump', a: [2], b: [0] },
        { t: 'Pumps B and C were set higher above the south sump water', a: [1, 2], b: [1] },
        { t: 'The water level in the south sump dropped below the hose ends', a: ALL, b: [1] },
        { t: 'Pumps A and B got new foot valves from a new supplier', a: [0, 1], b: ALL },
        { t: 'The site switched to a new fuel supplier', a: ALL, b: ALL }] }
  ];
  var DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  function iiSet(dim, s) { return s === ALL ? range(dim.v.length) : s; }
  function iiJoin(list) { return list.length < 2 ? list.join('') : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1]; }
  function cap1(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  /* Where a cause goes wrong: an Is not value it would also reach, else an Is value it does not reach. */
  function iiMiss(x, c) {
    var dims = [['a', x.s.a, x.isA], ['b', x.s.b, x.isB]], k, d, set, extra, gap;
    for (k = 0; k < 2; k++) {
      d = dims[k]; set = iiSet(d[1], c[d[0]]);
      extra = set.filter(function (i) { return d[2].indexOf(i) < 0; });
      if (extra.length) return q(c.t) + ' would also cause ' + x.s.fault + ' ' + d[1].pre + ' ' + d[1].v[extra[0]] + ', and the log shows none there.';
    }
    for (k = 0; k < 2; k++) {
      d = dims[k]; set = iiSet(d[1], c[d[0]]);
      gap = d[2].filter(function (i) { return set.indexOf(i) < 0; });
      if (gap.length) return q(c.t) + ' does not explain the ' + x.s.fault + ' ' + d[1].pre + ' ' + d[1].v[gap[0]] + '.';
    }
    return '';
  }
  function iiFits(x, c) { return !iiMiss(x, c); }
  function iiBuild(R) {
    var s = R.pick(IIN);
    var able = s.c.filter(function (c) { return c.a !== ALL && c.b !== ALL; });
    var tc = R.pick(able), S = R.int(1, 3);
    return { s: s, tc: tc, S: S, isA: tc.a.slice(), isB: tc.b.slice() };
  }
  function iiTable(x) {
    var s = x.s, notA = range(s.a.v.length).filter(function (i) { return x.isA.indexOf(i) < 0; }), notB = range(s.b.v.length).filter(function (i) { return x.isB.indexOf(i) < 0; });
    var nm = function (dim, l) { return l.map(function (i) { return dim.v[i].replace(/^the /, ''); }).join(', '); };
    return U.table(['Question', 'Is', 'Is not'], [[s.a.q, nm(s.a, x.isA), nm(s.a, notA)], [s.b.q, nm(s.b, x.isB), nm(s.b, notB)], ['When', 'from ' + DAYS[x.S] + ' on', 'before ' + DAYS[x.S]]], 'Where the ' + s.fault + ' are and are not');
  }
  function iiIntro(x) { return '<p>' + x.s.co + ' (fictional) has ' + x.s.fault + ' ' + (x.s.jn || 'in') + ' ' + x.s.what + '. The crew filled in an is and is not table.</p>'; }
  function iiCause(R, x, level) {
    var others = x.s.c.filter(function (c) { return c !== x.tc; });
    /* The cause that reaches every place at once is always a choice, so the "would also hit" mistake is there to make. */
    var wide = others.filter(function (c) { return c.a === ALL && c.b === ALL; }), rest = others.filter(function (c) { return wide.indexOf(c) < 0; });
    var cands = R.shuffle([x.tc].concat(wide, R.sample(rest, level === 3 ? 2 : 1)));
    var fb = [];
    cands.forEach(function (c, i) { if (c !== x.tc) fb.push({ choice: i, hint: iiMiss(x, c) }); });
    return {
      type: 'choice', level: 3,
      prompt: iiIntro(x) + iiTable(x) + '<p>Each of these changed on ' + DAYS[x.S] + ' morning. A cause has to explain every Is and every Is not. Which cause fits?</p>',
      legend: 'The cause that fits both sides',
      options: cands.map(function (c) { return c.t; }), answer: cands.indexOf(x.tc),
      steps: cands.map(function (c) { return [c.t, c === x.tc ? 'Reaches every Is and no Is not. It fits.' : iiMiss(x, c)]; }).concat([['Next', 'Test this cause before you fix anything, then change one thing at a time.']]),
      answerText: q(x.tc.t) + '. It explains every Is and every Is not.',
      feedback: fb
    };
  }
  function iiChange(R, x, level) {
    var others = R.shuffle(x.s.c.filter(function (c) { return c !== x.tc; }));
    var S = x.S, ev = [{ c: x.tc, d: DAYS[S], k: 'true' }];
    ev.push({ c: others[0], d: DAYS[S + 1], k: 'after' });
    ev.push({ c: others[1], d: 'the week before', k: 'before' });
    if (level === 3) ev.push({ c: others[2], d: DAYS[S], k: 'side' });
    ev = R.shuffle(ev);
    var txt = function (e) { return cap1(e.d) + ': ' + e.c.t.charAt(0).toLowerCase() + e.c.t.slice(1); };
    var fb = [];
    ev.forEach(function (e, i) {
      if (e.k === 'after') fb.push({ choice: i, hint: 'That change came on ' + e.d + ', after the first ' + x.s.one + ' on ' + DAYS[S] + '. A change that came after the problem started cannot be its cause.' });
      else if (e.k === 'before') fb.push({ choice: i, hint: 'That change came the week before, but nothing failed until ' + DAYS[S] + '. A change that came days earlier does not explain why it started on ' + DAYS[S] + '.' });
      else if (e.k === 'side') fb.push({ choice: i, hint: 'The timing fits. But ' + iiMiss(x, e.c) });
    });
    return {
      type: 'choice', level: 3,
      prompt: iiIntro(x) + iiTable(x) + '<p>The first ' + x.s.one + ' was found on ' + DAYS[S] + ' afternoon. The crew log lists these changes. Which change happened just before the problem started and fits the Is and Is not table?</p>',
      legend: 'The change that fits',
      options: ev.map(txt), answer: ev.map(function (e) { return e.k; }).indexOf('true'),
      steps: [['Rule', 'Look for a change made just before it started, on the Is side only.']].concat(ev.map(function (e) {
        return [txt(e), e.k === 'true' ? 'Made on ' + DAYS[S] + ' morning and reaches every Is and no Is not. It fits.' : e.k === 'after' ? 'Made after the problem started.' : e.k === 'before' ? 'Made the week before, while everything still worked.' : iiMiss(x, e.c)];
      })),
      answerText: txt(ev.filter(function (e) { return e.k === 'true'; })[0]) + '.',
      feedback: fb
    };
  }
  function iiSort(R, x) {
    var s = x.s, S = DAYS[x.S], cards = [];
    var lines = s.a.v.map(function (v, i) { return '<li>' + cap1(v) + ': ' + (x.isA.indexOf(i) >= 0 ? s.fault + ' found.' : 'checked, no ' + s.fault + '.') + '</li>'; });
    lines.push('<li>Where there are ' + s.fault + ', they are all ' + s.b.pre + ' ' + iiJoin(x.isB.map(function (i) { return s.b.v[i]; })) + '. ' + cap1(iiJoin(range(s.b.v.length).filter(function (i) { return x.isB.indexOf(i) < 0; }).map(function (i) { return s.b.v[i]; }))) + ': checked, none.</li>');
    lines.push('<li>Before ' + S + ': no ' + s.fault + '. From ' + S + ' on: ' + s.fault + ' found.</li>');
    s.a.v.forEach(function (v, i) { var y = x.isA.indexOf(i) >= 0; cards.push({ t: cap1(v), b: y ? 0 : 1, why: y ? 'the log shows ' + s.fault + ' ' + s.a.pre + ' ' + v : 'it was checked and has no ' + s.fault + ', so it could have them but does not' }); });
    s.b.v.forEach(function (v, i) { var y = x.isB.indexOf(i) >= 0; cards.push({ t: cap1(v), b: y ? 0 : 1, why: y ? 'the ' + s.fault + ' are ' + s.b.pre + ' ' + v : 'it was checked and has no ' + s.fault + ', so it could have them but does not' }); });
    cards.push({ t: 'Before ' + S, b: 1, why: 'nothing failed before ' + S });
    cards.push({ t: 'From ' + S + ' on', b: 0, why: 'the ' + s.fault + ' started on ' + S });
    cards = R.shuffle(cards);
    return sortItem({
      prompt: '<p>' + s.co + ' (fictional) has ' + s.fault + ' ' + (s.jn || 'in') + ' ' + s.what + '. Here is the crew log.</p><ul>' + lines.join('') + '</ul><p>Sort each fact: <b>Is</b> (the problem is there) or <b>Is not</b> (it could be there, but it is not).</p>',
      legend: 'Is or Is not?', buckets: ['Is: the problem is there', 'Is not: could be, but is not'], cards: cards,
      post: [['Next', 'Ask what is different about the Is side, and what changed there just before ' + S + '.']]
    });
  }
  P.register({
    id: 'problem-solving-is-is-not',
    skill: 'problem-solving',
    title: 'Compare where it happens with where it does not',
    level: 2,
    levels: [2, 3],
    forms: ['cause', 'sort', 'change'],
    /* Sorting the log into Is and Is not is level 2. Testing causes or changes against both sides is level 3. */
    make: function (R, level, opts) {
      var x = iiBuild(R), form = (opts && opts.form) || (level === 2 ? 'sort' : R.pick(['cause', 'change']));
      if (form === 'sort') { var it = iiSort(R, x); it.level = 2; return it; }
      return form === 'cause' ? iiCause(R, x, level) : iiChange(R, x, level);
    }
  });

  /* ---------------- screen, score, then check the top two (lesson 6 append) ---------------- */
  /* A builder rents a lot for a laydown yard. Musts first (every one must hold), then the weighted score of the lots
     that pass, then a risk check on the top two: a finalist with a high-likelihood, high-impact risk is dropped. The
     distance must is a straight line from the grid coordinates, 1 square = 50 m. All numbers are job data.
     Rent and Distance are scored from the lot table by a rule the item prints (the same rule gives lesson 6 Task 9's
     scores). Surface and Security are not in the table, so their scores are the crew's. Truck access is left out when
     the gate width is in the table, so no score argues with the data. */
  var SCO = ['Cedar Flats Builders', 'Riverbend Decks', 'Kestrel Ridge Construction', 'Granite Ridge Excavating'];
  var DAY3 = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  var LIKES = ['Rent', 'Surface', 'Security', 'Truck access', 'Distance'];
  var LVL = ['low', 'medium', 'high'];
  var STRISK = ['IF the one gate is shared with a busy business, THEN trucks wait to get in',
    'IF the lot floods in heavy rain, THEN stored lumber gets wet',
    'IF the owner sells the lot, THEN the yard has to move mid-job',
    'IF the lane is closed for road work, THEN deliveries are late',
    'IF the lot is not lit at night, THEN material goes missing'];
  function stDist(o, js) { var dx = o.x - js.x, dy = o.y - js.y; return Math.sqrt(dx * dx + dy * dy) * 50; }
  function stRentSc(x, o) { var u = x.B - o.rent; return u >= 700 ? 5 : u >= 400 ? 4 : u >= 100 ? 3 : u >= 0 ? 2 : 1; }
  function stDistSc(x, o) { var d = stDist(o, x.js); return d < 200 ? 5 : d < 300 ? 4 : d < 400 ? 3 : d < 500 ? 2 : 1; }
  function stLikeSc(R, x, o, l) { return l === 'Rent' ? stRentSc(x, o) : l === 'Distance' ? stDistSc(x, o) : R.int(1, 5); }
  function stFails(x, o) {
    var f = [];
    x.musts.forEach(function (m) {
      if (m === 'rent' && o.rent > x.B) f.push('rent');
      if (m === 'area' && o.area < x.A) f.push('area');
      if (m === 'gate' && o.gate < x.G) f.push('gate');
      if (m === 'ready' && o.ready > x.Dd) f.push('ready');
      if (m === 'dist' && stDist(o, x.js) > x.D) f.push('dist');
    });
    return f;
  }
  function stWhy(x, o, m) {
    var n = 'Lot ' + o.n;
    if (m === 'rent') return n + ' rents for $' + U.fmt(o.rent, 0) + ' a month, over the $' + U.fmt(x.B, 0) + ' budget, so it is out before scoring.';
    if (m === 'area') return n + ' has ' + U.fmt(o.area, 0) + ' m², less than the ' + U.fmt(x.A, 0) + ' m² the yard needs, so it is out before scoring.';
    if (m === 'gate') return n + '’s gate is ' + trim(o.gate, 1) + ' m wide, narrower than the ' + trim(x.G, 1) + ' m the truck needs, so it is out before scoring.';
    if (m === 'ready') return n + ' is ready on ' + DAYS[o.ready] + ', after the ' + DAYS[x.Dd] + ' delivery, so it is out before scoring.';
    var dx = Math.abs(o.x - x.js.x), dy = Math.abs(o.y - x.js.y);
    return n + ' is √(' + dx + '² + ' + dy + '²) × 50 = ' + U.fmt(stDist(o, x.js), 0) + ' m from the job in a straight line, more than ' + U.fmt(x.D, 0) + ' m.' + (dx && dy ? ' Measure the straight line, not one grid direction.' : '');
  }
  function stBuild(R, level, need) {
    for (var t = 0; t < 4000; t++) {
      var n = level === 3 ? R.int(5, 7) : R.int(4, 5);
      var musts = ['rent', 'area', 'dist'].concat(level === 3 ? R.sample(['gate', 'ready'], R.int(1, 2)) : R.chance(0.5) ? [R.pick(['gate', 'ready'])] : []);
      var x = { co: R.pick(SCO), musts: musts, B: R.step(2500, 4000, 100), A: R.step(600, 1000, 50), G: R.pick([4, 4.5, 5]), Dd: R.int(2, 4),
        D: R.step(400, 600, 50), js: { x: R.int(6, 14), y: R.int(6, 14) } };
      x.opts = range(n).map(function (i) {
        return { n: 'ABCDEFG'.charAt(i), rent: R.step(x.B - 800, x.B + 600, 100), area: R.step(x.A - 200, x.A + 500, 50), gate: R.step(3, 6, 0.5), ready: R.int(0, 4), x: R.int(0, 20), y: R.int(0, 20) };
      });
      /* No distance within 10 m of the limit or within 5 m of a score band edge, so a rounded reading never flips
         the answer or the score. */
      if (x.opts.some(function (o) { var d = stDist(o, x.js); return Math.abs(d - x.D) < 10 || [200, 300, 400, 500].some(function (e) { return Math.abs(d - e) < 5; }) || (o.x === x.js.x && o.y === x.js.y); })) continue;
      var pool = musts.indexOf('gate') >= 0 ? LIKES.filter(function (l) { return l !== 'Truck access'; }) : LIKES;
      var nl = level === 3 ? 4 : 3, likes = R.sample(pool, nl);
      var ws = level === 3 ? R.pick([[40, 30, 20, 10], [35, 25, 25, 15], [30, 30, 20, 20], [40, 25, 20, 15]]) : R.pick([[50, 30, 20], [40, 40, 20], [45, 35, 20], [40, 35, 25]]);
      x.likes = likes; x.w = ws;
      x.opts.forEach(function (o) { o.sc = likes.map(function (l) { return stLikeSc(R, x, o, l); }); o.tot = sum(o.sc.map(function (s, k) { return s * ws[k]; })); o.raw = sum(o.sc); o.f = stFails(x, o); });
      var pass = x.opts.filter(function (o) { return !o.f.length; }), fail = x.opts.filter(function (o) { return o.f.length; });
      if (pass.length < (need === 'risk' ? 3 : 2) || !fail.length) continue;
      /* One lot fails only the distance must but looks close along one grid direction. */
      var axis = fail.filter(function (o) { return o.f.length === 1 && o.f[0] === 'dist' && Math.max(Math.abs(o.x - x.js.x), Math.abs(o.y - x.js.y)) * 50 <= x.D; });
      if (need === 'screen' && !axis.length) continue;
      var ranked = pass.slice().sort(function (a, b) { return b.tot - a.tot; });
      if (ranked[0].tot === ranked[1].tot || (ranked[2] && ranked[1].tot === ranked[2].tot)) continue;
      var best = x.opts.slice().sort(function (a, b) { return b.tot - a.tot; })[0];
      /* The highest total of all fails a must, so scoring before screening picks the wrong lot. */
      if (need === 'winner' && (!best.f.length || best.tot === ranked[0].tot)) continue;
      x.pass = pass; x.ranked = ranked; x.axis = axis[0]; x.best = best;
      if (need === 'risk') {
        var drop = R.int(0, 1), keep = 1 - drop, hiPair = R.pick([[2, 1], [1, 2], [1, 1], [0, 2], [2, 0]]);
        var rk = R.sample(STRISK, 2);
        x.fin = [ranked[0], ranked[1]];
        x.fin[drop].risk = { t: rk[0], l: 2, i: 2 };
        x.fin[keep].risk = { t: rk[1], l: hiPair[0], i: hiPair[1] };
        x.drop = drop;
      }
      return x;
    }
    return null;
  }
  function stIntro(x) {
    var mt = { rent: 'rent at most $' + U.fmt(x.B, 0) + ' a month', area: 'at least ' + U.fmt(x.A, 0) + ' m²', gate: 'a gate at least ' + trim(x.G, 1) + ' m wide for the flat-deck truck', ready: 'ready by ' + DAYS[x.Dd] + ', the day of the first delivery', dist: 'at most ' + U.fmt(x.D, 0) + ' m from the job in a straight line' };
    var head = ['Lot', 'Rent', 'Area (m²)'].concat(x.musts.indexOf('gate') >= 0 ? ['Gate (m)'] : [], x.musts.indexOf('ready') >= 0 ? ['Ready'] : [], ['Grid']);
    var rows = x.opts.map(function (o) {
      return [o.n, '$' + U.fmt(o.rent, 0), U.fmt(o.area, 0)].concat(x.musts.indexOf('gate') >= 0 ? [trim(o.gate, 1)] : [], x.musts.indexOf('ready') >= 0 ? [DAY3[o.ready]] : [], ['(' + o.x + ', ' + o.y + ')']);
    });
    return '<p>' + x.co + ' (fictional) needs a lot to rent for three months as a laydown yard. The job site is at grid point (' + x.js.x + ', ' + x.js.y + '). One grid square is 50 m.</p>' +
      U.table(head, rows, 'Lots for rent (job data)') + '<p><b>Musts:</b> ' + x.musts.map(function (m) { return mt[m]; }).join(', ') + '.</p>';
  }
  function stScores(x) {
    var rule = [];
    if (x.likes.indexOf('Rent') >= 0) rule.push('<b>Rent:</b> 5 if $700 or more under the budget, 4 if $400 to $600 under, 3 if $100 to $300 under, 2 if right at the budget, 1 if over.');
    if (x.likes.indexOf('Distance') >= 0) rule.push('<b>Distance</b> (straight line to the job): 5 under 200 m, 4 from 200 m to under 300 m, 3 from 300 m to under 400 m, 2 from 400 m to under 500 m, 1 at 500 m or more.');
    /* One row per lot and one column per like, so the table fits a phone. */
    return U.table(['Lot'].concat(x.likes.map(function (l, k) { return l + ' (' + x.w[k] + ')'; })), x.opts.map(function (o) { return [o.n].concat(o.sc.map(String)); }), 'Scores 1 (poor) to 5 (best). The weight is in brackets after each like, and the weights add up to 100.') +
      (rule.length ? '<p>' + (rule.length > 1 ? 'Rent and Distance are' : x.likes.indexOf('Rent') >= 0 ? 'Rent is' : 'Distance is') + ' scored from the lot table. ' + rule.join(' ') + '</p>' : '');
  }
  function stScreenSteps(x) {
    return x.opts.map(function (o) { return ['Lot ' + o.n, o.f.length ? stWhy(x, o, o.f[0]) : 'Passes every must (' + U.fmt(stDist(o, x.js), 0) + ' m from the job).']; });
  }
  /* How the Rent and Distance scores of each lot that passes come from the lot table. */
  function stDataSteps(x) {
    var r = x.likes.indexOf('Rent'), d = x.likes.indexOf('Distance');
    if (r < 0 && d < 0) return [];
    return x.pass.map(function (o) {
      var u = x.B - o.rent, p = [];
      if (r >= 0) p.push('rent ' + (u ? '$' + U.fmt(u, 0) + ' under the budget' : 'right at the budget') + ' scores ' + o.sc[r]);
      if (d >= 0) p.push(U.fmt(stDist(o, x.js), 0) + ' m from the job scores ' + o.sc[d]);
      return ['Table scores, lot ' + o.n, cap1(p.join(', ')) + '.'];
    });
  }
  function stProd(x, o) { return x.w.map(function (w, k) { return w + ' × ' + o.sc[k]; }).join(' + '); }
  function stScreen(R, x, level) {
    var fb = [];
    x.opts.forEach(function (o, i) {
      if (o.f.length) fb.push({ choice: i, hint: stWhy(x, o, o.f[0]) });
      else fb.push({ missing: i, hint: 'Lot ' + o.n + ' passes every must. Check each one again: it is ' + U.fmt(stDist(o, x.js), 0) + ' m from the job.' });
    });
    return {
      type: 'multi', level: level,
      prompt: stIntro(x) + '<p>Screen first. Which lots pass every must?</p>',
      legend: 'Select every lot that passes every must', options: x.opts.map(function (o) { return 'Lot ' + o.n; }), shuffle: false,
      answer: x.opts.map(function (o, i) { return o.f.length ? -1 : i; }).filter(function (i) { return i >= 0; }),
      steps: [['Distance', 'Straight line: √(difference in x² + difference in y²) × 50 m.']].concat(stScreenSteps(x)),
      answerText: 'Lots ' + iiJoin(x.pass.map(function (o) { return o.n; })) + ' pass every must.',
      feedback: fb
    };
  }
  function stWinner(R, x) {
    var win = x.ranked[0], rawWin = x.pass.slice().sort(function (a, b) { return b.raw - a.raw; })[0], fb = [];
    x.opts.forEach(function (o, i) {
      if (o === win) return;
      var h = o.f.length ? stWhy(x, o, o.f[0]) + (o === x.best ? ' It has the highest total, but a lot that fails a must is out before scoring.' : '')
        : o === rawWin ? 'Lot ' + o.n + ' wins only if the weights and scores are added. Multiply each weight by its score, then add (BEDMAS): ' + stProd(x, o) + ' = ' + o.tot + '.'
        : 'Lot ' + o.n + ' passes the musts but totals ' + o.tot + ', less than ' + win.tot + ' for lot ' + win.n + '.';
      fb.push({ choice: i, hint: h });
    });
    return {
      type: 'choice', level: 3,
      prompt: stIntro(x) + stScores(x) + '<p>Screen the lots against the musts, then score the lots that pass. Which lot wins?</p>',
      legend: 'The lot that wins', options: x.opts.map(function (o) { return 'Lot ' + o.n; }), answer: x.opts.indexOf(win),
      steps: stScreenSteps(x).concat(stDataSteps(x), x.pass.map(function (o) { return ['Score lot ' + o.n, stProd(x, o) + ' = ' + o.tot]; }), [['Winner', 'Lot ' + win.n + ' with ' + win.tot + '.']]),
      answerText: 'Lot ' + win.n + ', with ' + win.tot + ' points, the highest of the lots that pass every must.',
      feedback: fb
    };
  }
  function stRisk(R, x) {
    var f = x.fin, third = x.ranked[2], opts = ['Lot ' + f[0].n, 'Lot ' + f[1].n, 'Lot ' + third.n, 'Neither: keep both'];
    var rl = function (r) { return LVL[r.l] + ' likelihood, ' + LVL[r.i] + ' impact'; };
    var keep = 1 - x.drop, fb = [];
    fb.push({ choice: keep, hint: 'Lot ' + f[keep].n + '’s risk is ' + rl(f[keep].risk) + '. Only a risk that is high and high drops a finalist.' });
    fb.push({ choice: 2, hint: 'Lot ' + third.n + ' came third, so it is not a finalist. The risk check is for the top two only.' });
    fb.push({ choice: 3, hint: 'Lot ' + f[x.drop].n + '’s risk is high likelihood and high impact, and no control brings it down. That finalist is dropped.' });
    return {
      type: 'choice', level: 3,
      prompt: '<p>' + x.co + ' (fictional) screened ' + x.opts.length + ' lots for a laydown yard and scored the ones that passed. The top three: lot ' + f[0].n + ' (' + f[0].tot + '), lot ' + f[1].n + ' (' + f[1].tot + '), lot ' + third.n + ' (' + third.tot + ').</p>' +
        U.table(['Finalist', 'Risk', 'Rating'], f.map(function (o) { return ['Lot ' + o.n, o.risk.t, rl(o.risk)]; })) +
        '<p>Rule: drop a finalist with a high-likelihood, high-impact risk, unless a control brings it down. No control is on offer. Which lot does the risk check remove?</p>',
      legend: 'The lot the risk check removes', options: opts, answer: x.drop,
      steps: [['Top two', 'Lot ' + f[0].n + ' and lot ' + f[1].n + '.']].concat(f.map(function (o) { return ['Lot ' + o.n, rl(o.risk) + (o.risk.l === 2 && o.risk.i === 2 ? ': high and high, dropped.' : ': kept.')]; }), [['Choice', 'Lot ' + f[keep].n + (keep === 1 ? ', even though it scored lower.' : '.')]]),
      answerText: 'Lot ' + f[x.drop].n + '. Its risk is high likelihood and high impact. The yard goes to lot ' + f[keep].n + '.',
      feedback: fb
    };
  }
  P.register({
    id: 'problem-solving-screen-then-score',
    skill: 'problem-solving',
    title: 'Screen, score, then check the top two',
    level: 2,
    levels: [2, 3],
    forms: ['screen', 'winner', 'risk'],
    make: function (R, level, opts) {
      var form = (opts && opts.form) || (level === 2 ? 'screen' : R.pick(['screen', 'winner', 'risk']));
      var x = stBuild(R, form === 'screen' ? level : 3, form);
      return form === 'screen' ? stScreen(R, x, level) : form === 'winner' ? stWinner(R, x) : stRisk(R, x);
    }
  });

  /* ---------------- five questions before you trust map data (lesson 16 append) ---------------- */
  var DCB = ['Who made it, and when', 'In the right place', 'Names and labels right', 'Anything missing', 'Agrees with itself'];
  /* b: the question each problem answers. no: a note for a likely wrong bucket. */
  var DCQ = [
    { t: 'The depot map has no date and no maker’s name on it', b: 0, why: 'you cannot tell who made it or how old it is' },
    { t: 'The road layer was drawn in 2009 and never updated', b: 0, why: 'it is old, so new roads and closures will not be on it' },
    { t: 'A supplier list was copied from a website, with no source given', b: 0, why: 'nobody knows who made it or when' },
    { t: 'The aerial photo under the map was taken six summers ago', b: 0, why: 'the photo is old, so anything built since will not show' },
    { t: 'A hydrant pin sits in the middle of a building', b: 1, why: 'the hydrant is on the map, but in the wrong spot' },
    { t: 'Every depot pin is 30 m east of the real gate', b: 1, why: 'the depots are there, but shifted to the wrong spot' },
    { t: 'The site trailer shows up on the wrong side of the street', b: 1, why: 'the trailer is there, but in the wrong spot' },
    { t: 'A catch basin is shown in the neighbour’s backyard', b: 1, why: 'the catch basin is on the map, but in the wrong spot' },
    { t: 'Mill Road is labelled Mill Lane', b: 2, why: 'the road is in the right place, but its name is wrong' },
    { t: 'Two depots on the list have each other’s phone numbers', b: 2, why: 'the depots are listed, but their details are mixed up' },
    { t: 'A gravel lot is labelled as paved parking', b: 2, why: 'the lot is there, but the label says the wrong thing' },
    { t: 'The street numbers on one block run backwards', b: 2, why: 'the buildings are in place, but their labels are wrong' },
    { t: 'A new warehouse built last year is not on the map at all', b: 3, why: 'it is not on the map at all', no: { 1: 'Nothing is in the wrong spot: the warehouse is not on the map at all. That is something missing.' } },
    { t: 'The list has 40 depots, but the supplier says it has 46', b: 3, why: 'six depots are not on the list at all', no: { 1: 'No depot is in the wrong spot. Six are not listed at all, so they are missing.' } },
    { t: 'The new bike lane on the job street is not shown', b: 3, why: 'the bike lane is not on the map at all', no: { 1: 'The bike lane is not on the wrong street. It is not on the map at all, so it is missing.' } },
    { t: 'Half the fire hydrants in one area have no pin', b: 3, why: 'those hydrants are not on the map at all', no: { 1: 'Those hydrants are not shown in the wrong spot. They have no pin at all, so they are missing.' } },
    { t: 'A water line stops 2 m short of the main it should join', b: 4, why: 'lines that should meet do not meet' },
    { t: 'The same depot is listed twice with two addresses', b: 4, why: 'the list says two different things about one depot' },
    { t: 'The lot areas add up to more than the whole block', b: 4, why: 'the numbers on the map do not agree with each other' },
    { t: 'Two roads cross on the map with no intersection drawn', b: 4, why: 'lines that should meet do not meet' }
  ];
  var DCX = [
    { list: 'A supplier’s list of depots', ck: 'official list', ok: 'within 100 m of the right place' },
    { list: 'A map layer of fire hydrants', ck: 'city’s hydrant records', ok: 'within 10 m of the right spot' },
    { list: 'A map layer of catch basins', ck: 'city’s drainage records', ok: 'within 10 m of the right spot' },
    { list: 'A delivery app’s list of site addresses', ck: 'site addresses on the job file', ok: 'pinned at the right gate' }
  ];
  /* Level 1: four cards, each under a different question, none of the missing-or-wrong-place pairs. Level 2: six
     cards over at least four questions, with at least one card in the wrong place and one that is missing, so the
     learner has to tell those two apart. */
  function dcSort(R, level) {
    var cards;
    for (var t = 0; t < 400; t++) {
      cards = level === 1 ? R.sample(DCQ.filter(function (c) { return !c.no; }), 4) : R.sample(DCQ, 6);
      var used = {};
      cards.forEach(function (c) { used[c.b] = 1; });
      if (level === 1 ? Object.keys(used).length === 4 : Object.keys(used).length >= 4 && used[1] && used[3]) break;
    }
    return sortItem({
      prompt: '<p>A crew checks a map or a data list before planning deliveries. Five questions: who made it and when, is it in the right place, are the names and labels right, is anything missing, does it agree with itself.</p><p>Sort each problem the crew found under the question that catches it.</p>',
      legend: 'Which question catches it?', buckets: DCB,
      cards: cards.map(function (c) { return { t: c.t, b: c.b, why: c.why, no: c.no }; })
    });
  }
  function dcPercent(R, level) {
    var cx = R.pick(DCX), N = level === 1 ? R.pick([25, 50]) : R.pick([40, 60, 75, 80]), m = R.int(20, Math.min(60, N - 1)), pc = m / N * 100;
    var r1 = Number(trim(pc, 1).replace(/,/g, ''));
    var fb = [{ value: Number(trim(N / m * 100, 1).replace(/,/g, '')), hint: 'That is the total divided by the number found. Divide the number found by the total: ' + m + ' ÷ ' + N + ' × 100.' },
      { value: Number(trim((N - m) / N * 100, 1).replace(/,/g, '')), hint: 'That is the percent that did not match. The question asks for the percent found.' }];
    if (r1 !== pc) fb.push({ value: Math.floor(pc * 10) / 10 === r1 ? Math.ceil(pc * 10) / 10 : Math.floor(pc * 10) / 10, hint: 'Round to one decimal place: look at the second decimal digit.' });
    return {
      type: 'number', level: level,
      prompt: '<p>' + cx.list + ' (fictional) has ' + N + ' entries. The crew checked each one against the ' + cx.ck + '. ' + m + ' entries are ' + cx.ok + '.</p><p>What percent of the entries were found in the right place? Round to one decimal place.</p>',
      answer: r1, dp: 1, tol: 0.05, unit: '%', units: ['%'],
      steps: [['Found ÷ total × 100', m + ' ÷ ' + N + ' × 100 = ' + trim(pc, 1) + '%']],
      answerText: trim(pc, 1) + '% of the entries are in the right place.',
      feedback: fb
    };
  }
  P.register({
    id: 'problem-solving-data-check',
    skill: 'problem-solving',
    title: 'Check map data before you trust it',
    level: 1,
    levels: [1, 2],
    forms: ['sort', 'percent'],
    make: function (R, level, opts) {
      var form = (opts && opts.form) || R.pick(['sort', 'percent']);
      if (form === 'sort') { var it = dcSort(R, level); it.level = level; return it; }
      return dcPercent(R, level);
    }
  });

  /* ---------------- some cuts are not yours to make (lesson 18 append) ---------------- */
  /* Not allowed cards carry the BC Building Code 2024, Division B, Part 9 Article checked on 2026-11-09 (local copy of
     the published code). The house is a new single house in BC, outside the City of Vancouver. */
  var SVB = ['Owner’s choice', 'Designer and owner sign off', 'Not allowed: code'];
  var SVC = [
    { t: 'Cheaper tile in the main bathroom', b: 0, why: 'it changes the finish only, so the owner decides' },
    { t: 'Drop the second barbecue on the deck', b: 0, why: 'it is an extra the owner asked for, so the owner decides' },
    { t: 'Plain trim instead of crown moulding', b: 0, why: 'it changes the finish only, so the owner decides' },
    { t: 'Vinyl plank floors instead of hardwood', b: 0, why: 'it changes the finish only, so the owner decides' },
    { t: 'Paint the walls instead of wallpaper', b: 0, why: 'it changes the finish only, so the owner decides' },
    { t: 'Skip the garden shed this year', b: 0, why: 'it is an extra the owner can add later, so the owner decides' },
    { t: 'Basic faucets instead of designer faucets', b: 0, why: 'it changes the fixtures’ look only, so the owner decides' },
    { t: 'A 100 mm garage slab instead of the 125 mm on the drawings', b: 1, why: 'it changes the structure on the drawings, so the designer checks it and the owner agrees' },
    { t: 'A smaller living room window', b: 1, why: 'it changes the drawings and the wall framing, so the designer checks it and the owner agrees' },
    { t: 'A smaller beam over the kitchen opening', b: 1, why: 'it changes the structure on the drawings, so the designer checks it and the owner agrees' },
    { t: 'Wider spacing between the roof trusses', b: 1, why: 'it changes the structure on the drawings, so the designer checks it and the owner agrees' },
    { t: 'Sawn lumber joists instead of engineered joists', b: 1, why: 'it changes the structure on the drawings, so the designer checks it and the owner agrees' },
    { t: 'Move the stair to the other wall', b: 1, why: 'it changes the layout on the drawings, so the designer checks it and the owner agrees' },
    { t: 'Leave out the smoke alarms', b: 2, art: '9.10.19.1', rule: 'smoke alarms are required in each dwelling unit' },
    { t: 'No guard on the deck, 1.5 m above the ground', b: 2, art: '9.8.8.1', rule: 'a guard is required where a walking surface is more than 600 mm above the surface beside it' },
    { t: 'No handrail on the 12-riser basement stair', b: 2, art: '9.8.7.1', rule: 'handrails are required on stairs, and the exemption for a house is only for interior stairs with not more than 2 risers' },
    { t: 'A fixed, non-opening pane as the only bedroom window, with no sprinklers and no outside door', b: 2, art: '9.9.10.1', rule: 'each bedroom in a suite without sprinklers needs at least one outside window or door that opens from the inside without keys or tools' },
    { t: 'No carbon monoxide alarm near the bedrooms in a house with a gas furnace', b: 2, art: '9.32.4.2', rule: 'where a fuel-burning appliance is in the suite, a CO alarm goes inside each bedroom or within 5 m of each bedroom door' },
    { t: 'No insulation in the ceiling below the cold attic', b: 2, art: '9.25.2.1', rule: 'ceilings between heated space and unheated space must be insulated' },
    { t: 'Leave out the house’s mechanical ventilation system', b: 2, art: '9.32.3.1', rule: 'every dwelling unit supplied with electrical power needs a mechanical ventilation system' }
  ];
  function svSort(R) {
    var cards = R.shuffle(R.sample(SVC.filter(function (c) { return c.b === 0; }), 2).concat(R.sample(SVC.filter(function (c) { return c.b === 1; }), 2), R.sample(SVC.filter(function (c) { return c.b === 2; }), 2)));
    return sortItem({
      prompt: '<p>Cedar Flats Builders (fictional) is building a new house in BC, outside the City of Vancouver (it has its own building bylaw). The price is over the owner’s budget, and the crew lists ideas to save money. Sort each idea.</p><ul><li><b>Owner’s choice:</b> the owner can say yes or no.</li><li><b>Designer and owner sign off:</b> it changes the drawings, so the designer checks it still works and the owner agrees.</li><li><b>Not allowed: code:</b> the BC Building Code requires it, so nobody can cut it.</li></ul>',
      legend: 'Who can say yes to this saving?', buckets: SVB,
      cards: cards.map(function (c) {
        if (c.b !== 2) return { t: c.t, b: c.b, why: c.why };
        var cite = 'BC Building Code 2024, Division B, Article ' + c.art + ': ' + c.rule + '.';
        return { t: c.t, b: 2, why: 'not allowed. ' + cite, no: { 0: q(c.t) + ' is not the owner’s choice. ' + cite, 1: q(c.t) + ' cannot be signed off by anyone. ' + cite } };
      })
    });
  }
  P.register({
    id: 'problem-solving-save-or-cut-corner',
    skill: 'problem-solving',
    title: 'Save money or cut a corner',
    level: 2,
    levels: [2],
    forms: ['classify'],
    make: function (R) { return svSort(R); }
  });

  /* ---------------- level three quotes (lesson 24) ---------------- */
  /* Levelled price = the quote + an allowance for each scope item it leaves out. The lowest levelled price wins. */
  /* Each job: the range of a full-scope price, and for each scope row its name, the words used for it in a sentence,
     and its allowance as a share of the job's base price (low and high percent). Allowances scale with the job, so a
     big job carries big allowances, and each row costs what that item costs (job data, rounded to $100). */
  var QJ = [
    { job: 'steel stairs and railings for a two-storey building', base: [60000, 110000], rows: [['Shop drawings', 'the shop drawings', 4, 7], ['Galvanizing', 'the galvanizing', 7, 12], ['Delivery to site', 'the delivery to site', 1, 2.5], ['Installation', 'the installation', 18, 28], ['Touch-up paint', 'the touch-up paint', 1, 2], ['Engineer’s letter', 'the engineer’s letter', 2, 4]] },
    { job: 'a pump install at a shop', base: [20000, 40000], rows: [['Pump and motor', 'the pump and motor', 30, 40], ['Concrete pad', 'the concrete pad', 4, 7], ['Piping hookup', 'the piping hookup', 12, 18], ['Wiring by an electrician', 'the wiring by an electrician', 8, 13], ['Start-up test', 'the start-up test', 2, 4], ['Removal of the old pump', 'the removal of the old pump', 3, 6]] },
    { job: 'a chain-link fence around a yard', base: [25000, 60000], rows: [['Posts set in concrete', 'the posts set in concrete', 20, 28], ['Fabric and top rail', 'the fabric and top rail', 24, 32], ['Two swing gates', 'the two swing gates', 8, 12], ['Asphalt saw-cut and patch', 'the asphalt saw-cut and patch', 1.5, 3], ['Barbed wire top', 'the barbed wire top', 5, 8], ['Spoil hauling', 'the spoil hauling', 1.5, 3]] },
    { job: 'drywall in a small office fit-out', base: [30000, 80000], rows: [['Board and screws', 'the board and screws', 22, 30], ['Taping and filling', 'the taping and filling', 14, 20], ['Corner bead', 'the corner bead', 1.5, 3], ['Sanding', 'the sanding', 5, 8], ['Primer coat', 'the primer coat', 6, 9], ['Clean-up and disposal', 'the clean-up and disposal', 2, 4]] }
  ];
  function to100(v) { return Math.round(v / 100) * 100; }
  function qlBuild(R, level) {
    for (var t = 0; t < 4000; t++) {
      var j = R.pick(QJ), nr = level === 3 ? 6 : 5, jr = j.rows.slice(0, nr);
      var base = R.step(j.base[0], j.base[1], 1000);
      var allow = jr.map(function (r) { return to100(base * R.int(Math.round(r[2] * 10), Math.round(r[3] * 10)) / 1000); });
      /* Each sub prices the full scope near the base, then leaves some items out and takes part of their cost off. */
      var qs = range(3).map(function (k) {
        var full = R.step(Math.round(base * 0.94 / 100) * 100, Math.round(base * 1.06 / 100) * 100, 100);
        var nx = R.int(0, level === 3 ? 2 : 1), out = R.sample(range(nr), nx).sort(function (a, b) { return a - b; });
        var add = sum(out.map(function (r) { return allow[r]; })), p = full - to100(add * R.pick([0.5, 0.6, 0.7, 0.8]));
        return { n: 'ABC'.charAt(k), p: p, out: out, add: add, lev: p + add };
      });
      var lowP = qs.slice().sort(function (a, b) { return a.p - b.p; }), lowL = qs.slice().sort(function (a, b) { return a.lev - b.lev; });
      if (lowP[0].p === lowP[1].p || lowP[1].p === lowP[2].p || lowL[0].lev === lowL[1].lev || lowL[1].lev === lowL[2].lev) continue;
      /* The lowest sticker price leaves something out and is not the lowest once levelled. */
      if (lowP[0] === lowL[0] || !lowP[0].out.length) continue;
      if (!qs.some(function (qq) { return !qq.out.length; }) && level === 2) continue;
      return { j: j, rows: jr.map(function (r) { return r[0]; }), lo: jr.map(function (r) { return r[1]; }), allow: allow, qs: qs, win: lowL[0], cheap: lowP[0] };
    }
    return null;
  }
  function qlIntro(x) {
    var grid = U.table(['Scope item', 'A', 'B', 'C'], x.rows.map(function (r, i) {
      return [r + ', allow $' + U.fmt(x.allow[i], 0)].concat(x.qs.map(function (qq) { return qq.out.indexOf(i) >= 0 ? 'Out' : 'In'; }));
    }), 'In: the quote includes it. Out: left out. The allowance is what it costs to add.');
    return '<p>A general contractor (fictional) has three quotes for ' + x.j.job + ': A $' + U.fmt(x.qs[0].p, 0) + ', B $' + U.fmt(x.qs[1].p, 0) + ', C $' + U.fmt(x.qs[2].p, 0) + '. The estimator set an allowance for each scope item (job data).</p>' + grid;
  }
  function qlSteps(x) {
    return x.qs.map(function (qq) {
      return ['Quote ' + qq.n, qq.out.length ? '$' + U.fmt(qq.p, 0) + ' + ' + qq.out.map(function (r) { return '$' + U.fmt(x.allow[r], 0); }).join(' + ') + ' (' + qq.out.map(function (r) { return x.lo[r]; }).join(', ') + ') = $' + U.fmt(qq.lev, 0) : 'Leaves nothing out: $' + U.fmt(qq.p, 0)];
    }).concat([['Lowest levelled', 'Quote ' + x.win.n + ' at $' + U.fmt(x.win.lev, 0) + '.']]);
  }
  function qlTable(R, x, level) {
    var cell = function (v) { return { answer: v, dp: 0, tol: 0.5, unit: '$', units: ['$'] }; }, fb = [];
    x.qs.forEach(function (qq, k) {
      var inc = range(x.rows.length).filter(function (r) { return qq.out.indexOf(r) < 0; });
      var r = inc[0];
      fb.push({ cell: 2 * k, value: qq.add + x.allow[r], hint: 'Quote ' + qq.n + ' already includes ' + x.lo[r] + ', so add nothing for it. Add only the items marked Out.' });
      if (qq.out.length) fb.push({ cell: 2 * k + 1, value: qq.p, hint: 'Quote ' + qq.n + ' leaves something out. Levelled price = quote + what you added.' });
      fb.push({ cell: 2 * k + 1, value: qq.p + qq.add + x.allow[r], hint: 'Quote ' + qq.n + ' already includes ' + x.lo[r] + '. Add only the items marked Out.' });
    });
    return {
      type: 'table', level: level,
      prompt: qlIntro(x) + '<p>Level the quotes: for each one, add the allowance for every item it leaves out.</p>',
      caption: 'Levelled prices, in dollars',
      head: ['Quote', 'Added', 'Levelled'],
      rows: x.qs.map(function (qq) { return [qq.n + ' ($' + U.fmt(qq.p, 0) + ')', cell(qq.add), cell(qq.lev)]; }),
      steps: qlSteps(x),
      answerText: x.qs.map(function (qq) { return qq.n + ' $' + U.fmt(qq.lev, 0); }).join(', ') + '. Quote ' + x.win.n + ' is lowest once levelled.',
      feedback: fb
    };
  }
  function qlPick(R, x, level) {
    var fb = [];
    x.qs.forEach(function (qq, k) {
      if (qq === x.win) return;
      fb.push({ choice: k, hint: qq === x.cheap ? 'Quote ' + qq.n + ' has the lowest price on paper, but it leaves out ' + qq.out.map(function (r) { return x.lo[r]; }).join(' and ') + '. Levelled, it costs $' + U.fmt(qq.lev, 0) + ', more than $' + U.fmt(x.win.lev, 0) + '.'
        : 'Quote ' + qq.n + ' levelled is $' + U.fmt(qq.lev, 0) + ', more than $' + U.fmt(x.win.lev, 0) + ' for quote ' + x.win.n + '.' });
    });
    return {
      type: 'choice', level: level,
      prompt: qlIntro(x) + '<p>Level the quotes. Which quote is the lowest once every quote covers the same scope?</p>',
      legend: 'The lowest levelled quote', options: x.qs.map(function (qq) { return 'Quote ' + qq.n; }), answer: x.qs.indexOf(x.win),
      steps: qlSteps(x),
      answerText: 'Quote ' + x.win.n + ', at $' + U.fmt(x.win.lev, 0) + ' levelled.',
      feedback: fb
    };
  }
  P.register({
    id: 'problem-solving-quote-levelling',
    skill: 'problem-solving',
    title: 'Level three quotes',
    level: 2,
    levels: [2, 3],
    forms: ['table', 'pick'],
    make: function (R, level, opts) {
      var form = (opts && opts.form) || R.pick(['table', 'pick']), x = qlBuild(R, level);
      return form === 'table' ? qlTable(R, x, level) : qlPick(R, x, level);
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
