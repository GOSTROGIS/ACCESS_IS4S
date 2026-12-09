"""Level 1, C1 figure: tensile stress in hanger rods, shear in a bolt, and strain.
Stress = load / area, shear, factor of safety and strain from 4th Class Power Engineering, Part A Book 1, chapter 16.
The unit mass, rod size and rod strength are illustrative."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')
f = Fig('c1-stress-strain', 'Tensile stress in hanger rods, shear in a bolt, and strain', 440)
f.text(360, 28, 'Stress = load ÷ area', 18, 'middle', 'bold')

f.rect(20, 46, 400, 380, fill='#FFFFFF', stroke=LINE, r=4)
f.rect(40, 60, 360, 16, fill='#B8B2AA', stroke=INK, sw=1.5)
f.text(220, 72, 'structure', 11, 'middle')
for x in (90, 350):
    f.line(x, 76, x, 230, stroke=INK, sw=4)
    f.arrow(x + 14, 150, x + 14, 100, stroke=RED, sw=2)
f.text(220, 120, 'each rod in tension', 12, 'middle', 'bold', fill=RED)
f.rect(60, 230, 320, 100, fill='#D9D4CE', stroke=INK, sw=2, r=4)
f.text(220, 272, 'air handler, 400 kg', 13, 'middle', 'bold')
f.text(220, 292, 'on four 10 mm rods (two shown)', 12, 'middle')
f.lines(40, 356, ['Load per rod = 400 × 9.81 ÷ 4 = 981 N', 'Area = π × 10² ÷ 4 = 78.5 mm²', 'Stress = 981 ÷ 78.5 = 12.5 MPa'], 13, 20)

f.rect(440, 46, 260, 180, fill=PANEL, stroke=LINE, r=4)
f.text(570, 70, 'Shear', 14, 'middle', 'bold')
f.rect(470, 100, 110, 20, fill='#D9D4CE', stroke=INK, sw=1.5)
f.rect(540, 122, 110, 20, fill='#D9D4CE', stroke=INK, sw=1.5)
f.rect(555, 92, 14, 58, fill=MUTED, stroke=INK, sw=1)
f.arrow(500, 110, 456, 110, stroke=RED, sw=2); f.arrow(620, 132, 664, 132, stroke=RED, sw=2)
f.line(540, 121, 590, 121, stroke=BLUE, sw=1.5)
f.lines(456, 172, ['Single shear: one plane resists', 'Double shear: two planes, twice the area'], 12, 18)

f.rect(440, 236, 260, 190, fill='#FFFFFF', stroke=LINE, r=4)
f.text(570, 260, 'Strain and safety', 14, 'middle', 'bold')
f.lines(456, 288, ['Strain = change in length ÷ length', '(no units)', '', 'Factor of safety =', 'ultimate stress ÷ allowable stress', '', 'Figures are illustrative.'], 12, 18)
f.save()
