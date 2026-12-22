"""Everything his current home page has that needs more than one line: products, reviews, videos, articles, links.
All names, prices (his USD and CAD), quotes and claims come from perfectsleeppad.com (read Dec 22)."""
import json
S = 'https://www.perfectsleeppad.com'; I = 'perfectsleeppad-img/'
def ext(u, t, c=''): return f'<a{c and f" class={chr(34)}{c}{chr(34)}"} href="{u if u.startswith("http") else S + u}" target="_blank" rel="noopener">{t}</a>'
# id: name, usd, cad, picture, his page
G = {
 'single': ('Sleep pad, Single', 600, 850, 'single.webp', '/perfect-sleep-pad-single/'), 'twin': ('Sleep pad, Twin', 660, 950, 'single.webp', '/perfect-sleep-pad-twin/'),
 'xl': ('Sleep pad, Twin XL', 700, 990, 'single.webp', '/perfect-sleep-pad-twin-xl/'), 'dbl': ('Sleep pad, Double', 860, 1150, 'single.webp', '/perfect-sleep-pad-double/'),
 'queen': ('Sleep pad, Queen', 1200, 2000, 'dual.webp', '/perfect-sleep-pad-queen/'), 'king': ('Sleep pad, King', 1500, 2150, 'dual.webp', '/perfect-sleep-pad-king/'),
 'unit': ('Control unit only', 550, 750, 'unit.webp', '/replacement-control-unit-2/'), 'tube': ('Extension tube', 48, 58, 'x-tube.webp', '/extension-tube/'),
 'split': ('Splitter', 100, 120, 'x-split.webp', '/splitter/'), 'multi': ('Multi-use pad', 100, 140, 'multi.webp', '/multi-use-pad/'),
 'r-single': ('Replacement pad, Single', 300, 330, 'x-pad.webp', '/replacement-pad-single/'), 'r-twin': ('Replacement pad, Twin', 300, 350, 'x-pad.webp', '/replacement-pad-twin/'),
 'r-xl': ('Replacement pad, Twin XL', 300, 375, 'x-pad.webp', '/replacement-pad-twin-xl/'), 'r-full': ('Replacement pad, Full', 350, 450, 'x-pad.webp', '/full-replacement-pad/'),
 'r-queen': ('Replacement pad, Queen', 400, 500, 'x-pad.webp', '/replacement-pad-queen/'), 'r-king': ('Replacement pad, King', 465, 580, 'x-pad.webp', '/replacement-pad-king/'),
 'lumbar': ('Lumbar belt', 180, 210, 'lumbar.webp', '/lumbar-belt/'), 'knee': ('Knee pad', 160, 180, 'knee.webp', '/knee-pad/'), 'foot': ('Foot pad', 120, 175, 'foot.webp', '/foot-pad/'),
}
def money(k): u, c = (G[k][1], G[k][2]) if isinstance(k, str) else k; return f'<span class="mny" data-usd="{u}" data-cad="{c}">${u:,.0f}</span>' if u == int(u) else f'<span class="mny" data-usd="{u}" data-cad="{c}">${u:,.2f}</span>'
def add(k, t='Add to cart', c='btn'): return f'<button type="button" class="{c} add" data-id="{k}">{t}</button>'
GOODS = json.dumps(G, separators=(',', ':'))

CUR = '<div class="tabs cur" role="group" aria-label="Currency"><i class="lens" aria-hidden="true"></i><button type="button" data-c="usd" aria-pressed="true">USD</button><button type="button" data-c="cad" aria-pressed="false">CAD</button></div>'

