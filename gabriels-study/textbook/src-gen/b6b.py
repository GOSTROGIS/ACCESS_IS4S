"""Level 1, B6 ladder grades chart. Load ratings from CSA Z11-18 as published by CCOHS
(Ladders - Step fact sheet). The 105 kg load is the illustrative worked example 2."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

GRADES = [('1AA', 'Special duty', 170), ('1A', 'Extra heavy duty', 136), ('1', 'Heavy duty', 113),
          ('2', 'Medium duty', 102), ('3', 'Light duty', 91)]
LOAD = 105
X0, SC = 230, 2.6   # px per kg

f = Fig('b6-ladder-grades', 'CSA Z11-18 ladder grades against a 105 kg load', 440)
f.text(360, 28, 'Ladder grades: does the rating cover the load?', 19, 'middle', 'bold')
for kg in range(0, 181, 20):
    x = X0 + kg * SC
    f.line(x, 78, x, 345, stroke=LINE, sw=1)
    f.text(x, 362, str(kg), 11, 'middle', fill=MUTED)
f.text(X0 + 90 * SC, 380, 'load rating, kg', 12, 'middle', fill=MUTED)
for i, (g, duty, kg) in enumerate(GRADES):
    y = 80 + i * 52
    ok = kg >= LOAD
    col = BLUE if ok else RED
    f.text(30, y + 22, 'Grade ' + g, 15, 'start', 'bold', fill=col)
    f.text(30, y + 38, duty, 11, 'start', fill=MUTED)
    f.rect(X0, y + 6, kg * SC, 30, fill=col, stroke=col, r=3)
    f.text(X0 + 12, y + 27, f'{kg} kg', 13, 'start', 'bold', fill='#FFFFFF')
xl = X0 + LOAD * SC
f.line(xl, 70, xl, 350, stroke=INK, sw=2.5)
f.text(xl + 6, 52, 'load 105 kg', 13, 'start', 'bold')
f.text(xl + 6, 67, 'person 92 + PPE 4 + tools 9', 11, 'start', fill=MUTED)
f.rect(30, 398, 14, 14, fill=BLUE, stroke=BLUE, r=2)
f.text(52, 410, 'carries the load', 12, 'start')
f.rect(200, 398, 14, 14, fill=RED, stroke=RED, r=2)
f.text(222, 410, 'too light for this load', 12, 'start')
f.text(360, 432, 'Ratings from CSA Z11-18 (via CCOHS). The 105 kg load is an illustrative example.', 11, 'middle', fill=MUTED)
f.save()
