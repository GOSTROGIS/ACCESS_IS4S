import sys, math; sys.path.insert(0, '/tmp/tb')
from fig import *
import CoolProp.CoolProp as CP

def hp(name, mode):
    cool = mode == 'cool'
    f = Fig(name, f'Air to air heat pump in {"cooling" if cool else "heating"} mode', 470)
    f.text(360, 28, f'Heat pump: {"cooling" if cool else "heating"} mode', 20, 'middle', 'bold')
    # coils
    f.rect(40, 90, 150, 310, fill=PANEL); f.text(115, 80, 'INDOOR COIL', 14, 'middle', 'bold')
    f.text(115, 425, 'evaporator' if cool else 'condenser', 14, 'middle', 'bold', BLUE if cool else RED)
    f.rect(530, 90, 150, 310, fill=PANEL); f.text(605, 80, 'OUTDOOR COIL', 14, 'middle', 'bold')
    f.text(605, 425, 'condenser' if cool else 'evaporator', 14, 'middle', 'bold', RED if cool else BLUE)
    for k in range(8):
        f.line(60, 110 + k * 36, 170, 110 + k * 36, stroke=MUTED, sw=1)
        f.line(550, 110 + k * 36, 660, 110 + k * 36, stroke=MUTED, sw=1)
    # compressor
    f.circle(360, 266, 36, fill=GOLD); f.text(360, 271, 'COMP', 13, 'middle', 'bold')
    # reversing valve
    f.rect(300, 150, 120, 50, fill='#FFFFFF', stroke=INK, r=8); f.text(360, 180, '4-way valve', 12, 'middle', 'bold')
    # discharge from comp to RV bottom centre
    f.path('M 380 236 L 380 200', stroke=RED, sw=5)
    f.path('M 340 236 L 340 200', stroke=BLUE, sw=5)
    f.text(392, 224, 'discharge', 12, 'start', fill=RED); f.text(328, 224, 'suction', 12, 'end', fill=BLUE)
    # RV top ports to coils
    if cool:
        f.path('M 400 150 L 400 120 L 530 120', stroke=RED, sw=5, arrow=True)
        f.path('M 190 120 L 320 120 L 320 150', stroke=BLUE, sw=5, arrow=True)
    else:
        f.path('M 400 150 L 400 120 L 190 120', stroke=RED, sw=5)
        f.path('M 400 120 L 196 120', stroke=RED, sw=5, arrow=True)
        f.path('M 530 135 L 320 135 L 320 150', stroke=BLUE, sw=5, arrow=True)
    # liquid line along bottom between coils
    y = 370
    if cool:
        f.path(f'M 530 {y} L 470 {y}', stroke=RED, sw=5, dash='14 6')
        f.path(f'M 470 {y} L 430 {y}', stroke=RED, sw=5, dash='14 6')
        f.path(f'M 250 {y} L 196 {y}', stroke=BLUE, sw=5, dash='10 5', arrow=True)
        f.path(f'M 430 {y} L 250 {y}', stroke=RED, sw=5, dash='14 6')
    else:
        f.path(f'M 190 {y} L 430 {y}', stroke=RED, sw=5, dash='14 6')
        f.path(f'M 470 {y} L 524 {y}', stroke=BLUE, sw=5, dash='10 5', arrow=True)
        f.path(f'M 430 {y} L 470 {y}', stroke=RED, sw=5, dash='14 6')
    # metering + check valves
    for x, lab in ((250, 'indoor metering'), (450, 'outdoor metering')):
        f.rect(x - 20, y - 14, 40, 28, fill='#FFFFFF', stroke=INK, r=4)
        f.text(x, y + 32, lab, 11, 'middle')
    bypass_x = 450 if cool else 250
    f.path(f'M {bypass_x - 30} {y} L {bypass_x - 30} {y - 40} L {bypass_x + 30} {y - 40} L {bypass_x + 30} {y}', stroke=MUTED, sw=2)
    f.text(bypass_x, y - 48, 'check valve open, bypasses', 11, 'middle', fill=MUTED)
    f.save()

hp('f1-heat-pump-cooling', 'cool')
hp('f1-heat-pump-heating', 'heat')

