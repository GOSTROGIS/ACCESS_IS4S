"""Level 2, Line B figures: air measuring tools and combustible gas detection."""
import sys
from pathlib import Path
sys.path.insert(0, '/tmp/tb')
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level2/figs')

# B5 manometers: U-tube, inclined, diaphragm dial
f = Fig('b5-manometers', 'Three ways to read a small air pressure: U-tube, inclined and diaphragm gauges', 430)
f.text(360, 32, 'Reading low air pressures', 20, 'middle', 'bold')
# U-tube
f.rect(24, 54, 220, 360)
f.text(134, 80, 'U-tube manometer', 16, 'middle', 'bold')
f.path('M 104 112 L 104 300 Q 104 330 134 330 Q 164 330 164 300 L 164 112', sw=10, stroke='#CFC8C1')
f.path('M 104 230 L 104 300 Q 104 330 134 330 Q 164 330 164 300 L 164 170', sw=6, stroke=BLUE)
f.line(70, 230, 104, 230, stroke=MUTED, sw=1, dash='3 3'); f.line(164, 170, 200, 170, stroke=MUTED, sw=1, dash='3 3')
f.line(196, 230, 196, 170, stroke=RED, sw=2, arrow=True); f.line(196, 170, 196, 230, stroke=RED, sw=2, arrow=True)
f.text(204, 205, 'h', 15, 'start', 'bold', RED)
f.text(104, 104, 'higher P', 12, 'middle')
f.text(164, 104, 'lower P', 12, 'middle')
f.lines(40, 356, ['Pressure difference = height', 'of the liquid column h.', '1 in. w.c. = about 249 Pa'], 13)
# inclined
f.rect(250, 54, 220, 360)
f.text(360, 80, 'Inclined manometer', 16, 'middle', 'bold')
f.path('M 280 280 L 440 190', sw=10, stroke='#CFC8C1')
f.path('M 280 280 L 380 224', sw=6, stroke=BLUE)
f.rect(266, 270, 30, 30, fill='#CFC8C1', stroke=INK, r=3)
for i in range(6):
    x, y = 300 + i * 25, 269 - i * 14
    f.line(x, y - 8, x + 6, y + 2, stroke=INK, sw=1)
f.text(400, 170, 'scale is', 12, 'middle'); f.text(400, 184, 'stretched out', 12, 'middle')
f.lines(266, 336, ['Same liquid column, laid', 'on a slope. A small rise', 'moves the meniscus a long', 'way, so low pressures read', 'more precisely.'], 13)
# diaphragm dial
f.rect(476, 54, 220, 360)
f.text(586, 80, 'Diaphragm dial gauge', 16, 'middle', 'bold')
f.circle(586, 200, 76, fill='#FFFFFF', stroke=INK, sw=3)
for i in range(11):
    import math
    a = math.radians(225 - i * 27)
    x1, y1 = 586 + 64 * math.cos(a), 200 - 64 * math.sin(a)
    x2, y2 = 586 + 72 * math.cos(a), 200 - 72 * math.sin(a)
    f.line(round(x1, 1), round(y1, 1), round(x2, 1), round(y2, 1), stroke=INK, sw=2)
f.line(586, 200, 620, 160, stroke=RED, sw=3)
f.circle(586, 200, 5, fill=INK)
f.text(586, 250, 'in. w.c.', 12, 'middle', fill=MUTED)
f.text(540, 296, 'HIGH port', 12, 'middle'); f.text(632, 296, 'LOW port', 12, 'middle')
f.lines(492, 336, ['A diaphragm moves a needle.', 'No liquid, so it mounts on', 'a wall, a filter rack or a', 'duct. Reads the difference', 'between its two ports.'], 13)
f.save()

# B5 pitot traverse and velocity pressure
f = Fig('b5-pitot', 'A pitot tube reads total and static pressure, and the difference is velocity pressure', 420)
f.text(360, 32, 'Pitot tube in a duct', 20, 'middle', 'bold')
f.rect(40, 90, 640, 150, fill='#FFFFFF', stroke=INK, sw=3, r=0)
for y in (120, 150, 180, 210):
    f.line(70, y, 200, y, stroke=BLUE, sw=2, arrow=True)
f.text(70, 112, 'airflow', 13, 'start', fill=BLUE)
f.path('M 330 165 L 450 165 L 450 60', sw=8, stroke=MUTED)
f.circle(330, 165, 4, fill=RED, stroke=RED)
f.text(318, 190, 'tip faces the air', 12, 'end')
f.circle(390, 158, 3, fill=GOLD, stroke=INK, sw=1); f.circle(410, 158, 3, fill=GOLD, stroke=INK, sw=1)
f.text(400, 214, 'side holes', 12, 'middle')
f.rect(500, 270, 180, 120, fill=PANEL)
f.lines(512, 296, ['Total = static + velocity', 'Velocity pressure (VP)', '= total - static', 'V = 4005 x sqrt(VP)', 'fpm, VP in in. w.c.'], 13)
f.rect(40, 270, 440, 120, fill=TINT, stroke=GOLD)
f.lines(56, 296, ['Traverse: take readings at equal-area points', 'across the duct, then average the velocities', '(not the pressures). Air moves slower near the', 'walls, so one centre reading reads high.', 'Flow (cfm) = duct area (sq ft) x velocity (fpm)'], 13)
f.save()

