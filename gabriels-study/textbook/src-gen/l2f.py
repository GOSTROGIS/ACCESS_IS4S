"""Level 2, Line F figures. Psychrometric and P-h values come from CoolProp."""
import sys, math
from pathlib import Path
sys.path.insert(0, '/tmp/tb')
import fig
from fig import *
from CoolProp.HumidAirProp import HAPropsSI as HA
import CoolProp.CoolProp as CP

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level2/figs')
P = 101325

# F1 psychrometric chart, computed
f = Fig('f1-psych-chart', 'A psychrometric chart computed for sea level pressure, with a cooling coil process plotted', 520)
f.text(360, 28, 'Psychrometric chart (sea level) with a cooling coil process', 18, 'middle', 'bold')
X0, Y0, W, H = 70, 470, 560, 410
TMIN, TMAX, WMAX = 0, 45, 0.030
def x(t): return X0 + (t - TMIN) / (TMAX - TMIN) * W
def y(w): return Y0 - w / WMAX * H
for t in range(0, 46, 5):
    f.line(x(t), Y0, x(t), y(HA('W', 'T', t + 273.15, 'P', P, 'R', 1.0)) if HA('W', 'T', t + 273.15, 'P', P, 'R', 1.0) < WMAX else Y0 - H, stroke='#EFEAE4', sw=1)
    f.text(x(t), Y0 + 18, str(t), 11, 'middle', fill=MUTED)
for g in range(0, 31, 5):
    f.line(X0 + W, y(g / 1000), X0 + W + 6, y(g / 1000), stroke=INK, sw=1)
    f.text(X0 + W + 10, y(g / 1000) + 4, str(g), 11, 'start', fill=MUTED)
f.line(X0, Y0, X0 + W, Y0, stroke=INK); f.line(X0 + W, Y0, X0 + W, Y0 - H, stroke=INK)
f.text(X0 + W / 2, Y0 + 40, 'dry bulb temperature, °C', 13, 'middle')
f.text(X0 + W + 30, Y0 - H - 10, 'g/kg', 12, 'middle')
f.text(X0 + W + 40, Y0 + 18, '(humidity ratio)', 10, 'middle', fill=MUTED)
for rh in (0.2, 0.4, 0.6, 0.8, 1.0):
    pts = []
    for k in range(0, 91):
        t = k / 2
        w = HA('W', 'T', t + 273.15, 'P', P, 'R', rh)
        if w > WMAX:
            break
        pts.append((x(t), y(w)))
    f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in pts), stroke=BLUE if rh == 1.0 else '#9FB0D8', sw=3 if rh == 1.0 else 1.5)
    lx, ly = pts[-1]
    f.text(lx - 4, ly - 6, f'{int(rh*100)}%', 11, 'end', 'bold' if rh == 1 else 'normal', BLUE)
f.text(x(9), y(0.0115) - 14, 'saturation (100% RH)', 12, 'end', 'bold', BLUE)
# wet bulb lines
for wb in (10, 15, 20, 25):
    wsat = HA('W', 'T', wb + 273.15, 'P', P, 'R', 1.0)
    pts = []
    for t in [wb + d for d in range(0, 21)]:
        try:
            w = HA('W', 'T', t + 273.15, 'P', P, 'B', wb + 273.15)
        except ValueError:
            break
        if w < 0 or t > TMAX:
            break
        pts.append((x(t), y(w)))
    f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in pts), stroke=GOLD, sw=1.2, dash='5 4')
    f.text(x(wb) - 4, y(wsat) - 4, f'WB {wb}', 10, 'end', fill='#8A6400')
A = (26, HA('W', 'T', 299.15, 'P', P, 'R', 0.5))
B = (13, HA('W', 'T', 286.15, 'P', P, 'R', 0.9))
f.line(x(A[0]), y(A[1]), x(B[0]), y(B[1]), stroke=RED, sw=3, arrow=True)
for (t, w), lab in ((A, 'A  26 °C, 50% RH'), (B, 'B  13 °C, 90% RH')):
    f.circle(x(t), y(w), 6, fill=RED, stroke=INK, sw=1)
