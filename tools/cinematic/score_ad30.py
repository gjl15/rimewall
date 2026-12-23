# The soundtrack of the 30-second night ad: recorded CC0 music (music/, credits in SOUND_CREDITS.md) and the film's CC0 effects,
# placed on the ad's own cut. The gameplay ending brings its own sound.   python score_ad30.py ad30.wav
import json, os, subprocess, sys, wave, numpy as np
SR = 48000; HERE = os.path.dirname(os.path.abspath(__file__)); OUT = sys.argv[1] if len(sys.argv) > 1 else 'ad30.wav'
# name, first film second, frames; the eye is a plate with no film time
CUT = [('gate', .4, 60), ('march', 4.6, 51), ('maze', 6.5, 45), ('sea', 9.0, 60), ('shatter', 19.6, 45), ('fall', 25.4, 84), ('eye', None, 45), ('roar', 33.6, 63), ('burn', 39.1, 90)]
AT = {}; f = 0
for n, a, k in CUT: AT[n] = (f / 30, a); f += k
END = f / 30; N = int((END + .6) * SR); rng = np.random.default_rng(5)
def T(shot, film): return AT[shot][0] + film - AT[shot][1]
BUS = {k: np.zeros((N, 2)) for k in ('music', 'sfx')}
def load(p):
    x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, '<f4').reshape(-1, 2).astype('f8'); return x / (np.abs(x).max() + 1e-9)
LIB = {}
for r in json.load(open(os.path.join(HERE, 'sfx/credits.json'))): LIB.setdefault(r['cat'], []).append(os.path.join(HERE, 'sfx', r['file']))
def fx(cat, k=0):
    x = load(LIB[cat][k % len(LIB[cat])]); i = np.argmax(np.abs(x).max(1) > .02); return x[max(0, i - 200):]
