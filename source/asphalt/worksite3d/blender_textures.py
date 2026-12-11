"""Bake tileable ground textures for the 3D work-site simulator with Blender (Cycles, headless).

    blender -b --python source/asphalt/worksite3d/blender_textures.py -- OUT_DIR [SIZE]

Each texture is a procedural Blender material baked to a seamless square image. Seamlessness
comes from sampling 4D noise on a torus: u and v (0..1) become (cos 2πu, sin 2πu, cos 2πv) with
sin 2πv as the fourth dimension, so the left/right and top/bottom edges meet exactly.
Every image represents a fixed ground size (TILE_M below), which the browser uses for UV scale.
"""
import math
import os
import sys

import bpy

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
OUT = argv[0] if argv else 'textures'
SIZE = int(argv[1]) if len(argv) > 1 else 1024
os.makedirs(OUT, exist_ok=True)

# name: (metres per tile, base colour, speckle colour, speckle scale, speckle amount, roughness, grooves per tile)
# Voronoi F1 distance below which a pixel is stone: higher packs the aggregate more densely.
FILL = {'asphalt-fresh': 0.66, 'asphalt-old': 0.64, 'asphalt-milled': 0.62, 'tack': 0.3, 'base-gravel': 0.74,
        'earth': 0.5, 'grass': 0.38, 'concrete': 0.5}
TEX = {
    'asphalt-fresh': (2.0, (0.030, 0.030, 0.031), (0.11, 0.11, 0.105), 180, 0.22, 0.55, 0),
    'asphalt-old': (2.0, (0.115, 0.115, 0.11), (0.25, 0.245, 0.23), 150, 0.35, 0.9, 0),
    'asphalt-milled': (2.0, (0.13, 0.128, 0.122), (0.30, 0.29, 0.27), 160, 0.40, 0.95, 120),
    'tack': (2.0, (0.012, 0.010, 0.008), (0.05, 0.045, 0.04), 60, 0.25, 0.2, 0),
    'base-gravel': (2.0, (0.20, 0.17, 0.13), (0.42, 0.38, 0.32), 120, 0.55, 1.0, 0),
    'earth': (4.0, (0.17, 0.11, 0.065), (0.28, 0.20, 0.13), 40, 0.45, 1.0, 0),
    'grass': (4.0, (0.06, 0.11, 0.035), (0.13, 0.20, 0.06), 90, 0.5, 1.0, 0),
    'concrete': (2.0, (0.42, 0.41, 0.39), (0.55, 0.54, 0.52), 70, 0.25, 0.85, 0),
}


def tileable_vector(nt):
    """Return (xyz socket, w socket) giving seamless 4D noise coordinates from UV."""
    uv = nt.nodes.new('ShaderNodeTexCoord')
    sep = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(uv.outputs['UV'], sep.inputs[0])

    def trig(src, fn):
        m = nt.nodes.new('ShaderNodeMath'); m.operation = 'MULTIPLY'; m.inputs[1].default_value = 2 * math.pi
        nt.links.new(src, m.inputs[0])
        t = nt.nodes.new('ShaderNodeMath'); t.operation = fn; nt.links.new(m.outputs[0], t.inputs[0])
        return t.outputs[0]
    cu, su, cv, sv = trig(sep.outputs[0], 'COSINE'), trig(sep.outputs[0], 'SINE'), trig(sep.outputs[1], 'COSINE'), trig(sep.outputs[1], 'SINE')
    comb = nt.nodes.new('ShaderNodeCombineXYZ')
    nt.links.new(cu, comb.inputs[0]); nt.links.new(su, comb.inputs[1]); nt.links.new(cv, comb.inputs[2])
    return comb.outputs[0], sv, sep.outputs[0]


def noise4d(nt, vec, w, scale, detail=6, rough=0.6):
    n = nt.nodes.new('ShaderNodeTexNoise'); n.noise_dimensions = '4D'
    n.inputs['Scale'].default_value = scale / (2 * math.pi)
    n.inputs['Detail'].default_value = detail; n.inputs['Roughness'].default_value = rough
    nt.links.new(vec, n.inputs['Vector']); nt.links.new(w, n.inputs['W'])
    return n.outputs['Fac']


def _unused_voronoi4d(nt, vec, w, scale):
    v = nt.nodes.new('ShaderNodeTexVoronoi'); v.voronoi_dimensions = '4D'
    v.inputs['Scale'].default_value = scale / (2 * math.pi)
    nt.links.new(vec, v.inputs['Vector']); nt.links.new(w, v.inputs['W'])
    return v.outputs['Distance']


