"""Copy the learner-facing asphalt curriculum from Business into the IS4S site and point
every link to material left in Business at that file on GitHub.

python3 integrate.py BUSINESS_ASPHALT_DIR IS4S_DEST_DIR COMMIT"""
import os, re, shutil, sys
from urllib.parse import unquote
import pick as sel

SRC, DEST, COMMIT = sys.argv[1], sys.argv[2], sys.argv[3]
BASE = 'https://github.com/GOSTROGIS/Business/'
REPO_PREFIX = 'curriculum/asphalt-paving'
kept = {r for r, ok in sel.files() if ok}
TEXT = {'.html', '.md', '.css', '.svg', '.json', '.js', '.csv', '.txt'}
LINK = re.compile(r'''((?:href|src|data-src|poster)\s*=\s*["']|\]\(<?)([^"'()<>\s#?]+)([^"'()<>\s]*)''')

def target(page, url):
    """The Business URL for a relative link that leaves the copied tree, or None to keep it."""
    if re.match(r'^[a-z][a-z0-9+.-]*:|^//|^/', url, re.I) or not url: return None
    path = os.path.normpath(os.path.join(os.path.dirname(page), unquote(url))).replace(os.sep, '/')
    if path.startswith('..'):  # outside asphalt-paving: elsewhere in the Business repo
        full = os.path.normpath(os.path.join(REPO_PREFIX, path)).replace(os.sep, '/')
        if full.startswith('..'): return None
    else:
        if path in kept: return None
        if os.path.isdir(os.path.join(SRC, path)):
            if os.path.join(path, 'index.html').replace(os.sep, '/') in kept: return None
            return BASE + 'tree/' + COMMIT + '/' + REPO_PREFIX + '/' + path
        full = REPO_PREFIX + '/' + path
    if full.endswith('/index.html'): return BASE + 'tree/' + COMMIT + '/' + full[:-len('/index.html')]
    return BASE + 'blob/' + COMMIT + '/' + full

changed = 0
for rel in sorted(kept):
    src, dst = os.path.join(SRC, rel), os.path.join(DEST, rel)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    if os.path.splitext(rel)[1].lower() in TEXT:
        s = open(src, encoding='utf-8', errors='surrogateescape').read()
        def fix(m):
            global changed
            t = target(rel, m.group(2))
            if t is None: return m.group(0)
            changed += 1
            return m.group(1) + t + m.group(3)
        open(dst, 'w', encoding='utf-8', errors='surrogateescape').write(LINK.sub(fix, s))
    else:
        shutil.copy2(src, dst)
print(len(kept), 'files copied,', changed, 'links pointed at Business')

# The public site must not show build notes, AI-tool names or GitHub links:
# clean the copied pages, captions and PDFs straight after every sync.
import subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
subprocess.run([sys.executable, os.path.join(HERE, 'purge.py')], check=True)
subprocess.run([sys.executable, os.path.join(HERE, 'strip_pdf_links.py')], check=True)
print('Re-print changed PDFs from their HTML with: node source/asphalt/reprint.cjs <pdf paths>')
