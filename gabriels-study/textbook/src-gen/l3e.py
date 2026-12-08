"""Level 3, Line E figures. All values are the worked example values in 03-e.md, computed here."""
from pathlib import Path
import math
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level3/figs')
PT = '#FAE8E9'   # P side tint
NT = '#E3E9F7'   # N side tint


# E1 P-N junction, three bias states
f = Fig('e1-pn-junction', 'A P-N junction with no bias, forward bias and reverse bias', 370)
f.text(360, 28, 'The P-N junction', 20, 'middle', 'bold')
for i, (title, dep, note, col) in enumerate([('No bias', 26, 'barrier about 0.7 V', MUTED),
                                              ('Forward bias', 8, 'current flows', GREEN),
                                              ('Reverse bias', 64, 'leakage only', RED)]):
    x0 = 16 + i * 236
    f.text(x0 + 110, 62, title, 15, 'middle', 'bold')
    f.rect(x0, 80, 220, 120, fill='#FFFFFF', stroke=INK, r=4)
    mid = x0 + 110
    f.rect(x0 + 2, 82, 108 - dep / 2, 116, fill=PT, stroke='none', r=2)
    f.rect(mid + dep / 2, 82, 108 - dep / 2, 116, fill=NT, stroke='none', r=2)
    f.rect(mid - dep / 2, 82, dep, 116, fill='#FFFFFF', stroke=GOLD, sw=1.5, r=0, dash='4 3')
    for r in range(4):
        for c in range(3):
            hx = x0 + 16 + c * 26
            if hx + 8 < mid - dep / 2:
                f.circle(hx, 100 + r * 26, 7, fill='#FFFFFF', stroke=RED, sw=1.5)
                f.text(hx, 104 + r * 26, '+', 12, 'middle', 'bold', fill=RED)
            ex = x0 + 204 - c * 26
            if ex - 8 > mid + dep / 2:
                f.circle(ex, 100 + r * 26, 7, fill=BLUE, stroke=BLUE, sw=1)
                f.text(ex, 104 + r * 26, '−', 12, 'middle', 'bold', fill='#FFFFFF')
    f.text(x0 + 34, 216, 'P anode', 11, 'middle', 'bold', fill=RED)
    f.text(x0 + 182, 216, 'N cathode', 11, 'middle', 'bold', fill=BLUE)
    f.text(mid, 232, 'depletion', 11, 'middle', fill=GOLD)
    if i:
        y = 270
        f.line(x0 + 10, 200, x0 + 10, y); f.line(x0 + 210, 200, x0 + 210, y)
        f.line(x0 + 10, y, mid - 14, y); f.line(mid + 14, y, x0 + 210, y)
        f.line(mid - 6, y - 16, mid - 6, y + 16, sw=3); f.line(mid + 6, y - 9, mid + 6, y + 9, sw=3)
        pos_left = (i == 1)
        f.text(mid - 22, y - 12, '+' if pos_left else '−', 16, 'middle', 'bold')
        f.text(mid + 22, y - 12, '−' if pos_left else '+', 16, 'middle', 'bold')
        if i == 1:
            f.arrow(x0 + 40, 140, x0 + 180, 140, stroke=GREEN, sw=3)
    f.text(mid, 318, note, 14, 'middle', 'bold', fill=col)
f.text(360, 352, 'Holes (+) in the P side, free electrons (−) in the N side. The gold band is the depletion region.', 12, 'middle', fill=MUTED)
f.save()


# E1 electronic devices
f = Fig('e1-devices', 'Symbols and jobs of a diode, an SCR, a triac, a solid state relay and a pressure transducer', 330)
f.text(360, 28, 'Electronic devices in HVAC/R equipment', 20, 'middle', 'bold')


def diode(cx, y, up=False, col=INK):
    s = -1 if up else 1
    f.poly([(cx - 14, y), (cx + 14, y), (cx, y + s * 24)], fill='#FFFFFF', stroke=col)
    f.line(cx - 14, y + s * 24, cx + 14, y + s * 24, stroke=col, sw=3)


