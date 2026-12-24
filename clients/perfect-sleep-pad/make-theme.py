"""Turns the approved home page (home.html, parts.py, site.css, site.js) into the WordPress theme's sections.
python3 clients/perfect-sleep-pad/make-theme.py [zip path]. Hand-written theme files live in theme/ and are never touched here."""
import json, pathlib, re, shutil, sys, zipfile
H = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(H)); import parts
import importlib.util
T = H / 'theme'; IMG = H.parent.parent / 'static/preview/perfectsleeppad-img'; S = 'https://www.perfectsleeppad.com'
src = (H / 'make.py').read_text(); FAQ = eval(src[src.index('FAQ = [') + 6:src.index("]\nfaq = ") + 1])
q = lambda s: s.replace('\\', '\\\\').replace("'", "\\'")

SEC = dict(hero='Top of the page', one='The control unit', bed='Set your side of the bed', zone='Two zones or one', how='How it works', range='55 to 118 degrees', pick='Choose a size', xtra='Parts and extras', vids='Videos', ath='Athletes', ppl='Customer reviews', press='Press', tech='While you sleep', ben='Benefits', story='The story', ther='Therapy pads', news='Blog', faq='Questions', mail='Newsletter', bye='End of the page')
html = (H / 'home.html').read_text()
secs = re.findall(r'<section class="(\w+)".*?</section>', html, re.S); body = {m.group(1): m.group(0) for m in re.finditer(r'<section class="(\w+)".*?</section>', html, re.S)}
assert set(secs) <= set(SEC), set(secs) - set(SEC)
FIX = {'{{CUR}}': '<?php echo psp_cur() ?>', '{{M_SINGLE}}': "<?php echo psp_money('single') ?>", '{{M_QUEEN}}': "<?php echo psp_money('queen') ?>", '{{XTRA}}': '<?php psp_extras() ?>', '{{VIDS}}': '<?php psp_videos() ?>', '{{CHART}}': parts.CHART,
 '{{WALL}}': '<?php psp_wall() ?>', '{{BENS}}': '<?php psp_benefits() ?>', '{{TIMG}}': "<?php psp_therapy('img') ?>", '{{TLIST}}': "<?php psp_therapy('list') ?>", '{{NEWS}}': '<?php psp_news() ?>', '{{FAQ}}': '<?php psp_faq() ?>', '{{WA}}': "<?php echo psp_svg('wa') ?>"}
LEAF = re.compile(r'<(h1|h2|h3|p|li|blockquote|dt|dd|figcaption|cite|strong|span|a)((?: [^>]*)?)>((?:[^<{]|<span class="nw">[^<]*</span>)*[A-Za-z]{2}(?:[^<{]|<span class="nw">[^<]*</span>)*)</\1>')
SKIP = re.compile(r'class="(?:num|roll|feel|who|cc|fp|sr|price|nm|p1|p2|p3|zn|b0|b1)\b')
(T / 'parts').mkdir(parents=True, exist_ok=True); n = 0
for k, s in body.items():
    used = {}
    def key(t, tag):
        w = '_'.join(re.sub(r'[^a-z0-9 ]', '', re.sub('<[^>]+>', '', t).lower()).split()[:4]) or tag
        used[w] = used.get(w, 0) + 1; return f'{SEC[k]}|{k}_{w}' + (f'_{used[w]}' if used[w] > 1 else '')
    def leaf(m):
        global n
        tag, at, t = m.groups()
        if SKIP.search(at) or 'aria-hidden' in at: return m.group(0)
        n += 1; return f"<{tag}{at}><?php psp('{key(t, tag)}', '{q(t)}') ?></{tag}>"
    # sizes, dials and the buttons the script rewrites keep their own words
    s = LEAF.sub(leaf, s)
    s = re.sub(r'src="perfectsleeppad-img/([\w.-]+)"( alt="([^"]*)")?', lambda m: f"src=\"<?php psp_img('{SEC[k]}|{k}_picture_{m.group(1).split('.')[0].replace('-', '_')}', '{m.group(1)}') ?>\"" + (m.group(2) or ''), s)
    s = re.sub(r'poster="perfectsleeppad-img/([\w.-]+)"', r'''poster="<?php echo esc_url(psp_url('\1')) ?>"''', s)
    s = re.sub(r'href="' + S + r'(/[^"]*)" target="_blank" rel="noopener"', r'''href="<?php echo esc_url(home_url('\1')) ?>"''', s)
    s = s.replace('href="tel:+18885357446"', 'href="<?php echo esc_attr(psp_tel()) ?>"')
    s = re.sub(r'href="#(sizes|bed)"', r'''href="<?php echo esc_url(psp_anchor('\1')) ?>"''', s)
    for a, b in FIX.items(): s = s.replace(a, b)
    if k == 'pick':
        s = re.sub(r'<div class="cta"><button type="button" class="btn go add".*?</p></div></div>', '''<div class="cta"><?php echo psp_add('queen', 'Add the Queen to cart', 'btn go') ?><a class="lnk full" href="<?php echo esc_url(psp_good('queen')->url ?? home_url('/sleeping-pads/')) ?>">Full details</a></div><p class="sgl">Smaller bed? The Single pad is <?php echo psp_money('single') ?>. <?php echo psp_add('single', 'Add a Single', 'lnk') ?></p></div></div>''', s, flags=re.S)
        s = re.sub(r'<p class="price">.*?</p><p class="four">.*?</p>', '''<p class="price"><span class="sr pr"><?php echo esc_html(psp_fmt(psp_good('queen')->price ?? 0)) ?></span><strong class="roll" aria-hidden="true"><?php echo esc_html(psp_fmt(psp_good('queen')->price ?? 0)) ?></strong><span class="cc"><?php echo esc_html(get_woocommerce_currency()) ?></span></p><p class="four">Or 4 interest-free payments of <span class="fp"></span></p>''', s, flags=re.S)
    if k == 'faq': s = re.sub(r'<button type="button" class="btn g wab">.*?</button>', '''<?php if (psp_wa()): ?><a class="btn g wab" href="<?php echo esc_url(psp_wa()) ?>" target="_blank" rel="noopener"><?php echo psp_svg('wa') ?>WhatsApp</a><?php endif ?>''', s, flags=re.S)
    if k == 'mail': s = "<?php if (psp_opt('news')): ?>\n" + re.sub(r'<form novalidate>.*?</form>', "<div class=\"nf\"><?php echo do_shortcode(psp_opt('news')) ?></div>", s, flags=re.S) + '\n<?php endif ?>'
    assert '{{' not in s, (k, s[s.index('{{'):][:80])
    (T / 'parts' / f'{k}.php').write_text("<?php defined('ABSPATH') || exit ?>\n" + s + '\n')
