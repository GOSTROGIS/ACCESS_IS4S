"""Level 2, Line C figures."""
import sys
from pathlib import Path
sys.path.insert(0, '/tmp/tb')
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level2/figs')
COP = '#B5651D'

# C2 piping installation drawing (plan view with legend and scale)
f = Fig('c2-piping-drawing', 'A refrigeration piping installation drawing with legend, scale, supports and dimensions', 470)
f.text(360, 30, 'Piping installation drawing: walk-in cooler', 20, 'middle', 'bold')
f.rect(30, 50, 460, 330, fill='#FFFFFF', stroke=INK)
f.rect(60, 80, 220, 170, fill=PANEL, stroke=INK)
f.text(170, 100, 'WALK-IN COOLER', 13, 'middle', 'bold')
f.rect(90, 112, 120, 30, fill='#DDE8FF', stroke=BLUE)
f.text(150, 132, 'EVAP-1', 12, 'middle', 'bold', BLUE)
f.rect(360, 120, 110, 80, fill='#FFF8E6', stroke=GOLD)
f.text(415, 150, 'CU-1', 13, 'middle', 'bold')
f.text(415, 168, 'condensing', 11, 'middle'); f.text(415, 182, 'unit (roof)', 11, 'middle')
f.path('M 210 120 L 330 120 L 330 140 L 360 140', stroke=BLUE, sw=4)
f.path('M 210 134 L 316 134 L 316 180 L 360 180', stroke=RED, sw=3)
for x in (250, 290):
    f.rect(x - 4, 112, 8, 30, fill=MUTED, stroke=INK, sw=1, r=1)
f.text(270, 108, 'S', 11, 'middle', 'bold')
f.line(316, 160, 330, 160, stroke=INK, sw=1)
f.circle(316, 160, 5, fill='#FFFFFF', stroke=INK, sw=2)
f.text(300, 164, 'SV', 10, 'end', 'bold')
f.line(210, 290, 360, 290, stroke=INK, sw=1, arrow=True); f.line(360, 290, 210, 290, stroke=INK, sw=1, arrow=True)
f.line(210, 276, 210, 300, stroke=INK, sw=1); f.line(360, 276, 360, 300, stroke=INK, sw=1)
f.text(285, 284, '4.5 m (14 ft 9 in)', 12, 'middle')
f.text(170, 270, 'TXV at evaporator inlet', 11, 'middle', fill=MUTED)
f.line(40, 350, 140, 350, stroke=INK, sw=3)
for i in range(5):
    f.line(40 + i * 25, 344, 40 + i * 25, 356, stroke=INK, sw=1)
f.text(40, 370, 'SCALE 1:50  0', 11); f.text(140, 370, '5 m', 11, 'middle')
f.text(470, 372, 'DWG M-1  rev B', 11, 'end', fill=MUTED)
# legend
f.rect(505, 50, 195, 330, fill=PANEL)
f.text(602, 76, 'LEGEND', 15, 'middle', 'bold')
rows = [(BLUE, 4, 'Suction line'), (RED, 3, 'Liquid line')]
for i, (c, w, t) in enumerate(rows):
    y = 104 + i * 28
    f.line(520, y, 570, y, stroke=c, sw=w); f.text(580, y + 5, t, 12)
f.rect(540, 152, 8, 24, fill=MUTED, stroke=INK, sw=1, r=1); f.text(580, 168, 'Pipe support (S)', 12)
f.circle(545, 200, 5, fill='#FFFFFF', stroke=INK, sw=2); f.text(580, 204, 'Solenoid valve (SV)', 12)
f.lines(518, 240, ['Each drawing also needs:', '- line sizes on every run', '- slope and traps on', '  suction lines', '- equipment tags that', '  match the schedules', '- code notes and title', '  block'], 12)
f.rect(30, 396, 670, 60, fill=TINT, stroke=GOLD)
f.lines(44, 420, ['A drawing tells another mechanic, an inspector and the owner exactly what was built and where.',
                  'Size the lines first, then lay them out, then add supports, dimensions, symbols, legend and scale.'], 13)
f.save()

