"""Sound effects for C10 v5 (33.5 s), on the picture's events in timeline.json. Deterministic.
Usage: python3 -I sfx.py timeline.json out/sfx.wav"""
import json, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
TL = json.load(open(sys.argv[1])); OUT = sys.argv[2]; ST = TL['stage']; EN = TL['end']
SR = 48000; N = int(SR * TL['duration']); rng = np.random.default_rng(10); out = np.zeros((N, 2))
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
def tick(): n = int(.03 * SR); return bp(rng.uniform(-1, 1, n), 2500, 8000) * env(n, .0002, .004)
def swish(d=.3):
    n = int(d * SR); t = np.arange(n) / SR; return bp(rng.uniform(-1, 1, n), 600, 5000) * np.sin(np.pi * t / d) ** 2 * .7
def thud(f=90):
    n = int(.25 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * (f + 60 * np.exp(-t / .03)) * t) * np.exp(-t / .07)
def ding(f=1320):
    n = int(.6 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2.01 * t)) * env(n, .002, .18) * .6
def bloom():
    n = int(.9 * SR); t = np.arange(n) / SR; f = 70 + 50 * np.exp(-t / .06)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .25) * .8 + bp(rng.uniform(-1, 1, n), 2000, 9000) * env(n, .01, .12) * .35
def off():
    n = int(.35 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * (220 * np.exp(-t / .08) + 50) * t) * np.exp(-t / .09) * .8
for k, p in enumerate(ST['notifs']):
    if p >= 0: put(p, pop(900 + 90 * k), .24, -.3 + .2 * k); put(p, thud(150), .12)
put(ST['phoneOut'][0], swish(.4), .15, -.4); put(ST['btnIn'], swish(.4), .14, .4); put(ST['btnClick'], click(), .55, .2); put(ST['morph'][0], swish(.45), .2)
n = len(TL['copy']['en']['space'])
for i in range(n): put(ST['type'][0] + (ST['type'][1] - ST['type'][0]) * i / n, tick(), .25, .3)
for i, t in enumerate(ST['team']): put(t, pop(800 + 80 * i, .03), .18, .2)
put(ST['create'], click(), .5, .2); put(ST['toMain'][0], swish(.35), .1)
put(ST['drag'][0], tick(), .2); put(ST['drop'], thud(120), .3); put(ST['drop'] + .02, pop(640, .05), .2)
for t in ST['msgs']: put(t, pop(1000, .03), .18)
put(ST['hover'], tick(), .2); put(ST['createTask'], click(), .5, .2); put(ST['todo'], pop(760, .05), .24)
put(ST['linkOut'][0], swish(.35), .15, -.4); put(ST['chipIn'], pop(620, .07), .28); put(ST['expiry'], ding(), .22)
put(ST['chipOut'][0], swish(.35), .14, -.4); put(ST['mini'][0], swish(.3), .1); put(ST['mainBack'], swish(.35), .12)
put(ST['open'], click(), .4, .1); put(ST['join'], ding(1050), .2); put(ST['ninaTap'], click(), .4, .1)
put(ST['mainOut'][0], swish(.3), .12)
for i, t in enumerate(ST['tools']): put(t, pop(700 + 60 * i, .035), .2, -.4 + .16 * i)
put(ST['fold'][0], swish(.4), .2); put(ST['fold'][1], bloom(), .35)
put(ST['teamOut'][0], swish(.35), .12); put(ST['phoneIn'][0], swish(.35), .12); put(ST['off'], off(), .45); put(ST['phoneOut2'][0], swish(.35), .12)
for i, t in enumerate(ST['ticks']): put(t, click(), .45, -.2 + .2 * i); put(t + .05, pop(1100 + 120 * i, .04), .2)
put(ST['toIcon'][0], swish(.45), .2); put(ST['toIcon'][1], pop(520, .08), .3)
put(EN['lockup'][0], pop(600, .06), .16); put(EN['ctaIn'], swish(.4), .12); put(EN['click'], click(), .7)
for d, g_, ch in ((.027, .08, 0), (.041, .08, 1)):
    i = int(d * SR); out[i:, ch] += out[:-i, 1 - ch] * g_
sf.write(OUT, out / np.abs(out).max() * .8, SR, subtype='PCM_24'); print('wrote', OUT)
