"""Sound effects for C12 'Not a help desk' (24.2 s), on the picture's events (timeline.json 'beats').
Usage: python3 -I sfx.py timeline.json out/sfx.wav. Deterministic (fixed seed).
Hook: a buzz per notification, a whoosh when the strike sweeps them away. Each beat: a soft pop when the job lands,
a felt-marker scribble for the strike, a whip per screen. End: swish, CTA press.
"""
import json, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
TL = json.load(open(sys.argv[1])); OUT = sys.argv[2]; B = TL['beats']; EN = TL['end']
SR = 48000; N = int(SR * TL['duration']); rng = np.random.default_rng(12); out = np.zeros((N, 2))
def put(t, x, gain=1.0, pan=0.0):
    i = int(round(t * SR)); x = x[: N - i]
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    out[i:i + len(x), 0] += x * gain * l * 1.414; out[i:i + len(x), 1] += x * gain * r * 1.414
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def env(n, a=.002, d=.3): t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)
def buzz(d=.2):
    n = int(d * SR); t = np.arange(n) / SR
    x = bp(np.sign(np.sin(2 * np.pi * 170 * t)) * .5 + np.sin(2 * np.pi * 340 * t) * .5 + rng.uniform(-.3, .3, n), 250, 2500)
    return x * np.minimum(1, t / .01) * np.minimum(1, (d - t) / .03)
def pop():
    n = int(.12 * SR); t = np.arange(n) / SR; f = 320 + 500 * np.exp(-t / .015)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .001, .03)
def scribble(d):
    """Felt marker across paper: band noise with a fast rough tremolo."""
    n = int(d * SR); t = np.arange(n) / SR
    x = bp(rng.uniform(-1, 1, n), 1800, 7000) * (.6 + .4 * np.sin(2 * np.pi * 23 * t) ** 2)
    return x * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .04)
def swish(d=.3):
    n = int(d * SR); t = np.arange(n) / SR; return bp(rng.uniform(-1, 1, n), 600, 5000) * np.sin(np.pi * t / d) ** 2 * .7
def click():
    n = int(.05 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * 1900 * t) * env(n, .0003, .005) + bp(rng.uniform(-1, 1, n), 3500, 9000) * env(n, .0002, .003) * .8
for k, tn in enumerate([.55, .95, 1.35, 1.75, 2.1]): put(tn - .01, buzz(), .26, [-.25, .25][k % 2])
put(B[0]['chore'][2] + .1, swish(.5), .2)
for k, b in enumerate(B):
    if k: put(b['t'] - .06, swish(), .14, [-.2, .2][k % 2])
    for _, t0 in b['job']: put(t0, pop(), .3)
    s0, s1 = b['chore'][2], b['chore'][3]; put(s0, scribble(s1 - s0), .22, .15)
put(EN['t'] - .1, swish(.45), .2)
put(EN['cta'] + 1.0, click(), .7)
for d, g_, ch in ((.027, .08, 0), (.041, .08, 1)):
    i = int(d * SR); out[i:, ch] += out[:-i, 1 - ch] * g_
sf.write(OUT, out / np.abs(out).max() * .8, SR, subtype='PCM_24'); print('wrote', OUT)
