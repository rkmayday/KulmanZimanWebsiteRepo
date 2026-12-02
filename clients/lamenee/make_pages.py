# LAMENEE: the full 7-page site (Premium). Run this (it runs make.py first for the Home page):
#   python3 clients/lamenee/make_pages.py
# Writes static/preview/lamenee.html (Home, re-navved) plus lamenee-services, -talent, -about, -work, -careers, -contact.
# (Dec 1: the Studio page was removed and Careers added, per Brandon's call; Contact carries the packages from their PDF.)
# Every page shares the Home page's CSS and type, a new nav with a phone menu, and a full footer.
# Copy comes from Brandon's own "About LAMENEE" text; no invented stats, clients or testimonials (Novig is real, with permission).
import pathlib, re, runpy

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / "static/preview"
M = runpy.run_path(str(HERE / "make.py"))
FORMATS, ICONS, icon, NOVIG, FORBES = M["FORMATS"], M["ICONS"], M["icon"], M["NOVIG"], M["FORBES"]
home = (OUT / "lamenee.html").read_text()

PAGES = [("lamenee", "Home"), ("lamenee-services", "Services"), ("lamenee-talent", "Talent"), ("lamenee-about", "About"),
         ("lamenee-work", "Work"), ("lamenee-careers", "Careers"), ("lamenee-contact", "Contact")]
WORDMARK = '<img src="/preview/lamenee-img/wordmark.svg" alt="LAMENEE" width="556" height="78">'
CONTACT = "/preview/lamenee-contact"

COLORS = [("#0b0b0b", "#f6efe8"), ("#f6efe8", "#0b0b0b"), ("#b4233c", "#f6efe8"), ("#ffffff", "#0b0b0b"), ("#2b2622", "#efe5da"), ("#e8ddd1", "#0b0b0b")]
TALENT = [
    ("Sports stars", "on", "star", "Athletes who bring their fans with them."),
    ("Dancers", "on", "spark", "Movement that stops the scroll."),
    ("Influencers", "on", "people", "Voices your audience already follows."),
    ("Comedians", "on", "smile", "Sketches and commercials people actually watch."),
    ("Models", "on", "person", "Faces cast to fit your look."),
    ("Actors", "on", "person", "On-camera talent for scripted spots."),
    ("Street interviewers", "on", "mic", "Hosts who get real answers from real people."),
    ("Photographers", "be", "camera", "Lifestyle, product and event photography."),
    ("Videographers", "be", "film", "Shoots of every size, from phones to cinema cameras."),
    ("Drone operators", "be", "drone", "Aerial footage that makes your brand look bigger."),
    ("Editors", "be", "cut", "Every piece cut for the platform it is going to."),
    ("Producers", "be", "film", "Shoots planned and run start to finish."),
    ("Copywriters", "mg", "pen", "Scripts, hooks and captions that sell."),
    ("Content strategists", "mg", "spark", "What to make, and why it will work."),
    ("Creative directors", "mg", "eye", "One vision across everything you post."),
    ("Social media managers", "mg", "chart", "Posting, community and performance, handled."),
]
CAT = {"on": "On camera", "be": "Behind the camera", "mg": "Running it"}
DEPTS = [("Strategy", "What to post, where and why"), ("Brainstorm", "Ideas built around your brand"), ("Scripting", "Shoots ready to film"),
         ("Talent", "The right faces for each idea"), ("Filming", "Photo, video, drone and podcast"), ("Editing", "Cut for every platform"),
         ("Delivery", "Ready to post, with hooks, captions and thumbnails"), ("Analytics", "What sells, plus SEO, fed into the next round")]

# ---------------------------------------------------------------- shared pieces
def nav(cur):
    lis = "".join(f'<li><a href="/preview/{s}"{" aria-current=\"page\"" if s == cur else ""}>{n}</a></li>' for s, n in PAGES)
    ms = "".join(f'<a href="/preview/{s}" style="--i:{i}"{" aria-current=\"page\"" if s == cur else ""}>{n}</a>' for i, (s, n) in enumerate(PAGES))
    return (f'<header class="nav" id="nav"><div class="wrap"><a class="brand" href="/preview/lamenee" aria-label="LAMENEE home">{WORDMARK}</a>'
            f'<nav aria-label="Main"><ul>{lis}</ul></nav><a class="btn nav-cta calm" href="{CONTACT}">Start a project</a>'
            '<button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mmenu"><i></i><i></i></button></div></header>'
            f'<div class="mmenu" id="mmenu" hidden><nav aria-label="Menu">{ms}</nav></div>')

FOOT = ('<footer><div class="wrap"><div class="fb">' + WORDMARK + '<p>We Bring Your Brand To Life.</p></div>'
        '<nav class="fl" aria-label="Footer"><p class="k">Pages</p>' + "".join(f'<a href="/preview/{s}">{n}</a>' for s, n in PAGES) + '</nav>'
        f'<div class="fc"><p class="k">Start</p><a class="btn calm" href="{CONTACT}">Start a project</a></div></div></footer>')

def cta(kicker, title):
    return f'<section class="cta2"><div class="wrap"><p class="k rv">{kicker}</p><h2 class="rv">{title}</h2><a class="btn rv calm" href="{CONTACT}">Start a project</a></div></section>'

SHARED_CSS = r'''
[hidden]{display:none!important}
/* nav with every page, a CTA and a phone menu */
.nav .wrap{gap:22px}.nav nav{margin-left:auto}.nav ul{gap:22px}
.nav ul a[aria-current="page"]{opacity:1;color:var(--rose)}
.nav .nav-cta{padding:11px 18px;font-size:11px;letter-spacing:.16em}
.menu-btn{display:none;flex:none;width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:transparent;position:relative;cursor:pointer;padding:0}
.menu-btn i{position:absolute;left:13px;right:13px;height:1.5px;background:var(--ink);transition:transform .4s cubic-bezier(.2,.8,.2,1),top .4s cubic-bezier(.2,.8,.2,1)}
.menu-btn i:first-child{top:17px}.menu-btn i:last-child{top:25px}
.menu-open .menu-btn i:first-child{top:21px;transform:rotate(45deg)}.menu-open .menu-btn i:last-child{top:21px;transform:rotate(-45deg)}
.mmenu{position:fixed;inset:0;z-index:49;background:var(--cream);display:grid;align-content:center;padding:100px max(22px,env(safe-area-inset-left)) 40px;opacity:0;transition:opacity .4s}
.mmenu.on{opacity:1}
.mmenu a{display:block;font:300 clamp(2.6rem,11vw,4.2rem)/1.14 var(--serif);text-decoration:none;color:var(--ink);transform:translateY(22px);opacity:0;transition:transform .6s cubic-bezier(.2,.8,.2,1),opacity .5s;transition-delay:calc(var(--i) * 45ms)}
.mmenu.on a{transform:none;opacity:1}
.mmenu a[aria-current="page"]{color:var(--rose);font-style:italic}
@media (max-width:1000px){.nav ul{display:none}.menu-btn{display:block}}
@media (max-width:560px){.nav .nav-cta{display:none}}
/* full footer */
footer{padding:84px 0 calc(40px + env(safe-area-inset-bottom))}
footer .wrap{align-items:flex-start;gap:44px 70px}
footer .fb{display:grid;gap:16px;max-width:300px;margin-right:auto}
footer .fb p{font:300 1.5rem/1.2 var(--serif)!important;font-style:italic!important;opacity:.85}
footer .fl{display:grid;grid-template-columns:repeat(2,auto);gap:10px 44px;align-content:start}
footer .fl .k,footer .fc .k{grid-column:1/-1;margin:0 0 6px;color:rgba(246,239,232,.5)!important;opacity:1;font-size:11px!important}
footer .fl a{color:var(--cream);text-decoration:none;font:400 1.2rem var(--serif);opacity:.8;transition:opacity .2s,color .2s}
footer .fl a:hover{opacity:1;color:var(--rose2)}
footer .fc{display:grid;gap:12px;align-content:start}
footer .fc .btn{background:var(--cream);color:var(--ink)}
/* page openings, sections, the closing band */
.pgh{padding:clamp(130px,17vh,180px) 0 clamp(60px,9vh,100px);position:relative;overflow:hidden}
.ph-t{font:300 clamp(3.8rem,10vw,9rem)/.95 var(--serif);letter-spacing:-.03em;margin:16px 0 0}
.ph-t em{color:var(--rose);font-style:italic}
.lede{max-width:44ch;margin:24px 0 0!important;color:var(--mut);font-size:1.28em!important;line-height:1.45}
.pgh .btn{margin-top:30px}
.dark{background:var(--ink);color:var(--cream)}
.dark .k{color:rgba(246,239,232,.55)}.dark .lede{color:rgba(246,239,232,.7)}
.dark .ph-t em,.dark h2 em{color:var(--rose2)}
h1 .ch2{display:inline-block;opacity:0;transform:translateY(.5em) rotate(4deg);filter:blur(6px);transition:opacity .7s,transform .9s cubic-bezier(.2,.8,.2,1),filter .7s;transition-delay:calc(var(--c) * 26ms)}
h1.in .ch2{opacity:1;transform:none;filter:none}
h1 .wd{display:inline-block;white-space:nowrap}
.sec{padding:120px 0}
.sec .s{color:var(--mut);max-width:520px;margin:22px 0 0}
.lit span{opacity:.16;transition:opacity .4s}.lit span.on{opacity:1}
.cta2{background:var(--ink);color:var(--cream);text-align:center;padding:130px 0}
.cta2 .k{color:rgba(246,239,232,.55)}
.cta2 h2{max-width:15ch;margin:18px auto 34px}
.cta2 h2 em{color:var(--rose2)}
.cta2 .btn{background:var(--cream);color:var(--ink)}
/* "Start a project" buttons: calm, no movement, just a color change on hover */
.btn.calm{transition:background .3s,color .3s}
.btn.calm:hover{transform:none!important;box-shadow:none!important;background:#2b2622}
.cta2 .btn.calm:hover,footer .btn.calm:hover{background:#fff;color:var(--ink)}
@media (hover:hover){.rc:hover,.mk:hover,.opt2:hover{box-shadow:0 0 0 1px rgba(232,96,122,.55),0 0 34px -4px rgba(232,96,122,.45),0 24px 60px -24px rgba(180,35,60,.55)}}
@media (prefers-reduced-motion:reduce){h1 .ch2{opacity:1;transform:none;filter:none;transition:none}}
/* performance */
.fbar i,.spbar i{width:100%!important;transform-origin:left}
.clip{transform-origin:0 0}
@media (max-width:760px),(hover:none){.tcd,.film,.clip,.console,.rc,.mk{box-shadow:none!important}h1 .ch2,h2 .ch2{filter:none!important}
  .fi::before{background:radial-gradient(120% 70% at 30% 18%,rgba(255,255,255,.2),transparent 60%)}}
'''

