"""Level 3, Line J figures. Values are the worked examples in 08-j.md."""
from pathlib import Path
import math
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level3/figs')
PALE = '#9fc4ff'


def flame(f, x, base, h, w, outer, inner=None, ih=0, tips=None):
    f.path(f'M {x - w} {base} Q {x - w} {base - h * 0.6} {x} {base - h} Q {x + w} {base - h * 0.6} {x + w} {base} Z', stroke=outer, sw=2, fill=outer)
    if inner:
        f.path(f'M {x - w * 0.55} {base} L {x} {base - ih} L {x + w * 0.55} {base} Z', stroke=inner, sw=1.5, fill=inner)
    if tips:
        f.path(f'M {x - w * 0.4} {base - h * 0.75} Q {x} {base - h * 1.1} {x + w * 0.4} {base - h * 0.75} Z', stroke=tips, sw=1, fill=tips)


# J1 flames
f = Fig('j1-flames', 'Aerated, non-aerated, oxidizing, neutral and carbonizing flames and impingement', 400)
f.text(360, 28, 'Flame characteristics', 19, 'middle', 'bold')
items = [(80, 'aerated (Bunsen)', 'blue inner cone', lambda x: flame(f, x, 250, 120, 26, PALE, BLUE, 55)),
         (200, 'non-aerated', 'yellow, luminous', lambda x: flame(f, x, 250, 150, 26, GOLD)),
         (320, 'oxidizing', 'short, sharp, too much air', lambda x: flame(f, x, 250, 75, 22, PALE, BLUE, 40)),
         (440, 'neutral', 'right amount of air', lambda x: flame(f, x, 250, 110, 24, PALE, BLUE, 50)),
         (560, 'carbonizing', 'long, lazy, yellow tips', lambda x: flame(f, x, 250, 160, 28, PALE, BLUE, 45, GOLD))]
for x, n, d, fn in items:
    f.rect(x - 34, 250, 68, 14, fill=PANEL, stroke=INK, r=2)
    fn(x)
    f.text(x, 290, n, 12, 'middle', 'bold'); f.text(x, 307, d, 10, 'middle', fill=MUTED)
f.rect(640, 120, 50, 16, fill=LINE, stroke=INK, r=0)
flame(f, 665, 250, 110, 22, PALE, BLUE, 50, GOLD)
f.text(665, 290, 'impingement', 12, 'middle', 'bold'); f.text(665, 307, 'chilled: CO, soot', 10, 'middle', fill=RED)
f.text(40, 350, 'Primary air is mixed in before the flame, secondary air reaches the flame from around it.', 12, fill=MUTED)
f.text(40, 370, 'Carbonizing and impinging flames make carbon monoxide. Check every burner with a combustion analyzer.', 12, fill=RED, weight='bold')
f.save()

# J1 atmospheric burner
f = Fig('j1-atmospheric', 'Inspirating atmospheric burner with orifice, air shutter, venturi, head and ports', 360)
f.text(360, 28, 'Atmospheric inspirating burner', 19, 'middle', 'bold')
f.line(40, 200, 110, 200, stroke=GOLD, sw=8); f.text(60, 185, 'gas', 12, 'middle', 'bold', fill=GOLD)
f.rect(110, 190, 26, 20, fill='#b87333', stroke=INK, r=2); f.text(100, 225, 'orifice (spud)', 11, 'end', 'bold')
f.path('M 150 170 L 230 190 L 330 190 L 520 160 L 520 240 L 330 210 L 230 210 L 150 230 Z', stroke=INK, sw=2, fill=PANEL)
f.text(205, 150, 'air shutter', 11, 'start', 'bold')
for y in (175, 225):
    f.arrow(150, y + (-25 if y < 200 else 25), 168, y, stroke=BLUE)
