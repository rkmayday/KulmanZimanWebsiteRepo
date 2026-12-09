# Portfolio "Our clients": gets the next clients READY without showing them.
#
# NOTE (Dec 2, v476): the Portfolio now shows each client's picture from clients/make-client-shots.py (<slug>-site.webp, the
# CURRENT site, sharp) and logo from clients/make-client-logos.py (<slug>-logo.svg, or a sharp .webp). In-progress clients
# link to their current preview (/preview/<page>), not to the frozen copy. The .jpg pictures this script makes are not used.
#
#   python3 clients/make-portfolio-clients.py                 builds every client's frozen copy + logo into clients/portfolio-ready/
#   python3 clients/make-portfolio-clients.py publish hd      (when that deal is complete: paid and handed over) copies that client's
#                                                             files into the site and lists it; then run make-drafts.py and build.py
#
# Nothing in clients/portfolio-ready/ is part of the website: build.py never reads it. A client only appears on the
# Portfolio page (and its copy at /work/<slug>) once it is published here. The list itself is clients/portfolio-clients.json
# ("listed": true/false), which clients/zs-redesign/make-drafts.py reads.
#
# Each copy follows the rules in CLAUDE.md: frozen as built, photos resized to the size they show at and compressed,
# only the best few photos per project, forms switched off (nothing is ever sent from a copy), kept out of search,
# under 0.5 MB per client. The Ziman Sites credit is added by build.py (clients/credit.py) where a site has a footer.
import io, json, pathlib, re, shutil, subprocess, sys
from PIL import Image
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent)); from credit import add_credit

R = pathlib.Path(__file__).resolve().parent
ROOT = R.parent
PREVIEW = ROOT / "static/preview"
READY = R / "portfolio-ready"
LIST = R / "portfolio-clients.json"

# slug, name, the pages of the preview (first one is the address /work/<slug>), image folders, what the box says
# the order they will be listed in, after Sports Culture (Ryder, Dec 1): LAMENEE, Made Properties, Made Construction, Jason Cutaiar; HD Development last
CLIENTS = [
    dict(slug="hd", name="HD Development", pages=["hd", "hd-company", "hd-projects", "hd-contact"], img=["hd-img"],
         domain="develophd.com", url="https://develophd.com", about="Real estate development in New Jersey", pill="bl"),
    dict(slug="lamenee", name="Lamenee", pages=["lamenee", "lamenee-services", "lamenee-talent", "lamenee-about", "lamenee-work", "lamenee-careers", "lamenee-contact"],
         img=["lamenee-img"], domain="lamenee.com", url="", about="Social media content, production and talent agency", pill="bl"),
    dict(slug="made-properties", name="Made Properties", pages=["madeproperties"], img=["madeproperties-img"],
         domain="Real estate investments", url="", about="Real estate investments", pill="tr"),
    dict(slug="made-construction", name="Made Construction", pages=["madeconstruction"], img=["madeconstruction-img"],
         domain="Real estate development", url="", about="Real estate development", pill="tr", keep_photos=1, quality=34, width=840),
    dict(slug="jason-cutaiar", name="Jason Cutaiar", pages=["jasoncutaiar"], img=["jasoncutaiar-img"],
         domain="Entrepreneur", url="", about="Entrepreneur, real estate, investments", pill="tr"),
]

# a small label in a corner (never a bar: these sites have their own menus) and the form switch
PILL = ('<a id="zs-copy" href="/portfolio#clients" style="position:fixed;z-index:2147483000;%s;display:inline-flex;gap:8px;align-items:center;'
        'padding:8px 12px;border-radius:99px;background:rgba(10,10,12,.78);color:#fff;font:500 11.5px/1 system-ui,-apple-system,sans-serif;letter-spacing:.01em;'
        'text-decoration:none;box-shadow:0 0 0 1px rgba(255,255,255,.16),0 10px 30px -10px rgba(0,0,0,.6);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)">'
        '<span style="opacity:.7">Portfolio copy by Ziman Sites</span><span>← Back</span></a>')
