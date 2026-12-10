# update2 research: why the demos beat the home, and everything the home must keep

Research step for the new home at zimansites.com/update2 (Dec 10, 2026). Two parts:

- **Part 1:** why our demos outperform the current home, from screenshots and audits of the real pages.
- **Part 2:** a full, verbatim content inventory of the current home, the plumbing it depends on, and the true facts a new home can use.

Status: written by the research step and **not committed** (the orchestrator commits). Nothing else in the repo was changed.

**Evidence** (scratchpad, may be cleared; re-run the scripts to regenerate):
- Screenshots: `/tmp/claude-0/s/041127703743/scratchpad/demos-shots/<page>/1440-NN.png` and `390-NN.png`
- Contact sheets: `.../demos-shots/<page>/sheet-1440.jpg`, `sheet-390.jpg`
- Audits: `.../demos-shots/<page>/1440-audit.json`, `390-audit.json`
- Scripts: `/tmp/claude-0/s/041127703743/scratchpad/demos-scripts/`
  - `shoot.js`: screenshots plus audit
  - `runall.sh`: runs every page and viewport
  - `sheet.py`: contact sheets
  - `weigh.js`: phone page weight
  - `dump.py`: text, link and hook dump of an HTML file
- Pages: home, joule, grain, aurel, sentinel, ledgerline, halden.

Sources read:
- `MEMORY.md`, `CLAUDE.md`
- `clients/zs-redesign/make-home.py`, `clients/zs-redesign/home.html`
- `src/samples/zs-home.html`
- `assets/zs-home.css`, `zs-home.js`, `zs-home-m.js`, `zs-draft-page.js`, `smooth.js`, `zs-order.js`, `zs-pages.js`
- `build.py`, `clients/zs-redesign/make-drafts.py` (`pricing()`, `ALL`)
- `clients/zs-redesign/live/legal.html`, `help.html`
- `clients/portfolio-clients.json`
- `clients/newsamples/BRIEF*.md`, `SCROLLTIDE-PLAYBOOK.md`
- The six demo sources.

---

## 0. Short answer

1. **Each demo has one subject and one idea in the first second, made literal and carried to the footer.**
   - Aurel: an 86 dB meter falls to 21 dB.
   - GRAIN: a model stands in front of a word that splits open.
   - Sentinel: an incident replays on a T+ timecode.
   - Ledgerline: scrolling is days, and the line straightens.
   - Halden: photo strips snap into register on a drawing sheet.

   **The home has no subject except our own logo, built from generated blue voxels on a starfield.** That is now banned, and it is the "navy space" look Ryder already rejected.
2. **The demos use real photography or real-looking product UI. The home has no photograph at all.** Its only real images (our demo screenshots) are mid-page cards in 1200 px JPGs.
3. **The demos use a three-font system with normal tracking:**
   - a distinctive display face
   - an italic serif or mono accent
   - mono HUD labels

   Their h1 is 112-127 px at 1440, or a screen-wide wordmark. **The home is centred Inter Tight at 93.6 px, -0.032em, with gradient text.** That is 32 negative-tracking elements on desktop and 63 on phone.
