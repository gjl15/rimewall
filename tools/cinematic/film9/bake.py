"""Film v9: bake the dragon hides (hide.py) into 4K maps in one atlas.  python bake.py <datadir>
<datadir>/bake: uv.npy, alb_<variant>.png, msk.exr (relief, heat/vein, halo/mottle), aux.exr (frost threshold, frost relief, embers)"""
import bpy, sys, os, time, numpy as np
sys.argv = [sys.argv[0], *sys.argv[1:]]; DATA = sys.argv[1]; N = int(sys.argv[2]) if len(sys.argv) > 2 else 4096
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import hide; from nodes import G, material; from topo import load, topology
OUT = os.path.join(DATA, 'bake'); os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 1; sc.cycles.use_denoising = False
TO = topology(load(os.path.join(DATA, 'static.bin')))
def obj(name):
    t = TO[name]; V, F = t['rest'], t['F']; m = bpy.data.meshes.new(name); n = len(F); m.vertices.add(len(V)); m.vertices.foreach_set('co', V.ravel()); m.loops.add(n * 3); m.loops.foreach_set('vertex_index', F.ravel()); m.polygons.add(n); m.polygons.foreach_set('loop_start', np.arange(n, dtype='i4') * 3)
    for k, dom, v in (('rest', 'POINT', V), ('kind', 'POINT', t['kind']), ('ruv', 'CORNER', t['uv'])): m.attributes.new(k, 'FLOAT_VECTOR', dom).data.foreach_set('vector', v.astype('f4').ravel())
    m.uv_layers.new(name='UVMap'); m.update(); o = bpy.data.objects.new(name, m); sc.collection.objects.link(o)
    for k in ('dorsal', 'flank', 'belly', 'mem', 'mem2', 'bone', 'eye'): o[k] = [float(x) for x in t['c8'][k]]
    return o, t
def act(o): bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
o, t = obj('elder'); act(o); t0 = time.time(); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=1.15, island_margin=.0012, area_weight=.2, correct_aspect=False); bpy.ops.object.mode_set(mode='OBJECT')
UV = np.empty(len(t['F']) * 6, 'f4'); o.data.uv_layers[0].data.foreach_get('uv', UV); np.save(os.path.join(OUT, 'uv.npy'), UV); q = UV.reshape(-1, 3, 2); a = np.abs(np.cross(np.c_[q[:, 1] - q[:, 0], np.zeros(len(q))], np.c_[q[:, 2] - q[:, 0], np.zeros(len(q))])[:, 2]).sum() / 2; print('unwrapped', round(time.time() - t0, 1), 's, atlas used', round(a, 2), flush=True); bpy.data.objects.remove(o)
def run(o, t, what, path, flt):
    im = bpy.data.images.new(what, N, N, float_buffer=flt, alpha=False); im.colorspace_settings.name = 'Non-Color' if flt else 'sRGB'; o.data.materials.clear()
    for k, fn in enumerate(hide.KIND):
        g, done = material(f'{what}{k}'); c, h, a_, b_ = fn(g); v = c if what == 'alb' else g.vec(h, a_, b_) if what == 'msk' else g.vec(*hide.rime(g)); done(g.emit(v)); n = g.node('ShaderNodeTexImage', image=im); g.nt.nodes.active = n; o.data.materials.append(bpy.data.materials[-1] if False else [m for m in bpy.data.materials if m.node_tree is g.nt][0])
    o.data.polygons.foreach_set('material_index', t['mi'].astype('i4')); act(o); t0 = time.time(); bpy.ops.object.bake(type='EMIT', margin=6, use_clear=True)
    if flt: s = sc.render.image_settings; s.file_format = 'OPEN_EXR'; s.color_mode = 'RGB'; s.color_depth = '16'; s.exr_codec = 'ZIP'; sc.view_settings.view_transform = 'Raw'; im.save_render(path, scene=sc)
    else: im.filepath_raw = path; im.file_format = 'PNG'; im.save()
    print(path, round(time.time() - t0, 1), 's', flush=True); bpy.data.images.remove(im)
for name in TO:
    o, t = obj(name); o.data.uv_layers[0].data.foreach_set('uv', UV); run(o, t, 'alb', os.path.join(OUT, f'alb_{name}.png'), False)
    if name == 'elder': run(o, t, 'msk', os.path.join(OUT, 'msk.exr'), True); run(o, t, 'aux', os.path.join(OUT, 'aux.exr'), True)
    bpy.data.objects.remove(o)
