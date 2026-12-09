# Ziman Sites home REDESIGN at zimansites.com/update (Dec 9, Ryder: "redo the overall design of the main site, a new
# version under /update, the theme should match our browser banners and the ZS logo in the pill; no info changed;
# as good as the demos, real high quality images").
#   python3 clients/zs-redesign/make-update.py   -> writes src/samples/zs-update.html (build.py copies it to /update)
# The page is clients/zs-redesign/update.html; look assets/zs-update.css, motion assets/zs-update.js,
# pictures assets/zu/ (fresh 1.5x screenshots of the demos). Menu, settings, popup, price cards, reviews and footer
# are copied from the live home (src/samples/zs-home.html) so the words never drift from the live site.
import pathlib, re

R = pathlib.Path(__file__).resolve().parents[2]
live = (R / "src/samples/zs-home.html").read_text()
tpl = (R / "clients/zs-redesign/update.html").read_text()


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
    assert "[[" + k + "]]" in out, k
    out = out.replace("[[" + k + "]]", v)
assert "[[" not in out
out = out.replace("{{S:zs-home}}", "{{S:zs-update}}")
(R / "src/samples/zs-update.html").write_text(out)
print("wrote src/samples/zs-update.html", len(out), "bytes")
