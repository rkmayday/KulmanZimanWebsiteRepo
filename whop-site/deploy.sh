#!/bin/bash
# One command to put this version live. Whop caps each upload at 50 MB, so the site goes up as two Whop sites:
#   media/  the big photo folders -> the media site (made automatically the first time, then only re-sent when it changed)
#   main/   everything else       -> zimansites.com (which fetches the media files from the media site)
cd "$(dirname "$0")"
TOP="$(pwd)"
APP=app_JdRDs81kkoj3CZ
SAVE="$HOME/.zimansites-media"          # remembers the media site's app id
LOG=/tmp/zs-deploy.log

stop() { echo; echo "STOPPED: $1"; echo "Nothing changed on zimansites.com. Send a screenshot of this to Claude."; exit 1; }

# upload + make live one Whop site: $1 = app id, $2 = name for messages
ship() {
  echo; echo "=== $2: installing ==="
  npm install --silent >/dev/null 2>&1 || npm install || stop "npm install failed for $2."
  for t in 1 2 3 4 5; do
    echo "=== $2: uploading ==="
    whop apps deploy --app "$1" 2>&1 | tee "$LOG"; CODE=${PIPESTATUS[0]}
    grep -qi 'exceeds the maximum' "$LOG" && stop "$2 is over Whop's 50 MB upload limit."
    [ "$CODE" -eq 0 ] && break
    grep -q 'not ready to serve' "$LOG" && break                     # uploaded fine, Whop just isn't ready to make it live yet
    [ "$t" -lt 5 ] && grep -q 'retryable: *true' "$LOG" || stop "the $2 upload failed (see above)."
    echo; echo "Upload dropped, trying again ($t/5)..."; sleep 10
  done
  ID=$(grep -o 'apbu_[A-Za-z0-9]*' "$LOG" | tail -1)
  # Whop's output doesn't always print the build id: the upload above worked, so the newest build is this one
  [ -z "$ID" ] && ID=$(whop apps builds list --app_id "$1" --format json --token-limit 400 2>/dev/null | grep -o 'apbu_[A-Za-z0-9]*' | head -1)
  [ -z "$ID" ] && stop "couldn't find the $2 build Whop just made."
  echo "Uploaded $ID. Making $2 live (Whop can take a few minutes, just leave this open)..."
  for i in $(seq 1 40); do
    OUT=$(whop apps builds promote "$ID" 2>&1); C=$?
    if [ $C -eq 0 ] || echo "$OUT" | grep -q '"is_production": *true'; then echo; echo "$2 is live on $ID"; return 0; fi
    printf "."; sleep 30
  done
  echo; echo "$OUT"; stop "$2 was not live after 20 minutes."
}

# 1. the media site
if [ -d media/site ]; then
  if [ ! -s "$SAVE" ]; then
    echo "First time only: making the media site on Whop..."
    BIZ=$(whop apps get "$APP" --format json 2>/dev/null | grep -oE 'biz_[A-Za-z0-9]{6,}' | head -1)
    MID=$(whop apps create --name "Ziman Sites Media" --app_type website ${BIZ:+--account_id $BIZ} --format json 2>&1 | tee /tmp/zs-media.log | grep -oE 'app_[A-Za-z0-9]{10,}' | head -1)
    [ -z "$MID" ] && { cat /tmp/zs-media.log; stop "couldn't make the media site."; }
    echo "$MID" > "$SAVE"
    whop domains create ${BIZ:+--account_id $BIZ} --domain zimansites-media.whop.site --website "{\"app_id\":\"$MID\"}" 2>&1 | tail -4
  fi
  MID=$(cat "$SAVE")
  HOST=$(whop apps get "$MID" --format json 2>/dev/null | grep -o '[a-z0-9-]*\.whop\.site' | head -1)
  if [ -z "$HOST" ]; then
    whop domains create ${BIZ:+--account_id $BIZ} --domain "zimansites-media-$RANDOM.whop.site" --website "{\"app_id\":\"$MID\"}" 2>&1 | tail -4
    HOST=$(whop apps get "$MID" --format json 2>/dev/null | grep -o '[a-z0-9-]*\.whop\.site' | head -1)
  fi
  [ -z "$HOST" ] && stop "the media site has no address."
  SUM=$(cd media/site && find . -type f -print0 | LC_ALL=C sort -z | xargs -0 cat | shasum | cut -c1-40)
  if [ "$SUM" != "$(cat "$SAVE.sum" 2>/dev/null)" ]; then
    (cd media && ship "$MID" "media site") || exit 1
    echo "$SUM" > "$SAVE.sum"
  else
    echo "Media site unchanged, skipping its upload."
  fi
  # check the media site really serves a file before zimansites.com starts relying on it
  F=$(cd media/site && find . -type f | head -1 | sed 's#^\./##')
  for i in $(seq 1 20); do curl -sfI "https://$HOST/$F" >/dev/null && break; [ $i -eq 20 ] && stop "the media site isn't answering at https://$HOST"; sleep 15; done
  sed -i.bak "s#^const MEDIA_ORIGIN = .*#const MEDIA_ORIGIN = 'https://$HOST'; // set by deploy.sh#" main/server/index.js && rm -f main/server/index.js.bak
fi

# 2. zimansites.com
(cd main && ship "$APP" "zimansites.com") || exit 1
echo; echo "LIVE: zimansites.com is updated."
