"""Build the Intake 140 course pages: one page per course module with games, pictures and documents.

Run from the repo root:
  python3 source/hub/fab140/course/build_course.py --voice /tmp/voices/en_US-kristin-medium.onnx
Leave out --voice to skip audio. The picture games use clean drawings from figs.cjs (written to course/fig/);
the pictures cropped from the course scans are no longer published. Each module names them as text instead.
"""
import argparse
import collections
import json
import pathlib
import re
import shutil
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE))
import build_guides
import content
import package_pages
import shell
from examples import speak

OUT = HERE.parents[3] / 'programs/metal-fabrication/intake-140/course'
UP = '../../../../'
DATA = HERE / 'data'
STEL_BLOCK = {'A': 'quality', 'B': 'safety', 'C': 'math', 'D': 'tools', 'E': 'equipment', 'G': 'drawings', 'I': 'drawings',
              'H': 'rigging', 'J': 'layout', 'K': 'finishing'}
ROUTES = [('rk-1', 'rigging'), ('rk-2', 'drawings'), ('rk-3', 'quality'), ('p2 oxy', 'cutting'), ('p5 arc', 'cutting'),
          ('p3 oxy', 'welding'), ('p4 shielded', 'welding'), ('p6 semi', 'welding'), ('russel data', 'drawings'),
          ('blueprints/', 'math'), ('red seal', 'program'), ('1200_safework', 'safety'), ('a-safety', 'safety'),
          ('quiz images', 'safety'), ('student orientation', 'safety'), ('1205_math', 'math'), ('f_math', 'math'),
          ('f_line', 'layout'), ('1210_sketch', 'drawings'), ('1240_blue', 'drawings'), ('c_interpret', 'drawings'),
          ('1215_hand', 'tools'), ('b_use_tools', 'tools'), ('cutmaster', 'cutting'), ('plasma', 'cutting'),
          ('b_tools_eqpt', 'tools'), ('mtlf 1220', 'equipment'), ('1230_thermal', 'cutting'), ('1235_arc', 'welding'),
          ('i_perform', 'welding'), ('iw international', 'welding'), ('aws d1.1', 'welding'), ('1250_rigging', 'rigging'),
          ('e_handle', 'rigging'), ('material handling dos', 'rigging'), ('ladders', 'rigging'), ('1255_project', 'finishing'),
          ('d_perform', 'quality'), ('g_form', 'forming'), ('daily notes', 'forming'), ('1260_shop', 'projects'),
          ('h_fabricate', 'projects'), ('title block', 'drawings')]
# Extra links into the existing study material
LINKS = {
    'math': [('Trades math package, worked: trusses, formed plate, tank fit-ups (try every answer)', 'package.html'),('Intake 140 math study guides (10 lessons, audio, calculator keys)', '../study-guides/index.html'),
             ('Numeracy Hub: Metal Fabricator Intake 140 practice', UP + 'skills/numeracy/hub/index.html#fab'),
             ('Exam builder', UP + 'skills/numeracy/hub/index.html#exam')],
    'layout': [('Formed plate: radiused sections, worked', 'package.html#plate'),('Lesson 10. Parallel line development', '../study-guides/lesson-10-parallel-line-development.html'),
               ('Shape Canvas', UP + 'skills/numeracy/shape-canvas/index.html')],
    'drawings': [('Lesson 8. Pythagoras and trusses', '../study-guides/lesson-08-pythagoras-and-trusses.html'),
                 ('Half trusses IT1-a to IT1-j, worked', 'package.html#trusses')],
    'welding': [('CWB all-position bend test: the coupon, the stops and the numbers', 'cwb-bend-test.html')],
    'forming': [('Formed plate: radiused sections, worked', 'package.html#plate')],
}
CAPTION = re.compile(r'Figure\s*\d+\s*[.:\u2014\u2013-]?\s*([A-Z\u201c"][A-Za-z0-9 ,/()&\'"\u201c\u201d\u2019\u00b0-]{2,60}?)'
                     r'(?=\s{2,}|\t|$|\.\s|\s[a-z]\.\s|\s(?:Never|You|The|This|In|When|Always|Make|Use|Note|Open|Close|Connect|Turn|Purge|Figure)\b)')
