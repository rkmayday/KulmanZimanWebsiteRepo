"""10 more logo concepts, round 4 (Dec 3, Ryder: 'NOTHING to do with the letters'). Abstract marks only, in the real palette:
black, white and the site's navy.

    python3 branding/logo-concepts/make-logos-4.py
Writes marks-4/NN-name.svg and logo-concepts-4.png.
"""
import subprocess
from pathlib import Path

OUT = Path(__file__).resolve().parent
W, A, BG = "#ffffff", "#5d84ff", "#05070f"
N1, N2, N3, G = "#7f9cff", "#3d63e8", "#1d3a8f", "#9aa1b2"   # light navy, navy, deep navy, mono grey


def lg(i, *stops, x2=1, y2=1):
    s = "".join(f'<stop offset="{k / (len(stops) - 1):.2f}" stop-color="{c}"/>' for k, c in enumerate(stops))
    return f'<linearGradient id="{i}" x1="0" y1="0" x2="{x2}" y2="{y2}">{s}</linearGradient>'


def rh(cy, fill, op=1):   # one flat isometric layer
    return f'<polygon points="50,{cy - 16} 88,{cy} 50,{cy + 16} 12,{cy}" fill="{fill}" opacity="{op}"/>'


MARKS = [
    ("stack", "Stack", "Three layers stacked up: design, code, launch. Every site is built in layers.",
     rh(70, N3) + rh(52, N2) + rh(34, W), "lower"),
    ("cursor", "Cursor", "A mouse pointer with a spark: one click and your business is online.",
     f'<path d="M22 14 L22 80 L39 64 L50 88 L62 82 L51 59 L74 59 Z" fill="{W}" stroke="{W}" stroke-width="3" stroke-linejoin="round"/>'
     f'<path d="M80 12 L83 22 L93 25 L83 28 L80 38 L77 28 L67 25 L77 22Z" fill="{A}"/>', "dot"),
    ("eclipse", "Eclipse", "A navy eclipse with a bright edge: bold, simple, a little mysterious.",
     f'<defs>{lg("e3", N1, N3)}</defs><circle cx="50" cy="50" r="38" fill="url(#e3)"/><circle cx="60" cy="42" r="31" fill="{BG}"/>'
     f'<circle cx="50" cy="50" r="38" fill="none" stroke="{W}" stroke-width="2" opacity=".2"/>', "lower"),
    ("cube", "Building block", "One solid block, two faces navy and one white: we build things that last.",
     f'<polygon points="50,10 86,30 50,50 14,30" fill="{W}"/><polygon points="14,30 50,50 50,92 14,72" fill="{N2}"/>'
     f'<polygon points="86,30 50,50 50,92 86,72" fill="{N3}"/>', "caps"),
    ("horizon", "Horizon", "A sun rising over a line: a new business, a new day, going up.",
     f'<defs>{lg("h5", W, N1, x2=0)}<clipPath id="c5"><rect x="0" y="0" width="100" height="62"/></clipPath></defs>'
     f'<circle cx="50" cy="62" r="32" fill="url(#h5)" clip-path="url(#c5)"/>'
     + "".join(f'<rect x="{10 + i * 6}" y="{68 + i * 8}" width="{80 - i * 12}" height="4" rx="2" fill="{A}" opacity="{1 - i * .3:.1f}"/>' for i in range(3)), "lower"),
    ("grid", "Layout grid", "Four tiles like a page layout, one lit in navy: the site we design for you.",
     f'<rect x="10" y="10" width="38" height="38" rx="10" fill="{W}"/><rect x="52" y="10" width="38" height="38" rx="10" fill="{A}"/>'
     f'<rect x="10" y="52" width="38" height="38" rx="10" fill="{W}" opacity=".35"/><rect x="52" y="52" width="38" height="38" rx="10" fill="{W}"/>', "dot"),
    ("orbit", "Orbit", "A planet with a tilted ring: your business at the center of its own world.",
     f'<defs>{lg("o7", W, N1)}</defs><ellipse cx="50" cy="52" rx="46" ry="14" transform="rotate(-18 50 52)" fill="none" stroke="{N3}" stroke-width="6"/>'
     f'<circle cx="50" cy="50" r="24" fill="url(#o7)"/>'
     f'<path d="M7.8 66 A46 14 -18 0 0 92 36.7" transform="rotate(0)" fill="none" stroke="{A}" stroke-width="6" stroke-linecap="round" clip-path="none"/>', "caps"),
    ("nodes", "Network", "Connected points, like a network: we link your business to its customers.",
     f'<g stroke="{G}" stroke-width="4" opacity=".7"><line x1="22" y1="72" x2="50" y2="22"/><line x1="50" y1="22" x2="80" y2="66"/><line x1="22" y1="72" x2="80" y2="66"/><line x1="50" y1="22" x2="50" y2="52"/></g>'
     f'<circle cx="50" cy="22" r="11" fill="{W}"/><circle cx="22" cy="72" r="9" fill="{W}"/><circle cx="80" cy="66" r="9" fill="{W}"/><circle cx="50" cy="52" r="7" fill="{A}"/>', "lower"),
    ("prism", "Prism", "A cut gem in shades of navy: every site is custom, cut by hand.",
     f'<polygon points="50,8 90,40 50,92 10,40" fill="{N3}"/><polygon points="50,8 70,40 50,92 30,40" fill="{N2}"/>'
     f'<polygon points="50,8 70,40 30,40" fill="{N1}"/><polygon points="10,40 30,40 50,92" fill="{N3}" opacity=".8"/>'
     f'<polygon points="50,8 30,40 10,40" fill="{W}"/><polygon points="50,8 90,40 70,40" fill="{N1}" opacity=".7"/>', "dot"),
    ("launch", "Launch", "An arrow breaking out of a circle, going up and to the right: growth.",
     f'<path d="M64 14 A38 38 0 1 0 86 36" fill="none" stroke="{W}" stroke-width="9" stroke-linecap="round"/>'
     f'<line x1="44" y1="56" x2="84" y2="16" stroke="{A}" stroke-width="9" stroke-linecap="round"/>'
     f'<polyline points="58,14 86,14 86,42" fill="none" stroke="{A}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>', "lower"),
]
def wordmark(kind):
    if kind == "lower":
        return '<div class="w lo">ziman sites</div>'
    if kind == "dot":
        return '<div class="w lo">ziman<span>.</span>sites</div>'
    return '<div class="w up">ZIMAN <b>SITES</b></div>'


(OUT / "marks-4").mkdir(exist_ok=True)
tiles = []
for i, (slug, name, why, svg, wm) in enumerate(MARKS, 31):
    (OUT / "marks-4" / f"{i:02d}-{slug}.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512">{svg}</svg>\n')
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
</style></head><body><h1>Ziman Sites <span>logo concepts, round 4</span></h1>
<div class="sub">No letters at all: abstract marks in black, white and navy. Small sizes (app icon, favicon) bottom right.</div>
<div class="g">{''.join(tiles)}</div></body></html>"""
tmp = OUT / "_sheet4.html"; tmp.write_text(html)
js = OUT / "_render4.js"
js.write_text("""const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 })).newPage();
  await p.goto('file://%s'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: '%s', fullPage: true }); await b.close(); })();""" % (tmp, OUT / "logo-concepts-4.png"))
subprocess.run(["node", str(js)], check=True)
tmp.unlink(); js.unlink()
