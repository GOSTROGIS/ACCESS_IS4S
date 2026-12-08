"""Level 2, Line G figures."""
import sys
from pathlib import Path
sys.path.insert(0, '/tmp/tb')
import fig
from fig import *

fig.FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level2/figs')
COP = '#B5651D'

# G1 FLRA form
f = Fig('g1-flra', 'A field level risk assessment card: task steps, hazards and controls', 470)
f.text(360, 28, 'Field level risk assessment (FLRA)', 20, 'middle', 'bold')
f.rect(30, 46, 660, 70, fill=PANEL)
f.lines(46, 70, ['Job: replace condensing unit on roof, walk-in freezer   Date / time / crew: ________', 'Site hazards briefing received   Permits: hot work, roof access   Muster point: ________'], 13)
cols = [('Task step', 30, 200), ('Hazards', 230, 220), ('Controls', 450, 240)]
for h, x, w in cols:
    f.rect(x, 126, w, 30, fill=INK, stroke=INK, r=0); f.text(x + 10, 146, h, 14, 'start', 'bold', '#FFFFFF')
rows = [
    ('Recover charge', 'pressurized refrigerant, cold burns', 'gloves, glasses, rated cylinder, scale'),
    ('Lift unit to roof', 'falling load, struck by, overhead lines', 'crane plan, tag lines, exclusion zone'),
    ('Work at roof edge', 'fall from height', 'guardrail or fall protection plan'),
    ('Braze new lines', 'fire, fumes, burns', 'hot work permit, extinguisher, fire watch'),
    ('Wire disconnect', 'electrical shock, arc', 'lock-out and tag-out, test before touch'),
]
for i, (a, b, c) in enumerate(rows):
    y = 156 + i * 46
    for (h, x, w), t in zip(cols, (a, b, c)):
        f.rect(x, y, w, 46, fill='#FFFFFF' if i % 2 else PANEL, stroke=LINE, r=0)
        f.text(x + 10, y + 28, t, 12, 'start', 'bold' if x == 30 else 'normal')
f.rect(30, 400, 660, 56, fill=TINT, stroke=GOLD)
f.lines(44, 422, ['Every crew member reviews and signs before work starts. Redo it when the job, the crew or', 'the conditions change, for example weather, another trade arriving, or a new task.'], 13)
f.save()

# G2 low temperature system
f = Fig('g2-lowtemp-system', 'A low temperature walk-in freezer system with its components and accessories', 470)
f.text(360, 28, 'Low temperature system: components and accessories', 18, 'middle', 'bold')
f.rect(30, 60, 300, 330, fill='#DDE8FF', stroke=INK, sw=5)
f.text(180, 84, 'FREEZER  -23 °C', 15, 'middle', 'bold', BLUE)
f.rect(70, 110, 220, 70, fill='#FFFFFF', stroke=BLUE)
f.text(180, 140, 'Evaporator (unit cooler)', 13, 'middle', 'bold'); f.text(180, 158, 'fans, defrost heaters, DTFD', 11, 'middle')
f.rect(110, 210, 80, 30, fill=TINT, stroke=INK, r=4); f.text(150, 230, 'TXV', 12, 'middle', 'bold')
f.rect(110, 300, 120, 30, fill=PANEL, stroke=INK, r=4); f.text(170, 320, 'box thermostat', 11, 'middle', 'bold')
f.rect(400, 60, 290, 330, fill='#FFF8E6', stroke=GOLD, sw=3)
f.text(545, 84, 'Condensing unit (outdoors)', 14, 'middle', 'bold')
f.circle(470, 150, 34, fill=GOLD, stroke=INK); f.text(470, 155, 'COMP', 12, 'middle', 'bold')
f.rect(560, 110, 110, 70, fill='#FAE8E9', stroke=RED); f.text(615, 142, 'Condenser', 12, 'middle', 'bold'); f.text(615, 160, 'air or water', 11, 'middle')
f.rect(560, 210, 110, 40, fill=PANEL, stroke=INK, r=14); f.text(615, 235, 'Receiver', 12, 'middle', 'bold')
f.rect(420, 210, 90, 40, fill=PANEL, stroke=INK, r=14); f.text(465, 228, 'Suction', 11, 'middle', 'bold'); f.text(465, 242, 'accumulator', 10, 'middle')
f.rect(420, 280, 120, 30, fill='#FFFFFF', stroke=INK, r=4); f.text(480, 300, 'HP / LP / oil', 11, 'middle', 'bold')
# lines
f.path('M 290 130 L 360 130 L 360 230 L 420 230', stroke=BLUE, sw=4, arrow=True)
f.path('M 465 210 L 465 184', stroke=BLUE, sw=4, arrow=True)
f.path('M 504 150 L 560 150', stroke=RED, sw=4, arrow=True)
f.path('M 615 180 L 615 210', stroke=RED, sw=3, arrow=True)
f.path('M 615 250 L 615 350 L 380 350 L 380 225 L 190 225', stroke=RED, sw=3, arrow=True)
for x, lab in ((560, 'filter drier'), (500, 'sight glass'), (440, 'LLSV')):
    f.rect(x - 16, 342, 32, 16, fill='#FFFFFF', stroke=INK, r=3)
    f.text(x, 376, lab, 10, 'middle')
