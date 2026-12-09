"""Level 2, H2 figure: correcting a standing nitrogen pressure test for temperature.
P2 = P1 x T2 / T1 with absolute pressure and kelvin (Gay-Lussac's law, Level 1 C1). Test pressures and temperatures are illustrative.
The test pressure itself is set by B52, the equipment and the job, not by this example."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level2/figs')
f = Fig('h2-pressure-test-temp', 'Correcting a nitrogen standing pressure test for the change in pipe temperature', 430)
f.text(360, 28, 'Did the test hold, or did the sun fool the gauge?', 18, 'middle', 'bold')

def dial(cx, cy, title, temp, reading, col):
    f.circle(cx, cy, 70, fill='#FFFFFF', stroke=INK, sw=3)
    f.text(cx, cy - 86, title, 13, 'middle', 'bold')
    f.text(cx, cy + 6, reading, 18, 'middle', 'bold', fill=col)
    f.text(cx, cy + 26, 'kPa gauge', 11, 'middle', fill=MUTED)
    f.text(cx, cy + 96, temp, 12, 'middle', 'bold', fill=BLUE)

f.rect(20, 46, 680, 230, fill='#FFFFFF', stroke=LINE, r=4)
dial(130, 160, 'Morning: test set', 'pipe at 10°C', '1500', INK)
dial(360, 160, 'Afternoon: expected', 'pipe at 25°C', '1585', GREEN)
dial(590, 160, 'Afternoon: gauge reads', 'pipe at 25°C', '1520', RED)
f.arrow(205, 160, 285, 160, stroke=MUTED, sw=2)
f.text(470, 160, 'vs', 14, 'middle', 'bold', fill=MUTED)

f.rect(20, 290, 680, 130, fill=PANEL, stroke=LINE, r=4)
f.lines(40, 316, ['Work in absolute pressure and kelvin:  P2 = P1 × T2 ÷ T1',
                  '(1500 + 101.3) × (25 + 273.15) ÷ (10 + 273.15) = 1686 kPa abs = 1585 kPa gauge',
                  'The gauge rose, but only to 1520. It is 65 kPa below the corrected value: search for a leak.',
                  'All pressures and temperatures are illustrative. B52 and the job set the test pressure.'], 13, 26)
f.save()
