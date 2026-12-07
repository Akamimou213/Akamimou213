"""Audio edit for C12 v3 (15.6 s). Music: the user's ElevenLabs 'Late Afternoon Loop' (90.7 BPM, bar 2.667 s) from its first downbeat (src 2.69),
so section starts sit near the downbeats (2.67, 5.33, 8.0, 10.67, 13.33). Faded over the last 0.7 s. VO (Jon, 7 Dec) placed at +0.10 s.
Usage: python3 -I audio_edit.py out/src_music.wav out/vo.wav out/music.wav out/vo_placed.wav"""
import sys
import numpy as np, soundfile as sf
M, sr = sf.read(sys.argv[1]); V, sr2 = sf.read(sys.argv[2]); assert sr == sr2 == 48000
DUR = 15.6; N = int(DUR * sr); S = lambda t: int(round(t * sr))
out = np.zeros((N, 2)); vo = np.zeros((N, 2))
x = M[S(2.69):S(2.69 + DUR)]; out[:len(x)] = x
n = S(.7); out[-n:] *= np.linspace(1, 0, n)[:, None] ** 1.5
out[:S(.004)] *= np.linspace(0, 1, S(.004))[:, None]
v = V[: N - S(.1)]; vo[S(.1):S(.1) + len(v)] = v
sf.write(sys.argv[3], out / np.abs(out).max() * .89, sr, subtype='PCM_24'); sf.write(sys.argv[4], vo, sr, subtype='PCM_24'); print('wrote', DUR)
