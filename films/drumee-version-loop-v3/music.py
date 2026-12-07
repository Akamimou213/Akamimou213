"""Original score for C08 'Which one is final?', 8.0 s seamless loop (120 BPM, 4 bars of 4/4). No stock, no samples.
Usage: python3 -I music.py timeline.json out/music.wav out/sfx.wav
Idea: the music asks the headline's question. A light marimba ostinato in F major (Fmaj7 | Dm9 | Bbmaj7 | Csus4 -> C) keeps
moving like the file list; every bar a glass-bell motif rises and ends on an unresolved note, a musical "...final?". Bar 4 sits
on the dominant, so the end of the loop pulls back into bar 1. Each row step gets a soft paper "tick" (sfx), and the "final?"
tag gets a tiny high pop. Seamless: everything is rendered past the end and the overhang is folded back onto the start.
"""
import json, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

TL = json.load(open(sys.argv[1])); OUT_M, OUT_S = sys.argv[2], sys.argv[3]
SR = 48000; DUR = TL['duration']; N = int(round(SR * DUR)); BEAT = 60 / TL['bpm']; BAR = 4 * BEAT
PAD = int(3 * SR)                                     # overhang, folded back onto the start
rng = np.random.default_rng(8)
mus, sfx = np.zeros((N + PAD, 2)), np.zeros((N + PAD, 2))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)

def put(buf, t, x, gain=1.0, pan=0.0):
    i = int(round(t * SR)) % N; x = x[: N + PAD - i]
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    buf[i:i + len(x), 0] += x * gain * l * 1.414; buf[i:i + len(x), 1] += x * gain * r * 1.414
def sos(kind, f, o=2): return butter(o, f, kind, fs=SR, output='sos')
def lp(x, f): return sosfilt(sos('low', f), x)
def hp(x, f): return sosfilt(sos('high', f), x)
def bp(x, a, b): return sosfilt(sos('band', [a, b]), x)
def env(n, a=.002, d=.3):
    t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)

def marimba(m, d=.55):
    """Wooden bar: fundamental + the 4x and 10x partials that decay fast, plus a mallet knock."""
    n = int(d * 2.2 * SR); t = np.arange(n) / SR; f = hz(m)
    x = np.sin(2 * np.pi * f * t) * np.exp(-t / d) + .35 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t / (d * .18)) \
        + .08 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t / .02)
    return x * np.minimum(1, t / .001)
def bell(m, d=1.1):
    """Glass bell: inharmonic partials, slow decay. Carries the 'question' motif."""
    n = int(d * 2.5 * SR); t = np.arange(n) / SR; f = hz(m)
    x = sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t / (d / k ** .5)) for k, a in [(1, 1), (2.01, .32), (3.02, .12), (5.4, .06)])
    return x * np.minimum(1, t / .002)
def bass(m, d=.42):
    n = int(d * 1.6 * SR); t = np.arange(n) / SR
    x = np.tanh(1.6 * np.sin(2 * np.pi * hz(m) * t)) * env(n, .006, d * .6); return lp(x, 900)
def kick():
    n = int(.3 * SR); t = np.arange(n) / SR; f = 46 + 60 * np.exp(-t / .025)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .12)
def snap():
    n = int(.2 * SR); x = bp(rng.uniform(-1, 1, n), 1200, 6000)
    e = sum(env(n, .0005, .012) * (k == 0) + np.roll(env(n, .0005, .03), int(k * .011 * SR)) * (k > 0) for k in range(3))
    return x * e * .7
def shaker(acc):
    n = int(.09 * SR); t = np.arange(n) / SR
    return hp(rng.uniform(-1, 1, n), 6500) * np.minimum(1, t / .012) * np.exp(-t / .03) * acc
def tick():
    """Paper tick for each row step: a dry filtered snap, a little woody."""
    n = int(.08 * SR); t = np.arange(n) / SR
    return bp(rng.uniform(-1, 1, n), 2000, 7000) * env(n, .0004, .01) + .4 * np.sin(2 * np.pi * 1320 * t) * env(n, .0005, .015)
def pop(m):
    n = int(.25 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * hz(m) * t) + .25 * np.sin(2 * np.pi * hz(m) * 2 * t)) * env(n, .001, .05)

