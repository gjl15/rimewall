# The Siege Drake's eye, path-traced in Blender Cycles. Procedural only: no image assets except an optional
# reflection plate (a frame of the base from the WebGL film) that the cornea reflects.
# usage: python3 eye.py OUTDIR START END [shot] [w h samples]
import bpy, math, sys, os
from mathutils import Vector, Euler

args = sys.argv[1:]
OUT = args[0]; F0 = int(args[1]); F1 = int(args[2]); SHOT = args[3] if len(args) > 3 else 'open'
W = int(args[4]) if len(args) > 4 else 1280; H = int(args[5]) if len(args) > 5 else 720; SAMPLES = int(args[6]) if len(args) > 6 else 48
PLATE = os.environ.get('PLATE')
FPS = 30

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = SAMPLES
sc.cycles.use_denoising = True
try: sc.cycles.denoiser = 'OPENIMAGEDENOISE'
except Exception: pass
sc.cycles.max_bounces = 6; sc.cycles.transparent_max_bounces = 6; sc.cycles.transmission_bounces = 6; sc.cycles.glossy_bounces = 3; sc.cycles.diffuse_bounces = 2
sc.cycles.caustics_reflective = False; sc.cycles.caustics_refractive = False
sc.render.resolution_x = W; sc.render.resolution_y = H; sc.render.resolution_percentage = 100
sc.render.image_settings.file_format = 'JPEG'; sc.render.image_settings.quality = 92
sc.view_settings.view_transform = 'AgX'
try: sc.view_settings.look = 'AgX - Punchy'
except Exception: pass
sc.render.fps = FPS

def node_mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    out = nt.nodes.new('ShaderNodeOutputMaterial'); return m, nt, out
def N(nt, t, **kw):
    n = nt.nodes.new(t)
    for k, v in kw.items():
        if k in n.inputs: n.inputs[k].default_value = v
        else: setattr(n, k, v)
    return n
def L(nt, a, b): nt.links.new(a, b)
def val(nt, name, v):
    n = N(nt, 'ShaderNodeValue'); n.label = name; n.name = name; n.outputs[0].default_value = v; return n

# ---------------- animation curves per shot (all in seconds within the shot) ----------------
def smooth(a, b, x): t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t)
def pose(t):
    """lid open 0..1, pupil width, brow (0 calm .. 1 rage), gaze (x,z), iris glow, wet (tear film), tremble"""
    if SHOT == 'open':        # the smash cut: the eye snaps open, the pupil slams to a slit
        lid = smooth(0.2, 0.5, t) * 0.95
        pupil = 0.55 - 0.44 * smooth(0.55, 1.05, t)
        return dict(lid=lid, pupil=pupil, brow=0.2 + 0.1 * smooth(0.5, 1.2, t), gx=0.0, gz=0.02 * math.sin(t * 2), glow=0.7 + 0.6 * smooth(0.5, 1.2, t), wet=0.3, trem=0.0)
    if SHOT == 'notice':      # something new: the eye darts to the ice tower being raised, narrows
        dart = smooth(0.3, 0.5, t)
        return dict(lid=0.92 - 0.18 * smooth(0.8, 1.7, t), pupil=0.14 - 0.06 * smooth(0.7, 1.5, t), brow=0.25 + 0.35 * smooth(0.8, 1.7, t),
                    gx=-0.28 * dart, gz=-0.10 * dart, glow=1.0, wet=0.3, trem=0.0)
    if SHOT == 'grief':       # his kin fall: wide, wet, trembling, then the brow comes down and the fire rises
        wide = 1 - smooth(1.5, 2.1, t)   # 3 s: grief, a tear, then the fire comes up
        return dict(lid=0.98 * wide + 0.45 * (1 - wide), pupil=0.30 * wide + 0.06 * (1 - wide), brow=0.05 * wide + 1.0 * (1 - wide),
                    gx=0.05 * math.sin(t * 1.3), gz=-0.15 + 0.03 * math.sin(t * 5), glow=0.7 + 0.5 * (1 - wide), wet=1.0, trem=wide, tear=smooth(0.3, 1.8, t))
    return dict(lid=0.9, pupil=0.2, brow=0.3, gx=0, gz=0, glow=1, wet=0.3, trem=0)

