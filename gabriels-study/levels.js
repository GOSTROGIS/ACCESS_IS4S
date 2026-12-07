/* Gabriel's Study: picks the level (1 to 4) and loads its data before the page script runs.
   ?lv=N sets the level and remembers it. data-needs names the extra banks a page uses. */
(function () {
  const KEY = 'rac.level';
  const asked = parseInt(new URLSearchParams(location.search).get('lv'), 10);
  let lv = 1;
  try {
    if (asked >= 1 && asked <= 4) localStorage.setItem(KEY, String(asked));
    lv = parseInt(localStorage.getItem(KEY), 10) || 1;
  } catch (e) { /* storage blocked: the level comes from the address only */ }
  if (asked >= 1 && asked <= 4) lv = asked;
  if (!(lv >= 1 && lv <= 4)) lv = 1;
  window.RACLEVEL = lv;
  const sfx = lv === 1 ? '' : '-l' + lv;
  const needs = ((document.currentScript && document.currentScript.dataset.needs) || '').split(/\s+/);
  const files = ['level' + lv + '-data.js'];
  if (needs.includes('questions')) files.push('questions' + sfx + '.js');
  if (needs.includes('terms')) files.push('terms' + sfx + '.js');
  for (const f of files) document.write('<script src="' + f + '"><\/script>');
})();
