"""The film's hard set pieces, modelled in Claude 3D Builds and exported as STL (millimetres, z up, front to -y).
One film unit is 1000 mm. The gate is one object, the 189 braziers share three meshes, and each ice tower is a stack
of pieces, so the one the Siege Drake burns down still breaks along the joints the page animates."""
import os, struct, numpy as np
import bpy
from mathutils import Matrix
from topo import weld

def stl(f, scale=1e-3):
    raw = open(f, 'rb').read(); n = struct.unpack('<I', raw[80:84])[0]
    assert len(raw) == 84 + n * 50, f + ' is not a binary STL'
    P = np.frombuffer(raw, np.dtype([('n', '<f4', 3), ('v', '<f4', (3, 3)), ('a', '<u2')]), n, 84)['v'].reshape(-1, 3) * scale
    first, inv = weld(P, None, 2e-5); F = inv.reshape(-1, 3)
    F = F[(F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])]
    return P[first], F

def islands(P):
    """a number per triangle: which connected solid of a triangle soup it belongs to"""
    _, inv = weld(P); F = inv.reshape(-1, 3); lab = np.arange(inv.max() + 1)
    while True:
        m = lab[F].min(1); new = lab.copy()
        for k in range(3): np.minimum.at(new, F[:, k], m)
        new = new[new]
        if (new == lab).all(): return lab[F[:, 0]]
        lab = new

def keep(ST, door, fire=True, gate=True):
    """mask over the page's static triangles: everything but its own braziers and gate"""
    P = ST['stat']['P'].reshape(-1, 3); C = ST['stat']['C'].reshape(-1, 4)[::3]; isl = islands(P); T = P.reshape(-1, 3, 3)
    n = isl.max() + 1; cnt = np.maximum(np.bincount(isl, minlength=n), 1)
    cen = np.stack([np.bincount(isl, T[:, :, k].mean(1), n) for k in range(3)], 1) / cnt[:, None]; drop = np.zeros(n, bool)
    for x, _, z, _ in ST['fire'] if fire else ():
        far = np.zeros(n); np.maximum.at(far, isl, np.hypot(T[:, :, 0] - x, T[:, :, 2] - z).max(1)); drop |= (cnt > 0) & (far > 0) & (far < 1.8)
    rock = np.zeros(n, bool); rock[isl[(np.abs(C[:, :3] - [.33, .34, .38]).max(1) < .02) | (np.abs(C[:, :3] - [.45, .78, .98]).max(1) < .02)]] = True
    if gate: drop |= (np.abs(cen[:, 0] - door[0]) < 10) & (np.abs(cen[:, 2] - door[1]) < 2.4) & (cen[:, 1] < 20) & (cen[:, 1] > 0) & ~rock
    return ~drop[isl]

def open_cliff(V, door):
    """the page lets the cliff run in front of the gate's foot. Slide it back so the arch stands clear. V is y up."""
    s = lambda a, b, x: (lambda u: u * u * (3 - 2 * u))(np.clip((x - a) / (b - a), 0, 1))
    V = V.copy(); side = 1 - s(9.8, 12.6, np.abs(V[:, 0] - door[0])); z = V[:, 2] - door[1]
    V[:, 2] -= 3.4 * side * (1 - s(3.4, 9.5, z)) * s(-9.0, -2.0, z); return V

class Set:
    def __init__(self, folder, mesh, add, mats, sc):
        self.d, self.mesh, self.add, self.mats, self.cache = folder, mesh, add, mats, {}
    def get(self, name, mat, col):
        if name not in self.cache:
            V, F = stl(os.path.join(self.d, name + '.stl')); m = self.mesh(name, V, F, [self.mats[mat]], None, True, {'Col': ('POINT', 'FLOAT_COLOR', np.tile([*col, 1.0], (len(V), 1)))})
            m.set_sharp_from_angle(angle=.6); self.cache[name] = m
        return self.cache[name]
    def put(self, name, mat, col, M, snow=0.0):
        o = self.add(name, self.get(name, mat, col)); o.matrix_world = M; o['snow'] = snow; o['heat'] = 0.0; o['build'] = 0.0; return o

