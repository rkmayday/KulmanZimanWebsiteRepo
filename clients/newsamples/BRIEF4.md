# Round 4: extra pages (Ryder, Dec 9: "make all the sites listed as pro 3 pages, and the ones listed prem, 7 pages")

Read BRIEF.md, BRIEF2.md and BRIEF3.md first. BRIEF3's rules apply to every new page: no fading or lighting-up
text, no outlined letters, no negative letter-spacing, sharp images, smooth on phones, no cursor changes, nothing
follows the mouse, no 3D models, no fake reviews/logos/stats, no em dashes, noindex, the footer credit line.

- Professional demos get **3 pages** in total (home + 2). Premium demos get **7 pages** (home + 6).
- Files: `static/newsamples/<slug>-<page>.html` (e.g. `grain-shop.html`). Served at `/newsamples/<slug>-<page>`.
  Link between pages with RELATIVE links with no extension: `href="grain-shop"`, home is `href="grain"`
  (the same pages are also served from /samples/ for some demos, so never write /newsamples/ in links).
  Images: absolute `/newsamples/img/<slug>/...` like the home page already does.
- Add the pages to the home page's nav (and footer), and give every page the same nav, footer, fonts, palette
  and feel as the home page, with the current page marked in the nav. Mobile menu must work.
- Each page is a real, distinct page for that business (e.g. restaurant: Menu, The room, Reservations; hotel:
  Rooms, Dining, Experiences, The village, Journal, Book). Rich, designed, useful content with real
  interaction where it fits (a working booking form that confirms on the page, filters, tabs, a size guide,
  a calculator, a map drawn in CSS/SVG). Each page gets its own top-of-page moment (a strong hero, not just a
  title), lighter than the home's: transform/opacity only, smooth on phones.
- **No new image files** (the ship zip is at its size limit). Reuse the photos already in
  `static/newsamples/img/<slug>/` (crop them differently with object-fit/object-position, use them as
  backgrounds, duotone with CSS), plus CSS, SVG and type. Keep each page's HTML under ~45 KB.
- Copy the home page's head (fonts, favicon, meta robots noindex) and give each page its own title and
  description.
- Test every page: `node clients/newsamples/shoot.js <slug>-<page> 1440 900` and `390 844`. Zero console errors, no
  sideways scroll, look at every shot, and click every nav link (they must all resolve to a file).
- Do not commit. Edit only your demo's files (home page + new pages).
