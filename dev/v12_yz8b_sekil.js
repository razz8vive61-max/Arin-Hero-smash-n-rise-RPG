// ================= v12: harita şekli — kare sınır yerine kıvrımlı kayalıklar, sazlıkta göl kıyısı =================
// Görev yerleri, kapılar, tapınaklar ve geçitler korunur; kapanan her yol yeniden açılır. Eski kare haritaya dönmek için: localStorage arin_oldmap=1
let MSHAPE=true;try{MSHAPE=localStorage.getItem("arin_oldmap")!=="1";}catch(e){}
const SHPD=[];// [bölge] → Uint8Array(N*N): 1 = yeni kayalık, 2 = yeni su
function shapeR(m,r){const g0=m.regions[r],ox=g0.ox,oz=g0.oz,W=m.W,G=(x,z)=>(oz+z)*W+ox+x,K=(x,z)=>z*N+x,R=rng(7700+r*131);
 const ns=(()=>{const a=[];for(let k=0;k<3;k++){const n=6*(1<<k)+2,q=new Float32Array(n*n);for(let i=0;i<n*n;i++)q[i]=R();a.push([n,q]);}return(x,z)=>{let s=0,w=1,t=0;for(const[n,q]of a){const u=x/N*(n-2),v=z/N*(n-2),i=Math.floor(u),j=Math.floor(v),f=u-i,g=v-j,sx=f*f*(3-2*f),sz=g*g*(3-2*g),A=(a,b)=>q[b*n+a];s+=w*((A(i,j)*(1-sx)+A(i+1,j)*sx)*(1-sz)+(A(i,j+1)*(1-sx)+A(i+1,j+1)*sx)*sz);t+=w;w*=0.5;}return s/t;};})();
 // korunan yerler
 const P=[],add=(x,z,d)=>P.push([x,z,d]);add(g0.S.x-ox+0.5,g0.S.y-oz+0.5,r?3.5:8);const L=g0.L;
 for(const p of m.passes)if(p.a===r||p.b===r){const x=p.x-ox,z=p.z-oz;add(Math.max(0,Math.min(N,x)),Math.max(0,Math.min(N,z)),7);}
 if(r===0){for(const k in PL12)add(PL12[k].x,PL12[k].z,{nest:4.4,cart:4,camp:6.6,well:5,grave:5.2,seal:4.6,trez:2.4}[k]||4);for(const q of GOODS)add(q[0],q[1],2);for(const q of SGATE)add(q.x,q.z,3.2);add(SEC0.x,SEC0.z,4);}
 else{const Q=RG[r];for(const k in Q.pl)add(Q.pl[k][0],Q.pl[k][1],{nest:4.4,find1:4.2,camp:6.4,puz:5,find2:5.4,seal:4.6,trez:2.6,tg:3.6,def:5}[k]||4);for(const q of Q.goods)add(q[0],q[1],2.2);for(const q of Q.G)add(q.x-ox,q.z-oz,3.2);}
 if(typeof EXT!=="undefined")for(const q of extPts(r))add(q[0],q[1],q[2]);
 const keep0=(x,z)=>{if(x>=L.x-ox-3&&x<L.x-ox+L.F+3&&z>=L.y-oz-2&&z<L.y-oz+L.F+6)return true;for(const[a,b,d]of P)if((a-x-0.5)*(a-x-0.5)+(b-z-0.5)*(b-z-0.5)<d*d)return true;return false;};
 const KM=new Int8Array(N*N).fill(-1),keep=(x,z)=>{if(x<0||z<0||x>=N||z>=N)return keep0(x,z);const k=z*N+x;if(KM[k]<0)KM[k]=keep0(x,z)?1:0;return KM[k]===1;};
 const gate=q=>{const o=m.obj[q];return o&&o.t==="altar"&&o.gate;},op=(x,z)=>{const q=G(x,z),t=m.g[q];return !m.lm[q]&&(!m.obj[q]||gate(q))&&t!==GW&&t!==GV&&t!==GR;};
 const A0=new Uint8Array(N*N);for(let z=0;z<N;z++)for(let x=0;x<N;x++)A0[K(x,z)]=op(x,z)?1:0;
 // kıvrımlı kenar: köşeler yuvarlanır, gürültüyle girinti çıkıntı olur
 const F=new Uint8Array(N*N),C=18;for(let z=0;z<N;z++)for(let x=0;x<N;x++){const q=G(x,z),t=m.g[q];if(t===GR||m.lm[q]||(r===0&&(t===GW||t===GB)))continue;const qx=Math.max(0,Math.abs(x+0.5-N/2)-(N/2-C)),qz=Math.max(0,Math.abs(z+0.5-N/2)-(N/2-C)),e=C-Math.hypot(qx,qz),n=ns(x,z);
  const T=1.2+Math.pow(Math.max(0,(n-0.22)/0.6),1.4)*11.5;if(e<T&&!keep(x,z))F[K(x,z)]=1;}
 // içeride birkaç tepe: düz alanlar kıvrımlı geçitlere dönüşür
 for(let t=0,c=0;t<300&&c<(r===0?3:r===3&&BIGM?2:6);t++){const x=10+R()*(N-20),z=10+R()*(N-20),d=1.7+R()*1.5;let ok=true;for(const[a,b,e]of P)if(Math.hypot(a-x,b-z)<e+d+1.2){ok=false;break;}if(!ok||keep(Math.floor(x),Math.floor(z)))continue;let fr=0,al=0;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)if(Math.hypot(i,j)<=d+1.4){al++;if(A0[K(Math.floor(x)+i,Math.floor(z)+j)])fr++;}if(fr<al*0.93)continue;c++;for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const X=Math.floor(x)+i,Z=Math.floor(z)+j;if(Math.hypot(i,j)<=d*(0.75+ns(X*3%N,Z*3%N)*0.5))F[K(X,Z)]=1;}}
 for(let it=0;it<2;it++){const B=F.slice();for(let z=1;z<N-1;z++)for(let x=1;x<N-1;x++){let s=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const q=G(x+a,z+b);s+=B[K(x+a,z+b)]||m.g[q]===GR?1:0;}if(B[K(x,z)]&&s<=3)F[K(x,z)]=0;else if(!B[K(x,z)]&&s>=6&&!keep(x,z)&&!m.lm[G(x,z)]&&m.g[G(x,z)]!==GR&&!(r===0&&(m.g[G(x,z)]===GW||m.g[G(x,z)]===GB)))F[K(x,z)]=1;}}
 // ulaşılabilirlik: kapanan hedefe giden eski yol yeniden açılır
 const sx=g0.S.x-ox,sz=g0.S.y-oz+(r?0:2),bfs=ok=>{const pv=new Int32Array(N*N).fill(-1),q=[];let s=-1;for(let d=0;d<8&&s<0;d++)for(let b=-d;b<=d&&s<0;b++)for(let a=-d;a<=d;a++){const x=sx+a,z=sz+b;if(x>=0&&z>=0&&x<N&&z<N&&ok(K(x,z))){s=K(x,z);break;}}if(s<0)return pv;pv[s]=s;q.push(s);for(let h=0;h<q.length;h++){const k=q[h],x=k%N,z=(k/N)|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Z=z+b;if(X<0||Z<0||X>=N||Z>=N)continue;const n=K(X,Z);if(pv[n]<0&&ok(n)){pv[n]=k;q.push(n);}}}return pv;};
 const V0=bfs(k=>A0[k]);for(let round=0;round<3;round++){const V=bfs(k=>A0[k]&&!F[k]);let bad=0;
  for(const[a,b]of P){let t=-1,bd=1e9;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const X=Math.floor(a)+i,Z=Math.floor(b)+j;if(X<0||Z<0||X>=N||Z>=N)continue;const k=K(X,Z),d=Math.hypot(i,j);if(V0[k]>=0&&d<bd){bd=d;t=k;}}if(t<0||V[t]>=0)continue;bad++;
   for(let k=t,n=0;n<4000;n++){const x=k%N,z=(k/N)|0;for(let j=-1;j<=2;j++)for(let i=-1;i<=2;i++){const X=x+i,Z=z+j;if(X>=0&&Z>=0&&X<N&&Z<N)F[K(X,Z)]=0;}if(V0[k]===k)break;k=V0[k];}}
  if(!bad)break;}
 const V=bfs(k=>A0[k]&&!F[k]);for(let k=0;k<N*N;k++)if(A0[k]&&!F[k]&&V[k]<0&&V0[k]>=0)F[k]=1;// cepler de dolar
 // uygula
 const kill=(X,Z)=>{for(let b=0;b<4;b++)for(let a=0;a<4;a++){const x=X-a,z=Z-b;if(x<0||z<0)continue;const o=m.obj[G(x,z)];if(!o)continue;const f=o.t==="m"?o.f||1:o.t==="house2"?2:0;if(f&&a<f&&b<f){for(let q=0;q<f;q++)for(let p=0;p<f;p++)if(x+p<N&&z+q<N)m.obj[G(x+p,z+q)]=null;return;}}m.obj[G(X,Z)]=null;};
 const D=new Uint8Array(N*N);for(let z=0;z<N;z++)for(let x=0;x<N;x++){const k=K(x,z),q=G(x,z);if(!F[k]){if(m.g[q]===GR)D[k]=3;continue;}if(m.lm[q])continue;kill(x,z);let e=99;if(r===3)for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const X=x+a,Z=z+b;if(X<0||Z<0||X>=N||Z>=N||m.g[G(X,Z)]===GR)e=Math.min(e,1);}
  if(r===3&&e>1){m.g[q]=GW;D[k]=2;}else{m.g[q]=GR;D[k]=1;}}
 SHPD[r]=D;if(typeof DECO!=="undefined")for(let i=DECO.length-1;i>=0;i--){const d=DECO[i],x=Math.floor(d.x)-ox,z=Math.floor(d.z)-oz;if(x>=0&&z>=0&&x<N&&z<N&&F[K(x,z)])DECO.splice(i,1);}}
