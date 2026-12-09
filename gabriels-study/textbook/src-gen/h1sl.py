"""Level 1, H1 figure: sloping a split system suction line toward the condensing unit and coiling extra tube.
Slope of at least 1/4 in per foot from Audel HVAC Fundamentals (Brumbaugh, 2004), chapter 9. Drawn steeper than real."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')
COPPER = '#B87333'
f = Fig('h1-suction-slope', 'Sloping a split system suction line toward the condensing unit', 400)
f.text(360, 28, 'Evaporator above the condensing unit: keep the suction line falling', 16, 'middle', 'bold')

# evaporator and condensing unit
f.rect(40, 70, 150, 70, fill=PANEL, stroke=INK, sw=1.5, r=4)
f.text(115, 110, 'evaporator', 13, 'middle', 'bold')
f.rect(560, 250, 130, 100, fill=PANEL, stroke=INK, sw=1.5, r=4)
f.text(625, 300, 'condensing', 13, 'middle', 'bold')
f.text(625, 316, 'unit', 13, 'middle', 'bold')

# suction line: drop, then a falling run, then a horizontal coil, then into the unit
f.path('M 190 120 L 220 120 L 220 170 L 390 205', stroke=COPPER, sw=5, fill='none')
for i, x in enumerate((240, 300, 360)):
    f.arrow(x, 172 + (x - 220) * 35 / 170 + 14, x + 24, 172 + (x + 24 - 220) * 35 / 170 + 14, stroke=BLUE, sw=1.5)
f.text(330, 160, 'continuous fall, at least 1/4 in per ft', 12, 'middle', 'bold', fill=BLUE)

# horizontal coil seen from the side: loops stacked, flow from top loop to bottom loop
cx = 450
for k in range(3):
    y = 210 + k * 22
    f.path(f'M {cx - 50} {y} C {cx - 50} {y - 14} {cx + 50} {y - 14} {cx + 50} {y} C {cx + 50} {y + 14} {cx - 50} {y + 14} {cx - 50} {y + 22 if k < 2 else y}', stroke=COPPER, sw=4, fill='none')
f.path(f'M 390 205 L {cx - 50} 210', stroke=COPPER, sw=5, fill='none')
f.path(f'M {cx + 50} 254 L 520 270 L 560 290', stroke=COPPER, sw=5, fill='none')
f.label(cx - 20, 278, cx - 60, 305, 'extra tube coiled flat, flow top to bottom', 12, 'end')

# liquid line kept apart
f.path('M 190 92 L 610 92 L 610 250', stroke=INK, sw=2.5, fill='none', dash='7 4')
f.text(400, 84, 'liquid line, kept apart from the suction line', 11, 'start', fill=MUTED)

# slope triangle
f.line(80, 340, 320, 340, stroke=INK, sw=1.5)
f.line(320, 340, 320, 370, stroke=INK, sw=1.5)
f.line(80, 340, 320, 370, stroke=COPPER, sw=3)
f.text(200, 332, '1 ft (305 mm) run', 12, 'middle')
f.text(328, 360, '1/4 in (6.4 mm) fall', 12, 'start')
f.text(360, 392, 'Slope drawn much steeper than real. Follow the equipment manufacturer’s piping instructions.', 11, 'middle', fill=MUTED)
f.save()
