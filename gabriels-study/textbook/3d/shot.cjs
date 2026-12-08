// Render a 3D scene to PNG: node shot.cjs scene out.png [w h mode]
const path = require('path'), http = require('http'), fs = require('fs');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..', '..', '..');
const types = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png' };
(async () => {
  // node shot.cjs scene out.png [w h mode]   or   node shot.cjs --batch scene=out.png[@mode] ...
  const args = process.argv.slice(2);
  const jobs = args[0] === '--batch'
    ? args.slice(1).map(a => { const [sc, rest] = a.split('='); const [o, md] = rest.split('@'); return { scene: sc, out: o, w: 1600, h: 1000, mode: md || '' }; })
    : [{ scene: args[0], out: args[1], w: +(args[2] || 1600), h: +(args[3] || 1000), mode: args[4] || '' }];
  const srv = http.createServer((q, s) => {
    const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); s.end(); } else { s.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); s.end(d); } });
  }).listen(0);
  const port = srv.address().port;
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const { scene, out, w, h, mode } of jobs) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: +(process.env.TB_SCALE || 2) });
    p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) console.error(scene, 'console:', m.text()); });
    p.on('pageerror', e => console.error(scene, 'pageerror:', e.message));
    await p.goto(`http://localhost:${port}/gabriels-study/textbook/3d/render.html?render=1&scene=${scene}${mode ? '&mode=' + mode : ''}`);
    await p.waitForFunction(() => window.__done || window.__error, null, { timeout: 180000 });
    const err = await p.evaluate(() => window.__error);
    if (err) { console.error(scene, err); process.exitCode = 1; }
    await p.screenshot({ path: out });
    await p.close();
    console.log('rendered', scene);
  }
  await b.close(); srv.close();
})();
