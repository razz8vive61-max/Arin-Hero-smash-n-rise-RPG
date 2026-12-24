import sys;sys.path.insert(0,'vit')
from c import *
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter1d
NM=['Hips','Spine','Spine1','Spine2','LeftShoulder','RightShoulder','LeftUpLeg','RightUpLeg','LeftLeg','LeftFoot','LeftToeBase','RightLeg','RightFoot','RightToeBase','Head']
ZN=["deri","bakir","bronz","demir","obsidyen","lapis","goksel"]
jo,ao,_=load('mdl/z/arin.glb');OP=[prim(jo,ao,i) for i in range(11)]
def piece(z,s):
    jj,aa,im=load(f'mdl/z/{z}_{s}.glb');q=prim(jj,aa);q['jn']=[jj['nodes'][n]['name'].replace('mixamorig:','') for n in jj['skins'][0]['joints']];q['img']=im(0);return q
PC={(z,s):piece(z,s) for z in ZN for s in 'hcb'}
def aff(M,t):return np.c_[M,t]
CF=dict(
 kilic=dict(YT=[.285,.40,.522,.64,.782],ylo=.27,yhi=.76,ysk=.24,arm=lambda X,c:((c==1)|(c==3)|(c==4)&(X[:,0]<0))&(X[:,1]>.47)&(X[:,1]<.76)&~((abs(X[:,0]+.01)<.085)&(X[:,2]<.0)&(X[:,1]>.68)),
  slv=lambda X:(X[:,1]>.55)&((X[:,0]<-.112)|(X[:,0]>.098)),stk=lambda X:(X[:,0]<-.235)&(X[:,1]>.45),leg=lambda X,sg:(X[:,0]*sg>.1)&(X[:,1]<.33),yk=.295,ym=.2,ya=.115,fy=(15,15),hd=(-.015,.835,.0),hq=lambda X,c:(X[:,1]>.755)&(X[:,1]<.9)&(X[:,2]>-.03)&(abs(X[:,0]+.015)<.1),hc=(-.013,.875,-.03),slz=.68,sl=(-9,9),bel=(.33,.555),dz=0,dy=0,xm=-.013),
 yay=dict(YT=[.325,.43,.555,.655,.782],ylo=.32,yhi=.765,ysk=.30,arm=lambda X,c:(c==3)&(X[:,1]<.83)&(X[:,0]<-.02)|(c==1)&(X[:,1]>.6)&(X[:,1]<.83)&((X[:,0]>.1)|(X[:,0]<-.15)),
  slv=lambda X:(X[:,1]>.63)&((X[:,0]<-.125)|(X[:,0]>.085)),stk=lambda X:(X[:,0]>.195)&(X[:,1]>.6),leg=lambda X,sg:((X[:,0]+.012)*sg>0)&(X[:,1]<.33),yk=.268,ym=.18,ya=.095,fy=(6,38),hd=(-.012,.845,-.07),hq=lambda X,c:(X[:,1]>.77)&(X[:,1]<.91)&(X[:,2]>-.1)&(abs(X[:,0]+.012)<.1)&((c!=3)|(X[:,1]>.83)),hc=(-.005,.885,-.1),slz=.68,sl=(-.125,.085),bel=(.385,.585),dz=-.072,dy=.01,xm=-.008),
 cekic=dict(YT=[.285,.40,.518,.635,.768],ylo=.27,yhi=.75,ysk=.24,arm=lambda X,c:(c==3)&(X[:,0]<-.18)|(c==1)&(X[:,1]>.5)&(X[:,1]<.78)&((X[:,0]>.1)|(X[:,0]<-.13)),
  slv=lambda X:(X[:,1]>.55)&((X[:,0]<-.12)|(X[:,0]>.1)),stk=lambda X:(X[:,0]<-.2)&(X[:,1]>.58),leg=lambda X,sg:((X[:,0]-.03)*sg>0)&(X[:,1]<.33),yk=.285,ym=.2,ya=.11,fy=(14,10),hd=(.0,.823,.0),hq=lambda X,c:(X[:,1]>.745)&(X[:,1]<.888)&(X[:,2]>-.03)&(abs(X[:,0])<.1),hc=(.0,.865,-.03),slz=.66,sl=(-.12,.1),bel=(.33,.55),dz=0,dy=-.013,xm=.003,ax=(.05,1,-.06),gy=-.2,s=1.08),
 asa=dict(YT=[.28,.395,.512,.63,.765],ylo=.27,yhi=.75,ysk=.24,arm=lambda X,c:(c==3)&(X[:,0]<-.18)|(c==1)&((X[:,0]>.07)&(X[:,1]>.6)&(X[:,1]<.72)|(X[:,0]>.13)&(X[:,1]>.45)&(X[:,1]<.83)|False)|(c!=0)&(X[:,0]<-.148)&(X[:,1]>.44)&(X[:,1]<.66),
  slv=lambda X:(X[:,1]>.56)&((X[:,0]<-.148)|(X[:,0]>.09)&(X[:,1]>.61)),stk=lambda X:(X[:,0]<-.245)&(X[:,1]>.42),leg=lambda X,sg:((X[:,0]+.03)*sg>0)&(X[:,1]<.33),yk=.285,ym=.2,ya=.105,fy=(12,12),hd=(-.04,.826,-.04),hq=lambda X,c:(X[:,1]>.75)&(X[:,1]<.893)&(X[:,2]>-.07)&(abs(X[:,0]+.04)<.1),hc=(-.045,.87,-.075),slz=.62,sl=(-.148,.1),bel=(.33,.55),dz=-.04,dy=-.01,xm=-.038,yw=-14,ax=(.02,1,-.04),gy=-.07,s=1.0),
 hancer=dict(YT=[.285,.40,.518,.635,.765],ylo=.27,yhi=.75,ysk=.24,arm=lambda X,c:(c==3)&(X[:,0]<-.18)|(c==1)&(X[:,1]>.5)&(X[:,1]<.78)&((X[:,0]>.1)|(X[:,0]<-.13))|(X[:,2]>.045)&(X[:,1]>.48)&(X[:,1]<.70),
  slv=lambda X:(X[:,1]>.55)&((X[:,0]<-.12)|(X[:,0]>.105)),stk=lambda X:(X[:,0]<-.2)&(X[:,1]>.58)|(X[:,2]>.045)&(X[:,0]>.02)&(X[:,1]>.49)&(X[:,1]<.7),leg=lambda X,sg:((X[:,0]-.03)*sg>0)&(X[:,1]<.33),yk=.285,ym=.2,ya=.105,fy=(12,11),hd=(.0,.826,-.05),hq=lambda X,c:(X[:,1]>.745)&(X[:,1]<.888)&(X[:,2]>-.08)&(abs(X[:,0])<.1),hc=(.0,.87,-.08),slz=.66,sl=(-.12,.105),bel=(.33,.55),dz=-.045,dy=-.01,xm=.003,ax=(.14,1,-.03),gy=None,s=1.12))[AD]
