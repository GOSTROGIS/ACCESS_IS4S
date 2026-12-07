# Builds the flashcard decks. Level 1: terms.py -> terms.js. Level N: terms_lN.py -> terms-lN.js.
# Format: T = [(line, term, definition), ...]
import json, importlib.util, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent

def build(level):
    src = HERE / ('terms.py' if level == 1 else f'terms_l{level}.py')
    if not src.exists():
        print('no', src.name); return
    spec = importlib.util.spec_from_file_location('t', src); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    out = [{'id': f'{l}-{i:02d}', 'line': l, 'term': t, 'def': d} for i, (l, t, d) in enumerate(m.T)]
    assert len({o['term'] for o in out}) == len(out), 'duplicate term'
    target = 'terms.js' if level == 1 else f'terms-l{level}.js'
    (HERE.parent / target).write_text(f'/* Level {level} flashcard terms, built from src/{src.name}. */\nwindow.RAC1T=' + json.dumps(out, ensure_ascii=False, indent=0) + '\n', encoding='utf-8')
    print(target, len(out), 'terms')

for lv in ([int(a) for a in sys.argv[1:]] or [1, 2, 3, 4]):
    build(lv)
