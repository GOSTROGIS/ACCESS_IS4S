"""Level 3, Line H figures. Refrigerant properties computed with CoolProp. Values are the worked examples in 06-h.md."""
from pathlib import Path
import math
import fig
from fig import *
import CoolProp.CoolProp as CP

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level3/figs')

# H2 piping practice and velocities, worked examples 1 and 2
f = Fig('h2-piping', 'Suction line slope, riser traps, insulation, supports and recommended velocities', 480)
f.text(360, 28, 'Refrigerant piping practice', 19, 'middle', 'bold')
f.rect(40, 300, 150, 80, fill='#FFFFFF', stroke=INK); f.text(115, 345, 'evaporator', 12, 'middle', 'bold')
f.rect(560, 70, 120, 80, fill=PANEL, stroke=INK); f.text(620, 115, 'compressor', 12, 'middle', 'bold')
f.text(620, 168, 'above the evaporator', 10, 'middle', fill=MUTED)
f.path('M 190 340 L 300 340 L 300 362 Q 300 378 316 378 Q 332 378 332 362 L 332 260 Q 332 244 348 244 Q 364 244 368 260 L 368 270 Q 368 286 384 286 Q 400 286 400 270 L 400 100 L 560 112', stroke=BLUE, sw=6)
f.text(210, 395, 'P-trap at the base of the suction riser', 11, weight='bold', fill=BLUE)
f.text(412, 276, 'another trap about every 6 m', 11, weight='bold', fill=BLUE)
f.text(412, 290, 'of rise (common maker advice)', 11, fill=BLUE)
f.text(552, 86, 'slope down toward the compressor', 11, 'end', 'bold')
f.text(552, 136, 'about 6 mm per 3 m (one maker)', 11, 'end', fill=MUTED)
f.text(385, 160, 'riser sized for oil return', 11, 'end', 'bold')
f.text(385, 174, 'at minimum load', 11, 'end', fill=MUTED)
f.text(385, 200, 'insulated, on cushioned', 11, 'end', fill=MUTED)
f.text(385, 214, 'supports', 11, 'end', fill=MUTED)
for (x, y) in ((400, 170), (480, 106)):
    f.rect(x - 10, y - 10, 20, 20, fill=TINT, stroke=GOLD, r=10)
f.rect(40, 420, 640, 50, fill=TINT, stroke=GOLD)
f.text(56, 440, 'ASHRAE: suction 4.5 to 20 m/s, discharge 10 to 18 m/s, liquid with solenoid below 1.5 m/s', 12, weight='bold')
f.text(56, 459, 'Worked examples: 7/8 in. suction 5.66 m/s full load, 2.83 m/s at 50%, 3/8 in. liquid 1.21 m/s', 12, fill=RED, weight='bold')
f.save()

# H2 vacuum decay, illustrative
f = Fig('h2-evacuation', 'Vacuum decay test curves for tight, wet and leaking systems, illustrative', 420)
f.text(360, 28, 'Vacuum decay test (illustrative curves)', 19, 'middle', 'bold')
X0, X1, Y0, Y1 = 90, 640, 350, 70
px = lambda t: X0 + t / 20 * (X1 - X0)
py = lambda m: Y0 - m / 3000 * (Y0 - Y1)
f.line(X0, Y0, X1, Y0, sw=1.5); f.line(X0, Y0, X0, Y1, sw=1.5)
for t in range(0, 21, 5):
    f.line(px(t), Y0, px(t), Y0 + 5); f.text(px(t), Y0 + 20, f'{t}', 11, 'middle')
for m in range(0, 3001, 500):
    f.line(X0 - 5, py(m), X0, py(m)); f.text(X0 - 9, py(m) + 4, f'{m}', 11, 'end')
f.text((X0 + X1) / 2, Y0 + 42, 'minutes after the pump is isolated', 12, 'middle', 'bold')
f.text(30, 60, 'microns', 12, weight='bold')
f.line(X0, py(500), X1, py(500), stroke=GREEN, sw=1.5, dash='6 4')
f.text(X1, py(500) - 6, '500 microns = 67 Pa (a common maker target)', 11, 'end', fill=GREEN)
curves = [(lambda t: 450 + 80 * (1 - math.exp(-t / 3)), GREEN, 'tight and dry: holds'),
          (lambda t: 450 + 1200 * (1 - math.exp(-t / 4)), BLUE, 'wet: rises, then levels off'),
          (lambda t: 450 + 140 * t, RED, 'leak: keeps rising')]
