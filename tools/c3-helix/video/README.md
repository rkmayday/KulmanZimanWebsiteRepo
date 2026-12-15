# Phone DNA videos (assets/c3/vid, v627)

1. Copy tools/c3-helix/src to a scratch folder, apply rec-api.patch (adds `__c3.rec(kind, T, opts)`), bundle it like
   build.sh does (esbuild, same aliases) to e.g. helix-rec.js. Never ship that bundle.
2. Serve a build of the site (tools/ui-check/serve.py dist PORT, edit the URL in rec.js), then for each part:
   `REC_BUNDLE=/abs/helix-rec.js node rec.js hero  out/hero  0 1300 30 40.537 393 852`
   `REC_BUNDLE=... node rec.js rise  out/rise  0 1300 30 40.537 520 1300 '{"turns":1.45,"R":0.15048}'`
   `REC_BUNDLE=... node rec.js field out/field 0 1300 30 40.537 393 852 '{"k":5,"mv":[0,[-0.015,0],0,0,0,0],"push":[0,0.012,0.05,0,0,0]}'`
   (field v2, Dec 15, Ryder: "some of them drift too much and touch, keep them centered": the top piece moved to the
   middle and pushed out a little along its own axis, the upper-right one pushed out more; every pair now keeps 36+ css px
   through the whole loop. `"only": i` renders one piece alone, for measuring the gaps.)
   (2x frames, one full turn = 40.537 s = 1217 frames, a seamless loop.)
3. Encode HEVC (Whop's 50 MB limit):
   `ffmpeg -framerate 30 -i out/K/f%05d.png -c:v libx265 -preset slow -crf 26 -x265-params keyint=60 -vf scale=out_color_matrix=bt709:out_range=tv -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -tag:v hvc1 -movflags +faststart -an K.mp4`
   and the poster: `ffmpeg -i out/K/f00000.png -c:v libwebp -quality 86 K.webp`.
4. The video URLs carry no ?v= hash: give changed videos new names (or a ?v in zs-c3.js) so phones don't keep old copies.
