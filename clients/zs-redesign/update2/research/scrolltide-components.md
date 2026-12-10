# Scrolltide components, sections, UI and shaders, re-studied for the new home (/update2)

Research pass: Dec 10, 2026 (catalogue fetched fresh at 00:02 UTC). Companion files: `clients/newsamples/SCROLLTIDE-PLAYBOOK.md` (Dec 9
morning, the first full study) and `scrolltide-templates.md` in this folder (the template re-study). The house rules
for /update2 win over anything here: only real facts, no fading / lighting-up / blurred-in / per-letter text, no
outlined letters, no negative letter-spacing, nothing follows the mouse, no cursor changes, no generated 2D
illustrations or 3D objects, razor-sharp images, a calm separate phone version, reduced motion, no em dashes in copy.
**We have no Scrolltide license**: below are descriptions of what their previews look and move like, and how to rebuild
the idea in our own vanilla JS/CSS. Never copy their prompts, code or assets.

How this pass was done:
- Fetched www.scrolltide.co fresh (Dec 10, 00:02 UTC): `/components`, `/sections`, `/ui`, `/shaders`, `/templates`
  and the home page, and parsed the catalogue data out of the page payload (name, category, description, date, flags).
  Their own pages say "184 templates in the library, 8 of them free" and count 140 components, 177 shaders,
  31 sections and 23 UI screens. The four listing pages are
  byte-identical to a capture taken Dec 9, 23:34, so nothing was added or removed in these four lists since the
  playbook. (No new catalogue types either: templates, components, sections, ui, shaders are still the only five.)
- Preview media for all 140 components, 31 sections, 23 UI and 177 shaders (plus the 2 new templates) sit in a new,
  separate download folder (`/tmp/claude-0/s/041127703743/scratchpad/st-new-c/vids/`, nothing in it was run). Frames
  were cut with ffmpeg into contact sheets and looked at: all 31 sections, all 23 UI, all 177 shader posters plus 28
  shaders in motion, 56 components re-watched frame by frame (30 at 8 frames, 26 at 4 frames) and 12 full-size frames
  of the key ones. All 140 component descriptions were read.
- Note: 18 of the 31 "sections" (all dated Sep 14) are single JPEG stills, not videos.

---

## (a) Counts now vs the playbook, and every new item

| List | Playbook (Dec 9 morning) | Live now (Dec 10, 00:02 UTC) | Added | Removed | Studied in this pass |
|---|---|---|---|---|---|
| Components | 140 (all viewed, ~90 only named in a list) | **140** | 0 | 0 | all 140 descriptions read, 56 re-watched |
| Sections | 31 (13 named, "older static ones" lumped) | **31** | 0 | 0 | 31 of 31 viewed (16 never named before) |
| UI | 23 (none named, "not relevant") | **23** | 0 | 0 | 23 of 23 viewed and described below |
| Shaders | 177 (names read, none viewed) | **177** | 0 | 0 | 177 posters + 28 in motion |
| Templates (context only) | 182 | **184** | **CHURN, Diurne** | 0 | see `scrolltide-templates.md` |

**New since the playbook:** nothing in components, sections, UI or shaders. The two new templates (CHURN, a thick-shake
parlour landing page; Diurne, a restaurant hero with a lazy-Susan of dishes) are food brands and are covered in the
template file (CHURN also uses outlined display letters, which we never do).

**Newest items by date (all already counted in the playbook, though it named none of the UI and only 13 of the 177
shaders):** components dated Dec 5 (Slide to Confirm, Time
Stack, Tilted Wall, Photo Globe, Tile Flip, Dock Gallery, Toast Stack, Deal Deck, Holo Card, Crate Carousel, Split-Flap
Gallery, Wallet Stack); UI: six dashboards dated Dec 7 (Sunroom, Cantor, Marais, Quayline, Apsida, Ternwind) and three
phone apps dated Dec 4 (Narrows, Tempra, Palpal), the only nine items flagged "new" on the site; sections dated Dec 2
(Cetus, Hark, Afloat); shaders dated Dec 2 (five Orbs colourways: Ruby, Neon, Lilac, Glacier, Citrine; the other 172
date from Nov 24 and Sep 17). Access flags in the public data: all 371 items offer a prompt to paying members (components, UI and
shaders are "pro", 30 of the 31 sections "paid", 1 free); only Service Cards and the nine new UI also offer source code.
No prompt or code text is in the public pages. Irrelevant to us: we rebuild, we never copy.

