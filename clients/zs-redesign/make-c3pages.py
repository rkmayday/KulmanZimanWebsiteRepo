# Ziman Sites, the OTHER 7 PAGES in the new /concept design (Dec 11, Ryder: "for the other 7 pages, go onto scrolltide.co and
# examine and study all 177 backgrounds (shaders) and use a new one for each page design. they should still within the navy
# black white palette"). Each page gets its own background shader (specs: c3pages/backgrounds.json, all written by us).
#   python3 clients/zs-redesign/make-c3pages.py [key ...]   -> writes src/samples/zs-c3-<key>.html
#   (no keys = every clients/zs-redesign/c3pages/<key>.html; templates whose name starts with "_" are only built when named,
#    and a no-key run deletes any leftover src/samples/zs-c3-_*.html so an example never reaches the site)
# build.py then copies each one to the site root as concept-<key>.html (zimansites.com/concept-<key>, noindex) and points the
# menus of /concept and of every concept-<key> page at the concept versions that exist.
# Template placeholders (filled from the live home, src/samples/zs-home.html, exactly like make-concepts.py does for /concept,
# so menus, prices and the footer never drift): [[LOADER]] [[NAV]] [[DRAWER]] [[SETTINGS]] [[POPUP]] [[FOOTER]], and for the
# pages that want them [[TIERS]] (the three price cards) [[GUAR]] (the guarantee line) [[REVIEWS]] (the real Whop review)
# [[LOGO_D]] (the ZS logo's SVG path). The nav, drawer (and, for Ryder, the footer) mark the page itself with aria-current.
# Run make-home.py first if the live home changed. Shared parts: assets/c3p/bg.js (the WebGL background runtime) and
# assets/c3p/c3p.css (layout); each page adds assets/c3p/<key>.css / <key>.js. Example: c3pages/_example.html.
import pathlib, re, sys

R = pathlib.Path(__file__).resolve().parents[2]
T = R / "clients/zs-redesign/c3pages"
live = (R / "src/samples/zs-home.html").read_text()

# key -> the live page's draft (src/samples/zs-<live>.html, linked as {{S:zs-<live>}})
PAGES = {"pricing": "pricing", "about": "about", "portfolio": "portfolio", "affiliates": "affiliates",
         "help": "help", "legal": "legal", "ryder": "ryder", "posts": None}   # posts: /posts, a new page (Dec 18), no old draft


def cut(a, b, keep_b=True):
    i = live.index(a)
    j = live.index(b, i)
    return live[i:j + (len(b) if keep_b else 0)]


norv = lambda s: re.sub(r'\b rv\b', '', s).replace(' rv"', '"')   # nothing fades in by the old reveal script
parts = {
    "LOADER": cut("<script>try{if(!sessionStorage", '<div class="zh-sky"', False).rstrip(),
    "NAV": cut('<header class="nav">', "</header>"),
    "DRAWER": cut('<nav class="drawer"', "</nav>"),
    "SETTINGS": cut('<div class="setp"', '<div class="stp"', False).rstrip(),
    "POPUP": cut('<div class="stp"', "<main", False).rstrip(),
    "TIERS": norv((lambda t: t[:t.rstrip().rindex("</div>")].rstrip())(cut('<div class="zh-pk ', '<a class="zs-add', False))),
    "GUAR": cut('<p class="zh-guar">', "</p>"),
    "REVIEWS": norv(cut('<div class="rv-score">', '</figure></div>')),   # every Whop review (Dec 14: Brandon Goldberg, LAMENEE, then Moshe Heller)
    "FOOTER": cut('<footer class="zf">', "</footer>"),
    "LOGO_D": re.search(r'd="([^"]+)"/></svg></div>', live).group(1),
}


def mark(html, key):
    """aria-current on this page's own link (the live home marks Home)."""
    page = PAGES.get(key)   # None for a page with no old draft (posts): nothing to mark
    link = 'href="{{S:zs-%s}}"' % page if page else None
    for part in ("NAV", "DRAWER"):
        s = parts[part].replace(" aria-current=page", "")
        if link and link in s:
            s = s.replace(link, link + " aria-current=page")
        html = html.replace("[[" + part + "]]", s)
    if link and link not in parts["NAV"]:   # not in the menu (the Ryder page): its footer link is marked instead
        html = html.replace("[[FOOTER]]", parts["FOOTER"].replace(link, link + ' aria-current="page"', 1))
    return html


args = sys.argv[1:]
keys = args or sorted(p.stem for p in T.glob("*.html") if not p.stem.startswith("_"))
if not args:
    for old in (R / "src/samples").glob("zs-c3-_*.html"):
        old.unlink(); print("removed", old.relative_to(R))
for key in keys:
    src = T / f"{key}.html"
    if not src.exists():
        sys.exit(f"no template {src.relative_to(R)}")
    out = mark(src.read_text(), key)
    if key == "ryder":   # its quote sits under "What the first client said": Moshe Heller's review only, also once Whop answers
        rv = parts["REVIEWS"]
        rv = re.sub(r'<figure class="rcard">(?:(?!</figure>).)*?Brandon Goldberg(?:(?!</figure>).)*?</figure>', '', rv, flags=re.S)
        out = out.replace("[[REVIEWS]]", rv.replace('<div class="rv-list" data-reviews>', '<div class="rv-list" data-reviews="rev_HL5sG3oCsyaejk">', 1))
    for k, v in parts.items():
        out = out.replace("[[" + k + "]]", v)
    assert "[[" not in out, re.findall(r"\[\[\w+\]\]", out)
    out = out.replace("{{S:zs-home}}", "{{S:zs-concept3}}")   # Home is the new home, /concept (build.py)
    if key in PAGES:   # a link to this same page (e.g. the footer's Refund policy on Legal) becomes a bare #id, so it glides
        out = out.replace('href="{{S:zs-%s}}#' % PAGES[key], 'href="#')
    (R / f"src/samples/zs-c3-{key}.html").write_text(out)
    print(f"wrote src/samples/zs-c3-{key}.html", len(out), "bytes")
