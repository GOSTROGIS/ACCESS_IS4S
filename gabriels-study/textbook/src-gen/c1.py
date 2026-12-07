import sys, math; sys.path.insert(0, '/tmp/tb')
from fig import *

# pipe measurement terms
f = Fig('c1-pipe-measurements', 'Piping measurement terms: centre to centre, end to centre, socket depth and fitting allowance', 400)
f.text(360, 30, 'Piping measurement terms', 20, 'middle', 'bold')
CU, CU2 = '#E9A66B', '#C47A3C'
# two elbows joined by a tube
f.rect(60, 150, 70, 40, fill=CU2, stroke=INK, r=4)    # left elbow body horizontal leg
f.rect(80, 190, 40, 120, fill=CU2, stroke=INK, r=4)    # left elbow down leg
f.rect(130, 156, 460, 28, fill=CU, stroke=INK, r=0)    # tube
f.rect(590, 150, 70, 40, fill=CU2, stroke=INK, r=4)
f.rect(600, 190, 40, 120, fill=CU2, stroke=INK, r=4)
f.line(100, 120, 100, 330, stroke=RED, dash='8 5'); f.line(620, 120, 620, 330, stroke=RED, dash='8 5')
f.text(100, 112, 'centre line', 12, 'middle', fill=RED); f.text(620, 112, 'centre line', 12, 'middle', fill=RED)
def dim(x1, x2, y, s, col=INK):
    f.line(x1, y, x2, y, stroke=col, sw=1.5)
    f.line(x1, y - 8, x1, y + 8, stroke=col, sw=1.5); f.line(x2, y - 8, x2, y + 8, stroke=col, sw=1.5)
    f.text((x1 + x2) / 2, y - 6, s, 13, 'middle', fill=col)
dim(100, 620, 80, 'centre to centre (C to C)', RED)
dim(130, 590, 230, 'tube length = end to end', INK)
dim(100, 130, 262, '', BLUE)
dim(100, 150, 292, '', GREEN)
f.text(170, 266, 'fitting allowance (take out): centre to the tube end', 13, 'start', fill=BLUE)
f.text(170, 296, 'end to centre of the fitting (centre to face)', 13, 'start', fill=GREEN)
f.line(130, 150, 130, 140, stroke=MUTED, sw=1); f.line(150, 150, 150, 140, stroke=MUTED, sw=1)
f.text(140, 136, 'socket depth', 12, 'middle', fill=MUTED)
f.text(360, 360, 'Tube length = C to C minus the two fitting allowances.', 15, 'middle', 'bold')
f.text(360, 382, 'Fitting allowance = end to centre minus socket depth.', 14, 'middle')
f.save()

# offset triangle
f = Fig('c1-offset-triangle', 'A pipe offset is a right triangle: offset, run and travel', 380)
f.text(360, 30, 'The offset triangle', 20, 'middle', 'bold')
A, B, C = (120, 320), (440, 320), (440, 100)
f.line(40, 320, 120, 320, stroke=BLUE, sw=10); f.line(440, 100, 660, 100, stroke=BLUE, sw=10)
f.line(A[0], A[1], C[0], C[1], stroke=BLUE, sw=10)
f.line(A[0], A[1], B[0], B[1], stroke=MUTED, sw=2, dash='8 5'); f.line(B[0], B[1], C[0], C[1], stroke=MUTED, sw=2, dash='8 5')
f.rect(422, 302, 18, 18, fill='none', stroke=MUTED, sw=1.5, r=0)
f.text(280, 348, 'RUN (side adjacent)', 14, 'middle', 'bold')
f.text(452, 216, 'OFFSET or SET', 14, 'start', 'bold'); f.text(452, 236, '(side opposite)', 13, 'start')
f.text(250, 196, 'TRAVEL', 15, 'end', 'bold', BLUE); f.text(250, 216, '(hypotenuse)', 13, 'end', fill=BLUE)
f.path('M 180 320 A 60 60 0 0 0 168 286', stroke=RED, sw=2); f.text(196, 306, 'θ', 16, 'start', 'bold', RED)
f.lines(480, 280, ['travel = offset ÷ sin θ', 'run = offset ÷ tan θ', '', '45°: travel = 1.414 × offset', '60°: travel = 1.155 × offset', '30°: travel = 2.000 × offset'], 13)
f.save()

