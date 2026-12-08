// Work out calculator keys and displays for TI-30Xa key sequences, with CalcKit in headless Chrome.
// node calc/keys.cjs in.json out.json   in: ["seq", ...]   out: { seq: { ti30xa: {keys, main}, el531xt: {keys, main, top} } }
const fs = require('fs'), path = require('path');
const { chromium } = require(require.resolve('playwright', { paths: [path.join(__dirname, '..', '3d')] }));
(async () => {
  const seqs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage();
  await p.setContent('<html><body></body></html>');
  await p.addScriptTag({ path: path.join(__dirname, '..', 'vendor', 'calc-kit.js') });
  const out = await p.evaluate(seqs => {
    const K = window.CalcKit, r = {};
    for (const s of seqs) {
      r[s] = {};
      for (const id of ['ti30xa', 'el531xt']) {
        try {
          const sc = K.screen(s, id);
          r[s][id] = { keys: K.keysFor(s, id).map(k => k.shift ? [k.shift, k.label] : [k.label]), main: sc.main, exp: sc.exp || '', top: sc.top || '', notes: K.notesFor(s, id) || [] };
        } catch (e) { r[s][id] = { error: String(e.message || e) }; }
      }
    }
    return r;
  }, seqs);
  fs.writeFileSync(process.argv[3], JSON.stringify(out, null, 1));
  await b.close();
})();
