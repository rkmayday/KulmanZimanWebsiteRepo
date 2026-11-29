# LAMENEE (Brandon Goldberg): free landing page preview -> static/preview/lamenee.html (noindex).
# Brand: black, white and the cream of their logo. Copy is from Brandon's own "About LAMENEE" text (Nov 29, 2026).
# No stats, clients or testimonials: none were given. The contact form is a preview (not connected yet).
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "static/preview/lamenee.html"

TALENT = ["Content creators", "Influencers", "Comedians", "Models", "Actors", "Photographers", "Videographers", "Drone operators",
          "Video editors", "Street interviewers", "Scriptwriters", "TikTok LIVE hosts", "Creative directors", "Social media managers",
          "Podcast studio", "Production equipment"]
STEPS = [("Strategy", "We learn your business and map out what your social media should do for it."),
         ("Brainstorm", "Ideas, formats and series built around your brand and your audience."),
         ("Scripting", "Our scriptwriters turn the ideas into shoots that are ready to film."),
         ("Talent", "Creators, comedians, models, actors or interviewers, matched to the brief."),
         ("Filming", "Photo, video, drone and podcast production with our own equipment."),
         ("Editing", "Our editors cut every piece for the platform it is going to."),
         ("Publishing", "Posted, scheduled and managed on your accounts."),
         ("Analytics", "We track what performs and feed it back into the next round.")]
ROT = ["strategy", "scripts", "talent", "filming", "editing", "posting", "analytics"]

chips = "".join(f'<button type="button" class="chip{" on" if i in (0, 6, 8) else ""}" aria-pressed="{"true" if i in (0, 6, 8) else "false"}">{t}</button>' for i, t in enumerate(TALENT))
steps = "".join(f'<li class="st" style="--i:{i}"><span class="sn">{i + 1:02d}</span><h3>{t}</h3><p>{d}</p></li>' for i, (t, d) in enumerate(STEPS))
marq = "".join(f"<span>{t}</span><i></i>" for t in TALENT[:14])

