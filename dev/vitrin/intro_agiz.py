import cv2,numpy as np,subprocess,glob,os
f=lambda i:cv2.imread(f'vid/{i:04d}.jpg')
os.makedirs('v3',exist_ok=True);[os.remove(x) for x in glob.glob('v3/*')]
subprocess.run('ffmpeg -v error -y -i /mnt/user-data/uploads/a6eb811b-Hero_standing_in_battle_stance_32a31256.mp4 v3/%04d.png',shell=True)
f=lambda i:cv2.imread(f'v3/{i:04d}.png')
S={29:f(29),52:f(52)};X0,Y0,X1,Y1=300,470,470,690
g=lambda a:cv2.GaussianBlur(cv2.cvtColor(a[Y0:Y1,X0:X1],cv2.COLOR_BGR2GRAY),(0,0),1)
def mask_track():
    m=np.zeros((Y1-Y0,X1-X0),np.uint8);cv2.ellipse(m,(378-X0,572-Y0),(62,34),0,0,360,255,-1);return m   # gözler ve burun
def warp(src,dst):
    W=np.eye(2,3,dtype=np.float32);_,W=cv2.findTransformECC(g(dst),g(src),W,cv2.MOTION_EUCLIDEAN,(3,200,1e-6),mask_track(),3)
    c=src[Y0:Y1,X0:X1];return cv2.warpAffine(c,W,(X1-X0,Y1-Y0),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE).astype(np.float32),W
for i in range(29,53):
    a=f(i);c=a[Y0:Y1,X0:X1].astype(np.float32);p,W=warp(S[29],a);q,V=warp(S[52],a);k=(i-29)/23;k=k*k*(3-2*k);r=p*(1-k)+q*k
    # ağız+çene bölgesi, baş hareketiyle birlikte kayar
    iv=cv2.invertAffineTransform(W);cx,cy=iv@np.array([378-X0,618-Y0,1]);m=np.zeros(c.shape[:2],np.float32);cv2.ellipse(m,(int(round(cx)),int(round(cy))),(48,30),0,0,360,1,-1);m=cv2.GaussianBlur(m,(0,0),5)[...,None]
    a[Y0:Y1,X0:X1]=np.clip(c*(1-m)+r*m,0,255).astype(np.uint8);cv2.imwrite(f'v3/{i:04d}.png',a)
o=np.zeros((2*330,12*225,3),np.uint8)
for k,i in enumerate(range(29,53)):o[k//12*330:k//12*330+324,k%12*225:k%12*225+220]=cv2.resize(f(i)[480:700,300:450],(220,324))
cv2.imwrite('/tmp/t.jpg',o)