MENU_JS = r'''<script>
(function(){var mb=document.querySelector('.menu-btn'),mm=document.getElementById('mmenu'),root=document.documentElement;if(!mb||!mm)return;
 function set(o){mb.setAttribute('aria-expanded',String(o));mb.setAttribute('aria-label',o?'Close menu':'Open menu');root.classList.toggle('menu-open',o);
  if(o){mm.hidden=false;requestAnimationFrame(function(){requestAnimationFrame(function(){mm.classList.add('on')})});document.body.style.overflow='hidden'}
  else{mm.classList.remove('on');document.body.style.overflow='';setTimeout(function(){if(!root.classList.contains('menu-open'))mm.hidden=true},450)}}
 mb.addEventListener('click',function(){set(!root.classList.contains('menu-open'))});
 addEventListener('keydown',function(e){if(e.key==='Escape'&&root.classList.contains('menu-open'))set(false)});})();
</script>'''

SUB_JS = r'''<script>
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,
      $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var nav=$('#nav');function ns(){nav.classList.toggle('solid',scrollY>30)}ns();addEventListener('scroll',ns,{passive:true});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
  $$('.rv').forEach(function(el){io.observe(el)});
  var lits=$$('.lit');lits.forEach(function(el){el.innerHTML=el.textContent.trim().split(/\s+/).map(function(w){return '<span>'+w+'</span>'}).join(' ')});
  function lit(){lits.forEach(function(el){var r=el.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight*.85-r.top)/(r.height+innerHeight*.4))),ws=el.children;
    for(var i=0;i<ws.length;i++)ws[i].classList.toggle('on',reduce||i<p*ws.length*1.15)})}
  lit();addEventListener('scroll',lit,{passive:true});
  %PAGE_JS%
})();
</script>'''

# the Home page's last script splits headings into letters and makes buttons magnetic: reused on every page (h1 too)
HEAD_SPLIT_JS = re.findall(r"<script>.*?</script>", home, re.S)[-1].replace("document.querySelectorAll('h2')", "document.querySelectorAll('h1.split,h2')")

def page(slug, title, desc, body, css, js):
    head = home[:home.index("</head>")]
    head = re.sub(r"<title>.*?</title>", f"<title>{title}</title>", head, count=1, flags=re.S)
    head = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{desc}">', head, count=1)
    html = (head + "<style>" + SHARED_CSS + css + "</style>\n</head>\n<body>\n" + nav(slug) + '\n<main id="top">\n' + body + "\n</main>\n" + FOOT
            + "\n" + SUB_JS.replace("%PAGE_JS%", js) + "\n" + HEAD_SPLIT_JS + "\n" + MENU_JS + "\n</body>\n</html>\n")
    (OUT / f"{slug}.html").write_text(html)
    print("wrote", slug)

# ---------------------------------------------------------------- Home: new nav, footer and links to the other pages
home2 = re.sub(r'<header class="nav".*?</header>', lambda _: nav("lamenee"), home, count=1, flags=re.S)
home2 = re.sub(r"<footer>.*?</footer>", lambda _: FOOT, home2, count=1, flags=re.S)
home2 = home2.replace('href="#contact"', f'href="{CONTACT}"')
home2 = home2.replace("</head>", "<style>" + SHARED_CSS + "</style>\n</head>", 1)
i = home2.rindex("</body>"); home2 = home2[:i] + MENU_JS + "\n" + home2[i:]
(OUT / "lamenee.html").write_text(home2)
print("wrote lamenee (home)")

# ================================================================ SERVICES
w1 = "".join(f'<span{" class=o" if k % 2 else ""}>{f[0]}</span>' for k, f in enumerate(FORMATS[:6]))
w2 = "".join(f'<span{" class=o" if k % 2 == 0 else ""}>{f[0]}</span>' for k, f in enumerate(FORMATS[6:]))
depts = "".join(f'<li class="dp"><span class="n">{k + 1:02d}</span><span class="t">{t}<small>{d}</small></span><span class="who"><b class="us">LAMENEE</b><b class="you">You</b></span></li>' for k, (t, d) in enumerate(DEPTS))
# Gracie's picks (Dec 2): their own YouTube Shorts, one per row, shown in the floating card on hover (computers) and in the opened row (phones).
# Posters are YouTube's thumbnails, compressed to static/preview/lamenee-img/reels/<id>.webp. Swap an id here to change a video.
REELS = ["ekwYRtyValA",  # 01 Street interviews: do tall guys have it easier?
         "xsdf6-oHp74",  # 02 UGC skits: wait, DJ X from Spotify is a real person?
         "kaPQOvgOYGQ",  # 03 Cinematic videos: Julius Erving and Dennis Rodman
         "wCloH0heoMs",  # 04 Podcasts: Paul O'Neill's funniest Yankees teammate
         "88FllZ1O4mg",  # 05 Lifestyle: SteveWillDoIt
         "7ymzIUAxil4",  # 06 Company culture: who's the messiest on the Knicks?
         "X5fJNGTFiHc",  # 07 Entertainment: Rocky vs Drago part 2
         "TCjqb6pRLSo",  # 08 Product: Dennis Rodman in Crocs
         "7BuLEDAv_M8",  # 09 Drone: would Julius Erving dominate today's NBA?
         "sUPsROnzb48",  # 10 Photo shoots: Dennis Rodman
         "4hmmSLu5h-E",  # 11 Creator collabs: DJ X, the voice of Spotify
         "udSaQFCSLdE"]  # 12 Exotic boats and cars: Dolph Lundgren
rows = "".join(f'<li class="sr" data-bg="{COLORS[k % 6][0]}" data-fg="{COLORS[k % 6][1]}" data-v="{REELS[k]}"><button type="button" class="sr-b" aria-expanded="false"><span class="n">{k + 1:02d}</span><span class="t">{n}</span><span class="d">{s}</span><span class="pl" aria-hidden="true"></span></button>'
               f'<div class="sr-x"><div class="sx"><p>{l}</p><button type="button" class="sxv" aria-label="Play a {n.lower()} video"><img src="/preview/lamenee-img/reels/{REELS[k]}.webp" alt="" loading="lazy" width="400" height="711"><span class="sxp" aria-hidden="true"></span></button></div></div></li>'
               for k, (n, s, l, _) in enumerate(FORMATS))
