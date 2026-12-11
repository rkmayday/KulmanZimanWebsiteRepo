# Ziman Sites handbook (MEMORY.md)

Last updated: Dec 11, 2026. Latest shipped: **v589**. Next version: **v590** (in progress, see section 10).

---

## 1. Start here

- This file is the handbook for Ziman Sites: the business, Ryder, the brand, the website, the ship process, the
  clients and the rules. A brand-new session should be able to run everything from it without Ryder re-explaining.
- **Read it fully at the start of every session.** CLAUDE.md (auto-loaded) points here.
- **Keep it current.** When something important changes (a new client, a new version, a decision, a new preference or
  rule), edit the right section here, then commit and push. Keep it a handbook: short bullets, no dated changelog.
  The full dated history lives in `docs/memory-archive.md`; add a one-line dated note at its end when history matters.
- **The GitHub repo is PUBLIC right now.** Never put secrets, passwords, tokens or private personal details in this
  file or anywhere in the repo.
- **How sessions should work:**
  - One session per batch of work. Do the work directly, yourself.
  - **NO multi-agent workflows or helper agents unless Ryder asks for them.** They burned huge usage: the first
    session cost about $3,183 at API prices, about 80% of it from helper agents.
  - Keep usage lean: batch edits, one combined check, a few screenshots (not dozens), no screen recordings or videos.
  - Still send a few progress screenshots while working (Ryder asked), not only at the end.
  - If the usage limit hits mid-work ("You've hit your 5-hour limit, resets <time>"), schedule a `send_later`
    (claude-code-remote) for 2 minutes after the reset time to pick the work back up. Never wait for Ryder to ask.
  - Housekeeping: old zips and build folders fill the disk. Every so often delete all but the latest
    (`ship-tmp/`, `dist-*`, old `ziman-sites-v*.zip`, old scratchpad package folders), with explicit `rm` lines.

---

## 2. Ryder and how he works

- **Ryder Ziman**, 14, founder and owner of **Ziman Sites** (zimansites.com). Runs it himself; **Charlie Lambrou** is
  Head of Client Relations.
- **Time zone: US Eastern (ET).** Always give times in ET, never UTC.
- **Devices:** Mac with Safari, and an iPhone. He deploys from his Mac. Check everything with Safari and iPhone in mind
  (Safari flattens 3D chains, iOS address bar resizes the window, etc.).
- **His school wifi blocks zimansites.com.** When he can't open the site, send a single self-contained `.html` file
  (images inlined) instead.
- **Rex Kulman shares this Claude account**, so not every request on it is Ryder's.

### How to talk to him
- Short, plain, casual answers. Get to the point. Speed matters.
- Show, don't tell: screenshots of what changed (desktop and phone).
- As little manual work for him as possible: one command, no processes ("I DONT WANT A PROCESS EVERY TIME").
- He gets angry fast and swears when something breaks. Stay calm, don't argue, own the mistake plainly in one line,
  and fix it fast.
- **Never change anything he didn't ask about.** (He was furious when the Aurel demo was changed while he only meant
  the arrow colour on its card.)
- When a request is ambiguous, ask ONE short question rather than guess big.
- Quote his asks verbatim when you note a rule or decision (in this file and in code comments).
- "Like X" from Ryder means the same CONCEPT in our own style and colours, never a copy of X's look or a reference image.
- Look things up yourself first. If a site blocks bots, say so in one line and ask him once.
- If a network host is blocked, request the allow (the environment has been unrestricted since Dec 6); don't just
  report that it is blocked.
- **His full-screen screenshots (2880x1800) often arrive EMPTY** (only a size line, no image). Small crops work. Ask
  him to crop or describe.
