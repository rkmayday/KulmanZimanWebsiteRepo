# Concept A: MISSION CONTROL

The control room where websites are built and launched.

Design concept for the new Ziman Sites home (zimansites.com/update2, noindex). Written Dec 10, 2026 by the concept-A step.
Not committed (the orchestrator commits). Nothing else in the repo was changed.

**Built from:**
- `research/demos-and-content.md`: why the demos win, plumbing, and the verbatim content inventory
- `research/scrolltide-templates.md` and `research/scrolltide-components.md`
- `research/ai-libraries.md`
- `research/photos.md` (F01-F59)
- `research/demo-shots.md`: the fresh 2x re-shoot of all 21 demos
- Ryder's Dec 10 decisions: Premium is Recommended, our demos are the stars, the blend cursor stays

**File names:** they follow `make-update2.py` (`clients/zs-redesign/update2.html` → `src/samples/zs-update2.html`, `assets/zs-update2.css`, `assets/zs-update2.js`, pictures in `assets/u2/`). If this concept is built as its own page (for example /concept1), swap the slug and keep everything else.

---

## 1. Name and pitch

**Mission Control**

1. One scroll walks you down a real, night-lit glass corridor and through its doorway into a control room whose whole video wall is our 21 demo sites, running, with the headline landing on the main display as the page glides to a stop.
2. It beats our best demos by using their own winning formula (one literal idea, real photography, instrument chrome, a pinned opening with a stop), then stacking all 21 of them into a single scene, so every visitor sees the full range in the first five seconds instead of one demo at a time.
3. Saira's aerospace letterforms, IBM Plex Mono readouts that only ever show real data, one signal orange on near-black, and a launch sequence told with our real process (72-hour replies, three rounds, on time or a full refund) make it feel like a futuristic IT company, while phones get their own calm, fast, photo-rich version with no pins at all.

**Why it wins:** each point answers a finding in `demos-and-content.md` §0.

| Demos win because... | Mission Control does... |
|---|---|
| One subject, made literal, carried to the footer | The subject is "the room where sites are launched": a wall of our real sites, then a real launch sequence, then the launch button |
| Real photography or real product UI | 6 real dark photos (F46, F25, F47, F13, F11, F02), plus 21 demo sites re-shot at 2x. Nothing generated, nothing 3D |
| A three-font system with normal tracking | Saira (display), Inter Tight (body), IBM Plex Mono (labels). No negative tracking anywhere |
| Instrument chrome | A HUD kit: corner brackets, section strips, readouts. Every readout is real (local time, viewport, opening progress, the live Whop rating, a real deadline date) |
| A pinned opening with a stop | A corridor push into the wall. smooth.js stops exactly when the headline is full size |
| Phones recomposed | A separate calm layout: native scroll, no pins, the same photos as still crops, big tap targets |

---

## 2. Art direction

### 2.1 Palette

Define these on `body.u2`. Every page class is prefixed `u2-`. Never use `--d` or `--m` (reserved by zs-draft.css).

| Token | Value | Use |
|---|---|---|
| `--u2-bg` | `#05070B` | Page ground, loader, stage background |
| `--u2-bg2` | `#080B11` | Alternate section ground (every other section) |
| `--u2-panel` | `#0B0F17` | Panels, main display, tiles, cards |
| `--u2-panel2` | `#111722` | Raised panel, hover state, popup cards |
| `--u2-line` | `rgba(150,175,210,.16)` | Hairlines, section strips, table rules |
| `--u2-line2` | `rgba(150,175,210,.30)` | Tile borders, ghost buttons, inputs |
| `--u2-ink` | `#EEF3FA` | Text and values (18.1:1 on bg) |
| `--u2-ink2` | `#9AA7BA` | Secondary text and labels (8.3:1 on bg, 7.4:1 on panel2) |
| `--u2-ink3` | `#7D8BA1` | Tertiary small print only (5.8:1 on bg) |
| `--u2-sig` | `#FF5B14` | The one signal colour (6.5:1 on bg) |
| `--u2-sig2` | `#FF7A3D` | Hover on orange buttons only |
| `--u2-on-sig` | `#05070B` | Text on orange (6.5:1) |

**Orange is only for:**
- the live dot
- active markers and the playhead
- the words "on time."
- primary buttons
- the Recommended chip
- "GO" chips
- focus rings on dark panels

Never use orange for body text.

**Never use:**
- gradient text, text glow, neon or bloom
- stars or space backgrounds
- navy-saturated grounds (the rejected v3 look)
- cream and navy (the scrapped /update)

### 2.2 Type

**Google Fonts URL.** One request, replacing the shared one:
```
https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&family=IBM+Plex+Mono:wght@400;500;600&family=Saira:wdth,wght@100..125,500..700&display=swap
```
- Saira was checked live: it is variable (wdth 50-125, wght 100-900). Asking only for wdth 100-125 and wght 500-700 keeps the file small.
- Inter Tight and Plex Mono are already loaded by every zs-* page.

| Role | Face | Desktop 1440 | Phone 390 | Notes |
|---|---|---|---|---|
| H1 (opening) | Saira, wdth 100, wght 650 | `clamp(56px, min(5.9vw, 9.4vh), 88px)`: 84px at 1440x900, line-height 1.06 | `clamp(38px, 11.8vw, 48px)`: 46px, 3 lines | Measured at 84px: lines 548 / 717 px wide, 178 px tall. Phone 46px: "Built by hand." is 300 px wide |
| H2 | Saira, wdth 100, wght 600 | 60px / 1.06 (feeds 48px, final 112px) | 34px / 1.1 | Sentence case |
| H3 / names | Saira, wdth 100, wght 600 | 28-72px | 24-30px | |
| Numerals (prices, rating, dates) | Saira, wdth 125, wght 600, `font-variant-numeric: tabular-nums` | 96px price, 140px rating, 36px dates | 64 / 96 / 26px | Wide numerals read as "aerospace". "$994" at 96px is 274 px wide |
| Body | Inter Tight 400 | 18px / 1.55, lede 19px | 16-17px / 1.55 | Uses rem, so it grows with A+ / A++ |
| Labels | IBM Plex Mono 500, uppercase | 12px, letter-spacing .08em, line-height 1.4 | 12px | 11px only inside wall-tile label bars. "PRM-06 CASA LUMEN" at 11px is 127 px |

**Rules:**
- letter-spacing is never below 0. Saira headlines use 0; mono labels use +.08em.
- Every headline is at full strength from first paint. There are no text reveals of any kind.
- Headline sizes use px/clamp, not rem, so A++ cannot break the opening. Body copy uses rem and grows.
- Shared zs-draft.css has negative tracking in the drawer, settings and popup. Override it (see §6).
- "on time." is `<em>` styled `font-style: normal; color: var(--u2-sig)`.

### 2.3 Grid, chrome and the HUD kit

**Desktop grid:**
- 12 columns, margins 48 px, gutters 24 px, so a column is 90 px at 1440.
- Content max width is 1344 px.
- Full-bleed photos ignore the grid.

**Phone grid:** margins 16 px, a single column, 24 px between blocks.

**Kit components:**

- **Section strip** `.u2-strip`, the instrument header of every chapter:
  - a 32 px row: mono label on the left, a hairline in the middle (`flex:1; height:1px; background:var(--u2-line)`) with a 9 px "+" mark at each end (two 1px lines drawn with ::before/::after), and a mono readout on the right
  - Example: `02 · BUILT BY HAND ─+───────────+─ NO TEMPLATES`
  - In this document, `──` between two strip labels always means this hairline element. It is never a character on the page.
- **Label** `.u2-lab`: mono 12px uppercase in ink2. A `<b>` inside it is ink.
- **Dot** `.u2-dot`: a 6 px orange circle (`border-radius:50%`) with an 8 px gap. It is not an icon and has no glyph.
- **Corner brackets** `.u2-br`: L-shaped hairlines, 20 px arms, 1px, `rgba(238,243,250,.5)`.
- **Panel** `.u2-panel`:
  - background `--u2-panel`, `box-shadow: inset 0 0 0 1px var(--u2-line)`, radius 2 px
  - orange corner ticks (10 px L-shapes, 1.5 px) on hero panels only
  - optional static background grid: `linear-gradient(var(--u2-line) 1px, transparent 1px) 0 0 / 24px 24px` at 25% strength
- **Chip** `.u2-chip`:
  - mono 12px uppercase, 26 px tall, padding 0 10 px, `inset 0 0 0 1px` orange, orange text
  - filled variant (orange background, `--u2-on-sig` text) for "RECOMMENDED"
- **Buttons** (radius 2 px desktop, 10 px in calm mode):
  - `.u2-btn`: height 52 px, padding 0 24 px, Inter Tight 600 16 px, orange background, `--u2-on-sig` text. Hover: `--u2-sig2` and `box-shadow: 0 0 0 4px rgba(255,91,20,.18)`. No lift, no glow, nothing follows the pointer.
  - `.u2-btn.ghost`: transparent, ink text, `inset 0 0 0 1px var(--u2-line2)`. Hover: an ink inset ring.
  - Focus (every interactive element): `outline: 2px solid var(--u2-ink); outline-offset: 3px`.
  - Arrows (→ ↗) are text characters inside labels. No icon circles are added anywhere, so nothing can sit off-centre.
- **Readouts:** only these, each with its source:

