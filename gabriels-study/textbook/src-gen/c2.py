import sys, math; sys.path.insert(0, '/tmp/tb')
from fig import *
import CoolProp.CoolProp as CP

# line types
f = Fig('c2-line-types', 'The alphabet of lines used on drawings', 400)
f.text(360, 30, 'The alphabet of lines', 20, 'middle', 'bold')
rows = [('Object line', 'visible edges, thick and solid', dict(sw=4)),
        ('Hidden line', 'edges you cannot see, short dashes', dict(sw=2, dash='10 6')),
        ('Centre line', 'centres of pipes and holes, long and short dashes', dict(sw=1.5, dash='30 6 6 6')),
        ('Phantom line', 'other positions or nearby parts, long and two short', dict(sw=1.5, dash='30 6 6 6 6 6')),
        ('Extension line', 'carries an edge out to the dimension, thin', dict(sw=1)),
        ('Dimension line', 'thin, with arrowheads, carries the size', dict(sw=1)),
        ('Border line', 'frames the sheet, heaviest line', dict(sw=6))]
for i, (a, b, kw) in enumerate(rows):
    y = 70 + i * 46
    f.text(30, y + 5, a, 15, weight='bold')
    if a == 'Dimension line':
        f.arrow(200, y, 330, y, sw=1); f.arrow(330, y, 200, y, sw=1); f.text(265, y - 6, '1200', 12, 'middle')
    else:
        f.line(200, y, 330, y, **kw)
    f.text(350, y + 5, b, 13)
f.save()

# ortho to iso
f = Fig('c2-ortho-to-iso', 'A simple piping run shown in plan, elevation and isometric', 460)
f.text(360, 30, 'Orthographic views and the isometric', 20, 'middle', 'bold')
f.rect(20, 50, 300, 180, fill=PANEL); f.text(170, 74, 'PLAN (looking down)', 14, 'middle', 'bold')
f.line(50, 180, 180, 180, stroke=BLUE, sw=6); f.line(180, 180, 180, 100, stroke=BLUE, sw=6)
f.circle(180, 180, 7, fill=INK)
f.text(115, 202, 'A to B', 12, 'middle'); f.text(196, 140, 'B to C', 12, 'start')
f.circle(180, 100, 9, fill='#FFFFFF', stroke=BLUE, sw=3); f.text(200, 104, 'riser up at C to D', 12)
f.rect(20, 250, 300, 190, fill=PANEL); f.text(170, 274, 'FRONT ELEVATION', 14, 'middle', 'bold')
f.line(50, 400, 180, 400, stroke=BLUE, sw=6); f.line(180, 400, 180, 300, stroke=BLUE, sw=6)
f.text(115, 422, 'A to B', 12, 'middle'); f.text(196, 350, 'riser', 12)
f.rect(340, 50, 360, 390, fill=TINT, stroke=GOLD); f.text(520, 74, 'ISOMETRIC', 14, 'middle', 'bold')
c, s = math.cos(math.radians(30)), math.sin(math.radians(30))
O = (420, 290)
def iso(x, y, z):
    return (O[0] + (x - y) * c, O[1] + (x + y) * s - z)
p = [iso(0, 0, 0), iso(150, 0, 0), iso(150, -110, 0), iso(150, -110, 120)]
for a, b in zip(p, p[1:]):
    f.line(a[0], a[1], b[0], b[1], stroke=BLUE, sw=6)
for q in p[1:3]:
    f.circle(q[0], q[1], 7, fill=INK)
f.text(p[0][0] - 8, p[0][1] + 18, 'A', 14, 'end', 'bold')
f.text(p[1][0] + 10, p[1][1] + 6, 'B', 14, 'start', 'bold')
f.text(p[2][0] + 10, p[2][1] + 4, 'C', 14, 'start', 'bold')
f.text(p[3][0] + 10, p[3][1], 'D', 14, 'start', 'bold')
f.lines(360, 100, ['Axes are drawn at 30 degrees. Vertical', 'stays vertical. Lengths are true scale.'], 12, fill=MUTED)
f.save()