POS = {"bl": "left:max(12px,env(safe-area-inset-left));bottom:calc(12px + env(safe-area-inset-bottom,0px))",
       "tr": "right:max(12px,env(safe-area-inset-right));top:calc(12px + env(safe-area-inset-top,0px))"}
# forms: nothing leaves a portfolio copy. Any send is answered locally, and a note says so.
FORMS_OFF = ("<script>(function(){var f=window.fetch;function note(){var t=document.getElementById('zs-note');if(!t){t=document.createElement('div');t.id='zs-note';"
             "t.setAttribute('role','status');t.style.cssText='position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:2147483001;padding:12px 16px;border-radius:12px;"
             "background:#0a0a0c;color:#fff;font:600 13px/1.3 system-ui,sans-serif;box-shadow:0 0 0 1px rgba(255,255,255,.2),0 20px 50px -10px rgba(0,0,0,.7);max-width:86vw;text-align:center';"
             "document.body.appendChild(t)}t.textContent='This is a portfolio copy by Ziman Sites: the form is switched off, nothing was sent.';t.style.display='block';"
             "clearTimeout(t._h);t._h=setTimeout(function(){t.style.display='none'},6000)}"
             "window.fetch=function(u){if(/formsubmit|form-off/i.test(String(u&&u.url||u))){note();return Promise.resolve(new Response('{\"success\":\"false\"}',{status:200,headers:{'Content-Type':'application/json'}}))}"
             "return f.apply(this,arguments)};if(navigator.sendBeacon){var b=navigator.sendBeacon.bind(navigator);navigator.sendBeacon=function(u){if(/formsubmit|form-off/i.test(String(u))){note();return true}return b.apply(null,arguments)}}})();</script>")


def shrink(src, dst, width, quality):
    """one picture, resized to the width it shows at and compressed (never enlarged)"""
    im = Image.open(src)
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    if dst.suffix == ".png":
        im.save(dst, optimize=True)
    else:
        im.convert("RGB").save(dst, "WEBP", quality=quality, method=6)


