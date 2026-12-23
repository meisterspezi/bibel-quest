#!/bin/sh
# Versionsnummer an allen vier Stellen setzen (daten.js, sw.js, index.html, bedienung.js):  sh job/version.sh 10.147
# Stehen dort verschiedene Nummern, hält sich die App für gemischt und lädt neu (10.146) – darum nie einzeln ändern.
set -e
echo "$1" | grep -Eq '^[0-9]+\.[0-9]+$' || { echo "Aufruf: sh job/version.sh 10.147"; exit 1; }
sed -i "1s/APP_VERSION = \"[^\"]*\"/APP_VERSION = \"$1\"/" daten.js
sed -i "s/\"bibel-quest-v[0-9-]*\"/\"bibel-quest-v$(echo "$1" | tr . -)\"/" sw.js
sed -i "2s/data-v=\"[^\"]*\"/data-v=\"$1\"/" index.html
sed -i "s/^window.BQ_STAND = \"[^\"]*\"/window.BQ_STAND = \"$1\"/" bedienung.js
grep -Hno "APP_VERSION = \"$1\"" daten.js; grep -Hno "bibel-quest-v$(echo "$1" | tr . -)" sw.js; grep -Hno "data-v=\"$1\"" index.html; grep -Hno "BQ_STAND = \"$1\"" bedienung.js