(T / 'pages').mkdir(exist_ok=True)
(T / 'pages/home.php').write_text("<?php\n/* Template Name: Home page */\nget_header();\n" + ''.join(f"psp_part('{k}');\n" for k in body) + 'get_footer();\n')

pic = lambda p: p
D = dict(reviews=[[a, b] for a, b in parts.R], videos=[[t, s, i, p] for i, p, t, s in parts.V], benefits=[[a, b] for a, b in parts.BEN], faq=[[a, b] for a, b in FAQ],
 extras=[[k, d] for k, _, d in parts.X], therapy=[[k, '\n'.join(b)] for k, _, b, _ in parts.T])
(T / 'inc/defaults.json').write_text(json.dumps(D, ensure_ascii=False, indent=1))
M = {t.lower(): [[u.replace(S, ''), n] for u, n in L] for t, L in parts.ABOUT}
M['left'] = [['/sleeping-pads/', 'Sleep pads'], ['/therapy-pads/', 'Therapy pads'], [parts.ABOUT[0][1][0][0], 'How it works']]; M['right'] = [['/cooling-pad-heating-pad-the-perfect-sleep-pad/', 'Reviews'], ['/contact/', 'Contact']]
(T / 'inc/menus.json').write_text(json.dumps(M, ensure_ascii=False, indent=1))
const = lambda n: re.search(rf"^{n} = '(.*?)'$", src, re.M).group(1)
PIN = json.dumps(dict(cart=const('CART'), wa=const('WA').replace('fill="#fff"', 'fill="currentColor"'), pay=parts.PAY, soc=parts.SOCIAL), ensure_ascii=False); (T / 'inc/icons.json').write_text(PIN)

# styles: same file, pictures from the theme
css = (H / 'site.css').read_text().replace('perfectsleeppad-img/', 'img/'); css = re.sub(r'\.cart\b', '.bagb', css)  # WooCommerce already uses .cart for its buy form
(T / 'assets/site.css').write_text(css)
# script: prices, cart, chat and newsletter now talk to the real store
js = (H / 'site.js').read_text()
def cut(a, b, new):
    global js
    i = js.index(a); j = js.index(b, i); js = js[:i] + new + js[j:]
js = js.replace("var VIDEO='" + S + "/wp-content/uploads/2024/03/Perfectsleeppad-Banner-Video.mp4'", 'var VIDEO=PSP.video')
cut('/* money: his own USD', '/* 5. sizes', (T / 'assets/src/money.js').read_text() + '\n')
js = js.replace("f.href='https://www.perfectsleeppad.com/'+o[4]+'/'", 'f.href=G[k]?G[k].u:"#"').replace("a.dataset.id=k;var f", "a.dataset.id=k;a.dataset.pid=G[k]?G[k].id:'';a.disabled=!(G[k]&&G[k].b);var f")
cut('/* 8. parts:', '/* 10. videos', (T / 'assets/src/cart.js').read_text() + '\n')
i = js.index("var sf=$('.mail form')"); j = js.index('/* questions, and one button'); js = js[:i] + js[j:]
i = js.index('if(hw){var tog='); js = js[:i] + (T / 'assets/src/end.js').read_text() + '})();\n'
assert 'preview' not in js.lower(), js[js.lower().index('preview') - 80:][:160]
js = js.replace("'.cart'", "'.bagb'"); (T / 'assets/site.js').write_text(js)
(T / 'assets/img').mkdir(exist_ok=True)
for f in (x for x in IMG.iterdir() if not x.name.startswith(('art-', 'pages.'))):   # those belong to the preview pages only
    shutil.copy2(f, T / 'assets/img' / f.name)
print('sections', len(body), 'editable', n)
if len(sys.argv) > 1:
    v = re.search(r'Version: (.*)', (T / 'style.css').read_text()).group(1)
    with zipfile.ZipFile(sys.argv[1], 'w', zipfile.ZIP_DEFLATED) as z:
        for f in sorted(T.rglob('*')):
            if f.is_file() and 'src' not in f.relative_to(T).parts: z.write(f, 'perfect-sleep-pad/' + str(f.relative_to(T)))
    print('zip', v, pathlib.Path(sys.argv[1]).stat().st_size)
