"""Level 2, Line E (E3, E4, E5) figures."""
import sys
from pathlib import Path
sys.path.insert(0, '/tmp/tb')
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level2/figs')

# E3 windings and resistance test
f = Fig('e3-windings', 'Finding common, start and run on a single-phase compressor by resistance', 400)
f.text(360, 30, 'Common, start and run by resistance', 20, 'middle', 'bold')
f.circle(200, 200, 110, fill=PANEL, stroke=INK, sw=3)
pts = {'C': (200, 120), 'S': (150, 250), 'R': (250, 250)}
for k, (x, y) in pts.items():
    f.circle(x, y, 18, fill='#FFFFFF', stroke=INK, sw=2); f.text(x, y + 6, k, 16, 'middle', 'bold')
f.line(162, 238, 192, 136, stroke=RED, sw=3); f.line(238, 238, 208, 136, stroke=BLUE, sw=3)
f.text(150, 186, 'start', 13, 'end', 'bold', RED); f.text(250, 186, 'run', 13, 'start', 'bold', BLUE)
f.text(200, 330, 'internal overload sits at C', 12, 'middle', fill=MUTED)
f.rect(360, 70, 330, 220, fill='#FFFFFF', stroke=LINE)
rows = [('C to R', '1.5 ohm', 'lowest: run winding'), ('C to S', '3.5 ohm', 'middle: start winding'), ('R to S', '5.0 ohm', 'highest: both in series')]
for i, (a, b, c) in enumerate(rows):
    y = 108 + i * 50
    f.text(380, y, a, 15, 'start', 'bold'); f.text(470, y, b, 15); f.text(380, y + 20, c, 13, fill=MUTED)
f.text(380, 270, 'Check: 1.5 + 3.5 = 5.0', 15, 'start', 'bold', RED)
f.rect(30, 340, 660, 50, fill=TINT, stroke=GOLD)
f.lines(44, 360, ['Example values. Power off and leads removed. An open reading (infinite) between two terminals on a hot', 'compressor may be the internal overload open. Let it cool before you condemn the motor. Also test each pin to ground.'], 12)
f.save()

# E3 start devices
f = Fig('e3-start-devices', 'Potential relay, current relay and PTC starting device compared', 370)
f.text(360, 30, 'Three ways to take the start winding out', 20, 'middle', 'bold')
cards = [
    ('Potential relay', 'coil across the start winding', ['Contacts normally CLOSED.', 'As the motor speeds up the', 'start winding makes a higher', 'voltage (back EMF). The coil', 'pulls in and opens the start', 'capacitor circuit.', 'Used with start capacitors', 'on larger single-phase', 'compressors.']),
    ('Current relay', 'coil in series with the run winding', ['Contacts normally OPEN.', 'High starting current pulls', 'the contacts closed and', 'energizes the start winding.', 'As current falls the contacts', 'drop open.', 'Used on small fractional', 'horsepower compressors.', 'Mount it upright.']),
    ('PTC device', 'in series with the start winding', ['Cold: low resistance, start', 'winding is energized.', 'Current heats it and its', 'resistance rises sharply, so', 'the start winding is almost', 'switched off.', 'Needs minutes to cool before', 'the next start. Often used', 'with a run capacitor.']),
]
for i, (h, sub, rows) in enumerate(cards):
    x = 24 + i * 228
    f.rect(x, 56, 216, 300, fill=PANEL if i != 1 else TINT)
    f.text(x + 108, 84, h, 16, 'middle', 'bold', RED)
    f.text(x + 108, 104, sub, 11, 'middle', fill=MUTED)
    f.lines(x + 14, 140, rows, 13, gap=22)
f.save()

# E3 voltage imbalance
f = Fig('e3-imbalance', 'Calculating three-phase voltage imbalance', 360)
f.text(360, 30, 'Three-phase voltage imbalance', 20, 'middle', 'bold')
for i, (lab, v) in enumerate([('L1 to L2', 230), ('L2 to L3', 236), ('L1 to L3', 224)]):
    x = 60 + i * 210
    f.rect(x, 60, 180, 80, fill=PANEL)
    f.text(x + 90, 92, lab, 14, 'middle', 'bold'); f.text(x + 90, 122, f'{v} V', 20, 'middle', 'bold', BLUE)
f.rect(60, 160, 600, 130, fill='#FFFFFF', stroke=LINE)
f.lines(80, 190, ['1  Average = (230 + 236 + 224) / 3 = 230 V',
                  '2  Largest deviation from average = 236 - 230 = 6 V',
                  '3  Imbalance = 6 / 230 x 100 = 2.6%',
                  '4  Compare with the compressor maker limit (often about 2%)'], 15, gap=26)
f.text(360, 324, 'A small voltage imbalance causes a much larger current imbalance and extra heat in the windings.', 13, 'middle', 'bold', RED)
f.save()

