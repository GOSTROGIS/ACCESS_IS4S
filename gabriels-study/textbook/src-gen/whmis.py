"""WHMIS 2015 figures built from the real pictograms.

GHS pictograms: UNECE GHS designs (public domain), taken from the
@ghs-hazard-pictograms/assets package (MIT). The biohazardous infectious materials
pictogram is the WHMIS design: black biohazard symbol, white background, round black border.
The symbol outline comes from the U+2623 glyph in DejaVu Sans (free licence).
Label wording is the prescribed WHMIS text for R-410A as it appears on Canadian SDSs.
"""
import re, html
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen

SEMI = chr(59)
SRC = Path(__file__).with_name('ghs-assets')
OUT = Path(__file__).resolve().parent.parent / 'level1' / 'figs'
WH = OUT / 'whmis'
WH.mkdir(parents=True, exist_ok=True)

GHS = {
    'flame': ('physical_hazards_pictograms/ghs02_flammable/GHS-pictogram-flamme.svg', 'Flame'),
    'flame-over-circle': ('physical_hazards_pictograms/ghs03_oxidizing/GHS-pictogram-rondflam.svg', 'Flame over circle'),
    'gas-cylinder': ('physical_hazards_pictograms/ghs04_compressedgas/GHS-pictogram-bottle.svg', 'Gas cylinder'),
    'corrosion': ('physical_hazards_pictograms/ghs05_corrosive/GHS-pictogram-acid.svg', 'Corrosion'),
    'exploding-bomb': ('physical_hazards_pictograms/ghs01_explosive/GHS-pictogram-explos.svg', 'Exploding bomb'),
    'skull-crossbones': ('health_hazards_pictograms/ghs06_toxic/GHS-pictogram-skull.svg', 'Skull and crossbones'),
    'health-hazard': ('health_hazards_pictograms/ghs08_serioushealthhazard/GHS-pictogram-silhouette.svg', 'Health hazard'),
    'exclamation-mark': ('health_hazards_pictograms/ghs07_healthhazard_hazardoustoozonelayer/GHS-pictogram-exclam.svg', 'Exclamation mark'),
    'environment': ('environmental_hazards_pictograms/ghs09_hazardoustotheenvironment/GHS-pictogram-pollu.svg', 'Environment'),
}


def inner(svg_text):
    """Return (viewBox, inner markup) of a pictogram SVG."""
    vb = re.search(r'viewBox="([^"]+)"', svg_text).group(1)
    body = re.sub(r'^.*?<svg[^>]*>', '', svg_text, flags=re.S)
    body = re.sub(r'</svg>\s*$', '', body)
    # style="a:b;c:d" becomes a="b" c="d" so the figure carries no inline CSS
    def attrs(m):
        pairs = [kv.split(':', 1) for kv in m.group(1).split(chr(59)) if ':' in kv]
        return ' '.join(f'{k.strip()}="{v.strip()}"' for k, v in pairs)
    body = re.sub(r'style="([^"]*)"', attrs, body)
    return vb, body


def biohazard():
    t = TTFont('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf')
    gs = t.getGlyphSet()
    name = t.getBestCmap()[0x2623]
    pen = SVGPathPen(gs)
    gs[name].draw(pen)
    b = BoundsPen(gs)
    gs[name].draw(b)
    x0, y0, x1, y1 = b.bounds
    w, h = x1 - x0, y1 - y0
    s = 340 / max(w, h)                      # symbol about 59 percent of the 579 frame
    tx = 289.5 - (x0 + w / 2) * s
    ty = 289.5 + (y0 + h / 2) * s
    body = (f'<circle cx="289.5" cy="289.5" r="270" fill="#fff" stroke="#000" stroke-width="22"/>'
            f'<path transform="translate({tx:.2f} {ty:.2f}) scale({s:.5f} {-s:.5f})" d="{pen.getCommands()}"/>')
    return '0 0 579 579', body


PICTS = {}
for key, (path, label) in GHS.items():
    PICTS[key] = (inner((SRC / path).read_text()), label)
