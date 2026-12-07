import sys; sys.path.insert(0, '/tmp/tb')
from fig import *

# A1 hazard map
f = Fig('a1-hazard-map', 'Short term and long term hazards on an HVAC/R job site', 430)
f.text(360, 34, 'Two kinds of hazard', 20, 'middle', 'bold')
f.rect(20, 56, 330, 350, fill=TINT, stroke=GOLD)
f.text(185, 86, 'Short term: hurts you today', 17, 'middle', 'bold', RED)
rows = [('Confined space', 'low oxygen, toxic gas, engulfment'),
        ('Elevations', 'falls from roofs, ladders, lifts'),
        ('Electrical', 'shock, arc flash, burns'),
        ('Compressed gas', 'cylinder rupture, frostbite'),
        ('Flammable material', 'fire, explosion during hot work'),
        ('Air quality', 'refrigerant displaces oxygen')]
for i, (a, b) in enumerate(rows):
    y = 122 + i * 46
    f.circle(44, y - 5, 7, fill=RED, stroke=RED)
    f.text(60, y, a, 15, weight='bold')
    f.text(60, y + 19, b, 13, fill=MUTED)
f.rect(370, 56, 330, 350, fill=PANEL, stroke=LINE)
f.text(535, 86, 'Long term: hurts you over years', 17, 'middle', 'bold', BLUE)
rows = [('Respiratory disease', 'dust, fumes, mould, solvents'),
        ('Repetitive strain', 'awkward lifts, vibration, reaching'),
        ('Hearing loss', 'compressors, saws, grinders'),
        ('Chemical exposure', 'oils, acids, cleaners, fluxes')]
for i, (a, b) in enumerate(rows):
    y = 122 + i * 46
    f.circle(394, y - 5, 7, fill=BLUE, stroke=BLUE)
    f.text(410, y, a, 15, weight='bold')
    f.text(410, y + 19, b, 13, fill=MUTED)
f.lines(390, 330, ['The damage builds slowly and', 'often cannot be undone.'], 14, fill=INK, italic=True)
f.save()

# A1 WHMIS label
f = Fig('a1-whmis-label', 'The parts of a WHMIS supplier label', 470)
f.text(360, 32, 'Reading a WHMIS supplier label', 20, 'middle', 'bold')
f.rect(70, 52, 380, 400, fill='#FFFFFF', stroke=RED, sw=5, r=2)
f.text(90, 86, 'PRODUCT IDENTIFIER', 16, weight='bold')
for i in range(3):
    x = 100 + i * 70
    f.poly([(x + 28, 100), (x + 56, 128), (x + 28, 156), (x, 128)], fill='#FFFFFF', stroke=RED, sw=3)
    f.text(x + 28, 134, ['flame', 'gas', 'health'][i], 11, 'middle')
f.text(90, 184, 'DANGER', 18, weight='bold', fill=RED)
f.lines(90, 210, ['Hazard statements', 'Precautionary statements', 'Supplemental information'], 14)
f.text(90, 296, 'Supplier name, address, phone', 14)
f.rect(84, 316, 352, 120, fill=PANEL, stroke=LINE, r=2)
f.lines(96, 342, ['The label is in English and French.', 'Missing or unreadable label: do not', 'use the product until a workplace', 'label is made from the SDS.'], 13, fill=MUTED)
labs = [(326, 82, 'Product identifier: the name on the SDS'),
        (300, 128, 'Pictograms: red diamond, black symbol'),
        (160, 184, 'Signal word: Danger or Warning'),
        (260, 216, 'Statements: what it does, how to stay safe'),
        (300, 292, 'Supplier: who to call')]
for i, (x, y, s) in enumerate(labs):
    f.line(x, y - 5, 462, 90 + i * 44, stroke=MUTED, sw=1.2)
    f.lines(466, 94 + i * 44, s.split(': '), 13)
f.save()

# A1 elevation: three points of contact and fall hazards
f = Fig('a1-elevation-hazards', 'Hazards and precautions when working at elevation', 400)
f.text(360, 32, 'Working at elevation', 20, 'middle', 'bold')
f.rect(30, 300, 420, 14, fill=LINE, stroke=LINE)
f.text(40, 336, 'grade', 13, fill=MUTED)
f.rect(240, 120, 210, 180, fill=PANEL, stroke=INK)
f.rect(232, 110, 226, 12, fill=MUTED, stroke=MUTED, r=1)
f.text(345, 150, 'building', 13, 'middle', fill=MUTED)
f.text(345, 170, 'roof 3 m above grade', 13, 'middle', fill=MUTED)
f.rect(300, 80, 80, 30, fill=TINT, stroke=GOLD)
f.text(340, 100, 'RTU', 14, 'middle', 'bold')
for k in range(9):
    y = 300 - k * 24
    f.line(150 + k * 6, y, 190 + k * 6, y, sw=3)
