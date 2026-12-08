"""Level 4, Line C figures. Values are the worked examples in 01-c.md. Rules from CSA C22.1:24 Section 28."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level4/figs')


def box(f, x, y, w, h, t, sub=None, fill=PANEL):
    f.rect(x, y, w, h, fill=fill, stroke=INK, r=4)
    f.text(x + w / 2, y + h / 2 + (0 if sub else 5), t, 12, 'middle', 'bold')
    if sub:
        f.text(x + w / 2, y + h / 2 + 17, sub, 10, 'middle', fill=MUTED)


f = Fig('c3-motor-circuit', 'A motor branch circuit and how each part is sized', 430)
f.text(360, 28, 'Motor branch circuit: three kinds of protection', 19, 'middle', 'bold')
f.line(30, 140, 690, 140, stroke=INK, sw=4)
box(f, 40, 105, 120, 70, 'disconnect', 'and overcurrent')
box(f, 290, 105, 130, 70, 'starter', 'contactor + overload')
f.circle(620, 140, 46, fill='#FFFFFF')
f.text(620, 136, 'M', 22, 'middle', 'bold')
f.text(620, 156, '5 hp 230 V', 10, 'middle', fill=MUTED)
f.text(225, 128, 'conductors', 11, 'middle', 'bold')
f.text(510, 128, 'conductors', 11, 'middle', 'bold')
cards = [(30, 'Overcurrent (fuse or breaker)', ['protects the circuit from short', 'circuits and ground faults', 'sized from Table 29 so the', 'motor can start'], BLUE),
         (265, 'Conductors (Rule 28-106)', ['at least 125% of the full', 'load current rating', 'Table 45: 5 hp 230 V = 28 A', '1.25 x 28 = 35 A minimum'], INK),
         (500, 'Overload (Rule 28-306)', ['protects the motor from', 'running overloaded', 'SF 1.15 or more: 125% max', 'nameplate 26 A: 32.5 A max'], RED)]
for x, t, rows, c in cards:
    f.rect(x, 205, 190, 125, fill='#FFFFFF', stroke=c, r=4)
    f.text(x + 95, 226, t, 11, 'middle', 'bold', fill=c)
    for i, r in enumerate(rows):
        f.text(x + 12, 250 + i * 19, r, 11)
f.rect(30, 345, 660, 70, fill=TINT, stroke=GOLD, r=4)
f.text(45, 367, 'Hermetic motor-compressor (Rule 28-710), rated load current 18.6 A:', 12, 'start', 'bold')
f.text(45, 388, 'overload relay not more than 140%: 1.40 x 18.6 = 26.0 A.  fuse as overload not more than 125%: 23.25 A', 11)
f.text(45, 406, 'Locked rotor current rating where not marked: 6 x full load current (Rule 28-010). Example values.', 11, fill=MUTED)
f.save()

f = Fig('c5-handover', 'The handover package that closes a job', 380)
f.text(360, 28, 'Commissioning documentation and handover', 19, 'middle', 'bold')
items = [('Commissioning report', 'readings, settings, safeties tested'), ('As-built drawings', 'what was actually installed'),
         ('Operator manuals', 'and manufacturer literature'), ('Warranty', 'registered, terms explained'),
         ('Maintenance log', 'tasks, intervals, record'), ('Customer instruction', 'walk-through at the equipment')]
for i, (t, s) in enumerate(items):
    x = 40 + (i % 3) * 225
    y = 60 + (i // 3) * 110
    box(f, x, y, 200, 80, t, s, fill='#FFFFFF')
f.rect(40, 290, 650, 70, fill=TINT, stroke=GOLD, r=4)
f.text(55, 314, 'Job completion: report signed off, deficiencies listed with who fixes them,', 12, 'start', 'bold')
f.text(55, 334, 'permit closed out, refrigerant records made as the regulations require.', 12)
f.text(55, 352, 'The owner can run and look after the system.', 11, fill=MUTED)
f.save()

fig.sheet(['c3-motor-circuit', 'c5-handover'], '/tmp/l4c.png', 1)
