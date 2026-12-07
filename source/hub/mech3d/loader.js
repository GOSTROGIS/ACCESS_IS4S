/* Mechanical Aptitude page: 3D models in front of the module drawings.
   The page runs inside a srcdoc frame of the Numeracy Hub, so every address is made absolute
   against the hub's own address. Each model reads the module's live state (window.VIZ.API.mN.state())
   every frame, so the 2D drawing, its controls and the 3D model always agree. The 2D drawing stays
   in the page one tap away, and it is what shows when WebGL is missing. */
(function () {
  'use strict';
  var MODELS = ['m2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8'];
  var D = document;
  var webgl = (function () { try { var c = D.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
  if (!webgl || !window.VIZ || !window.VIZ.API || !window.URL) return;
  var hub;
  try { hub = (window.parent && window.parent !== window ? window.parent.location.href : location.href).split('#')[0]; } catch (e) { hub = location.href.split('#')[0]; }
  if (!/^https?:/.test(hub)) return;
  var ROOT = new URL('../../../', hub).href;   // the hub lives at skills/numeracy/hub/
  var ENGINE = ROOT + 'gabriels-study/textbook/3d/';
  var THREE_DIR = ROOT + 'gabriels-study/textbook/vendor/three/';

  var map = D.createElement('script'); map.type = 'importmap';
  map.textContent = JSON.stringify({ imports: { three: THREE_DIR + 'three.module.min.js', 'three/addons/': THREE_DIR + 'addons/' } });
  D.head.appendChild(map);
  var css = D.createElement('link'); css.rel = 'stylesheet'; css.href = ENGINE + 'tb3d.css'; D.head.appendChild(css);
  var st = D.createElement('style');
  st.textContent = '.vz3d{margin:0 0 6px;aspect-ratio:16/11;max-width:none}.vz3d[hidden],.vz-flip[hidden]{display:none}' +
    '.vz-flip{font:600 13px var(--f-body,Arial,sans-serif);padding:5px 10px;border:1px solid silver;border-radius:999px;background:white;color:inherit;cursor:pointer;margin:6px 0 0}';
  D.head.appendChild(st);

  var engine = null;
  function getEngine() { return engine || (engine = import(ENGINE + 'tb3d.js')); }

  MODELS.forEach(function (key) {
    var host = D.getElementById('viz-' + key);
    var api = window.VIZ.API[key];
    if (!host || host.hidden || !api) return;
    var fig = host.querySelector('.vz-fig'), svgBox = host.querySelector('.vz-svg');
    if (!fig || !svgBox) return;
    var box = D.createElement('div'); box.className = 'tb3d-host vz3d';
    var flip = D.createElement('button'); flip.type = 'button'; flip.className = 'vz-flip';
    svgBox.parentNode.insertBefore(box, svgBox);
    fig.appendChild(flip);
    var view3d = true, live = null, busy = false;
    function layout() { box.hidden = !view3d; svgBox.style.display = view3d ? 'none' : ''; flip.textContent = view3d ? 'Show the 2D drawing' : 'Show the 3D model'; }
    function glow() { return Array.prototype.map.call(svgBox.querySelectorAll('.glow-part[data-part]'), function (n) { return n.getAttribute('data-part'); }); }
    function go() {
      if (!view3d || live || busy) return;
      busy = true;
      getEngine().then(function (E) { return E.mount(box, 'mech-' + key, { noPlay: true, state: api.state, api: api, glow: glow, host: host }); })
        .then(function (v) { busy = false; if (!view3d) { v.destroy(); return; } live = v; })
        .catch(function (err) { busy = false; if (window.console) console.warn('3D ' + key + ': ' + err.message); view3d = false; layout(); flip.hidden = true; });
    }
    flip.addEventListener('click', function () {
      view3d = !view3d;
      if (!view3d && live) { live.destroy(); live = null; }
      layout(); go();
    });
    layout();
    if (window.IntersectionObserver) {
      var io = new IntersectionObserver(function (es) { if (es[es.length - 1].isIntersecting) { io.disconnect(); go(); } }, { rootMargin: '400px' });
      io.observe(box);
    } else go();
  });
})();
