"""Film v9, step 2: the Siege Drake film path-traced in Blender Cycles from the geometry export.js took out of the page.
  python film.py <datadir> <outdir> <frame,frame,...|a-b> [--w 1280 --h 720 --spp 24]
Writes <outdir>/NNNNN.npy (float16 RGB, scene linear). Fire, smoke, snow, bloom and the grade are added by comp.js.
Frames whose .npy exists are skipped, so a stopped run can be started again. World: y up in the film, z up here."""
import bpy, sys, os, json, struct, time, argparse, tempfile
import numpy as np
from mathutils import Matrix, Vector
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from nodes import G, S, tree, material
import men, cadset
ap = argparse.ArgumentParser(); ap.add_argument('data'); ap.add_argument('out'); ap.add_argument('frames')
ap.add_argument('--w', type=int, default=1280); ap.add_argument('--h', type=int, default=720); ap.add_argument('--spp', type=int, default=8); ap.add_argument('--threads', type=int, default=0); ap.add_argument('--png', action='store_true'); ap.add_argument('--night', action='store_true'); ap.add_argument('--solo', default='')
A = ap.parse_args(); os.makedirs(A.out, exist_ok=True)
TEX = os.path.join(HERE, '../../../test/tex')
from topo import load, weld, topology
def zup(P): P = np.asarray(P, 'f4').reshape(-1, 3); return np.stack([P[:, 0], -P[:, 2], P[:, 1]], 1)
def zv(p): return Vector((p[0], -p[2], p[1]))

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; rd = sc.render; rd.engine = 'CYCLES'; cy = sc.cycles; cy.device = 'CPU'
cy.samples = A.spp; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .06; cy.adaptive_min_samples = 5
cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; cy.denoising_input_passes = 'RGB_ALBEDO_NORMAL'; cy.denoising_prefilter = 'FAST'
cy.max_bounces = 3 if not A.night else 4; cy.diffuse_bounces = 1; cy.glossy_bounces = 1; cy.transmission_bounces = 3; cy.transparent_max_bounces = 4; cy.caustics_reflective = cy.caustics_refractive = False
cy.use_fast_gi = True; cy.fast_gi_method = 'REPLACE'; cy.ao_bounces_render = 1
cy.sample_clamp_indirect = 4; cy.sample_clamp_direct = 30; cy.use_light_tree = True; cy.film_exposure = 1
rd.resolution_x, rd.resolution_y, rd.resolution_percentage = A.w, A.h, 100; rd.fps = 30; rd.use_persistent_data = True; rd.use_motion_blur = True; rd.motion_blur_shutter = .5
if A.threads: rd.threads_mode = 'FIXED'; rd.threads = A.threads
rd.image_settings.file_format = 'OPEN_EXR'; rd.image_settings.color_depth = '16'; rd.image_settings.exr_codec = 'NONE'; sc.view_settings.view_transform = 'Raw'
ST = load(os.path.join(A.data, 'static.bin')); SUN = zv(ST['sun']).normalized()
SUNC = (1.814, 1.456, 1.098); NT = None
if A.night: SUNC = (.85, 1.15, 1.75); NT = (.034, .054, .092)      # --night: a low moon where the sun was, and the fire does the lighting
CAD = os.path.join(A.data, 'cad'); HAS = {k: os.path.exists(os.path.join(CAD, f)) for k, f in (('fire', 'brazier3_glow.stl'), ('gate', 'gate_stone.stl'), ('ice', 'ice4_p9.stl'))}; print('3D Builds set', HAS); DOOR = (ST['portal']['c'][0], ST['portal']['c'][2] - .5)   # the 3D Builds set, if it is there

# ---------------------------------------------------------------- the sky, and the air between (the page's own formulas)
sky, g, (d,), out = tree('Sky', [('Dir', 'NodeSocketVector')], ('Color', 'NodeSocketColor'))
z = g.xyz(d)[2]; h = z.sat(); s = g.dot(d, tuple(SUN)).max(0.0)
c = g.mix(h ** .45, (1.0, .74, .56), (.13, .30, .66))
c = g.cadd(c, g.mul(g.vec(1.0, .66, .36), (s ** 5.0) * .6)); c = g.cadd(c, g.mul(g.vec(1.0, .86, .62), (s ** 80.0) * 2.4))
c = g.mix((z * -4.0).sat(), c, (.56, .52, .52)); g.put(out, g.cmul(c, NT) if NT else c)
fogt, g, (sh,), out = tree('Air', [('Shader', 'NodeSocketShader')], ('Shader', 'NodeSocketShader'))
inc = g.geo('Incoming'); D = g.scale(inc, -1.0); dx, dy, dz = g.xyz(D); pz = g.xyz(g.geo('Position'))[2]; L = g.path('Ray Length')
hf = g.math('EXPONENT', (pz + 2.0).max(0.0) * -.03); f = 1.0 - g.math('EXPONENT', L * -.0007 * (hf * 1.4 + .35))
fc = g.scale(g.group(sky, Dir=g.vm('NORMALIZE', g.vec(dx, dy, dz.max(.04)))), .92); fc = g.cadd(fc, g.mul(g.vec(1.0, .66, .38), g.dot(D, tuple(SUN)).max(0.0) ** 6.0 * (.3 if not NT else .004)))
g.put(out, g.mixs(f * g.path('Is Camera Ray'), sh, g.emit(fc)))
w = bpy.data.worlds.new('W'); sc.world = w; w.light_settings.ao_factor = .75; w.light_settings.distance = 14; w.use_nodes = True; w.node_tree.nodes.clear(); g = G(w.node_tree)
D = g.scale(g.geo('Incoming'), -1.0); dx, dy, dz = g.xyz(D); g.nt.links.new(g.group(sky, Dir=D).k, g.node('ShaderNodeBackground').inputs[0]); b = g.nt.nodes[-1]; o = g.node('ShaderNodeOutputWorld'); g.nt.links.new(b.outputs[0], o.inputs[0]); w.cycles.sampling_method = 'MANUAL'; w.cycles.sample_map_resolution = 256
def clouds():                                # a dome only the camera sees, so the light in the scene stays still and cheap
    g, done = material('Clouds'); D = g.vm('NORMALIZE', g.vm('SUBTRACT', g.geo('Position'), S(g, g.node('ShaderNodeCameraData').outputs[0]) if False else (0, 0, 0))); D = g.scale(g.geo('Incoming'), -1.0); dx, dy, dz = g.xyz(D); base = g.group(sky, Dir=D)
    q = g.vec(dx / (dz.max(.0) + .08) * 1.7, dy / (dz.max(.0) + .08) * 1.7, g.value('cloudt')); cl = g.smooth(.47, .76, g.noise(q, 1.0, 7.0, .56, .6)) * g.smooth(.02, .22, dz); sd = g.dot(D, tuple(SUN)).max(0.0); cc = g.cadd(g.mix(g.noise(q, 2.3, 4.0), (.74, .70, .76), (1.12, 1.02, .95)), g.mul(g.vec(.9, .55, .3), sd ** 6.0))
    c = g.mix(cl * .7, base, g.cmul(cc, NT) if NT else cc); done(g.emit(g.cadd(c, g.mul(g.vec(14., 13.3, 11.9), g.smooth(.9993, .9997, sd) * (1.0 if not NT else .25)))))
    import bmesh; bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=4, radius=5200); m = bpy.data.meshes.new('Dome'); bm.to_mesh(m); m.materials.append(bpy.data.materials['Clouds']); o = bpy.data.objects.new('Dome', m); sc.collection.objects.link(o)
    o.visible_diffuse = o.visible_glossy = o.visible_transmission = o.visible_volume_scatter = o.visible_shadow = False
