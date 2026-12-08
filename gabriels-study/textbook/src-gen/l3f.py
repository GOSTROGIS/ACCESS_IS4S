"""Level 3, Line F figures. Psychrometric and water properties computed with CoolProp. Values are the worked examples in 04-f.md."""
from pathlib import Path
import math
import fig
from fig import *
from CoolProp.HumidAirProp import HAPropsSI as HA
import CoolProp.CoolProp as CP

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level3/figs')
P0 = 101325


def st(T, R):
    return HA('W', 'T', T + 273.15, 'P', P0, 'R', R) * 1000, HA('H', 'T', T + 273.15, 'P', P0, 'R', R) / 1000


# F1 psychrometric process, worked example 1
Wr, hr = st(24, .5); Wo, ho = st(32, .4); Ws, hs = st(13, .95)
Wm = .75 * Wr + .25 * Wo; hm = .75 * hr + .25 * ho
Tm = HA('T', 'H', hm * 1000, 'P', P0, 'W', Wm / 1000) - 273.15
Rm = HA('R', 'H', hm * 1000, 'P', P0, 'W', Wm / 1000)
f = Fig('f1-psychro-process', 'Psychrometric chart with return, outdoor, mixed and supply air for worked example 1', 470)
f.text(360, 28, 'Mixing and cooling on the psychrometric chart', 19, 'middle', 'bold')
X0, X1, Y0, Y1 = 60, 640, 420, 60
px = lambda T: X0 + T / 40 * (X1 - X0)
py = lambda W: Y0 - W / 25 * (Y0 - Y1)
for T in range(0, 41, 5):
    f.line(px(T), Y0, px(T), Y0 + 5); f.text(px(T), Y0 + 20, f'{T}', 11, 'middle')
for W in range(0, 26, 5):
    f.line(X1, py(W), X1 + 5, py(W)); f.text(X1 + 9, py(W) + 4, f'{W}', 11)
f.line(X0, Y0, X1, Y0, sw=1.5); f.line(X1, Y0, X1, Y1, sw=1.5)
for R in (0.2, 0.4, 0.6, 0.8, 1.0):
    pts = []
    for k in range(0, 81):
        T = k / 2
        W = HA('W', 'T', T + 273.15, 'P', P0, 'R', R) * 1000
        if W > 25: break
        pts.append((px(T), py(W)))
    f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in pts), stroke=INK if R == 1 else LINE, sw=2.5 if R == 1 else 1.2)
    if R < 1:
        a, b = pts[-1]; f.text(a - 4, b - 4, f'{int(R * 100)}%', 10, 'end', fill=MUTED)
f.text(X1 + 30, 240, 'g/kg', 11, 'middle', fill=MUTED)
f.text((X0 + X1) / 2, Y0 + 40, 'dry bulb, °C', 12, 'middle', 'bold')
pts = {'RA': (24, Wr, BLUE), 'OA': (32, Wo, RED), 'MA': (Tm, Wm, GOLD), 'SA': (13, Ws, GREEN)}
f.line(px(24), py(Wr), px(32), py(Wo), stroke=MUTED, sw=1.5, dash='5 4')
lab = {}
f.arrow(px(Tm), py(Wm), px(13) + 6, py(Ws) + 1, stroke=INK, sw=3)
for k, (T, W, c) in pts.items():
    f.circle(px(T), py(W), 7, fill=c, stroke=INK)
lab2 = {'RA': f'RA 24°C 50%  {Wr:.2f} g/kg  {hr:.1f} kJ/kg', 'OA': f'OA 32°C 40%  {Wo:.2f} g/kg  {ho:.1f} kJ/kg',
       'MA': f'MA {Tm:.1f}°C {Rm * 100:.0f}%  {Wm:.1f} g/kg  {hm:.1f} kJ/kg', 'SA': f'off coil 13°C 95%  {Ws:.2f} g/kg  {hs:.1f} kJ/kg'}
