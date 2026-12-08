"""Level 1, E1 two-wattmeter figure. Method from the BC electrical apprenticeship Module 18, Unit 2."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('e1-two-wattmeter', 'Two-wattmeter method of measuring three phase power', 400)
f.text(360, 28, 'Two-wattmeter method', 19, 'middle', 'bold')
ys = {'A': 100, 'B': 190, 'C': 280}
for k, y in ys.items():
    f.text(30, y + 5, k, 16, 'middle', 'bold')
    f.line(45, y, 600, y, stroke=INK, sw=3)
f.rect(600, 80, 90, 220, fill=PANEL, stroke=INK, r=6)
f.text(645, 185, 'balanced', 11, 'middle', 'bold')
f.text(645, 201, '3 phase load', 11, 'middle', 'bold')
for name, y, val, px in [('W1', 100, '4.0 kW', 380), ('W2', 190, '2.0 kW', 500)]:
    f.rect(180, y - 22, 150, 44, fill='#FFFFFF', stroke=INK, r=6)
    f.text(255, y - 4, name, 13, 'middle', 'bold')
    f.text(255, y + 13, 'current coil in line', 9, 'middle', fill=MUTED)
    f.circle(px, y + 45, 22, fill='#FFFFFF')
    f.text(px, y + 50, name, 11, 'middle', 'bold')
    f.line(px, y, px, y + 23, stroke=BLUE, sw=2)
    f.line(px, y + 67, px, 280, stroke=BLUE, sw=2, dash='5 4')
    f.text(px + 30, y + 40, 'potential coil', 10, 'start', fill=BLUE)
    f.text(px + 30, y + 56, 'to line C', 10, 'start', fill=BLUE)
    f.text(255, y - 30, val, 13, 'middle', 'bold', fill=RED)
f.rect(40, 310, 640, 78, fill=TINT, stroke=GOLD, r=4)
f.text(55, 332, 'PT = W1 + W2 = 6.0 kW (example)', 13, 'start', 'bold')
f.text(55, 354, 'tan θ = 1.732 (W1 − W2) / (W1 + W2) = 0.577, θ = 30°, PF = 0.866', 12)
f.text(55, 376, 'PF 100 %: W1 = W2.  PF 50 %: one reads 0.  Below 50 %: reverse one potential coil and subtract.', 11, fill=MUTED)
f.save()
