"""Level 3, Line L figures. Values are the worked examples in 10-l.md."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level3/figs')
UP, DN, OK = 'high', 'low', 'normal'

# L2 diagnosis chart
f = Fig('l2-diagnose', 'Diagnosis chart from pressures, superheat and subcooling', 470)
f.text(360, 28, 'Reading the system: common faults', 19, 'middle', 'bold')
cols = ['Suction', 'Superheat', 'Head', 'Subcooling', 'Amps']
rows = [('Undercharge (leak)', [DN, UP, DN, DN, DN]),
        ('Overcharge', [UP, 'low*', UP, UP, UP]),
        ('Liquid line restriction', [DN, UP, 'norm/low', UP, DN]),
        ('Low indoor airflow', [DN, 'low*', DN, OK, DN]),
        ('Dirty condenser', [UP, OK, UP, OK, UP]),
        ('Non-condensables', [UP, OK, UP, OK, UP])]
x0, cw = 210, 96
for j, c in enumerate(cols):
    f.text(x0 + cw * j + cw / 2, 70, c, 12, 'middle', 'bold')
for i, (n, v) in enumerate(rows):
    y = 84 + i * 40
    f.rect(30, y, 660, 34, fill=PANEL if i % 2 else '#FFFFFF', stroke=LINE, r=2)
    f.text(40, y + 22, n, 12, 'start', 'bold', fill=RED if i == 0 else INK)
    for j, t in enumerate(v):
        col = RED if t == UP else BLUE if t == DN else MUTED
        f.text(x0 + cw * j + cw / 2, y + 22, t, 12, 'middle', 'bold' if t in (UP, DN) else 'normal', fill=col)
f.text(40, 342, '* fixed orifice systems. A TXV holds superheat near its setting.', 11, fill=MUTED)
f.rect(30, 360, 660, 80, fill=TINT, stroke=GOLD, r=4)
f.text(45, 382, 'Worked example 1 (R-410A):', 13, 'start', 'bold')
f.text(45, 402, 'suction 650 kPa(g), dew -1.9 °C, line 18 °C: superheat 19.9 K (high)', 12)
f.text(45, 420, 'liquid 2450 kPa(g), bubble 42.1 °C, line 40.9 °C: subcooling 1.2 K (low)', 12)
f.text(675, 412, 'undercharge: find the leak', 13, 'end', 'bold', fill=RED)
f.text(40, 462, 'Undercharge and restriction both starve the evaporator. Subcooling tells them apart.', 12, fill=MUTED)
f.save()

# L2 electrical
f = Fig('l2-electrical', 'Single-phase compressor winding test and run capacitor check', 420)
f.text(360, 28, 'Compressor windings and run capacitor (example 2)', 19, 'middle', 'bold')
f.circle(190, 200, 120, fill=PANEL)
pts = {'C': (190, 120), 'R': (120, 250), 'S': (260, 250)}
for k, (x, y) in pts.items():
    f.circle(x, y, 18, fill='#FFFFFF'); f.text(x, y + 6, k, 16, 'middle', 'bold')
f.line(178, 134, 128, 234, stroke=BLUE, sw=3); f.text(132, 180, '0.9 Ω', 13, 'end', 'bold', fill=BLUE)
f.text(132, 196, 'run', 10, 'end', fill=BLUE)
f.line(202, 134, 252, 234, stroke=RED, sw=3); f.text(250, 180, '2.6 Ω', 13, 'start', 'bold', fill=RED)
f.text(250, 196, 'start', 10, 'start', fill=RED)
f.line(138, 255, 242, 255, stroke=GOLD, sw=3); f.text(190, 280, '3.5 Ω = 0.9 + 2.6', 13, 'middle', 'bold', fill=GOLD)
f.text(190, 345, 'Highest pair = R to S, the other terminal is C.', 12, 'middle')
f.text(190, 363, 'Infinite on a pair: open winding or hot internal overload.', 11, 'middle', fill=MUTED)
f.text(190, 381, 'Megohmmeter each terminal to the shell for ground faults.', 11, 'middle', fill=MUTED)
f.rect(400, 70, 290, 300, fill='#FFFFFF', stroke=LINE, r=4)
f.text(545, 92, 'Run capacitor under load', 13, 'middle', 'bold')
f.rect(500, 110, 90, 110, fill=LINE, stroke=INK, r=10); f.text(545, 160, '30 µF', 14, 'middle', 'bold'); f.text(545, 180, '±6 %', 11, 'middle')
f.text(545, 245, 'I = 4.0 A through it', 12, 'middle'); f.text(545, 263, 'V = 380 V across it', 12, 'middle')
f.text(545, 290, 'C = 2653 x I / V', 12, 'middle', fill=MUTED)
f.text(545, 312, '= 27.9 µF', 14, 'middle', 'bold', fill=RED)
f.text(545, 336, 'limits 28.2 to 31.8 µF', 11, 'middle')
f.text(545, 356, 'below range: replace', 12, 'middle', 'bold', fill=RED)
f.text(40, 408, 'Lock out and discharge capacitors through a resistor before disconnecting. Example values.', 12, fill=RED, weight='bold')
f.save()

# L3 pneumatic air station
f = Fig('l3-pneumatic', 'Pneumatic control air station from compressor to actuator', 430)
f.text(360, 28, 'Control air station and maintenance points', 19, 'middle', 'bold')
def box(x, y, w, h, t, sub=None, fill=PANEL):
    f.rect(x, y, w, h, fill=fill, stroke=INK, r=4); f.text(x + w / 2, y + h / 2 + (0 if sub else 5), t, 11, 'middle', 'bold')
    if sub: f.text(x + w / 2, y + h / 2 + 16, sub, 9, 'middle', fill=MUTED)
box(30, 90, 110, 70, 'compressor', 'filter, oil, belts')
f.rect(30, 190, 160, 80, fill=LINE, stroke=INK, r=36); f.text(110, 228, 'receiver 300 L', 11, 'middle', 'bold'); f.text(110, 245, 'CRN, MAWP', 9, 'middle', fill=MUTED)
f.line(85, 160, 85, 190, stroke=INK, sw=4)
f.line(110, 270, 110, 300, stroke=BLUE, sw=3); f.rect(95, 300, 30, 20, fill=BLUE, stroke=INK, r=2); f.text(110, 340, 'auto blow down', 10, 'middle', 'bold', fill=BLUE)
f.line(160, 195, 175, 170, stroke=RED, sw=3); f.circle(178, 165, 8, fill=RED, stroke=RED); f.text(190, 150, 'relief valve, lift-test yearly', 10, 'start', 'bold', fill=RED)
f.text(150, 110, 'pressure switch', 10, 'start'); f.text(150, 124, '690 kPa(g) in receiver', 9, 'start', fill=MUTED)
f.line(190, 230, 250, 230, stroke=INK, sw=4)
box(250, 200, 100, 60, 'dryer', 'dew point, drain')
f.line(350, 230, 380, 230, stroke=INK, sw=4)
box(380, 205, 60, 50, 'filter')
f.line(440, 230, 470, 230, stroke=INK, sw=4)
box(470, 200, 90, 60, 'PRV', 'line pressure')
f.line(560, 230, 680, 230, stroke=BLUE, sw=4); f.text(620, 220, 'main air', 10, 'middle', 'bold', fill=BLUE)
f.line(640, 230, 640, 300, stroke=BLUE, sw=2)
box(600, 300, 80, 40, 'controller')
f.line(640, 340, 640, 370, stroke=GOLD, sw=2); f.text(650, 360, 'branch', 9, 'start', fill=GOLD)
f.rect(600, 370, 80, 30, fill=TINT, stroke=INK, r=12); f.text(640, 390, 'actuator', 10, 'middle', 'bold')
f.text(440, 300, 'Leak test (example 5)', 12, 'middle', 'bold')
f.text(440, 320, '690 to 620 kPa(g) in 10 min', 11, 'middle')
f.text(440, 338, '0.3 x 70 / 101.3 = 0.207 m3', 11, 'middle')
f.text(440, 356, '= 0.35 L/s free air', 12, 'middle', 'bold', fill=RED)
f.text(440, 376, 'duty cycle 9 of 30 min = 30 %', 11, 'middle')
f.text(30, 420, 'Keep the air clean, dry and oil-free, and the system tight. Example values.', 12, fill=MUTED)
f.save()

# L4 defrost
f = Fig('l4-defrost', 'Heat pump time-temperature defrost sequence', 440)
f.text(360, 28, 'Heat pump defrost: initiation and termination', 19, 'middle', 'bold')
ax0, ay0, aw, ah = 70, 300, 600, 200
f.line(ax0, ay0, ax0 + aw, ay0); f.line(ax0, ay0, ax0, ay0 - ah)
f.text(ax0 - 10, ay0 - ah + 10, 'coil °C', 11, 'end', 'bold')
def yT(t): return ay0 - (t + 10) * 6
for t in (-5, 0, 15, 20):
    f.text(ax0 - 6, yT(t) + 4, str(t), 10, 'end')
f.line(ax0, yT(0), ax0 + aw, yT(0), stroke=BLUE, dash='5 4'); f.text(ax0 + aw, yT(0) - 6, 'initiate: coil at or below 0 °C', 10, 'end', fill=BLUE)
f.line(ax0, yT(18.3), ax0 + aw, yT(18.3), stroke=RED, dash='5 4'); f.text(ax0 + aw, yT(18.3) - 6, 'terminate: 18.3 °C or 10 min max', 10, 'end', fill=RED)
f.path(f'M {ax0} {yT(2)} L {ax0 + 360} {yT(-4)} L {ax0 + 420} {yT(19)} L {ax0 + 440} {yT(-2)} L {ax0 + aw} {yT(-4)}', stroke=INK, sw=3)
f.rect(ax0 + 360, ay0 - ah, 60, ah, fill=TINT, stroke='none', r=0)
f.path(f'M {ax0 + 360} {yT(-4)} L {ax0 + 420} {yT(19)}', stroke=RED, sw=3)
f.text(ax0 + 180, ay0 + 20, 'heating: run time accumulates (30, 60 or 90 min interval)', 11, 'middle')
f.text(ax0 + 390, ay0 + 20, 'defrost', 11, 'middle', 'bold', fill=RED)
rows = [('reversing valve', 'heating', 'cooling'), ('outdoor fan', 'on', 'off'), ('auxiliary heat', 'off', 'on'), ('compressor', 'on', 'on')]
f.text(150, 352, 'Output', 11, 'start', 'bold'); f.text(330, 352, 'Heating', 11, 'middle', 'bold'); f.text(480, 352, 'Defrost', 11, 'middle', 'bold', fill=RED)
for i, (n, a, b) in enumerate(rows):
    y = 372 + i * 16
    f.text(150, y, n, 10); f.text(330, y, a, 10, 'middle'); f.text(480, y, b, 10, 'middle', 'bold', fill=RED)
f.text(40, 436, 'Settings from an ACiQ service manual as an example. Use the board and manual for the unit.', 11, fill=MUTED)
f.save()
