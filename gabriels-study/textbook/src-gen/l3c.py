"""Level 3, Line C figures. Refrigerant properties computed with CoolProp (R134a)."""
from pathlib import Path
import fig
from fig import *
import CoolProp.CoolProp as CP

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level3/figs')

# C3 permitted gas job flow (Gas Safety Regulation s.34 and Technical Safety BC directive D-GA-2015-03)
f = Fig('c3-gas-permit-flow', 'Permit, phases, notification of completion and service for a gas job in BC', 360)
f.text(360, 28, 'A permitted gas job, start to service', 20, 'middle', 'bold')
steps = [('Permit', 'contractor', 'takes it out'), ('Rough-in', 'piping, venting,', 'pressure test'), ('Notify', 'before next', 'phase starts'),
         ('Final', 'appliance set,', 'connected, tested'), ('Notify', 'completion', 'form'), ('Service', 'may now be', 'put in service')]
for i, (h, a, b) in enumerate(steps):
    x = 20 + i * 117
    gold = h == 'Notify'
    f.rect(x, 80, 104, 110, fill=TINT if gold else PANEL, stroke=GOLD if gold else LINE)
    f.text(x + 52, 110, h, 15, 'middle', 'bold')
    f.text(x + 52, 140, a, 11, 'middle', fill=MUTED); f.text(x + 52, 158, b, 11, 'middle', fill=MUTED)
    if i < 5: f.arrow(x + 106, 135, x + 116, 135, stroke=INK)
f.rect(40, 220, 640, 120, fill='#FFFFFF', stroke=LINE)
f.lines(54, 246, ['Notify each phase immediately: before it goes into service and before the next phase starts.',
                  'Notify at least within 180 days of the permit or of the last assessment request.',
                  'Technical Safety BC decides whether to inspect. In some cities the city issues gas permits.',
                  'Without the required notification the system is not authorized to go into service.'], 12, gap=22)
f.save()

# C5 contract documents
f = Fig('c5-contract-docs', 'The contract documents, the order a mechanic reads the specification, and how RFIs and change orders enter', 420)
f.text(360, 28, 'The contract documents', 20, 'middle', 'bold')
docs = [('Agreement', 'parties, work, price, time'), ('General conditions', 'terms, changes, disputes'), ('Drawings', 'where, how big, connections'), ('Specifications', 'products, methods, tests')]
for i, (h, s) in enumerate(docs):
    x = 20 + i * 172
    f.rect(x, 60, 160, 80, fill=PANEL, stroke=LINE); f.text(x + 80, 92, h, 14, 'middle', 'bold'); f.text(x + 80, 116, s, 11, 'middle', fill=MUTED)
f.text(360, 172, 'Specifications by MasterFormat division: read in this order (example)', 13, 'middle', 'bold')
divs = [('23', 'HVAC'), ('01', 'General requirements'), ('25', 'Integrated automation'), ('26', 'Electrical'), ('22', 'Plumbing')]
for i, (n, s) in enumerate(divs):
    x = 30 + i * 134
    f.rect(x, 186, 124, 56, fill=TINT if i == 0 else '#FFFFFF', stroke=GOLD if i == 0 else LINE)
    f.text(x + 62, 210, 'Division ' + n, 13, 'middle', 'bold'); f.text(x + 62, 230, s, 11, 'middle', fill=MUTED)
f.rect(60, 270, 270, 120, fill='#FFFFFF', stroke=BLUE)
f.text(195, 296, 'RFI: asks', 15, 'middle', 'bold', fill=BLUE)
f.lines(195, 322, ['a written question to the designer', 'when documents are unclear or', 'conflict. Send it before you build.'], 12, gap=18, anchor='middle', fill=INK)
f.rect(390, 270, 270, 120, fill='#FFFFFF', stroke=RED)
f.text(525, 296, 'Change order: changes', 15, 'middle', 'bold', fill=RED)
f.lines(525, 322, ['a signed agreement that changes the', 'work, the price or the time. No extra', 'work on a verbal request.'], 12, gap=18, anchor='middle', fill=INK)
f.arrow(332, 330, 388, 330, stroke=INK)
f.save()