# --- kose sinifi
vc=np.zeros((len(uv),5));[np.add.at(vc[:,c],F[C==c].ravel(),1) for c in range(5)];VC=vc.argmax(1);X=uv
X=X.copy();KES=np.zeros(len(F),bool)
if AD=='yay':
    g=(VC==3)&(X[:,1]<.83)&(X[:,0]<-.02)&(X[:,1]>.66)&~((X[:,1]>.8)&(X[:,2]>-.03)&(X[:,0]>-.06))
    # tas eli ceneden ayir: dirsekten baslayip ele dogru artan kaydirma
    w=np.clip((X[g,0]+.215)/.11,0,1);w=w*w*(3-2*w);X[g]+=np.outer(w,[-.012,-.022,.036]);mv=np.zeros(len(X));mv[np.where(g)[0]]=w
    fg=g[F];KES=fg.any(1)&~fg.all(1)&(mv[F].max(1)>.35);print('kesilen yuz',KES.sum())
stk=CF['stk'](X)&((VC==4)|(VC==2)|(VC==0))
arm=stk|CF['arm'](X,VC)
slv=(VC==0)&CF['slv'](X)
mask=((VC==2)|(VC==4))&(X[:,1]>CF['bel'][0])&(X[:,1]<CF['bel'][1])
YT=CF['YT'];OY=[.29,.40,.52,.62,.74];iy=lambda q:np.interp(q,OY,YT)
# --- govde: her yukseklikte on-arka, sag-sol sinirlar
ys=np.linspace(CF['ylo'],CF['yhi'],50)
def ext(P,yy,d=.014,q=(1,99)):
    o=[]
    for y0 in yy:
        m=abs(P[:,1]-y0)<d;o.append([*np.percentile(P[m,0],q),*np.percentile(P[m,2],q)] if m.sum()>12 else [np.nan]*4)
    o=np.array(o)
    for i in range(4):
        k=~np.isnan(o[:,i]);o[:,i]=gaussian_filter1d(np.interp(yy,yy[k],o[k,i]),2.2)
    return o