# ---------------- the eyeball ----------------
bpy.ops.mesh.primitive_uv_sphere_add(segments=96, ring_count=64, radius=1.0)
eye = bpy.context.object; eye.name = 'Eye'; bpy.ops.object.shade_smooth()
m, nt, out = node_mat('Iris')
tc = N(nt, 'ShaderNodeTexCoord'); sep = N(nt, 'ShaderNodeSeparateXYZ'); L(nt, tc.outputs['Object'], sep.inputs[0])
# the eye looks down -Y: radial distance in the XZ plane, angle around it
def math_node(op, a=None, b=None, v0=None, v1=None):
    n = N(nt, 'ShaderNodeMath', operation=op)
    if a is not None: L(nt, a, n.inputs[0])
    elif v0 is not None: n.inputs[0].default_value = v0
    if b is not None: L(nt, b, n.inputs[1])
    elif v1 is not None: n.inputs[1].default_value = v1
    return n
x2 = math_node('MULTIPLY', sep.outputs['X'], sep.outputs['X']); z2 = math_node('MULTIPLY', sep.outputs['Z'], sep.outputs['Z'])
r = math_node('SQRT', math_node('ADD', x2.outputs[0], z2.outputs[0]).outputs[0])
ang = math_node('ARCTAN2', sep.outputs['Z'], sep.outputs['X'])
pw = val(nt, 'pupil', 0.2)
# slit pupil: (x/w)^2 + (z/0.62)^2 < 1
xw = math_node('DIVIDE', sep.outputs['X'], pw.outputs[0]); xw2 = math_node('MULTIPLY', xw.outputs[0], xw.outputs[0])
zh = math_node('DIVIDE', sep.outputs['Z'], None, None, 0.66); zh2 = math_node('MULTIPLY', zh.outputs[0], zh.outputs[0])
pd = math_node('ADD', xw2.outputs[0], zh2.outputs[0])
pupil = N(nt, 'ShaderNodeMapRange'); L(nt, pd.outputs[0], pupil.inputs['Value']); pupil.inputs['From Min'].default_value = 0.85; pupil.inputs['From Max'].default_value = 1.15
# fibres: noise stretched along the radius
fc = N(nt, 'ShaderNodeCombineXYZ'); L(nt, math_node('MULTIPLY', ang.outputs[0], None, None, 9.0).outputs[0], fc.inputs['X']); L(nt, math_node('MULTIPLY', r.outputs[0], None, None, 1.2).outputs[0], fc.inputs['Y'])
fn = N(nt, 'ShaderNodeTexNoise', noise_dimensions='2D'); fn.inputs['Scale'].default_value = 6.0; fn.inputs['Detail'].default_value = 8.0; fn.inputs['Roughness'].default_value = 0.65
L(nt, fc.outputs[0], fn.inputs['Vector'])
iris_ramp = N(nt, 'ShaderNodeValToRGB'); L(nt, r.outputs[0], iris_ramp.inputs['Fac'])
cr = iris_ramp.color_ramp; cr.interpolation = 'EASE'
cr.elements[0].position = 0.0; cr.elements[0].color = (1.0, 0.78, 0.22, 1)
cr.elements[1].position = 0.45; cr.elements[1].color = (0.85, 0.22, 0.02, 1)
e = cr.elements.new(0.68); e.color = (0.32, 0.05, 0.01, 1)
e = cr.elements.new(0.80); e.color = (0.06, 0.01, 0.004, 1)
e = cr.elements.new(0.90); e.color = (0.02, 0.01, 0.01, 1)
fibmix = N(nt, 'ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY'); fibmix.inputs['Factor'].default_value = 0.75
L(nt, iris_ramp.outputs['Color'], fibmix.inputs[6]); fr = N(nt, 'ShaderNodeMapRange'); L(nt, fn.outputs['Fac'], fr.inputs['Value']); fr.inputs['From Min'].default_value = 0.3; fr.inputs['From Max'].default_value = 0.7; fr.inputs['To Min'].default_value = 0.35; fr.inputs['To Max'].default_value = 1.6
fcol = N(nt, 'ShaderNodeCombineColor'); [L(nt, fr.outputs[0], fcol.inputs[i]) for i in range(3)]; L(nt, fcol.outputs[0], fibmix.inputs[7])
# pupil black, iris lit from within
pmix = N(nt, 'ShaderNodeMix', data_type='RGBA'); L(nt, pupil.outputs[0], pmix.inputs['Factor']); pmix.inputs[6].default_value = (0.0, 0.0, 0.0, 1); L(nt, fibmix.outputs[2], pmix.inputs[7])
glow = val(nt, 'glow', 1.0)
bsdf = N(nt, 'ShaderNodeBsdfPrincipled'); L(nt, pmix.outputs[2], bsdf.inputs['Base Color']); bsdf.inputs['Roughness'].default_value = 0.45
L(nt, pmix.outputs[2], bsdf.inputs['Emission Color']); L(nt, glow.outputs[0], bsdf.inputs['Emission Strength'])
L(nt, bsdf.outputs[0], out.inputs[0]); eye.data.materials.append(m)

