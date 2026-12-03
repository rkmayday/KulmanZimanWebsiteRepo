"""10 more logo concepts, round 5 (Dec 3, Ryder loved round 4: 'that was a GREAT round, make 10 more'). Abstract marks only,
black, white and the site's navy.

    python3 branding/logo-concepts/make-logos-5.py
Writes marks-5/NN-name.svg and logo-concepts-5.png.
"""
import subprocess
from pathlib import Path

OUT = Path(__file__).resolve().parent
W, A, BG = "#ffffff", "#5d84ff", "#05070f"
N1, N2, N3, G = "#7f9cff", "#3d63e8", "#1d3a8f", "#9aa1b2"


def lg(i, *stops, x2=1, y2=1):
    s = "".join(f'<stop offset="{k / (len(stops) - 1):.2f}" stop-color="{c}"/>' for k, c in enumerate(stops))
    return f'<linearGradient id="{i}" x1="0" y1="0" x2="{x2}" y2="{y2}">{s}</linearGradient>'


def cube(x, y, s, top=W, left=N2, right=N3):   # isometric cube, top corner at (x, y)
    h = s * .58
    return (f'<polygon points="{x},{y} {x + s},{y + h} {x},{y + 2 * h} {x - s},{y + h}" fill="{top}"/>'
            f'<polygon points="{x - s},{y + h} {x},{y + 2 * h} {x},{y + 2 * h + s * 1.1} {x - s},{y + h + s * 1.1}" fill="{left}"/>'
            f'<polygon points="{x + s},{y + h} {x},{y + 2 * h} {x},{y + 2 * h + s * 1.1} {x + s},{y + h + s * 1.1}" fill="{right}"/>')


