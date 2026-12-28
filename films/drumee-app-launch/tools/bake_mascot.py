"""Bake the mascot: the official Drumee mark, inflated into a soft solid and lit once.
Eyes are left out (they are drawn live so they can look and blink)."""
import re, sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import distance_transform_edt, gaussian_filter
S = 20; W, H = 61 * S, 50 * S; PAD = 7 * S
d = re.search(r'd="([^"]+)"', open('public/brand/mark-white.svg').read()).group(1).split('Z')[0]
tok = re.findall(r'[MLHVCZ]|-?\d*\.?\d+(?:e-?\d+)?', d); pts = []; i = 0; cur = (0, 0)
while i < len(tok):
    c = tok[i]
    if c == 'M': cur = (float(tok[i+1]), float(tok[i+2])); pts.append(cur); i += 3; continue
    if c == 'C': i += 1
    p = [float(v) for v in tok[i:i+6]]; i += 6
    for u in np.linspace(0, 1, 60)[1:]:
        a, b, e, f = (1-u)**3, 3*u*(1-u)**2, 3*u*u*(1-u), u**3
        pts.append((a*cur[0]+b*p[0]+e*p[2]+f*p[4], a*cur[1]+b*p[1]+e*p[3]+f*p[5]))
    cur = (p[4], p[5])
A = 3; im = Image.new('L', ((W+2*PAD)*A, (H+2*PAD)*A), 0)
ImageDraw.Draw(im).polygon([((x*S+PAD)*A, (y*S+PAD)*A) for x, y in pts], fill=255)
mask = np.asarray(im.resize((W+2*PAD, H+2*PAD), Image.LANCZOS), np.float32) / 255
# Poisson inflation on a small grid, then back to full size
q = 8; m = np.asarray(im.resize(((W+2*PAD)//q, (H+2*PAD)//q), Image.LANCZOS), np.float32) / 255 > .5
h = np.zeros(m.shape, np.float32)
for _ in range(9000): h = np.where(m, (np.roll(h, 1, 0)+np.roll(h, -1, 0)+np.roll(h, 1, 1)+np.roll(h, -1, 1)+1)/4, 0)
h = np.sqrt(np.maximum(h, 0)); h /= h.max()
hh = np.asarray(Image.fromarray(h).resize((W+2*PAD, H+2*PAD), Image.BICUBIC), np.float32)
dist = distance_transform_edt(mask > .5) / S
edge = np.clip(dist / 5.0, 0, 1); lip = np.sqrt(np.maximum(0, 1-(1-edge)**2))
z = gaussian_filter(.62*hh + .38*lip, 5) * 300
gy, gx = np.gradient(z); n = np.dstack([-gx, -gy, np.ones_like(z)*1.0]); n /= np.linalg.norm(n, axis=2, keepdims=True)
def lam(l, w=0.0): l = np.array(l)/np.linalg.norm(l); return np.clip((n@l+w)/(1+w), 0, 1)
key = lam([-.55, -.75, .75], .35); fill = lam([.8, .5, .55], .2); up = np.clip(-n[..., 1]*.5+.5, 0, 1)
hexv = lambda s: np.array([int(s[k:k+2], 16) for k in (1, 3, 5)], np.float32)/255
deep, base, lit, sky = map(hexv, ('#2E27A6', '#4A42D8', '#7A73FF', '#C9C5FF'))
k = key[..., None]; col = deep*(1-k) + base*k; col = col*(1-k**2.2) + lit*k**2.2
col += .10*fill[..., None]*sky
hv = np.array([-.42, -.62, 1.1]); hv = hv/np.linalg.norm(hv); sp = np.clip(n@hv, 0, 1)
col += (.34*sp**38 + .10*sp**9)[..., None]*np.array([1, 1, 1])
fres = (1-np.clip(n[..., 2], 0, 1))**2.6; col += (fres*up*.34)[..., None]*sky; col += (fres*(1-up)*.16)[..., None]*hexv('#8F88FF')
out = np.dstack([np.clip(col, 0, 1), mask]); Image.fromarray((out*255+.5).astype(np.uint8)).save('public/brand/mascot.png')
# the app icon's white outline, as its own layer
o = distance_transform_edt(mask < .5) / S; a = np.clip((4.6-o)*S/2+.5, 0, 1); a = gaussian_filter(a, .8)
Image.fromarray((np.dstack([np.ones(mask.shape+(3,)), a])*255).astype(np.uint8)).save('public/brand/mascot-outline.png')
fl = np.dstack([np.broadcast_to(hexv('#433CC5'), mask.shape+(3,)), mask]); Image.fromarray((fl*255).astype(np.uint8)).save('public/brand/mascot-flat.png')
print(mask.shape)