PICTS['biohazard'] = (biohazard(), 'Biohazardous infectious materials')


def standalone(key):
    (vb, body), label = PICTS[key]
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"><title>WHMIS pictogram: {label}</title>{body}</svg>')


for k in PICTS:
    (WH / f'{k}.svg').write_text(standalone(k))


def place(key, x, y, size):
    (vb, body), _ = PICTS[key]
    return f'<svg x="{x}" y="{y}" width="{size}" height="{size}" viewBox="{vb}">{body}</svg>'


def esc(s):
    return html.escape(s, quote=False)


def text(x, y, s, size=16, weight='normal', anchor='start', fill='#1A1512', italic=False):
    st = ' font-style="italic"' if italic else ''
    return f'<text x="{x}" y="{y}" font-family="Arial, Helvetica, sans-serif" font-size="{size}" font-weight="{weight}" text-anchor="{anchor}" fill="{fill}"{st}>{esc(s)}</text>'


# ---------------------------------------------------------------- pictogram chart
CHART = [
    ('flame', 'Flame', ['Flammable gases, aerosols,', 'liquids and solids', 'Pyrophoric and self-heating', 'Water-reactive (flammable gas)', 'Self-reactive, organic peroxides']),
    ('flame-over-circle', 'Flame over circle', ['Oxidizing gases', 'Oxidizing liquids', 'Oxidizing solids']),
    ('gas-cylinder', 'Gas cylinder', ['Gases under pressure:', 'compressed, liquefied,', 'refrigerated liquefied, dissolved', 'Chemicals under pressure']),
    ('corrosion', 'Corrosion', ['Corrosive to metals', 'Skin corrosion', 'Serious eye damage']),
    ('exploding-bomb', 'Exploding bomb', ['Self-reactive substances', 'and mixtures (Types A, B)', 'Organic peroxides (Types A, B)']),
    ('skull-crossbones', 'Skull and crossbones', ['Acute toxicity, oral, dermal', 'or inhalation (Categories 1 to 3)']),
    ('health-hazard', 'Health hazard', ['Respiratory sensitizer', 'Mutagen, carcinogen,', 'reproductive toxicity', 'Target organ toxicity', 'Aspiration hazard']),
    ('exclamation-mark', 'Exclamation mark', ['Acute toxicity (Category 4)', 'Skin and eye irritation', 'Skin sensitizer', 'Target organ toxicity', '(Category 3)']),
    ('biohazard', 'Biohazardous infectious materials', ['Organisms and toxins that', 'cause disease in people', 'or animals']),
]
W, H = 1200, 1180
parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}"><title>The nine WHMIS 2015 hazard pictograms and the hazard classes that use them</title>',
         f'<rect x="0" y="0" width="{W}" height="{H}" fill="#FFFFFF"/>',
         text(W / 2, 46, 'WHMIS 2015 hazard pictograms', 30, 'bold', 'middle')]
for i, (k, name, lines) in enumerate(CHART):
    col, row = i % 3, i // 3
    x, y = 30 + col * 390, 76 + row * 356
    parts.append(f'<rect x="{x}" y="{y}" width="370" height="340" rx="10" fill="#F7F4F1" stroke="#CFC8C1"/>')
    parts.append(place(k, x + 110, y + 12, 150))
    parts.append(text(x + 185, y + 194, name, 21, 'bold', 'middle'))
    for j, ln in enumerate(lines):
        parts.append(text(x + 185, y + 224 + j * 23, ln, 16, anchor='middle', fill='#3A3530'))
parts.append(text(W / 2, H - 18, 'Black symbol, white background, red diamond border. Biohazardous infectious materials uses a round black border.', 17, anchor='middle', fill='#625D58'))
parts.append('</svg>')
(OUT / 'a1-whmis-pictograms.svg').write_text(''.join(parts))

