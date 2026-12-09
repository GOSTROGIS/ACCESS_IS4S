"""Level 1, B7 wire rope anatomy, measuring diameter and rope lay. After the Millwright Level 1
Rigging Procedures module (Alberta Advanced Education). Drawn as a 6 x 7 rope on an IWRC for clarity."""
from pathlib import Path
import math
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('b7-wire-rope', 'Wire rope parts, measuring its diameter, and one rope lay', 500)
f.text(360, 26, 'Wire rope: parts, size and lay', 19, 'middle', 'bold')


def strand(cx, cy, r, fill, stroke=INK):
    """seven wires: one centre wire and six around it, strand radius r"""
    wr = r / 3
    f.circle(cx, cy, wr, fill=fill, stroke=stroke, sw=0.8)
    for k in range(6):
        a = k * math.pi / 3
        f.circle(cx + 2 * wr * math.cos(a), cy + 2 * wr * math.sin(a), wr, fill=fill, stroke=stroke, sw=0.8)


def rope(cx, cy, R, core_fill='#CFC8C1', outer='#E5E0DA'):
    sr = R / 3
    strand(cx, cy, sr * 0.95, core_fill)               # core strand of the IWRC
    for k in range(6):                                  # IWRC outer strands
        a = k * math.pi / 3 + math.pi / 6
        strand(cx + 1.9 * sr * 0.55 * math.cos(a) * 1.05, cy + 1.9 * sr * 0.55 * math.sin(a) * 1.05, sr * 0.45, core_fill)
    for k in range(6):                                  # main strands
        a = k * math.pi / 3
        strand(cx + 2 * sr * math.cos(a), cy + 2 * sr * math.sin(a), sr, outer)


# panel 1: parts
cx, cy, R = 150, 190, 96
rope(cx, cy, R)
f.text(150, 330, '6 x 7 rope on an IWRC', 13, 'middle', 'bold')
f.line(cx + 2 * R / 3 + R / 9 * 2, cy, 290, cy - 90, stroke=BLUE, sw=1.2)
f.text(294, cy - 92, 'wire', 13, 'start', 'bold', fill=BLUE)
f.line(cx - 2 * R / 3 * 0.5, cy - 2 * R / 3 * 0.87, 70, 70, stroke=BLUE, sw=1.2)
f.text(66, 66, 'strand', 13, 'end', 'bold', fill=BLUE)
f.line(cx, cy, 300, 300, stroke=RED, sw=1.2)
f.text(304, 306, 'core (IWRC)', 13, 'start', 'bold', fill=RED)

# panel 2: measuring
for i, (ok, x) in enumerate(((True, 400), (False, 560))):
    rr = 52
    for k in range(6):
        a = k * math.pi / 3 + (math.pi / 2 if ok else 0)
        f.circle(x + rr * 0.62 * math.cos(a), 150 + rr * 0.62 * math.sin(a), rr * 0.38, fill='#E5E0DA', stroke=INK, sw=1)
    col = BLUE if ok else RED
    if ok:
        y1, y2 = 150 - rr, 150 + rr
    else:
        h = rr * (0.62 * math.sin(math.pi / 3) + 0.38)
        y1, y2 = 150 - h, 150 + h
    for y in (y1, y2):
        f.line(x - 70, y, x + 70, y, stroke=col, sw=2.5)
    f.line(x + 62, y1 + 4, x + 62, y2 - 4, stroke=col, sw=1.2)
    f.text(x, 236, 'across the crowns' if ok else 'across the flats', 13, 'middle', 'bold', fill=col)
    f.text(x, 254, 'correct' if ok else 'reads small, wrong', 12, 'middle', fill=col)
f.text(480, 284, 'Measure at three places on a six strand rope.', 12, 'middle', fill=MUTED)

# panel 3: one rope lay, side view
X0, X1, Y = 60, 690, 430
f.line(X0, Y - 26, X1, Y - 26, stroke=INK, sw=1)
f.line(X0, Y + 26, X1, Y + 26, stroke=INK, sw=1)
LAY = 260
for k in range(6):
    pts = []
    for i in range(0, 121):
        x = X0 + (X1 - X0) * i / 120
        ph = 2 * math.pi * (x - X0) / LAY + k * math.pi / 3
        if math.cos(ph) > 0:
            pts.append((x, Y + 26 * math.sin(ph)))
        else:
            if len(pts) > 1:
                f.poly(pts, fill='none', stroke=BLUE if k == 0 else MUTED, sw=6)
            pts = []
    if len(pts) > 1:
        f.poly(pts, fill='none', stroke=BLUE if k == 0 else MUTED, sw=6)
xa = X0 + 200
f.line(xa, Y - 42, xa + LAY, Y - 42, stroke=BLUE, sw=2)
for x in (xa, xa + LAY):
    f.line(x, Y - 50, x, Y - 34, stroke=BLUE, sw=2)
f.text(xa + LAY / 2, Y - 50, 'one rope lay: the blue strand makes one full turn', 13, 'middle', 'bold', fill=BLUE)
f.text(360, 490, 'Replace a running rope with 6 broken wires in one lay, or 3 in one strand in one lay.', 12, 'middle', fill=MUTED)
f.save()
