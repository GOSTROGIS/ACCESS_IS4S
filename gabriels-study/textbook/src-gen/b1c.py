"""Level 1, B1 blade pitch: teeth on a 0.065 in tube wall for an 18 pitch and a 32 pitch hacksaw blade
(0.065 x 18 = 1.17, 0.065 x 32 = 2.08, wall illustrative) and the pitch guide from the Millwright
Level 1 Hand Held Cutting Tools module."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('b1-pitch', 'Hacksaw blade pitch and teeth on the work', 400)
f.text(360, 26, 'Keep two or three teeth on the work', 19, 'middle', 'bold')

S = 1600  # px per inch
WALL = 0.065 * S  # 104 px


def panel(x0, tpi, title, ok):
    p = S / tpi
    wx = x0 + 70
    f.rect(wx, 150, WALL, 70, fill='#CFC8C1', stroke=INK)
    f.text(wx + WALL / 2, 240, '0.065 in wall', 11, 'middle')
    f.rect(x0, 86, 250, 26, fill=MUTED, stroke=INK, r=3)
    n = 0
    x = x0 + 6
    while x + p <= x0 + 250:
        on = wx - 1 <= x + p / 2 <= wx + WALL + 1
        n += on
        f.poly([(x, 112), (x + p, 112), (x + p / 2, 148)], fill=RED if on else '#FFFFFF', stroke=INK, sw=1.5)
        x += p
    f.text(x0 + 125, 70, title, 14, 'middle', 'bold')
    f.text(x0 + 125, 268, f'{tpi} x 0.065 = {0.065 * tpi:.2f} teeth', 13, 'middle', 'bold', fill=BLUE if ok else RED)
    f.text(x0 + 125, 288, 'enough teeth, use it' if ok else 'one tooth straddles the wall', 12, 'middle', fill=BLUE if ok else RED)


panel(60, 18, '18 pitch (coarse)', False)
panel(410, 32, '32 pitch (fine)', True)
f.text(190, 318, '14 pitch: soft, thick sections', 12, 'middle')
f.text(530, 318, '18 pitch: general shop, iron pipe, light angle', 12, 'middle')
f.text(190, 340, '24 pitch: drill rod, medium sheet, heavy tube', 12, 'middle')
f.text(530, 340, '32 pitch: thin sheet and tube, stainless, tool steel', 12, 'middle')
f.text(360, 394, 'After the Millwright Level 1 Hand Held Cutting Tools module. Wall thickness illustrative.', 11, 'middle', fill=MUTED)
f.save()
