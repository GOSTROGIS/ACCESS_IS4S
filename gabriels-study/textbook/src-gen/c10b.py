"""Level 1, C10 PRV station: isolating gate valves both sides of the pressure reducing valve, a globe valve
bypass, gauge and relief valve on the low pressure side, plus the spring and diaphragm force balance
(illustrative values, 4 in diaphragm, 750 lb gives 59.7 psi). After PE 4th Class Part A Book 2 ch 50."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('c10-prv', 'Pressure reducing valve station', 400)
f.text(360, 26, 'Pressure reducing valve station', 19, 'middle', 'bold')

Y, BY = 190, 110
# main line and bypass
f.line(20, Y, 470, Y, stroke=INK, sw=6)
f.line(70, Y, 70, BY, stroke=INK, sw=6)
f.line(70, BY, 400, BY, stroke=INK, sw=6)
f.line(400, BY, 400, Y, stroke=INK, sw=6)


def gate(x, y, lab):
    f.poly([(x - 14, y - 12), (x + 14, y + 12), (x + 14, y - 12), (x - 14, y + 12)], fill='#FFFFFF', stroke=INK, sw=2)
    f.line(x, y, x, y - 24, stroke=INK, sw=2)
    f.line(x - 8, y - 24, x + 8, y - 24, stroke=INK, sw=2)
    f.text(x, y + 34, lab, 11, 'middle', 'bold')


gate(120, Y, 'gate')
gate(350, Y, 'gate')
# globe bypass
f.circle(235, BY, 12, fill='#FFFFFF', stroke=INK, sw=2)
f.circle(235, BY, 4, fill=INK, stroke=INK)
f.text(235, BY - 22, 'globe bypass (throttles by hand)', 11, 'middle', 'bold', fill=BLUE)
# PRV body
f.rect(205, Y - 18, 60, 36, fill=MUTED, stroke=INK, r=6)
f.rect(215, Y - 58, 40, 40, fill='#CFC8C1', stroke=INK, r=4)
f.text(235, Y + 40, 'PRV', 13, 'middle', 'bold', fill=RED)
# gauge and relief downstream
f.line(420, Y, 420, Y - 40, stroke=INK, sw=3)
f.circle(420, Y - 54, 14, fill='#FFFFFF', stroke=INK, sw=2)
f.line(420, Y - 54, 428, Y - 62, stroke=RED, sw=2)
f.text(420, Y - 76, 'gauge', 11, 'middle', 'bold')
f.line(450, Y, 450, Y + 40, stroke=INK, sw=3)
f.rect(440, Y + 40, 20, 26, fill=RED, stroke=INK, r=3)
f.text(450, Y + 82, 'relief valve', 11, 'middle', 'bold', fill=RED)
f.text(22, Y + 20, 'high pressure in', 11, 'start')
f.text(470, Y - 10, 'low out', 11, 'end')
f.text(240, 330, 'gauge and relief always on the low pressure side', 12, 'middle', 'bold')

# force balance panel
f.line(500, 60, 500, 370, stroke=MUTED, sw=1)
CX = 610
f.rect(CX - 70, 150, 140, 10, fill=BLUE, stroke=INK, r=3)
f.text(CX - 10, 182, 'diaphragm', 11, 'middle', 'bold', fill=BLUE)
for i in range(5):
    f.line(CX - 20, 80 + i * 14, CX + 20, 87 + i * 14, stroke=INK, sw=2)
f.text(CX + 34, 100, 'spring', 11, 'start', 'bold')
f.line(CX - 50, 70, CX - 50, 140, stroke=RED, sw=3)
f.poly([(CX - 56, 132), (CX - 44, 132), (CX - 50, 146)], fill=RED, stroke=RED)
f.text(CX - 58, 70, 'F down', 11, 'end', 'bold', fill=RED)
f.line(CX + 50, 236, CX + 50, 166, stroke=BLUE, sw=3)
f.poly([(CX + 44, 174), (CX + 56, 174), (CX + 50, 160)], fill=BLUE, stroke=BLUE)
f.text(CX + 58, 236, 'P x A up', 11, 'start', 'bold', fill=BLUE)
f.text(CX, 270, 'balanced when P x A = F', 12, 'middle', 'bold')
f.text(CX, 292, 'A = π x 2 x 2 = 12.57 sq in', 12, 'middle')
f.text(CX, 312, '750 ÷ 12.57 = 59.7 psi', 12, 'middle', 'bold', fill=BLUE)
f.text(CX, 334, 'screw down: more F, more P', 12, 'middle')
f.text(360, 394, 'After PE 4th Class Part A Book 2, chapter 50. Values illustrative.', 11, 'middle', fill=MUTED)
f.save()
