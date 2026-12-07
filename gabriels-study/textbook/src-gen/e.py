import sys, math; sys.path.insert(0, '/tmp/tb')
from fig import *

def rails(f, top, bot, l1='L1', l2='L2', x1=60, x2=660):
    f.line(x1, top, x1, bot, stroke=RED, sw=4); f.line(x2, top, x2, bot, stroke=BLUE, sw=4)
    f.text(x1, top - 10, l1, 15, 'middle', 'bold', RED); f.text(x2, top - 10, l2, 15, 'middle', 'bold', BLUE)

# E1 atom
f = Fig('e1-atom', 'A copper atom: one loosely held valence electron makes copper a good conductor', 330)
f.text(360, 28, 'Why copper conducts', 20, 'middle', 'bold')
cx, cy = 200, 180
f.circle(cx, cy, 26, fill=GOLD, stroke=INK); f.text(cx, cy + 5, '29 p+', 12, 'middle', 'bold')
for r in (55, 85, 115, 140):
    f.circle(cx, cy, r, fill='none', stroke=LINE, sw=1.5)
for r, n in ((55, 2), (85, 8), (115, 18)):
    for k in range(n):
        a = 2 * math.pi * k / n
        f.circle(cx + r * math.cos(a), cy + r * math.sin(a), 4, fill=BLUE, stroke=BLUE, sw=1)
f.circle(cx + 140, cy, 7, fill=RED, stroke=RED)
f.label(cx + 140, cy, 380, 150, 'one valence electron, easily freed', 14)
f.lines(380, 200, ['Conductors have 1 to 3 valence electrons.', 'Insulators have 5 to 8, held tightly.', 'Free electrons drifting from atom to', 'atom are an electric current.'], 14)
f.save()

# E1 series and parallel
f = Fig('e1-series-parallel', 'Series and parallel resistive circuits with voltage and current values', 430)
f.text(360, 28, 'Series and parallel circuits on 120 V', 20, 'middle', 'bold')
f.rect(20, 50, 330, 360, fill=PANEL); f.text(185, 76, 'Series', 17, 'middle', 'bold')
f.circle(60, 230, 22, fill='#FFFFFF'); f.text(60, 235, '120 V', 11, 'middle', 'bold')
f.path('M 60 208 L 60 120 L 110 120'); f.resistor(110, 120, '10 Ω', 50); f.line(160, 120, 200, 120)
f.resistor(200, 120, '20 Ω', 50); f.path('M 250 120 L 300 120 L 300 200'); f.path('M 300 200 L 300 200')
f.resistor(300, 200, None, 0)
f.path('M 300 200 L 300 230'); f.add('<path d="M 300 230 L 292 238 L 308 246 L 292 254 L 308 262 L 292 270 L 300 278" stroke="#1A1512" stroke-width="2" fill="none"/>')
f.text(316, 258, '30 Ω', 13); f.path('M 300 278 L 300 340 L 60 340 L 60 252')
f.lines(40, 370, ['R total = 60 Ω, I = 2 A everywhere', 'drops: 20 V + 40 V + 60 V = 120 V'], 13, weight='bold')
f.rect(370, 50, 330, 360, fill=PANEL); f.text(535, 76, 'Parallel', 17, 'middle', 'bold')
f.circle(410, 230, 22, fill='#FFFFFF'); f.text(410, 235, '120 V', 11, 'middle', 'bold')
f.path('M 410 208 L 410 120 L 660 120'); f.path('M 410 252 L 410 340 L 660 340')
for i, (x, r, a) in enumerate(((500, '20 Ω', '6 A'), (580, '30 Ω', '4 A'), (660, '60 Ω', '2 A'))):
    f.line(x, 120, x, 200); f.add(f'<path d="M {x} 200 L {x-8} 208 L {x+8} 216 L {x-8} 224 L {x+8} 232 L {x-8} 240 L {x} 248" stroke="#1A1512" stroke-width="2" fill="none"/>')
    f.line(x, 248, x, 340); f.text(x - 12, 230, r, 12, 'end'); f.text(x + 6, 290, a, 12, 'start', 'bold', RED)
f.lines(390, 370, ['R total = 10 Ω, I total = 12 A', 'each branch has the full 120 V'], 13, weight='bold')
f.save()

# E1 single phase 3 wire
f = Fig('e1-single-phase-3wire', '120/240 V single phase three wire service from a centre tapped transformer', 360)
f.text(360, 28, 'Single phase, 3 wire, 120/240 V', 20, 'middle', 'bold')
for k in range(4):
    f.path(f'M 200 {90+k*40} a 14 20 0 0 1 0 40', stroke=INK, sw=3)
