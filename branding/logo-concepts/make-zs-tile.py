"""The current ZS logo carved through the #24 gradient tile (Dec 3, Ryder: 'do the current ZS in the design of #24').

    python3 branding/logo-concepts/make-zs-tile.py
Writes zs-tile.svg (the mark, with the real ZS letters as a cut-out), zs-tile-1024.png (transparent) and zs-tile-sheet.png.
"""
import base64, subprocess
from pathlib import Path

OUT = Path(__file__).resolve().parent
R = OUT.parents[1]
LOGO = R / "branding" / "banners-2026" / "zs-logo-white.png"   # the real ZS, white on transparent (3776 x 2184)
URI = "data:image/png;base64," + base64.b64encode(LOGO.read_bytes()).decode()
BG = "#05070f"
# our real palette (Ryder: navy and mono, not blue and purple)
NAVY = ("#7f9cff", "#3d63e8", "#1d3a8f")   # bright enough that the cut-out letters read on dark
BLACK = ("#3a3d46", "#15171d", "#050608")
WHITE = ("#ffffff", "#e9ebf0", "#c9ccd4")
AR = 3776 / 2184
lw = 60; lh = lw / AR   # letter size inside the 100 x 100 tile


def tile(uid, g=NAVY):
    return (f'<defs><linearGradient id="t{uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{g[0]}"/><stop offset=".5" stop-color="{g[1]}"/>'
            f'<stop offset="1" stop-color="{g[2]}"/></linearGradient>'
            f'<mask id="m{uid}" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><rect width="100" height="100" fill="#fff"/>'
            f'<image href="{URI}" x="{50 - lw / 2:.2f}" y="{50 - lh / 2:.2f}" width="{lw}" height="{lh:.2f}" style="filter:brightness(0)"/></mask></defs>'
            f'<rect x="4" y="4" width="92" height="92" rx="26" fill="url(#t{uid})" mask="url(#m{uid})"/>')


svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="1024" height="1024">{tile("x")}</svg>\n'
for nm, g in (("black", BLACK), ("white", WHITE)):
    (OUT / f"zs-tile-{nm}.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="1024" height="1024">{tile(nm, g)}</svg>\n')
(OUT / "zs-tile.svg").write_text(svg)

v = 'viewBox="0 0 100 100"'
html = f"""<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700;800&family=IBM+Plex+Mono:wght@500;600&display=block"><style>
*{{margin:0;box-sizing:border-box}}
body{{width:1600px;background:#020308;padding:60px;font-family:"Inter Tight",sans-serif;color:#fff}}
.n{{font:600 14px "IBM Plex Mono";letter-spacing:.14em;text-transform:uppercase;color:#9fb4ff;margin-bottom:22px}}
.card{{border-radius:28px;padding:44px 50px;margin-bottom:28px;box-shadow:inset 0 0 0 1px rgba(140,165,255,.16)}}
.dark{{background:radial-gradient(50% 90% at 25% 50%,rgba(61,99,232,.3),rgba(61,99,232,0) 70%),{BG}}}
.light{{background:#f4f6fb;color:#0b0f1e}} .light .n{{color:#3a55d0}}
.row{{display:flex;align-items:center;gap:40px}}
.hero svg{{width:300px;height:300px;filter:drop-shadow(0 20px 50px rgba(61,99,232,.45))}}
.w{{font:700 92px "Inter Tight";letter-spacing:-.045em;white-space:nowrap}}
.lk svg{{width:120px;height:120px}} .lk .w{{font-size:58px}}
.sizes{{display:flex;align-items:flex-end;gap:34px}}
.sizes div{{text-align:center;font:600 12px "IBM Plex Mono";letter-spacing:.1em;color:#9fb4ff}}
.light .sizes div{{color:#3a55d0}}
.half{{display:grid;grid-template-columns:1fr 1fr;gap:28px}}
</style></head><body>
<div class="card dark hero"><div class="n">The current ZS, carved through the tile: navy</div><div class="row"><svg {v}>{tile("a")}</svg><div class="w">ziman sites</div></div></div>
<div class="half">
<div class="card dark lk"><div class="n">Mono on dark: white tile</div><div class="row"><svg {v}>{tile("wt", WHITE)}</svg><div class="w">ziman sites</div></div></div>
<div class="card light lk"><div class="n">Mono on light: black tile</div><div class="row"><svg {v}>{tile("k2", BLACK)}</svg><div class="w">ziman sites</div></div></div>
</div>
<div class="half">
<div class="card dark lk"><div class="n">Navy on dark</div><div class="row"><svg {v}>{tile("b")}</svg><div class="w">ziman sites</div></div></div>
<div class="card light lk"><div class="n">Navy on light</div><div class="row"><svg {v}>{tile("c")}</svg><div class="w">ziman sites</div></div></div>
</div>
<div class="half">
<div class="card dark"><div class="n">Small sizes: app icon, profile picture, favicon</div><div class="sizes">
{''.join(f'<div><svg {v} style="width:{s}px;height:{s}px">{tile("d" + str(s))}</svg><br>{s}px</div>' for s in (128, 64, 32, 16))}</div></div>
<div class="card light"><div class="n">Small sizes on light</div><div class="sizes">
{''.join(f'<div><svg {v} style="width:{s}px;height:{s}px">{tile("e" + str(s))}</svg><br>{s}px</div>' for s in (128, 64, 32, 16))}</div></div>
</div></body></html>"""
tmp = OUT / "_zst.html"; tmp.write_text(html)
(OUT / "_zst.svg.html").write_text(f'<!doctype html><html><body style="margin:0;background:transparent">{svg}</body></html>')
js = OUT / "_zst.js"
js.write_text("""const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
  let p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 })).newPage();
  await p.goto('file://%s'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  await p.screenshot({ path: '%s', fullPage: true });
  p = await (await b.newContext({ viewport: { width: 1024, height: 1024 } })).newPage();
  await p.goto('file://%s'); await p.waitForTimeout(300);
  await p.screenshot({ path: '%s', omitBackground: true }); await b.close(); })();""" % (tmp, OUT / "zs-tile-sheet.png", OUT / "_zst.svg.html", OUT / "zs-tile-1024.png"))
subprocess.run(["node", str(js)], check=True)
for f in (tmp, js, OUT / "_zst.svg.html"): f.unlink()
