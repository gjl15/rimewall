"""The Marauders, remodelled. The film animates each man as sixteen boxes and a round shield; every box is a frame
(centre and three half-axes), so each one carries a modelled part instead. Original design: a hunched, tusked brute
with a rust tabard, iron cap and pauldrons, a planked round shield and a spear with an ember tip."""
import numpy as np
SKIN, TAB, LEATH, IRON, WOOD, WOODD, RIM, EMB, TUSK, FUR = range(10)
#        base colour            rough metal emit
MATS = np.array([[.23,.20,.12,.62,0,0],[.40,.065,.03,.9,0,0],[.10,.062,.038,.7,0,0],[.30,.31,.33,.38,1,0],[.27,.165,.085,.75,0,0],[.13,.075,.04,.8,0,0],[.52,.47,.40,.34,1,0],[1.,.30,.05,.5,0,1],[.62,.55,.40,.4,0,0],[.13,.10,.075,.95,0,0]], 'f4')

def lathe(prof, n=12, ex=1.0, ez=1.0, off=None):           # rings up y: [(y, r)], elliptical
    a = np.arange(n) / n * 2 * np.pi; V = []; F = []
    for k, (y, r) in enumerate(prof):
        dx, dz = (off[k] if off else (0, 0)); V += [(np.cos(t) * r * ex + dx, y, np.sin(t) * r * ez + dz) for t in a]
    for k in range(len(prof) - 1):
        for i in range(n): j = (i + 1) % n; p, q = k * n, (k + 1) * n; F += [(p+i, q+i, q+j), (p+i, q+j, p+j)]
    for k, rev in ((0, 0), (len(prof) - 1, 1)):
        c = len(V); V.append((off[k][0] if off else 0, prof[k][0], off[k][1] if off else 0)); F += [((c, k*n+(i+1)%n, k*n+i) if rev else (c, k*n+i, k*n+(i+1)%n)) for i in range(n)]
    return np.array(V, 'f4'), np.array(F, 'i4')
def ball(n=12, m=7): return lathe([(-np.cos(t), max(np.sin(t), .02)) for t in np.linspace(.12, np.pi - .12, m)], n)
def rbox(e=.35, n=16, m=9):                                 # a superellipsoid: a box that has been handled
    p = lambda v, k: np.sign(v) * np.abs(v) ** k
    V, F = lathe([(-np.cos(t), np.sin(t)) for t in np.linspace(.08, np.pi - .08, m)], n); a = np.arctan2(V[:, 2], V[:, 0]); r = np.hypot(V[:, 0], V[:, 2]); V[:, 0] = p(np.cos(a), e) * r ** e; V[:, 2] = p(np.sin(a), e) * r ** e; V[:, 1] = p(V[:, 1], e); return V, F
def tf(g, s=(1,1,1), t=(0,0,0)): return g[0] * np.array(s, 'f4') + np.array(t, 'f4'), g[1]
def join(*gs):
    V, F, M, o = [], [], [], 0
    for (v, f), m in gs: V.append(v); F.append(f + o); M.append(np.full(len(f), m, 'i4')); o += len(v)
    return np.concatenate(V).astype('f4'), np.concatenate(F), np.concatenate(M)

leg = join((lathe([(-1,.62),(-.75,.72),(-.35,1.0),(-.12,.85),(.05,1.08),(.45,1.35),(.85,1.4),(1.05,.9)], 10, 1, 1.05), LEATH), (lathe([(-.98,.8),(-.55,.92),(-.3,1.12),(-.22,1.0)], 10, 1.05, 1.1), IRON))
foot = join((tf(rbox(.55), (1.05, 1.0, 1.0)), LEATH), (tf(rbox(.5), (.8, .7, .35), (0, .25, .78)), IRON))
torso = join((lathe([(-1.15,.72),(-.8,.98),(-.35,1.05),(.15,1.12),(.6,1.18),(.95,.85),(1.12,.5)], 16, .98, 1.12, [(0,0),(0,.08),(0,.12),(0,.05),(0,-.08),(0,-.1),(0,.05)]), SKIN),
             (lathe([(-.98,1.04),(-.72,1.1),(-.66,1.02)], 16, 1.0, 1.15, [(0,.08)]*3), LEATH), (tf(ball(8, 5), (.17, .17, .12), (0, -.84, 1.36)), RIM),
             (lathe([(.62,1.0),(.78,1.3),(1.0,1.18),(1.12,.7)], 14, 1.0, 1.15, [(0,-.08),(0,-.1),(0,-.08),(0,0)]), FUR))
