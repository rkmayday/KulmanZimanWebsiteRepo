"""Every client website we build carries this credit: a real (followed) backlink to Ryder and Ziman Sites.
Ryder's rule (Nov 29, 2026): "every client's website should have a backlink that says Built by Ryder Ziman, Ziman Sites".
Ryder (Nov 30): it must be subtle, one small line inside the site's own footer, on the left (under the email when
there is one), never a full-width bar.
Use add_credit(html) on any client page before writing it (build.py already does it for /preview/* and /work/* pages)."""
import re

LINK = 'color:inherit;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px'
CREDIT = ('<p class="zs-credit" style="margin:14px 0 0;padding:0;background:none;text-align:left;font-size:12px;line-height:1.5;'
          'letter-spacing:.01em;color:inherit;opacity:.55;flex-basis:100%">'
          f'Built by <a href="https://zimansites.com/ryderziman" style="{LINK}">Ryder Ziman</a>, '
          f'<a href="https://zimansites.com" style="{LINK}">Ziman Sites</a></p>')
# puts the line under the footer's email (or phone) link, in that column; otherwise it stays as the footer's last line
PLACE = ("<script>(function(c){if(!c)return;var f=c.closest('footer');if(!f)return;"
         "var a=f.querySelector('a[href^=\"mailto:\"],a[href^=\"tel:\"]');if(!a)return;"
         "var b=a;while(b.parentElement&&b.parentElement!==f&&getComputedStyle(b).display.indexOf('inline')===0)b=b.parentElement;"
         "b.insertAdjacentElement('afterend',c)})(document.currentScript.previousElementSibling)</script>")
# no footer: a small left-aligned line at the very end of the page, not a bar
LOOSE = CREDIT.replace('margin:14px 0 0;padding:0;', 'margin:0;padding:18px max(22px,env(safe-area-inset-left)) calc(18px + env(safe-area-inset-bottom,0px));')


def add_credit(html):
    if 'class="zs-credit"' in html:
        return html
    if 'Draft by Ziman Sites' in html:   # one-screen sites already have a small label in their bottom bar: it becomes the credit
        links = CREDIT[CREDIT.index('Built by'):CREDIT.rindex('</p>')]
        return html.replace('Draft by Ziman Sites', '<span class="zs-credit">' + links + '</span>')
    i = html.lower().rfind('</footer>')
    if i >= 0:
        head = html[:i].rstrip()
        if head.endswith('</div>'):   # inside the footer's own container, so it lines up with the footer's content
            i = len(head) - len('</div>')
        return html[:i] + CREDIT + PLACE + html[i:]
    # no <footer>: the page's last footer-like block (class with "foot") takes it, else a small line at the very end
    move = ("<script>(function(c){var f=[].slice.call(document.querySelectorAll('[class*=\"foot\"]')).pop();if(!f)return;"
            "c.style.padding='0';c.style.margin='14px 0 0';c.style.flexBasis='100%';"
            "if(getComputedStyle(f).display.indexOf('flex')>-1)f.style.flexWrap='wrap';f.appendChild(c)})(document.currentScript.previousElementSibling)</script>")
    i = html.lower().rfind('</body>')
    return html[:i] + LOOSE + move + '\n' + html[i:] if i >= 0 else html + LOOSE + move
