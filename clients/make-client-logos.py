# Portfolio "Our clients" logos, made SHARP (Ryder, Dec 2: "update the logos for the our clients section to make em look sharper").
#
#   python3 clients/make-client-logos.py        writes assets/clients/<slug>-logo.svg (or .webp), then run make-drafts.py
#
# - Vector where the logo is vector, so it is crisp at any size on any screen:
#     LAMENEE: its wordmark (static/preview/lamenee-img/wordmark.svg) in white;
#     HD Development: the logo traced for its site (clients/hd/src/contours.json) in white;
#     Sports Culture: the flat trophy (clients/sports-culture/img/trophy.webp) traced here into straight-edged polygons.
# - Jason's three outline logos (Made Properties, Made Construction, Jason Cutaiar) are drawn by a browser exactly as his
#   sites draw them, at about 4x the size they show at, saved lossless. Their thin outlines were dark grey on black (they
#   read as blurry), so here they are light silver, and the inside of each stroke is truly see-through.
# make-drafts.py uses <slug>-logo.svg when it exists, otherwise <slug>-logo.webp.
import base64, io, json, pathlib, re, subprocess
import cv2
import numpy as np
from PIL import Image

R = pathlib.Path(__file__).resolve().parent
ROOT = R.parent
OUT = ROOT / "assets/clients"
PREVIEW = ROOT / "static/preview"


def bbox_of(d):
    nums = [float(v) for v in re.findall(r"-?\d+(?:\.\d+)?", d)]
    xs, ys = nums[0::2], nums[1::2]
    return min(xs), min(ys), max(xs), max(ys)


