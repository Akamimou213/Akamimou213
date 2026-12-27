"""Original music and effects for the film, synthesised here. 120 BPM, D major (B minor for the trouble). Every effect sits on a picture event.
Usage: python3 -I tools/score.py out/music.wav out/sfx.wav"""
import sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
DUR = 60; SR = 48000; N = SR * (DUR + 3); rng = np.random.default_rng(11); T = lambda d: np.arange(int(d * SR)) / SR; hz = lambda m: 440 * 2 ** ((m - 69) / 12); tau = 2 * np.pi
flt = lambda x, k, f, o=2: sosfilt(butter(o, f, k, fs=SR, output='sos'), x, axis=0)
bus = lambda: np.zeros((N, 2))
def put(b, x, t, g=1., pan=0.):
    i = int(round(t * SR)); x = x[-i:] if i < 0 else x; i = max(i, 0); a = (pan + 1) * np.pi / 4; s = np.stack([x * np.cos(a), x * np.sin(a)], 1) * 1.414 * g; s = s[:N - i]; b[i:i + len(s)] += s
def keys(m, d=1.6, v=.8):                                                  # warm electric piano: two FM pairs
    x = T(d); f = hz(m); e = np.exp(-x * (1.6 + m / 60)); return (np.sin(tau * f * x + v * 1.5 * np.exp(-x * 7) * np.sin(tau * f * x)) + .30 * np.sin(tau * f * 2 * x + v * np.exp(-x * 16) * np.sin(tau * f * 14 * x))) * e * np.minimum(1, x / .003) * np.minimum(1, (d - x) / .05)
def pluck(m, d=.5): x = T(d); f = hz(m); s = sum(np.sin(tau * f * k * x) * np.exp(-x * (5 + 4.5 * k)) / k for k in range(1, 9)); return s * np.minimum(1, x / .002) * .7
def pad(ms, d, a=.3, c=2200):
    x = T(d); s = 0
    for m in ms:
        for q in (-.09, .0, .08): s = s + sum(np.sin(tau * hz(m + q) * k * x + m * k) / k for k in range(1, 9))
    return flt(s, 'lowpass', c) / (len(ms) * 3) * np.minimum(1, x / a) * np.minimum(1, (d - x) / .25)
def bass(m, d=.42): x = T(d); f = hz(m); return np.tanh(1.7 * (np.sin(tau * f * x) + .45 * np.sin(tau * 2 * f * x) + .2 * np.sin(tau * 3 * f * x))) * np.minimum(1, x / .005) * np.exp(-x * 2.2) * np.minimum(1, (d - x) / .04)
def kick(): x = T(.36); return np.tanh(2 * np.sin(tau * np.cumsum(46 + 120 * np.exp(-x * 34)) / SR) * np.exp(-x * 8)) + .2 * flt(rng.standard_normal(len(x)), 'highpass', 3000) * np.exp(-x * 400)
def clap(): x = T(.28); n = flt(rng.standard_normal(len(x)), 'bandpass', [950, 5200]); return n * sum(np.exp(-np.maximum(0, x - o) * (150 if o < .02 else 26)) * (x >= o) for o in (0, .010, .021)) * .55
def snap(): x = T(.14); return flt(rng.standard_normal(len(x)), 'bandpass', [1700, 3400]) * np.exp(-x * 60)
def hat(d=.05): x = T(d); return flt(rng.standard_normal(len(x)), 'highpass', 8000) * np.exp(-x * 4 / d)
def tom(f=95): x = T(.45); return np.tanh(1.9 * np.sin(tau * np.cumsum(f * (1 + .9 * np.exp(-x * 26))) / SR) * np.exp(-x * 8))
def boom(): x = T(1.5); return np.tanh(2.4 * np.sin(tau * np.cumsum(34 + 90 * np.exp(-x * 16)) / SR) * np.exp(-x * 2.9)) + .35 * flt(rng.standard_normal(len(x)), 'lowpass', 1500) * np.exp(-x * 26)
def crash(): x = T(2.2); return flt(rng.standard_normal(len(x)), 'highpass', 4500) * np.exp(-x * 2.3) * .5
def tick(f=2400): x = T(.05); return np.sin(tau * f * x) * np.exp(-x * 130) + .5 * flt(rng.standard_normal(len(x)), 'highpass', 3000) * np.exp(-x * 220)
def paper(): x = T(.16); return flt(rng.standard_normal(len(x)), 'bandpass', [500, 5200]) * np.exp(-x * 34) + .8 * np.sin(tau * 120 * x) * np.exp(-x * 40)
def bub(f=500, up=1.9, d=.11): x = T(d); return np.sin(tau * np.cumsum(f * up ** (x / d)) / SR) * np.sin(np.pi * x / d) ** .7
def whoosh(d, f0, f1, up=True):
    x = T(d); n = rng.standard_normal(len(x)); o = np.zeros(len(x)); K = 24; L = len(x) // K + 1
    for k in range(K): c = f0 * (f1 / f0) ** (k / K); o += flt(n, 'bandpass', [c * .7, min(c * 1.4, 20000)], 1) * np.exp(-.5 * ((np.arange(len(x)) - (k + .5) * L) / (L * .7)) ** 2)
    return o * ((x / d) ** 1.8 * np.minimum(1, (d - x) / .04) if up else np.sin(np.pi * (x / d) ** .6) ** 2)
