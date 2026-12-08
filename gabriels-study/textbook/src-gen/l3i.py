"""Level 3, Line I figures. Fuel energy contents from NRCan, heats of combustion as stated in 07-i.md. Worked example values."""
from pathlib import Path
import math
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level3/figs')

# I3 fuels, worked example 1
f = Fig('i3-fuels', 'Energy content of natural gas, propane and oil, and hourly use of an 80 kW appliance', 400)
f.text(360, 28, 'Fuel energy content and use at 80 kW input', 19, 'middle', 'bold')
rows = [('natural gas', 37.5, 'MJ/m³', 'm³/h', GOLD), ('propane (liquid)', 25.3, 'MJ/L', 'L/h', BLUE), ('furnace oil', 38.2, 'MJ/L', 'L/h', RED)]
X0 = 200
for i, (n, e, u, q, c) in enumerate(rows):
    y = 80 + i * 90
    f.text(X0 - 12, y + 26, n, 13, 'end', 'bold')
    w = e / 40 * 300
    f.rect(X0, y, w, 40, fill=c, stroke=INK, r=3)
    f.text(X0 + w + 10, y + 26, f'{e} {u}', 13, weight='bold')
    use = 288 / e
    f.text(690, y + 26, f'80 kW: {use:.2f} {q}', 13, 'end', 'bold', fill=RED)
f.text(40, 360, 'Energy contents from Natural Resources Canada. 80 kW x 3.6 = 288 MJ in an hour.', 12, fill=MUTED)
f.text(40, 380, 'Example values. Use the supplier figure for design.', 11, fill=MUTED)
f.save()

# I3 Wobbe, worked examples 2 and 3
n = 101325 / (8.314462618 * 288.15)
HCH4, HC3 = 890.6 * n / 1000, 2219.2 * n / 1000
Mair, MCH4, MC3, MCO2 = 28.965, 16.043, 44.097, 44.01
wob = lambda x: HC3 * x / math.sqrt((MC3 * x + Mair * (1 - x)) / Mair)
Wm = HCH4 / math.sqrt(MCH4 / Mair)
Wb = 0.6 * HCH4 / math.sqrt((0.6 * MCH4 + 0.4 * MCO2) / Mair)
f = Fig('i3-wobbe', 'Wobbe index of propane-air mixes against propane fraction, with methane and biogas', 430)
f.text(360, 28, 'Wobbe index and interchangeability', 19, 'middle', 'bold')
X0, X1, Y0, Y1 = 90, 640, 350, 70
px = lambda x: X0 + x * (X1 - X0)
py = lambda w: Y0 - w / 90 * (Y0 - Y1)
f.line(X0, Y0, X1, Y0, sw=1.5); f.line(X0, Y0, X0, Y1, sw=1.5)
for k in range(0, 11, 2):
    f.line(px(k / 10), Y0, px(k / 10), Y0 + 5); f.text(px(k / 10), Y0 + 20, f'{k * 10}%', 11, 'middle')
for w in range(0, 91, 15):
    f.line(X0 - 5, py(w), X0, py(w)); f.text(X0 - 9, py(w) + 4, f'{w}', 11, 'end')
f.text((X0 + X1) / 2, Y0 + 42, 'propane in the propane-air mix, by volume', 12, 'middle', 'bold')
f.text(30, 60, 'MJ/m³', 12, weight='bold')
pts = [(px(k / 100), py(wob(k / 100))) for k in range(1, 101)]
f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in pts), stroke=BLUE, sw=3)
f.text(px(0.85), py(wob(0.85)) - 14, 'propane-air', 12, 'end', 'bold', fill=BLUE)
f.line(X0, py(Wm), X1, py(Wm), stroke=GOLD, sw=3)
f.text(X0 + 8, py(Wm) - 8, f'methane {Wm:.1f}', 12, weight='bold')
f.line(X0, py(Wb), X1, py(Wb), stroke=GREEN, sw=3, dash='6 4')
f.text(X1, py(Wb) - 8, f'biogas, 60% methane: {Wb:.1f}', 12, 'end', 'bold', fill=GREEN)
f.circle(px(0.62), py(Wm), 7, fill=RED)
f.line(px(0.62), py(Wm), px(0.62), Y0, stroke=RED, dash='4 3')
f.text(px(0.62) + 10, py(Wm) + 30, 'about 62% propane matches methane', 12, weight='bold', fill=RED)
f.text(X0, 415, 'W = HHV / square root of specific gravity, ideal gas at 15°C. Computed values.', 11, fill=MUTED)
f.save()

