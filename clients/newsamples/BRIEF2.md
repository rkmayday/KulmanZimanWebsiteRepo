# Round 2 (Dec 9): 21 demos in three packages

Read `BRIEF.md` first (all its rules still apply), then `SCROLLTIDE-PLAYBOOK.md`. Look at the round 1 demos in
`static/newsamples/*.html` (open the code and their screenshots in /tmp/claude-0/s/041127703743/scratchpad/ns/<slug>/)
to see the standard Ryder approved: every one of these has a signature moment at the top and a designed phone version.

Ziman Sites sells three packages: **Starter = 1 page ($284), Professional = 2-3 pages ($568), Premium = 4-7 pages ($994).**
Ryder wants 21 demos, 7 per package, and each demo must honestly show what its package buys:

| Package | Demos |
|---|---|
| Premium (4+ pages) | joule (done, do not touch), meridian, ostra, northgate, solstice, casa-lumen, wildtrail |
| Professional (3 pages) | halden, ledgerline, sentinel, dew-theory, grain, + 2 new demos |
| Starter (1 page) | still, + the 6 old demos rebuilt: aurel, synthra, ember-roast, afterglow, ironpath, deduction (Facet) |

## Extra pages (Premium and Professional): ON HOLD until Ryder says go (Dec 9). Build home pages only.
- File names: `static/newsamples/<slug>-<page>.html` (e.g. `meridian-collection.html`), served at `/newsamples/<slug>-<page>`.
  The home page stays `static/newsamples/<slug>.html`. Link pages with absolute paths: `/newsamples/<slug>` and
  `/newsamples/<slug>-<page>` (never .html in hrefs).
- Every page gets the same header and nav as the home page (add the new pages to the home page's nav too, with the
  current page marked), the same footer with the "Demo site by Ziman Sites" line, noindex, favicon, title, description.
- Each extra page must be as good as a home page, NOT a plain text page: its own strong top (a page hero with motion,
  not a copy of the home hero), at least one signature interaction or scroll moment, real content for the brand
  (a collection/shop with filters and a working cart drawer, a menu, rooms with a booking flow, a lineup, itineraries,
  an about/story page with a timeline, a contact/visit page with a designed form and map-like visual made with
  CSS/SVG shapes only, FAQ, pricing calculator, case studies...). Pick pages a real business of that type would have.
- Forms and carts never send anything: show an on-page confirmation. Cart state may persist across the demo's pages
  in localStorage (wrap in try/catch).

## Weight budget (hard limit: the whole site must stay under 45 MB zipped)
- Reuse the demo's existing images as much as you can.
- New images: at most **200 KB per extra page**. A new Professional demo: at most **900 KB** of images in total.
  A rebuilt Starter: at most **500 KB** of images.
- Compression: large/full-bleed images at most 1200 px wide, WebP quality 40-45; everything else at most 720 px wide,
  quality 36-42 (`python3 -I` Pillow script kept outside the download folder). Check they still look good.
- No video files. No new copies of three.js (use `/assets/three.min.js` only if you really need it; prefer raw WebGL).

## The 6 old demos, rebuilt (Starter, 1 page)
Same name and industry, COMPLETELY different branding (new palette, type, layout, photography, concept, copy), built from
scratch to the round 1 standard. Do NOT reuse or reference anything from the old page or its `assets/<folder>` (those
files will be deleted). Develop each at `static/newsamples/<slug>.html` with images in `static/newsamples/img/<slug>/`
(slug = aurel, synthra, ember-roast, afterglow, ironpath, deduction); the lead moves it to its real address
(/samples/<slug>) afterwards. Keep `<meta name="robots" content="noindex">` in the file (the build removes it where needed).
Do not include a "Demo site by Ziman Sites" link that points anywhere other than https://zimansites.com.

## Testing
Same as BRIEF.md: `node clients/newsamples/shoot.js <file-stem> 1440 900` and `... 390 844` for EVERY page
(file-stem = `meridian-collection` etc.), look at the screenshots, iterate, zero errors, no sideways scroll, letters never
touch (display headings no tighter than about -0.02em; condensed faces 0em), nothing cut. Keep your scratch files in your
own folder under /tmp/claude-0/s/041127703743/scratchpad/<your-name>/ (other agents share the scratchpad).
Do not edit shared files (build.py, assets/*, other agents' demos, MEMORY.md) and do not commit; the lead commits.
