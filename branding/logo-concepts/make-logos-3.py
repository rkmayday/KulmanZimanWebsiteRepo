"""10 more logo concepts, round 3 (Dec 3, Ryder sent a folded-ribbon F and a 3D-plane R: 'a Z but super cool, not just a plain letter').

    python3 branding/logo-concepts/make-logos-3.py
Writes marks-3/NN-name.svg and logo-concepts-3.png.
"""
import subprocess
from pathlib import Path

OUT = Path(__file__).resolve().parent
W, A, BG = "#ffffff", "#5d84ff", "#05070f"
CY, VI, DK = "#4de1ff", "#9b6bff", "#1b2f8f"   # cyan, violet, deep navy

# a solid Z (viewBox 0 0 100 100)
Z = "14,14 86,14 86,30 38,70 86,70 86,86 14,86 14,70 62,30 14,30"
ZL = "M18 22 H78 L22 78 H82"          # its centre line


def lg(i, *stops, x2=1, y2=1):
    s = "".join(f'<stop offset="{k / (len(stops) - 1):.2f}" stop-color="{c}"/>' for k, c in enumerate(stops))
    return f'<linearGradient id="{i}" x1="0" y1="0" x2="{x2}" y2="{y2}">{s}</linearGradient>'


MARKS = [
    ("lines", "Triple line", "The Z drawn as parallel lines, one stroke inside another, in a cyan to violet gradient.",
     f'<defs>{lg("a1", CY, A, VI)}</defs>'
     + "".join(f'<path d="{ZL}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"/>'
               for w, c in [(30, "url(#a1)"), (22, BG), (14, "url(#a1)"), (6, BG)]), "lower"),
    ("fold", "Folded ribbon", "A paper ribbon folded into a Z: the diagonal is the darker underside.",
     f'<defs>{lg("a2", CY, A)}{lg("b2", DK, "#3a55d0", x2=0)}{lg("c2", A, VI)}</defs>'
     f'<polygon points="12,14 84,14 84,32 12,32" fill="url(#a2)"/>'
     f'<polygon points="62,32 84,32 38,68 16,68" fill="url(#b2)"/>'
     f'<polygon points="84,14 84,32 62,32" fill="#ffffff" opacity=".25"/>'
     f'<polygon points="16,68 88,68 88,86 16,86" fill="url(#c2)"/>'
     f'<polygon points="16,68 38,68 16,86" fill="#000" opacity=".25"/>', "dot"),
    ("planes", "3D planes", "Like the R you sent: flat planes, a folded corner and a cut stripe.",
     f'<defs>{lg("a3", "#6f8cff", VI)}{lg("b3", CY, "#6f8cff")}</defs>'
     f'<polygon points="14,14 74,14 86,26 86,30 14,30" fill="url(#b3)"/>'
     f'<polygon points="74,14 86,14 86,26" fill="#ffffff" opacity=".85"/>'
     f'<polygon points="62,30 86,30 38,70 14,70" fill="url(#a3)"/>'
     f'<polygon points="14,70 86,70 86,86 14,86" fill="url(#a3)"/>'
     f'<rect x="30" y="76" width="56" height="4" fill="{BG}"/>', "caps"),
    ("cut", "Cut-out tile", "A gradient tile with a Z-shaped channel carved through it.",
     f'<defs>{lg("a4", CY, A, VI)}</defs><rect x="8" y="8" width="84" height="84" rx="24" fill="url(#a4)"/>'
     f'<path d="M26 32 H72 L28 68 H74" fill="none" stroke="{BG}" stroke-width="11" stroke-linejoin="miter"/>', "lower"),
    ("extrude", "Extruded", "A solid Z pushed out into 3D, the depth fading into navy.",
     f'<defs>{lg("a5", W, "#c7d3ff")}</defs>'
     + "".join(f'<polygon points="{Z}" transform="translate({k * 1.2} {k * 1.2})" fill="{c}"/>'
               for k, c in [(8, "#0f1a52"), (7, "#13216a"), (6, "#182a82"), (5, "#1d3399"), (4, "#243db0"), (3, "#2d48c4"), (2, "#3a57d6"), (1, "#4a69e8")])
     + f'<polygon points="{Z}" fill="url(#a5)"/>', "dot"),
    ("overlap", "Overlap", "Two shapes, a 7 and an L, cross on the diagonal; where they overlap it glows.",
     f'<polygon points="14,14 86,14 86,30 38,70 14,70 62,30 14,30" fill="{CY}" opacity=".85" style="mix-blend-mode:screen"/>'
     f'<polygon points="62,30 86,30 38,70 86,70 86,86 14,86 14,70" fill="{VI}" opacity=".85" style="mix-blend-mode:screen"/>', "lower"),
    ("layered", "Outline + shadow", "A gradient outline Z floating over a soft solid one, like layers in a design app.",
     f'<defs>{lg("a7", CY, A, VI)}</defs><polygon points="{Z}" transform="translate(5 5)" fill="{A}" opacity=".35"/>'
     f'<polygon points="{Z}" transform="translate(-3 -3)" fill="none" stroke="url(#a7)" stroke-width="4.5" stroke-linejoin="round"/>', "caps"),
    ("bolt", "Lightning Z", "The Z's diagonal is a lightning bolt: fast and full of energy.",
     f'<defs>{lg("a8", CY, A, VI)}</defs>'
     f'<polygon points="14,12 86,12 54,44 76,44 24,90 44,54 22,54 52,28 14,28" fill="url(#a8)" stroke="url(#a8)" stroke-width="2" stroke-linejoin="round"/>', "dot"),
    ("glitch", "Glitch", "A white Z with cyan and violet copies slipping apart, and a sliced band.",
     f'<defs><clipPath id="t9"><rect x="0" y="0" width="100" height="45"/><rect x="0" y="56" width="100" height="44"/></clipPath>'
     f'<clipPath id="m9"><rect x="0" y="45" width="100" height="11"/></clipPath></defs>'
     f'<polygon points="{Z}" transform="translate(-4 0)" fill="{CY}" opacity=".85"/><polygon points="{Z}" transform="translate(4 0)" fill="{VI}" opacity=".85"/>'
     f'<g clip-path="url(#t9)"><polygon points="{Z}" fill="{W}"/></g><g clip-path="url(#m9)"><polygon points="{Z}" transform="translate(7 0)" fill="{W}"/></g>', "lower"),
    ("scan", "Scanlines", "The Z built from horizontal lines, like a screen drawing it line by line.",
     f'<defs>{lg("a10", CY, A, VI, x2=0)}<clipPath id="z10"><polygon points="{Z}"/></clipPath></defs>'
     f'<g clip-path="url(#z10)" fill="url(#a10)">' + "".join(f'<rect x="0" y="{14 + i * 4.8:.1f}" width="100" height="3"/>' for i in range(16)) + '</g>', "caps"),
]
def wordmark(kind):
    if kind == "lower":
        return '<div class="w lo">ziman sites</div>'
    if kind == "dot":
        return '<div class="w lo">ziman<span>.</span>sites</div>'
    return '<div class="w up">ZIMAN <b>SITES</b></div>'


