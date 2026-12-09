"""Level 1, C2 first and third angle projection of a stepped (L shaped) block with the ISO projection
symbol for each. After the Millwright Level 1 Sketching and Drawings module."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('c2-angle', 'First and third angle projection', 400)
f.text(360, 26, 'Third angle and first angle projection', 19, 'middle', 'bold')
S = 26  # px per block unit. Block: width 2 (x), height 1.6 (y), depth 1.2 (z), step at x = -0.2, y = 0.6


def front(cx, cy):
    pts = [(-1, 0), (1, 0), (1, 0.6), (-0.2, 0.6), (-0.2, 1.6), (-1, 1.6)]
    f.poly([(cx + x * S, cy - y * S) for x, y in pts], fill='#FFF8E6', stroke=INK, sw=2)
    f.text(cx, cy + 16, 'FRONT', 10, 'middle', 'bold', fill=BLUE)


def top(cx, cy):
    f.rect(cx - S, cy - 0.6 * S, 2 * S, 1.2 * S, fill='#FFFFFF', stroke=INK, r=0)
    f.line(cx - 0.2 * S, cy - 0.6 * S, cx - 0.2 * S, cy + 0.6 * S, stroke=INK, sw=2)
    f.text(cx, cy - 0.6 * S - 6, 'TOP', 10, 'middle', 'bold')


def right(cx, cy, label='RIGHT'):
    f.rect(cx - 0.6 * S, cy - 1.6 * S, 1.2 * S, 1.6 * S, fill='#FFFFFF', stroke=INK, r=0)
    f.line(cx - 0.6 * S, cy - 0.6 * S, cx + 0.6 * S, cy - 0.6 * S, stroke=INK, sw=2)
    f.text(cx, cy + 16, label, 10, 'middle', 'bold')


def iso(cx, cy, third):
    # truncated cone side view and circles
    side = [(-12, -9), (12, -5), (12, 5), (-12, 9)]
    sx = cx - 18 if third else cx + 18
    ox = cx + 22 if third else cx - 22
    k = -1 if third else 1  # the wide end of the cone always faces the circles
    f.poly([(sx + k * x, cy + y) for x, y in side], fill='#FFFFFF', stroke=INK, sw=1.5)
    f.circle(ox, cy, 9, fill='none', stroke=INK, sw=1.5)
    f.circle(ox, cy, 5, fill='none', stroke=INK, sw=1.5)


# third angle panel
f.text(180, 60, 'Third angle (North America)', 13, 'middle', 'bold')
front(150, 260)
top(150, 140)
right(270, 260)
iso(180, 330, True)
f.text(180, 360, 'circles on the right', 11, 'middle', fill=BLUE)
f.line(360, 60, 360, 370, stroke=MUTED, sw=1)
# first angle panel
f.text(540, 60, 'First angle (Europe)', 13, 'middle', 'bold')
front(580, 200)
top(580, 255)
right(460, 200)
iso(540, 330, False)
f.text(540, 360, 'circles on the left', 11, 'middle', fill=RED)
f.text(360, 394, 'After the Millwright Level 1 Sketching and Drawings module. Same block, same views, different places.', 11, 'middle', fill=MUTED)
f.save()
