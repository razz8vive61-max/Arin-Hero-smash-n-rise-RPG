#!/usr/bin/env python3
"""Okları sıfırdan üretir: models/z/ok_0..7.glb (7 = S). İnce gövde, baklava uç, üç tüy, sargı; renk + metal + düz kabartma dokusu."""
import struct,json,io,numpy as np
from PIL import Image,ImageDraw
#        gövde         uç            tüy           tüy ucu       sargı         uç metal/pürüz sargı metal
C=[('#8a6038','#8d8a86','#e9dcc0','#8a6a48','#5a3820',.0,.75,.0),('#7a4a28','#d9804a','#c8763a','#5c2a14','#b8683a',1,.35,1),('#6e4426','#e0a94c','#b8302a','#5e1210','#d8a040',1,.3,1),
   ('#4a3c38','#c9d2dc','#7f95ac','#2e3c4c','#aab4c0',1,.28,1),('#241a30','#4a3070','#8a44d8','#2c1050','#9a5ae0',.1,.1,.4),('#20408f','#f0b83c','#2f5ed8','#f0c050','#f0b83c',1,.22,1),
   ('#f2ead8','#f6d67a','#ffffff','#f0cf70','#f2c860',1,.2,1),('#2c3a24','#58e07a','#2fbf5c','#0d5a2c','#e0b040',.2,.15,1)]
h=lambda s:tuple(int(s[i:i+2],16) for i in(1,3,5))
def tex(c):
    rng=np.random.default_rng(3);S=256;a=np.zeros((S,S,3));m=np.zeros((S,S,3));m[...,1]=160
    def cell(x,y,col,var,me,ro,stripe=0):
        n=rng.normal(0,var,(128,128,1));g=np.array(h(col),float)+n
        if stripe==1:g+=np.repeat(rng.normal(0,9,(1,128,1)),128,0)
        a[y:y+128,x:x+128]=g;m[y:y+128,x:x+128,1]=ro*255;m[y:y+128,x:x+128,2]=me*255
    cell(0,0,c[0],3,0,.6,1);cell(128,0,c[1],4,c[5],c[6]);cell(128,128,c[4],4,c[7],.32)
    # tüy: koyu uç, ince kıl çizgileri
    u=np.linspace(0,1,128);v=u[:,None];f=np.clip((v*1.15-.55)*2.2,0,1)[...,None];k=np.array(h(c[2]),float)*(1-f)+np.array(h(c[3]),float)*f
    k=np.broadcast_to(k,(128,128,3)).copy();yy,xx=np.mgrid[0:128,0:128];k*=(1+.13*np.sin((xx+yy*.9)*.62))[...,None];a[128:,:128]=k;m[128:,:128,1]=200
    o=[]
    for x in(a,m,np.full((S,S,3),(128,128,255.))):
        b=io.BytesIO();Image.fromarray(np.clip(x,0,255).astype('u1')).save(b,'JPEG',quality=88);o.append(b.getvalue())
    return o
P=[];N=[];U=[];I=[]
def ring(prof,n,cell,rx=1,rz=1,flat=False):
    """prof: (y,r) listesi"""
    ux,uy=cell
    for (y0,r0),(y1,r1) in zip(prof,prof[1:]):
        for k in range(n):
            b=len(P);A=[k/n*2*np.pi,(k+1)/n*2*np.pi];sl=(r0-r1)/max(1e-6,abs(y1-y0))
            for y,r in((y0,r0),(y1,r1)):
                for q in A:
                    e=sum(A)/2 if flat else q;nn=np.array([np.cos(e)/rx,sl/max(rx,rz)*.5 if flat else sl,np.sin(e)/rz]);nn/=np.linalg.norm(nn)
                    P.append([np.cos(q)*r*rx,y,np.sin(q)*r*rz]);N.append(nn);U.append([ux+.03+.44*(q/6.2832),uy+.03+.44*min(1,max(0,(y+.5)))])
            I.extend([[b,b+2,b+1],[b+1,b+2,b+3]])