BAD_TITLE = re.compile(r"con.?t|cont'?d|learning task|^p\d|^page|objectives?$|review|question|^figure|^\d|appendix|^bcit|^module|competenc|^unit|^section|^lesson|^using|^proper|^safe|^good|^poor|^choosing|^types?|^parts?|^other|^hazards|^seven", re.I)
# Slide titles in the hand tool deck that name a topic, not a thing in the picture
NOT_A_NAME = {'Cutting Fluids', 'Work Area', 'Power Tool Safety', 'Drill Speed Chart', 'Hacksaw Blade Cut Description', 'Tooth Set',
              'Imperial and Metric Graduations', 'To prevent drilling into vise use parallels', 'Cutting Faces'}
# A name that runs on into a sentence, or stops mid-phrase, is not a picture name
SENTENCE = re.compile(r"\b(lack|lacks|will|is used|are used|can be|should|must)\b", re.I)
DANGLING = re.compile(r"(\b(of|and|or|the|a|an|with|for|to|in|on|No)|#)$")
PREP = {'of', 'and', 'or', 'the', 'a', 'an', 'with', 'for', 'to', 'in', 'on', 'at', 'by'}
esc = build_guides.esc


def drawings(names):
    """Lower-case picture name -> drawing id, from the matching table in figs.cjs. Names it does not list are left out."""
    out = subprocess.run(['node', '-e', 'const F = require(process.argv[1]); const r = {};'
                          'JSON.parse(require("fs").readFileSync(0, "utf8")).forEach(n => { const m = F.match(n); if (m) r[n] = m; });'
                          'process.stdout.write(JSON.stringify(r))', str(HERE / 'figs.cjs')],
                         input=json.dumps(sorted(names)), capture_output=True, text=True, check=True).stdout
    return json.loads(out)


def tidy(name, caption):
    """A clean picture name, or None when the text is not a usable name."""
    name = re.sub(r'^[\uf0a7\u2022\s]+', '', name).strip()
    if caption:
        # Two captions run together, "Basic oxygen furnace Electric furnace": a sentence-case name that meets
        # a capitalised word keeps the first caption. A Title Case name ("Combination Square") is left whole.
        w = name.split()
        i = next((i for i in range(1, len(w)) if re.match(r'[A-Z][a-z]', w[i])), 0)
        if i >= 2 and w[i - 1].lower() not in PREP:
            name = ' '.join(w[:i])
    if SENTENCE.search(name) or DANGLING.search(name) or len(name.split()) > 6 or len(name) < 3:
        return None
    return name


def page_like(f):
    """A tall render of a whole page: fine in the gallery, but its text would give a picture game away."""
    return f['h'] > 1.2 * f['w'] and f['w'] >= 600


def route(rel):
    r = rel.lower()
    return next((m for k, m in ROUTES if k in r), 'program')


def nice(rel):
    """Short human name for a course file."""
    n = pathlib.PurePosixPath(rel).stem
    n = re.sub(r'[_]+', ' ', n)
    return re.sub(r'\s+', ' ', n).strip()


def label(f, rel):
    if 'Handtools Hupdate' in rel:
        t = re.sub(r'\s+', ' ', f['title']).strip(' :-–•')
        return tidy(t, False) if 3 <= len(t) <= 45 and not BAD_TITLE.search(t) and t not in NOT_A_NAME else None
    if pathlib.PurePosixPath(rel).suffix.lower() in ('.png', '.jpg', '.jpeg'):
        return content.PHOTO_NAMES.get(f['title'])
    for t in (f['below'], f['above']):
        m = CAPTION.search(t.replace('\t', '  ') + '  ')
        if m:
            c = re.sub(r'\s+\d+$', '', m.group(1)).strip(' ,-')
            if 3 <= len(c) <= 45 and not re.search(r'\d{3}|shown|below|above|^Figure', c):
                return tidy(c[0].upper() + c[1:], True)
    return None


