"""Sound effects for C13 'Too many tabs' (29.5 s), on the picture's events (timeline.json).
Usage: python3 -I sfx.py timeline.json out/sfx.wav. Deterministic (fixed seed).
Typing ticks on the hook and each verb; a tab 'pop' per new tab, pitch climbing as the bar fills; trackpad clicks while the
cursor goes looking; a suck + bloom when every tab collapses into one; whips per screen; CTA press.
"""
import json, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
TL = json.load(open(sys.argv[1])); OUT = sys.argv[2]; EN = TL['end']
SR = 48000; N = int(SR * TL['duration']); rng = np.random.default_rng(13); out = np.zeros((N, 2))
def put(t, x, gain=1.0, pan=0.0):
    i = int(round(max(0, t) * SR)); x = x[: N - i]
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    out[i:i + len(x), 0] += x * gain * l * 1.414; out[i:i + len(x), 1] += x * gain * r * 1.414
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def env(n, a=.002, d=.3): t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)
def key():
    n = int(.04 * SR); return bp(rng.uniform(-1, 1, n), 2000, 7000) * env(n, .0004, .006)
def pop(f0):
    n = int(.12 * SR); t = np.arange(n) / SR; f = f0 + f0 * 1.5 * np.exp(-t / .012)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .001, .035)
def click():
    n = int(.05 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * 1900 * t) * env(n, .0003, .005) + bp(rng.uniform(-1, 1, n), 3500, 9000) * env(n, .0002, .003) * .8
def swish(d=.3):
    n = int(d * SR); t = np.arange(n) / SR; return bp(rng.uniform(-1, 1, n), 600, 5000) * np.sin(np.pi * t / d) ** 2 * .7
def suck(d=.45):
    n = int(d * SR); t = np.arange(n) / SR; return bp(rng.uniform(-1, 1, n), 700, 6000) * (t / d) ** 3 * np.minimum(1, (d - t) / .004)
def bloom():
    n = int(.9 * SR); t = np.arange(n) / SR; f = 70 + 50 * np.exp(-t / .06)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .25) * .8 + bp(rng.uniform(-1, 1, n), 2000, 9000) * env(n, .01, .12) * .35
def typing(s, t0, rate):
    for k in range(len(s)):
        if s[k] != ' ': put(t0 + k * rate + rng.uniform(0, .01), key(), .12, rng.uniform(-.2, .2))
for s, t0 in TL['hook']: typing(s, max(0, t0), .035)
for k, tb in enumerate(TL['tabs']): put(tb[3], pop(500 * 2 ** (k / 12 * 1.5)), .22, -.3 + .05 * k)
for th in TL['hunt']: put(th, click(), .5, .2)
put(TL['one'], swish(.5), .16)
for k in range(len(TL['tabs'])): put(TL['one'] + .4 + k * .04, key(), .1, -.2 + .04 * k)
put(TL['merge'] - .45, suck(), .35); put(TL['merge'], bloom(), .45); put(TL['land'] + .26, pop(880), .2)
put(TL['shrink'] + .1, swish(.4), .14)
for ph in TL['verbs']:
    for ln in ph:
        for w in ln: put(w[1], key(), .16 if len(w) > 2 else .08, rng.uniform(-.2, .2))
for t0 in TL['verbT'][2:5]: put(t0 - .06, swish(), .14)
put(EN['t'] - .1, swish(.45), .2); put(EN['cta'] + 1.0, click(), .7)
for d, g_, ch in ((.027, .08, 0), (.041, .08, 1)):
    i = int(d * SR); out[i:, ch] += out[:-i, 1 - ch] * g_
sf.write(OUT, out / np.abs(out).max() * .8, SR, subtype='PCM_24'); print('wrote', OUT)
