#!/bin/bash
# One command to put this version live: installs, uploads, then keeps making the build live until Whop accepts it.
# It STOPS (and says so) on any failure: it never makes an older build live.
cd "$(dirname "$0")"
APP=app_JdRDs81kkoj3CZ
LOG=/tmp/zs-deploy.log
stop() { echo; echo "STOPPED: $1"; echo "Nothing changed on zimansites.com. Send a screenshot of this to Claude."; exit 1; }
echo "Installing..."; npm install --silent >/dev/null 2>&1 || npm install || stop "npm install failed."
for t in 1 2 3 4 5; do
  whop apps deploy --app "$APP" 2>&1 | tee "$LOG"; CODE=${PIPESTATUS[0]}
  grep -qi 'exceeds the maximum' "$LOG" && stop "this version is over Whop's 50 MB upload limit."
  [ "$CODE" -eq 0 ] && break
  grep -q 'not ready to serve' "$LOG" && break                     # uploaded fine, Whop just isn't ready to make it live yet
  grep -q 'code: DEPLOY_FAILED' "$LOG" && stop "Whop refused this build (see the message above)."
  [ "$t" -lt 5 ] && grep -q 'retryable: *true' "$LOG" || stop "the upload failed (see above)."
  echo; echo "Upload dropped, trying again ($t/5)..."; sleep 10
done
ID=$(grep -o 'apbu_[A-Za-z0-9]*' "$LOG" | tail -1)
# Whop's output doesn't always print the build id: the upload above worked, so the newest build is this one
[ -z "$ID" ] && ID=$(whop apps builds list --app_id "$APP" --format json --token-limit 400 2>/dev/null | grep -o 'apbu_[A-Za-z0-9]*' | head -1)
[ -z "$ID" ] && stop "couldn't find the build Whop just made."
echo "Uploaded $ID. Making it live (Whop can take a few minutes, just leave this open)..."
for i in $(seq 1 40); do
  OUT=$(whop apps builds promote "$ID" 2>&1); C=$?
  if [ $C -eq 0 ] || echo "$OUT" | grep -q '"is_production": *true'; then echo; echo "LIVE: zimansites.com is now on $ID"; exit 0; fi
  printf "."; sleep 30
done
echo; echo "$OUT"; stop "not live after 20 minutes."