| Readout | Source |
|---|---|
| `LOCAL 21:43:07` | Visitor's clock, `Intl.DateTimeFormat('en-US',{hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'})` (not `hour12:false`, which can print "24:05" after midnight), updated each second |
| `21 / 21 DEMOS ONLINE` | 21 live demo pages in make-drafts.py `ALL` |
| `SEQ 064%` | Opening scroll progress |
| `VIEW 1440 × 900 · DPR 2` | `innerWidth`, `innerHeight`, `devicePixelRatio` |
| `ORDER · DEC 10, 2026` / `DELIVERY BY · JAN 10, 2027` | Today plus one calendar month (the real refund deadline rule) |
| `5.0` and the review count | The live Whop widget only |

  - Never invent uptime, client counts, build times, "sites launched" or similar.
  - The photos are never captioned as "our studio" or "our servers". They are uncaptioned atmosphere plates.

### 2.4 Motion language

**Camera, then instruments.** Only the opening moves a camera (scale through space). After that, motion is mechanical:
- a playhead travels
- a line scans
- a feed slides down like a downlink
- digits roll
- a poll bar sweeps a checklist

**Rules:**
- **Text never fades, lights up, blurs in or staggers.** It is at full strength from first paint. Blocks of text may swap instantly (a whole caption or readout at once) or ride along with a moving container (the main display in the opening).
- **Transform and opacity only** on scroll. Opacity is only ever used on images and overlays, never on text.
- **Nothing follows the mouse** except the site's existing blend cursor (kept exactly as it is). There are no tilts, spotlights or magnetic buttons. Normal hover states only.
- **Easings:**
  - camera: `easeInOutCubic` on log-scale
  - UI: `cubic-bezier(.16,1,.3,1)` (expo out)
  - mechanical slides: `cubic-bezier(.65,0,.35,1)`

| Motion | Duration |
|---|---|
| Opening push | Scroll-scrubbed over 1.2 × viewport height |
| Feed downlink | 700 ms |
| Inspect edges | 420 ms each, 90 ms stagger |
| Poll sweep | 1400 ms |
| Odometer | 600 ms (desktop), 400 ms (calm) |
| Popup panel | 360 ms |
| Sticky bar | 280 ms |
| Hover | 160 ms |
| Wall feeds | 26-36 s loops |
| Phone doorway feed | Instant cut every 3.5 s |

### 2.5 Photography and grade

**Six real photos, one per chapter.** The demos are the other images.

| F# | Photo | Where | Desktop | Calm / phone |
|---|---|---|---|---|
| F46 | Paul Hanaoka, glass corridor (Madrid), symmetrical | 00 opening | Crop with the doorway cut to alpha, 2400×1823 | 3:4 band 1170×1560 (phone), 1:1 1600 (calm ≥ 900) |
| F25 | Christian Lue, keyboard edge-lit cyan | 02 Built by hand | Band 2400×1600 | 5:4, 1170×936 |
| F47 | Scott Rodgerson, blue network cables | 03 Preflight | Band 2400×1600 | 5:4, 1170×936 |
| F13 | Oscar McGlone, highway light trails | 04 Launch sequence | Pinned backdrop 2400×1600 | 5:4, 1170×936 |
| F11 | K. K. Yam Amot, lit office block in black | 05 Flight plan | Band 2400×1350 | 5:4, 1170×936 |
| F02 | Oskar Kadaksoo, blue tower with a red line | 07 Final | Full screen 2400×1601 | 4:5, 1170×1462 |

**Grade "Night ops"** (one recipe for every photo; Python with Pillow + numpy, on 0-1 floats, in this order):
1. Resize with LANCZOS to the export size first.
2. **Desaturate:** `lum = .2126R + .7152G + .0722B`, then `rgb = lum + (rgb - lum) * 0.85`. The warm accents stay: F02's red line, F13's red trails.
3. **Midtones:** `rgb = rgb ** 1.06`.
4. **Cool shadows:** `rgb += (1 - lum)**2 * [-0.010, +0.004, +0.022]`.
5. **Black point to the page colour:** `rgb = bp + rgb * (1 - bp)`, where `bp = [0.020, 0.027, 0.043]` (that is #05070B). Edges then melt into the page.
6. **Highlights:** `rgb *= 0.97`, so nothing is pure white next to the ink.
7. **Vignette:** `rgb *= 1 - 0.18 * r**2`, where r is the distance from the centre, 1 at the corners.
8. **F46 only:** darken the pale floor. Everything below the doorway's bottom edge is multiplied by 0.62, with a 120 px ramp.
9. **Export WebP**, method 6:
   - photos: q82
   - demo shots: q84
   - alpha: `alpha_quality=100`

Exact crops are in Appendix B.

**Demo shots** come from the Dec 10 re-shoot (`u2-demos/raw`):
- desktop frames are 2880×1800 (`-d1` is at the opening stop, `-d2`/`-d3` are inner sections)
- phone frames are 1170×1992 (`-m0`)

All 21 `-d1`, `-d2`, `-d3` and `-m0` frames were checked by eye: none is blank.

---

## 3. Desktop storyboard (1440×900)

**Desktop mode** runs only when all of these hold:
- `(min-width:1100px) and (hover:hover) and (pointer:fine)`
- not `prefers-reduced-motion: reduce`

`<html>` then gets the class `u2-desk`. Everyone else gets `u2-calm` (§4, §5).

| # | id | Section | Height at 900 | Pinned | Images |
|---|---|---|---|---|---|
| 00 | `top` | Opening: corridor to the wall | 100vh + 1.2vh = 1980 | yes, 1080 px, smooth.js stop at the end | F46, 21 demo strips |
| 01 | `work` | Selected feeds | 100vh + 2.1vh = 2790 | yes, 1890 px | Joule, GRAIN, Aurel (d1+d2) |
| 02 | `craft` | Built by hand | about 1400 | no | F25, Ostra d1 (inspect) |
| 03 | `included` | Preflight | about 1350 | no | F47 |
| 04 | `launch` | Launch sequence | 100vh + 2.1vh = 2790 | yes, 1890 px, glide-capped | F13 |
| 05 | `pricing` | Flight plan | about 2050 | no | F11 |
| 06 | `reviews` | Transmissions | about 700 | no | none |
| 07 | `start` | Ready for launch | 100vh | no | F02 |
| | footer | Shared footer | about 440 | no | |

Do not use the id `process` (zs-draft-page.js uses it).

### 00 · Opening: "Enter the control room" (`#top`)

**Purpose.** The jaw-drop, and the whole message in one move. You start in a dark glass corridor. At its far end, through the doorway, a control-room wall glows with all 21 of our sites, running. The main display between them already reads "Built by hand. Launched on time." It is small and far away, but at full strength. One scroll walks you down the corridor and through the doorway. The wall fills the screen, the headline lands at full size, and the page glides to a stop.

**Layers, back to front** (all inside the sticky stage):

1. **`.u2-wall`**: the video wall, laid out at full viewport size and scaled (layer 1).
2. **`.u2-plate`**: the F46 photo with its doorway cut out (transparent), scaled more steeply. Its child `.u2-dim` is a black overlay whose opacity rises as you pass through.
3. **`.u2-hud`**: fixed instrument frame, never scaled:
   - 4 corner brackets
   - 4 readouts
   - a progress rail

**DOM:**
```html
<section id="top" class="u2-open" aria-label="Ziman Sites">            <!-- the track; JS sets height = 100vh + R -->
  <div class="stage u2-stage" data-stop="1">                           <!-- position:sticky; top:0; height:100vh; overflow:hidden; contain:paint -->
    <div class="u2-wall">
      <div class="u2-grid"> 22 tiles + <div class="u2-main">…</div> </div>
      <p class="u2-lab u2-legend">…</p>
    </div>
    <div class="u2-plate" aria-hidden="true">
      <img data-src="{{ASSETS}}u2/f46-plate.webp" alt="" width="2400" height="1823">
      <i class="u2-dim"></i>
    </div>
    <div class="u2-hud" aria-hidden="true">…</div>
  </div>
</section>
```

**Wall layout at scale 1** (CSS grid `.u2-grid`):
- position: left/right 24 px, top `calc(var(--navh) + 32px)` = 104, bottom 36 px
- `grid-template-columns: repeat(7,minmax(0,1fr))`, `grid-template-rows: repeat(6,minmax(0,1fr))`, gap 8 px (the `minmax(0,…)` keeps every track fixed, so content can never push a row down)
- at 1440×900 that gives tiles of exactly 192×120 (16:10)

```
 y  80   ZS · MISSION CONTROL · LOCAL 21:43:07                      ● 21 / 21 DEMOS ONLINE
 y 104  [PRM-01 ][PRM-02 ][PRM-03 ][PRM-04 ][PRM-05 ][PRM-06 ][PRM-07 ]   Premium, top row
 y 232  [PRO-01 ][ MAIN DISPLAY  x 224-1216, y 232-736  (cols 2-6,  ][PRO-05 ]
        [PRO-02 ][   rows 2-5): label row, H1, lede, buttons,       ][PRO-06 ]
        [PRO-03 ][   status row                                     ][PRO-07 ]
        [PRO-04 ][                                                  ][22 YOURS]
 y 744  [STR-01 ][STR-02 ][STR-03 ][STR-04 ][STR-05 ][STR-06 ][STR-07 ]   Starter, bottom row
 y 878   SEQ 100% · ON STATION     PRM PREMIUM $994 · PRO PROFESSIONAL $568 · STR STARTER $284     VIEW 1440 × 900 · DPR 2
```

**Tile placement** (`grid-area: row / col`):

| Position | Tiles |
|---|---|
| Row 1, cols 1-7 | PRM-01..07 (Premium, in `ALL` order) |
| Col 1, rows 2-5 | PRO-01..04 |
| Col 7, rows 2-5 | PRO-05..07, then tile 22 |
| Row 6, cols 1-7 | STR-01..07 |
| Main display | `grid-area: 2 / 2 / 6 / 7` |

Codes, names and links are in Appendix A.

**Main display** (at scale 1; 40 px padding, inner box 912×424):
- `.u2-panel` with orange corner ticks, background `rgba(11,15,23,.94)`, and the static 24 px grid at 25%.
- Contents, top to bottom:
  - y 272: label row (two labels, spread)
  - y 312-490: H1
  - y 510-566: lede, max-width 600
  - y 590-642: buttons
  - y 668: status row
- `align-self:start; min-height:100%; position:relative; z-index:1`: it fills its grid area, and when its content needs more room (A++, or a short screen, see §8) it grows downward over the bottom tile row. That is allowed: the tiles sit behind it.
- Its vertical gaps use `clamp(10px, 2.6vh, 24px)`, so they tighten on short screens.

**Copy (exact):**
- Label row: `Main display · Ziman Sites` | `Custom websites, built to order`
- H1: `Built by hand.` / `Launched` `on time.` ("on time." in orange, as `<em>`)
- Lede (verbatim, current home): `Custom, hand-built, animated websites for businesses. No templates. From $284, paid once.`
- Buttons:
  - `Start your site` (`.u2-btn`, `href="{{P:get-started}}" data-start`)
  - `See the work` (`.u2-btn.ghost`, `href="#work"`)
- Status row: `On time or a full refund` · `Three rounds of refinement` · `Paid once`
  - three mono labels, each preceded by a 6 px orange square, not a check character
- Legend (in the wall layer, bottom margin, centred): `PRM Premium $994 · PRO Professional $568 · STR Starter $284`

**Tile** (`a.u2-tile`):
- background `--u2-panel`, `inset 0 0 0 1px var(--u2-line2)`, `overflow:hidden`
- **Feed strip:** the image inside is a vertical strip of 3 real frames of that demo (d1, d2, d3) stacked.
  - `width: max(100%, calc(var(--th) * 1.6))`, where `--th` is the tile height, set once per resize and never animated. Each frame therefore always covers the tile.
  - Centred with `left:50%; margin-left: calc(max(100%, var(--th) * 1.6) / -2)`, so the transform stays free for the feed animation.
- **Label bar:** bottom, 20 px, `rgba(5,7,11,.84)`, mono 11px. Left: `PRM-01 Joule`. Right: a `↗` that is `visibility:hidden` until hover.
- **Hover:** inset ring turns orange, label text turns orange, `↗` shows.
- **Link:** `href` to the live demo, same tab (as today). `aria-label="Joule demo site: Premium, energy drinks"`.

**Tile 22** (`a.u2-tile.u2-yours`, `href="{{P:get-started}}" data-start`):
- background `--u2-bg`, `1px dashed rgba(255,91,20,.6)`, no image
- label bar `22 · Your site` with an orange dot
- body `Your site, next on the wall.` (Saira 600 18px, 2 lines)
- `Start your site →` (mono 11px, orange)

