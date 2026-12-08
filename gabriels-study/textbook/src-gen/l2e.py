"""Level 2, Line E (E1, E2) figures."""
import sys, math
from pathlib import Path
sys.path.insert(0, '/tmp/tb')
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level2/figs')

# E1 control transformer sizing
f = Fig('e1-transformer-va', 'Sizing a control transformer by adding the VA of every load on the secondary', 400)
f.text(360, 30, 'Sizing a 24 V control transformer', 20, 'middle', 'bold')
# transformer symbol
f.rect(40, 80, 200, 200, fill=PANEL)
for k in range(4):
    f.path(f'M 100 {110 + k * 22} a 11 11 0 0 1 0 22', stroke=INK, sw=2)
    f.path(f'M 180 {110 + k * 22} a 11 11 0 0 0 0 22', stroke=INK, sw=2)
f.line(136, 104, 136, 204, stroke=INK, sw=2); f.line(144, 104, 144, 204, stroke=INK, sw=2)
f.text(80, 98, '120 V', 13, 'end', 'bold'); f.text(200, 98, '24 V', 13, 'start', 'bold')
f.text(140, 240, 'nameplate 40 VA', 13, 'middle', 'bold', RED)
f.text(140, 260, 'Class 2', 12, 'middle', fill=MUTED)
loads = [('Contactor coil (hold)', 8), ('Liquid line solenoid', 10), ('Fan relay', 5), ('Thermostat', 3)]
f.rect(270, 70, 420, 220, fill='#FFFFFF', stroke=LINE)
f.text(290, 98, 'Load on the 24 V secondary', 15, 'start', 'bold')
for i, (n, va) in enumerate(loads):
    y = 128 + i * 30
    f.text(290, y, n, 14); f.text(660, y, f'{va} VA', 14, 'end')
f.line(290, 244, 670, 244, stroke=INK, sw=1)
f.text(290, 268, 'Total', 15, 'start', 'bold'); f.text(660, 268, '26 VA', 15, 'end', 'bold')
f.rect(40, 310, 650, 76, fill=TINT, stroke=GOLD)
f.lines(54, 334, ['Choose the next standard size above the total, with margin for inrush: here 40 VA.',
                  'Secondary current = VA / V = 40 / 24 = 1.67 A.  Primary current = 40 / 120 = 0.33 A.',
                  'Example coil values. Read the real VA from each coil or data sheet.'], 13)
f.save()

# E1 sensors: NTC, PTC, RTD
f = Fig('e1-sensor-curves', 'Resistance against temperature for an NTC thermistor, a PTC thermistor and a platinum RTD', 420)
f.text(360, 30, 'Temperature sensors: how resistance changes', 20, 'middle', 'bold')
X0, Y0, W, H = 90, 340, 560, 270
f.line(X0, Y0, X0 + W, Y0, stroke=INK); f.line(X0, Y0, X0, Y0 - H, stroke=INK)
f.text(X0 + W / 2, Y0 + 40, 'temperature (rises to the right)', 13, 'middle')
f.text(40, Y0 - H / 2, 'resistance', 13, 'middle')
def P(t, r):
    return X0 + (t + 30) / 90 * W, Y0 - r * H
