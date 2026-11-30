# LAMENEE: the full 7-page site (Premium). Run this (it runs make.py first for the Home page):
#   python3 clients/lamenee/make_pages.py
# Writes static/preview/lamenee.html (Home, re-navved) plus lamenee-services, -talent, -studio, -work, -about, -contact.
# Every page shares the Home page's CSS and type, a new nav with a phone menu, and a full footer.
# Copy comes from Brandon's own "About LAMENEE" text; no invented stats, clients or testimonials (Novig is real, with permission).
import pathlib, re, runpy

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / "static/preview"
runpy.run_path(str(HERE / "make.py"))
home = (OUT / "lamenee.html").read_text()

PAGES = [("lamenee", "Home"), ("lamenee-services", "Services"), ("lamenee-talent", "Talent"), ("lamenee-studio", "Studio"),
         ("lamenee-work", "Work"), ("lamenee-about", "About"), ("lamenee-contact", "Contact")]
WORDMARK = '<img src="/preview/lamenee-img/wordmark.svg" alt="LAMENEE" width="556" height="78">'
CONTACT = "/preview/lamenee-contact"

ICONS = {
    "mic": '<path d="M9 3h6v9a3 3 0 0 1-6 0z"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    "smile": '<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
    "pod": '<rect x="8" y="3" width="8" height="12" rx="4"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/>',
    "drone": '<circle cx="5" cy="6" r="2.5"/><circle cx="19" cy="6" r="2.5"/><path d="M7 7l3 3h4l3-3M10 10v4h4v-4"/>',
    "person": '<circle cx="12" cy="7" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
    "people": '<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2 20c.8-3.5 3-5 6-5s5.2 1.5 6 5M14 15c3 0 5.2 1.5 6 5"/>',
    "film": '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
    "camera": '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    "live": '<circle cx="12" cy="12" r="3"/><path d="M6.3 6.3a8 8 0 0 0 0 11.4M17.7 6.3a8 8 0 0 1 0 11.4"/>',
    "photo": '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 15l5-5 5 5 3-3 5 5"/>',
    "bts": '<path d="M4 9h16v10H4zM4 9l2-4h12l2 4M9 5l-1 4M15 5l-1 4"/>',
    "ads": '<path d="M3 11v2l13 5V6zM16 9c2 1 2 5 0 6M7 13l1 6h3l-1-5"/>',
    "cut": '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',
    "pen": '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    "eye": '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    "chart": '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    "spark": '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    "wave": '<path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 11v2"/>',
}
def icon(k): return f'<svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[k]}</svg>'

