"""Cuts the recorded take into phrases and places them on the film's 120 BPM grid. Usage: python3 -I tools/voice.py take.mp3 public/audio/vo.wav"""
import subprocess, sys, numpy as np, soundfile as sf
SR = 48000; DUR = 60
subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', sys.argv[1], '-ac', '1', '-ar', str(SR), '/tmp/take48.wav'], check=True); x, _ = sf.read('/tmp/take48.wav')
# (start, end) in the take -> film time
P = [(.07, 2.06, .40), (2.45, 3.26, 3.0), (3.47, 4.68, 4.0), (4.90, 7.18, 5.5), (7.57, 8.58, 8.5), (8.65, 12.16, 10.0), (12.47, 14.62, 14.0), (14.88, 16.27, 16.75), (16.62, 17.22, 18.5), (17.45, 18.3, 19.25),
     (18.82, 21.52, 21.0), (21.93, 23.1, 24.5), (23.33, 24.0, 25.9), (24.14, 25.34, 26.9), (25.71, 26.86, 29.25), (27.11, 27.80, 31.0), (27.80, 28.37, 31.75), (28.45, 29.0, 32.5), (29.12, 29.81, 33.25), (29.91, 30.47, 34.0), (30.55, 31.08, 34.75),
     (31.35, 33.9, 36.0), (34.31, 35.42, 40.0), (35.52, 36.02, 41.5), (36.15, 37.5, 42.25), (37.74, 38.7, 45.0), (38.84, 40.27, 46.5), (40.62, 41.38, 49.5), (41.6, 42.26, 50.5), (42.32, 43.38, 51.5), (43.64, 44.43, 53.5), (44.67, 45.82, 54.5), (46.14, 46.75, 57.0)]
out = np.zeros(DUR * SR)
for n, (a, b, t) in enumerate(P):
    if n == 15: w = x[int(27.6 * SR):int(28.0 * SR)]; e = np.convolve(w ** 2, np.ones(960) / 960, 'same'); cut = 27.6 + e.argmin() / SR; b = cut
    if n == 16: a = cut
    i, j = int((a - .02) * SR), int((b + .06) * SR); s = x[i:j].copy(); act = np.convolve(s ** 2, np.ones(2400) / 2400, 'same'); lv = 10 * np.log10(act[act > act.max() * .06].mean()); s *= 10 ** (np.clip(-17.5 - lv, -5, 7) / 20); f = int(.012 * SR); g = int(.05 * SR); s[:f] *= np.linspace(0, 1, f); s[-g:] *= np.linspace(1, 0, g); q = int((t - .02) * SR); out[q:q + len(s)] += s
sf.write(sys.argv[2], out / np.abs(out).max() * .9, SR); print('split at', round(cut, 2))
