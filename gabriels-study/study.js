/* Gabriel's Study: shared helpers. Progress is kept in this browser only. */
(function () {
  const KEY = 'rac1.progress.v1';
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
  window.Study = { state, save: () => save(state), comps, readiness, el, rater, LABELS };
})();
