"""The Horizon mark (#35, Dec 3, Ryder: 'change every logo on the site to horizon and the zs on the front page').

    python3 branding/horizon/make-horizon.py

Writes:
  assets/horizon.svg              the colored mark (nav, footer, cards)
  static/favicon.svg, favicon-*.png, favicon.ico, apple-touch-icon.png, logo-512.png
  branding/horizon/horizon-d.txt   the mark as ONE path in the old 600 x 335 logo box (loader + home 3D blocks)
and swaps the old ZS path for the Horizon path in src/samples/zs-draft.html and clients/zs-redesign/make-drafts.py
(make-home.py copies it from zs-draft.html into the new home, where zs-home.js builds its blocks from it).
"""
import re, subprocess
from pathlib import Path

OUT = Path(__file__).resolve().parent
R = OUT.parents[1]
W, A, N1, BG = "#ffffff", "#5d84ff", "#7f9cff", "#05070f"

# the mark in its own 100 x 100 box: half sun (centre 50,62, r 32) over three bars
SUN = (50, 62, 32)
BARS = [(10 + i * 6, 68 + i * 8, 80 - i * 12, 4, (1, .7, .4)[i]) for i in range(3)]   # x, y, w, h, opacity


def mark_svg(uid="h", size=None):
    s = f' width="{size}" height="{size}"' if size else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 26 84 66"{s}><defs><linearGradient id="{uid}g" x1="0" y1="0" x2="0" y2="1">'
            f'<stop offset="0" stop-color="{W}"/><stop offset="1" stop-color="{N1}"/></linearGradient></defs>'
            f'<path d="M18 62 A32 32 0 0 1 82 62 Z" fill="url(#{uid}g)"/>'
            + "".join(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="2" fill="{A}" opacity="{o}"/>' for x, y, w, h, o in BARS)
            + "</svg>")


def icon_svg(size=None):
    """Square app/tab icon: the mark centred on a dark navy tile."""
    s = f' width="{size}" height="{size}"' if size else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"{s}><defs><linearGradient id="ig" x1="0" y1="0" x2="0" y2="1">'
            f'<stop offset="0" stop-color="{W}"/><stop offset="1" stop-color="{N1}"/></linearGradient>'
            f'<radialGradient id="ib" cx=".5" cy=".62" r=".7"><stop offset="0" stop-color="#14245e"/><stop offset="1" stop-color="{BG}"/></radialGradient></defs>'
            f'<rect width="100" height="100" rx="22" fill="url(#ib)"/>'
            f'<g transform="translate(50 52) scale(.95) translate(-50 -59)"><path d="M18 62 A32 32 0 0 1 82 62 Z" fill="url(#ig)"/>'
            + "".join(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="2" fill="{A}" opacity="{o}"/>' for x, y, w, h, o in BARS)
            + "</g></svg>")


def big_d():
    """The whole mark as one path in the old logo's 600 x 335 box (centred), for the loader and the home 3D blocks."""
    k, ox = 5.4, 30
    oy = 167.5 - 59 * k
    f = lambda v: f"{v:.1f}".rstrip("0").rstrip(".")
    P = lambda x, y: f"{f(ox + x * k)},{f(oy + y * k)}"
    cx, cy, r = SUN
    d = f"M{P(cx - r, cy)} A{f(r * k)},{f(r * k)} 0 0 1 {P(cx + r, cy)} Z"
    for x, y, w, h, _ in BARS:
        rr = f(h / 2 * k)
        d += (f" M{P(x + h / 2, y)} L{P(x + w - h / 2, y)} A{rr},{rr} 0 0 1 {P(x + w - h / 2, y + h)}"
              f" L{P(x + h / 2, y + h)} A{rr},{rr} 0 0 1 {P(x + h / 2, y)} Z")
    return d


D = big_d()
(OUT / "horizon-d.txt").write_text(D + "\n")
(R / "assets/horizon.svg").write_text(mark_svg() + "\n")
(OUT / "horizon-icon.svg").write_text(icon_svg(1024) + "\n")
(R / "static/favicon.svg").write_text(icon_svg() + "\n")

# swap the ZS path (the loader's fill and outline) for the Horizon path
OLD = re.compile(r'(<path class="ld-[fo]"(?: pathLength="1")? d=")[^"]+(")')
for p in (R / "src/samples/zs-draft.html", R / "clients/zs-redesign/make-drafts.py"):
    t = p.read_text()
    n = len(OLD.findall(t))
    p.write_text(OLD.sub(lambda m: m.group(1) + D + m.group(2), t))
    print(p.relative_to(R), n, "paths swapped")

# PNG icons, rendered in Chromium
html = OUT / "_icon.html"
html.write_text(f'<!doctype html><html><body style="margin:0;background:transparent">{icon_svg(1024)}</body></html>')
js = OUT / "_icon.js"
js.write_text("""const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 1024, height: 1024 } })).newPage();
  await p.goto('file://%s'); await p.waitForTimeout(200);
  await p.screenshot({ path: '%s', omitBackground: true }); await b.close(); })();""" % (html, OUT / "horizon-icon-1024.png"))
subprocess.run(["node", str(js)], check=True)
html.unlink(); js.unlink()

from PIL import Image
big = Image.open(OUT / "horizon-icon-1024.png").convert("RGBA")
for name, s in (("favicon-48.png", 48), ("favicon-96.png", 96), ("favicon-192.png", 192), ("favicon-512.png", 512), ("logo-512.png", 512)):
    big.resize((s, s), Image.LANCZOS).save(R / "static" / name, optimize=True)
# apple-touch-icon: no transparency (iOS fills it black anyway), full bleed
tile = Image.new("RGBA", (1024, 1024), BG); tile.alpha_composite(big)
tile.convert("RGB").resize((180, 180), Image.LANCZOS).save(R / "static/apple-touch-icon.png", optimize=True)
big.save(R / "static/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
print("icons written")
