# update2 research: AI component libraries, prompt libraries and award-level tech sites

Researched Dec 10, 2026 for the new Ziman Sites home page (first at zimansites.com/update2, noindex, for Ryder to review).
Scope: every site "like Scrolltide" (AI-ready, copy-paste or prompt-based animated components and templates) plus the
best award-level futuristic tech and agency sites, all re-read against our house rules (no fading or staggered text, no
outlined letters, no negative tracking, nothing follows the pointer, no 3D objects or drawn pictures, real images only,
calm phone version).

Related files in this folder: `scrolltide-templates.md` and `scrolltide-components.md` (Scrolltide itself),
`demos-and-content.md` (why the demos beat the home, verbatim content inventory, plumbing the home must keep).
Shared engine (one rAF loop, measure once, `seg(p,a,b)` timelines, data-stop glide): `clients/newsamples/SCROLLTIDE-PLAYBOOK.md` section 5.0.

How it was checked: WebSearch and WebFetch for lists and facts, then Playwright (Chromium, 1440x900 desktop and
390x844 phone) scrolling every page with real wheel ticks and saving a frame per step: 279 pages, 845 frames,
84 contact sheets (location in section 5). Nothing was copied: every snippet below is our own generic CSS/JS.

---

## 0. Short answer

1. Every library "like Scrolltide" (21st.dev, Aceternity UI, Magic UI, React Bits, Cult UI, Skiper UI, Motion
   Primitives, Animata, and the prompt shops MotionSites, Aura, Superdesign, Kage) now sells the same "AI / tech"
   vocabulary: hairline grids with "+" marks, mono labels, bento cards of real product screens, light running around
   borders, terminals, marquees, dot-matrix numbers, tilted walls of screenshots, screens that flatten as you scroll,
   sticky stacks. None of it needs a 3D object or a drawing, so all of it fits our rules once rebuilt in vanilla JS/CSS.
2. About a third of what they ship is banned for us: text scramble and other text reveals, scroll light-up paragraphs,
   spotlight and glow cards that follow the pointer, magnetic buttons, tilt, lens, globes, icon clouds, drawn laptops,
   isometric drawings, 3D renders, fake logo walls and placeholder stat rows. Section 2.22 names them so nobody reaches
   for them.
3. Our unfair advantage is real and countable: 21 finished demos (20 in `static/newsamples/` plus Joule in
   `src/samples/`, counted Dec 10). The award winners win with real footage of real products; our product is the demos.
   So the new home should be a showroom of real demo footage framed like a tech product, not decoration.
