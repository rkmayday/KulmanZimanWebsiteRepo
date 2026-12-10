# Scrolltide templates, re-studied for the new home (/update2)

Dec 10, 2026. Research only, no code. Read it next to `clients/newsamples/SCROLLTIDE-PLAYBOOK.md` (the Dec 9 morning
study of all 182 templates and the full library). The house rules for /update2 win over anything here: no fake proof,
text always at full strength (no fade, light-up, blur-in, typing or per-word reveals, no outlined letters, no negative
letter-spacing), no cursor changes or mouse-followers, no generated 2D/3D objects, razor-sharp real images, a calm
separate phone version, reduced motion, no em dashes in visible copy. We have NO Scrolltide license: everything below
describes what their preview videos show, so we can rebuild the ideas in our own vanilla JS/CSS. Never copy their
prompts, code or assets.

**How this pass was done.** Fresh fetch of scrolltide.co/templates, /components, /sections, /ui, /shaders and the home
page (Dec 10, 00:01 UTC; same deployment as the Dec 9 evening fetch, byte-identical pages). Every template's preview
video is on their R2 bucket; I cut 8 to 12 frames per video with ffmpeg into contact sheets and looked at every sheet.
This pass re-watched **67 templates** frame by frame (bold in the list below), on top of the 108 re-watched in the
interrupted Dec 9 evening pass (110 different templates re-watched today in total). All 184 were viewed in the morning
study. Working files (temporary): `/tmp/claude-0/s/041127703743/scratchpad/st-new/` (videos in `vids*/` and `new/`,
contact sheets in `rw/<slug>/sheet.jpg`, evening notes in `notes-viewed.txt`).

---

## (a) The library now vs the playbook

| | Playbook (Dec 9 morning) | Now (Dec 10) | Change |
|---|---|---|---|
| Templates | 182 | **184** | **+2: CHURN, Diurne** |
| of which Hero Section / Landing Page / 3D Website | | 101 / 54 / 29 | |
| of which free | 8 | 8 | (Otis, Selene, Naïade, Fluxora, Visor, Glacier, Monsoon, Aurora) |
| Components | 140 | 140 | none |
| Sections | 31 | 31 | none |
| UI (dashboards) | 23 | 23 | none |
| Shaders | 177 | 177 | none |

Their own home page states the same numbers ("184 templates, 140 components, 31 sections, 23 UI, 177 shaders"). No
template was removed. The two new ones sit at positions 4 and 5 of their default order, inside the flagship tier (right
after Koma, Étoffe and Vinterlys). The sitemap only lists 25 old templates, so the listing page is the source of truth.

**Every template in the library now** (their order; H = Hero Section, L = Landing Page, 3D = 3D Website; **bold** =
re-watched frame by frame in this pass):

1 KOMA (L) · 2 ÉTOFFE (L) · 3 VINTERLYS (L) · 4 **CHURN** (L, NEW) · 5 **Diurne** (H, NEW) · 6 COLDFRONT (L) · 7 TABIJI (L) ·
8 envoi. (L) · 9 Heel & Crown (L) · 10 **Grana** (L) · 11 Odaline (H) · 12 Sterna (3D) · 13 Bide (H) · 14 Apricity (H) ·
15 Étale (3D) · 16 **Swayline** (H) · 17 Ember & Crumb (L) · 18 **Handfast** (H) · 19 goldie (H) · 20 Hushfall (3D) ·
21 **Heliotrope** (H) · 22 **Valente** (H) · 23 **Rhea** (L) · 24 **The Rotunda** (3D) · 25 Sprig (3D) · 26 SÈVE (H) ·
27 Solano (3D) · 28 Standby (H) · 29 MIRÉ (H) · 30 Pouterby (H) · 31 Perch (H) · 32 **MOLT** (3D) · 33 Sable (H) ·
34 Landside (H) · 35 Murk (H) · 36 The Long Light (3D) · 37 **Cortex** (H) · 38 Marea (H) · 39 **Ephyra** (3D) ·
40 saanjh (H) · 41 **ODDBALL** (L) · 42 Aerie (3D) · 43 **Platen** (H) · 44 **Parrot** (H) · 45 **Synapse** (3D) ·
46 Frostpaw (H) · 47 **Lacuna** (H) · 48 Otis (H, free) · 49 Fabrica (3D) · 50 Ondine (L) · 51 either. (L) · 52 Sepal (H) ·
53 VALMORA (L) · 54 Nocturne (L) · 55 Whisker Ops (H) · 56 Lysning (H) · 57 Pappus (H) · 58 **SELENE** (L, free) ·
59 **NAÏADE** (L, free) · 60 Earshot (H) · 61 **Ora** (L) · 62 Zephyr (H) · 63 Toucan (H) · 64 Macaw (H) · 65 **Firnlight** (L) ·
66 Vesper (3D) · 67 **Cold Club** (L) · 68 VIVANT (L) · 69 Gummy Grove (3D) · 70 Scowlby (H) · 71 Helix (H) · 72 House (H) ·
73 **UPDRAFT** (L) · 74 Cinder (H) · 75 **Rann Mahal** (L) · 76 Coffee (H) · 77 MURASAKI (L) · 78 Ripple House (3D) ·
79 grass-man (H) · 80 **Mitten** (H) · 81 **mobula** (H) · 82 **Shoal** (H) · 83 Emberkiri (H) · 84 **tarn** (L) · 85 **Umbral** (L) ·
86 **KAEL-9** (H) · 87 Soft Cycle (L) · 88 Agrumi (L) · 89 SYKÉA (L) · 90 **NORDLYS** (L) · 91 **Plinth** (L) · 92 Aerflora (L) ·
93 Carrara (L) · 94 NOPAL (H) · 95 **Midnight Sun** (L) · 96 éclose (L) · 97 Plum (L) · 98 Oeuvre (3D) · 99 **Tinta House** (L) ·
100 **Katana** (L) · 101 Eagle (H) · 102 **Nightjar** (H) · 103 **Grey Wolf** (H) · 104 **Solis** (H) · 105 Colibri (H) ·
106 Keelway (H) · 107 **Marlin** (L) · 108 ARÊTE (3D) · 109 **Vespine** (L) · 110 Mariana (H) · 111 Poste (H) · 112 Sanctum (H) ·
113 Amble (H) · 114 AeroForce (3D) · 115 **Apogee** (3D) · 116 Marmalade (H) · 117 **Threshold** (H) · 118 **Sentinel** (H) ·
119 Camera (3D) · 120 Bottle (3D) · 121 Astera (3D) · 122 **Abyssal** (3D) · 123 Meristem (3D) · 124 **Mirage** (H) ·
125 **Noemi Keys** (3D) · 126 Verdant (H) · 127 Clover (H) · 128 Stillbloom (H) · 129 Deadwax (H) · 130 Lodestar (H) ·
131 **Obsidia** (H) · 132 Orchid (H) · 133 Glacier (H, free) · 134 Flying Garden (H) · 135 Dune (H) · 136 **Eclipse** (H) ·
137 **Knoll** (H) · 138 **Nymera** (L) · 139 **Fluxora** (L, free) · 140 **Halcyon** (L) · 141 **Spacesis** (L) · 142 **Beacon** (L) ·
143 Billet (3D) · 144 **Noctis** (3D) · 145 Malachite (H) · 146 **Visor** (H, free) · 147 **Halide** (3D) · 148 **Cinnabar** (L) ·
149 **Verge** (L) · 150 Willow (H) · 151 Twilight (H) · 152 Tundra (H) · 153 Tide (H) · 154 **Citrine** (H) · 155 **Auralis** (H) ·
156 Aethera (L) · 157 Arbor (L) · 158 Glowinn (L) · 159 Meridian (L) · 160 Monoio (L) · 161 **RedNova** (L) · 162 Cypress (H) ·
163 Hourglass (3D) · 164 **Brimstone** (H) · 165 Ridge (H) · 166 **Kage** (H) · 167 **Aperture** (H) · 168 Anchor (H) ·
169 Aether (H) · 170 Prairie (H) · 171 **Portal** (H) · 172 Oasis (H) · 173 Nebula (H) · 174 Moon (H) · 175 Monsoon (H, free) ·
176 Meadow (H) · 177 Lagoon (H) · 178 Harbor (H) · 179 Garden (H) · 180 Frost (H) · 181 Ember (H) · 182 **Comet** (H) ·
183 Brook (H) · 184 Aurora (H, free)

