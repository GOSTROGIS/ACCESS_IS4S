#!/usr/bin/env python3
"""Build Gabriel's HVAC textbook from pandoc markdown.

  python3 build.py --check            validate sources and figures
  python3 build.py [--level 1]        HTML pages, print HTML, PDF and DOCX

Sources: level<N>/src/NN-<name>.md in file order. A file that opens with a level-1
heading starts a chapter (one line of the program outline). Figures: level<N>/figs/*.svg.
Outputs in level<N>/: index.html, line-<x>.html, book-print.html, the PDF and the DOCX.
"""
import argparse, glob, html, json, re, subprocess, sys, shutil, tempfile
from decimal import Decimal, ROUND_HALF_UP
import xml.etree.ElementTree as ET
from pathlib import Path

HERE = Path(__file__).resolve().parent
BOXES = {'keys', 'objectives', 'keyterms', 'example', 'safety', 'tip', 'exam', 'check', 'answers'}
BOX_LABEL = {'safety': 'Safety', 'tip': 'Field tip', 'exam': 'Exam focus', 'example': 'Worked example',
             'check': 'Check your understanding', 'answers': 'Answers', 'objectives': 'Objectives', 'keyterms': 'Key terms'}
BANNED = re.compile('[;–—]')
TITLES = {1: 'Level 1', 2: 'Level 2', 3: 'Level 3', 4: 'Level 4'}


def pandoc_json(path):
    out = subprocess.run(['pandoc', '-f', 'markdown', '-t', 'json', str(path)], capture_output=True, text=True)
    if out.returncode:
        raise ValueError(out.stderr.strip())
    return json.loads(out.stdout)


def walk(node, fn):
    if isinstance(node, dict):
        fn(node)
        for v in node.values():
            walk(v, fn)
    elif isinstance(node, list):
        for v in node:
            walk(v, fn)


def check(level):
    root = HERE / f'level{level}'
    errs, ids, n_words, n_figs = [], {}, 0, 0
    files = sorted((root / 'src').glob('*.md'))
    for f in files:
        text = f.read_text(encoding='utf-8')
        for i, line in enumerate(text.splitlines(), 1):
            # quoted wording (prescribed WHMIS statements) keeps its own punctuation
            if BANNED.search(re.sub(r'"[^"]*"', '', line)) and not line.lstrip().startswith('$'):
                errs.append(f'{f.name}:{i}: semicolon or dash character')
            if '<' in line and re.search(r'<[a-zA-Z/]', line) and not line.strip().startswith('$'):
                errs.append(f'{f.name}:{i}: raw HTML is not allowed')
        try:
            doc = pandoc_json(f)
        except ValueError as e:
            errs.append(f'{f.name}: pandoc error {e}')
            continue
        h1 = [b for b in doc['blocks'] if b['t'] == 'Header' and b['c'][0] == 1]
        if len(h1) > 1:
            errs.append(f'{f.name}: more than one level-1 heading')

        def visit(n):
            nonlocal n_figs
            t = n.get('t')
            if t == 'Header':
                hid = n['c'][1][0]
                if not hid:
                    errs.append(f'{f.name}: heading without an id')
                elif hid in ids:
                    errs.append(f'{f.name}: id {hid} also used in {ids[hid]}')
                else:
                    ids[hid] = f.name
            if t == 'Div':
                classes = n['c'][0][1]
                bad = [c for c in classes if c not in BOXES]
                if bad:
                    errs.append(f'{f.name}: unknown box class {bad}')
            if t == 'Figure' and n['c'][0][0]:
                fid = n['c'][0][0]
                if fid in ids:
                    errs.append(f'{f.name}: id {fid} also used in {ids[fid]}')
                ids[fid] = f.name
            if t == 'Image':
                n_figs += 1
                src = n['c'][2][0]
                p = (root / 'src' / src).resolve()
                if not p.exists():
                    errs.append(f'{f.name}: missing figure {src}')
                iid = n['c'][0][0]
                if iid:
                    if iid in ids:
                        errs.append(f'{f.name}: id {iid} also used in {ids[iid]}')
                    ids[iid] = f.name
        walk(doc['blocks'], visit)
        n_words += len(re.findall(r'[A-Za-z]+', text))
    for s in sorted((root / 'figs').glob('*.svg')):
        try:
            t = ET.parse(s).getroot()
        except ET.ParseError as e:
            errs.append(f'figs/{s.name}: XML error {e}')
            continue
        if not t.get('viewBox'):
            errs.append(f'figs/{s.name}: no viewBox')
        first = list(t)[0] if len(t) else None
        if first is None or not first.tag.endswith('title'):
            errs.append(f'figs/{s.name}: first child must be <title>')
        txt = s.read_text(encoding='utf-8')
        if s.name.startswith('a1-whmis'):   # prescribed WHMIS wording keeps its punctuation inside <text>
            txt = re.sub(r'<text[^>]*>.*?</text>', '', txt)
        if BANNED.search(txt):
            errs.append(f'figs/{s.name}: semicolon or dash character (use attributes, not style="a;b")')
        if re.search(r'<image|<script|href="http', txt):
            errs.append(f'figs/{s.name}: external content or script')
    texts = {f.name: f.read_text(encoding='utf-8') for f in files}
    blocks = {n: key_blocks([t]) for n, t in texts.items()}
    allseq = [b['seq'] for bl in blocks.values() for b in bl if b.get('seq')]
    if allseq:
        cache = key_cache(allseq)
        for n, bl in blocks.items():
            errs += key_errors(n, bl, cache)
    print(f'{len(files)} files, {n_words} words, {n_figs} figure references, {len(ids)} ids, {len(allseq)} key blocks')
    for e in errs:
        print('ERROR', e)
    return not errs