# B5 flow, temperature rise and rpm formulas
f = Fig('b5-airside-calcs', 'The four air side calculations a mechanic makes from tool readings', 380)
f.text(360, 32, 'From readings to answers', 20, 'middle', 'bold')
cards = [
    ('Velocity', ['From a pitot and manometer:', 'V (fpm) = 4005 x sqrt(VP in. w.c.)', 'Metric, standard air:', 'v (m/s) = sqrt(2 x VP Pa / 1.2)']),
    ('Volume', ['Q = A x V', 'cfm = sq ft x fpm', 'm3/s = m2 x m/s', '1 m3/s = 1000 L/s']),
    ('Temperature rise', ['Sensible heat, standard air:', 'Btu/h = 1.08 x cfm x dT (F)', 'W = 1.21 x L/s x dT (C)', 'dT = supply - return']),
    ('Fan speed (belt)', ['Tachometer reads the shaft.', 'Fan rpm = motor rpm x', 'motor pulley dia /', 'fan pulley dia']),
]
for i, (h, rows) in enumerate(cards):
    x = 24 + (i % 2) * 348
    y = 56 + (i // 2) * 158
    f.rect(x, y, 330, 146, fill=PANEL if i % 3 else TINT)
    f.text(x + 16, y + 30, h, 17, 'start', 'bold', RED)
    f.lines(x + 16, y + 58, rows, 14)
f.save()

# B5 combustible gas: where the gas goes
f = Fig('b5-gas-detector', 'Natural gas rises and propane sinks, so test where each one collects', 420)
f.text(360, 32, 'Searching for a gas leak', 20, 'middle', 'bold')
for i, (name, sg, top) in enumerate([('Natural gas (methane)', 'SG about 0.6: lighter than air', True), ('Propane', 'SG about 1.5: heavier than air', False)]):
    x = 30 + i * 350
    f.rect(x, 56, 320, 260, fill='#FFFFFF', stroke=INK)
    f.text(x + 160, 82, name, 16, 'middle', 'bold')
    f.text(x + 160, 104, sg, 13, 'middle', fill=MUTED)
    yc = 140 if top else 270
    for k in range(7):
        f.circle(x + 40 + k * 40, yc + (k % 2) * 12, 9, fill='#FFEBB2', stroke=GOLD, sw=1)
    f.rect(x + 110, 300 - 70, 40, 70, fill=PANEL, stroke=INK)
    f.text(x + 130, 222, 'appliance', 11, 'middle')
    probe_y = 150 if top else 280
    f.line(x + 290, probe_y, x + 250, probe_y, stroke=RED, sw=4)
    f.rect(x + 286, probe_y - 14, 26, 28, fill=RED, stroke=INK, r=3)
    f.text(x + 160, 336, 'probe ' + ('high: ceilings, pockets' if top else 'low: floors, pits, drains'), 13, 'middle', 'bold', RED)
f.rect(30, 350, 670, 56, fill=TINT, stroke=GOLD)
f.lines(44, 372, ['Readings are in % of the lower explosive limit (% LEL). 100% LEL is the leanest mix that can burn.',
                  'Bump test before use, calibrate on schedule against a certified gas, keep the record.'], 13)
f.save()

# B8 load calculation workflow
f = Fig('b8-load-workflow', 'A load calculation program only checks what you type into it', 300)
f.text(360, 32, 'Software load calculation workflow', 20, 'middle', 'bold')
steps = ['Gather data', 'Enter inputs', 'Run and read', 'Manual check', 'Schedule out']
subs = [['plans, walls,', 'windows, design', 'temperatures'], ['one room or', 'zone at a time,', 'units checked'], ['heat loss and', 'gain by room', 'and in total'], ['rough check by', 'hand: is the', 'answer sensible?'], ['equipment and', 'airflow schedule', 'for the job file']]
for i, (s, sub) in enumerate(zip(steps, subs)):
    x = 20 + i * 140
    f.rect(x, 70, 122, 150, fill=TINT if i == 3 else PANEL, stroke=GOLD if i == 3 else LINE)
    f.text(x + 61, 98, s, 14, 'middle', 'bold')
    f.lines(x + 61, 130, sub, 13, anchor='middle')
    if i < 4:
        f.line(x + 124, 145, x + 138, 145, stroke=RED, sw=3, arrow=True)
f.text(360, 260, 'Wrong inputs give a confident wrong answer. Verify the data entry before you trust the output.', 13, 'middle', 'bold', RED)
f.save()
print('ok')
