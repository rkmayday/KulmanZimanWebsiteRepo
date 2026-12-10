# Concept B: FIRST LIGHT

A cinematic product launch, where our demos are the products.

Design concept for the new Ziman Sites home. Written Dec 10, 2026 by the concept-B step. Not committed (the orchestrator commits).
Nothing else in the repo was changed.

**Where it gets built** (from `clients/zs-redesign/make-concepts.py`; concept B = 2):

| What | Path |
|---|---|
| Page template (with the `[[...]]` shared parts) | `clients/zs-redesign/concept2.html` |
| Generated page (`python3 clients/zs-redesign/make-concepts.py 2`) | `src/samples/zs-concept2.html`, published by build.py at **/concept2** (noindex) |
| Look | `assets/zs-c2.css` |
| Motion | `assets/zs-c2.js` |
| This concept's own pictures | `assets/c2/` (phone crops in `assets/c2/m/`) |
| Shared demo shots | `assets/u2/demos/` (names as in the re-shoot: `<slug>-d{0-4}-{2400,1600,960}.webp`, `<slug>-m{0-2}-{1170,780}.webp`) |

Class prefix `c2-`, body class `c2`. If this concept later becomes `/update2` or the home, the names can stay.

**Built from:**
- `research/demos-and-content.md` (content inventory, plumbing)
- `research/scrolltide-templates.md` and `research/scrolltide-components.md`
- `research/ai-libraries.md`
- `research/photos.md` (F01-F59)
- `research/demo-shots.md` (the 2x re-shoot)
- MEMORY.md and CLAUDE.md
- Three working mocks I rendered with Playwright to check the numbers in this file: the opening at its first frame and at its stop, the GRAIN layer explode, and the Aurel iris. They are in `/tmp/claude-0/s/041127703743/scratchpad/conceptB-work/` (`mock/`, `xpl/`, `iris/`, `grade/`; scratch space, can be wiped).

---

## 1. Name and pitch

**FIRST LIGHT.** In astronomy, "first light" is the first picture a new telescope takes, the moment its aperture opens for the first time. Here the aperture opens between two giant words.

**Pitch:**
1. The page opens like a keynote. Two giant lines, "Built from" and "a blank page.", sit on black with a thin crack of light between them, and one scroll pulls that crack open into a widescreen, razor-sharp shot of Joule, our flagship demo, then glides to a stop with the headline fully in.
2. Every package then gets its own launch chapter, each built on one camera move over real screenshots of our demos:
   - Premium as Joule's seven real pages
   - Professional as GRAIN's hero pulled apart into its actual layers, with engineering callouts, then built back up as you scroll
   - Starter as Aurel's ring opening into the full page
   - then all 21 demos gathering into one lineup.
3. It beats the demos because it is made of them, staged with the restraint of a hardware launch on a black, cobalt and hairline "instrument" system that reads as a future-facing tech company. Phones get their own calm, fast, swipeable version with the same sharp pictures and none of the heavy motion.

**Why it beats our best demos:**
- **Our real work is the hero.** It is our real work at full size: the visitor's first scroll reveals a website we built, not a stock photo or a generated object.
- **It has a bigger signature move than the demos have.** The split-headline aperture, the layer explode and the iris are "how did they do that" moments. They prove the craft and tell the story at the same time: built from a blank page, built in layers, one page with total focus.
- **The proof is honest:** real demos, real pages, real prices, the real review, the real guarantee. There is no invented social proof.

---

## 2. Art direction

### 2.1 Palette

**One accent only: cobalt.** Everything else is black, white and hairlines. The demos bring their own colour inside their frames; we never tint or grade them. There is no neon glow, no starfield and no navy space look; Ryder rejected that on /update.

| Token | Hex | Use | Contrast on `#050607` |
|---|---|---|---|
| `--c2-ink` | `#050607` | Page background, shutters, the black point of every graded photo | |
| `--c2-ink-2` | `#0b0d10` | Raised surfaces: cards, popups, footer panels | |
| `--c2-ink-3` | `#13161b` | Inputs, hover fill, chips, package cards inside popups | |
| `--c2-line` | `rgba(232,238,247,.12)` | Hairlines, card borders | |
| `--c2-line-2` | `rgba(232,238,247,.24)` | Strong hairlines: screen frames, crosshairs, ghost buttons | |
| `--c2-fg` | `#eef1f5` | Headlines, body | 17.9 : 1 |
| `--c2-fg-2` | `#a6aebb` | Ledes, secondary text | 9.1 : 1 |
| `--c2-fg-3` | `#7f8896` | Mono labels, captions | 5.7 : 1 |
| `--c2-sig` | `#4d8dff` | The one accent: focus rings, the process beam, the range fill, the Recommended frame, live dots | 6.3 : 1 |
| `--c2-sig-2` | `#7fb0ff` | Small cobalt text (the Recommended tag, active labels) | 9.2 : 1 |
| `--c2-key` | `#dfe9ff` | Key light: the opening's crack of light, the head of the beam | |

**Rules:**
- `body.c2` background is `#050607`. `theme-color` is `#050607`.
- No gradients on UI. The only gradients allowed: the crack-of-light glow and the dark overlays on photos.
- No shadows or glow on text, ever.

### 2.2 Type

**Google Fonts link** (all three verified served; latin woff2 sizes about 48 KB + 40 KB + 30 KB):

```
https://fonts.googleapis.com/css2?family=Hubot+Sans:wdth,wght@125,700..800&family=Mona+Sans:wght@400..600&family=IBM+Plex+Mono:wght@500;600&display=swap
```

