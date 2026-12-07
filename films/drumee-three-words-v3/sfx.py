"""Sound effects for C11 v3 (13.2 s, music only), on the picture's events in timeline.json. Deterministic.
Usage: python3 -I sfx.py timeline.json out/sfx.wav"""
import json, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
TL = json.load(open(sys.argv[1])); OUT = sys.argv[2]; K = TL['card']; EN = TL['end']
SR = 48000; N = int(SR * TL['duration']); rng = np.random.default_rng(11); out = np.zeros((N, 2))
def put(t, x, gain=1.0, pan=0.0):
    i = int(round(max(0, t) * SR)); x = x[: N - i]
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    out[i:i + len(x), 0] += x * gain * l * 1.414; out[i:i + len(x), 1] += x * gain * r * 1.414
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def env(n, a=.002, d=.3): t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)
def pop(f0, d=.035):
    n = int(.14 * SR); t = np.arange(n) / SR; f = f0 + f0 * 1.2 * np.exp(-t / .012)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .001, d)
def click():
    n = int(.05 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * 1900 * t) * env(n, .0003, .005) + bp(rng.uniform(-1, 1, n), 3500, 9000) * env(n, .0002, .003) * .8
def swish(d=.3):
    n = int(d * SR); t = np.arange(n) / SR; return bp(rng.uniform(-1, 1, n), 600, 5000) * np.sin(np.pi * t / d) ** 2 * .7
def scratch(d=.3):
    n = int(d * SR); t = np.arange(n) / SR; return bp(rng.uniform(-1, 1, n), 1500, 7000) * np.sin(np.pi * t / d) ** .5 * .5
def key():   # a soft type tick for the owner's answers
    n = int(.06 * SR); return bp(rng.uniform(-1, 1, n), 1200, 6000) * env(n, .0005, .012)
def thud():
    n = int(.25 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * (90 + 60 * np.exp(-t / .03)) * t) * np.exp(-t / .07)
def bloom():
    n = int(.9 * SR); t = np.arange(n) / SR; f = 70 + 50 * np.exp(-t / .06)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .25) * .8 + bp(rng.uniform(-1, 1, n), 2000, 9000) * env(n, .01, .12) * .35
H0 = TL['hook']
for k, t0 in enumerate(H0['fill']):
    for j in range(3): put(t0 + j * .045, key(), .22, -.15 + .15 * k)
for k in range(3): put(H0['strike'][0] + k * .1, scratch(H0['strike'][1] - H0['strike'][0] + .05), .22, -.2 + .2 * k)
put(H0['out'] - .05, swish(.35), .14)
for s in TL['sets']:
    for k, t0 in enumerate(s['t']): put(t0, pop(660 + 110 * k, .05), .24)
put(TL['price']['t'], pop(560, .06), .24)
put(K['drop'], thud(), .3)
for c in (K['drag'][0], K['create'], K['share'], K['copy']): put(c, click(), .4, .2)
put(K['panel'], pop(720, .05), .14); put(K['plan'] - .08, swish(.3), .12)
put(TL['wall'][0] - .05, swish(.5), .22); put(TL['wall'][1], bloom(), .42)
for _, t0 in EN['words']: put(t0, pop(520, .06), .2)
put(EN['row'] - .05, swish(.35), .1); put(EN['click'], click(), .65)
for d, g_, ch in ((.027, .08, 0), (.041, .08, 1)):
    i = int(d * SR); out[i:, ch] += out[:-i, 1 - ch] * g_
sf.write(OUT, out / np.abs(out).max() * .8, SR, subtype='PCM_24'); print('wrote', OUT)
