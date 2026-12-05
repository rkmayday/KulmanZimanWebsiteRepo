# HD Development: the folder that goes live on develophd.com -> develophd-site.zip (repo root)
#   develophd-site/index.html, company.html, projects.html, contact.html, img/...
# Same pages as /preview/hd*, with clean links (/company, /projects, /contact) and search engines allowed.
# No credit line: the HD site has no footer (credit only ever goes in a footer).
# Run:  python3 clients/hd/make.py && python3 clients/hd/make-handoff.py
import pathlib, shutil, tempfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
PV = ROOT / "static/preview"
PAGES = {"hd": "index.html", "hd-company": "company.html", "hd-projects": "projects.html", "hd-contact": "contact.html"}
LINKS = [('"/preview/hd-company"', '"/company"'), ('"/preview/hd-projects"', '"/projects"'),
         ('"/preview/hd-contact"', '"/contact"'), ('"/preview/hd"', '"/"'), ('/preview/hd-img/', '/img/')]

tmp = pathlib.Path(tempfile.mkdtemp()) / "develophd-site"
(tmp / "img").mkdir(parents=True)
for f in (PV / "hd-img").iterdir():
    shutil.copy(f, tmp / "img" / f.name)
for src, out in PAGES.items():
    h = (PV / f"{src}.html").read_text()
    robots = '<meta name="robots" content="noindex, nofollow, noarchive, nosnippet">\n'
    assert h.count(robots) == 1
    h = h.replace(robots, "")
    wipe = r"!/^\/preview\/hd/.test(u.pathname)"   # the page-to-page wipe only runs for links to our own pages
    assert h.count(wipe) == 1
    h = h.replace(wipe, r"!/^\/(company|projects|contact)?(\.html)?$/.test(u.pathname)")
    for a, b in LINKS:
        h = h.replace(a, b)
    assert "/preview/" not in h, (src, "still links to /preview/")
    (tmp / out).write_text(h)
zp = shutil.make_archive(str(ROOT / "develophd-site"), "zip", tmp.parent, "develophd-site")
print("wrote", zp)
