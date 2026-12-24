import json,struct,numpy as np,io
from PIL import Image
def load(f):
    d=open(f,'rb').read();n=struct.unpack('<I',d[12:16])[0];j=json.loads(d[20:20+n]);B=d[28+n:]
    def acc(i):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];T={5126:'f4',5123:'u2',5121:'u1',5125:'u4'}[a['componentType']];k={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']]
        o=v.get('byteOffset',0)+a.get('byteOffset',0);st=v.get('byteStride')or np.dtype(T).itemsize*k
        r=np.ndarray((a['count'],k),dtype='<'+T,buffer=B,offset=o,strides=(st,np.dtype(T).itemsize)).copy()
        return r/255. if a.get('normalized') and T=='u1' else r/65535. if a.get('normalized') and T=='u2' else r
    def img(i):
        v=j['bufferViews'][j['images'][i]['bufferView']];return B[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']]
    return j,acc,img
def prim(j,acc,i=0):
    p=j['meshes'][0]['primitives'][i];A=p['attributes'];r={'v':acc(A['POSITION']).astype(float),'n':acc(A['NORMAL']).astype(float),'u':acc(A['TEXCOORD_0']).astype(float),'f':acc(p['indices'])[:,0].reshape(-1,3).astype(int)}
    if 'JOINTS_0' in A:r['J']=acc(A['JOINTS_0']).astype(int);r['W']=acc(A['WEIGHTS_0']).astype(float);r['W']/=r['W'].sum(1,keepdims=True)
    return r
def save(f,prims,imgs):
    # prims: dict(v,n,u,f,img[,J,W]); imgs: jpeg bytes
    B=b'';bv=[];ac=[];P=[]
    def add(a,t,ty,mm=False):
        nonlocal B
        b=a.tobytes();B+=b'\0'*((-len(B))%4);bv.append(dict(buffer=0,byteOffset=len(B),byteLength=len(b)));B+=b
        d=dict(bufferView=len(bv)-1,componentType=t,count=len(a),type=ty)
        if mm:d['min']=a.min(0).tolist();d['max']=a.max(0).tolist()
        ac.append(d);return len(ac)-1
    for p in prims:
        A=dict(POSITION=add(p['v'].astype('<f4'),5126,'VEC3',1),NORMAL=add(p['n'].astype('<f4'),5126,'VEC3'),TEXCOORD_0=add(p['u'].astype('<f4'),5126,'VEC2'))
        if p.get('skin'):A['JOINTS_0']=add(np.zeros((len(p['v']),4),'u1'),5121,'VEC4');A['WEIGHTS_0']=add(np.tile(np.array([1,0,0,0],'<f4'),(len(p['v']),1)),5126,'VEC4')
        P.append(dict(attributes=A,indices=add(p['f'].reshape(-1).astype('<u2'),5123,'SCALAR'),material=p['img']))
    I=[]
    for b in imgs:B+=b'\0'*((-len(B))%4);bv.append(dict(buffer=0,byteOffset=len(B),byteLength=len(b)));B+=b;I.append(dict(bufferView=len(bv)-1,mimeType='image/jpeg'))
    sk=any(p.get('skin') for p in prims);nd=[dict(name='v',mesh=0)]
    g=dict(asset=dict(version='2.0'),scene=0,scenes=[dict(nodes=[0])],nodes=nd,meshes=[dict(primitives=P)],accessors=ac,bufferViews=bv,buffers=[dict(byteLength=len(B))],images=I,textures=[dict(source=i) for i in range(len(I))],materials=[dict(doubleSided=True,pbrMetallicRoughness=dict(baseColorTexture=dict(index=i),metallicFactor=0,roughnessFactor=.85)) for i in range(len(I))])
    if sk:nd.append(dict(name='k'));nd[0]['skin']=0;g['skins']=[dict(joints=[1])];g['scenes'][0]['nodes']=[0,1]
    B+=b'\0'*((-len(B))%4);J=json.dumps(g,separators=(',',':')).encode();J+=b' '*((-len(J))%4)
    open(f,'wb').write(struct.pack('<4sII',b'glTF',2,28+len(J)+len(B))+struct.pack('<II',len(J),0x4E4F534A)+J+struct.pack('<II',len(B),0x004E4942)+B)
