"""Level 1, E3 overload relay figure. Content from the BC electrical apprenticeship Module 6, Unit 1."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('e3-overload-relays', 'Melting alloy and bimetallic strip overload relays, normal and tripped', 440)
f.text(360, 28, 'Thermal overload relays', 19, 'middle', 'bold')
for i, t in enumerate(['Melting alloy (solder pot)', 'Bimetallic strip']):
    f.rect(20 + i * 350, 46, 330, 330, fill='#FFFFFF', stroke=LINE, r=4)
    f.text(185 + i * 350, 70, t, 14, 'middle', 'bold')

# melting alloy: heater coil around solder pot, ratchet wheel, pawl, NC contact
x0 = 60
f.line(x0, 120, x0, 160, stroke=INK, sw=3)
f.text(x0, 110, 'from line', 10, 'middle', fill=MUTED)
f.path('M60 160 q 15 8 0 16 q -15 8 0 16 q 15 8 0 16 q -15 8 0 16 q 15 8 0 16', stroke=RED, sw=4)
f.text(x0 + 8, 262, 'heater', 11, 'start', 'bold', fill=RED)
f.line(x0, 240, x0, 280, stroke=INK, sw=3)
f.text(x0, 296, 'to motor', 10, 'middle', fill=MUTED)
f.rect(80, 170, 40, 60, fill=GOLD, stroke=INK, r=4)
f.text(100, 162, 'solder pot', 10, 'middle', 'bold')
f.circle(150, 200, 26, fill=PANEL)
for k in range(12):
    import math
    a = k * math.pi / 6
    f.line(150 + 26 * math.cos(a), 200 + 26 * math.sin(a), 150 + 33 * math.cos(a), 200 + 33 * math.sin(a), stroke=INK, sw=3)
f.line(120, 200, 150, 200, stroke=INK, sw=3)
f.text(158, 250, 'ratchet wheel', 10, 'middle', 'bold')
f.line(185, 170, 210, 185, stroke=INK, sw=3)
f.text(215, 160, 'spring-loaded pawl', 10, 'start')
f.line(240, 200, 270, 200, stroke=BLUE, sw=3)
f.line(275, 194, 300, 194, stroke=BLUE, sw=4)
f.line(300, 200, 330, 200, stroke=BLUE, sw=3)
f.text(285, 222, 'n.c. contact', 11, 'middle', 'bold', fill=BLUE)
f.text(285, 238, 'in the control circuit', 9, 'middle', fill=MUTED)
f.rect(40, 300, 290, 66, fill=TINT, stroke=GOLD, r=4)
f.text(55, 320, 'Overload: solder melts, ratchet spins free,', 11)
f.text(55, 338, 'contact trips open. Cool, solder sets,', 11)
f.text(55, 356, 'then reset by hand.', 11)

# bimetal
bx = 410
f.line(bx, 120, bx, 160, stroke=INK, sw=3)
f.text(bx, 110, 'from line', 10, 'middle', fill=MUTED)
f.path('M410 160 q 15 8 0 16 q -15 8 0 16 q 15 8 0 16 q -15 8 0 16 q 15 8 0 16', stroke=RED, sw=4)
f.text(bx + 8, 262, 'heater', 11, 'start', 'bold', fill=RED)
f.line(bx, 240, bx, 280, stroke=INK, sw=3)
f.text(bx, 296, 'to motor', 10, 'middle', fill=MUTED)
f.rect(440, 150, 10, 100, fill=GOLD, stroke=INK, r=2)
f.rect(450, 150, 10, 100, fill=MUTED, stroke=INK, r=2)
f.text(450, 142, 'normal', 10, 'middle', 'bold')
f.path('M490 250 Q 495 190 530 155', stroke=GOLD, sw=10)
f.path('M500 250 Q 505 192 538 160', stroke=MUTED, sw=8, dash='0')
f.text(500, 270, 'heated: bends', 10, 'start', 'bold', fill=RED)
f.line(535, 158, 580, 158, stroke=INK, sw=2, dash='4 3')
f.line(590, 190, 615, 190, stroke=BLUE, sw=3)
f.line(620, 184, 645, 170, stroke=BLUE, sw=4)
f.line(650, 190, 675, 190, stroke=BLUE, sw=3)
f.text(632, 222, 'n.c. contact', 11, 'middle', 'bold', fill=BLUE)
f.text(632, 238, 'trips open', 9, 'middle', fill=RED)
f.text(590, 140, 'linkage', 10, 'middle', fill=MUTED)
f.rect(390, 300, 290, 66, fill=TINT, stroke=GOLD, r=4)
f.text(405, 320, 'Two metals expand at different rates,', 11)
f.text(405, 338, 'so heat bends the strip and the linkage', 11)
f.text(405, 356, 'opens the contact. Reset after cooling.', 11)
f.text(360, 404, 'The heater carries the motor current. The n.c. contact is in series with the starter coil.', 12, 'middle')
f.text(360, 424, 'Size the heater from the manufacturer\'s table by the motor full load current.', 11, 'middle', fill=MUTED)
f.save()

# ---------------------------------------------------------------- dual element time delay fuse
# Content from Herman, Industrial Motor Control, 7th ed., chapter 4.
f = Fig('e3-dual-element-fuse', 'A dual element time delay fuse: fast short circuit link and slow spring and solder overload link', 400)
f.text(360, 28, 'Dual element time delay fuse', 19, 'middle', 'bold')
f.rect(60, 70, 600, 130, fill=TINT, stroke=INK, r=14)
f.rect(30, 105, 34, 60, fill=GOLD, stroke=INK, r=4)
f.rect(656, 105, 34, 60, fill=GOLD, stroke=INK, r=4)
f.text(47, 190, 'cap', 11, 'middle', fill=MUTED)
f.text(673, 190, 'cap', 11, 'middle', fill=MUTED)
# fast link: thin strip with narrow necks
f.path('M64 135 L120 135 L130 128 L140 135 L170 135 L180 128 L190 135 L240 135', stroke=RED, sw=4)
f.rect(90, 108, 170, 54, fill='none', stroke=RED, sw=1.5, r=4, dash='5 4')
f.text(175, 98, 'short circuit section', 13, 'middle', 'bold', fill=RED)
# solder joint and spring
f.line(240, 135, 380, 135, stroke=INK, sw=4)
f.rect(380, 122, 30, 26, fill=MUTED, stroke=INK, r=3)
f.text(395, 182, 'solder', 12, 'middle', 'bold')
f.line(410, 135, 440, 135, stroke=INK, sw=4)
pts = 'M440 135 ' + ' '.join(f'L{450 + i * 12} {125 if i % 2 == 0 else 145}' for i in range(14)) + ' L640 135 L656 135'
f.path(pts, stroke=BLUE, sw=3)
f.text(540, 182, 'spring (pulls to the right)', 12, 'middle', 'bold', fill=BLUE)
f.rect(300, 108, 345, 54, fill='none', stroke=BLUE, sw=1.5, r=4, dash='5 4')
f.text(470, 98, 'overload section', 13, 'middle', 'bold', fill=BLUE)
f.text(360, 228, 'Motor current flows through both sections in series.', 13, 'middle')
for i, (title, col, rows) in enumerate([
        ('Short circuit or ground fault', RED, ['Huge current melts the thin', 'necks almost at once.']),
        ('Sustained overload', BLUE, ['The solder heats slowly, melts,', 'and the spring pulls the link apart.']),
        ('Starting surge', GREEN, ['Passes before the solder gets', 'hot enough to melt. Fuse holds.'])]):
    x = 20 + i * 232
    f.rect(x, 250, 220, 100, fill='#FFFFFF', stroke=col, r=6)
    f.text(x + 110, 276, title, 13, 'middle', 'bold', fill=col)
    f.lines(x + 14, 306, rows, 12)
f.text(360, 385, 'One cartridge gives short circuit protection and time delayed overload protection.', 12, 'middle', fill=MUTED)
f.save()
