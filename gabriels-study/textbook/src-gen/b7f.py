"""Level 1, B7 fibre rope: the reversed twist at each stage of construction (fibres right hand into yarns,
yarns left hand into strands, three strands right hand into a right lay rope) and the strength left after
a splice, hitch, knot or bend. After the Millwright Level 1 Rigging Procedures module."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('b7-fibre', 'Fibre rope construction and the strength left after knots', 420)
f.text(360, 26, 'Fibre rope', 19, 'middle', 'bold')
MANILA = '#D9B45A'

# panel 1: construction. Four stages, each drawn as a short horizontal piece with slanted lay lines
stages = [('fibres', None, 6), ('yarn', 'right hand twist', 14), ('strand', 'left hand twist', 24), ('rope', 'right hand lay', 40)]
y = 80
for i, (name, twist, h) in enumerate(stages):
    x0, x1 = 40, 250
    yc = y + i * 72
    if name == 'fibres':
        for k in range(5):
            f.line(x0, yc - 8 + k * 4, x1, yc - 8 + k * 4 + (k % 2) * 2, stroke=MANILA, sw=1.5)
    else:
        f.rect(x0, yc - h / 2, x1 - x0, h, fill=MANILA, stroke=INK, r=h / 2)
        step = h * 0.9
        x = x0 + step
        while x < x1 - 2:
            if twist.startswith('right'):
                f.line(x - h * 0.45, yc + h / 2 - 1, x + h * 0.45, yc - h / 2 + 1, stroke=INK, sw=1)
            else:
                f.line(x - h * 0.45, yc - h / 2 + 1, x + h * 0.45, yc + h / 2 - 1, stroke=INK, sw=1)
            x += step
    f.text(x1 + 14, yc - 2, name, 14, 'start', 'bold')
    if twist:
        f.text(x1 + 14, yc + 16, twist, 12, 'start', fill=BLUE if twist.startswith('right') else RED)
    if i < 3:
        f.text(145, yc + 42, '↓', 16, 'middle', fill=MUTED)
f.text(40, 372, 'The twist reverses at each stage so the rope does not turn under load.', 12, 'start', fill=MUTED)
f.text(40, 390, 'Reverse the order for a left lay rope.', 12, 'start', fill=MUTED)

# panel 2: strength left
f.line(420, 60, 420, 395, stroke=MUTED, sw=1)
PX, PY = 450, 90
f.text(PX, PY - 22, 'Strength left (module table)', 14, 'start', 'bold')
rows = [('straight rope', 100, BLUE), ('splice', 85, BLUE), ('hitch', 75, '#BF8D00'), ('knot', 50, RED), ('bend', 50, RED)]
for i, (lab, pct, col) in enumerate(rows):
    yy = PY + i * 50
    f.text(PX, yy + 16, lab, 12, 'start')
    f.rect(PX + 95, yy, pct * 1.3, 24, fill=col, stroke='none', r=3)
    f.text(PX + 101 + pct * 1.3, yy + 17, f'{pct}%', 13, 'start', 'bold')
f.text(PX, PY + 268, '1/2 in manila: 530 lb SWL at 5:1', 12, 'start', 'bold')
f.text(PX, PY + 286, 'With a knot the real margin drops to 2.5:1.', 12, 'start', fill=RED)
f.text(360, 414, 'After the Millwright Level 1 Rigging Procedures module. Use the rope maker’s ratings.', 11, 'middle', fill=MUTED)
f.save()
