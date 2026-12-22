"""Builds the v8 dragon: a sculpted body, a jaw, horns, spines, talons and finger-boned membranes,
bound to the rig in drakes.rig8.js and exported as one compact binary for the film.

Run with a Python that has bpy (Blender 4.2 as a module):
    python build_dragon.py [--preview DIR] [--fast]
Writes dragon8.bin next to this file. Everything is procedural: no external assets.
"""
import json, math, os, struct, subprocess, sys
import numpy as np
import bpy, bmesh

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from sdf import Grid, surface_nets, ell, tcap, rotm, smin  # noqa: E402

ARGS = sys.argv[1:]
FAST = '--fast' in ARGS
PREVIEW = ARGS[ARGS.index('--preview') + 1] if '--preview' in ARGS else None
RIG = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'rig_rest.js')]))
NAMES = RIG['names']; BI = {n: i for i, n in enumerate(NAMES)}
SP = np.array(RIG['spine'], np.float64)        # s, x, y, z of the straight rest spine
SK = RIG['SK']; SP0 = RIG['SP0']


def z_of(s):
    return float(np.interp(s, SP[:, 0], SP[:, 3]))


def s_of(z):
    return np.interp(-np.asarray(z), -SP[:, 3], SP[:, 0])


OUT = RIG['out']
MAT = dict(skin=0, eye=1, mem=2, mouth=3, horn=4, tooth=5, tongue=6)


# ------------------------------------------------------------------------------------------------
# profile of the trunk: half-width, height above and depth below the spine, and the centre's lift
# ------------------------------------------------------------------------------------------------
PROF = np.array([
    # z,     a,    top,  bot,  cy
    [14.2, 0.70, 0.70, 0.62, 0.10],
    [13.2, 0.78, 0.80, 0.78, 0.04],
    [12.0, 0.84, 0.88, 0.92, 0.0],
    [10.2, 0.98, 1.02, 1.10, 0.0],
    [8.4, 1.18, 1.20, 1.34, 0.0],
    [6.9, 1.45, 1.42, 1.66, 0.0],
    [5.8, 1.78, 1.70, 2.12, 0.0],
    [4.7, 2.08, 1.95, 2.70, 0.0],
    [3.4, 2.25, 1.95, 3.15, 0.0],
    [2.0, 2.18, 1.82, 2.95, 0.0],
    [0.8, 1.88, 1.68, 2.25, 0.0],
    [-0.2, 1.55, 1.55, 1.70, 0.02],
    [-1.2, 1.68, 1.58, 1.66, 0.05],
    [-2.2, 1.52, 1.45, 1.42, 0.05],
    [-3.6, 1.22, 1.18, 1.12, 0.04],
    [-5.4, 1.0, 0.98, 0.9, 0.0],
    [-7.4, 0.76, 0.74, 0.68, 0.0],
    [-9.4, 0.53, 0.52, 0.48, 0.0],
    [-11.2, 0.32, 0.31, 0.28, 0.0],
    [-12.5, 0.1, 0.1, 0.09, 0.0],
], np.float64)


def prof_table():
    """Catmull-Rom through PROF, sampled densely, so the sweep has no kinks."""
    P = PROF[::-1]  # increasing z
    out = []
    for i in range(len(P) - 1):
        p0, p1, p2, p3 = P[max(0, i - 1)], P[i], P[i + 1], P[min(len(P) - 1, i + 2)]
        for t in np.linspace(0, 1, 24, endpoint=False):
            t2, t3 = t * t, t * t * t
            out.append(0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3))
    out.append(P[-1])
    return np.array(out)


PT = prof_table()


def prof_at(z):
    return [np.interp(z, PT[:, 0], PT[:, i]).astype(np.float32) for i in range(1, 5)]


def sweep(P):
    z = P[..., 2]; a, t, b, cy = prof_at(z)
    y = P[..., 1] - cy; ry = np.where(y > 0, t, b)
    q = np.stack([P[..., 0] / a, y / ry], -1)
    k0 = np.sqrt(np.sum(q * q, -1)); k1 = np.sqrt((P[..., 0] / (a * a)) ** 2 + (y / (ry * ry)) ** 2)
    d = k0 * (k0 - 1.0) / np.maximum(k1, 1e-6)
    return np.maximum(d, np.maximum(PT[0, 0] - z, z - PT[-1, 0]))


def ridge(p):
    z = p[..., 2]; a, t, b, cy = prof_at(z)
    rx = 0.06 + 0.05 * a; ry = 0.1 + 0.07 * a
    d = (np.sqrt((p[..., 0] / rx) ** 2 + ((p[..., 1] - (t + cy - 0.05)) / ry) ** 2) - 1) * rx
    return np.maximum(d, np.maximum(-11.5 - z, z - 12.5))


def top_y(z):
    a, t, b, cy = prof_at(np.float32(z)); return float(t + cy)


# ------------------------------------------------------------------------------------------------
# the body: one signed distance field, head to tail spade, with the legs and the upper arms
# ------------------------------------------------------------------------------------------------
YM = lambda z: -0.42 + 0.22 * (z - 13.8) / 3.6   # the mouth line, from the hinge to the lip
Z_HINGE = 13.8


# the head, as profiles: z, top of the skull, half-width at the mouth line (the jaw: depth below the line, half-width)
HEAD = np.array([[12.3, 0.7, 0.66], [12.9, 0.9, 0.80], [13.5, 1.02, 0.90], [14.0, 1.05, 0.92], [14.6, 0.92, 0.80], [15.2, 0.68, 0.68], [15.8, 0.5, 0.6],
                 [16.4, 0.36, 0.5], [17.0, 0.22, 0.38], [17.35, 0.08, 0.24], [17.55, -0.08, 0.1]])
JAWP = np.array([[12.55, 0.06, 0.2], [12.8, 0.24, 0.46], [13.15, 0.42, 0.68], [13.5, 0.53, 0.8], [13.9, 0.55, 0.83], [14.5, 0.44, 0.72], [15.5, 0.33, 0.55], [16.5, 0.24, 0.4], [17.1, 0.14, 0.22], [17.35, 0.06, 0.08]])
EYE = (0.5, 0.33, 15.5)


def head_sweep(P, jaw=False):
    z = P[..., 2]; T = JAWP if jaw else HEAD
    hgt = np.interp(z, T[:, 0], T[:, 1]).astype(np.float32); a = np.interp(z, T[:, 0], T[:, 2]).astype(np.float32)
    ym = YM(z)
    if jaw:
        hgt = hgt + 0.0; y = (ym - 0.02 - P[..., 1]) / np.maximum(hgt, 1e-3)
    else:
        y = (P[..., 1] - ym) / np.maximum(hgt - ym, 1e-3)
    y = np.maximum(y, 0)
    x = np.abs(P[..., 0]) / np.maximum(a, 1e-3); pw = 2.6
    q = (x ** pw + y ** pw) ** (1 / pw)
    d = (q - 1) * np.minimum(a, np.maximum(hgt - (0 if jaw else ym), 0.1)) * 0.8
    under = (-y if not jaw else -y)
    return np.maximum(d, np.maximum(T[0, 0] - z, z - T[-1, 0]))


