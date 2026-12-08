"""Level 3, Line K figures. Values are the worked examples in 09-k.md."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level3/figs')


def tick(f, x, y, ok=True):
    if ok:
        f.path(f'M {x - 6} {y} L {x - 1} {y + 5} L {x + 7} {y - 6}', stroke=GREEN, sw=3)
    else:
        f.line(x - 6, y - 6, x + 6, y + 6, stroke=RED, sw=3); f.line(x - 6, y + 6, x + 6, y - 6, stroke=RED, sw=3)


# K1 pre-start-up checklist on a rooftop unit
f = Fig('k1-prestart', 'Pre-start-up checks on a packaged rooftop unit', 470)
f.text(360, 28, 'Pre-start-up checklist: packaged rooftop unit', 19, 'middle', 'bold')
# unit body
f.rect(150, 90, 420, 230, fill=PANEL, stroke=INK, r=4)
f.rect(160, 100, 130, 100, fill='#FFFFFF', stroke=INK, r=2); f.text(225, 118, 'control box', 11, 'middle', 'bold')
f.rect(175, 128, 46, 30, fill=TINT, stroke=INK, r=2); f.text(198, 147, 'XFMR', 9, 'middle', 'bold')
f.text(198, 172, '208 / 240 tap', 9, 'middle', fill=RED)
f.rect(232, 128, 46, 30, fill='#FFFFFF', stroke=INK, r=2); f.text(255, 147, 'board', 9, 'middle', 'bold')
f.text(255, 172, 'dipswitches', 9, 'middle', fill=MUTED)
f.rect(300, 100, 120, 100, fill='#FFFFFF', stroke=INK, r=2); f.text(360, 118, 'compressor', 11, 'middle', 'bold')
f.circle(360, 160, 26, fill=LINE)
for x in (330, 390):
    f.rect(x - 6, 186, 12, 8, fill=GOLD, stroke=INK, r=1)
f.text(360, 212, 'shipping bolts relaxed', 9, 'middle', fill=RED)
f.rect(430, 100, 130, 100, fill='#FFFFFF', stroke=INK, r=2); f.text(495, 118, 'blower and drive', 11, 'middle', 'bold')
f.circle(470, 160, 22, fill=LINE); f.circle(535, 165, 10, fill=LINE)
f.line(470, 138, 535, 155, stroke=INK, sw=2); f.line(470, 182, 535, 175, stroke=INK, sw=2)
f.text(495, 212, 'belt, pulleys, alignment', 9, 'middle', fill=MUTED)
f.rect(160, 230, 200, 80, fill='#FFFFFF', stroke=INK, r=2); f.text(260, 248, 'evaporator coil and pan', 11, 'middle', 'bold')
f.rect(172, 262, 30, 38, fill=TINT, stroke=INK, r=1); f.text(225, 285, 'filter', 9, 'start', fill=MUTED)
f.rect(370, 230, 190, 80, fill='#FFFFFF', stroke=INK, r=2); f.text(465, 248, 'outdoor air damper', 11, 'middle', 'bold')
for x in range(390, 541, 25):
    f.line(x, 265, x + 14, 290, stroke=INK, sw=3)
f.text(465, 303, 'damper pre-check', 9, 'middle', fill=MUTED)
# condensate trap and drain
f.path('M 300 320 L 300 350 Q 300 365 315 365 Q 330 365 330 350 L 330 340 L 360 345', stroke=BLUE, sw=4)
f.text(315, 385, 'trap primed', 10, 'middle', 'bold', fill=BLUE)
f.arrow(360, 345, 420, 355, stroke=BLUE); f.text(470, 360, 'drain sloped', 10, 'middle', 'bold', fill=BLUE)
# disconnect
f.rect(40, 150, 70, 90, fill='#FFFFFF', stroke=INK, r=2); f.text(75, 170, 'disconnect', 10, 'middle', 'bold')
f.line(110, 195, 150, 195, stroke=INK, sw=3)
f.text(75, 200, 'L1-L2', 9, 'middle'); f.text(75, 214, 'L2-L3', 9, 'middle'); f.text(75, 228, 'L1-L3', 9, 'middle')
f.text(75, 262, 'voltage vs', 10, 'middle', 'bold', fill=RED); f.text(75, 276, 'nameplate', 10, 'middle', 'bold', fill=RED)
# checklist column
items = ['Test equipment rated and calibrated', 'Voltage at disconnect vs rating', 'Connections tight, wire and OCPD sized',
         'Holding charge present', 'Crankcase heater, oil level', 'Packaging and manuals removed',
         'Thermostat set up, battery in', 'Schematics, labels, permits', 'Sequence of operation read']
f.rect(580, 60, 135, 300, fill='#FFFFFF', stroke=LINE, r=4); f.text(647, 78, 'also check', 11, 'middle', 'bold')
y = 100
for it in items:
    words = it.split(' ')
    a, b = ' '.join(words[:2]), ' '.join(words[2:])
    tick(f, 592, y)
    f.text(604, y + 4, a, 9); f.text(604, y + 16, b, 9, fill=MUTED)
    y += 30
f.text(40, 420, 'The manufacturer\'s start-up sheet is the controlling checklist. Do not energize until every item is done.', 12, fill=MUTED)
f.text(40, 440, 'A 208 V supply on the 240 V transformer tap gives only 20.8 V of control voltage (worked example 9).', 12, fill=RED, weight='bold')
f.save()

# K1 start-up readings
f = Fig('k1-startup', 'Start-up readings: voltage and current imbalance, rotation, superheat, subcooling, air delta T', 520)
f.text(360, 28, 'Start-up readings sheet', 19, 'middle', 'bold')
# voltage panel
f.rect(30, 50, 320, 150, fill='#FFFFFF', stroke=LINE, r=4)
f.text(190, 70, 'Voltage imbalance (example 2)', 13, 'middle', 'bold')
vals = [('L1-L2', 211), ('L2-L3', 204), ('L1-L3', 207)]
for i, (n, v) in enumerate(vals):
    x = 70 + i * 90
    h = (v - 195) * 4
    f.rect(x, 175 - h, 40, h, fill=BLUE if v != 211 else RED, stroke=INK, r=1)
    f.text(x + 20, 190, n, 10, 'middle'); f.text(x + 20, 170 - h, f'{v} V', 10, 'middle', 'bold')
f.line(55, 175 - (207.33 - 195) * 4, 320, 175 - (207.33 - 195) * 4, stroke=GOLD, sw=2, dash='6 4')
# current panel
f.rect(370, 50, 320, 150, fill='#FFFFFF', stroke=LINE, r=4)
f.text(530, 70, 'Current imbalance (example 3)', 13, 'middle', 'bold')
amps = [('L1', 14.2), ('L2', 13.1), ('L3', 13.6)]
for i, (n, a) in enumerate(amps):
    x = 410 + i * 90
    h = (a - 12) * 32
    f.rect(x, 175 - h, 40, h, fill=RED if a == 14.2 else BLUE, stroke=INK, r=1)
    f.text(x + 20, 190, n, 10, 'middle'); f.text(x + 20, 170 - h, f'{a} A', 10, 'middle', 'bold')
f.line(395, 175 - (13.633 - 12) * 32, 670, 175 - (13.633 - 12) * 32, stroke=GOLD, sw=2, dash='6 4')
f.text(190, 222, 'average 207.3 V (dashed), max deviation 3.67 V, 1.77 %', 11, 'middle', 'bold', fill=RED)
f.text(530, 222, 'average 13.63 A (dashed), max deviation 0.57 A, 4.2 %', 11, 'middle', 'bold', fill=RED)
f.text(360, 243, '% imbalance = 100 x max deviation from average / average', 11, 'middle', fill=MUTED)
f.text(360, 258, 'extra winding temperature rise is about 2 x (% voltage unbalance) squared', 11, 'middle', fill=MUTED)
# refrigerant panel
f.rect(30, 270, 420, 195, fill='#FFFFFF', stroke=LINE, r=4)
f.text(240, 290, 'R-410A, TXV system (example 4)', 13, 'middle', 'bold')
f.circle(110, 355, 50, fill=TINT); f.text(110, 345, 'suction', 11, 'middle', 'bold', fill=BLUE)
f.text(110, 362, '820 kPa(g)', 11, 'middle'); f.text(110, 378, 'dew 4.6 °C', 10, 'middle', fill=MUTED)
f.circle(330, 355, 50, fill=TINT); f.text(330, 345, 'liquid', 11, 'middle', 'bold', fill=RED)
f.text(330, 362, '2700 kPa(g)', 11, 'middle'); f.text(330, 378, 'bubble 46.0 °C', 10, 'middle', fill=MUTED)
f.text(110, 425, 'line 12 °C', 11, 'middle')
f.text(110, 445, 'superheat 7.4 K', 12, 'middle', 'bold', fill=BLUE)
f.text(330, 425, 'line 38 °C', 11, 'middle')
f.text(330, 445, 'subcooling 8.0 K', 12, 'middle', 'bold', fill=RED)
f.text(220, 330, 'TXV: charge', 10, 'middle', fill=MUTED); f.text(220, 344, 'by subcooling', 10, 'middle', fill=MUTED)
f.text(220, 372, 'piston: charge', 10, 'middle', fill=MUTED); f.text(220, 386, 'by superheat', 10, 'middle', fill=MUTED)
# air panel
f.rect(470, 270, 220, 195, fill='#FFFFFF', stroke=LINE, r=4)
f.text(580, 290, 'Air side (example 5)', 13, 'middle', 'bold')
f.rect(520, 320, 120, 60, fill=PANEL, stroke=INK, r=2); f.text(580, 355, 'coil', 11, 'middle', 'bold')
f.arrow(480, 350, 518, 350, stroke=RED); f.text(492, 312, 'return', 10, 'middle', fill=RED); f.text(492, 395, '24 °C', 11, 'middle', 'bold', fill=RED)
f.arrow(642, 350, 682, 350, stroke=BLUE); f.text(668, 312, 'supply', 10, 'middle', fill=BLUE); f.text(668, 395, '12.5 °C', 11, 'middle', 'bold', fill=BLUE)
f.text(580, 420, '425 L/s, delta T 11.5 K', 11, 'middle')
f.text(580, 442, 'sensible 5.9 kW', 12, 'middle', 'bold')
f.text(40, 495, 'Record the outdoor and indoor conditions with every set of readings. Example values.', 12, fill=MUTED)
f.save()

# K1 secondary set-up
f = Fig('k1-secondary', 'Balancing valve, belt drive set-up and glycol refractometer check', 470)
f.text(360, 28, 'Setting up the secondary system', 19, 'middle', 'bold')
# balancing valve
f.rect(20, 50, 220, 330, fill='#FFFFFF', stroke=LINE, r=4); f.text(130, 70, 'Balancing valve (ex. 7)', 13, 'middle', 'bold')
f.line(30, 200, 230, 200, stroke=BLUE, sw=14)
f.poly([(100, 180), (160, 220), (160, 180), (100, 220)], fill=PANEL, stroke=INK)
f.rect(124, 130, 12, 50, fill=LINE, stroke=INK, r=1); f.circle(130, 125, 16, fill=TINT)
f.text(130, 108, 'setting: Kv 4.0', 11, 'middle', 'bold')
for x in (90, 170):
    f.rect(x - 5, 208, 10, 22, fill=RED, stroke=INK, r=1)
f.line(90, 230, 90, 260, stroke=INK); f.line(170, 230, 170, 260, stroke=INK)
f.rect(80, 260, 100, 36, fill=TINT, stroke=INK, r=3); f.text(130, 283, '12 kPa', 13, 'middle', 'bold')
f.text(130, 316, 'Q = Kv x sqrt(dP in bar)', 11, 'middle')
f.text(130, 336, '4.0 x sqrt(0.12)', 11, 'middle', fill=MUTED)
f.text(130, 358, '1.39 m3/h = 0.385 L/s', 12, 'middle', 'bold', fill=BLUE)
# belt drive
f.rect(250, 50, 220, 330, fill='#FFFFFF', stroke=LINE, r=4); f.text(360, 70, 'Belt drive (ex. 6)', 13, 'middle', 'bold')
f.circle(300, 160, 22, fill=LINE); f.text(300, 200, 'motor', 10, 'middle', 'bold'); f.text(300, 214, '4.0 in, 1740 rpm', 9, 'middle', fill=MUTED)
f.circle(420, 160, 48, fill=LINE); f.text(420, 228, 'fan', 10, 'middle', 'bold'); f.text(420, 242, '9.0 in, 773 rpm', 9, 'middle', fill=MUTED)
f.line(300, 138, 420, 112, stroke=INK, sw=3); f.line(300, 182, 420, 208, stroke=INK, sw=3)
f.arrow(360, 95, 360, 120, stroke=RED); f.text(360, 90, 'force', 10, 'middle', 'bold', fill=RED)
f.text(360, 270, 'span 24 in', 11, 'middle')
f.text(360, 288, 'deflect 1/64 in per in', 11, 'middle')
f.text(360, 306, '= 3/8 in (9.5 mm)', 12, 'middle', 'bold', fill=RED)
f.line(275, 335, 455, 335, stroke=GOLD, sw=3); f.text(365, 355, 'straightedge touches both sheave faces', 9, 'middle', fill=MUTED)
# refractometer
f.rect(480, 50, 220, 330, fill='#FFFFFF', stroke=LINE, r=4); f.text(590, 70, 'Glycol check (ex. 8)', 13, 'middle', 'bold')
f.circle(590, 175, 76, fill='#FFFFFF')
f.path('M 520 175 A 70 70 0 0 1 660 175 L 520 175 Z', stroke='none', fill=PANEL)
for i, (pct, fp) in enumerate([(20, -7.1), (29.4, -12.7), (39.6, -21.1), (49.9, -33.5)]):
    y = 125 + i * 28
    f.line(560, y, 575, y, stroke=INK)
    f.text(556, y + 4, f'{pct}%', 9, 'end'); f.text(580, y + 4, f'{fp} °C', 9)
f.line(530, 175, 650, 175, stroke=BLUE, sw=2)
f.text(590, 268, 'reads 29.4 % vol, -12.7 °C', 11, 'middle', 'bold', fill=RED)
f.text(590, 288, 'need -21 °C: 39.6 % vol', 11, 'middle')
f.text(590, 312, 'drain and add', 11, 'middle')
f.text(590, 330, '400 x 10.2 / 70.6 = 57.8 L', 12, 'middle', 'bold', fill=BLUE)
f.text(590, 358, 'Dow DOWFROST data', 9, 'middle', fill=MUTED)
f.text(40, 410, 'Brine eutectic points: sodium chloride about 23.3 % at about -21 °C, calcium chloride about 29.8 % at about -51 °C.', 11, fill=MUTED)
f.text(40, 430, 'Past the eutectic concentration the freeze point rises again. Set glycol at least 3 °C below the coldest fluid temperature.', 11, fill=MUTED)
f.text(40, 452, 'Example values. Use the valve chart, the belt table and the fluid supplier\'s table on the job.', 11, fill=RED, weight='bold')
f.save()

# K2 controls
f = Fig('k2-controls', 'Control transformer taps, 4-20 mA loop, pneumatic branch signal and safety control tests', 470)
f.text(360, 28, 'Commissioning the control system', 19, 'middle', 'bold')
# transformer
f.rect(20, 50, 220, 300, fill='#FFFFFF', stroke=LINE, r=4); f.text(130, 70, 'Transformer (ex. 9)', 13, 'middle', 'bold')
f.rect(70, 95, 120, 90, fill=TINT, stroke=INK, r=3); f.text(130, 145, '40 VA', 14, 'middle', 'bold')
f.text(60, 108, 'COM', 9, 'end'); f.text(60, 135, '208', 9, 'end', 'bold', fill=GREEN); f.text(60, 162, '240', 9, 'end', 'bold', fill=RED)
for y in (105, 132, 159):
    f.line(62, y, 70, y)
f.line(190, 115, 210, 115); f.line(190, 165, 210, 165); f.text(215, 145, '24 V', 10)
f.text(130, 215, '240 tap on 208 V supply:', 11, 'middle')
f.text(130, 233, '24 x 208 / 240 = 20.8 V', 12, 'middle', 'bold', fill=RED)
f.text(130, 263, 'rated current', 11, 'middle')
f.text(130, 281, '40 / 24 = 1.67 A', 12, 'middle', 'bold')
f.text(130, 311, 'load 1.2 A = 28.8 VA', 11, 'middle')
f.text(130, 329, '72 % of rating', 12, 'middle', 'bold', fill=GREEN)
# 4-20 mA
f.rect(250, 50, 220, 300, fill='#FFFFFF', stroke=LINE, r=4); f.text(360, 70, '4-20 mA loop (ex. 10)', 13, 'middle', 'bold')
f.rect(270, 90, 80, 50, fill=PANEL, stroke=INK, r=3); f.text(310, 112, 'transmitter', 9, 'middle', 'bold'); f.text(310, 127, '0-500 Pa', 9, 'middle')
f.rect(380, 90, 75, 50, fill=PANEL, stroke=INK, r=3); f.text(417, 118, 'controller', 9, 'middle', 'bold')
f.line(350, 105, 380, 105, stroke=RED); f.line(350, 125, 380, 125, stroke=INK)
f.text(365, 160, '10.4 mA', 12, 'middle', 'bold', fill=RED)
f.line(280, 290, 450, 290, stroke=INK); f.line(280, 290, 280, 180, stroke=INK)
f.line(280, 290, 450, 190, stroke=BLUE, sw=2)
f.text(280, 305, '4 mA', 9, 'middle'); f.text(450, 305, '20 mA', 9, 'middle')
f.text(274, 293, '0', 9, 'end'); f.text(274, 193, '500 Pa', 9, 'end')
xm = 280 + (10.4 - 4) / 16 * 170; ym = 290 - (10.4 - 4) / 16 * 100
f.circle(xm, ym, 5, fill=RED, stroke=RED)
f.text(xm + 10, ym + 4, '200 Pa', 11, 'start', 'bold', fill=RED)
f.text(360, 325, 'reference 196 Pa: error 0.8 % of span', 10, 'middle')
f.text(360, 342, 'live zero: 0 mA = broken loop', 10, 'middle', fill=MUTED)
# pneumatic and safeties
f.rect(480, 50, 220, 300, fill='#FFFFFF', stroke=LINE, r=4); f.text(590, 70, 'Pneumatic (ex. 11)', 13, 'middle', 'bold')
f.circle(540, 120, 30, fill=TINT); f.text(540, 118, '44', 14, 'middle', 'bold'); f.text(540, 134, 'kPa', 9, 'middle')
f.text(620, 108, 'branch line', 10, 'middle'); f.text(620, 124, '20-100 kPa', 10, 'middle', 'bold')
f.text(620, 140, '(3-15 psig)', 9, 'middle', fill=MUTED)
f.text(590, 172, '(44 - 20) / 80 = 30 % signal', 11, 'middle', 'bold', fill=BLUE)
f.line(495, 190, 685, 190, stroke=LINE)
f.text(590, 210, 'Test safeties by tripping them', 11, 'middle', 'bold', fill=RED)
safe = ['High pressure cut-out', 'Low pressure cut-out', 'Freeze stat', 'Flow switch', 'Alarms reach operator']
for i, s in enumerate(safe):
    y = 235 + i * 22
    tick(f, 505, y - 4); f.text(518, y, s, 10)
f.text(40, 385, 'Signal value = range low + (signal - signal low) / signal span x range span.', 12, fill=MUTED)
f.text(40, 405, 'Check every sensor against a reference instrument and record the reading and the correction.', 12, fill=MUTED)
f.text(40, 430, 'Never leave a safety control jumpered out after a test. Example values.', 12, fill=RED, weight='bold')
f.save()
