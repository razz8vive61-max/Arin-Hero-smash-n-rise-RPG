import sys;sys.path.insert(0,'vit')
from gl import *
from PIL import ImageDraw
from scipy.sparse import coo_matrix
import os;AD=os.environ.get('DURUS','kilic');MDL=dict(kilic='yeni_arin.glb',yay='yeni_bow.glb',asa='yeni_asa.glb',cekic='yeni_cekic.glb',hancer='yeni_hancer.glb')[AD]
j,acc,img=load(MDL);p=prim(j,acc);T=np.asarray(Image.open(io.BytesIO(img(0))).convert('RGB')).astype(float)
v,f,u=p['v'],p['f'],p['u'];h,w=T.shape[:2]
uv,k=np.unique(v.round(5),axis=0,return_inverse=True);k=k.ravel();F=k[f];ct=v[f].mean(1)
B=np.array([[.34,.33,.33],[.8,.1,.1],[.1,.8,.1],[.1,.1,.8]]);cs=[]
for b in B:
    q=(u[f]*b[None,:,None]).sum(1);cs.append(T[np.clip((q[:,1]*h).astype(int),0,h-1),np.clip((q[:,0]*w).astype(int),0,w-1)])
col=np.median(cs,0)
import colorsys
hsv=np.array([colorsys.rgb_to_hsv(*(c/255)) for c in col]);H,S,V=hsv.T;x,y,z=ct.T
if __name__=='__main__':
    for nm,m in dict(sac=(y>.9),yuz=(y>.79)&(y<.85)&(z>.05),tunik=(y>.6)&(y<.7)&(abs(x)<.05),kemer=(y>.505)&(y<.52)&(abs(x)<.05),maske=(y>.4)&(y<.48)&(x>.08)&(x<.14)&(z>.05),el=(x<-.26)&(y>.54)&(y<.6),sopa=(x<-.25)&(y>.61),bacak=(y>.2)&(y<.28)).items():
        print(nm,m.sum(),np.percentile(col[m],[10,50,90],axis=0).round().tolist(),np.percentile(hsv[m],[10,50,90],axis=0).round(2).tolist())