f.text(x(A[0]) + 10, y(A[1]) - 8, 'A  26 °C, 50% RH (entering coil)', 12, 'start', 'bold', RED)
f.text(x(B[0]) + 12, y(B[1]) + 18, 'B  13 °C, 90% RH (leaving coil)', 12, 'start', 'bold', RED)
f.text(X0 + 8, Y0 - H + 16, 'Dashed gold: constant wet bulb. Blue: constant RH.', 11, 'start', fill=MUTED)
f.save()

# F1 fan curve and system curve
f = Fig('f1-fan-system-curve', 'The fan operates where its curve crosses the duct system curve', 420)
f.text(360, 28, 'Fan curve, system curve and operating point', 18, 'middle', 'bold')
X0, Y0, W, H = 80, 360, 560, 290
f.line(X0, Y0, X0 + W, Y0); f.line(X0, Y0, X0, Y0 - H)
f.text(X0 + W / 2, Y0 + 24, 'airflow', 13, 'middle'); f.text(X0 + 6, Y0 - H - 10, 'static pressure', 13, 'start')
def fan(q, n=1.0):
    return (1.0 * n * n - 0.55 * (q / n) ** 2)
def pt(q, p): return X0 + q * W, Y0 - p * H
for n, col, lab in ((1.0, INK, 'fan at speed 1'), (1.2, MUTED, 'fan at higher speed')):
    pts = [pt(q / 100, fan(q / 100 * 1.0, n) / 1.5) for q in range(0, 100) if fan(q / 100, n) > 0 and q / 100 < 0.98]
    f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in pts), stroke=col, sw=3, dash=None if n == 1 else '8 5')
    f.text(pts[0][0] + (160 if n > 1 else 6), pts[0][1] - 8, lab, 12, 'start', 'bold', col)
for k, col, lab in ((0.9, BLUE, 'system curve'), (1.6, RED, 'dirty filter')):
    pts = [pt(q / 100, k * (q / 100) ** 2 / 1.5) for q in range(0, 96) if k * (q / 100) ** 2 / 1.5 < 0.95]
    f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in pts), stroke=col, sw=3)
    f.text(pts[-1][0] + 6, pts[-1][1] + 4, lab, 12, 'start', 'bold', col)
qo = math.sqrt(1.0 / (0.55 + 0.9)); f.circle(*pt(qo, 0.9 * qo * qo / 1.5), 7, fill=GOLD, stroke=INK)
f.text(pt(qo, 0)[0], Y0 - 0.9 * qo * qo / 1.5 * H - 16, 'operating point', 12, 'middle', 'bold')
f.text(360, 404, 'Shapes only. Read real fan curves from the manufacturer at the fan speed in use.', 12, 'middle', fill=MUTED)
f.save()

# F1 air-to-air heat exchangers
f = Fig('f1-air-to-air', 'Fixed plate, heat wheel and heat pipe air-to-air heat exchangers', 400)
f.text(360, 28, 'Air-to-air heat exchangers', 18, 'middle', 'bold')
cards = [('Fixed plate', ['Thin plates keep the two', 'air streams apart. Heat', 'passes through the plates.', 'No moving parts. Used in', 'HRVs. Some cores also', 'pass moisture (ERV).']),
         ('Heat wheel', ['A slowly turning wheel', 'picks up heat (and with a', 'desiccant coating, moisture)', 'from one stream and', 'releases it in the other.', 'High effectiveness.']),
         ('Heat pipe', ['Sealed tubes with a', 'refrigerant inside. It boils', 'at the warm end and', 'condenses at the cold end.', 'No pump, no moving parts.', 'Streams fully separate.'])]
