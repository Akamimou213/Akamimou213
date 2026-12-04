"""Sound effects for C02 'Still emailing attachments?', placed on the picture's own events (timeline.json beats).
Usage: python3 -I sfx.py timeline.json out/sfx.wav
Music is separate (the user's ElevenLabs track); this file only carries what the picture does: the inbox bursting (a whoosh and
a paper flick per card), clicks, the indigo wave, the 'Can Chat' tick, the 'Get link' ding, a soft pop per chat message, the
thread sliding in, the end chime. Deterministic (fixed seed).
"""
import json, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

TL = json.load(open(sys.argv[1])); OUT = sys.argv[2]
SR = 48000; DUR = TL['duration']; N = int(SR * DUR); B = TL['beats']
rng = np.random.default_rng(31)
out = np.zeros((N, 2))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)

def put(t, x, gain=1.0, pan=0.0):
    i = int(round(t * SR))
    if i < 0: x = x[-i:]; i = 0
    x = x[: N - i]
    if len(x) == 0: return
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    out[i:i + len(x), 0] += x * gain * l * 1.414; out[i:i + len(x), 1] += x * gain * r * 1.414
def sos(kind, f, o=2): return butter(o, f, kind, fs=SR, output='sos')
def bp(x, a, b): return sosfilt(sos('band', [a, b]), x)
def hp(x, f): return sosfilt(sos('high', f), x)
def lp(x, f): return sosfilt(sos('low', f), x)
def env(n, a=.002, d=.3):
    t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)

def click():
    n = int(.05 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * 1900 * t) * env(n, .0003, .005) + hp(rng.uniform(-1, 1, n), 3500) * env(n, .0002, .003) * .8
def whoosh(d=.5, lo=500, hi=4500):
    n = int(d * SR); t = np.arange(n) / SR; sh = np.sin(np.pi * t / d) ** 2
    return bp(rng.uniform(-1, 1, n), lo, hi) * sh * .7
def flick():
    """A paper card flicking off the list: a short bright brush."""
    n = int(.09 * SR); return bp(rng.uniform(-1, 1, n), 2500, 9000) * env(n, .004, .02)
def swell(d=1.0):
    """The wave: filtered noise opening upward, ends in a soft air burst."""
    n = int(d * SR); t = np.arange(n) / SR; x = rng.uniform(-1, 1, n)
    lo = lp(x, 900) * (t / d) ** 1.5; hi = bp(x, 1500, 7000) * (t / d) ** 3
    return (lo * .9 + hi * .5) * np.minimum(1, (d - t) / .06)
def thump():
    n = int(.8 * SR); t = np.arange(n) / SR; f = 40 + 55 * np.exp(-t / .05)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .3)
def tick():
    n = int(.12 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * 2350 * t) * env(n, .0005, .03) + .5 * np.sin(2 * np.pi * 3520 * t) * env(n, .0005, .02)
def ding(m, d=.9):
    n = int(d * 1.6 * SR); t = np.arange(n) / SR
    return sum(a * np.sin(2 * np.pi * hz(m) * k * t) * np.exp(-t / (d / k ** .6)) for k, a in [(1, 1), (2, .3), (3.01, .1)]) * np.minimum(1, t / .002)
def pop(m):
    n = int(.18 * SR); t = np.arange(n) / SR; f = hz(m) * (1 + .25 * np.exp(-t / .01))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .001, .045)

# the burst: one whoosh, then a flick per card in the same order the picture throws them
put(B['burst'] - .15, whoosh(.55, 400, 3500), .5)
for k in range(10): put(B['burst'] + k * .045 + .05, flick(), .22, [-.5, .5][k % 2] * (k % 3) / 2)
for k in range(10, 20): put(B['burst'] + .25 + (k - 10) * .06 + .04, flick(), .16, [.4, -.4][k % 2])
put(B['click1'], click(), .8, .3); put(B['click1'] + .02, pop(84), .25, .3)
# the wave
put(B['wave'] - .05, swell(1.0), .55); put(B['wave'] + .9, thump(), .7)
put(B['answer'], ding(81, .8), .14, -.2); put(B['answer'] + .08, ding(88, .8), .1, .2)
# share panel
put(B['share'] - .1, whoosh(.45, 600, 4000), .35, -.2)
put(B['clickChat'], click(), .8, .35); put(B['clickChat'] + .03, tick(), .35, .35)
put(B['scrollLink'] - .05, whoosh(.5, 900, 5000), .18)
put(B['clickLink'], click(), .8); put(B['clickLink'] + .12, ding(88, .6), .2, .2); put(B['clickLink'] + .24, ding(95, .7), .16, .2)
# chat (rebuilt hero scene): the file is carried in and dropped, two messages land, hover, Create task, the card drops in
put(B['chat'] - .1, whoosh(.45, 600, 4000), .35, .2)
put(B['chat'] + .55, whoosh(.6, 1500, 7000), .12, .4)                     # the file being dragged in
put(B['drop'], click(), .6); put(B['drop'] + .04, thump()[: int(.25 * SR)], .35); put(B['drop'] + .06, pop(79), .3)
put(B['bob'], pop(76), .3, -.3); put(B['sarah'], pop(81), .3, -.3)
put(B['hover'], tick(), .12, .2)
put(B['createTask'], click(), .8, .1); put(B['createTask'] + .1, whoosh(.4, 700, 4500), .3)
put(B['createTask'] + .45, pop(84), .3); put(B['createTask'] + .55, ding(88, .6), .12)
# end
put(B['end'] - .1, whoosh(.5, 400, 3000), .35)
put(B['end'] + .2, ding(84, 1.2), .16, -.2); put(B['end'] + .32, ding(91, 1.4), .14, .2)
put(B['cta'] + 1.3, click(), .8)

for d, g_, ch in ((.027, .08, 0), (.041, .08, 1), (.073, .05, 0), (.097, .05, 1)):   # a little room
    i = int(d * SR); out[i:, ch] += lp(out[:-i, 1 - ch], 5000) * g_
sf.write(OUT, out / np.abs(out).max() * .8, SR, subtype='PCM_24'); print('wrote', OUT)
