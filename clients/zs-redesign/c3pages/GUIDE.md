The shared setup for the 7 /concept-<key> pages is built and tested. The example page renders with no console errors on desktop, phone, reduced motion and no-WebGL, and /concept still loads with no errors. Page agents can start now.

**Git note:** I did not run git. While I was working, someone else committed my files at some point. Right now `git status` shows `M assets/c3p/c3p.css`, `M clients/zs-redesign/c3pages/_example.html` and `D src/samples/zs-c3-_example.html`. The delete is meant to happen: a temporary test build of the example got committed by that mid-run commit, and it must stay deleted so the example never ships.

## Files
- `/home/user/kulmanzimanwebsiterepo/clients/zs-redesign/make-c3pages.py`: generator script.
- `/home/user/kulmanzimanwebsiterepo/build.py`: one new block after "live concept <- zs-concept3".
- `/home/user/kulmanzimanwebsiterepo/assets/c3p/bg.js`: shared WebGL1 background runtime.
- `/home/user/kulmanzimanwebsiterepo/assets/c3p/c3p.css`: shared layout.
- `/home/user/kulmanzimanwebsiterepo/clients/zs-redesign/c3pages/_example.html`: the template to copy.
- Shader specs (already there): `/home/user/kulmanzimanwebsiterepo/clients/zs-redesign/c3pages/backgrounds.json`.

## Build and preview one page
1. Copy `_example.html` to `clients/zs-redesign/c3pages/<key>.html`. Keys are pricing, about, portfolio, affiliates, help, legal, ryder.
2. Page assets go in `assets/c3p/<key>.css` and `assets/c3p/<key>.js`. Put the shader in the JS as a string, or in a `<script type="x-shader/x-fragment" id=...>` and pass `frag: '#id'`.
3. Generate: `python3 clients/zs-redesign/make-c3pages.py <key>` writes `src/samples/zs-c3-<key>.html`. Run with no args and it does every non-`_` template and deletes any leftover `zs-c3-_*.html`.
4. Build: `python3 build.py --theme mono --out dist-<yourname>`. This writes `/concept-<key>` (concept-<key>.html, noindex) and `/samples/zs-c3-<key>.html`.
5. Preview: `npx --no-install serve -l <your port> dist-<yourname>`, then open `/concept-<key>`.
   - Add `?c3psw` in headless Chrome: it allows software WebGL. Launch with `--use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`; playwright is at `/opt/node-tools/node_modules/playwright`, Chrome at `/usr/bin/google-chrome`.
   - Delete your dist folder when done.

**Don't touch:** shared files (`build.py`, `bg.js`, `c3p.css`, `zs-c3*`, `zs-draft*`, `make-c3pages.py`).