def bake(name, spec):
    tile, base, speck, sscale, amount, rough, grooves = spec
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'; sc.cycles.samples = 4; sc.cycles.device = 'CPU'; sc.cycles.use_denoising = False   # this build has no OIDN
    bpy.ops.mesh.primitive_plane_add(size=1)
    ob = bpy.context.active_object
    mat = bpy.data.materials.new(name); mat.use_nodes = True; ob.data.materials.append(mat)
    nt = mat.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    out = nt.nodes.new('ShaderNodeOutputMaterial'); emit = nt.nodes.new('ShaderNodeEmission')
    nt.links.new(emit.outputs[0], out.inputs['Surface'])
    vec, w, u = tileable_vector(nt)
    # Stones: Voronoi cells give one stone per cell, each with its own tone (cell colour); a sharp
    # distance threshold separates stone from binder. Broad noise mottles the whole surface.
    vor = nt.nodes.new('ShaderNodeTexVoronoi'); vor.voronoi_dimensions = '4D'
    vor.inputs['Scale'].default_value = sscale / (2 * math.pi); vor.inputs['Randomness'].default_value = 1.0
    nt.links.new(vec, vor.inputs['Vector']); nt.links.new(w, vor.inputs['W'])
    mask = nt.nodes.new('ShaderNodeMapRange'); mask.inputs['From Min'].default_value = FILL[name] + 0.1; mask.inputs['From Max'].default_value = FILL[name] - 0.04
    nt.links.new(vor.outputs['Distance'], mask.inputs['Value'])
    tone = nt.nodes.new('ShaderNodeRGBToBW'); nt.links.new(vor.outputs['Color'], tone.inputs[0])
    tone2 = nt.nodes.new('ShaderNodeMapRange'); tone2.inputs['To Min'].default_value = 0.35; tone2.inputs['To Max'].default_value = 1.25
    nt.links.new(tone.outputs[0], tone2.inputs['Value'])
    stone_col = nt.nodes.new('ShaderNodeMixRGB'); stone_col.blend_type = 'MULTIPLY'; stone_col.inputs['Fac'].default_value = 1.0
    stone_col.inputs['Color1'].default_value = (*speck, 1); nt.links.new(tone2.outputs[0], stone_col.inputs['Color2'])
    amount_m = nt.nodes.new('ShaderNodeMath'); amount_m.operation = 'MULTIPLY'; amount_m.inputs[1].default_value = min(1.0, amount * 2.2)
    nt.links.new(mask.outputs[0], amount_m.inputs[0])
    surf = nt.nodes.new('ShaderNodeMixRGB'); surf.inputs['Color1'].default_value = (*base, 1)
    nt.links.new(amount_m.outputs[0], surf.inputs['Fac']); nt.links.new(stone_col.outputs[0], surf.inputs['Color2'])
    broad = noise4d(nt, vec, w, 5, 5, 0.55)
    mott = nt.nodes.new('ShaderNodeMapRange'); mott.inputs['To Min'].default_value = 0.72; mott.inputs['To Max'].default_value = 1.28
    nt.links.new(broad, mott.inputs['Value'])
    fine = noise4d(nt, vec, w, sscale * 3, 2, 0.5)
    grit = nt.nodes.new('ShaderNodeMapRange'); grit.inputs['To Min'].default_value = 0.85; grit.inputs['To Max'].default_value = 1.15
    nt.links.new(fine, grit.inputs['Value'])
    shade = nt.nodes.new('ShaderNodeMath'); shade.operation = 'MULTIPLY'
    nt.links.new(mott.outputs[0], shade.inputs[0]); nt.links.new(grit.outputs[0], shade.inputs[1])
    if grooves:
        # milling grooves run along the travel direction (v): a sharpened sine across u
        gm = nt.nodes.new('ShaderNodeMath'); gm.operation = 'MULTIPLY'; gm.inputs[1].default_value = 2 * math.pi * grooves
        nt.links.new(u, gm.inputs[0])
        gs = nt.nodes.new('ShaderNodeMath'); gs.operation = 'SINE'; nt.links.new(gm.outputs[0], gs.inputs[0])
        gk = nt.nodes.new('ShaderNodeMapRange'); gk.inputs['From Min'].default_value = -1; gk.inputs['To Min'].default_value = 0.55; gk.inputs['To Max'].default_value = 1.2
        nt.links.new(gs.outputs[0], gk.inputs['Value'])
        g2 = nt.nodes.new('ShaderNodeMath'); g2.operation = 'MULTIPLY'
        nt.links.new(shade.outputs[0], g2.inputs[0]); nt.links.new(gk.outputs[0], g2.inputs[1]); shade = g2
    fin = nt.nodes.new('ShaderNodeMixRGB'); fin.blend_type = 'MULTIPLY'; fin.inputs['Fac'].default_value = 1.0
    nt.links.new(surf.outputs[0], fin.inputs['Color1']); nt.links.new(shade.outputs[0], fin.inputs['Color2'])
    nt.links.new(fin.outputs[0], emit.inputs['Color'])
    img = bpy.data.images.new(name, SIZE, SIZE)
    tn = nt.nodes.new('ShaderNodeTexImage'); tn.image = img; nt.nodes.active = tn
    bpy.ops.object.bake(type='EMIT', margin=0)
    img.filepath_raw = os.path.join(OUT, name + '.png'); img.file_format = 'PNG'
    img.save()
    print('BAKED', name, tile, 'm per tile')


for k, v in TEX.items():
    if len(argv) > 2 and k not in argv[2:]:
        continue
    bake(k, v)
with open(os.path.join(OUT, '_tiles.json'), 'w') as f:
    import json
    json.dump({k: {'tileM': v[0], 'roughness': v[5]} for k, v in TEX.items()}, f, indent=1)
