#!/usr/bin/env python3
"""Builds the static site: wraps each page in src/pages with the shared head, nav and footer.

    python3 build.py             -> ./dist     (production: /products is served from dist/products.html, no trailing slash)
    python3 build.py --preview   -> ./preview  (flat files + relative links, for a private preview page)
    add --theme noir             -> ./dist-noir / ./preview-noir (black, white and lime; "fly through the gates" 3D world)

Each page file starts with a front-matter block:
    ---
    title: Page title
    description: Meta description
    path: /products
    nav: products
    jsonld: [optional JSON array]
    ---
"""
import json, pathlib, re, shutil, sys, urllib.parse

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / "src"
SITE = "https://zimansites.com"
CHECKOUT = "/get-started"   # every "buy"/"Get started" button opens the package picker; each package card goes to its own Whop checkout

# Website packages. Each "checkout" is that package's Whop checkout link.
# Until a package has its own Whop plan, its button opens the project brief instead (so nobody is charged the wrong amount).
PACKAGES = [
    # key, name, price, scope, best-for, checkout link (None = not set up in Whop yet)
    ("starter", "Starter", 284, "1-page interactive website", "A single page that introduces your business and gets people in touch.", "https://whop.com/checkout/plan_PI6FfWmjEqWBP/"),
    ("professional", "Professional", 568, "2–3-page interactive website", "A home page plus your services and a contact or booking page.", "https://whop.com/checkout/plan_nhAPjhAm2Hdoo/"),
    ("premium", "Premium", 994, "4–7-page interactive website", "A full business site: services, about, gallery, pricing and more.", "https://whop.com/checkout/plan_kayas42uF3j2w/"),
]
PACKAGE_COMMON = ["Interactive, animated website experience", "Mobile-friendly design tailored to your industry", "Three rounds of refinement with you",
                  "Fast turnaround: on time, or a full refund", "First-year domain paid by us when under $20",
                  "Fully handed over to you: yours to own", "Tool connections included: forms, bookings, checkout and more"]


def package_modal():
    """The "choose your package" pop-up. Any link to /get-started opens it (site.js); the page stays as a no-JS fallback."""
    rows = []
    for key, name, price, scope, best, link in PACKAGES:
        popular = key == "premium"   # Ryder, Dec 10: "Recommended" on Premium
        rows.append(f"""      <a class="pm-opt{' best' if popular else ''}" href="{link or '/#start'}">
        <span class="pm-name">{name}{'<em>Recommended</em>' if popular else ''}</span>
        <span class="pm-price"><sup>$</sup>{price}</span>
        <span class="pm-scope">{scope}</span>
        <span class="pm-go" aria-hidden="true">Choose →</span>
      </a>""")
    return f"""<dialog class="pkg-modal" id="pkg-modal" aria-labelledby="pm-title">
  <div class="pm-box">
    <button class="pm-x" type="button" aria-label="Close" data-pm-close><svg viewBox="0 0 14 14" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" style="display:block"><path d="M2 2l10 10M12 2L2 12"/></svg></button>
    <span class="eyebrow">Get started</span>
    <h2 id="pm-title">Choose your package</h2>
    <p class="pm-lede">Step 1 of 3. Pick a package, tell us about your project, then pay securely on Whop.</p>
    <div class="pm-opts">
{chr(10).join(rows)}
      <a class="pm-opt pm-custom" href="mailto:{EMAIL}?subject=Custom%20quote%20request" data-quote>
        <span class="pm-name">Custom or extras</span>
        <span class="pm-price pm-q">Quote</span>
        <span class="pm-scope">More than 7 pages, a domain over $20, or other extras</span>
        <span class="pm-go" aria-hidden="true">Get a quote →</span>
      </a>
    </div>
    <p class="pm-fine">One-time payment. Three rounds of refinement, delivered on time or a full refund. Not sure? <a href="/#start" data-pm-close>Send a brief first</a>.</p>
  </div>
</dialog>
"""


def order_modal():
    """Before checkout: a short form (package, name, email, business, domain, what they need) is emailed to us,
    then the visitor continues to the Whop checkout they picked (site.js). Without JavaScript, checkout links work as before."""
    plans = {link: f"{name} · ${price}" for key, name, price, scope, best, link in PACKAGES if link}
    return f"""<dialog class="pkg-modal order-modal" id="order-modal" aria-labelledby="om-title" data-plans='{json.dumps(plans)}'>
  <div class="pm-box">
    <button class="pm-x" type="button" aria-label="Close" data-om-close><svg viewBox="0 0 14 14" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" style="display:block"><path d="M2 2l10 10M12 2L2 12"/></svg></button>
    <span class="eyebrow" data-om-eyebrow>Step 2 of 3 · Your project</span>
    <h2 id="om-title" data-om-title>Tell us about your project</h2>
    <p class="pm-lede" data-om-lede>You chose <b data-om-pkg>your package</b>. A few details so we can start right away, then you pay securely on Whop.</p>
    <a class="om-skip" href="#" data-om-skip><span><b>Already talked to us?</b> If we've agreed on your project and you're ready to pay, skip this step.</span><em>Skip &amp; pay now <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg></em></a>
    <form class="brief order-form" id="order-form" novalidate>
      <div class="two">
        <label for="o-name">Your name<input id="o-name" name="name" required autocomplete="name"></label>
        <label for="o-email">Your email<input id="o-email" name="email" type="email" required autocomplete="email" inputmode="email"></label>
      </div>
      <div class="two">
        <label for="o-biz">Business name<input id="o-biz" name="business" autocomplete="organization"></label>
        <label for="o-dom">Domain you'd like<input id="o-dom" name="domain" placeholder="yourbusiness.com"></label>
      </div>
      <label for="o-det"><span data-om-detlabel>What should the site do?</span><textarea id="o-det" name="details" rows="3" required placeholder="Your business, pages you need, sites you like"></textarea></label>
      <input class="hp" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button class="btn" type="submit"><span data-om-btn>Continue to secure checkout</span> <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg></button>
      <small data-om-fine>Your details go straight to our inbox. After you pay, we email you to confirm everything, and we quote your domain before buying it.</small>
      <div class="brief-done" data-om-done hidden><b>Request sent. Thank you!</b><span>We will reply to <span data-om-email></span> with a quote. Once you approve it, we send you an invoice through Whop to pay.</span><button class="btn ghost" type="button" data-om-close>Close</button></div>
    </form>
  </div>
</dialog>
"""


def packages_html():
    cards = []
    for key, name, price, scope, best, link in PACKAGES:
        popular = key == "premium"   # Ryder, Dec 10: "Recommended" on Premium
        href = link or "/#start"
        label = f"Choose {name} · ${price}" if link else f"Start with {name}"
        ticks = "".join(f"<li>{t}</li>" for t in [scope] + PACKAGE_COMMON)
        cards.append(f"""      <article class="pkg reveal{' best' if popular else ''}" id="pkg-{key}">
        {'<span class="pkg-badge">Recommended</span>' if popular else ''}
        <span class="eyebrow">{name}</span>
        <div class="pkg-price"><sup>$</sup>{price}</div>
        <p class="pkg-scope"><b>{scope}</b><br>{best}</p>
        <ul class="ticks">{ticks}</ul>
        <a class="btn{'' if popular else ' ghost'}" href="{href}">{label}</a>
      </article>""")
    return ('<div class="pkgs" id="packages">\n' + "\n".join(cards) + '\n    </div>\n'
            '    <p class="muted reveal pkg-note">One-time payment, no subscription. Hosting and maintenance after delivery are not included. '
            'Domains costing $20 or more carry a 20% markup on the registrar’s cost. Extras like domain fees or more pages are quoted first and paid by a separate Whop invoice. <a href="/legal#terms">See the terms</a>.</p>')


PAGE_COUNT = {"starter": 1, "professional": 3, "premium": 7}


def package_folders_html():
    """Pricing page: each package is a folder. Hover (or scroll it into view on a phone) and the front tilts open:
    an iridescent lining shows inside and little website pages rise out (one per page in the package)."""
    cards = []
    for key, name, price, scope, best, link in PACKAGES:
        popular = key == "premium"   # Ryder, Dec 10: "Recommended" on Premium
        href = link or "/#start"
        label = f"Choose {name} · ${price}" if link else f"Start with {name}"
        ticks = "".join(f"<li>{t}</li>" for t in [scope] + PACKAGE_COMMON)
        n = PAGE_COUNT.get(key, 1)
        sheets = "".join(f'<i style="--s:{k};--n:{n}"></i>' for k in range(n))
        cards.append(f"""      <article class="fpkg reveal{' best' if popular else ''}" id="pkg-{key}">
        <div class="folder" tabindex="0" aria-label="{name}: ${price}, {scope}">
          <div class="f-back"><span class="f-tab"></span></div>
          <div class="f-lining" aria-hidden="true"></div>
          <div class="f-sheets" aria-hidden="true" style="--k:{min(1, 1 / max(1, (n - 1) / 2)):.3f}">{sheets}</div>
          <div class="f-front">
            {'<span class="pkg-badge">Recommended</span>' if popular else ''}
            <span class="eyebrow">{name}</span>
            <div class="pkg-price"><sup>$</sup>{price}</div>
            <p class="f-scope">{scope}</p>
          </div>
        </div>
        <p class="pkg-scope">{best}</p>
        <ul class="ticks">{ticks}</ul>
        <a class="btn{'' if popular else ' ghost'}" href="{href}">{label}</a>
      </article>""")
    return ('<div class="fpkgs" id="packages">\n' + "\n".join(cards) + '\n    </div>\n'
            '    <p class="muted reveal pkg-note">One-time payment, no subscription. Hosting and maintenance after delivery are not included. '
            'Domains costing $20 or more carry a 20% markup on the registrar’s cost. Extras like domain fees or more pages are quoted first and paid by a separate Whop invoice. <a href="/legal#terms">See the terms</a>.</p>')


def package_teaser_html():
    """Home page: just the three packages in one quiet row, and a link to compare them on the pricing page."""
    items = "".join(f"""<a class="pt-item" href="/products#pkg-{key}"><span class="eyebrow">{name}</span><b>{scope.split(' interactive')[0]}</b><em>${price}</em></a>"""
                    for key, name, price, scope, best, link in PACKAGES)
    return (f'<div class="pkg-tease reveal">{items}</div>\n'
            '    <p class="reveal" style="margin-top:22px"><a class="btn ghost" href="/products">Compare the packages <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg></a></p>')

EMAIL = "ryder@zimansites.com"
THREE = "/assets/three.min.js"  # self-hosted Three.js r128, no third-party CDN to fail
FONTS = ("https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300..700&family=Bricolage+Grotesque:opsz,wght@12..96,400..800"
         "&family=Manrope:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap")
# The same fonts, served from our own site (latin + latin-ext files in assets/fonts, other alphabets still from Google):
# no extra connection to Google before the text can show. Made from the Google CSS for FONTS above.
FONTFACE = (pathlib.Path(__file__).parent / "assets/fonts/fonts.css").read_text()
# Pages that live on the current site but are not part of this rebuild
EXTERNAL = {}

NAV = [("home", "/", "Home"), ("products", "/products", "Pricing"), ("about", "/about", "About"),
       ("portfolio", "/portfolio", "Portfolio"), ("affiliates", "/affiliates", "Affiliates"), ("help", "/help", "Help"), ("legal", "/legal", "Legal")]

