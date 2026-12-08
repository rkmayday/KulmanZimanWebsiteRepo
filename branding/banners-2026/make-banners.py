"""New Ziman Sites banners (Dec 2): the navy look of the new site, with the real ZS logo given depth: an outline trail, a lit face, a floor reflection, and a giant faint outline mark.

    python3 branding/banners-2026/make-banners.py
    (needs dist-mono built and served at http://localhost:8765, and node + playwright)

Writes into branding/banners-2026/:
    linkedin-ryder-ziman.png       1584 x 396 (x4)   Ryder Ziman, CEO & Founder
    linkedin-charlie-lambrou.png   1584 x 396 (x4)   Charlie Lambrou, Head of Client Relations
    linkedin-company.png           1128 x 191 (x4)   company page cover
    whop-banner-3x1.png            1500 x 500 (x4)
    whop-banner-16x9.png           1600 x 900 (x4)
LinkedIn puts the profile photo / logo over the bottom-left corner, so the content sits on the right there.
"""
import json, random, subprocess
from pathlib import Path

R = Path(__file__).resolve().parents[2]
OUT = Path(__file__).resolve().parent
LOGO = OUT / "zs-logo-white.png"            # the real ZS logo, white
LINE = OUT / "zs-logo-outline.png"          # its outline
import base64
LOGO_URI = "data:image/png;base64," + base64.b64encode(LOGO.read_bytes()).decode()  # CSS masks need a data URI (file:// is blocked)
BLOCKS = OUT / "zs-blocks.png"          # the home page's block ZS, transparent (made by zsblocks.js)
FONTS = R / "assets" / "fonts"
WORD = R / "assets" / "wordmark.png"

TAG = "Custom websites, built by hand."


def dust(w, h, n, seed):
    rnd = random.Random(seed)
    out = []
    for _ in range(n):
        x, y = rnd.random() * w, rnd.random() * h
        s = rnd.choice([1, 1, 1, 1.5, 2]) * (1 if rnd.random() > .08 else 1.6)
        o = .15 + rnd.random() * .5
        c = "#c9d6ff" if rnd.random() > .2 else "#6f8cff"
        out.append(f'<i style="left:{x:.0f}px;top:{y:.0f}px;width:{s}px;height:{s}px;opacity:{o:.2f};background:{c}"></i>')
    return "".join(out)


