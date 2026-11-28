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
PAGES = [("joule", "Flavors"), ("joule-shop", "Shop"), ("joule-story", "Our story"), ("joule-contact", "Contact")]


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
    return f'''<header class="nav"><div class="demo-strip"><span><b>Demo</b> · <i class="ds-x">This is a 4-page website, built </i>by Ziman Sites for <b>$994</b></span><a href="{{{{HOME}}}}portfolio">← Back<i class="ds-x"> to Ziman Sites</i></a></div><div class="wrap nav-in">
  <a class="jl-brand" href="{{{{S:joule}}}}" aria-label="Joule home">{LOGO}<span>JOULE</span></a>
  <nav aria-label="Main"><ul class="links">{links}</ul></nav>
  <div class="actions"><button class="jl-cartbtn" data-cart-open aria-label="Open cart">{BAG}<span class="jl-cart-n">0</span></button><a class="btn sm" href="{{{{S:joule-shop}}}}">Shop</a><button class="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span></button></div>
</div></header>
<nav class="drawer" aria-label="Mobile">{drawer}<a class="btn" href="{{{{S:joule-shop}}}}">Shop</a></nav>
'''


FOOT = f'''<footer class="jl-foot"><div class="wrap">
  <div><a class="jl-brand" href="{{{{S:joule}}}}" aria-label="Joule home">{LOGO}<span>JOULE</span></a><p>Sparkling energy in six flavors.<br>120 mg caffeine, 2 g sugar, no crash.</p></div>
  <div><h3>Shop</h3><ul><li><a href="{{{{S:joule-shop}}}}">All flavors</a></li><li><a href="{{{{S:joule-shop}}}}#variety">Variety pack</a></li><li><a href="{{{{S:joule-shop}}}}#mix">Build a mix</a></li></ul></div>
  <div><h3>Joule</h3><ul><li><a href="{{{{S:joule-story}}}}">Our story</a></li><li><a href="{{{{S:joule-contact}}}}">Contact</a></li><li><a href="{{{{S:joule}}}}#faq">FAQ</a></li></ul></div>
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


# ---------------- Our story ----------------
STORY_CSS = '''
.st-hero{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);align-items:center;gap:30px;min-height:calc(100svh - var(--navh) - 40px)}
.st-hero h1{max-width:9ch}
.st-can{position:relative;height:clamp(340px,62vh,640px);display:grid;place-items:center}
.st-can img{height:clamp(300px,54vh,560px);width:auto;filter:drop-shadow(0 50px 50px rgba(0,0,0,.7));transform:rotate(calc(-8deg + var(--sy,0) * 18deg)) translateY(calc(var(--sy,0) * -40px));transition:transform .1s linear}
.st-can::before{content:"";position:absolute;inset:12% 6%;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--acc) 55%,transparent),transparent);filter:blur(30px)}
@media (max-width:820px){.st-hero{grid-template-columns:1fr;min-height:0}.st-can{height:360px}.st-can img{height:330px}}
.big-q{font:800 clamp(1.6rem,3.6vw,3rem)/1.18 var(--display);letter-spacing:-.025em;max-width:24ch;text-transform:none}
.big-q em{font-style:normal;color:var(--acc)}
.math{display:grid;grid-template-columns:repeat(5,auto);justify-content:start;align-items:center;gap:clamp(10px,2vw,26px);margin-top:40px}
.math div{display:grid;gap:4px}
.math b{font:900 clamp(2.4rem,6vw,5.4rem)/1 var(--display);letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.math small{font:500 11px var(--mono);letter-spacing:.16em;text-transform:uppercase;color:var(--mut)}
.math i{font:300 clamp(1.6rem,3vw,2.6rem) var(--body);font-style:normal;color:var(--mut)}
.math .res b{color:var(--acc)}
@media (max-width:620px){.math{grid-template-columns:auto auto auto}.math i:nth-of-type(2){display:none}.math .res{grid-column:1 / -1}}
.calc{margin-top:46px;padding:26px;border-radius:24px;background:rgba(255,255,255,.035);box-shadow:inset 0 0 0 1px var(--line);display:grid;gap:18px;max-width:760px}
.calc label{display:flex;justify-content:space-between;font-weight:600}
.calc input{width:100%;accent-color:var(--acc)}
.calc-out{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;border-radius:16px;overflow:hidden;background:var(--line)}
.calc-out div{padding:16px;background:#0d0d10}
.calc-out b{display:block;font:800 1.5rem var(--display);font-variant-numeric:tabular-nums}
.calc-out span{font-size:.8rem;color:var(--mut)}
.calc-note{font-size:.85rem;color:var(--mut)}
.calc-note.warn{color:#ffb15c}
.ings{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:40px}
@media (max-width:980px){.ings{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:520px){.ings{grid-template-columns:1fr}}
.ing{padding:26px 22px;border-radius:24px;background:rgba(255,255,255,.035);box-shadow:inset 0 0 0 1px var(--line);display:grid;gap:10px;align-content:start}
.ing svg{width:40px;height:40px;fill:none;stroke:var(--acc);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.ing h3{font:800 1.05rem var(--display);text-transform:uppercase}
.ing p{color:var(--mut);font-size:.92rem}
.ing small{font:500 11px var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--acc)}
.steps3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:40px;counter-reset:s}
@media (max-width:820px){.steps3{grid-template-columns:1fr}}
.steps3 div{position:relative;padding:28px 24px;border-top:2px solid var(--acc);background:linear-gradient(180deg,rgba(255,255,255,.04),transparent)}
.steps3 div::before{counter-increment:s;content:"0" counter(s);display:block;font:900 2.6rem/1 var(--display);color:var(--acc);margin-bottom:16px}
.steps3 h3{font:800 1.1rem var(--display);text-transform:uppercase;margin-bottom:8px}
.steps3 p{color:var(--mut)}
.can-sec{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(30px,6vw,80px);align-items:center}
.can-sec .imgs{display:flex;justify-content:center;gap:4%;height:clamp(320px,50vh,520px)}
.can-sec .imgs img{height:100%;width:auto;filter:drop-shadow(0 30px 30px rgba(0,0,0,.6))}
@media (max-width:820px){.can-sec{grid-template-columns:1fr}.can-sec .imgs{height:320px}}
.can-sec ul{list-style:none;padding:0;margin:24px 0 0;display:grid;gap:14px}
.can-sec li{display:grid;grid-template-columns:auto minmax(0,1fr);gap:14px;color:var(--mut)}
.can-sec li b{color:var(--fg);display:block}
.can-sec li::before{content:"";width:10px;height:10px;margin-top:7px;border-radius:50%;background:var(--acc);box-shadow:0 0 12px var(--acc)}
.st-cta{text-align:center;display:grid;justify-items:center;gap:20px}
.st-cta h2{max-width:14ch}
'''


def story():
    ings = [("Yerba mate", "Caffeine", "A South American holly leaf, brewed for its caffeine. Steady, not sharp.", '<path d="M6 20C6 10 12 5 20 4c0 8-5 15-14 16z"/><path d="M6 20c3-5 7-9 11-12"/>'),
            ("Green tea", "Caffeine + L-theanine", "Brings its own L-theanine, the calm half of the no-crash pair.", '<path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M9 3c0 2 2 2 2 4"/>'),
            ("Monk fruit", "Sweetness", "A small melon about 200 times sweeter than sugar, so we need very little.", '<circle cx="12" cy="13" r="7"/><path d="M12 6c0-2 1-3 3-3"/><path d="M9 11c1-1 2-1.5 3-1.5"/>'),
            ("Sea salt + minerals", "Electrolytes", "Magnesium, potassium and a pinch of salt, the same minerals you sweat out.", '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M12 11v6M9 14h6"/>')]
    ing = "".join(f'<div class="ing rv"><svg viewBox="0 0 24 24" aria-hidden="true">{svg}</svg><small>{tag}</small><h3>{n}</h3><p>{p}</p></div>' for n, tag, p, svg in ings)
    body = f'''<body id="top" class="jl-page">
{nav("joule-story")}<main>
<section class="wrap jl-hero st-hero">
  <div><p class="k">Our story</p><h1>Energy, measured.</h1><p class="lede">We wanted the lift of an energy drink without the sugar crash and the mystery ingredients. So we started with the science, and named the drink after it.</p></div>
  <div class="st-can" aria-hidden="true"><img src="{{{{ASSETS}}}}joule/dragon-fruit-tilt.webp" alt="" width="300" height="700"></div>
</section>
<section class="jl-sec" style="border-top:1px solid var(--line)">
  <div class="wrap">
    <p class="k">Why "Joule"</p>
    <h2 class="big-q" style="margin-top:18px">The joule is how scientists measure energy. <em>So we measured ours.</em></h2>
    <div class="math rv" aria-label="15 calories times 4.184 equals 63 kilojoules">
      <div><b>15</b><small>Calories a can</small></div><i>×</i><div><b>4.184</b><small>kJ per calorie</small></div><i>=</i><div class="res"><b>63 kJ</b><small>Food energy a can</small></div>
    </div>
    <div class="calc rv">
      <label for="cans"><span>Cans in a day</span><output id="cans-o">1 can</output></label>
      <input id="cans" type="range" min="1" max="4" value="1">
      <div class="calc-out"><div><b id="o-kj">63</b><span>kJ of food energy</span></div><div><b id="o-mg">120</b><span>mg of caffeine</span></div><div><b id="o-g">2</b><span>g of sugar</span></div></div>
      <p class="calc-note" id="o-note">Most healthy adults can have up to 400 mg of caffeine a day. One can is 120 mg.</p>
    </div>
  </div>
</section>
<section class="jl-sec" style="border-top:1px solid var(--line)">
  <div class="wrap"><p class="k">What's inside</p><h2 style="margin-top:14px;max-width:16ch">Four things doing the work.</h2><div class="ings">{ing}</div></div>
</section>
<section class="jl-sec" style="border-top:1px solid var(--line)">
  <div class="wrap"><p class="k">How it's made</p><h2 style="margin-top:14px;max-width:16ch">Brewed, not mixed from powder.</h2>
    <div class="steps3"><div class="rv"><h3>Brew</h3><p>Yerba mate and green tea are steeped in filtered water, like a big pot of tea.</p></div><div class="rv"><h3>Blend</h3><p>Real fruit juice, botanicals, monk fruit and minerals go in. Nothing artificial.</p></div><div class="rv"><h3>Can</h3><p>Lightly carbonated and sealed cold in 355 mL aluminum cans.</p></div></div></div>
</section>
<section class="jl-sec" style="border-top:1px solid var(--line)">
  <div class="wrap can-sec">
    <div class="imgs" aria-hidden="true"><img src="{{{{ASSETS}}}}joule/blood-orange-front.webp" alt="" loading="lazy"><img src="{{{{ASSETS}}}}joule/blood-orange-back.webp" alt="" loading="lazy"></div>
    <div><p class="k">The can</p><h2 style="margin-top:14px">Nothing to hide on the back.</h2>
      <ul><li><span><b>A full nutrition panel</b>Printed big enough to read, on every can.</span></li><li><span><b>Caffeine on the front</b>120 mg, right next to the name. No guessing.</span></li><li><span><b>Endlessly recyclable</b>Aluminum can be melted down and made into new cans again and again.</span></li></ul></div>
  </div>
</section>
<section class="jl-sec" style="border-top:1px solid var(--line)">
  <div class="wrap st-cta"><p class="k">Ready?</p><h2>Find your flavor.</h2><div class="actions" style="justify-content:center"><a class="btn jl-btn" href="{{{{S:joule-shop}}}}">Shop all six</a><a class="btn ghost" href="{{{{S:joule}}}}">See them in 3D</a></div></div>
</section>
</main>
{FOOT}{SCRIPTS}<script>
// Our story: the can turns a little as you scroll, and the daily calculator
(() => {{
  const img = document.querySelector('.st-can');
  if (img && !matchMedia('(prefers-reduced-motion: reduce)').matches) {{ let raf = 0;
    addEventListener('scroll', () => {{ if (raf) return; raf = requestAnimationFrame(() => {{ raf = 0; img.style.setProperty('--sy', Math.min(1, scrollY / innerHeight).toFixed(3)); }}); }}, {{ passive: true }}); }}
  const r = document.getElementById('cans'), $ = id => document.getElementById(id);
  const upd = () => {{ const n = +r.value; $('cans-o').textContent = n + (n > 1 ? ' cans' : ' can'); $('o-kj').textContent = 63 * n; $('o-mg').textContent = 120 * n; $('o-g').textContent = 2 * n;
    const note = $('o-note'); note.classList.toggle('warn', n > 3);
    note.textContent = n > 3 ? 'That is ' + 120 * n + ' mg of caffeine, over the 400 mg a day most adults should stay under. Three cans is the most we recommend.' : 'Most healthy adults can have up to 400 mg of caffeine a day. ' + (n > 1 ? n + ' cans is ' + 120 * n + ' mg.' : 'One can is 120 mg.'); }};
  r.addEventListener('input', upd); upd();
}})();
</script>
</body>
</html>
'''
    return head("Joule Story — Sample Energy Drink Site", "The story page of Joule, a fictional sparkling energy drink brand: a sample concept site built by Ziman Sites.", "#ffae12", STORY_CSS) + body


# ---------------- Contact ----------------
CONTACT_CSS = '''
.ct{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:clamp(24px,5vw,70px);align-items:start;padding-bottom:clamp(70px,9vw,120px)}
@media (max-width:900px){.ct{grid-template-columns:1fr}}
.ct-form{padding:clamp(22px,3vw,34px);border-radius:28px;background:rgba(255,255,255,.035);box-shadow:inset 0 0 0 1px var(--line);display:grid;gap:16px}
.tabs{display:flex;flex-wrap:wrap;gap:6px;padding:5px;border-radius:99px;background:rgba(255,255,255,.05);justify-self:start}
.tabs button{padding:10px 16px;border:0;border-radius:99px;cursor:pointer;font:600 14px var(--body);color:var(--mut);background:transparent;transition:background .25s,color .25s}
.tabs button[aria-selected=true]{background:#fff;color:#09090b}
.fl{display:grid;gap:7px}
.fl label{font:600 .85rem var(--body)}
.fl input,.fl textarea,.fl select{width:100%;padding:14px 16px;border:0;border-radius:14px;font:500 15px var(--body);color:var(--fg);background:rgba(0,0,0,.3);box-shadow:inset 0 0 0 1px var(--line);transition:box-shadow .2s}
.fl textarea{min-height:130px;resize:vertical}
.fl input:focus,.fl textarea:focus,.fl select:focus{outline:none;box-shadow:inset 0 0 0 1.5px var(--acc)}
.two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}
@media (max-width:560px){.two{grid-template-columns:1fr}}
.only{display:none}
.ct-form[data-tab=wholesale] .only.wh,.ct-form[data-tab=press] .only.pr{display:grid}
.ct-form .btn{justify-self:start}
.ct-side{display:grid;gap:14px}
.ct-card{padding:24px;border-radius:24px;background:rgba(255,255,255,.035);box-shadow:inset 0 0 0 1px var(--line)}
.ct-card h3{font:800 1rem var(--display);text-transform:uppercase;margin-bottom:8px}
.ct-card p{color:var(--mut);font-size:.94rem}
.ct-can{height:clamp(240px,34vh,360px);display:flex;justify-content:center;gap:2%;align-items:end;position:relative}
.ct-can img{height:100%;width:auto;filter:drop-shadow(0 30px 30px rgba(0,0,0,.6));animation:ctF 6s ease-in-out infinite}
.ct-can img:nth-child(2){height:88%;animation-delay:1.2s}
@keyframes ctF{50%{translate:0 -10px}}
@media (prefers-reduced-motion:reduce){.ct-can img{animation:none}}
.ct-card details{border-top:1px solid var(--line)}
.ct-card summary{cursor:pointer;padding:14px 0;font-weight:600;list-style:none;display:flex;justify-content:space-between}
.ct-card summary::after{content:"+";color:var(--acc);font-size:1.2rem}
.ct-card details[open] summary::after{content:"−"}
.ct-card details p{padding-bottom:14px}
'''


def contact():
    body = f'''<body id="top" class="jl-page">
{nav("joule-contact")}<main>
<section class="wrap jl-hero"><p class="k">Contact</p><h1>Say hello.</h1><p class="lede">Questions about an order, stocking Joule in your store, or writing about us. A real person reads every message.</p></section>
<section class="wrap ct">
  <form class="ct-form" data-tab="help" novalidate>
    <div class="tabs" role="tablist" aria-label="What is this about?"><button type="button" role="tab" aria-selected="true" data-t="help">Order help</button><button type="button" role="tab" aria-selected="false" data-t="wholesale">Wholesale</button><button type="button" role="tab" aria-selected="false" data-t="press">Press</button></div>
    <div class="two"><div class="fl"><label for="c-name">Your name</label><input id="c-name" required autocomplete="name"></div><div class="fl"><label for="c-mail">Email</label><input id="c-mail" type="email" required autocomplete="email"></div></div>
    <div class="fl only wh"><label for="c-store">Store or business name</label><input id="c-store"></div>
    <div class="two only wh"><div class="fl"><label for="c-city">City</label><input id="c-city"></div><div class="fl"><label for="c-loc">Locations</label><select id="c-loc"><option>1</option><option>2 to 5</option><option>6 to 20</option><option>More than 20</option></select></div></div>
    <div class="fl only pr"><label for="c-out">Publication</label><input id="c-out"></div>
    <div class="fl"><label for="c-msg">Message</label><textarea id="c-msg" required></textarea></div>
    <button class="btn jl-btn" type="submit">Send message</button>
  </form>
  <aside class="ct-side">
    <div class="ct-can" aria-hidden="true"><img src="{{{{ASSETS}}}}joule/honeydew-mint-tilt.webp" alt="" loading="lazy"><img src="{{{{ASSETS}}}}joule/blueberry-lavender-tilt.webp" alt="" loading="lazy"></div>
    <div class="ct-card"><h3>Reply time</h3><p>Within one business day, Monday to Friday.</p></div>
    <div class="ct-card"><h3>Quick answers</h3>
      <details><summary>Where's my order?</summary><p>Orders ship in 1 to 2 business days. Your tracking link comes by email as soon as it leaves.</p></details>
      <details><summary>Can I change my subscription?</summary><p>Yes. Skip a month, swap flavors or cancel from your account, any time.</p></details>
      <details><summary>A can arrived dented</summary><p>Send us a photo with this form and we'll ship a new pack.</p></details>
    </div>
  </aside>
</section>
</main>
{FOOT}{SCRIPTS}<script>
// Contact: the form changes with the topic; sending only shows a note (this is a demo)
(() => {{
  const f = document.querySelector('.ct-form'), tabs = [...f.querySelectorAll('[role=tab]')];
  tabs.forEach(t => t.addEventListener('click', () => {{ tabs.forEach(x => x.setAttribute('aria-selected', String(x === t))); f.dataset.tab = t.dataset.t; }}));
  f.addEventListener('submit', e => {{ const bad = [...f.querySelectorAll('[required]')].find(i => !i.value.trim() || (i.type === 'email' && !/^\\S+@\\S+\\.\\S+$/.test(i.value)));
    if (bad) {{ e.preventDefault(); bad.focus(); bad.style.boxShadow = 'inset 0 0 0 1.5px #ff6b6b'; setTimeout(() => bad.style.boxShadow = '', 1600); }} }});
}})();
</script>
</body>
</html>
'''
    return head("Joule Contact — Sample Energy Drink Site", "The contact page of Joule, a fictional sparkling energy drink brand: a sample concept site built by Ziman Sites.", "#2fe3a8", CONTACT_CSS) + body


for name, fn in [("joule-shop", shop), ("joule-story", story), ("joule-contact", contact)]:
    (ROOT / "src" / "samples" / f"{name}.html").write_text(fn())
    print("wrote", name)
