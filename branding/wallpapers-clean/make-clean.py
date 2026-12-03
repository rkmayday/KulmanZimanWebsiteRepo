"""Ziman Sites wallpapers, clean set (Dec 3). Ryder: the navy space set "looks like a 12 year old's wallpaper in 2020".
So: no glow, no stars, no neon grid. Matte color, fine grain, real type, our palette (black, white, the site's navy).

    python3 branding/wallpapers-clean/make-clean.py
Uses the real ZS logo (branding/banners-2026/zs-logo-white.png) as a mask, so it can be any color. Needs node + playwright.
iPhone 1720 x 3728 (430 x 932 at 4x): the top third stays calm for the clock, the bottom for the dock.
MacBook 6048 x 3928 (1512 x 982 at 4x).
"""
import base64, json, subprocess
from pathlib import Path

R = Path(__file__).resolve().parents[2]
OUT = Path(__file__).resolve().parent
LOGO = "data:image/png;base64," + base64.b64encode((R / "branding" / "banners-2026" / "zs-logo-white.png").read_bytes()).decode()
FONTS = R / "assets" / "fonts"
AR = 3776 / 2184   # logo width / height

GRAIN = ("url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E"
         "%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1 0'/%3E"
         "%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")")

CSS = """
*{margin:0;box-sizing:border-box}
html,body{width:WPX;height:HPX;overflow:hidden;position:relative}
.grain{position:absolute;inset:0;background:GRAIN;background-size:300px 300px;mix-blend-mode:overlay;pointer-events:none}
.z{position:absolute;-webkit-mask:url(LOGO) center/contain no-repeat;mask:url(LOGO) center/contain no-repeat}
.t{position:absolute;white-space:nowrap}
.mono{font-family:"IBM Plex Mono",monospace;font-weight:500;text-transform:uppercase}
.sans{font-family:"Inter Tight",sans-serif}
"""


def z(height, cx, cy, color, extra=''):
    w = height * AR
    return f'<div class="z" style="width:{w:.1f}px;height:{height:.1f}px;left:{cx - w / 2:.1f}px;top:{cy - height / 2:.1f}px;background:{color};{extra}"></div>'


def grain(op):
    return f'<div class="grain" style="opacity:{op}"></div>'


def t(text, x, y, size, color, cls='mono', ls='.14em', anchor='left', extra=''):
    tx = {'left': '0', 'center': '-50%', 'right': '-100%'}[anchor]
    return (f'<div class="t {cls}" style="left:{x}px;top:{y}px;font-size:{size}px;color:{color};letter-spacing:{ls};'
            f'transform:translate({tx},-50%);{extra}">{text}</div>')


# 1. Stone: warm bone wall, late sun through blinds falling across it, the ZS pressed into the wall
def d1_stone(w, h, ph):
    bands = ''.join(f'<i style="position:absolute;left:-40%;right:-40%;top:{k * 13 - 20}%;height:6.2%;background:rgba(68,52,36,.16);filter:blur({w * .006:.0f}px)"></i>' for k in range(10))
    light = f'<div style="position:absolute;inset:0;transform:rotate(-24deg) skewX(-12deg);transform-origin:70% 40%">{bands}</div>'
    zh = w * (.2 if ph else .1)
    cy = h * (.6 if ph else .5)
    # pressed into the wall: a dark edge on top, a lit edge below (the filter sits on a wrapper so the mask doesn't cut it off)
    press = 'position:absolute;inset:0;filter:drop-shadow(0 -1.5px 0 rgba(60,46,32,.38)) drop-shadow(0 1.5px 0 rgba(255,255,255,.85))'
    return (f'<div style="position:absolute;inset:0;background:radial-gradient(90% 70% at 75% 20%,#f3efe7,#e4ddd1 60%,#d6cdbf)"></div>'
            + f'<div style="{press}">' + z(zh, w / 2, cy, '#e0d9cd') + '</div>' + light + grain(.35))