ABOUT = [('Learn', [('/how-it-works-benefits-of-the-perfect-sleep-pad-vs-chili-technology/', 'How the sleep pad works'), ('/how-it-works-perfect-hot-and-cold-therapy-pads/', 'How therapy pads work'), ('/insomnia-cures-faqs/', 'Questions and answers'), ('/cooling-pad-heating-pad-the-perfect-sleep-pad/', 'Reviews'), ('/the-perfect-sleep-pad-news/', 'Articles')]),
 ('Support', [('/wp-content/uploads/2020/02/PSP-Manual.pdf', 'Download the manual'), ('/how-to-sync-my-remote-with-my-perfect-sleep-pad/', 'Sync your remote'), ('/mattress-cooling-system/', 'Register your product'), ('/natural-sleep-remedies/', 'Guarantee and warranty'), ('/contact/', 'Contact')]),
 ('Shop', [('/sleeping-pads/', 'Sleep systems'), ('/therapy-pads/', 'Therapy pads'), ('/all-product/', 'All products'), ('/cart/', 'Cart'), ('/my-account/', 'My account')]),
 ('Company', [('/about-us/', 'About us'), ('/dealer-enquiries/', 'Dealer enquiries'), ('/affiliates/', 'Affiliates'), ('/privacy-policy/', 'Privacy policy'), ('/terms-and-conditions/', 'Terms')])]
def lists(h='h3'): return ''.join(f'<div><{h}>{t}</{h}><ul>' + ''.join(f'<li>{ext(u, n)}</li>' for u, n in L) + '</ul></div>' for t, L in ABOUT)

# videos, in his order (his Nathalie Niddam video is gone from YouTube, so it is left out)
V = [('vosqhuTjzLY', 'unit.webp', 'What is the Perfect Sleep Pad?', 'And how it can help'), ('fgLw_TybzsE', 'v-greg.webp', 'Greg', 'Customer, Toronto, Ontario'), ('fvVObpxrcFI', 'v-robert.webp', 'Robert Workman', 'President of Wildcat Mattress'),
 ('j82SmOTVw0c', 'jack.webp', 'Jack Burke', 'Professional cyclist'), ('FSSZSCakeu8', 'v-rachel.webp', 'Rachel Baribeau', 'Perfect Sleep, a Sunday Soul episode'), ('LOYJ0Dfu7_g', 'v-pillars.webp', 'The Ten Pillars of Good Sleep', 'Full talk'),
 ('f2Z302Q_BSA', 'v-podcast.webp', 'Henry on The Living Better Podcast', 'Episode 17, with Matt Dupuis'), ('v-jWx5_qFwY', 'v-unit.webp', 'Henry Zeifman', 'Testimonial'), ('uwmZcux-zZI', 'v-shawn.webp', 'Shawn Stevenson', 'Author of Sleep Smarter, on why sleep comes first')]
VIDS = ''.join(f'<li><button type="button" data-v="{i}" aria-label="Play: {t}"><span class="vi{" u" if p == "unit.webp" else ""}"><img src="{I}{p}" alt="" loading="lazy"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.750 5.500v13l10.500-6.500z" fill="currentColor"/></svg></i></span><strong>{t}</strong><span class="vs">{s}</span></button></li>' for i, p, t, s in V)

