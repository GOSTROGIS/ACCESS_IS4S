import sys, math; sys.path.insert(0, '/tmp/tb')
from fig import *

# compressor types
f = Fig('c8-compressor-types', 'How five compressor types squeeze vapour', 520)
f.text(360, 28, 'Five ways to compress vapour', 20, 'middle', 'bold')
boxes = [(20, 50, 'Reciprocating'), (255, 50, 'Scroll'), (490, 50, 'Rotary'), (130, 290, 'Screw'), (375, 290, 'Centrifugal')]
for x, y, t in boxes:
    f.rect(x, y, 215, 220, fill=PANEL); f.text(x + 107, y + 26, t, 16, 'middle', 'bold')
# recip
x, y = 20, 50
f.rect(x + 70, y + 60, 76, 100, fill='#FFFFFF', stroke=INK, r=2)
f.rect(x + 74, y + 110, 68, 22, fill=MUTED, stroke=INK, r=2)
f.line(x + 108, y + 132, x + 100, y + 180, sw=5); f.circle(x + 108, y + 190, 16, fill='none')
f.rect(x + 70, y + 50, 30, 10, fill=BLUE, stroke=INK, r=1); f.rect(x + 116, y + 50, 30, 10, fill=RED, stroke=INK, r=1)
f.text(x + 107, y + 214, 'piston, valves, crank', 12, 'middle', fill=MUTED)
# scroll
x = 255
cx, cy = x + 107, y + 120
for k, col in ((0, INK), (1, BLUE)):
    pts = []
    for i in range(0, 220):
        t = i / 20
        r = 6 + 6 * t
        a = t + k * math.pi
        pts.append((cx + r * math.cos(a) + k * 6, cy + r * math.sin(a)))
    f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in pts), stroke=col, sw=2.5)
f.circle(cx, cy, 5, fill=RED, stroke=RED)
f.text(x + 107, y + 214, 'fixed and orbiting scroll', 12, 'middle', fill=MUTED)
# rotary
x = 490
f.circle(x + 107, y + 120, 60, fill='#FFFFFF'); f.circle(x + 97, y + 120, 42, fill=GOLD)
f.rect(x + 154, y + 112, 22, 16, fill=MUTED, stroke=INK, r=1)
f.text(x + 107, y + 214, 'rolling piston and vane', 12, 'middle', fill=MUTED)
# screw
x, y = 130, 290
for k, yy in enumerate((y + 95, y + 145)):
    f.rect(x + 25, yy - 20, 165, 40, fill='#FFFFFF', stroke=INK, r=18)
    for j in range(7):
        f.line(x + 40 + j * 22, yy - 20, x + 52 + j * 22, yy + 20, stroke=INK if k == 0 else BLUE, sw=2)
f.text(x + 107, y + 214, 'two meshing rotors', 12, 'middle', fill=MUTED)
# centrifugal
x = 375
f.circle(x + 107, y + 120, 64, fill='#FFFFFF')
for j in range(8):
    a = j * math.pi / 4
    f.path(f'M {x+107+12*math.cos(a):.1f} {y+120+12*math.sin(a):.1f} Q {x+107+40*math.cos(a+0.4):.1f} {y+120+40*math.sin(a+0.4):.1f} {x+107+58*math.cos(a+0.7):.1f} {y+120+58*math.sin(a+0.7):.1f}', stroke=BLUE, sw=2.5)
f.text(x + 107, y + 214, 'impeller flings vapour outward', 12, 'middle', fill=MUTED)
f.save()

# drives
f = Fig('c8-compressor-drives', 'Open, semi-hermetic and hermetic compressor drives', 300)
f.text(360, 28, 'Compressor drives', 20, 'middle', 'bold')
for i, (t, s) in enumerate((('Open', 'motor outside, shaft seal'), ('Semi-hermetic', 'bolted, serviceable'), ('Hermetic', 'welded shell'))):
    x = 20 + i * 235
    f.rect(x, 50, 220, 230, fill=PANEL); f.text(x + 110, 76, t, 16, 'middle', 'bold'); f.text(x + 110, 266, s, 13, 'middle', fill=MUTED)
f.rect(40, 130, 70, 70, fill=GOLD, stroke=INK); f.text(75, 170, 'motor', 12, 'middle')
f.line(110, 165, 140, 165, sw=5); f.rect(140, 120, 80, 90, fill='#FFFFFF', stroke=INK); f.text(180, 170, 'comp.', 12, 'middle')
f.rect(130, 152, 10, 26, fill=RED, stroke=INK, r=1); f.text(135, 228, 'shaft seal', 12, 'middle', fill=RED)
f.rect(275, 110, 170, 110, fill='#FFFFFF', stroke=INK, r=4)
for xx in (360,):
    f.line(xx, 104, xx, 226, stroke=INK, sw=3, dash='4 3')
