import sys, math; sys.path.insert(0, '/tmp/tb')
from fig import *

# B2 press fitting
f = Fig('b2-press-fitting', 'A press fitting joins copper without a flame', 300)
f.text(360, 32, 'Press fitting: a flameless joint', 20, 'middle', 'bold')
f.rect(60, 130, 300, 30, fill='#E9A66B', stroke=INK, r=0)
f.rect(250, 116, 300, 58, fill='#C47A3C', stroke=INK, r=4)
f.rect(300, 110, 40, 70, fill='#C47A3C', stroke=INK, r=12)
f.circle(320, 124, 6, fill=INK, stroke=INK); f.circle(320, 166, 6, fill=INK, stroke=INK)
f.label(320, 124, 380, 80, 'O-ring or sealing element in the bead', 13)
f.label(200, 145, 120, 220, 'tube inserted to the full depth mark', 13)
f.lines(400, 220, ['The jaw crimps the bead around the tube.', 'Use only fittings rated for refrigerant', 'pressures and the jaws the maker names.'], 13)
f.save()

# B2 GFCI
f = Fig('b2-gfci', 'A ground fault circuit interrupter compares the current going out and coming back', 340)
f.text(360, 32, 'How a GFCI protects you', 20, 'middle', 'bold')
f.rect(40, 80, 200, 200, fill=PANEL, stroke=INK)
f.text(140, 110, 'GFCI', 18, 'middle', 'bold')
f.circle(140, 190, 40, fill='#FFFFFF', stroke=INK)
f.text(140, 195, 'sensor', 13, 'middle')
f.line(100, 170, 600, 170, stroke=RED, sw=4); f.line(100, 210, 600, 210, stroke=BLUE, sw=4)
f.text(380, 160, 'hot: 5.000 A out', 14, 'middle', fill=RED)
f.text(380, 232, 'neutral: 4.994 A back', 14, 'middle', fill=BLUE)
f.rect(600, 150, 80, 80, fill='#FFF8E6', stroke=GOLD); f.text(640, 196, 'drill', 14, 'middle', 'bold')
f.path('M 520 210 C 520 250 500 280 470 296', stroke=GREEN, sw=3, dash='6 4', arrow=True)
f.text(440, 318, '6 mA leaking through a person to ground', 13, 'start', fill=GREEN)
f.lines(40, 306, ['Difference above about 5 mA:', 'trips in a fraction of a second.'], 13, weight='bold')
f.save()