| Role | Font | Settings |
|---|---|---|
| Display (H1, H2, big prices, the quote) | **Hubot Sans**, expanded | `font-family:"Hubot Sans",system-ui,sans-serif; font-stretch:125%; font-weight:800` (H3 and the quote: 700) |
| Body and UI | **Mona Sans** (Hubot's sibling, same skeleton) | 400 body, 500 UI, 600 buttons |
| Labels, readouts, captions | **IBM Plex Mono** | 500, uppercase, `letter-spacing:.08em`, never under 12px |

**Pairing logic.** Hubot Sans Expanded is wide, engineered and confident at 0 tracking: it reads like a hardware launch. Mona Sans is the same design at a normal width, so the body text feels part of one system. Plex Mono is the technical layer for labels and readouts. Inter Tight is no longer loaded: set `body.c2{--d:"Mona Sans",system-ui,sans-serif}`, so every shared part (popup, settings, order form, footer) re-fonts to Mona.

**Desktop scale (1440 wide):**

| Element | Font | Size / line-height |
|---|---|---|
| H1 (opening) | Hubot 800 | 112px, line-height 1, one line per span. It scales with `--k` (see 3.1) |
| Chapter H2 | Hubot 800 | 88px / 1.08 (2 lines) |
| Section H2 | Hubot 800 | 56px / 1.08 |
| Lineup H2 | Hubot 800 | 48px |
| H3 | Hubot 700 | 24px / 1.2 |
| Big price | Hubot 800 | 56px (tuner 72px) |
| Quote | Hubot 700 | 56px / 1.15 |
| Lede | Mona 400 | 18px / 1.5, `--c2-fg-2` |
| Body | Mona 400 | 17px / 1.6 |
| UI and links | Mona 500 | 15px |
| Buttons | Mona 600 | 15px |
| Labels | Plex Mono 500 | 12px, uppercase, +.08em, `--c2-fg-3` |
| Readouts | Plex Mono 500 | 13px, `font-variant-numeric: tabular-nums` |

**Phone scale (390 wide):**

| Element | Size / line-height |
|---|---|
| H1 | 42px / 1 |
| H2 | 36px / 1.08 |
| Section H2 | 32px |
| Body | 16px / 1.55 |
| Lede | 17px |
| Mono labels | 12px |
| Big price | 40px |
| Quote | 30px / 1.2 |

**Type rules** (house rules, enforced in `zs-c2.css`):
- No negative letter-spacing anywhere. zs-draft.css has 17 negative rules (including the global `h1,h2{letter-spacing:-.035em}`), and zs-order.css has one. Neutralise them all:
  - first, `body.c2 *,body.c2 *::before,body.c2 *::after{letter-spacing:0!important}`
  - then add positive tracking back only for the mono labels, with `!important`: `.c2-mono, .ld-row, .set-k, .stp-card small, .stp-card em, .zh-pk small, .zf h3, #order-modal .eyebrow` get `letter-spacing:.08em!important`
- Multi-line display headings use line-height 1.08 or more. At 1.0, the descenders in "pages." touch the ascenders in "world.".
- Nothing clips text:
  - no `overflow:hidden` on any element that holds display type
  - no text-stroke or outlined letters
  - no `background-clip:text`
- Text is never faded, blurred, lit up, typed or revealed letter by letter or word by word. Headlines in scroll scenes only ever move as whole blocks, at full strength.
- Use `font-variant-numeric: tabular-nums` on prices and readouts.

### 2.3 Grid

| Width | Margins | Columns | Gutter |
|---|---|---|---|
| Desktop 1101+ | 64px (48px at 1101-1279) | 12 | 24px |
| Tablet 768-1100 | 40px | 8 | 20px |
| Phone below 768 | 20px | 4 | 12px |

- Desktop content is at most 1312px wide, centred.
- 8px vertical rhythm.
- Section spacing is 160px on desktop, 120px on tablet and 88px on phone.
- **Opening "design box".** The opening (and the Aurel iris) is laid out in a 1440x900 design box. It is scaled by `k = min(innerWidth/1440, innerHeight/900)` and centred, with offsets `ox = (innerWidth - 1440k)/2` and `oy = (innerHeight - 900k)/2`. Every opening number below is at 1440x900 (k = 1).
  - In CSS: `--k: min(calc(100vw / 1440), calc(100vh / 900))`, `--ox: calc((100vw - 1440 * var(--k)) / 2)`, `--oy: calc((100vh - 900 * var(--k)) / 2)`.
  - Use `px * var(--k)` everywhere inside the opening.
  - Shutters and photo bands always span the full viewport width.

### 2.4 Motion language

**One idea: the camera, not the text.**

Things that move:
- apertures (shutters and an iris)
- dolly zooms (uniform scale on photos and screenshots)
- a layer explode in CSS 3D
- gathers (tiles converging into a lineup)
- hairline draws (`scaleX` / `scaleY`)
- hard cuts between screenshots, like a flipbook

Text only ever moves as a whole block, carried by the camera move it belongs to. Nothing follows the mouse except the existing blend cursor.

| | Desktop (1101+, fine pointer, motion allowed) | Phones and tablets |
|---|---|---|
| Scrolling | Scroll-scrubbed and pinned. The engine lerps 0.14 per frame toward the scroll target, on top of smooth.js's own glide. | Native scrolling only, no pins |
| Motion | | One-time CSS intros (shutters and lines, 900ms) and small one-shot image rises (16px, 600ms, transform only, never a fade; IntersectionObserver) |
| Allowed properties | Transform, plus opacity only on non-text decoration (the glow, glass plates) | Transform only (opacity only on non-text) |

**Easings:**
- `out3 = 1-(1-t)^3` for apertures, so they open fast and settle into the stop
- `io3` (cubic in-out) for camera moves
- linear for hairline draws

**UI timings:**

| Interaction | Timing |
|---|---|
| Hover | 200ms `cubic-bezier(.2,.7,.2,1)` |
| Panels | 320ms |
| Load hairlines | 600ms |

**Never:**
- opacity on text
- crossfades between screenshots (text inside them would fade)
- `clip-path` or `filter` animations
- animated `backdrop-filter`
- cursor-driven anything

### 2.5 Photo grade

Real photos (F-numbers from `research/photos.md`) are used only as cinematic interludes and backdrops. Demo screenshots are never graded.

**Look:**
- blacks crushed to the page black `#050607`, so photos melt into the page
- shadows a touch cooler
- colour calmed by 10%
- a soft vignette, corners about 18% darker
- each frame's warm accent kept: F12's red trails, F09's amber horizon, F15's warm windows

**Recipe** (tested on Dec 10; it produced every crop in this file, desktop and phone, with the sizes listed). Run it with `python3 -I` because the photos are downloaded files. Keep the script outside the photo folder.

```python
# grade.py SRC OUT WIDTH [x0 y0 x1 y1] [--flip] [--soft] [--q=82]
import sys
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter
a = sys.argv[1:]; flip = '--flip' in a; soft = '--soft' in a
q = next((int(x[4:]) for x in a if x.startswith('--q=')), 82)
a = [x for x in a if not x.startswith('--')]
src, out, width = a[0], a[1], int(a[2])
im = Image.open(src).convert('RGB')
if flip: im = im.transpose(Image.FLIP_LEFT_RIGHT)
if len(a) >= 7: im = im.crop(tuple(int(v) for v in a[3:7]))
im = ImageEnhance.Color(im).enhance(0.9)
def lv(lo, hi, black): return [max(0, min(255, round(black + (i - lo) * (255 - black) / (hi - lo)))) if i > lo else black for i in range(256)]
r, g, b = im.split()
im = Image.merge('RGB', (r.point(lv(14, 255, 5)), g.point(lv(13, 255, 6)), b.point(lv(10, 250, 7))))
w, h = im.size
m = Image.new('L', (w // 8, h // 8), 0); ImageDraw.Draw(m).ellipse((-w // 16, -h // 16, w // 8 + w // 16, h // 8 + h // 16), fill=255)
m = m.filter(ImageFilter.GaussianBlur(w // 40)).resize((w, h), Image.BILINEAR)
im = Image.composite(im, ImageEnhance.Brightness(im).enhance(0.82), m)
im = im.resize((width, round(h * width / w)), Image.LANCZOS)
if soft: im = im.filter(ImageFilter.GaussianBlur(0.5))
im.save(out, 'WEBP', quality=q, method=6)
```

**Sources.** The 2400px local copies are in `/tmp/claude-0/s/041127703743/scratchpad/u2-photos-raw/final/`. If that folder is wiped, download again using the links in photos.md, into a new empty folder.

The crops below are in the 2400px copies' pixels. Measured sizes after grading:

| Out file | Source | Crop (x0 y0 x1 y1) | Options | Out size | KB |
|---|---|---|---|---|---|
| `c2/f12-2400.webp` | F12, night road with light trails (Jack White) | 0 50 2400 1550 | `--soft --q=80` | 2400x1500 | 248 |
| `c2/f09-band-2400.webp` | F09, Los Angeles at blue hour (Benni Talent) | 0 330 2400 1264 | | 2400x934 | 148 |
| `c2/f48-band-2400.webp` | F48, fibre-optic tip (Compare Fibre) | 0 456 2400 1256 | `--flip` | 2400x800 | 57 |
| `c2/f15-band-2320.webp` | F15, lit office towers (Tsuyoshi Kozu) | 80 150 2400 763 | | 2320x613 | 126 |

- `--soft` is a 0.5px blur after the resize. It takes the road grain out of F12, which otherwise weighs 350 KB; at 1440 it cannot be seen.
- F15's crop stays above the "Oakwood" sign on the left-hand building, so no lettering shows.
- **Why these four.** Concept A (Mission Control) already uses F02, F11, F13, F25, F46 and F47. B uses none of them, so the designs look different side by side.

### 2.6 Instrument layer and components

This is the "futuristic IT/tech" layer, done with typography and hairlines only. There are no drawn pictures and no 3D objects.

**Section labels.** Every chapter starts with a mono label, for example `01 · Premium · 4–7 pages`, preceded by a 24px hairline (`--c2-line-2`) 12px to its left.

**Crosshairs.** These are "+" marks: 12x12, two 1px lines in `--c2-line-2`, centred on the corner they mark.

**Screen frames.** A demo shown as a product sits in a "screen" made of:
- radius 16
- 1px `--c2-line-2` border
- no browser chrome, no address bar, no fake device. The scrapped /update used a browser-window look; this concept never does.

**Readouts.** These are mono captions that change instantly, never fading. Examples: `Aurel · 02 / 03 · Quiet on, 21 dB` and the chapter readout in the nav.

**Buttons:**

| Kind | Style |
|---|---|
| Primary | `--c2-fg` background, `--c2-ink` text, height 48 (phone 52), padding 0 22, radius 999, Mona 600 15px. Hover: `#fff`. |
| Ghost | Transparent, `box-shadow: inset 0 0 0 1px var(--c2-line-2)`, `--c2-fg` text. Hover: inset `--c2-fg-3` and fill `rgba(232,238,247,.05)`. |
| Text link with "↗" | Mona 500 15px; underline (offset 4px) on hover |

- Focus: `outline: 2px solid var(--c2-sig); outline-offset: 3px` on everything focusable.
- Restyle the shared `.btn` and `.btn.ghost` under `body.c2` to match. The shared `.btn` is 52px tall with Inter 700.

**Tiles** (demo screenshots as links):
- radius 12, 1px `--c2-line`, `--c2-ink-2` behind
- the label chip sits inside, bottom-left: mono 12px on `rgba(5,6,7,.78)`, padding 6px 10px, radius 999
- hover: border `--c2-line-2` and the image scales 1.02 (400ms). That is a normal hover; nothing tracks the pointer.

**Icons in circles.** Gear, burger, close buttons and process markers use `display:grid; place-items:center`, with even-pixel icon sizes, so every icon sits exactly centred.

### 2.7 Where each effect comes from (the Scrolltide rule)

We have no Scrolltide licence, so every effect below is rebuilt in our own vanilla JS/CSS. We copy no Scrolltide (or library) code, prompts or assets. Names are from `research/scrolltide-components.md`, `research/scrolltide-templates.md` and `research/ai-libraries.md`.

| Our effect | Closest pattern we studied | What we change |
|---|---|---|
| P1 opening: the split headline whose two lines ride the edges of an opening band | Scrolltide **Zoom Reveal** (Card, Oct 14: words ride the edges of a media chip that grows to full screen); Animata **Aperture Reveal** | Vertical instead of horizontal. A still 2x demo screenshot, not a video (no videos, Ryder Nov 29). Ends as a framed product shot, with a `data-stop` at the band. |
| P2 Joule's pages standing up | Aceternity **Container Scroll Animation** (a screen that flattens as you scroll) | A grid of seven real pages instead of one screen. Transform only. |
| P3 GRAIN pulled apart into its layers | Scrolltide templates with a word split around a cut-out subject (Macaw, Marea, MIRÉ: photo, word, cut-out); MotionSites **Burger Layers** (an exploded stack) | Our own demo's real layers, captured from the built page. Engineering-style leaders and a legend. It assembles as you scroll. |
| P4 Aurel iris | Zoom Reveal again (words pushed out by the growing media) | A circle that matches the circle in Aurel's own design, then hard cuts down the page |
| P5 lineup gather | The "screen tunnel into a wall of our demos" idea in `scrolltide-templates.md` (from The Rotunda and Aperture) | Flat, with no 3D tunnel. One big screen shrinks into its slot while the wall converges around it. |
| P6 process beam | Aceternity **Tracing Beam**; Scrolltide **Step Path** | One cobalt line drawn with `scaleX`; the markers change colour |
| P7 page dial | Scrolltide **Tuner** (Input, Nov 10) | Instant number swaps, no rolling digits. It drives the real plan links. |

---

## 3. Desktop storyboard (1440x900)

### 3.0 Page skeleton, files and the one engine

**Template `clients/zs-redesign/concept2.html`, in order:**

```html
<!doctype html>
<html lang="en" class="zs-no3d">          <!-- zs-no3d: the loader does not wait 9 s for a 3D scene -->
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Ziman Sites | Custom websites, built from a blank page</title>
<meta name="description" content="Custom, hand-built, animated websites for businesses. No templates. From $284, paid once.">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#050607">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="(the Google Fonts link from 2.2)" rel="stylesheet">
<link rel="preload" as="image" media="(min-width: 768px)" href="{{ASSETS}}u2/demos/joule-d0-2400.webp" imagesrcset="{{ASSETS}}u2/demos/joule-d0-1600.webp 1600w, {{ASSETS}}u2/demos/joule-d0-2400.webp 2400w" imagesizes="100vw" fetchpriority="high">
<link rel="preload" as="image" media="(max-width: 767px)" href="{{ASSETS}}c2/m/joule-band-1080.webp" fetchpriority="high">
<!-- Photos (Unsplash License, no credit required): night road Jack White (F12), Los Angeles at blue hour Benni Talent (F09),
     fibre optic Compare Fibre (F48), office towers Tsuyoshi Kozu (F15). Every other picture is one of our own demo sites. -->
<link rel="stylesheet" href="{{ASSETS}}zs-draft.css">
<link rel="stylesheet" href="{{ASSETS}}zs-c2.css">
</head>
<body class="c2">
[[LOADER]]
[[NAV]]
[[DRAWER]]
[[SETTINGS]]
[[POPUP]]
<main class="c2-main">
  P1 opening · P2 Premium · P3 Professional · P4 Starter · P5 Lineup · P6 How it works · P7 Pricing · P8 Reviews · P9 Finale
</main>
[[FOOTER]]
<script src="{{ASSETS}}smooth.js" defer></script>
<script src="{{ASSETS}}zs-draft-page.js" defer></script>
<script src="{{ASSETS}}zs-c2.js" defer></script>
</body></html>
```

**Not on this page:**
- three.js
- zs-home.js and zs-home-m.js
- any video (Ryder, Nov 29)
- the `zh-sky` div
- a client credit line (this is our own site)

build.py adds the order modal (`with_order`). make-concepts.py swaps `{{S:zs-home}}` for `{{S:zs-concept2}}`. Links use the existing placeholders:
- demos: `{{HOME}}samples/joule`, `{{HOME}}newsamples/grain` and so on (each demo in its own folder per make-drafts.py)
- pages: `{{S:zs-pricing}}`, `{{S:zs-about}}#contact`, `{{S:zs-legal}}#refund`, `{{S:zs-ryder}}`
- `{{P:portfolio}}`
- Get started: `{{P:get-started}}` with `data-start`

**Hooks to avoid** (they belong to zs-draft-page.js and would add fades or tilt):
- `.rv`, `[data-split]`, `[data-sw]`
- `.tier`, `.step`, `.show`, `.si-*`, `#process`, `.idc`, `.sp > i`
- `button[data-theme]`
- Do not reuse `data-size`, `data-set`, `--d` or `--m` for our own things.

`.stage` is free: no shared CSS or JS touches it.

**When `c2-fx` (desktop motion) is on.** These conditions turn the desktop pinned layouts on. Use the same media query in CSS, so there is no layout jump before JS runs:

```css
@media (min-width:1101px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) { /* pins, stages, absolute scene layouts */ }
```

```js
const FX = matchMedia('(min-width:1101px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
```

When FX does not match (phones, tablets, touch laptops, reduced motion, no JS), every section is plain flow layout, as described in 4, 5 and 7.4.

**The engine (`zs-c2.js`, one rAF loop, about 6 KB):**
- Every pinned or scrubbed section is a "scene": `{el, top, h, lo, hi, cur, tgt, live, measure(), render(u)}`.
- `u` is scroll progress in **screen heights from the scene's top**: `u = (scrollY - top) / innerHeight`.
- `measure()` is the only place that reads layout:
  - `getBoundingClientRect` once per scene, plus each scene's own one-off measurements
  - it runs on: `load`, `document.fonts.ready`, `zs:shown`, `zs:remeasure` (zs-draft-page.js fires it when the text size changes), `resize`, and a `ResizeObserver(document.body)` coalesced to one rAF
- On scroll: `scrollY` is read and each scene's `tgt` is set (clamped to `[lo, hi]`), then the loop is kicked.
- The loop:
  - for each `live` scene, `cur += (tgt - cur) * 0.14`
  - it calls `render(cur)`
  - it sleeps when every scene is within 0.0004 of its target
- `live` comes from one IntersectionObserver with `rootMargin: '25% 0px'`.
- The loop pauses on `visibilitychange` when the tab is hidden.
- `render()` only writes `style.transform` (and `style.opacity` on the two non-text decorations), and only when the string changed. Cache it on the element:

```js
const tf = (el, s) => { if (el.__t !== s) { el.__t = s; el.style.transform = s; } };
```

- **will-change.** While a scene's `cur` is changing, add `c2-go` to its root (`.c2-go .c2-mv{will-change:transform}`), and remove it 250ms after it settles. Chrome then re-rasterises the resting frame at full sharpness.
- **Picture decoding.** When a scene comes within one screen, call `img.decode()` on its pictures, including the hidden hard-cut frames, so no cut ever shows an empty frame.
- **Late pictures.** Everything below the first screen is written as `<img data-src=... data-srcset=... loading="lazy" decoding="async" width height alt>`, and `zs-c2.js` copies `data-src` to `src` on `zs:shown`. The loader in zs-draft-page.js makes every `<img>` eager while it is up, so without this it would wait for all ~70 pictures. Do the same for `<source data-srcset>`.

### 3.1 P1 Opening, "First Light" (pinned, one scroll to play, stops with the headline in)

**Purpose.** Jaw-drop in one gesture: our headline, our flagship demo, our promise and the two buttons. The visitor can start an order from the first frame.

**Picture:** `u2/demos/joule-d0-2400.webp`, with `-1600` in the srcset. This is the top of the Joule demo at 2x: the arc of 3D cans on the neon dock, untouched. In the band you see the cans, the halo ring, the pedestal and Joule's two carousel arrows. The arrows honestly say "this is an interactive site".
- alt: "The Joule demo site, with its energy drink cans lined up on a glowing dock"
- The image is inside the h1 (see the DOM below), so give it `alt=""` there and put this description on a `.sr-only` span after the h1.

**DOM:**

```html
<section class="c2-open stage" id="top" data-stop=".5" aria-label="Ziman Sites">
 <div class="c2-pin">
  <h1 class="c2-h1">
   <span class="c2-l1 c2-mv">Built from</span>
   <span class="c2-film" aria-hidden="true"><picture>
     <source media="(max-width:767px)" srcset="{{ASSETS}}c2/m/joule-band-1080.webp">
     <img class="c2-mv" src="{{ASSETS}}u2/demos/joule-d0-2400.webp" srcset="...-1600.webp 1600w, ...-2400.webp 2400w" sizes="100vw" width="2400" height="1500" alt="" fetchpriority="high" decoding="async">
   </picture><i class="c2-sh c2-sh-t"></i><i class="c2-sh c2-sh-b"></i></span>
   <span class="c2-l2 c2-mv">a blank page.</span>
  </h1>
  <span class="sr-only">Shown: the Joule demo site, with its energy drink cans lined up on a glowing dock.</span>
  <div class="c2-under c2-mv">
    <p class="c2-lede">Custom, hand-built, animated websites for businesses. No templates. From $284, paid once.</p>
    <div class="c2-acts"><a class="btn" href="{{P:get-started}}" data-start>Start your site</a><a class="btn ghost" href="#lineup">See the demos</a></div>
  </div>
  <i class="c2-bar c2-bar-t c2-mv"></i><i class="c2-bar c2-bar-b c2-mv"></i><i class="c2-bar c2-bar-l c2-mv"></i><i class="c2-bar c2-bar-r c2-mv"></i>
  <i class="c2-cnr c2-mv" data-c="tl"></i> ...tr, bl, br
  <div class="c2-frame" aria-hidden="true">(4 vertical segments, 2 horizontals, 4 crosshairs, all .c2-mv)</div>
  <i class="c2-glow" aria-hidden="true"><i></i></i>
  <p class="c2-mono c2-hud c2-hud-l c2-mv">Custom websites, built to order</p>
  <p class="c2-mono c2-hud c2-hud-r c2-mv">21 demos · 3 packages</p>
  <p class="c2-mono c2-cap c2-mv">Joule · Energy drinks · Premium demo</p>
 </div>
</section>
```

The film sits inside the h1 between the two lines. On desktop it is absolutely positioned against the pin (the h1 stays `position:static`). On phones the h1 is a flex column, so the picture naturally sits between "Built from" and "a blank page." (see 4).

**Z-order inside the pin:**
1. film
2. bars and corner masks
3. frame and glow
4. text

The shutter bars are `#050607`, the exact page colour, so the aperture reads as light opening in the black.

**Stage:**
- `.c2-open{height:calc(var(--vh,1vh)*260)}`
- `.c2-pin{position:sticky; top:0; height:calc(var(--vh,1vh)*100); overflow:hidden}`
- Scroll range `u` 0 → 1.6 (1440px at 900 high). At `u = 1.6` the pin's bottom meets the stage's bottom and the whole thing scrolls away. Chapter 01 follows right behind, with no held or dead scroll.

**The stop.**
- `data-stop=".5"` is the fraction of the stage's scroll range: `.5 × 1.6 = 0.8` screen heights.
- In `measure()`: `el.dataset.stopY = Math.round(top + 0.8 * innerHeight)`; `el.dataset.stopUp = '1'`; `el.__refreshStop = () => {...same, from cached top...}`. smooth.js asks for it before every wheel step, so use the cached `top` (no layout read there).
- Only while `FX` matches. When it does not (a narrow desktop window, touch, reduced motion), delete `data-stop-y`, `data-stop-up` and `__refreshStop`, so smooth.js never stops on the static layouts. Listen to `FX.onchange` and re-measure.
- One trackpad flick or mouse-wheel spin plays A → B and the page glides to a stop exactly at B, with the headline fully in. That is 720px at 1440x900, the same range as the demos (Aurel 766, Joule 1203).

**Layout at the three key states** (design box 1440x900, k = 1):

| Thing | State A, first paint (u = 0) | State B, the stop (u = 0.8) | State C, release (u = 1.6) |
|---|---|---|---|
| Aperture (shutter edges) | Full width, top 430, bottom 434 (a 4px crack) | Full width, top 256, bottom 636 (a 380px band, 3.8:1) | Inset screen x 120 to 1320, y 108 to 858 (1200x750), corner radius 16 |
| Joule frame (the full 16:10 frame, laid out at viewport width VW x .625·VW, `left:0; top: calc(var(--oy) + 446 * var(--k) - 31.25vw)`, so its centre sits on the band centre) | Centre y 446, scale 1.12 | Centre y 446, scale 1.00 (1:1 with the 2x source at 1440) | Scaled to fill the inset exactly: scale 1200k/VW, centre (720, 483) |
| Line 1 "Built from" (112px, left edge x 64) | Top 306 (its bottom 12px above the crack) | Top 132 | Translated up 300k more: gone above the top |
| Line 2 "a blank page." (112px, right edge x 1376) | Top 446 | Top 648 | Translated down 300k more: gone below the bottom |
| Lede (x 64, width 400, Mona 18/1.5, 3 lines) and the two buttons (x 64, 48 tall, 12 apart). The lede sits **beside** line 2, on its left: line 2 is right-aligned and starts at about x 506, so they never overlap | Lede top 450, buttons top 566 (they ride with line 2: lede at line 2 + 4, buttons at line 2 + 120, about 35px under the lede) | Lede 652, buttons 768 to 816 | Gone with line 2 |
| Mono HUD: left at (64, 108), right edge 1376 at y 108 | In place | In place | Translated up 208k: gone |
| Caption `Joule · Energy drinks · Premium demo` (right edge 1376) | Rides on the band's top edge: top = band top - 22 (y 408, beside line 1's right end) | y 234 | y 86, just under the nav: it labels the screen |
| Frame hairlines (x 48 and 1392, y 96 to 868) | Drawn (600ms draw-in on `zs:shown`). The verticals are split by the crack | Split by the band: the band "breaks the frame" | Retracted to nothing (scale 0 toward the corners) |
| Crosshairs | At the 4 frame corners | At the frame corners | Moved to sit 8px outside the 4 inset-screen corners ("locked on") |
| Glow | 1440x160, centred on the crack | Gone | Gone |

