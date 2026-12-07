"""Sound effects for C11 v5 (VO + music), on the picture's events in timeline.json. Deterministic.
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
# owner's questions: a soft type tick per word; strikes on "Okay"; swish on each upward exit
for k, line in enumerate(TL['pains']):
    for w, t0 in line: put(t0, key(), .2, -.15 + .15 * k)
for k in range(3): put(TL['hook']['strike'][0] + k * .06, scratch(.3), .2, -.2 + .2 * k)
put(TL['hook']['exit'] - .04, swish(.32), .14); put(TL['okay']['exit'] - .04, swish(.32), .12)
# one pop per answer word (pitch climbs through each line)
for L in TL['lines']:
    for k, (w, t0) in enumerate(L['words']): put(t0, pop(620 + 120 * k, .05), .22)
put(TL['stackExit'] - .04, swish(.32), .12)
# the card: tiles land, clicks, toggle, link, rack-focus swap, fold into the icon
for i, k in enumerate(('files', 'chat', 'tasks')): put(K[k], pop(700 + 60 * i, .04), .2, -.3 + .3 * i)   # each tile lights on its word
for i in range(3): put(K['files'] + .04 + i * .08, pop(380 + 40 * i, .03), .12)                            # file rows
put(K['chat'] - .08, swish(.35), .1); put(K['tasks'] - .02, swish(.35), .1)                                  # the body pans
put(K['taskClick'], click(), .38, .2); put(K['tasks'] + .32, pop(760, .05), .16)                             # Create task, the card lands
put(K['swap'] - .12, swish(.3), .12)
for i in range(10): put(K['swap'] + .3 + i * .06, pop(900 + 30 * i, .02), .08, -.4 + .08 * i)              # ten seats
put(K['fold'][0], swish(.45), .16); put(K['fold'][1] - .02, bloom(), .34)
for w, t0 in EN['words']: put(t0, pop(520, .06), .18)
put(EN['row'], swish(.35), .1); put(EN['click'], click(), .6)
for d, g_, ch in ((.027, .08, 0), (.041, .08, 1)):
    i = int(d * SR); out[i:, ch] += out[:-i, 1 - ch] * g_
sf.write(OUT, out / np.abs(out).max() * .8, SR, subtype='PCM_24'); print('wrote', OUT)