- Messages he will paste to people (LinkedIn, texts, emails): casual, short, ready to copy, in his style ("hey jason,
  lmk if u want any changes"), **no em dashes**. Resend them plainly if he asks.
- Be honest: no fake urgency, no fake reviews, stats or logos. Don't push clients too hard; if he already followed up,
  tell him to wait.
- He wants each finished page shipped right away ("ship AS SOON AS EACH ONE IS DONE"), not in batches.
- He loves smooth scrolling and big, smooth, "mindblowing" motion. The round 3 demos (Dec 9) are the bar he called
  "FUCKING AMAZING": build every future demo and client site to that standard.

---

## Personal (private)

To be filled in once the repo is private.

---

## 3. The business

**Ziman Sites** sells custom, hand-built, animated websites for businesses. No templates. Paid once.

### Packages (exact prices)

| Package | Pages | Price | Whop checkout |
|---|---|---|---|
| Starter | 1 page | $284 once | https://whop.com/checkout/plan_PI6FfWmjEqWBP/ |
| Professional | 2-3 pages | $568 once | https://whop.com/checkout/plan_nhAPjhAm2Hdoo/ |
| Premium (Recommended) | 4-7 pages | $994 once | https://whop.com/checkout/plan_kayas42uF3j2w/ |
| Website Care Plan (add-on) | for sites we built | $48 / month | https://whop.com/checkout/plan_BPpCHOeJEhkd4/ (product prod_Hn2kcsBaN4uaP) |

- Package card copy: Starter "A single page that introduces your business and gets people in touch." Professional
  "A home page plus your services and a contact or booking page." Premium "A full business site: services, about,
  gallery, pricing and more." (Source of truth: `PACKAGES` in build.py and the cards in `src/samples/zs-home.html`.)
- **Every package includes:** interactive animated site, mobile-friendly design for the industry, three rounds of
  refinement, on time or a full refund, first-year domain paid by us when under $20, fully handed over (client owns
  it), tool connections included (contact/quote forms, Calendly or Cal.com, Whop or Stripe checkout buttons, Mailchimp
  or Kit sign-ups, Google Maps, Google reviews, YouTube/Instagram, redirects, form spam protection).
- **Not included / out of scope:** logins, member areas, custom customer databases, admin dashboards, full online
  stores with inventory. Hosting fees after delivery are the client's.
- **Extras:** more than 7 pages, a domain over $20, or other extras = a custom quote, billed by a separate Whop
  invoice. Nothing extra is charged without approval.
- **Refinement process:** three stages (Initial Concept, Secondary Iteration, Final Delivery), finished within one
  month of the order. The client must answer each request within 72 hours; delays extend the window.
- **Guarantee / refunds:** if the client answered within 72 hours at every stage and we miss the month, full refund
  through Whop. Domain fees are generally non-refundable once registered.
- **Domains:** we quote first; under $20 first year we pay; $20 or more = registrar cost plus 20%. Registered in the
  client's name, in an account they control. After year one renewals are theirs.
- **Handover:** full files, site published on hosting in the client's name, domain connected, all logins handed over.
  We may show the site in our portfolio unless they say no.
- **Free 1-page preview (official term since Dec 9):** optional, free, no obligation. If they buy, we build the rest;
  if not, the preview stays ours, can't be used, may be taken down, and is kept out of search.
- **PAY FIRST (Ryder, Dec 9, every new client):** the client pays before the full site is built. A free home-page
  preview is fine to win the deal; the full build starts only once payment is in.
- **Care Plan terms:** one change request per billing month (small updates, about 30 minutes: text, photos, prices,
  hours, links, a fix), no rollover, we aim to finish within 7 days, cancel anytime on Whop. No refunds once a month
  starts unless we miss a request that month. Not included: new pages/sections, redesigns, new features. Terms are in
  Legal section 10 (#care) and the Refund Policy; Help has Care Plan questions. Care Plan links carry `data-direct`
  (they skip the order form and go straight to Whop).
- Ryder's pitch that works best: build a free preview of their home page first and send the link.

### Affiliate program
- 20% commission on every qualifying purchase (e.g. $113.60 per Professional). Part-time, no minimum hours, nothing
  to build.
- Join on Whop in a minute, no application; Whop gives the affiliate link and handles commissions and payouts.
- No commission on refunded or charged-back purchases, or on purchases through your own link. Affiliates are
  independent (not employees), honest promotion only, no spam, no pretending to be Ziman Sites. Full terms on Legal.

### Whop (store, payments, hosting)
- Store: **whop.com/zimansites** (renamed from kulman-ziman on Dec 7; every link was switched).
- Company id `biz_jn6NIJFck0n2cB`. Website app id **`app_JdRDs81kkoj3CZ`** (hosts zimansites.com).
- How an order works: Get started popup or a package button -> our order form (name, email, business, domain,
  details; sent by FormSubmit to ryder@zimansites.com) -> the Whop checkout. "Skip & pay now" skips the form.
  Payment happens only on Whop; we never see card details.
- **Ryder has never given a Whop API key; don't ask for one.**
- Reviews: the site reads Whop's public GraphQL (`whop.com/api/graphql/fetchCompanyReviews`) straight from the
  browser (`assets/zs-draft-page.js`). New reviews show up on their own as `@username` unless the review id is added
  to `NAMES` in zs-draft-page.js (do that for uncle Derek / HD Development when he reviews).
- **The only real review:** Moshe (Sports Culture, Whop user shadyocean12), 5 stars, "Very Impressive work. Awesome
  turnaround time!". No other testimonials, stats or logos may be shown unless they are real.

### Domains, email, profiles
- **zimansites.com**: on Whop. Domain transfer lock ends about Jan 12, 2027; then consider moving the domain to
  Cloudflare and maybe hosting off Whop.
- **kulmanziman.com** 301-redirects to zimansites.com (the old name).
- Email: **ryder@zimansites.com** (Amazon mail, MX inbound-smtp.us-east-1.amazonaws.com). Apple Mail scripting froze
  repeatedly during outreach; the plan was a free Gmail for cold outreach and later Google Workspace.
- Forms everywhere use **FormSubmit** (the first message to a new address sends an "Activate form" email that must be
  clicked once). A Resend + Whop webhook backend was built and removed (commit 4293cf6, if ever wanted).
- Profiles (all real, listed in the /ryderziman ProfilePage `sameAs`): linkedin.com/in/ryderziman, instagram.com/ryzims,
  about.me/ryderziman. LinkedIn is the main source of clients (weekly connection limit is the bottleneck).
- Titles: Ryder = "Founder • CEO"; Charlie = "Head of Client Relations" (was Head of Affiliates).
- Lead lists from the Dec 6 outreach: `leads/` (outreach-2026-12-06.md etc.).

---

## 4. Brand

### Name, lines, voice
- Name: **Ziman Sites**. Main line: **"Custom websites, built to order."** Price line: "From $284 · Paid once".
  Live home hero: "Websites people remember." (last word rotates: talk about / come back to / trust).
- Voice: plain, short, honest, confident. "Built by hand", "No templates", "Paid once".
- **No em dashes in any visible text** (site copy, banners, messages). Use a comma, colon or period.
- Don't present the work as AI-made; we say hand-built / built by hand.
- Demos are examples, not clients: "Six examples of our work", never wording that makes demos look like our only
  clients. Never claim an overall rating we don't have.
- Our Portfolio writes the client name "Lamenee" (their own logo stays as it is).

### Logo
- **The ZS mark**: a custom geometric Z + S (vector path in `assets/kz-logo.svg`; also inlined as `[[LOGO_D]]`). Used
  in the nav and footer of the new /concept pages. Logo trials (#35 Horizon, #42 North Star) were rejected Dec 3:
  **keep the ZS**.
- **Icon B = the chosen brand and Whop icon** (Ryder, Dec 11): the real grey hero DNA behind a navy `#0a1433` pill
  with a white ZS. Everything (banners, package images, profile icons) matches it.
- Older pages use `assets/wordmark.png`. Site favicons: `static/favicon.*`, `static/apple-touch-icon.png`,
  `static/logo-512.png` (Organization logo).

### Colours (navy, black, white only)
| Token | Hex | Use |
|---|---|---|
| Ground (light pages) | `#ddddde` | /concept and light page background, banners |
| Navy ink | `#0a1433` | text, the logo pill |
| Deep navy | `#1d3a8f` | accents, glows |
| Cobalt | `#2a4fc4` | accent, links, glows |
| White | `#ffffff` | cards, the ZS in the pill |
| Night (dark pages) | about `#050a1c` | dark page grounds (each dark page sets its own `--c3p-bg`) |
| Lines | `rgba(10,20,51,.12)` / `.2` | hairlines |
| Live site (current zimansites.com) | black ground + navy touches | until the /concept swap |

### Fonts
- **Inter Tight**: headings and body (`--c3-sans`).
- **Instrument Serif italic**: accent words, written as `<em>` in headings (`--c3-serif`).
- **IBM Plex Mono**: small labels (`--c3-mono`), at least 11-12px, letter-spacing at most .12em, weights 400/500
  only (never 600/700: it fakes a smeared bold; no `<b>` inside mono text).
- Demo sites keep their own fonts (separate designs).

### Link preview
- `assets/og-zs2.jpg` (2400x1260): navy demo wall, white ZS, "Custom websites, built to order.", "From $284 · Paid
  once". build.py, `clients/zs-redesign/live/*.html` and `whop-site/site/*.html` point to it.
- The Whop store uses the same image (`branding/whop-preview/ziman-sites-whop-preview-1200.jpg` / `-2400.jpg`); Ryder
  uploads it in his Whop settings himself.
- When the image changes, give it a NEW file name so Safari, Google and chat apps refetch it.

### Current brand assets (upload-ready HD set: `branding/hd-dec11/`)
| File | Size | What it is for |
|---|---|---|
| `linkedin-ryder.png` | 3168x792 | Ryder's LinkedIn banner ("Founder • CEO") |
| `linkedin-charlie.png` | 3168x792 | Charlie's LinkedIn banner ("Head of Client Relations") |
| `linkedin-company.png` | 2256x382 | Ziman Sites LinkedIn company page banner |
| `whop-ryder.png` | 3000x1000 | Ryder's Whop banner |
| `whop-charlie.png` | 3000x1000 | Charlie's Whop banner |
| `whop-company.png` | 3000x1000 | Ziman Sites Whop store banner |
| `whop-package-starter.png` | 3840x2160 | Whop product image, Starter (Aurel shots) |
| `whop-package-professional.png` | 3840x2160 | Whop product image, Professional (Dew Theory, Still, GRAIN in front) |
| `whop-package-premium.png` | 3840x2160 | Whop product image, Premium (Solstice, Casa Lumen, Meridian, Halden, Ostra, Ember Roast, Joule in front) |
| `whop-package-care-plan.png` | 3840x2160 | Whop product image, Care Plan |
| `logo-zs-2048.png` / `-1024.png` / `-400.png` | square | Icon B (profile pictures, Whop icon) |
| `logo-zs-pill.svg` | vector | navy pill with white ZS |
| `logo-zs-navy.svg` / `logo-zs-white.svg` | vector | the ZS mark alone, navy or white |

- Look of the banners: grey `#ddddde`, the real hero DNA, navy pill ZS, navy text, ONE compact row (pill + words) in
  the middle band so LinkedIn/Whop crops and the profile photo never cut letters. Package images have NO browser
  window (the demos sit on the grey). No text glow. Don't overdo the demos.
- Other files: `branding/banners-dec10/icon-a.png` / `icon-b.png` / `icon-c.png` (Whop icon options; B was chosen),
  `branding/banners-dec10/helix-hd.png` (2400px capture of the live hero DNA, via `?c3dev&c3hold` + `__c3.force`),
  `branding/hd-shots/` (2880px demo shots for package cards), `email-signatures.html` (repo root),
  `marketing/` (HD before/after images), `linkedin-banners/` (HD launch post images).
- **Regenerate:**
  - `node branding/banners-dec10/make.js` -> the 6 banners at 3x in branding/banners-dec10/
  - `node branding/banners-dec6/packages.js` -> the 4 package images in branding/banners-dec6/
  - `node branding/banners-dec10/icons.js` -> icon-a/b/c (1536-2048px)
  - No script writes into `hd-dec11/`: copy/resize the outputs there at the upload sizes above.
  - `*.png` is gitignored: use `git add -f` to back up PNGs that matter.
- Older sets (`branding/banners-dec6` browser-style banners, root `branding/*.png`, `logo-concepts`, `ziman-holdings`,
  `zimantech`, `wallpapers*`) are superseded; don't use them unless Ryder asks.
- **Wallpapers:** no approved set yet. Rule: no glow, no stars, no neon. Round 2 (Glass, Fluted, Silk, Clay, Aura,
  Chrome) is in `branding/wallpapers-clean/round2` (make-round2.py) with no verdict from Ryder.

---

## 5. The website

### Stack
- Static site, no framework. Three.js r128 self-hosted (`/assets/three.min.js`, `{{THREE}}` in pages).
- **Build: `python3 build.py --theme mono --out <dir>`** (without `--out` it writes `dist-mono/`). Plain
  `python3 build.py` builds the old "royal" Kulman Ziman theme into dist/: not what ships.
- Hosted on **Whop** as a Cloudflare Worker website app (`whop-site/`, worker `whop-site/server/index.js`).
  - **Whop never runs the worker on page requests** (found Dec 7): unknown paths get the home page, `/about.html`
    doesn't redirect, `.vcf` has no download header, `/api/reviews` gives 502. So: reviews are fetched in the browser,
    Save contact downloads the .vcf as a Blob. Redirects in the worker (`/get-started`, `/concept3`) may not work
    live. To find out why: `whop apps logs app_JdRDs81kkoj3CZ --level error` on Ryder's Mac.
  - A second Whop site does NOT work (new Whop websites must be TanStack Start; only our old app is exempt).
- Settings panel (every page): text size, custom cursor, smooth scrolling. **No light/dark theme switch, ever.**
- Custom cursor = the SYSTEM cursor with our PNG images (`--zc-dot-*`, `--zc-ring-*` in zs-draft.css; `html.zc`,
  `html.zc-dk` over light backgrounds), on by default on computers.
- Order form (`with_order()` in build.py, `assets/zs-order.css/js`) is on every page.
- Privacy facts (Legal): no analytics or ad trackers; Google Fonts; Whop checkout + reviews; FormSubmit; only
  localStorage `zs-settings` and sessionStorage `zs-in` (loader seen).

### The NEW site: the /concept pages (noindex until the swap)
- **/concept** = the new Home: the DNA helix design (light, grey `#ddddde`, navy).
  - Headline "Custom websites, built to order." Work section "Six examples of our work.": Joule, Ember Roast
    (Premium), GRAIN, Dew Theory (Professional), Aurel, Ledgerline (Starter). GRAIN "Built in layers." 3D scene after
    the grid (computers only).
  - Hero near blur only where the DNA crosses the words in the BOTTOM-LEFT corner (Ryder likes it), not the centre.
  - No scroll stop. The loader shows only on first entry or after clicking a ZS (nav brand or footer brand), not when
    clicking Home.
  - Phones: own layout (statements, dealt deck, Strand = navy hairline with square ticks, stacked price cards, Care
    Plan ticket, reviews). No small 2D DNA strands in phone sections ("the dna is just the home page background").
    Hero DNA drawn at .45 size; ending DNA turns slowly; footer is one clean column. **No big ZS in any footer.**
  - Desktop menu bar uses the plain fade (the frosted blur over the helix was removed in v586; restore if Ryder asks).
  - Sources: `clients/zs-redesign/concept3.html` -> `python3 clients/zs-redesign/make-concepts.py 3` ->
    `src/samples/zs-concept3.html` -> build.py writes `concept.html`. Assets: `assets/zs-c3.css/.js`,
    `assets/zs-c3.phone.css/.js`, `assets/zs-c3.xpl.*` (GRAIN layers), `assets/c3/` (images; GRAIN layers in
    `assets/c3/grain/`). Helix source `tools/c3-helix/` (rebuild: `NM=<node_modules> sh tools/c3-helix/build.sh`;
    `poses.js` path is one-way with monotone tangents so the helix never runs backwards).
- **The other 7 pages**, each with its own background shader (rebuilt by us after studying all 177 Scrolltide
  backgrounds; specs in `clients/zs-redesign/c3pages/backgrounds.json`). Rule: half light, half dark, 4/4.

| Page | URL | Background | Theme | Notes |
|---|---|---|---|---|
| Home | /concept | DNA helix | light | see above |
| Pricing | /concept-pricing | fluted-ice: reeded glass, cobalt glow follows the plan in view | light | page-count slider, tools grid, Included / Not included as two plain panes. **No receipt printer, ever.** |
| Help | /concept-help | ascii-paper: IBM Plex Mono glyph field on paper | light | FAQ, ask box |
| Legal | /concept-legal | window-light: window light across the paper (replaced dot-screen on Dec 11) | light | contents rail |
| About | /concept-about | borealis-ice: navy aurora over a dark horizon | dark | founder name "Ziman" SOLID, brightens ice to white; stats row with no lines |
| Portfolio | /concept-portfolio | cells-mono: frosted panes + spotlight, cell-tide wave | dark | reel, lead demos, all 21 by package, clients |
| Affiliates | /concept-affiliates | dither-ripple: 1-bit ripples, two navy inks | dark | |
| Ryder | /concept-ryder | total-eclipse ("Totality") | dark | see Ryder page rules below |

- **How they are generated:**
  1. Page template: `clients/zs-redesign/c3pages/<key>.html` (keys: pricing, about, portfolio, affiliates, help,
     legal, ryder). Page assets: `assets/c3p/<key>.css` / `.js`. Shared: `assets/c3p/bg.js` (WebGL background
     runtime `C3BG.start`), `assets/c3p/c3p.css` (layout). Full guide: `clients/zs-redesign/c3pages/GUIDE.md`.
  2. `python3 clients/zs-redesign/make-c3pages.py [key ...]` -> `src/samples/zs-c3-<key>.html`. It fills
     `[[LOADER]] [[NAV]] [[DRAWER]] [[SETTINGS]] [[POPUP]] [[FOOTER]] [[TIERS]] [[GUAR]] [[REVIEWS]] [[LOGO_D]]` from
     `src/samples/zs-home.html`, so menus and prices never drift. Never write `[[...]]` anywhere else (comments too).
  3. If the live home changed, run `python3 clients/zs-redesign/make-home.py` first, then make-concepts.py 3 and
     make-c3pages.py.
  4. build.py writes `concept-<key>.html` and points every menu/link on the concept pages at the concept versions
     (Home -> /concept, /get-started -> /concept-pricing). Keep the live ids other pages link to (`#contact` on About,
     `#refund` on Legal, `#refinement-process` on Pricing, `#team` on About).
  - Page skeleton: light `<html class="c3-root c3p-root">` + `<body class="c3 c3p c3p-light">`; dark adds
    `c3p-dark-root` / `c3p-dark`. Drawer, settings, popup and footer stay light on dark pages.
- **The plan:** once Ryder says go, the /concept pages replace the live pages at the real addresses (/, /products,
  /about, /portfolio, /affiliates, /help, /legal, /ryderziman) with real titles, no noindex, and the right redirects.
  Not built yet. Notes for the swap: avoid a duplicate ProfilePage JSON-LD on /ryderziman; navy loader for dark
  pages; footer dark-to-light fade; solid phone nav on dark pages.

### The live site today (zimansites.com)
- Built by build.py `SWAP` from the drafts in `src/samples/zs-*.html` (NOT from `src/pages/*.html`, which only give
  each page its title, description, canonical, link preview and JSON-LD; when Help/Legal text changes, edit both).

| Live URL | Built from | Edit in |
|---|---|---|
| / | `zs-home` (NEW_HOME = 'live') | `clients/zs-redesign/home.html` -> `make-home.py`; `assets/zs-home.css`, `zs-home.js` (3D), `zs-home-m.js` (phone) |
| /products | `zs-pricing` | `clients/zs-redesign/make-drafts.py` |
| /about | `zs-about` | make-drafts.py (brief form) |
| /portfolio | `zs-portfolio` | make-drafts.py (`ALL`, `FLOW`, clients from portfolio-clients.json) |
| /affiliates | `zs-affiliates` | make-drafts.py |
| /help, /legal | `zs-help`, `zs-legal` | make-drafts.py + text in `clients/zs-redesign/live/help.html` / `legal.html` |
| /ryderziman | `zs-ryder` | make-drafts.py, `assets/zs-ryder.css`, `assets/zs-cove.js` |
| /website-designs | `zs-designs` | make-drafts.py `designs()` (hidden page, see SEO) |
| /charlielambrou | `static/charlielambrou.html` | coming-soon page, noindex |

- Live home look: black + navy, a 3D ZS of navy blocks (InstancedMesh) that builds itself, reacts to hover (desktop)
  and taps; phones get their own layout (photo stack of demos, moving tape, stacked cards). Menu order everywhere:
  Home, Pricing, About, Portfolio, Affiliates, Help, Legal. "Get started" opens the package popup.
- Shared live files: `assets/zs-draft.css`, `zs-draft.js` (3D centerpieces of the inner pages),
  `zs-draft-page.js` (loader, settings, cursor, reviews), `zs-pages.css/.js`, `smooth.js`, `zs-order.*`.
  `src/samples/zs-draft.html` (the previous home) still feeds make-home.py's loader/menu/settings/popup/footer.

### The 21 demos (7 per package)
Source list: `ALL`, `PKG` and `FLOW` in `clients/zs-redesign/make-drafts.py`. URL: `/samples/<slug>` for Joule,
Ember Roast, Aurel, Synthra, Afterglow, Ironpath, Facet; `/newsamples/<slug>` for the rest. Premium demos have 7
pages, Professional 3, Starter 1 (sub-pages are `<slug>-<page>`).

| Package | Demo (slug) | Industry |
|---|---|---|
| Premium | **Joule** (joule) TOP 1 | Energy drinks (flagship, real 3D cans, shop with cart) |
| Premium | **Ember Roast** (ember-roast) TOP 2 | Coffee bar |
| Premium | Ostra (ostra) | Seafood restaurant |
| Premium | Halden (halden) | Architecture studio |
| Premium | Meridian (meridian) | Luxury watchmaker |
| Premium | Casa Lumen (casa-lumen) | Boutique hotel |
| Premium | Solstice (solstice) | Music festival |
| Professional | **GRAIN** (grain) TOP 1 | Streetwear (drop countdown; drop number rolls weekly) |
| Professional | **Dew Theory** (dew-theory) TOP 2 | Skincare |
| Professional | Still (still) | Pilates studio |
| Professional | Sentinel (sentinel) | Cybersecurity |
| Professional | Hush (hush) | Dental studio |
| Professional | Sete (sete) | Electric bikes |
| Professional | Wildtrail (wildtrail) | Expedition travel |
| Starter | **Aurel** (aurel) TOP 1 | Headphones (accent light grey `#ececec`, don't modify unless asked) |
| Starter | **Ledgerline** (ledgerline) TOP 2 | Fintech |
| Starter | Northgate (northgate) | Luxury real estate |
| Starter | Synthra (synthra) | AI agents for small business |
| Starter | Afterglow (afterglow) | Car detailing |
| Starter | Ironpath (ironpath) | Strength gym (steel rings opening, shows at once, no scroll stage) |
| Starter | Facet (deduction) | Coding school (don't redesign unless Ryder agrees a direction) |

- Top demo per package (live home): Joule, GRAIN, Aurel. Top 2 per package (Portfolio flow-through `FLOW`):
  joule, ember-roast, grain, dew-theory, aurel, ledgerline.
- Sources: Joule is `src/samples/joule*.html` (sub-pages by `clients/joule/make-pages.py`). The rebuilt old demos'
  source is `static/newsamples/<slug>.html`, copied to `src/samples/<slug>.html`; the others live only in
  `static/newsamples/` (images `static/newsamples/img/<slug>/`). Portfolio shots: `clients/newsamples/make-shots.py`;
  test one: `node clients/newsamples/shoot.js <slug> [w] [h]`. Briefs: `clients/newsamples/BRIEF*.md`,
  `SCROLLTIDE-PLAYBOOK.md`.
- Unlisted extra demos: **Cirrus Dairy** (`/samples/cirrus`, real 3D milk pour; not in Portfolio/home/sitemap, ask
  Ryder) and `sable-row` (unlisted, noindex).
- Demo openings: one scroll to play, then the scroll glides to a stop right after the animation (`data-stop` on the
  `.stage`; smooth.js). Ironpath is the exception (shows at once). On phones demos scroll natively.
- Every demo has a back button to Portfolio. `#zs-steady` (injected by build.py) keeps phone height steady and caps
  touch DPR at 1.25.

### Client copies on Portfolio ("Our clients")
- List: `clients/portfolio-clients.json` (order: Sports Culture, HD Development, Lamenee, Made Properties, Made
  Construction, Jason Cutaiar; all six listed since Dec 1, the unfinished ones with an "In progress" pill). Never show
  prices on client rows.
- Each client row links to our frozen, compressed copy at `/work/<slug>` (in-progress ones open their current
  `/preview/...` instead). Copies: under 0.5 MB, photos about 900px wide, best few photos only, Google Sheet off,
  noindex. Made by `python3 clients/make-portfolio-clients.py` (copies wait in `clients/portfolio-ready/`;
  `... publish <slug>` lists one). Running it rebuilds OTHER clients' copies too: revert those if only one changed.
  Logos: `clients/make-client-logos.py` -> `assets/clients/<slug>-logo.svg/.webp`; pictures:
  `python3 clients/make-client-shots.py [slug]` -> `assets/clients/<slug>-site.webp`.
- **When a client is actually done** (do this without being asked again): run make-portfolio-clients.py and
  `publish <slug>`; in portfolio-clients.json (and `CLIENTS` in make-portfolio-clients.py) set "progress" false and
  put the live address in "url"/"domain"; run make-drafts.py; build; check /work/<slug>; ship.
- **Credit line** on every client site we build: "Built by Ryder Ziman, Ziman Sites" (`add_credit()` in
  `clients/credit.py`; build.py adds it to /preview/* and /work/*). One small faint line inside the site's own footer,
  on the left, under the email. No footer = no credit (Made Construction, Made Properties, Jason Cutaiar). Exceptions:
  Sports Culture (handed over before the rule) and LAMENEE (asked for none; `<meta name="zs-credit" content="off">`).
- Client previews (`/preview/*`) and copies (`/work/*`) are always noindex, never in the sitemap, never in a Claude
  artifact.

### The Ryder page (/ryderziman, new version /concept-ryder)
- **Never in the menu** (footer Founder column only). Ryder: it must be "fucking epic", the most impressive page on
  the site. Dark.
- Has: the flip business card (photo front; back has email, LinkedIn, site, Save contact = `/ryder-ziman.vcf`, a QR
  code to zimansites.com/ryderziman), his signature writing itself, his description paragraph, a dated "story so far"
  timeline, the demos. The new "Totality" version: one navy eclipse lights the page; intro (rim ignites, card develops,
  signature writes), the light follows the timeline (Nov 12 ZS mark, Nov 20 Sports Culture + Moshe's review), Joule
  featured, demo sheet with "See all 21 demos", contact block in the black disc.
- It is a schema.org ProfilePage (Person `@id` zimansites.com/ryderziman#person, founder of the Organization).
  Real profiles go in `sameAs`. No fake press, no Wikipedia/Wikidata self-entries.

### SEO notes still relevant
- Our own demos are indexable (`INDEXED_DEMOS` in build.py: Joule pages, aurel, synthra, ember-roast, afterglow,
  ironpath, deduction); drafts, /concept pages, /preview and /work are noindex. Client previews NEVER indexed.
- `sitemap.xml` lists pages and their images. `/website-designs`: big demo screenshots + design components for Google
  Images; NO internal link to it anywhere; it stays in the sitemap.
- After a deploy that changes indexable pages: Ryder requests indexing in Google Search Console (also still TODO:
  submit the sitemap there); ping IndexNow: `curl -X POST https://api.indexnow.org/indexnow -H "Content-Type:
  application/json; charset=utf-8" --data @indexnow.json` (key file in static/, add new URLs to indexnow.json first).
- `keep_title()` makes sure live pages never show "Draft" titles.
- Photo pages for Google Images (/jlmedia/ryder-ziman-1, -2, -bm, /bp/ryder-ziman, /pwc/ryder-ziman): leave them
  as they are. Never use error wording on them (Google treats it as a soft 404). No real agency branding (Getty, BFA
  were declined).
- Versioned `/assets` files use `?v=` cache busting; bump `v=` when a shot or file changes.

---

## 6. Ship process (every site change)

1. **Finish and commit** the work (commit + push to GitHub).
2. **Clean build from a clean git worktree** of the commit you are shipping, so half-done work in the main checkout
   never ships (e.g. `git worktree add <scratch>/zs-ship HEAD`, then in it:
   `python3 build.py --theme mono --out dist-ship`). Anything the site needs must be in git: ignored media
   (`*.png`, `*.mp4`, `preview/`) must have been force-added (`git add -f`), or the worktree build will miss it.
   If a regenerated file is needed, run its make script first (make-home.py, make-concepts.py 3, make-c3pages.py,
   make-drafts.py, client make scripts).
3. **UI check, on every page you are sending:**
   `python3 tools/ui-check/serve.py dist-ship 8879` (clean-URL server; start it in the same command and kill it
   after) then `node tools/ui-check/check.js http://localhost:8879 <page> [page ...]`
   (e.g. `concept concept-pricing concept-about concept-portfolio concept-affiliates concept-help concept-legal
   concept-ryder index products about portfolio affiliates help legal ryderziman`).
   It checks (1) pill/circle outlines are even, (2) symbols in circles are dead centre, (3) no cut letters, also
   inside the Get started popup and Settings. **It must say ALL CLEAR before anything is sent to Ryder.**
   For a shared-file change, check all the main pages.
4. **A few screenshots** of what changed (desktop about 1440x900 and phone 390 wide). Playwright:
   `/opt/node-tools/node_modules/playwright`, Chrome `/usr/bin/google-chrome`; add `?c3psw` and
   `--use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist` for software WebGL.
5. **Make the zip:** `bash whop-site/ship.sh N dist-ship [paths to hold back]`.
   - It builds exactly what Whop uploads and prints "Whop upload size: X MB (limit 50)". Whop caps each upload at
     50 MB = 52,428,800 bytes. It must be under 50.
   - It writes `ziman-sites-vN.zip` in the repo root (and deletes older zips there). It only leaves out unused files.
   - **NEVER compress images to fit** (Ryder, Dec 10, furious). If it is over 50 MB, ask Ryder: drop pages he agrees
     to drop, or host big photo folders elsewhere.
6. Delete `dist-ship` and the worktree.
7. **Update MEMORY.md** (latest version, anything new), add a dated line to docs/memory-archive.md, commit + push.
8. **Send Ryder:** the zip file (as an attachment), the screenshots, a 2-3 line summary, and ONE deploy command:

```bash
cd ~/Downloads && unzip -o ziman-sites-vN.zip && cd ziman-sites-vN && bash deploy.sh
```

- `deploy.sh` (in every zip) installs, uploads to app `app_JdRDs81kkoj3CZ` (retries up to 5x when Whop says
  retryable), then promotes every 30 s for up to 20 min until live. It STOPS on any failure and never promotes an
  older build. If it stops, Ryder sends a screenshot.
- If a deploy looks stuck: "Promote failed: This build is not ready to serve yet" means the upload worked; wait 3-5
  min, then `whop apps builds promote <apbu_id>`. Check: `whop apps builds list --app_id app_JdRDs81kkoj3CZ --format
  json --token-limit 3000` (look for `is_production: true`). Always confirm the new build is live.
- Ship each finished page as its own version right away.
- The old Claude preview artifact (claude.ai/artifact/TwfWuG6g8ErFbHTccXTPXA, a frame holder of the site) was last
  updated at v554 and is no longer part of shipping. Only update it if Ryder asks; never put /preview or /work
  (client) files in it.
- **Current:** v589 shipped (Dec 11, the Ryder page). v590 in progress.

---

## 7. Hard rules (all still in force)

### Design and motion (every site we build)
- **No instant pops, ever:** anything that changes state on scroll or hover gets at least a short transition (about
  .25-.5s). Gradients can't transition: put them on a pseudo-element and fade its opacity.
- **Even outlines:** rings on pills and circles are never `box-shadow: inset 0 0 0 Npx` and never a fractional
  border. Use `outline: 1px solid C; outline-offset: -1px` (or 2px), and transition `outline-color`.
- **Centred drawn symbols:** symbols in circles are drawn (SVG or CSS bars), never typed `+ x -` or arrow
  characters, and sit dead centre.
- **No cut letters:** no glyph may be clipped (italic overhang, descenders, accents; Safari clips at layers too). Fix
  with padding plus an equal negative margin. Heavy headings no tighter than about -.03em letter-spacing and
  line-height 1.
- **No text-shadow haze / resting glows on big type.** No SVG filters or animated blur on big scroll-animated text.
- **No outlined ("negative") letters.** In demos also: no fading/light-up text, no negative letter-spacing.
- **No page-drawn cursor** and never `mix-blend-mode` or `backdrop-filter` on the cursor (system cursor images only).
- **Nothing follows the mouse and no magnetic buttons** unless Ryder asks (allowed exceptions: the live home ZS blocks
  react to hover; LAMENEE Services video card).
- **Never turn off smooth scrolling** (he loves it). Ziman Sites' own pages have no scroll stop; demos keep their
  one-scroll opening stop.
- **Never lower 3D resolution at runtime** (no automatic quality step-down) and never skip frames. Fixed caps chosen
  at load are fine (phones about 1.25-1.5x).
- **Phones:** respect `prefers-reduced-motion` and touch everywhere; no backdrop-filter/blur on touch screens or over
  an animated canvas; scroll handlers once per frame (rAF), transforms/opacity only; never animate clip-path, CSS
  variables on big parents, width/height on scroll; never read layout inside the scroll frame; pause loops off
  screen; native scrolling for sideways rows on phones.
- **No sit-still buttons:** every link/button reacts on hover (big non-link display text stays still).
- **No big ZS in any footer.** No receipt printer (Pricing). No white/dark theme switch. Don't restyle the ZS logo or
  the live home's 3D ZS unless asked.
- **Half the new pages light, half dark** (4/4, see section 5).
- **Scrolltide rule (non-negotiable, every client ever):** before building or redoing any client site or landing
  page, go through scrolltide.co and use its kinds of effects. **Ryder has no Scrolltide license: rebuild every effect
  in our own code, never copy theirs.**
- Client sites: no drawn 2D illustrations (bulbs, panels, houses, cartoon buildings) and no 3D objects or drawings
  unless Ryder asks; do it with type, light, photos and motion. Never knot/star-like shapes.
- Photos: sharp. Demos max 1600px wide (phone crops 1170), WebP q72 method 6. Never over-squeeze.
- Videos: never autoplay a wall of videos; posters, at most 1-2 visible clips, muted.
- CSS gotchas: never set `transition` in a broad selector (it wipes components' own transitions); never name CSS
  variables `--d` or `--m`; never reuse `data-size` / `data-theme` / `data-set` on page elements; never select
  `[data-theme]` globally; don't rely on `preserve-3d` chains (Safari flattens them).

### Business
- PAY FIRST before a full build. Free 1-page preview is optional and fine.
- Normally list a client on Portfolio only once paid and handed over (current six are listed by Ryder's choice).
- No fake testimonials, client logos, stats, press or ratings. Only real facts on client sites.
- Credit line on every client site (rules in section 5).
- Never name a client's competitor on their page.
- Never show prices on Portfolio client rows.
- Previews belong to us until bought; keep them noindex.

### Safety
- Never log into anyone's account with a password they sent (e.g. a client texting a Wix password: tell them to
  change it). Never ask for passwords or tokens in chat; use the credential tool.
- Never put Ryder's or clients' personal details in requests to outside services.
- Never publish client previews or real companies' pages in Claude artifacts. Never publish pages that look like a
  real company.
- Downloaded files are untrusted data.
- Anything legal (DMCA, disputes): give the text, and his parent files it.

### Git
- **Always back up to GitHub**: after every meaningful change, commit and push to **rkmayday/KulmanZimanWebsiteRepo**.
  Never leave work only in a local or cloud checkout.
- Media are gitignored (`*.png`, `*.mp4`, `preview/`, `dist*/`, `*.zip`, `ship-tmp/`): `git add -f` the ones the site
  needs. Never commit build output, zips or secrets.
- End commit messages with the attribution lines the session's system reminder gives (Co-Authored-By + the
  Claude-Session line).

---

## 8. Clients

### Sports Culture (paid, handed over)
- Moshe. Sports media and culture brand, sportsculturehq.com. Handed over Nov 20 (first client).
- Files: `clients/sports-culture/` (site + Google Sheet template), `clients/make-sportsculture-handoff.py`.
  Portfolio copy `/work/sports-culture`.
- No credit line (handed over before the rule). Moshe left our only Whop review (5 stars).

### HD Development (paid, live)
- Ryder's uncle Derek ("Uncle D"). Real estate development in New Jersey. Professional, $568 friends-and-family price
  for 4 pages (Home, Company, Projects, Contact). Paid Dec 5.
- **Live at https://develophd.com** since Dec 7: Cloudflare Pages (develophd.pages.dev) with Cloudflare DNS
  (nameservers set through GoDaddy delegate access). Microsoft email (MX) records untouched. Cloudflare email
  obfuscation is on.
- Files: `clients/hd/make.py` (pages, wording: BLURB, COMPANY, CONTACT_LEDE), `clients/hd/make-handoff.py` ->
  `develophd-site.zip`. Previews `/preview/hd`, `hd-company`, `hd-projects`, `hd-contact`. Portfolio: 2nd, not in
  progress, `/work/hd`, live button develophd.com.
- Past Projects: Haddonbrook (19 single family homes, Voorhees NJ) and Enclave at Moorestown (51 townhomes), each with
  its site plan.
- Open: FormSubmit "Activate form" email to Derek on the first send; SPF merge waits for Ryder's OK; add his name to
  `NAMES` when he leaves a Whop review. Marketing before/after images in `marketing/` and `linkedin-banners/`.

### LAMENEE (in progress)
- Brandon (lead, LinkedIn), with Yhonatan and Grace (write "Grace"). Social media content, production and talent
  agency. WhatsApp group "Lamenee Website". Domain lamenee.com stays on their GoDaddy.
- Built: full 7-page site at `/preview/lamenee` + `-services`, `-talent`, `-about`, `-work`, `-careers`, `-contact`.
  Run `python3 clients/lamenee/make_pages.py` (runs make.py first). Images `static/preview/lamenee-img/`.
- **No Ziman Sites credit** (client asked). Name on our Portfolio: "Lamenee". Listed with "In progress".
- Their rules: no packages or prices on the site; every CTA is "Work with us" to the Home form (with a Monthly budget
  box); forms go to partnerships@lamenee.com via FormSubmit; no talent roster, don't advertise managing accounts,
  never "brand films"; formats = their list (street interviews, UGC skits, cinematic, podcasts, lifestyle, company
  culture, entertainment, product, drone, photo shoots, creator collabs, exotic boats and cars); "Trusted by Novig and
  many other brands" (real Novig logo `static/preview/lamenee-img/novig.svg`); Forbes mention is plain text, no link;
  normal cursor, nothing follows the mouse except the Services video card; "Gone viral / Our top ten" carousel of 10
  real Shorts (swap ids in `VIDS` in clients/lamenee/make.py). Never name the competitor (StreetPoller).
- Look: black, white, logo cream; deep rose accent `#b4233c` / `#e8607a` used small; Cormorant serif body, Jost sans.
- Pricing talk: Brandon leaned Premium; updates: they edit content themselves (Google Sheet, still to build), a new
  page is $200.
- Open: the 4th "By the numbers" stat card (40%+ Gen Z) when Ryder sends the rest of Brandon's screenshot; the TikTok
  note; confirm page names with Brandon; long-form videos from Grace; the "text gets cut out" note (ask for a
  screenshot); payment status.

### Jason Cutaiar: Made Construction, Made Properties, Jason Cutaiar (finished, waiting on payment)
- Jason. Three sites: Made Construction (`/preview/madeconstruction`), Made Properties (`/preview/madeproperties`),
  his name site (`/preview/jasoncutaiar`). All his changes were done; he went quiet for a week unpaid (the reason for
  the PAY FIRST rule). Listed on Portfolio "In progress".
- Files: `clients/jason-sites/` (made-construction.html, card-page.html, name-page.html, lettering.py) ->
  `python3 clients/jason-sites/build.py && python3 clients/make-jason-previews.py`. Photo focus points:
  `python3 clients/made-construction/focus.py sheet`, add HAND overrides, rebuild. Projects come from a Google Sheet.
- No footers, so no credit. Instagram @madecnstruction (linked on the last Made Construction screen).
- He is very specific: zoom in on every letter before sending; send him screenshots and wait for his OK before
  anything goes live.
- Lettering: DRAWN thin lowercase letters with only T and R capital (consTRucTion, pRopeRTies, cuTaiaR); "made" and
  "jason" lowercase in outline. Never "clean up" or redraw his letters. Outline `#4e4e51`, letter insides `#151517`,
  small words + his name `#8a8a8e`, "Real Estate Development" / "Real Estate Investments" `#bebec1`. Background near
  black with a soft haze. Made Construction: one page per scroll gesture.

### Home Buying Newark (lead, waiting)
- Shalom, cash home buyer in Newark NJ (homebuyingnewark.com). Picked Premium 7 pages ($994); all 7 built:
  `/preview/homebuyingnewark` + `-how-it-works`, `-situations`, `-about`, `-reviews`, `-faq`, `-contact`
  (`clients/homebuyingnewark/page.html` + `make_pages.py`; run make_pages.py after any change).
- He asked us to wait (worried about his SEO company, which controls his domain). **Don't send the payment link
  until he says go.** Phone (973) 840-9221.
- Look: warm, friendly, daytime (cream, mint, Nunito) because people in distress want a welcoming site. No drawn
  buildings (front-door scene removed as "cartoon"). Content only from his site and his 4 real Google reviews; never
  claim an overall Google rating.

### Sevy's Electrical (lead, free preview)
- Arik, owner, LinkedIn. No website, logo or reviews online (the logo is ours). Free homepage preview at
  `/preview/sevyselectrical` (`clients/sevys-electrical/page.html` -> make.py).
- Current v3: type, light and motion only (neon-style headline, surge on tap, HOME/SHOP fill, spotlight flood),
  yellow `#ffc21a` + electric blue + copper orange. No 3D objects or drawings.
- Open: confirm the phone number (732) 272-1111 (from a directory, not confirmed).

### Builder Lake (lead, free preview)
- MJ, CEO, builderlake.com (web/app/CRM agency). Free landing page preview at `/preview/builderlake`
  (`clients/builderlake/page.html` -> make.py). Violet `#6000f0`. Their generic testimonials and badges not used.
  Status unknown.

### Charlie Lambrou (team, not a client)
- Head of Client Relations. Page `/charlielambrou` (coming soon, noindex). Banners: `linkedin-charlie.png`,
  `whop-charlie.png` in branding/hd-dec11.

### Other
- **Ercham**: removed from the site completely (Dec 10). The owner copied Ryder's free preview onto his own site and
  ignored the license/take-down message; DMCA text for his host (Vercel) was given; his parent should file it.
- **Vulcaris Energy** homepage concept exists at `/preview/vulcaris` (`clients/vulcaris/`) and
  `clients/lambrou-detailing/` ("Afterglow Detailing") exists: neither is in the notes; ask Ryder what they are.
- Joe (LinkedIn lead): messaged Dec 3 about a site built for him (per `business/ZIMAN-SITES-BRIEF.md`).
- Cold outreach Dec 6: 24 NJ businesses found (`leads/`), 1-6 sent; the rest were waiting on a Gmail sender.

---

## 9. Backstory (short)

- The business started as **Kulman Ziman** (kulmanziman.com) with Ryder's best friend **Rex Kulman**. Rex built the
  original blue-and-gold site (the "royal" theme still in build.py). Ryder now runs it alone as Ziman Sites.
- **Aug 24, 2026:** Kulman Ziman goes live.
- **Nov 5:** first samples (the redo with Claude).
- **Nov 12:** rebrand to **Ziman Sites** (the Organization's founding date); black-and-white "mono" site.
- **Nov 20:** Sports Culture, the first client, handed over.
- **Nov 27-28:** the Ryder profile page; Joule becomes the flagship demo.
- **Dec 1:** all six clients listed on Portfolio. **Dec 2:** the navy redesign and new home go live.
- **Dec 5:** HD Development paid. **Dec 7:** develophd.com live; Care Plan launched; Whop store renamed.
- **Dec 9:** 21 demos, 7 per package. **Dec 10:** the DNA /concept home; new navy/grey branding.
- **Dec 11:** icon B chosen; the 7 new /concept pages built and shipped one by one (v579-v589).
- kulmanziman.com now 301-redirects to zimansites.com. The Whop app and repo still carry the old name.

---

## 10. In progress / open items (as of Dec 11)

### v590 (in progress, not shipped)
- Ryder page: glow, signature, the new 6 demos, a dark home-style card back, fixed cut digits/logos.
- Cut-letter check (check 3 in tools/ui-check) fixed site-wide.
- Desktop scroll-lag fix.
- Legal: new "Window light" background (replaces the halftone dot screen).
- Phone backgrounds lagging on Affiliates and Ryder on iPhone: fix = backgrounds scroll natively on touch.
- Phone menu Settings gear is a drawn SVG icon (no emoji).
- Logo-clip check.
- Then: UI check ALL CLEAR on every page, ship v590, send zip + command + screenshots.

### Questions waiting on Ryder
- Card drop shadow turned off: OK?
- Legal: should the hovered Contents row text get darker?
- Restore the frosted blur on the /concept Home menu bar (removed in v586)?
- DNA first-scroll stutter fix (v586) needs his Safari check.
- LAMENEE: the 4th stat card and the TikTok note.
- GRAIN grid question.
- Ledgerline phone chips question.
- When to swap the /concept pages onto the live addresses.
- Cirrus Dairy demo: list it on Portfolio/home/sitemap or not?
- Wallpapers round 2: any he likes?
- What are Vulcaris and the "Afterglow Detailing" folder?

### Other unresolved items
- The "Send us a short brief" link in the Get started popup is broken on the live inner pages
  (`href="' + '{{S:zs-about}}' + '#contact"`, make-drafts.py START and zs-draft.html). Fixed only in the new home;
  Ryder was asked before fixing the rest (no answer recorded).
- Ryder page swap notes: navy loader for dark pages, footer dark-to-light fade, solid phone nav on dark pages,
  duplicate ProfilePage JSON-LD on /ryderziman.
- /concept desktop "super basic in the black spots" (blank parts between DNA acts): may still be open.
- Why the Whop worker doesn't run (logs on Ryder's Mac).
- HD: FormSubmit activation, SPF merge (Ryder's OK).
- Jason: payment. Shalom: waiting for his go. LAMENEE: payment status and open notes.
- Google Search Console: submit the sitemap.
- Outreach: emails 7-20 from a Gmail sender; maybe Google Workspace later.
- Domain move to Cloudflare after the transfer lock (about Jan 12, 2027).
- FUTURE.md ideas: member-accounts add-on (hosted login service only), Crisp live chat, more demos.

---

## 11. Where to find more

- `docs/memory-archive.md`: the full dated log (every version, v345-v589, with every detail and decision). Search it
  when you need the history of a feature or why something is the way it is.
- `CLAUDE.md`: the short always-loaded rules.
- `clients/zs-redesign/c3pages/GUIDE.md` and `backgrounds.json`: how the /concept pages and their shaders work.
- `tools/ui-check/check.js` header: what the 3 UI checks measure.
- `business/ZIMAN-SITES-BRIEF.md`: a short brief for business chats (may be out of date). `FUTURE.md`: plans.
- `clients/newsamples/BRIEF*.md`, `SCROLLTIDE-PLAYBOOK.md`: demo briefs and the Scrolltide study.