- The glow is a radial gradient `rgba(223,233,255,.35)` fading to transparent at 70%. Its inner element pulses (opacity .55 to 1, 2.4s, ease-in-out, infinite) while `u < .02`.
- The glow's opacity is `1 - eB`. It is the only "alive" thing in the first frame, and it is not text.

**Timeline** (eB and eC drive everything):

| u | What moves | Mapping |
|---|---|---|
| 0 → 0.8 | Aperture opens; lines and the block under line 2 ride the shutter edges outward; dolly 1.12 → 1.00; glow goes out | `eB = out3(seg(u, 0, .8))`. topEdge = lerp(430, 256, eB), botEdge = lerp(434, 636, eB) (design px, then ×k + oy). Line 1 Y offset = topEdge - 256. Line 2 and under offset = botEdge - 636. Caption offset = topEdge - 256. Image `scale = 1.12 - .12·eB` around its own centre (y 446). |
| **0.8** | **STOP** (smooth.js `data-stop-y`). Headline fully in, band open, all text at full strength, buttons clickable | |
| 0.8 → 1.6 | The band grows into the inset screen. The image shrinks to fit it exactly, so at C the whole Joule frame shows (its own nav, "DRAGON FRUIT", flavour dots) as a product on a screen. Line 1, line 2, the lede and buttons, and the HUD leave the viewport outward. The caption rides the top edge to y 86. Frame lines retract. Crosshairs lock onto the screen corners. Corner masks scale 0 → 1. | `eC = io3(seg(u, .8, 1.6))`. Edges: top lerp(256, 108), bottom lerp(636, 858), left lerp(0 viewport, 120 design), right lerp(VW, 1320 design). Image scale lerp(1, 1200k/VW), centre-y lerp(446, 483). Line 1 extra offset -300k·eC. Line 2 and under +300k·eC. HUD -208k·eC. |
| 1.6 | Pin releases | |

**How to build the shutters** (transforms only; no clip-path, no counter-scaling):

| Element | Size | Transform |
|---|---|---|
| `.c2-bar-t` | `position:absolute; left:0; top:0; width:100%; height:100%` | `translate3d(0, topEdge - VH, 0)` |
| `.c2-bar-b` | Same | `translate3d(0, botEdge, 0)` |
| `.c2-bar-l` / `.c2-bar-r` | 50% wide, full height | `translate3d(leftEdge - VW/2, 0, 0)` and `translate3d(rightEdge, 0, 0)`. At A and B the left and right edges are 0 and VW, so these sit off screen |

- **Corner masks** are 16k squares positioned at the aperture corners with `translate3d`. Their background is `radial-gradient(circle at 100% 100%, transparent 15.5px, #050607 16px)`, mirrored per corner. They scale with `eC` from the corner (transform-origin at the corner).
- **Frame verticals** are 4 elements, 1px wide and 900k tall, at x 48 and 1392:
  - top segments anchored at y 96: `scaleY((topEdge - 96)/900)`
  - bottom segments anchored at y 868: `scaleY((868 - botEdge)/900)`, transform-origin bottom
  - multiply both by `(1 - eC)` during B → C
- **Text positions.** The CSS gives line 1, line 2, the under-block, the HUD and the caption their **state B** positions (`top:` in `--k` units). It also sets their **state A transforms** in CSS with `--k` (for example `.c2-l1{transform:translateY(calc(174 * var(--k)))}`), so the first paint is state A without waiting for JS. JS then writes the transforms.
- **First paint.** The loader covers the very first visit. Later visits have no loader and still paint state A.
- Keep `will-change` on the image only while it moves (the `c2-go` rule), so the resting frame at B is re-rasterised at scale 1.00 and stays sharp.

