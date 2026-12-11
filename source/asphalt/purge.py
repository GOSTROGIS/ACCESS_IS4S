"""Remove build, repository and AI-tool references from the published asphalt curriculum.

python3 source/asphalt/purge.py [programs/asphalt-paving]

Run it after integrate.py. It edits the HTML and Markdown in place and is safe to run again:
- every link to github.com is removed and its words are kept as plain text
  (images that pointed at GitHub use the local copy under textbook/assets/diagrams/);
- "Build and maintain", "Build and verify", "Edit and rebuild" and "Rebuild" sections are removed;
- commit IDs, Git blob and snapshot wording, build-script names and repository wording are removed;
- AI product names in the learner activities become "an AI assistant" or "an AI tool".
The font licence files (archivo-LICENSE.txt) are left as they are: the licence requires its text unchanged.
PDFs are not edited here; rebuild them from the HTML with source/asphalt/repdf.py."""
import os, re, sys

ROOT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '../../programs/asphalt-paving'))
REPO = os.path.abspath(os.path.join(ROOT, '../..'))
DIAGRAMS = os.path.join(REPO, 'textbook/assets/diagrams')

GH_A = re.compile(r'<a\b[^>]*\bhref="https?://(?:www\.)?github\.com[^"]*"[^>]*>([\s\S]*?)</a>')
GH_MD = re.compile(r'\[([^\]]*)\]\(<?https?://(?:www\.)?github\.com[^)\s>]*>?\)')
GH_SRC = re.compile(r'src="https?://github\.com/[^"]*/([^/"]+\.svg)"')

# links whose words only make sense as a link: drop the words with the link
DROP_TEXT = re.compile(r'^\s*(Open the complete source pages?( and legend)?\.?|Open the complete source page and legend\.|Open publication|Open complete PDF|Download ZIP|Download both PDFs|both PDFs in a ZIP|Full source (context|page)|Source and context|Complete local reader|Both source pages|Validation record|validation record|Validation notes|validation notes|Verification|CONSULTING reuse record|Local illustration|Retained (?:two-page |complete )?publication|Complete retained publication|Retained complete catalogue|Complete source catalogue|Source library|Source catalogue|Search all publications|Complete HTML textbook|Indexed PDF context library|Research register|Open|Download)\s*\.?\s*$')

# whole sections to remove: Markdown heading text / HTML heading id
MD_SECTIONS = re.compile(r'^(#{2,3}) (Build and maintain|Build and verify|Edit and rebuild|Rebuild)\s*$')
HTML_SECTIONS = ('build-and-maintain', 'build-and-verify', 'edit-and-rebuild', 'rebuild')

