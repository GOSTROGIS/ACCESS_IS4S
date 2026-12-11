'use strict';
/* Renders wm-draw.js figures to PNG for the slides, in the site's colours (brand/site.css and the unit-page styles).
   renderFigs([[name, params], ...], outDir) -> Map key -> { file, w, h } (pixels at 2x). */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const ROOT = path.resolve(__dirname, '../../../..');
const BASE = require('../wm-draw.js');
const FIGS = Object.assign({}, BASE, require('./deck-figs.js')(BASE)); /* worked-example drawings plus the question drawings */

async function renderFigs(specs, outDir) {
  const { chromium } = require('playwright');
  fs.mkdirSync(outDir, { recursive: true });
  const site = fs.readFileSync(path.join(ROOT, 'brand/site.css'), 'utf8');
  const unit = fs.readFileSync(path.join(ROOT, 'programs/welding/intake-143/math/unit-12-rigging.html'), 'utf8');
  const css = (unit.match(/<style>([\s\S]*?)<\/style>/) || [])[1] || '';
  const out = new Map();
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const page = await browser.newPage({ viewport: { width: 1100, height: 800 }, deviceScaleFactor: 2, colorScheme: 'light' });
  for (const [name, params] of specs) {
    const key = name + ':' + JSON.stringify(params);
    if (out.has(key)) continue;
    if (!FIGS[name]) throw new Error('no figure ' + name);
    const svg = FIGS[name](k => params[k] === undefined ? 0 : params[k]);
    if (!svg || svg.indexOf('<svg') !== 0) throw new Error('figure ' + key + ' drew nothing');
    if (/NaN|undefined/.test(svg)) throw new Error('figure ' + key + ' has NaN');
    const file = path.join(outDir, name + '-' + crypto.createHash('md5').update(key).digest('hex').slice(0, 10) + '.png');
    await page.setContent('<!doctype html><html><head><style>' + site + css + 'body{margin:0;background:tokens.surface}.wd-svg svg{margin:0;border-radius:0;width:1040px}</style></head><body><div class="wd-svg">' + svg + '</div></body></html>');
    const el = await page.$('.wd-svg svg');
    const box = await el.boundingBox();
    await el.screenshot({ path: file });
    require('child_process').execFileSync('python3', ['-c', 'import sys;from PIL import Image;i=Image.open(sys.argv[1]).convert("RGB").quantize(colors=96,method=2);i.save(sys.argv[1],optimize=True)', file]);
    out.set(key, { file, w: box.width, h: box.height });
  }
  await browser.close();
  return out;
}
module.exports = { renderFigs, key: (name, params) => name + ':' + JSON.stringify(params) };
