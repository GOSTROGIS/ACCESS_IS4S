"""Put the 3D model card loader into Shape Canvas (skills/numeracy/shape-canvas/index.html).

The loader (loader.html: its styles and a small script) goes before </body> between markers, so running this
again replaces the old copy. The card itself is skills/numeracy/shape-canvas/solid3d.js.
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
PAGE = ROOT / 'skills/numeracy/shape-canvas/index.html'
LOADER = Path(__file__).with_name('loader.html').read_text(encoding='utf-8')
A, B = '<!-- solid3d -->', '<!-- /solid3d -->'

html = PAGE.read_text(encoding='utf-8')
block = A + '\n' + LOADER.rstrip() + '\n' + B
if A in html:
    html = re.sub(re.escape(A) + '.*?' + re.escape(B), lambda _: block, html, flags=re.S)
else:
    i = html.rindex('</body>')
    html = html[:i] + block + '\n' + html[i:]
PAGE.write_text(html, encoding='utf-8')
print('solid3d loader in place,', len(LOADER), 'chars')