body=X[~arm&~slv&~mask&(VC!=3)&(X[:,1]>CF['ysk'])&(X[:,1]<iy(.74)+.003)&((VC==0)|(X[:,1]<iy(.45)))]
EN=ext(body,ys)
Of=np.concatenate([OP[8]['v'][abs(OP[8]['v'][:,0])<.104],OP[2]['v'][~((OP[2]['v'][:,0]>.045)&(OP[2]['v'][:,1]<.5)&(OP[2]['v'][:,2]>.05))]])
Of=np.r_[Of[Of[:,1]<.56],Of[(Of[:,1]>=.56)&(abs(Of[:,0])<.104)]]
yo=np.linspace(.29,.74,50);EO=ext(Of,yo)
def ymap(y):return np.interp(y,[.29,.40,.52,.62,.74],YT)+np.where(y<.29,y-.29,0)
sl=X[slv&(X[:,0]>0)&(X[:,1]>CF['slz'])].mean(0);sr=X[slv&(X[:,0]<0)&(X[:,1]>CF['slz'])].mean(0);YW=np.arctan2(-(sl-sr)[2],(sl-sr)[0]);print('hesap',np.degrees(YW).round(1));YW=np.radians(CF['yw']) if 'yw' in CF else YW;print('govde donusu',np.degrees(YW).round(1))
def yaw(Y):return YW*np.clip((Y-iy(.45))/.13,0,1)
AX=lambda Y:np.stack([np.interp(Y,ys,(EN[:,0]+EN[:,1])/2),np.interp(Y,ys,(EN[:,2]+EN[:,3])/2)],-1)
AX0=EN.copy()
def rot(P,sg):
    a=sg*yaw(P[:,1]);c,q=np.cos(a),np.sin(a);C0=np.stack([np.interp(P[:,1],ys,(AX0[:,0]+AX0[:,1])/2),np.interp(P[:,1],ys,(AX0[:,2]+AX0[:,3])/2)],-1);d=P[:,[0,2]]-C0
    return np.c_[C0[:,0]+d[:,0]*c+d[:,1]*q,P[:,1],C0[:,1]-d[:,0]*q+d[:,1]*c]
EN=ext(rot(body,-1),ys)
def lev(E,yy,y):
    e=np.stack([np.interp(y,yy,E[:,i]) for i in range(4)],-1);return (e[...,0]+e[...,1])/2,(e[...,1]-e[...,0])/2,(e[...,2]+e[...,3])/2,(e[...,3]-e[...,2])/2
MG=1.035
def tgt(P):
    Y=ymap(P[:,1]);cx,a,cz,c=lev(EO,yo,P[:,1]);CX,A,CZ,D=lev(EN,ys,Y)
    return rot(np.c_[CX+(P[:,0]-cx)*A/a*MG,Y,CZ+(P[:,2]-cz)*D/c*MG],1)