SV_BODY = f'''<section class="pgh sv-hero"><div class="wrap">
  <p class="k">Services</p>
  <h1 class="split ph-t">Everything <em>social.</em></h1>
  <p class="lede">Strategy, talent, filming, editing, hooks and captions, SEO and analytics. Take the full team, or just the piece you need.</p>
  <a class="btn" href="#handover">See how it works</a>
</div>
<div class="sv-marq" id="svm" aria-hidden="true"><div class="mrow"><div class="tr">{w1}</div><div class="tr">{w1}</div></div><div class="mrow r"><div class="tr">{w2}</div><div class="tr">{w2}</div></div></div>
</section>
<section class="sec ho" id="handover"><div class="wrap ho-g">
  <div class="ho-l">
    <p class="k rv">How much do you need?</p>
    <h2 class="rv">One piece, or <em>everything.</em></h2>
    <p class="s rv" id="hoText"></p>
    <div class="ho-ctl rv">
      <div class="ho-top"><span class="ho-name" id="hoName">Just one piece</span><span class="ho-cnt"><b id="hoN">1</b> of 8 handled by LAMENEE</span></div>
      <input type="range" id="ho" min="1" max="8" step="1" value="1" aria-label="How many of the 8 steps LAMENEE handles">
      <div class="ho-scale"><span>Just one piece</span><span>Full takeover</span></div>
    </div>
    <a class="btn rv" href="{CONTACT}" id="hoBtn">Start with your crew</a>
  </div>
  <ol class="ho-stack" id="hoStack">{depts}</ol>
</div></section>
<section class="sec sl"><div class="wrap">
  <p class="k rv">What we make</p><h2 class="rv">Twelve formats, <em>one team.</em></h2>
  <ul class="slist" id="slist">{rows}</ul>
</div>
<div class="sprev" id="sprev" aria-hidden="true"><div class="spc"><img class="spi" alt=""><div class="spv"></div><span class="spn"></span><span class="spt"></span></div></div>
</section>
''' + cta("Complete flexibility", "We fit around <em>your business.</em>")
SV_CSS = r'''
.sv-marq{margin-top:70px;display:grid;gap:2px;transform:skewX(var(--skew,0deg))}
.sv-marq .mrow{display:flex;overflow:hidden;white-space:nowrap}
.sv-marq .tr{display:flex;gap:48px;padding-right:48px;flex:none;animation:mq 48s linear infinite}
.sv-marq .mrow.r .tr{animation-direction:reverse;animation-duration:58s}
.sv-marq span{font:300 clamp(2.6rem,6.4vw,5.6rem)/1.15 var(--serif);font-style:italic;color:rgba(11,11,11,.09)}
.sv-marq span.o{color:rgba(180,35,60,.34)}
.ho-g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(30px,6vw,100px);align-items:center}
.ho-ctl{margin-top:34px;padding:26px 28px;border:1px solid var(--line);border-radius:22px;background:rgba(255,255,255,.35)}
.ho-top{display:flex;justify-content:space-between;align-items:baseline;gap:16px;flex-wrap:wrap}
.ho-name{font:300 clamp(1.8rem,3vw,2.4rem)/1 var(--serif);font-style:italic;color:var(--rose)}
.ho-cnt{font:400 13px var(--sans);letter-spacing:.06em;color:var(--mut)}.ho-cnt b{font-weight:500;color:var(--ink)}
.ho-scale{display:flex;justify-content:space-between;font:500 10px var(--sans);letter-spacing:.2em;text-transform:uppercase;color:var(--mut);margin-top:6px}
#ho{-webkit-appearance:none;appearance:none;width:100%;height:30px;background:transparent;margin:18px 0 0;cursor:pointer}
#ho::-webkit-slider-runnable-track{height:4px;border-radius:4px;background:linear-gradient(90deg,var(--rose) 0 var(--f,100%),rgba(11,11,11,.12) var(--f,100%))}
#ho::-moz-range-track{height:4px;border-radius:4px;background:linear-gradient(90deg,var(--rose) 0 var(--f,100%),rgba(11,11,11,.12) var(--f,100%))}
#ho::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;border-radius:50%;background:var(--ink);border:4px solid var(--cream);box-shadow:0 0 0 1px var(--ink),0 8px 20px -6px rgba(0,0,0,.5);margin-top:-11px}
#ho::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:var(--ink);border:4px solid var(--cream);box-shadow:0 0 0 1px var(--ink)}
.ho-l .btn{margin-top:28px}
.ho-stack{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.dp{display:grid;grid-template-columns:40px 1fr auto;align-items:center;gap:14px;padding:14px 20px;border-radius:16px;border:1px solid var(--line);
  transition:background .5s,color .5s,border-color .5s,transform .5s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--d,0) * 35ms)}
.dp .n{font:500 11px var(--sans);letter-spacing:.2em;color:var(--mut)}
.dp .t{font:400 1.4rem/1.1 var(--serif)}
.dp .t small{display:block;font:400 .78rem/1.3 var(--sans);letter-spacing:.02em;color:var(--mut);margin-top:3px}
.dp .who{position:relative;width:82px;height:14px;font:500 10px var(--sans);letter-spacing:.2em;text-transform:uppercase}
.dp .who b{position:absolute;right:0;top:0;font-weight:500;transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1)}
.dp .us{opacity:0;transform:translateY(8px);color:var(--rose2)}.dp .you{color:var(--mut)}
.dp.on{background:var(--ink);color:var(--cream);border-color:var(--ink);transform:translateX(-10px)}
.dp.on .n{color:var(--rose2)}.dp.on .t small{color:rgba(246,239,232,.55)}
.dp.on .us{opacity:1;transform:none}.dp.on .you{opacity:0;transform:translateY(-8px)}
.slist{list-style:none;margin:50px 0 0;padding:0;border-top:1px solid var(--line)}
.sr{border-bottom:1px solid var(--line)}
.sr-b{width:100%;display:grid;grid-template-columns:60px minmax(0,1.1fr) minmax(0,1fr) 40px;align-items:center;gap:20px;padding:26px 0;background:none;border:0;color:inherit;text-align:left;cursor:pointer;font:inherit}
.sr-b .n{font:500 11px var(--sans);letter-spacing:.2em;color:var(--mut)}
.sr-b .t{font:300 clamp(1.8rem,3.6vw,3rem)/1 var(--serif);transition:transform .5s cubic-bezier(.2,.8,.2,1),color .3s}
.sr-b .d{font:400 1.12rem var(--serif);font-style:italic;color:var(--mut)}
.sr-b .pl{width:36px;height:36px;border-radius:50%;border:1px solid var(--line);position:relative;transition:background .3s,border-color .3s,color .3s}
.sr-b .pl::before,.sr-b .pl::after{content:"";position:absolute;left:50%;top:50%;width:12px;height:1.5px;background:currentColor;translate:-50% -50%}
.sr-b .pl::after{rotate:90deg;transition:rotate .4s}
.sr.open .pl{background:var(--ink);color:var(--cream);border-color:var(--ink)}.sr.open .pl::after{rotate:0deg}
@media (hover:hover){.sr-b:hover .t{transform:translateX(14px);color:var(--rose)}}
.sr-x{display:grid;grid-template-rows:0fr;transition:grid-template-rows .5s cubic-bezier(.2,.8,.2,1)}
.sr.open .sr-x{grid-template-rows:1fr}
.sprev{position:fixed;left:0;top:0;z-index:30;pointer-events:none;width:190px;aspect-ratio:9/16;opacity:0;transform:translate(40px,-50%) scale(.6) rotate(-8deg);transition:opacity .3s,transform .5s cubic-bezier(.2,.8,.2,1)}
.sprev.on{opacity:1;transform:translate(40px,-50%) scale(1) rotate(var(--rot,-4deg))}
.spc{position:absolute;inset:0;border-radius:20px;background:var(--bg,#0b0b0b);color:var(--fg,#f6efe8);box-shadow:0 30px 60px -20px rgba(0,0,0,.55);overflow:hidden;transition:background .3s,color .3s}
.sprev{width:230px}
.spi{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;max-width:none}
.spv{position:absolute;inset:0;overflow:hidden;opacity:0;transition:opacity .5s}.spv.on{opacity:1}
/* the YouTube player is drawn a little larger than the card so its title bar and buttons fall outside it */
.spv iframe{position:absolute;left:-12%;top:-12%;width:124%;height:124%;border:0}
.spc::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.5),transparent 22%,transparent 70%,rgba(0,0,0,.6));pointer-events:none}
.spn,.spt{position:absolute;z-index:1;left:14px;right:14px;color:#f6efe8;text-shadow:0 1px 8px rgba(0,0,0,.5)}
.spn{top:14px;font:500 10px var(--sans);letter-spacing:.2em}
.spt{bottom:14px;font:300 1.45rem/1.05 var(--serif);font-style:italic}
.sx{overflow:hidden;display:flex;gap:22px;align-items:flex-start}
.sx>p{margin:0!important;padding-left:80px;max-width:760px;color:var(--mut)}
.sr.open .sx{padding-bottom:28px}
.sxv{display:none;position:relative;flex:none;width:118px;aspect-ratio:9/16;padding:0;border:0;border-radius:14px;overflow:hidden;background:#0b0b0b;cursor:pointer}
.sxv img,.sxv iframe{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;max-width:none;border:0}
.sxp{position:absolute;left:50%;top:50%;width:42px;height:42px;translate:-50% -50%;border-radius:50%;background:rgba(246,239,232,.92)}
.sxp::after{content:"";position:absolute;left:17px;top:13px;border-left:12px solid #0b0b0b;border-top:8px solid transparent;border-bottom:8px solid transparent}
.sxv.on .sxp{display:none}
@media (hover:none),(max-width:760px){.sxv{display:block}.sx{flex-direction:column}.sxv.on{width:min(100%,260px)}}
@media (max-width:860px){.ho-g{grid-template-columns:1fr}.dp.on{transform:none}}
@media (max-width:760px){.sr-b{grid-template-columns:36px minmax(0,1fr) 36px}.sr-b .d{display:none}.sx{padding-left:56px}.sx>p{padding-left:0}}
'''
SV_JS = r'''
  var ho=$('#ho'),dps=$$('.dp'),hoN=$('#hoN'),hoName=$('#hoName'),hoText=$('#hoText'),hoBtn=$('#hoBtn');
  function hset(){var v=+ho.value;ho.style.setProperty('--f',((v-1)/7*100)+'%');hoN.textContent=v;
    dps.forEach(function(d,i){d.classList.toggle('on',i<v);d.style.setProperty('--d',Math.abs(i-v))});
    hoName.textContent=v===8?'Full takeover':v===1?'Just one piece':'Your custom crew';
    hoText.textContent=v===8?'Your full content team, from strategy to analytics, built to grow your sales. You focus on running your business.':v===1?'Pick the one thing you need and we handle it start to finish. Add more whenever you want.':'We run '+v+' of the 8 steps and you keep the rest. Change the mix anytime: we fit around you.';
    hoBtn.textContent=v===8?'See the packages':'Start with your crew'}
  ho.addEventListener('input',hset);hset();
  var sp=$('#sprev'),spc=$('.spc',sp),spi=$('.spi',sp),spv=$('.spv',sp),vt=0,px=0,py=0,cx=0,cy=0;
  function yt(v,c){return 'https://www.youtube-nocookie.com/embed/'+v+'?enablejsapi=1&origin='+encodeURIComponent(location.origin)+'&autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&loop=1&playlist='+v+(c?'&controls=1':'&controls=0&disablekb=1')}
  $$('.sr').forEach(function(r,i){var b=$('.sr-b',r);
    b.addEventListener('click',function(){var o=!r.classList.contains('open');r.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o))});
    var sxv=$('.sxv',r);sxv.addEventListener('click',function(){if(sxv.classList.contains('on'))return;sxv.classList.add('on');
      sxv.insertAdjacentHTML('beforeend','<iframe src="'+yt(r.dataset.v,1)+'" title="LAMENEE video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>')});
    if(fine){r.addEventListener('pointerenter',function(){var v=r.dataset.v;clearTimeout(vt);spv.classList.remove('on');spv.innerHTML='';
        spi.src='/preview/lamenee-img/reels/'+v+'.webp';
        $('.spn',sp).textContent=$('.n',r).textContent;$('.spt',sp).textContent=$('.t',r).textContent;sp.style.setProperty('--rot',(reduce?0:i%2?4:-4)+'deg');sp.classList.add('on');
        vt=setTimeout(function(){var f=document.createElement('iframe');f.src=yt(v,0);f.title='LAMENEE video';f.allow='autoplay; encrypted-media';f.tabIndex=-1;
          f.addEventListener('load',function(){try{f.contentWindow.postMessage(JSON.stringify({event:'listening',id:'zs',channel:'widget'}),'*')}catch(e){}});spv.appendChild(f)},260)});
      r.addEventListener('pointerleave',function(){clearTimeout(vt);sp.classList.remove('on');vt=setTimeout(function(){spv.classList.remove('on');spv.innerHTML=''},350)})}});
  if(fine)addEventListener('message',function(e){var f=$('iframe',spv);if(!f||e.source!==f.contentWindow)return;var d;try{d=JSON.parse(e.data)}catch(x){return}
    var s=d&&(d.event==='onStateChange'?d.info:d.info&&d.info.playerState);if(s===1)setTimeout(function(){if(f.parentNode)spv.classList.add('on')},250)});
  if(fine)setTimeout(function(){$$('.sr').forEach(function(r){new Image().src='/preview/lamenee-img/reels/'+r.dataset.v+'.webp'})},1500);
  if(fine){addEventListener('pointermove',function(e){px=e.clientX;py=e.clientY;if(reduce){sp.style.left=px+'px';sp.style.top=py+'px'}},{passive:true});cx=px;cy=py;
    if(!reduce)(function lp(){requestAnimationFrame(lp);cx+=(px-cx)*.16;cy+=(py-cy)*.16;sp.style.left=cx+'px';sp.style.top=cy+'px'})()}
  var svm=$('#svm'),ly=scrollY,sk=0;if(!reduce)(function sl(){requestAnimationFrame(sl);var d=scrollY-ly;ly=scrollY;sk+=(Math.max(-12,Math.min(12,d*.5))-sk)*.12;svm.style.setProperty('--skew',sk.toFixed(2)+'deg')})();
'''

