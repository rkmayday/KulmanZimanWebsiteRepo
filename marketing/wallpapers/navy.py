# navy.py <on-black.png> <on-white.png> <bgWhiteLevel> <outW> <outH> <out.png> [glow cx cy (0..1)]
import sys, numpy as np
from PIL import Image, ImageFilter
k, w, BW, OW, OH, out = sys.argv[1:7]; BW = float(BW); OW, OH = int(OW), int(OH)
gx, gy = (float(sys.argv[7]), float(sys.argv[8])) if len(sys.argv) > 8 else (.5, .45)
K = np.asarray(Image.open(k).convert('RGB')).astype(np.float64)
Wt = np.asarray(Image.open(w).convert('RGB')).astype(np.float64)
t = np.clip((Wt - K).mean(2) / BW, 0, 1)          # 1 - alpha
a = 1 - t
L = np.where(a > 1e-3, K.mean(2) / np.maximum(a, 1e-3), 0)   # the helix's own grey, unpremultiplied
import os
if os.environ.get('FADE'):   # the strand fades out towards the bottom (y0..y1, share of the height)
    f0, f1 = map(float, os.environ['FADE'].split(','))
    yy0 = np.arange(a.shape[0]) / a.shape[0]; fk = np.clip((f1 - yy0) / (f1 - f0), 0, 1); fk = fk * fk * (3 - 2 * fk); a = a * fk[:, None]
H, Wd = a.shape
# the helix re-lit as navy chrome: its greys mapped onto a cobalt ramp (shadows deep navy, light bands pale periwinkle)
x = np.clip((L - 140) / (216 - 140), 0, 1) ** 1.15
stops = [(0, (9, 18, 52)), (.3, (20, 38, 108)), (.55, (36, 66, 166)), (.78, (86, 116, 214)), (.92, (160, 180, 242)), (1, (232, 238, 255))]
def ramp(x):
    out = np.zeros(x.shape + (3,))
    for (p0, c0), (p1, c1) in zip(stops, stops[1:]):
        m = (x >= p0) & (x <= p1); f = ((x - p0) / (p1 - p0))[m][:, None]
        out[m] = np.array(c0) * (1 - f) + np.array(c1) * f
    return out
F = ramp(x)
# the ground: the card back's navy (165deg gradient) and its cobalt light, centred behind the helix
yy, xx = np.mgrid[0:H, 0:Wd]; nx, ny = xx / Wd, yy / H
ang = np.deg2rad(165); d = (nx - .5) * np.sin(ang) * Wd / max(H, Wd) - (ny - .5) * np.cos(ang) * H / max(H, Wd)
d = (d - d.min()) / (d.max() - d.min())
c0, c1, c2 = np.array((13, 26, 69)), np.array((10, 20, 51)), np.array((5, 10, 28))
G = np.where((d < .34)[..., None], c0 + (c1 - c0) * (d / .34)[..., None], c1 + (c2 - c1) * ((d - .34) / .66)[..., None])
r = np.sqrt(((nx - gx) * Wd / min(H, Wd) / .9) ** 2 + ((ny - gy) * H / min(H, Wd) / .75) ** 2)
glow = np.clip(1 - r / .9, 0, 1) ** 1.6 * .38
G = G * (1 - glow[..., None]) + np.array((42, 79, 196)) * glow[..., None]
# a soft cobalt halo around the helix itself
hal = np.asarray(Image.fromarray((a * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(Wd / 60))).astype(np.float64) / 255 * .16
G = G * (1 - hal[..., None]) + np.array((42, 79, 196)) * hal[..., None]
O = G * (1 - a[..., None]) + F * a[..., None]
# fine noise so the gradients never band
O += np.random.default_rng(7).normal(0, .9, O.shape)
img = Image.fromarray(np.clip(O, 0, 255).round().astype(np.uint8))
if img.size != (OW, OH): img = img.resize((OW, OH), Image.LANCZOS)
img.save(out, optimize=True)
print(out, img.size)