# ---------------- the cornea: a clear lens over the iris ----------------
bpy.ops.mesh.primitive_uv_sphere_add(segments=96, ring_count=64, radius=1.04)
cor = bpy.context.object; cor.name = 'Cornea'; bpy.ops.object.shade_smooth(); cor.scale = (1, 1.06, 1)
m, nt, out = node_mat('Cornea')
g = N(nt, 'ShaderNodeBsdfPrincipled'); g.inputs['Base Color'].default_value = (1, 1, 1, 1); g.inputs['Transmission Weight'].default_value = 1.0
g.inputs['IOR'].default_value = 1.376; g.inputs['Roughness'].default_value = 0.0; L(nt, g.outputs[0], out.inputs[0])
cor.data.materials.append(m); cor.parent = eye

# ---------------- scaled skin: obsidian plates, molten seams ----------------
def skin_material(name):
    m, nt, out = node_mat(name)
    tc = N(nt, 'ShaderNodeTexCoord')
    warp = N(nt, 'ShaderNodeTexNoise'); warp.inputs['Scale'].default_value = 1.6; warp.inputs['Detail'].default_value = 2.0; L(nt, tc.outputs['Object'], warp.inputs['Vector'])
    wsub = N(nt, 'ShaderNodeVectorMath', operation='SUBTRACT'); L(nt, warp.outputs['Color'], wsub.inputs[0]); wsub.inputs[1].default_value = (0.5, 0.5, 0.5)
    wsc = N(nt, 'ShaderNodeVectorMath', operation='SCALE'); L(nt, wsub.outputs[0], wsc.inputs[0]); wsc.inputs['Scale'].default_value = 0.55
    wco = N(nt, 'ShaderNodeVectorMath', operation='ADD'); L(nt, tc.outputs['Object'], wco.inputs[0]); L(nt, wsc.outputs[0], wco.inputs[1])
    vor = N(nt, 'ShaderNodeTexVoronoi', feature='DISTANCE_TO_EDGE'); vor.inputs['Scale'].default_value = 5.5; vor.inputs['Randomness'].default_value = 0.85; L(nt, wco.outputs[0], vor.inputs['Vector'])
    vorc = N(nt, 'ShaderNodeTexVoronoi', feature='F1'); vorc.inputs['Scale'].default_value = 5.5; vorc.inputs['Randomness'].default_value = 0.85; L(nt, wco.outputs[0], vorc.inputs['Vector'])
    nz = N(nt, 'ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 40.0; nz.inputs['Detail'].default_value = 6.0; L(nt, tc.outputs['Object'], nz.inputs['Vector'])
    edge = N(nt, 'ShaderNodeMapRange'); L(nt, vor.outputs['Distance'], edge.inputs['Value']); edge.inputs['From Min'].default_value = 0.0; edge.inputs['From Max'].default_value = 0.12
    dome = N(nt, 'ShaderNodeMath', operation='POWER'); L(nt, edge.outputs[0], dome.inputs[0]); dome.inputs[1].default_value = 0.5
    bumph = N(nt, 'ShaderNodeMath', operation='ADD'); L(nt, dome.outputs[0], bumph.inputs[0]); L(nt, math_mul(nt, nz.outputs['Fac'], 0.12), bumph.inputs[1])
    bump = N(nt, 'ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.9; bump.inputs['Distance'].default_value = 0.05; L(nt, bumph.outputs[0], bump.inputs['Height'])
    ramp = N(nt, 'ShaderNodeValToRGB'); L(nt, vorc.outputs['Color'], ramp.inputs['Fac'])  # per-scale variation
    ramp.color_ramp.elements[0].color = (0.020, 0.018, 0.022, 1); ramp.color_ramp.elements[1].color = (0.11, 0.075, 0.06, 1)
    darken = N(nt, 'ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY'); darken.inputs['Factor'].default_value = 1.0
    L(nt, ramp.outputs['Color'], darken.inputs[6]); ec = N(nt, 'ShaderNodeCombineColor'); [L(nt, dome.outputs[0], ec.inputs[i]) for i in range(3)]; L(nt, ec.outputs[0], darken.inputs[7])
    seam = N(nt, 'ShaderNodeMapRange'); L(nt, vor.outputs['Distance'], seam.inputs['Value']); seam.inputs['From Min'].default_value = 0.02; seam.inputs['From Max'].default_value = 0.0
    heat = val(nt, 'heat', 1.0)
    hm = N(nt, 'ShaderNodeTexNoise'); hm.inputs['Scale'].default_value = 2.2; L(nt, tc.outputs['Object'], hm.inputs['Vector'])
    hmr = N(nt, 'ShaderNodeMapRange'); L(nt, hm.outputs['Fac'], hmr.inputs['Value']); hmr.inputs['From Min'].default_value = 0.47; hmr.inputs['From Max'].default_value = 0.62
    sm = N(nt, 'ShaderNodeMath', operation='MULTIPLY'); L(nt, seam.outputs[0], sm.inputs[0]); L(nt, hmr.outputs[0], sm.inputs[1])
    es = N(nt, 'ShaderNodeMath', operation='MULTIPLY'); L(nt, sm.outputs[0], es.inputs[0]); L(nt, heat.outputs[0], es.inputs[1])
    b = N(nt, 'ShaderNodeBsdfPrincipled'); L(nt, darken.outputs[2], b.inputs['Base Color'])
    rough = N(nt, 'ShaderNodeMapRange'); L(nt, dome.outputs[0], rough.inputs['Value']); rough.inputs['To Min'].default_value = 0.55; rough.inputs['To Max'].default_value = 0.22
    L(nt, rough.outputs[0], b.inputs['Roughness']); b.inputs['Coat Weight'].default_value = 0.25; b.inputs['Coat Roughness'].default_value = 0.2
    b.inputs['Emission Color'].default_value = (1.0, 0.28, 0.03, 1); L(nt, es.outputs[0], b.inputs['Emission Strength'])
    L(nt, bump.outputs[0], b.inputs['Normal']); L(nt, b.outputs[0], out.inputs[0])
    return m
def math_mul(nt, a, k):
    n = N(nt, 'ShaderNodeMath', operation='MULTIPLY'); L(nt, a, n.inputs[0]); n.inputs[1].default_value = k; return n.outputs[0]
TEX = os.environ.get('TEX')   # Nano Banana maps: <TEX>_albedo.png, <TEX>_normal_gl.png, <TEX>_height16.png
def nb_skin_material(name):
    m, nt, out = node_mat(name)
    tc = N(nt, 'ShaderNodeTexCoord'); mp = N(nt, 'ShaderNodeMapping'); mp.inputs['Scale'].default_value = (0.2, 0.2, 0.2); L(nt, tc.outputs['Object'], mp.inputs['Vector'])
    def img(path, color):
        n = N(nt, 'ShaderNodeTexImage'); n.image = bpy.data.images.load(path); n.image.colorspace_settings.name = 'sRGB' if color else 'Non-Color'
        n.projection = 'BOX'; n.projection_blend = 0.5; L(nt, mp.outputs[0], n.inputs['Vector']); return n
    alb, nrm, hgt = img(TEX + '_albedo.png', True), img(TEX + '_normal_gl.png', False), img(TEX + '_height16.png', False)
    nm = N(nt, 'ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = 1.2; L(nt, nrm.outputs['Color'], nm.inputs['Color'])
    bump = N(nt, 'ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.55; bump.inputs['Distance'].default_value = 0.08
    L(nt, hgt.outputs['Color'], bump.inputs['Height']); L(nt, nm.outputs['Normal'], bump.inputs['Normal'])
    # the seams Nano Banana painted orange are the molten ones: emission where the albedo is hot
    sep = N(nt, 'ShaderNodeSeparateColor'); L(nt, alb.outputs['Color'], sep.inputs[0])
    hot = N(nt, 'ShaderNodeMath', operation='SUBTRACT'); L(nt, sep.outputs[0], hot.inputs[0]); L(nt, sep.outputs[2], hot.inputs[1])
    hotr = N(nt, 'ShaderNodeMapRange'); L(nt, hot.outputs[0], hotr.inputs['Value']); hotr.inputs['From Min'].default_value = 0.08; hotr.inputs['From Max'].default_value = 0.45
    mg = N(nt, 'ShaderNodeTexNoise', noise_dimensions='4D'); mg.inputs['Scale'].default_value = 1.2; mg.inputs['Detail'].default_value = 3.0; L(nt, tc.outputs['Object'], mg.inputs['Vector'])
    mw = val(nt, 'magmaW', 0.0); L(nt, mw.outputs[0], mg.inputs['W'])
    mr = N(nt, 'ShaderNodeMapRange'); L(nt, mg.outputs['Fac'], mr.inputs['Value']); mr.inputs['From Min'].default_value = 0.38; mr.inputs['From Max'].default_value = 0.62; mr.inputs['To Min'].default_value = 0.25; mr.inputs['To Max'].default_value = 1.6
    hm2 = N(nt, 'ShaderNodeMath', operation='MULTIPLY'); L(nt, hotr.outputs[0], hm2.inputs[0]); L(nt, mr.outputs[0], hm2.inputs[1])
    heat = val(nt, 'heat', 1.0); es = N(nt, 'ShaderNodeMath', operation='MULTIPLY'); L(nt, hm2.outputs[0], es.inputs[0]); L(nt, heat.outputs[0], es.inputs[1])
    rough = N(nt, 'ShaderNodeMapRange'); L(nt, hgt.outputs['Color'], rough.inputs['Value']); rough.inputs['To Min'].default_value = 0.55; rough.inputs['To Max'].default_value = 0.18
    b = N(nt, 'ShaderNodeBsdfPrincipled'); L(nt, alb.outputs['Color'], b.inputs['Base Color']); L(nt, rough.outputs[0], b.inputs['Roughness'])
    b.inputs['Coat Weight'].default_value = 0.3; b.inputs['Coat Roughness'].default_value = 0.15
    b.inputs['Emission Color'].default_value = (1.0, 0.30, 0.04, 1); L(nt, es.outputs[0], b.inputs['Emission Strength'])
    L(nt, bump.outputs[0], b.inputs['Normal']); L(nt, b.outputs[0], out.inputs[0]); return m
SKIN = nb_skin_material('Skin') if TEX else skin_material('Skin')

# the side of the head: a curved sheet the eye sits in, with a heavy brow above it
bpy.ops.mesh.primitive_grid_add(x_subdivisions=160, y_subdivisions=110, size=1)
head = bpy.context.object; head.name = 'Head'
for v in head.data.vertices:
    x, y = v.co.x * 9.0, v.co.y * 6.0
    rr = math.hypot(x, y * 1.25)
    socket = -0.55 * math.exp(-(rr / 1.25) ** 4)                    # the socket the eye sits in
    curve = 0.045 * x * x + 0.07 * y * y                              # the head curving away
    v.co = Vector((x, 0.0, y)); v.co.y = -0.25 + curve - socket * 0 + (0.0 if rr > 1.15 else 0.0)
    if rr < 1.02: v.co.y = 0.9                                        # pushed back behind the eyeball: the opening
head.data.update(); bpy.ops.object.shade_smooth(); head.data.materials.append(SKIN)

# lids: two shells round the eye that close over it
def lid(name, upper):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=96, ring_count=48, radius=1.10)
    o = bpy.context.object; o.name = name
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='DESELECT'); bpy.ops.object.mode_set(mode='OBJECT')
    for v in o.data.vertices: v.select = (v.co.z < -0.02) if upper else (v.co.z > 0.02)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.delete(type='VERT'); bpy.ops.object.mode_set(mode='OBJECT')
    for v in o.data.vertices:                                         # keep only the front of the shell
        if v.co.y > 0.25: v.co.y = 0.25 + (v.co.y - 0.25) * 0.3
    sol = o.modifiers.new('thick', 'SOLIDIFY'); sol.thickness = 0.10; sol.offset = 1
    o.modifiers.new('sub', 'SUBSURF').levels = 1
    bpy.ops.object.shade_smooth(); o.data.materials.append(SKIN); return o
UL = lid('LidUpper', True); LL = lid('LidLower', False)
# the brow ridge: a heavy scaled plate that drops and leans in when he is angry
bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=1.0)
BROW = bpy.context.object; BROW.name = 'Brow'; BROW.scale = (2.3, 0.9, 0.62); bpy.ops.object.shade_smooth(); BROW.data.materials.append(SKIN)
# horn spurs behind the eye
for i, (x, z, s) in enumerate([(2.2, 0.9, 1.0), (2.9, 0.3, 0.8), (2.6, -0.6, 0.6)]):
    bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=0.32 * s, depth=1.8 * s)
    c = bpy.context.object; c.location = (x, -0.1, z); c.rotation_euler = Euler((math.radians(-80), math.radians(68), 0)); bpy.ops.object.shade_smooth(); c.data.materials.append(SKIN)

