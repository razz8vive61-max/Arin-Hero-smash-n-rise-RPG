// ================= v12: büyük haritalar — her bölge 54×54 yerine 66×66 kare (alan yarı yarıya fazla) =================
// Bölge önce eski ölçüsünde kurulur, sonra araya sütun ve satırlar eklenerek esnetilir. Görev yerleri çevresiyle birlikte,
// bozulmadan kayar; duvarlar ve kapılar yeni yerinde baştan örülür. Eski haritaya dönmek için: localStorage arin_oldmap=1
const BIGM=CELLN>54,N0=54;
const XIN=[4,9,13,17,23,26,30,32,41,45,48,50],ZIN=[4,8,12,16,20,26,31,35,39,43,47,50];// hangi sütun/satırdan sonra yeni yer açılır
const mkUp=I=>{const up=c=>{let n=0;for(const i of I)if(i<c)n++;return c+n;},old=[];for(let c=0;c<N0;c++){old.push(c);if(I.includes(c))old.push(c);}
 return{up,last:c=>up(c)+(I.includes(c)?1:0),old:c=>c<0?c:c>=old.length?c-old.length+N0:old[c],pt:v=>{const f=Math.floor(v);return up(f)+(v-f);},bk:v=>{const f=Math.floor(v);return(f<0?f:f>=old.length?f-old.length+N0:old[f])+(v-f);}};};
const UX=mkUp(XIN),UZ=mkUp(ZIN);
const ISLR={nest:4.2,cart:4,camp:6.6,well:4.2,grave:5,seal:4.2,trez:2.4,find1:4.4,puz:4.4,find2:5.2,def:3,tg:3.4};
// ---- yeni yerler (bölge içi yeni koordinat): yan yollar, kamplar, saklı sandıklar, özel yer ----
const EXT=[{path:[[[21.5,56],[21,59.5],[18.5,61.3],[14.5,61.3]],[[57,56],[59.5,59.5],[62.2,60],[62.4,54.8]],[[28.5,55],[28.5,59]],[[34,8],[35.5,4.5]]],camp:[[28.5,59.8,3.7],[60.2,21.5,3.6]],chest:[{id:"u1",s:0,x:14.2,z:61.3,w:{g:800,k:3}},{id:"u2",s:1,x:62.4,z:54.2,w:{k:4,t:8}},{id:"u3",s:2,x:35.5,z:3.8,w:{g:1500,k:5}}],big:{k:"dev",x:52.5,z:30.5,r:3.8,s:1}},
 {path:[[[15,14],[12,9.5],[7.5,7.5]],[[54.5,54],[59.5,56],[61.5,60.5]],[[31,8],[31.5,5.8]]],camp:[[18.5,6.5,3.6],[46.2,60.3,3.5]],cs:[0,1],chest:[{id:"k1",s:0,x:6.8,z:7.2,w:{g:800,k:3}},{id:"k2",s:1,x:61.6,z:61.2,w:{k:4,t:8}},{id:"k3",s:2,x:31.5,z:5,w:{g:1500,k:5}}],big:{k:"iskelet",x:29.5,z:49,r:3.8,s:1}},
 {path:[[[16.5,53],[16,57.5],[11.5,61]],[[56,46.5],[60.2,46.5],[62,51]],[[29,8.5],[28,6.2]],[[55,13],[58,10.5]]],camp:[[27.5,60,3.4],[58.8,9.5,3.4]],cs:[0,1],chest:[{id:"t1",s:0,x:10.8,z:61.3,w:{g:800,k:3}},{id:"t2",s:1,x:62,z:51.8,w:{k:4,t:8}},{id:"t3",s:2,x:27.8,z:5.6,w:{g:1500,k:5}}],big:{k:"magara",x:54.5,z:39,r:3.9,s:1}},
 {path:[[[59.5,56],[62,58.5],[62,61]],[[8,57.5],[5.2,60],[8.8,61.8]],[[38,8.2],[41.2,6.3]],[[58,16],[61,14.5]]],camp:[[61.2,14.5,3.3],[5.2,44.5,3.5]],cs:[0,1],chest:[{id:"s1",s:0,x:62,z:61.6,w:{g:800,k:3}},{id:"s2",s:1,x:9.6,z:62,w:{k:4,t:8}},{id:"s3",s:2,x:41.8,z:5.8,w:{g:1500,k:5}}],big:{k:"batik",x:34.5,z:55.5,r:3.9,s:1,su:3.5}},
 {path:[[[58,60.5],[62.3,60.3],[62.4,56.5]],[[11.5,51],[8,54.5],[8.6,58.8]],[[16,7.5],[11.6,5.8]],[[60,13.5],[61,10.5]],[[24,56],[24,60]]],camp:[[61,9.5,3.3],[24,60.3,3.4]],cs:[0,1],chest:[{id:"h1",s:0,x:62.4,z:55.8,w:{g:800,k:3}},{id:"h2",s:1,x:8.6,z:59.6,w:{k:4,t:8}},{id:"h3",s:2,x:11,z:5.6,w:{g:1500,k:5}}],big:{k:"selale",x:48.5,z:11,r:3.9,s:0}}];
