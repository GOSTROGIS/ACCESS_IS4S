"""Level 1, B6 rolling scaffold height to base limits. Limits from the BC OHS Regulation Part 13
(Division 4, Scaffolds), as published by WorkSafeBC and BC Laws. B = 1.2 m and the 2.2 m platform are
the illustrative worked example 3."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

B = 1.2
Y0, PX = 470, 88   # floor y, px per metre
X0 = 120
f = Fig('b6-rolling-scaffold', 'BC height to base limits for a rolling scaffold', 540)
f.text(360, 28, 'Rolling scaffold: height measured in base widths', 19, 'middle', 'bold')
ZONES = [(0, 1.5, '#1D5E2C', 'Up to 1.5 B: the worker on it may move it'),
         (1.5, 2.0, '#BF8D00', '1.5 B to 2 B: only a person on the floor moves it'),
         (2.0, 3.0, RED, 'Above 2 B: not moved with anyone on it'),
         (3.0, 3.6, INK, 'Above 3 B: must be guyed or secured')]
for lo, hi, col, text in ZONES:
    y1, y2 = Y0 - lo * B * PX, Y0 - hi * B * PX
    f.rect(X0 + 236, y2, 26, y1 - y2, fill=col, stroke=col, r=0)
    f.text(X0 + 276, (y1 + y2) / 2 + 5, text, 13, 'start', 'bold', fill=col)
# scaffold sketch: two frames B wide, casters
w = B * PX
for x in (X0, X0 + w):
    f.line(x, Y0 - 12, x, Y0 - 2.2 * PX, stroke=MUTED, sw=3)
for k in range(1, 4):
    y = Y0 - 12 - k * (2.2 * PX - 12) / 3
    f.line(X0, y, X0 + w, y, stroke=MUTED, sw=2)
f.line(X0, Y0 - 12, X0 + w, Y0 - 2.2 * PX, stroke=LINE, sw=1.5)
f.rect(X0 - 8, Y0 - 2.2 * PX - 8, w + 16, 8, fill=BLUE, stroke=BLUE, r=1)
for x in (X0, X0 + w):
    f.circle(x, Y0 - 6, 6, fill=INK, stroke=INK)
f.line(X0 - 40, Y0, X0 + 700, Y0, stroke=INK, sw=2)
f.text(X0 + w / 2, Y0 + 22, 'least base dimension B = 1.2 m', 12, 'middle', fill=MUTED)
f.text(X0 - 12, Y0 - 2.2 * PX - 14, 'platform 2.2 m', 12, 'start', 'bold', fill=BLUE)
for mult in (1.5, 2.0, 3.0):
    y = Y0 - mult * B * PX
    f.line(X0 + 226, y, X0 + 266, y, stroke=INK, sw=1.5)
    f.text(X0 + 222, y + 4, f'{mult:g} B = {mult * B:.1f} m', 12, 'end')
f.line(X0 + w + 10, Y0 - 2.2 * PX, X0 + 262, Y0 - 2.2 * PX, stroke=BLUE, sw=1.5)
f.text(360, 512, 'Worked example 3: 2.2 / 1.2 = 1.83, so only a person on the floor may move it. Secure it above 3.6 m.', 12, 'middle')
f.text(360, 532, 'Limits from BC OHS Regulation Part 13. Many employers do not allow anyone on a rolling scaffold while it moves.', 11, 'middle', fill=MUTED)
f.save()
