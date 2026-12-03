"""10 logo concepts for Ziman Sites (Dec 3, Ryder: 'a real logo that isn't a plain ZS, tech startup vibe').

    python3 branding/logo-concepts/make-logos.py
Writes each mark as an SVG (marks/NN-name.svg) and one contact sheet, logo-concepts.png. Needs node + playwright.
Colors: white + the site's navy accent #5d84ff on near-black #05070f.
"""
import json, subprocess
from pathlib import Path

OUT = Path(__file__).resolve().parent
R = OUT.parents[1]
FONTS = R / "assets" / "fonts"
W, A = "#ffffff", "#5d84ff"   # white, accent

MARKS = [
    ("blocks", "Built from blocks", "Three solid pieces stack into a Z: we build sites piece by piece.",
     f'<rect x="10" y="12" width="80" height="20" rx="4" fill="{W}"/>'
     f'<polygon points="62,36 86,36 38,64 14,64" fill="{A}"/>'
     f'<rect x="10" y="68" width="80" height="20" rx="4" fill="{W}"/>', "lower"),
    ("brackets", "Code brackets", "The Z sits inside < >: hand-written code, not templates.",
     f'<polyline points="28,24 10,50 28,76" fill="none" stroke="{A}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'
     f'<polyline points="72,24 90,50 72,76" fill="none" stroke="{A}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'
     f'<path d="M37 32 H63 L37 68 H63" fill="none" stroke="{W}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>', "dot"),
    ("cursor", "Typing cursor", "A bold Z with a text cursor after it, like it's being typed live.",
     f'<path d="M14 18 H72 L20 82 H72" fill="none" stroke="{W}" stroke-width="13" stroke-linejoin="miter"/>'
     f'<rect x="80" y="56" width="8" height="30" rx="2" fill="{A}"/>', "caps"),
    ("spark", "App icon + spark", "A Z cut out of a navy app tile, with a spark for the 'wow' factor.",
     f'<defs><linearGradient id="g4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6f8cff"/><stop offset="1" stop-color="#1b2f8f"/></linearGradient></defs>'
     f'<rect x="6" y="6" width="88" height="88" rx="24" fill="url(#g4)"/>'
     f'<path d="M28 32 H68 L32 70 H72" fill="none" stroke="{W}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>'
     f'<path d="M76 14 L78.5 21.5 L86 24 L78.5 26.5 L76 34 L73.5 26.5 L66 24 L73.5 21.5Z" fill="{W}"/>', "lower"),
    ("window", "Browser window", "A browser window with the Z as the page inside it.",
     f'<rect x="8" y="14" width="84" height="72" rx="12" fill="none" stroke="{W}" stroke-width="6"/>'
     f'<line x1="8" y1="32" x2="92" y2="32" stroke="{W}" stroke-width="6"/>'
     f'<circle cx="20" cy="23" r="3" fill="{A}"/><circle cx="30" cy="23" r="3" fill="{W}" opacity=".5"/><circle cx="40" cy="23" r="3" fill="{W}" opacity=".5"/>'
     f'<path d="M32 46 H68 L32 72 H68" fill="none" stroke="{A}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>', "dot"),
    ("hex", "Hex node", "A Z in a hexagon, like a node or a chip: solid, techy, built to last.",
     f'<polygon points="50,6 88,28 88,72 50,94 12,72 12,28" fill="none" stroke="{A}" stroke-width="6" stroke-linejoin="round"/>'
     f'<path d="M32 34 H68 L32 66 H68" fill="none" stroke="{W}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>', "caps"),
    ("speed", "Speed Z", "A leaning Z with speed lines: fast turnaround, sites that move.",
     f'<polygon points="30,14 94,14 88,30 24,30" fill="{W}"/>'
     f'<polygon points="70,34 88,34 46,66 28,66" fill="{W}"/>'
     f'<polygon points="18,70 82,70 76,86 12,86" fill="{W}"/>'
     f'<rect x="2" y="40" width="20" height="5" rx="2.5" fill="{A}"/><rect x="8" y="51" width="14" height="5" rx="2.5" fill="{A}" opacity=".6"/>', "lower"),
    ("pixel", "Pixel Z", "A Z drawn on a 5 x 5 pixel grid, one pixel lit in navy.",
     "".join(f'<rect x="{6 + c * 18}" y="{6 + r * 18}" width="15" height="15" rx="3" fill="{A if (r, c) == (0, 4) else W}"/>'
             for r in range(5) for c in range(5) if r in (0, 4) or c == 4 - r)
     + "".join(f'<rect x="{6 + c * 18}" y="{6 + r * 18}" width="15" height="15" rx="3" fill="{W}" opacity=".07"/>'
               for r in range(5) for c in range(5) if not (r in (0, 4) or c == 4 - r)), "dot"),
    ("pen", "Pen-tool path", "The Z as a vector path with its anchor points and a handle: designed by hand.",
     f'<path d="M16 20 H84 L16 80 H84" fill="none" stroke="{W}" stroke-width="5" stroke-linejoin="round"/>'
     f'<line x1="84" y1="20" x2="96" y2="6" stroke="{A}" stroke-width="2.5"/><circle cx="96" cy="6" r="4" fill="{A}"/>'
     + "".join(f'<rect x="{x - 6}" y="{y - 6}" width="12" height="12" rx="2" fill="#05070f" stroke="{A}" stroke-width="3"/>'
               for x, y in [(16, 20), (84, 20), (16, 80), (84, 80)]), "caps"),
    ("arrow", "Launch arrow", "The Z ends in an arrow: we launch your business forward.",
     f'<path d="M14 20 H80 L22 76 H70" fill="none" stroke="{W}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>'
     f'<polyline points="66,62 84,76 66,90" fill="none" stroke="{A}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>', "lower"),
]


