"""Level 1, C9 keys: a square key in a shaft keyseat and hub keyway (end view), a Woodruff key in its
curved keyseat (side view) with the No. 1022 size worked out, and a tapered gib head key driven home
with a gap left under the head. After the Millwright Level 1 Non-threaded Fasteners and Locking Devices module."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('c9-keys', 'Square key, Woodruff key and gib head key', 400)
f.text(360, 26, 'Keys', 19, 'middle', 'bold')

# panel 1: end view of hub, shaft and square key
CX, CY = 140, 190
f.circle(CX, CY, 100, fill='#CFC8C1', stroke=INK, sw=1.5)          # hub
f.circle(CX, CY, 60, fill='#9FB4C8', stroke=INK, sw=1.5)           # shaft
f.rect(CX - 15, CY - 75, 30, 30, fill=RED, stroke=INK, r=0)         # key
f.text(CX, CY + 5, 'shaft', 12, 'middle', 'bold')
f.text(CX, CY + 80, 'hub', 12, 'middle', 'bold')
f.line(CX + 15, CY - 68, CX + 60, CY - 118, stroke=MUTED, sw=1)
f.text(CX + 62, CY - 120, 'keyway in the hub', 11, 'start')
f.line(CX - 15, CY - 50, CX - 40, CY - 116, stroke=MUTED, sw=1)
f.text(CX - 30, CY - 122, 'keyseat (shaft)', 11, 'end')
f.text(CX, 330, 'square key, width about 1/4', 12, 'middle', 'bold')
f.text(CX, 346, 'of the shaft diameter', 12, 'middle', 'bold')

# panel 2: Woodruff key in a shaft, side view
WX, WY = 370, 170
f.rect(WX - 110, WY, 220, 60, fill='#9FB4C8', stroke=INK, r=2)
f.path(f'M {WX - 50} {WY - 14} L {WX + 50} {WY - 14} A 50 50 0 0 1 {WX - 50} {WY - 14} Z', fill=RED, stroke=INK)
f.text(WX, WY + 90, 'No. 1022 Woodruff key', 13, 'middle', 'bold')
f.text(WX, WY + 108, '10 x 1/32 = 5/16 in wide', 12, 'middle')
f.text(WX, WY + 126, '22 x 1/8 = 2 3/4 in diameter', 12, 'middle')

# panel 3: tapered gib head key
GX, GY = 560, 170
f.rect(GX, GY, 130, 60, fill='#CFC8C1', stroke=INK, r=2)              # hub
f.poly([(GX - 30, GY - 6), (GX + 130, GY - 2), (GX + 130, GY + 10), (GX - 30, GY + 10)], fill=RED, stroke=INK)
f.rect(GX - 40, GY - 40, 22, 50, fill=RED, stroke=INK, r=2)            # gib head
f.line(GX - 18, GY + 18, GX, GY + 18, stroke=BLUE, sw=1.5)
f.text(GX - 9, GY + 30, 'gap', 11, 'middle', 'bold', fill=BLUE)
f.text(GX + 60, GY + 90, 'gib head key', 13, 'middle', 'bold')
f.text(GX + 60, GY + 108, 'taper 1/8 in in 12 in', 12, 'middle')
f.text(GX + 60, GY + 126, 'never in a cast iron hub', 12, 'middle', 'bold', fill=RED)
f.text(360, 392, 'After the Millwright Level 1 Non-threaded Fasteners and Locking Devices module. Not to scale.', 11, 'middle', fill=MUTED)
f.save()