# E4 lock-out relay and latching circuit
f = Fig('e4-lockout-latch', 'A lock-out relay and a latching (seal-in) circuit', 420)
f.text(360, 30, 'Lock-out relay and latching circuit', 20, 'middle', 'bold')
f.rect(24, 56, 330, 350)
f.text(189, 82, 'Lock-out relay', 16, 'middle', 'bold', RED)
f.line(44, 130, 334, 130, stroke=INK, sw=2)
f.rect(70, 116, 50, 28, fill='#FFFFFF', stroke=INK, r=4); f.text(95, 135, 'TSTAT', 10, 'middle', 'bold')
f.rect(140, 116, 50, 28, fill='#FFFFFF', stroke=INK, r=4); f.text(165, 135, 'HP/LP', 10, 'middle', 'bold')
f.circle(280, 130, 16, fill='#FFFFFF', stroke=RED, sw=2); f.text(280, 135, 'CC', 11, 'middle', 'bold', RED)
f.path('M 140 130 L 140 180 L 190 180 L 190 130', stroke=MUTED, sw=2)
f.rect(150, 168, 30, 24, fill=GOLD, stroke=INK, r=3); f.text(165, 210, 'LR coil across', 11, 'middle'); f.text(165, 224, 'the safeties', 11, 'middle')
f.rect(214, 116, 40, 28, fill='#FFFFFF', stroke=INK, r=4); f.text(234, 135, 'LR nc', 10, 'middle', 'bold')
f.lines(40, 256, ['Safeties closed: they short out the', 'high resistance LR coil.', 'A safety opens: LR coil and contactor', 'coil are now in series. LR takes nearly', 'all the voltage, so the contactor drops', 'and LR opens its own contact. Reset', 'by switching the thermostat off.'], 12, gap=18)
f.rect(366, 56, 330, 350)
f.text(531, 82, 'Latching (seal-in)', 16, 'middle', 'bold', RED)
f.line(386, 130, 676, 130, stroke=INK, sw=2)
f.rect(400, 116, 50, 28, fill='#FFFFFF', stroke=INK, r=4); f.text(425, 135, 'STOP', 10, 'middle', 'bold')
f.rect(470, 116, 50, 28, fill='#FFFFFF', stroke=INK, r=4); f.text(495, 135, 'START', 10, 'middle', 'bold')
f.path('M 460 130 L 460 186 L 530 186 L 530 130', stroke=INK, sw=2)
f.rect(475, 172, 40, 28, fill=GOLD, stroke=INK, r=4); f.text(495, 191, 'M aux', 10, 'middle', 'bold')
f.circle(620, 130, 16, fill='#FFFFFF', stroke=RED, sw=2); f.text(620, 135, 'M', 12, 'middle', 'bold', RED)
f.lines(382, 256, ['START is a momentary push button.', 'When M pulls in, its auxiliary contact', 'closes around START and holds the', 'circuit on after the button is released.', 'STOP (normally closed) or a power', 'failure breaks the latch. The motor', 'does not restart on its own.'], 12, gap=18)
f.save()

# E4 line duty vs pilot duty
f = Fig('e4-line-pilot', 'A line duty control carries the motor current and a pilot duty control switches a coil', 380)
f.text(360, 30, 'Line duty and pilot duty', 20, 'middle', 'bold')
for i, (h, rows) in enumerate([
        ('Line duty', ['The control contacts carry the load', 'current directly. Rated in amps and', 'horsepower. Used on small motors,', 'such as a fractional horsepower fan.']),
        ('Pilot duty', ['The control switches only a relay or', 'contactor coil. The contactor carries', 'the motor current. Rated in VA. Used', 'for compressors and larger motors.'])]):
    x = 24 + i * 348
    f.rect(x, 56, 330, 310)
    f.text(x + 165, 84, h, 17, 'middle', 'bold', RED)
    f.line(x + 20, 140, x + 310, 140, stroke=INK, sw=4 if i == 0 else 2)
    f.rect(x + 60, 124, 70, 32, fill='#FFFFFF', stroke=INK, r=4); f.text(x + 95, 145, 'control', 12, 'middle', 'bold')
    if i == 0:
        f.circle(x + 240, 140, 24, fill=PANEL, stroke=INK, sw=2); f.text(x + 240, 145, 'MTR', 11, 'middle', 'bold')
        f.text(x + 165, 196, 'thick line = full motor current', 12, 'middle', fill=MUTED)
    else:
        f.circle(x + 240, 140, 16, fill='#FFFFFF', stroke=RED, sw=2); f.text(x + 240, 145, 'CC', 11, 'middle', 'bold', RED)
        f.line(x + 20, 210, x + 310, 210, stroke=INK, sw=4)
        f.rect(x + 150, 196, 50, 28, fill=GOLD, stroke=INK, r=3); f.text(x + 175, 215, 'CC', 11, 'middle', 'bold')
        f.circle(x + 260, 210, 24, fill=PANEL, stroke=INK, sw=2); f.text(x + 260, 215, 'COMP', 10, 'middle', 'bold')
        f.text(x + 165, 250, 'contactor contacts carry the current', 12, 'middle', fill=MUTED)
    f.lines(x + 18, 290, rows, 13)
f.save()
print('ok')