R = [('My sleep has improved drastically sleeping with the temperature set in the 60s. No more night sweats.', 'Patricia Mikolainis'), ('A great alternative to other cooling sleep systems. Living in Texas, this product helps tremendously with hot nights.', 'Joseph'),
 ('Everyone that suffers from sweating in bed should have this. I tried many products but this is the only one that actually works.', 'Karen Salsman'), ('I want to praise the Perfect Sleep Pad. It keeps both my husband and I comfortable all night.', 'Gretchen Kottler'),
 ('I have a memory foam mattress which traps body heat and becomes very hot during the night. The very first night on the Perfect Sleep Pad allowed me a full night’s sleep...', 'David Gardnet'), ('Excellent customer service and amazing products that can be customized for every need. It’s the best sleep of our lives.', 'Nicole Sauve'),
 ('Thanks for great products and going the extra mile Henry. I’m a life-long fan! I’ve used the ChiliPad system for years and would never do without it.', 'Ross'), ('On my 10+ year journey to find better sleep, the Perfect Sleep Pad is easily the most effective solution I have tried.', 'Andrew'),
 ('I have been using the perfect sleep pad for roughly 5 years both at home and at work. I can’t say anything that would make you understand how much the unit has improved my sleep and recovery...', 'Dan Parnell'), ('Wonderful product – it really is perfect! I am sleeping better than I ever have in years and wake up refreshed every morning.', 'Ren'),
 ('Only product that works for cooling. Smooth, comfortable and quiet. It’s worth the investment for better sleep.', 'Wanda P Morse'), ('Perfect when my air conditioning is not sufficient during summer. Great product and reliable performance.', 'Jorge'),
 ('Life saver. Helped tremendously with night sweats and improved my sleep quality dramatically.', 'Kim'), ('Works great. No sound and lays flat on bed. My side stays cool while my husband prefers it warmer.', 'Patricia Connell'),
 ('Game changer for quality sleep. I haven’t experienced hot flashes at night since using the Perfect Sleep Pad.', 'Angel'), ('Sleeping is one of the most important things in our lives! I’ve suffered from problems sleeping for years before discovering the Perfect Sleep Pad.', 'Rachel Baribeau'),
 ('After years of researching sleep solutions, this has been the most effective product for improving my rest.', 'Jonnie Karan'), ('Thank you for this amazing product! I no longer wake up because of overheating and sleep peacefully all night.', 'Cathy Griggs')]
K = [1, 2, 3, 4, 5, 6]
def fig(i, q): return f'<figure class="k{K[i % 6]}"><blockquote>“{q[0]}”</blockquote><figcaption>{q[1]}</figcaption></figure>'
WALL = '<div class="wall">' + ''.join(fig(i, q) for i, q in enumerate(R[:6])) + '</div><div class="rest" id="rest"><div><div class="wall">' + ''.join(fig(i, q) for i, q in enumerate(R[6:])) + '</div></div></div>'

X = [('unit', 'Control unit only', 'For a pad you already own.'), ('rep', 'Replacement pad', 'The quilted pad on its own.'), ('split', 'Splitter', 'Runs two pads from one control unit.'), ('tube', 'Extension tube', 'More room between the bed and the unit.'), ('multi', 'Multi-use pad', 'A smaller pad you can move around.'), ('pillow', 'Pillow cooling pad', 'Cools the pillow instead of the bed.')]
def tile(k, n, d):
    if k == 'rep':
        o = ''.join(f'<option value="{r}"{" selected" if r == "r-queen" else ""}>{G[r][0].split(", ")[1]}</option>' for r in G if r.startswith('r-'))
        return f'<li class="xr"><img src="{I}x-pad.webp" alt="" width="640" height="560" loading="lazy"><h3>{n}</h3><p>{d}</p><div class="xb"><span class="xp">{money("r-queen")}</span><label><span class="sr">Size</span><select>{o}</select></label>{add("r-queen", "Add", "btn sm")}</div></li>'
    if k == 'pillow':
        return f'<li><img src="{I}x-pillow.webp" alt="" width="640" height="560" loading="lazy"><h3>{n}</h3><p>{d}</p><div class="xb"><span class="xp">{money((143.2, 200))}</span><span class="out">Out of stock</span></div></li>'
    return f'<li><img{" class=u" if k == "unit" else ""} src="{I}{G[k][3]}" alt="" width="640" height="560" loading="lazy"><h3>{n}</h3><p>{d}</p><div class="xb"><span class="xp">{money(k)}</span>{add(k, "Add", "btn sm")}</div></li>'
XTRA = ''.join(tile(*x) for x in X)

T = [('lumbar', 'Lumbar belt', ['Safe, therapeutic heat and cold for your back', 'You set the exact temperature', 'Needs a control unit to run'], ''), ('knee', 'Knee pad', ['For swelling and knee pain', 'For recovery after knee surgery', 'For sports injuries and chronic stiffness'], ''),
 ('foot', 'Foot pad', ['For circulation and foot pain', 'For neuropathy and diabetic foot pain', 'For recovery after surgery'], ''), ('vest', 'Therapy vest', ['For muscle tension and stiffness', 'Heat or cold across your chest and back', 'Needs a control unit to run'], '/cooling-heating-vest/'),
 ('split', 'Splitter', ['Uses two different pads with one control unit', 'Run a sleep pad and a therapy pad together'], '')]