f.rect(285, 130, 70, 70, fill=GOLD, stroke=INK); f.text(320, 170, 'motor', 12, 'middle'); f.text(402, 170, 'comp.', 12, 'middle')
f.text(360, 246, 'bolted joints', 12, 'middle', fill=MUTED)
f.rect(510, 100, 170, 130, fill='#FFFFFF', stroke=INK, r=50)
f.rect(540, 140, 50, 50, fill=GOLD, stroke=INK); f.text(565, 170, 'motor', 11, 'middle'); f.text(630, 170, 'comp.', 12, 'middle')
f.save()

# evaporator types
f = Fig('c8-evaporator-types', 'Evaporator types: finned coil, plate, shell and tube, coaxial and brazed plate', 420)
f.text(360, 28, 'Evaporator construction', 20, 'middle', 'bold')
cells = [(20, 50, 'Finned tube coil'), (255, 50, 'Plate'), (490, 50, 'Bare tube'), (20, 235, 'Shell and tube'), (255, 235, 'Coaxial (tube in tube)'), (490, 235, 'Brazed plate')]
for x, y, t in cells:
    f.rect(x, y, 215, 170, fill=PANEL); f.text(x + 107, y + 24, t, 14, 'middle', 'bold')
x, y = 20, 50
for j in range(14):
    f.line(x + 30 + j * 11, y + 45, x + 30 + j * 11, y + 150, stroke=MUTED, sw=1)
for k in range(4):
    f.line(x + 24, y + 62 + k * 26, x + 190, y + 62 + k * 26, stroke=BLUE, sw=5)
x = 255
f.rect(x + 40, y + 45, 135, 105, fill='#DDE8FF', stroke=INK, r=2)
f.path(f'M {x+55} {y+60} L {x+160} {y+60} L {x+160} {y+85} L {x+55} {y+85} L {x+55} {y+110} L {x+160} {y+110} L {x+160} {y+135}', stroke=BLUE, sw=3)
x = 490
f.path(f'M {x+30} {y+60} L {x+180} {y+60} A 12 12 0 0 1 {x+180} {y+84} L {x+30} {y+84} A 12 12 0 0 0 {x+30} {y+108} L {x+180} {y+108} A 12 12 0 0 1 {x+180} {y+132} L {x+30} {y+132}', stroke=BLUE, sw=4)
x, y = 20, 235
f.rect(x + 25, y + 55, 165, 80, fill='#FFFFFF', stroke=INK, r=30)
for k in range(4):
    f.line(x + 40, y + 72 + k * 15, x + 175, y + 72 + k * 15, stroke=BLUE, sw=3)
f.text(x + 107, y + 158, 'water in shell, refrigerant in tubes', 11, 'middle', fill=MUTED)
x = 255
f.line(x + 30, y + 95, x + 185, y + 95, stroke=INK, sw=22); f.line(x + 30, y + 95, x + 185, y + 95, stroke='#DDE8FF', sw=16)
f.line(x + 30, y + 95, x + 185, y + 95, stroke=BLUE, sw=6)
f.text(x + 107, y + 158, 'water outside, refrigerant inside', 11, 'middle', fill=MUTED)
x = 490
for k in range(8):
    f.rect(x + 50 + k * 14, y + 50, 10, 90, fill=BLUE if k % 2 else '#DDE8FF', stroke=INK, sw=1, r=1)
f.text(x + 107, y + 158, 'alternate plates, compact', 11, 'middle', fill=MUTED)
f.save()

# condenser types
f = Fig('c8-condenser-types', 'Air cooled, water cooled and evaporative condensers', 360)
f.text(360, 28, 'Condenser types', 20, 'middle', 'bold')
for i, (t, s) in enumerate((('Air cooled', 'fan forced or static'), ('Water cooled', 'tower loop or waste water'), ('Evaporative', 'water sprayed over the coil'))):
    x = 20 + i * 235
    f.rect(x, 50, 220, 290, fill=PANEL); f.text(x + 110, 76, t, 16, 'middle', 'bold'); f.text(x + 110, 326, s, 13, 'middle', fill=MUTED)
x = 20
for k in range(5):
    f.line(x + 40, 140 + k * 26, x + 180, 140 + k * 26, stroke=RED, sw=5)
f.circle(x + 110, 112, 20, fill='#FFFFFF'); f.text(x + 110, 117, 'fan', 11, 'middle')
f.arrow(x + 110, 300, x + 110, 268, stroke=BLUE, sw=2)
x = 255
f.rect(x + 25, 130, 170, 90, fill='#FFFFFF', stroke=INK, r=36)
for k in range(4):
    f.line(x + 45, 150 + k * 17, x + 175, 150 + k * 17, stroke=BLUE, sw=3)