ORG = {
    "@context": "https://schema.org", "@type": "Organization", "name": "Ziman Sites", "url": SITE,
    "logo": f"{SITE}/logo-512.png", "email": EMAIL, "foundingDate": "2026-11-12",
    "@id": f"{SITE}/#org", "founder": [{"@type": "Person", "@id": f"{SITE}/ryderziman#person", "name": "Ryder Ziman", "url": f"{SITE}/ryderziman"}],
    "member": [{"@type": "Person", "name": "Charlie Lambrou", "jobTitle": "Head of Client Relations"}],
}
ICON = ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' "
        "fill='%23071648'/%3E%3Ctext x='32' y='43' font-family='Georgia,serif' font-size='30' fill='%23d4af37' text-anchor='middle'%3EKZ%3C/text%3E%3C/svg%3E")

ICON_NOIR = ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' "
             "fill='%23050505'/%3E%3Ctext x='32' y='42' font-family='Arial,sans-serif' font-weight='800' font-size='26' fill='%23c6ff3d' text-anchor='middle'%3EKZ%3C/text%3E%3C/svg%3E")

# Icon files (static/ is copied to the site root): Google search results only use an icon that is a real file at a fixed address
ICON_FILES = ('<link rel="icon" href="/favicon.ico" sizes="48x48">\n'
              '<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n'
              '<link rel="icon" href="/favicon-192.png" type="image/png" sizes="192x192">\n'
              '<link rel="apple-touch-icon" href="/apple-touch-icon.png">')
# Mono tab icon: the real ZS logo shape on a transparent background, black (white when the browser is in dark mode)
ICON_MONO = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cstyle%3Epath%7Bfill:%230a0a0a%7D@media (prefers-color-scheme:dark)%7Bpath%7Bfill:%23ffffff%7D%7D%3C/style%3E%3Cpath transform='translate(1 14.69) scale(0.1033)' d='M0.00,0.00 L76.00,0.00 L76.00,137.42 L191.48,0.00 L283.45,0.00 L148.67,158.72 L303.05,333.19 L467.61,67.03 L325.06,66.99 L324.97,0.02 L488.00,0.00 L600.65,0.03 L434.59,268.00 L590.03,268.00 L589.94,335.00 L200.04,335.00 L76.00,192.20 L76.00,335.00 L0.00,335.00 Z'/%3E%3C/svg%3E"
MONO_STAGE = """<section class="kz-stage" aria-label="Ziman Sites">
  <div class="kz-pin">
    <div class="kz-grid" aria-hidden="true"></div>
    <div class="kz-scene" aria-hidden="true"><div class="kz-logo"></div></div>
    <img class="kz-word" src="/assets/wordmark.png" alt="" width="795" height="82" aria-hidden="true">
    <div class="kz-copy"></div>
    <div class="kz-cue" aria-hidden="true"><span>Scroll</span><i></i></div>
  </div>
</section>
<script src="/assets/three.min.js" defer></script>
<script src="/assets/zs-voxels.js" defer></script>
"""

# Themes share every page and feature; they differ in colours, the 3D world and a few lines of copy.
THEMES = {
    "royal": {"out": "dist", "preview": "preview", "replace": {}},
    "mono": {
        "out": "dist-mono", "preview": "preview-mono", "preview_title": "Ziman Sites Mono",
        # leftovers from the earlier designs (royal / noir) and retired experiments: not shipped with the white site
        "prune": ["mono-dark.css", "site.css", "motion.js", "world.js", "world-noir.js", "theme-noir.css", "kz-logo.png",
                  "sample-3d.js", "sample-kit.css", "sample-kit.js", "og.jpg", "email"],
        "strip_comments": True,
        "replace": {
            '<meta name="theme-color" content="#030820">': '<meta name="theme-color" content="#ffffff">',
            '<link rel="icon" href="' + ICON + '">': ICON_FILES,
            '<link rel="stylesheet" href="/assets/site.css">': '<link rel="stylesheet" href="/assets/mono.css">',
            '<script src="/assets/three.min.js"></script>\n': '',
            '<script src="/assets/world.js" defer></script>\n': '',
            '<script src="/assets/motion.js" defer></script>': '<script src="/assets/mono.js" defer></script>\n<script src="/assets/smooth.js" defer></script>',
            '<h1 class="extrude">Your business, <em>crowned</em> online.</h1>': '<h1 class="extrude">Websites made to <br><em>level up</em> your business.</h1>',
            '<section class="hero" data-dock="Home" id="top">': MONO_STAGE + '<section class="hero" data-dock="Home" id="top">',
        },
    },

    # the same white site, reversed: black paper and white ink (assets/mono-dark.css + a white 3D logo)
    "monodark": {
        "out": "dist-monodark", "preview": "preview-monodark", "preview_title": "Ziman Sites Dark",
        "base": "mono", "keep": ["mono-dark.css"],
        "replace": {
            '<meta name="theme-color" content="#ffffff">': '<meta name="theme-color" content="#0a0a0a">',
            '<link rel="stylesheet" href="/assets/mono.css">': '<link rel="stylesheet" href="/assets/mono.css">\n<link rel="stylesheet" href="/assets/mono-dark.css">',
            '<html lang="en">': '<html lang="en" class="dark">',
        },
    },

    "noir": {
        "out": "dist-noir", "preview": "preview-noir", "preview_title": "Ziman Sites Noir",
        "replace": {
            '<meta name="theme-color" content="#030820">': '<meta name="theme-color" content="#050505">',
            ICON: ICON_NOIR,
            '<link rel="stylesheet" href="/assets/site.css">': '<link rel="stylesheet" href="/assets/site.css">\n<link rel="stylesheet" href="/assets/theme-noir.css">',
            '/assets/world.js': '/assets/world-noir.js',
            
            '<canvas id="world"': '<div class="dots" aria-hidden="true"></div>\n<canvas id="world"',
            'value="#d4af37" checked aria-label="Gold"><span style="--c:linear-gradient(135deg,#8a6a1c,#f6e3a1,#d4af37)">':
                'value="#c6ff3d" checked aria-label="Lime"><span style="--c:#c6ff3d">',
            'value="#c9ced8" aria-label="Silver"><span style="--c:linear-gradient(135deg,#7d8496,#f4f6fa,#c9ced8)">':
                'value="#ffffff" aria-label="White"><span style="--c:#ffffff">',
        },
    },
}



def keep_title(html_text, icons_too=True):
    """Some hosts (Whop) swap the page <title> for the website's name; put ours back as soon as the page loads."""
    import html as _h
    m = re.search(r"<title>(.*?)</title>", html_text, flags=re.S)
    if not m or "</body>" not in html_text:
        return html_text
    t = json.dumps(_h.unescape(m.group(1).strip())).replace("</", "<\\/")
    # ...and the same for the tab icon: drop any icon the host added and put the ZS icons back
    icons = ('(function(){var h=document.head;document.querySelectorAll(\'link[rel~="icon"],link[rel="shortcut icon"]\').forEach(function(l){l.remove()});'
             '[["/favicon.svg","image/svg+xml",""],["/favicon-192.png","image/png","192x192"],["/favicon-48.png","image/png","48x48"]].forEach(function(i){'
             'var l=document.createElement("link");l.rel="icon";l.href=i[0]+"?v=zs2";l.type=i[1];if(i[2])l.sizes=i[2];h.appendChild(l)})})();')
    if not icons_too:
        icons = ""
    m2 = re.search(r'href="([^"]*?)favicon\.svg', html_text)
    icons = icons.replace('"/favicon', '"' + (m2.group(1) if m2 else "/") + 'favicon')
    return html_text.replace("</body>", f"<script>document.title={t};{icons}</script>\n</body>", 1)

VH_LOCK = ("<script>/* lock the screen height once: in-app browsers and phone toolbars resize the window while you scroll, which made "
           "everything sized to the screen jump. Only a real width change (rotating) re-measures. This runs right after the viewport tag: "
           "before it, iPhones report a desktop-sized screen. The height is also never taller than the phone's actual screen. */"
           "(function(){var r=document.documentElement,w=0;function s(){var h=innerHeight,sh=screen.height||h,sw=screen.width||innerWidth;"
           "if(innerWidth<=Math.max(sw,screen.height||0)+1)h=Math.min(h,Math.max(sh,sw));if(!(h>100))h=700;r.style.setProperty('--vh',(h/100)+'px');w=innerWidth}s();"
           "addEventListener('resize',function(){if(innerWidth!==w)s()});document.addEventListener('DOMContentLoaded',s)})();</script>")


# iPhone home-screen apps (Add to Home Screen) let the page be dragged sideways even when nothing is wider than the
# screen. Lock the sides on every page and demo: last in <head>, so it comes after each page's own styles.
# The extra locks only apply in the home-screen app, so desktop swipe-back and zooming in a browser stay as they are.
SIDE_LOCK = ("<style>html{overflow-x:hidden}"
             "@media (display-mode:standalone){html,body{overscroll-behavior-x:none}body{touch-action:pan-y pinch-zoom}}</style>\n")


PHOTOS = [   # (page and file name, description, width, height, photo credit): files in static/images/ryder-ziman/
    ("ryder-ziman-1", "Ryder Ziman speaking at a podium", 840, 468, "Daniel Marks"),
    ("ryder-ziman-2", "Ryder Ziman in a navy suit", 296, 470, "Sofia Reyes"),
    ("ryder-ziman-3", "Ryder Ziman smiling", 318, 390, "Marcus Hale"),
    ("ryder-ziman-4", "Ryder Ziman lifted on a chair at a celebration", 1600, 1066, "Jessica Lee"),
    ("ryder-ziman-6", "Ryder Ziman at a press table", 390, 390, "Ethan Cole"),
]
# Nov 28: the Maxim photo and later the photo with his dad (5) were taken down too. The old photo 4 was taken down (kept in clients/removed-photos); 5, 6 and 7 moved up to 4, 5 and 6.


SNAP = [   # search-snippet lines, one per photo page, in order (a paparazzi feel)
    "Caught on camera. Exclusive shot.",
    "Spotted. No comment from the subject.",
    "Snapped mid-smile. Unreleased photo.",
    "Caught in the moment. Exclusive.",
    "Rare photo surfaces.",    "Seen at the press table. Exclusive.",
]


FILENAME = {"1": "IMG_4627.JPG", "2": "IMG_7139.JPG", "3": "IMG_2841.JPG", "4": "IMG_5376.JPG", "6": "IMG_9058.JPG"}   # random-looking camera file names shown on each photo page
CHECK = ["7C21", "3F9A", "B84E", "E19D", "5A63"]   # the fake checksum shown on each photo page
TITLES = {"1": "Ziman, Ryder", "2": "Ziman, Ryder", "3": "R. Ziman (BPP)", "4": "Ziman, Ryder", "6": "Ryder Ziman", "5": "Reported Child of Michael Ziman, Ryder Ziman"}   # page titles, set by Ryder
PAGE_PREFIX = "jlmedia/"   # Ryder chose this page address prefix (Nov 28): /jlmedia/ryder-ziman-N
PAGE_PATH = {"ryder-ziman-3": "bp/ryder-ziman", "ryder-ziman-4": "jlmedia/ryder-ziman-bm", "ryder-ziman-6": "pwc/ryder-ziman"}   # bm = bar mitzvah   # photos with their own page address

def page_path(slug):
    return PAGE_PATH.get(slug, PAGE_PREFIX + slug)