**Feed animation** (CSS, compositor only):
```css
@keyframes u2-feed { 0%,24%{transform:translateY(0)} 32%,56%{transform:translateY(-33.333%)}
                     64%,88%{transform:translateY(-66.667%)} 100%{transform:translateY(0)} }
.u2-tile{position:relative}
.u2-tile img{position:absolute;top:0;left:50%;width:max(100%, calc(var(--th) * 1.6));height:auto;
             margin-left:calc(max(100%, var(--th) * 1.6) / -2);
             animation:u2-feed var(--fd) cubic-bezier(.65,0,.35,1) infinite;
             animation-delay:var(--fo);animation-play-state:paused}
.u2-open.on .u2-tile img{animation-play-state:running}   /* .on = opening on screen and tab visible */
```
- Per tile i (0-20): `--fd: (26 + (i % 5) * 2.5)s`, `--fo: -((i * 3.7) % 26)s`, so no two tiles move together.
- It reads as someone browsing each site: hero, two inner sections, glide back up.

**HUD copy** (mono 12px, `aria-hidden`; values filled by JS before the loader ends):

| Corner | Text |
|---|---|
| Top-left (y = navh + 8) | `ZS · Mission control · Local` `<b>21:43:07</b>` |
| Top-right | dot + `21 / 21 demos online` |
| Bottom-left (y = vh - 26) | `<b>SEQ 000%</b> · Scroll to enter`. At p ≥ .995 the cue becomes `On station` (an instant swap) |
| Bottom-right | `View <b>1440 × 900 · DPR 2</b>` |

- Brackets sit at (16,96), (1424,96), (16,872), (1424,872), 8 px outside the wall grid.
- **Rail:** a 1 px `--u2-line` hairline across the bottom at y = vh - 8, holding a 2 px orange bar that scales on X from 0 to 1 with p.

**Photo plate geometry.** All geometry uses the "2400 grid" (pixel coordinates of the 2400×1600 copy of F46):
- The doorway's inner edge is x 805-1595, y 450-1150. Its centre is (1200, 800), which is also the photo's centre.
- The plate image covers grid x 410-1990, y 150-1350 (Appendix B).

Measured once per resize:
```
cx, cy = centre of .u2-main at scale 1, relative to the stage   (720, 484 at 1440×900)
ps     = max(.5*vw/790, cy/650, (vh-cy)/550, cx/790, (vw-cx)/790)   CSS px per grid px (0.911)
plate  = left cx-790*ps, top cy-650*ps, width 1580*ps, height 1200*ps, transform-origin (790*ps, 650*ps)
k      = 790*ps/vw            wall scale at frame 0: the wall exactly fills the doorway width (0.50)
Pgone  = max(cx, vw-cx)/(395*ps), and the same against cy, vh-cy with 350*ps   (2.00): doorway edges past the screen
Z      = 1.12*Pgone*(1-k) / (1.12*Pgone - 1)   plate depth (0.903): the plate is gone at about 86% of the push
```
- At frame 0, the doorway is 720×638 px centred on (720,484).
- The wall is 720×450 inside it, with dark room above and below.
- The headline reads at 42 px.

**Scroll mapping** (one rAF loop, §7):
- `R = round(1.2 * vh)`
- `p = clamp((scrollY - top) / R)`
- `e = easeInOutCubic(p)`

| Value | Formula | Range |
|---|---|---|
| Wall scale | `W = k^(1-e)` | 0.50 → 1.00 (equal zoom per scroll step: no lurch at the end) |
| Camera travel | `c = 1 - k/W` | 0 → 0.5 |
| Plate scale | `P = Z/(Z - c)` | 1.00 → 2.24. `visibility:hidden` once `P >= Pgone` |
| Dim overlay | `opacity = .45 * seg(e, .25, .75)` | 0 → .45 |
| Rail | `scaleX(p)` | 0 → 1 |
| SEQ | `round(100p)` | 000 → 100 |

| p | W | P | What you see |
|---|---|---|---|
| 0 | .50 | 1.00 | Corridor. The far doorway shows the whole wall running; the H1 is 42 px |
| .25 | .52 | 1.05 | The camera starts to move |
| .50 | .71 | 1.48 | The corridor rushes past; ceiling light strips slide off the top corners |
| .675 | .91 | 2.00 | Doorway edges leave the screen; plate hidden |
| 1 | 1.00 | (hidden) | The wall fills the screen, the H1 is 84 px. **Stop** |

**What moves and what stays:**
- **Moves:** the wall, the plate and the dim overlay; the rail and SEQ; tile feeds (CSS); the clock (1 Hz).
- **Stays:** the nav, the HUD frame and its labels.
- **The headline:** it moves only as part of the wall (it is on the main display). It is never faded, partly drawn or hidden.

**Stop and release** (sample2.js pattern, done in zs-update2.js):
- `data-stop="1"` on the `.stage` means "stop at the end of the push".
- JS converts it: `stage.dataset.stopY = top + R`, `stage.dataset.stopUp = '1'`, and `stage.__refreshStop` re-sets those two values from cached measurements.
  - This is cheap: no layout reads, because smooth.js calls it before every wheel step.
- The pin lets go exactly at the stop, so the next scroll moves the wall up natively. There is no dead scroll.

**Crispness:**
- `will-change: transform` is on `.u2-wall` and `.u2-plate` only while 0 < p < 1.
- At p = 1 the wall's transform is set to `none` (snap when `W > .999`) and will-change is removed, so the H1 re-rasterises razor sharp at rest.

**Interaction:**
- At rest (p = 1), all 22 tiles and both main-display buttons are live.
- `focusin` inside the wall while p < 1 calls `scrollTo(0, top + R)`, so keyboard users never tab around a half-size wall.

**Optional polish** (cut first):
- A floor glow under the wall: `.u2-wall::after`, positioned below the grid from y 900 to 1100, `linear-gradient(rgba(150,175,210,.06), transparent)`. It is visible only in the doorway at frame 0.

### 01 · Selected feeds (`#work`)

**Purpose.** Show the top demo from each package big and razor sharp, the way a control room routes one feed to the main monitor.

**Layout** (pinned stage, 1440×900):

| y | Left (x 48-928) | Right (x 976-1392) |
|---|---|---|
| 88 | Strip: `01 · Selected feeds` ── `21 demos · 7 per package` (spans both columns) | |
| 124-176 | H2 (Saira 600 48px, one line, 752 px): `The top demo from each package.` | Lede (Inter 16/1.5): `One Premium, one Professional, one Starter. We have 21 demos in all to look through, every one built from a blank page.` (verbatim) |
| 212-822 | **Monitor** `.u2-mon`: top chrome 28 px, screen 880×550, bottom bar 32 px | Info block for the active feed (below) |
| 560-704 | | Feed selector: 3 rows × 48 px |
| 760 | | `See all 21 demos →` (`{{P:portfolio}}`) |

**Monitor chrome:**
- top-left `Feed PRM-01 · Joule`
- top-right `Source /samples/joule` (true path)
- bottom-left `Frame 01 / 02`
- bottom-centre a 3-tick feed scrubber (ticks are 8 px squares, the active one orange)
- bottom-right `Captured at 1440 × 900`

**Screen:** 3 stacked layers, one per feed. Each holds one `<img>` strip: frames d1 over d2, 1920×2400 in total. Layers are `position:absolute; inset:0; overflow:hidden`.

**Info blocks** (three prepared `<div class="u2-fi" hidden>`; exactly one is visible):

| | Feed 1 | Feed 2 | Feed 3 |
|---|---|---|---|
| Label | `PRM-01 · Top Premium demo` | `PRO-01 · Top Professional demo` | `STR-01 · Top Starter demo` |
| Name (Saira 600 72px) | `Joule` | `GRAIN` | `Aurel` |
| Meta (mono) | `Energy drinks · Premium · 7 pages` | `Streetwear · Professional · 3 pages` | `Headphones · Starter · 1 page` |
| Line (Inter 18, from `ALL`, verbatim) | `Real 3D cans on a glowing dock, a full shop with a cart and a build-your-own 12-pack.` | `A Rotterdam label dropping eleven heavyweight pieces a season.` | `Over-ear headphones that answer the city with its exact opposite.` |
| Button `Open live demo ↗` | `{{HOME}}samples/joule` | `{{HOME}}newsamples/grain` | `{{HOME}}samples/aurel` |

The Aurel line replaces the stale one on the current home.

**Feed selector:**
- `button[data-feed=0..2]` with `aria-pressed`. Labels: `01 Joule · Premium`, `02 GRAIN · Professional`, `03 Aurel · Starter`.
- Active row: a 2 px orange bar on the left, which moves with `translateY` (320 ms).
- Click: `scrollTo({ top: top + (i + .5)/3 * R, behavior: 'smooth' })`.

**Scroll mapping:**
- `R = 2.1 * vh`, `p = clamp((scrollY - top)/R)`
- `i = min(2, floor(3p))`, with hysteresis of ±.01 at 1/3 and 2/3
- `q = 3p - i`
- Active strip: `translateY(-50% * easeInOutSine(seg(q, .15, .85)))`, so you scroll inside the site from its hero to its next section.
- The bottom bar reads `Frame 01 / 02` or `02 / 02` (frame 2 once that value passes 25%).

**Downlink (on change of i):**
- The incoming layer starts at `translateY(-100%)` and slides to 0 in 700 ms `cubic-bezier(.65,0,.35,1)`. A 2 px orange scan bar is its bottom edge (a child at `bottom:0`).
- The outgoing layer stays put underneath and is hidden when the slide ends.
- The info block, chrome labels and selector swap instantly at the start of the slide.
- Scrolling back up runs the same downlink with the previous feed.
- Only transforms move. All text is full strength the whole time.

**Loading:**
- The 3 strips are `data-late`: they load at `zs:shown`, decode with `img.decode()` before first use, and are about 300 KB each.
- No stops in this chapter. The pin releases at p = 1.

### 02 · Built by hand (`#craft`)

**Purpose:** the human promise (no templates, Ryder builds it), plus proof of precision.

**Plate band** (full bleed, `height: clamp(520px, 72vh, 760px)`):
- **Photo:** F25 (keyboard, cyan rim light), `object-position: 60% 70%`.
- **Scrim:** `linear-gradient(90deg, rgba(5,7,11,.92) 0, rgba(5,7,11,.7) 38%, transparent 64%)`, plus a bottom 120 px fade to `--u2-bg`.
- **Text** (x 48, starting 96 px below the band top):
  - Strip: `02 · Built by hand` ── `No templates`
  - H2 (Saira 600 64px, max-width 760): `Every site starts from a blank page.` (verbatim)
  - Body (Inter 19px, max-width 600): `We design and code each website by hand, around your business: your colors, your words, your customers. Nothing is dragged in from a theme store.` (verbatim)
- **Parallax** (desktop only):
  - The image box is 116% of the band height.
  - `translateY = -0.16 * bandH * (1 - pb)`, where `pb = clamp((scrollY + vh - bandTop)/(vh + bandH))`.

**Below the band** (12-column grid, padding-top 96):
- **Cols 1-4:**
  - label `Who builds it`
  - body (verbatim, Help): `Every website is designed and built by Ryder Ziman, the founder of Ziman Sites. You work directly with the person building your site, from your first brief to final delivery, and your feedback goes straight to him at each of the three rounds.`
  - link `Meet Ryder →` (`{{S:zs-ryder}}`, 44 px tall hit area)
  - No person photo here: a stock developer next to "Ryder builds it" would imply it is Ryder.
