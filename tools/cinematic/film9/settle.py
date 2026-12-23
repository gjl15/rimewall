"""Film v9: take the single-frame snaps out of the dragons.
The page switches some poses between one instant and the next (a new thing to look at, a hit, the ground). On screen that
is a jerk, and the motion blur smears it. Here the new pose starts exactly where the old one left off and settles over a
few frames: the snap is split into a turn and move (slerped away) and what is left (faded away).
  python settle.py <datadir> <newdir>      writes the changed frames, and jaw.json: how far his snout moved, for the fire"""
import sys, os, json, struct, numpy as np
SRC, DST = sys.argv[1:3]; os.makedirs(DST, exist_ok=True)
# frame of the snap (.5: it falls between this frame and the next), who, frames to settle, and the last frame of its shot
SNAPS = [(597, 'siege', 11, 0), (606, 'e1', 8, 0), (649.5, 'e1', 10, 0), (654, 'siege', 11, 0), (687, 'siege', 11, 0), (690, 'e3', 8, 0), (696, 'e2', 10, 0), (696, 'siege', 11, 0), (729, 'e3', 10, 0), (729, 'e4', 8, 0), (769, 'e4', 10, 0), (777, 'siege', 11, 0), (780, 'siege', 11, 0),
         (792, 'mother', 8, 0), (792, 'w0', 7, 0), (792, 'w1', 7, 0), (792, 'w2', 7, 0), (792, 'w3', 7, 0), (834, 'mother', 11, 0), (1071, 'siege', 11, 0), (1101, 'siege', 11, 1169), (1180.5, 'siege', 6, 0), (1257, 'siege', 6, 0), (1297, 'siege', 11, 0), (1331, 'siege', 11, 1331), (1338, 'siege', 11, 0)]
H = .25                                      # the two samples of a frame sit a quarter frame either side of it
BUF = {}
def frame(i):
    if i not in BUF:
        f = os.path.join(SRC, f'{i:05d}.bin'); raw = bytearray(open(f, 'rb').read()); n = struct.unpack('<I', raw[:4])[0]; BUF[i] = (raw, json.loads(raw[4:4 + n]), 4 + n)
    return BUF[i]
def pose(i, who, k):
    raw, J, b = frame(i); d = [x for x in J['D'] if x['id'] == who]
    return np.frombuffer(raw, np.float32, d[0][k]['n'], b + d[0][k]['o']).reshape(-1, 3) if d else None
def rigid(A, B):
    a, b = A.mean(0), B.mean(0); U, _, Vt = np.linalg.svd((A - a).T @ (B - b)); D = np.diag([1, 1, np.sign(np.linalg.det(Vt.T @ U.T))]); return Vt.T @ D @ U.T, a, b
def part(R, s):                              # the same turn, only s of it
    c = np.clip((np.trace(R) - 1) / 2, -1, 1); th = np.arccos(c)
    if th < 1e-5: return np.eye(3)
    w, V = np.linalg.eig(R); ax = np.real(V[:, np.argmin(np.abs(w - 1))]); ax /= np.linalg.norm(ax); K = np.array([[0, -ax[2], ax[1]], [ax[2], 0, -ax[0]], [-ax[1], ax[0], 0]])
    rot = lambda t: np.eye(3) + np.sin(t) * K + (1 - np.cos(t)) * K @ K
    return rot(th * s) if np.abs(rot(th) - R).max() < np.abs(rot(-th) - R).max() else rot(-th * s)
JAW = {}; touched = set()
HAVE = lambda i: os.path.exists(os.path.join(SRC, f'{int(i):05d}.bin'))      # an export may hold only some of the shots
for i0, who, n, last in SNAPS:
    if not (HAVE(i0 - 1) and HAVE(i0) and HAVE(i0 + .5)) or pose(int(i0), who, 'P') is None: continue
    gap = i0 % 1 > 0; i0 = int(i0); t0 = i0 + 1 - H if gap else i0 + H
    old, new = pose(i0, who, 'Q' if gap else 'P').astype('f8'), pose(i0 + gap, who, 'P' if gap else 'Q').astype('f8').copy(); before = pose(i0 - 1, who, 'Q'), pose(i0 - 1, who, 'P')
    old = old + (before[0].astype('f8') - before[1]).mean(0) if before[0] is not None else old          # where the old motion would have had it
    R, a, b = rigid(new, old); res = (old - b) @ R - (new - a)                                              # new pose -> old pose, in the new pose's frame
    ang = np.degrees(np.arccos(np.clip((np.trace(R) - 1) / 2, -1, 1))); tip = int(np.argmax(np.linalg.norm(old - new, axis=1)))
    print(i0, who, f'turn {ang:.1f} deg, move {np.linalg.norm(b - a):.2f}, most any point moves {np.linalg.norm(old - new, axis=1).max():.1f}')
    for i in range(i0, i0 + n + 1):
        if (last and i > last) or not HAVE(i): break
        for k, off in (('P', -H), ('Q', H)):
            if i + off < t0 - 1e-6: continue
            X = pose(i, who, k)
            if X is None: continue
            u = np.clip((i + off - t0) / n, 0, 1); s = 1 - u * u * u * (u * (6 * u - 15) + 10); c = X.astype('f8').mean(0)
            Y = (X - c + res * s) @ part(R, s).T + c + (b - a) * s; X[:] = Y.astype('f4'); touched.add(i)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from topo import load
TIP = int(np.argmax(load(os.path.join(SRC, 'static.bin'))['cfg']['siege']['rest'].reshape(-1, 3)[:, 2]))
for i in sorted(touched):
    if pose(i, 'siege', 'P') is None: continue
    now = (pose(i, 'siege', 'P')[TIP].astype('f8') + pose(i, 'siege', 'Q')[TIP]) / 2; keep = BUF.pop(i); was = (pose(i, 'siege', 'P')[TIP].astype('f8') + pose(i, 'siege', 'Q')[TIP]) / 2; BUF[i] = keep
    if np.abs(now - was).max() > .01: JAW[i] = [round(float(v), 3) for v in now - was]
json.dump(JAW, open(os.path.join(DST, 'jaw.json'), 'w'))
for i in sorted(touched):
    raw, J, b = frame(i); f = os.path.join(DST, f'{i:05d}.bin'); open(f + '.part', 'wb').write(raw); os.replace(f + '.part', f)
print(len(touched), 'frames:', ','.join(map(str, sorted(touched))))
