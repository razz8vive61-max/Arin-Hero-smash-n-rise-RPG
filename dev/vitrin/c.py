import sys;sys.path.insert(0,'vit')
from b import *
C=np.full(len(f),5) # 0 beyaz 1 ten 2 kahve 3 gri 4 altin/sopa
C[(V<.62)&(S>.45)]=2;C[(S<.2)]=3;C[(S>=.2)&(S<.42)&(V>.8)]=0;C[(S>=.42)&(S<.62)&(V>.8)]=1;C[C==5]=4
print(np.bincount(C))
def draw(tri,cols,yaw,sc=900,W=700,cx=0):
    c,s=np.cos(yaw),np.sin(yaw);q=tri.copy();q[...,0]=tri[...,0]*c+tri[...,2]*s;q[...,2]=-tri[...,0]*s+tri[...,2]*c
    n=np.cross(q[:,1]-q[:,0],q[:,2]-q[:,0]);n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9
    im=Image.new('RGB',(W,int(sc*1.12)),(90,90,95));d=ImageDraw.Draw(im);o=np.argsort(q[...,2].mean(1));li=.55+.45*np.clip(n@np.array([-.3,.5,.8]),0,1)
    for i in o:
        if n[i,2]<-0.02:continue
        P=[(W/2+a*sc,sc*1.06-b*sc) for a,b in q[i,:,:2]];d.polygon(P,fill=tuple(int(t*li[i]) for t in cols[i]))
    for t in range(0,11):
        yy=sc*1.06-t/10*sc;d.line((0,yy,W,yy),fill=(60,60,60));d.text((2,yy),f'{t/10:.1f}',fill='yellow')
    for t in range(-3,4):
        xx=W/2+t/10*sc;d.line((xx,0,xx,im.height),fill=(60,60,60));d.text((xx+2,2),f'{t/10:.1f}',fill='yellow')
    return im
if __name__=='__main__':
    K=np.array([[240,230,210],[230,160,110],[110,60,30],[130,130,150],[230,190,30],[255,0,255]])
    L=[draw(v[f],K[C],a) for a in(0,1.5708,3.1416)]
    # eski govde + lapis
    jo,ao,_=load('mdl/z/arin.glb');P=[prim(jo,ao,i) for i in range(11)]
    tr=[];cl=[]
    for i,cc in((9,(230,160,110)),(6,(110,60,30)),(8,(240,230,210)),(7,(230,160,110)),(3,(200,130,90)),(2,(90,160,240)),(5,(240,120,240))):
        t=P[i]['v'][P[i]['f']];tr.append(t);cl.append(np.tile(cc,(len(t),1)))
    M=[draw(np.concatenate(tr),np.concatenate(cl),a) for a in(0,1.5708)]
    tr=[];cl=[]
    for s_,cc in(('h',(240,200,80)),('c',(80,120,240)),('b',(80,200,120))):
        jj,aa,_=load(f'mdl/z/lapis_{s_}.glb');q=prim(jj,aa);t=q['v'][q['f']];tr.append(t);cl.append(np.tile(cc,(len(t),1)))
    M+=[draw(np.concatenate(tr),np.concatenate(cl),0)]
    X=Image.new('RGB',(2100,2020));[X.paste(i,(k*700,0)) for k,i in enumerate(L)];[X.paste(i,(k*700,1010)) for k,i in enumerate(M)];X.save('/tmp/a.png')
