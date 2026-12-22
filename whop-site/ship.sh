#!/bin/bash
# Makes the deploy zip for version N from a finished build:  bash whop-site/ship.sh N <dist dir> [paths in the site to hold back...]
# Whop caps each upload at 50 MB (50 x 1024 x 1024 bytes). Images are NEVER compressed to fit (Ryder, Dec 10): this only leaves out
# files no page uses, then builds exactly what Whop will upload and prints its size.
set -e
N="$1"; DIST="$(cd "$2" && pwd)"; shift 2
HERE="$(cd "$(dirname "$0")" && pwd)"; REPO="$(dirname "$HERE")"
OUT="$REPO/ship-tmp/ziman-sites-v$N"; rm -rf "$REPO/ship-tmp"; mkdir -p "$OUT"
cp -R "$HERE"/{server,vite.config.js,README.md,wrangler.jsonc,package-lock.json,package.json,deploy.sh} "$OUT/"
cp -R "$DIST" "$OUT/site"
S="$OUT/site"
rm -f "$S/_redirects" "$S/vercel.json"
rm -f "$S"/newsamples/{aurel,afterglow,synthra,ironpath,deduction}.html "$S"/newsamples/ember-roast*.html   # unlinked duplicates of /samples/ demos
python3 "$HERE/trim.py" "$S"                                                                           # files nobody can see (list and reasons in trim.py)
for p in "$@"; do rm -rf "$S"/$p; done                                                                     # held back (not ready)
# leave out unused files: images in assets/u2/demos no page names, and old share images (every name is written out in full there,
# none is built from pieces, so "not named anywhere" really means unused)
python3 - "$S" "$HERE/server/index.js" <<'PY'
import os, sys
S = sys.argv[1]; refs = open(sys.argv[2]).read()
for r, ds, fs in os.walk(S):
    for f in fs:
        if f.rsplit('.', 1)[-1] in ('html', 'js', 'css', 'json', 'xml', 'txt', 'svg', 'webmanifest'):
            refs += open(os.path.join(r, f), errors='ignore').read()
gone = []; size = 0
cands = [os.path.join('assets/u2/demos', f) for f in os.listdir(os.path.join(S, 'assets/u2/demos'))] if os.path.isdir(os.path.join(S, 'assets/u2/demos')) else []
cands += ['assets/og-update.jpg', 'assets/og-kz.jpg']
for p in cands:
    full = os.path.join(S, p)
    if os.path.exists(full) and os.path.basename(p) not in refs:
        size += os.path.getsize(full); os.remove(full); gone.append(p)
print(f'left out {len(gone)} unused files ({size/1048576:.2f} MB)')
PY
# build exactly what Whop uploads and check its size
(cd "$OUT" && npm install --silent >/dev/null 2>&1 && npx vite build >/dev/null 2>&1)
B=$(wc -c < "$OUT/dist/whop-build.zip"); echo "Whop upload size: $(python3 -c "print(round($B/1048576,2))") MB (limit 50)"
[ "$B" -lt 52428800 ] || echo "  WARNING: OVER WHOP'S LIMIT"
rm -rf "$OUT/node_modules" "$OUT/dist"
cd "$REPO/ship-tmp" && rm -f "$REPO"/ziman-sites-v*.zip && zip -qr9 "$REPO/ziman-sites-v$N.zip" "ziman-sites-v$N"
echo "ziman-sites-v$N.zip: $(( $(wc -c < "$REPO/ziman-sites-v$N.zip") / 1048576 )) MB"