def body_sdf(h):
    G = Grid([-7.7, -7.6, -13.4], [7.7, 3.9, 18.1], h)
    G.add(sweep, [-2.2, -3.2, -12.6], [2.2, 2.0, 14.4], 0)
    L, R = OUT['L'], OUT['R']
    # --- head: skull, snout, cheekbones, brow, nasal ridge ---
    G.add(lambda p: head_sweep(p), [-1.1, -0.7, 12.9], [1.1, 1.1, 17.7], 0.3)
    G.add(lambda p: ell(p, [0, 0.45, 13.75], [0.72, 0.55, 0.75]), [-1, -0.2, 12.9], [1, 1.1, 14.6], 0.3)   # cranium
    for sd in (-1, 1):
        G.add(lambda p, sd=sd: ell(p, [sd * 0.55, -0.05, 14.05], [0.32, 0.4, 0.7]), [-1.2, -0.6, 13.2], [1.2, 0.5, 15.0], 0.25)   # jowl
        G.add(lambda p, sd=sd: tcap(p, [sd * 0.6, 0.02, 15.6], [sd * 0.93, -0.06, 13.8], 0.06, 0.15), [-1.3, -0.4, 13.4], [1.3, 0.4, 15.9], 0.1)   # cheek ridge
        G.add(lambda p, sd=sd: tcap(p, [sd * 0.3, 0.34, 16.6], [sd * 0.48, 0.55, 15.55], 0.04, 0.1), [-1, 0, 15.2], [1, 1.0, 16.9], 0.12)   # brow ridge, running down the snout
        G.add(lambda p, sd=sd: tcap(p, [sd * 0.48, 0.55, 15.55], [sd * 0.5, 0.8, 14.0], 0.1, 0.13), [-1, 0.2, 13.6], [1, 1.2, 15.9], 0.12)   # over the eye, back to the horn
    G.add(lambda p: tcap(p, [0, 0.36, 15.4], [0, 0.22, 17.15], 0.12, 0.08), [-0.3, 0, 15], [0.3, 0.6, 17.4], 0.2)   # nasal ridge
    for sd in (-1, 1):
        G.add(lambda p, sd=sd: ell(p, [sd * 0.17, 0.12, 17.15], [0.1, 0.08, 0.2], rotm([0, 1, 0], sd * 0.3)), [-0.5, -0.2, 16.7], [0.5, 0.4, 17.5], 0.06)   # nostril rim
    # --- neck and throat ---
    G.add(lambda p: tcap(p, [0, -0.35, 12.2], [0, -0.75, 7.0], 0.45, 0.7), [-1.3, -1.8, 6.5], [1.3, 0.2, 12.8], 0.5)   # throat
    for sd in (-1, 1):
        G.add(lambda p, sd=sd: tcap(p, [sd * 0.25, 0.35, 12.6], [sd * 0.55, 0.65, 6.6], 0.32, 0.6), [-1.5, -0.2, 6], [1.5, 1.6, 13], 0.45)   # neck muscles
    # --- shoulders, chest, keel ---
    for sd, S in ((-1, L), (1, R)):
        S0, E = S['S0'], S['elbow']
        G.add(lambda p, S0=S0, sd=sd: ell(p, [sd * 1.25, 1.2, 4.95], [0.95, 0.85, 1.25]), [-2.5, 0.1, 3.5], [2.5, 2.3, 6.4], 0.45)   # deltoid mass
        G.add(lambda p, sd=sd: ell(p, [sd * 0.85, 1.45, 3.7], [0.55, 0.42, 1.35], rotm([0, 1, 0], sd * 0.25)), [-1.8, 0.8, 2.2], [1.8, 2.2, 5.3], 0.4)   # scapula
        G.add(lambda p, sd=sd: ell(p, [sd * 1.2, -0.95, 4.15], [0.85, 1.25, 1.35], rotm([0, 0, 1], sd * 0.35)), [-2.4, -2.5, 2.6], [2.4, 0.5, 5.7], 0.5)   # pectoral
        G.add(lambda p, S0=S0, E=E: tcap(p, S0, E, 0.62, 0.3, sq=(1.0, 0.8)), [min(S0[0], E[0]) - 0.8, 0.6, 3.4], [max(S0[0], E[0]) + 0.8, 2.4, 5.9], 0.32)   # upper arm
        G.add(lambda p, S0=S0, E=E: ell(p, list(np.array(S0) * 0.62 + np.array(E) * 0.38 + np.array([0, 0.12, 0.1])), [1.3, 0.42, 0.45], rotm([0, 1, 0], 0.0)), [min(S0[0], E[0]) - 1, 0.6, 3.6], [max(S0[0], E[0]) + 1, 2.4, 5.8], 0.25)   # biceps
        G.add(lambda p, E=E: ell(p, E, [0.38, 0.36, 0.4]), np.array(E) - 0.6, np.array(E) + 0.6, 0.15)   # elbow
    G.add(lambda p: ell(p, [0, -2.55, 3.25], [0.42, 0.75, 1.9]), [-0.7, -3.5, 1.1], [0.7, -1.5, 5.4], 0.6)   # keel
    # --- haunches and legs ---
    for sd, S in ((-1, L), (1, R)):
        H, K, A, T = (np.array(S[k]) for k in ('hip', 'knee', 'ankle', 'toe'))
        G.add(lambda p, H=H, sd=sd: ell(p, H + np.array([sd * 0.05, 0.15, -0.15]), [0.88, 1.45, 1.6]), H - 2, H + 2, 0.45)   # haunch
        G.add(lambda p, H=H, K=K: tcap(p, H + np.array([0, -0.2, 0]), K, 1.15, 0.55, sq=(0.8, 1.0), up=(0, 0, 1)), np.minimum(H, K) - 1.3, np.maximum(H, K) + 1.3, 0.35)   # thigh
        G.add(lambda p, K=K: ell(p, K, [0.45, 0.45, 0.5]), K - 0.7, K + 0.7, 0.18)   # knee
        G.add(lambda p, K=K, A=A: tcap(p, K, A, 0.52, 0.3, sq=(0.85, 1.0), up=(1, 0, 0)), np.minimum(K, A) - 0.7, np.maximum(K, A) + 0.7, 0.2)   # shin
        G.add(lambda p, K=K, A=A: ell(p, K * 0.7 + A * 0.3 + np.array([0, 0.05, 0.14]), [0.4, 0.62, 0.48]), np.minimum(K, A) - 0.8, np.maximum(K, A) + 0.8, 0.2)   # calf
        G.add(lambda p, A=A: ell(p, A, [0.3, 0.3, 0.33]), A - 0.5, A + 0.5, 0.12)   # ankle
        G.add(lambda p, A=A, T=T: tcap(p, A, T, 0.3, 0.24, sq=(1.15, 0.8), up=(0, 0, 1)), np.minimum(A, T) - 0.5, np.maximum(A, T) + 0.5, 0.12)   # foot
    # --- dorsal ridge and the tail's spade ---
    G.add(ridge, [-0.6, -0.5, -11.6], [0.6, 2.2, 12.6], 0.22)   # a low keel of skin down the back
    G.add(lambda p: ell(p, [0, 0, -12.35], [0.95, 0.11, 0.9], rotm([0, 1, 0], 0.785)), [-1.4, -0.4, -13.4], [1.4, 0.4, -11.2], 0.12)   # spade, a diamond blade
    G.add(lambda p: ell(p, [0, 0, -12.95], [0.42, 0.09, 0.62]), [-0.6, -0.3, -13.4], [0.6, 0.3, -12.3], 0.1)
    # --- carve: eye sockets, nostrils, the mouth ---
    for sd in (-1, 1):
        G.add(lambda p, sd=sd: ell(p, [sd * (EYE[0] + 0.05), EYE[1], EYE[2]], [0.16, 0.14, 0.24]), [-1, 0, 15], [1, 0.8, 16], 0.06, op='sub')
        G.add(lambda p, sd=sd: ell(p, [sd * 0.21, 0.15, 17.24], [0.035, 0.03, 0.1], rotm([0, 1, 0], sd * 0.45)), [-0.6, -0.1, 16.8], [0.6, 0.4, 17.5], 0.03, op='sub')
    G.add(lambda p: ell(p, [0, 0.72, 15.4], [0.2, 0.14, 0.7]), [-0.4, 0.3, 14.6], [0.4, 1.0, 16.2], 0.1, op='sub')   # the furrow between the brows
    G.add(lambda p: np.maximum(p[..., 1] - YM(p[..., 2]), (Z_HINGE - 0.1 - p[..., 2] - 3.2 * np.maximum(YM(p[..., 2]) - p[..., 1], 0)) * 0.3), [-1.3, -1.9, 10.6], [1.3, 0.1, 18], 0.1, op='sub')   # the cut slopes back under the throat, so an open mouth has no square chin behind it
    return G