def cloth():
    n, m = 9, 7; V = []; F = []
    for j in range(m):
        for i in range(n): x = i / (n-1) * 2 - 1; y = 1 - j / (m-1) * 2; b = -.34 * (.5 + .5 * np.sin(i * 2.4 + 1)) * (j == m-1); V.append((x * (1 - .1 * (1 - y)), y * 1.05 + b, 1.6 + 1.6 * np.sin(x * 5.5 + j * .5) * (.4 + .3 * j / m)))
    for j in range(m-1):
        for i in range(n-1): a = j*n+i; F += [(a, a+n, a+n+1), (a, a+n+1, a+1)]
    return np.array(V, 'f4'), np.array(F, 'i4')
tabard = join((cloth(), TAB))
paul = join((lathe([(-1.1,1.0),(-.75,1.18),(-.1,1.12),(.7,.85),(1.4,.45),(1.7,.1)], 12, 1.05, 1.0), IRON), (lathe([(-1.15,1.06),(-.95,1.22),(-.8,1.12)], 12, 1.05, 1.0), RIM), (lathe([(1.3,.2),(3.1,.02)], 6), TUSK))
head = join((lathe([(-1.15,.55),(-.8,.92),(-.35,1.05),(.15,1.0),(.7,.95),(1.1,.5)], 14, 1.0, 1.05), SKIN), (tf(rbox(.6, 12, 6), (.8, .42, .5), (0, -.72, .72)), SKIN), (tf(rbox(.7, 10, 6), (.95, .2, .3), (0, .22, .95)), SKIN), (tf(ball(8, 5), (.22, .3, .25), (0, -.1, 1.15)), SKIN),
            (tf(lathe([(0,.12),(.35,.1),(.75,.015)], 6), (1, 1, 1), (.42, -.62, 1.12)), TUSK), (tf(lathe([(0,.12),(.35,.1),(.75,.015)], 6), (1, 1, 1), (-.42, -.62, 1.12)), TUSK),
            (tf(ball(6, 4), (.1, .08, .06), (.38, .02, 1.05)), EMB), (tf(ball(6, 4), (.1, .08, .06), (-.38, .02, 1.05)), EMB), (tf(ball(6, 4), (.5, .16, .3), (1.05, .1, -.1)), SKIN), (tf(ball(6, 4), (.5, .16, .3), (-1.05, .1, -.1)), SKIN))