FORMATS = [
    ("Street interviews", "Real people, real answers, on camera.", "We take a mic to the street and ask the questions your customers are already asking. Real answers, filmed and cut for every platform.", "mic"),
    ("Comedy sketches", "Scripted bits that people share.", "Short, scripted bits written around your brand and performed by comedians, made to be watched to the end and shared.", "smile"),
    ("Podcasts", "Recorded in our own studio.", "Recorded in our own studio with professional cameras and sound, then cut into clips for every platform.", "pod"),
    ("Drone footage", "Big aerial shots of your brand.", "Aerial shots of your location, events and products that make your brand look bigger than life.", "drone"),
    ("Model campaigns", "Faces that fit your look.", "Models cast to fit your look, styled and shot for campaigns, launches and product pages.", "person"),
    ("Creator collabs", "Influencers who speak to your audience.", "Content creators and influencers who already speak to your audience, matched to your brand.", "people"),
    ("Brand films", "Cinematic stories about you.", "Cinematic short films about who you are, what you make and why it matters.", "film"),
    ("Product shoots", "Photos that make it look premium.", "Photos and video that make your product look as good in a feed as it does in person.", "camera"),
    ("TikTok LIVE", "Hosts who sell in real time.", "Hosts who go live for your brand, answer questions in real time and sell while they do it.", "live"),
    ("Photography", "Lifestyle and event photos.", "Lifestyle, event and team photography for your feeds, your site and the press.", "photo"),
    ("Behind the scenes", "The making-of people love.", "The making-of content people love: how it is made, who makes it and the day it happened.", "bts"),
    ("Ads", "Paid creative built to convert.", "Paid social creative built from your best ideas and shaped for each platform.", "ads"),
]
COLORS = [("#0b0b0b", "#f6efe8"), ("#f6efe8", "#0b0b0b"), ("#b4233c", "#f6efe8"), ("#ffffff", "#0b0b0b"), ("#2b2622", "#efe5da"), ("#e8ddd1", "#0b0b0b")]
TALENT = [
    ("Influencers", "on", "people", "Voices your audience already follows."),
    ("Comedians", "on", "smile", "Sketches and commercials people actually watch."),
    ("Models", "on", "person", "Faces cast to fit your look."),
    ("Actors", "on", "person", "On-camera talent for scripted spots."),
    ("Street interviewers", "on", "mic", "Hosts who get real answers from real people."),
    ("TikTok LIVE hosts", "on", "live", "Live selling and Q&A, in real time."),
    ("Photographers", "be", "camera", "Lifestyle, product and event photography."),
    ("Videographers", "be", "film", "Shoots of every size, from phones to cinema cameras."),
    ("Drone operators", "be", "drone", "Aerial footage that makes your brand look bigger."),
    ("Video editors", "be", "cut", "Every piece cut for the platform it is going to."),
    ("Scriptwriters", "be", "pen", "Ideas turned into shoots that are ready to film."),
    ("Content creators", "mg", "spark", "Everyday content made for your feed."),
    ("Creative directors", "mg", "eye", "One vision across everything you post."),
    ("Social media managers", "mg", "chart", "Posting, community and performance, handled."),
]
CAT = {"on": "On camera", "be": "Behind the camera", "mg": "Running it"}
DEPTS = [("Strategy", "What to post, where and why"), ("Brainstorm", "Ideas built around your brand"), ("Scripting", "Shoots ready to film"),
         ("Talent", "The right faces for each idea"), ("Filming", "Photo, video, drone and podcast"), ("Editing", "Cut for every platform"),
         ("Publishing", "Posted and managed on your accounts"), ("Analytics", "What works, fed into the next round")]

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
rows = "".join(f'<li class="sr" data-bg="{COLORS[k % 6][0]}" data-fg="{COLORS[k % 6][1]}"><button type="button" class="sr-b" aria-expanded="false"><span class="n">{k + 1:02d}</span><span class="t">{n}</span><span class="d">{s}</span><span class="pl" aria-hidden="true"></span></button><div class="sr-x"><p>{l}</p></div></li>'
               for k, (n, s, l, _) in enumerate(FORMATS))