## Template placeholders
- **Filled from `src/samples/zs-home.html`** (the same source as /concept, so menus and prices can't drift):
  - `[[LOADER]] [[NAV]] [[DRAWER]] [[SETTINGS]] [[POPUP]] [[FOOTER]]`
  - optional `[[TIERS]]` (the 3 price cards, put them inside `<div class="c3-pks">`), `[[GUAR]]` (inside `.c3-guar`), `[[REVIEWS]]` (Moshe's real Whop review, inside `<div class="c3-rv">`; zs-draft-page.js refreshes it live), `[[LOGO_D]]` (the ZS SVG path).
  - Don't write `[[...]]` anywhere else, including comments and labels: every occurrence gets replaced.
- **Current page:** the nav and drawer get `aria-current=page` on the page's own link. Ryder's page isn't in the menu, so its footer link is marked instead.
- **Links:** write them as the live ones, `{{S:zs-pricing}}`, `{{S:zs-about}}#contact` or `{{P:portfolio}}`.
  - build.py points every link (in /concept and in every concept page) at `/concept-<key>` once that page exists. `/get-started` goes to /concept-pricing, and Home and `/` go to /concept. Pages with no concept version keep their live address.
  - So keep the live ids that other pages link to, for example `#contact` on About and `#refund` on Legal.
- **Other tokens:** `{{ASSETS}}`, `{{HOME}}samples/x` and `{{HOME}}newsamples/x` work as on /concept.

## Page skeleton (copy from the example)
- **`<html>` and `<body>`:**
  - Light page: `<html class="c3-root c3p-root">` and `<body class="c3 c3p c3p-light">`.
  - Dark page: `<html class="c3-root c3p-root c3p-dark-root">` and `<body class="c3 c3p c3p-dark">`.
- **Page colour:** set it on `html.c3p-root { --c3p-bg: #... }` in your CSS. The body is transparent, so the canvas shows through.
- **Also set:** a meta theme-color and `<meta name="robots" content="noindex">`.
- **CSS, in this order:** `zs-draft.css`, `zs-c3.css`, `zs-c3.phone.css`, `c3p/c3p.css`, then `c3p/<key>.css`.
- **Scripts, all with defer:** `smooth.js`, `zs-draft-page.js`, `zs-c3.phone.js`, `c3p/bg.js`, then `c3p/<key>.js`.
  - `zs-c3.phone.js` handles the phone footer and the phone treatment of `.c3-pks`, `.c3-rv` and `.c3-steps`.
  - Do not load `zs-c3.js` or `zs-c3.xpl.*`: they are for the home's helix.
- **Markup:** `<div class="c3p-fallback" aria-hidden="true"></div>` before `<main class="c3-main c3p-main">`. Style its no-WebGL look under `html.c3p-nogl .c3p-fallback {...}`.

## c3p.css classes
- **Page hero:** `.c3p-hero` (add `.c3p-hero-c` to centre it), containing `.c3p-lab` (mono label), `.c3p-h1` (put the accent words in `<em>`, which sets them in Instrument Serif italic), `.c3p-lede` and `.c3p-acts`.
- **Sections:** `.c3p-sec`, with `.c3p-head` (or `.c3p-head-c`) holding `.c3p-lab` and `.c3p-h2`. Also `.c3p-h3`.
- **Widths:** `.c3p-wrap` (the 1240px column with gutters), `.c3p-narrow` (880px), `.c3p-reading` and `.c3p-prose` (720px reading column; `.c3p-prose` also styles the text inside).
- **Cards:** `.c3p-grid` / `.c3p-grid-2`, `.c3p-card` (add `.c3p-lift` for the hover lift), `.c3p-chip`, `.c3p-list`, `.c3p-rule`.
- **Buttons and links:** `.c3-btn`, `.c3-btn-lg`, `.c3-link` (on dark pages these turn white), `.c3p-ghost`, `.c3p-a`.
- **Forms:** `.c3p-field`, `.c3p-input`.
- **Reveal:** put `class="rv c3p-rv"` on an element (optional `style="--dl:.06s"` delay); zs-draft-page.js adds `.in` when it comes into view.
- **Dark pages:**
  - The tokens only switch inside main; the drawer, settings, popup and footer stay light like /concept.
  - Main ends with a gradient into the grey footer. Add `c3p-nofade` to the body to turn it off.
  - `.c3p-lt` makes a light island inside a dark page. Price cards, the review card and the Care Plan ticket always use the light tokens.
- **Rules already enforced:**
  - backdrop-filter is switched off on every element of these pages.
  - The nav bar uses a solid tint.
  - All state changes are eased.
  - Phones get the calm layout from 767px down: no hover lifts, 44px targets, no sideways overflow.

## C3BG API (`assets/c3p/bg.js`)
`const bg = C3BG.start({...})` creates one fixed canvas (`.c3p-bg`, z-index -1, pointer-events none, aria-hidden).

**Options (defaults shown):**

| Option | Default | What it does |
|---|---|---|
| `frag` | none | GLSL string, or '#selector' |
| `uniforms` | {} | Your uniforms; read every frame |
| `onFrame(s, bg)` | none | Runs before each draw; return true to keep drawing |
| `dprCap` | 2 | Fixed pixel-ratio cap, desktop |
| `phoneDprCap` | 1.5 | Fixed pixel-ratio cap, phones |
| `scale` | 1 | Fixed render scale (About uses .75) |
| `fps` | 0 | Desktop fps cap (0 = display rate) |
| `phoneFps` | 30 | Phone fps cap |
| `fadeMs` | 600 | Canvas fade-in after the first frame |
| `onDemand` | false | Only draw on scroll, pointer, resize, invalidate, burst, or while eased values move |
| `idleFps` | 0 | Slow tick in on-demand mode (Legal: 10) |
| `phoneIdleFps` | same as idleFps | Phone idle tick (Legal: 0) |
| `alpha` | false | Transparent canvas |
| `clear` | none | Clear colour |
| `pointerEase` | .25 | Seconds |
| `scrollEase` | .3 | Seconds |
| `stillTime` | 0 | u_time used for the reduced-motion still |

- **Phone:** max-width 767px or a coarse pointer, decided once at load. Phones get the phone caps, and resolution is never lowered while running.

**Built-in uniforms.** They are already declared, so don't redeclare them: `u_res` (buffer px), `u_time`, `u_dpr`, `u_pointer` (0..1, y up, eased, fine pointers only), `u_hover` (0..1, eased), `u_scroll` (px), `u_scrollV` (eased px/s), `u_prog` (0..1), plus `varying v_uv`.
- CSS px in the shader: `gl_FragCoord.xy / u_dpr` (y up).
- `#include <c3p-noise>` adds `c3_hash`, `c3_hash2`, `c3_noise`, `c3_noise1`, `c3_fbm3`, `c3_fbm4` and `c3_grain`.

**Uniform types:**
- Types come from the compiled shader, so plain values work: a number, `[x, y]`, an array of vec4s, or a Float32Array, for floats, vecs, arrays and mats.
- Textures: pass `{tex: canvasOrImage, filter: 'nearest'|'linear', wrap, format: 'luminance_alpha'|'rgba'|...}`. Help's glyph atlas uses this.

**`onFrame` state `s`:** t, dt, now, w, h (CSS px), dpr, phone, reduced, scroll, scrollV, prog, pointer, hover, frame, first.

**Methods:**
- `bg.set(name, v)`, `bg.texture(name, src, opts)`
- `bg.invalidate()`: draw one frame.
- `bg.burst(ms)`: keep drawing for ms, even under reduced motion (u_time stays frozen then). Use it for Help's glow fading in once and Affiliates' single tap ring.
- `bg.rect(el)` gives `[x0, y0, x1, y1]` in shader CSS px; `bg.point(x, y)`; `bg.uv(x, y)`.
- `bg.timeScale` (About: speed up while scrolling), `bg.stop()` / `bg.resume()`
- `bg.ok`, `bg.phone`, `bg.reduced`, `bg.w`, `bg.h`, `bg.dpr`.
- Globals: `C3BG.fine`, `C3BG.phone`, `C3BG.reduced`.

**Behaviour you get for free:**
- Pauses while the tab is hidden or the popup, settings, phone menu or a dialog is open.
- While the loader is up it draws only the first frame, sends `zs:progress` so the loader can finish, and starts on `zs:shown`.
- Touch screens only resize on a width change, so the address bar never resizes it.
- Reduced motion draws one still frame and adds `html.c3p-still`.
- If WebGL is missing, the renderer is software-only, or the shader fails: `html.c3p-nogl`, the canvas is removed and the CSS fallback shows. Shader errors print with line numbers.
- `html.c3p-gl` is set once the background is running.
- Don't read layout inside `onFrame`. Measure rects on resize, IntersectionObserver or hover, and store numbers.

## What I checked
- **build.py output:** with no zs-c3 pages present, a build with `--theme mono` is byte-identical to the build before my change; the only new thing is the `assets/c3p` folder.
- **Link rewriting:** tested with pricing and ryder test pages in a copy of `src/` (kept outside the repo):
  - /concept's /products and /get-started went to /concept-pricing, and /ryderziman to /concept-ryder.
  - Home went to /concept.
  - The other pages kept their live links.
  - noindex and aria-current were correct.
- **Example page:**
  - Rendered on desktop, phone (390 wide: canvas 488x1055, no sideways scroll), reduced motion (`c3p-still`) and no WebGL (`c3p-nogl` plus the fallback).
  - The loader lifted, the popup, phone menu and footer fade worked, and there were no errors.
- **Cleanup:** the final build has no `_example` output, and `dist-c3setup` and the before folder are removed.