clouds()
sl = bpy.data.lights.new('Sun', 'SUN'); sl.color = tuple(np.array(SUNC) / max(SUNC)); sl.energy = max(SUNC) * np.pi * .92; sl.angle = .018; so = bpy.data.objects.new('Sun', sl); sc.collection.objects.link(so); so.rotation_euler = SUN.to_track_quat('Z', 'Y').to_euler()

# ---------------------------------------------------------------- meshes
def mesh(name, V, F, mats=(), mi=None, smooth=True, attrs={}):
    m = bpy.data.meshes.new(name); V = np.asarray(V, 'f4'); F = np.asarray(F, 'i4').reshape(-1, 3); n = len(F)
    m.vertices.add(len(V)); m.vertices.foreach_set('co', V.ravel()); m.loops.add(n * 3); m.loops.foreach_set('vertex_index', F.ravel()); m.polygons.add(n); m.polygons.foreach_set('loop_start', np.arange(n, dtype='i4') * 3)
    m.polygons.foreach_set('use_smooth', np.full(n, smooth))
    for k in mats: m.materials.append(k)
    if mi is not None: m.polygons.foreach_set('material_index', np.asarray(mi, 'i4'))
    for k, (dom, kind, v) in attrs.items(): a = m.attributes.new(k, kind, dom); a.data.foreach_set('vector' if kind in ('FLOAT_VECTOR', 'FLOAT2') else 'color' if kind == 'FLOAT_COLOR' else 'value', np.asarray(v, 'f4').ravel())
    m.update(); return m
def add(name, me, parent=None): o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); return o
def img(f, data=False):
    i = bpy.data.images.load(os.path.join(TEX, f)); i.colorspace_settings.name = 'Non-Color' if data else 'sRGB'; return i
def weld(P, extra=None, q=1e-4):
    K = np.round(P / q).astype('i8'); K = K if extra is None else np.concatenate([K, np.round(extra).astype('i8').reshape(len(P), -1)], 1)
    _, first, inv = np.unique(K, axis=0, return_index=True, return_inverse=True); return first, inv.ravel()
STONE, CLIFF, GROUND = img('stone_albedo.jpg'), img('cliff_albedo.jpg'), img('ground_albedo.jpg')
def fbm_tile(n=1024, seed=5):                # periodic fractal noise from its spectrum: broad, fine, ridged
    r = np.random.default_rng(seed); f = np.fft.fftfreq(n) * n; k = np.maximum(np.hypot(f[:, None], f[None]), 1); out = []
    for beta, lo in ((1.75, 3), (1.25, 14), (1.6, 6)):
        a = np.real(np.fft.ifft2(np.fft.fft2(r.standard_normal((n, n))) * k ** -beta * (k >= lo) * (k < n * .45))); a = a / a.std(); out.append(1 - np.minimum(np.abs(a) * .8, 1) if len(out) == 2 else np.clip(.5 + a * .19, 0, 1))
    i = bpy.data.images.new('Tile', n, n, float_buffer=True); i.colorspace_settings.name = 'Non-Color'; i.pixels.foreach_set(np.stack([*out, np.ones((n, n))], 2).astype('f4').ravel()); i.pack(); return i
TILE = fbm_tile()
def vfbm(x, y, sc_, oc=4, seed=0):
    def h(i, j): v = np.sin(i * 127.1 + j * 311.7 + seed) * 43758.5453; return v - np.floor(v)
    s, a = 0, .5
    for _ in range(oc):
        u, v = x * sc_, y * sc_; i, j = np.floor(u), np.floor(v); fu, fv = u - i, v - j; fu, fv = fu * fu * (3 - 2 * fu), fv * fv * (3 - 2 * fv); s = s + a * ((h(i, j) * (1 - fu) + h(i+1, j) * fu) * (1 - fv) + (h(i, j+1) * (1 - fu) + h(i+1, j+1) * fu) * fv); a *= .5; sc_ *= 2.03
    return s
# terrain: flagstones in the court, granite, and snow that lies where it can
g, done = material('Terrain', fogt); P = g.geo('Position'); px, py, pz = g.xyz(P); nz = g.xyz(g.geo('Normal'))[2]; big, dr, inb = g.xyz(g.attr('low')); T1, T1g, _ = g.tile(TILE, P, .021); T2, T2g, _ = g.tile(TILE, P, .19); RB, RBg, RBr = g.tile(TILE, g.vec(px * .35, py * .35, pz * 1.5), .05, True)
ga = g.image(GROUND, P, .2, False); gl_ = g.dot(ga, (.3, .59, .11)); fine = T2; ground = g.mul(g.mix(.25, ga, (.36, .34, .33)), T1 * .7 + T2 * .3 + .55)
rk = g.smooth(.28, .55, (1.0 - nz) + big * .12); ca = g.image(CLIFF, P, .07, True); cl_ = g.dot(ca, (.3, .59, .11)); col = g.mix(rk, ground, g.mul(ca, RB * .9 + RBg * .5 + .35))
lie = g.smooth(.42, .74, nz + (T2 - .5) * .28 + (RB - .5) * .2); hi = g.smooth(7.0, 17.0, pz + big * 10.0); drift = g.smooth(.50, .82, dr * .62 + T1 * .30 + T2 * .16 - gl_ * .10) * g.smooth(.93, .985, nz) * g.smooth(-.2, .0, pz) * .8   # a dusting, caught in the joints
snow = (lie * hi).max(drift * lie); bed = g.smooth(-.5, -1.2, pz); col = g.mix(bed, col, (.10, .10, .10)); col = g.mix(snow, col, g.mix(T1g, (.80, .84, .92), (.90, .92, .96)))
hgt = g.mix(snow, g.mix(rk, gl_ * .5 + T2g * .14, cl_ * 1.0 + RB * 1.1 + RBg * .3), T1 * .7 + T2 * .10 + .4)
m_terr = done(g.bsdf(Base_Color=col, Roughness=g.mix(snow, .84 - gl_ * .25, .5), Normal=g.bump(hgt, .8, .30)), g.diff(g.attr('gi', out='Color')))
t = ST['terr']; I = t['I'].reshape(-1, 3); V = zup(cadset.open_cliff(t['P'].reshape(-1, 3), DOOR) if HAS['gate'] else t['P']); x, y, z = V.T.astype('f8'); BW_, BD_ = ST['board']; low = np.stack([vfbm(x, -y, .05), vfbm(x + 40, -y, .11, 5, 3.3), (x > 0) & (x < BW_) & (y < 0) & (y > -BD_)], 1).astype('f4')
sn = np.clip((z + low[:, 0] * 10 - 7) / 10, 0, 1)[:, None]; add('Terrain', mesh('Terrain', V, I, [m_terr], attrs={'low': ('POINT', 'FLOAT_VECTOR', low), 'gi': ('POINT', 'FLOAT_COLOR', np.concatenate([np.array([[.27, .25, .24]]) * (1 - sn) + np.array([[.84, .87, .94]]) * sn, np.ones((len(V), 1))], 1))}))

