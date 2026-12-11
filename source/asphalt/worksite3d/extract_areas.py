"""Cut map areas for the 3D work-site simulator out of the Metro Vancouver world packs.

    python3 source/asphalt/worksite3d/extract_areas.py OUT_DIR

Each area is a square around a real road run or construction lot. It keeps building footprints
and heights, roads (as surfaces buffered to their published or default widths, plus centre
lines), rail, water, land use and land cover, reprojected from NAD83(CSRS) UTM 10N to WGS84.
A paving area also records its "work line": the longest straight run of the named road near the
given point. A lot area records the lot polygon. Sources: OpenStreetMap contributors and
Overture Maps Foundation (ODbL); NRCan CanElevation (OGL-Canada) for ground heights.
"""
import json
import math
import os
import sys

from pyproj import Transformer
from shapely.geometry import LineString, Polygon, box, mapping, Point
from shapely.ops import unary_union

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import world  # noqa: E402

OUT = sys.argv[1] if len(sys.argv) > 1 else 'areas'
os.makedirs(OUT, exist_ok=True)
T = world.tables()
META = world.world_meta()
FWD = Transformer.from_crs('EPSG:4326', 'EPSG:3157', always_xy=True)
INV = Transformer.from_crs('EPSG:3157', 'EPSG:4326', always_xy=True)
DEFAULT_W = META['defaults']['roadWidth_m']
SITES = {s['id'][:8]: s for s in json.load(open(os.path.join(world.WORLD, 'earthwork-sites.json')))['sites']}

AREAS = [
    # id, title, municipality as named in the data's surroundings, kind, road name or lot id, lon, lat
    dict(id='annacis', title='Annacis Parkway, Annacis Island (Delta)', kind='road', road='Annacis Parkway', lon=-122.92425, lat=49.18947),
    dict(id='river-road', title='River Road, Richmond', kind='road', road='River Road', lon=-122.98066, lat=49.15307),
    dict(id='lougheed', title='Lougheed Highway, Burnaby', kind='road', road='Lougheed Highway', lon=-123.01848, lat=49.26597),
    dict(id='still-creek', title='Still Creek Avenue, Burnaby', kind='road', road='Still Creek Avenue', lon=-122.98981, lat=49.26079),
    dict(id='264-street', title='264 Street, Langley Township', kind='road', road='264 Street', lon=-122.4927, lat=49.06353),
    dict(id='portside', title='Portside Road, Richmond', kind='road', road='Portside Road', lon=-123.03382, lat=49.15454),
    dict(id='lot-surrey', title='Construction lot, Surrey', kind='lot', lot='62202bce'),
    dict(id='lot-burnaby', title='Construction lot, Burnaby', kind='lot', lot='1bb7f5b6'),
    dict(id='lot-langley', title='Construction lot, Langley', kind='lot', lot='daea9139'),
]
HALF = 380          # metres either side of the centre


def to_ll(x, y):
    lon, lat = INV.transform(x, y)
    return [round(lon, 6), round(lat, 6)]


def ring_ll(coords):
    return [to_ll(x, y) for x, y in coords]


def geom_ll(g):
    if g.is_empty:
        return None
    if g.geom_type == 'Polygon':
        return {'type': 'Polygon', 'coordinates': [ring_ll(g.exterior.coords)] + [ring_ll(i.coords) for i in g.interiors]}
    if g.geom_type == 'MultiPolygon':
        return {'type': 'MultiPolygon', 'coordinates': [[ring_ll(p.exterior.coords)] + [ring_ll(i.coords) for i in p.interiors] for p in g.geoms]}
    if g.geom_type == 'LineString':
        return {'type': 'LineString', 'coordinates': ring_ll(g.coords)}
    if g.geom_type == 'MultiLineString':
        return {'type': 'MultiLineString', 'coordinates': [ring_ll(l.coords) for l in g.geoms]}
    return None


def polygon_of(verts, ring_ends, ox, oy):
    pts = [(ox + x, oy + y) for x, y in verts]
    ends = list(ring_ends) or [len(pts)]
    rings, s = [], 0
    for e in ends:
        rings.append(pts[s:e]); s = e
    rings = [r for r in rings if len(r) >= 3]
    if not rings:
        return None
    try:
        return Polygon(rings[0], rings[1:]).buffer(0)
    except Exception:
        return None


def straight_run(lines, near):
    """Longest run along named centre lines whose bearing changes under 3 degrees per vertex."""
    best = None
    for l in lines:
        v = list(l.coords); start = 0; prev = None
        for i in range(1, len(v)):
            b = math.atan2(v[i][1] - v[i - 1][1], v[i][0] - v[i - 1][0])
            if prev is not None and abs((b - prev + math.pi) % (2 * math.pi) - math.pi) > math.radians(3):
                start = i - 1
            prev = b
            seg = LineString(v[start:i + 1])
            if seg.length >= 120 and (best is None or seg.length > best.length) and seg.distance(near) < 400:
                best = seg
    return best


