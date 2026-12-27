"""Original score and effects for the Drumee mobile launch, synthesised here. 120 BPM, F major: dry drums, plucks, short organ chords, round bass.
Every effect sits on a picture event of film.js. Usage: python3 -I score.py music.wav sfx.wav"""
import sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve, lfilter
DUR = 41.0; SR = 48000; N = int(SR * (DUR + 3))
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
PR = [(29, [65, 69, 72, 76]), (24, [64, 67, 72, 76]), (26, [65, 69, 72, 77]), (34 - 12, [65, 70, 74, 77])]; bar = lambda t: PR[int(t / 2 + 1e-6) % 4]
RIFF = [0, 2, 3, 1, 3, 2, 0, 3]
def groove(a, b, lvl=1., hats=True, claps=True, chords=True, lead=True):
    for i in range(int(round((b - a) / .125))):
        t = a + i * .125; e = int(round(t / .125)) % 16; bs, ch = bar(t)
        if e in (0, 4, 8, 12): put(M, kick(), t, .74 * lvl)
        if claps and e in (4, 12): put(M, clap(), t, .40 * lvl)
        if hats and e % 2 == 0: put(M, shaker(), t, (.18 if e % 4 == 2 else .08) * lvl, .3)
        if e in (0, 3, 6, 10, 13): put(M, bass(bs + 12, .24), t, .50 * lvl)
        if chords and e in (2, 6, 11, 14): put(M, organ(ch[:3]), t, .20 * lvl, -.15)
        if lead and e % 2 == 0: put(M, mallet(ch[RIFF[e // 2]] + (12 if e in (6, 14) else 0), .7), t, .19 * lvl, .45 * (-1) ** (e // 2)); put(M, string(ch[RIFF[e // 2]], .5), t, .10 * lvl, -.3)
# hook: the five apps nag, a dry pulse waits
put(M, thud(), 1.0, .8)
for i in range(4, 12): put(M, kick(), i * .25, (.42 if i % 2 == 0 else .16)); put(M, string(53 if i % 4 else 41, .3), i * .25, .20)
for i in range(4): put(M, shaker(), 2.5 + i * .125, .10 + .05 * i)
groove(3.0, 5.5, .95, lead=False); put(M, bowed([53, 60, 65], 1.6, .7), 5.5, .10); put(M, kick(), 6.5, .5); put(M, bass(41, .4), 6.5, .35)
for i in range(5): put(M, kick(), 7.0 + i * .25, .45); put(M, bass([41, 41, 38, 38, 34][i], .22), 7.0 + i * .25, .4)
groove(8.25, 16.25, .95); groove(16.5, 21.25, 1.); groove(21.5, 27.25, 1.06)
for a in (21.5, 23.5, 25.5): put(M, bowed(bar(a + .01)[1][:3], 2.1, .4), a, .13)
# the link is out: half of the band leaves, the clock ticks, one breath of silence before the bite
for i in range(6): t = 27.5 + i * .5; put(M, string(bar(t)[1][i % 4], .8), t, .26, .3); put(M, tick(1800 if i % 2 else 1300), t, .15)
put(M, kick(), 27.5, .55); put(M, bass(41, 1.2), 27.5, .4); put(M, kick(), 28.6, .6); put(M, bass(38, 1.4), 28.6, .4); put(M, bowed([62, 65, 69], 2.0, 1.0), 28.8, .12)
groove(31.0, 34.0, 1.06)
for t, c, b in ((35.0, [60, 65, 69], 29), (35.5, [60, 64, 67], 24), (36.0, [62, 65, 70], 34)): put(M, kick(), t, .85); put(M, clap(), t, .3); put(M, organ(c, .45), t, .34); put(M, bass(b + 12, .5), t, .55)
for i in range(6): put(M, mallet([65, 69, 72, 74, 77, 81][i], .8), 36.5 + i * .125, .17, -.4 + i * .16)
put(M, bowed([53, 60, 65, 69], 1.6, .5), 34.0, .12); put(M, bowed([58, 62, 65], 1.9, .4), 36.4, .13)
for i in range(4): put(M, shaker(), 37.3 + i * .125, .1 + .06 * i)
put(M, kick(), 38.3, .95); put(M, thud(), 38.3, .5); put(M, bass(41, 2.0), 38.3, .5); put(M, bowed([53, 60, 65, 69, 72], 2.6, .15), 38.3, .22)
for i, m in enumerate([53, 60, 65, 69, 72, 77]): put(M, mallet(m, 2.4), 38.3 + i * .025, .26, -.4 + i * .16); put(M, string(m, 2.), 38.3 + i * .025, .12)
# --- effects, on the picture
for j, (t0, g) in enumerate(((1.2, .4), (1.75, .5))):
    for i in range(5): put(S, pop([84, 86, 88, 91, 93][i]), t0 + i * .09, g, -.5 + i * .25)
put(S, boing(74), 2.02, .28); put(S, whoosh(.3, 500, 3000), 2.2, .25); put(S, boing(67), 2.45, .35)
for i in range(5): put(S, chomp(1 + i * .1), 3.0 + i * .5, .95); put(S, boing(62 + i * 2, .2), 3.27 + i * .5, .13)
put(S, gulp(), 5.58, .55); put(S, slide(.2), 5.75, .3); put(S, whoosh(.45, 3200, 400, False), 6.0, .3); put(S, pop(72, .14), 6.32, .6); put(S, whoosh(.5, 300, 4200), 6.3, .4)
for i in range(5): put(S, boing(69 + i * 2, .16), 6.72 + i * .25, .2); put(S, tap(), 7.0 + i * .25, .7, -.5 + i * .25); put(S, pop([77, 81, 84, 86, 89][i], .16), 7.0 + i * .25, .6, -.5 + i * .25)
for t in (9.6, 10.45, 13.0, 15.35, 16.35, 17.9, 21.4, 28.6): put(S, tap(), t, 1.0); put(S, pop(76, .1), t + .015, .3)
put(S, whoosh(.25, 700, 2600, False), 9.65, .16); put(S, whoosh(.5, 300, 3800), 10.45, .35)
for i in range(7): put(S, slide(.2), 10.97 + i * .2, .5, .4 * (-1) ** i); put(S, pop([72, 74, 77, 79, 81, 84, 86][i], .14), 11.0 + i * .2, .42, .4 * (-1) ** i)
put(S, whoosh(.35, 600, 3000, False), 13.02, .24)
for t in np.arange(13.75, 15.0, 1.25 / 41): put(S, key(), t + rng.uniform(-.006, .006), rng.uniform(.30, .5), rng.uniform(-.35, .35))
put(S, whoosh(.28, 900, 5200), 15.36, .34); put(S, pop(84, .14), 15.5, .5)
for i, m in enumerate((72, 77, 81)): put(S, mallet(m, .7), 16.5 + i * .09, .34)
put(S, mallet(77, .4), 17.92, .2); put(S, mallet(72, .5), 18.0, .2); put(S, whoosh(.4, 2600, 400, False), 17.95, .22)
for i in range(3): put(S, tap(), 18.6 + i * .5, .8, -.2); put(S, pop([74, 77, 81][i], .15), 18.62 + i * .5, .45); put(S, whoosh(.45, 500, 3600), 20.05 + i * .12, .2, -.3 + i * .3); put(S, pop([81, 84, 88][i], .12), 20.55 + i * .12, .36, i * .25)
put(S, whoosh(.35, 600, 3000, False), 21.42, .22); put(S, pop(69, .16), 21.98, .35)
SEAT = [22.3, 22.9, 23.4, 23.8, 24.1, 24.4, 24.65, 24.9, 25.1, 25.3, 25.5, 25.7]; UP = [65, 67, 69, 72, 74, 77, 79, 81, 84, 86, 89, 91]
for i, t in enumerate(SEAT): put(S, pop(UP[i], .14), t, .5, -.3); put(S, chomp(.8), t + .52, .52, .25)
put(S, gulp(), 26.4, .35); put(S, whoosh(.4, 600, 3000, False), 27.3, .22)
put(S, whoosh(.5, 300, 5200), 28.62, .45, .3); put(S, boing(72, .4), 28.7, .3, .4)
put(S, whoosh(.42, 400, 2800), 30.2, .3); put(S, chomp(1.35), 31.0, 1.2); put(S, thud(), 31.0, .7); put(S, gulp(), 31.4, .45)
for i, t in enumerate((32.5, 33.0, 33.5)): put(S, tap(), t, 1.0); put(S, mallet([77, 81, 84][i], .4), t + .02, .3)
put(S, whoosh(.45, 3000, 350, False), 34.1, .32); put(S, pop(74, .16), 34.36, .5); put(S, tap(), 34.6, .8)
put(S, boing(70, .3), 37.8, .4); put(S, whoosh(.5, 400, 3600), 37.8, .28); put(S, tap(), 38.3, .9); put(S, pop(89, .1), 39.22, .4)
x = T(1.1); ir = np.stack([rng.standard_normal(len(x)), rng.standard_normal(len(x))], 1) * np.exp(-x * 6.5)[:, None]; ir = flt(flt(ir, 'lowpass', 6500), 'highpass', 300); ir /= np.sqrt((ir ** 2).sum(0))
def room(b, w): return b + w * np.stack([fftconvolve(b[:, c], ir[:, c])[:N] for c in (0, 1)], 1)
for a, b, g in ((30.58, 30.99, .12),): i, j = int(a * SR), int(b * SR); M[i:j] *= np.linspace(1, g, j - i)[:, None]
M, S = room(M, .16), room(S, .14); fd = np.clip((DUR - np.arange(N) / SR) / .8, 0, 1)[:, None]
for b, f in ((M, sys.argv[1]), (S, sys.argv[2])):
    b = (b * fd)[SR:int(DUR * SR)]                                # the film opens at 1 s of the timeline
    sf.write(f, b / max(1, np.abs(b).max() / .95), SR, subtype='FLOAT')
