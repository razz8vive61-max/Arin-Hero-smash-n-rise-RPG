// ================= v15: Uruşa'nın yeni görünümü — kızıl gün batımı çölü, basamaklı kayalıklar, taş yol, yaratık bölgesine göre dekor =================
// Zemin deseni gölgelendiricide çizilir (build_deneme: YZG). Eski görünüme dönmek için: localStorage arin_yz=0
if(YZG&&BIGM&&MSHAPE){
 const H=s=>hex(s),ROCK=["#8c4434","#77382e","#9c5039"].map(H),TOP=H("#a8644a"),BAND=H("#bd8260"),SLAB=["#cdb08a","#bb9b78","#dcc19b"].map(H),SLD=H("#8a5a42"),TQ=H("#35e0cf"),CAC=["#4f8a55","#3f7348"].map(H),PALM=["#4f9a4c","#3c803f"].map(H),TRK=H("#8a5638"),RIB=K12.bone,RIBD=K12.boneD;
 // ---- ışık: güneş alçak ve turuncu, gölgeler morumsu ----
 Object.assign(ENVR[0],{sky:H("#c98a6a"),skyL:[0.70,0.58,0.80],gnd:[0.50,0.29,0.30],sun:[1.03,0.86,0.69],amb:0.55,light:nrm([0.62,0.74,0.40]),tint:[1,1,1]});
 K12.rock=H("#96503a");
 // ---- kayalıklar: üst üste binen, düz tepeli kızıl katmanlar ----
 function mesa(mb,x,y,z,r,h,R,c,cap){const n=5+Math.floor(R()*4),a0=R()*6.283,rad=[];for(let k=0;k<n;k++)rad.push(0.72+R()*0.52);const T=h>1.5?3:h>0.75?2:1;let y0=y,rr=r,ox=0,oz=0;
  for(let t=0;t<T;t++){const hh=(h+0.0001)*(T===1?1:T===2?[0.58,0.42][t]:[0.42,0.33,0.25][t]),q=0.9,P=(k,s,yy)=>{const a=a0+(k%n)/n*6.283,d=rr*rad[k%n]*s;return[x+ox+Math.cos(a)*d,yy,z+oz+Math.sin(a)*d*0.92];},mid=[x+ox,y0+hh*0.5,z+oz],y1=y0+hh,yb=y0+hh*0.68;
   for(let k=0;k<n;k++){const f=0.86+((k*3+t)%4)*0.05;mb.quad(P(k,1.04,y0),P(k+1,1.04,y0),P(k+1,0.97,yb),P(k,0.97,yb),mulc(c,f*(t%2?1.1:0.96)),mid);mb.quad(P(k,0.99,yb),P(k+1,0.99,yb),P(k+1,q,y1),P(k,q,y1),mulc(BAND,f*(t%2?0.86:0.94)),mid);mb.tri([x+ox,y1,z+oz],P(k,q,y1),P(k+1,q,y1),mulc(cap,0.96+((k*5)%3)*0.03),[x+ox,y0,z+oz]);}
   if(t===T-1&&h>0.9&&R()<0.3)rockMesh(mb,x+ox+(R()-0.5)*rr*0.8,y1-0.05,z+oz+(R()-0.5)*rr*0.8,0.2,0.2,0.18,mulc(c,1.12),Math.floor(R()*999),null,4,6,false);
   y0=y1-0.02;rr*=0.70+R()*0.1;ox+=(R()-0.5)*r*0.28;oz+=-R()*r*0.16;}}
 buildRidge=(o=>function(mb,i,j,th,rr){const q=shIn(i,j);if(!q||q[0]!==0||shPass(i,j))return o(mb,i,j,th,rr);
  let d=4;for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++)if(shOpen(i+a,j+b))d=Math.min(d,Math.max(Math.abs(a),Math.abs(b)));
  const gy=terrainH(i+0.5,j+0.5),south=shOpen(i,j-1)||shOpen(i,j-2)||shOpen(i+1,j-1)||shOpen(i-1,j-1),c=ROCK[Math.floor(rr()*3)],x=i+0.5+(rr()-0.5)*0.35,z=j+0.5+(rr()-0.5)*0.35;
  if(d===1){mesa(mb,x,gy-0.2,z,0.72+rr()*0.18,south?0.45+rr()*0.2:0.75+rr()*0.75,rr,c,TOP);if(rr()<0.25)rockMesh(mb,x+(rr()-0.5)*1.2,gy-0.05,z+(rr()-0.5)*1.2,0.24,0.22,0.22,mulc(c,1.05),i*31+j,null,4,6,false);}
  else if(rr()<(d===2?0.42:0.3))mesa(mb,x,gy-0.3,z,1.05+rr()*0.5,(south?0.6:1.35)+rr()*(south?0.3:1.5),rr,mulc(c,0.95),mulc(TOP,0.96));})(buildRidge);
 // ---- yol: sunaktan tapınağa ve çakal çukuruna ----
 const ROAD=[];// [[x,z]..] orta çizgiler
 function road(tx,tz){const W=MAP.W,sx=Math.floor(SHR.x),sz=Math.floor(SHR.z)+(tz>SHR.z?2:3),ex=Math.floor(tx),ez=Math.floor(tz),K=(x,z)=>z*W+x,D=new Map([[K(sx,sz),0]]),pv=new Map(),open=[[0,sx,sz]],near=(x,z)=>{let n=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)if(!walk(x+a,z+b))n++;return n;};
  while(open.length){let bi=0;for(let i=1;i<open.length;i++)if(open[i][0]<open[bi][0])bi=i;const[d,x,z]=open.splice(bi,1)[0];if(x===ex&&z===ez)break;if(d>D.get(K(x,z)))continue;
   for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const X=x+a,Z=z+b;if(X<2||Z<2||X>=N-2||Z>=N-2||!walk(X,Z))continue;const c=d+Math.hypot(a,b)+near(X,Z)*0.7+(MAP.g[K(X,Z)]===GP?-0.35:0);if(c<(D.has(K(X,Z))?D.get(K(X,Z)):1e9)-1e-6){D.set(K(X,Z),c);pv.set(K(X,Z),K(x,z));open.push([c,X,Z]);}}}
  let k=K(ex,ez);if(!pv.has(k))return;let p=[];while(k!==undefined){p.push([k%W+0.5,Math.floor(k/W)+0.5]);k=pv.get(k);}p.reverse();
  for(let t=0;t<4;t++)p=p.map((q,i)=>i&&i<p.length-1?[(p[i-1][0]+q[0]*2+p[i+1][0])/4,(p[i-1][1]+q[1]*2+p[i+1][1])/4]:q);
  const o=[p[0]];let c=0;for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[x,z]=p[i],l=Math.hypot(x-a,z-b);if(!l)continue;for(let u=0.1;u<=l;u+=0.1){c+=0.1;if(c>=0.5){c=0;o.push([a+(x-a)*u/l,b+(z-b)*u/l]);}}}ROAD.push(o);}
 const JK={x:0,z:0};
 uploadGD=(o=>function(){ROAD.length=0;try{const sp=regSpots(0),L=MAP.regions[0].L;road(L.x+L.F/2,L.y+L.F+1.2);const z=zones12(0).find(q=>q.t==="cakal");if(z){JK.x=z.x;JK.z=z.z;road(z.x,z.z-2.5);}
   for(const p of ROAD)for(const[x,z]of p)for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const X=Math.floor(x+a*0.75),Z=Math.floor(z+b*0.75),k=Z*MAP.W+X;if(MAP.g[k]===G0&&!MAP.lm[k])MAP.g[k]=GP;}}catch(e){console.warn("yol",e);}o();})(uploadGD);
 // ---- dekor parçaları ----
 const poly=(mb,x,z,r,h,y,c,sd,a0,sq=0.85)=>{const R=rng(sd),n=6,P=[];for(let k=0;k<n;k++){const a=a0+k/n*6.283+(R()-0.5)*0.35,d=r*(0.86+R()*0.26);P.push([x+Math.cos(a)*d,z+Math.sin(a)*d*sq]);}for(let k=0;k<n;k++){const p=P[k],q=P[(k+1)%n];mb.quad([p[0],y,p[1]],[q[0],y,q[1]],[x+(q[0]-x)*0.93,y+h,z+(q[1]-z)*0.93],[x+(p[0]-x)*0.93,y+h,z+(p[1]-z)*0.93],mulc(c,0.72),[x,y,z]);mb.tri([x,y+h,z],[x+(p[0]-x)*0.93,y+h,z+(p[1]-z)*0.93],[x+(q[0]-x)*0.93,y+h,z+(q[1]-z)*0.93],c,[x,y-1,z]);}};
 Object.assign(D12,{
  yslab(mb,d){poly(mb,d.x,d.z,d.r,0.05,0,SLAB[Math.floor(d.s*2.99)],Math.floor(d.s*9999),d.s*6);
   if(d.g){mb.xf(M4.chain(M4.T(d.x,0.056,d.z),M4.Ry(d.s*1.2-0.6)));const g=d.r*0.5;for(const[a,b,c,e]of[[-0.7,-0.6,-0.5,0.7],[-0.15,-0.7,0.05,0.2],[0.4,-0.6,0.6,0.7],[-0.35,0.35,0.3,0.55]])mb.box(a*g,0,b*g,c*g,0.012,e*g,TQ,TQ,TQ,1);mb.xf(null);}},
  yedge(mb,d){rockMesh(mb,d.x,-0.02,d.z,0.15+d.s*0.09,0.15+d.s*0.1,0.14+d.s*0.07,mulc(ROCK[Math.floor(d.s*2.99)],1.12),Math.floor(d.s*999),null,4,6,false);},
  ycac(mb,d){const h=0.75+d.s*0.7,c=CAC[d.s>0.5?1:0],x=d.x,z=d.z,arm=(a,y,l)=>{const dx=Math.cos(a)*0.26,dz=Math.sin(a)*0.26;mb.xf(M4.chain(M4.T(x,y,z),M4.Ry(-a),M4.Rz(-Math.PI/2+0.15)));mb.cyl(0,0,0,0.075,0.075,0.3,7,c);mb.xf(null);mb.cyl(x+dx,y,z+dz,0.08,0.07,l,7,mulc(c,1.06),true,0,mulc(c,1.25));mb.sph(x+dx,y+l,z+dz,0.07,0.06,0.07,mulc(c,1.18),3,7);};
   mb.cyl(x,-0.03,z,0.14,0.13,h,8,c,true,0,mulc(c,1.2));mb.sph(x,h-0.03,z,0.13,0.11,0.13,mulc(c,1.18),4,8);arm(d.s*6.28,h*0.42,h*0.42);if(d.s>0.35)arm(d.s*6.28+2.6,h*0.58,h*0.3);if(d.s>0.6)mb.sph(x,h+0.09,z,0.06,0.06,0.06,H("#f0557a"),3,6);},
  ypalm(mb,d){const x=d.x,z=d.z,h=1.5+d.s*0.9,b=(d.s-0.5)*0.7;let px=x,pz=z;for(let k=0;k<5;k++){const y=h*k/5,nx=x+b*Math.pow((k+1)/5,2);mb.xf(M4.chain(M4.T(px,y,pz),M4.Rz(-(nx-px)/(h/5)*0.9)));mb.cyl(0,-0.02,0,0.12-k*0.012,0.1-k*0.012,h/5+0.05,7,mulc(TRK,k%2?0.92:1.08));mb.xf(null);px=nx;}
   for(let k=0;k<13;k++){const up=k>=8,a=(up?k/5+0.1:k/8)*6.283+d.s*3,c=mulc(PALM[k%2],up?1.18:1),L=(up?0.72:1.05)+((k*7)%3)*0.1,dx=Math.cos(a),dz=Math.sin(a),sx=-dz*0.2,sz=dx*0.2,p=(u,v)=>[px+dx*L*u,h+v,z+dz*L*u],S=(q,w)=>[[q[0]-sx*w,q[1]-0.09,q[2]-sz*w],[q[0]+sx*w,q[1]-0.09,q[2]+sz*w]],e=up?0.22:0;const A=p(0.03,0.05),B=p(0.38,0.24+e),C=p(0.78,0.04+e),E=p(1.05,-0.42+e*0.6),b=S(B,1),q=S(C,0.8),o=[px,-9,z],l=mulc(c,1.16);
    mb.tri(A,b[0],B,c,o);mb.tri(A,B,b[1],l,o);mb.quad(b[0],q[0],C,B,mulc(c,0.94),o);mb.quad(B,C,q[1],b[1],mulc(c,1.1),o);mb.tri(q[0],E,C,mulc(c,0.84),o);mb.tri(C,E,q[1],c,o);}
   for(let k=0;k<3;k++)mb.sph(px+Math.cos(k*2.1)*0.1,h-0.04,z+Math.sin(k*2.1)*0.1,0.075,0.08,0.075,H("#a8542c"),4,6);},
  ygrass(mb,d){const R=rng(Math.floor(d.s*9999)),n=9;for(let k=0;k<n;k++){const a=k/n*6.283+R()*0.4,h=0.2+R()*0.24,l=0.1+R()*0.14,w=0.04,dx=Math.cos(a),dz=Math.sin(a),c=k%3?H("#d8a24e"):H("#b9823a");mb.triN([d.x-dz*w,0,d.z+dx*w],[d.x+dz*w,0,d.z-dx*w],[d.x+dx*l,h,d.z+dz*l],[dx*0.4,1,dz*0.4],[dx*0.4,1,dz*0.4],[dx*0.4,1,dz*0.4],c,0);}},
  ytorch(mb,d){const{x,z}=d,c=K12.stone;poly(mb,x,z,0.32,0.16,0,SLAB[1],7,0.3,1);mb.bbox(x-0.12,0.14,z-0.12,x+0.12,1.0,z+0.12,0.03,SLAB[2],SLAB[1],SLAB[0]);mb.box(x-0.125,0.55,z-0.125,x+0.125,0.62,z+0.125,TQ,TQ,TQ,1);mb.cyl(x,1.0,z,0.12,0.24,0.16,8,SLD,true,0,K12.dark);mb.cyl(x,1.12,z,0.17,0,0.5,7,K12.fire,false,1);mb.cyl(x+0.05,1.12,z+0.06,0.1,0,0.32,6,K12.fire2,false,1);},
  yribs(mb,d){// yarı gömülü dev kaburga
   const M=M4.chain(M4.T(d.x,0,d.z),M4.Ry(d.a||0));mb.smooth=true;for(let k=0;k<5;k++){const u=-1.5+k*0.72,r=0.95-Math.abs(k-2)*0.14;for(const s of[-1,1]){let p=null;for(let t=0;t<=6;t++){const a=t/6*2.15,q=[u+t*0.03,Math.sin(a)*r*1.35-0.1,s*(0.12+Math.cos(a)*-r+r)];if(p){const dx=q[0]-p[0],dy=q[1]-p[1],dz=q[2]-p[2],l=Math.hypot(dx,dy,dz);mb.xf(M4.chain(M,M4.T(p[0],p[1],p[2]),M4.Ry(Math.atan2(dx,dz)),M4.Rx(Math.acos(Math.max(-1,Math.min(1,dy/l))))));mb.cyl(0,0,0,0.15-t*0.015,0.135-t*0.015,l+0.03,6,t>4?RIB:mulc(RIBD,0.95+t*0.03));}p=q;}}}
   for(let k=0;k<8;k++){mb.xf(M4.chain(M,M4.T(-1.75+k*0.47,0.05,0)));mb.sph(0,0,0,0.24,0.2,0.2,k%2?RIB:RIBD,5,8);}mb.smooth=false;mb.xf(null);},
  yskull(mb,d){const M=M4.chain(M4.T(d.x,0.28,d.z),M4.Ry(d.a||0),M4.Rx(0.18));mb.xf(M);mb.smooth=true;mb.sph(0,0.12,-0.1,0.5,0.42,0.52,RIB,7,11);mb.smooth=false;mb.bbox(-0.27,-0.28,0.2,0.27,0.12,0.92,0.1,RIB,RIBD,RIBD);for(const s of[-1,1]){mb.sph(s*0.24,0.16,0.3,0.13,0.14,0.1,K12.dark,5,8);mb.xf(M4.chain(M,M4.T(s*0.42,0.3,-0.2),M4.Rz(-s*0.9)));mb.cyl(0,0,0,0.12,0,0.6,6,RIBD,false);mb.xf(M);for(let k=0;k<3;k++)mb.cyl(s*0.2,-0.42,0.4+k*0.18,0,0.05,0.16,4,RIB);}mb.sph(0,-0.02,0.92,0.09,0.06,0.05,K12.dark,4,6);mb.xf(null);},
  ystep(mb,d){poly(mb,d.x,d.z,d.r,0.09,-0.02,d.c||H("#8f5a44"),Math.floor(d.s*9999),d.s*6,0.8);}
 });
 // ---- yerleştirme: ortası boş, kenarlar dolu ----
 function dress(){const R=rng(1507),W=MAP.W,S=SHR,put=(k,x,z,o)=>DECO.push(Object.assign({k,x,z,s:R()},o)),gr=(x,z)=>x>=0&&z>=0&&x<N&&z<N&&MAP.g[z*W+x]===GR,ok=(x,z)=>walk(Math.floor(x),Math.floor(z));
  for(let i=DECO.length-1;i>=0;i--)if(DECO[i].y15)DECO.splice(i,1);const n0=DECO.length;
  const busy=[];for(const q of ZN12[0]||[])for(const c of q.camps)busy.push(c);const pr=(x,z)=>{let m=9;for(const p of ROAD)for(const q of p){const d=Math.hypot(q[0]-x,q[1]-z);if(d<m)m=d;}return m;};
  // yol taşları, kenar taşları, meşaleler
  ROAD.forEach((p,ri)=>{let ac=0,tc=ri?2:3,px=p[0][0],pz=p[0][1],n=0;for(let i=1;i<p.length;i++){const[x,z]=p[i],dx=x-px,dz=z-pz,l=Math.hypot(dx,dz)||1;ac+=l;tc+=l;px=x;pz=z;ac=0;n++;const nx=-dz/l,nz=dx/l;
    for(const o of n%2?[-0.84,-0.28,0.28,0.84]:[-1.1,-0.55,0,0.55,1.1]){if(R()<0.05)continue;const X=x+nx*o+(R()-0.5)*0.07,Z=z+nz*o+(R()-0.5)*0.07;if(ok(X,Z)&&Math.hypot(X-S.x,Z-S.z)>2.4)put("yslab",X,Z,{r:0.285+R()*0.05,g:R()<0.07});}
    for(const s of[-1,1])if(R()<0.45){const o=1.42+R()*0.2,X=x+nx*o*s,Z=z+nz*o*s;if(ok(X,Z)&&Math.hypot(X-S.x,Z-S.z)>2.8)put("yedge",X,Z);}
    if(tc>7.5){tc=0;const s=n%2?1:-1;for(const q of[s,-s]){const X=x+nx*1.85*q,Z=z+nz*1.85*q;if(ok(X,Z)&&pr(X,Z)>1.5&&Math.hypot(X-S.x,Z-S.z)>3.5){const k=Math.floor(Z)*W+Math.floor(X);if(!MAP.obj[k]){put("ytorch",Math.floor(X)+0.5,Math.floor(Z)+0.5);MAP.obj[k]={t:"occ"};}break;}}}}});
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
 window.__yz={ROAD,JK,n:()=>DECO.filter(d=>d.y15).length};
}
