# Ziman Sites NEW HOME at zimansites.com/update2 (Dec 10, Ryder: "we are going to make a new home page and before we make it
# real put it as /update2 ... high quality images like the demos that make it come to life ... FUTURISTIC IT/TECH COMPANY
# FEELING ... SUPER MOBILE FRIENDLY (mobile version shouldnt have all the crazy shit thats on desktop)").
#   python3 clients/zs-redesign/make-update2.py   -> writes src/samples/zs-update2.html (build.py copies it to /update2, noindex)
# The page is clients/zs-redesign/update2.html; its look is assets/zs-update2.css, its motion assets/zs-update2.js, its
# pictures assets/u2/ (fresh 2x shots of our demos + real photos, see clients/zs-redesign/update2/SPEC.md).
# Menu, settings, Get-started popup, price cards, guarantee, reviews and footer are copied from the live home
# (src/samples/zs-home.html), so the words and prices never drift from the live site. Run make-home.py first.
import pathlib, re

R = pathlib.Path(__file__).resolve().parents[2]
live = (R / "src/samples/zs-home.html").read_text()
tpl = (R / "clients/zs-redesign/update2.html").read_text()


def cut(a, b, keep_b=True):
    i = live.index(a)
    j = live.index(b, i)
    return live[i:j + (len(b) if keep_b else 0)]


norv = lambda s: re.sub(r'\b rv\b', '', s).replace(' rv"', '"')   # nothing fades in on this page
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
out = tpl
for k, v in parts.items():
    if "[[" + k + "]]" in out:
        out = out.replace("[[" + k + "]]", v)
assert "[[" not in out, re.findall(r"\[\[\w+\]\]", out)
out = out.replace("{{S:zs-home}}", "{{S:zs-update2}}").replace('aria-current=page>Home', '>Home')
(R / "src/samples/zs-update2.html").write_text(out)
print("wrote src/samples/zs-update2.html", len(out), "bytes")
