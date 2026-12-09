"""Level 1, E5 figure: a good termination compared with four common faults on a screw terminal."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

COPPER = '#B87333'
f = Fig('e5-terminations', 'A good screw termination and four common faults', 436)
f.text(360, 28, 'Inspecting a termination', 19, 'middle', 'bold')

panels = [
    ('Good', 'insulation at the clamp', 'no bare copper shows', GREEN, 'good'),
    ('Stripped too long', 'bare copper outside', 'the terminal', RED, 'long'),
    ('Stray strands', 'strands outside the clamp', 'can short to the next', RED, 'stray'),
    ('Nicked conductor', 'weak spot that can', 'break or overheat', RED, 'nick'),
    ('Two under one', 'two conductors in a', 'terminal made for one', RED, 'two'),
]
W = 132
for i, (title, l1, l2, col, kind) in enumerate(panels):
    x = 20 + i * (W + 6)
    f.rect(x, 46, W, 356, fill='#FFFFFF', stroke=LINE, r=4)
    f.text(x + W / 2, 70, title, 13, 'middle', 'bold', fill=col)
    cx = x + W / 2
    # terminal block and clamp
    f.rect(cx - 34, 96, 68, 120, fill=PANEL, stroke=INK, sw=1.5, r=4)
    f.circle(cx, 120, 15, fill='#D9D4CE', stroke=INK, sw=1.5)
    f.line(cx - 9, 120, cx + 9, 120, stroke=INK, sw=2)
    f.rect(cx - 22, 150, 44, 22, fill='#D9D4CE', stroke=INK, sw=1.2, r=2)
    # conductor enters from below
    strip_top = 152
    ins_top = {'good': 174, 'long': 205, 'stray': 174, 'nick': 174, 'two': 174}[kind]
    xs = [cx - 6, cx + 6] if kind == 'two' else [cx]
    for wx in xs:
        f.rect(wx - 5, strip_top, 10, ins_top - strip_top + 4, fill=COPPER, stroke=INK, sw=0.8)
        f.rect(wx - 9, ins_top, 18, 330 - ins_top, fill=BLUE, stroke=INK, sw=0.8, r=2)
    if kind == 'stray':
        f.line(cx + 5, 170, cx + 30, 146, stroke=COPPER, sw=2)
        f.line(cx + 5, 168, cx + 34, 160, stroke=COPPER, sw=2)
    if kind == 'nick':
        f.path(f'M {cx - 5} 158 L {cx + 1} 162 L {cx - 5} 166 Z', stroke=RED, sw=1.5, fill=RED)
    if kind == 'long':
        f.label(cx + 6, 192, cx + 40, 236, 'bare', 11, 'start')
    f.text(cx, 360, l1, 11, 'middle', fill=MUTED)
    f.text(cx, 376, l2, 11, 'middle', fill=MUTED)
f.text(360, 424, 'Tighten to the manufacturer’s torque, then tug test each conductor.', 12, 'middle', fill=MUTED)
f.save()