SV_BODY = f'''<section class="pgh sv-hero"><div class="wrap">
  <p class="k">Services</p>
  <h1 class="split ph-t">Everything <em>social.</em></h1>
  <p class="lede">Strategy, talent, filming, editing, publishing and analytics. Hand us the whole department, or just the piece you need.</p>
  <a class="btn" href="#handover">See how it works</a>
</div>
<div class="sv-marq" id="svm" aria-hidden="true"><div class="mrow"><div class="tr">{w1}</div><div class="tr">{w1}</div></div><div class="mrow r"><div class="tr">{w2}</div><div class="tr">{w2}</div></div></div>
</section>
<section class="sec ho" id="handover"><div class="wrap ho-g">
  <div class="ho-l">
    <p class="k rv">How much do you hand over?</p>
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
<div class="sprev" id="sprev" aria-hidden="true"><div class="spc"><span class="spn"></span><span class="spr">REC</span><span class="spt"></span><span class="spbar"><i></i></span></div></div>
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
.sr-x>p{overflow:hidden;margin:0!important;padding-left:80px;max-width:760px;color:var(--mut)}
.sr.open .sr-x{grid-template-rows:1fr}.sr.open .sr-x>p{padding-bottom:28px}
.sprev{position:fixed;left:0;top:0;z-index:30;pointer-events:none;width:190px;aspect-ratio:9/16;opacity:0;transform:translate(40px,-50%) scale(.6) rotate(-8deg);transition:opacity .3s,transform .5s cubic-bezier(.2,.8,.2,1)}
.sprev.on{opacity:1;transform:translate(40px,-50%) scale(1) rotate(var(--rot,-4deg))}
.spc{position:absolute;inset:0;border-radius:20px;background:var(--bg,#0b0b0b);color:var(--fg,#f6efe8);box-shadow:0 30px 60px -20px rgba(0,0,0,.55);overflow:hidden;transition:background .3s,color .3s}
.spc::before{content:"";position:absolute;inset:0;background:radial-gradient(120% 70% at 30% 20%,rgba(255,255,255,.22),transparent 60%),repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 1px,transparent 1px 3px)}
.spn{position:absolute;left:14px;top:14px;font:500 10px var(--sans);letter-spacing:.2em}
.spt{position:absolute;left:14px;right:14px;top:42%;font:300 1.7rem/1.05 var(--serif);font-style:italic}
.spr{position:absolute;right:14px;top:12px;font:500 9px var(--sans);letter-spacing:.2em;display:flex;align-items:center;gap:6px}
.spr::before{content:"";width:6px;height:6px;border-radius:50%;background:#ff3b30;box-shadow:0 0 8px #ff3b30;animation:blink 1.2s infinite}
.spbar{position:absolute;left:14px;right:14px;bottom:16px;height:2px;background:currentColor;opacity:.35}
.spbar i{display:block;height:100%;width:30%;background:currentColor;animation:pl 4s linear infinite}
@media (max-width:860px){.ho-g{grid-template-columns:1fr}.dp.on{transform:none}}
@media (max-width:760px){.sr-b{grid-template-columns:36px minmax(0,1fr) 36px}.sr-b .d{display:none}.sr-x>p{padding-left:56px}}
'''
SV_JS = r'''
  var ho=$('#ho'),dps=$$('.dp'),hoN=$('#hoN'),hoName=$('#hoName'),hoText=$('#hoText'),hoBtn=$('#hoBtn');
  function hset(){var v=+ho.value;ho.style.setProperty('--f',((v-1)/7*100)+'%');hoN.textContent=v;
    dps.forEach(function(d,i){d.classList.toggle('on',i<v);d.style.setProperty('--d',Math.abs(i-v))});
    hoName.textContent=v===8?'Full takeover':v===1?'Just one piece':'Your custom crew';
    hoText.textContent=v===8?'Your entire social media department, run by LAMENEE from strategy to analytics. You focus on running your business.':v===1?'Pick the one thing you need and we handle it start to finish. Add more whenever you want.':'We run '+v+' of the 8 steps and you keep the rest. Change the mix anytime: we fit around you.';
    hoBtn.textContent=v===8?'Start with a full takeover':'Start with your crew'}
  ho.addEventListener('input',hset);hset();
  var sp=$('#sprev'),spc=$('.spc',sp),px=0,py=0,cx=0,cy=0;
  $$('.sr').forEach(function(r,i){var b=$('.sr-b',r);
    b.addEventListener('click',function(){var o=!r.classList.contains('open');r.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o))});
    if(fine&&!reduce){r.addEventListener('pointerenter',function(){spc.style.setProperty('--bg',r.dataset.bg);spc.style.setProperty('--fg',r.dataset.fg);
        $('.spn',sp).textContent=$('.n',r).textContent;$('.spt',sp).textContent=$('.t',r).textContent;sp.style.setProperty('--rot',(i%2?4:-4)+'deg');sp.classList.add('on')});
      r.addEventListener('pointerleave',function(){sp.classList.remove('on')})}});
  if(fine&&!reduce){addEventListener('pointermove',function(e){px=e.clientX;py=e.clientY},{passive:true});cx=px;cy=py;
    (function lp(){requestAnimationFrame(lp);cx+=(px-cx)*.16;cy+=(py-cy)*.16;sp.style.left=cx+'px';sp.style.top=cy+'px'})()}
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
<section class="sec ro" id="roster"><div class="wrap">
  <p class="k rv">The roster</p><h2 class="rv">Who's on <em>the team.</em></h2>
  <div class="filters rv" role="group" aria-label="Filter talent"><button type="button" data-f="all" aria-pressed="true">All</button><button type="button" data-f="on" aria-pressed="false">On camera</button><button type="button" data-f="be" aria-pressed="false">Behind the camera</button><button type="button" data-f="mg" aria-pressed="false">Running it</button></div>
  <div class="rgrid" id="rgrid">{cards}</div>
</div></section>
''' + cta("One point of contact", "Your whole crew, <em>one call away.</em>")
TL_CSS = r'''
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

# ================================================================ STUDIO
def meter():
    return '<div class="meter" aria-hidden="true">' + "".join(f'<i class="{"r" if k < 2 else "y" if k < 5 else ""}"></i>' for k in range(14)) + '</div>'
faders = "".join(f'<div class="fd"><span class="lbl">{n}</span><div class="row2"><div class="fslot"><input type="range" min="0" max="100" value="{v}" aria-label="{n} level"></div>{meter()}</div><span class="val">{v}</span></div>'
                 for n, v in [("Host", 80), ("Guest", 64), ("Music", 38), ("Room", 22)])
MK = [("Video podcasts", "Multi-camera shows, lit and mic'd like a broadcast.", "film"), ("Audio podcasts", "Clean, professional sound for every episode.", "pod"),
      ("Interviews", "Founders, guests and experts, filmed in a set built for talking.", "mic"), ("Clips for social", "Every recording cut into vertical clips for every platform.", "cut")]
mks = "".join(f'<article class="mk rv">{icon(ic)}<div><h3>{t}</h3><p>{d}</p></div></article>' for t, d, ic in MK)
CLIPS = ["Best moment", "Hot take", "Guest story", "The big laugh", "Quick tip", "Behind the mic"]
segs = "".join('<i class="seg"></i>' for _ in CLIPS)
slots = "".join('<i class="slot"></i>' for _ in CLIPS)
clips = "".join(f'<div class="clip" style="--bg:{COLORS[k % 6][0]};--fg:{COLORS[k % 6][1]}"><b>CLIP {k + 1:02d}</b><span>{c}</span></div>' for k, c in enumerate(CLIPS))
ST_BODY = f'''<section class="pgh st-hero dark"><div class="wrap st-g">
  <div>
    <p class="k">The studio</p>
    <h1 class="split ph-t">The studio is <em>ours.</em></h1>
    <p class="lede">A professional podcast and production studio, in house. Cameras, lights and sound, ready when you are. Try the board.</p>
    <button type="button" class="onair-btn" id="onair" aria-pressed="false"><i></i><span>Go on air</span></button>
  </div>
  <div class="console">
    <div class="scope"><canvas id="scope" aria-hidden="true"></canvas><span class="sign">ON AIR</span><span class="tc2" id="tc2">00:00:00:00</span></div>
    <div class="faders">{faders}</div>
  </div>