# I3 oil burner system, worked example 4
f = Fig('i3-oil', 'Oil tank, filter, one-pipe and two-pipe lines, burner pump, blower, nozzle and flow against pressure', 460)
f.text(360, 28, 'Oil burner system and nozzle flow', 19, 'middle', 'bold')
f.rect(40, 230, 130, 120, fill=PANEL, stroke=INK); f.text(105, 295, 'oil tank', 12, 'middle', 'bold')
f.text(105, 366, 'water and sludge settle', 10, 'middle', fill=MUTED)
f.rect(40, 330, 130, 20, fill=LINE, stroke=INK, r=0)
f.line(170, 250, 210, 250, stroke=RED, sw=3)
f.rect(210, 236, 40, 30, fill=TINT, stroke=GOLD); f.text(230, 285, 'filter', 11, 'middle', 'bold')
f.line(250, 250, 330, 250, stroke=RED, sw=3)
f.line(250, 270, 170, 270, stroke=BLUE, sw=2, dash='5 3'); f.text(210, 300, 'return (two-pipe)', 10, 'middle', fill=BLUE)
f.rect(330, 200, 150, 100, fill='#FFFFFF', stroke=INK); f.text(405, 225, 'burner', 12, 'middle', 'bold')
f.circle(370, 260, 20, fill=PANEL); f.text(370, 295, 'pump', 10, 'middle')
f.circle(440, 260, 24, fill=PANEL); f.text(440, 295, 'blower', 10, 'middle')
f.line(480, 250, 540, 250, stroke=INK, sw=6)
f.poly([(540, 244), (552, 250), (540, 256)], fill=GOLD)
f.path('M 552 250 L 600 225 M 552 250 L 600 275 M 552 250 L 600 250', stroke=RED, sw=2)
f.text(560, 215, 'nozzle spray', 11, weight='bold', fill=RED)
f.text(545, 300, 'electrodes and cad cell', 10, 'middle', fill=MUTED)
X0, X1, Y0, Y1 = 90, 340, 160, 60
f.line(X0, Y0, X1, Y0); f.line(X0, Y0, X0, Y1)
pp = lambda p: X0 + (p - 80) / 80 * (X1 - X0)
pq = lambda q: Y0 - (q - 0.6) / 0.4 * (Y0 - Y1)
pts = [(pp(p), pq(0.75 * math.sqrt(p / 100))) for p in range(80, 161, 4)]
f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in pts), stroke=BLUE, sw=3)
for p in (100, 140):
    q = 0.75 * math.sqrt(p / 100)
    f.circle(pp(p), pq(q), 5, fill=GOLD)
    f.text(pp(p) + (8 if p == 100 else -8), pq(q) + (14 if p == 100 else -10), f'{p} psi: {q:.3f} USgph, {q * 3.785 * 38.2 / 3.6:.1f} kW', 11, 'start' if p == 100 else 'end', 'bold')
f.text(X0, Y0 + 16, '80 psi', 10); f.text(X1, Y0 + 16, '160 psi', 10, 'end')
f.text(X0 - 6, Y1 + 4, 'flow', 10, 'end')
f.rect(40, 380, 640, 60, fill=TINT, stroke=GOLD)
f.text(56, 402, 'Nozzle flow rises with the square root of pump pressure: 0.75 USgph x square root of 1.4 = 0.887 USgph.', 12, weight='bold')
f.text(56, 424, 'Fire at the nozzle and pressure the manufacturer gives. Example values from worked example 4.', 11, fill=MUTED)
f.save()

# I3 dual-fuel burner
f = Fig('i3-dualfuel', 'Dual-fuel burner with separate gas train and oil system, interlocked changeover and flame safeguard', 430)
f.text(360, 28, 'Dual-fuel burner: one fuel at a time', 19, 'middle', 'bold')
f.text(40, 90, 'gas', 13, weight='bold', fill=GOLD)
f.line(80, 85, 470, 85, stroke=GOLD, sw=5)
for x, lab in ((120, 'manual shutoff'), (210, 'regulator'), (300, 'safety shutoff 1'), (390, 'safety shutoff 2')):
    f.rect(x - 22, 70, 44, 30, fill='#FFFFFF', stroke=INK); f.text(x, 125, lab, 10, 'middle')
f.text(40, 200, 'oil', 13, weight='bold', fill=RED)
f.line(80, 195, 470, 195, stroke=RED, sw=4)
for x, lab in ((120, 'tank shutoff'), (210, 'filter'), (300, 'pump'), (390, 'oil safety valve')):
    f.rect(x - 22, 180, 44, 30, fill='#FFFFFF', stroke=INK); f.text(x, 235, lab, 10, 'middle')
f.rect(470, 60, 200, 170, fill=PANEL, stroke=INK); f.text(570, 90, 'dual-fuel burner', 13, 'middle', 'bold')
f.text(570, 115, 'air setting for each fuel', 11, 'middle', fill=MUTED)
f.circle(570, 160, 26, fill=TINT); f.text(570, 165, 'flame', 11, 'middle', 'bold')
f.rect(60, 270, 250, 70, fill=TINT, stroke=GOLD); f.text(185, 295, 'fuel selector and interlock', 12, 'middle', 'bold')
f.text(185, 315, 'only one fuel valve set can open', 11, 'middle'); f.text(185, 330, 'purge before the other fuel lights', 11, 'middle')
f.rect(400, 270, 270, 70, fill='#FFFFFF', stroke=INK); f.text(535, 295, 'flame safeguard', 12, 'middle', 'bold')
f.text(535, 315, 'proves the flame on the fuel firing', 11, 'middle'); f.text(535, 330, 'closes the safety valves on failure', 11, 'middle')
f.line(535, 270, 570, 186, stroke=MUTED, dash='4 3')
f.text(40, 380, 'Gas side to CSA B149.1 (BC edition and variations), oil side to CSA B139, appliance certified for both fuels.', 11, fill=MUTED)
f.text(40, 398, 'Check combustion on each fuel at commissioning with an analyzer.', 11, fill=MUTED)
f.save()
print('ok')
