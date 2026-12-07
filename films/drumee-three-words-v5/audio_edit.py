"""Audio edit for C11 v5 'Three words' (18.26 s). No new voice take needed.
Usage: python3 -I audio_edit.py out/src_music.wav out/vo_src.wav out/music.wav out/vo_placed.wav

VO (Jon C11 take, energy onsets in VO time):
  segment A  src 0.00-10.40  -> film +0.20: hook ... "Files, chat, tasks." (Tasks ends ~10.1)
  CUT        src 10.40-12.50 -> the old "Share, lock, expire." line (Mohamed 7 Dec: only Files, Chat, Tasks)
  segment B  src 12.50-end   -> film 10.76 (= 12.50 + 0.20 - 1.94): "One team price." onward
  The cut is exactly one bar (1.94 s at 125 BPM), so the end words keep their place on the music.
Music ('Three-Hit Groove', 125 BPM, bar 1.94 s):
  film 0.00-6.79   groove, src 7.755 -> 14.545: hook + the three questions
  film 6.79-8.40   music stops dead: "Okay, try these." on the voice alone
  film 8.40-12.27  major section src 23.24-27.11, dropping on "Files" (8.42)
  film 12.27-14.21 bar repeat src 25.17-27.11 (once; v4 had it twice)
  film 14.21-      src 25.17 -> end (bar start on "Start" 14.14); 0.7 s fade at the end
"""
import sys
import numpy as np, soundfile as sf
M, sr = sf.read(sys.argv[1]); V, sr2 = sf.read(sys.argv[2]); assert sr == sr2 == 48000
DUR = 18.26; N = int(DUR * sr); S = lambda t: int(round(t * sr)); OFF = .20; BAR = 1.94
mus = np.zeros((N, 2)); vo = np.zeros((N, 2))
def place(dst, src, s0, s1, at, fin=0.0, fout=0.0):
    x = src[S(s0):S(min(s1, len(src) / sr))].copy(); n = len(x); t = np.arange(n) / sr
    if fin: x *= np.clip(t / fin, 0, 1)[:, None] ** .5
    if fout: x *= np.clip((n / sr - t) / fout, 0, 1)[:, None] ** .5
    i = S(at); n = min(n, N - i); dst[i:i + n] += x[:n]
F = .006
place(vo, V, 0.0, 10.40, OFF, fout=.03)
place(vo, V, 12.50, len(V) / sr, 12.50 + OFF - BAR, fin=F)
XF = .015
place(mus, M, 7.755, 14.545, 0.0, fout=.04)
place(mus, M, 23.24, 27.11 + XF, 8.40, fin=.004, fout=XF)
place(mus, M, 25.17, 27.11 + XF, 12.27, fin=XF, fout=XF)
place(mus, M, 25.17, 30.0, 14.21, fin=XF)
n = S(.7); mus[-n:] *= np.linspace(1, 0, n)[:, None] ** 1.5
sf.write(sys.argv[3], mus / np.abs(mus).max() * .89, sr, subtype='PCM_24')
sf.write(sys.argv[4], vo, sr, subtype='PCM_24'); print('wrote', sys.argv[3], sys.argv[4], DUR)