PIC = {'lumbar': 'lumbar.webp', 'knee': 'knee.webp', 'foot': 'foot.webp', 'vest': 'vest.webp', 'split': 'splitter.webp'}
TIMG = ''.join(f'<img{"" if i == 0 else " class=off"} src="{I}{PIC[k]}" alt="{n}" loading="lazy"{" data-fit" if k == "lumbar" else ""}>' for i, (k, n, b, u) in enumerate(T))
TLIST = ''.join(f'<div class="q"><button type="button" aria-expanded="{"true" if i == 0 else "false"}"><span>{n}</span><span class="tpx">{money(k) if k in G else money((139.62, 195))}</span><i aria-hidden="true"></i></button><div class="a"><div><ul>' + ''.join(f'<li>{x}</li>' for x in b) + f'</ul><p class="tb">{add(k, "Add to cart", "btn sm") if k in G else "<span class=out>Out of stock right now</span>"}{ext(G[k][4] if k in G else u, "See the full page", "lnk")}</p></div></div></div>' for i, (k, n, b, u) in enumerate(T))

BEN = [('Productivity', 'Clearer thinking and higher daytime performance, thanks to consistent, uninterrupted sleep.'), ('Longevity and immunity', 'Consistent sleep of 7 to 9 hours helps strengthen your immune response and supports long-term health.'), ('Mental clarity', 'Quality sleep improves memory, focus and overall cognitive performance.'),
 ('Overnight recovery', 'Deep sleep supports your body’s natural recovery and detoxification.'), ('Weight', 'Healthy sleep patterns improve metabolic balance and help regulate weight naturally.'), ('Stress relief', 'The right sleep temperature helps reduce cortisol spikes and promotes relaxation.')]
BENS = ''.join(f'<li><h3>{a}</h3><p>{b}</p></li>' for a, b in BEN)

N = [('n-pad.webp', 'Heated and Cooled Mattress Pad', 'Many people struggle with sleep due to overheating or discomfort. A heated and cooled mattress pad can dramatically improve sleep quality.', '/2024/01/04/heated-and-cooled-mattress-pad/'),
 ('n-calm.webp', 'Stay Cool and Comfortable All Night', 'Overheating is one of the most common reasons for poor rest. Cooling mattress toppers help regulate body temperature for deeper sleep.', '/2023/10/20/stay-cool-and-comfortable-all-night-with-the-best-cooling-mattress-toppers/'),
 ('n-dial.webp', 'Cost-Effective Sleep Solutions', 'Hot and cold therapy has been used for centuries for health and recovery. Modern sleep technology builds on it.', '/2024/01/12/cost-effective-sleep-solutions-with-enhanced-features-surpassing-eight-sleep/')]
NEWS = ''.join(f'<li><a href="{S}{u}" target="_blank" rel="noopener"><span class="im"><img src="{I}{p}" alt="" loading="lazy"></span><h3>{t}</h3><p>{d}</p></a></li>' for p, t, d, u in N)

# Chris's own Fitbit chart from his site: percent of the night, before and after
C = [('Awake', 26, 12), ('REM sleep', 10, 21), ('Light sleep', 54, 52), ('Deep sleep', 10, 15)]
CHART = ''.join(f'<div class="cb"><span class="cl">{n}</span><span class="bar2 b0" style="--v:{a/60:.4f}"><i></i><b>{a}%</b></span><span class="bar2 b1" style="--v:{b/60:.4f}"><i></i><b>{b}%</b></span></div>' for n, a, b in C)

