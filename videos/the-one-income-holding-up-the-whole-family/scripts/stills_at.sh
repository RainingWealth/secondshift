#!/usr/bin/env bash
# Usage: scripts/stills_at.sh [frames...]  -> half-scale stills in work/stills/; DEBUG=true adds the safe-zone overlay
set -e
cd "$(dirname "$0")/.."
npx remotion bundle src/index.ts --out-dir work/bundle --log=error >/dev/null
rm -rf work/stills; mkdir -p work/stills
for f in "$@"; do npx remotion still work/bundle Main "work/stills/$(printf %05d "$f").png" --frame="$f" --scale=0.5 --props="{\"debug\":${DEBUG:-false},\"audio\":false}" --log=error; done
ffmpeg -v error -y -pattern_type glob -i 'work/stills/*.png' -vf 'scale=360:640,tile=5x4:padding=6' -frames:v 1 work/sheet.png
