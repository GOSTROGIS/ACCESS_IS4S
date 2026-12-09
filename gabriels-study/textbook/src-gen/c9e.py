"""Level 1, C9 torque: a torque wrench with an in-line adapter (setting = torque x wrench length /
effective length, 150 x 24 / 30 = 120 ft-lb, the module's example) and an eight bolt flange tightened in
stages in a cross pattern (illustrative sequence). After the Millwright Level 1 Installation and Removal
of Fasteners module."""
from pathlib import Path
import math
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('c9-torque', 'Torque wrench with an adapter and a tightening sequence', 400)
f.text(360, 26, 'Torque settings and sequence', 19, 'middle', 'bold')

# panel 1: wrench with adapter
Y = 150
f.rect(40, Y - 10, 240, 20, fill='#CFC8C1', stroke=INK, r=8)          # wrench body, 24 in
f.circle(280, Y, 16, fill=MUTED, stroke=INK)                           # head
f.rect(280, Y - 7, 60, 14, fill=BLUE, stroke=INK, r=3)                 # adapter, 6 in
f.circle(344, Y, 12, fill=RED, stroke=INK)                             # nut
f.line(40, Y + 40, 280, Y + 40, stroke=INK, sw=1)
f.text(160, Y + 58, 'wrench 24 in', 12, 'middle', 'bold')
f.line(280, Y + 40, 344, Y + 40, stroke=BLUE, sw=1)
f.text(312, Y + 58, 'adapter 6 in', 12, 'middle', 'bold', fill=BLUE)
f.line(40, Y - 40, 344, Y - 40, stroke=RED, sw=1)
f.text(192, Y - 48, 'effective length 30 in', 12, 'middle', 'bold', fill=RED)
f.text(190, 270, 'setting = torque x wrench ÷ effective', 13, 'middle', 'bold')
f.text(190, 290, '150 x 24 ÷ 30 = 120 ft-lb', 13, 'middle', 'bold', fill=BLUE)
f.text(190, 312, 'multiplier 4:1 works out near 3.6:1', 12, 'middle')
f.text(190, 330, '400 ÷ 3.6 = 111 ft-lb', 12, 'middle')

# panel 2: flange with cross sequence
f.line(390, 60, 390, 370, stroke=MUTED, sw=1)
CX, CY, R = 560, 190, 100
f.circle(CX, CY, R + 30, fill='#CFC8C1', stroke=INK, sw=1.5)
f.circle(CX, CY, R - 40, fill='#FFFFFF', stroke=INK, sw=1.5)
order = {0: 1, 4: 2, 2: 3, 6: 4, 1: 5, 5: 6, 3: 7, 7: 8}
for pos in range(8):
    a = math.radians(-90 + pos * 45)
    x, y = CX + R * math.cos(a), CY + R * math.sin(a)
    f.circle(x, y, 13, fill=MUTED, stroke=INK)
    f.text(x, y + 5, str(order[pos]), 13, 'middle', 'bold', fill='#FFFFFF')
f.text(CX, 350, 'cross pattern, in three passes:', 12, 'middle', 'bold')
f.text(CX, 368, '1/3, 2/3, then full torque (40, 80, 120 ft-lb)', 12, 'middle', fill=BLUE)
f.text(360, 394, 'After the Millwright Level 1 Installation and Removal of Fasteners module. Sequence illustrative.', 11, 'middle', fill=MUTED)
f.save()
