"""Ziman Sites wallpapers, round 2 (Dec 3). Ryder didn't like the flat clean set either: these are richer (glass, silk,
3D clay, fluted glass, chrome, grain) but still no 2020 glow, stars or neon grid.

    python3 branding/wallpapers-clean/make-round2.py          full quality (4x)
    python3 branding/wallpapers-clean/make-round2.py quick    1x previews in the scratchpad
"""
import base64, json, subprocess, sys
from pathlib import Path

R = Path(__file__).resolve().parents[2]
OUT = Path(__file__).resolve().parent / "round2"
QUICK = "quick" in sys.argv
MAX = "max" in sys.argv          # 10x: MacBook 15120 x 9820, iPhone 4300 x 9320, into round2/max
ONLY = sys.argv[sys.argv.index("only") + 1] if "only" in sys.argv else ""
if MAX: OUT = OUT / "max"
if QUICK: OUT = Path("/tmp/claude-0/-home-user-kulmanzimanwebsiterepo/3cf23caf-4fde-56be-ba08-1a16a5c1ba0f/scratchpad/r2")
OUT.mkdir(parents=True, exist_ok=True)
LOGO = "data:image/png;base64," + base64.b64encode((Path(__file__).resolve().parent / "zs-logo-white-hi.png").read_bytes()).decode()
FONTS = R / "assets" / "fonts"
AR = 3776 / 2184

GRAIN = ("url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E"
         "%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1 0'/%3E"
         "%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")")

CSS = """
*{margin:0;box-sizing:border-box}
html,body{width:WPX;height:HPX;overflow:hidden;position:relative}
.grain{position:absolute;inset:0;background:GRAIN;background-size:300px 300px;mix-blend-mode:overlay;pointer-events:none}
.z{position:absolute;-webkit-mask:url(LOGO) center/contain no-repeat;mask:url(LOGO) center/contain no-repeat}
.blob{position:absolute;border-radius:50%}
.t{position:absolute;white-space:nowrap;font-family:"IBM Plex Mono",monospace;font-weight:500;text-transform:uppercase;letter-spacing:.14em}
"""



SURF_JS = """
<canvas id="cv" style="position:absolute;inset:0;width:100%;height:100%"></canvas>
<script>
(() => { const MODE = '%MODE%', cv = document.getElementById('cv'), d = devicePixelRatio, W = cv.width = innerWidth * d, H = cv.height = innerHeight * d;
  const g = cv.getContext('2d'), im = g.createImageData(W, H), px = im.data, S = Math.max(W, H);
  // a smooth surface: long diagonal folds, warped so they curve like cloth
  const hgt = (x, y) => { x /= S; y /= S;
    const u = x * .8 + y * .6 + .09 * Math.sin(y * 7.3 + 1.2) + .05 * Math.sin(x * 11.1);
    const v = -x * .6 + y * .8 + .07 * Math.sin(x * 5.7 + 2);
    return .5 * Math.sin(u * 9.5) + .28 * Math.sin(u * 17 + v * 6 + 1.7) + .16 * Math.sin(v * 13 - u * 4 + .4) + .08 * Math.sin(u * 31 + v * 9); };
  const e = S * .0012, L = [-.5, -.62, .6], ll = Math.hypot(...L); L[0] /= ll; L[1] /= ll; L[2] /= ll;
  const Hh = [L[0], L[1], L[2] + 1], hl = Math.hypot(...Hh); Hh[0] /= hl; Hh[1] /= hl; Hh[2] /= hl;
  const amp = MODE === 'silk' ? 7 : 7.5;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const dx = (hgt(x + e, y) - hgt(x - e, y)) * amp, dy = (hgt(x, y + e) - hgt(x, y - e)) * amp;
    let nx = -dx, ny = -dy, nz = 1; const nl = Math.hypot(nx, ny, nz); nx /= nl; ny /= nl; nz /= nl;
    const dif = Math.max(0, nx * L[0] + ny * L[1] + nz * L[2]), sp = Math.max(0, nx * Hh[0] + ny * Hh[1] + nz * Hh[2]);
    let r, gg, b;
    if (MODE === 'silk') { const k = Math.pow(dif, 1.6), s1 = Math.pow(sp, 38) * .85 + Math.pow(sp, 8) * .18;
      r = 2 + 30 * k + 200 * s1; gg = 4 + 46 * k + 212 * s1; b = 12 + 96 * k + 240 * s1; }
    else { // chrome: the surface mirrors a studio of soft white light strips on black
      const ref = ny * .9 + nx * .45, band = .5 + .5 * Math.sin(ref * 7 + 1.1), strip = Math.pow(band, 5);
      const v = 6 + 235 * strip + 60 * Math.pow(sp, 60); r = v * .97; gg = v * .98; b = v * 1.02; }
    const i = (y * W + x) * 4, n = (Math.random() - .5) * 3; px[i] = r + n; px[i + 1] = gg + n; px[i + 2] = b + n; px[i + 3] = 255; }
  g.putImageData(im, 0, 0); document.body.dataset.done = '1'; })();
</script>"""