# C3 machinery room for flammable refrigerants (formerly Class T)
f = Fig('c3-class-t-room', 'Main features of a machinery room for flammable refrigerants such as ammonia, formerly called a Class T machinery room', 460)
f.text(360, 30, 'Machinery room for ammonia (formerly Class T)', 20, 'middle', 'bold')
f.rect(60, 60, 420, 320, fill='#FFFFFF', stroke=INK, sw=8, r=0)
f.text(270, 92, 'tight, fire-resistive envelope', 13, 'middle', fill=MUTED)
f.rect(120, 230, 140, 90, fill=PANEL, stroke=INK)
f.text(190, 270, 'compressors and', 12, 'middle'); f.text(190, 286, 'vessels', 12, 'middle')
f.circle(400, 110, 22, fill=GOLD, stroke=INK); f.text(400, 115, 'FAN', 11, 'middle', 'bold')
f.line(422, 110, 520, 110, stroke=BLUE, sw=3, arrow=True); f.text(530, 106, 'exhaust to', 12); f.text(530, 122, 'outdoors', 12)
f.rect(330, 160, 34, 26, fill=RED, stroke=INK, r=3); f.text(347, 204, 'detector', 11, 'middle')
f.text(347, 218, 'starts fan,', 11, 'middle'); f.text(347, 232, 'alarms', 11, 'middle')
f.rect(470, 300, 20, 70, fill=GOLD, stroke=INK, r=2); f.text(456, 298, 'door to', 11, 'end'); f.text(456, 312, 'outside', 11, 'end')
f.rect(520, 300, 26, 34, fill=RED, stroke=INK, r=3); f.text(560, 312, 'emergency', 11); f.text(560, 326, 'stop switch', 11)
f.rect(520, 344, 26, 30, fill=BLUE, stroke=INK, r=3); f.text(560, 356, 'fan switch on', 11); f.text(560, 370, 'its own circuit', 11)
f.text(190, 350, 'no open flame or hot surface', 12, 'middle', 'bold', RED)
f.rect(60, 396, 640, 54, fill=TINT, stroke=GOLD)
f.lines(74, 418, ['Switches sit immediately outside the room. Ducts have no openings inside the room, and pipe holes are sealed.',
                  'The 2023 edition of CSA B52 renames this room type. Check the edition in force for exact limits.'], 12)
f.save()

# C6 oil and refrigerant pairing
f = Fig('c6-oil-pairing', 'Which lubricant goes with which refrigerant family', 400)
f.text(360, 30, 'Matching the oil to the refrigerant', 20, 'middle', 'bold')
heads = ['Lubricant', 'Usual refrigerants', 'Note']
rows = [
    ('Mineral oil (MO)', 'CFC, HCFC R-22, ammonia', 'not miscible with HFCs'),
    ('Alkylbenzene (AB)', 'R-22, HCFC service blends', 'better low temp return'),
    ('Polyolester (POE)', 'HFC and HFO blends, CO2', 'very hygroscopic'),
    ('Polyvinyl ether (PVE)', 'HFCs in some systems', 'hygroscopic, no hydrolysis'),
    ('Polyalkylene glycol (PAG)', 'vehicle A/C, some CO2', 'very hygroscopic'),
]
xs = [30, 250, 480]
f.rect(30, 50, 670, 34, fill=INK, stroke=INK, r=4)
for x, h in zip(xs, heads):
    f.text(x + 12, 73, h, 14, 'start', 'bold', '#FFFFFF')
for i, r in enumerate(rows):
    y = 84 + i * 46
    f.rect(30, y, 670, 46, fill=PANEL if i % 2 else '#FFFFFF', stroke=LINE, r=0)
    for x, t in zip(xs, r):
        f.text(x + 12, y + 28, t, 14, 'start', 'bold' if x == 30 else 'normal')
f.rect(30, 330, 670, 56, fill=TINT, stroke=GOLD)
f.lines(44, 352, ['Always use the oil the compressor manufacturer names for that refrigerant. Never top up with a',
                  'different type. Keep POE, PVE and PAG sealed, because they pull moisture out of the air.'], 13)
f.save()