def extract(a):
    if a['kind'] == 'lot':
        s = SITES[a['lot']]
        lot = Polygon([(s['ox'] + x, s['oy'] + y) for x, y in zip(s['xs'], s['ys'])])
        cx, cy = lot.centroid.x, lot.centroid.y
    else:
        cx, cy = FWD.transform(a['lon'], a['lat'])
    clip = box(cx - HALF, cy - HALF, cx + HALF, cy + HALF)
    feats = {k: [] for k in ('buildings', 'roads', 'roadlines', 'rail', 'water', 'landuse', 'landcover')}
    road_surfaces, named = {}, []
    ground = []
    for tx in range(int((cx - HALF) // 1000), int((cx + HALF) // 1000) + 1):
        for ty in range(int((cy - HALF) // 1000), int((cy + HALF) // 1000) + 1):
            t = world.tile(tx, ty)
            if not t:
                continue
            ox, oy = t['ox'], t['oy']
            gx, gy = cx - ox, cy - oy
            if 0 <= gx <= 1000 and 0 <= gy <= 1000:
                h = world.height_at(t, gx, gy)
                if h is not None:
                    ground.append(h)
            for b in t['buildings']:
                if b['flags'] & 32 or b['flags'] & 128:     # underground, or drawn by its parts
                    continue
                p = polygon_of(b['verts'], b['rings'], ox, oy)
                if p is None or not p.intersects(clip):
                    continue
                p = p.intersection(clip)
                h = b['h'] or (b['floors'] * 3.0 if b['floors'] else 6.0)
                g = geom_ll(p)
                if g:
                    feats['buildings'].append({'type': 'Feature', 'geometry': g, 'properties': {'h': round(h, 1), 'base': round(b['minh'], 1)}})
            for r in t['roads']:
                if len(r['verts']) < 2:
                    continue
                line = LineString([(ox + x, oy + y) for x, y in r['verts']])
                if not line.intersects(clip):
                    continue
                cls = T['roadClass'][r['cls']]
                sub = T['roadSubclass'][r['sub']] if r['sub'] < len(T['roadSubclass']) else ''
                w = r['w'] or DEFAULT_W.get(cls, 5.0)
                key = 'path' if cls in ('footway', 'cycleway', 'path', 'steps', 'pedestrian', 'bridleway', 'sidewalk', 'crosswalk') or sub in ('sidewalk', 'crosswalk') else ('major' if cls in ('motorway', 'trunk', 'primary', 'secondary') else 'minor')
                if r['flags'] & 2:      # tunnel
                    continue
                road_surfaces.setdefault(key, []).append(line.buffer(w / 2, cap_style=2, join_style=2))
                cl = line.intersection(clip)
                g = geom_ll(cl)
                if g:
                    feats['roadlines'].append({'type': 'Feature', 'geometry': g, 'properties': {'name': r['name'], 'cls': cls, 'w': w, 'bridge': bool(r['flags'] & 1)}})
                if a['kind'] == 'road' and r['name'] == a['road'] and r['level'] == 0:
                    named.append((line, w))
            for r in t['rail']:
                line = LineString([(ox + x, oy + y) for x, y in r['verts']]) if len(r['verts']) > 1 else None
                if line is not None and line.intersects(clip):
                    g = geom_ll(line.intersection(clip))
                    if g:
                        feats['rail'].append({'type': 'Feature', 'geometry': g, 'properties': {}})
            for key in ('water', 'landuse', 'landcover'):
                table = {'water': 'waterClass', 'landuse': 'landuseClass', 'landcover': 'landcoverClass'}[key]
                for p in t[key]:
                    poly = polygon_of(p['verts'], p['rings'], ox, oy)
                    if poly is None or not poly.intersects(clip):
                        continue
                    g = geom_ll(poly.intersection(clip))
                    if g:
                        feats[key].append({'type': 'Feature', 'geometry': g, 'properties': {'cls': T[table][p['cls']]}})
    for key, polys in road_surfaces.items():
        u = unary_union(polys).intersection(clip)
        g = geom_ll(u)
        if g:
            feats['roads'].append({'type': 'Feature', 'geometry': g, 'properties': {'kind': key}})
    out = {'id': a['id'], 'title': a['title'], 'kind': a['kind'], 'center': to_ll(cx, cy),
           'bbox': to_ll(cx - HALF, cy - HALF) + to_ll(cx + HALF, cy + HALF),
           'groundM': round(sum(ground) / len(ground), 1) if ground else None,
           'layers': {k: {'type': 'FeatureCollection', 'features': v} for k, v in feats.items()}}
    if a['kind'] == 'road':
        run = straight_run([l for l, _ in named], Point(cx, cy))
        if run is None:
            raise SystemExit(f"{a['id']}: no straight run of {a['road']} found")
        w = max(w for l, w in named if l.distance(run) < 1)
        out['workline'] = {'road': a['road'], 'widthM': w, 'lengthM': round(run.length, 1), 'coordinates': ring_ll(run.coords)}
    else:
        out['lot'] = {'areaM2': round(lot.area), 'coordinates': ring_ll(list(lot.exterior.coords)), 'source': 'Overture Maps land use, subtype construction'}
    path = os.path.join(OUT, a['id'] + '.json')
    json.dump(out, open(path, 'w'), separators=(',', ':'))
    n = {k: len(v) for k, v in feats.items()}
    print(a['id'], os.path.getsize(path) // 1024, 'KB', n, out.get('workline', {}).get('lengthM', ''), out.get('lot', {}).get('areaM2', ''))
    return out


index = []
for a in AREAS:
    o = extract(a)
    index.append({k: o[k] for k in ('id', 'title', 'kind', 'center', 'bbox')})
json.dump({'attribution': META['attribution'][:2], 'areas': index}, open(os.path.join(OUT, 'index.json'), 'w'), indent=1)