g, done = material('Water', fogt); P = g.geo('Position'); tm = g.value('time'); px, py, pz = g.xyz(P); W1 = g.tile(TILE, g.vec(px + tm * 1.5, py + tm * .4, 0.0), .022); W2 = g.tile(TILE, g.vec(px - tm * .5, py + tm * .9, 0.0), .055)
hh = W1[0] + W2[0] * .6 + W2[1] * .15; sx, sz = ST['spawn']; r = g.length(g.vec(px - sx, (py + sz) * .75, 0.0)); sw = g.noise(g.vec(px * .12, py * .12, tm * .5), 1.0, 4.0, .6, 2.2)
rift = (1.0 - g.smooth(3.0, 12.0, r)) * (sw * .7 + .3) * (g.value('rift') * 4.0 + .6)
m_water = done(g.adds(g.bsdf(Base_Color=(.012, .055, .075), Roughness=.06, IOR=1.33, Normal=g.bump(hh, .6, .7)), g.emit(g.mix(g.smooth(.4, .65, sw), (.10, .06, .5), (.12, .9, 1.25)), rift)), g.diff((.02, .06, .08)))
W = ST['water'].reshape(-1, 3); add('Water', mesh('Water', zup(W), np.arange(len(W)), [m_water], smooth=False))

# dressed stone, iron, lamps, ice: the props carry a colour and a material code, as in the page
def stone(name, snowy=.8):
    g, done = material(name, fogt); P = g.geo('Position'); nz = g.xyz(g.geo('Normal'))[2]; C = g.attr('Col', out='Color'); px, py, pz = g.xyz(P); tx = g.image(STONE, P, .32); l = g.dot(tx, (.3, .59, .11)); n1, n2, nr = g.tile(TILE, P, .13, True); streak = g.tile(TILE, g.vec(px, py, pz * .12), .21, True)[0]
    col = g.mul(C, (l * 1.9 + .32) * (n1 * .5 + .75) * (streak * .7 + .65)); pt = g.smooth(.52, .60, g.geo('Pointiness')); col = g.mix(pt * .35, col, (.62, .60, .58)); sn = g.smooth(.62, .86, nz + (n1 - .5) * .5) * snowy * g.obj('snow'); col = g.mix(sn, col, (.86, .89, .95))
    return done(g.bsdf(Base_Color=col, Roughness=g.mix(sn, .78 - l * .2, .55), Normal=g.bump(g.mix(sn, l * .7 + n2 * .2, n1 * .5 + .6), .7, .09)), g.diff(C))
g, done = material('Glow', fogt); P = g.geo('Position'); C = g.attr('Col', out='Color'); fl = g.noise(P, .8, 3.0, w=g.value('time') * 1.6); m_glow = done(g.emit(C, fl * 2.2 + 2.0))
g, done = material('Iron', fogt); P = g.geo('Position'); C = g.attr('Col', out='Color'); n = g.tile(TILE, P, .3, True)[0]; m_iron = done(g.bsdf(Base_Color=g.mix(g.smooth(.55, .7, n) * .5, C, (.16, .075, .035)), Metallic=.9, Roughness=n * .4 + .22, Normal=g.bump(n, .3, .04)), g.diff(C))
def ice_mat():
    g, done = material('Ice', fogt); P = g.geo('Position'); n = g.noise(P, 1.7, 5.0, .6, .8); n2 = g.noise(P, 7.0, 4.0, .6); crk = 1.0 - g.smooth(.0, .03, g.voro(P, .9, 'DISTANCE_TO_EDGE')); crk2 = 1.0 - g.smooth(.0, .03, g.voro(P, 2.3, 'DISTANCE_TO_EDGE')); heat = g.obj('heat'); fc = g.node('ShaderNodeLayerWeight'); fc.inputs[0].default_value = .35; edge = S(g, fc.outputs[1]); nz = g.xyz(g.geo('Normal'))[2]
    white = (crk * .8 + crk2 * .35 + g.smooth(.52, .72, n) * .55 + g.smooth(.55, .9, nz + (n2 - .5) * .4) * .8).sat(); clear = g.bsdf(Base_Color=g.mix(n, (.55, .82, .96), (.88, .97, 1.0)), Roughness=n2 * .10 + .02, IOR=1.31, Transmission_Weight=.9, Normal=g.bump(n + crk * .5 + n2 * .2, .45, .08))
    snowy = g.bsdf(Base_Color=(.80, .90, .97), Roughness=.42, Coat_Weight=.5, Coat_Roughness=.08, Normal=g.bump(n2 + crk, .5, .06)); glow = g.emit(g.mix(heat, (.07, .30, .62), (1.0, .26, .035)), (1.0 - edge) * .20 * (1.0 - white) + heat * (n * 2.2 + .15) + g.obj('build') * .8)
    return done(g.adds(g.mixs(white * .75, clear, snowy), glow), g.mixs(.38, g.shader('ShaderNodeBsdfTransparent', Color=(.86, .95, 1.0)), g.adds(g.diff((.72, .86, .95)), g.emit((.10, .30, .52), .10 + heat * .6))))
