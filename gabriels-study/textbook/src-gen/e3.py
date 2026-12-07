import sys, math; sys.path.insert(0, '/tmp/tb')
from fig import *

def rails(f, top, bot, l1='L1', l2='L2', x1=60, x2=660):
    f.line(x1, top, x1, bot, stroke=RED, sw=4); f.line(x2, top, x2, bot, stroke=BLUE, sw=4)
    f.text(x1, top - 10, l1, 15, 'middle', 'bold', RED); f.text(x2, top - 10, l2, 15, 'middle', 'bold', BLUE)

def winding(f, x, y, lab, col=INK, n=4):
    for k in range(n):
        f.path(f'M {x+k*16} {y} a 8 8 0 0 1 16 0', stroke=col, sw=2.5)
    f.text(x + n * 8, y - 16, lab, 13, 'middle', 'bold', col)
    return x + n * 16

# split phase and PSC
f = Fig('e3-single-phase-motors', 'Split phase, capacitor start and permanent split capacitor motor circuits', 470)
f.text(360, 28, 'Single phase motor circuits', 20, 'middle', 'bold')
rails(f, 70, 440)
f.text(360, 74, 'Split phase', 15, 'middle', 'bold')
f.line(60, 110, 420, 110); x = winding(f, 420, 110, 'run', BLUE); f.line(x, 110, 660, 110)
f.line(60, 160, 260, 160); f.nc(260, 160, 'centrifugal sw', 40); f.line(300, 160, 420, 160); x = winding(f, 420, 160, 'start', RED); f.line(x, 160, 660, 160)
f.text(360, 220, 'Capacitor start: add a start capacitor in series with the start winding', 15, 'middle', 'bold')
f.line(60, 260, 420, 260); x = winding(f, 420, 260, 'run', BLUE); f.line(x, 260, 660, 260)
f.line(60, 310, 180, 310); f.nc(180, 310, 'switch', 40); f.line(220, 310, 300, 310)
f.line(300, 296, 300, 324, sw=3); f.path('M 312 296 Q 306 310 312 324', sw=3); f.text(306, 340, 'start cap', 12, 'middle')
f.line(312, 310, 420, 310); x = winding(f, 420, 310, 'start', RED); f.line(x, 310, 660, 310)
f.text(360, 370, 'PSC: a run capacitor stays in circuit, no switch', 15, 'middle', 'bold')
f.line(60, 410, 300, 410); f.line(300, 396, 300, 424, sw=3); f.line(312, 396, 312, 424, sw=3); f.text(306, 440, 'run cap', 12, 'middle')
f.line(312, 410, 420, 410); x = winding(f, 420, 410, 'start (aux)', RED); f.line(x, 410, 660, 410)
f.save()

# CSR potential relay
f = Fig('e3-potential-relay', 'Schematic of a CSR compressor with potential relay, start capacitor and run capacitor', 440)
f.text(360, 28, 'Potential relay starting a CSR compressor', 20, 'middle', 'bold')
rails(f, 70, 340)
f.line(60, 110, 140, 110); f.circle(140, 110, 5, fill=INK); f.text(140, 98, 'C', 14, 'middle', 'bold')
f.line(140, 110, 300, 110); x = winding(f, 300, 110, 'run winding (C to R)', BLUE); f.line(x, 110, 600, 110)
f.circle(600, 110, 5, fill=INK); f.text(600, 98, 'R', 14, 'middle', 'bold'); f.line(600, 110, 660, 110)
f.line(140, 110, 140, 190); f.line(140, 190, 300, 190); x = winding(f, 300, 190, 'start winding (C to S)', RED); f.line(x, 190, 420, 190)
f.circle(420, 190, 5, fill=INK); f.text(420, 178, 'S', 14, 'middle', 'bold')
f.line(420, 190, 510, 190); f.line(510, 176, 510, 204, sw=3); f.line(522, 176, 522, 204, sw=3); f.text(516, 222, 'run cap', 12, 'middle')
f.line(522, 190, 660, 190)
f.line(420, 190, 420, 270); f.text(430, 262, '2', 13, 'start', 'bold')
f.nc(420, 270, None, 44); f.text(442, 252, 'contacts 2 to 1', 12, 'middle'); f.text(470, 262, '1', 13, 'start', 'bold')
f.line(464, 270, 540, 270); f.rect(540, 258, 50, 24, fill='#FFFFFF', stroke=INK, r=3); f.text(565, 300, 'start cap', 12, 'middle')
f.line(590, 270, 660, 270)
f.line(420, 270, 420, 330); f.line(420, 330, 296, 330); f.coil(280, 330, '2-5', r=16); f.line(264, 330, 140, 330); f.line(140, 330, 140, 190)
f.text(152, 322, '5', 13, 'start', 'bold')
f.lines(40, 380, ['At start the NC contacts put the start capacitor in circuit. As the motor nears full speed, the start winding', 'generates a higher voltage (back EMF) across coil 2-5, which pulls in and opens contacts 1-2.'], 13)
f.save()

# winding resistance
f = Fig('e3-winding-resistance', 'Identifying C, S and R on a compressor by resistance readings', 320)
f.text(360, 28, 'Find C, S and R with an ohmmeter', 20, 'middle', 'bold')
f.circle(200, 180, 100, fill=PANEL)
P = {'C': (200, 105), 'S': (140, 230), 'R': (260, 230)}
for k, (x, y) in P.items():
    f.circle(x, y, 16, fill='#FFFFFF'); f.text(x, y + 5, k, 15, 'middle', 'bold')
