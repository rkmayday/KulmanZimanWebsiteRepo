#!/bin/bash
# Makes the deploy zips for version N from a finished build:  bash whop-site/ship.sh N <dist dir> [paths in the site to hold back...]
# Whop caps each upload at 50 MB, so the site is split in two Whop sites (see deploy.sh):
#   ziman-sites-vN.zip        deploy.sh + main/  (zimansites.com)
#   ziman-sites-vN-part2.zip  media/             (the big photo folders listed in MEDIA_PATHS in server/index.js)
# Both unzip into the same ziman-sites-vN folder. Nothing is compressed or changed: files are only moved.
set -e
N="$1"; DIST="$(cd "$2" && pwd)"; shift 2
HERE="$(cd "$(dirname "$0")" && pwd)"; REPO="$(dirname "$HERE")"
OUT="$REPO/ship-tmp/ziman-sites-v$N"; rm -rf "$REPO/ship-tmp"; mkdir -p "$OUT/main" "$OUT/media"
cp "$HERE/deploy.sh" "$OUT/"
cp -R "$HERE"/{server,vite.config.js,README.md,wrangler.jsonc,package-lock.json,package.json} "$OUT/main/"
cp -R "$HERE"/media/{server,vite.config.js,wrangler.jsonc,package-lock.json,package.json} "$OUT/media/"
cp -R "$DIST" "$OUT/main/site"
S="$OUT/main/site"
rm -f "$S/_redirects" "$S/vercel.json"
rm -f "$S"/newsamples/{aurel,afterglow,synthra,ironpath,deduction}.html "$S"/newsamples/ember-roast*.html   # unlinked duplicates of /samples/ demos
for p in "$@"; do rm -rf "$S"/$p; done                                                                     # held back (not ready)
for p in $(grep -o "MEDIA_PATHS = \[.*\]" "$HERE/server/index.js" | grep -o "'/[^']*'" | tr -d "'"); do
  [ -e "$S$p" ] || continue
  mkdir -p "$OUT/media/site$(dirname "$p")"; mv "$S${p%/}" "$OUT/media/site${p%/}"
done
cd "$REPO/ship-tmp"
rm -f "$REPO"/ziman-sites-v*.zip
zip -qr9 "$REPO/ziman-sites-v$N.zip" "ziman-sites-v$N/deploy.sh" "ziman-sites-v$N/main"
zip -qr9 "$REPO/ziman-sites-v$N-part2.zip" "ziman-sites-v$N/media"
for z in "$REPO/ziman-sites-v$N.zip" "$REPO/ziman-sites-v$N-part2.zip"; do
  mb=$(( $(wc -c < "$z") / 1048576 )); echo "$(basename "$z"): $mb MB"; [ $mb -lt 45 ] || echo "  WARNING: over 45 MB, move another folder into MEDIA_PATHS (server/index.js)"
done
