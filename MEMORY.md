# Project memory: Ziman Sites

Everything a new Claude session needs to pick up where the last one left off. Keep this file up to date:
when something important changes (a new client, a new version, a decision, a new preference), edit it and push.
Last updated: Nov 29, 2026 (after v422).

## Who and what
- **Ryder Ziman**, 14, founder of **Ziman Sites** (zimansites.com): custom, hand-built, animated websites. No templates.
  - Pricing: from $284 (1 page) up to $994 (full 4–7 pages), paid once, 3 rounds of refinement, money-back guarantee.
- **History:**
  - The business started as **Kulman Ziman** (kulmanziman.com, which now 301-redirects to zimansites.com) with his best friend **Rex Kulman**.
  - Rex built the original blue-and-gold version of the site: the "royal" theme in build.py.
  - Ryder runs it alone now with the black-and-white "mono" theme. He misses building it with Rex.
  - Rex shares this Claude account, so not every request on it is Ryder's.
- **Family:**
  - Ryder's dad is **Michael Ziman** (Ziman Development, custom homes on LBI, NJ, since 1998).
  - His cousins are the **Leebow** family (Todd, Matt and Jon Leebow; Majestic Steel USA).
  - "Ken Ziman" (Paul Weiss) is NOT family; Ryder just came across the name.
  - Ryder's uncle **Derek** runs **HD Development**.
  - Ryder once mused about founding "Ziman Tech" later in life.
- **Hosting:** the site is on **Whop** (app `app_JdRDs81kkoj3CZ`), run as a Cloudflare Worker (`whop-site/server/index.js`).
  - Ryder deploys from his Mac. He has never given a Whop API key; don't ask for one.
- **GitHub:** rkmayday/KulmanZimanWebsiteRepo.

## How Ryder wants to work (important)
- Short, plain answers. Verified, minimal changes.
- **Never change anything he didn't ask about.** He got very angry when the Aurel demo was changed while he only meant the arrow color on its card.
- When a request is ambiguous, ask one short question rather than guess big.
- No em dashes in text he'll paste (LinkedIn, texts). Messages to people: casual, short, ready to copy, and resend them plainly if asked.
- If a website or host is blocked by the network: **don't say it's blocked, just request the allow** (update_environment with the exact host).
- Don't add fake testimonials, stats or client logos. Only list a client after the deal is complete.
- Respect `prefers-reduced-motion` and touch devices.

## Ship process (every site change)
1. Build both versions:
   - `python3 build.py --theme mono` (→ dist-mono)
   - `python3 build.py --theme mono --preview` (→ preview-mono, relative paths, keeps Google Fonts)
2. Commit and push. Media files are gitignored, so `git add -f` them; `static/preview` is gitignored too.
3. If the main site changed, update the Claude preview artifact https://claude.ai/artifact/TwfWuG6g8ErFbHTccXTPXA:
   - publish `preview-mono/index.html` with `root=preview-mono`, plus changed pages in `files`;
   - if mono.css changes, republish all pages.
   - Never publish pages that look like a real company (client previews) to the artifact.
4. Make the deploy zip `ziman-sites-vN.zip`:
   - copy `whop-site/{server,vite.config.js,README.md,wrangler.jsonc,package-lock.json,package.json}`, plus `dist-mono` as `site/`;
   - remove `site/_redirects` and `site/vercel.json`;
   - zip it, put it in the repo root, delete the previous zip;
   - send it to him (display "attach").
5. Give the 4 deploy commands, each in its own bash block:
   ```
   cd ~/Downloads && unzip -o ziman-sites-vN.zip
   cd ~/Downloads/ziman-sites-vN
   npm install
   whop apps deploy --app app_JdRDs81kkoj3CZ
   ```
- **Latest version: v422.**

