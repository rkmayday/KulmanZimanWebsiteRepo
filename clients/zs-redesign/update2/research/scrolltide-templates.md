# Scrolltide templates, re-studied for the new home (/update2)

Dec 10, 2026. This is research only, with no code. Read it next to `clients/newsamples/SCROLLTIDE-PLAYBOOK.md`, the Dec 9
morning study of all 182 templates and the rest of the library. The house rules for /update2 come first, ahead of
anything here:

- no fake proof
- text always at full strength: no fade, light-up, blur-in, typing or per-word reveals, no outlined letters, no
  negative letter-spacing
- no cursor changes and nothing that follows the mouse
- no generated 2D or 3D objects
- razor-sharp real images
- a calm, separate phone version
- reduced motion respected
- no em dashes in visible copy

We have NO Scrolltide license. Everything below describes what their preview videos show, so that we can rebuild the
ideas in our own vanilla JS/CSS. Never copy their prompts, code or assets.

**How this pass was done**

- Fetched scrolltide.co/templates, /components, /sections, /ui, /shaders and their home page again (Dec 10, 00:01 UTC).
  The deployment is the same as at the Dec 9 evening fetch and the pages are byte-identical.
- Every template's preview video is on their R2 bucket. I cut 8 to 12 frames from each video with ffmpeg into contact
  sheets and looked at every sheet.
- **110 different templates** have been re-watched frame by frame since the evening of Dec 9. The **67 in bold** in the
  list below were watched again in this pass.
- The other templates were covered in the Dec 9 morning study, which looked at all 182 that existed then.
- Quotes below are on-screen text read from the frames or from Scrolltide's own template descriptions. Where a label
  could not be read with certainty, it is described instead of quoted.
- Working files are temporary and sit in `/tmp/claude-0/s/041127703743/scratchpad/st-new/`: videos in `vids*/` and
  `new/`, contact sheets in `rw/<slug>/sheet.jpg` and `frames/`, working notes in `notes-viewed.txt`.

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

- Their own home page gives the same numbers: "184 templates, 140 components, 31 sections, 23 UI, 177 shaders".
- No template was removed.
- The two new ones sit near the top of their default order, at positions 4 and 5 after Koma, Étoffe and Vinterlys.
  Both are flagship-level builds (3D scenes, configurators, colour worlds).
- Their sitemap is stale and lists only 25 old template URLs. The listing page is the source of truth.

**Every template in the library now**, in their order. H = Hero Section, L = Landing Page, 3D = 3D Website. **Bold** =
watched again frame by frame in this pass.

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

### New 1: CHURN (Landing Page, a thick-shake parlour; preview 17.4 s)

Their tags: drink, food, ecommerce, 3d, threejs, webgl, carousel, colorful, bold-type, configurator, lenis, react,
vite. Their description: "every flavour is a colour world: a 3D glass with a springy straw pours into the next flavour
with drips, a customiser changes how stiff the shake stands, then a filterable menu, a word-fill manifesto and a
melting wordmark footer".

**The hero**
- There is one full colour world per flavour, six in all: crimson Cherry Velvet, green Pistachio Silk, yellow Banoffee
  Hour, sky-blue Cotton Cloud, violet Ube Moon and near-black Blackout Malt.
- A 3D shake glass with a splash crown and flying ingredients sits in the centre. A huge flavour word (CLOUD, UBE,
  BLACK...) sits BEHIND the glass, in a darker tint of the ground colour.
- Left column, from the top:
  - a mono eyebrow, "05 -- PURPLE YAM & COCONUT THICKSHAKE"
  - a condensed-serif name ("Ube Moon")
  - a heavy caps tagline, "VIOLET, VELVET, RARE.", which is typed letter by letter
  - three lines of copy
  - mono ingredient chips (UBE HALAYA / TOASTED COCONUT / CONDENSED MILK)
  - a "FROM" price
- Bottom centre: a round thumbnail rail of the six shakes, with prev/next arrows, an active ring and "05 / 06 -- DRAG
  TO EXPLORE".
- Right: a **"BUILD YOURS" configurator card** with segmented pills:
  - Size 12 / 16 / 20 oz (+1.00)
  - Milk Whole / Oat / Almond (+0.70)
  - Thickness Sippable / Thick / Spoon-only, with a live note ("Thick: the straw stands at a lazy angle.")
  - Sweetness Less / Classic / Extra
  - Finish checkboxes with prices, then a quantity stepper. The total sits inside the button ("ADD TO BAG $8.50").
- Changing flavour pours the next colour down over the scene with a dripping edge, and the old frame blurs.
- The hero ends with black drips running down over the cream menu section, which has "THE MENU · SIX THICKSHAKES" and
  "ON THE COUNTER" in chunky display caps with an offset shadow.

**The rest of the page**
- A filterable menu grid of tall coloured flavour cards (shake photo, ingredient macro, name, price, EXPLORE FLAVOUR +
  ADD +) with a round "< DRAG >" handle.
