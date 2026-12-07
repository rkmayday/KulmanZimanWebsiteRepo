# Home Buying Newark: the full 7-page Premium site (Shalom picked the 7 pages, Dec 4). Run:
#   python3 clients/homebuyingnewark/make_pages.py
# Writes static/preview/homebuyingnewark.html (the Home page from page.html, re-navved) plus
#   homebuyingnewark-how-it-works, -situations, -about, -reviews, -faq, -contact.
# Every page shares the Home page's CSS, menu, footer, phone bar and a page-to-page curtain.
# Copy comes ONLY from homebuyingnewark.com (their wording, services, "over 2 years", phone, email) and the 4 real
# 5-star Google reviews on their site. No invented stats, prices, timelines or reviews.
# Signature effects (Scrolltide ideas, rebuilt in our own code; Ryder has no Scrolltide license):
#   How It Works  = pinned 3-scene story (phone form types itself, an envelope opens on the cash offer, a closing day is
#                   circled and the keys drop) + "What you skip" strike-through list
#   Situations    = Hover List (rows open, a photo card swings in) + a Condition Dial (drag a house from move-in ready
#                   to fire damage; the answer never changes) + their 3 services as cards
#   About         = Focus Reveal statement + 3 stacking promise cards + "We know Newark" dusk-to-night city + ward map
#   Reviews       = 5.0 that fills star by star + each review lighting up word by word + Guestbook tabs
#   FAQ           = an auto-playing chat with Shalom + searchable, filterable questions
#   Contact       = the offer form with a live "cash offer request" ticket that flies off when sent + contact tiles + map
import pathlib, re, html as H

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / "static/preview"
SRC = (HERE / "page.html").read_text()
IMG = "/preview/homebuyingnewark-img/"
TEL, PHONE, EMAIL = "tel:+19738409221", "(973) 840-9221", "shalom@homebuyingnewark.com"
U = lambda slug: "/preview/" + slug
PAGES = [("homebuyingnewark", "Home"), ("homebuyingnewark-how-it-works", "How It Works"), ("homebuyingnewark-situations", "Situations"),
         ("homebuyingnewark-about", "About"), ("homebuyingnewark-reviews", "Reviews"), ("homebuyingnewark-faq", "FAQ"),
         ("homebuyingnewark-contact", "Contact")]
OFFER = U("homebuyingnewark-contact") + "#offer"

HOME_CSS = SRC[SRC.index("<style>") + 7:SRC.index("</style>")]
HOME_JS = SRC[SRC.index("<script>\n(function(){"):SRC.index("</script>", SRC.index("<script>\n(function(){")) + 9]

ck = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>'
ar = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
phs = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>'
mail = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>'
pinI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>'
star = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3 6.6 7.2.7-5.4 4.8 1.6 7.1L12 17.6 5.6 21.2l1.6-7.1L1.8 9.3 9 8.6z"/></svg>'
STARS = '<div class="stars" aria-label="5 star Google review">' + star * 5 + '</div>'
GOOGLE = ('<svg viewBox="0 0 24 24"><path fill="#4285F4" d="M22.6 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h5.9a5 5 0 0 1-2.2 3.3v2.8h3.6c2.1-1.9 3.3-4.8 3.3-8.1z"/>'
          '<path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.8c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.9A11 11 0 0 0 12 23z"/>'
          '<path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7H2.1a11 11 0 0 0 0 10z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7l3.7 2.9C6.7 7.3 9.1 5.4 12 5.4z"/></svg>')
SCRIB = '<svg viewBox="0 0 400 30" preserveAspectRatio="none"><path d="M4 18 C 40 2, 70 30, 110 16 S 180 2, 220 16 S 300 30, 340 14 S 380 6, 396 12"/></svg>'
I = lambda d: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'
ICON = {
    "fore": '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v4M12 18h.01"/>',
    "key": '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3M17 6l3 3M14 9l2 2"/>',
    "move": '<path d="M2 6h12v10H2zM14 9h4l3 3v4h-7"/><circle cx="6.5" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    "fire": '<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-4 5-4 7-1-1-2-2-2-4-2 2-3 5-3 9 0 4 3 7 7 7z"/>',
    "split": '<path d="M16 3h5v5M8 3H3v5M21 3l-7 7M3 3l7 7M12 14v7"/>',
    "home": '<path d="M3 10.5 12 3l9 7.5V21H3z"/><path d="M9 21v-6h6v6"/>',
    "tool": '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
    "empty": '<path d="M3 10.5 12 3l9 7.5V21H3z"/><path d="M8 14h8M8 17h5"/>',
    "shield": '<path d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z"/><path d="m9 12 2 2 4-4"/>',
    "cash": '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
    "cal": '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
}

# the 4 real reviews from their Google Business Profile (shown on homebuyingnewark.com through Trustindex)
REV = [("Heri", "Sold my house for cash. Got a great price, super fast closing, and exceptional customer service. Highly recommend."),
       ("Yitz", "I’ve known Shalom at Home Buying Newark for quite some time and can confidently say he is an honest, trustworthy, and hardworking professional. "
                "He genuinely cares about helping people and always conducts business with integrity. Shalom is responsive, knowledgeable, and committed to treating people fairly. "
                "If you’re looking for someone who values honesty, clear communication, and doing what’s right, Shalom at Home Buying Newark is a great person to work with."),
       ("Shimon Yoffe", "Very honest person to deal with."),
       ("Yechezkel Finkelstein", "An honest company with fair prices.")]


# ---------------------------------------------------------------- shared pieces
def nav(cur):
    links = "".join(f'<li><a href="{U(s)}"' + (' aria-current="page"' if s == cur else "") + f'>{n}</a></li>' for s, n in PAGES[1:])
    drawer = "".join(f'<a href="{U(s)}"' + (' aria-current="page"' if s == cur else "") + f'>{n}</a>' for s, n in PAGES)
    cta = "#offer" if cur in ("homebuyingnewark", "homebuyingnewark-contact") else OFFER
    return f'''<header class="nav" id="nav">
  <div class="wrap">
    <a class="logo" href="{U("homebuyingnewark")}" aria-label="Home Buying Newark home"><img class="lw" src="{IMG}logo-white.png" alt="Home Buying Newark" width="804" height="249"><img class="lc" src="{IMG}logo.png" alt="" width="804" height="249"></a>
    <ul class="links">{links}</ul>
    <a class="ph" href="{TEL}">{phs}{PHONE}</a>
    <a class="btn" href="{cta}">Get My Cash Offer</a>
    <button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button>
  </div>
</header>
<nav class="drawer" aria-label="Menu">
  {drawer}<a href="{TEL}">{PHONE}</a>
  <a class="btn" href="{cta}">Get My Cash Offer</a>
</nav>
'''


def footer(cur):
    cta = "#offer" if cur in ("homebuyingnewark", "homebuyingnewark-contact") else OFFER
    pages = "".join(f'<li><a href="{U(s)}">{n}</a></li>' for s, n in PAGES)
    return f'''<footer>
  <div class="edge" aria-hidden="true"><svg id="edge" viewBox="0 0 1600 420" preserveAspectRatio="xMidYMax slice"></svg></div>
  <div class="wrap">
    <div class="fg">
      <div><img src="{IMG}logo.png" alt="Home Buying Newark" width="804" height="249"><p>Home Buying Newark is a trusted local home buying company specializing in fast, hassle-free cash purchases throughout Newark, NJ. We buy houses as-is, helping homeowners sell quickly without repairs, real estate agents, or lengthy closing processes.</p></div>
      <div><h4>Explore</h4><ul>{pages}</ul></div>
      <div><h4>Contact</h4><ul><li><a href="{TEL}">{PHONE}</a></li><li><a href="mailto:{EMAIL}">{EMAIL}</a></li><li>Newark, NJ</li></ul></div>
    </div>
    <div class="fb">© 2026 Home Buying Newark. All rights reserved.</div>
  </div>
</footer>

<div class="mbar" id="mbar"><a class="btn line" href="{TEL}">Call</a><a class="btn" href="{cta}">Get Cash Offer</a></div>
<div class="pv">Preview by Ziman Sites</div>
<div class="curtain" aria-hidden="true"><div><img src="{IMG}mark.png" alt="" width="247" height="201"><span>Home Buying Newark</span></div></div>
'''


WARM_CSS = '''
/* ---------- WARM DAYTIME LOOK (Dec 7, Shalom: "more friendly, most people in distress are looking for a welcoming website") ----------
   The night-time navy is gone: a warm morning hero, a sunny street with a red-brick house, light mint and sand sections,
   a light footer. Nunito (rounded) for headings. Navy stays for text, teal (his logo) for buttons. Comes last, so it wins. */
:root{--paper:#fdf8f1;--sand:#f6ecdd;--mint:#eaf6f3;--tealt:#0d8079;--mut:#566273;--line:rgba(32,49,77,.1)}
body{background:var(--paper)}
h1,h2,h3{letter-spacing:-.02em;color:var(--navy)}
.k{color:var(--tealt)}
.btn{border-radius:99px;color:#04312d}
.btn.line{color:var(--navy)}.btn.line:hover{background:var(--navy);color:#fff}
.more,.dark .more,.final .more{color:var(--tealt)}
/* menu over the light hero */
.links a{color:rgba(32,49,77,.82)}.links a:hover{background:rgba(32,49,77,.06);color:var(--navy)}
.links a[aria-current=page]{color:var(--navy);background:rgba(40,189,182,.16)}
.logo .lw{display:none}.logo .lc{display:block}
.ph{color:var(--navy)}.ph svg{color:var(--tealt)}
.burger{background:rgba(32,49,77,.07)}.burger i{background:var(--navy)}
/* hero: a soft morning, the sun coming up behind warm rooftops */
.hero{color:var(--ink);background:radial-gradient(42% 52% at 82% 16%,rgba(255,206,128,.55),rgba(255,206,128,0) 70%),linear-gradient(180deg,#fff7ec 0%,#fdebd6 62%,#fbe2c8 100%)}
.hero::after{display:none}
.hero::before{content:"";position:absolute;right:max(6%,calc(50% - 560px));top:120px;width:clamp(90px,11vw,160px);aspect-ratio:1;border-radius:50%;
  background:radial-gradient(circle at 42% 40%,#fffbe8 0%,#ffe08f 58%,#ffcd6b 100%);box-shadow:0 0 90px 40px rgba(255,212,120,.35);opacity:.9;pointer-events:none}
.sky .b{fill:#f3cfb0}.sky .b2{fill:#efc3a0}.sky .w{fill:#fff;animation:none;opacity:.55}
.hero h1{color:var(--navy)}
.hero h1 .t{color:var(--tealt)}
.hero .lede{color:#4b5768}
.checks li{color:var(--ink)}.checks svg{color:var(--tealt)}
.pill{background:rgba(255,255,255,.7);box-shadow:inset 0 0 0 1px rgba(40,189,182,.35);color:#0b6c66}
.call b{background:#fff;box-shadow:0 8px 20px -10px rgba(150,90,40,.4)}.call b svg{color:var(--tealt)}
.call span span{color:var(--mut)}.call strong{color:var(--navy)}
.offer{box-shadow:0 34px 80px -34px rgba(150,90,40,.45),0 0 0 1px rgba(32,49,77,.05)}
.hero.in2 .btn.line,.final .btn.line{color:var(--navy)}
@media (max-width:980px){.hero::before{top:96px;right:5%;width:84px}}
/* the promise strip */
.strip{background:#ffe7c2;color:var(--navy)}
/* the front door, on a sunny day */
.door{background:#cfe8f6}
.door-sky{background:linear-gradient(180deg,#a9d9f2 0%,#d3ecf8 52%,#fdf3e4 100%)}
.door-sky svg{display:none}
.door-sky::before,.door-sky::after{content:"";position:absolute;width:220px;height:60px;border-radius:60px;background:#fff;opacity:.85;
  box-shadow:60px -26px 0 6px #fff,120px 0 0 -6px #fff;animation:cloud 60s linear infinite}
.door-sky::before{left:8%;top:22%}.door-sky::after{left:58%;top:12%;transform:scale(.7);animation-duration:80s;opacity:.7}
@keyframes cloud{from{translate:-30vw 0}to{translate:40vw 0}}
.moon{background:radial-gradient(circle at 42% 40%,#fffbe8 0%,#ffe08f 58%,#ffcd6b 100%);box-shadow:0 0 80px 34px rgba(255,214,120,.45)}
.row-sky{opacity:1}.row-sky .b{fill:#c5d9e7}.row-sky .b2{fill:#b2cadc}.row-sky .w{fill:#fff;animation:none;opacity:.6}
.street{background:linear-gradient(#e9e0d3,#ddd2c3)}.street::before{background:#cdbfad}
.house .hw{fill:#d4ebf6;opacity:1}
.dw .lit{background:radial-gradient(130% 90% at 50% 100%,#fffdf6 0%,#fff1d2 45%,#ffd48f 100%)}
.dw .leaf{background:linear-gradient(#2fc4bd,#22a8a1);box-shadow:inset 0 0 0 3px #1c948e}
.dw .leaf::before{box-shadow:inset 0 0 0 2px #1c948e}
.dw .leaf::after{background:#ffd76a;box-shadow:0 0 6px rgba(255,200,90,.8)}
.spill{background:radial-gradient(50% 100% at 50% 0,rgba(255,230,170,.75),transparent 72%)}
.door-txt h2{color:var(--navy)}.door-txt p{color:#3f4c5e}.door-txt .hint{color:var(--tealt)}
.door-txt .hint i{background:linear-gradient(var(--tealt),transparent)}
/* sections that were dark are now soft mint */
.dark{background:var(--mint);color:var(--ink)}.dark .lede{color:var(--mut)}
/* situations: white cards */
.xc{background:#fff;box-shadow:0 0 0 1px rgba(32,49,77,.07),0 20px 40px -30px rgba(32,49,77,.35)}
.xc.on{background:#fff}
.xc::before{background:radial-gradient(circle,rgba(40,189,182,.2),transparent 70%)}
.xh{color:var(--navy)}.xh:hover{background:rgba(40,189,182,.06)}
.xh .num{color:var(--tealt)}.xh svg{color:var(--tealt)}
.xb .ico{background:rgba(40,189,182,.14);color:var(--tealt)}
.xb .big{color:rgba(32,49,77,.05)}
.xb h3{color:var(--navy)}.xb p{color:var(--mut)}.xb li{color:var(--ink)}.xb li svg{color:var(--tealt)}
/* areas we buy */
.ward{background:#fff;color:var(--ink);box-shadow:0 0 0 1px rgba(32,49,77,.06)}
.ward small{color:var(--mut)}
.ward:hover,.ward.on{background:#d9f1ee}.ward.on b{color:var(--tealt)}
.map{background:radial-gradient(circle at 50% 45%,#ffffff,#e3f3f0);box-shadow:0 0 0 1px rgba(32,49,77,.06)}
.map .z{fill:#fff;stroke:rgba(32,49,77,.28)}
.map .z.on{fill:rgba(40,189,182,.4);stroke:var(--tealt)}
.map text{fill:var(--navy)}.map .cap{color:var(--mut)}
/* the last call to action: his house photo under a warm, light veil */
.final{background:linear-gradient(rgba(253,248,241,.9),rgba(253,244,232,.95)),url(/preview/homebuyingnewark-img/house-b.jpg) center/cover;color:var(--ink)}
.final h2{color:var(--navy)}
/* footer: light, warm rooftops on top */
footer{background:var(--sand);color:#4b5768}
.fg h4{color:var(--navy)}.fg a:hover{color:var(--tealt)}
.fb{border-top-color:rgba(32,49,77,.1);color:#6f7a89}
.edge .b,.edge .b2{fill:var(--sand)}.edge .w{fill:#fff;animation:none;opacity:.7}
/* page change curtain */
.curtain{background:var(--paper)}.curtain>div{color:var(--navy)}
/* how it works: the envelope in friendlier teal */
.env-back{background:#1c948e}
.env-front{background:linear-gradient(160deg,#2fc4bd,#22a8a1)}
.env-flap{background:linear-gradient(#5fd6cf,#2fc4bd)}
.env-front::after{color:rgba(4,49,45,.6)}
/* situations page: the condition dial on a sunny day */
.cd-art{background:linear-gradient(180deg,#b5def3 0%,#e2f2f9 70%,#f4f9fb 100%);box-shadow:0 0 0 1px rgba(32,49,77,.06)}
.cd-art .tag{background:#fff;color:var(--navy)}
.cd-ui label{color:var(--navy)}
.cd-ticks button{color:#7b8696}.cd-ticks button.on{color:var(--navy)}
.cd-card{background:#fff;box-shadow:0 0 0 1px rgba(32,49,77,.06)}
.cd-row{border-bottom-color:var(--line);color:var(--mut)}.cd-row b{color:var(--navy)}.cd-row.yes b{color:var(--tealt)}
/* about: light promise cards, and morning breaking over Newark (the sky brightens as you scroll) */
.pc{color:var(--ink);box-shadow:0 0 0 1px rgba(32,49,77,.06),0 30px 60px -40px rgba(32,49,77,.4)}
.pc:nth-child(1){background:#fff}.pc:nth-child(2){background:#dff3ef}.pc:nth-child(3){background:#fdebd3}
.pc h3{color:var(--navy)}.pc p{color:#4b5768}.pc .n{color:var(--tealt)}
.pc .art{background:radial-gradient(circle,rgba(40,189,182,.18),rgba(40,189,182,0) 70%)}
.city{background:#fbdcb5}
.c-dusk{background:linear-gradient(180deg,#c3c6e6 0%,#f3c9c3 48%,#fbd9b0 100%)}
.c-night{background:linear-gradient(180deg,#8fcdee 0%,#c4e6f6 55%,#fdf1de 100%)}
.c-stars{display:none}
.c-moon{background:radial-gradient(circle at 42% 40%,#fffbe8 0%,#ffe08f 58%,#ffcd6b 100%);box-shadow:0 0 90px 36px rgba(255,214,120,.45)}
.c-sky .b{fill:#c9d7e6}.c-sky .b2{fill:#b3c7da}.c-sky .w{fill:#fff}
.c-txt{color:var(--navy)}.c-txt h2{text-shadow:none}.c-txt p{color:#3f4c5e}.c-txt .k{color:var(--tealt)}
.c-tags span i{background:linear-gradient(rgba(32,49,77,.4),rgba(32,49,77,0))}
.c-tags span b{box-shadow:0 10px 24px -12px rgba(32,49,77,.45)}
/* reviews: the big 5.0 on the light hero */
.big5 b{color:var(--navy)}.st5 svg{color:rgba(32,49,77,.14)}.big5 small{color:var(--mut)}.hero .g{color:var(--mut)}
/* contact tiles */
.cc a,.cc div{background:#fff;box-shadow:0 0 0 1px rgba(32,49,77,.07);color:var(--ink)}
.cc span small{color:var(--mut)}
/* fixes after the first look */
.hero::before{display:none}
.sky{opacity:.5}
.zm-cap h2{color:#fff}.zm-cap .k{color:var(--teal2)}
.roll{color:var(--tealt)}
.zm-cap h2,.zm-cap .lede{text-shadow:0 2px 20px rgba(0,0,0,.5)}
.hero .badge{background:#fff;color:var(--ink);box-shadow:0 30px 70px -34px rgba(150,90,40,.45)}
.hero .badge .yrs{color:var(--tealt)}.hero .badge .yrs + p{color:var(--navy)}
'''