# ---------------------------------------------------------------- supplier label (R-410A teaching example)
W, H = 1200, 820
L = 40, 40, 700, 740                         # label box x, y, w, h
p = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}"><title>A bilingual WHMIS supplier label for an R-410A refrigerant cylinder, with its required elements numbered</title>',
     f'<rect x="0" y="0" width="{W}" height="{H}" fill="#FFFFFF"/>',
     f'<rect x="{L[0]}" y="{L[1]}" width="{L[2]}" height="{L[3]}" rx="6" fill="#FFFFFF" stroke="#1A1512" stroke-width="3"/>']
x0 = L[0] + 28
p.append(text(x0, 100, 'R-410A REFRIGERANT', 34, 'bold'))
p.append(text(x0, 138, 'RÉFRIGÉRANT R-410A', 28, 'bold', fill='#3A3530'))
p.append(f'<line x1="{L[0] + 14}" y1="160" x2="{L[0] + L[2] - 14}" y2="160" stroke="#1A1512" stroke-width="2"/>')
p.append(place('gas-cylinder', x0 - 8, 176, 190))
p.append(text(x0 + 205, 236, 'WARNING', 48, 'bold'))
p.append(text(x0 + 205, 288, 'ATTENTION', 40, 'bold', fill='#3A3530'))
h1 = 'Contains gas under pressure' + SEMI + ' may explode if heated.'
f1 = 'Contient un gaz sous pression' + SEMI + ' peut exploser sous l’effet de la chaleur.'
y = 404
for s, size, fill in [(h1, 20, '#1A1512'), ('May displace oxygen and cause rapid suffocation.', 20, '#1A1512'),
                      (f1, 18, '#3A3530'), ('Peut déplacer l’oxygène et causer rapidement la suffocation.', 18, '#3A3530')]:
    p.append(text(x0, y, s, size, 'bold' if fill == '#1A1512' else 'normal', fill=fill)); y += 30
y += 14
p.append(f'<line x1="{L[0] + 14}" y1="{y - 18}" x2="{L[0] + L[2] - 14}" y2="{y - 18}" stroke="#CFC8C1" stroke-width="2"/>')
for s, size, fill in [('Protect from sunlight. Store in a well-ventilated place.', 19, '#1A1512'),
                      ('Protéger du rayonnement solaire. Stocker dans un endroit bien ventilé.', 17, '#3A3530')]:
    p.append(text(x0, y + 6, s, size, fill=fill)); y += 30
y += 16
p.append(text(x0, y + 6, 'Contents / Contenu : difluoromethane (R-32) 50 %, pentafluoroethane (R-125) 50 %', 16, fill='#3A3530')); y += 30
p.append(text(x0, y + 6, 'Liquid contact can cause frostbite. / Le contact avec le liquide peut causer des gelures.', 16, fill='#3A3530')); y += 40
p.append(f'<rect x="{L[0] + 14}" y="{y - 14}" width="{L[2] - 28}" height="96" rx="4" fill="#F7F4F1"/>')
p.append(text(x0, y + 14, 'Example Refrigerant Supply Ltd.', 19, 'bold'))
p.append(text(x0, y + 40, '100 Example Way, Burnaby BC  V5A 0A0', 17))
p.append(text(x0, y + 64, 'Tel. 604-555-0100', 17))
p.append(text(L[0] + L[2] - 20, H - 24, 'TEACHING EXAMPLE: supplier name and address are fictional', 13, anchor='end', fill='#9E1217'))

