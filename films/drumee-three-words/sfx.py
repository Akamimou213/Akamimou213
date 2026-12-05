"""Sound effects for C11 'In three words' (19 s), on the picture's word landings (timeline.json 'words').
Usage: python3 -I sfx.py timeline.json out/sfx.wav. Deterministic (fixed seed).
Black section: a dry thump per word (the three-hit motif). Music stop at 7.26 gets a tape-stop; a reverse swell pulls into the
drop on "Files". Paper section: a bright tick per word, a whip per screen. End: CTA press.
"""
import json, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
TL = json.load(open(sys.argv[1])); OUT = sys.argv[2]; WD = TL['words']
SR = 48000; N = int(SR * TL['duration']); rng = np.random.default_rng(11); out = np.zeros((N, 2))
def put(t, x, gain=1.0, pan=0.0):
    i = int(round(t * SR)); x = x[: N - i]
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    out[i:i + len(x), 0] += x * gain * l * 1.414; out[i:i + len(x), 1] += x * gain * r * 1.414
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def env(n, a=.002, d=.3): t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)
def thump():
    n = int(.25 * SR); t = np.arange(n) / SR; f = 55 + 90 * np.exp(-t / .03)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .001, .08) + bp(rng.uniform(-1, 1, n), 1500, 6000) * env(n, .0005, .01) * .3
def tick():
    n = int(.08 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * 2400 * t) * env(n, .0004, .02) + bp(rng.uniform(-1, 1, n), 3000, 8000) * env(n, .0003, .004) * .5
def click():
    n = int(.05 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * 1900 * t) * env(n, .0003, .005) + bp(rng.uniform(-1, 1, n), 3500, 9000) * env(n, .0002, .003) * .8
def swish(d=.3):
    n = int(d * SR); t = np.arange(n) / SR; return bp(rng.uniform(-1, 1, n), 600, 5000) * np.sin(np.pi * t / d) ** 2 * .7
def tapestop():
    n = int(.35 * SR); t = np.arange(n) / SR; f = 180 * np.exp(-t / .1)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .002, .15)
def swell(d=.9):
    n = int(d * SR); t = np.arange(n) / SR; return bp(rng.uniform(-1, 1, n), 800, 7000) * (t / d) ** 3 * np.minimum(1, (d - t) / .004)
for s in WD['pains']:
    for k, (_, t0) in enumerate(s): put(t0 - .005, thump(), .5, [-.15, 0, .15][k])
put(7.26, tapestop(), .3)
put(8.6 - .9, swell(), .32)
for s in WD['sols']:
    for k, (_, t0) in enumerate(s): put(t0, tick(), .2, [-.25, 0, .25][k])
for t0 in (WD['sols'][0][1][1], 10.7, 13.1): put(t0 - .06, swish(), .16)
put(14.35 - .1, swish(.45), .22)
for k, (_, t0) in enumerate(WD['cta']): put(t0 - .005, thump(), .35, [-.15, 0, .15][k])
put(18.25, click(), .7)
for d, g_, ch in ((.027, .08, 0), (.041, .08, 1)):
    i = int(d * SR); out[i:, ch] += out[:-i, 1 - ch] * g_
sf.write(OUT, out / np.abs(out).max() * .8, SR, subtype='PCM_24'); print('wrote', OUT)
