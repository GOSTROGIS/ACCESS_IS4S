"""Level 1, B2 band saw blade length (pi x D + 2 x C, 14 in pulleys at 30 in centres gives 103.98 in,
illustrative) and the raker, wavy and straight set patterns. After the Millwright Level 1 Powersaws module."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('b2-band', 'Band saw blade length and set patterns', 400)
f.text(360, 26, 'Band saw blade length', 19, 'middle', 'bold')

R, CY, X1, X2 = 52, 130, 200, 520
f.path(f'M {X1} {CY - R} L {X2} {CY - R} A {R} {R} 0 0 1 {X2} {CY + R} L {X1} {CY + R} A {R} {R} 0 0 1 {X1} {CY - R} Z',
       fill='none', stroke=RED, sw=5)
for x in (X1, X2):
    f.circle(x, CY, R - 6, fill='#CFC8C1', stroke=INK, sw=2)
    f.circle(x, CY, 5, fill=INK, stroke=INK)
f.line(X1, CY, X2, CY, stroke=BLUE, sw=1.5)
f.text((X1 + X2) / 2, CY - 8, 'C = 30 in (centres)', 12, 'middle', 'bold', fill=BLUE)
for x in (X1, X2):
    f.line(x - R + 6, CY + 70, x + R - 6, CY + 70, stroke=INK, sw=1)
f.text(X1, CY + 88, 'D = 14 in', 12, 'middle', 'bold')
f.text(X2, CY + 88, 'D = 14 in', 12, 'middle', 'bold')
f.text(360, 236, 'length = π x D + 2 x C = 43.98 + 60 = 103.98 in', 14, 'middle', 'bold', fill=RED)


def teeth(x0, y, pattern, name, note):
    for i, off in enumerate(pattern):
        cx = x0 + i * 22
        f.rect(cx - 4 + off * 7, y, 8, 22, fill=MUTED, stroke=INK, r=2)
    f.line(x0 - 10, y + 11, x0 + len(pattern) * 22 - 12, y + 11, stroke=MUTED, sw=1)
    f.text(x0 + len(pattern) * 11 - 10, y + 44, name, 12, 'middle', 'bold')
    f.text(x0 + len(pattern) * 11 - 10, y + 60, note, 11, 'middle')


teeth(60, 280, [-1, 1, 0, -1, 1, 0, -1, 1, 0], 'raker', 'general purpose')
teeth(290, 280, [-1, -2, -1, 0, 1, 2, 1, 0, -1], 'wavy', 'thin stock, tubing')
teeth(520, 280, [-1, 1, -1, 1, -1, 1, -1, 1], 'straight', 'fast, rougher')
f.text(360, 394, 'After the Millwright Level 1 Powersaws module. Pulley sizes illustrative. Set shown from above the teeth.', 11, 'middle', fill=MUTED)
f.save()