- **Cols 6-12: the INSPECT panel.** The browser's inspect mode, run over one of our real demos:
  - Header bar: `Inspect · Ostra · /newsamples/ostra` ── `1440 × 900 · measured`
  - Image: Ostra `-d1` (the frame at its 810 px stop), 774×484 on screen, from a 1600×1000 export.
  - Overlay: 4 measured boxes, each with 1 px orange edges, 6 px corner ticks and a tag chip (mono 12px, `--u2-bg` background).
- **The tags must be real.** The builder measures them with Playwright on the built Ostra page at 1440×900, DPR 2, `scrollTo(0, 810)`, after fonts load and a 1.5 s wait (the same state as the shot). Measure:
  - the H1 wordmark `Ostra`: font family, weight, size
  - the oyster image: rendered size
  - the primary button `Reserve a table`: height
  - the nav bar: height

  Tags follow this format, with every value an integer from `getComputedStyle` / `getBoundingClientRect`:
  - `H1 · <FAMILY> <WEIGHT> · <SIZE> PX`
  - `IMG · <W> × <H> PX`
  - `BUTTON · <H> PX TALL`
  - `NAV · <H> PX`

  Box positions are stored as % of 1440×900. Nothing is guessed.
- **Effect** (IntersectionObserver at 30% visible, once): add `.on`.
  - Each box edge is its own `<i>`. Top and bottom edges grow with `scaleX` from the left; left and right edges with `scaleY` from the top.
  - Each edge: 420 ms `cubic-bezier(.16,1,.3,1)`, staggered 90 ms per box.
  - One 1 px orange scan line crosses the image top to bottom once: `translateY`, 1200 ms linear, 40% opacity.
  - Tags are visible from the start. Only lines move.

### 03 · Preflight (`#included`)

**Purpose:** everything every package includes, as a launch checklist, plus the tool connections.

**Plate band** (`clamp(460px, 60vh, 640px)`):
- **Photo:** F47 (blue cables), `object-position: 50% 40%`. Scrim: the same left gradient as 02. Parallax: the same as 02.
- **Text:**
  - Strip: `03 · Preflight` ── `7 / 7 systems go`
  - H2: `Seven systems. Every package.`
  - Body: `From Starter to Premium, every package ships with the same full checklist.` (true: build.py `PACKAGE_COMMON` applies to all three)
- **Optional video** (if time allows): V1 (Pexels 1085656, blue cables with blinking LEDs).
  - An 8-12 s seamless loop, 1920×1080 H.264 + WebM, 2-4 MB, muted, `playsinline`, with a graded frame as the poster.
  - Desktop only. Never with reduced motion or `navigator.connection.saveData`.

**Board** (cols 1-6), `.u2-board`, 7 rows, 64 px each, hairline rules:
- Row layout: `[10 px square] [01] [CODE, mono 12px, 120 px column] [line, Inter 17px] [GO chip, right]`.
- Every row shows `GO` from the start.

| # | Code | Line (verbatim build.py `PACKAGE_COMMON`, except 04) | Sub-line (Inter 14px, ink2) |
|---|---|---|---|
| 01 | MOTION | Interactive, animated website experience | |
| 02 | MOBILE | Mobile-friendly design tailored to your industry | |
| 03 | REFINEMENT | Three rounds of refinement with you | |
| 04 | DEADLINE | On time, or a full refund | Within one month of your order date, when you reply to each feedback request within 72 hours. |
| 05 | DOMAIN | First-year domain paid by us when under $20 | |
| 06 | HANDOVER | Fully handed over to you: yours to own | Files, hosting in your name, your domain connected and every login. |
| 07 | TOOLS | Tool connections included: forms, bookings, checkout and more | |

Row 04 drops "Fast turnaround" so nothing reads faster than the one-month promise.

**Poll sweep** (IntersectionObserver at 40% visible, once):
- A 2 px orange bar, full board width, travels from the first row to the last: `translateY`, 1400 ms `cubic-bezier(.45,0,.55,1)`.
- Each row's square fills from outline to solid orange as the bar passes: `background-color` transition 120 ms, `transition-delay: 1400 * rowCentre/boardHeight` ms.
- No text changes.

**Tool connections** (cols 7-12):
- Label: `Tool connections · included`.
- Lede (verbatim): `Every package includes connecting these proven tools to your website, at no extra cost. Each tool runs on your own account, under its own terms and fees.`
- A 2×3 grid of `.u2-panel` cards, each 104 px tall: number, name (Inter 600 17px), line (Inter 15px ink2), and a 6 px orange "port" dot top-right.

| # | Name | Line |
|---|---|---|
| 01 | Contact & quote forms | Messages go straight to your email inbox. |
| 02 | Bookings | A Calendly or Cal.com booking calendar, right on your page. |
| 03 | Payments | Checkout buttons through Whop or Stripe. |
| 04 | Email sign-ups | A newsletter form connected to Mailchimp or Kit. |
| 05 | Maps, reviews & video | Google Maps, Google reviews, YouTube or Instagram content. |
| 06 | Smart page setup | Clean page addresses, redirects and spam protection for forms. |

### 04 · Launch sequence (`#launch`)

**Purpose:** the real process and the guarantee, told as a countdown rail, with one live, true number: your delivery deadline if you order today.

**Pinned stage** (`R = 2.1 * vh`):
- **Backdrop:** F13 (highway trails) in a wrapper 106% wide, `object-position: 50% 65%`.
  - Drift: `translateX(-0.03 * vw * p)`, so the trails slide the way the playhead travels.
- **Scrims:** the top 58% fades from `rgba(5,7,11,.85)` to transparent; the bottom 30% is `rgba(5,7,11,.55)` (under the rail).

**Layout at 1440×900:**

| y | Left | Right (x 952-1392) |
|---|---|---|
| 88 | Strip: `04 · Launch sequence` ── `Order date + 1 month` | |
| 130-260 | H2 (Saira 600 60px, max-width 760, 2 lines): `Three rounds to get your site exactly right.` (verbatim, Pricing) | **Deadline panel** (`.u2-panel`, see below) |
| 380-540 | **Station panel** (x 48-700): `Station 03 / 06` (mono), title (Saira 600 36px), text (Inter 18px), and a gate chip where relevant. Swaps instantly | |
| 600-690 | **Rail** (x 48-1392), see below | |

**Deadline panel:**
- `If you order today` (label)
- Two readouts: `Order` / `Dec 10, 2026` and `Delivery by` / `Jan 10, 2027` (Saira wdth 112, 36px)
- Small print: `Applies when you reply to each feedback request within 72 hours. Full refund if we miss the deadline.`
- `Refund policy →` (`{{S:zs-legal}}#refund`)

**Rail:**
- A 1 px `--u2-line` line at y 640.
- 6 stations at x = 48 + i × 268.8: 12 px squares on the line. Above each: `01 Order` (mono). Below each: the short title (Inter 15px ink2, max 200 px).
- Gate labels `72 h reply`: mono, centred above the rail segments 03→04 and 04→05.

**Stations** (the text in the station panel):

| # | Code | Title | Text | Chip |
|---|---|---|---|---|
| 01 | Order | Pick your package | Choose Starter, Professional or Premium and pay once on a secure Whop checkout. Want to see it first? Ask for a free 1-page preview before you pay. | |
| 02 | Brief | Tell us about your business | A few details so we can start right away: your business, the domain you'd like and what the site should do. | |
| 03 | Round 1 | Initial concept | Once we have your specifications, we develop a first draft for your review. | `You reply within 72 h` |
| 04 | Round 2 | Second iteration | We build your first round of feedback into a refined second version. | `You reply within 72 h` |
| 05 | Round 3 | Final delivery | After your final round of revisions, we polish and deliver the completed project. | `Delivered on time, guaranteed` |
| 06 | Launch | Handed over, yours to own | We give you the complete website files, publish your website on a hosting account in your name and connect your domain to it, with every login. | |

Facts: stations 03-05 are verbatim from the Pricing page; 06 is from Legal §3; 01-02 are from the popup and the order form.

**Scroll mapping:**
- `e = clamp((p - .04)/.92)`
- **Playhead** (a 1 px orange vertical line from y 590 to 690 plus a 12 px orange square on the rail): `translateX(e * 1344)`.
- **Progress bar:** 2 px orange, `scaleX(e)`, transform-origin left.
- **Stations passed:** their squares fill orange (`background-color`, 120 ms).
- **Active station:** `min(5, floor(e * 5 + .5))`. The station panel swaps instantly when it changes.

**Smooth.js:**
- `data-stops="<top>,<top + R>"` and `data-glide="1400"` on the stage, refreshed by `__refreshStop` from cached values.
- The page stops when the sequence starts and again at Launch, and glides through no faster than 1400 px/s (at least 1.35 s for the full run).

**Deadline maths:**
- `addMonth(today)` keeps the day number and clamps it to the target month's length (Jan 31 → Feb 28/29).
- Format: `Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' })`. CSS uppercases it.
- Computed once at load in the visitor's own time zone. It is never fetched.

### 05 · Flight plan (`#pricing`)

**Purpose:** pick a size and pay once. Premium is Recommended (Ryder, Dec 10).

**Plate band** (`clamp(420px, 56vh, 600px)`):
- **Photo:** F11 (lit office block floating in black), `object-position: 70% 40%`. The text sits in the black left third.
- **Text:**
  - Strip: `05 · Flight plan` ── `Paid once · no monthly build fee`
  - H2 (Saira 600 72px): `Pick a size. Pay once.` (verbatim)
  - Lede (verbatim): `Every package gets custom design, motion, mobile polish and three rounds of refinement.`

**Tuner row** (padding-top 80, two columns):
- **Left:**
  - Label `How many pages do you need?`
  - `div[role=radiogroup][aria-label="Pages"]` with 7 `button[role=radio]` "1"…"7": 64×64, gap 8, Saira 600 22px. Arrow keys move the selection.
  - **Default: 4** (Premium, the recommended package).
  - Under it (Inter 15px ink2): `Need more than seven pages? Tell us what you need and we will let you know if we can build it, and quote it.` + `Get a custom quote →` (`{{S:zs-about}}#contact`)
- **Right:** readout panel (`aria-live="polite"`):
  - name (Saira 600 40px), the `Recommended` chip (filled, only for 4-7), pages (mono)
  - **price odometer** (Saira wdth 125, 96px) + `once`
  - the button `Choose Premium · $994` (`.u2-btn`, a real Whop link, so zs-order.js opens the order modal)

| Pages | Package | Pages label | Price | Button href |
|---|---|---|---|---|
| 1 | Starter | `1 page` | $284 | `https://whop.com/checkout/plan_PI6FfWmjEqWBP/` |
| 2-3 | Professional | `2–3 pages` | $568 | `https://whop.com/checkout/plan_nhAPjhAm2Hdoo/` |
| 4-7 | Premium | `4–7 pages` | $994 | `https://whop.com/checkout/plan_kayas42uF3j2w/` |

