"""Level 2, F1 figure: mixing outdoor and return air.
OA% = OA flow / total flow x 100 and OA% + RA% = 100% from the SkilledTradesBC formula sheet. The mixed air temperature is the
flow weighted average of the two dry bulb temperatures, a close approximation. All flows and temperatures are illustrative."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level2/figs')
f = Fig('f1-mixed-air', 'Outdoor and return air mixing in an air handler, and the mixed air temperature', 430)
f.text(360, 28, 'Mixing outdoor and return air', 18, 'middle', 'bold')

f.rect(20, 46, 680, 230, fill='#FFFFFF', stroke=LINE, r=4)
f.rect(300, 90, 150, 140, fill='#D9D4CE', stroke=INK, sw=2, r=4)
f.text(375, 150, 'mixing box', 13, 'middle', 'bold')
f.text(375, 170, 'and dampers', 12, 'middle')
f.arrow(60, 120, 296, 120, stroke=BLUE, sw=4)
f.text(60, 108, 'outdoor air 500 L/s at −5°C', 12, 'start', 'bold', fill=BLUE)
f.arrow(60, 200, 296, 200, stroke=RED, sw=4)
f.text(60, 222, 'return air 1500 L/s at 22°C', 12, 'start', 'bold', fill=RED)
f.arrow(454, 160, 680, 160, stroke=GREEN, sw=5)
f.text(560, 148, 'mixed air 2000 L/s', 12, 'middle', 'bold', fill=GREEN)
f.text(560, 182, 'about 15.3°C', 13, 'middle', 'bold', fill=GREEN)

f.rect(20, 290, 680, 130, fill=PANEL, stroke=LINE, r=4)
f.lines(40, 316, ['OA% = 500 ÷ 2000 × 100 = 25%, so RA% = 75%',
                  'Mixed air ≈ 0.25 × (−5) + 0.75 × 22 = 15.25°C',
                  'Measured backwards: OA% = (RA − MA) ÷ (RA − OA) × 100',
                  'All flows and temperatures are illustrative.'], 13, 26)
f.save()
