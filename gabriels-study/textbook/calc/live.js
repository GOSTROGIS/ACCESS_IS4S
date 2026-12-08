/* Textbook calculator blocks. Each .keys block holds a static table of key chips (what the PDF and Word book print).
   With CalcKit loaded, the table is replaced on screen by live key blocks for the TI-30Xa and the Sharp EL-531XT.
   Run plays the keys on the floating calculator, which opens on that model. */
(function () {
  var MODELS = ['ti30xa', 'el531xt'];
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function render() {
    var K = window.CalcKit; if (!K) return;
    document.querySelectorAll('.keys[data-seq]').forEach(function (el) {
      var list = [{ label: el.getAttribute('data-label') || 'Keys', seq: el.getAttribute('data-seq') }];
      var live = el.querySelector('.keys-live');
      if (!live) { live = document.createElement('div'); live.className = 'keys-live'; el.appendChild(live); }
      live.innerHTML = MODELS.map(function (id) {
        var notes = K.notesFor ? [].concat(K.notesFor(list[0].seq, id) || []) : [];
        return K.blockHtml(list, {}, id).replace(/class="tikeys-run"/g, 'class="tikeys-run" data-model="' + id + '"') +
          (notes.length ? '<p class="keys-note">' + esc(notes.join(' ')) + '</p>' : '');
      }).join('');
      el.classList.add('is-live');
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.tikeys-run[data-model]');
    if (b && window.CalcKit && window.CalcKit.getModel() !== b.getAttribute('data-model')) window.CalcKit.setModel(b.getAttribute('data-model'));
  }, true);
  function start() {
    var K = window.CalcKit; if (!K) return;
    if (MODELS.indexOf(K.getModel()) < 0) K.setModel('ti30xa');
    K.mount({}); K.onChange(function () { setTimeout(render, 0); }); render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
