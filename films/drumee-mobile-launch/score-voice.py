"""Original score and effects for the Drumee launch film, synthesised here. 100 BPM, F minor to A flat: big drums, mallets, low brass-like bass.
Every sound is placed on a picture event. Usage: python3 -I score.py out/music.wav out/sfx.wav"""
import json, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve, lfilter
DUR = 60.5; SR = 48000; B = .6; N = int(SR * (DUR + 3))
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
# the street: F minor, a clock that will not stop. One building: A flat major, warm and moving. Lights off: a lullaby
def hit(t, g=1.): put(S, thud(), t, .8 * g)
for t, g in ((0.0, .9), (1.07, .7)): put(M, thud(), t, g); put(M, bowed([29, 41, 48, 53], 1.5, .06), t, .5)
put(M, stab([53, 60, 65], .9), 0.0, .35); put(M, stab([56, 63, 68], .9), 1.07, .4); put(M, bowed([65, 68, 72], 3.2, 1.2), 0, .10); put(M, mallet(80, 2.2), 3.01, .3); put(M, bass(32, 1.6), 3.01, .4)
for i in range(int((13.9 - 4.2) / .15)):
    t = 4.2 + i * .15; e = i % 16; r0 = (29, 25)[(i // 16) % 2]
    if e % 4 == 0: put(M, bass(r0 + 12, .3), t, .42 if e else .55); put(M, tick(1900 if e % 8 else 1400), t, .20, .3)
    if e % 4 == 2: put(M, tick(2600), t, .10, -.3)
    if e in (3, 6, 11, 14): put(M, mallet([65, 68, 72, 73][(i // 3) % 4], .5), t, .13, .4 * (-1) ** i)
for t0, ch in ((4.2, [53, 56, 60]), (6.6, [53, 56, 61]), (9.0, [53, 56, 60]), (11.4, [53, 56, 61])): put(M, bowed(ch, 2.7, .4), t0, .12)
# the question, then the heart of the film: almost nothing
put(M, bowed([53, 60, 65], 3.4, .8), 13.9, .11)
for t, m in ((14.0, 65), (14.9, 68), (15.6, 72), (16.4, 70), (17.4, 68), (18.0, 63), (18.6, 65)): put(M, mallet(m, 1.6), t, .15, .1)
put(M, bowed([44, 51, 56, 60], 2.0, .7), 17.3, .13)
for i in range(18): put(M, tom(80 + i * 6), 19.95 + i * .08, .04 + .012 * i, .3 * (-1) ** i)
put(M, bowed([51, 58, 63, 67], 1.5, 1.1), 19.9, .22)
PR = [(32, [63, 68, 72, 75]), (27, [63, 67, 70, 75]), (29, [65, 68, 72, 77]), (25, [65, 68, 73, 77])]; G0 = 21.45; G = {0: 1, 3: .55, 6: .8, 10: .65}
for i in range(int((50.9 - G0) / .15)):
    t = G0 + i * .15; e = i % 16; bs, ch = PR[(i // 16) % 4]
    if 45.95 <= t < 47.2: continue                                   # the switch: everything stops
    soft = 41.9 <= t < 45.95
    if e in G and not (soft and e in (3, 10)): put(M, kick(), t, (.34 if soft else .52) * G[e]); put(M, bass(bs + 12, .4), t, .42 * G[e])
    if e in (4, 12): put(M, snap() if soft else clap(), t, .16 if soft else .26)
    if e % 2 == 0 and not soft: put(M, shaker(), t, .08 if e % 4 else .04, .35)
    if e in (0, 3, 6, 9, 12, 14): put(M, mallet(ch[(e // 3) % 4] + (12 if e in (6, 14) else 0)), t, .17, .45 * (-1) ** (e // 3))
    if e == 0: put(M, bowed([ch[0] - 12] + ch[:3], 2.6, .35), t, .13)
for i, m in enumerate([44, 56, 63, 68, 72, 75]): put(M, mallet(m, 2.4), G0 + i * .025, .2, -.4 + i * .15)
for t, m in ((51.45, 75), (52.05, 72), (52.65, 68), (53.25, 70), (53.85, 67), (54.45, 63), (55.05, 65), (55.65, 67)): put(M, mallet(m, 1.8), t, .16, .15 * (-1) ** int(t * 2))
put(M, bowed([44, 56, 60, 63], 2.8, .7), 51.2, .12); put(M, bowed([39, 55, 58, 63], 2.4, .5), 53.8, .12)
for i, m in enumerate([32, 44, 56, 63, 68, 72, 80]): put(M, mallet(m, 3.4), 55.95 + i * .035, .22, -.45 + i * .15)
put(M, bowed([44, 56, 63, 68, 72], 4.5, .5), 55.95, .2); put(M, bass(32, 2.4), 55.95, .35)
for t, m in ((57.62, 80), (57.85, 84), (58.1, 87)): put(M, mallet(m, 1.8), t, .14, .25)
# ---- effects, on the picture
def jingle(t, g=.2, n=4):
    for i in range(n): put(S, mallet([96, 99, 103, 101, 98][i % 5] + 1, .22), t + i * .055, g * (.6 + .4 * hash1(i)), .3 * (-1) ** i)
hash1 = lambda i: (np.sin(i * 12.9898) * 43758.5453) % 1
put(S, whoosh(1.1, 250, 4200), 1.95, .35); hit(3.01, 1.1); put(S, tick(1400), 3.01, .4); put(S, whoosh(1.2, 260, 3000), 4.15, .34)
for i in range(5): put(S, slide(.4), 4.74 + i * .16, .4, -.4 + .2 * i); put(S, tick(1700 + 160 * i), 5.9 + i * .11, .5); put(S, mallet([65, 68, 72, 75, 77][i], .4), 5.9 + i * .11, .2)
put(S, whoosh(.7, 400, 2600, False), 7.1, .3); put(S, whoosh(.7, 400, 2600, False), 8.15, .3); put(S, whoosh(1.0, 300, 5200), 9.45, .5); put(S, whoosh(.8, 4200, 260, False), 11.0, .38)
for i, t in enumerate((11.62, 11.84, 12.22, 12.82, 13.08)): hit(t, .75); put(S, tick(1100), t, .8); put(S, clap(), t, .4)
put(S, slide(1.6) , 14.1, .3, -.5); [jingle(14.5 + i * .33, .13, 5) for i in range(7)]
for i in range(5): put(S, tick(2100), 19.41 + i * .07, .6); put(S, whoosh(.4, 2200, 300, False), 19.45 + i * .07, .14)
for i in range(5): t = 20.42 + i * .19; hit(t, .7 + .1 * i); put(S, mallet([56, 60, 63, 68, 72][i], .8), t, .4); put(S, tick(900 + 200 * i), t, .4)
put(S, whoosh(.3, 500, 5200), 22.3, .3); put(S, mallet(84, 1.2), 22.6, .3); put(S, mallet(91, 1.2), 22.63, .22); hit(22.6, .6); put(S, mallet(87, .3), 23.05, .2)
for T0 in (23.7, 27.45, 32.85, 34.95, 39.15, 41.9, 44.5, 47.9): put(S, whoosh(.62, 260, 4600), T0 - .62, .34); put(S, thud(), T0, .28); put(S, mallet(80, .9), T0 + .02, .10, .4)
for t in (23.86, 24.83): put(S, slide(.3), t - .16, .5); hit(t, .5); put(S, tick(1300), t + .06, .4)
put(S, tick(700), 25.46, .7); put(S, whoosh(.6, 300, 1600, False), 25.5, .22); put(S, mallet(87, 1.4), 25.6, .14); put(S, mallet(84, .3), 26.05, .2)
for i, t in enumerate((27.66, 28.14, 28.46, 28.9)): hit(t, .5); put(S, tick([900, 1200, 1500, 1800][i]), t, .5); put(S, mallet([68, 72, 75, 80][i], .7), t, .28)
put(S, whoosh(.3, 500, 2000), 29.22, .14); put(S, tick(1200), 29.63, .4); put(S, mallet(87, .3), 29.92, .18)
for i, t in enumerate((30.0, 30.3, 30.63, 30.98)): put(S, clap(), t, .3); put(S, tick(500 + 90 * i), t, .5)
put(S, whoosh(.5, 2600, 400, False), 32.05, .45); hit(32.05, .7); hit(32.28, .4)
hit(33.42, .6)
for i in range(22): put(S, slide(.12), 33.0 + i * .056, .2, .5 * (-1) ** i); put(S, tick(1500 + 60 * (i % 7)), 33.64 + i * .056, .16, .3 * (-1) ** i)
put(S, slide(.3), 34.3, .5); put(S, mallet(92, .8), 34.45, .15)
put(S, tick(1800), 34.98, .4); put(S, whoosh(.65, 300, 2800, False), 36.4, .3); hit(37.1, .8); put(S, mallet(75, 1.0), 37.1, .3); put(S, mallet(80, 1.0), 37.14, .25); put(S, tick(2200), 38.02, .7); put(S, mallet(87, .8), 38.02, .3)
for i, t in enumerate((39.22, 39.42, 39.63, 39.76, 39.96, 40.16)): put(S, slide(.3), t, .4, -.5 + i * .2); put(S, mallet([68, 70, 72, 75, 77, 80][i], .7), t, .28, -.5 + i * .2)
hit(40.9, .5); put(S, mallet(92, .5), 40.9, .2)
for i, t in enumerate((43.05, 43.44, 43.62)): put(S, tick(1500 + 200 * i), t, .7); put(S, mallet([75, 80, 84][i], .9), t, .28)
[jingle(44.5 + i * .3, .12, 5) for i in range(5)]; put(S, slide(1.4), 44.5, .25)
hit(45.35, .4); put(S, tick(420), 46.0, 1.2); put(S, tick(2600), 46.05, 1.0); hit(46.06, .8); jingle(46.35, .16, 5)
for i in range(5): t = 46.95 + i * .1; hit(t, 1.0 - .1 * i); put(S, clap(), t, .3); put(S, tick(300), t, .6)
hit(48.1, .4)
for r0, n in ((48.05, 1), (48.52, 3), (48.86, 5), (49.2, 6)):
    for i in range(n): put(S, tick(800 + 120 * i), r0 + i * .05, .32, -.4 + .8 * i / max(1, n)); put(S, slide(.12), r0 + i * .05, .2)
for i in range(5): put(S, tick(1200), 49.87 + i * .05, .45)
for i in range(3): put(S, tick(3000), 50.5 + i * .02, .5)
put(S, whoosh(.5, 600, 4200), 50.45, .25); put(S, whoosh(1.0, 3800, 220, False), 50.9, .34); put(S, mallet(84, .4), 52.06, .2)
for i in range(9): put(S, tick(1500 - 110 * i), 53.03 + i * .054, .45)
put(S, whoosh(.7, 3000, 160, False), 53.05, .2); put(S, slide(.9), 54.0, .5); put(S, whoosh(1.0, 300, 900, False), 54.2, .22); hit(55.25, .55); put(S, slide(.25), 55.2, .6)
put(S, mallet(92, .5), 57.6, .16)
x = T(1.5); ir = np.stack([rng.standard_normal(len(x)), rng.standard_normal(len(x))], 1) * np.exp(-x * 4.6)[:, None]; ir = flt(flt(ir, 'lowpass', 5600), 'highpass', 260); ir /= np.sqrt((ir ** 2).sum(0))
def room(b, w): return b + w * np.stack([fftconvolve(b[:, c], ir[:, c])[:N] for c in (0, 1)], 1)
M, S = room(M, .24), room(S, .26); fd = np.clip((DUR - np.arange(N) / SR) / 1.0, 0, 1)[:, None]
for b, f in ((M, sys.argv[1]), (S, sys.argv[2])): b = (b * fd)[:int(DUR * SR)]; sf.write(f, b / max(1, np.abs(b).max() / .95), SR, subtype='FLOAT')
