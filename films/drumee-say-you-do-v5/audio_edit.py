"""Audio edit for C10 v3 (33.5 s). Music: the user's ElevenLabs 'Bright Brief' (118 BPM, bars at 8.154 + n * 2.034 s in the source),
started at src 2.76 so the kick drop (src 8.154) lands at 5.39 s, on "one workspace", and the final hit (src 32.56) at 29.80 s, on "$1"; the tail rings out to the end.
VO (Elijah, 7 Dec) placed at +0.10 s. Faded over the last 0.8 s.
Usage: python3 -I audio_edit.py out/src_music.wav out/vo.wav out/music.wav out/vo_placed.wav"""
import sys
import numpy as np, soundfile as sf
M, sr = sf.read(sys.argv[1]); V, sr2 = sf.read(sys.argv[2]); assert sr == sr2 == 48000
if M.ndim == 1: M = np.stack([M, M], 1)
DUR = 33.5; N = int(DUR * sr); S = lambda t: int(round(t * sr)); OFF = 2.76
out = np.zeros((N, 2)); vo = np.zeros((N, 2))
x = M[S(OFF):S(OFF + DUR)]; out[:len(x)] = x
n = S(.5); out[-n:] *= np.linspace(1, 0, n)[:, None] ** 1.5
out[:S(.004)] *= np.linspace(0, 1, S(.004))[:, None]
v = V[: N - S(.1)]; vo[S(.1):S(.1) + len(v)] = v
sf.write(sys.argv[3], out / np.abs(out).max() * .89, sr, subtype='PCM_24'); sf.write(sys.argv[4], vo, sr, subtype='PCM_24'); print('wrote', DUR)