cols = [('Diode', 'one way only', ['rectifies AC to DC', 'blocks back-feed', 'clamps coil spikes']),
        ('SCR', 'gate turns it on', ['phase angle control', 'of electric heat', 'off at current zero']),
        ('Triac', 'both directions', ['switches AC loads', 'board 24 VAC outputs', 'fan speed control']),
        ('Solid state relay', 'no moving contacts', ['LED isolates control', 'zero-cross switching', 'staged electric heat']),
        ('Transducer', 'quantity to signal', ['pressure to 4 to 20 mA', 'or 0.5 to 4.5 V', 'to the controller'])]
for i, (h, s, rows) in enumerate(cols):
    cx = 76 + i * 142
    f.rect(cx - 66, 56, 132, 150, fill=PANEL, stroke=LINE)
    f.text(cx, 80, h, 14 if len(h) < 12 else 12, 'middle', 'bold')
    y = 104
    if i == 0:
        f.line(cx, 96, cx, y); diode(cx, y); f.line(cx, y + 24, cx, 150)
        f.text(cx + 22, 112, 'A', 11); f.text(cx + 22, 134, 'K', 11)
    elif i == 1:
        f.line(cx, 96, cx, y); diode(cx, y); f.line(cx, y + 24, cx, 150)
        f.line(cx + 8, y + 22, cx + 34, y + 36, stroke=RED); f.text(cx + 38, y + 40, 'G', 11, fill=RED)
    elif i == 2:
        f.line(cx, 96, cx, y); diode(cx - 15, y); diode(cx + 15, y + 24, up=True)
        f.line(cx - 29, y, cx + 29, y); f.line(cx - 29, y + 24, cx + 29, y + 24); f.line(cx, y + 24, cx, 150)
        f.line(cx + 20, y + 24, cx + 40, y + 40, stroke=RED); f.text(cx + 44, y + 44, 'G', 11, fill=RED)
    elif i == 3:
        f.rect(cx - 46, 96, 92, 56, fill='#FFFFFF', stroke=INK, r=4)
        f.circle(cx - 24, 124, 9, fill=GOLD, stroke=INK, sw=1.5)
        f.line(cx - 12, 118, cx + 4, 118, stroke=GOLD, sw=1.5); f.line(cx - 12, 130, cx + 4, 130, stroke=GOLD, sw=1.5)
        diode(cx + 20, 112); f.line(cx, 124, cx, 124)
        f.text(cx - 24, 166, 'control', 10, 'middle', fill=MUTED); f.text(cx + 22, 166, 'load', 10, 'middle', fill=MUTED)
    else:
        f.circle(cx, 124, 26, fill='#FFFFFF', stroke=INK)
        f.text(cx, 130, 'P', 18, 'middle', 'bold')
        f.arrow(cx + 26, 124, cx + 56, 124, stroke=BLUE)
    f.text(cx, 192, s, 11, 'middle', 'bold', fill=MUTED)
    f.lines(cx, 236, rows, 11, gap=17, anchor='middle')
f.save()


# E1 rectifier waveforms, worked example 2
Vrms = 24
Vp = Vrms * math.sqrt(2)          # 33.9 V
Vb = Vp - 1.4                      # 32.5 V after the bridge
Vh = Vp - 0.7
I, C = 0.1, 1000e-6
Vr_fw = I / (120 * C)              # 0.83 V
Vr_hw = I / (60 * C)               # 1.67 V
f = Fig('e1-rectifiers', 'AC input, half-wave, full-wave and filtered full-wave output from a 24 VAC secondary', 520)
f.text(360, 28, 'From 24 VAC to DC', 20, 'middle', 'bold')
X0, X1 = 170, 700
K = 1.2   # px per volt
T = 3 / 60


