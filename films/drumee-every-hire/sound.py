"""Temporary score + SFX for C03 'Every hire, another bill.', written to the story, not a stock bed.
Usage: python3 -I sound.py timeline.json out/music.wav out/sfx.wav
- Act 1 (0 - 5.56 s): soft kick on the beat, an 8th-note pluck ostinato. Every new tool adds ONE note to the pattern, and
  the notes clash more as they pile up (the bills). Each new tool lands with a register "chk" + glass tick.
- Stillness (5.56 - 6.11 s): everything stops. Silence before the only big hit.
- Merge (6.11 s): sub thump + one warm D major add9 strum; the groove comes back resolved, lighter, in major.
- CTA: whoosh into the proof, pluck lift into the pill, click, two-note check chime, mascot "boop", the chord rings out.
Deterministic: a fixed seed. Replace music.wav with the ElevenLabs track when it arrives; keep sfx.wav.
"""
import json, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

TL = json.load(open(sys.argv[1])); OUT_M, OUT_S = sys.argv[2], sys.argv[3]
SR, DUR = 48000, TL['duration']; N = int(SR * DUR)
BEAT = 60 / TL['bpm']; B = TL['beats']; EV = TL['events']
rng = np.random.default_rng(20)
mus, sfx = np.zeros((N, 2)), np.zeros((N, 2))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)

def put(buf, t, x, gain=1.0, pan=0.0):
    i = int(t * SR); x = x[: max(0, N - i)]
    if len(x) == 0 or i < 0: return
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    buf[i:i + len(x), 0] += x * gain * l * 1.414; buf[i:i + len(x), 1] += x * gain * r * 1.414

def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def env(n, a=.002, d=.3):
    t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)

def pluck(m, dur=.9, bright=.5):
    """Karplus-Strong: a warm, wooden pluck (no synth pad)."""
    f = hz(m); p = int(SR / f); n = int(dur * SR)
    buf = lp(rng.uniform(-1, 1, p), 1500 + 5000 * bright); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * .996
    return out * env(n, .001, dur * .45)

def kick(g=1.0):
    n = int(.35 * SR); t = np.arange(n) / SR
    f = 48 + 70 * np.exp(-t / .03); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t / .14) * g

def tick():
    n = int(.08 * SR); return hp(rng.uniform(-1, 1, n), 7000) * env(n, .0005, .012)

def chk():
    """Register 'chk': a filtered noise snap + a short metallic ping."""
    n = int(.25 * SR); t = np.arange(n) / SR
    snap = bp(rng.uniform(-1, 1, n), 1800, 5200) * env(n, .0005, .018)
    ping = (np.sin(2 * np.pi * 2637 * t) + .5 * np.sin(2 * np.pi * 3951 * t)) * env(n, .001, .06)
    return snap * .9 + ping * .35

def glass(m=96):
    n = int(.5 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * hz(m) * t) + .3 * np.sin(2 * np.pi * hz(m) * 2.76 * t)) * env(n, .001, .12)

def thump():
    n = int(1.2 * SR); t = np.arange(n) / SR
    f = 36 + 60 * np.exp(-t / .06); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .5)

def whoosh(d=.5):
    n = int(d * SR); t = np.arange(n) / SR; x = rng.uniform(-1, 1, n)
    sh = np.sin(np.pi * t / d) ** 2; return (bp(x, 600, 4000) * sh) * .6

def click():
    n = int(.05 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 1800 * t) * env(n, .0003, .006) + hp(rng.uniform(-1, 1, n), 3000) * env(n, .0003, .004))

def chime(m):
    n = int(1.4 * SR); t = np.arange(n) / SR
    return sum(a * np.sin(2 * np.pi * hz(m) * k * t) for k, a in [(1, 1), (2, .25), (3.01, .1)]) * env(n, .002, .45)

def boop():
    n = int(.32 * SR); t = np.arange(n) / SR
    f = 520 + 300 * (1 - np.exp(-t / .05)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .004, .12)

