#!/bin/bash
# Builds the idle sample into /idle. Needs: npm i three@0.180 esbuild @fontsource-variable/rubik (in $NM, default /tmp/idle)
set -e; D=$(cd "$(dirname "$0")" && pwd); O=$D/../../idle; NM=${NM:-/tmp/idle}; mkdir -p "$O"
NODE_PATH=$NM/node_modules $NM/node_modules/.bin/esbuild "$D/main.js" --bundle --minify --target=es2020,safari15 --outfile="$O/app.js" --log-level=warning --legal-comments=none
cp "$NM/node_modules/@fontsource-variable/rubik/files/rubik-latin-wght-normal.woff2" "$O/rubik.woff2"; cp "$D/style.css" "$O/style.css"
V=$(cat "$O/app.js" "$O/style.css" | md5sum | cut -c1-8); sed "s/__V__/$V/g" "$D/index.src.html" > "$O/index.html"
echo "{\"v\":\"$V\"}" > "$O/version.json"
echo '{"name":"Transport Boss: The Yard","short_name":"The Yard","start_url":"./","scope":"./","display":"standalone","background_color":"#0d1b38","theme_color":"#0d1b38","icons":[{"src":"icon.png","sizes":"512x512","type":"image/png"}]}' > "$O/app.webmanifest"
ls -la "$O" | awk '{print $5,$9}'
