"""Level 1, F2 figure: why volumetric efficiency is less than 100 percent.
Clearance gas re-expands before the suction valve opens. Stroke fractions are illustrative."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')
f = Fig('f2-volumetric-efficiency', 'Clearance gas re-expansion reduces volumetric efficiency', 380)
f.text(360, 28, 'Volumetric efficiency: the stroke lost to re-expansion', 17, 'middle', 'bold')

# cylinder at top dead centre
f.rect(60, 70, 170, 230, fill='#FFFFFF', stroke=INK, sw=2)
f.rect(62, 72, 166, 18, fill=TINT, stroke='none')
f.text(145, 84, 'clearance gas', 10, 'middle', 'bold', fill=MUTED)
f.rect(64, 92, 162, 40, fill='#D9D4CE', stroke=INK, sw=1.5)
f.text(145, 117, 'piston at top', 11, 'middle', 'bold')
f.line(145, 132, 145, 300, stroke=INK, sw=3)
f.line(40, 70, 250, 70, stroke=INK, sw=3)
f.text(90, 62, 'suction valve', 10, 'middle', fill=BLUE)
f.text(200, 62, 'discharge valve', 10, 'middle', fill=RED)
f.lines(40, 322, ['High pressure gas left above the piston', 'must expand to suction pressure before', 'new vapour can enter.'], 11, 15)

def bar(y, label, frac, col):
    x0, w = 300, 380
    f.text(x0, y - 10, label, 13, 'start', 'bold')
    f.rect(x0, y, w, 30, fill=PANEL, stroke=INK, sw=1)
    lost = w * (1 - frac)
    f.rect(x0, y, lost, 30, fill='#D9D4CE', stroke='none')
    f.rect(x0 + lost, y, w - lost, 30, fill=col, stroke='none')
    f.rect(x0, y, w, 30, fill='none', stroke=INK, sw=1)
    f.text(x0 + lost / 2, y + 20, 'lost', 11, 'middle', fill=INK)
    f.text(x0 + lost + (w - lost) / 2, y + 20, f'vapour drawn in, about {round(frac * 100)} %', 11, 'middle', 'bold', fill='#FFFFFF')

f.text(490, 92, 'Downstroke, from top to bottom', 12, 'middle', fill=MUTED)
bar(130, 'Low compression ratio', 0.85, BLUE)
bar(220, 'High compression ratio', 0.65, RED)
f.lines(300, 290, ['A higher compression ratio leaves denser gas in the clearance, so it takes', 'more of the stroke to re-expand. Worn valves and rings leak back and lose more.'], 11, 15)
f.text(360, 372, 'Stroke fractions are illustrative.', 11, 'middle', fill=MUTED)
f.save()
