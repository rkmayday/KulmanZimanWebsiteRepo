"""Writes the Joule demo's inner pages (Shop, Our story, Contact) into src/samples/, with one shared menu bar and footer.
The home page (src/samples/joule.html) is written by hand. Run: python3 clients/joule/make-pages.py, then build.py."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
F = [("Dragon Fruit", "dragon-fruit", "#ff2e8a", "sweet", "Pink pitaya and wild strawberry. Juicy, a little tart, gone too fast."),
     ("Blood Orange", "blood-orange", "#ff4a1f", "zesty", "Blood orange with a pinch of chili. Sweet first, then a warm kick."),
     ("Pineapple Ginger", "pineapple-ginger", "#ffae12", "zesty", "Ripe pineapple and fresh ginger root. Tropical, with a bite."),
     ("Yuzu Basil", "yuzu-basil", "#b6ec1f", "zesty", "Japanese yuzu and garden basil. Zesty, green and wide awake."),
     ("Honeydew Mint", "honeydew-mint", "#2fe3a8", "cool", "Cool honeydew melon and spearmint. A cold breeze in a can."),
     ("Blueberry Lavender", "blueberry-lavender", "#6b6dff", "cool sweet", "Wild blueberry with a touch of lavender. Smooth, deep, a little floral.")]

LOGO = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="36" fill="none" stroke="currentColor" stroke-width="9"/><path d="M56 22L35 55h14l-5 23 22-34H52z"/></svg>'
BAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>'
PAGES = [("joule", "Flavors"), ("joule-shop", "Shop"), ("joule-lab", "Flavor Lab"), ("joule-story", "Our story"), ("joule-club", "Club"), ("joule-contact", "Contact")]
ALL = PAGES + [("joule-legal", "Legal")]   # 7 pages; Legal is in the footer only


def head(title, desc, acc, css):
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="{desc}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#060607">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='24' fill='%23060607'/%3E%3Ccircle cx='50' cy='50' r='30' fill='none' stroke='%23ff2e8a' stroke-width='7'/%3E%3Cpath d='M55 26L37 54h12l-4 20 18-29H51z' fill='%23fff'/%3E%3C/svg%3E">
<title>{title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700;800;900&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{{{{ASSETS}}}}sample2.css">
<link rel="stylesheet" href="{{{{ASSETS}}}}joule.css">
<style>
:root{{--acc:{acc}}}
{css}
</style>
</head>
'''


def nav(cur):
    links = "".join(f'<li><a href="{{{{S:{p}}}}}"{" aria-current=page" if p == cur else ""}>{n}</a></li>' for p, n in PAGES)
    drawer = "".join(f'<a href="{{{{S:{p}}}}}"{" aria-current=page" if p == cur else ""}>{n}</a>' for p, n in PAGES)
    return f'''<header class="nav"><div class="demo-strip"><span><b>Demo</b> · <i class="ds-x">This is a 7-page website, built </i>by Ziman Sites for <b>$994</b></span><a href="{{{{HOME}}}}portfolio">← Back<i class="ds-x"> to Ziman Sites</i></a></div><div class="wrap nav-in">
  <a class="jl-brand" href="{{{{S:joule}}}}" aria-label="Joule home">{LOGO}<span>JOULE</span></a>
  <nav aria-label="Main"><ul class="links">{links}</ul></nav>
  <div class="actions"><button class="jl-cartbtn" data-cart-open aria-label="Open cart">{BAG}<span class="jl-cart-n">0</span></button><a class="btn sm" href="{{{{S:joule-shop}}}}">Shop</a><button class="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span></button></div>
</div></header>
<nav class="drawer" aria-label="Mobile">{drawer}<a class="btn" href="{{{{S:joule-shop}}}}">Shop</a></nav>
'''


FOOT = f'''<footer class="jl-foot"><div class="wrap">
  <div><a class="jl-brand" href="{{{{S:joule}}}}" aria-label="Joule home">{LOGO}<span>JOULE</span></a><p>Sparkling energy in six flavors.<br>120 mg caffeine, 2 g sugar, no crash.</p></div>
  <div><h3>Shop</h3><ul><li><a href="{{{{S:joule-shop}}}}">All flavors</a></li><li><a href="{{{{S:joule-shop}}}}#variety">Variety pack</a></li><li><a href="{{{{S:joule-shop}}}}#mix">Build a mix</a></li><li><a href="{{{{S:joule-lab}}}}">Flavor Lab</a></li></ul></div>
  <div><h3>Joule</h3><ul><li><a href="{{{{S:joule-story}}}}">Our story</a></li><li><a href="{{{{S:joule-club}}}}">Joule Club</a></li><li><a href="{{{{S:joule-contact}}}}">Contact</a></li><li><a href="{{{{S:joule}}}}#faq">FAQ</a></li><li><a href="{{{{S:joule-legal}}}}">Legal</a></li></ul></div>
  <p class="fine"><span>© Joule Drinks · a fictional brand</span><span>Demo website by Ziman Sites</span></p>
</div></footer>
'''
SCRIPTS = '''<script src="{{ASSETS}}sample2.js" defer></script>
<script src="{{ASSETS}}joule-site.js" defer></script>
<script src="{{ASSETS}}smooth.js" defer></script>
'''
STEP = '<span class="jl-step"><button type="button" data-d="-1" aria-label="One fewer">−</button><output>1</output><button type="button" data-d="1" aria-label="One more">+</button></span>'

# ---------------- Shop ----------------
SHOP_CSS = '''
.sh-hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:30px}
.sh-fan{position:relative;height:clamp(300px,48vh,500px)}
.sh-fan img{position:absolute;left:50%;bottom:4%;height:86%;width:auto;filter:drop-shadow(0 40px 40px rgba(0,0,0,.65));transform:translateX(-50%) translateX(var(--x)) rotate(var(--r));transform-origin:50% 90%;animation:shF 6s ease-in-out infinite;animation-delay:var(--dl)}
@keyframes shF{50%{translate:0 -12px}}
.sh-fan::after{content:"";position:absolute;left:10%;right:10%;bottom:0;height:16%;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--acc) 40%,transparent),transparent);filter:blur(10px)}
@media (max-width:820px){.sh-hero{grid-template-columns:1fr}.sh-fan{height:300px}}
.sh-bar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;margin-bottom:26px}
.sh-chips{display:flex;flex-wrap:wrap;gap:8px}
.sh-chips button{padding:10px 16px;border:0;border-radius:99px;cursor:pointer;font:600 14px var(--body);color:var(--fg);background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px var(--line);transition:background .25s,color .25s}
.sh-chips button[aria-pressed=true]{background:#fff;color:#09090b}
.sh-count{color:var(--mut);font-size:.9rem}
.pcs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
@media (max-width:980px){.pcs{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:560px){.pcs{grid-template-columns:minmax(0,1fr)}}
.pc{border-radius:26px;overflow:hidden;background:rgba(255,255,255,.035);box-shadow:inset 0 0 0 1px var(--line);display:grid;transition:opacity .4s,transform .5s cubic-bezier(.2,.8,.2,1),box-shadow .35s}
.pc.hide{display:none}
@media (hover:hover){.pc:hover{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c) 60%,transparent),0 30px 60px -30px color-mix(in srgb,var(--c) 70%,transparent);transform:translateY(-4px)}}
.pc-img{position:relative;--h:clamp(300px,36vw,380px);height:var(--h);overflow:hidden;display:grid;place-items:center;cursor:pointer;
  background:radial-gradient(60% 55% at 50% 72%,color-mix(in srgb,var(--c) 55%,transparent),transparent 72%),radial-gradient(120% 80% at 50% 120%,color-mix(in srgb,var(--c) 30%,#060607),#0a0a0c 70%)}
.pc-img img{grid-area:1/1;height:calc(var(--h) * .84);width:auto;filter:drop-shadow(0 26px 26px rgba(0,0,0,.6));transition:opacity .5s,transform .7s cubic-bezier(.2,.8,.2,1)}
.pc-img .b{opacity:0;transform:rotateY(90deg) scale(.96)}
.pc.flip .pc-img .f{opacity:0;transform:rotateY(-90deg) scale(.96)}
.pc.flip .pc-img .b{opacity:1;transform:none}
@media (hover:hover){.pc-img:hover .f{opacity:0;transform:rotateY(-90deg) scale(.96)}.pc-img:hover .b{opacity:1;transform:none}}
.pc-hint{position:absolute;left:14px;top:14px;padding:6px 11px;border-radius:99px;font:500 10.5px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:#fff;background:rgba(0,0,0,.35);box-shadow:inset 0 0 0 1px rgba(255,255,255,.2)}
.pc-body{display:grid;gap:10px;padding:20px 20px 22px}
.pc-body h3{font:800 1.15rem var(--display);text-transform:uppercase;display:flex;align-items:center;gap:10px}
.pc-body h3::before{content:"";width:10px;height:10px;border-radius:50%;background:var(--c);box-shadow:0 0 12px var(--c)}
.pc-body p{color:var(--mut);font-size:.92rem}
.pc-buy{display:flex;align-items:center;gap:10px;margin-top:6px}
.pc-buy b{font:800 1.2rem var(--display)}
.pc-buy small{color:var(--mut);margin-right:auto}
/* variety pack */
.var{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);align-items:center;gap:30px;margin-top:16px;padding:clamp(24px,4vw,50px);border-radius:30px;overflow:hidden;
  background:linear-gradient(120deg,rgba(255,46,138,.22),rgba(255,174,18,.18) 30%,rgba(182,236,31,.14) 50%,rgba(47,227,168,.16) 70%,rgba(107,109,255,.24)),#0b0b0d;box-shadow:inset 0 0 0 1px var(--line)}
.var-fan{position:relative;height:clamp(240px,30vw,340px)}
.var-fan img{position:absolute;bottom:0;height:92%;width:auto;left:calc(8% + var(--i) * 14%);transform:rotate(calc((var(--i) - 2.5) * 6deg));transform-origin:50% 100%;filter:drop-shadow(0 20px 20px rgba(0,0,0,.55));transition:transform .5s cubic-bezier(.2,.8,.2,1)}
@media (hover:hover){.var:hover .var-fan img{transform:rotate(calc((var(--i) - 2.5) * 9deg)) translateY(calc(-1 * var(--i) * 2px))}}
.var h2{font-size:clamp(1.8rem,3.4vw,2.8rem)}
.var .lede{margin:14px 0 22px}
@media (max-width:820px){.var{grid-template-columns:1fr}.var-fan{order:-1}}
/* build a mix */
.mix{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,4vw,60px);align-items:start}
@media (max-width:860px){.mix{grid-template-columns:1fr}}
.mx-rows{display:grid;gap:8px}
.mx-row{display:flex;align-items:center;gap:14px;padding:12px 14px;border-radius:16px;background:rgba(255,255,255,.035);box-shadow:inset 0 0 0 1px var(--line)}
.mx-row img{height:52px;width:auto}
.mx-row b{flex:1;font:700 .95rem var(--body)}
.mx-box{position:sticky;top:calc(var(--navh) + 24px);padding:24px;border-radius:26px;background:#0d0d10;box-shadow:inset 0 0 0 1px var(--line);display:grid;gap:18px}
.mx-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;padding:16px;border-radius:18px;background:#16120e;box-shadow:inset 0 2px 12px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.06)}
.mx-grid i{aspect-ratio:1/1.7;border-radius:30% / 16%;background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);transition:background .3s,transform .35s cubic-bezier(.3,1.5,.5,1)}
.mx-grid i.on{background:linear-gradient(90deg,rgba(0,0,0,.35),rgba(255,255,255,.3) 35%,rgba(0,0,0,0) 50%,rgba(0,0,0,.4)),var(--c);box-shadow:0 6px 14px -6px var(--c);transform:translateY(-2px)}
.mx-top{display:flex;justify-content:space-between;align-items:baseline}
.mx-top b{font:800 1.6rem var(--display)}
.mx-top span{color:var(--mut)}
.mx-act{display:flex;flex-wrap:wrap;gap:10px}
.mx-act .btn[disabled]{opacity:.4;pointer-events:none}
.perks{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
@media (max-width:760px){.perks{grid-template-columns:1fr}}
.perks div{padding:22px;border-radius:20px;background:rgba(255,255,255,.035);box-shadow:inset 0 0 0 1px var(--line)}
.perks b{display:block;font:800 1rem var(--display);text-transform:uppercase;margin-bottom:6px}
.perks p{color:var(--mut);font-size:.92rem}
'''


def shop():
    fan = "".join(f'<img src="{{{{ASSETS}}}}joule/{F[i][1]}-tilt.webp" alt="" style="--x:{x}%;--r:{r}deg;--dl:{d}s" width="300" height="700">'
                  for i, x, r, d in [(5, -62, -14, .8), (3, 60, 12, 1.6), (0, 0, 0, 0)])
    cards = "".join(f'''
      <article class="pc rv" data-tags="{t}" style="--c:{c}">
        <div class="pc-img" role="button" tabindex="0" aria-label="Turn the {n} can around"><img class="f" src="{{{{ASSETS}}}}joule/{s}-front.webp" alt="A can of Joule {n}" loading="lazy"><img class="b" src="{{{{ASSETS}}}}joule/{s}-back.webp" alt="The back of the {n} can, with its nutrition facts" loading="lazy"><span class="pc-hint">Turn me</span></div>
        <div class="pc-body"><h3>{n}</h3><p>{note}</p>
          <div class="pc-buy" data-qty-box><b>$34</b><small>12 cans</small>{STEP}<button class="btn sm jl-btn" data-add="{i}">Add</button></div></div>
      </article>''' for i, (n, s, c, t, note) in enumerate(F))
    varfan = "".join(f'<img src="{{{{ASSETS}}}}joule/{s}-front.webp" alt="" style="--i:{i}" loading="lazy">' for i, (n, s, c, t, note) in enumerate(F))
    rows = "".join(f'<div class="mx-row" style="--c:{c}"><img src="{{{{ASSETS}}}}joule/{s}-front.webp" alt="" loading="lazy"><b>{n}</b><span class="jl-step"><button type="button" data-f="{i}" data-d="-1" aria-label="One fewer {n}">−</button><output data-f="{i}">0</output><button type="button" data-f="{i}" data-d="1" aria-label="One more {n}">+</button></span></div>' for i, (n, s, c, t, note) in enumerate(F))
    body = f'''<body id="top" class="jl-page">
{nav("joule-shop")}<main>
<section class="wrap jl-hero sh-hero">
  <div><p class="k">Shop</p><h1>Pick your charge.</h1><p class="lede">Six flavors, 12 cans to a pack. Every can: 120 mg caffeine, 2 g sugar, 15 calories. Free shipping on two packs or more.</p>
    <div class="actions" style="margin-top:26px"><a class="btn jl-btn" href="#flavors">Shop flavors</a><a class="btn ghost" href="#mix">Build a mix</a></div></div>
  <div class="sh-fan" aria-hidden="true">{fan}</div>
</section>
<section class="wrap" id="flavors" style="padding-bottom:clamp(60px,8vw,110px);scroll-margin-top:calc(var(--navh) + 20px)">
  <div class="sh-bar"><div class="sh-chips" role="group" aria-label="Filter flavors"><button aria-pressed="true" data-t="all">All</button><button aria-pressed="false" data-t="sweet">Sweet</button><button aria-pressed="false" data-t="zesty">Zesty</button><button aria-pressed="false" data-t="cool">Cool</button></div><span class="sh-count" aria-live="polite">6 flavors</span></div>
  <div class="pcs">{cards}
  </div>
  <div class="var rv" id="variety" style="scroll-margin-top:calc(var(--navh) + 20px)">
    <div><p class="k">Can't choose?</p><h2>The variety 12-pack.</h2><p class="lede">Two of every flavor. The easiest way to find your favorite.</p>
      <div class="pc-buy" data-qty-box><b>$36</b><small>12 cans</small>{STEP}<button class="btn jl-btn" data-add="variety">Add to cart</button></div></div>
    <div class="var-fan" aria-hidden="true">{varfan}</div>
  </div>
</section>
<section class="jl-sec" id="mix" style="border-top:1px solid var(--line);scroll-margin-top:var(--navh)">
  <div class="wrap mix">
    <div><p class="k">Build a mix</p><h2 style="margin-bottom:14px">Your own 12, your way.</h2><p class="lede" style="margin-bottom:26px">Choose any 12 cans. Watch the box fill up, then add it to your cart.</p><div class="mx-rows">{rows}</div></div>
    <div class="mx-box"><div class="mx-top"><b><span class="mx-n">0</span> / 12</b><span class="mx-left">12 to go</span></div><div class="mx-grid" aria-hidden="true">{"<i></i>" * 12}</div>
      <div class="mx-act"><button class="btn jl-btn mx-add" disabled>Add mix · $36</button><button class="btn ghost mx-rnd">Surprise me</button><button class="btn ghost mx-clr">Clear</button></div></div>
  </div>
</section>
<section class="wrap" style="padding-bottom:clamp(70px,9vw,120px)">
  <div class="perks"><div class="rv"><b>Free shipping</b><p>On two packs or more, anywhere in the US.</p></div><div class="rv"><b>Subscribe &amp; save</b><p>15% off every delivery. Skip or cancel any time.</p></div><div class="rv"><b>Endlessly recyclable</b><p>Aluminum cans can be recycled again and again.</p></div></div>
</section>
</main>
{FOOT}{SCRIPTS}<script>
// Shop: filters, turning a can around, and the mix builder
(() => {{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const chips = $$('.sh-chips button'), cards = $$('.pc');
  chips.forEach(b => b.addEventListener('click', () => {{ chips.forEach(c => c.setAttribute('aria-pressed', String(c === b)));
    const t = b.dataset.t; let n = 0; cards.forEach(c => {{ const on = t === 'all' || c.dataset.tags.split(' ').includes(t); c.classList.toggle('hide', !on); if (on) n++; }});
    $('.sh-count').textContent = n + ' flavor' + (n > 1 ? 's' : ''); }}));
  $$('.pc-img').forEach(el => {{ const flip = () => el.closest('.pc').classList.toggle('flip');
    el.addEventListener('click', () => {{ if (!matchMedia('(hover: hover)').matches) flip(); }});
    el.addEventListener('keydown', e => {{ if (e.key === 'Enter' || e.key === ' ') {{ e.preventDefault(); flip(); }} }}); }});
  const C = {[c for _, _, c, _, _ in F]}, mix = [0, 0, 0, 0, 0, 0];
  const draw = () => {{ const n = mix.reduce((a, b) => a + b, 0), slots = $$('.mx-grid i'); let k = 0;
    slots.forEach(s => {{ s.classList.remove('on'); s.style.removeProperty('--c'); }});
    mix.forEach((m, f) => {{ for (let j = 0; j < m; j++) {{ slots[k].classList.add('on'); slots[k].style.setProperty('--c', C[f]); k++; }} }});
    $$('.mx-rows output').forEach(o => o.textContent = mix[+o.dataset.f]);
    $('.mx-n').textContent = n; $('.mx-left').textContent = n === 12 ? 'Box full' : (12 - n) + ' to go'; $('.mx-add').disabled = n !== 12; }};
  $$('.mx-rows button').forEach(b => b.addEventListener('click', () => {{ const f = +b.dataset.f, d = +b.dataset.d, n = mix.reduce((a, c) => a + c, 0);
    if (d > 0 && n >= 12) return; mix[f] = Math.max(0, mix[f] + d); draw(); }}));
  $('.mx-rnd').addEventListener('click', () => {{ mix.fill(0); for (let i = 0; i < 12; i++) mix[Math.floor(Math.random() * 6)]++; draw(); }});
  $('.mx-clr').addEventListener('click', () => {{ mix.fill(0); draw(); }});
  $('.mx-add').addEventListener('click', () => {{ window.jlCart && window.jlCart.add('mix', 1, mix.slice()); mix.fill(0); draw(); }});
  draw();
}})();
</script>
</body>
</html>
'''
    return head("Joule Shop — Sample Energy Drink Site", "The shop page of Joule, a fictional sparkling energy drink brand: a sample concept site built by Ziman Sites.", "#ff2e8a", SHOP_CSS) + body


SCRIPTS3D = '''<script src="{{THREE}}" defer></script>
<script src="{{ASSETS}}sample2.js" defer></script>
<script src="{{ASSETS}}joule-site.js" defer></script>
<script src="{{ASSETS}}joule-stage.js" defer></script>
<script src="{{ASSETS}}smooth.js" defer></script>
'''


def K(d, m=None):
    import json
    a = f" data-k='{json.dumps(d, separators=(',', ':'))}'"
    return a + (f" data-km='{json.dumps(m, separators=(',', ':'))}'" if m else "")


# ---------------- Our story ----------------
STORY_CSS = '''
.st-hero h1{font:900 clamp(2.5rem,5.8vw,5.4rem)/.92 var(--display);letter-spacing:-.04em;text-transform:uppercase}
.st-hero .lede{max-width:40ch}
.st-scroll{margin-top:36px;display:inline-flex;align-items:center;gap:12px;font:500 11px var(--mono);letter-spacing:.2em;text-transform:uppercase;color:var(--mut)}
.st-scroll i{width:1px;height:46px;background:linear-gradient(var(--acc),transparent);animation:stS 1.8s ease-in-out infinite}
@keyframes stS{0%{transform:scaleY(0);transform-origin:top}50%{transform:scaleY(1);transform-origin:top}51%{transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom}}
.math{display:flex;flex-wrap:wrap;align-items:flex-end;gap:10px 14px;margin-top:30px}
.math .big-num{font-size:clamp(2.2rem,4.2vw,3.8rem)}
.math div{display:grid;gap:6px}
.math small{font:500 10.5px var(--mono);letter-spacing:.16em;text-transform:uppercase;color:var(--mut)}
.math i{font:300 2rem/1 var(--body);font-style:normal;color:var(--mut);padding-bottom:22px}
.math .res .big-num{color:var(--acc);text-shadow:0 0 40px color-mix(in srgb,var(--acc) 60%,transparent)}
.bat{display:grid;grid-template-columns:auto minmax(0,1fr);gap:28px;align-items:center;margin-top:30px}
.bat-cell{position:relative;width:84px;height:210px;border-radius:18px;box-shadow:inset 0 0 0 2px rgba(255,255,255,.3);padding:7px;display:flex;flex-direction:column-reverse;gap:5px}
.bat-cell::before{content:"";position:absolute;left:50%;top:-12px;width:30px;height:8px;margin-left:-15px;border-radius:4px 4px 0 0;background:rgba(255,255,255,.3)}
.bat-cell i{flex:1;border-radius:8px;background:rgba(255,255,255,.06);transition:background .4s,box-shadow .4s}
.bat-cell i.on{background:var(--acc);box-shadow:0 0 18px var(--acc)}
.bat-cell.warn i.on{background:#ff5a4a;box-shadow:0 0 18px #ff5a4a}
.bat-ctl{display:grid;gap:14px}
.bat-ctl input{width:100%;accent-color:var(--acc)}
.bat-ctl .big-num{font-size:clamp(2.6rem,5vw,4.2rem)}
.bat-ctl .big-num small{font:600 1rem var(--body);letter-spacing:0;color:var(--mut);margin-left:6px}
.bat-note{color:var(--mut);font-size:.9rem}
.bat-note.warn{color:#ff8a7a}
/* ingredients: a sideways track while the page holds still */
.ing-run{position:relative;height:calc(320 * var(--vh, 1vh))}
.ing-pin{position:sticky;top:var(--navh);height:calc(100 * var(--vh, 1vh) - var(--navh));overflow:hidden;display:grid;align-items:center}
.ing-head{position:absolute;left:max(22px,calc((100vw - 1180px) / 2 + 22px));top:clamp(24px,5vh,50px)}
.ing-track{display:flex;gap:clamp(18px,3vw,40px);padding-left:46vw;will-change:transform;transform:translateX(calc(var(--ip,0) * -1 * (100% - 50vw)))}
.ing{flex:none;width:min(440px,78vw);min-height:min(58vh,480px);padding:clamp(26px,3vw,38px);display:grid;align-content:space-between;gap:24px;border-radius:30px;position:relative;overflow:hidden;
  background:radial-gradient(90% 70% at 100% 0%,color-mix(in srgb,var(--ic) 35%,transparent),transparent 70%),rgba(12,12,14,.7);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.ing b{font:900 clamp(2.6rem,5vw,4.4rem)/.9 var(--display);letter-spacing:-.04em;text-transform:uppercase;color:var(--ic)}
.ing small{font:500 11px var(--mono);letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.7)}
.ing p{color:rgba(255,255,255,.8);font-size:1.02rem}
.ing svg{width:54px;height:54px;fill:none;stroke:var(--ic);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
@media (max-width:760px){.ing-track{padding-left:6vw}.ing-pin{align-items:end;padding-bottom:30px}.ing{min-height:330px}}
/* the back of the can, with call-outs */
.callouts{position:relative;min-height:calc(100 * var(--vh, 1vh))}
.callouts h2{text-align:center;padding-top:calc(var(--navh) + 24px)}
.co{position:absolute;width:min(250px,22vw);display:grid;gap:6px}
.co b{font:800 1rem var(--display);text-transform:uppercase}
.co span{color:var(--mut);font-size:.92rem}
.co::before{content:"";position:absolute;top:10px;width:clamp(40px,7vw,110px);height:1px;background:linear-gradient(90deg,var(--acc),transparent)}
.co.l{right:calc(50% + clamp(120px,13vw,190px));text-align:right}.co.l::before{left:100%;margin-left:14px;transform:scaleX(-1)}
.co.r{left:calc(50% + clamp(120px,13vw,190px))}.co.r::before{right:100%;margin-right:14px}
.co.l::after,.co.r::after{content:"";position:absolute;top:6px;width:9px;height:9px;border-radius:50%;background:var(--acc);box-shadow:0 0 14px var(--acc)}
.co.l::after{left:calc(100% + 14px + clamp(40px,7vw,110px))}.co.r::after{right:calc(100% + 14px + clamp(40px,7vw,110px))}
@media (max-width:860px){.callouts{display:grid;align-content:end;gap:14px;padding-bottom:40px}.co{position:static;width:auto;text-align:left!important;padding:16px;border-radius:18px;background:rgba(6,6,7,.55);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.co::before,.co::after{display:none}.callouts h2{padding-top:0;text-align:left}}
.steps{display:grid;gap:14px;margin-top:30px}
.step{display:grid;grid-template-columns:auto minmax(0,1fr);gap:22px;align-items:center;padding:22px 24px}
.step em{font:900 3.4rem/1 var(--display);font-style:normal;color:transparent;-webkit-text-stroke:1.5px var(--acc);letter-spacing:-.04em}
.step h3{font:800 1.1rem var(--display);text-transform:uppercase;margin-bottom:4px}
.step p{color:var(--mut)}
.st-cta{min-height:calc(100 * var(--vh, 1vh));display:grid;place-items:end center;text-align:center;padding-bottom:clamp(60px,12vh,140px)}
.st-cta h2{font:900 clamp(2.8rem,8vw,7rem)/.9 var(--display);text-transform:uppercase;letter-spacing:-.04em}
'''

ING = [("Yerba mate", "Caffeine", "A South American holly leaf, brewed for its caffeine. Steady, not sharp.", "#b6ec1f", '<path d="M6 20C6 10 12 5 20 4c0 8-5 15-14 16z"/><path d="M6 20c3-5 7-9 11-12"/>'),
       ("Green tea", "Caffeine + L-theanine", "Brings its own L-theanine, the calm half of the no-crash pair.", "#2fe3a8", '<path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M9 3c0 2 2 2 2 4"/>'),
       ("Monk fruit", "Sweetness", "A small melon about 200 times sweeter than sugar, so a tiny amount does the job.", "#ffae12", '<circle cx="12" cy="13" r="7"/><path d="M12 6c0-2 1-3 3-3"/><path d="M9 11c1-1 2-1.5 3-1.5"/>'),
       ("Sea minerals", "Electrolytes", "Magnesium, potassium and a pinch of sea salt: the same minerals you sweat out.", "#6b6dff", '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M12 11v6M9 14h6"/>')]


def story():
    ings = "".join(f'<article class="ing" style="--ic:{c}"><svg viewBox="0 0 24 24" aria-hidden="true">{svg}</svg><div><small>{tag}</small><b>{n}</b></div><p>{p}</p></article>' for n, tag, p, c, svg in ING)
    body = f'''<body id="top" class="jl-page" data-jstage>
{nav("joule-story")}<main>
<section class="ch st-hero"{K({"x":.24,"y":-.02,"s":.66,"rx":.15,"ry":.4,"rz":-.32,"glow":.75,"spark":.35,"f":0},{"x":0,"y":.21,"s":.4,"rz":-.25})}>
  <div class="wrap"><div class="col-l"><p class="k">Our story</p><h1 data-split>Energy, measured.</h1><p class="lede">We wanted the lift of an energy drink without the sugar crash or the mystery ingredients. So we started with the science, and named the drink after it.</p><span class="st-scroll"><i></i>Scroll the story</span></div></div>
</section>
<section class="ch"{K({"x":-.25,"y":0,"s":.56,"rx":-.1,"ry":-1.6,"rz":.2,"glow":1,"spark":.9,"f":2},{"x":0,"y":.24,"s":.34,"rz":.15})}>
  <div class="wrap"><div class="col-r"><p class="k">Why "Joule"</p><h2 data-split>The joule is how scientists measure energy.</h2><p class="lede">So we measured ours. Every can has exactly this much food energy in it:</p>
    <div class="math"><div><span class="big-num" data-count="15">15</span><small>Calories a can</small></div><i>×</i><div><span class="big-num" data-count="4.184">4.184</span><small>kJ per calorie</small></div><i>=</i><div class="res"><span class="big-num"><span data-count="63">63</span> kJ</span><small>A whole can</small></div></div></div></div>
</section>
<section class="ch"{K({"x":.27,"y":0,"s":.52,"rx":.05,"ry":-3.2,"rz":-.12,"glow":.9,"spark":.6,"f":4},{"x":0,"y":.25,"s":.32})}>
  <div class="wrap"><div class="col-l"><p class="k">How much is too much</p><h2 data-split>Charge, not overload.</h2><p class="lede">Slide to see what a day of Joule adds up to.</p>
    <div class="bat"><div class="bat-cell" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
      <div class="bat-ctl"><label for="cans" style="font-weight:600">Cans in a day: <output id="cans-o">1</output></label><input id="cans" type="range" min="1" max="5" value="1"><span class="big-num"><span id="o-mg">120</span><small>mg caffeine</small></span><p class="bat-note" id="o-note"></p></div></div></div></div>
</section>
<section class="ing-run" id="inside"{K({"x":-.3,"y":.04,"s":.44,"rx":.1,"ry":-6.2,"rz":.32,"glow":.6,"spark":1,"f":3},{"x":0,"y":.3,"s":.24})}>
  <div class="ing-pin"><div class="ing-head"><p class="k">What's inside</p><h2 style="font-size:clamp(1.8rem,3.6vw,3rem);text-transform:uppercase;margin-top:10px">Four things doing the work.</h2></div><div class="ing-track">{ings}</div></div>
</section>
<section class="callouts wrap"{K({"x":0,"y":-.06,"s":.74,"rx":.04,"ry":-3.72,"rz":0,"glow":.55,"spark":.25,"f":1},{"x":0,"y":.22,"s":.3})}>
  <h2>Nothing to hide on the back.</h2>
  <div class="co l" style="top:34%"><b>A full nutrition panel</b><span>Printed big enough to read, on every can.</span></div>
  <div class="co l" style="top:62%"><b>A real barcode</b><span>Scan it in any store.</span></div>
  <div class="co r" style="top:30%"><b>15 calories</b><span>63 kJ, right at the top of the panel.</span></div>
  <div class="co r" style="top:58%"><b>120 mg caffeine</b><span>On the back and on the front. No guessing.</span></div>
</section>
<section class="ch"{K({"x":-.27,"y":-.04,"s":.5,"rx":.2,"ry":-8.2,"rz":.34,"glow":.8,"spark":.5,"f":5},{"x":0,"y":.27,"s":.3})}>
  <div class="wrap"><div class="col-r"><p class="k">How it's made</p><h2 data-split>Brewed, not mixed from powder.</h2>
    <div class="steps"><div class="step glass"><em>01</em><div><h3>Brew</h3><p>Yerba mate and green tea are steeped in filtered water, like a giant pot of tea.</p></div></div>
      <div class="step glass"><em>02</em><div><h3>Blend</h3><p>Fruit juice, botanicals, monk fruit and minerals go in. Nothing artificial.</p></div></div>
      <div class="step glass"><em>03</em><div><h3>Can</h3><p>Lightly carbonated and sealed cold in 355 mL aluminum cans.</p></div></div></div></div></div>
</section>
<section class="st-cta"{K({"x":0,"y":.2,"s":.5,"rx":.1,"ry":-10.6,"rz":0,"glow":1,"spark":1,"f":0},{"x":0,"y":.2,"s":.36})}>
  <div class="wrap" style="display:grid;gap:22px;justify-items:center"><h2 data-split>Find your flavor.</h2><div class="actions" style="justify-content:center"><a class="btn jl-btn" href="{{{{S:joule-shop}}}}">Shop all six</a><a class="btn ghost" href="{{{{S:joule-lab}}}}">Try the Flavor Lab</a></div></div>
</section>
</main>
{FOOT}{SCRIPTS3D}<script>
// Our story: the day calculator and the sideways ingredients track
(() => {{
  const $ = id => document.getElementById(id), r = $('cans'), cells = [...document.querySelectorAll('.bat-cell i')];
  const upd = () => {{ const n = +r.value, mg = 120 * n; $('cans-o').textContent = n; $('o-mg').textContent = mg; cells.forEach((c, i) => c.classList.toggle('on', i < n));
    const warn = mg > 400; document.querySelector('.bat-cell').classList.toggle('warn', warn); const note = $('o-note'); note.classList.toggle('warn', warn);
    note.textContent = warn ? 'Over the 400 mg a day most healthy adults should stay under. Three cans is our limit.' : n === 3 ? 'Right at our limit: three cans is the most we recommend in a day.' : 'Most healthy adults can have up to 400 mg of caffeine a day.'; }};
  r.addEventListener('input', upd); upd();
  const run = document.querySelector('.ing-run'), tr = document.querySelector('.ing-track'); let raf = 0;
  const go = () => {{ raf = 0; const b = run.getBoundingClientRect(), p = Math.min(1, Math.max(0, -b.top / (b.height - innerHeight))); tr.style.setProperty('--ip', p.toFixed(4)); }};
  addEventListener('scroll', () => {{ if (!raf) raf = requestAnimationFrame(go); }}, {{ passive: true }}); go();
}})();
</script>
</body>
</html>
'''
    return head("Joule Story — Sample Energy Drink Site", "The story page of Joule, a fictional sparkling energy drink brand: a sample concept site built by Ziman Sites.", "#ff2e8a", STORY_CSS) + body


# ---------------- Contact ----------------
CONTACT_CSS = '''
.ct-hero h1{font:900 clamp(2.8rem,6.6vw,6.2rem)/.9 var(--display);letter-spacing:-.045em;text-transform:uppercase}
.ct-hero .lede{max-width:38ch}
.ct-form{padding:clamp(22px,3vw,34px);display:grid;gap:16px}
.tabs{display:flex;flex-wrap:wrap;gap:6px;padding:5px;border-radius:99px;background:rgba(255,255,255,.06);justify-self:start}
.tabs button{padding:10px 16px;border:0;border-radius:99px;cursor:pointer;font:600 14px var(--body);color:var(--mut);background:transparent;transition:background .3s,color .3s,box-shadow .3s}
.tabs button[aria-selected=true]{background:var(--acc);color:#09090b;box-shadow:0 0 24px -4px var(--acc)}
.fl{display:grid;gap:7px}
.fl label{font:600 .85rem var(--body)}
.fl input,.fl textarea,.fl select{width:100%;padding:14px 16px;border:0;border-radius:14px;font:500 15px var(--body);color:var(--fg);background:rgba(0,0,0,.35);box-shadow:inset 0 0 0 1px var(--line);transition:box-shadow .25s}
.fl textarea{min-height:130px;resize:vertical}
.fl input:focus,.fl textarea:focus,.fl select:focus{outline:none;box-shadow:inset 0 0 0 1.5px var(--acc),0 0 30px -10px var(--acc)}
.two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}
@media (max-width:560px){.two{grid-template-columns:1fr}}
.only{display:none}
.ct-form[data-tab=wholesale] .only.wh,.ct-form[data-tab=press] .only.pr{display:grid}
.ct-form .btn{justify-self:start}
.ct-meter{display:flex;justify-content:space-between;align-items:center;font:500 11px var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--mut)}
.ct-meter i{flex:1;height:3px;margin:0 12px;border-radius:3px;background:rgba(255,255,255,.1);overflow:hidden}
.ct-meter i::after{content:"";display:block;height:100%;width:calc(var(--fill,0) * 100%);background:var(--acc);box-shadow:0 0 12px var(--acc);transition:width .4s cubic-bezier(.2,.8,.2,1)}
.sent{position:fixed;inset:0;z-index:60;display:grid;place-items:center;pointer-events:none;opacity:0;transition:opacity .4s}
.sent.on{opacity:1}
.sent b{font:900 clamp(2.6rem,9vw,8rem)/.9 var(--display);text-transform:uppercase;text-align:center;letter-spacing:-.04em;color:#fff;text-shadow:0 0 60px var(--acc);transform:scale(.8);transition:transform .8s cubic-bezier(.2,1.4,.4,1)}
.sent.on b{transform:none}
.ways{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
@media (max-width:860px){.ways{grid-template-columns:1fr}}
.way{padding:26px;display:grid;gap:10px;align-content:start;transition:transform .5s cubic-bezier(.2,.8,.2,1),box-shadow .4s}
@media (hover:hover){.way:hover{transform:translateY(-6px);box-shadow:inset 0 0 0 1px var(--wc),0 30px 60px -30px var(--wc)}}
.way svg{width:34px;height:34px;fill:none;stroke:var(--wc);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.way h3{font:800 1.05rem var(--display);text-transform:uppercase}
.way p{color:var(--mut);font-size:.94rem}
.qa2{margin-top:14px}
.qa2 details{border-top:1px solid var(--line)}
.qa2 summary{cursor:pointer;padding:18px 0;font-weight:600;list-style:none;display:flex;justify-content:space-between;gap:12px}
.qa2 summary::-webkit-details-marker{display:none}
.qa2 summary::after{content:"+";color:var(--acc);font-size:1.3rem;line-height:1;transition:transform .3s}
.qa2 details[open] summary::after{transform:rotate(45deg)}
.qa2 details p{padding-bottom:18px;color:var(--mut)}
@media (max-width:760px){.ct-hero{align-items:end}}
'''


def contact():
    body = f'''<body id="top" class="jl-page" data-jstage>
{nav("joule-contact")}<main>
<section class="ch ct-hero"{K({"x":.25,"y":-.02,"s":.68,"rx":.12,"ry":.3,"rz":-.18,"glow":.9,"spark":.5,"f":0},{"x":0,"y":.2,"s":.42,"rz":-.15})}>
  <div class="wrap"><div class="col-l"><p class="k">Contact</p><h1 data-split>Say hello.</h1><p class="lede">Order help, stocking Joule in your store, or writing about us. A real person reads every message, and the can is listening.</p></div></div>
</section>
<section class="ch" id="write"{K({"x":.27,"y":-.02,"s":.6,"rx":.05,"ry":.2,"rz":-.08,"glow":.9,"spark":.45},{"x":.3,"y":.36,"s":.14,"spark":.1})}>
  <div class="wrap"><div class="col-l" style="max-width:min(600px,52%)">
  <form class="ct-form glass" data-tab="help" novalidate>
    <div class="tabs" role="tablist" aria-label="What is this about?"><button type="button" role="tab" aria-selected="true" data-t="help" data-f="0">Order help</button><button type="button" role="tab" aria-selected="false" data-t="wholesale" data-f="2">Wholesale</button><button type="button" role="tab" aria-selected="false" data-t="press" data-f="4">Press</button></div>
    <div class="two"><div class="fl"><label for="c-name">Your name</label><input id="c-name" required autocomplete="name"></div><div class="fl"><label for="c-mail">Email</label><input id="c-mail" type="email" required autocomplete="email"></div></div>
    <div class="fl only wh"><label for="c-store">Store or business name</label><input id="c-store"></div>
    <div class="two only wh"><div class="fl"><label for="c-city">City</label><input id="c-city"></div><div class="fl"><label for="c-loc">Locations</label><select id="c-loc"><option>1</option><option>2 to 5</option><option>6 to 20</option><option>More than 20</option></select></div></div>
    <div class="fl only pr"><label for="c-out">Publication</label><input id="c-out"></div>
    <div class="fl"><label for="c-msg">Message</label><textarea id="c-msg" required></textarea></div>
    <div class="ct-meter" aria-hidden="true"><span>Charge</span><i></i><span class="ct-pct">0%</span></div>
    <button class="btn jl-btn" type="submit">Send message</button>
  </form></div></div>
</section>
<section class="jl-sec"{K({"x":0,"y":.7,"s":.3,"ry":3,"glow":.2,"spark":0,"o":0})}>
  <div class="wrap"><p class="k">Other ways to reach us</p><h2 style="margin:12px 0 30px;max-width:16ch">Whatever you need, it's a short trip.</h2>
    <div class="ways">
      <div class="way glass" style="--wc:#ff2e8a"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><h3>Orders</h3><p>Orders ship in 1 to 2 business days. Tracking comes by email the moment your box leaves.</p></div>
      <div class="way glass" style="--wc:#ffae12"><svg viewBox="0 0 24 24"><path d="M3 21V9l9-5 9 5v12"/><path d="M9 21v-6h6v6"/></svg><h3>Wholesale</h3><p>Cafés, gyms and shops: ask for case pricing and a free sample pack for your team.</p></div>
      <div class="way glass" style="--wc:#2fe3a8"><svg viewBox="0 0 24 24"><path d="M4 5h16v12H8l-4 3z"/><path d="M8 10h8M8 13h5"/></svg><h3>Press</h3><p>Photos, can renders and the story behind the name, ready for your piece.</p></div>
    </div>
    <div class="qa2"><details><summary>Where's my order?</summary><p>Orders ship in 1 to 2 business days. Your tracking link arrives by email as soon as it leaves.</p></details>
      <details><summary>Can I change my subscription?</summary><p>Yes. Skip a month, swap flavors or cancel from your account, any time.</p></details>
      <details><summary>A can arrived dented</summary><p>Send us a photo with the form above and we'll ship a new pack.</p></details></div>
  </div>
</section>
</main>
<div class="sent" aria-hidden="true"><b>Message<br>received.</b></div>
{FOOT}{SCRIPTS3D}<script>
// Contact: the tabs change the form (and the can's flavor), the can turns toward the field you're in, and the charge meter fills as you type
(() => {{
  const f = document.querySelector('.ct-form'), tabs = [...f.querySelectorAll('[role=tab]')], J = () => window.JStage;
  tabs.forEach(t => t.addEventListener('click', () => {{ tabs.forEach(x => x.setAttribute('aria-selected', String(x === t))); f.dataset.tab = t.dataset.t; J() && J().setFlavor(+t.dataset.f); }}));
  const fields = [...f.querySelectorAll('input,textarea,select')];
  fields.forEach(el => {{ el.addEventListener('focus', () => {{ const r = el.getBoundingClientRect(); J() && J().look(-.45, ((r.top + r.height / 2) / innerHeight - .5) * .6); }});
    el.addEventListener('blur', () => J() && J().look(0, 0)); }});
  const meter = () => {{ const req = [...f.querySelectorAll('[required]')], done = req.filter(i => i.value.trim()).length + Math.min(1, f.querySelector('#c-msg').value.length / 80);
    const p = Math.min(1, done / (req.length + 1)); f.querySelector('.ct-meter').style.setProperty('--fill', p); f.querySelector('.ct-pct').textContent = Math.round(p * 100) + '%'; }};
  f.addEventListener('input', meter); meter();
  f.addEventListener('submit', e => {{ const bad = [...f.querySelectorAll('[required]')].find(i => !i.value.trim() || (i.type === 'email' && !/^\\S+@\\S+\\.\\S+$/.test(i.value)));
    if (bad) {{ e.preventDefault(); bad.focus(); bad.style.boxShadow = 'inset 0 0 0 1.5px #ff6b6b'; setTimeout(() => bad.style.boxShadow = '', 1600); return; }}
    J() && (J().spin(2), J().burst()); const s = document.querySelector('.sent'); s.classList.add('on'); setTimeout(() => s.classList.remove('on'), 1900); setTimeout(meter, 50); }});
}})();
</script>
</body>
</html>
'''
    return head("Joule Contact — Sample Energy Drink Site", "The contact page of Joule, a fictional sparkling energy drink brand: a sample concept site built by Ziman Sites.", "#ff2e8a", CONTACT_CSS) + body


# ---------------- Flavor Lab ----------------
TASTE = [(8, 5, 4, 3, 6, "Afternoon slumps and beach days", ["Spicy tacos", "Fruit salad"]),
         (6, 6, 8, 2, 6, "Game day and late-night study", ["Pizza", "Dark chocolate"]),
         (7, 4, 9, 2, 5, "Before a workout", ["Grilled anything", "Coconut"]),
         (3, 9, 6, 5, 7, "First thing in the morning", ["Sushi", "Salads"]),
         (5, 2, 3, 10, 6, "Hot days and long drives", ["Watermelon", "Spicy chips"]),
         (7, 3, 3, 5, 5, "Slow evenings and creative work", ["Pancakes", "Vanilla ice cream"])]
LAB_CSS = '''
.lab{min-height:calc(100 * var(--vh, 1vh) - var(--navh));display:grid;grid-template-columns:minmax(220px,280px) minmax(0,1fr) minmax(260px,330px);gap:24px;align-items:center;padding-block:30px}
.lab-list{display:grid;gap:8px}
.lab-list h1{font:900 clamp(2rem,3.2vw,2.8rem)/.92 var(--display);text-transform:uppercase;letter-spacing:-.03em;margin-bottom:14px}
.lab-list button{display:flex;align-items:center;gap:12px;padding:12px 14px;border:0;border-radius:16px;cursor:pointer;text-align:left;font:700 .95rem var(--body);color:var(--mut);background:rgba(255,255,255,.04);box-shadow:inset 0 0 0 1px var(--line);transition:all .35s cubic-bezier(.2,.8,.2,1)}
.lab-list button i{width:12px;height:12px;border-radius:50%;background:var(--c);flex:none;box-shadow:0 0 0 3px rgba(0,0,0,.4);transition:box-shadow .3s}
.lab-list button[aria-pressed=true]{color:#fff;background:color-mix(in srgb,var(--c) 18%,transparent);box-shadow:inset 0 0 0 1.5px var(--c),0 10px 30px -14px var(--c);transform:translateX(6px)}
.lab-list button[aria-pressed=true] i{box-shadow:0 0 16px var(--c)}
.lab-mid{align-self:stretch;position:relative;min-height:50vh;display:grid;align-items:end;justify-items:center}
.lab-hint{display:inline-flex;align-items:center;gap:10px;padding:9px 15px;border-radius:99px;font:500 11px var(--mono);letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.75);background:rgba(0,0,0,.35);box-shadow:inset 0 0 0 1px rgba(255,255,255,.18);pointer-events:none}
.lab-hint svg{width:22px;height:12px;stroke:currentColor;fill:none;stroke-width:1.6}
.lab-card{padding:24px;display:grid;gap:16px}
.lab-card h2{font:900 1.7rem/1 var(--display);text-transform:uppercase;font-size:clamp(1.4rem,2.2vw,1.9rem)}
.lab-card .note{color:rgba(255,255,255,.78);font-size:.95rem}
.radar{width:100%;height:auto;overflow:visible}
.radar .grid{fill:none;stroke:rgba(255,255,255,.12)}
.radar .shape{fill:color-mix(in srgb,var(--acc) 35%,transparent);stroke:var(--acc);stroke-width:2;filter:drop-shadow(0 0 10px var(--acc));transition:d .6s cubic-bezier(.2,.8,.2,1)}
.radar text{font:600 10px var(--mono);letter-spacing:.12em;fill:rgba(255,255,255,.7);text-transform:uppercase}
.pair{display:flex;flex-wrap:wrap;gap:6px}
.pair span{padding:6px 11px;border-radius:99px;font-size:.8rem;box-shadow:inset 0 0 0 1px rgba(255,255,255,.2)}
.lab-card .row{display:flex;justify-content:space-between;gap:10px;font-size:.88rem;color:var(--mut)}
.lab-card .row b{color:#fff;text-align:right}
@media (max-width:1000px){.lab{grid-template-columns:minmax(0,1fr);gap:14px;padding-top:10px}.lab-mid{min-height:min(52vh,440px);order:-1}.lab-list{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin-inline:-22px;padding:4px 22px}.lab-list::-webkit-scrollbar{display:none}.lab-list h1{display:none}.lab-list button{flex:none}.lab-list button[aria-pressed=true]{transform:none}}
.quiz{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,5vw,70px);align-items:center}
@media (max-width:860px){.quiz{grid-template-columns:1fr}}
.q{padding:clamp(22px,3vw,34px);display:grid;gap:18px}
.q-step{font:500 11px var(--mono);letter-spacing:.18em;text-transform:uppercase;color:var(--acc)}
.q h3{font:800 clamp(1.3rem,2.4vw,1.8rem)/1.15 var(--display);text-transform:uppercase}
.q-opts{display:grid;gap:8px}
.q-opts button{padding:16px 18px;border:0;border-radius:16px;cursor:pointer;text-align:left;font:600 1rem var(--body);color:#fff;background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px var(--line);transition:background .25s,box-shadow .25s,transform .25s}
@media (hover:hover){.q-opts button:hover{background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1px var(--acc);transform:translateX(4px)}}
.q-dots{display:flex;gap:6px}.q-dots i{width:26px;height:4px;border-radius:4px;background:rgba(255,255,255,.15);transition:background .3s}.q-dots i.on{background:var(--acc)}
.q-res{display:grid;gap:12px;justify-items:start}
.q-res b{font:900 clamp(2rem,4vw,3.2rem)/.95 var(--display);text-transform:uppercase;color:var(--acc)}
'''


def lab():
    btns = "".join(f'<button aria-pressed="{"true" if i == 0 else "false"}" data-f="{i}" style="--c:{c}"><i></i>{n}</button>' for i, (n, s, c, t, note) in enumerate(F))
    data = [{"name": n, "note": note, "t": list(TASTE[i][:5]), "best": TASTE[i][5], "pair": TASTE[i][6]} for i, (n, s, c, t, note) in enumerate(F)]
    import json
    body = f'''<body id="top" class="jl-page" data-jstage>
{nav("joule-lab")}<main>
<section class="wrap lab" data-at="top"{K({"x":-.02,"y":.02,"s":.64,"rx":.06,"ry":.3,"rz":0,"glow":.9,"spark":.55},{"x":0,"y":.15,"s":.38})}>
  <div class="lab-list" role="group" aria-label="Flavors"><h1 data-split>Flavor Lab</h1>{btns}</div>
  <div class="lab-mid" id="spin-zone"><span class="lab-hint"><svg viewBox="0 0 22 12"><path d="M1 6h20M5 2L1 6l4 4M17 2l4 4-4 4"/></svg>Drag to spin</span></div>
  <aside class="lab-card glass" aria-live="polite">
    <h2 id="l-name">Dragon Fruit</h2><p class="note" id="l-note"></p>
    <svg class="radar" viewBox="-130 -120 260 240" role="img" aria-label="Taste profile"><g class="grid"></g><path class="shape" d=""/><g class="lbl"></g></svg>
    <div class="row"><span>Best for</span><b id="l-best"></b></div>
    <div class="pair" id="l-pair"></div>
    <button class="btn jl-btn" id="l-add">Add 12-pack · $34</button>
  </aside>
</section>
<section class="jl-sec" id="quiz"{K({"x":.28,"y":0,"s":.56,"rx":.1,"ry":-2.4,"rz":-.22,"glow":1,"spark":.8},{"x":0,"y":.3,"s":.24})}>
  <div class="wrap quiz"><div class="q glass">
    <div class="q-dots" aria-hidden="true"><i class="on"></i><i></i><i></i></div>
    <div class="q-body"></div>
  </div><div></div></div>
</section>
</main>
{FOOT}{SCRIPTS3D}<script>
// Flavor Lab: pick a flavor (the can swaps its label mid-turn), drag the can to spin it, the taste chart reshapes, and a three-question quiz picks one for you
(() => {{
  const D = {json.dumps(data)}, AX = ['Sweet', 'Tart', 'Kick', 'Cool', 'Fizz'], $ = s => document.querySelector(s);
  const pt = (i, v) => {{ const a = -Math.PI / 2 + i * 2 * Math.PI / 5, r = v / 10 * 100; return [Math.cos(a) * r, Math.sin(a) * r]; }};
  const grid = $('.radar .grid'), lbl = $('.radar .lbl');
  grid.innerHTML = [2, 4, 6, 8, 10].map(v => `<polygon points="${{AX.map((_, i) => pt(i, v).join(',')).join(' ')}}"/>`).join('') + AX.map((_, i) => `<line x1="0" y1="0" x2="${{pt(i, 10)[0]}}" y2="${{pt(i, 10)[1]}}"/>`).join('');
  lbl.innerHTML = AX.map((a, i) => {{ const [x, y] = pt(i, 12.2); return `<text x="${{x}}" y="${{y + 3}}" text-anchor="middle">${{a}}</text>`; }}).join('');
  let cur = 0;
  const show = f => {{ cur = f; const d = D[f];
    document.querySelectorAll('.lab-list button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.f === f)));
    $('#l-name').textContent = d.name; $('#l-note').textContent = d.note; $('#l-best').textContent = d.best;
    $('#l-pair').innerHTML = d.pair.map(p => `<span>Pairs with ${{p}}</span>`).join('');
    $('.radar .shape').setAttribute('d', 'M' + d.t.map((v, i) => pt(i, v).join(',')).join('L') + 'Z');
    window.JStage && window.JStage.setFlavor(f); }};
  document.querySelectorAll('.lab-list button').forEach(b => b.addEventListener('click', () => show(+b.dataset.f)));
  $('#l-add').addEventListener('click', () => window.jlCart && window.jlCart.add(cur));
  const ready = () => {{ if (!window.JStage) return setTimeout(ready, 200); window.JStage.drag($('#spin-zone')); show(cur); }}; ready();
  // the quiz: each answer scores the flavors; the top score wins
  const Q = [['When do you need it most?', [['Morning, to wake up', [0, 0, 1, 3, 1, 0]], ['Afternoon slump', [3, 1, 0, 0, 2, 1]], ['Before a workout', [0, 2, 3, 1, 0, 0]], ['Late at night', [1, 3, 0, 0, 0, 2]]]],
             ['Pick a vibe.', [['Sweet and juicy', [3, 1, 2, 0, 0, 2]], ['Zesty and sharp', [0, 2, 1, 3, 0, 0]], ['Cool and fresh', [0, 0, 0, 1, 3, 1]], ['A little spicy', [0, 3, 2, 0, 0, 0]]]],
             ['Your snack of choice?', [['Fruit', [2, 0, 1, 1, 2, 1]], ['Chips', [0, 2, 1, 0, 2, 0]], ['Something sweet', [1, 0, 0, 0, 0, 3]], ['Sushi or salad', [0, 0, 0, 3, 1, 0]]]]];
  let step = 0, score = [0, 0, 0, 0, 0, 0]; const body = $('.q-body'), dots = [...document.querySelectorAll('.q-dots i')];
  const ask = () => {{ dots.forEach((d, i) => d.classList.toggle('on', i <= step));
    if (step >= Q.length) {{ const w = score.indexOf(Math.max(...score)); show(w);
      body.innerHTML = `<div class="q-res"><span class="q-step">Your match</span><b>${{D[w].name}}</b><p class="lede" style="margin:0">${{D[w].note}}</p><div class="actions"><button class="btn jl-btn" id="q-add">Add 12-pack · $34</button><button class="btn ghost" id="q-again">Take it again</button></div></div>`;
      window.JStage && (window.JStage.spin(2), window.JStage.burst());
      $('#q-add').onclick = () => window.jlCart && window.jlCart.add(w); $('#q-again').onclick = () => {{ step = 0; score = [0, 0, 0, 0, 0, 0]; ask(); }}; return; }}
    const [q, opts] = Q[step];
    body.innerHTML = `<span class="q-step">Question ${{step + 1}} of 3</span><h3>${{q}}</h3><div class="q-opts">${{opts.map((o, i) => `<button data-i="${{i}}">${{o[0]}}</button>`).join('')}}</div>`;
    body.querySelectorAll('.q-opts button').forEach(b => b.addEventListener('click', () => {{ opts[+b.dataset.i][1].forEach((v, i) => score[i] += v); step++; window.JStage && window.JStage.spin(.5); ask(); }})); }};
  ask();
}})();
</script>
</body>
</html>
'''
    return head("Joule Flavor Lab — Sample Energy Drink Site", "The Flavor Lab of Joule, a fictional sparkling energy drink brand: a sample concept site built by Ziman Sites.", "#ff2e8a", LAB_CSS) + body


# ---------------- Joule Club ----------------
CLUB_CSS = '''
.club-hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(30px,5vw,80px);align-items:center;min-height:calc(100 * var(--vh, 1vh) - var(--navh));padding-block:40px}
.club-hero h1{font:900 clamp(2.3rem,4.4vw,4.4rem)/.92 var(--display);text-transform:uppercase;letter-spacing:-.04em}
.club-hero .fl{display:grid;gap:8px;margin-top:26px;max-width:360px}
.club-hero .fl label{font:600 .85rem var(--body)}
.club-hero input{padding:15px 18px;border:0;border-radius:14px;font:600 16px var(--body);color:#fff;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px var(--line)}
.club-hero input:focus{outline:none;box-shadow:inset 0 0 0 1.5px var(--acc)}
.cardz{perspective:1100px;display:grid;place-items:center;min-width:0;padding:24px 18px}
.mcard{--rx:0deg;--ry:0deg;--gx:50%;--gy:50%;position:relative;width:min(460px,100%);aspect-ratio:1.586;border-radius:24px;padding:26px;display:grid;grid-template-rows:auto 1fr auto;color:#fff;overflow:hidden;
  transform:rotateX(var(--rx)) rotateY(var(--ry));transform-style:preserve-3d;transition:transform .2s ease-out;
  background:radial-gradient(120% 120% at 0% 0%,#2a0a1f,#0b0b10 60%),#0b0b10;box-shadow:0 40px 90px -30px rgba(255,46,138,.6),inset 0 0 0 1px rgba(255,255,255,.18)}
.mcard::before{content:"";position:absolute;inset:0;border-radius:inherit;mix-blend-mode:color-dodge;opacity:.55;pointer-events:none;
  background:conic-gradient(from calc(var(--ry) * 4) at var(--gx) var(--gy),#ff2e8a,#ffae12,#b6ec1f,#2fe3a8,#6b6dff,#ff2e8a);filter:blur(18px)}
.mcard::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(40% 50% at var(--gx) var(--gy),rgba(255,255,255,.35),transparent 70%);mix-blend-mode:overlay}
.mcard > *{position:relative;z-index:1}
.mc-top{display:flex;justify-content:space-between;align-items:center;font:800 18px var(--display);letter-spacing:.04em}
.mc-top svg{width:30px;height:30px;color:#ff2e8a}.mc-top svg path{fill:#fff}
.mc-tier{padding:6px 11px;border-radius:99px;font:700 11px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;background:rgba(255,255,255,.14)}
.mc-chip{width:46px;height:34px;border-radius:8px;align-self:center;background:linear-gradient(135deg,#e9e3c9,#a9a07a 50%,#f4eed3);box-shadow:inset 0 0 0 1px rgba(0,0,0,.2)}
.mc-bot{display:flex;justify-content:space-between;align-items:end;gap:10px}
.mc-name{font:800 clamp(1rem,2.2vw,1.35rem) var(--display);text-transform:uppercase;letter-spacing:.02em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:65%}
.mc-pts{text-align:right;font:500 11px var(--mono);letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.7)}
.mc-pts b{display:block;font:900 1.5rem var(--display);color:#fff;letter-spacing:-.02em}
@media (max-width:1060px){.club-hero{grid-template-columns:minmax(0,1fr)}.cardz{order:-1}}
.club-hero > *{min-width:0}
.tiers3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:34px}
@media (max-width:860px){.tiers3{grid-template-columns:1fr}}
.tr{padding:28px;display:grid;gap:14px;align-content:start;position:relative;overflow:hidden;transition:transform .5s cubic-bezier(.2,.8,.2,1),box-shadow .4s}
.tr::before{content:"";position:absolute;inset:-40% -40% auto auto;width:220px;height:220px;border-radius:50%;background:radial-gradient(closest-side,var(--tc),transparent);opacity:.35;filter:blur(10px)}
@media (hover:hover){.tr:hover{transform:translateY(-8px);box-shadow:inset 0 0 0 1px var(--tc),0 40px 70px -40px var(--tc)}}
.tr small{font:500 11px var(--mono);letter-spacing:.16em;text-transform:uppercase;color:var(--tc)}
.tr{container-type:inline-size}
.tr h3{font:900 1.9rem/1 var(--display);font-size:min(1.9rem,9.4cqi);text-transform:uppercase;white-space:nowrap}
.tr ul{list-style:none;margin:0;padding:0;display:grid;gap:10px;color:rgba(255,255,255,.8)}
.tr li{display:flex;gap:10px}.tr li::before{content:"";flex:none;width:8px;height:8px;margin-top:7px;border-radius:50%;background:var(--tc);box-shadow:0 0 10px var(--tc)}
.c2-col{max-width:min(560px,50%)!important}
@media (max-width:760px){.c2-col{max-width:none!important;padding:0!important;background:none!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}}
.calc2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,5vw,70px);align-items:center}
@media (max-width:860px){.calc2{grid-template-columns:1fr}}
.c2{padding:clamp(22px,3vw,34px);display:grid;gap:18px}
.c2 input{width:100%;accent-color:var(--acc)}
.track{position:relative;height:10px;border-radius:10px;background:rgba(255,255,255,.08);margin:26px 0 30px}
.track i{position:absolute;left:0;top:0;bottom:0;border-radius:inherit;width:var(--tp,0%);background:linear-gradient(90deg,#ff2e8a,#ffae12,#6b6dff);box-shadow:0 0 20px rgba(255,46,138,.5);transition:width .6s cubic-bezier(.2,.8,.2,1)}
.track span{position:absolute;top:-24px;transform:translateX(-50%);font:500 10px var(--mono);letter-spacing:.12em;text-transform:uppercase;color:var(--mut);white-space:nowrap}
.track span::after{content:"";position:absolute;left:50%;top:22px;width:2px;height:14px;background:rgba(255,255,255,.4)}
.c2-out{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;border-radius:16px;overflow:hidden;background:var(--line)}
.c2-out div{padding:16px;background:#0d0d10}.c2-out b{display:block;font:900 1.6rem var(--display)}.c2-out span{font-size:.8rem;color:var(--mut)}
'''


def club():
    body = f'''<body id="top" class="jl-page" data-jstage>
{nav("joule-club")}<main>
<section class="wrap club-hero"{K({"x":.3,"y":-.7,"s":.4,"o":0,"glow":0,"spark":0})}>
  <div><p class="k">Joule Club</p><h1 data-split>Every can charges you back.</h1><p class="lede" style="margin-top:20px">Earn points on every can, unlock free packs and early flavors. Type your name and watch your card come to life.</p>
    <div class="fl"><label for="m-name">Name on your card</label><input id="m-name" maxlength="22" placeholder="Your name" autocomplete="name"></div>
    <div class="actions" style="margin-top:20px"><button class="btn jl-btn" id="m-join">Join free</button><a class="btn ghost" href="#tiers">See the tiers</a></div></div>
  <div class="cardz"><div class="mcard" id="mcard"><div class="mc-top"><span style="display:flex;align-items:center;gap:10px">{LOGO}JOULE CLUB</span><span class="mc-tier" id="mc-tier">Spark</span></div><span class="mc-chip"></span>
    <div class="mc-bot"><span class="mc-name" id="mc-name">Your name</span><span class="mc-pts">Points<b id="mc-pts">0</b></span></div></div></div>
</section>
<section class="jl-sec" id="tiers"{K({"x":0,"y":.62,"s":.34,"ry":2,"o":0,"glow":0,"spark":0})}>
  <div class="wrap"><p class="k">Three tiers</p><h2 style="margin-top:12px;max-width:14ch" data-split>The more you sip, the more you get.</h2>
    <div class="tiers3">
      <div class="tr glass" style="--tc:#ff2e8a"><small>0+ points</small><h3>Spark</h3><ul><li>10 points for every can</li><li>A free can on your birthday</li><li>Members-only flavor polls</li></ul></div>
      <div class="tr glass" style="--tc:#ffae12"><small>500+ points</small><h3>Surge</h3><ul><li>Everything in Spark</li><li>Free shipping on every order</li><li>New flavors a week early</li></ul></div>
      <div class="tr glass" style="--tc:#6b6dff"><small>1,500+ points</small><h3>Overcharge</h3><ul><li>Everything in Surge</li><li>A free 12-pack every season</li><li>Your name on a limited can</li></ul></div>
    </div></div>
</section>
<section class="ch"{K({"x":.27,"y":0,"s":.58,"rx":.1,"ry":-2.6,"rz":-.2,"glow":1,"spark":1,"f":2},{"x":0,"y":.26,"s":.3})}>
  <div class="wrap"><div class="col-l c2-col"><div class="c2 glass"><p class="k">Points calculator</p><h2 style="font-size:clamp(1.6rem,3vw,2.4rem)">How fast you level up.</h2>
    <label for="per" style="font-weight:600">Cans a month: <output id="per-o">20</output></label><input id="per" type="range" min="4" max="60" step="2" value="20">
    <div class="track"><i></i><span style="left:0%">Spark</span><span style="left:33.3%">Surge</span><span style="left:100%">Overcharge</span></div>
    <div class="c2-out"><div><b id="o-pts">200</b><span>points a month</span></div><div><b id="o-time">3 months</b><span>to Overcharge</span></div></div></div></div></div>
</section>
</main>
{FOOT}{SCRIPTS3D}<script>
// Joule Club: the card tilts and shines under the pointer, takes your name and your tier; the calculator fills the tier track
(() => {{
  const c = document.getElementById('mcard'), $ = id => document.getElementById(id);
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {{
    addEventListener('pointermove', e => {{ const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      const k = Math.max(0, 1 - Math.hypot(x - .5, y - .5) / 1.6);
      c.style.setProperty('--ry', ((x - .5) * 26 * k).toFixed(2) + 'deg'); c.style.setProperty('--rx', ((.5 - y) * 20 * k).toFixed(2) + 'deg');
      c.style.setProperty('--gx', (x * 100).toFixed(1) + '%'); c.style.setProperty('--gy', (y * 100).toFixed(1) + '%'); }}, {{ passive: true }});
  }} else {{ let t = 0; const loop = () => {{ t += .02; c.style.setProperty('--ry', (Math.sin(t) * 10).toFixed(2) + 'deg'); c.style.setProperty('--gx', (50 + Math.sin(t) * 40) + '%'); requestAnimationFrame(loop); }}; if (!matchMedia('(prefers-reduced-motion: reduce)').matches) loop(); }}
  $('m-name').addEventListener('input', e => {{ $('mc-name').textContent = e.target.value.trim() || 'Your name'; }});
  $('m-join').addEventListener('click', () => {{ const n = $('m-name').value.trim(); if (!n) {{ $('m-name').focus(); return; }}
    $('mc-pts').textContent = '50'; const t = document.querySelector('.toast') || Object.assign(document.createElement('div'), {{ className: 'toast' }}); document.body.append(t);
    t.textContent = 'Welcome, ' + n + '! 50 bonus points added. (Sample site: nothing was saved.)'; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2600); }});
  const per = $('per');
  const upd = () => {{ const n = +per.value, pts = n * 10, m = Math.ceil(1500 / pts); $('per-o').textContent = n; $('o-pts').textContent = pts.toLocaleString();
    $('o-time').textContent = m + (m === 1 ? ' month' : ' months'); document.querySelector('.track').style.setProperty('--tp', Math.min(100, pts * 6 / 1500 * 100 / 1) .toFixed(1) + '%'); }};
  per.addEventListener('input', upd); upd();
}})();
</script>
</body>
</html>
'''
    return head("Joule Club — Sample Energy Drink Site", "The rewards club of Joule, a fictional sparkling energy drink brand: a sample concept site built by Ziman Sites.", "#ff2e8a", CLUB_CSS) + body


# ---------------- Legal ----------------
LEGAL = [("terms", "Terms of sale", 0, ["Joule is sold to customers aged 18 and over. By placing an order you confirm that you are of age and that the details you give us are correct.", "Prices include sales tax where it applies. We can cancel an order if a price was shown wrongly, and we'll refund you in full if we do."]),
         ("shipping", "Shipping and returns", 2, ["Orders ship within 1 to 2 business days. Shipping is free on two packs or more.", "Unopened packs can be returned within 30 days for a full refund. If a can arrives damaged, send a photo and we'll replace the pack, no return needed."]),
         ("subscriptions", "Subscriptions", 4, ["Subscriptions renew every 4 weeks at 15% off. You can skip, swap flavors or cancel at any time before your next renewal date.", "We'll email you 3 days before every renewal."]),
         ("privacy", "Privacy", 5, ["We collect only what we need to deliver your order and run your account: your name, email, shipping address and order history.", "We never sell your data. You can ask us to export or delete everything we hold about you."]),
         ("caffeine", "Caffeine and safety", 1, ["Each 355 mL can contains 120 mg of caffeine. Not recommended for children, people who are pregnant or breastfeeding, or anyone sensitive to caffeine.", "Most healthy adults can have up to 400 mg of caffeine a day. We recommend no more than three cans a day."])]
LEGAL_CSS = '''
.lg-hero{padding-block:clamp(50px,9vh,100px) 30px}
.lg-hero h1{font:900 clamp(2.8rem,8vw,7rem)/.9 var(--display);text-transform:uppercase;letter-spacing:-.04em}
.lg-note{display:inline-flex;gap:10px;align-items:center;margin-top:22px;padding:9px 15px;border-radius:99px;font-size:.85rem;color:#fff;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px var(--line)}
.lg{display:grid;grid-template-columns:220px minmax(0,640px);gap:clamp(24px,5vw,70px);padding-bottom:clamp(60px,10vw,140px)}
.toc{position:sticky;top:calc(var(--navh) + 30px);align-self:start;display:grid;gap:4px}
.toc a{position:relative;padding:9px 0 9px 18px;text-decoration:none;color:var(--mut);font-weight:600;font-size:.92rem;transition:color .3s}
.toc a::before{content:"";position:absolute;left:0;top:50%;width:6px;height:6px;margin-top:-3px;border-radius:50%;background:rgba(255,255,255,.25);transition:background .3s,box-shadow .3s,transform .3s}
.toc a.on{color:#fff}.toc a.on::before{background:var(--acc);box-shadow:0 0 12px var(--acc);transform:scale(1.4)}
.toc-bar{height:3px;border-radius:3px;background:rgba(255,255,255,.1);overflow:hidden;margin-bottom:14px}
.toc-bar i{display:block;height:100%;width:calc(var(--rp,0) * 100%);background:var(--acc)}
.lg-sec{min-height:70vh;padding:clamp(30px,5vh,60px) 0;border-top:1px solid var(--line);scroll-margin-top:calc(var(--navh) + 10px)}
.lg-sec small{font:500 11px var(--mono);letter-spacing:.18em;text-transform:uppercase;color:var(--acc)}
.lg-sec h2{font-size:clamp(1.8rem,3.6vw,3rem);text-transform:uppercase;margin:10px 0 20px}
.lg-sec p{color:rgba(255,255,255,.78);max-width:58ch;margin-bottom:14px;font-size:1.02rem}
.lg-warn{margin-top:20px;padding:22px 24px;border-radius:20px;background:linear-gradient(120deg,rgba(255,74,31,.2),rgba(255,174,18,.12));box-shadow:inset 0 0 0 1px rgba(255,120,60,.45);display:flex;gap:16px;align-items:center}
.lg-warn b{font:900 2.2rem/1 var(--display);color:#ffae12}
@media (max-width:860px){.lg{grid-template-columns:1fr}.toc{position:static;grid-template-columns:repeat(2,minmax(0,1fr))}.lg-sec{min-height:0}}
'''


def legal():
    toc = "".join(f'<a href="#{i}">{t}</a>' for i, t, f, ps in LEGAL)
    secs = ""
    for n, (i, t, f, ps) in enumerate(LEGAL):
        extra = '<div class="lg-warn"><b>120 mg</b><span>of caffeine in every can. Three cans a day at most.</span></div>' if i == "caffeine" else ""
        secs += f'<section class="lg-sec" id="{i}"{K({"x":.36,"y":0,"s":.42,"rx":.08,"ry":-1.2 * (n + 1),"rz":-.12 if n % 2 else .12,"glow":.6,"spark":.4,"f":f},{"o":0})}><small>{n + 1:02d}</small><h2>{t}</h2>' + "".join(f"<p>{p}</p>" for p in ps) + extra + "</section>"
    body = f'''<body id="top" class="jl-page" data-jstage>
{nav("joule-legal")}<main>
<section class="wrap lg-hero"{K({"x":.3,"y":-.04,"s":.5,"rx":.1,"ry":.3,"rz":-.2,"glow":.8,"spark":.5,"f":0},{"o":0})}><p class="k">Legal</p><h1 data-split>The fine print.</h1><p class="lg-note">Sample text for a fictional brand. These are not real terms.</p></section>
<div class="wrap lg"><nav class="toc" aria-label="On this page"><div class="toc-bar"><i></i></div>{toc}</nav><div>{secs}</div></div>
</main>
{FOOT}{SCRIPTS3D}<script>
// Legal: the contents list follows your reading, with a progress bar
(() => {{
  const secs = [...document.querySelectorAll('.lg-sec')], links = [...document.querySelectorAll('.toc a')], bar = document.querySelector('.toc-bar');
  const upd = () => {{ let on = 0; secs.forEach((s, i) => {{ if (s.getBoundingClientRect().top < innerHeight * .45) on = i; }}); links.forEach((a, i) => a.classList.toggle('on', i === on));
    const w = document.querySelector('.lg'), r = w.getBoundingClientRect(); bar.style.setProperty('--rp', Math.min(1, Math.max(0, (innerHeight * .5 - r.top) / r.height)).toFixed(3)); }};
  addEventListener('scroll', upd, {{ passive: true }}); upd();
}})();
</script>
</body>
</html>
'''
    return head("Joule Legal — Sample Energy Drink Site", "The legal page of Joule, a fictional sparkling energy drink brand: a sample concept site built by Ziman Sites.", "#ff2e8a", LEGAL_CSS) + body


# ---------------- the home page keeps the same menu and footer ----------------
def update_home():
    p = ROOT / "src/samples/joule.html"; s = p.read_text()
    a = s.index('<header class="nav">'); b = s.index('</nav>', s.index('<nav class="drawer"')) + len('</nav>')
    s = s[:a] + nav("joule").rstrip("\n").replace('<a class="jl-brand" href="{{S:joule}}" aria-label="Joule home">', '<a class="brand" href="#top" aria-label="Joule home">') + s[b:]
    a = s.index('<footer class="jl-foot">'); b = s.index('</footer>') + len('</footer>')
    s = s[:a] + FOOT.rstrip("\n") + s[b:]
    p.write_text(s)


for name, fn in [("joule-shop", shop), ("joule-lab", lab), ("joule-story", story), ("joule-club", club), ("joule-contact", contact), ("joule-legal", legal)]:
    (ROOT / "src" / "samples" / f"{name}.html").write_text(fn())
    print("wrote", name)
update_home()
print("updated joule (menu, footer)")
