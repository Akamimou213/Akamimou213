"""Audio edit for C11 v4 'Three words' (20.2 s). Film time = VO time + 0.20 s.
Usage: python3 -I audio_edit.py out/src_music.wav out/vo_src.wav out/music.wav out/vo_placed.wav [share_take.wav]

VO (Jon C11 take, energy onsets in VO time):
  segment A    src 0.00-10.98  -> everything up to "Share," (Share onset 10.43)
  SHARE LINE   Iris: "Share, expire, track." The take says "Share, lock, expire.", so for now:
               "Share," (src 10.40-10.98) stays where it is; "lock" is cut;
               "expire." (src 11.60-12.33) moves to where "lock" was (onset 11.08, film 11.28);
               the "track" slot is left silent: VO 11.75-12.30 = film 11.95-12.50.
               With a new take of the whole line (5th argument), the take replaces VO 10.40-12.45:
               its first onset is placed at film 10.63 ("Share"). Re-time lines[1] in timeline.json
               to the new take's "Expire" and "Track" onsets.
  segment B    src 12.50-end   -> "One team price." onward, unchanged (One onset 12.58 = film 12.78)
Music ('Three-Hit Groove', 125 BPM, bar 1.94 s):
  film 0.00-6.79   groove, src 7.755 (downbeat) -> 14.545 (on a beat): hook + the owner's three questions
  film 6.79-8.40   music stops dead: "Okay, try these." on the voice alone
  film 8.40-12.27  major section src 23.24-27.11, dropping on "Files" (8.42)
  film 12.27-16.15 bar repeat src 25.17-27.11, twice
  film 16.15-      src 25.17 -> end (bar start on "Start"); hits land on the row (17.58) and the CTA click (18.08),
                   the closing hits ring under the hold; 0.7 s fade at the end
"""
import sys
import numpy as np, soundfile as sf
M, sr = sf.read(sys.argv[1]); V, sr2 = sf.read(sys.argv[2]); assert sr == sr2 == 48000
SHARE = sys.argv[5] if len(sys.argv) > 5 else None
DUR = 20.2; N = int(DUR * sr); S = lambda t: int(round(t * sr)); OFF = .20
mus = np.zeros((N, 2)); vo = np.zeros((N, 2))
def place(dst, src, s0, s1, at, fin=0.0, fout=0.0):
    x = src[S(s0):S(s1)].copy(); n = len(x); t = np.arange(n) / sr
    if fin: x *= np.clip(t / fin, 0, 1)[:, None] ** .5
    if fout: x *= np.clip((n / sr - t) / fout, 0, 1)[:, None] ** .5
    i = S(at); dst[i:i + n] += x[: N - i]
# ---- VO
F = .006
place(vo, V, 0.0, 10.98, OFF, fout=F)
if SHARE:
    X, sr3 = sf.read(SHARE); assert sr3 == 48000
    if X.ndim == 1: X = np.stack([X, X], 1)
    m = np.abs(X).mean(1); h = int(sr * .01); e = np.array([np.sqrt((m[i:i + h] ** 2).mean()) for i in range(0, len(m) - h, h)])
    on = np.argmax(20 * np.log10(e + 1e-9) > -38) / 100
    vo[S(10.40 + OFF):S(12.45 + OFF)] = 0
    place(vo, X, max(0, on - .03), len(X) / sr, 10.63 - .03, fin=F, fout=.03)
else:
    place(vo, V, 11.60, 12.33, 11.05 + OFF, fin=F, fout=F)   # "expire." into the "lock" slot
place(vo, V, 12.50, len(V) / sr, 12.50 + OFF, fin=F)
# ---- music
XF = .015
place(mus, M, 7.755, 14.545, 0.0, fout=.04)
place(mus, M, 23.24, 27.11 + XF, 8.40, fin=.004, fout=XF)
place(mus, M, 25.17, 27.11 + XF, 12.27, fin=XF, fout=XF)
place(mus, M, 25.17, 27.11 + XF, 14.21, fin=XF, fout=XF)
place(mus, M, 25.17, 30.0, 16.15, fin=XF)
n = S(.7); mus[-n:] *= np.linspace(1, 0, n)[:, None] ** 1.5
sf.write(sys.argv[3], mus / np.abs(mus).max() * .89, sr, subtype='PCM_24')
sf.write(sys.argv[4], vo, sr, subtype='PCM_24'); print('wrote', sys.argv[3], sys.argv[4], DUR, 'share take' if SHARE else 'track slot open: film 11.95-12.50')