# ---------------------------------------------------------------- HTML



# ---------------------------------------------------------------- calculator key blocks
# A worked step carries   ::: {.keys seq="TI-30Xa keys" ans="answer as printed" label="what it works out"}
#                         :::
# The build works out the keys and the display on the TI-30Xa and the Sharp EL-531XT with CalcKit (calc/keys.cjs,
# cached in calc/keys-cache.json), checks the display against ans, and writes the block out as a table of key chips.
# On the web the table is upgraded to live CalcKit key blocks that play on the calculator.
KEYS_RE = re.compile(r'^:::+\s*\{\.keys\s+([^}]*)\}\s*\n:::+\s*$', re.M)
ATTR_RE = re.compile(r'([\w-]+)="([^"]*)"')
CACHE = HERE / 'calc' / 'keys-cache.json'
MODELS = (('ti30xa', 'TI-30Xa'), ('el531xt', 'Sharp EL-531XT'))
SHIFT = {'2nd': '2nd', '2ndf': '2ndF'}


def sync_kit():
    src = HERE.parent.parent / 'source' / 'calc2' / 'calc-kit.js'
    dst = HERE / 'vendor' / 'calc-kit.js'
    if src.exists() and (not dst.exists() or dst.stat().st_mtime < src.stat().st_mtime):
        t = src.read_text(encoding='utf-8')
        old = 'function models() { return MODELS.map('
        if old not in t:
            raise SystemExit('calc-kit.js changed: update the model filter in build.py sync_kit')
        t = t.replace(old, "function models() { return MODELS.filter(function (m) { return m.id !== 'hp15c'; }).map(")
        dst.write_text('/* Copied by build.py from source/calc2/calc-kit.js. Model menu limited to the TI-30Xa and Sharp EL-531XT. */\n' + t, encoding='utf-8')


def key_blocks(texts):
    """All key blocks in the given texts, as dicts of their attributes."""
    return [dict(ATTR_RE.findall(m.group(1))) for t in texts for m in KEYS_RE.finditer(t)]


def key_cache(seqs):
    cache = json.loads(CACHE.read_text(encoding='utf-8')) if CACHE.exists() else {}
    new = sorted(set(s for s in seqs if s not in cache))
    if new:
        sync_kit()
        tmp = Path(tempfile.mkdtemp())
        (tmp / 'in.json').write_text(json.dumps(new), encoding='utf-8')
        subprocess.run(['node', str(HERE / 'calc' / 'keys.cjs'), str(tmp / 'in.json'), str(tmp / 'out.json')], check=True)
        cache.update(json.loads((tmp / 'out.json').read_text(encoding='utf-8')))
        CACHE.write_text(json.dumps(cache, ensure_ascii=False, indent=1, sort_keys=True), encoding='utf-8')
        shutil.rmtree(tmp)
    return cache