for i, (fn, c, lab) in enumerate(curves):
    pts = [(px(t / 2), py(min(fn(t / 2), 3000))) for t in range(0, 41)]
    f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in pts), stroke=c, sw=3)
    f.text(X1 - 10, (py(fn(18)) if fn(18) < 3000 else Y1) + (14 if i == 0 else -8), lab, 12, 'end', 'bold', fill=c)
f.text(X0, 405, 'Shapes only, not data. The maker sets the target and the allowed rise.', 11, fill=MUTED)
f.save()

# H2 glide, worked example 4
mass = {'R32': .23, 'R125': .25, 'R134A': .52}
M = {k: CP.PropsSI('M', k) for k in mass}
n = {k: mass[k] / M[k] for k in mass}; s = sum(n.values())
fl = 'HEOS::' + '&'.join(f'{k}[{n[k] / s}]' for k in n)
P = 450e3 + 101325
Tb = CP.PropsSI('T', 'P', P, 'Q', 0, fl) - 273.15; Td = CP.PropsSI('T', 'P', P, 'Q', 1, fl) - 273.15
f = Fig('h2-glide', 'Temperature along an evaporator for R-407C with glide and near-azeotropic R-410A', 430)
f.text(360, 28, 'Temperature glide in the evaporator', 19, 'middle', 'bold')
X0, X1, Y0, Y1 = 90, 600, 350, 70
px = lambda q: X0 + q * (X1 - X0)
py = lambda T: Y0 - (T + 4) / 18 * (Y0 - Y1)
f.line(X0, Y0, X1 + 60, Y0, sw=1.5); f.line(X0, Y0, X0, Y1, sw=1.5)
for T in range(-4, 15, 2):
    f.line(X0 - 5, py(T), X0, py(T)); f.text(X0 - 9, py(T) + 4, f'{T}', 11, 'end')
f.text(30, 60, '°C', 12, weight='bold')
f.text(px(0), Y0 + 20, 'inlet', 11, 'middle'); f.text(px(1), Y0 + 20, 'all vapour', 11, 'middle'); f.text(px(1) + 50, Y0 + 20, 'bulb', 11, 'middle')
f.text((X0 + X1) / 2, Y0 + 42, 'along the evaporator', 12, 'middle', 'bold')
pts = [(px(q / 20), py(Tb + (Td - Tb) * q / 20)) for q in range(21)]
f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in pts) + f' L {px(1) + 50:.1f} {py(12):.1f}', stroke=RED, sw=3)
f.text(px(0.3), py(Tb + (Td - Tb) * 0.3) + 22, f'R-407C at 450 kPa(g): bubble {Tb:.1f}°C to dew {Td:.1f}°C, glide {Td - Tb:.1f} K', 12, weight='bold', fill=RED)
f.line(px(0), py(7.2), px(1), py(7.3), stroke=BLUE, sw=3)
f.text(px(0.02), py(7.3) - 10, 'R-410A: about 0.1 K glide (at 900 kPa(g), its own temperature)', 12, weight='bold', fill=BLUE)
f.circle(px(1) + 50, py(12), 6, fill=GOLD)
f.arrow(px(1) + 30, py(Td), px(1) + 30, py(12) + 4, stroke=INK)
f.text(px(1) + 20, py(13.6), 'superheat', 11, 'end', 'bold')
f.text(px(1) + 20, py(13.6) + 14, f'12.0 - {Td:.1f} = {12 - Td:.1f} K', 11, 'end')
f.line(px(1), py(Td), px(1) + 40, py(Td), stroke=MUTED, dash='4 3')
f.text(X0, 412, 'Measure superheat from the dew point and subcooling from the bubble point. Computed with CoolProp. Example values.', 11, fill=MUTED)
f.save()

# H3 control wiring, worked example 5
f = Fig('h3-wiring', 'Thermostat, sensors, transformer and control cable with voltage drop', 440)
f.text(360, 28, 'Control field wiring and voltage drop', 19, 'middle', 'bold')
f.rect(40, 70, 150, 110, fill='#FFFFFF', stroke=INK); f.text(115, 100, 'thermostat or', 12, 'middle', 'bold'); f.text(115, 116, 'controller', 12, 'middle', 'bold')
f.text(115, 145, 'inside wall, away from', 10, 'middle', fill=MUTED); f.text(115, 159, 'sun, supply air, doors', 10, 'middle', fill=MUTED)
f.rect(500, 70, 180, 230, fill=PANEL, stroke=INK); f.text(590, 92, 'air handler', 13, 'middle', 'bold')
f.rect(520, 110, 140, 40, fill=TINT, stroke=GOLD); f.text(590, 135, '24 V transformer', 11, 'middle', 'bold')
f.rect(520, 165, 140, 40, fill='#FFFFFF', stroke=INK); f.text(590, 190, 'control board', 11, 'middle', 'bold')
f.circle(590, 245, 12, fill=GOLD); f.text(590, 280, 'bonnet sensor', 11, 'middle', 'bold'); f.text(590, 294, 'supply plenum', 10, 'middle', fill=MUTED)
for i, c in enumerate((RED, '#FFFFFF', GREEN, BLUE, GOLD)):
    y = 110 + i * 10
    f.line(190, y, 520, 175 + i * 6, stroke=c if c != '#FFFFFF' else MUTED, sw=2)
