"""Level 1, C6 gas cylinder: features (valve, relief valve in the vapour space, guard ring or cap, foot ring)
and the stamped markings (specification and service pressure, tare weight, serial number, test dates), plus
weighing a refrigerant cylinder to find its contents (illustrative: gross 15.2 kg, TW 6.8 kg, 8.4 kg inside).
After PE 4th Class Part A Book 1 ch 33. DOT-4BA-240 is the module's own marking example."""
from pathlib import Path
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')

f = Fig('c6-cylinder', 'Gas cylinder features and markings', 470)
f.text(360, 28, 'Gas cylinder features and markings', 19, 'middle', 'bold')

CX, TOP, BOT, R = 230, 120, 400, 70
# body with liquid and vapour space
f.path(f'M{CX - R},{TOP + 40} Q{CX - R},{TOP} {CX},{TOP} Q{CX + R},{TOP} {CX + R},{TOP + 40} '
       f'L{CX + R},{BOT - 20} Q{CX + R},{BOT} {CX},{BOT} Q{CX - R},{BOT} {CX - R},{BOT - 20} Z',
       fill='#FFFFFF', stroke=INK, sw=3)
f.rect(CX - R + 3, 275, 2 * R - 6, BOT - 295, fill='#DDE8FF', stroke='#DDE8FF', r=0)
f.line(CX - R + 3, 275, CX + R - 3, 275, stroke=BLUE, sw=2, dash='6 4')
f.text(CX, 205, 'vapour', 13, 'middle', 'bold', fill=MUTED)
f.text(CX, 340, 'liquid', 13, 'middle', 'bold', fill=BLUE)
# foot ring
f.rect(CX - R + 6, BOT - 6, 2 * R - 12, 26, fill='#CFC8C1', stroke=INK, r=2)
# valve, relief valve and guard ring
f.rect(CX - 12, TOP - 30, 24, 30, fill='#FFBC00', stroke=INK, r=3)
f.rect(CX + 12, TOP - 22, 18, 10, fill='#FFBC00', stroke=INK, r=2)
f.rect(CX - 34, TOP - 22, 22, 10, fill=RED, stroke=INK, r=2)
f.path(f'M{CX - 48},{TOP} L{CX - 48},{TOP - 46} L{CX + 48},{TOP - 46} L{CX + 48},{TOP}', stroke=INK, sw=4)

f.label(CX + 50, TOP - 44, 360, 70, 'guard ring or valve cap protects the valve', 13)
f.label(CX + 30, TOP - 17, 360, 100, 'cylinder valve, often a left hand outlet thread', 13)
f.label(CX - 34, TOP - 17, 150, 96, 'relief valve', 13, 'end')
f.label(CX + R, 275, 360, 285, 'keep the cylinder upright so the relief valve vents vapour', 13)
f.label(CX + R - 10, BOT + 8, 360, 400, 'foot ring keeps it upright and off the ground', 13)

# stamped markings on the shoulder, listed
f.text(380, 140, 'Stamped on the shoulder:', 14, 'start', 'bold')
f.lines(380, 162, ['DOT-4BA-240  spec and service pressure (240 psi)',
                    'TW 6.8 kg  tare weight, empty with valve',
                    'serial number, owner and maker marks',
                    'test date and each retest date'], 12, gap=18)

# weighing
f.text(360, 446, 'Weighing: 15.2 kg on the scale minus TW 6.8 kg leaves 8.4 kg of refrigerant (illustrative)', 13, 'middle', fill=BLUE)
f.save()
