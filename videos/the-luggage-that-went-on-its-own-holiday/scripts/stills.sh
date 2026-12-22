#!/bin/bash
# stills.sh "<frames>" [debug] -> work/stills.jpg, a contact strip of the given frames (one bundle, one browser)
F="$1"; DBG=${2:-false}; N=${NAME:-stills}; cd "$(dirname "$0")/.."; mkdir -p work/st_$N; rm -f work/st_$N/*
[ -d work/bundle_$N ] && rm -rf work/bundle_$N; npx remotion bundle src/index.ts --out-dir=work/bundle_$N --log=error >/dev/null
echo $F | tr ' ' '\n' | xargs -P4 -I{} npx remotion still work/bundle_$N Main work/st_$N/{}.jpeg --frame={} --scale=0.5 --image-format=jpeg --props="{\"debug\":$DBG,\"audio\":false}" --log=error
python3 - $F <<'P'
import sys, os
N=os.environ.get("NAME","stills")
from PIL import Image, ImageDraw
fs=sys.argv[1:]; n=len(fs); c=min(n,5); r=-(-n//c); w,h=360,640
s=Image.new("RGB",(c*w,r*h))
for i,f in enumerate(fs):
    im=Image.open(f"work/st_{N}/{f}.jpeg").resize((w,h)); ImageDraw.Draw(im).text((8,6),f,fill="red"); s.paste(im,((i%c)*w,(i//c)*h))
s.save(f"work/{N}.jpg",quality=88)
P