f.text(150, 140, 'primary air', 11, 'middle', fill=BLUE); f.text(150, 275, 'primary air', 11, 'middle', fill=BLUE)
f.text(280, 182, 'throat', 11, 'middle', 'bold'); f.text(280, 230, 'fast, low pressure', 10, 'middle', fill=MUTED)
f.text(420, 240, 'mixing tube: slows, pressure recovers', 10, 'middle', fill=MUTED)
f.rect(520, 150, 150, 100, fill='#FFFFFF', stroke=INK); f.text(595, 265, 'burner head', 11, 'middle', 'bold')
for x in range(540, 661, 24):
    f.rect(x - 4, 146, 8, 6, fill=INK, stroke=INK, r=0)
    flame(f, x, 146, 40, 9, PALE, BLUE, 18)
f.text(595, 95, 'ports and flames', 11, 'middle', 'bold')
f.arrow(700, 150, 676, 128, stroke=BLUE); f.text(700, 170, 'secondary air', 10, 'end', fill=BLUE)
f.text(40, 310, 'The fast gas jet lowers the pressure in the throat and entrains primary air (Bernoulli).', 11, fill=MUTED)
f.text(40, 328, 'The input is set by the orifice size and the manifold pressure.', 11, fill=MUTED)
f.save()

# J1 orifice
f = Fig('j1-orifice', 'Plug, cap and adjustable orifices and how flow depends on diameter, pressure and specific gravity', 420)
f.text(360, 28, 'Burner orifices', 19, 'middle', 'bold')
for i, (n, d) in enumerate((('plug', 'fixed drilled hole'), ('cap', 'drilled cap on a spud'), ('adjustable', 'needle changes opening'))):
    x = 110 + i * 170
    f.rect(x - 40, 70, 80, 40, fill='#b87333', stroke=INK)
    if n == 'adjustable':
        f.poly([(x - 4, 90), (x + 30, 86), (x + 30, 94)], fill=MUTED)
    f.circle(x - 40 + 4, 90, 3, fill=INK)
    f.text(x, 130, n, 12, 'middle', 'bold'); f.text(x, 146, d, 10, 'middle', fill=MUTED)
f.rect(40, 175, 640, 110, fill=TINT, stroke=GOLD)
f.text(56, 200, 'Q = Cd x A x square root of (2 x pressure / density)', 13, weight='bold')
f.text(56, 222, 'Flow rises with the diameter squared and with the square root of the pressure,', 12)
f.text(56, 240, 'and falls with the square root of the specific gravity.', 12)
f.text(56, 266, '#50 drill (1.778 mm) at 3.5 in. w.c. natural gas, Cd 0.80: 0.348 m³/h = 3.63 kW', 12, weight='bold', fill=RED)
f.rect(40, 300, 640, 80, fill='#FFFFFF', stroke=LINE)
f.text(56, 324, 'Same 3.63 kW on propane at 10 in. w.c., SG 1.52, 93.86 MJ/m³:', 12, weight='bold')
f.text(56, 344, 'orifice about 1.09 mm (0.043 in), close to a #57 drill (0.0430 in)', 12, weight='bold', fill=BLUE)
f.text(56, 366, 'Example values. Size from the manufacturer or the code tables, never enlarge past the rating plate.', 11, fill=MUTED)
f.save()

# J2 sequence
f = Fig('j2-sequence', 'Flame safeguard sequence of operation and flame detector types', 400)
f.text(360, 28, 'Flame safeguard sequence', 19, 'middle', 'bold')
steps = [('call for heat', 'safeties checked'), ('prepurge', 'fan runs, air proven'), ('trial for ignition', 'igniter on, gas opens'),
         ('flame proving', 'proven or lockout'), ('run', 'flame supervised'), ('postpurge', 'gas closed, fan runs')]
