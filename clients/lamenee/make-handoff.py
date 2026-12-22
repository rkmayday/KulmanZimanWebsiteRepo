# LAMENEE: the folder that goes live on lamenee.com -> lamenee-site.zip (repo root)
#   lamenee-site/index.html, services.html, talent.html, about.html, work.html, careers.html, contact.html, img/...
# Same pages as /preview/lamenee*, with clean links (/services, /talent, ...) and search engines allowed.
# No credit line: the client asked for none (the pages keep <meta name="zs-credit" content="off"> out of the live copy too).
# Upload the folder to Cloudflare Pages (Direct Upload), like develophd.com. Clean URLs (/services -> services.html) are
# Cloudflare Pages' default.
# Run:  python3 clients/lamenee/make_pages.py && python3 clients/lamenee/make-handoff.py
import pathlib, re, shutil, tempfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
PV = ROOT / "static/preview"
SUB = ["services", "talent", "about", "work", "careers", "contact"]
PAGES = {"lamenee": "index.html", **{f"lamenee-{s}": f"{s}.html" for s in SUB}}

tmp = pathlib.Path(tempfile.mkdtemp()) / "lamenee-site"
shutil.copytree(PV / "lamenee-img", tmp / "img")
# the site icon (browser tab + the logo next to lamenee.com in Google): their logo, made by clients/lamenee/icon
for f in (pathlib.Path(__file__).parent / "icon").iterdir():
    shutil.copy(f, tmp / f.name)
ICON = ('<link rel="icon" href="/favicon.ico" sizes="48x48">\n<link rel="icon" href="/icon.svg" type="image/svg+xml">\n'
        '<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n')
for src, out in PAGES.items():
    h = (PV / f"{src}.html").read_text()
    robots = '<meta name="robots" content="noindex, nofollow">'
    assert h.count(robots) == 1, src
    h = h.replace(robots + "\n", "").replace(robots, "")
    h = h.replace('<meta name="zs-credit" content="off">\n', "").replace('<meta name="zs-credit" content="off">', "")
    h = h.replace("/preview/lamenee-img/", "/img/")
    for s in SUB:
        h = re.sub(r'"/preview/lamenee-' + s + r'(?=["#])', '"/' + s, h)
    h = re.sub(r'"/preview/lamenee(?=["#])', '"/', h)
    assert "/preview/" not in h, (src, re.findall(r".{40}/preview/.{40}", h)[:3])
    assert h.count("</head>") == 1, src
    # branded link preview (iMessage, WhatsApp, LinkedIn, X): page title + description + their share card
    t = re.search(r"<title>([^<]*)</title>", h).group(1); d = re.search(r'<meta name="description" content="([^"]*)"', h).group(1)
    url = "https://lamenee.com/" + ("" if out == "index.html" else out[:-5])
    og = "".join(f'<meta property="{k}" content="{v}">\n' for k, v in [("og:type", "website"), ("og:site_name", "LAMENEE"), ("og:title", t),
         ("og:description", d), ("og:url", url), ("og:image", "https://lamenee.com/share.jpg"), ("og:image:width", "1200"), ("og:image:height", "630")])
    og += f'<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:image" content="https://lamenee.com/share.jpg">\n<link rel="canonical" href="{url}">\n'
    assert "og:image" not in h and 'rel="canonical"' not in h, src
    # one address only: FormSubmit treats www.lamenee.com as a separate form that needs its own activation
    www = "<script>if(location.hostname==='www.lamenee.com')location.replace('https://lamenee.com'+location.pathname+location.search+location.hash)</script>\n"
    h = h.replace("</head>", ICON + og + www + "</head>")
    (tmp / out).write_text(h)
zp = shutil.make_archive(str(ROOT / "lamenee-site"), "zip", tmp.parent, "lamenee-site")
print("wrote", zp, f"{pathlib.Path(zp).stat().st_size / 1e6:.2f} MB")
