"""Jinxo one-page concept (for Motty Jacobs, Jinxo's CEO): python3 clients/jinxo/make.py
page.html is the page; each <!--PART:name--> marker in it is replaced with clients/jinxo/parts/name.html.
Writes static/preview/jinxo.html (served at /preview/jinxo). Images live in static/preview/jinxo-img/."""
import pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from credit import add_credit

html = (HERE / 'page.html').read_text()
def part(m):
    f = HERE / 'parts' / (m.group(1) + '.html')
    return f.read_text() if f.exists() else ''
html = re.sub(r'<!--PART:([\w-]+)-->', part, html)
html = re.sub(r'<!--A:.*?-->\n?', '', html)
assert '<meta name="robots" content="noindex, nofollow">' in html, 'the preview must stay out of search'
assert '\u2014' not in html, 'no em dashes'
out = HERE.parent.parent / 'static' / 'preview' / 'jinxo.html'
out.write_text(add_credit(html))
print('wrote', out, len(html) // 1024, 'KB')
