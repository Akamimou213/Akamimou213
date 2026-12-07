"""C03 v5: fit 'Warm Reset' (108 BPM) to the 11.1 s cut, on the bar grid.
Usage: python3 -I edit_music.py timeline.json in.wav out/music.wav
0-3.06 s: the track's first bars under the hires; 3.06-3.33: a true rest (the stillness before the turn);
3.33 ->: the track from its bar 2 (2.22 s) onward, so a bar downbeat lands with the Drumee tile; its natural ending decays near the end."""
import json, sys, numpy as np, soundfile as sf
TL = json.load(open(sys.argv[1])); x, sr = sf.read(sys.argv[2]); D = TL['duration']; N = int(D * sr)
if x.ndim == 1: x = x[:, None]
land = TL['story']['land']; rest = land - .27; bar = 4 * 60 / TL['bpm']; xf = int(.015 * sr)
y = np.zeros((N, x.shape[1]))
a = int(rest * sr); y[:a] = x[:a]; f = int(.06 * sr); y[a - f:a] *= np.linspace(1, 0, f)[:, None] ** 2
b = int((land - .03) * sr); s = int((bar - .03) * sr); n = min(N - b, len(x) - s); seg = x[s:s + n].copy()
seg[:xf] *= np.sin(np.linspace(0, np.pi / 2, xf))[:, None]; y[b:b + n] += seg
t = np.arange(N) / sr; y *= np.clip((D - t) / .4, 0, 1)[:, None]
sf.write(sys.argv[3], y, sr, subtype='PCM_24'); print('wrote', sys.argv[3])