for i, (n, d) in enumerate(steps):
    x = 30 + i * 112
    f.rect(x, 70, 100, 70, fill=TINT if i in (2, 3) else '#FFFFFF', stroke=GOLD if i in (2, 3) else INK)
    f.text(x + 50, 98, n, 11, 'middle', 'bold'); f.text(x + 50, 118, d, 9, 'middle', fill=MUTED)
    if i < 5:
        f.arrow(x + 100, 105, x + 112, 105)
f.text(360, 170, 'Flame detectors', 14, 'middle', 'bold')
dets = [('thermocouple', 'millivolts hold the pilot safety magnet'), ('thermopile', 'many thermocouples, runs a millivolt valve'),
        ('flame rod', 'flame rectification, DC microamps'), ('UV or IR scanner', 'sees the flame radiation, larger burners')]
for i, (n, d) in enumerate(dets):
    y = 195 + i * 38
    f.rect(60, y, 600, 32, fill=PANEL, stroke=LINE)
    f.text(76, y + 21, n, 12, weight='bold'); f.text(240, y + 21, d, 12)
f.text(40, 370, 'Ignition: standing or intermittent pilot, direct spark (DSI) or hot surface (HSI). Timings come from the control maker.', 11, fill=MUTED)
f.save()

# J4 valve train
f = Fig('j4-train', 'Gas valve train for an appliance of 120 kW or less and the regulator elements', 440)
f.text(360, 28, 'Valve train for 120 kW (400 MBH) or less', 19, 'middle', 'bold')
f.line(30, 120, 690, 120, stroke=GOLD, sw=6)
comps = [(70, 'A-cock', 'manual shutoff'), (160, 'drip leg', ''), (260, 'regulator', 'holds pressure'),
         (370, 'safety', 'shutoff 1'), (460, 'safety', 'shutoff 2'), (560, 'B-cock', 'test firing'), (650, 'orifice', 'to burner')]
for x, n, d in comps:
    f.rect(x - 32, 100, 64, 40, fill='#FFFFFF', stroke=INK)
    f.text(x, 124, n, 11, 'middle', 'bold'); f.text(x, 160, d, 10, 'middle', fill=MUTED)
f.line(160, 140, 160, 175, stroke=GOLD, sw=6); f.text(172, 172, 'sediment trap', 10, fill=MUTED)
f.text(360, 85, 'gas flow', 11, 'middle', fill=MUTED); f.arrow(330, 75, 390, 75, stroke=MUTED)
f.rect(80, 210, 560, 190, fill=PANEL, stroke=LINE)
f.text(360, 232, 'Regulator elements', 13, 'middle', 'bold')
f.rect(300, 245, 120, 50, fill='#FFFFFF', stroke=INK); f.text(360, 275, 'spring: loading', 11, 'middle', 'bold')
f.line(250, 305, 470, 305, stroke=INK, sw=4); f.text(480, 309, 'diaphragm: measuring', 11, weight='bold')
f.line(360, 305, 360, 345, stroke=INK, sw=3)
f.rect(330, 345, 60, 14, fill=GOLD, stroke=INK, r=2); f.text(400, 357, 'valve and seat: restricting', 11, weight='bold')
f.text(100, 340, 'droop: outlet falls as flow rises', 11, weight='bold', fill=RED)
f.text(100, 358, 'lock-up: shuts tight just above set point', 11, weight='bold', fill=BLUE)
f.text(100, 384, '3.5 in. w.c. set, 3.2 at full flow: droop 0.3 in. w.c. = 75 Pa', 11, fill=MUTED)
f.save()

# J5 controls
f = Fig('j5-controls', 'Outdoor reset and multi-boiler control with thermistor curve and signals', 440)
f.text(360, 28, 'Boiler controls: sensors and signals', 19, 'middle', 'bold')
f.rect(260, 70, 200, 100, fill='#FFFFFF', stroke=INK); f.text(360, 100, 'multi-purpose control', 12, 'middle', 'bold')
f.text(360, 120, 'reset, sequencing, DHW priority', 10, 'middle', fill=MUTED)
for i, (n, y) in enumerate((('outdoor sensor', 80), ('supply sensor', 120), ('return sensor', 160))):
    f.circle(130, y, 10, fill=BLUE); f.text(115, y + 4, n, 11, 'end', 'bold'); f.line(140, y, 260, 120, stroke=MUTED, dash='4 3')