# parallel offset
f = Fig('c1-parallel-offset', 'Two parallel pipes turning a 45 degree offset: the outer pipe must be longer', 420)
f.text(360, 30, 'Parallel offset with equal spread', 20, 'middle', 'bold')
s = 70
for k, col in ((0, BLUE), (1, RED)):
    y0 = 340 - k * s
    xs = 100 + k * s * math.tan(math.radians(22.5))
    xe = 360 + k * s * math.tan(math.radians(22.5))
    f.line(40, y0, xs, y0, stroke=col, sw=8)
    f.line(xs, y0, xs + 160, y0 - 160, stroke=col, sw=8)
    f.line(xs + 160, y0 - 160, 680, y0 - 160, stroke=col, sw=8)
    f.circle(xs, y0, 6, fill=INK); f.circle(xs + 160, y0 - 160, 6, fill=INK)
f.line(100, 340, 100, 270, stroke=MUTED, sw=1.5, dash='5 4')
f.line(100, 270, 129, 270, stroke=GREEN, sw=3)
f.text(70, 262, 'difference', 12, 'middle', fill=GREEN)
f.text(56, 312, 'spread', 13, 'end'); f.line(60, 340, 60, 270, stroke=INK, sw=1.5)
f.lines(430, 330, ['The second pipe starts its turn later', 'by: spread × tan(angle ÷ 2).', 'For a 45° offset: spread × 0.4142.'], 14)
f.save()

# pressure scales
f = Fig('c1-pressure-scales', 'Absolute pressure equals gauge pressure plus atmospheric pressure', 380)
f.text(360, 30, 'Gauge and absolute pressure', 20, 'middle', 'bold')
x = 200
f.line(x, 60, x, 340, sw=3); f.line(x + 260, 60, x + 260, 340, sw=3)
f.text(x, 52, 'ABSOLUTE', 14, 'middle', 'bold'); f.text(x + 260, 52, 'GAUGE', 14, 'middle', 'bold')
for y, a, g in ((330, '0 kPa (a)  perfect vacuum', '-101.3 kPa (g)'), (230, '101.3 kPa (a)  atmosphere', '0 kPa (g)'), (90, '791.3 kPa (a)', '690 kPa (g)')):
    f.line(x - 20, y, x + 255, y, stroke=MUTED, sw=1.5, dash='6 4')
    f.text(x - 26, y + 5, a, 13, 'end'); f.text(x + 272, y + 5, g, 13, 'start')
f.rect(x + 100, 230, 60, 100, fill='#DDE8FF', stroke=BLUE); f.text(x + 130, 290, 'vacuum', 12, 'middle', fill=BLUE)
f.rect(x + 100, 90, 60, 140, fill='#FAE8E9', stroke=RED); f.text(x + 130, 166, 'gauge', 12, 'middle', fill=RED)
f.text(360, 370, 'kPa (a) = kPa (g) + 101.3     psia = psig + 14.7', 15, 'middle', 'bold')
f.save()

# heat curve
f = Fig('c1-heating-curve', 'Heating curve of water: sensible heat raises temperature, latent heat changes state', 420)
f.text(360, 30, 'Sensible and latent heat for 1 kg of water', 20, 'middle', 'bold')
X0, Y0 = 90, 360
f.line(X0, Y0, 680, Y0); f.line(X0, Y0, X0, 100)
f.text(380, 400, 'heat added, kJ', 14, 'middle')
f.text(X0, 92, '°C', 14, 'middle')
tot = 3030.9
def px(q): return X0 + q / tot * 570
def py(t): return 340 - (t + 20) / 130 * 220
pts = [(0, -10), (20.9, 0), (354.9, 0), (773.9, 100), (3030.9, 100)]
for i in range(len(pts) - 1):
    (q1, t1), (q2, t2) = pts[i], pts[i + 1]
    col = RED if t1 == t2 else BLUE
    f.line(px(q1), py(t1), px(q2), py(t2), stroke=col, sw=4)
