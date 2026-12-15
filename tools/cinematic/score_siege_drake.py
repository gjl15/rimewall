# Score and sound design for "The Siege Drake", synthesized from scratch and placed on the film's own event list.
import json, wave, sys, numpy as np
SR = 48000
S = json.load(open('story.json')); DUR = S['duration']; out = sys.argv[1] if len(sys.argv) > 1 else 'drakes.wav'
N = int(DUR * SR) + SR; L = np.zeros(N); R = np.zeros(N); rng = np.random.default_rng(11); TT = np.arange(N) / SR
def add(sig, at, pan=0.0, gain=1.0):
    i = int(at * SR)
    if i >= N: return
    if i < 0: sig = sig[-i:]; i = 0
    n = min(len(sig), N - i); l = np.cos((pan + 1) * np.pi / 4); r = np.sin((pan + 1) * np.pi / 4)
    L[i:i+n] += sig[:n] * gain * l * 1.414; R[i:i+n] += sig[:n] * gain * r * 1.414
def filt(x, lo=None, hi=None, order=2):
    n = len(x); f = np.fft.rfftfreq(n, 1/SR); X = np.fft.rfft(x); H = np.ones_like(f)
    if hi: H *= 1 / np.sqrt(1 + (f / hi) ** (2 * order))
    if lo: H *= 1 / np.sqrt(1 + (lo / np.maximum(f, 1e-3)) ** (2 * order))
    return np.fft.irfft(X * H, n)
def bandsum(x, bands):
    return sum(filt(x, lo=c * 0.75, hi=c * 1.33, order=3) * g for c, g in bands)
def env(n, a, d): t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / d)
def noise(sec): return rng.standard_normal(int(sec * SR))
def tt(sec): return np.arange(int(sec * SR)) / SR
def saw_f(freq_fn, sec, harm=12):
    t = tt(sec); ph = 2 * np.pi * np.cumsum(freq_fn(t)) / SR; s = np.zeros_like(t)
    for k in range(1, harm + 1): s += np.sin(k * ph) / k
    return s