m_stone, m_ice = stone('Stone'), ice_mat()
MCODE = {0: 0, 1: 1, 2: 0, 3: 2, 4: 3, 5: 2 if all(HAS.values()) else 1}; PROP = [m_stone, m_glow, m_ice, m_iron]
def prop(name, P, C, bevel=.05, snow=1.0):
    V = zup(P); C = C.reshape(-1, 4); f, inv = weld(V); F = inv.reshape(-1, 3); ok = (F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2]); F = F[ok]; cf = C[::3][ok]; mi = np.array([MCODE[int(round(x))] for x in cf[:, 3]])
    m = mesh(name, V[f], F, PROP, mi, False, {'Col': ('CORNER', 'FLOAT_COLOR', np.repeat(np.concatenate([cf[:, :3], np.ones((len(cf), 1), 'f4')], 1), 3, 0))}); o = add(name, m); o['snow'] = snow; o['heat'] = 0.0; o['build'] = 0.0
    if bevel:
        b = o.modifiers.new('B', 'BEVEL'); b.width = bevel; b.segments = 2; b.limit_method = 'ANGLE'; b.angle_limit = .5; b.harden_normals = False
        dg = bpy.context.evaluated_depsgraph_get(); m2 = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data = m2; m2.polygons.foreach_set('use_smooth', np.ones(len(m2.polygons), bool)); m2.set_sharp_from_angle(angle=.75)
    return o
KP = np.repeat(cadset.keep(ST, DOOR, HAS['fire'], HAS['gate']), 3)
add_static = prop('Props', ST['stat']['P'].reshape(-1, 3)[KP], ST['stat']['C'].reshape(-1, 4)[KP], .06)
if any(HAS.values()):
    g, done = material('Lava', fogt); P = g.geo('Position'); n = g.noise(P, 1.6, 4.0, .6, w=g.value('time') * .35); n2 = g.noise(P, 7.0, 3.0); ht = g.smooth(.30, .72, n) * .8 + n2 * .3
    m_lava = done(g.emit(g.mix(ht, (.55, .035, .004), (1.0, .42, .07)), ht * 9.0 + .7), g.emit((1.0, .25, .04), 2.6))
    g, done = material('Rune', fogt); P = g.geo('Position'); n = g.noise(P, .5, 3.0, w=g.value('time') * .5); m_rune = done(g.emit((.16, .62, 1.0), n * 5.0 + 1.5 + g.value('portal') * 2.0))
    for m in (m_lava, m_rune): m.cycles.emission_sampling = 'NONE'      # they are small and everywhere: seen, but not sampled as lamps
    SET = cadset.Set(CAD, mesh, add, dict(stone=m_stone, iron=m_iron, ice=m_ice, lava=m_lava, rune=m_rune), sc)
    if HAS['fire']: cadset.braziers(SET, ST)
    if HAS['gate']: cadset.gate(SET, DOOR)
pole = prop('Pole', ST['pole']['P'], ST['pole']['C'], 0, .0)

# pines: tiers of drooping boughs, snow on the shoulders
def pine(seed):
    r = np.random.default_rng(seed); V = []; F = []; Cc = []
    def tri(a, b, c, k): o = len(V); V.extend([a, b, c]); F.append((o, o+1, o+2)); Cc.extend([k] * 3)
    for i in range(6):
        a0, a1 = i / 6 * 6.283, (i + 1) / 6 * 6.283; p = lambda a, rr, y: (np.cos(a) * rr, y, np.sin(a) * rr); tri(p(a0, .38, 0), p(a1, .05, 11.5), p(a1, .38, 0), (0, 0, 0)); tri(p(a0, .38, 0), p(a0, .05, 11.5), p(a1, .05, 11.5), (0, 0, 0))
    y = 1.9; k = 0
    while y < 12.6:
        u = (y - 1.9) / 10.7; R = 3.35 * (1 - u) ** .85 + .22; n = int(9 - 4 * u); off = r.random() * 6.28
        for i in range(n):
            a = off + (i + r.random() * .5) / n * 6.283; L = R * (.78 + .4 * r.random()); dy = L * (.30 + .18 * r.random()); wd = L * .36; ca, sa = np.cos(a), np.sin(a); P = lambda t, s, up: (ca * L * t - sa * wd * s, y + up - dy * t ** 1.5, sa * L * t + ca * wd * s)
            top = [P(0, 0, .28), P(.45, 0, .30), P(1, 0, .02)]; lf = [P(.18, .55, .0), P(.5, 1.0, -.10), P(.8, .6, -.08)]; rt = [P(.18, -.55, .0), P(.5, -1.0, -.10), P(.8, -.6, -.08)]
            for sd in (lf, rt):
                for t3 in ((top[0], sd[0], top[1]), (sd[0], sd[1], top[1]), (top[1], sd[1], sd[2]), (top[1], sd[2], top[2])): tri(*t3, (1, u, r.random()))
        y += .62 - .22 * u; k += 1
    return np.array(V, 'f4'), np.array(F, 'i4'), np.array(Cc, 'f4')
g, done = material('Pine', fogt); P = g.geo('Position'); N = g.geo('True Normal'); bf = g.geo('Backfacing'); nz = g.xyz(N)[2]; nz = g.math('ABSOLUTE', nz); K = g.xyz(g.attr('k')); oi = S(g, g.node('ShaderNodeObjectInfo').outputs['Color']); n = g.tile(TILE, P, .12)[0]
gr = g.mul(oi, K[2] * .5 + .55 + (n - .5) * .6); sn = g.smooth(.52, .82, nz + (n - .5) * .9) * K[0] * .8; col = g.mix(K[0], (.08, .05, .03), g.mix(sn, gr, (.84, .88, .95)))
m_pine = done(g.bsdf(Base_Color=col, Roughness=.75), g.diff((.10, .13, .10)))
PM = []
for s in range(4): V, F, K = pine(s); PM.append(mesh(f'Pine{s}', zup(V), F, [m_pine], None, False, {'k': ('POINT', 'FLOAT_VECTOR', K)}))
ti, tt = ST['trees']['I'].reshape(-1, 4), ST['trees']['T'].reshape(-1, 3); rng = np.random.default_rng(3)
for i, (x, y, z, s) in enumerate(ti): o = add('t', PM[i % 4]); k = s * (.9 + .25 * rng.random()); o.matrix_world = Matrix.Translation((x, -z, y - .2)) @ Matrix.Rotation(rng.random() * 6.28, 4, 'Z') @ Matrix.Diagonal((k, k, k * (.95 + .25 * rng.random()), 1)); o.color = (*(tt[i] * .75), 1)

