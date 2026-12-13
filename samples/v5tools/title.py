import cv2,numpy as np,sys
from PIL import Image,ImageDraw,ImageFont,ImageFilter
def retitle(src,dst,new,box=(780,0,2230,470)):
    im=cv2.imread(src); x0,y0,x1,y1=box
    roi=im[y0:y1,x0:x1].copy()
    # background estimate: text mask via local contrast, fill with smoothed non-text bg
    g=cv2.cvtColor(roi,cv2.COLOR_BGR2HSV)
    med=cv2.medianBlur(roi,141)
    d=np.abs(roi.astype(int)-med.astype(int)).max(2)
    hsv=g; V=hsv[...,2]
    m=((d>38)).astype(np.uint8)*255
    ys,xs=np.mgrid[0:m.shape[0],0:m.shape[1]]
    core=(xs>100)&(xs<m.shape[1]-100)&(ys>60)&(ys<m.shape[0]-40)&(ys<345)
    m[~core]=0
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))
    m=cv2.dilate(m,np.ones((7,7),np.uint8),iterations=3)
    w=(m==0).astype(np.float32)
    num=cv2.GaussianBlur(roi.astype(np.float32)*w[...,None],(0,0),28)
    den=cv2.GaussianBlur(w,(0,0),28)[...,None]+1e-4
    bg=(num/den)
    soft=cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),3)[...,None]
    noise=np.random.default_rng(1).normal(0,3,roi.shape)
    out=roi*(1-soft)+(bg+noise)*soft
    im[y0:y1,x0:x1]=np.clip(out,0,255).astype(np.uint8)

    # draw new title
    pil=Image.fromarray(cv2.cvtColor(im,cv2.COLOR_BGR2RGB)).convert('RGBA')
    f=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSerifCJK-Black.ttc',250) if False else ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc',250,index=2)
    W=pil.size[0]; cx=1500; cy=215
    txt=new; sp=14
    bb=[f.getbbox(c) for c in txt]; tw=sum(b[2]-b[0] for b in bb)+sp*(len(txt)-1)
    # layers
    def layer(): return Image.new('RGBA',pil.size,(0,0,0,0))
    mask=Image.new('L',pil.size,0); md=ImageDraw.Draw(mask)
    x=cx-tw//2
    for c,b in zip(txt,bb):
        md.text((x-b[0],cy-125),c,font=f,fill=255); x+=b[2]-b[0]+sp
    outline=mask.filter(ImageFilter.MaxFilter(25)); 
    shadow=outline.filter(ImageFilter.GaussianBlur(10))
    L=layer(); L.paste((70,0,0,200),(8,12),shadow); pil=Image.alpha_composite(pil,L)
    L=layer(); L.paste((150,10,20,255),(0,0),outline); pil=Image.alpha_composite(pil,L)
    # gold gradient fill
    ys=np.linspace(0,1,pil.size[1])[:,None]
    top=np.array([255,248,200]);bot=np.array([240,170,40])
    grad=(top*(1-ys[...,None])+bot*ys[...,None]); grad=np.broadcast_to(grad,(pil.size[1],pil.size[0],3))
    # gradient confined to title band
    band=np.clip((np.arange(pil.size[1])-(cy-125))/260,0,1)[:,None,None]
    grad=(top*(1-band)+bot*band).astype(np.uint8)
    grad=np.broadcast_to(grad,(pil.size[1],pil.size[0],3))
    G=Image.fromarray(np.dstack([grad,np.full(pil.size[::-1],255,np.uint8)]),'RGBA')
    L=layer(); L.paste(G,(0,0),mask); pil=Image.alpha_composite(pil,L)
    pil.convert('RGB').save(dst)
if __name__=='__main__': retitle(*sys.argv[1:4])