def jaw_sdf(h):
    G = Grid([-1.15, -1.3, 12.4], [1.15, 0.1, 17.7], h)
    G.add(lambda p: head_sweep(p, jaw=True), [-1.1, -1.3, 12.4], [1.1, 0.1, 17.6], 0)
    G.add(lambda p: ell(p, [0, YM(16.9) - 0.16, 16.85], [0.2, 0.1, 0.35]), [-0.5, -0.9, 16.2], [0.5, 0, 17.4], 0.15)   # chin
    for sd in (-1, 1):
        G.add(lambda p, sd=sd: ell(p, [sd * 0.72, -0.72, 14.0], [0.2, 0.28, 0.55]), [-1.1, -1.2, 13.2], [1.1, 0, 14.8], 0.18)   # jaw muscle
    G.add(lambda p: p[..., 1] - (YM(p[..., 2]) - 0.02), [-1.2, -1.3, 12.4], [1.2, 0.2, 18], 0.03, op='inter')
    return G


# ------------------------------------------------------------------------------------------------
# mesh helpers
# ------------------------------------------------------------------------------------------------
def bl_mesh(name, V, F):
    me = bpy.data.meshes.new(name)
    me.from_pydata(V.tolist(), [], F.tolist())
    me.validate(); me.update()
    ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob)
    return ob


def clean(ob, target, protect=None, smooth_it=4):
    """Recalculate normals, smooth the voxel steps away, then collapse to a target vertex count."""
    bm = bmesh.new(); bm.from_mesh(ob.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    for _ in range(smooth_it):
        bmesh.ops.smooth_vert(bm, verts=bm.verts, factor=0.5, use_axis_x=True, use_axis_y=True, use_axis_z=True)
    bm.to_mesh(ob.data); bm.free()
    bpy.context.view_layer.objects.active = ob
    n = len(ob.data.vertices)
    if target and n > target:
        m = ob.modifiers.new('dec', 'DECIMATE'); m.ratio = target / n; m.use_collapse_triangulate = True
        if protect is not None:
            vg = ob.vertex_groups.new(name='protect')
            for i, w in enumerate(protect(np.array([v.co for v in ob.data.vertices]))):
                vg.add([i], float(w), 'REPLACE')
            m.vertex_group = 'protect'; m.vertex_group_factor = 4.0; m.invert_vertex_group = True
        bpy.ops.object.modifier_apply(modifier='dec')
    m = ob.modifiers.new('tri', 'TRIANGULATE'); bpy.ops.object.modifier_apply(modifier='tri')
    if ob.vertex_groups.get('protect'):
        ob.vertex_groups.remove(ob.vertex_groups['protect'])
    return ob


def mesh_arrays(ob):
    me = ob.data
    V = np.array([v.co[:] for v in me.vertices], np.float64)
    F = np.array([p.vertices[:] for p in me.polygons], np.int64)
    return V, F


def vnormals(V, F):
    n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])
    N = np.zeros_like(V)
    for j in range(3):
        np.add.at(N, F[:, j], n)
    return N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12)


_U = None   # the along-coordinate of the last tube built (see tube_e)


class Part:
    """A piece of the export: rest vertices, triangles, four bone weights, a material and attributes."""
    def __init__(self, V, F, mat, bones, weights, name=''):
        self.V = np.asarray(V, np.float64); self.F = np.asarray(F, np.int64); self.name = name
        self.mat = np.full(len(self.V), mat, np.uint8) if np.isscalar(mat) else np.asarray(mat, np.uint8)
        self.B = np.asarray(bones, np.int64); self.W = np.asarray(weights, np.float64)
        self.N = None; self.uv = np.zeros((len(self.V), 2)); self.zone = np.zeros(len(self.V)); self.fine = np.ones(len(self.V)); self.bw = np.zeros(len(self.V))
        self.spike = None
        global _U
        if _U is not None and len(_U) == len(self.V):
            self.uv[:, 0] = _U   # tubes: how far along the horn, claw or finger
        _U = None


def rigid(n, bone):
    B = np.zeros((n, 4), np.int64); W = np.zeros((n, 4)); B[:, 0] = bone; W[:, 0] = 1
    return B, W


def tube(pts, radii, sides=10, cap=True, ring_mod=None):
    """A tube along a polyline with parallel-transported rings; the last point closes to a tip."""
    pts = np.asarray(pts, np.float64); n = len(pts)
    T = np.gradient(pts, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True)
    ref = np.array([0, 1, 0.0]) if abs(T[0][1]) < 0.9 else np.array([1, 0, 0.0])
    U = np.cross(T[0], ref); U /= np.linalg.norm(U)
    V, F = [], []
    for i in range(n):
        if i:
            U = U - T[i] * np.dot(U, T[i]); U /= np.linalg.norm(U)
        W = np.cross(T[i], U)
        r = radii[i] * (ring_mod(i / (n - 1)) if ring_mod else 1)
        for k in range(sides):
            a = 2 * math.pi * k / sides
            V.append(pts[i] + r * (math.cos(a) * U + math.sin(a) * W))
    for i in range(n - 1):
        for k in range(sides):
            a, b = i * sides + k, i * sides + (k + 1) % sides
            F += [[a, b + sides, b], [a, a + sides, b + sides]]
    if cap:
        t = len(V); V.append(pts[-1] + T[-1] * radii[-1] * 0.6)
        for k in range(sides):
            F.append([(n - 1) * sides + k, (n - 1) * sides + (k + 1) % sides, t][::-1])
        c = len(V); V.append(pts[0] - T[0] * radii[0] * 0.3)
        for k in range(sides):
            F.append([k, (k + 1) % sides, c])
    return np.array(V), np.array(F)


def fix_winding(V, F, center_fn):
    """Point every face away from the core of its piece."""
    c = (V[F[:, 0]] + V[F[:, 1]] + V[F[:, 2]]) / 3
    n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])
    bad = np.sum(n * (c - center_fn(c)), 1) < 0
    F = F.copy(); F[bad] = F[bad][:, ::-1]
    return F


