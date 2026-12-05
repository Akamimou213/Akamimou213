"""Audio edit for C11 'In three words' (19.0 s). Music: the user's ElevenLabs 'Three-Hit Groove' (125 BPM, bar 1.94 s).
Usage: python3 -I audio_edit.py out/src_music.wav out/vo.wav out/music.wav out/vo_placed.wav
  film 0.00-7.26   groove, src 7.755 (downbeat) -> 15.015: the hook and the owner's three questions
  film 7.26-8.60   music stops dead: "Okay, try these." on the voice alone
  film 8.60-12.47  major section, src 23.24-27.11 (2 bars), dropping on "Files"
  film 12.47-      src 25.17 -> end (bar repeat); the track's final hit (src 29.05) lands at 16.35, on "Start for $1"
VO: whole take placed at +0.30 s.
"""
import sys
import numpy as np, soundfile as sf
M, sr = sf.read(sys.argv[1]); V, sr2 = sf.read(sys.argv[2]); assert sr == sr2 == 48000
DUR = 19.0; N = int(DUR * sr); S = lambda t: int(round(t * sr))
out = np.zeros((N, 2)); vo = np.zeros((N, 2))
def place(dst, src, s0, s1, at, fin=0.0, fout=0.0):
    x = src[S(s0):S(s1)].copy(); n = len(x); t = np.arange(n) / sr
    if fin: x *= np.clip(t / fin, 0, 1)[:, None] ** .5
    if fout: x *= np.clip((n / sr - t) / fout, 0, 1)[:, None] ** .5
    i = S(at); dst[i:i + n] += x[: N - i]
XF = .015
place(out, M, 7.755, 15.015, 0.0, fout=.03)
place(out, M, 23.24, 27.11 + XF, 8.60, fin=.004, fout=XF)
place(out, M, 25.17, 30.0, 12.47, fin=XF)
n = S(.8); out[-n:] *= np.linspace(1, 0, n)[:, None] ** 1.5
place(vo, V, 0, len(V) / sr, .30)
sf.write(sys.argv[3], out / np.abs(out).max() * .89, sr, subtype='PCM_24')
sf.write(sys.argv[4], vo, sr, subtype='PCM_24'); print('wrote', sys.argv[3], sys.argv[4], DUR)
