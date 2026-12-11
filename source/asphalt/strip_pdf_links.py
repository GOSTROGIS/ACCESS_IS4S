"""Remove GitHub link annotations from the asphalt PDFs (the linked text stays).

Run from the repository root:  python3 source/asphalt/strip_pdf_links.py
"""
import os
import pypdf

ROOT = os.path.join(os.path.dirname(__file__), '..', '..', 'programs', 'asphalt-paving')


def github_link(annot):
    o = annot.get_object()
    return 'github' in str((o.get('/A') or {}).get('/URI', '')).lower()


total = 0
for d, _, files in os.walk(ROOT):
    for f in files:
        if not f.endswith('.pdf'):
            continue
        path = os.path.join(d, f)
        r = pypdf.PdfReader(path)
        hits = sum(github_link(a) for p in r.pages for a in (p.get('/Annots') or []))
        if not hits:
            continue
        w = pypdf.PdfWriter(clone_from=r)
        for p in w.pages:
            annots = p.get('/Annots')
            if annots:
                keep = [a for a in annots if not github_link(a)]
                p[pypdf.generic.NameObject('/Annots')] = pypdf.generic.ArrayObject(keep)
        w.write(path)
        total += hits
        print(os.path.relpath(path, ROOT), hits, 'links removed')
print(total, 'GitHub links removed')