def load():
    docs = json.loads((DATA / 'docs.json').read_text())
    figs = json.loads((DATA / 'figures.json').read_text())
    stel = json.loads((DATA / 'stel.json').read_text())
    tests = json.loads((DATA / 'selftests.json').read_text())
    bydoc = {d['slug']: d for d in docs}
    pb = {int(k): v for k, v in stel['pageblock'].items()}
    mods = {m['id']: dict(m, docs=[], figs=collections.defaultdict(list), named=collections.defaultdict(list), cards=[], terms=[], bank=[]) for m in content.MODULES}
    for d in docs:
        mods[route(d['rel']) if 'STEL FAB' not in d['rel'] else 'program']['docs'].append(d)
    FIG = drawings({lb.strip().lower() for f in figs for lb in [None if page_like(f) else label(f, bydoc[f['doc']]['rel'])] if lb})
    for f in figs:
        d = bydoc[f['doc']]
        mid = STEL_BLOCK.get(pb.get(f['page'])) if 'STEL FAB' in d['rel'] else route(d['rel'])
        mid = mid or 'program'
        m = mods[mid]
        m['figs'][d['rel']].append(f)
        lb = None if page_like(f) else label(f, d['rel'])
        if lb:
            m['named'][d['rel']].append(lb)
            fig = FIG.get(lb.strip().lower())
            if fig and fig + '.svg' not in {c['img'] for c in m['cards']}:
                m['cards'].append({'img': fig + '.svg', 'label': lb, 'src': '%s p.%d' % (nice(d['rel']), f['page'])})
    for t in stel['terms']:
        mid = STEL_BLOCK.get(t['block'])
        if mid:
            mods[mid]['terms'].append({'t': t['term'], 'd': t['def'], 's': 'Steel Fabrication Level 1 Learning Guide p.%d' % t['page']})
    for book, qs in tests.items():
        mid = content.SELFTESTS[book]
        for q in qs:
            mods[mid]['bank'].append({'q': q['q'], 'o': q['opts'], 'a': q['a'], 's': '%s, %s' % (pathlib.PurePosixPath(book).stem, q['test'])})
    extra = package_pages.extras()
    for m in mods.values():
        for x in m.get('extras', ()):
            m['bank'] += extra[x]['bank']
            m['steps'] = m['steps'] + extra[x]['steps']
            m['sorts'] = m['sorts'] + extra[x]['sorts']
    return mods


def narration(m):
    return speak(m['title'] + '. ' + m['goal'] + ' ' + ' '.join('%s. %s' % p for p in m['points']))


def module_page(m, order):
    data = shell.game_data(m['cards'], shell.terms(m['points'], 'Key point') + m['terms'],
                           [{'q': q, 'o': o, 'a': a, 's': s} for q, o, a, s in m['quiz']] + m['bank'], m['steps'], m['sorts'])
    i = order.index(m['id'])
    nav = ''.join('<li><a href="#%s">%s</a></li>' % (a, b) for a, b in
                  [('read', 'Read and listen'), ('play', 'Games'), ('pictures', 'Figures'), ('documents', 'Documents')])
    links = ''.join('<li><a href="%s">%s</a></li>' % (h, esc(t)) for t, h in LINKS.get(m['id'], []))
    gal = []
    for rel in sorted(m['named'], key=nice):
        names = sorted(set(m['named'][rel]), key=str.lower)
        gal.append('<details class="src"><summary>%s (%d)</summary><p>%s</p></details>' % (esc(nice(rel)), len(names), esc(', '.join(names)) + '.'))
    docs = ''.join('<li>%s <span class="hint">%s</span></li>' % (esc(d['rel']), ('%s pages' % d['pages']) if d['pages'] else 'picture')
                   for d in sorted(m['docs'], key=lambda d: d['rel']))
    prev_next = '<p class="g-row">%s%s</p>' % (
        '<a class="g-btn" href="%s.html">← %s</a>' % (order[i - 1], esc(MODS[order[i - 1]]['title'])) if i else '',
        '<a class="g-btn" href="%s.html">%s →</a>' % (order[i + 1], esc(MODS[order[i + 1]]['title'])) if i + 1 < len(order) else '')
    body = ('<p class="goal">%s</p>\n<ul class="mod-nav">%s</ul>\n'
            '<section id="read"><h2>Read and listen</h2>\n%s\n'
            '<ul class="points">%s</ul>%s</section>\n'
            '<section id="play"><h2>Games</h2><p class="hint">The picture games use clean drawings of what the course documents show. Questions come from the course answer keys and safe work procedures. Each one names its source.</p>\n%s</section>\n'
            '<section id="pictures"><h2>Figures in the course documents</h2><p class="hint">The figures each document shows, by name. Open the document to see them.</p>%s</section>\n'
            '<section id="documents"><h2>Documents in this module</h2><ul class="docs">%s</ul></section>\n%s\n'
            '<script src="course.js"></script>'
            ) % (esc(m['goal']), nav, build_guides.listen('audio/%s.mp3' % m['id'], 'The voice reads the key points slowly. Pause any time.'),
                 ''.join('<li><b>%s</b>%s</li>' % (esc(a), esc(b)) for a, b in m['points']),
                 ('<h3>More study material</h3><ul>%s</ul>' % links) if links else '', shell.games(data),
                 ''.join(gal), docs, prev_next)
    return shell.page('%s %s' % (m['icon'], m['title']), 'index.html', 'All course modules', body, 'Course module ' + m['n'])


