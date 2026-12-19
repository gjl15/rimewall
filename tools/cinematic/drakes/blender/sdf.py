"""Signed distance sculpting on a grid, and a vectorised surface-nets mesher.

The body of the dragon is a smooth union of swept sections, ellipsoids and tapered capsules, carved with
smooth subtractions, then polygonised. Only numpy is needed.
"""
import numpy as np


def smin(a, b, k):
    if k <= 0:
        return np.minimum(a, b)
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0.0, 1.0)
    return b + (a - b) * h - k * h * (1.0 - h)


def smax(a, b, k):
    return -smin(-a, -b, k)


def ell(p, c, r, R=None):
    """Approximate ellipsoid distance (iq). p: (...,3)."""
    q = p - np.asarray(c, np.float32)
    if R is not None:
        q = q @ np.asarray(R, np.float32)
    r = np.asarray(r, np.float32)
    k0 = np.sqrt(np.sum((q / r) ** 2, axis=-1))
    k1 = np.sqrt(np.sum((q / (r * r)) ** 2, axis=-1))
    return k0 * (k0 - 1.0) / np.maximum(k1, 1e-6)


def tcap(p, a, b, ra, rb, sq=(1.0, 1.0), up=(0, 1, 0)):
    """Tapered capsule from a to b with radius ra..rb; sq squashes the section (side, up)."""
    a = np.asarray(a, np.float32); b = np.asarray(b, np.float32)
    ab = b - a; L = np.linalg.norm(ab); ax = ab / L
    upv = np.asarray(up, np.float32); side = np.cross(ax, upv); side /= np.linalg.norm(side); upv = np.cross(side, ax)
    q = p - a
    t = np.clip((q @ ax) / L, 0.0, 1.0)
    r = ra + (rb - ra) * t
    c = q - (t * L)[..., None] * ax
    x = c @ side; y = c @ upv; z = q @ ax - t * L
    d = np.sqrt((x / sq[0]) ** 2 + (y / sq[1]) ** 2 + z ** 2) - r
    return d * min(sq)


def rotm(ax, ang):
    ax = np.asarray(ax, np.float64); ax = ax / np.linalg.norm(ax)
    c, s = np.cos(ang), np.sin(ang); x, y, z = ax
    return np.array([[c + x * x * (1 - c), x * y * (1 - c) - z * s, x * z * (1 - c) + y * s],
                     [y * x * (1 - c) + z * s, c + y * y * (1 - c), y * z * (1 - c) - x * s],
                     [z * x * (1 - c) - y * s, z * y * (1 - c) + x * s, c + z * z * (1 - c)]], np.float32)


class Grid:
    def __init__(self, lo, hi, h):
        self.lo = np.asarray(lo, np.float32); self.h = float(h)
        self.n = np.ceil((np.asarray(hi) - self.lo) / h).astype(int) + 1
        self.D = np.full(tuple(self.n), 1e3, np.float32)
        self.ax = [self.lo[i] + np.arange(self.n[i], dtype=np.float32) * h for i in range(3)]

    def box(self, lo, hi):
        i0 = np.clip(np.floor((np.asarray(lo) - self.lo) / self.h).astype(int), 0, self.n - 1)
        i1 = np.clip(np.ceil((np.asarray(hi) - self.lo) / self.h).astype(int) + 1, 1, self.n)
        return tuple(slice(i0[i], i1[i]) for i in range(3))

    def pts(self, sl):
        X, Y, Z = np.meshgrid(self.ax[0][sl[0]], self.ax[1][sl[1]], self.ax[2][sl[2]], indexing='ij')
        return np.stack([X, Y, Z], -1)

    def add(self, f, lo, hi, k=0.0, op='union'):
        """Apply a primitive f(points)->dist inside the box lo..hi (grown by the blend radius)."""
        pad = k * 2 + 2 * self.h
        sl = self.box(np.asarray(lo) - pad, np.asarray(hi) + pad)
        if any(s.stop <= s.start for s in sl):
            return
        P = self.pts(sl); d = f(P).astype(np.float32)
        if op == 'union':
            self.D[sl] = smin(self.D[sl], d, k)
        elif op == 'sub':
            self.D[sl] = smax(self.D[sl], -d, k)
        elif op == 'inter':
            self.D[sl] = smax(self.D[sl], d, k)


def surface_nets(D, lo, h):
    """Vertices at the mean of edge crossings in each sign-changing cell; one quad per crossing edge."""
    nx, ny, nz = D.shape
    shp = (nx - 1, ny - 1, nz - 1); NC = shp[0] * shp[1] * shp[2]
    acc = [np.zeros(NC, np.float64) for _ in range(3)]
    cnt = np.zeros(NC, np.float64)
    quads = []
    for axis in range(3):
        s0 = [slice(None)] * 3; s1 = [slice(None)] * 3
        s0[axis] = slice(0, -1); s1[axis] = slice(1, None)
        a = D[tuple(s0)]; b = D[tuple(s1)]
        cross = (a < 0) != (b < 0)
        idx = np.argwhere(cross)
        if len(idx) == 0:
            continue
        av = a[cross]; bv = b[cross]
        t = av / (av - bv)
        pt = idx.astype(np.float64); pt[:, axis] += t
        o = [ax for ax in range(3) if ax != axis]
        cells = []
        for d1 in (0, 1):
            for d2 in (0, 1):
                c = idx.copy(); c[:, o[0]] -= d1; c[:, o[1]] -= d2
                cells.append(c)
        oks = [np.all((c >= 0) & (c < np.array(shp)), axis=1) for c in cells]
        for c, ok in zip(cells, oks):
            flat = np.ravel_multi_index(c[ok].T, shp)
            cnt += np.bincount(flat, minlength=NC)
            for j in range(3):
                acc[j] += np.bincount(flat, weights=pt[ok, j], minlength=NC)
        ok = np.all(oks, axis=0)
        q = np.stack([np.ravel_multi_index(c[ok].T, shp) for c in (cells[0], cells[2], cells[3], cells[1])], 1)
        flip = (av < 0)[ok]
        q[flip] = q[flip][:, ::-1]
        quads.append(q)
    quads = np.concatenate(quads, 0)
    used = np.unique(quads)
    remap = -np.ones(NC, np.int64); remap[used] = np.arange(len(used))
    accf = np.stack([acc[j][used] for j in range(3)], 1); cf = cnt[used]
    V = lo + (accf / cf[:, None]) * h
    return V.astype(np.float32), remap[quads]
