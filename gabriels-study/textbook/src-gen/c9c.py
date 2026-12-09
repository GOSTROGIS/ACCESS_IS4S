"""Level 1, C9 taps and the three wire method: taper, plug and bottoming taps with their starting
chamfers (5 to 6, about 3 and about 1 thread), and three wires on a 3/8-16 UNC thread with
M = D + 3W - 1.5155 P = 0.388 in. After the Millwright Level 1 Threaded Fasteners module."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('c9-taps', 'Hand taps and the three wire method', 420)
f.text(360, 26, 'Hand taps and the three wire method', 19, 'middle', 'bold')

def tap(x, taper_threads, name, note):
    top, bot, w = 70, 330, 40
    f.rect(x - 12, top, 24, 50, fill=MUTED, stroke=INK, r=2)            # square drive
    f.rect(x - w / 2, top + 50, w, bot - top - 50, fill='#CFC8C1', stroke=INK, r=2)
    pitch = 14
    y = top + 70
    n_full = int((bot - y) / pitch) - taper_threads
    for k in range(int((bot - y) / pitch)):
        yy = y + k * pitch
        inset = max(0, k - n_full + 1) * (w * 0.32 / max(taper_threads, 1)) if k >= n_full else 0
        f.line(x - w / 2 + inset, yy, x + w / 2 - inset, yy + 6, stroke=INK, sw=1)
    f.poly([(x - w / 2, bot - taper_threads * pitch), (x - w / 2 + w * 0.32, bot), (x + w / 2 - w * 0.32, bot), (x + w / 2, bot - taper_threads * pitch)], fill='#FFFFFF', stroke='none')
    f.line(x - w / 2, bot - taper_threads * pitch, x - w / 2 + w * 0.32, bot, stroke=RED, sw=2)
    f.line(x + w / 2, bot - taper_threads * pitch, x + w / 2 - w * 0.32, bot, stroke=RED, sw=2)
    f.text(x, 356, name, 13, 'middle', 'bold')
    f.text(x, 374, note, 11, 'middle', fill=MUTED)

tap(80, 6, 'taper', '5 to 6 threads')
tap(180, 3, 'plug', 'about 3 threads')
tap(280, 1, 'bottoming', '45° chamfer')

# three wire method
f.line(360, 60, 360, 390, stroke=MUTED, sw=1)
CX, Y0, P = 540, 200, 44
pts = []
for k in range(5):
    x = CX - 2.5 * P + k * P
    pts += [(x, Y0 - 40), (x + P / 2, Y0 + 0)]
pts += [(CX + 2.5 * P, Y0 - 40), (CX + 2.5 * P, Y0 + 80), (CX - 2.5 * P, Y0 + 80)]
f.poly(pts, fill='#CFC8C1', stroke=INK, sw=1.2)
for k in (0, 2):
    xc = CX - 2.5 * P + k * P + P / 2
    f.circle(xc + P, Y0 - 24, 13, fill=BLUE, stroke=INK)
f.rect(CX - 120, Y0 - 70, 240, 10, fill=MUTED, stroke=INK, r=2)
f.text(CX, Y0 - 78, 'micrometer face', 11, 'middle', fill=MUTED)
f.text(CX, Y0 + 100, 'the third wire sits in a groove on the far side', 11, 'middle', fill=MUTED)
f.text(CX, 300, 'best wire = 0.57735 P = 0.036 in', 13, 'middle', 'bold', fill=BLUE)
f.text(CX, 320, 'M = D + 3W − 1.5155 P', 13, 'middle', 'bold')
f.text(CX, 340, '0.375 + 0.108 − 0.0947 = 0.388 in', 12, 'middle')
f.text(360, 412, 'After the Millwright Level 1 Threaded Fasteners and Locking Devices module.', 11, 'middle', fill=MUTED)
f.save()
