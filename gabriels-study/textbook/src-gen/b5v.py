"""Level 1, B5 vernier caliper readings from the Millwright Level 1 Precision Measuring Tools module:
inch 25 division vernier reading 2.385 in (line 10 aligned) and metric 50 division vernier reading
42.60 mm (line 30 aligned). Both scales are drawn from the real geometry."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('b5-vernier', 'Reading inch and metric vernier calipers', 400)
f.text(360, 26, 'Reading a vernier caliper', 19, 'middle', 'bold')


def scale(y, lo, hi, step, px, major_every, mid_every, label_fn, zero, vstep, vn, vmark_every, aligned, vlab_fn, unit_text):
    # main scale on top, vernier below, px = pixels per unit, x0 maps lo to 40
    X = lambda v: 40 + (v - lo) * px
    f.rect(30, y - 46, 660, 46, fill='#FBF9F7', stroke=INK, r=3)
    n = round((hi - lo) / step)
    for i in range(n + 1):
        v = lo + i * step
        k = round(v / step)
        h = 30 if k % major_every == 0 else (20 if k % mid_every == 0 else 12)
        f.line(X(v), y, X(v), y - h, stroke=INK, sw=1.2)
        if k % major_every == 0:
            f.text(X(v), y - 34, label_fn(v), 13, 'middle', 'bold', fill=BLUE)
        elif k % mid_every == 0:
            f.text(X(v), y - 34, label_fn(v), 10, 'middle', 'bold')
    f.rect(X(zero) - 10, y, vn * vstep * px + 20, 40, fill='#FFF8E6', stroke=INK, r=3)
    for i in range(vn + 1):
        v = zero + i * vstep
        h = 18 if i % vmark_every == 0 else 10
        col = RED if i == aligned else INK
        f.line(X(v), y, X(v), y + h, stroke=col, sw=2.2 if i == aligned else 1.2)
        if i % vmark_every == 0:
            f.text(X(v), y + 32, vlab_fn(i), 9, 'middle', 'bold', fill=col)
    f.text(360, y + 58, unit_text, 13, 'middle', 'bold', fill=BLUE)


# inch: 2.0 to 3.4 in, 0.025 steps, 440 px per inch
scale(120, 1.95, 3.425, 0.025, 440, 40, 4, lambda v: (str(round(v)) + ' in') if abs(v - round(v)) < 1e-9 else str(round(v * 10) % 10),
      2.385, 0.024, 25, 5, 10, lambda i: str(i), 'inch: 2.375 + 10 x 0.001 = 2.385 in')
# metric: 38 to 92 mm, 1 mm steps, 12 px per mm
scale(285, 38, 92, 1, 11.6, 10, 5, lambda v: str(int(v)), 42.6, 0.98, 50, 10, 30, lambda i: str(i), 'metric: 42 + 30 x 0.02 = 42.60 mm')
f.text(360, 394, 'After the Millwright Level 1 Precision Measuring Tools module. The line that matches is red.', 11, 'middle', fill=MUTED)
f.save()
