"""Cut the 8.0 s seamless music loop for C08 from the ElevenLabs 'Open Loop' track (120 BPM, 16 s).
Usage: python3 -I loop_music.py timeline.json <Open_Loop.wav> out/music.wav [start_s=4.0]
Takes 4 bars from start_s (bars 3-6: picked for the best seam, timbre similarity 0.990 between the bar after the cut and the
loop's first bar). At the wrap, the end's real continuation crossfades (60 ms, equal power) into the loop's first samples, so the
last sample flows into the first with no click and no gap. Sound effects stay in music.py (its sfx.wav).
"""
import json, sys
import numpy as np, soundfile as sf
TL = json.load(open(sys.argv[1])); x, sr = sf.read(sys.argv[2], always_2d=True)
a = int(round((float(sys.argv[4]) if len(sys.argv) > 4 else 4.0) * sr)); N = int(round(TL['duration'] * sr))
assert a + N + sr // 10 <= len(x), 'not enough audio after the loop for the seam'
y = x[a:a + N].copy(); f = int(.06 * sr); p = np.linspace(0, np.pi / 2, f)[:, None]
y[:f] = x[a + N:a + N + f] * np.cos(p) + x[a:a + f] * np.sin(p)
sf.write(sys.argv[3], y / np.abs(y).max() * .8, sr, subtype='PCM_24'); print('wrote', sys.argv[3], N / sr, 's')