def trace(y0, fn, col, sw=2.5):
    pts = []
    for k in range(301):
        t = T * k / 300
        pts.append((X0 + (X1 - X0) * k / 300, y0 - fn(t) * K))
    f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in pts), stroke=col, sw=sw)


rows = [('AC input', '24 V RMS', f'peak {Vp:.1f} V', lambda t: Vp * math.sin(2 * math.pi * 60 * t), INK),
        ('Half-wave', '1 diode, 60 pulses/s', f'peak {Vh:.1f} V', lambda t: max(0, Vp * math.sin(2 * math.pi * 60 * t) - 0.7), RED),
        ('Full-wave bridge', '4 diodes, 120 pulses/s', f'peak {Vb:.1f} V', lambda t: max(0, abs(Vp * math.sin(2 * math.pi * 60 * t)) - 1.4), BLUE)]
for i, (h, a, b, fn, col) in enumerate(rows):
    y0 = 110 + i * 110
    f.line(X0, y0, X1, y0, stroke=LINE, sw=1)
    f.line(X0, y0 - Vp * K, X1, y0 - Vp * K, stroke=LINE, sw=1, dash='3 4')
    trace(y0, fn, col)
    f.text(20, y0 - 22, h, 14, weight='bold', fill=col)
    f.text(20, y0 - 4, a, 11, fill=MUTED); f.text(20, y0 + 12, b, 11, fill=MUTED)
# filtered: draw with ripple exaggerated 8x so it can be seen
y0 = 440
EX = 8


def filt(t):
    ph = (t * 120 - 0.5) % 1
    return Vb - Vr_fw * EX * ph if ph < 0.85 else Vb - Vr_fw * EX * (0.85 - (ph - 0.85) / 0.15 * 0.85)


f.line(X0, y0, X1, y0, stroke=LINE, sw=1)
trace(y0, lambda t: max(0, abs(Vp * math.sin(2 * math.pi * 60 * t)) - 1.4), LINE, sw=1.5)
trace(y0, filt, GREEN, sw=3)
f.text(20, y0 - 22, 'Filtered (1000 µF)', 14, weight='bold', fill=GREEN)
f.text(20, y0 - 4, f'0.1 A load, ripple {Vr_fw:.2f} V', 11, fill=MUTED)
f.text(20, y0 + 12, f'half-wave would be {Vr_hw:.2f} V', 11, fill=MUTED)
f.text(435, 500, 'Ripple drawn 8 times larger than scale so it can be seen. Example values, worked example 2.', 11, 'middle', fill=MUTED)
f.save()


# E1 proportional control, worked example 3
f = Fig('e1-proportional', 'Reverse acting proportional control, set point 20 degrees, 4 K band, 4 to 20 mA output', 400)
f.text(360, 28, 'Electronic proportional control (reverse acting)', 20, 'middle', 'bold')
gx0, gx1, gy0, gy1 = 110, 610, 330, 80
tx = lambda T: gx0 + (T - 16) / 8 * (gx1 - gx0)
py = lambda p: gy0 - p / 100 * (gy0 - gy1)
f.rect(tx(18), gy1, tx(22) - tx(18), gy0 - gy1, fill=TINT, stroke='none', r=0)
f.text((tx(18) + tx(22)) / 2, gy1 + 18, 'proportional band 4 K', 12, 'middle', 'bold', fill=GOLD)
for T in range(16, 25):
    f.line(tx(T), gy0, tx(T), gy0 + 6); f.text(tx(T), gy0 + 22, f'{T}', 12, 'middle')
for p in (0, 25, 50, 75, 100):
    f.line(gx0 - 6, py(p), gx0, py(p)); f.text(gx0 - 10, py(p) + 4, f'{p}%', 12, 'end')
    f.line(gx1, py(p), gx1 + 6, py(p)); f.text(gx1 + 10, py(p) + 4, f'{4 + p / 100 * 16:g} mA', 12)