# 2. Ink: flat deep navy, a huge ZS one shade lighter running off the edge, small type in the corner like a book cover
def d2_ink(w, h, ph):
    zh = h * (.42 if ph else .95)
    cx, cy = (w * .58, h * .78) if ph else (w * .72, h * .62)
    pad = w * (.1 if ph else .045)
    return (f'<div style="position:absolute;inset:0;background:#0c1631"></div>' + z(zh, cx, cy, '#13214a')
            + t('Ziman Sites', pad, h * (.42 if ph else .86), w * (.045 if ph else .011), '#e9ecf5')
            + t('Websites, built by hand', pad, h * (.42 if ph else .86) + w * (.06 if ph else .016), w * (.03 if ph else .0075), 'rgba(233,236,245,.45)')
            + grain(.22))


# 3. Graphite: matte charcoal, one hairline across, a small white ZS sitting on it
def d3_graphite(w, h, ph):
    ly = h * (.62 if ph else .618)
    zh = w * (.07 if ph else .028)
    x0 = w * (.12 if ph else .09)
    return (f'<div style="position:absolute;inset:0;background:linear-gradient(180deg,#1a1a1b,#111112)"></div>'
            + f'<div style="position:absolute;left:0;right:0;top:{ly:.0f}px;height:1px;background:rgba(255,255,255,.16)"></div>'
            + z(zh, x0 + zh * AR / 2, ly - zh / 2 - w * .006, '#f2f2f0')
            + t('zimansites.com', w - x0, ly + w * (.035 if ph else .012), w * (.026 if ph else .0068), 'rgba(242,242,240,.4)', anchor='right')
            + grain(.25))


# 4. Poster: bone paper, the name set huge and tight in black, like a Swiss type poster
def d4_poster(w, h, ph):
    if ph:
        fs = w * .3
        words = ''.join(t(wd, w * .06, h * .5 + i * fs * .86, fs, '#111', 'sans', '-.055em', extra='font-weight:800;line-height:1') for i, wd in enumerate(['Ziman', 'Sites']))
        foot = t('Websites, built by hand', w * .07, h * .5 + 1.9 * fs, w * .03, 'rgba(17,17,17,.55)')
        mark = z(w * .08, w * .93 - w * .08 * AR / 2, h * .5 + 1.9 * fs, '#1d3a8a')
    else:
        fs = w * .17
        words = t('Ziman Sites', w * .035, h * .64, fs, '#111', 'sans', '-.055em', extra='font-weight:800;line-height:1')
        foot = t('Websites, built by hand', w * .04, h * .88, w * .008, 'rgba(17,17,17,.55)')
        mark = z(w * .022, w * .96 - w * .022 * AR / 2, h * .88, '#1d3a8a')
    return '<div style="position:absolute;inset:0;background:#ebe7df"></div>' + words + foot + mark + grain(.4)


# 5. Dusk: a smooth matte fade from black into the site's navy and a pale band low down, a small dark ZS on the band
def d5_dusk(w, h, ph):
    zh = w * (.13 if ph else .05)
    cy = h * (.7 if ph else .74)
    return (f'<div style="position:absolute;inset:0;background:linear-gradient(180deg,#050608 0%,#0b1430 38%,#243a78 62%,#8c9bc2 76%,#d9dbe0 84%,#eceae6 100%)"></div>'
            + z(zh, w / 2, cy, 'rgba(8,12,26,.85)') + grain(.3))


DESIGNS = [("1-stone", d1_stone), ("2-ink", d2_ink), ("3-graphite", d3_graphite), ("4-poster", d4_poster), ("5-dusk", d5_dusk)]
DEVICES = [("iphone", 430, 932, 4, True), ("macbook", 1512, 982, 4, False)]

tmp = OUT / "_html"; tmp.mkdir(exist_ok=True)
jobs = []
for name, fn in DESIGNS:
    for dev, w, h, s, ph in DEVICES:
        css = CSS.replace("WPX", f"{w}px").replace("HPX", f"{h}px").replace("LOGO", LOGO).replace("GRAIN", GRAIN)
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
