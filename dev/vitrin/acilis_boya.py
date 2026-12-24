from PIL import Image,ImageDraw,ImageFilter,ImageEnhance,ImageChops
import numpy as np,cv2
W='/home/claude/w/rig/kart_';T='/home/claude/arin-hero-smash-n-rise-rpg/tex/'
def sky(im,top,hor,hy,tol=26):
    a=np.asarray(im.convert('RGB')).astype(np.float32);h,w=a.shape[:2];s=a[3,3]
    m=np.clip(1-np.abs(a-s).max(2)/tol,0,1);m[int(min(.52,hy*1.7)*h):]=0
    y=np.clip(np.arange(h)/(hy*h),0,1)[:,None,None]**1.3
    g=np.array(top,np.float32)*(1-y)+np.array(hor,np.float32)*y
    return Image.fromarray(np.clip(a*(1-m[...,None])+g*m[...,None],0,255).astype(np.uint8))
def tone(a,b,c,s):
    a=ImageEnhance.Brightness(a).enhance(b);a=ImageEnhance.Contrast(a).enhance(c);return ImageEnhance.Color(a).enhance(s)
def glow(im,xy,r,col,k):
    g=Image.new('RGB',(im.width//4,im.height//4));ImageDraw.Draw(g).ellipse([(xy[0]-r)/4,(xy[1]-r)/4,(xy[0]+r)/4,(xy[1]+r)/4],fill=tuple(int(c*k) for c in col));return ImageChops.screen(im,g.filter(ImageFilter.GaussianBlur(r/7)).resize(im.size))
SK=[((70,92,104),(236,162,112)),((38,30,66),(160,96,110)),((60,104,160),(176,206,232)),((26,54,60),(110,150,116)),((58,72,120),(176,170,196))]
for r in range(5):
    a=Image.open(W+f'q{r}.png').convert('RGB');a=sky(a,*SK[r],.32);a=glow(a,(780,250),420,SK[r][1],.42);a=tone(a,1.22 if r in(0,1,3) else 1.12,1.06,1.12)
    w,h=a.size;ch=int(w*310/780);y=int(h*.115);a=a.crop((0,y,w,y+ch)).resize((780,310),Image.LANCZOS);a.save(T+f'gorev{r}.jpg',quality=84,optimize=True)
a=Image.open(W+'ac.png').convert('RGB').resize((780,1688),Image.LANCZOS)
a=sky(a,(20,44,56),(240,156,98),.375);a=glow(a,(442,600),420,(255,180,100),.6)
# güneş ışınları
ry=Image.new('L',(390,844));d=ImageDraw.Draw(ry)
import math
for k in range(16):
    t=k/16*2*math.pi+.1;d.polygon([(221,316),(221+900*math.cos(t-.045),316+900*math.sin(t-.045)),(221+900*math.cos(t+.045),316+900*math.sin(t+.045))],fill=46)
ry=ry.filter(ImageFilter.GaussianBlur(3)).resize((780,1688));al=np.asarray(ry).astype(np.float32);al[760:]*=0;al*=np.clip(1-np.arange(1688)/900,0,1)[:,None]
a=Image.fromarray(np.clip(np.asarray(a).astype(np.float32)+al[...,None]*np.array([1,.72,.42],np.float32),0,255).astype(np.uint8))
a=tone(a,1.12,1.06,1.1)
A=np.asarray(a).astype(np.float32);y=np.arange(1688);v=np.ones(1688);v[1330:]=1-.72*np.clip((y[1330:]-1330)/300,0,1);v[:260]*=.72+.28*y[:260]/260
A*=v[:,None,None];a=Image.fromarray(A.astype(np.uint8))
h=Image.open(W+'arin0.webp').convert('RGBA');k=690/h.width;h=h.resize((690,int(h.height*k)),Image.LANCZOS);print(h.size)
hx,hy=(28,1475-h.height)
sh=Image.new('L',a.size);ImageDraw.Draw(sh).ellipse([hx+130,hy+h.height-130,hx+700,hy+h.height-6],fill=150);sh=sh.filter(ImageFilter.GaussianBlur(16));a=Image.composite(Image.new('RGB',a.size,(30,12,14)),a,sh.point(lambda q:int(q*.8)))
gl=Image.new('L',a.size);gl.paste(h.split()[3],(hx,hy));gl=gl.filter(ImageFilter.GaussianBlur(20)).point(lambda q:int(q*.55));a=ImageChops.screen(a,Image.composite(Image.new('RGB',a.size,(200,96,30)),Image.new('RGB',a.size),gl))
rgb=tone(h.convert('RGB'),.96,1.08,1.1);rgb.putalpha(h.split()[3]);a.paste(rgb,(hx,hy),rgb)
a.save(W+'acilis.png');a.save(T+'acilis.jpg',quality=80,optimize=True,progressive=True)
import os;print(os.path.getsize(T+'acilis.jpg'),[os.path.getsize(T+f'gorev{r}.jpg') for r in range(5)])
o=Image.new('RGB',(1580,1688));o.paste(a,(0,0))
for r in range(5):o.paste(Image.open(T+f'gorev{r}.jpg'),(790,r*320))
o.save('/tmp/t.jpg',quality=88)
