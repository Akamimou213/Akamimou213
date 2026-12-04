"""Audio edit for C10 'Let's say you do' (37.6 s).
Usage: python3 -I audio_edit.py out/src_music.wav out/vo.wav out/music.wav out/vo_placed.wav
Music ("Bright Brief", 118 BPM, bars at 8.154 + n * 2.034 s): one loud bar (26.46-28.49) is repeated before the outro, so the
final hit (orig 32.56 s) lands at 34.60 s on "Drumee." The kick drop (8.154 s) lands right after "Let's say you do."
VO (ElevenLabs, Wyman): +0.10 s; the sign-off from 33.90 s moved a further +0.45 s so "Drumee" sits on the final hit.
"""
import sys
import numpy as np, soundfile as sf

M, sr = sf.read(sys.argv[1]); V, sr2 = sf.read(sys.argv[2]); OM, OV = sys.argv[3], sys.argv[4]
if V.ndim == 1: V = np.stack([V, V], 1)
assert sr == sr2 == 48000
DUR = 37.6; N = int(DUR * sr); S = lambda t: int(round(t * sr)); XF = S(.015)
B0, BAR = 8.154, 2.034; b13, b14 = B0 + 9 * BAR, B0 + 10 * BAR          # 26.46, 28.49
parts = [M[:S(b14)], M[S(b13):S(b14)], M[S(b14):]]
out = parts[0]
for p in parts[1:]:
    r = np.linspace(0, 1, XF)[:, None]
    out = np.concatenate([out[:-XF], out[-XF:] * np.cos(r * np.pi / 2) + p[:XF] * np.sin(r * np.pi / 2), p[XF:]])
mus = np.zeros((N, 2)); n = min(N, len(out)); mus[:n] = out[:n]
f = S(.8); mus[N - f:] *= np.linspace(1, 0, f)[:, None] ** 1.5
vo = np.zeros((N, 2)); cut = S(33.90)
a = V[:cut]; i = S(.10); vo[i:i + len(a)] += a
b = V[cut:]; i = S(33.90 + .55); vo[i:i + len(b)] += b[: N - i]
sf.write(OM, mus / np.abs(mus).max() * .89, sr, subtype='PCM_24'); sf.write(OV, vo, sr, subtype='PCM_24'); print('ok', DUR)
