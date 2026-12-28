"""Voice, music and effects on the film's clock. Writes out/vo.wav, out/bed.wav; then master.py mixes and masters.
python3 -I tools/mix.py"""
import re, subprocess, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, sosfiltfilt
SR = 48000; src = open('src/lib/cues.ts').read()
DROP = float(re.search(r'DROP = ([\d.]+)', src).group(1)); DUR = float(re.search(r'DURATION = ([\d.]+)', src).group(1))
VOICE = [tuple(map(float, m)) for m in re.findall(r'\[([\d.]+), ([\d.]+), ([\d.]+)\]', src.split('VOICE:')[1].split('];')[0])]
LINE = [tuple(map(float, m)) for m in re.findall(r'\[([\d.]+), ([\d.]+), ([\d.]+)\]', src.split('TASK_LINE:')[1].split('];')[0])]
SEAT = [tuple(map(float, m)) for m in re.findall(r'\[([\d.]+), ([\d.]+), ([\d.]+)\]', src.split('SEAT_LINE:')[1])]
N = int(DUR * SR); T = np.arange(N) / SR
def load(p, ch=2):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(r, np.float32).reshape(-1, ch).astype(np.float64)
db = lambda v: 10 ** (v / 20)
# --- voice: cut phrase by phrase, short fades, gentle low cut, levelled
take = lambda f: sosfiltfilt(butter(2, 75, 'highpass', fs=SR, output='sos'), load(f, 1)[:, 0])
v = take('public/audio/voice.mp3'); v2 = take('public/audio/voice-task.wav'); act = lambda q: np.sqrt((q[np.abs(q) > .02] ** 2).mean()); v2 *= act(v) / act(v2); v3 = take('public/audio/voice-seat.wav'); v3 *= act(v) / act(v3); vo = np.zeros(N)
for v, a, b, at in [(v, *q) for q in VOICE] + [(v2, *q) for q in LINE] + [(v3, *q) for q in SEAT]:
    s = v[int(a * SR):int(b * SR)].copy(); f = int(.012 * SR); s[:f] *= np.linspace(0, 1, f); s[-f:] *= np.linspace(1, 0, f)
    i = int(at * SR); vo[i:i + len(s)] += s[:N - i]
e = np.sqrt(np.maximum(np.convolve(vo ** 2, np.ones(4800) / 4800, 'same'), 1e-10)); lv = 20 * np.log10(e)   # 2:1 above -24 dB
vo *= db(np.clip(-(lv + 24) * .5, -9, 0) * (lv > -24)); act = np.abs(vo) > .01; vo *= .16 / np.sqrt((vo[act] ** 2).mean())
sf.write('out/vo.wav', np.stack([vo, vo], 1), SR)
# --- music: bar 8 of the track (first kick) is the landing
m = load('public/audio/music.mp3'); start = 15.521 - DROP; m = m[int(start * SR):int(start * SR) + N].copy()
low = sosfilt(butter(4, 260, 'highpass', fs=SR, output='sos'), m, axis=0); far = sosfilt(butter(2, 900, 'lowpass', fs=SR, output='sos'), low, axis=0)
def env(keys): return np.interp(T, [k[0] for k in keys], [k[1] for k in keys])[:, None]
thin = env([(0, 0), (32.4, 0), (32.9, 1), (35.15, 1), (35.17, 0), (39.95, 0), (40.28, 1), (44.17, 1), (44.2, 0), (52.9, 0), (54.6, 1)])   # the bass leaves under the questions, returns on the answers
bed = m * (1 - thin) + (low * .75 + far * .35) * thin
gain = env([(0, .0), (.25, 1.25), (8.2, 1.25), (8.34, .9), (8.44, 0), (DROP - .012, 0), (DROP, 1), (40.2, 1), (40.4, .85), (44.17, .85), (44.2, 1), (52.4, 1), (55.0, 0), (DUR, 0)])
bed *= gain * .33
# --- effects: (time of contact, sound, level dB, pan, semitones)
SND = {'plop': '882265', 'swish': '877976', 'tap': '878237', 'button': '528561', 'warm': '883407', 'whoosh': '683101', 'boom': '882994', 'thud': '879272', 'wood': '882366', 'paper': '651514', 'win': '878601', 'open': '878249', 'hover': '878248'}
S = {}
for k, f in SND.items():
    x = load(f'public/audio/sfx/{f}.mp3'); a = np.abs(x).max(1); pk = a.max(); x = x[max(0, int(np.argmax(a > pk * .06)) - 40):] / pk; S[k] = x