def display_value(r):
    main = re.sub(r"[’',\s]", '', r['main']).rstrip('.')
    return float(main) * (10 ** int(r['exp']) if r.get('exp') else 1)


def key_errors(name, blocks, cache):
    errs = []
    for b in blocks:
        seq, ans = b.get('seq'), b.get('ans')
        if not seq or not ans:
            errs.append(f'{name}: key block needs seq and ans: {b}')
            continue
        res = cache.get(seq, {})
        for mid, mname in MODELS:
            r = res.get(mid, {})
            if 'error' in r or 'main' not in r:
                errs.append(f'{name}: {mname} cannot run "{seq}": {r.get("error", "no result")}')
                continue
            a = ans.replace(',', '').replace('−', '-')
            dp = len(a.split('.')[1]) if '.' in a else 0
            try:
                v = display_value(r)
            except ValueError:
                errs.append(f'{name}: {mname} display "{r["main"]}" for "{seq}" is not a number')
                continue
            q = Decimal(repr(v)).quantize(Decimal(1).scaleb(-dp), rounding=ROUND_HALF_UP)
            if q != Decimal(a).quantize(Decimal(1).scaleb(-dp)):
                errs.append(f'{name}: "{seq}" gives {r["main"]} on the {mname}, the text says {ans}')
    return errs


def chip(k):
    return ' '.join(f'[{SHIFT.get(x, x)}]{{.k}}' for x in k)


def expand_keys(text, cache):
    def one(m):
        b = dict(ATTR_RE.findall(m.group(1)))
        seq, lab = b['seq'], b.get('label', '')
        rows = []
        for mid, mname in MODELS:
            r = cache[seq][mid]
            disp = r['main'] + (f' ×10^{r["exp"]}^' if r.get('exp') else '')
            rows.append(f'| {mname} | {" ".join(chip(k) for k in r["keys"])} | [{disp}]{{.lcd}} |')
        head = f'**On the calculator: {lab}**' if lab else '**On the calculator**'
        return (f'::: {{.keys data-seq="{html.escape(seq, quote=True)}" data-label="{html.escape(lab, quote=True)}"}}\n{head}\n\n'
                f'| Calculator | Keys | Display |\n|:--|:--|--:|\n' + '\n'.join(rows) + '\n:::')
    return KEYS_RE.sub(one, text)


def prep(level, files):
    """Copies of the sources with key blocks written out, in level<N>/.prep so ../figs still resolves."""
    out = HERE / f'level{level}' / '.prep'
    out.mkdir(exist_ok=True)
    texts = {f: f.read_text(encoding='utf-8') for f in files}
    cache = key_cache([b['seq'] for b in key_blocks(texts.values()) if b.get('seq')])
    paths = []
    for f, t in texts.items():
        q = out / f.name
        q.write_text(expand_keys(t, cache), encoding='utf-8')
        paths.append(q)
    return paths


def chapters(level):
    root = HERE / f'level{level}'
    out, cur = [], None
    for f in sorted((root / 'src').glob('*.md')):
        text = f.read_text(encoding='utf-8')
        m = re.match(r'\s*#\s+(.+?)\s*\{#(line-[a-z])\}', text)
        if m:
            cur = {'id': m.group(2), 'title': m.group(1), 'files': []}
            out.append(cur)
        if cur is None:
            raise SystemExit(f'{f.name} comes before any chapter start')
        cur['files'].append(f)
    return out


def to_html(files, extra=()):
    cmd = ['pandoc', '-f', 'markdown', '-t', 'html5', '--mathml', '--section-divs', '--no-highlight',
           '--lua-filter', str(HERE / 'boxes.lua'), *extra, *map(str, files)]
    out = subprocess.run(cmd, capture_output=True, text=True)
    if out.returncode:
        raise SystemExit(out.stderr)
    # sources sit in level<N>/src and say ../figs; pages sit in level<N>/ beside figs/
    return out.stdout.replace('src="../figs/', 'src="figs/').replace('src="../figs3d/', 'src="figs3d/')


def sub_toc(frag):
    return re.findall(r'<h2 id="([^"]+)">(.*?)</h2>', frag)