f.text(px(24), py(Wr) + 24, 'RA', 13, 'middle', 'bold', fill=BLUE)
f.text(px(32) + 10, py(Wo) - 10, 'OA', 13, weight='bold', fill=RED)
f.text(px(Tm) + 4, py(Wm) - 14, 'MA', 13, weight='bold')
f.text(px(13), py(Ws) + 26, 'off coil', 13, 'middle', 'bold', fill=GREEN)
tot = 1.2 * 1000 * (hm - hs) / 1000; sen = 1.21 * 1000 * (Tm - 13) / 1000
f.rect(250, 60, 330, 156, fill='#FFFFFF', stroke=LINE)
for i, (k, c) in enumerate((('RA', BLUE), ('OA', RED), ('MA', INK), ('SA', GREEN))):
    f.text(262, 82 + i * 18, lab2[k], 11, weight='bold', fill=c)
f.lines(262, 160, [f'1000 L/s, 25% outdoor air', f'total {tot:.1f} kW, sensible {sen:.1f} kW', f'latent {tot - sen:.1f} kW, SHR {sen / tot:.2f}'], 12, gap=18)
f.save()

# F1 central fan system
f = Fig('f1-fan-system', 'Central fan system with economizer, VAV boxes, return fan and static pressure profile', 430)
f.text(360, 28, 'A central fan system (VAV with economizer)', 19, 'middle', 'bold')
f.rect(20, 80, 520, 100, fill=PANEL, stroke=INK)
parts = [(30, 'OA / RA', 'dampers'), (110, 'Filter', ''), (180, 'Cooling', 'coil'), (250, 'Heating', 'coil'), (330, 'Supply', 'fan + VFD')]
for x, a, b in parts:
    f.rect(x, 92, 66, 76, fill='#FFFFFF', stroke=LINE)
    f.text(x + 33, 126, a, 12, 'middle', 'bold'); f.text(x + 33, 144, b, 10, 'middle', fill=MUTED)
f.arrow(540, 130, 590, 130, stroke=INK, sw=3)
for i in range(3):
    y = 70 + i * 50
    f.rect(600, y, 100, 36, fill=TINT, stroke=GOLD); f.text(650, y + 23, f'VAV {i + 1}', 12, 'middle', 'bold')
f.text(650, 238, 'zones', 11, 'middle', fill=MUTED)
f.path('M 650 250 L 650 270 L 120 270 L 120 180', stroke=BLUE, sw=3, arrow=True)
f.rect(360, 254, 90, 32, fill='#FFFFFF', stroke=BLUE); f.text(405, 275, 'return fan', 11, 'middle', 'bold', fill=BLUE)
f.arrow(40, 70, 40, 92, stroke=RED, sw=2); f.text(40, 64, 'outdoor air', 11, 'middle', fill=RED)
f.text(80, 300, 'relief', 11, 'middle', fill=MUTED); f.arrow(90, 270, 70, 292, stroke=MUTED)
f.text(565, 116, 'static sensor', 10, 'middle', fill=MUTED); f.circle(560, 130, 5, fill=GOLD)
# pressure profile
gy = 380
f.line(40, gy, 700, gy, stroke=LINE, sw=1)
f.path('M 40 382 L 110 386 L 180 390 L 250 395 L 330 398 L 360 330 L 600 345 L 700 378', stroke=RED, sw=3)
f.text(40, 414, 'static pressure: below atmosphere before the fan, highest at the fan outlet, falling to the room', 11, fill=MUTED)
f.text(700, 324, '250 Pa → 331 Pa at 1.15 × flow, power × 1.52', 11, 'end', 'bold')
f.save()