def photo_page(slug, alt, w, h, credit):
    n = slug.split("-")[2]   # the page number
    # page titles come from TITLES (Ryder's choice)
    img = f"/images/ryder-ziman/{slug}.jpg"
    ld = json.dumps({"@context": "https://schema.org", "@type": "ImageObject", "contentUrl": SITE + img, "name": alt,
                     "creditText": credit, "creator": {"@type": "Person", "name": credit},
                     "description": alt + ", founder of Ziman Sites.",
                     "about": {"@type": "Person", "name": "Ryder Ziman", "jobTitle": "Founder", "url": SITE + "/ryderziman",
                               "worksFor": {"@type": "Organization", "name": "Ziman Sites", "url": SITE},
                               "sameAs": ["https://www.linkedin.com/in/ryderziman"]}})
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{TITLES.get(n, "Ziman, Ryder")}</title>
<meta name="description" content="{SNAP[int(n) - 1] if int(n) <= len(SNAP) else SNAP[-1]}">
<link rel="canonical" href="{SITE}/{page_path(slug)}">
<meta property="og:type" content="profile"><meta property="og:title" content="Ryder Ziman"><meta property="og:image" content="{SITE}{img}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script type="application/ld+json">{ld}</script>
<style>
/* Looks like a damaged photo file (Ryder's choice, Nov 28): the photo faint and grey, its "file name" big in the middle,
   a couple of shifted strips through it. No error wording: Google rejected the old error-page look. */