def sphere(c, r, la=8, lo=12):
    V = []
    for i in range(la + 1):
        th = math.pi * i / la
        for j in range(lo):
            ph = 2 * math.pi * j / lo
            V.append([c[0] + r[0] * math.sin(th) * math.cos(ph), c[1] + r[1] * math.cos(th), c[2] + r[2] * math.sin(th) * math.sin(ph)])
    F = []
    for i in range(la):
        for j in range(lo):
            a, b = i * lo + j, i * lo + (j + 1) % lo
            F += [[a, a + lo, b + lo], [a, b + lo, b]]
    return np.array(V), np.array(F)


def curve(p0, d, L, bend, n=12):
    """Points along a horn or claw: a straight run of length L in d, bent quadratically."""
    d = np.asarray(d, np.float64); d /= np.linalg.norm(d)
    u = np.linspace(0, 1, n)[:, None]
    return np.asarray(p0) + L * (d * u + np.asarray(bend) * u * u)


def chain_weights(P, joints, bones):
    """Weights for points along a bone chain: project on the polyline of joints, blend across each joint."""
    joints = np.asarray(joints, np.float64)
    best = np.full(len(P), 1e9); seg = np.zeros(len(P), np.int64); tt = np.zeros(len(P))
    for i in range(len(joints) - 1):
        a, b = joints[i], joints[i + 1]; ab = b - a
        t = np.clip(((P - a) @ ab) / (ab @ ab), 0, 1); d = np.linalg.norm(P - (a + t[:, None] * ab), axis=1)
        m = d < best; best[m] = d[m]; seg[m] = i; tt[m] = t[m]
    B = np.zeros((len(P), 4), np.int64); W = np.zeros((len(P), 4))
    for k in range(len(P)):
        i, t = seg[k], tt[k]; nb = len(bones)
        w = {}
        w[bones[i]] = 1.0
        blend = 0.22
        if t > 1 - blend and i + 1 < nb:
            f = (t - (1 - blend)) / (2 * blend); w[bones[i]] = 1 - f; w[bones[i + 1]] = f
        if t < blend and i > 0:
            f = (blend - t) / (2 * blend); w[bones[i]] = 1 - f; w[bones[i - 1]] = f
        for j, (b, x) in enumerate(sorted(w.items(), key=lambda q: -q[1])[:4]):
            B[k, j] = b; W[k, j] = x
    return B, W


def spine_weights(P):
    """Two spine bones by the rest z of each point (for parts riding the back)."""
    s = s_of(P[:, 2]); B = np.zeros((len(P), 4), np.int64); W = np.zeros((len(P), 4))
    knots = np.array(SK)
    for k, sv in enumerate(s):
        i = int(np.clip(np.searchsorted(knots, sv) - 1, 0, len(knots) - 2))
        f = np.clip((sv - knots[i]) / (knots[i + 1] - knots[i]), 0, 1)
        if sv < knots[0]:
            B[k, 0] = BI['head']; W[k, 0] = 1; continue
        # a bone's frame sits at its first knot: blend toward the next bone across the span
        B[k, 0] = SP0 + i; W[k, 0] = 1 - f
        B[k, 1] = SP0 + min(i + 1, len(knots) - 2); W[k, 1] = f
    return B, W


def smoothstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)


def tube_e(pts, radii, sides, aspect=(1.0, 1.0), cap=True, ring_mod=None):
    """tube() with an elliptical section: aspect scales the two ring axes."""
    pts = np.asarray(pts, np.float64); n = len(pts)
    T = np.gradient(pts, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True)
    ref = np.array([0, 1, 0.0]) if abs(T[0][1]) < 0.9 else np.array([1, 0, 0.0])
    U = np.cross(T[0], ref); U /= np.linalg.norm(U)
    V, F = [], []
    for i in range(n):
        if i:
            U = U - T[i] * np.dot(U, T[i]); U /= np.linalg.norm(U)
        W = np.cross(T[i], U); r = radii[i] * (ring_mod(i / (n - 1)) if ring_mod else 1)
        for k in range(sides):
            a = 2 * math.pi * k / sides
            V.append(pts[i] + r * (aspect[0] * math.cos(a) * U + aspect[1] * math.sin(a) * W))
    for i in range(n - 1):
        for k in range(sides):
            a, b = i * sides + k, i * sides + (k + 1) % sides
            F += [[a, b + sides, b], [a, a + sides, b + sides]]
    if cap:
        t = len(V); V.append(pts[-1] + T[-1] * max(radii[-1], 1e-3) * 0.5)
        for k in range(sides):
            F.append([(n - 1) * sides + (k + 1) % sides, (n - 1) * sides + k, t])
        c = len(V); V.append(pts[0] - T[0] * radii[0] * 0.2)
        for k in range(sides):
            F.append([k, (k + 1) % sides, c])
    global _U
    _U = np.concatenate([np.repeat(np.linspace(0, 1, n), sides), [1.0, 0.0][:2 if cap else 0]])
    V = np.array(V); F = np.array(F)
    # outward winding: away from the nearest point of the axis
    cen = (V[F[:, 0]] + V[F[:, 1]] + V[F[:, 2]]) / 3
    d = np.linalg.norm(cen[:, None, :] - pts[None, :, :], axis=2).argmin(1)
    nrm = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])
    bad = np.sum(nrm * (cen - pts[d]), 1) < 0
    F[bad] = F[bad][:, ::-1]
    return V, F


def surface_x(z, y):
    a, t, b, cy = (float(v) for v in prof_at(np.float32(z)))
    ry = t if y > cy else b
    return a * math.sqrt(max(0.0, 1 - ((y - cy) / ry) ** 2))