callouts = [
    (1, 'Product identifier', 'The name exactly as it is on the SDS', 118),
    (2, 'Pictogram', 'Gas cylinder: gases under pressure', 270),
    (3, 'Signal word', 'Warning (less severe) or Danger', 250),
    (4, 'Hazard statements', 'Prescribed wording for each hazard', 425),
    (5, 'Precautionary statements', 'Prevention, response, storage, disposal', 525),
    (6, 'Supplemental information', 'Allowed, must not contradict the rest', 600),
    (7, 'Initial supplier identifier', 'Canadian manufacturer or importer', 690),
]
anchors = {1: (400, 118), 2: (200, 270), 3: (520, 250), 4: (560, 425), 5: (560, 525), 6: (600, 600), 7: (360, 690)}
for n, title, sub, cy in callouts:
    cx = 800
    ty = 70 + (n - 1) * 102
    ax, ay = anchors[n]
    p.append(f'<path d="M {cx - 18} {ty + 6} L {ax + 30} {ay}" stroke="#D2181F" stroke-width="2" fill="none"/>')
    p.append(f'<circle cx="{ax + 30}" cy="{ay}" r="6" fill="#D2181F"/>')
    p.append(f'<circle cx="{cx}" cy="{ty + 6}" r="17" fill="#D2181F"/>')
    p.append(text(cx, ty + 12, str(n), 18, 'bold', 'middle', '#FFFFFF'))
    p.append(text(cx + 28, ty + 4, title, 20, 'bold'))
    p.append(text(cx + 28, ty + 30, sub, 16, fill='#625D58'))
p.append('</svg>')
(OUT / 'a1-whmis-supplier-label.svg').write_text(''.join(p))

# ---------------------------------------------------------------- workplace label
W, H = 1200, 560
q = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}"><title>A WHMIS workplace label on a spray bottle of coil cleaner decanted from the supplier container</title>',
     f'<rect x="0" y="0" width="{W}" height="{H}" fill="#FFFFFF"/>']
# spray bottle drawing
q.append('<path d="M 150 190 L 150 470 Q 150 500 180 500 L 330 500 Q 360 500 360 470 L 360 190 Q 360 160 330 160 L 180 160 Q 150 160 150 190 Z" fill="#E8F1F8" stroke="#4A4E54" stroke-width="3"/>')
q.append('<path d="M 215 160 L 215 120 L 295 120 L 295 160 Z" fill="#CFC8C1" stroke="#4A4E54" stroke-width="3"/>')
q.append('<rect x="205" y="92" width="100" height="32" rx="6" fill="#4A4E54"/>')
q.append('<rect x="165" y="230" width="180" height="200" rx="4" fill="#FFFFFF" stroke="#1A1512" stroke-width="2"/>')
q.append(place('corrosion', 215, 250, 80))
q.append(text(255, 360, 'COIL CLEANER', 15, 'bold', 'middle'))
q.append(text(255, 382, 'See label at right', 12, anchor='middle', fill='#625D58'))
# enlarged label
X = 470
q.append(f'<rect x="{X}" y="60" width="680" height="440" rx="6" fill="#FFFFFF" stroke="#1A1512" stroke-width="3"/>')
q.append(text(X + 26, 110, 'Alkaline Coil Cleaner (from 20 L supplier pail)', 24, 'bold'))
q.append(place('corrosion', X + 22, 132, 150))
for i, s in enumerate(['Causes severe skin burns and eye damage.', 'Wear chemical splash goggles, face shield', 'and nitrile gloves.', 'Skin or eye contact: rinse with water for', 'several minutes and get first aid.', 'Do not mix with acid cleaners.']):
    q.append(text(X + 190, 160 + i * 30, s, 18))
q.append(f'<line x1="{X + 14}" y1="350" x2="{X + 666}" y2="350" stroke="#CFC8C1" stroke-width="2"/>')
q.append(text(X + 26, 388, 'SDS: service truck binder, tab C, and the shop SDS station', 18, 'bold'))
q.append(text(X + 26, 424, 'Decanted by: J. Smith    Date: 2026-12-07', 17, fill='#3A3530'))
q.append(text(X + 26, 470, 'Teaching example. The hazard and precaution wording here is illustrative.', 14, fill='#9E1217'))
q.append(text(X + 26, 488, 'On the job, copy the wording from the supplier label and the SDS.', 14, fill='#9E1217'))
q.append(text(810, 535, 'Workplace label: product identifier, safe handling information, reference to the SDS', 16, anchor='middle', fill='#625D58'))
q.append('</svg>')
(OUT / 'a1-whmis-workplace-label.svg').write_text(''.join(q))
print('ok', len(PICTS))
