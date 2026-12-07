import sys; sys.path.insert(0, '/tmp/tb')
from fig import *

# B1 tubing tools
f = Fig('b1-tubing-tools', 'Tube cutter, flare and swage: the three copper tubing operations', 440)
f.text(360, 32, 'Cutting, flaring and swaging soft copper', 20, 'middle', 'bold')
# cutter
f.rect(30, 56, 210, 360, fill=PANEL)
f.text(135, 84, '1  Cut', 17, 'middle', 'bold')
f.rect(60, 180, 150, 26, fill='#E9A66B', stroke=INK, r=2)
f.circle(135, 160, 14, fill='#FFFFFF'); f.text(135, 140, 'cutting wheel', 12, 'middle')
f.circle(115, 226, 10, fill='#FFFFFF'); f.circle(155, 226, 10, fill='#FFFFFF')
f.text(135, 258, 'rollers', 12, 'middle')
f.lines(46, 300, ['Tighten a little each turn.', 'Too much pressure flattens', 'the tube and leaves a burr.', 'Ream the burr after', 'cutting.'], 13)
# flare
f.rect(255, 56, 210, 360, fill=PANEL)
f.text(360, 84, '2  Flare', 17, 'middle', 'bold')
f.path('M 300 180 L 380 180 L 410 150 M 300 206 L 380 206 L 410 236', sw=3, stroke='#B5651D')
f.path('M 404 140 L 420 140 L 420 246 L 404 246', sw=2, stroke=MUTED)
f.text(360, 274, '45 degree flare face', 13, 'middle')
f.lines(272, 300, ['Slip the flare nut on first.', 'Clamp in the flaring bar', 'with the right height,', 'then form the cone.', 'Seals metal to metal.'], 13)
# swage
f.rect(480, 56, 210, 360, fill=PANEL)
f.text(585, 84, '3  Swage', 17, 'middle', 'bold')
f.path('M 500 186 L 570 186 M 500 200 L 570 200', sw=3, stroke='#B5651D')
f.path('M 556 178 L 676 178 M 556 208 L 676 208', sw=3, stroke='#B5651D')
f.path('M 556 178 L 556 208', sw=1, stroke=MUTED, dash='3 3')
f.text(585, 236, 'overlap = socket depth', 13, 'middle')
f.lines(496, 300, ['Expand one tube end so the', 'other slides in. Gives a', 'brazed joint with no', 'coupling fitting. Use on', 'annealed (soft) tube.'], 13)
f.save()

# B1 levels
f = Fig('b1-level-plumb', 'Reading a spirit level for level and plumb', 300)
f.text(360, 32, 'Level and plumb', 20, 'middle', 'bold')
f.rect(60, 120, 260, 36, fill=GOLD, stroke=INK, r=4)
f.rect(160, 126, 60, 24, fill='#E8F3EA', stroke=INK, r=10)
f.line(178, 126, 178, 150, stroke=INK, sw=1.5); f.line(202, 126, 202, 150, stroke=INK, sw=1.5)
f.circle(190, 138, 8, fill='#FFFFFF', stroke=MUTED, sw=1)
f.text(190, 106, 'bubble centred between the lines', 13, 'middle')
f.text(190, 186, 'LEVEL: horizontal', 16, 'middle', 'bold')
f.lines(60, 214, ['A condensing unit pad, a drain line', 'slope or a unit base is set with the', 'horizontal vial.'], 13)
f.rect(500, 50, 36, 220, fill=GOLD, stroke=INK, r=4)
f.rect(506, 140, 24, 50, fill='#E8F3EA', stroke=INK, r=10)
f.text(560, 140, 'PLUMB: vertical', 16, 'start', 'bold')
f.lines(560, 166, ['Risers, wall brackets', 'and hangers use the', 'vertical vial. A plumb', 'bob or laser does the', 'same over long drops.'], 13)
f.save()

