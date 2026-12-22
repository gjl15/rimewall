import json, struct, numpy as np
T = {'f4': np.float32, 'i2': np.int16, 'u4': np.uint32, 'u2': np.uint16, 'u1': np.uint8}
def load(f):
    raw = open(f, 'rb').read(); n = struct.unpack('<I', raw[:4])[0]; J = json.loads(raw[4:4 + n]); base = 4 + n
    def walk(v):
        if isinstance(v, dict):
            if set(v) == {'o', 'n', 't'}: return np.frombuffer(raw, T[v['t']], v['n'], base + v['o'])
            return {k: walk(x) for k, x in v.items()}
        return [walk(x) for x in v] if isinstance(v, list) else v
    return walk(J)
def weld(P, extra=None, q=1e-4):
    K = np.round(P / q).astype('i8'); K = K if extra is None else np.concatenate([K, np.round(extra).astype('i8').reshape(len(P), -1)], 1)
    _, first, inv = np.unique(K, axis=0, return_index=True, return_inverse=True); return first, inv.ravel()
DCODE = {0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 4, 6: 3}
def topology(ST):
    out = {}; e = ST['cfg']['elder']; R0 = e['rest'].reshape(-1, 3); F = e['idx'].astype('i4').reshape(-1, 3); first, inv = weld(R0, e['attr'].reshape(-1, 4)[:, 0], 2e-4); f = inv[F]; ok = (f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])   # one topology for the whole cast, so one atlas
    ka = e['attr'].reshape(-1, 4)[first].astype('f8'); zn = ka[:, 1] / 255; sk = ka[:, 0] == 0; q = R0[first]; zn = np.where(sk & (np.abs(q[:, 0]) < .75) & (q[:, 1] < -.95) & (q[:, 2] > .5) & (q[:, 2] < 12), np.maximum(zn, .92), zn); E = np.concatenate([f[ok][:, [0, 1]], f[ok][:, [1, 2]], f[ok][:, [2, 0]]]); E = E[sk[E[:, 0]] & sk[E[:, 1]]]; s = zn.copy(); deg = np.maximum(np.bincount(E.ravel(), minlength=len(s)), 1)
    for _ in range(14): s = .3 * s + .7 * (np.bincount(E[:, 0], s[E[:, 1]], len(s)) + np.bincount(E[:, 1], s[E[:, 0]], len(s))) / deg
    zn = np.where(sk & (s - zn > .16) & (s > .5), s, zn) * .5 + np.where(sk, s, zn) * .5      # stray islands of back colour on the belly
    for name, c in ST['cfg'].items():
        R = c['rest'].reshape(-1, 3); at = c['attr'].reshape(-1, 4); uv = c['uv'].reshape(-1, 2)
        out[name] = dict(first=first, F=f[ok], rest=R[first], mi=np.array([DCODE[int(x)] for x in at[F[ok][:, 0], 0]]), kind=np.stack([zn, at[first, 2] / 255, at[first, 0] / 6], 1).astype('f4'), uv=np.concatenate([uv, np.zeros((len(uv), 1), 'f4')], 1)[F[ok].ravel()], c8=c['c8'])
    return out