**Hover and focus at the stop.**
- Buttons have normal hovers.
- `See the demos` glides to `#lineup` (smooth.js handles in-page anchors).
- `Start your site` opens the shared Get-started popup.

### 3.2 P2 Chapter 01, Premium · Joule (normal flow plus a light stand-up)

**Purpose.** Our top package as a whole product line: "this is what 4 to 7 pages means".

**Layout** (content x 64 to 1376, top padding 160 after the opening's screen leaves):

**Header row (12 columns):**
- Columns 1-6:
  - label `01 · Premium · 4–7 pages`
  - H2, 88px / 1.08: "Seven pages." / "One world."
- Columns 8-12, top aligned to the H2:
  - **Body (Mona 18/1.55, `--c2-fg-2`):** "Premium is a full business site: services, about, gallery, pricing and more, across 4 to 7 pages. Joule, our energy drink demo, uses all seven, with real 3D cans on a glowing dock, a full shop with a cart and a build-your-own 12-pack."
  - **Price row:** `$994` (Hubot 800, 56px), mono `Paid once`, and the tag `Recommended`. The tag is mono 12px `--c2-sig-2` with a 1px `--c2-sig` border, radius 999, padding 5px 10px.
  - **Buttons:**
    - `Choose Premium`: solid, `https://whop.com/checkout/plan_kayas42uF3j2w/`. zs-order.js turns it into the order flow.
    - `Open Joule ↗`: ghost, `{{HOME}}samples/joule`

**Page grid** (margin-top 72):
- 4 columns × 2 rows of 16:10 tiles: 316x197.5, gaps 16
- tiles 1-7 are Joule's real pages; cell 8 is an info card
- each tile links to its page, and its chip is the page name from Joule's own menu

| Tile | Chip | Link | Picture |
|---|---|---|---|
| 1 | `01 · Flavors` | `{{HOME}}samples/joule` | `u2/demos/joule-d1-960.webp` (the hero once it is in: tilted pink can, "DRAGON FRUIT") |
| 2 | `02 · Shop` | `samples/joule-shop` | `c2/joule-shop-960.webp` (new capture) |
| 3 | `03 · Flavor Lab` | `samples/joule-lab` | `c2/joule-lab-960.webp` |
| 4 | `04 · Our story` | `samples/joule-story` | `c2/joule-story-960.webp` |
| 5 | `05 · Club` | `samples/joule-club` | `c2/joule-club-960.webp` |
| 6 | `06 · Contact` | `samples/joule-contact` | `c2/joule-contact-960.webp` |
| 7 | `07 · Legal` | `samples/joule-legal` | `c2/joule-legal-960.webp` |

- Each tile's `alt` is empty, because the link text is the chip.
- New captures (see 7.2) use the same recipe as the re-shoot: the frame at the page's opening stop (`-d1`) if it has one, otherwise the top (`-d0`).

**Cell 8 card** (`--c2-ink-2`, 1px line, radius 12, padding 20):
- label `Also Premium`
- six links, Mona 15px, one per line: Ember Roast, Ostra, Halden, Meridian, Casa Lumen, Solstice
- each links to `{{HOME}}samples/ember-roast` or `{{HOME}}newsamples/<slug>` (folders as in make-drafts.py)

**Effect: stand-up** (a "container scroll"; desktop FX only):
- The grid wrapper goes from `perspective(1600px) rotateX(14deg) scale(.94)` to `none` as it enters.
- Mapping: `e = out3(clamp((VH - gridTopInViewport) / (0.7·VH)))`, with `gridTopInViewport = cachedTop - scrollY`.
- Then: `rotateX(14·(1-e)deg) scale(.94 + .06e)`, transform-origin 50% 0.
- The header text above never moves.

### 3.3 P3 Chapter 02, Professional · GRAIN (pinned: layers assemble into the real page)

**Purpose.** Show the craft, "built in layers". The visitor arrives at GRAIN's hero pulled apart into its four real layers, with callouts. Scrolling builds it back into the finished page.

**Pictures.** These are the real layers of GRAIN's hero, captured from the built demo with Playwright (the recipe is in 7.2, tested). All are 1600x1000 WebP; the measured total is 162 KB:

| Layer | File | What it is | KB |
|---|---|---|---|
| 0 | `c2/grain-l0-1600.webp` | Concrete backdrop (opaque) | 26 |
| 1 | `c2/grain-l1-1600.webp` | The GRAIN wordmark, whole, as at the top of the page (transparent) | 44 |
| 2 | `c2/grain-l2-1600.webp` | The model cut-out (transparent) | 47 |
| 3 | `c2/grain-l3-1600.webp` | The interface: nav, bag, corner labels, countdown, buttons (transparent) | 45 |

**Layout** (pinned, 1440x900):

**Left column** (x 64 to 444, top 150; it does not move inside the pin):
- label `02 · Professional · 2–3 pages`
- H2, 64px / 1.04: "Built in" / "layers."
- **Body (17px, `--c2-fg-2`):** "Professional is a home page plus your services and a contact or booking page. GRAIN, our streetwear demo, uses three: the drop, the shop and the lookbook. Every layer you see is part of the real page."
- **Price row:** `$568` + mono `Paid once`
- **Buttons:**
  - `Choose Professional`: ghost, `https://whop.com/checkout/plan_nhAPjhAm2Hdoo/`
  - `Open GRAIN ↗`: text link, `{{HOME}}newsamples/grain`

**Scene** (`role="img"`):
- box x 452 to 1212, top 72, 760x828
- `perspective:2400px; perspective-origin:50% 45%`
- the rig is 760x475 at left 0, top 176k, `transform-style:preserve-3d`
- 4 layers stacked: `position:absolute; inset:0; transform:translateZ(i·gap)`
- aria-label: "The GRAIN demo's hero pulled apart into its four layers: a concrete backdrop, the GRAIN wordmark, the cut-out model and the interface"

**Legend** (an `<ol>` of 4, at x 1212, width 170). The marker y positions are measured, see below.

| # | Label (mono, `--c2-fg`) | Line (Mona 14px, `--c2-fg-2`) |
|---|---|---|
| 01 | `01 / Backdrop` | "Concrete, in black and white" |
| 02 | `02 / Wordmark` | "The name, set huge" |
| 03 | `03 / Cut-out` | "The model, in front" |
| 04 | `04 / Interface` | "Menu, bag, live countdown" |

All four are true of the demo: GRAIN's hero has a live "Drop 07 in" countdown, a bag and a menu.

**Leaders.**
- Each leader is a 1px `rgba(232,238,247,.35)` line, plus a 7px `--c2-sig` dot.
- It runs from the layer's top-right corner marker (`<i class="c2-pt">` at `right:0; top:0` inside each layer) horizontally to 16px left of its legend label.

**Pose.** e = 1 is exploded (this was checked in the mock: the stack stays clear of the nav and the text column):
- `rotateX(56e deg) rotateZ(-30e deg) scale(1 - .24e) translateY(70e·k px)`
- layer gap `translateZ(118e·k px)` per layer index
- layer borders `rgba(232,238,247, .35e)`
- layers 1-3 get a faint plate `background: rgba(232,238,247, .035e)`. That is a non-text opacity, fine.

**Stage:**
- `.c2-xpl{height:calc(var(--vh,1vh)*220)}`, sticky pin
- `u` 0 → 1.2

**Timeline:**

| u | What moves |
|---|---|
| below 0 (approach, natural scroll) | Fully exploded (e = 1) with leaders drawn. The visitor reads the legend as the chapter scrolls in. |
| 0 → 0.25 | Leaders retract into their dots: `scaleX(1 - out3(seg(u,0,.25)))`, transform-origin at the label end |
| 0.15 → 1.1 | Assemble: `e = 1 - io3(seg(u,.15,1.1))`. The planes fold flat and close up until they are one frame: the finished GRAIN hero, 760x475, exactly the demo's first screen. Plates and borders thin out with e. |
| 1.1 → 1.2 | The assembled screen gets the standard screen frame (1px `--c2-line-2`, radius 16 via a border on the rig, scaled in with a hairline draw) |
| 1.2 | Pin releases; the legend stays as a key next to the finished screen until it scrolls away |

**Measuring the leaders.**
- In `measure()`, apply pose e = 1 synchronously (no transition), read each `.c2-pt` rect relative to the pin's rect, then restore the current pose.
- Legend item `i` goes at `top = pt_i.y - 9`. Its leader goes from `pt_i.x + 6` to `1212k + ox - 16`, at `pt_i.y`.
- Check at 1280x800, 1440x900 and 1920x1080: the exploded stack's bounding box stays below y 96 and right of x 452, the labels do not overlap each other, and no label sits under a layer.

**Cursor check.**
- The custom blend cursor must stay visible over this 3D scene. Give the scene root `position:relative; z-index:0; isolation:isolate`, with `transform-style:flat` on its parent, so the 3D is flattened into its own stacking context.
- If Chrome still paints the cursor under the planes, add the attribute `data-tilt` to `.c2-scene`. In zs-draft-page.js that only switches the native pointer on over it (the existing rule for 3D cards), and adds no tilt.
- The cursor itself is never edited.

**After the pin** (normal flow, margin-top 96): **the three pages**, 3 tiles of 421x263 (columns 1-4, 5-8, 9-12):

| Chip | Link | Picture |
|---|---|---|
| `01 · Drop 07` | `{{HOME}}newsamples/grain` | `u2/demos/grain-d1-960.webp` |
| `02 · Shop` | `newsamples/grain-shop` | `c2/grain-shop-960.webp` (new capture) |
| `03 · Lookbook` | `newsamples/grain-lookbook` | `c2/grain-lookbook-960.webp` (new capture) |

Under them, one line: `Also Professional:` Dew Theory, Still, Sentinel, Hush, Sete, Wildtrail (links).

### 3.4 P4 Chapter 03, Starter · Aurel (pinned iris)

**Purpose.** One page, total focus. The circle in Aurel's own design (the gold "quiet ring" around the listener's head) becomes our aperture.

**Pictures** (2x re-shoot, 1600w = 1.54x of the 1040px screen). I checked all of these frames:

| Frame | File | What it shows | Readout |
|---|---|---|---|
| f0, the plate | `c2/aurel-plate-1600.webp` (new capture, recipe in 7.2): Aurel's opening frame with its headline (`#h1`) hidden | The listener's head in the gold ring, the dB chips, the meter at 86 dB, no headline | `Aurel · Starter demo` |
| f1 | `c2/aurel-f1-1600.webp`: the same frame with the headline, captured right after the plate in the same session (the same view as `u2/demos/aurel-d0`), so nothing but the headline changes at the cut | "Turn the city down." with the gold ring, `QUIET OFF 86 dB` | `Aurel · 01 / 03 · Quiet off, 86 dB` |
| f2 | `u2/demos/aurel-d1-1600.webp` | The same platform, ring gone, `QUIET ON 21 dB` | `Aurel · 02 / 03 · Quiet on, 21 dB` |
| f3 | `u2/demos/aurel-d4-1600.webp` | "Built to disappear on your head.": the headphones with four labelled details (headband, microphones, hinge, driver) | `Aurel · 03 / 03 · Built to disappear` |

**Why the plate.** Aurel's headline runs through the bottom of its gold ring, so a circle around the ring would cut the tops of "the city". The title card and the opening iris therefore show the plate. The cut to f1 happens only once the circle covers the whole screen, so no letter is ever cut by our mask.

**Accessibility.** The screen gets `role="img"` and `aria-label="The Aurel demo site: a commuter in over-ear headphones on a subway platform, a noise meter that drops from 86 dB to 21 dB, then the headphones with four labelled details"`. Every frame inside it is `alt=""`.

**Layout** (pinned, design box 1440x900):