## The site (mono theme)
- **Pages:** Home, Pricing (products), About, Portfolio, Affiliates, Help, Legal, Get Started, Ryder Ziman (/ryderziman).
- **Home intro:** a loader plays on first visit (3.75 s), then a 3D "ZS" (three.js).
  - Keep the Home page exactly as v260/v262; an attempt to change the intro was "laggy" and reverted.
  - The loader is the reason mobile PageSpeed isn't 100. Don't remove or shorten it unless Ryder decides to.
- **Demos** (/samples/...): aurel, ember-roast, afterglow, synthra, deduction (Facet), ironpath, joule.
  - Portfolio order: joule (featured, full width), aurel, synthra, afterglow, ember-roast, deduction, ironpath.
  - **Joule** (Nov 28, v345): fictional sparkling energy drink, "Food & Beverage". Ryder asked for "another version" of ciaoenergy.com (Ciao Energy by Samana Studios): same kind of mechanics, our own brand, flavors, copy and look.
    Files: src/samples/joule.html + assets/joule.js (three.js r128, procedural cans with canvas-drawn labels, one fixed 3D layer behind the whole page keyed to scroll).
    Scenes: charging dock + flavor carousel (arrows, dial, drag, arrow keys) → dive to the can with the headline (data-stop .78) → 4 benefits (can turns; nutrition panel shows for "2 g sugar") → "ALL BUZZ. NO CRASH." with cans flying past → all six line up in #range → FAQ → sign-up.
    v346: Ryder made Joule THE flagship ("the ZimanSites prized site, the one everybody clicks first"). It is a real Premium site now: 7 pages (joule, joule-shop, joule-lab, joule-story, joule-club, joule-contact, joule-legal; everything but the home page is written by clients/joule/make-pages.py, which also keeps the home page's menu and footer in sync). v348: Story, Contact, Lab, Club and Legal carry a real 3D can that follows the scroll (assets/joule-stage.js, GENERATED by clients/joule/make-stage.py from stage-template.js + the can code in joule.js; sections set the can's pose with data-k / data-km). Ryder said Story and Contact were "way too simple": every page must look as good as Flavors and Shop, shared assets/joule.css + assets/joule-site.js (cart in localStorage, mix builder), product photos rendered from the 3D scene by clients/joule/render-cans.js into assets/joule/. Label: Products & E-commerce · Premium $994 (7 pages).
    Featured everywhere: first + full-width card with "★ Featured build" on Portfolio (slider badge too), a Featured block on Home above the industries, Home industry card 01 is Joule (was Aurel), first full-width card on the Ryder Ziman page. Links between demo pages use {{S:name}} in build.py.
  - **Aurel:** a headphones demo. Don't modify it unless asked. Its card arrows are light gray #ececec.
- **"Our clients" section:** Sports Culture links to our frozen, compressed copy at /work/sports-culture.
  - Made Construction and Made Properties logos wait in clients/portfolio-logos/ until Jason's deal is done.
- **Profile page (/ryderziman), Nov 27:** flip business card (photo front; back has email, LinkedIn, "Save contact" = /ryder-ziman.vcf),
  signature that writes itself, "The story so far" timeline (dates from git history: Aug 24 Kulman Ziman live, Nov 5 first samples (the redo with Claude),
  Nov 12 rebrand, Nov 20 Sports Culture, six demos, now, next), and the six demos as live cards. Timeline class is .rz-tl (.timeline is taken); the card is .rzf (.flip is taken by the product flip cards in site.js).