f.line(gx0, gy0, gx1, gy0, sw=1.5); f.line(gx0, gy0, gx0, gy1, sw=1.5); f.line(gx1, gy0, gx1, gy1, sw=1.5)
f.path(f'M {tx(16)} {py(100)} L {tx(18)} {py(100)} L {tx(22)} {py(0)} L {tx(24)} {py(0)}', stroke=RED, sw=4)
f.line(tx(20), gy0, tx(20), gy1 + 26, stroke=INK, sw=1.5, dash='5 4'); f.text(tx(20) + 6, gy1 + 40, 'set point 20°C', 12, weight='bold')
f.circle(tx(19), py(75), 7, fill=GOLD, stroke=INK)
f.text(tx(19) - 10, py(75) + 26, '19°C: 75%, 16 mA', 13, 'end', 'bold')
f.text(360, gy0 + 46, 'Room temperature, °C', 13, 'middle', 'bold')
f.text(28, 205, 'Output', 13, 'middle', 'bold')
f.text(690, 205, 'Signal', 13, 'middle', 'bold')
f.save()


# E2 furnace sequence of operation, example times
f = Fig('e2-furnace-sequence', 'Induced draft furnace sequence of operation on a time line, example times', 420)
f.text(360, 28, 'Gas furnace sequence of operation (example times)', 20, 'middle', 'bold')
ax0, ax1, tmax = 170, 700, 420
sx = lambda t: ax0 + t / tmax * (ax1 - ax0)
rows = [('Thermostat R to W', [(0, 300)], INK),
        ('Draft inducer', [(0, 315)], BLUE),
        ('Pressure switch', [(5, 315)], GREEN),
        ('Hot surface igniter', [(20, 40)], RED),
        ('Gas valve', [(37, 300)], GOLD),
        ('Flame sensed (µA DC)', [(39, 300)], GOLD),
        ('Blower (heat speed)', [(69, 390)], BLUE)]
for i, (h, spans, col) in enumerate(rows):
    y = 70 + i * 40
    f.text(ax0 - 10, y + 16, h, 12, 'end', 'bold')
    f.line(ax0, y + 12, ax1, y + 12, stroke=LINE, sw=1)
    for a, b in spans:
        f.rect(sx(a), y + 2, sx(b) - sx(a), 20, fill=col, stroke=INK, sw=1, r=3)
f.line(ax0, 352, ax1, 352, sw=1.5)
for t in range(0, tmax + 1, 60):
    f.line(sx(t), 352, sx(t), 358); f.text(sx(t), 372, f'{t}', 11, 'middle')
f.text((ax0 + ax1) / 2, 392, 'seconds from the call for heat (example times, set by the manufacturer)', 12, 'middle', fill=MUTED)
marks = [(0, 'call'), (300, 'call ends'), (390, 'blower off')]
for t, lab in marks:
    f.line(sx(t), 60, sx(t), 352, stroke=MUTED, sw=1, dash='3 4')
f.text(sx(0) + 4, 58, 'call', 11, fill=MUTED); f.text(sx(300) + 4, 58, 'call ends', 11, fill=MUTED)
f.text(sx(315) + 6, 126, 'postpurge', 11, fill=MUTED); f.text(sx(390) - 6, 322, 'off delay', 11, 'end', fill='#FFFFFF')
f.text(sx(69) + 6, 322, 'on delay', 11, fill='#FFFFFF')
f.save()


# E2 four-zone hydronic ladder diagram, worked example 4
f = Fig('e2-hydronic-ladder', 'Ladder diagram for a four-zone high-temperature hydronic heating system', 700)
f.text(360, 28, 'Four-zone hydronic heating: ladder diagram (example design)', 18, 'middle', 'bold')
L, N = 70, 650
f.line(L, 56, L, 250, sw=2.5); f.line(N, 56, N, 250, sw=2.5)
f.text(L, 50, 'L1  120 V', 13, 'middle', 'bold'); f.text(N, 50, 'N', 13, 'middle', 'bold')