**Odometer:**
- `$` plus 3 digit columns. Each column is `overflow:hidden; height:1.2em; line-height:1.2em` and holds the digits 0-9 stacked.
- On change, every column moves together to `translateY(-d * 1.2em)` (600 ms expo-out).
- At rest, every digit sits wholly inside its column: no clipping, no partial digits.
- A visually hidden live text reads e.g. "Premium, 994 dollars, paid once".

**Cards** (`[[TIERS]]`, shared markup, 3-column grid, gap 24):
- Restyled `.zh-pk` as `.u2-panel`:
  - pages (mono)
  - `h3` (Saira 600 32px)
  - `.amt` (Saira wdth 125, 56px, with `once` as a mono label)
  - the 3 `li` items with 6 px square bullets
  - the button (`.btn` → orange; `.btn.ghost` → ghost)
- **Premium** (`.zh-pk.best`): 1 px orange ring, the solid orange button, and a filled `Recommended` chip top-right.
  - The chip is real text, added by one line in `make-update2.py` after the `parts` dict:
    ```python
    parts["TIERS"] = re.sub(r'(<div class="zh-pk best"[^>]*>)', r'\1<em class="u2-rec">Recommended</em>', parts["TIERS"])
    ```
- **Tuner link:** the card matching the tuner gets a 2 px ink bar along its top edge (`scaleX` 0→1, 320 ms). Its ring does not change, so Premium keeps its orange.