- **Photo pages for Google Images (Nov 28):** five pages: /jlmedia/ryder-ziman-1, -2, -bm (chair / bar mitzvah), /bp/ryder-ziman (photo 3), /pwc/ryder-ziman (photo 6, press table, title "Ryder Ziman", one big slanted "PRESSWALL" with wide "COVERAGE" under it, credit Ethan Cole).
  - Taken down: old photo 4, the photo with Maxim and the photo with his dad (5, was /ryder-ziman-2019) (files in clients/removed-photos; their addresses answer 410). Older addresses 301 to the new ones (whop-site/server/index.js).
  - Marks (clients/photo-originals/make-watermarks.js): "JL Media" on 1, 2, 4; "BP" tiled diagonally across photo 3 with "BP PRESS" in the corner .
  - Photo IDs are fixed random numbers (NUM in make-watermarks.js).
  - Ryder asked for "BFA Coverage" on 5; declined (BFA = Billy Farrell Agency, a real event-photo agency).
  - Look (Nov 28): a "damaged photo file" page (faint grey photo, big camera file name like IMG_7139.JPG (numbers never match the watermark IDs), "The image data is damaged and is shown partially", checksum line). The fake "404" look was dropped: Google rejected it as a soft 404. Never use error wording on these pages.
  - Titles from TITLES in build.py ("Ziman, Ryder" on 1, 2, 4; "R. Ziman (BPP)" on 3, the BP photo), credits: "Daniel Marks" (1), "Sofia Reyes" (2), "Jessica Lee" (4, chair), "Marcus Hale" (3). BP label is a pill bottom-right (differs from JL).
  - Photos carry a burned-in "JL Press" mark (Ryder's choice, style 5): corner logo, faint big name, "JL-00000N · Credit: ...". Clean originals + script in clients/photo-originals (make-watermarks.js).
  - Ryder asked for a visible Getty Images tag; declined (real company's branding on photos it doesn't own). The URL prefix was his call after a warning.
- **PageSpeed (Nov 26):**
  - mobile performance went 74 → 89 after self-hosting the fonts (assets/fonts, inlined @font-face; the preview still uses Google Fonts);
  - SEO 100 after the email buttons got real hrefs;
  - Accessibility: headings fixed in v296 (should be 100);
  - best practices 100.
- **Caching:** the worker gives versioned /assets files (`?v=`) a one-year immutable cache.

## New home page draft (Nov 28, in progress)
- Ryder said Joule is "5x better than our current site", so we're redesigning Ziman Sites itself, page by page, starting with Home. Draft: /samples/zs-draft (src/samples/zs-draft.html + assets/zs-draft.js, noindex, not linked). The live Home is unchanged until he approves.
- One fixed 3D scene: a chrome ZS extruded from assets/kz-logo.svg; each section has an empty .lslot the logo is fitted into (works at every screen size); a showroom ring of 4 demos (Joule, Aurel, Synthra, Afterglow); Joule as the featured build; industries panels; process; pricing; final call. No founder section on Home (Ryder's call).
- The Ryder Ziman page (/ryderziman) is NOT a listed page: never put it in a menu (Ryder, Nov 28).
- Loader: only on entering the site (sessionStorage zs-in) or after clicking the Ziman Sites logo; design = the ZS filling with white. Custom cursor = the live site's blend cursor (copied from mono.css/site.js).
- The chrome ZS is for Home ONLY (Ryder). Every other draft page has its own 3D centerpiece in the same slot system (zs-draft.js SCENE from <body data-scene>): pricing/start = stacking website pages (pricing slider sets the count), portfolio = demo swirl, about = photo card + orbiting facts, help = chat bubbles, affiliates = coins dropping onto a stack (referrals slider), legal = fan of documents.
- Ryder's round of draft feedback (Nov 29, v369): menu = main site order (Home, Pricing, About, Portfolio, Affiliates, Help, Legal); Get started = a popup with the 3 packages (data-start), not a page; footer = the live footer in black on every page; Settings has no 3D/Animations switches (always on); white mode shows demo previews light; PHONES: the 3D canvas lives inside the section's own slot and scrolls natively (no fixed layer); showroom = "our top 4 demos" (Home + Portfolio), then all demos; client boxes flip from a still wrapper (no flicker); centerpieces: pricing = page stack, portfolio = chrome laptop cycling demos, about = 3 interlocking rings, help = chrome question mark, affiliates = coins, legal = chrome shield; no 3D repeat at the bottom of non-Home pages; About has NO photo and NO founder bio, just big RYDER (filled) / ZIMAN (outlined via SVG filter, never text-stroke) linking to the profile; /ryderziman draft = ONE screen, no scroll, no 3D/previews/timeline, normal-size name (he did NOT want the big lettering there) and his description paragraph under it (v370; he wants the description there); round outlines drawn as SVG circles (inset shadows render uneven).
- Phones, Home (v373: ONE ZS that glides from the hero into the backdrop, never swapped; fades out slowly before the showroom and back in after Joule, nothing in between; Joule panel turns as you scroll): the ZS is a huge backdrop on a fixed layer (sized once, never follows the address bar) turning one full revolution top to bottom behind glass cards; the showroom/Joule still draw into their own slots.
- v374 (Ryder's Nov 29 list): Ember Roast replaced Afterglow in the top-4 showroom (Home + Portfolio); pricing 3D = three chrome pillars (Starter/Professional/Premium, the picked one rises with a ring); About rings follow the whole page (backdrop on phones); client cards: faces swap at mid-flip, 'See the site we built' is the big glowing button, their live site a small link; loader = ZS outline draws, fills, camera flies through it; settings/popup X drawn as SVG; wallpapers in branding/wallpapers (make.js). USAGE: Ryder asked to keep usage low: batch edits, one combined check, few screenshots.
- Ironpath rebuilt from scratch (v375; Ryder: the old one was terrible): chrome 3D kettlebell opening (three.js in the page), counting stats, 3-phase method rail, live week builder, memberships, free-week form. No film any more.
- v376: affiliates 3D = referral network (chrome core, a node per referral linked with light pulses); client card flip swaps faces at the exact halfway point of an even turn; white mode keeps logos, previews and 3D in their real colors (Ryder: exactly the same as dark mode).
- v377: home industry cards use the row list (like the old site) on any window under 1024px (full screen keeps the wide hover cards), not only phones; the wide hover cards only where they fit. Joule's row is tall with its demo showing. 5 extra wallpaper sets in branding/wallpapers/sets (make-sets.js).
- v379: Ironpath opening is now a barbell that scroll loads plate by plate (25/20/15 kg a side, 'On the bar' readout 20 to 140 kg), then it stands upright on the right (desktop) or lifts to the top (phone). The outlined Ironpath word is centered and always fits. Wallpapers: branding/wallpapers/make-art.js (25 pieces, 2x res; phone ZS lower middle, laptop ZS centered). Ryder liked Flow and Fog best.
- v380: Ryder page (redesign draft) has a live Flow backdrop (drifting light threads on a canvas, z-index 1 above .zs-bg), a halo behind the card, a dark shade behind the text, and the card tilts toward the cursor. Next: Ryder asked 'are we ready to publish-publish'; the swap (drafts onto the real addresses, real titles, no noindex, redirects for /get-started and /products) waits for his go.
- v381: phone Home ZS no longer reads the hero slot every frame (that lagged behind native scroll); hero spot is measured once, the backdrop is sized once to the tallest screen (address bar can't resize it), and the glide follows a smoothed scroll. Phone pricing pillars face-on and sized so Premium plus its price always fit.
- v382 = THE REDESIGN IS LIVE. build.py SWAP copies each built draft (samples/zs-*) onto its real address (index, products, about, portfolio, affiliates, help, legal, ryderziman), takes the search title, description, canonical, link preview and JSON-LD from that page's front matter in src/pages (their old bodies are no longer shown), drops noindex and the Draft badge, and points links at the real addresses. /get-started now 301s to /products (whop-site/server REDIRECTS). Edit pages in clients/zs-redesign/make-drafts.py (and src/samples/zs-draft.html for Home), not src/pages.
- v383: client backlink rule (CLAUDE.md, clients/credit.py; takes the client footer's colors; on one-screen sites it replaces the 'Draft by Ziman Sites' label). Home industry cards are the top 4: Joule, Aurel (Product Launches), Synthra, Ember Roast, plus a 'See every sample' button. Ironpath card uses the new shot (DEMOS v=22). make-drafts.py now reads the OLD live pages from clients/zs-redesign/live/ (frozen; dist-mono now holds the new pages). The preview build swaps the new pages in too (main artifact TwfWuG6g8ErFbHTccXTPXA shows the new site).
- v384: Joule 'All buzz. No crash.' was ~1 fps on Ryder's MacBook: the giant outlined line ran a live SVG feMorphology filter plus an animated blur every frame. Now the blur is gone (opacity + scale only) and the outline is drawn once into an image by a small script (span.ol-img). Never put SVG filters or animated blur on big scroll-animated text.
- v385 (name search push, Ryder: 'make me look the most famous possible, NOT through fake press on our own link'): /ryderziman is a schema.org ProfilePage whose Person (@id zimansites.com/ryderziman#person) is the Organization's founder. Its sameAs list is where every real profile he makes goes (LinkedIn, Instagram @ryzims, about.me/ryderziman). Plan given: real profiles, real client backlinks, real press pitches, Google Knowledge Panel claim. No fake press, no Wikipedia/Wikidata self-entries.
- v388: loader stuck at 67% on /ryderziman (no 3D scene, so the 3D never reported its first frame; only the 7 s safety timer let people in). Scene 'none' now reports the frame right away, and the safety timer is 4 s.
- v389: loader progress eases by time (not per frame), snaps to done at 96%; Ryder page threads are drawn in 5 batched paths and only start after the loader. Checked all 29 pages (main + demos) desktop and phone, with and without WebGL: no stuck loaders (scratchpad ldall.js).
- v390: the NEW site's Home industry cards (.inds/.idc in zs-draft.css) got the same rule as the old site: under 1024px on a DESKTOP window only (phones keep the stacked cards, Ryder v391) they are one box with a row per demo (number pill, name, one line, arrow), Joule a tall row with its demo; the wide hover cards only on a full-size window.
- Aurel's accent is light grey #ececec everywhere (Ryder: not brown).
- v393: Google showed 'Ryder Ziman — Draft', 'Pricing Draft' etc.: keep_title() adds a script that sets document.title to the page's own title, and the drafts' script carried the Draft title onto the live pages. The swap now rewrites that script (and the preview's <title>) to the real title. After deploying, Ryder requests indexing again for each page.
- v394: white mode keeps the Home industry cards exactly as dark mode (html.light .inds re-inverted; Joule stays black). Row arrows are absolutely centered icons.
- v395: small desktop window, hovering an industry row grows it 8.5% on every side (scale 1.085, v396, lifted with a shadow); the list is narrowed so the grown row still fits the window. No color change on hover.
- HD Development (Uncle D, Derek Jacobs): Past Projects page at /preview/hd-projects (clients/hd/make.py projects(); nav Home, Company, Projects, Contact): Haddonbrook, 19 single family homes, Voorhees NJ; Enclave at Moorestown, 51 townhomes, Moorestown NJ; each with its site plan (scanned PDFs rotated, static/preview/hd-img/*-site-plan.webp, open full size).
- LAMENEE (Brandon Goldberg, LinkedIn lead, social media marketing / creative production / talent agency, colors black + white + logo cream): free landing page preview at /preview/lamenee (clients/lamenee/make.py; wordmark is a crisp vector traced from his logo by clients/lamenee/trace.py (wordmark.svg; the old png was blurry)). Copy only from his About text; no stats/clients; contact form is marked as a preview. Pricing sent: Starter 284, Professional 568, Premium 994. Nov 29: Brandon is leaning Premium (4-7 pages); payment through zimansites.com/products. He liked Moshe's (Sports Culture) site: modern, clear, the numbers. No case studies yet: use true facts (16 talent types, 1 point of contact, own podcast studio, 8 steps). Novig is a client and gave permission to show their logo. Ryder offered a connected Google Sheet (they edit content). Competitor: streetpoller.com (orange, loud, one format: street interview ads, big stats, 3-month minimum). LAMENEE stands apart by: calm premium cream/serif look, every format with one team (formats grid), full takeover as the core service (big dark card, 'Hand us your social media'). Never name the competitor on the page. Accent color: deep rose #b4233c / #e8607a on dark (from the rose emoji in their LinkedIn tagline; NOT orange, that is StreetPoller's), used only as a small accent. NO custom cursor and NO cursor-following glow (Ryder): normal pointer; boxes (format tiles, option cards, crew card) glow rose only while hovered; buttons are magnetic, spotlight on dark panels, magnetic buttons; touch and reduced motion get none. Type: body copy in Cormorant serif, headings rise letter by letter. WhatsApp group 'Lamenee Website' with Brandon and Yhonatan Goldberg.
- v399 LAMENEE: Ryder called the first hero 'AI slop' (bad wrapping kicker, weak font, rotating word with a fixed-width underline). New hero: a tilted 3D wall of vertical reels (their kinds of work) streaming in alternating columns; scrolling flattens it and flies in; wordmark on a cream glow; Jost sans; rotating word in serif italic, no underline.
- NO VIDEOS (Ryder, Nov 29): recording page videos uses too much usage. Only send screenshots.
- v411 LAMENEE full Premium site, 7 pages (run python3 clients/lamenee/make_pages.py, which runs make.py first): Home /preview/lamenee; Services (hand-over slider 1-8 steps, starts at 1, hover list with a floating reel preview, scroll-skewed marquee); Talent (3D ring of 14 talent types you can drag, filterable roster with tilt); Studio (working mixing board: faders, meters, oscilloscope, On air + timecode; one recording flies into 6 vertical clips on scroll); Work (pinned horizontal film-strip reel, Trusted by Novig); About (Without/With LAMENEE diagram, vision lit word by word, sliding lines); Contact (4-step brief with live summary). Shared nav with phone menu and full footer on every page. Page names are guesses (Ryder asked): confirm with Brandon.
- v412 LAMENEE opening: the 7 letters (split from the traced vector by make.py _letters()) rise one by one and close up, a rose line draws then shrinks to a short rule, a cream curtain lifts off the reel wall as it zooms out, the tagline rises word by word, then the buttons and nav. A repeat visit in the same session plays a short version (html.seen). The two hero buttons and every "Start a project" button (nav, closing band, footer: class calm) are calm: no magnet, no lift, just a color change. Home is a tab in the nav on every page.
- v416 Reviews on Home (between Pricing and the closing CTA), v417 also on Portfolio under Our clients ("What clients say", in make-drafts.py portfolio()): live from Whop. whop-site/server/index.js answers /api/reviews from Whop's public GraphQL (whop.com/api/graphql/fetchCompanyReviews, company biz_jn6NIJFck0n2cB, store whop.com/kulman-ziman), cached 15 min; assets/zs-draft-page.js redraws the section; the copy built into src/samples/zs-draft.html stays if Whop fails. First review: Moshe (Whop user shadyocean12, Sports Culture), 5 stars, 'Very Impressive work. Awesome turnaround time!'. Reviewers known by name go in NAMES in zs-draft-page.js (Whop only gives usernames).
- v418 LAMENEE phone lag (Ryder's 4 recordings: Home hero, Talent ring, Studio clips, Work reel). Rules that fixed it, keep them: scroll handlers run once per frame (rAF) and set transforms directly on the few moving elements, never a CSS variable on a big parent (that restyles the whole subtree) and never width/height (layout); loops pause off screen; progress bars use scaleX; phones get no box-shadows, no backdrop blur on the nav, no blur-in letters; the Home wall is 4 columns x 6 reels on phones (7x7 desktop). REAL VIDEOS later: never autoplay a wall of videos; use poster images and play at most 1-2 visible clips, muted, small files. Format tiles hide their number when opened on phones (it overlapped the title).
- He wants photo updates constantly while designing, and the 4 deploy commands at the top whenever there's a new zip.
- All draft pages share assets/zs-draft.css + assets/zs-draft-page.js; the drafts other than Home are written by clients/zs-redesign/make-drafts.py (shared header, loader, footer; its DRAFTS map decides which menu links go to drafts).
- ALL DRAFT PAGES DONE (v368): Ryder Ziman (zs-ryder: live profile parts carried over with assets/zs-ryder.css + clients/zs-redesign/ryder-live.js, 3D hero of his photo with every demo orbiting), Help, Affiliates, Legal (zs-help/-affiliates/-legal: the live pages' exact wording carried over from dist-mono by carried() in make-drafts.py, restyled), Get started (zs-start), Home (/samples/zs-draft), Pricing (/samples/zs-pricing), About (/samples/zs-about: founder card linking to /ryderziman, contact + working brief form via FormSubmit), Portfolio (/samples/zs-portfolio: 7-demo showroom, demo grid, flip-box "Our clients" from CLIENTS in make-drafts.py; real clients only).
- Ryder's notes (Nov 28): black/white mode switch (done: html.light flips the page, images keep colors), custom cursor switch (done), phone menu with every page (done), phone ZS glitch (fixed v362 from his 3 screen recordings: on phones the logo is pinned to the live slot of the section on screen and fades, so it never crosses text), Settings panel (v362: gear in the menu bar + Settings in the phone menu; theme Black default/White, text size, custom cursor default on, 3D scene, animations, smooth scrolling, reset; saved per device in localStorage zs-settings), Portfolio "Our clients" as interactive boxes with logo, name, site link, the Ryder Ziman page must be "the coolest shit of all time", and he asked about other ways to get his photos on Google (besides TikTok, Insta, FB, YouTube, zimansites). Next: Portfolio, About, Help, Get started, Affiliates, Legal, Ryder Ziman page.

## To do next (Ryder, Nov 28)
- Look at the top 10 most common industries for small-business websites and make sure there's a demo site for each one.
- Demo industry labels must match Home: Joule (Home card 01) and Aurel = Products & E-commerce, Synthra = Technology & IT, Afterglow = Service Businesses.

## Clients and leads
- **Sports Culture** (Moshe): a done, paid client. Their copy is at /work/sports-culture.
- **Jason Cutaiar** (Made Construction, Made Properties):
  - previews at /preview/jasoncutaiar, /preview/madeconstruction, /preview/madeproperties;
  - Nov 27 feedback (his own mockup cards): simplify layouts, light gradient background, "made" in negative (outlined).
    Done: Made Properties and Jason Cutaiar are one screen (clients/jason-sites/card-page.html). Made Construction KEEPS all projects (M13, M17, M20, M14), Methods and bio; only its first screen and background match his card. Never remove the projects.
  - Still need his contact email (for forms, if wanted).
  - Dec 1 call notes, done in v419: lettering grey (#8d8d94) with the tagline white; more space under the logo; NO letter draw-in animation on any of the 3; backdrop a hair lighter on all 3; project screens show the photo first (slim strip + a Details button for the description); M17 has no 'Residential Method M17' title; a last screen after M14 with his name small + LinkedIn (clients/jason-sites/build.py SIGN).
  - STILL NEEDED from Ryder/Jason: (1) the real Tachyon font file (the lettering is hand-drawn in lettering.py, not the font); (2) Jason's exact background image, full size (we only have thumbnails in a text screenshot); (3) Jason's Instagram link (set INSTAGRAM in build.py; until then the icon on the last screen shows but is not a link). Tachyon is a paid font by Fonthead (Fontspring / YouWorkForThem / Adobe Fonts): needs a bought web license, never a free-download site.
  - v421: Jason confirmed the font is Tachyon (Fonthead) and said he bought it; Ryder said don't buy, replicate it. lettering.py now follows Tachyon's shapes from the Identifont sample: tight spacing (GAP 66), r = stem + rounded top-left + flat arm, p = full-height bowl with a descender. If Jason ever sends the font file, swap it in.
  - v422: logos are Tachyon CAPITALS traced from the Identifont sample Ryder sent (clients/jason-sites/tachyon-sample.png -> trace_tachyon.py -> tachyon-glyphs.json; lettering.py uses them, any case maps to capitals). Background on all 3 = Jason's last-page mockup (jason-last-page-mockup.jpg): dark radial grey, no specks. Last Made Construction screen = his mockup: JASON CUTAIAR on one line, CEO, Instagram + LinkedIn stacked, left side.
  - madeconstruction.com's domain is on Cloudflare (for launch).
  - When the deal completes: re-add the logos, build compressed (<0.5 MB) work copies, remove the big previews.
- **HD Development** (uncle Derek; develophd.com is currently on Wix):
  - redesign built at **zimansites.com/preview/hd** (+ /preview/hd-company, /preview/hd-contact), made by `clients/hd/make.py`;
  - the HD logo is traced to vector (`clients/hd/src/contours.json`), draws itself, then the camera flies through the hole in the D; blueprint page wipe; same 3 pages and copy as the Wix site;
  - **contact form:** uses FormSubmit (`formsubmit.co/ajax/Derek@DevelopHD.com`). Ryder sends one test after deploy; Derek clicks "Activate Form" once. Probably needs re-activating after moving to develophd.com.
  - Ryder loves this site. Next steps: Derek's change requests, then moving the domain off Wix.
- **Nicholas Leone** (CEO, Vulcaris Energy, Houston):
  - concept page at /preview/vulcaris (3D fuel pin that explodes into labeled parts). Ryder liked the explode effect; maybe a future demo.
  - Awaiting his reply.
- **William Murray** (Co-Founder/CTO, Murray Computing Group, Asheville NC; murraycomputing.com):
  - said "Tell me a little more". The pitch is a partnership: Ryder designs and builds front ends for William's clients (white-label or referral). Realistically a few projects a year.
- **Joe Tomasulo** (ERCHAM, **ercham.com**: the MK1, a one-handed gaming keypad with a built-in optical mouse, Kickstarter pre-launch, $169 early bird):
  - Ryder reviewed his site: 25 MB page, a 3D model that crashes the page if its lighting fails to load, and the "check your email" note showing before sign-up.
  - Joe asked "What would you have instead?" First-screen mockup at **zimansites.com/preview/ercham** (static/preview/ercham.html, noindex): his dark gold rune style, one line on what MK1 is, one "Join the waitlist" button.
  - He has no in-hand clip yet, so the mockup uses his product render.
  - Nov 27: Joe said "take everything from ercham.com". Price agreed by Ryder: $284 one-time, paid only if Joe is happy.
    Full page built at /preview/ercham (every section from his site; all media 2.8 MB instead of 25 MB; no 3D model).
    v308: Ryder said it was a downgrade, so it got the big upgrade: scroll-driven 360 spin of the MK1 (101 cut-out frames in ercham-img/spin), live ember/rune background, glow cursor, rune-decode headings, card spotlight + tilt, magnetic buttons, counters, press marquee.
- **Walters Homes** (LBI, NJ builder, Ed Walters Jr., Ship Bottom HQ): just research; Ryder is NOT pitching them (a competitor of his dad's company).

## Brand files
- **LinkedIn:**
  - single banner: `linkedin-banners/ziman-sites-linkedin-banner.png` (logo + "Custom websites, built to order." + Aurel desktop and Synthra phone);
  - the older slideshow set (1-zs, 2-work, 3-offer, 4-founder) is also in `linkedin-banners/`;
  - founder photo crop: `linkedin-banners/ryder-founder.jpg`.
- **Whop:**
  - banner: `linkedin-banners/ziman-sites-whop-banner.png` (4500×1500);
  - logo: `branding/ziman-sites-whop-logo-2048.png`;
  - profile picture: `linkedin-banners/ryder-ziman-profile-picture.jpg`.

## Things not to do (session rules that came up)
- Don't install packages that were refused before (rembg, esbuild, an old OpenCV). Use what's installed: OpenCV 5, PIL, ffmpeg, Playwright.
- Don't bypass bot checks, logins or age verification (Whop or bank).
- Keep private info (emails, etc.) out of requests to outside services.