# B3 capillary joint
f = Fig('b3-capillary-joint', 'Capillary action draws filler metal into the gap of a socket joint', 360)
f.text(360, 32, 'How a brazed socket joint works', 20, 'middle', 'bold')
f.rect(120, 130, 380, 22, fill='#E9A66B', stroke=INK, r=0)
f.rect(120, 208, 380, 22, fill='#E9A66B', stroke=INK, r=0)
f.rect(300, 116, 380, 14, fill='#C47A3C', stroke=INK, r=0)
f.rect(300, 230, 380, 14, fill='#C47A3C', stroke=INK, r=0)
f.rect(300, 152, 200, 4, fill=GOLD, stroke=GOLD, sw=0, r=0)
f.rect(300, 204, 200, 4, fill=GOLD, stroke=GOLD, sw=0, r=0)
f.text(150, 186, 'tube', 14, 'start', 'bold'); f.text(600, 186, 'fitting', 14, 'middle', 'bold')
f.arrow(300, 96, 300, 112, stroke=RED); f.text(290, 104, 'filler fed here', 13, 'end', fill=RED)
f.arrow(320, 154, 480, 154, stroke=GOLD, sw=2)
f.label(420, 206, 150, 290, 'clearance gap: about 0.025 to 0.13 mm (0.001 to 0.005 in)', 13)
f.label(500, 244, 150, 320, 'socket depth: the length of the bond', 13)
f.text(60, 58, 'Heat the fitting and tube evenly. The alloy melts on contact and capillary', 13)
f.text(60, 76, 'action pulls it through the whole gap, even uphill.', 13)
f.save()

# B3 oxy-fuel setup
f = Fig('b3-oxyfuel-setup', 'Parts of an oxy-acetylene brazing outfit', 470)
f.text(360, 32, 'Oxy-fuel outfit from cylinder to tip', 20, 'middle', 'bold')
f.rect(60, 140, 70, 290, fill='#E8F3EA', stroke=GREEN, r=20); f.text(95, 300, 'OXYGEN', 13, 'middle', 'bold', GREEN)
f.rect(170, 160, 80, 270, fill='#FAE8E9', stroke=RED, r=20); f.text(210, 300, 'ACETYLENE', 12, 'middle', 'bold', RED)
for cx, col in ((95, GREEN), (210, RED)):
    f.rect(cx - 16, 112 if cx == 95 else 132, 32, 28, fill='#FFFFFF', stroke=INK, r=3)
    f.circle(cx - 18, 100 if cx == 95 else 120, 13, fill='#FFFFFF'); f.circle(cx + 18, 100 if cx == 95 else 120, 13, fill='#FFFFFF')
f.text(270, 78, 'regulators, each with two gauges:', 13)
f.text(270, 96, 'cylinder pressure and working pressure', 12, fill=MUTED)
f.rect(140, 100, 20, 14, fill=GOLD, stroke=INK, r=2)
f.path('M 130 126 C 300 140 380 230 520 230', stroke=GREEN, sw=4)
f.path('M 250 146 C 330 160 400 244 520 244', stroke=RED, sw=4)
f.rect(518, 222, 18, 30, fill=GOLD, stroke=INK, r=2)
f.text(470, 214, 'flashback arrestors', 13, 'middle')
f.rect(536, 226, 110, 22, fill=MUTED, stroke=INK, r=4)
f.text(590, 274, 'torch handle', 13, 'middle')
f.path('M 646 237 L 690 220', sw=4, stroke=INK)
f.text(690, 206, 'tip', 13, 'end')
f.lines(300, 330, ['Oxygen hose green, right hand thread.', 'Fuel hose red, left hand thread with', 'a notched nut. Arrestors at the', 'regulator, at the torch, or both.', 'Never run acetylene above 103 kPa', '(15 psig) working pressure.'], 14)
f.save()

# B3 flames
f = Fig('b3-flame-types', 'Carburizing, neutral and oxidizing oxy-acetylene flames', 330)
f.text(360, 32, 'Reading the oxy-acetylene flame', 20, 'middle', 'bold')
names = [('Carburizing (reducing)', 'excess acetylene: a feather', 'around the inner cone'),
         ('Neutral', 'equal gases: a sharp, clean', 'inner cone. Use for brazing'),
         ('Oxidizing', 'excess oxygen: short, pointed', 'cone, hissing. Avoid')]