# ================================================================ TALENT
ring = "".join(f'<div class="tcd" style="--i:{k};--bg:{COLORS[k % 6][0]};--fg:{COLORS[k % 6][1]}">{icon(ic)}<b>{n}</b><small>{CAT[c]}</small></div>' for k, (n, c, ic, _) in enumerate(TALENT))
cards = "".join(f'<article class="rc" data-c="{c}">{icon(ic)}<div><p class="rk">{CAT[c]}</p><h3>{n}</h3><p class="rd">{d}</p></div></article>' for n, c, ic, d in TALENT)
TL_BODY = f'''<section class="pgh tl-hero"><div class="wrap">
  <p class="k">Talent</p>
  <h1 class="split ph-t">The right <em>faces.</em></h1>
  <p class="lede">Creators, comedians, models, hosts and the crew behind the camera. One network, matched to your brand. Drag the ring to spin it.</p>
</div>
<div class="ring-wrap" id="ringWrap" aria-label="Talent types" role="img"><div class="ring" id="ring">{ring}</div></div>
</section>
<section class="sec tm"><div class="wrap">
  <p class="k rv">Your dedicated team</p><h2 class="rv">Every client gets <em>a team.</em></h2>
  <div class="tm-g">
    <div class="role rv">{icon('people')}<p class="k">Behind the camera</p><h3>Your team</h3><p>Every team has social media managers, copywriters, creative directors, content strategists, editors, videographers, photographers and producers, all invested in your growth.</p></div>
    <div class="role rv">{icon('person')}<p class="k">On camera</p><h3>Your talent</h3><p>Models, actors, comedians, influencers, sports stars, dancers and more, depending on what fits your brand.</p></div>
  </div>
</div></section>
''' + cta("One point of contact", "Your whole crew, <em>one call away.</em>")
TL_CSS = r'''
.tm-g{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:46px}
.role{border:1px solid var(--line);border-radius:24px;padding:34px;display:grid;gap:10px;align-content:start}
.role svg{width:32px;height:32px;fill:none;stroke:var(--rose);stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round;margin-bottom:8px}
.role .k{margin:0}.role h3{font:400 2.4rem/1 var(--serif)}.role p:not(.k){margin:0;color:var(--mut)}
@media (max-width:760px){.tm-g{grid-template-columns:1fr}}
.tl-hero{padding-bottom:40px}
.ring-wrap{position:relative;height:clamp(330px,46vh,460px);margin-top:20px;perspective:1500px;cursor:grab;touch-action:pan-y;user-select:none;-webkit-user-select:none}
.ring-wrap:active{cursor:grabbing}
.ring{position:absolute;left:50%;top:50%;width:150px;height:216px;margin:-108px 0 0 -75px;transform-style:preserve-3d;transform:rotateX(-7deg);will-change:transform}
.tcd{position:absolute;inset:0;border-radius:18px;padding:16px;display:grid;align-content:space-between;background:var(--bg);color:var(--fg);
  transform:rotateY(calc(var(--i) * var(--step,25.7deg))) translateZ(var(--r,360px));backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:0 22px 44px -26px rgba(0,0,0,.55)}
.tcd::before{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(120% 70% at 30% 15%,rgba(255,255,255,.2),transparent 60%);pointer-events:none}
.tcd svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
.tcd b{font:300 1.55rem/1.02 var(--serif);font-style:italic;font-weight:300}
.tcd small{font:500 9px var(--sans);letter-spacing:.22em;text-transform:uppercase;opacity:.6}
.filters{display:flex;flex-wrap:wrap;gap:10px;margin-top:34px}
.filters button{font:500 13px var(--sans);letter-spacing:.06em;padding:12px 18px;border-radius:999px;border:1px solid var(--line);background:transparent;color:var(--ink);cursor:pointer;transition:background .3s,color .3s,border-color .3s}
.filters button[aria-pressed="true"]{background:var(--ink);color:var(--cream);border-color:var(--ink);box-shadow:inset 0 -3px 0 var(--rose2)}
.rgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:30px}
.rc{position:relative;border:1px solid var(--line);border-radius:22px;padding:22px;min-height:230px;display:grid;align-content:space-between;gap:16px;background:rgba(255,255,255,.3);
  transform:perspective(800px) rotateX(var(--ty,0deg)) rotateY(var(--tx,0deg));transition:opacity .5s,transform .5s cubic-bezier(.2,.8,.2,1),filter .5s,box-shadow .45s,background .45s,color .45s}
.rc svg{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}
.rc .rk{font:500 10px var(--sans)!important;letter-spacing:.22em;text-transform:uppercase;color:var(--mut);margin:0}
.rc h3{font:400 1.75rem/1.05 var(--serif);margin:6px 0 0}
.rc .rd{margin:8px 0 0!important;color:var(--mut);font-size:1.02em!important}
.rc.dim{opacity:.16;filter:grayscale(1);transform:scale(.95)}
@media (hover:hover){.rc:not(.dim):hover{background:var(--ink);color:var(--cream)}.rc:not(.dim):hover .rk,.rc:not(.dim):hover .rd{color:rgba(246,239,232,.65)}.rc:not(.dim):hover svg{color:var(--rose2)}}
@media (max-width:1000px){.rgrid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:700px){.rgrid{grid-template-columns:repeat(2,minmax(0,1fr))}.ring{width:120px;height:172px;margin:-86px 0 0 -60px}.tcd b{font-size:1.2rem}.tcd{padding:12px}}
@media (max-width:420px){.rgrid{grid-template-columns:1fr}}
'''
TL_JS = r'''
  var ring=$('#ring'),rw=$('#ringWrap'),n=$$('.tcd').length,ang=0,base=reduce?0:.14,vel=base,drag=false,lx=0,lsy=scrollY;
  function rsize(){var w=ring.offsetWidth,r=(w*1.14)/(2*Math.tan(Math.PI/n));ring.style.setProperty('--r',r.toFixed(1)+'px');ring.style.setProperty('--step',(360/n)+'deg')}
  rsize();addEventListener('resize',rsize);var rvis=true;new IntersectionObserver(function(es){rvis=es[0].isIntersecting}).observe(rw);
  rw.addEventListener('pointerdown',function(e){drag=true;lx=e.clientX;try{rw.setPointerCapture(e.pointerId)}catch(_){}});
  rw.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-lx;lx=e.clientX;ang+=dx*.28;vel=dx*.28});
  function up(){drag=false}rw.addEventListener('pointerup',up);rw.addEventListener('pointercancel',up);
  (function rl(){requestAnimationFrame(rl);var ds=scrollY-lsy;lsy=scrollY;if(!drag){vel+=(base-vel)*.03;ang+=vel+(reduce?0:ds*.06)}if(rvis)ring.style.transform='rotateX(-7deg) rotateY('+ang.toFixed(2)+'deg)'})();
  var fb=$$('.filters button'),rcs=$$('.rc');
  fb.forEach(function(b){b.addEventListener('click',function(){fb.forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});var f=b.dataset.f;
    rcs.forEach(function(c,i){c.style.transitionDelay=(i*22)+'ms';c.classList.toggle('dim',f!=='all'&&c.dataset.c!==f)})})});
  if(fine&&!reduce)rcs.forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.transitionDelay='0ms';
      c.style.setProperty('--tx',(((e.clientX-r.left)/r.width-.5)*12).toFixed(2)+'deg');c.style.setProperty('--ty',((.5-(e.clientY-r.top)/r.height)*12).toFixed(2)+'deg')});
    c.addEventListener('pointerleave',function(){c.style.setProperty('--tx','0deg');c.style.setProperty('--ty','0deg')})});
'''

