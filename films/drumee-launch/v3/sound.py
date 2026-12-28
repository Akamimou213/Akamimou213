"""Sound of the motion prototype: a real track (Garage Baker by 1000 Handz, CC BY 4.0) and recorded CC0 effects, few and quiet.
Usage: python3 -I v3/sound.py out/pr/sound.wav   (needs audio/, see audio/LICENCES.md; run from films/drumee-launch)"""
import glob, subprocess, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly, butter, sosfilt
SR = 48000; DUR = 13.0; N = int(SR * DUR)
def load(p):
    if p.endswith('.mp3'): subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', p, '-ar', str(SR), '-ac', '2', 'out/pr/m.wav'], check=True); p = 'out/pr/m.wav'
    x, r = sf.read(p, always_2d=True); x = x if x.shape[1] == 2 else np.repeat(x[:, :1], 2, 1)
    if r != SR: g = np.gcd(r, SR); x = resample_poly(x, SR // g, r // g, axis=0)
    return x
rms = lambda a: np.sqrt((a ** 2).mean() + 1e-12); T = lambda t: int(t * SR)
song = load('audio/cc-by-tracks/1000_Handz_garage_baker.mp3'); a = T(20.02 - 4.14); M = song[a:a + N].copy()          # the beat drops when the mascot presses the client
fade = np.ones(N); fade[T(11.9):] = np.linspace(1, 0, N - T(11.9)) ** 1.6; fade[:480] = np.linspace(0, 1, 480); M *= fade[:, None]; M *= 10 ** (-15 / 20) / rms(M[T(4.2):T(9)])
F = lambda n: sorted(glob.glob('audio/cc0/**/' + n, recursive=True))[0]
S = np.zeros((N, 2))
def fx(name, t, under, pan=0., length=None, hp=None, rate=1.0, rev=False):
    """under = dB below the music at that moment; t = where the loudest point lands"""
    x = load(F(name)); x = x[::-1].copy() if rev else x
    if rate != 1: i = np.arange(0, len(x) - 1, rate); x = np.stack([np.interp(i, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1)
    if hp: x = sosfilt(butter(2, hp, 'highpass', fs=SR, output='sos'), x, axis=0)
    pk = int(np.argmax(np.convolve(np.abs(x).max(1), np.ones(240) / 240, 'same'))); s0 = max(0, pk - T(.45)); x = x[s0:]; pk -= s0
    if length: x = x[:pk + T(length)].copy(); k = min(len(x), T(.05)); x[-k:] *= np.linspace(1, 0, k)[:, None]
    ref = max(rms(M[max(0, T(t) - T(.1)):T(t) + T(.3)]), 10 ** (-24 / 20)); g = ref * 10 ** (-under / 20) / rms(x[max(0, pk - T(.03)):pk + T(.12)]); x = x * g * np.array([np.sqrt(1 - pan), np.sqrt(1 + pan)])
    i = T(t) - pk; x = x[-i:] if i < 0 else x; i = max(0, i); x = x[:N - i]; S[i:i + len(x)] += x
fx('*thud_me*', .33, 4, length=.35); fx('*Enter_Key_Soft*', .33, 9)
fx('60013_Clean_Whoosh*', 1.06, 7, hp=250); fx('*glass_004*', 1.34, 10, .2)
fx('*Enter_Key_Soft*', 1.75, 6, .35); fx('60007_Swipe*', 2.70, 5, hp=200); fx('*glass_002*', 3.20, 11, -.2)
fx('*Enter_Key_Hard*', 4.14, 8, .15); fx('glass-hit*', 4.16, 13, .1)
for i, t in enumerate((5.90, 6.80, 7.70)): fx('395368_Swish_5*', t, 12, (-.3, .3)[i % 2], hp=400)
fx('389458_Whoosh_1*', 9.0, 11, hp=150); fx('60013_Clean_Whoosh*', 9.92, 10, hp=250); fx('glass-hit*', 10.05, 10, -.1); fx('*Enter_Key_Soft*', 11.03, 7, .35); fx('*glass_004*', 11.05, 13, .3)
X = M + S; sf.write(sys.argv[1], X / max(1, np.abs(X).max() / .97), SR, subtype='FLOAT')
print('effects under music: %.1f dB' % (20 * np.log10(rms(M) / rms(S))))
