"""The North Star mark (#42, Dec 3, Ryder: 'change it to the north star', after trying the Horizon on the site).

    python3 branding/north-star/make-north-star.py

Writes:
  assets/north-star.svg            the colored mark (nav, footer, cards)
  static/favicon.svg, favicon-*.png, favicon.ico, apple-touch-icon.png, logo-512.png
  branding/north-star/north-star-d.txt   the star as ONE path in the old 600 x 335 logo box (loader + home 3D blocks)
and swaps the loader's logo path for the star in src/samples/zs-draft.html and clients/zs-redesign/make-drafts.py
(make-home.py copies it into the new home, where zs-home.js builds its blocks from it and colors each facet).
"""
import re, subprocess
from pathlib import Path

OUT = Path(__file__).resolve().parent
R = OUT.parents[1]
W, A, BG = "#ffffff", "#5d84ff", "#05070f"
N1, N2, N3 = "#7f9cff", "#3d63e8", "#1d3a8f"

# eight facets: (points, color), in the mark's 100 x 100 box
FACETS = [("50,6 58,42 50,50", W), ("50,6 42,42 50,50", N1), ("94,50 58,58 50,50", N2), ("94,50 58,42 50,50", W),
          ("50,94 42,58 50,50", N3), ("50,94 58,58 50,50", N2), ("6,50 42,42 50,50", N1), ("6,50 42,58 50,50", N3)]
STAR = [(50, 6), (58, 42), (94, 50), (58, 58), (50, 94), (42, 58), (6, 50), (42, 42)]
facets = "".join(f'<polygon points="{p}" fill="{c}"/>' for p, c in FACETS)


def mark_svg():
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="5 5 90 90">{facets}</svg>'


def icon_svg(size=None):
    s = f' width="{size}" height="{size}"' if size else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"{s}><defs>'
            f'<radialGradient id="ib" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#1a2c70"/><stop offset="1" stop-color="{BG}"/></radialGradient></defs>'
            f'<rect width="100" height="100" rx="22" fill="url(#ib)"/><g transform="translate(50 50) scale(.86) translate(-50 -50)">{facets}</g></svg>')


K = 3.6   # mark units -> the 600 x 335 box (star 317 px tall, centred)
D = "M" + " L".join(f"{300 + (x - 50) * K:.1f},{167.5 + (y - 50) * K:.1f}" for x, y in STAR) + " Z"

(OUT / "north-star-d.txt").write_text(D + "\n")
(R / "assets/north-star.svg").write_text(mark_svg() + "\n")
(OUT / "north-star-icon.svg").write_text(icon_svg(1024) + "\n")
(R / "static/favicon.svg").write_text(icon_svg() + "\n")

OLD = re.compile(r'(<path class="ld-[fo]"(?: pathLength="1")? d=")[^"]+(")')
GRAD = re.compile(r'<linearGradient id="ldg".*?</linearGradient>')
NEWG = ('<linearGradient id="ldg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#7f9cff"/>'
        '<stop offset="1" stop-color="#3d63e8"/></linearGradient>')
for p in (R / "src/samples/zs-draft.html", R / "clients/zs-redesign/make-drafts.py"):
    t = p.read_text()
    n = len(OLD.findall(t))
    t = GRAD.sub(NEWG, OLD.sub(lambda m: m.group(1) + D + m.group(2), t))
    p.write_text(t)
    print(p.relative_to(R), n, "paths swapped")

html = OUT / "_icon.html"
html.write_text(f'<!doctype html><html><body style="margin:0;background:transparent">{icon_svg(1024)}</body></html>')
js = OUT / "_icon.js"
js.write_text("""const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 1024, height: 1024 } })).newPage();
  await p.goto('file://%s'); await p.waitForTimeout(200);
  await p.screenshot({ path: '%s', omitBackground: true }); await b.close(); })();""" % (html, OUT / "north-star-icon-1024.png"))
subprocess.run(["node", str(js)], check=True)
html.unlink(); js.unlink()

from PIL import Image
big = Image.open(OUT / "north-star-icon-1024.png").convert("RGBA")
for name, s in (("favicon-48.png", 48), ("favicon-96.png", 96), ("favicon-192.png", 192), ("favicon-512.png", 512), ("logo-512.png", 512)):
    big.resize((s, s), Image.LANCZOS).save(R / "static" / name, optimize=True)
tile = Image.new("RGBA", (1024, 1024), BG); tile.alpha_composite(big)
tile.convert("RGB").resize((180, 180), Image.LANCZOS).save(R / "static/apple-touch-icon.png", optimize=True)
big.save(R / "static/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
print("icons written")