def mus(n): return load(os.path.join(HERE, 'music', n + '.ogg'))
def pitch(x, r): n = int(len(x) / r); q = np.linspace(0, len(x) - 1, n); return np.stack([np.interp(q, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1)
def cut(x, a, sec, fi=.01, fo=.2):
    x = x[int(a * SR):int((a + sec) * SR)].copy(); t = np.arange(len(x)) / SR; return x * (np.clip(t / fi, 0, 1) * np.clip((len(x) / SR - t) / fo, 0, 1))[:, None]
def loop(x, sec): return cut(np.concatenate([x] * int(np.ceil(sec * SR / len(x)) + 1)), 0, sec, .1, .3)
def db(v): return 10 ** (v / 20)
def rms(x): return np.sqrt((x ** 2).mean()) + 1e-9
def put(x, t, lev, bus='sfx', pan=0.0, norm=False):      # lev in dB: of the peak, or of the rms when norm is set (beds)
    x = x * db(lev) / (rms(x) if norm else np.abs(x).max() + 1e-9) * np.array([np.sqrt(1 - max(0, pan)), np.sqrt(1 + min(0, pan))]); i = int(t * SR)
    if i < 0: x = x[-i:]; i = 0
    n = min(len(x), N - i); BUS[bus][i:i + n] += x[:n]
def filt(x, lo=None, hi=None):
    fr = np.fft.rfftfreq(len(x), 1 / SR); H = np.ones_like(fr)
    if hi: H /= np.sqrt(1 + (fr / hi) ** 4)
    if lo: H /= np.sqrt(1 + (lo / np.maximum(fr, 1e-3)) ** 4)
    return np.fft.irfft(np.fft.rfft(x, axis=0) * H[:, None], len(x), axis=0)
def sub(f0=95, f1=34, d=.5): t = np.arange(int(1.8 * SR)) / SR; s = np.sin(2 * np.pi * np.cumsum(f1 + (f0 - f1) * np.exp(-t / .07)) / SR) * np.exp(-t / d); return np.stack([s, s], 1)

# ---- the music: a hit on every cut, drums that build, then strings alone, then everything
death, crash, roar, fire, brk = T('fall', 26.4), T('fall', 27.81), T('roar', 34.7), T('burn', 39.35), T('burn', 41.9)
taiko, war, strings = mus('taiko'), mus('wardrums'), mus('strings'); onset = np.abs(taiko[:, 0]) > .12; first = np.argmax(onset) / SR
warhit = cut(war, np.argmax(np.abs(war[:, 0]) > .2) / SR, 1.9, .002, 1.2)
for n, lev in (('gate', -7), ('march', -10), ('maze', -9), ('sea', -7), ('shatter', -8)): put(warhit, AT[n][0], lev, 'music'); put(sub(), AT[n][0], lev - 3, 'music')
put(cut(taiko, first, death - AT['march'][0], .02, .12), AT['march'][0], -23, 'music', norm=True)
put(cut(strings, 1.2, death + .3, .8, .5), 0, -27, 'music', norm=True)
put(cut(mus('riser'), 8.0 - 2.6, 2.6, .8, .02), death - 2.6, -13, 'music')
put(cut(strings, 7.0, AT['roar'][0] + .7 - death, .25, .9), death + .1, -20, 'music', norm=True)      # she falls: only the strings
for b in (.18, .90): put(sub(70, 40, .12), AT['eye'][0] + b, -9, 'music'); put(sub(70, 40, .12), AT['eye'][0] + b + .22, -13, 'music')
tim = mus('timpani'); pk = np.argmax(np.convolve(np.abs(tim[:, 0]), np.ones(4800) / 4800, 'same')) / SR; put(cut(tim, pk - 1.9, 2.1, 1.2, .2), roar - 1.9, -9, 'music')
put(cut(mus('braam'), 0, 3.4, .005, 1.6), roar, -8, 'music'); put(warhit, roar, -5, 'music')
put(cut(taiko, first + 18, END - roar, .01, .1), roar, -19, 'music', norm=True)
put(warhit, AT['burn'][0], -6, 'music'); put(sub(), AT['burn'][0], -8, 'music'); put(cut(mus('hit'), 0, 2, .002, 1), brk, -7, 'music'); put(sub(110, 28, .9), brk, -5, 'music')

# ---- the world
wind = loop(fx('wind'), END + .5); put(filt(wind, hi=3500), 0, -37, norm=True)
put(cut(fx('steam', 1), 0, 2.2), .0, -15); put(fx('portal', 1), .05, -18); put(cut(pitch(fx('growl'), .75), 0, 1.8), .7, -13)
for i, (t, lev) in enumerate([(.35, -14), (1.15, -11), (1.75, -9), (2.9, -18), (3.45, -11), (4.3, -17), (5.35, -13), (6.0, -12), (6.6, -12), (8.8, -14), (9.3, -14), (13.2, -13), (14.7, -14), (15.3, -13), (16.4, -16), (17.3, -16)]): put(pitch(fx('wings', i), .72 + .08 * (i % 3)), t, lev, pan=float(np.sin(i * 1.7)) * .4)
crk = fx('crackle', 0)
for n, lev in (('march', -34), ('maze', -30), ('sea', -29), ('shatter', -30), ('fall', -33), ('burn', -30)): k = [c for c in CUT if c[0] == n][0][2] / 30; put(loop(crk, k + .15), AT[n][0], lev, norm=True)
for k in range(4): put(pitch(fx('chirp'), 1.3 + .15 * k)[:SR // 2], AT['sea'][0] + .3 + .42 * k, -24, pan=(-1) ** k * .5)
s = T('shatter', 20.2)
for j, t in enumerate((s - .5, s - .28)): put(fx('fireball', j), t, -15, pan=.4 - .8 * j)
put(fx('explosion', 0)[:int(1.2 * SR)], s - .06, -12); put(fx('shatter', 1), s, -7); put(pitch(fx('screech', 1), 1.1)[:SR], s + .1, -12, pan=-.2)
put(fx('fireball', 2), death - .6, -16); put(fx('freeze', 0), death - .75, -13)
put(fx('shatter', 0), death, -4); put(pitch(fx('shatter', 2), .8), death + .02, -8, pan=.2); put(pitch(fx('screech', 0), .8)[:int(1.4 * SR)], death + .08, -9)
put(fx('magic', 0), death + .1, -13)
for k in range(6): put(pitch(fx('chirp'), 1.25 + .2 * (k % 3))[:SR // 2], death + .3 + .19 * k, -20, pan=(-1) ** k * .6)
put(fx('thud', 0), crash, -6); put(fx('debris', 0), crash + .08, -12); put(sub(90, 30, .6), crash, -8)
put(pitch(fx('roar', 0), .6), roar - .05, -4); put(pitch(fx('roar', 1), .68), roar, -8, pan=.15); put(pitch(fx('roar', 2), .6), roar + .05, -10, pan=-.15); put(sub(58, 24, 1.3), roar, -7)
put(loop(pitch(fx('breath', 0), .85), brk - fire + .15), fire, -12, norm=True); put(loop(fx('breath', 1), brk - fire + .1), fire + .05, -17, norm=True, pan=.15)
put(fx('explosion', 2), brk, -4); put(fx('shatter', 3), brk, -8); put(fx('debris', 2), brk + .05, -10)

# ---- mix: the effects push the music down a little, then a soft limit
M, X = BUS['music'], BUS['sfx']; e = np.convolve(np.abs(X).max(1), np.ones(4800) / 4800, 'same'); M = M * (1 - .45 * np.clip(e / .25, 0, 1))[:, None]
irn = int(1.6 * SR); it = np.arange(irn) / SR; ir = rng.standard_normal((irn, 2)) * np.exp(-it / .38)[:, None]; ir /= np.sqrt((ir ** 2).sum(0)); D = M * .5 + X * .8; F = 1 << (N + irn - 1).bit_length()
wet = np.fft.irfft(np.fft.rfft(D, F, axis=0) * np.fft.rfft(ir, F, axis=0), F, axis=0)[:N]; Y = M + X + filt(wet, lo=250, hi=6000) * .16
Y *= db(float(os.environ.get('GAIN', -.8))); Y = np.tanh(Y * .9) / .95; Y = Y[:int(round(END * SR))]; w = wave.open(OUT, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(Y, -.98, .98) * 32767).astype('<i2').tobytes()); w.close()
r = [int(round(20 * np.log10(rms(Y[a:a + SR // 2])))) for a in range(0, len(Y), SR // 2)]; print(f'{END:.2f} s; per half second', r); print('cuts', {k: round(v[0], 2) for k, v in AT.items()}, 'hits', [round(v, 2) for v in (s, death, crash, roar, fire, brk)])
for k, b in (('music', M), ('sfx', X)): print(k, [int(round(20 * np.log10(rms(b[a:a + SR // 2])))) for a in range(0, len(Y), SR // 2)])