# sentence-level wording, applied to HTML and Markdown alike (plain text matches)
WORDS = [
    ('(Web snapshot: ', '(Accessed '),
    ('Web snapshot: ', 'Accessed '),
    # AI product names in the learner activities
    ('Claude and ChatGPT can help explain provided documents and create supported files.', 'An AI assistant can help explain provided documents and create supported files.'),
    ('Claude Code, Cowork and Codex can help with permitted multi-file tasks and repeatable workflows when their tools are available.', 'Some AI tools can also help with permitted multi-file tasks and repeatable workflows when those tools are available.'),
    ('Claude Code or Codex can help build an HTML page or SVG; Cowork can help with approved files and folders when that capability is available.', 'An AI tool can help build an HTML page or SVG, or work with approved files and folders, when that capability is available.'),
    ('ChatGPT or Claude can help explain the supplied text, draft a document and review a draft.', 'An AI assistant can help explain the supplied text, draft a document and review a draft.'),
    # repository and build wording
    ('The source scans and manufacturer manuals these books cite are kept in the Business repository .', ''),
    ('The interactive plan desk supports Chapter 5 and works offline with this repository.', 'The interactive plan desk supports Chapter 5 and works offline.'),
    ('works offline with this repository', 'works offline'),
    ('Concepts adapted with the repository owner\'s express authorization.', 'Concepts adapted with the owner\'s express authorization.'),
    ('Concepts adapted with the repository owner’s express authorization.', 'Concepts adapted with the owner’s express authorization.'),
    ('Map-reading concepts adapted from GOSTROGIS CONSULTING documentation, commit 9e409ba, with owner authorization.', 'Map-reading concepts adapted from GOSTROGIS documentation, with owner authorization.'),
    ('CONSULTING contributes authored map-reading and source-quality workflows, pinned to a verified commit.', 'Map-reading and source-quality workflows are adapted from GOSTROGIS documentation, with owner authorization.'),
    ('Five CONSULTING documentation snapshots are pinned by commit and blob identity and adapted into map/utility source-reading instruction.', 'Map and utility source-reading instruction is adapted from GOSTROGIS documentation, with owner authorization.'),
    ('The five imported CONSULTING documentation snapshots are unchanged, pinned by commit and Git blob identity. ', ''),
    ('map-reading concepts adapted from the owner\'s CONSULTING repository', 'map-reading concepts adapted from the owner\'s documentation'),
    ('map-reading concepts adapted from the owner’s CONSULTING repository', 'map-reading concepts adapted from the owner’s documentation'),
    ('it links to GitHub for PDFs that are in the other ZIPs', 'the PDFs are in the other ZIPs'),
    ('links to PDFs and other curriculum collections open the repository', 'the PDFs are in the other ZIPs'),
    ('are byte-identical to the existing repository originals', 'are byte-identical to the originals kept with this collection'),
    ('Its use follows that repository\'s brand guidance.', 'Its use follows the IS4S brand guidance.'),
    ('Its use follows that repository’s brand guidance.', 'Its use follows the IS4S brand guidance.'),
    ('Printed lesson links use stable repository URLs; offline navigation remains available through index.html.', 'Offline navigation is available through index.html.'),
    ('; this repository README and the ZIP itself are excluded to avoid circular download links', '; the ZIP itself is excluded to avoid circular download links'),
    ('every packaged file was compared byte-for-byte with its repository counterpart', 'every packaged file was compared byte-for-byte with its original'),
    ('The original 180 MB download exceeds GitHub\'s per-file limit, so its page content', 'The original 180 MB download is too large for one file, so its page content'),
    ('The original 180 MB download exceeds GitHub’s per-file limit, so its page content', 'The original 180 MB download is too large for one file, so its page content'),
    (', or serve the repository with `python -m http.server 8000`', ''),
    ('Chromium is required for concept PDF export.', ''),
    ('Chromium is required for PDF export.', ''),
    ('The HTML pages use bundled fonts and assets; serve the repository locally to open the reading pages.', 'The HTML pages use bundled fonts and assets.'),
    ('GitHub displays the PDFs and editable Markdown directly.', ''),
    ('The source/library paths remain relative to this folder so the complete repository can be used offline.', ''),
]
WORDS_RE = [
    (re.compile(r' ?Rebuild sources with (?:<code>|`)tools/prepare_sources\.py(?:</code>|`) \(see its arguments\), then run .*? from the repository root\.'), ''),
    (re.compile(r' ?Source and image provenance checks are recorded in the CAT collection(?:\'|’)s\s*\.'), ''),
    (re.compile(r'Five authored documentation snapshots are retained locally; no real'), 'No real'),
    (re.compile(r'The original documentation snapshots are retained for audit, while the learner chapter explains'), 'The learner chapter explains'),
    (re.compile(r'These are dated snapshots;'), 'These are dated copies;'),
    (re.compile(r'is now in this repository as'), 'is now in this collection as'),
    (re.compile(r'<p class="about">The source scans and manufacturer manuals these books cite are kept in the [^.]*\. Links to them open there\.</p>'), ''),
    (re.compile(r'The source scans and manufacturer manuals these books cite are kept in the Business repository\s*\.(?: Links to them open there\.)?\s*'), ''),
    (re.compile(r'Every publication has a pinned original SHA-256'), 'Every publication has its original SHA-256 checksum'),
    (re.compile(r' ?Regenerate them with `python [^`]*`(?: \([^)]*\))?, then rebuild this pack\.'), ''),
    (re.compile(r'The build uses Markdown, Playwright and pypdf\. ?'), ''),
    (re.compile(r'Reproduce the crops from unchanged local source PDFs:\s*'), ''),
    (re.compile(r'```sh\n(?:[^`]*\n)*?```\n?'), lambda m: '' if re.search(r'pip install|python |tools/', m.group(0)) else m.group(0)),
    (re.compile(r'<pre><code class="language-sh">[\s\S]*?</code></pre>'), lambda m: '' if re.search(r'pip install|python |tools/', m.group(0)) else m.group(0)),
    (re.compile(r' ?Then rebuild the reader\.'), ''),
    (re.compile(r'Tesseract with English language data is needed only to rerun OCR\.[^\n<]*'), ''),
    (re.compile(r' ?Rebuild with (?:<code>|`)python tools/build_line_a\.py(?:</code>|`) from the asphalt-paving directory, or use the script(?:\'|’)s absolute path from elsewhere\.'), ''),
    (re.compile(r'The repository contains the '), 'This collection contains the '),
    (re.compile(r' ?Rebuild sources with (?:<code>|`)tools/prepare_sources\.py(?:</code>|`) \(see its arguments\), then run [^.]*? from the repository root\.'), ''),
    (re.compile(r'\s*\((?:<code>)?commit (?:<code>)?[0-9a-f]{7,40}(?:</code>)?\)'), ''),
    (re.compile(r'\[Repository documentation, commit [0-9a-f]{7,40}\]'), '[Documentation]'),
    (re.compile(r'(?:<p>)?(?:<strong>)?\*{0,2}Baseline:?\*{0,2}(?:</strong>)?:? repository commit `?(?:<code>)?[0-9a-f]{7,40}(?:</code>)?`?, before the current terminology and visual integration pass\. ?'), ''),
    (re.compile(r'Build with `PYTHONPATH=[^`]*` from a configured environment, then use `tools/export\.py` and `tools/verify\.py`\.\s*'), ''),
    (re.compile(r'Rebuild with `python tools/build_line_a\.py` from the asphalt-paving directory, or use the script\'s absolute path from elsewhere\.\s*'), ''),
    (re.compile(r'From the repository root, install `python -m pip install -r [^`]*`, then run `python [^`]*`\.\s*'), ''),
    (re.compile(r'It detects Chromium on PATH; set `IS4S_CHROMIUM_PATH` to choose another executable, or install the Playwright browser with `python -m playwright install chromium`\.\s*'), ''),
    (re.compile(r'Use the repository’s Python requirements[^<\n]*?offline\.\s*'), ''),
    (re.compile(r"Use the repository's Python requirements[^<\n]*?offline\.\s*"), ''),
    (re.compile(r'<li>\s*(?:·\s*)*</li>'), ''),  # list items left empty by removed links
    (re.compile(r'^- *(?:· *)*$\n?', re.M), ''),
]