# F1 loads, worked example 3
U = 1 / 3.5; wall = U * 30 * 28; win = 1.6 * 4 * 28; inf = 1.21 * 20 * 28
f = Fig('f1-loads', 'Room heat loss and internal gains, worked example 3', 380)
f.text(360, 28, 'Where the load comes from (worked example 3)', 19, 'middle', 'bold')
bars = [('Wall 30 m², RSI 3.5', wall, INK), ('Window 4 m², U 1.6', win, BLUE), ('Infiltration 20 L/s', inf, RED)]
for i, (h, v, c) in enumerate(bars):
    y = 80 + i * 56
    f.text(200, y + 22, h, 13, 'end', 'bold')
    f.rect(210, y, v / 700 * 440, 34, fill=c, stroke=INK, sw=1, r=3)
    f.text(220 + v / 700 * 440, y + 23, f'{v:.0f} W', 13, weight='bold')
f.text(210, 262, f'Heat loss at ΔT 28 K: {wall + win + inf:.0f} W', 15, weight='bold')
f.rect(40, 290, 640, 70, fill=TINT, stroke=GOLD)
f.text(60, 318, 'Summer internal gains:', 13, weight='bold')
f.text(60, 342, '4 people × 75 W sensible = 300 W, × 55 W latent = 220 W, lights 300 W (example table values)', 12)
f.save()

# F1 configurations
f = Fig('f1-configurations', 'Split, rooftop, dual fuel and ductless system configurations', 330)
f.text(360, 28, 'System configurations', 19, 'middle', 'bold')
cfg = [('Split', ['outdoor condensing', 'unit or heat pump', 'indoor coil + air', 'handler or furnace']),
       ('Rooftop', ['one packaged unit', 'on a curb, gas or', 'electric heat,', 'economizer']),
       ('Dual fuel', ['heat pump first,', 'gas furnace below', 'the balance point', 'or on demand']),
       ('Ductless', ['outdoor inverter', 'unit, one or more', 'wall, ceiling or', 'console heads'])]
for i, (h, rows) in enumerate(cfg):
    x = 20 + i * 175
    f.rect(x, 60, 160, 240, fill=PANEL, stroke=LINE)
    f.text(x + 80, 88, h, 16, 'middle', 'bold')
    f.rect(x + 30, 104, 100, 50, fill='#FFFFFF', stroke=INK); f.circle(x + 80, 129, 18, fill='#FFFFFF', stroke=MUTED)
    if h != 'Rooftop':
        f.line(x + 60, 154, x + 60, 186, stroke=BLUE, sw=3); f.line(x + 100, 154, x + 100, 186, stroke=RED, sw=3)
        f.rect(x + 30, 186, 100, 30, fill=TINT, stroke=GOLD)
    f.lines(x + 80, 236, rows, 11, gap=16, anchor='middle')
f.save()

# F1 VRF
f = Fig('f1-vrf', 'Two pipe and three pipe VRF systems with Y-pipes and branch boxes', 400)
f.text(360, 28, 'Variable refrigerant flow', 19, 'middle', 'bold')
for side, x0, title in ((0, 20, 'Two pipe heat pump'), (1, 370, 'Three pipe heat recovery')):
    f.text(x0 + 165, 62, title, 15, 'middle', 'bold')
    f.rect(x0 + 10, 80, 90, 70, fill=PANEL, stroke=INK); f.text(x0 + 55, 120, 'outdoor', 12, 'middle', 'bold')
    lines = [(BLUE, 'liquid'), (RED, 'gas')] if not side else [(BLUE, 'liquid'), (GREEN, 'suction'), (RED, 'discharge')]
    for k, (c, n) in enumerate(lines):
        y = 95 + k * 16
        f.line(x0 + 100, y, x0 + 330, y, stroke=c, sw=3); f.text(x0 + 330, y - 3, n, 10, 'end', fill=c)
    modes = ['cool', 'cool', 'cool'] if not side else ['cool', 'heat', 'cool']
    for i in range(3):
        x = x0 + 130 + i * 80
        if side:
            f.rect(x - 22, 170, 44, 34, fill=TINT, stroke=GOLD); f.text(x, 192, 'BC', 11, 'middle', 'bold')
            f.line(x, 145, x, 170, stroke=INK, sw=2)
        else:
            f.circle(x, 118, 6, fill=GOLD, stroke=INK)
            f.line(x, 118, x, 204, stroke=INK, sw=2)
        f.line(x, 204, x, 240, stroke=INK, sw=2)
        c = BLUE if modes[i] == 'cool' else RED
        f.rect(x - 32, 240, 64, 40, fill='#FFFFFF', stroke=c, sw=2.5); f.text(x, 265, modes[i], 12, 'middle', 'bold', fill=c)
    f.text(x0 + 165, 310, 'Y-pipe (gold dot) at each branch' if not side else 'branch box (BC) at each indoor unit', 11, 'middle', fill=MUTED)
