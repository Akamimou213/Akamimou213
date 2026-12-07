"""Audio edit for C11 v3 'Three words' (13.2 s, music only). Music: the user's ElevenLabs 'Three-Hit Groove' (125 BPM, beat 0.485 s, bar 1.94 s).
  film 0.00-3.88   groove, src 7.755 (downbeat) -> 11.635: the hook and the owner's three questions
  film 3.88-7.75   major section, src 23.24-27.11 (2 bars), dropping on "Files"
  film 7.75-       src 25.17 -> end (bar repeat); the track's final hit (src 29.05) lands at 11.63, on "US$1."
Usage: python3 -I audio_edit.py out/src_music.wav out/music.wav"""
import sys
import numpy as np, soundfile as sf
M, sr = sf.read(sys.argv[1]); assert sr == 48000
DUR = 13.2; N = int(DUR * sr); S = lambda t: int(round(t * sr))
out = np.zeros((N, 2))
def place(src, s0, s1, at, fin=0.0, fout=0.0):
    x = src[S(s0):S(s1)].copy(); n = len(x); t = np.arange(n) / sr
    if fin: x *= np.clip(t / fin, 0, 1)[:, None] ** .5
    if fout: x *= np.clip((n / sr - t) / fout, 0, 1)[:, None] ** .5
    i = S(at); out[i:i + n] += x[: N - i]
XF = .015
place(M, 7.755, 11.635 + XF, 0.0, fout=XF)
place(M, 23.24, 27.11 + XF, 3.88, fin=XF, fout=XF)
place(M, 25.17, 30.0, 7.75, fin=XF)
out[:S(.004)] *= np.linspace(0, 1, S(.004))[:, None]
sf.write(sys.argv[2], out / np.abs(out).max() * .89, sr, subtype='PCM_24'); print('wrote', DUR)
