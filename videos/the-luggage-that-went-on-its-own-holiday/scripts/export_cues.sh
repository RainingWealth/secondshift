#!/bin/bash
# cues.ts (single source of cue timing) -> work/cues.json for the Python audio scripts
cd "$(dirname "$0")/.."; npx esbuild src/config/cues.ts --bundle --format=esm --outfile=work/cues.mjs --log-level=error
node -e "import('$PWD/work/cues.mjs').then(m=>require('fs').writeFileSync('work/cues.json',JSON.stringify(m,null,1)))"