# B5 micrometer
f = Fig('b5-micrometer-reading', 'Reading an inch micrometer: sleeve plus thimble', 330)
f.text(360, 32, 'Reading a 0 to 1 inch micrometer', 20, 'middle', 'bold')
f.rect(60, 140, 360, 40, fill=PANEL, stroke=INK, r=2)
f.line(60, 160, 420, 160, sw=1.5)
x0 = 80
for i in range(0, 15):
    x = x0 + i * 22
    tall = i % 4 == 0
    f.line(x, 160, x, 140 if tall else 148, sw=1.5)
    if tall:
        f.text(x, 132, str(i // 4), 13, 'middle', 'bold')
f.rect(388, 110, 150, 100, fill='#FFF8E6', stroke=INK, r=4)
for k, v in enumerate((10, 11, 12, 13, 14)):
    y = 196 - k * 18
    f.line(388, y, 404, y, sw=1.5)
    f.text(410, y + 5, str(v), 12, 'start')
f.line(380, 160, 404, 160, stroke=RED, sw=2)
f.lines(560, 120, ['Sleeve: 0.300 shows,', 'plus 1 small line', '= 0.325 in', '', 'Thimble line at the', 'datum: 12 = 0.012 in', '', 'Reading: 0.337 in'], 13)
f.text(60, 236, 'Each numbered line on the sleeve is 0.100 in. Each small line is 0.025 in.', 13)
f.text(60, 256, 'Each line on the thimble is 0.001 in, and one turn of the thimble is 0.025 in.', 13)
f.save()

# B5 meter connections
f = Fig('b5-meter-connections', 'Voltmeter in parallel, clamp ammeter around one conductor, ohmmeter on a dead part', 380)
f.text(360, 32, 'Connecting the meter the right way', 20, 'middle', 'bold')
for i, (t, sub) in enumerate((('Voltage', 'live, leads across the load'), ('Current', 'clamp one conductor'), ('Resistance', 'power OFF, part isolated'))):
    x = 20 + i * 235
    f.rect(x, 56, 220, 300, fill=PANEL)
    f.text(x + 110, 84, t, 17, 'middle', 'bold')
    f.text(x + 110, 104, sub, 13, 'middle', fill=MUTED)
# voltmeter
f.line(60, 150, 200, 150, stroke=RED, sw=3); f.line(60, 290, 200, 290, stroke=BLUE, sw=3)
f.coil(130, 220, 'M', r=22)
f.line(130, 150, 130, 198); f.line(130, 242, 130, 290)
f.circle(200, 220, 20, fill='#FFF8E6'); f.text(200, 226, 'V', 15, 'middle', 'bold')
f.line(200, 150, 200, 200, stroke=MUTED); f.line(200, 240, 200, 290, stroke=MUTED)
# ammeter clamp
f.line(275, 220, 435, 220, stroke=RED, sw=3)
f.circle(355, 220, 32, fill='none', stroke=INK, sw=5)
f.text(355, 280, 'one wire only', 13, 'middle')
f.text(355, 300, 'not the whole cord', 13, 'middle')
# ohmmeter
f.resistor(540, 220, 'heater element', 60)
f.line(520, 220, 540, 220); f.line(600, 220, 620, 220)
f.circle(570, 300, 20, fill='#FFF8E6'); f.text(570, 306, 'Ω', 16, 'middle', 'bold')
f.path('M 520 220 L 520 300 L 550 300', stroke=MUTED); f.path('M 620 220 L 620 300 L 590 300', stroke=MUTED)
f.text(570, 340, 'one end disconnected', 13, 'middle')
f.save()

# B5 bourdon tube
f = Fig('b5-bourdon-tube', 'Inside a Bourdon tube pressure gauge', 360)
f.text(360, 32, 'The Bourdon tube gauge', 20, 'middle', 'bold')
f.circle(230, 200, 140, fill='#FFFFFF', stroke=INK, sw=3)
f.path('M 230 330 L 230 300 C 120 290 110 140 220 120 C 300 110 330 180 300 230', stroke='#C47A3C', sw=10)
f.circle(230, 200, 8, fill=INK)
f.line(300, 230, 245, 205, stroke=MUTED, sw=3)
f.line(230, 200, 300, 110, stroke=RED, sw=3)
f.label(140, 180, 420, 120, 'curved, flattened tube', 13)
f.label(300, 230, 420, 190, 'free end moves as pressure rises', 13)
f.label(270, 216, 420, 250, 'linkage and gear turn the pointer', 13)
f.label(230, 320, 420, 310, 'pressure enters at the fixed end', 13)
f.text(420, 70, 'Pressure tries to straighten the tube.', 13)
f.save()

# B6 ladder angle
f = Fig('b6-ladder-angle', 'The 4 to 1 rule for setting up an extension ladder', 400)
f.text(360, 32, 'Setting an extension ladder', 20, 'middle', 'bold')
f.line(40, 360, 680, 360, stroke=MUTED, sw=3)
f.rect(420, 80, 40, 280, fill=PANEL, stroke=INK, r=0)
f.text(470, 100, 'roof edge', 13)
f.line(340, 360, 440, 40, sw=4); f.line(360, 360, 460, 40, sw=4)
for k in range(1, 12):
    y = 360 - k * 27
    x = 340 + (360 - y) * 100 / 320
    f.line(x, y, x + 20, y, sw=2)
f.line(340, 380, 440, 380, stroke=RED, sw=2); f.text(390, 396, '1 unit out', 13, 'middle', fill=RED)
f.line(300, 360, 300, 80, stroke=RED, sw=2); f.text(292, 220, '4 units up', 13, 'end', fill=RED)
f.line(440, 80, 440, 40, stroke=GREEN, sw=2)
f.text(530, 60, 'extends about 1 m', 13, 'middle', fill=GREEN)
f.text(530, 78, 'past the landing', 13, 'middle', fill=GREEN)
f.lines(500, 180, ['Tie off the top.', 'Footing on firm, level', 'ground, or secured.', 'Face the ladder and', 'keep three points of', 'contact.'], 13)
f.save()

# B6 scaffold parts
f = Fig('b6-scaffold-parts', 'Parts of an end frame scaffold', 450)
f.text(360, 32, 'End frame scaffold parts', 20, 'middle', 'bold')
for x in (180, 400):
    f.rect(x, 140, 12, 250, fill=MUTED, stroke=INK, r=0)
f.line(186, 140, 406, 140, sw=4)
f.line(186, 265, 406, 265, sw=4)
f.line(186, 390, 406, 265, sw=2); f.line(186, 265, 406, 390, sw=2)
f.rect(170, 124, 250, 16, fill='#C9A26B', stroke=INK, r=0)
f.line(176, 70, 416, 70, stroke=GOLD, sw=5); f.line(176, 98, 416, 98, stroke=GOLD, sw=5)
f.line(180, 70, 180, 124, sw=3); f.line(412, 70, 412, 124, sw=3)
f.rect(170, 112, 250, 12, fill='#FFFFFF', stroke=INK, r=0)
for x in (186, 406):
    f.rect(x - 14, 390, 28, 10, fill=INK, stroke=INK, r=0)
    f.line(x, 400, x, 420, sw=4)
    f.rect(x - 24, 420, 48, 8, fill=INK, stroke=INK, r=0)
f.line(420, 380, 520, 420, sw=4); f.rect(512, 416, 40, 8, fill=INK, stroke=INK, r=0)
labs = [(416, 70, 470, 70, 'guardrail and midrail'), (416, 118, 470, 120, 'toe board'), (416, 132, 470, 160, 'platform or planks'),
        (406, 200, 470, 210, 'end frame'), (300, 330, 470, 260, 'cross braces with clips'), (406, 410, 470, 300, 'screw jack and base plate'),
        (520, 410, 560, 350, 'outrigger')]
for x, y, tx, ty, s in labs:
    f.label(x, y, tx, ty, s, 13)
f.lines(30, 200, ['Coupling pins join', 'frames. Tie backs', 'secure tall', 'scaffolds to', 'the structure.'], 13)
f.save()

# B6 aerial lifts
f = Fig('b6-aerial-lifts', 'Scissor lift and boom lift with base, elevating and platform sections', 400)
f.text(360, 32, 'Aerial work platforms', 20, 'middle', 'bold')
f.rect(60, 320, 200, 40, fill=GOLD, stroke=INK); f.circle(90, 366, 14, fill=INK); f.circle(230, 366, 14, fill=INK)
for k in range(3):
    y = 320 - k * 60
    f.line(70, y, 250, y - 60, sw=4); f.line(250, y, 70, y - 60, sw=4)
f.rect(50, 140, 220, 20, fill=PANEL, stroke=INK); f.line(50, 100, 270, 100, sw=3)
f.line(50, 100, 50, 140, sw=3); f.line(270, 100, 270, 140, sw=3)
f.text(160, 394, 'Scissor lift: straight up', 14, 'middle', 'bold')
f.rect(400, 320, 200, 40, fill=GOLD, stroke=INK); f.circle(430, 366, 14, fill=INK); f.circle(570, 366, 14, fill=INK)
f.rect(470, 290, 60, 30, fill=MUTED, stroke=INK)
f.line(500, 300, 430, 200, sw=10); f.line(430, 200, 600, 110, sw=8)
f.rect(590, 80, 70, 40, fill=PANEL, stroke=INK)
f.text(500, 394, 'Articulated boom: up and over', 14, 'middle', 'bold')
f.label(160, 340, 300, 300, 'base section', 13)
f.label(200, 230, 300, 250, 'elevating section', 13)
f.label(625, 100, 640, 160, 'platform', 13)
f.label(430, 200, 320, 120, 'fulcrum point', 13)
f.save()

# B7 sling angle
f = Fig('b7-sling-angle', 'Sling leg tension rises as the sling angle gets flatter', 400)
f.text(360, 32, 'Sling angle changes the load on each leg', 20, 'middle', 'bold')
for i, ang in enumerate((60, 45, 30)):
    cx = 130 + i * 230
    base = 300
    hw = 90
    hh = hw * math.tan(math.radians(ang))
    hook = (cx, base - hh)
    f.rect(cx - 70, base, 140, 50, fill=PANEL, stroke=INK)
    f.text(cx, base + 31, '1,000 kg', 14, 'middle', 'bold')
    f.line(cx - hw + 20, base, hook[0], hook[1], stroke=GOLD, sw=5)
    f.line(cx + hw - 20, base, hook[0], hook[1], stroke=GOLD, sw=5)
    f.circle(hook[0], hook[1], 6, fill=INK)
    lf = 1 / math.sin(math.radians(ang))
    per = 1000 / 2 * lf
    f.text(cx, base + 76, f'{ang} degrees: factor {lf:.3f}', 13, 'middle')
    f.text(cx, base + 94, f'each leg about {per:,.0f} kg', 13, 'middle', 'bold', RED if ang == 30 else INK)
f.text(360, 64, 'Angle measured from the horizontal. Two leg sling, load shared equally.', 13, 'middle', fill=MUTED)
f.save()

# B8 network
f = Fig('b8-bas-network', 'A building automation network: workstation, controllers and field devices', 380)
f.text(360, 32, 'Building automation network', 20, 'middle', 'bold')
f.rect(270, 56, 180, 50, fill=TINT, stroke=GOLD); f.text(360, 86, 'operator workstation', 13, 'middle', 'bold')
f.line(360, 106, 360, 140, stroke=BLUE, sw=4)
f.line(100, 140, 620, 140, stroke=BLUE, sw=4)
f.text(640, 136, 'Ethernet, RJ45', 12, 'start', fill=BLUE)
f.text(640, 152, 'BACnet/IP', 12, 'start', fill=BLUE)
for i, s in enumerate(('DDC controller', 'PLC', 'router or gateway')):
    x = 70 + i * 230
    f.line(x + 70, 140, x + 70, 170, stroke=BLUE, sw=3)
    f.rect(x, 170, 140, 50, fill=PANEL, stroke=INK); f.text(x + 70, 200, s, 13, 'middle', 'bold')
f.line(140, 220, 140, 260, stroke=RED, sw=3); f.line(60, 260, 280, 260, stroke=RED, sw=3)
f.text(170, 280, 'MS/TP or Modbus RTU, twisted pair', 12, 'middle', fill=RED)
for i, s in enumerate(('sensor', 'actuator', 'VFD')):
    x = 40 + i * 90
    f.line(x + 35, 290, x + 35, 300, stroke=RED, sw=2)
    f.rect(x, 300, 70, 36, fill='#FFFFFF', stroke=INK); f.text(x + 35, 323, s, 12, 'middle')
f.line(600, 220, 600, 260, stroke=GREEN, sw=3, dash='6 4'); f.text(600, 280, 'LON network to older', 12, 'middle', fill=GREEN)
f.text(600, 296, 'equipment', 12, 'middle', fill=GREEN)
f.rect(380, 300, 160, 46, fill='#FFFFFF', stroke=INK); f.text(460, 322, 'laptop on the service', 12, 'middle'); f.text(460, 338, 'port: USB or serial', 12, 'middle')
f.save()
print('ok')
