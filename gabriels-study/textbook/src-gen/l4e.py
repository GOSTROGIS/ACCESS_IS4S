"""Level 4, Line E figures. Values are the worked examples in 03-e.md."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level4/figs')


def box(f, x, y, w, h, t, sub=None, fill=PANEL, stroke=INK):
    f.rect(x, y, w, h, fill=fill, stroke=stroke, r=4)
    f.text(x + w / 2, y + h / 2 + (0 if sub else 5), t, 11, 'middle', 'bold')
    if sub:
        f.text(x + w / 2, y + h / 2 + 16, sub, 9, 'middle', fill=MUTED)


# E2 building blocks
f = Fig('e2-blocks', 'A complex schematic broken into power, control and interlock blocks', 440)
f.text(360, 28, 'Reading a duct heater schematic in blocks', 19, 'middle', 'bold')
f.rect(20, 50, 680, 120, fill='#FFF5F5', stroke=RED, r=6)
f.text(30, 70, 'POWER CIRCUIT (line voltage)', 11, 'start', 'bold', fill=RED)
f.line(40, 120, 680, 120, stroke=RED, sw=3)
for x, t in [(90, 'fuses'), (210, 'contactor C1'), (340, 'auto limit'), (460, 'manual limit'), (590, 'element 1')]:
    box(f, x - 50, 100, 100, 40, t, fill='#FFFFFF', stroke=RED)
f.rect(20, 190, 680, 150, fill='#F0F4FF', stroke=BLUE, r=6)
f.text(30, 210, 'CONTROL CIRCUIT (24 V)', 11, 'start', 'bold', fill=BLUE)
f.line(40, 270, 680, 270, stroke=BLUE, sw=3)
for x, t in [(110, 'thermostat W1'), (270, 'airflow switch'), (430, 'C1 coil'), (590, 'C')]:
    box(f, x - 60, 250, 120, 40, t, fill='#FFFFFF', stroke=BLUE)
f.line(430, 250, 210, 140, stroke=GOLD, sw=2, dash='5 4')
f.text(470, 182, 'coil closes contact', 10, 'middle', 'bold', fill=GOLD)
for x, lab in [(190, '24 V here?'), (350, 'and here?')]:
    f.circle(x, 270, 7, fill=GOLD)
    f.text(x, 312, lab, 10, 'middle', 'bold', fill=GOLD)
f.text(360, 332, 'half-split: measure in the middle of the dead rung, then halve the faulty half', 10, 'middle', fill=MUTED)
f.rect(20, 355, 680, 70, fill=TINT, stroke=GOLD, r=4)
f.text(35, 377, 'Sequence: call for heat (W1), airflow proven, C1 pulls in, element 1 heats through both limits.', 12)
f.text(35, 397, 'Manual limit tripped: find the cause first (low airflow, failed fan, blocked filter, stuck contactor).', 12)
f.text(35, 415, 'Power, control, relationships, sequence: then troubleshoot.', 11, fill=MUTED)
f.save()

# E3 starters
f = Fig('e3-starters', 'Starting current and torque with four starting methods', 430)
f.text(360, 28, 'Starting methods compared (worked example 1, LRC 600 A)', 19, 'middle', 'bold')
rows = [('Across the line', 600, '100%', 'full'), ('Part winding (typical)', 390, '~50%', 'closed transition, 1 s delay'),
        ('Autotransformer 65% tap', 253.5, '42%', 'current and torque by tap squared'), ('Wye delta', 200, '33%', 'open transition, delta-wound motor')]
for i, (n, a, tq, note) in enumerate(rows):
    y = 70 + i * 80
    f.text(30, y + 20, n, 13, 'start', 'bold')
    f.text(30, y + 40, note, 10, 'start', fill=MUTED)
    w = a / 600 * 290
    f.rect(260, y + 5, w, 30, fill=RED if i == 0 else GOLD, stroke=INK, r=3)
    f.text(270 + w, y + 26, '%g A' % a, 12, 'start', 'bold')
    f.text(690, y + 26, 'torque ' + tq, 11, 'end', 'bold', fill=BLUE)
f.text(360, 410, 'Wye start: 460 V / 1.732 = 265.6 V per winding. Check the load can still accelerate. Example values.', 11, 'middle', fill=MUTED)
f.save()

# E3 ECM
f = Fig('e3-ecm', 'ECM test sequence from line voltage to windings', 420)
f.text(360, 28, 'Testing an ECM (Genteq procedure)', 19, 'middle', 'bold')
steps = [('1  Line voltage', '5-pin plug', ['present with power on,', 'no call needed', '±10% of nominal', 'jumper sets 120 V']),
         ('2  Communication', '16-pin or 4-pin', ['tap voltage on a call', 'or TECMate tester', 'runs on tester only:', 'fault is in the system']),
         ('3  Windings', '3-pin, control off', ['wait 5 min to open', 'phase to phase under 20 Ω', 'within ±10%', 'to ground over 100 kΩ'])]
for i, (t, s, rows) in enumerate(steps):
    x = 30 + i * 230
    f.rect(x, 60, 210, 230, fill='#FFFFFF', stroke=INK, r=6)
    f.text(x + 105, 85, t, 14, 'middle', 'bold')
    f.text(x + 105, 104, s, 11, 'middle', fill=MUTED)
    for j, r in enumerate(rows):
        f.text(x + 15, 140 + j * 30, r, 12)
    if i < 2:
        f.arrow(x + 212, 175, x + 228, 175, stroke=INK, sw=2)
f.rect(30, 305, 670, 100, fill=TINT, stroke=GOLD, r=4)
f.text(45, 328, 'Example 2: 6.1, 6.3, 6.0 Ω phase to phase, OL to the frame', 13, 'start', 'bold')
f.text(45, 350, 'all under 20 Ω, spread 2.7% (inside ±10%), ground above 100 kΩ: motor module passes', 12)
f.text(45, 372, 'Module passes: replace the control module only. Module fails: replace both.', 12)
f.text(45, 394, 'Use the OEM replacement, which carries the airflow program. Never run without the blower wheel.', 11, fill=MUTED)
f.save()

# E4 machinery room
f = Fig('e4-machinery-room', 'Refrigerant detection and ventilation in a machinery room', 430)
f.text(360, 28, 'Machinery room refrigerant detection (CSA B52)', 19, 'middle', 'bold')
f.rect(60, 60, 470, 310, fill='#FFFFFF', stroke=INK, r=2)
box(f, 120, 250, 160, 100, 'chiller', 'refrigerant system')
f.rect(330, 330, 60, 30, fill=GOLD, stroke=INK, r=3)
f.text(360, 322, 'detector, low', 10, 'middle', 'bold')
f.text(360, 380, 'where a heavier-than-air leak collects', 9, 'middle', fill=MUTED)
f.circle(470, 100, 26, fill=PANEL)
f.text(470, 105, 'fan', 11, 'middle', 'bold')
f.text(470, 140, 'exhaust to outdoors', 9, 'middle', fill=MUTED)
f.circle(110, 100, 12, fill=RED)
f.text(130, 104, 'alarm inside', 10, 'start', 'bold', fill=RED)
f.rect(530, 230, 12, 100, fill=LINE, stroke=INK, r=1)
f.text(560, 245, 'door', 10, 'start')
f.circle(570, 280, 12, fill=RED)
f.text(590, 284, 'alarm at entrance', 10, 'start', 'bold', fill=RED)
f.rect(560, 300, 30, 24, fill=PANEL, stroke=INK, r=2)
f.text(598, 317, 'fan switch: start only', 10, 'start')
f.rect(500, 200, 22, 20, fill=PANEL, stroke=INK, r=2)
f.text(492, 196, 'inside switch', 9, 'end')
f.line(360, 330, 470, 126, stroke=GOLD, sw=2, dash='5 4')
f.line(360, 330, 122, 112, stroke=GOLD, sw=2, dash='5 4')
f.rect(570, 70, 130, 60, fill='#F0F4FF', stroke=BLUE, r=4)
f.text(635, 96, 'BAS', 13, 'middle', 'bold', fill=BLUE)
f.text(635, 114, 'status and alarm', 9, 'middle', fill=MUTED)
f.line(390, 345, 640, 130, stroke=BLUE, sw=1, dash='3 3')
f.text(360, 404, 'Actuates at not more than the OEL: sounds the alarm and starts the ventilation.', 12, 'middle')
f.text(360, 422, 'A2L and B2L: above 25% of LFL de-energizes the equipment in the room.', 11, 'middle', fill=MUTED)
f.save()

fig.sheet(['e2-blocks', 'e3-starters', 'e3-ecm', 'e4-machinery-room'], '/tmp/l4e.png', 2)
