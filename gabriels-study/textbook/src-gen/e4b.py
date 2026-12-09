"""Level 1, E4 timing relay figure. Content from Herman, Industrial Motor Control, 7th ed., chapter 7."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('e4-timing-relays', 'On-delay and off-delay timing relays: contact symbols and timing charts', 470)
f.text(360, 28, 'Timing relays: which edge is delayed?', 19, 'middle', 'bold')


def timed_no(x, y, kind):
    """NEMA normally open timed contact. kind 'on' draws the fork, 'off' the arrowhead."""
    f.circle(x, y, 4, fill='#FFFFFF')
    f.circle(x + 44, y, 4, fill='#FFFFFF')
    f.line(x - 30, y, x - 4, y)
    f.line(x + 48, y, x + 74, y)
    f.line(x + 3, y + 3, x + 42, y + 13, sw=2.5)
    f.line(x + 22, y + 8, x + 22, y + 36)
    if kind == 'on':
        f.line(x + 22, y + 36, x + 13, y + 48)
        f.line(x + 22, y + 36, x + 31, y + 48)
    else:
        f.line(x + 22, y + 36, x + 22, y + 48)
        f.line(x + 15, y + 40, x + 22, y + 49)
        f.line(x + 29, y + 40, x + 22, y + 49)


def chart(x0, y0, on_t, off_t, c_on, c_off, colour):
    """Coil and contact traces on a 0 to 30 s axis, 8 px per second."""
    k = 8
    X = lambda t: x0 + t * k
    for lab, yb, a, b, col in (('coil', y0, on_t, off_t, INK), ('contact', y0 + 70, c_on, c_off, colour)):
        f.text(x0 - 10, yb - 8, lab, 12, 'end', 'bold', fill=col)
        f.text(x0 - 10, yb + 7, 'off', 10, 'end', fill=MUTED)
        f.text(x0 - 10, yb - 25, 'on', 10, 'end', fill=MUTED)
        f.line(X(0), yb, X(30), yb, stroke=LINE, sw=1)
        f.path(f'M {X(0)} {yb} L {X(a)} {yb} L {X(a)} {yb - 30} L {X(b)} {yb - 30} L {X(b)} {yb} L {X(30)} {yb}', stroke=col, sw=3)
    for t in (0, 10, 20, 30):
        f.text(X(t), y0 + 92, f'{t} s', 10, 'middle', fill=MUTED)
    return X


panels = [
    ('On-delay (DOE)', 'on', 4, 18, 14, 18, 'delay on energize'),
    ('Off-delay (DODE)', 'off', 4, 18, 4, 28, 'delay on de-energize'),
]
for i, (title, kind, a, b, ca, cb, sub) in enumerate(panels):
    x = 20 + i * 350
    f.rect(x, 46, 330, 398, fill='#FFFFFF', stroke=LINE, r=4)
    f.text(x + 165, 72, title, 15, 'middle', 'bold')
    f.text(x + 165, 90, sub, 12, 'middle', fill=MUTED)
    timed_no(x + 130, 120, kind)
    f.text(x + 152, 192, 'NOTC' if kind == 'on' else 'NOTO', 13, 'middle', 'bold', fill=BLUE)
    f.text(x + 152, 208, 'normally open, time closing' if kind == 'on' else 'normally open, time opening', 11, 'middle', fill=MUTED)
    X = chart(x + 68, 268, a, b, ca, cb, BLUE)
    col = RED
    if kind == 'on':
        f.line(X(a), 236, X(ca), 236, stroke=col, sw=2, arrow=True)
        f.text((X(a) + X(ca)) / 2, 230, '10 s delay', 11, 'middle', 'bold', fill=col)
    else:
        f.line(X(b), 306, X(cb), 306, stroke=col, sw=2, arrow=True)
        f.text((X(b) + X(cb)) / 2, 300, '10 s delay', 11, 'middle', 'bold', fill=col)
    f.rect(x + 12, 376, 306, 58, fill=TINT, stroke=GOLD, r=4)
    if kind == 'on':
        f.lines(x + 24, 396, ['Coil on: contact waits, then closes.', 'Coil off: contact opens at once.'], 12)
    else:
        f.lines(x + 24, 396, ['Coil on: contact closes at once.', 'Coil off: contact waits, then opens.'], 12)
f.text(360, 462, 'Example setting 10 s. Real timers are set on their dial or display, from the maker\'s instructions.', 11, 'middle', fill=MUTED)
f.save()
