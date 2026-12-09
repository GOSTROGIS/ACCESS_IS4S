"""Level 1, F2 operating temperature figure. Content from Power Engineering 4th Class, Part B, Book 4, chapter 118.
The values are that text's air cooled walk-in cooler example, given by temperature only."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('f2-operating-temps', 'Evaporator and condenser temperature differences for an air cooled walk-in cooler', 460)
f.text(360, 28, 'Why the refrigerant runs colder and hotter', 19, 'middle', 'bold')
# temperature axis, -10 to 45 C, 7 px per K
Y = lambda t: 410 - (t + 10) * 6.5
ax = 330
f.line(ax, Y(-10), ax, Y(45), sw=3)
for t in range(-10, 50, 10):
    f.line(ax - 6, Y(t), ax + 6, Y(t), sw=2)
    f.text(ax - 12, Y(t) + 4, f'{t} °C', 11, 'end', fill=MUTED)


def mark(t, txt, col, side):
    f.circle(ax, Y(t), 6, fill=col, stroke=col)
    if side == 'r':
        f.line(ax + 8, Y(t), ax + 40, Y(t), stroke=col, sw=2)
        f.text(ax + 46, Y(t) + 4, txt, 13, 'start', 'bold', fill=col)
    else:
        f.line(ax - 70, Y(t), ax - 8, Y(t), stroke=col, sw=2)
        f.text(ax - 76, Y(t) + 4, txt, 13, 'end', 'bold', fill=col)


mark(40, 'condensing 40 °C', RED, 'r')
mark(24, 'outdoor air 24 °C', '#BF8D00', 'r')
mark(2, 'box 2 °C', BLUE, 'r')
mark(-6, 'evaporating −6 °C', BLUE, 'r')


def bracket(t1, t2, txt, col):
    x = ax + 230
    f.path(f'M {x - 8} {Y(t1)} L {x} {Y(t1)} L {x} {Y(t2)} L {x - 8} {Y(t2)}', stroke=col, sw=2)
    f.text(x + 10, (Y(t1) + Y(t2)) / 2 + 5, txt, 14, 'start', 'bold', fill=col)


bracket(40, 24, '16 K', RED)
bracket(2, -6, '8 K', BLUE)
f.rect(20, 60, 210, 150, fill=TINT, stroke=GOLD, r=6)
f.lines(34, 84, ['High side', 'The refrigerant must', 'condense hotter than', 'the air that cools it.', 'Dirty coil or failed fan:', 'gap and head pressure rise.'], 12)
f.rect(20, 240, 210, 150, fill='#FFFFFF', stroke=BLUE, r=6)
f.lines(34, 264, ['Low side', 'The refrigerant must', 'boil colder than the box.', 'Rule: 5 to 10 K below', 'the cooled medium.', 'Iced coil: gap grows.'], 12)
f.text(360, 448, 'Example values from the walk-in cooler in Power Engineering 4th Class. Use the manufacturer\'s data for a real unit.', 11, 'middle', fill=MUTED)
f.save()