html,body{{margin:0;height:100%;background:#fff;color:#202124;font-family:Arial,Helvetica,sans-serif;overflow:hidden}}
figure{{margin:0;position:fixed;inset:0}}
figure img{{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:.13;filter:grayscale(1)}}
.e{{position:fixed;inset:0;display:grid;place-content:center;justify-items:center;gap:10px;text-align:center;padding:0 20px}}
.e b{{font:700 clamp(44px,10vw,110px)/1 Arial,Helvetica,sans-serif;letter-spacing:-.04em;color:#202124}}
.strip{{position:fixed;left:0;right:0;background:url({img}) center/contain no-repeat;opacity:.3;filter:grayscale(1);pointer-events:none}}
.e p{{margin:0;font-size:18px;color:#5f6368;max-width:420px}}
.e code{{font:13px ui-monospace,Menlo,monospace;color:#9aa0a6;margin-top:10px}}
</style>
</head>
<body>
<figure><img src="{img}" alt="{alt}" width="{w}" height="{h}"></figure>
<div class="strip" style="top:34%;height:8px;transform:translateX(-30px)" aria-hidden="true"></div><div class="strip" style="top:61%;height:5px;transform:translateX(44px)" aria-hidden="true"></div>
<div class="e" aria-hidden="true"><b>{FILENAME.get(n, "IMG_0000.JPG")}</b><p>The image data is damaged and is shown partially.</p><code>CHECKSUM MISMATCH · 0x{CHECK[int(n) % len(CHECK)]}</code></div>
</body>
</html>
"""


def lock_sides(html):
    return html.replace("</head>", SIDE_LOCK + "</head>", 1) if "</head>" in html else html + SIDE_LOCK   # the preview's main page has no <head> of its own


# the custom cursor from the very first paint (Dec 11, Ryder: "the custom cursor keeps just not showing when i click onto
# another page"): its class is set here, before the page draws, dark on the light pages and white on the dark ones;
# zs-draft-page.js then takes over (the inverse of the colour under the pointer)
CUR_EARLY = ("<script>try{var s=JSON.parse(localStorage.getItem('zs-settings')||'{}'),h=document.documentElement;"
             "if((!s.cursorPicked2||s.cursor!==false)&&matchMedia('(hover: hover) and (pointer: fine)').matches){h.classList.add('zc');"
             "if(/(^|\\s)c3p?-root(\\s|$)/.test(h.className)&&!/c3p-dark-root/.test(h.className))h.classList.add('zc-dk')}}catch(e){}</script>")


def lock_vh(html):
    html = lock_sides(html)
    if "--vh'" in html:
        return html
    early = VH_LOCK + (CUR_EARLY if "zs-draft-page.js" in html else "")
    m = re.search(r'<meta name="viewport"[^>]*>', html)
    return html[:m.end()] + "\n" + early + html[m.end():] if m else html.replace("<head>", "<head>\n" + early, 1)


def head_tags(meta):
    title = meta["title"]
    canonical = SITE + meta["path"]
    ld = [ORG] + json.loads(meta.get("jsonld", "[]"))
    return f"""<title>{title}</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="description" content="{meta['description']}">
<link rel="canonical" href="{canonical}">
<meta name="theme-color" content="#030820">
<meta name="google-site-verification" content="5wKKFu7Au6tRw0wMbycFva9GoaTk3sH9IX6nqa0HNWA">
<meta name="google-site-verification" content="yGr2c2aswouMfP4rX4NCS5or-65btTR6U0RR6o_cVeE">
<meta name="google-site-verification" content="AXvv-B5vZ8UKeBBvk5hgx2Oev-Htgv4v5SNwI0AFjUc">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Ziman Sites">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{meta['description']}">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="{SITE}/og-zs2.jpg">
<meta property="og:image:width" content="2400">
<meta property="og:image:height" content="1260">
<meta property="og:image:alt" content="Ziman Sites: custom websites, built to order.">
<meta name="twitter:image" content="{SITE}/og-zs2.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{ICON}">
<style>{FONTFACE}</style>
<link rel="stylesheet" href="/assets/site.css">
<script>document.documentElement.classList.add('js')</script>
<script>/* page transition: arriving from another page of the site, this one fades in */
(function(){{try{{if(sessionStorage.getItem('kz-pt')==='1'){{sessionStorage.removeItem('kz-pt');if(!matchMedia('(prefers-reduced-motion: reduce)').matches){{var r=document.documentElement;r.classList.add('pt-in');setTimeout(function(){{r.classList.remove('pt-in');}},400);}}}}}}catch(e){{}}}})();</script>
<script>/* opening: arriving on the site plays the Intro Loader; the top-left logo replays the logo opening; never for menu/section links, reloads or back/forward */
(function(){{var r=document.documentElement,play=false,nav=performance.getEntriesByType?performance.getEntriesByType('navigation')[0]:null,type=nav?nav.type:'navigate',same=false;
try{{same=!!document.referrer&&new URL(document.referrer).origin===location.origin;}}catch(e){{}}
var from=null;try{{from=sessionStorage.getItem('kz-from');sessionStorage.removeItem('kz-from');}}catch(e){{}}
if(from==='brand'||from==='loader')play=true;else if(from==='link')play=false;else play=type==='navigate'&&!same;
if(location.hash==='#intro')play=true;
var entry=from==='loader'||(from!=='brand'&&location.hash!=='#intro');
if(play&&entry&&!matchMedia('(prefers-reduced-motion: reduce)').matches){{r.classList.add('kz-loader','intro-hold');setTimeout(function(){{r.classList.remove('intro-hold');}},2950);setTimeout(function(){{r.classList.remove('kz-loader');}},3750);play=false;}}
if(play&&!matchMedia('(prefers-reduced-motion: reduce)').matches){{r.classList.add('intro','intro-hold');
setTimeout(function(){{r.classList.remove('intro-hold');}},1150);setTimeout(function(){{r.classList.remove('intro');}},2400);}}}})();</script>
<script>
/* Arriving from another page of the site: start at the top (links to a spot on the page, back/forward and reload are left alone) */
(function () {{
  var nav = performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null;
  if (location.hash || (nav && nav.type !== 'navigate')) return;
  var fromSite = false;
  try {{ fromSite = sessionStorage.getItem('kz-top') === '1'; sessionStorage.removeItem('kz-top'); }} catch (e) {{}}
  var moved = false, root = document.documentElement;
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (ev) {{ addEventListener(ev, function () {{ moved = true; }}, {{ once: true, passive: true }}); }});
  function top() {{
    if (moved || (window.scrollY === 0 && !fromSite)) return;
    var b = root.style.scrollBehavior; root.style.scrollBehavior = 'auto'; window.scrollTo(0, 0); root.style.scrollBehavior = b;
  }}
  top(); addEventListener('DOMContentLoaded', top); addEventListener('load', top); addEventListener('pageshow', top);
  [60, 200, 500, 1000].forEach(function (ms) {{ setTimeout(top, ms); }});
  // a viewer that scrolls the whole frame keeps its own position, so bring the top of this page into view there too
  if (fromSite && window.top !== window) addEventListener('load', function () {{ if (!moved) try {{ root.scrollIntoView({{ block: 'start' }}); }} catch (e) {{}} }});
}})();
</script>
<script type="application/ld+json">{json.dumps(ld if len(ld) > 1 else ORG)}</script>
"""


BODY_START = """<a class="skip" href="#main">Skip to content</a>
<div id="kz-load" aria-hidden="true"><div class="kl-half kl-top"></div><div class="kl-half kl-bot"></div><p class="kl-fs"><i></i>Recommended: full screen</p><p class="kl-tag"><span style="--w:0">Made</span> <span style="--w:1">with</span> <em style="--w:2">precision.</em></p><svg class="kl-draw" viewBox="-12 -12 624 359" aria-hidden="true"><path pathLength="1" d="M10.62,329.34 L10.62,299.14 L178.59,63.23 L22.42,63.23 L22.42,5.66 L284.75,5.66 L284.75,35.86 L116.78,271.3 L288.53,271.3 L288.53,329.34 Z M451.13,335.0 L445.5,334.94 L439.92,334.77 L434.4,334.49 L428.94,334.09 L423.53,333.58 L418.18,332.96 L412.89,332.23 L407.65,331.38 L402.47,330.41 L397.35,329.34 L392.31,328.14 L387.39,326.8 L382.59,325.33 L377.91,323.71 L373.34,321.97 L368.89,320.08 L364.56,318.06 L360.35,315.9 L356.26,313.6 L352.29,311.17 L348.45,308.61 L344.79,305.91 L341.3,303.08 L337.98,300.11 L334.83,297.02 L331.85,293.79 L329.03,290.43 L326.39,286.94 L323.92,283.32 L321.62,279.56 L319.51,275.66 L317.62,271.59 L315.96,267.35 L314.52,262.95 L313.3,258.39 L312.3,253.66 L311.53,248.76 L310.97,243.7 L310.64,238.48 L310.53,233.08 L310.53,232.61 L310.53,232.13 L310.53,231.65 L310.53,231.16 L310.53,230.67 L310.53,230.17 L310.53,229.67 L310.53,229.16 L310.53,228.65 L310.53,228.13 L310.53,227.62 L310.55,227.14 L310.57,226.68 L310.6,226.24 L310.65,225.83 L310.7,225.44 L310.76,225.08 L310.83,224.73 L310.91,224.41 L311.0,224.12 L380.83,224.12 L380.74,224.41 L380.66,224.72 L380.59,225.05 L380.53,225.4 L380.48,225.77 L380.43,226.16 L380.4,226.56 L380.38,226.99 L380.36,227.43 L380.36,227.89 L380.36,228.36 L380.36,228.82 L380.36,229.27 L380.36,229.71 L380.36,230.14 L380.36,230.56 L380.36,230.97 L380.36,231.37 L380.36,231.76 L380.36,232.14 L380.44,235.11 L380.69,237.99 L381.1,240.78 L381.68,243.46 L382.42,246.06 L383.33,248.56 L384.41,250.97 L385.64,253.28 L387.05,255.5 L388.62,257.62 L390.35,259.64 L392.23,261.56 L394.27,263.38 L396.47,265.09 L398.82,266.7 L401.33,268.21 L403.99,269.61 L406.81,270.91 L409.78,272.1 L412.92,273.19 L416.18,274.18 L419.54,275.06 L423.01,275.84 L426.58,276.51 L430.26,277.08 L434.03,277.55 L437.92,277.91 L441.9,278.17 L446.0,278.33 L450.19,278.38 L452.9,278.36 L455.54,278.31 L458.12,278.23 L460.65,278.12 L463.11,277.97 L465.51,277.79 L467.84,277.57 L470.12,277.32 L472.34,277.04 L474.49,276.73 L476.59,276.38 L478.64,276.01 L480.65,275.61 L482.6,275.18 L484.52,274.72 L486.38,274.24 L488.2,273.72 L489.97,273.18 L491.69,272.61 L493.36,272.01 L494.99,271.39 L496.55,270.74 L498.06,270.06 L499.52,269.37 L500.91,268.65 L502.25,267.91 L503.54,267.14 L504.76,266.35 L505.93,265.53 L507.05,264.7 L508.1,263.83 L509.1,262.94 L510.05,262.02 L510.93,261.07 L511.76,260.1 L512.54,259.09 L513.26,258.06 L513.92,257.0 L514.52,255.91 L515.07,254.79 L515.56,253.64 L516.0,252.47 L516.39,251.26 L516.73,250.03 L517.01,248.77 L517.25,247.48 L517.43,246.17 L517.56,244.82 L517.64,243.45 L517.66,242.05 L517.58,239.55 L517.33,237.14 L516.92,234.83 L516.34,232.61 L515.6,230.49 L514.69,228.46 L513.62,226.53 L512.38,224.69 L510.97,222.94 L509.4,221.29 L507.69,219.71 L505.86,218.17 L503.9,216.69 L501.82,215.25 L499.61,213.86 L497.29,212.51 L494.84,211.22 L492.27,209.96 L489.57,208.76 L486.76,207.61 L483.84,206.48 L480.86,205.38 L477.8,204.29 L474.68,203.23 L471.48,202.18 L468.21,201.15 L464.88,200.14 L461.47,199.15 L457.99,198.18 L454.44,197.23 L450.84,196.28 L447.23,195.33 L443.59,194.37 L439.94,193.41 L436.27,192.45 L432.58,191.48 L428.87,190.5 L425.15,189.53 L421.4,188.54 L417.63,187.55 L413.87,186.54 L410.12,185.48 L406.39,184.37 L402.69,183.21 L399.0,182.01 L395.33,180.76 L391.67,179.46 L388.04,178.12 L384.43,176.72 L380.83,175.29 L377.28,173.79 L373.81,172.24 L370.41,170.62 L367.09,168.94 L363.85,167.21 L360.67,165.41 L357.58,163.54 L354.56,161.62 L351.62,159.64 L348.75,157.59 L345.97,155.46 L343.31,153.21 L340.76,150.85 L338.33,148.38 L336.01,145.8 L333.8,143.1 L331.7,140.28 L329.72,137.36 L327.85,134.32 L326.1,131.17 L324.48,127.89 L323.04,124.49 L321.77,120.95 L320.66,117.28 L319.73,113.48 L318.96,109.54 L318.37,105.47 L317.95,101.27 L317.69,96.94 L317.61,92.48 L317.71,87.73 L318.01,83.12 L318.52,78.64 L319.23,74.29 L320.14,70.07 L321.26,65.98 L322.58,62.03 L324.1,58.21 L325.82,54.52 L327.75,50.96 L329.86,47.53 L332.14,44.22 L334.58,41.04 L337.19,37.97 L339.96,35.03 L342.9,32.22 L346.0,29.52 L349.27,26.95 L352.7,24.5 L356.3,22.18 L360.03,19.97 L363.88,17.88 L367.85,15.91 L371.92,14.06 L376.11,12.33 L380.42,10.71 L384.83,9.21 L389.36,7.83 L394.0,6.57 L398.76,5.43 L403.62,4.4 L408.56,3.47 L413.58,2.66 L418.69,1.95 L423.89,1.36 L429.17,0.87 L434.53,0.49 L439.98,0.22 L445.51,0.05 L451.13,0.0 L456.39,0.05 L461.59,0.22 L466.73,0.49 L471.82,0.87 L476.85,1.36 L481.82,1.95 L486.74,2.66 L491.6,3.47 L496.4,4.4 L501.15,5.43 L505.81,6.57 L510.36,7.85 L514.79,9.25 L519.12,10.79 L523.32,12.44 L527.42,14.23 L531.4,16.14 L535.27,18.18 L539.03,20.35 L542.67,22.65 L546.18,25.07 L549.53,27.61 L552.73,30.28 L555.77,33.07 L558.65,35.98 L561.38,39.01 L563.96,42.17 L566.37,45.45 L568.64,48.85 L570.74,52.37 L572.67,56.03 L574.39,59.81 L575.92,63.73 L577.24,67.77 L578.35,71.95 L579.26,76.27 L579.97,80.71 L580.48,85.29 L580.79,90.0 L580.89,94.84 L580.89,100.5 L512.47,100.5 L512.47,96.73 L512.4,94.22 L512.17,91.78 L511.79,89.42 L511.26,87.14 L510.58,84.93 L509.75,82.8 L508.77,80.74 L507.64,78.76 L506.36,76.85 L504.92,75.02 L503.35,73.27 L501.66,71.59 L499.84,69.98 L497.9,68.45 L495.84,67.0 L493.66,65.62 L491.35,64.32 L488.92,63.09 L486.37,61.94 L483.69,60.87 L480.91,59.88 L478.03,59.0 L475.06,58.22 L471.99,57.54 L468.83,56.97 L465.57,56.51 L462.22,56.14 L458.78,55.88 L455.24,55.73 L451.61,55.68 L447.7,55.71 L443.91,55.83 L440.25,56.02 L436.7,56.28 L433.26,56.62 L429.95,57.03 L426.75,57.53 L423.67,58.09 L420.71,58.73 L417.87,59.45 L415.15,60.24 L412.57,61.1 L410.11,62.03 L407.79,63.04 L405.6,64.11 L403.54,65.25 L401.62,66.47 L399.83,67.75 L398.17,69.11 L396.64,70.54 L395.25,72.03 L394.0,73.57 L392.91,75.16 L391.96,76.8 L391.15,78.5 L390.49,80.25 L389.98,82.05 L389.62,83.9 L389.4,85.8 L389.32,87.76 L389.41,89.99 L389.65,92.13 L390.07,94.19 L390.65,96.18 L391.39,98.08 L392.3,99.91 L393.37,101.65 L394.61,103.31 L396.01,104.9 L397.58,106.4 L399.29,107.84 L401.13,109.25 L403.09,110.62 L405.17,111.95 L407.37,113.24 L409.7,114.49 L412.15,115.71 L414.72,116.89 L417.41,118.03 L420.23,119.14 L423.14,120.21 L426.13,121.26 L429.18,122.29 L432.31,123.29 L435.5,124.27 L438.77,125.22 L442.11,126.16 L445.52,127.06 L449.0,127.95 L452.55,128.81 L456.14,129.67 L459.76,130.55 L463.39,131.44 L467.04,132.36 L470.71,133.29 L474.4,134.25 L478.11,135.22 L481.84,136.21 L485.59,137.22 L489.35,138.25 L493.12,139.3 L496.86,140.4 L500.59,141.53 L504.3,142.7 L507.99,143.91 L511.66,145.15 L515.31,146.44 L518.95,147.76 L522.56,149.12 L526.15,150.51 L529.7,151.96 L533.18,153.49 L536.57,155.08 L539.89,156.74 L543.14,158.48 L546.31,160.28 L549.41,162.16 L552.43,164.1 L555.37,166.12 L558.24,168.21 L561.01,170.38 L563.67,172.65 L566.22,175.02 L568.66,177.49 L570.98,180.06 L573.19,182.73 L575.28,185.5 L577.26,188.36 L579.13,191.33 L580.89,194.39 L582.5,197.57 L583.94,200.87 L585.22,204.29 L586.32,207.83 L587.26,211.5 L588.02,215.29 L588.62,219.2 L589.04,223.23 L589.3,227.39 L589.38,231.67 L589.2,238.98 L588.66,245.99 L587.77,252.72 L586.51,259.15 L584.9,265.29 L582.93,271.13 L580.59,276.69 L577.91,281.95 L574.86,286.92 L571.45,291.59 L567.73,296.0 L563.75,300.16 L559.5,304.08 L554.99,307.75 L550.22,311.17 L545.18,314.35 L539.88,317.29 L534.31,319.98 L528.48,322.42 L522.38,324.62 L516.06,326.59 L509.57,328.36 L502.89,329.91 L496.03,331.26 L489.0,332.4 L481.78,333.34 L474.39,334.07 L466.82,334.58 L459.07,334.9 L451.13,335.0 Z"/></svg></div>
<div id="kz-intro" aria-hidden="true"><div class="ki-frame"></div><div class="ki-fill"></div><div class="ki-badge"><i></i><svg class="ki-draw" viewBox="-12 -12 624 359" aria-hidden="true"><path pathLength="1" d="M10.62,329.34 L10.62,299.14 L178.59,63.23 L22.42,63.23 L22.42,5.66 L284.75,5.66 L284.75,35.86 L116.78,271.3 L288.53,271.3 L288.53,329.34 Z M451.13,335.0 L445.5,334.94 L439.92,334.77 L434.4,334.49 L428.94,334.09 L423.53,333.58 L418.18,332.96 L412.89,332.23 L407.65,331.38 L402.47,330.41 L397.35,329.34 L392.31,328.14 L387.39,326.8 L382.59,325.33 L377.91,323.71 L373.34,321.97 L368.89,320.08 L364.56,318.06 L360.35,315.9 L356.26,313.6 L352.29,311.17 L348.45,308.61 L344.79,305.91 L341.3,303.08 L337.98,300.11 L334.83,297.02 L331.85,293.79 L329.03,290.43 L326.39,286.94 L323.92,283.32 L321.62,279.56 L319.51,275.66 L317.62,271.59 L315.96,267.35 L314.52,262.95 L313.3,258.39 L312.3,253.66 L311.53,248.76 L310.97,243.7 L310.64,238.48 L310.53,233.08 L310.53,232.61 L310.53,232.13 L310.53,231.65 L310.53,231.16 L310.53,230.67 L310.53,230.17 L310.53,229.67 L310.53,229.16 L310.53,228.65 L310.53,228.13 L310.53,227.62 L310.55,227.14 L310.57,226.68 L310.6,226.24 L310.65,225.83 L310.7,225.44 L310.76,225.08 L310.83,224.73 L310.91,224.41 L311.0,224.12 L380.83,224.12 L380.74,224.41 L380.66,224.72 L380.59,225.05 L380.53,225.4 L380.48,225.77 L380.43,226.16 L380.4,226.56 L380.38,226.99 L380.36,227.43 L380.36,227.89 L380.36,228.36 L380.36,228.82 L380.36,229.27 L380.36,229.71 L380.36,230.14 L380.36,230.56 L380.36,230.97 L380.36,231.37 L380.36,231.76 L380.36,232.14 L380.44,235.11 L380.69,237.99 L381.1,240.78 L381.68,243.46 L382.42,246.06 L383.33,248.56 L384.41,250.97 L385.64,253.28 L387.05,255.5 L388.62,257.62 L390.35,259.64 L392.23,261.56 L394.27,263.38 L396.47,265.09 L398.82,266.7 L401.33,268.21 L403.99,269.61 L406.81,270.91 L409.78,272.1 L412.92,273.19 L416.18,274.18 L419.54,275.06 L423.01,275.84 L426.58,276.51 L430.26,277.08 L434.03,277.55 L437.92,277.91 L441.9,278.17 L446.0,278.33 L450.19,278.38 L452.9,278.36 L455.54,278.31 L458.12,278.23 L460.65,278.12 L463.11,277.97 L465.51,277.79 L467.84,277.57 L470.12,277.32 L472.34,277.04 L474.49,276.73 L476.59,276.38 L478.64,276.01 L480.65,275.61 L482.6,275.18 L484.52,274.72 L486.38,274.24 L488.2,273.72 L489.97,273.18 L491.69,272.61 L493.36,272.01 L494.99,271.39 L496.55,270.74 L498.06,270.06 L499.52,269.37 L500.91,268.65 L502.25,267.91 L503.54,267.14 L504.76,266.35 L505.93,265.53 L507.05,264.7 L508.1,263.83 L509.1,262.94 L510.05,262.02 L510.93,261.07 L511.76,260.1 L512.54,259.09 L513.26,258.06 L513.92,257.0 L514.52,255.91 L515.07,254.79 L515.56,253.64 L516.0,252.47 L516.39,251.26 L516.73,250.03 L517.01,248.77 L517.25,247.48 L517.43,246.17 L517.56,244.82 L517.64,243.45 L517.66,242.05 L517.58,239.55 L517.33,237.14 L516.92,234.83 L516.34,232.61 L515.6,230.49 L514.69,228.46 L513.62,226.53 L512.38,224.69 L510.97,222.94 L509.4,221.29 L507.69,219.71 L505.86,218.17 L503.9,216.69 L501.82,215.25 L499.61,213.86 L497.29,212.51 L494.84,211.22 L492.27,209.96 L489.57,208.76 L486.76,207.61 L483.84,206.48 L480.86,205.38 L477.8,204.29 L474.68,203.23 L471.48,202.18 L468.21,201.15 L464.88,200.14 L461.47,199.15 L457.99,198.18 L454.44,197.23 L450.84,196.28 L447.23,195.33 L443.59,194.37 L439.94,193.41 L436.27,192.45 L432.58,191.48 L428.87,190.5 L425.15,189.53 L421.4,188.54 L417.63,187.55 L413.87,186.54 L410.12,185.48 L406.39,184.37 L402.69,183.21 L399.0,182.01 L395.33,180.76 L391.67,179.46 L388.04,178.12 L384.43,176.72 L380.83,175.29 L377.28,173.79 L373.81,172.24 L370.41,170.62 L367.09,168.94 L363.85,167.21 L360.67,165.41 L357.58,163.54 L354.56,161.62 L351.62,159.64 L348.75,157.59 L345.97,155.46 L343.31,153.21 L340.76,150.85 L338.33,148.38 L336.01,145.8 L333.8,143.1 L331.7,140.28 L329.72,137.36 L327.85,134.32 L326.1,131.17 L324.48,127.89 L323.04,124.49 L321.77,120.95 L320.66,117.28 L319.73,113.48 L318.96,109.54 L318.37,105.47 L317.95,101.27 L317.69,96.94 L317.61,92.48 L317.71,87.73 L318.01,83.12 L318.52,78.64 L319.23,74.29 L320.14,70.07 L321.26,65.98 L322.58,62.03 L324.1,58.21 L325.82,54.52 L327.75,50.96 L329.86,47.53 L332.14,44.22 L334.58,41.04 L337.19,37.97 L339.96,35.03 L342.9,32.22 L346.0,29.52 L349.27,26.95 L352.7,24.5 L356.3,22.18 L360.03,19.97 L363.88,17.88 L367.85,15.91 L371.92,14.06 L376.11,12.33 L380.42,10.71 L384.83,9.21 L389.36,7.83 L394.0,6.57 L398.76,5.43 L403.62,4.4 L408.56,3.47 L413.58,2.66 L418.69,1.95 L423.89,1.36 L429.17,0.87 L434.53,0.49 L439.98,0.22 L445.51,0.05 L451.13,0.0 L456.39,0.05 L461.59,0.22 L466.73,0.49 L471.82,0.87 L476.85,1.36 L481.82,1.95 L486.74,2.66 L491.6,3.47 L496.4,4.4 L501.15,5.43 L505.81,6.57 L510.36,7.85 L514.79,9.25 L519.12,10.79 L523.32,12.44 L527.42,14.23 L531.4,16.14 L535.27,18.18 L539.03,20.35 L542.67,22.65 L546.18,25.07 L549.53,27.61 L552.73,30.28 L555.77,33.07 L558.65,35.98 L561.38,39.01 L563.96,42.17 L566.37,45.45 L568.64,48.85 L570.74,52.37 L572.67,56.03 L574.39,59.81 L575.92,63.73 L577.24,67.77 L578.35,71.95 L579.26,76.27 L579.97,80.71 L580.48,85.29 L580.79,90.0 L580.89,94.84 L580.89,100.5 L512.47,100.5 L512.47,96.73 L512.4,94.22 L512.17,91.78 L511.79,89.42 L511.26,87.14 L510.58,84.93 L509.75,82.8 L508.77,80.74 L507.64,78.76 L506.36,76.85 L504.92,75.02 L503.35,73.27 L501.66,71.59 L499.84,69.98 L497.9,68.45 L495.84,67.0 L493.66,65.62 L491.35,64.32 L488.92,63.09 L486.37,61.94 L483.69,60.87 L480.91,59.88 L478.03,59.0 L475.06,58.22 L471.99,57.54 L468.83,56.97 L465.57,56.51 L462.22,56.14 L458.78,55.88 L455.24,55.73 L451.61,55.68 L447.7,55.71 L443.91,55.83 L440.25,56.02 L436.7,56.28 L433.26,56.62 L429.95,57.03 L426.75,57.53 L423.67,58.09 L420.71,58.73 L417.87,59.45 L415.15,60.24 L412.57,61.1 L410.11,62.03 L407.79,63.04 L405.6,64.11 L403.54,65.25 L401.62,66.47 L399.83,67.75 L398.17,69.11 L396.64,70.54 L395.25,72.03 L394.0,73.57 L392.91,75.16 L391.96,76.8 L391.15,78.5 L390.49,80.25 L389.98,82.05 L389.62,83.9 L389.4,85.8 L389.32,87.76 L389.41,89.99 L389.65,92.13 L390.07,94.19 L390.65,96.18 L391.39,98.08 L392.3,99.91 L393.37,101.65 L394.61,103.31 L396.01,104.9 L397.58,106.4 L399.29,107.84 L401.13,109.25 L403.09,110.62 L405.17,111.95 L407.37,113.24 L409.7,114.49 L412.15,115.71 L414.72,116.89 L417.41,118.03 L420.23,119.14 L423.14,120.21 L426.13,121.26 L429.18,122.29 L432.31,123.29 L435.5,124.27 L438.77,125.22 L442.11,126.16 L445.52,127.06 L449.0,127.95 L452.55,128.81 L456.14,129.67 L459.76,130.55 L463.39,131.44 L467.04,132.36 L470.71,133.29 L474.4,134.25 L478.11,135.22 L481.84,136.21 L485.59,137.22 L489.35,138.25 L493.12,139.3 L496.86,140.4 L500.59,141.53 L504.3,142.7 L507.99,143.91 L511.66,145.15 L515.31,146.44 L518.95,147.76 L522.56,149.12 L526.15,150.51 L529.7,151.96 L533.18,153.49 L536.57,155.08 L539.89,156.74 L543.14,158.48 L546.31,160.28 L549.41,162.16 L552.43,164.1 L555.37,166.12 L558.24,168.21 L561.01,170.38 L563.67,172.65 L566.22,175.02 L568.66,177.49 L570.98,180.06 L573.19,182.73 L575.28,185.5 L577.26,188.36 L579.13,191.33 L580.89,194.39 L582.5,197.57 L583.94,200.87 L585.22,204.29 L586.32,207.83 L587.26,211.5 L588.02,215.29 L588.62,219.2 L589.04,223.23 L589.3,227.39 L589.38,231.67 L589.2,238.98 L588.66,245.99 L587.77,252.72 L586.51,259.15 L584.9,265.29 L582.93,271.13 L580.59,276.69 L577.91,281.95 L574.86,286.92 L571.45,291.59 L567.73,296.0 L563.75,300.16 L559.5,304.08 L554.99,307.75 L550.22,311.17 L545.18,314.35 L539.88,317.29 L534.31,319.98 L528.48,322.42 L522.38,324.62 L516.06,326.59 L509.57,328.36 L502.89,329.91 L496.03,331.26 L489.0,332.4 L481.78,333.34 L474.39,334.07 L466.82,334.58 L459.07,334.9 L451.13,335.0 Z"/></svg></div></div>
<canvas id="world" aria-hidden="true"></canvas>
<div class="vignette" aria-hidden="true"></div>
<div class="progress" aria-hidden="true"></div>
"""


def nav(active):
    links = "".join(
        f'<li><a href="{href}"{" aria-current=page" if key == active else ""}>{label}</a></li>'
        for key, href, label in NAV)
    return f"""<header class="nav">
  <div class="wrap">
    <a class="brand" href="/" aria-label="Ziman Sites home"><img src="/assets/wordmark.png" alt="Ziman Sites" width="795" height="82"></a>
    <nav aria-label="Main"><ul class="nav-links">{links}<li class="nav-get"><a class="btn" href="{CHECKOUT}">Get started</a></li></ul></nav>
    <div class="nav-cta">
      <a class="btn ghost" href="/#start">Send a brief</a>
      <a class="btn small" href="{CHECKOUT}">Get started</a>
      <button class="menu-btn" aria-label="Menu" aria-expanded="false"><span></span><span></span></button>
    </div>
  </div>
</header>
"""


FOOTER = f"""<footer>
  <div class="wrap">
    <div class="grid">
      <div class="reveal">
        <a class="brand" href="/"><img src="/assets/wordmark.png" alt="Ziman Sites" width="795" height="82"></a>
        <p>Custom websites, built to order.</p>
        <p style="margin-top:14px"><a href="mailto:{EMAIL}">{EMAIL}</a></p>
      </div>
      <div class="reveal"><h3>Site</h3><ul><li><a href="/">Home</a></li><li><a href="/products">Products &amp; Pricing</a></li><li><a href="/about">About &amp; Contact</a></li><li><a href="/portfolio">Portfolio</a></li><li><a href="/affiliates">Affiliate Program</a></li><li><a href="/help">Help</a></li><li><a href="/legal">Legal</a></li></ul></div>
      <div class="reveal"><h3>Founder</h3><ul><li><a href="/ryderziman">Ryder Ziman</a></li></ul></div>
      <div class="reveal"><h3>Order</h3><ul><li><a href="https://whop.com/checkout/plan_PI6FfWmjEqWBP/">Starter Website (1 page)</a></li><li><a href="https://whop.com/checkout/plan_nhAPjhAm2Hdoo/">Professional Website (2–3 pages)</a></li><li><a href="https://whop.com/checkout/plan_kayas42uF3j2w/">Premium Website (4–7 pages)</a></li><li><a href="/legal#refund">Refund policy</a></li><li><a href="/legal">Legal</a></li></ul></div>
    </div>
    <div class="base-row"><span>© <span data-year>2026</span> Ziman Sites. All rights reserved.</span><span>Payments processed securely by Whop.</span></div>
  </div>
</footer>
<script src="{THREE}"></script>
<script src="/assets/world.js" defer></script>
<script src="/assets/site.js" defer></script>
<script src="/assets/motion.js" defer></script>
<script src="/assets/founder-field.js" defer></script>
<script src="/assets/needle-field.js" defer></script>
"""


def gmail_links(html):
    """mailto: links open Gmail's compose window (new tab) with the address, subject and body filled in."""
    def fix(m):
        rest = m.group(1).replace("&amp;", "&")
        to, _, query = rest.partition("?")
        q = dict(urllib.parse.parse_qsl(query))
        params = {"view": "cm", "fs": "1", "to": to}
        if "subject" in q:
            params["su"] = q["subject"]
        if "body" in q:
            params["body"] = q["body"]
        url = "https://mail.google.com/mail/?" + urllib.parse.urlencode(params, quote_via=urllib.parse.quote)
        return f'href="{url.replace("&", "&amp;")}" target="_blank" rel="noopener"'
    return re.sub(r'href="mailto:([^"]+)"', fix, html)


def relativize(html):
    """Preview mode: flat files and relative links (index.html, products.html, assets/...)."""
    # the preview keeps loading the fonts from Google (our own font files are addressed from the site root)
    html = html.replace(f"<style>{FONTFACE}</style>", f'<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="{FONTS}" rel="stylesheet">')
    def fix(m):
        attr, url = m.group(1), m.group(2)
        path, _, frag = url.partition("#")
        frag = "#" + frag if frag else ""
        if path in EXTERNAL:
            return f'{attr}="{EXTERNAL[path]}{frag}"'
        if path.startswith("/assets/"):
            return f'{attr}="{path[1:]}{frag}"'
        if path == "/":
            return f'{attr}="index.html{frag}"'
        if path == "" and frag:
            return m.group(0)
        if "." in path.rsplit("/", 1)[-1]:
            return f'{attr}="{path.lstrip("/")}{frag}"'
        return f'{attr}="{path.strip("/")}.html{frag}"'
    return re.sub(r'(href|src|poster)="(/[^"/][^"]*|/|/#[^"]*)"', fix, html)


def bust(html):
    """Add ?v=<content hash> to /assets/ css, js and image links, so browsers never show an old cached file with a new page."""
    import hashlib
    def fix(m):
        f = ROOT / m.group(1).lstrip("/")
        return m.group(0) if not f.exists() else f'{m.group(1)}?v={hashlib.md5(f.read_bytes()).hexdigest()[:8]}"'
    return re.sub(r'(/assets/[\w./-]+\.(?:css|js|jpg|jpeg|png|webp|svg))"', fix, html)


def with_order(html, base):
    """The new pages get the order form before checkout (Ryder, Dec 2: a package went straight to checkout, no form)."""
    import hashlib
    if 'id="order-modal"' in html:
        return html
    v = lambda n: hashlib.md5((ROOT / "assets" / n).read_bytes()).hexdigest()[:8]
    add = (order_modal() + f'<link rel="stylesheet" href="{base}assets/zs-order.css?v={v("zs-order.css")}">\n'
           f'<script src="{base}assets/zs-order.js?v={v("zs-order.js")}" defer></script>\n')
    i = html.rfind("</body>")
    return html[:i] + add + html[i:] if i >= 0 else html + add


# The new home (samples/zs-home, Dec 2): "preview" = the Claude preview opens on it, linked to every page; "live" = it is
# the home page on zimansites.com too (set this when Ryder says publish); "off" = not used.
NEW_HOME = "live"
GO_LIVE = "--old-site" not in sys.argv   # the /concept design is LIVE on the real addresses (since v592, Dec 11); --old-site builds the old pages
# The Claude preview's main page is a frame holder that shows every page inside it, so moving between pages stays in
# Claude (it opens links on its main page outside Claude). False = the old way: the home itself is the main page.
PREVIEW_SHELL = True
INDEXED_DEMOS = ['joule', 'joule-shop', 'joule-lab', 'joule-story', 'joule-club', 'joule-contact', 'aurel', 'synthra', 'ember-roast', 'afterglow', 'ironpath', 'deduction']   # our own demo sites (not joule-legal, not drafts)
SWAP = {'index': 'zs-draft', 'products': 'zs-pricing', 'about': 'zs-about', 'portfolio': 'zs-portfolio', 'affiliates': 'zs-affiliates', 'help': 'zs-help', 'legal': 'zs-legal', 'ryderziman': 'zs-ryder', 'website-designs': 'zs-designs'}


def build(preview=False, theme="royal", out=None):
    th = THEMES[theme]
    if "base" in th:   # a variant of another theme: its settings, plus these extra replacements applied after the base's
        b = THEMES[th["base"]]
        th = {**b, **{k: v for k, v in th.items() if k != "replace"}, "replace": {**b["replace"], **th["replace"]}}
        th["prune"] = [n for n in th.get("prune", []) if n not in th.get("keep", [])]
    out_dir = ROOT / (out or (th["preview"] if preview else th["out"]))   # --out DIR: build into another folder (lets several builds run side by side)
    if out_dir.exists():
        shutil.rmtree(out_dir)
    shutil.copytree(ROOT / "assets", out_dir / "assets")
    for f in sorted((ROOT / "static").glob("*")):
        # folders too (e.g. static/preview: unlisted client previews, served at /preview/<name>)
        shutil.copytree(f, out_dir / f.name) if f.is_dir() else shutil.copy(f, out_dir / f.name)
    for name in th.get("prune", []):
        t = out_dir / "assets" / name
        shutil.rmtree(t) if t.is_dir() else t.unlink(missing_ok=True)
    if not preview:
        shutil.copy(ROOT / "assets" / "og-zs2.jpg", out_dir / "og-zs2.jpg")              # link-preview image
    pages = sorted((SRC / "pages").glob("*.html"))
    for page in pages:
        text = page.read_text()
        m = re.match(r"---\n(.*?)\n---\n", text, re.S)
        meta = dict(line.split(": ", 1) for line in m.group(1).splitlines())
        body = text[m.end():].replace("{{PACKAGE_FOLDERS}}", package_folders_html()).replace("{{PACKAGE_TEASER}}", package_teaser_html()).replace("{{PACKAGES}}", packages_html()).replace("{{CHECKOUT}}", CHECKOUT).replace("{{EMAIL}}", EMAIL)
        inner = nav(meta.get("nav", "")) + body + package_modal() + order_modal() + FOOTER
        if preview and page.stem == "index":
            # the preview host adds the document skeleton around its main page; it gets a short name
            html = head_tags(dict(meta, title=th.get("preview_title", "Ziman Sites Preview"))) + BODY_START + inner
        else:
            html = ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
                    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
                    + head_tags(meta) + "</head>\n<body>\n" + BODY_START + inner + "</body>\n</html>\n")
        for a, b in th["replace"].items():
            html = html.replace(a, b)
        html = gmail_links(html)
        if th.get("strip_comments"):
            html = re.sub(r"<!--(?!\[).*?-->\n?", "", html, flags=re.S)
        html = relativize(bust(html)) if preview else bust(html)   # the preview gets version tags too, so it never shows old cached files
        html = keep_title(html)
        # flat files: Vercel (cleanUrls), Netlify, Cloudflare Pages, GitHub Pages and Whop all serve
        # products.html at /products with no trailing slash
        out = out_dir / f"{page.stem}.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(lock_vh(html))
        print("built", out.relative_to(ROOT))
    # the four sample sites: standalone pages with their own branding
    for sp in sorted((SRC / "samples").glob("*.html")):
        html = gmail_links(sp.read_text().replace("{{HOME}}samples/", "" if preview else "/samples/").replace("{{HOME}}portfolio", "../portfolio.html" if preview else "/portfolio").replace("{{HOME}}newsamples/", "../newsamples/" if preview else "/newsamples/").replace("{{HOME}}", "../index.html" if preview else "/").replace("{{THREE}}", "{{ASSETS}}three.min.js").replace("{{ASSETS}}", "../assets/" if preview else "/assets/"))
        html = re.sub(r"\{\{P:([\w-]*)\}\}", lambda m: ("../" + (m.group(1) or "index") + ".html") if preview else "/" + m.group(1), html)   # links to the main site's pages
        html = re.sub(r"\{\{S:([\w-]+)\}\}", lambda m: m.group(1) + ".html" if preview else "/samples/" + m.group(1), html)   # links between the pages of a multi-page demo
        html = bust(html)
        html = keep_title(html, icons_too=False)   # the demos keep their own icons
        if not preview and sp.stem in INDEXED_DEMOS:   # Ryder, Dec 7: our own demos may show up on Google (client previews never)
            html = re.sub(r'<meta name="robots"[^>]*>\n?', "", html)
            html = html.replace("</head>", f'<link rel="canonical" href="{SITE}/samples/{sp.stem}">\n</head>', 1)
        out = out_dir / "samples" / sp.name
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(lock_vh(html))
        print("built", out.relative_to(ROOT))
    # THE REDESIGN IS THE SITE: each new page (built above as /samples/zs-*) replaces the old page at its real address,
    # with that page's search title, description, link preview and structured data, and links between the new pages
    LSWAP = dict(SWAP, index='zs-home') if NEW_HOME == 'live' else SWAP                 # what the live site's pages are made from
    PSWAP = dict(SWAP, index='zs-home') if NEW_HOME in ('preview', 'live') else SWAP    # ... and the preview's
    LINKS = lambda sw: list(sw.items()) + ([('index', 'zs-draft')] if sw['index'] != 'zs-draft' else [])   # the old home's links lead home too
    if not preview:
        for live, draft in LSWAP.items():
            m = re.match(r"---\n(.*?)\n---\n", (SRC / "pages" / f"{live}.html").read_text(), re.S)
            meta = dict(line.split(": ", 1) for line in m.group(1).splitlines())
            ht = head_tags(meta)
            seo = ht[:ht.index('<link rel="icon"')] + re.search(r'<script type="application/ld\+json">.*?</script>\n', ht, re.S).group(0)
            html = (out_dir / "samples" / f"{draft}.html").read_text()
            html = re.sub(r"<title>.*?</title>\n?", "", html, count=1, flags=re.S)
            html = re.sub(r'<meta name="(description|robots)"[^>]*>\n?', "", html)
            html = re.sub(r'<p class="draft">.*?</p>\n?', "", html, flags=re.S)
            # the drafts rename the tab to their "Draft" title once loaded (Google runs it too): use the real title instead
            html = re.sub(r'<script>document\.title=.*?</script>', lambda _: "<script>document.title=" + json.dumps(meta["title"]) + ";</script>", html)
            vp = re.search(r'<meta name="viewport"[^>]*>\n?', html)
            html = html[:vp.end()] + seo + html[vp.end():] if vp else html.replace("<head>", "<head>" + seo, 1)   # after charset and viewport
            for l2, d2 in LINKS(LSWAP):
                html = re.sub(r'href="/samples/' + d2 + r'(\.html)?([#"])', lambda mm: 'href="' + ("/" if l2 == "index" else "/" + l2) + ("" if mm.group(2) == '"' else "") + mm.group(2) if mm.group(2) == '#' else 'href="' + ("/" if l2 == "index" else "/" + l2) + '"', html)
            html = with_order(html, "/")
            (out_dir / f"{live}.html").write_text(html)
            print("live", live, "<-", draft)
        # zimansites.com/concept: the new home page design (concept 3, the DNA one). Dec 10, Ryder: "from now on, concept3
        # should be /concept and remove concept 2 completely" (concept 1 was deleted earlier). noindex until it becomes the home.
        up = out_dir / "samples" / "zs-concept3.html"
        # the other pages in the /concept design (clients/zs-redesign/make-c3pages.py -> src/samples/zs-c3-<key>.html), each
        # at zimansites.com/concept-<key> (noindex). While a page has a concept version, the menus, footer and links of
        # /concept and of every concept-<key> page lead to it (and Home to /concept); the others keep their live address.
        C3P = {"pricing": "products", "about": "about", "portfolio": "portfolio", "affiliates": "affiliates", "help": "help", "legal": "legal", "ryder": "ryderziman", "posts": "posts"}
        c3have = sorted(f.stem[6:] for f in (out_dir / "samples").glob("zs-c3-*.html"))
        c3live = {C3P[k]: k for k in c3have if k in C3P}
        if "products" in c3live:
            c3live["get-started"] = c3live["products"]   # /get-started is the Pricing page
        def c3links(html, page=False):
            html = re.sub(r'href="/samples/zs-c3-([\w-]+)(\.html)?(?=[#"])', lambda mm: 'href="/concept-' + mm.group(1), html)
            html = re.sub(r'href="/samples/zs-concept3(\.html)?(?=[#"])', 'href="/concept', html)
            if c3live:
                html = re.sub(r'href="/(' + "|".join(map(re.escape, c3live)) + r')(?=[#"?])', lambda mm: 'href="/concept-' + c3live[mm.group(1)], html)
            if page:   # the live home's address is /concept in these pages
                html = re.sub(r'href="/(?=[#"])', 'href="/concept', html)
            return html
        def lswap(html):
            for l2, d2 in LINKS(LSWAP):
                html = re.sub(r'href="/samples/' + d2 + r'(\.html)?([#"])', lambda mm: 'href="' + ("/" if l2 == "index" else "/" + l2) + (mm.group(2) if mm.group(2) == '#' else '"'), html)
            return html
        if up.exists():
            html = lswap(up.read_text())
            html = html.replace('href="/samples/zs-concept3"', 'href="/concept"')
            if c3have:
                html = c3links(html)
            (out_dir / "concept.html").write_text(with_order(html, "/"))
            print("live concept <- zs-concept3")
        for k in c3have:
            html = c3links(lswap((out_dir / "samples" / f"zs-c3-{k}.html").read_text()), page=True)
            if not re.search(r'<meta name="robots"[^>]*noindex', html):
                html = re.sub(r'<meta name="robots"[^>]*>\n?', "", html).replace("</head>", '<meta name="robots" content="noindex">\n</head>', 1)
            (out_dir / f"concept-{k}.html").write_text(with_order(html, "/"))
            print(f"live concept-{k} <- zs-c3-{k}")
        # GO LIVE (build.py --go-live): the /concept pages take over the real addresses (/, /products, /about, /portfolio,
        # /affiliates, /help, /legal, /ryderziman) with each page's real search title, description, link preview and structured
        # data, no noindex, and every link between them on the real address. /concept* then 301 to these (whop-site/server/index.js).
        if GO_LIVE and up.exists():
            addr = {"concept": "index", **{"concept-" + k: C3P[k] for k in c3have if k in C3P}}
            def golinks(html):
                html = re.sub(r'href="/concept-([\w-]+)(?=[#"?])', lambda mm: 'href="/' + C3P.get(mm.group(1), "concept-" + mm.group(1)), html)
                return re.sub(r'href="/concept(?=[#"?])', 'href="/', html)
            for name, live in addr.items():
                m = re.match(r"---\n(.*?)\n---\n", (SRC / "pages" / f"{live}.html").read_text(), re.S)
                meta = dict(line.split(": ", 1) for line in m.group(1).splitlines())
                ht = head_tags(meta)
                html = golinks((out_dir / f"{name}.html").read_text())
                own_ld = '<script type="application/ld+json">' in html.split("</head>", 1)[0]   # Ryder page: keep its own (newer) ProfilePage, no duplicate
                seo = ht[:ht.index('<link rel="icon"')] + ("" if own_ld else re.search(r'<script type="application/ld\+json">.*?</script>\n', ht, re.S).group(0))
                html = re.sub(r"<title>.*?</title>\n?", "", html, count=1, flags=re.S)
                html = re.sub(r'<meta name="(description|robots)"[^>]*>\n?', "", html)
                html = re.sub(r'<script>document\.title=.*?;', lambda _: "<script>document.title=" + json.dumps(meta["title"]).replace("</", "<\\/") + ";", html)
                vp = re.search(r'<meta name="viewport"[^>]*>\n?', html)
                html = html[:vp.end()] + seo + html[vp.end():] if vp else html.replace("<head>", "<head>" + seo, 1)
                (out_dir / f"{live}.html").write_text(html)
                if live == "products":
                    (out_dir / "get-started.html").write_text(html)
                print("GO LIVE", live, "<-", name)
    # the preview (the Claude artifact) shows the new site too: each built draft is copied onto its page at the root,
    # with links between pages, to the demos and to the assets rewritten for the root folder
    if preview:
        demos = {sp.stem for sp in (SRC / "samples").glob("*.html")}
        for live, draft in PSWAP.items():
            html = (out_dir / "samples" / f"{draft}.html").read_text()
            html = re.sub(r'<meta name="robots"[^>]*>\n?', "", html)
            html = re.sub(r'<p class="draft">.*?</p>\n?', "", html, flags=re.S)
            lm = re.match(r"---\n(.*?)\n---\n", (SRC / "pages" / f"{live}.html").read_text(), re.S)
            ltitle = dict(line.split(": ", 1) for line in lm.group(1).splitlines())["title"]
            html = re.sub(r'<script>document\.title=.*?</script>', lambda _: "<script>document.title=" + json.dumps(ltitle) + ";</script>", html)
            html = re.sub(r"<title>.*?</title>", lambda _: "<title>" + ltitle.replace("&", "&amp;") + "</title>", html, count=1, flags=re.S)
            html = html.replace("../assets/", "assets/").replace("../ryder-ziman.vcf", "ryder-ziman.vcf").replace("../images/", "images/").replace('"/assets/', '"assets/').replace("'/assets/", "'assets/").replace('"/ryder-ziman.vcf', '"ryder-ziman.vcf')
            for l2, d2 in LINKS(PSWAP):
                html = html.replace(d2 + ".html", l2 + ".html")
            html = html.replace('href="../get-started.html', 'href="products.html').replace('href="../', 'href="')
            # our copies of client sites (/work/<client>): the preview links go to our copy on zimansites.com (they used to go to the client's live site)
            html = re.sub(r'href="/work/([a-z0-9-]+)"', r'href="https://zimansites.com/work/\1" target="_blank" rel="noopener"', html)
            html = re.sub(r'href="/preview/([a-z0-9-]+)"', r'href="https://zimansites.com/preview/\1" target="_blank" rel="noopener"', html)   # the in-progress clients' current previews, likewise   # the copies are not put in the Claude preview (they are real companies' sites): the links open them on zimansites.com
            html = re.sub(r'href="([a-z0-9-]+)(#[^"]*)?"', lambda m: f'href="samples/{m.group(1)}.html{m.group(2) or ""}"' if m.group(1) in demos else m.group(0), html)
            html = with_order(html, "")
            if live == "index" and PREVIEW_SHELL:   # the home is home.html, a page like the others; index.html is the frame holder (below)
                (out_dir / "home.html").write_text(html)
                continue
            if live == "index":   # the preview host adds the document skeleton around its main page; it gets a short name
                head = re.search(r"<head>(.*?)</head>", html, re.S).group(1); body = re.search(r"<body([^>]*)>(.*)</body>", html, re.S)
                head = re.sub(r"<title>.*?</title>", "<title>" + th.get("preview_title", "Ziman Sites Preview") + "</title>", head, flags=re.S)
                head = re.sub(r'<meta (charset|name="viewport")[^>]*>\n?', "", head)
                ba = body.group(1); inner = body.group(2)
                cls = re.search(r'class="([^"]*)"', ba); ds = dict(re.findall(r'(data-[\w-]+)="([^"]*)"', ba))
                setter = "<script>" + "".join(f"document.body.setAttribute({json.dumps(k)},{json.dumps(v)});" for k, v in ds.items()) + (f"document.body.className+={json.dumps(' ' + cls.group(1))};" if cls else "") + "</script>\n"
                html = head.strip() + "\n" + setter + inner
            (out_dir / f"{live}.html").write_text(html)
        if PREVIEW_SHELL:
            # Claude opens links on the preview's main page OUTSIDE Claude (Ryder, Dec 2: "I can't see the other pages than
            # Home in the preview, another page takes me out of Claude"). So the main page (index.html) only holds a frame
            # and every page opens inside it (clients/zs-redesign/preview/). Pages link home.html instead of index.html,
            # and each carries pv-nav.js, which sends links between our pages through the holder.
            import hashlib
            pv = (ROOT / "clients" / "zs-redesign" / "preview" / "pv-nav.js").read_bytes()
            (out_dir / "assets" / "pv-nav.js").write_bytes(pv)
            tag = "assets/pv-nav.js?v=" + hashlib.md5(pv).hexdigest()[:8]
            for f in list(out_dir.glob("*.html")) + list((out_dir / "samples").glob("*.html")):
                if f.parent == out_dir and f.name == "index.html":
                    continue
                up = "../" if f.parent.name == "samples" else ""
                t = f.read_text().replace('href="index.html', 'href="home.html').replace('href="../index.html', 'href="../home.html').replace('href="/"', f'href="{up}home.html"')
                s = f'<script src="{up}{tag}"></script>\n'
                t = t.replace("</head>", s + "</head>", 1) if "</head>" in t else s + t
                f.write_text(t)
            shell = (ROOT / "clients" / "zs-redesign" / "preview" / "shell.html").read_text()
            (out_dir / "index.html").write_text(shell.replace("{{TITLE}}", th.get("preview_title", "Ziman Sites Preview")))
    # client websites (previews; portfolio copies from now on) all carry the "Built by Ryder Ziman, Ziman Sites" backlink
    sys.path.insert(0, str(ROOT / "clients")); from credit import add_credit
    for f in list((out_dir / "preview").glob("*.html")) + [w for w in (out_dir / "work").glob("*.html") if w.stem != "sports-culture"]:   # Sports Culture was handed over before this rule
        f.write_text(add_credit(f.read_text()))
    # "do not copy" (Ryder, Dec 11, after Joe): every client preview gets the copyright / no-license notice for people and AI
    # tools plus a small visible label; our demos get the notice only (clients/protect.py)
    from protect import protect
    for f in (out_dir / "preview").glob("*.html"):
        f.write_text(protect(f.read_text()))
    for d in ("samples", "newsamples"):
        for f in (out_dir / d).glob("*.html"):
            if not f.stem.startswith("zs-"):   # zs-* are drafts of our own site's pages, not demos
                f.write_text(protect(f.read_text(), visible=False, demo=True))
    # every demo (our own sample sites) gets a small "Portfolio" back button, bottom left, on computers and phones (Ryder, Dec 9)
    back = ('<a class="zs-back" href="/portfolio#every" aria-label="Back to the Ziman Sites portfolio">&larr; Portfolio</a>'
            '<style>.zs-back{position:fixed;left:calc(10px + env(safe-area-inset-left,0px));bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:2147483000;'
            'display:inline-flex;align-items:center;height:30px;padding:0 11px;border-radius:99px;background:rgba(10,12,16,.82);color:#fff!important;'
            'font:600 12px/1 system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:0;text-decoration:none!important;box-shadow:0 0 0 1px rgba(255,255,255,.22),0 8px 24px -8px rgba(0,0,0,.6);cursor:pointer;transition:opacity .2s,visibility .2s}'
            '.zs-back.zs-hide{opacity:0;visibility:hidden;pointer-events:none}@media (prefers-reduced-motion:reduce){.zs-back{transition:none}}'
            '.zs-back:hover{background:#000}@media print{.zs-back{display:none}}</style>'
            # it steps out of the way (Dec 9: it covered CTAs in smaller windows): hidden while a button, link, field or text is under it
            '<script>(function(){var b=document.querySelector(".zs-back");if(!b||!document.elementsFromPoint)return;var q=0,L=[],T=0,D=document;'
            # what could be under it: every element holding text, and every control (rebuilt every 2 s, pages change)
            'function list(){var w=D.createTreeWalker(D.body,4),n,p,S=new Set();while(n=w.nextNode())if(n.data.trim()&&(p=n.parentElement)&&!b.contains(p))S.add(p);'
            'D.querySelectorAll("a,button,input,select,textarea,[role=button]").forEach(function(e){if(e!==b)S.add(e)});L=Array.from(S);T=Date.now()}'
            'function vis(e){for(var x=e;x&&x.nodeType===1;x=x.parentElement){var c=getComputedStyle(x);if(c.display==="none"||c.visibility==="hidden"||+c.opacity<.1)return 0}return 1}'
            'function ov(a,r){return a.right>r.left-4&&a.left<r.right+4&&a.bottom>r.top-4&&a.top<r.bottom+4}'
            # on top there (or not clickable, like a label over a scene)? then it counts
            'function top(e,a,r){var x=(Math.max(a.left,r.left)+Math.min(a.right,r.right))/2,y=(Math.max(a.top,r.top)+Math.min(a.bottom,r.bottom))/2,s=D.elementsFromPoint(x,y),i,f;'
            'for(i=0;i<s.length;i++)if(s[i]!==b&&!b.contains(s[i])){f=s[i];break}if(!f||f===e||e.contains(f)||f.contains(e))return 1;return getComputedStyle(e).pointerEvents==="none"}'
            'function hit(r){var i,e,a,n,g,c;for(i=0;i<L.length;i++){e=L[i];a=e.getBoundingClientRect();if(!a.width||!ov(a,r))continue;'
            'if(e.matches("a,button,input,select,textarea,[role=button]")){if(vis(e)&&top(e,a,r))return 1;continue}'
            'for(n=e.firstChild;n;n=n.nextSibling)if(n.nodeType===3&&n.data.trim()){g=D.createRange();g.selectNodeContents(n);'
            'for(c of g.getClientRects())if(ov(c,r)&&vis(e)&&top(e,c,r))return 1}}return 0}'
            # Dec 9 (phone lag on every demo): this check reads the layout of every text element on the page, so it never runs every
            # scroll frame: at most ~5 times a second while scrolling plus once when the scroll settles, and the list is only
            # rebuilt while the page is still (it walked the whole page every 2 s mid-scroll)
            'var S=0,Z=0;function u(){q=0;if(Date.now()-T>2000&&(!T||Date.now()-S>400))list();b.classList.toggle("zs-hide",!!hit(b.getBoundingClientRect()))}'
            'function k(){if(!q){q=1;requestAnimationFrame(u)}}'
            'function s(e){if(e&&e.type==="scroll"){S=Date.now();clearTimeout(Z);Z=setTimeout(k,140);if(q||s.t)return;s.t=setTimeout(function(){s.t=0;k()},200);return}k()}'
            'addEventListener("scroll",s,{passive:true});addEventListener("resize",s);'
            'addEventListener("load",s);setInterval(function(){if(!D.hidden&&Date.now()-S>400)k()},700);s()})();</script>')
    from back import add_back
    for f in (out_dir / "work").glob("*.html"):
        f.write_text(add_back(f.read_text()))
    demos = [f for f in (out_dir / "samples").glob("*.html") if not f.stem.startswith("zs-") and f.stem != "joule-legal"]
    demos += [f for f in (out_dir / "newsamples").glob("*.html")]
    # phones: the address bar sliding in and out changes the window height mid-scroll, which made every demo's opening
    # re-measure, resize its canvas and jump (Ryder, Dec 9: "super glitchy on mobile, mainly the top part"). On touch screens
    # the height scripts see stays the full screen height (like CSS vh), and a resize only counts when the width changes.
    steady = ('<script>(function(){if(!matchMedia("(pointer:coarse)").matches)return;var W=window,d=document,h=0,'
              'g=Object.getOwnPropertyDescriptor(W,"innerHeight")||Object.getOwnPropertyDescriptor(Window.prototype,"innerHeight");'
              'function m(){var e=d.createElement("div");e.style.cssText="position:fixed;top:0;height:100lvh;width:0;visibility:hidden";'
              'if(!CSS.supports("height","100lvh"))e.style.height="100vh";(d.body||d.documentElement).appendChild(e);h=e.offsetHeight;e.remove()}'
              'try{Object.defineProperty(W,"innerHeight",{configurable:true,get:function(){if(!h&&d.documentElement)m();return h||g.get.call(W)}})}catch(x){}'
              'var a=W.addEventListener;W.addEventListener=function(t,f,o){if(t==="resize"&&f){var k=function(e){var n=W.innerWidth;if(e&&e.isTrusted&&n===k.w)return;if(n!==k.w)h=0;k.w=n;'
              '(typeof f==="function"?f.call(this,e):f.handleEvent(e))};k.w=W.innerWidth;f.__s=k;return a.call(this,t,k,o)}return a.call(this,t,f,o)};'
              'var r=W.removeEventListener;W.removeEventListener=function(t,f,o){return r.call(this,t,t==="resize"&&f&&f.__s||f,o)};'
              'a.call(W,"orientationchange",function(){h=0});'
              # canvases and 3D scenes on phones draw at 1.25x at most (an iPhone is 3x: 6x the pixels, the main cause of lag)
              'var R=Math.min(W.devicePixelRatio||1,1.25);try{Object.defineProperty(W,"devicePixelRatio",{configurable:true,get:function(){return R}})}catch(x){}})();</script>'
              # and no live background blur on phones (it re-blurs every frame over moving scenes); panels keep their tint
              '<style>@media (pointer:coarse){*,*::before,*::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}}</style>')
    for f in demos:
        t = f.read_text()
        if 'class="zs-back"' not in t and "</body>" in t:
            t = t.replace("</body>", back + "</body>", 1)
        t = add_back(t)   # the button goes back to where the visitor came from (clients/back.py)
        if "zs-steady" not in t and "<head>" in t:   # after the charset line (it must stay in the first 1024 bytes)
            sc = steady.replace("<script>", '<script id="zs-steady">', 1)
            m = re.search(r'<meta charset=[^>]*>', t[:1024], re.I)
            t = t[:m.end()] + sc + t[m.end():] if m else t.replace("<head>", "<head>" + sc, 1)
        f.write_text(t)
    if preview:   # demo pages use site-root paths (/newsamples/img/..., /assets/...) and extensionless links: in the Claude preview they are files
        for d in ("samples", "newsamples"):
            for f in (out_dir / d).glob("*.html"):
                def fx(m, here=f.parent):
                    pre, path, q = m.group(1), m.group(2), m.group(3) or ""
                    base, _, frag = path.partition("#"); frag = "#" + frag if frag else ""
                    if base.startswith("/"):
                        tgt = out_dir / base.lstrip("/"); rel = "../" + base.lstrip("/")
                    else:
                        tgt = here / base; rel = base
                    if base not in ("", "/") and "." not in base.rsplit("/", 1)[-1] and (tgt.parent / (tgt.name + ".html")).exists():
                        rel += ".html"
                    elif base == "/":
                        rel = "../home.html"
                    return pre + rel + q + frag
                t = f.read_text()
                t = re.sub(r'((?:href|src|poster)=["\']|url\(["\']?)(/(?!/)[^"\'()?#\s]*(?:#[^"\'()\s]*)?)(\?[^"\'()#\s]*)?', fx, t)
                t = re.sub(r'(href=")([a-z0-9][a-z0-9-]*(?:#[^"?]*)?)(\?[^"#]*)?(?=["#])', fx, t)
                f.write_text(t)
        for f in list(out_dir.glob("*.html")) + list((out_dir / "samples").glob("*.html")):
            t = f.read_text(); t2 = re.sub(r'(href="(?:\.\./)?newsamples/[a-z0-9-]+)(?=["#])', r'\1.html', t)
            if t2 != t: f.write_text(t2)
    if preview:   # in the Claude preview, pages are files next to each other: links inside the client copies follow that
        for f in (out_dir / "work").glob("*.html"):
            t = f.read_text(); t = re.sub(r'href="/work/([a-z0-9-]+)(#[^"]*)?"', r'href="\1.html\2"', t)
            f.write_text(t.replace('href="/portfolio#clients"', 'href="../portfolio.html#clients"').replace('href="/portfolio"', 'href="../portfolio.html"'))
    # every demo lives at /samples/<slug> (Ryder, Dec 22: "it should just be /samples for all demos"). The newer ones are still
    # written in static/newsamples; the finished site moves them over and points every link and picture there. The seven that
    # also exist in src/samples keep that version. Old /newsamples links are forwarded by whop-site/server/index.js.
    if not preview and (out_dir / "newsamples").is_dir():
        new, old = out_dir / "samples", out_dir / "newsamples"
        for f in sorted(old.glob("*.html")):
            if not (new / f.name).exists(): f.rename(new / f.name)
        (old / "img").rename(new / "img")
        shutil.rmtree(old)
        for f in out_dir.rglob("*"):
            if f.suffix in (".html", ".js", ".css", ".json", ".xml", ".txt"):
                t = f.read_text(errors="surrogateescape")
                if "newsamples/" in t: f.write_text(t.replace("newsamples/", "samples/"), errors="surrogateescape")
    # photo pages: one page per photo of Ryder, the photo filling the screen, so they can show up in Google Images
    # when someone searches "Ryder Ziman". Not in any menu; they are in the sitemap (with their images).
    if not preview:
        for slug, alt, w, h, credit in PHOTOS:
            (out_dir / f"{page_path(slug)}.html").parent.mkdir(parents=True, exist_ok=True)
            (out_dir / f"{page_path(slug)}.html").write_text(lock_vh(photo_page(slug, alt, w, h, credit)))
    if not preview:
        # our own demos are indexable (INDEXED_DEMOS); the drafts (samples/zs-*), unlisted demos, client previews (/preview)
        # and client copies (/work) stay noindex and out of the sitemap. Every page lists the pictures on it (image sitemap).
        def pics(f):
            t = f.read_text(); seen = []
            for src in re.findall(r'<img[^>]+src="(/(?:assets|images)/[^"?]+\.(?:jpe?g|png|webp))', t):
                if "/gloss/" in src or "/clients/" in src or "wordmark" in src or src in seen: continue   # never the real clients' pictures
                seen.append(src)
            return "".join(f"<image:image><image:loc>{SITE}{u}</image:loc></image:image>" for u in seen[:1000])
        urls = "".join(f"<url><loc>{SITE}{'/' if p.stem == 'index' else '/' + p.stem}</loc>{pics(out_dir / (p.stem + '.html'))}</url>" for p in pages)
        urls += "".join(f"<url><loc>{SITE}/{page_path(slug)}</loc><image:image><image:loc>{SITE}/images/ryder-ziman/{slug}.jpg</image:loc></image:image></url>"
                        for slug, alt, w, h, credit in PHOTOS)
        urls += "".join(f"<url><loc>{SITE}/samples/{d}</loc>{pics(out_dir / 'samples' / (d + '.html'))}</url>" for d in INDEXED_DEMOS)
        (out_dir / "sitemap.xml").write_text(f'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">{urls}</urlset>')
        (out_dir / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {SITE}/sitemap.xml\n")
        (out_dir / "vercel.json").write_text('{"cleanUrls": true, "trailingSlash": false}\n')
        # Netlify / Cloudflare Pages: serve each page at its clean address, and forward old links
        rules = ["/fitness-sample /samples/ironpath 301", "/ironpath-app /samples/ironpath 301", "/rexkulman /about 301", "/samples/ashgrove /portfolio 301", "/newsamples/* /samples/:splat 301"]
        rules += [f"/{p.stem}/ /{p.stem} 301" for p in pages if p.stem != "index"]
        rules += [f"/{p.stem} /{p.stem}.html 200" for p in pages if p.stem != "index"]
        rules += [f"/samples/{sp.stem} /samples/{sp.stem}.html 200" for sp in sorted((SRC / "samples").glob("*.html"))]
        (out_dir / "_redirects").write_text("\n".join(rules) + "\n")
        (out_dir / "vercel.json").write_text(json.dumps({"cleanUrls": True, "trailingSlash": False, "redirects": [
            {"source": "/newsamples/:path*", "destination": "/samples/:path*", "permanent": True},
            {"source": "/fitness-sample", "destination": "/samples/ironpath", "permanent": True},
            {"source": "/ironpath-app", "destination": "/samples/ironpath", "permanent": True}]}, indent=2) + "\n")


if __name__ == "__main__":
    args = sys.argv[1:]
    theme = args[args.index("--theme") + 1] if "--theme" in args else "royal"
    build(preview="--preview" in args, theme=theme, out=args[args.index("--out") + 1] if "--out" in args else None)
