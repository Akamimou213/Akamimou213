"""Original score and effects for the Drumee launch film, synthesised here. 100 BPM, F minor to A flat: big drums, mallets, low brass-like bass.
Every sound is placed on a picture event. Usage: python3 -I score.py out/music.wav out/sfx.wav"""
import json, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve, lfilter
DUR = 27.6; SR = 48000; B = .6; N = int(SR * (DUR + 3))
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
M, S = bus(), bus()
# Fm | Db | Ab | Eb, one chord a bar
PR = [(29, [65, 68, 72, 75]), (25, [65, 68, 73, 77]), (32, [63, 68, 72, 75]), (27, [63, 67, 70, 75])]; bar = lambda t: PR[int(t / 2.4 + 1e-6) % 4]
# hook: monumental and slow; the first sound is the tower
for t, g in ((0.0, .9), (1.2, .7)): put(M, thud(), t, g); put(M, bowed([29, 41, 48, 53], 1.4, .06), t, .5)
put(M, stab([53, 60, 65], .9), 0.0, .35); put(M, stab([56, 63, 68], .9), .6, .4); put(M, bowed([65, 68, 72], 2.5, 1.2), 0, .10)
t = 3.0
G = {0: 1, 3: .7, 6: .85, 10: .7, 13: .5}
s16 = .15; k = 0
for i in range(int((22.2 - 3.0) / s16)):
    t = 3.0 + i * s16; e = i % 16; bs, ch = bar(t); night = 15.0 <= t < 18.6; cutq = 20.85 <= t < 21.45
    if cutq: continue
    if t < 14.95 or t >= 18.6:
        if e in G: put(M, kick(), t, .62 * G[e]); put(M, bass(bs + 12, .34), t, .46 * G[e])
        if e in (4, 12): put(M, clap(), t, .42)
        if e % 2 == 0: put(M, shaker(), t, .11 if e % 4 else .06, .35)
        if e in (0, 3, 6, 9, 12, 14): put(M, mallet(ch[(e // 3) % 4] + (12 if e in (6, 14) else 0)), t, .20, .4 * (-1) ** (e // 3))
        if e in (0, 6): put(M, stab(ch[:3], .4), t, .13)
    elif night:
        if e == 0: put(M, kick(), t, .5); put(M, bass(bs + 12, 1.6), t, .42)
        if e in (4, 12): put(M, snap(), t, .18)
        if e in (0, 6, 10): put(M, mallet(ch[(i // 4) % 4], 1.4), t, .13, .3)
for b0 in np.arange(2.4, 22.0, 2.4): bs, ch = bar(b0 + .01); put(M, bowed(ch[:3], 2.6, .5), b0, .09)
for i, m in enumerate([44, 56, 63, 68, 72, 75, 80]): put(M, mallet(m, 2.8), 23.4 + i * .03, .26, -.45 + i * .15)
put(M, kick(), 23.4, .8); put(M, bass(32, 2.4), 23.4, .5); put(M, bowed([44, 56, 63, 68, 72], 4.1, .4), 23.4, .28); put(M, bowed([44, 51, 56], 1.4, .7), 22.1, .12)
for t, m in ((23.85, 75), (24.15, 80), (24.45, 84), (24.75, 87), (24.9, 92), (25.8, 80), (26.4, 75)): put(M, mallet(m, 1.2), t, .15, .25)
# effects on picture
put(S, whoosh(1.1, 250, 4200), 1.95, .42); put(S, thud(), 3.0, 1.0); put(S, tick(1400), 3.0, .4); put(S, mallet(87, .8), 3.0, .12); put(S, tick(1900), 3.6, .5); put(S, tick(1500), 3.72, .25)
for i in range(3): put(S, slide(.2), 7.72 + i * .05, .4); put(S, tick(900 + 200 * i), 7.9 + i * .05, .5)
put(S, whoosh(.45, 400, 3200), 10.55, .3); put(S, whoosh(.35, 2400, 300, False), 14.2, .3)
# flying through a screen: air rushing in, then the room opens
for T0 in (4.8, 8.4, 11.4, 15.0, 18.6): put(S, whoosh(.66, 260, 5200), T0 - .66, .5); put(S, thud(), T0, .5); put(S, mallet(80, 1.0), T0 + .02, .16, .4); put(S, mallet(87, 1.0), T0 + .08, .12, -.4)
for t0, m in ((5.95, 84), (6.4, 91), (7.69, 87), (12.0, 84), (12.3, 86), (12.6, 87), (12.9, 89), (13.2, 91), (13.75, 96), (20.15, 86), (21.5, 91)): put(S, mallet(m, .35), t0, .22, .2)
for i, t in enumerate((5.1, 5.4, 5.7, 6.6, 6.9)): put(S, slide(.34), t, .55, -.2 + .1 * i); put(S, mallet([65, 68, 72, 75, 80][i], .6), t, .3); 
for t, p in ((7.32, -.5), (7.62, .5)): put(S, thud(), t, .6, p)
for i, t in enumerate((8.7, 9.3, 9.9)): put(S, thud(), t, .75); put(S, tick([900, 1200, 1700][i]), t, .5); put(S, mallet([68, 72, 77][i], .7), t, .36)
put(S, whoosh(.4, 400, 2600, False), 10.3, .2)
for i in range(6): put(S, slide(.4), 11.7 + i * .3, .4, -.5 + i * .2); put(S, mallet([68, 70, 72, 75, 77, 80][i], .7), 11.7 + i * .3, .34, -.5 + i * .2)
for i in range(3): put(S, tick(1000), 16.8 + i * .3, .8, (.5, -.5, .5)[i]); put(S, tick(420), 16.83 + i * .3, .6); put(S, mallet([72, 68, 63][i] - 12, .9), 16.8 + i * .3, .3)
put(S, tick(1500), 19.0, .7)
for i in range(9): put(S, mallet(68 + [0, 2, 4, 7, 9, 12, 14, 16, 19][i], .35), 19.05 + i * .055, .2, -.4 + i * .1)
put(S, whoosh(.6, 500, 2600, False), 19.5, .22); put(S, thud(), 20.15, .3)
put(S, tick(3600), 20.85, 1.0); put(S, thud(), 20.85, .8)
for i in range(9): put(S, tom(150 - i * 11), 20.87 + i * .045, .24, .4 - i * .1)
put(S, whoosh(1.2, 5200, 220, False), 22.0, .55); put(S, whoosh(.45, 300, 3600), 22.95, .25); put(S, thud(), 23.4, .9); put(S, mallet(92, .5), 25.2, .25); put(S, mallet(87, .5), 25.3, .2)
x = T(1.5); ir = np.stack([rng.standard_normal(len(x)), rng.standard_normal(len(x))], 1) * np.exp(-x * 4.6)[:, None]; ir = flt(flt(ir, 'lowpass', 5600), 'highpass', 260); ir /= np.sqrt((ir ** 2).sum(0))
def room(b, w): return b + w * np.stack([fftconvolve(b[:, c], ir[:, c])[:N] for c in (0, 1)], 1)
M, S = room(M, .24), room(S, .26); fd = np.clip((DUR - np.arange(N) / SR) / 1.0, 0, 1)[:, None]
for b, f in ((M, sys.argv[1]), (S, sys.argv[2])): b = (b * fd)[:int(DUR * SR)]; sf.write(f, b / max(1, np.abs(b).max() / .95), SR, subtype='FLOAT')