(OUT / "marks-3").mkdir(exist_ok=True)
tiles = []
for i, (slug, name, why, svg, wm) in enumerate(MARKS, 21):
    (OUT / "marks-3" / f"{i:02d}-{slug}.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512">{svg}</svg>\n')
    v = 'viewBox="0 0 100 100"'
    tiles.append(f'<div class="t"><div class="n">{i:02d} · {name}</div><div class="lk"><svg {v}>{svg}</svg>{wordmark(wm)}</div>'
                 f'<div class="why">{why}</div><div class="sm"><svg {v}>{svg}</svg><svg {v}>{svg}</svg><svg {v}>{svg}</svg></div></div>')

html = f"""<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700;800&family=IBM+Plex+Mono:wght@500;600&display=block"><style>
*{{margin:0;box-sizing:border-box}}
body{{width:1600px;background:#020308;padding:60px;font-family:"Inter Tight",sans-serif;color:#fff}}
h1{{font:800 52px "Inter Tight";letter-spacing:-.03em}} h1 span{{color:{A}}}
.sub{{font:500 20px "Inter Tight";color:rgba(200,212,255,.6);margin:10px 0 40px}}
.g{{display:grid;grid-template-columns:1fr 1fr;gap:28px}}
.t{{position:relative;height:330px;border-radius:24px;padding:28px 34px;overflow:hidden;
  background:radial-gradient(60% 80% at 30% 55%,rgba(61,99,232,.28),rgba(61,99,232,0) 70%),{BG};box-shadow:inset 0 0 0 1px rgba(140,165,255,.16)}}
.n{{font:600 14px "IBM Plex Mono";letter-spacing:.14em;text-transform:uppercase;color:#9fb4ff}}
.lk{{display:flex;align-items:center;gap:26px;margin-top:40px}}
.lk svg{{width:130px;height:130px;flex:none;filter:drop-shadow(0 0 24px rgba(93,132,255,.45))}}
.w{{font-family:"Inter Tight";color:#fff;white-space:nowrap}}
.lo{{font-weight:700;font-size:48px;letter-spacing:-.045em}} .lo span{{color:{A}}}
.up{{font-weight:500;font-size:32px;letter-spacing:.24em}} .up b{{font-weight:800;color:{A}}}
.why{{position:absolute;left:34px;right:210px;bottom:26px;font:500 16px/1.4 "Inter Tight";color:rgba(200,212,255,.55)}}
.sm{{position:absolute;right:28px;bottom:24px;display:flex;gap:10px;align-items:flex-end}}
.sm svg:nth-child(1){{width:52px;height:52px}} .sm svg:nth-child(2){{width:32px;height:32px}} .sm svg:nth-child(3){{width:18px;height:18px}}
</style></head><body><h1>Ziman Sites <span>logo concepts, round 3</span></h1>
<div class="sub">A Z that is more than a plain letter: folds, planes, layers and light. Small sizes (app icon, favicon) bottom right.</div>
<div class="g">{''.join(tiles)}</div></body></html>"""
tmp = OUT / "_sheet3.html"; tmp.write_text(html)
js = OUT / "_render3.js"
js.write_text("""const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 })).newPage();
  await p.goto('file://%s'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: '%s', fullPage: true }); await b.close(); })();""" % (tmp, OUT / "logo-concepts-3.png"))
subprocess.run(["node", str(js)], check=True)
tmp.unlink(); js.unlink()
