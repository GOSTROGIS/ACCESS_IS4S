"""Level 1, E2 figure: predicting readings and finding a high resistance contact with a voltmeter.
The 240 V, 20 A load and the 6 V reading are illustrative values."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('e2-voltage-drop', 'A voltmeter across a closed contact finds a high resistance connection', 360)
f.text(360, 28, 'Reading across a closed contact under load', 18, 'middle', 'bold')

Y = 150
f.line(60, Y, 230, Y, sw=2.5)
f.text(52, Y + 5, 'L1', 14, 'end', 'bold')
# contactor contact M
f.line(230, Y, 250, Y, sw=2.5)
f.line(250, Y - 18, 250, Y + 18, sw=3)
f.line(280, Y - 18, 280, Y + 18, sw=3)
f.line(280, Y, 300, Y, sw=2.5)
f.text(265, Y - 26, 'M contact, coil energized', 12, 'middle', 'bold')
f.line(300, Y, 440, Y, sw=2.5)
# heater load as a zigzag resistor
zz = 'M 440 %d ' % Y + ' '.join(f'L {450 + i * 12} {Y + (-12 if i % 2 == 0 else 12)}' for i in range(10)) + f' L 570 {Y} L 590 {Y}'
f.path(zz, stroke=INK, sw=2.5, fill='none')
f.text(515, Y - 26, 'heater, 20 A', 12, 'middle', 'bold')
f.line(590, Y, 660, Y, sw=2.5)
f.text(668, Y + 5, 'L2', 14, 'start', 'bold')
f.text(360, Y - 70, '240 V supply between L1 and L2', 12, 'middle', fill=MUTED)

def meter(cx, cy, reading, col):
    f.circle(cx, cy, 26, fill='#FFFFFF', stroke=col, sw=2.5)
    f.text(cx, cy - 3, 'V', 14, 'middle', 'bold', fill=col)
    f.text(cx, cy + 14, reading, 11, 'middle', 'bold', fill=col)

meter(265, 270, '6 V', RED)
f.line(250, Y + 18, 245, 248, stroke=RED, sw=1.5, dash='4 3')
f.line(280, Y + 18, 285, 248, stroke=RED, sw=1.5, dash='4 3')
meter(515, 270, '234 V', BLUE)
f.line(440, Y, 495, 252, stroke=BLUE, sw=1.5, dash='4 3')
f.line(590, Y, 535, 252, stroke=BLUE, sw=1.5, dash='4 3')

f.text(265, 318, 'expected about 0 V', 12, 'middle', fill=MUTED)
f.text(265, 334, 'R = 6 ÷ 20 = 0.3 Ω, heat = 6 × 20 = 120 W', 12, 'middle', 'bold', fill=RED)
f.text(515, 318, 'load gets 240 − 6 = 234 V', 12, 'middle', fill=MUTED)
f.text(360, 354, 'Values are illustrative. Measure with the circuit running, using meter leads rated for the voltage.', 11, 'middle', fill=MUTED)
f.save()
