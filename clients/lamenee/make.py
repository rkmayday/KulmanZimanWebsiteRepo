# LAMENEE (Brandon Goldberg): free landing page preview -> static/preview/lamenee.html (noindex).
# Brand: black, white and the cream of their logo. Copy is from Brandon's own "About LAMENEE" text (Nov 29, 2026).
# No stats, clients or testimonials: none were given. The contact form is a preview (not connected yet).
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "static/preview/lamenee.html"

TALENT = ["Models", "Actors", "Comedians", "Influencers", "Content creators", "Street interviewers", "Photographers", "Videographers",
          "Video editors", "Drone operators", "Producers", "Copywriters", "Creative directors", "Content strategists",
          "Social media managers", "Scriptwriters"]
STEPS = [("Strategy", "We learn your business and map out what your social media should do for it."),
         ("Brainstorm", "Ideas, formats and series built around your brand and your audience."),
         ("Scripting", "Our scriptwriters turn the ideas into shoots that are ready to film."),
         ("Talent", "Creators, comedians, models, actors or interviewers, matched to the brief."),
         ("Filming", "Photo, video, drone and podcast production with our own equipment."),
         ("Editing", "Our editors cut every piece for the platform it is going to."),
         ("Delivery", "Ready to post, with hooks, captions and thumbnails, fast."),
         ("Analytics", "We track what sells, optimize for SEO and feed it into the next round.")]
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
    "phone": '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    "book": '<path d="M4 5.5C6.5 4 9.5 4 12 5.5v14c-2.5-1.5-5.5-1.5-8 0z"/><path d="M20 5.5C17.5 4 14.5 4 12 5.5v14c2.5-1.5 5.5-1.5 8 0z"/>',
    "box": '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>',
    "car": '<path d="M3 16v-3l2.2-5h13.6L21 13v3z"/><path d="M4 16v2.5h3V16M17 16v2.5h3V16"/><circle cx="7.5" cy="13" r=".8"/><circle cx="16.5" cy="13" r=".8"/>',
    "star": '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
}
def icon(k): return f'<svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[k]}</svg>'
# every format (Gracie's list, Nov 30): (name, short line, longer line, icon)
FORMATS = [
    ("Street interviews", "Real people, real answers, on camera.", "We take a mic to the street and ask the questions your customers are already asking. Real answers, filmed and cut for every platform.", "mic"),
    ("UGC skits", "Skits that feel native to the feed.", "User generated style skits written around your brand and performed by creators and comedians, made to feel native to the feed.", "phone"),
    ("Cinematic videos", "Cinematic stories about your brand.", "Cinematic videos about who you are, what you make and why it matters, filmed on high end camera systems.", "film"),
    ("Podcasts", "Full episodes, cut into clips.", "Full podcasts filmed with professional cameras and sound, then cut into clips for every platform.", "pod"),
    ("Lifestyle brand content", "Your brand, in your customer's life.", "Content that shows your brand the way your customers live with it, shot with talent that fits your look.", "spark"),
    ("Company culture content", "The people behind your brand.", "Your team, your space and your day to day, turned into content people want to follow.", "people"),
    ("Entertainment content", "Made to be watched to the end.", "Trends, comedy and series built to entertain first, so people stay, share and come back.", "smile"),
    ("Educational content", "Teach your audience something.", "Explainers, tips and how-tos that teach your audience something useful and make your brand the one they trust.", "book"),   # Dec 14 (Gracie)
    ("Product content", "Make your product look premium.", "Photos and video that make your product look as good in a feed as it does in person.", "box"),
    ("Drone footage", "Big aerial shots of your brand.", "Aerial shots of your location, events and products that make your brand look bigger than life.", "drone"),
    ("Photo shoots", "Lifestyle, product and event photos.", "Lifestyle, product, event and team photography for your feeds, your site and the press.", "camera"),
    ("Creator collabs", "Influencer and celebrity collabs.", "Influencer and celebrity collaboration concepts and contacts, matched to your audience.", "person"),
    ("Exotic boats and cars", "Content that looks bigger than life.", "Exotic boats and cars content for brands that want to stand out and look bigger than life.", "car"),
]
TILES = "".join(f'<button type="button" class="ft" style="--i:{k}">{icon(ic)}<i>{k + 1:02d}</i><b>{n}</b><span class="ds">{sh}</span></button>' for k, (n, sh, _, ic) in enumerate(FORMATS))
# Novig gave permission to show their logo: drop their logo file in as static/preview/lamenee-img/novig.svg (or .png) and it is used
_nv = next((p for p in (ROOT / "static/preview/lamenee-img").glob("novig.*")), None)
NOVIG = f'<img class="nvimg" src="/preview/lamenee-img/{_nv.name}" alt="Novig">' if _nv else '<span class="logo">Novig</span>'
FORBES = "https://www.forbes.com/sites/ianshepherd/2026/09/22/creators-changed-how-we-work-snag-thinks-housing-is-next/"

chips = "".join(f'<button type="button" class="chip{" on" if i in (0, 6, 8) else ""}" aria-pressed="{"true" if i in (0, 6, 8) else "false"}">{t}</button>' for i, t in enumerate(TALENT))
steps = "".join(f'<li class="st" style="--i:{i}"><span class="sn">{i + 1:02d}</span><h3>{t}</h3><p>{d}</p></li>' for i, (t, d) in enumerate(STEPS))
MARQ = ["Street interviews"] + TALENT[:7] + ["Podcasts"] + TALENT[7:14]
marq = "".join(f"<span>{t}</span><i></i>" for t in MARQ)


import re as _re
def _letters():
    svg = (ROOT / "static/preview/lamenee-img/wordmark.svg").read_text()
    d = _re.search(r' d="([^"]+)"', svg).group(1)
    vb = _re.search(r'viewBox="([^"]+)"', svg).group(1)
    boxes = []
    for sp in _re.findall(r'M[^M]*', d):
        xs = [float(v) for v in _re.findall(r'-?\d+(?:\.\d+)?', sp)][0::2]
        boxes.append((min(xs), max(xs), sp))
    boxes.sort()
    groups = []   # a shape inside another letter's width (the hole in the A) belongs to that letter
    for x0, x1, sp in boxes:
        if groups and x0 >= groups[-1][0] - .5 and x1 <= groups[-1][1] + .5:
            groups[-1][2].append(sp)
        else:
            groups.append([x0, x1, [sp]])
    paths = "".join(f'<path class="lt" style="--i:{k}" fill-rule="evenodd" d="{"".join(g[2])}"/>' for k, g in enumerate(groups))
    return f'<svg class="mark" viewBox="{vb}" width="556" height="78" role="img" aria-label="LAMENEE">{paths}</svg>'
LETTERS_SVG = _letters()
SWAP = ["Brand", "Business", "Product", "Story", "Vision"]
SWAP_HTML = '<span class="swap" id="swap" data-uick-crop>' + "".join(f'<span{" class=on" if k == 0 else ""}>{w}</span>' for k, w in enumerate(SWAP)) + '</span>'
TAG_HTML = "".join(f'<span class="tw{" tsw" if w == "Brand" else ""}" aria-hidden="true"><i style="--w:{k}">{SWAP_HTML if w == "Brand" else w}</i></span> '
                   for k, w in enumerate("We Bring Your Brand To Life.".split())).strip()

# Dec 8 call: the "Gone viral" carousel. Their own YouTube Shorts with famous faces. The LAMENEE team can swap any of these
# for their own top 10: change the id (and title), then save the poster from i.ytimg.com/vi/<id>/oardefault.jpg as
# static/preview/lamenee-img/reels/<id>.webp (400x711).
# Dec 13 (Brandon): fewer basketball ones (Rodman in Crocs, Rodman today's NBA, Erving/Archibald out) and his 3 new
# videos in (2 TikToks + 1 Instagram reel from @lameneeagency; posters saved from their own covers).
# Each entry: (kind, id, title). kind "yt" = YouTube Short, "tt" = TikTok video id, "ig" = Instagram reel code.
VIDS = [("yt", "kaPQOvgOYGQ", "Julius Erving and Dennis Rodman"),
        ("yt", "X5fJNGTFiHc", "Rocky vs Drago, part 2"),
        ("tt", "7691460987974716703", "The Watch King"),
        ("tt", "7686943829718486303", "Diamond District: do you agree?"),   # 4th in the series (Gracie, Dec 14)
        ("yt", "4hmmSLu5h-E", "DJ X, the voice of Spotify"),
        ("ig", "DeKw1JgpFd2", "With More Trax NYC"),
        ("yt", "wCloH0heoMs", "Paul O'Neill's funniest Yankees teammate"),
        ("yt", "88FllZ1O4mg", "SteveWillDoIt"),
        ("yt", "7ymzIUAxil4", "Who's the messiest on the Knicks?"),
        ("yt", "udSaQFCSLdE", "Could Dolph Lundgren make it in the UFC?")]
VSRC = {"yt": "https://www.youtube-nocookie.com/embed/{}?autoplay=1&playsinline=1&rel=0&modestbranding=1",
        "tt": "https://www.tiktok.com/player/v1/{}?autoplay=1&rel=0",
        "ig": "https://www.instagram.com/reel/{}/embed/"}