def svg_file(slug, paths, fill, pad=1.0):
    b = [bbox_of(d) for d in paths]
    x0, y0, x1, y1 = min(v[0] for v in b) - pad, min(v[1] for v in b) - pad, max(v[2] for v in b) + pad, max(v[3] for v in b) + pad
    body = "".join(f'<path fill="{fill}" fill-rule="evenodd" d="{d}"/>' for d in paths)
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0:.2f} {y0:.2f} {x1 - x0:.2f} {y1 - y0:.2f}">{body}</svg>\n'
    (OUT / f"{slug}-logo.svg").write_text(svg)
    print(f"{slug}-logo.svg", len(svg) // 1024, "KB")


# ---------- LAMENEE: the wordmark, white ----------
w = (PREVIEW / "lamenee-img/wordmark.svg").read_text()
svg_file("lamenee", re.findall(r'\sd="([^"]+)"', w), "#fff")

# ---------- HD Development: the traced logo (H+D with the D's hole, and DEVELOPMENT), white ----------
C = json.load(open(ROOT / "clients/hd/src/contours.json"))
svg_file("hd", [C[14]["d"] + C[15]["d"], "".join(o["d"] for o in C[:14])], "#fff")

# ---------- Sports Culture: the flat yellow trophy, traced into straight-edged polygons ----------
im = Image.open(ROOT / "clients/sports-culture/img/trophy.webp").convert("RGBA")
arr = np.array(im)
S = 4                                                         # trace at 4x so the edges come out straight and exact
alpha = cv2.resize(arr[:, :, 3], None, fx=S, fy=S, interpolation=cv2.INTER_CUBIC)
alpha = cv2.GaussianBlur(alpha, (0, 0), 6.5)                  # the source's soft, slightly noisy edges: smoothed before tracing
_, th = cv2.threshold(alpha, 127, 255, cv2.THRESH_BINARY)
cnts, _ = cv2.findContours(th, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
def cross2(u, v):
    return float(u[0] * v[1] - u[1] * v[0])


def square_up(poly, snap_deg=10, join=2.2):
    """the trophy is drawn with straight lines at 0, 45 and 90 degrees: each traced edge is turned to the nearest of
    those angles, edges on the same line are merged, and every corner is rebuilt where two edges meet"""
    pts = [np.array(p, dtype=float) for p in poly]
    changed = True
    while changed and len(pts) > 4:                            # tiny leftover edges (under 3px) would make little spikes
        changed = False
        for i in range(len(pts)):
            j = (i + 1) % len(pts)
            if np.hypot(*(pts[j] - pts[i])) < 3:
                pts[i] = (pts[i] + pts[j]) / 2; pts.pop(j); changed = True; break
    poly = pts
    n = len(poly); lines = []
    for i in range(n):
        a, b = poly[i], poly[(i + 1) % n]; v = b - a; L = float(np.hypot(*v))
        if L < 1e-6: continue
        ang = np.degrees(np.arctan2(v[1], v[0])); s = round(ang / 45) * 45
        if abs(ang - s) < snap_deg: ang = s
        d = np.array([np.cos(np.radians(ang)), np.sin(np.radians(ang))])
        lines.append(dict(p=(a + b) / 2, d=d, L=L, a=a, b=b))
    def same(l1, l2):
        return abs(float(np.dot(l1["d"], l2["d"])) - 1) < 1e-6 and abs(float(cross2(l1["d"], l2["p"] - l1["p"]))) < join
    merged = []
    for ln in lines:
        if merged and same(merged[-1], ln):
            m = merged[-1]; w = m["L"] + ln["L"]
            merged[-1] = dict(p=(m["p"] * m["L"] + ln["p"] * ln["L"]) / w, d=m["d"], L=w, a=m["a"], b=ln["b"])
        else:
            merged.append(ln)
    if len(merged) > 2 and same(merged[-1], merged[0]):
        m, f = merged.pop(), merged[0]; w = m["L"] + f["L"]
        merged[0] = dict(p=(m["p"] * m["L"] + f["p"] * f["L"]) / w, d=f["d"], L=w, a=m["a"], b=f["b"])
    out = []
    for i in range(len(merged)):
        l1, l2 = merged[i - 1], merged[i]; den = float(cross2(l1["d"], l2["d"]))
        if abs(den) < 1e-6:                                    # two parallel edges with a small step between: keep the step
            out += [l1["p"] + l1["d"] * float(np.dot(l1["b"] - l1["p"], l1["d"])), l2["p"] + l2["d"] * float(np.dot(l2["a"] - l2["p"], l2["d"]))]
        else:
            t = float(cross2(l2["p"] - l1["p"], l2["d"])) / den; out.append(l1["p"] + l1["d"] * t)
    return out


paths = []
for c in cnts:
    if cv2.contourArea(c) < 40 * S * S: continue               # specks
    ap = cv2.approxPolyDP(c, 7.0, True)[:, 0, :].astype(float) / S   # about 2px of tolerance, then squared up
    paths.append("M" + "L".join(f"{x:.2f} {y:.2f}" for x, y in square_up(ap)) + "Z")
solid = arr[arr[:, :, 3] > 250][:, :3]
col = "#%02x%02x%02x" % tuple(int(v) for v in np.median(solid, axis=0))
svg_file("sports-culture", ["".join(paths)], col)
print("  trophy colour", col, "|", len(paths), "outlines")

# ---------- Jason's outline logos: drawn by a browser, light silver, the inside of each stroke see-through ----------
JS = r"""
const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')); const out = {};
  for (const j of jobs) { const p = await (await b.newContext({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 2 })).newPage();
    await p.setContent('<body style="margin:0;background:transparent"><div id="x" style="display:inline-block;padding:24px">' + j.html + '</div>');
    for (const pass of ['ink', 'cut']) {
      const st = await p.addStyleTag({ content: j.css + (pass === 'ink' ? ' .cut{display:none!important}' : ' .neg,.solid{visibility:hidden!important} .cut path{stroke:#fff!important}') });
      await p.evaluate(j.js); await p.waitForTimeout(250);
      out[j.slug + ':' + pass] = (await p.locator('#x').screenshot({ omitBackground: true })).toString('base64');
      await st.evaluate(n => n.remove()); }
  }
  fs.writeFileSync(process.argv[3], JSON.stringify(out)); await b.close(); })();
"""
INK = ("svg{width:1200px;height:auto;overflow:visible} svg *{animation:none!important} .shine,.edge{display:none}"
       " .neg path,.solid path{fill:none;stroke:#e6e8ee;stroke-width:34;stroke-linejoin:miter;stroke-linecap:butt}"
       " .neg.sm path{stroke:#aab0bb} .cut path{fill:none;stroke:#000;stroke-linejoin:miter;stroke-linecap:butt}")
TRIM = ("document.querySelectorAll('[data-trim]').forEach(g=>{const t=+g.dataset.trim;g.querySelectorAll('path').forEach(q=>{"
        "if(/z\\s*$/i.test(q.getAttribute('d')))return;const L=q.getTotalLength(),f=Math.min(.45,t/L);"
        "q.style.strokeDasharray=`0 ${f} ${1-2*f} ${f}`;q.style.strokeDashoffset=0})})")


def svg_of(page):
    s = (PREVIEW / f"{page}.html").read_text()
    m = re.search(r"<h1[^>]*>\s*(<svg.*?</svg>)", s, re.S)
    assert m, page
    return m.group(1)


jobs = [dict(slug=slug, html=svg_of(page), css=INK, js=TRIM) for slug, page in
        (("made-properties", "madeproperties"), ("made-construction", "madeconstruction"), ("jason-cutaiar", "jasoncutaiar"))]
tmp = R / "_logo-jobs.json"; res = R / "_logo-out.json"; script = R / "_logos.js"
tmp.write_text(json.dumps(jobs)); script.write_text(JS)
subprocess.run(["node", str(script), str(tmp), str(res)], check=True)
data = json.loads(res.read_text())
for f in (tmp, res, script):
    f.unlink()
for slug, _ in ((j["slug"], 0) for j in jobs):
    ink = Image.open(io.BytesIO(base64.b64decode(data[slug + ":ink"]))).convert("RGBA")
    cut = Image.open(io.BytesIO(base64.b64decode(data[slug + ":cut"]))).convert("RGBA")
    a = np.array(ink).astype(np.float32); k = np.array(cut)[:, :, 3].astype(np.float32) / 255
    a[:, :, 3] = a[:, :, 3] * (1 - k)                          # the strokes' insides are cut out: see-through
    logo = Image.fromarray(a.clip(0, 255).astype(np.uint8), "RGBA")
    logo = logo.crop(logo.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox())
    W = 1100
    if logo.width > W:
        logo = logo.resize((W, round(logo.height * W / logo.width)), Image.LANCZOS)
    logo.save(OUT / f"{slug}-logo.webp", "WEBP", lossless=True, quality=100, method=6)
    print(f"{slug}-logo.webp", logo.size, (OUT / f"{slug}-logo.webp").stat().st_size // 1024, "KB")
