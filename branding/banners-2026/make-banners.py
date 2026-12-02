"""New Ziman Sites banners (Dec 2): the navy look of the new site, with the real ZS logo given depth: an outline trail, a lit face, a floor reflection, and a giant faint outline mark.

    python3 branding/banners-2026/make-banners.py
    (needs dist-mono built and served at http://localhost:8765, and node + playwright)

Writes into branding/banners-2026/:
    linkedin-ryder-ziman.png       1584 x 396 (x2)   Ryder Ziman, CEO & Founder
    linkedin-charlie-lambrou.png   1584 x 396 (x2)   Charlie Lambrou, Head of Affiliates
    linkedin-company.png           1128 x 191 (x2)   company page cover
    whop-banner-3x1.png            1500 x 500 (x2)
    whop-banner-16x9.png           1600 x 900 (x2)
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
    body = big(-120, -150, 700) + beams(w, [(.36, .5), (.52, .8), (.97, .6)]) + f"""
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
    body = big(-60, -90, 360) + beams(w, [(.4, .5), (.98, .5)]) + f"""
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
    body = big(round(w * .62), round(-h * .25), round(h * 1.5)) + beams(w, [(.12, .45), (.88, .45)]) + f"""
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


JOBS = {
    "linkedin-ryder-ziman.png": person("Ryder Ziman", "CEO &amp; Founder", 1),
    "linkedin-charlie-lambrou.png": person("Charlie Lambrou", "Head of Affiliates", 2),
    "linkedin-company.png": company(),
    "whop-banner-3x1.png": whop(1500, 500, 250, 44, 36, 22, 64, 3),
    "whop-banner-16x9.png": whop(1600, 900, 300, 48, 40, 24, 70, 4),
}

tmp = OUT / "_html"; tmp.mkdir(exist_ok=True)
jobs = []
for name, (w, h, html) in JOBS.items():
    f = tmp / (name + ".html"); f.write_text(html)
    jobs.append({"html": str(f), "png": str(OUT / name), "w": w, "h": h})
js = """const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const jobs = %s;
  for (const j of jobs) { const p = await (await b.newContext({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: 2 })).newPage();
    await p.goto('file://' + j.html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: j.png }); console.log('wrote', j.png.split('/').pop()); }
  await b.close(); })();""" % json.dumps(jobs)
(tmp / "render.js").write_text(js)
subprocess.run(["node", str(tmp / "render.js")], check=True)
