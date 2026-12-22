"""A small expression layer over Blender's shader nodes, so the film's materials read as maths."""
import bpy

class S:                                   # a socket with arithmetic
    def __init__(s, g, k): s.g, s.k = g, k
    def _m(s, op, *a): return s.g.math(op, s, *a)
    def __add__(s, o): return s._m('ADD', o)
    __radd__ = __add__
    def __mul__(s, o): return s._m('MULTIPLY', o)
    __rmul__ = __mul__
    def __sub__(s, o): return s._m('SUBTRACT', o)
    def __rsub__(s, o): return s.g.math('SUBTRACT', o, s)
    def __truediv__(s, o): return s._m('DIVIDE', o)
    def __pow__(s, o): return s._m('POWER', o)
    def __neg__(s): return s._m('MULTIPLY', -1.0)
    def abs(s): return s._m('ABSOLUTE')
    def sin(s): return s._m('SINE')
    def fract(s): return s._m('FRACT')
    def floor(s): return s._m('FLOOR')
    def max(s, o): return s._m('MAXIMUM', o)
    def min(s, o): return s._m('MINIMUM', o)
    def sat(s): return s.max(0.0).min(1.0)

class G:
    def __init__(g, nt): g.nt = nt; g.x = 0
    def node(g, kind, **kw):
        n = g.nt.nodes.new(kind); g.x += 1; n.location = (g.x * 30, 0)
        for k, v in kw.items(): setattr(n, k, v)
        return n
    def put(g, sock, v):
        if v is None: return
        if isinstance(v, S): g.nt.links.new(v.k, sock)
        elif isinstance(v, (tuple, list)) and sock.type == 'RGBA' and len(v) == 3: sock.default_value = (*v, 1)
        elif isinstance(v, (int, float)) and sock.type in ('RGBA', 'VECTOR'): sock.default_value = (v, v, v, 1) if sock.type == 'RGBA' else (v, v, v)
        else: sock.default_value = v
    def math(g, op, *a):
        n = g.node('ShaderNodeMath', operation=op)
        for i, v in enumerate(a): g.put(n.inputs[i], v)
        return S(g, n.outputs[0])
    def vm(g, op, *a, out=0):
        n = g.node('ShaderNodeVectorMath', operation=op)
        for i, v in enumerate(a): g.put(n.inputs[3] if (op == 'SCALE' and i == 1) else n.inputs[i], v)
        return S(g, n.outputs[out])
    def dot(g, a, b): return g.vm('DOT_PRODUCT', a, b, out=1)
    def length(g, a): return g.vm('LENGTH', a, out=1)
    def scale(g, a, k): return g.vm('SCALE', a, k)
    def xyz(g, v):
        n = g.node('ShaderNodeSeparateXYZ'); g.put(n.inputs[0], v); return [S(g, o) for o in n.outputs]
    def vec(g, x, y, z):
        n = g.node('ShaderNodeCombineXYZ')
        for i, v in enumerate((x, y, z)): g.put(n.inputs[i], v)
        return S(g, n.outputs[0])
    def smooth(g, a, b, x):                # smoothstep, either way round
        inv = isinstance(a, (int, float)) and isinstance(b, (int, float)) and a > b
        n = g.node('ShaderNodeMapRange', interpolation_type='SMOOTHSTEP')
        g.put(n.inputs[0], x); g.put(n.inputs[1], b if inv else a); g.put(n.inputs[2], a if inv else b)
        r = S(g, n.outputs[0]); return 1.0 - r if inv else r
    def mix(g, f, a, b, blend='MIX'):
        n = g.node('ShaderNodeMix', data_type='RGBA', blend_type=blend); n.clamp_factor = True
        g.put(n.inputs[0], f); g.put(n.inputs[6], a); g.put(n.inputs[7], b); return S(g, n.outputs[2])
    def mul(g, c, k): return g.vm('SCALE', c, k)          # colour times scalar, unclamped
    def cadd(g, a, b): return g.vm('ADD', a, b)
    def cmul(g, a, b): return g.vm('MULTIPLY', a, b)
    def noise(g, p, scale=1.0, detail=3.0, rough=.5, dist=0.0, color=False, w=None):
        n = g.node('ShaderNodeTexNoise', noise_dimensions='4D' if w is not None else '3D')
        g.put(n.inputs['Vector'], p); g.put(n.inputs['Scale'], scale); g.put(n.inputs['Detail'], detail); g.put(n.inputs['Roughness'], rough); g.put(n.inputs['Distortion'], dist)
        if w is not None: g.put(n.inputs['W'], w)
        return S(g, n.outputs[1 if color else 0])
    def voro(g, p, scale=1.0, feature='F1', rand=1.0, out='Distance'):
        n = g.node('ShaderNodeTexVoronoi', feature=feature); g.put(n.inputs['Vector'], p); g.put(n.inputs['Scale'], scale); g.put(n.inputs['Randomness'], rand); return S(g, n.outputs[out])
    def image(g, img, p, k, box=True, color=True):
        n = g.node('ShaderNodeTexImage', image=img, projection='BOX' if box else 'FLAT', projection_blend=.3 if box else 0.0); g.put(n.inputs[0], g.scale(p, k)); return S(g, n.outputs[0])
    def tile(g, img, p, k, box=False):       # the baked noise tile: broad, fine, ridged
        return g.xyz(g.image(img, p, k, box))
    def attr(g, name, kind='GEOMETRY', out='Vector'):
        n = g.node('ShaderNodeAttribute', attribute_name=name, attribute_type=kind); return S(g, n.outputs[out])
    def obj(g, name): return g.attr(name, 'OBJECT', 'Fac')
    def objc(g, name): return g.attr(name, 'OBJECT', 'Color')
    def geo(g, out): return S(g, g.node('ShaderNodeNewGeometry').outputs[out])
    def path(g, out): return S(g, g.node('ShaderNodeLightPath').outputs[out])
    def bump(g, h, strength=1.0, dist=.1, normal=None):
        n = g.node('ShaderNodeBump'); g.put(n.inputs['Height'], h); g.put(n.inputs['Strength'], strength); g.put(n.inputs['Distance'], dist); g.put(n.inputs['Normal'], normal); return S(g, n.outputs[0])
    def bsdf(g, **kw):
        n = g.node('ShaderNodeBsdfPrincipled')
        for k, v in kw.items(): g.put(n.inputs[k.replace('_', ' ')], v)
        return S(g, n.outputs[0])
    def shader(g, kind, **kw):
        n = g.node(kind)
        for k, v in kw.items(): g.put(n.inputs[k.replace('_', ' ')], v)
        return S(g, n.outputs[0])
    def diff(g, c): return g.shader('ShaderNodeBsdfDiffuse', Color=c)
    def uvimg(g, img, uv):
        n = g.node('ShaderNodeTexImage', image=img); g.put(n.inputs[0], uv); return S(g, n.outputs[0])
    def emit(g, c, k=1.0): return g.shader('ShaderNodeEmission', Color=c, Strength=k)
    def mixs(g, f, a, b):
        n = g.node('ShaderNodeMixShader'); g.put(n.inputs[0], f); g.put(n.inputs[1], a); g.put(n.inputs[2], b); return S(g, n.outputs[0])
    def adds(g, a, b):
        n = g.node('ShaderNodeAddShader'); g.put(n.inputs[0], a); g.put(n.inputs[1], b); return S(g, n.outputs[0])
    def ramp(g, x, stops):
        n = g.node('ShaderNodeValToRGB'); r = n.color_ramp; g.put(n.inputs[0], x)
        while len(r.elements) < len(stops): r.elements.new(.5)
        for e, (p, c) in zip(r.elements, stops): e.position = p; e.color = (*c, 1)
        return S(g, n.outputs[0])
    def group(g, tree, **kw):
        n = g.node('ShaderNodeGroup', node_tree=tree)
        for k, v in kw.items(): g.put(n.inputs[k], v)
        return S(g, n.outputs[0])
    def value(g, name):                    # a named dial, set every frame
        n = g.node('ShaderNodeValue'); n.name = name; return S(g, n.outputs[0])

def tree(name, ins, out):
    t = bpy.data.node_groups.new(name, 'ShaderNodeTree')
    for n, k in ins: t.interface.new_socket(n, in_out='INPUT', socket_type=k)
    t.interface.new_socket(out[0], in_out='OUTPUT', socket_type=out[1])
    g = G(t); gi = g.node('NodeGroupInput'); go = g.node('NodeGroupOutput')
    return t, g, [S(g, o) for o in gi.outputs[:-1]], go.inputs[0]

def material(name, fog=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; m.node_tree.nodes.clear(); g = G(m.node_tree); o = g.node('ShaderNodeOutputMaterial')
    def done(sh, cheap=None):                # cheap: what every ray but the camera's sees (Cycles skips the branch it does not need)
        if cheap is not None: sh = g.mixs(g.path('Is Camera Ray'), cheap, sh)
        g.put(o.inputs[0], g.group(fog, Shader=sh) if fog else sh); m.cycles.emission_sampling = 'NONE'; return m
    return g, done