for i in range(3):
    x = 540 + i * 60
    f.rect(x - 22, 60 + i * 0, 44, 70, fill=PANEL, stroke=INK); f.text(x, 100, f'B{i + 1}', 12, 'middle', 'bold')
    f.line(460, 120, x, 130, stroke=GOLD, sw=2)
f.text(600, 150, '0-10 VDC or 4-20 mA', 11, 'middle', 'bold', fill=GOLD)
f.text(600, 166, '12 mA = 50% firing', 11, 'middle', fill=RED)
X0, X1, Y0, Y1 = 90, 400, 400, 210
px = lambda T: X0 + (T + 20) / 70 * (X1 - X0)
py = lambda R: Y0 - R / 100 * (Y0 - Y1)
f.line(X0, Y0, X1, Y0); f.line(X0, Y0, X0, Y1)
for T in (-20, 0, 25, 50):
    f.text(px(T), Y0 + 16, f'{T}°C', 10, 'middle')
for R in (0, 50, 100):
    f.text(X0 - 6, py(R) + 4, f'{R}k', 10, 'end')
R = lambda T: 10 * math.exp(3950 * (1 / (T + 273.15) - 1 / 298.15))
pts = [(px(t), py(min(R(t), 100))) for t in range(-12, 51)]
f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in pts), stroke=BLUE, sw=3)
for T in (0, 25, 40):
    f.circle(px(T), py(R(T)), 5, fill=GOLD); f.text(px(T) + 8, py(R(T)) - 6, f'{R(T):.1f} kΩ', 10, weight='bold')
f.text(X0 + 150, Y1 - 6, '10 kΩ NTC, B 3950 (example)', 11, 'middle', 'bold')
f.rect(440, 230, 240, 150, fill=TINT, stroke=GOLD)
f.lines(452, 254, ['lead-lag: lead rotates', 'modulating boilers share load', 'shield grounded at one end', 'sensor cable away from', 'line voltage'], 11, gap=22)
f.save()

# J7 venting
f = Fig('j7-venting', 'Appliance categories, vent types, ULC S636 classes and a Category IV vent', 470)
f.text(360, 28, 'Appliance categories and venting', 19, 'middle', 'bold')
X0, Y0 = 80, 70
f.rect(X0 + 120, Y0, 200, 30, fill=PANEL, stroke=INK); f.text(X0 + 220, Y0 + 20, 'non-positive vent', 12, 'middle', 'bold')
f.rect(X0 + 320, Y0, 200, 30, fill=PANEL, stroke=INK); f.text(X0 + 420, Y0 + 20, 'positive vent', 12, 'middle', 'bold')
cells = [('flue loss 17% or more', 'Cat I: Type B, L', 'Cat III: gastight BH'), ('flue loss under 17%', 'Cat II: BH, corrosion resistant', 'Cat IV: gastight BH, drains')]
for i, (r, a, b) in enumerate(cells):
    y = Y0 + 30 + i * 50
    f.rect(X0 - 40, y, 160, 50, fill=PANEL, stroke=INK); f.text(X0 + 40, y + 30, r, 11, 'middle', 'bold')
    f.rect(X0 + 120, y, 200, 50, fill='#FFFFFF', stroke=INK); f.text(X0 + 220, y + 30, a, 11, 'middle')
    f.rect(X0 + 320, y, 200, 50, fill=TINT if i else '#FFFFFF', stroke=INK); f.text(X0 + 420, y + 30, b, 11, 'middle', 'bold' if i else 'normal')