for i, (h, rows) in enumerate(cards):
    x0 = 24 + i * 228
    f.rect(x0, 50, 216, 330)
    f.text(x0 + 108, 76, h, 16, 'middle', 'bold', RED)
    cx = x0 + 108
    if i == 0:
        for k in range(6):
            f.line(cx - 50 + k * 20, 100, cx - 50 + k * 20, 200, stroke=MUTED, sw=3)
        f.line(cx - 80, 130, cx + 80, 130, stroke=RED, sw=3, arrow=True)
        f.line(cx + 80, 175, cx - 80, 175, stroke=BLUE, sw=3, arrow=True)
    elif i == 1:
        f.circle(cx, 150, 52, fill=PANEL, stroke=INK, sw=3)
        f.line(cx - 52, 150, cx + 52, 150, stroke=INK, sw=2)
        f.line(cx - 90, 122, cx + 90, 122, stroke=RED, sw=3, arrow=True)
        f.line(cx + 90, 178, cx - 90, 178, stroke=BLUE, sw=3, arrow=True)
        f.path(f'M {cx+40} 100 A 64 64 0 0 1 {cx+62} 140', stroke=INK, sw=2, arrow=True)
    else:
        for k in range(5):
            f.line(cx - 50 + k * 25, 100, cx - 50 + k * 25, 205, stroke=COL if False else '#B5651D', sw=6)
        f.line(cx - 80, 125, cx + 80, 125, stroke=RED, sw=3, arrow=True)
        f.line(cx + 80, 180, cx - 80, 180, stroke=BLUE, sw=3, arrow=True)
        f.line(x0 + 20, 152, x0 + 196, 152, stroke=INK, sw=2, dash='4 3')
    f.lines(x0 + 14, 236, rows, 13, gap=20)
f.save()

# F2 balance point
f = Fig('f2-balance-point', 'Compressor and evaporator capacity against suction temperature, and the balance point', 420)
f.text(360, 28, 'Component balance: where compressor meets evaporator', 18, 'middle', 'bold')
X0, Y0, W, H = 80, 350, 560, 280
f.line(X0, Y0, X0 + W, Y0); f.line(X0, Y0, X0, Y0 - H)
f.text(X0 + W / 2, Y0 + 34, 'evaporating (suction) temperature rises to the right', 13, 'middle')
f.text(40, Y0 - H / 2, 'capacity', 13, 'middle')
def P2(t, c): return X0 + t * W, Y0 - c * H
comp = [P2(t / 100, 0.15 + 0.75 * (t / 100) ** 1.3) for t in range(0, 101, 4)]
evap = [P2(t / 100, 0.95 * (1 - t / 100)) for t in range(0, 101, 4)]
f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in comp), stroke=RED, sw=3)
f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in evap), stroke=BLUE, sw=3)
f.text(*P2(0.62, 0.95), 'compressor: more capacity', 12, 'start', 'bold', RED)
f.text(P2(0.62, 0.95)[0], P2(0.62, 0.95)[1] + 16, 'at higher suction', 12, 'start', 'bold', RED)
f.text(*P2(0.05, 0.98), 'evaporator: more capacity at a larger TD', 12, 'start', 'bold', BLUE)
f.text(P2(0.05, 0.98)[0], P2(0.05, 0.98)[1] + 16, '(lower suction for the same box)', 12, 'start', 'bold', BLUE)
bp = min(range(101), key=lambda t: abs((0.15 + 0.75 * (t / 100) ** 1.3) - 0.95 * (1 - t / 100))) / 100
f.circle(*P2(bp, 0.95 * (1 - bp)), 8, fill=GOLD, stroke=INK)
f.text(P2(bp, 0)[0], P2(bp, 0.95 * (1 - bp))[1] + 30, 'balance point', 13, 'middle', 'bold')
f.line(P2(bp, 0)[0], Y0, P2(bp, 0)[0], P2(bp, 0.95 * (1 - bp))[1], stroke=MUTED, sw=1, dash='4 3')
f.text(360, 404, 'The system runs where the two capacities are equal. A bigger load or a dirty coil moves the point.', 12, 'middle', fill=MUTED)
f.save()

# F2 R-404A cycle on a P-h chart, computed
fl = 'R404A'
f = Fig('f2-pe-r404a', 'R-404A low temperature cycle on a pressure enthalpy chart, computed', 480)
f.text(360, 28, 'R-404A freezer cycle: -30 °C evaporating, 40 °C condensing', 18, 'middle', 'bold')
X0, Y0, W, H = 90, 420, 590, 360
hmin, hmax = 160, 440
pmin, pmax = 80, 3000
def px(h): return X0 + (h - hmin) / (hmax - hmin) * W
def py(p): return Y0 - (math.log10(p) - math.log10(pmin)) / (math.log10(pmax) - math.log10(pmin)) * H
f.line(X0, Y0, X0 + W, Y0); f.line(X0, Y0, X0, Y0 - H)
for p in (100, 200, 500, 1000, 2000):
    f.line(X0, py(p), X0 + W, py(p), stroke='#EFEAE4', sw=1); f.text(X0 - 6, py(p) + 4, str(p), 11, 'end', fill=MUTED)
