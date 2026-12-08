"""Level 2, Line L figures. Pressures computed with CoolProp (R404A)."""
import sys
from pathlib import Path
sys.path.insert(0, '/tmp/tb')
import fig
from fig import *
from CoolProp.CoolProp import PropsSI

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level2/figs')
STEEL = '#4A4E54'


def kpag(tc, fl='R404A', q=0):
    # q=1 is the dew point (suction side), q=0 the bubble point (liquid side)
    return PropsSI('P', 'T', tc + 273.15, 'Q', q, fl) / 1000 - 101.325


# L1 conditions that need more than routine maintenance
f = Fig('l1-conditions', 'Conditions that call for more than routine maintenance', 470)
f.text(360, 28, 'Beyond routine maintenance: what to look for', 20, 'middle', 'bold')
cards = [
    ('Metal fatigue, wear', ['cracked brackets, rubbed tubing,', 'worn belts, bearings, sheaves']),
    ('Vibration', ['loose mounts, unbalanced fan,', 'failed isolators, tubing rub']),
    ('Improper lubrication', ['dry or noisy bearings, wrong oil,', 'low oil level in sight glass']),
    ('Misalignment', ['belt and pulley out of line,', 'coupling wear, motor shifted']),
    ('Incorrect adjustments', ['set points, differentials, SH,', 'belt tension, damper position']),
    ('Loose connections', ['heat marks on lugs, pitted', 'contacts, voltage drop at load']),
    ('Failed controls', ['safety or operating control', 'stuck, bypassed or out of calibration']),
    ('Incorrect operation', ['short cycling, long run times,', 'iced coil, wrong sequence']),
    ('System cleanliness', ['dirty coils and filters, blocked', 'drains, acid or sludge in oil']),
    ('Equipment lifecycle', ['age, repair history and parts', 'availability: repair or replace']),
]
for i, (h, body) in enumerate(cards):
    col, row = i % 2, i // 2
    x, y = 30 + col * 340, 52 + row * 80
    f.rect(x, y, 320, 68, fill=PANEL if row % 2 == 0 else '#FFFFFF', stroke=LINE)
    f.rect(x, y, 8, 68, fill=RED if i in (2, 5, 6) else GOLD, stroke='none', r=2)
    f.text(x + 20, y + 22, h, 14, weight='bold')
    f.lines(x + 20, y + 40, body, 12, fill=MUTED)
f.text(360, 462, 'Red bar: conditions that can quickly lead to a failure or a hazard. Report them, do not just note them.', 12, 'middle', fill=MUTED)
f.save()

# L2 measurement points and the example calculation
evap, cond, amb, box = -7.0, 45.0, 30.0, 2.0
ps, pd = kpag(evap, q=1), kpag(cond)
f = Fig('l2-readings', 'Where to measure on a walk-in cooler and how the readings turn into superheat, subcooling and splits', 470)
f.text(360, 28, 'Six readings tell the story', 20, 'middle', 'bold')
# loop
f.rect(70, 80, 170, 60, fill=TINT, stroke=GOLD); f.text(155, 106, 'Evaporator', 14, 'middle', 'bold'); f.text(155, 124, f'6 box {box:.0f}°C', 12, 'middle', 'bold')
f.rect(480, 80, 170, 60, fill='#FAE8E9', stroke=RED); f.text(565, 106, 'Condenser', 14, 'middle', 'bold'); f.text(565, 124, f'5 ambient {amb:.0f}°C', 12, 'middle', 'bold')
f.circle(565, 280, 34, fill=PANEL, stroke=INK); f.text(565, 285, 'comp', 12, 'middle', 'bold')
f.rect(130, 262, 50, 36, fill='#FFFFFF', stroke=INK); f.text(155, 285, 'TXV', 11, 'middle', 'bold')
f.line(240, 110, 360, 110, stroke=BLUE, sw=5); f.line(360, 110, 360, 280, stroke=BLUE, sw=5); f.line(360, 280, 531, 280, stroke=BLUE, sw=5, arrow=True)
f.line(565, 246, 565, 140, stroke=RED, sw=5, arrow=True)
f.line(480, 110, 420, 110, stroke=RED, sw=5); f.line(420, 110, 420, 340, stroke=RED, sw=5); f.line(420, 340, 155, 340, stroke=RED, sw=5); f.line(155, 340, 155, 298, stroke=RED, sw=5, arrow=True)
f.line(155, 262, 155, 140, stroke=BLUE, sw=3, arrow=True)
def pt(x, y, lab, tx, ty, anc='start'):
    f.circle(x, y, 5, fill=GOLD, stroke=INK, sw=1.5)
    f.text(tx, ty, lab, 12, anc, 'bold')
pt(360, 230, '1 suction pressure', 348, 234, 'end')
pt(360, 150, '2 suction line temp', 348, 154, 'end')
pt(565, 200, '3 discharge pressure', 580, 204)
pt(300, 340, '4 liquid line temp', 300, 364, 'middle')
f.rect(30, 392, 660, 66, fill='#FFFFFF', stroke=LINE)
f.lines(44, 414, [f'Example, R-404A: suction {ps:.0f} kPa(g) = {evap:.0f}°C sat, line {evap + 6:.0f}°C, superheat 6 K. Evaporator TD {box - evap:.0f} K.',
                  f'Discharge {pd:.0f} kPa(g) = {cond:.0f}°C sat, liquid {cond - 6:.0f}°C, subcooling 6 K. Condenser split {cond - amb:.0f} K.'], 12, gap=20)
f.save()

