# DNA wallpapers (Dec 16)

Rendered from the site's own 3D helix (tools/c3-helix), supersampled 2x then downscaled.

- ZS-DNA-iPhone-White.png / -Navy.png: 1320 x 2868 (iPhone Pro Max size; fills any iPhone)
- ZS-DNA-MacBook-White.png / -Navy.png: 3456 x 2234 (MacBook Pro 16" native; fills any MacBook)

How: a recording build of helix.js (video/rec-api.patch plus wallpaper options in rec(): R, turns, rz, nolift, bgc, s)
served against a site build; render.js takes one still. White = the site look (page grey #ddddde, porcelain helix).
Navy = the helix rendered on black and on grey with no lift (a clean alpha matte), its greys mapped to a navy chrome
ramp and laid on the card back's navy gradient with its cobalt light (navy.py).
iPhone: rise act, R .115, 2.6 turns, viewport 880x1912 @3x. Mac: rise act, R .16, 3.2 turns, rz -1.05, 1728x1117 @4x.

Logo (Dec 16, Ryder: "where da logo"): the ZS mark (assets/c3p/ryder/zs-logo-nav.svg, logo.js), navy #0a1433 on white,
white on navy (addlogo.py). iPhone: 84px tall, centred, 300px above the bottom; the strand fades out from 72% to 86% of
the height (navy.py FADE=.72,.86, the white one blended to #ddddde) so the mark sits on clear ground. MacBook: 88px tall,
bottom right (150px in, 140px up), clear of the dock.
