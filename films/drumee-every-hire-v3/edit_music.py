"""C03 v4: fit the supplied ElevenLabs track ('Warm Reset', 108 BPM, 15.44 s) to the picture, on the bar grid.
Usage: python3 -I edit_music.py timeline.json in.wav out/music.wav
The track's own content ends ~8 s (fade to silence by 9 s). We keep its first 5.56 s, cut a true rest for the stillness
(5.56-6.11 s), resume on the merge, then re-use its own bars (src 2.22-4.44 for the proof, 4.44-6.67 at -2 dB for the CTA, its intro bar for the logo build)
and end on its natural ending (src 6.67 ->), which decays into the last frame. Splices sit 30 ms before grid points with
15 ms equal-power crossfades, so each bar's first transient stays intact. No new notes are added."""
import json, sys, numpy as np, soundfile as sf
TL = json.load(open(sys.argv[1])); x, sr = sf.read(sys.argv[2]); out_p = sys.argv[3]
D = TL['duration']; N = int(D * sr); bar = 4 * 60 / TL['bpm']; pre = .03; xf = int(.015 * sr)
# (out_start, out_end, src_start); None = rest
plan = [(0, 3.25 * bar, 0), (3.25 * bar, 3.5 * bar, None),          # 0-7.22 s: the pile on the track's own first bars; 7.22-7.78: a true rest (stillness)
        (3.5 * bar, 4.5 * bar, 2 * bar), (4.5 * bar, 5 * bar, 0, .9),   # 7.78: the drop (src bar 3) under the Drumee tile; 10.0: intro bar as the end card forms
        (5 * bar, 6 * bar, .5 * bar, .9), (6 * bar, D, 3 * bar)]                     # 11.11: intro bar (end card hold); 13.33: the natural ending
y = np.zeros((N, x.shape[1]))
for o0, o1, s0, *gn in plan:
    a, b = max(0, int((o0 - pre) * sr)), min(N, int((o1 - pre) * sr) + xf)
    seg = np.zeros((b - a, x.shape[1]))
    if s0 is not None:
        s = max(0, int((s0 - pre) * sr)); n = min(b - a, len(x) - s); seg[:n] = x[s:s + n]
    r = np.linspace(0, 1, xf)[:, None]
    if a > 0: seg[:xf] *= np.sin(r * np.pi / 2)
    if b < N: seg[-xf:] *= np.cos(r * np.pi / 2)
    y[a:b] += seg * (gn[0] if gn else 1)
# the stillness is a real rest: 60 ms release into it
a = int((3.25 * bar - pre) * sr); f = int(.06 * sr); y[a - f:a] *= np.linspace(1, 0, f)[:, None] ** 2
# the track's own ending (src 8.0 s) now lands at ~14.7 s and decays into the last frame; 0.3 s safety fade
t = np.arange(N) / sr; y *= np.clip((D - t) / .3, 0, 1)[:, None]
sf.write(out_p, y, sr, subtype='PCM_24'); print('wrote', out_p)
# key check: chroma of the source (so the tonal SFX can be checked against it)
m = x.mean(1)[: int(8 * sr)]; S = np.abs(np.fft.rfft(m)); fr = np.fft.rfftfreq(len(m), 1 / sr); ch = np.zeros(12)
sel = (fr > 60) & (fr < 2000); pc = np.round(12 * np.log2(fr[sel] / 440) + 69).astype(int) % 12
np.add.at(ch, pc, S[sel] ** 2); names = 'C C# D D# E F F# G G# A A# B'.split()
print('pitch classes by energy:', ' '.join(names[i] for i in np.argsort(ch)[::-1][:7]))
