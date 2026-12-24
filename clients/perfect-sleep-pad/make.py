"""Perfect Sleep Pad (Henry Zeifman, perfectsleeppad.com). Redesigned around his own banner video, which plays straight
from his site (never copied here). python3 clients/perfect-sleep-pad/make.py writes static/preview/perfectsleeppad.html."""
import pathlib, parts
H = pathlib.Path(__file__).parent; OUT = H.parent.parent / 'static' / 'preview'
S = 'https://www.perfectsleeppad.com'
FAQ = [
 ('Will it work on a memory foam mattress?', 'Yes. Memory foam tends to hold heat. The pad sits on top and draws the extra warmth away from you into the water.'),
 ('Does it work with an adjustable bed?', 'Yes, it works with an adjustable bed.'),
 ('How loud is it?', 'The control unit runs at about 40 decibels, close to a desktop computer fan.'),
 ('Which sizes have two temperature zones?', 'The Queen and King. Each side has its own control. The Twin, Twin XL and Double hold one temperature across the whole pad.'),
 ('Should I still use a mattress protector?', 'Yes. Put one between your mattress and the pad. If you run it more than about 25°F away from the room temperature, some condensation can form near the tubes in rare cases.'),
 ('What is the best bed heating and cooling system?', 'One that uses water circulation for precise temperature control. Unlike passive gel or air-based systems, water-based pads regulate temperature more effectively and stay comfortable and consistent throughout the night.'),
 ('How does a temperature control bed work?', 'It pumps heated or cooled water through internal channels inside the pad. That adjusts the surface temperature of the bed, helping you stay comfortable and maintain deeper sleep cycles.'),
 ('Is a water-based system safe?', 'Yes. It is designed with low-voltage components and energy-efficient technology. It is safe for everyday use and regulates temperature consistently without overheating.'),
 ('Can couples control their sides separately?', 'Yes. With Dual Zone technology in the Queen and King, each sleeper independently controls the temperature on their side of the bed.'),
 ('What if I don’t like it?', 'You have 30 days to try it. If it isn’t right for you, send it back for a full refund of the purchase price. You pay for return shipping.'),
]
faq = '\n '.join(f'<div class="q"><button type="button" aria-expanded="false">{q}<i aria-hidden="true"></i></button><div class="a"><div><p>{a}</p></div></div></div>' for q, a in FAQ)
CART = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.500 4h3l2.300 11.200h10.400L20.500 7.500H6.300"/><circle cx="9.300" cy="19.200" r="1.300"/><circle cx="16.700" cy="19.200" r="1.300"/></svg>'
WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M12 2.200a9.700 9.700 0 0 0-8.300 14.700L2.400 21.700l4.900-1.300A9.700 9.700 0 1 0 12 2.200zm0 17.700a8 8 0 0 1-4.100-1.100l-.3-.2-2.900.8.800-2.800-.2-.3A8 8 0 1 1 12 19.900zm4.400-6c-.2-.1-1.400-.7-1.600-.8-.2-.1-.4-.1-.5.100l-.8.9c-.1.200-.3.200-.5.100a6.500 6.500 0 0 1-3.200-2.800c-.2-.4.200-.4.700-1.300.1-.2 0-.3 0-.4l-.7-1.700c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.100-.6.300-.9.900-.9 2.200 0 3.500.1.200 1.700 2.700 4.200 3.700 1.600.6 2.200.7 3 .6.500-.1 1.400-.6 1.600-1.100.2-.6.2-1 .1-1.100 0-.1-.2-.2-.7-.6z"/></svg>'
HEAD = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:title" content="Perfect Sleep Pad">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="https://zimansites.com/preview/perfectsleeppad">
<meta property="og:image" content="https://zimansites.com/preview/perfectsleeppad-img/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="perfectsleeppad-img/icon.png">
<link rel="preload" href="perfectsleeppad-img/outfit.woff2" as="font" type="font/woff2" crossorigin>
<style>
{css}</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="util"><p>Free shipping<span> on every order</span></p><nav aria-label="Account"><a class="t" href="{S}/contact/" target="_blank" rel="noopener">Contact</a><a class="t" href="{S}/dealer-enquiries/" target="_blank" rel="noopener">Dealer enquiries</a><a class="t" href="{S}/my-account/" target="_blank" rel="noopener">My account</a>{cur}</nav></div>
<header class="bar">
 <nav aria-label="Products"><button class="burger" type="button" aria-label="Menu" aria-expanded="false"><span></span></button><a href="#sizes">Sleep pads</a><a href="#therapy">Therapy pads</a><a class="t" href="#how">How it works</a></nav>
 <a class="logo" href="#top" aria-label="Perfect Sleep Pad, back to the top"><img src="perfectsleeppad-img/logo-halo.webp" alt="Perfect Sleep Pad" width="402" height="330"></a>
 <nav aria-label="More"><a class="t" href="#reviews">Reviews</a><button type="button" class="abt t" aria-expanded="false" aria-controls="mega">About<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button type="button" class="wab" aria-label="Contact and WhatsApp">{wa}</button><button type="button" class="cart" aria-label="Open the cart">{cart}<b class="cq" aria-hidden="true"></b></button><a class="btn" href="#sizes">Shop pads</a></nav>
