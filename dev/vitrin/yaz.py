import sys;sys.path.insert(0,'vit')
from fit import *
ad=AD;k=np.unique(p['v'].round(5),axis=0,return_inverse=True)[1].ravel();f=p['f'];u=p['u']
# --- sopa: eksen, sonra elin icine cek
if AD=='yay':
    lo=X[stk&(X[:,1]<.70)].mean(0);hi=X[stk&(X[:,1]>.82)&(X[:,1]<.85)].mean(0);hand=(VC==1)&(X[:,0]>.195)&(X[:,1]>.72)&(X[:,1]<.8)
    ax=hi-lo;ax/=np.linalg.norm(ax);c=(lo+hi)/2
else:
    stk1=stk&(X[:,0]<-.1);S=stk1&((VC==4)|(AD!='kilic')&(VC==2));c=X[S].mean(0);w_,V_=np.linalg.eigh(np.cov((X[S]-c).T));ax=V_[:,2]*np.sign(V_[1,2]);hand=(VC==3)&(X[:,0]<-.245)&(X[:,1]>(.665 if AD in('cekic','hancer') else 0))
g=c+ax*((X[hand].mean(0)-c)@ax);t=(X[hand]-g)@ax;print('eksen',ax.round(3),'kavrama',g.round(3),'el',t.min().round(3),t.max().round(3))
def topla(Xs,m,g,ax):
    d=X[m]-g;ta=d@ax;rad=d-np.outer(ta,ax);rl=np.linalg.norm(rad,axis=1,keepdims=True);Xs[m]=g+np.outer(np.clip(ta,-.022,.022),ax)+rad*np.minimum(.75,.011/np.maximum(rl,1e-6))
Xs=X.copy()
if AD=='hancer':
    st2=stk&(X[:,0]>0);c2=X[st2].mean(0);w2,V2=np.linalg.eigh(np.cov((X[st2]-c2).T));ax2=V2[:,2]*np.sign(V2[1,2]);h2=(VC==1)&(X[:,0]>.165)&(X[:,1]>.52)&(X[:,1]<.6)&(X[:,2]>.05);g2=c2+ax2*((X[h2].mean(0)-c2)@ax2);print('sol',ax2.round(3),g2.round(3));topla(Xs,stk1,g,ax);topla(Xs,st2,g2,ax2)
else:topla(Xs,stk,g,ax)
gu=u[f][(C==(1 if AD=='yay' else 3))&((ct[:,0]>.2)&(ct[:,1]>.73)&(ct[:,1]<.78) if AD=='yay' else ct[:,0]<-.27)][0].mean(0)
XH,XT,XB=inner(Xs)
ch=lambda Y:np.linalg.norm(Y-Xs,axis=1)>1e-6
h,tt,b=ch(XH)|HAIR,ch(XT),ch(XB)
fh=h[F].any(1);fb=b[F].any(1)&~fh;ft=((tt[F].any(1)|(C==0)&(ct[:,1]>.24)&(ct[:,1]<.79)))&~fh&~fb;fs=stk[F].any(1)
u2=u.copy();u2[np.unique(f[fs])]=gu
if AD=='hancer':u2[np.unique(f[fs&(ct[:,0]>0)])]=u[f][(C==1)&(ct[:,0]>.18)&(ct[:,1]>.55)&(ct[:,1]<.65)][0].mean(0)
EXv,EXu,EXn,EXf=[],[],[],[]
if AD=='yay':
    # tas, dirsege kadar degil on kolun ortasina kadar
    su=u[f][(C==1)&(ct[:,0]>.13)&(ct[:,0]<.17)&(ct[:,1]>.74)][0].mean(0);m=(C==3)&(ct[:,0]<-.178)&(ct[:,1]>.68)&(ct[:,1]<.82);u2[np.unique(f[m])]=su;C[m]=1
    # kesilen yerleri kapat
    G=F[~KES];E=np.r_[G[:,[0,1]],G[:,[1,2]],G[:,[2,0]]];es={tuple(e) for e in E};nb={}
    for a_,b_ in es:
        if (b_,a_) not in es:nb.setdefault(b_,[]).append(a_)
    seen=set();gg=u[f][(C==3)&(ct[:,0]>-.12)&(ct[:,0]<-.08)][0].mean(0)
    for st_ in list(nb):
        if st_ in seen:continue
        lp=[st_];seen.add(st_)
        while True:
            nx=[q for q in nb.get(lp[-1],[]) if q not in seen]
            if not nx:break
            lp.append(nx[0]);seen.add(nx[0])
        if len(lp)<3 or X[lp][:,1].mean()<.7:continue
        cc_=Xs[lp].mean(0);gr=(VC[lp]==3).mean()>.5;b0=len(EXv);EXv+=[cc_,*Xs[lp]];EXu+=[gg if gr else su]*(len(lp)+1);n_=np.array([.6,.3,.7]) if not gr else np.array([.5,0,-.8]);EXn+=[n_]*(len(lp)+1);EXf+=[[b0,b0+1+i,b0+1+(i+1)%len(lp)] for i in range(len(lp))];print('kapatilan',len(lp),'gri' if gr else 'ten',cc_.round(3))

