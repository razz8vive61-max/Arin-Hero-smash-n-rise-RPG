// ================= v14: orta boss'lar, inleri ve iki kamp arasındaki elitler =================
const MIDT=[0,0,0,0,0];// orta boss'un geri dönüş zamanı
const LAIR=[];// [bölge] → {x,z,a}: inin ortası (dünya) ve girişin yönü
let LRI=5.6,LRO=7.1;// iç ve dış yarıçap (dar haritada in kurulurken küçülür; en büyüğü kontrol mesafesidir)
{
 const secW=(r,x,z)=>r?secR(r,x,z):secAt(x,z),opW=r=>r?SR[r]:SECO;
 // ---- in yeri: 2. bölümde, görev yerlerinden ve kapılardan uzak; kayalığın içine oyulabilir ----
 // Tuz Şehri: 2. bölümün ortası ine kalsın diye büyük mekân güneye kayar
 if(BIGM){EXT[2].big.x=58;EXT[2].big.z=54;}
 // bölge içinde yürünebilen yerler (blk: kapalı sayılacak kareler)
 const owR=(m,r,blk)=>{const R=m.regions[r],W=m.W,I=(x,z)=>z*W+x;const seen=new Uint8Array(W*W),st=[[Math.floor(R.S.x),Math.floor(R.S.y)+(r?0:3)]];const okc=(x,z)=>x>=R.ox&&z>=R.oz&&x<R.ox+N&&z<R.oz+N&&!m.lm[I(x,z)]&&(!m.obj[I(x,z)]||m.obj[I(x,z)].gate)&&m.g[I(x,z)]!==GR&&m.g[I(x,z)]!==GW&&m.g[I(x,z)]!==GV&&!blk(x,z);
   for(let d=0;d<6;d++)for(let b=-d;b<=d;b++)for(let a=-d;a<=d;a++)if(okc(st[0][0]+a,st[0][1]+b)){const s=[[st[0][0]+a,st[0][1]+b]];seen[I(s[0][0],s[0][1])]=1;for(let h=0;h<s.length;h++)for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=s[h][0]+i,z=s[h][1]+j;if(!okc(x,z)||seen[I(x,z)])continue;seen[I(x,z)]=1;s.push([x,z]);}if(s.length>400)return seen;}return seen;};
 function lairSpot(m,r,pk){const R=m.regions[r],W=m.W,I=(x,z)=>(R.oz+z)*W+R.ox+x,P=[],add=(x,z,d,h=0)=>P.push([x,z,d,h]),L=R.L,HM={well:4.6,puz:4.6,seal:4,camp:3.4,find1:3.2,find2:3.6,nest:3,cart:2.6,grave:3.4,tg:2.4,trez:1.8,def:3};
  add(R.S.x-R.ox,R.S.y-R.oz,5);for(const p of m.passes)if(p.a===r||p.b===r)add(p.x-R.ox,p.z-R.oz,7,6);
  for(const p of m.passes)if(p.a===r){const d={E:[-1,0],W:[1,0],S:[0,-1],N:[0,1]}[p.dir];add(p.x+d[0]*4.5-R.ox,p.z+d[1]*4.5-R.oz,6.5,6.5);}// muhafızın dövüş yeri
  if(!r){for(const k in PL12)add(PL12[k].x,PL12[k].z,{camp:4.6,seal:3.6,trez:2}[k]||3.4,HM[k]);for(const q of GOODS)add(q[0],q[1],0.6);for(const q of SGATE)add(q.x,q.z,2.4);}
  else{const Q=RG[r];for(const k in Q.pl)add(Q.pl[k][0],Q.pl[k][1],{camp:4.6,find2:4,trez:2}[k]||3.4,HM[k]);for(const q of Q.goods)add(q[0],q[1],0.6);for(const q of Q.G)add(q.x-R.ox,q.z-R.oz,2.4);}
  for(const c of EXT[r].chest)add(c.x,c.z,1.4);add(EXT[r].big.x,EXT[r].big.z,3);
  const C=[],D=LRO+(pk<1?0.45:0.9);
  for(let z=9;z<=N-9;z+=0.5)for(let x=9;x<=N-9;x+=0.5){let mn=99,ok=true;for(const[a,b,d,h]of P){const q=Math.hypot(a-x,b-z)-Math.max(d*pk,h)-LRO;if(q<0){ok=false;break;}mn=Math.min(mn,q);}if(!ok)continue;
   if(x>L.x-R.ox-D&&x<L.x-R.ox+L.F+D&&z>L.y-R.oz-D&&z<L.y-R.oz+L.F+D)continue;
   let gr=0,wt=0;for(let b=-8;b<=8&&ok;b++)for(let a=-8;a<=8;a++){if(Math.hypot(a,b)>D)continue;const X=Math.floor(x)+a,Z=Math.floor(z)+b;if(X<2||Z<2||X>=N-2||Z>=N-2||m.lm[I(X,Z)]||secW(r,R.ox+X+0.5,R.oz+Z+0.5)!==1){ok=false;break;}const o=m.obj[I(X,Z)],t=m.g[I(X,Z)];if(o&&(o.gate||o.k==="wall"||o.k==="wallR")){ok=false;break;}if(t===GR)gr++;if(t===GW)wt++;if(t===GV)ok=false;}
   if(!ok)continue;const s=Math.min(mn,4)*2+Math.min(gr,60)*0.12-wt*0.05;C.push([s,x,z]);}
  // in hiçbir yolu kesmemeli: önceden ulaşılan her görev yeri ve geçit, in varken de ulaşılır kalmalı
  C.sort((a,b)=>b[0]-a[0]);const hit=(S,[a,b])=>{const X=Math.floor(R.ox+a),Z=Math.floor(R.oz+b);for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const x=X+i,z=Z+j;if(x>=R.ox&&z>=R.oz&&x<R.ox+N&&z<R.oz+N&&S[z*W+x])return true;}return false;};
  const S0=owR(m,r,()=>false),Q0=P.filter(p=>hit(S0,p)),no=[];let n0=0;for(const v of S0)n0+=v;
  for(const[,x,z]of C){if(no.some(q=>Math.hypot(q[0]-x,q[1]-z)<1))continue;const cx=R.ox+Math.floor(x)+0.5,cz=R.oz+Math.floor(z)+0.5,S=owR(m,r,(a,b)=>Math.hypot(a+0.5-cx,b+0.5-cz)<LRO+0.4);let n=0;for(const v of S)n+=v;
   if(Q0.every(p=>hit(S,p))&&n0-n<Math.PI*LRO*LRO+70)return[x,z];no.push([x,z]);}
  return null;}
 function lairBuild(m,r,pk){const q=lairSpot(m,r,pk);if(!q)return false;const R=m.regions[r],W=m.W,cx=R.ox+Math.floor(q[0])+0.5,cz=R.oz+Math.floor(q[1])+0.5,I=(x,z)=>z*W+x,Rn=rng(6100+r*17);
  const kill=(X,Z)=>{for(let b=0;b<4;b++)for(let a=0;a<4;a++){const x=X-a,z=Z-b;if(x<0||z<0)continue;const o=m.obj[I(x,z)];if(!o)continue;const f=o.t==="m"?o.f||1:o.t==="house2"?2:0;if(f&&a<f&&b<f){for(let j=0;j<f;j++)for(let i=0;i<f;i++)m.obj[I(x+i,z+j)]=null;return;}}m.obj[I(X,Z)]=null;};
  const open=(x,z)=>{const k=I(x,z);if(m.lm[k])return;kill(x,z);if(m.g[k]===GR||m.g[k]===GW||m.g[k]===GB)m.g[k]=G0;const D=SHPD[r];if(D)D[(z-R.oz)*N+x-R.ox]=0;};
  // giriş: açık alana giden en kısa yön (güney ve yanlar yeğlenir, kamera içeriyi görsün)
  const ow=blk=>owR(m,r,blk);
  const V=ow((x,z)=>Math.hypot(x+0.5-cx,z+0.5-cz)<LRO+0.4);let ba=Math.PI/2,bl=1e9;
  for(let k=0;k<32;k++){const a=k/32*6.283,s=Math.sin(a);if(s<-0.55)continue;for(let d=LRO;d<24;d+=0.5){const x=Math.floor(cx+Math.cos(a)*d),z=Math.floor(cz+Math.sin(a)*d);if(x<R.ox+2||z<R.oz+2||x>=R.ox+N-2||z>=R.oz+N-2||secW(r,x+0.5,z+0.5)!==1)break;if(V[I(x,z)]&&V[I(x+1,z)]&&V[I(x,z+1)]){const c=d-s*2.2;if(c<bl){bl=c;ba=a;}break;}}}
  // alan ve giriş yolu açılır
  for(let b=-8;b<=8;b++)for(let a=-8;a<=8;a++)if(Math.hypot(a,b)<=LRO+0.4)open(Math.floor(cx)+a,Math.floor(cz)+b);
  const ux=Math.cos(ba),uz=Math.sin(ba);for(let d=LRI-1;d<24;d+=0.4){const x=cx+ux*d,z=cz+uz*d;for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++)if(Math.hypot(a,b)<=1.7){const X=Math.floor(x)+a,Z=Math.floor(z)+b;if(X>R.ox+1&&Z>R.oz+1&&X<R.ox+N-2&&Z<R.oz+N-2&&secW(r,X+0.5,Z+0.5)===1){const o=m.obj[I(X,Z)];if(!(o&&(o.gate||o.k==="wall"||o.k==="wallR")))open(X,Z);}}if(d>LRO+1&&V[I(Math.floor(x),Math.floor(z))])break;}
  // çember: arkası yüksek, önü alçak kaya; girişte iki meşale
  const put=(x,z,k,o)=>{const i=I(Math.floor(x),Math.floor(z));if(m.obj[i]||m.lm[i])return;m.obj[i]=Object.assign({t:"x12",k,x,z,s:Rn(),r},o||{});};
  const occ=(x,z)=>{const i=I(Math.floor(x),Math.floor(z));if(!m.obj[i]&&!m.lm[i])m.obj[i]={t:"occ"};};
  for(let i=DECO.length-1;i>=0;i--)if(Math.hypot(DECO[i].x-cx,DECO[i].z-cz)<LRO+0.8)DECO.splice(i,1);
  const px=-uz,pz=ux;for(const s of[-1,1])put(cx+ux*(LRO+0.1)+px*s*2.3,cz+uz*(LRO+0.1)+pz*s*2.3,"inmes");
  put(cx,cz-LRI+0.9,"inark",{i:r});for(let a=-2;a<=2;a++)for(let b=0;b<=1;b++)occ(cx+a,cz-LRI+0.9-b);
  for(let b=-8;b<=8;b++)for(let a=-8;a<=8;a++){const x=Math.floor(cx)+a+0.5,z=Math.floor(cz)+b+0.5,d=Math.hypot(x-cx,z-cz);if(d<LRI||d>LRO)continue;const f=(x-cx)*ux+(z-cz)*uz,g=Math.abs((x-cx)*px+(z-cz)*pz);if(f>0&&g<2.0)continue;put(x,z,"inkaya",{h:(z-cz)<-1?1.5+Rn()*1.1:(z-cz)<2.5?0.9+Rn()*0.6:0.5+Rn()*0.25,i:r,v:Math.floor(Rn()*100)});}
  // yerde ganimet ve kemikler: kenarlarda, ortası dövüş için boş
  const kn=[["bone","skull","bone"],["shard","column","bone"],["stones","bone","crys"],["log","bone","bush"],["bone","stones","skull"]][r];
  for(let k=0;k<16;k++){const a=Rn()*6.283,d=3.4+Rn()*1.7;DECO.push({x:cx+Math.cos(a)*d,z:cz+Math.sin(a)*d,k:D12[kn[k%3]]?kn[k%3]:"bone",s:Rn(),r});}
  for(const s of[-1,1])for(let k=0;k<3;k++)DECO.push({x:cx+ux*(LRO+1.2+k*0.9)+px*s*(1.5+Rn()*0.4),z:cz+uz*(LRO+1.2+k*0.9)+pz*s*(1.5+Rn()*0.4),k:k%2?"skull":"bone",s:Rn(),r});
  LAIR[r]={x:cx,z:cz,a:ba,ux,uz,pk};return true;}
 // ---- dar yerler genişletilir: kamplar rahat sığsın [x,z,yarıçap] (bölge içi) ----
 const CARVE=[[[59,35,5.5],[58,41,5.5],[59,27,5],[52,36,5],[45,60,4],[59,19,6],[60,10,6],[51,5,5],[58,5,5]],
  [[44,8,6],[52,6,5],[36,5,4.5],[61,14,5],[61,23,4],[30,26,3]],
  [[60,26,5.5],[60,32,5],[58,9,6],[50,6,4.5],[47,27,4],[49,50,5]],[[9,13,6],[16,11,6],[22,13,4.5],[40,22,5]],[]];
 function carve(m,r){const R=m.regions[r],W=m.W,D=SHPD[r],L=LAIR[r];for(const[cx,cz,rr]of CARVE[r])for(let z=Math.floor(cz-rr);z<=cz+rr;z++)for(let x=Math.floor(cx-rr);x<=cx+rr;x++){if(Math.hypot(x+0.5-cx,z+0.5-cz)>rr+Math.sin(x*1.7+z*2.3)*0.5||x<3||z<3||x>=N-3||z>=N-3)continue;const X=R.ox+x,Z=R.oz+z,k=Z*W+X;
   if(m.lm[k]||L&&Math.hypot(X+0.5-L.x,Z+0.5-L.z)<LRO+1.2)continue;const o=m.obj[k];if(o){if(o.t!=="m"||(o.f||1)>1)continue;m.obj[k]=null;}if(m.g[k]===GR||m.g[k]===GW)m.g[k]=G0;if(D)D[z*N+x]=0;}}
 genWorld=(o=>function(){const m=o();if(!BIGM)return m;const old=MAP;MAP=m;for(let r=0;r<5;r++)try{for(const[o1,pk]of[[7.1,1],[7.1,0.75],[6.6,0.7],[6.6,0.5],[6.1,0.5],[6.1,0.3]]){LRO=o1;LRI=o1-1.45;if(lairBuild(m,r,pk))break;}if(LAIR[r])Object.assign(LAIR[r],{ri:LRI,ro:LRO});else console.warn("in yeri yok",r);}catch(e){console.warn("in",r,e);}LRO=7.1;LRI=5.65;for(let r=0;r<5;r++)try{carve(m,r);}catch(e){console.warn('genislet',r,e);}MAP=old;return m;})(genWorld);

 // ---- şekiller ----
 const IC=[["#b98552","#9a6b3e"],["#c89a5c","#a47a44"],["#f2f6f8","#cfdbe2"],["#66745a","#4d5a45"],["#8a929c","#6c747e"]].map(a=>a.map(hex)),SN=hex("#f6fafd"),ICE=["#a8e0ff","#6cc0f0","#d8f4ff"].map(hex);window.__IC=IC;
 const spike=(mb,x,y,z,r,h,tx,tz,c)=>{mb.xf(M4.chain(M4.T(x,y,z),M4.Rx(tx),M4.Rz(tz)));mb.cyl(0,0,0,r,r*0.85,h*0.7,6,c);mb.cyl(0,h*0.7,0,r*0.85,0,h*0.45,6,mulc(c,1.12));mb.xf(null);};
 B12.inkaya=function(mb,o){const c=IC[o.i][o.v%2];rockMesh(mb,o.x,-0.15,o.z,0.78,o.h+0.15,0.72,c,o.v,o.i===4&&o.h>0.8?SN:null,5,8,false);
  if(o.i===2&&o.v%4===0)spike(mb,o.x+0.2,0,o.z+0.35,0.17,0.8+o.h*0.4,0.25,(o.s-0.5)*0.8,ICE[o.v%3]);
  if(o.i===3&&o.v%2)for(let k=0;k<4;k++)mb.cyl(o.x-0.3+k*0.2,0,o.z+0.3-(k%2)*0.2,0.03,0.02,o.h+0.5+(k%3)*0.25,4,K12.leaf);
  if(o.i===0&&o.v%5===0){mb.xf(M4.chain(M4.T(o.x,o.h*0.8,o.z+0.2),M4.Rz((o.s-0.5)*0.9)));mb.cyl(0,0,0,0.07,0.02,0.9,5,K12.bone);mb.xf(null);}};
 B12.inmes=function(mb,o){const{x,z}=o;rock12(mb,x,z,0.3,0.24,3);mb.cyl(x,0,z,0.08,0.06,1.75,6,K12.woodD);mb.cyl(x,1.65,z,0.1,0.2,0.2,8,K12.wood,true,0,K12.dark);mb.cyl(x,1.85,z,0.17,0,0.6,7,K12.fire,false,1);mb.cyl(x+0.05,1.85,z+0.07,0.1,0,0.38,6,K12.fire2,false,1);
  mb.xf(M4.T(x,1.25,z+0.13));mb.smooth=true;mb.sph(0,0,0,0.15,0.15,0.12,K12.bone,5,8);for(const s of[-1,1])mb.sph(s*0.055,0.02,0.1,0.035,0.04,0.03,K12.dark,4,5);mb.smooth=false;mb.xf(null);};
 B12.inark=function(mb,o){const{x,z,i}=o,c=IC[i];
  if(i===0||i===4){// mağara ağzı
   const s=i===4?SN:null;for(const[a,b,rx,ry,v]of[[-2.1,0.1,1.05,2.0,3],[2.1,0.1,1.05,2.2,8],[-1.2,-0.6,1.3,3.0,12],[1.2,-0.6,1.35,3.3,17],[0,-0.8,1.4,3.7,23]])rockMesh(mb,x+a,-0.1,z+b,rx,ry,rx*0.8,c[v%2],v,s,6,9,false);
   mb.box(x-1.05,0,z+0.2,x+1.05,1.7,z+0.42,K12.dark,K12.dark);mb.xf(M4.chain(M4.T(x,1.6,z+0.2),M4.Rx(Math.PI/2)));mb.cyl(0,0,0,1.05,1.05,0.22,14,K12.dark,true,0,K12.dark);mb.xf(null);
   for(let k=0;k<7;k++){const a=Math.PI*(k+0.5)/7;rockMesh(mb,x+Math.cos(a)*1.3,Math.sin(a)*1.5+0.7*Math.sin(a),z+0.42,0.4,0.42,0.36,c[k%2],k*7+3,s,4,7,false);}
   if(i===4)for(let k=0;k<6;k++){const u=-0.85+k*0.34;mb.xf(M4.chain(M4.T(x+u,2.35-Math.abs(u)*0.35,z+0.55),M4.Rx(Math.PI)));mb.cyl(0,0,0,0.09,0,0.5+(k%3)*0.22,5,ICE[k%3]);mb.xf(null);}
   else for(let k=0;k<6;k++){const u=-0.8+k*0.32;mb.xf(M4.chain(M4.T(x+u,2.35-Math.abs(u)*0.35,z+0.55),M4.Rx(Math.PI)));mb.cyl(0,0,0,0.075,0,0.38,5,K12.bone);mb.xf(null);}// diş gibi kemikler
   for(const q of[-1,1]){mb.box(x+q*0.32-0.1,0.85,z+0.42,x+q*0.32+0.1,0.97,z+0.46,hex(i?"#8fe0ff":"#ffb030"),hex(i?"#8fe0ff":"#ffb030"),null,1);}}// karanlıkta iki göz
  else if(i===1){// yıkık tapınak kapısı
   const s=K12.stone;mb.bbox(x-2.6,-0.05,z-0.9,x+2.6,0.28,z+0.7,0.05,s[0],s[1],s[2]);for(const q of[-1,1]){mb.bbox(x+q*1.35-0.38,0.28,z-0.5,x+q*1.35+0.38,3.0,z+0.3,0.05,s[0],s[1],s[2],2,0.04);mb.bbox(x+q*1.35-0.46,2.1,z-0.56,x+q*1.35+0.46,2.3,z+0.38,0.03,K12.teal,K12.tealD,K12.tealD);mb.cyl(x+q*2.3,0.28,z,0.27,0.24,q<0?1.2:2.1,10,s[0],true,0,s[1]);}
   mb.xf(M4.chain(M4.T(x,3.1,z-0.1),M4.Rz(0.07)));mb.bbox(-1.95,-0.1,-0.45,1.75,0.45,0.42,0.05,s[0],s[1],s[2],2);mb.box(-0.3,0,0.42,0.3,0.36,0.5,K12.gold,K12.gold);mb.xf(null);mb.box(x-0.97,0.28,z-0.35,x+0.97,3.0,z-0.2,K12.dark,K12.dark);
   mb.smooth=true;mb.sph(x-1.9,-0.2,z+0.6,1.4,0.6,0.8,K12.sand,6,12,0,true);mb.sph(x+1.7,-0.2,z+0.7,1.2,0.45,0.7,K12.sandD,6,12,0,true);mb.smooth=false;}
  else if(i===2){for(const[a,b,rx,ry,v]of[[-1.9,0,1.0,1.4,3],[1.9,0,1.0,1.6,8],[0,-0.6,1.7,1.8,12]])rockMesh(mb,x+a,-0.1,z+b,rx,ry,rx*0.8,c[v%2],v,SN,6,9,false);
   for(const[a,b,r,h,tx,tz,k]of[[0,-0.3,0.42,3.4,0,0.05,0],[-0.75,-0.1,0.32,2.5,0.05,0.3,1],[0.8,-0.15,0.34,2.8,0.04,-0.26,2],[-1.5,0.25,0.24,1.7,0.15,0.5,2],[1.55,0.3,0.25,1.9,0.15,-0.45,1],[0.2,0.5,0.2,1.2,0.3,-0.1,0],[-2.3,0.4,0.16,1.0,0.2,0.6,0]])spike(mb,x+a,0.2,z+b,r,h,tx,tz,ICE[k]);}
  else{// saz kapısı: yosunlu taş ve dev sazlar
   for(const[a,b,rx,ry,v]of[[-2.1,0,0.95,1.9,3],[2.1,0,0.95,2.2,8],[-0.9,-0.7,1.1,2.3,12],[1.0,-0.7,1.1,2.6,17]])rockMesh(mb,x+a,-0.1,z+b,rx,ry,rx*0.8,c[v%2],v,null,6,9,false);
   mb.smooth=true;mb.sph(x,0.0,z+0.7,1.7,0.07,0.8,hex("#2c5a50"),5,14,0,true);mb.smooth=false;
   const Rn=rng(515);for(let k=0;k<26;k++){const a=(Rn()-0.5)*5,b=Rn()*0.9-0.2,h=1.6+Rn()*1.6;mb.xf(M4.chain(M4.T(x+a,0,z+b),M4.Rz((Rn()-0.5)*0.35)));mb.cyl(0,0,0,0.035,0.02,h,4,k%2?K12.leaf:K12.leafD);if(k%3===0)mb.cyl(0,h*0.86,0,0.07,0.07,0.34,6,K12.woodD);mb.xf(null);}}};

 // ---- kamplar: bölgenin kendi yaratıkları; tapınağa en yakın 3. bölüm kampı bekçi olur; elitler kampta değil ----
 const GRD=["guard","clay","salt","clay","guard"];
 const inLair=(r,x,z,d)=>LAIR[r]&&Math.hypot(LAIR[r].x-x,LAIR[r].z-z)<d;
 // ---- her yaratığın kendi bölgesi: bölüm yürüme mesafesine göre yaratık sayısı kadar parçaya ayrılır, arada boş şerit kalır ----
 // Uruşa'nın güneybatısı: nehirle evler arasında sıkışan akbabalara yer açılır (üç ev ve ortadaki palmiyeler kalkar)
 genWorld=(o=>function(){const m=o();if(!BIGM)return m;for(const[x,z]of[[13,46],[13,50],[13,54]]){const k=z*m.W+x,b=m.obj[k];if(b&&b.t==="m"&&b.f===3)for(let j=0;j<3;j++)for(let i=0;i<3;i++)m.obj[k+j*m.W+i]=null;}for(let z=49;z<=56;z++)for(let x=12;x<=20;x++){const b=m.obj[z*m.W+x];if(b&&b.t==="m"&&b.k==="palm")m.obj[z*m.W+x]=null;}return m;})(genWorld);
 const ZT=[[["cakal","akbaba"],["balcik","kup"],["engerek"]],[["akrep","solucan"],["haydut"],["kum_ruhu","mumya"]],[["kertenkele","yengec"],["yarasa","kirpi"],["tuz_kristali"]],[["timsah","kurbaga"],["cadi","sivrisinek"],["hayalet"]],[["kurt","keci"],["totem","baykus"],["kaya_devi"]]];
 const ZN=[];// [bölge] → [{t,s,x,z,camps:[[x,z]..]}]
 function zones(r){const R=MAP.regions[r],L=R.L,ox=R.ox,oz=R.oz,wk=(x,z,s)=>r?wkR(r,x,z,s):wk12(x,z,s),A=[],add=(x,z,d)=>A.push([x,z,d]);
  if(r){for(const[k,d]of[["puz",5.2],["seal",5],["trez",4],["tg",7],["find1",4.4],["def",6]]){const p=ptR(r,k);add(p.x,p.z,d);}for(const g of RG[r].G)add(g.x,g.z,3.8);}
  else{for(const[k,d]of[["well",4.8],["seal",5],["trez",4],["cart",4]])add(PL12[k].x,PL12[k].z,d);for(const g of SGATE)add(g.x,g.z,3.8);add(SHR.x,SHR.z,13.5);}
  for(const c of EXT[r].chest)add(ox+c.x,oz+c.z,3.2);add(ox+EXT[r].big.x,oz+EXT[r].big.z,5.8);if(LAIR[r]){add(LAIR[r].x,LAIR[r].z,LRO+2.6);add(LAIR[r].x+LAIR[r].ux*(LRO+2),LAIR[r].z+LAIR[r].uz*(LRO+2),4.5);}
  for(const p of MAP.passes)if(p.a===r||p.a===r-1){add(p.x,p.z,7);if(p.a===r){const d={E:[-1,0],W:[1,0],S:[0,-1],N:[0,1]}[p.dir];add(p.x+d[0]*4.5,p.z+d[1]*4.5,8);}else add(p.x,p.z,10);}
  {const sp=regSpots(r);if(sp&&sp.boss)add(sp.boss.x,sp.boss.z,11);if(r&&sp&&sp.tg)add(sp.tg.x,sp.tg.z,8);}// muhafızın (tapınak önü) ve tablet bekçisinin doğduğu yer
  if(r===3)add(ox+39,oz+59,6);// inin arkasındaki köşe
  const D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),clr=(x,z)=>A.every(q=>Math.hypot(q[0]-x,q[1]-z)>q[2])&&!(x>L.x-2&&x<L.x+L.F+2&&z>L.y-2&&z<L.y+L.F+3);
  const out=[];
  for(let s=0;s<3;s++){const T=ZT[r][s],W=new Map(),key=(x,z)=>z*1000+x;for(let z=oz+2;z<oz+N-2;z++)for(let x=ox+2;x<ox+N-2;x++)if(walk(x,z)&&(r?secR(r,x+0.5,z+0.5):secAt(x+0.5,z+0.5))===s)W.set(key(x,z),1);
   const bfs=st=>{const d=new Map([[key(...st),0]]),q=[st];for(let i=0;i<q.length;i++){const[x,z]=q[i],v=d.get(key(x,z));for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=key(x+a,z+b);if(!W.has(k)||d.has(k))continue;d.set(k,v+1);q.push([x+a,z+b]);}}return d;};
   const near=(x,z)=>{let b=null,bd=1e9;for(const k of W.keys()){const X=k%1000,Z=(k-X)/1000,d=Math.hypot(X-x,Z-z);if(d<bd){bd=d;b=[X,Z];}}return b;};
   // komşu bölümün sınırına yapışmaz
   const edge=(x,z)=>{for(let k=0;k<12;k++){const a=k/12*6.283,X=x+Math.cos(a)*3.6,Z=z+Math.sin(a)*3.6;if(X>ox+1&&Z>oz+1&&X<ox+N-1&&Z<oz+N-1&&(r?secR(r,X,Z):secAt(X,Z))!==s)return false;}return true;};
   let C=[];for(const k of W.keys()){const x=k%1000,z=(k-x)/1000;if(wk(x+0.5,z+0.5,s)&&clr(x+0.5,z+0.5)&&edge(x+0.5,z+0.5))C.push([x+0.5,z+0.5]);}
   // kuytu ve köşe yok: çevresindeki 5 adımın çoğu açık alan olmalı, dört yandan en az üçü ferah
   const opn=(x,z)=>{let a=0,n=0;for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){if(i*i+j*j>25)continue;n++;if(walk(Math.floor(x)+i,Math.floor(z)+j))a++;}let y=0;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){let k=1;while(k<=6&&walk(Math.floor(x)+i*k,Math.floor(z)+j*k))k++;if(k>5)y++;}return y>=3?a/n:a/n-0.25;};
   for(const c of C)c.o=opn(c[0],c[1]);const all0=C;for(const lim of[0.8,0.74,0.68,0.6,0.5]){C=all0.filter(c=>c.o>=lim);if(C.length>=(T.length>1?230:200))break;}
   // (tapınak muhafızları aşağıda, en son yerleşir)
   const pA=s===1?(r?ptR(r,"camp"):PL12.camp):s===0?(r?ptR(r,"nest"):PL12.nest):(r?ptR(r,"find2"):PL12.grave);
   let main=near(pA.x,pA.z),dA=bfs(main);// ayrık cep başlangıç olduysa en geniş alana geç
   if(dA.size<W.size*0.4){let best=dA;for(let k=0;k<C.length;k+=17){const d=bfs([Math.floor(C[k][0]),Math.floor(C[k][1])]);if(d.size>best.size){best=d;main=[Math.floor(C[k][0]),Math.floor(C[k][1])];}}dA=best;}
   const g=(d,c)=>d.get(key(Math.floor(c[0]),Math.floor(c[1])));C=C.filter(c=>g(dA,c)!==undefined);if(!C.length)continue;
   const done=T.length>1?duo(C,r||s!==1?4:3,T.some(k=>k==='kum_ruhu'||ETYPE[k].hp>250)?10.5:8.5,r||s!==1?13:18):[7.4,6.8,6.2,5.6].map(sp=>pick(C,7,sp)).sort((a,b)=>b.camps.length-a.camps.length).slice(0,1);
   if(done.length>1){const m=z=>Math.min(...z.camps.concat([[z.x,z.z]]).map(q=>D(q,[pA.x,pA.z])));if(m(done[1])<m(done[0]))done.reverse();}
   // Uruşa: balçık eliti geçidin ağzında değil, kendi kamplarının arasındaki açıklıkta
   if(!r&&s===1&&done[0]){const z=done[0],Y=done[1]?done[1].camps:[],m=z.camps.reduce((a,c)=>[a[0]+c[0]/z.camps.length,a[1]+c[1]/z.camps.length],[0,0]);let b=null,bd=1e9;for(const q of all0){if(q.o<0.45||q[0]>57.5||D(q,[61.5,34])<11.5||z.camps.some(c=>D(c,q)<3.4)||Y.some(c=>D(c,q)<7.5))continue;const d=D(q,m);if(d<bd){bd=d;b=q;}}if(b){z.x=b[0];z.z=b[1];}}
   done.forEach((z,i)=>{if(z.camps.length)out.push(Object.assign({t:T[i],s},z));});
   // tapınak muhafızları en son: tapınağa yakın, öbür yaratıklardan uzak boş yere
   if(s===2){const tp=[L.x+L.F/2,L.y+L.F/2],sp=regSpots(r),bs=sp&&sp.boss?[sp.boss.x,sp.boss.z]:null,A2=A.filter(q=>!(bs&&q[0]===bs[0]&&q[1]===bs[1])),K=[];
    for(const k of W.keys()){const x=k%1000,z=(k-x)/1000,q=[x+0.5,z+0.5];if(!wk(q[0],q[1],s)||A2.some(a=>D(a,q)<=Math.min(a[2],7))||bs&&D(q,bs)<8.5||D(q,tp)>26||q[1]<L.y+L.F*0.4||opn(q[0],q[1])<0.55||g(dA,q)===undefined)continue;K.push(q);}
    K.sort((a,b)=>D(a,tp)-D(b,tp));let put=null;
    // yer yoksa bölgenin tapınağa en yakın kampı muhafızlara bırakılır (en az 3 kamp kalır)
    for(let cut=0;cut<4&&!put;cut++){const O=out.filter(z=>z.s===2).flatMap(z=>z.camps.concat([[z.x,z.z]]));for(const gp of[8.5,7.5,6.8]){const c=K.find(q=>O.every(w=>D(w,q)>=gp));if(c){put=c;break;}}
     if(!put){const Z=out.filter(z=>z.s===2&&z.camps.length>3).sort((a,b)=>b.camps.length-a.camps.length)[0];if(!Z)break;Z.camps.sort((a,b)=>D(a,tp)-D(b,tp)).shift();}}
    if(put)out.push({t:GRD[r],s,x:put[0],z:put[1],g:1,camps:[put]});}}
  // Uruşa'nın ilk iki sürüsü elle: akbabalar açılan meydanda, nehir kıyısına ve ev arkasına kaçmaz
  if(!r)for(const[n,x,z,c]of[["akbaba",14.5,48.5,[[15.5,42.5],[19.5,45.5],[15.5,54.5],[14.5,35.5]]],["cakal",29.5,56.5,[[25.5,52.5],[35.5,55.5],[21.5,58.5],[41.5,57.5]]]]){const q=out.find(q=>q.t===n);if(q&&[[x,z],...c].every(p=>walk(Math.floor(p[0]),Math.floor(p[1])))){q.x=x;q.z=z;q.camps=c;}}
  return out;
  // iki yaratık: birbirinden en uzak, kendi içinde en toplu iki küme aranır
  function duo(C,mx,gp,rng0){const st=Math.max(1,C.length/46),S=[];for(let k=0;k<C.length;k+=st)S.push(C[Math.floor(k)]);const O=S.map(e=>C.map(q=>[D(q,e),q]).filter(q=>q[0]>=5.6&&q[0]<rng0).sort((a,b)=>a[0]-b[0]));
   const grab=(i,f,sp)=>{const o=[];for(const[d,q]of O[i]){if(o.length>=mx)break;if(D(q,f)<d+4)continue;if(o.every(w=>D(w,q)>=sp))o.push(q);}return o;};
   let best=null,bs=-1e9;for(const sp of[7.2,6.2]){for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){if(D(S[i],S[j])<11)continue;const a=grab(i,S[j],sp),b=grab(j,S[i],sp);if(!a.length||!b.length)continue;
     let m=99,w=0;const A1=a.concat([S[i]]),B1=b.concat([S[j]]);for(const p of A1)for(const q of B1)m=Math.min(m,D(p,q));for(const p of a)w+=D(p,S[i]);for(const p of b)w+=D(p,S[j]);
     const s=(a.length+b.length)*70+Math.min(a.length,b.length)*90+Math.min(m,16)*8-Math.max(0,gp-m)*60-w*1.2;if(s>bs){bs=s;best=[{x:S[i][0],z:S[i][1],camps:a},{x:S[j][0],z:S[j][1],camps:b}];}}
    if(best&&best.every(z=>z.camps.length>=mx))break;}
   // eksik kalan yaratığa, öbüründen uzak boş yerlerden kamp eklenir
   if(best)best.forEach((z,i)=>{const e=[z.x,z.z],y=best[1-i],Y=y.camps.concat([[y.x,y.z]]);for(const q of C.slice().sort((a,b)=>D(a,e)-D(b,e))){if(z.camps.length>=mx)break;if(D(q,e)>=5.6&&D(q,e)<rng0+1.5&&z.camps.every(w=>D(w,q)>=6.4)&&Y.every(w=>D(w,q)>=gp))z.camps.push(q);}});
   return best||[pick(C,4,6)];}
  // elit parçanın ortasında, kamplar onun çevresinde
  function pick(c,n,sp){let e=null,bs=1e18;const S=c.length>160?c.filter((_,i)=>i%Math.ceil(c.length/160)===0):c;for(const q of S){let m=0;for(const w of S)m+=D(q,w);if(m<bs){bs=m;e=q;}}
   if(!e)return{x:0,z:0,camps:[]};const o=c.map(q=>[D(q,e),q]).filter(q=>q[0]>=5.6&&q[0]<17).sort((a,b)=>a[0]-b[0]),camps=[];for(const[,q]of o){if(camps.length>=n)break;if(camps.every(w=>D(w,q)>=sp))camps.push(q);}return{x:e[0],z:e[1],camps};}}
 window.zones12=zones;window.ZN12=ZN;
 campsR=(o=>function(r){if(!BIGM)return o(r);const out=[];for(const z of ZN[r]=zones(r))for(const c of z.camps)out.push({s:z.s,t:z.t,x:c[0],z:c[1],el:0,n:z.g?5:Math.max(5,Math.min(7,Math.ceil(20/z.camps.length)))});return out;})(campsR);
 const EL_SZ=t=>{const h=M3.H["n/"+t]||1.7,w={cakal:1.05,akrep:1.1,kertenkele:1.4,timsah:1.7,kurt:1.15,balcik:1.05,yarasa:1.4,engerek:1.2,yengec:0.95,kurbaga:1.1,akbaba:1.25,baykus:1.15,sivrisinek:0.95}[t]||0;return Math.max(h,w);};
 function mkMid(r){const S=LAIR[r],M=MIDS[r],T0=ETYPE[REG0[r].slice().sort((a,b)=>ETYPE[b].hp-ETYPE[a].hp)[0]];const hp=r?Math.round(T0.hp*Math.pow(4,r)*100*[1,0.3,0.18,0.09,0.05][r]*0.5):1500,dmg=r?Math.round(T0.dmg*Math.pow(2.2,r)*3.8*0.55*RDM[r]*0.7):38;
  const x=S.x,z=S.z-0.8,left=(MIDT[r]-Date.now())/1000,dead=left>1;return{t:M.t,r,s12:1,mid:true,lv:r?RG[r].lv[1]+7:8,camp:{x,z,field:null,id:-1},hx:x,hz:z,x,z,yaw:Math.PI/2-S.a,tYaw:Math.PI/2-S.a,spd:0,phase:0,hpMax:hp,hp:dead?0:hp,dmg,state:dead?"dead":"idle",cd:1,atk:0,hitDone:false,dead:dead?99:0,respawn:dead?left:0,flash:0,wander:99,wx:x,wz:z,seed:2,showHp:0,sc:1,elite:false};}
 window.mkMid12=r=>mkMid(r);try{const v=JSON.parse(localStorage.getItem("arin_mid")||"null");if(Array.isArray(v))v.forEach((q,i)=>{if(i<5&&q>Date.now()&&q<Date.now()+7e5)MIDT[i]=q;});}catch(e){}
 setupSpecials=(o=>function(){if(BIGM){CAMP12.length=0;for(const z of ZN[0]=zones(0))for(const c of z.camps)CAMP12.push([z.s,z.t,c[0],c[1],0,z.g?5:Math.max(5,Math.min(7,Math.ceil(20/z.camps.length)))]);}o();if(!BIGM)return;
  for(let r=0;r<5;r++){const all=ENEMIES.concat(r?LOCKR:LOCK12).filter(e=>e.r===r&&!e.boss&&!e.tg);for(const e of all)e.elite=false;
   const push=(e,s)=>{(s<opW(r)?ENEMIES:r?LOCKR:LOCK12).push(e);};
   // her yaratığın bir eliti: kendi bölgesinin ortasında
   for(const z of ZN[r]||[]){if(z.g||!z.camps.length)continue;const camp={x:z.x,z:z.z,field:null,s:z.s,id:-1},e=r?mkR(r,z.t,z.s,z.x,z.z,camp,true):mk12(z.t,z.s,z.x,z.z,camp,true);e.sc=Math.max(1.5,Math.min(2.4,3.0/EL_SZ(z.t)));
    e.nb=[...new Set(all.filter(q=>q.t===z.t&&q.s12===z.s).map(q=>q.camp))].sort((a,b)=>Math.hypot(a.x-z.x,a.z-z.z)-Math.hypot(b.x-z.x,b.z-z.z)).slice(0,2);push(e,z.s);}
   }
  window.__inler=LAIR;window.__zones=ZN;})(setupSpecials);
 // dövüşe girmiş muhafız / bekçi / orta boss: Arin onu bırakıp küçük yaratıklara dönmez
 window.BIGF=()=>{let b=null,bd=15;for(const e of ENEMIES){if(!(e.boss||e.tg||e.mid)||(e.state!=="chase"&&e.state!=="attack")||e.rise>0)continue;const d=Math.hypot(e.x-P.x,e.z-P.z);if(d<bd){bd=d;b=e;}}return b;};
 // elite vurulunca iki yanındaki kamptan birer yaratık yardıma gelir
 damageEnemy=(o=>function(e,amt,crit,op){const was=e&&(e.state==="idle"||e.state==="return");
  if(e&&e.t==="yengec"&&e.hp>e.hpMax*0.5)amt=Math.max(1,Math.round(amt*0.6));
  const r=o(e,amt,crit,op);
  if(was&&e.nb&&e.state!=="dead")for(const c of e.nb){let b=null,bd=12;for(const q of ENEMIES)if(q.camp===c&&q.state==="idle"&&!(q.rise>0)){const d=Math.hypot(q.x-e.x,q.z-e.z);if(d<bd){bd=d;b=q;}}if(b)b.state="chase";}
  return r;})(damageEnemy);
 // büyük muhafız ve tablet bekçisi eski türlerin gücüyle doğar (tür listesi değişti)
 const oldReg=o=>function(r){const k=REGION_EN[r];if(REG0[r])REGION_EN[r]=REG0[r];try{return o.apply(this,arguments);}finally{REGION_EN[r]=k;}};
 spawnGuardian=oldReg(spawnGuardian);spawnTGuard=oldReg(spawnTGuard);

 // ---- boss vuruşları: mühür büyüdü, daha uzağa iner; uyarı süresi aynı ----
 BOSSA=window.BOSSA=(o=>function(e){if(!e.boss&&!e.mid)return o(e);const T=ETYPE[e.t],M=e.mid?MIDS[e.r]:null,rg=e.mid?T.range:T.range;o(e);const s=e.an%3===0;
  if(s)e.aim={x:e.x,z:e.z,r:e.mid?3.6*M.k:rg+3.1,k:1.5,s:1};
  else{const dx=P.x-e.x,dz=P.z-e.z,l=Math.hypot(dx,dz)||1,m=Math.min(l,e.mid?T.range+0.8:rg+2.2);e.aim={x:e.x+dx/l*m,z:e.z+dz/l*m,r:e.mid?1.55*M.k:1.95,k:1};}
  if(e.mid&&e.enr)e.aw*=0.8;})(window.BOSSA);
 // ---- orta boss: can çubuğu, öfke, kamera ----
 const midNear=d=>{for(const e of ENEMIES)if(e.mid&&e.state!=="dead"&&Math.hypot(e.x-P.x,e.z-P.z)<d&&LAIR[e.r]&&Math.hypot(LAIR[e.r].x-P.x,LAIR[e.r].z-P.z)<(e.state==="idle"?LRI+0.8:14))return e;return null;};
 updBossBar=(o=>function(){o();if(invOpen||bossEl.style.opacity==="1")return;const e=midNear(11);if(!e)return;bossEl.style.opacity=1;bossEl.querySelector("b").textContent=__T("Sv ")+mobLv(e)+" · "+ETYPE[e.t].name;bossEl.querySelector("i").style.width=(e.hp/e.hpMax*100)+"%";})(updBossBar);
 const spd0=MIDS.map(m=>ETYPE[m.t].speed);
 updCombat=(o=>function(dt){for(const e of ENEMIES){if(!e.mid)continue;if(e.state==="dead"||e.state==="idle"||e.state==="ret2"){if(e.enr){e.enr=false;ETYPE[e.t].speed=spd0[e.r];}}
   else if(!e.enr&&e.hp<e.hpMax*0.4){e.enr=true;ETYPE[e.t].speed=spd0[e.r]*1.3;banner(ETYPE[e.t].name+L2(" öfkelendi!"," is enraged!"),L2("Artık daha hızlı saldırıyor","It attacks faster now"));riseMid(e);}
   if(!e.met&&e.state!=="dead"&&Math.hypot(e.x-P.x,e.z-P.z)<LRI+1){e.met=1;banner(ETYPE[e.t].name,L2("İnine girdin · Vurmadan saldırmaz","You entered its lair · It won't strike first"));}}
  o(dt);})(updCombat);
 const riseMid=e=>{FX.push({k:"ring",x:e.x,y:0.08,z:e.z,t:0,life:0.8,r0:0.5,r1:5,col:"255,90,60"});spr(KC.rune,e.x,0.1,e.z,1,4,1.2,{m:"gr",col:"255,70,40",vr:1.2,h:0.6});vib([30,40,30]);};
 let CM=1;camZ=(o=>function(){let t=1;for(const e of ENEMIES)if((e.boss||e.mid)&&e.state!=="dead"&&e.state!=="idle"&&Math.hypot(e.x-P.x,e.z-P.z)<13){t=e.boss?1.26:1.16;break;}CM+=(t-CM)*Math.min(1,(dtLast||0.016)*1.8);return o()*CM;})(camZ);
 // ---- ödül: altın, anahtar, ekipman; 10 dakikada bir geri gelir (oyun kapansa da sayar) ----
 const midGold=r=>Math.round(GOLD_BOSS[Math.min(4,r|0)]*0.35);
 goldFor=(o=>function(e){return e.mid?Math.round(midGold(e.r)*(0.95+Math.random()*0.1)):o(e);})(goldFor);goldEst=(o=>function(e){return e.mid?midGold(e.r):o(e);})(goldEst);
 gainXP=(o=>function(n,e){return o(e&&e.mid?n*4:n,e);})(gainXP);
 onKill=(o=>function(e){if(e.mid){const s=chCur(e.r);if(s&&s.k==="mid")CHN.p[e.r]++;}
  o(e);if(!e.mid)return;const r=e.r;e.respawn=600;e.enr=false;ETYPE[e.t].speed=spd0[r];e.met=0;MIDT[r]=Date.now()+6e5;try{localStorage.setItem("arin_mid",JSON.stringify(MIDT));}catch(x){}
  KEYS.k++;try{localStorage.setItem("arin_keys",JSON.stringify(KEYS));}catch(x){}
  const n=6*(TP_MUL[r]||1);TPC.n+=n;saveTP();updTP(true);if(Math.random()<0.6)setTimeout(()=>gearDrop(e.x+0.8,e.z,r),350);
  banner(ETYPE[e.t].name+L2(" yere serildi!"," defeated!"),L2("+1 anahtar · +"+n+" tablet parçası · 10 dakika sonra döner","+1 key · +"+n+" tablet fragments · returns in 10 minutes"));})(onKill);
 // ---- görev: "inindeki ... yere ser" ----
 chProg=(o=>function(r){const s=chCur(r);return s&&s.k==="mid"?[MAP&&!LAIR[r]?1:Math.min(1,CHN.p[r]),1]:o(r);})(chProg);
 {const S0=chTarget;chTarget=function(r){const s=chCur(r);if(!s||s.k!=="mid"||!MAP||!LAIR[r]||!HASW())return S0(r);const L=LAIR[r],t={x:L.x+L.ux*(LRI-2),z:L.z+L.uz*(LRI-2)};
   // duvarın öbür yanındaysa en yakın açık geçide yönlendir
   if(regionOf(P.x,P.z)!==r)return t;const a=secW(r,P.x,P.z);if(a===1)return t;const GS=(r?RG[r].G:SGATE).filter(g=>g.s<opW(r)),D=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z);let b=null,bd=1e9;for(const g of GS){if(!(g.a===a||g.b===a))continue;const d=D(g,P)+D(g,t)+((g.a===1||g.b===1)?0:30);if(d<bd){bd=d;b=g;}}return b&&D(b,P)>1.6?{x:b.x,z:b.z}:t;};}
 YGO.mid=1;
 // ---- yeni durum etkileri ----
 Object.assign(STE,{engerek:["zehir",0.28],kurbaga:["zehir",0.22],akrep_adam:["zehir",0.5],yilan:["zehir",0.35],mumya:["yavas",0.25],baykus:["yavas",0.22],keci:["yavas",0.15],ayi:["yavas",0.4]});
 damagePlayer=(o=>function(a){const h=PL.hp,e=window.__hb;o(a);if(e&&e.t==="sivrisinek"&&e.state!=="dead"&&PL.hp<h){e.hp=Math.min(e.hpMax,e.hp+Math.round(e.hpMax*0.08));e.showHp=4;addFloat(e.x,ETYPE[e.t].hpY,e.z,"+","#ff6a7a",false);}})(damagePlayer);
 // harita: inlere taç
 // ---- yakına gelince modeli hazırla ----
 setInterval(()=>{try{if(MAP&&CURR>=0&&CURR<5&&LAIR[CURR]&&opW(CURR)>1&&Math.hypot(P.x-LAIR[CURR].x,P.z-LAIR[CURR].z)<34)SK.want("l/"+MIDS[CURR].t);}catch(e){}},900);
}
