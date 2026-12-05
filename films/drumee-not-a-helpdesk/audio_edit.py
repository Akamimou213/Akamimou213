"""Audio edit for C12 'Not a help desk' (24.2 s). Music: the user's ElevenLabs 'Late Afternoon Loop' (90.7 BPM, bar 2.66 s).
Usage: python3 -I audio_edit.py out/src_music.wav out/vo.wav out/music.wav out/vo_placed.wav
Music from its first downbeat (src 2.69) to the end of its final chord (src ~26.9), faded over the last 0.6 s. VO placed at +0.40 s.
"""
import sys
import numpy as np, soundfile as sf
M, sr = sf.read(sys.argv[1]); V, sr2 = sf.read(sys.argv[2]); assert sr == sr2 == 48000
DUR = 24.2; N = int(DUR * sr); S = lambda t: int(round(t * sr))
out = np.zeros((N, 2)); vo = np.zeros((N, 2))
x = M[S(2.69):S(2.69 + DUR)]; out[:len(x)] = x
n = S(.6); out[-n:] *= np.linspace(1, 0, n)[:, None] ** 1.5
out[:S(.004)] *= np.linspace(0, 1, S(.004))[:, None]
v = V[: N - S(.4)]; vo[S(.4):S(.4) + len(v)] = v
sf.write(sys.argv[3], out / np.abs(out).max() * .89, sr, subtype='PCM_24'); sf.write(sys.argv[4], vo, sr, subtype='PCM_24'); print('wrote', DUR)
