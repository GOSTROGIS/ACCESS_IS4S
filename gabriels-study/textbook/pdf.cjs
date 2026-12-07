// Print book-print.html to PDF with page numbers: node pdf.cjs in.html out.pdf "Level 1"
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const [src, out, lv] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage();
  await p.goto('file://' + path.resolve(src), { waitUntil: 'load' });
  await p.pdf({
    path: out, format: 'Letter', printBackground: true,
    margin: { top: '0.7in', bottom: '0.7in', left: '0.75in', right: '0.75in' },
    displayHeaderFooter: true,
    headerTemplate: '<div style="font:9px Arial;color:#625D58;width:100%;padding:0 0.75in;text-align:right">RAC Mechanic ' + lv + ' · Gabriel’s Study</div>',
    footerTemplate: '<div style="font:9px Arial;color:#625D58;width:100%;text-align:center"><span class="pageNumber"></span></div>',
  });
  await b.close();
})();