f.text(40, 230, 'ULC S636 (Type BH): Class I over 135 to 245°C. Class II up to 135°C:', 12, weight='bold')
f.text(40, 250, 'IIA up to 65°C, IIB up to 90°C, IIC up to 110°C, IID up to 135°C.', 12, weight='bold', fill=BLUE)
f.rect(60, 300, 90, 120, fill=PANEL, stroke=INK); f.text(105, 365, 'Cat IV', 12, 'middle', 'bold'); f.text(105, 380, 'boiler', 11, 'middle')
f.path('M 105 300 L 105 280 L 600 255', stroke=INK, sw=10)
f.path('M 105 300 L 105 280 L 600 255', stroke='#FFFFFF', sw=6)
f.text(360, 290, 'slopes back down to the appliance as the maker gives', 11, 'middle', 'bold', fill=RED)
f.path('M 90 420 L 90 440 Q 90 450 100 450 Q 110 450 110 440 L 110 430', stroke=BLUE, sw=3)
f.text(120, 448, 'condensate trap to drain, neutralizer where required', 11, fill=BLUE)
f.rect(600, 240, 60, 30, fill=LINE, stroke=INK); f.text(630, 290, 'termination', 10, 'middle')
f.save()

# J9 installation
f = Fig('j9-install', 'Boiler with ancillary equipment and furnace with supply and return static readings', 440)
f.text(360, 28, 'Installing boilers and furnaces', 19, 'middle', 'bold')
f.rect(50, 110, 90, 140, fill=PANEL, stroke=INK); f.text(95, 175, 'boiler', 12, 'middle', 'bold'); f.text(95, 195, '23.2 kW input', 10, 'middle', fill=RED)
f.text(95, 212, '22 kW at 95%', 10, 'middle', fill=MUTED)
f.line(140, 130, 330, 130, stroke=RED, sw=4); f.line(140, 230, 330, 230, stroke=BLUE, sw=4)
for x, n in ((180, 'isolation'), (230, 'circulator'), (280, 'zone valve')):
    f.rect(x - 14, 120, 28, 20, fill='#FFFFFF', stroke=INK); f.text(x, 108, n, 9, 'middle')
for i, (x, n) in enumerate(((180, 'expansion tank'), (240, 'feed and backflow'), (300, 'air separator'))):
    f.rect(x - 14, 220, 28, 20, fill='#FFFFFF', stroke=INK); f.text(x, 256 + (i % 2) * 14, n, 9, 'middle')
f.circle(95, 262, 6, fill=GOLD); f.text(95, 284, 'dead boiler drain', 9, 'middle')
f.text(50, 310, 'plus: mixing and diverting valves, balancing, vacuum relief,', 10, fill=MUTED)
f.text(50, 324, 'water treatment, condensate neutralizer', 10, fill=MUTED)
f.rect(450, 150, 110, 160, fill=PANEL, stroke=INK); f.text(505, 235, 'furnace', 12, 'middle', 'bold')
f.rect(450, 80, 110, 70, fill='#FFFFFF', stroke=INK); f.text(505, 120, 'supply plenum', 10, 'middle')
f.rect(570, 230, 100, 80, fill='#FFFFFF', stroke=INK); f.text(620, 275, 'return', 10, 'middle')
f.circle(545, 100, 6, fill=RED); f.text(580, 72, '+0.30 in. w.c.', 11, 'middle', 'bold', fill=RED)
f.circle(590, 245, 6, fill=BLUE); f.text(640, 222, '-0.20 in. w.c.', 11, 'middle', 'bold', fill=BLUE)
f.rect(400, 340, 290, 70, fill=TINT, stroke=GOLD)
f.text(412, 362, 'External static = 0.30 - (-0.20) = 0.50 in. w.c.', 12, weight='bold')
f.text(412, 382, '= 125 Pa, at the rated maximum', 12, weight='bold', fill=RED)
f.text(412, 400, 'Example values from worked example 8.', 10, fill=MUTED)
f.save()
print('ok')