def page(level, title, body, toc_html, prev_next, rel='../../..'):
    lv = TITLES.get(level, f'Level {level}')
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{html.escape(title)} · RAC Mechanic {lv} textbook · Gabriel’s Study</title>
<link rel="icon" href="{rel}/brand/is4s-badge.svg" type="image/svg+xml">
<link rel="stylesheet" href="{rel}/brand/site.css">
<link rel="stylesheet" href="{rel}/brand/access-project.css">
<link rel="stylesheet" href="../textbook.css">
<link rel="stylesheet" href="../3d/tb3d.css">
<script type="importmap">{{ "imports": {{ "three": "../vendor/three/three.module.min.js", "three/addons/": "../vendor/three/addons/" }} }}</script>
<script type="module">import {{ upgradePage }} from '../3d/tb3d.js'; upgradePage();</script>
<script src="../vendor/calc-kit.js" defer></script>
<script src="../calc/live.js" defer></script>
</head>
<body class="textbook">
<header class="site-head">
  <div class="wrap head-inner">
    <a href="{rel}/index.html"><img class="lockup" src="{rel}/brand/is4s-badge.svg" alt="ACCESS Indigenous Skills4Success" width="92" height="84"></a>
    <div class="head-text">
      <p class="crumb"><a href="../../index.html?lv={level}">← Gabriel’s Study, {lv}</a> · <a href="index.html">Textbook contents</a></p>
      <p class="eyebrow">Refrigeration and Air Conditioning Mechanic · {lv} textbook</p>
      <h1>{html.escape(title)}</h1>
    </div>
  </div>