# ------------------------------------------------ act 1: the pile (D minor-ish, each tool adds a clashing note)
pile = [62, 69, 65, 68, 63]                     # D4, A4, F4, G#4 (tritone), Eb4 (minor 2nd): the stack gets uglier
tools = [x['t'] for x in TL['tiles'][:5]]
stop = B['still'][0]
k = 0
while k * BEAT / 2 < stop - 1e-6:
    t = k * BEAT / 2; n_on = sum(1 for x in tools if x <= t + 1e-6)
    notes = pile[:n_on]; m = notes[k % len(notes)]
    put(mus, t, pluck(m - 12 if k % 4 == 0 else m, .7, .35 + .1 * n_on), .26 + .04 * n_on, [-.35, .35][k % 2])
    if k % 2 == 0: put(mus, t, kick(), .55)
    if k % 2 == 1: put(mus, t, tick(), .12 + .03 * n_on, .4)
    k += 1
for x in tools: put(mus, x, pluck(pile[0] - 24, 1.4, .2), .5)          # bass re-hit on each new tool

# ------------------------------------------------ the merge: one warm hit, then the groove returns resolved in D major
M = B['merge']
put(mus, M, thump(), .9)
for j, m in enumerate([50, 57, 62, 66, 69, 76]):                           # D add9 strum, low to high
    put(mus, M + j * .018, pluck(m, 2.4, .55), .34, -.5 + j * .2)
major = [62, 66, 69, 76, 74, 69]
t = M + BEAT * 2; k = 0
while t < 14.2:
    if t < B['cta'] - .02 or t >= B['end']:
        m = major[k % len(major)]; quiet = .7 if t >= B['end'] else 1
        put(mus, t, pluck(m if k % 4 else m - 12, .8, .5), .24 * quiet, [-.3, .3][k % 2])
        if k % 2 == 0 and t < B['end'] + 1.5: put(mus, t, kick(.7), .4 * quiet)
        if k % 2 == 1: put(mus, t, tick(), .1 * quiet, -.4)
    t += BEAT / 2; k += 1
for j, m in enumerate([50, 57, 62, 66, 69, 74, 78]):                        # end chord rings out under the logo
    put(mus, B['end'] + 2.5 + j * .02, pluck(m, 3.5, .45), .26, -.5 + j * .16)

# ------------------------------------------------ SFX on picture events
for i, b in enumerate(EV['bills']):
    if b > 0: put(sfx, b, glass(91 + i), .18, .2)
    put(sfx, b + .02, chk(), .55, .25)
put(sfx, M - .22, whoosh(.3), .5)
put(sfx, EV['proof'] - .3, whoosh(.45), .55, -.2)
# the badge flips from seats to '1 price': a soft two-note glass chime (D major), after the strike-through
if 'badge' in EV: put(sfx, EV['badge'], glass(86), .22, .3); put(sfx, EV['badge'] + .09, glass(93), .18, .3)
# each person who joins inside Drumee gets a warm, rising pluck (no register 'chk': the bill doesn't move)
for i, j in enumerate(EV.get('joins', [])): put(sfx, j - .01, pluck([74, 78, 81, 86][i % 4], .6, .6), .3, -.3 + .2 * i)
put(sfx, EV['cta'] - .25, whoosh(.35), .4, .2)
for j, m in enumerate([69, 74, 78]): put(sfx, EV['cta'] + j * .06, pluck(m + 12, .5, .7), .18, .3)
put(sfx, EV['click'], click(), .9, .35)
put(sfx, EV['click'] + .16, chime(88), .3); put(sfx, EV['click'] + .28, chime(95), .25)
put(sfx, EV['logo'] + .05, boop(), .45)

# true silence in the stillness: tails are cut with a 60 ms fade
a, b = int(stop * SR), int((M - .005) * SR); f = int(.06 * SR)
mus[a:a + f] *= np.linspace(1, 0, f)[:, None]; mus[a + f:b] = 0

# light room: a short stereo slap so the plucks don't sit dry
for buf, wet in ((mus, .18), (sfx, .1)):
    for d, g, ch in ((.031, wet, 0), (.047, wet, 1), (.083, wet * .6, 0), (.109, wet * .6, 1)):
        i = int(d * SR); buf[i:, ch] += lp(buf[:-i, 1 - ch], 3500) * g
sf.write(OUT_M, mus / max(1e-9, np.abs(mus).max()) * .8, SR, subtype='PCM_24')
sf.write(OUT_S, sfx / max(1e-9, np.abs(sfx).max()) * .8, SR, subtype='PCM_24')
print('wrote', OUT_M, OUT_S)
