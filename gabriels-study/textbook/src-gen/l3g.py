"""Level 3, Line G figures. Values are the worked examples in 05-g.md (labelled as example values)."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level3/figs')
TON = 3.517

# G2 selection, worked example 1
load, sens = 19.3, 15.7
f = Fig('g2-selection', 'Load of 19.3 kW compared with nominal 5, 6 and 7 ton units', 420)
f.text(360, 28, 'Matching a unit to the load', 19, 'middle', 'bold')
X0, X1, Y0 = 90, 500, 330
sx = lambda kw: X0 + kw / 28 * (X1 - X0)
f.line(X0, Y0, X1, Y0, sw=1.5)
for kw in range(0, 29, 4):
    f.line(sx(kw), Y0, sx(kw), Y0 + 5); f.text(sx(kw), Y0 + 20, f'{kw}', 11, 'middle')
f.text((X0 + X1) / 2, Y0 + 42, 'capacity, kW', 12, 'middle', 'bold')
rows = [('load', load, RED, f'{load} kW = {load / TON:.2f} tons')]
for t in (5, 6, 7):
    cap = t * TON
    rows.append((f'{t} ton', cap, BLUE if t != 6 else GREEN, f'{cap:.1f} kW nominal, {cap / load:.2f} of load'))
for i, (n, kw, c, s) in enumerate(rows):
    y = 70 + i * 62
    f.text(X0 - 10, y + 24, n, 13, 'end', 'bold')
    f.rect(X0, y, sx(kw) - X0, 34, fill=c, stroke=INK, r=3)
    f.text(max(sx(kw), sx(load)) + 8, y + 22, s, 12, weight='bold')
f.line(sx(load), 60, sx(load), Y0, stroke=RED, sw=2, dash='6 4')
f.text(sx(load) - 4, 56, 'design load', 11, 'end', fill=RED)
f.text(X0, 404, 'Example values. Confirm capacity in the performance table at the design conditions, not the nominal size.', 11, fill=MUTED)
f.save()

# G2 placement of a rooftop unit
f = Fig('g2-placement', 'Rooftop unit on a curb with clearances, restraint, condensate trap, disconnect and gas', 470)
f.text(360, 28, 'Placing a rooftop unit', 19, 'middle', 'bold')
f.rect(40, 330, 640, 22, fill=LINE, stroke=INK, r=0); f.text(60, 346, 'roof deck', 11, weight='bold')
for x in (120, 360, 600):
    f.rect(x - 8, 352, 16, 80, fill=PANEL, stroke=INK, r=0)
f.text(360, 446, 'roof structure (joists or beams) carries the load', 11, 'middle', fill=MUTED)
f.rect(220, 290, 280, 40, fill=TINT, stroke=INK, r=2); f.text(360, 315, 'roof curb, shimmed level', 12, 'middle', 'bold')
f.rect(200, 150, 320, 140, fill='#FFFFFF', stroke=INK); f.text(360, 215, 'rooftop unit', 15, 'middle', 'bold')
f.text(360, 235, '450 kg operating weight', 12, 'middle', fill=MUTED)
for x in (210, 510):
    f.line(x, 290, x - 18, 330, stroke=RED, sw=3)
f.arrow(190, 372, 206, 326, stroke=RED, sw=1.5)
f.text(140, 386, 'seismic restraint and', 11, weight='bold', fill=RED)
f.text(140, 400, 'anchors as designed', 11, weight='bold', fill=RED)
f.arrow(200, 120, 120, 120, stroke=BLUE); f.arrow(520, 120, 600, 120, stroke=BLUE)
f.text(360, 124, 'service clearance on the sides the manufacturer names', 11, 'middle', 'bold', fill=BLUE)
f.line(120, 110, 120, 140, stroke=BLUE); f.line(600, 110, 600, 140, stroke=BLUE)
f.path('M 520 270 L 548 270 L 548 300 L 566 300 L 566 270 L 580 270 L 600 280', stroke=BLUE, sw=3)
f.text(610, 270, 'condensate trap', 11, weight='bold', fill=BLUE)
f.text(610, 284, 'and drain', 11, fill=BLUE)
f.rect(560, 180, 46, 56, fill=PANEL, stroke=INK); f.text(583, 212, 'disc.', 11, 'middle', 'bold')
f.text(612, 200, 'disconnect', 11, weight='bold'); f.text(612, 214, 'within sight', 11, fill=MUTED)
f.line(200, 200, 160, 200, stroke=GOLD, sw=4); f.line(160, 200, 160, 330, stroke=GOLD, sw=4)
f.text(96, 176, 'gas connection', 11, weight='bold'); f.text(96, 190, 'by gas fitter', 11, fill=MUTED)
f.rect(40, 150, 40, 180, fill=PANEL, stroke=INK, r=0); f.text(60, 142, 'safe access', 11, 'middle', 'bold')
for y in range(170, 330, 22):
    f.line(40, y, 80, y, stroke=INK, sw=1.5)
f.text(360, 70, 'level within the manufacturer limit, curb in before roofing', 12, 'middle', fill=MUTED)
f.save()

# G2 utilities and condensate, worked example 3
f = Fig('g2-utilities', 'Nameplate MCA and MOP, disconnect, gas supply, and condensate drain or pump', 460)
f.text(360, 28, 'Verifying utilities and condensate drainage', 19, 'middle', 'bold')
f.rect(40, 60, 250, 150, fill='#FFFFFF', stroke=INK)
f.text(165, 84, 'unit nameplate', 13, 'middle', 'bold')
f.lines(56, 108, ['voltage, phase, frequency', 'MCA: sizes the conductors', 'MOP: largest breaker or fuse', 'gas type and input', 'refrigerant and charge'], 12, gap=20)
f.rect(330, 60, 350, 150, fill=PANEL, stroke=LINE)
f.text(505, 84, 'confirm before ordering', 13, 'middle', 'bold')
f.lines(346, 108, ['supply matches the nameplate (electrician)', 'disconnect within sight of the unit', 'gas pressure and pipe capacity (gas fitter)', 'water and drains where needed', 'a place for the condensate to go'], 12, gap=20)
f.rect(60, 250, 120, 60, fill='#FFFFFF', stroke=INK); f.text(120, 285, 'coil pan', 12, 'middle', 'bold')
f.path('M 180 290 L 200 290 L 200 320 L 218 320 L 218 290 L 232 290', stroke=BLUE, sw=3)
f.text(209, 340, 'trap', 11, 'middle', fill=BLUE)
f.line(232, 290, 560, 330, stroke=BLUE, sw=3)
f.text(400, 296, 'slope at least 1 in 100', 12, 'middle', 'bold', fill=BLUE)
f.line(232, 360, 560, 360, stroke=MUTED, sw=1.5, dash='4 3')
f.text(400, 378, '12 m run, fall at least 120 mm', 12, 'middle', 'bold')
f.rect(560, 316, 60, 30, fill=PANEL, stroke=INK); f.text(590, 336, 'drain', 11, 'middle', 'bold')
f.text(60, 410, 'No drain low enough? A condensate pump: chosen for at least 4.7 L/h and the lift,', 12, weight='bold', fill=RED)
f.text(60, 428, 'with its float safety switch wired to stop the cooling if the water rises.', 12, weight='bold', fill=RED)
f.text(60, 450, 'Example values from worked example 3.', 11, fill=MUTED)
f.save()

# G2 material take-off, worked example 4
L, waste, base, per = 18, 0.10, 7.5, 30
f = Fig('g2-takeoff', 'Example material take-off for a split heat pump grouped by section', 490)
f.text(360, 28, 'Material take-off for a split heat pump (example list)', 19, 'middle', 'bold')
cols = (50, 300, 390, 450)
hdr = ('item', 'quantity', 'unit', 'note')
f.rect(40, 50, 640, 28, fill=INK, stroke=INK, r=0)
for x, h in zip(cols, hdr):
    f.text(x, 69, h, 12, weight='bold', fill='#FFFFFF')
items = [
    ('Equipment', None),
    ('heat pump outdoor unit', '1', 'ea', 'per schedule'),
    ('air handler', '1', 'ea', 'per schedule'),
    ('Refrigerant piping', None),
    ('line set, pre-insulated', f'{L * (1 + waste):.1f}', 'm', f'{L} m + 10%, order 20 m'),
    ('added refrigerant', f'{(L - base) * per:.0f}', 'g', f'({L} - {base}) m x {per} g/m'),
    ('Condensate', None),
    ('drain pipe and trap', '1', 'lot', 'slope 1 in 100'),
    ('Electrical and controls', None),
    ('disconnect, thermostat wire', '1', 'lot', 'MCA and MOP from nameplate'),
    ('Supports and restraint', None),
    ('pad or stand, line hangers', '1', 'lot', 'seismic where required'),
    ('Consumables and rentals', None),
    ('brazing rod, nitrogen, sealant', '1', 'lot', 'plus lift if needed'),
]
y = 96
for row in items:
    if row[1] is None:
        f.rect(40, y - 15, 640, 22, fill=TINT, stroke=LINE, r=0)
        f.text(50, y, row[0], 12, weight='bold')
    else:
        for x, s in zip(cols, row):
            f.text(x + (10 if x == 50 else 0), y, s, 12)
    y += 26
f.text(40, y + 8, 'Measure to scale, count fittings at every change of direction, add a waste factor, check twice.', 11, fill=MUTED)
f.save()
print('ok')
