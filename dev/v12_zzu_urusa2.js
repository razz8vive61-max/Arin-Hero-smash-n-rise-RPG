// ================= v15: Uruşa'nın yeni görünümü — kızıl gün batımı çölü, basamaklı kayalıklar, taş yol, yaratık bölgesine göre dekor =================
// Zemin deseni gölgelendiricide çizilir (build_deneme: YZG). Eski görünüme dönmek için: localStorage arin_yz=0
if(YZG&&BIGM&&MSHAPE){
 const H=s=>hex(s),ROCK=["#8c4434","#77382e","#9c5039"].map(H),TOP=H("#a8644a"),BAND=H("#bd8260"),SLAB=["#cdb08a","#bb9b78","#dcc19b"].map(H),SLD=H("#8a5a42"),TQ=H("#35e0cf"),CAC=["#4f8a55","#3f7348"].map(H),PALM=["#4f9a4c","#3c803f"].map(H),TRK=H("#8a5638"),RIB=K12.bone,RIBD=K12.boneD;
 // ---- ışık: güneş alçak ve turuncu, gölgeler morumsu ----
 Object.assign(ENVR[0],{sky:H("#c98a6a"),skyL:[0.70,0.58,0.80],gnd:[0.50,0.29,0.30],sun:[1.03,0.86,0.69],amb:0.55,light:nrm([0.62,0.74,0.40]),tint:[1,1,1]});
 // ortak nesnelerin (kaya, sütun, mezar taşı, sandık…) renkleri yalnız Uruşa çizilirken değişir
 const PAL={rock:H("#96503a"),mud:["#b87e5c","#965c44","#7a4738"].map(H),stone:["#c9a584","#a67c62","#85594a"].map(H),wood:H("#6e4030"),woodD:H("#4c2a24"),woodL:H("#8d5840"),red:H("#a83a3c"),redD:H("#7c2a34"),sand:H("#d2a67c"),sandD:H("#a87654"),pot:H("#b05a38"),potD:H("#823f2c")};
 const inU=(i,j)=>i>=0&&j>=0&&i<N&&j<N,withPal=fn=>{const s={};for(const k in PAL){s[k]=K12[k];K12[k]=PAL[k];}try{fn();}finally{Object.assign(K12,s);}};
 buildObj=(o=>function(mb,ob,i,j){if(!inU(i,j))return o(mb,ob,i,j);withPal(()=>o(mb,ob,i,j));})(buildObj);
 window.V12DECO=(o=>function(mb,x,z){if(!inU(x,z))return o(mb,x,z);withPal(()=>o(mb,x,z));})(window.V12DECO);
 // ---- kayalıklar: üst üste binen, düz tepeli kızıl katmanlar ----
 function mesa(mb,x,y,z,r,h,R,c,cap){const n=5+Math.floor(R()*4),a0=R()*6.283,rad=[];for(let k=0;k<n;k++)rad.push(0.72+R()*0.52);const T=h>1.5?3:h>0.75?2:1;let y0=y,rr=r,ox=0,oz=0;
  for(let t=0;t<T;t++){const hh=(h+0.0001)*(T===1?1:T===2?[0.58,0.42][t]:[0.42,0.33,0.25][t]),q=0.9,P=(k,s,yy)=>{const a=a0+(k%n)/n*6.283,d=rr*rad[k%n]*s;return[x+ox+Math.cos(a)*d,yy,z+oz+Math.sin(a)*d*0.92];},mid=[x+ox,y0+hh*0.5,z+oz],y1=y0+hh,yb=y0+hh*0.68;
   for(let k=0;k<n;k++){const f=0.86+((k*3+t)%4)*0.05;{const am=a0+(k+0.5)/n*6.283;if(Math.sin(am)<-0.45){mb.tri([x+ox,y1,z+oz],P(k,q,y1),P(k+1,q,y1),mulc(cap,0.96+((k*5)%3)*0.03),[x+ox,y0,z+oz]);continue;}}mb.quad(P(k,1.04,y0),P(k+1,1.04,y0),P(k+1,0.97,yb),P(k,0.97,yb),mulc(c,f*(t%2?1.1:0.96)),mid);mb.quad(P(k,0.99,yb),P(k+1,0.99,yb),P(k+1,q,y1),P(k,q,y1),mulc(BAND,f*(t%2?0.86:0.94)),mid);mb.tri([x+ox,y1,z+oz],P(k,q,y1),P(k+1,q,y1),mulc(cap,0.96+((k*5)%3)*0.03),[x+ox,y0,z+oz]);}
   if(t===T-1&&h>0.9&&R()<0.3)rockMesh(mb,x+ox+(R()-0.5)*rr*0.8,y1-0.05,z+oz+(R()-0.5)*rr*0.8,0.2,0.2,0.18,mulc(c,1.12),Math.floor(R()*999),null,4,6,false);
   y0=y1-0.02;rr*=0.70+R()*0.1;ox+=(R()-0.5)*r*0.28;oz+=-R()*r*0.16;}}
 buildRidge=(o=>function(mb,i,j,th,rr){const q=shIn(i,j);if(!q||q[0]!==0||shPass(i,j))return o(mb,i,j,th,rr);
  let d=4;for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++)if(shOpen(i+a,j+b))d=Math.min(d,Math.max(Math.abs(a),Math.abs(b)));
  const gy=terrainH(i+0.5,j+0.5),south=shOpen(i,j-1)||shOpen(i,j-2)||shOpen(i+1,j-1)||shOpen(i-1,j-1),c=ROCK[Math.floor(rr()*3)],x=i+0.5+(rr()-0.5)*0.35,z=j+0.5+(rr()-0.5)*0.35;
  if(d===1){mesa(mb,x,gy-0.2,z,0.72+rr()*0.18,south?0.45+rr()*0.2:0.75+rr()*0.75,rr,c,TOP);if(rr()<0.25)rockMesh(mb,x+(rr()-0.5)*1.2,gy-0.05,z+(rr()-0.5)*1.2,0.24,0.22,0.22,mulc(c,1.05),i*31+j,null,4,6,false);}
  else if(rr()<(d===2?0.42:0.3))mesa(mb,x,gy-0.3,z,1.05+rr()*0.5,(south?0.6:1.35)+rr()*(south?0.3:1.5),rr,mulc(c,0.95),mulc(TOP,0.96));})(buildRidge);
 // ---- yol: sunaktan tapınağa ve çakal çukuruna ----
 const ROAD=[];// [[x,z]..] orta çizgiler
  const gz=(x,z)=>{const o=MAP.obj[z*MAP.W+x];return walk(x,z)||!!(o&&o.gate);};// kapalı bölüm geçidi de yol sayılır
 function road(tx,tz,w=1.1){const W=MAP.W,sx=Math.floor(SHR.x),sz=Math.floor(SHR.z)+(tz>SHR.z?2:3);let ex=Math.floor(tx),ez=Math.floor(tz);
  if(!gz(ex,ez)){let b=9;const X0=ex,Z0=ez;for(let q=-4;q<=4;q++)for(let p=-4;p<=4;p++){const d=Math.hypot(p,q);if(d<b&&gz(X0+p,Z0+q)){b=d;ex=X0+p;ez=Z0+q;}}if(b===9)return;}
  const rc=new Set();for(const p of ROAD)for(const q of p)rc.add(Math.floor(q[1])*W+Math.floor(q[0]));const K=(x,z)=>z*W+x,D=new Map([[K(sx,sz),0]]),pv=new Map(),open=[[0,sx,sz]],near=(x,z)=>{let n=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)if(!gz(x+a,z+b))n++;return n;};
  while(open.length){let bi=0;for(let i=1;i<open.length;i++)if(open[i][0]<open[bi][0])bi=i;const[d,x,z]=open.splice(bi,1)[0];if(x===ex&&z===ez)break;if(d>D.get(K(x,z)))continue;
   for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const X=x+a,Z=z+b;if(X<2||Z<2||X>=N-2||Z>=N-2||!gz(X,Z)||a&&b&&!(gz(x+a,z)&&gz(x,z+b)))continue;const c=d+(Math.hypot(a,b)+near(X,Z)*0.7)*(rc.has(K(X,Z))?0.3:1)+(MAP.g[K(X,Z)]===GP||rc.has(K(X,Z))?0:0.35);if(c<(D.has(K(X,Z))?D.get(K(X,Z)):1e9)-1e-6){D.set(K(X,Z),c);pv.set(K(X,Z),K(x,z));open.push([c,X,Z]);}}}
  let k=K(ex,ez);if(!pv.has(k))return;let p=[];while(k!==undefined){p.push([k%W+0.5,Math.floor(k/W)+0.5]);k=pv.get(k);}p.reverse();
  for(let t=0;t<4;t++)p=p.map((q,i)=>i&&i<p.length-1?[(p[i-1][0]+q[0]*2+p[i+1][0])/4,(p[i-1][1]+q[1]*2+p[i+1][1])/4]:q);
  const o=[p[0]];let c=0;for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[x,z]=p[i],l=Math.hypot(x-a,z-b);if(!l)continue;for(let u=0.1;u<=l;u+=0.1){c+=0.1;if(c>=0.5){c=0;o.push([a+(x-a)*u/l,b+(z-b)*u/l]);}}}if(o.length<4)return;o.w=w;ROAD.push(o);}
 const PT={x:0,z:0};
 const JK={x:0,z:0};
 uploadGD=(o=>function(){ROAD.length=0;const __inler=window.__inler;try{const sp=regSpots(0),L=MAP.regions[0].L;road(L.x+L.F/2,L.y+L.F+1.2,1.25);const Z=zones12(0),z=Z.find(q=>q.t==="cakal");if(z){JK.x=z.x;JK.z=z.z;road(z.x,z.z-2.5);}
   // bütün yaratık bölgeleri, in kapısı, mekânlar, ışınlanma kapısı ve sonraki haritanın geçidi
   for(const q of Z)if(q!==z&&q.t!=="guard")road(q.x,q.z);
   const la=__inler&&__inler[0];if(la)road(la.x+la.ux*8.2,la.z+la.uz*8.2);
   for(const k of["fire","well","dead","burrow","cart"]){for(let i=0;i<N*N;i++){const x=i%N,y=Math.floor(i/N),ob=MAP.obj[y*MAP.W+x];if(ob&&ob.k===k&&ob.t==="x12"){road(x+0.5,y+2.2,0.8);break;}}}
   const pp=MAP.passes.find(q=>q.a===0);if(pp){const e={E:[-1,0],W:[1,0],S:[0,-1],N:[0,1]}[pp.dir];road(pp.x+e[0]*1.5,pp.z+e[1]*1.5,1.25);}
   const s=ptSpot(0);if(s){PT.x=s.x;PT.z=s.z;road(s.x,s.z+1.4,0.8);}
   for(const p of ROAD)for(const[x,z]of p)for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const X=Math.floor(x+a*0.75),Z=Math.floor(z+b*0.75),k=Z*MAP.W+X;if(MAP.g[k]===G0&&!MAP.lm[k])MAP.g[k]=GP;}}catch(e){console.warn("yol",e);}o();})(uploadGD);
