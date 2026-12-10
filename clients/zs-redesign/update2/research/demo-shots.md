# /update2: fresh 2x shots of all 21 demos (Dec 10)

Taken from the built site (dist-mono, local server) with Playwright, the "Demo" bar (`.demo-strip`) and the
"← Portfolio" pill (`.zs-back`) hidden. JPEG q90 originals, in scratch space (can be wiped; re-run the script):

- Script: `/tmp/claude-0/s/041127703743/scratchpad/u2-demos/cap.js` (`node cap.js [slug:dir ...]`, server on :8765)
- Folder: `/tmp/claude-0/s/041127703743/scratchpad/u2-demos/raw/`
- Contact sheets: `.../u2-demos/sheet-desktop.jpg` (every `-d1`), `.../u2-demos/sheet-phone.jpg` (every `-m0`)

| File | What |
|---|---|
| `<slug>-d0.jpg` | desktop 2880x1800 (1440x900 at DPR 2), top of the page, before scrolling |
| `<slug>-d1.jpg` | desktop, at the opening's stop point (`[data-stop-y]`): hero fully in. Usually the best frame |
| `<slug>-d2/-d3/-d4.jpg` | desktop, about 1000 / 2100 / 3300 px past the stop (inner sections) |
| `<slug>-m0.jpg` | phone 1170x1992 (iPhone 13 at DPR 3), top |
| `<slug>-m1/-m2.jpg` | phone, 844 / 1900 px down |

Slugs (folder): joule, ember-roast, aurel, synthra, afterglow, ironpath, deduction (samples/); ostra, halden, meridian,
casa-lumen, solstice, grain, dew-theory, still, sentinel, hush, sete, wildtrail, ledgerline, northgate (newsamples/).
`deduction` is shown as "Facet".

Stop points measured (px): joule 1203, ember-roast 1006, ostra 810, halden 765, meridian 765, casa-lumen 999,
solstice 1006, grain 900, dew-theory 994, still 1006, sentinel 414, hush 990, sete 1006, wildtrail 756, aurel 766,
ledgerline 1035, northgate 900, synthra 983, afterglow 1006, ironpath 1134, deduction 1255.