# basic closed cycle
f = Fig('f2-basic-cycle', 'The four components of a vapour compression refrigeration system', 420)
f.text(360, 28, 'Closed cycle: four components, four processes', 20, 'middle', 'bold')
f.rect(60, 70, 180, 280, fill='#DDE8FF', stroke=BLUE); f.text(150, 210, 'EVAPORATOR', 14, 'middle', 'bold', BLUE)
f.text(150, 232, 'absorbs heat', 12, 'middle')
f.rect(480, 70, 180, 280, fill='#FAE8E9', stroke=RED); f.text(570, 210, 'CONDENSER', 14, 'middle', 'bold', RED)
f.text(570, 232, 'rejects heat', 12, 'middle')
f.circle(360, 100, 36, fill=GOLD); f.text(360, 105, 'COMP', 13, 'middle', 'bold')
f.rect(330, 300, 60, 40, fill='#FFFFFF', stroke=INK, r=4); f.text(360, 325, 'TXV', 13, 'middle', 'bold')
f.path('M 240 100 L 324 100', stroke=BLUE, sw=5, arrow=True); f.text(282, 90, 'suction', 12, 'middle', fill=BLUE)
f.path('M 396 100 L 474 100', stroke=RED, sw=5, arrow=True); f.text(436, 90, 'discharge', 12, 'middle', fill=RED)
f.path('M 480 320 L 396 320', stroke=RED, sw=5, dash='14 6', arrow=True); f.text(436, 356, 'liquid line', 12, 'middle', fill=RED)
f.path('M 330 320 L 246 320', stroke=BLUE, sw=5, dash='10 5', arrow=True); f.text(288, 356, 'mixture', 12, 'middle', fill=BLUE)
f.text(360, 396, 'Low side: metering device outlet to compressor inlet. High side: compressor outlet to metering device.', 12, 'middle', fill=MUTED)
f.save()

# PE variations
fl = 'R134a'
f = Fig('f2-pe-variations', 'Effect of subcooling and lower suction pressure on the R-134a cycle', 480)
f.text(360, 28, 'Changing the cycle on the P-h chart', 20, 'middle', 'bold')
X0, Y0, W, H = 90, 430, 590, 370
hmin, hmax = 180, 460
pmin, pmax = 80, 2500
def px(h): return X0 + (h - hmin) / (hmax - hmin) * W
def py(p): return Y0 - (math.log10(p) - math.log10(pmin)) / (math.log10(pmax) - math.log10(pmin)) * H
f.line(X0, Y0, X0 + W, Y0); f.line(X0, Y0, X0, Y0 - H)
for p in (100, 200, 500, 1000, 2000):
    f.line(X0, py(p), X0 + W, py(p), stroke='#EFEAE4', sw=1); f.text(X0 - 6, py(p) + 4, str(p), 11, 'end', fill=MUTED)
for h in (200, 250, 300, 350, 400, 450):
    f.text(px(h), Y0 + 16, str(h), 11, 'middle', fill=MUTED)
f.text(X0 + W / 2, Y0 + 38, 'enthalpy, kJ/kg', 13, 'middle'); f.text(40, 250, 'kPa abs', 13, 'middle')
liq, vap = [], []
for T in [248.15 + k * 2 for k in range(0, 40)]:
    p = CP.PropsSI('P', 'T', T, 'Q', 0, fl) / 1e3
    if p > pmax: break
    liq.append((px(CP.PropsSI('H', 'T', T, 'Q', 0, fl) / 1e3), py(p)))
    vap.append((px(CP.PropsSI('H', 'T', T, 'Q', 1, fl) / 1e3), py(p)))
f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in liq), stroke=INK, sw=2.5)
f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in vap), stroke=INK, sw=2.5)
def cyc(pts, col, dash=None, sw=3):
    d = 'M ' + ' L '.join(f'{px(h):.1f} {py(p):.1f}' for h, p in pts)
    f.path(d, stroke=col, sw=sw, dash=dash)
cyc([(256.4, 1016.6), (256.4, 200.6), (392.7, 200.6), (426.5, 1016.6), (256.4, 1016.6)], INK)
cyc([(241.7, 1016.6), (241.7, 200.6), (256.4, 200.6)], GREEN, '8 4', 3)
cyc([(256.4, 132.7), (386.6, 132.7), (429.0, 1016.6)], BLUE, '8 4', 3)
cyc([(256.4, 200.6), (256.4, 132.7)], BLUE, '8 4', 3)
f.text(px(300), py(200.6) - 8, 'base: -10°C evaporating', 12, 'middle')
f.text(px(300), py(132.7) + 18, 'lower suction: -20°C', 12, 'middle', fill=BLUE)
f.text(px(232), py(400), '10 K', 12, 'end', fill=GREEN); f.text(px(232), py(400) + 15, 'subcooling', 12, 'end', fill=GREEN)
f.text(px(330), py(1016.6) - 8, 'condensing 40°C', 12, 'middle')
f.save()
print('ok')
