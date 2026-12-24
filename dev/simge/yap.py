"""Uygulama simgesi: kaynak.jpg -> Android simge boylari. simgeler() paketteki yol sonu -> PNG baytlari verir."""
import io,os
from PIL import Image,ImageDraw,ImageFilter
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'kaynak.jpg')
def png(i):b=io.BytesIO();i.save(b,'PNG');return b.getvalue()
def simgeler():
    im=Image.open(K).convert('RGB');S=im.width;L=Image.LANCZOS;o={}
    # uyarlanir simge: gorunen orta 72/108; resim biraz tasar, disi yansitilmis bulanik kenar
    w=int(S/0.70);p=(w-S)//2;bg=Image.new('RGB',(w,w));fx=im.transpose(Image.FLIP_LEFT_RIGHT);fy=im.transpose(Image.FLIP_TOP_BOTTOM);fb=fx.transpose(Image.FLIP_TOP_BOTTOM)
    for a in(-1,0,1):
        for b in(-1,0,1):bg.paste(im if not a and not b else fx if a and not b else fy if b and not a else fb,(p+a*S,p+b*S))
    bg=bg.filter(ImageFilter.GaussianBlur(26));m=Image.new('L',(S,S),0);ImageDraw.Draw(m).rectangle((14,14,S-15,S-15),fill=255);bg.paste(im,(p,p),m.filter(ImageFilter.GaussianBlur(8)))
    def cut(s,round_):
        m=Image.new('L',(s*4,s*4),0);d=ImageDraw.Draw(m);b=(4,4,s*4-5,s*4-5);d.ellipse(b,fill=255) if round_ else d.rounded_rectangle(b,s*.8,fill=255);i=im.resize((s,s),L).convert('RGBA');i.putalpha(m.resize((s,s),L));return i
    for d,s in(('mdpi',48),('hdpi',72),('xhdpi',96),('xxhdpi',144),('xxxhdpi',192)):
        q=f'res/mipmap-{d}-v4/ic_launcher';o[q+'.png']=png(cut(s,0));o[q+'_round.png']=png(cut(s,1));o[q+'_foreground.png']=png(bg.resize((s*9//4,)*2,L).convert('RGBA'))
    for n in(192,512):o[f'assets/public/icon-{n}.png']=png(im.resize((n,n),L))
    o['assets/public/icon-maskable-512.png']=png(bg.resize((640,640),L).crop((64,64,576,576)));return o
def acilis(eski):   # telefonun acilis ekrani (splash.png): siyah zemin, ortada yeni simge
    w,h=Image.open(io.BytesIO(eski)).size;s=int(min(w,h)*.36);m=Image.new('L',(s*4,s*4),0);ImageDraw.Draw(m).rounded_rectangle((0,0,s*4-1,s*4-1),s*.88,fill=255)
    o=Image.new('RGB',(w,h));o.paste(Image.open(K).convert('RGB').resize((s,s),Image.LANCZOS),((w-s)//2,(h-s)//2),m.resize((s,s),Image.LANCZOS));return png(o)
if __name__=='__main__':
    for k,v in simgeler().items():print(k,len(v))