def build_copy(c):
    out = READY / "work"; out.mkdir(parents=True, exist_ok=True)
    pages = c["pages"]; names = {p: (c["slug"] if i == 0 else c["slug"] + p[len(pages[0]):]) for i, p in enumerate(pages)}
    imgmap = {d: c["slug"] + "-img" for d in c["img"]}
    total = 0
    for p in pages:
        s = (PREVIEW / f"{p}.html").read_text()
        for old in sorted(names, key=len, reverse=True):                       # links between the pages of the site
            s = re.sub(r'(["\'(])/preview/' + re.escape(old) + r'(?=["\'#?)])', lambda m: m.group(1) + "/work/" + names[old], s)
        for old, new in imgmap.items():
            s = s.replace("/preview/" + old + "/", "/work/" + new + "/").replace(old + "/", new + "/")
        assert "/preview/" not in s, (p, re.findall(r'.{30}/preview/.{30}', s)[:2])
        s = re.sub(r'<meta name="robots"[^>]*>', '<meta name="robots" content="noindex, nofollow, noarchive, nosnippet">', s, count=1)
        assert 'noindex, nofollow, noarchive' in s, p
        s = s.replace("https://formsubmit.co/ajax/", "/work/form-off/").replace("https://formsubmit.co/", "/work/form-off/")
        if c.get("keep_photos"):                                               # only the best few photos per project
            k = c["keep_photos"]; s, n = re.subn(r"photos: \[[\d, ]+\]\.map", "photos: [" + ", ".join(str(i + 1) for i in range(k)) + "].map", s); assert n >= 1
        i = s.index("<body"); i = s.index(">", i) + 1
        s = s[:i] + "\n" + FORMS_OFF + s[i:]
        j = s.rindex("</body>"); s = s[:j] + (PILL % POS[c["pill"]]) + "\n" + s[j:]
        s = add_credit(s)                                                      # the credit rule (and the old "Draft by" label goes)
        if 'class="zs-credit"' not in s and 'name="zs-credit"' not in s:       # no footer, so no credit: say so, or build.py would add one on its own pass
            s = s.replace('<meta name="robots"', '<meta name="zs-credit" content="off">\n<meta name="robots"', 1)
        (out / f"{names[p]}.html").write_text(s); total += len(s.encode())
    for old, new in imgmap.items():
        dst = out / new
        if dst.exists(): shutil.rmtree(dst)
        dst.mkdir()
        used = "".join((out / f"{n}.html").read_text() for n in names.values())
        for f in sorted((PREVIEW / old).iterdir()):
            if f.is_dir():                                   # a sub-folder (e.g. lamenee-img/reels): keep the pictures the pages use
                (dst / f.name).mkdir(exist_ok=True)
                for g in sorted(f.iterdir()):
                    if not (g.is_file() and g.name in used): continue
                    if g.suffix in (".webp", ".jpg", ".png"): shrink(g, dst / f.name / g.name, c.get("width", 900), c.get("quality", 56))
                    else: shutil.copy(g, dst / f.name / g.name)
                    total += (dst / f.name / g.name).stat().st_size
                continue
            keep = f.name in used or (c.get("keep_photos") and re.match(r"cover-", f.name))
            if c.get("keep_photos") and re.match(r"m\d+-\d+\.webp", f.name):
                keep = int(re.search(r"-(\d+)\.webp", f.name).group(1)) <= c["keep_photos"]
            if not keep: continue
            if f.suffix in (".webp", ".jpg", ".png") and f.name not in ("texture.webp",):
                shrink(f, dst / f.name, 1400 if "site-plan" in f.name else c.get("width", 900), 58 if "site-plan" in f.name else c.get("quality", 56))
            else:
                shutil.copy(f, dst / f.name)
            total += (dst / f.name).stat().st_size
    return total


