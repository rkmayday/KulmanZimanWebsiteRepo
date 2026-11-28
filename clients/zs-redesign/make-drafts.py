"""Ziman Sites redesign: writes the draft pages (src/samples/zs-*.html) with one shared frame (head, loader, menu, footer).
The home draft (src/samples/zs-draft.html) is hand-written; this script also keeps its menu pointing at the other drafts.
Run: python3 clients/zs-redesign/make-drafts.py, then build.py. Drafts live at /samples/zs-<page> (noindex, unlinked)."""
import json
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
J = lambda d: json.dumps(d, separators=(',', ':'))
def K(d, m=None, at=None):
    return f" data-k='{J(d)}'" + (f" data-km='{J(m)}'" if m else '') + (f' data-at="{at}"' if at else '')

DRAFTS = {'pricing': 'zs-pricing'}                     # pages that have a draft so far (the menu links to them; the rest go to the live pages)
def link(page):            # page: 'pricing' | 'portfolio' | 'about' | 'help' | 'start' | 'legal' | 'home'
    if page == 'home': return '{{S:zs-draft}}'
    if page in DRAFTS: return '{{S:' + DRAFTS[page] + '}}'
    return '{{P:' + {'pricing': 'products', 'start': 'get-started', 'ryder': 'ryderziman'}.get(page, page) + '}}'
def nav(cur):
    items = [('pricing', 'Pricing'), ('portfolio', 'Portfolio'), ('about', 'About'), ('help', 'Help')]
    lis = ''.join(f'<li><a href="{link(k)}"{" aria-current=page" if k == cur else ""}>{n}</a></li>' for k, n in items)
    every = [('home', 'Home'), ('pricing', 'Pricing'), ('portfolio', 'Portfolio'), ('about', 'About'), ('affiliates', 'Affiliates'), ('help', 'Help'), ('legal', 'Legal')]
    drawer = ''.join(f'<a href="{link(k)}"{" aria-current=page" if k == cur else ""}>{n}</a>' for k, n in every)
    return f'''<header class="nav"><div class="wrap">
  <a class="brand" href="{link('home')}" aria-label="Ziman Sites home"><img src="{{{{ASSETS}}}}wordmark.png" alt="Ziman Sites" width="795" height="82"></a>
  <nav aria-label="Main"><ul>{lis}</ul></nav>
  <div class="nav-r"><button class="gear" data-open-settings aria-label="Settings"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></button><a class="btn top-cta" href="{link('start')}">Get started</a><button class="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span></button></div>
</div></header>
<nav class="drawer" aria-label="All pages">{drawer}<button class="drawer-set" data-open-settings>Settings</button><a class="btn" href="{link('start')}">Get started</a></nav>
<div class="setp" role="dialog" aria-modal="true" aria-label="Settings" hidden><div class="setp-in"><div class="setp-hd"><h2>Settings</h2><button class="setp-x" aria-label="Close settings">×</button></div><p class="set-k">Look</p><div class="set-row"><span><b>Theme</b><small>Black is the default</small></span><div class="seg" role="group" aria-label="Theme"><button data-theme="dark">Black</button><button data-theme="light">White</button></div></div><div class="set-row"><span><b>Text size</b><small>Bigger text on every page</small></span><div class="seg" role="group" aria-label="Text size"><button data-size="m">A</button><button data-size="l">A+</button><button data-size="xl">A++</button></div></div><p class="set-k">Motion</p><div class="set-row"><span><b>Custom cursor</b><small>A dot that inverts what it passes over</small></span><button class="set-sw" data-set="cursor" role="switch" aria-checked="false" aria-label="Custom cursor"><i></i></button></div><div class="set-row"><span><b>3D scene</b><small>The chrome logo and the showroom. Off saves battery</small></span><button class="set-sw" data-set="three" role="switch" aria-checked="false" aria-label="3D scene"><i></i></button></div><div class="set-row"><span><b>Animations</b><small>Titles flying in, floating, reveals</small></span><button class="set-sw" data-set="motion" role="switch" aria-checked="false" aria-label="Animations"><i></i></button></div><div class="set-row"><span><b>Smooth scrolling</b><small>Gentle glide on a mouse wheel or trackpad</small></span><button class="set-sw" data-set="smooth" role="switch" aria-checked="false" aria-label="Smooth scrolling"><i></i></button></div><button class="btn ghost setp-reset">Reset to defaults</button><p class="set-note">Saved on this device.</p></div></div>'''
TOGGLES = ('<button class="tg" data-tg="light" aria-pressed="false" aria-label="White mode"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><span class="lbl">White mode</span><span class="sw"></span></button>'
           '<button class="tg" data-tg="cursor" aria-pressed="true" aria-label="Custom cursor"><svg viewBox="0 0 24 24"><path d="M5 3l14 7-6 2-2 6z"/></svg><span class="lbl">Custom cursor</span><span class="sw"></span></button>')