4. **The demos frame everything like an instrument:** corner metadata, timecodes, scales, live clocks, registration marks. That is exactly the "futuristic IT/tech company" feeling Ryder asked for, and Sentinel is the clearest example. **The home has a "Hover over the ZS" chip.**
5. **Each demo opening is one pinned scene with a smooth.js stop right after the headline.** After it, numbered chapters alternate full-bleed visuals with calm reading. **The home pins about 300vh** for two headlines, four ticks and an empty voxel browser, and it has **no stop**.
6. **Demo interactions are about the product:**
   - Aurel: mode switch, battery scrub, pre-order card
   - Ledgerline: forecast toggles
   - GRAIN: lookbook counter

   **The home's interactions are toys:** push the ZS blocks, a rotating headline word, a fanned card deck. The site's best product control (the Pricing page's page slider and receipt printer) is not on the home.
7. **Phones:** the demos recompose for phones and scroll natively. **The home's phone version is a separate DOM** that has:
   - an overlapping rotating word
   - word-by-word light-up
   - fades
   - a footer about 2.5 screens tall
   - three.min.js (603 KB), downloaded but never run (`html.zh-no3d`)
8. **Rules:** the round-3 demos pass the type rules (0 negative tracking, 0 stroke, 0 gradient text). The home breaks rules 2, 3 and 4:
   - fades and light-ups
   - blend cursor on by default
   - voxel 3D

   Joule (the top Premium demo) also predates the rules, so do not copy its type or its 3D.
9. **Plumbing gotchas:**
   - The shared loader waits for every `<img>` and for a `zs:progress` 1 event, or `html.zs-no3d` (otherwise 9 s).
   - The custom cursor is on by default (Ryder, Dec 9), which conflicts with the update2 no-cursor rule.
   - build.py already publishes `src/samples/zs-update2.html` at /update2, but it does not inject `zs-steady`.
10. **Content:** every price and promise on the home is real and must be kept (section 2.22). Three things need fixing:
    - the stale Aurel description
    - the "Most popular" label, which needs Ryder's OK
    - em dashes in the live title and the Legal refund text

---

# Part 1: Why the demos outperform the current home

## 1.1 How it was checked

**Build and server:**
- `python3 build.py --theme mono` (exit 0, about 20 s) builds into `dist-mono/`.
- The server was `python3 -m http.server 8765`.

**Browser (Playwright, headless Chromium):**
- WebGL ran through SwiftShader.
- Fonts loaded through the proxy.
- **Desktop:** 1440x900, DPR 1.
- **Phone:** 390x844, DPR 2, isMobile, hasTouch.

**Each run:**
1. Shoot the loader.
2. Wait for `html.loading` to clear, then 3.2 s.
3. Run an audit:
   - fonts in use
   - h1/h2 metrics
   - elements with negative letter-spacing
   - text-stroke and gradient text
   - image file pixels vs CSS size
   - smooth.js stop points
   - canvases
   - console errors and failed requests
   - whether the custom cursor element exists
4. Take a screenshot every 0.75 viewport.

**Weight:** a second phone pass (`weigh.js`) summed the bytes for the first view and after scrolling to the end.

**Results** (0 console errors and 0 failed requests on every page):

| Page | Path | Desktop shots / height | Phone shots / height | Phone first-view weight (local + Google Fonts) |
|---|---|---|---|---|
| Current home | `/index.html` (= `src/samples/zs-home.html`) | 14 / 9069 px | 13 / 8136 px | **1149 KB + 95 KB**, of which 658 KB is scripts (three.min.js 603 KB, unused on phones) and 357 KB images |
| Joule (Premium) | `/samples/joule.html` | 16 / 10183 | 15 / 9350 | 719 + 140 (654 KB scripts: three.js) |
| GRAIN (Professional) | `/newsamples/grain.html` | 15 / 9675 | 10 / 6294 | 660 + 127 (600 KB images) |
| Aurel (Starter) | `/samples/aurel.html` | 18 / 11902 | 18 / 11384 | 225 + 339 (fonts 329 KB) |
| Sentinel (Professional) | `/newsamples/sentinel.html` | 21 / 13768 | 24 / 14814 | 187 + 143 |
| Ledgerline (Starter) | `/newsamples/ledgerline.html` | 22 / 14406 | 22 / 13808 | 90 + 154 (410 KB local after the full scroll) |
| Halden (Premium) | `/newsamples/halden.html` | 19 / 12250 | 19 / 11547 | 1403 + 123 (1334 KB images) |

**Typography and motion plumbing:**

| Page | Fonts in use | h1 at 1440 / 390 | Tracking | Negative-tracking elements (1440 / 390) | Gradient text | smooth.js stop (desktop / phone) | Canvas |
|---|---|---|---|---|---|---|---|
| Home | Inter Tight 400-900, IBM Plex Mono 500/600 | 93.6 px w700 / 50.7 px w800 | h1 -2.99 px (-.032em); phone h1 -.045em | **32 / 63** | yes: rotating word, "21", "ZIMAN" | **none** | `zh-gl` WebGL 1440x900 (phone: none, `zh-no3d`) |
| Joule | Unbounded 800/900, Inter 400-800, JetBrains Mono 500 | visible h2 "Dragon Fruit" 76.8 px Unbounded 900 uppercase (h1 is sr-only) | -.02 to -.025em | **31 / 31** | no, but "NO CRASH." is outlined | `.stage data-stop=".78" data-hold=".84"`: y 1203 / 870 | `jl-3d` WebGL |
| GRAIN | Big Shoulders Display 800/900, Archivo 400, IBM Plex Mono 400-600 | screen-wide "GRAIN" wordmark; h2 100.8-109 px / 56-64 px | normal | 0 / 0 | no | hero end: 900 / 844 | none (DOM + CSS) |
| Aurel | Syne 500-800, Newsreader 300/500 italic, Martian Mono 400/500 | 123.8 px Syne 700 / 50.7 px | normal | 0 / 0 | no | hero: 766 / 719 | shader over the photo (phone canvas 195x422 = 0.5x) |
| Sentinel | Big Shoulders Display 800/900, IBM Plex Sans 400/600, IBM Plex Mono 400-600 | 112.2 px uppercase / 62.5 px | normal (h2 +.005em) | 0 / 0 | no | INTRO share of the field: 414 / 371 | WebGL field 1440x900 |
| Ledgerline | Bricolage Grotesque 400-800, Instrument Serif 400 italic, Inter Tight 400-700 | 127 px Bricolage 700 / 62 px | normal | 0 / 0 | no | hero: 1035 / 844 | 2D "flow" canvas |
| Halden | Archivo variable 300-900, IBM Plex Mono 400/500 | 53.3 px headline in a note box + screen-wide extended "HALDEN" / 44.5 px | normal | 0 / 0 | no | hero: 765 / 549 | none |

Notes on the audit:
- The demo pages report `devicePixelRatio` 1.25 on the phone run. That is expected: build.py injects `#zs-steady`, which caps DPR at 1.25 on touch screens. Screenshots are still 780 px wide.
- For `srcset` images with `w` descriptors, Chrome reports a density-corrected `naturalWidth`, so the home cards' "1.06x" audit value is an artifact. The real numbers on the desktop home:
  - At DPR 1, the browser picks the 960 px file for a 662 px slot: 1.45x.
  - On a 2x screen, it picks the 1200 px `joule.jpg` for a 704 px slot: 1.7 device px per CSS px, so soft on retina.
- Phone frame rate at 4x CPU throttle was not measured in this step.

## 1.2 The current home, as shot

### Desktop (`demos-shots/home/1440-00` to `13`, sheet `home/sheet-1440.jpg`)

- **00 Hero.** A blue voxel "ZS" (three.js blocks) floats over a navy starfield with drifting dust.
  - Below it, a small chip reads "Hover over the ZS" (the HTML says "Tap the ZS"; zs-home.js swaps it on fine pointers).
  - The centred h1 reads "Websites people / come back to." The last line rotates through "remember." / "talk about." / "come back to." / "trust." in a blue gradient.
  - Then one line of small lede and two small pill buttons.
  - No photograph, no product, and no number bigger than body text.
  - The custom blend cursor is active (`html.has-cur`, `.blend-cursor` present).
- **01.** The ZS bursts into blocks that fly into an empty voxel "browser window". Mid-transition, the two hero buttons hang alone at the top of the screen.
- **02.** "Every site starts from a blank page." next to the empty voxel browser frame.
- **03-04.** "Then we build it, block by block." next to a voxel site mock, with four small numbered ticks. The step rail reads "01 · Blank page", "02 · Built by hand".
- **05-08.** "The top demo from each package."
  - This is the only real imagery on the page: screenshots of Joule, GRAIN and Aurel in a row that slides sideways as you scroll. Cards are cut at the screen edges mid-slide.
  - Then a "21 demo sites in all" deck card.
- **09-10.** Pricing:
  - three dark glass cards with small type
  - the Care Plan bar
  - a mono guarantee line with check marks
  - a "5.0" score with one review card
- **11-13.** The voxel ZS again behind "Let's build yours.", then the 4-column footer.

### Phone (`home/390-00` to `12`, sheet `home/sheet-390.jpg`, crop `home/crop-390-hero.png`)

- **00.** A small stack of tilted demo screenshots, with "GRAIN · Open demo →" under it (the caption follows the front card).
  - h1 "Websites / people / come back to." **Bug:** the outgoing rotating word ("talk about.") is still drawn behind the incoming one, and at -.045em the letters touch.
  - Then the lede, two buttons and a mono tape: "No templates", "Built by hand", "3D & motion", "Mobile first", "Paid once".
- **01.** The story sentence lights up word by word, with unlit words dimmed. Rule 2 bans this.
- **02-03.** Four stacked glass cards (01-04).
- **04-06.** Three numbered demo entries with 960 px shots, then a reel of seven small 480 px shots (not links). Then "21 demo sites in all, 7 per package" and "See all 21 demos".
- **06-09.** Pricing cards (one per screen), the Care Plan card, the guarantee line, the rating and the review.
- **10.** "Let's build yours." plus a giant gradient "ZIMAN" bleed.
- **10-12.** The footer, one column, about 2.5 screens tall. "Professional Website (2–3 pages)" wraps as "(2–" / "3 pages)".

### What the current home does badly

1. **Its subject is our logo, not what the customer buys.** The opening is a generated 3D object (rule 4 now bans these) on stars and glow. That is the look Ryder called "a 12 year old's wallpaper in 2020" (MEMORY, Dec 3 wallpapers: "no glow, no stars, no neon for Ziman Sites").
2. **No photography.** Our strongest asset, the demos, is a mid-page row of 1200 px JPG screenshots in 704 px slots. They are too soft on 2x screens and far below the new image rule (hero 2x, up to 2400 px, WebP q80-86).
3. **The idea does not carry.**
   - "Blank page, then block by block" is told twice with empty voxel frames.
   - After that, the page becomes generic sections (a demo row, pricing cards, a review) that have nothing to do with the voxel story.
   - There are no chapter numbers after the story's 01/02.
4. **Generic SaaS type:**
   - centred Inter Tight at 93.6 px
   - negative tracking everywhere: h1 -.032em, h2 -.03em, phone h1 -.045em, prices -.05em, bleed -.06em
   - gradient text on the rotating word, "21" and "ZIMAN"

   Every demo's display type is bigger and more distinctive.
5. **Text motion that breaks rule 2:**
   - the rotating word with blur and opacity
   - the hero text fading up (`zhUp`)
   - ticks fading in
   - cross-fades between story steps
   - word light-up on phones
   - `.rv` and `zm-rv` fade-ins on cards
6. **Pacing.** The story pins about 300vh for very little content. The home has no smooth.js stop (`stops: []`), so a wheel flick can carry through the ZS transition. By contrast, CLAUDE.md wants openings to "glide to a stop right after the animation". The demo row has no rest stops, which is right: Ryder "hated the pause" (v558).
7. **Interactions are decoration:**
   - hover or tap the ZS to push blocks (an exception Ryder once allowed, v468)
   - the rotating word
   - the deck fan

   None of them shows the product, the price or the process.
8. **The cursor.** The custom blend cursor is on by default on computers (Ryder asked for it on Dec 9, v556). It breaks update2 house rule 3 (no cursor changes).
9. **Phones get a second, buggier world.**
   - The separate `.zm` sections duplicate the copy.
   - The rotating word overlaps itself, and the story lights up word by word.
   - The footer runs about 2.5 screens.
   - The page downloads 603 KB of three.js it never runs.
10. **Proof is small and partly stale.**
    - The one real review is fine, and it is fetched live.
    - The Aurel card still describes the old Aurel ("one scroll brings the headphones up through the name...").
11. **Almost no tech-company signal.** There is no instrument framing, no live data, no large real numbers, and nothing that says "a studio that engineers websites".

## 1.3 The demos, one by one

### Joule: top Premium demo (`src/samples/joule.html`, `assets/joule.js`)

- **Concept:** energy as a charge. The can sits on a glowing charging dock: "FLAVOR 01 / 06", "CHARGE 100%". Each flavour turns the world its colour.
- **Opening (desktop, `joule/1440-00` to `02`):**
  - Procedural three.js r128 cans in an arc, with the active can on a lit dock.
  - Controls: arrows, flavour dots, "SCROLL TO DISCOVER".
  - Scrolling dives the can toward you. It lands on "01 / 06 · SPARKLING ENERGY / DRAGON FRUIT" with chips ("120 mg caffeine", "2 g sugar", "63 kJ a can") and two buttons ("Shop the 12-pack · $34", "Why Joule").
  - The stop is on `.stage[data-stop=".78"][data-hold=".84"]`, which sample2.js converts to `data-stop-y`.
- **Type:** Unbounded 800/900 uppercase, Inter body, JetBrains Mono labels. Tracking is -.02 to -.025em.
  - The benefit headlines are split into `.sw-word` spans that light up.
  - "ALL BUZZ. / NO CRASH." has an outlined second line.
  - Joule predates round 3 and breaks today's rules 2 and 4.
- **Imagery:** no photographs. Everything is the 3D can and coloured light.
- **Pacing (`1440-03` to `15`):**
  1. A pinned benefits chapter: the can turns at the side while a 4-icon rail steps through "Smooth lift. No crash." / "Just 2 g of sugar." / "Real fruit, real color." / "Electrolytes built in."
  2. A full-bleed pink "All buzz. No crash." with cans falling through the words.
  3. "Six flavors. Pick your charge." (six cans, "12-pack · $34").
  4. "Questions, answered." (6 FAQs).
  5. "First sip of every new flavor." (sign-up), then the footer.
  6. Throughout, a top demo strip: "Demo · This is a 7-page website, built by Ziman Sites for $994".
- **Phone (`joule/390-*`):**
  - The same scene, with the can centred and text in cards over it. At `390-05/06` the can shows through the card text.
  - The heaviest intro: three.js, 654 KB of scripts, and 5.1 s to settle in headless.
- **Take:**
  - the instrument chrome (corner brackets, "01 / 06", "CHARGE 100%")
  - controls as objects (dock, dots, dial)
  - one colour world
  - the numbered benefit rail
- **Leave:** the 3D object, the outlined text, the word light-up and the negative tracking.

### GRAIN: top Professional demo (`static/newsamples/grain.html`)

- **Concept:** the drop. "Drop 07 / Concrete Season", "11 pieces / no restocks", and a live countdown.
- **Opening (`grain/1440-00` to `02`):**
  - A concrete photo with a black-and-white model cut-out (`man.webp` 1400x1750, shown at 698 px = 2x) standing in front of a screen-wide acid "GRAIN" cut into two halves.
  - A slit line draws, and the halves part.
  - Mono HUD corners ("GRN.AW26.07", "Rotterdam / Porto", "Next drop --:--:--:--"), registration crosses, and the line "Heavy cotton. Cut in Porto. Gone when it's gone."
  - The pin is about 200vh. `hero.dataset.stopY = top + height - innerHeight`, re-measured through `hero.__refreshStop`.
- **Type:** Big Shoulders Display 800/900 uppercase, Archivo 400, IBM Plex Mono. Normal tracking. Palette: ink #0c0c0b, bone #e8e6df, acid #d4ff2a.
- **Imagery:** black-and-white editorial photos. The cut-out over the giant word gives real depth with no 3D.
- **Pacing:**
  1. Diagonal tape bands.
  2. An uppercase manifesto with acid highlights ("We make eleven pieces a season and then we stop.").
  3. A pinned sideways lookbook with an "01/07" counter.
  4. The product "The 640 Hood" with a size guide.
  5. A giant countdown ("Friday 18 December, 12:00 CET. The list gets the link ten minutes early.").
  6. A full-width wordmark footer.
- **Phone:**
  - Recomposed as a masthead: the word above, the model below, the bottom half parting downward.
  - Full-width buttons, and the lookbook becomes a native swipe row.
  - The shortest page of the six (6294 px).
- **Take:**
  - type and photo locked together
  - something alive in the first second (the countdown)
  - one accent colour
  - the counter UI
  - honest live data
- **Leave:** nothing breaks the rules. Note 600 KB of images on the phone's first view.

### Aurel: top Starter demo (`src/samples/aurel.html`)

- **Concept:** turn the city down, noise against quiet.
- **Opening (`aurel/1440-00`; full size viewed):**
  - A real commuter photo with headphones (`hero.webp` 1600x1067). A WebGL shader tears and jitters it ("loud").
  - Red noise tags sit around the head: "62 dB Turnstile", "81 dB Announcement", "96 dB Brakes, platform 4", "68 dB Air vent", "74 dB Crowd", "70 dB Someone else's call". The prompt reads "SCROLL TO SWITCH ON QUIET".
  - Scrolling grows a gold "quiet ring" from the head. The meter drops from "86 dB" to "21 dB" ("QUIET OFF" becomes "QUIET ON", "AT YOUR EAR"), the tags vanish, and the italic "down." turns gold.
  - Corner metadata: "AUREL ONE · OVER-EAR · NOISE CANCELLING", "EDITION 01 · SHIPS MARCH 2027", "RECORDED LIVE · 14TH ST PLATFORM · 08:12".
  - A gold "Pre-order $349" pill, and the lede "Aurel One hears the platform 48,000 times a second and answers every sound with its exact opposite. Pre-order Edition 01 for $349."
  - The stop is at the end of the hero.
- **Type:** Syne 700 at 123.8 px, with a Newsreader italic accent ("down.", "disappear", "enough.", "Forget it", "quiet.") and Martian Mono labels. Normal tracking.
- **Pacing (`1440-02` to `17`):**
  1. "01 · What quiet should feel like": a statement with inline photo pills.
  2. "02 · The build": "Built to disappear on your head.", a pinned exploded view with numbered callouts (headband, microphones, hinge, driver).
  3. "03 · Three ways to hear": "Let in exactly enough.", an Open / Focus / Sealed segment, a photo and spectrum bars ("8 % of the room gets in").
  4. "04 · Battery": "Charge it on Sunday. Forget it until the next one.", a week scrub from "Mon 12:00" with "57 h left" to "Sun 23:50" with "4 h left".
  5. "One finish, made properly: Soot."
  6. "The small print, large." (specs).
  7. "05 · Pre-order": "Reserve a pair of quiet.", a designed checkout card (pay in full $349 or hold with a $49 deposit, ship to, email, "Reserve my pair").
  8. "Before you ask." (FAQ), then a giant "AUREL." footer.
- **Phone (`aurel/390-00` to `17`):**
  - The ring is centred at the top, with the headline, meter and lede stacked below.
  - The shader canvas draws at half resolution (195x422 for 390x844).
  - Every chapter recomposes into one column, and the scrub and segment stay usable by thumb.
- **Take:**
  - the concept made literal by a live number (the dB meter)
  - HUD tags carrying real-looking data
  - numbered chapters with mono labels
  - controls as objects
  - the checkout as a designed card
- **Note:** the hero photo is only 1.11x at 1440 (soft on a 2x screen; the shader hides it). update2 must do better.

### Sentinel: Professional, cybersecurity (`static/newsamples/sentinel.html`). The most "futuristic IT/tech" of all.

- **Concept:** the night shift. One incident is replayed in real time.
- **Opening (`sentinel/1440-00` to `07`, full-size `1440-02`):**
  - Start state: a ridgeline field of network-traffic lines (abstract data in WebGL, not an object). Mono host labels: dc-01, fs-02, crm-db, hr-lt-022, fin-lt-014, print-2, vpn-edge.
  - Headline "THE NIGHT SHIFT FOR YOUR NETWORK.", with "MANAGED DETECTION AND RESPONSE · 24/7", "TALK TO AN ANALYST" and a phone line.
  - Scrolling plays "SCENARIO 01 · TUE 02:13 UTC":
    - A huge "T+ 00:02" counts to "00:47", with "WALL CLOCK 02:13:18 · ANALYSTS ON SHIFT 4".
    - A log fills line by line: "+00:00 DETECT Sign-in to fin-lt-014 from a country this user has never visited", "+00:04 FLAG Beaconing every 30 s to 203.0.113.44. Scored high.", "+00:11 LATERAL ...", then CONFIRM, ISOLATE, CONTAIN and REPORT.
    - An orange bracket locks onto the spike: "BEACON fin-lt-014 → 203.0.113.44 every 30 s".
    - A milestone rail runs along the bottom: "DETECT · 00S", "LATERAL · 11S", "CONFIRM · 19S", "ISOLATE · 31S", "CONTAIN · 38S", "REPORT · 47S".
    - The corner reads "UTC 00:05:46 / LINE OPEN".
  - The honest footnote: "An illustrative scenario showing how our playbooks run. Timings are an example, not a guarantee."
  - The stop sits at the INTRO share of the field (`field.__refreshStop`).
- **Type:** Big Shoulders Display 800 uppercase (112 px), IBM Plex Sans body, and IBM Plex Mono for every label and log line. Near-black, greys and one signal orange.
- **Imagery:** the data field, then black-and-white night-office photos (`nightdesk`, `analyst`, `windows`).
- **Pacing:**
  1. A manifesto with "pull the plug" in orange.
  2. "What we see at 02:13.": an ops console with event stream, signal bars, open cases and coverage counts, labelled "Demo data".
  3. "Six ways we stand watch.": six numbered service cards.
  4. "Every alert lands with a person.": photo plus four facts.
  5. "Watching in ten working days.": Connect / Tune / Watch, plus "From $11 per device / month".
  6. "Under attack right now?" with a huge phone number, then a giant "SENTINEL" footer.
- **Phone (`sentinel/390-*`):** the incident panel stacks on top with the big timecode, and the field and bracket sit below. Native scroll. The page is long (24 shots).
- **Take (this is the template for Ryder's tech feeling):**
  - a timeline told with a timecode, a log and a rail
  - product UI used as imagery
  - a palette of one signal colour on near-black
  - mono everywhere at a readable size
  - honest labels on illustrative data

### Ledgerline: Starter, fintech (`static/newsamples/ledgerline.html`)

- **Concept:** your cash, ninety days ahead. Scrolling is time.
- **Opening:**
  - Cream paper with contour "flow lines" on a 2D canvas that straighten as you scroll.
  - Floating transaction chips: "Card sales +$1,912", "Payroll −$14,800", "Invoice #1042 paid +$12,800", "Rent −$6,500".
  - Then a dashboard card ("Fernhill Bakery", "$21,640") slides in, and a ticker tape of amounts runs under the hero.
  - Headline "Your cash, / *ninety days* / ahead.", where the italic line is Instrument Serif in blue.
  - Lede "Ledgerline reads your bank, invoices and bills, then draws the next 90 days of your balance. A short week shows up as a date you can plan for, not a surprise on a Tuesday."
- **Type:** Bricolage Grotesque 700 at 127 px, Instrument Serif italic accent, Inter Tight body. Normal tracking.
- **Pacing:**
  1. "01 · The problem": a statement with inline amount pills.
  2. "02 · How money moves": a pinned forecast chart scrubbed by scroll, with a date and balance readout. It runs from "Wed 3 Mar" at $21,640 to "Sun 18 Apr" at $2,165 ("Under your floor"). Two toggles fix it, and it ends at "Sat 22 May" with $21,879.
  3. "03": rule cards (set-asides, bills, invoices, payroll).
  4. "04 · Who it's for": real photos of small-business owners.
  5. "05 · Pricing": Monthly/Yearly toggle, $0 / $29 / $79.
  6. "See your next ninety days by Friday.", then a giant "Ledgerline" footer.
- **Phone:** everything stacks. The chart stays a compact card with the readout under it, and the pricing cards stack.
- **Take:**
  - scroll mapped to a real quantity
  - the live readout
  - toggles that change the outcome
  - the light/dark rhythm
  - UI used as imagery

### Halden: Premium, architecture (`static/newsamples/halden.html`)

- **Concept:** the architect's drawing sheet.
- **Opening (`halden/1440-00`, full size viewed):**
  - "A-001 TITLE SHEET": a photo of a timber house cut into six strips "out of register", with column numbers 1-6, rows A-D and registration crosses. The screen-wide extended "HALDEN" letters are offset the same way.
  - Scrolling snaps strips and letters into register. On the phone, a stamp "IN REGISTER / APPROVED TO BUILD" lands.
  - Headline in a note box: "NOTE 01 · OSLO, SINCE 2009 / Quiet buildings for loud weather." The hint reads "OUT OF REGISTER. SCROLL".
  - A title block runs along the bottom: "PRACTICE Halden Arkitekter AS, architecture and interiors", "DRAWING House on the dunes, Lista. Completed 2023", "SCALE 1:200", "SHEET A-001", "TOLERANCE ± 12.4 mm" (falls to ± 0.0 mm), "OSLO, NOW 01:06:52", "DAYLIGHT TODAY 6 h 03 min".
- **Type:** Archivo variable (the extended wordmark plus a normal-width headline) and IBM Plex Mono labels, with one orange accent.
- **Pacing:**
  1. A manifesto with orange words.
  2. An index of work (rows with photos).
  3. "Hus Brekke. From the road to the joint.", pinned: a "1:500, 1:200, 1:100, 1:50, 1:20" scale readout while the photos move closer to the building.
  4. "How a building leaves this room.": stacked sheets (Stage 1-4 with sheet numbers, revision letters, duration, "you receive", scale and status).
  5. "Bring us a site.", then a footer laid out like a sheet index.
- **Phone:** the strips become vertical blocks under the headline, and the scale sequence becomes a stack of cards with the big scale number.
- **Take:**
  - the document metaphor (title block, sheet numbers, revisions), which maps naturally onto a web studio's spec sheet
  - the live scale number
  - stacked sheets for a process
- **Note:** the hero image is 1632x816 shown at 1356 px (1.2x), and the phone pulls 1.3 MB of images on the first view.

## 1.4 Synthesis: scorecard against our own Scrolltide playbook

The playbook is `clients/newsamples/SCROLLTIDE-PLAYBOOK.md`, section "what makes heroes attractive". Its weaknesses to beat: phones, cursor dependence, weight, sameness or an AI look, fake proof, pacing.

| Pattern | Current home | Joule | GRAIN | Aurel | Sentinel | Ledgerline | Halden |
|---|---|---|---|---|---|---|---|
| One dominant subject in the first second | our logo (voxel ZS) | can on dock | model over the word | head in the ring | spike in the field | headline + lines | house in strips |
| Type interacts with the subject | no | partly (cans through words, later) | yes (word splits behind model) | yes (ring, gold italic) | partly (bracket, labels lock on) | partly (lines straighten under it) | yes (letters out of register) |
| One idea carried to the end | no | yes (charge, flavours) | yes (drop, countdown) | yes (quiet: dB, modes, battery) | yes (night shift: timecode, console, line open) | yes (90 days: scroll = time) | yes (sheets, scales, stages) |
| A real number in the hero | "From $284" in small body text | 01 / 06, 100%, 120 mg | Drop 07, 11 pieces, countdown | 86 → 21 dB, $349 | T+ 00:11, 02:13:18, 4 on shift | $21,640 + chip amounts | 1:200, ± 12.4 mm, live time |
| Instrument framing (mono corners, marks, rails) | minimal (chip, 01/02 steps) | yes | yes | yes | yes, strongest | light | yes |
| 2-3 colour palette | navy + gradient blue + white, stars | black + flavour | ink, bone, acid | ink, sand, gold | near-black, grey, orange | cream, ink, blue | paper, ink, orange |
| Display + accent + mono trio | Inter Tight + Plex Mono (gradient as accent) | Unbounded + Inter + JetBrains Mono | Big Shoulders + Archivo + Plex Mono | Syne + Newsreader italic + Martian Mono | Big Shoulders + Plex Sans + Plex Mono | Bricolage + Instrument Serif italic + Inter Tight | Archivo extended + Plex Mono |
| Controls as objects | ZS toy, deck fan | dock arrows, dots, dial | counter, size guide | segment, scrub, order card | console tabs | toggles, Monthly/Yearly | scale readout, index |
| Numbered chapters | story only (01/02) | benefits 01-04 | 01-03 | 01-05 | numbered sections | 01-05 | sheet numbers A-001... |
| Real photography | none (screenshots only) | none (3D) | black-and-white editorial | documentary | black-and-white night office | small-business owners | architecture |
| Stop right after the opening | **none** | yes | yes | yes | yes | yes | yes |
| Phone designed, not shrunk | separate DOM with bugs | partly (cards over can) | yes | yes | yes | yes | yes |
| Type rules (no negative tracking, stroke, gradient, fades) | **fails** | **fails** | passes | passes | passes | passes | passes |

**What the demos have in common, and the home lacks:**
1. **A true concept made literal.** The opening turns one sentence into a mechanism: quiet into a meter, a drop into a countdown, a night shift into a timecode, ninety days into a scroll, approval into register.
2. **Real material.** Real photography or believable product UI fills the screen, with depth from layering (cut-out over type, photo strips, data over photo), not from 3D objects.
3. **A strong type system.** Big display type in a distinctive face, one italic or mono accent, mono labels everywhere, normal tracking.
4. **Instrument chrome.** Corner metadata, live clocks and timecodes, scales and tolerances, registration crosses, milestone rails. This is the "futuristic tech" look done without stars or neon.
5. **Rhythm.** One pinned opening, a stop, then numbered chapters that alternate a full-bleed visual with a calm reading section, ending on a giant wordmark.
6. **Phones are their own composition.** Same idea, recomposed, native scroll, no long pins.

## 1.5 Implications for update2

These are derived from the evidence. They are not a design decision.

- **Make our demos the photography.**
  - Capture fresh 2x screenshots of the top demos (desktop 1440x900 at DPR 2 gives 2880x1800, cap 2400 wide; phone 390x844 at DPR 3) and save them as WebP q80-86 with srcset 960/1440/1920/2400.
  - Crop them like photographs (GRAIN's model, Aurel's ring, Sentinel's timecode) instead of showing small cards.
  - The existing `assets/shots/<slug>.jpg` are only 1200x750 (and `-960`, `-480`), which is too small for a hero.
  - Licensed real photos (Unsplash or Pexels free licence, per BRIEF.md) are an option for atmosphere. Never use generated objects.
- **Pick one true concept and carry it from hero to footer.** Every candidate below uses only real facts:
  - **Build log / console (Sentinel's system).**
    - A timeline of how an order runs: paid once, then 01 Initial concept, 02 Second iteration, 03 Final delivery, with "You reply within 72h" gates.
    - The rail ends at "Delivered on time, or a full refund" (one month from the order date).
    - Label it as an illustration, as Sentinel does.
  - **Screens wall.** A control-room grid of the 21 real demo screens, each with mono labels (name, package, pages, price). Scrolling pulls Joule, then GRAIN, then Aurel to full screen.
  - **Spec sheet (Halden's system).**
    - The home as sheet "ZS-001", with a title block: studio, founded 12 Nov 2026, demos 21, packages 3, paid once, delivery within one month.
    - Demo screenshots snap into register.
- **Type:**
  - a condensed or grotesque display face at 112 px or more (or a screen-wide wordmark) at 1440
  - an italic serif or mono accent
  - IBM Plex Mono labels at 11-12 px or more
  - tracking at 0 or above, line-height at 1 or above
  - no gradient text, no stroke
  - no fades, light-ups or per-letter or per-word staggers
- **Something alive within a second, without moving text:** a ticking timecode or local clock, a scanning rail, a progress readout.
- **One pinned opening** (about 200-220vh on desktop) with `data-stop-y` set right when the headline is fully in. After it, chapters run 01 to 0N. **No rest stops in the work row.**
- **Bring the product control to the home:** the Pricing page's 1-7 page slider picks the package. **Keep every Whop link and `data-start`.**
- **Phones:**
  - a separate calm composition inside the same DOM (avoid a second copy of the text when possible)
  - native scroll, no pins taller than one screen
  - no WebGL and no three.js download
  - transform and opacity only
  - tap targets of 44 px or more
  - a compact two-column footer
- **Budget about 1.6 MB of images** (the demos' cap). The shared loader downloads every `<img>` before it lifts on the first visit (section 1.6, Loader).
- **Proof stays honest:**
  - the live Whop rating and count
  - the one real review
  - real client names only from `portfolio-clients.json` (2 complete, 4 in progress)
- **Banned on update2:**
  - voxels or any three.js object
  - stars, glow and neon
  - the blend cursor
  - word light-up and rotating words with blur
  - negative tracking
  - "✓" characters (use drawn icons, exactly centred)

## 1.6 Shared plumbing the new home must keep working

### Build and routing
- **The source file is `src/samples/zs-update2.html`.**
  - build.py (about lines 637-645) writes it to `<dist>/update2.html` (zimansites.com/update2).
  - It rewrites `/samples/zs-*` links to live paths (`LINKS(LSWAP)`) and `href="/samples/zs-update2"` to `/update2`.
  - It appends the order modal with `with_order(html, "/")`.
  - **It does not add the SEO head**, so the page must carry its own `<meta name="robots" content="noindex">`, title, description and theme-color.
- **Generator.** Follow `clients/zs-redesign/make-home.py`: `cut()` the shared blocks out of the live `src/samples/zs-home.html` ([[LOADER]], [[NAV]], [[DRAWER]], [[SETTINGS]], [[POPUP]], [[REVIEWS]], [[FOOTER]], [[LOGO_D]]) so they stay byte-identical with the rest of the site.
  - The scrapped `/update` generator (git `7948ef2`, `make-update.py`) also removed `" rv"` classes (no fade-ins) and swapped `{{S:zs-home}}` for its own slug.
  - **Do not reuse /update's look** (browser window, search bar, cream and navy).
- **Placeholders:** `{{ASSETS}}`, `{{HOME}}`, `{{THREE}}`, `{{S:name}}` (another zs page), `{{P:name}}` (a main-site page). The build adds `?v=` hashes, the `--vh` lock script, `html{overflow-x:hidden}`, and `keep_title()` (puts the title back and adds the favicon links by script: favicon.svg, favicon-192.png, favicon-48.png `?v=zs2`).
- **`#zs-steady` is not injected into zs-\* pages** (build.py injects it only into demos: `not f.stem.startswith("zs-")`). On touch screens it caps DPR at 1.25, locks `innerHeight`, ignores height-only resizes and turns off backdrop-filter. If update2 draws any canvas on a phone, it must do the same itself. Better: no canvas on phones.
- **When Ryder makes it the home:** `SWAP` / `NEW_HOME` puts the page at `index.html` and inserts the SEO head from `src/pages/index.html` front matter after the viewport meta. Remove the page's own theme-color then: the live home currently ships two, `#030820` and `#03050c`.

### Head, meta and SEO (live home today, keep when promoted)
- **Title:** "Ziman Sites — Hyper-Interactive Custom Websites, from $284" (contains an em dash).
- **Description:** "A professional, mobile-friendly website built around your business, from $284. Three rounds of refinement, a fast turnaround and a money-back guarantee."
- **Canonical:** `https://zimansites.com/`. Three `google-site-verification` metas.
- **Open Graph:**
  - `og:type` website, `og:site_name` "Ziman Sites"
  - `og:title` and `og:description` as above, `og:url` `https://zimansites.com/`
  - `og:image` `https://zimansites.com/og-zs.jpg` (2400x1260), `og:image:alt` "Ziman Sites: custom websites, built to order."
  - `twitter:card` `summary_large_image`, `twitter:image` the same image
  - Unused alternative: `assets/og-update.jpg` (2400x1260, Joule, GRAIN and Aurel), kept from /update.
- **JSON-LD:**
  - Organization: name "Ziman Sites", url, logo `https://zimansites.com/logo-512.png`, email ryder@zimansites.com, foundingDate "2026-11-12", founder Ryder Ziman (`https://zimansites.com/ryderziman`).
  - Product "Custom website", description "A custom, mobile-friendly website tailored to your industry, built through three rounds of refinement. Three packages: Starter (1 page), Professional (2–3 pages) and Premium (4–7 pages).", AggregateOffer lowPrice 284, highPrice 994, offerCount 3, USD.

### Fonts
- **The home and every zs-\* page load Google Fonts CSS:** `https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&family=IBM+Plex+Mono:wght@400;500;600&display=swap`, with preconnects. They are **not self-hosted**. `assets/fonts/fonts.css` (self-hosted Inter Tight, Bricolage, Manrope, IBM Plex Mono) is used only by the old `src/pages`.
- **The privacy text** (Legal, Privacy 5) says: "Your browser contacts Google Fonts to load our typefaces, and Whop to open the checkout and to show our public customer reviews." Any other third-party host (image CDN, video, analytics) would need that text changed. Keep images and scripts self-hosted.
- **`document.fonts.ready` gates the loader.** Every extra family delays the first view.

### Loader (`.ld`, in `zs-draft-page.js`)
- **Markup:** `<div class="ld" role="status">` with the ZS SVG (paths `ld-f` / `ld-o`), "Ziman Sites", `<span class="ld-n">0</span>`, "%" and a bar.
- **Head script:** `try{if(!sessionStorage.getItem('zs-in'))document.documentElement.classList.add('loading')}catch(e){document.documentElement.classList.add('loading')}`.
- **Progress** is `min(p3, (images complete + fonts ready + window load) / (images + 2))`.
  - It shows for at least 900 ms and holds for at most 9 s.
  - `finish()` sets `sessionStorage zs-in`, removes `html.loading`, calls `scrollTo(0,0)` and dispatches `zs:shown`.
  - The `.nav .brand` click clears `zs-in`, so the logo replays the loader.
- **Gotcha 1:** `p3` (3D progress) only reaches 1 through `dispatchEvent(new CustomEvent('zs:progress', {detail: 1}))`, or when `html.zs-no3d` is present at `load`. **A page without 3D must do one of these, or every first visit waits the full 9 s.**
- **Gotcha 2:** it collects `document.images` once and switches `loading="lazy"` to eager. Every `<img>` in the HTML downloads before the page shows. Keep the total small, or add far-below images after `zs:shown` (those are not waited on).
- **Reduced motion** sets progress to 1 immediately.

### Nav and drawer
- **Behaviour:** `.nav` gets `.stuck` once scrollY > 20. `.burger` (aria "Menu") toggles `body.menu-open`, and `.drawer a` closes it.
- **Brand:** `assets/wordmark.png` (795x82, shown 145x15, sharp).
- **Links** (nav and drawer): Home, Pricing, About, Portfolio, Affiliates, Help, Legal.
- **Controls:** a gear `button.gear[data-open-settings]` (aria "Settings") and `a.btn.top-cta[data-start]` "Get started". The drawer adds `button.drawer-set[data-open-settings]` "Settings" and `a.btn[data-start]` "Get started".

### Settings panel (`.setp`)
- **Controls:**
  - `[data-size]` m / l / xl gives `html.tx-l` / `tx-xl`
  - `[data-set="cursor"]` and `[data-set="smooth"]`
  - `.setp-reset`, `.setp-x`
- **Storage:** localStorage `zs-settings`. Defaults `{theme:'dark', size:'m', cursor:true, smooth:true}`.
- **Test update2 at A+ and A++.**
- **Conflict:** the blend cursor (`.blend-cursor`, `html.has-cur`) is on by default on fine pointers. That was Ryder's Dec 9 request (v556, `cursorPicked2`), but update2 house rule 3 forbids cursor changes. Decide before building:
  - Option a: hide the cursor and the "Custom cursor" row on update2 only.
  - Option b: ask Ryder.
- **Turning "Smooth scrolling" off** stops wheel smoothing.
- **Reserved names:** never reuse `data-size`, `data-set`, `data-theme` or the CSS variables `--d` / `--m` on page elements.

### Get started popup (`.stp`)
- **Behaviour:**
  - Opens on any click on `[data-start]` (`preventDefault`).
  - Closes on `.stp-x`, the backdrop or Esc.
  - The `href` (`/get-started`) is the no-JS fallback.
- **Contents:** three package cards (Whop links, which go through the order modal) and the Care Plan `.stp-add[data-direct]`.
- **Keep `data-start` on every "Start your site" / "Get started" CTA.**

### Order flow (`zs-order.js` / `zs-order.css`, injected by `with_order()`)
- **Capture:** clicks on `a[href^="https://whop.com/checkout/"]:not([data-direct])` open `<dialog id="order-modal">` (Step 2 of 3) with name, email, business, domain, details and a `_honey` field.
- **Submit:** a POST to `https://formsubmit.co/ajax/ryder@zimansites.com` with an 8 s abort and a `sendBeacon` fallback, then on to the Whop checkout.
- **Care Plan links carry `data-direct`** and go straight to checkout.
- **Plan URLs** (use exactly these):

| Plan | Checkout URL |
|---|---|
| Starter | `https://whop.com/checkout/plan_PI6FfWmjEqWBP/` |
| Professional | `https://whop.com/checkout/plan_nhAPjhAm2Hdoo/` |
| Premium | `https://whop.com/checkout/plan_kayas42uF3j2w/` |
| Care Plan | `https://whop.com/checkout/plan_BPpCHOeJEhkd4/` |

- The dialog's `data-plans` maps the three packages to "Starter · $284", "Professional · $568" and "Premium · $994".
- **The close button `.pm-x` is a "×" character.** Rule 7 wants exactly centred icons; consider an SVG (it is shared across the site, so that is a separate change).

### Reviews widget
- **Hooks:**
  - `[data-rv="rating"]` (shows "5.0")
  - `[data-rv="count"]`: the link "1 verified review on Whop ↗" to `https://whop.com/zimansites/reviews/`, with `target="_blank" rel="noopener"`
  - `[data-reviews]` list, holding `figure.rcard` with `.rstars` (5 SVG stars, aria "5 out of 5 stars"), `blockquote` and `figcaption b` + `span`
- **Fetching:** in the browser, from Whop GraphQL `fetchCompanyReviews` (company `biz_jn6NIJFck0n2cB`, first 20), with `/api/reviews` as a fallback.
- **Reviewer names:** `NAMES` maps `rev_HL5sG3oCsyaejk` to `['Moshe', 'Sports Culture']`. Unknown reviewers show as "@username" or "Verified buyer".
- **Static fallback:** keep it identical to the live data. Never hand-write reviews.

### smooth.js (desktop wheel smoothing and stops)
- **Wheel:** EASE .075, SPEED .85, holds a stop for up to 6 s.
- **Stop points:**
  - `[data-stop-y]` (plus `data-stop-up` to also stop on the way back up)
  - `[data-stops]` (a comma list)
  - `el.__refreshStop()` re-measures before use
  - `[data-glide][data-stops]` caps speed in px/s
- **Demo pattern:** `hero.dataset.stopY = Math.round(pageTop + hero.offsetHeight - innerHeight)` plus `hero.__refreshStop`. Sentinel instead stops at a share of its field (`INTRO`).
- **Touch:** smooth.js only takes over swipes when `.kz-stage` or `#ps` exists (the old home). **Do not use those names.** Phones must scroll natively.

### Other zs-draft-page.js behaviours to avoid triggering
- `[data-split]` splits text into letters. **Banned.**
- `[data-sw]` lights up words. **Banned.**
- `.rv` gets `.in` from an IntersectionObserver, which is a fade. **Banned.**
- `.tier` tilts toward the pointer (the home uses `.zh-pk` to avoid it).
- Also avoid these selectors: `button[data-theme]`, `.step`, `.show`, `.show-pin`, `.show-list li`, `.si-*`, `#process`, `.idc`, `.sp > i`.
- **Events and helpers:** `zs:shown`, `zs:progress`, `zs:remeasure`, the `--vh` variable, and the `.vcf` download handler.
- **Namespace update2 classes** (for example `u2-`). `zs-draft.css` (51 KB) styles many generic names (`.btn`, `.k`, `.lede`, `.wrap`, `.zf`, ...).

### Footer (`.zf`)
- **Contents:**
  - wordmark and "Custom websites, built to order."
  - the email: build.py's `gmail_links()` turns `mailto:ryder@zimansites.com` into `https://mail.google.com/mail/?view=cm&fs=1&to=ryder%40zimansites.com`
  - Site / Founder / Order columns, then "© 2026 Ziman Sites. All rights reserved." and "Payments processed securely by Whop."
- **Our own site carries no client credit line.**
- **On phones, make it compact** (two columns), but keep every link.

### Motion, reduced motion and touch
- **CLAUDE.md:** respect `prefers-reduced-motion` and touch devices.
- **Phone lessons from MEMORY:**
  - transform and opacity only on scroll
  - never animate clip-path or CSS variables on scroll
  - measure layout once (no `getBoundingClientRect` in the scroll frame)
  - no SVG filters on big scrolling text
  - no backdrop blur over a canvas
  - never put `transition` in broad selectors
  - Safari flattens `preserve-3d`
  - WebGL at 1.25-1.3x or less on phones

---

# Part 2: Content inventory of the current home (verbatim)

Source: `src/samples/zs-home.html` (built page, 49,658 bytes). Template: `clients/zs-redesign/home.html` (17,469 bytes, made by `make-home.py`, in sync). Text is exactly as in the source, including en dashes (2–3), arrows (→), middle dots (·), stars (★) and curly quotes. Template placeholders are kept, and their live destinations are in 2.20.

## 2.1 Head (draft page)
- `<title>Ziman Sites | New Home Draft</title>`
- `<meta name="description" content="Draft of the new Ziman Sites home page (v3, dark navy).">`
- `<meta name="robots" content="noindex">`, `<meta name="theme-color" content="#03050c">`, viewport `width=device-width, initial-scale=1, viewport-fit=cover`
- Google Fonts: Inter Tight 400-900 and IBM Plex Mono 400/500/600 (URL in 1.6), preconnect to fonts.googleapis.com and fonts.gstatic.com
- CSS: `{{ASSETS}}zs-draft.css`, `{{ASSETS}}zs-home.css`
- The loader head script (1.6)
- `<body class="zh" data-scene="none">`

## 2.2 Head (live, after build.py SWAP)
See 1.6 "Head, meta and SEO". The live page also gets the `--vh` lock script, the standalone-mode styles, `keep_title()` and the order modal (2.19).

## 2.3 Loader
- Text: "Ziman Sites" · "0" (`.ld-n`) · "%".

## 2.4 Nav (`header.nav`)
- Brand: `<a class="brand" href="{{S:zs-home}}" aria-label="Ziman Sites home">` holding `<img src="{{ASSETS}}wordmark.png" alt="Ziman Sites" width="795" height="82">`.
- `<nav aria-label="Main">`: "Home" · "Pricing" · "About" · "Portfolio" · "Affiliates" · "Help" · "Legal".
- `button.gear[data-open-settings]` (aria-label "Settings") · `a.btn.top-cta[data-start]` "Get started" · `button.burger` (aria-label "Menu").

## 2.5 Drawer (`nav.drawer`, aria-label "All pages")
- "Home" · "Pricing" · "About" · "Portfolio" · "Affiliates" · "Help" · "Legal"
- `button.drawer-set[data-open-settings]` "Settings" · `a.btn[data-start]` "Get started"

## 2.6 Settings panel (`div.setp`, role dialog, aria-label "Settings")
- h2 "Settings" · close button (aria-label "Close settings")
- "Look":
  - "Text size", "Bigger text on every page"
  - buttons "A" (`data-size="m"`), "A+" (`l`), "A++" (`xl`), in a group with aria-label "Text size"
- "Feel":
  - "Custom cursor", "A dot that inverts what it passes over" (switch `data-set="cursor"`)
  - "Smooth scrolling", "Gentle glide on a mouse wheel or trackpad" (switch `data-set="smooth"`)
- "Reset to defaults" · "Saved on this device."

## 2.7 Get started popup (`div.stp`, role dialog, aria-label "Choose your package")
- Header:
  - Close button (aria-label "Close")
  - Label "Get started"
  - h2 "Choose your package."
  - "Pay once on a secure Whop checkout. Every package includes three rounds of refinement and on-time delivery, or a full refund."
- **Starter card** (`a.stp-card`, plan_PI6FfWmjEqWBP): "1 page" · "Starter" · "$" "284" · "A single page that introduces your business and gets people in touch." · "Choose Starter →"
- **Professional card** (`a.stp-card.best`, plan_nhAPjhAm2Hdoo): "Most popular" · "2–3 pages" · "Professional" · "$" "568" · "A home page plus your services and a contact or booking page." · "Choose Professional →"
- **Premium card** (`a.stp-card`, plan_kayas42uF3j2w): "4–7 pages" · "Premium" · "$" "994" · "A full business site: services, about, gallery, pricing and more." · "Choose Premium →"
- **Care Plan** (`a.stp-add[data-direct]`, plan_BPpCHOeJEhkd4): "Add-on · for sites we built" · "Website Care Plan" · "One change request a month. Cancel anytime." · "$" "48" "/mo"
- **Footer line:** "Not sure which one?" + link "Send us a short brief" (`{{S:zs-about}}#contact`) + "and we will recommend one before you pay. Want to see it first? If you want, we will build a free 1-page preview of your site before you pay."

## 2.8 Desktop hero (`section#top.zh-hero`, aria-label "Ziman Sites")
- SVG gradient `#zhg` (used by the gradient text).
- Chip: "Tap the ZS" (zs-home.js sets "Hover over the ZS" on fine pointers).
- h1 `.zh-h1`: "Websites people" + a rotating line: "remember." / "talk about." / "come back to." / "trust."
- Lede: "Custom, hand-built, animated websites for businesses. No templates. From $284, paid once."
- Buttons: "Start your site" (`{{P:get-started}}`, `data-start`) · "See our work" (`#work`).
- `.zh-hero-ui .zh-cue`: an empty scroll cue.

## 2.9 Story (`section#story.zh-story`, pinned)
- Label "No templates" · h2 "Every site starts from a blank page." · lede "We design and code each website by hand, around your business: your colors, your words, your customers. Nothing is dragged in from a theme store."
- Label "Built by hand" · h2 "Then we build it, block by block."
- Ticks:
  - "01" "Motion that means something" / "Scroll scenes, 3D and animation that show off what you sell."
  - "02" "Perfect on every phone" / "Designed for small screens first, tested on real devices."
  - "03" "Three rounds of refinement" / "You see it, we change it, until it feels right."
  - "04" "Paid once" / "No monthly fees for the build. It's yours."
- Steps: "01 · Blank page" · "02 · Built by hand"

## 2.10 Work (`section#work.zh-work`)
- Label "The work" · h2 "The top demo from each package." · lede "One Premium, one Professional, one Starter. We have 21 demos in all to look through, every one built from a blank page."
- **Joule card** (`article.zh-card.feat`):
  - Image `{{ASSETS}}shots/joule.jpg?v=31` with srcset `joule-960.jpg?v=31 960w, joule.jpg?v=31 1200w`, sizes "(max-width: 760px) 82vw, 704px", alt "The Joule demo site"
  - "★ Top Premium demo" · "Joule" · "Premium · 7 pages" · "Real 3D cans on a glowing charging dock, a shop with a cart, and five more pages." · "Open live demo →" (`{{HOME}}samples/joule`)
- **GRAIN card**:
  - Image `shots/grain.jpg?v=3`, alt "The GRAIN demo site"
  - "★ Top Professional demo" · "GRAIN" · "Professional · 3 pages" · "A Rotterdam streetwear label counting down to its next drop of eleven heavyweight pieces." · "Open live demo →" (`{{HOME}}newsamples/grain`)
- **Aurel card**:
  - Image `shots/aurel.jpg?v=3`, alt "The Aurel demo site"
  - "★ Top Starter demo" · "Aurel" · "Starter · 1 page" · "A headphone launch: one scroll brings the headphones up through the name, with specs pinned to the corners." (**stale**, see 2.22) · "Open live demo →" (`{{HOME}}samples/aurel`)
- **Deck** (`div.zh-deck`, aria-label "More of our 21 demo sites"), 960/480 shots, captions:
  - "Ostra" (`--k:0`, newsamples/ostra)
  - "Dew Theory" (1, newsamples/dew-theory)
  - "Aurel" (2, samples/aurel)
  - "Halden" (3, newsamples/halden)
  - "Still" (4, newsamples/still, shot v=4)
  - "Northgate" (5, newsamples/northgate)
  - "Sete" (6, newsamples/sete)
- Counter "21" (`b.zh-n`) · "demo sites in all, 7 per package" · "See all 21 demos →" (`{{P:portfolio}}`)

## 2.11 Phone-only sections (`.zm`, shown on phones instead of 2.8-2.10)
- **`section.zm.zm-hero`** (aria-label "Ziman Sites"):
  - Stack `div.zm-stack` (aria-label "Our top demos. Swipe or tap to flip through them.") of cards `a.zm-card`:
    - `data-name="Joule"` (samples/joule, joule-960)
    - `data-name="GRAIN"` (newsamples/grain)
    - `data-name="Aurel"` (samples/aurel)
  - Caption `a#zmNow` "Joule · Open demo →" (JS follows the front card).
  - h1 `.zm-h1`: "Websites" "people" + rotating "remember." / "talk about." / "come back to." / "trust."
  - Lede (same as desktop): "Custom, hand-built, animated websites for businesses. No templates. From $284, paid once."
  - Buttons "Start your site" (`data-start`) · "See our work" (`#zm-work`).
  - Tape, repeated twice for the loop: "No templates" · "Built by hand" · "3D & motion" · "Mobile first" · "Paid once".
- **`section.zm.zm-story`**:
  - Label "No templates" · h2 `.zm-read` "Every site starts from a blank page. We design and code it by hand, around your business: your colors, your words, your customers."
  - Cards `article.zm-sc` (`--n:0` to `3`): the same four items as 2.9 (01-04, same wording).
- **`section#zm-work.zm.zm-work`**:
  - Label "The work" · h2 "The top demo from each package." · lede "One Premium, one Professional, one Starter. We have 21 demos in all to look through."
  - Items:
    - "01" Joule / "★ Top Premium demo" / "Premium · 7 pages" / Joule line / "Open live demo →"
    - "02" GRAIN / "★ Top Professional demo" / "Professional · 3 pages" / GRAIN line
    - "03" Aurel / "★ Top Starter demo" / "Starter · 1 page" / old Aurel line
  - Reel (14 images, the 7 deck demos twice, 480 px, not links): Ostra, Dew Theory, Aurel, Halden, Still, Northgate, Sete.
  - "21" "demo sites in all, 7 per package" · button "See all 21 demos" (`{{P:portfolio}}`).
- **`section.zm.zm-end`** (aria-label "Get started"): h2 "Let's build yours." · lede "Tell us about your business. We'll take it from there." · "Get started" (`data-start`) · "See pricing" (`{{S:zs-pricing}}`) · bleed `p.zm-bleed` "ZIMAN".

## 2.12 Pricing (`section#pricing.zh-price`)
- Label "Pricing" · h2 "Pick a size. Pay once." · lede "Every package gets custom design, motion, mobile polish and three rounds of refinement."
- **Starter** (`div.zh-pk.rv`): "1 page" · h3 "Starter" · "$" "284" "once" · items "A single interactive page" / "Introduces your business" / "Gets people in touch" · `a.btn.ghost` "Choose Starter" (plan_PI6FfWmjEqWBP)
- **Professional** (`div.zh-pk.rv.best`, `--dl:.1s`): "2–3 pages" · h3 "Professional" · "$" "568" "once" · items "A home page" / "Your services" / "A contact or booking page" · `a.btn` "Choose Professional" (plan_nhAPjhAm2Hdoo)
- **Premium** (`div.zh-pk.rv`, `--dl:.2s`): "4–7 pages" · h3 "Premium" · "$" "994" "once" · items "A full business site" / "Services, about, gallery" / "Pricing and more" · `a.btn.ghost` "Choose Premium" (plan_kayas42uF3j2w)

## 2.13 Care Plan card (`a.zs-add.rv[data-direct]`, plan_BPpCHOeJEhkd4)
- "Optional add-on" · "Website Care Plan" · "After delivery, send us one change request every month: new text, photos, prices or hours, or a fix. Cancel anytime." · "$" "48" "/ month" · "Add the Care Plan →"

## 2.14 Guarantee line (`p.zh-guar`; the check marks come from CSS)
- "Money-back guarantee" · "Three rounds of refinement" · "Paid once, no monthly build fee"

## 2.15 Reviews (`div#reviews.zh-rvw`)
- Score "5.0" (`data-rv="rating"`) · stars (aria "5 out of 5 stars") · link "1 verified review on Whop ↗" (`data-rv="count"`, https://whop.com/zimansites/reviews/, new tab)
- List `div.rv-list[data-reviews]` holding `figure.rcard.rv`:
  - Stars
  - Quote: "“Very Impressive work. Awesome turnaround time!”"
  - "Moshe" · "Sports Culture · Verified purchase on Whop"

## 2.16 End (`section#start.zh-end`)
- h2 "Let's build yours." · lede "Tell us about your business. We'll take it from there." · "Get started" (`data-start`) · "See pricing" (`{{S:zs-pricing}}`)

## 2.17 Footer (`footer.zf`)
- Brand link (`{{S:zs-home}}`, wordmark image alt "Ziman Sites") · "Custom websites, built to order." · "ryder@zimansites.com" (mailto)
- **Site:** "Home" · "Products & Pricing" · "About & Contact" · "Portfolio" · "Affiliate Program" · "Help" · "Legal"
- **Founder:** "Ryder Ziman" (`{{S:zs-ryder}}`)
- **Order:**
  - "Starter Website (1 page)"
  - "Professional Website (2–3 pages)"
  - "Premium Website (4–7 pages)"
  - "Website Care Plan ($48/mo)" (`data-direct`)
  - "Refund policy" (`{{S:zs-legal}}#refund`)
  - "Legal"
- Base: "© 2026 Ziman Sites. All rights reserved." · "Payments processed securely by Whop."

## 2.18 Draft label and scripts
- `<p class="draft">Draft · new home v3</p>`
- Scripts in order: `{{THREE}}` (three.min.js r128, 603 KB), `zs-home.js`, `zs-home-m.js`, `smooth.js`, `zs-draft-page.js`

## 2.19 Order modal (injected by build.py `with_order()`, live page only)
- Close "×" (`.pm-x`, aria "Close")
- Eyebrow "Step 2 of 3 · Your project" · h2 "Tell us about your project" · "You chose **your package**. A few details so we can start right away, then you pay securely on Whop."
- Skip link: "Already talked to us?" / "If we've agreed on your project and you're ready to pay, skip this step." / "Skip & pay now"
- Fields: "Your name", "Your email", "Business name", "Domain you'd like", "What should the site do?" (plus a hidden `_honey`)
- Button: "Continue to secure checkout"
- Fine print: "Your details go straight to our inbox. After you pay, we email you to confirm everything, and we quote your domain before buying it."
- Done state: "Request sent. Thank you!" "We will reply to [email] with a quote. Once you approve it, we send you an invoice through Whop to pay." · "Close"

## 2.20 Every link and button

| Text (verbatim) | Where | Template href | Live href | Hooks |
|---|---|---|---|---|
| wordmark (aria "Ziman Sites home") | nav | `{{S:zs-home}}` | `/` | clears `zs-in` |
| Home | nav, drawer, footer | `{{S:zs-home}}` | `/` | |
| Pricing / Products & Pricing | nav, drawer / footer | `{{S:zs-pricing}}` | `/products` | |
| About / About & Contact | nav, drawer / footer | `{{S:zs-about}}` | `/about` | |
| Portfolio | nav, drawer, footer | `{{S:zs-portfolio}}` | `/portfolio` | |
| Affiliates / Affiliate Program | nav, drawer / footer | `{{S:zs-affiliates}}` | `/affiliates` | |
| Help | nav, drawer, footer | `{{S:zs-help}}` | `/help` | |
| Legal | nav, drawer, footer (twice) | `{{S:zs-legal}}` | `/legal` | |
| gear (aria "Settings") | nav | button | | `data-open-settings` |
| Settings | drawer | button | | `data-open-settings` |
| burger (aria "Menu") | nav | button | | |
| Get started | nav, drawer, end (desktop and phone) | `{{P:get-started}}` | `/get-started` | `data-start` |
| Start your site | desktop hero, phone hero | `{{P:get-started}}` | `/get-started` | `data-start` |
| See our work | desktop hero / phone hero | `#work` / `#zm-work` | same | |
| Choose Starter → / Choose Starter / Starter Website (1 page) | popup / pricing / footer | `https://whop.com/checkout/plan_PI6FfWmjEqWBP/` | same | order modal |
| Choose Professional → / Choose Professional / Professional Website (2–3 pages) | popup / pricing / footer | `.../plan_nhAPjhAm2Hdoo/` | same | order modal |
| Choose Premium → / Choose Premium / Premium Website (4–7 pages) | popup / pricing / footer | `.../plan_kayas42uF3j2w/` | same | order modal |
| Website Care Plan card / Add the Care Plan → / Website Care Plan ($48/mo) | popup / pricing / footer | `.../plan_BPpCHOeJEhkd4/` | same | `data-direct` |
| Send us a short brief | popup | `{{S:zs-about}}#contact` | `/about#contact` | |
| Joule image, Open live demo →, phone card, Joule · Open demo → | work, phone | `{{HOME}}samples/joule` | `/samples/joule` | `data-name="Joule"` (phone card) |
| GRAIN image, Open live demo →, phone card | work, phone | `{{HOME}}newsamples/grain` | `/newsamples/grain` | `data-name="GRAIN"` |
| Aurel image, Open live demo →, phone card, deck "Aurel" | work, phone | `{{HOME}}samples/aurel` | `/samples/aurel` | `data-name="Aurel"` |
| Deck: Ostra, Dew Theory, Halden, Still, Northgate, Sete | work (desktop) | `{{HOME}}newsamples/<slug>` | `/newsamples/<slug>` | `--k` |
| See all 21 demos → / See all 21 demos | work / phone | `{{P:portfolio}}` | `/portfolio` | |
| 1 verified review on Whop ↗ | reviews | `https://whop.com/zimansites/reviews/` | same, new tab | `data-rv="count"` |
| See pricing | end (desktop and phone) | `{{S:zs-pricing}}` | `/products` | |
| ryder@zimansites.com | footer | `mailto:ryder@zimansites.com` | Gmail compose URL (build) | |
| Ryder Ziman | footer | `{{S:zs-ryder}}` | `/ryderziman` | |
| Refund policy | footer | `{{S:zs-legal}}#refund` | `/legal#refund` | |
| A / A+ / A++, switches, Reset to defaults, close buttons | settings | buttons | | `data-size`, `data-set` |
| ×, Skip & pay now, Continue to secure checkout, Close | order modal | `#`, submit | | `data-om-*` |

## 2.21 Every data- hook and id

| Hook | Count, where | Used by | Keep on update2? |
|---|---|---|---|
| `data-scene="none"` | 1, body | zs-home.js / scene code | page-specific; drop |
| `data-open-settings` | 2, nav gear, drawer | zs-draft-page.js (opens `.setp`) | yes |
| `data-size` m/l/xl | 3, settings | text size | yes (reserved) |
| `data-set` cursor/smooth | 2, settings | cursor, smooth toggles | yes (reserved; cursor conflict, see 1.6) |
| `data-start` | 6, every get-started CTA | opens `.stp` | yes, on every CTA |
| `data-direct` | 3, every Care Plan link | zs-order.js skips the form | yes |
| `data-name` | 3, phone stack cards | zs-home-m.js caption | page-specific |
| `data-rv="rating"`, `data-rv="count"` | 2, reviews | reviews widget | yes |
| `data-reviews` | 1, review list | reviews widget | yes |
| injected: `data-plans`, `data-om-close`, `data-om-eyebrow`, `data-om-title`, `data-om-lede`, `data-om-pkg`, `data-om-skip`, `data-om-detlabel`, `data-om-btn`, `data-om-fine`, `data-om-done`, `data-om-email` | order modal | zs-order.js | the build adds them; avoid these names |

- **ids:** `top`, `story`, `work`, `zm-work`, `zmNow`, `pricing`, `reviews`, `start`, `zhg` (SVG gradient). The modal injects `order-modal`, `om-title`, `order-form`, `o-name`, `o-email`, `o-biz`, `o-dom`, `o-det`. In-page anchors are `#work` and `#zm-work`.
- **CSS variables used as hooks:** `--sd` (popup card delay), `--dl` (pricing card delay), `--k` (deck index), `--n` (phone card index).
- **There is no FAQ on the home.** The Help page has 32 questions; the useful ones are in 2.24.

## 2.22 Facts: which are real and must be kept

| Fact | Home wording | Source of truth | Status |
|---|---|---|---|
| Starter: $284, 1 page | "1 page", "$284", "Starter Website (1 page)" | build.py PACKAGES; Whop plan_PI6FfWmjEqWBP | **REAL, keep** |
| Professional: $568, 2–3 pages | "2–3 pages", "$568" | build.py; plan_nhAPjhAm2Hdoo | **REAL, keep** |
| Premium: $994, 4–7 pages | "4–7 pages", "$994" | build.py; plan_kayas42uF3j2w | **REAL, keep** |
| Paid once, no subscription for the build | "Paid once", "once", "No monthly fees for the build. It's yours.", "Paid once, no monthly build fee", "From $284, paid once." | Legal 8, Pricing fine print | **REAL, keep** |
| Three rounds of refinement | throughout | Pricing process, Legal refund | **REAL, keep** |
| On-time delivery or a full refund | "on-time delivery, or a full refund", "Money-back guarantee" | Legal Refund: within one month of the order date, if you reply within 72 hours at every stage | **REAL with conditions.** Keep, and link `/legal#refund` |
| Website Care Plan: $48/month, one change request a month, cancel anytime, for sites we built | 2.7, 2.13, footer | Legal 10 (about 30 minutes of work, no rollover, aim 7 days) | **REAL, keep** |
| Free 1-page preview before paying, optional | popup line | Legal 2 (#preview), v546 | **REAL, keep** |
| No templates; designed and coded by hand around your business | story, lede | Help: "Every website is designed and built by Ryder Ziman" | **REAL, keep** |
| 21 demos, 7 per package | "21 demos", "21 demo sites in all, 7 per package" | make-drafts.py `ALL` (7 / 7 / 7) | **REAL, keep** |
| Joule: Premium, 7 pages; GRAIN: Professional, 3 pages; Aurel: Starter, 1 page | demo cards | `ALL` | **REAL, keep** |
| Joule line | "Real 3D cans on a glowing charging dock, a shop with a cart, and five more pages." | Joule has 7 pages and a cart | real |
| GRAIN line | "A Rotterdam streetwear label counting down to its next drop of eleven heavyweight pieces." | `ALL`: "A Rotterdam label dropping eleven heavyweight pieces a season." | real |
| Aurel line | "A headphone launch: one scroll brings the headphones up through the name, with specs pinned to the corners." | Aurel was rebuilt (v549). `ALL` says "Over-ear headphones that answer the city with its exact opposite." | **STALE: rewrite** |
| "Most popular" on Professional | popup badge | no sales data in the repo | **CHECK with Ryder**, or use a neutral label |
| "tested on real devices" | story 02 | Ryder tests on his iPhone (MEMORY) | keep only if Ryder confirms |
| Rating 5.0, review count | "5.0", "1 verified review on Whop ↗" | live from Whop; 1 review as of this build | **REAL, live-fetched**; never hard-code a different number |
| The review | "“Very Impressive work. Awesome turnaround time!”", Moshe, "Sports Culture · Verified purchase on Whop" | Whop review rev_HL5sG3oCsyaejk | **REAL, keep verbatim** |
| Email | ryder@zimansites.com | everywhere | **REAL** |
| Founder | Ryder Ziman | JSON-LD, Help | **REAL** |
| Payments | "Payments processed securely by Whop." | Legal Privacy 2 | **REAL** |
| Copyright | "© 2026 Ziman Sites. All rights reserved." | | keep |
| Tagline | "Custom websites, built to order." (also the og:image alt) | | keep |
| Headline | "Websites people remember / talk about / come back to / trust." | aspiration, not a factual claim | fine to drop or replace |

**Stale or wrong items to fix:**
- **The Aurel card description** on the home (desktop and phone) describes the old Aurel.
- **Em dashes:**
  - The live `<title>` and og:title: "Ziman Sites — Hyper-Interactive Custom Websites, from $284".
  - The Legal refund text: "— Initial Concept, Secondary Iteration, and Final Delivery —".
  - Do not copy either into visible copy on update2.
- **Duplicate theme-color** on the live home (`#030820` from the SEO head, `#03050c` from the page).
- **Help page, outside update2 scope, flagged only:**
  - "Our sample sites are one-page sites, so each of those would be a Starter Website at $284" is wrong now (7 Premium demos of 7 pages, 7 Professional of 3 pages).
  - "Select Buy Now on the Products & Pricing page" no longer matches: the buttons say "Choose Starter · $284" and so on.
- **MEMORY v549's package lists are out of date.** v557 moved Ember Roast to Premium and Wildtrail to Professional. Use make-drafts.py `ALL` (2.25).
- **Characters instead of icons:** the "✓" marks (CSS) and the "×" close are text characters (rule 7).

**Do not claim** (no source in the repo):
- numbers of clients, sites or years beyond 2.26
- ratings beyond Whop's live numbers
- delivery faster than "within one month" (the guarantee)
- SEO or ranking promises
- "AI-powered" for Ziman Sites itself (only the Synthra demo has an AI agent)
- Ryder's age or other personal details

## 2.23 Pricing page facts a home page could use (make-drafts.py `pricing()`, built `/products`, verbatim)

- **Hero:**
  - Label "Pricing" · h1 "Three packages. Honest prices." · "One clear price, paid once. Nothing hidden in the small print."
  - Picker: "How many pages do you need?", slider 1-7, live output "1 page", then "Starter" "$" "284", button "Choose Starter". It switches to Professional at 2–3 and Premium at 4–7.
- **Package lines:**
  - "A single page that introduces your business and gets people in touch."
  - "A home page plus your services and a contact or booking page."
  - "A full business site: services, about, gallery, pricing and more."
  - Scopes: "1-page interactive website" / "2–3-page interactive website" / "4–7-page interactive website".
- **Every package includes** (build.py `PACKAGE_COMMON`):
  - "Interactive, animated website experience"
  - "Mobile-friendly design tailored to your industry"
  - "Three rounds of refinement with you"
  - "Fast turnaround: on time, or a full refund"
  - "First-year domain paid by us when under $20"
  - "Fully handed over to you: yours to own"
  - "Tool connections included: forms, bookings, checkout and more"
- **Buttons and badge:** "Choose Starter · $284", "Choose Professional · $568", "Choose Premium · $994". Badge "Most popular" (Professional).
- **Fine print:** "One-time payment, no subscription. Hosting is not included, and maintenance after delivery comes only with the optional Care Plan ($48 a month, one change request each month, cancel anytime). Domains costing $20 or more carry a 20% markup on the registrar's cost. Extras like domain fees or more pages are quoted first and paid by a separate Whop invoice. See the terms."
- **Receipt section:**
  - "What's in the price" · h2 "No surprises." · "Pick a package and the printer runs your receipt. Every line is on it, including what is not." · "Tear it off" · "Or pull the receipt down to tear it off."
  - Receipt lines (`assets/zs-pages.js`): "ZIMAN SITES", "Custom websites, built to order", "ORDER Nº 0001", the date, "<PACKAGE> WEBSITE", "Paid once $284.00", "Design and code for your site INCL", "Concept, iteration, delivery INCL", "Three rounds of refinement INCL", "Domain registration* INCL", "First-year domain under $20 $0.00", "TOTAL", "MONTHLY $0.00", "NOT ON THIS RECEIPT", "Hosting: you choose where it lives", "Maintenance: optional Care Plan, $48/mo", "Domain renewal after the first year", "Domains $20+: registrar cost +20%, paid by a separate Whop invoice once you approve the quote", "* once you approve our quote", "THANK YOU · ZIMANSITES.COM", stamp "PAID ONCE".
- **Included:**
  - "The design and code for your website"
  - "All three stages: concept, iteration, final delivery"
  - "Domain registration once you approve our quote"
  - "First year of the domain paid by us if under $20.00 USD"
- **Not included:**
  - "Hosting. You choose where the site lives"
  - "Maintenance and updates after final delivery, unless you add the optional Care Plan ($48 a month)"
  - "Domain renewal after the first year"
  - "Domains costing $20 or more carry a 20% markup on the registrar's cost, paid by a separate Whop invoice once you approve the quote"
- **Process:**
  - "Our refinement process" · h2 "Three rounds to get your site exactly right."
  - "01" "Initial concept" "Once we have your specifications, we develop a first draft for your review." · "You reply within 72h"
  - "02" "Second iteration" "We build your first round of feedback into a refined second version."
  - "03" "Final delivery" "After your final round of revisions, we polish and deliver the completed project." · "Delivered on time, guaranteed"
  - "Full refund if we miss the deadline." "Applies when you reply to each feedback request within 72 hours." · "Refund policy"
  - "Want to see it first?" "If you want, we will build a free 1-page preview of your site before you pay." · "Ask for a preview"
- **Tools:**
  - "Tool connections" · h2 "The tools you need, included." · "Every package includes connecting these proven tools to your website, at no extra cost. Each tool runs on your own account, under its own terms and fees."
  - 01 "Contact & quote forms": "Messages go straight to your email inbox."
  - 02 "Bookings": "A Calendly or Cal.com booking calendar, right on your page."
  - 03 "Payments": "Checkout buttons through Whop or Stripe."
  - 04 "Email sign-ups": "A newsletter form connected to Mailchimp or Kit."
  - 05 "Maps, reviews & video": "Google Maps, Google reviews, YouTube or Instagram content."
  - 06 "Smart page setup": "Clean page addresses, redirects and spam protection for forms."
  - "What we don't build: user accounts or logins, member areas, custom databases that store your customers' details, admin dashboards, or full online stores with inventory." · "Scope of work"
- **CTA:** "Need something else?" · h2 "Bigger projects, scoped to you." · "Need more than seven pages, or something that is not on our list? Tell us what you need and we will let you know if we can build it, and quote it." · "Get a custom quote" · "Send a website brief"

## 2.24 Help, Legal and company facts usable on a home (verbatim)

- **Founding** (Help): "Ziman Sites was founded on November 12, 2026 by Ryder Ziman." (JSON-LD foundingDate 2026-11-12)
- **Who builds** (Help): "Every website is designed and built by Ryder Ziman, the founder of Ziman Sites. You work directly with the person building your site, from your first brief to final delivery, and your feedback goes straight to him at each of the three rounds."
- **Timeline** (Help): "We commit to completing the refinement process within one month of your order date, as long as you respond to each feedback request within 72 hours."
- **Refund** (Help): "Yes. If you respond within 72 hours at every stage and we still fail to complete the refinement process within one month, you are entitled to a full refund."
- **Stages** (Help): "Initial concept: a first draft based on your specifications. Second iteration: a refined version built from your feedback. Final delivery: the polished, completed project after your final round of revisions."
- **What we need** (Help): "Your specifications at the start, then your feedback or approval within 72 hours at each stage. Quick replies keep your project on schedule."
- **Cost** (Help): "There are three packages, each paid once: Starter is $284 for a 1-page interactive website, Professional is $568 for 2–3 pages and Premium is $994 for 4–7 pages. It is a one-time payment, not a subscription, so there are no required monthly fees. ..."
- **Bigger sites** (Help): "Yes. You can request a site with more than seven pages. ... It is a custom invoice through Whop, paid once you approve the quote, so it costs more than the Premium package."
- **Payments** (Help): "All payments are processed through Whop. Ziman Sites does not collect or store your payment information directly."
- **Affiliates** (Help, Legal): "Affiliates earn 20% of every qualifying purchase made through their unique link." The commission is $56.80 on Starter, $113.60 on Professional and $198.80 on Premium. Sign-up at whop.com/zimansites/affiliates.
- **Ownership** (Legal 3):
  - "At final delivery, we hand your website over to you completely. We give you the complete website files, publish your website on a hosting account in your name (we can help you create one), and connect your domain to it. We give you the logins and access for everything we set up for you, so your website does not depend on Ziman Sites after delivery."
  - "Once you have paid in full, you own your finished website..."
- **Care Plan** (Legal 10):
  - "It costs $48.00 USD per month, billed monthly through Whop until you cancel. It is never required, and your website does not depend on it."
  - "one (1) change request per billing month ... no more than about thirty (30) minutes of work. Unused change requests do not carry over"
  - "we aim to complete each request within seven (7) days"
- **Preview** (Legal 2): "If you want, we will build a free preview of one page of your website before you pay ... The preview is optional and free, and you are under no obligation to buy." (Previews are kept out of search engines.)
- **Privacy** (Legal Privacy 4): "We do not add advertising or analytics trackers to this website ... It keeps just two small notes in your own browser: your Settings choices (text size, the custom cursor and smooth scrolling) ... and a note that you have already seen the opening animation during your current visit." **If update2 stores anything new, this text must change.**
- **Help categories** (32 questions): Pricing & Ordering (18), Process & Timeline (3), Refunds (4), About & Contact (3), Affiliates (2), Legal (2).

## 2.25 The 21 demos (make-drafts.py `ALL`, the source of truth)

**Premium $994** (7 pages each):

| Demo | Industry | Line |
|---|---|---|
| Joule | Energy drinks | "Real 3D cans on a glowing dock, a full shop with a cart and a build-your-own 12-pack." |
| Ember Roast | Coffee bar | "A twelve-seat coffee bar in Toronto that roasts in the back room." |
| Ostra | Seafood restaurant | "Six courses timed to the tide on the coast of Galicia, one sitting a night." |
| Halden | Architecture studio | "Houses and cabins for the Norwegian coast, drawn to the millimetre." |
| Meridian | Luxury watchmaker | "One hand-wound calibre, assembled by a single watchmaker, five references made to order." |
| Casa Lumen | Boutique hotel | "Nine rooms cut into a cliff above the sea, a terrace that follows the sun." |
| Solstice | Music festival | "Three nights on a dry lake in Nevada, from sunset to the longest day of the year." |

**Professional $568** (3 pages each):

| Demo | Industry | Line |
|---|---|---|
| GRAIN | Streetwear | "A Rotterdam label dropping eleven heavyweight pieces a season." |
| Dew Theory | Skincare | "Serums with honest percentages on the label, measured in the lab." |
| Still | Pilates studio | "Reformer, mat and breath classes for eight people at a time in Lisbon." |
| Sentinel | Cybersecurity | "A 24/7 security team that watches every laptop, server and cloud account." |
| Hush | Dental studio | "Quiet rooms, prices said out loud, and visits that run on time." |
| Sete | Electric bikes | "E-bikes built in Lisbon for seven hills: build yours or book a hill test." |
| Wildtrail | Expedition travel | "Small-group expeditions to Patagonia, Iceland, Namibia and the Himalaya." |

**Starter $284** (1 page each):

| Demo | Industry | Line |
|---|---|---|
| Aurel | Headphones | "Over-ear headphones that answer the city with its exact opposite." |
| Ledgerline | Fintech | "Your next 90 days of cash, drawn live so a short week shows up early." |
| Northgate | Luxury real estate | "A few coastal estates on the North Shore, each shown in person by a partner." |
| Synthra | AI agents | "AI agents that answer the phone and the inbox for a small business." |
| Afterglow | Car detailing | "Paint correction and ceramic coating in Denver, or at your driveway." |
| Ironpath | Strength gym | "Every heavy set filmed, traced and read by a coach in Pittsburgh." |
| Facet (slug `deduction`) | Coding school | "Evening coding classes in Bristol: the page opens as its own code and builds itself." |

- Paths: `samples/` holds joule, ember-roast, aurel, synthra, afterglow, ironpath, deduction. The rest are in `newsamples/`.
- `FLOW` (top two per package, Ryder's picks): joule, ember-roast, grain, dew-theory, aurel, ledgerline.
- The home's top three: Joule, GRAIN, Aurel.

## 2.26 Real clients (`clients/portfolio-clients.json`)

| Client | Status |
|---|---|
| Sports Culture (sportsculturehq.com) | complete |
| HD Development (develophd.com) | complete |
| Lamenee (lamenee.com) | in progress |
| Made Properties (real estate investments) | in progress |
| Made Construction (real estate development) | in progress |
| Jason Cutaiar (entrepreneur) | in progress |

- All six are listed on the Portfolio.
- **Name a client only as the Portfolio does.** Do not use client logos as proof beyond that list.

---

## Appendix: screenshot index

Base folder: `/tmp/claude-0/s/041127703743/scratchpad/demos-shots/`

| Page | Desktop 1440x900 | Phone 390x844 | Sheets | Audits |
|---|---|---|---|---|
| home | `home/1440-00.png` to `1440-13.png` | `home/390-00.png` to `390-12.png` (+ `crop-390-hero.png`) | `home/sheet-1440.jpg`, `home/sheet-390.jpg` | `home/1440-audit.json`, `home/390-audit.json` |
| joule | `joule/1440-00` to `15` | `joule/390-00` to `14` | `joule/sheet-*.jpg` | `joule/*-audit.json` |
| grain | `grain/1440-00` to `14` | `grain/390-00` to `09` | `grain/sheet-*.jpg` | `grain/*-audit.json` |
| aurel | `aurel/1440-00` to `17` | `aurel/390-00` to `17` | `aurel/sheet-*.jpg` | `aurel/*-audit.json` |
| sentinel | `sentinel/1440-00` to `20` | `sentinel/390-00` to `23` | `sentinel/sheet-*.jpg` | `sentinel/*-audit.json` |
| ledgerline | `ledgerline/1440-00` to `21` | `ledgerline/390-00` to `21` | `ledgerline/sheet-*.jpg` | `ledgerline/*-audit.json` |
| halden | `halden/1440-00` to `18` | `halden/390-00` to `18` | `halden/sheet-*.jpg` | `halden/*-audit.json` |

- Each page folder may also contain `1440-loader.png` / `390-loader.png` when a loader showed.
- **To re-run:**
  1. `python3 build.py --theme mono`
  2. `cd dist-mono && python3 -m http.server 8765`
  3. `node /tmp/claude-0/s/041127703743/scratchpad/demos-scripts/shoot.js <page> desk|phone`
  4. `python3 .../sheet.py <page> 1440|390`
