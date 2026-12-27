#!/bin/bash
# Builds the live yard for The Job into job/yard3d.js. Needs the same packages as src/idle/build.sh (in $NM, default /tmp/idle)
set -e; D=$(cd "$(dirname "$0")" && pwd); NM=${NM:-/tmp/idle}
NODE_PATH=$NM/node_modules $NM/node_modules/.bin/esbuild "$D/index.js" --bundle --minify --format=iife --target=es2020,safari15 --outfile="$D/../../job/yard3d.js" --log-level=warning --legal-comments=none
cp "$NM/node_modules/@fontsource-variable/rubik/files/rubik-latin-wght-normal.woff2" "$D/../../job/rubik.woff2"
ls -la "$D/../../job/yard3d.js" | awk '{print $5}'