def foot():
    links = ''.join(f'<a href="{link(k)}">{n}</a>' for k, n in [('pricing', 'Pricing'), ('portfolio', 'Portfolio'), ('about', 'About'), ('ryder', 'Ryder Ziman'), ('help', 'Help'), ('legal', 'Legal')])
    return f'<footer><div class="wrap"><span>© Ziman Sites</span><nav>{links}</nav></div></footer>'
def page(title, desc, body, css='', name='page'):
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="{desc}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#050506">
<title>{title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{{{{ASSETS}}}}zs-draft.css">
{('<style>' + css + '</style>') if css else ''}
</head>
<body>
<script>document.documentElement.classList.add('loading');</script>
<div class="ld" role="status" aria-live="polite"><div class="ld-in"><img src="{{{{ASSETS}}}}wordmark.png" alt="Ziman Sites" width="795" height="82"><p class="ld-pct"><span class="ld-n">0</span><small>%</small></p><div class="ld-bar"><i></i></div><p class="ld-note">Loading the experience</p></div></div>
<div class="zs-bg" aria-hidden="true"></div>
{nav(name)}
<main>
{body}
</main>
{foot()}
<p class="draft">Draft · {name}</p>
<script src="{{{{THREE}}}}" defer></script>
<script src="{{{{ASSETS}}}}zs-draft.js" defer></script>
<script src="{{{{ASSETS}}}}smooth.js" defer></script>
<script src="{{{{ASSETS}}}}zs-draft-page.js" defer></script>
</body>
</html>
'''

# ---------------- Pricing ----------------
WHOP = {'starter': 'https://whop.com/checkout/plan_PI6FfWmjEqWBP/', 'professional': 'https://whop.com/checkout/plan_nhAPjhAm2Hdoo/', 'premium': 'https://whop.com/checkout/plan_kayas42uF3j2w/'}
TIERS = [('starter', 'Starter', 284, '1 page', '1-page interactive website', 'A single page that introduces your business and gets people in touch.'),
         ('professional', 'Professional', 568, '2–3 pages', '2–3-page interactive website', 'A home page plus your services and a contact or booking page.'),
         ('premium', 'Premium', 994, '4–7 pages', '4–7-page interactive website', 'A full business site: services, about, gallery, pricing and more.')]
EVERY = ['Interactive, animated website experience', 'Mobile-friendly design tailored to your industry', 'Three rounds of refinement with you',
         'Fast turnaround: on time, or a full refund', 'First-year domain paid by us when under $20', 'Fully handed over to you: yours to own',
         'Tool connections included: forms, bookings, checkout and more']
TOOLS = [('Contact &amp; quote forms', 'Messages go straight to your email inbox.', '<path d="M4 5h16v12H8l-4 3z"/><path d="M8 10h8M8 13h5"/>'),
         ('Bookings', 'A Calendly or Cal.com booking calendar, right on your page.', '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
         ('Payments', 'Checkout buttons through Whop or Stripe.', '<rect x="2" y="6" width="20" height="13" rx="2"/><path d="M2 10h20M6 15h4"/>'),
         ('Email sign-ups', 'A newsletter form connected to Mailchimp or Kit.', '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
         ('Maps, reviews &amp; video', 'Google Maps, Google reviews, YouTube or Instagram content.', '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
         ('Smart page setup', 'Clean page addresses, redirects and spam protection for forms.', '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M9 12l2 2 4-4"/>')]
PRICING_CSS = '''
/* pricing draft */
.pr-hero{min-height:calc(100 * var(--vh, 1vh));display:grid;align-items:center;padding-block:calc(var(--navh) + 30px) 50px;position:relative}
.pr-hero h1{font-size:clamp(2.6rem,min(6.4vw,11vh),6.4rem);max-width:12ch}
.pr-hero .col{max-width:min(600px,52%)}
.pick{margin-top:30px;padding:24px;border-radius:24px;background:var(--glass);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px var(--line);display:grid;gap:16px}
.pick label{display:flex;justify-content:space-between;align-items:baseline;font-weight:600}
.pick label output{font:500 12px var(--m);letter-spacing:.16em;text-transform:uppercase;color:var(--mut)}
.pick input{width:100%;accent-color:#fff;height:24px}
.ticks7{display:flex;justify-content:space-between;font:500 11px var(--m);color:var(--mut);padding:0 4px;margin-top:-8px}
.pick-out{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:14px}
.pick-out b{display:block;font:800 clamp(2.6rem,5vw,4rem)/1 var(--d);letter-spacing:-.05em;font-variant-numeric:tabular-nums}
.pick-out > div > span{font:500 11px var(--m);letter-spacing:.16em;text-transform:uppercase;color:var(--mut)}
.pick-out b span{font:inherit;letter-spacing:inherit;color:inherit}
@media (max-width:760px){.pr-hero .col{max-width:none}.pr-hero{align-items:end}}
.tiers-sec{padding-block:calc(var(--navh) + 30px) 80px}
.tiers-sec h2,.inc h2,.tools h2{font-size:clamp(2.2rem,5vw,4.4rem);text-align:center}
.tiers-sec .lede,.tools .lede{text-align:center;margin:16px auto 0}
.tier .pop{position:absolute;right:18px;top:18px;padding:6px 11px;border-radius:99px;background:#fff;color:#050506;font:700 10px/1 var(--m);letter-spacing:.14em;text-transform:uppercase}
.tier .sub{color:var(--mut);font-size:.94rem}
.fine{text-align:center;color:var(--mut);font-size:.86rem;max-width:72ch;margin:26px auto 0}
.fine a,.note a{color:#fff}
.inc{padding-block:80px}
.inc-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;margin-top:40px}
@media (max-width:760px){.inc-grid{grid-template-columns:minmax(0,1fr)}}
.inc-card{padding:28px;border-radius:26px;background:var(--glass);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px var(--line)}
.inc-card h3{font-size:1.3rem;letter-spacing:-.02em;margin-bottom:16px;display:flex;align-items:center;gap:12px}
.inc-card h3 i{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:14px;background:#fff;color:#050506}
.inc-card.no h3 i{background:transparent;color:#fff;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.5)}
.inc-card ul{list-style:none;margin:0;padding:0;display:grid;gap:12px;color:rgba(255,255,255,.82)}
.inc-card li{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px}
.inc-card li::before{content:"";width:6px;height:6px;margin-top:9px;border-radius:50%;background:#fff;box-shadow:0 0 10px #fff}
.inc-card.no li::before{background:transparent;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.5)}
.step .when{display:block;margin-top:6px;font:500 11px var(--m);letter-spacing:.14em;text-transform:uppercase;color:#fff}
.note{margin-top:18px;padding:16px 18px;border-radius:16px;font-size:.92rem;color:var(--mut);box-shadow:inset 0 0 0 1px var(--line)}
.note b{color:#fff}
.tools{padding-block:80px}
.tgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:40px}
@media (max-width:900px){.tgrid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:560px){.tgrid{grid-template-columns:minmax(0,1fr)}}
.tool{position:relative;padding:26px;border-radius:24px;background:var(--glass);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px var(--line);display:grid;gap:10px;align-content:start;overflow:hidden;transition:transform .5s cubic-bezier(.2,.8,.2,1),box-shadow .4s}
.tool::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .4s;background:radial-gradient(260px circle at var(--lx,50%) var(--ly,50%),rgba(255,255,255,.12),transparent 60%)}
@media (hover:hover){.tool:hover{transform:translateY(-6px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.45)}.tool:hover::after{opacity:1}}
.tool .n{font:500 11px var(--m);letter-spacing:.14em;color:var(--mut)}
.tool svg{width:34px;height:34px;fill:none;stroke:#fff;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.tool h3{font-size:1.15rem;letter-spacing:-.02em}
.tool p{color:var(--mut);font-size:.94rem}
.tools .note{max-width:820px;margin:24px auto 0}
'''
def pricing():
    def tier(i, k, name, price, size, line, desc):
        items = ''.join(f'<li>{x}</li>' for x in [line] + EVERY)
        best = ' best' if k == 'professional' else ''
        pop = '<span class="pop">Most popular</span>' if k == 'professional' else ''
        cls = 'btn' if k == 'professional' else 'btn ghost'
        return (f'<div class="tier rv{best}" style="--dl:{i * .1:.1f}s">{pop}<small>{size}</small><h3>{name}</h3><p class="amt"><sup>$</sup>{price}<span>once</span></p>'
                f'<p class="sub">{desc}</p><ul>{items}</ul><a class="{cls}" href="{WHOP[k]}">Choose {name} · ${price}</a></div>')
    tiers = ''.join(tier(i, *t) for i, t in enumerate(TIERS))
    tools = ''.join(f'<div class="tool rv" style="--dl:{i * .06:.2f}s"><span class="n">{i + 1:02d}</span><svg viewBox="0 0 24 24" aria-hidden="true">{svg}</svg><h3>{t}</h3><p>{d}</p></div>' for i, (t, d, svg) in enumerate(TOOLS))
    body = f'''<section class="ch pr-hero"{K({"lx": .27, "ly": 0, "ls": .5, "lrx": .12, "lry": -.6, "dust": .5}, {"lx": 0, "ly": .3, "ls": .5})}>
  <div class="lslot r" aria-hidden="true"></div>
  <div class="wrap"><div class="col">
    <p class="k">Pricing</p>
    <h1 data-split>Three packages. Honest prices.</h1>
    <p class="lede" style="margin-top:20px">One clear price, paid once. Nothing hidden in the small print.</p>
    <div class="pick" id="pick">
      <label for="pages">How many pages do you need? <output id="pages-o">1 page</output></label>
      <input id="pages" type="range" min="1" max="7" step="1" value="1">
      <div class="ticks7" aria-hidden="true"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span></div>
      <div class="pick-out"><div><span id="pick-name">Starter</span><b>$<span id="pick-price">284</span></b></div><a class="btn" id="pick-go" href="{WHOP['starter']}">Choose Starter</a></div>
    </div>
  </div></div>
</section>

<section class="tiers-sec wrap"{K({"lx": 0, "ly": .62, "ls": .3, "lry": 5.6, "lo": 0, "dust": .35})}>
  <p class="k" style="display:flex;justify-content:center">The packages</p>
  <h2 style="margin-top:14px" data-split>Pick a size. Pay once.</h2>
  <p class="lede">Every package gets custom design, motion, mobile polish and three rounds of refinement.</p>
  <div class="tiers">{tiers}</div>
  <p class="fine">One-time payment, no subscription. Hosting and maintenance after delivery are not included. Domains costing $20 or more carry a 20% markup on the registrar's cost. Extras like domain fees or more pages are quoted first and paid by a separate Whop invoice. See the <a href="{link('legal')}">terms</a>.</p>
</section>

<section class="inc wrap"{K({"lx": 0, "ly": .62, "ls": .3, "lry": 5.6, "lo": 0, "dust": .35})}>
  <p class="k" style="display:flex;justify-content:center">What's in the price</p>
  <h2 style="margin-top:14px" data-split>No surprises.</h2>
  <div class="inc-grid">
    <div class="inc-card rv"><h3><i>✓</i>Included</h3><ul><li>The design and code for your website</li><li>All three stages: concept, iteration, final delivery</li><li>Domain registration once you approve our quote</li><li>First year of the domain paid by us if under $20.00 USD</li></ul></div>
    <div class="inc-card no rv" style="--dl:.1s"><h3><i>–</i>Not included</h3><ul><li>Hosting. You choose where the site lives</li><li>Maintenance and updates after final delivery</li><li>Domain renewal after the first year</li><li>Domains costing $20 or more carry a 20% markup on the registrar's cost, paid by a separate Whop invoice once you approve the quote</li></ul></div>
  </div>
</section>

<section class="ch" id="process"{K({"lx": .27, "ly": 0, "ls": .5, "lrx": .2, "lry": -.45}, {"lx": 0, "ly": .29, "ls": .32})}>
  <div class="lslot r" aria-hidden="true"></div>
  <div class="wrap"><div class="col">
    <p class="k">Our refinement process</p>
    <h2 class="sw" data-sw>Three rounds to get your site exactly right.</h2>
    <div class="steps3">
      <div class="step" data-step="0"><em>01</em><span><b>Initial concept</b>Once we have your specifications, we develop a first draft for your review.<i class="when" style="font-style:normal">You reply within 72h</i></span></div>
      <div class="step" data-step="1"><em>02</em><span><b>Second iteration</b>We build your first round of feedback into a refined second version.<i class="when" style="font-style:normal">You reply within 72h</i></span></div>
      <div class="step" data-step="2"><em>03</em><span><b>Final delivery</b>After your final round of revisions, we polish and deliver the completed project.<i class="when" style="font-style:normal">Delivered on time, guaranteed</i></span></div>
    </div>
    <p class="note"><b>Full refund if we miss the deadline.</b> Applies when you reply to each feedback request within 72 hours. <a href="{link('legal')}#refund">Refund policy</a></p>
  </div></div>
</section>

<section class="tools wrap"{K({"lx": 0, "ly": .62, "ls": .3, "lry": 6.2, "lo": 0, "dust": .35})}>
  <p class="k" style="display:flex;justify-content:center">Tool connections</p>
  <h2 style="margin-top:14px" data-split>The tools you need, included.</h2>
  <p class="lede">Every package includes connecting these proven tools to your website, at no extra cost. Each tool runs on your own account, under its own terms and fees.</p>
  <div class="tgrid">{tools}</div>
  <p class="note"><b>What we don't build:</b> user accounts or logins, member areas, custom databases that store your customers' details, admin dashboards, or full online stores with inventory. <a href="{link('legal')}#scope">Scope of work</a></p>
</section>

<section class="cta"{K({"lx": 0, "ly": .16, "ls": .62, "lry": 6.28, "dust": .6}, {"ly": .2}, at='last')}>
  <div class="lslot " aria-hidden="true"></div>
  <div class="wrap"><p class="k" style="display:flex;justify-content:center;margin-bottom:16px">Need something else?</p><h2 data-split>Bigger projects, scoped to you.</h2><p class="lede" style="margin:20px auto 0;text-align:center">Need more than seven pages, or something that is not on our list? Tell us what you need and we will let you know if we can build it, and quote it.</p>
    <div class="actions"><a class="btn" href="{link('start')}">Get a custom quote</a><a class="btn ghost" href="{{{{P:}}}}#start">Send a website brief</a></div></div>
</section>
<script>
// pricing: the page slider picks the package and its price; tool cards light up under the pointer
document.addEventListener('DOMContentLoaded', () => {{
  const T = {J([[n, p, WHOP[k]] for k, n, p, *_ in TIERS])}, r = document.getElementById('pages'), $ = id => document.getElementById(id);
  let shown = 284;
  const upd = () => {{ const n = +r.value, t = n === 1 ? T[0] : n <= 3 ? T[1] : T[2]; $('pages-o').textContent = n + (n > 1 ? ' pages' : ' page');
    $('pick-name').textContent = t[0]; $('pick-go').textContent = 'Choose ' + t[0]; $('pick-go').href = t[2];
    const from = shown, to = t[1], t0 = performance.now(); shown = to;
    const step = now => {{ const k = Math.min(1, (now - t0) / 500), e = 1 - Math.pow(1 - k, 3); $('pick-price').textContent = Math.round(from + (to - from) * e); if (k < 1) requestAnimationFrame(step); }}; requestAnimationFrame(step); }};
  r.addEventListener('input', upd); upd();
  if (matchMedia('(hover: hover)').matches) document.querySelectorAll('.tool').forEach(c => c.addEventListener('pointermove', e => {{ const b = c.getBoundingClientRect(); c.style.setProperty('--lx', e.clientX - b.left + 'px'); c.style.setProperty('--ly', e.clientY - b.top + 'px'); }}));
}});
</script>'''
    return page('Ziman Sites — Pricing Draft', 'Draft of the new Ziman Sites pricing page.', body, PRICING_CSS, 'pricing')

(ROOT / 'src/samples/zs-pricing.html').write_text(pricing())
print('wrote zs-pricing')

# the home draft's menu points at the drafts that exist
h = ROOT / 'src/samples/zs-draft.html'; s = h.read_text()
a = s.index('<header class="nav">'); b = s.index('<main>', a)     # the header, the phone menu and the settings panel, all replaced in one go
s = s[:a] + nav('home') + '\n' + s[b:]
a = s.index('<footer>'); b = s.index('</footer>', a) + len('</footer>')
s = s[:a] + foot() + s[b:]
s = s.replace('<a class="btn ghost" href="{{P:products}}">See pricing</a>', f'<a class="btn ghost" href="{link("pricing")}">See pricing</a>')
h.write_text(s)
print('updated zs-draft menu')
