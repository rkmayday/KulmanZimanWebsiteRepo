# Traces the CAPITAL letters out of the Tachyon sample image Ryder sent (tachyon-sample.png, the Identifont sample:
# rows "ABCDEFGHIJK" and "LMNOPQRSTUV"), cleans them up, and writes tachyon-glyphs.json:
#   {"H": 244, "gap": <units between letters>, "glyphs": {"a": {"w": width, "d": "svg path, outer shape + holes"}, ...}}
# Units: the letters are 244 tall (top of the letters = 0, the line they stand on = 244), like lettering.py always used.
# Run: python3 clients/jason-sites/trace_tachyon.py
import json, math, pathlib, re, statistics
from PIL import Image, ImageFilter

HERE = pathlib.Path(__file__).resolve().parent
H = 244
UP = 8
ROW1, ROW2 = "ABCDEFGHIJK", "LMNOPQRSTUV"   # the capital rows of the sample (Jason wants the logos in capitals)
NEED = "ACDEIJMNOPRSTU"
# lowercase (Dec 1, Jason: lowercase words, only T and R in capitals): rows 4 and 5 of the sample, same size as the capitals
LOW1, LOW2 = "abcdefghijklmnopq", "rstuvwxyz"
NEED_LOW = "acdeijmnopsu"

im = Image.open(HERE / "tachyon-sample.png").convert("L")
W0, H0 = im.size
px = im.load()
ink = lambda x, y: px[x, y] < 128

# ---- rows: runs of image lines that contain ink
rows, run = [], None
for y in range(H0):
    has = any(ink(x, y) for x in range(W0))
    if has and run is None: run = y
    if not has and run is not None:
        if y - run > 20: rows.append((run, y))
        run = None
if run is not None: rows.append((run, H0))
assert len(rows) >= 2, rows

def comps(y0, y1):
    """connected blobs of ink in a row, left to right: (x0, y0, x1, y1)"""
    seen, out = set(), []
    for x in range(W0):
        for y in range(y0, y1):
            if ink(x, y) and (x, y) not in seen:
                st, bx0, by0, bx1, by1, n = [(x, y)], x, y, x, y, 0
                seen.add((x, y))
                while st:
                    cx, cy = st.pop(); n += 1
                    bx0, by0, bx1, by1 = min(bx0, cx), min(by0, cy), max(bx1, cx), max(by1, cy)
                    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (-1, -1), (1, -1), (-1, 1)):
                        nx, ny = cx + dx, cy + dy
                        if 0 <= nx < W0 and y0 - 4 <= ny < min(H0, y1 + 4) and (nx, ny) not in seen and ink(nx, ny):
                            seen.add((nx, ny)); st.append((nx, ny))
                if n > 30: out.append((bx0, by0, bx1 + 1, by1 + 1))
    return sorted(out)

c1, c2 = comps(*rows[0]), comps(*rows[1])
print("row 1 blobs:", len(c1), "row 2 blobs:", len(c2))
assert len(c1) == len(ROW1) and len(c2) >= len(ROW2), ([(c[0], c[2]) for c in c1], len(c2))
boxes = dict(zip(ROW1, c1)); boxes.update(zip(ROW2, c2[:len(ROW2)]))

def metrics(cs):
    return statistics.median(c[1] for c in cs), statistics.median(c[3] for c in cs)
(top1, base1), (top2, base2) = metrics(c1), metrics(c2[:len(ROW2)])
gaps = sorted(c1[i + 1][0] - c1[i][2] for i in range(len(c1) - 1))
scale1 = H / (base1 - top1)
gap_units = statistics.median(gaps) * scale1
print("letter height px:", base1 - top1, base2 - top2, "gap units:", round(gap_units, 1))