def build(t):
    P.clear();N.clear();U.clear();I.clear();g=t>=5
    ring([(-.485,.0135),(.37,.0125)],10,(0,0));ring([(-.5,0),(-.497,.016),(-.48,.0165),(-.472,.0135)],10,(.5,.5))
    for y in((-.475,-.465),(-.29,-.262)):ring([(y[0],.0125),(y[0]+.003,.0185),(y[1]-.003,.0185),(y[1],.0125)],10,(.5,.5))
    ring([(.335,.0125),(.342,.021),(.365,.0215),(.385,.0165)],10,(.5,.5))
    if g:ring([(.02,.0125),(.026,.018),(.044,.018),(.05,.0125)],10,(.5,.5))
    # uç: geniş yassı baklava kesit
    W={0:.034,1:.034,2:.037,3:.036,4:.04,5:.042,6:.044,7:.044}[t]
    ring([(.372,.012/W*.9),(.392,1.0),(.43,.8),(.5,0.0)],4,(.5,0),W,.013,True)
    if t in(4,6,7):ring([(.36,.5),(.385,1.25),(.392,.3)],4,(.5,0),W,.010,True)
    # üç tüy
    for k in range(3):
        q=k/3*2*np.pi+np.pi/2;d=np.array([np.cos(q),0,np.sin(q)]);s=np.array([-np.sin(q),0,np.cos(q)]);H=.05 if t<5 else .056
        pr=[(-.462,.012),(-.478,H*.92),(-.44,H),(-.36,H*.8),(-.30,.018),(-.288,.012)]
        for sg in(1,-1):
            b=len(P)
            for y,r in pr:
                for rr in(.011,r):
                    P.append((d*rr+s*sg*.0016+np.array([0,y,0])).tolist());N.append((s*sg*.85+d*.5).tolist());U.append([.02+.46*min(1,max(0,(y+.48)/.2)),.52+.46*(rr-.011)/H])
            for i in range(len(pr)-1):
                a=b+i*2;I.extend([[a,a+1,a+2],[a+1,a+3,a+2]] if sg>0 else [[a,a+2,a+1],[a+1,a+2,a+3]])
    return np.array(P),np.array(N),np.array(U),np.array(I)
for t in range(8):
    p,n,u,i=build(t);im=tex(C[t]);buf=b'';bv=[]
    def add(x):
        global buf
        buf+=b'\0'*(-len(buf)%4);bv.append({'buffer':0,'byteOffset':len(buf),'byteLength':len(x)});buf+=x;return len(bv)-1
    ac=[{'bufferView':add(p.astype('<f4').tobytes()),'componentType':5126,'count':len(p),'type':'VEC3','min':p.min(0).tolist(),'max':p.max(0).tolist()},{'bufferView':add(n.astype('<f4').tobytes()),'componentType':5126,'count':len(n),'type':'VEC3'},
        {'bufferView':add(u.astype('<f4').tobytes()),'componentType':5126,'count':len(u),'type':'VEC2'},{'bufferView':add(i.astype('<u2').tobytes()),'componentType':5123,'count':int(i.size),'type':'SCALAR'}]
    im=[{'bufferView':add(x),'mimeType':'image/jpeg'} for x in im];buf+=b'\0'*(-len(buf)%4)
    j={'asset':{'version':'2.0'},'scene':0,'scenes':[{'nodes':[0]}],'nodes':[{'mesh':0,'name':'ok%d'%t}],'meshes':[{'primitives':[{'attributes':{'POSITION':0,'NORMAL':1,'TEXCOORD_0':2},'indices':3,'material':0}]}],
       'materials':[{'doubleSided':True,'pbrMetallicRoughness':{'baseColorTexture':{'index':0},'metallicRoughnessTexture':{'index':1}},'normalTexture':{'index':2}}],'textures':[{'source':k} for k in range(3)],'images':im,'accessors':ac,'bufferViews':bv,'buffers':[{'byteLength':len(buf)}]}
    s=json.dumps(j,separators=(',',':')).encode();s+=b' '*(-len(s)%4);open('models/z/ok_%d.glb'%t,'wb').write(struct.pack('<III',0x46546C67,2,28+len(s)+len(buf))+struct.pack('<II',len(s),0x4E4F534A)+s+struct.pack('<II',len(buf),0x004E4942)+buf)
    print(t,len(i),len(buf))