- Big ingredient cards (DARK SWEET CHERRIES, ROASTED PISTACHIOS, FRECKLED BANANAS) under "NOTHING THIN GOES IN.".
- A ticker of OUTLINED flavour names between coloured drops.
- An italic-serif manifesto that fills in word by word ("A shake is a slow thing. Thick enough to stand a straw in,
  ...").
- The footer has:
  - "NEXT POUR." with "New flavours land on the first Friday of every month.", an email field and COUNT ME IN
  - an empty-glass teaser card, "07 / ??? THE GLASS IS EMPTY. FOR NOW."
  - VISIT / HOURS / FOLLOW columns
  - a giant cream CHURN wordmark with drips melting off the letters
  - small print that calls it "A CONCEPT BRAND"

**For us**
- Banned: the 3D glass, the outlined ticker, the typed tagline and the word-fill manifesto.
- Worth taking:
  1. a full colour world per item, with a huge tinted word behind the subject
  2. a live configurator with the total inside the button (for us, the package and price builder with real prices)
  3. a numbered thumbnail rail, "05 / 06 · DRAG TO EXPLORE"
  4. a "next one" teaser card ("22 / ??? · Your site, next.")

### New 2: Diurne (Hero Section, a restaurant; preview 14.8 s)

Their tags: hero, restaurant, food, 3d, threejs, webgl, drag, carousel, interactive, sound, serif, react, vite. Their
description: "six dishes for six hours of the day ride a brass sundial that casts real shadows, the sky dissolves to
each hour, a split-flap board folds to the next dish, and a tapped dish lifts off toward you".

**The scene**
- A travertine lazy-Susan table stands in perspective (3D). Six dishes ride around a brass sundial whose gnomon casts a
  moving shadow: dim sum, paella, tacos, tagine, crème brûlée and pancakes.
- **The whole scene re-grades for each hour:** pale sage with window-light shadows, magenta with palm shadows, amber,
  oxblood with drifting embers, indigo night. Leaves and petals drift.
- A giant condensed dish word (DIM SUM, TAGINE, BRÛLÉE...) in the hour's accent colour sits behind the table rim,
  partly hidden by it. This is the depth sandwich again.
- A small italic hour label sits above the word: "Mid-morning 10:30", "High noon 13:00", "Golden hour 16:30", "Supper
  20:00", "Midnight 23:30".
- The word changes with a split-flap style scramble, which is banned for us.

**Around the edges**
- Top right, three glass pills:
  - **"NOW 01:07 · BRÛLÉE"**: the visitor's real clock picks the current dish
  - "SOUND", with equaliser bars
  - "ORDER 0", the bag counter
- Bottom left: a small analog clock and mono "SPIN THE TABLE. / TAP A DISH TO ORDER."
- Bottom right: round prev/next arrows. The filled one takes the hour's colour.

**Tapping a dish**
- The scene darkens, and the dish lifts toward you and grows on the left.
- The right column shows "1 / 06 -- CANTONESE TEAHOUSE", "Mid-morning 10:30", "Crystal Prawn Har Gow", the copy, "$14"
  and a pill "ADD TO ORDER →".
- The pill becomes "ADDED - ONE MORE?" with a check, a small copy of the dish flies into the bag, and ORDER goes from 0
  to 1.
- A hint reads "[ESC] OR TAP OUTSIDE TO PUT IT BACK", with a close X.
- It also uses a custom "< CLOSE >" ring cursor, which is banned for us.

**For us**
- The 3D table is out.
- Worth taking:
  1. grade the hero by the visitor's real local time (honest and alive)
  2. a live "NOW hh:mm" status pill that ties real time to the content
  3. tap-to-lift detail with an "Added - one more?" state and an ESC hint
  4. a giant word partly hidden behind the subject

---

## (b) The top 15 techniques for the new home, ranked

They are ranked by what will make OUR home beat our own demos:
- a jaw-dropping desktop opening
- real, high-quality imagery (our real demos are our best images)
- a futuristic IT/tech feel
- a calm phone version

Cost: S = under half a day, M = about a day, L = two to three days of build and tuning.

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

All of them share one engine, from the playbook's section 5.0:
- one rAF loop, with layout measured once
- `p = clamp((scrollY - top) / (height - vh))` for every stage
- transform and opacity only, with `will-change` only while something moves
- `data-stop` on the opening stage, so the first scroll glides to a stop once the headline is in
- reduced motion = final states, with no pinning

### 1. Screen tunnel into a wall of our real demos

**Seen in**
- **The Rotunda** (3D site, 23.4 s), the most relevant template in the library for a web studio. Their description: "a
  well of 180 live website screens ... fall down the shaft as it rolls, with the recordings speeding up as you scroll,
  land behind a lone figure in amber light, then pull any screen off the wall and flip through the whole portfolio".
- **Aperture**: a wall of thousands of glowing screens wrapped round a lone silhouette on a mirror floor, a thin
  letter-spaced "I M M E R S I O N" across the full width, and a vertical "SCREEN FACTS" list.
- **Synapse**: a floating depth field of cards in which only the near one is sharp.

**On screen (The Rotunda)**
- 0 to 2 s: you fall down a shaft lined with concentric rings of website screenshots, toward a warm amber disc of
  light at the far end.
- Bottom left: "Lift one off the wall." with a short how-to ("Click any screen to bring it close, then scroll to flip
  through the rest. The whole room waits at the bottom."), then "NOW SHOWING Solano".
- Around 4 s: you land in a curved wall of screens, behind a lone figure on an amber floor that gives the scale.
- Top right: a mono readout, "FPS 60 | DEPTH 28.1 M | 180 SCREENS". The depth value changes as you move.

**Why it feels premium and futuristic**
- The product IS the picture. Scale (a whole wall of screens) reads as proof and abundance.
- The fall gives the opening speed and a destination, and the readout makes it feel like a machine.
- It is the literal answer to "our demos out-perform the main site, flip that": the demos become the main site's hero.

**Our rebuild (vanilla, desktop)**
- **Images:** fresh Playwright shots of our 21 real demos, the home page plus one or two inner pages each, 40 to 48
  tiles in all. WebP q82 at 800 to 960 px for tiles. Never use client copies, only our demos.
- **DOM:** `section.stage[data-stop]`, about 260vh tall, with a sticky 100vh child `.tun{perspective:900px}`. Inside
  it, `.cam{transform-style:preserve-3d}` holds 4 rings of 12 `<img>` tiles.
- **Placing a tile:** each tile is centred, then gets (the rightmost transform applies first)
  `translateZ(-k*700px) rotateZ(i*30deg) translateY(-46vh) rotateX(90deg)`. That lines the inside of a cylinder along
  the view axis.
  - If the screenshots come out mirrored, use `rotateX(-90deg)`. The tile must face the axis.
- **Scroll map:**
  - p 0 to 0.45: `.cam` gets `translateZ(p/.45 * 3500px) rotateZ(p * 35deg)`. Tune the travel against the ring
    spacing.
  - A ring that is about to pass the camera goes to opacity 0. Do this per ring, not per tile, and always before the
    ring reaches the perspective distance.
  - The end light is a CSS radial-gradient disc scaling from 1 to 8.
  - p 0.45 to 0.6: the tunnel fades out while the wall layer comes in from `scale(1.12)` to 1. `data-stop` goes at 0.6.
- **The wall:** 5 rows x 9 columns on a concave cylinder. Each column gets `rotateY(c*8deg) translateZ(-R)` inside a
  wrapper pushed toward the viewer. If the curve reads as "3D", use a flat grid tilted `rotateX(6deg)` instead.
- **What we leave out:** no figure, because generated people are out. No CSS blur for motion blur: speed comes from
  scale and rotation.
- **The H1:** the H1 (for example the current "Websites people remember.") is on screen at full strength from the
  first frame. It sits in a caption block bottom left, over a dark gradient, so nothing waits for the scroll.
- **The readout** uses real values only (technique 4), for example "SCREENS 48 · FPS 60", measured.

**Phone:** no tunnel and no pin. The H1, one large framed real demo (a still or a short muted loop), and a single row of
6 small tiles drifting in a CSS marquee (transform keyframes, paused off screen). The "wall" becomes a two-column grid.

**Cost / risk:** L.
- GPU memory and image decoding on weak laptops: keep it to 48 tiles or fewer, use `decoding="async"`, load the first
  two rings first, and remove the tunnel's DOM after landing.
- Safari's 3D CSS needs testing.
- The tiles must carry no browser chrome, or the page starts to look like the scrapped /update.

### 2. Pull one demo off the wall: a featured theatre with an index rail

**Seen in**
- **The Rotunda:** the chosen screen comes forward, grows and glows with a rim in its own colour while the rest dim.
  Red for Grana, white-green for Aerflora, orange for Arête, violet for Aerie, cyan for The Long Light, pink for
  Fabrica, blue for Apogee. Each gets about 2 s in the preview.
  - A caption block bottom left: a counter "06 -- 24", a huge high-contrast serif name, a one-line description, an
    italic quote ("Grana makes you grand."), "Step inside →" and "View on Scrolltide".
  - A right-edge index of all the project names, with the active one highlighted.
- **Naïade:** a right-edge tick rail labelled per piece, and each piece landing as a split, a cream spec panel beside
  the film.
- **Rann Mahal:** a roman-numeral rail, I to V.
- **Solis:** a right index 01-04 (SENSING / MATERIALS / BATTERY / PRIVACY).
- **Cortex:** a case-study block. PROJECT FACTS (Scope / Focus / Timeline / Year), plus WHAT CHANGED cards.

**Why:** it turns a gallery into a show. Every demo gets its own moment and colour, and the counter and index make 21
sites feel curated, navigable and real.

**Our rebuild**
- A pinned stage right after the landing, desktop only, with one segment of about 70vh per featured demo. Feature the
  top 3 to 6, for example the top demo of each package.
- **Each segment, 0 to 0.2: the tile lifts.**
  - FLIP: measure the tile's rect on the wall once, when the stage starts.
  - Animate a sharp 2D overlay copy with `translate()/scale()` up to the stage rect. The overlay uses a 1920 to 2400 px
    shot.
  - The rest of the wall dims through ONE overlay layer, opacity 0 to .6.
  - The rim is a 1.5px border in that demo's accent colour, plus a pre-rendered glow PNG behind it. Animate opacity
    only, never box-shadow or blur.
- **0.2 to 0.8: hold.** A 4 to 6 s muted loop of that demo plays. Only the active one loads, with its poster first.
- **0.8 to 1:** the demo goes back while the next one lifts.
- **The caption block swaps instantly** at the segment boundary, with no fade and no slide. It holds:
  - a counter, "03 / 21"
  - the name, in that demo's own display font
  - its real one-liner
  - a chip such as "Professional · 3 pages · $568"
  - "Open live demo" and "All 21"
- **The right rail:** all 21 names in IBM Plex Mono 12px. The active one is marked with a bar and colour. The other
  names stay at full strength and are never dimmed. Clicking a name scrolls to its segment.
- A Cortex-style facts row for the first demo (package, pages, what the site does), using only real facts.

**Phone:** no pin. A horizontal scroll-snap row of large cards. Each card is full width, with a 16:10 shot from a 1600 px
source, a 2px accent line on top, the counter, the name, one line, the chip and a 48px button. A "03 / 21 · swipe"
label goes with the row.

**Cost / risk:** M. The text rules (captions swap, they never fade), the sharpness of the lifted shot (2x) and the weight
of the videos.

### 3. Tech-print look: one electric light on black, wide caps, mono spec tables

**Seen in**
- **Kael-9:** a saturated cobalt studio portrait, a man in a black VR headset with a glowing blue LED ring.
  - Wide techno caps, "KAEL-9 // SPATIAL ENGINEER", with a thin "//" accent.
  - A mono spec list top right: Stack WebGL React Rust / Render 120 fps Foveated / Latency < 11 ms motion-to-photon /
    Spatial Web XR.
  - A project card bottom left, "01 // PROJECT RINGFALL ... VIEW PROJECT", and a chip row "XR/UX · VI · FULL-STACK ·
    SPATIAL-READY".
  - Almost nothing moves, and it still reads as future tech at once.
- **Selene:** wide extended caps "EARTHRISE" and mono coordinates.
- **Molt:** a dark navy grid, small bordered spec boxes in the corners and mono callouts.
- **Noctis:** graded light ribbons behind a centred Didone headline with an italic accent, and a mono chip "PRIVATE BETA".
- **Halide:** "Rendered, not decorated" and a stats row of 7.4 ms / 1.1 s / 60 fps.

**Why:** the quickest, cheapest route to "futuristic IT/tech company". The feeling comes from type, light and precision,
not from objects, so it costs nothing on phones.

**Our rebuild**
- **Colour:** near-black ground, white, and ONE electric accent. Each demo brings its own colours where it appears.
- **Fonts** (Google):
  - a wide display face for short lines and labels: Michroma, Syncopate, Unbounded, or Archivo at a wide width
  - Inter Tight for body text
  - IBM Plex Mono at 12px for labels
  - letter-spacing never below 0 (wide faces need none)
- **A spec-table component:** a mono label on the left, the value on the right, 1px hairlines at 14% white.
- **A static blueprint grid** (1px CSS `repeating-linear-gradient`, about 6% opacity), only behind spec areas, plus
  corner crosshair marks.
- **Real photography**, graded toward the accent at build time with Pillow, never with CSS filters at run time:
  - real long-exposure light-trail photos in place of Noctis's shader ribbons
  - a dark data-centre aisle
  - a fibre-optic macro
  - NASA night-Earth imagery (generally free to use; check each image's credit line)
- Always at the sharpness rules: hero 2x up to 2400 px, WebP 80-86, phone sources via srcset.

**Phone:** the same look with fewer labels, spec tables in one column and the grid static.

**Cost / risk:** S.
- Overdone sci-fi turns into cliché: one accent, few labels, real content.
- Wide caps run long: keep display lines to about 14 characters, and never squeeze them with negative tracking.

### 4. A live instrument HUD with honest numbers

**Seen in**
- **Selene:** "T+ 00:21:02 MISSION CLOCK"; "EARTH ELEV" climbing from 6.8° to 16.0° with the scroll; "MARE
  TRANQUILLITATIS · 0.67°N 23.47°E"; "SCROLL ↓".
- **Valente:** "LISBON 38.72N 9.14W - 19:42:41", a live clock, and "BOOKING FROM FEB 2027" with a red dot.
- **Midnight Sun:** a live "[08:56 AM] NORGE 68N MIDNIGHT SUN TIME".
- **Nordlys:** "SENJA, NORWAY · 69.3N 17.4E" and a live status, "KP 6 · AURORA LIKELY TONIGHT · -18C".
- **Halide:** a debug block (fps 60, intro 1.000, ready true, reduced false, progress 0.258...).
- **Platen:** "THE MACHINE IS LIVE · TYPE ANYWHERE" with a red dot, and a status strip "SHEET 001 / LN 03 / COL 01 / 2
  WORDS".
- **Threshold:** a progress pill, "Approaching Doorway 3% | 0% 50% 100% | reset", then "Passing Through Portal 68%",
  then "Nature Sanctuary 100%".
- **Knoll:** "Scroll to scrub sequence · Frame 84/240".
- **Ora:** "00:08.94 · 215 / 240".
- **Abyssal:** a depth counter, 3,000 to 5,000 to 6,000.
- **MIRÉ:** corner metadata that updates with the scroll (frame counters, rotation in degrees).
- **The Rotunda:** "FPS 60 | DEPTH 28.1 M | 180 SCREENS".
- **Diurne:** "NOW 01:07 · BRÛLÉE".
- **Pappus:** a live footer time, "6:53 pm - a quiet hour to think".
- **ARÊTE:** honest notes cards ("Every reading is real.").

**Why:** precision, and "the machine is live". Every corner says engineered, for almost no cost.

**Our rebuild, with real data only (never invented metrics)**
- The visitor's local time: `Intl.DateTimeFormat`, one element, updated on the minute.
- The section counter, "02 / 07 · PACKAGES", and the scroll %.
- "21 DEMO SITES · BUILT FROM A BLANK PAGE", in the site's own words.
- This page's real measured facts, shown once after load:
  - transfer size, from `performance.getEntriesByType('navigation')` plus the resource entries ("THIS PAGE 1.4 MB")
  - time to ready ("READY IN 0.9 S"), measured in that visitor's browser
- fps from the rAF loop, on desktop only, updated twice a second.
- "MOTION FULL / REDUCED", from `matchMedia`.
- A Kael-9 style spec table of the real offer: FROM $284 · PAID ONCE / REFINEMENT 3 ROUNDS / GUARANTEE MONEY-BACK / PAGES
  1-7 / CARE PLAN $48 A MONTH.
- Diurne's idea, done honestly: grade the hero light by the visitor's real hour. Use three pre-graded image variants,
  chosen once on load and never animated per frame.

**Phone:** two readouts at most (the section counter and the local time), in IBM Plex Mono 12px with a contrast of 4.5:1
or better. No fps meter.

**Cost / risk:** S.
- Honest numbers can look bad on a slow connection. If needed, show the static build-time page weight instead of the
  load time.
- Tiny, low-contrast labels are a Scrolltide weakness: keep them at 11-12px minimum.

### 5. One hero, many worlds: re-skin the hero through our real demos

**Seen in**
- **Swayline** (35.9 s, about 5 s per business):
  - Pill tabs: Architects / Tea house / Lighting / Boxing club / Sleep app / Fashion / Podcast studio / Hotel.
  - Each tab re-skins the whole hero with its own fonts, a two-colour pair, a one-line offer and its own CTA.
  - A hanging object swings on a line, and the line IS the diagonal wipe. It "sweeps the visitor's question into the
    brand's answer and back" (their description).
  - A "Customise" pill.
- **Churn:** every flavour is a full colour world, with a drip pour between them.
- **Diurne:** the scene re-grades for each hour.
- **Apricity and Coldfront:** a strict two or three colour palette per scene, changed whole per flavour (plum/butter,
  caramel/yellow/white).

**Why:** it proves range in one screen, which is exactly what a buyer wonders ("can they do MY kind of business?"), and
it brings the look of our best demos into the main site.

**Our rebuild**
- **6 to 8 worlds** taken from our real demos: Joule (energy drink), GRAIN (streetwear), Aurel (headphones), Ostra
  (seafood restaurant), Meridian (watchmaker), Ledgerline (fintech), Casa Lumen (hotel), Sentinel (cybersecurity).
- A world = two colours + the display font from that demo's CSS + a real line from it + a real 2x crop of its hero +
  the package/price chip.
- **Tabs** are real buttons (44px+), named by industry.
- **The switch** is the playbook's transform-only counter-translate wipe (#13):
  - inside a `rotate(12deg)` wrapper
  - a 1px light line rides the edge: a thin element in the accent colour plus a static glow image
  - 450 to 550 ms, set off by a tab, or by autoplay every 5 s while the hero is visible
  - autoplay pauses on hover, on focus and off screen
  - never scroll-scrubbed, so text never sits half-wiped
- Load the extra display fonts on idle, as subset woff2 files.

**Phone:** the tab row scrolls sideways inside its own container, never the page. Four worlds at most, and the wipe runs
vertically (counter-translateY). Reduced motion swaps instantly.

**Cost / risk:** M. Extra font weight; the wipe must stay fast (text rule); the crops must be 2x.

### 6. Price builder with a running ticket

**Seen in**
- **Churn:** the BUILD YOURS card above (segmented pills with price deltas, a live note, checkboxes, a stepper, the total
  inside the ADD TO BAG button).
- **Heel & Crown:** a kitchen ticket "No 0417" adds a line per layer and rolls its TOTAL from $0.00 to $16.50. It ends
  with a DONE stamp and a barcode. The ORDER pill in the corner mirrors the total, and the CTA reads "ORDER THIS BUILD -
  $16.50".
- **Citrine:** a working converter right in the hero (YOU SEND 1,250.00 USD / THEY RECEIVE 981.25 GBP, rate locked).
- **Sterna:** a boarding pass with an upsell chip, "Want a door that closes? Private Suites →".
- **Diurne:** "ADD TO ORDER" becomes "ADDED - ONE MORE?" and ORDER goes from 0 to 1.

**Why:** real numbers and a tactile control build trust. The offer becomes something you hold.

**Our rebuild, the real offer only**
- **A pages stepper, 1 to 7**, and the package follows it: 1 page = Starter $284; 2-3 pages = Professional $568; 4-7
  pages = Premium $994.
- An optional "Care Plan +$48 a month" toggle.
- The real inclusions: three rounds of refinement, a money-back guarantee, paid once.
- A mono ticket header with the visitor's date.
- **The total changes instantly**, with no odometer roll: rolling digits are clipped mid-roll, which breaks "letters
  never cut off". Show the change with a non-text accent instead, such as a bar or a dot pulse.
- **The CTA** ("Start with Professional · $568") opens the existing Get started popup and order form with that package
  picked. The Care Plan link keeps going straight to its Whop checkout, as today (`data-direct`).
- Take labels and prices from the same TIERS markup that make-home.py already cuts, so each price exists in one place.

**Phone:** a full-width card, 48px segmented controls, the total inside the CTA (Churn style).

**Cost / risk:** S-M.
- Prices or wording drifting away from the popup: keep a single source.
- The live site labels Professional "Most popular". Keep that label only if Ryder confirms it is true.

### 7. Full-bleed to framed window and back

**Seen in**
- **Midnight Sun** (16.5 s):
  - A scroll-scrubbed Norwegian drone film with heavy condensed caps and a live mono clock.
  - At "THE NIGHT SHIFT", the full-bleed film shrinks into a framed window on black. Copy sits on the left, with "SIX
    OF US / FOUR KAYAKS / ZERO SUNSETS" below.
  - Then the film grows back to full-bleed for the next chapter.
- **Katana:** a small framed clip window beside the subject expands to fill the screen.
- **The Rotunda:** a wall screen becomes the stage.

**Why:** film editing without a cut. The picture becomes precious, a viewport or a monitor, which suits a tech studio.

**Our rebuild**
- A pinned stage, desktop only, 150 to 200vh.
- The media wrapper (overflow hidden, full-bleed, holding a real demo loop or a 2x photo) animates
  `translate(x,y) scale(s)` from 1 to about 0.5 and back. The scale is uniform, so the picture never distorts.
- An overlay driven by the same numbers holds a 1px hairline frame and four mono corner labels ("REC", "DEMO 04 / 21",
  the demo's name, "1440 x 900").
- The copy is at full strength the whole time. It starts over the full-bleed picture on a dark scrim, and is simply on
  black once the picture has shrunk away.
- Draw no browser chrome (tabs, URL bar, dots): that was the scrapped /update.

**Phone:** no pin. Only the "window" state: a framed card with corner labels and the copy below it, scaling from 1.04 to
1 as it enters (transform only).

**Cost / risk:** S-M. The /update echo (no chrome, no cream and navy), and one video loop at a time.

### 8. Push through a real photo's opening

**Seen in**
- **Threshold** (10.1 s): a lit doorway standing in a night meadow. Scroll drives the playhead and you walk through into
  daylight. The copy only appears on the other side, while the status pill counts the percentage.
- **Mirage:** a golden doorway in sunset clouds; you push through it into "COMMAND YOUR WEALTH".
- **Rann Mahal:** a dusk palace in 240 frames. Chapters alternate left and right so the building is never covered, with
  a roman-numeral rail.
- **Umbral:** a push down a slot canyon.

**Why:** a threshold is a story ("enter") with a destination, and the move has no cuts, so it feels cinematic.

**Our rebuild, with 2 or 3 real photos (no film needed)**
- **A = the outside.** A real photo, at least 2400 px wide, with a bright opening near the centre. For example:
  - a dark data-centre aisle with light at its end
  - a glass corridor
  - a real laptop or phone in a dark room, its screen replaced with a real screenshot of our demo
- **B = the inside.** Either the demo wall from technique 1, or the same demo full-bleed so you land pixel-aligned:
  "you step into the website".
- **Scroll:**
  - A goes `scale(1 → 5)`, with its transform-origin on the opening. That is an image-space point mapped through the
    object-fit math (playbook #34).
  - B, underneath, goes `scale(1.25 → 1)`.
  - Once the opening covers the screen, A's opacity goes to 0. This is an image crossfade, never text.
  - For the last half, chain a second, tighter photo (Rann Mahal style), so nothing pixelates.
- The headline sits on B and is solid when you arrive. `data-stop` goes there.

**Phone:** 100 to 120vh, with A going from 1 to 2.5 and then swapping to B. Or skip straight to B.

**Cost / risk:** M.
- It needs the right photo: opening near the centre, high resolution, free licence.
- A huge image is scaled every frame: `will-change` only during the stage, and a 1200 to 1600 px source on phones.

### 9. The studio story: a manifesto sheet over the pinned hero, then a numbered process

**Seen in**
- **Cold Club** (23.5 s; "a studio site told as one scroll-driven film", and the clearest studio structure in the
  library). In order:
  1. a hero with three offset glass promise cards, 01/02/03
  2. a dark rounded sheet with a small handle bar slides up over the hero, carrying the manifesto: a big light grotesk
     paragraph with key phrases in bold white and underlined
  3. a services marquee strip
  4. stacked service cards, plus a portrait card with a giant numeral 04 and a segmented progress bar
  5. "Three steps. Zero sweat.", with a vertical thermometer counting down from 212° (boiling) to 9° (below freezing)
     beside the step cards
  6. a finale, "THE DOOR IS OPEN", with an email field, a textarea and "Send it over", a giant "STAY COLD" and a
     rotating circular badge
- **Ora:** a cream section with a curved edge.
- **Valmora:** a curved black section edge sweeping up.
- **Oddball:** a whiteboard playbook with Q1-Q4 tabs.
- **Cortex:** a process of 01 Audit, 02 Structure, 03 System, 04 Build.

**Why:** a complete agency argument (promise, belief, what, how, talk to us) with one idea carried all the way through.

**Our rebuild, mostly CSS**
- **The sheet:** the hero is sticky (`top:0; height:100svh`). The next section scrolls over it with a higher z-index, a
  rounded top (28px) and a small handle bar, so the sheet slides over with zero JS.
- **Key phrases** are bold and underlined statically, with no light-up. Use our real lines ("Every site starts from a
  blank page. Then we build it, block by block.").
- **Three promise cards** with real facts: Built from a blank page / Paid once, from $284 / Three rounds of refinement,
  or your money back.
- **The process:** Brief, Design, Build, Refine (3 rounds), Launch, as sticky stacked cards (playbook #38).
  - Each step has ONE big number, which changes instantly.
  - A segmented progress bar runs underneath (the bars use `scaleX`).
- **A marquee band** of what we build, in solid letters (never outlined), paused off screen.

**Phone:** the same structure works natively (sticky + overlap). The gauge becomes a horizontal bar.

**Cost / risk:** S. Every step must match how we really work, with no timelines unless they are true.

### 10. Isolate one element, then hand it to the next section

**Seen in**
- **Firnlight** (16.2 s):
  - A photo-real snowy portrait with a heavy black wordmark.
  - On scroll, everything except the goggles dissolves to black (subject isolation), and the goggles turn.
  - A macro of the strap comes next, with mono spec rows and a short gradient accent line.
  - Then the buy panel: "See the run before you ride it.", with a gradient second line, $290 and a gradient pill.
- **Knoll** (10.2 s, fintech): a purple card on a flowering hill, in 240 frames. The card flies at the camera, rotates and DOCKS
  into the specs section below.
- **Tarn:** a real-looking dashboard rises from between boulders.
- **Rhea:** one pendant is handed through every section.

**Why:** one element guides the eye across sections (continuity, like a film), and isolating it spotlights the craft.

**Our rebuild**
- **Two layers of the same real 2x demo screenshot:** the whole page, and a pre-cut crop of one component lying
  exactly on top. For example: Joule's flavour carousel, Ledgerline's 90-day forecast, GRAIN's split word, Ostra's tide
  menu.
- **Isolate:** a black layer between them goes from opacity 0 to .9, so everything but the component dims.
- **Hand off:** the crop flies (FLIP from its rect to a slot in the next section, with the rects measured once) and docks
  beside copy about that real feature.
- **The specs:** mono spec rows of real facts (package, pages, what you can do with it).

**Phone:** no flight. The crop becomes its own card, with a small full-page thumbnail and the spec rows.

**Cost / risk:** M. Crop sharpness (2x), and alignment at every width (compute it from image-space boxes).

### 11. Hairline callouts on a real screenshot

**Seen in**
- **Katana:** on held frames, hairlines run from points pinned to the armour out to small spec blocks, and the points
  stay on the armour. There is also a big "3.4 m" with a dashed measuring line between two fighters.
- **Visor:** a hotspot on the headset opens a callout card with a leader line and a spec list.
- **Heliotrope:** a real bust scan printed as a two-tone dither, cream on forest green. Mono data points sit on leader
  lines (0.4 s FORECAST REFRESH, 1,204 ARRAYS LISTENING, 18.80 GW), with a "Fig. 1" caption.
- **AeroForce:** real-number callouts around the subject (13.05 m WINGSPAN, 12,700 kg, 2 x 105.7 kN).
- **Valmora:** a 1,400 HOURS counter in a framed image.

**Why:** annotation reads as engineering, and it explains why a hand-built site is worth paying for.

**Our rebuild**
- A 2x shot of one real demo, with the points stored in image space (0 to 1) and mapped once per resize.
- Each line is a 1px div going `scaleX(0 → 1)` from its point (transform only). Each dot goes `scale(0 → 1)`.
- The labels (IBM Plex Mono 12px) are always visible at full strength. Only the lines and dots move.
- The labels name real features ("Opening plays on the first scroll", "Cart remembers your picks", "Its own phone
  layout").

**Phone:** numbered dots on the picture and a numbered list under it, with no lines.

**Cost / risk:** S.

### 12. Depth sandwich: a giant word behind a real subject

**Seen in**
- **Diurne:** the dish word in the hour's colour, partly hidden by the table rim.
- **Churn:** the tinted flavour word behind the glass.
- **Nordlys:** a giant thin serif NORDLYS behind the mountains.
- **Plinth:** FALL UPWARD behind the statue.
- **Étoffe:** a giant word behind the walking model.
- **saanjh:** a giant thin serif behind the palace.
- **Macaw** ("par|rot"), **Marea** ("RED | LINE") and **MIRÉ** ("MI | RE"): the word is split around the subject.

It is still the most repeated move in their top tier.

**Why:** one picture becomes three planes, and the type becomes architecture.

**Our rebuild**
- **Three layers:** the background photo, then the word, then a cut-out of the subject from the SAME photo (WebP with
  alpha, pixel-aligned).
- **Real subjects that fit us:**
  - a real hand holding a real phone that shows one of our demos (screen replaced with our real screenshot), in front
    of the word
  - a real person at a laptop
  - a real rack, or a chip macro
- Our own GRAIN demo (the word splits around the model) already proves the move.
- **Motion:** the word goes `scale(1.06 → 1)` and the cut-out goes `translateY(3vh → 0)`, at different rates.
- **The word** stays readable (the subject covers a quarter of it at most), with a solid fill, never cropped by the page
  edge, and letter-spacing of 0 or more.

**Phone:** the same layers, static, with the word fitted to the width once on load.

**Cost / risk:** M.
- A clean cut-out is everything.
- A stock "person in a VR headset" looks generic (Kael-9 and Visor did that), so prefer our real product in a real hand.

### 13. An AI-style "find your site" assistant (honest, no model)

**Seen in**
- **Nightjar** (14.2 s):
  - A white rounded app card asks "Can I see Saturn from Lisbon tonight?".
  - "Thinking 2.3s" shows step lines: "Checking tonight's sky over Lisbon", "Searching the web for 'Lisbon cloud cover
    tonight hourly'", "Working out when Saturn sits highest".
  - "Thought for 10.4s", then the answer and a real data table: Time / Saturn / Cloud / Verdict.
- **Mobula:**
  - A dark app frame with an icon rail, and a greeting with a rotating task line.
  - A prompt box, "Ask mobula anything...", with chips like "/skim a thread", and "Logbook Ctrl K".
  - An honest footer: "Preview · prompts stay in this tab and never reach a model."
- **Shoal:** a prompt, "what's surfacing today?", with an "Ask Shoal anything..." box, shallow / deep chips, and a
  day/night swap by circular reveal.
- **Synapse:** a "Live session" glass card with the prompt "Summarise the thread".

**Why:** AI interfaces are today's visual language for a tech company, and this one is genuinely useful.

**Our rebuild, deterministic and honest**
- **A prompt card**, "What's your business?", with chips: Coffee shop, Restaurant, Gym, Law firm, Real estate, Hotel,
  Online shop, Startup...
- **Submitting** runs a local matcher: keywords map to our 21 demos' industries, and the number of pages wanted maps to a
  package.
- **The steps** appear as whole lines, instantly, each with a tick icon. No typing, streaming or blur. For example:
  - "Matched 'coffee' against 21 demo sites"
  - "Closest demo: Ember Roast (coffee bar)"
  - "About 3 pages: Professional fits"
- **Then a table:** closest demo, package, price, what's included and next step, with "Open Ember Roast" and "Start with
  Professional · $568".
- A measured timing label ("Matched in 3 ms") and a footer line: "Runs in your browser. No AI model. Nothing is sent."

**Phone:** a full-width card, chips that wrap at 44px, and the table as stacked rows.

**Cost / risk:** M (the matching table and the copy). It must never pretend to be an AI or invent an answer.

### 14. Gallery motion for all 21 demos

**Seen in**
- **Nordlys:** "Everything faces north.", with rounded image cards sliding past each other.
- **Selene:** a horizontal reel of tall portrait cards on vertical scroll (T-0 LAUNCH, DAY 3 ...), with numbered
  captions, while a big headline stays on the left.
- **Synapse:** a floating depth field of cards.
- **Tinta House:** an endless draggable collage, "DRAG · SCROLL · WANDER".

**Why:** abundance and motion for almost no cost, and it invites browsing.

**Our rebuild:** "All 21, by package".
- **Desktop, one of two layouts:**
  - two or three columns of real demo cards (960 px shots, with the package chip and price) moving at 0.9x and 1.1x,
    using translateY from the section's progress, measured once
  - a pinned horizontal reel, `translateX(-p * (trackW - vw))`
- Starter / Professional / Premium tabs filter instantly.
- No blurred depth field: pre-blurred copies are extra weight.

**Phone:** native horizontal scroll-snap rows per package ("7 · swipe"), or a two-column grid. No parallax.

**Cost / risk:** S-M.

### 15. A living footer: a one-line brief, a spec card and the whole wordmark

**Seen in**
- **Ephyra:** "Tell us what to grow." as one huge single-line input, with a round Release button that opens the mail
  app pre-written. Next to it, a SPECIMEN ID card: habitat, depth, studio time (live), contact.
- **Churn:** "NEXT POUR." with an email field and COUNT ME IN, the "07 / ??? THE GLASS IS EMPTY. FOR NOW." card, VISIT /
  HOURS / FOLLOW, and a giant wordmark.
- **Naïade:** a giant Didone wordmark with a teal diaeresis, and "Book a private viewing".
- **Cold Club:** a contact form, STAY COLD and a rotating badge.
- **Valente:** "BOOKING FROM FEB 2027".
- **Pappus:** a "Join waitlist now" pill that stretches into an email field.
- **Oddball:** a "PLAYER CONTRACT" card with a signature line and "TAKE THE SHOT".

**Why:** the page ends on an action with personality, and the wordmark signs it.

**Our rebuild**
- **"What should we build?"** as one big input (48px+), with a round arrow button. The button opens the existing order
  form with the text pre-filled, or a mailto with a subject and body.
- **Beside it, a mono project card** with real fields only: package from $284, paid once, three rounds of refinement,
  and the visitor's local time, live.
- A **"22 / ??? · Your site, next."** card (we have 21 demos).
- Then the shared footer cut from the live home, and ZIMAN SITES set to fit the full width once (solid, never
  cropped).

**Phone:** the input full width, the card under it, the wordmark fitted to the width.

**Cost / risk:** S.

### How the 15 fit together (a suggestion, not a spec)

**Desktop**
- The HUD (4) and the tech-print look (3) run through the whole page.
- **Opening:** the screen tunnel lands on the demo wall with the H1 in (1, `data-stop`).
- **Then, in order:**
  - the featured theatre (2), with callouts (11) and one isolation hand-off (10) on the first demo
  - "One studio, every kind of business" (5)
  - the manifesto sheet and the process (9), with one demo film using full-bleed to window (7)
  - the price builder (6), next to the real review
  - the assistant (13)
  - all 21 (14)
  - the living footer (15)
- **Optional:** the push-through (8) and the depth sandwich (12) are second scenes, for example between the manifesto
  and the worlds, if a strong real photo turns up.

**Phone:** no pinned scenes. In order:
1. the H1, one framed demo and the drifting tile row
2. a swipe row of featured demos
3. the worlds tabs
4. the sheet and the process (native)
5. the price builder
6. the review
7. the assistant
8. swipe rows of all 21
9. the footer

---

## (c) Five things to avoid (what makes the old tier generic)

1. **The one-clip hero formula.** About 70 templates are the same page: Aurora, Moon, Harbor, Comet, Kage, Eclipse,
   RedNova, Cypress, Aether, Portal, Monoio, Aethera, Malachite, Tundra... Each has:
   - a looping AI video
   - a glass pill nav
   - a centred two-line headline with one italic or colour-shifted word
   - two pill buttons
   - nothing happening on scroll ("only the clip moves")

   The image is wallpaper: it says nothing about the business. Ours must say "we build websites" in the very first
   frame, with our real work.
2. **Fake proof.**
   - Avatar stacks and counts: Fluxora's "650+ Happy Clients", Aether's "Trusted by 3,000+", Handfast's "2,400+ DEAL
     TEAMS SETTLE HERE".
   - Logo strips: logoipsum in Comet; stripe, slack, airbnb, shopify, docker and Notion in Cinnabar; asana, Framer,
     coinbase and slack in Beacon.
   - Glass stat cards: Fluxora's 150+ / 98%, Parrot's 12ms / 99.98%, Portal's 99.99% / <2 ms / 256-bit, Verge's bento
     cards (INDUSTRY HONORS 12+, MILESTONES SHIPPED 150).
   - And more of the same elsewhere in the tier: "Trusted by 4,000+", "Joined by 1,000+", "30+ / 120+ / $250K+".

   Our truth is stronger because it can be checked: 21 real demo sites, real prices, the guarantee, and the one
   verified Whop review (5.0, Sports Culture). Show exactly that, with nothing inflated.
3. **AI wallpaper imagery that has nothing to do with the product.** A man with a glowing visor band (Fluxora), a
   jellyfish (Nymera), a mechanical owl (Sentinel), an astronaut in smoke (Spacesis), a golden doorway in clouds
   (Mirage), an AI samurai (Katana), binary-code walls (Portal), particle objects (Halide, Astera, Hourglass). It is
   uncanny and interchangeable, and Ryder has banned generated objects anyway. Our images: our own demos, plus real,
   sharp photography.
4. **Generic copy and one-trick type.** "Future-Proof Your Workflow", "Intelligence that flows. Not stuck in
   processing." (Beacon), "Technology Crafted for All Not Machines" (Fluxora), "Digital that moves deeper", "Backed by
   strategy. Driven by expertise." (Cinnabar), "We Build AI Systems That Save Time And Scale" (RedNova). The only
   typographic idea is one italic word. Ours: short, specific lines built from real facts (a blank page, built by hand,
   paid once, three rounds, money back).
5. **A heavy, mouse-only, desktop-only page with no story.**
   - Cursor-chased creatures: Bide's koi, Murk's goldfish, Heliotrope's "FOLLOWING YOU" compass.
   - Custom cursors: Diurne's "< CLOSE >" ring.
   - A 16:9 frame locked to the viewport (Sentinel).
   - 240-frame image sequences (Ora, Knoll, Rann Mahal); Ora waits behind a real-progress preloader.
   - Frosted glass cards over moving video.
   - The stock pricing trio as the only interaction: Cinnabar's three cards with MOST POPULAR in the middle, Beacon's
     Monthly/Yearly toggle.

   Their own catalogue says Keelway is "the one page in this set that genuinely reflows on a phone".

**Also banned by our rules, even where their best templates do it:**
- blurred-in or typed headlines: Selene's EARTHRISE, Lacuna, Midnight Sun's rune re-typing, Diurne's split-flap
  scramble, Nightjar's streamed answer, the blur swaps in Mobula and Noemi Keys
- word-by-word light-up paragraphs: Ondine, Tarn, Oddball, Churn
- outlined or ghost words: Churn's ticker, Molt, Vivant, Éclose, Parrot's ghost wordmark
- letters cropped by the page edge: Grey Wolf's SARAJEVO, Sanctum

---

## Notes for the build

- **A rule conflict to settle first.** MEMORY.md v556 (Dec 9) says Ryder wants the site's custom cursor ON by default
  ("the site should automatically have the custom cursor on"). The /update2 house rules say no cursor changes.
  Everything above follows the /update2 rule; whoever builds the page should check which one Ryder wants for the new
  home.
- **Do not drift back to /update.** That scrapped design framed real demo screenshots in a browser window with a search
  bar, in cream and navy. Techniques 1, 2 and 7 also show demo screenshots, so keep them chrome-free (no tabs, URL bars
  or window dots) and keep the palette dark and electric.
- **Images.**
  - The existing portfolio shots (assets/shots/<slug>.jpg, 1200x750 JPG, plus 960/480) are fine for small tiles. They
    are too small for a lifted screen or a full-width phone card.
  - Reshoot our demos at 1440x900, DPR 2 (2880x1800 masters). Export 2400 / 1600 / 960 / 640 px WebP at q80-86, with
    srcset for phones (a full-width phone card needs about 1600 px).
  - Reuse one set of shots for the tunnel, the wall and the gallery.
  - The last ship zip was 46.53 MB (v560). Ryder said not to worry about the old 45 MB line, but his Whop upload limit
    is 50 MB.
- **Demo lists.** Packages changed on Dec 9: v557 moved Ember Roast to Premium (7 pages) and Wildtrail to Professional
  (3 pages). Read the demo list, packages and industries from `ALL` in `clients/zs-redesign/make-drafts.py`, not from
  older notes.
- **Real facts we can show:**
  - Starter $284 (1 page), Professional $568 (2-3 pages), Premium $994 (4-7 pages), paid once
  - three rounds of refinement and a money-back guarantee
  - the Care Plan: $48 a month on Whop, one change request a month, cancel anytime
  - 21 demo sites, 7 per package, with their real names and industries
  - the one verified Whop review: 5.0, "Very Impressive work. Awesome turnaround time!", Moshe, Sports Culture
  - the optional free 1-page preview, in the live site's wording

  Anything else (timelines, counts, speeds) only if it is measured live or confirmed by Ryder.
