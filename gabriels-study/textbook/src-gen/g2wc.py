"""Level 2, G2 figure: heat of rejection and water flow for a water-cooled condensing unit.
Heat of rejection = refrigeration capacity + compressor heat. Water flow from q = 4.19 x L/s x dT (Level 2 F2).
The 6.18 kW load is Worked example 8 (F3). The compressor input and water temperature rise are illustrative."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level2/figs')
f = Fig('g2-water-cooled', 'Heat of rejection and condenser water flow for a water-cooled condensing unit', 420)
f.text(360, 28, 'How much water does a water-cooled condenser need?', 18, 'middle', 'bold')

f.rect(20, 46, 680, 220, fill='#FFFFFF', stroke=LINE, r=4)
# heat flows in
f.rect(40, 80, 170, 50, fill=TINT, stroke=BLUE, sw=1.5, r=4)
f.text(125, 100, 'Heat from the box', 12, 'middle', 'bold', fill=BLUE)
f.text(125, 118, '6.18 kW (F3, WE8)', 12, 'middle')
f.rect(40, 160, 170, 50, fill=TINT, stroke=RED, sw=1.5, r=4)
f.text(125, 180, 'Heat of compression', 12, 'middle', 'bold', fill=RED)
f.text(125, 198, '3.0 kW (illustrative)', 12, 'middle')
f.arrow(212, 105, 290, 135, stroke=BLUE, sw=2.5); f.arrow(212, 185, 290, 155, stroke=RED, sw=2.5)
# condenser shell
f.rect(300, 110, 220, 70, fill='#D9D4CE', stroke=INK, sw=2, r=30)
f.text(410, 140, 'shell and tube condenser', 12, 'middle', 'bold')
f.text(410, 158, 'rejects 9.18 kW', 12, 'middle', fill=RED)
f.arrow(560, 210, 520, 170, stroke=BLUE, sw=2); f.text(565, 226, 'water in 29.5°C', 12, 'start', fill=BLUE)
f.arrow(520, 120, 560, 80, stroke=RED, sw=2); f.text(565, 76, 'water out 35°C', 12, 'start', fill=RED)
f.text(610, 150, 'ΔT 5.5 K', 13, 'middle', 'bold')

f.rect(20, 280, 680, 130, fill=PANEL, stroke=LINE, r=4)
f.lines(40, 306, ['Heat of rejection = 6.18 + 3.0 = 9.18 kW',
                  'Water flow = 9.18 ÷ (4.19 × 5.5) = 0.398 L/s, about 24 L/min',
                  'Less water: the water ΔT and the head pressure rise. The water regulating valve sets the flow.',
                  'Use the manufacturer heat of rejection table on the job. Compressor heat and ΔT are illustrative.'], 13, 26)
f.save()