def trace(ch, box=None, top=None, k=None):
    x0, y0, x1, y1 = box or boxes[ch]
    if top is None:
        top, base = (top1, base1) if ch in ROW1 else (top2, base2)
        k = H / (base - top)
    pad = 6
    crop = im.crop((x0 - pad, y0 - pad, x1 + pad, y1 + pad))
    from PIL import ImageDraw
    dr = ImageDraw.Draw(crop)   # keep only this letter: white out the margin, where the neighbours' edges show
    cw, chh = crop.size
    for box in ((0, 0, pad - 1, chh), (cw - pad, 0, cw, chh), (0, 0, cw, pad - 1), (0, chh - pad, cw, chh)): dr.rectangle(box, fill=255)
    big = crop.resize((crop.width * UP, crop.height * UP), Image.BICUBIC).filter(ImageFilter.GaussianBlur(UP * .55))
    Wb, Hb = big.size; p = big.load(); T = 128
    v = lambda x, y: 255 if x < 0 or y < 0 or x >= Wb or y >= Hb else p[x, y]
    lerp = lambda a, b: (T - a) / (b - a) if b != a else .5
    segs = []
    for y in range(-1, Hb):
        for x in range(-1, Wb):
            a, b, c, d = v(x, y), v(x + 1, y), v(x + 1, y + 1), v(x, y + 1)
            idx = (a < T) * 8 | (b < T) * 4 | (c < T) * 2 | (d < T)
            if idx in (0, 15): continue
            t, r, bo, l = (x + lerp(a, b), y), (x + 1, y + lerp(b, c)), (x + lerp(d, c), y + 1), (x, y + lerp(a, d))
            segs += {1: [(l, bo)], 2: [(bo, r)], 3: [(l, r)], 4: [(t, r)], 5: [(l, t), (bo, r)], 6: [(t, bo)], 7: [(l, t)], 8: [(l, t)],
                     9: [(t, bo)], 10: [(t, r), (l, bo)], 11: [(t, r)], 12: [(l, r)], 13: [(bo, r)], 14: [(l, bo)]}[idx]
    key = lambda q: (round(q[0], 3), round(q[1], 3))
    adj = {}
    for s0, s1 in segs:
        adj.setdefault(key(s0), []).append(key(s1)); adj.setdefault(key(s1), []).append(key(s0))
    seen, loops = set(), []
    for start in list(adj):
        if start in seen: continue
        loop, prev, cur = [start], None, start; seen.add(start)
        while True:
            nxt = [n for n in adj[cur] if n != prev and n not in seen]
            if not nxt: break
            prev, cur = cur, nxt[0]; seen.add(cur); loop.append(cur)
        if len(loop) > 40: loops.append(loop)
    # to letter units: x from the letter's left edge, y from the top of the letters
    to = lambda q: ((q[0] / UP - pad) * k, ((q[1] / UP - pad) + y0 - top) * k)
    return [[to(q) for q in lp] for lp in loops], (x1 - x0) * k

def dp(pts, eps):
    if len(pts) < 3: return pts
    (ax, ay), (bx, by) = pts[0], pts[-1]
    dx, dy = bx - ax, by - ay; L = math.hypot(dx, dy) or 1e-9
    i, dm = 0, -1
    for n in range(1, len(pts) - 1):
        d = abs(dy * pts[n][0] - dx * pts[n][1] + bx * ay - by * ax) / L
        if d > dm: i, dm = n, d
    return dp(pts[:i + 1], eps)[:-1] + dp(pts[i:], eps) if dm > eps else [pts[0], pts[-1]]

def clean(loop, width):
    """The sample is small and soft, so the trace rounds every corner. Tachyon's strokes end square and only its big
    bends are round: short rounded bits between two straight edges are put back as sharp corners; big bends stay curves."""
    far = max(range(len(loop)), key=lambda n: (loop[n][0] - loop[0][0]) ** 2 + (loop[n][1] - loop[0][1]) ** 2)
    pts = dp(loop[:far + 1], .6)[:-1] + dp(loop[far:] + [loop[0]], .6)[:-1]
    pts = [list(q) for q in pts]
    def kinds(pts):
        out = []
        for i in range(len(pts)):
            a, b = pts[i], pts[(i + 1) % len(pts)]
            dx, dy = abs(b[0] - a[0]), abs(b[1] - a[1])
            out.append('H' if dx > 12 and dy < dx * .09 else 'V' if dy > 12 and dx < dy * .09 else 'D')
        return out
    def snap(pts):
        k = kinds(pts)
        for i, t in enumerate(k):
            a, b = pts[i], pts[(i + 1) % len(pts)]
            if t == 'H': a[1] = b[1] = (a[1] + b[1]) / 2
            if t == 'V': a[0] = b[0] = (a[0] + b[0]) / 2
    snap(pts); snap(pts)
    for _ in range(3):
        k = kinds(pts); n = len(pts)
        # start on a straight edge so runs of bent edges never wrap around the end of the list
        s0 = next((i for i, t in enumerate(k) if t != 'D'), None)
        if s0 is None: break
        pts = pts[s0:] + pts[:s0]; k = k[s0:] + k[:s0]
        out, i, changed = [], 0, False
        while i < n:
            out.append(pts[i])
            if k[i] != 'D' and k[(i + 1) % n] == 'D':
                j = i + 1
                while k[j % n] == 'D': j += 1
                e1, e2 = k[i], k[j % n]                       # the straight edges either side of the bent run
                a, b = pts[(i + 1) % n], pts[j % n]           # where the run starts and ends
                run = [pts[m % n] for m in range(i + 1, j + 1)]
                span = math.hypot(b[0] - a[0], b[1] - a[1])
                edges = [math.hypot(pts[(m + 1) % n][0] - pts[m % n][0], pts[(m + 1) % n][1] - pts[m % n][1]) for m in range(i + 1, j)]
                if edges and max(edges) > 40: span = 1e9
                if e1 != e2 and span < 34:                    # a blurred square corner
                    out.append([b[0], a[1]] if e1 == 'H' else [a[0], b[1]]); changed = True
                elif e1 == e2 and 24 < span < 78 and j - i >= 2:   # a blurred square end of a stroke
                    if e1 == 'H':
                        xs = [q[0] for q in run]; x = max(xs) if sum(xs) / len(xs) > (a[0] + b[0]) / 2 - .01 and max(xs) - min(a[0], b[0]) > min(a[0], b[0]) - min(xs) else min(xs)
                        out += [[x, a[1]], [x, b[1]]]
                    else:
                        ys = [q[1] for q in run]; y = max(ys) if max(ys) - min(a[1], b[1]) > min(a[1], b[1]) - min(ys) else min(ys)
                        out += [[a[0], y], [b[0], y]]
                    changed = True
                else:
                    out += run[:-1]
                i = j
                continue
            i += 1
        # drop points that repeat
        pts = [q for m, q in enumerate(out) if math.hypot(q[0] - out[m - 1][0], q[1] - out[m - 1][1]) > .5]
        snap(pts)
        if not changed: break
    for q in pts:   # the common lines: top of the letters, the line they stand on, the left and right edges
        for target in (0, H):
            if abs(q[1] - target) < 5: q[1] = target
        if abs(q[0]) < 4: q[0] = 0
        if abs(q[0] - width) < 4: q[0] = width
    return pts