ntc = ' '.join(f"{'M' if i == 0 else 'L'} {P(t, 0.05 + 0.9 * math.exp(-0.045 * (t + 30)))[0]:.1f} {P(t, 0.05 + 0.9 * math.exp(-0.045 * (t + 30)))[1]:.1f}" for i, t in enumerate(range(-30, 61, 3)))
f.path(ntc, stroke=BLUE, sw=4)
f.text(P(-25, 0.92)[0] + 20, P(-25, 0.92)[1], 'NTC: resistance falls as it warms', 13, 'start', 'bold', BLUE)
ptc = 'M ' + ' L '.join(f'{P(t, r)[0]:.1f} {P(t, r)[1]:.1f}' for t, r in [(-30, 0.08), (10, 0.1), (25, 0.13), (32, 0.4), (36, 0.85), (40, 0.95)])
f.path(ptc, stroke=RED, sw=4)
f.text(P(40, 0.95)[0] + 8, P(40, 0.95)[1] + 4, 'PTC: jumps', 13, 'start', 'bold', RED)
f.text(P(40, 0.95)[0] + 8, P(40, 0.95)[1] + 20, 'when warm', 13, 'start', 'bold', RED)
f.path(f'M {P(-30, 0.35)[0]:.1f} {P(-30, 0.35)[1]:.1f} L {P(60, 0.55)[0]:.1f} {P(60, 0.55)[1]:.1f}', stroke=GOLD, sw=4)
f.text(P(60, 0.55)[0] - 4, P(60, 0.55)[1] - 12, 'RTD (Pt100): steady, nearly straight rise', 13, 'end', 'bold', '#8A6400')
f.text(360, 404, 'Shapes only, not to scale. Use the manufacturer table for the actual sensor.', 12, 'middle', fill=MUTED)
f.save()

# E1 millivolt: thermocouple and thermopile
f = Fig('e1-millivolt', 'A thermocouple holds a pilot valve open and a thermopile powers a millivolt gas valve', 420)
f.text(360, 30, 'Millivolt power from flame heat', 20, 'middle', 'bold')
for i, (title, rows, n) in enumerate([
        ('Thermocouple', ['Two different metals joined.', 'Heat at the hot junction makes', 'a small voltage, tens of mV.', 'Holds the pilot safety magnet', 'open while the pilot burns.'], 1),
        ('Thermopile', ['Many thermocouples in series.', 'Hundreds of mV, enough to', 'operate a millivolt gas valve', 'through a millivolt thermostat.', 'No outside power needed.'], 4)]):
    x = 30 + i * 345
    f.rect(x, 54, 330, 350)
    f.text(x + 165, 82, title, 17, 'middle', 'bold')
    # flame
    f.path(f'M {x+80} 210 Q {x+60} 170 {x+80} 130 Q {x+90} 160 {x+100} 140 Q {x+110} 180 {x+90} 210 Z', stroke=RED, fill='#FFEBB2', sw=2)
    for k in range(n):
        yy = 150 + k * 14
        f.line(x + 100, yy, x + 200, yy, stroke=RED, sw=3)
        f.line(x + 100, yy + 6, x + 200, yy + 6, stroke=BLUE, sw=3)
    f.circle(x + 100, 153, 5, fill=INK)
    f.text(x + 150, 128, 'hot junction in the flame', 12, 'middle')
    f.rect(x + 210, 140, 90, 70, fill='#FFFFFF', stroke=INK)
    f.text(x + 255, 172, 'pilot magnet' if n == 1 else 'mV gas valve', 12, 'middle', 'bold')
    f.text(x + 255, 192, '(safety)' if n == 1 else '+ thermostat', 12, 'middle')
    f.lines(x + 18, 250, rows, 13)
    f.text(x + 18, 370, 'Test with a millivolt meter', 12, 'start', 'bold', RED)
    f.text(x + 18, 388, 'open circuit and under load.', 12, 'start', 'bold', RED)
f.save()

# E1 ladder logic
f = Fig('e1-ladder', 'A three rung ladder diagram for a freezer condensing unit', 420)
f.text(360, 30, 'Ladder logic: each rung is one condition and one output', 18, 'middle', 'bold')
f.line(60, 60, 60, 380, stroke=INK, sw=4); f.line(660, 60, 660, 380, stroke=INK, sw=4)
f.text(60, 54, 'L1', 13, 'middle', 'bold'); f.text(660, 54, 'L2', 13, 'middle', 'bold')
def contact(x, y, lab, nc=False):
    f.line(x, y - 14, x, y + 14, stroke=INK, sw=2); f.line(x + 18, y - 14, x + 18, y + 14, stroke=INK, sw=2)
    if nc:
        f.line(x - 4, y + 14, x + 22, y - 14, stroke=INK, sw=2)
    f.text(x + 9, y - 22, lab, 12, 'middle', 'bold')