# ================================================================ WORK
FS = [(FORMATS[i], tag) for i, tag in [(0, "On the street"), (1, "UGC"), (2, "Film"), (3, "Podcast"), (4, "Lifestyle"), (6, "Entertainment"), (7, "Product"), (11, "Exotic")]]
frames = "".join(f'''<article class="fr" style="--bg:{COLORS[k % 6][0]};--fg:{COLORS[k % 6][1]}"><div class="film"><div class="fi">
  <span class="fn">{k + 1:02d}</span><span class="ftag">{tag}</span><div class="ft2"><h3>{f[0]}</h3><p>{f[1]}</p></div><span class="play" aria-hidden="true"></span><span class="fbar"><i></i></span>
</div></div></article>''' for k, (f, tag) in enumerate(FS))
WK_BODY = f'''<section class="pgh wk-hero"><div class="wrap">
  <p class="k">Work</p>
  <h1 class="split ph-t">Made by <em>LAMENEE.</em></h1>
  <p class="lede">Every format, made and managed in one place. Keep scrolling and the reel rolls past.</p>
</div></section>
<section class="fs" id="fs"><div class="fs-pin">
  <div class="fs-top wrap"><p class="k">The reel</p><p class="fs-c"><b id="fsN">01</b> / {len(FS):02d}</p></div>
  <div class="fs-track" id="fsTrack"><div class="fs-intro"><h2>Every format, <em>made here.</em></h2><p>Street interviews to cinematic videos, made by one team.</p></div>{frames}</div>
  <div class="fs-bar wrap"><span><i id="fsBar"></i></span></div>
</div></section>
<section class="sec nv"><div class="wrap">
  <p class="k rv">Trusted by</p><div class="nv-logo rv">{NOVIG}</div><p class="s rv">Novig and ten other brands trust us with their content. Your brand could be next.</p>
</div></section>
''' + cta("Your brand next", "Let's make something <em>worth watching.</em>")
WK_CSS = r'''
.wk-hero{padding-bottom:40px}
.fs{position:relative}
.fs-pin{position:sticky;top:0;height:100svh;overflow:hidden;display:grid;grid-template-columns:minmax(0,1fr);align-content:center;gap:clamp(14px,3vh,30px);padding-top:70px;box-sizing:border-box}
.fs-top{display:flex;justify-content:space-between;align-items:baseline}
.fs-top .k{margin:0}.fs-c{margin:0!important;font:500 12px var(--sans)!important;letter-spacing:.2em;color:var(--mut)}.fs-c b{color:var(--rose);font-weight:500}
.fs-track{display:flex;align-items:center;gap:clamp(20px,3vw,40px);width:max-content;padding-inline:max(22px,calc((100vw - 1180px) / 2 + 22px));will-change:transform}
.fs-intro{width:min(440px,78vw);flex:none}
.fs-intro h2{font-size:clamp(2.6rem,5vw,4.4rem)!important}.fs-intro p{color:var(--mut);margin-top:18px}
.fr{flex:none}
.film{position:relative;background:#0b0b0b;padding:30px 12px;border-radius:10px;box-shadow:0 40px 80px -40px rgba(0,0,0,.7)}
.film::before,.film::after{content:"";position:absolute;left:12px;right:12px;height:10px;background:repeating-linear-gradient(90deg,#f6efe8 0 10px,transparent 10px 22px);opacity:.75}
.film::before{top:10px}.film::after{bottom:10px}
.fi{position:relative;height:min(56svh,520px);aspect-ratio:9/16;border-radius:6px;overflow:hidden;background:var(--bg);color:var(--fg)}
.fi::before{content:"";position:absolute;inset:0;background:radial-gradient(120% 70% at 30% 18%,rgba(255,255,255,.2),transparent 60%),repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 1px,transparent 1px 3px)}
.fn{position:absolute;left:16px;top:16px;font:500 11px var(--sans);letter-spacing:.2em}
.ftag{position:absolute;right:16px;top:16px;font:500 9px var(--sans);letter-spacing:.22em;text-transform:uppercase;opacity:.7}
.ft2{position:absolute;left:16px;right:16px;bottom:44px}
.ft2 h3{font:300 clamp(1.9rem,3.2vw,2.6rem)/1 var(--serif);font-style:italic;margin:0}
.ft2 p{margin:10px 0 0!important;font-size:1em!important;opacity:.75}
.play{position:absolute;left:50%;top:40%;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;border:1.5px solid currentColor;opacity:.75}
.play::after{content:"";position:absolute;left:23px;top:18px;border-style:solid;border-width:11px 0 11px 17px;border-color:transparent transparent transparent currentColor}
.fbar{position:absolute;left:16px;right:16px;bottom:18px;height:2px;background:currentColor;opacity:.3}
.fbar i{display:block;height:100%;width:30%;background:currentColor;animation:pl 6s linear infinite}
.fs-bar span{display:block;height:2px;background:var(--line);position:relative}.fs-bar i{position:absolute;left:0;top:0;bottom:0;background:var(--rose);width:100%;transform-origin:left;transform:scaleX(0)}
.nv{text-align:center}.nv .s{margin-inline:auto}
.nv-logo img{height:clamp(50px,8vw,90px);width:auto;margin:0 auto;display:block;filter:none!important;opacity:1!important}
.nv-logo:has(img){padding:0!important;letter-spacing:0!important;line-height:0!important;animation:none;display:flex;justify-content:center}.nv-logo .logo{font:inherit}
.nv-logo{font:500 clamp(3.4rem,11vw,9rem)/1.2 var(--sans)!important;letter-spacing:.3em;text-transform:uppercase;margin:22px 0 10px!important;padding:0 0 .08em .3em;
  background:linear-gradient(100deg,var(--ink) 42%,var(--rose) 50%,var(--ink) 58%) 0 0/260% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 5s linear infinite}
@keyframes shine{from{background-position:130% 0}to{background-position:-130% 0}}
@media (prefers-reduced-motion:reduce){.fs-pin{position:relative;height:auto}.fs-track{overflow-x:auto;width:auto}.nv-logo{animation:none;color:var(--ink)}}
'''
WK_JS = r'''
  var fs=$('#fs'),tr=$('#fsTrack'),frs=$$('.fr',tr),fts=frs.map(function(f){return $('.ft2',f)}),fsN=$('#fsN'),fsBar=$('#fsBar'),dist=0,cen=[],fq=false,lastB=-1;
  function fsz(){if(reduce)return;frs.forEach(function(f){f.style.transform=''});dist=Math.max(0,tr.scrollWidth-innerWidth);fs.style.height=(innerHeight+dist)+'px';
    var o=tr.getBoundingClientRect().left;cen=frs.map(function(f){var b=f.getBoundingClientRect();return b.left+b.width/2-o})}
  function fsp(){fq=false;if(reduce)return;var r=fs.getBoundingClientRect(),p=Math.max(0,Math.min(1,-r.top/Math.max(1,dist))),W=innerWidth,c=W/2,best=0,bd=1e9;
    tr.style.transform='translate3d('+(-p*dist).toFixed(1)+'px,0,0)';fsBar.style.transform='scaleX('+p.toFixed(4)+')';
    for(var i=0;i<frs.length;i++){var d=cen[i]-p*dist-c,o=Math.max(-1.4,Math.min(1.4,d/W));if(Math.abs(d)<bd){bd=Math.abs(d);best=i}
      if(Math.abs(d)<W*1.7){frs[i].style.transform='rotate('+(o*5).toFixed(2)+'deg) translateY('+(o*o*90).toFixed(1)+'px)';fts[i].style.transform='translateX('+(o*-60).toFixed(1)+'px)'}}
    if(best!==lastB){lastB=best;fsN.textContent=String(best+1).padStart(2,'0')}}
  function fsr(){if(!fq){fq=true;requestAnimationFrame(fsp)}}
  fsz();fsp();addEventListener('resize',function(){fsz();fsp()});addEventListener('scroll',fsr,{passive:true});(document.fonts?document.fonts.ready:Promise.resolve()).then(function(){fsz();fsp()});
'''

