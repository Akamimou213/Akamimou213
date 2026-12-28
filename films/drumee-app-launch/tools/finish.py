"""python3 -I tools/finish.py RAW.mp4 OUT.mp4 [audio.wav]: averages the blur passes in linear light, adds the sound, encodes."""
import json, subprocess, sys, numpy as np
raw, out = sys.argv[1:3]; wav = sys.argv[3] if len(sys.argv) > 3 and sys.argv[3] != '-' else None; skip = int(sys.argv[4]) if len(sys.argv) > 4 else 0; stop = int(sys.argv[5]) if len(sys.argv) > 5 else 10 ** 9   # use only frames skip..stop of the raw file
g = json.load(open(raw + '.groups.json')); W, H = map(int, subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', raw], capture_output=True, text=True).stdout.strip().split(','))
M = 'scale=in_color_matrix=bt709:in_range=tv:out_range=pc'
r = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', raw, '-vf', M, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE, bufsize=10 ** 8)
a = ['-i', wav, '-map', '0:v', '-map', '1:a', '-c:a', 'aac', '-b:a', '320k'] if wav else []
w = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(g['fps']), '-i', '-', *a, '-vf', 'scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', '-tune', 'animation', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
LIN = ((np.arange(256) / 255) ** 2.2 * 65535).astype(np.uint32); INV = (((np.arange(65536) / 65535) ** (1 / 2.2)) * 255 + .5).astype(np.uint8); n = W * H * 3
for j, k in enumerate(g['groups']):
    if j < skip: r.stdout.read(n * k); continue
    if j >= stop: r.kill(); break
    if k == 1: w.stdin.write(r.stdout.read(n)); continue
    s = np.zeros(n, np.uint32)
    for _ in range(k): s += LIN[np.frombuffer(r.stdout.read(n), np.uint8)]
    w.stdin.write(INV[np.minimum(s // k, 65535)].tobytes())
w.stdin.close(); w.wait(); r.wait(); print('frames', len(g['groups']))