# the gate
g, done = material('Portal', fogt); P = g.geo('Position'); px, _, pz = g.xyz(P); x = (px - DOOR[0]) / 6.0; y = (pz - 11.0) / 6.0 + .15; tm = g.value('time'); op = g.value('portal'); ys = y - .15; rr = g.math('SQRT', x * x + ys * ys); arch = g.math('GREATER_THAN', y, .15); edge = g.math('MULTIPLY', rr, arch) + x.abs() * (1.0 - arch); ang = g.math('ARCTAN2', ys, x)
sw = g.noise(g.vec(g.math('COSINE', ang + rr * 2.5 - tm * .8) * rr * 2.0, g.math('SINE', ang + rr * 2.5 - tm * .8) * rr * 2.0, tm * .3), 1.4, 6.0, .6, 1.0)
c = g.mul(g.mix(sw * sw * 1.8, (.02, .03, .10), (.15, .60, 1.2)), op * .22 + .7); c = g.cadd(c, g.mul(g.vec(.6, 1.4, 2.2), g.smooth(.78, 1.0, edge) * (op * .30 + 1.0))); c = g.cadd(c, g.mul(g.vec(1.4, 1.8, 2.4), (1.0 - rr.sat()) ** 3.0 * op * .22))
ins = g.math('LESS_THAN', edge, 1.04); m_portal = done(g.mixs(ins, g.shader('ShaderNodeBsdfTransparent'), g.emit(c, .55)))
po = ST['portal']; V = zup(po['P']); V[:, 2] = np.where(V[:, 2] > 1, 17.4, V[:, 2]); add('Portal', mesh('Portal', V, np.arange(len(V)), [m_portal], None, False))

# ---------------------------------------------------------------- the dragons
TOPO = topology(ST); BK = os.path.join(A.data, 'bake'); AUV = np.load(os.path.join(BK, 'uv.npy'))
def bk(f, data): i = bpy.data.images.load(os.path.abspath(os.path.join(BK, f))); i.colorspace_settings.name = 'Non-Color' if data else 'sRGB'; return i
MSK, AUX = bk('msk.exr', True), bk('aux.exr', True)
def hides(name):
    ALB = bk(f'alb_{name}.png', False); obs = name == 'siege'; out = []; c8 = TOPO[name]['c8']; lin = lambda c, k=1.0: tuple(float(x) * k for x in c)
    def start(kind):
        g, done = material(f'{kind}_{name}', fogt); uv = g.attr('UVMap', out='Vector'); return g, done, uv, g.uvimg(ALB, uv), g.xyz(g.uvimg(MSK, uv)), g.obj('sc')
    def dress(g, sh, uv, sc_):                 # rime over any hide, then the char and embers of the dying; both cost nothing when absent
        fr, bu = g.obj('frost'), g.obj('burn'); th, fh, em = g.xyz(g.uvimg(AUX, uv)); f = g.smooth(.0, .32, fr * 1.45 - th) * g.math('GREATER_THAN', fr, .003)
        sh = g.mixs(f, sh, g.bsdf(Base_Color=g.mix(fh, (.50, .74, .92), (.94, .97, 1.0)), Roughness=fh * .3 + .16, IOR=1.31, Coat_Weight=.6, Coat_Roughness=.12, Normal=g.bump(fh, .8, sc_ * .09)))
        if NT: sh = g.adds(sh, g.emit(g.mix(fh, (.05, .30, .62), (.22, .60, .95)), f * (fh * .42 + .12) * (1.0 - bu)))      # ice holds some light of its own, or firelight turns it to clay
        return g.adds(g.mixs(bu * .82, sh, g.diff((.012, .010, .009))), g.emit((1.0, .22, .03), bu * em * 5.0))
    g, done, uv, c, (h, ht, ha), k = start('Skin')
    if NT:                                 # by night, close: polished scales that hold the reflection of the big lamps (SOFT), as a lacquered chess piece does
        sh = g.bsdf(Base_Color=g.mul(c, .55 if obs else .9), Roughness=(.46 - h * .20 if obs else .52 - h * .16).sat(), IOR=1.6, Coat_Weight=1.0 if obs else .55, Coat_Roughness=.10 if obs else .20, Coat_IOR=1.6, Normal=g.bump(h, 1.0, k * .20))
    else: sh = g.bsdf(Base_Color=c, Roughness=(.70 - h * .32).sat(), Coat_Weight=.22, Coat_Roughness=.28, Normal=g.bump(h, 1.0, k * .26))
    sh = sh; sh = dress(g, sh, uv, k); sh = g.adds(sh, g.emit((1.0, .38, .08), g.obj('hit') * .25)); cheap = g.diff(lin(c8['flank']))
    if obs:
        x, y, z = g.xyz(g.attr('rest')); pulse = g.noise(g.vec(x * .3, y * .3, z * .35 + g.value('time') * 1.1), 1.0, 2.0) * 1.1 + .45; heat = (ht * pulse).sat(); mol = g.obj('molten')
        sh = g.adds(sh, g.emit(g.ramp(heat, [(0, (.10, .004, .0)), (.35, (1.0, .10, .008)), (.7, (1.0, .34, .04)), (1, (1.0, .72, .28))]), (heat ** (1.7 if NT else 1.0) * (2.6 if NT else 7.0) + ha * (.05 if NT else .16)) * mol)); cheap = g.adds(cheap, g.emit((1.0, .28, .04), ht * mol * 5.0))
    out.append(done(sh, cheap))
    g, done, uv, c, m, k = start('Eye'); out.append(done(g.adds(g.bsdf(Base_Color=c, Roughness=.3, Coat_Weight=1.0, Coat_Roughness=.02), g.emit(c, m[1] * g.obj('glow'))), g.diff(c)))
    g, done, uv, c, (h, ve, mo), k = start('Membrane'); a, b = c8['mem'], c8['mem2']; nrm = g.bump(h, .9, k * .16); tc = g.mul(g.mix(ve, lin(np.array(a) * (3.4, 2.9, 2.3)), lin(b, .9)), mo * 1.2 + .35)
    sh = g.mixs(.52, g.bsdf(Base_Color=c, Roughness=.52, Coat_Weight=.12, Coat_Roughness=.4, Normal=nrm), g.shader('ShaderNodeBsdfTranslucent', Color=tc, Normal=nrm)); out.append(done(dress(g, sh, uv, k), g.mixs(.5, g.diff(lin(a)), g.shader('ShaderNodeBsdfTranslucent', Color=lin(a, 2.2)))))
    g, done, uv, c, (h, th, _), k = start('Mouth'); em = g.emit((1.0, .30, .04), th * g.smooth(.0, .3, g.obj('jaw')) * (g.obj('molten') * 9.0 + 2.0) * (1.0 if obs else 0.0)); out.append(done(g.adds(g.bsdf(Base_Color=c, Roughness=.22, Normal=g.bump(h, .5, k * .05)), em), g.adds(g.diff(c), em)))
    g, done, uv, c, (h, _, _), k = start('Horn'); out.append(done(dress(g, g.bsdf(Base_Color=c, Roughness=h * .2 + .32, Coat_Weight=.3, Coat_Roughness=.2, Normal=g.bump(h, .6, k * .05)), uv, k), g.diff(lin(c8['bone'], .7)))); return out
