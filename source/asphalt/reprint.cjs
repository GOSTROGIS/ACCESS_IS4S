// Re-print asphalt PDFs from their (purged) HTML sources, keeping the
// existing footer label ("ACCESS IS4S · <label> · n / N") read from the old PDF.
// Usage: node source/asphalt/reprint.cjs <path/to/file.pdf> ...   (paths relative to programs/asphalt-paving/curriculum)
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const ROOT = path.join(__dirname, '../../programs/asphalt-paving/curriculum');

function footerLabel(pdf) {
  const txt = execFileSync('pdftotext', ['-q', '-f', '2', '-l', '3', pdf, '-']).toString();
  const m = txt.match(/ACCESS IS4S · (.+?) · \d+ \/ \d+/);
  if (!m) throw new Error('no footer label in ' + pdf);
  return m[1];
}

(async () => {
  const browser = await chromium.launch();
  for (const rel of process.argv.slice(2)) {
    const pdf = path.join(ROOT, rel);
    const html = pdf.replace(/\.pdf$/, '.html');
    if (!fs.existsSync(html)) throw new Error('missing ' + html);
    const label = footerLabel(pdf);
    const page = await browser.newPage();
    await page.goto('file://' + html, { waitUntil: 'networkidle' });
    await page.emulateMedia({ media: 'print' });
    const tmp = pdf + '.new';
    await page.pdf({
      path: tmp, format: 'A4', printBackground: true, preferCSSPageSize: true,
      margin: { top: '16mm', right: '16mm', bottom: '18mm', left: '16mm' },  // used when the page has no @page rule
      outline: true, tagged: true,                                          // keep PDF bookmarks
      displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: `<div style="width:100%;text-align:center;font:7px 'IBM Plex Sans',Arial,sans-serif;color:#777">ACCESS IS4S · ${label.replace(/&/g, '&amp;').replace(/</g, '&lt;')} · <span class="pageNumber"></span> / <span class="totalPages"></span></div>`,
    });
    await page.close();
    fs.renameSync(tmp, pdf);
    console.log(rel, '→', label);
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