for h in (200, 250, 300, 350, 400):
    f.text(px(h), Y0 + 16, str(h), 11, 'middle', fill=MUTED)
f.text(X0 + W / 2, Y0 + 38, 'enthalpy, kJ/kg', 13, 'middle'); f.text(40, 250, 'kPa abs', 13, 'middle')
liq, vap = [], []
for k in range(0, 60):
    T = 223.15 + k * 2
    try:
        p = CP.PropsSI('P', 'T', T, 'Q', 0, fl) / 1e3
        hv = CP.PropsSI('H', 'T', T, 'Q', 1, fl) / 1e3
        hl = CP.PropsSI('H', 'T', T, 'Q', 0, fl) / 1e3
    except ValueError:
        break
    if p > pmax or p < pmin:
        continue
    liq.append((px(hl), py(p))); vap.append((px(hv), py(p)))
f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in liq), stroke=INK, sw=2.5)
f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in vap), stroke=INK, sw=2.5)
pe = CP.PropsSI('P', 'T', 243.15, 'Q', 1, fl); pc = CP.PropsSI('P', 'T', 313.15, 'Q', 0, fl)
h1 = CP.PropsSI('H', 'T', 248.15, 'P', pe, fl); s1 = CP.PropsSI('S', 'T', 248.15, 'P', pe, fl)
h2 = CP.PropsSI('H', 'P', pc, 'S', s1, fl); h3 = CP.PropsSI('H', 'T', 308.15, 'P', pc, fl)
pts = [(h3, pc), (h3, pe), (h1, pe), (h2, pc), (h3, pc)]
f.path('M ' + ' L '.join(f'{px(h/1e3):.1f} {py(p/1e3):.1f}' for h, p in pts), stroke=RED, sw=3)
for (h, p), lab, dx, dy in (((h3, pc), '3', -14, -8), ((h3, pe), '4', -14, 18), ((h1, pe), '1', 6, 18), ((h2, pc), '2', 8, -8)):
    f.circle(px(h / 1e3), py(p / 1e3), 5, fill=RED, stroke=INK, sw=1)
    f.text(px(h / 1e3) + dx, py(p / 1e3) + dy, lab, 14, 'middle', 'bold', RED)
f.line(px(h3 / 1e3), Y0 - 20, px(h1 / 1e3), Y0 - 20, stroke=BLUE, sw=2, arrow=True)
f.text((px(h3 / 1e3) + px(h1 / 1e3)) / 2, Y0 - 28, f'refrigerating effect {(h1-h3)/1e3:.0f} kJ/kg', 12, 'middle', 'bold', BLUE)
f.text(px(h2 / 1e3) - 10, py(pc / 1e3) + 34, f'compression {(h2-h1)/1e3:.0f} kJ/kg', 12, 'end', 'bold', RED)
f.text(X0 + 10, Y0 - H + 18, '5 K superheat, 5 K subcooling, ideal compression. Values from CoolProp.', 11, 'start', fill=MUTED)
f.save()

# F2 multi-temperature with EPR
f = Fig('f2-multitemp-epr', 'One compressor serving two evaporators at different temperatures with an EPR valve', 400)
f.text(360, 28, 'Multi-temperature system with an EPR valve', 18, 'middle', 'bold')
f.circle(600, 300, 40, fill=GOLD, stroke=INK); f.text(600, 305, 'COMP', 13, 'middle', 'bold')
f.rect(60, 70, 180, 90, fill='#DDE8FF', stroke=BLUE); f.text(150, 108, 'Cooler evaporator', 13, 'middle', 'bold'); f.text(150, 128, 'box 2 °C', 12, 'middle')
f.rect(60, 220, 180, 90, fill='#DDE8FF', stroke=BLUE); f.text(150, 258, 'Freezer evaporator', 13, 'middle', 'bold'); f.text(150, 278, 'box -20 °C', 12, 'middle')
f.path('M 240 115 L 330 115', stroke=BLUE, sw=4)
f.rect(330, 98, 70, 34, fill=TINT, stroke=INK, r=6); f.text(365, 120, 'EPR', 13, 'middle', 'bold')
f.path('M 400 115 L 480 115 L 480 290 L 560 290', stroke=BLUE, sw=4, arrow=True)
f.path('M 240 265 L 330 265', stroke=BLUE, sw=4)
f.rect(330, 248, 70, 34, fill='#FFFFFF', stroke=INK, r=6); f.text(365, 270, 'check', 12, 'middle', 'bold')
f.path('M 400 265 L 480 265', stroke=BLUE, sw=4)
f.lines(260, 170, ['EPR holds the cooler coil pressure up,', 'so it does not get as cold as the', 'common suction and dry the product.'], 12)
f.lines(260, 320, ['Check valve stops warmer gas from', 'the cooler flowing back into the', 'colder freezer coil when it is idle.'], 12)
f.text(600, 370, 'compressor runs at the', 12, 'middle'); f.text(600, 386, 'lowest suction pressure', 12, 'middle')
f.save()

