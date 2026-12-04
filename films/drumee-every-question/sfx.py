"""Sound effects for C09 'Every question ends with you', placed on the picture's beats (timeline.json).
Usage: python3 -I sfx.py timeline.json out/sfx.wav
Music is the user's ElevenLabs edit (music_edit.py); this file carries what the picture does: a phone buzz and a soft ping per
notification, the pile being sucked in (it ends exactly on the music's stop), a soft bloom when the panel opens on the downbeat,
a tick per row, a click per tab, the end card swish, the CTA press on the final chord. Deterministic (fixed seed).
"""
import json, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

TL = json.load(open(sys.argv[1])); OUT = sys.argv[2]
SR = 48000; DUR = TL['duration']; N = int(SR * DUR); B = TL['beats']
rng = np.random.default_rng(9)
out = np.zeros((N, 2))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)

def put(t, x, gain=1.0, pan=0.0):
    i = int(round(t * SR))
    if i < 0: x = x[-i:]; i = 0
    x = x[: N - i]
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    out[i:i + len(x), 0] += x * gain * l * 1.414; out[i:i + len(x), 1] += x * gain * r * 1.414
def sos(kind, f, o=2): return butter(o, f, kind, fs=SR, output='sos')
def bp(x, a, b): return sosfilt(sos('band', [a, b]), x)
def hp(x, f): return sosfilt(sos('high', f), x)
def env(n, a=.002, d=.3):
    t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)

def buzz(d=.2):
    """Phone vibration on a table: a 170 Hz motor with rattle harmonics, gated, audible on small speakers."""
    n = int(d * SR); t = np.arange(n) / SR
    x = np.sign(np.sin(2 * np.pi * 170 * t)) * .5 + np.sin(2 * np.pi * 340 * t) * .5
    x = bp(x + rng.uniform(-.3, .3, n), 250, 2500)
    return x * np.minimum(1, t / .01) * np.minimum(1, (d - t) / .03)
def ping(m):
    n = int(.5 * SR); t = np.arange(n) / SR
    return sum(a * np.sin(2 * np.pi * hz(m) * k * t) * np.exp(-t / (.18 / k)) for k, a in [(1, 1), (2, .25), (3, .08)]) * np.minimum(1, t / .002)
def suck(d=.34):
    """Reverse swell: noise that rises and stops dead (the pile collapsing into one point)."""
    n = int(d * SR); t = np.arange(n) / SR
    return bp(rng.uniform(-1, 1, n), 700, 6000) * (t / d) ** 3 * np.minimum(1, (d - t) / .004)
def bloom():
    n = int(.9 * SR); t = np.arange(n) / SR; f = 60 + 40 * np.exp(-t / .06)
    low = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .25)
    air = bp(rng.uniform(-1, 1, n), 2000, 9000) * env(n, .01, .12)
    return low * .8 + air * .35
def tick():
    n = int(.08 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * 2200 * t) * env(n, .0004, .018) + bp(rng.uniform(-1, 1, n), 3000, 8000) * env(n, .0003, .004) * .5
def click():
    n = int(.05 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * 1900 * t) * env(n, .0003, .005) + hp(rng.uniform(-1, 1, n), 3500) * env(n, .0002, .003) * .8
def swish(d=.5):
    n = int(d * SR); t = np.arange(n) / SR
    return bp(rng.uniform(-1, 1, n), 500, 4500) * np.sin(np.pi * t / d) ** 2 * .7

# lock screen: one buzz + ping per notification (pings climb a little, D major so they sit on the pizzicato's D)
for k, tn in enumerate(B['n']):
    put(tn - .01, buzz(), .32, [-.2, .2][k % 2])
    put(tn + .005, ping([86, 88, 90, 86, 93, 81][k]), .12, [-.3, .3][k % 2])
put(B['collapse'] - .34 + .005, suck(), .45)                              # ends at the stop, into the silence
put(B['open'], bloom(), .55)
for k, tr in enumerate(B['rows']): put(tr, tick(), .16, .25)
put(B['offer'], ping(93), .08, -.2)
put(B['swap'] - .12, swish(.4), .2, -.2)
for tt in B['tabs']: put(tt, click(), .55, .2)
put(B['end'] - .1, swish(.6), .32)
put(B['cta'], click(), .8); put(B['cta'] + .02, ping(98), .07)

for d, g_, ch in ((.027, .08, 0), (.041, .08, 1)):
    i = int(d * SR); out[i:, ch] += out[:-i, 1 - ch] * g_
sf.write(OUT, out / np.abs(out).max() * .8, SR, subtype='PCM_24'); print('wrote', OUT)
