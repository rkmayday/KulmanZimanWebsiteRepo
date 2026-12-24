"""The Portfolio copy of Perfect Sleep Pad: zimansites.com/work/perfect-sleep-pad and its pages. Same pages as Henry's preview, but nothing leads
to his real site: a link to a page we did not build says so instead (Ryder, Dec 24: "it should say Page not built by Ziman Sites").
Order: make.py, make-pages.py, make-work.py. Pictures, styles and scripts are shared with the preview folder (saves upload room)."""
import pathlib, re, runpy, sys
H = pathlib.Path(__file__).resolve().parent; ROOT = H.parents[1]; sys.path.insert(0, str(H.parent)); sys.argv = sys.argv[:1]
from protect import protect
PILL = runpy.run_path(str(H.parent / 'make-portfolio-clients.py'), run_name='pill'); IMG = '/preview/perfectsleeppad-img/'
SRC = sorted((ROOT / 'static/preview').glob('perfectsleeppad*.html')); assert len(SRC) > 5 and 'data-pages' in SRC[0].read_text() + SRC[-1].read_text() + (ROOT / 'static/preview/perfectsleeppad.html').read_text(), 'run make.py and make-pages.py first'
NB = '''<style>.nbt{position:fixed;left:50%;bottom:calc(28px + env(safe-area-inset-bottom,0px));z-index:9999;max-width:calc(100vw - 32px);padding:15px 24px;border-radius:99px;background:#0f1a26;color:#fff;font-size:16px;line-height:1.3;text-align:center;white-space:nowrap;outline:1px solid #45525f;outline-offset:-1px;opacity:0;transform:translate(-50%,14px);pointer-events:none;transition:opacity .3s,transform .3s}.nbt.on{opacity:1;transform:translate(-50%,0)}
@media (max-width:820px){.nbt{bottom:calc(84px + env(safe-area-inset-bottom,0px))}}@media (prefers-reduced-motion:reduce){.nbt{transform:translate(-50%,0);transition:opacity .3s}}</style>
<div class="nbt" role="status"></div>
<script>(function(){var t=document.querySelector('.nbt'),h=0;document.addEventListener('click',function(e){if(!e.target.closest)return;var c=e.target.closest('a[data-oc]');if(c){e.preventDefault();var b=document.querySelector('.bar .bagb,.bar .cart');b&&setTimeout(function(){b.click()},0);return}var a=e.target.closest('a[data-nb]');if(!a)return;e.preventDefault();t.textContent='Page not built by Ziman Sites';t.classList.add('on');clearTimeout(h);h=setTimeout(function(){t.classList.remove('on')},2600)})})()</script>
'''
HIS = r'https?://(?:www\.)?perfectsleeppad\.com'
for f in SRC:
    s = f.read_text(); name = f.stem.replace('perfectsleeppad', 'perfect-sleep-pad')
    s = re.sub(r'href="' + HIS + r'/cart/"(?: target="_blank")?(?: rel="noopener")?', 'href="#cart" data-oc', s)   # the cart is built: open it
    s = re.sub(r'href="' + HIS + r'[^"]*"(?: target="_blank")?(?: rel="noopener")?', 'href="#not-built" data-nb', s)
    s = re.sub(r'<meta name="robots"[^>]*>', '<meta name="robots" content="noindex, nofollow, noarchive, nosnippet">', s, count=1)
    s = s.replace('https://zimansites.com' + IMG, '\0').replace('/preview/perfectsleeppad', '/work/perfect-sleep-pad')
    s = re.sub(r'(["\'(])perfectsleeppad-img/', r'\1' + IMG, s).replace('\0', 'https://zimansites.com' + IMG)
    s = re.sub(r'(href=[\'"])perfectsleeppad(?=[-"#])', r'\1perfect-sleep-pad', s).replace("f.href='perfectsleeppad-'", "f.href='perfect-sleep-pad-'")
    j = s.rindex('</body>'); s = s[:j] + NB + PILL['PILL'] % PILL['POS']['bl'] + '\n' + s[j:]
    # only his film and clips still stream from his site: no link leads there
    left = re.findall(HIS + r'[^"\'\s<]*', s); assert all(u.endswith('.mp4') for u in left), (name, left[:4]); assert 'perfectsleeppad-' not in s.replace(IMG, ''), name
    for u in re.findall(r'href="(perfect-sleep-pad[\w-]*)', s): assert (ROOT / 'static/preview' / (u.replace('perfect-sleep-pad', 'perfectsleeppad') + '.html')).exists(), (name, u)
    ids = set(re.findall(r'id="([^"]+)"', s)) | {'not-built', 'cart'}; miss = {h for h in re.findall(r'href="#([^"]+)"', s)} - ids; assert not miss, (name, miss)
    out = ROOT / f'static/work/{name}.html'; out.write_text(protect(s, visible=False)); print(out.name, out.stat().st_size)
