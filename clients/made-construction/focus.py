# Made Construction: where each photo's most important part is, so a screen of any shape crops around it (Ryder, Dec 3:
# "make it so each image isn't just random when the screen size doesn't match the image").
#   python3 clients/made-construction/focus.py            -> writes FOCUS into clients/jason-sites/made-construction.html
#   python3 clients/made-construction/focus.py sheet      -> also a contact sheet of every crop (wide 21:9 and phone 9:19.5) to check by eye
# Auto: the crop window with the most detail (edges + colour), pulled a little toward the middle. HAND overrides it where a
# person knows better (the front door on a facade, not a car). Values are CSS object-position percentages "x% y%".
import json, pathlib, re, sys
import numpy as np
from PIL import Image, ImageDraw

HERE = pathlib.Path(__file__).resolve().parent
IMG = HERE / "img"
PAGE = HERE.parent / "jason-sites" / "made-construction.html"
HAND = {   # checked by eye on the contact sheet (Dec 3): facades keep the front door and the building, not cars or sky
    'cover-m1355.webp': (49, 72), 'cover-m14.webp': (50, 75), 'cover-m1712.webp': (35, 82), 'cover-m2018.webp': (45, 80),
    'm13-01.webp': (50, 70), 'm13-02.webp': (49, 70), 'm13-07.webp': (55, 48), 'm13-08.webp': (35, 54),
    'm14-01.webp': (50, 75), 'm14-02.webp': (50, 60), 'm14-03.webp': (50, 70), 'm14-08.webp': (51, 72),
    'm17-01.webp': (45, 70), 'm17-04.webp': (52, 75), 'm17-05.webp': (50, 65),
    'm20-01.webp': (50, 78), 'm20-04.webp': (50, 78),
}

def detail(im):
    g = np.asarray(im.convert("L"), dtype=np.float32)
    gx = np.abs(np.diff(g, axis=1))[:-1, :]; gy = np.abs(np.diff(g, axis=0))[:, :-1]
    hsv = np.asarray(im.convert("HSV"), dtype=np.float32)[:-1, :-1, 1] / 255
    return (gx + gy) * (0.6 + hsv)

def best(score, axis, frac):
    # slide a window covering `frac` of the image along `axis`; return object-position % for the best window
    prof = score.sum(axis=1 - axis)
    n = len(prof); w = max(1, int(round(n * frac)))
    if w >= n: return 50.0
    c = np.concatenate([[0], np.cumsum(prof)])
    sums = c[w:] - c[:-w]
    pos = np.arange(len(sums)) / (len(sums) - 1)
    sums = sums * (1 - 0.18 * np.abs(pos - 0.5) * 2)   # a gentle pull toward the middle
    return round(float(pos[int(np.argmax(sums))]) * 100)

def focus(path):
    im = Image.open(path).convert("RGB"); im.thumbnail((400, 400))
    s = detail(im); h, w = s.shape
    wide, tall = 21 / 9, 9 / 19.5
    y = best(s, 0, min(1, (w / wide) / h))    # wide screens cut the top and bottom
    x = best(s, 1, min(1, (h * tall) / w))    # phones cut the sides
    return x, y

photos = sorted(p.name for p in IMG.glob("*.webp") if p.name != "texture.webp")
F = {n: HAND.get(n, focus(IMG / n)) for n in photos}
js = "const FOCUS = " + json.dumps({k: f"{v[0]}% {v[1]}%" for k, v in F.items()}, separators=(",", ":")) + ";"
src = PAGE.read_text()
src = re.sub(r"const FOCUS = \{.*?\};", lambda m: js, src, count=1, flags=re.S)
assert js in src, "FOCUS marker missing in made-construction.html"
PAGE.write_text(src)
print("focus points:", len(F))

if len(sys.argv) > 1 and sys.argv[1] == "sheet":
    out = []
    for n in photos:
        im = Image.open(IMG / n).convert("RGB"); im.thumbnail((360, 360)); W, H = im.size; x, y = F[n]
        tiles = [im.copy()]
        for asp in (21 / 9, 9 / 19.5):
            cw, ch = (W, min(H, W / asp)) if W / H < asp else (min(W, H * asp), H)
            ox, oy = (W - cw) * x / 100, (H - ch) * y / 100
            tiles.append(im.crop((int(ox), int(oy), int(ox + cw), int(oy + ch))))
        row = Image.new("RGB", (sum(t.width for t in tiles) + 40, 380), "white"); cx = 0
        for t in tiles: row.paste(t, (cx, 20)); cx += t.width + 20
        ImageDraw.Draw(row).text((4, 2), f"{n}  {x}% {y}%", fill="black"); out.append(row)
    for k in range(0, len(out), 9):
        part = out[k:k + 9]; sheet = Image.new("RGB", (max(r.width for r in part), 380 * len(part)), "white")
        for i, r in enumerate(part): sheet.paste(r, (0, 380 * i))
        sheet.save(f"/tmp/claude-0/-home-user-kulmanzimanwebsiterepo/3cf23caf-4fde-56be-ba08-1a16a5c1ba0f/scratchpad/focus-{k // 9}.jpg", quality=80)