# a tear on the lower lid (the grief shot)
TEAR = None
if SHOT == 'grief':
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=0.11); TEAR = bpy.context.object; bpy.ops.object.shade_smooth()
    tm, tnt, tout = node_mat('Tear'); tg = N(tnt, 'ShaderNodeBsdfPrincipled'); tg.inputs['Transmission Weight'].default_value = 1.0; tg.inputs['IOR'].default_value = 1.33; tg.inputs['Roughness'].default_value = 0.0
    L(tnt, tg.outputs[0], tout.inputs[0]); TEAR.data.materials.append(tm)
# ---------------- light and the world ----------------
wd = bpy.data.worlds.new('W'); sc.world = wd; wd.use_nodes = True; bg = wd.node_tree.nodes['Background']; bg.inputs[0].default_value = (0.20, 0.28, 0.42, 1); bg.inputs[1].default_value = 0.35
bpy.ops.object.light_add(type='AREA', location=(-5, -6, 4)); key = bpy.context.object; key.data.energy = 900; key.data.size = 3; key.data.color = (1.0, 0.82, 0.62)
key.rotation_euler = (Vector((0, 0, 0)) - key.location).to_track_quat('-Z', 'Y').to_euler()
bpy.ops.object.light_add(type='AREA', location=(5, 1, 2)); rim = bpy.context.object; rim.data.energy = 600; rim.data.size = 2; rim.data.color = (0.55, 0.75, 1.0)
rim.rotation_euler = (Vector((0, 0, 0)) - rim.location).to_track_quat('-Z', 'Y').to_euler()
bpy.ops.object.light_add(type='POINT', location=(0.6, -4.5, -1.6)); FIRE = bpy.context.object; FIRE.data.energy = 0; FIRE.data.color = (1.0, 0.45, 0.12); FIRE.data.shadow_soft_size = 1.2
# the plate the cornea reflects: what he is looking at
if PLATE and os.path.exists(PLATE):
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, -14, 0.6)); pl = bpy.context.object; pl.scale = (26, 14.6, 1); pl.rotation_euler = (math.radians(90), 0, 0)
    pm, pnt, pout = node_mat('Plate'); im = N(pnt, 'ShaderNodeTexImage'); im.image = bpy.data.images.load(PLATE)
    em = N(pnt, 'ShaderNodeEmission'); em.inputs['Strength'].default_value = 3.6 if SHOT == 'grief' else 2.6; L(pnt, im.outputs['Color'], em.inputs['Color'])
    lp = N(pnt, 'ShaderNodeLightPath'); mx = N(pnt, 'ShaderNodeMixShader'); tr = N(pnt, 'ShaderNodeBsdfTransparent')
    L(pnt, lp.outputs['Is Camera Ray'], mx.inputs[0]); L(pnt, em.outputs[0], mx.inputs[1]); L(pnt, tr.outputs[0], mx.inputs[2]); L(pnt, mx.outputs[0], pout.inputs[0])
    pl.data.materials.append(pm)