# ================================================================ ABOUT
AB_BODY = f'''<section class="pgh ab-hero"><div class="wrap">
  <p class="k">About</p>
  <h1 class="split ph-t">One team. <em>One roof.</em></h1>
  <p class="lede">LAMENEE is a full service, end to end social media marketing, creative production and talent agency. You focus on what you do best, and we take care of the rest.</p>
</div></section>
<section class="sec dg"><div class="wrap dg-g">
  <div>
    <p class="k rv">Our competitive advantage</p><h2 class="rv">One point of <em>contact.</em></h2>
    <p class="s rv">Instead of coordinating with multiple agencies, freelancers, production companies and creators, you get one partner for everything creative. We become an extension of your business.</p>
    <div class="tog rv" id="tog" data-m="0" role="group" aria-label="Compare"><button type="button" data-m="0" aria-pressed="true">Without LAMENEE</button><button type="button" data-m="1" aria-pressed="false">With LAMENEE</button><i aria-hidden="true"></i></div>
  </div>
  <div class="dgv"><svg id="dsvg" viewBox="0 0 640 560" role="img" aria-label="Without LAMENEE, your business deals with eight separate vendors. With LAMENEE, one line connects you to all of them."></svg></div>
</div></section>
<section class="sec pa2 dark"><div class="wrap pa-g">
  <div><p class="k rv">A personalized approach</p><h2 class="rv">No one-size-fits-<em>all.</em></h2></div>
  <div><p class="s rv">At LAMENEE we don't believe in one-size-fits-all content. Every client has their own dedicated team, invested in their growth, taking the time to understand your brand, find the opportunities and create content that feels authentic while serving a bigger business goal.</p>
  <p class="s rv">We aren't simply promising a set number of videos per month. We are here to understand your customers and what makes them buy.</p></div>
</div></section>
<section class="sec pr"><div class="wrap">
  <p class="k rv">In the press</p>
  <a class="press2 rv" href="{FORBES}" target="_blank" rel="noopener"><span class="pf">Forbes</span><span class="pt">Our co-founder Grace Grasseth, featured in Forbes.</span><span class="pa">Read the article</span></a>
</div></section>
<section class="sec vs"><div class="wrap">
  <p class="k rv">Our vision</p>
  <p class="lit vis">To become the go-to creative partner for businesses of all sizes, providing everything they need to create, entertain, market and grow.</p>
</div></section>
<section class="lines" id="lines" aria-label="From concept to execution, from production to distribution, from attention to results">
  <p class="ln" data-d="-1">From concept to <em>execution.</em></p><p class="ln" data-d="1">From production to <em>distribution.</em></p><p class="ln" data-d="-1">From attention to <em>results.</em></p>
</section>
''' + cta("You run your business", "We handle <em>your social media.</em>")
AB_CSS = r'''
.pa-g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(30px,5vw,80px);align-items:start}
.pa2 .s{color:rgba(246,239,232,.75);max-width:560px}
.press2{display:flex;align-items:center;gap:26px;margin-top:26px;padding:30px 34px;border-radius:24px;border:1px solid var(--line);text-decoration:none;transition:border-color .3s,background .3s}
.press2:hover{border-color:var(--rose);background:rgba(255,255,255,.4)}
.press2 .pf{font:600 clamp(2.2rem,4vw,3rem)/1 Georgia,"Times New Roman",serif;letter-spacing:-.01em}
.press2 .pt{flex:1;font:400 clamp(1.3rem,2vw,1.7rem)/1.25 var(--serif)}
.press2 .pa{font:500 11px var(--sans);letter-spacing:.24em;text-transform:uppercase;color:var(--rose)}
@media (max-width:760px){.pa-g{grid-template-columns:1fr}.press2{flex-wrap:wrap;gap:12px 18px}.press2 .pt{flex-basis:100%;order:3}}
.dg-g{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(30px,5vw,80px);align-items:center}
.tog{position:relative;display:inline-grid;grid-template-columns:1fr 1fr;margin-top:32px;padding:5px;border-radius:999px;border:1px solid var(--line);background:rgba(255,255,255,.45)}
.tog button{position:relative;z-index:1;border:0;background:none;padding:13px 20px;font:500 12px var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--ink);cursor:pointer;transition:color .4s;white-space:nowrap}
.tog button[aria-pressed="true"]{color:var(--cream)}
.tog i{position:absolute;top:5px;bottom:5px;left:5px;width:calc(50% - 5px);border-radius:999px;background:var(--ink);transition:transform .55s cubic-bezier(.2,.8,.2,1)}
.tog[data-m="1"] i{transform:translateX(100%);background:var(--rose)}
.dgv svg{width:100%;height:auto;overflow:visible}
.dgv .ln2{fill:none;stroke-width:1.4;stroke-linecap:round}
.dgv .vt{font:400 15px "Cormorant Garamond",Georgia,serif;fill:var(--ink)}
.dgv .bt{font:500 10px Jost,system-ui,sans-serif;letter-spacing:.2em;fill:var(--cream)}
.vis{font:300 clamp(2.2rem,4.6vw,4.2rem)/1.1 var(--serif)!important;margin:22px 0 0!important;max-width:22ch}
.lines{padding:90px 0 120px;overflow:hidden;display:grid;gap:4px;background:var(--cream2)}
.ln{white-space:nowrap;font:300 clamp(3rem,8vw,7.5rem)/1.06 var(--serif)!important;margin:0!important;padding-left:6vw;transform:translateX(var(--x,0px))}
.ln em{color:var(--rose)}
@media (max-width:860px){.dg-g{grid-template-columns:1fr}.tog button{padding:12px 14px;font-size:11px}}
'''
AB_JS = r'''
  var svg=$('#dsvg'),NS='http://www.w3.org/2000/svg',tog=$('#tog'),
      V=['Ad agency','Freelance editor','Production company','Photographer','Creators','Scriptwriter','Podcast studio','Social media manager'],
      Bz=[78,280],Lm=[292,280],P0=[[330,64],[462,120],[300,196],[440,250],[338,330],[476,370],[306,452],[444,508]],
      P1=V.map(function(_,i){var a=(-70+i*20)*Math.PI/180;return [Lm[0]+172*Math.cos(a),Lm[1]+190*Math.sin(a)]}),
      C0=V.map(function(_,i){return [[150+((i*97)%200),30+((i*173)%500)],[210+((i*61)%230),40+((i*131)%480)]]});
  function el(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e}
  var lines=V.map(function(){return el('path',{class:'ln2'})}),big=el('path',{class:'ln2',stroke:'#b4233c','stroke-width':4}),
      bz=el('g',{}),lm=el('g',{});
  el('circle',{cx:Bz[0],cy:Bz[1],r:44,fill:'#0b0b0b'},bz);var bt=el('text',{x:Bz[0],y:Bz[1]+4,'text-anchor':'middle',class:'bt'},bz);bt.textContent='YOU';
  var bl=el('text',{x:Bz[0],y:Bz[1]+70,'text-anchor':'middle',class:'vt'},bz);bl.textContent='Your business';
  el('circle',{cx:Lm[0],cy:Lm[1],r:52,fill:'#b4233c'},lm);var lt=el('text',{x:Lm[0],y:Lm[1]+4,'text-anchor':'middle',class:'bt'},lm);lt.textContent='LAMENEE';
  var nodes=V.map(function(v){var g=el('g',{});el('circle',{r:7,fill:'#0b0b0b'},g);var t=el('text',{x:16,y:5,class:'vt'},g);t.textContent=v;return g});
  var m=0,t=0;
  function L(a,b,k){return a+(b-a)*k}
  function frame(){var k=t*t*(3-2*t),sx=L(Bz[0],Lm[0],k),sy=L(Bz[1],Lm[1],k);
    lines.forEach(function(p,i){var x=L(P0[i][0],P1[i][0],k),y=L(P0[i][1],P1[i][1],k),mx=(sx+x)/2,my=(sy+y)/2,
      c1x=L(C0[i][0][0],mx,k),c1y=L(C0[i][0][1],my,k),c2x=L(C0[i][1][0],mx,k),c2y=L(C0[i][1][1],my,k);
      var sx0=L(Bz[0]+40,sx,k);p.setAttribute('d','M'+sx0+' '+sy+' C'+c1x+' '+c1y+' '+c2x+' '+c2y+' '+x+' '+y);
      p.setAttribute('stroke',k>.5?'rgba(180,35,60,'+(.35+.4*k)+')':'rgba(11,11,11,'+(.32-.2*k)+')');nodes[i].setAttribute('transform','translate('+x+' '+y+')')});
    var len=Lm[0]-Bz[0]-96;big.setAttribute('d','M'+(Bz[0]+44)+' '+Bz[1]+' L'+(Lm[0]-52)+' '+Lm[1]);big.setAttribute('stroke-dasharray',len);big.setAttribute('stroke-dashoffset',len*(1-k));
    lm.setAttribute('opacity',k.toFixed(3));lm.setAttribute('transform','translate('+Lm[0]+' '+Lm[1]+') scale('+(.6+.4*k)+') translate('+(-Lm[0])+' '+(-Lm[1])+')')}
  function setM(x,user){m=x;tog.setAttribute('data-m',x);$$('button',tog).forEach(function(b){b.setAttribute('aria-pressed',String(+b.dataset.m===x))});if(user)auto=false}
  var auto=true;$$('button',tog).forEach(function(b){b.addEventListener('click',function(){setM(+b.dataset.m,true)})});
  (function lp(){requestAnimationFrame(lp);var nt=reduce?m:t+(m-t)*.045;if(Math.abs(nt-t)>.0005||reduce){t=nt;frame()}})();frame();
  var dio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){dio.disconnect();setTimeout(function(){if(auto)setM(1)},1400)}})},{threshold:.5});dio.observe(svg);
  var lns=$$('.ln'),lsec=$('#lines');function lx(){var r=lsec.getBoundingClientRect(),p=(innerHeight-r.top)/(innerHeight+r.height);
    lns.forEach(function(l){l.style.setProperty('--x',(reduce?0:(+l.dataset.d)*(p-.5)*innerWidth*.35).toFixed(1)+'px')})}lx();addEventListener('scroll',lx,{passive:true});
'''

# ================================================================ CONTACT (packages from LAMENEE's PDF, then the brief)
SHARED = ['Models, creators, actors, comedians, talent provided', 'Content ideation and strategy', 'Professional filming using multiple high end camera systems and drone footage capabilities', 'Full video editing', 'Hooks, captions and thumbnails', 'Trend based and viral content concepts', 'Street interviews and on site activations', 'Script and hook development', 'Experience focused content', 'Fast content turnaround', 'Ready to post deliverables', 'Ongoing creative support', 'Exotic boats and cars content capabilities', 'Custom UGC and skit content', 'Influencer and celebrity collaboration concepts and contacts', 'End to end production']
PKGS = [("LAMENEE 1", "$26,000", "", [("180+", "short form videos (6+ posts a day)"), ("2", "cinematic videos"), ("3", "full podcasts, 30+ podcast clips"), ("4", "photo shoots")]),
        ("LAMENEE 2", "$12,500", "Most popular", [("90+", "short form videos (3+ posts a day)"), ("1", "cinematic video"), ("1", "full podcast, 10+ podcast clips"), ("2", "photo shoots")]),
        ("LAMENEE 3", "$5,000", "", [("60+", "short form videos (2+ posts a day)")])]
pk_cards = "".join(f'''<article class="pk{' pop' if tag else ''}"><div class="pk-top"><h3>{n}</h3>{f'<span class="pk-tag">{tag}</span>' if tag else ''}</div>
  <p class="pk-p"><b>{price}</b><span>per month</span></p><ul class="pk-l">{"".join(f'<li><b>{q}</b> {t}</li>' for q, t in items)}<li class="pk-all">Plus everything included in every package</li></ul>
  <button type="button" class="btn{'' if tag else ' ghost'}" data-pk="{n}">Choose {n}</button></article>''' for n, price, tag, items in PKGS)
inc = "".join(f'<li>{t}</li>' for t in SHARED)
whens = "".join(f'<label class="opt2"><input type="radio" name="when" value="{w}"><span class="ot">{w}</span></label>' for w in ["As soon as possible", "This month", "Next month", "Just exploring"])
pk_opts = "".join(f'<label class="opt2"><input type="radio" name="need" value="{n}"><span class="ot">{n}</span><span class="od">{d}</span></label>'
                  for n, d in [("LAMENEE 1", "$26,000 per month"), ("LAMENEE 2", "$12,500 per month · Most popular"), ("LAMENEE 3", "$5,000 per month"), ("Custom package", "Built around your goals")])
