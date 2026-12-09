# Round 3 fixes (Ryder, Dec 9). Applies to every demo in static/newsamples/ (not Joule).

Read BRIEF.md and BRIEF2.md first for the house rules. Then these, which override them:

1. **No fading or lighting-up text.** Every piece of text is simply there, at full strength, normal.
   Remove all of these: scroll "light-up" paragraphs (words going from dim to bright), text that fades or
   slides in on reveal, per-letter / per-word stagger reveals, blurred-in text. Body copy, headings, labels:
   all fully visible from the start. (Images, panels and the hero's signature animation may still move,
   but no text may ever be dim, half-faded or invisible waiting for a scroll.) The hero headline may still
   be part of the opening animation, but it must never sit faded or half-drawn: if in doubt, show it solid.
2. **No outlined / hollow letters** (`-webkit-text-stroke`, `text-stroke`, transparent text with a stroke,
   SVG stroke-only text). Ryder calls these "the negative letters" and hates how they look (overlapping
   contours show inside the letters). Use solid fills only. **No negative letter-spacing anywhere** either
   (the lead already set every `letter-spacing:-x` to 0; do not add any back). Letters never touch.
3. **Images must be sharp.** Ryder: "the images are SO SO SO blurry". Every photo must have at least
   1.5x (hero: 2x up to 2400 px) the pixels of the largest size it is shown at on a 1440 desktop and on a
   390 phone at DPR 3, and be saved at WebP quality 80 to 86 (no lower). No upscaled small images, no
   blurred photos used as graphics, no CSS `filter: blur()` on photos except intentional depth backgrounds.
   If a source photo is too small, find a bigger one (Unsplash: download via images.unsplash.com with
   `?w=2400&q=90&fm=jpg`, then convert). Budget: up to 1.6 MB of images per demo (the old 500/900 KB caps
   are gone). Check by eye: open a 1440 screenshot at DPR 2 and zoom into every photo.
4. **Mobile intro must run smoothly (60 fps on a phone).** Ryder: every demo is "super low FPS in the
   intro on mobile". Find and remove the cost. Typical causes, fix all you find:
   - WebGL / canvas at full devicePixelRatio: cap the canvas to DPR 1.5 on phones (1 for full-screen
     shaders), and to max 2 on desktop. Lower shader work on phones.
   - `filter` (blur, drop-shadow, brightness) or `backdrop-filter` on large or moving elements; animating
     `clip-path`, `mask`, `width/height/top/left`, `box-shadow`, or `background-position` per frame;
     `mix-blend-mode` over big areas; big SVG filters. Replace with transform/opacity only.
   - layout reads in scroll handlers (getBoundingClientRect, offsetTop per frame): measure once on
     load/resize, then use scrollY only. One rAF loop, only while something is moving.
   - Huge images being scaled every frame: give them `will-change: transform` only while animating, use a
     phone-size image source on phones (`<picture>` / srcset).
   - Many stacked transformed layers; heavy box-shadows on moving cards.
   Test: Playwright at 390x844, `isMobile:true, hasTouch:true, deviceScaleFactor:3`, CPU throttled 4x via
   CDP (`Emulation.setCPUThrottlingRate`), scroll through the intro in small steps with rAF timing, and
   report the average and worst frame time before and after. Aim for no frame over 20 ms on the throttled
   run (headless WebGL is software-rendered, so judge shader pages by the drop you made, not the absolute).
5. Keep everything else that works. Keep noindex, the footer credit line, smooth.js stops, reduced-motion.
   Re-shoot with `node clients/newsamples/shoot.js <slug> 1440 900` and `390 844` and look at every shot.
6. Do not commit. Do not touch files outside your demos (and their img folders).