for t in (-10, 0, 100):
    f.text(X0 - 8, py(t) + 5, str(t), 12, 'end', fill=MUTED)
f.text(px(60), py(0) + 18, 'melting: 334 kJ latent', 13, 'start', fill=RED)
f.text(px(600), py(50), 'water warms: 419 kJ sensible', 13, 'start', fill=BLUE)
f.text(px(1900), py(100) - 12, 'boiling: 2257 kJ latent', 13, 'middle', fill=RED)
f.text(px(30) + 6, py(-10) + 34, 'ice warms', 12, 'start', fill=BLUE)
f.text(380, 60, 'Flat lines: temperature does not change while the state changes.', 13, 'middle', fill=MUTED)
f.save()

# heat transfer
f = Fig('c1-heat-transfer', 'Conduction, convection and radiation', 340)
f.text(360, 30, 'Three ways heat moves', 20, 'middle', 'bold')
for i, (t, s) in enumerate((('Conduction', 'through a solid, molecule to molecule'), ('Convection', 'carried by a moving fluid'), ('Radiation', 'by infrared waves, no contact'))):
    x = 20 + i * 235
    f.rect(x, 54, 220, 270, fill=PANEL)
    f.text(x + 110, 82, t, 17, 'middle', 'bold')
    f.text(x + 110, 308, s, 12, 'middle', fill=MUTED)
f.rect(50, 170, 160, 26, fill='#E9A66B', stroke=INK, r=0)
f.path('M 50 210 Q 40 230 55 250', stroke=RED, sw=6); f.text(60, 150, 'hot end', 12)
f.arrow(70, 183, 190, 183, stroke=RED)
f.text(130, 230, 'copper tube wall', 12, 'middle')
f.rect(285, 230, 160, 40, fill='#FAE8E9', stroke=RED); f.text(365, 255, 'heater', 13, 'middle')
f.path('M 320 225 C 300 180 340 150 320 110', stroke=RED, sw=3, arrow=True)
f.path('M 410 110 C 430 150 390 180 410 225', stroke=BLUE, sw=3, arrow=True)
f.text(365, 150, 'warm air rises', 12, 'middle')
f.circle(560, 190, 34, fill=GOLD, stroke=RED)
for k in range(5):
    a = -0.8 + k * 0.4
    f.arrow(560 + 42 * math.cos(a), 190 + 42 * math.sin(a), 560 + 95 * math.cos(a), 190 + 95 * math.sin(a), stroke=RED, sw=2)
f.save()

# hydraulic press
f = Fig('c1-hydraulic-lift', 'Pascal\'s principle in a hydraulic lift', 340)
f.text(360, 30, 'Mechanical advantage in fluid power', 20, 'middle', 'bold')
f.path('M 120 120 L 120 260 L 540 260 L 540 120', stroke=INK, sw=3)
f.path('M 160 120 L 160 220 L 440 220 L 440 120', stroke=INK, sw=3)
f.rect(122, 224, 416, 34, fill='#DDE8FF', stroke='none', r=0)
f.rect(122, 150, 36, 74, fill='#DDE8FF', stroke='none', r=0); f.rect(442, 170, 96, 54, fill='#DDE8FF', stroke='none', r=0)
f.rect(122, 140, 36, 10, fill=MUTED, stroke=INK, r=0); f.rect(442, 160, 96, 10, fill=MUTED, stroke=INK, r=0)
f.arrow(140, 80, 140, 136, stroke=RED, sw=3); f.text(140, 72, '200 N in', 13, 'middle', fill=RED)
f.arrow(490, 156, 490, 90, stroke=GREEN, sw=3); f.text(490, 82, '3,200 N out', 13, 'middle', fill=GREEN)
f.text(140, 300, '25 mm piston', 13, 'middle'); f.text(490, 300, '100 mm piston', 13, 'middle')
f.text(330, 300, 'same pressure everywhere', 13, 'middle', fill=BLUE)
f.text(360, 330, 'MA = (100 ÷ 25)² = 16, but the small piston moves 16 times as far.', 13, 'middle')
f.save()
print('ok')