chips = "".join(f'<label class="fc"><input type="checkbox" name="fmt" value="{f[0]}"><span>{f[0]}</span></label>' for f in FORMATS)
CT_BODY = f'''<section class="pgh pkh" id="packages"><div class="wrap">
  <p class="k">Packages</p>
  <h1 class="split ph-t">Pick your <em>package.</em></h1>
  <p class="lede">All packages are based on monthly pricing and execution. Every one is a starting point, tailored to your brand, your audience and your goals.</p>
  <div class="pk-g">{pk_cards}</div>
  <div class="pk-c rv"><div><p class="k">Custom packages</p><h3>Built around <em>your goals.</em></h3><p>Tell us what you're looking for, and we'll create a strategy that will reach your goals. Services, production frequency, deliverables and creative direction can all be adjusted.</p></div>
    <button type="button" class="btn" data-pk="Custom package">Build a custom package</button></div>
</div></section>
<section class="sec incs"><div class="wrap">
  <p class="k rv">Included in every package</p><h2 class="rv">Everything, <em>end to end.</em></h2>
  <ul class="inc rv">{inc}</ul>
</div></section>
<section class="sec dark mp"><div class="wrap mp-g">
  <div><p class="k rv">More than a package</p><h2 class="rv">A <em>partnership.</em></h2></div>
  <div>
    <p class="s rv">Our most popular packages are designed for brands looking to build a consistent presence, increase visibility, and turn viral videos into a substantial number of new customers.</p>
    <p class="s rv">Every client gets an approach tailored to their brand, audience, industry and goals. Every team includes social media managers, copywriters, creative directors, content strategists, editors, videographers, photographers and producers, and handles all creative concepts, production, editing, distribution and performance analysis, working closely with you the whole way.</p>
    <p class="s rv">Our goal isn't simply to create content. It's to build a recognizable brand, capture attention, cultivate an audience, and turn that attention into measurable growth.</p>
  </div>
</div></section>
<section class="sec ct" id="brief"><div class="wrap ct-g">
  <div class="ct-l">
    <p class="k">Contact</p>
    <h2 class="ph-t ct-t">Let's <em>talk.</em></h2>
    <p class="lede">Tell us what your brand needs. It takes about a minute, and it goes straight to our team.</p>
    <aside class="brief" aria-live="polite"><p class="k">Your brief</p><dl><div><dt>Package</dt><dd data-b="need">Not chosen yet</dd></div><div><dt>Formats</dt><dd data-b="fmt">Not chosen yet</dd></div><div><dt>Start</dt><dd data-b="when">Not chosen yet</dd></div></dl></aside>
  </div>
  <form class="wiz" id="wiz" novalidate>
    <div class="wz-head"><p class="wz-n" id="wzn">Step 1 of 4</p><div class="wz-bar"><i id="wzbar"></i></div></div>
    <fieldset class="wz" data-s="0"><legend>Which package interests you?</legend><div class="opts2">{pk_opts}</div></fieldset>
    <fieldset class="wz" data-s="1"><legend>Which formats interest you?</legend><p class="hint">Pick as many as you like, or skip.</p><div class="fchips">{chips}</div></fieldset>
    <fieldset class="wz" data-s="2"><legend>When do you want to start?</legend><div class="opts2">{whens}</div></fieldset>
    <fieldset class="wz" data-s="3"><legend>Your details</legend><div class="fgrid">
      <label>Name<input name="name" required autocomplete="name"></label><label>Company<input name="company" autocomplete="organization"></label>
      <label class="full">Email<input type="email" name="email" required autocomplete="email"></label>
      <label class="full">Anything else?<textarea name="msg" rows="4"></textarea></label></div></fieldset>
    <div class="wz-nav"><button type="button" class="btn ghost" id="wzb">Back</button><button type="button" class="btn" id="wzf">Next</button></div>
    <p class="wz-err" id="wzerr" role="alert" hidden>That did not go through. Please try again, or email partnerships@lamenee.com.</p>
    <div class="wz-done" id="wzdone" hidden><p class="dn-t">Thank you.</p><p>Your brief is on its way to the LAMENEE team. We will be in touch soon.</p></div>
  </form>
</div></section>
<section class="band"><p>Built to capture attention. <em>Designed to drive growth.</em></p></section>
'''
CT_CSS = r'''
.pk-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:56px;align-items:stretch}
.pk{border:1px solid var(--line);border-radius:26px;padding:32px;display:flex;flex-direction:column;gap:18px;background:rgba(255,255,255,.35);transition:box-shadow .45s,transform .5s cubic-bezier(.2,.8,.2,1)}
.pk.pop{background:var(--ink);color:var(--cream);border-color:var(--ink)}
.pk-top{display:flex;justify-content:space-between;align-items:center;gap:12px}
.pk h3{font:400 2rem/1 var(--serif)}
.pk-tag{font:500 10px var(--sans);letter-spacing:.2em;text-transform:uppercase;padding:7px 11px;border-radius:999px;background:var(--rose);color:#fff}
.pk-p{margin:0!important;display:flex;align-items:baseline;gap:10px}
.pk-p b{font:200 clamp(2.6rem,4vw,3.4rem)/1 var(--sans);letter-spacing:-.03em}
.pk-p span{font:500 11px var(--sans)!important;letter-spacing:.18em;text-transform:uppercase;opacity:.6}
.pk-l{list-style:none;margin:0;padding:0;display:grid;gap:0;flex:1}
.pk-l li{padding:12px 0;border-top:1px solid var(--line);font-size:1.05em!important}
.pk.pop .pk-l li{border-color:rgba(246,239,232,.14)}
.pk-l li b{font:400 1.25em var(--sans);color:var(--rose)}.pk.pop .pk-l li b{color:var(--rose2)}
.pk-l .pk-all{font-style:italic;opacity:.7}
.pk .btn{justify-content:center}.pk.pop .btn{background:var(--cream);color:var(--ink)}
.pk-c{display:flex;align-items:center;justify-content:space-between;gap:30px;margin-top:14px;padding:32px;border-radius:26px;border:1px solid var(--line)}
.pk-c .k{margin:0}.pk-c h3{font:400 clamp(2rem,3.4vw,2.8rem)/1.05 var(--serif);margin:10px 0}.pk-c h3 em{color:var(--rose)}.pk-c p:not(.k){margin:0;color:var(--mut);max-width:60ch}
.pk-c .btn{flex:none}
.incs{background:var(--cream2)}
.inc{list-style:none;margin:46px 0 0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.inc li{border:1px solid var(--line);border-radius:18px;padding:20px 20px 22px;background:var(--cream);font-size:1.05em!important;line-height:1.3}
.inc li::before{content:"";display:block;width:7px;height:7px;border-radius:50%;background:var(--rose2);margin-bottom:14px}
.mp-g{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(30px,5vw,80px)}
.mp .s{color:rgba(246,239,232,.75);max-width:600px}
.ct{padding-top:120px}.ct-t{font-size:clamp(3.4rem,8vw,7rem)!important}
.wz-err{margin:14px 0 0!important;color:var(--rose)}
.band{background:var(--ink);color:var(--cream);text-align:center;padding:90px max(22px,env(safe-area-inset-left))}
.band p{margin:0 auto!important;max-width:20ch;font:300 clamp(2.2rem,5vw,4.4rem)/1.05 var(--serif)!important}.band em{color:var(--rose2)}
@media (hover:hover){.pk:hover{transform:translateY(-6px);box-shadow:0 0 0 1px rgba(232,96,122,.55),0 0 34px -4px rgba(232,96,122,.45),0 24px 60px -24px rgba(180,35,60,.55)}}
@media (max-width:1000px){.pk-g{grid-template-columns:1fr}.inc{grid-template-columns:repeat(2,minmax(0,1fr))}.pk-c{flex-direction:column;align-items:flex-start}}
@media (max-width:860px){.mp-g{grid-template-columns:1fr}}
@media (max-width:480px){.inc{grid-template-columns:1fr}}
.ct-g{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:clamp(30px,6vw,90px);align-items:start}
.brief{margin-top:40px;padding:24px 26px;border-radius:22px;background:var(--ink);color:var(--cream)}
.brief .k{color:rgba(246,239,232,.55);margin:0 0 12px}
.brief dl{margin:0;display:grid;gap:12px}
.brief dl div{display:grid;grid-template-columns:80px 1fr;gap:12px;padding-bottom:12px;border-bottom:1px solid rgba(246,239,232,.12)}
.brief dl div:last-child{border-bottom:0;padding-bottom:0}
.brief dt{font:500 10px var(--sans);letter-spacing:.2em;text-transform:uppercase;color:rgba(246,239,232,.5);padding-top:5px}
.brief dd{margin:0;font:400 1.15rem/1.3 var(--serif);color:rgba(246,239,232,.35);font-style:italic;transition:color .3s}
.brief dd.set{color:var(--cream);font-style:normal}
.wiz{position:relative;border:1px solid var(--line);border-radius:28px;padding:clamp(24px,4vw,44px);background:rgba(255,255,255,.4);margin-top:12px}
.wz-head{display:grid;gap:10px;margin-bottom:28px}
.wz-n{margin:0!important;font:500 11px var(--sans)!important;letter-spacing:.22em;text-transform:uppercase;color:var(--mut)}
.wz-bar{height:3px;border-radius:3px;background:rgba(11,11,11,.1);overflow:hidden}
.wz-bar i{display:block;height:100%;width:25%;background:var(--rose);transition:width .6s cubic-bezier(.2,.8,.2,1)}
.wz{border:0;margin:0;padding:0;display:none;min-width:0}
.wz.on{display:block;animation:wzin .6s cubic-bezier(.2,.8,.2,1)}
.wz.on.back{animation-name:wzback}
@keyframes wzin{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:none}}
@keyframes wzback{from{opacity:0;transform:translateX(-30px)}to{opacity:1;transform:none}}
.wz legend{font:300 clamp(2rem,3.6vw,2.8rem)/1.05 var(--serif);padding:0;margin-bottom:22px}
.hint{margin:-8px 0 16px!important;color:var(--mut)}
.opts2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.opt2{position:relative;display:grid;gap:8px;padding:22px;border:1px solid var(--line);border-radius:20px;cursor:pointer;transition:background .35s,color .35s,border-color .35s,box-shadow .45s}
.opt2 input{position:absolute;opacity:0;pointer-events:none}
.opt2 .ot{font:400 1.55rem/1.05 var(--serif)}
.opt2 .od{font:400 1.02rem/1.35 var(--serif);color:var(--mut)}
.opt2.sel{background:var(--ink);color:var(--cream);border-color:var(--ink)}
.opt2.sel .od{color:rgba(246,239,232,.65)}
.opt2:focus-within{outline:2px solid var(--rose);outline-offset:3px}
.fchips{display:flex;flex-wrap:wrap;gap:10px}
.fc{position:relative;cursor:pointer}
.fc input{position:absolute;opacity:0;pointer-events:none}
.fc span{display:inline-block;font:500 14px var(--sans);padding:12px 18px;border-radius:999px;border:1px solid var(--line);transition:background .3s,color .3s,border-color .3s,box-shadow .3s}
.fc input:checked+span{background:var(--ink);color:var(--cream);border-color:var(--ink);box-shadow:inset 0 -3px 0 var(--rose2)}
.fc input:focus-visible+span{outline:2px solid var(--rose);outline-offset:3px}
.fgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.fgrid label{display:grid;gap:6px;font:500 11px var(--sans);letter-spacing:.2em;text-transform:uppercase;color:var(--mut)}
.fgrid .full{grid-column:1/-1}
.fgrid input,.fgrid textarea{font:400 18px var(--serif);padding:14px 16px;border-radius:14px;border:1px solid var(--line);background:var(--cream);color:var(--ink)}
.wz-nav{display:flex;justify-content:space-between;gap:12px;margin-top:30px}
.wz-nav .btn[disabled]{opacity:.35;pointer-events:none}
.dn-t{font:300 clamp(2.4rem,5vw,3.6rem)/1 var(--serif)!important;font-style:italic;color:var(--rose);margin:0 0 14px!important}
@media (max-width:900px){.ct-g{grid-template-columns:1fr}.brief{display:none}}
@media (max-width:560px){.opts2,.fgrid{grid-template-columns:1fr}}
'''
CT_JS = r'''
  var wiz=$('#wiz'),steps=$$('.wz',wiz),cur=0,bar=$('#wzbar'),wn=$('#wzn'),bk=$('#wzb'),fw=$('#wzf'),bs={need:$('[data-b="need"]'),fmt:$('[data-b="fmt"]'),when:$('[data-b="when"]')};
  function val(n){var c=wiz.querySelector('input[name="'+n+'"]:checked');return c?c.value:''}
  function fmts(){return $$('input[name="fmt"]:checked',wiz).map(function(i){return i.value})}
  function ok(){if(cur===0)return !!val('need');if(cur===1)return true;if(cur===2)return !!val('when');
    var e=wiz.elements;return !!(e.name.value.trim()&&e.email.value.trim()&&e.email.checkValidity())}
  function sum(){var n=val('need'),f=fmts(),w=val('when');
    bs.need.textContent=n||'Not chosen yet';bs.need.classList.toggle('set',!!n);
    bs.fmt.textContent=f.length?f.join(', '):'Not chosen yet';bs.fmt.classList.toggle('set',!!f.length);
    bs.when.textContent=w||'Not chosen yet';bs.when.classList.toggle('set',!!w);
    $$('.opt2',wiz).forEach(function(l){l.classList.toggle('sel',$('input',l).checked)});fw.disabled=!ok()}
  function go(i,back){steps.forEach(function(s){s.classList.remove('on','back')});cur=i;if(back)steps[cur].classList.add('back');steps[cur].classList.add('on');
    bar.style.width=((cur+1)/steps.length*100)+'%';wn.textContent='Step '+(cur+1)+' of '+steps.length;bk.style.visibility=cur?'visible':'hidden';
    fw.textContent=cur===steps.length-1?'Send brief':'Next';
    sum();var f=$('input[type="text"],input:not([type]),input[type="email"]',steps[cur]);if(f&&fine)setTimeout(function(){f.focus({preventScroll:true})},300)}
  wiz.addEventListener('input',sum);wiz.addEventListener('change',function(e){sum();if(e.target.type==='radio'&&(cur===0||cur===2))setTimeout(function(){if(ok())go(cur+1)},420)});
  var sending=false;
  fw.addEventListener('click',function(){if(!ok()||sending)return;if(cur<steps.length-1){go(cur+1);return}
    var e=wiz.elements,d={package:val('need'),formats:fmts().join(', ')||'-',start:val('when'),name:e.name.value,company:e.company.value,email:e.email.value,message:e.msg.value};
    sending=true;fw.textContent='Sending...';$('#wzerr').hidden=true;
    window.lamSend('Website brief: '+(d.company||d.name)+' ('+d.package+')',d).then(function(sent){sending=false;
      if(!sent){fw.textContent='Send brief';$('#wzerr').hidden=false;return}
      steps.forEach(function(s){s.classList.remove('on')});$('.wz-nav',wiz).hidden=true;$('.wz-head',wiz).hidden=true;$('#wzdone').hidden=false})});
  /* "Choose" on a package card picks it in the brief and goes there */
  $$('[data-pk]').forEach(function(b){b.addEventListener('click',function(){var r=wiz.querySelector('input[name="need"][value="'+b.dataset.pk+'"]');if(r)r.checked=true;go(1);
    $('#brief').scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})})});
  bk.addEventListener('click',function(){if(cur>0)go(cur-1,true)});
  wiz.addEventListener('submit',function(e){e.preventDefault();fw.click()});
  go(0);
'''