def membranes(side):
    """Finger-boned wing membranes for one side: three panels between the fingers, the big sail from the
    arm and the last finger back to the flank and thigh, and a narrow leading-edge skin in front of the arm."""
    sd = -1 if side == 'L' else 1; S = OUT[side]; b0 = RIG['SIDE0'] + (0 if side == 'L' else RIG['PER'])
    S0, E, Wr = (np.array(S[k]) for k in ('S0', 'elbow', 'wrist'))
    H, K = np.array(S['hip']), np.array(S['knee'])
    PH = RIG['PH']
    fdir = [np.array([sd * math.cos(b), 0, -math.sin(b)]) for b in RIG['BETAS']]
    FP = lambda f, u: Wr + fdir[f] * RIG['FLEN'][f] * u
    def fw(f, u):   # weights along a finger by its phalanges
        j = 0 if u < PH[1] else (1 if u < PH[2] else 2); bl = 0.06; w = {b0 + 3 + f * 3 + j: 1.0}
        if j < 2 and u > PH[j + 1] - bl:
            g = (u - (PH[j + 1] - bl)) / (2 * bl); w = {b0 + 3 + f * 3 + j: 1 - g, b0 + 3 + f * 3 + j + 1: g}
        if j > 0 and u < PH[j] + bl:
            g = (PH[j] + bl - u) / (2 * bl); w = {b0 + 3 + f * 3 + j: 1 - g, b0 + 3 + f * 3 + j - 1: g}
        return w
    VV, FF, BB, WW, UV, BW = [], [], [], [], [], []
    def emit(P, Wd, uv, bw, Kn, Jn):
        base = sum(len(v) for v in VV)
        VV.append(np.array(P)); UV.append(np.array(uv)); BW.append(np.array(bw))
        Bm = np.zeros((len(P), 4), np.int64); Wm = np.zeros((len(P), 4))
        for i, w in enumerate(Wd):
            items = sorted(w.items(), key=lambda q: -q[1])[:4]; tot = sum(x for _, x in items)
            for j, (b, x) in enumerate(items):
                Bm[i, j] = b; Wm[i, j] = x / tot
        BB.append(Bm); WW.append(Wm)
        F = []
        for k in range(Kn):
            for j in range(Jn):
                a = base + k * (Jn + 1) + j
                F += [[a, a + Jn + 1, a + Jn + 2], [a, a + Jn + 2, a + 1]]
        FF.append(np.array(F))
    def mix(wa, wb, v):
        w = {}
        for b, x in wa.items():
            w[b] = w.get(b, 0) + x * (1 - v)
        for b, x in wb.items():
            w[b] = w.get(b, 0) + x * v
        return w
    Kf, Jf = 22, 10
    for f in range(3):
        P, Wd, uv, bw = [], [], [], []
        for k in range(Kf + 1):
            t = k / Kf
            for j in range(Jf + 1):
                v = j / Jf; tt = t * (1 - 0.3 * math.sin(math.pi * v) * t ** 1.6)
                P.append(FP(f, tt) * (1 - v) + FP(f + 1, tt) * v)
                Wd.append(mix(fw(f, tt), fw(f + 1, tt), v)); uv.append([tt, f + v]); bw.append(math.sin(math.pi * v) * math.sin(math.pi * min(1, tt * 1.15)))
        emit(P, Wd, uv, bw, Kf, Jf)
    # the sail: arm + last finger (leading), flank + thigh (body), lofted
    lead = [S0, E, Wr, FP(3, 1.0)]
    zs = [S0[2] - 0.25, 2.6, 0.4, -1.1]
    body = [np.array([sd * (surface_x(z, y) + 0.02), y, z]) for z, y in zip(zs, [1.25, 1.15, 0.85, 0.5])]
    body.append(H + (K - H) * 0.55 + np.array([sd * 0.85, 0, 0.15]))
    def poly(pts, n):
        pts = np.array(pts); seg = np.linalg.norm(np.diff(pts, axis=0), axis=1); cum = np.concatenate([[0], np.cumsum(seg)]) / seg.sum()
        return lambda t: (np.array([np.interp(t, cum, pts[:, i]) for i in range(3)]), cum)
    lp, bp = poly(lead, 0), poly(body, 0)
    lcum = lp(0)[1]; bcum = bp(0)[1]
    def lw(t):   # arm chain then the last finger
        if t <= lcum[1]:
            u = t / lcum[1]; return {b0: 1 - smoothstep(0.85, 1.0, u) * 0.5, b0 + 1: smoothstep(0.85, 1.0, u) * 0.5}
        if t <= lcum[2]:
            u = (t - lcum[1]) / (lcum[2] - lcum[1]); a = 0.5 * (1 - smoothstep(0, 0.15, u)); c = 0.5 * smoothstep(0.85, 1, u)
            w = {b0 + 1: 1 - a - c}
            if a > 0: w[b0] = a
            if c > 0: w[b0 + 2] = c
            return w
        u = (t - lcum[2]) / (1 - lcum[2]); return fw(3, u)
    def bw_(t):
        p = bp(t)[0]
        if t >= bcum[-2]:
            g = (t - bcum[-2]) / (1 - bcum[-2]); w = {b0 + 15: g}
            sb, sw = spine_weights(p[None])
            for j in range(2):
                if sw[0, j] > 0: w[int(sb[0, j])] = w.get(int(sb[0, j]), 0) + sw[0, j] * (1 - g)
            return w
        sb, sw = spine_weights(p[None]); return {int(sb[0, j]): sw[0, j] for j in range(2) if sw[0, j] > 0}
    Ks, Js = 40, 14
    P, Wd, uv, bw = [], [], [], []
    for k in range(Ks + 1):
        t = k / Ks
        for j in range(Js + 1):
            v = j / Js; tt = t * (1 - 0.2 * math.sin(math.pi * v) * t ** 3)
            P.append(lp(tt)[0] * (1 - v) + bp(tt)[0] * v); Wd.append(mix(lw(tt), bw_(tt), v)); uv.append([tt, 3 + v]); bw.append(math.sin(math.pi * v) * math.sin(math.pi * tt) * 0.9)
    emit(P, Wd, uv, bw, Ks, Js)
    # leading-edge skin from the shoulder to the wrist, in front of the arm
    Kp, Jp = 16, 3
    P, Wd, uv, bw = [], [], [], []
    for k in range(Kp + 1):
        t = k / Kp
        for j in range(Jp + 1):
            v = j / Jp; arm = lp(t * lcum[2])[0]; edge = S0 * (1 - t) + Wr * t + np.array([0, 0, 0.35 + 0.35 * math.sin(math.pi * t)])
            P.append(arm * (1 - v) + edge * v); Wd.append(mix(lw(t * lcum[2]), {b0: 1 - t, b0 + 2: t}, v)); uv.append([t, 4 + v]); bw.append(0)
    emit(P, Wd, uv, bw, Kp, Jp)
    V = np.concatenate(VV); F = np.concatenate(FF)
    uvm = np.concatenate(UV); pv = uvm[:, 1] % 1.0; pan = np.floor(uvm[:, 1]); tt = uvm[:, 0]
    near = np.exp(-(pv / 0.16) ** 2) + np.exp(-((1 - pv) / 0.16) ** 2) * np.where(pan == 3, 1.8, 1.0)
    wr = np.sin(2 * math.pi * (pv * 9 + 0.6 * tt + 0.37 * pan)) * 0.6 + np.sin(2 * math.pi * (pv * 17 + 1.3 * tt)) * 0.4
    V = V + np.array([0, 1.0, 0]) * (0.075 * near * wr * np.minimum(1, tt * 6) * (pan < 4))[:, None]
    n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])
    F[n[:, 1] < 0] = F[n[:, 1] < 0][:, ::-1]
    pt = Part(V, F, MAT['mem'], np.concatenate(BB), np.concatenate(WW), 'mem' + side)
    pt.uv = np.concatenate(UV); pt.bw = np.concatenate(BW); pt.fine = np.ones(len(V))
    return pt


def wing_bones(side):
    sd = -1 if side == 'L' else 1; S = OUT[side]; b0 = RIG['SIDE0'] + (0 if side == 'L' else RIG['PER'])
    S0, E, Wr = (np.array(S[k]) for k in ('S0', 'elbow', 'wrist'))
    parts = []
    wd = (Wr - E) / np.linalg.norm(Wr - E)
    # forearm with a swelling of muscle below the elbow, the wrist knuckle
    pts = [E + (Wr - E) * u for u in np.linspace(0, 1, 14)]
    rad = [0.4 + 0.12 * math.sin(math.pi * min(1, u * 2.2)) - 0.12 * u for u in np.linspace(0, 1, 14)]
    V, F = tube_e(pts, rad, 14, aspect=(1.0, 0.82))
    B, W = chain_weights(V, [S0, E, Wr, Wr + wd], [b0, b0 + 1, b0 + 2])
    parts.append(Part(V, F, MAT['skin'], B, W, 'fore' + side))
    V, F = sphere(Wr, (0.42, 0.34, 0.42), 8, 14); B, W = rigid(len(V), b0 + 2); parts.append(Part(V, F, MAT['skin'], B, W, 'wrist' + side))
    for f in range(4):
        d = np.array([sd * math.cos(RIG['BETAS'][f]), 0, -math.sin(RIG['BETAS'][f])]); L = RIG['FLEN'][f]
        us = np.linspace(0, 1, 26); pts = [Wr + d * L * u for u in us]
        PH = RIG['PH']
        rad = [(0.3 - 0.23 * u ** 0.8) * (1 + 0.2 * sum(math.exp(-((u - j) / 0.035) ** 2) for j in PH[1:3])) for u in us]
        V, F = tube_e(pts, rad, 9, aspect=(1.0, 0.8))
        jts = [Wr + d * L * u for u in PH]
        B, W = chain_weights(V, jts, [b0 + 3 + f * 3 + j for j in range(3)])
        parts.append(Part(V, F, MAT['skin'], B, W, 'finger%d%s' % (f, side)))
    # the thumb: a hooked claw on the wrist's leading edge
    c = curve(Wr + np.array([0, 0.1, 0.2]), [sd * 0.15, 0.25, 1], 1.15, [0, -0.45, -0.05], 10)
    V, F = tube_e(c, np.linspace(0.16, 0.02, 10), 8); B, W = rigid(len(V), b0 + 2); parts.append(Part(V, F, MAT['horn'], B, W, 'thumb' + side))
    return parts