f.text(330, 120, 'suction', 11, 'middle', fill=BLUE); f.text(330, 216, 'liquid', 11, 'middle', fill=RED)
f.rect(30, 404, 660, 56, fill=PANEL)
f.lines(44, 426, ['Low temperature adds: electric or hot gas defrost, heated drain line, fan delay, often an accumulator,', 'crankcase heater, and a compressor rated for low temperature. Service valves at both ends of each line.'], 12)
f.save()

# G2 placement
f = Fig('g2-placement', 'Placing a condensing unit and a walk-in: clearances, access, utilities, insulated floor and levelling', 450)
f.text(360, 28, 'Equipment placement', 20, 'middle', 'bold')
# condensing unit with clearances
f.rect(80, 120, 160, 110, fill=PANEL, stroke=INK)
f.text(160, 170, 'condensing', 12, 'middle', 'bold'); f.text(160, 186, 'unit', 12, 'middle', 'bold')
f.rect(40, 80, 240, 190, fill='none', stroke=GREEN, sw=2, dash='6 4')
f.text(160, 72, 'service and airflow clearance (from the manual)', 11, 'middle', 'bold', GREEN)
f.rect(70, 230, 180, 14, fill=MUTED, stroke=INK, r=1); f.text(160, 262, 'level pad or rails, vibration isolators', 11, 'middle')
f.lines(40, 300, ['Clear air in and out, no recirculation', 'Access for service on the panel side', 'Disconnect within sight', 'Away from windows, intakes, snow drift'], 12)
# walk-in floor section
f.rect(380, 90, 300, 150, fill='#DDE8FF', stroke=INK, sw=4)
f.text(530, 130, 'freezer box', 14, 'middle', 'bold', BLUE)
f.rect(380, 240, 300, 26, fill=GOLD, stroke=INK, r=0); f.text(530, 258, 'insulated floor panels', 11, 'middle', 'bold')
f.rect(380, 266, 300, 16, fill=PANEL, stroke=INK, r=0); f.text(530, 278, 'vapour barrier on warm side', 10, 'middle')
f.rect(380, 282, 300, 30, fill=MUTED, stroke=INK, r=0); f.text(530, 302, 'slab, with frost protection below if needed', 10, 'middle', fill='#FFFFFF')
f.line(370, 90, 370, 312, stroke=RED, sw=1); f.text(364, 200, 'level', 11, 'end', 'bold', RED)
f.lines(380, 340, ['Check the floor is level so doors seal and', 'condensate drains to the drain. Confirm power,', 'drains and space before equipment arrives.', 'Follow drawings, specifications and codes.'], 12)
f.save()

# G2 material take-off
f = Fig('g2-takeoff', 'A material take-off sheet for the refrigerant piping of one walk-in', 400)
f.text(360, 28, 'Material take-off: piping for one walk-in', 18, 'middle', 'bold')
heads = [('Item', 30, 250), ('Size', 280, 90), ('Qty', 370, 80), ('Unit', 450, 80), ('Note', 530, 160)]
for h, x, w in heads:
    f.rect(x, 46, w, 30, fill=INK, stroke=INK, r=0); f.text(x + 8, 66, h, 13, 'start', 'bold', '#FFFFFF')
rows = [('ACR copper, hard, suction', '7/8 in', '3', 'length', '6.1 m lengths'),
        ('ACR copper, hard, liquid', '3/8 in', '3', 'length', '6.1 m lengths'),
        ('Long radius elbows 90', '7/8 in', '6', 'each', 'from drawing'),
        ('Pipe insulation, closed cell', '7/8 in', '10', 'piece', '1.83 m pieces'),
        ('Pipe supports and clamps', '7/8 in', '10', 'each', 'spacing per spec'),
        ('Filter drier, sight glass, LLSV', '3/8 in', '1 each', 'each', 'match unit'),
        ('Brazing alloy, nitrogen', '-', '1', 'lot', 'consumables')]
for i, r in enumerate(rows):
    y = 76 + i * 36
    for (h, x, w), t in zip(heads, r):
        f.rect(x, y, w, 36, fill='#FFFFFF' if i % 2 else PANEL, stroke=LINE, r=0)
        f.text(x + 8, y + 23, t, 12)
f.rect(30, 340, 660, 48, fill=TINT, stroke=GOLD)
f.lines(44, 360, ['Example quantities for a 15 m run plus 10% allowance. Count from the drawing, add a stated', 'allowance for waste, and round up to the units the supplier sells.'], 12)
f.save()
print('ok')