**Screen** (static rounded rect: `overflow:hidden; border-radius:16k`, transparent until its hairlines draw):
- x 200 to 1240, y 161 to 811 (1040x650, centred)
- The ring centre was found with a circle fit on the raw `aurel-d0.jpg` (2880x1800): centre (1309, 756), ring diameter 948. On the 1040x650 screen that is (473, 273), ring diameter 342. On the page it is **(673, 434)**.

**Iris:**
- `.c2-circ` is a circle 1380k across (`border-radius:50%; overflow:hidden`), centred on (673, 434). At scale 1 its radius (690k) is more than the distance to the farthest screen corner (681k), so it covers the screen.
- `.c2-circ-in` holds the four frames, stacked and positioned so the frame lines up with the screen
- start scale `s0 = 360/1380 = .261`. That makes the circle 360k across, 9px outside Aurel's own gold ring, so our circle and their ring read as one.
- the counter-scale is on `.c2-circ-in`: `scale(1/s)` around the same centre

**H2 split around the circle** (Hubot 800, 56px, both halves vertically centred on y 434):
- "One page." right-aligned to x 453 (that is the centre minus 220; it starts at about x 153)
- "Total focus." left-aligned from x 893 (the centre plus 220; it ends at about x 1293)
- label `03 · Starter · 1 page`: left-aligned with "One page.", 28px above it
- Measure the text widths after `document.fonts.ready`. The mock showed that a fallback font measures narrower.

**Readout** (mono 13px): right-aligned to x 1240, at y 135 above the screen. It changes text instantly at the cuts.

**Stage:**
- `.c2-iris{height:calc(var(--vh,1vh)*260)}`
- `u` 0 → 1.6

**Timeline:**

| u | What moves |
|---|---|
| below 0 (approach) | Title card: our 360 circle around Aurel's gold ring, showing the listener's head (f0). "One page." and "Total focus." on either side. |
| 0 → 0.8 | Iris opens: `e = io3(seg(u,0,.8))`, `s = lerp(.261, 1, e)`. The circle grows until it covers the whole screen. The two H2 halves move outward as whole blocks by `P·e` (left half minus, right half plus), always ahead of the circle edge, and leave the viewport. The label rides with the left half. `P = max(510k, 453k + ox, innerWidth - 893k - ox) + 24`, computed in `measure()`, so no sliver of a letter is left at the viewport edge on any window shape. |
| 0.7 → 0.9 | Screen frame: 4 hairlines (`--c2-line-2`) draw from the corners (`scaleX`/`scaleY` 0 → 1, linear) |
| 0.8 | Hard cut f0 → f1: Aurel's headline lands in one frame, at full strength |
| 1.05 | Hard cut f1 → f2 |
| 1.3 | Hard cut f2 → f3 |
| 1.6 | Pin releases |

- A cut toggles `visibility` on the stacked frames. There is never a crossfade.
- The readout swaps at the same points.
- Scrolling back up runs everything in reverse, including the cut back to f0 below 0.8.

**After the pin** (normal flow, margin-top 96, 12 columns):

**Columns 1-6:**
- **Body (18px):** "Starter is a single page that introduces your business and gets people in touch. Aurel, our headphones demo, tells its whole story on one page: a noise meter that falls from 86 dB to 21 dB as you scroll."
- **Price row:** `$284` + `Paid once`
- **Buttons:**
  - `Choose Starter`: ghost, `https://whop.com/checkout/plan_PI6FfWmjEqWBP/`
  - `Open Aurel ↗`: text link, `{{HOME}}samples/aurel`

**Columns 8-12:**
- label `Also Starter`
- links: Ledgerline, Northgate, Synthra, Afterglow, Ironpath, Facet. Facet is the slug `deduction`, link `{{HOME}}samples/deduction`, shown as "Facet".

### 3.5 P5 Chapter 04, The lineup (pinned gather)

**Purpose.** "Which one is yours?" All 21 demos as one product family, 7 per package, each one a link.

**Pictures:**
- 21 tiles: `u2/demos/<slug>-d1-960.webp` (the hero-in frame), shown at 177x111, so 960 is plenty
- the big opening screen: `u2/demos/sentinel-d1-1600.webp`. This is Sentinel, the cybersecurity demo: "THE NIGHT SHIFT.", a `T+ 00:00` incident timecode and a field of signal lines on black. It is the most "IT company" frame we have. It is also exactly the centre tile of the grid: Professional row, column 4.

**Final layout** (1440x900, content x 64 to 1376):

**Head** (y 104):
- label `04 · The lineup`
- H2 48px "The lineup." on the left
- on the right (columns 7-12, Mona 18px `--c2-fg-2`): "21 demo sites, 7 per package. Every one built from a blank page."

**Rows** (from y 216, gap 16): each row has a mono label, then 7 tiles of 177x111 (gap 12), then a caption under each tile: name (Mona 600 14px) + industry (mono 12px).

| Row label | Demos, left to right |
|---|---|
| `Premium · 4–7 pages · $994` | Joule (Energy drinks), Ember Roast (Coffee bar), Ostra (Seafood restaurant), Halden (Architecture studio), Meridian (Luxury watchmaker), Casa Lumen (Boutique hotel), Solstice (Music festival) |
| `Professional · 2–3 pages · $568` | GRAIN (Streetwear), Dew Theory (Skincare), Still (Pilates studio), **Sentinel (Cybersecurity)**, Hush (Dental studio), Sete (Electric bikes), Wildtrail (Expedition travel) |
| `Starter · 1 page · $284` | Aurel (Headphones), Ledgerline (Fintech), Northgate (Luxury real estate), Synthra (AI agents), Afterglow (Car detailing), Ironpath (Strength gym), Facet (Coding school) |

**Button:** `See all 21 demos` (ghost, `{{P:portfolio}}`) at y 813, x 64.

Each tile is `<a>` to its demo. The image `alt` is empty, because the name and industry are the link text.

**Stage:**
- `.c2-line{height:calc(var(--vh,1vh)*210)}`
- `u` 0 → 1.1

**Gather** (a zoom-out that keeps every tile sharp):
- **Big screen.** `.c2-big` is laid out at 1040x650, centred at (720, 486). Its slot is the Sentinel tile (x 631, y 435, 177x111; centre at about (720, 491)). Let `K = 1040/177 = 5.88`.
- **Progress.** `e = io3(seg(u, 0, 1.0))`. The big screen's displayed width is `w(e) = 1040 · (177/1040)^e`, a geometric curve, which reads as a constant-speed zoom.
- **Big screen transform:** `translate(lerp(0, slotCentre - bigCentre, e)) scale(w/1040)`. It is laid out big and only ever scaled down, so it stays sharp.
- **Everything else in the final layout** (each tile `li`, each row label, the head, the button) is laid out at its final size and only translates, never scales:
  - `offset_i = (c(e) + (slot_i - slot_s) · w(e)/177) - slot_i`
  - `c(e)` is the big screen's current centre, and `slot_s` is the Sentinel slot centre
  - At e = 0 the outer tiles sit far outside the viewport. They converge like a wall seen from closer and closer.
- **Z-order.** The big screen sits above the tiles. The text labels sit above the big screen, so no text is ever covered.
- **End.** At e = 1 the big screen lands exactly on its slot. The Sentinel tile underneath is identical (the same frame), so it ends as one tile.
- At u = 1.1 the pin releases.

### 3.6 P6 Chapter 05, How it works (photo runway; sticky background, natural text scroll)

**Purpose.** The three rounds, the 72-hour rule, the one-month promise and the full refund. These are the facts that close the sale.

**Photo:** F12, a low view down a night road: red and white-teal light trails converging on a vanishing point under street lamps, `c2/f12-2400.webp`. The road ahead is the timeline. The top third is dark sky, with the lamps near the top centre; a top overlay calms them behind the headline.

**Structure:**
- The section is `min-height:200vh`.
- `.c2-proc-bg{position:sticky; top:0; height:100vh}` holds the photo (object-fit cover, centred). It has one overlay, `linear-gradient(to bottom, rgba(5,6,7,.72) 0%, rgba(5,6,7,0) 36%, rgba(5,6,7,0) 45%, rgba(5,6,7,.82) 75%, #050607 100%)`: dark behind the headline, clear across the horizon, dark again behind the timeline.
- `.c2-proc-in` (`margin-top:-100vh`) scrolls over it normally.

**Copy (in order):**
- label `05 · How it works`
- **H2** 88px: "Three rounds." / "One month."
- **Lede (columns 1-6):** "We commit to completing the refinement process within one month of your order date, as long as you reply to each feedback request within 72 hours. If we miss it, you get a full refund."
- **Timeline** (margin-top 50vh, 3 columns). Each step has a marker, a mono number, an H3 (Hubot 700 24px), a line (Mona 16px) and a tag chip (mono 12px, 1px line, radius 999):

| # | H3 | Line | Tag |
|---|---|---|---|
| 01 | Initial concept | "Once we have your specifications, we develop a first draft for your review." | `You reply within 72h` |
| 02 | Second iteration | "We build your first round of feedback into a refined second version." | `You reply within 72h` |
| 03 | Final delivery | "After your final round of revisions, we polish and deliver the completed project." | `Delivered on time, guaranteed` |

- **Fine print** (margin-top 56, 15px `--c2-fg-2`): "Full refund if we miss the deadline. Applies when you reply to each feedback request within 72 hours." + link `Refund policy` (`{{S:zs-legal}}#refund`).
- **Second line:** "Every website is designed and built by Ryder Ziman. You work directly with the person building your site." + link `Meet Ryder` (`{{S:zs-ryder}}`). Ryder's age is never mentioned.

**Effects (desktop FX):**
- **Photo.** It goes from `scale(1.08)` to `scale(1)` across the section: `p = seg(u, -1, 1.2)`. It is laid out at 100vw x 100vh and only scaled down. The source is 2400 wide.
- **The beam.**
  - A 1px `--c2-line` track runs from marker 1's centre to marker 3's centre.
  - Over it is a 2px `--c2-sig` line with `scaleX(b)`, transform-origin left.
  - `b = seg((0.85·VH - rowTopInViewport) / (0.45·VH))`, so it draws as the row rises from 85% to 40% of the screen.
- **Markers.** 24px circles: 1px `--c2-line-2` border with an 8px `--c2-fg-3` dot, centred with grid.
  - A marker turns "on" (border and dot `--c2-sig`) when `b` passes its position (0, .5, 1).
  - That is a colour change on a shape, not on text.

### 3.7 P7 Chapter 06, Pricing (photo band, page dial, the three packages, Care Plan, guarantee)

**Purpose.** Pick a size and pay once, with Premium recommended, the Care Plan and the guarantee all visible.

**1. Band.**
- A full-bleed figure, 1440x560, F09 (Los Angeles at blue hour: a big navy sky over a carpet of city lights, the horizon at about two thirds of the band), `c2/f09-band-2400.webp`, `object-position:50% 50%`.
- **Overlay at x 64, y 72** inside the band, on the empty navy sky:
  - label `06 · Pricing`
  - **H2** 88px: "Pick a size." / "Pay once."
  - sub (18px `--c2-fg-2`): "Every package gets custom design, motion, mobile polish and three rounds of refinement."
- **Effect (desktop):** dolly `scale(1.06 → 1)` while the band crosses the screen. The image is laid out at the band size and scaled down only.

**2. Page dial** (margin-top 72):
- **Columns 1-5:**
  - label `How many pages do you need?`
  - `<input type="range" min="1" max="7" step="1" value="4" id="c2-pages">`
    - track: 2px `--c2-line-2`
    - filled part: `--c2-sig` (a `linear-gradient` background on the input, set from JS as a `background-size` percentage)
    - thumb: 28px `--c2-fg` circle, with a 44px hit area from the input height
    - focus ring
  - tick numbers 1-7 under the track (mono 12px)
