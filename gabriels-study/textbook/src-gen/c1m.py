"""Level 1, C1 moments: a 3 m simply supported beam with point loads of 400 N at 0.75 m, 200 N at 1.5 m and
120 N at 2.5 m from the left support. Moments about R1 give R2 = 300 N, and R1 = 720 - 300 = 420 N.
After PE 4th Class Part A Book 1 ch 10, example 7. Load values illustrative."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('c1-beam', 'Reactions of a simply supported beam', 510)
f.text(360, 28, 'Reactions of a simply supported beam', 19, 'middle', 'bold')

X0, PX, Y = 100, 180, 170          # left support, pixels per metre, beam top


def x(m):
    return X0 + m * PX


# beam
f.rect(x(0) - 14, Y, 3 * PX + 28, 16, fill='#CFC8C1', stroke=INK, r=2)
# supports
for m in (0, 3):
    f.poly([(x(m), Y + 16), (x(m) - 20, Y + 50), (x(m) + 20, Y + 50)], fill='#FFFFFF', stroke=INK, sw=2)
    f.line(x(m) - 30, Y + 52, x(m) + 30, Y + 52, stroke=INK, sw=2)

# loads, arrow length 0.2 px per newton
for m, n in ((0.75, 400), (1.5, 200), (2.5, 120)):
    L = n * 0.2
    f.arrow(x(m), Y - 8 - L, x(m), Y - 4, stroke=RED, sw=4)
    f.text(x(m), Y - 16 - L, f'{n} N', 14, 'middle', 'bold', fill=RED)

# reactions, same scale
for m, n, lab in ((0, 420, 'R1'), (3, 300, 'R2')):
    L = n * 0.2
    f.arrow(x(m), Y + 60 + L, x(m), Y + 58, stroke=BLUE, sw=4)
    f.text(x(m), Y + 80 + L, f'{lab} = {n} N', 14, 'middle', 'bold', fill=BLUE)

# dimensions measured from R1
for i, m in enumerate((0.75, 1.5, 2.5, 3.0)):
    yy = Y + 196 + i * 22
    f.line(x(0), yy, x(m), yy, stroke=MUTED, sw=1.5)
    f.line(x(m), yy - 6, x(m), yy + 6, stroke=MUTED, sw=1.5)
    f.text(x(m) + 8, yy + 5, f'{m:g} m', 12, 'start', fill=MUTED)
f.line(x(0), Y + 188, x(0), Y + 268, stroke=MUTED, sw=1.5)

f.text(360, 472, 'Moments about R1:  400 × 0.75 + 200 × 1.5 + 120 × 2.5 = R2 × 3, so R2 = 900 ÷ 3 = 300 N', 13, 'middle')
f.text(360, 494, 'Up equals down:  R1 = 400 + 200 + 120 − 300 = 420 N', 13, 'middle')
f.save()