genWorld=(o=>function(){const m=o(),t0=performance.now();if(MSHAPE){const old=MAP;MAP=m;for(let r=0;r<RG.length;r++)try{shapeR(m,r);}catch(e){console.warn("şekil",r,e);}MAP=old;window.__sht=performance.now()-t0;}return m;})(genWorld);
// kayalığın yüksekliği: içe doğru yükselir; açık alanın güneyinde kalanlar alçak durur ki Arin'in önünü kapatmasın
const shIn=(i,j)=>{if(!MSHAPE||i<0||j<0)return null;const r=regionOfPos(i+0.5,j+0.5);if(!SHPD[r])return null;return[r,i-Math.floor(i/N)*N,j-Math.floor(j/N)*N];};
const shOpen=(i,j)=>i>=0&&j>=0&&i<MAP.W&&j<MAP.H&&MAP.g[j*MAP.W+i]!==GR;
const shPass=(i,j)=>MAP.passes.some(p=>Math.abs(i+0.5-p.x)<7.5&&Math.abs(j+0.5-p.z)<7.5);
window.SHH=(k,x,z,h)=>{const q=shIn(x,z);if(!q||shPass(x,z))return h;let d=4;for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++)if(shOpen(x+a,z+b))d=Math.min(d,Math.max(Math.abs(a),Math.abs(b)));const south=shOpen(x,z-1)||shOpen(x,z-2);return q[0]===3?0.7+d*0.25:south?0.5+d*0.15:0.9+d*0.55;};
const SHC12=[["#b98350","#a06c3c"],["#a9733e","#8f5d30"],["#dfe6ea","#c3ced6"],["#6f7a5f","#59654b"],["#7d8087","#696c73"]];
buildRidge=(o=>function(mb,i,j,th,rr){const q=shIn(i,j);if(!q||shPass(i,j))return o(mb,i,j,th,rr);const r=q[0];if(r===3)return o(mb,i,j,th,rr);
 const gy=terrainH(i+0.5,j+0.5),sd=i*7349+j*131,c=hex(SHC12[r][rr()<0.5?0:1]),sn=r===4?hex("#f3f6fa"):r===2?hex("#ffffff"):null;let ed=false;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)if(shOpen(i+a,j+b))ed=true;const south=shOpen(i,j-1)||shOpen(i,j-2)||shOpen(i+1,j-1)||shOpen(i-1,j-1);
 if(ed){const h=south?0.42+rr()*0.25:0.85+rr()*0.85;rockMesh(mb,i+0.5+(rr()-0.5)*0.3,gy-0.25,j+0.5+(rr()-0.5)*0.3,0.62+rr()*0.22,h,0.6+rr()*0.2,c,sd,sn,5,8,true);if(rr()<0.22)rockMesh(mb,i+0.5+(rr()-0.5)*1.1,gy-0.1,j+0.5+(rr()-0.5)*1.1,0.26,0.24,0.24,mulc(c,1.06),sd+3,sn,4,6,true);}
 else if(rr()<0.34)rockMesh(mb,i+0.5,gy-0.35,j+0.5,0.95+rr()*0.5,(south?0.5:1)+rr()*1.0,0.9+rr()*0.5,mulc(c,0.93),sd,sn,5,8,true);})(buildRidge);
// haritalarda kayalık gece renginde kalır: bölgeler kare değil, kendi biçimiyle görünür
buildMinimap=(o=>function(){o();if(!MSHAPE||!mmCanvas)return;const x=mmCanvas.getContext("2d");for(let r=0;r<SHPD.length;r++){const D=SHPD[r],g=MAP.regions[r];if(!D)continue;for(let j=0;j<N;j++)for(let i=0;i<N;i++){if(MAP.g[(g.oz+j)*MAP.W+g.ox+i]!==GR)continue;let e=false;for(let b=-1;b<=1&&!e;b++)for(let a=-1;a<=1;a++)if(shOpen(g.ox+i+a,g.oz+j+b)){e=true;break;}x.fillStyle=e?"#6d4f86":"#2f2046";x.fillRect(g.ox+i,g.oz+j,1,1);}}})(buildMinimap);