### New 1: CHURN (Landing Page, thick-shake parlour; preview 17.4 s)
Their tags: drink, food, ecommerce, 3d, threejs, webgl, carousel, colorful, bold-type, configurator, lenis, react, vite.
- **Hero = one full colour world per flavour** (6): crimson Cherry Velvet, pistachio green, banana yellow, sky blue Cotton
  Cloud, violet Ube Moon, near-black Blackout Malt. A 3D milkshake glass (springy striped straw, splash crown, flying
  ingredients) sits in the centre; a huge flavour word (CHERRY / PISTACHIO / CLOUD / UBE / BLACK) sits BEHIND the glass
  in a darker tint of the ground.
- Left column: mono eyebrow "05 —— PURPLE YAM & COCONUT THICKSHAKE", condensed-serif name ("Ube Moon"), heavy caps tagline
  ("VIOLET, VELVET, RARE.", which is typed letter by letter), 3 lines of copy, mono ingredient chips, "FROM $7.25".
- Bottom centre: round thumbnail rail of the 6 shakes with prev/next arrows and an active ring, "05 / 06 ——— DRAG TO EXPLORE".
- Right: a **"BUILD YOURS" configurator card**: segmented pills Size 12 / 16 / 20 oz (+1.00), Milk Whole / Oat / Almond
  (+0.70), Thickness Sippable / Thick / Spoon-only with a live note ("Thick: the straw stands at a lazy angle."),
  Sweetness Less / Classic / Extra, Finish checkboxes with prices, a quantity stepper, and the total inside the button
  ("ADD TO BAG $8.25"). The card re-tints to each flavour.
- Flavour change = the next colour pours down over the scene with a dripping edge. The hero ends with black drips
  running down over the cream menu section ("THE MENU · SIX THICKSHAKES", "ON THE COUNTER" in chunky display caps with a
  pale offset shadow).
- Then: filterable menu grid of tall coloured flavour cards (photo, price, EXPLORE FLAVOUR + ADD +, round "< DRAG >"
  handle); ingredient cards ("NOTHING THIN GOES IN."); a marquee of OUTLINED flavour names between coloured drops;
  an italic-serif manifesto that fills word by word ("A shake is a slow thing..."); footer "NEXT POUR." + email + COUNT ME
  IN, a teaser card "07 / ??? · THE GLASS IS EMPTY. FOR NOW.", VISIT / HOURS / FOLLOW columns, a giant cream wordmark
  with drips; honest small print "© 2026 CHURN THICK SHAKE PARLOUR · A CONCEPT BRAND".
- For us: the 3D glass, the outlined marquee, the typed tagline and the word-fill manifesto are all banned. Worth
  taking: **(1) a full colour world per item with a huge tinted word behind the subject, (2) a live configurator with
  the total in the button (= our package/price builder with real prices), (3) a numbered thumbnail rail
  "05 / 06 · DRAG TO EXPLORE", (4) a "next one" teaser card ("22 / ??? · Your site, next.").**

### New 2: Diurne (Hero Section, restaurant; preview 14.8 s)
Their tags: hero, restaurant, food, 3d, threejs, webgl, drag, carousel, interactive, sound, serif, react, vite.
- A travertine lazy-Susan table in perspective (3D) with six dishes around a brass sundial gnomon that casts a moving
  shadow. Each dish is an hour of the day: "Mid-morning 10:30" DIM SUM, "High noon 13:00" TACOS, "Golden hour 16:30"
  PAELLA, "Supper 20:00" TAGINE, "Midnight 23:30" BRÛLÉE.
- **The whole scene re-grades per hour**: pale sage with window-light shadows, magenta with palm shadows, amber, oxblood
  with drifting embers, indigo night with stars. Leaves and petals drift. The giant condensed dish word (in the hour's
  accent colour) sits behind the table rim, partly hidden by it (depth sandwich), with a small italic hour label above.