def wordmark(kind):
    if kind == "lower":
        return '<div class="w lo">ziman sites</div>'
    if kind == "dot":
        return '<div class="w lo">ziman<span>.</span>sites</div>'
    return '<div class="w up">ZIMAN <b>SITES</b></div>'


(OUT / "marks").mkdir(exist_ok=True)
tiles = []
for i, (slug, name, why, svg, wm) in enumerate(MARKS, 1):
    (OUT / "marks" / f"{i:02d}-{slug}.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512">{svg}</svg>\n')
    tiles.append(f'<div class="t"><div class="n">{i:02d} · {name}</div><div class="lk"><svg viewBox="0 0 100 100">{svg}</svg>{wordmark(wm)}</div>'
                 f'<div class="why">{why}</div><div class="sm"><svg viewBox="0 0 100 100">{svg}</svg><svg viewBox="0 0 100 100">{svg}</svg><svg viewBox="0 0 100 100">{svg}</svg></div></div>')

html = f"""<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700;800&family=IBM+Plex+Mono:wght@500;600&display=block"><style>
*{{margin:0;box-sizing:border-box}}
body{{width:1600px;background:#020308;padding:60px;font-family:"Inter Tight",sans-serif;color:#fff}}
h1{{font:800 52px "Inter Tight";letter-spacing:-.03em}} h1 span{{color:{A}}}
.sub{{font:500 20px "Inter Tight";color:rgba(200,212,255,.6);margin:10px 0 40px}}
.g{{display:grid;grid-template-columns:1fr 1fr;gap:28px}}
.t{{position:relative;height:330px;border-radius:24px;padding:28px 34px;overflow:hidden;
  background:radial-gradient(60% 80% at 30% 55%,rgba(61,99,232,.28),rgba(61,99,232,0) 70%),#05070f;box-shadow:inset 0 0 0 1px rgba(140,165,255,.16)}}
.n{{font:600 14px "IBM Plex Mono";letter-spacing:.14em;text-transform:uppercase;color:#9fb4ff}}
.lk{{display:flex;align-items:center;gap:26px;margin-top:44px}}
.lk svg{{width:120px;height:120px;flex:none;filter:drop-shadow(0 0 24px rgba(93,132,255,.45))}}
.w{{font-family:"Inter Tight";color:#fff;white-space:nowrap}}
.lo{{font-weight:700;font-size:50px;letter-spacing:-.045em}} .lo span{{color:{A}}}
.up{{font-weight:500;font-size:34px;letter-spacing:.24em}} .up b{{font-weight:800;color:{A}}}
.why{{position:absolute;left:34px;right:200px;bottom:26px;font:500 16px/1.4 "Inter Tight";color:rgba(200,212,255,.55)}}
.sm{{position:absolute;right:28px;bottom:24px;display:flex;gap:10px;align-items:flex-end}}
.sm svg:nth-child(1){{width:48px;height:48px}} .sm svg:nth-child(2){{width:30px;height:30px}} .sm svg:nth-child(3){{width:18px;height:18px}}
</style></head><body><h1>Ziman Sites <span>logo concepts</span></h1><div class="sub">10 directions. Each shows the full lockup, plus small sizes (app icon, favicon) bottom right.</div>
<div class="g">{''.join(tiles)}</div></body></html>"""
tmp = OUT / "_sheet.html"; tmp.write_text(html)
js = OUT / "_render.js"
js.write_text("""const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 })).newPage();
  await p.goto('file://%s'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: '%s', fullPage: true }); await b.close(); })();""" % (tmp, OUT / "logo-concepts.png"))
subprocess.run(["node", str(js)], check=True)
tmp.unlink(); js.unlink()