def index_page(order, ndocs):
    cards = ''.join('<li><a href="%s.html"><span class="ic" aria-hidden="true">%s</span><b>%s</b><span class="ct">%s</span>'
                    '<span class="ct">%d documents · %d drawings · %d questions</span></a></li>'
                    % (i, MODS[i]['icon'], esc(MODS[i]['title']), esc(MODS[i]['goal']), len(MODS[i]['docs']),
                       len(MODS[i]['cards']), len(MODS[i]['quiz']) + len(MODS[i]['bank'])) for i in order)
    body = ('<p class="goal">Every document in the Intake 140 course folder, sorted into %d modules. Each module has key points to read and hear, '
            'picture games with clean drawings, flashcards, quizzes and the names of the figures in the course documents.</p>\n<ul class="mod-grid">%s</ul>\n'
            '<p class="hint">%d documents. Course videos are not copied here. Watch them in the course folder.</p>'
            ) % (len(order), cards, ndocs)
    return shell.page('Course modules', '../index.html', 'Intake 140', body, 'All course documents')


def main():
    global MODS
    ap = argparse.ArgumentParser()
    ap.add_argument('--voice', help='Piper voice model. Leave out to skip audio')
    a = ap.parse_args()
    MODS = load()
    order = [m['id'] for m in content.MODULES]
    OUT.mkdir(parents=True, exist_ok=True)
    for f in ('course.js', 'course.css', 'package.js'):
        shutil.copy(HERE / f, OUT / f)
    shutil.rmtree(OUT / 'img', ignore_errors=True)
    used = sorted({c['img'][:-4] for m in MODS.values() for c in m['cards']})
    subprocess.run(['node', '-e', 'require(process.argv[1]).write(process.argv[2], process.argv.slice(3))',
                    str(HERE / 'figs.cjs'), str(OUT / 'fig')] + used, check=True)
    package_pages.build(OUT, a.voice)
    for i in order:
        (OUT / (i + '.html')).write_text(module_page(MODS[i], order), encoding='utf-8')
    (OUT / 'index.html').write_text(index_page(order, sum(len(m['docs']) for m in MODS.values())), encoding='utf-8')
    if a.voice:
        with ThreadPoolExecutor(4) as ex:
            list(ex.map(lambda i: build_guides.audio(i, narration(MODS[i]), a.voice, OUT), order))
    for i in order:
        m = MODS[i]
        print('%-10s docs %3d  named figs %4d  drawings %4d  terms %3d  quiz %4d' % (i, len(m['docs']), sum(len(v) for v in m['named'].values()),
              len(m['cards']), len(m['points']) + len(m['terms']), len(m['quiz']) + len(m['bank'])))


if __name__ == '__main__':
    main()
