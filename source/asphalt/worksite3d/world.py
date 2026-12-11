"""Read the Metro Vancouver world packs (format 4) shipped with access-trades-world.

A Python port of Assets/ACCESS/Scripts/World/WorldTileReader.cs: a pack ("MVWP") holds up to
10 x 10 one-kilometre tiles, each gzip-compressed. A tile ("MVT1") is a 101 x 101 terrain grid
followed by typed sections. Local x/y are int16 decimetres from the tile's south-west corner in
NAD83(CSRS) UTM 10N (EPSG:3157). Only the sections the work-site maps draw are kept: buildings,
roads, rail, water, land use and land cover. Everything else is skipped by its section length.
"""
import gzip
import io
import json
import math
import os
import struct

WORLD = os.environ.get('ATW_WORLD', '/home/user/access-trades-world/Assets/StreamingAssets/World/MetroVancouver')
NODATA = -32768


class R:
    def __init__(self, b): self.b, self.p = b, 0
    def take(self, n): v = self.b[self.p:self.p + n]; self.p += n; return v
    def u8(self): return self.take(1)[0]
    def i8(self): return struct.unpack('<b', self.take(1))[0]
    def u16(self): return struct.unpack('<H', self.take(2))[0]
    def i16(self): return struct.unpack('<h', self.take(2))[0]
    def u32(self): return struct.unpack('<I', self.take(4))[0]
    def i32(self): return struct.unpack('<i', self.take(4))[0]
    def f32(self): return struct.unpack('<f', self.take(4))[0]
    def s(self): return self.take(self.u8()).decode('utf-8', 'replace')
    def verts(self):
        n = self.u16()
        a = struct.unpack('<%dh' % (2 * n), self.take(4 * n))
        return [(a[2 * i] / 10.0, a[2 * i + 1] / 10.0) for i in range(n)]
    def u16s(self, n): return list(struct.unpack('<%dH' % n, self.take(2 * n)))


def tables():
    t = {}
    for line in open(os.path.join(WORLD, 'tables.txt'), encoding='utf-8'):
        p = line.rstrip('\r\n').split('\t')
        if len(p) < 3: continue
        l = t.setdefault(p[0], [])
        c = int(p[1])
        while len(l) <= c: l.append('')
        l[c] = p[2]
    return t


def _building(r):
    r.take(16)
    flags = r.u8(); h = r.u16() / 10; minh = r.u16() / 10; g = r.i16()
    cls = r.u16(); roof = r.u8(); floors = r.u8(); r.u16(); use = r.u16(); r.u8()
    r.u8(); r.u16(); r.u16(); fr, fg, fb = r.u8(), r.u8(), r.u8(); r.take(3)
    name = r.s(); r.s()
    v = r.verts(); ring_ends = r.u16s(r.u8()); r.u16s(r.u16() * 3); r.u16()
    return dict(flags=flags, h=h, minh=minh, cls=cls, floors=floors, name=name, verts=v, rings=ring_ends)


def _segment(r):
    r.take(16)
    cls = r.u16(); sub = r.u16(); flags = r.u8(); w = r.u16() / 10; level = r.i8()
    name = r.s(); v = r.verts()
    return dict(cls=cls, sub=sub, flags=flags, w=w, level=level, name=name, verts=v)


def _polygon(r):
    cls = r.u16(); r.i16(); v = r.verts(); ring_ends = r.u16s(r.u8()); r.u16s(r.u32() * 3)
    return dict(cls=cls, verts=v, rings=ring_ends)


KEEP = {1: ('buildings', _building), 2: ('roads', _segment), 3: ('rail', _segment),
        4: ('water', _polygon), 5: ('landuse', _polygon), 13: ('landcover', _polygon)}


def parse_tile(raw):
    r = R(raw)
    assert r.take(4) == b'MVT1'
    assert r.u16() == 4
    t = dict(ox=r.i32(), oy=r.i32())
    grid = r.u16(); cell = r.f32()
    t['grid'], t['cell'] = grid, cell
    t['h'] = struct.unpack('<%dh' % (grid * grid), r.take(2 * grid * grid))
    for k, _ in KEEP.values(): t[k] = []
    for _ in range(r.u16()):
        code = r.u8(); ln = r.u32(); end = r.p + ln
        if code in KEEP:
            key, fn = KEEP[code]
            n = r.u32()
            for _ in range(n): t[key].append(fn(r))
            assert r.p == end, f'section {code} length mismatch'
        r.p = end
    return t


_packs = {}


def tile(tx, ty):
    name = f'{math.floor(tx / 10)}_{math.floor(ty / 10)}.mvwpack'
    path = os.path.join(WORLD, 'packs', name)
    if not os.path.exists(path): return None
    if name not in _packs:
        b = open(path, 'rb').read()
        r = R(b)
        assert r.take(4) == b'MVWP' and r.u16() == 4
        idx = {}
        for _ in range(r.u16()):
            x, y, off, ln, raw = r.i32(), r.i32(), r.u32(), r.u32(), r.u32()
            idx[(x, y)] = (off, ln, raw)
        _packs[name] = (b, r.p, idx)
    b, body, idx = _packs[name]
    if (tx, ty) not in idx: return None
    off, ln, rawlen = idx[(tx, ty)]
    raw = gzip.decompress(b[body + off: body + off + ln])
    assert len(raw) == rawlen
    return parse_tile(raw)


def height_at(t, lx, ly):
    """Bilinear terrain height (m, CGVD2013) at metres from the tile's south-west corner; None for nodata."""
    g, c = t['grid'], t['cell']
    fx, fy = lx / c, ly / c
    ci = max(0, min(g - 2, int(math.floor(fx)))); ri = max(0, min(g - 2, int(math.floor(fy))))
    u = max(0.0, min(1.0, fx - ci)); v = max(0.0, min(1.0, fy - ri))
    h = t['h']
    a, b_, d, e = h[ri * g + ci], h[ri * g + ci + 1], h[(ri + 1) * g + ci], h[(ri + 1) * g + ci + 1]
    if NODATA in (a, b_, d, e): return None
    h0 = a + (b_ - a) * u; h1 = d + (e - d) * u
    return (h0 + (h1 - h0) * v) / 10


def world_meta():
    return json.load(open(os.path.join(WORLD, 'world.json'), encoding='utf-8'))