# safety group matrix
f = Fig('c3-safety-groups', 'Refrigerant safety classification: toxicity letter and flammability number', 400)
f.text(360, 30, 'Refrigerant safety groups (ASHRAE 34, used by CSA B52)', 18, 'middle', 'bold')
Y, H = 70, 64
CX = (330, 570)
f.text(CX[0], 62, 'Lower toxicity: A', 14, 'middle', 'bold', GREEN)
f.text(CX[1], 62, 'Higher toxicity: B', 14, 'middle', 'bold', RED)
cells = [('3', 'Higher flammability', 'A3: R-290, R-600a', 'B3'),
         ('2', 'Flammable', 'A2: R-152a', 'B2'),
         ('2L', 'Lower flammability', 'A2L: R-32, R-1234yf', 'B2L: R-717 ammonia'),
         ('1', 'No flame spread', 'A1: R-134a, R-410A, R-744', 'B1: R-123')]
fills = ['#FAE8E9', '#FDEBD9', '#FFF8E6', '#E8F3EA']
for i, (n, d, a, b) in enumerate(cells):
    y = Y + 10 + i * H
    f.text(30, y + 34, n, 22, 'start', 'bold')
    f.text(72, y + 34, d, 13)
    for k, t in enumerate((a, b)):
        f.rect(CX[k] - 115, y, 230, H - 8, fill=fills[i], stroke=LINE)
        f.text(CX[k], y + 34, t, 13, 'middle')
f.text(360, 370, 'Flammability rises toward the top. Toxicity rises to the right.', 13, 'middle', fill=MUTED)
f.text(360, 390, 'Older code editions grouped these as Group 1 (A1), Group 2 and Group 3 (highly flammable).', 12, 'middle', fill=MUTED)
f.save()

# PE chart with cycle
f = Fig('c6-pe-chart', 'Pressure enthalpy chart for R-134a with a simple saturated cycle plotted', 520)
f.text(360, 28, 'P-h chart, R-134a, with a basic cycle', 20, 'middle', 'bold')
X0, Y0, W, H = 90, 470, 590, 410
hmin, hmax = 140, 460
import math as m
pmin, pmax = 40, 4500
def px(h): return X0 + (h - hmin) / (hmax - hmin) * W
def py(p): return Y0 - (m.log10(p) - m.log10(pmin)) / (m.log10(pmax) - m.log10(pmin)) * H
f.line(X0, Y0, X0 + W, Y0); f.line(X0, Y0, X0, Y0 - H)
for p in (50, 100, 200, 500, 1000, 2000):
    f.line(X0, py(p), X0 + W, py(p), stroke='#EFEAE4', sw=1); f.text(X0 - 6, py(p) + 4, str(p), 11, 'end', fill=MUTED)
for h in (150, 200, 250, 300, 350, 400, 450):
    f.text(px(h), Y0 + 16, str(h), 11, 'middle', fill=MUTED)
f.text(X0 + W / 2, Y0 + 40, 'enthalpy h, kJ/kg', 13, 'middle')
f.text(34, 250, 'P, kPa abs', 13, 'middle')
fl = 'R134a'
Tc = CP.PropsSI('Tcrit', fl)
liq, vap = [], []
for T in [233.15 + k * 2 for k in range(0, 100) if 233.15 + k * 2 < Tc - 0.5] + [Tc - 0.3]:
    p = CP.PropsSI('P', 'T', T, 'Q', 0, fl) / 1e3
    liq.append((px(CP.PropsSI('H', 'T', T, 'Q', 0, fl) / 1e3), py(p)))
    vap.append((px(CP.PropsSI('H', 'T', T, 'Q', 1, fl) / 1e3), py(p)))
