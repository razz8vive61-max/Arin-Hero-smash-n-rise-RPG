
// ================= v12: zırhlar — Arin'in iskeletine bağlı miğfer, göğüslük, bot (7 set) =================
const ZN=["deri","bakir","bronz","demir","obsidyen","lapis","goksel"];
let ZEQ={h:-1,c:-1,b:-1};// takılı setler (-1: yok)
const ZB={};// her zırh modeli için kemik matrisleri
function zPose(m,key){const H=M3.hero,hm=H.m,n=m.jk.length;const B=ZB[key]&&ZB[key].m===m?ZB[key].B:(ZB[key]={m,B:new Float32Array(SK.MAXJ*12),ix:m.jk.map(k=>SK.node(hm,m.nodes[m.joints[k]].name))}).B,ix=ZB[key].ix,J=zPose.j||(zPose.j=new Float32Array(16));
 for(let i=0;i<n;i++){const k=m.jk[i],g=H.G[ix[i]];if(!g)continue;SK.mul(g,m.ibm.subarray(k*16,k*16+16),J);for(let r=0;r<3;r++){B[i*12+r*4]=J[r];B[i*12+r*4+1]=J[4+r];B[i*12+r*4+2]=J[8+r];B[i*12+r*4+3]=J[12+r];}}return B;}
const ZCL=[[.48,.35,.24],[.42,.29,.22],[.5,.13,.12],[.26,.29,.33],[.27,.2,.4],[.16,.25,.6],[1,1.12,1.45]];// zırhın altındaki kumaş rengi (set başına)
SK.submit=(o=>function(I,M,t){if(I!==M3.hero||!I.m||I.m.prims.length<11||!I.G)return o(I,M,t);
 // arin parçaları: 0 beden 1 saç 2 gövde 3 baldır+ayak 4 kol 5 etek ucu | 6 miğfer saçı 7 pürüzsüz bacak (bot/göğüslük varken) 8 tek parça iç gömlek 9 miğferli yüz 10 diz altı
 const on={},add=[];for(const s of["h","c","b"]){const z=ZEQ[s];if(z<0)continue;const key="z/"+ZN[z]+"_"+s,m=SK.want(key);if(!m)continue;on[s]=1;add.push([m,zPose(m,key)]);}
 const q=I.m.prims,L=[q[on.h?9:0],q[on.h?6:1]],cl=on.c?[q[8]]:[q[4],q[5]];if(!on.b)L.push(q[3],q[10]);if(on.b||on.c)L.push(q[7]);if(!on.c)L.push(q[2],...cl);o({m:{prims:L},B:I.B},M,t);
 if(on.c){const c=ZCL[ZEQ.c],k=t||[1,1,1];o({m:{prims:cl},B:I.B},M,[c[0]*k[0],c[1]*k[1],c[2]*k[2]]);}
 for(const[m,B]of add)o({m,B},M,t);})(SK.submit);
