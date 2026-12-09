"""Level 1, L1 preventive maintenance schedule. Tasks paraphrased from Power Engineering 4th Class,
Part B, Book 4, chapter 127 (Preventive Maintenance)."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

BANDS = [
    ('Weekly', BLUE, ['Oil level at sight glass, oil added', 'Net oil pressure vs last week',
                      'Shaft seal leakage, purge pump frequency', 'Air filters, condenser and tower screens']),
    ('Monthly', '#286864', ['Float valve', 'Fan and motor bearings (no over greasing)',
                            'Pump glands, V-belt tension and alignment', 'Tower water treatment, sump strainer']),
    ('Semi-annual', '#BF8D00', ['Pumps and couplings', 'Tower stands, supports, isolators',
                                'Test low oil pressure and high pressure cutouts']),
    ('Annual', RED, ['Service motors, replace worn belts', 'Clean condensing system and condenser surfaces',
                     'Starters, contactors, recalibrate controls', 'Supports, guards, insulation, rust and paint']),
]

f = Fig('l1-pm-schedule', 'A preventive maintenance schedule for a refrigeration plant', 560)
f.text(360, 28, 'Preventive maintenance: the schedule', 19, 'middle', 'bold')
# daily log bar
f.rect(20, 50, 120, 470, fill='#FFF8E6', stroke=INK, r=4)
f.text(80, 80, 'Daily log', 15, 'middle', 'bold')
for i, t in enumerate(['Temperatures', 'Pressures', 'Other readings', 'At set times', 'every operating day']):
    f.text(80, 118 + i * 26, t, 12, 'middle')
f.text(80, 300, 'Compare', 12, 'middle', 'bold', fill=MUTED)
f.text(80, 316, 'each reading', 12, 'middle', fill=MUTED)
f.text(80, 332, 'with the last', 12, 'middle', fill=MUTED)
y = 50
for name, col, tasks in BANDS:
    h = 26 + len(tasks) * 22
    f.rect(156, y, 544, h, fill='#FFFFFF', stroke=col, r=4)
    f.rect(156, y, 120, h, fill=col, stroke=col, r=4)
    f.text(216, y + h / 2 + 5, name, 14, 'middle', 'bold', fill='#FFFFFF')
    for i, t in enumerate(tasks):
        f.text(290, y + 26 + i * 22, t, 12, 'start')
    f.line(140, y + h / 2, 156, y + h / 2, stroke=MUTED, sw=1)
    y += h + 12
f.text(360, 544, 'Manufacturer instructions come first. Tasks paraphrased from PE 4th Class Part B Book 4 ch 127.', 11, 'middle', fill=MUTED)
f.save()
