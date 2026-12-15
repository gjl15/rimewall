# Decode Nano Banana "parallax maps" into what a renderer uses.
#   depth:   the rainbow metric depth (black 0 m ... white infinity) -> 16-bit heightmap PNG (white = highest)
#   normals: the camera-space map with R = (1 - nx)/2 -> a standard OpenGL tangent-space normal map
# Reads and writes PNGs through ffmpeg, so it needs nothing but numpy.
# usage: python3 decode_maps.py depth   in.png out_height16.png
#        python3 decode_maps.py normals in.png out_normal.png
#        python3 decode_maps.py selftest
import sys, subprocess, numpy as np

def read_png(path):
    w, h = map(int, subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', path]).decode().strip().split(','))
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', path, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'])
    return np.frombuffer(raw, np.uint8).reshape(h, w, 3).astype(np.float32)
def write_png(path, arr, fmt):
    h, w = arr.shape[:2]
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', fmt, '-s', f'{w}x{h}', '-i', '-', path], input=arr.tobytes(), check=True)

# the prompt's colour stops, metres
STOPS = [((0, 0, 0), 0.0), ((139, 0, 0), 0.38), ((255, 0, 0), 0.80), ((255, 165, 0), 1.28), ((255, 255, 0), 1.83), ((154, 205, 50), 2.47),
         ((0, 200, 0), 3.23), ((127, 255, 212), 4.14), ((0, 255, 255), 5.28), ((135, 206, 235), 6.73), ((0, 0, 255), 8.71), ((143, 0, 255), 11.6),
         ((255, 0, 255), 16.5), ((255, 105, 180), 27.4), ((255, 209, 220), 50.0), ((255, 255, 255), 80.0)]
def ramp_samples(n=4000):
    cols, ms = [], []
    for (c0, m0), (c1, m1) in zip(STOPS, STOPS[1:]):
        for k in range(n // len(STOPS)):
            u = k / (n // len(STOPS)); cols.append([c0[i] + (c1[i] - c0[i]) * u for i in range(3)]); ms.append(m0 + (m1 - m0) * u)
    cols.append(STOPS[-1][0]); ms.append(STOPS[-1][1]); return np.array(cols, np.float32), np.array(ms, np.float32)
def rgb_to_metres(img):
    # exact: project every pixel onto each segment of the rainbow path and keep the nearest, so there is no banding
    C = np.array([c for c, _ in STOPS], np.float32); M = np.array([m for _, m in STOPS], np.float32)
    h, w, _ = img.shape; out = np.empty((h, w), np.float32)
    for y0 in range(0, h, 256):
        px = img[y0:y0+256].reshape(-1, 3); best = np.full(len(px), 1e18, np.float32); val = np.zeros(len(px), np.float32)
        for i in range(len(C) - 1):
            a, d = C[i], C[i+1] - C[i]; L2 = float((d * d).sum()) or 1.0
            t = np.clip(((px - a) * d).sum(1) / L2, 0, 1); q = a + t[:, None] * d; e = ((px - q) ** 2).sum(1)
            m = e < best; best[m] = e[m]; val[m] = (M[i] + (M[i+1] - M[i]) * t)[m]
        out[y0:y0+256] = val.reshape(-1, w)
    return out
def blur(a, r=1):
    for ax in (0, 1):
        a = sum(np.roll(a, k, ax) for k in range(-r, r + 1)) / (2 * r + 1)
    return a
def depth_to_height(img):
    m = rgb_to_metres(img); m = blur(m, 2)
    lo, hi = np.percentile(m, 0.5), np.percentile(m, 99.5)
    h = np.clip((hi - m) / max(hi - lo, 1e-6), 0, 1)          # near the camera = high
    return h
def normals_to_gl(img):
    nx = 1 - 2 * img[..., 0] / 255; ny = 2 * img[..., 1] / 255 - 1; nz = np.clip(2 * img[..., 2] / 255 - 1, 0.05, 1)
    l = np.sqrt(nx * nx + ny * ny + nz * nz); n = np.stack([nx / l, ny / l, nz / l], -1)
    return np.clip(np.rint((n * 0.5 + 0.5) * 255), 0, 255).astype(np.uint8)

if __name__ == '__main__':
    mode = sys.argv[1]
    if mode == 'depth':
        h = depth_to_height(read_png(sys.argv[2])); write_png(sys.argv[3], (h * 65535).astype('<u2'), 'gray16le'); print('height', h.shape, 'mean', float(h.mean()))
    elif mode == 'normals':
        write_png(sys.argv[3], normals_to_gl(read_png(sys.argv[2])), 'rgb24'); print('normals ok')
    elif mode == 'selftest':   # encode a known surface into the rainbow, decode it, compare
        y, x = np.mgrid[0:256, 0:256] / 256; true_m = 0.6 + 1.2 * (0.5 + 0.5 * np.sin(x * 12) * np.cos(y * 9))
        cols, ms = ramp_samples(); idx = np.searchsorted(ms, true_m.ravel()); enc = cols[np.clip(idx, 0, len(cols) - 1)].reshape(256, 256, 3)
        dec = rgb_to_metres(np.rint(enc)); err = np.abs(dec - true_m)
        print('round-trip metres: mean err %.4f, max err %.4f over range %.2f-%.2f' % (err.mean(), err.max(), true_m.min(), true_m.max()))
