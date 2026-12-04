"""Sound effects for C10 'Let's say you do', placed on the picture's beats (timeline.json).
Usage: python3 -I sfx.py timeline.json out/sfx.wav
Music is the user's ElevenLabs edit (music_edit.py); this file carries what the picture does: a phone buzz and a soft ping per
notification, the pile being sucked in (it ends exactly on the music's stop), a soft bloom when the panel opens on the downbeat,
a tick per row, a click per tab, the end card swish, the CTA press on the final chord. Deterministic (fixed seed).
"""
import json, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

TL = json.load(open(sys.argv[1])); OUT = sys.argv[2]
SR = 48000; DUR = TL['duration']; N = int(SR * DUR)
rng = np.random.default_rng(10)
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

# events on the edited timeline (index.html T)
T = dict(ws=8.154, files=10.36, task=13.34, link=14.98, soon=18.94, hire=21.92, bills=24.46, lock=27.5, off=29.12, mont=29.7, end=34.35)
def pause():
    """Pause icon: a soft tape-stop blip, pitch falling."""
    n = int(.3 * SR); t = np.arange(n) / SR; f = 700 * np.exp(-t / .12)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .003, .1)
put(1.05, pause(), .25); put(1.1, tick(), .2)
put(7.9, click(), .8); put(7.92, ping(88), .1)
for k in ('ws', 'files', 'task', 'link', 'soon', 'hire', 'bills', 'mont'): put(T[k] - .12, swish(.32), .16, [-.2, .2][len(k) % 2])
for i in range(10): put(T['files'] + .05 + i * .07, tick(), .09, [-.3, .3][i % 2])
put(T['ws'] + 1.57, click(), .7); put(T['ws'] + 1.75, ping(93), .1)
put(T['task'] + .72, click(), .7); put(T['task'] + .85, swish(.3), .14)
put(T['link'] + 1.55, tick(), .2); put(T['link'] + 2.4, tick(), .2)
put(T['hire'] + .25, ping(90), .1)
put(T['bills'] + 1.2, ping(95), .1)
put(T['off'], click(), .5)
for k in range(1, 5): put(29.514 + k * 1.017 - .08, swish(.22), .1, [-.3, .3][k % 2])
put(T['end'] + 1.0, click(), .7)

for d, g_, ch in ((.027, .08, 0), (.041, .08, 1)):
    i = int(d * SR); out[i:, ch] += out[:-i, 1 - ch] * g_
sf.write(OUT, out / np.abs(out).max() * .8, SR, subtype='PCM_24'); print('wrote', OUT)