def rungno(y, n):
    f.text(L - 30, y + 4, str(n), 12, 'middle', 'bold', fill=MUTED)


# rung 1 transformer primary
y = 90; rungno(y, 1)
f.line(L, y, 300, y)
f.path(f'M 300 {y} q 8 -14 16 0 q 8 -14 16 0 q 8 -14 16 0 q 8 -14 16 0', stroke=INK)
f.line(364, y, N, y)
f.text(332, y - 20, 'TR1 primary', 12, 'middle', 'bold'); f.text(332, y + 22, '120/24 VAC, 40 VA', 11, 'middle', fill=MUTED)
# rung 2 circulator
y = 150; rungno(y, 2)
f.line(L, y, 200, y); x = f.no(200, y, 'R1-1'); f.line(x, y, 470, y)
f.circle(492, y, 20, fill='#FFFFFF'); f.text(492, y + 5, 'P1', 13, 'middle', 'bold'); f.line(512, y, N, y)
f.text(492, y + 38, 'circulator', 11, 'middle', fill=MUTED)
f.text(N + 8, y + 4, '←8', 11, fill=MUTED)
# rung 3 burner with limit string
y = 215; rungno(y, 3)
f.line(L, y, 110, y); x = f.no(110, y, 'R1-2', w=34); f.line(x, y, 170, y)
x = f.no(170, y, 'LWCO', w=40); f.line(x, y, 236, y)
x = f.nc(236, y, 'HL (MR)', w=40); f.line(x, y, 302, y)
x = f.nc(302, y, 'AQ op', w=40); f.line(x, y, 380, y)
f.rect(380, y - 18, 150, 36, fill='#FFFFFF', stroke=INK, r=4); f.text(455, y + 5, 'burner control', 12, 'middle', 'bold')
f.line(530, y, N, y); f.text(N + 8, y + 4, '←8', 11, fill=MUTED)
f.text(330, y + 32, 'limit string: low water cut-off, manual-reset high limit, operating aquastat', 11, 'middle', fill=MUTED)
# 24 V ladder
R, Cc = 70, 650
f.line(R, 290, R, 640, sw=2.5); f.line(Cc, 290, Cc, 640, sw=2.5)
f.text(R, 284, 'R  24 VAC', 13, 'middle', 'bold'); f.text(Cc, 284, 'C', 13, 'middle', 'bold')
f.text(360, 268, 'TR1 secondary', 12, 'middle', fill=MUTED)
for z in range(4):
    y = 320 + z * 50; rungno(y, 4 + z)
    f.line(R, y, 150, y); x = f.switch(150, y, f'T{z + 1}'); f.line(x, y, 460, y)
    f.coil(482, y, f'ZV{z + 1}', r=20); f.line(502, y, Cc, y)
    f.text(560, y - 8, '7.2 VA', 11, fill=MUTED)
# rung 8 end switches in parallel to R1
y = 535; rungno(y, 8)
xs, xe = 160, 300
f.line(R, y, xs, y)
for k in range(4):
    yy = y + k * 26
    f.line(xs, y, xs, yy); f.no(xs + 20, yy, None, w=34); f.line(xs, yy, xs + 20, yy); f.line(xs + 54, yy, xe, yy); f.line(xe, y, xe, yy)
    f.text(257, yy - 4, f'ES{k + 1}', 10, 'middle')
f.line(xe, y, 460, y); f.coil(482, y, 'R1', r=20); f.line(502, y, Cc, y)
f.text(560, y - 8, '5 VA', 11, fill=MUTED); f.text(560, y + 22, 'contacts in 2, 3', 11, fill=MUTED)
f.text(330, 650, 'End switches close when each zone valve is fully open. Any one energizes R1.', 12, 'middle', fill=MUTED)
f.text(330, 672, 'Load: 4 × 7.2 + 5 = 33.8 VA, so TR1 is 40 VA (worked example 4).', 12, 'middle', 'bold')
f.save()