</div></section>
<section class="sec mkk"><div class="wrap">
  <p class="k rv">Made in the studio</p><h2 class="rv">Press record, <em>we do the rest.</em></h2>
  <div class="mkg">{mks}</div>
</div></section>
<section class="cut" id="cut"><div class="cut-pin"><div class="wrap">
  <p class="k">One session</p><h2>One recording. <em>A month of posts.</em></h2>
  <div class="cut-stage" id="cutStage"><div class="ep" id="ep"><span class="epl">Full episode</span>{segs}</div><div class="slots" id="slots">{slots}</div>{clips}</div>
</div></div></section>
''' + cta("The studio is ours", "Book a session. <em>Leave with a month of content.</em>")
ST_CSS = r'''
.st-hero{padding-bottom:110px}
.st-g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:clamp(30px,5vw,80px);align-items:center}
.onair-btn{margin-top:30px;display:inline-flex;align-items:center;gap:12px;padding:14px 22px;border-radius:999px;border:1px solid rgba(246,239,232,.3);background:transparent;color:var(--cream);
  font:500 12px var(--sans);letter-spacing:.22em;text-transform:uppercase;cursor:pointer;transition:background .3s,border-color .3s,box-shadow .4s}
.onair-btn i{width:10px;height:10px;border-radius:50%;background:#5a3a3a;transition:background .3s,box-shadow .3s}
.live .onair-btn{background:#b4233c;border-color:#b4233c;box-shadow:0 0 40px -6px rgba(255,59,48,.7)}
.live .onair-btn i{background:#ff3b30;box-shadow:0 0 12px #ff3b30;animation:blink 1.2s infinite}
.console{position:relative;border-radius:28px;background:linear-gradient(180deg,#1c1916,#121110);border:1px solid rgba(246,239,232,.12);padding:22px;
  box-shadow:0 50px 100px -40px rgba(0,0,0,.8),inset 0 1px 0 rgba(255,255,255,.06)}
.scope{position:relative;height:170px;border-radius:16px;background:#0b0a09;overflow:hidden;border:1px solid rgba(246,239,232,.08)}
.scope canvas{position:absolute;inset:0;width:100%;height:100%}
.sign{position:absolute;left:14px;top:12px;font:500 10px var(--sans);letter-spacing:.26em;color:rgba(246,239,232,.35);padding:5px 8px;border:1px solid rgba(246,239,232,.2);border-radius:6px;transition:color .3s,border-color .3s,box-shadow .3s,background .3s}
.live .sign{color:#fff;background:#b4233c;border-color:#ff6b7f;box-shadow:0 0 24px rgba(255,59,48,.6)}
.tc2{position:absolute;right:14px;top:12px;font:500 11px "Courier New",monospace;color:rgba(246,239,232,.6)}
.faders{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:18px}
.fd{display:grid;justify-items:center;gap:10px;padding:14px 0 12px;border-radius:16px;background:rgba(246,239,232,.03);border:1px solid rgba(246,239,232,.06)}
.fd .lbl{font:500 10px var(--sans);letter-spacing:.2em;text-transform:uppercase;color:rgba(246,239,232,.55)}
.fd .row2{display:flex;gap:10px;align-items:center;height:170px}
.fslot{position:relative;width:34px;height:170px}
.fslot::before{content:"";position:absolute;left:50%;top:8px;bottom:8px;width:4px;margin-left:-2px;border-radius:4px;background:#050505;box-shadow:inset 0 1px 2px rgba(0,0,0,.8)}
.fslot input{position:absolute;left:50%;top:50%;width:170px;height:34px;margin:0;transform:translate(-50%,-50%) rotate(-90deg);-webkit-appearance:none;appearance:none;background:transparent;cursor:ns-resize;touch-action:none}
.fslot input::-webkit-slider-runnable-track{height:34px;background:transparent}
.fslot input::-moz-range-track{height:34px;background:transparent}
.fslot input::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:34px;border-radius:6px;background:linear-gradient(90deg,#d9d2c8,#f6efe8 45%,#bdb5aa);box-shadow:0 6px 14px rgba(0,0,0,.6),inset -2px 0 0 #8f8172}
.fslot input::-moz-range-thumb{width:22px;height:34px;border-radius:6px;border:0;background:linear-gradient(90deg,#d9d2c8,#f6efe8 45%,#bdb5aa)}
.meter{display:grid;gap:3px;width:8px;height:150px;grid-template-rows:repeat(14,1fr)}
.meter i{border-radius:2px;background:rgba(246,239,232,.08)}
.meter i.l{background:#8fbf8a}.meter i.l.y{background:#e6c35c}.meter i.l.r{background:#ff4d5e}
.fd .val{font:500 11px "Courier New",monospace;color:rgba(246,239,232,.6)}
.mkg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:46px}
.mk{border:1px solid var(--line);border-radius:22px;padding:26px;min-height:240px;display:grid;align-content:space-between;gap:20px;transition:box-shadow .45s,background .45s,color .45s,opacity 1s,transform 1s cubic-bezier(.2,.8,.2,1)}
.mk svg{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}
.mk h3{font:400 1.75rem/1.05 var(--serif);margin:0}.mk p{color:var(--mut);margin:10px 0 0!important;font-size:1.02em!important}
@media (hover:hover){.mk:hover{background:var(--ink);color:var(--cream)}.mk:hover p{color:rgba(246,239,232,.65)}.mk:hover svg{color:var(--rose2)}}
.cut{height:260svh;position:relative;background:var(--cream2)}
.cut-pin{position:sticky;top:0;height:100svh;display:grid;align-content:center;padding-top:60px;box-sizing:border-box;overflow:hidden}
.cut h2{margin-top:10px}
.cut-stage{position:relative;margin-top:clamp(20px,4vh,40px)}
.ep{position:relative;display:flex;gap:4px;height:64px;border-radius:14px;padding:6px;background:var(--cream);border:1px solid var(--line)}
.ep .seg{flex:1;border-radius:9px;background:repeating-linear-gradient(90deg,rgba(11,11,11,.2) 0 2px,transparent 2px 6px);opacity:.6}
.epl{position:absolute;left:14px;top:-22px;font:500 10px var(--sans);letter-spacing:.2em;text-transform:uppercase;color:var(--mut)}
.slots{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;margin:clamp(24px,5vh,44px) auto 0;width:min(100%,calc((100svh - 330px) * 9 / 16 * 6 + 60px))}
.slot{aspect-ratio:9/16;border-radius:16px;border:1px dashed rgba(11,11,11,.18)}
.clip{position:absolute;left:0;top:0;border-radius:12px;background:var(--bg);color:var(--fg);overflow:hidden;box-shadow:0 20px 40px -20px rgba(0,0,0,.5);will-change:transform}
.clip::before{content:"";position:absolute;inset:0;background:radial-gradient(120% 70% at 30% 20%,rgba(255,255,255,.18),transparent 60%)}
.clip b{position:absolute;left:10px;top:10px;font:500 9px var(--sans);letter-spacing:.2em;opacity:var(--o,0)}
.clip span{position:absolute;left:10px;right:10px;bottom:12px;font:300 clamp(.9rem,1.4vw,1.2rem)/1.1 var(--serif);font-style:italic;opacity:var(--o,0)}
@media (max-width:860px){.st-g{grid-template-columns:1fr}.mkg{grid-template-columns:repeat(2,minmax(0,1fr))}.fd .row2,.fslot{height:130px}.fslot input{width:130px}.meter{height:118px}
  .slots{grid-template-columns:repeat(3,minmax(0,1fr));width:min(100%,calc((100svh - 380px) * 9 / 16 * 3 / 2 + 30px))}}
@media (max-width:520px){.mkg{grid-template-columns:1fr}.faders{gap:6px}.console{padding:14px}}
'''
ST_JS = r'''
  var cv=$('#scope'),g=cv.getContext('2d'),fds=$$('.fslot input'),mts=$$('.meter'),live=false,t0=performance.now(),tc=$('#tc2'),recStart=0,dpr=Math.min(devicePixelRatio||1,2);
  function cs(){var r=cv.getBoundingClientRect();cv.width=Math.max(1,r.width*dpr);cv.height=Math.max(1,r.height*dpr)}cs();addEventListener('resize',cs);
  $('#onair').addEventListener('click',function(){live=!live;document.documentElement.classList.toggle('live',live);this.setAttribute('aria-pressed',String(live));
    $('span',this).textContent=live?'On air':'Go on air';if(live)recStart=performance.now()});
  fds.forEach(function(f){f.addEventListener('input',function(){f.closest('.fd').querySelector('.val').textContent=f.value})});
  var svis=true,fc=0;new IntersectionObserver(function(es){svis=es[0].isIntersecting}).observe(cv);
  function draw(now){requestAnimationFrame(draw);if(!svis)return;var t=reduce?1:(now-t0)/1000,W=cv.width,H=cv.height,v=fds.map(function(f){return f.value/100});
    g.clearRect(0,0,W,H);g.strokeStyle='rgba(246,239,232,.06)';g.lineWidth=1;
    for(var gx=0;gx<W;gx+=W/12){g.beginPath();g.moveTo(gx,0);g.lineTo(gx,H);g.stroke()}g.beginPath();g.moveTo(0,H/2);g.lineTo(W,H/2);g.stroke();
    var amp=(live?1:.5)*H*.36,col=live?'255,96,116':'246,239,232';
    [[0,1,2],[1,.5,1],[2,.25,1]].forEach(function(L){g.beginPath();for(var x=0;x<=W;x+=3*dpr){var u=x/W*Math.PI*2,lag=L[0]*.35,
      y=H/2+amp*(v[0]*Math.sin(u*3+t*4.1-lag)*.5*Math.sin(t*1.7+u)+v[1]*Math.sin(u*5-t*3.3-lag)*.35*Math.cos(t*.9)+v[2]*Math.sin(u*1.5+t*1.2-lag)*.4+v[3]*Math.sin(u*23+t*9)*.12)*Math.sin(Math.PI*x/W)*(1-L[0]*.2);
      if(x===0)g.moveTo(x,y);else g.lineTo(x,y)}g.strokeStyle='rgba('+col+','+L[1]+')';g.lineWidth=L[2]*dpr;g.stroke()});
    if((fc++)%3===0)mts.forEach(function(m,i){var lv=Math.round(v[i]*(live?1:.62)*14*(.72+.28*Math.abs(Math.sin(t*(5+i)+i)))),s=m.children;for(var k=0;k<s.length;k++)s[k].classList.toggle('l',(s.length-1-k)<lv)});
    if(live){var ms=now-recStart,sec=Math.floor(ms/1000),fr=Math.floor(ms/1000*30)%30,pad=function(x){return String(x).padStart(2,'0')};
      tc.textContent=pad(Math.floor(sec/3600))+':'+pad(Math.floor(sec/60)%60)+':'+pad(sec%60)+':'+pad(fr)}}
  requestAnimationFrame(draw);
  var cut=$('#cut'),stage=$('#cutStage'),sg=$$('.seg'),sl=$$('.slot'),cl=$$('.clip'),A=[],B=[];
  function cm(){var o=stage.getBoundingClientRect();A=sg.map(function(e){var r=e.getBoundingClientRect();return [r.left-o.left,r.top-o.top,r.width,r.height]});
    B=sl.map(function(e){var r=e.getBoundingClientRect();return [r.left-o.left,r.top-o.top,r.width,r.height]});
    cl.forEach(function(c,i){if(B[i]){c.style.width=B[i][2]+'px';c.style.height=B[i][3]+'px'}})}
  function ease(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
  function cp(){if(!A.length)cm();var r=cut.getBoundingClientRect(),p=reduce?1:Math.max(0,Math.min(1,-r.top/Math.max(1,r.height-innerHeight)));
    cl.forEach(function(c,i){var t=ease(Math.max(0,Math.min(1,(p-.08-i*.07)/.4))),a=A[i],b=B[i];if(!a||!b)return;
      var x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t-Math.sin(Math.PI*t)*80,w=a[2]+(b[2]-a[2])*t,h=a[3]+(b[3]-a[3])*t;
      c.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) rotate('+(Math.sin(Math.PI*t)*(i%2?6:-6)).toFixed(2)+'deg) scale('+(w/b[2]).toFixed(4)+','+(h/b[3]).toFixed(4)+')';c.style.setProperty('--o',Math.max(0,t*1.6-.6).toFixed(2))})}
  addEventListener('resize',function(){cm();cp()});var cq=false;addEventListener('scroll',function(){if(!cq){cq=true;requestAnimationFrame(function(){cq=false;cp()})}},{passive:true});addEventListener('load',function(){cm();cp()});
  (document.fonts?document.fonts.ready:Promise.resolve()).then(function(){cm();cp()});cm();cp();
'''

# ================================================================ WORK
FS = [(FORMATS[i], tag) for i, tag in [(0, "On the street"), (1, "Comedy"), (2, "Our studio"), (3, "Aerial"), (4, "Campaign"), (6, "Film"), (8, "Live now"), (10, "Production")]]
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
  <div class="fs-track" id="fsTrack"><div class="fs-intro"><h2>Every format, <em>made here.</em></h2><p>Street interviews to brand films, made by one team and run on your accounts.</p></div>{frames}</div>
  <div class="fs-bar wrap"><span><i id="fsBar"></i></span></div>
</div></section>
<section class="sec nv"><div class="wrap">
  <p class="k rv">Trusted by</p><p class="nv-logo rv">Novig</p><p class="s rv">Proud to create with Novig. Your brand could be next.</p>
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
.fr{flex:none;will-change:transform}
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
<section class="sec vs"><div class="wrap">
  <p class="k rv">Our vision</p>
  <p class="lit vis">To become the go-to creative partner for businesses of all sizes, providing everything they need to create, entertain, market and grow.</p>
</div></section>
<section class="lines" id="lines" aria-label="From concept to execution, from production to distribution, from attention to results">
  <p class="ln" data-d="-1">From concept to <em>execution.</em></p><p class="ln" data-d="1">From production to <em>distribution.</em></p><p class="ln" data-d="-1">From attention to <em>results.</em></p>
</section>
''' + cta("You run your business", "We handle <em>your social media.</em>")
AB_CSS = r'''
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

# ================================================================ CONTACT
chips = "".join(f'<label class="fc"><input type="checkbox" name="fmt" value="{f[0]}"><span>{f[0]}</span></label>' for f in FORMATS)
whens = "".join(f'<label class="opt2"><input type="radio" name="when" value="{w}"><span class="ot">{w}</span></label>' for w in ["As soon as possible", "This month", "Next month", "Just exploring"])
CT_BODY = f'''<section class="pgh ct"><div class="wrap ct-g">
  <div class="ct-l">
    <p class="k">Contact</p>
    <h1 class="split ph-t">Let's <em>talk.</em></h1>
    <p class="lede">Tell us what your brand needs. It takes about a minute.</p>
    <aside class="brief" aria-live="polite"><p class="k">Your brief</p><dl><div><dt>Need</dt><dd data-b="need">Not chosen yet</dd></div><div><dt>Formats</dt><dd data-b="fmt">Not chosen yet</dd></div><div><dt>Start</dt><dd data-b="when">Not chosen yet</dd></div></dl></aside>
  </div>
  <form class="wiz" id="wiz" novalidate>
    <div class="wz-head"><p class="wz-n" id="wzn">Step 1 of 4</p><div class="wz-bar"><i id="wzbar"></i></div></div>
    <fieldset class="wz" data-s="0"><legend>What do you need?</legend><div class="opts2">
      <label class="opt2"><input type="radio" name="need" value="Full takeover"><span class="ot">Full takeover</span><span class="od">Your whole social media department, run by LAMENEE.</span></label>
      <label class="opt2"><input type="radio" name="need" value="À la carte"><span class="ot">À la carte</span><span class="od">Just the pieces you need, from one editor to a full shoot.</span></label></div></fieldset>
    <fieldset class="wz" data-s="1"><legend>Which formats interest you?</legend><p class="hint">Pick as many as you like.</p><div class="fchips">{chips}</div></fieldset>
    <fieldset class="wz" data-s="2"><legend>When do you want to start?</legend><div class="opts2">{whens}</div></fieldset>
    <fieldset class="wz" data-s="3"><legend>Your details</legend><div class="fgrid">
      <label>Name<input name="name" required autocomplete="name"></label><label>Company<input name="company" autocomplete="organization"></label>
      <label class="full">Email<input type="email" name="email" required autocomplete="email"></label>
      <label class="full">Anything else?<textarea name="msg" rows="4"></textarea></label></div></fieldset>
    <div class="wz-nav"><button type="button" class="btn ghost" id="wzb">Back</button><button type="button" class="btn" id="wzf">Next</button></div>
    <div class="wz-done" id="wzdone" hidden><p class="dn-t">Thank you.</p><p>Your brief is ready. This is a preview, so nothing was sent yet: the form gets connected to LAMENEE's inbox when the site goes live.</p></div>
  </form>
</div></section>
'''
CT_CSS = r'''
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
  function ok(){if(cur===0)return !!val('need');if(cur===1)return val('need')==='Full takeover'||fmts().length>0;if(cur===2)return !!val('when');
    var e=wiz.elements;return !!(e.name.value.trim()&&e.email.value.trim()&&e.email.checkValidity())}
  function sum(){var n=val('need'),f=fmts(),w=val('when');
    bs.need.textContent=n||'Not chosen yet';bs.need.classList.toggle('set',!!n);
    bs.fmt.textContent=f.length?f.join(', '):(n==='Full takeover'?'All of them':'Not chosen yet');bs.fmt.classList.toggle('set',!!f.length||n==='Full takeover');
    bs.when.textContent=w||'Not chosen yet';bs.when.classList.toggle('set',!!w);
    $$('.opt2',wiz).forEach(function(l){l.classList.toggle('sel',$('input',l).checked)});fw.disabled=!ok()}
  function go(i,back){steps.forEach(function(s){s.classList.remove('on','back')});cur=i;if(back)steps[cur].classList.add('back');steps[cur].classList.add('on');
    bar.style.width=((cur+1)/steps.length*100)+'%';wn.textContent='Step '+(cur+1)+' of '+steps.length;bk.style.visibility=cur?'visible':'hidden';
    fw.textContent=cur===steps.length-1?'Send brief':'Next';
    if(cur===1)$('.hint',wiz).textContent=val('need')==='Full takeover'?'A full takeover covers all of them. Pick any you want to start with, or skip.':'Pick as many as you like.';
    sum();var f=$('input[type="text"],input:not([type]),input[type="email"]',steps[cur]);if(f&&fine)setTimeout(function(){f.focus({preventScroll:true})},300)}
  wiz.addEventListener('input',sum);wiz.addEventListener('change',function(e){sum();if(e.target.type==='radio'&&(cur===0||cur===2))setTimeout(function(){if(ok())go(cur+1)},420)});
  fw.addEventListener('click',function(){if(!ok())return;if(cur<steps.length-1){go(cur+1);return}
    steps.forEach(function(s){s.classList.remove('on')});$('.wz-nav',wiz).hidden=true;$('.wz-head',wiz).hidden=true;$('#wzdone').hidden=false});
  bk.addEventListener('click',function(){if(cur>0)go(cur-1,true)});
  wiz.addEventListener('submit',function(e){e.preventDefault();fw.click()});
  go(0);
'''

page("lamenee-services", "Services | LAMENEE", "Full social media takeovers or just the piece you need: street interviews, comedy, podcasts, drone, campaigns, creators and more.", SV_BODY, SV_CSS, SV_JS)
page("lamenee-talent", "Talent | LAMENEE", "Creators, comedians, models, hosts and the crew behind the camera, matched to your brand.", TL_BODY, TL_CSS, TL_JS)
page("lamenee-studio", "Studio | LAMENEE", "LAMENEE's own podcast and production studio. One session, a month of posts.", ST_BODY, ST_CSS, ST_JS)
page("lamenee-work", "Work | LAMENEE", "Every format, made and managed in one place. Trusted by Novig.", WK_BODY, WK_CSS, WK_JS)
page("lamenee-about", "About | LAMENEE", "A full service social media marketing, creative production and talent agency. One point of contact for everything creative.", AB_BODY, AB_CSS, AB_JS)
page("lamenee-contact", "Contact | LAMENEE", "Tell LAMENEE what your brand needs.", CT_BODY, CT_CSS, CT_JS)
