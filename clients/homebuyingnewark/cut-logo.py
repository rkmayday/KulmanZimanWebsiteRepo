"""Cuts Home Buying Newark's own logo (logo-original.png, white background) into transparent web files:
logo.png (navy + teal, for light backgrounds), logo-white.png (navy turned white, for dark), mark.png (the house only)."""
import pathlib
import numpy as np
from PIL import Image
H = pathlib.Path(__file__).resolve().parent
OUT = H.parents[1] / "static/preview/homebuyingnewark-img"
OUT.mkdir(parents=True, exist_ok=True)
_src = Image.open(H / "logo-original.png").convert("RGBA")                 # (813x328 from homebuyingnewark.com, Dec 7)
_bg = Image.new("RGBA", _src.size, "white"); _bg.alpha_composite(_src)
im = np.asarray(_bg.convert("RGB")).astype(float)
dist = np.sqrt(((255 - im) ** 2).sum(-1))                    # how far from white
a = np.clip((dist - 18) / 70, 0, 1)                           # white -> transparent, soft edge
# un-blend from white so edges keep their real color
rgb = np.where(a[..., None] > 0, (im - 255 * (1 - a[..., None])) / np.maximum(a[..., None], 1e-3), 0).clip(0, 255)
teal = (rgb[..., 1] > rgb[..., 0] + 60)                       # the teal parts stay teal in the white version
base = np.dstack([rgb, a * 255]).astype(np.uint8)
img = Image.fromarray(base, "RGBA")
box = img.getbbox(); img = img.crop(box)
img.save(OUT / "logo.png", optimize=True)
white = rgb.copy(); white[~teal] = 255
w = Image.fromarray(np.dstack([white, a * 255]).astype(np.uint8), "RGBA").crop(box)
w.save(OUT / "logo-white.png", optimize=True)
# the house mark: the left part of the logo, above the tagline
MARK = (0, 0, 250, 252)
m = Image.fromarray(np.dstack([rgb, a * 255]).astype(np.uint8), "RGBA").crop(MARK)
m = m.crop(m.getbbox()); m.save(OUT / "mark.png", optimize=True)
mw = Image.fromarray(np.dstack([white, a * 255]).astype(np.uint8), "RGBA").crop(MARK)
mw = mw.crop(mw.getbbox()); mw.save(OUT / "mark-white.png", optimize=True)
for src, dst in (("house-a-original.jpg", "house-a.jpg"), ("house-b-original.jpg", "house-b.jpg")):
    p = Image.open(H / src).convert("RGB"); p.thumbnail((1100, 1100)); p.save(OUT / dst, quality=80, optimize=True, progressive=True)
print("ok", img.size, m.size)
