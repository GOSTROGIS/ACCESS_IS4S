"""Level 1, B7 load weight and centre of gravity: weight = volume x density for the module's steel block
and bronze ring (Figure 71 dimensions), and the combined centre of gravity of the module's two part
machine (column 22,000 lb, bed 12,000 lb, CGs 12.6 ft apart). After the Millwright Level 1
Rigging Procedures module. Shapes in the right panel are illustrative, the weights and distances are the module's."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('b7-cg', 'Load weight from volume and density, and the combined centre of gravity', 470)
f.text(360, 26, 'Load weight and centre of gravity', 19, 'middle', 'bold')

# panel 1: steel block 27 x 24 x 18 in, drawn as a simple oblique box
BX, BY = 40, 110
w, h, d = 120, 80, 40
f.poly([(BX, BY), (BX + w, BY), (BX + w + d, BY - d), (BX + d, BY - d)], fill='#DAD5CF', stroke=INK)
f.poly([(BX + w, BY), (BX + w + d, BY - d), (BX + w + d, BY - d + h), (BX + w, BY + h)], fill='#B8B1AA', stroke=INK)
f.rect(BX, BY, w, h, fill='#CFC8C1', stroke=INK, r=0)
f.text(BX + w / 2, BY + h + 18, '27 in', 12, 'middle')
f.text(BX + w + d + 6, BY - d / 2 + h / 2 + 4, '18 in', 12, 'start')
f.text(BX + d / 2 + 4, BY - d - 6, '24 in', 12, 'middle')
f.text(BX, BY + h + 46, 'Steel block, 490 lb/ft³', 13, 'start', 'bold')
f.text(BX, BY + h + 64, '2.25 x 2 x 1.5 = 6.75 ft³', 12, 'start', fill=MUTED)
f.text(BX, BY + h + 82, '6.75 x 490 = 3,308 lb', 13, 'start', 'bold', fill=BLUE)

# bronze ring 36 in OD, 16 in hole, 6 in thick, drawn face on
RX, RY = 130, 350
f.circle(RX, RY, 54, fill='#C9A36A', stroke=INK, sw=1.5)
f.circle(RX, RY, 24, fill='#FFFFFF', stroke=INK, sw=1.5)
f.line(RX - 54, RY + 66, RX + 54, RY + 66, stroke=INK, sw=1)
f.text(RX, RY + 82, '36 in OD', 12, 'middle')
f.line(RX - 24, RY, RX + 24, RY, stroke=RED, sw=1.5)
f.text(RX, RY - 6, '16 in', 11, 'middle', 'bold', fill=RED)
f.text(RX + 70, RY - 30, 'Bronze ring, 6 in thick', 13, 'start', 'bold')
f.text(RX + 70, RY - 12, '548 lb/ft³', 12, 'start', fill=MUTED)
f.text(RX + 70, RY + 6, 'π x (1.5² - 0.666²) x 0.5', 12, 'start', fill=MUTED)
f.text(RX + 70, RY + 24, '= 2.838 ft³', 12, 'start', fill=MUTED)
f.text(RX + 70, RY + 42, '2.838 x 548 ≈ 1,555 lb', 13, 'start', 'bold', fill=BLUE)

# panel 2: two part machine, column on the right end of the bed
MX, MY = 395, 330          # bed left end, bed top
f.line(380, 70, 380, 440, stroke=MUTED, sw=1)
f.rect(MX, MY, 280, 50, fill='#9FB4C8', stroke=INK, r=3)        # bed
f.rect(MX + 205, MY - 170, 60, 170, fill='#7F93A8', stroke=INK, r=3)  # column
bed = (MX + 140, MY + 25)
col = (MX + 235, MY - 85)
f.line(*bed, *col, stroke=INK, sw=1.5)
f.circle(*bed, 6, fill=INK, stroke=INK)
f.circle(*col, 6, fill=INK, stroke=INK)
cx = bed[0] + 0.647 * (col[0] - bed[0])
cy = bed[1] + 0.647 * (col[1] - bed[1])
f.circle(cx, cy, 8, fill=RED, stroke=RED)
f.line(cx, cy - 10, cx, 70, stroke=RED, sw=2)
f.text(cx - 40, 62, 'hook goes here', 12, 'middle', 'bold', fill=RED)
f.text(MX + 235, MY - 196, 'column 22,000 lb', 12, 'middle', 'bold')
f.text(MX + 140, MY + 68, 'bed and table 12,000 lb', 12, 'middle', 'bold')
f.text(cx - 16, cy + 6, 'combined CG', 12, 'end', 'bold', fill=RED)
f.text(MX + 140, 420, 'CGs 12.6 ft apart. 22,000 / 34,000 = 0.647', 12, 'middle')
f.text(MX + 140, 440, '0.647 x 12.6 = 8.2 ft from the bed CG, toward the column', 12, 'middle', 'bold', fill=BLUE)
f.text(360, 462, 'Values from the Millwright Level 1 Rigging Procedures module. Machine shapes are illustrative.', 11, 'middle', fill=MUTED)
f.save()
