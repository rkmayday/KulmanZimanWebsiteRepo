# Traces the Novig logo Ryder sent (clients/lamenee/novig-original.png, blue on white) into a crisp SVG: marching squares on a smoothed,
# upscaled copy, joined into closed outlines, simplified (Douglas-Peucker), drawn with even-odd fill.
# Output: static/preview/lamenee-img/novig.svg (black, transparent background)
import pathlib, math
from PIL import Image, ImageFilter

ROOT = pathlib.Path(__file__).resolve().parents[2]
UP = 4
im = Image.open(ROOT / "clients/lamenee/novig-original.png").convert("RGB").split()[0]   # red channel: the blue logo is dark, white is light
from PIL import ImageOps
im = ImageOps.expand(im, border=12, fill=255)   # white margin, so cropping never adds black edges
bb = im.point(lambda v: 255 if v < 150 else 0).getbbox()
pad = 6
im = im.crop((bb[0] - pad, bb[1] - pad, bb[2] + pad, bb[3] + pad))
W0, H0 = im.size
big = im.resize((W0 * UP, H0 * UP), Image.BICUBIC).filter(ImageFilter.GaussianBlur(UP * .35))
W, H = big.size
px = big.load()
T = 128
def v(x, y): return 255 if x < 0 or y < 0 or x >= W or y >= H else px[x, y]
def lerp(a, b): return (T - a) / (b - a) if b != a else .5

segs = []
for y in range(-1, H):
    for x in range(-1, W):
        a, b, c, d = v(x, y), v(x + 1, y), v(x + 1, y + 1), v(x, y + 1)   # tl tr br bl ; ink = dark (< T)
        idx = (a < T) * 8 | (b < T) * 4 | (c < T) * 2 | (d < T)
        if idx in (0, 15): continue
        top = (x + lerp(a, b), y); right = (x + 1, y + lerp(b, c)); bottom = (x + lerp(d, c), y + 1); left = (x, y + lerp(a, d))
        table = {1: [(left, bottom)], 2: [(bottom, right)], 3: [(left, right)], 4: [(top, right)], 5: [(left, top), (bottom, right)],
                 6: [(top, bottom)], 7: [(left, top)], 8: [(left, top)], 9: [(top, bottom)], 10: [(top, right), (left, bottom)],
                 11: [(top, right)], 12: [(left, right)], 13: [(bottom, right)], 14: [(left, bottom)]}
        segs += table[idx]

# join segments into loops
key = lambda p: (round(p[0], 4), round(p[1], 4))
adj = {}
for s0, s1 in segs:
    adj.setdefault(key(s0), []).append(key(s1)); adj.setdefault(key(s1), []).append(key(s0))
seen = set(); loops = []
for start in list(adj):
    if start in seen: continue
    loop = [start]; seen.add(start); prev = None; cur = start
    while True:
        nxt = [n for n in adj[cur] if n != prev and n not in seen]
        if not nxt: break
        prev, cur = cur, nxt[0]; seen.add(cur); loop.append(cur)
    if len(loop) > 12: loops.append(loop)

def dp(pts, eps):
    if len(pts) < 3: return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]
    dx, dy = x2 - x1, y2 - y1; L = math.hypot(dx, dy) or 1e-9
    i, dm = 0, -1
    for k in range(1, len(pts) - 1):
        d = abs(dy * pts[k][0] - dx * pts[k][1] + x2 * y1 - y2 * x1) / L
        if d > dm: i, dm = k, d
    return dp(pts[:i + 1], eps)[:-1] + dp(pts[i:], eps) if dm > eps else [pts[0], pts[-1]]

paths = []
for lp in loops:
    # split the closed loop at its farthest point so DP works on two open halves
    far = max(range(len(lp)), key=lambda k: (lp[k][0] - lp[0][0]) ** 2 + (lp[k][1] - lp[0][1]) ** 2)
    sp = dp(lp[:far + 1], UP * .18)[:-1] + dp(lp[far:] + [lp[0]], UP * .18)[:-1]
    if len(sp) < 3: continue
    paths.append("M" + " L".join(f"{x / UP:.2f},{y / UP:.2f}" for x, y in sp) + "Z")
svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W0} {H0}"><path fill="#0b0b0b" fill-rule="evenodd" d="{"".join(paths)}"/></svg>'
out = ROOT / "static/preview/lamenee-img/novig.svg"
out.write_text(svg)
print("loops", len(paths), "bytes", len(svg), "size", W0, H0)
