"""Audio edit for C13 'Too many tabs' (29.5 s). Music: the user's ElevenLabs 'Bright Line' (110.3 BPM), used whole from 0;
its final hit (~26 s) lands under "Start for $1"; the ring-out carries the end card. VO (ElevenLabs Elijah) placed at +0.30 s.
Usage: python3 -I audio_edit.py out/src_music.wav out/vo.wav out/music.wav out/vo_placed.wav
"""
import sys
import numpy as np, soundfile as sf
M, sr = sf.read(sys.argv[1]); V, sr2 = sf.read(sys.argv[2]); assert sr == sr2 == 48000
DUR = 29.5; N = int(DUR * sr); S = lambda t: int(round(t * sr))
out = np.zeros((N, 2)); vo = np.zeros((N, 2))
x = M[:N]; out[:len(x)] = x; n = S(.5); out[-n:] *= np.linspace(1, 0, n)[:, None] ** 1.5
v = V[: N - S(.3)]; vo[S(.3):S(.3) + len(v)] = v
sf.write(sys.argv[3], out / np.abs(out).max() * .89, sr, subtype='PCM_24'); sf.write(sys.argv[4], vo, sr, subtype='PCM_24'); print('wrote', DUR)