**Care Plan** (the template's own markup, a full-width panel, 2 columns):
```html
<a class="u2-care" href="https://whop.com/checkout/plan_BPpCHOeJEhkd4/" data-direct>
  <span class="u2-lab">After launch · Optional add-on</span><b>Website Care Plan</b>
  <span>After delivery, send us one change request every month: new text, photos, prices or hours, or a fix. Cancel anytime.</span>
  <span class="u2-lab">For sites we built</span>
  <span class="u2-care-pr"><sup>$</sup>48<small>/ month</small></span><span class="u2-care-go">Add the Care Plan →</span></a>
```
- Sources: "Optional add-on", the line, "$48 / month" and "Add the Care Plan →" are verbatim from the home card (§2.13). "For sites we built" is from the popup's Care Plan row. "After launch" restates "After delivery".

**Guarantee and preview:**
- `[[GUAR]]` (shared `p.zh-guar`): restyled as one mono row. Each item gets a 6 px orange square via `::before`; the shared check-mark CSS is not loaded.
- Preview line (Inter 16px): `Want to see it first? If you want, we will build a free 1-page preview of your site before you pay.` + `Ask for a preview →` (`{{S:zs-about}}#contact`)

### 06 · Transmissions (`#reviews`)

**Purpose:** real social proof, exactly as live on Whop. Nothing hand-written.

**Layout:**
- Strip: `06 · Transmissions` ── `Live from Whop`.
- A 5/7 grid holding `[[REVIEWS]]` (the shared `.rv-score` and `.rv-list[data-reviews]` with the Moshe card).
- **Left, `.rv-score`:**
  - `[data-rv="rating"]` in Saira wdth 125 600 140px
  - the shared 5 stars (SVG) filled orange
  - `[data-rv="count"]` link (`1 verified review on Whop ↗`) in mono 13px, opening in a new tab as today
- **Right, `.rcard`:**
  - `.u2-panel` with a mono header drawn by CSS: `figure.rcard::before { content: "Transmission received" }` (decorative, uppercase)
  - quote in Saira 500 40px / 1.2: `“Very Impressive work. Awesome turnaround time!”`
  - `figcaption`: `Moshe` (Inter 600 18px) and `Sports Culture · Verified purchase on Whop` (mono 12px)
- If the widget renders more reviews later, `.rv-list` becomes a 2-column grid.

**Restrictions:**
- No timestamps, avatars or extra metadata.
- `norv` already strips the `.rv` fade.
- If the widget adds any fade class on re-render, neutralise it with `body.u2 .rcard { opacity:1 !important; transform:none !important }`.

### 07 · Ready for launch (`#start`)

**Purpose:** the close.

**Layout:**
- Full screen (`min-height: max(720px, 100vh)`).
- Photo: F02 (blue glass tower edge-lit, a red vertical line, deep-blue sky top-left), `object-position: 45% 70%`.
- Scrim: `radial-gradient(at 20% 25%, rgba(5,7,11,.75), transparent 60%)`.

**Copy** (top-left, x 48, from 120):
- Strip: `07 · Ready for launch` ── `Local 21:43` (live, hh:mm)
- H2 (Saira 650 112px, one line, 898 px): `Let's build yours.` (verbatim)
- Lede (Inter 20px): `Tell us about your business. We'll take it from there.` (verbatim)
- Buttons: `Get started` (`.u2-btn`, `data-start`, `{{P:get-started}}`) and `See pricing` (ghost, `{{S:zs-pricing}}`)
- Line: `Or email ryder@zimansites.com` (`mailto:`; the build turns it into the Gmail compose link, as in the footer)

**Effect:** the photo pushes in from 1.08 to 1.0 as the section enters.
- `pf = clamp((scrollY + vh - top)/vh)`
- `scale = 1.08 - .08 * easeOutCubic(pf)`, transform only
- Text is static.

### Footer

`[[FOOTER]]`, restyled (§6). Our own site carries no client credit line.

---

## 4. Phone (390×844, calm mode)

**Principles:**
- native scroll, no pins, no scroll-linked effects at all
- transform and opacity only, for the few state changes
- 60 fps at 4× CPU throttle
- every tap target at least 44 px
- no sideways page scroll
- nothing cut off

**It must feel friendly:**
- body text at 16-17 px
- 10 px button radii and 12 px card radii
- generous spacing
- photos on every screen

**What changes from desktop:**

| Desktop | Phone |
|---|---|
| Corridor push into the 22-tile wall | Removed. Replaced by the **static corridor band**: the F46 3:4 crop under the headline, with one feed screen mounted in the doorway that cuts between Joule, GRAIN and Aurel every 3.5 s |
| The wall as the directory | **The wall** section: 3 swipeable rows (Premium, Professional, Starter) of 7 real phone screenshots each |
| Pinned monitor with downlink | 3 stacked cards with the phone screenshots (`-m0`, 4:5) |
| HUD frame (brackets, SEQ, view, rail) | One HUD row (`ZS · Mission control` / `Local 21:43`) and one status line |
| INSPECT panel | Removed (Built by hand keeps its photo and words) |
| Poll sweep | Static: all squares are already filled, all GO |
| Pinned launch rail and playhead | A vertical static rail plus the live deadline card |
| Plate parallax, final push | Static 5:4 / 4:5 crops |
| Odometer | Kept (cheap transform), 400 ms; instant under reduced motion |
| (new) | **Sticky bottom bar** with `Get started`, because the phone nav hides its Get-started button below 861 px |

**Sections, top to bottom:**

1. **Hero** (`.u2-hero-m`):
   - Nav (shared, 72 px).
   - At y 84: the HUD row (mono 12px) `ZS · Mission control` | `Local 21:43`.
   - H1 (3 lines, 46px): `Built by hand.` / `Launched` / `on time.` (orange).
     - Markup: `<span>Built by hand.</span> <span>Launched <em>on time.</em></span>`; the spans are `display:block`, and the `em` is also `display:block` below 900 px.
     - The calm hero has its own `h1`. The desktop `h1` lives on the main display inside `.u2-desk-only`, so only one is ever displayed.
   - Lede (17px, 3 lines).
   - At y 378: two buttons side by side, each 174×52: `Start your site` (orange, `data-start`) and `See the work` (ghost, `#work`).
   - At y 454, **the corridor band**: 390×520, the F46 3:4 crop.
     - Its top 120 px fades into `--u2-bg`, so the ceiling melts into the page.
     - **Feed screen** in the doorway (the doorway is x 17.1-82.9%, y 28.1-71.9% of the band):
       - `.u2-door` at `left:50%; top:50%; width:60.6%; aspect-ratio:16/10; transform:translate(-50%,-58%)`, a 1 px `--u2-line2` frame
       - holds three `<img>` (`-d1` at 780×488; only `.on` is `visibility:visible`)
       - a mono label underneath: `Feed PRM-01 · Joule`
       - every 3.5 s the next image gets `.on` and the label text swaps (an instant cut)
       - an IntersectionObserver and `document.hidden` pause it; no cycling under reduced motion
   - Under the band (centred mono 12px): `21 / 21 demos online · 7 per package` and `On time or a full refund · Three rounds · Paid once`.
   - **The first screen shows:** HUD row, H1, lede, both buttons, and the top of the corridor with the glowing feed.

2. **01 Selected feeds** (`#work`):
   - Strip label, H2 (34px) `The top demo from each package.`, lede (verbatim).
   - 3 cards (`.u2-card`, 12 px radius, gap 24). Each card:
     - chrome bar 36 px: `Feed PRM-01` | `Top Premium demo`
     - image: `-m0` 4:5 crop, 358×448, from the 1080×1350 export
     - name (Saira 600 30px), meta (mono 12px), line (Inter 16px)
     - full-width 48 px button `Open live demo ↗`
   - The copy is the same as desktop 01.

3. **The wall · All 21 demos** (`#wall`, calm only):
   - Label: `The wall · All 21 demos`
   - H2: `21 demos. 7 per package.`
   - Lede: `Every one built from a blank page. Tap any demo to open it live.`
   - Three rows:
     - **Row header:** Saira 600 20px name + mono `$994 · 4–7 pages` (`$568 · 2–3 pages` / `$284 · 1 page`) + right `7 demos`.
     - **Row body:** `overflow-x:auto; scroll-snap-type:x mandatory; scroll-padding:16px; gap:12px; overscroll-behavior-x:contain`, scrollbar hidden, padding-inline 16, so the 3rd card peeks.
     - **Each card:** a link with the `-m0` image at 150×255 (export 480×817) plus name (Inter 600 15px) and industry (mono 12px ink2).
   - Link: `See all 21 on the Portfolio →` (`{{P:portfolio}}`).
   - The page itself never scrolls sideways (`html{overflow-x:hidden}` is already added by the build).

4. **02 Built by hand:**
   - 5:4 F25 band (390×312) with the H2 over the black top-left (Saira 34px).
   - Below it: the body paragraph, `Who builds it` text, and `Meet Ryder →`.

5. **03 Preflight:**
   - 5:4 F47 band and H2.
   - 7 board rows: square filled, code, line, GO chip; sub-lines wrap.
   - The 6 tools as rows (number, name, line) with hairlines.

6. **04 Launch sequence:**
   - 5:4 F13 band and H2.
   - Deadline card: two readouts side by side (Saira wdth 112, 26px), small print, `Refund policy →`.
   - Vertical rail: a 1 px line at x 23 with 12 px squares. Each station shows code (mono), title (Inter 600 18px), text (Inter 15px) and its gate chip.

7. **05 Flight plan:**
   - 5:4 F11 band, H2, lede.
   - Tuner: 7 buttons 44×44, gap 5 (338 px in all).
   - Readout card: name, chip, price at 64px, full-width 52 px button.
   - The 3 tier cards stacked (Premium highlighted, `Recommended`).
   - Care Plan card, guarantee row, preview line.

8. **06 Transmissions:** rating 96px, stars, count link, the review card (quote 26px).

9. **07 Ready for launch:**
   - F02 4:5 crop, full width, with the H2 `Let's build yours.` (Saira 650 44px) over the sky.
   - Below it: lede, two full-width 52 px buttons, the email link.

10. **Footer:** compact, 2 columns (§6).

**Sticky bar** (`.u2-bar`, calm mode below 861 px only):
- Fixed bottom; padding `10px 16px calc(10px + env(safe-area-inset-bottom))`; `rgba(5,7,11,.94)` with a top hairline; no backdrop blur.
- Left: `From $284, paid once` (Inter 600 15px). Right: `Get started` (`data-start`, 44 px).
- **Shows** (`translateY(110%)` → 0, 280 ms) once the hero buttons leave the screen.
- **Hides** when `#start` or the footer is on screen, or when `body.menu-open`, `.stp.open` or `.setp.open`.
- The footer gets `padding-bottom: 80px` in calm mode so the bar never covers it.

---

## 5. Tablet (768-1100) and other calm cases

**Calm mode** covers:
- every touch device (including iPad Pro landscape at 1366)
- every window narrower than 1100 px
- every visitor with reduced motion

The DOM is the same as the phone's; only the layouts widen.

| Width | Hero | Feeds | The wall | Plates | Preflight | Launch | Pricing |
|---|---|---|---|---|---|---|---|
| 600-899 | Stacked as phone; H1 56px; corridor band max-width 560, centred | 3 cards in a row (about 224 px each) | Rows of 170 px cards | 2:1 bands from the 2400 desktop exports | 1 column | Vertical rail | Cards stacked; tuner 52 px buttons |
| 900-1099 | 2 columns: text (cols 1-6), F46 **1:1 crop** (`f46-sq-1600.webp`, doorway feed at `width:45.4%`) | 3 columns | 4-column grid per row | 2:1 | 2 columns | Horizontal static rail; 6 station cards in a 3×2 grid under it | 3 columns |
| ≥ 1100 calm | As 900-1099 at the desktop container width (max 1344) | 3 columns | 7-column grid per row (all 21 visible) | 21:9 | 2 columns | As 900-1099 | 3 columns |

Rules for every calm width:
- no pins
- no scroll-linked JS
- feed cycle in the doorway (paused under reduced motion)
- odometer on (instant under reduced motion)
- poll sweep: plays once at ≥ 900 px; static (all squares filled) below 900 and under reduced motion
- INSPECT panel: only at ≥ 1100 px; its edges draw once, or are already drawn under reduced motion; below 1100 it is not shown
- **sticky bar only below 861 px** (above that, the nav shows Get started)

---

## 6. Shared plumbing, restyled

**Template and generator:**
- `clients/zs-redesign/update2.html` uses these placeholders: `[[LOADER]] [[NAV]] [[DRAWER]] [[SETTINGS]] [[POPUP]]`, then `<main>`, then `[[TIERS]] [[GUAR]] [[REVIEWS]]` inside sections 05-06, then `[[FOOTER]]`. `LOGO_D` is not needed.
- The only generator change is the `Recommended` line in §3 05.
- Do not load `zs-home.css`, `zs-home.js`, `zs-home-m.js` or `{{THREE}}` (saves 603 KB).

**Head:**
```html
<title>Ziman Sites | Custom websites, built to order</title>
<meta name="description" content="Custom, hand-built, animated websites for businesses. No templates. From $284, paid once.">
<meta name="robots" content="noindex"><meta name="theme-color" content="#05070B">
<!-- preconnects + the fonts URL from §2.2 -->
<link rel="stylesheet" href="{{ASSETS}}zs-draft.css"><link rel="stylesheet" href="{{ASSETS}}zs-update2.css">
<link rel="preload" as="image" href="{{ASSETS}}u2/f46-plate.webp" media="(min-width:1100px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)">
<link rel="preload" as="image" href="{{ASSETS}}u2/m/f46-1170.webp" media="(max-width:899px)">
```
- **Body:** `<body class="u2">`.
- **Scripts** at the end, all `defer`, in this order:
  1. `zs-update2.js`: it must run first, so that it sets image sources before zs-draft-page.js collects `document.images`
  2. `smooth.js`
  3. `zs-draft-page.js`

**Global overrides** (in zs-update2.css, scoped to `body.u2`):
- **No negative tracking anywhere:**
  - `body.u2 :is(h1,h2,h3,h4,p,a,b,strong,em,span,small,li,button,label,blockquote,figcaption,input,textarea){letter-spacing:0}` has specificity (0,1,2), so it beats the shared `.drawer a`, `.stp-card b`, `.setp-hd h2` and similar.
  - Then add positive tracking back at higher specificity: `body.u2 :is(.u2-lab,.set-k,.stp-card small,.stp-card em,.k,.ld-row){letter-spacing:.08em}`.
  - A shared rule with two or more classes can still beat (0,1,2). The §7.5 check lists every element with negative tracking; add each selector it finds to the reset by name.
- **No text fades:**
  - The shared popup and settings fade their whole dialog (`opacity` transition) and the popup cards (`--sd` delays). Override to `opacity:1` on `.stp`, `.setp` and `.stp-card`.
  - Move only the panels with `transform`, and fade only a backdrop pseudo-element (`.stp::before` / `.setp::before`, `rgba(0,0,0,.6)`, opacity 240 ms).
- **Buttons:** the shared `.btn:hover` lifts by 3 px with a white glow. Use `body.u2 .btn:hover{transform:none}` and the §2.3 button styles; `.btn` without `.ghost` is orange.

**Per component:**

| Component | Restyle |
|---|---|
| **Nav** `header.nav` | Transparent over the opening. `.stuck`: `rgba(5,7,11,.86)` with a bottom hairline; `backdrop-filter: blur(10px)` in desk mode only, solid `rgba(5,7,11,.96)` in calm mode. Links: Inter 500 14px ink2, hover ink with a 1 px orange underline (`scaleX`, 160 ms). `top-cta`: orange `.u2-btn` style, 40 px. Gear and burger: 44 px circles, icon centred with `display:grid; place-items:center` (already shared). Keep every hook. |
| **Drawer** `nav.drawer` | Background `rgba(5,7,11,.98)`. Links in Saira 600 26px, 60 px rows, hairline rules. A mono index (`01`-`07`) from a CSS counter on the left; the shared `→` stays. Settings row, then the `Get started` button full width, 52 px, orange. |
| **Settings** `.setp` | Panel `--u2-panel` with a left hairline; slides in with `translateX(100%)` → 0 over 360 ms (no fade). h2 Saira 600 28px. `.set-k` mono 12px. Switches: track ink2 at 25%; `[aria-checked=true]` track orange with an `--u2-bg` thumb. A/A+/A++ as a segmented control, selected = ink background. **Custom cursor row stays** (on by default). |
| **Get started popup** `.stp` | Header: `Get started` mono label, h2 Saira 600 48px, sub Inter ink2. Panel `--u2-panel`, radius 4, hairline ring; slides up 16 px over 360 ms. Cards: `--u2-panel2`, radius 2. `small` pages in mono; `b` Saira 600 28px; `.pr` Saira wdth 125 48px; `.ln` Inter 15px ink2; `.go` mono 12px orange. `.best` (Premium): orange ring, plus the shared `<em>Recommended</em>` as a filled orange chip (mono 12px, `--u2-on-sig`). Care Plan `.stp-add`: a full-width row panel. Footer line unchanged. All text verbatim (shared). |
| **Order modal** `#order-modal` | zs-order.css is appended at the end of the body, so use `body.u2 #order-modal …`. Panel `--u2-panel`; eyebrow `Step 2 of 3 · Your project` in mono 12px; h2 Saira 600 32px; inputs on `--u2-bg` with a `--u2-line2` ring, focus ring orange, 48 px tall; submit `.u2-btn` style. **`.pm-x`:** `font-size:0` and two 1.5 px × 16 px lines in ::before/::after, rotated ±45° and absolutely centred, so the × is exactly centred in its 44 px circle. No content fade (backdrop only). |
| **Reviews widget** | §3 06. Hooks unchanged: `[data-rv="rating"]`, `[data-rv="count"]`, `[data-reviews]`. |
| **Footer** `footer.zf` | `--u2-bg` with a top hairline. Desktop `.zf-grid` has 4 columns: brand, tagline, email / Site / Founder / Order. Headings mono 12px; links Inter 15px ink2, hover ink. Base row mono 12px: `© 2026 Ziman Sites. All rights reserved.` · `Payments processed securely by Whop.` Calm: 2 columns (shared rule at 800 px), every link a 44 px row (`min-height:44px; display:flex; align-items:center`). |
| **Loader** `.ld` | Background `--u2-bg`. `.ld-row`: mono 12px, `Ziman Sites` left, percent right in Saira wdth 125 tabular. Bar 1 px `--u2-line` with an orange fill. Keep the shared ZS-mark stroke/fill and its exit zoom (`scale(26)`): it flies "through" the viewer, the perfect cut into the corridor push. **The loader's words must not fade:** wherever the shared `.ld` / `.ld.out` rules fade the panel, `.ld-row` or `.ld-bar` (opacity transitions), override in `body.u2` with `opacity:1` and move the whole panel away instead (`transform:translateY(-100%)`, .9 s, `cubic-bezier(.76,0,.24,1)`, started after the logo zoom). Keep the shared `display` and timing mechanics (`html.loading`, `.ld.out`, removal after 1.1 s) exactly as they are, and test the exit once by eye. Reduced motion: the shared behaviour (progress 1 at once), and the panel leaves without the slide. |
| **Blend cursor** | Untouched: same CSS, same JS, on by default, switchable. Tiles, buttons and cards are ordinary links/buttons for it. Never use `.tier`, `.dc`, `[data-tilt]` or `.idc` on page elements. |

---

## 7. Performance and reduced motion

### 7.1 Budgets

| | Desktop first view | Desktop total | Phone first view | Phone total |
|---|---|---|---|---|
| HTML + CSS + JS (uncompressed) | ≤ 160 KB | | ≤ 160 KB | |
| Fonts (3 families, latin) | about 180 KB | | about 180 KB | |
| Images | about 830 KB (plate about 280 + 21 strips of about 25) | about 3 MB | about 300 KB (F46 band about 160 + 3 doorway feeds of about 45) | about 1.8 MB |
| LCP target | < 2.0 s on cable | | < 2.5 s on Fast 4G | |

### 7.2 Image rules

- **Sizes and format:** every image is WebP q80-86, with `width`/`height` attributes (no layout shift) and `decoding="async"`.
  - At least 2× its 1440 display size, except heroes, which are capped at 2400 (1.67×).
  - At least 3× its 390 display size.
  - The full list is in Appendix B.
- **Mode-specific blocks** are marked `.u2-desk-only` (opening stage, feed monitor) or `.u2-calm-only` (calm hero, feed cards, the wall rows, sticky bar). CSS hides each (`display:none`) in the other mode.
  - The INSPECT panel (`.u2-inspect`) follows width instead: shown at ≥ 1100 px in both modes, `display:none` below.
  - A `display:none` element never intersects, so the late-image observer never requests a hidden block's images.
- **Mode-specific images carry no `src` in the HTML.** They use `data-src` / `data-srcset` only, so phones never download desktop strips and desktops never download phone crops.
  - The calm hero photo also carries `data-src-sq` (the 1:1 crop), which is used at ≥ 900 px.
  - zs-update2.js picks the mode synchronously and sets the sources for the active mode's first view before zs-draft-page.js collects `document.images`. The loader therefore waits for exactly the right set.
  - A `<noscript>` block shows the calm hero photo.
- **Everything below the first view is `data-late`:**
  - Its sources are set after `zs:shown`, when its section is within 150% of the viewport (IntersectionObserver `rootMargin: '150% 0px'`).
  - Late images are never waited on by the loader.
- **Loader gate:** after the first-view images `decode()`, dispatch `dispatchEvent(new CustomEvent('zs:progress', { detail: 1 }))`, with `.catch` on each decode so an error can never hold the loader. Without it, every first visit waits 9 s.

### 7.3 One engine, no layout reads per frame

- **One `requestAnimationFrame` loop**, scheduled from a single passive `scroll` listener. It runs at most once per frame and only while scrollY changes.
  - Scenes (opening, feeds, launch, plate bands, final) are objects `{ top, len, draw(p), on }`.
  - `on` is toggled by IntersectionObserver, so off-screen scenes cost nothing.
- **Per frame**, the loop reads `scrollY` only, then each active scene writes transforms through a tiny cache (`set(el, prop, value)` writes only when the string changes).
- **Everything else is measured once:** `getBoundingClientRect`, `offsetTop`, viewport size, doorway geometry, track heights. Re-measure on:
  - `DOMContentLoaded`
  - `document.fonts.ready`
  - `load`
  - `resize` (any change on desktop; on touch, only a width change or a height change over 160 px)
  - a `ResizeObserver` on `main`, debounced to one rAF
- **`__refreshStop` uses cached values only**, so smooth.js never forces a layout per wheel event.
- **`will-change`** is added only while a scene is between p = 0 and 1, and removed at rest.
- **Animations:** feed tiles and every other loop are CSS animations (compositor). Paused off screen and when `document.hidden`.
- **No:** canvas, WebGL, video on phones, backdrop blur in calm mode, SVG filters, clip-path animation, or animated CSS variables.
- **Containment:** `contain: paint` on pinned stages.
- **Calm mode** has no scroll listener at all, only IntersectionObservers: late images, the sticky bar, the doorway feed, and (at ≥ 900 px, without reduced motion) the one-shot poll sweep and INSPECT triggers.
- **Target:** 60 fps at 4× CPU throttle on a 390 px viewport, and on the 1440 desktop opening.

### 7.4 Reduced motion (`prefers-reduced-motion: reduce`)

- Always calm mode, at every width, so there are **no pins and no smooth.js stops**.
- The desktop-width calm layout is the 2-column hero with the static F46 1:1 crop and **a static Joule feed** (no cycling).
- Wall rows and cards are static.
- The INSPECT panel (shown in calm mode at ≥ 1100 only) appears with its boxes fully drawn.
- Board squares are pre-filled.
- Odometer: instant swap.
- Sticky bar: no transition.
- Popup and settings: no slide (they appear in place).
- Loader: progress 1 at once (shared).
- The clock still ticks (a readout, not motion).

### 7.5 QA checks (Playwright, before showing Ryder)

Run at 1440×900 DPR 2 and 390×844 DPR 3, in both modes and with reduced motion:
- **Type:**
  - 0 elements with negative letter-spacing
  - 0 with `-webkit-text-stroke`
  - 0 text elements with computed opacity < 1 at rest
  - every uppercase mono label ≥ 11 px
  - no em dash (U+2014) in visible text
- **Layout:**
  - `scrollWidth === clientWidth` at 390
  - every link or button ≥ 44×44 in calm mode
  - icons centred: centre offset ≤ 0.5 px for the gear, burger, close buttons and `.pm-x`
- **Images:**
  - at 1440: every image has `naturalWidth ≥ 2 ×` its rendered CSS width (photo plates and the F46 plate: ≥ 1.67×, the 2400 px cap)
  - at 390: every image has `naturalWidth ≥ 3 ×` its rendered CSS width
- **Stops:** the opening stop lands with `.u2-wall` transform `none`; the H1 font size is 84 px at 1440×900; screenshot it.
- **Loader:** finishes in under 2.5 s on a local build (it must not hit the 9 s fallback).

---

## 8. Risks and what to cut

**Risks:**

| Risk | Mitigation |
|---|---|
| **F46 upscales mid-push.** The plate reaches 2× its resting size before it leaves the screen, so at DPR 2 it is about 2.4 device px per source px at the end of its visible life (1.2 at rest) | It is moving fast and darkening (dim overlay) at that point; at rest (frame 0) it is 1.67× and sharp, and the page never stops on it. If it still looks soft, add `f46-door.webp` (the doorway frame region only, from the original, 2400 px wide) and swap it in at P ≥ 1.4 |
| **Text inside the scaled wall shimmers during the push** | Snap to `transform:none` and drop `will-change` at the stop, so it is crisp at rest. Do not set `will-change` before the first scroll |
| **The first view waits for 22 images on desktop** | The strips are about 25 KB each (400 px wide); preload the plate; one decode gate. If LCP is over 2.0 s, ship single-frame tiles (d1 only, about 12 KB) |
| **Short laptop screens (1440×760, 1366×768, 1280×720)** | Tiles get wider than 16:10 (cover crop). The H1 clamp (9.4 vh) shrinks to 71 px at 760 and 68 px at 720, and the main display's gaps tighten (`2.6vh`). By estimate it still needs about 40-55 px more than its grid area, so it grows down over the top of the bottom tile row, as at A++ (allowed). Test all three sizes and check the stop screenshot: the H1 and buttons must be whole and nothing may be cut off |
| **A++ text size** | Headlines are px/clamp; ledes grow and the main display may cover the middle of the bottom tile row (allowed). Test A++ in both modes |
| **INSPECT tags must be true** | Values are measured, never typed. If measuring slips, cut INSPECT (below) |
| **Readers might think the corridor is our building** | No captions or wording claim a studio, servers or a room; the HUD only reports real numbers |
| **smooth.js interplay** | `data-stop="1"` plus `stopUp`, the launch glide cap, and nothing named `.kz-stage` or `#ps`. Turning "Smooth scrolling" off in Settings still works (native scrub, no stops) |
| **iPad Pro / touch laptops** | Always calm mode (touch = calm), so no pinned scene ever depends on smooth.js |

**Cut list** (in this order; the page still works after each cut):
1. Optional extras: the V1 video, the floor glow, the `f46-door` swap.
2. INSPECT panel: replace it with a plain framed Ostra `-d1` shot plus its header bar.
3. Tile feed panning: static `-d1` tiles (also halves the strip weight).
4. Chapter 01 pin: three stacked rows, each a big framed `-d1` with its info block, no downlink.
5. Launch pin: the static horizontal rail with all 6 stations in a grid (the 900-1099 calm layout). Keep the live deadline.
6. Plate parallax and the final push.
7. Odometer: instant swap.

**Never cut:**
- the opening push and its stop
- the 22-tile wall
- the calm phone version
- the reduced-motion version
- real pricing, Care Plan, guarantee and reviews
- the deadline readout

**Build order:**
1. Assets (Appendix B).
2. Template plus the CSS kit.
3. **Calm mode complete** (phone, tablet, reduced motion).
4. Desktop opening.
5. Chapter 01.
6. Launch.
7. Plates and INSPECT.
8. QA (§7.5).

---

## Appendix A · Wall and feed data

Codes and order follow make-drafts.py `ALL`.

- **Paths:** these are in `samples/`; every other demo is in `newsamples/`:
  - joule
  - ember-roast
  - aurel
  - synthra
  - afterglow
  - ironpath
  - deduction
- **Links:** `{{HOME}}<path>`.
- **Page counts:** Premium demos are 7 pages each, Professional 3, Starter 1.

| Code | Slug | Name | Industry | Wall position (row/col) |
|---|---|---|---|---|
| PRM-01 | joule | Joule | Energy drinks | 1/1 |
| PRM-02 | ember-roast | Ember Roast | Coffee bar | 1/2 |
| PRM-03 | ostra | Ostra | Seafood restaurant | 1/3 |
| PRM-04 | halden | Halden | Architecture studio | 1/4 |
| PRM-05 | meridian | Meridian | Luxury watchmaker | 1/5 |
| PRM-06 | casa-lumen | Casa Lumen | Boutique hotel | 1/6 |
| PRM-07 | solstice | Solstice | Music festival | 1/7 |
| PRO-01 | grain | GRAIN | Streetwear | 2/1 |
| PRO-02 | dew-theory | Dew Theory | Skincare | 3/1 |
| PRO-03 | still | Still | Pilates studio | 4/1 |
| PRO-04 | sentinel | Sentinel | Cybersecurity | 5/1 |
| PRO-05 | hush | Hush | Dental studio | 2/7 |
| PRO-06 | sete | Sete | Electric bikes | 3/7 |
| PRO-07 | wildtrail | Wildtrail | Expedition travel | 4/7 |
| 22 | (none) | Your site | `data-start` | 5/7 |
| STR-01 | aurel | Aurel | Headphones | 6/1 |
| STR-02 | ledgerline | Ledgerline | Fintech | 6/2 |
| STR-03 | northgate | Northgate | Luxury real estate | 6/3 |
| STR-04 | synthra | Synthra | AI agents | 6/4 |
| STR-05 | afterglow | Afterglow | Car detailing | 6/5 |
| STR-06 | ironpath | Ironpath | Strength gym | 6/6 |
| STR-07 | deduction | Facet | Coding school | 6/7 |

The calm wall rows use the same order, with the package header per row.

## Appendix B · Asset pipeline (exact crops)

**Script:** `clients/zs-redesign/update2/make-u2-assets.py` (the builder writes it).
- **Inputs:**
  - re-shoot frames in `u2-demos/raw/` (re-run `cap.js` if the scratch was wiped)
  - the 2400 px photo copies in `u2-photos-raw/final/`
  - the F46 original
- **F46 original:** `https://images.unsplash.com/photo-1580106815433-a5b1d1d53d85` with no query string, 4747×3165. Download it into a **new empty folder** and read it with `python3 -I`.
- **Coordinates:** "grid" means the 2400-wide copy. Original px = grid × (original width / 2400); for F46 that is × 1.97792.

| Output (`assets/u2/`) | Source | Crop (grid px) | Size | Notes |
|---|---|---|---|---|
| `f46-plate.webp` | F46 **original** | (410,150)-(1990,1350), original (811,297)-(3936,2670) | 2400×1823 | Grade + floor darkening. **Alpha hole** at export px (600,456)-(1800,1519), with a 1 px feathered edge. q82, `alpha_quality=100`. About 280 KB |
| `m/f46-1170.webp`, `m/f46-780.webp` | F46 copy | (600,0)-(1800,1600), 3:4 | 1170×1560, 780×1040 | Phone hero band. No alpha (the feed is overlaid) |
| `m/f46-sq-1600.webp`, `m/f46-sq-1000.webp` | F46 copy | (400,0)-(2000,1600), 1:1 | 1600², 1000² | Calm hero at ≥ 900 |
| `wall/<slug>-400.webp`, `wall/<slug>-640.webp` (21 of each) | `<slug>-d1`, `-d2`, `-d3` | Full frames | 400×750 and 640×1200 | Each frame resized to 400×250 / 640×400 and stacked top to bottom. q82. `sizes="(min-width:1700px) 270px, 200px"` |
| `feed/joule-1920.webp`, `feed/grain-1920.webp`, `feed/aurel-1920.webp` | `-d1` + `-d2` | Full frames | 1920×2400 | Two frames of 1920×1200, stacked. q84. About 300 KB each |
| `inspect-ostra-1600.webp` | `ostra-d1` | Full | 1600×1000 | q84 |
| `plate/f25-2400.webp`, `f47-2400.webp`, `f13-2400.webp` | Copies | Full 3:2 | 2400×1600 (+ `-1600` srcset) | Graded |
| `plate/f11-2400.webp` | F11 copy | Full 16:9 | 2400×1350 (+1600) | Graded |
| `plate/f02-2400.webp` | F02 copy | Full | 2400×1601 (+1600) | Graded |
| `m/plate-f25-1170.webp` | F25 | (400,0)-(2400,1600), 5:4 | 1170×936 (+780) | Keyboard right |
| `m/plate-f47-1170.webp` | F47 | (200,0)-(2200,1600), 5:4 | 1170×936 (+780) | |
| `m/plate-f13-1170.webp` | F13 | (152,0)-(2152,1600), 5:4 | 1170×936 (+780) | Trails' vanishing point centred |
| `m/plate-f11-1170.webp` | F11 | (644,0)-(2331,1350), 5:4 | 1170×936 (+780) | Building centred |
| `m/plate-f02-1170.webp` | F02 | (440,0)-(1720,1600), 4:5 | 1170×1462 (+780) | Tower and sky |
| `m/feed-joule-780.webp`, `m/feed-grain-780.webp`, `m/feed-aurel-780.webp` | `-d1` | Full | 780×488 | Doorway feed |
| `m/card-joule-1080.webp`, `m/card-grain-1080.webp`, `m/card-aurel-1080.webp` | `-m0` | Top 4:5 (0-1462 of 1992) | 1080×1350 | Phone feed cards |
| `m/<slug>-480.webp` (21) | `-m0` | Full | 480×817 | The wall rows |

**Grade:** every photo output (all F46 crops and all plates) gets the §2.5 grade. Every F46 output also gets the floor darkening. Demo shots are not graded: they are our sites, shown true.

**Checks:**
- After export, view every crop once by eye (focal points ±5%).
- Check that the F46 hole edges sit exactly on the doorway's inner edge: no slivers of glass and no pillar cut off.

**Credits:** none are required by the Unsplash or Pexels licences. Keep photographer names in an HTML comment in the template.

## Appendix C · Engine sketch (`assets/zs-update2.js`)

A reference for the builder; names match the markup above. It is not final code.

```js
(() => {
const H = document.documentElement, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const DESK = !RM && matchMedia('(min-width:1100px) and (hover:hover) and (pointer:fine)').matches;
H.classList.add(DESK ? 'u2-desk' : 'u2-calm');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), seg = (p, a, b) => clamp((p - a) / (b - a));
const ioc = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, ios = t => -(Math.cos(Math.PI * t) - 1) / 2;
const cache = new WeakMap(), set = (el, k, v) => { let c = cache.get(el); if (!c) cache.set(el, c = {});
  if (c[k] !== v) { c[k] = v; el.style[k] = v; } };

// 1) sources for this mode's first view, BEFORE zs-draft-page.js collects document.images
const first = DESK ? $$('.u2-open img[data-src]') : $$('.u2-hero-m img[data-src]');
for (const im of first) { if (im.dataset.srcset) im.srcset = im.dataset.srcset;
  im.src = (!DESK && im.dataset.srcSq && innerWidth >= 900) ? im.dataset.srcSq : im.dataset.src; }   // calm hero: 1:1 crop at ≥ 900
Promise.all(first.map(im => im.decode().catch(() => {})))
  .then(() => dispatchEvent(new CustomEvent('zs:progress', { detail: 1 })));
// late images: after the loader, when near the viewport
addEventListener('zs:shown', () => { const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return;
  const im = e.target; if (im.dataset.srcset) im.srcset = im.dataset.srcset; im.src = im.dataset.src; io.unobserve(im); }),
  { rootMargin: '150% 0px' });
  $$(DESK ? 'img[data-late]:not(.u2-calm-only img)' : 'img[data-late]:not(.u2-desk-only img)').forEach(im => io.observe(im)); }, { once: true });

// 2) readouts: clock, view, deadline (real data only)
const clk = new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
const tick = () => { const s = clk.format(new Date()); $$('[data-u2="clock"]').forEach(e => e.textContent = s);
  $$('[data-u2="clock-hm"]').forEach(e => e.textContent = s.slice(0, 5)); };
tick(); setInterval(tick, 1000);
const view = () => $$('[data-u2="view"]').forEach(e => e.textContent =
  `${innerWidth} × ${innerHeight} · DPR ${+devicePixelRatio.toFixed(2)}`);
view(); addEventListener('resize', view);
const day = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const now = new Date(), y = now.getFullYear(), m = now.getMonth() + 1;
const due = new Date(y, m, Math.min(now.getDate(), new Date(y, m + 1, 0).getDate()));
$$('[data-u2="order"]').forEach(e => e.textContent = day.format(now));
$$('[data-u2="due"]').forEach(e => e.textContent = day.format(due));

// 3) desktop scenes, one rAF loop, measured once
if (!DESK) { /* calm: doorway feed cycle, sticky bar, tuner, poll/inspect triggers via IntersectionObserver only */ return; }
const scenes = [];
const OP = { el: $('#top'), st: $('#top .u2-stage'), wall: $('.u2-wall'), plate: $('.u2-plate'), dim: $('.u2-dim'),
  rail: $('.u2-rail i'), seq: $('[data-u2="seq"]'), cue: $('[data-u2="cue"]') };
function measureOpening() {
  const vw = innerWidth, vh = innerHeight; OP.R = Math.round(1.2 * vh); OP.el.style.height = (vh + OP.R) + 'px';
  OP.top = OP.el.getBoundingClientRect().top + scrollY;
  OP.wall.style.transform = 'none';                                    // measure the main display at scale 1
  const md = $('.u2-main').getBoundingClientRect(), sr = OP.st.getBoundingClientRect();
  const cx = md.left - sr.left + md.width / 2, cy = md.top - sr.top + md.height / 2;
  OP.wall.style.transformOrigin = `${cx}px ${cy}px`;
  const ps = Math.max(.5 * vw / 790, cy / 650, (vh - cy) / 550, cx / 790, (vw - cx) / 790);
  const L = cx - 790 * ps, T = cy - 650 * ps;
  Object.assign(OP.plate.style, { left: L + 'px', top: T + 'px', width: 1580 * ps + 'px', height: 1200 * ps + 'px',
    transformOrigin: `${790 * ps}px ${650 * ps}px` });
  OP.k = 790 * ps / vw;
  OP.Pg = Math.max(cx / (395 * ps), (vw - cx) / (395 * ps), cy / (350 * ps), (vh - cy) / (350 * ps));
  OP.Z = 1.12 * OP.Pg * (1 - OP.k) / (1.12 * OP.Pg - 1);
  OP.st.dataset.stopY = String(Math.round(OP.top + OP.R)); OP.st.dataset.stopUp = '1';
  cache.delete(OP.wall); cache.delete(OP.plate);
}
OP.st.__refreshStop = () => { OP.st.dataset.stopY = String(Math.round(OP.top + OP.R)); };   // cached: no layout
scenes.push({ get top() { return OP.top; }, get len() { return OP.R; }, on: true, draw(p) {
  const e = ioc(p), W = Math.pow(OP.k, 1 - e), c = 1 - OP.k / W, P = OP.Z / (OP.Z - c), moving = p > 0 && p < 1;
  set(OP.wall, 'willChange', moving ? 'transform' : 'auto'); set(OP.plate, 'willChange', moving ? 'transform' : 'auto');
  set(OP.wall, 'transform', W > .999 ? 'none' : `scale(${W.toFixed(4)})`);
  set(OP.plate, 'visibility', P >= OP.Pg ? 'hidden' : 'visible');
  if (P < OP.Pg) set(OP.plate, 'transform', `scale(${P.toFixed(4)})`);
  set(OP.dim, 'opacity', (.45 * seg(e, .25, .75)).toFixed(3));
  set(OP.rail, 'transform', `scaleX(${p.toFixed(4)})`);
  const s = 'SEQ ' + String(Math.round(p * 100)).padStart(3, '0') + '%';
  if (OP.seq.textContent !== s) OP.seq.textContent = s;
  const cue = p >= .995 ? 'On station' : 'Scroll to enter'; if (OP.cue.textContent !== cue) OP.cue.textContent = cue;
} });
// ...feeds (R = 2.1vh, i/q, strip translate, downlink on change of i), launch (playhead, stations, data-stops +
// data-glide), plate bands (parallax), final (scale): same pattern, each { top, len, on, draw(p) }

let raf = 0;
const loop = () => { raf = 0; const sy = scrollY;
  for (const s of scenes) if (s.on) s.draw(clamp((sy - s.top) / s.len)); };
addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(loop); }, { passive: true });
const measureAll = () => { measureOpening(); /* + the other scenes */ loop(); };
measureAll(); addEventListener('load', measureAll); document.fonts && document.fonts.ready.then(measureAll);
let lw = innerWidth, lh = innerHeight; addEventListener('resize', () => { if (innerWidth !== lw || innerHeight !== lh) {
  lw = innerWidth; lh = innerHeight; measureAll(); } });
let mraf = 0;   // its own flag: a pending scroll frame must never swallow a re-measure
new ResizeObserver(() => { if (!mraf) mraf = requestAnimationFrame(() => { mraf = 0; measureAll(); }); }).observe($('main'));
// visibility: pause feeds and skip scenes off screen
new IntersectionObserver(es => es.forEach(e => { OP.el.classList.toggle('on', e.isIntersecting && !document.hidden); }))
  .observe(OP.el);
OP.wall.addEventListener('focusin', () => { if (scrollY < OP.top + OP.R - 2) scrollTo(0, OP.top + OP.R); });
})();
```

**Notes for the builder:**
- **Mode does not switch live.** If a desktop window is narrowed below 1100 px, CSS media queries keep the layout usable. The scenes then call `teardown()`, which sets every end state (wall `transform:none`, plate hidden, tracks `height:auto`) and removes the stop attributes. A reload re-decides the mode.
- **Avoid these names:** `[data-split]`, `[data-sw]`, `.rv`, `.tier`, `.step`, `.show*`, `.si-*`, `#process`, `.idc`, `.sp > i`, `button[data-theme]`, `data-size`, `data-set`, `data-theme`, `--d`, `--m`, `.kz-stage`, `#ps`.