def drop_md_sections(s):
    out, skip, level = [], False, 0
    for line in s.split('\n'):
        m = re.match(r'^(#{1,6}) ', line)
        if m:
            if skip and len(m.group(1)) <= level: skip = False
            mm = MD_SECTIONS.match(line)
            if mm: skip, level = True, len(mm.group(1)); continue
        if not skip: out.append(line)
    return '\n'.join(out)


def drop_html_sections(s):
    for hid in HTML_SECTIONS:
        m = re.search(r'<h([23])[^>]*\bid="' + hid + r'"[^>]*>', s)
        if not m: continue
        lvl = int(m.group(1)); rest = s[m.end():]
        end = re.search(r'<h[1-' + str(lvl) + r'][\s>]|</article>|</section>|</main>', rest)
        s = s[:m.start()] + (rest[end.start():] if end else '')
    return s


def localise_svg(path, s):
    def fix(m):
        local = os.path.join(DIAGRAMS, m.group(1))
        if not os.path.exists(local): return m.group(0)
        return 'src="' + os.path.relpath(local, os.path.dirname(path)).replace(os.sep, '/') + '"'
    return GH_SRC.sub(fix, s)


def unlink(m):
    text = m.group(1)
    plain = re.sub(r'<[^>]+>', '', text)
    return '' if DROP_TEXT.match(plain) else text


def purge(path):
    s0 = s = open(path, encoding='utf-8', errors='surrogateescape').read()
    s = localise_svg(path, s)
    s = GH_A.sub(unlink, s)
    s = GH_MD.sub(lambda m: '' if DROP_TEXT.match(m.group(1)) else m.group(1), s)
    s = drop_md_sections(s) if path.endswith('.md') else drop_html_sections(s)
    for a, b in WORDS: s = s.replace(a, b)
    for r, b in WORDS_RE: s = r.sub(b, s)
    # tidy separators left behind by removed links: "a ·  · b", "; ;", "( )"
    s = re.sub(r'(?:\s*·\s*){2,}', ' · ', s)
    s = re.sub(r'(<li>|^- )\s*·\s*', r'\1', s, flags=re.M)
    s = re.sub(r'\s*·\s*(</li>|\n)', r'\1', s)
    s = re.sub(r'\(\s*;?\s*\)', '', s)
    s = re.sub(r'<p>\s*</p>', '', s)
    s = re.sub(r'([,;])\s*([.,;])', r'\2', s)          # "PDF, ." -> "PDF."
    s = re.sub(r'([.)])\s+\.(?=\s|$|<)', r'\1', s, flags=re.M)  # "MS-4). ." -> "MS-4)."
    if s != s0:
        open(path, 'w', encoding='utf-8', errors='surrogateescape').write(s)
        return 1
    return 0


JSON_WORDS = [
    (' (commit 9e409ba)', ''),
    ('GOSTROGIS CONSULTING documentation, commit 9e409ba, with owner authorization',
     'GOSTROGIS documentation, with owner authorization'),
    ('canonical repository copy ', 'library copy '),
    ('informed by GOSTROGIS CONSULTING map-reading workflows', 'informed by GOSTROGIS map-reading workflows'),
]


def purge_json(path):
    s0 = s = open(path, encoding='utf-8').read()
    for a, b in JSON_WORDS: s = s.replace(a, b)
    if s != s0:
        open(path, 'w', encoding='utf-8').write(s)
        return 1
    return 0


changed = 0
for d, _, files in os.walk(ROOT):
    for f in files:
        if f.endswith(('.html', '.md')): changed += purge(os.path.join(d, f))
        elif f.endswith(('.json', '.svg')): changed += purge_json(os.path.join(d, f))
left = []
for d, _, files in os.walk(ROOT):
    for f in files:
        if f.endswith(('.html', '.md', '.json', '.csv', '.svg', '.js')) and 'github.com' in open(os.path.join(d, f), encoding='utf-8', errors='ignore').read():
            left.append(os.path.relpath(os.path.join(d, f), ROOT))
print(changed, 'files changed;', len(left), 'files still mention github.com', left[:10])
