# Portfolio "Our clients" pictures: a fresh, sharp picture of each client's CURRENT site (Ryder, Dec 2: "update the
# screenshot for each one; for Made Construction use the M14 page").
#
#   python3 clients/make-client-shots.py              writes assets/clients/<slug>-site.webp (1600x1000), then run make-drafts.py
#
# Each site is opened from disk in a real browser at 1440x900 and drawn at 2x, then saved at 1600x1000 (sharp on retina
# screens). The in-progress clients come from their current previews (static/preview), Sports Culture from the site we
# built and handed over (clients/sports-culture), Made Construction on its M14 project page.
import json, pathlib, subprocess
from PIL import Image

R = pathlib.Path(__file__).resolve().parent
ROOT = R.parent
OUT = ROOT / "assets/clients"
TMP = R / "_shots"
JOBS = [
    dict(slug="sports-culture", root=str(R / "sports-culture"), page="/index.html", wait=4500),
    dict(slug="lamenee", root=str(ROOT / "static"), page="/preview/lamenee.html", wait=6000),
    dict(slug="made-properties", root=str(ROOT / "static"), page="/preview/madeproperties.html", wait=5000),
    dict(slug="made-construction", root=str(ROOT / "static"), page="/preview/madeconstruction.html", click='[data-go="5"]', wait=5000),   # page 5 = M14
    dict(slug="jason-cutaiar", root=str(ROOT / "static"), page="/preview/jasoncutaiar.html", wait=5000),
    dict(slug="hd", root=str(ROOT / "static"), page="/preview/hd.html", wait=6500),
    dict(slug="perfect-sleep-pad", root=str(ROOT / "static"), page="/work/perfect-sleep-pad.html", wait=6000),
]
JS = r"""
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const TYPES = { '.html': 'text/html', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml',
  '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.json': 'application/json', '.vcf': 'text/vcard' };
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  for (const j of jobs) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }); const p = await ctx.newPage();
    await p.route('http://site.test/**', r => { let f = path.join(j.root, decodeURIComponent(new URL(r.request().url()).pathname)); if (!path.extname(f)) f += '.html';
      fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f).toLowerCase()] || 'application/octet-stream' }) : r.fulfill({ status: 404, body: '' }); });
    await p.goto('http://site.test' + j.page, { waitUntil: 'load' }).catch(() => {});
    await p.addStyleTag({ content: '#zs-copy,#wsb,#zs-note,.zs-credit{display:none!important}' }).catch(() => {});
    if (j.click) { await p.waitForTimeout(1800); await p.click(j.click).catch(e => console.log('click failed', e.message)); }
    await p.waitForTimeout(j.wait);
    await p.screenshot({ path: j.out });
    await ctx.close(); console.log('shot', j.slug);
  }
  await b.close(); })();
"""
import sys
if len(sys.argv) > 1:                                         # only these clients:  python3 clients/make-client-shots.py made-construction
    JOBS = [j for j in JOBS if j["slug"] in sys.argv[1:]]
TMP.mkdir(exist_ok=True)
for j in JOBS:
    j["out"] = str(TMP / f"{j['slug']}.png")
(TMP / "jobs.json").write_text(json.dumps(JOBS)); (TMP / "shots.js").write_text(JS)
subprocess.run(["node", str(TMP / "shots.js"), str(TMP / "jobs.json")], check=True)
for j in JOBS:
    im = Image.open(j["out"]).convert("RGB").resize((1600, 1000), Image.LANCZOS)
    dst = OUT / f"{j['slug']}-site.webp"
    im.save(dst, "WEBP", quality=84, method=6)
    print(dst.name, dst.stat().st_size // 1024, "KB")
    pathlib.Path(j["out"]).unlink()
for f in ("jobs.json", "shots.js"):
    (TMP / f).unlink()
TMP.rmdir()                                                   # the full-size pictures were only needed here
