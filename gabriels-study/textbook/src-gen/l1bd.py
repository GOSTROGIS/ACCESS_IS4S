"""Level 1, L1 figure: belt drive speed ratio and sheave alignment.
D1 N1 = D2 N2 and belt speed from 4th Class Power Engineering, Part A Book 1, chapter 17. Drive sizes are illustrative."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')
f = Fig('l1-belt-drive', 'Belt drive speed ratio and checking sheave alignment', 470)
f.text(360, 28, 'Belt drives: speed ratio and alignment', 18, 'middle', 'bold')

# side view of the drive
f.rect(20, 46, 680, 200, fill='#FFFFFF', stroke=LINE, r=4)
m, b = (150, 150), (480, 150)
rm, rb = 34, 76
f.line(m[0], m[1] - rm, b[0], b[1] - rb, stroke=INK, sw=4)
f.line(m[0], m[1] + rm, b[0], b[1] + rb, stroke=INK, sw=4)
f.circle(*m, rm, fill='#D9D4CE', stroke=INK, sw=2)
f.circle(*b, rb, fill='#D9D4CE', stroke=INK, sw=2)
f.circle(*m, 6, fill=INK); f.circle(*b, 8, fill=INK)
f.text(m[0], m[1] + 70, 'motor pulley D1 = 100 mm', 12, 'middle', 'bold')
f.text(m[0], m[1] + 86, 'N1 = 1725 r/min', 12, 'middle', fill=BLUE)
f.text(b[0] + 95, b[1] - 10, 'blower pulley', 12, 'start', 'bold')
f.text(b[0] + 95, b[1] + 6, 'D2 = 225 mm', 12, 'start', 'bold')
f.text(b[0] + 95, b[1] + 22, 'N2 = ?', 12, 'start', fill=RED)
f.text(40, 76, 'D1 × N1 = D2 × N2', 15, 'start', 'bold', fill=BLUE)

# alignment, top view
f.rect(20, 260, 680, 196, fill=PANEL, stroke=LINE, r=4)
f.text(360, 282, 'Top view with a straightedge across both sheave faces', 13, 'middle', 'bold')
def topview(x0, title, dx, ang, col, note):
    f.text(x0 + 100, 306, title, 12, 'middle', 'bold', fill=col)
    f.rect(x0 + 40, 330 + dx, 16, 40, fill='#D9D4CE', stroke=INK, sw=1.5)
    f.path(f'M {x0 + 140} {330} L {x0 + 160} {330 + ang} L {x0 + 160} {410 + ang} L {x0 + 140} {410} Z', stroke=INK, sw=1.5, fill='#D9D4CE')
    f.line(x0 + 20, 330, x0 + 190, 330, stroke=col, sw=2.5)
    f.text(x0 + 100, 440, note, 11, 'middle', fill=MUTED)
topview(30, 'Aligned', 0, 0, GREEN, 'straightedge touches both faces')
topview(260, 'Offset', 10, 0, RED, 'gap at the motor sheave')
topview(490, 'Angular', 0, 14, RED, 'gap at one edge only')
f.save()
