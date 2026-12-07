# Builds gabriels-study/terms.js from terms.py beside it.
import json, importlib.util
from pathlib import Path
HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('t', HERE / 'terms.py'); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
out = [{'id': f'{l}-{i:02d}', 'line': l, 'term': t, 'def': d} for i, (l, t, d) in enumerate(m.T)]
assert len({o['term'] for o in out}) == len(out), 'duplicate term'
(HERE.parent / 'terms.js').write_text('/* Level 1 flashcard terms, built from src/terms.py. */\nwindow.RAC1T=' + json.dumps(out, ensure_ascii=False, indent=0) + '\n', encoding='utf-8')
print(len(out), 'terms written')
