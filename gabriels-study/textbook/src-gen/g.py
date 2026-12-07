import sys, math; sys.path.insert(0, '/tmp/tb')
from fig import *

# G2 medium temp system with accessories
f = Fig('g2-medium-temp-system', 'An air cooled medium temperature walk-in cooler system with its accessories', 470)
f.text(360, 28, 'Medium temperature system and accessories', 20, 'middle', 'bold')
f.rect(470, 60, 220, 380, fill=TINT, stroke=GOLD, dash='8 5'); f.text(580, 84, 'CONDENSING UNIT', 13, 'middle', 'bold')
f.rect(20, 60, 230, 380, fill='#DDE8FF', stroke=BLUE, dash='8 5'); f.text(135, 84, 'WALK-IN COOLER', 13, 'middle', 'bold', BLUE)
f.rect(510, 110, 150, 60, fill='#FAE8E9', stroke=RED); f.text(585, 145, 'condenser', 13, 'middle')
f.circle(600, 260, 32, fill=GOLD); f.text(600, 265, 'COMP', 12, 'middle', 'bold')
f.rect(500, 340, 120, 40, fill='#FFFFFF', stroke=INK, r=18); f.text(560, 365, 'receiver', 12, 'middle')
f.rect(50, 160, 150, 80, fill='#FFFFFF', stroke=BLUE); f.text(125, 205, 'evaporator', 13, 'middle')
# discharge comp -> condenser
f.path('M 620 232 L 620 170', stroke=RED, sw=4)
# condenser -> receiver
f.path('M 520 170 L 520 340', stroke=RED, sw=4, dash='14 6')
# liquid line receiver -> left
f.path('M 500 360 L 420 360 L 420 400 L 100 400 L 100 260', stroke=RED, sw=4, dash='14 6')
f.rect(340, 390, 40, 20, fill='#FFFFFF', stroke=INK, r=2); f.text(360, 428, 'filter drier', 11, 'middle')
f.circle(290, 400, 10, fill='#FFFFFF'); f.text(290, 428, 'sight glass', 11, 'middle')
f.rect(205, 390, 26, 20, fill='#FFFFFF', stroke=INK, r=2); f.text(218, 428, 'solenoid', 11, 'middle')
f.rect(88, 260, 24, 22, fill='#FFFFFF', stroke=INK, r=2); f.text(80, 300, 'TXV', 12, 'end', 'bold')
f.path('M 100 260 L 100 240', stroke=BLUE, sw=4, dash='10 5')
# suction
f.path('M 200 200 L 440 200 L 440 260 L 568 260', stroke=BLUE, sw=4)
f.circle(458, 360, 8, fill='#FFFFFF'); f.text(450, 336, 'king valve', 11, 'middle')
f.rect(640, 300, 40, 26, fill='#FFFFFF', stroke=INK, r=2); f.text(660, 342, 'LPC / HPC', 11, 'middle')
f.rect(150, 110, 50, 26, fill='#FFFFFF', stroke=INK, r=2); f.text(175, 128, 'T-stat', 11, 'middle')
f.text(300, 192, 'suction line', 12, 'middle', fill=BLUE)
f.circle(540, 260, 6, fill='#FFFFFF'); f.text(540, 290, 'service valves', 11, 'middle')
f.save()

# suction riser trap
f = Fig('g2-suction-riser', 'Suction riser with a trap at the bottom so oil returns to the compressor', 420)
f.text(360, 28, 'Piping a suction riser', 20, 'middle', 'bold')
f.rect(40, 300, 150, 70, fill='#DDE8FF', stroke=BLUE); f.text(115, 340, 'evaporator', 13, 'middle')
f.path('M 190 330 L 260 330 L 260 370 Q 260 390 280 390 Q 300 390 300 370 L 300 90 L 560 90 L 560 120', stroke=BLUE, sw=6)
f.circle(600, 160, 40, fill=GOLD); f.text(600, 166, 'COMP', 12, 'middle', 'bold')
f.path('M 560 120 L 560 160 L 560 160', stroke=BLUE, sw=6)
f.label(280, 388, 330, 400, 'P-trap: oil collects and is pushed up as a slug', 13)
f.label(300, 220, 330, 230, 'vertical riser sized for oil carrying velocity', 13)
f.label(430, 90, 420, 60, 'horizontal run pitched toward the compressor', 13)
f.text(225, 318, 'TXV bulb here', 11, 'middle', fill=MUTED)
f.save()