STONE_, DARK, IRON, LAVA, RUNE = (.50, .51, .55), (.20, .185, .19), (.085, .08, .082), (1.0, .34, .05), (.22, .75, 1.0)
def braziers(S, ST):
    for i, (x, top, z, k) in enumerate(ST['fire']):
        k = int(k); M = Matrix.Translation((x, -z, top - 1.4 - 2.3 - .85 * k)) @ Matrix.Rotation(i * 2.39996, 4, 'Z')
        S.put(f'brazier{k}_stone', 'stone', DARK, M, .55); S.put(f'brazier{k}_iron', 'iron', IRON, M); S.put(f'brazier{k}_glow', 'lava', LAVA, M)
def gate(S, door):
    M = Matrix.Translation((door[0], -door[1], 0)); S.put('gate_stone', 'stone', STONE_, M, .8); S.put('gate_glow', 'rune', RUNE, M); S.put('gate_ice', 'ice', (.4, .95, 1.0), M)

def rigid(A, B):
    """the turn and move that takes points A to B"""
    a, b = A.mean(0), B.mean(0); U, _, Vt = np.linalg.svd((A - a).T @ (B - b)); D = np.diag([1, 1, np.sign(np.linalg.det(Vt.T @ U.T))]); R = Vt.T @ D @ U.T
    M = np.eye(4); M[:3, :3] = R; M[:3, 3] = b - R @ a; return M
class IceTower:
    def __init__(self, S, q, i, zup):
        k = self.k = q['tier']; self.R, self.K, self.O, self.y = zup(q['R']).astype('f8'), np.round(q['K']).astype(int), {}, q['y']
        self.M = Matrix.Translation((q['x'], -q['z'], q['y'])) @ Matrix.Rotation(i * 1.7, 4, 'Z')
        for p in range(10):
            if os.path.exists(os.path.join(S.d, f'ice{k}_p{p}.stl')) and (self.K == p).any(): self.O[p] = S.put(f'ice{k}_p{p}', 'stone' if p < 5 else 'ice', STONE_ if p < 5 else (.5, .8, .97), self.M, .8)
        m = self.K == 10; n = int(m.sum()); me = S.mesh(f'IceSpark{i}', self.R[m], np.arange(n), [S.mats['rune']], None, False); o = self.O[10] = S.add(f'IceSpark{i}', me); o['heat'] = o['build'] = o['snow'] = 0.0   # the spark that floats over it
        self.key = None
    def pose(self, d, i, zup):
        for o in self.O.values(): o.hide_render = d is None
        if d is None: return
        b = float(d['build']); P, Q = zup(d['P']).astype('f8'), zup(d['Q']).astype('f8'); whole = b >= 1 and np.abs(Q - self.R).max() < 2e-3; key = (round(b, 5), round(float(d['heat']), 4), whole)
        if whole and key == self.key: return
        self.key = key
        for p, o in self.O.items():
            o['heat'] = float(d['heat']); o['build'] = 1 - b if b < 1 else 0.0; o.animation_data_clear()
            M = Matrix() if p == 10 else self.M
            if whole: o.matrix_world = M
            elif b < 1: h = max(b, .002); o.matrix_world = Matrix.Translation((0, 0, self.y * (1 - h))) @ Matrix.Diagonal((1, 1, h, 1)) @ M
            else:
                m = self.K == p; o.rotation_mode = 'QUATERNION'; q0 = None
                for X, f in ((P, i - .25), (Q, i + .25)):
                    o.matrix_world = Matrix(rigid(self.R[m], X[m])) @ M; q = o.rotation_quaternion.copy()
                    if q0 and q.dot(q0) < 0: q.negate(); o.rotation_quaternion = q
                    q0 = q; o.keyframe_insert('location', frame=f); o.keyframe_insert('rotation_quaternion', frame=f)
                for c in o.animation_data.action.fcurves:
                    for kp in c.keyframe_points: kp.interpolation = 'LINEAR'
