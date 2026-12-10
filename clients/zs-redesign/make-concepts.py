# Ziman Sites NEW HOME, three designs side by side at zimansites.com/concept1, /concept2, /concept3 (Dec 10, Ryder: "we are
# going to make a new home page ... high quality images like the demos that make it come to life ... FUTURISTIC IT/TECH
# COMPANY FEELING ... SUPER MOBILE FRIENDLY (mobile version shouldnt have all the crazy shit thats on desktop)", then
# "instead of /update2 for each concept it should be /concept1, /concept2, and /concept3").
#   python3 clients/zs-redesign/make-concepts.py [1 2 3]   -> writes src/samples/zs-conceptN.html (build.py copies each to /conceptN, noindex)
# Concept N's page is clients/zs-redesign/conceptN.html; its look is assets/zs-cN.css, its motion assets/zs-cN.js, its own
# pictures assets/cN/, shared demo shots assets/u2/demos/. The design: clients/zs-redesign/update2/concepts/ (A = 1, B = 2, C = 3).
# Menu, settings, Get-started popup, price cards, guarantee, reviews and footer are copied from the live home
# (src/samples/zs-home.html), so the words and prices never drift from the live site. Run make-home.py first.
import pathlib, re, sys

R = pathlib.Path(__file__).resolve().parents[2]
live = (R / "src/samples/zs-home.html").read_text()


def cut(a, b, keep_b=True):
    i = live.index(a)
    j = live.index(b, i)
    return live[i:j + (len(b) if keep_b else 0)]


norv = lambda s: re.sub(r'\b rv\b', '', s).replace(' rv"', '"')   # nothing fades in on these pages
parts = {
    "LOADER": cut("<script>try{if(!sessionStorage", '<div class="zh-sky"', False).rstrip(),
    "NAV": cut('<header class="nav">', "</header>"),
    "DRAWER": cut('<nav class="drawer"', "</nav>"),
    "SETTINGS": cut('<div class="setp"', '<div class="stp"', False).rstrip(),
    "POPUP": cut('<div class="stp"', "<main", False).rstrip(),
    "TIERS": norv((lambda t: t[:t.rstrip().rindex("</div>")].rstrip())(cut('<div class="zh-pk ', '<a class="zs-add', False))),
    "GUAR": cut('<p class="zh-guar">', "</p>"),
    "REVIEWS": norv(cut('<div class="rv-score">', '</figure>') + "</div>"),
    "FOOTER": cut('<footer class="zf">', "</footer>"),
    "LOGO_D": re.search(r'd="([^"]+)"/></svg></div>', live).group(1),
}
nums = [int(a) for a in sys.argv[1:]] or [n for n in (1, 2, 3) if (R / f"clients/zs-redesign/concept{n}.html").exists()]
for n in nums:
    out = (R / f"clients/zs-redesign/concept{n}.html").read_text()
    for k, v in parts.items():
        if "[[" + k + "]]" in out:
            out = out.replace("[[" + k + "]]", v)
    assert "[[" not in out, re.findall(r"\[\[\w+\]\]", out)
    out = out.replace("{{S:zs-home}}", "{{S:zs-concept%d}}" % n)
    (R / f"src/samples/zs-concept{n}.html").write_text(out)
    print(f"wrote src/samples/zs-concept{n}.html", len(out), "bytes")
