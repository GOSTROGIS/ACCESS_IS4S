"""Level 4, Line J figures. Values are the worked examples in 05-j.md."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level4/figs')


def box(f, x, y, w, h, t, sub=None, fill=PANEL, stroke=INK):
    f.rect(x, y, w, h, fill=fill, stroke=stroke, r=4)
    f.text(x + w / 2, y + h / 2 + (0 if sub else 5), t, 11, 'middle', 'bold')
    if sub:
        f.text(x + w / 2, y + h / 2 + 16, sub, 9, 'middle', fill=MUTED)


# 2 psig system
f = Fig('j3-2psi', 'A 2 psig gas system with a line regulator and low pressure branches', 420)
f.text(360, 28, '2 psig system (worked example 1)', 19, 'middle', 'bold')
box(f, 30, 160, 100, 60, 'meter', '2 psig')
f.line(130, 190, 330, 190, stroke=RED, sw=6)
f.text(230, 180, '1/2 in steel, 50 ft, 1 psi drop', 11, 'middle', 'bold', fill=RED)
f.text(230, 210, '355 ft³/h at 2 psig', 10, 'middle')
box(f, 330, 165, 90, 50, 'line regulator', 'out 8 in. w.c.', fill=GOLD)
f.rect(360, 140, 30, 22, fill=LINE, stroke=INK, r=2)
f.text(375, 132, 'vent limiter', 9, 'middle')
f.line(420, 190, 470, 190, stroke=BLUE, sw=5)
f.line(470, 70, 470, 350, stroke=BLUE, sw=5)
apps = [('furnace', '100'), ('boiler', '150'), ('range', '65'), ('water heater', '40')]
for i, (n, q) in enumerate(apps):
    y = 70 + i * 93
    f.line(470, y, 560, y, stroke=BLUE, sw=3)
    box(f, 560, y - 22, 130, 44, n, q + ' ft³/h')
f.text(500, 400, 'low pressure branches, sized from the regulator outlet', 10, 'middle', fill=BLUE)
f.rect(30, 260, 380, 110, fill=TINT, stroke=GOLD, r=4)
f.text(45, 285, 'Same run at low pressure (0.5 in. w.c. drop, 50 ft):', 11, 'start', 'bold')
f.text(45, 307, '1 in carries 284, so 1-1/4 in (583) is needed.', 11)
f.text(45, 329, 'At 2 psig, 1/2 in carries 665 ft³/h.', 11, 'start', 'bold', fill=RED)
f.text(45, 355, 'IFGC high pressure formula, natural gas. B149.1 tables in Canada.', 9, fill=MUTED)
f.save()

# combustion air enclosure
f = Fig('j6-air', 'Appliance enclosure with two outdoor air openings', 420)
f.text(360, 28, 'Two outdoor air openings (worked example 2)', 19, 'middle', 'bold')
f.rect(150, 60, 420, 320, fill='#FFFFFF', stroke=INK, r=0)
f.text(360, 80, 'enclosure', 11, 'middle', fill=MUTED)
box(f, 230, 220, 110, 150, 'boiler', '150 MBH')
box(f, 380, 260, 80, 110, 'water heater', '50 MBH')
for y, lab in [(70, 'top opening'), (330, 'bottom opening')]:
    f.rect(140, y, 20, 40, fill=BLUE, stroke=INK, r=0)
    f.line(40, y + 20, 140, y + 20, stroke=BLUE, sw=3, arrow=True)
    f.text(40, y + 10, lab, 10, 'start', fill=BLUE)
f.text(40, 140, 'outdoors', 12, 'start', 'bold')
f.rect(590, 150, 120, 120, fill=TINT, stroke=GOLD, r=4)
f.text(650, 175, '200 000 ÷ 4000', 11, 'middle', 'bold')
f.text(650, 195, '= 50 in² free', 11, 'middle')
f.text(650, 220, '÷ 0.75 metal', 11, 'middle', 'bold')
f.text(650, 240, '= 66.7 in² gross', 11, 'middle')
f.text(40, 200, 'each within 12 in', 10, 'start')
f.text(40, 215, 'of top or bottom', 10, 'start')
f.text(360, 408, 'US fuel gas code method shown for illustration. Use the B149.1 method in Canada.', 10, 'middle', fill=MUTED)
f.save()

# barometric damper
f = Fig('j8-barometric', 'Double acting barometric damper on a bull head tee', 420)
f.text(360, 28, 'Double acting barometric damper', 19, 'middle', 'bold')
box(f, 60, 250, 140, 120, 'appliance', '')
f.rect(115, 150, 30, 100, fill=LINE, stroke=INK, r=0)
f.rect(115, 120, 300, 30, fill=LINE, stroke=INK, r=0)
f.rect(415, 60, 30, 320, fill=LINE, stroke=INK, r=0)
f.text(430, 50, 'vent / chimney', 10, 'middle')
f.circle(300, 135, 22, fill=GOLD, stroke=INK)
f.text(270, 95, 'damper on bull head tee', 10, 'end', 'bold')
f.line(300, 157, 300, 195, stroke=INK, sw=1)
f.text(300, 210, 'face plumb, bearings level', 10, 'middle')
f.line(255, 135, 285, 135, stroke=BLUE, sw=2, arrow=True)
f.text(250, 113, 'opens in: admits room air', 10, 'end', fill=BLUE)
f.line(320, 128, 350, 105, stroke=RED, sw=2, arrow=True)
f.text(355, 92, 'opens out: spills', 10, 'start', fill=RED)
f.circle(160, 165, 6, fill=RED, stroke=INK)
f.text(170, 185, 'draft gauge at outlet', 10, 'start')
f.rect(330, 160, 26, 14, fill=RED, stroke=INK, r=2)
f.text(360, 172, 'spill switch', 10, 'start')
f.rect(470, 200, 230, 150, fill=TINT, stroke=GOLD, r=4)
for i, t in enumerate(['Commissioning (Field Controls):', 'run burner 10 min first', 'read draft at appliance outlet', 'rule of thumb 0.01 to 0.03 in. w.c.', 'adjust with chain washers only', 'check CO2 and CO with analyzer']):
    f.text(485, 225 + i * 22, t, 11, 'start', 'bold' if i == 0 else None)
f.save()

# vaporization
f = Fig('j10-vaporization', 'Propane tank vaporization estimate by fill level', 420)
f.text(360, 28, '500 gal tank vaporization, LB White rule of thumb (D x L x K)', 17, 'middle', 'bold')
X0, Y0, H = 110, 360, 280
K = [(10, 45), (20, 60), (30, 70), (40, 80), (50, 90), (60, 100)]
mx = 37 * 119 * 100
for i, (p, k) in enumerate(K):
    v = 37 * 119 * k
    h = v / mx * H
    x = X0 + i * 90
    f.rect(x, Y0 - h, 60, h, fill=BLUE if p != 20 else RED, stroke=INK, r=0)
    f.text(x + 30, Y0 - h - 8, '%d' % round(v / 1000), 11, 'middle', 'bold')
    f.text(x + 30, Y0 + 18, '%d%%' % p, 11, 'middle')
yL = Y0 - 170000 / mx * H
f.line(X0 - 10, yL, X0 + 540, yL, stroke=GOLD, sw=2, dash='6 4')
f.text(X0 + 545, yL + 4, 'load 170', 11, 'start', 'bold')
y10 = Y0 - 132090 / mx * H
f.line(X0 + 80, y10, X0 + 160, y10, stroke=INK, sw=4)
f.text(X0, 95, 'black line: -10 °F at 20% full = 132', 11, 'start', 'bold')
f.text(60, 70, 'MBH', 11, 'middle')
f.text(360, 400, 'fill level, % of tank. Values at 0 °F in thousands of Btu/h. Rule of thumb, size with the supplier.', 10, 'middle', fill=MUTED)
f.save()
fig.sheet(['j3-2psi', 'j6-air', 'j8-barometric', 'j10-vaporization'], '/tmp/l4j.png', 2)
