"""Level 1, B7 hitch ratings and the tape measure method. After the Millwright Level 1 Rigging
Procedures module (Alberta Advanced Education). Ratings are the usual table multipliers the module gives."""
from pathlib import Path
import math
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('b7-hitches', 'Hitch ratings and the tape measure method', 470)
f.text(360, 26, 'Hitches and leg tension', 19, 'middle', 'bold')

HOOKY = 70


def hook(x):
    f.circle(x, HOOKY, 7, fill='#FFFFFF', stroke=INK, sw=2.5)


def label(x, name, rating, col):
    f.text(x, 250, name, 13, 'middle', 'bold')
    f.text(x, 270, rating, 13, 'middle', 'bold', fill=col)


# vertical
x = 70
hook(x); f.line(x, HOOKY + 7, x, 180, stroke=BLUE, sw=4); f.rect(x - 30, 180, 60, 40, fill=LINE, stroke=INK, r=3)
label(x, 'vertical', '1 x', INK)
# choker
x = 190
hook(x); f.line(x, HOOKY + 7, x + 6, 182, stroke=BLUE, sw=4)
f.circle(x, 200, 22, fill=LINE, stroke=INK, sw=2)
f.poly([(x + 6, 182), (x + 24, 196), (x + 14, 218), (x - 12, 220), (x - 22, 200), (x - 8, 180), (x + 6, 182)], fill='none', stroke=BLUE, sw=4)
label(x, 'choker', 'about 3/4 x', RED)
# basket, legs vertical
x = 310
hook(x)
f.line(x - 4, HOOKY + 6, x - 24, 120, stroke=BLUE, sw=4); f.line(x + 4, HOOKY + 6, x + 24, 120, stroke=BLUE, sw=4)
f.line(x - 24, 120, x - 24, 200, stroke=BLUE, sw=4); f.line(x + 24, 120, x + 24, 200, stroke=BLUE, sw=4)
f.circle(x, 200, 24, fill=LINE, stroke=INK, sw=2)
f.poly([(x - 24, 200), (x - 17, 217), (x, 224), (x + 17, 217), (x + 24, 200)], fill='none', stroke=BLUE, sw=4)
label(x, 'basket', '2 x, legs vertical', '#1D5E2C')
f.text(x, 288, 'wire rope: load 20 x rope dia.', 11, 'middle', fill=MUTED)
# bridle at 60 degrees
x = 445
hook(x)
f.line(x, HOOKY + 7, x - 45, 180, stroke=BLUE, sw=4); f.line(x, HOOKY + 7, x + 45, 180, stroke=BLUE, sw=4)
f.rect(x - 55, 180, 110, 40, fill=LINE, stroke=INK, r=3)
label(x, 'two leg bridle', 'depends on angle', '#BF8D00')
f.text(x, 288, 'flatter legs, more tension', 11, 'middle', fill=MUTED)

# tape measure method
X, Y = 565, 60
f.line(X + 70, Y, X + 70, Y + 135, stroke=MUTED, sw=1.5)
f.line(X + 70, Y, X + 10, Y + 135, stroke=BLUE, sw=4)
f.line(X + 70, Y, X + 130, Y + 135, stroke=BLUE, sw=4)
f.circle(X + 70, Y, 7, fill='#FFFFFF', stroke=INK, sw=2.5)
f.rect(X, Y + 135, 140, 28, fill=LINE, stroke=INK, r=3)
f.text(X + 32, Y + 75, 'L', 16, 'end', 'bold', fill=BLUE)
f.text(X + 76, Y + 90, 'V', 16, 'start', 'bold', fill=MUTED)
f.text(X + 70, Y + 154, 'W', 14, 'middle', 'bold')
f.text(X + 70, 252, 'T = (W / N) x (L / V)', 14, 'middle', 'bold', fill=BLUE)
f.text(X + 70, 270, 'L = leg length, V = height', 11, 'middle', fill=MUTED)
f.text(X + 70, 286, 'N = 2 (use 2 on a 4 leg bridle)', 11, 'middle', fill=MUTED)

f.rect(40, 320, 640, 120, fill='#FFF8E6', stroke='#BF8D00', r=6)
f.text(60, 348, 'Worked example 4', 14, 'start', 'bold')
f.text(60, 372, 'W = 6,600 lb, N = 2, L = 14 ft, V = 9 ft', 13, 'start')
f.text(60, 394, 'T = 6600 / 2 x 14 / 9 = 5,133 lb (2.57 tons) per leg', 13, 'start', 'bold', fill=BLUE)
f.text(60, 416, 'Rule of thumb 8D squared gives D = 0.566 in. Round up: 5/8 in, not 9/16 in.', 13, 'start', 'bold', fill=RED)
f.text(360, 462, 'Ratings are typical table multipliers. The tag on each sling gives its actual rated load for each hitch.', 11, 'middle', fill=MUTED)
f.save()