HIDES = {k: hides(k) for k in TOPO}; SCL = {c[0]: c[2] for c in ST['cast']}; DOBJ = {}
def dragon(cid, cname):
    if cid in DOBJ: return DOBJ[cid]
    t = TOPO[cname]; m = mesh('D_' + cid, t['rest'], t['F'], HIDES[cname], t['mi'], True, {'rest': ('POINT', 'FLOAT_VECTOR', t['rest']), 'velocity': ('POINT', 'FLOAT_VECTOR', np.zeros_like(t['rest']))}); m.uv_layers.new(name='UVMap').data.foreach_set('uv', AUV); o = add('D_' + cid, m); o['sc'] = float(SCL[cid])
    o['glow'] = {'siege': 1.6, 'whelp': .8}.get(cname, .7); DOBJ[cid] = o; return o
def put(o, P, Q):
    """centre of the shutter, with a velocity for the blur"""
    m = o.data; m.vertices.foreach_set('co', ((P + Q) * .5).ravel()); m.attributes['velocity'].data.foreach_set('vector', ((Q - P) * VK).ravel()); m.update()
VK = 60.0                                   # the two samples are half a frame (1/60 s) apart

# ---------------------------------------------------------------- marauders, banner, ice towers
g, done = material('Men', fogt); P = g.geo('Position'); C = g.attr('Col', out='Color'); rm = g.xyz(g.attr('rm')); n = g.tile(TILE, g.attr('loc'), .16, False)[0]; c = g.mul(C, n * .9 + .55)
m_men = done(g.adds(g.bsdf(Base_Color=c, Roughness=rm[0] + (n - .5) * .2, Metallic=rm[1], Normal=g.bump(n, .4, .03)), g.emit(C, rm[2] * 6.0)), g.diff(C))
NMEN = 100; Vn, Fn = men.VPER, len(men.FACES); MF = (men.FACES[None] + (np.arange(NMEN) * Vn)[:, None, None]).reshape(-1, 3); Mv = np.zeros((NMEN * Vn, 3), 'f4'); mm = men.MATS[men.FMAT]
fcol = np.concatenate([mm[:, :3], np.ones((Fn, 1), 'f4')], 1); MEN = add('Men', mesh('Men', Mv, MF, [m_men], None, True, {'Col': ('CORNER', 'FLOAT_COLOR', np.tile(np.repeat(fcol, 3, 0), (NMEN, 1))), 'rm': ('CORNER', 'FLOAT_VECTOR', np.tile(np.repeat(mm[:, 3:6], 3, 0), (NMEN, 1))), 'loc': ('POINT', 'FLOAT_VECTOR', np.concatenate([(men.LOC + k * 1.37) for k in range(NMEN)])), 'velocity': ('POINT', 'FLOAT_VECTOR', Mv)}))
def put_men(P, Q):
    a, b = men.build(P), men.build(Q)
    if len(a) and len(b):        # the two samples may list the men in another order (one steps in or out between them): pair them by place
        d = np.linalg.norm(a.mean(1)[None] - b.mean(1)[:, None], axis=-1); j = d.argmin(1); a = np.where((d.min(1) < .5)[:, None, None], a[j], b)
    k = min(len(a), len(b), NMEN); A_, B_ = np.full((NMEN, Vn, 3), -500., 'f4'), np.full((NMEN, Vn, 3), -500., 'f4'); A_[:k] = a[:k]; B_[:k] = b[:k]; put(MEN, zup(A_), zup(B_))
g, done = material('Banner', fogt); uv = g.attr('cloth');   # not 'uv': Cycles keeps that name for a real uv map and reads zero
u, v, _ = g.xyz(uv); n = g.noise(uv, 5.0, 5.0, .6); bn = g.value('burn'); th = bn * 1.35 - .12; k = n * .75 + (1.0 - u) * .2 + (1.0 - v) * .25 - th; wv = g.noise(uv, 90.0, 2.0); on = g.math('GREATER_THAN', bn, .001)
c = g.mul(g.mix(g.smooth(.06, .03, (v - .5).abs()) * .0, (.78, .50, .12), (.4, .1, .05)), wv * .5 + .75); c = g.mix(g.smooth(.22, .0, k) * on, c, (.02, .015, .01)); body = g.mixs(.35, g.bsdf(Base_Color=c, Roughness=.85, Sheen_Weight=.3), g.shader('ShaderNodeBsdfTranslucent', Color=c))
m_ban = done(g.mixs(g.math('GREATER_THAN', k, 0.0), g.shader('ShaderNodeBsdfTransparent'), g.adds(body, g.emit((1.0, .32, .05), g.smooth(.07, .0, k) * on * 14.0))))
buv = ST['bannerUV'].reshape(-1, 2); BN = add('Banner', mesh('Banner', np.zeros((len(buv), 3)), ST['bannerI'].astype('i4'), [m_ban], None, True, {'cloth': ('POINT', 'FLOAT_VECTOR', np.concatenate([buv, np.zeros((len(buv), 1), 'f4')], 1)), 'velocity': ('POINT', 'FLOAT_VECTOR', np.zeros((len(buv), 3)))})); sb = BN.modifiers.new('s', 'SUBSURF'); sb.render_levels = 2; sb.levels = 0
POLE0 = None; ICEO = [None] * len(ST['ice']); ICEK = [None] * len(ST['ice'])
ICET = [cadset.IceTower(SET, q, i, zup) for i, q in enumerate(ST['ice'])] if HAS['ice'] else []
def put_ice(i, d):
    if ICET: return ICET[i].pose(d, FNOW, zup)
    key = None if d is None else (round(d['build'], 5), round(float(d['heat']), 4), float(np.abs(d['Q']).sum()))
    if key == ICEK[i]: return
    ICEK[i] = key
    if ICEO[i]: m = ICEO[i].data; bpy.data.objects.remove(ICEO[i]); bpy.data.meshes.remove(m); ICEO[i] = None
    if d is not None: o = ICEO[i] = prop(f'Ice{i}', (d['P'] + d['Q']) * .5, ST['ice'][i]['C'], .035 if d['build'] > .3 else 0, .8); o['heat'] = float(d['heat']); o['build'] = 0.0 if d['build'] >= 1 else 1 - d['build']