def box(height, cx, cy):
    w = height * AR
    return f'width:{w:.1f}px;height:{height:.1f}px;left:{cx - w / 2:.1f}px;top:{cy - height / 2:.1f}px'


def z(height, cx, cy, bg, extra=''):
    return f'<div class="z" style="{box(height, cx, cy)};background:{bg};{extra}"></div>'


def grain(op):
    return f'<div class="grain" style="opacity:{op}"></div>'


def blobs(w, h, items, blur):
    S = max(w, h); blur = blur * S / w
    return '<div style="position:absolute;inset:0;filter:blur({:.0f}px)">'.format(blur) + ''.join(
        f'<div class="blob" style="left:{x * w - r * S:.0f}px;top:{y * h - r * S:.0f}px;width:{2 * r * S:.0f}px;height:{2 * r * S:.0f}px;background:{c}"></div>'
        for x, y, r, c in items) + '</div>'


def place(w, h, ph, size_ph, size_mac, y_ph=.6, y_mac=.5):
    return (w * size_ph if ph else w * size_mac), (h * y_ph if ph else h * y_mac)


# 1. Liquid glass: a clear glass ZS over soft color, bending the light behind it (the 2026 iPhone look)
def d1_glass(w, h, ph):
    col = blobs(w, h, [(.25, .3, .32, '#1d3a8a'), (.8, .25, .3, '#f2efe8'), (.65, .8, .36, '#3e63dd'), (.15, .85, .3, '#0b1020'), (.5, .5, .18, '#ff7a45')], w * .09)
    zh, cy = place(w, h, ph, .26, .13)
    e = max(1.2, w * .0011)
    glass = (f'<div style="position:absolute;inset:0;filter:drop-shadow({-e:.1f}px {-e:.1f}px 0 rgba(255,255,255,.9)) drop-shadow({e:.1f}px {e:.1f}px 0 rgba(10,14,30,.45)) drop-shadow(0 {w*.01:.0f}px {w*.02:.0f}px rgba(0,0,0,.35))">'
             + z(zh, w / 2, cy, 'linear-gradient(140deg,rgba(255,255,255,.62),rgba(255,255,255,.14) 40%,rgba(255,255,255,.04) 60%,rgba(255,255,255,.34))')
             + '</div>')
    rim = z(zh, w / 2, cy, 'transparent', f'-webkit-mask:none;mask:none;background:none')  # placeholder (keeps layout simple)
    return f'<div style="position:absolute;inset:0;background:#10131c"></div>' + col + glass + grain(.18)


# 2. Fluted glass: color seen through ribbed glass, the ZS behind it broken into strips
def d2_fluted(w, h, ph):
    zh, cy = place(w, h, ph, .5, .26)
    scene = ('<div style="position:absolute;inset:0;background:linear-gradient(160deg,#0a0d18,#14244f 55%,#e9e4da)"></div>'
             + blobs(w, h, [(.7, .35, .22, '#ff6a3d'), (.3, .7, .3, '#3e63dd')], w * .07) + z(zh, w / 2, cy, '#f4f1ea'))
    rib = w * (.05 if ph else .022)
    flutes = (f'<div style="position:absolute;inset:0;backdrop-filter:blur({w*.006:.0f}px);-webkit-backdrop-filter:blur({w*.006:.0f}px);'
              f'background:repeating-linear-gradient(90deg,rgba(255,255,255,.10) 0,rgba(255,255,255,0) {rib*.35:.1f}px,rgba(0,0,0,.18) {rib*.92:.1f}px,rgba(255,255,255,.22) {rib:.1f}px)"></div>')
    return scene + flutes + grain(.2)


# 3. Silk: dark navy satin folds catching a cool light, a small white ZS on it
def d3_silk(w, h, ph):
    zh, cy = place(w, h, ph, .1, .045, .62, .5)
    return SURF_JS.replace('%MODE%', 'silk') + z(zh, w / 2, cy, '#f4f2ee') + grain(.12)