# ================================================================ CAREERS
ROLES = [("Street interviewer", "On camera", "mic", "Host our street interviews and on site activations. You're quick, funny and easy to talk to, and you can get real answers out of strangers."),
         ("Cinematic photographer", "Behind the camera", "camera", "Shoot cinematic photos and video for brands on high end camera systems. You have an eye for light, framing and a premium look."),
         ("Short form video editor", "Post production", "cut", "Cut short form videos for TikTok, Reels and Shorts. You know hooks, pacing, captions and trends, and you work fast."),
         ("Long form video editor", "Post production", "film", "Edit full podcasts, cinematic videos and long form content into finished pieces that hold attention from start to finish.")]
role_cards = "".join(f'''<article class="jr rv">{icon(ic)}<div class="jr-t"><p class="k">{cat}</p><h3>{n}</h3><p>{d}</p></div><a class="btn ghost" href="#apply" data-role="{n}">Apply</a></article>''' for n, cat, ic, d in ROLES)
role_opts = "".join(f'<option>{n}</option>' for n, *_ in ROLES)
CR_BODY = f'''<section class="pgh"><div class="wrap">
  <p class="k">Careers</p>
  <h1 class="split ph-t">Join the <em>team.</em></h1>
  <p class="lede">We're looking for creative people who want to make content that goes viral and sells. Pick a role and send us your work.</p>
</div></section>
<section class="sec jobs"><div class="wrap">
  <p class="k rv">Open roles</p><h2 class="rv">Now <em>hiring.</em></h2>
  <div class="jl">{role_cards}</div>
</div></section>
<section class="sec apply dark" id="apply"><div class="wrap ap-g">
  <div><p class="k rv">Apply</p><h2 class="rv">Show us <em>your work.</em></h2><p class="s rv">Tell us a little about yourself and send a link to your portfolio, reel or social media. We read every application.</p></div>
  <form class="apf" id="apf" novalidate>
    <label>Name<input name="name" required autocomplete="name"></label>
    <label>Email<input name="email" type="email" required autocomplete="email"></label>
    <label class="full">Role<select name="role" required>{role_opts}</select></label>
    <label class="full">Portfolio, reel or social media link<input name="link" type="url" placeholder="https://"></label>
    <label class="full">About you<textarea name="about" rows="4"></textarea></label>
    <button class="btn" type="submit">Send application</button>
    <p class="ap-out" role="status" aria-live="polite"></p>
  </form>
</div></section>
'''
CR_CSS = r'''
.jl{display:grid;gap:12px;margin-top:46px}
.jr{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:26px;align-items:center;padding:28px 30px;border:1px solid var(--line);border-radius:24px;transition:box-shadow .45s,background .45s,color .45s}
.jr>svg{width:34px;height:34px;fill:none;stroke:var(--rose);stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}
.jr .k{margin:0}.jr h3{font:400 clamp(1.8rem,3vw,2.4rem)/1.05 var(--serif);margin:6px 0 8px}.jr-t p:not(.k){margin:0;color:var(--mut);max-width:62ch}
@media (hover:hover){.jr:hover{background:var(--ink);color:var(--cream)}.jr:hover .jr-t p:not(.k){color:rgba(246,239,232,.7)}.jr:hover .btn.ghost{color:var(--cream);box-shadow:inset 0 0 0 1px var(--cream)}}
.ap-g{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(30px,5vw,80px);align-items:start}
.apply .s{color:rgba(246,239,232,.75)}
.apf{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.apf label{display:grid;gap:6px;font:500 11px var(--sans);letter-spacing:.2em;text-transform:uppercase;color:rgba(246,239,232,.55)}
.apf .full{grid-column:1/-1}
.apf input,.apf textarea,.apf select{font:400 18px var(--serif);padding:14px 16px;border-radius:14px;border:1px solid rgba(246,239,232,.18);background:rgba(246,239,232,.06);color:var(--cream)}
.apf select option{color:#0b0b0b}
.apf .btn{justify-self:start;background:var(--cream);color:var(--ink)}
.ap-out{grid-column:1/-1;margin:0!important;font:300 1.3rem var(--serif)!important;font-style:italic;color:var(--rose2)}
@media (max-width:860px){.ap-g{grid-template-columns:1fr}}
@media (max-width:640px){.jr{grid-template-columns:1fr;gap:14px}.jr .btn{justify-self:start}.apf{grid-template-columns:1fr}}
'''
CR_JS = r'''
  var apf=$('#apf'),out=$('.ap-out',apf);
  $$('[data-role]').forEach(function(a){a.addEventListener('click',function(){apf.elements.role.value=a.dataset.role})});
  apf.addEventListener('submit',function(e){e.preventDefault();var el=apf.elements;
    for(var i=0;i<el.length;i++){var x=el[i];if((x.required&&!x.value.trim())||(x.type==='email'&&x.value&&!x.checkValidity())){x.focus();x.reportValidity&&x.reportValidity();return}}
    var d={};new FormData(apf).forEach(function(v,k){d[k]=v});out.textContent='Sending...';
    window.lamSend('Careers application: '+d.role+' ('+d.name+')',d).then(function(ok){out.textContent=ok?'Thank you. Your application is in, we will be in touch.':'That did not go through. Please email partnerships@lamenee.com.';if(ok)apf.reset()})});
'''

page("lamenee-services", "Services | LAMENEE", "A full content team or just the piece you need: street interviews, UGC skits, cinematic videos, podcasts, drone and more.", SV_BODY, SV_CSS, SV_JS)
page("lamenee-talent", "Talent | LAMENEE", "Creators, comedians, models, hosts and the crew behind the camera, matched to your brand.", TL_BODY, TL_CSS, TL_JS)
page("lamenee-work", "Work | LAMENEE", "Every format, made and managed in one place. Trusted by Novig.", WK_BODY, WK_CSS, WK_JS)
page("lamenee-about", "About | LAMENEE", "A full service social media marketing, creative production and talent agency. One point of contact for everything creative.", AB_BODY, AB_CSS, AB_JS)
page("lamenee-careers", "Careers | LAMENEE", "Join LAMENEE: street interviewers, cinematic photographers, short form and long form video editors.", CR_BODY, CR_CSS, CR_JS)
page("lamenee-contact", "Packages and Contact | LAMENEE", "LAMENEE packages, from 60+ to 180+ short form videos a month, and custom packages. Tell us what your brand needs.", CT_BODY, CT_CSS, CT_JS)