# ---------------------------------------------------------------- lights: a real one in every brazier, and the loose fire of the fight
def light(name, col, e, r): l = bpy.data.lights.new(name, 'POINT'); l.color = col; l.energy = e; l.shadow_soft_size = r; o = bpy.data.objects.new(name, l); sc.collection.objects.link(o); return o
FIRE = ST['fire']; BRZ = []
SP = ST['stat']['P'].reshape(-1, 3); CAPY = [f[1] + .1 for f in FIRE]
g, done = material('Coals', fogt); P = g.geo('Position'); n = g.noise(P, 1.3, 4.0, .65, w=g.value('time') * .7); ck = g.voro(P, 4.6, 'DISTANCE_TO_EDGE'); ht = g.smooth(.30, .75, n) * ((1.0 - g.smooth(.0, .16, ck)) * .9 + .10); m_coal = done(g.adds(g.bsdf(Base_Color=(.022, .016, .013), Roughness=.9, Normal=g.bump(ck.min(.2), 1.0, .5)), g.emit(g.mix(ht, (.9, .06, .004), (1.0, .36, .06)), ht * 7.0)), g.emit((1.0, .28, .05), 1.6))
def bowls():
    B = men.lathe([(-.05, .62), (.0, .95), (.12, 1.18), (.42, 1.34), (.46, 1.30), (.40, 1.20), (.20, 1.05)], 16); K = men.lathe([(.16, 1.12), (.34, .98), (.52, .66), (.62, .30), (.64, .04)], 14); r = np.random.default_rng(1); V, F, M = [], [], []; o = 0
    for (x, top, z, tier), y in zip(FIRE, CAPY):
        for (v, f), m in (((K, 1),) if HAS['fire'] else ((B, 0), (K, 1))): V.append(v * (1.0 if m == 0 else 1 + r.uniform(-.12, .12, v.shape)) + np.array([x, y - (1.14 if HAS['fire'] else .03), z])); F.append(f + o); M.append(np.full(len(f), m)); o += len(v)
    V, F = np.concatenate(V), np.concatenate(F); add('Bowls', mesh('Bowls', zup(V), F, [m_iron, m_coal], np.concatenate(M), True, {'Col': ('POINT', 'FLOAT_COLOR', np.tile([.07, .068, .07, 1.0], (len(V), 1)))}))
bowls()
for i, (x, top, z, tier) in enumerate(FIRE): o = light(f'B{i}', (1.0, .43, .13), 0, .45); o.location = (x, -z, CAPY[i] + 1.7); BRZ.append(o)
DYN = [light(f'X{i}', (1, 1, 1), 0, .6) for i in range(20)]; PORT = light('Port', (.25, .62, 1.0), 0, 2.0); PORT.location = zv(ST['portal']['c']) + Vector((0, -2.5, 0))
BRE = light('Breath', (1.0, .40, .10), 0, 1.3); JAWL = light('Jaw', (1.0, .42, .11), 0, .7); TIP = int(np.argmax(np.asarray(ST['cfg']['siege']['rest']).reshape(-1, 3)[:, 2]))      # JAWL: by night the fire at his teeth lights his face
def soft(i): l = bpy.data.lights.new(f'S{i}', 'AREA'); l.shape = 'RECTANGLE'; o = bpy.data.objects.new(f'S{i}', l); sc.collection.objects.link(o); o.visible_camera = False; o.hide_render = True; return o
SOFT = [soft(i) for i in range(4)] if NT else []      # a look's lamps with a face, to be seen in polished scales: [[position, aim, colour, watts, width, height], ...]
KEYS = [light(f'K{i}', (1, 1, 1), 0, 1.6) for i in range(4)]      # a look's own lights: [[position, colour, watts, size], ...]
BXZ = np.array([[f[0], f[1], f[2]] for f in FIRE], 'f4')
def lights(fr, i):
    t = fr['t']
    for k, o in enumerate(BRZ): o.data.energy = 270 * (1 + .16 * np.sin(t * 11 + k * 2.1) + .12 * np.sin(t * 17.3 + k * 5.7))
    F, C, K = fr['fx']['F'].reshape(-1, 4), fr['fx']['C'].reshape(-1, 4), fr['fx']['K']; m = (K < 1) & (C[:, :3].max(1) > .5); F, C = F[m], C[m]; L = []
    if len(F):
        d = np.full(len(F), 1e9, 'f4')
        for a in range(0, len(F), 4000): q = F[a:a+4000, None, :3] - BXZ[None]; d[a:a+4000] = np.where((np.abs(q[:, :, 1] - 1.0) < 3.0), np.hypot(q[:, :, 0], q[:, :, 2]), 1e9).min(1)
        F, C = F[d > .75], C[d > .75]
    if len(F):
        w = C[:, :3] * (C[:, 3:4] * F[:, 3:4] ** 2); cell = np.floor(F[:, :3] / 5.0).astype('i8'); _, inv = np.unique(cell, axis=0, return_inverse=True); inv = inv.ravel(); n = inv.max() + 1; e = np.stack([np.bincount(inv, w[:, a], n) for a in range(3)], 1); s = np.maximum(w.sum(1), 1e-6); p = np.stack([np.bincount(inv, s * F[:, a], n) for a in range(3)], 1) / np.bincount(inv, s, n)[:, None]
        for a in np.argsort(-e.sum(1))[:len(DYN)]: L.append((p[a], e[a]))
    for k, o in enumerate(DYN):
        if k < len(L) and L[k][1].max() > .15: p, e = L[k]; o.location = zv(p); o.data.color = tuple((e / e.max()).tolist()); o.data.energy = float(min(e.max() * 34, 3600)); o.hide_render = False
        else: o.hide_render = True
    PORT.data.energy = 900 + 900 * fr['portal']
    for o, q in zip(KEYS, (fr.get('key') or []) + [None] * 4):
        o.hide_render = q is None
        if q: o.location = zv(q[0]); o.data.color = q[1]; o.data.energy = q[2]; o.data.shadow_soft_size = q[3]
    for o, q in zip(SOFT, (fr.get('soft') or []) + [None] * 4):
        o.hide_render = q is None
        if q: o.location = zv(q[0]); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (zv(q[0]) - zv(q[1])).to_track_quat('Z', 'Y'); o.data.color = q[2]; o.data.energy = q[3]; o.data.size = q[4]; o.data.size_y = q[5]
    pl = fr['pl']; w = float(pl['w']) if pl and 36.3 < t < 42.75 else 0.0      # what the breath lights: the page's own cue, a little above the fire
    BRE.hide_render = w < .01
    if w >= .01: x, y, z = pl['p']; BRE.location = (x + (2.8 if t > 39 else 0), -z, y + 1.6 + (1.2 if t > 39 else 0)); BRE.data.energy = 5200 * w * (1 + .10 * np.sin(t * 23) + .07 * np.sin(t * 37.1))
    sg = [d for d in fr['D'] if d['id'] == 'siege'] if NT else []; JAWL.hide_render = not sg      # before and after the breath a banked glow, so the face still reads
    if sg: q = np.asarray(sg[0]['Q']).reshape(-1, 3)[TIP]; c = np.array(pl['p'] if w >= .01 else ST['flag']) * 1.0; a = q + (c - q) / max(np.linalg.norm(c - q), 1e-3) * 2.8; JAWL.location = zv(a); JAWL.data.energy = (260 + 2300 * w) * (1 + .14 * np.sin(t * 29) + .09 * np.sin(t * 43.7))