<div class="mega" id="mega"><div class="wrap">{lists}</div></div>
<div class="sheet"><a href="#sizes">Sleep pads</a><a href="#therapy">Therapy pads</a><a href="#parts">Parts and extras</a><a href="#how">How it works</a><a href="#reviews">Reviews</a><a class="btn" href="#sizes">Shop pads</a><div class="sl">{lists}</div></div>
</header>
<main id="main">
'''
FOOT = '''</main>
<footer id="contact"><div class="wrap cols">
 <div><img class="logo2" src="perfectsleeppad-img/logo-halo.webp" alt="Perfect Sleep Pad" width="172" height="141" loading="lazy"><p>2501 Broadway, Buffalo, NY 14227, USA<br>5787 Steeles Ave W, North York, ON M9L 2W3, Canada</p><p><a href="tel:+18885357446">1-888-535-7446</a></p><p><a href="mailto:info@perfectsleeppad.com">info@perfectsleeppad.com</a></p>{soc}</div>
 {lists}
</div><div class="wrap fin"><p>© 2026 The Perfect Sleep Pad. All rights reserved.</p>{pay}</div></footer>
<div class="wa"><div class="hub" role="dialog" aria-label="Contact Perfect Sleep Pad"><button type="button" class="wh">{wa}<span>WhatsApp<small>Chat with us from your phone</small></span></button><button type="button" class="ch"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.500h16v11H11l-4.500 3.500v-3.500H4z" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linejoin="round"/></svg><span>Live chat<small>Type to us right here</small></span></button><a href="tel:+18885357446"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.500 4 10 8.500 8 10.500a11 11 0 0 0 5.500 5.500l2-2 4.500 2.500c0 2-1.500 3.500-3.500 3.500C10 19.500 4.500 14 4 7.500 4 5.500 5.500 4 7.500 4z" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linejoin="round"/></svg><span>1-888-535-7446<small>Call us</small></span></a><p role="status"></p></div><button type="button" class="wo" aria-expanded="false">{wa}<span>WhatsApp</span></button></div>
<div class="scrim"></div>
<aside class="drawer" role="dialog" aria-modal="true" aria-label="Your cart" tabindex="-1"><div class="dt"><h2>Your cart</h2><button type="button" class="dx" aria-label="Close the cart"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div>
 <div class="dl"><ul></ul><p class="de">Nothing in here yet.</p></div>
 <div class="db"><div class="dc">{cur}<p>Subtotal<strong class="roll sbt"></strong></p></div><p class="ds">Free shipping. 30 days to change your mind.</p><button type="button" class="btn co">Check out</button><p class="dn" role="status"></p><button type="button" class="lnk rm">See the reminder email for this cart</button></div></aside>
<dialog class="note" aria-label="Cart reminder email"><button type="button" class="nx" aria-label="Close the email"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
 <div class="nb"><p class="nt">Sample reminder email. Sent automatically when someone leaves without buying. The timing and the wording are yours to choose.</p>
 <div class="ns"><p><b>Perfect Sleep Pad</b> info@perfectsleeppad.com</p><p>You left something in your cart</p></div>
 <div class="nm3"><img src="perfectsleeppad-img/logo.webp" alt="Perfect Sleep Pad" width="150" height="119"><h2>Your cart is still here.</h2><p>We saved everything you picked, so you can finish whenever you’re ready.</p><ul></ul><p class="ntot"><span>Subtotal</span><strong></strong></p><button type="button" class="btn">Go back to my cart</button><p class="nf">Free shipping. 30 days to try it, or your money back.</p>
 <blockquote>“Best deep sleep ever with temperature control for both heating and cooling.”<cite>Steven Strickland</cite></blockquote><p>Not sure which size or zone you need? Reply to this email or call <span class="nw">1-888-535-7446</span>.</p><p class="nu">The Perfect Sleep Pad, 2501 Broadway, Buffalo, NY 14227<br><span>Unsubscribe</span></p></div></div></dialog>
<dialog class="play" aria-label="Video"><button type="button" aria-label="Close the video"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button><div></div></dialog>
<script>
{js}</script>
</body>
</html>
'''
def page(name, title, desc, body):
    h = HEAD.replace('{title}', title).replace('{desc}', desc).replace('{cart}', CART).replace('{wa}', WA).replace('{cur}', parts.CUR).replace('{lists}', parts.lists()).replace('{S}', S).replace('{css}', (H / 'site.css').read_text())
    f = FOOT.replace('{cur}', parts.CUR).replace('{lists}', parts.lists()).replace('{soc}', parts.SOCIAL).replace('{pay}', parts.PAY).replace('{S}', S).replace('{wa}', WA).replace('{js}', (H / 'site.js').read_text().replace('__GOODS__', parts.GOODS))
    (OUT / name).write_text(h.replace('<body>', '<body id="top">') + body + f); print(name, (OUT / name).stat().st_size)
body = (H / 'home.html').read_text()
for k, v in parts.BLOCKS.items(): body = body.replace('{{' + k + '}}', v)
page('perfectsleeppad.html', 'Bed Cooling and Heating System | Perfect Sleep Pad', 'Water-based bed cooling and heating from 55°F to 118°F. Dual zone control on Queen and King, free shipping and a 30-day money-back guarantee.', body.replace('{{FAQ}}', faq).replace('{{WA}}', WA))
