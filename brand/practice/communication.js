/* Communication practice generators for the IS4S practice engine (brand/practice.js).
   communication-stakeholder-grid: place the people a job touches on the power and interest grid, then say who to call first (lesson 14).
   communication-channel-pick: push, pull or interactive, and the best way to get a piece of news to someone (lesson 14).
   communication-effect-sort: sort what a job does into people, land and water, and money (lesson 14).
   communication-question-type: open, closed, works on any job, or leading (lesson 15).
   communication-interview-order: put the steps of a customer interview in order (lesson 15).
   communication-need-behind-request: match a customer's request to the need behind it (lesson 15).
   communication-said-or-needed: position or interest in a talk about an extra or a backcharge (lesson 4).
   All companies, jobs and people are fictional. */
(function (root) {
  'use strict';
  var P = root.IS4SPractice || (typeof require === 'function' ? require('../practice.js') : null);
  var U = P.util, esc = U.esc;
  function q(s) { return '‘' + String(s).replace(/[.?]$/, '') + '’'; }

  /* ---------------- stakeholder grid ---------------- */
  var CORNERS = ['Work closely with', 'Keep satisfied', 'Keep informed', 'Check in now and then'];
  function corner(p, i) { return p ? (i ? 0 : 1) : (i ? 2 : 3); }
  /* people: [name, power clue, interest clue, power (1 high), interest (1 high), tag]
     events: [what happens, kind] where kind is safety, env, ground (supervisor first) or sched (the contact first) */
  var SCEN = [
    { co: 'Northshore Pipe and Steel', job: 'is replacing a leaking cold-water riser in a four-storey apartment building. Water to one stack of suites and the ground-floor café is off from 9:00 to 12:00.',
      contact: 'The building manager', reg: 'The plumbing inspector', aff: 'Each tenant, one door at a time',
      people: [
        ['Building owner', 'Pays the invoice and can stop the job.', 'Owns the building and any water damage.', 1, 1],
        ['Building manager', 'Sets the shutoff time and holds the keys.', 'Takes every tenant complaint.', 1, 1],
        ['Northshore’s superintendent', 'Can change the crew and the date.', 'Runs the job day to day.', 1, 1],
        ['Tenants on the riser stack', 'Can only complain.', 'Have no water for three hours.', 0, 1],
        ['Café owner', 'Can only complain to the manager.', 'Cannot open without water.', 0, 1],
        ['School across the street', 'Can only call the manager.', 'Parents park on the same street at 8:30 and 3:00.', 0, 1],
        ['Neighbour in the house next door', 'Can only complain, loudly.', 'Hates the van parked by his driveway.', 0, 1, 'loud'],
        ['Plumbing inspector', 'Issues the permit and passes the work.', 'Visits once, for the pressure test.', 1, 0, 'insp'],
        ['Fire department', 'On this job, must be told before anyone works in the sprinkler shaft.', 'Never sees the site unless called.', 1, 0],
        ['Pipe supplier', 'Can hold up the job if the fittings come late.', 'One order among hundreds.', 1, 0],
        ['Owner’s insurance company', 'Can refuse to pay for leak damage.', 'Only hears about the job if something goes wrong.', 1, 0],
        ['City water department', 'On this job, only it may close the valve at the street.', 'Looks after the whole city.', 1, 0],
        ['Crew’s families', 'Cannot change the job.', 'Only need to know when the crew gets home.', 0, 0],
        ['Tenants on the other stacks', 'Cannot change the job.', 'Keep their water the whole time.', 0, 0]
      ],
      events: [
        ['The new riser section is the wrong size. The water will stay off until 2:00, not 12:00.', 'sched'],
        ['A tenant ducks under the barrier tape into the work area.', 'safety'],
        ['Grey water from the drained riser is running into the catch basin in the lane.', 'env']
      ] },
    { co: 'Lakeview Concrete Forming', job: 'is replacing a culvert where a road crosses a creek. The road is down to one lane for three weeks. A city transit bus stops beside the culvert.',
      contact: 'The city’s project contact', reg: 'The city road inspector', aff: 'Each house on the road, one at a time',
      people: [
        ['The city', 'Owns the road and pays the invoice.', 'Wants the road open fast.', 1, 1],
        ['Lakeview’s superintendent', 'Can change the crew and the dates.', 'Runs the job day to day.', 1, 1],
        ['Transit authority', 'Must approve any move of the bus stop at the culvert.', 'Its buses stop beside the work all day.', 1, 1],
        ['People in the houses on the road', 'Can only complain.', 'Drive the road twice a day.', 0, 1],
        ['School bus company', 'Cannot change the job.', 'Its bus uses the road every school day.', 0, 1],
        ['Gas station owner', 'Can only complain.', 'Loses customers during the lane closure.', 0, 1],
        ['Man who shouts at the flagger', 'Can only complain, loudly.', 'Hates waiting at the flagger.', 0, 1, 'loud'],
        ['City road inspector', 'Passes the work before the road reopens.', 'Visits twice.', 1, 0, 'insp'],
        ['Gas utility', 'Must mark its line before any digging.', 'Only cares that its line is safe.', 1, 0],
        ['Concrete supplier', 'Can hold up the pour if a truck is late.', 'One order among many.', 1, 0],
        ['Provincial permit office', 'Issued the permit for work near the creek.', 'Checks the site only if called.', 1, 0],
        ['Crew’s families', 'Cannot change the job.', 'Only need to know the crew’s hours.', 0, 0],
        ['Hikers on the creek trail', 'Cannot change the job.', 'Walk past on weekends, when no work happens.', 0, 0],
        ['Cyclists from the next town', 'Cannot change the job.', 'Ride this road once a month.', 0, 0]
      ],
      events: [
        ['The excavator brings up a shaped stone that looks like an old tool, and some flaked stone.', 'ground'],
        ['The creek below the work turns brown with silt.', 'env'],
        ['The lane closure will run two hours past the time in the letter to the houses.', 'sched']
      ] },
    { co: 'Stonebridge Builders', job: 'is renovating the lobby and main hallway of a 30-unit strata building. The lobby is closed for two weeks, and owners use the side door.',
      contact: 'The property manager', reg: 'The building inspector', aff: 'Each owner, one door at a time',
      people: [
        ['Strata council', 'Approves the contract and pays.', 'Meets every month about the job.', 1, 1],
        ['Property manager', 'Sets the work hours and holds the keys.', 'Answers every owner’s call.', 1, 1],
        ['Stonebridge’s superintendent', 'Can change the crew and the dates.', 'Runs the job day to day.', 1, 1],
        ['Owners who live there', 'Can only complain to the council.', 'Walk through the side door every day.', 0, 1],
        ['Renters in the building', 'Can only complain to their landlord.', 'Carry groceries the long way every day.', 0, 1],
        ['Owner in unit 101', 'Can only complain, loudly.', 'Hates the saw outside her door.', 0, 1, 'loud'],
        ['Building inspector', 'Issues the permit and passes the work.', 'Visits twice.', 1, 0, 'insp'],
        ['Fire alarm company', 'On this job, must test the alarm before the hallway reopens.', 'Comes once.', 1, 0],
        ['Elevator company', 'Can lock out the elevator the crew needs.', 'Looks after hundreds of buildings.', 1, 0],
        ['Flooring supplier', 'Can hold up the job if the tile comes late.', 'One order among many.', 1, 0],
        ['Strata’s insurance company', 'Can refuse to cover damage to common areas.', 'Only hears about the job if something goes wrong.', 1, 0],
        ['Crew’s families', 'Cannot change the job.', 'Only need to know the crew’s hours.', 0, 0],
        ['Building next door', 'Cannot change the job.', 'Sees the waste bin in the lane.', 0, 0],
        ['Parcel drivers', 'Cannot change the job.', 'Drop off parcels and leave in two minutes.', 0, 0]
      ],
      events: [
        ['The lobby floor will stay closed one more day.', 'sched'],
        ['A pail of floor stripper tipped over near the storm drain in the lane.', 'env'],
        ['An owner walked into the wet floor area and slipped. She says she is fine.', 'safety']
      ] },
    { co: 'Quorvale Mechanical', job: 'is upgrading two washrooms in an elementary school over the summer. A day camp uses the gym down the hall.',
      contact: 'The principal', reg: 'The plumbing inspector', aff: 'Each family at the day camp, one at a time',
      people: [
        ['School district facilities office', 'Pays the invoice and can stop the job.', 'Needs the washrooms open in September.', 1, 1],
        ['Principal', 'Decides which doors the crew uses.', 'Wants it ready for the first day of school.', 1, 1],
        ['Quorvale’s superintendent', 'Can change the crew and the dates.', 'Runs the job day to day.', 1, 1],
        ['Day camp leaders', 'Can only complain to the principal.', 'Use the hallway next to the work every day.', 0, 1],
        ['Summer custodian', 'Cannot change the job.', 'Cleans around the crew every day.', 0, 1],
        ['Neighbour across the lane', 'Can only complain, loudly.', 'Hates the waste bin by her fence.', 0, 1, 'loud'],
        ['Daycare across the street', 'Can only call the school.', 'Hears the saw at nap time.', 0, 1],
        ['Plumbing inspector', 'Issues the permit and passes the work.', 'Visits twice.', 1, 0, 'insp'],
        ['Fixture supplier', 'Can hold up the job if the toilets come late.', 'One order among hundreds.', 1, 0],
        ['Hazardous materials survey company', 'On this job, must clear each wall before it is opened.', 'Comes once.', 1, 0],
        ['District health and safety officer', 'Can stop the work if the camp children are at risk.', 'Visits only if called.', 1, 0],
        ['Crew’s families', 'Cannot change the job.', 'Only need to know the crew’s hours.', 0, 0],
        ['Teachers', 'Cannot change the job.', 'Away all summer.', 0, 0],
        ['Parent advisory group', 'Cannot change the job.', 'Hears about it at the September meeting.', 0, 0]
      ],
      events: [
        ['The washrooms will not be ready until the second week of September.', 'sched'],
        ['Children from the day camp keep opening the door to the work area.', 'safety'],
        ['Rinse water from the tile saw is running to a storm drain in the yard.', 'env']
      ] }
  ];

  function gridHint(c, b, scores) {
    var bp = b < 2, bi = b === 0 || b === 2;
    if (c.tag === 'loud' && bp) return 'Loud is not the same as powerful. ' + q(c.name) + ' has high interest but usually low power: keep informed.';
    if (c.tag === 'insp' && !bp) return 'The inspector can stop the job by not passing the work. That is high power, even if the inspector says very little: keep satisfied.';
    var m = [];
    if (bp !== !!c.P) m.push(scores ? 'Influence ' + c.sp + ' is ' + (c.P ? '3 or more, so the power is high.' : 'below 3, so the power is low.') :
      'Read the power clue again. ' + (c.P ? 'This person can change or hold up the job, so the power is high.' : 'This person cannot change or stop the job, so the power is low.'));
    if (bi !== !!c.I) m.push(scores ? 'Interest ' + c.si + ' is ' + (c.I ? '3 or more, so the interest is high.' : 'below 3, so the interest is low.') :
      'Read the interest clue again. ' + (c.I ? 'The job affects this person a lot, so the interest is high.' : 'The job hardly touches this person, so the interest is low.'));
    return q(c.name) + ': ' + m.join(' ');
  }

  function gridClassify(R, scores) {
    var s = R.pick(SCEN), n = R.int(6, 8);
    var all = s.people.map(function (p) { return { name: p[0], pc: p[1], ic: p[2], P: p[3], I: p[4], tag: p[5] || null }; });
    var pick = [];
    [0, 1, 2, 3].forEach(function (k) { pick.push(R.pick(all.filter(function (c) { return corner(c.P, c.I) === k; }))); });
    pick = pick.concat(R.sample(all.filter(function (c) { return pick.indexOf(c) < 0; }), n - 4));
    var cards = R.shuffle(pick);
    cards.forEach(function (c) { c.sp = c.P ? R.int(3, 5) : R.int(1, 2); c.si = c.I ? R.int(3, 5) : R.int(1, 2); c.bucket = corner(c.P, c.I); });
    var fb = [];
    cards.forEach(function (c, ci) { for (var b = 0; b < 4; b++) if (b !== c.bucket) fb.push({ card: ci, bucket: b, hint: gridHint(c, b, scores) }); });
    return {
      type: 'classify',
      prompt: '<p>' + s.co + ' (fictional) ' + s.job + '</p><p>' + (scores ?
        'Each person has a score from 1 to 5 for <b>influence</b> (how much they can change or stop the job) and for <b>interest</b> (how much the job affects them). A score of 3 or more counts as high.' :
        'Each card gives a <b>power</b> clue (how much they can change or stop the job), then an <b>interest</b> clue (how much the job affects them).') +
        ' Put each one in a corner of the grid.</p>',
      legend: 'Which corner does each person go in?',
      cards: cards.map(function (c) { return scores ? c.name + ': influence ' + c.sp + ', interest ' + c.si + '.' : c.name + ': ' + c.pc + ' ' + c.ic; }),
      buckets: CORNERS.slice(),
      answer: cards.map(function (c) { return c.bucket; }),
      steps: CORNERS.map(function (b, bi) {
        var list = cards.filter(function (c) { return c.bucket === bi; }).map(function (c) { return c.name; });
        return [b, list.length ? list.join(', ') : 'none'];
      }).concat([['Rule', 'High power and high interest: work closely with. High power, low interest: keep satisfied. Low power, high interest: keep informed. Low and low: check in now and then.']]),
      answerText: CORNERS.map(function (b, bi) { var l = cards.filter(function (c) { return c.bucket === bi; }).map(function (c) { return c.name; }); return l.length ? b + ': ' + l.join(', ') : ''; }).filter(Boolean).join('. ') + '.',
      feedback: fb
    };
  }

  function gridEvent(R) {
    var s = R.pick(SCEN), ev = R.pick(s.events), kind = ev[1];
    var opts = ['Your supervisor', s.contact, s.reg, s.aff];
    if (kind === 'ground') opts.push('Call the BC Archaeology Branch yourself');
    var key = kind === 'sched' ? 1 : 0, fb = [];
    var lower = s.contact.charAt(0).toLowerCase() + s.contact.slice(1);
    if (key === 0) {
      fb.push({ choice: 1, hint: 'This is not a change to a time people were told. Safety, the environment and anything found in the ground go to your supervisor first.' });
      fb.push({ choice: 2, hint: 'On this job your supervisor makes every call to an inspector or a government office. Calling the regulator before your supervisor skips the person who has to act. Call your supervisor first.' });
      fb.push({ choice: 3, hint: 'Tell the people affected once your supervisor knows and the plan is set. Your supervisor comes first.' });
      if (kind === 'ground') fb.push({ choice: 4, hint: 'This job’s plan says your supervisor makes every call to a government office, and your supervisor can be reached. Call the Archaeology Branch yourself if no supervisor can be reached, or if the find could be human remains.' });
    } else {
      fb.push({ choice: 0, hint: 'The plan says changes to times go to ' + lower + ' first, because they tell everyone the same way they were told before. Let your supervisor know next.' });
      fb.push({ choice: 2, hint: 'The inspector does not need a change of time. Keep satisfied means only their part of the job.' });
      fb.push({ choice: 3, hint: 'Going door to door is slow, and some people get missed. ' + s.contact + ' tells everyone, the same way they were first told.' });
    }
    var steps = kind === 'ground' ?
      [['First', 'Stop work in that area. Do not touch, move or take anything. Keep people back.'], ['Call', 'Your supervisor, right away, as this job’s plan says. On this job the supervisor reports the find to the BC Archaeology Branch.']] :
      kind === 'sched' ? [['What kind of news', 'A change to a time people were already told.'], ['Call first', s.contact + ', who tells everyone else.'], ['Then', 'Your supervisor.']] :
      [['What kind of news', kind === 'env' ? 'Something that could harm the land or water.' : 'A safety problem.'], ['Call first', 'Your supervisor. On this job the supervisor makes any call to an inspector or a government office.']];
    return {
      type: 'choice',
      prompt: '<p>' + s.co + ' (fictional) ' + s.job + ' You are the lead hand.</p>' +
        '<p><b>The communication plan says:</b> safety, the environment and anything found in the ground go to your supervisor first. Changes to times people were told go to ' + lower + ' first, who tells everyone else. On this job, your supervisor makes every call to an inspector or a government office.</p>' +
        '<p><b>What happens:</b> ' + ev[0] + '</p>',
      legend: 'Who do you call first?',
      options: opts,
      answer: key,
      steps: steps,
      answerText: opts[key] + '.' + (kind === 'ground' ? ' Stop work in that area and do not touch anything first.' : ''),
      feedback: fb
    };
  }

  P.register({
    id: 'communication-stakeholder-grid',
    skill: 'communication',
    title: 'Place people on the power and interest grid',
    level: 2,
    levels: [2, 3],
    forms: ['clues', 'scores', 'event'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = level === 2 ? R.pick(['clues', 'scores']) : R.pick(['event', 'event', 'clues']);
      var it = form === 'event' ? gridEvent(R) : gridClassify(R, form === 'scores');
      it.level = form === 'event' ? 3 : 2;
      return it;
    }
  });

  /* ---------------- channel pick ---------------- */
  var CH = ['Push', 'Pull', 'Interactive'];
  var MSG = [
    ['A notice under every tenant’s door: water off Tuesday from 9:00 to 12:00.', 0],
    ['A text to the whole crew: crane lift tomorrow at 7:00, street closed until 10:00.', 0],
    ['An email to the owner with this week’s photos attached.', 0],
    ['A letter mailed to each house on the road: the detour starts Monday.', 0],
    ['A text to each tenant on the alert list: elevator out of service today.', 0],
    ['A group text to the drywall crew: start time moved to 8:00.', 0],
    ['A flyer dropped at each house: night paving on Thursday.', 0],
    ['An email to the supplier with the purchase order.', 0],
    ['The updated drawings saved in the shared folder for anyone to open.', 1],
    ['The three-week look-ahead pinned on the trailer board.', 1],
    ['The safety data sheets kept in the binder in the site office.', 1],
    ['The photo log on a shared drive the owner can check.', 1],
    ['Meeting notes posted in the project app for anyone who wants them.', 1],
    ['The site rules on a board at the gate.', 1],
    ['The permit taped in the window of the site trailer.', 1],
    ['The delivery schedule in a shared calendar the crew can look at.', 1],
    ['A phone call to the building manager to agree on the shutoff time.', 2],
    ['The morning huddle where the crew asks questions about the lift.', 2],
    ['A site meeting with the owner to walk through the change.', 2],
    ['A video call with the engineer to look at the crack together.', 2],
    ['Talking face to face with the angry neighbour at his door.', 2],
    ['A call to the inspector to book the test and ask what she wants to see.', 2],
    ['A walk-through with the café owner to plan around the lunch rush.', 2],
    ['A radio check with the crane operator before the lift.', 2]
  ];
  var KIND_WHY = [
    'It is sent to them. They do not have to go looking, so it is push.',
    'Nobody sends it. People have to go and look for it, so it is pull.',
    'Both sides talk and answer on the spot, so it is interactive.'
  ];
  function channelKind(R, level) {
    var n = level === 1 ? 6 : 8, per = 2, pick = [];
    [0, 1, 2].forEach(function (k) { pick = pick.concat(R.sample(MSG.filter(function (m) { return m[1] === k; }), per)); });
    pick = pick.concat(R.sample(MSG.filter(function (m) { return pick.indexOf(m) < 0; }), n - 3 * per));
    var cards = R.shuffle(pick), fb = [];
    cards.forEach(function (c, ci) { for (var b = 0; b < 3; b++) if (b !== c[1]) fb.push({ card: ci, bucket: b, hint: q(c[0]) + ': ' + KIND_WHY[c[1]] }); });
    return {
      type: 'classify',
      prompt: '<p><b>Push:</b> you send it to them. <b>Pull:</b> you put it where they can look. <b>Interactive:</b> you talk and they answer on the spot.</p><p>Sort each way of sharing news.</p>',
      legend: 'Push, pull or interactive?',
      cards: cards.map(function (c) { return c[0]; }),
      buckets: CH.slice(),
      answer: cards.map(function (c) { return c[1]; }),
      steps: CH.map(function (b, bi) { return [b, cards.filter(function (c) { return c[1] === bi; }).map(function (c) { return c[0]; }).join(' ')]; }),
      answerText: CH.map(function (b, bi) { return b + ': ' + cards.filter(function (c) { return c[1] === bi; }).length; }).join(', ') + ' cards.',
      feedback: fb
    };
  }

  var WAYS = [
    'Call them or speak to them now, and make sure they heard',
    'A written notice or email to each of them, ahead of time',
    'Tell them at the crew huddle',
    'Put it in the shared folder or on the site board'
  ];
  /* kind 0: under an hour away, 1: planned news for people who live or work there, 2: a change for the crew, 3: routine */
  var NEWS = [
    ['The crane operator', 'The lift area is not clear yet.', 0],
    ['The café owner', 'The water goes off at 11:00 because of a leak, not at 2:00.', 0],
    ['The tenants on floor 3', 'The water will be off because a fitting has failed.', 0],
    ['Your crew in the basement', 'A change of plan: stop cutting and move to level 2.', 0],
    ['The school principal', 'A delivery truck will block the school driveway.', 0],
    ['The tenants on the riser stack', 'The water is off from 9:00 to 12:00 for a riser repair.', 1],
    ['The people in the houses on the road', 'Noise from 7:00 every morning while the rock is broken.', 1],
    ['The owners in the strata building', 'The lobby is closed for two weeks, so they use the side door.', 1],
    ['The day camp leaders', 'The hallway by the gym is closed while the walls are opened.', 1],
    ['The tenants in the building', 'The parking lot is closed for paving.', 1],
    ['Your framing crew', 'The scaffold moves to the north side.', 2],
    ['Your pipe crew', 'Start time moves to 6:30 for the week of the concrete pour.', 2],
    ['Your drywall crew', 'The order of work changes: ceilings first, then walls.', 2],
    ['Your crew', 'The new sign-out rule for the tool crib.', 2],
    ['The owner', 'This month’s updated finish schedule.', 3],
    ['The crew and the trades', 'The new revision of the drawings.', 3],
    ['The owner', 'This week’s photo log.', 3],
    ['The trades on site', 'The updated phone list for the job.', 3]
  ];
  var BEST_FB = [
    [null, 'An email or a notice may not be read for hours. With less than an hour to go, call or speak to them now and make sure they heard.', 'The next huddle is too late. Speak to them now.', 'People may not look in time. Push it and confirm they heard.'],
    ['There is time to give everyone the same written notice ahead of time, so nobody is missed. A call reaches only the people you get on the phone.', null, 'These people are not at your crew huddle.', 'They do not check your folder or board. Planned news about their water, noise or access goes to them in writing, ahead of time.'],
    ['Nothing happens for days. Save it for the huddle, where the whole crew hears it at once and can ask questions.', 'A crew change is told at the huddle, where people can ask questions.', null, 'Crew changes are told, not left for people to find.'],
    ['This is routine. Nobody needs a call. Put it where people can find it when they need it.', 'This is routine, with no date it has to reach anyone by. Pull is fine.', 'It is not a crew change. People who need it can look it up.', null]
  ];
  function channelBest(R) {
    var x = R.pick(NEWS), k = x[2], when;
    if (k === 0) when = 'In ' + R.step(10, 45, 5) + ' minutes.';
    else if (k === 1) when = 'In ' + R.int(2, 7) + ' days.';
    else if (k === 2) when = 'In ' + R.int(2, 5) + ' days.';
    else when = 'No set time. People check it when they need it.';
    var fb = [];
    for (var w = 0; w < 4; w++) if (w !== k) fb.push({ choice: w, hint: BEST_FB[k][w] });
    var rule = ['Less than an hour away: speak to them or call now, and make sure they heard.', 'Planned news for people who live or work there: a written notice, ahead of time.', 'A change for the crew: the huddle.', 'Routine news people check when they need it: pull is fine.'][k];
    return {
      type: 'choice',
      prompt: '<p><b>Who:</b> ' + x[0] + '</p><p><b>The news:</b> ' + x[1] + '</p><p><b>When it happens:</b> ' + when + '</p>',
      legend: 'What is the best way to get this news to them?',
      options: WAYS.slice(),
      answer: k,
      shuffle: false,
      steps: [['How soon, and who', when + ' ' + x[0] + '.'], ['Rule', rule], ['Best way', WAYS[k] + '.']],
      answerText: WAYS[k] + '.',
      feedback: fb
    };
  }

  P.register({
    id: 'communication-channel-pick',
    skill: 'communication',
    title: 'Push, pull or interactive',
    level: 1,
    levels: [1, 2],
    forms: ['kind', 'best'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = level === 1 ? 'kind' : R.pick(['kind', 'best', 'best']);
      if (form === 'best') { var it = channelBest(R); it.level = 2; return it; }
      return channelKind(R, level);
    }
  });

  /* ---------------- effect sort ---------------- */
  var EFF = ['People', 'Land and water', 'Money'];
  /* [effect, bucket, why, a second bucket that is also right (the lesson accepts both) or -1] */
  var EFFECTS = [
    ['A noisy saw job next to a daycare at nap time.', 0, 'children and staff are woken and upset', -1],
    ['Two local apprentices get 400 hours toward their apprenticeship on the job.', 0, 'local workers get hours toward their tickets', -1],
    ['Tenants have no water for three hours.', 0, 'people cannot cook, wash or flush', -1],
    ['Dust from cutting drifts into the café next door.', 0, 'people breathe it and the café has to clean', -1],
    ['The detour adds 15 minutes to the school bus route.', 0, 'children and families lose time every day', -1],
    ['Night work keeps the neighbours awake.', 0, 'people lose sleep', -1],
    ['The crew works 12-hour days for three weeks.', 0, 'the crew and their families carry the long days', -1],
    ['A blocked sidewalk forces wheelchair users onto the road.', 0, 'people are put in danger', -1],
    ['Muddy water from the dig reaches a catch basin in the lane.', 1, 'mud travels through the storm drains to a creek', -1],
    ['Concrete washout water is poured on the ground near the creek.', 1, 'it can soak into the soil and reach the creek', -1],
    ['A silt fence keeps mud out of the creek.', 1, 'it protects the creek', -1],
    ['The roots of an old tree are cut by the trench.', 1, 'the tree may die', -1],
    ['A fuel can is left open beside the storm drain.', 1, 'fuel can spill into the drain and on to a creek', -1],
    ['A spill kit is kept beside the generator.', 1, 'a spill can be cleaned up before it spreads', -1],
    ['Soil from the dig is piled on the creek bank.', 1, 'rain washes it into the creek', -1],
    ['Waste drywall goes to recycling, so less of it is buried in the landfill.', 1, 'less waste goes into the ground', -1],
    ['Offcuts are reused as blocking, so the company buys less lumber.', 2, 'the company spends less on lumber', -1],
    ['Trucks wait at the gate 40 minutes a day, and the company pays the drivers by the hour.', 2, 'the company pays drivers to wait', -1],
    ['A late delivery adds a day of crane rental.', 2, 'the company pays for a crane it did not plan for', -1],
    ['Rework on a leaking joint costs two crew-hours.', 2, 'the company pays twice for the same joint', -1],
    ['The owner holds back payment until the punch list is done.', 2, 'the company waits for its money', -1],
    ['A backcharge for damage to the neighbour’s fence.', 2, 'the company pays for the repair', -1],
    ['Overtime to make up a lost day costs the company $600.', 2, 'the company pays a higher rate for the same work', -1],
    ['The café on the ground floor loses its lunch sales for a day.', 2, 'the business loses money, and the owner loses part of her living', 0]
  ];
  function effectSort(R, level) {
    var n = level === 1 ? 6 : 8, pick = [];
    [0, 1, 2].forEach(function (k) { pick = pick.concat(R.sample(EFFECTS.filter(function (e) { return e[1] === k; }), 2)); });
    pick = pick.concat(R.sample(EFFECTS.filter(function (e) { return pick.indexOf(e) < 0; }), n - 6));
    var cards = R.shuffle(pick), fb = [];
    cards.forEach(function (c, ci) {
      for (var b = 0; b < 3; b++) if (b !== c[1] && b !== c[3]) fb.push({ card: ci, bucket: b, hint: q(c[0]) + ' is mainly about ' + EFF[c[1]].toLowerCase() + ': ' + c[2] + '.' });
    });
    return {
      type: 'classify',
      prompt: '<p>Here are things a job could do. Sort each one by where its main effect lands: on <b>people</b>, on the <b>land and water</b>, or on <b>money</b>.</p>',
      legend: 'Where does the main effect land?',
      cards: cards.map(function (c) { return c[0]; }),
      buckets: EFF.slice(),
      answer: cards.map(function (c) { return c[3] >= 0 ? [c[1], c[3]] : c[1]; }),
      steps: cards.map(function (c) { return [EFF[c[1]] + (c[3] >= 0 ? ' (or ' + EFF[c[3]].toLowerCase() + ')' : ''), c[0] + ' Why: ' + c[2] + '.']; }),
      answerText: EFF.map(function (b, bi) { return b + ': ' + cards.filter(function (c) { return c[1] === bi; }).map(function (c) { return q(c[0]); }).join(', '); }).join('. ') + '.',
      feedback: fb
    };
  }
  P.register({
    id: 'communication-effect-sort',
    skill: 'communication',
    title: 'People, land and water, or money',
    level: 1,
    levels: [1, 2],
    make: function (R, level) { return effectSort(R, level); }
  });

  /* ---------------- question type ---------------- */
  var CUST = ['The community hall manager', 'The shop foreman', 'A homeowner', 'The daycare director', 'The café owner', 'The strata council president', 'The school principal', 'The garage owner'];
  var JOBS = [
    { req: 'a covered deck out back', s: 'the deck', n: 'deck' },
    { req: 'a better material rack', s: 'the rack', n: 'rack' },
    { req: 'a bigger storage shed', s: 'the shed', n: 'shed' },
    { req: 'a bigger tool crib', s: 'the tool crib', n: 'tool crib' },
    { req: 'a new counter in the kitchen', s: 'the counter', n: 'counter' },
    { req: 'a fence along the lane', s: 'the fence', n: 'fence' },
    { req: 'a wider front entrance', s: 'the entrance', n: 'entrance' },
    { req: 'a new workbench', s: 'the workbench', n: 'workbench' }
  ];
  var QT = ['Open', 'Closed', 'Works on any job', 'Leading'];
  var QS = [
    ['What will people use {s} for?', 0], ['How do you picture {s} when it is finished?', 0], ['What problems do you have now that {s} would fix?', 0],
    ['How is the space for {s} used now?', 0], ['Why do you want {s} now?', 0], ['What should {s} be made of?', 0],
    ['How will things be carried to and from {s}?', 0], ['When during the day is {s} used most?', 0], ['Where do you want {s} to go?', 0], ['How many people will use {s} at once?', 0],
    ['Is the back door the only way in?', 1], ['Do you want {s} finished before the end of June?', 1], ['Will anyone in a wheelchair use {s}?', 1],
    ['Is there power near where {s} will go?', 1], ['Will {s} be used in winter?', 1], ['Does the budget include the electrical work?', 1],
    ['Should we match the colour of the trim on the building?', 1], ['Is there power on that wall?', 1], ['Do you want {s} painted?', 1],
    ['Who else uses this space?', 2], ['Are you the person who signs off on the work?', 2], ['What would make this job a failure for you?', 2], ['Who else should I talk to?', 2], ['Is there anything we have missed?', 2],
    ['What would make you say this job went well?', 2], ['Who makes the final decision?', 2], ['What has gone wrong on jobs like this for you before?', 2],
    ['Is there anything you are worried about?', 2], ['What else should I know before we start?', 2], ['Who will look after it once we leave?', 2],
    ['You want cedar, right?', 3], ['You don’t need a ramp, do you?', 3], ['A bigger {n} is always better, isn’t it?', 3], ['You’d want the cheaper option, wouldn’t you?', 3],
    ['Surely nobody uses it in winter?', 3], ['The finishing touches can wait for next year, right?', 3], ['Most people go with black. You’ll do that too?', 3],
    ['You don’t mind the crew starting at 7:00, do you?', 3], ['Wouldn’t the basic version be good enough?', 3], ['It’s fine if it runs a week late, isn’t it?', 3]
  ];
  var QT_FB = [
    [null, 'It asks for an explanation, not a yes or a no. Questions that start with what, how, why, where or when are open.', 'This one is about this job only, so it does not go in the any-job group. It is open.', 'It does not suggest an answer. The person can say anything. It is open.'],
    ['It can be answered with a yes or a no. A question that starts with Do, Is, Can, Will, Are, Does or Should is closed, even when it is long.', null, 'It checks one detail of this job, so it does not work on any job. It is closed.', 'Both yes and no are easy to say, so it does not lead. It is closed.'],
    ['It is open, but you could ask it on any job, from a deck to a rack. Questions that work on any job have their own group.', 'You could ask it on any job, from a deck to a rack. That puts it in its own group, even if it starts with Is.', null, 'It does not suggest an answer. You could ask it on any job.'],
    ['It suggests the answer the asker wants, so people tend to agree. That makes it leading.', 'The tag at the end, like ‘right?’ or ‘isn’t it?’, pushes the person to agree. That makes it leading, not just closed.', 'It suggests the answer the asker wants. That makes it leading.', null]
  ];
  function questionType(R, level) {
    var cust = R.pick(CUST), job = R.pick(JOBS), pool = QS.filter(function (x) { return level > 1 || x[1] < 2; }), x = R.pick(pool);
    var text = x[0].replace('{s}', job.s).replace('{n}', job.n), k = x[1], nopt = level > 1 ? 4 : 2, fb = [];
    for (var w = 0; w < nopt; w++) if (w !== k) fb.push({ choice: w, hint: QT_FB[k][w] });
    var why = ['It asks for an explanation, to learn.', 'It gets a yes, a no or one fact, to confirm.', 'It works on any job, so it belongs on every question list.', 'It suggests the answer the asker wants.'][k];
    return {
      type: 'choice',
      prompt: '<p>' + cust + ' (fictional) wants ' + job.req + '. You ask:</p><p><b>“' + esc(text) + '”</b></p>' + (nopt > 2 ? '<p>If a question works on any job, choose that group, even when it is also open or closed.</p>' : ''),
      legend: 'What kind of question is it?',
      options: QT.slice(0, nopt),
      answer: k,
      shuffle: false,
      steps: [['Question', text], ['Test', why], ['Kind', QT[k]]],
      answerText: QT[k] + '. ' + why,
      feedback: fb
    };
  }
  P.register({
    id: 'communication-question-type',
    skill: 'communication',
    title: 'Name the kind of question',
    level: 1,
    levels: [1, 2],
    make: function (R, level) { return questionType(R, level); }
  });

  /* ---------------- interview order ---------------- */
  var STEPS = [
    ['Look at the photos and drawings, and write your questions.', 'Check what you already know, then write a question list.'],
    ['Introduce yourself, say why you are there and that it takes ten minutes.', 'Say who you are, the purpose and how long it will take.'],
    ['Ask open questions to learn what {s} is for.', 'Ask what, how and who questions about {s}.'],
    ['Confirm the details with closed questions.', 'Check sizes, dates and budget with yes-or-no questions.'],
    ['Ask: “Anything we missed? Anyone else I should ask?”', 'Ask if anything was missed and who else to talk to.'],
    ['Read your summary back and get a yes.', 'Say back what you heard and wait for a clear yes.'],
    ['Send a short written summary the same day.', 'Email the summary that afternoon.']
  ];
  var PAIR_HINT = {
    '0-1': 'Prepare before you arrive. You cannot write good questions in front of the customer.',
    '1-2': 'Say who you are and why first, so the person knows what the questions are for.',
    '2-3': 'Confirming before learning means you confirm a guess. Learn with open questions first.',
    '2-5': 'Learn first. You cannot read back a summary of answers you have not heard yet.',
    '3-4': 'Ask what was missed after the details, so you catch what your questions did not.',
    '4-5': 'If you summarize before the last question, you lose the last answers.',
    '5-6': 'The written summary comes after the read-back. Without it there is no record of what you agreed.'
  };
  function interviewOrder(R, level) {
    var cust = R.pick(CUST), job = R.pick(JOBS), ids = level === 1 ? [0, 1, 2, 5, 6] : [0, 1, 2, 3, 4, 5, 6];
    var items = ids.map(function (i) { return R.pick(STEPS[i]).replace('{s}', job.s); }), fb = [];
    for (var k = 0; k + 1 < ids.length; k++) fb.push({ pair: [k, k + 1], hint: PAIR_HINT[ids[k] + '-' + ids[k + 1]] });
    return {
      type: 'order',
      prompt: '<p>' + cust + ' (fictional) wants ' + job.req + '. Put the steps of your interview in order, from first to last.</p>',
      legend: 'Interview order, first to last. Use the arrow buttons to move a step up or down.',
      items: items,
      steps: items.map(function (t, i) { return ['Step ' + (i + 1), t]; }),
      answerText: items.join(' Then: '),
      feedback: fb
    };
  }
  P.register({
    id: 'communication-interview-order',
    skill: 'communication',
    title: 'Put the interview in order',
    level: 1,
    levels: [1, 2],
    make: function (R, level) { return interviewOrder(R, level); }
  });

  /* ---------------- need behind the request ---------------- */
  var PAIRS = [
    ['A bigger shed', 'The snow blower and the canoe do not both fit.'],
    ['Brighter lights over the steps', 'People trip on the step at night.'],
    ['A wider door to the hall', 'A guest in a wheelchair scrapes her hands on the frame.'],
    ['A taller fence', 'The neighbour’s dog keeps jumping into the yard.'],
    ['A second sink in the kitchen', 'Two volunteers wash dishes at the same time after lunch.'],
    ['A roof over the back deck', 'The summer lunches get rained out.'],
    ['A better material rack', 'Welders lose 20 minutes a day hunting for the right length of tube.'],
    ['Bigger windows', 'The room is dark, and the lights are on all day.'],
    ['A heated floor in the entrance', 'Snow melts into puddles and people slip.'],
    ['More outlets in the shop', 'Extension cords run across the floor.'],
    ['A ramp at the side door', 'Deliveries come on a hand truck and the step is too high.'],
    ['A new workbench', 'The old one rocks when someone files a part.'],
    ['A lock on the storage room', 'Tools go missing after weekend rentals.'],
    ['A bigger parking pad', 'The trailer blocks the sidewalk when it is parked.'],
    ['A taller counter', 'Staff get sore backs from bending over to cut.'],
    ['Sound panels in the meeting room', 'Nobody can hear the speaker at evening meetings.'],
    ['A covered bike rack', 'Staff bikes rust, and the seats are wet at the end of the day.'],
    ['A gate in the back', 'The lawn crew carries the mower through the house because the fence has no opening.'],
    ['A bigger hot water tank', 'The last two showers after shift are cold.'],
    ['A shelf over the washer', 'Soap and cleaners sit on the floor where the kids can reach them.']
  ];
  var STOP = ['the', 'and', 'that', 'this', 'with', 'from', 'when', 'over', 'into', 'their', 'there', 'have', 'does', 'they', 'some', 'after', 'because'];
  function words(s) { return s.toLowerCase().replace(/[^a-z ]/g, ' ').split(/\s+/).filter(function (w) { return w.length >= 4 && STOP.indexOf(w) < 0; }); }
  function needMatch(R, level) {
    var pairs = R.sample(PAIRS, level === 2 ? 4 : 5), fb = [];
    pairs.forEach(function (p, i) {
      var rw = words(p[0]);
      pairs.forEach(function (o, j) {
        if (i === j) return;
        var shared = words(o[1]).filter(function (w) { return rw.indexOf(w) >= 0; });
        fb.push({ left: i, right: j, hint: shared.length ?
          q(p[0]) + ' and that reason share the word ‘' + shared[0] + '’, but the reason is about something else. Match by the problem the request fixes.' :
          q(p[0]) + ' fixes a different problem. Ask: what is going wrong now that this would fix?' });
      });
    });
    return {
      type: 'match',
      prompt: '<p>Each customer asked for something. Their answers to a why question showed the need behind it. Match each request to its need.</p>',
      legend: 'Which need is behind each request?',
      left: pairs.map(function (p) { return p[0]; }),
      right: pairs.map(function (p) { return p[1]; }),
      answer: pairs.map(function (_, k) { return k; }),
      steps: pairs.map(function (p) { return [p[0], p[1]]; }),
      answerText: pairs.map(function (p) { return p[0] + ': ' + p[1]; }).join(' '),
      feedback: fb
    };
  }
  P.register({
    id: 'communication-need-behind-request',
    skill: 'communication',
    title: 'Find the need behind the request',
    level: 2,
    levels: [2, 3],
    make: function (R, level) { return needMatch(R, level); }
  });

  /* ---------------- position or interest ---------------- */
  var PI = ['Position', 'Interest'];
  var SAID = [
    ['I won’t pay for that extra.', 0], ['You’re fixing that wall for free.', 0], ['We’re not signing the change order.', 0],
    ['Take it off the invoice or we’re done.', 0], ['I want a $2,000 credit on the next bill.', 0], ['Your crew isn’t coming back on this site.', 0],
    ['We’ll backcharge you for the cleanup, end of story.', 0], ['I’m not moving the delivery to Monday.', 0], ['The drywall crew has to redo every room.', 0],
    ['No overtime. Full stop.', 0], ['I want a different foreman on the job.', 0], ['You eat the cost of the second inspection.', 0],
    ['I need the job done by Friday because tenants move in Saturday.', 1], ['My budget for this job is already spent.', 1], ['My boss will ask me why the price went up.', 1],
    ['I need the site clean so my crew can start Monday.', 1], ['I can’t have another failed inspection on this building.', 1], ['The bank pays out only when the work is signed off.', 1],
    ['I need to show the strata council the extra was approved.', 1], ['I need my trucks unloaded before the morning rush.', 1], ['I need to know this won’t happen again.', 1],
    ['My crew can’t lose another day waiting.', 1], ['I need the walls to pass inspection the first time.', 1], ['I’m worried the tenants will complain to the owner.', 1]
  ];
  var PI_FB = [
    'This is what they say they will or will not do. It is a position. Ask why to find the interest underneath.',
    'This is the reason underneath: a need, a worry or a deadline. It is an interest.'
  ];
  function saidOrNeeded(R) {
    var pick = R.sample(SAID.filter(function (s) { return s[1] === 0; }), 3).concat(R.sample(SAID.filter(function (s) { return s[1] === 1; }), 3));
    pick = pick.concat(R.sample(SAID.filter(function (s) { return pick.indexOf(s) < 0; }), 2));
    var cards = R.shuffle(pick), fb = [];
    cards.forEach(function (c, ci) { fb.push({ card: ci, bucket: 1 - c[1], hint: q(c[0]) + ': ' + PI_FB[c[1]] }); });
    return {
      type: 'classify',
      prompt: '<p>These things were said in talks about extras and backcharges. A <b>position</b> is what someone says they will or will not do. An <b>interest</b> is the need or worry underneath.</p>',
      legend: 'Position or interest?',
      cards: cards.map(function (c) { return '“' + c[0] + '”'; }),
      buckets: PI.slice(),
      answer: cards.map(function (c) { return c[1]; }),
      steps: PI.map(function (b, bi) { return [b, cards.filter(function (c) { return c[1] === bi; }).map(function (c) { return '“' + c[0] + '”'; }).join(' ')]; }).concat([['Test', 'A position says what will or will not happen. An interest says why: a deadline, a budget, a worry.']]),
      answerText: PI.map(function (b, bi) { return b + ': ' + cards.filter(function (c) { return c[1] === bi; }).map(function (c) { return '“' + c[0] + '”'; }).join(' '); }).join('. '),
      feedback: fb
    };
  }
  P.register({
    id: 'communication-said-or-needed',
    skill: 'communication',
    title: 'What they say or what they need',
    level: 2,
    levels: [2],
    make: function (R) { return saidOrNeeded(R); }
  });
  /* ---------------- added 2026-11: lessons 16 and 8 ----------------
     communication-star-answer: put a work story in order, sort sentences into situation, task, action and result, and pick the best interview answer (lesson 16).
     communication-feedback-to-criterion: sort an observer's notes from a toolbox talk into the six parts of the talk rubric (lesson 8). */

  /* ---------------- work story (STAR) ---------------- */
  var STAR = ['Situation', 'Task', 'Action', 'Result'];
  /* each story: the interview question, the four parts in order, a general claim, and a long answer with no result */
  var STORIES = [
    { q: 'Tell me about a time you saw something unsafe. What did you do?',
      p: ['On a framing site last summer, the crew was setting up the saw after a night of rain.',
        'A power cord ran through a puddle by the saw, and it had to be dealt with before anyone cut.',
        'I told the crew to hold off, unplugged the cord at the panel and hung it up on hooks.',
        'The saw started ten minutes later with a dry cord, and the lead hand added cord checks to the morning huddle.'],
      claim: 'Safety always comes first for me. I never take chances on a site.',
      ramble: 'So there was this one day on a framing site, and it had rained all night, and there were puddles everywhere and cords all over the place, and the saw was set up near the back, and people were busy getting ready, and...' },
    { q: 'Tell me about a mistake you made at work. What did you do?',
      p: ['In my first month at a fabrication shop, I was on the saw, cutting brackets from a cut list.',
        'Six brackets came out 20 mm too long, and welding needed them that afternoon.',
        'I told the lead hand right away, trimmed all six, and checked each one against the drawing before I passed it on.',
        'The brackets went to welding on time, and now I check the first piece before I cut the rest.'],
      claim: 'I don’t really make mistakes. I’m very careful.',
      ramble: 'So in my first month at the shop there was this job with brackets, and the cut list was kind of messy, and the saw was new to me, and it was a really busy week, and everyone was rushing, and...' },
    { q: 'Tell me about a time you disagreed with someone you worked with.',
      p: ['On a fence job last fall, I was setting posts with another helper.',
        'We disagreed about where to start the posts, and we had one day to set twenty.',
        'I asked him to show me his way on the drawing, then I showed him mine, and we asked the lead hand to pick.',
        'We set all twenty posts that day, and we used his starting point because it saved a cut.'],
      claim: 'I get along with everybody. I don’t really have problems with people.',
      ramble: 'So there was this fence job, and the other guy had his own way of doing things, and the ground was really hard, and the lead hand was on another site, and we kept going back and forth about it, and...' },
    { q: 'Tell me about a time you had to learn a new tool quickly.',
      p: ['At my trades preparation program, we were shown the drill press on a Monday.',
        'By Friday each of us had to drill a plate with eight holes in the right places.',
        'I read the shop sheet twice, practised on scrap after class, and asked the instructor to watch my first real hole.',
        'My plate passed on the first check, and I helped two classmates set up their stops.'],
      claim: 'I can pick up any tool. Tools come easy to me.',
      ramble: 'So in my program there was this drill press, a big one, and lots of people were nervous about it, and the shop was pretty loud, and we had a lot of other projects going too, and...' },
    { q: 'Tell me about a time you were going to be late. What did you do?',
      p: ['Last winter I worked the 7:00 shift at a warehouse.',
        'My bus did not come, and I was going to be 30 minutes late for the 7:00 start.',
        'I called my lead at 6:40, said when I would get there, and stayed 30 minutes at the end of the shift.',
        'My lead thanked me for calling early, and since then I take the earlier bus.'],
      claim: 'I’m never late. I’m the most reliable person you’ll meet.',
      ramble: 'So last winter the buses were a mess, and it was snowing a lot, and my stop is kind of far from my place, and the warehouse is out past the highway, and one morning it was really cold, and...' },
    { q: 'Tell me about a time you helped someone get a job done.',
      p: ['At a community garden build last spring, I was on the bed-building crew.',
        'An older volunteer was struggling to carry the boards, and the beds had to be built before the soil truck came at noon.',
        'I set up a cart for the boards, showed her how to hold the clamps, and took over the heavy carrying.',
        'We finished all eight beds by 11:30, half an hour before the truck came.'],
      claim: 'I’m a team player. I always help people out.',
      ramble: 'So there was this community garden build, lots of volunteers, and some of them had never built anything, and the boards were long and heavy, and people were standing around a lot, and...' },
    { q: 'Tell me about a time you worked hard to meet a deadline.',
      p: ['Last summer I helped my uncle put a new roof on his garage.',
        'Rain was coming on Saturday, and the old roof was already off.',
        'I started at 6:00 on Thursday and Friday, kept the shingles coming up to him, and cleaned up the site every night.',
        'The new roof was on by Friday afternoon, a day before the rain.'],
      claim: 'I always work hard. I never quit.',
      ramble: 'So my uncle has this garage, it’s pretty old, and the roof had been leaking for a while, and we finally decided to do it, and it was really hot that week, and...' },
    { q: 'Tell me about a time you followed a written procedure.',
      p: ['At my last job in a restaurant kitchen, I cleaned the meat slicer at closing.',
        'The slicer had to be clean and safe for the morning crew.',
        'I unplugged it, followed each step on the posted sheet in order, and signed the sheet when I was done.',
        'The morning cook found it ready every time, and the manager had me train two new staff on it.'],
      claim: 'I always follow the rules. You can count on me.',
      ramble: 'So in the kitchen there was this slicer, and it was kind of old, and closing was always really busy, and there was a sheet on the wall, and the other cooks did it different ways, and...' },
    { q: 'Tell me about a time you dealt with an upset customer.',
      p: ['Last year I worked the yard at a hardware store.',
        'A customer came back angry because his lumber order was short, and he had a crew waiting.',
        'I listened, checked his receipt against the yard tally, and loaded the eight missing studs onto his truck myself.',
        'He was back on the road in fifteen minutes, and he asked for me the next time he came in.'],
      claim: 'I’m great with customers. People always like me.',
      ramble: 'So there was this guy at the store, a contractor I think, and he was pretty upset, and it was right at the lunch rush, and the yard was full, and nobody knew who had loaded his order, and...' },
    { q: 'Tell me about a time you caught a problem before it got worse.',
      p: ['In my second week at a fabrication shop, I was stacking flat bar by the band saw.',
        'Two of the bars had the wrong tag, and they were about to be cut for a rush job.',
        'I set them aside, showed the tags to the shop foreman, and measured both bars with him.',
        'The right bars were cut instead, and the job shipped with no scrap.'],
      claim: 'I notice everything. Nothing gets past me.',
      ramble: 'So at the shop there were these racks of flat bar, and the tags were sometimes hard to read, and it was a rush week, and the saw was going nonstop, and...' }
  ];
  var STAR_WHY = [
    'It says where and when. That is the situation.',
    'It says what had to be done, or the problem. That is the task.',
    'It says what the person did. That is the action.',
    'It says how it turned out. That is the result.'
  ];
  var STAR_RULE = 'Situation: where and when. Task: what had to be done, or the problem. Action: what the person did. Result: how it turned out.';
  function starOrder(R) {
    var s = R.pick(STORIES);
    return {
      type: 'order',
      prompt: '<p>A helper (fictional) is asked: <b>“' + esc(s.q) + '”</b></p><p>Put the answer in order: situation, task, action, result.</p>',
      legend: 'The work story, first to last. Use the arrow buttons to move a sentence up or down.',
      items: s.p.slice(),
      steps: s.p.map(function (t, i) { return [STAR[i], t]; }),
      answerText: s.p.join(' '),
      feedback: [
        { pair: [0, 1], hint: 'Start with the situation: where and when. Then say what had to be done.' },
        { pair: [1, 2], hint: 'Say what had to be done before what you did about it.' },
        { pair: [2, 3], hint: 'Say what you did before what happened. The result comes last.' }
      ]
    };
  }
  function starSort(R) {
    var n = R.int(6, 8), stories = R.sample(STORIES, n);
    var parts = R.shuffle([0, 1, 2, 3]);
    while (parts.length < n) parts.push(R.int(0, 3));
    var cards = R.shuffle(stories.map(function (s, i) { return { t: s.p[parts[i]], k: parts[i] }; })), fb = [];
    cards.forEach(function (c, ci) {
      for (var b = 0; b < 4; b++) if (b !== c.k) fb.push({ card: ci, bucket: b, hint: q(c.t) + ': ' + STAR_WHY[c.k] });
    });
    return {
      type: 'classify',
      prompt: '<p>These sentences come from different helpers’ answers to interview questions. Sort each one into the part of a work story it belongs to.</p><p>' + STAR_RULE + '</p>',
      legend: 'Which part of the work story is each sentence?',
      cards: cards.map(function (c) { return c.t; }),
      buckets: STAR.slice(),
      answer: cards.map(function (c) { return c.k; }),
      steps: STAR.map(function (b, bi) {
        var l = cards.filter(function (c) { return c.k === bi; }).map(function (c) { return q(c.t); });
        return [b, l.length ? l.join(', ') : 'none in this set'];
      }).concat([['Rule', STAR_RULE]]),
      answerText: STAR.map(function (b, bi) {
        var l = cards.filter(function (c) { return c.k === bi; }).map(function (c) { return q(c.t); });
        return b + ': ' + (l.length ? l.join(', ') : 'none in this set');
      }).join('. ') + '.',
      feedback: fb
    };
  }
  function starPick(R) {
    var s = R.pick(STORIES), story = s.p.join(' ');
    var opts = ['“' + story + '”', '“' + s.claim + '”', '“' + s.ramble + '”'];
    return {
      type: 'choice',
      prompt: '<p>The shop foreman at Fraser Bend Fabrication (fictional) asks: <b>“' + esc(s.q) + '”</b></p><p>Which answer is best?</p>',
      legend: 'Pick the best answer.',
      options: opts,
      answer: 0,
      shuffle: true,
      steps: [
        ['Best answer', 'The one with a real time and place, what the person did, and how it turned out. It takes about a minute to say.'],
        ['Situation', s.p[0]], ['Task', s.p[1]], ['Action', s.p[2]], ['Result', s.p[3]],
        ['The claim', 'No time, no place and nothing to check. Anyone could say it.'],
        ['The long answer', 'It goes on and never says what the person did or how it ended.']
      ],
      answerText: 'The work story: ' + story,
      feedback: [
        { choice: 1, hint: q(s.claim) + ' is not a story. Pick the one with a real time and a result.' },
        { choice: 2, hint: 'This one goes on and on and never gets to a result. Pick the one that says what the person did and how it turned out.' }
      ]
    };
  }
  P.register({
    id: 'communication-star-answer',
    skill: 'communication',
    title: 'Answer with a work story',
    level: 1,
    levels: [1, 2, 3],
    forms: ['order', 'sort', 'pick'],
    make: function (R, level, opts) {
      var form = opts && opts.form;
      if (!form) form = level === 1 ? 'order' : level === 2 ? 'sort' : 'pick';
      var it = form === 'pick' ? starPick(R) : form === 'sort' ? starSort(R) : starOrder(R);
      it.level = form === 'pick' ? 3 : form === 'sort' ? 2 : 1;
      return it;
    }
  });

  /* ---------------- observer notes to the talk rubric ---------------- */
  var TALK = ['Opening', 'Content', 'What you show', 'Voice and delivery', 'Check and close', 'Time'];
  var TALK_WHY = [
    'how the talk starts: the topic and why it matters to this crew',
    'the points themselves: how many, whether they are right, and where they come from',
    'the item, photo or slide the speaker showed, or did not show',
    'how the speaker sounded and spoke, and whether they read or talked to the group',
    'the check question and the closing action',
    'how long the talk took against the time it had'
  ];
  var NOTES = [
    ['Started with “Okay, so...” and never said what the talk was about.', 0],
    ['Said the topic was harness checks, but not why it mattered to this crew today.', 0],
    ['Opened with last week’s near miss on the roof, then named the topic.', 0],
    ['Gave seven different points, and nobody could remember them after.', 1],
    ['Gave a point about tie-off that did not match the guide.', 1],
    ['Named the WorkSafeBC guide as the source of each point.', 1],
    ['Each of the three points had a number or an example.', 1],
    ['Held up a real harness and pointed to the D-ring.', 2],
    ['The slide was a full page of small print nobody could read.', 2],
    ['Talked about the tag on the ladder but did not show one.', 2],
    ['Read every word off the card.', 3],
    ['Could not be heard over the compressor at the back.', 3],
    ['Saw two people looked lost, so said the point again another way.', 3],
    ['Asked “Any questions?” and moved on when nobody spoke.', 4],
    ['Asked what you check first on the harness, and waited for an answer.', 4],
    ['Ended without saying what anyone should do today.', 4],
    ['Closed with “Before you go up today, check your harness with your partner.”', 4],
    ['Ran eight minutes on a five-minute slot.', 5],
    ['Finished in about two minutes of a five-minute slot.', 5],
    ['Finished inside the five minutes, with time for one question.', 5]
  ];
  function feedbackSort(R) {
    var kinds = R.sample([0, 1, 2, 3, 4, 5], 4), pick = [];
    kinds.forEach(function (k) { pick.push(R.pick(NOTES.filter(function (x) { return x[1] === k; }))); });
    pick = pick.concat(R.sample(NOTES.filter(function (x) { return pick.indexOf(x) < 0; }), 2));
    var cards = R.shuffle(pick), fb = [];
    cards.forEach(function (c, ci) {
      for (var b = 0; b < TALK.length; b++) if (b !== c[1]) fb.push({ card: ci, bucket: b, hint: q(c[0]) + ' goes under ' + TALK[c[1]] + '. It is about ' + TALK_WHY[c[1]] + '.' });
    });
    return {
      type: 'classify',
      prompt: '<p>An observer took notes at a five-minute toolbox talk at Fraser Bend Fabrication (fictional). Some notes are good news and some are not.</p><p>Sort each note into the part of the talk rubric it is about.</p>',
      legend: 'Which part of the talk rubric is each note about?',
      cards: cards.map(function (c) { return c[0]; }),
      buckets: TALK.slice(),
      answer: cards.map(function (c) { return c[1]; }),
      steps: cards.map(function (c) { return [TALK[c[1]], c[0] + ' It is about ' + TALK_WHY[c[1]] + '.']; }),
      answerText: cards.map(function (c) { return TALK[c[1]] + ': ' + q(c[0]); }).join('. ') + '.',
      feedback: fb
    };
  }
  P.register({
    id: 'communication-feedback-to-criterion',
    skill: 'communication',
    title: 'Match the note to the talk rubric',
    level: 2,
    levels: [2],
    make: function (R) { var it = feedbackSort(R); it.level = 2; return it; }
  });
})(typeof window !== 'undefined' ? window : globalThis);