- **Columns 7-12, an `<output>` card** (`--c2-ink-2`, 1px line, radius 16, padding 28):
  - `4 pages`
  - **Premium** (Hubot 700 32px)
  - `$994` (Hubot 800 72px, tabular)
  - `Paid once`
  - "A full business site: services, about, gallery, pricing and more."
  - a button `Choose Premium · $994`
- **Mapping** (instant, no rolling digits, so nothing clips):

| Pages | Package | Price | Line | Plan link | Button |
|---|---|---|---|---|---|
| 1 | Starter | $284 | "A single page that introduces your business and gets people in touch." | `plan_PI6FfWmjEqWBP` | ghost |
| 2–3 | Professional | $568 | "A home page plus your services and a contact or booking page." | `plan_nhAPjhAm2Hdoo` | ghost |
| 4–7 | Premium | $994 | "A full business site: services, about, gallery, pricing and more." | `plan_kayas42uF3j2w` | solid |

- **Dial behaviour:**
  - The value starts at 4. Ryder recommends Premium.
  - `aria-valuetext` is "4 pages, Premium".
  - Plan links are `https://whop.com/checkout/<plan>/`. zs-order.js reads the link at click time, so swapping the href is safe.
  - The dial also adds `.c2-match` to the matching package card below. It gets a 2px `--c2-sig` inset ring, which is a colour change and not a fade.

**3. The three packages** (margin-top 56, 3 equal columns): `[[TIERS]]`.
- These are the live home's cards, copied by make-concepts.py, so the words and prices never drift:
  - `small` pages, `h3` name, `p.amt` price "once", a 3-item list, and the button
  - Premium carries `best` and the solid `btn`; the others are `btn ghost`
- **Restyle:**
  - `.zh-pk`: `--c2-ink-2`, 1px line, radius 20, padding 32
  - `.zh-pk.best`: 1px `--c2-sig` inset ring, plus `::before{content:"Recommended"}` styled as the tag from 3.2, at top-right 20px. The live markup has no tag text, and Ryder's Dec 10 decision puts the tag on Premium.
  - `p.amt`: Hubot 800 56px, `sup` at .4em
  - list items: Mona 16px with a cobalt "✓" text mark
- **Examples row** (aligned under the cards, 3 groups of 3 thumbnails, 120x75, each a link with its name in mono 12px under it):

| Package | Demos | Pictures |
|---|---|---|
| Starter | Aurel, Ledgerline, Synthra | lineup `-d1-960` files |
| Professional | GRAIN, Dew Theory, Sentinel | lineup `-d1-960` files |
| Premium | Joule, Ember Roast, Ostra | lineup `-d1-960` files |

**4. Every package includes** (margin-top 56):
- label `Every package includes`
- 2 columns of "✓ item" (Mona 17px), the build.py `PACKAGE_COMMON` lines verbatim:
  - "Interactive, animated website experience"
  - "Mobile-friendly design tailored to your industry"
  - "Three rounds of refinement with you"
  - "Fast turnaround: on time, or a full refund"
  - "First-year domain paid by us when under $20"
  - "Fully handed over to you: yours to own"
  - "Tool connections included: forms, bookings, checkout and more"

**5. Care Plan card** (margin-top 48, full width, `--c2-ink-2`, 1px line, radius 20, padding 32, 2 columns). It is an `<a data-direct href="https://whop.com/checkout/plan_BPpCHOeJEhkd4/">`, so it goes straight to Whop, as on the live site.
- **Left:**
  - label `Optional add-on · for sites we built`
  - **Website Care Plan** (Hubot 700 28px)
  - "After delivery, send us one change request every month: new text, photos, prices or hours, or a fix. Cancel anytime."
- **Right:**
  - `$48` (Hubot 800 56px) `/ month`
  - `Add the Care Plan →`

**6. Guarantee:** `[[GUAR]]` (`Money-back guarantee · Three rounds of refinement · Paid once, no monthly build fee`). One row, the three spans separated by 1px vertical hairlines, Mona 500 15px.

**7. Notes** (15px `--c2-fg-2`):
- "Not sure which one? `Send us a short brief` and we will recommend one before you pay." (link `{{S:zs-about}}#contact`)
- "Want to see it first? If you want, we will build a free 1-page preview of your site before you pay." + link `Ask for a preview` (`{{S:zs-about}}#contact`)

### 3.8 P8 Chapter 07, Reviews (one real review, big)

**1. Band.** A full-bleed figure 1440x480 with F48 (fibre-optic tip on black, mirrored so the burst points left to right), `c2/f48-band-2400.webp`. Effect (desktop): dolly `scale(1.06 → 1)` while it crosses.

**2. Below the band** (margin-top 64, columns 1-10): `[[REVIEWS]]`, the live widget with its hooks kept:
- `[data-rv="rating"]`, `[data-rv="count"]`, `[data-reviews]`, `figure.rcard`
- the static fallback stays identical to Whop's live data

**Restyle:**

| Hook | Style |
|---|---|
| Label | `07 · Reviews`, placed before the widget |
| `.rv-score` | One row: `b` "5.0" (Hubot 800 64px), the stars (five SVG stars, `--c2-fg`), and the count link "1 verified review on Whop ↗" (Mona 500 15px) |
| `.rcard blockquote` | The quote, Hubot 700 56px / 1.15, `--c2-fg`, max-width 1000: "“Very Impressive work. Awesome turnaround time!”" |
| `figcaption` | **Moshe**, then `Sports Culture · Verified purchase on Whop` (mono 12px) |

- When the live fetch adds more reviews (`figure.rcard.rv.in`), two or more cards switch to a 2-column grid at 32px quote size: `.rv-list:has(.rcard + .rcard)`.
- Neutralise the fade: `body.c2 .rv{opacity:1!important; transform:none!important; transition:none!important}`.

### 3.9 P9 Finale, "Let's build yours." (bookend aperture) and footer

**Purpose.** It ends the way it began. The same split headline and the same aperture, now over a tower of lit office windows: every window a business, yours next.

**Photo:** F15, `c2/f15-band-2320.webp` (band crop of lit office towers in black).

**DOM** (the same idea as the opening):

```html
<h2 class="c2-fin-h"><span class="c2-l1">Let's build</span> <span class="c2-film">(F15 img, alt="")</span> <span class="c2-l2">yours.</span></h2>
```

Then:
- lede "Tell us about your business. We'll take it from there."
- buttons `Get started` (solid, `{{P:get-started}}` with `data-start`) and `See pricing` (ghost, `{{S:zs-pricing}}`)

**Layout** (like opening state B, in normal flow; the section is 100vh, design box with `--k`):
- "Let's build", 112k, left-aligned at x 64
- band, full width, 380k tall
- "yours.", 112k, right-aligned to x 1376
- lede and buttons at the left, under the band, beside "yours."

**Effect (desktop, not pinned, no stop):**
- `a = out3(seg((VH - sectionTopInViewport) / (0.9·VH)))`
- the band shutters open from a 4px crack to 380k
- the two lines ride the edges, the same formulas as 3.1 with eB = a
- the image goes 1.08 → 1

**Footer** (`[[FOOTER]]`) follows. Its restyle is in 6.

---

## 4. Phone version (390x844)

**Principle.** Same story, same pictures, none of the heavy motion. There are:
- no pins
- no scroll-scrubbing
- no CSS 3D
- no backdrop blur
- no box-shadows on moving things
- no video

The only motion is a one-time CSS intro on the opening and the finale, plus 16px image rises. Everything else is still: native scrolling, transform and opacity only, 60fps under 4x CPU throttle.

**Layout rules:**
- Tap targets are 44px or more.
- Buttons are 52px tall and full width when stacked.
- Horizontal "snap rows" are the only sideways movement:

```css
overflow-x:auto; scroll-snap-type:x mandatory; scroll-padding-inline:20px; padding-inline:20px; gap:12px; scrollbar-width:none
```

- The next card always peeks about 40px, so it is clear you can swipe.
- The page itself never scrolls sideways (check that `documentElement.scrollWidth <= innerWidth`).

**What changes from desktop, section by section:**

| Section | Phone version | Removed / replaced |
|---|---|---|
| P1 Opening | Mono label (y 84). "Built from" (42px, y 108). **Film band** 350x259 (radius 14, 1px `--c2-line-2`), showing `c2/m/joule-band-1080.webp`: a crop of the Joule dock, the pink can on its pedestal and its neighbours, from the same 2x frame, so no UI text is cropped. Inside it a chip `Joule · Premium demo`. "a blank page." (42px, y 433). Lede (17px, 3 lines). `Start your site` (solid) and `See the demos` (ghost), stacked, ending at about y 708, all in the first screen. **Intro, once, pure CSS:** `html:not(.loading) .c2-film .c2-sh-t{animation:c2-up .9s cubic-bezier(.2,.7,.2,1) .1s both}`. Two `#050607` shutter halves inside the band slide out (top to `translateY(-101%)`, bottom to `101%`). Line 1 eases from `translateY(130px)` and line 2 from `translateY(-130px)` to 0, at full strength. Lede and buttons do not move (instantly tappable). | No pin, no stop, no dolly. No frame lines, crosshairs, glow or HUD right label. No inset-screen state. |
| P2 Premium | Label, H2 36px, body, price row (`$994`, `Paid once`, `Recommended`), buttons stacked. **Pages snap row:** 7 cards 220x375 (radius 16, 1px line). `u2/demos/joule-m0-780.webp` for Flavors, `c2/m/joule-<page>-m0-600.webp` for the other six. Mono chip under each (`02 · Shop`). `Also Premium` as wrapped inline links. | Stand-up effect and the 4x2 desktop tile grid become the snap row of phone screens. |
| P3 Professional | Label, H2 "Built in / layers.", body, price, buttons. **Exploded still:** `c2/grain-xpl-1170.webp`, a real render of the desktop scene at full explode (7.2), 350px wide, with a 16px one-shot rise. **Legend** as a numbered list under it (4 rows with hairlines). **Pages snap row:** `u2/demos/grain-m0-780.webp`, `c2/m/grain-shop-m0-600.webp`, `c2/m/grain-lookbook-m0-600.webp`. `Also Professional` links. | No 3D scene, no leaders, no assembly. |
| P4 Starter | Label, H2 "One page." / "Total focus." (stacked). **Circle:** `c2/m/aurel-ring-900.webp` (a square crop around the ring from the plate, so no headline letters are cut; see 7.1), 260px, `border-radius:50%`, 1px `--c2-line-2`, centred, one-shot scale .94 to 1. Body, price `$284`, buttons. **Two shots side by side:** `u2/demos/aurel-m0-780.webp` (chip `01 · Top of the page`) and `u2/demos/aurel-m1-780.webp` (chip `02 · Further down`), each 169 wide. `Also Starter` links. | No iris, no hard cuts, no readout. |
| P5 Lineup | Label, H2 "The lineup.", sub. **3 snap rows** (Premium, Professional, Starter), each with its mono row label and 7 cards 160x272 from `c2/m/<slug>-m0-400.webp`, name (Mona 600 15px) and industry (mono 12px) under each. `See all 21 demos` full width. | No gather, no big Sentinel screen. |
| P6 How it works | Label and H2 "Three rounds." / "One month." on the page black, **above** the photo (the street lamps sit where text would go). **Photo** full-bleed 390x488, `c2/m/f12-1080x1350.webp` (portrait crop on the vanishing point). Lede below. **Vertical timeline:** a 1px rail on the left, 3 markers (24px circles, 8px dot, already "on" in cobalt), text to the right. Fine print and links. | No sticky photo, no dolly, no beam draw (it is shown complete). |
| P7 Pricing | **Photo** 390x488, `c2/m/f09-1080x1350.webp` (portrait crop: navy sky over the city lights), with label and H2 "Pick a size." / "Pay once." over the sky. Sub. **Dial** full width (thumb 32px, 44px hit), ticks, the output card below it, its button full width. `[[TIERS]]` stacked (Starter, Professional, Premium; Premium ringed with `Recommended`). Includes list. Care Plan card stacked. `[[GUAR]]` as 3 lines. Notes. | Examples thumbnails row (the lineup above already shows them). No dolly. |
| P8 Reviews | **Band** 390x234, `c2/m/f48-1170x702.webp`. Score row, quote 30px / 1.2, caption. | No dolly. |
| P9 Finale | "Let's build" (42px), **band** 350x220 `c2/m/f15-1080x680.webp` (radius 14), "yours.", lede, buttons full width. The same CSS shutter intro as P1, started once when it enters (IntersectionObserver adds `.c2-in`). | No scrubbed aperture. |
| Footer | Stacked groups, 44px link rows (see 6). | |

