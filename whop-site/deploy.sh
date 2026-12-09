#!/bin/bash
# One command to put this version live: installs, uploads, then keeps making the build live until Whop accepts it.
cd "$(dirname "$0")"
echo "Installing..."; npm install --silent >/dev/null 2>&1 || npm install || exit 1
# Upload, retrying by itself when the connection drops (Whop marks those "retryable: true")
for t in 1 2 3 4 5; do
  whop apps deploy --app app_JdRDs81kkoj3CZ 2>&1 | tee /tmp/zs-deploy.log
  grep -q 'retryable: *true' /tmp/zs-deploy.log && ! grep -q 'not ready to serve' /tmp/zs-deploy.log || break
  echo; echo "Upload dropped, trying again ($t/5)..."; sleep 10
done
ID=$(grep -o 'apbu_[A-Za-z0-9]*' /tmp/zs-deploy.log | tail -1)
# Whop's deploy output doesn't always print the build id: take the newest build from Whop's list
[ -z "$ID" ] && ID=$(whop apps builds list --app_id app_JdRDs81kkoj3CZ --format json --token-limit 400 2>/dev/null | grep -o 'apbu_[A-Za-z0-9]*' | head -1)
[ -z "$ID" ] && { echo "Could not find the uploaded build (see above)."; exit 1; }
echo "Uploaded $ID. Making it live (Whop can take a few minutes, just leave this open)..."
for i in $(seq 1 40); do
  OUT=$(whop apps builds promote "$ID" 2>&1); CODE=$?
  if [ $CODE -eq 0 ] || echo "$OUT" | grep -q '"is_production": *true'; then echo; echo "LIVE: zimansites.com is now on $ID"; exit 0; fi
  printf "."; sleep 30
done
echo; echo "Not live after 20 minutes. Last answer from Whop:"; echo "$OUT"; exit 1
