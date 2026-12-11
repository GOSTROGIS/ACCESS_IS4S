"""Collect the SkilledTradesBC competency list and the ACCESS textbook's own teaching text for the
3D work-site simulator, so every scenario panel quotes the textbook instead of new wording.

    python3 source/asphalt/worksite3d/extract_knowledge.py OUT.json

For each competency code (A1 ... L6) it records:
  * the outline name and line, from access-trades-world's redseal-skills.json (SkilledTradesBC
    Asphalt Paving/Laydown Technician Program Outline, August 2016);
  * the learner chapter link, its section headings and each section's opening sentence;
  * the worked example and every practice question with its answer guidance, verbatim from
    the teaching and answer volumes.
"""
import json
import os
import re
import sys

from bs4 import BeautifulSoup

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
BOOK = os.path.join(REPO, 'programs', 'asphalt-paving', 'curriculum', 'textbook')
SKILLS = os.environ.get('ATW_SKILLS', '/home/user/access-trades-world/Assets/StreamingAssets/Skills/redseal-skills.json')
OUT = sys.argv[1] if len(sys.argv) > 1 else 'knowledge.json'

VOL1 = {'A1': '01-industry-evidence', 'A2': '02-history', 'A3': '03-technology', 'A4': '04-workers',
        'A5': '05-road-documents', 'A6': '06-trends', 'B1': '07-safe-work'}
SKIP_H2 = re.compile(r'^(Try it|Show the skill|Sources|Contents|Worked example|Key terms|Words)', re.I)


def text(el):
    return re.sub(r'\s+', ' ', el.get_text(' ', strip=True)).replace(' .', '.').replace(' ,', ',')


def first_sentence(t):
    m = re.match(r'(.+?[.!?])(\s|$)', t)
    return (m.group(1) if m else t)[:400]


def chapter_sections(soup_scope):
    out = []
    for h in soup_scope.find_all('h2'):
        title = text(h)
        if SKIP_H2.match(title):
            continue
        p = h.find_next(['p', 'li'])
        if p is None:
            continue
        out.append({'heading': title, 'lead': first_sentence(text(p))})
    return out[:8]


def practice(scope):
    items = []
    for sec in scope.select('section.practice'):
        ps = sec.find_all('p')
        q = text(ps[0]) if ps else text(sec.find('h3'))
        ans = ''
        for i, p in enumerate(ps):
            if p.get_text(strip=True).startswith('Answer guidance'):
                ans = ' '.join(text(x) for x in ps[i + 1:] if not x.get_text(strip=True).startswith('Observe'))
                break
        if q and ans:
            items.append({'id': sec.get('data-activity-id') or sec.get('id'), 'question': q, 'answer': ans})
    return items


def worked(scope):
    h = next((h for h in scope.find_all('h2') if text(h).startswith('Worked example')), None)
    if not h:
        return None
    paras = []
    for sib in h.find_next_siblings():
        if sib.name != 'p':
            break
        paras.append(text(sib))
    return {'title': text(h).replace('Worked example · ', ''), 'text': paras}


skills = next(s for s in json.load(open(SKILLS))['skills'] if s['name'].startswith('Asphalt Paving'))
result = {'program': skills['program'], 'name': skills['name'], 'source': skills['source'], 'lines': [], 'competencies': {}}
answer_cache = {}
for stage in skills['stages']:
    result['lines'].append({'id': stage['id'], 'name': stage['name'], 'codes': [t['code'] for t in stage['tasks']]})
    for task in stage['tasks']:
        code = task['code']
        entry = {'code': code, 'name': task['name'], 'line': stage['id'], 'lineName': stage['name']}
        if code in VOL1:
            page = VOL1[code] + '.html'
            soup = BeautifulSoup(open(os.path.join(BOOK, page), encoding='utf-8'), 'html.parser')
            entry['chapter'] = 'textbook/' + page
            entry['sections'] = chapter_sections(soup)
            entry['practice'] = []                         # Volume 1 answers are kept by unit in answers.html
            entry['answers'] = 'textbook/answers.html'
        else:
            page = os.path.join(BOOK, 'series', code + '.html')
            soup = BeautifulSoup(open(page, encoding='utf-8'), 'html.parser')
            entry['chapter'] = 'textbook/series/' + code + '.html'
            entry['sections'] = chapter_sections(soup)
            vol = None
            for v in range(2, 9):
                f = os.path.join(BOOK, 'series', f'volume-{v}-answers.html')
                if f not in answer_cache:
                    answer_cache[f] = BeautifulSoup(open(f, encoding='utf-8'), 'html.parser')
                art = answer_cache[f].find('article', id='chapter-' + code)
                if art:
                    vol = v
                    entry['worked'] = worked(art)
                    entry['practice'] = practice(art)
                    break
            entry['answers'] = f'textbook/series/volume-{vol}-answers.html#chapter-{code}' if vol else None
        result['competencies'][code] = entry
json.dump(result, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
missing = [c for c, e in result['competencies'].items() if c not in VOL1 and not e.get('practice')]
print(len(result['competencies']), 'competencies;', sum(len(e.get('practice', [])) for e in result['competencies'].values()), 'practice items; no practice:', missing)