def raw(loop, width):
    """Exactly the shape in Jason's sample: the outline as traced (sub-pixel, at the 50% edge), only simplified
    by a hair (no corners squared off or rounded by guesswork). Edges sitting on the top line or the baseline are snapped to it."""
    far = max(range(len(loop)), key=lambda n: (loop[n][0] - loop[0][0]) ** 2 + (loop[n][1] - loop[0][1]) ** 2)
    pts = dp(loop[:far + 1], .45)[:-1] + dp(loop[far:] + [loop[0]], .45)[:-1]
    pts = [list(q) for q in pts]
    for q in pts:
        for target in (0, H):
            if abs(q[1] - target) < 2.5: q[1] = target
    return pts

def smooth_path(pts):
    """long edges stay straight and meet in sharp corners; where the outline bends in short steps, each step is rounded"""
    n = len(pts); out = []
    f = lambda q: f"{q[0]:.1f},{q[1]:.1f}"
    for i in range(n):
        a, b, c = pts[i - 1], pts[i], pts[(i + 1) % n]
        lin, lout = math.hypot(b[0] - a[0], b[1] - a[1]), math.hypot(c[0] - b[0], c[1] - b[1])
        if (lin > 30 and lout > 30) or lin < .01 or lout < .01:
            out.append("L" + f(b))
        else:
            t = min(lin, lout) / 2
            p1 = (b[0] + (a[0] - b[0]) * t / lin, b[1] + (a[1] - b[1]) * t / lin)
            p2 = (b[0] + (c[0] - b[0]) * t / lout, b[1] + (c[1] - b[1]) * t / lout)
            out.append("L" + f(p1) + "Q" + f(b) + " " + f(p2))
    return "M" + "".join(out)[1:] + "Z"

# the lowercase rows: scaled exactly like the capitals (so a lowercase letter is shorter, as in the font), standing on
# the same line; ascenders go a little above the capitals' top (y < 0), descenders below the line (y > 244)
lc = {}
cap_px = base1 - top1; kcap = H / cap_px
for ri, letters in ((3, LOW1), (4, LOW2)):
    cs = comps(*rows[ri]); base = statistics.median(c[3] for c in cs)
    for chx, box in zip(letters, cs): lc[chx] = (box, base - cap_px)
glyphs = {}
for ch in NEED:
    loops, w = trace(ch)
    glyphs[ch] = {"w": round(w, 1), "d": "".join(smooth_path(raw(lp, w)) for lp in loops)}
    print(ch, "width", round(w, 1), "shapes", len(loops))
row_shift = {}
for ref, row in (("a", LOW1), ("r", LOW2)):
    _l, _w = trace(ref, lc[ref][0], lc[ref][1], kcap); _f = max(q[1] for lp in _l for q in lp); row_shift[row] = H - _f
for ch in NEED_LOW:
    box, top = lc[ch]
    loops, w = trace(ch, box, top, kcap)
    pts = [raw(lp, w) for lp in loops]
    # stand exactly on the line: the sample's lowercase rows sit up to 3 px (in letter units) off the capitals' line
    foot = max(q[1] for lp in pts for q in lp) if ch not in "gpqy" else None
    dy = (H - foot) if foot is not None and abs(H - foot) < 8 else next(v for r, v in row_shift.items() if ch in r)
    for lp in pts:
        for q in lp: q[1] += dy
    ys = [q[1] for lp in pts for q in lp]
    glyphs[ch] = {"w": round(w, 1), "d": "".join(smooth_path(q) for q in pts), "y0": round(min(ys), 1), "y1": round(max(ys), 1)}
    print(ch, "width", round(w, 1), "shapes", len(loops), "top", round(min(ys)), "bottom", round(max(ys)))
for ch in NEED:
    ys = [float(v) for v in re.findall(r"[\d.]+,([\d.-]+)", glyphs[ch]["d"])]
    glyphs[ch]["y0"], glyphs[ch]["y1"] = round(min(ys), 1), round(max(ys), 1)
(HERE / "tachyon-glyphs.json").write_text(json.dumps({"H": H, "gap": round(gap_units, 1), "glyphs": glyphs}))
print("wrote tachyon-glyphs.json")
