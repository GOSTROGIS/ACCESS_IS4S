"""Level 1, B7 moving a load over equipment with two chain falls and a snub line, and the headroom check
C = A - B > D. After the Millwright Level 1 Rigging Procedures module. Shapes are illustrative."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('b7-shop', 'Moving a load over equipment, and the headroom check', 440)
f.text(360, 26, 'Moving a load over equipment', 19, 'middle', 'bold')
FL = 380
f.line(20, FL, 700, FL, stroke=INK, sw=2)
f.rect(20, 60, 680, 14, fill=MUTED, stroke=INK, r=2)                       # roof beam

# panel 1: chain falls A and B, obstacle, snub line around a column
AX, BX = 150, 300
f.rect(10, 74, 24, FL - 74, fill='#7F93A8', stroke=INK, r=2)               # column
for x, n in ((AX, 'A'), (BX, 'B')):
    f.rect(x - 14, 74, 28, 34, fill='#CFC8C1', stroke=INK, r=4)
    f.text(x, 96, n, 14, 'middle', 'bold')
f.rect(195, 290, 70, FL - 290, fill='#9FB4C8', stroke=INK, r=3)            # obstacle (machine)
f.text(230, 340, 'machine', 11, 'middle', 'bold')
LX, LY = 150, 220                                                          # load hanging under A
f.line(AX, 108, LX, LY - 20, stroke=INK, sw=2)
f.rect(LX - 30, LY - 20, 60, 40, fill=BLUE, stroke=INK, r=3)
f.text(LX, LY + 5, 'load', 12, 'middle', 'bold', fill='#FFFFFF')
f.line(LX - 30, LY, 34, LY + 10, stroke='#BF8D00', sw=2)                   # snub line to the column
f.text(40, LY - 4, 'snub line', 11, 'start', 'bold', fill='#BF8D00')
f.line(BX, 108, BX, 200, stroke=INK, sw=1.5)
f.text(BX + 8, 190, 'B takes the load', 11, 'start', fill=MUTED)
f.text(AX - 10, 250, 'A lifts it clear', 11, 'end', fill=MUTED)
f.text(180, 410, 'Beam rigging carries load + lifting pull + snub pull.', 12, 'middle', 'bold')

# panel 2: headroom
HX = 520
f.line(400, 74, 400, FL, stroke=MUTED, sw=1)
f.rect(HX - 14, 74, 28, 30, fill='#CFC8C1', stroke=INK, r=4)
f.line(HX, 104, HX, 120, stroke=INK, sw=2)
f.line(HX - 60, 122, HX - 60, FL, stroke=RED, sw=1.5)
f.text(HX - 66, 250, 'A', 14, 'end', 'bold', fill=RED)
f.line(HX + 14, 120, HX + 14, 230, stroke=INK, sw=1.5)                    # rigging hanging to the load
f.rect(HX - 20, 270, 70, 50, fill=BLUE, stroke=INK, r=3)
f.line(HX + 14, 230, HX - 10, 270, stroke=INK, sw=1.5)
f.line(HX + 14, 230, HX + 38, 270, stroke=INK, sw=1.5)
f.line(HX + 70, 230, HX + 70, FL, stroke=BLUE, sw=1.5)
f.text(HX + 76, 310, 'B', 14, 'start', 'bold', fill=BLUE)
f.line(HX + 110, 122, HX + 110, 230, stroke='#BF8D00', sw=1.5)
f.text(HX + 116, 180, 'C = A − B', 13, 'start', 'bold', fill='#BF8D00')
f.rect(HX + 110, 330, 60, FL - 330, fill='#DAD5CF', stroke=INK, r=2)
f.text(HX + 176, 362, 'D', 14, 'start', 'bold')
f.text(HX + 20, 410, 'Enough headroom when C is more than D.', 13, 'middle', 'bold', fill=BLUE)
f.text(360, 434, 'After the Millwright Level 1 Rigging Procedures module.', 11, 'middle', fill=MUTED)
f.save()
