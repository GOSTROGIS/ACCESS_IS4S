/* Gabriel's Study: shared helpers. Progress is kept in this browser only. */
(function () {
  const LV = (window.RAC1 && window.RAC1.meta.level) || 1;
  const KEY = 'rac' + LV + '.progress.v1';
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function save(p) {
    try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) { /* storage blocked: progress lasts for this visit */ }
  }
  const state = load();
  state.rating = state.rating || {};
  state.tasks = state.tasks || {};
  const LABELS = ['New', 'Shaky', 'OK', 'Solid'];
  function comps() {
    return window.RAC1.lines.flatMap(l => l.competencies.map(c => Object.assign({ line: l.id }, c)));
  }
  function find(id) {
    for (const group of [window.RAC1.lines, window.RAC1.training || []]) {
      for (const l of group) for (const c of l.competencies) if (c.id === id) return { line: l, comp: c, training: group !== window.RAC1.lines };
    }
    return null;
  }
  function readiness() {
    let got = 0;
    for (const c of comps()) got += c.questions * (state.rating[c.id] || 0) / 3;
    return Math.round(got);
  }
  function el(tag, attrs, kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'text') n.textContent = v;
      else if (k === 'html') n.innerHTML = v;
      else n.setAttribute(k, v);
    }
    for (const k of kids || []) n.append(k);
    return n;
  }
  function rater(id, onchange) {
    const box = el('span', { class: 'rate', role: 'group', 'aria-label': 'How well do you know ' + id });
    LABELS.forEach((lab, i) => {
      const b = el('button', { type: 'button', 'aria-pressed': String((state.rating[id] || 0) === i), text: lab });
      b.addEventListener('click', () => {
        state.rating[id] = i;
        save(state);
        box.querySelectorAll('button').forEach((x, j) => x.setAttribute('aria-pressed', String(j === i)));
        if (onchange) onchange();
      });
      box.append(b);
    });
    return box;
  }
  const NAMES = { 1: 'Level 1', 2: 'Level 2', 3: 'Level 3', 4: 'Level 4 · Red Seal' };
  function title() { return window.RAC1.meta.title || ('Level ' + LV); }
  function relabel() {
    /* pages are written for Level 1: swap the level name and question count in their text */
    if (LV === 1) return;
    const q = String(window.RAC1.meta.examQuestions);
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walk.nextNode()) nodes.push(walk.currentNode);
    for (const n of nodes) {
      if (n.parentElement && n.parentElement.closest('script,style,#lv-switch,#textbooks')) continue;
      const t = n.nodeValue.replace(/Level 1/g, title()).replace(/\b100([ -])question/g, q + '$1question').replace(/of 100 answered/g, 'of ' + q + ' answered');
      if (t !== n.nodeValue) n.nodeValue = t;
    }
    document.title = document.title.replace(/Level 1/g, title());
  }
  function switcher() {
    const head = document.querySelector('.site-head .head-text');
    if (!head || document.getElementById('lv-switch')) return;
    const nav = el('nav', { id: 'lv-switch', class: 'lv-switch', 'aria-label': 'Choose a level' });
    const here = /competency\.html$/.test(location.pathname) ? 'index.html' : location.pathname.split('/').pop() || 'index.html';
    for (const n of [1, 2, 3, 4]) {
      const a = el('a', { href: here + '?lv=' + n, text: NAMES[n] });
      if (n === LV) a.setAttribute('aria-current', 'page');
      nav.append(a);
    }
    head.append(nav);
  }
  document.addEventListener('DOMContentLoaded', () => { relabel(); switcher(); });
  window.Study = { state, save: () => save(state), comps, find, readiness, el, rater, LABELS, level: LV, title };
})();