f.rect(40, 330, 640, 54, fill='#FFFFFF', stroke=LINE)
f.text(360, 352, 'Two pipe: all units in one mode. Three pipe: each unit cools or heats, and heat moves between zones.', 12, 'middle')
f.text(360, 372, 'Piping limits, Y-pipe orientation and charge come from the manufacturer. Check CSA B52 room limits.', 12, 'middle', fill=MUTED)
f.save()

# F2 defrost methods
f = Fig('f2-defrost', 'Defrost methods and where their heat comes from, worked example 5', 400)
f.text(360, 28, 'Defrost methods', 19, 'middle', 'bold')
meth = [('Off-cycle', 'box air above 0°C', MUTED), ('Water', 'water sprayed on coil', BLUE), ('Brine spray', 'brine absorbs frost', BLUE),
        ('Electric', 'heaters in coil and pan', GOLD), ('Reverse-cycle', 'coil becomes condenser', RED), ('Three pipe', 'hot gas from the rack', RED)]
for i, (h, s, c) in enumerate(meth):
    x = 20 + (i % 3) * 230; y = 60 + (i // 3) * 120
    f.rect(x, y, 215, 100, fill=PANEL, stroke=c, sw=2.5)
    f.text(x + 107, y + 36, h, 16, 'middle', 'bold'); f.text(x + 107, y + 62, s, 12, 'middle', fill=MUTED)
f.rect(40, 310, 640, 72, fill=TINT, stroke=GOLD)
f.text(60, 336, 'Worked example 5: 3 kW heaters, 4 defrosts of 20 min a day', 13, weight='bold')
f.text(60, 360, '3 × 20 ÷ 60 = 1 kWh (3600 kJ) per defrost, 4 kWh a day. Early termination saves energy twice.', 12)
f.save()

# F4 hydronic PFD
f = Fig('f4-hydronic-pfd', 'Residential hydronic heating process flow diagram', 400)
f.text(360, 28, 'Residential hydronic system (process flow diagram)', 19, 'middle', 'bold')
f.rect(40, 150, 100, 140, fill=RED, stroke=INK); f.text(90, 225, 'Boiler', 14, 'middle', 'bold', fill='#FFFFFF')
f.line(90, 150, 90, 100, stroke=RED, sw=4); f.line(90, 100, 640, 100, stroke=RED, sw=4)
f.line(90, 340, 90, 290, stroke=BLUE, sw=4); f.line(90, 340, 640, 340, stroke=BLUE, sw=4)
f.rect(150, 86, 40, 28, fill='#FFFFFF', stroke=INK); f.text(170, 80, 'air sep.', 10, 'middle')
f.line(170, 114, 170, 150, stroke=INK, sw=2); f.circle(170, 165, 16, fill=PANEL, stroke=INK); f.text(170, 200, 'expansion', 10, 'middle'); f.text(170, 212, 'tank', 10, 'middle')
f.text(230, 150, 'fill valve + backflow', 10, 'middle', fill=MUTED); f.line(230, 140, 230, 100, stroke=MUTED, sw=1.5, dash='4 3')
f.circle(270, 100, 14, fill='#FFFFFF', stroke=INK); f.text(270, 105, 'P', 12, 'middle', 'bold'); f.text(270, 80, 'circulator', 10, 'middle')
for i, x in enumerate((360, 460)):
    f.rect(x - 12, 88, 24, 24, fill=TINT, stroke=GOLD); f.text(x, 80, f'ZV{i + 1}', 10, 'middle')
    f.line(x, 112, x, 180, stroke=RED, sw=3); f.rect(x - 40, 180, 80, 30, fill='#FFFFFF', stroke=INK); f.text(x, 200, 'baseboard', 10, 'middle')
    f.line(x, 210, x, 340, stroke=BLUE, sw=3)
f.rect(540, 86, 36, 28, fill=TINT, stroke=GOLD); f.text(558, 80, 'mix valve', 10, 'middle')
f.line(558, 114, 558, 180, stroke=GOLD, sw=3); f.rect(510, 180, 100, 30, fill='#FFFFFF', stroke=INK); f.text(560, 200, 'radiant floor', 10, 'middle')
f.line(558, 210, 558, 340, stroke=BLUE, sw=3)
f.text(360, 372, 'Red: supply. Blue: return. Gold: mixed lower-temperature supply.', 12, 'middle', fill=MUTED)
f.save()

# F4 pump curve, worked example 6
Qd = 30 / (4.19 * 11); Hd = 30
f = Fig('f4-pump-curve', 'Pump curve and system curve crossing at the operating point, worked example 6', 400)
f.text(360, 28, 'Selecting a pump: the operating point', 19, 'middle', 'bold')
gx0, gx1, gy0, gy1 = 90, 640, 340, 70
qx = lambda q: gx0 + q / 1.0 * (gx1 - gx0)
hy = lambda h: gy0 - h / 50 * (gy0 - gy1)
f.line(gx0, gy0, gx1, gy0, sw=1.5); f.line(gx0, gy0, gx0, gy1, sw=1.5)
for q in (0, .2, .4, .6, .8, 1.0):
    f.line(qx(q), gy0, qx(q), gy0 + 5); f.text(qx(q), gy0 + 20, f'{q:.1f}', 11, 'middle')
for h in range(0, 51, 10):
    f.line(gx0 - 5, hy(h), gx0, hy(h)); f.text(gx0 - 9, hy(h) + 4, f'{h}', 11, 'end')
f.text((gx0 + gx1) / 2, gy0 + 40, 'flow, L/s', 12, 'middle', 'bold'); f.text(40, 205, 'kPa', 12, 'middle', 'bold')
k = 18 / Qd ** 2
f.path('M ' + ' L '.join(f'{qx(q / 100):.1f} {hy(48 - k * (q / 100) ** 2):.1f}' for q in range(0, 101) if 48 - k * (q / 100) ** 2 >= 0), stroke=RED, sw=3.5)
f.path('M ' + ' L '.join(f'{qx(q / 100):.1f} {hy(Hd * (q / 100 / Qd) ** 2):.1f}' for q in range(0, 101) if Hd * (q / 100 / Qd) ** 2 <= 50), stroke=BLUE, sw=3.5)
f.circle(qx(Qd), hy(Hd), 8, fill=GOLD, stroke=INK)
f.text(qx(Qd) - 14, hy(Hd) - 14, f'{Qd:.2f} L/s at {Hd} kPa', 13, 'end', 'bold')
f.text(qx(.15), hy(48) - 8, 'pump curve', 12, weight='bold', fill=RED)
f.text(qx(.82), hy(44), 'system curve', 12, weight='bold', fill=BLUE)
f.text(360, 392, f'Hydraulic power {Qd / 1000 * 30000:.1f} W, shaft power {Qd / 1000 * 30000 / .35:.1f} W at 35%. Pump curve shape is an example.', 11, 'middle', fill=MUTED)
f.save()

# F4 multi-boiler piping
f = Fig('f4-multiboiler', 'Primary, primary/secondary and low loss header multi-boiler piping', 360)
f.text(360, 28, 'Multi-boiler piping', 19, 'middle', 'bold')
titles = ['Primary', 'Primary/secondary', 'Low loss header']
for i, t in enumerate(titles):
    x0 = 20 + i * 235
    f.rect(x0, 50, 220, 270, fill=PANEL, stroke=LINE); f.text(x0 + 110, 76, t, 14, 'middle', 'bold')
    if i == 0:
        f.line(x0 + 30, 110, x0 + 190, 110, stroke=RED, sw=3); f.line(x0 + 30, 280, x0 + 190, 280, stroke=BLUE, sw=3)
        for b in range(2):
            bx = x0 + 60 + b * 80
            f.rect(bx - 22, 170, 44, 60, fill=RED, stroke=INK); f.line(bx, 170, bx, 110, stroke=RED, sw=2); f.line(bx, 230, bx, 280, stroke=BLUE, sw=2)
        f.text(x0 + 110, 305, 'system pump through all', 11, 'middle', fill=MUTED)
    elif i == 1:
        f.rect(x0 + 30, 100, 160, 30, fill='none', stroke=INK, sw=3, r=12)
        for b in range(2):
            bx = x0 + 70 + b * 80
            f.line(bx - 6, 130, bx - 6, 180, stroke=RED, sw=2); f.line(bx + 6, 130, bx + 6, 180, stroke=BLUE, sw=2)
            f.rect(bx - 22, 180, 44, 60, fill=RED, stroke=INK)
            f.circle(bx - 6, 130, 4, fill=GOLD); f.circle(bx + 6, 130, 4, fill=GOLD)
        f.text(x0 + 110, 270, 'closely spaced tees (gold)', 11, 'middle', fill=MUTED); f.text(x0 + 110, 288, 'each loop has its own pump', 11, 'middle', fill=MUTED)
    else:
        f.rect(x0 + 95, 100, 30, 170, fill='#FFFFFF', stroke=INK)
        for b in range(2):
            by = 130 + b * 80
            f.rect(x0 + 20, by, 44, 44, fill=RED, stroke=INK); f.line(x0 + 64, by + 10, x0 + 95, by + 10, stroke=RED, sw=2); f.line(x0 + 64, by + 34, x0 + 95, by + 34, stroke=BLUE, sw=2)
        f.line(x0 + 125, 120, x0 + 200, 120, stroke=RED, sw=3); f.line(x0 + 125, 250, x0 + 200, 250, stroke=BLUE, sw=3)
        f.text(x0 + 165, 112, 'to system', 10, 'middle', fill=MUTED); f.text(x0 + 110, 300, 'boiler side │ system side', 11, 'middle', fill=MUTED)
f.save()

# F4 expansion, worked example 7
r1 = CP.PropsSI('D', 'T', 283.15, 'P', 2e5, 'Water'); r2 = CP.PropsSI('D', 'T', 355.15, 'P', 2e5, 'Water')
dV = 200 * (r1 / r2 - 1); P1 = 82.7 + 101.3; P2 = 186 + 101.3; Vt = dV / (1 - P1 / P2)
f = Fig('f4-expansion', 'Water expansion from 10 to 82 degrees and diaphragm tank sizing, worked example 7', 380)
f.text(360, 28, 'Thermal expansion and the expansion tank', 19, 'middle', 'bold')
f.rect(60, 90, 120, 200, fill=NT if False else '#E3E9F7', stroke=BLUE); f.text(120, 200, '200 L', 18, 'middle', 'bold', fill=BLUE); f.text(120, 310, '10°C', 14, 'middle', 'bold')
f.arrow(200, 190, 250, 190, stroke=INK, sw=3)
f.rect(270, 84, 120, 206, fill='#FAE8E9', stroke=RED); f.rect(270, 84, 120, 6, fill=GOLD, stroke='none', r=0)
f.text(330, 200, f'{200 + dV:.1f} L', 18, 'middle', 'bold', fill=RED); f.text(330, 310, '82°C', 14, 'middle', 'bold')
f.text(330, 76, f'+{dV:.1f} L ({dV / 2:.1f}%)', 13, 'middle', 'bold', fill=GOLD)
f.circle(560, 190, 90, fill=PANEL, stroke=INK)
f.line(470, 190, 650, 190, stroke=INK, sw=3, dash='6 4')
f.text(560, 160, 'air charge', 13, 'middle', 'bold'); f.text(560, 230, 'expanded water', 13, 'middle', 'bold', fill=BLUE)
f.text(560, 300, f'Vt = {dV:.1f} ÷ (1 − {P1:.1f} ÷ {P2:.1f}) = {Vt:.1f} L', 13, 'middle', 'bold')
f.text(360, 350, f'Densities {r1:.1f} and {r2:.1f} kg/m³ (CoolProp). Fill 82.7 kPa(g), max 186 kPa(g). Example values.', 11, 'middle', fill=MUTED)
f.save()

# F4 steam, worked example 8
Pa = (13.8 + 101.325) * 1000
Ts = CP.PropsSI('T', 'P', Pa, 'Q', 1, 'Water') - 273.15
hfg = (CP.PropsSI('H', 'P', Pa, 'Q', 1, 'Water') - CP.PropsSI('H', 'P', Pa, 'Q', 0, 'Water')) / 1000
mh = 30 / hfg * 3600
f = Fig('f4-steam', 'Low pressure steam system with boiler, header, traps, condensate return and feed tank, worked example 8', 400)
f.text(360, 28, 'A low pressure steam system', 19, 'middle', 'bold')
f.rect(40, 160, 110, 150, fill=RED, stroke=INK); f.text(95, 240, 'Boiler', 14, 'middle', 'bold', fill='#FFFFFF')
f.line(40, 200, 150, 200, stroke='#FFFFFF', sw=2, dash='5 4'); f.text(160, 205, 'water line', 10, fill=MUTED)
f.rect(150, 270, 50, 26, fill=TINT, stroke=GOLD); f.text(175, 288, 'LWCO', 10, 'middle', 'bold')
f.line(95, 160, 95, 90, stroke=RED, sw=4); f.line(60, 90, 640, 90, stroke=RED, sw=5); f.text(200, 82, 'steam header and main', 11, 'middle', fill=RED)
for i, (x, n) in enumerate(((300, 'radiator'), (450, 'unit heater'))):
    f.line(x, 90, x, 150, stroke=RED, sw=3); f.rect(x - 45, 150, 90, 50, fill='#FFFFFF', stroke=INK); f.text(x, 180, n, 11, 'middle', 'bold')
    f.line(x, 200, x, 240, stroke=BLUE, sw=3); f.rect(x - 14, 240, 28, 22, fill=GOLD, stroke=INK); f.text(x + 22, 256, 'trap', 10)
    f.line(x, 262, x, 330, stroke=BLUE, sw=3)
f.line(230, 330, 640, 330, stroke=BLUE, sw=3); f.text(580, 322, 'condensate return', 11, 'middle', fill=BLUE)
f.rect(200, 320, 60, 40, fill=PANEL, stroke=INK); f.text(230, 345, 'feed tank', 10, 'middle', 'bold')
f.path('M 200 345 L 150 345 L 150 300', stroke=BLUE, sw=3, arrow=True); f.text(175, 372, 'feed pump', 10, 'middle', fill=MUTED)
f.text(712, 150, f'{Ts:.1f}°C at 13.8 kPa(g)', 12, 'end', 'bold')
f.text(712, 170, f'latent heat {hfg:.0f} kJ/kg', 12, 'end', 'bold')
f.text(712, 190, f'30 kW needs {mh:.0f} kg/h of steam', 12, 'end', 'bold', fill=RED)
f.save()
print('ok')
