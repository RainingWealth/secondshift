import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
S=2000
SERIF="/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc"
SANS="/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc"
def wrap(d,text_items,font,maxw,sep="｜"):
    lines=[];cur=""
    for it in text_items:
        t=it if not cur else cur+sep+it
        if d.textlength(t,font=font)<=maxw: cur=t
        else:
            if cur: lines.append(cur)
            cur=it
    if cur: lines.append(cur)
    return lines
def compose(bg,cut,title,items,out):
    b=Image.open(bg).convert("RGB"); w,h=b.size
    side=min(w,h); l=(w-side)//2; t=(h-side)//2
    b=b.crop((l,t,l+side,t+side)).resize((S,S),Image.LANCZOS)
    band_h=int(S*0.20); top=S-band_h
    c=Image.open(cut).convert("RGBA"); c=c.crop(c.getchannel("A").point(lambda v:255 if v>30 else 0).getbbox())
    maxh=int((top-60)*0.96); maxw=int(S*0.82)
    sc=min(maxh/c.height,maxw/c.width); c=c.resize((int(c.width*sc),int(c.height*sc)),Image.LANCZOS)
    x=(S-c.width)//2; y=top-c.height-10
    sh=Image.new("RGBA",(S,S),(0,0,0,0)); d=ImageDraw.Draw(sh)
    d.ellipse((x+c.width*0.08,top-45,x+c.width*0.92,top+5),fill=(0,0,0,110))
    sh=sh.filter(ImageFilter.GaussianBlur(18))
    b=Image.alpha_composite(b.convert("RGBA"),sh); b.alpha_composite(c,(x,y))
    band=Image.new("RGBA",(S,band_h))
    px=band.load()
    for yy in range(band_h):
        k=yy/band_h; col=(int(122-48*k),int(10-5*k),int(10-5*k),224)
        for xx in range(S): px[xx,yy]=col
    b.alpha_composite(band,(0,top))
    d=ImageDraw.Draw(b); d.rectangle((0,top,S,top+5),fill=(212,175,55,255))
    d.rectangle((0,top+5,S,top+8),fill=(212,175,55,90))
    tf=ImageFont.truetype(SERIF,92,index=0)
    for size in (50,46,42,38):
        f=ImageFont.truetype(SANS,size,index=0)
        lines=wrap(d,items,f,int(S*0.90))
        if len(lines)==2:
            best=None
            for i in range(1,len(items)):
                a="｜".join(items[:i]);b2="｜".join(items[i:])
                m=max(d.textlength(a,font=f),d.textlength(b2,font=f))
                if m<=S*0.90 and (best is None or m<best[0]): best=(m,[a,b2])
            if best: lines=best[1]
        if len(lines)<=2: break
    tw=d.textlength(title,font=tf)
    d.text(((S-tw)/2,top+30),title,font=tf,fill=(235,200,90,255))
    ly=top+30+92+34
    for ln in lines:
        lw=d.textlength(ln,font=f); d.text(((S-lw)/2,ly),ln,font=f,fill=(255,244,220,255)); ly+=int(size*1.3)
    b.convert("RGB").save(out,quality=95)
    return len(lines),size
if __name__=="__main__":
    import json
    bg,cut,title,items,out=sys.argv[1:6]
    print(compose(bg,cut,title,json.loads(items),out))