**Phone performance:**
- First view is about 330 KB: fonts about 118 KB, CSS about 20 KB, JS about 20 KB, the hero band about 70 KB, plus HTML.
- No `will-change` except during the two CSS intros.
- No JS runs on scroll except the IntersectionObserver for one-shots and `.c2-in`.

---

## 5. Tablet (768-1100, and any touch screen)

Tablets get the **phone structure at tablet sizes**: native scroll, no pins, no CSS 3D. The same applies to small laptop windows under 1101 and to touch laptops of any width. The `FX` media query excludes all of them.

| Section | Tablet |
|---|---|
| Opening | Desktop state-B composition, but in flow and static. Lines 76px: "Built from" left, "a blank page." right-aligned. The band is full width with `aspect-ratio: 10 / 3` (230 tall at 768, 330 at 1100), showing `u2/demos/joule-d0-1600.webp` with `object-fit: cover; object-position: 50% 51.5%`. That shows the same rows as the desktop stop: the cans and the dock, with no text of the demo cut at the band edges. Lede and buttons under it, side by side. The phone CSS shutter intro plays once. |
| Premium | 2-column header (H2 left, body right from 900px; stacked below 900). Desktop tiles (`-d1-960` / `-960` captures) in 2 columns (768-999) or 4 columns (1000-1100), no stand-up. |
| Professional | The exploded still (`c2/grain-xpl-1170.webp`, alpha) at 60% width with the legend list beside it at 40%. The pages are 3 desktop tiles in a row. |
| Starter | The H2 split horizontally around a static 300px circle (`c2/m/aurel-ring-900.webp`), like desktop state A. Then the three frames f1-f3 as 3 desktop tiles with their readouts as chips. |
| Lineup | 3 snap rows of desktop tiles, 260px wide. |
| How it works | Label and H2 above a photo band 16:9 (`c2/f12-2400.webp`, `object-position` centre). Timeline in 3 columns at 900px and up, vertical below that. |
| Pricing | Band (`c2/f09-band-2400.webp`) with the label and H2 over its sky. Dial and output side by side. `[[TIERS]]` in 3 columns at 900px and up, stacked below. Examples row at 900px and up. |
| Reviews / Finale | As phone, at desktop type sizes scaled by 0.8. |

---

## 6. The shared plumbing, restyled

Everything below is CSS in `zs-c2.css`, scoped to `body.c2`. The markup and hooks come unchanged from the live home through make-concepts.py.

**General rule.** Any panel that holds text and opens with an opacity transition is changed to open with a transform only (a 12-24px slide) and no opacity on the panel or its contents. This covers the drawer, Settings, the Get-started popup and the order modal. Backdrops (no text) may fade. Keep every class and attribute the shared scripts toggle.

**Nav** (`.nav`, fixed, 72px):
- At the top it is transparent over the opening.
- `.nav.stuck` (after 20px, set by zs-draft-page.js) becomes `background:rgba(5,6,7,.9); -webkit-backdrop-filter:none; backdrop-filter:none; box-shadow:0 1px 0 var(--c2-line)`. The shared blur re-blurs every frame over pinned scenes, which is too costly.
- Brand: the wordmark stays white (existing filter), 15px tall.
- Links: Mona 500 14px `--c2-fg-2`; hover `--c2-fg`.
- `aria-current`: `--c2-fg` with a 16px x 1px cobalt bar centred under it.
- Gear: 40px circle, 1px `--c2-line-2`, icon centred.
- `Get started`: primary pill, 40px tall.

**Chapter readout (optional).** On desktop 1280+, `zs-c2.js` inserts `<span class="c2-mono c2-read" aria-hidden="true">` after `.brand`:
- it shows `00 Opening`, `01 Premium`, `02 Professional`, `03 Starter`, `04 Lineup`, `05 How it works`, `06 Pricing`, `07 Reviews`, `08 Next`
- it swaps instantly when a section's cached top passes 40% of the screen

**Drawer** (phone menu, under 860px):
- full-screen `#050607` panel, sliding down (`translateY(-100%)` to 0, 320ms)
- links in Hubot 700 30px, each row 56px tall with a mono index `01`-`07` on the left and a hairline under it
- `Settings` (ghost) and `Get started` (primary, full width) at the bottom
- the burger is a 44px circle, its two lines centred

**Settings** (`.setp`):
- card `--c2-ink-2`, radius 20, 1px line; title Hubot 700 28px
- `.set-k` mono labels
- text-size segment: 1px line, active segment `--c2-fg` background with `--c2-ink` text
- switches: track 44x26 with a 1px line, on = `--c2-sig` track, 20px white knob centred vertically
- `Reset to defaults` ghost
- Text size A+ and A++ scale the rem-based body copy (`html.tx-l` / `.tx-xl`). The opening type is in `--k` units and does not change. Check that A++ wraps cleanly at 1280x720.

**Get-started popup** (`.stp`, opened by every `data-start`):
- overlay `rgba(5,6,7,.86)` with no `backdrop-filter`
- `.stp-in`: `--c2-ink-2`, radius 24, 1px line; opens with `translateY(16px)` to 0 (320ms), no opacity
- `.k` mono label; `h2` "Choose your package." in Hubot 800 48px, centred
- `.stp-sub` in `--c2-fg-2`
- `.stp-card`:
  - `--c2-ink-3`, 1px line, radius 16
  - **remove the staggered card fade:** `opacity:1!important; transform:none!important; transition:background .2s, box-shadow .2s`
- `.stp-card.best` (Premium):
  - 1px `--c2-sig` inset ring
  - `em` "Recommended" becomes the cobalt tag (`--c2-sig-2` text, 1px `--c2-sig` border, transparent, mono 12px)
- `.pr`: Hubot 800 44px; `.go`: Mona 600 15px
- `.stp-add` (Care Plan): `--c2-ink-3`, 1px line; it keeps `data-direct`
- `.stp-x`: 44px circle, the × centred

**Order flow** (`dialog#order-modal`, from zs-order.js, "Step 2 of 3"):
- `.pm-box`: `--c2-ink-2`, radius 24, 1px line; slide-in only
- `.eyebrow`: mono
- `h2`: Mona 700 32px, `letter-spacing:0` (its -.02em is removed)
- inputs and textarea: `--c2-ink-3`, 1px line, radius 12, 52px tall; focus is a 2px `--c2-sig` ring
- `button[type=submit]`: primary pill
- `.om-skip`: link style
- Everything still posts to formsubmit as now. Whop links stay intercepted, and Care Plan links stay `data-direct`.

**Reviews widget.** See 3.8. Hooks and live data are unchanged.

**Footer** (`.zf`):
- border-top 1px line; padding 96px 0 40px
- grid: brand column (wordmark, "Custom websites, built to order.", email) plus Site / Founder / Order
- `h3` becomes mono 12px uppercase +.08em `--c2-fg-3`
- links Mona 15px `--c2-fg-2`, hover `--c2-fg`
- `.zf-base` mono 12px `--c2-fg-3` above a hairline
- **Optional sign-off:** the ZS mark as an inline SVG built from `[[LOGO_D]]` (viewBox 0 0 600 335), 280px wide, solid fill `#13161b`. It sits right-aligned in the footer, never cropped, never outlined.
- **Phone:** the groups stack, each link row is 44px, and the mark is hidden.

**Loader** (`.ld`, first visit only):
- `html.zs-no3d` on the template, so it finishes as soon as images, fonts and `load` are done; it never waits 9 s
- background `#050607`
- `.ld-o{display:none}`: no outlined letters
- `.ld-f{fill:#eef1f5; opacity:1; filter:none}`: the ZS mark is solid from the first frame
- `.ld-svg` 120px wide
- `.ld-row`: mono 12px, "Ziman Sites" and the number
- `.ld-bar`: 1px `--c2-line` track, `i` fill `--c2-sig`
- exit: `.ld.out .ld-svg{transform:none}`, `.ld.out .ld-row,.ld.out .ld-bar{opacity:1}`. There is no zoom and no text fade: the loader is removed in one cut when loading ends (as now, `html:not(.loading) .ld{display:none}`).

**Custom cursor.** Untouched (`.blend-cursor`, on by default, switchable in Settings). There is no other pointer effect anywhere.

---

## 7. Performance and reduced motion

### 7.1 Picture list and budgets

Every picture is WebP q80-86 (photos q80-82, screenshots q82-84), with `width` and `height` set (no layout shift) and `decoding="async"`. Only the opening picture is eager. Everything else is hydrated on `zs:shown`, then loaded lazily.

Sharpness rule: the source is at least 1.5x the largest CSS size it shows at. The hero is 2x up to 2400.

**Desktop:**

| Picture | File | Shown at (CSS px) | Source / ratio | About KB |
|---|---|---|---|---|
| Opening film and inset | `u2/demos/joule-d0-2400.webp` (srcset `-1600`) | 1440 band / 1200 inset | 2400 / 1.67x and 2x | 84 |
| Premium tile 1 | `u2/demos/joule-d1-960.webp` | 316 | 3x | 22 |
| Premium tiles 2-7 | `c2/joule-{shop,lab,story,club,contact,legal}-960.webp` | 316 | 3x | 6 × 30 |
| GRAIN layers | `c2/grain-l{0-3}-1600.webp` | 760 | 2.1x | 162 |
| GRAIN pages | `u2/demos/grain-d1-960.webp`, `c2/grain-shop-960.webp`, `c2/grain-lookbook-960.webp` | 421 | 2.3x | 3 × 40 |
| Aurel frames | `c2/aurel-plate-1600.webp`, `c2/aurel-f1-1600.webp` (captured as a pair, 7.2), `u2/demos/aurel-d1-1600.webp`, `u2/demos/aurel-d4-1600.webp` | 1040 | 1.54x | 4 × 75 |
| Lineup big | `u2/demos/sentinel-d1-1600.webp` | 1040 | 1.54x | 70 |
| Lineup tiles and pricing thumbs | `u2/demos/<slug>-d1-960.webp` × 21 (shared with the Premium and GRAIN tiles) | 177 / 120 | 5x | about 21 × 24 |
| Photos | `c2/f09-band-2400.webp`, `c2/f12-2400.webp`, `c2/f48-band-2400.webp`, `c2/f15-band-2320.webp` | 1440 | 1.6x to 1.67x | 148 + 248 + 57 + 126 |

Desktop total is about 2.1 MB of pictures, all but 84 KB loaded as you scroll. The first view is about 450 KB transferred in all: HTML, CSS, JS, fonts and the hero. For comparison, the live home today transfers about 1149 KB on desktop, 603 KB of it three.js; this page loads no three.js.

**Phone:**

