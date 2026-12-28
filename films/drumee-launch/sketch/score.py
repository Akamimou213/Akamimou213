"""Sound for the motion sketch: broken and dry while the apps fail, one smooth groove once the message opens the workspace."""
import sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve, lfilter
DUR = 22.5; SR = 48000; N = int(SR * (DUR + 3))
rng = np.random.default_rng(7); T = lambda d: np.arange(int(d * SR)) / SR; hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def flt(x, k, f, o=2): return sosfilt(butter(o, f, k, fs=SR, output='sos'), x, axis=0)
def bus(): return np.zeros((N, 2))
def put(b, x, t, g=1., pan=0.):
    i = int(round(t * SR))
    if i < 0: x = x[-i:]; i = 0
    a = (pan + 1) * np.pi / 4; s = np.stack([x * np.cos(a), x * np.sin(a)], 1) * 1.414 * g; s = s[:N - i]; b[i:i + len(s)] += s
def string(m, d=1.1, bright=.5, damp=.996):                      # Karplus-Strong pluck
    f = hz(m); p = int(SR / f); e = rng.uniform(-1, 1, p); e = lfilter([bright], [1, -(1 - bright)], e); e -= e.mean()
    x = np.zeros(int(d * SR)); x[:p] = e; a = np.zeros(p + 2); a[0] = 1; a[p] = -damp * .5; a[p + 1] = -damp * .5
    y = lfilter([1], a, x); y /= np.abs(y).max() + 1e-9; return y * np.minimum(1, (d - T(d)) / .08)
def kick(): x = T(.34); return np.tanh(1.7 * np.sin(2 * np.pi * np.cumsum(48 + 95 * np.exp(-x * 32)) / SR) * np.exp(-x * 8.5))
def snap(): x = T(.16); n = rng.standard_normal(len(x)); return flt(n, 'bandpass', [1400, 3600]) * (np.exp(-x * 55) + .5 * np.exp(-np.abs(x - .012) * 300))
def shaker(): x = T(.06); return flt(rng.standard_normal(len(x)), 'highpass', 7500) * np.sin(np.pi * np.minimum(1, x / .06)) ** 2
def bass(m, d=.5): x = T(d); f = hz(m); return np.tanh(1.3 * (np.sin(2 * np.pi * f * x) + .4 * np.sin(4 * np.pi * f * x) + .18 * np.sin(6 * np.pi * f * x))) * np.minimum(1, x / .006) * np.exp(-x * 2.6) * np.minimum(1, (d - x) / .04)
def bowed(ms, d, a=.5):                                          # soft section of bowed strings
    x = T(d); s = 0
    for m in ms:
        for c in (-.07, .0, .06): f = hz(m + c); ph = 2 * np.pi * f * x + .25 * np.sin(2 * np.pi * 5.1 * x + m); s = s + sum(np.sin(k * ph) / k ** 1.5 for k in range(1, 7))
    return flt(s, 'lowpass', 2600) / (len(ms) * 3) * np.minimum(1, x / a) * np.minimum(1, (d - x) / .35)

def mallet(m, d=.9): x = T(d); f = hz(m); return (np.sin(2 * np.pi * f * x) + .35 * np.sin(2 * np.pi * 3.93 * f * x) * np.exp(-x * 22) + .12 * np.sin(2 * np.pi * 9.2 * f * x) * np.exp(-x * 60)) * np.exp(-x * 5) * np.minimum(1, x / .002)
def stab(ms, d=.5):
    x = T(d); s = 0
    for m in ms:
        for c in (-.08, .09): s = s + sum(np.sin(2 * np.pi * hz(m + c) * k * x) / k for k in range(1, 10))
    return np.tanh(.5 * flt(s, 'lowpass', 1900) / len(ms) * 2) * np.minimum(1, x / .008) * np.exp(-x * 5)
def tom(f=95): x = T(.5); return np.tanh(1.8 * np.sin(2 * np.pi * np.cumsum(f * (1 + .9 * np.exp(-x * 26))) / SR) * np.exp(-x * 8))
def clap():
    x = T(.25); n = flt(rng.standard_normal(len(x)), 'bandpass', [900, 4200]); return n * sum(np.exp(-np.maximum(0, x - o) * 90) * (x >= o) for o in (0, .011, .023)) * .6
