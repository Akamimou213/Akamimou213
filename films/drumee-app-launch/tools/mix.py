"""Voice, music and effects on the film's clock. Writes out/vo.wav, out/bed.wav; then master.py mixes and masters.
python3 -I tools/mix.py [wide|tall]"""
import re, subprocess, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, sosfiltfilt
FILM = sys.argv[1] if len(sys.argv) > 1 else 'wide'; P = 'out/' if FILM == 'wide' else 'out/tall-'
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
sf.write(P + 'vo.wav', np.stack([vo, vo], 1), SR)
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
exec(open(f'tools/events-{FILM}.py').read())
fx = fx[:N] * .42
sf.write(P + 'bed.wav', bed + fx, SR); sf.write(P + 'fx.wav', fx, SR)
print('events', len(LOG), 'bed rms', round(20 * np.log10(np.sqrt((bed ** 2).mean())), 1), 'vo end', max(at + b - a for a, b, at in VOICE), 'phrases', len(VOICE) + len(LINE) + len(SEAT))
