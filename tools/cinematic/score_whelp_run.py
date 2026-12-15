# Score and sound design for the whelp run, synthesized from scratch and synced to the film's own event list.
# usage: python3 sound.py cut|real out.wav [extra_seconds]
import sys, json, wave, numpy as np
SR = 48000
mode, out = sys.argv[1], sys.argv[2]
EV = json.load(open('events.json'))[mode]
T = EV['times']; DUR = T['DURATION'] + (float(sys.argv[3]) if len(sys.argv) > 3 else 0)
V0, VEND, OUTRO = T['V0'], T['V_END'], T['OUTRO']
N = int(DUR * SR) + SR
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(7)
t_all = np.arange(N) / SR

def add(sig, at, pan=0.0, gain=1.0):
    i = int(at * SR)
    if i >= N: return
    if i < 0: sig = sig[-i:]; i = 0
    n = min(len(sig), N - i)
    l = np.cos((pan + 1) * np.pi / 4); r = np.sin((pan + 1) * np.pi / 4)
    L[i:i+n] += sig[:n] * gain * l * 1.414; R[i:i+n] += sig[:n] * gain * r * 1.414

def fft_filter(x, lo=None, hi=None, order=2):
    n = len(x); f = np.fft.rfftfreq(n, 1/SR); X = np.fft.rfft(x); H = np.ones_like(f)
    if hi: H *= 1 / np.sqrt(1 + (f / hi) ** (2 * order))
    if lo: H *= 1 / np.sqrt(1 + (lo / np.maximum(f, 1e-3)) ** (2 * order))
    return np.fft.irfft(X * H, n)

def env(n, a, d, shape=1.0):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / d) ** shape

def noise(sec): return rng.standard_normal(int(sec * SR))
def saw(freq, sec, harm=10, det=0.0):
    t = np.arange(int(sec * SR)) / SR; s = np.zeros_like(t)
    for k in range(1, harm + 1):
        s += np.sin(2 * np.pi * freq * (1 + det) * k * t + k) / k
    return s

# ---------------- the score ----------------
def note(f): return 440 * 2 ** ((f - 69) / 12)
CHORDS = [[38, 50, 53, 57], [34, 46, 50, 53], [41, 53, 57, 60], [36, 48, 52, 55]]   # Dm, Bb, F, C
BAR = 6.0
def pad_chord(ch, sec, gain):
    s = np.zeros(int(sec * SR))
    for m in ch:
        for det in (-0.004, 0.0, 0.005):
            s += saw(note(m), sec, harm=7, det=det) * (0.5 if m < 45 else 0.32)
    s = fft_filter(s, hi=900, order=2)
    n = len(s); e = np.minimum(1, np.arange(n) / (1.6 * SR)) * np.minimum(1, (n - np.arange(n)) / (1.2 * SR))
    return s * e * gain
music_end = VEND - 0.05
t0 = 0.0; k = 0
while t0 < music_end:
    sec = min(BAR + 1.2, music_end - t0 + 0.6)
    g = 0.05 + 0.05 * min(1, t0 / max(1, VEND * 0.6))
    add(pad_chord(CHORDS[k % 4], sec, g), t0, 0)
    t0 += BAR; k += 1
