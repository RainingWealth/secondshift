from PIL import Image,ImageDraw,ImageFont
import numpy as np
FD='/usr/share/fonts/opentype/noto/'
DISC="图片仅供参考，实际商品或因供货情况有所调整，如缺货将以同等价值商品替换。 Images for illustration only; items subject to availability and will be replaced with items of equal value if unavailable."
def font(sz,bold=False):
    return ImageFont.truetype(FD+('NotoSansCJK-Bold.ttc' if bold else 'NotoSansCJK-Regular.ttc'),sz)
def split2(items,f,d):
    sep='｜'; best=None
    for k in range(1,len(items)):
        a=sep.join(items[:k]); b=sep.join(items[k:])
        w=max(d.textlength(a,font=f),d.textlength(b,font=f))
        if best is None or w<best[0]: best=(w,a,b)
    return best
def caption(img,items,box=(439,1812,2557,1952)):
    x0,y0,x1,y1=box
    W,H=img.size
    ov=Image.new('RGBA',img.size,(0,0,0,0)); od=ImageDraw.Draw(ov)
    pad=14
    od.rounded_rectangle((x0-pad,y0-pad,x1+pad,y1+pad),radius=44,fill=(92,10,14,250))
    od.rounded_rectangle((x0,y0,x1,y1),radius=36,fill=(104,14,18,255),outline=(222,170,80,255),width=2)
    img=Image.alpha_composite(img.convert('RGBA'),ov)
    d=ImageDraw.Draw(img)
    inner=x1-x0-70
    for sz in range(50,30,-2):
        f=font(sz); 
        one='｜'.join(items)
        if d.textlength(one,font=f)<=inner: lines=[one];break
        w,a,b=split2(items,f,d)
        if w<=inner: lines=[a,b];break
    lh=int(sz*1.3); y=(y0+y1)//2-lh*len(lines)//2
    for ln in lines:
        tw=d.textlength(ln,font=f); d.text(((x0+x1)/2-tw/2,y),ln,font=f,fill=(255,243,214,255)); y+=lh
    return img
def disclaimer(img):
    d=ImageDraw.Draw(img); f=font(22)
    t=DISC
    while d.textlength(t,font=f)>2700 and f.size>14: f=font(f.size-1)
    tw=d.textlength(t,font=f); H=img.size[1]
    d.rectangle((0,H-34,img.size[0],H),fill=(60,6,8,235))
    d.text((img.size[0]/2-tw/2,H-30),t,font=f,fill=(250,225,180,255))
    return img
def run(src,dst,items):
    im=Image.open(src).convert('RGBA')
    if items: im=caption(im,items)
    im=disclaimer(im)
    im.convert('RGB').save(dst)
