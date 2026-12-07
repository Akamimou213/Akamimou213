"""Audio edit for C11 r5 'Three words' (21.2 s). Film time = VO time + 0.20 s.
Usage: python3 -I audio_edit.py out/src_music.wav out/vo_take5.wav out/music.wav out/vo_placed.wav

VO: Jon's full take 5 (18.2 s), placed whole at film 0.20 (no cuts, no gap slot).
Music ('Three-Hit Groove', 125 BPM, beat .485 s, bar 1.94 s):
  film 0.00-6.73   groove, src 7.755 -> 14.485: hook + the owner's three questions; stops dead before "Okay" (6.74)
  film 6.73-8.64   music off: "Okay, try these." on the voice alone
  film 8.64-12.51  major section src 23.24-27.11, dropping on "Files" (8.66)
  film 12.51-16.39 bar repeat src 25.17-27.11, twice
  film 16.39-      src 25.17 -> end (bar start); beat 2 = "Start" (16.83), beat 3 = row (17.84), beat 4 = CTA click (18.8)
                   0.7 s fade at the end (music source ends at 21.22)
"""
import sys
import numpy as np, soundfile as sf
M, sr = sf.read(sys.argv[1]); V, sr2 = sf.read(sys.argv[2]); assert sr == sr2 == 48000
DUR = 21.2; N = int(DUR * sr); S = lambda t: int(round(t * sr)); OFF = .20
mus = np.zeros((N, 2)); vo = np.zeros((N, 2))
def place(dst, src, s0, s1, at, fin=0.0, fout=0.0):
    x = src[S(s0):S(s1)].copy(); n = len(x); t = np.arange(n) / sr
    if fin: x *= np.clip(t / fin, 0, 1)[:, None] ** .5
    if fout: x *= np.clip((n / sr - t) / fout, 0, 1)[:, None] ** .5
    i = S(at); dst[i:i + n] += x[: N - i]
# ---- VO: the whole take, no cuts, no gap slot
place(vo, V, 0.0, len(V) / sr, OFF, fin=.004)
# ---- music
XF = .015
place(mus, M, 7.755, 14.485, 0.0, fout=.04)   # stops dead at film 6.73, before "Okay" (6.74)
place(mus, M, 23.24, 27.11 + XF, 8.64, fin=.004, fout=XF)
place(mus, M, 25.17, 27.11 + XF, 12.51, fin=XF, fout=XF)
place(mus, M, 25.17, 27.11 + XF, 14.45, fin=XF, fout=XF)
place(mus, M, 25.17, 30.0, 16.39, fin=XF)
n = S(.7); mus[-n:] *= np.linspace(1, 0, n)[:, None] ** 1.5
sf.write(sys.argv[3], mus / np.abs(mus).max() * .89, sr, subtype='PCM_24')
sf.write(sys.argv[4], vo, sr, subtype='PCM_24'); print('wrote', sys.argv[3], sys.argv[4], DUR)
