"""Cuts the recorded take into phrases, places them on the film's own timeline and writes vo.js (word times for the pictures) and out/vo.wav.
Usage: python3 -I vo.py words.json   (words.json: [{w,a,b}] from words.py on assets/vo/take.mp3)"""
import json, sys, subprocess, numpy as np, soundfile as sf
SR = 48000; DUR = 60.5
subprocess.run('ffmpeg -nostdin -loglevel error -y -i assets/vo/take.mp3 -ac 1 -ar 48000 out/take.wav', shell=True, check=True); x, _ = sf.read('out/take.wav')
# phrase in the take (start, end) -> where it starts in the film
P = [(.10, 1.51, .35), (2.06, 3.35, 2.15), (3.96, 5.30, 4.10), (5.61, 6.95, 5.65), (7.50, 8.39, 7.30), (8.66, 9.61, 8.40), (10.02, 10.52, 9.70), (10.77, 11.59, 10.40), (12.08, 14.10, 11.60),
     (14.60, 15.85, 14.00), (16.34, 17.61, 15.55), (18.67, 20.0, 17.45), (20.58, 21.45, 19.15), (22.46, 23.26, 21.45), (23.64, 24.15, 22.60), (24.61, 25.96, 23.80), (26.21, 27.95, 25.35), (28.37, 30.30, 27.55), (30.55, 33.38, 29.70),
     (33.83, 35.26, 33.00), (35.66, 39.41, 34.78), (39.81, 42.11, 39.20), (42.54, 43.42, 41.95), (43.77, 44.85, 43.05), (45.28, 46.17, 44.60), (46.58, 47.37, 45.80), (47.73, 48.40, 46.85), (48.76, 50.36, 48.00), (50.70, 51.77, 49.85),
     (52.39, 53.50, 51.45), (54.14, 54.75, 53.00), (55.28, 56.31, 54.05), (57.22, 57.77, 55.95), (58.18, 59.57, 56.80)]
out = np.zeros(int(DUR * SR)); W = json.load(open(sys.argv[1])); V = []; D = []
C = [4, 6, 5, 3, 3, 3, 1, 2, 4, 4, 5, 4, 3, 2, 1, 5, 6, 5, 7, 5, 14, 6, 5, 4, 2, 2, 2, 6, 4, 6, 2, 4, 1, 4]                 # words per phrase
for a, b, t in P:
    i, j = int((a - .06) * SR), int((b + .14) * SR); s = x[max(0, i):j].copy(); f = int(.03 * SR); s[:f] *= np.linspace(0, 1, f); s[-2 * f:] *= np.linspace(1, 0, 2 * f); k = int((t - (a - max(0, i) / SR)) * SR); out[k:k + len(s)] += s
    for n in range(C[len(D)]): w = W[len(V)]; V.append(dict(w=w['w'].strip('?,.'), t=round(t if n == 0 else max(V[-1]['t'] + .1, w['a'] - a + t), 3)))
    V[-1]['e'] = round(b - a + t, 3); D.append(1)
assert len(V) == len(W), (len(V), len(W))
sf.write('out/vo.wav', out / np.abs(out).max() * .9, SR); open('vo.js', 'w').write('// word start times in the film, from vo.py\nwindow.VO=' + json.dumps(V) + ';\n')
print(len(V), 'words'); print(' '.join(f"{v['w']}@{v['t']}" for v in V))