f.line(200, 121, 200, 180, stroke=MUTED); f.line(200, 180, 152, 220, stroke=RED, sw=3); f.line(200, 180, 248, 220, stroke=BLUE, sw=3)
rows = [('R to S', '7.0 Ω', 'highest: both windings in series'), ('C to S', '5.2 Ω', 'start winding'), ('C to R', '1.8 Ω', 'run winding, lowest'),
        ('Check', '5.2 + 1.8 = 7.0 Ω', 'readings add up'), ('Any pin to shell', 'should be infinite', 'otherwise grounded')]
for i, (a, b, c) in enumerate(rows):
    y = 90 + i * 40
    f.text(340, y, a, 14, weight='bold'); f.text(470, y, b, 14, 'start', 'bold', RED if i < 3 else INK); f.text(340, y + 18, c, 12, fill=MUTED)
f.save()

# start stop with holding contact
f = Fig('e3-start-stop', 'Three wire start stop control with a holding contact and overload contact', 360)
f.text(360, 28, 'Start, stop and hold: a magnetic starter', 20, 'middle', 'bold')
rails(f, 70, 240)
f.line(60, 130, 100, 130); f.nc(100, 130, 'STOP', 40); f.line(140, 130, 180, 130)
f.no(180, 130, 'START', 40); f.line(220, 130, 300, 130); f.nc(300, 130, 'OL', 40); f.line(340, 130, 590, 130)
f.coil(610, 130, 'M'); f.line(627, 130, 660, 130)
f.path('M 160 130 L 160 210 L 180 210'); f.no(180, 210, None, 40); f.text(200, 236, 'M aux (holding)', 12, 'middle'); f.path('M 220 210 L 240 210 L 240 130')
f.lines(30, 280, ['Press START: coil M pulls in, the M auxiliary contact closes and holds the circuit after START is', 'released. Press STOP, or let the overload (OL) trip, and the coil drops out. After a power', 'failure the motor stays off until START is pressed again.'], 13)
f.save()

# thermostat wiring
f = Fig('e4-thermostat-wiring', 'Low voltage thermostat wiring for a furnace and air conditioner', 400)
f.text(360, 28, 'Low voltage thermostat terminals', 20, 'middle', 'bold')
f.rect(40, 60, 150, 280, fill=TINT, stroke=GOLD); f.text(115, 86, 'THERMOSTAT', 13, 'middle', 'bold')
f.rect(290, 60, 180, 280, fill=PANEL); f.text(380, 86, 'FURNACE BOARD', 13, 'middle', 'bold')
f.rect(560, 160, 140, 120, fill=PANEL); f.text(630, 186, 'OUTDOOR UNIT', 12, 'middle', 'bold')
terms = [('R', '24 V hot from transformer', RED), ('C', 'common', BLUE), ('Y', 'cooling, compressor', GOLD), ('G', 'indoor fan', GREEN), ('W', 'heat', INK)]
for i, (t, d, col) in enumerate(terms):
    y = 120 + i * 44
    f.text(150, y + 5, t, 15, 'middle', 'bold'); f.text(330, y + 5, t, 15, 'middle', 'bold')
    f.line(165, y, 315, y, stroke=col, sw=3)
    f.text(350, y + 5, d, 12)
f.path('M 470 208 L 540 208 L 540 220 L 600 220', stroke=GOLD, sw=3); f.text(640, 226, 'Y', 14, 'middle', 'bold')
f.path('M 470 164 L 520 164 L 520 250 L 600 250', stroke=BLUE, sw=3); f.text(640, 256, 'C', 14, 'middle', 'bold')
f.text(360, 380, 'Colours follow common practice, but always trace and label the actual wires.', 13, 'middle', fill=MUTED)
f.save()

# pressure switch differential
f = Fig('e4-pressure-differential', 'Cut in, cut out and differential of a low pressure control', 340)
f.text(360, 28, 'Setpoint and differential', 20, 'middle', 'bold')
X0, Y0 = 80, 280
f.line(X0, Y0, 680, Y0); f.line(X0, Y0, X0, 60)
f.text(380, 320, 'time', 13, 'middle'); f.text(40, 170, 'kPa', 13, 'middle')
ci, co = 140, 230
pts = [(0, 140), (40, 230), (40, 230)]
d = 'M 80 120 L 200 210 L 260 120 L 380 210 L 440 120 L 560 210'
f.path(d, stroke=BLUE, sw=3)
f.line(X0, 120, 680, 120, stroke=RED, dash='8 5'); f.text(690, 116, 'cut in', 13, 'end', fill=RED)
f.line(X0, 210, 680, 210, stroke=GREEN, dash='8 5'); f.text(690, 236, 'cut out', 13, 'end', fill=GREEN)
f.line(640, 120, 640, 210, stroke=INK, sw=1.5); f.text(632, 170, 'differential', 13, 'end', 'bold')
f.text(200, 250, 'compressor runs, pressure falls', 12, 'middle', fill=MUTED)
f.text(330, 100, 'off, pressure rises', 12, 'middle', fill=MUTED)
f.save()
print('ok')