f.line(150, 300, 204, 84, sw=3); f.line(190, 300, 244, 84, sw=3)
f.text(120, 200, 'ladder', 13, 'end')
f.text(120, 218, 'tied off', 13, 'end')
f.text(120, 236, '1 m past edge', 13, 'end')
f.arrow(60, 260, 60, 300, stroke=RED)
f.text(68, 254, 'h', 15, weight='bold', fill=RED)
f.lines(480, 80, ['Hazards', ], 16, weight='bold', fill=RED)
f.lines(480, 104, ['falls from the edge', 'skylights and openings', 'dropped tools below', 'wet, icy or windy roofs', 'overhead power lines'], 14)
f.lines(480, 222, ['Precautions', ], 16, weight='bold', fill=GREEN)
f.lines(480, 246, ['guardrails or warning line', 'fall arrest or restraint', 'three points of contact', 'tool lanyards, barricade', 'below, check the weather'], 14)
f.save()
print('ok')

# A2 PPE head to toe
f = Fig('a2-ppe-head-to-toe', 'Personal protective equipment from head to toe', 470)
f.text(360, 32, 'PPE from head to toe', 20, 'middle', 'bold')
cx = 250
f.circle(cx, 96, 30, fill=PANEL)
f.path(f'M {cx-38} 80 Q {cx} 30 {cx+38} 80 Z', fill=GOLD, stroke=INK)
f.rect(cx - 24, 88, 48, 12, fill='#DDE8FF', stroke=INK, r=3)
f.path(f'M {cx-45} 140 L {cx+45} 140 L {cx+55} 280 L {cx-55} 280 Z', fill='#FFEBB2', stroke=INK)
f.line(cx - 45, 170, cx + 45, 170, stroke='#C0C0C0', sw=6)
f.line(cx - 50, 230, cx + 50, 230, stroke='#C0C0C0', sw=6)
f.path(f'M {cx-45} 140 L {cx-85} 260', sw=14, stroke=PANEL); f.path(f'M {cx+45} 140 L {cx+85} 260', sw=14, stroke=PANEL)
f.circle(cx - 87, 268, 11, fill=GOLD); f.circle(cx + 87, 268, 11, fill=GOLD)
f.rect(cx - 50, 280, 40, 120, fill=PANEL, stroke=INK, r=2); f.rect(cx + 10, 280, 40, 120, fill=PANEL, stroke=INK, r=2)
f.rect(cx - 58, 400, 52, 22, fill=INK, stroke=INK, r=4); f.rect(cx + 6, 400, 52, 22, fill=INK, stroke=INK, r=4)
f.circle(cx - 34, 98, 7, fill=RED, stroke=INK)
items = [(cx + 20, 60, 'Hard hat: falling objects, bumps'),
         (cx + 22, 94, 'Safety glasses or goggles, face shield'),
         (cx - 34, 98, 'Hearing protection: plugs or muffs'),
         (cx + 40, 170, 'High visibility vest or shirt'),
         (cx + 87, 268, 'Gloves matched to the task'),
         (cx + 30, 330, 'Sun protection: SPF, long sleeves'),
         (cx + 40, 410, 'CSA safety footwear, green patch')]
for i, (x, y, s) in enumerate(items):
    ty = 70 + i * 56
    f.line(x, y, 440, ty - 5, stroke=MUTED, sw=1.2)
    f.circle(x, y, 3, fill=MUTED, stroke=MUTED, sw=1)
    f.text(446, ty, s, 14)
f.text(40, 452, 'Add for the task: arc flash suit, respirator, fall harness, chemical apron.', 14, fill=MUTED)
f.save()

