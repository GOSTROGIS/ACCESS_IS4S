# Builds the practice question banks from the question files beside it.
# Level 1: qa_*.py (not qa_l*) -> questions.js. Level N: qa_lN_*.py -> questions-lN.js.
# Format of each file: Q = [(competency, question, [correct, wrong, wrong, wrong], explanation), ...]
import json, glob, importlib.util, collections, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent

def build(level):
    if level == 1:
        files = [p for p in sorted(glob.glob(str(HERE / 'qa_*.py'))) if not Path(p).name.startswith('qa_l')]
        target, note = 'questions.js', 'Level 1'
    else:
        files = sorted(glob.glob(str(HERE / f'qa_l{level}_*.py')))
        target, note = f'questions-l{level}.js', f'Level {level}'
    allq = []
    for path in files:
        spec = importlib.util.spec_from_file_location('m', path); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
        allq += m.Q
    n = collections.Counter()
    out = []
    for c, q, opts, why in allq:
        assert len(opts) == 4 and len(set(opts)) == 4, (c, q)
        n[c] += 1
        out.append({'id': f'{c}-{n[c]:02d}', 'c': c, 'q': q, 'o': opts, 'why': why})
    (HERE.parent / target).write_text(
        f'/* {note} practice questions. o[0] is the right answer, the quiz shuffles the options. */\nwindow.RAC1Q=' + json.dumps(out, ensure_ascii=False, indent=0) + '\n', encoding='utf-8')
    print(target, len(out), 'questions', dict(n))

for lv in ([int(a) for a in sys.argv[1:]] or [1, 2, 3, 4]):
    build(lv)