def coil(x, y, lab):
    f.circle(x, y, 16, fill='#FFFFFF', stroke=RED, sw=2)
    f.text(x, y - 24, lab, 12, 'middle', 'bold', RED)
rungs = [
    (110, [('TSTAT', False), ('DEFROST', True)], 'LLS', 'Box thermostat calls and no defrost: liquid solenoid opens'),
    (220, [('LP', False), ('HP', False), ('OIL', False)], 'C', 'Low pressure closed, high pressure and oil safety OK: compressor'),
    (330, [('DEFROST', False), ('DTFD', True)], 'HTR', 'Timer in defrost and termination not reached: heaters on'),
]
for y, cs, out, note in rungs:
    x = 60
    for lab, nc in cs:
        f.line(x, y, x + 60, y, stroke=INK, sw=2)
        contact(x + 60, y, lab, nc); x += 78
    f.line(x, y, 560, y, stroke=INK, sw=2)
    coil(576, y, out); f.line(592, y, 660, y, stroke=INK, sw=2)
    f.text(80, y + 36, note, 12, 'start', fill=MUTED)
f.text(360, 404, 'Open contact symbol = normally open. Slashed contact = normally closed. Circle = output (coil).', 12, 'middle')
f.save()

# E2 walk-in freezer wiring, simplified
f = Fig('e2-walkin-freezer', 'Simplified walk-in freezer control circuit with defrost timer, termination and fan delay', 470)
f.text(360, 30, 'Walk-in freezer: the control circuit', 20, 'middle', 'bold')
f.line(50, 60, 50, 440, stroke=INK, sw=4); f.line(670, 60, 670, 440, stroke=INK, sw=4)
f.text(50, 54, 'L1', 13, 'middle', 'bold'); f.text(670, 54, 'L2 / N', 13, 'middle', 'bold')
rows = [
    (100, 'timer N (normal)', 'box thermostat', 'liquid line solenoid', 'cools when box is warm'),
    (170, 'timer N (normal)', 'fan delay (closes cold)', 'evaporator fans', 'fans wait for a cold coil'),
    (240, 'timer D (defrost)', 'DT (opens warm)', 'defrost heaters', 'heat until the coil is clean'),
    (310, 'DT (closes warm)', '', 'timer termination solenoid', 'returns timer to normal'),
    (380, 'low pressure control', 'oil safety, HP', 'compressor contactor', 'pumps down, then stops'),
]
for y, a, b, out, note in rows:
    f.line(50, y, 110, y, stroke=INK, sw=2)
    f.rect(110, y - 16, 130, 32, fill=PANEL, stroke=INK, r=4); f.text(175, y + 5, a, 11, 'middle', 'bold')
    f.line(240, y, 280, y, stroke=INK, sw=2)
    if b:
        f.rect(280, y - 16, 150, 32, fill=PANEL, stroke=INK, r=4); f.text(355, y + 5, b, 11, 'middle', 'bold')
    else:
        f.line(280, y, 430, y, stroke=INK, sw=2)
    f.line(430, y, 470, y, stroke=INK, sw=2)
    f.rect(470, y - 16, 160, 32, fill='#FFF8E6', stroke=RED, r=14); f.text(550, y + 5, out, 11, 'middle', 'bold', RED)
    f.line(630, y, 670, y, stroke=INK, sw=2)
    f.text(110, y + 30, note, 11, 'start', fill=MUTED)
f.text(360, 462, 'Simplified. A real unit has more devices. Always work from the unit wiring diagram.', 12, 'middle', fill=MUTED)
f.save()
print('ok')
