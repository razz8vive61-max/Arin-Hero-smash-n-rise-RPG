# vitrin yayları: düz ip çıkarılır, sağ ele kadar gerilmiş ip eklenir (duruş: vit/yay.json)
src=open('/home/claude/arin-hero-smash-n-rise-rpg/dev/yay_ayir.py').read();src=src[:src.index('def tube')];exec(src)
q=json.load(open('vit/yay.json'));cut2=None;g,h,Y=map(np.array,(q['g'],q['h'],q['a']));s=.7
X=h-g;X=X-Y*(X@Y);X/=np.linalg.norm(X);Z=np.cross(X,Y)
R='/home/claude/arin-hero-smash-n-rise-rpg/models/';GX=[-.052,-.047,-.038,-.034,-.041,-.05,-.128,-.068];BD=[.0115,.0395,.0425,.0535,.0485,.0525]
def rod(a,b,r,uv,base):
    d=b-a;d/=np.linalg.norm(d);n1=np.cross(d,[0,0,1]);n1/=np.linalg.norm(n1);n2=np.cross(d,n1);P=[];N=[];I=[]
    for c in(a,b):
        for k in range(7):t=k/7*2*np.pi;n=n1*np.cos(t)+n2*np.sin(t);P.append(c+n*r);N.append(n)
    for k in range(7):x,y=k,(k+1)%7;I+=[[x,y,x+7],[y,y+7,x+7]]
    return np.array(P),np.array(N),np.tile(uv,(14,1)),np.array(I)+base
out=[]
for i in range(8):
    nm=f'bow{i}' if i<7 else 's_bow';j,P,N,U,I,im=load(R+f'z/{nm}.glb');v=P[I]
    if i>=6:cut=np.zeros(len(I),bool);cut[-16:]=True
    else:cut=(v[:,:,0].min(1)>BD[i]-.004)&(abs(v[:,:,1]).max(1)<.40)
    if i==6:# eski oktan kalan kopuk parçalar
        k=np.unique(P.round(5),axis=0,return_inverse=True)[1].ravel();F=k[I];m_=k.max()+1;cc=connected_components(coo_matrix((np.ones(len(F)*2),(np.r_[F[:,0],F[:,1]],np.r_[F[:,1],F[:,2]])),shape=(m_,m_)),directed=False)[1][F[:,0]]
        for q_ in np.unique(cc):
            t_=cc==q_;pp=P[I[t_]].reshape(-1,3)
            if pp[:,0].min()>.0 and abs(pp[:,1]).max()<.41 and not cut[t_].any():cut2=t_ if cut2 is None else cut2|t_
    sv=P[I[cut].ravel()];xs=np.median(sv[:,0]);uv=np.median(U[I[cut].ravel()],0) if i>=6 else U[I[cut].ravel()][0];e=.468
    d=h-g;p=np.array([d@X/s+GX[i],d@Y/s,d@Z/s]);B=I[~(cut|cut2)] if i==6 else I[~cut]
    for sg in(1,-1):
        a,b,c,f=rod(np.array([xs,sg*e,0]),p,.0038,uv,len(P));P,N,U,B=np.vstack([P,a]),np.vstack([N,b]),np.vstack([U,c]),np.vstack([B,f])
    print(nm,'ip',cut.sum(),xs.round(3),'cekme',p.round(3));save(R+f'v/yay{i}.glb',j,P,N,U,B,im)
q.update(gx=GX,s=s,X=[round(float(x),4) for x in X]);json.dump(q,open('vit/yay.json','w'),separators=(',',':'))