# en kucuk kareler: kemik basina afin
def solve(names,ps,lam=.004):
    ix={n:i for i,n in enumerate(names)};R=[];Tt=[]
    for q in ps:
        w=np.zeros((len(q['v']),len(names)))
        for c in range(4):
            jn=np.array([ix.get(n,-1) for n in q['jn']])[q['J'][:,c]];m=jn>=0;np.add.at(w,(np.where(m)[0],jn[m]),q['W'][m,c])
        w/=np.maximum(w.sum(1,keepdims=True),1e-6);h=np.c_[q['v'],np.ones(len(w))];R.append((w[:,:,None]*h[:,None,:]).reshape(len(w),-1));Tt.append(tgt(q['v']))
    R=np.concatenate(R);Tt=np.concatenate(Tt)
    # on bilgi: genel afin
    H=np.c_[np.concatenate([q['v'] for q in ps]),np.ones(len(R))];G=np.linalg.lstsq(H,Tt,rcond=None)[0];pr=np.tile(G,(len(names),1))
    L=lam*len(R);A=R.T@R+L*np.diag(np.tile([.02,.02,.02,.02],len(names)));S=np.linalg.solve(A,R.T@Tt+L*.02*pr);er=np.linalg.norm(R@S-Tt,axis=1);print('gogus sapma ort/maks',er.mean().round(4),np.percentile(er,99).round(4),er.max().round(4))
    return {n:S[i*4:i*4+4].T for n,i in ix.items()}
A=solve(NM[:8],[PC[z,'c'] for z in ZN])
# --- bacaklar
def sect(P,y0,d=.012):
    m=abs(P[:,1]-y0)<d;q=P[m];lo,hi=np.percentile(q,[2,98],axis=0);return (lo+hi)/2,(hi-lo)/2
for sd,sg in(('Left',1),('Right',-1)):
    Pn=X[CF['leg'](X,sg)&((VC==1)|(VC==2)|(VC==4))];Po=np.concatenate([OP[3]['v'],OP[7]['v']]);Po=Po[Po[:,0]*sg>0]
    fl=X[CF['leg'](X,sg)&(X[:,1]<.13)][:,1].min()
    yk,ya=CF['yk'],CF['ya'];ck,rk=sect(Pn,yk);cs,rs=sect(Pn,CF['ym']);ca,ra=sect(Pn,ya)
    ok,_=sect(Po,.235);os_,ros=sect(Po,.16);oa,roa=sect(Po,.085)
    # baldir: eksen eslemesi
    a0=np.array(ok-oa);a1=np.array(ck-ca);a1[1]=yk-ya;a0[1]=.15
    s=np.array([(rs[0]/ros[0]+ra[0]/roa[0])/2,(rs[2]/ros[2]+ra[2]/roa[2])/2]);s=np.clip(s,.9,1.25)*1.05
    M=np.zeros((3,3));M[:,1]=a1/a0[1];M[0,0]=s[0];M[2,2]=s[1];M[:,1]-=M[:,0]*a0[0]/a0[1]+M[:,2]*a0[2]/a0[1]
    o0=np.array([oa[0],.085,oa[2]]);n0=np.array([ca[0],ya,ca[2]]);A[sd+'Leg']=aff(M,n0-M@o0)
    # ayak: taban ekseni
    def foot(P,y0):
        q=P[(P[:,1]<y0+.035)][:,[0,2]];c=q.mean(0);w,V=np.linalg.eigh(np.cov((q-c).T));d=V[:,1]*np.sign(V[1,1]);n=np.array([d[1],-d[0]]);L=(q-c)@d;N=(q-c)@n
        return c+d*(L.min()+L.max())/2+n*(N.min()+N.max())/2,d,n,(L.max()-L.min())/2,(N.max()-N.min())/2
    qo=OP[3]['v'];qo=qo[(qo[:,0]*sg>0)&(qo[:,1]<.03)][:,[0,2]];qn=X[CF['leg'](X,sg)&(X[:,1]<fl+.03)][:,[0,2]];ang=lambda q:(lambda w,V:np.arctan2(*(V[:,1]*np.sign(V[1,1]))))(*np.linalg.eigh(np.cov(q.T)))
    best=None;tq=cKDTree(qn)
    for da in np.radians([CF['fy'][0 if sg>0 else 1]]):
        c,q=np.cos(sg*da),np.sin(sg*da);R=np.array([[c,q],[-q,c]]);y2=(qo-qo.mean(0))@R.T;y2=y2*(np.ptp(qn@R,axis=0)/np.ptp((qo-qo.mean(0)),axis=0)@np.eye(2)).mean();y2+=qn.min(0)/2+qn.max(0)/2-(y2.min(0)+y2.max(0))/2
        e=tq.query(y2)[0].mean()+cKDTree(y2).query(qn)[0].mean()
        if best is None or e<best[0]:best=(e,da)
    c,q=np.cos(sg*best[1]),np.sin(sg*best[1]);R=np.array([[c,q],[-q,c]]);o=qo-qo.mean(0);k=np.ptp(qn@R,axis=0)/np.ptp(o,axis=0)*np.array([1.1,1.05] if AD=='kilic' else [1.08,.98]);R2=R@np.diag(k);y2=o@R2.T;tt=(qn.min(0)+qn.max(0))/2-(y2.min(0)+y2.max(0))/2
    print(sd,'ayak donus',np.degrees(best[1]),'olcek',k.round(2),'hata',round(best[0],4),'baldir',s.round(2))
    M=np.zeros((3,3));M[np.ix_([0,2],[0,2])]=R2;M[1,1]=(ya-fl)/.085;t=np.zeros(3);t[[0,2]]=tt-R2@qo.mean(0);t[1]=fl-.002;A[sd+'Foot']=A[sd+'ToeBase']=aff(M,t)
