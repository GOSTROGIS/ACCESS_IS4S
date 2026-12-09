"""Level 1, F1 figure: checking a 4-way reversing valve by touch temperatures, in heating mode.
Temperatures are illustrative. Troubleshooting causes from Audel HVAC Fundamentals (Brumbaugh, 2004), table 10-1."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')
f = Fig('f1-reversing-valve-check', 'Checking a reversing valve in heating mode by its line temperatures', 400)
f.text(360, 28, 'Reversing valve in heating: line temperatures', 17, 'middle', 'bold')

def valve(x0, title, temps, colour, note):
    f.rect(x0, 46, 330, 318, fill='#FFFFFF', stroke=LINE, r=4)
    f.text(x0 + 165, 70, title, 14, 'middle', 'bold', fill=colour)
    cx, cy = x0 + 165, 205
    f.rect(cx - 110, cy - 30, 220, 60, fill=PANEL, stroke=INK, sw=1.5, r=28)
    # discharge in at top, three ports at bottom: indoor, common suction, outdoor
    ports = [('discharge in', cx, cy - 30, cx, cy - 75, temps[0]),
             ('to indoor coil', cx - 85, cy + 30, cx - 85, cy + 80, temps[1]),
             ('suction out', cx, cy + 30, cx, cy + 80, temps[2]),
             ('from outdoor', cx + 85, cy + 30, cx + 85, cy + 80, temps[3])]
    for name, x1, y1, x2, y2, t in ports:
        hot = t >= 40
        f.line(x1, y1, x2, y2, stroke=RED if hot else BLUE, sw=7)
        ty = y2 - 8 if y2 < cy else y2 + 18
        f.text(x2, ty, f'{t} °C', 13, 'middle', 'bold', fill=RED if hot else BLUE)
        f.text(x2, ty + (-16 if y2 < cy else 16), name, 10, 'middle', fill=MUTED)
    f.text(cx, 352, note, 12, 'middle', 'bold', fill=colour)

valve(20, 'Normal', (75, 70, 4, 2), GREEN, 'suction out is close to the outdoor coil')
valve(370, 'Leaking hot gas into suction', (75, 66, 26, 2), RED, 'suction out runs 24 K warmer')
f.text(360, 390, 'Temperatures are illustrative. Measure with clamp on probes, the system running and stable.', 11, 'middle', fill=MUTED)
f.save()
