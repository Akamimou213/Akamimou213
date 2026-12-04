"""Seamless audio for the 8.889 s loop. Usage: python3 -I loop_audio.py timeline.json Warm_Reset.wav out/music.wav out/sfx.wav
Music: two bars of the ElevenLabs track (src 2.222-6.667 s, full groove, D major) played twice. Each seam overlaps the outgoing bar's
real 25 ms continuation (an L-cut), so the last sample flows into the first. SFX: a soft two-partial
'new file' blip on every beat (one per row), alternating A6/D7 (in key), quiet, panned a little right toward the rows."""
import json, sys, numpy as np, soundfile as sf
TL = json.load(open(sys.argv[1])); x, sr = sf.read(sys.argv[2])
D = TL['duration']; N = int(round(D * sr)); beat = 60 / TL['bpm']; bar = 4 * beat
a, b = int(round(1 * bar * sr)), int(round(3 * bar * sr)); seg = x[a:b]; L = len(seg)
y = np.concatenate([seg, seg])[:N].copy()
# each seam (mid-loop at L, and the wrap at 0) jumps from src 6.667 back to src 2.222. Overlap the outgoing bar's real
# continuation (src 6.667 + 0..25 ms, fading out) on top of the incoming bar, so its ring-out isn't cut: an L-cut, sample-exact
# at the wrap because position 0 receives the tail of the loop's own end.
f = int(.025 * sr); fo = np.cos(np.linspace(0, 1, f) * np.pi / 2)[:, None]
tail = x[b:b + f] * fo
for k in (0, L):
    if k + f <= N: y[k:k + f] += tail
s = np.zeros((N, 2)); t = np.arange(int(.35 * sr)) / sr
for k in range(TL['steps_per_loop']):
    fr = 1760 if k % 2 == 0 else 2349.3
    blip = (np.sin(2 * np.pi * fr * t) + .3 * np.sin(2 * np.pi * fr * 2 * t)) * np.minimum(1, t / .002) * np.exp(-t / .07)
    i = int(round(k * beat * sr)) - int(.03 * sr)    # leads the row's arrival by ~1 frame
    for ch, gch in ((0, .8), (1, 1.0)):
        idx = (np.arange(len(blip)) + i) % N; s[idx, ch] += blip * gch
sf.write(sys.argv[3], y, sr, subtype='PCM_24'); sf.write(sys.argv[4], s / np.abs(s).max() * .5, sr, subtype='PCM_24'); print('ok')
