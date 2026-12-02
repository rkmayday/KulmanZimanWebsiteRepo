# Ziman Sites home page v3 DRAFT (Dec 2, Ryder: "redesign the entire home page, dark, navy blue, smooth, fewer sections
# that flow, the top needs to look AWESOME, incorporate the logo").
#   python3 clients/zs-redesign/make-home.py      -> writes src/samples/zs-home.html (then build.py as usual)
# The page itself is clients/zs-redesign/home.html. The loader, menu, settings, Get started popup, price cards, reviews,
# the logo outline and the footer are copied from the live home (src/samples/zs-draft.html) so they always match it.
# The 3D (one fixed layer of blocks that carries the page) is assets/zs-home.js; the look is assets/zs-home.css.
# To make it THE home page once Ryder approves: copy src/samples/zs-home.html over src/samples/zs-draft.html with
# {{S:zs-home}} -> {{S:zs-draft}} (build.py's SWAP already puts zs-draft at /), or point SWAP['index'] at 'zs-home'
# and change every {{S:zs-draft}} link to {{S:zs-home}}.
import pathlib, re

R = pathlib.Path(__file__).resolve().parents[2]
live = (R / "src/samples/zs-draft.html").read_text()
tpl = (R / "clients/zs-redesign/home.html").read_text()


def cut(a, b, keep_b=True):
    i = live.index(a)
    j = live.index(b, i)
    return live[i:j + (len(b) if keep_b else 0)]


home = lambda s: s.replace("{{S:zs-draft}}", "{{S:zs-home}}")
BROKEN = "href=\"' + '{{S:zs-about}}' + '#contact\""
parts = {
    "LOADER": cut("<script>try{if(!sessionStorage", '<div class="zs-bg"', False).rstrip(),
    "NAV": home(cut('<header class="nav">', "</header>")),
    "DRAWER": home(cut('<nav class="drawer"', "</nav>")),
    # this page is always dark: its settings have no theme switch
    "SETTINGS": re.sub(r'<div class="set-row"><span><b>Theme</b>.*?</div></div>', "",
                       cut('<div class="setp"', '<div class="stp"', False).rstrip(), count=1, flags=re.S),
    # (the live popup's "Send us a short brief" link is broken: href="' + '{{S:zs-about}}' + '#contact"; fixed here only)
    "POPUP": cut('<div class="stp"', "<main>", False).rstrip().replace(BROKEN, 'href="{{S:zs-about}}#contact"'),
    # the price cards: class "tier" tilts toward the pointer (zs-draft-page.js), these must not move with the mouse
    "TIERS": cut('<div class="tier rv"', '<p class="guar">', False).rstrip().rstrip("</div>").rstrip()
             .replace('class="tier ', 'class="zh-pk ').replace('class="tier"', 'class="zh-pk"'),
    "GUAR": cut('<p class="guar">', "</p>").replace('class="guar"', 'class="zh-guar"'),
    "REVIEWS": cut('<div class="rv-score">', '<div class="rv-list" data-reviews>', False)
               + cut('<div class="rv-list" data-reviews>', "</figure>") + "</div>",
    "FOOTER": home(cut('<footer class="zf">', "</footer>")),
    "LOGO_D": re.search(r'<path class="ld-f" d="([^"]+)"', live).group(1),
}
out = tpl
for k, v in parts.items():
    assert "[[" + k + "]]" in out, k
    out = out.replace("[[" + k + "]]", v)
assert "[[" not in out
(R / "src/samples/zs-home.html").write_text(out)
print("wrote src/samples/zs-home.html", len(out), "bytes")