for i, (a, b, c) in enumerate(names):
    y = 80 + i * 82
    f.rect(30, y - 30, 30, 26, fill=MUTED, stroke=INK, r=3)
    L = [150, 110, 80][i]
    f.path(f'M 60 {y-24} Q {60+L*1.9} {y-17} {60+L*2.1} {y-17} Q {60+L*1.9} {y-10} 60 {y-10} Z', fill='#DDE8FF', stroke=BLUE, sw=1.5)
    if i == 0:
        f.path(f'M 60 {y-21} Q 150 {y-17} 170 {y-17} Q 150 {y-13} 60 {y-13} Z', fill='#FFEBB2', stroke=GOLD, sw=1.5)
    cone = [36, 42, 26][i]
    f.path(f'M 60 {y-21} Q {60+cone} {y-18} {60+cone+6} {y-17} Q {60+cone} {y-16} 60 {y-13} Z', fill='#FFFFFF', stroke=INK, sw=1.5)
    f.text(420, y - 22, a, 15, weight='bold')
    f.text(420, y - 4, b, 13); f.text(420, y + 13, c, 13)
f.save()

# B4 manifold
f = Fig('b4-gauge-manifold', 'A two valve gauge manifold with colour coded hoses', 460)
f.text(360, 32, 'The gauge manifold', 20, 'middle', 'bold')
f.rect(170, 180, 380, 70, fill=PANEL, stroke=INK, r=10)
for cx, col, t in ((250, BLUE, 'compound'), (470, RED, 'high pressure')):
    f.circle(cx, 120, 56, fill='#FFFFFF', stroke=col, sw=5)
    f.text(cx, 116, t, 13, 'middle', 'bold', col)
    f.text(cx, 136, 'kPa / psig', 12, 'middle', fill=MUTED)
    f.line(cx, 176, cx, 180, sw=6)
f.circle(200, 215, 18, fill=BLUE, stroke=INK); f.circle(520, 215, 18, fill=RED, stroke=INK)
f.text(200, 272, 'low side valve', 13, 'middle'); f.text(520, 272, 'high side valve', 13, 'middle')
for x, col, lab in ((280, BLUE, 'to suction service port'), (360, GOLD, 'to vacuum pump, recovery or cylinder'), (440, RED, 'to discharge or liquid port')):
    f.path(f'M {x} 250 C {x} 330 {x} 360 {x - 20 if x < 360 else x + 20 if x > 360 else x} 410', stroke=col, sw=7)
f.text(150, 420, 'blue hose: low side', 14, 'middle', 'bold', BLUE)
f.text(360, 438, 'yellow hose: utility', 14, 'middle', 'bold', '#BF8D00')
f.text(570, 420, 'red hose: high side', 14, 'middle', 'bold', RED)
f.lines(560, 70, ['A compound gauge', 'reads both vacuum', 'and pressure.'], 13, fill=MUTED)
f.save()

# B4 evacuation setup
f = Fig('b4-evacuation-setup', 'A deep vacuum setup with core removal tools and a micron gauge', 380)
f.text(360, 32, 'Fast, accurate evacuation', 20, 'middle', 'bold')
f.rect(40, 230, 150, 100, fill=PANEL, stroke=INK); f.text(115, 286, 'VACUUM PUMP', 13, 'middle', 'bold')
f.rect(70, 210, 30, 20, fill=GOLD, stroke=INK, r=2); f.text(85, 200, 'ballast', 12, 'middle')
f.rect(520, 150, 160, 180, fill='#FFFFFF', stroke=INK, r=12); f.text(600, 244, 'SYSTEM', 15, 'middle', 'bold')
f.rect(470, 120, 28, 46, fill=MUTED, stroke=INK, r=3); f.rect(470, 270, 28, 46, fill=MUTED, stroke=INK, r=3)
f.text(484, 108, 'core tool', 12, 'middle'); f.text(484, 338, 'core tool', 12, 'middle')
f.path('M 190 260 C 300 260 350 143 470 143', stroke=GOLD, sw=9)
f.path('M 190 300 C 300 300 350 293 470 293', stroke=GOLD, sw=9)
f.text(320, 196, 'short, large diameter hoses', 13, 'middle')
f.rect(560, 60, 90, 46, fill='#E8F3EA', stroke=GREEN, r=6); f.text(605, 89, '480 micron', 13, 'middle', 'bold', GREEN)
f.line(605, 106, 605, 150, stroke=GREEN, sw=3)
f.text(470, 70, 'micron gauge at', 13, 'end'); f.text(470, 88, 'the system, not the pump', 13, 'end')
f.save()