# A2 respirators
f = Fig('a2-respirator-types', 'Negative pressure and positive pressure respirators', 380)
f.text(360, 32, 'Two families of respirator', 20, 'middle', 'bold')
f.rect(20, 54, 330, 306, fill=PANEL)
f.text(185, 84, 'Negative pressure', 17, 'middle', 'bold', BLUE)
f.path('M 140 120 Q 185 100 230 120 L 236 180 Q 185 215 134 180 Z', fill='#FFFFFF')
f.circle(130, 175, 18, fill='#DDE8FF'); f.circle(240, 175, 18, fill='#DDE8FF')
f.text(185, 160, 'face piece', 12, 'middle', fill=MUTED)
f.lines(40, 240, ['Your lungs pull air through the', 'cartridges. A leak at the seal pulls', 'in dirty air, so a fit test and a', 'seal check every time you put it on', 'are essential. Filters dust and', 'some vapours. Never for low oxygen.'], 14)
f.rect(370, 54, 330, 306, fill=TINT, stroke=GOLD)
f.text(535, 84, 'Positive pressure', 17, 'middle', 'bold', RED)
f.path('M 480 118 Q 525 100 570 118 L 576 178 Q 525 212 474 178 Z', fill='#FFFFFF')
f.rect(600, 120, 46, 76, fill=GOLD, stroke=INK, r=10)
f.path('M 576 160 C 590 160 590 170 600 170', sw=4, stroke=MUTED)
f.text(623, 214, 'air supply', 12, 'middle', fill=MUTED)
f.lines(390, 240, ['A blower (PAPR) or a cylinder (SCBA)', 'pushes clean air in, so any leak', 'blows outward. SCBA carries its', 'own air and is the choice for low', 'oxygen or unknown atmospheres', 'such as a large refrigerant leak.'], 14)
f.save()

# A3 energy sources and lockout steps
f = Fig('a3-lockout-steps', 'The lock-out sequence from planning to a verified zero energy state', 520)
f.text(360, 32, 'Lock-out: reach a verified zero energy state', 20, 'middle', 'bold')
steps = [('1  Plan', 'identify every energy source: electrical, pressure, kinetic'),
         ('2  Notify', 'tell the operator and anyone affected'),
         ('3  Shut down', 'stop the equipment with its normal control'),
         ('4  Isolate', 'open the disconnect, close and lock valves'),
         ('5  Lock and tag', 'personal lock and tag on every isolation point'),
         ('6  Release', 'bleed pressure, block or pin moving parts'),
         ('7  Verify', 'test for voltage, try the start control, read gauges')]
for i, (a, b) in enumerate(steps):
    y = 56 + i * 64
    fill = GOLD if i == 6 else TINT
    f.rect(40, y, 200, 48, fill=fill, stroke=GOLD)
    f.text(56, y + 30, a, 16, weight='bold')
    f.text(256, y + 30, b, 14)
    if i < 6:
        f.arrow(140, y + 48, 140, y + 64)
f.save()

# A3 group lock box hasp
f = Fig('a3-group-hasp', 'A lockout hasp lets several workers lock one disconnect', 360)
f.text(360, 32, 'One disconnect, several locks', 20, 'middle', 'bold')
f.rect(60, 60, 200, 260, fill=PANEL, stroke=INK)
f.text(160, 90, 'DISCONNECT', 15, 'middle', 'bold')
f.rect(130, 130, 60, 110, fill='#FFFFFF', stroke=INK, r=4)
f.rect(140, 196, 40, 34, fill=INK, stroke=INK, r=3)
f.text(160, 258, 'handle in OFF', 13, 'middle')
f.path('M 190 216 L 300 216', sw=5, stroke=MUTED)
f.circle(330, 216, 30, fill='none', stroke=INK, sw=6)
cols = [RED, BLUE, GREEN, GOLD]
names = ['electrician', 'RAC mechanic', 'apprentice', 'millwright']
for i in range(4):
    x = 400 + i * 74
    f.path(f'M {x} 216 L {x} 196 Q {x+15} 176 {x+30} 196 L {x+30} 216', sw=4, stroke=MUTED)
    f.rect(x - 6, 212, 42, 46, fill=cols[i], stroke=INK, r=5)
    f.rect(x - 2, 266, 34, 50, fill='#FFFFFF', stroke=INK, r=2)
    f.text(x + 15, 286, 'TAG', 11, 'middle', 'bold')
    f.text(x + 15, 336, names[i], 12, 'middle')
f.line(360, 216, 400, 216, stroke=MUTED, sw=5)
f.text(500, 110, 'The equipment cannot be energized', 14, 'middle')
f.text(500, 130, 'until the last lock comes off.', 14, 'middle')
f.save()