def white_logo(png_bytes, dst, ink=(255, 255, 255)):
    """any logo -> white on clear, centered on the 500x512 tile the client boxes use"""
    im = Image.open(io.BytesIO(png_bytes)).convert("RGBA"); a = im.getchannel("A"); box = a.getbbox(); im = im.crop(box); a = a.crop(box)
    k = min(430 / im.width, 250 / im.height); w, h = max(1, round(im.width * k)), max(1, round(im.height * k))
    a = a.resize((w, h), Image.LANCZOS); tile = Image.new("RGBA", (500, 512), (255, 255, 255, 0))
    tile.paste(im.resize((w, h), Image.LANCZOS) if ink is None else Image.new("RGBA", (w, h), ink + (255,)), ((500 - w) // 2, (512 - h) // 2), a)
    dst.parent.mkdir(parents=True, exist_ok=True); tile.save(dst, "WEBP", quality=92, method=6)
    # the clients list logo: cropped tight and kept sharp (up to 900 px wide, so thin outlines stay crisp on retina screens)
    a2 = im.getchannel("A"); k2 = min(1.0, 900 / a2.width); a2 = a2.resize((max(1, round(a2.width * k2)), max(1, round(a2.height * k2))), Image.LANCZOS)
    hi = Image.new("RGBA", a2.size, (255, 255, 255, 0)); hi.paste(im.resize(a2.size, Image.LANCZOS) if ink is None else Image.new("RGBA", a2.size, ink + (255,)), (0, 0), a2)
    hi.save(dst.with_name(dst.stem + "-logo.webp"), "WEBP", quality=90, method=6)


def trim_logo(tile_path):
    """the same logo cropped tight (no empty margin), for the clients list: <slug>-logo.webp"""
    im = Image.open(tile_path).convert("RGBA"); im = im.crop(im.getchannel("A").getbbox())
    im.save(tile_path.with_name(tile_path.stem + "-logo.webp"), "WEBP", quality=92, method=6)


def shots(jobs):
    """a 1200x750 picture of each client's site copy (the top of its first page), read straight from disk"""
    js = r"""
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const TYPES = { '.html': 'text/html', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
(async () => { const b = await chromium.launch(); const jobs = JSON.parse(process.argv[2]);
  for (const j of jobs) { const p = await (await b.newContext({ viewport: { width: 1200, height: 750 }, deviceScaleFactor: 1, reducedMotion: j.reduce ? 'reduce' : 'no-preference' })).newPage();
    await p.route('http://copy.test/**', r => { let f = path.join(j.root, decodeURIComponent(new URL(r.request().url()).pathname)); if (!path.extname(f)) f += '.html';
      fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }) : r.fulfill({ status: 404, body: '' }); });
    await p.goto('http://copy.test/work/' + j.slug + '.html'); await p.addStyleTag({ content: '#zs-copy,#wsb,#zs-note{display:none!important}:root{--bh:0px!important}' });
    await p.waitForTimeout(j.wait || 4500); await p.screenshot({ path: j.out, type: 'jpeg', quality: 82 }); }
  await b.close(); })();
"""
    script = READY / "_shots.js"; READY.mkdir(parents=True, exist_ok=True); script.write_text(js)
    subprocess.run(["node", str(script), json.dumps(jobs)], check=True); script.unlink()


def logos():
    """each client's own logo, taken from the site we built for them (a browser draws the vector ones)"""
    js = r"""
const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const jobs = JSON.parse(process.argv[2]); const out = {};
  for (const j of jobs) { const p = await (await b.newContext({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 2 })).newPage();
    await p.setContent('<body style="margin:0;background:transparent"><div id="x" style="display:inline-block;padding:20px">' + j.html + '</div>');
    await p.addStyleTag({ content: j.css || '' }); if (j.js) await p.evaluate(j.js); await p.waitForTimeout(300);
    out[j.slug] = (await p.locator('#x').screenshot({ omitBackground: true })).toString('base64'); }
  fs.writeFileSync(process.argv[3], JSON.stringify(out)); await b.close(); })();
"""
    def svg_of(page):
        s = (PREVIEW / f"{page}.html").read_text(); m = re.search(r"<h1[^>]*>\s*(<svg.*?</svg>)", s, re.S); assert m, page; return m.group(1)
    # Jason's logos exactly as his sites draw them: 34-unit strokes, hollowed by the page's own masks, every open end closed
    ink = ("svg{width:1200px;height:auto;overflow:visible} svg *{animation:none!important} .shine,.edge{display:none}"
           " .neg path,.solid path{fill:none;stroke:#4e4e51;stroke-width:34;stroke-linejoin:miter;stroke-linecap:butt}"
           " .neg.sm path{stroke:#8a8a8e} .cut path{fill:none;stroke:#151517;stroke-linejoin:miter;stroke-linecap:butt}")
    trim = ("document.querySelectorAll('[data-trim]').forEach(g=>{const t=+g.dataset.trim;g.querySelectorAll('path').forEach(q=>{"
            "if(/z\\s*$/i.test(q.getAttribute('d')))return;const L=q.getTotalLength(),f=Math.min(.45,t/L);"
            "q.style.strokeDasharray=`0 ${f} ${1-2*f} ${f}`;q.style.strokeDashoffset=0})})")
    jobs = [dict(slug="made-construction", html=svg_of("madeconstruction"), css=ink, js=trim), dict(slug="made-properties", html=svg_of("madeproperties"), css=ink, js=trim),
            dict(slug="jason-cutaiar", html=svg_of("jasoncutaiar"), css=ink, js=trim),
            dict(slug="lamenee", html=(PREVIEW / "lamenee-img/wordmark.svg").read_text(), css="svg{width:1200px;height:auto}")]
    tmp = READY / "_logos.json"; script = READY / "_logos.js"; READY.mkdir(parents=True, exist_ok=True); script.write_text(js)
    subprocess.run(["node", str(script), json.dumps(jobs), str(tmp)], check=True)
    import base64
    data = json.loads(tmp.read_text()); tmp.unlink(); script.unlink()
    # Jason's logos keep their own colors (dark grey outline, near-black insides, as on his sites); the others are white
    GREY = {"made-construction", "made-properties", "jason-cutaiar"}
    for slug, b64 in data.items(): white_logo(base64.b64decode(b64), READY / "logos" / f"{slug}.webp", None if slug in GREY else (255, 255, 255))
    white_logo((PREVIEW / "hd-img/logo.png").read_bytes(), READY / "logos" / "hd.webp")
    (READY / "shots").mkdir(exist_ok=True)
    shots([dict(slug=c["slug"], root=str(READY), out=str(READY / "shots" / f"{c['slug']}.jpg")) for c in CLIENTS])
    # Sports Culture is already listed: its trimmed logo and picture go straight into the site
    trim_logo(ROOT / "assets/clients/sports-culture.webp")
    shots([dict(slug="sports-culture", root=str(ROOT / "static"), out=str(ROOT / "assets/clients/sports-culture.jpg"))])


def load_list():
    return json.loads(LIST.read_text()) if LIST.exists() else {"clients": []}


def save_list(keep_listed=True):
    cur = {c["slug"]: c for c in load_list()["clients"]}
    rows = [dict(slug="sports-culture", name="Sports Culture", domain="sportsculturehq.com", url="https://sportsculturehq.com", work="/work/sports-culture", about="Sports media and culture brand", listed=True, mono=False, progress=False)]
    for c in CLIENTS:
        rows.append(dict(slug=c["slug"], name=c["name"], domain=c["domain"], url=c["url"], work="/work/" + c["slug"], preview="/preview/" + c["pages"][0], about=c["about"],
                         listed=bool(cur.get(c["slug"], {}).get("listed")) if keep_listed else False, mono=True,
                         progress=cur.get(c["slug"], {}).get("progress", True)))   # progress: built, not live at their own address yet (shows "In progress")   # mono: a one-color logo (turns black in white mode)
    LIST.write_text(json.dumps({"clients": rows}, indent=2) + "\n")


def publish(slugs):
    data = load_list(); known = {c["slug"]: c for c in data["clients"]}
    for s in slugs:
        assert s in known and s != "sports-culture", f"unknown client: {s}"
        src = READY / "work"; dst = ROOT / "static/work"; dst.mkdir(parents=True, exist_ok=True)
        for f in sorted(src.glob(f"{s}*.html")):
            if f.stem == s or f.stem.startswith(s + "-"): shutil.copy(f, dst / f.name)
        if (src / f"{s}-img").exists():
            if (dst / f"{s}-img").exists(): shutil.rmtree(dst / f"{s}-img")
            shutil.copytree(src / f"{s}-img", dst / f"{s}-img")
        for f in (READY / "logos" / f"{s}.webp", READY / "logos" / f"{s}-logo.webp", READY / "shots" / f"{s}.jpg"): shutil.copy(f, ROOT / "assets/clients" / f.name)
        known[s]["listed"] = True; print("published", s)
    LIST.write_text(json.dumps(data, indent=2) + "\n")
    print("now run: python3 clients/zs-redesign/make-drafts.py && python3 build.py --theme mono")


if __name__ == "__main__":
    if len(sys.argv) > 2 and sys.argv[1] == "publish":
        publish(sys.argv[2:])
    else:
        for c in CLIENTS:
            size = build_copy(c)
            print(f"{c['name']:18} ready: {len(c['pages'])} page(s), {size / 1e6:.2f} MB" + ("   OVER 0.5 MB" if size > 500_000 else ""))
        logos(); save_list()
        print("logos:", ", ".join(sorted(p.name for p in (READY / "logos").iterdir())))
        print("listed on the site now:", ", ".join(c["name"] for c in load_list()["clients"] if c["listed"]))
