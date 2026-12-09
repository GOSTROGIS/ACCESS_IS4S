"""Level 1, B7 rigging hardware: line pulls with friction in a 4 part tackle (module worked example,
5% per bronze bushed sheave), U-bolt clip orientation, and shouldered eyebolt capacity by angle
(from the module's table, 1/2 in row). After the Millwright Level 1 Rigging Procedures module."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('b7-hardware', 'Line pull with friction, U-bolt clips, eyebolt angles', 470)
f.text(360, 26, 'Blocks, clips and eyebolts', 19, 'middle', 'bold')

# panel 1: tackle. fixed block 2 sheaves, travelling block 2 sheaves, 4 parts, dead end on fixed becket
FX, FY, TY = 60, 70, 300
f.rect(FX, FY - 20, 150, 16, fill=MUTED, stroke=INK, r=2)          # beam
f.rect(FX + 20, FY, 110, 34, fill='#CFC8C1', stroke=INK, r=6)      # fixed block
f.rect(FX + 20, TY - 34, 110, 34, fill='#CFC8C1', stroke=INK, r=6)  # travelling block
f.rect(FX + 35, TY + 6, 80, 36, fill=BLUE, stroke=BLUE, r=3)
f.text(FX + 75, TY + 29, '10,000 lb', 12, 'middle', 'bold', fill='#FFFFFF')
xs = [FX + 30, FX + 60, FX + 90, FX + 120]
pulls = ['2,500', '2,625', '2,756', '2,894']
for x, p in zip(xs, pulls):
    f.line(x, FY + 34, x, TY - 34, stroke=INK, sw=2.5)
f.line(FX + 140, FY + 17, FX + 175, FY + 17, stroke=RED, sw=2.5)
f.line(FX + 175, FY + 17, FX + 175, TY - 40, stroke=RED, sw=2.5)
for i, (x, p) in enumerate(zip(xs, pulls)):
    f.text(x + 4, FY + 70 + i * 40, p, 11, 'start', 'bold', fill=BLUE)
f.text(FX + 181, TY - 50, 'lead line', 12, 'start', 'bold', fill=RED)
f.text(FX + 181, TY - 34, '3,039 lb', 13, 'start', 'bold', fill=RED)
f.text(FX + 30, FY + 48, 'becket', 10, 'middle', fill=MUTED)
f.text(FX + 110, 370, '4 parts, 5% per sheave', 13, 'middle', 'bold')
f.text(FX + 110, 388, '2,500 x 1.05 x 1.05 x 1.05 x 1.05', 12, 'middle', fill=MUTED)

# panel 2: U-bolt clips on an eye
X0, Y0 = 330, 120
f.circle(X0, Y0, 26, fill='none', stroke=MUTED, sw=6)               # thimble eye
f.line(X0 + 24, Y0 - 10, X0 + 330, Y0 - 10, stroke=INK, sw=5)       # live end
f.line(X0 + 24, Y0 + 10, X0 + 170, Y0 + 10, stroke=INK, sw=5)       # dead end
f.text(X0 + 335, Y0 - 6, 'live end', 12, 'start', 'bold')
f.text(X0 + 175, Y0 + 32, 'dead end', 12, 'start', 'bold', fill=MUTED)
for cx in (X0 + 60, X0 + 105, X0 + 150):
    f.rect(cx - 10, Y0 - 22, 20, 14, fill=BLUE, stroke=BLUE, r=2)    # saddle on live end
    f.poly([(cx - 8, Y0 - 8), (cx - 8, Y0 + 18), (cx, Y0 + 24), (cx + 8, Y0 + 18), (cx + 8, Y0 - 8)], fill='none', stroke=RED, sw=3)
f.text(X0 + 105, Y0 - 34, 'saddle on the live end', 12, 'middle', 'bold', fill=BLUE)
f.text(X0 + 105, Y0 + 50, 'U-bolt on the dead end', 12, 'middle', 'bold', fill=RED)
f.text(X0 + 160, Y0 + 80, 'Never saddle a dead horse.', 14, 'middle', 'bold')
f.text(X0 + 160, Y0 + 98, '1/2 in rope: 3 clips, 9 in turn back, 65 ft lb, re-torque after loading', 11, 'middle', fill=MUTED)

# panel 3: eyebolt capacity by angle, 1/2 in shouldered eyebolt
EX, EY = 330, 290
f.text(EX, EY - 18, 'Shouldered eyebolt, 1/2 in (module table)', 13, 'start', 'bold')
rows = [('vertical', 2200), ('75 deg', 1210), ('60 deg', 770), ('45 deg', 550)]
for i, (a, v) in enumerate(rows):
    y = EY + i * 30
    f.text(EX, y + 15, a, 12, 'start')
    f.rect(EX + 70, y, v * 0.11, 20, fill=BLUE if i == 0 else '#BF8D00' if i < 3 else RED, stroke='none', r=2)
    f.text(EX + 76 + v * 0.11, y + 15, f'{v:,} lb', 12, 'start', 'bold')
f.text(EX, EY + 132, 'Flatter than 45 degrees: not recommended.', 12, 'start', 'bold', fill=RED)
f.text(360, 462, 'Friction losses and clip and eyebolt values from the Millwright Level 1 Rigging Procedures module. Follow the maker’s ratings.', 11, 'middle', fill=MUTED)
f.save()