cam = bpy.data.cameras.new('Cam'); co = bpy.data.objects.new('Cam', cam); sc.collection.objects.link(co); sc.camera = co; cam.sensor_fit = 'VERTICAL'; cam.sensor_height = 24; cam.clip_start = .2; cam.clip_end = 6000; cam.dof.use_dof = True
def look(c): e, a = zv(c['eye']), zv(c['at']); return Matrix.Translation(e) @ (e - a).to_track_quat('Z', 'Y').to_matrix().to_4x4()
def camera(fr, i):
    co.animation_data_clear(); cam.animation_data_clear()
    for c, f in ((fr['cam0'], i - .25), (fr['cam1'], i + .25)):
        lens = 12 / np.tan(np.radians(c['fov']) / 2); M = look(c); co.location = M.to_translation(); q = M.to_quaternion(); co.rotation_mode = 'QUATERNION'
        if c is fr['cam1'] and q.dot(q0) < 0: q.negate()
        q0 = q.copy(); co.rotation_quaternion = q; cam.lens = lens; cam.dof.focus_distance = c['focus']; co.keyframe_insert('location', frame=f); co.keyframe_insert('rotation_quaternion', frame=f); cam.keyframe_insert('lens', frame=f)
    for ad in (co.animation_data, cam.animation_data):
        for fc in ad.action.fcurves:
            for kp in fc.keyframe_points: kp.interpolation = 'LINEAR'
    c = fr['cam1']; Fpx = 360 / np.tan(np.radians(c['fov']) / 2); R = max(c['aper'], 1e-4) * 13 * c['focus'] / Fpx; cam.dof.aperture_fstop = (12 / np.tan(np.radians(c['fov']) / 2) / 1000) / (2 * R)
DIAL = [(n, n.name) for m in list(bpy.data.materials) + list(bpy.data.worlds) if m.use_nodes for n in m.node_tree.nodes if n.type == 'VALUE']
def dial(**kw):
    for n, k in DIAL:
        k = k.split('.')[0]
        if k in kw and abs(n.outputs[0].default_value - kw[k]) > 1e-6: n.outputs[0].default_value = kw[k]
print('scene', len(sc.objects), 'objects', flush=True)

def frame(i):
    global POLE0, FNOW; FNOW = i
    fr = load(os.path.join(A.data, f'{i:05d}.bin')); t = fr['t']; seen = set()
    dial(time=t, cloudt=t * .004, rift=fr['rift'], portal=fr['portal'], burn=fr['burn'])
    for d in fr['D']:
        k = TOPO[d['cfg']]; o = dragon(d['id'], d['cfg']); seen.add(d['id']); o.hide_render = False; P, Q = zup(d['P'])[k['first']], zup(d['Q'])[k['first']]; put(o, P, Q)
        for a in ('molten', 'frost', 'burn', 'jaw', 'hit'): o[a] = float(d[a])
    for k, o in DOBJ.items():
        if k not in seen: o.hide_render = True
    put_men(fr['march'][0], fr['march'][1]); put(BN, zup(fr['banner'][0]), zup(fr['banner'][1])); BN.hide_render = fr['burn'] >= .999
    key = float(np.abs(fr['pole'][1]).sum())
    if key != POLE0:
        global pole; m = pole.data; bpy.data.objects.remove(pole); bpy.data.meshes.remove(m); pole = prop('Pole', (fr['pole'][0] + fr['pole'][1]) * .5, ST['pole']['C'], 0, 0.0); POLE0 = key
    for n, x in enumerate(fr['ice']): put_ice(n, x)
    if A.solo:                             # one dragon cut out, with its alpha beside it (the app icon)
        rd.film_transparent = True
        for o in sc.objects:
            if o.type == 'MESH': o.hide_render = o.name != 'D_' + A.solo
        o = DOBJ[A.solo]; T_ = TOPO[{c[0]: c[1] for c in ST['cast']}[A.solo]]; rx, rz = T_['rest'][:, 0], T_['rest'][:, 2]; eye = np.array(zv(fr['cam0']['eye'])); co_ = np.empty(len(rx) * 3, 'f4'); o.data.vertices.foreach_get('co', co_); far = np.linalg.norm(co_.reshape(-1, 3) - eye, axis=1)
        sd = 1 if far[rx > 4].mean() > far[rx < -4].mean() else -1; wing = (rx * sd > 2.6) & (rz < 10.5); co_ = co_.reshape(-1, 3); co_[wing] = co_[np.argmin(np.abs(rx) + np.abs(rz))]; o.data.vertices.foreach_set('co', co_.ravel()); o.data.attributes['velocity'].data.foreach_set('vector', np.zeros(len(rx) * 3, 'f4')); o.data.update()      # his far wing would only clutter the picture: tuck it into the body
    lights(fr, i); camera(fr, i); sc.frame_set(i); cy.seed = i * 7 + 1
    tmp = os.path.join(A.out, f'_{os.getpid()}'); rd.filepath = tmp; bpy.ops.render.render(write_still=True)
    im = bpy.data.images.load(tmp + '.exr'); px = np.empty(A.w * A.h * 4, 'f4'); im.pixels.foreach_get(px); bpy.data.images.remove(im); os.remove(tmp + '.exr')
    if A.solo: np.save(os.path.join(A.out, f'{i:05d}.alpha.npy'), px.reshape(A.h, A.w, 4)[::-1, :, 3])
    a = px.reshape(A.h, A.w, 4)[::-1, :, :3]; f = os.path.join(A.out, f'{i:05d}.npy'); np.save(f + '.part.npy', np.clip(a, 0, 6e4).astype('f2')); os.replace(f + '.part.npy', f)
    if A.png:
        x = a * 1.08; x = np.clip((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0, 1); im = bpy.data.images.new('p', A.w, A.h); im.pixels.foreach_set(np.concatenate([x[::-1], np.ones((A.h, A.w, 1), 'f4')], 2).astype('f4').ravel()); im.filepath_raw = f[:-4] + '.png'; im.file_format = 'PNG'; im.save(); bpy.data.images.remove(im)
L = []
for p in A.frames.split(','): L += list(range(int(p.split('-')[0]), int(p.split('-')[1]) + 1)) if '-' in p else [int(p)]
for i in L:
    if os.path.exists(os.path.join(A.out, f'{i:05d}.npy')): continue
    while not os.path.exists(os.path.join(A.data, f'{i:05d}.bin')): time.sleep(2)
    t0 = time.time(); frame(i); print('frame', i, f'{time.time() - t0:.1f}s', flush=True)
