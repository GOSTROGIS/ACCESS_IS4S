"""Tiny SVG helper for the textbook figures. House style from SPEC.md."""
from pathlib import Path
from xml.sax.saxutils import escape

FIGS = Path('/home/claude/access_is4s/gabriels-study/textbook/level1/figs')
INK, MUTED, LINE, PANEL, TINT = '#1A1512', '#625D58', '#CFC8C1', '#F7F4F1', '#FFF8E6'
GOLD, RED, BLUE, GREEN = '#FFBC00', '#D2181F', '#16338C', '#1D5E2C'
FONT = 'Arial, Helvetica, sans-serif'


class Fig:
    def __init__(self, name, title, h=400, w=720):
        self.name, self.title, self.h, self.w, self.el = name, title, h, w, []
        self.markers = set()

    def add(self, s):
        self.el.append(s)
        return self

    def text(self, x, y, s, size=14, anchor='start', weight='normal', fill=INK, italic=False):
        st = ' font-style="italic"' if italic else ''
        return self.add(f'<text x="{x}" y="{y}" font-family="{FONT}" font-size="{size}" '
                        f'text-anchor="{anchor}" font-weight="{weight}" fill="{fill}"{st}>{escape(s)}</text>')

    def lines(self, x, y, rows, size=14, gap=None, **kw):
        gap = gap or size + 5
        for i, r in enumerate(rows):
            self.text(x, y + i * gap, r, size, **kw)
        return self

    def rect(self, x, y, w, h, fill=PANEL, stroke=LINE, sw=2, r=6, dash=None):
        d = f' stroke-dasharray="{dash}"' if dash else ''
        return self.add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" '
                        f'stroke="{stroke}" stroke-width="{sw}"{d}/>')

    def circle(self, cx, cy, r, fill='#FFFFFF', stroke=INK, sw=2):
        return self.add(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')

    def line(self, x1, y1, x2, y2, stroke=INK, sw=2, dash=None, arrow=False):
        d = f' stroke-dasharray="{dash}"' if dash else ''
        m = ''
        if arrow:
            mid = self._marker(stroke)
            m = f' marker-end="url(#{mid})"'
        return self.add(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{stroke}" '
                        f'stroke-width="{sw}"{d}{m}/>')

    def path(self, d, stroke=INK, sw=2, fill='none', dash=None, arrow=False):
        da = f' stroke-dasharray="{dash}"' if dash else ''
        m = ''
        if arrow:
            m = f' marker-end="url(#{self._marker(stroke)})"'
        return self.add(f'<path d="{d}" stroke="{stroke}" stroke-width="{sw}" fill="{fill}"{da}{m}/>')

    def poly(self, pts, fill=PANEL, stroke=INK, sw=2):
        p = ' '.join(f'{x},{y}' for x, y in pts)
        return self.add(f'<polygon points="{p}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')

    def _marker(self, colour):
        mid = 'arr' + colour.strip('#')
        self.markers.add((mid, colour))
        return mid

    def arrow(self, x1, y1, x2, y2, stroke=INK, sw=2, dash=None):
        return self.line(x1, y1, x2, y2, stroke, sw, dash, arrow=True)

    def label(self, x, y, tx, ty, s, size=13, anchor='start'):
        """Leader line from point (x, y) to text at (tx, ty)."""
        self.line(x, y, tx, ty - 4, stroke=MUTED, sw=1.2)
        self.circle(x, y, 2.5, fill=MUTED, stroke=MUTED, sw=1)
        return self.text(tx + (4 if anchor == 'start' else -4), ty, s, size, anchor)

    # electrical symbols on a horizontal wire at height y, starting at x
    def no(self, x, y, lab=None, w=30):
        self.line(x, y, x + 10, y)
        self.line(x + 10, y - 12, x + 10, y + 12)
        self.line(x + w - 10, y - 12, x + w - 10, y + 12)
        self.line(x + w - 10, y, x + w, y)
        if lab:
            self.text(x + w / 2, y - 18, lab, 13, 'middle')
        return x + w

    def nc(self, x, y, lab=None, w=30):
        self.no(x, y, None, w)
        self.line(x + 6, y + 14, x + w - 6, y - 14)
        if lab:
            self.text(x + w / 2, y - 18, lab, 13, 'middle')
        return x + w

    def switch(self, x, y, lab=None, closed=False, w=44):
        self.circle(x + 6, y, 3, fill=INK)
        self.circle(x + w - 6, y, 3, fill=INK)
        if closed:
            self.line(x + 6, y, x + w - 6, y)
        else:
            self.line(x + 6, y, x + w - 8, y - 14)
        if lab:
            self.text(x + w / 2, y - 22 if not closed else y - 12, lab, 13, 'middle')
        return x + w

    def coil(self, cx, y, lab, r=17, fill='#FFFFFF'):
        self.circle(cx, y, r, fill=fill)
        return self.text(cx, y + 5, lab, 13 if len(lab) < 4 else 11, 'middle', 'bold')

    def resistor(self, x, y, lab=None, w=50):
        pts = [(x, y)]
        n = 6
        step = w / n
        for i in range(n):
            pts.append((x + step * (i + 0.5), y + (-8 if i % 2 == 0 else 8)))
        pts.append((x + w, y))
        d = 'M ' + ' L '.join(f'{a:.1f} {b:.1f}' for a, b in pts)
        self.path(d)
        if lab:
            self.text(x + w / 2, y - 16, lab, 13, 'middle')
        return x + w

    def fuse(self, x, y, lab=None, w=36):
        self.rect(x, y - 7, w, 14, fill='#FFFFFF', stroke=INK, sw=2, r=2)
        self.line(x, y, x + w, y, sw=1.5)
        if lab:
            self.text(x + w / 2, y - 14, lab, 13, 'middle')
        return x + w

    def ground(self, x, y):
        self.line(x, y, x, y + 10, stroke=GREEN)
        for i, hw in enumerate((14, 9, 4)):
            self.line(x - hw, y + 10 + i * 5, x + hw, y + 10 + i * 5, stroke=GREEN)
        return self

    def save(self):
        defs = ''
        if self.markers:
            ms = ''.join(f'<marker id="{m}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="12" '
                         f'markerHeight="12" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" '
                         f'fill="{c}"/></marker>' for m, c in sorted(self.markers))
            defs = f'<defs>{ms}</defs>'
        body = '\n'.join(self.el)
        svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w} {self.h}" width="{self.w}" '
               f'height="{self.h}"><title>{escape(self.title)}</title>{defs}'
               f'<rect width="{self.w}" height="{self.h}" fill="#FFFFFF"/>\n{body}\n</svg>\n')
        for bad in (';', '—', '–'):
            assert bad not in svg, (self.name, bad)
        FIGS.mkdir(parents=True, exist_ok=True)
        (FIGS / f'{self.name}.svg').write_text(svg, encoding='utf-8')
        return self.name


def sheet(names, out='/tmp/tb/sheet.png', cols=2, width=720):
    """Render figures to one contact sheet for review."""
    import subprocess
    from PIL import Image
    ims = []
    for n in names:
        png = f'/tmp/tb/{n}.png'
        subprocess.run(['rsvg-convert', '-w', str(width), str(FIGS / f'{n}.svg'), '-o', png], check=True)
        ims.append(Image.open(png))
    rows = [ims[i:i + cols] for i in range(0, len(ims), cols)]
    W = cols * width + (cols - 1) * 10
    H = sum(max(i.height for i in r) for r in rows) + 10 * (len(rows) - 1)
    o = Image.new('RGB', (W, H), (120, 120, 120))
    y = 0
    for r in rows:
        x = 0
        for i in r:
            o.paste(i, (x, y))
            x += width + 10
        y += max(i.height for i in r) + 10
    o.save(out)
    return out
