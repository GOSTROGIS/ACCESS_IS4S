"""Level 1, E1 series-parallel circuit: 100 V across two branches. Branch A to B: 20 + 30 = 50 ohms, 2 A.
Branch C to D: 20 + 60 + 120 = 200 ohms, 0.5 A. RT = 40 ohms, IT = 2.5 A. Each drop shown.
After Direct Current Fundamentals ch 12, example 12-5."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('e1-series-parallel-combo', 'A series-parallel circuit', 430)
f.text(360, 28, 'A series-parallel circuit', 19, 'middle', 'bold')

L, RT_, Y1, Y2, YB = 90, 650, 110, 250, 380
# source on the left
f.line(L, Y1, L, 215, stroke=INK, sw=2)
f.line(L, 245, L, YB, stroke=INK, sw=2)
f.line(L - 22, 215, L + 22, 215, stroke=INK, sw=3)
f.line(L - 12, 225, L + 12, 225, stroke=INK, sw=3)
f.line(L - 22, 235, L + 22, 235, stroke=INK, sw=3)
f.line(L - 12, 245, L + 12, 245, stroke=INK, sw=3)
f.text(L - 30, 234, '100 V', 15, 'end', 'bold')
f.text(L + 26, 210, '+', 14, 'start', 'bold')
# top rail and bottom rail
f.line(L, Y1, RT_, Y1, stroke=INK, sw=2)
f.line(L, YB, RT_, YB, stroke=INK, sw=2)
f.line(RT_, Y1, RT_, YB, stroke=INK, sw=2)


def res(x, y, lab, ohm, drop, w=60):
    f.rect(x - w / 2, y - 11, w, 22, fill='#FFF8E6', stroke=INK, sw=2, r=3)
    f.text(x, y - 18, f'{lab} {ohm} Ω', 13, 'middle', 'bold')
    f.text(x, y + 30, drop, 13, 'middle', fill=RED)


# branch A to B along the top rail
for x, lab, o, d in ((260, 'R1', 20, '40 V'), (440, 'R2', 30, '60 V')):
    f.rect(x - 32, Y1 - 4, 64, 8, fill='#FFFFFF', stroke='#FFFFFF', r=0)
    res(x, Y1, lab, o, d)
f.text(160, Y1 - 28, 'A', 15, 'middle', 'bold', fill=BLUE)
f.text(560, Y1 - 28, 'B', 15, 'middle', 'bold', fill=BLUE)
f.arrow(150, Y1 + 22, 200, Y1 + 22, stroke=BLUE, sw=2)
f.text(175, Y1 + 40, '2 A', 13, 'middle', 'bold', fill=BLUE)

# branch C to D, a second path from the top rail to the bottom rail
f.line(160, Y1, 160, Y2, stroke=INK, sw=2)
f.line(160, Y2, 560, Y2, stroke=INK, sw=2)
f.line(560, Y2, 560, YB, stroke=INK, sw=2)
for x, lab, o, d in ((230, 'R3', 20, '10 V'), (360, 'R4', 60, '30 V'), (490, 'R5', 120, '60 V')):
    f.rect(x - 32, Y2 - 4, 64, 8, fill='#FFFFFF', stroke='#FFFFFF', r=0)
    res(x, Y2, lab, o, d)
f.text(145, Y2 + 6, 'C', 15, 'end', 'bold', fill=BLUE)
f.text(575, Y2 + 6, 'D', 15, 'start', 'bold', fill=BLUE)
f.text(360, Y2 + 56, '0.5 A through R3, R4 and R5', 13, 'middle', 'bold', fill=BLUE)

f.text(360, 410, 'RT = (50 × 200) ÷ (50 + 200) = 40 Ω,   IT = 100 ÷ 40 = 2.5 A = 2 A + 0.5 A', 14, 'middle', 'bold')
f.save()