# C8 capacity steps
f = Fig('c8-capacity-steps', 'Compressor capacity steps by unloading, staging and speed, worked example 3', 380)
f.text(360, 28, 'Three ways to step compressor capacity', 20, 'middle', 'bold')
def bars(x0, title, vals, labs, full):
    f.text(x0 + 100, 66, title, 14, 'middle', 'bold')
    for i, (v, l) in enumerate(zip(vals, labs)):
        x = x0 + 10 + i * 64; h = v / full * 200
        f.rect(x, 290 - h, 50, h, fill=GOLD if i == 0 else TINT, stroke=INK, sw=1.5, r=2)
        f.text(x + 25, 284 - h, f'{v:g} kW', 11, 'middle', 'bold'); f.text(x + 25, 308, l, 11, 'middle', fill=MUTED)
bars(20, 'Unloaders (45 kW)', [45, 30, 15], ['6 cyl', '4 cyl', '2 cyl'], 45)
bars(260, '3 equal compressors', [45, 30, 15], ['3 on', '2 on', '1 on'], 45)
bars(500, 'Variable speed (30 kW)', [30, 25, 20], ['60 Hz', '50 Hz', '40 Hz'], 45)
f.line(20, 290, 700, 290, stroke=INK, sw=1.5)
f.rect(40, 326, 640, 40, fill='#FFFFFF', stroke=LINE)
f.text(360, 351, 'Capacity taken as in proportion to working cylinders, compressors or speed. Example values.', 12, 'middle')
f.save()

# C8 liquid suction heat exchanger
fl = 'R134a'
Pc = CP.PropsSI('P', 'T', 313.15, 'Q', 0, fl); Pe = CP.PropsSI('P', 'T', 263.15, 'Q', 1, fl)
dh = (CP.PropsSI('H', 'T', 313.15, 'Q', 0, fl) - CP.PropsSI('H', 'T', 308.15, 'P', Pc, fl)) / 1000
hvi = CP.PropsSI('H', 'T', 268.15, 'P', Pe, fl)
tvo = CP.PropsSI('T', 'H', hvi + dh * 1000, 'P', Pe, fl) - 273.15
f = Fig('c8-lshx', 'Liquid suction heat exchanger in counterflow, R-134a, worked example 4', 340)
f.text(360, 28, 'Liquid suction heat exchanger (R-134a)', 20, 'middle', 'bold')
f.rect(210, 110, 300, 110, fill=PANEL, stroke=INK, r=12)
f.line(180, 140, 540, 140, stroke=RED, sw=8); f.arrow(500, 140, 542, 140, stroke=RED, sw=3)
f.line(540, 190, 180, 190, stroke=BLUE, sw=8); f.arrow(220, 190, 178, 190, stroke=BLUE, sw=3)
f.text(170, 145, 'liquid in 40°C', 13, 'end', 'bold', fill=RED); f.text(550, 145, 'liquid out 35°C', 13, weight='bold', fill=RED)
f.text(550, 195, 'suction in −5°C', 13, weight='bold', fill=BLUE); f.text(170, 195, f'suction out {tvo:.1f}°C', 13, 'end', 'bold', fill=BLUE)
f.text(360, 170, f'{dh:.1f} kJ/kg passes from the liquid to the vapour', 13, 'middle', 'bold')
f.rect(40, 248, 640, 76, fill='#FFFFFF', stroke=LINE)
f.lines(54, 272, ['Condensing 40°C, evaporating −10°C. Refrigerating effect 140.5 to 147.9 kJ/kg, about 5% more.',
                  'Vapour has a lower specific heat than liquid, so it warms 8.7 K while the liquid cools 5 K. Example values.'], 12, gap=22)
f.save()
print('dh', round(dh, 2), 'tvo', round(tvo, 2))
