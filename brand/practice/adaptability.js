/* Adaptability practice generators for the IS4S practice engine (brand/practice.js).
   adaptability-retro-sort: sort Friday crew review notes into keep, stop, try, or "blames a person" (lesson 15).
   adaptability-retro-steps: put the six steps of a crew review in order (lesson 15).
   adaptability-debrief-sort: sort statements from a finished job under the four debrief questions (lesson 15).
   adaptability-change-size-sort: small, big or deep change (lesson 16).
   adaptability-change-curve-match: match what people say to the four stages of a change, or order the stages (lesson 16).
   adaptability-readiness-score: group and overall averages of 1 to 5 readiness ratings (lesson 16).
   adaptability-adoption-rate: percent of a crew using a new way each week, percentage points, first week at target (lesson 16).
   adaptability-change-message-gap: find the missing part of a six-part change announcement (lesson 16).
   adaptability-learning-stage: follow, adjust, or improve and teach (lesson 10).
   adaptability-swot-sort: strengths, weaknesses, opportunities and threats (lesson 14).
   All companies, people, jobs and numbers are fictional and written by ACCESS. */
(function (root) {
  'use strict';
  var P = root.IS4SPractice || (typeof require === 'function' ? require('../practice.js') : null);
  var U = P.util, esc = U.esc, trim = U.trim;
  function q(s) { return '‘' + String(s).replace(/\.$/, '') + '’'; }
  function then(list) { return list.map(function (t, i) { return i ? t.charAt(0).toLowerCase() + t.slice(1) : t; }).join(', then '); }

  /* Build a classify item from cards [{ text, b }]. hint(card, chosenBucket) gives the hint for a wrong bucket. */
  function classify(R, cards, buckets, prompt, legend, hint, extraSteps) {
    cards = R.shuffle(cards);
    var fb = [];
    cards.forEach(function (c, ci) {
      buckets.forEach(function (_, bi) { if (bi !== c.b) { var h = hint(c, bi); if (h) fb.push({ card: ci, bucket: bi, hint: h }); } });
    });
    return {
      type: 'classify',
      prompt: prompt,
      legend: legend,
      cards: cards.map(function (c) { return c.text; }),
      buckets: buckets.slice(),
      answer: cards.map(function (c) { return c.b; }),
      steps: buckets.map(function (b, bi) {
        var list = cards.filter(function (c) { return c.b === bi; }).map(function (c) { return c.text; });
        return [b, list.length ? list.join(' | ') : 'none'];
      }).concat(extraSteps || []),
      answerText: buckets.map(function (b, bi) {
        var list = cards.filter(function (c) { return c.b === bi; }).map(function (c) { return q(c.text); });
        return b + ': ' + (list.length ? list.join(', ') : 'none');
      }).join('. ') + '.',
      feedback: fb
    };
  }
  /* Take n cards from each bucket's bank. */
  function perBucket(R, bank, counts) {
    var out = [];
    bank.forEach(function (list, b) { R.sample(list, counts[b]).forEach(function (x) { out.push(typeof x === 'string' ? { text: x, b: b } : Object.assign({ b: b }, x)); }); });
    return out;
  }

  /* ================= lesson 15: crew review notes ================= */
  /* Each note: [text, crews it fits]. F framing, S steel fabrication, P pipe, C concrete forming. A crew only gets notes from its own trade. */
  var ALL = 'FSPC';
  var RETRO = [
    [ // keep doing
      ['The 7:00 huddle at the gang box got us started on time every day.', ALL],
      ['The lumber drop came stacked in the order we needed it.', 'FC'],
      ['Pre-cutting all the blocking on Monday saved time all week.', 'F'],
      ['Putting the drawings in plastic sleeves kept them clean and dry.', ALL],
      ['Calling the inspector the day before meant no waiting on Thursday.', 'FPC'],
      ['Labelling each spool with chalk made the fit-up fast.', 'P'],
      ['Charging every battery at lunch meant no dead drills in the afternoon.', ALL],
      ['Checking the layout twice before cutting meant no wasted studs.', 'F'],
      ['Sharing one truck to the supply yard saved two trips.', ALL],
      ['The tool sign-out board meant we found the laser level in a minute.', ALL],
      ['Oiling the form panels the day before made stripping fast.', 'C'],
      ['Tacking each bracket in the jig first kept every rail the same.', 'S']
    ],
    [ // stop doing
      ['Saws and cords were left out in the rain twice this week.', 'FPC'],
      ['We waited 40 minutes for the forklift because nobody booked it.', ALL],
      ['The grinder discs ran out on Wednesday and nobody had ordered more.', 'SP'],
      ['Two railings had to be re-welded because the jig moved.', 'S'],
      ['We cut six studs from the old drawing revision.', 'F'],
      ['Scrap piled up at the door and blocked the walkway.', ALL],
      ['We made three trips to the supplier for fittings we could have ordered once.', 'P'],
      ['The hazard card was filled in after the work started on Tuesday.', ALL],
      ['Nobody checked the delivery, and a cracked joist got framed into the floor.', 'F'],
      ['Ladders were left standing in the walkway overnight.', ALL],
      ['Form ties went missing and held up the pre-pour check.', 'C']
    ],
    [ // try next week
      ['Try booking the forklift the afternoon before.', ALL],
      ['Try a tarp over the tools at the end of every shift.', 'FPC'],
      ['Try a sign-out sheet for the mag drill.', 'SP'],
      ['Try a 10-minute clean-up at 2:50 every day.', ALL],
      ['Try ordering grinder discs when the box is half empty.', 'SP'],
      ['Try checking the drawing revision at the morning huddle.', ALL],
      ['Try a second chop saw station near the lumber stack.', 'F'],
      ['Try counting every delivery against the packing slip.', ALL],
      ['Try a scrap bin at each work area.', ALL],
      ['Try clamping the jig to the table before each weld.', 'S'],
      ['Try counting the form ties into a bucket at each wall.', 'C'],
      ['Try staging the fittings for each spool in a labelled bin.', 'P']
    ],
    [ // blames a person
      ['Dave is careless with the tools.', ALL],
      ['The new apprentice is too slow.', ALL],
      ['Sam never listens.', ALL],
      ['Jesse is lazy.', ALL],
      ['The office never tells us anything.', ALL],
      ['Kim always loses the tape measures.', ALL],
      ['The welders in bay 2 don’t care about quality.', 'S'],
      ['The foreman plays favourites.', ALL],
      ['Tyler wrecks every blade he touches.', ALL],
      ['The plumbers are useless.', 'FC']
    ]
  ];
  var RETRO_B = ['Keep doing', 'Stop doing', 'Try next week', 'Blames a person: rewrite it'];
  var RETRO_CREW = [{ t: 'A framing crew at Stonebridge Builders', k: 'F' }, { t: 'A fabrication crew at Coastline Steel Works', k: 'S' }, { t: 'A pipe crew at Northshore Pipe and Steel', k: 'P' }, { t: 'A forming crew at Lakeview Concrete Forming', k: 'C' }];
  function retroHint(c, b) {
    var t = q(c.text);
    if (c.b === 3) {
      if (b === 1) return t + ' blames a person. Say what happened, not who you think is the problem. Rewrite it as a fact about the work.';
      return t + ' names a person, not the work. It cannot be kept or tried until it is rewritten as a fact about the work.';
    }
    if (b === 3) return t + ' is about the work, not a person. It does not need rewriting.';
    if (c.b === 0) return b === 1 ? t + ' worked and saved time or trouble, so the crew keeps doing it.' : t + ' already happened and worked. Try next week is for new ideas to test.';
    if (c.b === 1) return b === 0 ? t + ' cost time, money or safety, so the crew wants to stop it.' : t + ' already happened and caused a problem. Put it under stop doing, then write a try that fixes it.';
    return t + ' is a new idea to test for one week, so it goes under try next week.';
  }
  P.register({
    id: 'adaptability-retro-sort',
    skill: 'adaptability',
    title: 'Sort the crew review notes',
    level: 1,
    levels: [1],
    make: function (R) {
      var crew = R.pick(RETRO_CREW);
      var bank = RETRO.map(function (list) { return list.filter(function (x) { return x[1].indexOf(crew.k) >= 0; }).map(function (x) { return x[0]; }); });
      var cards = perBucket(R, bank, [2, 2, 2, 2]);
      return classify(R, cards, RETRO_B,
        '<p>' + crew.t + ' (fictional) wrote these notes at its Friday review. Sort each note into a column. A note that blames a person goes in its own column so it can be rewritten about the work.</p>',
        'Where does each note go?', retroHint,
        [['Check', 'Keep is what worked, stop is what caused a problem, try is a new idea for next week. A note that names a person instead of the work gets rewritten first.']]);
    }
  });

  /* ================= lesson 15: the six review steps ================= */
  var STEPS1 = ['Look at what happened this week', 'Sort the notes into keep doing, stop doing and try next week', 'Vote on the notes that matter most', 'Pick no more than three tries', 'Give each try an owner and a measure', 'Check the tries at next week’s review'];
  var RJOBS = [
    { co: 'Stonebridge Builders', work: 'duplex framing', measure: 'nights the lumber stack was covered, out of 5', n: 'two' },
    { co: 'Coastline Steel Works', work: 'handrail orders in the shop', measure: 'times the shop ran out of grinder discs', n: 'two' },
    { co: 'Quorvale Mechanical', work: 'boiler room piping', measure: 'minutes spent waiting for the pipe threader', n: 'three' },
    { co: 'Lakeview Concrete Forming', work: 'wall forms on level 2', measure: 'form ties found missing at the pre-pour check', n: 'three' },
    { co: 'Riverbend Decks', work: 'two backyard decks', measure: 'deliveries checked against the packing slip, out of all deliveries', n: 'two' },
    { co: 'Northshore Pipe and Steel', work: 'pipe spools for the pump room', measure: 'spools that left the shop with their tag on, out of all spools', n: 'two' },
    { co: 'Stonebridge Builders', work: 'drywall on the third floor', measure: 'mornings the crew waited for the hoist', n: 'three' },
    { co: 'Coastline Steel Works', work: 'steel stairs for the clinic', measure: 'stringers that had to be cut twice', n: 'two' },
    { co: 'Quorvale Mechanical', work: 'washroom rough-ins', measure: 'trips back to the supplier', n: 'three' }
  ];
  var RCREWS1 = ['Stonebridge Builders', 'Coastline Steel Works', 'Quorvale Mechanical', 'Lakeview Concrete Forming', 'Riverbend Decks', 'Northshore Pipe and Steel'];
  function stepsFor(R, level) {
    if (level === 1) return { job: null, co: R.pick(RCREWS1), items: STEPS1.slice() };
    var j = R.pick(RJOBS);
    return { job: j, items: [
      'Look back at what happened on the ' + j.work + ' this week',
      'Sort the notes into keep doing, stop doing and try next week',
      'Vote with 3 dots each on the notes that matter most',
      'Pick no more than ' + j.n + ' tries',
      'Give each try one owner and a measure, such as ' + j.measure,
      'Check the tries at the start of next Friday’s review'
    ] };
  }
  P.register({
    id: 'adaptability-retro-steps',
    skill: 'adaptability',
    title: 'Put the crew review steps in order',
    level: 1,
    levels: [1, 2],
    make: function (R, level) {
      var s = stepsFor(R, level), it = s.items;
      var fb = [
        { pair: [0, 1], hint: 'Look at what happened before you sort anything. The notes come from the week.' },
        { pair: [1, 2], hint: 'Sort the notes first, so the crew can see what it is voting on.' },
        { pair: [2, 3], hint: 'The vote tells you which tries to pick. Vote first, then pick.' },
        { pair: [0, 3], hint: 'Choose fixes after you know the facts. Look at what happened first.' },
        { pair: [3, 4], hint: 'Pick the tries first. Then each one gets an owner and a measure.' },
        { pair: [4, 5], hint: 'The check comes last, next week, once each try has an owner and a measure to check against.' },
        { pair: [3, 5], hint: 'A try with no check next week is a wish. The check is the last step.' }
      ];
      return {
        type: 'order',
        level: level === 1 ? 1 : 2,
        prompt: '<p>' + (s.job ? 'A crew at ' + s.job.co + ' (fictional) runs a 15-minute review every Friday on the ' + s.job.work + '.' : 'A crew at ' + s.co + ' (fictional) runs a 15-minute review every Friday.') + ' Put the six steps of the review in order.</p>',
        legend: 'First step to last. Use the arrow buttons to move a step up or down.',
        items: it,
        steps: it.map(function (t, i) { return ['Step ' + (i + 1), t]; }),
        answerText: then(it) + '.',
        feedback: fb
      };
    }
  });

  /* ================= lesson 15: the end-of-job debrief ================= */
  var DEBRIEF = [
    { co: 'Riverbend Decks', job: 'a backyard deck', l: 1, s: [
      ['We planned 5 working days to build the deck.', 'We planned to pour the footings on Monday.', 'We planned one lumber delivery.'],
      ['The deck took 7 working days.', 'The footings were poured on Wednesday.', 'We needed a second lumber delivery.'],
      ['Rain on Monday and Tuesday stopped the footing pour.', 'The first lumber order was short 12 deck boards.', 'The owner added a step at the side door after we started.'],
      ['Next time we check the forecast before we book the pour.', 'Next time we count the order against the plan before it ships.', 'Next time we get any change from the owner in writing first.']
    ] },
    { co: 'Coastline Steel Works', job: 'a steel stair and handrail', l: 2, s: [
      ['The stair was scheduled for 3 days of shop work and 1 day on site.', 'The estimate had two welders on the job all week.', 'Install was set for the Friday after the paint dried.'],
      ['Shop work ran to 5 days.', 'One welder was pulled to another job for two days.', 'Install slipped to the next Tuesday.'],
      ['The site measurements were taken before the landing was poured, so the stringers were cut twice.', 'Two jobs were booked for the same welders in the same week.', 'The paint needed an extra day to cure in the cold shop.'],
      ['Next time we measure after the landing is poured.', 'Next time the shop schedule shows every job each welder is booked on.', 'Next time we allow one more day for paint in winter.']
    ] }
  ];
  var DEB_B = ['What we planned', 'What happened', 'Why they were different', 'What we will do next time'];
  var DEB_WHY = ['it says what the crew meant to do before the job started', 'it says what really went on', 'it gives a cause, the reason the plan and the result were different', 'it is a change the crew will make on the next job'];
  P.register({
    id: 'adaptability-debrief-sort',
    skill: 'adaptability',
    title: 'Sort the job debrief',
    level: 1,
    levels: [1, 2],
    make: function (R, level) {
      var j = level === 1 ? DEBRIEF[0] : R.pick(DEBRIEF);
      var cards = perBucket(R, j.s, [2, 2, 2, 2]);
      return classify(R, cards, DEB_B,
        '<p>' + j.co + ' (fictional) finished ' + j.job + '. The crew wrote these statements at the debrief. Put each one under the question it answers.</p>',
        'Which debrief question does each statement answer?',
        function (c) { return q(c.text) + ' goes under ' + DEB_B[c.b].toLowerCase() + ': ' + DEB_WHY[c.b] + '.'; },
        [['Check', 'Every cause under "why" should explain part of the gap between the plan and what happened.']]);
    }
  });

  /* ================= lesson 16: small, big or deep ================= */
  var SIZE = [
    [ // small
      'The sign-in sheet gets a column for the time you leave.',
      'A new sticker goes on each finished spool.',
      'The first aid kit moves from the trailer to the gang box.',
      'Timesheets are now due Thursday instead of Friday.',
      'The job number box moves to the top of the timesheet.',
      'The crew uses blue tape instead of chalk to mark cut lines.',
      'Coffee break moves from 9:30 to 9:45.',
      'The delivery slip now needs a second signature.',
      'A new form for signing out the company truck.',
      'One more question is added to the end-of-day checklist.'
    ],
    [ // big
      { text: 'Weld records move from paper travellers to a tablet app.', app: 1 },
      { text: 'The shop switches from stick welding to a wire-feed process every welder must learn.' },
      { text: 'The crew starts scheduling every shift in a new phone app.', app: 1 },
      { text: 'Site layout moves from tape and string lines to a robotic total station.' },
      { text: 'Drawings move from paper sets to tablets with a new markup program.', app: 1 },
      { text: 'The shop buys a CNC plasma table, and the fitters must learn to run it.' },
      { text: 'The crew switches from stick framing to setting factory-built wall panels with a crane.' },
      { text: 'Copper joints move from soldering to press fittings with a new tool.' },
      { text: 'Estimates move from a paper takeoff to new takeoff software.', app: 1 },
      { text: 'Hazard cards move from paper to a tablet app with photos.', app: 1 }
    ],
    [ // deep
      'Apprentices are now expected to stop the job when something is unsafe, where before only the foreman did.',
      'Near misses used to be shrugged off. Now everyone is expected to report every one.',
      'The shop used to reward speed above all. Now a weld that fails inspection counts against the whole crew.',
      'The crew used to hide mistakes from the boss. Now mistakes are named at the Friday review.',
      'Only journeypersons used to speak at meetings. Now apprentices are asked for ideas first.',
      'The crew believed asking questions made you look weak. Now the lead hand asks for questions at every huddle.',
      'Clean-up used to be the apprentice’s job. Now everyone cleans their own area.',
      'The shop used to blame the welder for every reject. Now it looks for the cause in the process first.',
      'Working through lunch used to be a badge of honour. Now breaks are taken and protected.',
      'The office and the crew used to work apart. Now office staff come to the Monday huddle.'
    ]
  ];
  var SIZE_B = ['Small: a new form or step, easy to undo', 'Big: a new way of working that needs new skills', 'Deep: changes what the crew believes is the right way'];
  function sizeHint(c, b) {
    var t = q(c.text);
    if (c.b === 1 && b === 0) return c.app ? 'A new app changes how everyone works and needs training, so it is big.' : t + ' needs new skills and training, so it is big, not small.';
    if (c.b === 1 && b === 2) return t + ' needs new skills, but it does not change what the crew believes is right. It is big.';
    if (c.b === 0 && b === 1) return t + ' is a new form or one new step. It is easy to learn and easy to undo, so it is small.';
    if (c.b === 0 && b === 2) return t + ' does not change what anyone believes. It is one new step, so it is small.';
    return t + ' changes what the crew believes is the right way to work, so it is deep. Deep changes take the longest.';
  }
  P.register({
    id: 'adaptability-change-size-sort',
    skill: 'adaptability',
    title: 'Small, big or deep change?',
    level: 2,
    levels: [2],
    make: function (R) {
      var counts = R.shuffle([3, 3, 2]);
      var cards = perBucket(R, SIZE, counts);
      return classify(R, cards, SIZE_B,
        '<p>A shop and its crews (fictional) are making these changes. Sort each change by size. The deeper the change, the longer people take to get used to it.</p>',
        'How big is each change?', sizeHint,
        [['Test', 'Small: one new step, easy to undo. Big: new skills and training for everyone. Deep: what the crew believes is right.']]);
    }
  });

  /* ================= lesson 16: the four stages ================= */
  var STAGES = ['Shock', 'Push-back', 'Trying it out', 'Committed'];
  var STAGE_DEF = ['surprise at hearing about the change', 'fighting the change or saying it will fail', 'using the new way and working out how', 'the new way is now the person’s own'];
  var STAGE_SIGN = ['shows surprise at hearing about the change', 'fights the change or says it will fail', 'shows the person using the new way and working out how', 'shows the new way is now the person’s own'];
  var QUOTES = [
    ['Wait, starting Monday? Nobody told us.', 'Since when are we doing this?', 'I just heard about this at lunch. Is it real?', 'Hold on, they’re getting rid of the paper sheets? All of them?', 'Nobody said a word about this until today.', 'This is the first I’ve heard of it.'],
    ['Paper worked fine for twenty years. This is a waste of time.', 'I’m not using that thing. Somebody else can.', 'Another new gadget from the office. It won’t last.', 'This is just so they can watch us more.', 'I’ve got real work to do. I don’t have time for this.', 'Nobody asked us. They never ask us.'],
    [{ text: 'Okay, show me how to attach the photo again.', ask: 1 }, { text: 'This is slow, but how do I fix a record if I tap the wrong stamp?', ask: 1 }, { text: 'I hate the small buttons. Is there a bigger setting?', ask: 1 }, { text: 'Let me try one on scrap before I do a real one.' }, { text: 'It took me ten minutes today. Who can show me the faster way?', ask: 1 }, { text: 'I did three records today. Two came out right.' }, { text: 'I keep the guide card next to me while I tap through each record.' }, { text: 'I used it for every weld today. It is getting quicker.' }],
    ['I’d never go back. I find an old record in ten seconds.', 'I showed the new guy how to do it this morning.', 'Honestly, I forget we ever used paper.', 'I put my hazard card in before I even get my coffee now.', 'When the tablet was down yesterday, I missed it.', 'I asked if we can use the app for our tool list too.']
  ];
  function stageHint(c, b) {
    var t = q(c.text);
    if (c.ask && b === 1) return t + ' complains, but it also asks how it works. Asking how it works is a sign of trying it out.';
    return t + ' ' + STAGE_SIGN[c.b] + ', so it fits ' + STAGES[c.b].toLowerCase() + '.';
  }
  var CURVE_CO = 'Northshore Pipe and Steel (fictional) has moved its weld records from paper to a tablet app.';
  var CURVE_ORDER_CO = [CURVE_CO, 'Stonebridge Builders (fictional) has moved its timesheets from paper to a phone app.', 'Quorvale Mechanical (fictional) has moved its daily reports from a notebook to a tablet app.', 'Coastline Steel Works (fictional) has moved its hazard cards from paper to a tablet app.', 'Lakeview Concrete Forming (fictional) has moved its pre-pour checklist from paper to a tablet app.'];
  /* Level 1 uses plain quotes only. Level 2 always deals a trying-out quote that also complains, which is the harder call. */
  function curveBank(level) {
    return QUOTES.map(function (list, k) {
      return list.map(function (x) { return typeof x === 'string' ? { text: x } : x; }).filter(function (x) { return k !== 2 || level === 2 ? true : !x.ask; });
    });
  }
  P.register({
    id: 'adaptability-change-curve-match',
    skill: 'adaptability',
    title: 'Match what people say to the stage of change',
    level: 1,
    levels: [1, 2],
    forms: ['match', 'classify', 'order'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = level === 1 ? 'match' : R.pick(['classify', 'classify', 'order']);
      if (form === 'order') {
        var items = STAGES.map(function (s, k) { return s + ': ' + STAGE_DEF[k]; });
        return {
          type: 'order',
          level: 1,
          prompt: '<p>' + R.pick(CURVE_ORDER_CO) + ' Most people on the crew go through four stages. Put them in the order people usually go through them.</p>',
          legend: 'First stage to last. Use the arrow buttons to move a stage up or down.',
          items: items,
          steps: items.map(function (t, i) { return ['Stage ' + (i + 1), t]; }),
          answerText: then(STAGES) + '.',
          feedback: [
            { pair: [0, 1], hint: 'Shock comes first: people hear about the change before they fight it.' },
            { pair: [1, 2], hint: 'Push-back usually comes before people start trying the new way.' },
            { pair: [2, 3], hint: 'People try the new way before it becomes their own.' },
            { pair: [0, 3], hint: 'Nobody is committed to a change they have just heard about. Shock comes first.' }
          ]
        };
      }
      if (form === 'match') {
        var bank = curveBank(level);
        var picks = bank.map(function (list, k) { var pool = k === 2 && level === 2 ? list.filter(function (x) { return x.ask; }) : list; return Object.assign({ b: k }, R.pick(pool)); });
        picks = R.shuffle(picks);
        var fb = [];
        picks.forEach(function (c, li) { STAGES.forEach(function (_, ri) { if (ri !== c.b) fb.push({ left: li, right: ri, hint: stageHint(c, ri) }); }); });
        return {
          type: 'match',
          level: level === 2 ? 2 : 1,
          prompt: '<p>' + CURVE_CO + ' Match what each crew member says to their stage.</p>',
          legend: 'Which stage is each person at?',
          left: picks.map(function (c) { return c.text; }),
          right: STAGES.slice(),
          answer: picks.map(function (c) { return c.b; }),
          steps: picks.map(function (c) { return [q(c.text), STAGES[c.b] + ': ' + STAGE_DEF[c.b]]; }),
          answerText: picks.map(function (c) { return q(c.text) + ': ' + STAGES[c.b]; }).join('. ') + '.',
          feedback: fb
        };
      }
      var counts = [1, 1, 1, 1];
      R.sample([0, 1, 2, 3], 2).forEach(function (k) { counts[k]++; });
      var cbank = curveBank(level), ccards = perBucket(R, cbank, counts);
      if (level === 2 && !ccards.some(function (c) { return c.ask; })) {
        var ti = ccards.map(function (c) { return c.b; }).indexOf(2);
        var askPool = cbank[2].filter(function (x) { return x.ask; });
        ccards[ti] = Object.assign({ b: 2 }, R.pick(askPool));
      }
      var citem = classify(R, ccards, STAGES,
        '<p>' + CURVE_CO + ' Sort what six crew members say into the four stages. Feeling shock and push-back is normal.</p>',
        'Which stage is each person at?', stageHint,
        [['Test', 'A question about how the new way works is a sign of trying it out, even when it comes with a complaint.']]);
      citem.level = level === 2 ? 2 : 1;
      return citem;
    }
  });

  /* ================= lesson 16: readiness scores ================= */
  var GROUPS = ['Apprentices', 'Journeypersons', 'Office', 'Subtrades'];
  function f2(x) { return U.fmt(x, 2); }
  function avg(a) { return a.reduce(function (s, x) { return s + x; }, 0) / a.length; }
  function sum(a) { return a.reduce(function (s, x) { return s + x; }, 0); }
  function readinessData(R, needUnequal) {
    for (var tries = 0; tries < 400; tries++) {
      var ng = R.int(3, 4), gs = GROUPS.slice(0, ng).map(function (name) {
        var n = R.int(3, 6), base = R.int(1, 4), r = [];
        for (var i = 0; i < n; i++) r.push(Math.max(1, Math.min(5, base + R.int(-1, 1) + (R.chance(0.3) ? 1 : 0))));
        return { name: name, r: r, a: avg(r) };
      });
      var avgs = gs.map(function (g) { return g.a; }), lo = Math.min.apply(null, avgs), hi = Math.max.apply(null, avgs);
      var nlo = avgs.filter(function (a) { return Math.abs(a - lo) < 1e-9; }).length, nhi = avgs.filter(function (a) { return Math.abs(a - hi) < 1e-9; }).length;
      if (nlo !== 1 || nhi !== 1 || hi - lo < 0.5) continue;
      var all = [].concat.apply([], gs.map(function (g) { return g.r; }));
      var overall = avg(all), avgOfAvgs = avg(avgs);
      if (needUnequal && Math.abs(overall - avgOfAvgs) < 0.08) continue;
      return { gs: gs, all: all, overall: overall, avgOfAvgs: avgOfAvgs, lo: avgs.indexOf(lo), hi: avgs.indexOf(hi) };
    }
    throw new Error('readiness data');
  }
  function readinessTable(d) {
    return U.table(['Group', 'People', 'Ratings'], d.gs.map(function (g) { return [g.name, String(g.r.length), g.r.join(', ')]; }), 'Ratings of “I see why we are changing”, 1 to 5');
  }
  function groupStep(g) { return [g.name, '(' + g.r.join(' + ') + ') ÷ ' + g.r.length + ' = ' + sum(g.r) + ' ÷ ' + g.r.length + ' = ' + f2(g.a)]; }
  var READY_INTRO = '<p>Before a new tablet app starts, a lead hand at Northshore Pipe and Steel (fictional) asks everyone to rate “I see why we are changing” from 1 (not at all) to 5 (completely).</p>';
  P.register({
    id: 'adaptability-readiness-score',
    skill: 'adaptability',
    title: 'Readiness check averages',
    level: 2,
    levels: [2],
    forms: ['group', 'overall', 'lowest'],
    make: function (R, level, opts) {
      var form = (opts && opts.form) || R.pick(['group', 'overall', 'lowest']);
      if (form === 'group') {
        var d = readinessData(R, false), k = R.int(0, d.gs.length - 1), g = d.gs[k], s = sum(g.r);
        return {
          type: 'number',
          prompt: READY_INTRO + readinessTable(d) + '<p>Find the average rating for the <b>' + g.name.toLowerCase() + '</b>, to 2 decimal places.</p>',
          label: 'Average for ' + g.name.toLowerCase(), answer: g.a, dp: 2, tol: 0.05,
          steps: [['Add the group’s ratings.', g.r.join(' + ') + ' = ' + s], ['Divide by the number of people in the group.', s + ' ÷ ' + g.r.length + ' = ' + f2(g.a)]],
          answerText: f2(g.a) + ' (' + s + ' ÷ ' + g.r.length + ')',
          feedback: [
            { value: s, hint: 'That is the total of the ratings. Divide it by the number of people in the group.' },
            { value: s / 5, hint: 'Divide by the number of people in the group, ' + g.r.length + ', not by 5, the top rating.' },
            { value: d.overall, hint: 'That is the average for everyone. The question asks for the ' + g.name.toLowerCase() + ' only.' }
          ]
        };
      }
      if (form === 'overall') {
        var d2 = readinessData(R, true), tot = sum(d2.all);
        return {
          type: 'number',
          prompt: READY_INTRO + readinessTable(d2) + '<p>Find the <b>overall</b> average for everyone, to 2 decimal places.</p>',
          label: 'Overall average', answer: d2.overall, dp: 2, tol: 0.05,
          steps: [['Add each group’s ratings.', d2.gs.map(function (g) { return g.name + ' ' + sum(g.r); }).join(', ')],
            ['Add the group totals, then divide by everyone. Brackets first.', '(' + d2.gs.map(function (g) { return sum(g.r); }).join(' + ') + ') ÷ ' + d2.all.length + ' = ' + tot + ' ÷ ' + d2.all.length + ' = ' + f2(d2.overall)],
            ['Why not average the group averages?', 'The groups are different sizes, so a small group would count as much as a big one.']],
          answerText: f2(d2.overall) + ' (' + tot + ' ÷ ' + d2.all.length + ')',
          feedback: [
            { value: d2.avgOfAvgs, hint: 'You averaged the group averages. The groups are different sizes, so add all the ratings and divide by all the people.' },
            { value: tot, hint: 'That is the total of all the ratings. Divide it by the number of people, ' + d2.all.length + '.' },
            { value: tot / d2.gs.length, hint: 'Divide by the number of people, ' + d2.all.length + ', not the number of groups.' }
          ]
        };
      }
      var d3 = readinessData(R, false), fb = [];
      d3.gs.forEach(function (g, i) {
        if (i === d3.lo) return;
        fb.push({ choice: i, hint: i === d3.hi ? 'The ' + g.name.toLowerCase() + ' have the highest average, ' + f2(g.a) + '. The group that needs the most help has the lowest.' : 'The ' + g.name.toLowerCase() + ' average ' + f2(g.a) + '. Find each group’s average and pick the lowest.' });
      });
      return {
        type: 'choice',
        prompt: READY_INTRO + readinessTable(d3) + '<p>Which group needs the most help to see why the shop is changing?</p>',
        legend: 'Choose one group.',
        options: d3.gs.map(function (g) { return g.name; }),
        answer: d3.lo,
        steps: d3.gs.map(groupStep).concat([['Lowest average', d3.gs[d3.lo].name + ', ' + f2(d3.gs[d3.lo].a)]]),
        answerText: d3.gs[d3.lo].name + ', with the lowest average, ' + f2(d3.gs[d3.lo].a) + '.',
        feedback: fb
      };
    }
  });

  /* ================= lesson 16: adoption rate ================= */
  var ADOPT = [
    { co: 'Northshore Pipe and Steel', what: 'filled in their hazard card on the tablet' },
    { co: 'Stonebridge Builders', what: 'put their timesheet in the phone app' },
    { co: 'Coastline Steel Works', what: 'used the new tool sign-out board' },
    { co: 'Quorvale Mechanical', what: 'logged their daily report in the app' },
    { co: 'Lakeview Concrete Forming', what: 'used the new pre-pour checklist' }
  ];
  function adoptData(R) {
    for (var t = 0; t < 500; t++) {
      var crew = R.int(6, 40), weeks = R.int(4, 6), target = R.step(60, 90, 5), u = [];
      var cur = Math.max(1, Math.round(crew * R.dec(0.15, 0.4, 2)));
      for (var w = 0; w < weeks; w++) { u.push(cur); cur = Math.min(crew, cur + R.int(0, Math.max(1, Math.round(crew * 0.25)))); }
      var first = -1;
      for (w = 0; w < weeks; w++) if (u[w] * 100 >= target * crew) { first = w; break; }
      if (first < 1) continue;
      if (u[0] === crew) continue;
      var inc = []; for (w = 1; w < weeks; w++) if (u[w] > u[w - 1]) inc.push(w);
      if (!inc.length) continue;
      return { crew: crew, weeks: weeks, target: target, u: u, first: first, inc: inc, pc: u.map(function (x) { return x / crew * 100; }) };
    }
    throw new Error('adoption data');
  }
  function f1(x) { return U.fmt(x, 1); }
  function adoptTable(d) {
    return U.table(['Week'].concat(d.u.map(function (_, i) { return String(i + 1); })), [['People using it (out of ' + d.crew + ')'].concat(d.u.map(String))]);
  }
  P.register({
    id: 'adaptability-adoption-rate',
    skill: 'adaptability',
    title: 'Count how many use the new way',
    level: 2,
    levels: [2],
    forms: ['percent', 'change', 'target'],
    make: function (R, level, opts) {
      var form = (opts && opts.form) || R.pick(['percent', 'change', 'target']);
      var d = adoptData(R), job = R.pick(ADOPT);
      var intro = '<p>' + job.co + ' (fictional) has a crew of ' + d.crew + '. Each week the lead hand counts how many people ' + job.what + '. The target on this job is ' + d.target + '%.</p>' + adoptTable(d);
      if (form === 'percent') {
        var w = R.int(0, d.weeks - 1), p = d.pc[w];
        return {
          type: 'number',
          prompt: intro + '<p>What percent of the crew used it in <b>week ' + (w + 1) + '</b>? Give one decimal place.</p>',
          label: 'Percent in week ' + (w + 1), answer: p, dp: 1, tol: 0.1, unit: '%', units: ['%'],
          steps: [['Percent using it = people using it ÷ crew × 100', d.u[w] + ' ÷ ' + d.crew + ' × 100 = ' + f1(p) + '%']],
          answerText: f1(p) + '%',
          feedback: [
            { value: d.crew / d.u[w] * 100, hint: 'You divided the crew by the users. Divide the people using it by the crew size, then multiply by 100.' },
            { value: d.u[w], hint: 'That is the number of people. Turn it into a percent: ' + d.u[w] + ' ÷ ' + d.crew + ' × 100.' },
            { value: d.u[w] / d.crew, hint: 'Multiply by 100 to turn the fraction into a percent.' }
          ]
        };
      }
      if (form === 'change') {
        var k = R.pick(d.inc), a = d.pc[k - 1], b = d.pc[k], pts = b - a;
        var r1 = function (x) { return Math.round(x * 10) / 10; }, viaRounded = Math.round((r1(b) - r1(a)) * 10) / 10;
        var acc = Math.abs(viaRounded - r1(pts)) > 0.05 ? [{ value: viaRounded, tol: 0.05, note: 'You subtracted the two rounded percents, ' + f1(b) + ' − ' + f1(a) + ' = ' + f1(viaRounded) + '. That route is right too. Subtracting the counts first gives ' + f1(pts) + '.' }] : [];
        return {
          type: 'number',
          prompt: intro + '<p>By how many <b>percentage points</b> did use go up from week ' + k + ' to week ' + (k + 1) + '? Give one decimal place.</p>',
          label: 'Change in percentage points', answer: pts, dp: 1, tol: 0.1, unit: 'percentage points', units: ['pp'], accept: acc,
          steps: [['Week ' + k + ' percent', d.u[k - 1] + ' ÷ ' + d.crew + ' × 100 = ' + f1(a) + '%'], ['Week ' + (k + 1) + ' percent', d.u[k] + ' ÷ ' + d.crew + ' × 100 = ' + f1(b) + '%'], ['Percentage points = (this week’s count − last week’s count) ÷ crew × 100', '(' + d.u[k] + ' − ' + d.u[k - 1] + ') ÷ ' + d.crew + ' × 100 = ' + f1(pts) + ' percentage points']],
          answerText: f1(pts) + ' percentage points (' + f1(a) + '% to ' + f1(b) + '%)',
          feedback: [
            { value: pts / a * 100, hint: 'That is the percent change. The question asks for percentage points: subtract last week’s percent from this week’s.' },
            { value: d.u[k] - d.u[k - 1], hint: 'That is the change in people. Turn each week into a percent first, then subtract.' },
            { value: b, hint: 'That is week ' + (k + 1) + '’s percent. Subtract week ' + k + '’s percent from it.' }
          ]
        };
      }
      var fb = [];
      d.u.forEach(function (_, i) {
        if (i === d.first) return;
        if (i === d.first - 1) fb.push({ choice: i, hint: 'Week ' + (i + 1) + ' is ' + f1(d.pc[i]) + '%, just below the ' + d.target + '% target. It has to be at or above the target.' });
        else if (i < d.first) fb.push({ choice: i, hint: 'Week ' + (i + 1) + ' is ' + f1(d.pc[i]) + '%, below the ' + d.target + '% target.' });
        else fb.push({ choice: i, hint: 'Week ' + (i + 1) + ' is at or above the target, but the crew got there earlier. Find the first week.' });
      });
      return {
        type: 'choice',
        prompt: intro + '<p>In which week did the crew <b>first</b> reach the ' + d.target + '% target?</p>',
        legend: 'Choose one week.',
        options: d.u.map(function (_, i) { return 'Week ' + (i + 1); }),
        answer: d.first,
        steps: d.u.map(function (x, i) { return ['Week ' + (i + 1), x + ' ÷ ' + d.crew + ' × 100 = ' + f1(d.pc[i]) + '%' + (i === d.first ? ', the first at or above ' + d.target + '%' : '')]; }),
        answerText: 'Week ' + (d.first + 1) + ', at ' + f1(d.pc[d.first]) + '%.',
        feedback: fb
      };
    }
  });

  /* ================= lesson 16: the six-part announcement ================= */
  var PARTS = ['What is changing', 'Why', 'What it means for you', 'When', 'What help you get', 'How to raise questions'];
  var PART_NEED = [
    'Without it, people do not know what they are being asked to do.',
    'Without the why, people keep the old way.',
    'Without it, each person wonders what they will lose and fills the gap with rumours.',
    'Without a date, nobody knows when the old way stops, so both ways run at once.',
    'Without help, the people worried about looking slow stay in push-back.',
    'Without a way to ask, questions turn into complaints in the truck.'
  ];
  var MSGS = [
    { co: 'Northshore Pipe and Steel', s: ['From Monday, every pre-task hazard card goes on the tablet, not on paper.', 'Paper cards get lost and wet, and the office does not see a hazard until Friday.', 'You answer the same questions you do now, on the tablet in the gang box.', 'Paper cards stop on Friday, and Monday is the first day on the tablet.', 'On Thursday at 2:00 we run a 20-minute practice, and there is a one-page guide in the trailer.', 'Ask me any time, or bring it to tomorrow’s huddle.'] },
    { co: 'Stonebridge Builders', s: ['From next week, timesheets go in the phone app, not on paper.', 'Paper timesheets get lost and pay comes out wrong.', 'You enter the same hours and job numbers you write now.', 'Paper stops this Friday, and the app starts Monday.', 'At lunch on Thursday I will show everyone how to enter a day.', 'If something does not work, tell me at the huddle and I will sort it out.'] },
    { co: 'Coastline Steel Works', s: ['Starting Monday, every power tool gets signed out on the board by the crib.', 'We lost two grinders and a mag drill last month, and nobody knew who had them.', 'You write your name and the time when you take a tool, and wipe it off when you bring it back.', 'The board goes up Friday, and we use it from Monday.', 'I will walk each of you through it the first time you take a tool.', 'If the board slows you down, tell me what is in the way and we will fix it.'] },
    { co: 'Lakeview Concrete Forming', s: ['For every crane lift on this job, we use radio channel 4 only.', 'Last week two crews talked over each other on channel 2 during a lift.', 'Riggers and the signal person switch to channel 4 before the first lift of the day.', 'This starts tomorrow at 7:00.', 'I have marked channel 4 on every radio, and there is a card on each radio with the steps.', 'Any questions, ask me before the first lift.'] },
    { co: 'Riverbend Decks', s: ['From now on, the last 15 minutes of each shift is clean-up for everyone.', 'Offcuts and screws on the lawn have cost us two callbacks this month.', 'You clean your own area and put your tools back in the trailer before you leave.', 'It starts today at 3:15.', 'There is a rake, a magnet sweeper and bins on every job now.', 'If 15 minutes is not enough on a job, tell me and we will look at it.'] },
    { co: 'Quorvale Mechanical', s: ['On new copper water lines, we switch from soldering to press fittings.', 'Pressing needs no open flame, so we stop needing hot work permits on those lines.', 'You learn the press tool and mark every pipe for depth before you press.', 'The first job with press fittings starts on the 15th.', 'Each of you gets a morning on the bench with the press tool and a journeyperson before the 15th.', 'Bring your questions to Friday’s toolbox talk, or call me.'] },
    { co: 'Coastline Steel Works', s: ['From Monday, scrap steel goes in three bins: plate, pipe, and mixed.', 'Sorted scrap sells for more, and the money goes to the shop’s safety boots fund.', 'You drop each offcut in the right bin instead of the one big bin.', 'The bins arrive Friday, and sorting starts Monday.', 'Each bin has a sign with photos of what goes in it.', 'If you are not sure where a piece goes, ask me or the shop lead.'] },
    { co: 'Stonebridge Builders', s: ['At the Kestrel Ridge lot, the daily log goes in the app, not the notebook.', 'The notebook gets left in the truck, and the office needs the log the same day.', 'You fill in the same weather, crew and work lines, plus one photo.', 'The notebook stops at the end of this week.', 'The lead hand will sit with each of you for your first log.', 'Questions go to the lead hand, or to the office line.'] }
  ];
  P.register({
    id: 'adaptability-change-message-gap',
    skill: 'adaptability',
    title: 'Find the missing part of the announcement',
    level: 2,
    levels: [2],
    make: function (R) {
      var m = R.pick(MSGS), miss = R.int(0, 5);
      var said = m.s.filter(function (_, k) { return k !== miss; });
      var fb = [];
      PARTS.forEach(function (p, k) { if (k !== miss) fb.push({ choice: k, hint: 'The announcement does cover ' + p.toLowerCase() + ': ' + q(m.s[k]) + '. Look for the part the crew would still be asking about.' }); });
      return {
        type: 'choice',
        prompt: '<p>A lead hand at ' + m.co + ' (fictional) announces a change at the morning huddle:</p><blockquote><p>' + said.map(esc).join(' ') + '</p></blockquote><p>A good announcement has six parts. Which part is missing?</p>',
        legend: 'Choose the missing part.',
        options: PARTS.slice(),
        shuffle: false,
        answer: miss,
        steps: PARTS.map(function (p, k) { return [p, k === miss ? 'Missing.' : q(m.s[k])]; }).concat([['Why the crew needs it', PART_NEED[miss]], ['What the lead hand could say', q(m.s[miss])]]),
        answerText: PARTS[miss] + '. ' + PART_NEED[miss] + ' For example: ' + q(m.s[miss]) + '.',
        feedback: fb
      };
    }
  });

  /* ================= lesson 10: three stages of learning a skill ================= */
  var LSTAGE_B = ['Follow', 'Adjust', 'Improve and teach'];
  var LSTAGE_DEF = ['doing the method exactly as shown and asking why', 'fitting the method to the job in front of you, with the journeyperson’s okay', 'finding a better way and showing others'];
  var LSTAGE = [
    [
      { text: 'A first-year carpenter cuts every stair stringer from the pattern the lead hand checked.', l: 1 },
      { text: 'A first-year welder runs each bead at the settings on the procedure sheet.', l: 1 },
      { text: 'A new apprentice reads each step in the manual and does them in order while the journeyperson watches.', l: 1 },
      { text: 'A first-year pipefitter marks every pipe for insertion depth, exactly as shown.', l: 1 },
      { text: 'A first-year electrician strips each wire to the length marked on the device.', l: 1 },
      { text: 'A first-year millwright follows the alignment steps in the manual one at a time.', l: 1 },
      { text: 'A first-year apprentice thinks tightening the flange bolts in a circle would be faster than the star pattern. The torque sheet sets the star pattern.', l: 2, spec: 1 },
      { text: 'A second-month apprentice wants to skip the lockout step because the machine is already switched off. The lockout procedure sets the steps.', l: 2, spec: 1 },
      { text: 'A first-year welder wants to turn the amperage past the range to go faster. The weld procedure sets the range.', l: 2, spec: 1 },
      { text: 'A new apprentice thinks the anchor bolt torque seems high and wants to use less. The drawing sets the torque.', l: 2, spec: 1 }
    ],
    [
      { text: 'A third-year pipefitter moves one hanger she was shown, staying inside the spacing on the drawing, to clear a duct, after the foreman agrees.', l: 1 },
      { text: 'A second-year carpenter fits the stair layout he learned to a landing that is 20 mm off, and checks it with the lead hand.', l: 1 },
      { text: 'A second-year welder changes her body position to weld overhead in a tight spot, after the journeyperson watches one weld.', l: 1 },
      { text: 'A third-year electrician routes conduit around a new beam in a way he was not taught, with the foreman’s okay.', l: 2 },
      { text: 'A second-year millwright uses a shorter wrench in a cramped housing and asks the journeyperson to check the first bolt.', l: 2 },
      { text: 'A third-year sheet metal apprentice changes the order she cuts the pieces to save material on an odd duct, and checks it with the lead hand.', l: 2 }
    ],
    [
      { text: 'A journeyperson welder writes a one-page setup sheet for the new wire feeder and walks two apprentices through it.', l: 1 },
      { text: 'A fourth-year carpenter builds a jig so every blocking piece is the same length, and shows the crew how to use it.', l: 1 },
      { text: 'A journeyperson pipefitter finds a faster way to stage fittings and teaches it at the Friday review.', l: 1 },
      { text: 'A lead hand turns the way she checks layout into a checklist the whole crew uses.', l: 2 },
      { text: 'A journeyperson millwright makes a short video of the coupling alignment for the new apprentices.', l: 2 },
      { text: 'A fourth-year electrician shows two first-years a neater way to dress wires in a panel and writes the steps down.', l: 2 }
    ]
  ];
  function lstageHint(c, b) {
    if (c.spec && b === 1) return 'The person wants to adjust, but a safety step or a spec value is never theirs to adjust alone. They should work at the follow stage: do it as written and ask why.';
    if (c.spec) return 'Changing a safety step or a spec value on your own is never improving. This person should work at the follow stage: do it as written and ask why.';
    return q(c.text) + ' shows ' + LSTAGE_DEF[c.b] + ', so it is ' + LSTAGE_B[c.b].toLowerCase() + '.';
  }
  P.register({
    id: 'adaptability-learning-stage',
    skill: 'adaptability',
    title: 'Follow, adjust, or improve and teach',
    level: 1,
    levels: [1, 2],
    make: function (R, level) {
      var bank = LSTAGE.map(function (list) { return list.filter(function (x) { return level === 2 || x.l === 1; }); });
      var counts = [2, 2, 2];
      var cards = perBucket(R, bank, counts);
      if (level === 2 && !cards.some(function (c) { return c.spec; })) {
        var spec = R.pick(LSTAGE[0].filter(function (x) { return x.spec; }));
        var k = cards.map(function (c) { return c.b; }).indexOf(0);
        cards[k] = Object.assign({ b: 0 }, spec);
      }
      return classify(R, cards, LSTAGE_B,
        '<p>Most people learn a trade skill in three stages: <b>follow</b> the method exactly, then <b>adjust</b> it to the job with the journeyperson’s okay, then <b>improve and teach</b> it. A safety step or a spec sequence is never yours to adjust on your own. At which stage should each person (fictional) be working?</p>',
        'Which stage should each person work at?', lstageHint,
        [['Rule', 'A safety step or a sequence in the spec or manual is followed exactly. A change to it needs approval at any stage.']]);
    }
  });

  /* ================= lesson 14: SWOT ================= */
  var SWOT_B = ['Strength', 'Weakness', 'Opportunity', 'Threat'];
  var SWOT = {
    pre: { who: 'A pre-apprentice planning the first year after this program', l: 1, s: [
      ['I have a valid driver’s licence and my own car.', 'I finished every assignment in this program on time.', 'I already have my first aid and fall protection tickets.', 'I am good at reading a tape measure in metric and imperial.', 'I have worked two summers on a framing crew.', 'I show up early and people know they can count on me.', 'I like working out takeoffs and my math is strong.', 'I learn new tools fast and like to try them first.'],
      ['I get nervous talking on the phone to people I don’t know.', 'My math is rusty. I still mix up fractions.', 'I have never written a resume.', 'I don’t have safety boots that fit yet.', 'I lose my temper when someone criticizes my work.', 'I am not used to getting up at 5:30.', 'I have never used a computer for anything but my phone.'],
      ['A big hospital project near here will need hundreds of trades workers.', 'A union near me is taking apprentice applications next month.', 'A local contractor offers a paid try-out week for pre-apprentices.', 'New schools are being built in my region.', 'A grant is open to help new apprentices buy tools.', 'My cousin’s company is looking for a helper this summer.', 'A new housing development is starting near my town.', 'A trades job fair comes to the community hall in March.'],
      ['Fewer companies are hiring first-years in my trade this winter.', 'Rents in the city keep going up.', 'The only bus to the industrial park stops running at 6 p.m.', 'House building is slowing down in my area.', 'A lot of experienced workers are applying for the same jobs.', 'Gas prices keep rising.', 'The big mill near town may close next year.']
    ] },
    biz: { who: 'The owner of a one-person drywall or welding business', l: 2, s: [
      ['I have my own truck and welder.', 'I have a Red Seal and ten years of experience.', 'My past clients send me referrals.', 'I can tape and finish faster than most crews I have worked with.', 'I keep clean, careful books.', 'I have no debt on my equipment.', 'Builders know I finish on time.'],
      ['I have never written a quote.', 'I only have one truck, so I cannot take two jobs at once.', 'I do not have a website or any online reviews.', 'I hate paperwork and fall behind on invoices.', 'I have only $3,000 saved for slow months.', 'I do not know how to price a job with a lot of risk.', 'My back gets sore on long ceiling jobs.', 'I have never hired a helper.'],
      ['Three builders are starting townhouse projects nearby.', 'A local plant wants a welder on call for repairs.', 'The city offers free business training for new owners.', 'Builders are short of finishers since two companies closed.', 'A farm supply store wants custom gates and racks.', 'More people are renovating older homes in my area.', 'A general contractor I worked for wants a sub for all its basements.'],
      ['Steel prices keep going up.', 'Two big drywall companies are cutting their prices to win work.', 'A builder I worked for went broke and never paid me.', 'New housing starts are slowing down.', 'Insurance costs for small contractors are rising.', 'A long wet winter could stop outside welding for weeks.', 'Fuel for my truck keeps getting more expensive.', 'A bigger shop just opened in town and is hiring away good helpers.']
    ] }
  };
  function swotHint(c, b) {
    var inside = c.b < 2, helps = c.b === 0 || c.b === 2, t = q(c.text);
    var base = t + ' is ' + (inside ? 'inside you or your business' : 'outside you, in the world around you,') + ' and it ' + (helps ? 'helps' : 'hurts') + ', so it is ' + (c.b === 2 ? 'an ' : 'a ') + SWOT_B[c.b].toLowerCase() + '.';
    if (!inside && b < 2) return t + ' is outside you, so it is ' + (c.b === 2 ? 'an opportunity' : 'a threat') + ', not a ' + SWOT_B[b].toLowerCase() + '.';
    if (c.b === 1 && b === 3) return 'A gap in your own skills or resources is inside you, so it is a weakness, even though it can hurt you. You can work on it.';
    return base;
  }
  P.register({
    id: 'adaptability-swot-sort',
    skill: 'adaptability',
    title: 'Sort a SWOT',
    level: 1,
    levels: [1, 2],
    make: function (R, level) {
      var ctx = level === 1 ? SWOT.pre : R.pick([SWOT.pre, SWOT.biz]);
      var cards = perBucket(R, ctx.s, [2, 2, 2, 2]);
      return classify(R, cards, SWOT_B,
        '<p>' + ctx.who + ' (fictional) wrote these statements. Sort each one into the SWOT. Ask two questions: is it inside me or outside me, and does it help or hurt?</p>',
        'Where does each statement go?', swotHint,
        [['Test', 'Inside and helps: strength. Inside and hurts: weakness. Outside and helps: opportunity. Outside and hurts: threat.']]);
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