MARKS = [
    ("portal", "Portal", "Rounded squares getting smaller into a navy core: step inside your new site.",
     "".join(f'<rect x="{8 + i * 8}" y="{8 + i * 8}" width="{84 - i * 16}" height="{84 - i * 16}" rx="{24 - i * 4}" fill="none" stroke="{W}" stroke-width="4" opacity="{1 - i * .22:.2f}"/>' for i in range(4))
     + f'<rect x="40" y="40" width="20" height="20" rx="6" fill="{A}"/>', "lower"),
    ("star", "North star", "A four-point star in white and navy facets: the one guiding light.",
     f'<polygon points="50,6 58,42 50,50" fill="{W}"/><polygon points="50,6 42,42 50,50" fill="{N1}"/>'
     f'<polygon points="94,50 58,58 50,50" fill="{N2}"/><polygon points="94,50 58,42 50,50" fill="{W}"/>'
     f'<polygon points="50,94 42,58 50,50" fill="{N3}"/><polygon points="50,94 58,58 50,50" fill="{N2}"/>'
     f'<polygon points="6,50 42,42 50,50" fill="{N1}"/><polygon points="6,50 42,58 50,50" fill="{N3}"/>', "dot"),
    ("page", "Folded page", "A page with its corner folded over in navy: a fresh page for your business.",
     f'<path d="M18 8 H62 L84 30 V86 A6 6 0 0 1 78 92 H18 A6 6 0 0 1 12 86 V14 A6 6 0 0 1 18 8Z" fill="{W}"/>'
     f'<path d="M62 8 V24 A6 6 0 0 0 68 30 H84Z" fill="{A}"/>'
     f'<rect x="24" y="44" width="40" height="6" rx="3" fill="{N3}" opacity=".35"/><rect x="24" y="58" width="48" height="6" rx="3" fill="{N3}" opacity=".35"/>'
     f'<rect x="24" y="72" width="28" height="6" rx="3" fill="{A}"/>', "lower"),
    ("rise", "Rise", "Three bars climbing, the tallest one navy: your business growing.",
     f'<rect x="12" y="56" width="20" height="34" rx="6" fill="{W}" opacity=".45"/><rect x="40" y="36" width="20" height="54" rx="6" fill="{W}"/>'
     f'<rect x="68" y="12" width="20" height="78" rx="6" fill="{A}"/>', "caps"),
    ("wave", "Wave", "Two waves crossing, white and navy: smooth motion, like our sites.",
     f'<path d="M6 58 C22 30 38 30 50 50 S78 70 94 42" fill="none" stroke="{A}" stroke-width="11" stroke-linecap="round"/>'
     f'<path d="M6 42 C22 70 38 70 50 50 S78 30 94 58" fill="none" stroke="{W}" stroke-width="11" stroke-linecap="round"/>', "dot"),
    ("arch", "Gateway", "An arch with a navy keystone: the doorway into your business online.",
     f'<path d="M14 92 V50 A36 36 0 0 1 86 50 V92 H68 V52 A18 18 0 0 0 32 52 V92Z" fill="{W}"/>'
     f'<path d="M42 14.6 A36 36 0 0 1 58 14.6 L55 33 A18 18 0 0 0 45 33Z" fill="{A}" stroke="{BG}" stroke-width="2"/>', "lower"),
    ("venn", "Overlap", "Two circles overlapping, you and us, with the navy part where we meet.",
     f'<defs><clipPath id="v7"><circle cx="36" cy="50" r="28"/></clipPath></defs>'
     f'<circle cx="36" cy="50" r="28" fill="none" stroke="{W}" stroke-width="5"/><circle cx="64" cy="50" r="28" fill="none" stroke="{W}" stroke-width="5"/>'
     f'<circle cx="64" cy="50" r="28" fill="{A}" clip-path="url(#v7)"/>', "caps"),
    ("steps", "Steps", "Three blocks stacked like stairs: we take you up one step at a time.",
     cube(26, 52, 16, W, N2, N3) + cube(50, 38, 16, W, N2, N3) + cube(74, 24, 16, A, N2, N3), "lower"),
    ("pinwheel", "Pinwheel", "Four quarter-circles spinning around a center: always moving, always fresh.",
     f'<path d="M50 50 V8 A42 42 0 0 1 92 50Z" fill="{W}" transform="rotate(0 50 50) translate(2 -2)"/>'
     f'<path d="M50 50 H92 A42 42 0 0 1 50 92Z" fill="{A}" transform="translate(2 2)"/>'
     f'<path d="M50 50 V92 A42 42 0 0 1 8 50Z" fill="{W}" opacity=".5" transform="translate(-2 2)"/>'
     f'<path d="M50 50 H8 A42 42 0 0 1 50 8Z" fill="{N3}" transform="translate(-2 -2)"/>', "dot"),
    ("pulse", "Pulse", "A navy dot with rings going out: your business is live and people notice.",
     "".join(f'<circle cx="50" cy="50" r="{14 + i * 11}" fill="none" stroke="{W}" stroke-width="{5 - i}" opacity="{.9 - i * .25:.2f}"/>' for i in range(4))
     + f'<circle cx="50" cy="50" r="11" fill="{A}"/>', "caps"),
]
def wordmark(kind):
    if kind == "lower":
        return '<div class="w lo">ziman sites</div>'
    if kind == "dot":
        return '<div class="w lo">ziman<span>.</span>sites</div>'
    return '<div class="w up">ZIMAN <b>SITES</b></div>'


(OUT / "marks-5").mkdir(exist_ok=True)
tiles = []
for i, (slug, name, why, svg, wm) in enumerate(MARKS, 41):
    (OUT / "marks-5" / f"{i:02d}-{slug}.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512">{svg}</svg>\n')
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
</style></head><body><h1>Ziman Sites <span>logo concepts, round 5</span></h1>
<div class="sub">No letters at all: abstract marks in black, white and navy. Small sizes (app icon, favicon) bottom right.</div>
<div class="g">{''.join(tiles)}</div></body></html>"""
tmp = OUT / "_sheet5.html"; tmp.write_text(html)
js = OUT / "_render5.js"
js.write_text("""const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 })).newPage();
  await p.goto('file://%s'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: '%s', fullPage: true }); await b.close(); })();""" % (tmp, OUT / "logo-concepts-5.png"))
subprocess.run(["node", str(js)], check=True)
tmp.unlink(); js.unlink()
