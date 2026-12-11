"""Assemble programs/asphalt-paving/curriculum/work-site-3d (the 3D work-site simulator).

    python3 source/asphalt/worksite3d/build.py [--models] [--textures]

Inputs (attached repositories): access-trades-world (models, rigs, materials, Metro Vancouver
world packs, SkilledTradesBC skill list) and SLIPCURVE (MapLibre GL distribution). Tools:
Blender 4 (model conversion and texture baking), glTF-Transform (meshopt compression),
esbuild-bundled Three.js (built separately into NODE_DIR/three-bundle.js).
Without --models / --textures the existing converted models and textures are kept.
"""
import json
import os
import shutil
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
DEST = os.path.join(REPO, 'programs', 'asphalt-paving', 'curriculum', 'work-site-3d')
SLIPCURVE = os.environ.get('SLIPCURVE', '/home/user/slipcurve')
NODE_DIR = os.environ.get('WS3D_NODE', '/tmp/claude-0/s/871045476010/scratchpad/nm3')
TMP = os.environ.get('WS3D_TMP', '/tmp/claude-0/s/871045476010/scratchpad/ws3d')
os.makedirs(TMP, exist_ok=True)
for d in ('lib', 'models', 'textures', 'areas', 'data'):
    os.makedirs(os.path.join(DEST, d), exist_ok=True)


def run(cmd, **kw):
    print('$', ' '.join(cmd)[:160])
    subprocess.run(cmd, check=True, **kw)


# libraries
shutil.copy(os.path.join(SLIPCURVE, 'vendor/maplibre/maplibre-gl.js'), os.path.join(DEST, 'lib/maplibre-gl.js'))
shutil.copy(os.path.join(SLIPCURVE, 'vendor/maplibre/maplibre-gl.css'), os.path.join(DEST, 'lib/maplibre-gl.css'))
shutil.copy(os.path.join(SLIPCURVE, 'vendor/maplibre/LICENSE.txt'), os.path.join(DEST, 'lib/maplibre-LICENSE.txt'))
shutil.copy(os.path.join(NODE_DIR, 'three-bundle.js'), os.path.join(DEST, 'lib/three-bundle.js'))
shutil.copy(os.path.join(NODE_DIR, 'node_modules/three/LICENSE'), os.path.join(DEST, 'lib/three-LICENSE.txt'))

# models: Blender -> GLB -> glTF-Transform dedup + meshopt
if '--models' in sys.argv:
    raw = os.path.join(TMP, 'glb-raw')
    shutil.rmtree(raw, ignore_errors=True)
    run(['blender', '-b', '--python', os.path.join(HERE, 'blender_models.py'), '--', raw], stdout=subprocess.DEVNULL)
    gt = os.path.join(NODE_DIR, 'node_modules/.bin/gltf-transform')
    for f in sorted(os.listdir(raw)):
        if not f.endswith('.glb'):
            continue
        tmp = os.path.join(TMP, 'dedup.glb')
        run([gt, 'dedup', os.path.join(raw, f), tmp], stdout=subprocess.DEVNULL)
        run([gt, 'meshopt', tmp, os.path.join(DEST, 'models', f), '--level', 'medium'], stdout=subprocess.DEVNULL)
    shutil.copy(os.path.join(raw, '_blender.json'), os.path.join(TMP, '_blender.json'))

# catalogue: asset list + Blender summary (sizes, joints in browser coordinates)
assets = json.load(open(os.path.join(HERE, 'assets.json')))
summary = {s['id']: s for s in json.load(open(os.path.join(TMP, '_blender.json')))}
cat = {'groups': assets['groups'], 'assets': []}
for a in assets['assets']:
    s = summary[a['id']]
    cat['assets'].append(dict(a, file='models/' + a['id'] + '.glb', size=s['size'], min=s['min'], max=s['max'], joints=s['joints'],
                              bytes=os.path.getsize(os.path.join(DEST, 'models', a['id'] + '.glb'))))
json.dump(cat, open(os.path.join(DEST, 'data/catalogue.json'), 'w'), separators=(',', ':'))

# textures: Blender bake -> JPEG
if '--textures' in sys.argv:
    tex = os.path.join(TMP, 'tex')
    run(['blender', '-b', '--python', os.path.join(HERE, 'blender_textures.py'), '--', tex, '1024'], stdout=subprocess.DEVNULL)
    from PIL import Image
    for f in os.listdir(tex):
        if f.endswith('.png'):
            Image.open(os.path.join(tex, f)).convert('RGB').save(os.path.join(DEST, 'textures', f[:-4] + '.jpg'), quality=86, optimize=True)
    shutil.copy(os.path.join(tex, '_tiles.json'), os.path.join(DEST, 'data/textures.json'))

# map areas and textbook knowledge
run([sys.executable, os.path.join(HERE, 'extract_areas.py'), os.path.join(DEST, 'areas')])
run([sys.executable, os.path.join(HERE, 'extract_knowledge.py'), os.path.join(DEST, 'data/knowledge.json')])
print('built', DEST)
