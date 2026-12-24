// ================= Vitrin Arin'i: her silah için ayrı duruş (yalnız Kahraman sayfası, Arena resimleri ve oyuncu vitrini; haritadaki Arin değişmez) =================
// models/v/<duruş>.glb parçaları: 0 beden 1 saç 2 miğfer altı saç 3 tunik 4 kemer+maske 5 zırh altı tunik 6 zırh altı kemer 7 bacak 8 bot altı bacak
// A: zırhların bağlı olduğu kemiklerin bu duruştaki yeri (3x4), g: silahın tutulduğu nokta, a: sapın yönü
if(SK.ok!==false){
 const DR={sword:Object.assign({f:"v/kilic"},{"A":{"Hips":[1.3651,0.0125,-0.0211,-0.0383,0.0005,1.0865,-0.001,-0.0361,0.0906,-0.0238,1.2917,-0.1008],"Spine":[1.2052,0.0739,-0.1831,-0.0377,-0.0016,1.1057,0.0017,-0.056,0.1935,0.0755,1.1817,-0.1548],"Spine1":[1.1452,0.0233,-0.2418,-0.0272,-0.0003,1.1039,0.0126,-0.0429,0.2058,0.0354,1.1497,-0.1074],"Spine2":[1.14,0.0255,-0.2036,-0.0205,-0.0017,1.1305,0.0057,-0.0623,0.2145,0.1154,1.0043,-0.1545],"LeftShoulder":[1.3765,0.0585,-0.1119,-0.076,-0.002,1.1111,-0.003,-0.0328,0.0802,0.0808,1.2004,-0.0654],"RightShoulder":[1.375,0.0443,-0.1123,-0.0315,0.0024,1.1108,-0.0029,-0.0327,0.1041,0.0708,1.194,-0.1007],"LeftUpLeg":[1.4651,-0.3959,-0.0092,0.1423,-0.0055,1.0489,-0.0008,-0.0192,0.0047,-0.2315,1.3935,-0.0018],"RightUpLeg":[1.507,0.3781,-0.0079,-0.1798,0.01,1.0496,0.0013,-0.0189,0.1402,-0.2637,1.4089,0.0264],"LeftLeg":[1.3125,-0.2707,0.0,0.0982,0.0,1.2,0.0,0.013,0.0,0.1353,1.0932,-0.029],"LeftFoot":[1.0083,0.0,0.3052,0.1301,0.0,1.3529,0.0,-0.002,-0.2702,0.0,1.139,0.0009],"LeftToeBase":[1.0083,0.0,0.3052,0.1301,0.0,1.3529,0.0,-0.002,-0.2702,0.0,1.139,0.0009],"RightLeg":[1.0868,0.0505,0.0,-0.1117,0.0,1.2,0.0,0.013,0.0,0.0434,1.0983,0.001],"RightFoot":[0.9086,0.0,-0.3237,-0.1322,0.0,1.1382,0.0,0.0163,0.2434,0.0,1.2081,0.0327],"RightToeBase":[0.9086,0.0,-0.3237,-0.1322,0.0,1.1382,0.0,0.0163,0.2434,0.0,1.2081,0.0327],"Head":[1.0509,-0.0249,0.0193,0.0005,0.0274,1.0404,-0.149,-0.0134,-0.0156,0.1494,1.0406,-0.1427]},"g":[-0.2797,0.5656,0.0098],"a":[-0.2788,0.9473,0.158]})};
 let VI=null,cur=null;const BY=0.91;const ID=new Float32Array(SK.MAXJ*12);for(let i=0;i<SK.MAXJ;i++){ID[i*12]=ID[i*12+5]=ID[i*12+10]=1;}
 const NEAR=n=>/Leg|Foot|Toe/.test(n)?(/Left/.test(n)?"LeftFoot":"RightFoot"):/Neck|Head/.test(n)?"Head":"Spine2";
 function inv(m){// afin 4x4 tersi (sütun sıralı)
  const a=m[0],b=m[4],c=m[8],d=m[1],e=m[5],f=m[9],g=m[2],h=m[6],i=m[10],D=a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g)||1,o=new Float32Array(16);
  o[0]=(e*i-f*h)/D;o[4]=(c*h-b*i)/D;o[8]=(b*f-c*e)/D;o[1]=(f*g-d*i)/D;o[5]=(a*i-c*g)/D;o[9]=(c*d-a*f)/D;o[2]=(d*h-e*g)/D;o[6]=(b*g-a*h)/D;o[10]=(a*e-b*d)/D;
  o[12]=-(o[0]*m[12]+o[4]*m[13]+o[8]*m[14]);o[13]=-(o[1]*m[12]+o[5]*m[13]+o[9]*m[14]);o[14]=-(o[2]*m[12]+o[6]*m[13]+o[10]*m[14]);o[15]=1;return o;}
 function gOf(d,m){if(d.G)return d.G;const G=m.nodes.map(()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]));
  m.joints.forEach((ni,k)=>{const n=m.nodes[ni].name.replace("mixamorig:",""),A=d.A[n]||d.A[NEAR(n)],M=new Float32Array([A[0],A[4],A[8],0,A[1],A[5],A[9],0,A[2],A[6],A[10],0,A[3],A[7],A[11],1]);SK.mul(M,inv(m.ibm.subarray(k*16,k*16+16)),G[ni]);});return d.G=G;}
 const is=()=>cur&&M3.hero===VI;
 renderPreview=(o=>function(t){const d=HASW()&&DR[EQ],m=d&&PL.dead<=0&&SK.want("arin"),b=m&&SK.want(d.f);if(!b)return o(t);
  if(!VI)VI=SK.inst("arin");const h=M3.hero;VI.m=m;VI.G=gOf(d,m);cur=d;d.b=b;M3.hero=VI;try{o(t);}finally{M3.hero=h;cur=null;}})(renderPreview);
 m3Hero=(o=>function(dt){return is()?true:o(dt);})(m3Hero);
 // nefes alma: çok hafif
 m3HeroM=(o=>function(){const M=o();if(!is())return M;const t=performance.now()/1000,b=Math.sin(t*1.9);return M4.mul(M,M4.chain(M4.Ry(Math.sin(t*0.8)*0.012),M4.S(BY*(1+b*0.002),BY*(1+b*0.006),BY*(1+b*0.004))));})(m3HeroM);
 SK.submit=(o=>function(I,M,t){if(!is()||I!==VI)return o(I,M,t);const q=cur.b.prims,on={},add=[];
  for(const s of["h","c","b"]){const z=ZEQ[s];if(z<0)continue;const key="z/"+ZN[z]+"_"+s,m=SK.want(key);if(!m)continue;on[s]=1;add.push([m,zPose(m,key)]);}
  o({m:{prims:[q[0],q[on.h?2:1],q[on.c?6:4],q[on.b?8:7]]},B:ID},M,t);
  const c=on.c?ZCL[ZEQ.c]:null,k=t||[1,1,1];o({m:{prims:[q[on.c?5:3]]},B:ID},M,c?[c[0]*k[0],c[1]*k[1],c[2]*k[2]]:t);
  for(const[m,B]of add)o({m,B},M,t);})(SK.submit);
 m3WeapL=(o=>function(I,cfg,w){if(!is()||I!==VI)return o(I,cfg,w);const Y=cur.a,g=cur.g,s=cfg.s*(cur.s||1);let X=[1-Y[0]*Y[0],-Y[0]*Y[1],-Y[0]*Y[2]];const l=Math.hypot(X[0],X[1],X[2]);X=X.map(v=>v/l);const Z=[X[1]*Y[2]-X[2]*Y[1],X[2]*Y[0]-X[0]*Y[2],X[0]*Y[1]-X[1]*Y[0]],y=cur.gy===undefined?cfg.gy:cur.gy;
  return[X[0]*s,X[1]*s,X[2]*s,0,Y[0]*s,Y[1]*s,Y[2]*s,0,Z[0]*s,Z[1]*s,Z[2]*s,0,g[0]-Y[0]*y*s,g[1]-Y[1]*y*s,g[2]-Y[2]*y*s,1];})(m3WeapL);
}