# B4 decay test graph
f = Fig('b4-decay-test', 'Micron gauge readings after isolating the pump: tight dry, moisture, and leak', 400)
f.text(360, 30, 'Reading a standing vacuum (decay) test', 20, 'middle', 'bold')
X0, Y0, W, H = 90, 340, 580, 270
f.line(X0, Y0, X0 + W, Y0); f.line(X0, Y0, X0, Y0 - H)
f.text(X0 + W / 2, 380, 'time after the pump is isolated, minutes', 14, 'middle')
f.text(30, 200, 'microns', 14, 'middle')
for v in (500, 1000, 1500, 2000, 2500):
    y = Y0 - v / 2500 * H
    f.line(X0 - 5, y, X0 + W, y, stroke='#E5E0DA', sw=1)
    f.text(X0 - 10, y + 5, str(v), 12, 'end', fill=MUTED)
for m in (0, 5, 10, 15):
    x = X0 + m / 15 * W
    f.text(x, Y0 + 20, str(m), 12, 'middle', fill=MUTED)
def curve(pts, col, dash=None):
    d = 'M ' + ' L '.join(f'{X0 + t / 15 * W:.1f} {Y0 - v / 2500 * H:.1f}' for t, v in pts)
    f.path(d, stroke=col, sw=3, dash=dash)
curve([(0, 400), (2, 430), (5, 450), (10, 460), (15, 465)], GREEN)
curve([(0, 400), (1, 700), (3, 1000), (6, 1150), (10, 1200), (15, 1210)], GOLD)
curve([(0, 400), (3, 800), (6, 1200), (9, 1600), (12, 2000), (15, 2400)], RED)
f.text(600, 300, 'tight and dry: levels off', 13, 'middle', fill=GREEN)
f.text(560, 190, 'moisture: rises, then levels', 13, 'middle', fill='#BF8D00')
f.text(470, 100, 'leak: keeps rising', 13, 'middle', fill=RED)
f.save()

# B4 push pull
f = Fig('b4-push-pull', 'Push pull liquid recovery', 420)
f.text(360, 30, 'Push pull liquid recovery', 20, 'middle', 'bold')
f.rect(40, 90, 180, 250, fill='#FFFFFF', stroke=INK, r=12); f.text(130, 130, 'SYSTEM', 15, 'middle', 'bold')
f.rect(52, 230, 156, 98, fill='#FFEBB2', stroke='none', r=6); f.text(130, 290, 'liquid', 14, 'middle')
f.rect(500, 140, 150, 220, fill='#D9D9D9', stroke=INK, r=30); f.rect(500, 140, 150, 44, fill=GOLD, stroke=INK, r=20)
f.text(575, 260, 'RECOVERY', 13, 'middle', 'bold'); f.text(575, 278, 'CYLINDER', 13, 'middle', 'bold')
f.rect(512, 290, 126, 60, fill='#FFEBB2', stroke='none', r=6)
f.rect(300, 60, 120, 70, fill=PANEL, stroke=INK); f.text(360, 100, 'recovery unit', 13, 'middle', 'bold')
f.path('M 208 300 L 280 300 L 280 380 L 690 380 L 690 115 L 610 115 L 610 136', stroke=RED, sw=5, dash='14 6', arrow=True)
f.text(400, 400, 'liquid pushed from the system to the cylinder liquid valve', 13, 'middle', fill=RED)
f.path('M 540 140 L 540 95 L 420 95', stroke=BLUE, sw=5, arrow=True)
f.text(480, 84, 'vapour pulled', 13, 'middle', fill=BLUE)
f.path('M 300 95 L 180 95 L 180 110', stroke=RED, sw=5, arrow=True)
f.text(240, 84, 'vapour pushed', 13, 'middle', fill=RED)
f.lines(240, 170, ['Higher pressure on top of the', 'system liquid pushes it into the', 'cylinder, which the unit keeps', 'at a lower pressure. Stop when', 'the sight glass shows vapour,', 'then finish in vapour mode.'], 13)
f.save()
print('ok')
