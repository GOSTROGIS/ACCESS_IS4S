"""Level 1, H1 tube bending figure. Content from the Swagelok Hand Tube Bender Manual (TRADES Mechanical folder)."""
from pathlib import Path
import math
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')
COP = '#B06A3E'

f = Fig('h1-tube-bending', 'Tube bend layout: measure-bend method, offset bend and gain', 600)
f.text(360, 28, 'Laying out tube bends', 19, 'middle', 'bold')

# ---------------------------------------------------------------- 1 measure-bend
f.rect(20, 44, 680, 180, fill='#FFFFFF', stroke=LINE, r=4)
f.text(36, 66, '1  Measure-bend method: every length runs to a vertex', 13, 'start', 'bold')
# tube: start (70,190) to vertex1 (300,190), up to vertex2 (300, 100)... use 90 then 45
r = 26
x0, y0, vx, vy = 70, 190, 300, 190
f.path(f'M {x0} {y0} L {vx - r} {y0} Q {vx} {y0} {vx} {y0 - r} L {vx} {128 + 10}', stroke=COP, sw=7)
# after second vertex (300,120) a 45 deg bend to the right
v2x, v2y = 300, 128
d = 16
f.path(f'M {v2x} {v2y + 10} Q {v2x} {v2y} {v2x + 8} {v2y - 8} L {v2x + 44} {v2y - 44 + 2}', stroke=COP, sw=7)
for (a, b, c, e) in ((vx - 60, y0, vx, y0), (vx, y0, vx, y0 - 60), (v2x, v2y + 40, v2x, v2y), (v2x, v2y, v2x + 34, v2y - 34)):
    f.line(a, b, c, e, stroke=INK, sw=1, dash='4 3')
f.circle(vx, y0, 4, fill=RED, stroke=RED)
f.circle(v2x, v2y, 4, fill=RED, stroke=RED)
f.text(vx + 10, y0 + 18, 'vertex of the 90°', 11, 'start', 'bold', fill=RED)
f.text(v2x - 10, v2y - 6, 'vertex of the 45°', 11, 'end', 'bold', fill=RED)
f.line(x0, y0 - 14, x0, y0 + 14, stroke=BLUE, sw=3)
f.text(x0, y0 + 30, 'reference mark', 11, 'middle', 'bold', fill=BLUE)
f.line(x0, 210, vx, 210, stroke=MUTED, sw=1, arrow=True)
f.text((x0 + vx) / 2, 205, '4 in. to the first vertex', 11, 'middle', fill=MUTED)
f.line(vx + 70, y0, vx + 70, v2y, stroke=MUTED, sw=1, arrow=True)
f.text(vx + 78, (y0 + v2y) / 2 - 10, '4 in. from vertex', 11, 'start', fill=MUTED)
f.text(vx + 78, (y0 + v2y) / 2 + 5, 'to vertex (example)', 11, 'start', fill=MUTED)
f.lines(480, 92, ['Mark all the way around the tube.', 'Measure each new bend from the', 'vertex of the last one.', 'Put a directional mark on the heel', 'before a bend that turns the run.'], 11)

# ---------------------------------------------------------------- 2 offset
f.rect(20, 234, 680, 170, fill='#FFFFFF', stroke=LINE, r=4)
f.text(36, 256, '2  Offset bend: L = O × A', 13, 'start', 'bold')
ya, yb = 370, 300
ax, bx = 140, 140 + (ya - yb)  # 45 deg slant
f.rect(bx + 40, yb + 18, 90, ya - yb - 6, fill=PANEL, stroke=MUTED, r=3, dash='4 3')
f.text(bx + 85, (ya + yb) / 2 + 12, 'obstacle', 11, 'middle', fill=MUTED)
f.path(f'M 50 {ya} L {ax - 10} {ya} Q {ax} {ya} {ax + 7} {ya - 7} L {bx - 7} {yb + 7} Q {bx} {yb} {bx + 10} {yb} L 330 {yb}', stroke=COP, sw=7)
f.line(ax, ya + 16, ax, yb - 10, stroke=INK, sw=1, dash='4 3')
f.line(bx, ya + 16, bx, yb - 10, stroke=INK, sw=1, dash='4 3')
f.line(ax - 30, ya, ax - 30, yb, stroke=BLUE, sw=1.5, arrow=True)
f.text(ax - 36, (ya + yb) / 2 + 4, 'O', 14, 'end', 'bold', fill=BLUE)
f.line(ax + 4, ya + 4, bx + 4, yb + 4, stroke=RED, sw=1.5, dash='2 3')
f.text((ax + bx) / 2 - 12, (ya + yb) / 2 - 8, 'L', 14, 'end', 'bold', fill=RED)
f.text(ax + 22, ya - 4, '45°', 11, 'start', fill=MUTED)
f.lines(370, 286, ['O = how far the run must move.', 'A = the allowance for the angle:', '22½°: 2.613,  30°: 2.000,', '45°: 1.414,  60°: 1.154', 'L = distance between the bend marks.', 'Example: 6.75 × 1.414 = 9.54 in.'], 12)

# ---------------------------------------------------------------- 3 gain
f.rect(20, 414, 680, 176, fill='#FFFFFF', stroke=LINE, r=4)
f.text(36, 436, '3  Gain: a radiused bend is shorter than a sharp corner', 13, 'start', 'bold')
s = 100  # 1 in = 100 px
cx, cy = 90, 560
f.path(f'M {cx} {cy - s} L {cx + s} {cy - s} L {cx + s} {cy}', stroke=MUTED, sw=3, dash='6 4')
f.text(cx + s + 8, cy - s + 4, 'sharp corner: 1 + 1 = 2 in.', 11, 'start', 'bold', fill=MUTED)
f.path(f'M {cx} {cy - s} A {s} {s} 0 0 1 {cx + s} {cy}', stroke=COP, sw=7)
f.line(cx, cy, cx, cy - s, stroke=INK, sw=1, dash='3 3')
f.text(cx - 6, cy - s / 2, 'R = 1 in.', 11, 'end')
f.text(cx + s + 8, cy - 40, 'radiused bend, a quarter circle:', 11, 'start', 'bold', fill=COP)
f.text(cx + s + 8, cy - 24, '2π × 1 ÷ 4 = 1.57 in.', 11, 'start', fill=COP)
f.rect(400, 470, 290, 96, fill=TINT, stroke=GOLD, r=4)
f.lines(412, 494, ['Gain = 2 − 1.57 = 0.43 in. for this bend.', 'Measuring to vertices counts the sharp', 'corner, so take the gain off for each bend', 'or the finished piece comes out long.'], 12)
f.save()
