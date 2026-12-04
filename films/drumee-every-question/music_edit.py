"""Music edit for C09 'Every question ends with you' (12.5 s). Two ElevenLabs tracks, cut on the bar grid (112 BPM).
Usage: python3 -I music_edit.py out/src_tension.wav out/src_release.wav out/music.wav
  0.00-3.40  "After the Tension" 0-3.40 s: pizzicato on D, ticking 8ths (the notifications pile up)
  3.40-3.65  hard stop, silence (the pile collapses)
  3.65-7.94  "Calm After The Rush" bars 1-2 (G | D), 0-4.29 s: the Drumee panel opens
  7.94-12.5  same track from its last G bar (12.87 s), final chord, faded over the last 0.6 s: end card
D -> G across the 7.94 s splice is V -> I, so the jump sounds written. 25 ms equal-power crossfade at the splice.
"""
import sys
import numpy as np, soundfile as sf

A, sr = sf.read(sys.argv[1]); Bt, sr2 = sf.read(sys.argv[2]); OUT = sys.argv[3]
assert sr == sr2 == 48000
DUR = 12.5; N = int(DUR * sr); out = np.zeros((N, 2))
S = lambda t: int(round(t * sr))

def place(src, s0, s1, at, fin=0.0, fout=0.0):
    x = src[S(s0):S(s1)].copy(); n = len(x); t = np.arange(n) / sr
    if fin: x *= np.clip(t / fin, 0, 1)[:, None]
    if fout: x *= np.clip((n / sr - t) / fout, 0, 1)[:, None]
    i = S(at); out[i:i + n] += x[: N - i]

XF = .025
place(A, 0.0, 3.40, 0.0, fout=.015)                                    # tension, clean stop at 3.40
place(Bt, 0.0, 4.29 + XF, 3.65, fin=.004, fout=XF)                     # release bars 1-2
place(Bt, 12.87 - XF, 12.87 + (DUR - 7.94), 7.94 - XF, fin=XF)         # last G bar + final chord
n = S(.6); out[-n:] *= np.linspace(1, 0, n)[:, None] ** 1.5            # final fade
sf.write(OUT, out / np.abs(out).max() * .89, sr, subtype='PCM_24'); print('wrote', OUT, DUR)
