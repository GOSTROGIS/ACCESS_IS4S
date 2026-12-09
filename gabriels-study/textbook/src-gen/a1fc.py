"""Level 1, A1 figure: required fall clearance for a lanyard fall arrest system.
Components of the clearance from CCOHS OSH Answers, Fall Arrest Systems. Anchor strength from OHS Regulation s.11.6.
Lanyard, absorber, stretch, body and margin lengths are illustrative. Use the numbers on the equipment label and the employer's plan."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')
f = Fig('a1-fall-clearance', 'Required fall clearance below the anchor for a shock absorbing lanyard', 500)
f.text(360, 28, 'How much clear space does fall arrest need?', 18, 'middle', 'bold')
f.rect(20, 46, 680, 444, fill='#FFFFFF', stroke=LINE, r=4)

# roof edge and anchor
top = 80
f.rect(40, top, 150, 14, fill='#D9D4CE', stroke=INK, sw=1.5)
f.text(80, top + 32, 'roof deck', 11, 'middle', fill=MUTED)
f.circle(150, top, 6, fill=RED, stroke=INK)
f.text(150, top - 16, 'anchor, 22 kN', 11, 'middle', 'bold', fill=RED)
scale = 62  # px per metre
segs = [('Lanyard length', 1.8, BLUE), ('Shock absorber opens', 1.07, GOLD),
        ('Harness stretch and D-ring shift', 0.3, MUTED), ('D-ring to feet', 1.5, GREEN), ('Safety margin', 0.9, RED)]
x = 240; y = top
for name, d, col in segs:
    h = d * scale
    f.rect(x, y, 26, h, fill=col, stroke=INK, sw=1)
    f.line(x + 30, y + h / 2, 300, y + h / 2, stroke=LINE, sw=1)
    f.text(306, y + h / 2 + 4, f'{name}: {d:.2f} m', 12, 'start', 'bold')
    y += h
f.line(220, top, 220, y, stroke=INK, sw=1.5)
f.text(212, (top + y) / 2, 'total 5.57 m', 13, 'end', 'bold', fill=RED)
f.line(40, y, 680, y, stroke=INK, sw=2.5)
f.text(560, y - 8, 'grade or nearest obstruction must be below this line', 11, 'middle', fill=MUTED)
f.text(360, y + 24, 'Clear space below the anchor must be more than the total, or use restraint instead', 13, 'middle', 'bold', fill=BLUE)
f.text(360, y + 42, 'All lengths illustrative. Read the lanyard and absorber label and the fall protection plan.', 11, 'middle', fill=MUTED)
f.save()
