"""The other pages of Henry's preview (Ryder, Dec 24: "didn't we agree to do more pages"): /preview/perfectsleeppad-<page>.
Takes the finished pages from the local test store running the theme (http://localhost:8099, STORE=...), swaps the store cart for the preview's
own (kept in the browser, nothing is really sold), and points the home preview's menu at them. Order: make.py, make-pages.py, make-work.py."""
import hashlib, html, io, json, os, pathlib, re, shutil, sys, urllib.request
H = pathlib.Path(__file__).resolve().parent; ROOT = H.parents[1]; OUT = ROOT / 'static/preview'; IMG = OUT / 'perfectsleeppad-img'; T = H / 'theme/assets'
B = os.environ.get('STORE', 'http://localhost:8099'); HIS = 'https://www.perfectsleeppad.com'; UP = pathlib.Path(os.environ.get('UPLOADS', '/nope')); P = 'perfectsleeppad'
sys.path.insert(0, str(H)); import parts
from PIL import Image
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15'
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': UA}), timeout=30).read().decode()
base = (OUT / f'{P}.html').read_text(); assert 'data-pages' not in base, 'run make.py first'
ART = '/2026/08/21/how-to-stop-night-sweats-9-solutions-that-actually-work/'
SIZES = ['single', 'twin', 'xl', 'dbl', 'queen', 'king']; SLUG = dict(xl='twin-xl', dbl='double')
MAP = {'/': P, '/sleeping-pads/': f'{P}-sleep-pads', '/how-it-works-benefits-of-the-perfect-sleep-pad-vs-chili-technology/': f'{P}-how-it-works', '/cooling-pad-heating-pad-the-perfect-sleep-pad/': f'{P}-reviews',
       '/contact/': f'{P}-contact', '/the-perfect-sleep-pad-news/': f'{P}-articles', ART: f'{P}-article', **{parts.G[k][4]: f'{P}-{SLUG.get(k, k)}' for k in SIZES}}
TITLE = {'sleep-pads': 'Sleep pads, every size', 'how-it-works': 'How it works', 'reviews': 'Reviews', 'contact': 'Contact', 'articles': 'Articles', 'article': 'How to stop night sweats'}

# shared files: WooCommerce's own layout, our styles, the preview's cart and prices, and the theme's inner-page script
store = get(B + '/perfect-sleep-pad-queen/'); ids = {str(g['id']): k for k, g in json.loads(re.search(r'PSP ?= ?(\{.*?\});?\s*(?://|</script>)', store, re.S).group(1))['goods'].items()}
woo = ''.join(get(html.unescape(u)) for u in re.findall(r"id='woocommerce-(?:layout|general)-css' href='([^']+)'", store)); woo = re.sub(r'@font-face\s*\{[^}]*\}|@charset[^;]+;|@import[^;]+;', '', woo); woo = re.sub(r'url\((?!["\']?data:)[^)]*\)', 'none', woo)
css = woo + '\n' + (T / 'site.css').read_text().replace('img/', '') + '\n' + (T / 'inner.css').read_text().replace('img/', '')
js = (H / 'site.js').read_text().replace('__GOODS__', parts.GOODS).replace("'.cart'", "'.bagb'")
def one(a, b):
    global js
    assert js.count(a) == 1, (js.count(a), a); js = js.replace(a, b)
one("x[1]=Math.min(99,x[1]+1);else cart.push([id,1]);", "x[1]=Math.min(99,x[1]+qn(b));else cart.push([id,qn(b)]);")
end = (T / 'src/end.js').read_text(); i = end.index('/* product page'); end = end[i:]
PRE = """
function qn(b){var f=b.closest('form.cart'),i=f&&$('input.qty',f);return i?Math.min(99,Math.max(1,+i.value||1)):1}
"""
LOC = """
/* preview only: nothing is really sent or sold, and the tabs work without the store */
$$('main form').forEach(function(f){if(f.classList.contains('mail')||f.closest('.mail'))return;f.addEventListener('submit',function(e){e.preventDefault();if(f.classList.contains('cart'))return;var p=$('.pvn',f);if(!p){p=D.createElement('p');p.className='pvn';p.setAttribute('role','status');f.appendChild(p)}p.textContent='This is a preview, so nothing was sent. On the finished site this goes to you.'})});
$$('.wc-tabs-wrapper').forEach(function(w){var L=$$('.wc-tabs li',w),P=$$('.wc-tab',w);function go(n){L.forEach(function(l,i){l.classList.toggle('active',i===n);$('a',l).setAttribute('aria-selected',i===n);P[i].hidden=i!==n;P[i].style.display=i===n?'block':'none'})}L.forEach(function(l,i){$('a',l).addEventListener('click',function(e){e.preventDefault();go(i)})});go(0)});
"""
i = js.rindex('})();'); js = js[:i].replace("'use strict';", "'use strict';" + PRE, 1) + end + LOC + js[i:]
one("f.href='https://www.perfectsleeppad.com/'+o[4]+'/'", "f.href='perfectsleeppad-'+o[4].replace('perfect-sleep-pad-','')")
css += '\n.pvn{grid-column:1/-1;margin:14px 0 0;font-size:16px}\n'
(IMG / 'pages.css').write_text(css); (IMG / 'pages.js').write_text(js); V = hashlib.md5((css + js).encode()).hexdigest()[:8]