f.line(180, 80, 180, 260, stroke=MUTED, sw=3)
f.text(150, 180, 'utility', 13, 'end'); f.text(150, 198, 'transformer', 13, 'end')
f.line(200, 90, 520, 90, stroke=RED, sw=4); f.text(530, 95, 'L1 (hot)', 14, 'start', 'bold', RED)
f.line(214, 170, 520, 170, stroke='#FFFFFF', sw=1)
f.line(214, 170, 520, 170, stroke=MUTED, sw=4); f.text(530, 175, 'N (neutral, grounded)', 14, 'start', 'bold', MUTED)
f.line(200, 250, 520, 250, stroke=INK, sw=4); f.text(530, 255, 'L2 (hot)', 14, 'start', 'bold')
f.ground(300, 170)
for x, y1, y2, s in ((380, 90, 170, '120 V'), (440, 170, 250, '120 V'), (260, 90, 250, '240 V')):
    f.line(x, y1, x, y2, stroke=GREEN, sw=1.5, dash='5 4'); f.text(x + 6, (y1 + y2) / 2 + 5, s, 13, 'start', 'bold', GREEN)
f.text(360, 310, 'Lights and outlets use 120 V. Condensers, heat pumps and baseboards use 240 V.', 13, 'middle')
f.save()

# E1 three phase wye delta
f = Fig('e1-wye-delta', 'Three phase wye and delta connections with line and phase voltages', 380)
f.text(360, 28, 'Three phase: wye and delta', 20, 'middle', 'bold')
f.rect(20, 50, 330, 310, fill=PANEL); f.text(185, 76, 'Wye (star)', 17, 'middle', 'bold')
c = (185, 215)
for k, lab in enumerate(('L1', 'L2', 'L3')):
    a = -math.pi / 2 + k * 2 * math.pi / 3
    x, y = c[0] + 90 * math.cos(a), c[1] + 90 * math.sin(a)
    f.line(c[0], c[1], x, y, stroke=[RED, INK, BLUE][k], sw=4)
    f.text(x + 18 * math.cos(a), y + 18 * math.sin(a) + 5, lab, 14, 'middle', 'bold')
f.circle(c[0], c[1], 6, fill=INK); f.text(c[0] + 14, c[1] + 22, 'N', 13, 'start', 'bold')
f.text(185, 330, '120/208 V or 347/600 V', 13, 'middle', 'bold')
f.text(185, 348, 'line = phase × 1.732', 12, 'middle', fill=MUTED)
f.rect(370, 50, 330, 310, fill=PANEL); f.text(535, 76, 'Delta', 17, 'middle', 'bold')
pts = [(535, 110), (445, 270), (625, 270)]
for k in range(3):
    a, b = pts[k], pts[(k + 1) % 3]
    f.line(a[0], a[1], b[0], b[1], stroke=[RED, INK, BLUE][k], sw=4)
for k, (p, lab) in enumerate(zip(pts, ('L1', 'L2', 'L3'))):
    f.circle(p[0], p[1], 6, fill=INK)
    f.text(p[0] + (0 if k == 0 else (-20 if k == 1 else 20)), p[1] + (-14 if k == 0 else 22), lab, 14, 'middle', 'bold')
f.text(535, 330, '240 V or 600 V, no neutral', 13, 'middle', 'bold')
f.text(535, 348, 'line voltage = phase voltage', 12, 'middle', fill=MUTED)
f.save()

# E1 transformer
f = Fig('e1-control-transformer', 'A step down control transformer from 120 V to 24 V', 300)
f.text(360, 28, 'Step down control transformer', 20, 'middle', 'bold')
for k in range(5):
    f.path(f'M 300 {80+k*28} a 14 14 0 0 0 0 28', stroke=RED, sw=3)
    f.path(f'M 420 {80+k*28} a 14 14 0 0 1 0 28', stroke=BLUE, sw=3)
f.line(350, 70, 350, 230, sw=3); f.line(370, 70, 370, 230, sw=3)
f.line(180, 80, 300, 80, stroke=RED, sw=3); f.line(180, 220, 300, 220, stroke=RED, sw=3)
f.line(420, 80, 540, 80, stroke=BLUE, sw=3); f.line(420, 220, 540, 220, stroke=BLUE, sw=3)
f.text(170, 155, 'primary 120 V', 14, 'end', 'bold', RED); f.text(550, 155, 'secondary 24 V', 14, 'start', 'bold', BLUE)
f.text(360, 262, 'Turns ratio 5 to 1. A 40 VA rating allows 40 ÷ 24 = 1.67 A on the secondary.', 13, 'middle')
f.text(360, 284, 'Iron core shown by the two lines between the windings.', 12, 'middle', fill=MUTED)
f.save()

