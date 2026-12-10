# Concept C: "DNA" (/concept3)

Ryder's own idea (Dec 10): "look at garrizmudze.com its a peachworld.io demo. i dont like the parts where its not like the dna
scrolling but when its DNA scrolling, its literally PERFECT on mobile view. its super clean so make the 3rd style SUPER clean
like that. bascially a replica. has to be just as mobile friendly".
His colour choice: **"Light grey, navy accents"**.

So concept 3 is a near-replica of the DNA-scrolling parts of garrizmudze.com, in our colours and with our story.
We rebuild it ourselves: our own helix (made in three.js by our code), our own words, our own layout code.
Never download, copy or trace their files (their dna-v1.glb, HDR, scripts, fonts, text).

Reference shots of garrizmudze.com (look at them before you start, they are the target feel):
- Phone, whole page: /tmp/claude-0/s/041127703743/scratchpad/garri/sheet-m1.jpg and sheet-m2.jpg
  (frames m-000..m-050 top to bottom; m-000..m-003 hero, m-017..m-020 the helix rising through, m-049..m-050 the ending).
- Desktop, whole page: /tmp/claude-0/s/041127703743/scratchpad/garri/sheet-d.jpg (d-00..d-03 hero, d-12..d-13 helix + quote).
- Phone hero, frame by frame while scrolling: /tmp/claude-0/s/041127703743/scratchpad/garri/sheet-h.jpg (the helix turns
  and slides up and out of frame while the text stays where it is).
- Single frames: /tmp/claude-0/s/041127703743/scratchpad/garri/shots/.
Copy ONLY the DNA parts. Ryder dislikes the rest: NO black sections, no portrait, no logo grids or "Featured in" rows, no
insights cards, no green cell blob.

## The one idea
"Every business has its own DNA. We build your website from yours."
A huge glossy white double helix drifts, turns and travels through a calm light grey page as you scroll. Text is small, centred
and quiet, with one italic serif word per line doing the accent. Lots of air. It should feel like a premium tech/biotech brand:
clean, expensive, futuristic, effortless on a phone.

## Look
- Page: one flat light grey, cool not warm: #e4e5e9 (Garri uses a neutral #e3e3e3; ours leans a touch blue). No gradients on
  the page, no section colour changes. Every section sits on the same grey (the footer too).