f.text(x + 110, 250, 'refrigerant condenses', 12, 'middle', fill=RED); f.text(x + 110, 268, 'on cool water tubes', 12, 'middle', fill=RED)
x = 490
for k in range(4):
    f.line(x + 40, 170 + k * 22, x + 180, 170 + k * 22, stroke=RED, sw=5)
for j in range(6):
    f.line(x + 50 + j * 24, 120, x + 50 + j * 24, 150, stroke=BLUE, sw=2, dash='4 4')
f.line(x + 40, 116, x + 180, 116, stroke=BLUE, sw=4)
f.rect(x + 40, 268, 140, 24, fill='#DDE8FF', stroke=BLUE); f.text(x + 110, 285, 'sump and pump', 11, 'middle')
f.save()

# TXV forces
f = Fig('c8-txv-forces', 'Three pressures balance a thermostatic expansion valve', 430)
f.text(360, 28, 'The thermostatic expansion valve', 20, 'middle', 'bold')
f.rect(220, 60, 160, 40, fill=TINT, stroke=INK, r=18); f.text(300, 86, 'diaphragm', 13, 'middle')
f.rect(280, 100, 40, 160, fill='#FFFFFF', stroke=INK, r=2)
f.rect(250, 200, 100, 70, fill=PANEL, stroke=INK, r=4)
f.path('M 300 270 L 300 300', stroke=INK, sw=3); f.path('M 285 300 L 300 320 L 315 300', stroke=INK, sw=2, fill='#FFFFFF')
f.text(300, 236, 'needle and seat', 12, 'middle')
f.line(110, 236, 250, 236, stroke=RED, sw=6, dash='14 6'); f.text(110, 226, 'liquid in', 13, 'start', fill=RED)
f.line(350, 236, 470, 236, stroke=BLUE, sw=6, dash='10 5'); f.text(470, 226, 'to evaporator', 13, 'end', fill=BLUE)
f.path('M 300 60 L 300 44 L 560 44 L 560 330', stroke=MUTED, sw=2)
f.rect(540, 330, 40, 60, fill=GOLD, stroke=INK, r=8); f.text(560, 408, 'sensing bulb', 13, 'middle')
f.line(470, 350, 680, 350, stroke=BLUE, sw=6); f.text(680, 340, 'suction line', 13, 'end', fill=BLUE)
f.arrow(200, 70, 200, 98, stroke=RED, sw=3); f.lines(40, 70, ['P1 bulb pressure', 'opens the valve'], 13, fill=RED)
f.arrow(400, 140, 400, 104, stroke=BLUE, sw=3); f.lines(410, 130, ['P2 evaporator pressure', 'closes'], 13, fill=BLUE)
f.arrow(230, 300, 230, 274, stroke=GREEN, sw=3); f.lines(40, 300, ['P3 spring pressure', 'closes'], 13, fill=GREEN)
f.text(360, 424, 'Balance: P1 = P2 + P3. More superheat at the bulb raises P1 and opens the valve.', 13, 'middle', 'bold')
f.save()

# metering device family
f = Fig('c8-metering-family', 'Fixed and modulating metering devices', 330)
f.text(360, 28, 'Metering devices at a glance', 20, 'middle', 'bold')
rows = [('Fixed orifice and capillary tube', 'fixed restriction, no moving parts', 'small, simple systems'),
        ('Hand expansion valve', 'set by hand', 'large or flooded systems'),
        ('Automatic expansion valve (AXV)', 'holds evaporator pressure constant', 'steady loads, small units'),
        ('Thermostatic expansion valve (TXV)', 'holds superheat constant', 'most DX systems'),
        ('Electronic expansion valve (EEV)', 'controller and stepper motor', 'variable speed systems'),
        ('Low side and high side floats', 'keep a liquid level', 'flooded chillers'),
        ('Subcooling control valve', 'modulates on condenser subcooling', 'some heat pumps')]
for i, (a, b, c) in enumerate(rows):
    y = 62 + i * 38
    f.rect(20, y - 22, 680, 32, fill=PANEL if i % 2 == 0 else '#FFFFFF', stroke=LINE, r=2)
    f.text(32, y, a, 13, weight='bold'); f.text(310, y, b, 12); f.text(560, y, c, 12, fill=MUTED)
f.save()