f.text(355, 118, '18/8 thermostat cable, 30 m', 12, 'middle', 'bold')
f.circle(115, 260, 14, fill=BLUE); f.text(115, 295, 'room sensor', 11, 'middle', 'bold')
f.line(115, 246, 115, 180, stroke=MUTED, dash='4 3')
f.rect(270, 230, 120, 60, fill='#FFFFFF', stroke=INK); f.text(330, 255, 'outdoor air', 11, 'middle', 'bold'); f.text(330, 270, 'sensor', 11, 'middle', 'bold')
f.text(330, 308, 'north side, out of the sun,', 10, 'middle', fill=MUTED); f.text(330, 321, 'away from exhausts, above snow', 10, 'middle', fill=MUTED)
f.line(270, 260, 190, 150, stroke=MUTED, dash='4 3')
f.rect(40, 350, 640, 70, fill=TINT, stroke=GOLD)
R = 2 * 30 / 1000 * 20.9
f.text(56, 372, f'Round trip 2 x 30 m = 60 m of 18 AWG at 20.9 ohms per km = {R:.2f} ohms', 12, weight='bold')
f.text(56, 392, f'At 1.0 A: drop {R:.2f} V, {R / 24 * 100:.1f}% of 24 V. Long runs starve relay coils.', 12, weight='bold', fill=RED)
f.text(56, 410, 'Example values from worked example 5.', 11, fill=MUTED)
f.save()

# H3 outdoor reset, worked example 6
f = Fig('h3-reset', 'Outdoor reset curve from 70 C at minus 7 C to 30 C at 18 C outdoors', 420)
f.text(360, 28, 'Outdoor reset curve', 19, 'middle', 'bold')
X0, X1, Y0, Y1 = 100, 640, 340, 70
px = lambda T: X0 + (T + 15) / 40 * (X1 - X0)
py = lambda T: Y0 - (T - 20) / 60 * (Y0 - Y1)
f.line(X0, Y0, X1, Y0, sw=1.5); f.line(X0, Y0, X0, Y1, sw=1.5)
for T in range(-15, 26, 5):
    f.line(px(T), Y0, px(T), Y0 + 5); f.text(px(T), Y0 + 20, f'{T}', 11, 'middle')
for T in range(20, 81, 10):
    f.line(X0 - 5, py(T), X0, py(T)); f.text(X0 - 9, py(T) + 4, f'{T}', 11, 'end')
f.text((X0 + X1) / 2, Y0 + 42, 'outdoor temperature, °C', 12, 'middle', 'bold')
f.text(30, 60, 'supply, °C', 12, weight='bold')
f.line(px(-15), py(70), px(-7), py(70), stroke=RED, sw=3)
f.line(px(-7), py(70), px(18), py(30), stroke=RED, sw=4)
f.line(px(18), py(30), px(25), py(30), stroke=RED, sw=3)
s5 = 30 + 40 / 25 * 13
f.line(px(5), Y0, px(5), py(s5), stroke=BLUE, dash='5 4'); f.line(X0, py(s5), px(5), py(s5), stroke=BLUE, dash='5 4')
f.circle(px(5), py(s5), 7, fill=GOLD)
f.text(px(5) + 12, py(s5) - 8, f'5°C outdoors: {s5:.1f}°C supply', 13, weight='bold', fill=BLUE)
f.circle(px(-7), py(70), 6, fill=RED); f.text(px(-7) + 10, py(70) - 10, 'design: 70°C at -7°C', 12, weight='bold')
f.circle(px(18), py(30), 6, fill=RED); f.text(px(18) + 10, py(30) + 24, '30°C at 18°C', 12, 'middle', 'bold')
f.text(X0, 405, 'Slope 40 K over 25 K = 1.6 K per K. Example values. The designer sets the curve.', 11, fill=MUTED)
f.save()
print('ok')
