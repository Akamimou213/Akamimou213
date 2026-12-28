"""Finds pieces that vanish or appear for one single frame: a block that jumps away from both neighbours while the neighbours agree. Usage: python3 -I tools/flicker.py film.mp4"""
import subprocess, sys, numpy as np
from scipy.ndimage import uniform_filter
W, H = 192, 108; p = subprocess.Popen(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', sys.argv[1], '-vf', f'scale={W}:{H}:flags=area,format=gray', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE); prev = []; n = 0; bad = []
while (b := p.stdout.read(W * H)):
    if len(b) < W * H: break
    prev.append(np.frombuffer(b, np.uint8).astype(np.int16)); n += 1
    if len(prev) == 3:
        a, c, d = prev; m = (np.abs(c - a) > 14) & (np.abs(c - d) > 14) & (np.abs(a - d) < 5); 
        solid = int((uniform_filter(m.astype(np.float32), 9) > .93).sum())                    # a solid patch, not the edge of something fast
        if solid > 3: bad.append((round((n - 2) / 60, 3), solid))
        prev.pop(0)
print(n, 'frames,', len(bad), 'one-frame pops', sorted(bad, key=lambda x: -x[1])[:36])