VIDS_HTML = "".join(f'<div class="vc" role="button" tabindex="0" data-src="{VSRC[kd].format(v)}" aria-label="Play: {t}"><img src="/preview/lamenee-img/reels/{v}.webp" alt="" loading="lazy" width="400" height="711">'
                    f'<span class="vt">{t}</span><span class="vp" aria-hidden="true"></span></div>' for kd, v, t in VIDS)
# Dec 13 (Brandon): the form's "What does your brand need?" options, select all that apply
NEEDS_LIST = ["Street Interviews", "Podcast Production", "UGC", "Full Social Media Takeover", "Photography", "Other"]   # "Other" added Dec 14 (Brandon)
NEEDS = "".join(f'<button type="button" class="chip" aria-pressed="false">{n}</button>' for n in NEEDS_LIST)
FSTEP_LIST = [("Strategy", "What to post, where and why"), ("Ideation", "Ideas built around your brand"), ("Scripting", "Shoots ready to film"),
              ("Talent", "The right faces for each idea"), ("Filming", "Photo, video, drone and podcast"), ("Editing", "Cut for every platform"),
              ("Delivery", "Ready to post, with hooks, captions and thumbnails"), ("Analytics", "What sells, fed into the next round")]
FSTEPS = "".join(f'<div class="fstep"><b>{t}</b><span>{d}</span></div>' for t, d in FSTEP_LIST)
BUDGET = ["Not sure yet", "Under $5,000", "$5,000 to $10,000", "$10,000 to $25,000", "$25,000+"]
BUDGET_OPTS = '<option value="" selected disabled>Choose a range</option>' + "".join(f"<option>{b}</option>" for b in BUDGET)