- The word changes like a split-flap board (scrambled letters mid-change: banned for us).
- Top-right glass pills: **"● NOW 01:07 · BRÛLÉE"** (the visitor's real clock picks the current dish), "SOUND" with
  equaliser bars, "ORDER 0" bag counter. Bottom-left: a small analog clock + mono "SPIN THE TABLE. / TAP A DISH TO ORDER."
  Bottom-right: round prev/next arrows (the filled one takes the hour colour).
- Tap a dish: the scene darkens, the dish lifts toward you and scales up on the left; right column "1 / 06 ——
  CANTONESE TEAHOUSE", "Crystal Prawn Har Gow", copy, "$14", pill "ADD TO ORDER ↗" that becomes "ADDED - ONE MORE?" with a
  check, a small copy of the dish flies into the bag (ORDER 0 → 1), hint "[ESC] OR TAP OUTSIDE TO PUT IT BACK", close X.
  It also uses a custom "< CLOSE >" ring cursor (banned for us).
- For us: the 3D table is out. Worth taking: **(1) grade the hero by the visitor's real local time (honest and alive),
  (2) a live "NOW hh:mm" status pill that ties real time to content, (3) tap-to-lift detail with a "Added - one more?"
  state and an ESC hint, (4) a giant word partly hidden behind the subject.**

---

## (b) Top 15 techniques for the new home, ranked

Ranked by what will make OUR home beat our own demos: a jaw-dropping desktop opening, real high-quality imagery
(our real demos are our best images), a futuristic IT/tech feel, and a calm phone version. Cost: S = under half a
day, M = about a day, L = two to three days of build and tuning.

| # | Technique | Mainly from | Cost |
|---|---|---|---|
| 1 | Screen tunnel into a wall of our real demos | The Rotunda, Aperture | L |
| 2 | Pull one demo off the wall: featured theatre + index rail | The Rotunda, Naïade, Cortex | M |
| 3 | Tech-print look: one electric light on black, wide caps, mono spec tables | Kael-9, Selene, Molt, Noctis | S |
| 4 | Live instrument HUD with honest numbers | Selene, Valente, Halide, Platen, Diurne | S |
| 5 | One hero, many worlds: re-skin through our real demos | Swayline, Churn, Diurne | M |
| 6 | Price builder with a running ticket | Churn, Heel & Crown, Citrine | S-M |
| 7 | Full-bleed to framed window and back | Midnight Sun, Katana | S-M |
| 8 | Push through a real photo's opening | Threshold, Mirage, Rann Mahal | M |
| 9 | Studio story: manifesto sheet over the hero + numbered process | Cold Club, Ora, Oddball | S |
| 10 | Isolate one element, then hand it to the next section | Firnlight, Knoll, Tarn | M |
| 11 | Hairline callouts on a real screenshot | Katana, Visor, Heliotrope | S |
| 12 | Depth sandwich: giant word behind a real subject | Diurne, Churn, Nordlys, Plinth | M |
| 13 | AI-style "find your site" assistant (honest, no model) | Nightjar, Mobula, Synapse | M |
| 14 | Gallery motion for all 21 demos | Nordlys, Selene, Tinta House | S-M |
| 15 | Living footer: one-line brief + spec card + full wordmark | Ephyra, Churn, Naïade, Cold Club | S |

Shared engine for all of them: the playbook's section 5.0 (one rAF loop, measure once, `p = clamp((scrollY - top) /
(height - vh))`, transform/opacity only, `will-change` only while moving, `data-stop` on the opening stage so the first
scroll glides to a stop when the headline is in, reduced motion = final states with no pinning).

### 1. Screen tunnel into a wall of our real demos
- **Seen in:** The Rotunda (3D site, 23.4 s; the most relevant template in the library for a web studio), Aperture (a wall of
  thousands of glowing screens wrapped round the viewer, letter-spaced "I M M E R S I O N", a vertical "SCREEN FACTS"
  list), Synapse ("A library that keeps growing": cards floating in depth).
- **On screen (Rotunda):** 0-2 s, you fall down a shaft lined with concentric rings of website screenshots (about 16 per
  ring); the rings roll as you scroll and a warm amber disc of light waits at the far end. Bottom-left: a serif line
  "Lift one off the wall." with a 3-line how-to, then "NOW SHOWING / Solano" over a hairline. Around 4 s you land inside
  a curved wall of screens (6-7 rows), a lone figure on an amber floor for scale. Top-right mono readout
  "FPS 60 | DEPTH 28.1 M | 180 SCREENS" (the depth counts while you fall). Their notes say the recordings on the screens
  speed up as you scroll.
- **Why it feels premium/futuristic:** the product IS the picture. Scale (a wall of screens) reads as proof and
  abundance, the fall gives the opening speed and a destination, and the readout makes it feel like a machine. It is the
  literal answer to "our demos out-perform the main site, flip that": the demos become the main site's hero.
- **Our rebuild (vanilla, desktop):**
  - Images: fresh Playwright shots of our 21 real demos (home + 1-2 inner pages each, 40-48 tiles), WebP q82 at
    800-960 px for tiles. Never include client copies, only our demos.
  - DOM: `section.stage[data-stop]` about 260vh with a sticky 100vh child `.tun{perspective:900px}` holding
    `.cam{transform-style:preserve-3d}` and 4-5 rings of 10-12 `<img>` tiles. Each tile is centred with margins and
    gets (rightmost transform applies first) `translateZ(-k*700px) rotateZ(i*30deg) translateY(-46vh) rotateX(90deg)`,
    which lines the inside of a cylinder along the view axis.
  - Scroll map: p 0 to 0.45, `.cam` gets `translateZ(p/.45 * 3500px) rotateZ(p * 35deg)`; a ring that passes the
    camera goes to opacity 0 (per ring, not per tile); the end light is a CSS radial-gradient disc scaling 1 to 8.
    p 0.45 to 0.6, the tunnel fades out while the wall layer comes in from `scale(1.12)` to 1. `data-stop` at 0.6.
  - The wall: 5 rows x 9 columns on a concave cylinder (`rotateY(c*8deg) translateZ(-1400px)` per column inside a
    wrapper pushed toward the viewer). If the curve reads as "3D", use a flat grid tilted `rotateX(6deg)`.
  - No figure (generated people are out) and no CSS blur for motion blur: speed comes from scale and rotation.
  - The H1 is on screen at full strength from the first frame, in a caption block bottom-left over a dark gradient
    (for example "21 websites. Zero templates."), so nothing waits for the scroll. Readout with real values only
    (technique 4): "SCREENS 48 · FPS 60" measured.
- **Phone:** no tunnel, no pin. The H1, one large framed real demo (still or a short muted loop), and a single row of
  6 small tiles drifting in a CSS marquee (transform keyframes, paused off screen). The "wall" becomes a 2-column grid.
- **Cost / risk:** L. GPU memory and image decoding on weak laptops (keep 48 tiles or fewer, `decoding="async"`, load
  the first two rings first, remove the tunnel's DOM after landing); Safari 3D CSS needs testing; tiles must carry no
  browser chrome or the page starts to look like the scrapped /update.

### 2. Pull one demo off the wall: featured theatre with an index rail
- **Seen in:** The Rotunda (the chosen screen comes forward, grows and glows with a rim in its own colour while the rest dim:
  red for Grana, white-green Aerflora, violet Éclose, orange Arête, violet-teal Aerie, cyan The Long Light, pink
  Fabrica, blue Apogee; about 2 s each in the preview; caption block bottom-left: red counter "06 —— 24", a big
  high-contrast serif name, one-line description, an italic quote, "Step inside →" and "View on Scrolltide ↗"),
  Naïade (a right-edge tick rail labelled per piece: UNDERTOW DROPS 01, DEEP END PENDANT 02, NIGHT SWIM RING 03),
  Rann Mahal (roman numeral rail I-V), Solis and Abyssal (right-side chapter index), Cortex (a case-study block:
  PROJECT FACTS Scope / Focus / Timeline / Year, plus WHAT CHANGED).
- **Why:** it turns a gallery into a show. Every demo gets its own moment and colour; the counter and index make 21 sites
  feel curated, navigable and real.
- **Our rebuild:** a pinned stage right after the landing (desktop only), one segment of about 70vh per featured demo
  (the top 3-6, for example the top per package). Per segment: 0 to 0.2 the tile lifts (FLIP: measure its wall rect
  once when the stage starts, animate a sharp 2D overlay copy with `translate()/scale()` to the stage rect; the overlay
  uses a 1920-2400 px shot); the rest of the wall dims through ONE overlay layer (opacity 0 to .6); the rim is a 1.5px
  border in that demo's accent plus a pre-rendered glow PNG behind it (opacity only; never animated box-shadow or blur).
  0.2 to 0.8 hold, with a 4-6 s muted loop of that demo (only the active one loads, poster first). 0.8 to 1 it returns
  while the next lifts. The caption block swaps instantly at the segment boundary (no text fade or slide): counter
  "03 / 21", the name in that demo's own display font, its real one-liner, a chip "Professional · 3 pages · $568",
  "Open live demo" and "All 21". Right rail: the 21 names in IBM Plex Mono 12px, the active one marked by a bar and
  colour (other names stay full strength, never dimmed). Clicking a name scrolls to its segment. A Cortex-style facts
  row for the first demo (Joule: package, pages, built with, what it does) uses only real facts.
- **Phone:** no pin. A horizontal scroll-snap row of large cards (full width, 16:10 shot from a 1600 px source, a 2px
  accent line on top, counter, name, one line, chip, 48px button) with a "03 / 21 · swipe" label.
- **Cost / risk:** M. Text rules (captions swap, never fade), sharpness of the lifted shot (2x), video weight.

### 3. Tech-print look: one electric light on black, wide caps, mono spec tables
- **Seen in:** Kael-9 (a saturated cobalt studio portrait with a glowing blue LED ring; wide techno caps "KAEL-9 // SPATIAL
  ENGINEER" with a thin "//" accent; a mono spec list top-right: Stack WebGL · React · Rust / Render 120 fps · Foveated /
  Latency < 11 ms motion-to-photon; a project card bottom-left "01 // PROJECT RINGFALL ... VIEW PROJECT"; a chip row
  "XR/UX · VI · FULL-STACK · SPATIAL-READY"; almost nothing moves and it still reads as future tech instantly), Selene
  (wide extended caps "EARTHRISE" + mono coordinates), Molt (dark navy with a faint blueprint grid, corner spec boxes,
  mono microtype), Noctis (graded light ribbons behind a Didone headline with an italic accent, a mono chip "PRIVATE BETA
  · AUTUMN 2026"), Halide ("Rendered, not decorated" + a stats row 7.4 FRAME BUDGET MS / 1.1 COLD START SECS / 60 FPS).
- **Why:** the quickest, cheapest route to "futuristic IT/tech company". The feeling comes from type, light and
  precision, not from objects, so it costs nothing on phones.
- **Our rebuild:** near-black ground, white, ONE electric accent (and each demo's own colours where a demo appears). Fonts
  from Google: a wide display face for short lines and labels (Michroma, Syncopate, Unbounded or Archivo at a wide
  width), Inter Tight for body, IBM Plex Mono 12px for labels; letter-spacing never below 0 (wide faces need none). A
  spec-table component (mono label left, value right, 1px hairlines at 14% white). A static 1px blueprint grid (CSS
  `repeating-linear-gradient`, about 6% opacity) only behind spec areas, plus corner crosshair marks. Real photography
  graded toward the accent at build time with Pillow (no CSS filters at runtime): real long-exposure light-trail photos
  instead of Noctis's shader ribbons, a dark data-centre aisle, a fibre-optic macro, NASA night-Earth photos (public
  domain), always at the sharpness rules (hero 2x up to 2400 px, WebP 80-86, phone sources via srcset).
- **Phone:** the same look, fewer labels, spec tables in one column, the grid static.
- **Cost / risk:** S. Overdone sci-fi turns into cliché: one accent, few labels, real content. Wide caps get long:
  keep display lines to about 14 characters and never squeeze them with negative tracking.

### 4. A live instrument HUD with honest numbers
- **Seen in:** Selene ("T+ 00:12:29 MISSION CLOCK" top-left, "EARTH ELEV 6.8° ABOVE HORIZON" top-right counting up to
  16.0° with the scroll, "MARE TRANQUILLITATIS · 0.67°N 23.47°E" bottom-left, "SCROLL ↓"), Valente ("LISBON 38.72°N 9.14°W ·
  19:42:41" live clock, "● BOOKING FROM FEB 2027"), Nordlys (status pills "SENJA, NORWAY · 69.3°N 17.4°E" and "● KP 6 ·
  AURORA LIKELY TONIGHT · -18°C"), Halide (a debug block: fps 60, intro 1.000, ready true, reduced false, progress
  0.258...), Platen ("● THE MACHINE IS LIVE · TYPE ANYWHERE" and a status strip "SHEET 001 / LN 03 / COL 01 / 2 WORDS"),
  Threshold (a progress pill "Approaching Doorway 3% | 0% 50% 100% | reset", then "Passing Through Portal 68%", then
  "Nature Sanctuary 100%"), Knoll ("Scroll to scrub sequence · Frame 84/240"), Ora ("00:08.94 · 215 / 240"), Rotunda
  ("FPS 60 | DEPTH 28.1 M | 180 SCREENS"), Diurne ("NOW 01:07 · BRÛLÉE").
- **Why:** precision and "the machine is live". Every corner says engineered, for almost no cost.
- **Our rebuild, real data only (never invented metrics):** the visitor's local time (`Intl.DateTimeFormat`, one element,
  updated on the minute); the section counter "02 / 07 · PACKAGES" and scroll %; "21 SITES · 0 TEMPLATES"; this page's
  real measured facts, shown once after load: transfer size (`performance.getEntriesByType('navigation')` + resource
  entries, "THIS PAGE 1.4 MB") and time to ready ("READY IN 0.9 S", measured in that visitor's browser), fps from the
  rAF loop on desktop (2 updates a second), "MOTION FULL / REDUCED" from `matchMedia`. A Kael-9 style spec table of the
  real offer: FROM $284 · PAID ONCE / REFINEMENT 3 ROUNDS / GUARANTEE MONEY-BACK / PAGES 1-7 / CARE PLAN $48 A MONTH.
  Diurne's idea, honest version: grade the hero light by the visitor's real hour (3 pre-graded image variants, chosen
  once on load, never animated per frame).
- **Phone:** two readouts at most (section counter, local time), IBM Plex Mono 12px, contrast 4.5:1 or better, no fps meter.
- **Cost / risk:** S. Honest numbers can look bad on a slow connection (show the static build-time page weight instead
  of load time if needed). Tiny low-contrast labels are a Scrolltide weakness: keep 11-12px minimum.

### 5. One hero, many worlds: re-skin the hero through our real demos
- **Seen in:** Swayline (35.9 s, about 5 s per business: pill tabs Architects / Tea house / Lighting / Boxing club /
  Sleep app / Fashion / Podcast studio / Hotel; each tab re-skins the whole hero with its own fonts, a 2-colour pair, a
  one-line offer ("Running on fumes?", "Lights on.", "HIT IT.", "Made to measure."), a mono spec line ("HAND-SPUN SHADES ·
  WARM 2700K · MADE IN PORTO") and its own CTA; the change is a diagonal line (a pendulum string) wiping the old world
  into the new; a "Customise" pill), Churn (every flavour a full colour world, drip pour between them), Diurne (the
  scene re-grades per hour), Apricity and Coldfront (two-colour poster pairs that swap).
- **Why:** it proves range in one screen, which is exactly what a buyer wonders ("can they do MY kind of business?"),
  and it brings the look of our best demos into the main site.
- **Our rebuild:** 6-8 worlds taken from our real demos (for example Joule energy drink, GRAIN streetwear, Aurel
  headphones, Ostra seafood, Meridian watchmaker, Ledgerline fintech, Casa Lumen hotel, Sentinel cybersecurity). A
  world = 2 colours + the display font from that demo's CSS + a real line from it + a real 2x crop of its hero + the
  package/price chip. Tabs are real buttons (44px+) named by industry. The switch is the playbook's transform-only
  counter-translate wipe (#13) inside a `rotate(12deg)` wrapper, with a 1px light line riding the edge (a thin element
  in the accent colour plus a static glow image). 450-550 ms, triggered by a tab or by autoplay every 5 s while the
  hero is visible (paused on hover, focus or off screen). Never scroll-scrubbed, so text never sits half-wiped.
  Load the extra display fonts on idle (subset woff2 files).
- **Phone:** the tab row scrolls sideways inside its own container (never the page), 4 worlds at most, the wipe runs
  vertically (counter-translateY); reduced motion swaps instantly.
- **Cost / risk:** M. Extra font weight; the wipe must stay fast (text rule); crops must be 2x.

### 6. Price builder with a running ticket
- **Seen in:** Churn (the BUILD YOURS card above: segmented pills with price deltas, a live note, checkboxes, stepper,
  the total inside the ADD TO BAG button), Heel & Crown (a kitchen ticket "No 0417" adds a line per layer, TOTAL $0.00 to
  $16.50, a DONE stamp and barcode; the ORDER pill in the corner mirrors the total), Citrine (a working converter right in
  the hero: YOU SEND 1,250.00 USD / THEY RECEIVE 981.25 GBP, "Rate locked"), Sterna (a boarding pass with an upsell chip
  "Want a door that closes? Private Suites →"), Diurne ("ADD TO ORDER" becomes "ADDED - ONE MORE?", ORDER 0 to 1).
- **Why:** real numbers plus a tactile control build trust; the offer becomes something you hold.
- **Our rebuild, the real offer only:** a pages stepper 1-7 and the package follows it (1 page = Starter $284, 2-3 pages
  = Professional $568, 4-7 pages = Premium $994); an optional "Care Plan +$48 a month" toggle; the real inclusions
  (three rounds of refinement, money-back guarantee, paid once); a mono ticket header with the visitor's date. The total
  changes instantly (no odometer roll: rolling digits are clipped mid-roll, which breaks "letters never cut off"); show
  the change with a non-text accent (a bar or dot pulse). The CTA ("Start with Professional · $568") opens the existing
  Get started popup / order form with that package picked; the Care Plan link keeps going straight to its Whop checkout
  like today. Take labels and prices from the same TIERS markup make-home.py already cuts, so each price exists once.
- **Phone:** a full-width card, 48px segmented controls, the total inside the CTA (Churn style).
- **Cost / risk:** S-M. Prices or wording drifting from the popup (single source). The live site labels Professional
  "Most popular": keep that label only if Ryder confirms it is true.

### 7. Full-bleed to framed window and back
- **Seen in:** Midnight Sun (16.5 s: a fjord drone film full-bleed with heavy condensed caps; at "THE NIGHT SHIFT" the film
  shrinks into a framed window on black, about 45% of the width, copy beside it and "SIX OF US / FOUR KAYAKS / ZERO
  SUNSETS" below; then it grows back to full-bleed for the next chapter), Katana (a small framed clip window beside the
  subject expands to fill the screen with the next shot), The Rotunda (a wall screen becomes the stage).
- **Why:** film editing without a cut; the picture becomes precious, a viewport or monitor, which suits a tech studio.
- **Our rebuild:** in a pinned stage (desktop, 150-200vh) the media wrapper (overflow hidden, full-bleed, holding a real
  demo loop or a 2x photo) animates `translate(x,y) scale(s)` from 1 to about 0.5 and back; uniform scale only, so the
  picture never distorts. A 1px hairline frame and four mono corner labels ("REC", "DEMO 04 / 21", the demo's name,
  "1440 x 900") sit in an overlay driven by the same numbers. The copy is on screen at full strength the whole time: it
  starts over the full-bleed picture on a dark scrim and simply ends up on black once the picture has shrunk away.
  Do not draw browser chrome (tabs, URL bar, dots): that was the scrapped /update.
- **Phone:** no pin. Only the "window" state: a framed card with corner labels and the copy below, a 1.04 to 1 scale when
  it enters (transform only).
- **Cost / risk:** S-M. The /update echo (no chrome, no cream + navy); one video loop at a time.

### 8. Push through a real photo's opening
- **Seen in:** Threshold (10.1 s: a lit doorway standing in a dark meadow; scroll drives the playhead and you walk through
  into bright daylight; the copy "Step Inside the World of Synthetic Minds" only appears on the other side; the status
  pill counts the percentage; then it reverses), Mirage (a golden frame in sunset clouds, push through into "COMMAND YOUR
  WEALTH"), Rann Mahal (aerial, gate, courtyard, arches; chapters alternate left and right so the architecture is never
  covered; roman numeral rail), Umbral (down a slot canyon), Nordlys (the reverse: pull back out of an ice-cave mouth that
  frames the aurora).
- **Why:** a threshold is a story ("enter") with a destination, and the move has no cuts, so it feels cinematic.
- **Our rebuild with 2-3 real photos (no film needed):** A = the outside, a real photo with a bright opening near the
  centre and at least 2400 px wide (a dark data-centre aisle with light at its end, a glass corridor, or a real laptop or
  phone in a dark room whose screen we replace with a real screenshot of our demo); B = the inside (the demo wall of
  technique 1, or the same demo full-bleed so you land pixel-aligned: "you step into the website"). Scroll: A
  `scale(1 → 5)` with its transform-origin on the opening (an image-space point mapped through the object-fit math,
  playbook #34); B underneath goes `scale(1.25 → 1)`; once the opening covers the screen, A's opacity goes to 0 (an image
  crossfade, never text). Chain a tighter second photo for the last half, Rann Mahal style, so nothing pixelates. The
  headline sits on B, solid when you arrive; `data-stop` there.
- **Phone:** 100-120vh with A going 1 to 2.5 and swapping to B, or skip straight to B.
- **Cost / risk:** M. Needs the right photo (opening near the centre, high resolution, free licence). A huge image scaled
  every frame: `will-change` only during the stage, 1200-1600 px source on phones.

### 9. The studio story: a manifesto sheet over the pinned hero, then a numbered process
- **Seen in:** Cold Club (23.5 s; the clearest studio structure in the library: hero, then three offset glass promise
  cards 01/02/03 ("Launch-ready in weeks", "Automations on autopilot"), then a dark rounded sheet with a small handle bar
  slides up over the hero: the manifesto, a big light grotesk paragraph with key phrases bold white and underlined ("We
  run cold.", "We handle the heat."); a services marquee strip; stacked service cards and a card with a giant numeral
  04 and a segmented progress bar; "Three steps. Zero sweat." with a vertical thermometer counting 212° BOILING OVER down
  to 9° STONE COLD beside step cards 01/03 "Drop it on us / We handle the heat / You stay cold"; finale "THE DOOR IS OPEN:
  Tell us what is overheating. Someone from the crew reads every message." with email + textarea + "Send it over", a
  giant STAY COLD and a rotating circular badge), Ora (a cream panel with a curved edge sweeping over the product),
  Valmora (a curved black section edge), Oddball ("THE PLAYBOOK" with Q1-Q4 tabs), Cortex (process 01 Audit, 02
  Structure, 03 System, 04 Build).
- **Why:** a complete agency argument (promise, belief, what, how, talk to us) with one idea carried all the way.
- **Our rebuild, mostly CSS:** the hero is sticky (`top:0; height:100svh`) and the next section scrolls over it with a
  higher z-index, a rounded top (28px) and a small handle bar: the sheet slides over with zero JS. Key phrases are bold
  and underlined statically (no light-up). Our real lines ("Every site starts from a blank page. Then we build it,
  block by block."). Three promise cards with real facts (No templates / Paid once, from $284 / Three rounds of
  refinement or your money back). Process: Brief, Design, Build, Refine (3 rounds), Launch as sticky stacked cards
  (playbook #38), with ONE big number per step that changes instantly and a segmented progress bar (bars use `scaleX`).
  A marquee band of what we build (solid letters, never outlined), paused off screen.
- **Phone:** the same structure works natively (sticky + overlap); the gauge turns into a horizontal bar.
- **Cost / risk:** S. Every step claim must match how we really work (no timelines unless true).

### 10. Isolate one element, then hand it to the next section
- **Seen in:** Firnlight (16.2 s: a full-bleed snowy portrait; on scroll everything except the goggles dissolves to black;
  the goggles turn and come toward you; a macro of the strap with mono spec rows (VLT / CONTRAST GAIN / ANTI-FOG) and a
  short gradient accent line; then the buy panel: "See the run / before you ride it." with a gradient second line, $290
  and a gradient pill), Knoll (10.2 s: a payment card on a flowering hill rises, flies at the camera, turns and DOCKS into
  the spec section below, with "Scroll to scrub sequence · Frame 23/240"), Tarn (a real-looking dashboard rises from
  between boulders), Rhea (one pendant handed through every section).
- **Why:** one element guides the eye across sections (continuity, like a film), and isolating it spotlights the craft.
- **Our rebuild:** two layers of the same real 2x demo screenshot: the whole page, and a pre-cut crop of one component
  exactly on top (Joule's flavour carousel, Ledgerline's 90-day forecast, GRAIN's split word, Ostra's tide menu). A black
  layer between them goes from opacity 0 to .9 so everything but the component dims; then the crop flies (FLIP from its
  rect to a slot in the next section, rects measured once) and docks beside copy about that real feature, with mono
  spec rows of real facts (package, pages, what you can do with it).
- **Phone:** no flight. The crop as its own card, with a small full-page thumbnail and the spec rows.
- **Cost / risk:** M. Crop sharpness (2x) and alignment at every width (compute from image-space boxes).

### 11. Hairline callouts on a real screenshot
- **Seen in:** Katana (on a held frame, hairlines run from points on the armour to spec blocks: "KABUTO / HELMET", "SHELL
  62-plate riveted iron", "CREST Kuwagata horns", with "SPECIFICATION 02 / 04"; the points stay on the armour at any
  crop), Visor (a hotspot on the headset opens a glass callout with a leader line and a spec list), Heliotrope (mono data
  points on leader lines: 0.4 s FORECAST REFRESH, 1,204 ARRAYS LISTENING, 18.80 GW SUNLIGHT ROUTED TODAY, and a caption
  "Fig. 1 - Alexander as Helios"), AeroForce and Valmora (numbers orbiting the subject).
- **Why:** annotation reads as engineering, and it explains why a hand-built site is worth paying for.
- **Our rebuild:** a 2x shot of one real demo; points stored in image space (0-1) and mapped once per resize; each line is
  a 1px div going `scaleX(0 → 1)` from its point (transform only), each dot `scale(0 → 1)`; the labels (IBM Plex Mono
  12px) are always visible at full strength, only lines and dots move. Labels name real features ("Opening plays on the
  first scroll", "Cart remembers your picks", "Its own phone layout").
- **Phone:** numbered dots on the picture and a numbered list under it, no lines.
- **Cost / risk:** S.

### 12. Depth sandwich: a giant word behind a real subject
- **Seen in:** Diurne (the dish word in the hour's colour, partly hidden by the table rim), Churn (the tinted flavour word
  behind the glass), Nordlys (thin serif NORDLYS behind the mountain), Plinth (FALL UPWARD behind the statue), Étoffe,
  Saanjh, Macaw, Marea. Still the most repeated move in their top tier.
- **Why:** one picture becomes three planes and the type becomes architecture.
- **Our rebuild:** background photo, then the word, then a cut-out of the subject from the SAME photo (WebP with alpha,
  pixel-aligned). Real subjects that fit us: a real hand holding a real phone that shows one of our demos (screen
  replaced with our real screenshot) in front of the word, a real person at a laptop, a real rack or chip macro. Our own
  GRAIN demo (word split around the model) already proves the move. Motion: word `scale(1.06 → 1)`, cut-out
  `translateY(3vh → 0)` at a different rate. The word stays readable (the subject covers a quarter of it at most), solid
  fill, never cropped by the page edge, letter-spacing 0 or more.
- **Phone:** the same layers, static; the word fitted to the width once on load.
- **Cost / risk:** M. A clean cut-out is everything; a stock "person in a VR headset" looks generic (Kael-9/Visor did
  that), so prefer our real product in a real hand.

### 13. An AI-style "find your site" assistant (honest, no model)
- **Seen in:** Nightjar (14.2 s: a rounded app card; the question "Can I see Saturn from Lisbon tonight?"; "Thinking 2.3s"
  with step lines (Checking tonight's sky over Lisbon / Searching the web for "Lisbon cloud cover tonight hourly" /
  Working out when Saturn sits highest / Comparing dark spots within an hour of the city); "Thought for 10.4s"; then an
  answer paragraph and a real data table Time / Saturn / Cloud / Verdict), Mobula (greeting "Good evening, Ines", a
  prompt box "Ask mobula anything...", chips /skim a thread, /sketch a plan, /sift my notes, /sharpen a draft, an Auto
  selector, "Logbook ⌘K", and an honest footer "Preview · prompts stay in this tab and never reach a model"), Shoal (a
  prompt "what's surfacing today?" with shallow / deep chips), Synapse (a "Live session" card: "Summarise the thread",
  "Context assembled in 42 ms").
- **Why:** AI interfaces are today's visual language of a tech company, and this one is genuinely useful.
- **Our rebuild, deterministic and honest:** a prompt card "What's your business?" with chips (Coffee shop, Restaurant,
  Gym, Law firm, Real estate, Hotel, Online shop, Startup...). Submitting runs a local matcher (keywords to our 21 demos'
  industries, pages wanted to a package). The steps appear as whole lines, instantly, each with a tick icon (no typing,
  streaming or blur): "Matched 'coffee' against 21 demo sites", "Closest demo: Ember Roast", "Size: 2-3 pages, so
  Professional". Then a table: closest demo, package, price, what's included, next step, with "Open Ember Roast" and
  "Start with Professional · $568". A measured timing label ("Matched in 3 ms") and a footer line "Runs in your browser.
  No AI model. Nothing is sent."
- **Phone:** full-width card, chips wrap at 44px, the table becomes stacked rows.
- **Cost / risk:** M (the matching table and copy). It must never pretend to be an AI or invent an answer.

### 14. Gallery motion for all 21 demos
- **Seen in:** Nordlys ("Everything faces north." with two columns of rounded image cards sliding past each other at
  different speeds, each with a mono chip, a serif title and one line), Selene (a horizontal reel of tall cards on
  vertical scroll: T-0 LAUNCH / DAY 3 LUNAR ORBIT / DAY 4 BASE TRANQUILLITY / FIRST STEPS, numbered captions), Synapse
  (cards scattered in depth), Tinta House (an endless draggable collage, "DRAG · SCROLL · WANDER").
- **Why:** abundance and motion for almost no cost, and it invites browsing.
- **Our rebuild:** "All 21, by package": on desktop two or three columns of real demo cards (960 px shots, package chip and
  price) moving at 0.9x / 1.1x (translateY from the section's progress, measured once), or a pinned horizontal reel
  (`translateX(-p * (trackW - vw))`). Starter / Professional / Premium tabs filter instantly. No blurred depth field
  (pre-blurred copies are extra weight).
- **Phone:** native horizontal scroll-snap rows per package ("7 · swipe"), or a 2-column grid; no parallax.
- **Cost / risk:** S-M.

### 15. A living footer: a one-line brief, a spec card and the whole wordmark
- **Seen in:** Ephyra ("Tell us what to grow." one huge single-line input with the placeholder "a portfolio that glows in
  the dark." and a round Release button that opens the mail app pre-written, next to a SPECIMEN card: habitat, depth,
  studio time (live), contact, sightings), Churn ("NEXT POUR." + email + COUNT ME IN, the "07 / ??? · THE GLASS IS EMPTY.
  FOR NOW." card, VISIT / HOURS / FOLLOW, a giant wordmark), Naïade ("Book a private viewing" + a giant Didone wordmark),
  Cold Club (contact card + STAY COLD + rotating badge), Valente ("● BOOKING FROM FEB 2027"), Oddball (a "PLAYER CONTRACT"
  card with a signature line and "TAKE THE SHOT").
- **Why:** the page ends on an action with personality, and the wordmark signs it.
- **Our rebuild:** "What should we build?" as one big input (48px+) with a round arrow button that opens the existing
  order form with the text pre-filled (or a mailto with subject and body); beside it a mono project card with real
  fields only (reply by email, paid once, from $284, the visitor's local time live); a "22 / ??? · Your site, next."
  card (we have 21 demos); then the shared footer cut from the live home, and ZIMAN SITES set to fit the full width
  once (solid, never cropped).
- **Phone:** the input full width, the card under it, the wordmark fitted to the width.
- **Cost / risk:** S.

### How the 15 fit together (a suggestion, not a spec)
- **Desktop:** HUD (4) and the tech-print look (3) everywhere. Opening: the screen tunnel lands on the demo wall with the
  H1 in (1, `data-stop`). Then the featured theatre (2) with callouts (11) and one isolation hand-off (10) on the first
  demo. Then "One studio, every kind of business" (5). Then the manifesto sheet and process (9), with one demo film
  using full-bleed to window (7). Then the price builder (6) next to the real review. Then the assistant (13), all 21
  (14), the living footer (15). The push-through (8) and the depth sandwich (12) are optional second scenes (for
  example between the manifesto and the worlds) if a strong real photo turns up.
- **Phone:** H1 + one framed demo + the drifting tile row, a swipe row of featured demos, the worlds tabs, the sheet and
  process (native), the price builder, the review, the assistant, swipe rows of all 21, the footer. No pinned scenes.

---

## (c) Five things to avoid (what makes the old tier generic)

1. **The one-clip hero formula.** About 70 templates (Aurora, Comet, Moon, Harbor, Kage, Eclipse, RedNova, Cypress,
   Tundra, Monoio, Aethera, Malachite...) are the same page: a looping AI video, a glass pill nav, a centred two-line
   headline with one italic or colour-shifted word, two pill buttons, and nothing happens on scroll ("only the clip
   moves"). The image is wallpaper: it says nothing about the business. Ours must say "we build websites" in the very
   first frame, with our real work.
2. **Fake proof.** Avatar stacks with counts (Fluxora "650+ Happy Clients", Synapse "Trusted by 4,000+ product teams",
   Kage "Joined by 1,000+ operators", Auralis "30+ Specialists"), logo strips (logoipsum in Comet; stripe, slack,
   airbnb, shopify, docker, Notion in Cinnabar; asana, Framer, coinbase, slack in Beacon) and glass stat cards (150+ /
   98%, 12ms / 99.98%, 4ms / 56k / 92%, 99.99% / <2 ms / 256-bit, Nymera's 30+ / 120+ / $250K+). Our truth is
   stronger because it is checkable: 21 real demo sites, real prices, the guarantee, and the one verified Whop review
   (5.0, Sports Culture). Show exactly that, nothing inflated.
3. **AI wallpaper imagery unrelated to the product.** Glowing-visor faces (Fluxora), jellyfish (Nymera), a mechanical owl
   (Sentinel), an astronaut in smoke (Spacesis), a golden portal in clouds (Mirage), neon samurai (Katana), binary-code
   walls (Portal), particle objects (Halide, Astera, Hourglass). Uncanny, interchangeable, and Ryder banned generated
   objects anyway. Our images: our own demos plus real, sharp photography.
4. **Generic copy and one-trick type.** "Future-Proof Your Workflow", "Intelligence that flows. Not stuck in processing.",
   "Technology Crafted for All Not Machines", "Digital that moves deeper", "Building tomorrow's tokens. Backed by
   strategy. Driven by expertise.", "We Build AI Systems That Save Time And Scale". The only typographic idea is one
   italic word. Ours: short, specific lines built from real facts (blank page, by hand, paid once, three rounds,
   money back).
5. **A heavy, mouse-only, desktop-only page with no story.** Cursor-chased heads and fish (Heliotrope "FOLLOWING YOU",
   Whisker Ops, Murk, Bide), custom cursors (Diurne's "< CLOSE >" ring), a 16:9 frame locked to the viewport
   (Sentinel), 240-frame sequences behind a preloader (Ora, Knoll, Rann Mahal), frosted glass cards over moving video,
   and the stock pricing trio with "MOST POPULAR" plus a Monthly/Yearly toggle as the only interaction (Cinnabar,
   Beacon). Their own catalogue admits Keelway is "the one page in this set that genuinely reflows on a phone".

Also banned by our rules even where their best templates do it: blurred-in or typed headlines (Selene's EARTHRISE,
Lacuna, Midnight Sun's rune re-typing, Diurne's split-flap scramble, Nightjar's streamed answer, Mobula and Noemi Keys'
blur swaps), word-by-word light-up paragraphs (Tarn, Ondine, Churn, Plinth), outlined or ghost words (Churn's ticker,
Molt, Vivant, Éclose, Parrot's ghost wordmark), and letters cropped by the page edge (Grey Wolf's SARAJEVO, Sanctum).

---

## Notes for the build
- **Possible rule conflict to settle first:** MEMORY.md v556 says Ryder wants the site's custom cursor ON by default,
  while the /update2 house rules say no cursor changes. Everything above follows the /update2 rule; whoever builds the
  page should check which one Ryder wants for the new home.
- **Do not drift back to /update:** that scrapped design framed real demo screenshots in a browser window with a search
  bar, in cream + navy. Techniques 1, 2 and 7 also show demo screenshots, so keep them chrome-free (no tabs, URL bars or
  window dots) and keep the palette dark and electric.
- **Images:** the existing portfolio shots (assets/shots/<slug>.jpg, 1200x750 JPG + 960/480) are fine for small tiles but
  too small for a lifted screen or a full-width phone card. Reshoot our demos at 1440x900 DPR 2 (2880x1800 masters) and
  export 2400 / 1600 / 960 / 640 px WebP at q80-86, with srcset for phones (a full-width phone card needs about 1600 px).
- **Real facts we can show:** Starter $284 (1 page), Professional $568 (2-3 pages), Premium $994 (4-7 pages), paid once;
  three rounds of refinement; money-back guarantee; Care Plan $48 a month (one change request a month, cancel anytime);
  21 demo sites, 7 per package, with their real names and industries; the one verified Whop review (5.0, "Very
  Impressive work. Awesome turnaround time!", Moshe, Sports Culture); the free 1-page preview offer as the live site words
  it. Anything else (timelines, counts, speeds) only if measured live or confirmed by Ryder.