# head pressure control
f = Fig('g2-head-pressure', 'Flooded condenser head pressure control with a holdback valve and bypass', 380)
f.text(360, 28, 'Head pressure control by flooding the condenser', 20, 'middle', 'bold')
f.rect(60, 70, 220, 150, fill='#FAE8E9', stroke=RED); f.text(170, 94, 'condenser', 13, 'middle', 'bold')
f.rect(62, 150, 216, 68, fill='#FFEBB2', stroke='none', r=0); f.text(170, 192, 'backed up liquid', 12, 'middle')
f.rect(480, 250, 160, 60, fill='#FFFFFF', stroke=INK, r=24); f.text(560, 286, 'receiver', 13, 'middle')
f.path('M 170 220 L 170 280 L 330 280', stroke=RED, sw=4, dash='14 6')
f.rect(330, 266, 60, 28, fill='#FFFFFF', stroke=INK, r=4); f.text(360, 324, 'holdback valve', 12, 'middle')
f.path('M 390 280 L 480 280', stroke=RED, sw=4, dash='14 6')
f.path('M 40 140 L 40 40 L 420 40 L 420 220 L 360 220 L 360 266', stroke=RED, sw=3)
f.rect(395, 120, 50, 26, fill='#FFFFFF', stroke=INK, r=4); f.text(470, 138, 'bypass', 12, 'start'); f.text(40, 58, 'hot gas from compressor', 12, 'start', fill=RED)
f.lines(40, 300, ['In cold weather the valve', 'backs liquid up into the condenser to cut its', 'surface, and hot gas bypasses to keep receiver pressure up.'], 12)
f.save()

# H1 jointing methods
f = Fig('h1-joint-methods', 'Pipe and tube jointing methods used in HVAC/R work', 430)
f.text(360, 28, 'Jointing methods at a glance', 20, 'middle', 'bold')
rows = [('Brazed', 'refrigerant copper, high pressure', RED), ('Soldered', 'drains, water, low pressure', RED),
        ('Flared', 'service connections, mini splits', BLUE), ('Swaged', 'copper to copper without a fitting', BLUE),
        ('Press fit', 'flameless copper and steel, rated fittings', GREEN), ('Compression', 'small tubing, instrument lines', GREEN),
        ('Push fit', 'water, drains, quick repairs', GREEN), ('Threaded', 'steel pipe, gas lines', INK),
        ('Flanged', 'large pipe, valves, equipment', INK), ('Grooved', 'steel chilled and condenser water', INK),
        ('Crimped', 'PEX rings and sleeves', MUTED), ('Expanded', 'PEX expansion fittings', MUTED)]
for i, (a, b, c) in enumerate(rows):
    col, row = i % 2, i // 2
    x, y = 30 + col * 340, 60 + row * 60
    f.rect(x, y, 320, 50, fill=PANEL, stroke=LINE)
    f.rect(x, y, 10, 50, fill=c, stroke=c, r=0)
    f.text(x + 24, y + 22, a, 15, weight='bold'); f.text(x + 24, y + 40, b, 12, fill=MUTED)
f.save()

# firestop penetration
f = Fig('h1-firestop-penetration', 'A pipe passing through a fire rated wall with a sleeve and firestop sealant', 360)
f.text(360, 28, 'Penetrating a fire separation', 20, 'middle', 'bold')
f.rect(300, 66, 120, 264, fill='#E5E0DA', stroke=INK, r=0); f.text(360, 350, 'fire rated wall', 12, 'middle')
f.rect(300, 168, 120, 44, fill='#FFFFFF', stroke=INK, r=0)
f.rect(60, 176, 600, 28, fill='#E9A66B', stroke=INK, r=0)
f.rect(300, 168, 12, 44, fill='#D2181F', stroke=INK, r=0); f.rect(408, 168, 12, 44, fill='#D2181F', stroke=INK, r=0)
f.label(306, 168, 40, 120, 'firestop sealant at each face', 13, 'start')
f.label(360, 170, 470, 110, 'sleeve sized for the required gap', 13)
f.label(500, 204, 520, 260, 'pipe centred in the sleeve', 13)
f.text(360, 52, 'Install exactly as the tested system listing describes.', 13, 'middle', 'bold')
f.save()

# L1 delta T
f = Fig('l1-delta-t', 'Measuring the temperature difference across an evaporator coil', 320)
f.text(360, 28, 'The temperature split (ΔT) test', 20, 'middle', 'bold')
f.rect(280, 80, 160, 180, fill='#DDE8FF', stroke=BLUE); f.text(360, 72, 'evaporator', 13, 'middle', 'bold')
for k in range(8):
    f.line(296, 96 + k * 20, 424, 96 + k * 20, stroke='#FFFFFF', sw=2)
f.arrow(90, 170, 270, 170, stroke=RED, sw=4); f.text(170, 156, 'return air 24°C', 14, 'middle', 'bold', RED)
f.arrow(450, 170, 640, 170, stroke=BLUE, sw=4); f.text(550, 156, 'supply air 12°C', 14, 'middle', 'bold', BLUE)
f.text(360, 294, 'ΔT = 24 - 12 = 12 K. Compare with the manufacturer\'s expected range and past readings.', 13, 'middle')
f.save()
print('ok')
