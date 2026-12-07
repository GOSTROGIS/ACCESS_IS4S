"""Pull Levels 2 to 4 competencies (objectives, learning tasks, content) from the
SkilledTradesBC program outline text. Writes src/outline_levels.json."""
import json, re, sys

src = sys.argv[1] if len(sys.argv) > 1 else '/tmp/rac/outline.txt'
txt = open(src, encoding='utf-8').read()
# drop the repeating page furniture
txt = re.sub(r'Refrigeration and Air Conditioning Mechanic \(BC0103[^\n]*\n(?:[^\n]*\n){0,3}?Last Updated: March 5, 2026', '', txt)
txt = re.sub(r'HARMONIZED PROGRAM OUTLINE[^\n]*\n(?:Program Content[^\n]*\n)?(?:Level \d[^\n]*\n)?', '', txt)

starts = {}
for m in re.finditer(r'^Level ([1-4])\s*$', txt, re.M):
    starts[int(m.group(1))] = m.start()
end_all = txt.find('Assessment Guidelines', starts[4])
bounds = {1: (starts[1], starts[2]), 2: (starts[2], starts[3]), 3: (starts[3], starts[4]), 4: (starts[4], end_all)}

def fmt(x):
    x = re.sub(r'[\uf000-\uf8ff]', ' − ', x)
    x = clean(x.replace('LEARNING TASKS CONTENT', ' '))
    head, *subs = re.split(r'\s+o\s+', ' ' + x)
    head = head.strip()
    subs = [', '.join(t.strip() for t in sub.split(' − ') if t.strip()) for sub in subs]
    subs = [t for t in subs if t]
    return head + (': ' + '; '.join(subs) if subs else '')

def clean(s):
    return re.sub(r'\s+', ' ', s).strip()

out = {}
for lv, (a, b) in bounds.items():
    seg = txt[a:b]
    comps = []
    ms = list(re.finditer(r'Competency:\s*([A-M]\d{1,2})\s+(.+?)(?:\s+Objectives\b|\n)', seg))
    for i, m in enumerate(ms):
        body = seg[m.end():(ms[i + 1].start() if i + 1 < len(ms) else len(seg))]
        body = re.sub(r'Line \(GAC\):.*$', '', body, flags=re.S | re.M) if False else body
        cut = re.search(r'Line \(GAC\):', body)
        if cut:
            body = body[:cut.start()]
        ach = re.search(r'Achievement Criteria', body)
        achieve = clean(body[ach.start():]) if ach else ''
        if ach:
            body = body[:ach.start()]
        lt = body.find('LEARNING TASKS')
        objpart = body[:lt] if lt >= 0 else body
        objpart = objpart.split('must be able to:', 1)[-1]
        objs = [clean(x) for x in objpart.split('•') if clean(x)]
        taskpart = clean(body[lt + len('LEARNING TASKS CONTENT'):]) if lt >= 0 else ''
        parts = re.split(r'(?:^|\s)(\d{1,2})\.\s+(?=[A-Z])', ' ' + taskpart)
        tasks, contents = [], []
        for j in range(1, len(parts), 2):
            chunk = parts[j + 1]
            title, _, rest = chunk.partition('•')
            tasks.append(clean(title))
            items = [clean(x) for x in rest.split('•') if clean(x)]
            items = [fmt(x) for x in items]
            contents.append(items)
        perf = ''
        pm = re.search(r'Performance (.*?) Conditions', achieve)
        if pm:
            perf = clean(pm.group(1).replace('•', ' '))
        comps.append({'id': m.group(1), 'name': clean(m.group(2)), 'objectives': objs,
                      'tasks': tasks, 'content': contents, 'practical': perf})
    out[lv] = comps
json.dump(out, open(__import__('pathlib').Path(__file__).resolve().parent / 'outline_levels.json', 'w'), indent=1, ensure_ascii=False)
for lv in out:
    print(lv, len(out[lv]), [c['id'] for c in out[lv]])