# F2 chilled water loop
f = Fig('f2-chilled-water', 'A chilled water system: chiller, pump, coils and control valves', 400)
f.text(360, 28, 'Chilled water system', 18, 'middle', 'bold')
f.rect(40, 150, 160, 120, fill='#DDE8FF', stroke=BLUE); f.text(120, 200, 'CHILLER', 15, 'middle', 'bold', BLUE)
f.text(120, 222, 'evaporator cools water', 11, 'middle')
f.circle(270, 120, 22, fill=GOLD, stroke=INK); f.text(270, 125, 'P', 13, 'middle', 'bold')
f.path('M 200 170 L 248 120', stroke=BLUE, sw=4); f.path('M 292 120 L 640 120', stroke=BLUE, sw=4, arrow=True)
f.text(470, 110, 'supply, for example 7 °C', 12, 'middle', 'bold', BLUE)
for i, x0 in enumerate((360, 520)):
    f.rect(x0, 170, 110, 80, fill=PANEL, stroke=INK)
    f.text(x0 + 55, 206, f'AHU {i+1}', 13, 'middle', 'bold'); f.text(x0 + 55, 224, 'coil', 12, 'middle')
    f.line(x0 + 30, 120, x0 + 30, 170, stroke=BLUE, sw=3)
    f.rect(x0 + 20, 136, 20, 18, fill='#FFFFFF', stroke=INK, r=2); f.text(x0 + 46, 150, 'valve', 10, 'start')
    f.line(x0 + 80, 250, x0 + 80, 300, stroke=RED, sw=3)
f.path('M 640 300 L 200 300 L 200 250', stroke=RED, sw=4, arrow=True)
f.text(420, 320, 'return, for example 12 °C', 12, 'middle', 'bold', RED)
f.rect(40, 340, 640, 48, fill=TINT, stroke=GOLD)
f.lines(54, 360, ['Heat carried by water: kW = 4.19 x L/s x temperature difference (K).', 'Imperial: Btu/h = 500 x US gpm x temperature difference (°F).'], 12)
f.save()

# F3 box load components
f = Fig('f3-box-load', 'The parts of a cooler or freezer heat load', 420)
f.text(360, 28, 'Where the heat in a walk-in comes from', 18, 'middle', 'bold')
f.rect(200, 70, 320, 240, fill='#DDE8FF', stroke=INK, sw=6)
f.text(360, 190, 'BOX', 18, 'middle', 'bold', BLUE)
items = [(100, 90, 'Transmission', 'through walls, ceiling, floor'),
         (620, 90, 'Air change', 'warm moist air at the door'),
         (100, 290, 'Product', 'cooling, freezing, respiration'),
         (620, 290, 'Miscellaneous', 'people, lights, fans, defrost')]
for x0, y0, h, s in items:
    f.rect(x0 - 90, y0 - 26, 180, 60, fill=TINT, stroke=GOLD)
    f.text(x0, y0, h, 14, 'middle', 'bold', RED); f.text(x0, y0 + 20, s, 11, 'middle')
    f.line(x0 + (70 if x0 < 360 else -70), y0 + (34 if y0 < 200 else -26), 360 + (-60 if x0 < 360 else 60), 190 + (-40 if y0 < 200 else 40), stroke=RED, sw=2, arrow=True)
f.rect(40, 340, 640, 64, fill=PANEL)
f.lines(54, 362, ['Add the four parts for 24 hours, then divide by the hours the system can actually run,', 'allowing time for defrost. The result is the capacity to select.'], 13)
f.save()
print('ok')
