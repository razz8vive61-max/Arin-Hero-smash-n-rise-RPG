#!/usr/bin/env python3
"""Yay modellerindeki yapışık oku ayırır: models/z/bowN.glb (oksuz yay) + models/z/okN.glb (tek ok, küçük doku). S yayı düz çevrilir, ip eklenir."""
import struct,json,io,numpy as np
from PIL import Image
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
T={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4',5120:'i1',5122:'<i2'}
def load(f):
    d=open(f,'rb').read();jl=struct.unpack('<I',d[12:16])[0];j=json.loads(d[20:20+jl]);b=d[20+jl+8:];p=j['meshes'][0]['primitives'][0]
    def acc(i):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];n={'SCALAR':1,'VEC2':2,'VEC3':3}[a['type']];dt=np.dtype(T[a['componentType']]);o=v.get('byteOffset',0)+a.get('byteOffset',0);st=v.get('byteStride')
        assert not st or st==dt.itemsize*n
        r=np.frombuffer(b,dt,a['count']*n,o).reshape(-1,n)
        if a.get('normalized'):r=np.maximum(r.astype(float)/np.iinfo(dt).max,-1)
        return r
    im=[]
    for g in j.get('images',[]):
        v=j['bufferViews'][g['bufferView']];o=v.get('byteOffset',0);im.append((g['mimeType'],b[o:o+v['byteLength']]))
    return j,acc(p['attributes']['POSITION']).astype(float),acc(p['attributes']['NORMAL']).astype(float),acc(p['attributes']['TEXCOORD_0']).astype(float),acc(p['indices']).reshape(-1,3).astype(int),im
def save(f,j,P,N,U,I,im,texsize=None):
    u,inv=np.unique(I,return_inverse=True);P,N,U=P[u],N[u],U[u];I=inv.reshape(-1,3)
    j=json.loads(json.dumps(j));buf=b'';bv=[]
    def add(x,t=None):
        nonlocal buf
        buf+=b'\0'*(-len(buf)%4);e={'buffer':0,'byteOffset':len(buf),'byteLength':len(x)}
        if t:e['target']=t
        bv.append(e);buf+=x;return len(bv)-1
    ac=[{'bufferView':add(P.astype('<f4').tobytes(),34962),'componentType':5126,'count':len(P),'type':'VEC3','min':P.min(0).tolist(),'max':P.max(0).tolist()},
        {'bufferView':add(N.astype('<f4').tobytes(),34962),'componentType':5126,'count':len(N),'type':'VEC3'},{'bufferView':add(U.astype('<f4').tobytes(),34962),'componentType':5126,'count':len(U),'type':'VEC2'},
        {'bufferView':add(I.astype('<u2').tobytes(),34963),'componentType':5123,'count':I.size,'type':'SCALAR'}]
    assert len(P)<65536
    p=j['meshes'][0]['primitives'][0];p['attributes']={'POSITION':0,'NORMAL':1,'TEXCOORD_0':2};p['indices']=3
    for k,(m,x) in enumerate(im):
        if texsize:
            a=Image.open(io.BytesIO(x)).convert('RGB');a.thumbnail((texsize,texsize));q=io.BytesIO();a.save(q,'JPEG',quality=85);x=q.getvalue();m='image/jpeg'
        j['images'][k]={'bufferView':add(x),'mimeType':m}
    buf+=b'\0'*(-len(buf)%4);j['accessors']=ac;j['bufferViews']=bv;j['buffers']=[{'byteLength':len(buf)}];s=json.dumps(j,separators=(',',':')).encode();s+=b' '*(-len(s)%4)
    open(f,'wb').write(struct.pack('<III',0x46546C67,2,28+len(s)+len(buf))+struct.pack('<II',len(s),0x4E4F534A)+s+struct.pack('<II',len(buf),0x004E4942)+buf);print(f,len(I),len(buf))
def tube(x,y0,y1,r,uv,base):
    P=[];N=[];I=[]
    for y in(y0,y1):
        for k in range(8):
            a=k/8*2*np.pi;n=[np.cos(a),0,np.sin(a)];P.append([x+n[0]*r,y,n[2]*r]);N.append(n)
    for k in range(8):
        a,b=k,(k+1)%8;I+=[[a,a+8,b],[b,a+8,b+8]]
    return np.array(P),np.array(N),np.tile(uv,(16,1)),np.array(I)+base
# ip ekseni ve ok sınırı (x), yay yay
# gövdeye karışmış ok üçgenleri: (x, alt y, üst y)
TRI={3:(.0685,-.395,.2),4:(.0685,-.395,.2),6:(.1,-.47,.2)}
TH=[.034,.052,.058,.05,.066,.07,.1]
for t in range(7):
    j,P,N,U,I,im=load(f'models/w/bow{t}.glb');_,w=np.unique(np.round(P,4),axis=0,return_inverse=True);w=w.ravel();W=w[I];n=w.max()+1
    e=np.vstack([W[:,:2],W[:,1:]]);k,l=connected_components(coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(n,n)),directed=False);tl=l[W[:,0]];ok=np.zeros(len(I),bool)
    for q in range(k):
        m=tl==q;pp=P[I[m].ravel()];c=pp.mean(0)
        if np.ptp(pp[:,0])<.016 and np.ptp(pp[:,1])>.12 and c[0]<.069:continue# ip
        if pp[:,0].min()>TH[t]-.012 and c[0]>TH[t] and -.42<c[1]<.2 and pp[:,1].min()>-.47:ok|=m
    if t in TRI:x0,y0,y1=TRI[t];v=P[I];ok|=(v[:,:,0].min(1)>x0)&(v[:,:,1].min(1)>y0)&(v[:,:,1].max(1)<y1)
    A=P[I[ok].ravel()];cx=np.median(A[(A[:,1]>-.15)&(A[:,1]<.05)][:,0]);cz=np.median(A[(A[:,1]>-.15)&(A[:,1]<.05)][:,2]);cy=(A[:,1].min()+A[:,1].max())/2;L=A[:,1].max()-A[:,1].min()
    print(t,'ok',ok.sum(),'x',A[:,0].min().round(3),A[:,0].max().round(3),'boy',L.round(3));Q=(P-[cx,cy,cz])/L
    save(f'models/z/ok{t}.glb',j,Q,N,U,I[ok],im,256)
    B=I[~ok]
    if t==6:# ipi kopuk: tam boy ince altın ip
        tip=P[B.ravel()];top=tip[tip[:,1]>.44];uv=U[B.ravel()][tip[:,1].argmax()];a,b,c,d=tube(top[:,0].mean(),-.47,.47,.004,uv,len(P));P,N,U,B=np.vstack([P,a]),np.vstack([N,b]),np.vstack([U,c]),np.vstack([B,d])
    save(f'models/z/bow{t}.glb',j,P,N,U,B,im)
j,P,N,U,I,im=load('models/w/s_bow.glb');P=P*[-1,1,-1];N=N*[-1,1,-1]
tip=P[P[:,1]>.45];uv=U[P[:,1].argmax()];a,b,c,d=tube(tip[:,0].mean(),-.48,.48,.0045,uv,len(P));save('models/z/s_bow.glb',j,np.vstack([P,a]),np.vstack([N,b]),np.vstack([U,c]),np.vstack([I,d]),im)
g=P[np.abs(P[:,1])<.04];print('S kabza x',g[:,0].min(),g[:,0].max(),'uç',tip[:,0].mean())