def thud(g=1): x = T(.8); return np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(36 + 80 * np.exp(-x * 18)) / SR) * np.exp(-x * 5)) + .3 * flt(rng.standard_normal(len(x)), 'lowpass', 1100) * np.exp(-x * 34)
def tick(f=2400): x = T(.05); return np.sin(2 * np.pi * f * x) * np.exp(-x * 130) + .5 * flt(rng.standard_normal(len(x)), 'highpass', 3000) * np.exp(-x * 220)
def whoosh(d, f0, f1, up=True):
    x = T(d); n = rng.standard_normal(len(x)); out = np.zeros(len(x)); K = 24; L = len(x) // K + 1
    for k in range(K): fc = f0 * (f1 / f0) ** (k / K); w = np.exp(-.5 * ((np.arange(len(x)) - (k + .5) * L) / (L * .7)) ** 2); out += flt(n, 'bandpass', [fc * .7, min(fc * 1.4, 20000)], 1) * w
    return out * ((x / d) ** 1.6 * np.minimum(1, (d - x) / .05) if up else np.sin(np.pi * (x / d) ** .6) ** 2)
def slide(d): x = T(d); return flt(rng.standard_normal(len(x)), 'bandpass', [280, 1500]) * np.minimum(1, x / .02) * np.exp(-x * 7) + .5 * np.sin(2 * np.pi * (70 + 40 * x / d) * x) * np.exp(-x * 9)

def pop(m, d=.09): x = T(d); return np.sin(2 * np.pi * np.cumsum(hz(m) * (1 + 1.3 * np.exp(-x * 90))) / SR) * np.exp(-x * 38) * np.minimum(1, x / .001)
def tap(): x = T(.07); return np.sin(2 * np.pi * np.cumsum(210 + 500 * np.exp(-x * 160)) / SR) * np.exp(-x * 60) + .35 * flt(rng.standard_normal(len(x)), 'bandpass', [1800, 6500]) * np.exp(-x * 260)
def key(): x = T(.045); f = rng.uniform(.9, 1.12); return flt(rng.standard_normal(len(x)), 'bandpass', [1500 * f, 5200 * f]) * np.exp(-x * 190) + .5 * np.sin(2 * np.pi * 330 * f * x) * np.exp(-x * 120)
def chomp(size=1.):                                              # jaw shuts, crunch, then the swallow
    x = T(.34); n = rng.standard_normal(len(x)); g = np.zeros(len(x))
    for o in (0, .028, .05, .085, .115): g += (x >= o) * np.exp(-np.maximum(0, x - o) * 85) * rng.uniform(.55, 1)
    c = flt(n, 'bandpass', [700, 5200]) * g * .75; body = np.sin(2 * np.pi * np.cumsum((95 + 210 * np.exp(-x * 34)) / size) / SR) * np.exp(-x * 15)
    return np.tanh(1.5 * (c + 1.1 * body))
def gulp(): x = T(.3); return np.sin(2 * np.pi * np.cumsum(150 + 260 * np.clip(x / .3, 0, 1) ** 2) / SR) * np.sin(np.pi * x / .3) ** 1.5
def boing(m, d=.32): x = T(d); return np.sin(2 * np.pi * np.cumsum(hz(m) * (1 + .55 * (x / d))) / SR) * np.exp(-x * 9) * np.minimum(1, x / .004)
def organ(ms, d=.16): x = T(d); s = sum(np.sin(2 * np.pi * hz(m) * k * x) * a for m in ms for k, a in ((1, 1), (2, .5), (3, .25), (4, .12))); return np.tanh(.42 * s) * np.minimum(1, x / .004) * np.minimum(1, (d - x) / .03) * np.exp(-x * 4)
M, S = bus(), bus()