// ---- evler ----
 const HM={uev1:"yev1",uev2:"yev2",uev3:"yev3",ufirin:"yfirin",palm:"ypalm2"};
 propsInit=(o=>function(){const C=[];if(MAP)for(let z=0;z<N;z++)for(let x=0;x<N;x++){const o=MAP.obj[z*MAP.W+x];if(o&&o.t==="m"&&HM[o.k]){C.push(o);o.t="y";}}try{o();}finally{for(const o of C)o.t="m";}for(const p of PROPS)if(inU(p.x,p.z)&&p.big)p.tint=[0.80,0.69,0.66];})(propsInit);
 const PL=["#c08a66","#a5684c","#84503f"].map(H),PL2=["#b57a5a","#965842","#774538"].map(H),TRM=["#dcb890","#bd9270","#96684f"].map(H),RF=H("#9a6248"),TL=H("#2a9c92"),TLD=H("#1c6f6c"),GLW=H("#ffb45a"),CLO=[["#7a3558","#c99a6a"],["#24807c","#d2a878"],["#a13c38","#d2a878"]].map(a=>a.map(H));
 // duvar gövdesi: temel, kabartma payandalar, turkuaz çini kuşak, basamaklı mazgal
 const body=(mb,x0,z0,x1,z1,y,h,P,sd)=>{const R=rng(sd),tp=0.07;mb.bbox(x0,y,z0,x1,y+h,z1,0.08,RF,P[0],P[1],0,tp);
   const n=Math.max(2,Math.round((x1-x0)/0.75));for(let k=0;k<=n;k++){const u=x0+0.12+(x1-x0-0.24)*k/n;mb.box(u-0.09,y,z1-0.06,u+0.09,y+h-0.1,z1+0.05,TRM[0],mulc(P[0],1.08),P[1]);}
   mb.box(x0+0.02,y+h-0.3,z0+0.02,x1-0.02,y+h-0.16,z1+0.0,TL,TL,TLD);
   const pw=0.17,m=0.2,ed=(a,b,c,d)=>mb.box(a,y+h,b,c,y+h+0.17,d,TRM[0],TRM[1],TRM[2]);ed(x0,z0,x1,z0+pw);ed(x0,z1-pw,x1,z1);ed(x0,z0+pw,x0+pw,z1-pw);ed(x1-pw,z0+pw,x1,z1-pw);
   const cr=(a,b)=>{mb.box(a-0.15,y+h+0.15,b-pw/2,a+0.15,y+h+0.15+m*0.6,b+pw/2,TRM[0],TRM[1],TRM[2]);mb.box(a-0.08,y+h+0.15+m*0.55,b-pw/2,a+0.08,y+h+0.15+m*1.15,b+pw/2,TRM[0],TRM[1],TRM[2]);};
   const c=Math.max(2,Math.round((x1-x0)/0.62));for(let k=0;k<c;k++){const u=x0+(x1-x0)*(k+0.5)/c;if(R()<0.9)cr(u,z1-pw/2);if(R()<0.85)cr(u,z0+pw/2);}},
  door=(mb,x,z,y,w,h)=>{mb.bbox(x-w-0.1,y,z-0.05,x+w+0.1,y+h+0.13,z+0.07,0.03,TRM[0],TRM[1],TRM[2]);mb.box(x-w,y,z,x+w,y+h,z+0.085,K12.dark,K12.dark);mb.box(x-w-0.1,y+h+0.13,z-0.05,x+w+0.1,y+h+0.2,z+0.1,TL,TL,TLD);mb.box(x-w*0.8,y,z+0.02,x+w*0.8,y+h*0.42,z+0.092,mulc(GLW,0.75),mulc(GLW,0.75),null,0.8);},
  win=(mb,x,z,y)=>{mb.box(x-0.17,y,z-0.03,x+0.17,y+0.36,z+0.05,TRM[0],TRM[1],TRM[2]);mb.box(x-0.1,y+0.06,z,x+0.1,y+0.3,z+0.065,GLW,GLW,null,0.9);mb.box(x-0.015,y+0.06,z,x+0.015,y+0.3,z+0.075,K12.woodD,K12.woodD);},
  awn=(mb,x0,x1,z,y,l,c)=>{const n=Math.round((x1-x0)/0.24),e=[(x0+x1)/2,y-2,z];for(let k=0;k<n;k++){const a=x0+(x1-x0)*k/n,b=x0+(x1-x0)*(k+1)/n,q=c[k%2];mb.quad([a,y,z],[b,y,z],[b,y-0.26,z+l],[a,y-0.26,z+l],q,e);mb.tri([a,y-0.26,z+l],[b,y-0.26,z+l],[(a+b)/2,y-0.42,z+l],mulc(q,0.85),[e[0],y,z]);}for(const u of[x0+0.05,x1-0.05])mb.cyl(u,0,z+l-0.05,0.045,0.04,y-0.25,6,K12.woodD);},
  foot=(mb,d,w)=>{poly(mb,d.x,d.z+0.05,w*0.74,0.1,-0.02,mulc(SLAB[1],0.86),Math.floor(d.s*999),0.52,0.82);};
 // ---- dekor parçaları ----
 const poly=(mb,x,z,r,h,y,c,sd,a0,sq=0.85)=>{const R=rng(sd),n=6,P=[];for(let k=0;k<n;k++){const a=a0+k/n*6.283+(R()-0.5)*0.35,d=r*(0.86+R()*0.26);P.push([x+Math.cos(a)*d,z+Math.sin(a)*d*sq]);}for(let k=0;k<n;k++){const p=P[k],q=P[(k+1)%n];if(p[1]+q[1]>2*z-r*0.5)mb.quad([p[0],y,p[1]],[q[0],y,q[1]],[x+(q[0]-x)*0.93,y+h,z+(q[1]-z)*0.93],[x+(p[0]-x)*0.93,y+h,z+(p[1]-z)*0.93],mulc(c,0.72),[x,y,z]);const o=P[0];if(k&&k<n-1)mb.tri([x+(o[0]-x)*0.93,y+h,z+(o[1]-z)*0.93],[x+(p[0]-x)*0.93,y+h,z+(p[1]-z)*0.93],[x+(q[0]-x)*0.93,y+h,z+(q[1]-z)*0.93],c,[x,y-1,z]);}};
 const OB=D12.bone,OS=D12.skull;
 Object.assign(D12,{
  yev1(mb,d){const w=d.f*0.445,{x,z}=d,s=Math.floor(d.s*999);foot(mb,d,w*2);body(mb,x-w,z-w*0.85,x+w,z+w*0.85,0.05,1.3,PL,s);
   body(mb,x-w*0.72,z-w*0.75,x+w*0.3,z+w*0.15,1.35,0.85,PL2,s+1);win(mb,x-w*0.21,z+w*0.15,1.7);door(mb,x-w*0.3,z+w*0.85,0.05,0.23,0.72);win(mb,x+w*0.5,z+w*0.85,0.5);awn(mb,x-w*0.72,x+w*0.12,z+w*0.86,1.12,0.55,CLO[s%3]);
   for(let k=0;k<3;k++){mb.xf(M4.chain(M4.T(x-w*0.55+k*w*0.34,1.95,z+w*0.1),M4.Rx(Math.PI/2)));mb.cyl(0,0,0,0.05,0.05,0.24,6,K12.woodL,true,0,K12.woodD);}mb.xf(null);pot12(mb,x+w*0.62,z+w*1.02,1.1);pot12(mb,x+w*0.86,z+w*0.98,0.8);
   mb.box(x+w*0.42,1.36,z-w*0.4,x+w*0.82,1.42,z+w*0.4,CLO[(s+1)%3][0],CLO[(s+1)%3][0]);},
  yev2(mb,d){const w=d.f*0.445,{x,z}=d,s=Math.floor(d.s*999);foot(mb,d,w*2);body(mb,x-w,z-w*0.8,x+w*0.25,z+w*0.8,0.05,1.75,PL,s);body(mb,x+w*0.2,z-w*0.55,x+w,z+w*0.85,0.05,1.05,PL2,s+2);
   door(mb,x-w*0.38,z+w*0.8,0.05,0.24,0.78);win(mb,x-w*0.38,z+w*0.8,1.08);win(mb,x+w*0.6,z+w*0.85,0.42);const q=x-w*0.38;for(const u of[-1,1])mb.box(q+u*0.42-0.09,0.75,z+w*0.8+0.05,q+u*0.42+0.09,1.4,z+w*0.8+0.09,CLO[s%3][0],CLO[s%3][0]);
   mb.smooth=true;mb.sph(x-w*0.38,1.8,z-0.05,w*0.42,w*0.4,w*0.42,TL,7,12,0,true);mb.cyl(x-w*0.38,1.8+w*0.38,z-0.05,0.04,0,0.24,6,K12.gold);mb.smooth=false;
   for(let k=0;k<5;k++)mb.bbox(x+w*0.28,1.1+k*0.13-0.05,z-w*0.5+k*0.17,x+w*0.52,1.1+k*0.13+0.08,z-w*0.5+k*0.17+0.2,0.02,TRM[0],TRM[1],TRM[2]);pot12(mb,x+w*0.95,z+w*1.0,1.2);},
  yev3(mb,d){const w=d.f*0.445,{x,z}=d,s=Math.floor(d.s*999);foot(mb,d,w*2);body(mb,x-w,z-w*0.75,x+w,z+w*0.6,0.05,1.2,PL2,s);door(mb,x+w*0.35,z+w*0.6,0.05,0.23,0.7);win(mb,x-w*0.5,z+w*0.6,0.5);
   // çatıda gölgelik
   const c=CLO[(s+2)%3],y=2.05;for(const a of[-1,1])for(const b of[-1,1])mb.cyl(x-w*0.3+a*w*0.45,1.25,z-w*0.07+b*w*0.42,0.05,0.045,y-1.25-(b>0?0.12:0),6,K12.woodD);const n=7,X0=x-w*0.85,X1=x+w*0.25;for(let k=0;k<n;k++){const a=X0+(X1-X0)*k/n,b=X0+(X1-X0)*(k+1)/n;mb.quad([a,y,z-w*0.58],[b,y,z-w*0.58],[b,y-0.14,z+w*0.44],[a,y-0.14,z+w*0.44],c[k%2],[a,0,z]);mb.tri([a,y-0.14,z+w*0.44],[b,y-0.14,z+w*0.44],[(a+b)/2,y-0.32,z+w*0.44],mulc(c[k%2],0.82),[a,y,z-1]);}
   awn(mb,x-w*0.02,x+w*0.74,z+w*0.61,1.08,0.62,CLO[s%3]);pot12(mb,x-w*0.86,z+w*0.82,1.2);pot12(mb,x-w*0.6,z+w*0.86,0.85);mb.bbox(x+w*0.5,1.25,z-w*0.4,x+w*0.75,1.5,z-w*0.1,0.03,K12.woodL,K12.wood,K12.woodD);},
  yfirin(mb,d){const w=d.f*0.42,{x,z}=d;foot(mb,d,w*2);mb.cyl(x,0.05,z,w*0.95,w*0.92,0.3,10,TRM[1],true,0,TRM[0]);mb.smooth=true;mb.sph(x,0.33,z,w*0.84,w*0.95,w*0.84,PL[0],7,12,0,true);mb.smooth=false;mb.cyl(x,0.3+w*0.22,z,w*0.86,w*0.84,0.12,12,TL,true,0,TLD);mb.cyl(x,0.28+w*0.82,z-0.02,w*0.26,w*0.2,0.42,8,PL2[1],true,0,K12.dark);
   mb.bbox(x-w*0.36,0.05,z+w*0.55,x+w*0.36,0.36+w*0.42,z+w*0.95,0.04,TRM[0],TRM[1],TRM[2]);mb.box(x-w*0.23,0.18,z+w*0.6,x+w*0.23,0.28+w*0.3,z+w*0.965,K12.dark,K12.dark);mb.box(x-w*0.2,0.18,z+w*0.6,x+w*0.2,0.34,z+w*0.975,K12.fire,K12.fire,null,1);pot12(mb,x+w*0.85,z+w*0.75,1.1);pot12(mb,x-w*0.8,z+w*0.8,0.9);},
  bone(mb,d){if(!inU(d.x,d.z))return OB(mb,d);const b=(x,z,a,l)=>{mb.xf(M4.chain(M4.T(x,0.05,z),M4.Ry(a)));mb.box(-l/2,-0.03,-0.032,l/2,0.035,0.032,K12.bone,K12.boneD);for(const s of[-1,1])for(const q of[-1,1])mb.box(s*l/2-0.045,-0.04,q*0.035-0.035,s*l/2+0.045,0.05,q*0.035+0.035,K12.bone,K12.boneD);mb.xf(null);};b(d.x,d.z,d.s*6.283,0.42+d.s*0.2);if(d.s>0.5)b(d.x+0.2,d.z+0.14,d.s*9,0.32);},
  skull(mb,d){if(!inU(d.x,d.z))return OS(mb,d);mb.xf(M4.chain(M4.T(d.x,0.13,d.z),M4.Ry(d.s*6.283)));mb.smooth=true;mb.sph(0,0.03,0,0.17,0.16,0.19,K12.bone,4,7);mb.smooth=false;mb.box(-0.08,-0.13,0.06,0.08,-0.02,0.18,K12.boneD,K12.boneD);for(const s of[-1,1])mb.box(s*0.065-0.035,0,0.13,s*0.065+0.035,0.075,0.185,K12.dark,K12.dark);mb.xf(null);},
  ypalm2(mb,d){D12.ypalm(mb,d);D12.yedge(mb,{x:d.x+0.3,z:d.z+0.22,s:d.s});D12.yedge(mb,{x:d.x-0.28,z:d.z+0.18,s:1-d.s});},
  yslab(mb,d){poly(mb,d.x,d.z,d.r,0.05,0,SLAB[Math.floor(d.s*2.99)],Math.floor(d.s*9999),d.s*6);
   if(d.g){mb.xf(M4.chain(M4.T(d.x,0.056,d.z),M4.Ry(d.s*1.2-0.6)));const g=d.r*0.5;for(const[a,b,c,e]of[[-0.7,-0.6,-0.5,0.7],[-0.15,-0.7,0.05,0.2],[0.4,-0.6,0.6,0.7],[-0.35,0.35,0.3,0.55]])mb.box(a*g,0,b*g,c*g,0.012,e*g,TQ,TQ,TQ,1);mb.xf(null);}},
  yedge(mb,d){rockMesh(mb,d.x,-0.02,d.z,0.15+d.s*0.09,0.15+d.s*0.1,0.14+d.s*0.07,mulc(ROCK[Math.floor(d.s*2.99)],1.12),Math.floor(d.s*999),null,3,5,false);},
  ycac(mb,d){const h=0.75+d.s*0.7,c=CAC[d.s>0.5?1:0],x=d.x,z=d.z,arm=(a,y,l)=>{const dx=Math.cos(a)*0.26,dz=Math.sin(a)*0.26;mb.xf(M4.chain(M4.T(x,y,z),M4.Ry(-a),M4.Rz(-Math.PI/2+0.15)));mb.cyl(0,0,0,0.075,0.075,0.3,7,c);mb.xf(null);mb.cyl(x+dx,y,z+dz,0.08,0.07,l,7,mulc(c,1.06),true,0,mulc(c,1.25));mb.sph(x+dx,y+l,z+dz,0.07,0.06,0.07,mulc(c,1.18),3,7);};
   mb.cyl(x,-0.03,z,0.14,0.13,h,8,c,true,0,mulc(c,1.2));mb.sph(x,h-0.03,z,0.13,0.11,0.13,mulc(c,1.18),4,8);arm(d.s*6.28,h*0.42,h*0.42);if(d.s>0.35)arm(d.s*6.28+2.6,h*0.58,h*0.3);if(d.s>0.6)mb.sph(x,h+0.09,z,0.06,0.06,0.06,H("#f0557a"),3,6);},
  ypalm(mb,d){const x=d.x,z=d.z,h=1.5+d.s*0.9,b=(d.s-0.5)*0.7;let px=x,pz=z;for(let k=0;k<4;k++){const y=h*k/4,nx=x+b*Math.pow((k+1)/4,2);mb.xf(M4.chain(M4.T(px,y,pz),M4.Rz(-(nx-px)/(h/4)*0.9)));mb.cyl(0,-0.02,0,0.12-k*0.014,0.1-k*0.014,h/4+0.05,5,mulc(TRK,k%2?0.92:1.08),false);mb.xf(null);px=nx;}
   for(let k=0;k<13;k++){const up=k>=8,a=(up?k/5+0.1:k/8)*6.283+d.s*3,c=mulc(PALM[k%2],up?1.18:1),L=(up?0.72:1.05)+((k*7)%3)*0.1,dx=Math.cos(a),dz=Math.sin(a),sx=-dz*0.2,sz=dx*0.2,p=(u,v)=>[px+dx*L*u,h+v,z+dz*L*u],S=(q,w)=>[[q[0]-sx*w,q[1]-0.09,q[2]-sz*w],[q[0]+sx*w,q[1]-0.09,q[2]+sz*w]],e=up?0.22:0;const A=p(0.03,0.05),B=p(0.38,0.24+e),C=p(0.78,0.04+e),E=p(1.05,-0.42+e*0.6),b=S(B,1),q=S(C,0.8),o=[px,-9,z],l=mulc(c,1.16);
    mb.tri(A,b[0],B,c,o);mb.tri(A,B,b[1],l,o);mb.quad(b[0],q[0],C,B,mulc(c,0.94),o);mb.quad(B,C,q[1],b[1],mulc(c,1.1),o);mb.tri(q[0],E,C,mulc(c,0.84),o);mb.tri(C,E,q[1],c,o);}
   for(let k=0;k<3;k++)mb.sph(px+Math.cos(k*2.1)*0.1,h-0.04,z+Math.sin(k*2.1)*0.1,0.075,0.08,0.075,H("#a8542c"),2,5);},
  ygrass(mb,d){const R=rng(Math.floor(d.s*9999)),n=9;for(let k=0;k<n;k++){const a=k/n*6.283+R()*0.4,h=0.2+R()*0.24,l=0.1+R()*0.14,w=0.04,dx=Math.cos(a),dz=Math.sin(a),c=k%3?H("#d8a24e"):H("#b9823a");mb.triN([d.x-dz*w,0,d.z+dx*w],[d.x+dz*w,0,d.z-dx*w],[d.x+dx*l,h,d.z+dz*l],[dx*0.4,1,dz*0.4],[dx*0.4,1,dz*0.4],[dx*0.4,1,dz*0.4],c,0);}},
  ytorch(mb,d){const{x,z}=d,c=K12.stone;poly(mb,x,z,0.32,0.16,0,SLAB[1],7,0.3,1);mb.bbox(x-0.12,0.14,z-0.12,x+0.12,1.0,z+0.12,0.03,SLAB[2],SLAB[1],SLAB[0]);mb.box(x-0.125,0.55,z-0.125,x+0.125,0.62,z+0.125,TQ,TQ,TQ,1);mb.cyl(x,1.0,z,0.12,0.24,0.16,8,SLD,true,0,K12.dark);mb.cyl(x,1.12,z,0.17,0,0.5,7,K12.fire,false,1);mb.cyl(x+0.05,1.12,z+0.06,0.1,0,0.32,6,K12.fire2,false,1);},
  yribs(mb,d){// yarı gömülü dev kaburga
   const M=M4.chain(M4.T(d.x,0,d.z),M4.Ry(d.a||0));mb.smooth=true;for(let k=0;k<5;k++){const u=-1.5+k*0.72,r=0.95-Math.abs(k-2)*0.14;for(const s of[-1,1]){let p=null;for(let t=0;t<=6;t++){const a=t/6*2.15,q=[u+t*0.03,Math.sin(a)*r*1.35-0.1,s*(0.12+Math.cos(a)*-r+r)];if(p){const dx=q[0]-p[0],dy=q[1]-p[1],dz=q[2]-p[2],l=Math.hypot(dx,dy,dz);mb.xf(M4.chain(M,M4.T(p[0],p[1],p[2]),M4.Ry(Math.atan2(dx,dz)),M4.Rx(Math.acos(Math.max(-1,Math.min(1,dy/l))))));mb.cyl(0,0,0,0.15-t*0.015,0.135-t*0.015,l+0.03,6,t>4?RIB:mulc(RIBD,0.95+t*0.03));}p=q;}}}
   for(let k=0;k<8;k++){mb.xf(M4.chain(M,M4.T(-1.75+k*0.47,0.05,0)));mb.sph(0,0,0,0.24,0.2,0.2,k%2?RIB:RIBD,5,8);}mb.smooth=false;mb.xf(null);},
  yskull(mb,d){const M=M4.chain(M4.T(d.x,0.28,d.z),M4.Ry(d.a||0),M4.Rx(0.18));mb.xf(M);mb.smooth=true;mb.sph(0,0.12,-0.1,0.5,0.42,0.52,RIB,7,11);mb.smooth=false;mb.bbox(-0.27,-0.28,0.2,0.27,0.12,0.92,0.1,RIB,RIBD,RIBD);for(const s of[-1,1]){mb.sph(s*0.24,0.16,0.3,0.13,0.14,0.1,K12.dark,5,8);mb.xf(M4.chain(M,M4.T(s*0.42,0.3,-0.2),M4.Rz(-s*0.9)));mb.cyl(0,0,0,0.12,0,0.6,6,RIBD,false);mb.xf(M);for(let k=0;k<3;k++)mb.cyl(s*0.2,-0.42,0.4+k*0.18,0,0.05,0.16,4,RIB);}mb.sph(0,-0.02,0.92,0.09,0.06,0.05,K12.dark,4,6);mb.xf(null);},
  ystep(mb,d){poly(mb,d.x,d.z,d.r,0.09,-0.02,d.c||H("#8f5a44"),Math.floor(d.s*9999),d.s*6,0.8);}
 });
 if(window.__IC)__IC[0]=[H("#9a5038"),H("#7f3f30")];// Sırtlan Reisi'nin ini de kızıl kaya
 // ---- surlar: büyük taş bloklar, çini kuşak; geçit kuleleri ----
 B12.wall=(o=>function(mb,ob,i,j){if(!inU(i,j)||ob.k!=="wall")return o(mb,ob,i,j);const R=rng(i*91+j*57),hz=ob.hz,x=i+0.5,z=j+0.5;
  if(ob.nx){mb.bbox(x-0.62,-0.05,z-0.62,x+0.62,0.34,z+0.62,0.08,TRM[0],TRM[1],TRM[2]);mb.bbox(x-0.5,0.34,z-0.5,x+0.5,2.1,z+0.5,0.08,PL[0],PL[0],PL[1],0,0.08);mb.box(x-0.47,1.55,z-0.47,x+0.47,1.76,z+0.47,TL,TL,TLD);
   for(const[a,b,c,e]of[[-0.2,0.6,-0.12,1.35],[-0.02,0.95,0.06,1.35],[0.14,0.6,0.22,1.35],[-0.2,0.6,0.1,0.68]])mb.box(x+a,b,z+0.44,x+c,e,z+0.505,TQ,TQ,TQ,1);
   mb.bbox(x-0.6,2.1,z-0.6,x+0.6,2.32,z+0.6,0.06,TRM[0],TRM[1],TRM[2]);for(const a of[-1,1])for(const b of[-1,1])mb.box(x+a*0.44-0.14,2.3,z+b*0.44-0.14,x+a*0.44+0.14,2.55,z+b*0.44+0.14,TRM[0],TRM[1],TRM[2]);
   mb.cyl(x,2.3,z,0.18,0.32,0.18,8,SLD,true,0,K12.dark);mb.cyl(x,2.44,z,0.24,0,0.62,7,K12.fire,false,1);mb.cyl(x+0.06,2.44,z+0.07,0.14,0,0.42,6,K12.fire2,false,1);return;}
  const h=0.85+R()*0.75,B=(u0,u1,y0,y1,w,P,b=0.06)=>hz?mb.bbox(i+u0,y0,z-w,i+u1,y1,z+w,b,P[0],P[1],P[2]):mb.bbox(x-w,y0,j+u0,x+w,y1,j+u1,b,P[0],P[1],P[2]);
  B(-0.01,1.01,-0.05,0.3,0.44,TRM,0.04);const m=0.4+R()*0.2;B(0,m-0.01,0.3,0.3+h*0.55,0.34,PL);B(m+0.01,1,0.3,0.3+h*0.5,0.34,PL2);
  if(R()<0.8){B(0.02,0.98,0.28+h*0.5,0.28+h*0.68,0.36,TRM,0.03);const u=R()*0.35;B(u,u+0.5+R()*0.1,0.28+h*0.66,0.3+h,0.31,R()<0.5?PL:PL2);if(R()<0.4)B(u+0.12,u+0.4,0.3+h,0.5+h,0.27,TRM,0.03);}
  if(R()<0.4)rockMesh(mb,i+0.2+R()*0.6,0,j+(hz?1.02:R()),0.2+R()*0.12,0.2,0.2,mulc(ROCK[2],1.05),i*3+j,null,4,6,false);})(B12.wall);
 // ---- kayalar: dağılmış yuvarlak taş yerine küçük basamaklı kayalık ----
 B12.rock=(o=>function(mb,ob,i,j){if(!inU(i,j))return o(mb,ob,i,j);const R=rng(Math.floor(ob.s*9999));mesa(mb,ob.x,-0.1,ob.z,0.56,ob.h+0.25,R,ROCK[Math.floor(ob.s*2.99)],TOP);rockMesh(mb,ob.x+0.45,-0.03,ob.z+0.35,0.22,0.24,0.2,ROCK[2],i*7+j,null,4,6,false);})(B12.rock);
 D12.stones=(o=>function(mb,d){if(!inU(d.x,d.z))return o(mb,d);const R=rng(Math.floor(d.s*9999));mesa(mb,d.x,-0.05,d.z,0.3+d.s*0.12,0.3+d.s*0.15,R,ROCK[Math.floor(d.s*2.99)],TOP);rockMesh(mb,d.x+0.38,-0.02,d.z+0.18,0.14,0.14,0.13,ROCK[2],4,null,4,6,false);})(D12.stones);
 // ---- ışınlanma kapısı: basamaklı taş kaide, iki yazıtlı kule, çinili kemer ----
 PTMR[0]=(()=>{const z0=-0.95,R0=1.2,cy=1.5,b=new MB(),a=new MB(),l=new MB(),D=new MB(),am=H("#ffb03a");
  for(const[r,h,y,c]of[[1.62,0.1,0,SLAB[1]],[1.36,0.1,0.09,SLAB[0]],[1.05,0.07,0.18,mulc(SLAB[2],0.95)]]){b.smooth=false;b.cyl(0,y,0,r,r*0.97,h,8,mulc(c,0.7),true,0,c);}
  b.cyl(0,0.25,0,0.8,0.8,0.015,24,TQ,true,1,TQ);b.cyl(0,0.255,0,0.7,0.7,0.02,24,SLAB[1],true,0,SLAB[1]);b.cyl(0,0.275,0,0.36,0.36,0.01,8,TQ,true,1,TQ);b.cyl(0,0.28,0,0.27,0.27,0.015,8,SLAB[0],true,0,SLAB[0]);
  for(let k=0;k<8;k++){const q=k/8*6.283+0.39;b.box(Math.cos(q)*1.2-0.05,0.18,Math.sin(q)*1.2-0.05,Math.cos(q)*1.2+0.05,0.205,Math.sin(q)*1.2+0.05,TQ,TQ,TQ,1);}
  a.smooth=false;for(const s of[-1,1]){const x=s*1.42;a.bbox(x-0.44,0,z0-0.4,x+0.44,0.3,z0+0.4,0.06,TRM[0],TRM[1],TRM[2]);a.bbox(x-0.35,0.3,z0-0.32,x+0.35,2.35,z0+0.32,0.06,PL[0],PL[0],PL[1],0,0.06);a.box(x-0.33,1.75,z0-0.3,x+0.33,1.95,z0+0.31,TL,TL,TLD);a.bbox(x-0.42,2.35,z0-0.38,x+0.42,2.52,z0+0.38,0.04,TRM[0],TRM[1],TRM[2]);a.bbox(x-0.29,2.5,z0-0.26,x+0.29,2.72,z0+0.26,0.04,TRM[0],TRM[1],TRM[2]);a.bbox(x-0.17,2.7,z0-0.15,x+0.17,2.92,z0+0.15,0.03,TRM[0],TRM[1],TRM[2]);
   for(const[p,q,c,e]of[[-0.14,0.75,-0.07,1.55],[0.02,1.1,0.09,1.55],[-0.14,0.75,0.12,0.83]])a.box(x+p,q,z0+0.26,x+c,e,z0+0.335,TQ,TQ,TQ,1);}
  for(let k=0;k<11;k++){const q=(k+0.5)/11*Math.PI;a.xf(M4.chain(M4.T(Math.cos(q)*R0,cy+Math.sin(q)*R0,z0),M4.Rz(q)));const c=k===5?TRM:k%2?PL:TRM;a.bbox(-0.17,-0.19,-0.26,k===5?0.34:0.2,0.19,k===5?0.32:0.26,0.04,c[0],c[0],c[1]);if(k%2&&k!==5)a.box(-0.05,-0.07,0.2,0.09,0.07,0.275,TQ,TQ,TQ,1);}a.xf(null);
  a.box(-1.1,0.28,z0-0.08,1.1,0.4,z0+0.08,TRM[1],TRM[1]);
  a.smooth=true;const sun=(m,c,e)=>{m.smooth=true;m.xf(M4.chain(M4.T(0,cy+R0+0.1,z0+0.31),M4.Rx(Math.PI/2)));m.cyl(0,0,0,0.17,0.17,0.06,16,c,true,e,c);m.xf(null);};sun(a,am,1);sun(l,H("#4f3a38"),0);
  D.smooth=true;D.xf(M4.chain(M4.T(0,cy-0.02,z0),M4.Rx(Math.PI/2)));for(const[r,c,h]of[[1.09,"#0e5f68",0.05],[0.84,"#1fa69e",0.06],[0.56,"#5fe6d4",0.07],[0.27,"#fff0c4",0.08]])D.cyl(0,-h/2,0,r,r,h,28,H(c),true,1,H(c));
  D.xf(null);D.box(-1.03,0.4,z0-0.02,1.03,cy-0.35,z0+0.02,H("#0e5f68"),H("#0e5f68"),null,1);
  return{base:upload(b),arch:upload(a),dead:upload(l),disc:upload(D),col:["120,245,225","255,200,110"]};})();
 // ---- yerleştirme: ortası boş, kenarlar dolu ----
 function dress(){const R=rng(1507),W=MAP.W,S=SHR,put=(k,x,z,o)=>DECO.push(Object.assign({k,x,z,s:R()},o)),gr=(x,z)=>x>=0&&z>=0&&x<N&&z<N&&MAP.g[z*W+x]===GR,ok=(x,z)=>walk(Math.floor(x),Math.floor(z));
  for(let i=DECO.length-1;i>=0;i--)if(DECO[i].y15)DECO.splice(i,1);const n0=DECO.length;
  const busy=[];for(const q of ZN12[0]||[])for(const c of q.camps)busy.push(c);const pr=(x,z)=>{let m=9;for(const p of ROAD)for(const q of p){const d=Math.hypot(q[0]-x,q[1]-z);if(d<m)m=d;}return m;};
  // yol taşları, kenar taşları, meşaleler. Yollar birleştiği yerde taşlar üst üste binmez
  const SL=new Map(),sk=(x,z)=>Math.floor(z)*W+Math.floor(x),hit=(x,z,d)=>{for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)for(const q of SL.get(sk(x+a,z+b))||[])if(Math.hypot(q[0]-x,q[1]-z)<d)return true;return false;},
   slab=(X,Z,r,g)=>{if(!ok(X,Z)&&!(X>1&&Z>1&&gz(Math.floor(X),Math.floor(Z)))||Math.hypot(X-S.x,Z-S.z+0.4)<2.45||Math.hypot(X-S.x,Z-S.z-1.95)<1.1||PT.x&&Math.hypot(X-PT.x,Z-PT.z)<1.0||hit(X,Z,0.47))return;const k=sk(X,Z);if(!SL.has(k))SL.set(k,[]);SL.get(k).push([X,Z]);put("yslab",X,Z,{r,g});};
  const TC=[],ED=[];
  ROAD.forEach((p,ri)=>{const w=p.w||1.1;let tc=3+ri%4,px=p[0][0],pz=p[0][1],n=0;for(let i=1;i<p.length;i++){const[x,z]=p[i],dx=x-px,dz=z-pz,l=Math.hypot(dx,dz)||1;tc+=l;px=x;pz=z;n++;const nx=-dz/l,nz=dx/l,wt=w*Math.min(1,0.45+(p.length-i)*0.12);
    for(let q=-3;q<=3;q++){const o=(q+(n%2?0.5:0))*0.555;if(Math.abs(o)>wt+0.02||R()<0.045)continue;slab(x+nx*o+(R()-0.5)*0.07,z+nz*o+(R()-0.5)*0.07,0.285+R()*0.05,R()<0.06);}
    for(const s of[-1,1])if(R()<0.4){const o=w+0.34+R()*0.2,X=x+nx*o*s,Z=z+nz*o*s;if(ok(X,Z)&&pr(X,Z)>w+0.2&&Math.hypot(X-S.x,Z-S.z)>2.8&&(!PT.x||Math.hypot(X-PT.x,Z-PT.z)>1.9))ED.push([X,Z]);}
    if(tc>8.5){const s=n%2?1:-1;for(const q of[s,-s]){const X=Math.floor(x+nx*(w+0.8)*q)+0.5,Z=Math.floor(z+nz*(w+0.8)*q)+0.5,k=Math.floor(Z)*W+Math.floor(X);if(!ok(X,Z)||MAP.obj[k]||pr(X,Z)<1.35||Math.hypot(X-S.x,Z-S.z)<3.5||PT.x&&Math.hypot(X-PT.x,Z-PT.z)<4.6||TC.some(c=>Math.hypot(c[0]-X,c[1]-Z)<7))continue;let c=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)if(!ok(X+a,Z+b))c++;if(c>1)continue;tc=0;TC.push([X,Z]);put("ytorch",X,Z);MAP.obj[k]={t:"occ",y15:1};break;}}}});
  for(const[X,Z]of ED)if(hit(X,Z,0.95)&&!hit(X,Z,0.46))put("yedge",X,Z);
  // ışınlanma kapısının çevresi: taş halka
  if(PT.x)for(let q=0;q<2;q++){const n=q?17:12,d=q?1.75:1.2;for(let k=0;k<n;k++){const a=(k+q*0.5)/n*6.283;slab(PT.x+Math.cos(a)*d,PT.z+Math.sin(a)*d,0.29,k%4===0);}}
  // muhafızın önündeki dövüş alanı ve bulmaca yerleri: iç içe taş halkalar
  const disc=(x,z,r0,r1)=>{for(let r=r0,q=0;r<=r1;r+=0.56,q++){const n=Math.max(1,Math.round(r*6.283/0.6));for(let k=0;k<n;k++){const a=(k+(q%2)*0.5)/n*6.283;slab(x+Math.cos(a)*r,z+Math.sin(a)*r,0.285+R()*0.03,q%3===2&&k%3===0);}}};
  {const b=regSpots(0);if(b&&b.boss)disc(b.boss.x+0.5,b.boss.z+1.6,0,3.95);disc(S.x,S.z-0.75,2.95,4.7);disc(PL12.well.x,PL12.well.z,1.5,4.1);disc(PL12.seal.x,PL12.seal.z,1.7,3.6);}
  // evler ve fırın: taş ocağından çıkmış gibi, haritanın renklerinde
  for(let z=0;z<N;z++)for(let x=0;x<N;x++){const o=MAP.obj[z*W+x];if(!o||o.t!=="m"||!HM[o.k])continue;put(HM[o.k],x+o.f/2,z+o.f/2,{f:o.f});}
  // kayalık dipleri: palmiye, kaktüs ve kuru ot kümeleri (kayanın içinde durur, yolu kapatmaz)
  for(let z=2;z<N-2;z++)for(let x=2;x<N-2;x++){if(!gr(x,z))continue;let sx=0,sz=0,n=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)if(ok(x+a,z+b)){sx+=a;sz+=b;n++;}if(!n)continue;const l=Math.hypot(sx,sz)||1,X=x+0.5+sx/l*0.52,Z=z+0.5+sz/l*0.52,q=R();if(shPass(x,z))continue;
   const south=ok(x,z-1);if(q<0.09&&!south)put("ypalm",X,Z);else if(q<0.21)put("ycac",X,Z);else if(q<0.55)put("ygrass",x+0.5+sx/l*(0.75+R()*0.4),z+0.5+sz/l*(0.75+R()*0.4));else if(q<0.66)put("ystep",x+0.5+sx/l*0.7,z+0.5+sz/l*0.7,{r:0.6+R()*0.35});}
  // açık alanda seyrek otlar
  for(let k=0;k<150;k++){const x=3+R()*(N-6),z=3+R()*(N-6);if(!ok(x,z)||pr(x,z)<1.9||busy.some(c=>Math.hypot(c[0]-x,c[1]-z)<2))continue;for(let j=0;j<2+R()*2;j++)put("ygrass",x+(R()-0.5)*0.9,z+(R()-0.5)*0.7);}
  // çakal çukuru: dev kaburgalar, kafatası, kemik yığınları
  if(JK.x){const spots=[];for(let k=0;k<500&&spots.length<4;k++){const a=R()*6.283,d=3.6+R()*6,x=JK.x+Math.cos(a)*d*1.3,z=JK.z+Math.sin(a)*d*0.8;if(!ok(x,z)||!ok(x+1.4,z)||!ok(x-1.4,z)||pr(x,z)<2.6||busy.some(c=>Math.hypot(c[0]-x,c[1]-z)<2.7)||spots.some(c=>Math.hypot(c[0]-x,c[1]-z)<5))continue;spots.push([x,z]);}
   spots.forEach(([x,z],i)=>{if(i%2===0)put("yribs",x,z,{a:(R()-0.5)*0.9});else put("yskull",x,z,{a:(R()-0.5)*0.9});for(let k=0;k<7;k++)put(k%3?"bone":"skull",x+(R()-0.5)*3.4,z+(R()-0.5)*2.4);});}
  for(let i=n0;i<DECO.length;i++)DECO[i].y15=1;}
 setupSpecials=(o=>function(){o();try{dress();}catch(e){console.warn("dekor",e);}})(setupSpecials);
 // ---- kenarlar hafif koyu: göz ortaya gider; rüzgârla uçan kum ----
 const vg=document.createElement("div");vg.id="yvig";vg.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:1;opacity:0;transition:opacity .8s;background:radial-gradient(ellipse 78% 62% at 50% 50%,rgba(40,10,34,0) 55%,rgba(34,10,34,.5) 100%)";document.body.insertBefore(vg,document.getElementById("ov").nextSibling);
 let wt=0,von=-1;updCombat=(o=>function(dt){o(dt);const on=CURR===0&&!ZG.on&&!ARN.on?1:0;if(on!==von){von=on;vg.style.opacity=on;}if(!on||SETS.q===0)return;wt-=dt;if(wt<=0){wt=0.42;spr(KC.tw,cam.x-6+Math.random()*9,0.35+Math.random()*0.9,cam.z-7+Math.random()*13,0.09,0.05,2.4,{col:"255,205,150",vx:2.6,vy:0.05,kp:1,a:0.7});}})(updCombat);
 window.__y15={H,TRM,PL,PL2,TL,TLD,TQ,GLW,RF,SLAB,SLD,poly,body,win,withPal};
 window.__yz={ROAD,JK,PT,n:()=>DECO.filter(d=>d.y15).length};
}