# E3 ECM types and response to ESP
f = Fig('e3-ecm-types', 'ECM types and how constant airflow and constant torque motors answer rising external static pressure', 420)
f.text(360, 28, 'ECM types and external static pressure', 20, 'middle', 'bold')
types = [('Multi-tap', 'constant torque', '24 VAC on a speed tap'),
         ('Wired', 'constant airflow', '24 VAC signal plug, DIP switches'),
         ('Communicating', 'constant airflow', 'data bus to the control')]
for i, (h, a, b) in enumerate(types):
    y = 64 + i * 108
    f.rect(16, y, 250, 92, fill=PANEL, stroke=LINE)
    f.text(30, y + 28, h, 15, weight='bold'); f.text(30, y + 52, a, 12, weight='bold', fill=BLUE if 'airflow' in a else RED)
    f.text(30, y + 74, b, 11, fill=MUTED)
gx0, gx1, gy0, gy1 = 340, 690, 350, 80
ex = lambda p: gx0 + p / 250 * (gx1 - gx0)
ey = lambda v: gy0 - v / 120 * (gy0 - gy1)
f.line(gx0, gy0, gx1, gy0, sw=1.5); f.line(gx0, gy0, gx0, gy1, sw=1.5)
for p in range(0, 251, 50):
    f.line(ex(p), gy0, ex(p), gy0 + 6); f.text(ex(p), gy0 + 20, f'{p}', 11, 'middle')
for v in (0, 50, 100):
    f.line(gx0 - 6, ey(v), gx0, ey(v)); f.text(gx0 - 10, ey(v) + 4, f'{v}%', 11, 'end')
f.text((gx0 + gx1) / 2, gy0 + 40, 'total external static pressure, Pa', 12, 'middle', 'bold')
# constant airflow: flat 100 then falls past 200 Pa
f.path(f'M {ex(0)} {ey(100)} L {ex(200)} {ey(100)} L {ex(250)} {ey(78)}', stroke=BLUE, sw=4)
# its power rises
f.path(f'M {ex(0)} {ey(55)} Q {ex(150)} {ey(70)} {ex(200)} {ey(100)} L {ex(250)} {ey(104)}', stroke=BLUE, sw=2.5, dash='7 5')
# constant torque: airflow falls
f.path(f'M {ex(0)} {ey(112)} Q {ex(130)} {ey(96)} {ex(250)} {ey(55)}', stroke=RED, sw=4)
f.path(f'M {ex(0)} {ey(62)} L {ex(250)} {ey(60)}', stroke=RED, sw=2.5, dash='7 5')
f.line(ex(125), gy0, ex(125), gy1, stroke=GOLD, sw=1.5, dash='4 4'); f.text(ex(125) + 4, gy1 + 12, '125 Pa example', 11, weight='bold', fill=GOLD)
f.text(ex(132), ey(100) - 8, 'constant airflow', 11, weight='bold', fill=BLUE)
f.text(gx1, ey(55) + 18, 'constant torque', 11, 'end', 'bold', fill=RED)
f.text(gx0 + 8, ey(42), 'solid: airflow   dashed: power', 11, fill=MUTED)
f.text(360, 408, 'Shapes only, not a real motor. Use the equipment fan table.', 11, 'middle', fill=MUTED)
f.save()


# E3 VFD inside, worked example 6
VLL = 480
Vdc = 1.35 * VLL
Vpk = math.sqrt(2) * VLL
vhz = 460 / 60
Vout = vhz * 45
f = Fig('e3-vfd', 'Inside a VFD: converter, DC bus and inverter, with PWM pulses making a sine wave', 470)
f.text(360, 28, 'Inside a variable frequency drive', 20, 'middle', 'bold')
blocks = [(20, 'AC in', f'{VLL} V, 3 phase', PANEL), (170, 'Converter', '6 diodes', TINT), (330, 'DC bus', f'about {Vdc:.0f} to {Vpk:.0f} V', PANEL),
          (490, 'Inverter', '6 IGBTs, PWM', TINT)]