</header>
<div class="wrap tb-layout">
<nav class="tb-toc" aria-label="In this chapter">{toc_html}</nav>
<main class="tb-main">
{body}
{prev_next}
</main>
</div>
<footer class="site-foot"><div class="wrap"><p>Gabriel’s Study textbook. Written for the SkilledTradesBC harmonized program outline. Check current codes and manufacturer instructions on the job.</p></div></footer>
</body>
</html>
'''


def render_scenes(level, force=False):
    """Render each 3D scene a page uses to level<N>/figs3d/<scene>.png for print, Word and the poster."""
    root = HERE / f'level{level}'
    out = root / 'figs3d'
    out.mkdir(exist_ok=True)
    engine = max((HERE / '3d' / f).stat().st_mtime for f in ('tb3d.js', 'parts.js', 'eparts.js'))
    jobs = []
    for f in sorted((root / 'src').glob('*.md')):
        for scene, mode in re.findall(r'scene=([\w-]+)(?:\s+mode=([\w-]+))?', f.read_text(encoding='utf-8')):
            js = HERE / '3d' / 'scenes' / f'{scene}.js'
            png = out / f'{scene}{"-" + mode if mode else ""}.png'
            if force or not png.exists() or png.stat().st_mtime < max(js.stat().st_mtime, engine):
                jobs.append(f'{scene}={png}' + (f'@{mode}' if mode else ''))
    if jobs:
        subprocess.run(['node', str(HERE / '3d' / 'shot.cjs'), '--batch', *sorted(set(jobs))], check=True, cwd=HERE)


def build(level):
    root = HERE / f'level{level}'
    chs = chapters(level)
    lv = TITLES.get(level, f'Level {level}')
    # chapter pages
    for ch in chs:
        ch['files'] = prep(level, ch['files'])
    for i, ch in enumerate(chs):
        frag = to_html(ch['files'])
        frag = re.sub(r'<h1 id="[^"]+">.*?</h1>', '', frag, count=1, flags=re.S)
        toc = '<p class="tb-toc-h">' + html.escape(ch['title']) + '</p><ol>' + ''.join(
            f'<li><a href="#{a}">{t}</a></li>' for a, t in sub_toc(frag)) + '</ol><p><a href="index.html">All chapters</a></p>'
        prv = f'<a class="btn" href="{chs[i-1]["id"]}.html">← {html.escape(chs[i-1]["title"])}</a>' if i else ''
        nxt = f'<a class="btn" href="{chs[i+1]["id"]}.html">{html.escape(chs[i+1]["title"])} →</a>' if i + 1 < len(chs) else ''
        pn = f'<nav class="tb-pn">{prv}<span></span>{nxt}</nav>'
        (root / f'{ch["id"]}.html').write_text(page(level, ch['title'], frag, toc, pn), encoding='utf-8')
    # contents page
    cards = []
    for ch in chs:
        frag = to_html(ch['files'])
        items = ''.join(f'<li><a href="{ch["id"]}.html#{a}">{t}</a></li>' for a, t in sub_toc(frag))
        cards.append(f'<article class="card gold"><h3><a href="{ch["id"]}.html">{html.escape(ch["title"])}</a></h3><ul class="tb-list">{items}</ul></article>')
    pdf = f'RAC-Mechanic-{lv.replace(" ", "-")}-Textbook.pdf'
    docx = f'RAC-Mechanic-{lv.replace(" ", "-")}-Textbook.docx'
    body = (f'<section><p class="lede">Every {lv} competency in the SkilledTradesBC program outline, taught with explanations, '
            f'diagrams, circuits, worked examples and check questions. Read it here, or download it.</p>'
            f'<p class="tb-dl"><a class="btn" href="{pdf}">Download PDF</a> <a class="btn" href="{docx}">Download Word (.docx)</a></p></section>'
            f'<section><h2>Chapters</h2><div class="grid">{"".join(cards)}</div></section>')
    (root / 'index.html').write_text(page(level, f'{lv} textbook', body, '<p class="tb-toc-h">Chapters</p><ol>' + ''.join(
        f'<li><a href="{c["id"]}.html">{html.escape(c["title"])}</a></li>' for c in chs) + '</ol>', ''), encoding='utf-8')
    # print book and PDF
    allfiles = [f for ch in chs for f in ch['files']]
    frag = to_html(allfiles, ['--toc', '--toc-depth=2', '--standalone', '--template', str(HERE / 'print-template.html'),
                              '-M', f'title=Refrigeration and Air Conditioning Mechanic: {lv}'])
    frag = frag.replace('<details class="box answers"><summary>Show answers</summary>', '<div class="box answers">').replace('</details>', '</div>')
    (root / 'book-print.html').write_text(frag, encoding='utf-8')
    subprocess.run(['node', str(HERE / 'pdf.cjs'), str(root / 'book-print.html'), str(root / pdf), lv], check=True)
    # DOCX
    build_docx(level, allfiles, root / docx, lv)
    print('built', len(chs), 'chapters')


def build_docx(level, files, out, lv):
    tmp = Path(tempfile.mkdtemp())
    (tmp / 'figs').mkdir()
    for s in (HERE / f'level{level}' / 'figs').glob('*.svg'):
        subprocess.run(['rsvg-convert', '-w', '1600', '-b', 'white', str(s), '-o', str(tmp / 'figs' / (s.stem + '.png'))], check=True)
    shutil.copytree(HERE / f'level{level}' / 'figs3d', tmp / 'figs3d')
    (tmp / 'src').mkdir()
    for f in files:
        t = f.read_text(encoding='utf-8')
        t = re.sub(r'\]\(\.\./figs/([^)]+)\.svg\)', r'](../figs/\1.png)', t)
        (tmp / 'src' / f.name).write_text(t, encoding='utf-8')
    cmd = ['pandoc', '-f', 'markdown', '-t', 'docx', '--toc', '--toc-depth=2', '--reference-doc', str(HERE / 'reference.docx'),
           '--lua-filter', str(HERE / 'docx-boxes.lua'), '--resource-path', str(tmp / 'src'),
           '-M', f'title=Refrigeration and Air Conditioning Mechanic: {lv}', '-M', 'subtitle=Gabriel’s Study textbook',
           '-o', str(out), *[str(tmp / 'src' / f.name) for f in files]]
    subprocess.run(cmd, check=True, cwd=tmp / 'src')
    shutil.rmtree(tmp)


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--level', type=int, default=1)
    ap.add_argument('--check', action='store_true')
    ap.add_argument('--render', action='store_true', help='render 3D scenes for print before checking')
    a = ap.parse_args()
    if not a.check or a.render:
        render_scenes(a.level)
    ok = check(a.level)
    if a.check:
        sys.exit(0 if ok else 1)
    if not ok:
        sys.exit('fix the errors first')
    build(a.level)