**Category counts now:**
- Components: Card 58, 3D 27, Button 20, Input 10, Background 10, Navigation 6, Text 5, Loader 4.
- Sections: Footer 20, Features 4, Contact 4, CTA 2, Pricing 1.
- UI: Dashboard 10, Finance 4, Health 3, Commerce 2, Property 1, Projects 1, People 1, Media 1.
- Shaders: Gradient 31, Grain 21, 3D 15, Halftone 15, Lines 15, Light 10, Metal 10, Aurora 10, Pattern 10, Voronoi 10,
  Swirl 10, Glass 5, ASCII 5, Dither 5, Flame 5. (The playbook's family list skipped **Flame** entirely.)

### A1. Sections the playbook never covered one by one (16 + the 2 it only named)
All 18 are the Sep 14 stills. One line each, then what it means for us.

| Section | What it is | For us |
|---|---|---|
| Hill Country (CTA) | Photo of rolling green hills, 2-line headline "Ready to Run Green Infrastructure as One [leaf glyph] Network?", one button, a horizontal nav bar, a huge wordmark cropped by the bottom edge | The inline glyph in a headline = our inline demo chip (top 20, #1). Never crop the wordmark |
| Meadow Capture (CTA) | Photo of a mountain meadow under heavy cloud, centred 2-line line, glass email pill, 3 link columns along the bottom | Good pattern for a photo CTA band. No glass blur on phones |
| Portfolio Close (Footer) | Dark finance footer, "Grow What You've Built" with an italic serif accent, newsletter panel with a lime button, link columns, enormous "Quenroth®" over a blurred grass strip, cropped | Layout fine; the wordmark must be whole |
| Dune Card (Footer) | White footer card floating over an illustrated orange dune field with a truck | Illustration: no |
| River Valley (Footer) | Cream bar over an illustrated river valley, serif ghost wordmark, copyright pill | Illustration + ghost text: no |
| Fog Forest (Footer) | Illustrated fire tower over misty conifers, 3 link columns | Illustration: no |
| Loom Footer (Footer) | Terracotta, cream card (wordmark, newsletter, 4 columns), illustrated monument skyline | Illustration: no |
| Wordmark Bleed (Footer) | Black studio footer, 4 tight columns, giant green wordmark running off the bottom | Our live phone home already borrowed this (v519: a giant navy ZIMAN bleeding off the bottom). For /update2 keep the wordmark whole (see #11) |
| Snow Summit (Footer) | Navy footer whose top edge is an illustrated snowy range, 4-column grid, oval badge | Illustration: no |
| Service Bento (Features) | "How I Can Help": one rounded dark panel holding an asymmetric 5-card bento, each card with a chrome 3D object (pen, laptop, cubes, palette, map pin) | Bento layout yes; swap the 3D objects for real screenshots or data readouts |
| Render Grid (Features) | "Every part of this earns its place" + italic serif clause; 3 + 2 dark cards each headed by a moody 3D render | Grid yes, renders no |
| Ledger Bento (Features) | Near-black warmed by an amber glow; 4 panels: avatar constellation round an orange icon, icon rail, transaction list, P&L bar chart with a floating callout | The warm-glow data-panel look suits the build console (#5). No fake avatars or money |
| Lime Metrics (Features) | "Smarter Systems, Backed by Real Numbers" (two lime words); 3 cards each with its own chart (bars, donut, stepped area), first card solid lime | Only with numbers we really measure |
| Studio Enquiry (Contact) | Ghost "Get In Touch" behind a promise list with checks, a compact form, 3 bordered contact tiles | Layout fine; ghost text not allowed |
| Contact Column (Contact) | "Say hello." over a faint dotted grid, a right column of Mail / Phone / Studio / Follow lit by a soft colour bloom, "Tell us what you're making." | Clean and techy. We only have email + Get started, so use those |
| Signal Form (Contact) | Pill navbar, outsized ghost "CONTACT", thin circuit-trace lines in the top corners, green corner glow, glass message panel, 3 contact rows | Circuit lines + corner glow are good tech graphics; ghost word not allowed |
| Route Booking (Contact) | Light 7-field booking form beside a tall photo card, 3 contact tiles | Not our use |
| Tier Cards (Pricing) | Deep blue, ghost "Pricing" behind 3 glass plan cards, middle card lit blue, ticked lists, white pill buttons, a billed-yearly toggle, a blue planet-like glow at the foot | Used in #9 (no ghost word, no yearly toggle: we are paid once) |

The 13 moving footers the playbook did cover (Cetus, Hark, Afloat, Umbra, Nocturna, Salar, Manis, Marble Desert,
Sienna Bridge, Drop a Line, Cosmos Dusk, Bean Bag Nap, Lighthouse Toile) were re-watched: they are all "one full-bleed
scene + link columns in the sky + one live detail". The scenes are AI paintings, clay figures, engravings or animals
(not for us). What carries over: the live counter pill (Hark's live listening counter, Manis's live
"threats turned away" counter), Salar's live latency chips, Umbra's agent log and dot-matrix wordmark, Drop a Line's inspect mode (#7, #11).

### A2. UI (all 23; the playbook named none of them)
**The 9 newest, the only items flagged "new" on the site: six 3D consoles (Dec 7) and three phone apps (Dec 4).**

| UI | What it is | For us |
|---|---|---|
| Cantor (Dashboard) | AI-lab console for a model in training, shown on a graphite monitor over purple haze. Top bar: run pill "Lark-34B", step progress bar, ETA, "Checkpoint now" / Pause. Panels with mono caps labels: RUN STATE (48,000-particle core you scrub), LOSS (curve with an annotated spike "rolled back to ckpt 144k"), EVALS (5 sparklines with deltas), EVENTS (log with status icons and a "Drain node" action), GPU HALL (isometric bars), DATA MIXTURE (stacked area), CLUSTER VITALS (47.2% ring, power, energy) | **Yes for the UI language** (#5). The particle core and isometric hall are generated objects: no |
| Apsida (Dashboard) | Light clay mission-ops console for 24 satellites: clock pill "MET 412d 06:17:09 · Next AOS · Svalbard 01:25" (a live countdown), Live / Replay switch, satellites as numbered ring buttons with battery arcs, telemetry tiles in mono digits + units, a polar sky plot, next-contacts list, a ground-contacts timeline with a red NOW playhead, a DOWNLINK picture that scans in line by line with a dotted progress bar and "verified", an anomaly card with a sparkline and Snooze / Acknowledge | **Yes**: countdown pill, timeline playhead, line-by-line downlink of a real screenshot (#5). The clay 3D globe: no |
| Quayline (Dashboard) | Container-terminal control window in dark glass floating in a dim loft (a real-looking interior with window light); 3D yard, bay plan, gate lanes, moves per hour, a shift clock you scrub from day to sodium night | **Yes for "glass console over a real photo"** (#5). 3D yard: no |
| Ternwind (Dashboard) | Offshore wind ops over a 3D sea at dusk with a glass HUD: output gauge, component health, wind rose, crew schedule | HUD panels yes, 3D sea no |
| Marais (Dashboard) | Salt-works console on a rose-gold tablet over a 3D aerial map of salt pans | Device frame + map idea only |
| Sunroom (Dashboard) | Home solar planner: a 3D cut-away house pops up from a clay slab, drag the sun across the sky | 3D house: no |
| Narrows (Health, phone) | Breathwork app in a phone frame centred on cream; shader canyon light; serif italic titles ("Slow Light", "Night Wall") | Idea: show our demos RUNNING in a phone frame (real recordings) to prove mobile quality |
| Tempra (Health, phone) | Mood check-in as weather with a 3D fur creature on a slider | No (3D character) |
| Palpal (Commerce, phone) | Food-delivery app in a phone frame; a 3D octopus arm pulls to refresh | No (3D object); phone-frame idea only |

**The 14 flat dashboards (Sep 15), near-static, light, Dribbble-style, all fake data:** Commerce Analytics (metrics,
histogram with floating tooltip, conversion dial, orders table), Property Portfolio (sage sidebar, area chart, dial),
Project Roadmap (lime, date carousel, roadmap tracks), Dark Wallet (lime balance, fanned cards, donut), Banking Home
(periwinkle card, gauge), People Directory (hiring funnel, dotted attendance matrix), Wallet Overview (currency switch,
rewards panel), Finance Desk (tiles, growth ring, nested circles), Gallery Storefront (digital-art market), Health
Tracker (vitals, scoring dial, histogram), Client Desk (icon rail, bubble chart), Widget Board (12 widgets), Workspace
Hub (big search, week schedule), Sales Console (segmented arc dial). For us: generic; only the tile vocabulary
(metric tile, arc dial, dotted matrix, histogram with a floating tooltip) is useful, and only with real numbers.

### A3. Shaders (the playbook read the names; now every one was looked at)
The family-by-family verdict is part (c). Two corrections to the playbook: the **Flame** family (5) exists and was
missing from its list, and several families it called "all abstract = allowed" read as objects once seen in motion
(Eclipse discs, 3D orbs and ooze, chrome tubes, ring tunnels, a dithered moon).

### A4. Components
All 140 were already named in the playbook, but about 90 only as a word in a long list. The 56 re-watched in this pass
were chosen for an IT/tech agency home: navigation, buttons, cards, loaders, backgrounds, pricing, process and anything
that can show our real demos. Their notes are folded into part (b). The full current inventory is in the appendix.

---

## (b) The top 20 for our home page, ranked

Ranked by: (1) it shows OUR real work with sharp images (our demos are our best imagery), (2) it reads as a futuristic
IT/tech company (instrument UI, mono readouts, light on lines, glass, grids), (3) it can be rebuilt inside the house
rules, (4) it has a calm phone version, (5) cost. Cost uses the template file's scale: **S** = under half a day, **M** =
about a day, **L** = two to three days, plus page weight.

**Rules that apply to all 20 (not repeated below):**
- Engine: playbook 5.0. One rAF loop that sleeps when nothing moves, measure once (load, resize, fonts), only
  `transform`/`opacity` per frame (always on phones), `will-change` only while moving, IntersectionObserver pauses
  anything off screen, reduced motion = final state with no pinning. The opening stage carries `data-stop`.
- Text: every word on the page is simply there at full strength. Text never fades, slides in on reveal, blurs or
  types on. When content changes (a menu, a word in a pinned stage), it swaps at once while the shape around it moves.
  No ghost (low-opacity) words, no outlined letters, letter-spacing >= 0, nothing cut off. Mono labels in IBM Plex
  Mono at 12 px or more. Every icon dead centre in its circle (`display:grid; place-items:center` on the circle,
  symmetric SVG viewBox).
- Real facts only. What we can say: Starter, 1 page, $284 once; Professional, 2-3 pages, $568 once; Premium, 4-7 pages,
  $994 once; money-back guarantee; three rounds of refinement; paid once, no monthly build fee; Care Plan $48/month
  (1 change request a month, about 30 min); process "01 Send a brief / 02 See it, shape it / 03 Go live"; one real
  review (5.0 on Whop: "Very Impressive work. Awesome turnaround time!", Moshe, Sports Culture); ryder@zimansites.com.
  Any other number must be measured from our own build by a script, never typed in.
- Images: our demos captured with Playwright at DPR 2 (2400 px wide for anything full-bleed, 1600 px for cards),
  phone captures at 390 x DPR 3, WebP q82, phone sources via `srcset`/`<picture>` (rule 5). Recordings of demos are
  allowed (MP4 + WebM, muted, playsinline, poster first).

| # | Rebuild for us | From Scrolltide | Cost |
|---|---|---|---|
| 1 | Demo chip in the headline opens to a full-screen recording (hero opening) | Zoom Reveal | M |
| 2 | Demo index: one full screen per demo, huge name, thumbnail slot | Scroll Index | M |
| 3 | Wall of work: our screenshots tilted in 3D behind the hero | Tilted Wall | S-M |
| 4 | Demo orbit: real site screens on a tilted glass ring | Orbit Showcase | L |
| 5 | Build console: a real demo shown as a mission-ops dashboard, real numbers | UI: Cantor, Apsida, Quayline | M-L |
| 6 | One morphing glass nav panel with live demo previews | Zenith, Morph Navbar | M |
| 7 | Blueprint mode: flip a real page to its measured structure | Blueprint, Drop a Line (inspect) | M |
| 8 | LED dot-matrix promise cards | Signal | S-M |
| 9 | Glass price cards + an itemised build ticket | Tier Cards, Receipt Printer | S-M |
| 10 | "How many pages?" dial that picks the package | Tuner | S |
| 11 | Closing CTA with a frosted contact card and a whole dot-matrix wordmark | Umbra, Drop a Line, Salar | M |
| 12 | Patch bay: the 3 real steps as instrument modules wired together | Live Patch | L |
| 13 | Dot-matrix progress for the loader and the form | Cairn | S |
| 14 | Departures board that flips between demos | Split-Flap Gallery, Tile Flip | M |
| 15 | Packages list where each row swings in its tier's demo | Hover List, Kiln | S |
| 16 | Three rounds as real versions stacked in depth | Time Stack | M |
| 17 | Lens switch for every segmented control | Glass Tabs | S |
| 18 | One button language: dot flood, ring, halo, sync groove | Fullstop, Glow Ring Button, Send Halo, Relay | S-M |
| 19 | Data lanes: light on lines behind a dark section | Light Cove | S-M |
| 20 | Warp through the work (desktop extra) | Image Tunnel | M |

### 1. Demo chip in the headline that opens to a full-screen recording (hero opening)
- **Source:** Zoom Reveal (Card, Oct 14).
- **What it does:** "North [a tiny rounded pill of footage] Light" sits in one line on white. Scrolling grows the pill
  into a full-bleed frame; the two words ride its left and right edges out of the screen; a "Begin the film" label sits
  at the end; scrolling up reverses it.
- **Why it reads premium/futuristic:** one move with a huge payoff, and the payoff is our real work at full screen. An
  inline media chip inside a headline is a current product-launch idiom, and it fits our opening rule exactly (one
  scroll to play, then the glide stops).
- **Rebuild (desktop):** headline with an inline `<span class="chip">` (inline-block, about 1.6em x 0.9em, radius
  0.45em) showing the poster of a real recording (Joule's opening, 6-8 s, 1920x1080, MP4 + WebM, about 2.5 MB, lazy).
  A separate fixed frame (100vw x 100vh, overflow hidden) holds the `<video muted playsinline loop>`. Stage = 220vh with
  a sticky 100vh pin. Measure the chip's rect once. `s = lerp(chipW / vw, 1, easeInOutCubic(seg(p, 0, .75)))`; frame
  `transform: translate(chip centre to screen centre) scale(s)` (uniform scale, frame aspect = viewport, the chip shows
  its centre crop); the left word `translateX(-(vw*s - chipW)/2)`, the right word the same positive, so they ride the
  edges; frame radius `calc(14px / s)` (one element, desktop only). The video starts when s passes 0.3. The "Open the
  Joule demo" button and a mono caption are simply present at the bottom of the pinned stage from the start (no
  slide-in). `data-stop` where s reaches 1.
- **Phone:** no pin. Headline with the chip (poster only), and directly under it a full-width 4:5 card playing a real
  phone recording of Joule (720x900, under 1 MB) or its 1170 px poster with tap to play. Reduced motion: poster frame.
- **Cost:** M. JS about 1.5 KB; one recording + poster. One transformed layer, safe.

### 2. Demo index: one full screen per demo
- **Source:** Scroll Index (Card, Oct 14).
- **What it does:** each project in turn takes the screen, its picture full-bleed and its name huge across the middle;
  a thin rounded vertical slot of stacked thumbnails passes through the word and marks your place.
- **Why:** every demo becomes a full-screen hero, which is literally "make the site as strong as the demos". Huge type
  + sharp full-bleed images + a precise little scrubber reads expensive and very "product".
- **Rebuild (desktop):** pinned stage, 5-7 segments of about 90vh (Joule, GRAIN, Aurel + 2-4 round-3 favourites).
  Layers: stacked full-bleed `<img>` (DPR-2 hero captures, 2400 px, darkened by a bottom gradient for contrast) that
  crossfade over 8% of each segment (images may fade); the name in solid white display type hard-swaps at the segment
  midpoint (no fade, no slide); the slot = a 64 px rounded column centred on the word holding N thumbnails, moved with
  `translateY(-i * thumbH)` (lerped), the active one ringed. Under the name: mono row (kind · package · pages, e.g.
  "STREETWEAR · PROFESSIONAL · 3 PAGES" for GRAIN, matching the labels already on the home), an "Open demo" pill and
  "02 / 07". Clicking a thumbnail scrolls to its segment.
- **Phone:** no pin: a vertical list of full-width cards (4:5 crop of each demo's PHONE layout, name over a bottom
  gradient, the mono row, the button). The current phone home already has a simple version of this list (v519): this
  is the sharper, bigger successor.
- **Cost:** M. JS about 2 KB; 7 x about 300 KB desktop images (lazy after the first) + 7 x about 180 KB phone.

### 3. Wall of work: our screenshots tilted in 3D behind the hero
- **Source:** Tilted Wall (3D, Dec 5).
- **What it does:** columns of pictures lean back in 3D and drift in alternate directions under a dark vignette; click
  one and it flies out of the wall, untilting, with a caption.
- **Why:** says "we have built a lot" with real work in one glance; depth + slow motion + darkness = premium. It is how
  product companies show app galleries.
- **Rebuild:** 6 columns x 6 cards of real captures (desktop and phone screenshots of our 21 demos, cards about 240 px
  wide, images 480-600 px, about 50 KB each). Container `perspective: 1800px`; wall `rotateX(30deg) rotateZ(-14deg)
  scale(1.15)`; each column holds its cards twice and runs a CSS keyframe `translateY(0 to -50%)`, 70-110 s linear,
  every other column reversed; a static radial-gradient vignette on top; the headline on a soft dark plate for
  contrast. Click (desktop only): FLIP the card into a fixed layer at the centre, untilted, with name + "Open demo";
  Esc closes. No pointer tilt.
- **Phone:** 3 columns, `rotateZ(-10deg)` only, 120 s, 3 x 5 cards at 360 px; if the 4x-throttle test drops frames,
  use one static pre-rendered WebP of the wall (1170 px, about 200 KB).
- **Cost:** S-M. Near zero JS (CSS animation). About 1.5 MB of thumbnails on desktop (reuse 18-20 unique images),
  about 0.5 MB on phones.

### 4. Demo orbit: real site screens on a tilted glass ring
- **Source:** Orbit Showcase (3D, Nov 3).
- **What it does:** website screens ride a tilted carousel ring on black, each card bent like a slice of wraparound
  glass; drag to throw it round, click a card to bring it to the front; the site's name bottom-left, "01 / 05"
  bottom-right, the front card outlined.
- **Why:** "websites floating in space" like visionOS windows: the most direct futuristic way to present web work,
  and the screens stay readable.
- **Rebuild:** CSS 3D: `.ring { transform-style: preserve-3d; transform: rotateX(-14deg) rotateZ(-8deg)
  rotateY(var(--a)) }`; 7-9 cards (16:10, about 520 px), card i at `rotateY(i * 360/N) translateZ(R)`. Fake the bend by
  building each card from 5 vertical strips (same background image, `background-position` offset per strip, each strip
  turned by its share of the arc and pushed to the circle). `backface-visibility: hidden`; far cards dimmed by an
  overlay whose opacity follows the angle. `--a` drifts (one turn per 80 s) + a scroll offset + drag with inertia
  (direct manipulation is fine; nothing tilts toward the pointer) + arrow keys. The caption and counter change when the
  front index changes. Click the front card = open the demo; click a side card = turn it to the front.
- **Phone:** a flat horizontal `scroll-snap` row of 84vw cards with the counter read from the scroll position. No 3D.
- **Cost:** L (strip bending and depth order need tuning). JS about 3 KB; 9 x 1600 px screenshots.
- **Note:** #2 and #4 do the same job. Pick one as the home's main showcase and use the other on Portfolio.

### 5. Build console: a real demo shown as a mission-ops dashboard
- **Source:** UI Cantor, Apsida and Quayline (Dashboard, Dec 7). Same family as the template file's "live instrument
  HUD with honest numbers" (#4 there): merge them.
- **What it does:** dense, calm ops consoles: mono caps panel labels, big tabular digits with units, sparklines with
  deltas, an event log with status icons and one action button, a ring gauge, a timeline with a red NOW playhead, a
  picture that scans in line by line with a dotted progress line and "verified", a top bar with a status pill, a
  progress bar and a countdown. Quayline floats the dark glass window over a real-looking dim interior photo.
- **Why:** this is the purest "IT company" visual language in the whole library: precision and engineering. And it can
  be 100% true if every number comes from our own build.
- **Rebuild:** a section "Inside a build" around one demo (Joule): a console window with a top bar (pill "JOULE ·
  PREMIUM · 7 PAGES", status chip "Live", a real local clock via `Intl.DateTimeFormat` updated once a second, "Open
  demo" button) and a CSS grid of panels (1px hairlines, 12-14 px radius, `rgba(14,16,22,.84)`): PAGES, PAGE WEIGHT
  (real KB per page), IMAGES (count + total), FONTS, ROUNDS (3-segment bar), BUILD LOG (5-6 real lines from our build),
  and DOWNLINK: the real hero screenshot revealed by a cover layer that steps `scaleY(1 to 0)` in 24 steps
  (transform, reads as a line scan) with a dotted progress line and "verified". A small build-time script measures the
  numbers and writes them into the page. Behind the window: a real dim workspace photo (Quayline idea; desk or loft at
  night, 2400 px, from Unsplash/Pexels) with a Grain Bloom glow (part c), or plain graphite.
- **Phone:** the same panels as a 2-column grid of compact cards, no window chrome, the scan runs once when visible,
  the clock stays. Nothing pinned.
- **Cost:** M-L (the measuring script is half of it). JS about 2.5 KB; 1 photo + 1 screenshot.

### 6. One morphing glass nav panel with live demo previews
- **Source:** Zenith (Navigation, Nov 14) and Morph Navbar (Navigation, Nov 6).
- **What it does:** a dark top nav where ONE glass panel changes size and position between menus and lines up under
  each trigger. Inside: a list (title + one line each) and a large preview picture that swaps per hovered item. Morph
  Navbar springs open from the pill-shaped nav itself into three panels (a picture reel, an accordion of cards, a
  gliding highlight).
- **Why:** the single morphing surface is the signature of high-end product sites, and the previews turn the menu into
  a showcase of our demos.
- **Rebuild:** keep the NAV cut from the live home; add menus "Work" (demo list + preview screenshot), "Pricing" (the 3
  packages with prices + the Care Plan line) and "Studio" (About, Ryder, Help, Legal). One panel element; measure each
  menu's size once; on open/switch animate its background layer with `transform: translateX(x) scale(w/W0, h/H0)`
  (FLIP, 280 ms, `cubic-bezier(.2,.8,.2,1)`); the new menu's content appears at once in its final place (Morph Navbar
  cross-blurs its content: we do not); only the preview image crossfades. Opens on hover with a 120 ms intent delay AND
  on click/Enter; Esc closes; focus moves into the panel; `aria-expanded`.
- **Phone:** the existing full-screen DRAWER (cut from the live home), 48 px rows, the 3 packages with prices. No morph.
- **Cost:** M. JS about 3 KB; reuses demo thumbnails (800 px).

### 7. Blueprint mode: flip a real page to its measured structure
- **Source:** Blueprint (Card, Nov 20): a drawing sheet with a Trace / Blueprint switch that turns white tracing paper
  into a navy blueprint, beside mono panels (rooms with areas, a % ring, a cost). Drop a Line (Footer, Nov 3): under the
  pointer its giant words show a designer's inspect mode, dashed boxes with coordinate tags and a glyph tag
  "D · U+0044 · 110, 82".
- **Why:** it shows the craft in one gesture: our sites are hand-built, and blueprint mode reveals the real grid, sizes
  and fonts like a developer tool. Zero borrowed imagery.
- **Rebuild:** a "Design | Blueprint" switch (#17) over a real demo hero (screenshot) or over a live section of our own
  page. Blueprint = a navy tint layer (opacity) + an SVG overlay of 1px white boxes around the real elements (nav, H1,
  buttons, images), with mono tags like "H1 · 96 PX · BRICOLAGE GROTESQUE", "GAP 24", "1440 x 900", "J · U+004A". The
  rectangles are measured from the real DOM (Playwright at 1440x900 for a demo, or `getBoundingClientRect` once for our
  own section). Box edges draw in with `scaleX`/`scaleY`; tags are simply on when the mode is on. It plays once when the
  section arrives (Design, Blueprint for 2 s, Design), then waits for the visitor. Hovering a box (on the element
  itself) highlights it; nothing follows the pointer.
- **Phone:** same switch (48 px), 5-6 boxes only, tags kept inside the frame (never cut off), tap to toggle.
- **Cost:** M (measuring included). JS about 2 KB; one 2400 px + one 1170 px screenshot.

### 8. LED dot-matrix promise cards
- **Source:** Signal (Card, Nov 10).
- **What it does:** three dark cards, each topped by a live LED dot-matrix panel (an orange comet you can pull off its
  orbit, green ripples, a purple spectrogram) under a crosshair; a mono header "● CH.01 · ORBIT 01 / 03", a short title
  ("Always in reach."), one line, and a mono footer ("RANGE 40 KM · DRIFT 0.2%").
- **Why:** LED matrices are hardware language: futuristic but warm. Three equal cards make a clean "why us" row.
- **Rebuild:** cards for real promises: "Hand-built. No templates.", "Three rounds of refinement.", "Money-back
  guarantee." (a 4th "Paid once." if the row needs it). Panel = canvas 2D, 28 x 18 rounded-square dots (6 px, 3 px gap),
  unlit at 8% alpha. Patterns are abstract data, not pictures: (1) a code caret blinking after a static `{ }` drawn in
  dots, (2) a 3-segment bar filling round 1, 2, 3 and resetting, (3) a check mark drawn dot by dot (the Cairn move) that
  holds. 24-30 fps, off-screen pause. Mono header "CH.01 · BUILD · 01 / 03", footer "PAID ONCE · NO MONTHLY BUILD FEE".
  No crosshair-follow, no pull interaction.
- **Phone:** cards stacked (or a 1.1-card snap row), canvas at DPR 1 and 20 fps; reduced motion = last frame.
- **Cost:** S-M. JS about 2 KB, no images.

### 9. Glass price cards + an itemised build ticket
- **Source:** Tier Cards (Pricing section, Sep 14) and Receipt Printer (Card, Nov 6: choosing a plan feeds a new thermal
  receipt with mono line items and the total). Same idea as the template file's "price builder with a running ticket"
  (#6 there): merge.
- **What it does:** three glass plan cards on deep blue, the middle one lit, ticked lists, white pill buttons; the
  receipt rewinds and reprints when you switch plan.
- **Why:** dark glass + one lit card is the premium SaaS pricing look; the ticket makes the price itemised and tangible.
- **Rebuild:** the REAL cards: Starter (1 page, $284 once: a single interactive page / introduces your business / gets
  people in touch), Professional (2-3 pages, $568 once: a home page / your services / a contact or booking page, lit),
  Premium (4-7 pages, $994 once: a full business site / services, about, gallery / pricing and more); under them
  "Money-back guarantee · Three rounds of refinement · Paid once, no monthly build fee". Buttons open the existing
  Get-started popup (POPUP from the live home). Light = a static radial gradient under the middle card. Build ticket (a
  paper-white mono panel beside the cards): "ZIMAN SITES · BUILD TICKET", pages, custom design, motion, mobile polish,
  refinement rounds 3, money-back guarantee, monthly build fee $0, TOTAL with odometer digits (playbook effect 12),
  and "+ Care Plan $48/month (optional)". Choosing a card "reprints": the ticket drops into its slot and comes back
  (translateY) with the new lines already in place. No printer illustration, handwriting, barcode, ghost "Pricing" or
  yearly toggle, and the cards never tilt toward the pointer (make-home.py already renames their "tier" class so they cannot).
- **Phone:** cards stacked full width, 48 px buttons, the ticket under the chosen card. No glass blur.
- **Cost:** S-M. JS about 1.5 KB.

### 10. "How many pages?" dial that picks the package
- **Source:** Tuner (Input, Nov 10).
- **What it does:** a ruler tick tape you fling like an FM dial; it coasts onto a station; a red needle with a rounded
  readout pill rolls its digits ("94.6"); "Between stations" under it.
- **Why:** a precise, physical control turns pricing into one thumb movement, and the number it shows is real.
- **Rebuild:** an `<input type="range" min="1" max="7">` underneath for access (`aria-valuetext` "3 pages, Professional,
  $568 once"). Visual: SVG tick tape (labels 1-7, quarter ticks) in a track, a centre needle with a "3 PAGES" pill,
  under it the package name and price in odometer digits and a "Choose Professional" button. Mapping: 1 = Starter
  $284; 2-3 = Professional $568; 4-7 = Premium $994. Desktop: drag with inertia + wheel + arrow keys, snapping to whole
  pages.
- **Phone:** the tape is a native `overflow-x: auto` row with `scroll-snap-type: x mandatory` (perfect under the thumb);
  the value is read from `scrollLeft` in a passive, rAF-throttled listener.
- **Cost:** S. JS about 1.5 KB.

### 11. Closing CTA with a frosted contact card and a whole dot-matrix wordmark
- **Source:** Umbra (Footer, Nov 24: "Hand the night shift to Umbra." with one orange word, two buttons, a mono agent
  log "Night shift · 3 agents running · 12:10", link columns, a giant dot-matrix wordmark across the foot), Drop a Line
  (Footer, Nov 3: light left half + a dark rounded right panel of drifting mesh light holding a frosted card "WRITE TO
  THE WORKSHOP · Replying today", an email with a Copy button and a newsletter field) and Salar (Footer, Nov 24: live
  per-region latency chips and "last write synced 2s ago").
- **Why:** it ends the page on an instrument panel; the LED wordmark reads like a lit sign on hardware.
- **Rebuild:** the live home's real copy "Let's build yours." + "Tell us about your business. We'll take it from
  there." + Get started / See pricing. Right: a dark rounded panel with Grain Bloom light (part c), holding a frosted
  card with ryder@zimansites.com and a Copy button (Clipboard API, "Copied" state), chips with real facts only ("Paid
  once", "Money-back guarantee", "3 rounds", "Care Plan $48/month") and a live local clock. No reply-time promise unless
  Ryder confirms one. Foot: ZIMAN SITES as an LED dot-matrix wordmark in our own 5 x 7 dot font (SVG or canvas, 6-8 px
  dots), every letter dot lit at full strength, the whole word visible (Umbra's is dim and cropped: ours is neither).
  A slow light band may pass over the UNLIT background dots only. Link columns = the FOOTER from the live home.
- **Phone:** stacked; the wordmark fitted to the width (measured once) with 3-4 px dots, static; a static gradient
  instead of the shader; 44 px link rows.
- **Cost:** M. JS about 2 KB.

### 12. Patch bay: the 3 real steps as instrument modules wired together
- **Source:** Live Patch (Card, Nov 20).
- **What it does:** a dark modular-synth board; modules (Oscillator / Envelope / Filter / Output) each with a graph, a
  huge readout with a unit ("349 Hz", "301 ms", "559 Hz", "-inf dB"), a mono sub-line, a knob and jacks; you pull a
  cable from one jack to another and the patched module blooms in its colour from the bottom; a top bar "PATCH 07 ·
  Copper Static", "120 BPM", "Clear patch".
- **Why:** maximum "engineered" feeling, and it carries our real process with real readouts.
- **Rebuild (desktop):** modules = "01 Send a brief", "02 See it, shape it", "03 Go live" (+ optional "Care Plan").
  Each: mono tag, a big readout ("1-7 PAGES", "3 ROUNDS", "PAID ONCE"; Care "$48/MO"), a small abstract SVG graph, an SVG
  knob (rotate transform), IN / OUT jacks. Scrolling patches cable by cable: one SVG cubic path from OUT to the next IN
  whose loose end eases along (one or two paths updated per frame), and on contact the module's foot glow (a gradient
  layer) goes from opacity 0 to 1. Visitors can also drag cables. All copy is visible the whole time.
- **Phone:** three module cards in a column joined by a static 2 px line; each foot glow switches on as its card
  enters (opacity only). No cables, no knobs.
- **Cost:** L. JS about 3 KB. Same visual family as #5: use one of the two as the home's "instrument" section and put the
  other on About / Pricing.

### 13. Dot-matrix progress for the loader and the form
- **Source:** Cairn (Loader, Nov 14).
- **What it does:** a frosted card over a misty valley photo: a dotted ring fills with a glowing head dot while a
  dot-matrix number ticks 10, 29, 43, 58, 73, 88; a stats row (2.7 GB saved · 51 MB/s · 0:46 left); at the end a check
  is drawn across the dot grid and the title becomes "Ready offline".
- **Why:** waiting becomes an instrument moment; dot-matrix digits are pure tech hardware. It also shows how to put UI
  on a real photo.
- **Rebuild:** (a) the page loader (LOADER from the live home) shows a dot-matrix percentage driven by REAL progress
  (above-the-fold images decoded / total, plus `document.fonts.ready`), never longer than the real load; the ring is 48
  dot spans toggling a class, the head dot rotates (transform), the end draws the check. (b) The Get-started form's
  sending state: same component bound to the real request (sending, then a check and "Sent"). Digits in our own 5 x 7
  dot font (CSS grid of spans).
- **Phone:** identical (small and cheap). Reduced motion: final state.
- **Cost:** S. JS about 1.5 KB.

### 14. Departures board that flips between demos
- **Source:** Split-Flap Gallery (Card, Dec 5) and Tile Flip (Card, Dec 5).
- **What it does:** a picture cut into tiles (6 x 2 or 8 x 6 with fine black gaps) turns over to the next picture in
  a wave; under it a split-flap board "OLIVE COURT 08:05", a numbered pager and round prev / pause / next buttons.
  (Tile Flip also raises a dome of tiles under the pointer: not for us.)
- **Why:** mechanical-digital display = transport and control-room tech; a compact way to cycle many demos.
- **Rebuild:** 6 x 3 tiles; each tile has two faces with the same screenshot as `background-image` and an offset
  `background-position`; flip = `rotateX(-180deg)` with a diagonal `transition-delay` (600 ms each, 25 ms apart),
  backfaces hidden, the next image decoded before the flip. The caption board shows name + kind in mono tiles and
  changes as ONE row flap (a single `rotateX` of the whole row), never letter by letter (house rule); only the digits
  of the "03 / 07" counter flip one by one (numbers, like an odometer). Autoplay 5 s, pauses on hover, focus and off
  screen; 44 px round buttons with centred icons.
- **Phone:** 4 x 2 tiles with the same logic, or a plain crossfade if the throttled test drops frames.
- **Cost:** M. JS about 2 KB; 7 x 1600 px screenshots.

### 15. Packages list where each row swings in its tier's demo
- **Source:** Hover List (Card, Oct 14) and Kiln (Card, Nov 13).
- **What it does:** big numbered rows; the hovered row opens taller with its description and swings its picture in
  from a steep angle to a slight lean; round arrow buttons. Kiln: tall picture cards; the chosen one widens to show its
  line and button while the others narrow to slivers, and the text never re-wraps.
- **Why:** big type + one moving real picture = editorial and confident.
- **Rebuild:** rows "01 Starter · 1 page · $284", "02 Professional · 2-3 pages · $568", "03 Premium · 4-7 pages · $994",
  "04 Care Plan · $48/month". Opening shows the real bullets at once and swings in that tier's demo screenshot (the
  live home already labels a Starter, a Professional and a Premium demo) from `rotate(-14deg) translateX(40px)` to
  `rotate(-3deg)`. Other rows stay at full strength (Hover List greys them out: we highlight the active row with a
  panel instead). Kiln's widening for a demo strip: absolutely placed cards, the active one revealed by a
  counter-translated clipping wrapper (playbook effect 13), text laid out at the open width.
- **Phone:** a tap accordion with the screenshot inside the open row, no swing; 56 px rows.
- **Cost:** S.

### 16. Three rounds as real versions stacked in depth
- **Source:** Time Stack (3D, Dec 5).
- **What it does:** dated pictures stacked into fog; scrolling brings the front card at you and it fades past; a rail
  of date ticks on the right with an orange marker.
- **Why:** depth + a date rail = a version-history interface, a perfect picture of our real promise "three rounds of
  refinement".
- **Rebuild:** 4 cards = Round 1, Round 2, Round 3, Live, each a REAL capture of one demo at that stage (from git
  history / the saved builds; label honestly, e.g. "GRAIN · ROUND 2"; skip this item if real captures can't be made).
  Perspective 1200px; cards at `translateZ(-i * 520px)`; scroll moves the wrapper in z; cards fade as they pass the
  camera (images only: keep every label on the rail, not on the cards, so no text ever fades). Rail = mono ticks
  ROUND 1 / 2 / 3 / LIVE with a marker moving by `translateY`.
- **Phone:** no pin: a horizontal snap row of the 4 cards with the rail as a progress line, or CSS sticky stacking.
- **Cost:** M (+ making the captures).

### 17. Lens switch for every segmented control
- **Source:** Glass Tabs (Navigation, Nov 6).
- **What it does:** a thick lens of liquid glass is the tab selection: it bends the track under its rim, throws
  rainbow glints, squashes, lands and wobbles between tabs.
- **Why:** tactile, OS-grade glass on small controls; tiny cost.
- **Rebuild:** a track pill + an indicator pill moved with `transform: translateX(x) scaleX(1.12 to 1)` on a springy
  curve (`cubic-bezier(.3,1.4,.5,1)`, 420 ms). Lens look: a top highlight gradient, a bottom inner shade, a 1px inner
  border, a faint static conic rainbow edge at 25%; desktop only `backdrop-filter: blur(4px) saturate(1.6)` on the small
  indicator. The selected label's colour switches at once. Use for Design / Blueprint (#7), Portfolio "All / Starter /
  Professional / Premium" and any two-way switch.
- **Phone:** the same without backdrop-filter, 44 px tall.
- **Cost:** S. CSS + about 0.5 KB JS.

### 18. One button language: dot flood, ring, halo, sync groove
- **Source:** Fullstop (Button, Nov 13), Glow Ring Button (Button, Aug 31), Send Halo (Button, Aug 31), Relay (Button,
  Nov 14).
- **What they do:** Fullstop: pill buttons whose label ends in a full stop; on hover the dot runs back through the words and floods
  the pill, label inverted. Glow Ring: an icon disc whose iridescent ring travels round it. Send Halo: a round arrow
  button whose halo brightens as the field fills. Relay: "Sync notes": the label rolls away into a groove that fills
  ("66 of 148"), then a check and "Synced".
- **Why:** micro-interactions are where "hand-built" shows; together they give the page one precise control language.
- **Rebuild:** primary CTA "Get started." with its dot: a circle span at the dot scales (transform) to cover the pill;
  inside it an inverted copy of the label sits exactly over the original and is revealed by the growing circle (both
  labels always at full strength). Round icon buttons (44-48 px) with SVG icons centred, a conic-gradient ring on a
  `::before` masked to 2 px (static mask) and rotated by transform (8 s, stopped for reduced motion). The Get-started
  form's submit: halo opacity follows form validity; on submit the Relay move (the label leaves through a one-line clip
  on click, a state change, not a scroll reveal), the groove is a `scaleX` bar bound to the real request, then a check
  and "Sent".
- **Phone:** `:active` states instead of hover, same sizes; a static ring if rotation costs frames.
- **Cost:** S-M, mostly CSS.

### 19. Data lanes: light on lines behind a dark section
- **Source:** Light Cove (Background, Oct 8).
- **What it does:** WebGL lanes of light pour down a wall, round a cove and run out across a mirrored floor toward
  you, pulses running along every lane, a soft bloom (blue with amber strands).
- **Why:** the most "futuristic infrastructure" picture in the library, and it is not an object: only light on lines.
- **Rebuild (no WebGL):** canvas 2D. Precompute about 110 lanes: a vertical segment (x spread over the middle 40% of the
  width) down to a bend, a quarter-ellipse, then a straight run fanning out to the bottom edge (perspective). Draw all
  lanes once at low alpha to an offscreen canvas; per frame draw only the pulses (short bright segments moving along
  each lane's length, `globalCompositeOperation = 'lighter'`), 30 fps, DPR at most 1.5, paused off screen. Use behind
  the build console (#5) or the CTA (#11) at 40-60% strength, never behind body text.
- **Phone:** the lanes drawn once, no pulses (or a 1170 px WebP). Reduced motion: static.
- **Cost:** S-M. JS about 2 KB.

### 20. Warp through the work (desktop extra)
- **Source:** Image Tunnel (3D, Oct 14). Close to the template file's #1 "screen tunnel": build one of the two.
- **What it does:** an endless CSS-3D corridor with pictures on all four walls and a fine wireframe, gliding toward
  you; "Keep walking" in the middle; click stops it, hold rushes ahead (it also turns toward the pointer: not for us).
- **Why:** hyperspace through our 21 demos: the "crazy" desktop moment, built from real work, with wireframe lines
  that read as tech.
- **Rebuild:** perspective 900px; 24-32 small cards (real screenshots, 480 px, 40-60 KB) placed on four walls at
  stepped depths; a wrapper moves in z with scroll (a short stage, about 150vh) plus a slow drift; cards wrap from back
  to front; fog = opacity by depth (images only); the wireframe = a few 1px rectangles at depth steps. The section
  heading in the middle is static and solid.
- **Phone:** skip it: a 2-row CSS marquee of screenshots, or nothing.
- **Cost:** M. About 1.2-1.6 MB of thumbnails, desktop only, lazy.

### Also worth keeping in mind (not in the 20)
- **Media Folder** (an OS folder springs out draggable media windows with title bars): a fun "desktop" way to show
  demos on Portfolio; phones get a horizontal row.
- **Contour Reveal** (a picture gives way through an edge-line drawing of itself, then frost, then colour): as
  "wireframe to live site" over a real screenshot (edge detection of our own capture is image processing, not a drawn
  picture). Overlaps #7.
- **Dither Lens / Lantern** (a real photo turns into ordered Bayer dots inside a zone that follows the pointer):
  rebuild as a timed or scroll-driven "scan band" crossing a real photo. Photo treatment, see part (c).
- **Parallax Row** (an uneven strip of frames, each picture sliding inside its own frame): cheap and phone-safe.
- **Depth Carousel** (coverflow whose side cards turn edge-on into slivers that dissolve into frosted glass): the most
  "tech" of the carousels if a carousel is needed.
- **Narrows / Palpal phone frames**: our demos playing inside a phone frame (real recordings) prove the mobile promise.
- **Wallet Stack** (passes showing only their header strips; tap one and it rises with its detail sheet): a compact
  phone way to show the 3 packages.
- **Contact Column / Signal Form** (sections): dotted grid, circuit-trace lines, corner glow as cheap tech graphics.

### Seen and rejected (and why)
- **Generated objects or 3D models:** Skein (a glowing fibre-optic cable bundle), Particle Globe, Photo Globe, Block
  Field, Scroll Key, Pip, Cookie Frog, Turtle Password, Brim, Cedro, Clutch, Bonbon, Noise Blobs, Element Cards, Liquid
  Carousel (a tilted liquid-glass lens), Service Bento / Render Grid / Service Cards (3D renders), the 3D cores of the
  UI consoles, Sunroom, Tempra, Palpal.
- **Pointer-following:** Holo Card, Dock Gallery, Eye Button, Image Trail, Mesh Flow, Mosaic Trail, Ember Carve, Grid
  Warp, Elastic Frame, Particle Text, Dither Lens and Lantern as built, Liquid Glass Button's chasing highlights,
  Helio's pointer fills, Volta's jelly swell, Tile Flip's dome, Image Tunnel's turn.
- **Text that blurs, fades or animates per letter/word:** Focus Reveal, Merci, Petal Dissolve, Intro Loader's
  word-by-word tagline, Team Roster's rolling letters, Stack Slider's letter swap, Showcase Card's blur-in, Morph
  Navbar's cross-blur, Split-Flap's alphabet clatter (we flip whole rows).
- **Ghost or cropped wordmarks:** Studio Enquiry, Signal Form, Tier Cards, River Valley (ghost); Hill Country,
  Portfolio Close, Wordmark Bleed, Umbra (cropped).
- **AI or painted imagery as the subject:** every moving footer scene (Cetus, Hark, Afloat, Nocturna, Manis, Marble
  Desert, Sienna Bridge, Cosmos Dusk, Bean Bag Nap, Lighthouse Toile), Mirage (an image-generator card), the
  illustrated footers (Dune Card, River Valley, Fog Forest, Loom Footer, Snow Summit), File Tree (botanical drawing).
- **Fake proof:** avatar stacks and "4.9 from 80+ product teams" (Drop a Line), invented metrics in every flat
  dashboard. Toast Stack as a review feed is out too: we have one real review.

### How they could fit on /update2 (a suggestion, not a spec)
- **Desktop:** nav (#6) · hero: demo chip (#1) over the wall of work (#3), optional data lanes (#19) · demo index (#2)
  or orbit (#4) · promise cards (#8) · build console (#5) with blueprint mode (#7, #17) · process as the patch bay (#12)
  or as 3 plain numbered steps · pricing: cards + ticket (#9) with the page dial (#10) and the packages list (#15) on
  Pricing · the one real review in a Signal-style card · closing CTA + LED wordmark (#11) with #13 for the send state.
  Extras if the page wants more "crazy": departures board (#14), time stack (#16), warp (#20). At most one live shader
  per screen and two per page.
- **Phone:** drawer · headline + chip + one recording card · 3-column calm wall (or static) · demo card list · stacked
  promise cards · console panels in 2 columns · 3 module cards · stacked prices + native snap dial · review · CTA with
  the fitted wordmark. Nothing pinned, transform/opacity only, 44 px+ targets.

---

## (c) Shaders as subtle backgrounds behind real photos

**How to use any of them:** abstract light or texture only, never the subject. Low contrast (they should take 20-30% of
the visual weight at most), one per screen, two per page. Behind photos and screenshots means around them (section
ground, panel ground, a band under a row of cards) or as a treatment of the photo itself, never covering a face or the
product. Canvas at half resolution, DPR at most 1.5 on desktop, 30 fps, stopped off screen and when the tab is hidden.
Phones get a CSS version or one static frame (rule 6). Several can be faked in CSS with zero per-frame cost (noted).

### Acceptable (seen in motion; they read as light, print or interface, not as objects)
1. **Grain: Bloom** (Cobalt Bloom, Violet Bloom, Aurora Bloom; Rose/Solar/Ember Bloom too warm for us). A soft glow
   rising from the bottom centre of black, slowly breathing, film grain on top. The best "launch page" glow behind a
   dark hero, the console window or the CTA panel. CSS version: two stacked radial gradients + a slow `scale` breathe
   (transform) + a static 4% grain PNG. Shader version: 2-3 gaussian blobs near the bottom edge, radius `+ sin(t*.2)`.
2. **Grain: Leak** (Cool Leak, Mono Leak; Gold Leak for one warm moment). A thin horizontal anamorphic light line
   drifting up and down through soft colour fields. A great section divider or a band behind a row of screenshots. CSS
   version: a 1-2 px gradient line plus a pre-blurred twin image, moved by `translateY`.
3. **Lines: Contour** (Blueprint Contour on navy, Contour mono with one orange line, Neon Contour, Paper Contour for a
   light section). Thin topographic iso-lines slowly reshaping, one line picked out in the accent colour. Reads as maps,
   radar, engineering: ideal behind the console, the blueprint mode or the process. Shader: iso-lines of fbm noise via
   `fract(n * k)` with `fwidth` for a hairline; phones: one static SVG/PNG frame. Keep it off the photos themselves.
4. **ASCII** (ASCII Flow green, Ice Terminal blue, Amber Terminal, Magenta Terminal; Paper ASCII for light). A grid of
   monospace glyphs whose density follows a flowing noise field: instant "terminal". Keep glyph alpha at 20% or less
   behind dark sections; or use it once as an ASCII print of one of our real screenshots. Build: canvas with a glyph
   atlas, 10-12 px cells (14 px on phones, 15 fps, or static).
5. **Pattern: Hex Scan / Mono Hex** (Matrix, Ember and Violet Hex are louder). A hex grid that stays dark until a
   diagonal band of light sweeps across it: a "security scan" look. CSS version: a static SVG hex pattern + a gradient
   band moved by `translateX`, fine on phones.
6. **Glass: Fluted** (Noir Glass, Dusk Glass, Ice Glass). Vertical reeded glass with light moving behind it. Best OVER a
   real photo as a treatment (a portrait or a workspace "behind reeded glass") or as a light panel behind cards. The
   CSS-only static version (playbook effect 32) costs nothing per frame.
7. **Aurora: curtains only** (Aurora Noir, Aurora Ice, Aurora Veil). Slow vertical soft bands of light. A calm ground
   for the CTA. CSS version: 3-4 blurred vertical gradient bars pre-rendered into one WebP, drifting with `translateX`.
8. **Gradient: dark meshes** (Graphite Mesh, Indigo Mesh, low-contrast Noir Mesh, Dusk Mesh). Fine and nearly free, but
   generic: use as the base colour field, not as a feature.

**Maybe, with care:** Silk lines (Arctic Silk, Mono Silk, Silk Lines: a band of fine parallel lines waving like a
signal; reads as a ribbon if too bright, so keep it thin and dim), Orbs (Glacier, Mono, Grain Orbs: soft blobs,
generic), Halftone dot-screen (Dot Screen, Halftone Mono, Night Halftone) and Dither (Handheld) only as a print
treatment of a real photo (playbook effects 18 and 33), never as a coloured marble background.

### Avoid
- **3D family (all 15):** Iris / Aqua / Chrome / Pearl / Ember Orb, Ooze / Acid / Candy / Chrome / Magma Ooze, Tunnel
  Warp / Ember / Ice / Matrix / Mono Tunnel. Spheres, blobs and ring tunnels are exactly the "generated objects" Ryder
  banned.
- **Metal (all 10):** Mercury, Cobalt Chrome, Molten Gold, Iridescent Mercury, Rose Mercury, Brushed Steel, Rose Chrome,
  Oil Slick, Chrome Melt, Chrome Gold. Liquid-metal 3D material; reads as AI wallpaper.
- **Light: Eclipse** (Total Eclipse, Blood Moon, Jade, Prism, Solar Eclipse): a black disc with a corona is a drawn
  object. **Light: Caustics** (all 5): busy water light that fights photos and text.
- **Aurora: Borealis** (all 5): includes a dark landscape silhouette, a generated scene.
- **Lines: Ribbons** (Heat, Chrome, Mint, Ocean, Sunset Ribbons): glossy 3D tubes.
- **Halftone: Moiré** (Acid, Blueprint, Paper, Rose Moiré, Moiré Rings): radial starbursts and rings, optical-illusion
  loud. Coloured halftone marbles (Ember, Riso, Sage, Sun, Tide, Cyan, Forest) are too busy as grounds.
- **Dither:** Dither Moon (a sphere), Blush Ripple and Dither Ripple (concentric target rings), Bayer Drift (loud
  orange/blue flow).
- **Voronoi (all 10):** bubbly stained-glass cells, organic and "generated".
- **Swirl (all 10):** psychedelic candy swirls.
- **Flame (all 5):** fire reads as an effect or object, never as tech.
- **Pastel meshes and flows** (Candy, Citrus, Sorbet, Blush, Arctic, Digital Lavender, Matcha, Mint Haze, Sunset,
  Ocean, Sage, Plum, Rust, Mocha, Neon, Lagoon, Orchid Mesh, Silk Mesh and its Candy/Citrus versions; Ash, Cobalt,
  Jade, Magma, Orchid Flow; Ember Wash, Mesh Drift): fine technically, but the "AI startup" cliche and off-brand for a
  dark, futuristic page.

---

## Appendix: everything listed on scrolltide.co now (Dec 10, 00:02 UTC)

**Components (140)**
- Card (58): Tile Flip, Dock Gallery, Toast Stack, Deal Deck, Holo Card, Split-Flap Gallery, Wallet Stack, Blueprint,
  Night Window, Ridge Stretch, Hand-Wound, Volta, Mirage, Clutch, Kiln, Slosh Pots, Kisscut, Siesta, Bonbon, Helio,
  Signal, Midwater, Cedro, Skein, Receipt Printer, Crumple Reveal, Live Patch, Stack Slider, Tear Ticket, Element Cards,
  Fan Deck, Spotlight Carousel, Expanded Cards, Fan Carousel, Card Folder, Card Bookmark, Arc Carousel, Showcase Card,
  Hover List, Scroll Index, Parallax Row, Service Cards, Zoom Reveal, Media Folder, Halo Carousel, Photo Stack, Layer
  Carousel, Overlap Reel, Step Accordion, Step Path, Team Roster, Reveal Gallery, Contour Reveal, Elastic Frame, Liquid
  Carousel, Grainy Carousel, Post Carousel, Morph Pill Card
- 3D (27): Time Stack, Tilted Wall, Photo Globe, Crate Carousel, Parapet, Quarto, Pip, Trail Pamphlet, Arc Wave, Orbit
  Showcase, Flow Tunnel, Crumple Carousel, Pleated Strip, Scroll Key, Particle Globe, Carousel Ring, Media Gallery,
  Circular Slider, Tilt Carousel, Reel Slider, Image Tunnel, Block Field, Wave Gallery, Spiral Slider, DNA Carousel,
  Scroll 3D Slider, Depth Carousel
- Button (20): Slide to Confirm, Taffy, Focus Blinds, Match Strike, Relay, Lather, Fullstop, Side B, Glowcap, Lodestone,
  Ember & Tide, Ink Button, Lumen, Bonfire, Meniscus, Unfurl, Glow Ring Button, Send Halo, Eye Button, Liquid Glass
  Button
- Input (10): Selvedge, Myriad, Brim, Zoom Ring, Swish, Neon Stay, Tuner, Pour, Cookie Frog, Turtle Password
- Background (10): Lantern, Mesh Flow, Light Cove, Dither Lens, Image Trail, Ember Carve, Mosaic Trail, Noise Blobs,
  Fluted Glass, Marble Scroll
- Navigation (6): Zenith, Radish, Glass Tabs, Morph Navbar, File Tree, Hover Tabs
- Text (5): Merci, Focus Reveal, Particle Text, Petal Dissolve, Grid Warp
- Loader (4): Cairn, Fuse, Primer, Intro Loader

**Sections (31)**
- Footer (20): Cetus, Hark, Afloat, Umbra, Nocturna, Salar, Manis, Marble Desert, Sienna Bridge, Drop a Line, Cosmos
  Dusk, Bean Bag Nap, Lighthouse Toile, Portfolio Close, Dune Card, River Valley, Wordmark Bleed, Snow Summit, Fog
  Forest, Loom Footer
- Features (4): Service Bento, Render Grid, Ledger Bento, Lime Metrics
- Contact (4): Studio Enquiry, Contact Column, Signal Form, Route Booking
- CTA (2): Hill Country, Meadow Capture
- Pricing (1): Tier Cards

**UI (23)**
- Dashboard (10): Sunroom, Cantor, Marais, Quayline, Apsida, Ternwind, Client Desk, Widget Board, Workspace Hub, Sales
  Console
- Finance (4): Dark Wallet, Banking Home, Wallet Overview, Finance Desk
- Health (3): Narrows, Tempra, Health Tracker
- Commerce (2): Palpal, Commerce Analytics
- Property (1): Property Portfolio · Projects (1): Project Roadmap · People (1): People Directory · Media (1): Gallery
  Storefront

**Shaders (177)**
- Gradient (31): Silk Mesh, Candy Silk Mesh, Citrus Silk Mesh, Graphite Mesh, Lagoon Mesh, Orchid Mesh, Orchid Flow,
  Noir Mesh, Mint Haze, Sunset Mesh, Sorbet Mesh, Sage Mesh, Rust Mesh, Plum Mesh, Ocean Mesh, Neon Mesh, Mocha Mesh,
  Matcha Mesh, Digital Lavender, Indigo Mesh, Citrus Mesh, Candy Mesh, Blush Mesh, Arctic Mesh, Magma Flow, Jade Flow,
  Dusk Mesh, Cobalt Flow, Ash Flow, Mesh Drift, Ember Wash
- Grain (21): Ruby Orbs, Neon Orbs, Lilac Orbs, Glacier Orbs, Citrine Orbs, Ember Bloom, Light Leak, Grain Orbs, Aurora
  Bloom, Cool Leak, Ember Orbs, Cobalt Bloom, Gold Leak, Forest Orbs, Rose Bloom, Mono Leak, Mono Orbs, Solar Bloom,
  Rose Leak, Ocean Orbs, Violet Bloom
- 3D (15): Iris Orb, Tunnel Warp, Ooze, Aqua Orb, Ember Tunnel, Acid Ooze, Chrome Orb, Ice Tunnel, Candy Ooze, Ember
  Orb, Matrix Tunnel, Chrome Ooze, Pearl Orb, Mono Tunnel, Magma Ooze
- Halftone (15): Dot Screen, Moiré Rings, Ember Halftone, Acid Moiré, Night Halftone, Blueprint Moiré, Riso Halftone,
  Paper Moiré, Sage Halftone, Rose Moiré, Halftone Tide, Halftone Sun, Halftone Mono, Halftone Forest, Halftone Cyan
- Lines (15): Contour, Silk Lines, Heat Ribbons, Blueprint Contour, Arctic Silk, Chrome Ribbons, Moss Contour, Ember
  Silk, Mint Ribbons, Neon Contour, Gold Silk, Ocean Ribbons, Paper Contour, Mono Silk, Sunset Ribbons
- Light (10): Total Eclipse, Caustics, Blood Moon, Silver Caustics, Jade Eclipse, Rose Caustics, Prism Eclipse, Sun
  Caustics, Solar Eclipse, Violet Caustics
- Metal (10): Mercury, Cobalt Chrome, Molten Gold, Iridescent Mercury, Rose Mercury, Brushed Steel, Rose Chrome, Oil
  Slick, Chrome Melt, Chrome Gold
- Aurora (10): Borealis, Ice Borealis, Noir Borealis, Rose Borealis, Solar Borealis, Aurora Solar, Aurora Rose, Aurora
  Noir, Aurora Ice, Aurora Veil
- Pattern (10): Truchet Flow, Hex Scan, Gold Truchet, Ember Hex, Ice Truchet, Matrix Hex, Mint Truchet, Mono Hex, Neon
  Truchet, Violet Hex
- Voronoi (10): Voronoi Cells, Candy Cells, Mono Cells, Ocean Cells, Pastel Cells, Violet Cells, Slate Cells, Coral
  Cells, Amber Cells, Cell Tide
- Swirl (10): Swirl Gradient, Candy Swirl, Ember Swirl, Noir Swirl, Ocean Swirl, Tide Swirl, Rose Swirl, Mono Swirl,
  Citrus Swirl, Swirl Band
- Glass (5): Sunset Glass, Dusk Glass, Ice Glass, Mint Glass, Noir Glass
- ASCII (5): ASCII Flow, Amber Terminal, Ice Terminal, Magenta Terminal, Paper ASCII
- Dither (5): Bayer Drift, Blush Ripple, Handheld Dither, Dither Moon, Dither Ripple
- Flame (5): Viridian Flame, Violet Flame, Ash Flame, Azure Flame, Ember Flame

**Templates (184):** listed in `scrolltide-templates.md`.

## Where the frames are (scratchpad, may be cleared)
All under `/tmp/claude-0/s/041127703743/scratchpad/st-new-c/`:
- `work2/rw-00.jpg` to `work2/rw-09.jpg`: the 30 key components, 8 frames each (Zenith, Morph Navbar, Glass Tabs,
  Fullstop, Glow Ring Button, Send Halo, Relay, Signal, Live Patch, Helio, Skein, Split-Flap Gallery, Receipt Printer,
  Kiln, Hover List, Scroll Index, Step Accordion, Step Path, Zoom Reveal, Media Folder, Tile Flip, Orbit Showcase, Time
  Stack, Image Tunnel, Tilted Wall, Cairn, Intro Loader, Light Cove, Tuner, Wave Gallery).
- `work2/rwb-00.jpg` to `work2/rwb-02.jpg` and `work2/rwc-00.jpg`: 26 more components, 4 frames each.
- `work2/full-a.jpg`, `work2/full-b.jpg`, `work2/full-c.jpg`: full-size frames of Orbit Showcase, Signal, Live Patch,
  Drop a Line, Umbra, Cairn, Zenith, Split-Flap Gallery, Tilted Wall, Scroll Index, Image Tunnel, Light Cove.
- `work2/rw-sec.jpg` (Drop a Line, Umbra, Salar), `work2/sec-3.jpg` + `sheets/sec-static-a.jpg` +
  `sheets/sec-static-b.jpg` (the still sections), `sheets/sec-motion-a.jpg` + `sheets/sec-motion-b.jpg`.
- `work2/ui-new-a.jpg`, `work2/ui-new-b.jpg`, `work2/cantor-apsida-big.jpg`, `sheets/ui-flat-a.jpg`,
  `sheets/ui-flat-b.jpg` (UI).
- `work2/shgrid-00.jpg`, `work2/shgrid-01.jpg` (all 177 shaders), `work2/shcand-1.jpg` to `work2/shcand-4.jpg` (28 in
  motion), `work2/tpl-new.jpg` (CHURN, Diurne).
- Catalogue data: `raw-1210/*.json`; preview media: `vids/`.