def page(w, h, body, seed, glow_x, glow_y):
    return f"""<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="file://{FONTS}/fonts.css">
<style>
*{{margin:0;box-sizing:border-box}}
html,body{{width:{w}px;height:{h}px;overflow:hidden;background:#03050c}}
.bg{{position:absolute;inset:0;background:
  radial-gradient(42% 90% at {glow_x}% {glow_y}%,rgba(61,99,232,.42),rgba(61,99,232,0) 70%),
  radial-gradient(30% 70% at {glow_x + 14}% {glow_y + 30}%,rgba(29,58,143,.35),rgba(29,58,143,0) 70%),
  radial-gradient(60% 120% at 0% 100%,rgba(20,34,90,.45),rgba(20,34,90,0) 60%),
  linear-gradient(180deg,#050816,#03050c)}}
.dust i{{position:absolute;border-radius:50%}}
.beam{{position:absolute;top:0;bottom:0;width:1px;background:linear-gradient(180deg,rgba(120,150,255,0),rgba(120,150,255,.22),rgba(120,150,255,0))}}
.c{{position:absolute;display:flex;align-items:center}}
.lg{{position:relative;flex:none;height:var(--z);width:calc(var(--z) * 1.7236)}}
.lg .tr{{position:absolute;inset:0;background:url(file://{LINE}) center/contain no-repeat;
  transform:translate(calc(var(--k) * var(--z) * -.075),calc(var(--k) * var(--z) * -.05)) scale(calc(1 - var(--k) * .035));opacity:calc(.6 - var(--k) * .075)}}
.lg .gl{{position:absolute;inset:0;filter:drop-shadow(0 0 14px rgba(93,132,255,.8)) drop-shadow(0 0 50px rgba(61,99,232,.65))}}
.lg .fr{{position:absolute;inset:0;-webkit-mask:url({LOGO_URI}) center/contain no-repeat;
  background:linear-gradient(118deg,#fff 0 30%,#c9d5ff 36%,#fff 41%,#fff 55%,#b4c4ff 80%,#8ea6ff)}}
.lg .rf{{position:absolute;left:0;right:0;top:calc(100% + var(--z) * .06);height:calc(var(--z) * .7);overflow:hidden;opacity:.3;
  -webkit-mask:linear-gradient(180deg,#000,transparent 85%)}}
.lg .rf .fr{{height:var(--z);transform:scaleY(-1);transform-origin:50% 50%;bottom:auto}}
.lg .fl{{position:absolute;left:-30%;right:-30%;top:calc(100% + var(--z) * .03);height:1px;
  background:linear-gradient(90deg,transparent,rgba(140,165,255,.55) 30%,rgba(200,215,255,.8) 50%,rgba(140,165,255,.55) 70%,transparent)}}
.big{{position:absolute;background:url(file://{LINE}) center/contain no-repeat;opacity:.09;pointer-events:none}}
.txt{{display:flex;flex-direction:column}}
.wm{{display:block;filter:brightness(0) invert(1)}}
.tag{{font:600 var(--tg) "Inter Tight",system-ui,sans-serif;color:#fff;letter-spacing:-.02em}}
.tag span{{color:rgba(190,204,255,.62)}}
.who{{font:500 var(--wh) "Inter Tight",system-ui,sans-serif;color:rgba(220,228,255,.7);letter-spacing:.005em}}
.who b{{color:#fff;font-weight:700}}
.who em{{font-style:normal;color:#9fb4ff}}
.dot{{display:inline-block;width:.32em;height:.32em;border-radius:50%;background:#5d84ff;margin:0 .55em;vertical-align:.18em;box-shadow:0 0 10px #5d84ff}}
.pill{{align-self:flex-start;display:inline-flex;align-items:center;gap:.5em;padding:.45em .9em;border-radius:999px;font:600 var(--pl) "IBM Plex Mono",monospace;letter-spacing:.12em;text-transform:uppercase;color:#cfd9ff;
  background:rgba(61,99,232,.14);box-shadow:inset 0 0 0 1px rgba(140,165,255,.35)}}
.pill i{{width:.55em;height:.55em;border-radius:2px;background:#5d84ff;box-shadow:0 0 8px #5d84ff}}
</style></head><body><div class="bg"></div><div class="dust">{dust(w, h, int(w * h / 2600), seed)}</div>{body}</body></html>"""


def logo(z):
    """The real ZS logo with depth: outline copies trailing back, a lit face, a floor line and a reflection."""
    trail = "".join(f'<i class="tr" style="--k:{k}"></i>' for k in range(7, 0, -1))
    return (f'<div class="lg" style="--z:{z}px">{trail}<div class="gl"><div class="fr"></div></div>'
            f'<div class="fl"></div><div class="rf"><div class="fr"></div></div></div>')


def big(left, top, hgt):
    return f'<div class="big" style="left:{left}px;top:{top}px;height:{hgt}px;width:{round(hgt * 1.7236)}px"></div>'


def beams(w, xs):
    return "".join(f'<div class="beam" style="left:{x * w:.0f}px;opacity:{o}"></div>' for x, o in xs)


def person(name, title, seed):
    w, h = 1584, 396
    body = big(-110, -60, 515) + f"""
<div class="c" style="right:86px;top:0;bottom:0;gap:46px;--tg:30px;--wh:21px;--pl:12px">
  {logo(118)}
  <div class="txt" style="gap:16px">
    <img class="wm" src="file://{WORD}" style="height:31px;width:auto;align-self:flex-start">
    <div class="tag">Custom websites, <span>built by hand.</span></div>
    <div class="who"><b>{name}</b><span class="dot"></span><em>{title}</em><span class="dot"></span>zimansites.com</div>
  </div>
</div>"""
    return w, h, page(w, h, body, seed, 66, 45)


def company():
    w, h = 1128, 191
    body = big(-60, -30, 250) + f"""
<div class="c" style="right:64px;top:0;bottom:0;gap:30px;--tg:19px;--wh:13.5px">
  {logo(68)}
  <div class="txt" style="gap:10px">
    <img class="wm" src="file://{WORD}" style="height:20px;width:auto;align-self:flex-start">
    <div class="tag">Custom websites, <span>built by hand.</span></div>
    <div class="who">zimansites.com<span class="dot"></span>One-time packages from $284</div>
  </div>
</div>"""
    return w, h, page(w, h, body, 7, 70, 45)


