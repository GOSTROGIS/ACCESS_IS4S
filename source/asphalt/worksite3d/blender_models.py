"""Convert the access-trades-world site models to glTF with Blender (run headless).

    blender -b --python source/asphalt/worksite3d/blender_models.py -- OUT_DIR [id ...]

For every asset in assets.json:
  * import the OBJ (written for Unity, whose OBJ importer negates x: the file holds -east, up,
    north) and turn it into Blender's frame (x east, y north, z up), matching the rig pivots;
  * weld coincident vertices and shade smooth with a 35 degree auto-smooth angle, so cylinders,
    tyres and drums read as round while box sections keep crisp edges;
  * set physically based materials from slipcurve-materials.json (colour, roughness, metalness,
    opacity, emission) and add a light clear-coat to painted machine colours;
  * build the moving-part hierarchy from slipcurve-rigs.json: one empty "pivot_<joint>" at each
    joint pivot, parented like the rig, with that part's mesh under it, so the browser can turn
    a pivot about the joint axis to slew a house, lift a boom or roll a wheel;
  * export GLB (+Y up). The browser frame is therefore x east, y up, z south.
A summary (size, joints in browser coordinates) is written to OUT_DIR/_blender.json.
"""
import json
import math
import os
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

HERE = os.path.dirname(os.path.abspath(__file__))
SC = os.environ.get('ATW_SLIPCURVE', '/home/user/access-trades-world/Assets/ACCESS/Slipcurve')
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
OUT = argv[0] if argv else os.path.join(HERE, 'out')
ONLY = set(argv[1:])
os.makedirs(OUT, exist_ok=True)

ASSETS = json.load(open(os.path.join(HERE, 'assets.json')))['assets']
RIGS = {r['file']: r for r in json.load(open(os.path.join(SC, 'slipcurve-rigs.json')))['rigs']}
MATS = {m['name']: m for m in json.load(open(os.path.join(SC, 'slipcurve-materials.json')))['materials']}
PAINT = ('yellow', 'red', 'orange', 'paint', 'plant-', 'cab-', 'white', 'blue', 'green', 'livery')


