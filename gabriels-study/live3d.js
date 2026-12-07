/* Live 3D figures for Gabriel's Study pages. A page loads the engine as a module (window.TB3D),
   then calls Live3D.attach(figure, scene) to put the 3D model in front of an existing 2D figure.
   The 2D figure stays in the page, one tap away, and is what shows when WebGL is missing. */
(function () {
  'use strict';
  const webgl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
  const waiting = [];
  window.addEventListener('tb3d', () => { waiting.splice(0).forEach(f => f()); });
  const ready = fn => { if (window.TB3D) fn(); else waiting.push(fn); };

  function attach(fig, scene, o = {}) {
    const h = { live: null, view3d: webgl, mode: o.mode };
    if (!webgl) return h;
    const host = document.createElement('div');
    host.className = 'tb3d-host live3d' + (o.cls ? ' ' + o.cls : '');
    const flip = document.createElement('button');
    flip.type = 'button'; flip.className = 'tb3d-flip';
    fig.before(host); fig.after(flip);
    const layout = () => {
      host.hidden = !h.view3d; fig.style.display = h.view3d ? 'none' : '';
      flip.textContent = h.view3d ? (o.to2d || 'Show the 2D diagram') : (o.to3d || 'Show the 3D model');
    };
    const go = () => ready(async () => {
      if (!h.view3d || h.live) return;
      try {
        h.live = await window.TB3D.mount(host, scene, { mode: h.mode, onPick: o.onPick, noPlay: o.noPlay });
        if (o.onLive) o.onLive(h.live);
      } catch (err) { console.error(err); h.view3d = false; layout(); }
    });
    flip.addEventListener('click', () => {
      h.view3d = !h.view3d;
      if (!h.view3d && h.live) { h.live.destroy(); h.live = null; }
      layout(); go();
    });
    h.setMode = id => { h.mode = id; if (h.live) h.live.setMode(id); };
    layout(); go();
    return h;
  }
  window.Live3D = { attach, webgl };
})();