# A4 fire triangle
f = Fig('a4-fire-triangle', 'The fire triangle: remove any side and the fire goes out', 380)
f.text(360, 32, 'The fire triangle', 20, 'middle', 'bold')
f.poly([(200, 70), (60, 320), (340, 320)], fill=TINT, stroke=RED, sw=4)
f.text(200, 236, 'FIRE', 26, 'middle', 'bold', RED)
f.text(100, 190, 'HEAT', 17, 'end', 'bold'); f.text(300, 190, 'OXYGEN', 17, 'start', 'bold')
f.text(200, 350, 'FUEL', 17, 'middle', 'bold')
f.lines(410, 90, ['Remove the heat', ], 16, weight='bold')
f.lines(410, 112, ['water cools Class A fires'], 14)
f.lines(410, 160, ['Remove the oxygen'], 16, weight='bold')
f.lines(410, 182, ['CO2 or foam smothers the fire'], 14)
f.lines(410, 230, ['Remove the fuel'], 16, weight='bold')
f.lines(410, 252, ['close the gas valve, clear', 'the area of combustibles'], 14)
f.lines(410, 316, ['Dry chemical also breaks the', 'chain reaction of burning.'], 14, fill=MUTED, italic=True)
f.save()

# A4 classes
f = Fig('a4-fire-classes', 'Classes of fire with their traditional letter symbols', 420)
f.text(360, 32, 'Classes of fire', 20, 'middle', 'bold')
cls = [('A', 'Ordinary combustibles', 'wood, paper, cloth, insulation', '#1D5E2C', 'tri'),
       ('B', 'Flammable liquids and gases', 'gasoline, oil, propane, solvents', '#D2181F', 'sq'),
       ('C', 'Energized electrical equipment', 'motors, panels, wiring', '#16338C', 'cir'),
       ('D', 'Combustible metals', 'magnesium, sodium, titanium', '#BF8D00', 'star'),
       ('K', 'Cooking oils and fats', 'commercial kitchens', '#1A1512', 'hex')]
import math
for i, (L, a, b, col, shape) in enumerate(cls):
    y = 60 + i * 70
    cx, cy = 80, y + 28
    if shape == 'tri':
        f.poly([(cx, cy - 28), (cx - 30, cy + 24), (cx + 30, cy + 24)], fill=col, stroke=col)
    elif shape == 'sq':
        f.rect(cx - 26, cy - 26, 52, 52, fill=col, stroke=col, r=2)
    elif shape == 'cir':
        f.circle(cx, cy, 27, fill=col, stroke=col)
    elif shape == 'star':
        pts = []
        for k in range(10):
            r = 29 if k % 2 == 0 else 13
            ang = -math.pi / 2 + k * math.pi / 5
            pts.append((round(cx + r * math.cos(ang), 1), round(cy + r * math.sin(ang), 1)))
        f.poly(pts, fill=col, stroke=col)
    else:
        pts = [(round(cx + 28 * math.cos(math.pi / 3 * k), 1), round(cy + 28 * math.sin(math.pi / 3 * k), 1)) for k in range(6)]
        f.poly(pts, fill=col, stroke=col)
    f.text(cx, cy + 8, L, 22, 'middle', 'bold', '#FFFFFF')
    f.text(140, y + 24, a, 16, weight='bold')
    f.text(140, y + 46, b, 14, fill=MUTED)
f.text(360, 408, 'Newer extinguishers also show picture symbols, with a red slash for a use to avoid.', 13, 'middle', fill=MUTED)
f.save()

# A4 PASS
f = Fig('a4-pass', 'PASS: pull, aim, squeeze, sweep', 280)
f.text(360, 32, 'Using a portable extinguisher: PASS', 20, 'middle', 'bold')
for i, (L, w, s) in enumerate([('P', 'Pull', 'the pin, breaking the seal'), ('A', 'Aim', 'low, at the base of the fire'),
                               ('S', 'Squeeze', 'the handle, steadily'), ('S', 'Sweep', 'side to side, across the base')]):
    x = 30 + i * 170
    f.rect(x, 60, 150, 190, fill=TINT, stroke=GOLD)
    f.circle(x + 75, 110, 30, fill=RED, stroke=RED)
    f.text(x + 75, 121, L, 30, 'middle', 'bold', '#FFFFFF')
    f.text(x + 75, 168, w, 18, 'middle', 'bold')
    for k, part in enumerate(s.split(', ')):
        f.text(x + 75, 196 + k * 20, part, 13, 'middle')
f.save()
print('ok2')