# hangers
f = Fig('c9-hangers', 'Common pipe hangers and supports', 400)
f.text(360, 28, 'Hangers and supports', 20, 'middle', 'bold')
cells = [(20, 'Clevis hanger'), (195, 'Split ring'), (370, 'Strut and cushion clamp'), (545, 'Riser clamp')]
for x, t in cells:
    f.rect(x, 50, 160, 330, fill=PANEL); f.text(x + 80, 74, t, 13, 'middle', 'bold')
x = 20
f.line(x + 80, 90, x + 80, 210, sw=4); f.path(f'M {x+45} 210 L {x+45} 250 Q {x+80} 300 {x+115} 250 L {x+115} 210 Z', fill='#FFFFFF')
f.circle(x + 80, 255, 22, fill='#E9A66B'); f.text(x + 80, 330, 'threaded rod above', 11, 'middle', fill=MUTED)
x = 195
f.line(x + 80, 90, x + 80, 210, sw=4); f.circle(x + 80, 250, 34, fill='none', stroke=INK, sw=5); f.circle(x + 80, 250, 28, fill='#E9A66B')
f.text(x + 80, 330, 'hinged ring, rod coupled', 11, 'middle', fill=MUTED)
x = 370
f.rect(x + 20, 180, 120, 26, fill='#C9C9C9', stroke=INK, r=0)
for k in range(2):
    cx = x + 50 + k * 60
    f.circle(cx, 160, 18, fill=INK); f.circle(cx, 160, 13, fill='#E9A66B')
f.line(x + 30, 90, x + 30, 180, sw=4); f.line(x + 130, 90, x + 130, 180, sw=4)
f.text(x + 80, 236, 'rubber cushion isolates', 11, 'middle', fill=MUTED)
f.text(x + 80, 252, 'copper from steel and', 11, 'middle', fill=MUTED)
f.text(x + 80, 268, 'damps vibration', 11, 'middle', fill=MUTED)
x = 545
f.rect(x + 66, 90, 28, 200, fill='#E9A66B', stroke=INK, r=0)
f.rect(x + 20, 210, 120, 16, fill=MUTED, stroke=INK, r=2)
f.rect(x + 10, 226, 30, 10, fill=INK, stroke=INK, r=0); f.rect(x + 120, 226, 30, 10, fill=INK, stroke=INK, r=0)
f.text(x + 80, 320, 'rests on the floor', 11, 'middle', fill=MUTED)
f.text(x + 80, 336, 'at each level', 11, 'middle', fill=MUTED)
f.save()

# valves
f = Fig('c10-valve-types', 'Gate, globe, ball and swing check valves in section', 400)
f.text(360, 28, 'Inside four common valves', 20, 'middle', 'bold')
cells = [(20, 'Gate'), (195, 'Globe'), (370, 'Ball'), (545, 'Swing check')]
for x, t in cells:
    f.rect(x, 50, 160, 330, fill=PANEL); f.text(x + 80, 74, t, 15, 'middle', 'bold')
    f.rect(x + 10, 200, 140, 60, fill='#FFFFFF', stroke=INK, r=4)
    f.arrow(x + 14, 300, x + 60, 300, stroke=BLUE, sw=2)
x = 20
f.rect(x + 70, 150, 20, 90, fill=MUTED, stroke=INK, r=1); f.line(x + 80, 100, x + 80, 150, sw=4)
f.text(x + 80, 340, 'full flow or shut, not', 11, 'middle', fill=MUTED); f.text(x + 80, 356, 'for throttling', 11, 'middle', fill=MUTED)
x = 195
f.path(f'M {x+10} 230 L {x+60} 230 L {x+60} 215 L {x+100} 215 L {x+100} 230 L {x+150} 230', stroke=INK, sw=3)
f.rect(x + 66, 196, 28, 16, fill=MUTED, stroke=INK, r=2); f.line(x + 80, 100, x + 80, 196, sw=4)
f.text(x + 80, 340, 'throttles well, flow', 11, 'middle', fill=MUTED); f.text(x + 80, 356, 'turns under the seat', 11, 'middle', fill=MUTED)
x = 370
f.circle(x + 80, 230, 26, fill=GOLD); f.rect(x + 58, 222, 44, 16, fill='#FFFFFF', stroke=INK, r=0)
f.line(x + 80, 100, x + 80, 204, sw=4)
f.text(x + 80, 340, 'quarter turn,', 11, 'middle', fill=MUTED); f.text(x + 80, 356, 'low pressure drop', 11, 'middle', fill=MUTED)
x = 545
f.line(x + 70, 206, x + 92, 250, sw=5); f.circle(x + 70, 206, 4, fill=INK)
f.text(x + 80, 340, 'flow one way only,', 11, 'middle', fill=MUTED); f.text(x + 80, 356, 'arrow on the body', 11, 'middle', fill=MUTED)
f.save()
print('ok')