def whop(w, h, zs_h, wm_h, tg, wh, gap, seed):
    body = big(round(w - min(h * .96, w * .5 / 1.7236) * 1.6), round((h - min(h * .96, w * .5 / 1.7236) * 1.2) / 2), round(min(h * .96, w * .5 / 1.7236) * 1.2)) + f"""
<div class="c" style="inset:0;justify-content:center;gap:{gap}px;--tg:{tg}px;--wh:{wh}px;--pl:{round(wh * .6)}px">
  {logo(round(zs_h * .56))}
  <div class="txt" style="gap:{round(gap * .4)}px">
    <span class="pill"><i></i>Web design studio</span>
    <img class="wm" src="file://{WORD}" style="height:{wm_h}px;width:auto;align-self:flex-start">
    <div class="tag">Custom websites, <span>built by hand.</span></div>
    <div class="who">zimansites.com<span class="dot"></span>One-time packages from $284</div>
  </div>
</div>"""
    return w, h, page(w, h, body, seed, 50, 45)


PCSS = """<style>
.pk{position:absolute;left:110px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:22px;z-index:2}
.pk .brand{display:flex;align-items:center;gap:22px;margin-bottom:26px}
.pk h1{font:800 122px/.9 "Inter Tight",system-ui,sans-serif;letter-spacing:-.05em;margin-left:-6px;
  background:linear-gradient(118deg,#fff 0 40%,#c9d5ff 47%,#fff 53%,#b4c4ff 85%);-webkit-background-clip:text;color:transparent;
  filter:drop-shadow(0 0 30px rgba(93,132,255,.45))}
.pk .scope{font:600 38px "Inter Tight",system-ui,sans-serif;color:#fff;letter-spacing:-.02em}
.pk .best{font:500 24px/1.4 "Inter Tight",system-ui,sans-serif;color:rgba(200,212,255,.62);max-width:560px}
.pk .price{display:flex;align-items:baseline;gap:16px;margin-top:18px}
.pk .price b{font:800 96px/1 "Inter Tight",system-ui,sans-serif;letter-spacing:-.04em;color:#fff}
.pk .price span{font:600 18px "IBM Plex Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:#9fb4ff}
.pk .foot{font:500 22px "Inter Tight",system-ui,sans-serif;color:rgba(220,228,255,.62);margin-top:10px}
.pk .foot b{color:#fff;font-weight:600}
.stack{position:absolute;z-index:1;transform:scale(.82);transform-origin:100% 50%}
.win{position:absolute;width:520px;height:340px;border-radius:18px;overflow:hidden;
  background:linear-gradient(180deg,rgba(26,40,110,.96),rgba(9,14,44,.97));
  box-shadow:inset 0 0 0 1.5px rgba(150,175,255,.45),0 30px 80px rgba(0,0,0,.55),0 0 50px rgba(61,99,232,.25)}
.win .bar{height:42px;display:flex;align-items:center;gap:8px;padding:0 16px;background:rgba(120,150,255,.12);border-bottom:1px solid rgba(150,175,255,.25)}
.win .bar i{width:10px;height:10px;border-radius:50%;background:rgba(170,190,255,.45)}
.win .bar span{margin-left:12px;font:600 15px "IBM Plex Mono",monospace;letter-spacing:.1em;text-transform:uppercase;color:#cfd9ff}
.win .body{padding:28px 30px;display:flex;flex-direction:column;gap:14px}
.win .l{height:14px;border-radius:7px;background:rgba(170,190,255,.22)}
.win .h{height:30px;width:62%;border-radius:8px;background:linear-gradient(90deg,#fff,#b9c8ff);opacity:.9}
.win .row{display:flex;gap:14px;margin-top:10px}
.win .row div{flex:1;height:86px;border-radius:12px;background:rgba(93,132,255,.18);box-shadow:inset 0 0 0 1px rgba(150,175,255,.25)}
.win .btn{width:150px;height:34px;border-radius:17px;background:#5d84ff;box-shadow:0 0 20px rgba(93,132,255,.7);margin-top:4px}
.count{position:absolute;font:600 17px "IBM Plex Mono",monospace;letter-spacing:.16em;text-transform:uppercase;color:#9fb4ff;white-space:nowrap}
</style>"""