PR = [(29, [65, 69, 72, 76]), (24, [64, 67, 72, 76]), (26, [65, 69, 72, 77]), (22, [65, 70, 74, 77])]; bar = lambda t: PR[int((t - 7) / 2 + 1e-6) % 4]
RIFF = [0, 2, 3, 1, 3, 2, 0, 3]
def groove(a, b, lvl=1.):
    for i in range(int(round((b - a) / .125))):
        t = a + i * .125; e = int(round((t - 7) / .125)) % 16; bs, ch = bar(t)
        if e in (0, 4, 8, 12): put(M, kick(), t, .66 * lvl)
        if e in (4, 12): put(M, clap(), t, .30 * lvl)
        if e % 2 == 0: put(M, shaker(), t, (.16 if e % 4 == 2 else .07) * lvl, .3); put(M, mallet(ch[RIFF[e // 2]] + (12 if e in (6, 14) else 0), .7), t, .19 * lvl, .45 * (-1) ** (e // 2))
        if e in (0, 3, 6, 10, 13): put(M, bass(bs + 12, .24), t, .46 * lvl)
        if e in (2, 6, 11, 14): put(M, organ(ch[:3]), t, .16 * lvl, -.15)
put(M, bowed([53, 60, 65], 2.0, .8), 0, .10); put(S, pop(84, .16), .42, .7); put(S, mallet(89, .6), .5, .35)
for i, t in enumerate((2, 2.5, 3, 3.5, 4)): put(S, whoosh(.2, 900, 5200, False), t, .55); put(S, tap(), t, .8); put(S, thud(), t + .12, .28); put(M, string(41 - i % 2, .3), t, .5); put(M, kick(), t, .6)
put(S, whoosh(.5, 3200, 300, False), 4.6, .4)
for i in range(5): put(S, tap(), 5.05 + i * .16, .8, -.6 + i * .3); put(S, pop(72 - i, .1), 5.05 + i * .16, .4, -.6 + i * .3); put(M, bass(36 - i, .2), 5.05 + i * .16, .4)
put(M, bowed([48, 53, 56], 1.4, .5), 5.3, .12); put(S, whoosh(.45, 300, 5200), 6.5, .5)
put(M, kick(), 7.0, .95); put(M, thud(), 7.0, .5); put(M, bowed([53, 60, 65, 69], 2.4, .1), 7.0, .16); groove(7.0, 17.0); put(S, pop(81, .16), 7.75, .5)
for t, m in ((9.55, 77), (10.75, 81), (11.95, 84), (13.35, 79), (15.35, 76)): put(S, slide(.22), t, .5); put(S, tap(), t + .14, .9); put(S, pop(m, .16), t + .15, .5)
for i in range(6): put(S, pop(72 + i * 2, .12), 13.95 + i * .2, .42)
put(S, tap(), 16.45, 1.); put(S, pop(69, .14), 16.47, .4)
put(M, kick(), 17.35, .6); put(M, bowed([53, 60, 65, 69], 2.6, .5), 17.0, .16); put(S, pop(84, .16), 17.45, .6); put(S, whoosh(.2, 900, 4200), 17.98, .3); put(S, tap(), 18.15, .9); put(S, mallet(89, .9), 18.18, .4); put(S, mallet(93, .9), 18.28, .35)
put(S, whoosh(.45, 300, 3600), 19.1, .3); put(M, kick(), 19.5, .9); put(M, bass(41, 2.0), 19.5, .5); put(M, bowed([53, 60, 65, 69, 72], 2.8, .15), 19.5, .22)
for i, m in enumerate([53, 60, 65, 69, 72, 77]): put(M, mallet(m, 2.4), 19.5 + i * .025, .26, -.4 + i * .16)
x = T(1.1); ir = np.stack([rng.standard_normal(len(x)), rng.standard_normal(len(x))], 1) * np.exp(-x * 6.5)[:, None]; ir = flt(flt(ir, 'lowpass', 6500), 'highpass', 300); ir /= np.sqrt((ir ** 2).sum(0))
def room(b, w): return b + w * np.stack([fftconvolve(b[:, c], ir[:, c])[:N] for c in (0, 1)], 1)
M, S = room(M, .16), room(S, .14); fd = np.clip((DUR - np.arange(N) / SR) / .8, 0, 1)[:, None]
for b, f in ((M, sys.argv[1]), (S, sys.argv[2])): b = (b * fd)[:int(DUR * SR)]; sf.write(f, b / max(1, np.abs(b).max() / .95), SR, subtype='FLOAT')