# the ostinato: eighth notes on the root, entering once the whelp reaches the base
bpm = 120; step = 60 / bpm / 2; t = V0 + (2.0 if mode == 'cut' else 6.0); i = 0
while t < music_end:
    ch = CHORDS[int(t // BAR) % 4]; f = note(ch[1] + (12 if i % 8 in (3, 6) else 0))
    s = saw(f, 0.22, harm=9) * env(int(0.22 * SR), 0.004, 0.07)
    s = fft_filter(s, hi=2200 + 1800 * min(1, (t - V0) / (VEND - V0)))
    ramp = 0.03 + 0.06 * min(1, (t - V0) / (VEND - V0))
    add(s, t, -0.25 if i % 2 else 0.25, ramp); t += step; i += 1
# war drums: a low hit each beat in the gauntlet, doubling at the end
def drum(gain=1.0, f0=95, f1=42, d=0.32):
    n = int(0.9 * SR); tt = np.arange(n) / SR
    ph = 2 * np.pi * np.cumsum(f1 + (f0 - f1) * np.exp(-tt / 0.05)) / SR
    s = np.sin(ph) * np.exp(-tt / d) + fft_filter(rng.standard_normal(n), hi=1200) * np.exp(-tt / 0.03) * 0.4
    return s * gain
t = V0 + 1.0; i = 0
while t < music_end:
    prog = (t - V0) / (VEND - V0)
    if i % 4 == 0 or (prog > 0.35 and i % 2 == 0) or prog > 0.75:
        add(drum(0.22 + 0.25 * prog), t, 0)
    t += step; i += 1

# ---------------- the world ----------------
wind = fft_filter(noise(DUR + 1), lo=120, hi=900, order=1)
wmod = 0.35 + 0.25 * np.sin(t_all[:len(wind)] * 0.7) + 0.4 * np.clip((t_all[:len(wind)] - V0) / 2, 0, 1)
wmod *= np.clip((OUTRO - t_all[:len(wind)]) / 0.5, 0.25, 1)
add(wind * wmod * 0.05, 0, 0)
# wing beats: a soft low whoomp on each downstroke (flap = sin(7.4 t))
t = V0 + 0.3
while t < VEND:
    s = fft_filter(noise(0.35), lo=60, hi=420) * env(int(0.35 * SR), 0.05, 0.08)
    add(s, t, 0, 0.12); t += 2 * np.pi / 7.4
# the rift and the whelp breaking the river's surface
add(fft_filter(noise(2.2), lo=40, hi=300) * env(int(2.2 * SR), 1.4, 0.4), V0 - 1.6, 0, 0.25)
add(fft_filter(noise(1.4), lo=300, hi=6000) * env(int(1.4 * SR), 0.01, 0.35), V0 - 0.1, 0, 0.35)
add(drum(0.6, 120, 38, 0.6), V0 - 0.05, 0)

# ---------------- the fire ----------------
def fire_boom():
    n = int(0.9 * SR); tt = np.arange(n) / SR
    s = fft_filter(rng.standard_normal(n), hi=700) * np.exp(-tt / 0.18)
    s += np.sin(2 * np.pi * np.cumsum(45 + 70 * np.exp(-tt / 0.06)) / SR) * np.exp(-tt / 0.25) * 0.8
    s += fft_filter(rng.standard_normal(n) * (rng.random(n) > 0.995), lo=1500) * np.exp(-tt / 0.3) * 2
    return s
def ice_chime():
    n = int(1.0 * SR); tt = np.arange(n) / SR; s = np.zeros(n)
    for k in range(5):
        f = 1800 + rng.random() * 3200; s += np.sin(2 * np.pi * f * tt) * np.exp(-tt / (0.12 + 0.25 * rng.random())) / (k + 1)
    s += fft_filter(rng.standard_normal(n), lo=3000) * np.exp(-tt / 0.02) * 0.8
    return s
def zap():
    n = int(0.35 * SR); tt = np.arange(n) / SR
    gate = (rng.random(n // 240 + 1) > 0.35).repeat(240)[:n]
    s = fft_filter(rng.standard_normal(n), lo=900, hi=9000) * gate * np.exp(-tt / 0.09)
    s += np.sign(np.sin(2 * np.pi * (180 + 60 * rng.random()) * tt)) * np.exp(-tt / 0.05) * 0.25
    return s
def whoosh_by(sec=0.6):
    n = int(sec * SR); tt = np.arange(n) / SR; s = np.zeros(n); seg = 2400
    src = rng.standard_normal(n)
    for a in range(0, n, seg):
        c = 500 + 2600 * np.exp(-((a / SR - sec * 0.45) / 0.12) ** 2)
        s[a:a+seg] = fft_filter(src[a:a+seg], lo=c * 0.5, hi=c * 1.6)
    return s * np.sin(np.pi * tt / sec) ** 2
for vt, race, miss, launch in EV['ev']:
    if vt > VEND: continue
    pan = float(rng.uniform(-0.5, 0.5))
    if race == 1: add(drum(0.08, 300, 120, 0.06), launch, pan)          # the brazier's throw
    if miss:
        add(whoosh_by(), vt - 0.3, -miss * 0.8, 0.5)
        continue
    if race == 1: add(fire_boom(), vt, pan, 0.22)
    elif race == 0: add(ice_chime(), vt, pan, 0.10)
    else: add(zap(), vt, pan, 0.16)

# ---------------- the gate ----------------
rise = 3.2; n = int(rise * SR); src = rng.standard_normal(n); s = np.zeros(n); seg = 2400
for a in range(0, n, seg):
    p = a / n; s[a:a+seg] = fft_filter(src[a:a+seg], lo=200 + 1500 * p, hi=900 + 7000 * p) * (0.2 + p ** 2)
tt = np.arange(n) / SR; s += np.sin(2 * np.pi * np.cumsum(60 + 240 * (tt / rise) ** 2) / SR) * (tt / rise) ** 2 * 0.6
add(s, VEND - rise, 0, 0.45)
boom = drum(1.4, 140, 30, 1.2) + fft_filter(noise(0.9), hi=3000) * env(int(0.9 * SR), 0.002, 0.25) * 0.8
add(boom, VEND, 0, 0.9)
# LEAK: a low stinger
st = sum(saw(note(m), 3.5, harm=10) for m in (38, 45, 50, 53)) * env(int(3.5 * SR), 0.01, 1.1)
add(fft_filter(st, hi=1600), OUTRO + 0.3, 0, 0.16); add(drum(0.9, 110, 36, 0.8), OUTRO + 0.3, 0)
# the title: the theme's chord, held to the end
if OUTRO + 3.6 < DUR:
    add(pad_chord(CHORDS[0], DUR - (OUTRO + 3.6), 0.14), OUTRO + 3.6, 0); add(drum(1.0, 100, 32, 1.4), OUTRO + 3.6, 0)

# ---------------- reverb and master ----------------
ir_n = int(2.4 * SR); irt = np.arange(ir_n) / SR
irL = rng.standard_normal(ir_n) * np.exp(-irt / 0.55); irR = rng.standard_normal(ir_n) * np.exp(-irt / 0.55)
irL[:int(0.012 * SR)] = 0; irR[:int(0.017 * SR)] = 0
def conv(x, ir):
    m = len(x) + len(ir); f = 1 << (m - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(x, f) * np.fft.rfft(ir, f), f)[:len(x)]
wetL = conv(L, irL); wetR = conv(R, irR); sc = np.max(np.abs(wetL)) / max(1e-9, np.max(np.abs(L)))
L = L + wetL / sc * 0.28; R = R + wetR / sc * 0.28
fade = np.clip((DUR - t_all) / 1.2, 0, 1) * np.clip(t_all / 0.4, 0, 1)
L *= fade; R *= fade
pk = max(np.max(np.abs(L)), np.max(np.abs(R))); L = np.tanh(L / pk * 1.4) * 0.89; R = np.tanh(R / pk * 1.4) * 0.89
n = int(DUR * SR); data = np.stack([L[:n], R[:n]], 1)
w = wave.open(out, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((data * 32767).astype('<i2').tobytes()); w.close()
print('wrote', out, round(DUR, 2), 's')