# C6 oil return piping and separator
f = Fig('c6-oil-return', 'How oil gets back to the compressor: separator, sloped lines, riser traps', 470)
f.text(360, 30, 'Getting the oil back', 20, 'middle', 'bold')
# compressor
f.rect(40, 300, 120, 100, fill=PANEL, stroke=INK)
f.text(100, 340, 'compressor', 13, 'middle', 'bold')
f.rect(50, 370, 100, 22, fill=GOLD, stroke=INK, r=2); f.text(100, 386, 'oil sump', 11, 'middle')
# separator
f.rect(200, 200, 60, 120, fill='#FFF8E6', stroke=INK, r=14)
f.text(230, 190, 'oil separator', 12, 'middle', 'bold')
f.path('M 160 320 L 180 320 L 180 230 L 200 230', stroke=RED, sw=4, arrow=True)
f.path('M 260 230 L 330 230', stroke=RED, sw=4, arrow=True); f.text(300, 220, 'to condenser', 11, 'middle')
f.path('M 230 320 L 230 410 L 130 410 L 130 392', stroke=GOLD, sw=3, arrow=True); f.text(180, 428, 'oil return line', 11, 'middle')
# suction riser with trap
f.path('M 690 70 L 600 70 L 600 300 Q 600 330 580 330 Q 560 330 560 310', stroke=BLUE, sw=4)
f.path('M 560 312 L 160 352', stroke=BLUE, sw=4, arrow=True)
f.text(612, 120, 'riser', 12, 'start'); f.text(610, 352, 'P-trap at the foot', 12, 'start', 'bold')
f.text(640, 62, 'from evaporator above', 11, 'middle', fill=MUTED)
f.text(420, 280, 'horizontal suction slopes down', 11, 'middle'); f.text(420, 294, 'toward the compressor', 11, 'middle')
f.rect(360, 374, 340, 86, fill=TINT, stroke=GOLD)
f.lines(372, 396, ['Oil travels with refrigerant. Gas velocity must be', 'high enough in risers to lift oil, and low enough', 'elsewhere to limit pressure drop. Size from the', 'manufacturer tables, not by guess.'], 12)
f.save()

# C10 valves
f = Fig('c10-valves', 'Normally closed and normally open solenoids, a check valve and a four-way reversing valve', 440)
f.text(360, 30, 'Valves you will install', 20, 'middle', 'bold')
panels = [
    ('Solenoid, normally closed', ['Coil OFF: closed', 'Coil ON: opens', 'Liquid line pump down']),
    ('Solenoid, normally open', ['Coil OFF: open', 'Coil ON: closes', 'Used where failure', 'must leave flow open']),
    ('Check valve', ['Flow one way only', 'Arrow with the flow', 'Ball, piston or swing']),
    ('Four-way valve, reversing', ['Pilot shifts a slide', 'Swaps the roles of', 'indoor and outdoor coils']),
]
for i, (h, rows) in enumerate(panels):
    x = 24 + i * 172
    f.rect(x, 56, 162, 360)
    f.text(x + 81, 82, h.split(',')[0], 14, 'middle', 'bold')
    if ',' in h:
        f.text(x + 81, 100, h.split(',')[1].strip(), 12, 'middle', fill=RED)
    cx = x + 81
    if i < 2:
        f.rect(cx - 50, 200, 100, 40, fill='#FFFFFF', stroke=INK)
        f.rect(cx - 22, 140, 44, 54, fill=GOLD, stroke=INK)
        f.text(cx, 172, 'coil', 12, 'middle', 'bold')
        f.line(cx - 70, 220, cx - 50, 220, stroke=COP, sw=6); f.line(cx + 50, 220, cx + 70, 220, stroke=COP, sw=6)
        f.line(cx - 30, 258, cx + 30, 258, stroke=RED, sw=2, arrow=True)
        f.text(cx, 276, 'flow arrow', 11, 'middle')
    elif i == 2:
        f.rect(cx - 50, 200, 100, 40, fill='#FFFFFF', stroke=INK)
        f.circle(cx, 220, 12, fill=GOLD, stroke=INK)
        f.line(cx - 70, 220, cx - 50, 220, stroke=COP, sw=6); f.line(cx + 50, 220, cx + 70, 220, stroke=COP, sw=6)
        f.line(cx - 30, 258, cx + 30, 258, stroke=RED, sw=2, arrow=True)
        f.text(cx, 276, 'flow arrow', 11, 'middle')
    else:
        f.rect(cx - 55, 196, 110, 44, fill='#FFFFFF', stroke=INK, r=20)
        f.line(cx, 196, cx, 160, stroke=COP, sw=6); f.text(cx, 152, 'D (from comp.)', 11, 'middle')
        for dx, t in ((-36, 'E'), (0, 'S'), (36, 'C')):
            f.line(cx + dx, 240, cx + dx, 270, stroke=COP, sw=6)
            f.text(cx + dx, 286, t, 12, 'middle', 'bold')
    f.lines(x + 12, 318, rows, 12)
f.save()
print('ok')
