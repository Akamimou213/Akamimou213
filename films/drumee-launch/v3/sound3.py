"""Sound of the launch film: a real track (Garage Baker by 1000 Handz, CC BY 4.0) and recorded CC0 effects, few and quiet.
Usage: python3 -I v3/sound3.py out/pr/sound.wav   (needs audio/, see audio/LICENCES.md; run from films/drumee-launch)"""
import glob, subprocess, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly, butter, sosfilt
SR = 48000; DUR = 101 * 60 / 134; N = int(SR * DUR)
def load(p):
    if p.endswith('.mp3'): subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', p, '-ar', str(SR), '-ac', '2', 'out/pr/m3.wav'], check=True); p = 'out/pr/m3.wav'
    x, r = sf.read(p, always_2d=True); x = x if x.shape[1] == 2 else np.repeat(x[:, :1], 2, 1)
    if r != SR: g = np.gcd(r, SR); x = resample_poly(x, SR // g, r // g, axis=0)
    return x
rms = lambda a: np.sqrt((a ** 2).mean() + 1e-12); T = lambda t: int(t * SR)
song = load('audio/cc-by-tracks/1000_Handz_garage_baker.mp3'); a = T(20.02 - 19 * 60 / 134); M = song[a:a + N].copy()          # the beat drops on the logo
fade = np.ones(N); fade[T(42.6):] = np.linspace(1, 0, N - T(42.6)) ** 1.6; fade[:480] = np.linspace(0, 1, 480); M *= fade[:, None]; M *= 10 ** (-15 / 20) / rms(M[T(3):T(12)])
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
b = lambda n: n * 60 / 134; TS = [b(n) for n in (30, 38, 45, 51, 60, 66, 76, 83)]; key = '*Enter_Key_Soft*'
fx('60007_Swipe*', b(3) + .04, 10, hp=250)
for i in range(4): fx('*Enter_Key_Hard*', b(4 + i) + .02, 6, -.2 + .13 * i); fx('*thud_me*', b(4 + i) + .02, 10, length=.25)
fx('395368_Swish_5*', b(9) + .06, 9, hp=400); fx('60013_Clean_Whoosh*', b(13) + .18, 8, hp=200)
for i in range(4): fx('*click_00%d*' % (1 + i), b(15.6) + i * .07, 12, -.3 + .2 * i)
fx('389458_Whoosh_1*', b(18.8), 5, hp=150); fx('*thud_me*', b(19) + .01, 2, length=.45); fx('*glass_004*', b(19) + .05, 9, .1); fx(key, b(21) + .02, 5); fx('*thud_me*', b(21) + .01, 7, length=.3)
fx('60007_Swipe*', b(28) - .06, 8, hp=250); fx('60013_Clean_Whoosh*', b(30) - .28, 7, hp=200); fx(key, b(28) + 1.57, 8, .2)
fx('*glass_002*', TS[0] + b(3.2), 11, -.2); fx('*glass_005*', TS[0] + b(4.8), 11, .2)
for a in (TS[1], TS[2], TS[3], TS[6], TS[7]): fx('395368_Swish_5*', a + .05, 9, hp=400); fx(key, a + .24, 13, .2)
for n, p in ((.45, -.3), (1.4, -.3), (3, .3), (4.2, -.3)): fx('*glass_002*', TS[1] + b(n) + .06, 12, p)
fx('*click_001*', TS[2] - .40, 10); fx('*thud_me*', TS[2] + .26, 9, length=.25); fx('*click_003*', TS[2] + b(2) + .05, 11, .2); fx('*click_001*', TS[3] - .28, 11); fx('*Enter_Key_Hard*', TS[3] + .30, 9)
fx('*glass_001*', b(55) + .10, 6, .1); fx(key, TS[4] - .1, 8); fx('60013_Clean_Whoosh*', TS[4] + .10, 9, hp=250); fx('60007_Swipe*', TS[5] + .08, 9, hp=250)
for i in range(5): fx('*click_00%d*' % (1 + i), TS[5] + b(2 + i) + .04, 10, -.2 + .1 * i); fx('395368_Swish_5*', TS[5] + b(2 + i) + .45, 15, .4, hp=500)
for n in (1.6, 3, 4.2): fx('*Enter_Key_Hard*', TS[6] + b(n) + .02, 8)
fx('*Enter_Key_Hard*', TS[7] + b(1.3), 10); fx('60007_Swipe*', TS[7] + b(2.2) + .28, 9, -.3, hp=250)
fx('389458_Whoosh_1*', b(89) + .42, 7, hp=150); fx('*thud_me*', b(90.5) + .01, 5, length=.4); fx('*glass_004*', b(90.5) + .05, 11); fx(key, b(92.5) + .02, 5); fx('*thud_me*', b(92.5) + .01, 6, length=.35)
X = M + S; sf.write(sys.argv[1], X / max(1, np.abs(X).max() / .97), SR, subtype='FLOAT')
print('effects under music: %.1f dB' % (20 * np.log10(rms(M) / rms(S))))