SOC = [('https://www.facebook.com/perfectsleeppad/', 'Facebook', 'M13.230 20.200v-7.500h2.600l.4-3h-3V7.800c0-.9.300-1.500 1.500-1.500h1.600V3.600c-.3 0-1.200-.1-2.300-.1-2.300 0-3.800 1.400-3.800 3.900v2.300H7.730v3h2.500V20.200z'),
 ('https://twitter.com/PerfectSleepPad', 'X', 'M4 4h4.500l4 5.500L17.300 4h2.200l-6 6.900L20.200 20h-4.500l-4.300-5.900L6.300 20H4.100l6.300-7.300zm3.200 1.700 9.300 12.600h1L8.200 5.700z'),
 ('https://www.linkedin.com/company/perfectsleeppad/', 'LinkedIn', 'M5 9.300h3V19H5zM6.500 4.600a1.750 1.750 0 1 1 0 3.500 1.750 1.750 0 0 1 0-3.500zM10 9.300h2.900v1.300c.4-.8 1.400-1.600 2.900-1.600 3.100 0 3.700 2 3.700 4.700V19h-3v-4.700c0-1.100 0-2.600-1.600-2.600s-1.800 1.200-1.800 2.500V19H10z'),
 ('https://www.pinterest.ca/perfectsleeppad/', 'Pinterest', 'M12.200 3.500c-4.700 0-7.200 3.100-7.200 6.500 0 1.600.8 3.500 2.200 4.200.4.200.4 0 .6-.9 0-.3-.1-.4-.2-.6-1.900-2.400-.4-7.200 4-7.200 6.300 0 5.100 8.900 1.100 8.900-1 0-1.800-.9-1.500-1.900.3-1.300.9-2.600.9-3.500 0-2.300-3.200-1.900-3.200 1 0 .9.300 1.500.3 1.500l-1.300 5.200c-.3 1.300 0 3.400.1 3.600 0 .1.200.1.200 0 .1-.1 1.400-2.100 1.800-3.500l.7-2.600c.4.700 1.400 1.300 2.500 1.300 3.300 0 5.700-3 5.700-6.800 0-3.600-2.900-5.200-6.700-5.200z'),
 ('https://www.youtube.com/channel/UCbUlRVAG6kR_RaLqHgBns_w', 'YouTube', 'M21 8.200a2.300 2.300 0 0 0-1.600-1.600C18 6.200 12 6.200 12 6.200s-6 0-7.400.4A2.300 2.300 0 0 0 3 8.200a24 24 0 0 0 0 7.600 2.300 2.300 0 0 0 1.600 1.600c1.400.4 7.400.4 7.400.4s6 0 7.400-.4a2.300 2.300 0 0 0 1.600-1.600 24 24 0 0 0 0-7.600zM10.200 14.700V9.300l4.700 2.700z'),
 ('https://www.instagram.com/perfectsleeppad/', 'Instagram', 'M8.200 4h7.600A4.200 4.200 0 0 1 20 8.200v7.600a4.200 4.200 0 0 1-4.200 4.200H8.200A4.200 4.200 0 0 1 4 15.800V8.200A4.200 4.200 0 0 1 8.200 4zm0 1.700a2.500 2.500 0 0 0-2.500 2.500v7.600a2.500 2.500 0 0 0 2.500 2.500h7.600a2.500 2.500 0 0 0 2.500-2.500V8.200a2.500 2.500 0 0 0-2.500-2.500zM12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 1.700a2.300 2.300 0 1 0 0 4.600 2.300 2.300 0 0 0 0-4.600zM16.400 6.700a1 1 0 1 1 0 2 1 1 0 0 1 0-2z')]
SOCIAL = '<p class="soc">' + ''.join(f'<a href="{u}" target="_blank" rel="noopener" aria-label="{n}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="{d}"/></svg></a>' for u, n, d in SOC) + '</p>'

BLOCKS = dict(CUR=CUR, VIDS=VIDS, WALL=WALL, XTRA=XTRA, TIMG=TIMG, TLIST=TLIST, BENS=BENS, NEWS=NEWS, CHART=CHART, M_SINGLE=money('single'), M_QUEEN=money('queen'))
