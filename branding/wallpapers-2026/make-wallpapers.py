"""Ziman Sites wallpapers in the new navy look (Dec 3): 5 designs, each for iPhone and MacBook.

    python3 branding/wallpapers-2026/make-wallpapers.py
Uses the real ZS logo from branding/banners-2026 (zs-logo-white.png, zs-logo-outline.png). Needs node + playwright.
iPhone 1720 x 3728 (430 x 932 at 4x): the top third stays calm for the clock, the bottom for the dock.
MacBook 6048 x 3928 (1512 x 982 at 4x).
"""
import base64, json, random, subprocess
from pathlib import Path

R = Path(__file__).resolve().parents[2]
OUT = Path(__file__).resolve().parent
B = R / "branding" / "banners-2026"
LOGO_URI = "data:image/png;base64," + base64.b64encode((B / "zs-logo-white.png").read_bytes()).decode()
LINE_URI = "data:image/png;base64," + base64.b64encode((B / "zs-logo-outline.png").read_bytes()).decode()
FONTS = R / "assets" / "fonts"
AR = 1.7236   # logo width / height

CSS = """
*{margin:0;box-sizing:border-box}
html,body{width:WPX;height:HPX;overflow:hidden;background:#03050c}
.bg{position:absolute;inset:0}
.dust i{position:absolute;border-radius:50%}
.lg{position:absolute;height:var(--z);width:calc(var(--z) * 1.7236)}
.lg .tr{position:absolute;inset:0;background:url(LINE) center/contain no-repeat;
  transform:translate(calc(var(--k) * var(--z) * -.075),calc(var(--k) * var(--z) * -.05)) scale(calc(1 - var(--k) * .035));opacity:calc(.6 - var(--k) * .075)}
.lg .gl{position:absolute;inset:0;filter:drop-shadow(0 0 calc(var(--z) * .1) rgba(93,132,255,.8)) drop-shadow(0 0 calc(var(--z) * .35) rgba(61,99,232,.6))}
.fr{position:absolute;inset:0;-webkit-mask:url(LOGO) center/contain no-repeat;
  background:linear-gradient(118deg,#fff 0 30%,#c9d5ff 36%,#fff 41%,#fff 55%,#b4c4ff 80%,#8ea6ff)}
.lg .rf{position:absolute;left:0;right:0;top:calc(100% + var(--z) * .06);height:calc(var(--z) * .7);overflow:hidden;opacity:.28;
  -webkit-mask:linear-gradient(180deg,#000,transparent 85%)}
.lg .rf .fr{height:var(--z);transform:scaleY(-1)}
.lg .fl{position:absolute;left:-40%;right:-40%;top:calc(100% + var(--z) * .03);height:1px;
  background:linear-gradient(90deg,transparent,rgba(140,165,255,.55) 30%,rgba(200,215,255,.85) 50%,rgba(140,165,255,.55) 70%,transparent)}
.ol{position:absolute;background:url(LINE) center/contain no-repeat}
.solid{position:absolute}
.ring{position:absolute;border-radius:50%;border:1px solid rgba(140,165,255,.22)}
.wm{position:absolute;font:600 var(--f) "IBM Plex Mono",monospace;letter-spacing:.32em;text-transform:uppercase;color:rgba(200,212,255,.5);white-space:nowrap}
"""


def dust(w, h, n, seed):
    rnd = random.Random(seed)
    out = []
    for _ in range(n):
        x, y = rnd.random() * w, rnd.random() * h
        s = rnd.choice([1, 1, 1, 1.5, 2]) * (1 if rnd.random() > .08 else 1.6)
        o = .12 + rnd.random() * .5
        c = "#c9d6ff" if rnd.random() > .2 else "#6f8cff"
        out.append(f'<i style="left:{x:.0f}px;top:{y:.0f}px;width:{s}px;height:{s}px;opacity:{o:.2f};background:{c}"></i>')
    return '<div class="dust">' + "".join(out) + '</div>'