def srgb_to_linear(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_rgb(h):
    h = h.lstrip('#')
    return tuple(srgb_to_linear(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4))


def unity_to_blender(p):   # Unity (x east, y up, z north) -> Blender (x east, y north, z up)
    return Vector((p[0], p[2], p[1]))


def unity_to_browser(p):   # Unity -> glTF/three (x east, y up, z south)
    return [round(p[0], 4), round(p[1], 4), round(-p[2], 4)]


def style_material(mat):
    base = mat.name.split('.')[0]
    spec = MATS.get(base)
    mat.use_nodes = True
    bsdf = next((n for n in mat.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)
    if not bsdf or not spec:
        return
    for link in list(bsdf.inputs['Base Color'].links):
        mat.node_tree.links.remove(link)
    r, g, b = hex_rgb(spec['hex'])
    bsdf.inputs['Base Color'].default_value = (r, g, b, 1)
    bsdf.inputs['Roughness'].default_value = float(spec.get('rough', 0.6))
    bsdf.inputs['Metallic'].default_value = float(spec.get('metal', 0))
    if any(k in base for k in PAINT) and float(spec.get('metal', 0)) < 0.5:
        bsdf.inputs['Coat Weight'].default_value = 0.35
        bsdf.inputs['Coat Roughness'].default_value = 0.25
    op = float(spec.get('opacity', 1) or 1)
    if op < 1:
        bsdf.inputs['Alpha'].default_value = op
        mat.blend_method = 'BLEND'
    if spec.get('emissive'):
        er, eg, eb = hex_rgb(spec['emissive'])
        bsdf.inputs['Emission Color'].default_value = (er, eg, eb, 1)
        bsdf.inputs['Emission Strength'].default_value = 2.0


def tidy_mesh(ob):
    me = ob.data
    me.transform(ob.matrix_basis)                          # bake the importer's axis conversion
    ob.matrix_basis = Matrix.Identity(4)
    # The OBJ stores x negated (Unity's OBJ importer flips x back), so after the default axis
    # conversion the mesh is (-east, -north, up): a half turn about z puts it in (east, north, up).
    me.transform(Matrix.Rotation(math.pi, 4, 'Z'))
    bm = bmesh.new(); bm.from_mesh(me)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.0004)
    bm.to_mesh(me); bm.free()
    if me.has_custom_normals:
        with bpy.context.temp_override(object=ob, active_object=ob, selected_objects=[ob]):
            bpy.ops.mesh.customdata_custom_splitnormals_clear()
    for p in me.polygons:
        p.use_smooth = True
    me.use_auto_smooth = True
    me.auto_smooth_angle = math.radians(35)


def convert(asset):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    src = os.path.join(SC, 'Models', asset['file'])
    bpy.ops.wm.obj_import(filepath=src, forward_axis='NEGATIVE_Z', up_axis='Y')
    obs = [o for o in bpy.context.scene.objects if o.type == 'MESH']
    for o in obs:
        tidy_mesh(o)
    for m in bpy.data.materials:
        style_material(m)

    root = bpy.data.objects.new(asset['id'], None)
    bpy.context.scene.collection.objects.link(root)
    rig = RIGS.get('Models/' + asset['file'])
    by_name = {o.name.split('.')[0]: o for o in obs}
    joints_out, pivots = [], {}
    if rig:
        for j in rig['joints']:
            mesh = by_name.get(j['name'])
            if mesh is None:
                continue
            e = bpy.data.objects.new('pivot_' + j['name'], None)
            e.empty_display_size = 0.2
            bpy.context.scene.collection.objects.link(e)
            pivots[j['name']] = (e, unity_to_blender(j['pivot']))
            out = {k: j[k] for k in ('name', 'kind', 'parent', 'target', 'min', 'max', 'radius', 'length') if k in j}
            out['pivot'] = unity_to_browser(j['pivot'])
            out['axis'] = unity_to_browser(j['axis'])
            joints_out.append(out)
        for j in rig['joints']:
            if j['name'] not in pivots:
                continue
            e, world = pivots[j['name']]
            par = pivots.get(j.get('parent'))
            parent_obj, parent_world = (par if par else (root, Vector((0, 0, 0))))
            e.parent = parent_obj
            e.location = world - parent_world
            mesh = by_name[j['name']]
            mesh.parent = e
            mesh.location = -world                     # vertices stay in model space
    for o in obs:
        if o.parent is None:
            o.parent = root

    # overall size (Blender metres) for placement and clash rings
    lo = Vector((1e9, 1e9, 1e9)); hi = -lo
    bpy.context.view_layer.update()
    for o in obs:
        for c in o.bound_box:
            w = o.matrix_world @ Vector(c)
            lo = Vector(map(min, lo, w)); hi = Vector(map(max, hi, w))

    path = os.path.join(OUT, asset['id'] + '.glb')
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', export_yup=True,
                              export_apply=False, export_normals=True, export_materials='EXPORT',
                              export_extras=False, export_cameras=False, export_lights=False)
    return dict(id=asset['id'], bytes=os.path.getsize(path), joints=joints_out,
                size=[round(hi.x - lo.x, 2), round(hi.y - lo.y, 2), round(hi.z - lo.z, 2)],
                min=[round(lo.x, 2), round(lo.z, 2), round(-hi.y, 2)], max=[round(hi.x, 2), round(hi.z, 2), round(-lo.y, 2)],
                parts=len(obs))


summary = []
for a in ASSETS:
    if ONLY and a['id'] not in ONLY:
        continue
    s = convert(a)
    summary.append(s)
    print('CONVERTED', s['id'], s['bytes'], 'parts', s['parts'], 'joints', len(s['joints']), 'size', s['size'])
json.dump(summary, open(os.path.join(OUT, '_blender.json'), 'w'), indent=1)
