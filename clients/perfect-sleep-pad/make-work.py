"""The Portfolio copy of Perfect Sleep Pad: zimansites.com/work/perfect-sleep-pad (Ryder, Dec 23: "add the PerfectSleepPad website to the
clients list as an in progress, only show the pages we built there should be no links to his real site on the /work version").
Made from the current preview, so run make.py first:  python3 clients/perfect-sleep-pad/make.py && python3 clients/perfect-sleep-pad/make-work.py
Links to pages we have not built are taken out; the ones whose content is on our page jump to that section instead. The preview
(/preview/perfectsleeppad, what Henry sees) keeps all his links. Pictures are shared with the preview folder (saves upload room)."""
import pathlib, re, runpy, sys
H = pathlib.Path(__file__).resolve().parent; ROOT = H.parents[1]; sys.path.insert(0, str(H.parent)); sys.argv = sys.argv[:1]
from protect import protect
PILL = runpy.run_path(str(H.parent / 'make-portfolio-clients.py'), run_name='pill'); IMG = '/preview/perfectsleeppad-img/'
s = (ROOT / 'static/preview/perfectsleeppad.html').read_text(); HIS = 'https://www.perfectsleeppad.com'
def one(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)

# the menus (About, phone menu, footer): only what is on our page
L = [('Learn', [('#how', 'How the sleep pad works'), ('#therapy', 'Therapy pads for pain relief'), ('#faq', 'Questions and answers'), ('#reviews', 'Reviews'), ('#news', 'Articles')]),
     ('Shop', [('#sizes', 'Sleep pads'), ('#therapy', 'Therapy pads'), ('#parts', 'Parts and extras'), ('#contact', 'Contact')])]
NEW = ''.join(f'<div><h3>{t}</h3><ul>' + ''.join(f'<li><a href="{u}">{n}</a></li>' for u, n in x) + '</ul></div>' for t, x in L)
sys.path.insert(0, str(H)); import parts
one(parts.lists(), NEW, 3)
one('<section class="faq">', '<section class="faq" id="faq">'); one('<section class="news">', '<section class="news" id="news">')
one(f'href="{HIS}/contact/" target="_blank" rel="noopener"', 'href="#contact"')
# blog cards stay as they look, without a link; every other link to his site goes
s = re.sub(r'<li><a href="' + re.escape(HIS) + r'/20[^"]*" target="_blank" rel="noopener">(<span class="im">.*?)</a></li>', r'<li><a>\1</a></li>', s)
s = re.sub(r'<a [^>]*href="' + re.escape(HIS) + r'[^"]*"[^>]*>[^<]*</a>', '', s)
s, n = re.subn(r"var f=\$\('\.full',pk\);f\.href='[^']*'\+o\[4\]\+'/';", '', s); assert n == 1

s = re.sub(r'<meta name="robots"[^>]*>', '<meta name="robots" content="noindex, nofollow, noarchive, nosnippet">', s, count=1)
s = s.replace('/preview/perfectsleeppad"', '/work/perfect-sleep-pad"').replace('https://zimansites.com' + IMG, '\0').replace('"perfectsleeppad-img/', '"' + IMG).replace("'perfectsleeppad-img/", "'" + IMG).replace('(perfectsleeppad-img/', '(' + IMG).replace('\0', 'https://zimansites.com' + IMG)
CSS = ('.mega .wrap{grid-template-columns:repeat(2,minmax(0,300px))}footer .cols{grid-template-columns:1.7fr 1fr 1fr}.news li a{cursor:default}.news li a:hover h3{color:inherit}.news li a:hover img{transform:none}'
       '@media (max-width:1100px){footer .cols{grid-template-columns:1fr 1fr}}\n')
one('</style>\n</head>', CSS + '</style>\n</head>')
JS = '<script>document.querySelectorAll(".mega a").forEach(function(a){a.addEventListener("click",function(){var b=document.querySelector(".abt[aria-expanded=true]");b&&b.click()})})</script>\n'
j = s.rindex('</body>'); s = s[:j] + JS + PILL['PILL'] % PILL['POS']['bl'] + '\n' + s[j:]

# nothing on this copy may lead to his real site: only his film and two clips still stream from there (not links)
assert not re.search(r'href=[^>]*perfectsleeppad\.com/', s) and "f.href" not in s
left = re.findall(r'https?://(?:www\.)?perfectsleeppad\.com[^"\']*', s); assert len(left) == 3 and all(u.endswith('.mp4') for u in left), left
ids = set(re.findall(r'id="([^"]+)"', s)); miss = {h for h in re.findall(r'href="#([^"]+)"', s)} - ids; assert not miss, miss
out = ROOT / 'static/work/perfect-sleep-pad.html'; out.write_text(protect(s, visible=False)); print(out.name, out.stat().st_size)
