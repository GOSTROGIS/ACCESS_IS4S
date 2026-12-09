"""Level 1, C1 figure: friction on a horizontal surface.
Laws, mu = FF / RN and the coefficient table from 4th Class Power Engineering, Part A Book 1, chapter 15 (Table 1, typical ranges).
The condensing unit mass and the coefficients used in the example are illustrative."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')
f = Fig('c1-friction', 'Forces on a skid pushed across a floor, and typical coefficients of friction', 420)
f.text(360, 28, 'Friction: the force to start and keep a load moving', 18, 'middle', 'bold')

f.rect(20, 46, 380, 360, fill='#FFFFFF', stroke=LINE, r=4)
f.line(40, 290, 380, 290, stroke=INK, sw=3)
f.text(375, 284, 'concrete floor', 11, 'end', fill=MUTED)
f.rect(130, 170, 160, 110, fill='#D9D4CE', stroke=INK, sw=2, r=4)
f.rect(120, 280, 180, 10, fill=MUTED, stroke=INK, sw=1)
f.text(210, 222, 'condensing unit', 12, 'middle', 'bold')
f.text(210, 240, 'on a steel skid', 12, 'middle')
f.arrow(250, 110, 250, 166, stroke=INK, sw=2.5)
f.text(244, 120, 'FW = m × g', 12, 'end', 'bold')
f.arrow(270, 350, 270, 295, stroke=GREEN, sw=2.5)
f.text(278, 345, 'RN, normal reaction', 12, 'start', 'bold', fill=GREEN)
f.arrow(50, 225, 125, 225, stroke=BLUE, sw=3)
f.text(50, 215, 'FA, push', 12, 'start', 'bold', fill=BLUE)
f.arrow(190, 298, 130, 298, stroke=RED, sw=2.5)
f.text(40, 322, 'FF, friction, opposes motion', 12, 'start', 'bold', fill=RED)
f.text(210, 390, 'μ = FF ÷ RN', 16, 'middle', 'bold', fill=BLUE)

f.rect(420, 46, 280, 360, fill=PANEL, stroke=LINE, r=4)
f.text(560, 72, 'Typical coefficients (PE Table 1)', 13, 'middle', 'bold')
rows = [('metal on metal', '0.15 to 0.65'), ('greased metal on metal', '0.02 to 0.06'), ('metal on wood', '0.20 to 0.60'),
        ('wood on wood, dry', '0.25 to 0.55'), ('wood on wood, wet', '0.10 to 0.45'), ('rubber on concrete', '0.60 to 0.95')]
y = 100
for a, b in rows:
    f.text(436, y, a, 12, 'start'); f.text(686, y, b, 12, 'end', 'bold')
    f.line(436, y + 7, 686, y + 7, stroke=LINE, sw=1); y += 26
f.lines(436, 280, ['Static friction (to start) is always', 'greater than kinetic (to keep moving).', 'Contact area does not change friction.', 'Rolling friction is less than sliding.'], 12, 18)
f.save()