PEAKED = {'whoosh', 'swish', 'paper'}
def snd(k, st):
    x = S[k]
    if st: r = 2 ** (st / 12); n = int(len(x) / r); x = np.stack([np.interp(np.arange(n) * r, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1)
    return x
fx = np.zeros((N + SR * 3, 2)); LOG = []
def hit(t, k, g=-10, pan=0., st=0.):
    x = snd(k, st); off = np.argmax(np.abs(x).max(1)) if k in PEAKED else 0; i = int(t * SR) - off; x = x[max(0, -i):]; i = max(0, i)
    fx[i:i + len(x)] += x * db(g) * np.array([np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)]) * 1.41; LOG.append(t)
A = hit
A(0, 'thud', -7)
A(.7, 'plop', -7, .4, 2); A(.62, 'swish', -14, .5); A(1.36, 'swish', -16); A(2.3, 'thud', -4, .4, 1); A(2.3, 'wood', -11, .4, -3); A(2.86, 'swish', -14)
for i in range(10): A(3.2 + i * .035, 'plop', -14, -.3 + i * .1, i * .7); A(4.24 + i * .036, 'wood', -13, -.3 + i * .1, -4 + i * .8); A(4.24 + i * .036, 'thud', -14 + i * .7, 0, 4 - i * .4)
A(5.1, 'whoosh', -12)
for t, p, st in ((5.6, -.6, 0), (5.9, .6, 2), (6.54, -.6, -2), (6.9, 0, 4), (7.24, .6, 1)): A(t, 'plop', -9, p, st)
A(7.05, 'paper', -10); A(8.6, 'whoosh', -7, 0, -5)
A(DROP, 'boom', -1); A(DROP, 'thud', -2); A(DROP + .06, 'swish', -8)
A(9.34, 'thud', -12, 0, 3); A(10.2, 'thud', -12, 0, 4); A(11.12, 'thud', -14, 0, 5)
A(12.16, 'whoosh', -8, 0, -3); A(12.44, 'open', -13); A(13.0, 'thud', -11, 0, 5); A(12.72, 'plop', -16, .5, 4); A(12.82, 'plop', -16, .6, 6); A(13.5, 'plop', -16, -.6, 5)
A(13.8, 'swish', -13, .5); A(13.94, 'swish', -13, -.5, 2); A(13.9, 'plop', -8, .2, 3); A(14.04, 'plop', -8, -.2, 0); A(14.88, 'plop', -9, -.2, -2)
for i in range(5): A(14.36 + i * .08, 'wood', -18, -.4 + i * .2, [0, 2, 4, 7, 9][i])
A(15.92, 'swish', -11, .3); A(16.52, 'tap', -5, .3); A(16.52, 'thud', -13, .3, 5); A(16.86, 'whoosh', -10, 0, 2); A(17.3, 'thud', -13, -.4, 5)
for t, st in ((17.52, 0), (18.08, 2), (18.72, 4)): A(t, 'plop', -8, .1, st)
A(20.06, 'whoosh', -11, .2); A(20.5, 'thud', -13, 0, 5)
for i in range(3): A(20.86 + i * .17, 'paper', -7, .4 - i * .2, i * 2); A(20.92 + i * .17, 'plop', -13, .3, i * 2)
A(21.82, 'thud', -15, 0, 5); A(22.66, 'whoosh', -10, -.3, -1); A(23.36, 'tap', -4, -.2); A(23.36, 'thud', -13, -.2, 5); A(23.48, 'hover', -9, -.3); A(24.02, 'tap', -4, -.3); A(24.13, 'plop', -7, -.2, -3)
A(24.76, 'whoosh', -10, .2, 1); A(25.08, 'thud', -7, -.5, 2); A(25.08, 'wood', -14, -.5); A(25.52, 'plop', -9, .1, 5); A(26.58, 'plop', -9, 0, 7); A(27.1, 'swish', -11); A(27.32, 'tap', -6); A(27.32, 'open', -15, 0, 5)
A(28.02, 'whoosh', -10, .3, -1); A(28.5, 'plop', -10, .3, -2); A(JOIN := 29.62, 'tap', -3, .3); A(JOIN, 'thud', -12, .3, 4); A(29.8, 'whoosh', -10, .3, 2); A(29.74, 'open', -11, .2)
for i in range(4): A(29.76 + i * .07, 'plop', -15, .2 + i * .1, i * 2)
A(31.26, 'whoosh', -8, 0, -1); A(31.62, 'thud', -13, .5, 4); A(32.7, 'whoosh', -10, 0, 1)
for i in range(5): A(33.4 + i * .07, 'wood', -12, -.4 + i * .2, -4 + i); A(33.4 + i * .07, 'thud', -14, 0, 5)
A(34.8, 'swish', -12); A(35.17, 'boom', -2); A(35.17, 'thud', -1); A(35.22, 'swish', -8); [A(35.2 + i * .03, 'wood', -13, -.6 + i * .3, -i * 2) for i in range(5)]
A(35.5, 'plop', -9, 0, -5); A(35.98, 'thud', -13, .2, 5); A(37.44, 'plop', -7, .5, 2)
for i in range(10): A(38.38 + i * .035, 'plop', -13, -.3 + i * .1, i * .7)
A(39.68, 'thud', -13, .2, 5); A(40.14, 'whoosh', -8, 0, -4); A(40.3, 'boom', -4); A(40.3, 'thud', -3); A(41.06, 'thud', -15, 0, 4)
for i in range(15): A(42.42 + i * .028, 'button', -17 + i * .35, -.5 + i * .07, i * .5)
A(42.94, 'warm', -2); A(42.94, 'button', -5, 0, -3); A(42.94, 'thud', -6)
A(43.95, 'whoosh', -8, .2, -1); A(44.2, 'tap', -4, .3); A(44.2, 'open', -14, .3)
for t, g in ((44.92, -4), (45.24, -9), (45.98, -4), (46.34, -8), (47.62, -4)): A(t, 'tap', g, .3); A(t + .01, 'button', g - 5, .3)
A(45.62, 'swish', -15, .2); A(46.98, 'swish', -15, .2, -2); A(47.74, 'hover', -10, .3)
A(49.12, 'whoosh', -8, 0, -2); A(49.5, 'thud', -9, 0, 3); A(50.8, 'swish', -14); A(51.08, 'boom', -7); A(51.08, 'thud', -4); A(51.12, 'win', -7); A(52.04, 'plop', -13, -.2, 2); A(52.12, 'plop', -13, .2, 4)
fx = fx[:N] * .42
sf.write('out/bed.wav', bed + fx, SR); sf.write('out/fx.wav', fx, SR)
print('events', len(LOG), 'bed rms', round(20 * np.log10(np.sqrt((bed ** 2).mean())), 1), 'vo end', max(at + b - a for a, b, at in VOICE), 'phrases', len(VOICE) + len(LINE) + len(SEAT))
