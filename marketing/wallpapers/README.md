# DNA wallpapers (Dec 16)

Rendered from the site's own 3D helix (tools/c3-helix), supersampled 2x then downscaled.

- ZS-DNA-iPhone-White.png / -Navy.png: 1320 x 2868 (iPhone Pro Max size; fills any iPhone)
- ZS-DNA-MacBook-White.png / -Navy.png: 3456 x 2234 (MacBook Pro 16" native; fills any MacBook)

How: a recording build of helix.js (video/rec-api.patch plus wallpaper options in rec(): R, turns, rz, nolift, bgc, s)
served against a site build; render.js takes one still. White = the site look (page grey #ddddde, porcelain helix).
Navy = the helix rendered on black and on grey with no lift (a clean alpha matte), its greys mapped to a navy chrome
ramp and laid on the card back's navy gradient with its cobalt light (navy.py).
iPhone: rise act, R .115, 2.6 turns, viewport 880x1912 @3x. Mac: rise act, R .16, 3.2 turns, rz -1.05, 1728x1117 @4x.