def toes(side):
    S = OUT[side]; b0 = RIG['SIDE0'] + (0 if side == 'L' else RIG['PER']); sd = -1 if side == 'L' else 1
    A, T = np.array(S['ankle']), np.array(S['toe']); fd = (T - A) / np.linalg.norm(T - A)
    parts = []
    for k, (ang, L) in enumerate([(-0.42, 0.8), (0.0, 0.95), (0.42, 0.8)]):
        d = fd + np.array([math.sin(ang) * sd * 0 + math.sin(ang), 0, 0.55]); d /= np.linalg.norm(d)
        root = T + np.array([math.sin(ang) * 0.22, 0, 0])
        pts = curve(root, d, L, [0, 0, 0.1], 8); V, F = tube_e(pts, np.linspace(0.19, 0.12, 8), 9, cap=False)
        B, W = rigid(len(V), b0 + 17); parts.append(Part(V, F, MAT['skin'], B, W))
        tip = pts[-1]; td = (pts[-1] - pts[-2]); td /= np.linalg.norm(td)
        c = curve(tip, td, 0.7, [0, -0.0, 0] + (np.array([0, 0, 0]) if False else -0.45 * np.array([0, 1, 0]) * 0 + np.array([0, 0, -0.4])) , 8)
        c = curve(tip - td * 0.05, td + np.array([0, -0.2, 0]), 0.72, np.array([0, 0, -0.35]) + np.array([0, -0.25, 0]), 9)
        V, F = tube_e(c, np.linspace(0.12, 0.012, 9), 8); B, W = rigid(len(V), b0 + 17); parts.append(Part(V, F, MAT['horn'], B, W))
    # a dewclaw at the back of the ankle
    c = curve(A + fd * 0.3 + np.array([0, 0, -0.2]), [0, -0.3, -1], 0.55, [0, -0.3, 0], 8)
    V, F = tube_e(c, np.linspace(0.11, 0.01, 8), 8); B, W = rigid(len(V), b0 + 17); parts.append(Part(V, F, MAT['horn'], B, W))
    return parts


def horns():
    parts = []
    H0 = np.array(RIG['frames'][0]['o'])
    for k, h in enumerate(RIG['HORNS']):
        L, r0, bend, sides = [(3.4, 0.27, [0.05, -0.5, -0.15], 14), (1.9, 0.17, [0.1, -0.15, -0.05], 10), (1.25, 0.12, [0.05, -0.15, -0.3], 9)][k]
        for j, sd in enumerate((-1, 1)):
            root = H0 + np.array([h['p'][0] * sd, h['p'][1], h['p'][2]]); d = np.array([h['d'][0] * sd, h['d'][1], h['d'][2]])
            pts = curve(root, d, L, [bend[0] * sd, bend[1], bend[2]], 22)
            rad = r0 * (1 - np.linspace(0, 1, 22) ** 1.15 * 0.96)
            V, F = tube_e(pts, rad, sides, ring_mod=lambda u: 1 + 0.07 * math.sin(u * 38) * (1 - u))
            B, W = rigid(len(V), 2 + k * 2 + j); parts.append(Part(V, F, MAT['horn'], B, W, 'horn'))
    return parts


SPINES = [(0.135, 0.38), (0.185, 0.48), (0.235, 0.62), (0.29, 0.95), (0.335, 1.3), (0.38, 1.45), (0.425, 1.25), (0.47, 0.98),
          (0.53, 0.7), (0.62, 0.6), (0.71, 0.48), (0.8, 0.36), (0.885, 0.26)]


def spines(body_top):
    parts = []
    for s, hgt in SPINES:
        z = z_of(s); y = body_top(z) - 0.08 * hgt; base = np.array([0, y, z])
        us = np.linspace(0, 1, 9); pts = [base + hgt * np.array([0, u * 1.0, -0.6 * u * u]) for u in us]
        rad = [hgt * 0.3 * (1 - u) ** 0.85 + 0.01 for u in us]
        V, F = tube_e(pts, rad, 8, aspect=(1.0, 0.32))
        B, W = spine_weights(np.repeat(base[None], len(V), 0)); p = Part(V, F, MAT['horn'], B, W, 'spine'); p.spike = V - base; parts.append(p)
    # the crest on the skull: three short blades in a line down the midline, the head's own
    H0 = np.array(RIG['frames'][0]['o'])
    for zz, hgt in [(14.75, 0.32), (14.15, 0.46), (13.5, 0.55)]:
        z = zz; y = 0.0
        base = np.array([0, crest_y(z) - 0.06, z])
        us = np.linspace(0, 1, 8); pts = [base + hgt * np.array([0, u, -0.75 * u * u]) for u in us]
        V, F = tube_e(pts, [hgt * 0.32 * (1 - u) ** 0.85 + 0.01 for u in us], 8, aspect=(1.0, 0.3))
        B, W = rigid(len(V), 0); p = Part(V, F, MAT['horn'], B, W, 'crest'); p.spike = V - base; parts.append(p)
    return parts


crest_y = None


def teeth(lip):
    parts = []
    for side in (-1, 1):
        for k, z in enumerate(np.linspace(14.3, 17.0, 8)):
            x = lip(z) - 0.1; y = YM(z) + 0.02; can = math.exp(-((z - 16.6) / 0.22) ** 2)
            L = (0.24 + 0.42 * can) * (0.8 + 0.4 * ((k * 7 + (side > 0) * 3) % 5) / 4)
            pts = curve([side * x, y + 0.08, z], [side * 0.1, -1, 0.15], L + 0.08, [0, 0, -0.08 - 0.1 * can], 5)
            V, F = tube_e(pts, np.linspace(0.085 + 0.05 * can, 0.008, 5), 7); B, W = rigid(len(V), 0); parts.append(Part(V, F, MAT['tooth'], B, W))
            if 0 < k < 7:
                z2 = z + 0.17; x2 = lip(z2) - 0.17
                can2 = math.exp(-((z2 - 16.25) / 0.2) ** 2)
                pts = curve([side * x2, YM(z2) - 0.1, z2], [side * 0.05, 1, 0.1], L * 0.85 + 0.25 * can2, [0, 0, -0.05], 5)
                V, F = tube_e(pts, np.linspace(0.075 + 0.04 * can2, 0.008, 5), 7); B, W = rigid(len(V), 1); parts.append(Part(V, F, MAT['tooth'], B, W))
    return parts