# E1 relay wiring
f = Fig('e1-relay-wiring', 'A relay: a 24 V coil switches a 240 V fan motor', 360)
f.text(360, 28, 'Relay: a small current controls a large one', 20, 'middle', 'bold')
f.text(90, 70, 'Control circuit, 24 V', 15, 'start', 'bold', BLUE)
rails(f, 90, 160, 'R', 'C')
f.line(60, 130, 160, 130); f.switch(160, 130, 'thermostat', closed=False); f.line(204, 130, 590, 130)
f.coil(610, 130, 'CR'); f.line(627, 130, 660, 130)
f.text(90, 210, 'Load circuit, 240 V', 15, 'start', 'bold', RED)
rails(f, 230, 320)
f.line(60, 280, 300, 280); f.no(300, 280, 'CR contacts', 40); f.line(340, 280, 590, 280)
f.coil(610, 280, 'M'); f.line(627, 280, 660, 280)
f.line(320, 150, 320, 262, stroke=MUTED, sw=1.2, dash='4 4')
f.text(330, 210, 'same relay', 12, 'start', fill=MUTED)
f.save()

# E2 ladder of a simple cooling unit
f = Fig('e2-ladder-cooling', 'Ladder diagram of a simple condensing unit with a contactor, pressure switches and a thermostat', 480)
f.text(360, 28, 'Ladder diagram: condensing unit', 20, 'middle', 'bold')
rails(f, 70, 220)
f.line(60, 110, 400, 110); f.no(400, 110, 'C', 40); f.line(440, 110, 590, 110); f.coil(610, 110, 'COMP'); f.line(627, 110, 660, 110)
f.line(60, 170, 400, 170); f.no(400, 170, 'C', 40); f.line(440, 170, 590, 170); f.coil(610, 170, 'CFM'); f.line(627, 170, 660, 170)
f.text(690, 114, '1', 13, 'middle', fill=MUTED); f.text(690, 174, '2', 13, 'middle', fill=MUTED)
f.text(360, 212, 'Line voltage, 240 V', 13, 'middle', fill=MUTED)
for k in range(3):
    f.path(f'M 120 {250+k*16} a 8 8 0 0 1 0 16', stroke=RED, sw=2)
    f.path(f'M 150 {250+k*16} a 8 8 0 0 0 0 16', stroke=BLUE, sw=2)
f.text(135, 320, 'TR', 13, 'middle', 'bold')
rails(f, 350, 440, 'R', 'C')
f.line(60, 400, 110, 400); f.switch(110, 400, 'T-stat Y', closed=False)
f.line(154, 400, 220, 400); f.nc(220, 400, 'HPS', 36); f.line(256, 400, 330, 400)
f.no(330, 400, 'LPS', 36); f.line(366, 400, 590, 400); f.coil(610, 400, 'C'); f.line(627, 400, 660, 400)
f.text(690, 404, '3', 13, 'middle', fill=MUTED)
f.text(360, 466, 'Control voltage, 24 V. Rung 3 energizes contactor C, which closes the contacts in rungs 1 and 2.', 12, 'middle')
f.save()

# E2 troubleshooting voltage across open switch
f = Fig('e2-voltage-test', 'Finding an open switch: full voltage appears across the open device', 300)
f.text(360, 28, 'Find the open with a voltmeter', 20, 'middle', 'bold')
rails(f, 70, 200, 'R', 'C')
f.line(60, 140, 160, 140); f.nc(160, 140, 'S1 closed', 40); f.line(200, 140, 300, 140)
f.switch(300, 140, 'S2 open', closed=False); f.line(344, 140, 590, 140); f.coil(610, 140, 'C'); f.line(627, 140, 660, 140)
f.circle(180, 230, 20, fill='#FFF8E6'); f.text(180, 236, '0 V', 12, 'middle', 'bold')
f.path('M 160 140 L 160 230 L 162 230'); f.path('M 200 140 L 200 230 L 198 230')
f.circle(322, 230, 20, fill='#FAE8E9'); f.text(322, 236, '24 V', 12, 'middle', 'bold', RED)
f.path('M 300 140 L 300 230 L 302 230'); f.path('M 344 140 L 344 230 L 342 230')
f.text(400, 270, 'A closed device reads 0 V across it. The open device reads the full supply voltage.', 13, 'middle')
f.save()
print('ok')
