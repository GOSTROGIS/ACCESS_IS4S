"""Level 1, H2 pump down: the liquid line (king) valve at the receiver outlet is closed and the compressor runs,
drawing the low side down and storing the charge as liquid in the condenser and receiver. Stop with the suction
holding at about 2 to 5 psig (14 to 34 kPa gauge), never in a vacuum. After Audel HVAC Fundamentals ch 9."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('h2-pump-down', 'Pumping down a system', 440)
f.text(360, 28, 'Pumping down a system', 19, 'middle', 'bold')

# high side on the right, low side on the left
f.rect(470, 70, 200, 70, fill='#FAE8E9', stroke=RED, r=6)
f.text(570, 110, 'condenser', 14, 'middle', 'bold', fill=RED)
f.rect(510, 200, 120, 60, fill='#FAE8E9', stroke=RED, r=28)
f.text(570, 236, 'receiver', 14, 'middle', 'bold', fill=RED)
f.rect(500, 310, 140, 70, fill='#E5E0DA', stroke=INK, r=8)
f.text(570, 350, 'compressor', 14, 'middle', 'bold')
f.rect(60, 70, 200, 70, fill='#DDE8FF', stroke=BLUE, r=6)
f.text(160, 110, 'evaporator', 14, 'middle', 'bold', fill=BLUE)

# piping
f.line(570, 140, 570, 200, stroke=RED, sw=4)                    # condenser to receiver
f.path('M510,230 L330,230 L330,140 L260,140', stroke=INK, sw=4)  # liquid line to evaporator (TXV end)
f.path('M60,105 L40,105 L40,345 L500,345', stroke=BLUE, sw=4)     # suction line to compressor
f.path('M640,345 L690,345 L690,105 L670,105', stroke=RED, sw=4)   # discharge to condenser
for x, y, x2, y2, c in ((300, 345, 330, 345, BLUE), (690, 300, 690, 270, RED), (570, 160, 570, 185, RED)):
    f.arrow(x, y, x2, y2, stroke=c, sw=3)

# closed king valve on the liquid line
f.poly([(440, 218), (464, 242), (464, 218), (440, 242)], fill=RED, stroke=INK, sw=2)
f.line(452, 230, 452, 206, stroke=INK, sw=2)
f.text(452, 196, 'liquid line valve CLOSED', 13, 'middle', 'bold', fill=RED)

# suction gauge
f.circle(150, 300, 24, fill='#FFFFFF', stroke=INK, sw=2)
f.line(150, 300, 140, 284, stroke=RED, sw=2)
f.line(150, 324, 150, 345, stroke=INK, sw=2)
f.text(150, 268, 'suction gauge', 12, 'middle', 'bold')

f.text(160, 180, 'low side emptied', 13, 'middle', 'bold', fill=BLUE)
f.text(160, 198, 'vapour drawn to the compressor', 12, 'middle', fill=BLUE)
f.text(570, 290, 'charge stored as liquid here', 12, 'middle', 'bold', fill=RED)
f.text(360, 410, 'Run until the suction holds at about 2 to 5 psig (14 to 34 kPa). Never pull a vacuum to open a system.', 13, 'middle')
f.text(360, 430, 'Follow the manufacturer’s pump down instructions.', 13, 'middle', fill=MUTED)
f.save()