def bg(gx, gy, size=48, strength=.42):
    return (f'<div class="bg" style="background:radial-gradient({size}% {size * .7:.0f}% at {gx}% {gy}%,rgba(61,99,232,{strength}),rgba(61,99,232,0) 70%),'
            f'radial-gradient(60% 50% at 0% 100%,rgba(20,34,90,.45),rgba(20,34,90,0) 60%),'
            f'radial-gradient(50% 40% at 100% 0%,rgba(20,34,90,.35),rgba(20,34,90,0) 60%),linear-gradient(180deg,#050816,#03050c)"></div>')


def logo(z, cx, cy, trail=True, reflect=True):
    t = "".join(f'<i class="tr" style="--k:{k}"></i>' for k in range(7, 0, -1)) if trail else ""
    r = '<div class="fl"></div><div class="rf"><div class="fr"></div></div>' if reflect else ""
    return f'<div class="lg" style="--z:{z}px;left:{cx - z * AR / 2:.0f}px;top:{cy - z / 2:.0f}px">{t}<div class="gl"><div class="fr"></div></div>{r}</div>'


def outline(hgt, left, top, op):
    return f'<div class="ol" style="left:{left:.0f}px;top:{top:.0f}px;height:{hgt:.0f}px;width:{hgt * AR:.0f}px;opacity:{op}"></div>'


def mark(text, x, y, f, center=True):
    tr = "transform:translateX(-50%);" if center else ""
    return f'<div class="wm" style="--f:{f}px;left:{x:.0f}px;top:{y:.0f}px;{tr}">{text}</div>'


# ---------- the 5 designs (w, h, phone) -> body html ----------

def d1_trail(w, h, ph):
    """The lit ZS with its depth trail standing on a glass floor."""
    z = w * (.3 if ph else .16)
    cy = h * (.56 if ph else .5)
    return bg(50, cy / h * 100, 70) + dust(w, h, int(w * h / 2400), 1) + logo(z, w / 2 + z * .12, cy) + \
        mark("Ziman Sites", w / 2, cy + z * 1.25, 11 if ph else 12)


def d2_giant(w, h, ph):
    """A giant outline ZS that runs off the edges, with one small lit ZS."""
    g = h * (.62 if ph else 1.05)
    left = -g * AR * .34 if ph else (w - g * AR) / 2   # MacBook: the giant ZS is centered (Ryder)
    top = h * .3 if ph else (h - g) / 2
    z = w * (.09 if ph else .045)
    return bg(65, 55, 60, .38) + dust(w, h, int(w * h / 2600), 2) + outline(g, left, top, .16) + \
        outline(g * .985, left + 6, top + 4, .07) + \
        logo(z, w * (.78 if ph else .86), h * (.86 if ph else .84), trail=False, reflect=False)


def d3_orbit(w, h, ph):
    """The ZS in the middle of thin navy orbits, like a planet."""
    cx, cy = w / 2, h * (.58 if ph else .5)
    z = w * (.2 if ph else .1)
    rings = ""
    for i, r in enumerate([1.35, 1.9, 2.55, 3.3, 4.2, 5.3]):
        d = z * AR * r
        op = .3 - i * .035
        rings += f'<div class="ring" style="left:{cx - d / 2:.0f}px;top:{cy - d / 2:.0f}px;width:{d:.0f}px;height:{d:.0f}px;opacity:{op / .22:.2f}"></div>'
        # one glowing moon per ring
        import math
        a = (i * 1.7 + .6)
        mx, my = cx + math.cos(a) * d / 2, cy + math.sin(a) * d / 2
        s = 6 - i * .6
        rings += f'<i style="position:absolute;left:{mx - s / 2:.0f}px;top:{my - s / 2:.0f}px;width:{s:.1f}px;height:{s:.1f}px;border-radius:50%;background:#bfcdff;box-shadow:0 0 12px 3px rgba(93,132,255,.8)"></i>'
    return bg(50, cy / h * 100, 55, .5) + dust(w, h, int(w * h / 2800), 3) + rings + logo(z, cx, cy, trail=False, reflect=False)


