# Builds gabriels-study/questions.js from the question files beside it (qa_*.py).
import json, glob, importlib.util, collections
from pathlib import Path
HERE = Path(__file__).resolve().parent
allq = []
for path in sorted(glob.glob(str(HERE / 'qa_*.py'))):
    spec = importlib.util.spec_from_file_location('m', path); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    allq += m.Q
n = collections.Counter()
out = []
for c, q, opts, why in allq:
    n[c] += 1
    out.append({'id': f'{c}-{n[c]:02d}', 'c': c, 'q': q, 'o': opts, 'why': why})
open(HERE.parent / 'questions.js', 'w', encoding='utf-8').write(
    '/* Level 1 practice questions. o[0] is the right answer, the quiz shuffles the options. */\nwindow.RAC1Q=' + json.dumps(out, ensure_ascii=False, indent=0) + '\n')
print(len(out), 'questions written')