# ---------------- camera: a macro lens, shallow focus ----------------
bpy.ops.object.camera_add(location=(0.6, -9.0, 0.35)); cam = bpy.context.object; sc.camera = cam
cam.data.lens = 50; cam.data.dof.use_dof = True; cam.data.dof.focus_distance = 8.0; cam.data.dof.aperture_fstop = 2.0
cam.rotation_euler = (Vector((0.15, 0, 0.1)) - cam.location).to_track_quat('-Z', 'Y').to_euler()

def apply(t):
    p = pose(t)
    trem = p['trem'] * 0.015 * math.sin(t * 37)
    eye.rotation_euler = Euler((p['gz'] * 1.0, 0, -p['gx']))
    mi = bpy.data.materials['Iris'].node_tree.nodes; mi['pupil'].outputs[0].default_value = max(0.025, p['pupil']); mi['glow'].outputs[0].default_value = p['glow']
    bpy.data.materials['Skin'].node_tree.nodes['heat'].outputs[0].default_value = (0.4 + 5.0 * p['brow'] ** 2) if TEX else (0.15 + 5.0 * p['brow'] ** 2)
    op = p['lid']
    UL.rotation_euler = Euler((math.radians(-8 - 62 * op) + trem, 0, 0)); LL.rotation_euler = Euler((math.radians(6 + 38 * op) - trem, 0, 0))
    BROW.location = (0.15, -0.15 - 0.25 * p['brow'], 1.55 - 0.42 * p['brow']); BROW.rotation_euler = Euler((math.radians(-10 - 18 * p['brow']), math.radians(-6 - 10 * p['brow']), 0))
    bpy.data.materials['Cornea'].node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = 0.0 if p['wet'] > 0.5 else 0.015
    if TEX: bpy.data.materials['Skin'].node_tree.nodes['magmaW'].outputs[0].default_value = t * 0.55
    FIRE.data.energy = 1300 * max(0, p['brow'] - 0.4)
    if 'tear' in p and TEAR:
        k = p['tear']; TEAR.hide_render = k <= 0 or k >= 1; TEAR.location = (0.5 + 0.1 * k, -1.22 - 0.05 * k, -0.92 - 1.5 * k * k); TEAR.scale = (1, 1, 1 + 0.6 * k)
    push = {'open': 0.9, 'notice': 0.5, 'grief': 1.4}.get(SHOT, 0.6) * min(1, t / (2.7 if SHOT == 'grief' else 4))
    cam.location = (0.6 + 0.05 * math.sin(t * 0.7), -9.0 + push, 0.35 + 0.03 * math.sin(t * 1.1)); cam.data.dof.focus_distance = 8.0 - push

os.makedirs(OUT, exist_ok=True)
import time
for f in range(F0, F1 + 1, int(os.environ.get('STEP', '1'))):
    t0 = time.time(); apply(f / FPS); sc.render.filepath = os.path.join(OUT, f'{SHOT}_{f:04d}.jpg'); bpy.ops.render.render(write_still=True)
    print('frame', f, round(time.time() - t0, 1), 's', flush=True)