def pic(m):
    n = re.sub(r'-\d+x\d+(?=\.\w+$)', '', m.group(0).rsplit('/', 1)[1])
    if not (IMG / n).exists():
        s = next((d / n for d in (T / 'img', UP) if (d / n).exists()), None); assert s, ('no picture', m.group(0)); shutil.copy(s, IMG / n); print('  + picture', n)
    return f'{P}-img/{n}'
def art(w):   # one of his article photos: the biggest copy, at most 1200 wide
    b = re.sub(r'-\d+x\d+(?=\.\w+$)', '', w); n = 'art-' + hashlib.md5(b.encode()).hexdigest()[:8] + '.webp'
    if (IMG / n).exists(): return n
    for u in (b, w):
        try: d = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': UA}), timeout=30).read(); break
        except urllib.error.HTTPError: d = None
    im = Image.open(io.BytesIO(d)).convert('RGB'); im.thumbnail((1200, 1200), Image.LANCZOS); im.save(IMG / n, quality=88, method=6); print('  + article photo', n, im.size, (IMG / n).stat().st_size); return n
def links(s):
    def f(m):
        path, frag = m.group(1) or '/', m.group(2) or ''; path = html.unescape(path).split('?')[0]
        return f'href="{MAP[path]}{frag}"' if path in MAP else f'href="{HIS}{path}{frag}" target="_blank" rel="noopener"'
    s = re.sub(r'href="' + re.escape(B) + r'(/[^"#]*)?(#[^"]*)?"(?: target="_blank"(?: rel="noopener")?)?', f, s)
    return s
AMT = re.compile(r'<span class="mny">[^<]*</span>|<span class="woocommerce-Price-amount amount">.*?</bdi></span>|(?<=payments of )\$[\d,.]+', re.S)
num = lambda t: float(re.sub(r'[^\d.]', '', html.unescape(re.sub(r'<[^>]+>', '', t)).replace('$', '')))
def money(s, page):   # both of his prices (parts.py, from his live site) for every amount; the test store's CAD is made up, so it is never used
    def f(m):
        x = num(m.group(0)); four = s[:m.start()].endswith('payments of ')
        if four: assert x * 4 == parts.G[page][1]; y = parts.G[page][2] / 4
        else:
            c = [k for k in parts.G if parts.G[k][1] == x]; assert c, (page, x)
            if len({parts.G[k][2] for k in c}) > 1:
                n = re.search(r'data-id="([\w-]+)"', s[m.end():]).group(1); assert n in c, (page, x, n); c = [n]
            y = parts.G[c[0]][2]
        g = lambda v: f'${v:,.{2 if v % 1 else 0}f}'
        return f'<span class="mny" data-usd="{x:g}" data-cad="{y:g}">{g(x)}</span>'
    return AMT.sub(f, s)
def tab(k):   # his own description of this size, from his live page, plain tags only
    s = get(HIS + parts.G[k][4]); s = re.sub(r'<(script|style)\b.*?</\1>', '', s, flags=re.S); i = s.index('id="tab-description"'); s = s[s.index('>', i) + 1:]
    s = s[:re.search(r'id="tab-(?:additional|reviews)|class="related|<section', s).start()]; o = []
    for t, x in re.findall(r'<(h[1-6]|p|li)\b[^>]*>(.*?)</\1>', s, re.S):
        x = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', x))).strip()
        x = re.sub(r'^[^\w“"(]+', '', x)
        if len(x) < 2 or (not o and x == 'Description') or 'EEAT' in x: continue   # EEAT: a note to himself left in the text, on the audit list
        x = html.escape(x, quote=False); o.append(f'<li>{x}</li>' if t == 'li' else f'<h{2 if t in ("h1", "h2") else 3}>{x}</h{2 if t in ("h1", "h2") else 3}>' if t[0] == 'h' else f'<p>{x}</p>')
    s = re.sub(r'((?:<li>.*?</li>)+)', r'<ul>\1</ul>', ''.join(o)); assert len(s) > 400, (k, len(s)); return s
