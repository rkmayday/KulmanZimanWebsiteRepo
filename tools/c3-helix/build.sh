#!/bin/sh
# Bundles src/helix.js (three.js + postprocessing + N8AO, all MIT/BSD) into one minified IIFE (window.ZSHelix) for the
# concept 3 page: assets/c3/helix/helix.js. First time: (cd build && npm i). Then: sh tools/c3-helix/build.sh
set -e
cd "$(dirname "$0")"
OUT=${OUT:-../../assets/c3/helix/helix.js}
NM=${NM:-./build/node_modules}
NODE_PATH=$NM $NM/.bin/esbuild src/helix.js --bundle --minify --format=iife --target=es2019 \
  --legal-comments=none --log-level=warning --outfile="$OUT" \
  --alias:three=$NM/three --alias:postprocessing=$NM/postprocessing --alias:n8ao=$NM/n8ao
ls -l "$OUT"; gzip -9c "$OUT" | wc -c
