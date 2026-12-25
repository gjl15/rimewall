"""Sculpting kit for the tower sprites: Blender geometry, materials, light and camera. No outside assets."""
import bpy, bmesh, math, random
from mathutils import Vector, Matrix, noise
PI = math.pi; sc = None
def reset(px, spp):
    global sc
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; c = sc.cycles; c.device = 'CPU'; c.samples = spp; c.use_denoising = True
    c.max_bounces = 6; c.transparent_max_bounces = 6; sc.render.film_transparent = True; sc.render.resolution_x = sc.render.resolution_y = px; sc.render.resolution_percentage = 100
    sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'; sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'; sc.view_settings.exposure = -.35   # Standard keeps the hues; a film curve turned fire pink
    w = bpy.data.worlds.new('W'); sc.world = w; w.use_nodes = True; nt = w.node_tree; bg = nt.nodes['Background']; g = nt.nodes.new('ShaderNodeTexGradient'); t = nt.nodes.new('ShaderNodeTexCoord'); r = nt.nodes.new('ShaderNodeValToRGB'); m = nt.nodes.new('ShaderNodeMapping')
    m.inputs['Rotation'].default_value = (0, PI / 2, 0); r.color_ramp.elements[0].color = (.05, .07, .12, 1); r.color_ramp.elements[1].color = (.75, .85, 1.0, 1); r.color_ramp.elements[0].position = .35; r.color_ramp.elements[1].position = .85
    nt.links.new(t.outputs['Generated'], m.inputs[0]); nt.links.new(m.outputs[0], g.inputs[0]); nt.links.new(g.outputs[0], r.inputs[0]); nt.links.new(r.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = .55
    # key top-left and warm, rim behind right and cool: the board's own light
    for n, p, e, col, s in (('key', (-4.5, -4.5, 7), 620, (1, .95, .86), 2.4), ('rim', (4.5, 4.2, 5), 520, (.62, .8, 1), 2.2), ('rimL', (-5, 3.6, 3.2), 260, (.8, .9, 1), 1.6), ('fill', (4, -6, 2), 90, (.8, .85, 1), 4)):
        l = bpy.data.lights.new(n, 'AREA'); l.energy = e; l.color = col; l.size = s; o = bpy.data.objects.new(n, l); o.location = p; o.rotation_euler = (Vector((0, 0, 1)) - Vector(p)).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(o)
    cd = bpy.data.cameras.new('C'); cd.type = 'ORTHO'; cd.ortho_scale = 3.3; o = bpy.data.objects.new('C', cd); sc.collection.objects.link(o); sc.camera = o
    a = math.radians(34); o.location = (0, -12 * math.cos(a), 1.22 + 12 * math.sin(a)); o.rotation_euler = (PI / 2 - a, 0, 0)

# ------------------------------------------------------------------ materials
def mat(name, col, rough=.5, metal=0, emit=0, ecol=None, bump=.25, scale=6, coat=0, trans=0, sss=0, edge=.35, dirt=.55, cells=False):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; L = nt.links.new; N = nt.nodes.new; b = nt.nodes['Principled BSDF']; I = b.inputs
    I['Roughness'].default_value = rough; I['Metallic'].default_value = metal; I['Coat Weight'].default_value = coat; I['Coat Roughness'].default_value = .12; I['Transmission Weight'].default_value = trans; I['IOR'].default_value = 1.38
    if sss: I['Subsurface Weight'].default_value = sss; I['Subsurface Radius'].default_value = (.25, .35, .5)
    tc = N('ShaderNodeTexCoord'); no = N('ShaderNodeTexVoronoi' if cells else 'ShaderNodeTexNoise'); no.inputs['Scale'].default_value = scale; L(tc.outputs['Object'], no.inputs['Vector'])
    if not cells: no.inputs['Detail'].default_value = 6
    fac = no.outputs['Distance'] if cells else no.outputs['Fac']
    # painted look: darker in the hollows, lighter on worn edges
    mx = N('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs[6].default_value = (*[c * dirt for c in col], 1); mx.inputs[7].default_value = (*[min(1, c * 1.25) for c in col], 1); L(fac, mx.inputs[0])
    ge = N('ShaderNodeNewGeometry'); rp = N('ShaderNodeMapRange'); rp.inputs[1].default_value = .5; rp.inputs[2].default_value = .62; L(ge.outputs['Pointiness'], rp.inputs[0])
    e = N('ShaderNodeMix'); e.data_type = 'RGBA'; ml = N('ShaderNodeMath'); ml.operation = 'MULTIPLY'; ml.inputs[1].default_value = edge; L(rp.outputs[0], ml.inputs[0]); L(ml.outputs[0], e.inputs[0]); L(mx.outputs[2], e.inputs[6]); e.inputs[7].default_value = (*[min(1, c * .5 + .5) for c in col], 1)
    ao = N('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value = .35; ao.samples = 4; L(e.outputs[2], ao.inputs['Color']); mm = N('ShaderNodeMix'); mm.data_type = 'RGBA'; mm.blend_type = 'MULTIPLY'; mm.inputs[0].default_value = .7; L(e.outputs[2], mm.inputs[6]); L(ao.outputs['AO'], mm.inputs[7]); L(mm.outputs[2], I['Base Color'])
    bp = N('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = .06; L(fac, bp.inputs['Height']); L(bp.outputs[0], I['Normal'])
    if emit: I['Emission Color'].default_value = (*(ecol or col), 1); L(seen(nt, emit), I['Emission Strength'])
    return m
def seen(nt, e):
    """a glow as the camera sees it stays inside the colour range; the light it throws on its neighbours does not have to"""
    lp = nt.nodes.new('ShaderNodeLightPath'); m = nt.nodes.new('ShaderNodeMapRange'); m.inputs[3].default_value = e * .75; m.inputs[4].default_value = e if e < 2 else 1.1 + e * .035; nt.links.new(lp.outputs['Is Camera Ray'], m.inputs[0]); return m.outputs[0]
def glow(name, col, e=6): return mat(name, col, .4, 0, e, col, 0, edge=0)
def flame(name, inner, outer, e=9):
    """hot at the foot and core, cooler to the tip, thin at the edge"""
    if name in bpy.data.materials: return bpy.data.materials[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); L = nt.links.new; N = nt.nodes.new
    out = N('ShaderNodeOutputMaterial'); em = N('ShaderNodeEmission'); tr = N('ShaderNodeBsdfTransparent'); mx = N('ShaderNodeMixShader'); lw = N('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .35; tc = N('ShaderNodeTexCoord'); sp = N('ShaderNodeSeparateXYZ'); L(tc.outputs['Generated'], sp.inputs[0])
    ad = N('ShaderNodeMath'); ad.operation = 'ADD'; L(sp.outputs[2], ad.inputs[0]); L(lw.outputs['Facing'], ad.inputs[1]); r = N('ShaderNodeValToRGB'); r.color_ramp.elements[0].color = (*inner, 1); r.color_ramp.elements[1].color = (*outer, 1); r.color_ramp.elements[0].position = .25; r.color_ramp.elements[1].position = 1.0
    L(ad.outputs[0], r.inputs[0]); L(r.outputs[0], em.inputs[0]); L(seen(nt, e), em.inputs[1]); mr = N('ShaderNodeMapRange'); mr.inputs[1].default_value = .55; mr.inputs[2].default_value = 1; mr.inputs[3].default_value = 0; mr.inputs[4].default_value = .8; L(lw.outputs['Facing'], mr.inputs[0]); L(mr.outputs[0], mx.inputs[0]); L(em.outputs[0], mx.inputs[1]); L(tr.outputs[0], mx.inputs[2]); L(mx.outputs[0], out.inputs[0]); return m

# ------------------------------------------------------------------ shapes
def ob(name, bm, m, loc=(0, 0, 0), rot=(0, 0, 0), bevel=0, smooth=False, sub=0):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); me.materials.append(m); o.location = loc; o.rotation_euler = rot
    if smooth: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    if bevel: b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = 2; b.limit_method = 'ANGLE'; b.angle_limit = .5
    if sub: s = o.modifiers.new('s', 'SUBSURF'); s.levels = s.render_levels = sub
    return o
def lathe(prof, m, n=24, loc=(0, 0, 0), rot=(0, 0, 0), smooth=True, bevel=.012, sq=0):
    """[(radius, height), ...] spun round z; sq>0 makes n flat sides"""
    bm = bmesh.new(); R = []
    for r, z in prof: R.append([bm.verts.new((max(r, 1e-4) * math.cos(2 * PI * (i + .5) / n), max(r, 1e-4) * math.sin(2 * PI * (i + .5) / n), z)) for i in range(n)])
    for a, b in zip(R, R[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    bm.faces.new(R[0][::-1]); bm.faces.new(R[-1]); o = ob('lathe', bm, m, loc, rot, bevel, smooth and not sq)
    if smooth and not sq: o.data.polygons[-1].use_smooth = o.data.polygons[-2].use_smooth = False; o.data.set_sharp_from_angle(angle=.7)
    return o
def box(m, size, loc=(0, 0, 0), rot=(0, 0, 0), bevel=.03, taper=1):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts:
        k = taper if v.co.z > 0 else 1; v.co = Vector((v.co.x * size[0] * k, v.co.y * size[1] * k, v.co.z * size[2]))
    return ob('box', bm, m, loc, rot, bevel)
def ball(m, r, loc, sq=(1, 1, 1), rough=0, seed=0, sub=3, rot=(0, 0, 0), smooth=True):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r)
    for v in bm.verts:
        if rough: v.co *= 1 + rough * noise.noise(v.co * (1.6 / r) + Vector((seed * 7.3, 0, 0)))
        v.co = Vector((v.co.x * sq[0], v.co.y * sq[1], v.co.z * sq[2]))
    return ob('ball', bm, m, loc, rot, 0, smooth)
def rock(m, r, loc, seed=0, sq=(1, 1, 1), cuts=9):
    """a boulder: a ball with flat faces struck off it"""
    rn = random.Random(seed); bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=2, radius=r)
    for _ in range(cuts):
        n = Vector((rn.gauss(0, 1), rn.gauss(0, 1), rn.gauss(0, 1))).normalized(); d = r * rn.uniform(.62, .85)
        for v in bm.verts:
            h = v.co.dot(n)
            if h > d: v.co -= n * (h - d)
    for v in bm.verts: v.co = Vector((v.co.x * sq[0], v.co.y * sq[1], v.co.z * sq[2]))
    bmesh.ops.dissolve_limit(bm, angle_limit=.12, verts=bm.verts, edges=bm.edges); return ob('rock', bm, m, loc, (0, 0, rn.uniform(0, 6)), r * .06)
def crystal(m, r, h, loc, tilt=(0, 0), seed=0, n=6, tip=.35, foot=.75):
    rn = random.Random(seed); bm = bmesh.new(); a0 = rn.uniform(0, 1); A = [a0 + 2 * PI * i / n + rn.uniform(-.13, .13) for i in range(n)]; rs = [r * rn.uniform(.85, 1.12) for _ in A]; hs = [h * (1 - tip) * rn.uniform(.93, 1.05) for _ in A]
    lo = [bm.verts.new((q * foot * math.cos(a), q * foot * math.sin(a), 0)) for a, q in zip(A, rs)]; hi = [bm.verts.new((q * math.cos(a), q * math.sin(a), z)) for a, q, z in zip(A, rs, hs)]; t = bm.verts.new((rn.uniform(-.15, .15) * r, rn.uniform(-.15, .15) * r, h))
    for i in range(n): j = (i + 1) % n; bm.faces.new((lo[i], lo[j], hi[j], hi[i])); bm.faces.new((hi[i], hi[j], t))
    bm.faces.new(lo[::-1]); return ob('crystal', bm, m, loc, (tilt[0], tilt[1], 0), r * .05)
def tube(m, pts, r, res=4, taper=None, cyc=False):
    cu = bpy.data.curves.new('t', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = res; cu.use_fill_caps = True; s = cu.splines.new('POLY' if len(pts) > 24 or cyc == 'poly' else 'NURBS'); s.points.add(len(pts) - 1)
    for i, p in enumerate(pts): s.points[i].co = (*p, 1); s.points[i].radius = taper(i / (len(pts) - 1)) if taper else 1
    if s.type == 'NURBS': s.use_endpoint_u = not cyc; s.order_u = min(4, len(pts))
    s.use_cyclic_u = bool(cyc); s.use_smooth = True; o = bpy.data.objects.new('t', cu); sc.collection.objects.link(o); cu.materials.append(m); return o
def ring(m, R, r, loc, rot=(0, 0, 0), n=48, arc=1): 
    M = Matrix.Translation(loc) @ (Matrix.Rotation(rot[2], 4, 'Z') @ Matrix.Rotation(rot[1], 4, 'Y') @ Matrix.Rotation(rot[0], 4, 'X')); k = n if arc == 1 else int(n * arc) + 1
    return tube(m, [M @ Vector((R * math.cos(2 * PI * i / n), R * math.sin(2 * PI * i / n), 0)) for i in range(k)], r, cyc='poly' if arc == 1 else False)
def coil(m, R, r, z0, z1, turns, loc=(0, 0), R2=None): 
    n = int(turns * 22); return tube(m, [(loc[0] + (R + ((R2 or R) - R) * i / n) * math.cos(2 * PI * i / 22), loc[1] + (R + ((R2 or R) - R) * i / n) * math.sin(2 * PI * i / 22), z0 + (z1 - z0) * i / n) for i in range(n + 1)], r, 3)
def tongue(m, r, h, loc, seed=0, lean=0, az=0):
    """one lick of flame, a twisted teardrop"""
    rn = random.Random(seed); bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=20, v_segments=16, radius=1); ph = rn.uniform(0, 6)
    for v in bm.verts:
        z = (v.co.z + 1) / 2; k = (1 - z) ** .62 * 1.15 * (1 + .12 * math.sin(3 * math.atan2(v.co.y, v.co.x) + ph + z * 5)); a = math.atan2(v.co.y, v.co.x); q = math.hypot(v.co.x, v.co.y) * k * 1.12
        s = z * z * lean; v.co = Vector((q * math.cos(a) * r + (math.sin(z * 4.2 + ph) - math.sin(ph)) * r * .3 * z + s * math.cos(az) * h, q * math.sin(a) * r + s * math.sin(az) * h, z * h))
    return ob('flame', bm, m, loc, (0, 0, 0), 0, True)
def blocks(m, R, z, h, n, seed=0, gap=.03, depth=.16, R2=None):
    """one course of a round wall"""
    rn = random.Random(seed); off = rn.uniform(0, 1)
    for i in range(n):
        a = 2 * PI * (i + off) / n; w = 2 * PI * R / n - gap; j = rn.uniform(-.012, .02)
        box(m, (w, depth, h - gap * .7), ((R - depth / 2 + j) * math.cos(a), (R - depth / 2 + j) * math.sin(a), z + h / 2), (rn.uniform(-.03, .03), rn.uniform(-.03, .03), a + PI / 2 + rn.uniform(-.03, .03)), .028)
def wall(m, core, z, courses, seed=0, n=9):
    """courses = [(radius, height), ...]; returns the height it reaches"""
    for i, (R, h) in enumerate(courses): blocks(m, R, z, h, n, seed + i * 13); lathe([(R - .09, z), (R - .09, z + h)], core, 20, bevel=0); z += h
    return z
def around(n, R, z=0, off=0): return [(R * math.cos(2 * PI * i / n + off), R * math.sin(2 * PI * i / n + off), z, 2 * PI * i / n + off) for i in range(n)]
def lamp(col, e, loc, r=.2):
    l = bpy.data.lights.new('l', 'POINT'); l.color = col; l.energy = e; l.shadow_soft_size = r; o = bpy.data.objects.new('l', l); o.location = loc; sc.collection.objects.link(o)
def bolt(m, a, b, r=.022, seed=0, kinks=6, jag=.13):
    rn = random.Random(seed); a, b = Vector(a), Vector(b); d = (b - a).length; pts = [a + (b - a) * i / kinks + (Vector((rn.uniform(-1, 1), rn.uniform(-1, 1), rn.uniform(-1, 1))) * d * jag if 0 < i < kinks else Vector()) for i in range(kinks + 1)]
    return tube(m, pts, r, 2, lambda t: 1 - .6 * t, cyc=False) if False else _poly(m, pts, r)
def _poly(m, pts, r):
    cu = bpy.data.curves.new('b', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; s = cu.splines.new('POLY'); s.points.add(len(pts) - 1)
    for i, p in enumerate(pts): s.points[i].co = (*p, 1); s.points[i].radius = 1 - .65 * i / (len(pts) - 1)
    o = bpy.data.objects.new('b', cu); sc.collection.objects.link(o); cu.materials.append(m); return o
def shoot(path): sc.render.filepath = path; bpy.ops.render.render(write_still=True)
