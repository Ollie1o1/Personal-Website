#!/bin/sh
# Copy Options Desk's self-contained interactive web demo into public/options-desk/.
# Export it first:  cd ../options && .venv/Scripts/python.exe scripts/export_web_demo.py
set -e
SRC="${1:-$(dirname "$0")/../../options/exports/web_demo}"
DEST="$(dirname "$0")/../public/options-desk"
[ -f "$SRC/decide.html" ] || { echo "no build at $SRC — run scripts/export_web_demo.py in options"; exit 1; }
[ -f "$SRC/build-info.json" ] || { echo "no build-info.json at $SRC — rebuild web demo before syncing"; exit 1; }
rm -rf "$DEST" && mkdir -p "$DEST/data" "$DEST/vendor"
cp "$SRC/index.html" "$SRC/decide.html" "$SRC/desk.html" "$SRC/crypto.html" "$SRC/guide.html" "$SRC/demo-engine.js" "$SRC/build-info.json" "$DEST/"
cp "$SRC/data/"*.json "$DEST/data/"
if [ -d "$SRC/vendor" ]; then
  cp "$SRC/vendor/"*.js "$DEST/vendor/"
  chmod 644 "$DEST/vendor/"*.js
fi
chmod 644 "$DEST/"*.html "$DEST/"*.js "$DEST/"*.json "$DEST/data/"*.json
echo "synced Options Desk -> public/options-desk ($(du -sh "$DEST" | cut -f1))"
