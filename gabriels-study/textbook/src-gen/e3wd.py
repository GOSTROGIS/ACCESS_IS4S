"""Level 1, E3 figure: wye and delta stator connections, with the 480 V locked rotor example from
Herman, Industrial Motor Control, chapter 39, and the standard 9 lead wye dual voltage connections."""
from pathlib import Path
import math
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('e3-wye-delta', 'Wye and delta stator connections and a 9 lead dual voltage motor', 560)
f.text(360, 28, 'Wye and delta: line and phase values', 18, 'middle', 'bold')

def winding(x1, y1, x2, y2):
    """A stator winding drawn as a coil of four loops between two points."""
    dx, dy = x2 - x1, y2 - y1
    L = math.hypot(dx, dy); ux, uy = dx / L, dy / L; nx, ny = -uy, ux
    a, b = 0.2, 0.8
    sx, sy = x1 + ux * L * a, y1 + uy * L * a
    d = f'M {x1:.1f} {y1:.1f} L {sx:.1f} {sy:.1f} '
    seg = L * (b - a) / 4
    for i in range(4):
        cx, cy = sx + ux * seg * (i + 0.5), sy + uy * seg * (i + 0.5)
        ex, ey = sx + ux * seg * (i + 1), sy + uy * seg * (i + 1)
        d += f'Q {cx + nx * 14:.1f} {cy + ny * 14:.1f} {ex:.1f} {ey:.1f} '
    d += f'L {x2:.1f} {y2:.1f}'
    f.path(d, stroke=BLUE, sw=2.5, fill='none')

# wye panel
f.rect(20, 46, 330, 290, fill='#FFFFFF', stroke=LINE, r=4)
f.text(185, 70, 'Wye (star)', 15, 'middle', 'bold')
c = (185, 190)
ends = [(185, 100), (100, 255), (270, 255)]
for (x, y), t in zip(ends, ('T1', 'T2', 'T3')):
    winding(x, y, *c)
    f.circle(x, y, 4, fill=INK)
    f.text(x + (0 if x == 185 else (-14 if x < 185 else 14)), y + (-8 if y < 150 else 18), t, 12, 'middle', 'bold')
f.circle(*c, 5, fill=RED)
f.text(c[0] + 10, c[1] + 4, 'T4 T5 T6', 10, 'start', fill=RED)
f.lines(36, 302, ['E line = 480 V, E phase = 480 ÷ 1.732 = 277 V', 'I line = I phase'], 12, 18)

# delta panel
f.rect(370, 46, 330, 290, fill='#FFFFFF', stroke=LINE, r=4)
f.text(535, 70, 'Delta', 15, 'middle', 'bold')
P3 = [(535, 100), (450, 250), (620, 250)]
for i in range(3):
    winding(*P3[i], *P3[(i + 1) % 3])
for (x, y), t in zip(P3, ('T1 T6', 'T2 T4', 'T3 T5')):
    f.circle(x, y, 4, fill=INK)
    f.text(x, y + (-10 if y < 150 else 22), t, 12, 'middle', 'bold')
f.lines(386, 302, ['E phase = E line = 480 V', 'I line = I phase × 1.732'], 12, 18)

# 9 lead table
f.rect(20, 352, 680, 196, fill=PANEL, stroke=LINE, r=4)
f.text(360, 376, 'Standard 9 lead wye dual voltage motor (check the nameplate diagram)', 13, 'middle', 'bold')
rows = [('', 'L1', 'L2', 'L3', 'tie together'),
        ('High voltage (windings in series)', 'T1', 'T2', 'T3', 'T4-T7, T5-T8, T6-T9'),
        ('Low voltage (windings in parallel)', 'T1, T7', 'T2, T8', 'T3, T9', 'T4-T5-T6')]
cols = [40, 330, 410, 490, 570]
for r, row in enumerate(rows):
    y = 410 + r * 40
    for x, cell in zip(cols, row):
        f.text(x, y, cell, 12, 'start', 'bold' if r == 0 or x == 40 else None)
f.text(360, 536, 'T10, T11 and T12 are joined inside the motor to form the second star point.', 11, 'middle', fill=MUTED)
f.save()