# --- bas: yuz ICP
Pf=OP[9]['v'];Pf=Pf[(Pf[:,1]>.762)&(Pf[:,2]>.0)&(Pf[:,1]<.855)&(abs(Pf[:,0])<.09)]
Q=X[((VC==1)|(VC==4)|(VC==3))&CF['hq'](X,VC)];tr=cKDTree(Q)
M=np.eye(3)*1.08;t=np.array(CF['hd'])-M@np.array([0,.822,.01])
for it in range(60):
    Y=Pf@M.T+t;d,i=tr.query(Y);g=d<np.percentile(d,80);a,b=Pf[g],Q[i[g]];ma,mb=a.mean(0),b.mean(0);U,S,Vt=np.linalg.svd((b-mb).T@(a-ma));D=np.diag([1,1,np.sign(np.linalg.det(U@Vt))]);R=U@D@Vt;s=np.clip((S*np.diag(D)).sum()/((a-ma)**2).sum(),1.05,1.14);M=R*s;t=mb-M@ma
from math import degrees,atan2,asin
print('bas olcek',round(s,3),'hata',d[g].mean().round(4),'donus',[round(degrees(q),1) for q in(atan2(R[0,2],R[2,2]),asin(-R[1,2]),atan2(R[1,0],R[1,1]))])
A['Head']=aff(M,t)
def skin(q,A):
    r=np.zeros_like(q['v']);sw=np.zeros(len(r))
    for c in range(4):
        for ji in np.unique(q['J'][:,c]):
            n=q['jn'][ji]
            if n not in A:continue
            m=q['J'][:,c]==ji;r[m]+=q['W'][m,c:c+1]*(q['v'][m]@A[n][:,:3].T+A[n][:,3]);sw[m]+=q['W'][m,c]
    return r/np.maximum(sw,1e-6)[:,None]
