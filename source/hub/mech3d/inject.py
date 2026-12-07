"""Put the 3D model loader into the Mechanical Aptitude page of the Numeracy Hub.

The page is stored as a JSON string (script id="src-mech") inside skills/numeracy/hub/index.html
and shown in a srcdoc frame. This script decodes it, puts loader.js before </body> between markers
(so running it again replaces the old copy), and encodes it back the same way the hub does.
--test also writes the page on its own to skills/numeracy/hub/_mech-test.html for local checks.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
HUB = ROOT / 'skills/numeracy/hub/index.html'
LOADER = Path(__file__).with_name('loader.js').read_text(encoding='utf-8')
A, B = '<!-- mech3d -->', '<!-- /mech3d -->'

html = HUB.read_text(encoding='utf-8')
m = re.search(r'(<script type="application/json" id="src-mech">)(.*?)(</script>)', html, re.S)
doc = json.loads(m.group(2))
block = A + '<script>\n' + LOADER + '</script>' + B
if A in doc:
    doc = re.sub(re.escape(A) + '.*?' + re.escape(B), lambda _: block, doc, flags=re.S)
else:
    i = doc.rindex('</body>')
    doc = doc[:i] + block + '\n' + doc[i:]
enc = json.dumps(doc, ensure_ascii=False).replace('</', '<\\/')
html = html[:m.start(2)] + enc + html[m.end(2):]
HUB.write_text(html, encoding='utf-8')
if '--test' in sys.argv:
    (HUB.parent / '_mech-test.html').write_text(doc, encoding='utf-8')
print('mech3d loader in place,', len(LOADER), 'chars')