# ---------------------------------------------------------------- harmony (F major), one chord per bar
#            chord tones for the ostinato           bass   bell motif (beat, midi): rises, ends unresolved
BARS = [([53, 60, 64, 69, 72, 69, 64, 60], 41, [(0, 72), (1, 74), (1.5, 76), (2.5, 79)]),            # Fmaj7: C D E ... G?
        ([50, 57, 60, 65, 64, 65, 60, 57], 38, [(0, 74), (1, 76), (1.5, 77), (2.5, 81)]),            # Dm9:   D E F ... A?
        ([46, 53, 57, 62, 65, 62, 57, 53], 34, [(0, 74), (1, 77), (1.5, 76), (2.5, 74)]),            # Bbmaj7: D F E ... D
        ([48, 53, 55, 60, 67, 60, 55, 52], 36, [(0, 72), (1, 74), (1.5, 76), (2.5, 77), (3.25, 79)])]  # Csus4 -> C: up to G? (back to F)
for b, (arp, root, motif) in enumerate(BARS):
    t0 = b * BAR
    for k, m in enumerate(arp):                                                   # 8th-note marimba ostinato
        acc = 1 if k % 2 == 0 else .7
        put(mus, t0 + k * BEAT / 2, marimba(m + 12), .2 * acc, [-.35, .35][k % 2])
    if b == 3:                                                                    # sus4 -> 3rd resolves inside bar 4
        put(mus, t0 + 2 * BEAT, marimba(64 + 12), .16, .3)
    for k, (bt, m) in enumerate(motif):
        put(mus, t0 + bt * BEAT, bell(m + 12, 1.0 if k == len(motif) - 1 else .6), .16 if k < len(motif) - 1 else .2, .15)
    put(mus, t0, bass(root, .9), .55); put(mus, t0 + 1.5 * BEAT, bass(root, .35), .4); put(mus, t0 + 3 * BEAT, bass(root + 7, .35), .35)
    for q in range(4):
        if q in (0, 2): put(mus, t0 + q * BEAT, kick(), .5)
        if q in (1, 3): put(mus, t0 + q * BEAT, snap(), .32, -.1)
    for s in range(16): put(mus, t0 + s * BEAT / 4, shaker([1, .45, .7, .45][s % 4]), .09, .45)

# ---------------------------------------------------------------- sfx (v5): ticks on the 6 list steps, a merge whoosh + thump, soft pops as the offer builds, a split swish
def whoosh(d=.5, up=True):
    n = int(d * SR); t = np.arange(n) / SR; x = rng.uniform(-1, 1, n)
    f = np.linspace(800, 5000, n) if up else np.linspace(5000, 800, n)
    y = np.zeros(n); seg = int(.02 * SR)
    for i in range(0, n, seg): y[i:i + seg] = bp(x[i:i + seg + 200], max(200, f[i] * .6), min(20000, f[i] * 1.4))[:len(y[i:i + seg])]
    e = np.sin(np.pi * np.minimum(1, t / d)) ** 2
    return y * e
def thump():
    n = int(.35 * SR); t = np.arange(n) / SR; f = 70 + 90 * np.exp(-t / .03)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .1)
K = TL['beats']
for k in TL['steps']:
    put(sfx, k * BEAT - .01, tick(), .5, [-.25, .25][k % 2])
    put(sfx, k * BEAT + .14, pop(96 if k % 3 != 2 else 98), .12, .35)
put(sfx, K['merge'] - .35, whoosh(.45, True), .35, 0); put(sfx, K['merge'] + .05, thump(), .6, 0)
put(sfx, K['merge'] + .2, pop(91), .14, -.2)
put(sfx, K['chip'] + .05, pop(100), .1, -.2); put(sfx, K['row'] + .05, pop(103), .1, .2); put(sfx, K['price'] + .05, pop(98), .07, 0)
put(sfx, K['split'] - .05, whoosh(.45, False), .3, 0)

# light room, then fold the overhang onto the start so the loop is sample-continuous
for buf, wet in ((mus, .16), (sfx, .08)):
    for d, g_, ch in ((.029, wet, 0), (.043, wet, 1), (.077, wet * .6, 0), (.101, wet * .6, 1)):
        i = int(d * SR); buf[i:, ch] += lp(buf[:-i, 1 - ch], 4000) * g_
out = []
for buf in (mus, sfx):
    y = buf[:N].copy(); y[:PAD] += buf[N:N + PAD]; out.append(y)
sf.write(OUT_M, out[0] / np.abs(out[0]).max() * .8, SR, subtype='PCM_24')
sf.write(OUT_S, out[1] / np.abs(out[1]).max() * .8, SR, subtype='PCM_24')
print('wrote', OUT_M, OUT_S, f'{N / SR:.3f}s')