for x, h, s, fl in blocks:
    f.rect(x, 60, 130, 100, fill=fl, stroke=INK if fl == TINT else LINE)
    f.text(x + 65, 98, h, 15, 'middle', 'bold'); f.text(x + 65, 124, s, 11, 'middle', fill=MUTED)
for x in (150, 300, 460, 620):
    f.arrow(x, 110, x + 18, 110, stroke=INK, sw=2.5)
f.circle(668, 110, 30, fill='#FFFFFF', stroke=INK); f.text(668, 116, 'M', 18, 'middle', 'bold')
f.text(668, 160, f'{Vout:.0f} V, 45 Hz', 11, 'middle', 'bold')
# bus capacitor symbol
f.line(380, 150, 380, 176); f.line(366, 176, 394, 176, sw=3); f.line(366, 184, 394, 184, sw=3); f.line(380, 184, 380, 200)
f.text(400, 186, 'capacitors', 11, fill=MUTED)
f.text(185, 186, 'line reactor before', 11, fill=MUTED); f.text(500, 186, 'load reactor after', 11, fill=MUTED)
# PWM pulses and sine
y0 = 340; A = 90
f.text(20, 228, 'PWM: fixed-height pulses, varying width', 14, weight='bold')
f.line(40, y0, 700, y0, stroke=LINE, sw=1)
n = 36
w = (700 - 40) / n
for k in range(n):
    t = (k + 0.5) / n
    s = math.sin(2 * math.pi * t)
    pw = abs(s) * w * 0.92
    if pw < 1:
        continue
    xc = 40 + (k + 0.5) * w
    h = A if s > 0 else -A
    f.rect(xc - pw / 2, y0 - h if h > 0 else y0, pw, abs(h), fill=TINT, stroke=GOLD, sw=1, r=0)