def product(name, price, scope, best, pages, seed):
    w, h = 1600, 900
    n = len(pages)
    dx, dy = 52, -46                                  # each page sits a step back and up, like the logo's trail
    cw, ch = 520 + dx * (n - 1), 340 - dy * (n - 1)
    left, top = 1600 - 90 - cw, (h - ch) / 2 + 10
    wins = []
    for i in range(n - 1, -1, -1):                    # back pages first
        x, y = i * dx, ch - 340 + i * dy
        fade = 1 - i * .1
        wins.append(f'<div class="win" style="left:{x}px;top:{y}px;opacity:{fade:.2f}">'
                    f'<div class="bar"><i></i><i></i><i></i><span>{pages[i]}</span></div>'
                    '<div class="body"><div class="h"></div><div class="l" style="width:86%"></div><div class="l" style="width:70%"></div>'
                    '<div class="row"><div></div><div></div><div></div></div><div class="btn"></div></div></div>')
    label = "1 page" if n == 1 else f"Up to {n} pages"
    body = PCSS + big(300, -80, 860) + f"""
<div class="stack" style="left:{left:.0f}px;top:{top:.0f}px;width:{cw}px;height:{ch}px">{''.join(wins)}
  <div class="count" style="left:0;top:{ch + 26}px">{label}{('<span class="dot"></span>' + ' / '.join(pages)) if n <= 3 else ''}</div></div>
<div class="pk">
  <div class="brand">{logo(56)}<img class="wm" src="file://{WORD}" style="height:26px;width:auto"></div>
  <span class="pill" style="--pl:15px"><i></i>Ziman Sites package</span>
  <h1>{name}</h1>
  <div class="scope">{scope}</div>
  <div class="best">{best}</div>
  <div class="price"><b>${price}</b><span>one-time</span></div>
  <div class="foot"><b>Built by hand</b><span class="dot"></span>zimansites.com</div>
</div>"""
    return w, h, page(w, h, body, seed, 70, 45)


JOBS = {
    "linkedin-ryder-ziman.png": person("Ryder Ziman", "CEO &amp; Founder", 1),
    "linkedin-charlie-lambrou.png": person("Charlie Lambrou", "Head of Client Relations", 2),
    "linkedin-company.png": company(),
    "whop-banner-3x1.png": whop(1500, 500, 250, 44, 36, 22, 64, 3),
    "whop-banner-16x9.png": whop(1600, 900, 300, 48, 40, 24, 70, 4),
    # one image per Whop product (the three packages, same facts as build.py PACKAGES)
    "whop-product-starter.png": product("Starter", 284, "1-page interactive website",
        "A single page that introduces your business and gets people in touch.", ["Home"], 11),
    "whop-product-professional.png": product("Professional", 568, "2-3-page interactive website",
        "A home page plus your services and a contact or booking page.", ["Home", "Services", "Contact"], 12),
    "whop-product-premium.png": product("Premium", 994, "4-7-page interactive website",
        "A full business site: services, about, gallery, pricing and more.",
        ["Home", "Services", "About", "Gallery", "Pricing", "FAQ", "Contact"], 13),
}
import os, sys
ONLY = sys.argv[1:]                     # e.g. make-banners.py whop-product   (only files whose name contains it)
if ONLY: JOBS = {k: v for k, v in JOBS.items() if any(o in k for o in ONLY)}

tmp = OUT / "_html"; tmp.mkdir(exist_ok=True)
jobs = []
for name, (w, h, html) in JOBS.items():
    f = tmp / (name + ".html"); f.write_text(html)
    jobs.append({"html": str(f), "png": str(OUT / name), "w": w, "h": h, "s": 2.4 if "product" in name else 4})
js = """const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const jobs = %s;
  for (const j of jobs) { const p = await (await b.newContext({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: j.s })).newPage();
    await p.goto('file://' + j.html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: j.png }); console.log('wrote', j.png.split('/').pop()); }
  await b.close(); })();""" % json.dumps(jobs)
(tmp / "render.js").write_text(js)
subprocess.run(["node", str(tmp / "render.js")], check=True)