# 4. Clay: a thick 3D ZS, matte white like a clay render, standing on white with a soft shadow
def d4_clay(w, h, ph):
    zh, cy = place(w, h, ph, .34, .17, .6, .5)
    depth = int(zh * .14) * 4   # quarter-pixel steps, so the side walls are smooth at 4x
    layers = ''.join(z(zh, w / 2, cy, f'hsl(220 8% {74 + k / depth * 6:.1f}%)', f'transform:translate({k * .1375:.4f}px,{k * .2:.4f}px)') for k in range(depth, 0, -1))
    top = z(zh, w / 2, cy, 'linear-gradient(150deg,#ffffff,#eceef2 60%,#dfe2e8)')
    shadow = f'<div style="position:absolute;left:{w/2 - zh*AR*.5:.0f}px;top:{cy + zh*.42:.0f}px;width:{zh*AR:.0f}px;height:{zh*.22:.0f}px;border-radius:50%;background:rgba(30,40,70,.28);filter:blur({zh*.09:.0f}px)"></div>'
    return ('<div style="position:absolute;inset:0;background:radial-gradient(80% 60% at 50% 35%,#ffffff,#e9ebef 70%,#dcdfe5)"></div>'
            + shadow + layers + top + grain(.12))


# 5. Aura: big soft grainy color, warm orange into navy, a small black ZS (no stars, no glow, just color)
def d5_aura(w, h, ph):
    col = blobs(w, h, [(.2, .15, .45, '#0b1020'), (.85, .2, .35, '#1d3a8a'), (.55, .7, .38, '#ff7a45'), (.1, .9, .3, '#f2c9a0'), (.95, .95, .3, '#3e63dd')], w * .12)
    zh, cy = place(w, h, ph, .1, .045, .62, .5)
    return '<div style="position:absolute;inset:0;background:#1a1d2b"></div>' + col + z(zh, w / 2, cy, '#0a0b10') + grain(.55)


# 6. Chrome: liquid metal reflecting soft studio light, the ZS cut into it in black
def d6_chrome(w, h, ph):
    zh, cy = place(w, h, ph, .3, .15)
    cut = (f'<div style="position:absolute;inset:0;filter:drop-shadow(0 {-w*.0012:.1f}px 0 rgba(255,255,255,.8)) drop-shadow(0 {w*.004:.0f}px {w*.006:.0f}px rgba(0,0,0,.6))">'
           + z(zh, w / 2, cy, '#070708') + '</div>')
    return SURF_JS.replace('%MODE%', 'chrome') + cut + grain(.1)


DESIGNS = [("1-glass", d1_glass), ("2-fluted", d2_fluted), ("3-silk", d3_silk), ("4-clay", d4_clay), ("5-aura", d5_aura), ("6-chrome", d6_chrome)]
SC = 1 if QUICK else 10 if MAX else 4
DEVICES = [("iphone", 430, 932, SC, True), ("macbook", 1512, 982, SC, False)]

tmp = OUT / "_html"; tmp.mkdir(exist_ok=True)
jobs = []
for name, fn in DESIGNS:
    if ONLY and ONLY not in name: continue
    for dev, w, h, s, ph in DEVICES:
        css = CSS.replace("WPX", f"{w}px").replace("HPX", f"{h}px").replace("LOGO", LOGO).replace("GRAIN", GRAIN)
        html = f'<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://{FONTS}/fonts.css"><style>{css}</style></head><body>{fn(w, h, ph)}</body></html>'
        f = tmp / f"{name}-{dev}.html"; f.write_text(html)
        jobs.append({"html": str(f), "png": str(OUT / f"ziman-sites-{name}-{dev}.png"), "w": w, "h": h, "s": s})
(tmp / "render.js").write_text("""const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const jobs = %s;
  for (const j of jobs) { const p = await (await b.newContext({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: j.s })).newPage();
    await p.goto('file://' + j.html); await p.evaluate(() => document.fonts.ready); if (j.html.match(/silk|chrome/)) await p.waitForFunction(() => document.body.dataset.done, null, { timeout: 600000 }); await p.waitForTimeout(400);
    await p.screenshot({ path: j.png, timeout: 300000 }); console.log('wrote', j.png.split('/').pop()); }
  await b.close(); })();""" % json.dumps(jobs))
subprocess.run(["node", str(tmp / "render.js")], check=True)