import trimesh
from scipy.sparse.csgraph import connected_components
_b=(VC==2)&(X[:,1]>.77)&~stk;_e=np.r_[F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]];_e=_e[_b[_e].all(1)];_l=connected_components(coo_matrix((np.ones(len(_e)),(_e[:,0],_e[:,1])),shape=(len(X),len(X))),directed=False)[1];HAIR=_b&(_l==np.bincount(_l[_b]).argmax());print('sac',HAIR.sum(),'kas/goz',(_b&~HAIR).sum())
hc=np.array(CF['hc']);hp=OP[6];hv=hp['v']@A['Head'][:,:3].T+A['Head'][:,3]
def inner(X):
    XH,XT,XB=X.copy(),X.copy(),X.copy()
    # sac: migfer altinda kalan sac kalinligi
    hh=HAIR;d=X[hh]-hc;r=np.linalg.norm(d,axis=1);d/=r[:,None]
    m=trimesh.Trimesh(hv,hp['f'],process=False);lo,ri,_=m.ray.intersects_location(np.tile(hc,(len(d),1)),d,multiple_hits=True);R=np.full(len(d),.075);np.maximum.at(R,ri,np.linalg.norm(lo-hc,axis=1));hx=X[hh];fr=np.clip((hx[:,2]-CF['dz']-.006)/.01,0,1)*np.clip((.098-abs(hx[:,0]-CF['xm']))/.012,0,1)*np.clip((.897+CF['dy']-hx[:,1])/.014,0,1);r2=np.minimum(r,R*.97);XH[hh]=hc+d*(r2*(1-fr)+r*fr)[:,None]
    LY=[.31,.36,.5,.55,.66,.72] if AD=='kilic' else [iy(q) for q in(.31,.36,.50,.545,.635,.685)]
    tm=~arm&(VC!=3)&~((VC==0)&slv)&(X[:,1]>LY[0])&(X[:,1]<LY[-1]+.055)&((VC!=1)|(X[:,1]<iy(.42)));P=rot(X[tm],-1);CX,Aa,CZ,D=lev(EN,ys,P[:,1]);e=np.sqrt(((P[:,0]-CX)/Aa)**2+((P[:,2]-CZ)/D)**2);lim=np.interp(P[:,1],LY,[.95,.93,.9,.86,.84,.72]);k=np.minimum(1,lim/np.maximum(e,1e-6));k=1-(1-k)*np.clip((P[:,1]-LY[0])/.03,0,1)
    sb=np.where(X[tm,1]>iy(.60),np.clip(np.minimum(X[tm,0]-CF['sl'][0],CF['sl'][1]-X[tm,0])/.03,0,1),1) if AD!='kilic' else 1;k=1-(1-k)*sb;XT[tm]=rot(np.c_[CX+(P[:,0]-CX)*k,P[:,1],CZ+(P[:,2]-CZ)*k],1)
    us=(VC==0)&(X[:,1]>LY[-1]-.03);XT[us,1]-=.026*np.clip((X[us,1]-LY[-1]+.03)/.05,0,1)
    # bacak
    for sg in(1,-1):
        yy=[CF['ya']+.015,CF['ym'],CF['yk']-.005];g=CF['leg'](X,sg)&(VC!=0)&(X[:,1]<CF['yk']+.005);P=X[g];cs=np.array([sect(X[CF['leg'](X,sg)&(VC!=0)],y0)[0] for y0 in yy]);c=np.stack([np.interp(P[:,1],yy,cs[:,q]) for q in(0,2)],-1);w=1-.24*np.clip((yy[2]-P[:,1])/.05,0,1)
        q=P.copy();q[:,[0,2]]=c+(P[:,[0,2]]-c)*w[:,None];ya_=CF['ya']+.01;ft=P[:,1]<ya_;fc=(P[ft].min(0)+P[ft].max(0))/2;q2=fc+(P[ft]-fc)*np.array([.62,.6,.72] if AD=='kilic' else [.4,.35,.5]);wf=np.clip((ya_-P[ft,1])/.03,0,1)[:,None];q[ft]=q[ft]*(1-wf)+q2*wf;XB[g]=q
    return XH,XT,XB
if __name__=='__main__':
    XH,XT,XB=inner(X);v=X.copy();ch=lambda Y:np.linalg.norm(Y-X,axis=1)>1e-6
    for Y in(XH,XT,XB):v[ch(Y)]=Y[ch(Y)]
    f=F[~KES];C=C[~KES]
    K=np.array([[240,230,210],[230,160,110],[110,60,30],[130,130,150],[230,190,30],[255,0,255]])
    Z=Image.new('RGB',(2100,2020))
    for r,z in enumerate(('lapis','demir')):
        T=[v[f]];Q=[K[C]]
        for s_,cc in(('h',(240,200,80)),('c',(80,120,240)),('b',(80,200,120))):
            q=PC[z,s_];T.append(skin(q,A)[q['f']]);Q.append(np.tile(cc,(len(q['f']),1)))
        for k,a in enumerate((0,1.5708,3.1416)):Z.paste(draw(np.concatenate(T),np.concatenate(Q),a),(k*700,r*1010))
    Z.save('/tmp/a.png')
