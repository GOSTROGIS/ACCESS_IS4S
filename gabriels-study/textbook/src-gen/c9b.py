"""Level 1, C9 thread terms and tap drill: a 60 degree thread profile with the major, minor and pitch
diameters, pitch, crest, root and flank, and the tap drill hole that leaves about 75% thread.
Values for 3/8-16 UNC from the Millwright Level 1 Threaded Fasteners and Locking Devices module."""
from pathlib import Path
import math
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('c9-threads', 'Thread terms and the tap drill', 430)
f.text(360, 26, 'Parts of a 60° thread', 19, 'middle', 'bold')

# panel 1: thread profile (external thread, axis horizontal at the bottom)
P = 90                       # pitch in drawing units
H = P * 0.866                # sharp V height
X0, YMAJ = 60, 150           # left x, crest line y
YMIN = YMAJ + 0.6134 / 0.866 * H
pts = []
x = X0
for k in range(3):
    c0 = x
    pts += [(c0, YMAJ), (c0 + P / 8, YMAJ)]                      # crest flat P/8
    pts += [(c0 + P / 8 + (YMIN - YMAJ) / math.tan(math.radians(60)), YMIN)]
    pts += [(c0 + P - (YMIN - YMAJ) / math.tan(math.radians(60)), YMIN)]
    x += P
pts += [(x, YMAJ), (x, 330), (X0, 330)]
f.poly(pts, fill='#CFC8C1', stroke=INK, sw=1.5)
YPD = YMAJ + 0.6495 / 0.866 * H / 2 * 1.0
YPD = YMAJ + (0.6495 * P) / 2 * 0.866 / 0.866 * 0.5
f.line(X0 - 10, YMAJ, X0 + 3 * P + 20, YMAJ, stroke=BLUE, sw=1)
f.line(X0 - 10, YMIN, X0 + 3 * P + 20, YMIN, stroke=RED, sw=1)
ymid = (YMAJ + YMIN) / 2
f.line(X0 - 10, ymid, X0 + 3 * P + 20, ymid, stroke='#BF8D00', sw=1)
f.text(X0 + 3 * P + 26, YMAJ + 4, 'major diameter', 12, 'start', 'bold', fill=BLUE)
f.text(X0 + 3 * P + 26, ymid + 4, 'pitch diameter', 12, 'start', 'bold', fill='#BF8D00')
f.text(X0 + 3 * P + 26, YMIN + 4, 'minor diameter', 12, 'start', 'bold', fill=RED)
f.line(X0, YMAJ - 30, X0 + P, YMAJ - 30, stroke=INK, sw=1)
f.line(X0, YMAJ - 36, X0, YMAJ - 24, stroke=INK, sw=1)
f.line(X0 + P, YMAJ - 36, X0 + P, YMAJ - 24, stroke=INK, sw=1)
f.text(X0 + P / 2, YMAJ - 38, 'pitch = 1 / TPI', 12, 'middle', 'bold')
f.text(X0 + P + 6, YMAJ - 6, 'crest', 11, 'start')
f.text(X0 + 2 * P + 40, YMIN + 18, 'root', 11, 'start')
f.text(X0 + P + 70, ymid + 30, 'flank', 11, 'start')
f.text(X0 + P * 0.57, YMAJ + 22, '60°', 11, 'middle', 'bold', fill=RED)
f.text(220, 360, '3/8-16 UNC: pitch 0.0625 in, depth 0.0383 in', 12, 'middle')
f.text(220, 378, 'minor 0.298 in, pitch diameter 0.334 in', 12, 'middle')

# panel 2: tap drill
TX = 610
f.line(500, 60, 500, 400, stroke=MUTED, sw=1)
f.rect(TX - 70, 80, 140, 250, fill='#CFC8C1', stroke=INK, r=2)
f.rect(TX - 34, 80, 68, 250, fill='#FFFFFF', stroke=INK, r=0)
for k in range(9):
    y = 92 + k * 26
    f.poly([(TX - 34, y), (TX - 44, y + 13), (TX - 34, y + 26)], fill='#FFFFFF', stroke=INK, sw=1)
    f.poly([(TX + 34, y), (TX + 44, y + 13), (TX + 34, y + 26)], fill='#FFFFFF', stroke=INK, sw=1)
f.text(TX, 352, 'tap drill = major − pitch', 13, 'middle', 'bold', fill=BLUE)
f.text(TX, 370, '0.375 − 0.0625 = 0.3125 in (5/16)', 12, 'middle')
f.text(TX, 388, 'leaves about 75% thread', 12, 'middle', fill=MUTED)
f.text(360, 424, 'Formulas from the Millwright Level 1 Threaded Fasteners and Locking Devices module.', 11, 'middle', fill=MUTED)
f.save()