d = 'M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in liq + vap[::-1])
f.path(d, stroke=INK, sw=2.5)
f.text(px(185), py(1700), 'subcooled', 13, 'middle', fill=BLUE); f.text(px(185), py(1700) + 16, 'liquid', 13, 'middle', fill=BLUE)
f.text(px(320), py(80), 'liquid and vapour mixture', 13, 'middle', fill=MUTED)
f.text(px(440), py(160), 'superheated', 13, 'middle', fill=RED); f.text(px(440), py(160) + 16, 'vapour', 13, 'middle', fill=RED)
Pe, Pc = 200.6, 1016.6
h1, h2, h3 = 396.9, 431.6, 249.0
pts = [(h3, Pc), (h3, Pe), (h1, Pe), (h2, Pc), (h3, Pc)]
cols = [BLUE, BLUE, RED, RED]
for i in range(4):
    (a, b), (c2, d2) = pts[i], pts[i + 1]
    f.line(px(a), py(b), px(c2), py(d2), stroke=cols[i] if i != 1 else BLUE, sw=4, dash='10 5' if i == 0 else None)
for lab, (a, b), dx, dy, anc in (('4', (h3, Pe), -10, 16, 'end'), ('1', (h1, Pe), 10, 18, 'start'), ('2', (h2, Pc), 10, -6, 'start'), ('3', (h3, Pc), -10, -6, 'end')):
    f.circle(px(a), py(b), 5, fill=INK)
    f.text(px(a) + dx, py(b) + dy, lab, 15, anc, 'bold')
f.text(px(320), py(Pe) + 20, 'evaporation, -10°C', 12, 'middle', fill=BLUE)
f.text(px(320), py(Pc) - 8, 'condensation, 40°C', 12, 'middle', fill=RED)
f.text(px(h3) - 8, py(450), 'metering', 12, 'end', fill=BLUE)
f.text(px(h2) + 8, py(450), 'compression', 12, 'start', fill=RED)
f.save()

# refrigerant numbering
f = Fig('c3-refrigerant-numbering', 'Decoding a methane or ethane series refrigerant number', 300)
f.text(360, 30, 'Reading a refrigerant number: R-134a', 20, 'middle', 'bold')
for i, (dig, top, bot) in enumerate((('1', 'carbons minus 1', '2 carbon atoms'), ('3', 'hydrogens plus 1', '2 hydrogen atoms'), ('4', 'fluorines', '4 fluorine atoms'))):
    x = 150 + i * 160
    f.rect(x - 50, 60, 100, 90, fill=TINT, stroke=GOLD)
    f.text(x, 124, dig, 44, 'middle', 'bold')
    f.text(x, 176, top, 14, 'middle', 'bold'); f.text(x, 198, bot, 13, 'middle', fill=MUTED)
f.text(620, 124, 'a', 40, 'middle', 'bold', MUTED); f.text(620, 176, 'isomer', 14, 'middle', 'bold'); f.text(620, 198, 'letter', 13, 'middle', fill=MUTED)
f.text(360, 240, 'Formula CH₂FCF₃. Any spaces left on the carbons are filled with chlorine.', 14, 'middle')
f.text(360, 264, '400 series: zeotropic blends.  500 series: azeotropes.  700 series: inorganic, 700 plus the molecular mass.', 12, 'middle', fill=MUTED)
f.save()

# thread tape
f = Fig('c7-thread-tape', 'Wrap thread seal tape in the direction of the threads', 300)
f.text(360, 30, 'Thread sealant done right', 20, 'middle', 'bold')
f.rect(80, 120, 300, 70, fill='#C9C9C9', stroke=INK, r=2)
for k in range(14):
    x = 230 + k * 11
    f.line(x, 120, x + 8, 190, stroke=MUTED, sw=1.5)
f.rect(230, 116, 110, 78, fill='#FFFFFF', stroke=MUTED, r=2, dash='4 3')
f.path('M 360 100 C 420 100 420 210 360 210', stroke=BLUE, sw=3, arrow=True)
f.text(440, 130, 'Looking at the pipe end, wrap', 14)
f.text(440, 150, 'clockwise, the way the fitting', 14)
f.text(440, 170, 'turns on, so it does not unwind.', 14)
f.lines(80, 230, ['Leave the first thread bare so no tape or paste gets into the system.', 'Paste goes on the male threads only. Never on flare or compression seats.'], 13)
f.save()
print('ok')
