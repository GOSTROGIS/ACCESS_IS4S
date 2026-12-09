"""Level 1, E2 figures: held contact symbols and numbering a schematic.
Content from Herman, Industrial Motor Control, 7th ed., chapters 2 and 22. The rung is an example circuit."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')


def sw(f, x, y, below, touching, col=INK):
    """Sensing switch symbol. Stationary contact at the right end. below: moving contact drawn below it."""
    f.line(x - 30, y, x, y, stroke=col)
    f.circle(x, y, 4, fill='#FFFFFF', stroke=col)
    f.circle(x + 50, y, 4, fill='#FFFFFF', stroke=col)
    f.line(x + 54, y, x + 84, y, stroke=col)
    if below and touching:
        f.line(x + 3, y + 4, x + 60, y + 6, stroke=col, sw=3)
    elif below:
        f.line(x + 3, y + 3, x + 46, y + 16, stroke=col, sw=3)
    elif touching:
        f.line(x + 3, y - 4, x + 60, y - 6, stroke=col, sw=3)
    else:
        f.line(x + 3, y - 3, x + 46, y - 18, stroke=col, sw=3)


# ---------------------------------------------------------------- held contacts
f = Fig('e2-held-contacts', 'Normally open, normally closed, normally open held closed and normally closed held open switch symbols', 430)
f.text(360, 28, 'Reading sensing switch symbols', 19, 'middle', 'bold')
cells = [
    ('Normally open (NO)', True, False, ['Moving contact', 'below, not', 'touching.']),
    ('Normally closed (NC)', False, True, ['Moving contact', 'above, touching.']),
    ('Normally open, held closed', True, True, ['Below, so normally', 'open. Touching, so', 'something holds it', 'closed.']),
    ('Normally closed, held open', False, False, ['Above, so normally', 'closed. Apart, so', 'something holds it', 'open.']),
]
for i, (title, below, touch, rows) in enumerate(cells):
    x, y = 20 + (i % 2) * 350, 50 + (i // 2) * 170
    f.rect(x, y, 330, 158, fill='#FFFFFF', stroke=LINE, r=4)
    f.text(x + 165, y + 24, title, 14, 'middle', 'bold', fill=BLUE if i > 1 else INK)
    sw(f, x + 40, y + 74, below, touch, BLUE if i > 1 else INK)
    f.text(x + 30, y + 108, 'moving', 10, 'middle', fill=MUTED)
    f.text(x + 90, y + 108, 'stationary', 10, 'middle', fill=MUTED)
    f.lines(x + 196, y + 58, rows, 12)
f.rect(20, 392, 680, 30, fill=TINT, stroke=GOLD, r=4)
f.text(360, 412, 'Example: a low pressure switch on a charged system is normally open, held closed by the refrigerant.', 12, 'middle')
f.save()

# ---------------------------------------------------------------- wire numbers
f = Fig('e2-wire-numbers', 'A compressor contactor rung numbered with the three rules, and the same numbers on the real terminals', 470)
f.text(360, 28, 'Number the schematic, then wire by number', 19, 'middle', 'bold')
f.rect(14, 46, 692, 168, fill='#FFFFFF', stroke=LINE, r=4)
f.text(36, 68, 'Schematic (example circuit)', 13, 'start', 'bold')
L, R, y1, y2 = 60, 660, 116, 170
f.line(L, 90, L, 190, sw=3)
f.line(R, 90, R, 190, sw=3)
f.text(L - 14, 108, 'L1', 13, 'end', 'bold')
f.text(R + 14, 108, 'L2', 13, 'start', 'bold')
f.line(L, y1, 150, y1)
sw(f, 180, y1, True, True, BLUE)
f.text(205, y1 - 20, 'LP (NOHC)', 11, 'middle', 'bold', fill=BLUE)
f.line(264, y1, 320, y1)
sw(f, 350, y1, False, True)
f.text(375, y1 - 20, 'HP (NC)', 11, 'middle', 'bold')
f.line(434, y1, 540, y1)
f.coil(560, y1, 'C')
f.line(577, y1, R, y1)
f.line(470, y1, 470, y2)
f.line(470, y2, 540, y2)
f.circle(560, y2, 16, fill=TINT)
f.text(560, y2 + 5, 'PL', 11, 'middle', 'bold')
f.line(576, y2, R, y2)
for x, y, n in ((120, y1, '1'), (292, y1, '2'), (500, y1, '3'), (620, y1, '4'), (500, y2, '3'), (620, y2, '4')):
    f.circle(x, y - 16, 10, fill=GOLD, stroke=INK, sw=1.5)
    f.text(x, y - 11.5, n, 12, 'middle', 'bold')
f.text(360, 204, 'The number changes across each part. Connected points share a number. No number is reused.', 11, 'middle', fill=MUTED)

f.rect(20, 226, 680, 236, fill=PANEL, stroke=LINE, r=4)
f.text(36, 248, 'Real parts, terminals marked with the same numbers', 13, 'start', 'bold')
parts = [('L1 / L2 supply', [('L1', '1'), ('L2', '4')]), ('LP switch', [('C', '1'), ('NO', '2'), ('NC', '')]),
         ('HP switch', [('C', '2'), ('NO', ''), ('NC', '3')]), ('Contactor coil', [('A1', '3'), ('A2', '4')]), ('Pilot lamp', [('X1', '3'), ('X2', '4')])]
for i, (name, terms) in enumerate(parts):
    x = 36 + i * 134
    f.rect(x, 262, 120, 132, fill='#FFFFFF', stroke=INK, r=6)
    f.text(x + 60, 282, name, 11, 'middle', 'bold')
    for j, (t, n) in enumerate(terms):
        yy = 306 + j * 30
        f.rect(x + 14, yy - 12, 34, 20, fill='#FFFFFF', stroke=MUTED, r=3)
        f.text(x + 31, yy + 3, t, 10, 'middle')
        if n:
            f.circle(x + 80, yy - 2, 10, fill=GOLD, stroke=INK, sw=1.5)
            f.text(x + 80, yy + 2.5, n, 12, 'middle', 'bold')
        else:
            f.text(x + 80, yy + 3, 'not used', 9, 'middle', fill=MUTED)
f.lines(36, 418, ['Wire 1: L1 to LP C. Wire 2: LP NO to HP C. Wire 3: HP NC to A1 and X1. Wire 4: A2 and X2 to L2.',
                  'The LP switch is drawn NOHC, so it goes on C and NO. The HP switch is drawn NC, so it goes on C and NC.'], 11)
f.save()
