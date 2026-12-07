"""Audio edit for C11 v5 'Three words' (19.0 s). Only Files, Chat, Tasks: the "Share, lock, expire." line is cut.
Usage: python3 -I audio_edit.py out/src_music.wav out/vo_src.wav out/music.wav out/vo_placed.wav

VO (Jon C11 take, energy onsets in VO time):
  segment A  src 0.00-10.30 -> film + 0.20 s   (up to "tasks", onset 9.56 = film 9.76)
  cut        src 10.30-12.45 ("Share, lock, expire." and its pause)
  segment B  src 12.45-end  -> film - 1.74 s   ("One" 12.58 = film 10.84; exactly one music bar earlier than v4)
Music ('Three-Hit Groove', 125 BPM, bar 1.94 s):
  film 0.00-6.79   groove, src 7.755 -> 14.545: hook + the owner's three questions
  film 6.79-8.40   music stops dead: "Okay, try these." on the voice alone
  film 8.40-12.27  major section src 23.24-27.11, dropping on "Files" (8.42)
  film 12.27-14.21 bar repeat src 25.17-27.11 (once; v4 had two)
  film 14.21-      src 25.17 -> end (bar start on "Start" 14.14); hits on the logo row and the CTA click; 0.7 s fade
"""
import sys
import numpy as np, soundfile as sf
M, sr = sf.read(sys.argv[1]); V, sr2 = sf.read(sys.argv[2]); assert sr == sr2 == 48000
DUR = 19.0; N = int(DUR * sr); S = lambda t: int(round(t * sr)); OFF = .20
mus = np.zeros((N, 2)); vo = np.zeros((N, 2))
def place(dst, src, s0, s1, at, fin=0.0, fout=0.0):
    x = src[S(s0):S(s1)].copy(); n = len(x); t = np.arange(n) / sr
    if fin: x *= np.clip(t / fin, 0, 1)[:, None] ** .5
    if fout: x *= np.clip((n / sr - t) / fout, 0, 1)[:, None] ** .5
    i = S(at); dst[i:i + n] += x[: N - i]
# ---- VO
F = .006
place(vo, V, 0.0, 10.30, OFF, fout=.03)
place(vo, V, 12.45, len(V) / sr, 12.45 - 1.74, fin=.01)
# ---- music
XF = .015
place(mus, M, 7.755, 14.545, 0.0, fout=.04)
place(mus, M, 23.24, 27.11 + XF, 8.40, fin=.004, fout=XF)
place(mus, M, 25.17, 27.11 + XF, 12.27, fin=XF, fout=XF)
place(mus, M, 25.17, 30.0, 14.21, fin=XF)
n = S(.7); mus[-n:] *= np.linspace(1, 0, n)[:, None] ** 1.5
sf.write(sys.argv[3], mus / np.abs(mus).max() * .89, sr, subtype='PCM_24')
sf.write(sys.argv[4], vo, sr, subtype='PCM_24'); print('wrote', sys.argv[3], sys.argv[4], DUR)