cap = join((lathe([(-1.0,1.06),(-.2,1.1),(.7,.98),(1.6,.7),(2.2,.3),(2.35,.05)], 14), IRON), (lathe([(-1.35,1.12),(-1.2,1.24),(-.7,1.22),(-.55,1.08)], 14), RIM))
crest = join((tf(rbox(.8, 10, 6), (1.0, 1.3, 1.0)), RIM)); nasal = join((tf(rbox(.5, 8, 5)), IRON))
arm = join((lathe([(-1.15,.7),(-.95,1.0),(-.7,.85),(-.3,1.0),(.0,.86),(.4,1.25),(.8,1.35),(1.08,.8)], 10), SKIN), (lathe([(-.85,.98),(-.75,1.12),(-.2,1.18),(-.12,1.05)], 10), LEATH), (tf(ball(8, 5), (1.15, .28, 1.2), (0, -1.12, 0)), SKIN))
shaft = join((lathe([(-1,1.0),(1,.9)], 8), WOOD), (lathe([(.86,1.5),(.9,1.9),(1.0,1.6)], 8), IRON), (lathe([(-.1,1.35),(.12,1.35)], 8), LEATH))
tip = join((lathe([(-1.2,.35),(-.75,1.05),(-.1,.72),(1.5,.02)], 4, 1.35, 1.2), EMB))
PARTS = [leg, foot, leg, foot, torso, tabard, paul, paul, head, cap, crest, nasal, arm, shaft, tip, arm]
def _shield():
    n = 24; V = [(0, 0, .16)]; F = []; M = []
    for r, z in ((.5, .12), (.93, .02), (.93, .0)):
        V += [(np.cos(i/n*2*np.pi) * r, np.sin(i/n*2*np.pi) * r, z) for i in range(n)]
    for i in range(n): j = (i+1) % n; F += [(0, 1+i, 1+j)]; M += [WOOD if (i // 3) % 2 else WOODD]
    for k in (0, 1):
        for i in range(n): j = (i+1) % n; a, b = 1+k*n, 1+(k+1)*n; F += [(a+i, b+i, b+j), (a+i, b+j, a+j)]; M += [WOOD if (i // 3) % 2 else WOODD] * 2
    face = (np.array(V, 'f4'), np.array(F, 'i4'))
    t = np.linspace(0, 2*np.pi, n, endpoint=False); u = np.linspace(0, 2*np.pi, 6, endpoint=False); RV = np.array([[(np.cos(a) * (.97 + .055 * np.cos(b))), np.sin(a) * (.97 + .055 * np.cos(b)), .02 + .055 * np.sin(b)] for a in t for b in u], 'f4')
    RF = np.array([f for i in range(n) for k in range(6) for f in ((i*6+k, ((i+1)%n)*6+k, ((i+1)%n)*6+(k+1)%6), (i*6+k, ((i+1)%n)*6+(k+1)%6, i*6+(k+1)%6))], 'i4')
    boss = lathe([(0,.27),(.1,.24),(.22,.1),(.25,.01)], 12); boss = (boss[0][:, [0, 2, 1]] + np.array([0, 0, .08], 'f4'), boss[1][:, ::-1])
    v, f, m = join(((RV, RF), RIM), (boss, IRON)); o = len(face[0]); return np.concatenate([face[0], v]), np.concatenate([face[1], f + o]), np.concatenate([np.array(M, 'i4'), m])
SHIELD = _shield()
NV = 16 * 36 + 48
_off = np.cumsum([0] + [len(p[0]) for p in PARTS] + [len(SHIELD[0])])
FACES = np.concatenate([p[1] + _off[i] for i, p in enumerate(PARTS + [SHIELD])]); FMAT = np.concatenate([p[2] for p in PARTS + [SHIELD]]); VPER = int(_off[-1])
LOC = np.concatenate([p[0] * (.5, .8, .5) + (i * .7, i * .37, 0) for i, p in enumerate(PARTS + [SHIELD])]).astype('f4'); LOC = np.stack([LOC[:, 0] + LOC[:, 2], LOC[:, 1], LOC[:, 2]], 1)

def build(P):
    """film vertices (n*3) -> (men, VPER, 3) world positions"""
    P = P.reshape(-1, 3); n = len(P) // NV; Q = P[:n * NV].reshape(n, NV, 3); out = np.zeros((n, VPER, 3), 'f4')
    B = Q[:, :576].reshape(n, 16, 36, 3); o = (B.min(2) + B.max(2)) * 0 + B.mean(2)          # every corner appears equally on both sides
    v0, a1, a2, b1, b2 = B[:, :, 0], B[:, :, 1], B[:, :, 2], B[:, :, 4], B[:, :, 5]
    same = np.minimum(np.linalg.norm(a1 - b1, axis=-1), np.linalg.norm(a1 - b2, axis=-1)) < np.minimum(np.linalg.norm(a2 - b1, axis=-1), np.linalg.norm(a2 - b2, axis=-1)); s = same[..., None]
    q2 = np.where(s, a1, a2); q1 = np.where(s, a2, a1); s3 = (np.linalg.norm(b1 - q2, axis=-1) < np.linalg.norm(b2 - q2, axis=-1))[..., None]; q3 = np.where(s3, b2, b1)
    ax, ay = (q1 - v0) / 2, (q3 - v0) / 2; o = (B.max(2) + B.min(2)) / 2 if False else o; az = (v0 + q2) / 2 - o
    for i, (V, F, M) in enumerate(PARTS):
        out[:, _off[i]:_off[i+1]] = o[:, i, None] + V[None, :, 0:1] * ax[:, i, None] + V[None, :, 1:2] * ay[:, i, None] + V[None, :, 2:3] * az[:, i, None]
    T = Q[:, 576:].reshape(n, 8, 6, 3); c = T[:, :, 0].mean(1); rim = np.concatenate([T[:, :, 1], T[:, :, 2]], 1); far = rim - c[:, None]
    r = np.linalg.norm(far, axis=-1).max(1)[:, None]; up = np.tile(np.array([0, 1, 0], 'f4'), (n, 1)); body = o[:, 4] - c; e = far[np.arange(n), np.abs(far[:, :, 1]).argmin(1)]; rx = e / np.maximum(np.linalg.norm(e, axis=-1, keepdims=True), 1e-6)
    nz = np.cross(rx, up); nz *= np.sign((nz * -body).sum(-1, keepdims=True)); V = SHIELD[0]
    out[:, _off[16]:] = c[:, None] + (V[None, :, 0:1] * rx[:, None] + V[None, :, 1:2] * up[:, None] + V[None, :, 2:3] * nz[:, None]) * r[:, None] * .98
    return out