- Navy is the brand colour (Ryder: "you cant change up the primary color, the navy that u made"):
  - text #0a1433 (headlines, body), secondary text #12235a at 72% (or #3b4566), labels #12235a at 60%
  - accent #2a4fc4 (links, small active states, the Recommended tag, focus rings), deep #1d3a8f
  - main CTA: solid navy pill (#0a1433 background, white text, 999px radius); hover #12235a. Secondary: navy outline pill
  - hairlines rgba(10,20,51,.12); cards white #f7f8fa or #fff with a 1px hairline and a very soft shadow
  - NO other hue anywhere (no green, teal, orange, purple). Demo screenshots keep their own colours.
- Type (Google Fonts):
  - Inter Tight 400 (and 500 for small UI) for everything; set it light and roomy like Garri's sans.
  - Instrument Serif italic 400 for the accent words (one or two per sentence, exactly like "modern health." on Garri).
  - IBM Plex Mono 400/500 for the few small uppercase labels (11-12px, letter-spacing .08em).
  - Sizes: hero headline about 52px on desktop (clamp 30-56px), 28-30px on a phone; statements 24-28px desktop, 20-22px phone;
    body 16-17px. Centred, text-wrap: balance, line-height about 1.15 for headlines, 1.5 for body. No negative letter-spacing.
- Nav: the shared [[NAV]] restyled to sit on the grey: navy text links, small; the Ziman Sites wordmark/logo in navy (if the
  logo is an image that only works on dark, use a navy version via CSS filter or the existing SVG with a navy fill). Its
  "Get started" becomes the navy pill. Transparent background over the grey; when scrolled, a soft grey glass
  (rgba(228,229,233,.8) + blur on desktop only, solid on phones).
- The drawer, settings and the package popup ([[DRAWER]] [[SETTINGS]] [[POPUP]]) may stay in their live navy look (they are
  overlays), or be restyled light if it can be done cleanly. Nothing may break.

## The helix (the star; the ONLY 3D on the page)
Built by us in three.js ({{THREE}} / {{ASSETS}}three.min.js, r128, already self-hosted). One full-screen WebGL canvas,
position: fixed behind the content (pointer-events: none), transparent (alpha) so the grey shows through. Text sits ABOVE it
(the helix passes behind the words, like Garri's hero).
- Geometry, procedural:
  - Two backbone strands: TubeGeometry along two helical curves 180 degrees apart (a twisted ladder, like Garri's), thick and
    round (tube radius about 0.22 x helix radius), smooth: radialSegments 32 / tubularSegments about 160 per turn on desktop,
    20 / 90 on phones. Ends that show on screen get rounded caps (half spheres).
  - Rungs: thin cylinders (radius about 0.06 x helix radius) between the strands, about 10 per turn, one InstancedMesh.
  - Pitch: tune by eye against the Garri shots (roughly one turn per 3.5 x helix radius). 5-6 turns long for the hero piece.
- Material: MeshPhysicalMaterial, near white #f3f4f7, roughness about .22, metalness 0, clearcoat 1, clearcoatRoughness .12.
  Lighting from an environment map we generate ourselves: a small "studio room" scene (a grey box with 3-4 bright emissive
  panels as soft boxes, one panel faintly blue #2a4fc4 at low strength so the highlights carry a hint of our navy) baked with
  PMREMGenerator.fromScene. Plus a soft hemisphere light. renderer.outputEncoding = sRGBEncoding, ACESFilmic tone mapping,
  physicallyCorrectLights. Goal: the soft, glossy, porcelain look of Garri's helix, with gentle self-shading. Tune it with
  screenshots side by side with the Garri frames until it is just as good. A slight soft blur on the strand nearest the camera
  is a nice extra on desktop only, if it can be done cheaply; skip it otherwise.
- Motion (scroll drives everything; a very slow idle turn is fine):
  - Act 1, hero: the helix lies big and diagonal across the screen behind the headline (top-left to bottom-right, close to the
    camera, partly out of frame, like Garri d-00 / m-000). Scrolling turns it on its own axis and slides it up and out of the
    frame (Garri sheet-h.jpg) while the hero text stays in place (sticky hero).
  - Act 2, interlude: the helix comes up from below the screen, vertical and slightly tilted, turning as it rises, passes
    BEHIND a small centred statement and leaves at the top (Garri m-017..m-020, d-12..d-13).
  - Act 3 (optional, only if it stays clean): a second, shorter pass later on (for example behind "How it works"), from a
    different angle, so the page keeps its DNA feel.
  - Act 4, ending: a field of 10-16 short helix pieces (1-1.5 turns each, same material, random sizes and angles) floating
    around the final CTA, drifting and turning slowly, a little parallax with scroll (Garri m-049..m-050). On phones 7-9
    pieces. Keep the middle (the text and button) clear.
  - Between acts, when no helix is on screen, stop rendering (no draw calls at all).
- Performance rules for the canvas:
  - One canvas, one renderer, one rAF loop for the whole page; it renders only while a helix is on screen and something
    moved (scroll, idle turn); pause when the tab is hidden.
  - Scroll position is read once per frame (window.scrollY) and mapped to each act with section offsets measured once on
    load/resize. Never read layout inside the frame.
  - DPR: desktop min(devicePixelRatio, 2); phones and tablets min(devicePixelRatio, 1.5). antialias true.
  - Budget: under 120k triangles and under 30 draw calls on desktop; under 60k triangles on phones.
  - iOS: size the canvas to the large viewport (100lvh / the max innerHeight seen) and ignore height-only resizes on touch
    devices, so the URL bar showing/hiding never causes a resize or a jump.
  - Note: Chromium in this container renders WebGL on the CPU (SwiftShader), so frame rates measured here are far below a real
    phone. Judge speed by the JS time per frame (target under 2 ms), the triangle and draw-call budget above and the absence
    of layout reads, not by the fps you see in headless Chromium. Do not remove the helix from phones because of headless fps.
- Loader: the site's loader waits for a 3D ready signal. After the helix's first frame is drawn, dispatch
  new CustomEvent('zs:progress', {detail: 1}). If WebGL is not available, add class zs-no3d to <html> (the loader then lifts
  on load) and show the fallback still instead.
- Fallback still: render the hero pose once with our own scene in headless Chromium and save it as a WebP (2x, about 2400 px
  wide, plus a phone crop) in assets/c3/. It is shown when WebGL fails and for prefers-reduced-motion.
- Reduced motion: no scroll-driven turning or travelling. Show the still (or the helix in fixed calm poses per act). The page
  must read completely.
- Phones: Ryder explicitly wants the DNA scrolling on phones too ("when its DNA scrolling, its literally PERFECT on mobile
  view"). Phones get the same acts with lighter geometry. The hero may be sticky for up to about one extra screen of scroll
  (native scroll, position: sticky, no scroll-jacking). Nothing else is pinned on phones.

## Sections (all on the one grey; big vertical spacing like Garri, but no empty screens)
1. HERO (sticky stage; desktop about 200vh tall in total, phone about 170svh)
   - Centred headline, 2 lines: "Custom websites, built from" / "your business's *own DNA.*" (italic serif on "own DNA.").
     Alternative if it reads better: "Every business has its own *DNA.*" / "We build your website from *yours.*"
   - Bottom-left small intro, 2-3 lines, max about 34ch: "Ziman Sites designs and hand-builds animated websites for
     businesses. *No templates,* ever."
   - Bottom row where Garri has "Featured in" logos: OUR REAL FACTS in IBM Plex Mono, small: "FROM $284 · PAID ONCE ·
     3 ROUNDS OF REFINEMENT · ON TIME OR A FULL REFUND" (wraps to 2 lines on phones). Never press logos.
   - A small navy "Get started" pill and/or "See our work" text link near the intro is fine; keep it quiet.
   - Desktop opening (house rule): one scroll plays Act 1 (the helix turns and slides up and out), then the scroll glides to a
     stop right when the helix has finished its move, with the headline, intro and facts fully in view. Use data-stop-y on the
     stage plus window.__refreshStop, exactly like the demos (static/newsamples/grain.html, measure()).
2. STATEMENT (Garri m-023 style: one or two small centred paragraphs, lots of air)
   - "Most websites start from a *template.* Yours starts from *you:* your story, your customers, the way you work."
   - Optional second line: "We turn that into a site that *moves,* reads well on *every screen,* and is built to order."
3. THE WORK (our demos; Ryder's main brief: "high quality images like the demos that make it come to life")
   - Small centred title: "Our *work.*" with a mono label "21 DEMOS · BUILT FROM A BLANK PAGE".
   - Desktop: a calm grid of 6-8 of our best demos as large rounded screenshots (radius 16px, 1px hairline, very soft shadow),
     2 columns with a gentle stagger, each with its name and "Premium / Professional / Starter" + kind in small text below.
     Use the d1 shots (the moment after each demo's opening). Each card links to its demo page. Hover: a small lift and the
     shadow deepens (normal hover, nothing follows the pointer).
   - Phone: a horizontal swipe row (scroll-snap) of the PHONE shots (m0 or m1) at about 72vw wide, rounded, with a
     "See all 21 demos" link to Portfolio under it. No sideways scroll of the page itself.
   - Images razor sharp (srcset: 960 / 1600 / 2400 desktop, 780 / 1170 phone). Lazy-load below the first view.
4. HELIX INTERLUDE (Act 2): the helix rises through the screen behind ONE small centred line:
   "Your website should be as *unique* as your business." (No quote marks, no attribution.)
5. HOW IT WORKS (Garri's centred small paragraphs, one after another, with a mono step label above each):
   - 01 / 04 "Pick your *package.*"  Starter, Professional or Premium, paid once.
   - 02 / 04 "We design and *hand-build* it."  Custom code, made for your business.
   - 03 / 04 "Three rounds of *refinement.*"  You tell us what to change, we change it.
   - 04 / 04 "Launch *on time,* or a full refund."
   (Use the exact facts from research/demos-and-content.md Part 2; reword only.)
6. PACKAGES: the shared [[TIERS]] and [[GUAR]], restyled light: white cards, navy text, hairline borders; Premium
   ("Recommended") gets the navy treatment (navy border or a navy fill with white text) and the solid navy button; the others
   get navy outline buttons. Title: "Pick your *package.*" Mention the Website Care Plan ($48/month, optional) only if
   [[TIERS]]/[[GUAR]] do not already.
7. REVIEWS: the shared [[REVIEWS]] (live Whop widget), restyled light. Title: "What clients *say.*"
8. ENDING (Act 4): the field of helix pieces around a centred
   "Let's build your *website,* / *together.*" and a navy pill "Get started" (data-start). Small line under it:
   "Or email us" linking to the same contact as the live home (keep its exact address/link).
9. FOOTER: the shared [[FOOTER]], restyled light on the same grey (navy text, hairline on top).

## Desktop vs phone
- Same page, same acts. Desktop: bigger helix, more segments, optional soft blur on the near strand, the demo grid.
- Phone (the priority, it must be as perfect as Garri's phone view): native scroll, the sticky hero only, the helix acts on
  the fixed canvas, the demo swipe row, big tap targets (44px+), comfortable 20-24px side gutters, nothing cut off.
- Tablet (768-1100): phone layout scaled up, or the desktop grid with 2 columns if it fits cleanly.

## Do not
- No black or navy-filled sections, no logo walls, no "Featured in", no fake numbers, no testimonials outside [[REVIEWS]].
- No other 3D objects, no drawn 2D illustrations. The helix is the only rendered object.
- No fading/lighting-up/staggered text reveals. No text-stroke. No negative letter-spacing. No em dashes.
- No cell blobs, particles, glows or gradients on the page. Keep it SUPER clean.
