"""10 more logo concepts (Dec 3, Ryder: 'incorporate Z and S, one motion to draw the ZS').
Every mark is ONE continuous stroke: the Z's bottom bar runs straight on into the S.

    python3 branding/logo-concepts/make-logos-2.py
Writes marks-2/NN-name.svg and logo-concepts-2.png.
"""
import subprocess
from pathlib import Path

OUT = Path(__file__).resolve().parent
W, A, BG = "#ffffff", "#5d84ff", "#05070f"

# the one-stroke ZS (viewBox 0 0 120 100): Z top bar, diagonal, bottom bar, then the S drawn from its bottom up
P = ("M12 20 H50 L12 80 H85 C99 80 106 73 106 65 C106 56 99 50 86 50 H76 "
     "C63 50 57 43 57 35 C57 26 64 20 78 20 H107")
# the same in straight lines only (a circuit trace)
PC = "M12 20 H50 L12 80 H92 L105 67 V63 L92 50 H71 L58 37 V33 L71 20 H107"
CAP = 'fill="none" stroke-linecap="round" stroke-linejoin="round"'


def grad(i, a="#ffffff", b=A, o0=1, o1=1):
    return (f'<defs><linearGradient id="g{i}" x1="12" y1="0" x2="107" y2="0" gradientUnits="userSpaceOnUse">'
            f'<stop offset="0" stop-color="{a}" stop-opacity="{o0}"/><stop offset="1" stop-color="{b}" stop-opacity="{o1}"/></linearGradient></defs>')


MARKS = [
    ("flow", "One stroke", "The whole ZS in one clean line: the Z's bottom bar turns straight into the S.",
     f'<path d="{P}" {CAP} stroke="{W}" stroke-width="9"/>', "lower"),
    ("ribbon", "Gradient ribbon", "The same stroke, heavier, fading from white into our navy as it's drawn.",
     grad(2) + f'<path d="{P}" {CAP} stroke="url(#g2)" stroke-width="13"/>', "lower"),
    ("neon", "Neon tube", "A glowing navy tube with a white-hot core, like a neon sign.",
     f'<path d="{P}" {CAP} stroke="{A}" stroke-width="14" opacity=".35"/><path d="{P}" {CAP} stroke="{A}" stroke-width="8"/>'
     f'<path d="{P}" {CAP} stroke="{W}" stroke-width="3"/>', "dot"),
    ("drawn", "Being drawn", "A start dot and an arrowhead show the single motion that draws it.",
     f'<path d="{P}" {CAP} stroke="{W}" stroke-width="6"/><circle cx="12" cy="20" r="7" fill="{A}"/>'
     f'<polyline points="100,13 108,20 100,27" {CAP} stroke="{A}" stroke-width="6"/>', "caps"),
    ("circuit", "Circuit trace", "The ZS as a circuit-board trace, all straight lines, with a pad at each end.",
     f'<path d="{PC}" {CAP} stroke="{W}" stroke-width="7"/><circle cx="12" cy="20" r="7" fill="{BG}" stroke="{A}" stroke-width="4"/>'
     f'<circle cx="107" cy="20" r="7" fill="{BG}" stroke="{A}" stroke-width="4"/>', "dot"),
    ("tile", "App tile", "The one-stroke ZS cut into a navy app icon. Works great as a favicon.",
     '<defs><linearGradient id="g6" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6f8cff"/><stop offset="1" stop-color="#1b2f8f"/></linearGradient></defs>'
     '<rect x="4" y="-6" width="112" height="112" rx="30" fill="url(#g6)"/>'
     f'<g transform="translate(60 50) scale(.72) translate(-60 -50)"><path d="{P}" {CAP} stroke="{W}" stroke-width="12"/></g>', "lower"),
    ("comet", "Comet", "The line fades in from nothing and ends in a bright head, like it's flying.",
     grad(7, A, W, 0, 1) + f'<path d="{P}" {CAP} stroke="url(#g7)" stroke-width="10"/><circle cx="107" cy="20" r="8" fill="{W}"/>'
     f'<circle cx="107" cy="20" r="15" fill="{A}" opacity=".3"/>', "lower"),
    ("inline", "Inline", "A thick stroke with a navy line running through the middle, like a road.",
     f'<path d="{P}" {CAP} stroke="{W}" stroke-width="15"/><path d="{P}" {CAP} stroke="{BG}" stroke-width="7"/>'
     f'<path d="{P}" {CAP} stroke="{A}" stroke-width="2.5"/>', "caps"),
    ("dots", "Dotted path", "The ZS drawn as a trail of dots, like data moving along a path.",
     f'<path d="{P}" {CAP} stroke="{W}" stroke-width="7" stroke-dasharray="0 11"/>'
     f'<circle cx="107" cy="20" r="6" fill="{A}"/>', "dot"),
    ("speed", "Speed", "The one-stroke ZS leaning forward with speed lines: fast and modern.",
     f'<g transform="skewX(-14) translate(14 0)"><path d="{P}" {CAP} stroke="{W}" stroke-width="12" stroke-linejoin="miter" stroke-linecap="butt"/></g>'
     f'<rect x="0" y="44" width="14" height="5" rx="2.5" fill="{A}"/><rect x="4" y="55" width="10" height="5" rx="2.5" fill="{A}" opacity=".6"/>', "lower"),
]


def wordmark(kind):
    if kind == "lower":
        return '<div class="w lo">ziman sites</div>'
    if kind == "dot":
        return '<div class="w lo">ziman<span>.</span>sites</div>'
    return '<div class="w up">ZIMAN <b>SITES</b></div>'


(OUT / "marks-2").mkdir(exist_ok=True)
tiles = []
for i, (slug, name, why, svg, wm) in enumerate(MARKS, 11):
    (OUT / "marks-2" / f"{i:02d}-{slug}.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -8 120 116" width="600" height="580">{svg}</svg>\n')
    v = 'viewBox="0 -8 120 116"'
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
.lk svg{{width:150px;height:145px;flex:none;filter:drop-shadow(0 0 24px rgba(93,132,255,.45))}}
.w{{font-family:"Inter Tight";color:#fff;white-space:nowrap}}
.lo{{font-weight:700;font-size:48px;letter-spacing:-.045em}} .lo span{{color:{A}}}
.up{{font-weight:500;font-size:32px;letter-spacing:.24em}} .up b{{font-weight:800;color:{A}}}
.why{{position:absolute;left:34px;right:210px;bottom:26px;font:500 16px/1.4 "Inter Tight";color:rgba(200,212,255,.55)}}
.sm{{position:absolute;right:28px;bottom:24px;display:flex;gap:10px;align-items:flex-end}}
.sm svg:nth-child(1){{width:56px;height:54px}} .sm svg:nth-child(2){{width:34px;height:33px}} .sm svg:nth-child(3){{width:20px;height:19px}}
</style></head><body><h1>Ziman Sites <span>logo concepts, round 2</span></h1>
<div class="sub">Z and S in one motion: every mark is a single continuous line. Small sizes (app icon, favicon) bottom right.</div>
<div class="g">{''.join(tiles)}</div></body></html>"""
tmp = OUT / "_sheet2.html"; tmp.write_text(html)
js = OUT / "_render2.js"
js.write_text("""const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 })).newPage();
  await p.goto('file://%s'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: '%s', fullPage: true }); await b.close(); })();""" % (tmp, OUT / "logo-concepts-2.png"))
subprocess.run(["node", str(js)], check=True)
tmp.unlink(); js.unlink()