const extPts=r=>{const E=EXT[r],o=[];if(!E||!BIGM)return o;for(const p of E.path)for(let k=0;k+1<p.length;k++){const[a,b]=p[k],[c,d]=p[k+1],n=Math.ceil(Math.hypot(c-a,d-b));for(let i=0;i<=n;i++)o.push([a+(c-a)*i/n,b+(d-b)*i/n,1.45]);}for(const c of E.camp)o.push(c);for(const c of E.chest)o.push([c.x,c.z,1.7]);if(E.big)o.push([E.big.x,E.big.z,E.big.r]);return o;};
function growWorld(m){const O=m.obj,G0_=m.g,W0=m.W,L0=m.regions.map(r=>({ox:r.ox,oz:r.oz,L:Object.assign({},r.L),S:Object.assign({},r.S)})),DO=DECO.slice();DECO.length=0;
 N=CELLN;WS=N*GRID;const W=WS,g=new Uint8Array(W*W),obj=new Array(W*W).fill(null),lm=new Uint8Array(W*W),reg=new Uint8Array(W*W);
 const isl=[];// [bölge] → adalar {x,z,r,dx,dz} (bölge içi eski koordinat)
 m.regions.forEach((R,r)=>{const A=[],a0=L0[r],add=(x,z,d)=>A.push({x,z,r:d,dx:UX.up(Math.floor(x))-Math.floor(x),dz:UZ.up(Math.floor(z))-Math.floor(z)});
  if(r===0)for(const k in PL12)add(PL12[k].x,PL12[k].z,ISLR[k]||4);else if(RG[r])for(const k in RG[r].pl)add(RG[r].pl[k][0],RG[r].pl[k][1],ISLR[k]||4);
  const lx=a0.L.x-a0.ox,lz=a0.L.y-a0.oz,F=a0.L.F;add(lx+F/2,lz+F/2,F/2+1.6);const T=A[A.length-1];T.box=F/2+1.2;add(a0.S.x-a0.ox+0.5,a0.S.y-a0.oz+0.5,4);isl[r]=A;
  R.ox=a0.ox/N0*N;R.oz=a0.oz/N0*N;R.L.x=R.ox+lx+T.dx;R.L.y=R.oz+lz+T.dz;R.S.x=R.ox+UX.up(a0.S.x-a0.ox);R.S.y=R.oz+UZ.up(a0.S.y-a0.oz);
  for(let z=0;z<N;z++)for(let x=0;x<N;x++){const q=(R.oz+z)*W+R.ox+x;g[q]=G0_[(a0.oz+UZ.old(z))*W0+a0.ox+UX.old(x)];reg[q]=r;}
  if(r)for(const i of A)for(let b=-Math.ceil(i.r);b<=i.r;b++)for(let a=-Math.ceil(i.r);a<=i.r;a++){if(Math.hypot(a,b)>i.r)continue;const x=Math.floor(i.x)+a,z=Math.floor(i.z)+b,X=x+i.dx,Z=z+i.dz;if(x<2||z<2||x>=N0-2||z>=N0-2||X<2||Z<2||X>=N-2||Z>=N-2)continue;const s=G0_[(a0.oz+z)*W0+a0.ox+x],q=(R.oz+Z)*W+R.ox+X;if(s!==GW&&g[q]===GW)g[q]=s;}
  for(let z=0;z<F;z++)for(let x=0;x<F;x++){const q=(R.L.y+z)*W+R.L.x+x;lm[q]=1;g[q]=G0;}});
 // Sessiz Sazlık: yolları kesen göller kurur, yerlerine yoldan uzak birkaç küçük gölet kalır
 {const r=3,R=m.regions[r],Gq=RG[r],wx=UX.up(Gq.vx),wz=UZ.up(Gq.hz),at=(x,z)=>(R.oz+z)*W+R.ox+x,wt=[];for(let z=2;z<N-2;z++)for(let x=2;x<N-2;x++)if(g[at(x,z)]===GW)wt.push([x,z]);
  const Rw=rng(3131),pd=[],ps=m.passes.filter(p=>p.a===r||p.b===r).map(p=>{const a=L0[p.a],A=m.regions[p.a],x=p.x-a.ox,z=p.z-a.oz;return[A.ox+(x===0?0:x===N0?N:UX.up(x))-R.ox,A.oz+(z===0?0:z===N0?N:UZ.up(z))-R.oz];});
  for(let t=0;t<6000&&pd.length<7&&wt.length;t++){const[x,z]=wt[Math.floor(Rw()*wt.length)],d=(t<3000?2.6:1.9)+Rw()*0.7;if(Math.abs(x-wx)<d+3||Math.abs(z-wz)<d+3||pd.some(q=>Math.hypot(q[0]-x,q[1]-z)<12)||ps.some(q=>Math.hypot(q[0]-x,q[1]-z)<11))continue;
   if(isl[r].some(i=>Math.hypot(i.x+i.dx-x,i.z+i.dz-z)<(i.box?i.box+1:i.r)+d+1.5))continue;let ok=true;for(let b=-5;b<=5&&ok;b++)for(let a=-5;a<=5;a++){const X=x+a,Z=z+b;if(X<2||Z<2||X>=N-2||Z>=N-2)continue;if(Math.hypot(a,b)<d+1&&g[at(X,Z)]===GP){ok=false;break;}}if(ok)pd.push([x,z,d]);}
  for(const[x,z]of wt){const q=at(x,z);if(!pd.some(p=>Math.hypot(p[0]-x,p[1]-z)<p[2]+Math.sin(x*1.7+z*2.3)*0.35))g[q]=G0;}
  for(let z=2;z<N-2;z++)for(let x=2;x<N-2;x++)if(g[at(x,z)]===GB)g[at(x,z)]=GP;window.__pond=pd;}
 const inI=(i,x,z)=>i.box?Math.abs(x-i.x)<=i.box&&Math.abs(z-i.z)<=i.box:Math.hypot(x-i.x,z-i.z)<=i.r,find=(r,x,z)=>{let b=null,d=1e9;for(const i of isl[r])if(inI(i,x,z)){const q=Math.hypot(x-i.x,z-i.z)/i.r;if(q<d){d=q;b=i;}}return b;};
 const nearI=(r,x,z)=>{for(const i of isl[r]){const a=x-i.dx,b=z-i.dz;if(i.box?Math.abs(a-i.x)<=i.box&&Math.abs(b-i.z)<=i.box:Math.hypot(a-i.x,b-i.z)<=i.r-0.4)return true;}return false;};
 const late=[];
 for(let r=0;r<9;r++){const a0=L0[r],R=m.regions[r];for(let z=0;z<N0;z++)for(let x=0;x<N0;x++){const o=O[(a0.oz+z)*W0+a0.ox+x];if(!o||o.gate||(o.t==="x12"&&(o.k==="wall"||o.k==="wallR")))continue;
   const cx=o.t==="x12"?o.x-a0.ox:x+0.5,cz=o.t==="x12"?o.z-a0.oz:z+0.5,i=find(r,cx,cz),f=o.t==="m"?o.f||1:o.t==="house2"?2:1;
   if(o.t==="occ"){if(i)late.push([R.ox+x+i.dx,R.oz+z+i.dz,o,x,z,r]);continue;}
   const X=i?x+i.dx:UX.up(x),Z=i?z+i.dz:UZ.up(z);let ok=true;for(let b=0;b<f&&ok;b++)for(let a=0;a<f;a++){const p=X+a,q=Z+b,k=(R.oz+q)*W+R.ox+p;if(p<2||q<2||p>=N-2||q>=N-2||obj[k]||lm[k]||g[k]===GW||(!i&&nearI(r,p+0.5,q+0.5))){ok=false;break;}}if(!ok)continue;
   const n=Object.assign({},o);if(o.t==="x12"){n.x=o.x-a0.ox-x+X+R.ox;n.z=o.z-a0.oz-z+Z+R.oz;}for(let b=0;b<f;b++)for(let a=0;a<f;a++)obj[(R.oz+Z+b)*W+R.ox+X+a]=a||b?{t:"occ"}:n;}}
 // çok kareli yapıların kapladığı yan kareler (yalnız görev yerlerindekiler; evlerinki yukarıda yazıldı)
 for(const[X,Z,o,x,z,r]of late){let own=false;const a0=L0[r];for(let b=0;b<4&&!own;b++)for(let a=0;a<4;a++){if(!a&&!b||x-a<0||z-b<0)continue;const p=O[(a0.oz+z-b)*W0+a0.ox+x-a],f=p&&(p.t==="m"?p.f||1:p.t==="house2"?2:0);if(f&&a<f&&b<f){own=true;break;}}if(!own&&!obj[Z*W+X])obj[Z*W+X]=o;}
 for(const d of DO){const r=d.r||0,a0=L0[r],R=m.regions[r],x=d.x-a0.ox,z=d.z-a0.oz,i=find(r,x,z);DECO.push(Object.assign(d,{x:R.ox+(i?x+i.dx:UX.pt(x)),z:R.oz+(i?z+i.dz:UZ.pt(z))}));}
 for(const p of m.passes){const a=L0[p.a],R=m.regions[p.a],x=p.x-a.ox,z=p.z-a.oz;p.x=R.ox+(x===0?0:x===N0?N:UX.up(x));p.z=R.oz+(z===0?0:z===N0?N:UZ.up(z));}
 Object.assign(m,{W,H:W,g,obj,lm,reg});
 // sabitler yeni ölçüye geçer
 const mv=(p,a,b)=>{p[a]=UX.up(Math.floor(p[a]))+(p[a]-Math.floor(p[a]));p[b]=UZ.up(Math.floor(p[b]))+(p[b]-Math.floor(p[b]));},gt=(q,ox,oz,o2x,o2z)=>{const t=q.t;t[0]=o2x+UX.up(t[0]-ox);t[1]=o2z+UZ.up(t[1]-oz);t[2]=o2x+UX.last(t[2]-ox);t[3]=o2z+UZ.last(t[3]-oz);q.x=(t[0]+t[2]+1)/2;q.z=(t[1]+t[3]+1)/2;};
 for(const k in PL12)mv(PL12[k],"x","z");for(const q of GOODS)mv(q,0,1);for(const q of SGATE)gt(q,0,0,0,0);for(const c of CAMP12)mv(c,2,3);CAMP12.push([0,"akrep",28.5,59.8],[1,"haydut",60.2,21.5,2]);SWX=UX.up(SWX);SWZ=UZ.up(SWZ);RVX=18;WX0=15;SEC0.x=UX.pt(27.5);SEC0.z=UZ.pt(26.5);
 for(let r=1;r<RG.length;r++){const G=RG[r],R=m.regions[r],o=G.ox,p=G.oz,cut=G.cut;G.ox=R.ox;G.oz=R.oz;G.vx=UX.up(G.vx);G.hz=UZ.up(G.hz);G.cut=(x,z)=>cut(UX.bk(x),UZ.bk(z));for(const k in G.pl)mv(G.pl[k],0,1);for(const q of G.goods)mv(q,0,1);G.gw.forEach((q,i)=>{q[0]=G.ox+G.goods[i][0];q[1]=G.oz+G.goods[i][1];});for(const q of G.G)gt(q,o,p,G.ox,G.oz);
  if(RSPOT[r]){const s=RSPOT[r];if(s.boss){const L=R.L;s.boss=null;}s.tg=ptR(r,"tg");}for(const k of["puz","seal"])if(PZR[r]&&PZR[r][k])Object.assign(PZR[r][k].p,ptR(r,k));}
 // duvarlar yeni hatta örülür
 const old=MAP;MAP=m;const I=(x,z)=>z*W+x,kill=(x,z)=>{for(let b=0;b<4;b++)for(let a=0;a<4;a++){const X=x-a,Z=z-b;if(X<0||Z<0)continue;const o=obj[I(X,Z)];if(!o||o.t!=="m")continue;const f=o.f||1;if(a<f&&b<f){for(let q=0;q<f;q++)for(let p=0;p<f;p++)obj[I(X+p,Z+q)]=null;return;}}obj[I(x,z)]=null;};
 const line=(r,GS,open,rr)=>{const gate=(x,z)=>GS.find(q=>x>=q.t[0]&&x<=q.t[2]&&z>=q.t[1]&&z<=q.t[3]),Rn=rng(909+r);
  for(const q of GS){for(let z=Math.floor(q.z-2.4);z<=q.z+2.4;z++)for(let x=Math.floor(q.x-2.4);x<=q.x+2.4;x++)if(Math.hypot(x+0.5-q.x,z+0.5-q.z)<=2.4&&obj[I(x,z)]&&!lm[I(x,z)]){kill(x,z);if(g[I(x,z)]===GW&&r)g[I(x,z)]=G0;}}
  return(x,z,h)=>{const q=I(x,z);if(lm[q]||g[q]===GR)return;const k=gate(x,z);if(k){g[q]=GP;kill(x,z);if(open<=k.s)obj[q]={t:"altar",gate:1};return;}if(g[q]===GW)return;if(g[q]===GB){if(!r)return;g[q]=G0;}
   const o=obj[q];if(o&&(o.t==="occ"||(o.t==="m"&&(o.f||1)>1)))return;kill(x,z);const n={t:"x12",k:r?"wallR":"wall",x,z,s:Rn(),hz:h,nx:!!gate(x+(h?1:0),z+(h?0:1))||!!gate(x-(h?1:0),z-(h?0:1))};if(r)n.r=r;obj[q]=n;g[q]=G0;};};
 {const w=line(0,SGATE,SECO);for(let x=2;x<=SWX;x++)if(secAt(x,SWZ+0.5)!==2||x>=WX0)w(x,SWZ,true);for(let z=2;z<N-2;z++)if(z!==SWZ)w(SWX,z,false);}
 for(let r=1;r<RG.length;r++){const G=RG[r],w=line(r,G.G,SR[r]);for(let z=2;z<N-2;z++)w(G.ox+G.vx,G.oz+z,false);for(let x=2;x<N-2;x++)if(G.cut(x+0.5,G.hz-0.5)!==G.cut(x+0.5,G.hz+0.5)&&x!==G.vx)w(G.ox+x,G.oz+G.hz,true);
  const L=m.regions[r].L,lx=L.x+L.F/2,f4=(x,z)=>walk(x,z)&&walk(x+1,z)&&walk(x-1,z)&&walk(x,z+1)&&walk(x,z-1);let b=null;for(let d=1;d<8&&!b;d++)for(const a of[0,1,-1,2,-2]){const X=Math.floor(lx)+a,Z=L.y+L.F+d;if(f4(X,Z)){b={x:X+0.5,z:Z+0.5};break;}}RSPOT[r]={boss:b||{x:lx,z:L.y+L.F+2.5},tg:ptR(r,"tg")};}
 // yeni yerlerin zemini açılır, özel yer ve küçük ayrıntılar konur
 const Rf=rng(4242),put=(r,x,z,k,o={})=>{const q=I(Math.floor(x),Math.floor(z));if(obj[q]||lm[q]||g[q]===GW)return false;obj[q]=Object.assign({t:"x12",k,x,z,s:Rf()},r?{r}:{},o);return true;},deco=(r,x,z,k)=>DECO.push(Object.assign({x,z,k,s:Rf()},r?{r}:{}));
 EXT.forEach((E,r)=>{const R=m.regions[r];for(const[x,z,d]of extPts(r))for(let b=-Math.ceil(d);b<=d;b++)for(let a=-Math.ceil(d);a<=d;a++){const X=Math.floor(x)+a,Z=Math.floor(z)+b;if(Math.hypot(X+0.5-x,Z+0.5-z)>d||X<2||Z<2||X>=N-2||Z>=N-2)continue;const q=I(R.ox+X,R.oz+Z),o=obj[q];if(lm[q]||(o&&(o.gate||o.k==="wall"||o.k==="wallR")))continue;if(o)kill(R.ox+X,R.oz+Z);if(g[q]===GW&&r)g[q]=G0;}
  if(E.big){const x=R.ox+E.big.x,z=R.oz+E.big.z;put(r,x,z,E.big.k);if(E.big.su)for(let b=-4;b<=4;b++)for(let a=-4;a<=4;a++){const X=Math.floor(x)+a,Z=Math.floor(z)+b;if(Math.hypot(a,b)<E.big.su+Math.sin(X*1.7+Z*2.3)*0.3)g[I(X,Z)]=GW;}for(let b=-1;b<=0;b++)for(let a=-2;a<=3;a++){const q=I(Math.floor(x)+a,Math.floor(z)+b);if(!obj[q])obj[q]={t:"occ"};}for(let k=0;k<9;k++){const a=Rf()*6.283,d=2.6+Rf()*1.6;deco(r,x+Math.cos(a)*d,z+1+Math.sin(a)*d*0.8,r?RG[r].deco[k%RG[r].deco.length]:["stones","column","shard","bone"][k%4]);}}
  for(const p of E.path)p.forEach(([x,z],k)=>{if(k)deco(r,R.ox+x+(Rf()-0.5)*1.6,R.oz+z+(Rf()-0.5)*1.2,["skull","bone","pots","bone"][(k+p.length)%4]);});
  for(const[x,z,d]of E.camp)for(let k=0;k<8;k++){const a=Rf()*6.283,e=1+Rf()*(d-1);deco(r,R.ox+x+Math.cos(a)*e,R.oz+z+Math.sin(a)*e,k%3?"bone":"skull");}});
 // açılan boşluklar: birbirine yakın öbekler hâlinde ağaç, kaya, süs
 for(let r=0;r<RG.length;r++){const R=m.regions[r],C=CLUSTER[r],X0=extPts(r),GS=r?RG[r].G:SGATE,D0=DECO.filter(d=>(d.r||0)===r);
  const free=(x,z)=>x>=4&&z>=4&&x<N-4&&z<N-4&&!obj[I(R.ox+x,R.oz+z)]&&!lm[I(R.ox+x,R.oz+z)]&&g[I(R.ox+x,R.oz+z)]===G0,far=(x,z,d)=>!nearI(r,x+0.5,z+0.5)&&!X0.some(q=>Math.hypot(q[0]-x,q[1]-z)<q[2]+1)&&!GS.some(q=>Math.hypot(q.x-R.ox-x,q.z-R.oz-z)<4.5)&&!m.passes.some(p=>Math.hypot(p.x-R.ox-x,p.z-R.oz-z)<8);
  const gr=C.g.length?C.g:[["kaya",4,[2,3]]];let n=0;for(let t=0;t<(r===3?9000:4000)&&n<(r===3?24:12);t++){const x=5+Math.floor(Rf()*(N-10)),z=5+Math.floor(Rf()*(N-10));if(!free(x,z)||!far(x,z))continue;let cl=false;for(let b=-4;b<=4&&!cl;b++)for(let a=-4;a<=4;a++)if(x+a>=0&&z+b>=0&&x+a<N&&z+b<N&&obj[I(R.ox+x+a,R.oz+z+b)]){cl=true;break;}if(cl)continue;n++;
   const e=r!==1&&n%3===0&&C.r?[C.r,0,[3,4]]:gr[n%gr.length],k=e[0],f=PROPM[k].f,c=f>1?1:2+Math.floor(Rf()*3);for(let i=0,d=0;i<14&&d<c;i++){const X=x+Math.round((Rf()-0.5)*3.4),Z=z+Math.round((Rf()-0.5)*3);let ok=true;for(let b=0;b<f;b++)for(let a=0;a<f;a++)if(!free(X+a,Z+b)||!far(X+a,Z+b))ok=false;if(!ok)continue;d++;for(let b=0;b<f;b++)for(let a=0;a<f;a++)obj[I(R.ox+X+a,R.oz+Z+b)]=a||b?{t:"occ"}:{t:"m",k,sc:0.85+Rf()*0.35,rot:f>1?0:Rf()*6.28,f};}}
  const ks=r?RG[r].deco:["pots","bone","bush","stones","bush","pots","skull","column","stones"];for(let t=0,c=0;t<3000&&c<70;t++){const x=3+Rf()*(N-6),z=3+Rf()*(N-6);if(!free(Math.floor(x),Math.floor(z)))continue;const wx=R.ox+x,wz=R.oz+z;if(D0.some(d=>Math.hypot(d.x-wx,d.z-wz)<2.1))continue;c++;deco(r,wx,wz,ks[Math.floor(Rf()*ks.length)]);D0.push(DECO[DECO.length-1]);}}
 MAP=old;return m;}
genWorld=(o=>function(){const m=o();return BIGM&&N===N0?growWorld(m):m;})(genWorld);
