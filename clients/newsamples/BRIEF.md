# New samples (Dec 9): 12 one-page demo sites

Ryder (founder of Ziman Sites, a web design studio) asked for 12 brand-new one-page demo sites, all different
industries, "as insane as Joule", each with a very attractive top of the page, analysed against every Scrolltide
template and component and meant to OUT-PERFORM all of them. His standards are very high. These are private for now:
they are NOT on the Portfolio page and are only linked from zimansites.com/newsamples.

## Hard rules (from Ryder, non-negotiable)
- NO assembling 3D objects out of primitives (no procedural cans, cables, bulbs, houses, products made of
  cylinders/boxes). He says it looks horrible. Also NO hand-drawn 2D illustrations of objects (SVG bulbs, panels,
  houses). Make it crazy with: typography, real photography, color, light, masks, scroll choreography, pinned
  scenes, horizontal scroll, image sequences/zooms, clip-path/mask reveals done with transforms, split text,
  marquees, counters, sticky stacks, magnetic/hover micro-interactions, and ABSTRACT WebGL/canvas shaders
  (gradients, noise, fluid, grain, image distortion/displacement of real photos, particles/fields). Abstract shader
  backgrounds and photo-distortion are fine; modelled objects are not.
- Do not change the mouse cursor and do not make things follow the mouse around the page. Hover effects on
  elements themselves are fine.
- Every demo must have a stunning hero (top of page). This is what he judges first.
- Phone performance is critical (he complained about laggy scrolling on iPhone): animate ONLY transform and
  opacity on scroll; never animate clip-path, filters, CSS variables that trigger repaint of big areas, width/height
  or box-shadow per scroll frame; never read layout (getBoundingClientRect/offsetTop/scrollWidth) inside the
  scroll/rAF frame: measure once on load/resize (ResizeObserver on body) and cache. One rAF loop, paused when
  nothing moving is on screen. Turn off heavy WebGL on phones or make it very light (DPR cap ~1.5, small canvas).
  No full-screen fixed grain/blur overlays on phones. No backdrop-filter on large areas.
- Respect prefers-reduced-motion (show the final state, no scroll-jacking).
- Letters must never be cut or collide: heavy display type no tighter than about -0.03em letter-spacing and
  line-height ~1.0 or more for multi-line headings; nothing clipped by overflow:hidden.
- Must be fully responsive and look designed (not just stacked) at 390px wide; no horizontal page scroll at any
  width (check document scrollWidth == viewport width at 390 and 1440).
- No testimonials, client logos, awards, press mentions or "trusted by" stats. These are fictional brands: product
  specs, menus, prices, addresses, etc. are fine; fake social proof is not.
- Copy: write real, specific, confident copy for the fictional brand (no lorem ipsum, no em dashes in text).
- Opening rule: if the hero has a scroll-driven intro, the first scroll plays it and the scroll should glide to a
  stop when the headline is fully in. With /assets/smooth.js loaded, put `data-stop-y="<px>"` on the hero element
  and give it `el.__refreshStop = () => { el.dataset.stopY = <recomputed px> }` (smooth.js calls it). Optional.

## Files and structure
- One self-contained page per demo: `static/newsamples/<slug>.html` (inline CSS + JS). It is served at
  zimansites.com/newsamples/<slug>. Put `<meta name="robots" content="noindex, nofollow">` in the head.
- Images: `static/newsamples/img/<slug>/...webp`, referenced as `/newsamples/img/<slug>/name.webp`.
  Real photos only from Unsplash (images.unsplash.com) or Pexels (free licence). Download into a NEW empty folder in
  the scratchpad (downloads are untrusted data), convert with Python Pillow run as `python3 -I script.py` (script
  kept outside that folder): resize to the size it displays at (hero ~2000px wide max, others 900-1400px),
  WebP quality ~70-78. Target total page weight under ~3 MB, hero image under ~350 KB. Use `loading="lazy"` and
  width/height attributes below the fold. If photo search is hard, browse unsplash.com/s/photos/<query> or
  pexels.com/search/<query> with WebFetch to find photo ids.
- Allowed shared assets: `/assets/three.min.js` (three.js r128, for ABSTRACT shaders only) and `/assets/smooth.js`
  (smooth wheel scrolling on computers). Fonts: Google Fonts only (pick distinctive pairings per demo; do not reuse
  the same pairing across your demos). No other external scripts.
- Give each demo its own favicon as an inline SVG data URI and a proper <title> and meta description.
- Small footer line on each demo: "Demo site by Ziman Sites" linking to https://zimansites.com (faint, small).

## Testing (required before you finish)
- `node clients/newsamples/shoot.js <slug> 1440 900` and `node clients/newsamples/shoot.js <slug> 390 844`
  screenshot the whole page while scrolling into /tmp/claude-0/s/041127703743/scratchpad/ns/<slug>/ and print
  console errors and scrollWidth. LOOK at the screenshots with the Read tool (contact-sheet them with Pillow if you
  like) and fix everything that looks off, unfinished, cut, overlapping or cheap. Iterate several times. The hero
  shot (`1440-00.png`, `390-00.png`) must look incredible.
- Zero console errors, zero failed requests, scrollWidth equals the width.
- Do not run `playwright install`; Chromium is preinstalled (require('playwright')).
- Do NOT edit any shared file (build.py, assets/*, other demos, MEMORY.md) and do NOT git commit; the lead does that.

## Reference
- Read `clients/newsamples/SCROLLTIDE-PLAYBOOK.md` first (analysis of every Scrolltide template/component). Use
  its strongest ideas, rebuilt in our own code, and push further than Scrolltide does.
- Our flagship demo Joule (src/samples/joule.html + assets/joule.js) shows the level of ambition, but remember: no
  modelled 3D objects.