# the curtain: a light panel with the house mark wipes up between pages (CSS only on arrival; never with reduced motion)
CURTAIN_HEAD = ("<script>try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&sessionStorage.getItem('hbn-go')){"
                "document.documentElement.classList.add('cin');sessionStorage.removeItem('hbn-go');}}catch(e){}</script>")
SITE_CSS = '''
/* ---------- the whole site (Dec 4: 7 pages) ---------- */
.links a[aria-current=page]{color:#fff;background:rgba(255,255,255,.12)}
.nav.stuck .links a[aria-current=page]{color:var(--navy);background:var(--tealbg)}
.drawer a[aria-current=page]{color:var(--teal)}
@media (max-width:1280px){.nav .ph{display:none}}
@media (max-width:1060px){.links{display:none}}
.links a{padding:9px 11px}
.curtain{position:fixed;inset:0;z-index:200;background:var(--night);display:grid;place-items:center;transform:translateY(101%);pointer-events:none;visibility:hidden}
.curtain>div{display:grid;justify-items:center;gap:14px;color:#fff;font:800 15px var(--head);letter-spacing:.14em;text-transform:uppercase}
.curtain img{width:78px;height:auto}
.curtain.cover{visibility:visible;transform:none;transition:transform .55s cubic-bezier(.7,0,.25,1)}
.curtain.cover>div{animation:cpop .5s .2s var(--ease) both}
html.cin .curtain{visibility:visible;animation:cout .75s .12s cubic-bezier(.7,0,.25,1) both}
@keyframes cout{from{transform:none}to{transform:translateY(-101%)}}
@keyframes cpop{from{opacity:0;transform:translateY(16px) scale(.9)}}
@media (prefers-reduced-motion:reduce){.curtain{display:none}}
.more{display:inline-flex;align-items:center;gap:8px;margin-top:26px;font:800 16px var(--head);color:var(--teal);text-decoration:none}
.dark .more{color:var(--teal2)}
.more svg{width:18px;height:18px;transition:transform .3s var(--ease)}.more:hover svg{transform:translateX(4px)}
/* phones: a narrower footer skyline, so the rooftops show instead of a flat dark band */
@media (max-width:760px){.edge svg{width:820px}}
'''
CURTAIN_JS = '''<script>
(function(){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var cur = document.querySelector('.curtain');
  document.addEventListener('click', function(e){
    var a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
    var u = new URL(a.href, location.href);
    if (u.origin !== location.origin || u.pathname.indexOf('/preview/homebuyingnewark') !== 0 || u.pathname.indexOf('-img/') > 0) return;
    if (u.pathname.replace(/\\.html$/, '') === location.pathname.replace(/\\.html$/, '')) return;   // same page: let the anchor scroll
    e.preventDefault(); try { sessionStorage.setItem('hbn-go', '1'); } catch (x) {}
    document.body.classList.remove('open'); cur.classList.add('cover');
    setTimeout(function(){ location.href = u.href; }, 520);
  });
  addEventListener('pageshow', function(e){ if (e.persisted) cur.classList.remove('cover'); });
})();
</script>'''

# shared look for the inner pages
SUB_CSS = '''
/* ---------- inner pages ---------- */
.hero.in2{padding-bottom:0}
.hero.in2 .hero-in{align-items:center;padding-bottom:clamp(110px,15vh,170px)}
.hero.in2 h1{font-size:clamp(2.7rem,6.2vw,5.4rem)}
.hero.in2 .acts{display:flex;flex-wrap:wrap;gap:12px;margin-top:34px}
.hero.in2 .btn.line{color:#fff}
.hero.one .hero-in{grid-template-columns:1fr;max-width:980px;margin:0 auto;text-align:center;justify-items:center}
.hero.one .lede{margin-left:auto;margin-right:auto}
.hero.one .acts{justify-content:center}
@media (max-width:760px){.hero.in2 .acts .btn{flex:1 1 160px}.hero.in2 .hero-in{padding-bottom:110px}}
.final .more{color:var(--teal2)}
.edge .b2{fill:#0d1626}
'''

CORE_JS = '''<script>
window.HBN = (function(){
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (RM) document.documentElement.classList.add('rm');
  function cl(v){ return v < 0 ? 0 : v > 1 ? 1 : v; }
  function prog(el){ var r = el.getBoundingClientRect(), span = r.height - innerHeight; return span > 0 ? cl(-r.top / span) : 0; }
  var ticks = [], H = { RM: RM, FINE: FINE, cl: cl, prog: prog, ticks: ticks };
  var nav = document.getElementById('nav'), burger = document.getElementById('burger'), mbar = document.getElementById('mbar'), hero = document.querySelector('.hero');
  burger.addEventListener('click', function(){ var o = document.body.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  document.querySelectorAll('.drawer a').forEach(function(a){ a.addEventListener('click', function(){ document.body.classList.remove('open'); burger.setAttribute('aria-expanded', false); }); });
  // skylines (seeded, so they always look the same)
  H.skyline = function(id, seed, lit, groups){
    var s = document.getElementById(id); if (!s) return; var h = '', x = 0, r = seed, g = [];
    for (var k = 0; k < (groups || 1); k++) g.push('');
    function rnd(){ r = (r * 16807) % 2147483647; return r / 2147483647; }
    while (x < 1600) {
      var w = 40 + rnd() * 70, ht = 70 + rnd() * 230, far = rnd() < .4, y = 420 - ht * (far ? .78 : 1);
      h += '<rect class="' + (far ? 'b2' : 'b') + '" x="' + x.toFixed(0) + '" y="' + y.toFixed(0) + '" width="' + w.toFixed(0) + '" height="' + (420 - y).toFixed(0) + '"/>';
      if (!far) for (var wy = y + 14; wy < 400; wy += 22) for (var wx = x + 8; wx < x + w - 10; wx += 16)
        if (rnd() < lit) g[Math.floor(rnd() * g.length)] += '<rect class="w" x="' + wx.toFixed(0) + '" y="' + wy.toFixed(0) + '" width="6" height="9"' + (groups ? '' : ' style="animation-delay:' + (rnd() * 6).toFixed(2) + 's"') + '/>';
      x += w + (rnd() < .3 ? 6 : 0);
    }
    s.innerHTML = h + g.map(function(t, k){ return '<g class="wg" data-g="' + k + '">' + t + '</g>'; }).join('');
  };
  H.skyline('sky', 7, .2); H.skyline('edge', 113, .05);
  var st = document.getElementById('strip'); if (st) st.innerHTML += st.innerHTML;
  // words that light up as they scroll up the screen ([data-light]); .fr ones also come into focus
  var lights = [].slice.call(document.querySelectorAll('[data-light]')).map(function(el){
    el.innerHTML = el.textContent.trim().split(/\\s+/).map(function(w){ return '<span class="w">' + w + '</span>'; }).join(' ');
    var ws = [].slice.call(el.querySelectorAll('.w')); if (RM) ws.forEach(function(w){ w.classList.add('on'); });
    return { el: el, ws: ws, n: -1, top: +(el.dataset.light || .85), end: +(el.dataset.end || .45) };
  });
  function lightTick(){ if (RM) return; var vh = innerHeight;
    lights.forEach(function(L){ var r = L.el.getBoundingClientRect(); if (r.bottom < -vh || r.top > vh * 2) return;
      var q = cl((vh * L.top - r.top) / Math.max(1, r.height + vh * (L.top - L.end))), n = Math.round(q * L.ws.length); if (n === L.n) return;
      for (var i = 0; i < L.ws.length; i++) { var on = i < n; if (L.n < 0 || on !== (i < L.n)) L.ws[i].classList.toggle('on', on); }
      L.n = n; L.el.classList.toggle('lit', n >= L.ws.length); }); }
  ticks.push(lightTick);
  // reveal on scroll
  var els = document.querySelectorAll('.rv');
  if (RM || !('IntersectionObserver' in window)) els.forEach(function(e){ e.classList.add('in'); });
  else { var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function(e){ io.observe(e); }); }
  H.once = function(el, fn, th){ if (!el) return; if (RM || !('IntersectionObserver' in window)) return fn();
    var o = new IntersectionObserver(function(es){ if (es[0].isIntersecting) { o.disconnect(); fn(); } }, { threshold: th || .35 }); o.observe(el); };
  // faq accordions
  document.querySelectorAll('.qa button').forEach(function(b){ b.addEventListener('click', function(){ var q = b.parentElement, o = !q.classList.contains('open');
    q.parentElement.querySelectorAll('.qa').forEach(function(x){ x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', false); });
    if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', true); } }); });
  // wards
  var wards = document.getElementById('wards');
  if (wards) { var pinAt = { north: [210, 52], east: [305, 160], central: [215, 160], west: [105, 150], south: [230, 265] };
    H.ward = function(w){ document.querySelectorAll('.ward').forEach(function(x){ x.classList.toggle('on', x.dataset.w === w); });
      document.querySelectorAll('.map .z').forEach(function(z){ z.classList.toggle('on', z.dataset.w === w); });
      var p = pinAt[w]; document.getElementById('pin').setAttribute('transform', 'translate(' + (p[0] - 210) + ' ' + (p[1] - 52) + ')'); };
    wards.addEventListener('click', function(e){ var b = e.target.closest('button.ward'); if (b) H.ward(b.dataset.w); }); }
  // scroll work, once a frame
  var queued = false, heroSky = document.querySelector('.hero .sky');
  function frame(){ queued = false; var y = scrollY;
    nav.classList.toggle('stuck', y > 30); if (mbar) mbar.classList.toggle('on', y > Math.min(420, hero ? hero.offsetHeight * .6 : 300));
    if (!RM && heroSky && y < innerHeight * 1.2) heroSky.style.transform = 'translateY(' + (y * .22).toFixed(1) + 'px)';
    for (var i = 0; i < ticks.length; i++) ticks[i](); }
  H.kick = function(){ if (!queued) { queued = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', H.kick, { passive: true }); addEventListener('resize', H.kick); addEventListener('load', H.kick);
  setTimeout(H.kick, 0);
  return H;
})();
</script>'''

STRIP = '''<div class="strip" aria-hidden="true"><div class="row" id="strip"><span>No repairs</span><span>No agent commissions</span><span>No hidden fees</span><span>No showings</span><span>Any condition</span><span>Fair cash offers</span><span>Close on your timeline</span><span>Local Newark buyers</span></div></div>'''


def final(h2, lede, extra=""):
    return f'''<section class="sec dark final">
  <div class="wrap">
    <span class="k rv">Ready when you are</span>
    <h2 class="rv d1">{h2}</h2>
    <p class="lede rv d2">{lede}</p>
    <div class="acts rv d3"><a class="btn" href="{OFFER}">Get My Cash Offer</a><a class="btn line" href="{TEL}">Call {PHONE}</a></div>{extra}
  </div>
</section>'''


FINAL_LEDE = ("Whether you’re facing foreclosure, relocating, dealing with an inherited property, or simply need to sell your house fast, "
              "Home Buying Newark is here to help. Contact us today to receive your no-obligation cash offer.")


def page(slug, title, desc, css, body, js):
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#fdf6ec">
<link rel="icon" href="{IMG}mark.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap">
{CURTAIN_HEAD}
<style>{HOME_CSS}{SITE_CSS}{SUB_CSS}{css}{WARM_CSS}</style>
</head>
<body class="pg-{slug.replace("homebuyingnewark-", "")}">

{nav(slug)}
<main id="top">
{body}
</main>

{footer(slug)}
{CORE_JS}
<script>
(function(H){{
{js}
}})(window.HBN);
</script>
{CURTAIN_JS}
</body>
</html>
'''


def hero(pill, h1, lede, right="", one=False, acts=True, sky=True):
    a = (f'<div class="acts"><a class="btn" href="{OFFER}">Get My Cash Offer {ar}</a><a class="btn line" href="{TEL}">Call {PHONE}</a></div>' if acts else "")
    sk = '<div class="sky" aria-hidden="true"><svg id="sky" viewBox="0 0 1600 420" preserveAspectRatio="xMidYMax slice"></svg></div>' if sky else ""
    return f'''<section class="hero in2{" one" if one else ""}">
  {sk}
  <div class="wrap hero-in">
    <div>
      <span class="pill"><i></i>{pill}</span>
      <h1>{h1}</h1>
      <p class="lede">{lede}</p>
      {a}
    </div>
    {right}
  </div>