| Picture | File | Shown at | About KB |
|---|---|---|---|
| Opening band | `c2/m/joule-band-1080.webp`, crop of the raw `joule-d0.jpg`: x 894-1974, y 470-1270 (1080x800, pink can centred, halo to pedestal; check visually) | 350 | 70 |
| Premium row | `u2/demos/joule-m0-780.webp` + `c2/m/joule-{shop,...,legal}-m0-600.webp` | 220 | 33 + 6 × 25 |
| GRAIN still | `c2/grain-xpl-1170.webp` (alpha; the same file on tablet and for reduced motion) | 350 | 80 |
| GRAIN row | `u2/demos/grain-m0-780.webp` + `c2/m/grain-{shop,lookbook}-m0-600.webp` | 220 | 88 + 2 × 30 |
| Aurel circle | `c2/m/aurel-ring-900.webp`: a square crop of the 2880x1800 plate capture (headline hidden), x 809 to 1809, y 256 to 1256 (centred on the ring at 1309, 756), out 900. Side 1000 keeps the `62 dB Turnstile` chip and the `Scroll to switch on quiet` cue outside the circle | 260 | 60 |
| Aurel shots | `u2/demos/aurel-m0-780.webp`, `u2/demos/aurel-m1-780.webp` | 169 | 2 × 40 |
| Lineup | `c2/m/<slug>-m0-400.webp` × 21 | 160 | 21 × 14 |
| Photos | `c2/m/f12-1080x1350.webp`, `c2/m/f09-1080x1350.webp`, `c2/m/f48-1170x702.webp`, `c2/m/f15-1080x680.webp` | 390 / 350 | 136 + 85 + 41 + 63 |

Phone total is about 1.3 MB, and only about 70 KB of it is in the first view. Snap rows lazy-load only the cards near the screen.

**Copy only these files into the repo.** That is about 75 files and about 4 MB. Never copy the whole 441-file re-shoot set (35 MB): the site zip limit is about 45-50 MB, and v560 was already 46.5 MB.

### 7.2 Capture and export recipes

**1. New demo captures.** Use the re-shoot script `/tmp/claude-0/s/041127703743/scratchpad/u2-demos/cap.js` with `node cap.js <slug>:<folder> ...` and the local server on :8765 (`python3 build.py --theme mono`, then `cd dist-mono && python3 -m http.server 8765`):

```
node cap.js joule-shop:samples joule-lab:samples joule-story:samples joule-club:samples joule-contact:samples joule-legal:samples grain-shop:newsamples grain-lookbook:newsamples
```

If the scratchpad was wiped, rewrite it from `research/demo-shots.md`:
- Playwright, 1440x900 at `deviceScaleFactor: 2`, and `devices['iPhone 13']` for phone
- `goto` with `networkidle`, then wait 5.5 s
- hide `.zs-back,.demo-strip`
- `-d0` at the top; `-d1` at the page's `[data-stop-y]` (call `__refreshStop()` first)
- JPEG q90

For each page, use `-d1` if it exists, otherwise `-d0`. Export desktop to 960 wide and phone `-m0` to 600 wide.

**2. GRAIN layers** (tested; the script is `/tmp/claude-0/s/041127703743/scratchpad/conceptB-work/layers.js`). Open `http://localhost:8765/newsamples/grain.html` at 1440x900, DPR 2, wait 5 s, then add:

```
.zs-back,.demo-strip{display:none!important} html,body{background:transparent!important}
```

For each layer:
1. Set `visibility:hidden` on every child of `#hero .pin`, plus `header.nav` and `.tape`.
2. Set `visibility:visible` on the kept elements and all their descendants. The kept elements are: l0 `.conc`, l1 `.word`, l2 `.fig`, l3 `.hud, header.nav, .slit`.
3. Make `#hero` and the pin backgrounds transparent.
4. Screenshot with `omitBackground: true`.

Then export each to 1600 wide, WebP q82, keeping alpha.

**3. Aurel plate and f1, as a pair.** Open `http://localhost:8765/samples/aurel.html` at 1440x900, DPR 2. Wait 5.5 s at the top, and hide `.zs-back,.demo-strip` as in the re-shoot.
1. Screenshot: this is f1.
2. Right away, set `document.getElementById('h1').style.visibility = 'hidden'` and screenshot again: this is the plate.

Export both to 1600 wide at q84 (`c2/aurel-f1-1600.webp`, `c2/aurel-plate-1600.webp`). Then make the phone circle `c2/m/aurel-ring-900.webp` from the full-size plate: crop x 809 to 1809, y 256 to 1256, out 900.

Compare the pair: only the headline may differ. If the dB chips or the platform moved between the two shots, take the pair again.

**4. GRAIN exploded still** (phone, tablet, reduced motion):
- After the desktop scene is built, open a scratch HTML that holds only `.c2-scene` with the four layers at pose e = 1 and the same CSS.
- Screenshot the scene element at DPR 3 with `omitBackground: true`, trimmed to its content.
- Export one file, `c2/grain-xpl-1170.webp`, keeping alpha. Phone, tablet and reduced motion all use it.
- The mock in `/tmp/claude-0/s/041127703743/scratchpad/conceptB-work/xpl/xpl.html` is a starting point.

**5. Screenshot exports:**

```
PIL resize LANCZOS → .save(out, 'WEBP', quality=84, method=6)
```

For alpha layers, add `alpha_quality=90`.

**6. Photo exports.** Use the grade recipe in 2.5, run with `python3 -I`, outside the photo folder.

**Phone photo crops** (in the 2400px copies):

| Photo | Crop (x0 y0 x1 y1) |
|---|---|
| F12 `--soft --q=80` | 660 250 1740 1600 (out 1080x1350) |
| F09 | 660 250 1740 1600 (out 1080x1350) |
| F48 `--flip` | 500 320 1900 1160 (out 1170x702) |
| F15 | 1200 200 2280 880 (out 1080x680) |

All eight photo crops (four desktop, four phone) were graded and checked on a contact sheet on Dec 10. The local results are in `/tmp/claude-0/s/041127703743/scratchpad/conceptB-work/final-photos/` (scratch space: if it is gone, re-run the recipe).

### 7.3 Engine rules (the checklist the builder must keep)

**The loop:**
- One `requestAnimationFrame` loop for the whole page. It sleeps when idle and pauses when the tab is hidden.
- There are no other rAF loops, intervals or timers on desktop, except the 250ms `c2-go` cleanup timeout and the CSS glow pulse.

**Layout reads:**
- Zero layout reads per frame. All tops, sizes and marker positions are cached in `measure()`.
- `__refreshStop` uses cached numbers.

**What gets written:**
- Transforms only, with cached strings. Opacity is written only on `.c2-glow` and the GRAIN plates.
- Never set a CSS variable on a big parent per frame. That restyles the whole subtree; it was the v418 phone lag lesson.
- Never animate `clip-path`, `filter`, `backdrop-filter`, `box-shadow`, `width`, `height`, `top` or `left`.

**Sharpness:** large layers are laid out at their largest size and only scaled down: the opening frame, the big Sentinel screen, the photo dollies. `will-change` is only on while moving.

**Picture loading:** pictures for the next scene are decoded before it is reached (`img.decode()` when the scene is within one screen).

**Resize behaviour:**
- `--vh` comes from zs-draft-page.js: every resize on desktop, width changes only on phones.
- The engine re-measures on `zs:remeasure`.

**Phones:** none of the engine runs (FX is false). The phone page only uses CSS animations plus one IntersectionObserver.

### 7.4 Reduced motion

`prefers-reduced-motion: reduce` turns FX off. Every scene then renders its **final, readable state** in normal flow, at full layout. smooth.js already switches itself off.

**Desktop with reduced motion:**

| Section | What shows |
|---|---|
| Opening | A 100vh section showing state B, still: lines, open band, lede, buttons, caption. No pin and no stop. |
| Premium | Grid with no stand-up. |
| Professional | The exploded still plus legend, beside the copy (the tablet layout at desktop sizes). |
| Starter | The H2 above a static 1040x650 screen showing f2 (21 dB), with all three readouts listed under it as plain text. |
| Lineup | The final grid. |
| How it works | Static photo band, beam drawn, markers on. |
| Pricing, Reviews, Finale | No dollies; the finale band is open. |

**Phones with reduced motion:** no CSS intros (`@media (prefers-reduced-motion:reduce){.c2 *{animation:none!important}}`) and no image rises.

### 7.5 Acceptance checks (Playwright, before calling it done)

**1. Screenshots at these sizes and states:**
- 1440x900, at:
  - u = 0, the stop, u = 1.6
  - GRAIN at u = 0 and 1.2
  - Aurel at u = 0, 0.9 and 1.4
  - lineup at u = 0 and 1.1
  - each later section
- 1280x720 and 1920x1080: the opening at its stop
- 390x844 (iPhone 13 profile, DPR 3): the full page
- 820x1180 (tablet): the full page

**2. Stop.** One simulated wheel flick (for example 12 events of deltaY 100 in 300ms) ends with `scrollY === +stage.dataset.stopY`, and the headline is fully in.

**3. Text rules:**
- No element's computed `letter-spacing` is negative.
- No text element's computed opacity is below 1 at any checked state.
- No element uses `-webkit-text-stroke`.

**4. Overflow:** `scrollWidth <= innerWidth` at every size; no clipped headline glyphs (each H1/H2 box fits inside the viewport at rest).

**5. Pictures:** for every visible `<img>`, `naturalWidth >= 1.5 × rendered CSS width`. The opening uses the 2400 source: the house rule's 2x, capped at 2400.

**6. Phone performance:** 4x CPU throttle (CDP `Emulation.setCPUThrottlingRate`), scroll the whole page. Pass if there are no long tasks over 50 ms during the scroll and the frame times hold 60fps.

**7. Tap targets** are 44px or more. **No console errors.** The Get-started popup, order modal, Settings, drawer and reviews all still work. The cursor is visible over every section, including the GRAIN scene.

---

## 8. Risks, and what to cut if time runs short

### Risks and fixes

| Risk | Fix |
|---|---|
| The opening is the whole first impression; if it stutters, the concept fails | Transforms only on about 15 elements, the hero image decoded before `zs:shown`, `will-change` only while moving. Profile on a 2019-class laptop before anything else. |
| Odd window shapes (1280x720, 2560x1080, a short browser window) squeeze the opening | Everything in the design box uses `--k`, and the band and shutters are full width. Check at 1280x720, 1366x768, 1920x1080 and 2560x1440. |
| The blend cursor disappears under the CSS 3D layers | Isolate the 3D stacking context. If needed, add `data-tilt` on the scene (the existing native-pointer rule). The cursor code is not touched. |
| smooth.js stop drifts when fonts or pictures change heights above it | `measure()` on fonts, `load`, `zs:shown`, `ResizeObserver(body)`. `__refreshStop` returns the cached, freshly measured value. |
| The live reviews fetch adds markup with `.rv` | `.rv` is neutralised in CSS; the 2-up layout switches on `:has()`. |
| Text inside screenshots could look like it "fades" | There are no crossfades anywhere: only hard cuts, apertures and moves. |
| Weight creep | Use the budget table in 7.1. Copy only the used files. Re-export anything over its budget at q80. |
| A desktop window narrower than 1101 or a touch laptop sees no pinned scenes | Intended: they get the tablet layout, which still has every picture and every fact. |
| The page dial and the package cards disagree | The dial only reads its own 3-row table; the cards are the live `[[TIERS]]`. Both say $284 / $568 / $994. Check after every make-home.py run. |

### What to cut if time runs short

Cut in this order; each cut leaves a finished page.
1. The chapter readout in the nav.
2. The lineup gather: show the final lineup grid statically, with a desktop stand-up like Premium's.
3. The footer ZS mark and the pricing examples row.
4. Aurel's later cuts (f2, f3): the screen stays on f1 once the iris has opened, and the readout stays at `01 / 03`. Keep the f0 to f1 cut, so the circle never cuts the headline.
5. The finale's scrubbed aperture: show the band open (static), like the reduced-motion version.
6. The sticky photo and beam in How it works: use a static photo band plus the timeline with the beam drawn.
7. The GRAIN assembly: show the exploded still plus legend on desktop as well, the tablet layout.

**Never cut:**
- the opening aperture with its stop
- real demo pictures at 2x
- the three package chapters with true prices
- Premium as Recommended
- the guarantee, the Care Plan and the real review
- the phone version