4. Hero: a tilted wall of real demo screenshots drifting in columns behind a HUD viewfinder; the first scroll lays the
   wall flat and flies Joule into the frame; headline solid from the first paint; `data-stop` when flat (#1, #8, #9).
5. Middle: MECHA-style sticky index for the top three demos with their own colour worlds and real spec readouts
   (#13, #18, #2), a parallax wall of all 21 (#19), a bento of real facts (#3), the process told by a real
   scroll-scrubbed build of a demo "block by block" (#11, #15), packages with a rolling real price and one border beam on
   Professional (#14, #4), a terminal-style final CTA (#6).
6. Phones get the Anduril / Linear treatment: stacked full-width cards, one short autoplaying clip, no pins, no tilt,
   no scrubbing, one marquee, nothing sideways. Every item in section 2 states its phone version.
7. Five page flows to learn from (section 3): MECHA, DeepBook, Neutomni (a web studio, our direct peer), Seasats (all
   Awwwards Sites of the Day, autumn 2026) and Anduril (benchmark; no award found). Lessons: one subject per screen, a
   strict two-colour system, the catalogue as a bento, real photography over shaders, a calm stacked phone version.
8. Cost: licence $0 for everything (we write our own code; paid sources are reference only). The must-have set of 12 is
   roughly 27 to 35 hours of build plus 8 to 10 hours of QA; all 20 roughly 50 to 65 hours (section 4.5).

---

## 1. Sites reviewed (a)

### 1.1 AI-ready component libraries (copy-paste code, "copy prompt", MCP)

- **21st.dev** (https://21st.dev/): biggest AI-ready registry ("12,000+ components, 516 templates, 1,070 themes, 138 apps"; Heroes about 1.4K, Shaders about 730, Backgrounds about 580); every item has "Copy prompt" for Cursor, Claude Code, v0, Lovable; 2 free copies a day, paid AI tier, MCP and CLI. A search index of hero patterns; quality uneven, most heroes are shader blobs or pointer toys.
- **Aceternity UI** (https://ui.aceternity.com/): richest "scroll scene" set: Container Scroll Animation, Hero Parallax, 3D Marquee, Parallax Scroll, Sticky Scroll Reveal, Tracing Beam, Timeline, Layout Grid, Bento Grid, Terminal, Compare, Canvas Reveal, Google Gemini Effect, Text Flipping Board, ASCII Art, Pixelated Canvas, Dither and Cloud shaders; live previews at `/live-preview/<slug>-demo`. Many items are pointer-driven or drawn objects (MacBook Scroll, Globe, Pin). Paid templates.
- **Magic UI** (https://magicui.design/): best "tech product" kit: Marquee, Terminal, Border Beam, Shine Border, Animated Beam, Number Ticker, Video Text, Bento Grid, Animated List, Hero Video Dialog, Safari / iPhone / Android frames, Flickering Grid, Animated Grid Pattern, Retro Grid, Light Rays, Progressive Blur, Dotted Map, Glyph Matrix, Pixel Image, Warp Background, File Tree, Code Comparison, Scroll Progress. Paid Pro templates.
- **React Bits** (https://reactbits.dev/): largest creative set in four groups: Text (Tech Text, Split Flap Text, Masked Heading, Count Up, Scroll Velocity, plus many banned reveal effects), Animations (Halftone Reveal, Pixel Transition, Scroll Expand, Logo Loop, Electric Border, Star Border), Components (Scroll Stack, Magic Bento, Circular Gallery, Card Swap, Dome Gallery, Flying Posters, Infinite Spiral, Depth Carousel, Drift Wall, Accordion Gallery, Border Glow, Counter), Backgrounds (Grid Scan, Faulty Terminal, Scanner, CRT Warp, Topography, Light Tunnel, Radar, Gradient Blinds, Grainient, Letter Glitch, Hyperspeed, Light Rays, Light Pillar, Beams, Pixel Blast, Dither, Neon Glyphs, Gradient ASCII, Micro Slats, Flux Lines, Dot Field).
- **Skiper UI** (https://skiper-ui.com/components): 107 numbered one-offs (skiper1 to skiper107): Dynamic Island, Siena parallax, infinite canvas, Apple feature block, projects showcase, expandable tab nav, text-roll nav, gooey, horizontal text reveal, Apple AI gradient, bouncy accordion, expand on hover, preloaders (stairs, double stairs, pixel, box, words). Many pointer items (banned).
- **Cult UI** (https://www.cult-ui.com/): shadcn-style blocks with an AI-product flavour: AI inputs, Terminal Animation, Code Block, Dynamic Island, Direction Aware Tabs, Border Beam button / card / input, Texture Card, Hero Dithering, Hero Color Panels, Hero Liquid Metal, Feature Sticky Section, Feature Carousel, Logo Carousel, Browser Window, iPhone and Mac frames, Grid Beam, Canvas Fractal Grid, Stripe Bg Guides, Shader Lens Blur, Distorted Glass, Edge Blur, Dither Image, Fluted Glass, Rolling Number, Pixel Heading, LightBoard; paid AI SDK agent blocks.
- **Motion Primitives** (https://motion-primitives.com/): small, clean primitives: Border Trail, Infinite Slider, Progressive Blur, Scroll Progress, Sliding Number, Animated Number, Image Comparison, Glow Effect, Carousel, Transition Panel, Text Roll, Morphing Dialog, Dock. Text Scramble, Magnetic, Spotlight, Tilt and Cursor are banned for us.
- **Origin UI** (https://originui.com/, now titled "coss ui"): form controls and inputs, almost no motion; only useful for order and contact form states.
- **Animata** (https://animata.design/): scroll set (Aperture Reveal, Scroll Reveal, Stacked Sections), image treatments (ASCII, CRT Screen, Dither, Glass, Halftone, Riso Print, VHS), Animated Border Trail, Marquee, backgrounds (Animated Beam, Grid, Moving Gradient), Bento "Eight", 40+ text animations (mostly banned).
- **uiverse.io** (https://uiverse.io/): community CSS / Tailwind snippets (285 patterns, 1,183 cards); fine for small CSS ideas, uneven quality.
- **SmoothUI** (https://smoothui.dev/): "React components. Made to move."; spring micro-interactions, timing reference only.
- **Kinetics by Colorion** (https://kinetics.colorion.co/): 162 spring animation examples with CSS / React code and prompts; good reference for press and hover timing.
- **Kokonut UI, Animate UI** (search results only, not captured): AI chat and input boxes, animated shadcn primitives; nothing we need.

### 1.2 Prompt libraries and AI site builders (the closest things to Scrolltide)

- **MotionSites** (https://motionsites.ai/): the closest Scrolltide copy: 500+ copy-paste prompts for scroll-built sites (Jasmine Cream Scroll, Burger Layers, Perfume Pour, Car Configurator, Weft Photo Corridor, CRT Dive, Headphone Scroll and more), MCP; $129 for 3 months, $279 a year, $399 lifetime, packs $49 for 2. Same rule as Scrolltide: study, never copy.
- **Aura.build** (https://www.aura.build/templates): AI site builder with a template wall (5,289 free, 615 pro, 70 paid when checked), "Copy prompt" and remix; heroes lean on cinematic AI imagery (not for us).
- **Superdesign** (https://www.superdesign.dev/library): prompt and style library for coding agents; mostly SaaS styles.
- **Vibe Prompts** (https://vibeprompts.dev/): 286 prompts in 25 categories; generic.
- **Kage** (https://kage.design/): inspiration plus prompts (657 designs, 3,474 components).
- **Cue** (cuedesign.space, search result only): Awwwards-style components with prompts; "$99 lifetime" claimed, not verified.
- **v0 templates** (https://v0.app/templates): Vercel community templates, mostly SaaS dashboards and landing pages.
- **Supahero** (https://www.supahero.io/): hero-section gallery; shows how many good heroes are just text plus one real product shot.
- **Aceternity templates** (https://ui.aceternity.com/templates) and **Magic UI Pro** (https://pro.magicui.design/): paid full templates (AI agent, SaaS, portfolio).
- **Readdy, HeroUI Pro, B12 prompt gallery** (search results only): generic AI builders; nothing new.

### 1.3 Shader and WebGL tools

- **Paper Shaders** (https://shaders.paper.design/): image filters (paper texture, fluted glass, water, image dithering, halftone dots and CMYK, lens distortion), logo filters (heatmap, liquid metal, gem smoke) and generative fields (mesh, static and radial gradients, dithering, grain gradient, dot orbit, dot grid, warp, spiral, swirl, waves, neuro noise, perlin, simplex, voronoi, pulsing border, metaballs, color panels, smoke ring, god rays). Good for pre-rendered stills; too heavy live on phones.
- **ShaderGradient** (https://www.shadergradient.co/): animated 3D gradient meshes; reads as a 3D blob, not for us.
- **Unicorn Studio** (https://www.unicorn.studio/templates): no-code WebGL scenes with filters Light / Dark, 3D, Text, Mouse, Dither, Blur, Light, Retro, Distortion, Color, Generative, Unicorn AI; most are mouse-driven or 3D.

### 1.4 Codrops demos (https://tympanus.net/codrops/demos/, latest 40 read)

- **Depth Scroll Effects** (https://tympanus.net/Demos/DepthScrollEffects/, Dec 7 2026): a corridor of photos in perspective you scroll through, 12 variations. See #17.
- **Atmospheric Depth Gallery** (https://tympanus.net/Tutorials/DepthGallery/): the whole background takes each image's colour, with mono hex readouts. See #18.
- **On-Scroll SVG Mask Transitions** (https://tympanus.net/Tutorials/SVGMaskScrollTransition/): full-bleed photos replace each other through horizontal blinds. See #10.
- **Scroll-Driven Polaroids** (https://tympanus.net/Tutorials/Scrollaroids/): photos in polaroid frames with film grain animate on scroll; nice framing idea for real photos.
- **Cinematic 3D Scroll** (https://tympanus.net/Tutorials/Cinematic3DScroll/): a curved band of images straightens into one full-screen image. See #12.
- **Grid To Full Preview** (https://tympanus.net/Tutorials/GridToFullPreview): a grid thumbnail grows into a full preview. See #10.
- **Bayer Dithering** (https://tympanus.net/Tutorials/BayerDithering): ordered-dither image treatment; transition use only.
- **On-Scroll Text Motion** (https://tympanus.net/Development/ScrollTextMotion/): pixel-font words move on scroll ("MENS ABSENS"). See #9 (static use).
- **Lookbook Hover Effects** (https://tympanus.net/Demos/LookbookHoverEffects/) and **Inline Hover Reveals** (https://tympanus.net/Demos/InlineHoverReveals/): editorial hover reveals; fine only where the image appears in place, never following the pointer.
- **Scroll Map** (https://tympanus.net/Tutorials/ScrollMap/): a route draws on a map as you read; not our content.
- **Curve Gallery** (https://tympanus.net/Tutorials/CurveGallery/) and **Kinetic Images** (https://tympanus.net/Tutorials/KineticImages): images on a curve or a spiral tower; the tower reads as a 3D object, skip it.
- **Palmer Draggable Grid** (https://tympanus.net/Tutorials/PalmerDraggableGrid/): draggable product grid; not a home-page need.
- **Rotating Slideshow** (https://tympanus.net/Tutorials/RotatingSlideshow/): OGL rotating strip of skewed images; heavy.
- **Grid Distortion** (https://tympanus.net/Development/GridDistortionEffect/): three.js pointer distortion; banned.
- **Lusion WebGL Scroll Sync** (https://webgl-scroll-sync.lusion.co/): image planes kept in sync with DOM scroll; shows how to scrub footage smoothly (#11).

### 1.5 Framer marketplace, AI category (https://www.framer.com/marketplace/templates/category/ai/, 30 newest read)

- **Eventide** (https://eventide.framer.ai/, free): black-hole shader hero "Every agent. One gravity." with a mono "Distance to horizon" readout; the readout is the idea to keep, not the shader.
- **Kyma** (https://kyma.framer.ai/, $129): lime bracket numbers like "[10X]", giant cropped wordmark; its stat rows are placeholders (they would be fake for us).
- **Oberon** (https://oberon.framer.website/, $129): grey hairline grid, orange numbered tags (01 INTRO, 02 AREAS, 03 PROCESS, 04 RESULTS), node diagram, ".01 to .04 How it works". Best section-numbering system seen.
- **Effica** (https://effica.framer.ai/, $129): glitch portrait and huge condensed caps; uses light-up text (banned).
- **Intelli** (https://intelli.framer.website/, $120): AI landscape hero with a placeholder stat row.
- **Aovix** (https://aovix.framer.website/): furry 3D sphere hero; banned type.

### 1.6 Galleries

- **Godly** (https://godly.website/, now redirects to https://recent.design/): curated; categories AI, Agency, SaaS, Technology.
- **Awwwards Sites of the Day** (https://www.awwwards.com/websites/sites_of_the_day/): read Sep 8 to Dec 9 2026; tech, AI and agency winners in 1.7.
- **Land-book** (https://land-book.com/?category=technology): lazy thumbnails; seen Replay, a global dollar account, an AI startup studio; mostly SaaS layouts.
- **Lapa Ninja** (https://www.lapa.ninja/): blocked by Cloudflare for automation; search shows about 1,360 technology examples (AI: Vapi, Runway, Brainfish, OpenAI, Cowboy Space).
- **Landing Love** (https://www.landing.love/) and **CodePen** demos: blocked by Cloudflare.

### 1.7 Awwwards Sites of the Day, Sep to Dec 2026 (tech, AI, agency)

- **Griflan Labs** (https://labs.griflan.com/, Dec 9): needs WebGPU; did not render here.
- **Continuance** (https://continuance.ai/, Dec 8): HUD loader "SYNCHRONIZING...", barcode and coordinate microtype, giant wordmark behind a 3D object (object banned; the microtype is the idea to keep).
- **premotio** (https://premotio.com/, Dec 7, plus Developer award): split headline left and right ("Designed already" / "Now make it (move)"), a tilted wall of design cards beside "Start with the good part". See #1.
- **Cyera "Secure the unknown"** (https://secure-the-unknown.cyera.com/, Nov 11, Active Theory): "Your browser is not supported" here.
- **Grail** (https://grail-app.com/, Nov 4, SOTD 7.35, Developer 7.57): Chapter 01 / 02 structure, giant serif caps, black to lilac colour-world switch, phone frame centre stage; floating 3D cards (banned).
- **DeepBook** (https://deepbook-v2-wip.webflow.io/, Nov 3, SOTD 7.37, Developer 7.07, HOLOGRAPHIK): black plus electric blue #1E6EF3 only, dot-field hero, pinned split panel cycling four statements, audience split cards. See 3.2.
- **MECHA** (https://mecha-xyz.webflow.io/, Oct 31, SOTD 7.28, Developer 7.27, widelab): white, sticky numbered index on the left, case studies with real photos and metric rows on the right, persistent CTA box. See 3.1.
- **Emotion Agency** (https://emotion-agency.com/, Oct 22): audio gate on entry; not capturable.
- **Obys FORMAT** (https://format.obys.agency/, Oct 19): giant pixel-block wordmark, circle-format editorial; type as architecture.
- **Signal-A** (https://signal-a.studio, Oct 18): editorial mono plus serif, case list with "Notable recognitions", mixed-font giant wordmark footer.
- **Neutomni** (https://neutomni.com/, Oct 13, SOTD 7.38, Developer 7.12): a web-design studio; giant red wordmark, plain promise line, process columns, founders. See 3.3.
- **Heron AI** (https://heronaiapp.com/, Oct 12): blocked here.
- **Riotters LiDAR Drone** (https://drone.riotters.com/, Oct 6): white, huge "Gear" type; faded ghost wordmark and grey-to-black light-up copy (both banned).
- **Cerebrium** (https://cerebrium.ai/, Sep 10): magenta 3D ribbons (banned); useful: a world-map card with mono "REGIONS: US-EAST-1 ..." and "CAPACITY 2000+" readout chips; its feature list lights up (banned).
- **USAvionix** (https://www.usavionix.com/, Sep 9, basement.studio): real aerial terrain photography with HUD callout tags, a thin-line node network, a mono status readout ("... [ONLINE]", "... [ACTIVE]", "LINK ... [ESTABLISHED]"); the drones are 3D renders (banned).
- **Seasats** (https://www.seasats.com/, Sep 8, Raw Materials): real ocean photography in an inset rounded frame, coloured chapter rail, pinned point-of-view scene with mono-tagged photo cards. See 3.4.
- **Obys GRIDS S03** (https://grids03.obys.agency/, Site of the Month): a course site where the grid is the content: timecoded index, column guides that turn into panels.
- Also from the Awwwards lists (dates not noted):
  - **Different** (https://www.different.ai/): serif headlines with italic accent words, numbered "01 CREATE / 02 ORCHESTRATE / 03 OPTIMIZE" cards, painted illustrations (banned).
  - **Iverson** (https://iverson.inc/): black studio site, compact boxed nav, real footage case gallery, big client names over full-bleed photos.
  - **XQL** (https://xql.group): "Growth partner for B2B technology companies", 3D glass icon in a hand (banned), their own stat row, a light-up paragraph (banned).
  - **Locomotive L.I.S.A.** (https://lisa.locomotive.ca/en): scramble loader and 3D CRT-head character (both banned), but a good chat-style start menu with quick-reply chips ("Start a project", "Join the team", "Drop a quick word", "Discover our culture").
  - **Moto** (https://www.moto-card.com/): "BUILT FOR MODERN WEALTH" condensed caps, 3D card render (banned), real photography.
  - **Atlas Motion** (https://atlasmotion.com/, by Lusion): grid-line intro "MOTION ○ SYSTEMS", cinematic real drone and macro photography, condensed caps; line-drawn motor (banned).
  - **Leonardo.ai**: blocked here.

### 1.8 Benchmark tech sites (no Awwwards award found or checked)

- **Linear** (https://linear.app/): dark; headline, two CTAs and the real product UI; static two-tone headings; pipeline diagram Intake → Plan → Build → Review; quotes as solid colour blocks; the phone version is a clean stack.
- **Vercel** (https://vercel.com/): white, huge clean type, rows of claim plus real customer screenshot plus feature list, mono "● ALL SYSTEMS NORMAL" pill, mega-footer.
- **Anduril** (https://www.anduril.com/): full-bleed real video hero, product bento of real photos with name, one line and ↗; phone = stacked photo cards; hero uses a text scramble. See 3.5.
- **Hadrian** (https://www.hadrian.co/): navy plus signal orange, chamfered HUD frames, mono orange labels, framed marquee "MANUFACTURE THE FUTURE AT HADRIAN", real factory photos; blueprint wireframe (drawn 3D, banned).
- **Factory** (https://factory.ai/): light industrial grey, mono, an install command line in the hero, dark UI cards, numbered 01 CONTROL / 02 GOVERNANCE / 03 VALUE cards, logo wall.
- **Raycast** (https://www.raycast.com/): dark with a red diagonal light, product UI in glass windows, tabbed category cards, mono "AI AGENT" label.
- **Resend** (https://resend.com/): serif "Email for developers", code block with language tabs; 3D cube (banned).
- **Cursor** (https://cursor.com/): light; product UI over a painting-like backdrop.
- **Lusion** (https://lusion.co/): "00%" loader counter, "+" marks on grid intersections, "Bold Ideas, Brought to Life", a showreel frame that grows on scroll; 3D objects (banned).
- **basement.studio** (https://basement.studio/): black, huge white sans, logo grid, featured project rows, a "HUMAN · MACHINE" switch; serves a clean Markdown version to agents. See #20.
- **Apple AirPods Pro** (https://www.apple.com/airpods-pro/): scroll-scrubbed product frames, real-number headlines ("2x more", "4x more"), photo carousel with dots and play / pause. See #11.

### 1.9 Could not be reviewed

lapa.ninja, landing.love and codepen.io (Cloudflare checks), heronaiapp.com, leonardo.ai, Cyera (unsupported browser),
Griflan Labs (needs WebGPU), Emotion Agency (audio gate), nothing.tech (cookie wall); next.lapa.ninja is outside this
environment's allowed network. WebFetch got 403 on motion-primitives.com/docs, land-book.com and lapa.ninja (screenshots
used instead).

---

## 2. Top 20 components and effects for a futuristic IT / tech home (b)

**Cost legend.** Build effort for us in vanilla JS/CSS including its phone version: S up to 2 h, M 2 to 5 h, L 5 to 10 h.
Then added weight and runtime risk on a phone at 4x CPU throttle. Licence is $0 for every item (our own code).

**Rules that apply to all 20.** Transform and opacity only; one shared rAF loop that measures once and caches; pause
everything offscreen (IntersectionObserver); `prefers-reduced-motion` shows the final state; touch devices get the phone
version; text is always at full strength (it may move as a block, never fade, blur, light up or stagger); no
text-stroke; letter-spacing 0 or positive; mono labels in IBM Plex Mono 12 px and up; images per rule 5 (1.5x the shown
size, hero 2x up to 2400 px, WebP q80 to 86, phone sources via srcset / picture).

### 1. Demo wall that tilts flat into one demo (hero)

- **Source:** Aceternity 3D Marquee https://ui.aceternity.com/components/3d-marquee (live: https://ui.aceternity.com/live-preview/3d-marquee-demo); Aceternity Hero Parallax https://ui.aceternity.com/components/hero-parallax; premotio https://premotio.com/ (SOTD Dec 7 2026).
- **What it does:** a big wall of real screenshots, tipped back in perspective, columns drifting up and down at different speeds. It says "a lot of real work, made with machine precision" in one look. Our twist: the first scroll lays the wall flat and flies one demo into a framed viewfinder.
- **Rebuild:** `.wall` grid of 4 to 5 columns with 3 to 4 real screenshots each (12 to 16 tiles; above-the-fold captures of our demos at 2x). Parent `transform: perspective(1800px) rotateX(50deg) rotateZ(-32deg)`. Each column loops with a CSS keyframe `translateY` (content duplicated, alternate directions, 40 to 60 s a loop). A HUD viewfinder (thin frame, corner brackets, caption "FIG. 01 · JOULE · PREMIUM · 7 PAGES") sits on the right at full strength from the first paint. Opening (desktop only): progress p from the `.stage`; `seg(p, 0, .7)` eases rotateX / rotateZ to 0 while scale and translate move the Joule tile exactly into the viewfinder (measure the tile's flat rect once at init: scale = frameW / tileW, translate = frame centre minus tile centre times scale; interpolate both with the rotations). `data-stop` on the `.stage` at the moment the wall is flat and the headline is fully in.
- **House-rule notes:** flat real screenshots in CSS perspective are not 3D objects; no pointer tilt; the viewfinder is HUD lines, not browser chrome (the browser-window look was /update's scrapped idea).
- **Phone:** no tilt, no pin. Headline, sub line and two 44 px+ buttons, one sharp framed Joule screenshot (source at least 1170 px wide), then one strip of 6 small screenshots drifting sideways by CSS keyframe inside an `overflow: hidden` box (paused offscreen and under reduced motion).
- **Cost:** L (6 to 8 h). 12 to 16 tiles about 900 px wide, 50 to 80 KB each, about 1 MB loaded after first paint (only the viewfinder image is preloaded). Risk medium: at most 16 tiles, `will-change: transform` only while the opening runs, stop the drift when the hero is offscreen.

### 2. Screen that stands up and grows as you scroll (real recording)

- **Source:** Aceternity Container Scroll Animation https://ui.aceternity.com/components/container-scroll-animation (live: https://ui.aceternity.com/live-preview/container-scroll-animation-demo); Lusion's showreel frame https://lusion.co/; Apple's "Take a closer look" https://www.apple.com/airpods-pro/.
- **What it does:** a big screen tilted back like a table top stands up and grows to full width while the heading above stays put. It turns a recording into a product reveal.
- **Rebuild:** `<figure class="hud">` holding a muted, looping, `playsinline` `<video>` (a real 2x screen recording of a demo being scrolled; Sentinel, our most "tech" demo, or Joule) with a WebP poster. The shared rAF maps the section's progress to `rotateX(22deg → 0) scale(.86 → 1)` (perspective on the parent). Frame: 1 px hairline, corner brackets, mono caption ("FIG. 02 · SENTINEL · PROFESSIONAL · 3 PAGES"). No drawn tablet bezel, no fake browser bar.
- **Phone:** flat frame, no tilt; poster first, the video plays muted only while in view and is skipped under Save-Data or reduced motion (the poster stays).
- **Cost:** M (3 to 4 h incl. the recording). Video 720p H.264 plus WebM, 1.5 to 3 MB desktop (lazy); phone version about 1 MB; poster about 150 KB. Risk low.

### 3. Bento grid of real facts and real screens

- **Source:** Magic UI Bento Grid https://magicui.design/docs/components/bento-grid; Aceternity Bento Grid https://ui.aceternity.com/components/bento-grid; Animata Bento "Eight" https://animata.design/docs/bento-grid/eight; React Bits Magic Bento https://reactbits.dev/components/magic-bento (without its spotlight, tilt and particles); Anduril's product bento https://www.anduril.com/; Linear's feature cards https://linear.app/.
- **What it does:** mixed-size cards, each one true statement plus one real visual, read in seconds. Every AI / tech site now uses it for "what you get".
- **Rebuild:** CSS grid with `grid-template-areas` (desktop 4 columns by 3 rows), hairline borders, 16 px radius, IBM Plex Mono tag top-left ("01 / HAND-CODED"). Cards, all true: the big card loops a recording of a demo; "Hand-coded from a blank page" with a few real lines of markup from a demo; "Pay once" with the real ladder $284 / $568 / $994; "Three rounds of refinement" with three round markers; "On-time delivery, or a full refund"; "Care Plan, $48/month, cancel anytime"; "Built for phones" with a real phone capture of a demo; "21 demos to look through". At most one small motion per card (transform only, starts in view). Hover: border colour plus a 2 px lift; nothing follows the pointer.
- **Phone:** one column, ordered by importance, visuals as posters, one moving thing at a time.
- **Cost:** M (4 to 5 h). Images about 300 to 500 KB, lazy. Risk low.

### 4. Border beam (a light running around one edge)

- **Source:** Magic UI Border Beam https://magicui.design/docs/components/border-beam and Shine Border https://magicui.design/docs/components/shine-border; Motion Primitives Border Trail https://motion-primitives.com/docs/border-trail; React Bits Star Border https://reactbits.dev/animations/star-border and Electric Border https://reactbits.dev/animations/electric-border; Cult UI Border Beam Card https://www.cult-ui.com/docs/components/border-beam-card; Animata Animated Border Trail https://animata.design/docs/motion/animated-border-trail.
- **What it does:** a short bright arc travels around a card's or button's edge. It says "this is the one" without a badge.
- **Rebuild (our own CSS; `--diag` set once from JS as the card's diagonal in px):**

  ```css
  .beam{position:relative;overflow:hidden;isolation:isolate;border-radius:16px}
  .beam::before{content:"";position:absolute;left:50%;top:50%;width:var(--diag,150%);aspect-ratio:1;z-index:-2;
    background:conic-gradient(from 0turn,transparent 0 80%,var(--signal) 90%,transparent 97%);
    transform:translate(-50%,-50%);animation:beam 5s linear infinite}
  .beam::after{content:"";position:absolute;inset:1px;border-radius:15px;z-index:-1;background:var(--panel)}
  @keyframes beam{to{transform:translate(-50%,-50%) rotate(1turn)}}
  @media (prefers-reduced-motion:reduce){.beam::before{animation:none}}
  ```

  Only the rotation animates (composited, no repaint). Use on exactly two things: the Professional card ("Most popular") and the final Get started button. Never on text.
- **Phone:** same, on the Professional card only; `animation-play-state: paused` offscreen; reduced motion shows a static gradient edge.
- **Cost:** S (1 h), about 1 KB. Risk low.

### 5. Sticky stacking cards

- **Source:** React Bits Scroll Stack https://reactbits.dev/components/scroll-stack; Animata Stacked Sections https://animata.design/docs/scroll/stacked-sections; Cult UI Feature Sticky Section https://www.cult-ui.com/docs/components/feature-sticky-section.
- **What it does:** big cards pin one after another and pile up like a deck, so a sequence feels physical.
- **Rebuild:** each card `position: sticky; top: calc(96px + var(--i) * 16px)`; the covered card scales to .96 from the shared progress (transform only). No dark overlay on covered cards (that would fade their text). Real content: 01 Concept, 02 Three rounds of refinement, 03 Final delivery ("After your last round of revisions we polish everything and deliver the finished code."), 04 Optional Care Plan ($48/month).
- **Phone:** the same cards as a plain vertical list with number tags; no sticky, nothing cut off.
- **Cost:** S (2 h). Risk low.

### 6. Terminal / build-log window (without the typing effect)

- **Source:** Magic UI Terminal https://magicui.design/docs/components/terminal; Aceternity Terminal https://ui.aceternity.com/components/terminal (live: https://ui.aceternity.com/live-preview/terminal-demo); Cult UI Terminal Animation https://www.cult-ui.com/docs/components/terminal-animation; Factory's install line https://factory.ai/.
- **What it does:** a mono window that looks like a build running: the most direct "IT company" signal there is. The libraries type characters one by one, which is banned for us.
- **Rebuild:** every line is in the DOM at full strength. The window clips a `<pre>` that steps up one line height every 1.2 to 1.6 s (CSS transition on `transform`; lines duplicated so the loop is seamless), like a live feed. A blinking block cursor (a bar, not text) and a progress bar (`scaleX`) add the "running" feel. Lines must be true, for example `package  Professional · 2-3 pages · $568 · paid once`, `refine   3 rounds included`, `deliver  on time, or a full refund`, `care     optional · $48/month · cancel anytime`, plus numbers measured from our own build output. No invented deploy counts or uptime. The last line is the real Get started button styled as a prompt ("> Get started").
- **Phone:** a static window with the last six lines; the button stays a full 44 px+ button.
- **Cost:** S to M (2 h), about 2 KB. Risk low.

### 7. Marquee ticker of real facts and demo names

- **Source:** Magic UI Marquee https://magicui.design/docs/components/marquee; Motion Primitives Infinite Slider https://motion-primitives.com/docs/infinite-slider; React Bits Logo Loop https://reactbits.dev/animations/logo-loop and Scroll Velocity https://reactbits.dev/text-animations/scroll-velocity; Magic UI Scroll Based Velocity https://magicui.design/docs/components/scroll-based-velocity; Hadrian's framed marquee https://www.hadrian.co/.
- **What it does:** an endless strip between two hairlines; reads as "always running".
- **Rebuild:** duplicated track, CSS keyframe `translateX(0 → -50%)` linear. Desktop: scroll speed nudges `animation.playbackRate` through the Web Animations API (no per-frame layout). At most two strips: facts ("Hand-coded from a blank page · No templates · Paid once · Three rounds of refinement · On-time delivery or a full refund · From $284 · Care Plan $48/month · 21 demos") and demo names in IBM Plex Mono ("JOULE · GRAIN · AUREL · SENTINEL · LEDGERLINE · HALDEN ..."). Full strength, 14 px and up.
- **Phone:** one strip, slower, paused offscreen; reduced motion shows a static wrapped list.
- **Cost:** S (1 h), about 1 KB. Risk low.

### 8. Instrument layer: hairline grid, "+" marks, scan line, HUD frames, mono tags

- **Source:** "+" marks on grid intersections at Vercel https://vercel.com/ and Lusion https://lusion.co/; Magic UI Flickering Grid https://magicui.design/docs/components/flickering-grid and Animated Grid Pattern https://magicui.design/docs/components/animated-grid-pattern; React Bits Grid Scan https://reactbits.dev/backgrounds/grid-scan and Scanner https://reactbits.dev/backgrounds/scanner; Cult UI Grid Beam https://www.cult-ui.com/docs/components/grid-beam and Stripe Bg Guides https://www.cult-ui.com/docs/components/stripe-bg-guides; Aceternity Canvas Reveal corners https://ui.aceternity.com/components/canvas-reveal-effect; HUD framing at Continuance https://continuance.ai/, Hadrian https://www.hadrian.co/, USAvionix https://www.usavionix.com/; numbered tags at Oberon https://oberon.framer.website/.
- **What it does:** the whole page sits on a visible engineering grid: crosshair marks, corner brackets around media, numbered mono tags ("02 / SHOWROOM"), coordinate-style captions, one slow scan line. This is most of the "futuristic IT" feeling and costs almost nothing.
- **Rebuild:** column guides as a static `repeating-linear-gradient` (no JS); "+" marks as 9 px pseudo-elements on section corners; HUD corner brackets from 8 tiny `linear-gradient` backgrounds on the frame; chamfered corners with a static `clip-path: polygon()` (never animated); IBM Plex Mono 12 px uppercase tags with positive letter-spacing; one 1 px scan line looping `translateY` in the hero (desktop); flickering cells only in the hero, either one small canvas at DPR 1 capped at 30 fps or about 24 absolutely placed squares animating opacity, paused offscreen. A status pill only with a true message (for example "● 21 demos live").
- **Phone:** grid lines, "+" marks, brackets and tags stay (static, free); no scan line, no flicker.
- **Cost:** S (1 to 2 h), about 2 KB. Risk low.

### 9. Dot-matrix numerals (and an optional LED strip)

- **Source:** Cult UI Pixel Heading https://www.cult-ui.com/docs/components/pixel-heading-char and LightBoard https://www.cult-ui.com/docs/components/lightboard; Magic UI Glyph Matrix https://magicui.design/docs/components/glyph-matrix; Animata LED Board (https://animata.design/docs, Cards); Codrops On-Scroll Text Motion https://tympanus.net/Development/ScrollTextMotion/.
- **What it does:** numbers in a dot-matrix face read as a display panel; instant "tech".
- **Rebuild:** Google Font Doto (checked, served by Google Fonts) for big numerals only: $284 / $568 / $994, "03" rounds, "21" demos, section numbers 01 to 08. Static, full strength, 28 px and up, default or wider spacing (check that dots of neighbouring digits never touch). Optional LED strip: a dot-grid panel (`radial-gradient` dots) with one Doto line moving as a marquee under #7's rules. No per-dot lighting up of letters.
- **Phone:** the same font (it is just type); no LED strip.
- **Cost:** S (1 h), Doto woff2 subset about 20 to 40 KB. Risk none.

### 10. Blinds and aperture reveals between full-bleed images

- **Source:** Codrops On-Scroll SVG Mask Transitions https://tympanus.net/Tutorials/SVGMaskScrollTransition/; Animata Aperture Reveal https://animata.design/docs/scroll/aperture-reveal; React Bits Scroll Expand https://reactbits.dev/animations/scroll-expand; Codrops Grid To Full Preview https://tympanus.net/Tutorials/GridToFullPreview.
- **What it does:** the next big image arrives through horizontal slats or a growing window instead of a hard cut; a machine-shutter feel.
- **Rebuild without animating clip-path or masks (both repaint):** blinds are 10 to 12 slat divs in the page colour laid over the image, each going `scaleY(1 → 0)` with alternating `transform-origin` and small offsets between slats (fine, they are not text). Aperture: the image sits in a wrapper that scales up from a small window while the image counter-scales (FLIP), so the picture never distorts. Keep text off the image while slats move (no half-covered words).
- **Phone:** one short slat reveal (0.4 s) on entering, or none.
- **Cost:** M (2 to 3 h). Risk low to medium (keep to 12 slats).

### 11. Scroll-scrubbed real build sequence ("block by block")

- **Source:** Apple AirPods Pro https://www.apple.com/airpods-pro/; Lusion WebGL Scroll Sync https://webgl-scroll-sync.lusion.co/; MotionSites prompts such as "Headphone Scroll" https://motionsites.ai/ (study only).
- **What it does:** scrolling scrubs a frame sequence. Ours is honest and on-message: one real demo assembling on a blank page, block by block, which is the current home's own line "Every site starts from a blank page. Then we build it, block by block."
- **Rebuild:** capture 48 to 72 frames with Playwright from a real demo (frame k shows the first k blocks of the finished page); WebP 1600 px wide, q80. Draw to one `<canvas>` from the shared rAF (frame = round(p × (N - 1)), nearest loaded frame if the exact one is not ready); load progressively with `createImageBitmap` after the hero; draw only when the frame index changes. HUD caption counts real blocks ("BLOCK 07 / 12").
- **Phone:** no scrub. A 6 to 8 s muted MP4 of the same build that plays in view (poster first), or three stills (blank, half, finished).
- **Cost:** L (5 to 7 h with the capture script). 48 frames at about 45 KB is about 2.2 MB on desktop, lazy; phone MP4 about 1 MB. Risk medium (decode cost).

### 12. Pinned horizontal gallery of demos

- **Source:** Aceternity Hero Parallax https://ui.aceternity.com/components/hero-parallax; Codrops Cinematic 3D Scroll https://tympanus.net/Tutorials/Cinematic3DScroll/ and Curve Gallery https://tympanus.net/Tutorials/CurveGallery/; React Bits Circular Gallery https://reactbits.dev/components/circular-gallery and Flying Posters https://reactbits.dev/components/flying-posters; Aceternity Apple Cards Carousel https://ui.aceternity.com/components/apple-cards-carousel.
- **What it does:** vertical scroll moves a row of large demo cards sideways; each card is a real screenshot with name, package, pages and "Open demo".
- **Rebuild:** section height equals the track width; sticky inner; the shared rAF sets `translateX` from progress (sizes measured once and on resize). Optional gentle curve: each card gets a small `rotateY` from its x position (flat images, perspective on the track).
- **Phone:** no pin and no page-level sideways scroll: stacked cards (Anduril) or a contained scroll-snap strip with a visible peek and dots.
- **Cost:** M (3 to 4 h). 21 screenshots about 1.2 to 1.5 MB desktop and 0.6 MB phone, both lazy. Risk low to medium.

### 13. Sticky index plus case-study column (the MECHA pattern)

- **Source:** MECHA https://mecha-xyz.webflow.io/ (SOTD plus Developer award); Aceternity Sticky Scroll Reveal https://ui.aceternity.com/components/sticky-scroll-reveal; Cult UI Feature Sticky Section https://www.cult-ui.com/docs/components/feature-sticky-section; DeepBook's pager https://deepbook-v2-wip.webflow.io/; Obys GRIDS index https://grids03.obys.agency/.
- **What it does:** a sticky numbered list on the left, case studies scrolling past on the right. Long content stays navigable and feels like a control panel.
- **Rebuild:** CSS grid 5 / 7, left column `position: sticky`; IntersectionObserver on the right-hand items sets the active index; a marker bar moves with `translateY` and the big Doto number swaps. Inactive items keep full colour (lists that light up are banned). Each case: two or three real screenshots, a spec row (package, pages, fonts, palette swatches read from the demo's own CSS) and "Open demo". Top three: Joule (Premium · 7 pages), GRAIN (Professional · 3 pages), Aurel (Starter · 1 page).
- **Phone:** no sticky index; every case gets its own numbered header and the cases stack.
- **Cost:** M (3 to 4 h). Risk low.

### 14. Package switcher with a rolling real price

- **Source:** Magic UI Number Ticker https://magicui.design/docs/components/number-ticker; Motion Primitives Sliding Number https://motion-primitives.com/docs/sliding-number and Animated Number https://motion-primitives.com/docs/animated-number; Cult UI Rolling Number https://www.cult-ui.com/docs/components/rolling-number; React Bits Count Up https://reactbits.dev/text-animations/count-up; Raycast's tabs https://www.raycast.com/.
- **What it does:** a segmented control Starter / Professional / Premium; the price rolls like an odometer between $284, $568 and $994 while the pages (1 / 2-3 / 4-7) and the list swap.
- **Rebuild:** each digit is a 0 to 9 column inside a window one line tall (tall enough that no digit is clipped at rest). Switching sets `translateY` on all columns at once with the same duration (no per-digit stagger). The real price is in the DOM from first paint (`aria-live="polite"` text; digit columns `aria-hidden`). Never count up from 0. "Most popular" stays on Professional; each card keeps its real Whop checkout link.
- **Phone:** same control with 44 px segments; the roll stays (cheap) or is instant under reduced motion; cards stack below.
- **Cost:** S to M (2 h). Risk low.

### 15. Tracing-beam rail for the process

- **Source:** Aceternity Tracing Beam https://ui.aceternity.com/components/tracing-beam, Timeline https://ui.aceternity.com/components/timeline and Google Gemini Effect https://ui.aceternity.com/components/google-gemini-effect; Magic UI Animated Beam https://magicui.design/docs/components/animated-beam; Animata Animated Beam https://animata.design/docs/background/animated-beam; Linear's pipeline (Intake → Plan → Build → Review) https://linear.app/.
- **What it does:** a thin rail fills as you read the steps; small light pulses run along the connectors like data moving through a pipeline.
- **Rebuild:** rail = 1 px line with an inner bar on `scaleY(progress)` (origin top). Connectors are straight segments, so a pulse is a small gradient bar moving with `translate` (no `stroke-dashoffset` animation on long paths). Steps are the real ones: Concept → three rounds of refinement → final delivery → optional Care Plan.
- **Phone:** the rail is drawn at full height with step dots; no pulses.
- **Cost:** S (1 to 2 h). Risk low.

### 16. Video-in-text wordmark

- **Source:** Magic UI Video Text https://magicui.design/docs/components/video-text; Iverson's giant client names over footage https://iverson.inc/.
- **What it does:** a giant word filled with moving footage of our demos; a closing "wow" above the footer.
- **Rebuild:** a muted looping `<video>` of demo footage with a static CSS `mask-image` made from an inline SVG of the word (the mask never animates); a solid colour layer behind so the letters never look faded on dark frames; the word is decorative (`aria-hidden`) beside a real heading. Solid letters, no outlines.
- **Phone:** the same word filled with a still WebP via `background-clip: text`; no video.
- **Cost:** S to M (2 h); footage 1 to 2 MB desktop, lazy. Risk low to medium (one video decode).

### 17. Depth corridor of demos (desktop extra)

- **Source:** Codrops Depth Scroll Effects https://tympanus.net/Demos/DepthScrollEffects/ (Dec 7 2026); Codrops Atmospheric Depth Gallery https://tympanus.net/Tutorials/DepthGallery/; React Bits Depth Carousel https://reactbits.dev/components/depth-carousel.
- **What it does:** you travel down a corridor of screenshots set in depth, left and right, like flying past screens.
- **Rebuild:** `perspective: 1000px` on the scene; each card `translate3d(±x, 0, -i × 600px)`; scroll moves the camera group's `translateZ`; cards far away or already passed get `visibility: hidden`. At most 10 cards. Desktop only.
- **Phone:** replaced by stacked cards.
- **Cost:** L (4 to 6 h). Risk medium (big layers; test at 4x throttle on desktop too).

### 18. Colour world per demo plus a spec readout

- **Source:** Codrops Atmospheric Depth Gallery https://tympanus.net/Tutorials/DepthGallery/; Grail https://grail-app.com/ (black to lilac switch); Eventide's mono readout https://eventide.framer.ai/.
- **What it does:** as each top demo comes into focus the section takes on that demo's colours, and a mono readout lists its real fonts and hex codes. Shows craft and range in one move.
- **Rebuild:** one fixed colour layer per demo stacked behind the section, crossfaded with `opacity` (never animate `background-color`); the readout swaps instantly as a block (no scramble). Data read from each demo's CSS variables.
- **Phone:** no colour switching; each case card shows a small swatch row and its font names.
- **Cost:** S to M (2 to 3 h incl. extracting the palettes). Risk low.

### 19. Parallax screenshot columns (the all-demos wall)

- **Source:** Aceternity Parallax Scroll https://ui.aceternity.com/live-preview/parallax-scroll-demo; Aceternity Parallax Hero Images https://ui.aceternity.com/components/parallax-hero-images; Seasats's layered photo cards https://www.seasats.com/.
- **What it does:** three columns of real screenshots move at different speeds as you scroll, showing all 21 demos without a pinned scene.
- **Rebuild:** three columns, each moved with `translateY` from the shared progress (for example -12%, 0, +12% over the section); every tile links to its demo and carries a mono label (NAME · PACKAGE · PAGES); lazy images.
- **Phone:** a static two-column thumbnail grid; each tile is a 44 px+ tap target with its label; no parallax.
- **Cost:** S to M (2 to 3 h). 21 tiles about 1 MB desktop and 0.5 MB phone, lazy. Risk low.

### 20. Human / Machine view plus /llms.txt

- **Source:** basement.studio https://basement.studio/ ("HUMAN · MACHINE" switch; the site also serves a clean Markdown version to agents).
- **What it does:** a small switch flips the page into a plain monospace "machine" view of the facts (packages, prices, process, guarantee, Care Plan, contact), and the site ships /llms.txt so AI assistants describe us correctly. A real "AI-ready" feature, not decoration.
- **Rebuild:** `data-view="machine"` on `<html>` shows a pre-rendered `<main>` set in IBM Plex Mono, generated from the same data as the page; the build writes /llms.txt from that data. The switch is a normal button with a visible pressed state.
- **Phone:** the same switch, in the footer.
- **Cost:** S to M (2 to 3 h), about 3 KB. Risk none.

### Pick one per job

| Job on the page | Use | Notes |
|---|---|---|
| Hero / opening | #1 with #8 and #9 | one scroll plays, `data-stop` when flat |
| One showcase moment | #2 | once only, on the first top demo |
| Top three demos | #13 with #18 | real spec rows, colour worlds |
| All 21 demos | #19 by default | #12 if one more pinned scene is wanted; #17 only as an extra desktop "wow" |
| What you get | #3 and #7 | only true facts |
| How we build | #11 with #15 | #5 if #11 is cut |
| Packages | #14 with #4 and #9 | beam on Professional only |
| Close | #6, #16, #20 | the button opens the existing Get started popup |

### 2.21 Also considered (allowed, lower priority)

- **Before / after slider**, blank page vs finished demo (Motion Primitives Image Comparison https://motion-primitives.com/docs/image-comparison, Aceternity Compare https://ui.aceternity.com/components/compare). Dragging is user input, not pointer-following.
- **Morphing dialog** for Get started (Motion Primitives Morphing Dialog): the popup grows out of the button with a FLIP transform.
- **Dynamic Island nav pill** (Skiper UI, Cult UI): a compact nav that widens to show the current section name.
- **Chat-style start menu** with quick-reply chips (Locomotive L.I.S.A.): "One page / A few pages / The full site" leading to the real packages; messages static, no typing effect, no fake AI.
- **Split headline** left / right (premotio); **bracket numbers** like "[3]" (Kyma); **orange numbered section tags** (Oberon); **static two-tone headings** with the second sentence in the accent colour (Linear).
- **Progressive blur** at the edges of scroll areas (Magic UI, Motion Primitives): desktop, small areas only (`backdrop-filter` is costly).
- **Light rays / god rays** (Magic UI Light Rays, React Bits Light Rays, Paper Shaders): desktop hero only as a faint light; a still image on phones.
- **Fluted or distorted glass** over a real photo (Cult UI, Paper Shaders): pre-render it as an image.
- **Dither, halftone and pixel transitions** (Codrops Bayer Dithering, React Bits Halftone Reveal and Pixel Transition, Magic UI Pixel Image, Animata Dither): only as a quick transition into a sharp image, never the resting state (rule 5).
- **Grid to full preview** (Codrops), **accordion gallery** (React Bits), **expand on hover** (Skiper UI): desktop hover niceties.
- **Inset rounded hero frame** and **chapter rail** (Seasats), **persistent CTA box** (MECHA): layout patterns, see section 3.
- **Preloader counter** (Lusion "00%", Skiper UI stairs / pixel / box): only if it counts real assets, short and skippable; keep the existing loader.
- **Scroll progress bar** (Motion Primitives Scroll Progress): thin top bar on `scaleX`.

### 2.22 Banned (do not use, not even a little)

- **Text reveals:** Text Scramble (Motion Primitives); Decrypted, Scrambled, Shiny, Blur, Split, Fuzzy and Glitch text (React Bits); Hyper Text (Magic UI); Text Generate Effect, Typewriter, Flip Words (Aceternity); Text Roll used as a reveal; Letter Glitch with readable words; the scramble loaders on Anduril and L.I.S.A.
- **Light-up text:** scroll light-up paragraphs and lists (XQL, Riotters, Effica, Eventide, Cerebrium), dimmed inactive items in an index, faded ghost wordmarks (Riotters).
- **Anything that follows the pointer:** Spotlight, Card Spotlight, Glowing and Magic Card, Magic Bento's spotlight and tilt, Lens, Pointer, Smooth Cursor, Magnetic, Tilt, Image Trail, Grid Distortion, hover-follow reveals, Unicorn Studio mouse scenes, custom cursors.
- **3D objects and drawings:** Globe / Cobe, Icon Cloud, Orbiting Circles, decorative Dotted Map, MacBook Scroll, Pin, ShaderGradient blobs, liquid-metal logos, 3D renders (Moto card, XQL glass icon, L.I.S.A. TV head, Continuance object, Aovix sphere, Resend cube, Cerebrium ribbons), isometric illustrations (DeepBook), blueprint wireframes (Hadrian), painted or AI illustrations (Different, Aura heroes).
- **Outlined letters:** Aceternity Text Hover Effect and any `-webkit-text-stroke`.
- **Fake proof:** logo walls of companies we have not worked with, placeholder stat rows (Kyma, Intelli), invented uptime or deploy counters, "AI" prompt boxes that do nothing.
- **Other:** Webcam Pixel Grid (camera permission for decoration), audio gates (Emotion Agency), the browser-window / search-bar framing as the main idea (scrapped /update).

---

## 3. Five award-level page flows to learn from (c)

### 3.1 MECHA (https://mecha-xyz.webflow.io/): Awwwards SOTD Oct 31 2026 (7.28) plus Developer Award (7.27), widelab

- **Flow as captured:** white page and a big statement; then a left sticky index of numbered companies (01 Tomorrow Recycling, 02 Aescape, ...) beside a right column of case studies, each with real photos and a row of metrics; a burgundy "Join the revolution" CTA box stays bottom-right the whole way.
- **Learn:**
  1. Index plus detail is the right shape for 21 demos: the list proves volume, the detail proves quality.
  2. A fixed case anatomy (title, photos, facts row, link, in the same order every time) makes a long page feel engineered.
  3. One persistent CTA box on desktop = our "Get started · from $284" dock (phones keep the nav button instead; a fixed bottom bar covers content).
  4. Restraint: one accent colour on a plain ground; the pictures do the talking.
- **Skip:** its 3D bits and any dimmed index items.
- **Maps to:** #13, #18, #3.

### 3.2 DeepBook (https://deepbook-v2-wip.webflow.io/): SOTD Nov 3 2026 (7.37) plus Developer (7.07), HOLOGRAPHIK

- **Flow as captured:** black and electric blue #1E6EF3, nothing else; dot-field arcs in the hero; a pinned split panel (blue statement panel left, white visual panel right with pager dots) stepping through four statements; then two audience cards (Builders / Traders) with bullets and their own CTAs.
- **Learn:**
  1. A strict two-colour system reads as "tech" instantly and makes every screen look designed.
  2. One idea per screen: the pinned split panel with a pager is a clean way to say our three differentiators (hand-coded from a blank page, pay once, on-time delivery or a full refund). Statements swap as whole blocks, never fade in.
  3. The audience split maps to our packages: one page / a few pages / the full site, each with its own CTA.
  4. Texture comes from dots and lines, not objects.
- **Skip:** the isometric drawings (use real screenshots).
- **Phone:** the pinned panel becomes stacked statement cards.
- **Maps to:** #8, #9, #14.

### 3.3 Neutomni (https://neutomni.com/): SOTD Oct 13 2026 (7.38) plus Developer (7.12); a web-design studio, our direct peer

- **Flow as captured:** giant red wordmark (#CF1830); a plain promise ("We build websites for people who care as much as we do"); the process as three columns rising like bars (Design / Webflow Build / Post-launch Support); a manifesto with the founders' photo; italic serif accent words.
- **Learn:**
  1. A studio site can win with type, process and people alone; no fake proof needed.
  2. Three rising process columns map exactly onto our Design → Build with three rounds of refinement → Care Plan ($48/month).
  3. A giant wordmark works as architecture (solid letters, no outline, no negative tracking).
  4. The founder belongs near the end, after the work (the current home already has a Founder block; a photo only if Ryder wants one).
- **Maps to:** #5, #15, #16.

### 3.4 Seasats (https://www.seasats.com/): SOTD Sep 8 2026, Raw Materials

- **Flow as captured:** full-bleed real ocean photography inside an inset rounded frame; a coloured vertical chapter rail on the right; a pinned point-of-view scene with photo cards tagged in mono ("GHOST FLEET", "LOCATION - ILLEGAL FISHING"); mission sections.
- **Learn:**
  1. Real photography carries "future" better than any shader: this is Ryder's "high quality images" point.
  2. The inset rounded hero frame (a margin of page colour around the media) looks premium and keeps the nav readable.
  3. A chapter rail tells you where you are on a long page.
  4. Mono data tags pinned on pictures = our labels on demo screenshots.
- **Skip:** its light-up list.
- **Maps to:** #8, #10, #19.

### 3.5 Anduril (https://www.anduril.com/): benchmark for the defence-tech feel and for phones (no Awwwards award found; award-verified alternate: USAvionix, SOTD Sep 9 2026)

- **Flow as captured:** full-bleed real underwater video with almost no text; a product bento of real photos, each with a name, one line and ↗ (Arsenal-2, Steelfin, Barracuda, Lattice, Fury, Roadrunner, Menace, Dive-XL); platform rows; news; a manifesto poster pair. On the phone everything becomes stacked full-width photo cards.
- **Learn:**
  1. Catalogue as bento: one real picture, a name, one line and an arrow per product = our demos.
  2. Let real footage open the page and keep the headline short.
  3. The phone version is calm: stacked cards, no pins. Copy this approach for our phone build.
  4. Proof for rule 2: the hero scramble was unreadable in our phone capture ("WITR KNFKXMON DOMR").
- **Maps to:** #2, #3, #19 and the whole phone build.

### 3.6 Honourable mentions (one thing each)

- **Linear:** the pipeline diagram for the process; static two-tone headings; the clean phone stack.
- **Vercel:** rows of claim plus real screenshot plus feature list; a status pill only when it is true.
- **Factory:** a command-line style CTA; numbered cards.
- **Raycast:** tabbed cards (our package switcher).
- **USAvionix:** HUD callouts and mono status readouts over real aerial photography.
- **premotio:** split headline beside a tilted wall of work.
- **Grail:** chapters and a colour-world switch.
- **Hadrian:** framed marquee, chamfered HUD frames, mono labels in one signal colour.
- **Lusion:** "+" grid marks, a showreel frame that grows on scroll.
- **Apple AirPods Pro:** scrubbed frames and real-number headlines.
- **Obys GRIDS:** the grid as content, a timecoded index.
- **Iverson:** big case names over real footage.

---

## 4. How this maps onto update2 (proposal; merge with the other research files)

### 4.1 Desktop (1440)

1. **Loader:** keep the existing `.ld`; optional HUD styling with a real asset count.
2. **Hero / opening (#1, #8, #9):** graphite stage on the hairline grid; headline, sub line, "Get started" and "See the demos", all at full strength from the first paint; the tilted wall of real demo screenshots drifting; viewfinder "FIG. 01 · JOULE · PREMIUM · 7 PAGES"; one scroll flattens the wall into the viewfinder; `data-stop` when flat.
3. **Fact ticker (#7).**
4. **Top three demos (#13, #18, #2):** sticky index 01 Joule / 02 GRAIN / 03 Aurel; colour worlds; the first case stands up as a recording.
5. **All 21 demos (#19):** parallax columns, every tile a link.
6. **What you get (#3):** bento of real facts.
7. **How we build (#11, #15):** a real demo built block by block on scroll, with the process rail (Concept → three rounds of refinement → final delivery → optional Care Plan).
8. **Packages (#14, #4, #9):** switcher with the rolling price, three cards with their Whop links, the beam on Professional, the guarantee line, the Care Plan card.
9. **Review:** the one real Whop review in a HUD frame ("5.0 · 1 verified review on Whop", Moshe, Sports Culture). No carousel, no extras.
10. **Close (#6, #16, #20):** terminal-style CTA opening the existing Get started popup, the video-in-text wordmark, the Human / Machine switch in the footer.

### 4.2 Phone (390)

1. Short loader. 2. Hero: headline, sub line, two buttons, framed Joule screenshot, drifting thumbnail strip.
3. One-line ticker. 4. Top three demos as stacked full-width cards with swatches and "Open demo".
5. All demos as a two-column thumbnail grid. 6. Bento as one column. 7. Process: short autoplaying build clip plus a
static rail with the steps. 8. Packages: segmented control, rolling price, stacked cards, beam on Professional.
9. Review card. 10. Static CTA window, still-image wordmark, Machine switch.
No pins, no tilt, no scrub, nothing sideways, one moving thing per screen, transform and opacity only, 60 fps at 4x
throttle, tap targets 44 px and up, every icon exactly centred in its circle.

### 4.3 Type, colour, images

- **Display:** Geist (or Space Grotesk / Sora) at letter-spacing 0. Most tech sites run -0.02 to -0.05 em; we must not.
- **Labels:** IBM Plex Mono, 12 px and up, uppercase, about +0.06 em. **Numerals:** Doto, large sizes only. All five fonts checked on Google Fonts.
- **Colour:** a graphite base and one signal accent per scene (two to three colours a scene, per the playbook): electric lime (Linear / Kyma feel), electric blue (DeepBook) or signal orange (Hadrian). Avoid navy plus cream (the scrapped /update). The demo colour worlds (#18) are the only place many colours meet.
- **Images:** our demos are the photography: 2x Playwright captures and screen recordings, WebP q80 to 86 per rule 5, phone sources through srcset / picture. Optional licensed real photography of hardware for texture; never generated pictures.
- **Copy:** no em dashes in visible copy; every number on the page is one from 4.4.

### 4.4 Real facts used above (check against demos-and-content.md before writing copy)

- Starter $284 (1 page), Professional $568 (2-3 pages, "Most popular"), Premium $994 (4-7 pages); paid once on a secure Whop checkout.
- Three rounds of refinement; on-time delivery or a full refund ("Full refund if we miss the deadline.").
- Care Plan $48/month: one change request a month (small updates, about 30 min), no rollover, cancel anytime, aim to finish in 7 days.
- 21 demos: 20 in `static/newsamples/` plus Joule in `src/samples/` (counted Dec 10 2026). Top three: Joule (Premium · 7 pages), GRAIN (Professional · 3 pages), Aurel (Starter · 1 page). Sentinel (Professional · 3 pages) is the most "tech" demo.
- One real review: "5.0 · 1 verified review on Whop · “Very Impressive work. Awesome turnaround time!” Moshe, Sports Culture · Verified purchase on Whop".
- Process words already on the site: "Concept, iteration, delivery"; "After your last round of revisions we polish everything and deliver the finished code."; "01 · Blank page", "02 · Built by hand".

### 4.5 Effort (rough planning numbers, focused build time including phone versions; not a promise)

- **Must set** (#1, #2, #3, #4, #6, #7, #8, #9, #13, #14, #15, #19): about 27 to 35 h, plus about 8 to 10 h of QA (phone at 4x throttle, reduced motion, image sizes, tap targets, nothing cut off).
- **Strong additions** (#5, #10, #11, #18, #20): about 13 to 18 h.
- **Desktop extras** (#12, #16, #17): about 9 to 12 h.

---

## 5. Evidence

- **Screens (temporary, not in the repo; the scratchpad can be cleared):** `/tmp/claude-0/s/041127703743/scratchpad/ai-libs/`
  - `b1` library and gallery homes; `b2` Aceternity and Magic UI component pages; `b3` React Bits, Cult UI, Motion Primitives, Animata; `b4` Aceternity live previews and Codrops demos; `b5a` Awwwards SOTD sites; `b5b` benchmark tech sites; `b6` prompt libraries, galleries, shader tools; `b7` phone captures (390x844) of Linear, Anduril, Hadrian, Raycast, Factory, Atlas Motion; `b8` more SOTD sites; `b9` Framer AI templates.
  - Contact sheets in `ai-libs/sheets/` (84 sheets).
- **Capture method:** Playwright Chromium, 1440x900 and 390x844, real wheel scrolling so scroll effects fire, one frame per step, cookie banners dismissed where possible.
- **Blocked:** see 1.9.
