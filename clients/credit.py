"""Every client website we build carries this credit at the very bottom: a real (followed) backlink to Ryder and Ziman Sites.
Ryder's rule (Nov 29, 2026): "every client's website should have a backlink that says Built by Ryder Ziman, Ziman Sites".
Use add_credit(html) on any client page before writing it (build.py already does it for /preview/* and /work/* pages)."""
import re

CREDIT = ('<p class="zs-credit" style="margin:0;padding:16px 20px calc(16px + env(safe-area-inset-bottom,0px));text-align:center;'
          'font:500 12px/1.5 system-ui,-apple-system,Segoe UI,sans-serif;letter-spacing:.02em;color:inherit;opacity:.72;position:relative;z-index:5">'
          'Built by <a href="https://zimansites.com/ryderziman" style="color:inherit;text-decoration:underline;text-underline-offset:3px">Ryder Ziman</a>, '
          '<a href="https://zimansites.com" style="color:inherit;text-decoration:underline;text-underline-offset:3px">Ziman Sites</a></p>')


def add_credit(html):
    if 'class="zs-credit"' in html:
        return html
    if 'Draft by Ziman Sites' in html:   # one-screen sites already have a small label in their bottom bar: it becomes the credit
        links = CREDIT[CREDIT.index('Built by'):CREDIT.rindex('</p>')]
        return html.replace('Draft by Ziman Sites', '<span class="zs-credit">' + links + '</span>')
    i = html.lower().rfind('</body>')
    # it takes the colors of the site's own footer, so it reads as part of it
    # it takes the colors of the site's own footer (the last block above it), so it reads as part of it
    fit = ("<script>(function(c){var p=c.previousElementSibling;while(p&&(/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName)||!p.offsetHeight||getComputedStyle(p).position==='fixed'))p=p.previousElementSibling;"
           "var pick=null,e=p;while(e){var s=getComputedStyle(e);if(e.offsetHeight>=40&&(s.backgroundImage.indexOf('gradient')>-1||/^rgb\\(/.test(s.backgroundColor)))pick=e;"
           "var k=e.lastElementChild;while(k&&(/^(SCRIPT|STYLE)$/.test(k.tagName)||!k.offsetHeight||/fixed|absolute/.test(getComputedStyle(k).position)))k=k.previousElementSibling;e=k;}"
           "if(!pick){c.style.backgroundColor='#0b0b0b';c.style.color='#d8d8d8';return;}var t=getComputedStyle(pick);c.style.backgroundColor=t.backgroundColor;if(t.backgroundImage.indexOf('gradient')>-1)c.style.backgroundImage=t.backgroundImage;c.style.color=t.color;})"
           "(document.currentScript.previousElementSibling)</script>")
    return html[:i] + CREDIT + fit + '\n' + html[i:] if i >= 0 else html + CREDIT + fit