def frills():
    """A fan of three bony rays behind each cheek with skin between them, rigid to the skull."""
    parts = []
    for sd in (-1, 1):
        root = np.array([sd * 0.86, 0.12, 13.55])
        dirs = [np.array([sd * 0.55, 0.75, -0.55]), np.array([sd * 0.85, 0.25, -0.75]), np.array([sd * 0.7, -0.3, -0.75])]
        lens = [1.15, 1.45, 1.0]
        rays = []
        for d, L in zip(dirs, lens):
            pts = curve(root, d, L, [0, -0.12, -0.15], 10); rays.append(pts)
            V, F = tube_e(pts, np.linspace(0.075, 0.012, 10), 7); B, W = rigid(len(V), 0); parts.append(Part(V, F, MAT['horn'], B, W, 'frillray'))
        K, J = 10, 6; P, F, UV, BW = [], [], [], []
        for f in range(2):
            base = len(P)
            for k in range(K + 1):
                t = k / K
                for j in range(J + 1):
                    v = j / J; tt = t * (1 - 0.25 * math.sin(math.pi * v) * t ** 1.5); i = tt * 9
                    i0 = int(min(8, math.floor(i))); fr = i - i0
                    a = rays[f][i0] * (1 - fr) + rays[f][i0 + 1] * fr; b = rays[f + 1][i0] * (1 - fr) + rays[f + 1][i0 + 1] * fr
                    P.append(a * (1 - v) + b * v); UV.append([tt, 5 + f * 0.5 + v * 0.5]); BW.append(0)
            for k in range(K):
                for j in range(J):
                    q = base + k * (J + 1) + j; F += [[q, q + J + 1, q + J + 2], [q, q + J + 2, q + 1]]
        V = np.array(P); F = np.array(F)
        n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); F[(n[:, 0] * sd) < 0] = F[(n[:, 0] * sd) < 0][:, ::-1]
        B, W = rigid(len(V), 0); pt = Part(V, F, MAT['mem'], B, W, 'frill'); pt.uv = np.array(UV); pt.bw = np.array(BW, float); parts.append(pt)
    return parts


def tongue():
    zs = np.linspace(13.95, 16.7, 14)
    pts = [[0, YM(z) - 0.07 + 0.03 * math.sin(math.pi * (z - 13.95) / 2.75), z] for z in zs]
    rad = [0.24 * (1 - 0.6 * ((z - 13.95) / 2.75) ** 1.4) for z in zs]
    V, F = tube_e(pts, rad, 12, aspect=(1.0, 0.3)); B, W = rigid(len(V), 1)
    return [Part(V, F, MAT['tongue'], B, W, 'tongue')]


def eyes():
    parts = []
    for sd in (-1, 1):
        V, F = sphere([sd * EYE[0], EYE[1], EYE[2]], (0.12, 0.11, 0.18), 10, 14); B, W = rigid(len(V), 0); parts.append(Part(V, F, MAT['eye'], B, W))
    return parts


# ------------------------------------------------------------------------------------------------
# rig and automatic weights
# ------------------------------------------------------------------------------------------------
AUTO = ['head'] + ['spine%d' % i for i in range(len(SK) - 1)] + [b + s for s in 'LR' for b in ('hum', 'thigh', 'shin', 'foot')]


def armature():
    arm = bpy.data.armatures.new('rig'); ob = bpy.data.objects.new('rig', arm); bpy.context.collection.objects.link(ob)
    bpy.context.view_layer.objects.active = ob; bpy.ops.object.mode_set(mode='EDIT')
    def bone(n, a, b):
        e = arm.edit_bones.new(n); e.head = a; e.tail = b; e.use_deform = n in AUTO
    F = RIG['frames']; sp = lambda s: [0, 0, z_of(s)]
    bone('head', F[0]['o'], [0, 0, 17.2])
    for i in range(len(SK) - 1):
        bone('spine%d' % i, sp(SK[i]), sp(SK[i + 1]))
    for side in 'LR':
        S = OUT[side]
        bone('hum' + side, S['S0'], S['elbow']); bone('thigh' + side, S['hip'], S['knee']); bone('shin' + side, S['knee'], S['ankle']); bone('foot' + side, S['ankle'], S['toe'])
    bpy.ops.object.mode_set(mode='OBJECT')
    return ob


def auto_weights(mesh, rig):
    bpy.ops.object.select_all(action='DESELECT'); mesh.select_set(True); rig.select_set(True); bpy.context.view_layer.objects.active = rig
    bpy.ops.object.parent_set(type='ARMATURE_AUTO')
    n = len(mesh.data.vertices); B = np.zeros((n, 4), np.int64); W = np.zeros((n, 4))
    names = {g.index: g.name for g in mesh.vertex_groups}
    for v in mesh.data.vertices:
        gs = sorted([(names[g.group], g.weight) for g in v.groups if g.weight > 1e-4], key=lambda q: -q[1])[:4]
        tot = sum(w for _, w in gs)
        if tot <= 0:
            continue
        for j, (nm, w) in enumerate(gs):
            B[v.index, j] = BI[nm]; W[v.index, j] = w / tot
    return B, W


# ------------------------------------------------------------------------------------------------
# export
# ------------------------------------------------------------------------------------------------
def attributes(p):
    """zone: 0 back, 0.5 flank, 1 belly; fine: 1 for small scales (head, neck, limbs), 0 for the big back scales."""
    V, N = p.V, p.N; z = V[:, 2]
    a, t, b, cy = (np.asarray(x, np.float64) for x in prof_at(z.astype(np.float32)))
    trunk = (np.abs(V[:, 0]) < a + 0.35) & (V[:, 1] > cy - b - 0.25)
    zone = np.clip(0.5 - 0.5 * N[:, 1] / 0.75, 0, 1) ** 1.2
    zone = np.where(trunk, zone, np.minimum(zone, 0.6))
    zone = np.where(z > 13.9, np.minimum(zone, 0.7), zone)   # the head has no belly plates
    fine = np.interp(z, [-12.5, -6, -2.5, 3, 6, 9, 12.4, 13.6], [0.85, 0.55, 0.15, 0.0, 0.25, 0.6, 0.8, 0.55])
    fine = np.where(trunk, fine, 0.85)
    fine = np.maximum(fine, 0.5 * zone * (1 - zone) * 2)   # the flanks run finer than the back
    p.zone, p.fine = zone, fine


PLATE = np.array([[-12.6, 0.2], [-8, 0.3], [-3, 0.42], [-0.5, 0.52], [3, 0.62], [6, 0.52], [9, 0.42], [12, 0.32], [18, 0.3]])


def plate_coord(z):
    zz = np.linspace(-12.6, 18, 2000); per = np.interp(zz, PLATE[:, 0], PLATE[:, 1])
    cum = np.concatenate([[0], np.cumsum(np.diff(zz) / per[1:])]); cum = cum[-1] - cum   # counted from the snout back
    return np.interp(z, zz, cum)


