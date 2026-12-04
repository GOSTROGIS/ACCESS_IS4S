"""Pick the learner-facing files of Business/curriculum/asphalt-paving for the IS4S site.
Source scans, OCR text, manufacturer manuals, archived sources, ZIP bundles and build
tooling stay in Business. Links to them are rewritten to point there."""
import os, sys
ROOT = os.environ.get('ASPHALT_SRC') or sys.argv[1]
LEAVE_DIRS = {
    'context', 'sources', 'caterpillar/sources', 'caterpillar/downloads', 'caterpillar/text',
    'manuals/deere-410g-omt166701-d1', 'manuals/pdfs', 'manuals/extracts',
    'ms-4/assets', 'ms-4/pdf', 'ms-4/data', 'ms-4/text', 'ms-4/reader', 'ms-4/edits',
    'readiness/sources', 'readiness/downloads', 'readiness/text', 'readiness/web',
    'whmis/sources', 'textbook/provenance', 'line-a/research', 'textbook/series/sources',
}
LEAVE_NAMES = {'tools', 'records', '.gitignore', 'VALIDATION.md', 'validation-results.json'}
LEAVE_FILES = {'readiness/index.html', 'ms-4/index.html', 'caterpillar/index.html'}
LEAVE_EXT = {'.zip', '.py', '.cjs', '.mjs', '.sh', '.cmd'}
def keep(rel):
    parts = rel.split('/')
    if rel in LEAVE_FILES or parts[-1] == 'search-index.js': return False
    if any(p in LEAVE_NAMES for p in parts): return False
    if any(rel == d or rel.startswith(d + '/') for d in LEAVE_DIRS): return False
    return os.path.splitext(rel)[1].lower() not in LEAVE_EXT
def files():
    for dp, dn, fn in os.walk(ROOT):
        for f in fn:
            rel = os.path.relpath(os.path.join(dp, f), ROOT).replace(os.sep, '/')
            yield rel, keep(rel)
if __name__ == '__main__':
    k = [(r, os.path.getsize(os.path.join(ROOT, r))) for r, ok in files() if ok]
    print(len(k), 'files', round(sum(s for _, s in k) / 2**20), 'MiB')
    for r, s in sorted(k, key=lambda x: -x[1])[:8]: print(' ', round(s / 2**20, 1), 'MiB', r)
