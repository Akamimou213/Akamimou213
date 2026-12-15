"""Sound effects for C12 v5 (17.5 s), on the picture's events in timeline.json. Deterministic.
Usage: python3 -I sfx.py timeline.json out/sfx.wav"""
import json, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
TL = json.load(open(sys.argv[1])); OUT = sys.argv[2]; EN = TL['end']
SR = 48000; N = int(SR * TL['duration']); rng = np.random.default_rng(12); out = np.zeros((N, 2))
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
def scratch(d=.35):   # marker strike
    n = int(d * SR); t = np.arange(n) / SR; return bp(rng.uniform(-1, 1, n), 1500, 7000) * np.sin(np.pi * t / d) ** .5 * .5
def thud():
    n = int(.25 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * (90 + 60 * np.exp(-t / .03)) * t) * np.exp(-t / .07)
def bloom():
    n = int(.9 * SR); t = np.arange(n) / SR; f = 70 + 50 * np.exp(-t / .06)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .25) * .8 + bp(rng.uniform(-1, 1, n), 2000, 9000) * env(n, .01, .12) * .35
HK = TL['hook']; CP = (TL['copy'].get('vi') or {}).get('pairs') or [{}] * 3
if HK.get('chips'):                                   # round 1: the scattered "before" chips pop in, then get pulled into the card
    for i, c in enumerate(HK['chips']): put(c, pop(560 + i * 140, .05), .22, (i - 1) * .35)
    put(TL['pairs'][0]['bigT'] - .3, swish(.35), .16)
else: put(HK['strike'][0], scratch(.36), .28)
for i, p in enumerate(TL['pairs']):
    put(p['t'] - .08, swish(.3), .12); put(p['bigT'], pop(620, .05), .2)
    if not (CP[i] if i < len(CP) else {}).get('noStrike'): put(p['strike'][0], scratch(p['strike'][1] - p['strike'][0] + .05), .26)
F, K = TL['files'], TL['chat']
put(F['tile'], pop(520, .07), .3); put(F['morph'][0], swish(.45), .16)
for c in (F['click'], K['create'], K['send']): put(c, click(), .45, .2)
put(TL['swap'][0], swish(.4), .14, -.3); put(K['todo'], pop(760, .05), .2); put(K['chip'], pop(900), .14); put(K['morph'], pop(1150, .03), .16)
put(K['send'] + .05, swish(.35), .14, .3)
n = int(.9 * SR); tt = np.arange(n) / SR; swell = bp(rng.uniform(-1, 1, n), 300, 3000) * (tt / .9) ** 2 * np.exp(-np.maximum(0, tt - .75) / .05) * .6
put(TL['pull'][0], swell, .3)
for i in range(3): put(TL['fold'][1] - .05 + i * .07, pop(700 + i * 120, .05), .16, (i - 1) * .4)
put(TL['merge'][1] - .05, thud(), .45); put(EN['lockup'], pop(600, .06), .16)
put(EN['ctaIn'] - .05, swish(.4), .12); put(EN['click'], click(), .7)
if EN.get('offer'):                                   # round 1: the offer card, the $29 strike, the $1 slam, the renewal line
    oIn, oOne, oAfter = EN['offer']; put(oIn - .05, swish(.4), .14); put(oOne - .35, scratch(.3), .24); put(oOne - .02, thud(), .5); put(oOne, pop(980, .06), .2)
    put(oOne + .12, pop(760, .04), .12); put(oAfter - .1, pop(640, .04), .1)
for d, g_, ch in ((.027, .08, 0), (.041, .08, 1)):
    i = int(d * SR); out[i:, ch] += out[:-i, 1 - ch] * g_
sf.write(OUT, out / np.abs(out).max() * .8, SR, subtype='PCM_24'); print('wrote', OUT)