foot = base[base.index('<div class="wa">'):base.index('<script>\n(function')]; foot = foot.replace('class="cart"', 'class="bagb"'); head0 = base[:base.index('<style>')]
CUR = parts.CUR
for path, name in MAP.items():
    if path == '/': continue
    key = name[len(P) + 1:]; u = get(B + path + '?wmc-currency=USD')
    a = u.index('<a class="skip"'); z = u.index('</footer>') + 9; s = u[a:z]
    s = re.sub(r'\s(?:srcset|sizes|data-srcset|data-sizes|data-src(?=="http[^"]*perfectsleeppad))=("[^"]*"|\'[^\']*\')', '', s); s = re.sub(r'<script\b.*?</script>', '', s, flags=re.S); s = s.replace(html.escape(B), B)
    s = re.sub(r'<noscript>.*?</noscript>', '', s, flags=re.S)   # his site's lazy loading, undone
    s = re.sub(r'<img\b[^>]*\sdata-lazy-src="([^"]*)"[^>]*>', lambda m: re.sub(r'\ssrc="[^"]*"', f' src="{m.group(1)}"', re.sub(r'\sdata-lazy-\w+="[^"]*"', '', m.group(0)), count=1), s); s = re.sub(r'\sdata-lazy-\w+="[^"]*"', '', s)
    s = re.sub(re.escape(B) + r'/wp-content/(?:uploads/2026/12|themes/perfect-sleep-pad/assets/img)/[\w.-]+', pic, s)
    k = next((x for x in SIZES if parts.G[x][4] == path), None)
    if k:
        s = re.sub(r'(<div class="woocommerce-Tabs-panel woocommerce-Tabs-panel--description[^>]*>).*?(</div>\s*<div class="woocommerce-Tabs-panel woocommerce-Tabs-panel--reviews)', lambda m: m.group(1) + tab(k) + m.group(2), s, flags=re.S)
        s = re.sub(r'<li role="presentation" class="reviews_tab".*?</li>', '', s, flags=re.S)   # reviews come from his store
        i = s.index('<div class="woocommerce-Tabs-panel woocommerce-Tabs-panel--reviews'); j = s.index('<section class="related'); s = s[:i] + '</div>' + s[j:]
        s = re.sub(r'<button type="submit" name="add-to-cart" value="\d+" class="', f'<button type="button" data-id="{k}" class="add ', s)
        s = re.sub(r'<a href="[^"]*add-to-cart=(\d+)[^"]*".*?>(Add to cart)</a>\s*<span id="woocommerce_loop[^>]*>\s*</span>', lambda m: f'<button type="button" class="button add" data-id="{ids[m.group(1)]}">{m.group(2)}</button>', s, flags=re.S)
        for i, g in ids.items():
            if g in parts.G: s = re.sub(r'(post-' + i + r' (?:(?!</li>).)*?)href="' + re.escape(B) + r'/product/[^"]*"', lambda m, g=g: m.group(1) + f'href="{B}{parts.G[g][4]}"', s, flags=re.S)
    s = re.sub(r'(<form\b[^>]*?) action="[^"]*"', r'\1', s); s = re.sub(r'<input type=.hidden.[^>]*>', '', s)
    one_li = r'<li>(?:(?!</li>).)*?x-pillow\.webp.*?</li>'   # the pillow pad: his real price, and it is out of stock today
    if re.search(one_li, s, re.S): s = re.sub(one_li, lambda m: re.search(one_li, base, re.S).group(0), s, flags=re.S)
    s = money(s, k); s = re.sub(r'data-cur="(USD|CAD)"', lambda m: f'data-c="{m.group(1).lower()}"', s)
    s = links(s)
    for w in sorted(set(re.findall(r'<img\b[^>]*?\ssrc="(' + re.escape(HIS) + r'/wp-content/uploads/[^"]+\.(?:webp|jpe?g|png))"', s))): s = s.replace(f'"{w}"', f'"{P}-img/{art(w)}"')   # photos inside his articles
    title = TITLE.get(key) or parts.G[k][0]; body = re.search(r'<body class="([^"]*)"', u).group(1).replace('woocommerce-no-js', '')
    h = re.sub(r'<title>.*?</title>', f'<title>{title} | Perfect Sleep Pad</title>', head0).replace('/preview/perfectsleeppad"', f'/preview/{name}"')
    h += f'<link rel="stylesheet" href="{P}-img/pages.css?v={V}">\n</head>\n<body id="top" class="{body}">\n'
    s = h + s + '\n' + foot + f'<script src="{P}-img/pages.js?v={V}"></script>\n</body>\n</html>\n'
    assert 'localhost' not in s, (name, s[s.index('localhost') - 200:][:300]); (OUT / f'{name}.html').write_text(s); print(name, len(s))

# the home preview: its menu and buttons open the new pages
def sub(m):
    p = m.group(1).split('?')[0]; return f'href="{MAP[p]}"' if p in MAP else m.group(0)
base = re.sub(r'href="' + re.escape(HIS) + r'(/[^"#]*)" target="_blank" rel="noopener"', sub, base)
i, j = base.index('<header class="bar">'), base.index('</header>'); hd = base[i:j]
for a, b in (('#sizes', 'sleep-pads'), ('#how', 'how-it-works'), ('#reviews', 'reviews')): hd = hd.replace(f'href="{a}"', f'href="{P}-{b}"')
base = base[:i] + hd + base[j:]
a = "f.href='https://www.perfectsleeppad.com/'+o[4]+'/'"; assert base.count(a) == 1; base = base.replace(a, "f.href='perfectsleeppad-'+o[4].replace('perfect-sleep-pad-','')")
(OUT / f'{P}.html').write_text(base.replace('<body id="top">', '<body id="top" data-pages>')); print('home links to', len(set(re.findall(P + r'-[a-z-]+(?=")', base))), 'new pages')