def export(parts, path):
    Vs, Fs, off = [], [], 0
    for p in parts:
        Vs.append(p.V); Fs.append(p.F + off); off += len(p.V)
    V = np.concatenate(Vs); F = np.concatenate(Fs); nV = len(V)
    N = np.concatenate([p.N for p in parts]); UVa = np.concatenate([p.uv for p in parts])
    B = np.concatenate([p.B for p in parts]); W = np.concatenate([p.W for p in parts])
    mat = np.concatenate([p.mat for p in parts]); zone = np.concatenate([p.zone for p in parts]); fine = np.concatenate([p.fine for p in parts]); bw = np.concatenate([p.bw for p in parts])
    lo = V.min(0) - 0.01; hi = V.max(0) + 0.01
    q = np.round((V - lo) / (hi - lo) * 65535 - 32768).astype(np.int16)
    n8 = np.round(N * 127).astype(np.int8)
    uv16 = np.round(np.clip(UVa, 0, 7.99) * 4096).astype(np.uint16)
    w8 = np.round(W * 255).astype(np.int64); w8[:, 0] += 255 - w8.sum(1); w8 = np.clip(w8, 0, 255).astype(np.uint8)
    attr = np.stack([mat, np.round(zone * 255), np.round(fine * 255), np.round(np.clip(bw, 0, 1) * 255)], 1).astype(np.uint8)
    idx = F.astype(np.uint16 if nV <= 65535 else np.uint32).reshape(-1)
    pouch = parts[0].pouch; spike = [(i + sum(len(pp.V) for pp in parts[:k]), d) for k, p in enumerate(parts) if p.spike is not None for i, d in enumerate(p.spike)]
    sp_i = np.array([i for i, _ in spike], np.uint32); sp_d = np.round(np.array([d for _, d in spike]) * 1000).astype(np.int16)
    po_i = pouch[0].astype(np.uint32); po_d = np.round(pouch[1] * 1000).astype(np.int16)
    blobs = [q.tobytes(), n8.tobytes(), uv16.tobytes(), B.astype(np.uint8).tobytes(), w8.tobytes(), attr.tobytes(), idx.tobytes(), po_i.tobytes(), po_d.tobytes(), sp_i.tobytes(), sp_d.tobytes()]
    head = struct.pack('<4sIIIIII6f', b'DRG8', 1, nV, len(idx), len(NAMES), len(po_i), len(sp_i), *lo, *hi)
    out = bytearray(head)
    for bl in blobs:
        while len(out) % 4:
            out.append(0)
        out += bl
    open(path, 'wb').write(bytes(out))
    print('export', path, 'verts', nV, 'tris', len(idx) // 3, 'bytes', len(out), 'pouch', len(po_i), 'spike', len(sp_i))


def main():
    global crest_y
    import time
    t0 = time.time()
    h = 0.075 if FAST else 0.05
    G = body_sdf(h); V, Q = surface_nets(G.D, G.lo, h); print('body nets', V.shape, round(time.time() - t0, 1))
    body = bl_mesh('body', V, Q); clean(body, 9000 if FAST else 26000, smooth_it=3)
    J = jaw_sdf(0.03); Vj, Qj = surface_nets(J.D, J.lo, 0.03); jaw = bl_mesh('jaw', Vj, Qj); clean(jaw, 1200 if FAST else 2400)
    Vb, Fb = mesh_arrays(body)
    # read the sculpt back for placing parts: the lip line, the top of the back and the skull
    def lip(z):
        m = (np.abs(Vb[:, 2] - z) < 0.12) & (np.abs(Vb[:, 1] - YM(z)) < 0.12)
        return float(np.abs(Vb[m, 0]).max()) if m.any() else 0.5
    def top(z):
        m = (np.abs(Vb[:, 2] - z) < 0.15) & (np.abs(Vb[:, 0]) < 0.25)
        return float(Vb[m, 1].max()) if m.any() else top_y(z)
    crest_y = top
    rig = armature()
    Bb, Wb = auto_weights(body, rig); print('weights', round(time.time() - t0, 1))
    # the head is a skull: rigid in front of the jaw hinge
    hk = smoothstep(13.0, 13.9, Vb[:, 2])
    for i in np.where(hk > 0)[0]:
        w = dict((int(b), x * (1 - hk[i])) for b, x in zip(Bb[i], Wb[i]) if x > 0); w[0] = w.get(0, 0) + hk[i]
        it = sorted(w.items(), key=lambda q: -q[1])[:4]; Bb[i] = 0; Wb[i] = 0
        for j, (b, x) in enumerate(it):
            Bb[i, j] = b; Wb[i, j] = x
    Wb /= np.maximum(Wb.sum(1, keepdims=True), 1e-9)
    pb = Part(Vb, Fb, MAT['skin'], Bb, Wb, 'body')
    Vj2, Fj2 = mesh_arrays(jaw); Bj, Wj = rigid(len(Vj2), 1)
    # the back of the jaw stays with the throat: it used to end in a flat cut that swung out as a block when the mouth opened
    kj = smoothstep(13.35, 14.7, Vj2[:, 2]); Bj[:, 1] = 0; Wj[:, 0] = kj; Wj[:, 1] = 1 - kj; pj = Part(Vj2, Fj2, MAT['skin'], Bj, Wj, 'jaw')
    parts = [pb, pj] + eyes() + tongue() + teeth(lip) + horns() + spines(top) + frills()
    for s in 'LR':
        parts += wing_bones(s) + toes(s) + [membranes(s)]
    for p in parts:
        p.N = vnormals(p.V, p.F)
        if p.name in ('body', 'jaw'):
            attributes(p); p.uv[:, 0] = plate_coord(p.V[:, 2]) / 16
        elif p.mat[0] == MAT['skin']:
            p.zone = np.full(len(p.V), 0.35); p.fine = np.ones(len(p.V))
    # the mouth: the palate and the floor of the jaw
    m = (Vb[:, 2] > Z_HINGE) & (pb.N[:, 1] < -0.5) & (Vb[:, 1] < YM(Vb[:, 2]) + 0.06)
    pb.mat[m] = MAT['mouth']; pj.mat[(pj.N[:, 1] > 0.5) & (Vj2[:, 1] > YM(Vj2[:, 2]) - 0.08)] = MAT['mouth']
    pj.zone = np.minimum(pj.zone, 0.7)
    # the mother's pouch: the belly swells down and out between the chest and the hips
    s = s_of(Vb[:, 2]); g = np.clip((s - 0.355) / 0.185, 0, 1); env = np.sin(math.pi * g) ** 1.3
    down = np.clip(-pb.N[:, 1], 0, 1) ** 0.7 * (Vb[:, 1] < 0.3)
    amt = 2.3 * env * down * (np.abs(Vb[:, 0]) < 2.6)
    D = np.stack([pb.N[:, 0] * amt * 0.35, -amt, np.zeros(len(Vb))], 1)
    sel = np.where(amt > 1e-3)[0]
    pb.pouch = (sel, D[sel])
    pb.spike = None
    export(parts, os.path.join(HERE, 'dragon8.bin'))
    if PREVIEW:
        import preview as PV
        objs = []
        for p in parts:
            ob = bl_mesh('pv', p.V, p.F)
            for k, mt in enumerate(p.mat[p.F[:, 0]]):
                ob.data.polygons[k].material_index = int(mt)
            ob.rotation_euler.x = math.pi / 2; objs.append(ob)
        body.hide_render = True; jaw.hide_render = True
        co = PV.setup(objs)
        PV.shoot(co, PREVIEW + '/side.png', (46, 2, 2.5), (0, -1, 2.5), 40)
        PV.shoot(co, PREVIEW + '/top.png', (0.1, 52, 1.5), (0, 0, 1.5), 40)
        PV.shoot(co, PREVIEW + '/q.png', (26, 14, 30), (0, -0.5, 5), 40)
        PV.shoot(co, PREVIEW + '/head.png', (6.5, 2.2, 19.5), (0, 0, 15.0), 50)
    print('done', round(time.time() - t0, 1))


if __name__ == '__main__':
    main()
