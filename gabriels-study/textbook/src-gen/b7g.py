"""Level 1, B7 fleet angle, top view: the rope from the first sheave to each drum flange, and the
module's recommended ranges (1/4 to 1 1/4 degrees grooved, 1 to 2 degrees smooth). The angle in the
drawing is exaggerated so it can be seen. After the Millwright Level 1 Rigging Procedures module."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('b7-fleet', 'Fleet angle seen from above', 400)
f.text(360, 26, 'Fleet angle (top view, angle exaggerated)', 19, 'middle', 'bold')

DX, DY, DW = 70, 110, 160       # drum left edge, top, width (flange to flange, drawn vertically)
f.rect(DX, DY, 60, DW, fill='#CFC8C1', stroke=INK, r=3)                     # drum barrel
f.rect(DX - 8, DY - 14, 76, 14, fill=MUTED, stroke=INK, r=2)               # flange
f.rect(DX - 8, DY + DW, 76, 14, fill=MUTED, stroke=INK, r=2)               # flange
for k in range(1, 12):
    f.line(DX + 4, DY + k * DW / 12, DX + 56, DY + k * DW / 12, stroke=INK, sw=0.7)
f.text(DX + 30, DY + DW + 40, 'drum', 13, 'middle', 'bold')
SX, SY = 620, DY + DW / 2                                                  # first sheave on the centreline
f.circle(SX, SY, 22, fill=BLUE, stroke=INK)
f.text(SX, SY + 46, 'first sheave', 13, 'middle', 'bold')
f.line(DX + 60, DY + 2, SX - 6, SY - 6, stroke=RED, sw=2)
f.line(DX + 60, DY + DW - 2, SX - 6, SY + 6, stroke=RED, sw=2)
f.line(DX + 60, SY, SX - 22, SY, stroke=MUTED, sw=1)
f.text(330, SY - 6, 'drum centreline', 11, 'middle', fill=MUTED)
f.text(SX - 120, SY - 48, 'left fleet angle', 12, 'end', 'bold', fill=RED)
f.text(SX - 120, SY + 62, 'right fleet angle', 12, 'end', 'bold', fill=RED)
f.text(330, DY - 30, 'distance to the first sheave', 12, 'middle')
f.line(DX + 60, DY - 20, SX, DY - 20, stroke=MUTED, sw=1)
f.text(40, 340, 'Grooved drum: 1/4° to 1 1/4°.  Smooth drum: 1° to 2°.', 14, 'start', 'bold', fill=BLUE)
f.text(40, 360, 'Too large: the rope rubs the flanges and sheave sides. Too small: it piles up against the flange.', 12, 'start')
f.text(40, 378, 'Example: 12 in from centreline to flange, 480 in away: angle = tan⁻¹(12 / 480) = 1.43°.', 12, 'start', fill=MUTED)
f.text(360, 396, 'Ranges from the Millwright Level 1 Rigging Procedures module.', 11, 'middle', fill=MUTED)
f.save()