def rise(d, m0, m1): x = T(d); f = hz(m0 + (m1 - m0) * (x / d) ** 1.6); return flt(sum(np.sin(k * tau * np.cumsum(f) / SR) / k for k in (1, 2, 3, 4)), 'lowpass', 3500) * (x / d) ** 2 * .4
M, D, S = bus(), bus(), bus()                                              # tonal bed, drums, effects
CH = [(38, [62, 66, 69, 73]), (45, [61, 64, 69, 73]), (35, [62, 66, 71, 74]), (43, [62, 67, 71, 74])]; KT = []
def K(t, g=1.): put(D, kick(), t, .75 * g); KT.append((t, g))
def H(t, g=1.): put(S, boom(), t, .62 * g)
# 0: three people at a table. Warm, close, a finger snap
for i, (t, m) in enumerate([(0, 62), (.5, 66), (1, 69), (1.5, 74), (2, 73), (2.5, 69), (3, 67), (3.5, 71), (4, 74), (4.25, 78), (4.5, 76), (4.75, 73), (5, 74), (5.25, 78), (5.5, 81), (5.75, 78), (6, 76), (6.25, 78)]): put(M, keys(m, 1.8, .7), t, .22, .25 * (-1) ** i)
for t, c in ((0, 0), (2, 2), (3, 3), (4, 0), (5, 1), (6, 3)): put(M, keys(CH[c][0] + 12, 2.2, .5), t, .30); put(M, pad(CH[c][1], 2.2 if t in (0, 4) else 1.2, .3, 1300), t, .10)
for i in range(6): put(D, snap(), .5 + i, .30 if i > 1 else .2)
for i in range(8): put(D, hat(), 4 + i * .25 + .125, .10, .4)
for i in range(8): put(D, tom(90 + i * 9), 6.05 + i * .0625, .05 + .03 * i, .4 * (-1) ** i)
K(6.55); H(6.55, 1.); put(D, crash(), 6.55, .32); put(M, pad([50, 57, 62, 66, 69, 74], 1.8, .02, 3600), 6.55, .5); put(M, bass(26, 1.6), 6.55, .5)
for t in (7.05, 7.3): put(D, clap(), t, .3)
H(7.45, .55)
for i in range(24): put(M, pluck([62, 66, 69, 74, 78, 81][i % 6] + 12 * (i // 12), .3), 8.5 + i * .0625, .12 + .008 * i, .5 * (-1) ** i)
for i in range(3): K(8.5 + i * .5, .7)
for i in range(6): put(D, clap(), 9.25 + i * .125, .10 + .03 * i)
# 10: trouble. B minor, a clock, a bass that will not settle
for i in range(27):
    t = 10 + i * .25; put(M, bass([35, 35, 47, 35, 34, 34, 46, 34][(i // 1) % 8] if i < 16 else 33 + (i % 2) * 12, .2), t, .32); put(D, tick(1500 if i % 4 == 0 else 2300), t, .12, .3 * (-1) ** i)
    if i % 2: put(D, hat(), t, .13, -.3)
for t, c in ((10, [59, 62, 66]), (12, [58, 62, 65]), (14, [57, 60, 64]), (15.25, [57, 61, 67])): put(M, pad(c, 2.1 if t < 14 else 1.3, .15, 1500), t, .19)
for i in range(28): put(D, tom(70 + i * 5), 15 + i * .0625, .04 + .010 * i, .4 * (-1) ** i)
put(S, rise(1.75, 47, 78), 16.75, .32); put(S, whoosh(1.7, 200, 7000), 16.8, .30)
# 18.5: honestly... then almost nothing
put(M, keys(47, 3, .4), 18.5, .28); put(M, keys(59, 2.6, .4), 18.5, .2)
for i, (t, m) in enumerate([(21, 66), (21.75, 69), (22.5, 73), (23, 71), (23.75, 62)]): put(M, keys(m, 2.6, .35), t, .22, .3 * (-1) ** i)
put(M, pad([43, 50, 59], 3.6, 1.2, 700), 20.9, .20)
# 24.5: bring them back
for t, c in ((24.5, 3), (25.5, 1), (26.5, 1)): put(M, pad([CH[c][0] + 12] + CH[c][1], 1.05, .1, 2600), t, .26); put(M, bass(CH[c][0], .9), t, .36)
for i in range(12): put(M, pluck(CH[3 if i < 4 else 1][1][i % 4] + 12, .4), 24.5 + i * .25, .13 + .01 * i, .5 * (-1) ** i)
for i in range(4): K(24.5 + i * .5, .6); put(D, clap(), 24.75 + i * .5, .16)
for i in range(20): put(D, tom(80 + i * 6), 26.25 + i * .0625, .04 + .012 * i, .4 * (-1) ** i)
put(S, whoosh(1.0, 300, 6500), 27.0, .34); H(28.0, 1.1); put(D, clap(), 28.0, .35)
# 29: the drop
A = [0, 3, 6, 10, 12, 14]
def groove(t0, t1, lead=1., drums=1.):
    for i in range(int(round((t1 - t0) / .125))):
        t = t0 + i * .125; e = i % 16; r0, ch = CH[(i // 16) % 4]
        if e % 4 == 0 and drums: K(t, .95 * drums)
        if e in (4, 12) and drums: put(D, clap(), t, .42 * drums)
        if e % 4 == 2 and drums: put(D, hat(.09), t, .24 * drums, .25)
        elif e % 2 and drums: put(D, hat(.03), t, .09 * drums, -.3)
        if e in (0, 3, 6, 8, 11, 14): put(M, bass(r0 + (12 if e in (6, 14) else 0), .3), t, .46)
        if e in A: put(M, pluck(ch[(e * 3 + i // 16) % 4] + 12, .5), t, .20 * lead, .5 * (-1) ** e); put(M, keys(ch[(e + 1) % 4], .7), t, .11 * lead, -.3)
        if e == 0: put(M, pad([r0 + 12] + ch, 2.05, .03, 3300), t, .30)
put(D, crash(), 29, .42); H(29, .9); groove(29, 37); groove(37, 39.5, 1.3)
for i, m in enumerate((74, 78, 81, 78, 83, 86)): put(M, keys(m, 1.3), 31 + i, .24, .2 * (-1) ** i); put(M, pluck(m + 12, .5), 31 + i, .16); H(31 + i, .3)
for i in range(8): put(D, clap(), 38.5 + i * .125, .08 + .03 * i)
put(D, crash(), 39.5, .25)
# 40: playful, room for the joke
for i in range(34):
    t = 40 + i * .125; e = i % 16; r0, ch = CH[(i // 16 + 3) % 4]
    if e in (0, 6, 8, 14): K(t, .75); put(M, bass(r0, .25), t, .42)
    if e in (4, 12): put(D, clap(), t, .3); put(D, snap(), t, .3)
    if e % 4 == 2: put(M, pluck(ch[(i // 4) % 4] + 12, .22), t, .22, .3); put(D, hat(), t, .14)
H(41.5, .9); put(M, pad([50, 57, 62, 66, 69], .7, .01, 4200), 41.5, .45); put(D, crash(), 41.5, .2)
# 44.6: lights down
put(M, pad([35, 47, 54, 59], 4.9, .6, 800), 44.6, .34)
for i, t in enumerate((45, 46, 47, 48)): K(t, .55); put(D, snap(), t + .5, .25); put(M, bass(35 if i < 2 else 31, .8), t, .34)
for i, m in enumerate((71, 66, 74, 73, 71, 67, 66, 62)): put(M, keys(m, 1.5, .4), 45 + i * .5, .13, .4 * (-1) ** i)
put(S, whoosh(.95, 250, 7500), 48.55, .36)
# 49.5: go
for i, t in enumerate((49.5, 50.5, 51.5)):
    K(t); H(t, .95); put(D, crash(), t, .32); put(D, clap(), t, .4); put(M, pad([[43, 55, 62, 67, 71], [45, 57, 61, 64, 69], [47, 59, 62, 66, 74]][i], .95, .01, 4500), t, .5); put(M, bass([31, 33, 35][i], .9), t, .5)
    for q in range(4): put(D, tom(110 + 25 * q + 20 * i), t + .5 + q * .125, .14 + .03 * q, .3 * (-1) ** q)
put(S, rise(1.0, 57, 81), 52.5, .3); put(S, whoosh(1.0, 300, 7500), 52.5, .3)
for i in range(16): put(D, clap(), 52.5 + i * .0625, .04 + .018 * i)
put(D, crash(), 53.5, .4); H(53.5, .7); groove(53.5, 56.5, 1.35)
for i, m in enumerate((86, 85, 81, 78, 81, 86)): put(M, keys(m, 1.4), 53.5 + i * .5, .20, .2 * (-1) ** i)
for i in range(8): put(D, clap(), 56.5 + i * .0625, .08 + .03 * i)
K(57); H(57, 1.0); put(D, crash(), 57, .4); put(M, bass(26, 2.4), 57, .5)
for i, m in enumerate((38, 50, 57, 62, 66, 69, 74, 78)): put(M, keys(m, 3.2), 57 + i * .02, .26, -.5 + i * .14)
put(M, pad([50, 57, 62, 66, 69, 74], 3.4, .05, 2600), 57, .34)
for t, m in ((57.75, 81), (58.0, 86), (58.25, 90)): put(M, keys(m, 1.8), t, .16, .25)
# ---- effects on the picture
put(S, bub(420), .02, .3); put(S, bub(620), 1.52, .5)
H(3.02, .3); put(S, tick(700), 3.02, .5)
for n in range(5): put(S, bub(520 + 110 * n, 1.7), 4.02 + n * .42, .34, -.5 + n * .25); put(S, bub(800 + 60 * n, .7), 4.5 + n * .42, .22, -.3 + n * .2)
put(S, whoosh(.3, 400, 3000), 6.28, .25)
for n in range(22): put(S, bub(430 + 34 * n, 1.8, .08), 8.58 + n * .062, .26, .7 * (-1) ** n)
put(S, whoosh(1.3, 200, 2600, False), 8.6, .22); put(S, whoosh(.5, 500, 5500), 9.75, .4)
for n, t in enumerate((10, 10.75, 11.5, 12.25, 13)): put(S, whoosh(.36, 900, 3800, False), t - .12, .34, .4); put(S, paper(), t + .30, .5); put(S, np.sin(tau * (190 - n * 12) * T(.16)) * np.exp(-T(.16) * 22), t + .34, .55); put(S, np.sin(tau * (150 - n * 10) * T(.2)) * np.exp(-T(.2) * 20), t + .43, .5)
for n, t in enumerate((14.0, 14.5, 15.0, 15.25, 15.5, 15.75, 15.88, 16.0, 16.12, 16.25, 16.37, 16.5)): put(S, paper(), t, 1.0, .3); put(S, tom(75), t, .5); put(S, pluck(78 + n, .25), t, .24, .3); put(S, bub(500 + 40 * n), t - .08, .25)
for n in range(26): put(S, bub(500 + 22 * n, 1.6, .06), 16.78 + n * .062, .16, .8 * (-1) ** n)
for n in range(20): put(S, tick(1900 - 45 * n), 18.62 + n * .042, .30, .7 * (-1) ** n)
for n in range(14): put(S, bub(900 - 40 * n, .5, .06), 20.52 + n * .018, .16, .6 * (-1) ** n)
for q in (-.5, .5): put(S, bub(380, 1.6), 20.8, .3, q)
for n in range(14): put(S, bub(480 + 40 * n, 1.6, .08), 24.66 + n * .12, .26, .6 * (-1) ** n)
for n in range(16): put(S, bub(1500 - 40 * n, .6, .07), 26.45 + n * .028, .26, .4 * (-1) ** n)
put(S, whoosh(.55, 2600, 300, False), 27.45, .35); put(S, bub(360, 2.6, .16), 28.14, .6, .3); put(S, tick(1800), 28.46, .3, .3); put(S, whoosh(.5, 300, 5000), 28.6, .3)
for n in range(6): put(S, pluck([62, 66, 69, 74, 78, 81][n], .5), 29.14 + n * .055, .32, -.5 + n * .2)
put(S, bub(1100, .45, .28), 29.6, .3, .5); put(S, tom(120), 29.92, .4, .5); put(S, whoosh(.5, 500, 5200), 30.55, .3)
tap = lambda t, g=1.: (put(S, tick(1250), t, .75 * g, .3), put(S, np.sin(tau * 210 * T(.07)) * np.exp(-T(.07) * 60), t, .6 * g, .3))   # a fingertip on glass
for t in (31.05, 31.72, 32.03, 33.76, 34.05, 34.7, 35.7, 36.05): tap(t)
for n in range(12): put(S, tick(2100 + 90 * (n % 4)), 30.57 + n * .034, .20, .3)                                     # typing
put(S, whoosh(.28, 700, 5200, False), 31.07, .34, .2); put(S, bub(640, 1.9), 31.1, .5, .2)                          # sent
put(S, whoosh(.24, 2600, 700, False), 31.74, .28, .3); put(S, whoosh(.4, 500, 3600, False), 32.1, .32, .1); put(S, bub(880, 1.5), 32.46, .45)                # shared
for m, d in ((88, 0), (93, .085)): put(S, keys(m, .9), 33.0 + d, .42, .2)                                           # the answer
put(S, whoosh(.2, 900, 3600, False), 33.78, .26, .3); put(S, bub(700, 1.6), 34.12, .5, .1); put(S, whoosh(.26, 400, 2400, False), 34.72, .28, .3)
put(S, tom(150), 35.14, .7, .2); put(S, pluck(83, .4), 35.14, .3, .2); put(S, whoosh(.3, 400, 4200, False), 35.72, .32, .2); put(S, bub(520, 1.9), 36.07, .5, .2)
put(S, whoosh(.7, 300, 4200, False), 36.7, .34); put(S, whoosh(1.9, 260, 2400, False), 36.9, .16); put(S, whoosh(.45, 700, 5000), 38.5, .3)
for n in range(16): put(S, bub(520 + 45 * n, 1.7, .07), 38.72 + n * .018, .22, .6 * (-1) ** n)
put(S, whoosh(.5, 400, 4600), 39.5, .3); put(S, tom(90), 41.05, .6, .3); put(S, bub(300, 1.6), 41.05, .4, .3)
for n, t in enumerate((42.25, 42.5, 42.75, 43.0, 43.25, 43.5, 43.75, 44.0, 44.12, 44.25)): put(S, tom(85 + 9 * n), t + .32, .55, .5 * (-1) ** n); put(S, pluck([74, 76, 78, 81, 83, 86, 88, 90, 93, 95][n], .3), t + .32, .22, .5 * (-1) ** n)
put(S, whoosh(.55, 4200, 250, False), 44.6, .36)
for n in range(5): put(S, bub(480 + 60 * n), 45.3 + n * .09, .28, -.4); t = 46.72 + n * .14; put(S, tick(2800), t, .7, -.3); put(S, pluck([86, 83, 81, 78, 74][n], .4), t, .32, -.2 + n * .1); put(S, whoosh(.4, 500, 3000, False), t, .16, .2); put(S, tom(110 - 8 * n), t + .42, .34, .4)
put(S, bub(420, 1.7), 47.02, .4, .3); put(S, whoosh(.9, 900, 220, False), 47.6, .28, -.5)
for n in range(16): put(S, bub(480 + 40 * n, 1.7, .07), 52.82 + n * .03, .2, .6 * (-1) ** n)
put(S, whoosh(.45, 3500, 400, False), 54.42, .4); H(54.72, .6); put(D, clap(), 54.72, .3)
put(S, bub(1100, .45, .26), 56.76, .3, -.3); put(S, tick(1700), 57.9, .25)
# the bed breathes with the kick
g = np.ones(N)
for t, a in KT: i = int(t * SR); L = int(.26 * SR); u = np.arange(L) / L; g[i:i + L] = np.minimum(g[i:i + L], 1 - .55 * a * (1 - u) ** 1.6)
M = np.stack([flt(M[:, c], 'highpass', 32) for c in (0, 1)], 1) * g[:, None]
x = T(1.8); ir = np.stack([rng.standard_normal(len(x)), rng.standard_normal(len(x))], 1) * np.exp(-x * 3.8)[:, None]; ir = flt(flt(ir, 'lowpass', 6500), 'highpass', 300); ir /= np.sqrt((ir ** 2).sum(0))
room = lambda b, w: b + w * np.stack([fftconvolve(b[:, c], ir[:, c])[:N] for c in (0, 1)], 1)
B = room(M, .28) + room(D, .10); S = room(S, .22); fd = np.clip((DUR - np.arange(N) / SR) / .9, 0, 1)[:, None]
for b, f in ((B, sys.argv[1]), (S, sys.argv[2])): b = (b * fd)[:DUR * SR]; sf.write(f, b / max(1, np.abs(b).max() / .95), SR, subtype='FLOAT')