</section>'''


# ================================================================= HOW IT WORKS
HOW_CSS = '''
/* the journey: one pinned stage, three scenes */
.jr{position:relative;height:420vh;background:linear-gradient(var(--paper),#eaf0f5)}
.jr-pin{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;display:flex;align-items:center}
.jr-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(30px,6vw,90px);align-items:center;width:min(1200px,100%)}
.jr-rail{display:flex;align-items:center;gap:10px;margin-bottom:34px}
.jr-rail i{display:grid;place-items:center;width:44px;height:44px;flex:none;border-radius:50%;font:800 17px var(--head);font-style:normal;color:var(--mut);background:#fff;box-shadow:inset 0 0 0 2px #d6dee7;transition:background .4s,color .4s,box-shadow .4s,transform .4s var(--ease)}
.jr-rail i.on{background:var(--teal);color:#06231f;box-shadow:0 10px 24px -10px rgba(40,189,182,.9);transform:scale(1.06)}
.jr-rail b{position:relative;flex:1;max-width:90px;height:3px;border-radius:3px;background:#d6dee7;overflow:hidden}
.jr-rail u{position:absolute;inset:0;background:var(--teal);transform:scaleX(0);transform-origin:left}
.jr-copy{display:grid}
.jr-c{grid-area:1/1;opacity:0;transform:translateY(28px);filter:blur(6px);transition:opacity .55s var(--ease),transform .65s var(--ease),filter .55s;pointer-events:none}
.jr-c.on{opacity:1;transform:none;filter:none;pointer-events:auto}
.jr-c h2{font-size:clamp(2.2rem,4.6vw,4rem);margin-top:14px}
.jr-c p{font-size:clamp(1.02rem,1.4vw,1.18rem);color:var(--mut);margin-top:18px;max-width:520px}
.jr-c .tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:22px}
.jr-c .tags span{display:inline-flex;align-items:center;gap:7px;padding:8px 13px;border-radius:99px;background:#fff;box-shadow:0 1px 0 var(--line);font:700 14px var(--head);color:var(--navy)}
.jr-c .tags svg{width:16px;height:16px;color:var(--teal)}
.jr-stage{position:relative;width:min(540px,100%);aspect-ratio:1;justify-self:center}
.jr-stage::before{content:"";position:absolute;inset:4%;border-radius:50%;background:radial-gradient(circle,rgba(40,189,182,.22),rgba(40,189,182,0) 68%)}
.sc{position:absolute;inset:0;display:grid;place-items:center;opacity:0;transform:scale(.92) translateY(30px);transition:opacity .5s var(--ease),transform .7s var(--ease);pointer-events:none}
.sc.on{opacity:1;transform:none}
/* scene 1: a phone, the form fills itself in */
.phone{position:relative;width:56%;aspect-ratio:9/18.5;border-radius:38px;background:#0d1626;padding:12px;box-shadow:0 50px 80px -40px rgba(18,29,49,.7),inset 0 0 0 2px #2a3b58}
.phone::before{content:"";position:absolute;top:20px;left:50%;width:30%;height:16px;border-radius:12px;background:#0d1626;transform:translateX(-50%);z-index:2}
.scr{height:100%;border-radius:28px;background:#fff;overflow:hidden;padding:48px 16px 16px;display:flex;flex-direction:column;gap:12px}
.ph-top{display:flex;align-items:center;gap:8px;font:800 12px var(--head);color:var(--navy)}.ph-top img{width:24px;height:auto}
.ph-h{font:800 1.15rem/1.15 var(--head);color:var(--ink);margin-top:8px;letter-spacing:-.02em}
.ph-f small{display:block;font:700 10.5px var(--head);color:var(--navy);margin-bottom:5px}
.ph-in{display:flex;align-items:center;height:40px;padding:0 11px;border-radius:10px;border:1.5px solid var(--teal);background:#fff;box-shadow:0 0 0 4px rgba(40,189,182,.14);font:600 12.5px var(--sans);color:var(--ink);white-space:nowrap;overflow:hidden}
.ph-in i{width:1.5px;height:17px;background:var(--teal);margin-left:1px;animation:caret 1s steps(1) infinite}
@keyframes caret{50%{opacity:0}}
.ph-btn{display:grid;place-items:center;height:42px;border-radius:10px;background:var(--teal);color:#06231f;font:800 13px var(--head);transition:transform .2s,filter .2s}
.ph-btn.press{transform:scale(.94);filter:brightness(.9)}
.ph-ok{display:flex;align-items:center;gap:8px;padding:10px;border-radius:10px;background:var(--tealbg);color:var(--navy);font:800 12px var(--head);opacity:0;transform:translateY(10px);transition:opacity .4s,transform .4s var(--ease)}
.ph-ok.on{opacity:1;transform:none}.ph-ok svg{width:18px;height:18px;color:var(--teal);flex:none}
.ph-sk{height:8px;border-radius:5px;background:#eef2f6}.ph-sk.s{width:60%}
.ph-ch{display:flex;flex-wrap:wrap;gap:6px}.ph-ch i{height:24px;width:30%;border-radius:99px;box-shadow:inset 0 0 0 1.5px #e3e8ee}.ph-ch i:nth-child(2){width:40%}.ph-ch i:nth-child(4){width:46%}
.ph-pv{margin-top:auto;text-align:center;font:500 10.5px var(--sans);color:var(--mut)}
.ring{position:absolute;left:50%;top:50%;width:74%;aspect-ratio:1;border-radius:50%;border:2px solid rgba(40,189,182,.35);transform:translate(-50%,-50%) scale(.7);opacity:0;animation:rring 2.8s ease-out infinite}
.ring.r2{animation-delay:1.4s}
@keyframes rring{0%{opacity:.9;transform:translate(-50%,-50%) scale(.62)}100%{opacity:0;transform:translate(-50%,-50%) scale(1.15)}}
/* scene 2: the envelope opens on the cash offer */
.env{position:relative;width:78%;aspect-ratio:1.5;margin-top:22%;perspective:900px}
.env-back{position:absolute;inset:0;border-radius:14px;background:#1d2f4d}
.letter{position:absolute;left:6%;right:6%;top:6%;height:118%;border-radius:10px;background:#fff;padding:7% 7% 0;box-shadow:0 10px 30px -14px rgba(0,0,0,.45);transform:translateY(0)}
.lt-h{display:flex;align-items:center;gap:9px}.lt-h img{width:30px;height:auto}.lt-h b{font:800 clamp(13px,1.5vw,17px) var(--head);letter-spacing:.08em;color:var(--navy)}
.lt-to{font:600 11.5px var(--sans);color:var(--mut);margin-top:6px}
.letter ul{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:7px}
.letter li{display:flex;justify-content:space-between;gap:10px;padding-bottom:6px;border-bottom:1px dashed #dbe2ea;font:700 clamp(11px,1.2vw,13.5px) var(--head);color:var(--ink)}
.letter li span{color:var(--teal);font-weight:800}
.lt-stamp{position:absolute;right:7%;top:30%;padding:7px 10px;border:3px solid var(--teal);border-radius:8px;color:var(--teal);font:800 12px/1.1 var(--head);letter-spacing:.08em;text-align:center;transform:rotate(-12deg) scale(1.6);opacity:0;transition:opacity .25s,transform .35s cubic-bezier(.3,1.6,.5,1)}
.lt-stamp.on{opacity:.92;transform:rotate(-12deg) scale(1)}
.env-front{position:absolute;inset:0;border-radius:14px;background:linear-gradient(160deg,#2a4169,#20314d);clip-path:polygon(0 0,50% 52%,100% 0,100% 100%,0 100%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}
.env-front::after{content:"Home Buying Newark";position:absolute;left:0;right:0;bottom:14%;text-align:center;font:800 clamp(10px,1.1vw,13px) var(--head);letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.55)}
.env-flap{position:absolute;left:0;right:0;top:0;height:56%;background:linear-gradient(#34507d,#2a4169);clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:50% 0;transform:rotateX(0deg);z-index:3;backface-visibility:visible}
.env-flap.back{z-index:-1}
/* scene 3: pick the day, take the cash, hand over the keys */
.cal{position:relative;width:74%;margin-right:12%;border-radius:22px;background:#fff;padding:20px;box-shadow:0 40px 70px -40px rgba(18,29,49,.6),0 0 0 1px var(--line)}
.cal-h{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:14px}.cal-h b{font:800 1.15rem var(--head);color:var(--navy)}.cal-h span{font:700 12px var(--head);color:var(--teal);letter-spacing:.1em;text-transform:uppercase}
.cal-g{position:relative;display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center}
.cal-g em{font:700 10.5px var(--head);font-style:normal;color:var(--mut);padding-bottom:4px}
.cal-g span{position:relative;display:grid;place-items:center;aspect-ratio:1;border-radius:9px;font:700 clamp(11px,1.2vw,13.5px) var(--head);color:var(--ink);transition:background .25s,color .25s}
.cal-g span.sw{background:var(--tealbg);color:var(--navy)}
.cal-g span.pick{background:var(--teal);color:#06231f}
.cal-g svg{position:absolute;inset:-22%;width:144%;height:144%;overflow:visible;pointer-events:none}
.cal-g circle{fill:none;stroke:var(--navy);stroke-width:3;stroke-linecap:round}
.keys{position:absolute;right:0;top:8%;width:25%;transform-origin:50% 0;transform:translateY(-140%)}
.keys svg{width:100%;height:auto;overflow:visible;filter:drop-shadow(0 16px 16px rgba(18,29,49,.35))}
.cash{position:absolute;left:4%;bottom:8%;display:flex;align-items:center;gap:9px;padding:12px 16px;border-radius:14px;background:var(--navy);color:#fff;font:800 15px var(--head);box-shadow:0 20px 40px -18px rgba(18,29,49,.8);opacity:0;transform:translateY(16px) scale(.9);transition:opacity .4s,transform .5s cubic-bezier(.3,1.5,.5,1)}
.cash.on{opacity:1;transform:none}.cash svg{width:20px;height:20px;color:var(--teal2)}
@media (max-width:860px){
  .jr{height:400vh}
  .jr-in{grid-template-columns:1fr;grid-template-rows:auto auto;gap:6px;align-content:center;padding-top:64px;padding-bottom:84px}
  .jr-stage{order:-1;--sz:max(180px,min(80vw,calc(100svh - 440px),400px));width:var(--sz)}
  .jr-rail{margin-bottom:14px}.jr-rail i{width:36px;height:36px;font-size:15px}
  .jr-c h2{font-size:clamp(1.8rem,7.6vw,2.4rem);margin-top:8px}
  .jr-c p{font-size:.98rem;margin-top:10px}
  .jr-c .tags{display:none}
  /* the phone mockup is sized from the stage, so it never runs into the steps */
  .phone{width:calc(var(--sz) * .5);aspect-ratio:9/17.6;font-size:calc(var(--sz) * .04);border-radius:2.2em;padding:.72em}
  .phone::before{top:1.2em;height:1em;border-radius:1em}
  .scr{border-radius:1.6em;padding:2.9em .9em .9em;gap:.64em}
  .scr>*{flex:none}
  .ph-top{font-size:.9em;gap:.6em}.ph-top img{width:2.1em}
  .ph-h{font-size:1.25em;margin-top:.3em}
  .ph-sk{height:.6em}
  .ph-f small{font-size:.82em;margin-bottom:.4em}
  .ph-in{height:2.7em;padding:0 .8em;border-radius:.8em;font-size:.92em;box-shadow:0 0 0 .3em rgba(40,189,182,.14)}
  .ph-in i{height:1.3em}
  .ph-btn{height:2.7em;border-radius:.8em;font-size:.95em}
  .ph-ok{padding:.6em .7em;border-radius:.8em;font-size:.9em;gap:.5em}.ph-ok svg{width:1.4em;height:1.4em}
  .ph-ok~*{display:none}
  /* the calendar sits higher so "Cash in hand" never covers the dates */
  .s3 .cal{margin-bottom:17%}
  .cash{bottom:1%;padding:9px 13px;font-size:13px}
}
@media (max-width:860px) and (orientation:landscape){
  .jr-in{grid-template-columns:minmax(0,1fr) auto;gap:30px;padding-top:56px;padding-bottom:10px}
  .jr-stage{order:0;--sz:max(160px,min(44vw,calc(100svh - 76px)))}
}
.rm .jr{height:auto}.rm .jr-pin{position:relative;height:auto;padding:110px 0}
.rm .jr-c{position:relative;opacity:1;transform:none;filter:none;margin-bottom:34px}.rm .jr-copy{display:block}

/* what you skip */
.sk{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(30px,6vw,90px);align-items:start}
.sk-h{position:sticky;top:130px}
.sk-list{list-style:none;margin:0;padding:0}
.sk-list li{position:relative;display:block;padding:clamp(14px,2vw,22px) 120px clamp(14px,2vw,22px) 0;border-bottom:1px solid var(--line);font:800 clamp(2rem,5.2vw,4.2rem)/1.08 var(--head);letter-spacing:-.035em}
.sk-list span{color:var(--ink);background:linear-gradient(var(--teal),var(--teal)) no-repeat 0 62%/0% .1em;transition:color .6s,background-size .8s cubic-bezier(.7,0,.25,1)}
.sk-list em{position:absolute;right:0;top:50%;margin-top:-16px;display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:99px;background:var(--tealbg);color:var(--navy);font:800 13px var(--head);font-style:normal;opacity:0;transform:translateX(-10px);transition:opacity .4s .35s,transform .5s .35s var(--ease)}
.sk-list em svg{width:15px;height:15px;color:var(--teal)}
.sk-list li.on span{color:#9aa6b6;background-size:100% .1em}.sk-list li.on em{opacity:1;transform:none}
@media (max-width:860px){.sk{grid-template-columns:1fr}.sk-h{position:relative;top:0}.sk-list li{padding-right:100px}.sk-list em{font-size:12px;padding:6px 10px;margin-top:-14px}}
'''

CAL = "".join(f"<em>{d}</em>" for d in "SMTWTFS") + "<span></span>" * 2 + "".join(
    f'<span data-d="{d}">{d}</span>' if d != 18 else f'<span data-d="{d}" id="jrPick">{d}<svg viewBox="0 0 100 100"><circle id="jrRing" cx="50" cy="50" r="44" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg></span>'
    for d in range(1, 31))
KEYS = '''<svg viewBox="0 0 120 230"><circle cx="60" cy="22" r="15" fill="none" stroke="#9aa6b6" stroke-width="5"/>
  <g transform="rotate(-8 60 40)"><path d="M60 36 v8" stroke="#9aa6b6" stroke-width="5"/><circle cx="60" cy="68" r="22" fill="#28bdb6"/><circle cx="60" cy="68" r="8" fill="#eaf0f5"/>
  <rect x="54" y="88" width="12" height="92" rx="3" fill="#28bdb6"/><path d="M66 140h14v10H66M66 160h20v10H66" fill="#28bdb6"/></g>
  <g transform="rotate(14 60 40)"><circle cx="60" cy="66" r="19" fill="#20314d"/><circle cx="60" cy="66" r="7" fill="#eaf0f5"/><rect x="55" y="83" width="10" height="80" rx="3" fill="#20314d"/>
  <path d="M65 128h12v9H65M65 146h16v9H65" fill="#20314d"/></g>
  <g transform="translate(24 150) rotate(-12)"><rect width="56" height="34" rx="6" fill="#fff" stroke="#d6dee7" stroke-width="2"/><text x="28" y="22" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="12" letter-spacing="1.5" fill="#20314d">SOLD</text></g></svg>'''

HOW_BODY = hero("How it works", f'Sold in 3 <span class="t">simple steps.{SCRIB}</span>',
                "No waiting on buyers, no open houses and no guessing. Tell us about your house, get a fair cash offer, and close on the date you pick.",
                one=True) + "\n" + STRIP + f'''
<section class="jr" id="journey" aria-label="The three steps">
  <div class="jr-pin">
    <div class="wrap jr-in">
      <div class="jr-txt">
        <div class="jr-rail" aria-hidden="true"><i class="on">1</i><b><u></u></b><i>2</i><b><u></u></b><i>3</i></div>
        <div class="jr-copy">
          <article class="jr-c on"><span class="k">Step 1</span><h2>Tell us about your house.</h2><p>Call Shalom at {PHONE} or fill out the short form with your address. It’s free, with no obligation.</p>
            <div class="tags"><span>{ck}Free</span><span>{ck}No obligation</span><span>{ck}About a minute</span></div></article>
          <article class="jr-c"><span class="k">Step 2</span><h2>Get a fair cash offer.</h2><p>We look at the property and give you an honest, straightforward cash offer. No repairs, no inspections, no agent commissions, and no pressure to say yes.</p>
            <div class="tags"><span>{ck}Fair and honest</span><span>{ck}No hidden fees</span><span>{ck}Yours to decide</span></div></article>
          <article class="jr-c"><span class="k">Step 3</span><h2>Close when you’re ready.</h2><p>You pick the closing date. Skip the repairs, cleaning and agent fees, and walk away with cash.</p>
            <div class="tags"><span>{ck}You pick the date</span><span>{ck}Sold as-is</span><span>{ck}Paid in cash</span></div></article>
        </div>
      </div>
      <div class="jr-stage" aria-hidden="true">
        <div class="sc s1 on"><span class="ring"></span><span class="ring r2"></span><div class="phone"><div class="scr">
          <div class="ph-top"><img src="{IMG}mark.png" alt="" width="297" height="246">Home Buying Newark</div>
          <p class="ph-h">Get your cash offer</p><span class="ph-sk s"></span>
          <div class="ph-f"><small>Property address</small><span class="ph-in"><b id="jrType"></b><i></i></span></div>
          <span class="ph-btn" id="jrBtn">Get My Offer</span>
          <div class="ph-ok" id="jrOk">{ck}Sent to Shalom</div>
          <span class="ph-sk"></span><span class="ph-sk s"></span>
          <div class="ph-ch"><i></i><i></i><i></i><i></i><i></i></div>
          <p class="ph-pv">Your information stays private.</p>
        </div></div></div>
        <div class="sc s2"><div class="env" id="jrEnv"><div class="env-back"></div>
          <div class="letter" id="jrLetter"><div class="lt-h"><img src="{IMG}mark.png" alt="" width="297" height="246"><b>CASH OFFER</b></div><p class="lt-to">For: 123 Main St, Newark, NJ</p>
            <ul><li>Repairs<span>None</span></li><li>Inspections<span>None</span></li><li>Agent commission<span>None</span></li><li>Hidden fees<span>None</span></li><li>Obligation<span>None</span></li></ul>
            <div class="lt-stamp" id="jrStamp">FAIR<br>CASH</div></div>
          <div class="env-front"></div><div class="env-flap" id="jrFlap"></div></div></div>
        <div class="sc s3"><div class="cal"><div class="cal-h"><b>Closing day</b><span>You pick</span></div><div class="cal-g">{CAL}</div></div>
          <div class="keys" id="jrKeys">{KEYS}</div>
          <div class="cash" id="jrCash">{I(ICON["cash"])}Cash in hand</div></div>
      </div>
    </div>
  </div>
</section>

<section class="sec" id="skip">
  <div class="wrap sk">
    <div class="sk-h"><span class="k rv">What you skip</span><h2 class="h2 rv d1">All the hard parts of selling. Gone.</h2>
      <p class="lede rv d2">Skip the repairs, showings, agent commissions, and lengthy waiting periods. We buy houses in any condition and make selling your home fast, simple, and hassle-free.</p>
      <a class="more rv d3" href="{U("homebuyingnewark-faq")}">Questions? Read the FAQ {ar}</a></div>
    <ul class="sk-list" id="skList">''' + "".join(f"<li><span>{t}</span><em>{ck}Skipped</em></li>" for t in
                                              ["Repairs", "Cleaning", "Showings", "Inspections", "Agent commissions", "Hidden fees", "Waiting on buyers"]) + f'''</ul>
  </div>
</section>
''' + final("We’re here when you’re ready.", FINAL_LEDE)

HOW_JS = r'''
var jr = document.getElementById('journey'), cl = H.cl;
var cs = [].slice.call(jr.querySelectorAll('.jr-c')), sc = [].slice.call(jr.querySelectorAll('.sc')), rail = [].slice.call(jr.querySelectorAll('.jr-rail i')), fills = [].slice.call(jr.querySelectorAll('.jr-rail u'));
var typeEl = document.getElementById('jrType'), btn = document.getElementById('jrBtn'), ok = document.getElementById('jrOk'), ADDR = '123 Main St, Newark, NJ';
var flap = document.getElementById('jrFlap'), letter = document.getElementById('jrLetter'), stamp = document.getElementById('jrStamp');
var ring = document.getElementById('jrRing'), pick = document.getElementById('jrPick'), keys = document.getElementById('jrKeys'), cash = document.getElementById('jrCash');
var cells = [].slice.call(jr.querySelectorAll('.cal-g span[data-d]')), last = -1, typed = -1, swept = -1;
function back(t){ var c = 1.7; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }
function tick(){
  var p = H.RM ? .999 : H.prog(jr), idx = p < .34 ? 0 : p < .67 ? 1 : 2;
  if (H.RM) idx = 1;
  if (idx !== last) { cs.forEach(function(c, i){ c.classList.toggle('on', H.RM || i === idx); }); sc.forEach(function(s, i){ s.classList.toggle('on', i === idx); });
    rail.forEach(function(r, i){ r.classList.toggle('on', i <= idx); }); last = idx; }
  fills.forEach(function(u, i){ u.style.transform = 'scaleX(' + cl((p - i * .34) / .3).toFixed(3) + ')'; });
  // scene 1: the address types itself, the button is pressed, sent
  var a = H.RM ? 1 : cl(p / .3), n = Math.round(cl(a / .55) * ADDR.length);
  if (n !== typed) { typeEl.textContent = ADDR.slice(0, n); typed = n; }
  btn.classList.toggle('press', a > .62 && a < .74); ok.classList.toggle('on', a > .74);
  // scene 2: the flap opens, the offer slides out, stamped
  var b = H.RM ? 1 : cl((p - .34) / .3), f = cl((b - .08) / .3);
  flap.style.transform = 'rotateX(' + (f * 178).toFixed(1) + 'deg)'; flap.classList.toggle('back', f > .5);
  var l = cl((b - .36) / .4); l = 1 - Math.pow(1 - l, 3);
  letter.style.transform = 'translateY(' + (-l * 64).toFixed(2) + '%)'; stamp.classList.toggle('on', b > .82);
  // scene 3: the days sweep, the day is circled, the keys drop in
  var c = H.RM ? 1 : cl((p - .67) / .3), s = Math.round(cl(c / .32) * 17);
  if (s !== swept) { cells.forEach(function(x, i){ x.classList.toggle('sw', i < s && i !== 17); }); swept = s; }
  var rr = cl((c - .3) / .22); ring.style.strokeDashoffset = (1 - rr).toFixed(3); pick.classList.toggle('pick', rr > .98);
  var k = cl((c - .52) / .34), ang = 24 * Math.exp(-4.2 * k) * Math.sin(k * 15);
  keys.style.transform = 'translateY(' + ((1 - back(k)) * -140).toFixed(1) + '%) rotate(' + (k > 0 ? ang : 0).toFixed(2) + 'deg)';
  cash.classList.toggle('on', c > .86);
}
H.ticks.push(tick); tick();

// what you skip: each line is struck through as it reaches the middle of the screen
var sk = [].slice.call(document.querySelectorAll('#skList li'));
if (H.RM || !('IntersectionObserver' in window)) sk.forEach(function(li){ li.classList.add('on'); });
else { var o = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('on'); o.unobserve(e.target); } }); }, { rootMargin: '0px 0px -42% 0px' });
  sk.forEach(function(li){ o.observe(li); }); }
'''

# ================================================================= SITUATIONS
SIT = [
    ("Facing foreclosure", "fore", "If you’re behind on payments, a fast cash sale can be a straightforward way forward. We make fair cash offers and can close on a flexible timeline.",
     ["A fast, no-obligation cash offer", "No repairs or showings while you decide", "A closing date that works for you"], "house-a.jpg", "30% 40%"),
    ("Inherited property", "key", "Managing an inherited property can be a lot, especially if it needs work or you live far away. We buy inherited homes as-is, so you don’t have to clean out, fix up or list it.",
     ["We buy it exactly as it is", "No cleaning out or renovations", "A simple, transparent process"], "house-b.jpg", "50% 50%"),
    ("Relocating", "move", "When you need to move, waiting months for a buyer isn’t an option. Get a fair cash offer and close on the date that fits your move.",
     ["Close on your schedule", "No showings while you pack", "No agent commissions"], "house-a.jpg", "70% 55%"),
    ("Divorce", "split", "Selling a shared home is easier when it’s quick and simple. We provide a fair cash offer and a straightforward sale so everyone can move forward.",
     ["One fair cash offer", "Flexible closing", "No lengthy listing process"], "house-b.jpg", "20% 60%"),
    ("Fire or water damage", "fire", "From fire-damaged and water-damaged homes to fixer-uppers, we purchase properties exactly as they are. No repairs, cleaning, or renovations required.",
     ["Any condition, as-is", "No inspections to pass", "No repair costs for you"], "house-a.jpg", "50% 30%"),
    ("Fixer-uppers & outdated homes", "tool", "Whether your home is outdated or needs major work, we buy it as it stands. Skip the renovations, the contractors and the waiting.",
     ["No repairs or renovations", "No cleaning required", "A fair cash offer"], "house-b.jpg", "80% 40%"),
    ("Vacant or unwanted houses", "empty", "We buy homes in any condition, including distressed, vacant and unwanted properties. Close on your schedule with a straightforward cash sale.",
     ["Distressed and vacant homes", "Close on your schedule", "No hidden fees"], "house-a.jpg", "15% 50%"),
    ("Just want to sell, fast", "home", "Skip the repairs, showings, agent commissions, and lengthy waiting periods. We make selling your home fast, simple, and hassle-free.",
     ["Fair cash offers", "No hidden fees", "Close on your timeline"], "house-b.jpg", "60% 70%"),
]
SITS_CSS = '''
/* hero: the last words roll like a ticker */
.roll{display:inline-grid;vertical-align:bottom;height:1.12em;overflow:hidden;color:var(--teal)}
.roll>span{grid-area:1/1;transform:translateY(105%);transition:transform .65s cubic-bezier(.7,0,.25,1);white-space:nowrap}
.roll>span.on{transform:none}.roll>span.up{transform:translateY(-105%)}
.rm .roll>span{transition:none}

/* hover list */
.hl{margin-top:50px;border-top:1px solid var(--line)}
.hr{position:relative;border-bottom:1px solid var(--line)}
.hr-h{width:100%;display:grid;grid-template-columns:70px minmax(0,1fr) auto;align-items:center;gap:18px;border:0;background:none;padding:clamp(18px,2.4vw,28px) 0;text-align:left;cursor:pointer;color:var(--ink)}
.hr-h .n{font:600 14px "IBM Plex Mono",monospace;color:var(--mut)}
.hr-h .t{font:800 clamp(1.6rem,3.8vw,3.2rem)/1.05 var(--head);letter-spacing:-.035em;transition:color .35s,transform .5s var(--ease)}
.hr-h .go{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;box-shadow:inset 0 0 0 1.5px #d4dce5;color:var(--navy);transition:background .35s,color .35s,transform .5s var(--ease),box-shadow .35s}
.hr-h .go svg{width:20px;height:20px}
.hr.on .hr-h .t{color:var(--navy);transform:translateX(8px)}
.hr.on .hr-h .go{background:var(--teal);color:#06231f;box-shadow:none;transform:rotate(90deg)}
.hr-b{display:grid;grid-template-rows:0fr;transition:grid-template-rows .55s var(--ease)}
.hr.on .hr-b{grid-template-rows:1fr}
.hr-b>div{overflow:hidden}
.hr-in{display:grid;grid-template-columns:70px minmax(0,1fr) minmax(0,.9fr);gap:18px;padding:6px 14px 44px 0}
.hr-txt{grid-column:2}
.hr-txt p{color:var(--mut);max-width:560px;font-size:1.06rem}
.hr-txt ul{list-style:none;margin:18px 0 0;padding:0;display:grid;gap:9px}
.hr-txt li{display:flex;align-items:center;gap:10px;font:700 15.5px var(--head);color:var(--navy)}.hr-txt li svg{width:19px;height:19px;color:var(--teal);flex:none}
.hr-txt .btn{margin-top:24px;height:50px}
.hr-pic{position:relative;align-self:start;border-radius:20px;overflow:hidden;aspect-ratio:4/3;box-shadow:0 30px 60px -30px rgba(18,29,49,.6);
  transform:rotate(-7deg) translateY(30px) scale(.9);opacity:0;transition:transform .8s cubic-bezier(.2,.9,.25,1.15),opacity .5s}
.hr.on .hr-pic{transform:rotate(2.5deg);opacity:1;transition-delay:.12s}
.hr-pic img{width:100%;height:100%;object-fit:cover}
.hr-pic::after{content:"";position:absolute;inset:0;background:linear-gradient(200deg,rgba(32,49,77,0) 40%,rgba(18,29,49,.75))}
.hr-pic b{position:absolute;left:16px;bottom:16px;z-index:1;display:flex;align-items:center;gap:10px;color:#fff;font:800 15px var(--head)}
.hr-pic b i{display:grid;place-items:center;width:42px;height:42px;border-radius:12px;background:var(--teal);color:#06231f}.hr-pic b svg{width:22px;height:22px}
@media (max-width:860px){
  .hr-h{grid-template-columns:40px minmax(0,1fr) auto;gap:12px}.hr-h .go{width:44px;height:44px}
  .hr-in{grid-template-columns:1fr;padding-bottom:26px}.hr-txt{grid-column:1}.hr-pic{display:none}
}

/* condition dial */
.cd{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(30px,5vw,70px);align-items:center;margin-top:50px}
.cd-art{position:relative;border-radius:28px;background:radial-gradient(120% 90% at 50% 0%,#2a4169,#152239 70%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);overflow:hidden;padding:4% 4% 0}
.cd-art svg{display:block;width:100%;height:auto}
.cd-art .tag{position:absolute;left:18px;top:16px;padding:7px 12px;border-radius:99px;background:rgba(255,255,255,.1);font:700 13px var(--head);color:#dfe8f2}
.drip{animation:drip 1.6s ease-in infinite}.drip.d2{animation-delay:.55s}.drip.d3{animation-delay:1.1s}
@keyframes drip{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(120px);opacity:0}}
.smk{transform-box:fill-box;transform-origin:50% 100%;animation:smk 4.5s ease-out infinite}.smk.k2{animation-delay:1.5s}.smk.k3{animation-delay:3s}
@keyframes smk{0%{transform:translateY(10px) scale(.6);opacity:0}25%{opacity:.75}100%{transform:translateY(-90px) scale(1.6);opacity:0}}
.cd-ui label{color:#fff;font-size:14px;margin:0}
.cd-range{position:relative;margin-top:16px}
.cd-range input{-webkit-appearance:none;appearance:none;width:100%;height:12px;border-radius:12px;background:linear-gradient(90deg,var(--teal),#e0a14a 60%,#c2473b);outline:none;margin:0;cursor:pointer;touch-action:none}
.cd-range input::-webkit-slider-thumb{-webkit-appearance:none;width:34px;height:34px;border-radius:50%;background:#fff;border:0;box-shadow:0 6px 16px rgba(0,0,0,.45),inset 0 0 0 7px var(--navy);cursor:grab}
.cd-range input::-moz-range-thumb{width:34px;height:34px;border-radius:50%;background:#fff;border:0;box-shadow:0 6px 16px rgba(0,0,0,.45),inset 0 0 0 7px var(--navy);cursor:grab}
.cd-range input:focus-visible{box-shadow:0 0 0 4px rgba(95,214,207,.45)}
.cd-ticks{display:flex;justify-content:space-between;margin-top:12px;gap:4px}
.cd-ticks button{border:0;background:none;padding:6px 0;color:rgba(238,243,248,.55);font:700 12.5px var(--head);cursor:pointer;transition:color .25s;flex:1;text-align:center}
.cd-ticks button:first-child{text-align:left}.cd-ticks button:last-child{text-align:right}
.cd-ticks button.on{color:#fff}
.cd-card{margin-top:28px;border-radius:22px;background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1);padding:8px 22px}
.cd-row{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:14px 0;border-bottom:1px solid rgba(255,255,255,.08);font:700 15px var(--head);color:rgba(238,243,248,.7)}
.cd-row:last-child{border-bottom:0}
.cd-row b{color:#fff;font-weight:800;text-align:right}
.cd-row.yes b{display:inline-flex;align-items:center;gap:8px;color:var(--teal2);font-size:1.05rem}
.cd-row.yes b svg{width:20px;height:20px}
.cd-row.yes.pop b{animation:pop .5s var(--ease)}
@keyframes pop{40%{transform:scale(1.12)}}
@media (max-width:860px){.cd{grid-template-columns:1fr}.cd-ticks button{font-size:11px}}

/* their three services */
.svc{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:46px;perspective:1200px}
.sv{position:relative;background:#fff;border-radius:24px;padding:30px 28px 32px;box-shadow:0 1px 0 var(--line),0 30px 50px -40px rgba(18,29,49,.5);overflow:hidden}
.sv.rv{transform:translateY(40px) rotateX(14deg);transform-origin:50% 100%}
.sv.rv.in{transform:none}
.sv .n{font:600 13px "IBM Plex Mono",monospace;color:var(--mut)}
.sv b.i{display:grid;place-items:center;width:54px;height:54px;border-radius:16px;background:var(--tealbg);color:var(--teal);margin-top:16px}.sv b.i svg{width:26px;height:26px}
.sv h3{font-size:1.4rem;margin-top:20px}.sv p{color:var(--mut);margin-top:10px;font-size:15.5px}
.sv::after{content:"";position:absolute;right:-50px;top:-50px;width:150px;height:150px;border-radius:50%;border:22px solid rgba(40,189,182,.08)}
@media (max-width:860px){.svc{grid-template-columns:1fr}}
'''
ROLL = ["inherited.", "facing foreclosure.", "fire-damaged.", "water-damaged.", "vacant.", "fixer-uppers.", "outdated.", "unwanted."]
HOUSE = '''<svg viewBox="40 24 400 336" role="img" aria-label="A house that changes condition as you move the slider">
  <defs>
    <linearGradient id="stain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4630" stop-opacity=".75"/><stop offset="1" stop-color="#5a4630" stop-opacity="0"/></linearGradient>
    <radialGradient id="soot" cx="50%" cy="100%" r="80%"><stop offset="0" stop-color="#050505" stop-opacity=".95"/><stop offset="1" stop-color="#050505" stop-opacity="0"/></radialGradient>
    <radialGradient id="smoke"><stop offset="0" stop-color="#9aa3ad" stop-opacity=".8"/><stop offset="1" stop-color="#9aa3ad" stop-opacity="0"/></radialGradient>
  </defs>
  <rect x="0" y="330" width="480" height="50" fill="#9ccf8e"/>
  <rect x="306" y="66" width="30" height="60" fill="#46628f"/><rect x="302" y="60" width="38" height="10" fill="#7d9bcb"/>
  <rect x="110" y="150" width="260" height="180" fill="#eef2f6"/>
  <g stroke="#d5dde6" stroke-width="1.5">''' + "".join(f'<path d="M110 {y}h260"/>' for y in range(164, 330, 14)) + '''</g>
  <polygon points="88,154 240,58 392,154" fill="#5a7bb0"/><path d="M88 154 240 58 392 154" fill="none" stroke="#7d9bcb" stroke-width="5" stroke-linejoin="round"/>
  <g id="cdGlass" fill="#bfe9ff"><rect x="142" y="182" width="56" height="52"/><rect x="282" y="182" width="56" height="52"/><rect x="142" y="258" width="56" height="52"/></g>
  <g fill="none" stroke="#20314d" stroke-width="4"><rect x="140" y="180" width="60" height="56"/><rect x="280" y="180" width="60" height="56"/><rect x="140" y="256" width="60" height="56"/>
    <path d="M170 180v56M140 208h60M310 180v56M280 208h60M170 256v56M140 284h60"/></g>
  <rect x="270" y="250" width="44" height="80" fill="#28bdb6"/><circle cx="305" cy="292" r="3" fill="#06231f"/>
  <rect x="262" y="330" width="60" height="8" fill="#9aa6b6"/>
  <g fill="#2f7a5a"><circle cx="128" cy="326" r="16"/><circle cx="150" cy="328" r="12"/><circle cx="350" cy="326" r="16"/><circle cx="368" cy="329" r="11"/></g>
  <g id="cdL1" opacity="0">
    <rect x="110" y="150" width="260" height="180" fill="#cdb58a" opacity=".55"/>
    <g fill="#7a5a3a"><rect x="126" y="180" width="12" height="56"/><rect x="202" y="180" width="12" height="56"/><rect x="266" y="180" width="12" height="56"/><rect x="342" y="180" width="12" height="56" transform="rotate(6 348 208)"/></g>
    <path d="M262 246h60l-6 -10h-48z" fill="#a47d4c"/><g stroke="#e8d7b5" stroke-width="3"><path d="M272 236v10M284 236v10M296 236v10M308 236v10"/></g>
  </g>
  <g id="cdL2" opacity="0">
    <g fill="#a8916d" opacity=".9"><path d="M118 170c14-6 26 4 22 14s-20 6-24 0z"/><path d="M218 296c10-8 30-2 26 10s-24 8-28 2z"/><path d="M330 160c12 0 18 12 10 18s-22-2-16-12z"/><path d="M222 172c8-4 18 2 14 9s-16 3-14-9z"/></g>
    <g stroke="#ffffff" stroke-width="2" fill="none"><path d="M146 262l14 16 -6 8 18 18M188 262l-10 14 8 10"/></g>
    <g fill="#0e1a2e"><rect x="170" y="110" width="18" height="10" transform="rotate(-32 179 115)"/><rect x="260" y="96" width="16" height="10" transform="rotate(32 268 101)"/><rect x="300" y="122" width="20" height="10" transform="rotate(32 310 127)"/></g>
    <path d="M100 156 Q 240 172 380 152" stroke="#8a8f96" stroke-width="5" fill="none"/>
    <g stroke="#6f8a3c" stroke-width="3" stroke-linecap="round"><path d="M40 330l-4 -22M48 330l2 -26M56 330l-6 -18M420 330l4 -24M430 330l-2 -20M440 330l6 -26M196 330l-3 -18M206 330l2 -22M376 330l-2 -20"/></g>
  </g>
  <g id="cdL3" opacity="0">
    <rect x="114" y="158" width="40" height="120" fill="url(#stain)"/><rect x="230" y="160" width="26" height="150" fill="url(#stain)"/><rect x="330" y="158" width="34" height="100" fill="url(#stain)"/>
    <rect x="146" y="236" width="50" height="40" fill="url(#stain)"/><rect x="286" y="236" width="50" height="34" fill="url(#stain)"/>
    <ellipse cx="200" cy="344" rx="90" ry="9" fill="#6fa8c7" opacity=".55"/>
    <g fill="#8cc6e3"><circle class="drip" cx="160" cy="166" r="3"/><circle class="drip d2" cx="248" cy="170" r="3"/><circle class="drip d3" cx="344" cy="162" r="3"/></g>
  </g>
  <g id="cdL4" opacity="0">
    <polygon points="160,104 240,58 330,116 300,150 200,150" fill="#090909" opacity=".75"/>
    <ellipse cx="310" cy="176" rx="46" ry="54" fill="url(#soot)"/><ellipse cx="170" cy="250" rx="44" ry="50" fill="url(#soot)"/>
    <g fill="#141414"><rect x="282" y="182" width="56" height="52"/><rect x="142" y="258" width="56" height="52"/></g>
    <g fill="#8a6a46" stroke="#5e4630" stroke-width="2"><rect x="270" y="190" width="80" height="12" transform="rotate(-14 310 196)"/><rect x="270" y="214" width="80" height="12" transform="rotate(10 310 220)"/>
      <rect x="130" y="270" width="80" height="12" transform="rotate(8 170 276)"/></g>
    <g><circle class="smk" cx="250" cy="64" r="26" fill="url(#smoke)"/><circle class="smk k2" cx="290" cy="90" r="22" fill="url(#smoke)"/><circle class="smk k3" cx="214" cy="80" r="24" fill="url(#smoke)"/></g>
  </g>
</svg>'''
STOPS = ["Move-in ready", "Outdated", "Needs work", "Water damage", "Fire damage"]
SITS_BODY = hero("Situations we buy",
                 'We buy houses that are<br><span class="roll" id="roll">' + "".join(f'<span{" class=on" if i == 0 else ""}>{w}</span>' for i, w in enumerate(ROLL)) + "</span>",
                 "Whether your home is outdated, damaged, inherited, or facing financial challenges, we provide a simple and reliable solution without the delays of the traditional real estate market.",
                 one=True) + "\n" + STRIP + '''
<section class="sec" id="list">
  <div class="wrap">
    <span class="k rv">Situations we help with</span>
    <h2 class="h2 rv d1">Whatever you’re going through, we can help.</h2>
    <p class="lede rv d2">Pick the one that sounds like you.</p>
    <div class="hl rv d2" id="hl">''' + "".join(f'''
      <div class="hr{" on" if i == 0 else ""}"><button class="hr-h" type="button" aria-expanded="{str(i == 0).lower()}"><span class="n">0{i + 1}</span><span class="t">{t}</span><span class="go">{ar}</span></button>
        <div class="hr-b"><div><div class="hr-in"><div class="hr-txt"><p>{d}</p><ul>{"".join(f"<li>{ck}{x}</li>" for x in li)}</ul><a class="btn" href="{OFFER}">Get My Cash Offer {ar}</a></div>
          <div class="hr-pic" aria-hidden="true"><img src="{IMG}{img}" alt="" width="1100" height="825" loading="lazy" style="object-position:{pos}"><b><i>{I(ICON[ic])}</i>{t}</b></div></div></div></div></div>'''
                                                       for i, (t, ic, d, li, img, pos) in enumerate(SIT)) + f'''
    </div>
  </div>
</section>

<section class="sec dark" id="condition">
  <div class="wrap">
    <span class="k rv">We buy houses as-is</span>
    <h2 class="h2 rv d1">Any condition. Seriously.</h2>
    <p class="lede rv d2">Drag the slider. From fire-damaged and water-damaged homes to fixer-uppers, inherited properties, and unwanted houses, we purchase properties exactly as they are.</p>
    <div class="cd">
      <div class="cd-art rv"><span class="tag" id="cdTag">Move-in ready</span>{HOUSE}</div>
      <div class="cd-ui rv d1">
        <label for="cdR">The condition of your house</label>
        <div class="cd-range"><input type="range" id="cdR" min="0" max="4" step="0.05" value="0" aria-valuetext="Move-in ready"></div>
        <div class="cd-ticks">''' + "".join(f'<button type="button" data-v="{i}"{" class=on" if i == 0 else ""}>{s}</button>' for i, s in enumerate(STOPS)) + f'''</div>
        <div class="cd-card">
          <div class="cd-row"><span>Condition</span><b id="cdName">Move-in ready</b></div>
          <div class="cd-row"><span>Repairs you make</span><b>None</b></div>
          <div class="cd-row"><span>Cleaning you do</span><b>None</b></div>
          <div class="cd-row yes" id="cdYes"><span>Will we make an offer?</span><b>{ck}Yes, a fair cash offer</b></div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="sec" id="services">
  <div class="wrap">
    <span class="k rv">Our services</span>
    <h2 class="h2 rv d1">We specialize in one thing: buying homes for cash.</h2>
    <p class="lede rv d2">Home Buying Newark specializes exclusively in purchasing residential properties for cash. Whether your home is outdated, damaged, inherited, or facing financial challenges, we provide a simple and reliable solution.</p>
    <div class="svc">
      <article class="sv rv"><span class="n">01</span><b class="i">{I(ICON["home"])}</b><h3>Property Buying</h3><p>We purchase residential properties directly from homeowners throughout Newark, NJ. Receive a fair cash offer and sell your property without repairs, inspections, or agent commissions.</p></article>
      <article class="sv rv d1"><span class="n">02</span><b class="i">{I(ICON["key"])}</b><h3>We Buy Houses in Newark, NJ</h3><p>Need to sell your house fast? We buy homes in any condition, including distressed, inherited, vacant, fire-damaged, water-damaged, and fixer-upper properties. Close on your schedule with a straightforward cash sale.</p></article>
      <article class="sv rv d2"><span class="n">03</span><b class="i">{I(ICON["shield"])}</b><h3>Real Estate Investors in Newark, NJ</h3><p>As experienced local real estate investors, we provide fast cash offers for homeowners who need a quick, stress-free sale, whether you’re facing foreclosure, divorce, relocation, or simply want to sell your house as-is.</p></article>
    </div>
  </div>
</section>
''' + final("We’re here when you’re ready.", FINAL_LEDE)

SITS_JS = r'''
var cl = H.cl;
// the hero's last words roll by
var roll = [].slice.call(document.querySelectorAll('#roll > span')), ri = 0;
if (!H.RM && roll.length > 1) setInterval(function(){ var a = roll[ri]; ri = (ri + 1) % roll.length; var b = roll[ri];
  a.className = 'up'; b.className = 'on'; setTimeout(function(){ if (a.className === 'up') a.className = ''; }, 700); }, 2300);
// hover list: a row opens on hover (computers) or tap
var rows = [].slice.call(document.querySelectorAll('.hr'));
function open(r){ rows.forEach(function(x){ var on = x === r; x.classList.toggle('on', on); x.querySelector('.hr-h').setAttribute('aria-expanded', on); }); }
rows.forEach(function(r){ var h = r.querySelector('.hr-h');
  h.addEventListener('click', function(){ if (r.classList.contains('on') && !H.FINE) { r.classList.remove('on'); h.setAttribute('aria-expanded', false); } else open(r); });
  if (H.FINE) r.addEventListener('mouseenter', function(){ open(r); }); });
// condition dial
var R = document.getElementById('cdR'), L = [1, 2, 3, 4].map(function(i){ return document.getElementById('cdL' + i); }), glass = document.getElementById('cdGlass');
var name = document.getElementById('cdName'), tag = document.getElementById('cdTag'), yes = document.getElementById('cdYes'), tk = [].slice.call(document.querySelectorAll('.cd-ticks button'));
var STOPS = ['Move-in ready', 'Outdated', 'Needs work', 'Water damage', 'Fire damage'], lastS = 0, touched = false;
function set(v){ L.forEach(function(g, i){ g.setAttribute('opacity', cl(v - i).toFixed(3)); });
  glass.setAttribute('fill', v < 1 ? '#bfe9ff' : v < 2 ? '#9cc2d4' : '#7f9aa8');
  var s = Math.round(v); if (s !== lastS) { lastS = s; name.textContent = tag.textContent = STOPS[s]; R.setAttribute('aria-valuetext', STOPS[s]);
    tk.forEach(function(b, i){ b.classList.toggle('on', i === s); }); yes.classList.remove('pop'); void yes.offsetWidth; yes.classList.add('pop'); } }
R.addEventListener('input', function(){ touched = true; set(+R.value); });
tk.forEach(function(b){ b.addEventListener('click', function(){ touched = true; var to = +b.dataset.v; anim(+R.value, to, 600); }); });
function anim(a, b, ms){ if (H.RM) { R.value = b; return set(b); } var t0 = performance.now();
  (function st(t){ var k = cl((t - t0) / ms), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, v = a + (b - a) * e; R.value = v; set(v); if (k < 1) requestAnimationFrame(st); })(t0); }
set(0);
// the first time it comes into view, it shows itself off once (unless you already touched it)
H.once(document.querySelector('.cd-art'), function(){ setTimeout(function(){ if (!touched) anim(0, 4, 3400); }, 500); }, .5);
'''

# ================================================================= ABOUT
ABOUT_CSS = '''
.hero .badge{background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}
.badge .ring2{position:absolute;right:-30px;top:-30px;width:180px;height:180px;border-radius:50%;border:2px dashed rgba(95,214,207,.35);animation:spin 30s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
/* focus reveal statement */
.fr{font:800 clamp(1.8rem,3.9vw,3.3rem)/1.18 var(--head);letter-spacing:-.03em;max-width:1050px;margin-top:22px}
.fr .w{color:#c3ccd7;filter:blur(5px);transition:color .5s,filter .6s}
.fr .w.on{color:var(--ink);filter:none}
@media (hover:none){.fr .w{filter:none}}
/* three promises, stacked as you scroll */
.stk{display:grid;gap:22px;margin-top:50px}
.pc{position:sticky;top:calc(110px + var(--i) * 18px);min-height:min(480px,70vh);border-radius:30px;padding:clamp(28px,4vw,54px);display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:30px;align-items:center;
  color:#fff;box-shadow:0 -20px 60px -30px rgba(18,29,49,.55);transform-origin:50% 0;overflow:hidden}
.pc:nth-child(1){background:linear-gradient(150deg,#22385d,#121d31)}
.pc:nth-child(2){background:linear-gradient(150deg,#1f6f70,#124447)}
.pc:nth-child(3){background:linear-gradient(150deg,#2a4169,#182844)}
.pc .n{font:600 14px "IBM Plex Mono",monospace;color:var(--teal2)}
.pc h3{font-size:clamp(2rem,4.2vw,3.4rem);margin-top:14px}
.pc p{color:rgba(238,243,248,.78);font-size:clamp(1rem,1.3vw,1.15rem);margin-top:16px;max-width:520px}
.pc .art{justify-self:center;width:min(320px,100%);aspect-ratio:1;display:grid;place-items:center;border-radius:50%;background:radial-gradient(circle,rgba(95,214,207,.2),rgba(95,214,207,0) 70%)}
.pc .art svg{width:70%;height:auto;overflow:visible}
@media (max-width:860px){.pc{grid-template-columns:1fr;top:calc(86px + var(--i) * 12px);min-height:0}.pc .art{width:150px;order:-1;justify-self:start}}
/* we know Newark: dusk turns to night as you scroll */
.city{position:relative;height:260vh;background:#121d31}
.city-pin{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden}
.c-dusk,.c-night{position:absolute;inset:0}
.c-dusk{background:linear-gradient(180deg,#3a3f6e 0%,#9a5f78 45%,#f0a46a 78%,#f6c58a 100%)}
.c-night{background:linear-gradient(180deg,#0b1222 0%,#152239 55%,#22385d 100%);opacity:0}
.c-stars{position:absolute;inset:0 0 30% 0;width:100%;height:70%;opacity:0}
.c-stars circle{fill:#fff}
.c-moon{position:absolute;right:14%;top:16%;width:clamp(60px,7vw,96px);aspect-ratio:1;border-radius:50%;background:#f4f1e6;box-shadow:0 0 60px 10px rgba(244,241,230,.35);transform:translateY(60vh)}
.c-sky{position:absolute;left:0;right:0;bottom:0;height:min(58vh,520px)}
.c-sky svg{position:absolute;left:50%;bottom:0;width:max(1500px,115vw);height:100%;transform:translateX(-50%)}
.c-sky .b{fill:#1a2540}.c-sky .b2{fill:#26355a}.c-sky .w{fill:#ffd88a}.c-sky .wg{opacity:0}
.c-txt{position:absolute;left:0;right:0;top:calc(110px + 4vh);color:#fff}
.c-txt h2{font-size:clamp(2.6rem,7vw,6rem);margin-top:14px;text-shadow:0 10px 40px rgba(0,0,0,.25)}
.c-txt p{max-width:560px;margin-top:16px;font-size:clamp(1rem,1.4vw,1.18rem);color:rgba(255,255,255,.85)}
.c-txt .k{color:#fff}
.c-tags{position:absolute;inset:0;pointer-events:none}
.c-tags span{position:absolute;left:var(--x);bottom:var(--y);display:flex;flex-direction:column;align-items:center;gap:0;opacity:0;transform:translateY(16px);transition:opacity .5s,transform .6s var(--ease)}
.c-tags span b{padding:8px 13px;border-radius:99px;background:rgba(255,255,255,.95);color:var(--navy);font:800 13.5px var(--head);white-space:nowrap;box-shadow:0 12px 30px -12px rgba(0,0,0,.5)}
.c-tags span i{width:2px;height:34px;background:linear-gradient(rgba(255,255,255,.9),rgba(255,255,255,0))}
.c-tags span.on{opacity:1;transform:none}
@media (max-width:760px){.c-tags span{left:var(--px);bottom:var(--py)}.c-tags span b{font-size:11px;padding:6px 9px}.c-tags span i{height:16px}.c-sky{height:46vh}.c-txt{top:calc(88px + 2vh)}}
.rm .city{height:auto}.rm .city-pin{position:relative;height:100vh}.rm .c-night,.rm .c-stars,.rm .c-sky .wg{opacity:1}.rm .c-moon{transform:none}.rm .c-tags span{opacity:1;transform:none}
/* talk to Shalom */
.talk{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:30px;align-items:center;border-radius:30px;background:#fff;padding:clamp(28px,4vw,50px);box-shadow:0 1px 0 var(--line),0 40px 70px -50px rgba(18,29,49,.6)}
.talk h2{font-size:clamp(1.9rem,3.6vw,3rem)}
.talk p{color:var(--mut);margin-top:12px;max-width:560px}
.talk .acts{display:flex;flex-wrap:wrap;gap:12px}
.talk .btn.line{color:var(--navy)}
@media (max-width:860px){.talk{grid-template-columns:1fr}}
'''
ART = {
    "cash": '''<svg viewBox="0 0 200 200"><g transform="rotate(-10 100 100)"><rect x="26" y="62" width="150" height="80" rx="12" fill="#5fd6cf"/><rect x="36" y="72" width="130" height="60" rx="8" fill="none" stroke="#124447" stroke-width="3" stroke-dasharray="6 6"/><circle cx="101" cy="102" r="20" fill="#124447"/><text x="101" y="110" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="22" fill="#5fd6cf">$</text></g>
      <g transform="rotate(8 100 100)"><rect x="34" y="70" width="150" height="80" rx="12" fill="#fff" opacity=".95"/><circle cx="109" cy="110" r="20" fill="#28bdb6"/><text x="109" y="118" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="22" fill="#fff">$</text></g></svg>''',
    "pin": '''<svg viewBox="0 0 200 200"><g fill="#fff" opacity=".18"><rect x="20" y="110" width="26" height="70"/><rect x="50" y="86" width="30" height="94"/><rect x="84" y="120" width="22" height="60"/><rect x="112" y="70" width="34" height="110"/><rect x="150" y="100" width="30" height="80"/></g>
      <path d="M100 30c-22 0-38 16-38 38 0 30 38 66 38 66s38-36 38-66c0-22-16-38-38-38z" fill="#5fd6cf"/><circle cx="100" cy="68" r="14" fill="#124447"/><ellipse cx="100" cy="150" rx="30" ry="7" fill="#000" opacity=".25"/></svg>''',
    "asis": '''<svg viewBox="0 0 200 200"><polygon points="30,96 100,40 170,96" fill="#5fd6cf"/><rect x="44" y="94" width="112" height="80" fill="#fff"/><rect x="88" y="124" width="24" height="50" fill="#28bdb6"/><rect x="56" y="108" width="22" height="20" fill="#bfe9ff"/><rect x="122" y="108" width="22" height="20" fill="#bfe9ff"/>
      <g transform="rotate(14 150 70)"><path d="M126 52h44l10 18-10 18h-44z" fill="#fff" stroke="#124447" stroke-width="3"/><circle cx="134" cy="70" r="4" fill="#124447"/><text x="156" y="76" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="14" fill="#124447">AS-IS</text></g></svg>''',
}
# name, desktop left/bottom, phone left/bottom
NB = [("Ironbound", "64%", "30%", "69%", "11%"), ("Forest Hill", "20%", "36%", "3%", "39%"), ("Vailsburg", "5%", "22%", "3%", "13%"),
      ("Downtown", "46%", "38%", "36%", "30%"), ("Weequahic", "31%", "16%", "69%", "24%"), ("University Heights", "53%", "14%", "36%", "17%"),
      ("Clinton Hill", "75%", "12%", "69%", "37%"), ("Ivy Hill", "86%", "32%", "3%", "26%"), ("Broadway", "36%", "28%", "36%", "43%")]
AREAS = SRC[SRC.index('<section class="sec dark" id="areas">'):SRC.index('<section class="sec" id="reviews">')].replace('href="#offer"', f'href="{OFFER}"')
ABOUT_BODY = hero("About us", f'Local investors who keep it <span class="t">simple.{SCRIB}</span>',
                  "At Home Buying Newark, we help homeowners sell their properties quickly, fairly, and without the stress of the traditional real estate process.",
                  right=f'''<div class="badge rv"><span class="ring2" aria-hidden="true"></span><img src="{IMG}logo.png" alt="Home Buying Newark" width="804" height="249"><div class="yrs">2+ years</div><p>buying homes for cash in Newark</p></div>''') + f'''
<section class="sec" id="story">
  <div class="wrap">
    <span class="k rv">Who we are</span>
    <p class="fr" data-light=".9" data-end=".5">With over 2 years of experience, we specialize exclusively in buying homes for cash throughout Newark and the surrounding areas. Whether you’re facing foreclosure, managing an inherited property, dealing with a damaged home, or simply need to sell fast, we provide straightforward solutions with fair cash offers and flexible closing timelines.</p>
  </div>
</section>

<section class="sec" id="promise" style="padding-top:0">
  <div class="wrap">
    <span class="k rv">What we promise</span>
    <h2 class="h2 rv d1">Three things you can count on.</h2>
    <div class="stk" id="stk">
      <article class="pc" style="--i:0"><div><span class="n">01</span><h3>Direct Cash Home Buyers</h3><p>Skip the repairs, showings, agent commissions, and lengthy waiting periods. We buy houses in any condition and make selling your home fast, simple, and hassle-free.</p></div><div class="art" aria-hidden="true">{ART["cash"]}</div></article>
      <article class="pc" style="--i:1"><div><span class="n">02</span><h3>Local Real Estate Investors</h3><p>As experienced real estate investors in Newark, NJ, we understand the local market and provide honest cash offers backed by a transparent, straightforward buying process.</p></div><div class="art" aria-hidden="true">{ART["pin"]}</div></article>
      <article class="pc" style="--i:2"><div><span class="n">03</span><h3>We Buy Houses As-Is</h3><p>From fire-damaged and water-damaged homes to fixer-uppers, inherited properties, and unwanted houses, we purchase properties exactly as they are: no repairs, cleaning, or renovations required.</p></div><div class="art" aria-hidden="true">{ART["asis"]}</div></article>
    </div>
  </div>
</section>

<section class="city" id="city" aria-label="We know Newark">
  <div class="city-pin">
    <div class="c-dusk"></div><div class="c-night" id="cNight"></div>
    <svg class="c-stars" id="cStars" viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true"></svg>
    <div class="c-moon" id="cMoon" aria-hidden="true"></div>
    <div class="c-sky" aria-hidden="true"><svg id="sky3" viewBox="0 0 1600 420" preserveAspectRatio="xMidYMax slice"></svg></div>
    <div class="c-tags" id="cTags" aria-hidden="true">''' + "".join(f'<span style="--x:{x};--y:{y};--px:{px};--py:{py}"><b>{n}</b><i></i></span>' for n, x, y, px, py in NB) + f'''</div>
    <div class="c-txt"><div class="wrap"><span class="k">Newark, NJ</span><h2>We know Newark.</h2><p>As experienced real estate investors in Newark, NJ, we understand the local market. We buy houses in any condition throughout Newark and surrounding communities.</p></div></div>
  </div>
</section>

{AREAS}
<section class="sec">
  <div class="wrap">
    <div class="talk rv"><div><span class="k">Talk to Shalom</span><h2 style="margin-top:14px">Questions? Call or email Shalom directly.</h2><p>Get a fair, no-obligation cash offer, or just ask how it works. {PHONE} · {EMAIL}</p></div>
      <div class="acts"><a class="btn" href="{TEL}">{phs}Call {PHONE}</a><a class="btn line" href="mailto:{EMAIL}">Email Shalom</a></div></div>
  </div>
</section>
''' + final("We’re here when you’re ready.", FINAL_LEDE)
ABOUT_JS = r'''
var cl = H.cl;
// stacking cards: the one underneath shrinks a little as the next slides over it
var pcs = [].slice.call(document.querySelectorAll('.pc'));
H.ticks.push(function(){ if (H.RM) return;
  for (var i = 0; i < pcs.length - 1; i++) { var a = pcs[i].getBoundingClientRect(), b = pcs[i + 1].getBoundingClientRect(), k = cl((a.bottom - b.top) / a.height);
    pcs[i].style.transform = 'scale(' + (1 - k * .06).toFixed(4) + ')'; pcs[i].style.filter = k > .02 ? 'brightness(' + (1 - k * .35).toFixed(3) + ')' : ''; } });
// the city: dusk turns to night, the moon rises, windows light up group by group, then the neighborhoods
H.skyline('sky3', 59, .3, 6);
(function(){ var s = document.getElementById('cStars'), h = '', r = 11; function rnd(){ r = (r * 16807) % 2147483647; return r / 2147483647; }
  for (var i = 0; i < 90; i++) h += '<circle cx="' + (rnd() * 1000).toFixed(0) + '" cy="' + (rnd() * 700).toFixed(0) + '" r="' + (.7 + rnd() * 1.5).toFixed(1) + '" opacity="' + (.4 + rnd() * .6).toFixed(2) + '"/>';
  s.innerHTML = h; })();
var city = document.getElementById('city'), night = document.getElementById('cNight'), stars = document.getElementById('cStars'), moon = document.getElementById('cMoon');
var wg = [].slice.call(document.querySelectorAll('#sky3 .wg')), tags = [].slice.call(document.querySelectorAll('#cTags span')), lastT = -1;
H.ticks.push(function(){ if (H.RM) return; var r = city.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
  var p = H.prog(city), n = cl(p / .55);
  night.style.opacity = n.toFixed(3); stars.style.opacity = cl((p - .2) / .4).toFixed(3);
  moon.style.transform = 'translateY(' + ((1 - cl(p / .6)) * 60).toFixed(2) + 'vh)';
  wg.forEach(function(g, i){ g.style.opacity = cl((p - .12 - i * .07) / .12).toFixed(3); });
  var t = Math.floor(cl((p - .5) / .42) * (tags.length + .99)); if (t !== lastT) { tags.forEach(function(x, i){ x.classList.toggle('on', i < t); }); lastT = t; } });
'''

# ================================================================= REVIEWS
REV_CSS = '''
.big5{display:flex;align-items:center;justify-content:center;gap:22px;margin-top:26px}
.big5 b{font:800 clamp(5rem,13vw,10rem)/.9 var(--head);letter-spacing:-.05em;color:#fff}
.st5{position:relative;display:flex;gap:4px}
.st5 svg{width:clamp(26px,3.2vw,40px);height:auto;color:rgba(255,255,255,.18)}
.st5 .fill{position:absolute;inset:0;display:flex;gap:4px;color:#f5b301;clip-path:inset(0 100% 0 0);animation:fill5 1.6s .5s cubic-bezier(.6,0,.3,1) forwards}
.st5 .fill svg{color:#f5b301}
@keyframes fill5{to{clip-path:inset(0 0 0 0)}}
.big5 small{display:block;font:700 14px var(--head);color:rgba(255,255,255,.7);margin-top:10px}
.hero .g{color:rgba(255,255,255,.75);justify-content:center}
/* each review lights up as it scrolls by */
.rq{position:relative;padding:clamp(70px,12vh,130px) 0;border-bottom:1px solid var(--line)}
.rq:last-child{border-bottom:0}
.rq .mark{position:absolute;left:-6px;top:clamp(20px,5vh,60px);font:800 clamp(8rem,16vw,14rem)/1 var(--head);color:var(--teal);opacity:.16;pointer-events:none}
.rq blockquote{position:relative;margin:0;font:800 clamp(1.9rem,4.6vw,4rem)/1.14 var(--head);letter-spacing:-.03em;max-width:1050px}
.rq blockquote.long{font-size:clamp(1.45rem,2.8vw,2.4rem);line-height:1.3}
.rq .w{color:#c9d1db;transition:color .45s}
.rq .w.on{color:var(--ink)}
.rq .by{display:flex;align-items:center;gap:14px;margin-top:30px;opacity:0;transform:translateY(14px);transition:opacity .6s,transform .6s var(--ease)}
.rq blockquote.lit + .by{opacity:1;transform:none}
.rq .by b{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:var(--navy);color:#fff;font:800 1.2rem var(--head)}
.rq .by span{font:800 1.05rem var(--head);color:var(--navy)}.rq .by small{display:flex;align-items:center;gap:6px;font:500 14px var(--sans);color:var(--mut);margin-top:2px}
.rq .by small svg{width:15px;height:15px}
.rq .stars{margin-left:auto}
/* guestbook tabs */
.gb{display:flex;gap:12px;height:500px;margin-top:46px}
.gt{position:relative;flex:1 1 0;min-width:0;border-radius:26px;overflow:hidden;background:var(--c);color:#fff;cursor:pointer;transition:flex-grow .8s cubic-bezier(.2,.9,.2,1)}
.gt.on{flex-grow:5.2;cursor:default}
.gt-h{position:absolute;inset:0;width:100%;border:0;background:none;color:inherit;padding:22px;display:flex;flex-direction:column;align-items:center;gap:16px;cursor:inherit;text-align:center}
.gt-h b{display:grid;place-items:center;width:54px;height:54px;flex:none;border-radius:50%;background:rgba(255,255,255,.16);font:800 1.3rem var(--head);transition:transform .7s var(--ease)}
.gt-h span{writing-mode:vertical-rl;transform:rotate(180deg);font:800 1.15rem var(--head);letter-spacing:.02em;white-space:nowrap;transition:opacity .3s}
.gt.on .gt-h{pointer-events:none}
.gt.on .gt-h b{transform:translate(calc(-50% + 0px),0) scale(0)}
.gt.on .gt-h span{opacity:0}
.gt-b{position:absolute;inset:0;padding:clamp(26px,3.4vw,44px);display:flex;flex-direction:column;justify-content:space-between;opacity:0;transform:translateY(18px);transition:opacity .35s,transform .5s var(--ease);pointer-events:none;min-width:360px}
.gt.on .gt-b{opacity:1;transform:none;transition-delay:.35s;pointer-events:auto}
.gt-b blockquote{margin:18px 0 0;font:700 clamp(1.15rem,1.8vw,1.55rem)/1.45 var(--head);letter-spacing:-.01em}
.gt-b .who3{display:flex;align-items:center;gap:12px;font:800 1.05rem var(--head)}
.gt-b .who3 i{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:#fff;color:var(--c);font-style:normal}
.gt-b .who3 small{display:block;font:500 13.5px var(--sans);opacity:.75}
@media (max-width:860px){
  .gb{flex-direction:column;height:auto}
  .gt{flex:none;height:76px;transition:height .7s cubic-bezier(.2,.9,.2,1)}
  .gt.on{height:var(--h,420px)}
  .gt-h{flex-direction:row;padding:11px 18px}.gt-h span{writing-mode:horizontal-tb;transform:none}
  .gt-b{min-width:0;padding:24px}
}
'''
QUOTES = "".join(f'''
<div class="rq"><span class="mark" aria-hidden="true">“</span><div class="wrap">
  <blockquote{" class=long" if len(t) > 200 else ""} data-light=".86" data-end=".42">{t}</blockquote>
  <div class="by"><b>{n[0]}</b><span>{n}<small>{GOOGLE}Posted on Google</small></span>{STARS}</div>
</div></div>''' for n, t in REV)
GB_COLORS = ["#0e8a84", "#20314d", "#c0583a", "#2f6f9f"]
GB = "".join(f'''<article class="gt{" on" if i == 0 else ""}" style="--c:{GB_COLORS[i]}"><button class="gt-h" type="button" aria-expanded="{str(i == 0).lower()}"><b>{n[0]}</b><span>{n}</span></button>
  <div class="gt-b">{STARS.replace('class="stars"', 'class="stars" style="color:#f5b301"')}<blockquote>“{t}”</blockquote><div class="who3"><i>{n[0]}</i><span>{n}<small>Google review</small></span></div></div></article>'''
             for i, (n, t) in enumerate(REV))
REV_BODY = f'''<section class="hero in2 one">
  <div class="sky" aria-hidden="true"><svg id="sky" viewBox="0 0 1600 420" preserveAspectRatio="xMidYMax slice"></svg></div>
  <div class="wrap hero-in">
    <div>
      <span class="pill"><i></i>Reviews</span>
      <div class="big5"><b>5.0</b><div><div class="st5" aria-label="5 out of 5 stars">{star * 5}<div class="fill">{star * 5}</div></div><small>Every review here: five stars</small></div></div>
      <h1 style="margin-top:22px">What sellers say about us.</h1>
      <p class="lede">Real reviews from Home Buying Newark’s Google Business Profile.</p>
      <span class="g">{GOOGLE}Posted on Google</span>
    </div>
  </div>
</section>
{STRIP}
<section id="quotes">{QUOTES}
</section>
<section class="sec dark" id="guestbook">
  <div class="wrap">
    <span class="k rv">The guestbook</span>
    <h2 class="h2 rv d1">Open one up.</h2>
    <p class="lede rv d2">Every review on our Google Business Profile, in one place.</p>
    <div class="gb rv d2" id="gb">{GB}</div>
  </div>
</section>
''' + final("We’re here when you’re ready.", FINAL_LEDE)
REV_JS = r'''
var gts = [].slice.call(document.querySelectorAll('.gt')), small = matchMedia('(max-width:860px)');
function fit(){ gts.forEach(function(g){ var b = g.querySelector('.gt-b');
  if (!small.matches) { g.style.removeProperty('--h'); return; }
  b.style.bottom = 'auto'; var h = b.offsetHeight; b.style.bottom = '';
  g.style.setProperty('--h', Math.ceil(h) + 'px'); }); }
function open(g){ gts.forEach(function(x){ var on = x === g; x.classList.toggle('on', on); x.querySelector('.gt-h').setAttribute('aria-expanded', on); }); }
gts.forEach(function(g){ g.addEventListener('click', function(){ open(g); }); if (H.FINE) g.addEventListener('mouseenter', function(){ open(g); }); });
fit(); addEventListener('resize', fit); addEventListener('load', fit);
'''

# ================================================================= FAQ
FAQ = [
    ("selling", "Do I need to fix anything before selling?", "No. We buy houses as-is, in any condition. No repairs, cleaning, or renovations required."),
    ("selling", "Do I have to clean the house out?", "No. We buy homes exactly as they are, so there’s no cleaning required."),
    ("selling", "Will there be showings or open houses?", "No. When you sell directly to us, you skip the showings and open houses."),
    ("selling", "Do you need an inspection?", "No. You can sell your property to us without repairs, inspections, or agent commissions."),
    ("offer", "How do I get a cash offer?", f"Call Shalom at {PHONE} or fill out the short form on our Contact page with your address. It’s free, with no obligation."),
    ("offer", "Do I have to accept the offer?", "Never. Every offer is free and no-obligation. Take the time you need to decide."),
    ("offer", "Are there any commissions or fees?", "No agent commissions and no hidden fees. You get a fair cash offer and a straightforward sale."),
    ("offer", "Is it really cash?", "Yes. Home Buying Newark purchases houses directly for cash."),
    ("closing", "When can we close?", "On your timeline. We offer flexible closing, so you pick the date that works for you."),
    ("closing", "How fast can you buy my house?", "As fast as you need. We buy directly for cash, so there’s no waiting on a buyer or their bank. You choose the closing date."),
    ("situations", "Can you buy a house that’s facing foreclosure?", "Yes. If you’re behind on payments, a fast cash sale can be a straightforward way forward. We make fair cash offers and can close on a flexible timeline."),
    ("situations", "Can you buy an inherited house?", "Yes. We regularly help families who are managing an inherited property and want a simple sale. We buy it as-is, so you don’t have to clean out, fix up or list it."),
    ("situations", "Do you buy fire-damaged or water-damaged homes?", "Yes. From fire-damaged and water-damaged homes to fixer-uppers, we purchase properties exactly as they are."),
    ("situations", "I’m going through a divorce or relocating. Can you help?", "Yes. We provide a fair cash offer and a straightforward sale, and you pick a closing date that fits your move or your plans."),
    ("about", "Who is Home Buying Newark?", "Local real estate investors with over 2 years of experience. We specialize exclusively in buying homes for cash throughout Newark and the surrounding areas."),
    ("about", "What areas do you buy in?", "Newark, NJ and the surrounding communities."),
    ("about", "What kind of properties do you buy?", "Residential properties, in any condition: distressed, inherited, vacant, fire-damaged, water-damaged, and fixer-upper homes."),
]
TOPICS = [("all", "All"), ("selling", "Selling"), ("offer", "The offer"), ("closing", "Closing"), ("situations", "Situations"), ("about", "About us")]
FAQ_CSS = '''
.chat{justify-self:center;width:min(400px,100%);border-radius:30px;background:#0d1626;padding:12px;box-shadow:0 50px 90px -40px rgba(0,0,0,.8),inset 0 0 0 2px #2a3b58}
.chat-in{border-radius:22px;background:#f4f6f9;overflow:hidden}
.chat-top{display:flex;align-items:center;gap:12px;padding:16px 18px;background:#fff;border-bottom:1px solid var(--line);color:var(--ink)}
.chat-top img{width:38px;height:38px;padding:7px;border-radius:50%;background:var(--navy)}
.chat-top b{display:block;font:800 15px var(--head)}.chat-top small{display:flex;align-items:center;gap:6px;font:500 12.5px var(--sans);color:var(--mut)}
.chat-top small::before{content:"";width:7px;height:7px;border-radius:50%;background:#2fbf71}
.chat-body{height:380px;padding:16px;display:flex;flex-direction:column;justify-content:flex-end;gap:8px;overflow:hidden;transition:opacity .4s}
.chat-body.fade{opacity:0}
.bub{max-width:82%;padding:10px 14px;border-radius:18px;font:500 14.5px/1.4 var(--sans);animation:bub .4s var(--ease) both}
.bub.me{align-self:flex-end;background:var(--teal);color:#06231f;border-bottom-right-radius:6px;font-weight:600}
.bub.it{align-self:flex-start;background:#fff;color:var(--ink);border-bottom-left-radius:6px;box-shadow:0 1px 0 var(--line)}
.bub.dots{display:flex;gap:4px;padding:14px}
.bub.dots i{width:7px;height:7px;border-radius:50%;background:#9aa6b6;animation:dot 1s infinite}.bub.dots i:nth-child(2){animation-delay:.15s}.bub.dots i:nth-child(3){animation-delay:.3s}
@keyframes bub{from{opacity:0;transform:translateY(12px) scale(.96)}}
@keyframes dot{50%{transform:translateY(-4px);opacity:.5}}
/* search + topics */
.fq-tools{display:grid;gap:16px;max-width:860px;margin:40px auto 0}
.fq-s{position:relative}
.fq-s svg{position:absolute;left:20px;top:50%;width:22px;height:22px;transform:translateY(-50%);color:var(--mut)}
.fq-s input{width:100%;height:64px;padding:0 20px 0 56px;border-radius:18px;border:1.5px solid #dbe2ea;background:#fff;font-size:17px;box-shadow:0 20px 40px -32px rgba(18,29,49,.5);transition:border-color .2s,box-shadow .2s}
.fq-s input:focus{outline:none;border-color:var(--teal);box-shadow:0 0 0 4px rgba(40,189,182,.16)}
.fq-t{display:flex;flex-wrap:wrap;gap:8px}
.fq-t button{border:1.5px solid #dbe2ea;background:#fff;border-radius:99px;padding:9px 16px;font:700 14px var(--head);color:var(--mut);cursor:pointer;transition:all .2s}
.fq-t button:hover{border-color:var(--teal);color:var(--navy)}
.fq-t button[aria-pressed=true]{background:var(--navy);border-color:var(--navy);color:#fff}
.fq-n{font:600 13px "IBM Plex Mono",monospace;color:var(--mut)}
#fqList{margin-top:10px}
.qa[hidden]{display:none}
.qa mark{background:rgba(40,189,182,.25);color:inherit;border-radius:4px;padding:0 2px}
.qa.open .a p{animation:bloom .55s var(--ease) both}
@keyframes bloom{from{opacity:0;filter:blur(6px);transform:translateY(-6px)}}
.fq-none{display:none;max-width:860px;margin:30px auto 0;padding:26px;border-radius:20px;background:#fff;text-align:center;color:var(--mut);box-shadow:0 1px 0 var(--line)}
.fq-none.on{display:block}.fq-none a{color:var(--navy);font-weight:700}
'''
FAQ_BODY = hero("FAQ", f'Questions? <span class="t">Answered.{SCRIB}</span>',
                f"Straight answers about selling your house for cash in Newark. Can’t find yours? Call Shalom at {PHONE}.",
                right=f'''<div class="chat rv" aria-hidden="true"><div class="chat-in"><div class="chat-top"><img src="{IMG}mark.png" alt="" width="247" height="201"><div><b>Shalom</b><small>Home Buying Newark</small></div></div><div class="chat-body" id="chat"></div></div></div>''') + f'''
<section class="sec" id="questions">
  <div class="wrap">
    <div style="text-align:center"><span class="k rv">Search the FAQ</span><h2 class="h2 rv d1">Good to know.</h2></div>
    <div class="fq-tools rv d2">
      <div class="fq-s"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input id="fqQ" type="search" placeholder="Search, for example “inherited” or “fees”" aria-label="Search the questions" autocomplete="off"></div>
      <div class="fq-t" id="fqT">''' + "".join(f'<button type="button" data-t="{k}" aria-pressed="{str(k == "all").lower()}">{n}</button>' for k, n in TOPICS) + f'''</div>
      <span class="fq-n" id="fqN" aria-live="polite">{len(FAQ)} questions</span>
    </div>
    <div class="faq" id="fqList">''' + "".join(f'''<div class="qa" data-t="{t}"><button type="button" aria-expanded="false"><span class="q">{q}</span><i></i></button><div class="a"><div><p>{a}</p></div></div></div>'''
                                                 for t, q, a in FAQ) + f'''</div>
    <p class="fq-none" id="fqNone">No match. Call Shalom at <a href="{TEL}">{PHONE}</a> and ask him directly.</p>
  </div>
</section>
''' + final("Still have a question?", f"Call Shalom at {PHONE} or email {EMAIL}. Or get your free, no-obligation cash offer now.")
FAQ_JS = r'''
// the chat plays on its own while it is on screen
var chat = document.getElementById('chat');
var MSG = [[1, 'Do I need to fix anything first?'], [0, 'No. We buy houses as-is, in any condition.'], [1, 'Any fees or commissions?'], [0, 'No agent commissions and no hidden fees.'],
  [1, 'When can we close?'], [0, 'On your timeline. You pick the date.']];
function bub(m){ var b = document.createElement('div'); b.className = 'bub ' + (m[0] ? 'me' : 'it'); b.textContent = m[1]; return b; }
if (H.RM) MSG.forEach(function(m){ chat.appendChild(bub(m)); });
else { var i = 0, live = true, busy = false;
  new IntersectionObserver(function(es){ live = es[0].isIntersecting; if (live && !busy) step(); }).observe(chat);
  function step(){ if (!live) { busy = false; return; } busy = true;
    if (i >= MSG.length) { setTimeout(function(){ chat.classList.add('fade'); setTimeout(function(){ chat.innerHTML = ''; chat.classList.remove('fade'); i = 0; step(); }, 450); }, 2600); return; }
    var m = MSG[i++];
    if (m[0]) { chat.appendChild(bub(m)); setTimeout(step, 700); }
    else { var d = document.createElement('div'); d.className = 'bub it dots'; d.innerHTML = '<i></i><i></i><i></i>'; chat.appendChild(d);
      setTimeout(function(){ chat.replaceChild(bub(m), d); setTimeout(step, 1300); }, 1000); } }
  setTimeout(function(){ if (live && !busy) step(); }, 600); }
// search + topics, with the matching words highlighted
var qs = [].slice.call(document.querySelectorAll('#fqList .qa')).map(function(el){ var q = el.querySelector('.q'), a = el.querySelector('.a p');
  return { el: el, t: el.dataset.t, q: q, a: a, qt: q.textContent, at: a.textContent }; });
var inp = document.getElementById('fqQ'), tb = [].slice.call(document.querySelectorAll('#fqT button')), N = document.getElementById('fqN'), none = document.getElementById('fqNone'), topic = 'all';
function esc(s){ return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function hi(s, w){ if (!w) return esc(s); var i = s.toLowerCase().indexOf(w); if (i < 0) return esc(s); return esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + w.length)) + '</mark>' + hi(s.slice(i + w.length), w); }
function run(){ var w = inp.value.trim().toLowerCase(), n = 0;
  qs.forEach(function(x){ var show = (topic === 'all' || x.t === topic) && (!w || (x.qt + ' ' + x.at).toLowerCase().indexOf(w) >= 0);
    x.el.hidden = !show; if (show) n++; x.q.innerHTML = hi(x.qt, w); x.a.innerHTML = hi(x.at, w);
    if (show && w && n === 1 && !x.el.classList.contains('open')) { qs.forEach(function(y){ y.el.classList.remove('open'); y.el.querySelector('button').setAttribute('aria-expanded', false); });
      x.el.classList.add('open'); x.el.querySelector('button').setAttribute('aria-expanded', true); } });
  N.textContent = n + (n === 1 ? ' question' : ' questions'); none.classList.toggle('on', n === 0); }
inp.addEventListener('input', run);
tb.forEach(function(b){ b.addEventListener('click', function(){ topic = b.dataset.t; tb.forEach(function(x){ x.setAttribute('aria-pressed', x === b); }); run(); }); });
'''

# ================================================================= CONTACT
FORM = SRC[SRC.index('<form class="offer" id="offer" novalidate>'):SRC.index("</form>") + 7]
FORM = FORM.replace('<h2>Get your cash offer</h2>', '''<div class="tk" id="tk" aria-hidden="true"><div><span class="tk-l">Cash offer request</span><b id="tkA">Your house, Newark, NJ</b><span class="tk-s">To: Shalom · Home Buying Newark</span></div><i class="tk-st">NO<br>FEES</i></div>
      <h2>Get your cash offer</h2>''')
CONTACT_CSS = '''
.ct-in{grid-template-areas:"t f" "c f";grid-template-rows:auto 1fr;row-gap:34px}
.ct-t{grid-area:t}.ct-in>.offer{grid-area:f}.ct-in>.cc{grid-area:c;align-self:start}
@media (max-width:980px){.ct-in{grid-template-areas:"t" "f" "c";grid-template-rows:none}}
.cc{display:grid;gap:12px;max-width:520px;width:100%}
.cc a,.cc div{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:18px;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1);text-decoration:none;color:#fff;transition:background .25s,transform .3s var(--ease)}
.cc a:hover{background:rgba(40,189,182,.16);transform:translateY(-2px)}
.cc b{display:grid;place-items:center;width:46px;height:46px;flex:none;border-radius:14px;background:rgba(40,189,182,.18);color:var(--teal2)}.cc b svg{width:22px;height:22px}
.cc span small{display:block;font:600 12.5px var(--sans);color:rgba(255,255,255,.6)}.cc span strong{display:block;font:800 1.08rem var(--head);word-break:break-word}
/* the live ticket on the form */
.tk{position:relative;display:flex;justify-content:space-between;gap:14px;align-items:center;margin:-8px -8px 20px;padding:14px 16px;border-radius:16px;background:var(--tealbg);
  border:1.5px dashed rgba(40,189,182,.6);transition:transform .7s cubic-bezier(.6,-.3,.4,1),opacity .6s}
.tk>div{min-width:0}
.tk-l{display:block;font:800 11px var(--head);letter-spacing:.12em;text-transform:uppercase;color:var(--teal)}
.tk b{display:block;font:800 1.05rem var(--head);color:var(--navy);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.tk-s{display:block;font:500 12.5px var(--sans);color:var(--mut);margin-top:2px}
.tk-st{flex:none;display:grid;place-items:center;width:58px;height:58px;border-radius:50%;border:2.5px solid var(--teal);color:var(--teal);font:800 11px/1.05 var(--head);font-style:normal;text-align:center;transform:rotate(-12deg)}
.tk.typing b{color:var(--ink)}
.tk.sent{transform:translateY(-140%) rotate(-6deg) scale(.9);opacity:0}
/* what happens next */
.nx{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;margin-top:50px;position:relative}
.nx::before{content:"";position:absolute;left:8%;right:8%;top:31px;height:3px;border-radius:3px;background:var(--teal);transform:scaleX(0);transform-origin:left;transition:transform 1.6s cubic-bezier(.6,0,.3,1) .2s}
.nx.in::before{transform:none}
.nx div{position:relative;text-align:center}
.nx b{display:grid;place-items:center;width:64px;height:64px;margin:0 auto;border-radius:50%;background:#fff;color:var(--navy);font:800 1.4rem var(--head);box-shadow:inset 0 0 0 3px var(--teal),0 16px 30px -16px rgba(18,29,49,.5)}
.nx h3{font-size:1.25rem;margin-top:18px}.nx p{color:var(--mut);margin-top:8px;font-size:15.5px;max-width:300px;margin-inline:auto}
@media (max-width:760px){.nx{grid-template-columns:1fr}.nx::before{left:31px;right:auto;top:8%;bottom:8%;width:3px;height:auto;transform:scaleY(0);transform-origin:top}.nx.in::before{transform:none}
  .nx div{display:grid;grid-template-columns:64px 1fr;gap:4px 18px;text-align:left;align-items:center}.nx b{grid-row:span 2;margin:0}.nx h3{margin:0}.nx p{margin:0}}
'''
CONTACT_BODY = f'''<section class="hero in2">
  <div class="sky" aria-hidden="true"><svg id="sky" viewBox="0 0 1600 420" preserveAspectRatio="xMidYMax slice"></svg></div>
  <div class="wrap hero-in ct-in">
    <div class="ct-t">
      <span class="pill"><i></i>Contact us</span>
      <h1>Let’s talk about <span class="t">your house.{SCRIB}</span></h1>
      <p class="lede">Get a fair, no-obligation cash offer from Home Buying Newark. We buy houses in any condition and can close on your timeline, without repairs, commissions, or hidden fees.</p>
    </div>
    {FORM}
    <div class="cc">
      <a href="{TEL}"><b>{phs}</b><span><small>Call Shalom</small><strong>{PHONE}</strong></span></a>
      <a href="mailto:{EMAIL}"><b>{mail}</b><span><small>Email</small><strong>{EMAIL}</strong></span></a>
      <div><b>{pinI}</b><span><small>Where we buy</small><strong>Newark, NJ and surrounding areas</strong></span></div>
    </div>
  </div>
</section>
{STRIP}
<section class="sec" id="next">
  <div class="wrap">
    <div style="text-align:center"><span class="k rv">What happens next</span><h2 class="h2 rv d1">Simple, from start to finish.</h2></div>
    <div class="nx rv">
      <div><b>1</b><h3>We get your info</h3><p>Shalom looks at your property details. Rather talk now? Call {PHONE}.</p></div>
      <div><b>2</b><h3>You get a fair offer</h3><p>An honest, straightforward cash offer. Free, and no obligation.</p></div>
      <div><b>3</b><h3>You pick the date</h3><p>Close on your schedule, as-is, with no repairs, commissions, or hidden fees.</p></div>
    </div>
  </div>
</section>
{AREAS}'''
CONTACT_JS = r'''
var form = document.getElementById('offer'), cur = 1, tk = document.getElementById('tk'), tkA = document.getElementById('tkA'), addr = document.getElementById('addr');
function go(n){ cur = n; form.querySelectorAll('.step').forEach(function(s){ s.classList.toggle('on', +s.dataset.s === n); });
  form.querySelectorAll('.bar i').forEach(function(b, i){ b.classList.toggle('on', i < Math.min(n, 3)); }); }
form.querySelectorAll('[data-next]').forEach(function(b){ b.addEventListener('click', function(){
  if (cur === 1) { if (!addr.value.trim()) { addr.focus(); addr.style.borderColor = '#e0675b'; return; } addr.style.borderColor = ''; }
  go(cur + 1); }); });
form.querySelectorAll('[data-back]').forEach(function(b){ b.addEventListener('click', function(){ go(cur - 1); }); });
document.getElementById('conds').addEventListener('click', function(e){ var b = e.target.closest('button'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
addr.addEventListener('input', function(){ var v = addr.value.trim(); tkA.textContent = v || 'Your house, Newark, NJ'; tk.classList.toggle('typing', !!v); });
form.addEventListener('submit', function(e){ e.preventDefault();
  var fn = document.getElementById('fn'), tel = document.getElementById('tel');
  if (!fn.value.trim()) { fn.focus(); return; } if (!tel.value.trim()) { tel.focus(); return; }
  document.getElementById('nm').textContent = ', ' + fn.value.trim().split(' ')[0];
  tk.classList.add('sent'); setTimeout(function(){ go(4); }, H.RM ? 0 : 500); });
if (location.hash === '#offer') setTimeout(function(){ addr.focus({ preventScroll: true }); }, 900);
'''

# ================================================================= HOME (page.html, re-navved)
def home():
    s = SRC
    a, b = s.index('<header class="nav" id="nav">'), s.index("</nav>", s.index('<nav class="drawer"')) + 6
    s = s[:a] + nav("homebuyingnewark").rstrip() + s[b:]
    a, b = s.index("<footer>"), s.index('<div class="pv">Preview by Ziman Sites</div>') + len('<div class="pv">Preview by Ziman Sites</div>')
    s = s[:a] + footer("homebuyingnewark").rstrip() + s[b:]
    s = s.replace("</head>", CURTAIN_HEAD + "\n</head>", 1).replace("</style>", SITE_CSS + WARM_CSS + "</style>", 1).replace("</body>", CURTAIN_JS + "\n</body>", 1)
    # links from the home sections to the new pages
    adds = [('<p class="lede rv d2">Pick the one that sounds like you.</p>', f'<p class="lede rv d2">Pick the one that sounds like you.</p>', f'<a class="more rv d3" href="{U("homebuyingnewark-situations")}">See every situation we buy {ar}</a>', "xcs"),
            ]
    s = s.replace('<div class="xcs rv" id="xcs"></div>', f'<div class="xcs rv" id="xcs"></div>\n    <a class="more rv" href="{U("homebuyingnewark-situations")}">See every situation we buy {ar}</a>', 1)
    s = s.replace('<div class="st rv"><div class="n">3</div>', '<div class="st rv"><div class="n">3</div>', 1)
    s = s.replace('''      <div class="st rv"><div class="n">3</div><h3>Close when you're ready</h3><p>You pick the closing date. Skip the repairs, cleaning and agent fees, and walk away with cash.</p></div>
    </div>''', f'''      <div class="st rv"><div class="n">3</div><h3>Close when you're ready</h3><p>You pick the closing date. Skip the repairs, cleaning and agent fees, and walk away with cash.</p></div>
    </div>
    <div style="text-align:center"><a class="more rv" href="{U("homebuyingnewark-how-it-works")}">See how it works, step by step {ar}</a></div>''', 1)
    s = s.replace('<p class="lede rv d2">Real reviews from Home Buying Newark\'s Google Business Profile.</p>',
                  f'<p class="lede rv d2">Real reviews from Home Buying Newark\'s Google Business Profile.</p>\n      <a class="more rv d2" href="{U("homebuyingnewark-reviews")}">Read every review {ar}</a>', 1)
    s = s.replace('''      <div class="qa rv"><button type="button" aria-expanded="false">Do I have to accept the offer?<i></i></button><div class="a"><div><p>Never. Every offer is free and no-obligation. Take the time you need to decide.</p></div></div></div>
    </div>''', f'''      <div class="qa rv"><button type="button" aria-expanded="false">Do I have to accept the offer?<i></i></button><div class="a"><div><p>Never. Every offer is free and no-obligation. Take the time you need to decide.</p></div></div></div>
    </div>
    <div style="text-align:center"><a class="more rv" href="{U("homebuyingnewark-faq")}">More questions and answers {ar}</a></div>''', 1)
    for need in ("homebuyingnewark-situations\"", "homebuyingnewark-how-it-works\"", "homebuyingnewark-reviews\"", "homebuyingnewark-faq\""):
        assert need in s, need
    return s


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "homebuyingnewark.html").write_text(home())
    D = "Home Buying Newark buys houses for cash in Newark, NJ, in any condition. Fair cash offers, no repairs, no commissions, no hidden fees."
    for slug, title, desc, css, body, js in [
        ("homebuyingnewark-how-it-works", "How It Works | Home Buying Newark", "How selling your house for cash to Home Buying Newark works, in 3 simple steps. " + D, HOW_CSS, HOW_BODY, HOW_JS),
        ("homebuyingnewark-situations", "Situations We Buy | Home Buying Newark", "Foreclosure, inherited, relocating, divorce, fire or water damage: we buy houses in any situation. " + D, SITS_CSS, SITS_BODY, SITS_JS),
        ("homebuyingnewark-about", "About Us | Home Buying Newark", "Local real estate investors with over 2 years of experience buying homes for cash in Newark, NJ. " + D, ABOUT_CSS, ABOUT_BODY, ABOUT_JS),
        ("homebuyingnewark-reviews", "Reviews | Home Buying Newark", "Real five-star Google reviews of Home Buying Newark. " + D, REV_CSS, REV_BODY, REV_JS),
        ("homebuyingnewark-faq", "FAQ | Home Buying Newark", "Answers about selling your house for cash in Newark, NJ. " + D, FAQ_CSS, FAQ_BODY, FAQ_JS),
        ("homebuyingnewark-contact", "Contact | Get Your Cash Offer | Home Buying Newark", "Get a fair, no-obligation cash offer from Home Buying Newark. Call (973) 840-9221. " + D, CONTACT_CSS, CONTACT_BODY, CONTACT_JS),
    ]:
        (OUT / (slug + ".html")).write_text(page(slug, title, desc, css, body, js))
        print("wrote", slug)
    print("wrote homebuyingnewark (home)")