def note(m): return 440 * 2 ** ((m - 69) / 12)
def sm(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

# ---------------- sound design ----------------
def roar(sec=1.25, f0=62, big=1.0):
    t = tt(sec); f = lambda t: f0 * (1.25 - 0.35 * t / sec) * (1 + 0.03 * np.sin(2 * np.pi * 6 * t))
    src = saw_f(f, sec, 24) * (0.7 + 0.3 * np.sin(2 * np.pi * 31 * t)) + noise(sec)[:len(t)] * 0.7
    s = bandsum(src, [(260, 1.0), (720, 0.8), (1700, 0.45), (3400, 0.2)])
    e = np.minimum(1, t / 0.12) * np.exp(-np.maximum(0, t - sec * 0.55) / (sec * 0.25)); return s * e * big
def screech(sec=1.3):
    t = tt(sec); f = lambda t: 520 * np.exp(-t / 0.9) + 140
    src = saw_f(f, sec, 10) * (0.8 + 0.2 * np.sin(2 * np.pi * 47 * t)) + noise(sec)[:len(t)] * 0.5
    s = bandsum(src, [(1100, 1.0), (2400, 0.6), (600, 0.5)]); return s * np.minimum(1, t / 0.05) * np.exp(-t / 0.5)
def boom(f0=110, f1=30, d=0.9, nz=0.5):
    t = tt(2.5); s = np.sin(2 * np.pi * np.cumsum(f1 + (f0 - f1) * np.exp(-t / 0.08)) / SR) * np.exp(-t / d)
    return s + filt(noise(2.5), hi=1500) * np.exp(-t / 0.12) * nz
def glass(n=14):
    t = tt(1.6); s = np.zeros_like(t)
    for k in range(n): fr = 2000 + rng.random() * 6500; s += np.sin(2 * np.pi * fr * t) * np.exp(-t / (0.08 + 0.35 * rng.random())) * (0.4 + rng.random())
    return s / n * 3 + filt(noise(1.6), lo=2500) * np.exp(-t / 0.05)
def hiss(sec=3.0): t = tt(sec); return filt(noise(sec), lo=2600, hi=12000) * np.minimum(1, t / 0.04) * np.exp(-t / (sec * 0.35))
def crackle(sec): n = int(sec * SR); x = (rng.random(n) > 0.9985).astype(float) * rng.standard_normal(n); return filt(x, lo=900) * 3
def breath_fire(sec):
    t = tt(sec); fl = np.interp(t, np.linspace(0, sec, int(sec * 14) + 2), 0.6 + 0.4 * rng.random(int(sec * 14) + 2))
    s = filt(noise(sec), lo=120, hi=2800) * fl + filt(noise(sec), hi=180) * 1.2 + crackle(sec) * 0.6
    e = np.minimum(1, t / 0.15) * np.minimum(1, (sec - t) / 0.3 + 0.0); return s * np.clip(e, 0, 1)
def bell(f, d=1.6):
    t = tt(d * 2); s = sum(np.sin(2 * np.pi * f * r * t) * np.exp(-t / (d / (1 + i))) / (1 + i) for i, r in enumerate([1, 2.76, 5.4, 8.93])); return s
def chirp(f0, f1, sec=0.14):
    t = tt(sec); ph = 2 * np.pi * np.cumsum(f0 + (f1 - f0) * t / sec) / SR; return np.sin(ph) * np.sin(np.pi * t / sec) ** 2
def whoosh(sec=0.6):
    n = int(sec * SR); src = noise(sec); s = np.zeros(n); seg = 2400
    for a in range(0, n, seg):
        c = 500 + 2600 * np.exp(-((a / SR - sec * 0.45) / 0.12) ** 2); s[a:a+seg] = filt(src[a:a+seg], lo=c * 0.5, hi=c * 1.6)
    return s * np.sin(np.pi * tt(sec)[:n] / sec) ** 2
def heartbeat(): return boom(70, 38, 0.12, 0.05) * 0.8

# ---------------- the score ----------------
CH = [[38, 50, 53, 57], [34, 46, 50, 53], [41, 53, 57, 60], [36, 48, 52, 55]]
def pad(ch, sec, gain, hi=900):
    t = tt(sec); s = np.zeros_like(t)
    for m in ch:
        for det in (-0.004, 0.0, 0.005): s += saw_f(lambda x, m=m, det=det: note(m) * (1 + det) + 0 * x, sec, 7) * (0.5 if m < 45 else 0.32)
    s = filt(s, hi=hi); e = np.minimum(1, t / 1.4) * np.minimum(1, (sec - t) / 1.0); return s * e * gain
def section_pads(t0, t1, gain, hi=900):
    t = t0; k = 0
    while t < t1: sec = min(6.6, t1 - t + 0.8); add(pad(CH[k % 4], sec, gain, hi), t); t += 6; k += 1
# eye opening: a held low drone and a heartbeat
add(pad([26, 38, 45], 5.2, 0.12, 420), 0)
for b in [0.8, 1.75, 2.7, 3.6]: add(heartbeat(), b, 0, 0.5); add(heartbeat(), b + 0.22, 0, 0.32)
add(filt(noise(4.0), lo=60, hi=500) * np.sin(np.pi * tt(4.0) / 4.0) ** 2 * 0.4, 0.3)          # a slow breath
section_pads(4.3, 15.5, 0.10)
section_pads(15.5, 19.2, 0.05, 500)
section_pads(19.0, 30.2, 0.09, 1400)
# grief: one low voice falling, then the rage gathering
for i, (m, d) in enumerate([(50, 0.9), (48, 0.9), (46, 0.9), (45, 1.6)]):
    t0 = 30.2 + i * 0.95; s = saw_f(lambda x, m=m: note(m) * (1 + 0.006 * np.sin(2 * np.pi * 5 * x)), d + 0.6, 9); s = filt(s, hi=1200) * np.minimum(1, tt(d + 0.6) / 0.25) * np.exp(-np.maximum(0, tt(d + 0.6) - d) / 0.3)
    add(s, t0, -0.2, 0.09)
add(pad([38, 45, 50], 4.6, 0.07, 600), 30.1)
roll_t = 32.6
while roll_t < 34.65: add(boom(160, 80, 0.07, 0.6) * 0.5, roll_t, 0, 0.25 + 0.6 * (roll_t - 32.6) / 2); roll_t += 0.09 - 0.03 * (roll_t - 32.6) / 2
section_pads(34.5, 48.9, 0.10, 1800)
# ostinato and drums through the action
def ostinato(t0, t1, gain, step=0.25):
    t = t0; i = 0
    while t < t1:
        ch = CH[int(t // 6) % 4]; f = note(ch[1] + (12 if i % 8 in (3, 6) else 0)); s = saw_f(lambda x, f=f: f + 0 * x, 0.22, 9) * env(int(0.22 * SR), 0.004, 0.07)
        add(filt(s, hi=2600), t, -0.25 if i % 2 else 0.25, gain); t += step; i += 1
ostinato(5.0, 15.3, 0.07); ostinato(19.0, 30.0, 0.08); ostinato(35.0, 48.7, 0.11)
def drums(t0, t1, gain, dense):
    t = t0; i = 0
    while t < t1:
        if i % 4 == 0 or (dense and i % 2 == 0): add(boom(95, 42, 0.32, 0.4), t, 0, gain)
        if dense and i % 8 == 6: add(boom(180, 90, 0.08, 0.8) * 0.6, t, 0.3, gain)
        t += 0.25; i += 1
drums(5.0, 15.3, 0.26, False); drums(19.0, 30.0, 0.30, True); drums(34.7, 48.7, 0.48, True)
# brass stabs in the rage
for t0 in [34.7, 36.3, 39.3, 41.9, 44.5, 46.5]: add(filt(sum(saw_f(lambda x, m=m: note(m) + 0 * x, 1.2, 14) for m in (38, 45, 50, 53)), hi=1600) * env(int(1.2 * SR), 0.02, 0.35), t0, 0, 0.09)

# ---------------- the world ----------------
wind = filt(noise(DUR + 1), lo=120, hi=900, order=1); wm = 0.3 + 0.2 * np.sin(TT[:len(wind)] * 0.7); add(wind * wm * 0.05, 0)
add(filt(noise(2.4), lo=300, hi=6000) * env(int(2.4 * SR), 0.02, 0.5), 1.0, 0, 0.25)              # out of the river
for t0 in np.arange(5.0, 48.5, 0.55): add(filt(noise(0.35), lo=60, hi=380) * env(int(0.35 * SR), 0.05, 0.09), t0, 0, 0.12)   # wingbeats
for b0, b1 in S['builds']:
    add(bell(1046 + 200 * rng.random()), b0, float(rng.uniform(-0.4, 0.4)), 0.05); add(filt(noise(b1 - b0), lo=3000) * 0.4 * np.sin(np.pi * tt(b1 - b0) / (b1 - b0)), b0, 0, 0.12); add(bell(1568, 1.2), b1, 0, 0.06)
for launch, vt, fire, miss, onSiege in S['shots']:
    pan = float(rng.uniform(-0.6, 0.6))
    if fire: add(boom(300, 120, 0.06, 0.3), launch, pan, 0.08)
    else: add(chirp(2600, 3600, 0.08) * 0.5, launch, pan, 0.06)
    if miss: add(whoosh(), vt - 0.3, pan, 0.35); continue
    if fire: add(boom(90, 40, 0.25, 0.9), vt, pan, 0.16); add(crackle(0.6), vt, pan, 0.05)
    else: add(glass(6) * 0.5, vt, pan, 0.10)
for t0, lethal in S['shatters']:
    add(glass(16), t0, 0, 0.5 if lethal else 0.35); add(boom(130, 35, 0.7, 0.8), t0, 0, 0.6); add(hiss(3.5), t0 + 0.05, 0, 0.35)
for d, c, sc in S['crashes']:
    add(screech(), d + 0.05, float(rng.uniform(-0.3, 0.3)), 0.32)
    add(boom(80, 28, 1.2, 1.0), c, 0, 0.8); add(crackle(3.0), c, 0, 0.12); add(filt(noise(2.0), lo=150, hi=2500) * env(int(2.0 * SR), 0.01, 0.6), c, 0, 0.25)
s0 = S['split']; add(bell(1318, 2.0) + bell(1760, 2.0) * 0.7, s0 + 0.05, 0, 0.2)
for k in range(10): add(chirp(1500 + 400 * rng.random(), 2600 + 500 * rng.random()), s0 + 0.3 + 0.18 * k + 0.05 * rng.random(), float(rng.uniform(-0.8, 0.8)), 0.12)
for a, b in S['roars']: add(roar(b - a + 0.25, 58, 1.0), a - 0.05, 0, 2.2)
add(roar(0.9, 70, 0.6), 29.0, 0, 1.4)                      # the shatter he survives
for a, b in S['breath']: add(breath_fire(b - a + 0.4), a, 0, 1.1)
ff = S['flagFall']; add(filt(noise(0.9), lo=200, hi=1200) * np.linspace(0.2, 1, int(0.9 * SR)) * 0.5, ff, 0.2, 0.2); add(boom(140, 60, 0.25, 0.8), ff + 0.9, 0.2, 0.45)
tb = S['towerBreak']; add(boom(120, 25, 1.6, 1.2), tb, 0, 1.0); add(glass(20), tb, 0, 0.6); add(hiss(4.0), tb + 0.1, 0, 0.45)
for k in range(24): add(boom(400 + 300 * rng.random(), 150, 0.05, 0.8) * 0.4, tb + 0.6 + rng.random() * 1.6, float(rng.uniform(-0.7, 0.7)), 0.18)   # debris landing
# the gate
g = S['gate']; rise = 3.2; n = int(rise * SR); src = noise(rise); s = np.zeros(n); seg = 2400
for a in range(0, n, seg): p = a / n; s[a:a+seg] = filt(src[a:a+seg], lo=200 + 1500 * p, hi=900 + 7000 * p) * (0.2 + p ** 2)
add(s, g - rise, 0, 0.45); add(boom(140, 30, 1.4, 0.8), g, 0, 1.0)
o = S['outro']; add(filt(sum(saw_f(lambda x, m=m: note(m) + 0 * x, 3.5, 10) for m in (38, 45, 50, 53)), hi=1600) * env(int(3.5 * SR), 0.01, 1.1), o + 0.3, 0, 0.14); add(boom(110, 36, 0.8, 0.5), o + 0.3, 0, 0.9)
add(pad(CH[0], DUR - (o + 3.4), 0.14), o + 3.4); add(boom(100, 32, 1.4, 0.5), o + 3.4, 0, 1.0)

# ---------------- reverb and master ----------------
irn = int(2.4 * SR); it = np.arange(irn) / SR; irL = rng.standard_normal(irn) * np.exp(-it / 0.55); irR = rng.standard_normal(irn) * np.exp(-it / 0.55)
def conv(x, ir):
    m = len(x) + len(ir); f = 1 << (m - 1).bit_length(); return np.fft.irfft(np.fft.rfft(x, f) * np.fft.rfft(ir, f), f)[:len(x)]
wL = conv(L, irL); wR = conv(R, irR); sc = np.max(np.abs(wL)) / max(1e-9, np.max(np.abs(L))); L = L + wL / sc * 0.25; R = R + wR / sc * 0.25
fade = np.clip((DUR - TT) / 1.2, 0, 1) * np.clip(TT / 0.3, 0, 1); L *= fade; R *= fade
pk = max(np.max(np.abs(L)), np.max(np.abs(R))); L = np.tanh(L / pk * 1.6) * 0.89; R = np.tanh(R / pk * 1.6) * 0.89
n = int(DUR * SR); d = np.stack([L[:n], R[:n]], 1); w = wave.open(out, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((d * 32767).astype('<i2').tobytes()); w.close()
print('wrote', out, DUR)
