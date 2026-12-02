/* ACCESS IS4S dynamic practice engine.
   A lesson asks for practice with one raw HTML block in learner.md:
     <div class="practice" data-gen="numeracy-pert-duration" data-count="4" data-level="2"></div>
   The engine finds every .practice element, loads the generator bank for the id's skill (brand/practice/<skill>.js,
   next to this file), and renders the items. Banks call IS4SPractice.register({ id, skill, title, level, make }).
   make(rng, level, opts) returns one item. Item types: number, choice, multi, order, match, classify, table.
   The random numbers, seeds and answer reading follow the Numeracy Hub Construction Operations tab
   (source/hub/conops/conops.js) and the quiz game (programs/carpentry/intake-142/Quizzes).
   No DOM is touched in Node: there the pure API (generate, check, key) is used by source/practice/test-practice.cjs.
   Progress is kept in this browser only, per page. */
(function (root) {
  'use strict';
  var VERSION = '1';

  /* ---------- formatting (the same rules as the hub pages) ---------- */
  function clean(x) { return Number((+x).toPrecision(12)); }
  function grp(s) { return s.replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  /* round half up (away from zero) on the decimal digits */
  function fmt(n, dp) {
    var f = Math.pow(10, dp), r = Math.round(Number((Math.abs(n) * f).toPrecision(13))) / f;
    var p = r.toFixed(dp).split('.');
    return (n < 0 && r !== 0 ? '−' : '') + grp(p[0]) + (p[1] ? '.' + p[1] : '');
  }
  function trim(n, dp) { var s = fmt(n, dp == null ? 6 : dp); if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, ''); return s; }
  function money(x) { return '$' + fmt(x, 2); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function strip(s) { return String(s == null ? '' : s).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"'); }
  function plural(n, one, many) { return n === 1 ? one : many; }
  /* Keeps a short formula on one line: generators may write nw('(O + 4M + P) ÷ 6') in a prompt or a step.
     Keep it short (24 characters or fewer), or it can push past the edge of a phone screen. */
  function nw(html) { return '<span class="px-nw">' + html + '</span>'; }
  /* Finds the formulas in plain text, so the page can keep each one on one line: terms joined by
     × ÷ + − - * / · with a space each side, such as "(O + 4M + P) ÷ 6" or "65.7 × $2.14". The = sign stays a
     place where a line may break. A formula longer than cap characters (24) is kept together in parts that
     break only before an operator. Returns the text cut into pieces, { t, nw }, that join back to the same text. */
  var NW_TERM = '[(\\[]*[+\\-−]?\\$?[0-9A-Za-z][0-9A-Za-z.,%²³′″$/]*[)\\]]*';
  var NW_OP = '\\s+[×÷+−\\-*/·]\\s+';
  function nwSplit(text, cap) {
    cap = cap || 24;
    var re = new RegExp(NW_TERM + '(?:' + NW_OP + NW_TERM + ')+', 'g'), out = [], at = 0, m;
    function push(t, keep) { if (t) out.push({ t: t, nw: !!keep }); }
    while ((m = re.exec(text))) {
      push(text.slice(at, m.index));
      var run = m[0];
      if (run.length <= cap) push(run, true);
      else {
        var bits = run.split(new RegExp('(' + NW_OP + ')')), chunk = bits[0];
        for (var i = 1; i < bits.length; i += 2) {
          var op = bits[i], ws = op.match(/^\s+/)[0], next = op.slice(ws.length) + bits[i + 1];
          if ((chunk + op + bits[i + 1]).length <= cap) chunk += op + bits[i + 1];
          else { push(chunk, true); push(ws); chunk = next; }
        }
        push(chunk, true);
      }
      at = m.index + run.length;
    }
    push(text.slice(at));
    return out;
  }

  /* ---------- random numbers: mulberry32, as in conops.js and quiz-shared.js ---------- */
  function makeRng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  /* FNV-1a, as in jeopardy-engine.js: turns a page, an exercise and a set number into a seed */
  function hash(text) { var h = 2166136261 >>> 0, s = String(text); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h >>> 0; }
  function freshSeed() {
    try { var b = new Uint32Array(1); root.crypto.getRandomValues(b); return b[0] >>> 0; } catch (e) { return Math.floor(Math.random() * 4294967296) >>> 0; }
  }
  /* rng() gives a number from 0 up to 1. Its helpers are the hub's: int, pick, dec, step, shuffle. */
  function mkR(next) {
    var R = function () { return next(); };
    R.int = function (a, b) { return a + Math.floor(next() * (b - a + 1)); };
    R.pick = function (arr) { return arr[Math.floor(next() * arr.length)]; };
    R.dec = function (a, b, dp) { var f = Math.pow(10, dp); return clean((Math.round(a * f) + Math.floor(next() * (Math.round((b - a) * f) + 1))) / f); };
    R.step = function (a, b, s) { return clean(a + s * Math.floor(next() * (Math.floor((b - a) / s + 1e-9) + 1))); };
    R.shuffle = function (arr) { var a = arr.slice(), i = a.length - 1; while (i > 0) { var j = Math.floor(next() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; i--; } return a; };
    R.sample = function (arr, n) { return R.shuffle(arr).slice(0, n); };
    R.chance = function (p) { return next() < p; };
    return R;
  }
  function rngFor(seed) { return mkR(makeRng(seed)); }

  /* ---------- the registry ---------- */
  var GENS = {}, ORDER = [];
  var TYPES = ['number', 'choice', 'multi', 'order', 'match', 'classify', 'table'];
  var SKILLS = ['creativity-innovation', 'problem-solving', 'collaboration', 'communication', 'adaptability', 'numeracy', 'reading', 'writing', 'digital'];
  function skillOf(id) {
    for (var i = 0; i < SKILLS.length; i++) if (String(id).indexOf(SKILLS[i] + '-') === 0) return SKILLS[i];
    return String(id).split('-')[0];
  }
  function register(g) {
    if (!g || typeof g.id !== 'string' || typeof g.make !== 'function' || !g.title) throw new Error('IS4SPractice.register needs id, title and make(rng, level).');
    g.skill = g.skill || skillOf(g.id);
    g.levels = (g.levels && g.levels.length ? g.levels : [g.level || 1]).map(Number);
    g.level = Number(g.level) || g.levels[0];
    if (!GENS[g.id]) ORDER.push(g.id);
    GENS[g.id] = g;
    /* In the page, blocks waiting for this generator are drawn only after the bank file has finished running.
       A bank registers its generators one by one, and a make() may use a word list the bank defines further
       down. Drawing at once would run make() before that list exists, and a throw here would stop the rest of
       the bank from registering. */
    if (DOM) later();
    return g;
  }
  /* For tests only: takes a generator back out of the list. */
  function unregister(id) { if (GENS[id]) { delete GENS[id]; ORDER.splice(ORDER.indexOf(id), 1); } }
  function get(id) { return GENS[id] || null; }
  function list() { return ORDER.map(function (id) { return GENS[id]; }); }

  /* ---------- answer reading ---------- */
  function cleanIn(s) { return String(s == null ? '' : s).toLowerCase().replace(/[’‘′`´]/g, "'").replace(/[”“″]/g, '"').replace(/[−–—]/g, '-').replace(/ /g, ' ').replace(/\s+/g, ' ').trim(); }
  /* Unit words a learner may type after a number. An answer only takes the ones its item lists in units. */
  var UNIT_GROUPS = {
    h: ['h', 'hr', 'hrs', 'hour', 'hours', 'crew-hour', 'crew-hours', 'crew hour', 'crew hours', 'person-hours', 'labour hours', 'labor hours'],
    days: ['d', 'day', 'days', 'working day', 'working days', 'work day', 'work days', 'workdays', 'crew days', 'crew-days'],
    weeks: ['wk', 'wks', 'week', 'weeks'],
    min: ['min', 'mins', 'minute', 'minutes'],
    '$': ['$', 'dollars', 'dollar'],
    '%': ['%', 'percent', 'per cent'],
    pp: ['pp', 'percentage point', 'percentage points', 'point', 'points'],
    m: ['m', 'metre', 'metres', 'meter', 'meters'], mm: ['mm', 'millimetres', 'millimeters'], cm: ['cm', 'centimetres', 'centimeters'],
    m2: ['m²', 'm2', 'sq m', 'square metres', 'square meters'], m3: ['m³', 'm3', 'cubic metres', 'cubic meters'],
    kg: ['kg', 'kilograms'], t: ['t', 'tonnes', 'tonne'], ft: ['ft', 'feet', 'foot', "'"], in: ['in', 'inch', 'inches', '"']
  };
  var KNOWN = {};
  Object.keys(UNIT_GROUPS).forEach(function (g) { UNIT_GROUPS[g].forEach(function (w) { KNOWN[w] = g; }); });
  function unitWords(item) {
    var out = [];
    (item.units || []).forEach(function (u) { out = out.concat(UNIT_GROUPS[u] || [String(u).toLowerCase()]); });
    return out;
  }
  /* A number with optional $ in front and an optional unit word after it. Thousands may be grouped as 1,200.
     A fraction such as 3/4 or 1 1/2 is read as its value. A minus amount of money may be typed -$20, −$20.00,
     $-20 or -20 dollars. */
  function parseNumber(raw, item) {
    item = item || {};
    var s = cleanIn(raw);
    if (!s) return { error: 'empty', msg: 'Type your answer in the box first.' };
    var dollar = false, sign = '', lead = s.match(/^([+-])\s*\$\s*/);
    if (lead) {
      dollar = true; sign = lead[1]; s = s.slice(lead[0].length);
      if (/^[+-]/.test(s)) return { error: 'format', msg: 'Type one sign only, such as ' + example(item, true) + '.' };
    } else if (s.charAt(0) === '$') { dollar = true; s = s.slice(1).trim(); }
    var m = s.match(/^([+-])?\s*(\d{1,3}(?:,\d{3})+(?:\.\d*)?|\d+(?:\.\d*)?|\.\d+)(?:\s+(\d+)\s*\/\s*(\d+)|\s*\/\s*(\d+))?\s*(.*)$/);
    if (!m) return { error: 'format', msg: 'Type a number, such as ' + example(item) + '.' };
    var v = parseFloat(m[2].replace(/,/g, ''));
    var tail = m[6];
    if (m[3] != null) { if (+m[4] === 0) return { error: 'format', msg: 'A fraction cannot have 0 under the line.' }; v = v + (+m[3]) / (+m[4]); }
    else if (m[5] != null) { if (+m[5] === 0) return { error: 'format', msg: 'A fraction cannot have 0 under the line.' }; v = v / (+m[5]); }
    if (m[1] === '-' || sign === '-') v = -v;
    var rest = tail.replace(/[.]+$/, '').trim();
    /* two common slips get their own message: a comma for the decimal point, and a space between thousands */
    if (m[3] == null && m[5] == null && /^\d+$/.test(m[2])) {
      var cd = tail.match(/^,(\d{1,2})(?!\d)/);
      if (cd) return { error: 'format', msg: 'Use a point for decimals, such as ' + m[2] + '.' + cd[1] + '.' };
      var sp = s.match(/^[+-]?\s*(\d{1,3})((?:\s\d{3})+)(?![\d\/,.])/);
      if (sp) { var g3 = sp[2].trim().split(/\s/); return { error: 'format', msg: 'Write a big number with no space, such as ' + sp[1] + g3.join('') + ', or with a comma, such as ' + sp[1] + ',' + g3.join(',') + '.' }; }
    }
    var allowed = unitWords(item);
    if (dollar && allowed.indexOf('$') < 0) return { error: 'unit', msg: unitMsg(item) };
    if (rest) {
      if (allowed.indexOf(rest) < 0) return { error: KNOWN[rest] ? 'unit' : 'format', msg: KNOWN[rest] ? unitMsg(item) : 'Type a number' + (item.unit ? ', and the unit ' + item.unit + ' if you like' : '') + '. For example: ' + example(item) + '.' };
    }
    if (!isFinite(v)) return { error: 'format', msg: 'Type a number, such as ' + example(item) + '.' };
    /* A comma before three digits is read as thousands (100,936). When the item asks for 3 or more decimal places
       and that reading is about 1000 times the answer (more than 300 and less than 3000 times), the comma was most
       likely meant as a decimal point: the value stays as read (and is marked), and check() adds this message as
       a hint. */
    if (m[3] == null && m[5] == null && (item.dp || 0) >= 3 && /^\d{1,3},\d{3}$/.test(m[2]) && typeof item.answer === 'number' && isFinite(item.answer) && item.answer !== 0 && Math.abs(v) > 300 * Math.abs(item.answer) && Math.abs(v) < 3000 * Math.abs(item.answer))
      return { value: v, comma: 'A comma is read as thousands, so ' + (v < 0 ? '-' : '') + m[2] + ' is read as ' + (v < 0 ? '-' : '') + m[2].replace(',', '') + '. For decimals, use a point, such as ' + (v < 0 ? '-' : '') + m[2].replace(',', '.') + '.' };
    return { value: v };
  }
  function unitMsg(item) { return item.unit ? 'This answer is in ' + item.unitName + '. Type the number only, or the number and ' + item.unit + '.' : 'Type the number only.'; }
  function example(item, minus) { var n = (item.dp || 0) > 0 ? (item.unit === '$' ? '12.50' : '12.5') : '12'; return item.unit === '$' ? (minus ? '-$' : '$') + n : (minus ? '-' : '') + n + (item.unit ? ' ' + item.unit : ''); }
  var UNIT_NAMES = { h: 'hours', days: 'working days', weeks: 'weeks', min: 'minutes', '$': 'dollars', '%': 'percent', pp: 'percentage points', m: 'metres', mm: 'millimetres', cm: 'centimetres', m2: 'square metres', m3: 'cubic metres', kg: 'kilograms', t: 'tonnes', ft: 'feet', in: 'inches' };

  /* ---------- items ---------- */
  function near(a, b, tol) { return Math.abs(a - b) <= tol + Math.max(1, Math.abs(b)) * 1e-10; }
  /* A number item or a table cell may list other values that are also right in accept: a number, or
     { value, tol, note } (tol defaults to the item's tol; note is shown when that value is typed). */
  function accepts(n) {
    return (n.accept || []).map(function (a) { return typeof a === 'number' ? { value: a } : a; }).filter(function (a) { return a && a.value != null && isFinite(a.value); });
  }
  /* The accepted value v matches, or null: { note } */
  function acceptHit(n, v) {
    var hit = null;
    if (!n.accept) return hit;
    accepts(n).forEach(function (a) { if (!hit && near(v, a.value, a.tol != null ? a.tol : n.tol)) hit = { note: a.note || '' }; });
    return hit;
  }
  function rightNumber(n, v) { return near(v, n.answer, n.tol) || !!acceptHit(n, v); }
  function isPct(n) { return n.unit === '%' || (n.units || []).indexOf('%') >= 0; }
  /* Hints the engine adds when a number is wrong and the item has no hint of its own for it. */
  function autoHint(n, v) {
    /* a percent typed as a decimal: the matching decimal at any size (1.08 for 108%), or any decimal under 1 */
    if (isPct(n) && v !== 0 && Math.abs(v) < Math.abs(n.answer) && (near(v * 100, n.answer, n.tol) || (Math.abs(v) < 1 && Math.abs(n.answer) >= 1)))
      return (Math.abs(v) < 1 ? 'You typed a decimal.' : 'You typed it as a decimal, not a percent.') + ' As a percent that is ' + trim(v * 100, Math.max(2, (n.dp || 0))) + '%.';
    if (n.answer !== 0 && v !== 0 && (v < 0) !== (n.answer < 0) && near(-v, n.answer, n.tol))
      return n.answer < 0 ? 'Check the sign. This answer is below zero, so it needs a minus sign.' : 'Check the sign. This answer is above zero, so it has no minus sign.';
    return '';
  }
  function numTol(n) { return n.tol != null ? n.tol : ((n.dp || 0) > 0 ? 0.5 * Math.pow(10, -n.dp) : 0); }
  function numSpec(n) {
    n.dp = n.dp || 0; n.tol = numTol(n);
    n.units = n.units || (n.unit ? [n.unit] : []);
    if (n.unit && !n.unitName) n.unitName = UNIT_NAMES[n.units[0]] || n.unit;
    return n;
  }
  function numKey(n) { return n.unit === '$' ? money(n.answer) : trim(n.answer, n.dp) + (n.unit ? ' ' + n.unit : ''); }
  function identity(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
  function same(a, b) { if (a.length !== b.length) return false; for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; }
  /* Order items: steps that share a rank in item.ranks may change places. ord is a list of item indexes. */
  function rankedRight(item, ord) { for (var k = 0; k < ord.length; k++) if (item.ranks[ord[k]] !== item.ranks[k]) return false; return true; }
  function orderRight(item, ord) { return item.ranks ? rankedRight(item, ord) : same(ord, item.answer); }
  /* Classify items: a card's answer is one bucket, or a list of buckets that are all right. */
  function inBucket(a, b) { return Array.isArray(a) ? a.indexOf(b) >= 0 : a === b; }
  function quote(s) { return '‘' + strip(s).trim() + '’'; }
  function joinAnd(list, word) { return list.length < 2 ? list.join('') : list.slice(0, -1).join(', ') + ' ' + word + ' ' + list[list.length - 1]; }
  /* Plain-text notes about steps or cards that have more than one right place. */
  function tieNotes(item) {
    var out = [];
    if (item.type === 'order' && item.ranks) {
      var seen = {};
      item.ranks.forEach(function (r, k) { (seen[r] = seen[r] || []).push(k); });
      Object.keys(seen).forEach(function (r) {
        var g = seen[r];
        if (g.length > 1) out.push(joinAnd(g.map(function (k) { return quote(item.items[k]); }), 'and') + ' can go in ' + (g.length === 2 ? 'either' : 'any') + ' order.');
      });
    }
    if (item.type === 'classify') item.answer.forEach(function (a, k) {
      if (Array.isArray(a) && a.length > 1) out.push(quote(item.cards[k]) + ' fits ' + joinAnd(a.map(function (b) { return quote(item.buckets[b]); }), 'or') + '.');
    });
    return out;
  }

  /* Fills in defaults, works out the presentation order from the item's own seed, and drops any hint for a
     "wrong" answer that is in fact the right one (two formulas can agree for some numbers). */
  function normalize(item, seed) {
    if (!item || TYPES.indexOf(item.type) < 0) throw new Error('Unknown item type: ' + (item && item.type));
    var P = rngFor(hash(seed + '|present'));
    item.feedback = (item.feedback || []).filter(function (f) { return f && f.hint; });
    if (item.type === 'number') {
      numSpec(item);
      item.feedback = item.feedback.filter(function (f) { return f.value != null && isFinite(f.value) && !near(f.value, item.answer, numTol(item)) && !acceptHit(item, f.value); });
    } else if (item.type === 'choice' || item.type === 'multi') {
      if (item.type === 'multi') item.answer = item.answer.slice().sort(function (a, b) { return a - b; });
      item._order = item.shuffle ? P.shuffle(identity(item.options.length)) : identity(item.options.length);
      item.feedback = item.feedback.filter(function (f) { return item.type === 'multi' ? (f.choice != null ? item.answer.indexOf(f.choice) < 0 : item.answer.indexOf(f.missing) >= 0) : f.choice !== item.answer; });
    } else if (item.type === 'order') {
      item.answer = identity(item.items.length);
      var st = P.shuffle(item.answer), tries = 0;
      while (item.items.length > 1 && orderRight(item, st) && tries++ < 20) st = P.shuffle(item.answer);
      if (orderRight(item, st)) st = item.answer.slice(1).concat([0]);
      if (item.ranks && orderRight(item, st)) st = item.answer.slice().reverse();
      item._start = st;
      if (item.ranks) item.feedback = item.feedback.filter(function (f) { return item.ranks[f.pair[0]] !== item.ranks[f.pair[1]]; });
    } else if (item.type === 'match') {
      item._rorder = item.shuffle === false ? identity(item.right.length) : P.shuffle(identity(item.right.length));
      item.feedback = item.feedback.filter(function (f) { return item.answer[f.left] !== f.right; });
    } else if (item.type === 'classify') {
      item.feedback = item.feedback.filter(function (f) { return !inBucket(item.answer[f.card], f.bucket); });
    } else if (item.type === 'table') {
      item._blanks = [];
      item.rows.forEach(function (row, r) { row.forEach(function (cell, c) { if (cell && typeof cell === 'object' && cell.answer != null) item._blanks.push({ r: r, c: c, cell: numSpec(cell) }); }); });
      item.answer = item._blanks.map(function (b) { return b.cell.answer; });
      item.feedback = item.feedback.filter(function (f) { var b = item._blanks[f.cell]; return b && f.value != null && !near(f.value, b.cell.answer, numTol(b.cell)) && !acceptHit(b.cell, f.value); });
    }
    if (!item.answerText) item.answerText = esc(String(key(item)));
    item.steps = item.steps || [];
    return item;
  }

  function levelsFor(g) { return g.levels.slice(); }
  /* One item from a generator: the same id, seed and level always give the same item. */
  function generate(id, seed, level, opts) {
    var g = GENS[id];
    if (!g) throw new Error('No practice generator called ' + id + '.');
    var lv = Number(level) || g.level;
    if (g.levels.indexOf(lv) < 0) lv = g.levels.reduce(function (a, b) { return Math.abs(b - lv) < Math.abs(a - lv) ? b : a; });
    var item = g.make(rngFor(seed >>> 0), lv, opts || {});
    /* make() may say which level the item really is (item.level); otherwise it is the level asked for */
    item.gen = id; item.level = item.level != null && isFinite(item.level) ? Number(item.level) : lv; item.seed = seed >>> 0;
    return normalize(item, seed >>> 0);
  }

  /* The keyed answer, in the form check() takes. */
  function key(item) {
    switch (item.type) {
      case 'number': return numKey(item);
      case 'table': return item._blanks.map(function (b) { return numKey(b.cell); });
      case 'classify': return item.answer.map(function (a) { return Array.isArray(a) ? a[0] : a; });
      default: return Array.isArray(item.answer) ? item.answer.slice() : item.answer;
    }
  }

  /* check(item, answer) -> { ok, status: right | wrong | incomplete | invalid, parts, hints, message }
       number: the text typed           choice: index into item.options
       multi: array of option indexes   order: item indexes in the learner's order
       match: per left entry, the index into item.right (null if not chosen)
       classify: per card, the bucket index (null if not chosen)
       table: per blank cell, in reading order, the text typed */
  function check(item, answer) {
    var hints = [], parts = null, t = item.type, i;
    var notes = [];
    function done(status, msg) {
      var right = status === 'right', r = { ok: right, status: status, parts: parts, hints: hints, message: msg || (right ? 'Right.' : '') };
      if (notes.length) r.note = notes.join(' ');
      return r;
    }
    function counted(n, total) { return n + ' of ' + total + ' right.'; }
    if (t === 'number') {
      var p = parseNumber(answer, item);
      if (p.error) return done(p.error === 'empty' ? 'incomplete' : 'invalid', p.msg);
      if (near(p.value, item.answer, item.tol)) return done('right');
      var hit = acceptHit(item, p.value);
      if (hit) { if (hit.note) notes.push(hit.note); return done('right'); }
      item.feedback.forEach(function (f) { if (near(p.value, f.value, f.tol != null ? f.tol : item.tol)) hints.push(f.hint); });
      if (!hints.length && p.comma) hints.push(p.comma);
      if ((item.dp || 0) > 0 && !hints.length && near(p.value, item.answer, item.tol * 10 + 1e-9)) hints.push('Close. Round to ' + item.dp + ' decimal ' + plural(item.dp, 'place', 'places') + ' only at the last step.');
      if (!hints.length) {
        var auto = autoHint(item, p.value);
        /* a percent typed as the matching decimal (0.7 for 70%) is a slip in how it is written, not a wrong answer */
        if (auto && isPct(item) && near(p.value * 100, item.answer, item.tol) && Math.abs(p.value) < Math.abs(item.answer)) return done('invalid', auto);
        if (auto) hints.push(auto);
      }
      return done('wrong', 'Not yet.');
    }
    if (t === 'choice') {
      if (answer == null || answer === '' || isNaN(+answer)) return done('incomplete', 'Choose one answer, then check.');
      if (+answer === item.answer) return done('right');
      item.feedback.forEach(function (f) { if (f.choice === +answer) hints.push(f.hint); });
      return done('wrong', 'Not yet.');
    }
    if (t === 'multi') {
      var sel = (answer || []).map(Number);
      if (!sel.length) return done('incomplete', 'Select every answer that fits, then check.');
      parts = item.options.map(function (_, k) { return (sel.indexOf(k) >= 0) === (item.answer.indexOf(k) >= 0); });
      if (parts.every(Boolean)) return done('right');
      item.feedback.forEach(function (f) {
        if (f.choice != null && sel.indexOf(f.choice) >= 0) hints.push(f.hint);
        if (f.missing != null && sel.indexOf(f.missing) < 0) hints.push(f.hint);
      });
      var extra = sel.filter(function (k) { return item.answer.indexOf(k) < 0; }).length, miss = item.answer.filter(function (k) { return sel.indexOf(k) < 0; }).length;
      return done('wrong', 'Not yet. ' + (extra ? extra + ' of your choices ' + plural(extra, 'does', 'do') + ' not fit. ' : '') + (miss ? miss + ' more ' + plural(miss, 'answer fits', 'answers fit') + '.' : ''));
    }
    if (t === 'order') {
      var ord = (answer || []).map(Number);
      if (ord.length !== item.items.length || ord.slice().sort(function (a, b) { return a - b; }).join() !== item.answer.join()) return done('invalid', 'Use every step once.');
      parts = ord.map(function (v, k) { return item.ranks ? item.ranks[v] === item.ranks[k] : v === k; });
      if (parts.every(Boolean)) { notes = tieNotes(item); return done('right'); }
      item.feedback.forEach(function (f) { if (ord.indexOf(f.pair[0]) > ord.indexOf(f.pair[1])) hints.push(f.hint); });
      return done('wrong', 'Not yet. ' + counted(parts.filter(Boolean).length, parts.length).replace('right', 'in the right place'));
    }
    if (t === 'match' || t === 'classify') {
      var n = t === 'match' ? item.left.length : item.cards.length, a = answer || [];
      for (i = 0; i < n; i++) if (a[i] == null || a[i] === '' || isNaN(+a[i])) return done('incomplete', t === 'match' ? 'Choose a match for every line, then check.' : 'Choose a place for every card, then check.');
      parts = item.answer.map(function (v, k) { return inBucket(v, +a[k]); });
      if (parts.every(Boolean)) { if (t === 'classify') notes = tieNotes(item); return done('right'); }
      item.feedback.forEach(function (f) {
        if (t === 'match' && +a[f.left] === f.right) hints.push(f.hint);
        if (t === 'classify' && +a[f.card] === f.bucket) hints.push(f.hint);
      });
      return done('wrong', 'Not yet. ' + counted(parts.filter(Boolean).length, n));
    }
    if (t === 'table') {
      var vals = [], bad = null, commas = [];
      item._blanks.forEach(function (b, k) {
        var r = parseNumber((answer || [])[k], b.cell);
        if (r.error && !bad) bad = r;
        vals.push(r.error ? null : r.value);
        commas.push(r.comma || '');
      });
      if (bad) return done(bad.error === 'empty' ? 'incomplete' : 'invalid', bad.error === 'empty' ? 'Fill every empty cell, then check.' : bad.msg);
      parts = item._blanks.map(function (b, k) { return rightNumber(b.cell, vals[k]); });
      if (parts.every(Boolean)) {
        item._blanks.forEach(function (b, k) { var hit = !near(vals[k], b.cell.answer, b.cell.tol) && acceptHit(b.cell, vals[k]); if (hit && hit.note && notes.indexOf(hit.note) < 0) notes.push(hit.note); });
        return done('right');
      }
      item.feedback.forEach(function (f) { var b = item._blanks[f.cell]; if (!parts[f.cell] && near(vals[f.cell], f.value, f.tol != null ? f.tol : b.cell.tol)) hints.push(f.hint); });
      if (!hints.length) item._blanks.forEach(function (b, k) { var auto = !parts[k] && (commas[k] || autoHint(b.cell, vals[k])); if (auto && hints.indexOf(auto) < 0) hints.push(auto); });
      return done('wrong', 'Not yet. ' + counted(parts.filter(Boolean).length, parts.length).replace('right', 'cells right'));
    }
    return done('invalid', 'This question type is not known.');
  }

  /* Small HTML helpers for generators */
  function table(head, rows, caption, cls) {
    return '<div class="table-wrap"><table' + (cls ? ' class="' + cls + '"' : '') + '>' + (caption ? '<caption>' + caption + '</caption>' : '') + '<thead><tr>' + head.map(function (h) { return '<th scope="col">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c, k) { return k === 0 ? '<th scope="row">' + c + '</th>' : '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }

  /* A match or classify item is shown as one group of radio buttons per line, not a drop-down list, when any
     choice is longer than about 28 characters (a closed drop-down cuts it off on a phone) or the screen is
     narrower than 480 px. */
  function useRadios(item, narrow) {
    if (item.type !== 'match' && item.type !== 'classify') return false;
    return !!narrow || (item.type === 'match' ? item.right : item.buckets).some(function (o) { return strip(o).trim().length > api.RADIO_LABEL; });
  }

  var DOM = typeof document !== 'undefined' && typeof root.addEventListener === 'function';
  var api = {
    version: VERSION, register: register, unregister: unregister, get: get, list: list, generate: generate, check: check, key: key,
    normalize: normalize, parseNumber: parseNumber, levelsFor: levelsFor, skillOf: skillOf, tieNotes: tieNotes, TYPES: TYPES.slice(),
    RADIO_LABEL: 28, NARROW_PX: 480, useRadios: useRadios,
    util: { fmt: fmt, trim: trim, money: money, esc: esc, strip: strip, plural: plural, clean: clean, table: table, hash: hash, rngFor: rngFor, nw: nw, nwSplit: nwSplit }
  };
  root.IS4SPractice = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (!DOM) return;

  /* =================================== the page =================================== */
  var doc = document;
  var SCRIPT = doc.currentScript;
  var BASE = SCRIPT && SCRIPT.src ? SCRIPT.src.replace(/[^\/]*$/, '') : '';
  var REDUCED = root.matchMedia ? root.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var NARROW = root.matchMedia ? root.matchMedia('(max-width: ' + (api.NARROW_PX - 0.02) + 'px)') : { matches: false };
  /* A few rules the engine needs beyond brand/site.css. Colours come from the site's own custom properties. */
  (function css() {
    if (doc.getElementById('px-engine-css')) return;
    var st = doc.createElement('style');
    st.id = 'px-engine-css';
    st.textContent = '.px-nw{white-space:nowrap}' +
      '.practice .table-wrap{overflow-x:auto;max-width:100%}' +
      /* the lesson text may break a word anywhere; in a practice table that would split a number, so a table that
         does not fit scrolls instead */
      '.practice .table-wrap th,.practice .table-wrap td{overflow-wrap:break-word}' +
      /* on a phone, tighter cells and narrower answer boxes let most tables fit without scrolling; boxes keep their 44 px height */
      '@media (max-width:480px){.practice .table-wrap th,.practice .table-wrap td{padding-left:6px;padding-right:6px}.practice .table-wrap input[type=text]{width:5em;padding-left:6px;padding-right:6px}}' +
      '.practice .table-wrap[tabindex]:focus-visible,.practice .figure-art[tabindex]:focus-visible{outline:3px solid var(--focus);outline-offset:2px}' +
      '.px-scroll{margin:6px 0 4px;font-size:15px;color:var(--slate)}' +
      '.px-scroll[hidden]{display:none}' +
      '.practice .figure-art>svg,.practice .px-q svg[viewBox]{min-width:0;max-width:100%;height:auto}' +
      '.px-pairs.px-radios .px-card{border:0;border-bottom:1px solid var(--line);margin:0;padding:8px 0 4px;min-width:0}' +
      '.px-pairs.px-radios .px-card legend{font-weight:600;margin:0 0 6px}' +
      '.px-pairs.px-radios .px-card.px-off{border-left:6px solid var(--red);padding-left:10px}' +
      '.px-note-tie{margin:6px 0 0}';
    (doc.head || doc.documentElement).appendChild(st);
  })();

  /* Keeps each short formula in text on one line (see nwSplit), inside a prompt, the worked steps or a hint.
     Tables are left alone: they scroll sideways instead. */
  var NW_SKIP = /^(SCRIPT|STYLE|SVG|SELECT|OPTION|TEXTAREA|INPUT|CODE|PRE|TABLE|BUTTON)$/i;
  function nwFix(el) {
    if (!el || !doc.createTreeWalker) return;
    var tw = doc.createTreeWalker(el, 4, null), nodes = [], n;
    while ((n = tw.nextNode())) nodes.push(n);
    nodes.forEach(function (tn) {
      for (var p = tn.parentNode; p && p !== el; p = p.parentNode) {
        if (p.nodeType === 1 && (NW_SKIP.test(p.nodeName) || (p.classList && (p.classList.contains('px-nw') || p.classList.contains('px-step-t'))))) return;
      }
      var bits = nwSplit(tn.nodeValue);
      if (!bits.some(function (b) { return b.nw; })) return;
      var frag = doc.createDocumentFragment();
      bits.forEach(function (b) {
        if (!b.nw) { frag.appendChild(doc.createTextNode(b.t)); return; }
        var sp = doc.createElement('span'); sp.className = 'px-nw'; sp.textContent = b.t; frag.appendChild(sp);
      });
      tn.parentNode.replaceChild(frag, tn);
    });
  }
  /* A chart in a .figure-art box scales to the width of the box (its viewBox, width 100%), but never so far that
     its smallest text is under SVG_MIN_TEXT px; then the box scrolls instead. A table or chart wider than its box
     scrolls inside it, a line above it says so, and the box takes keyboard focus so the arrow keys scroll it. */
  var SVG_MIN_TEXT = 10;
  function fitWide(el) {
    if (!el) return;
    Array.prototype.forEach.call(el.querySelectorAll('.figure-art > svg[viewBox]'), function (svg) {
      var vb = svg.viewBox && svg.viewBox.baseVal, f = Infinity;
      if (!vb || !vb.width) return;
      Array.prototype.forEach.call(svg.querySelectorAll('text'), function (t) { var v = parseFloat(t.getAttribute('font-size')) || parseFloat(root.getComputedStyle(t).fontSize); if (v > 0) f = Math.min(f, v); });
      if (f < Infinity) svg.style.minWidth = Math.ceil(vb.width * SVG_MIN_TEXT / f) + 'px';
    });
    Array.prototype.forEach.call(el.querySelectorAll('.table-wrap, .figure-art'), function (w) {
      var chart = w.classList.contains('figure-art');
      var tip = w.previousElementSibling && w.previousElementSibling.classList.contains('px-scroll') ? w.previousElementSibling : null;
      if (!tip) { tip = h('p', { 'class': 'px-scroll', hidden: true }, chart ? 'The chart is wider than the screen. Scroll it sideways to see all of it.' : 'The table is wider than the screen. Scroll it sideways to see every column.'); w.parentNode.insertBefore(tip, w); }
      var wide = w.offsetParent !== null && w.scrollWidth > w.clientWidth + 1;
      tip.hidden = !wide;
      /* only attributes the engine added are taken off again */
      if (wide) {
        if (!w.hasAttribute('tabindex')) { w.setAttribute('tabindex', '0'); w.setAttribute('data-px-tab', ''); }
        if (!w.hasAttribute('role')) { w.setAttribute('role', 'region'); w.setAttribute('aria-label', chart ? 'Chart, scrolls sideways' : 'Table, scrolls sideways'); w.setAttribute('data-px-role', ''); }
      } else {
        if (w.hasAttribute('data-px-tab')) { w.removeAttribute('tabindex'); w.removeAttribute('data-px-tab'); }
        if (w.hasAttribute('data-px-role')) { w.removeAttribute('role'); w.removeAttribute('aria-label'); w.removeAttribute('data-px-role'); }
      }
    });
  }
  function fitAll() { EXS.forEach(function (x) { (x.views || []).forEach(function (V) { fitWide(V.body); fitWide(V.sol); }); }); }
  var fitTimer = null;
  root.addEventListener('resize', function () { clearTimeout(fitTimer); fitTimer = setTimeout(fitAll, 150); });
  /* Crossing 480 px wide redraws the match and classify questions that change between drop-downs and radio
     buttons. The item and the learner's choices stay the same. */
  function onNarrow() {
    EXS.forEach(function (x) {
      (x.views || []).forEach(function (V) {
        var it = V.item;
        if (!it || (it.type !== 'match' && it.type !== 'classify') || useRadios(it, NARROW.matches) === V.radios) return;
        var a = readAnswer(V);
        V.body.innerHTML = '';
        renderItem(V);
        setPairs(V, a);
        nwFix(V.body); fitWide(V.body);
      });
    });
  }
  if (NARROW.addEventListener) NARROW.addEventListener('change', onNarrow); else if (NARROW.addListener) NARROW.addListener(onNarrow);

  /* Page key: the path from skills/ on, so a lesson keeps its numbers on GitHub Pages and on a local copy. */
  var PATH = (function () { var p = String(root.location && root.location.pathname || ''); var i = p.indexOf('/skills/'); return i >= 0 ? p.slice(i + 1) : p.replace(/^.*\//, ''); })();
  var STORE = 'is4s-practice-v1:' + PATH;
  var S = {};
  try { S = JSON.parse(root.localStorage.getItem(STORE) || '{}') || {}; } catch (e) { S = {}; }
  function save() { try { root.localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) { /* storage blocked: practice still works, progress is not kept */ } }

  function h(tag, attrs, html) {
    var el = doc.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { if (attrs[k] != null && attrs[k] !== false) el.setAttribute(k, attrs[k] === true ? '' : attrs[k]); });
    if (html != null) el.innerHTML = html;
    return el;
  }
  function btn(label, cls, attrs) { var b = h('button', Object.assign({ type: 'button', 'class': 'px-btn' + (cls ? ' ' + cls : '') }, attrs || {})); b.textContent = label; return b; }

  /* levels: "2" or a range "1-3" spread over the questions */
  function levelPlan(attr, count, g) {
    var m = String(attr || '').match(/^\s*(\d)\s*(?:-\s*(\d))?\s*$/);
    var a = m ? +m[1] : g.level, b = m && m[2] ? +m[2] : a, out = [];
    for (var i = 0; i < count; i++) out.push(count === 1 ? a : Math.round(a + (b - a) * i / (count - 1)));
    return out;
  }

  var pending = {}, loading = {}, EXS = [];
  /* For tests and instructors' tools: each exercise on the page with the items it shows now. */
  api.rendered = function () { return EXS.map(function (x) { return { id: x.id, el: x.el, items: (x.views || []).map(function (V) { return V.item; }), radios: (x.views || []).map(function (V) { return !!V.radios; }) }; }); };
  /* Draw every block whose generator has registered. Runs after the bank script, never inside it. */
  var flushQueued = false;
  function later() { if (!flushQueued) { flushQueued = true; setTimeout(flush, 0); } }
  function flush() {
    flushQueued = false;
    Object.keys(pending).forEach(function (pid) {
      if (!GENS[pid]) return;
      var fns = pending[pid]; delete pending[pid];
      fns.forEach(function (fn) { fn(); });
    });
  }
  function needBank(id, el) {
    var skill = skillOf(id);
    if (loading[skill]) return;
    loading[skill] = true;
    var s = doc.createElement('script');
    s.src = BASE + 'practice/' + skill + '.js';
    s.onerror = function () { failAll(skill, 'The practice questions could not load. Check your connection and reload the page.'); };
    s.onload = function () {
      flush();
      Object.keys(pending).forEach(function (pid) { if (skillOf(pid) === skill && !GENS[pid]) failAll(skill, 'This practice set is not available yet.', pid); });
    };
    doc.head.appendChild(s);
  }
  function failAll(skill, msg, onlyId) {
    EXS.forEach(function (x) {
      if (x.done || skillOf(x.id) !== skill || (onlyId && x.id !== onlyId)) return;
      x.done = true;
      x.el.innerHTML = '';
      x.el.appendChild(h('p', { 'class': 'px-error', role: 'status' }, esc(msg)));
      if (root.console) root.console.error('IS4S practice: ' + msg + ' (' + x.id + ')');
    });
  }

  function init() {
    var els = doc.querySelectorAll('.practice[data-gen]');
    Array.prototype.forEach.call(els, function (el, k) {
      var x = { el: el, k: k, id: el.getAttribute('data-gen') };
      EXS.push(x);
      if (GENS[x.id]) mount(x);
      else { (pending[x.id] = pending[x.id] || []).push(function () { mount(x); }); needBank(x.id, el); }
    });
  }

  /* One block that cannot be drawn shows its own message. It does not stop the other blocks on the page. */
  function mount(x) {
    if (x.done) return;
    try { draw(x); } catch (e) {
      x.done = true;
      x.el.innerHTML = '';
      x.el.appendChild(h('p', { 'class': 'px-error', role: 'status' }, 'These practice questions could not be shown. Reload the page to try again.'));
      if (root.console) root.console.error('IS4S practice: ' + x.id + ' could not be drawn. ' + (e && e.stack || e));
    }
  }
  function draw(x) {
    x.done = true;
    var g = GENS[x.id], el = x.el;
    var count = Math.max(1, Math.min(20, parseInt(el.getAttribute('data-count'), 10) || 4));
    var levels = levelPlan(el.getAttribute('data-level'), count, g);
    var form = el.getAttribute('data-form') || null;
    var exKey = x.id + '#' + x.k;
    var st = S[exKey] = S[exKey] || {};
    if (st.seed == null) st.seed = hash(PATH + '|' + exKey);
    st.salt = st.salt || []; st.done = st.done || [];
    var title = el.getAttribute('data-title') || g.title;
    var pre = 'px' + x.k;

    el.innerHTML = '';
    el.setAttribute('role', 'region');
    el.setAttribute('aria-labelledby', pre + '-h');
    var head = h('div', { 'class': 'px-head' });
    head.appendChild(h('h3', { id: pre + '-h', 'class': 'px-title' }, esc(title)));
    var prog = h('p', { 'class': 'px-prog', role: 'status', 'aria-live': 'polite' });
    var bar = h('div', { 'class': 'px-bar', 'aria-hidden': 'true' }, '<span></span>');
    var newSet = btn('New set', 'px-newset', { 'aria-describedby': pre + '-h' });
    head.appendChild(prog); head.appendChild(newSet);
    el.appendChild(head); el.appendChild(bar);
    el.appendChild(h('p', { 'class': 'px-note' }, 'Type or choose your answer, then press Check. New numbers changes one question. New set changes them all. Your progress stays in this browser.'));
    var ol = h('ol', { 'class': 'px-items' });
    el.appendChild(ol);

    var items = [];
    function meter() {
      var n = 0; for (var i = 0; i < count; i++) if (st.done[i]) n++;
      prog.textContent = 'Right so far: ' + n + ' of ' + count;
      bar.firstChild.style.width = (n / count * 100) + '%';
    }
    for (var i = 0; i < count; i++) items.push(itemView(i));
    function itemSeed(i) { return hash(st.seed + '|' + i + '|' + (st.salt[i] || 0)); }

    function itemView(i) {
      var id = pre + '-' + i;
      var li = h('li', { 'class': 'px-item', id: id });
      var hd = h('h4', null, 'Question ' + (i + 1) + ' ');
      var lv = h('span', { 'class': 'px-lv' }, 'Level ' + levels[i]);
      hd.appendChild(lv);
      var badge = h('span', { 'class': 'px-done', hidden: true }, 'Done');
      hd.appendChild(badge);
      var body = h('div', { 'class': 'px-body' });
      var btns = h('div', { 'class': 'px-btns' });
      var bCheck = btn('Check', 'px-primary'), bNew = btn('New numbers'), bShow = btn('Show answer', null, { 'aria-expanded': 'false', 'aria-controls': id + '-sol' });
      btns.appendChild(bCheck); btns.appendChild(bNew); btns.appendChild(bShow);
      var fb = h('div', { 'class': 'px-fb', role: 'status', 'aria-live': 'polite' });
      var sol = h('div', { 'class': 'px-sol', id: id + '-sol', hidden: true });
      li.appendChild(hd); li.appendChild(body); li.appendChild(btns); li.appendChild(fb); li.appendChild(sol);
      ol.appendChild(li);
      var V = { i: i, id: id, li: li, body: body, fb: fb, sol: sol, badge: badge, show: bShow };
      V.build = function () {
        V.item = generate(x.id, itemSeed(i), levels[i], form ? { form: form } : {});
        /* the label shows the level of the item drawn, which can differ from the level asked for */
        lv.textContent = 'Level ' + V.item.level;
        body.innerHTML = '';
        renderItem(V);
        sol.innerHTML = solutionHtml(V.item);
        nwFix(body); nwFix(sol);
        setFb(V, '', '');
        mark(V);
        fitWide(body);
      };
      bCheck.addEventListener('click', function () { doCheck(V); });
      bNew.addEventListener('click', function () { st.salt[i] = (st.salt[i] || 0) + 1; save(); V.build(); showSol(V, false); focusFirst(V); });
      bShow.addEventListener('click', function () { showSol(V, sol.hidden); });
      li.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && e.target.tagName === 'INPUT' && (e.target.type === 'text' || e.target.type === '')) { e.preventDefault(); doCheck(V); }
      });
      V.build();
      return V;
    }
    function mark(V) { var on = !!st.done[V.i]; V.li.classList.toggle('px-is-right', on); V.badge.hidden = !on; }
    function doCheck(V) {
      var r = check(V.item, readAnswer(V));
      markParts(V, r);
      if (r.ok) {
        setFb(V, 'ok', '<p><strong>Right.</strong> ' + V.item.answerText + '</p>' + (r.note ? '<p class="px-note-tie">' + esc(r.note) + '</p>' : ''));
        if (!st.done[V.i]) { st.done[V.i] = true; save(); meter(); }
        mark(V);
      } else if (r.status === 'wrong') {
        var tips = r.hints.filter(function (t, k) { return r.hints.indexOf(t) === k; }).slice(0, 3);
        setFb(V, 'no', '<p><strong>' + esc(r.message.split('.')[0]) + '.</strong>' + esc(r.message.slice(r.message.indexOf('.') + 1)) + '</p>' +
          tips.map(function (t) { return '<p class="px-tip">' + t + '</p>'; }).join('') + '<p>Work it again, or press Show answer.</p>');
      } else setFb(V, 'hint', '<p>' + esc(r.message) + '</p>');
    }
    newSet.addEventListener('click', function () {
      st.seed = freshSeed(); st.salt = []; st.done = []; save();
      items.forEach(function (V) { V.build(); showSol(V, false); });
      meter();
      prog.textContent = 'New set ready. Right so far: 0 of ' + count;
    });
    x.views = items;
    meter();
    save();
  }

  function setFb(V, cls, html) { V.fb.className = 'px-fb' + (cls ? ' px-' + cls : ''); V.fb.innerHTML = html; if (html) { nwFix(V.fb); fitWide(V.fb); } }
  function showSol(V, open) { V.sol.hidden = !open; V.show.setAttribute('aria-expanded', String(open)); V.show.textContent = open ? 'Hide answer' : 'Show answer'; if (open) fitWide(V.sol); }
  function focusFirst(V) { var f = V.body.querySelector('input, select, button'); if (f) f.focus(); }

  function solutionHtml(item) {
    var steps = item.steps.map(function (s) {
      return Array.isArray(s) ? '<li><span class="px-sl">' + s[0] + '</span> <span class="px-sw">' + s[1] + '</span></li>' : '<li>' + s + '</li>';
    }).join('');
    var ties = tieNotes(item).map(function (t) { return '<p class="px-note-tie">' + esc(t) + '</p>'; }).join('');
    return (steps ? '<ol class="px-steps">' + steps + '</ol>' : '') + '<p class="px-key"><strong>Answer:</strong> ' + item.answerText + '</p>' + ties;
  }

  /* ---------- one renderer per item type ---------- */
  function renderItem(V) {
    var it = V.item, id = V.id, b = V.body;
    b.appendChild(h('div', { 'class': 'px-q' }, it.prompt));
    if (it.type === 'number') {
      var row = h('div', { 'class': 'px-field' });
      row.appendChild(h('label', { 'for': id + '-a' }, it.label || 'Your answer'));
      var wrap = h('span', { 'class': 'px-in' });
      wrap.appendChild(h('input', { id: id + '-a', type: 'text', inputmode: 'decimal', autocomplete: 'off', spellcheck: 'false', 'aria-describedby': it.unit ? id + '-u' : null }));
      if (it.unit) wrap.appendChild(h('span', { 'class': 'px-unit', id: id + '-u' }, esc(it.unit === '$' ? 'dollars' : it.unit)));
      row.appendChild(wrap);
      b.appendChild(row);
    } else if (it.type === 'choice' || it.type === 'multi') {
      var fs = h('fieldset', { 'class': 'px-opts' });
      fs.appendChild(h('legend', null, it.legend || (it.type === 'multi' ? 'Select all that apply' : 'Choose one answer')));
      it._order.forEach(function (oi) {
        var lab = h('label', { 'class': 'px-opt' });
        lab.appendChild(h('input', { type: it.type === 'multi' ? 'checkbox' : 'radio', name: id + '-a', value: oi }));
        lab.appendChild(h('span', null, it.options[oi]));
        fs.appendChild(lab);
      });
      b.appendChild(fs);
    } else if (it.type === 'match' || it.type === 'classify') {
      var cls = it.type === 'classify';
      V.radios = useRadios(it, NARROW.matches);
      var fs2 = h('fieldset', { 'class': 'px-pairs' + (V.radios ? ' px-radios' : '') });
      fs2.appendChild(h('legend', null, it.legend || (cls ? 'Choose a place for each card' : 'Choose the match for each line')));
      var rows = cls ? it.cards : it.left, opts = cls ? it.buckets.map(function (_, k) { return k; }) : it._rorder;
      rows.forEach(function (txt, r) {
        if (V.radios) {
          /* one group of radio buttons per card or line, its text as the group's name */
          var card = h('fieldset', { 'class': 'px-card', id: id + '-s' + r });
          card.appendChild(h('legend', null, txt));
          opts.forEach(function (k) {
            var lab = h('label', { 'class': 'px-opt' });
            lab.appendChild(h('input', { type: 'radio', name: id + '-s' + r, id: id + '-s' + r + '-o' + k, value: k }));
            lab.appendChild(h('span', null, cls ? it.buckets[k] : it.right[k]));
            card.appendChild(lab);
          });
          fs2.appendChild(card);
          return;
        }
        var pr = h('div', { 'class': 'px-pair' });
        pr.appendChild(h('label', { 'for': id + '-s' + r }, txt));
        var sel = h('select', { id: id + '-s' + r });
        sel.appendChild(h('option', { value: '' }, cls ? 'Choose a place…' : 'Choose a match…'));
        opts.forEach(function (k) { sel.appendChild(h('option', { value: k }, esc(strip(cls ? it.buckets[k] : it.right[k])))); });
        pr.appendChild(sel);
        fs2.appendChild(pr);
      });
      b.appendChild(fs2);
    } else if (it.type === 'order') {
      V.cur = it._start.slice();
      var fs3 = h('fieldset', { 'class': 'px-orderset' });
      fs3.appendChild(h('legend', null, it.legend || 'Put the steps in order. Use the arrow buttons to move a step up or down.'));
      V.olist = h('ol', { 'class': 'px-order' });
      V.say = h('p', { 'class': 'px-sr', 'aria-live': 'polite' });
      fs3.appendChild(V.olist); fs3.appendChild(V.say);
      b.appendChild(fs3);
      drawOrder(V);
    } else if (it.type === 'table') {
      var t = h('table', { 'class': 'px-table' });
      if (it.caption) t.appendChild(h('caption', null, it.caption));
      var th = h('thead'), tr = h('tr');
      it.head.forEach(function (c) { tr.appendChild(h('th', { scope: 'col' }, c)); });
      th.appendChild(tr); t.appendChild(th);
      var tb = h('tbody'), n = 0;
      it.rows.forEach(function (row, r) {
        var trr = h('tr');
        row.forEach(function (cell, c) {
          if (cell && typeof cell === 'object' && cell.answer != null) {
            var td = h('td', { 'class': 'px-blank' });
            td.appendChild(h('input', { id: id + '-t' + n, type: 'text', inputmode: 'decimal', autocomplete: 'off', spellcheck: 'false', 'aria-label': strip(row[0]) + ', ' + strip(it.head[c]) }));
            trr.appendChild(td); n++;
          } else trr.appendChild(c === 0 ? h('th', { scope: 'row' }, String(cell)) : h('td', null, String(cell)));
        });
        tb.appendChild(trr);
      });
      t.appendChild(tb);
      var tw = h('div', { 'class': 'table-wrap' }); tw.appendChild(t);
      b.appendChild(tw);
    }
  }

  function drawOrder(V, focusIdx, dir) {
    var it = V.item, n = V.cur.length;
    V.olist.innerHTML = '';
    V.cur.forEach(function (ix, pos) {
      var li = h('li', { 'class': 'px-step' });
      li.appendChild(h('span', { 'class': 'px-step-n', 'aria-hidden': 'true' }, String(pos + 1)));
      li.appendChild(h('span', { 'class': 'px-step-t' }, it.items[ix]));
      var up = btn('↑', 'px-move', { 'aria-label': 'Move up: ' + strip(it.items[ix]), 'data-ix': ix, 'data-dir': 'up' });
      var dn = btn('↓', 'px-move', { 'aria-label': 'Move down: ' + strip(it.items[ix]), 'data-ix': ix, 'data-dir': 'down' });
      if (pos === 0) up.setAttribute('aria-disabled', 'true');
      if (pos === n - 1) dn.setAttribute('aria-disabled', 'true');
      [up, dn].forEach(function (bt) { bt.addEventListener('click', function () { move(V, +bt.getAttribute('data-ix'), bt.getAttribute('data-dir')); }); });
      var bx = h('span', { 'class': 'px-step-btns' }); bx.appendChild(up); bx.appendChild(dn);
      li.appendChild(bx);
      V.olist.appendChild(li);
    });
    if (focusIdx != null) {
      var sel = V.olist.querySelector('button[data-ix="' + focusIdx + '"][data-dir="' + dir + '"]');
      if (sel && sel.getAttribute('aria-disabled') === 'true') sel = V.olist.querySelector('button[data-ix="' + focusIdx + '"][data-dir="' + (dir === 'up' ? 'down' : 'up') + '"]');
      if (sel) sel.focus();
    }
  }
  function move(V, ix, dir) {
    var pos = V.cur.indexOf(ix), to = dir === 'up' ? pos - 1 : pos + 1;
    if (to < 0 || to >= V.cur.length) return;
    V.cur.splice(pos, 1); V.cur.splice(to, 0, ix);
    drawOrder(V, ix, dir);
    V.say.textContent = strip(V.item.items[ix]) + ', now step ' + (to + 1) + ' of ' + V.cur.length + '.';
    var li = V.olist.children[to];
    if (li && !REDUCED.matches) { li.classList.add('px-moved'); setTimeout(function () { li.classList.remove('px-moved'); }, 400); }
  }

  function readAnswer(V) {
    var it = V.item, id = V.id, q = function (s) { return V.body.querySelector(s); };
    switch (it.type) {
      case 'number': return q('#' + id + '-a').value;
      case 'choice': var c = q('input[name="' + id + '-a"]:checked'); return c ? +c.value : null;
      case 'multi': return Array.prototype.map.call(V.body.querySelectorAll('input[name="' + id + '-a"]:checked'), function (e) { return +e.value; });
      case 'order': return V.cur.slice();
      case 'match': case 'classify':
        return (it.type === 'match' ? it.left : it.cards).map(function (_, r) {
          if (V.radios) { var c2 = q('input[name="' + id + '-s' + r + '"]:checked'); return c2 ? +c2.value : null; }
          var v = q('#' + id + '-s' + r).value; return v === '' ? null : +v;
        });
      case 'table': return it._blanks.map(function (_, n) { return q('#' + id + '-t' + n).value; });
    }
    return null;
  }
  /* Puts back the learner's choices after a match or classify question is redrawn. */
  function setPairs(V, a) {
    (a || []).forEach(function (v, r) {
      if (V.radios) { if (v != null) { var e = V.body.querySelector('#' + V.id + '-s' + r + '-o' + v); if (e) e.checked = true; } }
      else { var s2 = V.body.querySelector('#' + V.id + '-s' + r); if (s2) s2.value = v == null ? '' : String(v); }
    });
  }
  function markParts(V, r) {
    var it = V.item, id = V.id;
    var els = it.type === 'match' || it.type === 'classify' ? (it.type === 'match' ? it.left : it.cards).map(function (_, k) { return V.body.querySelector('#' + id + '-s' + k); })
      : it.type === 'table' ? it._blanks.map(function (_, k) { return V.body.querySelector('#' + id + '-t' + k); })
        : it.type === 'number' ? [V.body.querySelector('#' + id + '-a')] : [];
    els.forEach(function (e, k) {
      var bad = r.status === 'wrong' && (r.parts ? r.parts[k] === false : true);
      if (V.radios && e.tagName === 'FIELDSET') {
        /* a radio group: mark the group, and each of its buttons for screen readers */
        e.classList.toggle('px-off', bad);
        Array.prototype.forEach.call(e.querySelectorAll('input'), function (inp) { if (bad) inp.setAttribute('aria-invalid', 'true'); else inp.removeAttribute('aria-invalid'); });
        return;
      }
      if (bad) e.setAttribute('aria-invalid', 'true'); else e.removeAttribute('aria-invalid');
    });
    if (it.type === 'order') Array.prototype.forEach.call(V.olist.children, function (li, k) { li.classList.toggle('px-off', r.status === 'wrong' && r.parts && !r.parts[k]); });
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
})(typeof window !== 'undefined' ? window : globalThis);