def d4_horizon(w, h, ph):
    """A navy perspective floor running to the horizon, the ZS rising over it."""
    hy = h * (.66 if ph else .62)
    z = w * (.28 if ph else .15)
    lines = ""
    for i in range(-22, 23):   # lines to the vanishing point
        x = w / 2 + i * w * .12
        lines += f'<line x1="{w / 2:.0f}" y1="{hy:.0f}" x2="{x:.0f}" y2="{h}" />'
    for j in range(1, 16):     # cross lines, closer together near the horizon
        y = hy + (h - hy) * (j / 15) ** 2.2
        lines += f'<line x1="0" y1="{y:.1f}" x2="{w}" y2="{y:.1f}" />'
    floor = (f'<svg width="{w}" height="{h}" style="position:absolute;inset:0" ><defs><linearGradient id="f" x1="0" y1="{hy}" x2="0" y2="{h}" gradientUnits="userSpaceOnUse">'
             f'<stop offset="0" stop-color="#7d9bff" stop-opacity="0"/><stop offset=".35" stop-color="#7d9bff" stop-opacity=".35"/><stop offset="1" stop-color="#7d9bff" stop-opacity=".55"/></linearGradient></defs>'
             f'<g stroke="url(#f)" stroke-width="1">{lines}</g></svg>'
             f'<div style="position:absolute;left:0;right:0;top:{hy - 1:.0f}px;height:2px;background:linear-gradient(90deg,transparent,#9fb4ff,transparent);box-shadow:0 0 30px 6px rgba(93,132,255,.6)"></div>'
             f'<div style="position:absolute;left:0;right:0;top:{hy:.0f}px;bottom:0;background:linear-gradient(180deg,rgba(29,58,143,.45),rgba(3,5,12,.2) 60%)"></div>')
    sky = dust(w, int(hy), int(w * hy / 2200), 4)
    return bg(50, hy / h * 100, 70, .55) + sky + floor + logo(z, w / 2, hy - z * .62, trail=False, reflect=False)


def d5_pattern(w, h, ph):
    """A quiet tiled pattern of outline ZS marks, with one of them lit."""
    t = w * (.11 if ph else .055)
    gx, gy = t * AR * 1.45, t * 1.9
    tiles, lit = "", None
    rows, cols = int(h / gy) + 2, int(w / gx) + 2
    tr = int(rows * (.6 if ph else .55))
    tc = round((w / 2 - t * AR / 2 + gx * .3 - (gx / 2 if tr % 2 else 0)) / gx)   # the lit one sits in the middle
    for r in range(rows):
        for c in range(cols):
            x = c * gx + (gx / 2 if r % 2 else 0) - gx * .3
            y = r * gy - gy * .3
            if r == tr and c == tc:
                lit = (x + t * AR / 2, y + t / 2)
                continue
            dist = abs(r - tr) + abs(c - tc)
            tiles += outline(t, x, y, max(.09, .42 - dist * .04))
    return bg(lit[0] / w * 100, lit[1] / h * 100, 45, .45) + dust(w, h, int(w * h / 3600), 5) + tiles + \
        logo(t * 1.05, lit[0], lit[1], trail=False, reflect=False)


DESIGNS = [("1-trail", d1_trail), ("2-giant", d2_giant), ("3-orbit", d3_orbit), ("4-horizon", d4_horizon), ("5-pattern", d5_pattern)]
DEVICES = [("iphone", 430, 932, 4, True), ("macbook", 1512, 982, 4, False)]   # 4x: extra sharp (Ryder: perfect quality)

tmp = OUT / "_html"; tmp.mkdir(exist_ok=True)
jobs = []
for name, fn in DESIGNS:
    for dev, w, h, s, ph in DEVICES:
        css = CSS.replace("WPX", f"{w}px").replace("HPX", f"{h}px").replace("LINE", LINE_URI).replace("LOGO", LOGO_URI)
        html = f'<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://{FONTS}/fonts.css"><style>{css}</style></head><body>{fn(w, h, ph)}</body></html>'
        f = tmp / f"{name}-{dev}.html"; f.write_text(html)
        jobs.append({"html": str(f), "png": str(OUT / f"ziman-sites-{name}-{dev}.png"), "w": w, "h": h, "s": s})
(tmp / "render.js").write_text("""const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const jobs = %s;
  for (const j of jobs) { const p = await (await b.newContext({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: j.s })).newPage();
    await p.goto('file://' + j.html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: j.png }); console.log('wrote', j.png.split('/').pop()); }
  await b.close(); })();""" % json.dumps(jobs))
subprocess.run(["node", str(tmp / "render.js")], check=True)