nn=p['n']
def mk(m,Y):
    ff=f[m];ix,inv=np.unique(ff.ravel(),return_inverse=True);return dict(v=Y[k[ix]],n=nn[ix],u=u2[ix],f=inv.reshape(-1,3),img=0,skin=1)
wh=C==0
R_,G_,B_=T[...,0],T[...,1],T[...,2];mx=T.max(-1);sa=(mx-T.min(-1))/np.maximum(mx,1);sk_=np.clip((sa-.40)/.06,0,1)*np.clip((.66-sa)/.04,0,1)*np.clip((mx-190)/20,0,1);bz=np.clip((.42-sa)/.04,0,1)*np.clip((sa-.2)/.04,0,1)*np.clip((mx-190)/20,0,1)
T2=T*(1+sk_[...,None]*np.array([.06,.17,.36])+bz[...,None]*np.array([.0,.03,.12]));im=Image.fromarray(np.clip(T2,0,255).astype('uint8'));im=im.resize((1024,1024),Image.LANCZOS);bf=io.BytesIO();im.save(bf,'JPEG',quality=90)
ok_=~KES
P=[mk(ok_&~fh&~fb&~ft,Xs),mk(ok_&fh,Xs),mk(ok_&fh,XH),mk(ok_&ft&wh,Xs),mk(ok_&ft&~wh,Xs),mk(ok_&ft&wh,XT),mk(ok_&ft&~wh,XT),mk(fb,Xs),mk(fb,XB)]
if EXv:
    q=P[0];n0=len(q['v']);q['v']=np.r_[q['v'],EXv];q['n']=np.r_[q['n'],EXn];q['u']=np.r_[q['u'],EXu];q['f']=np.r_[q['f'],np.array(EXf)+n0]
import os;D='/home/claude/arin-hero-smash-n-rise-rpg/models/v';os.makedirs(D,exist_ok=True);save(f'{D}/{ad}.glb',P,[bf.getvalue()]);print([len(q['f']) for q in P],os.path.getsize(f'{D}/{ad}.glb'))
EK={}
if AD=='yay':
    q=Xs[(VC==3)&(X[:,1]<.83)&(X[:,1]>.66)&(X[:,0]>-.11)&(X[:,0]<-.02)];h_=q[q[:,0]>q[:,0].max()-.02].mean(0);EK=dict(h=[round(float(x),4) for x in h_]);print('ip eli',h_.round(3))
if 'ax' in CF:a_=np.array(CF['ax'],float);ax=a_/np.linalg.norm(a_)
if AD=='hancer':EK.update(g2=[round(float(x),4) for x in g2],a2=[round(float(x),4) for x in ax2])
if CF.get('gy') is not None:EK['gy']=CF['gy']
if CF.get('s'):EK['s']=CF['s']
js=json.dumps(dict(A={n:[round(float(x),4) for x in A[n].ravel()] for n in A},g=[round(float(x),4) for x in g],a=[round(float(x),4) for x in ax],**EK),separators=(',',':'));open(f'vit/{ad}.json','w').write(js);print(len(js))
