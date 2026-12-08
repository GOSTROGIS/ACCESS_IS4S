"""Level 3, Line B figures. Air properties computed with CoolProp HumidAirProp at 101.325 kPa."""
import sys
from pathlib import Path
import fig
from fig import *
from CoolProp.HumidAirProp import HAPropsSI as H

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level3/figs')
P = 101325


def W(t, r):
    return H('W', 'T', t + 273.15, 'P', P, 'R', r) * 1000


# B8 design percentages and hours exceeded (ASHRAE Handbook Fundamentals, annual values out of 8760 h)
f = Fig('b8-design-percent', 'Annual cooling design percentages and the hours each is exceeded in a year', 360)
f.text(360, 28, 'Design conditions: severity against hours exceeded', 20, 'middle', 'bold')
rows = [('0.4%', 35, 'most severe: critical spaces'), ('1%', 88, 'most comfort cooling'), ('2%', 175, 'less severe'), ('5%', 438, 'ordinary hot weather, smaller equipment')]
X0, Y0, BW = 150, 70, 470
for i, (p, h, note) in enumerate(rows):
    y = Y0 + i * 62
    f.text(X0 - 14, y + 26, p, 16, 'end', 'bold')
    w = h / 438 * BW
    f.rect(X0, y + 6, w, 30, fill=RED if i == 0 else (GOLD if i < 2 else TINT), stroke=INK, sw=1.5, r=3)
    f.text(X0 + w + 10, y + 27, f'{h} h of 8760', 13, weight='bold')
    f.text(X0, y + 54, note, 12, fill=MUTED)
f.rect(40, 316, 640, 34, fill='#FFFFFF', stroke=LINE)
f.text(360, 338, 'A lower percentage is exceeded for fewer hours, so it is a hotter design condition and a larger load.', 12, 'middle', fill=INK)
f.save()

# B8 coil process on a simplified psychrometric chart (dry bulb across, humidity ratio up)
f = Fig('b8-coil-process', 'Mixing and cooling coil process on a simplified psychrometric chart, worked examples 2 and 3', 470)
f.text(360, 28, 'Mixing, then cooling and dehumidifying', 20, 'middle', 'bold')
TX0, TX1, WY1 = 10, 34, 15
gx = lambda t: 70 + (t - TX0) / (TX1 - TX0) * 580
gy = lambda w: 410 - w / WY1 * 340
f.line(gx(TX0), gy(0), gx(TX1), gy(0), stroke=INK, sw=1.5)
f.line(gx(TX1), gy(0), gx(TX1), gy(WY1), stroke=INK, sw=1.5)
for t in range(10, 35, 5):
    f.line(gx(t), gy(0), gx(t), gy(0) + 6, stroke=MUTED, sw=1); f.text(gx(t), gy(0) + 22, f'{t}°C', 11, 'middle', fill=MUTED)
for w in range(0, 16, 5):
    f.line(gx(TX1), gy(w), gx(TX1) + 6, gy(w), stroke=MUTED, sw=1); f.text(gx(TX1) + 10, gy(w) + 4, f'{w}', 11, fill=MUTED)
f.text(gx(TX1) + 10, gy(WY1) - 12, 'g/kg', 11, fill=MUTED)
f.text(360, 450, 'dry bulb temperature', 12, 'middle', fill=MUTED)
for r, lab in [(1.0, 'saturation (100% RH)'), (0.5, '50% RH')]:
    pts = [(gx(t), gy(W(t, r))) for t in [x / 2 for x in range(20, 73)] if W(t, r) <= WY1]
    f.path('M ' + ' L '.join(f'{x:.1f} {y:.1f}' for x, y in pts), stroke=BLUE if r == 1 else LINE, sw=2 if r == 1 else 1.5)
    x, y = pts[-1]; f.text(x - 8, y + 4, lab, 11, 'end', fill=BLUE if r == 1 else MUTED)
ra, oa, sa = (24, round(W(24, 0.5), 1)), (32, round(W(32, 0.4), 1)), (13, round(W(13, 0.95), 1))
mx = (0.8 * 24 + 0.2 * 32, 0.8 * ra[1] + 0.2 * oa[1])
f.line(gx(ra[0]), gy(ra[1]), gx(oa[0]), gy(oa[1]), stroke=GOLD, sw=3)
f.line(gx(mx[0]), gy(mx[1]), gx(sa[0]), gy(sa[1]), stroke=RED, sw=3, arrow=True)
for (t, w), lab, dx, dy, anc in [(ra, f'return 24°C 50% RH, {ra[1]:.1f} g/kg', 0, 28, 'middle'), (oa, f'outdoor 32°C 40% RH, {oa[1]:.1f} g/kg', 0, -16, 'end'),
                             (mx, f'mixed {mx[0]:.1f}°C, {mx[1]:.2f} g/kg', 0, -16, 'middle'), (sa, f'leaving coil 13°C 95% RH, {sa[1]:.1f} g/kg', 0, 30, 'start')]:
    f.circle(gx(t), gy(w), 6, fill=GOLD, stroke=INK, sw=1.5)
    f.text(gx(t) + dx, gy(w) + dy, lab, 12, anc, 'bold')
f.rect(380, 330, 300, 58, fill='#FFFFFF', stroke=LINE)
f.lines(392, 352, ['Gold: mixing line, 800 L/s return + 200 L/s outdoor.', 'Red: coil process. Example values.'], 12, gap=20)
f.save()
print('ok', round(ra[1], 2), round(oa[1], 2), round(mx[1], 2), round(sa[1], 2))

# B8 remote monitoring system
f = Fig('b8-remote-monitoring', 'Remote monitoring: sensors and controllers, gateway, network, dashboard and access levels', 430)
f.text(360, 28, 'Remote monitoring: from the probe to the phone', 20, 'middle', 'bold')
boxes = [(30, 70, 'On site', ['box and product probes', 'pressures, superheat', 'door switches, run status', 'system controllers']),
         (270, 70, 'Gateway', ['site controller', 'network or cellular', 'modem', 'stores data if offline']),
         (510, 70, 'Server or cloud', ['history and trends', 'alarm set points', 'and delays', 'dashboard and app'])]
for x, y, h, body in boxes:
    f.rect(x, y, 180, 130, fill=PANEL, stroke=LINE)
    f.text(x + 90, y + 28, h, 15, 'middle', 'bold')
    f.lines(x + 90, y + 54, body, 12, gap=18, anchor='middle', fill=MUTED)
f.arrow(212, 135, 268, 135, stroke=INK); f.arrow(452, 135, 508, 135, stroke=INK)
levels = [('View', 'read data and trends', PANEL), ('Acknowledge', 'accept and clear alarms', TINT), ('Change', 'set points, defrosts, overrides', '#FAE8E9')]
for i, (h, s, c) in enumerate(levels):
    x = 60 + i * 210
    f.rect(x, 240, 190, 70, fill=c, stroke=RED if i == 2 else LINE)
    f.text(x + 95, 268, h, 15, 'middle', 'bold'); f.text(x + 95, 292, s, 12, 'middle', fill=MUTED)
f.text(360, 228, 'Access levels, granted by the owner or their authorized representative', 13, 'middle', 'bold')
f.rect(40, 330, 640, 82, fill='#FFFFFF', stroke=LINE)
f.lines(54, 354, ['Alarm: a point outside its set point for longer than its delay sends a text, email or call.',
                  'The delay is longer than normal events such as a defrost or a door opened to load stock.',
                  'Use your own login so every change is recorded against the person who made it.'], 12, gap=20)
f.save()