HTML = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>LAMENEE | We Bring Your Brand To Life</title>
<meta name="robots" content="noindex, nofollow">
<meta name="zs-credit" content="off">
<script>try{{if(sessionStorage.getItem('lam-in'))document.documentElement.classList.add('seen');sessionStorage.setItem('lam-in','1')}}catch(e){{}}</script>
<meta name="description" content="LAMENEE is a full service social media marketing, creative production and talent agency. You run your business. We handle your social media.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap">
<style>
:root{{--cream:#f6efe8;--rose:#b4233c;--rose2:#e8607a;--cream2:#efe5da;--ink:#0b0b0b;--mut:#6d655e;--line:rgba(11,11,11,.12);--serif:"Cormorant Garamond",Georgia,serif;--sans:Jost,system-ui,-apple-system,sans-serif}}
*{{box-sizing:border-box}}html{{-webkit-text-size-adjust:100%}}
body{{margin:0;background:var(--cream);color:var(--ink);font:500 20px/1.55 var(--serif);overflow-x:clip}}
img{{max-width:100%;display:block}}a{{color:inherit}}
.wrap{{width:min(1180px,100%);margin:0 auto;padding-inline:max(22px,env(safe-area-inset-left)) max(22px,env(safe-area-inset-right))}}
.k{{font:500 11px/1 var(--sans);letter-spacing:.32em;text-transform:uppercase;color:var(--mut)}}
h1,h2,h3{{font-family:var(--serif);font-weight:300;letter-spacing:-.01em;margin:0;text-wrap:balance}}
h2{{font-size:clamp(2.4rem,5.4vw,4.6rem);line-height:1}}
h2 em,h1 em{{font-style:italic}}
.btn{{display:inline-flex;align-items:center;gap:12px;padding:16px 26px;border-radius:999px;background:var(--ink);color:var(--cream);text-decoration:none;font:500 13px var(--sans);letter-spacing:.16em;text-transform:uppercase;border:0;cursor:pointer;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s}}
.btn:hover{{transform:translateY(-3px);box-shadow:0 18px 40px -18px rgba(0,0,0,.6)}}
.btn.ghost{{background:transparent;color:var(--ink);outline:1px solid var(--ink);outline-offset:-1px;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s,outline-color .35s,background .35s,color .35s}}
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
.hero{{height:100svh;position:relative}}
.hero .pin{{position:sticky;top:0;height:100svh;overflow:hidden;display:grid;place-items:center}}
.wall{{position:absolute;inset:-30% -20%;display:flex;gap:clamp(12px,1.6vw,22px);justify-content:center;perspective:1400px;
  transform:rotateX(28deg) rotateZ(-11deg) scale(1.05);transform-origin:50% 45%;contain:layout style}}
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
.reel .bar i{{display:block;height:100%;width:100%;background:currentColor;transform-origin:left;transform:scaleX(0);animation:pl 6s linear infinite}}
@keyframes pl{{from{{transform:scaleX(0)}}to{{transform:scaleX(1)}}}}
.veil{{position:absolute;inset:0;pointer-events:none;background:radial-gradient(58% 40% at 50% 50%,var(--cream) 0%,rgba(246,239,232,.97) 52%,rgba(246,239,232,.55) 76%,rgba(246,239,232,0) 100%);}}
@media (max-width:760px){{.veil{{background:radial-gradient(95% 34% at 50% 50%,var(--cream) 0%,rgba(246,239,232,.97) 60%,rgba(246,239,232,.5) 84%,rgba(246,239,232,0) 100%)}}}}
.hero .front{{position:relative;z-index:2;text-align:center;will-change:opacity,transform}}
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
/* numbers: one huge lead number on the left, three rows on the right, "Trusted by" underneath */
.nums{{background:var(--ink);color:var(--cream);padding:120px 0 100px;overflow:hidden}}
.nums .k{{color:rgba(246,239,232,.55)}}
.ng{{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:clamp(30px,6vw,100px);align-items:center;margin-top:34px;position:relative}}
/* a soft warm light that breathes behind the big number (the rose cursor spotlight is off here) */
.lead{{position:relative}}
@keyframes breathe{{from{{transform:scale(.92);opacity:.7}}to{{transform:scale(1.06);opacity:1}}}}
.lead b{{background:linear-gradient(180deg,#fff 0%,#f6efe8 55%,#cdbfae 100%);-webkit-background-clip:text;background-clip:text;color:transparent}}
.nums::before{{display:none!important}}
.lead b{{display:block;font-size:clamp(9rem,22vw,19rem);line-height:.78;margin-left:-.06em}}
.lead span{{display:block;margin-top:22px;font:300 clamp(1.5rem,2.4vw,2.1rem)/1.15 var(--serif);font-style:italic;color:rgba(246,239,232,.85);max-width:16ch}}
.rows{{display:grid}}
.row{{display:grid;grid-template-columns:clamp(54px,5vw,76px) 1fr;align-items:center;gap:22px;padding:24px 0}}
.row + .row{{border-top:1px solid rgba(246,239,232,.12)}}
.row b{{font-size:clamp(3.4rem,6vw,5.2rem);line-height:.9}}
.row span{{font:400 clamp(1.15rem,1.6vw,1.4rem)/1.3 var(--serif);color:rgba(246,239,232,.78)}}
.row span::before{{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--rose2);margin-right:12px;vertical-align:.18em}}
.trust{{display:flex;align-items:center;gap:28px;margin-top:70px;padding-top:34px;border-top:1px solid rgba(246,239,232,.14);flex-wrap:wrap}}
.trust .k{{margin:0}}
/* Dec 13: the numbers are gone, so Trusted by opens this band */
.nums{{padding:80px 0 90px}}.nums .trust{{margin-top:0;padding-top:0;border-top:0}}
.trust .logo{{font:500 clamp(1.6rem,3vw,2.2rem)/1 var(--sans);letter-spacing:.32em;text-transform:uppercase;opacity:.9}}
@media (max-width:860px){{.ng{{grid-template-columns:1fr}}.lead b{{font-size:clamp(8rem,40vw,12rem)}}}}
/* philosophy */
.phil{{padding:150px 0 120px}}
.phil .big{{font:300 clamp(2.2rem,5vw,4.4rem)/1.08 var(--serif);max-width:20ch;margin:22px 0 0}}
.phil .big span{{opacity:.16;transition:opacity .4s;padding:0 .2em;margin:0 -.2em}}.phil .big span.on{{opacity:1}}
.phil p.s{{max-width:560px;color:var(--mut);margin:34px 0 0}}
/* "Why social media? The numbers don't lie." (Brandon, Dec 9): stat cards, dark and cream in turn, each with its source */
.why{{padding:110px 0 120px}}
.why h2{{margin:20px 0 0;max-width:18ch}}
.wg{{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:18px;margin-top:54px}}
.wc{{background:var(--cream2);color:var(--ink);border-radius:24px;padding:34px 30px 30px;display:flex;flex-direction:column;gap:16px;min-width:0}}
.wc.d{{background:var(--ink);color:var(--cream)}}
.wc b{{font:400 clamp(3.4rem,5.6vw,4.8rem)/.9 var(--serif);font-variant-numeric:lining-nums;font-feature-settings:"lnum" 1;color:var(--rose)}}.wc.d b{{color:var(--cream)}}
.wc p{{margin:0;font-size:17px;line-height:1.5}}
.wc .src{{margin-top:auto;padding-top:6px;font:500 11px/1.4 var(--sans);letter-spacing:.16em;text-transform:uppercase;color:var(--mut);text-decoration:none}}
.wc.d .src{{color:rgba(246,239,232,.6)}}.wc .src:hover{{color:var(--rose)}}.wc.d .src:hover{{color:var(--rose2)}}
@media (max-width:640px){{.why{{padding:80px 0 90px}}.wg{{margin-top:36px;gap:14px}}.wc{{padding:28px 24px 24px}}}}
/* build your crew */
.crew{{background:var(--cream2);padding:120px 0}}
.crew .g{{display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(30px,5vw,70px);align-items:start;margin-top:46px}}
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
/* process: pinned. Scroll walks a takeover through 8 steps; the phone shows each one happening */
.proc{{height:560svh;position:relative}}
.pp{{position:sticky;top:0;height:100svh;display:grid;align-items:center;overflow:hidden}}
.pg{{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:clamp(30px,6vw,110px);align-items:center}}
.steps{{list-style:none;margin:34px 0 0;padding:0;display:grid;gap:4px;counter-reset:s}}
.st{{display:grid;grid-template-columns:44px 1fr;column-gap:10px;padding:10px 0;opacity:.25;transition:opacity .5s}}
.st .sn{{font:500 11px var(--sans);letter-spacing:.24em;color:var(--mut);padding-top:12px}}
.st h3{{font-size:clamp(1.6rem,2.6vw,2.4rem);line-height:1.1;transition:transform .5s cubic-bezier(.2,.8,.2,1);transform-origin:left}}
.st p{{grid-column:2;margin:0;color:var(--mut);font-size:15px;max-width:40ch;max-height:0;overflow:hidden;opacity:0;transition:max-height .6s,opacity .5s,margin .5s}}
.st.on{{opacity:1}}.st.on h3{{transform:scale(1.06)}}.st.on p{{max-height:80px;opacity:1;margin-top:6px}}
.bar8{{height:2px;background:var(--line);margin-top:26px;position:relative;max-width:420px}}.bar8 i{{position:absolute;inset:0 auto 0 0;background:var(--ink);width:100%;transform-origin:left;transform:scaleX(0)}}
/* the phone */
.phone{{position:relative;width:clamp(250px,24vw,330px);aspect-ratio:9/19.3;border-radius:52px;background:#0b0b0b;padding:11px;box-shadow:0 60px 120px -50px rgba(0,0,0,.65),inset 0 0 0 1.5px #2a2a2a;
  transform:perspective(1400px) rotateY(-12deg) rotateX(4deg)}}
.phone::before{{content:"";position:absolute;left:50%;top:22px;width:30%;height:26px;border-radius:20px;background:#000;translate:-50% 0;z-index:5}}
.scr{{position:relative;width:100%;height:100%;border-radius:42px;overflow:hidden;background:var(--cream)}}
.sc{{position:absolute;inset:0;padding:64px 20px 24px;opacity:0;transform:scale(1.04);transition:opacity .45s,transform .6s cubic-bezier(.2,.8,.2,1);font:400 13px/1.35 var(--sans);color:var(--ink)}}
.sc.on{{opacity:1;transform:none}}
.sc .hd{{font:500 10px var(--sans);letter-spacing:.22em;text-transform:uppercase;color:var(--mut)}}
.sc .tt{{font:300 1.7rem/1.05 var(--serif);margin:8px 0 16px}}
.sc.dk{{background:#0b0b0b;color:var(--cream)}}.sc.dk .hd{{color:rgba(246,239,232,.5)}}
/* 1 strategy: a plan whose boxes tick */
.ck{{display:flex;gap:10px;align-items:center;padding:11px 0;border-bottom:1px solid var(--line)}}
.ck b{{width:18px;height:18px;border-radius:6px;border:1.5px solid var(--ink);flex:none;display:grid;place-items:center}}
.ck b::after{{content:"";width:8px;height:4px;border:solid var(--cream);border-width:0 0 2px 2px;rotate:-45deg;translate:0 -1px;opacity:0}}
.sc.on .ck b{{animation:tick .3s forwards;animation-delay:calc(.35s + var(--d) * .45s)}}
.sc.on .ck b::after{{animation:fi .2s forwards;animation-delay:calc(.45s + var(--d) * .45s)}}
@keyframes tick{{to{{background:var(--ink)}}}}@keyframes fi{{to{{opacity:1}}}}
/* 2 brainstorm: notes stick on */
.notes{{position:relative;height:72%}}
.nt{{position:absolute;width:56%;padding:14px 12px;border-radius:6px;font:400 1.15rem/1.1 var(--serif);font-style:italic;box-shadow:0 12px 24px -14px rgba(0,0,0,.5);opacity:0;transform:scale(.6) rotate(var(--r))}}
.sc.on .nt{{animation:pop .5s cubic-bezier(.3,1.6,.5,1) forwards;animation-delay:calc(.2s + var(--d) * .3s)}}
@keyframes pop{{to{{opacity:1;transform:scale(1) rotate(var(--r))}}}}
/* 3 scripting: lines type in */
.scrip p{{margin:0 0 10px;font:400 12px/1.45 "Courier New",monospace;white-space:nowrap;overflow:hidden;width:0}}
.sc.on .scrip p{{animation:type .9s steps(26) forwards;animation-delay:calc(.2s + var(--d) * .8s)}}
@keyframes type{{to{{width:100%}}}}
.scrip .sl{{font-weight:700}}.scrip .ch{{padding-left:30%}}
/* 4 talent: casting cards deal out */
.cards{{position:relative;height:66%;margin-top:6px}}
.cd{{position:absolute;inset:0 6% 6% 6%;border-radius:22px;background:var(--bg);color:var(--fg);padding:18px;display:grid;align-content:end;box-shadow:0 20px 40px -20px rgba(0,0,0,.5);transform:translateX(130%) rotate(12deg)}}
.cd::before{{content:"";position:absolute;left:50%;top:18%;width:38%;aspect-ratio:1;border-radius:50%;translate:-50% 0;background:var(--fg);opacity:.16;box-shadow:0 80px 0 30px var(--fg)}}
.cd b{{font:300 1.6rem var(--serif);position:relative}}.cd span{{font-size:11px;letter-spacing:.2em;text-transform:uppercase;opacity:.6;position:relative}}
.sc.on .cd{{animation:deal .6s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(.15s + var(--d) * .5s)}}
@keyframes deal{{to{{transform:translate(calc(var(--d) * 7px),calc(var(--d) * -7px)) rotate(calc(var(--d) * -3deg))}}}}
/* 5 filming: a viewfinder */
.vf{{position:absolute;inset:52px 14px 20px;border-radius:24px;background:radial-gradient(80% 60% at 50% 45%,#3a332c,#0b0b0b)}}
.vf i{{position:absolute;width:22px;height:22px;border-color:var(--cream);border-style:solid;opacity:.8}}
.vf .a{{left:12px;top:12px;border-width:2px 0 0 2px}}.vf .b{{right:12px;top:12px;border-width:2px 2px 0 0}}.vf .c{{left:12px;bottom:12px;border-width:0 0 2px 2px}}.vf .d{{right:12px;bottom:12px;border-width:0 2px 2px 0}}
.vf .fo{{left:50%;top:46%;width:64px;height:64px;translate:-50% -50%;border:1.5px solid #ffd66b;border-radius:6px;animation:fo 1.6s ease-in-out infinite}}
@keyframes fo{{50%{{transform:scale(.82)}}}}
.vf .rec{{position:absolute;left:16px;top:44px;font:500 11px var(--sans);letter-spacing:.14em;display:flex;gap:7px;align-items:center}}
.vf .rec::before{{content:"";width:9px;height:9px;border-radius:50%;background:#ff3b30;box-shadow:0 0 10px #ff3b30;animation:blink 1s infinite}}
.vf .tc{{position:absolute;right:16px;top:44px;font:500 11px "Courier New",monospace}}
.vf .gr{{position:absolute;inset:0;background:linear-gradient(90deg,transparent 33%,rgba(255,255,255,.12) 33%,rgba(255,255,255,.12) calc(33% + 1px),transparent calc(33% + 1px),transparent 66%,rgba(255,255,255,.12) 66%,rgba(255,255,255,.12) calc(66% + 1px),transparent calc(66% + 1px)),linear-gradient(transparent 33%,rgba(255,255,255,.12) 33%,rgba(255,255,255,.12) calc(33% + 1px),transparent calc(33% + 1px),transparent 66%,rgba(255,255,255,.12) 66%,rgba(255,255,255,.12) calc(66% + 1px),transparent calc(66% + 1px))}}
.vf .sp{{position:absolute;left:16px;bottom:16px;font:500 10px var(--sans);letter-spacing:.18em;opacity:.7}}
/* 6 editing: a timeline with a moving playhead */
.pv{{height:42%;border-radius:16px;background:linear-gradient(135deg,#2b2622,#0b0b0b);position:relative;overflow:hidden}}
.pv::after{{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.14) 45%,transparent 60%) -100% 0/200% 100%;animation:sh 2.4s linear infinite}}
@keyframes sh{{to{{background-position:100% 0}}}}
.tl{{position:relative;margin-top:16px;display:grid;gap:7px}}
.tr2{{display:flex;gap:4px;height:22px}}.tr2 i{{border-radius:5px;background:var(--c);flex:var(--f)}}
.ph{{position:absolute;top:-6px;bottom:-6px;width:2px;background:#ff3b30;left:0}}
.sc.on .ph{{animation:ph 3s linear infinite}}
@keyframes ph{{to{{left:100%}}}}
/* 7 publishing: a month fills with posts */
.cal{{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}}
.cal i{{aspect-ratio:1;border-radius:7px;border:1px solid var(--line);position:relative}}
.cal i.p::after{{content:"";position:absolute;inset:3px;border-radius:5px;background:var(--ink);transform:scale(0)}}
.sc.on .cal i.p::after{{animation:drop .35s cubic-bezier(.3,1.6,.5,1) forwards;animation-delay:calc(.2s + var(--d) * .12s)}}
@keyframes drop{{to{{transform:scale(1)}}}}
.toast{{margin-top:16px;padding:12px 14px;border-radius:14px;background:var(--ink);color:var(--cream);font-size:12px;opacity:0;transform:translateY(10px)}}
.sc.on .toast{{animation:up .5s 1.8s forwards}}
/* 8 analytics: a line draws, bars grow */
.ch svg{{width:100%;height:auto;overflow:visible}}
.ch path{{fill:none;stroke:var(--cream);stroke-width:3;stroke-linecap:round;stroke-dasharray:400;stroke-dashoffset:400}}
.sc.on .ch path{{animation:draw 1.6s .3s cubic-bezier(.4,0,.2,1) forwards}}
@keyframes draw{{to{{stroke-dashoffset:0}}}}
.bars{{display:flex;align-items:flex-end;gap:8px;height:110px;margin-top:20px}}
.bars i{{flex:1;border-radius:6px 6px 2px 2px;background:rgba(246,239,232,.85);height:var(--h);transform:scaleY(0);transform-origin:bottom}}
.sc.on .bars i{{animation:grow .7s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(.5s + var(--d) * .1s)}}
@keyframes grow{{to{{transform:scaleY(1)}}}}
@media (max-width:860px){{.proc{{height:520svh}}.pp{{padding-top:86px;align-items:start}}.pg{{grid-template-columns:1fr;justify-items:center;gap:18px}}.pl{{width:100%}}
  .pl h2{{font-size:2rem}}.pl .k{{display:none}}.steps{{margin-top:10px;display:block;position:relative;height:110px}}.st{{position:absolute;inset:0;opacity:0;padding:0}}.st.on{{opacity:1}}
  .phone{{width:min(56vw,260px);order:-1}}.bar8{{margin-top:0}}}}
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
.ft{{aspect-ratio:1;position:relative;overflow:hidden;border:1px solid var(--line);border-radius:18px;background:transparent;color:var(--ink);text-align:left;cursor:pointer;
  display:grid;align-content:end;padding:14px;font:400 15px/1.2 var(--sans);opacity:0;transform:translateY(22px) scale(.96);
  transition:opacity .6s,transform .7s cubic-bezier(.2,.8,.2,1),background .45s,color .45s,border-color .45s;transition-delay:calc(var(--i) * 55ms),calc(var(--i) * 55ms),0s,0s,0s}}
.fg.in .ft{{opacity:1;transform:none}}
.ft i{{position:absolute;left:14px;top:12px;font:300 1.5rem var(--serif);font-style:italic;line-height:1;color:var(--mut);transition:color .4s}}
.ft b{{font-weight:400;position:relative;transition:transform .5s cubic-bezier(.2,.8,.2,1)}}
.ft svg{{position:absolute;right:14px;top:14px;width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round;opacity:.35;transition:opacity .4s,transform .6s cubic-bezier(.2,.8,.2,1)}}
.ft .ds{{position:absolute;left:14px;right:14px;bottom:14px;font:400 13px/1.35 var(--serif);font-style:italic;opacity:0;transform:translateY(10px);transition:opacity .4s,transform .5s cubic-bezier(.2,.8,.2,1)}}
.ft:hover,.ft.open,.ft:focus-visible{{background:var(--ink);color:var(--cream);border-color:var(--ink);transition-delay:0s}}
.ft:hover i,.ft.open i{{color:var(--rose2)}}
.ft:hover svg,.ft.open svg{{opacity:1;transform:scale(1.35) rotate(-6deg)}}
.ft:hover b,.ft.open b{{transform:translateY(-42px)}}
.ft:hover .ds,.ft.open .ds{{opacity:.8;transform:none}}
.ft:focus-visible{{outline:2px solid var(--rose);outline-offset:3px}}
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
.cta input,.cta textarea,.cta select{{font:400 16px var(--sans);padding:14px 16px;border-radius:14px;border:1px solid var(--line);background:var(--cream);color:var(--ink)}}
.cta .full{{grid-column:1/-1}}
.cta .needs .nl{{margin:6px 0 10px!important;font:500 11px/1.4 var(--sans)!important;letter-spacing:.2em;text-transform:uppercase;color:var(--mut)}}
.cta .needs .nh{{margin:10px 0 4px!important;font:400 13px/1.4 var(--sans)!important;color:var(--mut)}}.cta textarea{{min-height:120px;resize:vertical}}
.cta .btn{{justify-self:start}}.cta .sent{{grid-column:1/-1;margin:0;color:var(--ink);font:300 1.3rem var(--serif);font-style:italic}}
.cta .note{{grid-column:1/-1;margin:0;font-size:12px;color:var(--mut)}}
@media (max-width:560px){{.cta form{{grid-template-columns:1fr}}}}
footer{{background:var(--ink);color:var(--cream);padding:60px 0 calc(40px + env(safe-area-inset-bottom))}}
footer .wrap{{display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap}}
footer img{{height:14px;width:auto;filter:invert(1)}}footer p{{margin:0;font-size:13px;opacity:.6}}
@media (prefers-reduced-motion:reduce){{*,*::before,*::after{{animation:none!important;transition:none!important}}.hero .mark{{clip-path:none}}.hero .tag,.hero .line,.hero .acts{{opacity:1}}.col{{animation:none!important}}.rv{{opacity:1;transform:none}}.marq .tr{{animation:none}}}}
/* the rose (from their 🌹): an accent only, never a main color */
h2 em{{color:var(--rose)}}.studio h2 em,.nums h2 em{{color:var(--rose2)}}
.hero .line b{{color:var(--rose)!important}}
.marq i{{background:var(--rose2)!important;opacity:1!important}}
.card .n{{color:var(--rose2)}}
.chip.on{{box-shadow:inset 0 -3px 0 var(--rose2)}}
.bar8 i{{background:var(--rose)!important}}
.st.on .sn{{color:var(--rose)}}
.opt.main .k{{color:var(--rose2)!important}}
.btn:hover{{box-shadow:0 18px 40px -18px rgba(180,35,60,.55)}}
.phil .big span.on:last-child,.phil .big span.on:nth-last-child(2){{color:var(--rose)}}
::selection{{background:var(--rose);color:#fff}}

/* fancy type: paragraphs in the serif, labels stay in the thin caps; headings rise in letter by letter */
p:not(.k):not(.hd):not(.tag):not(.n):not(.one):not(.big):not(.tt),li,.st p{{font-family:var(--serif);font-weight:500;font-size:1.12em}}
.cta input,.cta textarea,.cta select{{font-family:var(--serif);font-size:19px}}
h2{{font-size:clamp(2.8rem,6.4vw,5.6rem)!important;letter-spacing:-.02em}}
h2 .ch2{{display:inline-block;opacity:0;transform:translateY(.55em) rotate(4deg);filter:blur(6px);transition:opacity .7s,transform .9s cubic-bezier(.2,.8,.2,1),filter .7s;transition-delay:calc(var(--c) * 22ms)}}
h2.in .ch2,h2.rv.in .ch2{{opacity:1;transform:none;filter:none}}
h2 .ch2{{padding:0 .25em;margin:0 -.25em}}
h2 .wd{{display:inline-block;white-space:nowrap}}
/* a rose glow follows the (normal) pointer and lights what it passes over */
@media (hover:hover) and (pointer:fine){{
  html.cur,html.cur *{{cursor:none!important}}
  .c-dot,.c-ring,.c-glow{{position:fixed;left:0;top:0;pointer-events:none;z-index:9999;will-change:transform}}
  .c-dot{{width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;background:var(--rose)}}
  .c-ring{{width:42px;height:42px;margin:-21px 0 0 -21px;border-radius:50%;border:1.5px solid var(--ink);display:grid;place-items:center;
    transition:width .35s cubic-bezier(.2,.8,.2,1),height .35s cubic-bezier(.2,.8,.2,1),margin .35s cubic-bezier(.2,.8,.2,1),background .3s,border-color .3s;
    font:500 11px/1 var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--cream)}}
  .c-ring span{{opacity:0;transition:opacity .25s}}
  .c-ring.big{{width:74px;height:74px;margin:-37px 0 0 -37px;background:rgba(180,35,60,.12);border-color:var(--rose)}}
  .c-ring.say{{width:92px;height:92px;margin:-46px 0 0 -46px;background:var(--rose);border-color:var(--rose)}}.c-ring.say span{{opacity:1}}
  .c-ring.dark{{border-color:var(--cream)}}
  .c-glow{{width:520px;height:520px;margin:-260px 0 0 -260px;border-radius:50%;z-index:1;mix-blend-mode:soft-light;
    background:radial-gradient(closest-side,rgba(232,96,122,.55),rgba(232,96,122,.18) 45%,transparent 72%);transition:opacity .4s}}
  /* dark panels get their own spotlight that follows the cursor */
  .nums,.studio,.card,.opt.main,.marq{{position:relative;isolation:isolate}}
  .nums::before,.studio::before,.card::before,.opt.main::before{{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:-1;opacity:var(--sv,0);transition:opacity .4s;
    background:radial-gradient(420px circle at var(--sx,50%) var(--sy,50%),rgba(232,96,122,.22),transparent 60%)}}
  .chip,.btn,.ft,.opt{{transition-property:transform,background,color,border-color,box-shadow}}
}}
@media (prefers-reduced-motion:reduce){{h2 .ch2{{opacity:1;transform:none;filter:none;transition:none}}}}
/* numbers: thin modern figures (the serif has old-style numbers where 1 looks like I) */
.lead b,.row b,.card .n{{font-family:var(--sans)!important;font-weight:200!important;letter-spacing:-.04em;font-variant-numeric:lining-nums tabular-nums}}
/* the pinned takeover section always fits the window height (short laptop windows too) */
@media (min-width:861px){{
  .pp{{padding-top:70px;box-sizing:border-box}}
  .pl h2{{font-size:min(clamp(2.8rem,6.4vw,5.6rem),8.5svh)!important}}
  .steps{{margin-top:min(34px,2.5svh)}}
  .st{{padding:min(10px,.55svh) 0}}
  .st h3{{font-size:min(clamp(1.6rem,2.6vw,2.4rem),3.9svh)}}
  .st.on p{{max-height:min(90px,14svh);font-size:min(1.12em,2.6svh)}}
  .bar8{{margin-top:min(26px,2svh)}}
  .phone{{width:min(clamp(250px,24vw,330px),38svh)}}
}}
/* glow only on boxes, while you hover them (no glow following the cursor) */
@media (hover:hover){{
  .ft,.opt,.card,.row,.cd{{transition:box-shadow .45s,background .45s,color .45s,border-color .45s,transform .6s cubic-bezier(.2,.8,.2,1)}}
  .ft:hover,.opt:hover,.card:hover{{box-shadow:0 0 0 1px rgba(232,96,122,.55),0 0 34px -4px rgba(232,96,122,.45),0 24px 60px -24px rgba(180,35,60,.55)}}
}}

/* opening: the 7 letters rise one by one and close up, a rose line draws under them, then a cream curtain
   lifts off the reel wall while it zooms out into place; the tagline rises word by word, then the buttons and the nav */
.hero .mark{{display:block;width:min(720px,84vw);height:auto;margin:0 auto;overflow:hidden}}
.hero .mark .lt{{fill:#0b0b0b;transform-box:fill-box;transform:translate(calc((var(--i) - 3) * 26px),118%);animation:lt 1.15s cubic-bezier(.16,1,.3,1) forwards;animation-delay:calc(.3s + var(--i) * 90ms)}}
@keyframes lt{{to{{transform:none}}}}
.uline{{display:block;width:min(720px,84vw);height:1.5px;margin:20px auto 0;background:var(--rose);transform:scaleX(0);animation:ul 1.5s 1s cubic-bezier(.65,0,.35,1) forwards}}
@keyframes ul{{55%{{transform:scaleX(1)}}100%{{transform:scaleX(.07)}}}}
.wall-z{{position:absolute;inset:0;animation:wz 2.4s 1.55s cubic-bezier(.16,1,.3,1) both}}
@keyframes wz{{from{{opacity:0;transform:scale(1.32) rotate(-3deg)}}to{{opacity:1;transform:none}}}}
.cover{{position:absolute;inset:0;z-index:1;background:var(--cream);clip-path:inset(0 0 0 0);pointer-events:none;animation:cv 1.25s 1.55s cubic-bezier(.76,0,.24,1) forwards}}
@keyframes cv{{to{{clip-path:inset(0 0 100% 0)}}}}
.hero .tag{{opacity:1;animation:none}}
.tw{{display:inline-block;overflow:hidden;vertical-align:top;padding:0 .08em .24em;margin:0 -.04em -.24em}}
.tw i{{display:inline-block;font-style:inherit;padding-right:.08em;margin-right:-.08em;transform:translateY(112%);animation:tw 1s cubic-bezier(.16,1,.3,1) forwards;animation-delay:calc(2.1s + var(--w) * 75ms)}}
@keyframes tw{{to{{transform:none}}}}
.hero .line{{animation-delay:2.5s}}.hero .acts{{animation-delay:2.7s}}
html:has(.hero) .nav{{animation:navin 1s 2.3s cubic-bezier(.16,1,.3,1) both}}
@keyframes navin{{from{{opacity:0;transform:translateY(-100%)}}}}
.seen .hero .mark .lt{{animation-delay:calc(var(--i) * 40ms);animation-duration:.8s}}
.seen .uline{{animation-delay:.2s;animation-duration:.9s}}
.seen .wall-z,.seen .cover{{animation-delay:.15s}}.seen .cover{{animation-duration:.8s}}
.seen .tw i{{animation-delay:calc(.45s + var(--w) * 40ms)}}
.seen .hero .line{{animation-delay:.6s}}.seen .hero .acts{{animation-delay:.7s}}
html.seen:has(.hero) .nav{{animation-delay:.3s}}
/* the two buttons at the top: calm, just a color change on hover */
.hero .btn{{transition:background .3s,color .3s}}
.hero .btn:hover{{transform:none;box-shadow:none;background:#2b2622}}
.hero .btn.ghost:hover{{background:var(--ink);color:var(--cream)}}
@media (prefers-reduced-motion:reduce){{.hero .mark .lt,.tw i{{transform:none}}.cover{{display:none}}.uline{{transform:scaleX(.07)}}.wall-z{{opacity:1;transform:none}}}}

/* performance: the hero is the busiest part of the site */
.hero .pin{{contain:layout paint}}
.reel{{box-shadow:0 18px 34px -24px rgba(0,0,0,.5)}}
.reel::before{{background:radial-gradient(120% 70% at 30% 20%,rgba(255,255,255,.18),transparent 60%)}}
.hero.off .col,.hero.off .reel .bar i{{animation-play-state:paused}}
/* phones: lighter wall (no shadows, no blur behind the nav) */
@media (max-width:760px),(hover:none){{
  .reel{{box-shadow:none}}
  .nav,.nav.solid{{-webkit-backdrop-filter:none;backdrop-filter:none;background:rgba(246,239,232,.96)}}
}}

/* phones: no heavy shadows or blur-in letters; an opened format tile hides its number so the title can't sit on it */
@media (max-width:760px),(hover:none){{.phone,.card,.cd,.nt{{box-shadow:none}}h2 .ch2{{filter:none!important}}}}
@media (max-width:860px){{.ft:hover i,.ft.open i{{opacity:0}}.ft i{{transition:color .4s,opacity .3s}}}}
/* what we do: three plain columns right after the opening */
.phil{{padding:130px 0 110px}}
.phil .big{{max-width:22ch}}
.wwd{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:56px}}
.wd2{{border:1px solid var(--line);border-radius:22px;padding:28px;display:grid;gap:12px;align-content:start}}
.wd2 svg{{width:30px;height:30px;fill:none;stroke:var(--rose);stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}}
.wd2 h3{{font:400 2rem/1 var(--serif)}}.wd2 p{{margin:0;color:var(--mut)}}
@media (max-width:760px){{.wwd{{grid-template-columns:1fr}}}}
.trust .tb{{margin:0;color:rgba(246,239,232,.55)}}
.nvimg{{height:clamp(26px,3vw,36px);width:auto;filter:brightness(0) invert(1);opacity:.92}}
.press{{display:flex;align-items:center;gap:22px;margin-top:26px;padding:20px 24px;border-radius:18px;border:1px solid rgba(246,239,232,.14);text-decoration:none;color:var(--cream);transition:border-color .3s,background .3s}}
.press .pf{{font:600 1.9rem/1 Georgia,"Times New Roman",serif;letter-spacing:-.01em}}
.press .pt{{flex:1;font:400 1.2rem/1.3 var(--serif);color:rgba(246,239,232,.8)}}
.press .pa{{font:500 11px var(--sans);letter-spacing:.24em;text-transform:uppercase;color:var(--rose2)}}
@media (max-width:560px){{.press{{flex-wrap:wrap;gap:10px 16px}}.press .pt{{flex-basis:100%;order:3}}}}
/* phones: the pinned "take it over" phone fits under the nav, with the step text under it, on any phone height */
@media (max-width:860px){{
  .proc{{height:440svh}}
  .pp{{padding-top:calc(92px + env(safe-area-inset-top))}}
  .pl h2{{font-size:clamp(1.7rem,7vw,2.1rem)!important}}
  .phone{{width:min(52vw,250px,calc((100svh - 330px - env(safe-area-inset-top)) * .46));border-radius:40px;padding:8px}}
  .scr{{border-radius:33px}}.phone::before{{top:15px;height:20px}}
  .st p{{font-size:15px!important;line-height:1.35!important}}.st.on p{{max-height:62px}}.st h3{{font-size:1.5rem}}
  .sc{{padding:48px 14px 16px}}.sc .tt{{font-size:1.35rem;margin:6px 0 10px}}.bars{{height:80px}}
}}
/* the custom cursor: a rose dot and a ring that grows over anything you can click */
@media (hover:hover) and (pointer:fine){{.c-dot,.c-ring{{transform:translate(-100px,-100px)}}.c-ring.dark{{border-color:var(--cream)}}.c-ring.big.dark{{background:rgba(232,96,122,.2)}}
  .gl::after{{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .35s;z-index:0;
    background:radial-gradient(240px circle at var(--gx,50%) var(--gy,50%),rgba(232,96,122,.26),transparent 70%)}}
  .gl:hover::after{{opacity:1}}}}
/* the custom cursor: exactly the one on zimansites.com (assets/zs-draft.css) */
.blend-cursor{{position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;width:0;height:0;opacity:0;transition:opacity .2s;mix-blend-mode:difference;will-change:transform}}
.blend-cursor::before{{content:"";position:absolute;left:-5.355px;top:-5.355px;width:10.71px;height:10.71px;border-radius:50%;background:#fff;
  transition:transform .28s cubic-bezier(.2,.7,.2,1),left .28s cubic-bezier(.2,.7,.2,1),top .28s cubic-bezier(.2,.7,.2,1),width .28s cubic-bezier(.2,.7,.2,1),height .28s cubic-bezier(.2,.7,.2,1),background .2s}}
.blend-cursor.on{{opacity:1}}
.blend-cursor.big::before{{left:-10.15px;top:-10.15px;width:20.3px;height:20.3px;border-radius:0;
  background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='18.6' fill='none' stroke='%23fff' stroke-width='2.8'/%3E%3C/svg%3E") center/100% 100% no-repeat}}
.blend-cursor.down::before{{transform:scale(.75)}}.blend-cursor.big.down::before{{transform:scale(.85)}}.blend-cursor.text{{opacity:0}}
html.blend-on,html.blend-on *{{cursor:none!important}}
html.blend-on :is(input:not([type=range]):not([type=checkbox]):not([type=radio]),textarea,[contenteditable]){{cursor:text!important}}
@media (hover:none),(pointer:coarse){{.blend-cursor{{display:none}}}}
/* Dec 8 call */
/* the changing word in the tagline (like Sports Culture's headline): its box eases to each word's width */
.swap{{display:inline-grid;vertical-align:top;justify-items:start;color:var(--rose);transition:width .5s cubic-bezier(.2,.8,.2,1)}}
.swap span{{grid-area:1/1;white-space:nowrap;opacity:0;transform:translateY(55%) skewY(5deg);transition:opacity .35s cubic-bezier(.2,.8,.2,1),transform .5s cubic-bezier(.2,.8,.2,1)}}
.swap span.on{{opacity:1;transform:none}}
.swap span.out{{opacity:0;transform:translateY(-55%) skewY(-5deg)}}
@media (prefers-reduced-motion:reduce){{.swap span{{transition:none}}}}
/* what we do: a sliding row of the same cards as the opening wall */
.phil{{padding-bottom:0}}
.cardrow{{margin-top:64px;padding-bottom:110px;overflow:hidden;-webkit-mask:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}}
.cr-t{{display:flex;gap:16px;width:max-content;animation:mq 60s linear infinite}}
.cardrow .reel{{width:clamp(150px,15vw,210px);box-shadow:none}}
.cardrow .reel .w{{font-size:clamp(1.3rem,1.9vw,1.75rem)}}
.cardrow.off .cr-t,.cardrow.off .reel .bar i{{animation-play-state:paused}}
/* gone viral: their real videos, tap to play */
.vids{{background:var(--ink);color:var(--cream);padding:clamp(70px,8vw,96px) 0 110px;overflow:hidden}}
.vids .k{{color:rgba(246,239,232,.55)}}.vids h2 em{{color:var(--rose2)}}
.vids p.s{{color:rgba(246,239,232,.7);max-width:520px;margin:22px 0 0}}
.vh{{display:flex;justify-content:space-between;align-items:flex-end;gap:24px}}
.vnav{{display:flex;gap:10px;flex:none}}
.vb{{width:52px;height:52px;border-radius:50%;border:1px solid rgba(246,239,232,.3);background:transparent;color:var(--cream);cursor:pointer;display:grid;place-items:center;transition:background .3s,color .3s,border-color .3s}}
.vb:hover{{background:var(--cream);color:var(--ink);border-color:var(--cream)}}
.vb svg{{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}}
.vrow{{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;margin-top:46px;scrollbar-width:none;-webkit-overflow-scrolling:touch;
  padding-inline:max(22px,calc((100vw - 1180px) / 2 + 22px));scroll-padding-inline:max(22px,calc((100vw - 1180px) / 2 + 22px))}}
.vrow::-webkit-scrollbar{{display:none}}
.vc{{position:relative;flex:none;width:clamp(210px,22vw,280px);aspect-ratio:9/16;border-radius:20px;overflow:hidden;border:0;padding:0;background:#1c1916;color:#f6efe8;cursor:pointer;scroll-snap-align:start;text-align:left;font:inherit}}
.vc img,.vc iframe{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;max-width:none;border:0}}
.vc::after{{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.45),transparent 25%,transparent 60%,rgba(0,0,0,.75));pointer-events:none;transition:opacity .3s}}
.vn{{position:absolute;z-index:1;left:16px;top:16px;font:500 11px var(--sans);letter-spacing:.2em}}
.vt{{position:absolute;z-index:1;left:16px;right:16px;bottom:18px;font:300 1.45rem/1.08 var(--serif);font-style:italic}}
.vp{{position:absolute;z-index:1;left:50%;top:50%;width:58px;height:58px;translate:-50% -50%;border-radius:50%;background:rgba(246,239,232,.92);transition:transform .35s cubic-bezier(.2,.8,.2,1)}}
.vp::after{{content:"";position:absolute;left:23px;top:18px;border-left:16px solid #0b0b0b;border-top:11px solid transparent;border-bottom:11px solid transparent}}
@media (hover:hover){{.vc:hover .vp{{transform:scale(1.1)}}}}
.vc.on::after,.vc.on .vn,.vc.on .vt,.vc.on .vp{{display:none}}
@media (max-width:760px){{.vb{{width:44px;height:44px}}.vc{{width:68vw}}}}
/* complete flexibility: steps, like Sports Culture's production playbook */
.fsteps{{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:40px 22px;margin-top:56px;counter-reset:fs}}
.fstep{{position:relative;padding:26px 18px 0 0}}
.fstep::before{{counter-increment:fs;content:"0" counter(fs);display:block;font:500 11px var(--sans);letter-spacing:.2em;color:var(--rose);margin-bottom:14px}}
.fstep::after{{content:"";position:absolute;left:0;right:0;top:0;height:2px;background:linear-gradient(90deg,var(--rose),rgba(180,35,60,.12))}}
.fstep b{{display:block;font:400 1.7rem/1.1 var(--serif)}}
.fstep span{{display:block;margin-top:6px;color:var(--mut);font:400 1.05rem/1.35 var(--serif)}}
.flex .two{{margin-top:70px;gap:22px 60px;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
.opt2h{{border-top:1px solid var(--line);padding-top:26px;padding-left:2px}}
.opt2h .k{{color:var(--rose)}}.opt2h h3{{font-size:clamp(2rem,3.4vw,2.8rem);line-height:1.05;margin:12px 0 12px}}.opt2h p:not(.k){{margin:0;color:var(--mut)}}
.fbtn{{margin-top:40px}}
@media (max-width:860px){{.fsteps{{grid-template-columns:1fr 1fr;gap:30px 18px}}}}
@media (max-width:760px){{.flex .two{{grid-template-columns:1fr}}}}
.cta select{{padding:14px 16px;border-radius:14px;border:1px solid var(--line);background:var(--cream);color:var(--ink);-webkit-appearance:none;appearance:none;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230b0b0b' stroke-width='1.6'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 14px center;background-size:18px}}
</style>
</head>
<body>
<header class="nav" id="nav"><div class="wrap"><a href="#top" aria-label="LAMENEE home"><img src="/preview/lamenee-img/wordmark.svg" alt="LAMENEE" width="556" height="78"></a>
<nav aria-label="Main"><ul><li><a href="#crew">Services</a></li><li><a href="#process">Process</a></li><li><a href="#studio">Studio</a></li><li><a href="#contact">Contact</a></li></ul></nav></div></header>
<main id="top">
<section class="hero" id="hero" aria-label="LAMENEE">
  <div class="pin">
    <div class="wall-z" aria-hidden="true" data-uick-crop><div class="wall" id="wall"></div></div>
    <div class="veil" aria-hidden="true"></div>
    <div class="cover" aria-hidden="true"></div>
    <div class="front">
      <h1 class="hmark">{LETTERS_SVG}<span class="uline" aria-hidden="true"></span></h1>
      <p class="tag" aria-label="We Bring Your Brand To Life.">{TAG_HTML}</p>
      <div class="acts"><a class="btn" href="#contact">Work with us</a><a class="btn ghost" href="#what">What we do</a></div>
    </div>
    <i class="cue" aria-hidden="true"></i>
  </div>
</section>

<div class="marq" aria-hidden="true"><div class="tr">{marq}</div><div class="tr">{marq}</div></div>

<section class="phil" id="what"><div class="wrap">
  <p class="k rv">What we do</p>
  <p class="big" id="big">We don't just make your brand go viral. We make your sales skyrocket.</p>
  <p class="s rv">LAMENEE is a full service social media content agency. We plan, ideate, film, edit and deliver your content with our own team and talent. Our goal isn't simply to create content. It's to capture attention, build an audience, and turn that attention into customers.</p>
</div>
</section>

<section class="vids" id="videos"><div class="wrap">
  <div class="vh"><p class="k rv">Gone viral</p>
    <div class="vnav rv"><button type="button" class="vb" data-d="-1" aria-label="Previous videos"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="vb" data-d="1" aria-label="Next videos"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div></div>
</div>
<div class="vrow" id="vrow">{VIDS_HTML}</div>
</section>

<section class="why" id="why" aria-label="Why social media"><div class="wrap">
  <p class="k">By the numbers</p>
  <h2>Why social media? The numbers <em>don't lie.</em></h2>
  <div class="wg">
    <div class="wc d"><b>#1</b><p>Short-form video ranks highest among content formats for reported marketing ROI.</p><a class="src" href="https://www.hubspot.com/marketing-statistics" target="_blank" rel="noopener">HubSpot, 2026</a></div>
    <div class="wc"><b>85%</b><p>Of surveyed consumers have been convinced to make a purchase by watching a video.</p><a class="src" href="https://wyzowl.com/video-marketing-statistics/" target="_blank" rel="noopener">Wyzowl, 2026</a></div>
    <div class="wc d"><b>5.25X</b><p>As many consumers prefer learning about products through short videos as through written articles.</p><a class="src" href="https://wyzowl.com/video-marketing-statistics/" target="_blank" rel="noopener">Wyzowl, 2026</a></div>
  </div>
</div></section>

<section class="nums" aria-label="Trusted by"><div class="wrap">
  <div class="trust rv"><p class="k">Trusted by</p>{NOVIG}<p class="k tb">and many other brands</p></div>
  <div class="press rv"><span class="pf">Forbes</span><span class="pt">Our co-founder Grace Grasseth, featured in Forbes</span></div>
</div></section>

<section class="crew" id="crew"><div class="wrap">
  <p class="k rv">Everything under one roof</p>
  <h2 class="rv">Build your <em>crew.</em></h2>
  <div class="g">
    <div class="rv"><p style="margin:0 0 22px;color:var(--mut);max-width:520px">Every client gets a dedicated team. Tap the roles your brand needs and we shape the team around you.</p>
      <div class="chips" id="chips">{chips}</div></div>
  </div>
</div></section>

<section class="flex"><div class="wrap">
  <p class="k rv">Complete flexibility</p>
  <h2 class="rv">All of it, or <em>just one piece.</em></h2>
  <div class="fsteps rv">{FSTEPS}</div>
  <div class="two">
    <div class="opt2h rv"><p class="k">Our core service</p><h3>Your whole content team</h3><p>Strategy, ideation, scripting, talent, filming, editing, hooks, captions and thumbnails, SEO optimization and analytics, without the overhead of building a team in house.</p></div>
    <div class="opt2h rv"><p class="k">Project based</p><h3>Creative support, on your terms.</h3><p>Need a specific campaign, a brand film, a photo shoot, a commercial, or a one-time content production? We bring together the creative direction, talent, and production capabilities to take your project from concept to completion. No long-term commitment required.</p></div>
  </div>
  <a class="btn rv fbtn" href="#contact">Work with us</a>
</div></section>

<section class="cta" id="contact"><div class="wrap">
  <p class="k rv">From attention to results</p>
  <h2 class="rv">You run your business. <em>We handle your social media.</em></h2>
  <form id="form" class="rv" novalidate>
    <label>Name<input name="name" required autocomplete="name"></label>
    <label>Company<input name="company" autocomplete="organization"></label>
    <label>Email<input name="email" type="email" required autocomplete="email"></label>
    <label>Monthly budget<select name="budget">{BUDGET_OPTS}</select></label>
    <div class="full needs" role="group" aria-labelledby="needl"><p class="nl" id="needl">What does your brand need?</p><div class="chips">{NEEDS}</div><p class="nh">Select all that apply.</p></div>
    <label class="full">Anything else<textarea name="msg" placeholder="Campaign dates, products, goals"></textarea></label>
    <button class="btn" type="submit">Send</button>
    <p class="sent" role="status" aria-live="polite"></p>
    <p class="note">Goes straight to partnerships@lamenee.com</p>
  </form>
</div></section>
</main>
<footer><div class="wrap"><img src="/preview/lamenee-img/wordmark.svg" alt="LAMENEE" width="556" height="78"><p>We Bring Your Brand To Life.</p></div></footer>
<script>
(function(){{
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,$=function(s){{return document.querySelector(s)}},$$=function(s){{return [].slice.call(document.querySelectorAll(s))}};
  var nav=$('#nav');function ns(){{nav.classList.toggle('solid',scrollY>30)}}ns();addEventListener('scroll',ns,{{passive:true}});
  var io=new IntersectionObserver(function(es){{es.forEach(function(e){{if(e.isIntersecting){{e.target.classList.add('in');io.unobserve(e.target)}}}})}},{{threshold:.18}});$$('.rv').forEach(function(el){{io.observe(el)}});
  /* the hero line cycles through everything they take off your plate */
  /* the wall of reels: their kinds of work, black, cream and white screens */
  /* the wall of reels: street interviews and podcasts come up about 1.5x as often as each other kind (Dec 8 call) */
  var R=[['Street interview','On the street'],['Comedy sketch','Comedians'],['Drone shot','Aerial'],['Product shoot','Photography'],['Podcast clip','Our studio'],
         ['Behind the scenes','Production'],['TikTok LIVE','Live now'],['Cinematic video','Videography'],['Model campaign','Talent'],['Street interview','Man on the street'],
         ['Creator collab','Influencers'],['Day in the life','Series'],['The edit','Post production'],['Podcast','Full episode'],['Comedy sketch','Comedians'],
         ['Drone shot','Aerial'],['Product shoot','Photography'],['Street interviews','New episode'],['Behind the scenes','Production'],['TikTok LIVE','Live now'],
         ['Cinematic video','Videography'],['Model campaign','Talent'],['Podcast clip','Guest drop'],['Creator collab','Influencers'],['Day in the life','Series'],['The edit','Post production']],
      C=[['#0b0b0b','#f6efe8'],['#f6efe8','#0b0b0b'],['#ffffff','#0b0b0b'],['#1c1916','#efe5da'],['#e8ddd1','#0b0b0b'],['#2b2622','#f6efe8']],
      IC='<span class="ic"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg><svg viewBox="0 0 24 24"><path d="M4 5h16v11H8l-4 4z"/></svg><svg viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-3-6z"/></svg></span>',
      wall=$('#wall'),small=innerWidth<760,cols=small?4:7,per=small?6:7,html='';
  for(var c=0;c<cols;c++){{var col='';for(var k=0;k<per;k++){{var n=((c*per+k)*7)%R.length,cc=C[(c+k*2)%C.length],rec=(c+k)%4===0;
      col+='<div class="reel" style="--bg:'+cc[0]+';--fg:'+cc[1]+'"><span class="t'+(rec?' rec':'')+'">'+(rec?'Rec':R[n][1])+'</span><span class="w">'+R[n][0]+'</span><span class="bar"><i style="animation-delay:-'+(k*1.3)+'s"></i></span>'+IC+'</div>'}}
    html+='<div class="col" data-d="'+(34+(c%3)*8)+'" style="animation-duration:'+(34+(c%3)*8)+'s">'+col+col+'</div>'}}
  wall.innerHTML=html;
  /* no scroll effect on the wall (Dec 8 call): it just scrolls away; it pauses once it's off screen */
  var hero=$('#hero'),hpq=false;
  function hp(){{hpq=false;hero.classList.toggle('off',hero.getBoundingClientRect().bottom<0)}}
  function hpr(){{if(!hpq){{hpq=true;requestAnimationFrame(hp)}}}}
  hp();addEventListener('scroll',hpr,{{passive:true}});addEventListener('resize',hpr);
  /* the changing word in the tagline */
  var swp=$('#swap');if(swp){{var sws=[].slice.call(swp.children),si=0;
    function sww(){{swp.style.width=sws[si].offsetWidth+'px'}}sww();addEventListener('resize',sww);(document.fonts?document.fonts.ready:Promise.resolve()).then(sww);
    if(!reduce)setTimeout(function(){{setInterval(function(){{var a=sws[si];si=(si+1)%sws.length;var b=sws[si];a.classList.remove('on');a.classList.add('out');
      setTimeout(function(){{a.classList.remove('out')}},500);b.classList.add('on');sww()}},1800)}},document.documentElement.classList.contains('seen')?800:2600)}}
  /* what we do: the same cards as the wall, sliding past (paused off screen) */
  var crt=$('#crt');if(crt){{var row='';for(var i=0;i<12;i++){{var n=(i*7+3)%R.length,cc=C[(i*5)%C.length],rec=i%5===2;
      row+='<div class="reel" style="--bg:'+cc[0]+';--fg:'+cc[1]+'"><span class="t'+(rec?' rec':'')+'">'+(rec?'Rec':R[n][1])+'</span><span class="w">'+R[n][0]+'</span><span class="bar"><i style="animation-delay:-'+(i*1.1)+'s"></i></span>'+IC+'</div>'}}
    crt.innerHTML=row+row;var crw=crt.parentNode;new IntersectionObserver(function(es){{crw.classList.toggle('off',!es[0].isIntersecting)}}).observe(crw)}}
  /* gone viral: arrows page the row; tapping a video plays it (only one at a time) */
  var vrow=$('#vrow');if(vrow){{
    $$('.vb').forEach(function(b){{b.addEventListener('click',function(){{var c=vrow.querySelector('.vc');vrow.scrollBy({{left:(+b.dataset.d)*(c.offsetWidth+16)*(innerWidth<760?1:2),behavior:reduce?'auto':'smooth'}})}})}});
    $$('.vc').forEach(function(c){{c.addEventListener('click',function(){{if(c.classList.contains('on'))return;
      $$('.vc.on').forEach(function(o){{o.classList.remove('on');var f=o.querySelector('iframe');if(f)f.remove()}});
      c.classList.add('on');c.insertAdjacentHTML('beforeend','<iframe src="'+c.dataset.src+'" title="LAMENEE video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>')}});c.addEventListener('keydown',function(e){{if(e.key==='Enter'||e.key===' '){{e.preventDefault();c.click()}}}})}})}}
  /* the philosophy lights up word by word as you scroll */
  var big=$('#big');big.innerHTML=big.textContent.split(' ').map(function(w){{return '<span>'+w+'</span>'}}).join(' ');var ws=$$('#big span');
  function onS(){{var r=big.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight*.85-r.top)/(r.height+innerHeight*.4)));ws.forEach(function(s,i){{s.classList.toggle('on',reduce||i<p*ws.length*1.15)}});
}}
  var onQ=false;function onR(){{if(!onQ){{onQ=true;requestAnimationFrame(function(){{onQ=false;onS()}})}}}}
  onS();addEventListener('scroll',onR,{{passive:true}});addEventListener('resize',onR);
  /* numbers count up when they come into view */
  var cio=new IntersectionObserver(function(es){{es.forEach(function(e){{if(!e.isIntersecting)return;cio.unobserve(e.target);var to=+e.target.dataset.n,t0=performance.now();if(reduce)return;
    (function st(n){{var k=Math.min(1,(n-t0)/1400);e.target.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(st)}})(t0)}})}},{{threshold:.5}});
  $$('[data-n]').forEach(function(b){{b.textContent=reduce?b.dataset.n:'0';cio.observe(b)}});
  /* the format tiles: appear in order when you reach them; tap opens one on touch screens */
  var fg=$('#fg');if(fg){{var fio=new IntersectionObserver(function(es){{es.forEach(function(e){{if(e.isIntersecting){{fg.classList.add('in');fio.disconnect()}}}})}},{{threshold:.25}});fio.observe(fg)}}
  $$('.ft').forEach(function(t){{t.addEventListener('click',function(){{var o=!t.classList.contains('open');$$('.ft').forEach(function(x){{x.classList.remove('open')}});t.classList.toggle('open',o)}})}});
  /* build your crew */
  $$('.chip').forEach(function(c){{c.addEventListener('click',function(){{var o=!c.classList.contains('on');c.classList.toggle('on',o);c.setAttribute('aria-pressed',String(o))}})}});
  /* contact (preview) */
  $('#form').addEventListener('submit',function(e){{e.preventDefault();var f=e.target;for(var i=0;i<f.elements.length;i++){{var el=f.elements[i];if((el.required&&!el.value.trim())||(el.type==='email'&&el.value&&!el.checkValidity())){{el.focus();el.reportValidity&&el.reportValidity();return}}}}
    var d={{}};new FormData(f).forEach(function(v,k){{d[k]=v}});d.needs=[].map.call(f.querySelectorAll('.needs .chip.on'),function(c){{return c.textContent}}).join(', ')||'Not picked';var o=f.querySelector('.sent');o.textContent='Sending...';var bt=f.querySelector('button[type=submit]');bt.disabled=true;
    window.lamSend('Website enquiry: '+(d.company||d.name),d,o).then(function(ok){{bt.disabled=false;if(ok){{o.textContent='Thank you. We will be in touch soon.';f.reset();[].forEach.call(f.querySelectorAll('.needs .chip.on'),function(c){{c.classList.remove('on');c.setAttribute('aria-pressed','false')}})}}}});}});
}})();
</script>
<script>
(function(){{
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  /* headings: split into letters (kept as words so lines wrap cleanly) */
  [].forEach.call(document.querySelectorAll('h2'),function(h){{var n=0;h.setAttribute('aria-label',h.textContent.replace(/\\s+/g,' ').trim());
    (function walk(el){{[].slice.call(el.childNodes).forEach(function(nd){{if(nd.nodeType===3){{var f=document.createDocumentFragment();nd.textContent.split(/(\\s+)/).forEach(function(w){{if(!w)return;if(/^\\s+$/.test(w)){{f.appendChild(document.createTextNode(' '));return}}
      var wd=document.createElement('span');wd.className='wd';wd.setAttribute('aria-hidden','true');[].forEach.call(w,function(c){{var s=document.createElement('span');s.className='ch2';s.style.setProperty('--c',n++);s.textContent=c;wd.appendChild(s)}});f.appendChild(wd)}});nd.replaceWith(f)}}
      else if(nd.nodeType===1)walk(nd)}})}})(h);
    if(!h.classList.contains('rv')){{var io=new IntersectionObserver(function(es){{es.forEach(function(e){{if(e.isIntersecting){{e.target.classList.add('in');io.unobserve(e.target)}}}})}},{{threshold:.2}});io.observe(h)}}}});
  /* forms go to partnerships@lamenee.com as a copy (_cc) of a message to Ryder's activated FormSubmit address (Dec 22: their own
     address kept answering "needs Activation"). FormSubmit answers 200 even when it did NOT deliver (form not activated),
     so only success "true" counts. It can also take over a minute: the send survives leaving the page (keepalive), and after 8
     seconds, or on a failure, lamSay offers the same message as a ready-written email so a lead is never lost. */
  window.lamSend=function(subject,data,el){{var b={{_subject:'LAMENEE: '+subject,_cc:'partnerships@lamenee.com',_template:'table',_captcha:'false'}},done=false;for(var k in data)b[k]=data[k];
    var t=setTimeout(function(){{if(!done&&el)lamSay(el,'Still sending. If you would rather not wait, ',subject,data)}},8000);
    return fetch('https://formsubmit.co/ajax/ryder@zimansites.com',{{method:'POST',keepalive:true,headers:{{'Content-Type':'application/json',Accept:'application/json'}},body:JSON.stringify(b)}})
      .then(function(r){{return r.json().then(function(j){{return r.ok&&String(j.success)==='true'}})}}).catch(function(){{return false}})
      .then(function(ok){{done=true;clearTimeout(t);if(!ok&&el)lamSay(el,'That did not go through. Please ',subject,data);return ok}})}};
  function lamSay(el,text,subject,data){{var L=[];for(var k in data)if(data[k])L.push((k==='msg'?'message':k)+': '+data[k]);
    var a=document.createElement('a');a.textContent='email it to us instead';a.style.cssText='color:inherit;text-decoration:underline;text-underline-offset:.2em';
    a.href='mailto:partnerships@lamenee.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(L.join('\\n').slice(0,1500));
    el.textContent=text;el.appendChild(a);el.appendChild(document.createTextNode('. Your details are already filled in.'));el.hidden=false}}
  /* Ryder, Dec 2: nothing follows the mouse on this site: no custom cursor, no magnetic buttons, no pointer glows,
     no smooth-scroll takeover. Normal pointer and normal scrolling. Hover effects stay put. */
}})();
</script>
</body>
</html>
'''
OUT.write_text(HTML)
print("wrote", OUT)