HTML = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>LAMENEE | We Bring Your Brand To Life</title>
<meta name="robots" content="noindex, nofollow">
<meta name="description" content="LAMENEE is a full service social media marketing, creative production and talent agency. You run your business. We handle your social media.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@300;400;500&display=swap">
<style>
:root{{--cream:#f6efe8;--cream2:#efe5da;--ink:#0b0b0b;--mut:#6d655e;--line:rgba(11,11,11,.12);--serif:"Cormorant Garamond",Georgia,serif;--sans:Jost,system-ui,-apple-system,sans-serif}}
*{{box-sizing:border-box}}html{{-webkit-text-size-adjust:100%}}
body{{margin:0;background:var(--cream);color:var(--ink);font:400 17px/1.6 var(--sans);overflow-x:clip}}
img{{max-width:100%;display:block}}a{{color:inherit}}
.wrap{{width:min(1180px,100%);margin:0 auto;padding-inline:max(22px,env(safe-area-inset-left)) max(22px,env(safe-area-inset-right))}}
.k{{font:500 11px/1 var(--sans);letter-spacing:.32em;text-transform:uppercase;color:var(--mut)}}
h1,h2,h3{{font-family:var(--serif);font-weight:300;letter-spacing:-.01em;margin:0;text-wrap:balance}}
h2{{font-size:clamp(2.4rem,5.4vw,4.6rem);line-height:1}}
h2 em,h1 em{{font-style:italic}}
.btn{{display:inline-flex;align-items:center;gap:12px;padding:16px 26px;border-radius:999px;background:var(--ink);color:var(--cream);text-decoration:none;font:500 13px var(--sans);letter-spacing:.16em;text-transform:uppercase;border:0;cursor:pointer;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s}}
.btn:hover{{transform:translateY(-3px);box-shadow:0 18px 40px -18px rgba(0,0,0,.6)}}
.btn.ghost{{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}}
.rv{{opacity:0;transform:translateY(28px);transition:opacity 1s cubic-bezier(.2,.8,.2,1),transform 1s cubic-bezier(.2,.8,.2,1)}}.rv.in{{opacity:1;transform:none}}
/* nav */
.nav{{position:fixed;inset:0 0 auto;z-index:50;padding-top:env(safe-area-inset-top);background:rgba(246,239,232,.72);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);transition:background .4s}}
.nav .wrap{{display:flex;align-items:center;justify-content:space-between;height:78px}}
.nav img{{height:15px;width:auto}}
.nav ul{{display:flex;gap:30px;list-style:none;margin:0;padding:0;font:500 12px var(--sans);letter-spacing:.2em;text-transform:uppercase}}
.nav ul a{{text-decoration:none;opacity:.7;transition:opacity .2s}}.nav ul a:hover{{opacity:1}}
.nav.solid{{background:rgba(246,239,232,.85);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}}
@media (max-width:760px){{.nav ul{{display:none}}}}
/* hero: a tilted wall of vertical videos (their kind of work) streams past; the wordmark sits in a pool of light in front.
   Scrolling flattens the wall and flies into the middle screen, then the page carries on. */
.hero{{height:230svh;position:relative}}
.hero .pin{{position:sticky;top:0;height:100svh;overflow:hidden;display:grid;place-items:center}}
.wall{{position:absolute;inset:-30% -20%;display:flex;gap:clamp(12px,1.6vw,22px);justify-content:center;perspective:1400px;
  transform:rotateX(calc(28deg * (1 - var(--p,0)))) rotateZ(calc(-11deg * (1 - var(--p,0)))) scale(calc(1.05 + var(--p,0) * 1.6));transform-origin:50% 45%}}
.col{{display:flex;flex-direction:column;gap:clamp(12px,1.6vw,22px);width:clamp(120px,13vw,190px);flex:none;animation:col 38s linear infinite}}
.col:nth-child(even){{animation-direction:reverse;margin-top:-12%}}
@keyframes col{{to{{transform:translateY(-50%)}}}}
.reel{{position:relative;aspect-ratio:9/16;border-radius:18px;overflow:hidden;flex:none;background:var(--bg);color:var(--fg);box-shadow:0 30px 60px -30px rgba(0,0,0,.55)}}
.reel::before{{content:"";position:absolute;inset:0;background:radial-gradient(120% 70% at 30% 20%,rgba(255,255,255,.18),transparent 60%),repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 1px,transparent 1px 3px)}}
.reel .w{{position:absolute;left:12px;right:12px;top:42%;font:300 clamp(1.15rem,1.9vw,1.7rem)/1 var(--serif);font-style:italic}}
.reel .t{{position:absolute;left:12px;top:12px;font:500 9px var(--sans);letter-spacing:.22em;text-transform:uppercase;opacity:.75;display:flex;gap:6px;align-items:center}}
.reel .t.rec::before{{content:"";width:6px;height:6px;border-radius:50%;background:#ff3b30;box-shadow:0 0 8px #ff3b30;animation:blink 1.4s infinite}}
.reel .ic{{position:absolute;right:10px;bottom:14px;display:grid;gap:12px}}
.reel .ic svg{{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.6;opacity:.85}}
.reel .bar{{position:absolute;left:12px;right:40px;bottom:16px;height:2px;background:currentColor;opacity:.25;border-radius:2px}}
.reel .bar i{{display:block;height:100%;width:40%;background:currentColor;animation:pl 6s linear infinite}}
@keyframes pl{{from{{width:0}}to{{width:100%}}}}
.veil{{position:absolute;inset:0;pointer-events:none;background:radial-gradient(58% 40% at 50% 50%,var(--cream) 0%,rgba(246,239,232,.97) 52%,rgba(246,239,232,.55) 76%,rgba(246,239,232,0) 100%);opacity:calc(1 - var(--p,0) * 1.6)}}
@media (max-width:760px){{.veil{{background:radial-gradient(95% 34% at 50% 50%,var(--cream) 0%,rgba(246,239,232,.97) 60%,rgba(246,239,232,.5) 84%,rgba(246,239,232,0) 100%)}}}}
.hero .front{{position:relative;z-index:2;text-align:center;opacity:calc(1 - var(--p,0) * 2.2);transform:translateY(calc(var(--p,0) * -60px))}}
.hero .mark{{width:min(720px,84vw);height:auto;margin:0 auto;clip-path:inset(0 50% 0 50%);animation:open 1.6s .3s cubic-bezier(.7,0,.2,1) forwards}}
@keyframes open{{to{{clip-path:inset(0 0 0 0)}}}}
.hero .tag{{margin:26px 0 0;font:300 clamp(1.7rem,3.6vw,2.8rem)/1.15 var(--serif);font-style:italic;opacity:0;animation:up 1s 1.5s forwards}}
.hero .line{{margin:16px auto 0;font:400 clamp(1rem,1.7vw,1.25rem)/1.4 var(--sans);letter-spacing:.01em;color:var(--mut);opacity:0;animation:up 1s 1.8s forwards}}
.hero .line b{{color:var(--ink);font:400 1.35em var(--serif);font-style:italic;display:inline-block;transition:opacity .3s,transform .3s}}
.hero .line b.swap{{opacity:0;transform:translateY(8px)}}
.hero .acts{{margin-top:34px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap;opacity:0;animation:up 1s 2.05s forwards}}
@keyframes up{{from{{opacity:0;transform:translateY(16px)}}to{{opacity:1;transform:none}}}}
.cue{{position:absolute;left:50%;bottom:calc(26px + env(safe-area-inset-bottom));translate:-50% 0;width:1px;height:46px;background:linear-gradient(var(--ink),transparent);animation:drip 2s infinite;z-index:2;opacity:calc(1 - var(--p,0) * 3)}}
@keyframes drip{{0%{{transform:scaleY(0);transform-origin:top}}50%{{transform:scaleY(1);transform-origin:top}}51%{{transform-origin:bottom}}100%{{transform:scaleY(0);transform-origin:bottom}}}}
@media (max-width:760px){{.col{{width:30vw}}.wall{{inset:-20% -60%}}.hero .acts .btn{{padding:14px 22px}}}}
/* talent marquee */
.marq{{background:var(--ink);color:var(--cream);overflow:hidden;padding:26px 0;white-space:nowrap}}
.marq .tr{{display:inline-flex;align-items:center;gap:34px;animation:mq 42s linear infinite;padding-right:34px}}
.marq span{{font:300 clamp(1.6rem,3vw,2.4rem) var(--serif);font-style:italic}}
.marq i{{width:7px;height:7px;border-radius:50%;background:var(--cream);opacity:.5}}
@keyframes mq{{to{{transform:translateX(-100%)}}}}
/* numbers: true facts about LAMENEE (no invented results), counted up as they arrive; then "Trusted by" with Novig */
.nums{{background:var(--ink);color:var(--cream);padding:110px 0 100px}}
.nums .k{{color:rgba(246,239,232,.55)}}
.ng{{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;margin-top:50px;border-top:1px solid rgba(246,239,232,.14)}}
.nb{{padding:34px 26px 10px 0;border-right:1px solid rgba(246,239,232,.1)}}
.nb:last-child{{border-right:0}}
.nb b{{display:block;font:300 clamp(4rem,9vw,7.5rem)/.9 var(--serif);letter-spacing:-.03em}}
.nb span{{display:block;margin-top:14px;font:400 15px/1.4 var(--sans);color:rgba(246,239,232,.68);max-width:18ch}}
.trust{{display:flex;align-items:center;gap:28px;margin-top:70px;padding-top:34px;border-top:1px solid rgba(246,239,232,.14);flex-wrap:wrap}}
.trust .k{{margin:0}}
.trust .logo{{font:500 clamp(1.6rem,3vw,2.2rem)/1 var(--sans);letter-spacing:.32em;text-transform:uppercase;opacity:.9}}
@media (max-width:860px){{.ng{{grid-template-columns:repeat(2,minmax(0,1fr))}}.nb:nth-child(2){{border-right:0}}}}
/* philosophy */
.phil{{padding:150px 0 120px}}
.phil .big{{font:300 clamp(2.2rem,5vw,4.4rem)/1.08 var(--serif);max-width:20ch;margin:22px 0 0}}
.phil .big span{{opacity:.16;transition:opacity .4s}}.phil .big span.on{{opacity:1}}
.phil p.s{{max-width:560px;color:var(--mut);margin:34px 0 0}}
/* build your crew */
.crew{{background:var(--cream2);padding:120px 0}}
.crew .g{{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:clamp(30px,5vw,70px);align-items:start;margin-top:46px}}
.chips{{display:flex;flex-wrap:wrap;gap:10px}}
.chip{{font:500 14px var(--sans);padding:12px 18px;border-radius:999px;border:1px solid var(--line);background:transparent;color:var(--ink);cursor:pointer;transition:background .3s,color .3s,border-color .3s,transform .3s}}
.chip:hover{{transform:translateY(-2px);border-color:var(--ink)}}
.chip.on{{background:var(--ink);color:var(--cream);border-color:var(--ink)}}
.card{{background:var(--ink);color:var(--cream);border-radius:26px;padding:34px;position:sticky;top:110px;box-shadow:0 40px 80px -40px rgba(0,0,0,.6)}}
.card .k{{color:rgba(246,239,232,.55)}}
.card .n{{font:300 clamp(4rem,8vw,6rem)/1 var(--serif);margin:14px 0 4px}}
.card ul{{list-style:none;margin:20px 0 0;padding:0;display:grid;gap:8px;max-height:260px;overflow:auto}}
.card li{{display:flex;justify-content:space-between;gap:12px;padding-bottom:8px;border-bottom:1px solid rgba(246,239,232,.12);font-size:15px;animation:li .5s cubic-bezier(.2,.8,.2,1)}}
.card li small{{opacity:.5;font-size:11px;letter-spacing:.18em;text-transform:uppercase;align-self:center}}
@keyframes li{{from{{opacity:0;transform:translateX(-10px)}}}}
.card .one{{margin-top:22px;font:300 1.3rem/1.3 var(--serif);font-style:italic}}
@media (max-width:860px){{.crew .g{{grid-template-columns:1fr}}.card{{position:relative;top:0}}}}
/* process: a rail fills as you scroll and each step lights up */
.proc{{padding:130px 0}}
.steps{{list-style:none;margin:56px 0 0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;position:relative}}
.steps::before{{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:var(--line)}}
.steps::after{{content:"";position:absolute;left:0;top:0;height:1px;background:var(--ink);width:calc(var(--p,0) * 100%);transition:width .2s linear}}
.st{{padding:30px 26px 34px 0;opacity:.28;transition:opacity .6s}}.st.on{{opacity:1}}
.st .sn{{font:500 11px var(--sans);letter-spacing:.24em;color:var(--mut)}}
.st h3{{font-size:2rem;margin:10px 0 8px}}.st p{{margin:0;color:var(--mut);font-size:15px}}
@media (max-width:900px){{.steps{{grid-template-columns:repeat(2,minmax(0,1fr))}}}}
@media (max-width:520px){{.steps{{grid-template-columns:1fr}}}}
/* studio */
.studio{{background:var(--ink);color:var(--cream);padding:130px 0;overflow:hidden}}
.studio .g{{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:50px;align-items:center}}
.studio .k{{color:rgba(246,239,232,.55)}}.studio p{{color:rgba(246,239,232,.7);max-width:460px}}
.wave{{display:flex;align-items:center;gap:6px;height:220px}}
.wave i{{flex:1;background:var(--cream);border-radius:4px;height:calc(var(--h) * 1%);animation:wv 1.4s calc(var(--d) * -1s) ease-in-out infinite alternate;opacity:.9}}
@keyframes wv{{to{{transform:scaleY(.25)}}}}
.onair{{display:inline-flex;align-items:center;gap:10px;margin-top:28px;font:500 11px var(--sans);letter-spacing:.28em;text-transform:uppercase}}
.onair::before{{content:"";width:9px;height:9px;border-radius:50%;background:#ff3b30;box-shadow:0 0 14px #ff3b30;animation:blink 1.6s infinite}}
@keyframes blink{{50%{{opacity:.3}}}}
@media (max-width:860px){{.studio .g{{grid-template-columns:1fr}}.wave{{height:140px}}}}
/* every format: tiles light up one at a time, round and round */
.formats{{padding:130px 0 120px}}
.formats .g{{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.3fr);gap:clamp(30px,5vw,80px);align-items:center}}
.formats p.s{{color:var(--mut);max-width:440px;margin:24px 0 0}}
.fg{{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}}
.ft{{aspect-ratio:1;border:1px solid var(--line);border-radius:18px;display:grid;align-content:end;padding:14px;font:400 15px/1.2 var(--sans);transition:background .5s,color .5s,transform .5s cubic-bezier(.2,.8,.2,1)}}
.ft i{{font:300 1.9rem var(--serif);font-style:italic;line-height:1;margin-bottom:auto}}
.ft.lit{{background:var(--ink);color:var(--cream);transform:translateY(-4px)}}
@media (max-width:860px){{.formats .g{{grid-template-columns:1fr}}.fg{{grid-template-columns:repeat(3,minmax(0,1fr))}}}}
@media (max-width:480px){{.fg{{grid-template-columns:repeat(2,minmax(0,1fr))}}.ft{{aspect-ratio:auto;min-height:92px}}}}
/* flexibility */
.flex{{padding:130px 0}}
.flex .two{{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:18px;margin-top:50px}}
.opt.main{{background:var(--ink);color:var(--cream);border-color:var(--ink);padding:48px}}.opt.main h3{{font-size:clamp(2.4rem,4vw,3.4rem);line-height:1.02}}
.opt.main .k{{color:rgba(246,239,232,.55)}}.opt.main .btn{{margin-top:26px;background:var(--cream);color:var(--ink)}}
.opt{{border:1px solid var(--line);border-radius:26px;padding:38px;transition:background .5s,color .5s,transform .5s cubic-bezier(.2,.8,.2,1)}}
.opt:hover{{background:var(--ink);color:var(--cream);transform:translateY(-6px)}}
.opt h3{{font-size:2.4rem;margin:14px 0 12px}}.opt p{{margin:0;opacity:.75}}
@media (max-width:760px){{.flex .two{{grid-template-columns:1fr}}}}
/* contact */
.cta{{background:var(--cream2);padding:130px 0 110px;text-align:center}}
.cta h2{{max-width:16ch;margin:18px auto 0}}
.cta form{{max-width:620px;margin:46px auto 0;display:grid;grid-template-columns:1fr 1fr;gap:12px;text-align:left}}
.cta label{{display:grid;gap:6px;font:500 11px var(--sans);letter-spacing:.2em;text-transform:uppercase;color:var(--mut)}}
.cta input,.cta textarea{{font:400 16px var(--sans);padding:14px 16px;border-radius:14px;border:1px solid var(--line);background:var(--cream);color:var(--ink)}}
.cta .full{{grid-column:1/-1}}.cta textarea{{min-height:120px;resize:vertical}}
.cta .btn{{justify-self:start}}.cta .sent{{grid-column:1/-1;margin:0;color:var(--ink);font:300 1.3rem var(--serif);font-style:italic}}
.cta .note{{grid-column:1/-1;margin:0;font-size:12px;color:var(--mut)}}
@media (max-width:560px){{.cta form{{grid-template-columns:1fr}}}}
footer{{background:var(--ink);color:var(--cream);padding:60px 0 calc(40px + env(safe-area-inset-bottom))}}
footer .wrap{{display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap}}
footer img{{height:14px;width:auto;filter:invert(1)}}footer p{{margin:0;font-size:13px;opacity:.6}}
@media (prefers-reduced-motion:reduce){{*,*::before,*::after{{animation:none!important;transition:none!important}}.hero .mark{{clip-path:none}}.hero .tag,.hero .line,.hero .acts{{opacity:1}}.col{{animation:none!important}}.rv{{opacity:1;transform:none}}.marq .tr{{animation:none}}}}
</style>
</head>
<body>
<header class="nav" id="nav"><div class="wrap"><a href="#top" aria-label="LAMENEE home"><img src="/preview/lamenee-img/wordmark.png" alt="LAMENEE" width="556" height="78"></a>
<nav aria-label="Main"><ul><li><a href="#crew">Services</a></li><li><a href="#process">Process</a></li><li><a href="#studio">Studio</a></li><li><a href="#contact">Contact</a></li></ul></nav></div></header>
<main id="top">
<section class="hero" id="hero" aria-label="LAMENEE">
  <div class="pin">
    <div class="wall" id="wall" aria-hidden="true"></div>
    <div class="veil" aria-hidden="true"></div>
    <div class="front">
      <h1><img class="mark" src="/preview/lamenee-img/wordmark.png" alt="LAMENEE" width="1112" height="156"></h1>
      <p class="tag">We Bring Your Brand To Life.</p>
      <p class="line">You run your business. We handle your <b id="rot">strategy</b>.</p>
      <div class="acts"><a class="btn" href="#contact">Hand us your social media</a><a class="btn ghost" href="#crew">Build your crew</a></div>
    </div>
    <i class="cue" aria-hidden="true"></i>
  </div>
</section>

<div class="marq" aria-hidden="true"><div class="tr">{marq}</div><div class="tr">{marq}</div></div>

<section class="nums" aria-label="LAMENEE in numbers"><div class="wrap">
  <p class="k rv">LAMENEE in numbers</p>
  <div class="ng">
    <div class="nb rv"><b data-n="16">16</b><span>types of creative talent under one roof</span></div>
    <div class="nb rv"><b data-n="1">1</b><span>point of contact for everything</span></div>
    <div class="nb rv"><b data-n="1">1</b><span>in-house podcast studio, ours</span></div>
    <div class="nb rv"><b data-n="8">8</b><span>steps, from strategy to analytics</span></div>
  </div>
  <div class="trust rv"><p class="k">Trusted by</p><span class="logo">Novig</span></div>
</div></section>

<section class="phil"><div class="wrap">
  <p class="k rv">Our philosophy</p>
  <p class="big" id="big">You focus on what you do best, and we take care of the rest.</p>
  <p class="s rv">A full service, end to end social media marketing, creative production and talent agency. From the first idea to the last analytics report, we manage the entire process, so you can focus on running and growing your company.</p>
</div></section>

<section class="crew" id="crew"><div class="wrap">
  <p class="k rv">Everything under one roof</p>
  <h2 class="rv">Build your <em>crew.</em></h2>
  <div class="g">
    <div class="rv"><p style="margin:0 0 22px;color:var(--mut);max-width:520px">Tap what your brand needs. Take one piece, or hand us the whole department. We shape the team around you, never a set package.</p>
      <div class="chips" id="chips">{chips}</div></div>
    <aside class="card rv" aria-live="polite"><p class="k">Your LAMENEE crew</p><p class="n" id="cn">3</p><p style="margin:0;opacity:.7" id="cl">roles on your team</p><ul id="cul"></ul>
      <p class="one" id="one">One point of contact for all of it.</p></aside>
  </div>
</div></section>

<section class="proc" id="process"><div class="wrap">
  <p class="k rv">From concept to execution</p>
  <h2 class="rv">Start to <em>finish.</em></h2>
  <ol class="steps" id="steps">{steps}</ol>
</div></section>

<section class="studio" id="studio"><div class="wrap g">
  <div><p class="k rv">Our own studio</p><h2 class="rv">The podcast studio is <em>ours.</em></h2>
    <p class="rv">Professional filming and production equipment, in house. Podcasts, interviews and shoots happen in our own space, on our own schedule.</p>
    <span class="onair rv">On air</span></div>
  <div class="wave rv" aria-hidden="true">{"".join(f'<i style="--h:{h};--d:{d}"></i>' for h, d in [(40,.1),(72,.5),(55,.9),(90,.3),(66,1.1),(100,.7),(48,.2),(80,1.3),(60,.6),(95,.4),(52,1.0),(76,.8),(44,1.2),(68,.15),(86,.55),(50,.95)])}</div>
</div></section>

<section class="formats"><div class="wrap g">
  <div><p class="k rv">Not one format</p><h2 class="rv">Every format, <em>one team.</em></h2>
    <p class="s rv">Some agencies are built around a single kind of video. LAMENEE runs your entire social media, so you get the right format for every goal, all made and managed in one place.</p></div>
  <div class="fg rv" id="fg"><div class="ft"><i>01</i>Street interviews</div><div class="ft"><i>02</i>Comedy sketches</div><div class="ft"><i>03</i>Podcasts</div><div class="ft"><i>04</i>Drone footage</div><div class="ft"><i>05</i>Model campaigns</div><div class="ft"><i>06</i>Creator collabs</div><div class="ft"><i>07</i>Brand films</div><div class="ft"><i>08</i>Product shoots</div><div class="ft"><i>09</i>TikTok LIVE</div><div class="ft"><i>10</i>Photography</div><div class="ft"><i>11</i>Behind the scenes</div><div class="ft"><i>12</i>Ads</div></div>
</div></section>

<section class="flex"><div class="wrap">
  <p class="k rv">Complete flexibility</p>
  <h2 class="rv">All of it, or <em>just one piece.</em></h2>
  <div class="two">
    <div class="opt main rv"><p class="k">Our core service · Full takeover</p><h3>Your whole social media department</h3><p>Strategy, scripting, talent, filming, editing, publishing, account management and analytics, without the overhead of building a team in house.</p><a class="btn" href="#contact">Hand it over</a></div>
    <div class="opt rv"><p class="k">À la carte</p><h3>Exactly what you need</h3><p>A single video editor, a comedian for a commercial, models for a campaign, photography, drone footage or a podcast. We fit around your business.</p></div>
  </div>
</div></section>

<section class="cta" id="contact"><div class="wrap">
  <p class="k rv">From attention to results</p>
  <h2 class="rv">You run your business. <em>We handle your social media.</em></h2>
  <form id="form" class="rv" novalidate>
    <label>Name<input name="name" required autocomplete="name"></label>
    <label>Company<input name="company" autocomplete="organization"></label>
    <label class="full">Email<input name="email" type="email" required autocomplete="email"></label>
    <label class="full">What does your brand need?<textarea name="msg"></textarea></label>
    <button class="btn" type="submit">Send</button>
    <p class="sent" role="status" aria-live="polite"></p>
    <p class="note">Preview: this form will be connected to LAMENEE's inbox when the site goes live.</p>
  </form>
</div></section>
</main>
<footer><div class="wrap"><img src="/preview/lamenee-img/wordmark.png" alt="LAMENEE" width="556" height="78"><p>We Bring Your Brand To Life.</p></div></footer>
<script>
(function(){{
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,$=function(s){{return document.querySelector(s)}},$$=function(s){{return [].slice.call(document.querySelectorAll(s))}};
  var nav=$('#nav');function ns(){{nav.classList.toggle('solid',scrollY>30)}}ns();addEventListener('scroll',ns,{{passive:true}});
  var io=new IntersectionObserver(function(es){{es.forEach(function(e){{if(e.isIntersecting){{e.target.classList.add('in');io.unobserve(e.target)}}}})}},{{threshold:.18}});$$('.rv').forEach(function(el){{io.observe(el)}});
  /* the hero line cycles through everything they take off your plate */
  var W={ROT!r},wi=0,rot=$('#rot');if(!reduce)setInterval(function(){{rot.classList.add('swap');setTimeout(function(){{wi=(wi+1)%W.length;rot.textContent=W[wi];rot.classList.remove('swap')}},300)}},2000);
  /* the wall of reels: their kinds of work, black, cream and white screens */
  var R=[['Comedy sketch','Comedians'],['Street interview','On the street'],['Drone shot','Aerial'],['Podcast clip','Our studio'],['Product shoot','Photography'],['Behind the scenes','Production'],['TikTok LIVE','Live now'],['Brand film','Videography'],['Model campaign','Talent'],['Creator collab','Influencers'],['Day in the life','Series'],['The edit','Post production']],
      C=[['#0b0b0b','#f6efe8'],['#f6efe8','#0b0b0b'],['#ffffff','#0b0b0b'],['#1c1916','#efe5da'],['#e8ddd1','#0b0b0b'],['#2b2622','#f6efe8']],
      IC='<span class="ic"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg><svg viewBox="0 0 24 24"><path d="M4 5h16v11H8l-4 4z"/></svg><svg viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-3-6z"/></svg></span>',
      wall=$('#wall'),cols=innerWidth<760?5:9,html='';
  for(var c=0;c<cols;c++){{var col='';for(var k=0;k<8;k++){{var n=(c*5+k*3)%R.length,cc=C[(c+k*2)%C.length],rec=(c+k)%4===0;
      col+='<div class="reel" style="--bg:'+cc[0]+';--fg:'+cc[1]+'"><span class="t'+(rec?' rec':'')+'">'+(rec?'Rec':R[n][1])+'</span><span class="w">'+R[n][0]+'</span><span class="bar"><i style="animation-delay:-'+(k*1.3)+'s"></i></span>'+IC+'</div>'}}
    html+='<div class="col" style="animation-duration:'+(34+(c%3)*8)+'s">'+col+col+'</div>'}}
  wall.innerHTML=html;
  var hero=$('#hero');function hp(){{var r=hero.getBoundingClientRect(),p=Math.max(0,Math.min(1,-r.top/(r.height-innerHeight)));hero.style.setProperty('--p',(reduce?0:p).toFixed(3))}}
  hp();addEventListener('scroll',hp,{{passive:true}});addEventListener('resize',hp);
  /* the light follows the pointer */
  /* the philosophy lights up word by word as you scroll */
  var big=$('#big');big.innerHTML=big.textContent.split(' ').map(function(w){{return '<span>'+w+'</span>'}}).join(' ');var ws=$$('#big span');
  /* the process rail fills as you scroll */
  var steps=$('#steps'),st=$$('.st');
  function onS(){{var r=big.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight*.85-r.top)/(r.height+innerHeight*.4)));ws.forEach(function(s,i){{s.classList.toggle('on',reduce||i<p*ws.length*1.15)}});
    var q=steps.getBoundingClientRect(),pp=Math.max(0,Math.min(1,(innerHeight*.75-q.top)/q.height));steps.style.setProperty('--p',pp.toFixed(3));st.forEach(function(s,i){{s.classList.toggle('on',reduce||pp>=i/st.length)}})}}
  onS();addEventListener('scroll',onS,{{passive:true}});addEventListener('resize',onS);
  /* numbers count up when they come into view */
  var cio=new IntersectionObserver(function(es){{es.forEach(function(e){{if(!e.isIntersecting)return;cio.unobserve(e.target);var to=+e.target.dataset.n,t0=performance.now();if(reduce)return;
    (function st(n){{var k=Math.min(1,(n-t0)/1400);e.target.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(st)}})(t0)}})}},{{threshold:.5}});
  $$('[data-n]').forEach(function(b){{b.textContent=reduce?b.dataset.n:'0';cio.observe(b)}});
  /* the formats light up in turn */
  var ft=$$('.ft'),fi=0;function lit(){{ft.forEach(function(t,i){{t.classList.toggle('lit',i===fi||i===(fi+5)%ft.length)}});fi=(fi+1)%ft.length}}
  lit();if(!reduce)setInterval(lit,900);
  /* build your crew */
  var cn=$('#cn'),cl=$('#cl'),cul=$('#cul'),one=$('#one');
  function crew(){{var on=$$('.chip.on');cn.textContent=on.length;cl.textContent=on.length===1?'role on your team':'roles on your team';
    cul.innerHTML=on.map(function(c){{return '<li>'+c.textContent+'<small>LAMENEE</small></li>'}}).join('');
    one.textContent=on.length?'One point of contact for all of it.':'Tap a role to start your crew.'}}
  $$('.chip').forEach(function(c){{c.addEventListener('click',function(){{var o=!c.classList.contains('on');c.classList.toggle('on',o);c.setAttribute('aria-pressed',String(o));crew()}})}});crew();
  /* contact (preview) */
  $('#form').addEventListener('submit',function(e){{e.preventDefault();var f=e.target;for(var i=0;i<f.elements.length;i++){{var el=f.elements[i];if((el.required&&!el.value.trim())||(el.type==='email'&&el.value&&!el.checkValidity())){{el.focus();el.reportValidity&&el.reportValidity();return}}}}
    f.querySelector('.sent').textContent='Thank you. This is a preview, so nothing was sent yet.';}});
}})();
</script>
</body>
</html>
'''
OUT.write_text(HTML)
print("wrote", OUT)
