"""Quick Cycles turntable stills of the rest mesh, to judge the silhouette before it goes to the film."""
import math
import bpy
from mathutils import Vector

COLS = {0: (0.16, 0.36, 0.26, 1), 1: (1.0, 0.7, 0.2, 1), 2: (0.55, 0.35, 0.15, 1), 3: (0.4, 0.05, 0.05, 1), 4: (0.85, 0.8, 0.66, 1), 5: (0.95, 0.93, 0.85, 1)}


def material(name, col, mem=False):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = col; b.inputs['Roughness'].default_value = 0.45
    if mem:
        b.inputs['Transmission Weight'].default_value = 0.4
    return m


def setup(objs):
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'; sc.cycles.samples = 24; sc.cycles.use_denoising = False
    sc.render.resolution_x = 960; sc.render.resolution_y = 540
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (0.55, 0.62, 0.75, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 0.6
    sun = bpy.data.lights.new('sun', 'SUN'); sun.energy = 3.5; so = bpy.data.objects.new('sun', sun); bpy.context.collection.objects.link(so)
    so.rotation_euler = (math.radians(50), math.radians(10), math.radians(-35))
    mats = {k: material('m%d' % k, c, k == 2) for k, c in COLS.items()}
    for ob in objs:
        me = ob.data
        if not me.materials:
            for k in range(6):
                me.materials.append(mats[k])
        for p in me.polygons:
            p.use_smooth = True
    cam = bpy.data.cameras.new('cam'); cam.lens = 50; co = bpy.data.objects.new('cam', cam); bpy.context.collection.objects.link(co); sc.camera = co
    return co


def shoot(co, path, eye, at=(0, 0, 2), lens=40):
    # film axes (x right, y up, z forward) -> Blender (x, -z, y)
    to = lambda v: Vector((v[0], -v[2], v[1]))
    co.location = to(eye); co.data.lens = lens
    d = to(at) - to(eye); co.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    bpy.context.scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