# L2 diagnosis chart
f = Fig('l2-diagnosis', 'Typical patterns of suction pressure, discharge pressure, superheat, subcooling and amps for common faults', 500)
f.text(360, 28, 'Read the pattern, not one gauge', 20, 'middle', 'bold')
cols = ['Suction', 'Discharge', 'Superheat', 'Subcool', 'Amps']
rows = [
    ('Undercharge', ['low', 'low', 'high', 'low', 'low']),
    ('Overcharge', ['normal+', 'high', 'normal', 'high', 'high']),
    ('Restricted drier', ['low', 'low', 'high', 'normal+', 'low']),
    ('Dirty condenser', ['high', 'high', 'normal', 'normal', 'high']),
    ('Low evap airflow', ['low', 'low', 'normal', 'normal', 'low']),
    ('TXV overfeeding', ['high', 'normal', 'low', 'normal', 'high']),
    ('Weak compressor', ['high', 'low', 'high', 'low', 'low']),
]
x0, y0, cw, rh = 30, 52, 100, 52
f.rect(x0, y0, 660, 34, fill=INK, stroke=INK, r=4)
f.text(x0 + 10, y0 + 22, 'Fault', 13, weight='bold', fill='#FFFFFF')
for j, c in enumerate(cols):
    f.text(x0 + 150 + j * cw + cw / 2, y0 + 22, c, 13, 'middle', 'bold', fill='#FFFFFF')
colour = {'low': BLUE, 'high': RED, 'normal': MUTED, 'normal+': '#BF8D00'}
mark = {'low': 'LOW', 'high': 'HIGH', 'normal': 'normal', 'normal+': 'norm or high'}
for i, (fault, vals) in enumerate(rows):
    y = y0 + 34 + i * rh
    f.rect(x0, y, 660, rh, fill=PANEL if i % 2 else '#FFFFFF', stroke=LINE, r=0)
    f.text(x0 + 10, y + 31, fault, 13, weight='bold')
    for j, v in enumerate(vals):
        cx = x0 + 150 + j * cw + cw / 2
        f.rect(cx - 46, y + 12, 92, 28, fill='#FFFFFF', stroke=colour[v], r=14)
        f.text(cx, y + 31, mark[v], 12, 'middle', 'bold', fill=colour[v])
f.text(360, 490, 'TXV system, typical directions only. Head pressure also follows ambient. The unit data decides what normal is.', 12, 'middle', fill=MUTED)
f.save()

# L3 defrost schedule
f = Fig('l3-defrost-schedule', 'A 24 hour time clock schedule with four defrosts and a fail safe time', 330)
f.text(360, 28, 'Time clock defrost: four a day, ended by temperature', 20, 'middle', 'bold')
X0, W, Y = 50, 620, 150
f.rect(X0, Y, W, 40, fill=TINT, stroke=GOLD, r=4)
for h in range(0, 25, 3):
    x = X0 + h / 24 * W
    f.line(x, Y + 40, x, Y + 48, stroke=MUTED); f.text(x, Y + 64, f'{h:02d}:00', 11, 'middle', fill=MUTED)
for start in (2, 8, 14, 20):
    x = X0 + start / 24 * W
    wfs = 40 / 60 / 24 * W
    wact = 22 / 60 / 24 * W
    f.rect(x, Y - 6, wfs, 52, fill='#FFFFFF', stroke=RED, dash='4 3', r=2)
    f.rect(x, Y, wact, 40, fill=RED, stroke=RED, r=2)
    f.text(x + 2, Y - 14, f'{start:02d}:00 start', 11, fill=RED)
f.text(X0, 120, 'Refrigeration runs (gold). Defrost (red) starts on the clock.', 12, fill=INK)
f.rect(50, 238, 620, 80, fill='#FFFFFF', stroke=LINE)
f.lines(64, 262, ['Solid red: defrost ended by the termination thermostat, about 22 min in this example.',
                  'Dashed red: the 40 min fail safe. The clock ends defrost here if termination fails.',
                  'Worst case off time: 4 x 40 = 160 min, leaving 21.3 h a day for refrigeration.'], 12, gap=19)
f.save()

# L4 service call flow
f = Fig('l4-service-flow', 'The steps of a control service call from verifying the problem to the service report', 520)
f.text(360, 28, 'A control service call, start to finish', 20, 'middle', 'bold')
steps = [
    ('1 Verify the complaint', 'talk to site staff, look before touching'),
    ('2 Test the sequence', 'normal, clock, defrost, pump down, safeties'),
    ('3 Lock out, tag out', 'before opening panels or isolating parts'),
    ('4 Isolate the fault', 'readings, data, mechanical, electrical'),
    ('5 Get approval', 'repair or replace: customer agrees first'),
    ('6 Repair or replace', 'manufacturer specs, codes, correct part'),
    ('7 Return to service', 'remove locks, cycle every mode, recheck'),
    ('8 Close out', 'check back with customer, service report'),
]
for i, (h, s) in enumerate(steps):
    col, row = i // 4, i % 4
    x, y = 40 + col * 340, 60 + row * 108
    f.rect(x, y, 300, 76, fill=TINT if i in (2, 4) else PANEL, stroke=GOLD if i in (2, 4) else LINE)
    f.text(x + 16, y + 30, h, 15, weight='bold')
    f.text(x + 16, y + 54, s, 12, fill=MUTED)
    if row < 3:
        f.line(x + 150, y + 76, x + 150, y + 106, stroke=INK, arrow=True)
f.path('M 340 422 C 360 422 360 98 378 98', stroke=INK, arrow=True)
f.text(360, 506, 'If the fault comes back after return to service, go back to step 2.', 12, 'middle', fill=MUTED)
f.save()

print('ok', round(ps), round(pd))
