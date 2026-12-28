"""python3 -I tools/check.py FILM.mp4 : finds single-frame flashes, frozen stretches and loudness problems in the delivered file."""
import subprocess, sys, numpy as np
f = sys.argv[1]; W, H = 192, 108
r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'scale={W}:{H}:flags=area,format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
x = np.frombuffer(r, np.uint8).reshape(-1, H, W).astype(np.float32); n = len(x)
d1 = np.abs(x[1:] - x[:-1]).mean((1, 2)); d2 = np.abs(x[2:] - x[:-2]).mean((1, 2))
# a flash: the frame differs from both neighbours while the neighbours agree with each other
flash = [i + 1 for i in range(n - 2) if min(d1[i], d1[i + 1]) > 2.2 and d2[i] < .45 * min(d1[i], d1[i + 1])]
loc = np.array([np.abs(2 * x[i] - x[i - 1] - x[i + 1]).reshape(H // 12, 12, W // 12, 12).mean((1, 3)).max() if 0 < i < n - 1 else 0 for i in range(n)])
near = np.array([np.median(loc[max(0, i - 6):i + 7]) for i in range(n)]); odd = [i for i in range(n) if loc[i] > 30 and loc[i] > 6 * near[i] + 6]
still, s = [], 0
for i, v in enumerate(d1):
    if v > .02: 
        if i - s > 54: still.append((round(s / 60, 2), round(i / 60, 2)))
        s = i + 1
print('frames', n, 'flashes', [round(i / 60, 3) for i in flash]); print('local jumps', [round(i / 60, 3) for i in odd]); print('still for over 0.9 s', still + ([(round(s / 60, 2), round(n / 60, 2))] if n - s > 54 else []))
print(subprocess.run(f"ffmpeg -hide_banner -nostdin -i {f} -af ebur128=peak=true -f null - 2>&1 | grep -A14 Summary | grep -E 'I:|LRA:|Peak:'", shell=True, capture_output=True, text=True).stdout)