pts = [(40 + 660 * k / 200, y0 - A * 0.9 * math.sin(2 * math.pi * k / 200)) for k in range(201)]
f.path('M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in pts), stroke=RED, sw=3.5)
f.text(700, y0 - A - 6, 'average follows a sine wave', 12, 'end', 'bold', fill=RED)
f.text(360, 456, f'V/Hz {vhz:.2f}: {Vout:.0f} V at 45 Hz. DC bus {Vdc:.0f} V average, {Vpk:.0f} V peak. Example values, worked example 6.', 12, 'middle', fill=MUTED)
f.save()


# E4 PLC parts and scan
f = Fig('e4-plc', 'PLC modules on a rack and the scan cycle', 400)
f.text(360, 28, 'The programmable logic controller', 20, 'middle', 'bold')
mods = [('PS', '24 VDC', PANEL), ('CPU', 'program', GOLD), ('DI', '16 on/off', TINT), ('DO', '16 relay', TINT),
        ('AI', '8 AI, mA', TINT), ('AO', '8 AO, volts', TINT), ('COM', 'BACnet', PANEL)]
f.rect(16, 60, 372, 180, fill='#FFFFFF', stroke=INK, r=6)
for i, (h, s, fl) in enumerate(mods):
    x = 26 + i * 51
    f.rect(x, 74, 46, 150, fill=fl, stroke=INK, sw=1.5, r=3)
    f.text(x + 23, 100, h, 13, 'middle', 'bold')
    for k in range(5):
        f.circle(x + 23, 124 + k * 18, 4, fill='#FFFFFF', stroke=INK, sw=1)
f.text(202, 262, 'Example module set: power supply, CPU, I/O, communication', 11, 'middle', fill=MUTED)
f.lines(202, 292, ['DI: flow, end and status switches', 'DO: start pumps, fans, valves', 'AI: temperature, pressure, humidity',
                   'AO: valves, dampers, ECM and VFD speed'], 12, gap=20, anchor='middle')
cx, cy, rr = 560, 190, 72
f.circle(cx, cy, rr, fill='none', stroke=LINE, sw=10)
steps = [(['1 Read inputs'], -90), (['2 Run', 'program'], 0), (['3 Write outputs'], 90), (['4 Network', 'and HMI'], 180)]
for lab, a in steps:
    ax, ay = cx + rr * math.cos(math.radians(a)), cy + rr * math.sin(math.radians(a))
    f.circle(ax, ay, 9, fill=GOLD, stroke=INK)
    tx = ax + (14 if a == 0 else -14 if a == 180 else 0)
    ty = ay + (-16 if a == -90 else 28 if a == 90 else -4)
    f.lines(tx, ty, lab, 13, gap=17, anchor='start' if a == 0 else 'end' if a == 180 else 'middle', weight='bold')
f.text(cx, cy - 4, 'scan', 16, 'middle', 'bold'); f.text(cx, cy + 16, 'milliseconds', 11, 'middle', fill=MUTED)
f.path(f'M {cx + 46} {cy - 55} A {rr} {rr} 0 0 1 {cx + 66} {cy - 28}', stroke=INK, sw=2, arrow=True)
f.save()


# E4 BAS architecture, worked example 8
f = Fig('e4-bas', 'Building automation system levels, signals and access levels', 470)
f.text(360, 28, 'A building automation system', 20, 'middle', 'bold')
f.rect(190, 56, 260, 56, fill=PANEL, stroke=INK)
f.text(320, 80, 'Front end', 15, 'middle', 'bold'); f.text(320, 100, 'graphics, alarms, trends, schedules', 11, 'middle', fill=MUTED)
f.line(320, 112, 320, 136, sw=2.5)
f.rect(200, 136, 240, 50, fill=TINT, stroke=GOLD)
f.text(320, 158, 'Supervisory controller', 14, 'middle', 'bold'); f.text(320, 176, 'BACnet network', 11, 'middle', fill=MUTED)
f.line(40, 214, 600, 214, stroke=BLUE, sw=4); f.line(320, 186, 320, 214, sw=2.5)
eq = ['AHU', 'Boiler', 'VAV box', 'Chiller']
for i, h in enumerate(eq):
    x = 40 + i * 145
    f.line(x + 60, 214, x + 60, 236, sw=2)
    f.rect(x, 236, 120, 44, fill='#FFFFFF', stroke=INK); f.text(x + 60, 263, h + ' controller', 11, 'middle', 'bold')
fd = [('RH sensor', '4 to 20 mA', '13.6 mA = 60%'), ('Damper', '2 to 10 V', '6 V = 50%'), ('Fan status', 'dry contact', 'on/off'), ('Space temp', 'thermistor', 'resistance')]
for i, (h, s, v) in enumerate(fd):
    x = 40 + i * 145
    f.line(x + 60, 280, x + 60, 304, sw=1.5, dash='4 3')
    f.rect(x, 304, 120, 66, fill=PANEL, stroke=LINE)
    f.text(x + 60, 326, h, 12, 'middle', 'bold'); f.text(x + 60, 344, s, 11, 'middle', fill=BLUE); f.text(x + 60, 361, v, 11, 'middle', fill=MUTED)
f.rect(610, 56, 100, 314, fill='#FFFFFF', stroke=LINE)
f.text(660, 80, 'Access', 13, 'middle', 'bold')
lv = ['Admin', 'Technician', 'Operator', 'View only']
for i, h in enumerate(lv):
    y = 100 + i * 64
    f.rect(620, y, 80, 48, fill=TINT if i == 0 else PANEL, stroke=GOLD if i == 0 else LINE)
    f.text(660, y + 29, h, 11, 'middle', 'bold')
f.text(30, 400, 'Field devices', 13, weight='bold'); f.text(30, 420, 'standard signals', 11, fill=MUTED)
f.text(360, 452, 'Trend at 15 minutes: 35 040 samples per point per year. Example values, worked example 8.', 12, 'middle', fill=MUTED)
f.save()
print('ok')
