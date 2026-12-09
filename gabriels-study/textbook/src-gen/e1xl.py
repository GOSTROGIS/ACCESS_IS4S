"""Level 1, E1 figure: inductive reactance of a coil on AC compared with its resistance on DC, and the air gap effect.
XL = 2 pi f L from Herman, Industrial Motor Control. The air gap behaviour of AC relay and contactor coils is from Herman, chapter 5.
The 3 H inductance and 40 ohm resistance are illustrative."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')
f = Fig('e1-inductive-reactance', 'A coil on DC and on AC, and how the air gap changes its current', 450)
f.text(360, 28, 'Why an AC coil draws so little current', 18, 'middle', 'bold')

def coilbox(x, title, lines, col):
    f.rect(x, 46, 330, 230, fill='#FFFFFF', stroke=LINE, r=4)
    f.text(x + 165, 70, title, 14, 'middle', 'bold', fill=col)
    for i in range(6):
        f.circle(x + 95 + i * 28, 130, 14, fill='none', stroke=INK, sw=2.5)
    f.line(x + 40, 130, x + 81, 130, stroke=INK, sw=2.5)
    f.line(x + 249, 130, x + 290, 130, stroke=INK, sw=2.5)
    f.text(x + 165, 165, '120 V coil, R = 40 Ω, L = 3 H', 12, 'middle', fill=MUTED)
    f.lines(x + 30, 196, lines, 13, 20)

coilbox(20, 'On 120 V DC', ['Only resistance limits current', 'I = 120 ÷ 40 = 3 A', 'The coil overheats and burns out'], RED)
coilbox(370, 'On 120 V, 60 Hz AC', ['XL = 2 × π × 60 × 3 = 1131 Ω', 'I ≈ 120 ÷ 1131 = 0.11 A', 'Reactance, not resistance, limits it'], BLUE)

f.rect(20, 290, 680, 150, fill=PANEL, stroke=LINE, r=4)
f.text(360, 314, 'The air gap in a relay or contactor (Herman, chapter 5)', 13, 'middle', 'bold')
for x0, gap, t1, t2, col in ((60, 30, 'Armature open: large air gap', 'low XL, high pull in current', RED), (380, 4, 'Armature sealed: tiny air gap', 'high XL, low holding current', GREEN)):
    f.rect(x0, 334, 70, 60, fill='#D9D4CE', stroke=INK, sw=1.5)
    f.rect(x0 + 70 + gap, 334, 30, 60, fill='#B8B2AA', stroke=INK, sw=1.5)
    f.text(x0 + 120 + gap, 354, t1, 12, 'start', 'bold', fill=col)
    f.text(x0 + 120 + gap, 372, t2, 12, 'start')
f.text(360, 424, 'Dirt that stops the armature sealing keeps the current high and burns out the coil.', 12, 'middle', fill=MUTED)
f.save()
