// ================= v15: Uruşa'nın yeni görünümü — kızıl gün batımı çölü, basamaklı kayalıklar, taş yol, yaratık bölgesine göre dekor =================
// Zemin deseni gölgelendiricide çizilir (build_deneme: YZG). Eski görünüme dönmek için: localStorage arin_yz=0
if(YZG&&BIGM&&MSHAPE){
 const H=s=>hex(s),NR=5;let ROCK,TOP,BAND,SLAB,SLD,TQ,PL,PL2,TRM,RF,TL,TLD,GLW,CLO,GRS,CR=0;// o an çizilen haritanın renkleri
 const STY=[
 {ROCK:["#8c4434","#77382e","#9c5039"],TOP:"#a8644a",BAND:"#bd8260",SLAB:["#cdb08a","#bb9b78","#dcc19b"],SLD:"#8a5a42",TQ:"#35e0cf",PL:["#c08a66","#a5684c","#84503f"],PL2:["#b57a5a","#965842","#774538"],TRM:["#dcb890","#bd9270","#96684f"],RF:"#9a6248",TL:"#2a9c92",TLD:"#1c6f6c",GLW:"#ffb45a",CLO:[["#7a3558","#c99a6a"],["#24807c","#d2a878"],["#a13c38","#d2a878"]],GRS:["#d8a24e","#b9823a"],
  pal:{rock:"#96503a",mud:["#b87e5c","#965c44","#7a4738"],stone:["#c9a584","#a67c62","#85594a"],wood:"#6e4030",woodD:"#4c2a24",woodL:"#8d5840",red:"#a83a3c",redD:"#7c2a34",sand:"#d2a67c",sandD:"#a87654",pot:"#b05a38",potD:"#823f2c"},
  env:{sky:"#c98a6a",skyL:[0.70,0.58,0.80],gnd:[0.50,0.29,0.30],sun:[1.03,0.86,0.69],amb:0.55},vig:"34,10,34",spk:"255,205,150"},
 // Kara Kum Çölü: gece mavisi kara kum, bazalt kayalar, altın rengi yapılar, kehribar ışık
 {ROCK:["#453a4c","#382f40","#51445a"],TOP:"#6b5a66",BAND:"#b0823f",SLAB:["#c4a067","#ac8850","#d3b27c"],SLD:"#6a4a34",TQ:"#ffb63d",PL:["#b98d52","#96693a","#6f4b32"],PL2:["#a87c48","#855b35","#61422e"],TRM:["#dcbb7e","#b99258","#8c683f"],RF:"#7d5a3c",TL:"#3a4f9a",TLD:"#28366e",GLW:"#ffc25e",CLO:[["#8c2f3a","#d8b478"],["#2f4688","#d8b478"],["#6d3b7d","#d8b478"]],GRS:["#c99b4a","#9a7440"],
  pal:{rock:"#4a3e50",mud:["#a98050","#80603f","#5d4636"],stone:["#c4a068","#9b7a4c","#74593c"],wood:"#6b4630",woodD:"#46302a",woodL:"#8c6040",red:"#a5363a",redD:"#76262f",teal:"#3f58ab",tealD:"#2b3d7a",sand:"#5a4d5e",sandD:"#463b4c",pot:"#a8683a",potD:"#774628",leaf:"#a8864a",leafD:"#7f6538"},
  env:{sky:"#4a3f5a",skyL:[0.64,0.60,0.90],gnd:[0.38,0.30,0.44],sun:[1.06,0.88,0.66],amb:0.56},vig:"14,8,34",spk:"255,190,110"},
 // Tuz Şehri: mat gri-mavi tuz ovası, buz mavisi kayalar, lacivert kubbeler
 {ROCK:["#5f82a4","#527392","#6f93b3"],TOP:"#a9c2d6",BAND:"#86b3d2",SLAB:["#b3b1bf","#9f9fb0","#c0bcc4"],SLD:"#5a6a86",TQ:"#5fe2ff",PL:["#b9c6d4","#95a8bd","#7288a3"],PL2:["#a5b6c9","#8398b0","#637a97"],TRM:["#dfe3ea","#b7c2d0","#8b9cb2"],RF:"#8297b0",TL:"#2f66ad",TLD:"#204a82",GLW:"#ffd17a",CLO:[["#2f66ad","#d5dbe6"],["#8a4a9a","#d5dbe6"],["#2c8f9e","#d5dbe6"]],GRS:["#a9c6cf","#86a6b4"],
  pal:{rock:"#6485a5",mud:["#aebdce","#8a9db4","#697e9a"],stone:["#c3cbd8","#9caabd","#7889a1"],wood:"#6b5a60",woodD:"#473d48",woodL:"#8a7678",red:"#3a72b4",redD:"#28528a",teal:"#2f86ad",tealD:"#20607f",sand:"#9fb0c4",sandD:"#8093ab",pot:"#6f8fae",potD:"#4d6b8b",leaf:"#8fb0b4",leafD:"#6d9098"},
  env:{sky:"#6f8aa8",skyL:[0.66,0.76,0.98],gnd:[0.42,0.46,0.62],sun:[0.87,0.82,0.80],amb:0.54},vig:"10,20,52",spk:"215,240,255"},
 // Sessiz Sazlık: koyu yeşil bataklık, mor çamur, yosunlu taş, mor-yeşil ışık
 {ROCK:["#3f4d49","#34403f","#4a5a52"],TOP:"#587a45",BAND:"#2c3638",SLAB:["#98a084","#828c74","#a8ae90"],SLD:"#4a5648",TQ:"#a6ff6e",PL:["#8a8466","#6c6a54","#504f45"],PL2:["#7a785e","#5e5e4c","#46473f"],TRM:["#a9a684","#858566","#64664f"],RF:"#5a5a46",TL:"#6d4a94",TLD:"#4a3168",GLW:"#c79bff",CLO:[["#6d3f8a","#a8a680"],["#3f7a5a","#a8a680"],["#8a3f6a","#a8a680"]],GRS:["#7fa050","#5d7c40"],
  pal:{rock:"#465550",mud:["#7f7a5c","#615e49","#48473b"],stone:["#96a083","#747f69","#566152"],wood:"#5c4636",woodD:"#3b2d28",woodL:"#7a5f48",red:"#7a4a94",redD:"#54336b",teal:"#4a9a70",tealD:"#306b50",sand:"#6a6a4c",sandD:"#4d4f3c",pot:"#7a5f44",potD:"#54402f",leaf:"#6f9a48",leafD:"#4c7034"},
  env:{sky:"#3f5550",skyL:[0.58,0.70,0.74],gnd:[0.32,0.30,0.40],sun:[0.92,0.94,0.70],amb:0.60},vig:"12,8,30",spk:"190,255,140"},
 // Hayaşa Dağları: gölgeli mat kar, gri kaya, koyu ahşap, demirhane ateşi
 {ROCK:["#5d6172","#4e5162","#6b7082"],TOP:"#bcc6d6",BAND:"#777d92",SLAB:["#a39c9e","#8c868c","#b4acaa"],SLD:"#54505c",TQ:"#ff9d45",PL:["#8d8a94","#6e6c7a","#545363"],PL2:["#7d7b87","#605f6e","#494959"],TRM:["#b1adb2","#8c8994","#6a6876"],RF:"#6a5a58",TL:"#a13b34",TLD:"#742a2c",GLW:"#ffb055",CLO:[["#a13b34","#c9b79c"],["#2f5a8c","#c9b79c"],["#6b4a34","#c9b79c"]],GRS:["#a08f72","#7d7060"],
  pal:{rock:"#646879",mud:["#85838e","#676674","#4f4f5f"],stone:["#a4a2ab","#807f8c","#61606f"],wood:"#6a4836",woodD:"#452f2a",woodL:"#8a624a",red:"#a83f34",redD:"#782b2b",teal:"#3a6ea0",tealD:"#294f78",sand:"#9aa3b6",sandD:"#aab4c6",pot:"#80604e",potD:"#584038",leaf:"#5f7f70",leafD:"#465f56"},
  env:{sky:"#66718c",skyL:[0.68,0.74,0.98],gnd:[0.42,0.42,0.56],sun:[0.96,0.86,0.80],amb:0.57},vig:"12,14,44",spk:"235,242,255"}];
 {const hx=v=>typeof v==="string"&&v[0]==="#"?H(v):Array.isArray(v)?v.map(hx):v;for(const S of STY){for(const k in S)if(k!=="env"&&k!=="pal")S[k]=hx(S[k]);for(const k in S.pal)S.pal[k]=hx(S.pal[k]);S.env.sky=H(S.env.sky);}}
 const use=r=>{({ROCK,TOP,BAND,SLAB,SLD,TQ,PL,PL2,TRM,RF,TL,TLD,GLW,CLO,GRS}=STY[r]);CR=r;const p=STY[r].pal;if(p.bone){RIB=p.bone;RIBD=p.boneD;}};use(0);
 const rgA=(x,z)=>{const a=Math.floor(x/N),b=Math.floor(z/N);if(a<0||b<0||a>2||b>2)return -1;const r=regionAtCell(a,b);return r<NR?r:-1;},OX=r=>MAP.regions[r].ox,OZ=r=>MAP.regions[r].oz;
 const CAC=["#4f8a55","#3f7348"].map(H),PALM=["#4f9a4c","#3c803f"].map(H),TRK=H("#8a5638"),BN0=H("#dccaa8"),BN1=H("#a8937a"),lm=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);let RIB=K12.bone,RIBD=K12.boneD;
 STY.forEach(S=>{S.pal.bone=lm(BN0,S.SLAB[0],0.42);S.pal.boneD=lm(BN1,S.SLD,0.42);});THEMES[0].water="#1a6970";// Uruşa nehri: koyu turkuaz
 STY.forEach((S,r)=>Object.assign(ENVR[r],{sky:S.env.sky,skyL:S.env.skyL,gnd:S.env.gnd,sun:S.env.sun,amb:S.env.amb,light:nrm([0.62,0.74,0.40]),tint:[1,1,1]}));
 for(let r=1;r<NR;r++)Object.assign(RG[r].pc,STY[r].pal);
 // ortak nesnelerin (kaya, sütun, mezar taşı, sandık…) renkleri harita çizilirken değişir
 const withPal=(r,fn)=>{const p=CR,A=STY[r].pal,s={};for(const k in A){s[k]=K12[k];K12[k]=A[k];}use(r);try{fn();}finally{Object.assign(K12,s);use(p);}};
 buildObj=(o=>function(mb,ob,i,j){const r=rgA(i,j);if(r<0)return o(mb,ob,i,j);withPal(r,()=>o(mb,ob,i,j));})(buildObj);
 window.V12DECO=function(mb,x0,z0){const q=[];for(const d of DECO)if(d.x>=x0&&d.x<x0+CH&&d.z>=z0&&d.z<z0+CH)q.push(d);const f=d=>{mb.xf(null);mb.smooth=false;D12[d.k](mb,d);mb.xf(null);mb.smooth=false;};
  for(let r=-1;r<NR;r++){const L=q.filter(d=>rgA(d.x,d.z)===r);if(!L.length)continue;if(r<0)L.forEach(f);else withPal(r,()=>L.forEach(f));}};
 // ---- kayalıklar: üst üste binen, düz tepeli kızıl katmanlar ----
 function mesa(mb,x,y,z,r,h,R,c,cap){const n=5+Math.floor(R()*4),a0=R()*6.283,rad=[];for(let k=0;k<n;k++)rad.push(0.72+R()*0.52);const T=h>1.5?3:h>0.75?2:1;let y0=y,rr=r,ox=0,oz=0;
  for(let t=0;t<T;t++){const hh=(h+0.0001)*(T===1?1:T===2?[0.58,0.42][t]:[0.42,0.33,0.25][t]),q=0.9,P=(k,s,yy)=>{const a=a0+(k%n)/n*6.283,d=rr*rad[k%n]*s;return[x+ox+Math.cos(a)*d,yy,z+oz+Math.sin(a)*d*0.92];},mid=[x+ox,y0+hh*0.5,z+oz],y1=y0+hh,yb=y0+hh*0.68;
   for(let k=0;k<n;k++){const f=0.86+((k*3+t)%4)*0.05;{const am=a0+(k+0.5)/n*6.283;if(Math.sin(am)<-0.45){mb.tri([x+ox,y1,z+oz],P(k,q,y1),P(k+1,q,y1),mulc(cap,0.96+((k*5)%3)*0.03),[x+ox,y0,z+oz]);continue;}}mb.quad(P(k,1.04,y0),P(k+1,1.04,y0),P(k+1,0.97,yb),P(k,0.97,yb),mulc(c,f*(t%2?1.1:0.96)),mid);mb.quad(P(k,0.99,yb),P(k+1,0.99,yb),P(k+1,q,y1),P(k,q,y1),mulc(BAND,f*(t%2?0.86:0.94)),mid);mb.tri([x+ox,y1,z+oz],P(k,q,y1),P(k+1,q,y1),mulc(cap,0.96+((k*5)%3)*0.03),[x+ox,y0,z+oz]);}
   if(t===T-1&&h>0.9&&R()<0.3)rockMesh(mb,x+ox+(R()-0.5)*rr*0.8,y1-0.05,z+oz+(R()-0.5)*rr*0.8,0.2,0.2,0.18,mulc(c,1.12),Math.floor(R()*999),null,4,6,false);
   y0=y1-0.02;rr*=0.70+R()*0.1;ox+=(R()-0.5)*r*0.28;oz+=-R()*r*0.16;}}
 buildRidge=(o=>function(mb,i,j,th,rr){const q=shIn(i,j),rg=rgA(i,j);if(rg<0||rg===0&&(!q||shPass(i,j)))return o(mb,i,j,th,rr);withPal(rg,()=>ridge(mb,i,j,th,rr));})(buildRidge);
 function ridge(mb,i,j,th,rr){
  let d=4;for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++)if(shOpen(i+a,j+b))d=Math.min(d,Math.max(Math.abs(a),Math.abs(b)));
  const gy=terrainH(i+0.5,j+0.5),south=shOpen(i,j-1)||shOpen(i,j-2)||shOpen(i+1,j-1)||shOpen(i-1,j-1),c=ROCK[Math.floor(rr()*3)],x=i+0.5+(rr()-0.5)*0.35,z=j+0.5+(rr()-0.5)*0.35;
  let TP=TOP,cB=c;{let n=-1,q=9;for(let k=1;k<=6&&n<0;k++)for(const[a,b]of[[k,0],[-k,0],[0,k],[0,-k]]){const g=rgA(i+a,j+b);if(g>=0&&g!==CR){n=g;q=k;break;}}if(n>=0){const w=0.56-q*0.08;TP=lm(TOP,STY[n].TOP,w);cB=lm(c,STY[n].ROCK[1],w);}}
  if(d===1){mesa(mb,x,gy-0.2,z,0.72+rr()*0.18,south?0.45+rr()*0.2:0.75+rr()*0.75,rr,cB,TP);if(rr()<0.25)rockMesh(mb,x+(rr()-0.5)*1.2,gy-0.05,z+(rr()-0.5)*1.2,0.24,0.22,0.22,mulc(c,1.05),i*31+j,null,4,6,false);}
  else if(rr()<(d===2?0.42:0.3))mesa(mb,x,gy-0.3,z,1.05+rr()*0.5,(south?0.6:1.35)+rr()*(south?0.3:1.5),rr,mulc(cB,0.95),mulc(TP,0.96));}
 // ---- yol: sunaktan tapınağa ve çakal çukuruna ----
 const ROADS=[[],[],[],[],[]],ST={x:0,z:0},PTS=STY.map(()=>({x:0,z:0}));let RR=0;// [harita] → yolların orta çizgileri; RR: yolu çizilen harita
  const gz=(x,z)=>{const o=MAP.obj[z*MAP.W+x];return walk(x,z)||!!(o&&o.gate);};// kapalı bölüm geçidi de yol sayılır
 const NC=new Map(),push=(h,v)=>{let i=h.length;h.push(v);while(i){const p=(i-1)>>1;if(h[p][0]<=v[0])break;h[i]=h[p];i=p;}h[i]=v;},pop=h=>{const t=h[0],v=h.pop(),n=h.length;if(n){let i=0;for(;;){let c=2*i+1;if(c>=n)break;if(c+1<n&&h[c+1][0]<h[c][0])c++;if(h[c][0]>=v[0])break;h[i]=h[c];i=c;}h[i]=v;}return t;};
 function road(tx,tz,w=1.1){const W=MAP.W,x0=OX(RR),z0=OZ(RR),sx=RR?Math.floor(ST.x):Math.floor(SHR.x),sz=RR?Math.floor(ST.z):Math.floor(SHR.z)+(tz>SHR.z?2:3);let ex=Math.floor(tx),ez=Math.floor(tz);
  if(!gz(ex,ez)){let b=9;const X0=ex,Z0=ez;for(let q=-4;q<=4;q++)for(let p=-4;p<=4;p++){const d=Math.hypot(p,q);if(d<b&&gz(X0+p,Z0+q)){b=d;ex=X0+p;ez=Z0+q;}}if(b===9)return;}
  const rc=new Set();for(const p of ROADS[RR])for(const q of p)rc.add(Math.floor(q[1])*W+Math.floor(q[0]));const K=(x,z)=>z*W+x,D=new Float64Array(W*MAP.H).fill(1e9),pv=new Int32Array(W*MAP.H).fill(-1),open=[[0,sx,sz]],near=(x,z)=>{const q=NC.get(K(x,z));if(q!==undefined)return q;let n=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)if(!gz(x+a,z+b))n++;NC.set(K(x,z),n);return n;};
  D[K(sx,sz)]=0;while(open.length){const[d,x,z]=pop(open);if(x===ex&&z===ez)break;if(d>D[K(x,z)])continue;
   for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const X=x+a,Z=z+b;if(X<x0+1||Z<z0+1||X>=x0+N-1||Z>=z0+N-1||!gz(X,Z)||a&&b&&!(gz(x+a,z)&&gz(x,z+b)))continue;const c=d+(Math.hypot(a,b)+near(X,Z)*0.7)*(rc.has(K(X,Z))?0.3:1)+(MAP.g[K(X,Z)]===GP||rc.has(K(X,Z))?0:0.35);if(c<D[K(X,Z)]-1e-6){D[K(X,Z)]=c;pv[K(X,Z)]=K(x,z);push(open,[c,X,Z]);}}}
  let k=K(ex,ez);if(pv[k]<0)return;let p=[];while(k>=0){p.push([k%W+0.5,Math.floor(k/W)+0.5]);k=pv[k];}p.reverse();
  for(let t=0;t<4;t++)p=p.map((q,i)=>i&&i<p.length-1?[(p[i-1][0]+q[0]*2+p[i+1][0])/4,(p[i-1][1]+q[1]*2+p[i+1][1])/4]:q);
  const o=[p[0]];let c=0;for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[x,z]=p[i],l=Math.hypot(x-a,z-b);if(!l)continue;for(let u=0.1;u<=l;u+=0.1){c+=0.1;if(c>=0.5){c=0;o.push([a+(x-a)*u/l,b+(z-b)*u/l]);}}}if(o.length<4)return;o.w=w;ROADS[RR].push(o);}
 const JK={x:0,z:0};
 const objAt=(r,ks,fn)=>{for(const k of ks)for(let i=0;i<N*N;i++){const x=OX(r)+i%N,y=OZ(r)+Math.floor(i/N),ob=MAP.obj[y*MAP.W+x];if(ob&&ob.k===k&&ob.t==="x12"){fn(x,y);break;}}};
 const inwd={E:[-1,0],W:[1,0],S:[0,-1],N:[0,1]};
 function roads(r){RR=r;NC.clear();ROADS[r].length=0;const Z=zones12(r),L=MAP.regions[r].L,la=window.__inler&&__inler[r],pin=MAP.passes.find(p=>p.a===r-1),pp=MAP.passes.find(q=>q.a===r);
   if(r&&pin){const e=inwd[pin.dir];ST.x=pin.x-e[0]*2;ST.z=pin.z-e[1]*2;for(let k=1;k<9&&!walk(Math.floor(ST.x),Math.floor(ST.z));k++){ST.x-=e[0];ST.z-=e[1];}}
   road(L.x+L.F/2,L.y+L.F+1.2,1.25);const z=Z.find(q=>q.t==="cakal");if(z){JK.x=z.x;JK.z=z.z;road(z.x,z.z-2.5);}
   if(r&&pp&&r<4){const e=inwd[pp.dir];road(pp.x+e[0]*1.5,pp.z+e[1]*1.5,1.25);}
   // bütün yaratık bölgeleri, in kapısı, mekânlar, ışınlanma kapısı ve sonraki haritanın geçidi
   for(const q of Z)if(q!==z&&!q.g)road(q.x,q.z);
   if(la)road(la.x+la.ux*8.2,la.z+la.uz*8.2);
   if(!r)objAt(0,["fire","well","dead","burrow","cart"],(x,y)=>road(x+0.5,y+2.2,0.8));
   else for(const k of["def","puz","seal","camp","find1","find2","nest"]){const p=ptR(r,k);road(p.x+(k==="def"?0.5:0),p.z+(k==="seal"?0:2.4),0.8);}
   if(!r&&pp){const e=inwd[pp.dir];road(pp.x+e[0]*1.5,pp.z+e[1]*1.5,1.25);}
   const s=ptSpot(r);if(s){PTS[r].x=s.x;PTS[r].z=s.z;road(s.x,s.z+1.4,0.8);}
   for(const p of ROADS[r])for(const[x,z]of p)for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const X=Math.floor(x+a*0.75),Z=Math.floor(z+b*0.75),k=Z*MAP.W+X;if(MAP.g[k]===G0&&!MAP.lm[k])MAP.g[k]=GP;}}
 uploadGD=(o=>function(){const t0=performance.now();for(let r=0;r<NR;r++)try{roads(r);}catch(e){console.warn("yol",r,e);}window.__tY=performance.now()-t0;o();})(uploadGD);
// ---- evler ----
 const HM={uev1:"yev1",uev2:"yev2",uev3:"yev3",ufirin:"yfirin",palm:"ypalm2",kaya:"ykaya",kemik:"ykemik",tev1:"yev2",tev2:"yev1",tev3:"yev3",kristal:"ykris",sev1:"yhut",sev2:"yhut",sev3:"yhut",saz:"ysaz",hev1:"ykon",hev2:"ykon",hocak:"yocak",kkaya:"ykaya",cam:"ycam"};
 propsInit=(o=>function(){const C=[];if(MAP)for(let r=0;r<NR;r++)for(let z=0;z<N;z++)for(let x=0;x<N;x++){const o=MAP.obj[(OZ(r)+z)*MAP.W+OX(r)+x];if(o&&o.t==="m"&&HM[o.k]){C.push(o);o.t="y";}}try{o();}finally{for(const o of C)o.t="m";}PROPS=PROPS.filter(p=>!(p.big&&rgA(p.x,p.z)>=0));})(propsInit);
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
  bone(mb,d){if(rgA(d.x,d.z)<0)return OB(mb,d);const b=(x,z,a,l)=>{mb.xf(M4.chain(M4.T(x,0.05,z),M4.Ry(a)));mb.box(-l/2,-0.03,-0.032,l/2,0.035,0.032,K12.bone,K12.boneD);for(const s of[-1,1])for(const q of[-1,1])mb.box(s*l/2-0.045,-0.04,q*0.035-0.035,s*l/2+0.045,0.05,q*0.035+0.035,K12.bone,K12.boneD);mb.xf(null);};b(d.x,d.z,d.s*6.283,0.42+d.s*0.2);if(d.s>0.5)b(d.x+0.2,d.z+0.14,d.s*9,0.32);},
  skull(mb,d){if(rgA(d.x,d.z)<0)return OS(mb,d);mb.xf(M4.chain(M4.T(d.x,0.13,d.z),M4.Ry(d.s*6.283)));mb.sph(0,0.03,0,0.17,0.16,0.19,K12.bone,3,6);mb.box(-0.08,-0.13,0.06,0.08,-0.02,0.18,K12.boneD,K12.boneD);for(const s of[-1,1])mb.box(s*0.065-0.035,0,0.13,s*0.065+0.035,0.075,0.185,K12.dark,K12.dark);mb.xf(null);},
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
  ygrass(mb,d){const R=rng(Math.floor(d.s*9999)),n=9;for(let k=0;k<n;k++){const a=k/n*6.283+R()*0.4,h=0.2+R()*0.24,l=0.1+R()*0.14,w=0.04,dx=Math.cos(a),dz=Math.sin(a),c=k%3?GRS[0]:GRS[1];mb.triN([d.x-dz*w,0,d.z+dx*w],[d.x+dz*w,0,d.z-dx*w],[d.x+dx*l,h,d.z+dz*l],[dx*0.4,1,dz*0.4],[dx*0.4,1,dz*0.4],[dx*0.4,1,dz*0.4],c,0);}},
  ytorch(mb,d){const{x,z}=d,c=K12.stone;poly(mb,x,z,0.32,0.16,0,SLAB[1],7,0.3,1);mb.bbox(x-0.12,0.14,z-0.12,x+0.12,1.0,z+0.12,0.03,SLAB[2],SLAB[1],SLAB[0]);mb.box(x-0.125,0.55,z-0.125,x+0.125,0.62,z+0.125,TQ,TQ,TQ,1);mb.cyl(x,1.0,z,0.12,0.24,0.16,8,SLD,true,0,K12.dark);mb.cyl(x,1.12,z,0.17,0,0.5,7,K12.fire,false,1);mb.cyl(x+0.05,1.12,z+0.06,0.1,0,0.32,6,K12.fire2,false,1);},
  yribs(mb,d){// yarı gömülü dev kaburga
   const M=M4.chain(M4.T(d.x,0,d.z),M4.Ry(d.a||0));mb.smooth=false;for(let k=0;k<5;k++){const u=-1.5+k*0.72,r=0.95-Math.abs(k-2)*0.14;for(const s of[-1,1]){let p=null;for(let t=0;t<=6;t++){const a=t/6*2.15,q=[u+t*0.03,Math.sin(a)*r*1.35-0.1,s*(0.12+Math.cos(a)*-r+r)];if(p){const dx=q[0]-p[0],dy=q[1]-p[1],dz=q[2]-p[2],l=Math.hypot(dx,dy,dz);mb.xf(M4.chain(M,M4.T(p[0],p[1],p[2]),M4.Ry(Math.atan2(dx,dz)),M4.Rx(Math.acos(Math.max(-1,Math.min(1,dy/l))))));mb.cyl(0,0,0,0.17-t*0.02,0.15-t*0.02,l+0.03,5,t>4?RIB:mulc(RIBD,0.95+t*0.03));}p=q;}}}
   for(let k=0;k<8;k++){mb.xf(M4.chain(M,M4.T(-1.75+k*0.47,0.05,0)));mb.bbox(-0.2,-0.14,-0.2,0.2,0.2,0.2,0.07,k%2?RIB:RIBD,RIBD,mulc(RIBD,0.85));}mb.xf(null);},
  yskull(mb,d){const M=M4.chain(M4.T(d.x,0.28,d.z),M4.Ry(d.a||0),M4.Rx(0.18));mb.xf(M);mb.sph(0,0.12,-0.1,0.52,0.42,0.54,RIB,4,7);mb.bbox(-0.27,-0.28,0.2,0.27,0.12,0.92,0.1,RIB,RIBD,RIBD);for(const s of[-1,1]){mb.sph(s*0.24,0.16,0.3,0.13,0.14,0.1,K12.dark,5,8);mb.xf(M4.chain(M,M4.T(s*0.42,0.3,-0.2),M4.Rz(-s*0.9)));mb.cyl(0,0,0,0.12,0,0.6,6,RIBD,false);mb.xf(M);for(let k=0;k<3;k++)mb.cyl(s*0.2,-0.42,0.4+k*0.18,0,0.05,0.16,4,RIB);}mb.sph(0,-0.02,0.92,0.09,0.06,0.05,K12.dark,4,6);mb.xf(null);},
  ystep(mb,d){poly(mb,d.x,d.z,d.r,0.09,-0.02,d.c||mulc(ROCK[Math.floor(d.s*2.99)],1.12),Math.floor(d.s*9999),d.s*6,0.8);}
 });
 window.YPST=(mb,x,z)=>{const r=rgA(x,z);if(r<0)return false;withPal(r,()=>D12.ytorch(mb,{x,z}));return true;};// geçit direkleri
 // ---- diğer haritaların ev, bitki ve kaya şekilleri ----
 const crysB=(mb,x,z,s,sd,c=[H("#9fd4ee"),H("#6fb2dc"),H("#c9e8f5")])=>{const R=rng(sd),n=4+Math.floor(R()*3);for(let k=0;k<n;k++){const a=k/n*6.283+R(),d=k?0.28*s:0,h=(k?0.5+R()*0.6:1.35)*s,w=(k?0.13:0.2)*s,t=k?0.42:0.08;mb.xf(M4.chain(M4.T(x+Math.cos(a)*d,-0.05,z+Math.sin(a)*d),M4.Ry(-a),M4.Rz(-t)));mb.cyl(0,0,0,w,w*0.92,h,5,mulc(c[k%3],0.9),false);mb.cyl(0,h,0,w*0.92,0,w*2.1,5,c[2]);}mb.xf(null);};
 const mush=(mb,x,z,s,sd,g)=>{const c=g?H("#8a5ac0"):H("#7a4a8a"),cd=mulc(c,0.6);mb.cyl(x,-0.05,z,0.1*s,0.07*s,0.62*s,6,H("#b9b294"),false);mb.xf(M4.chain(M4.T(x,0.5*s,z),M4.Rz((sd%5-2)*0.05)));mb.cyl(0,0,0,0.42*s,0.3*s,0.12*s,8,c,true,0,c);mb.cyl(0,0.12*s,0,0.3*s,0.08*s,0.16*s,8,mulc(c,1.12),true,0,mulc(c,1.2));mb.cyl(0,-0.03*s,0,0.36*s,0.42*s,0.03*s,8,cd);for(let k=0;k<4;k++){const a=k*1.6+sd;mb.box(Math.cos(a)*0.26*s-0.04*s,0.1*s,Math.sin(a)*0.26*s-0.04*s,Math.cos(a)*0.26*s+0.04*s,0.16*s,Math.sin(a)*0.26*s+0.04*s,H("#c8ff9a"),H("#c8ff9a"),null,1);}mb.xf(null);};
 const lamp=(mb,x,y,z,s=1)=>{mb.box(x-0.09*s,y,z-0.09*s,x+0.09*s,y+0.2*s,z+0.09*s,GLW,GLW,null,1);mb.box(x-0.12*s,y+0.2*s,z-0.12*s,x+0.12*s,y+0.26*s,z+0.12*s,K12.woodD,K12.woodD);mb.box(x-0.11*s,y-0.04*s,z-0.11*s,x+0.11*s,y,z+0.11*s,K12.woodD,K12.woodD);};
 const roofP=(mb,x0,x1,z0,z1,y,h,c,cap)=>{const m=(x0+x1)/2,o=[m,y-3,(z0+z1)/2],n=5;for(let k=0;k<n;k++){const a=z0+(z1-z0)*k/n,b=z0+(z1-z0)*(k+1)/n,f=k%2?0.92:1;mb.quad([x0,y,a],[x0,y,b],[m,y+h,b],[m,y+h,a],mulc(c,f*0.92),o);mb.quad([x1,y,a],[x1,y,b],[m,y+h,b],[m,y+h,a],mulc(c,f*1.06),o);}
  if(cap){const q=0.55,u=0.07;for(const s of[-1,1]){const e=s<0?x0:x1,ex=m+(e-m)*q;mb.quad([ex,y+h*(1-q)+u,z0-0.04],[ex,y+h*(1-q)+u,z1+0.05],[m,y+h+u*1.6,z1+0.05],[m,y+h+u*1.6,z0-0.04],mulc(cap,s<0?0.92:1),o);}mb.tri([m+(x0-m)*q,y+h*(1-q)+u,z1+0.05],[m+(x1-m)*q,y+h*(1-q)+u,z1+0.05],[m,y+h+u*1.6,z1+0.05],mulc(cap,0.88),[m,y,z0]);}};
 const gable=(mb,x0,x1,z,y,h,c)=>mb.tri([x0,y,z],[x1,y,z],[(x0+x1)/2,y+h,z],c,[(x0+x1)/2,y,z-3]);
 Object.assign(D12,{
  // sivri kaya: çölde bazalt dikilitaş, dağda karlı kaya
  ykaya(mb,d){const R=rng(Math.floor(d.s*9999)),b=d.f>1,w=(b?0.95:0.44)*Math.min(1.25,d.sc),h=(b?1.5:0.75)*d.sc;if(CR===1&&!b&&d.s<0.4){mb.bbox(d.x-0.26,-0.05,d.z-0.26,d.x+0.26,0.14,d.z+0.26,0.04,TRM[2],ROCK[0],ROCK[1]);mb.xf(M4.chain(M4.T(d.x,0.1,d.z),M4.Ry(0.4),M4.Rz((d.s-0.2)*0.4)));mb.cyl(0,0,0,0.24,0.13,1.15+d.s,4,ROCK[2],false);mb.cyl(0,1.15+d.s,0,0.13,0,0.2,4,TQ,false,0.9);mb.xf(null);return;}
   mesa(mb,d.x,-0.1,d.z,w,h,R,ROCK[Math.floor(d.s*2.99)],TOP);},
  ykemik(mb,d){const a=(d.s-0.5)*1.2;if(d.s<0.5)D12.yskull(mb,{x:d.x,z:d.z,a});else D12.yribs(mb,{x:d.x,z:d.z,a});},
  ykris(mb,d){if(d.f>1){crysB(mb,d.x,d.z,1.35*Math.min(1.3,d.sc),Math.floor(d.s*999));crysB(mb,d.x+0.55,d.z+0.45,0.6,7);}else crysB(mb,d.x,d.z,0.62+d.s*0.35,Math.floor(d.s*999));},
  ykris0(mb,d){crysB(mb,d.x,d.z,0.4+d.s*0.35,Math.floor(d.s*999));},
  // sazlık evi: kazıklar üstünde, saz damlı
  yhut(mb,d){const w=d.f*0.43,{x,z}=d,s=Math.floor(d.s*999),th=[H("#8d7a48"),H("#75653d")],wl=K12.woodL;for(const a of[-1,0,1])for(const b of[-1,1])mb.cyl(x+a*w*0.8,-0.05,z+b*w*0.72,0.08,0.07,0.5,6,K12.woodD);mb.box(x-w,0.42,z-w*0.9,x+w,0.54,z+w*0.95,K12.woodL,K12.wood,K12.woodD);for(let k=0;k<6;k++)mb.box(x-w+0.02,0.54,z-w*0.9+k*w*0.31,x+w-0.02,0.56,z-w*0.9+k*w*0.31+0.05,K12.woodD,K12.woodD);
   mb.cyl(x,0.54,z-w*0.08,w*0.72,w*0.68,0.95,9,PL[0],false,0);for(const y of[0.75,1.2])mb.cyl(x,y,z-w*0.08,w*0.735,w*0.735,0.07,9,K12.woodD);door(mb,x,z+w*0.58,0.54,0.22,0.66);
   mb.cyl(x,1.4,z-w*0.08,w*1.05,w*0.55,0.55,10,th[0],false);mb.cyl(x,1.93,z-w*0.08,w*0.62,0.05,0.75,10,th[1],false);mb.cyl(x,1.36,z-w*0.08,w*1.0,w*1.06,0.07,10,mulc(th[1],0.7));mb.cyl(x,2.6,z-w*0.08,0.06,0.02,0.3,5,K12.woodD);lamp(mb,x+w*0.62,1.02,z+w*0.78,1.1);mb.cyl(x+w*0.62,0.5,z+w*0.78,0.03,0.03,0.52,5,K12.woodD);
   for(let k=0;k<4;k++)mb.box(x-0.28,0.08+k*0.11,z+w*0.95+(3-k)*0.13,x+0.28,0.14+k*0.11,z+w*0.95+(3-k)*0.13+0.13,K12.woodL,K12.wood);if(d.s>0.4)mush(mb,x-w*0.9,z+w*1.05,0.7,s);pot12(mb,x-w*0.5,z+w*1.1,0.9);},
  ysaz(mb,d){const R=rng(Math.floor(d.s*9999)),n=9;for(let k=0;k<n;k++){const a=k/n*6.283+R(),q=0.1+R()*0.3,x=d.x+Math.cos(a)*q,z=d.z+Math.sin(a)*q,h=0.8+R()*0.75,dx=Math.cos(a)*0.22,dz=Math.sin(a)*0.22,c=k%2?GRS[0]:GRS[1],w=0.045;mb.triN([x-dz/0.22*w,0,z+dx/0.22*w],[x+dz/0.22*w,0,z-dx/0.22*w],[x+dx,h,z+dz],[dx,1,dz],[dx,1,dz],[dx,1,dz],c,0);if(k%3===0){mb.xf(M4.chain(M4.T(x,0,z),M4.Rz(-dx*0.5),M4.Rx(dz*0.5)));mb.cyl(0,0,0,0.018,0.014,h*1.1,4,GRS[1],false);mb.cyl(0,h*0.85,0,0.05,0.045,0.22,5,H("#6e4530"),true,0,H("#6e4530"));mb.xf(null);}}},
  // dağ evi: taş temel, koyu ahşap, karlı sivri çatı
  ykon(mb,d){const w=d.f*0.44,{x,z}=d,s=Math.floor(d.s*999),y=0.62;mb.bbox(x-w,-0.05,z-w*0.82,x+w,y,z+w*0.82,0.07,TRM[1],PL[0],PL[1]);mb.box(x-w*0.93,y,z-w*0.75,x+w*0.93,y+0.85,z+w*0.72,K12.wood,K12.wood,K12.woodD);for(let k=0;k<3;k++)mb.box(x-w*0.95,y+0.22+k*0.26,z-w*0.77,x+w*0.95,y+0.27+k*0.26,z+w*0.75,K12.woodD,K12.woodD);for(const q of[-1,1])mb.box(x+q*w*0.9-0.08,0.5,z+w*0.66,x+q*w*0.9+0.08,y+0.9,z+w*0.8,K12.woodL,K12.woodL,K12.wood);
   gable(mb,x-w*0.95,x+w*0.95,z+w*0.73,y+0.85,1.0,K12.wood);roofP(mb,x-w*1.18,x+w*1.18,z-w*0.95,z+w*0.98,y+0.72,1.2,H("#59424a"),TOP);door(mb,x-w*0.3,z+w*0.82,0,0.23,0.75);win(mb,x+w*0.45,z+w*0.74,y+0.22);win(mb,x,z+w*0.76,y+0.98);mb.bbox(x+w*0.45,y+1.1,z-w*0.5,x+w*0.75,y+2.0,z-w*0.2,0.04,TRM[0],PL[0],PL[1]);mb.box(x+w*0.43,y+2.0,z-w*0.52,x+w*0.77,y+2.08,z-w*0.18,TOP,TOP);
   for(let k=0;k<3;k++){mb.xf(M4.chain(M4.T(x+w*0.55+k*0.17,0.1+(k===1?0.14:0),z+w*0.95),M4.Rx(Math.PI/2)));mb.cyl(0,-0.05,0,0.09,0.09,0.42,6,K12.woodL,true,0,mulc(K12.woodL,1.2));}mb.xf(null);if(s%2)mb.box(x-w*0.92,y+0.1,z+w*0.76,x-w*0.68,y+0.75,z+w*0.8,CLO[s%3][0],CLO[s%3][0]);},
  yocak(mb,d){const w=d.f*0.44,{x,z}=d;mb.bbox(x-w,-0.05,z-w*0.8,x+w,0.35,z+w*0.95,0.07,TRM[1],PL[0],PL[1]);mb.bbox(x-w*0.85,0.3,z-w*0.75,x+w*0.35,1.55,z+w*0.35,0.08,PL[0],PL[0],PL[1],0,0.12);mb.bbox(x-w*0.6,1.5,z-w*0.6,x+w*0.05,2.75,z-w*0.02,0.05,PL2[0],PL2[0],PL2[1],0,0.08);mb.box(x-w*0.66,2.75,z-w*0.66,x+w*0.11,2.87,z+w*0.04,TOP,TRM[1]);mb.cyl(x-w*0.28,2.85,z-w*0.3,0.16,0,0.45,6,K12.fire,false,1);
   mb.box(x-w*0.55,0.36,z+w*0.3,x+w*0.02,1.05,z+w*0.4,K12.dark,K12.dark);mb.box(x-w*0.45,0.36,z+w*0.32,x-w*0.08,0.72,z+w*0.43,K12.fire,K12.fire,null,1);mb.cyl(x-w*0.26,0.4,z+w*0.5,0.2,0,0.5,6,K12.fire2,false,1);roofP(mb,x-w*0.05,x+w*1.1,z-w*0.7,z+w*0.6,1.5,0.6,H("#59424a"),TOP);for(const b of[-0.55,0.5])mb.cyl(x+w*0.95,0.3,z+b*w,0.06,0.06,1.25,6,K12.woodD);
   mb.cyl(x+w*0.5,0.35,z+w*0.45,0.17,0.15,0.3,7,K12.wood);mb.box(x+w*0.5-0.28,0.65,z+w*0.45-0.12,x+w*0.5+0.28,0.82,z+w*0.45+0.12,H("#565b68"),H("#3f434e"));mb.box(x+w*0.5-0.1,0.82,z+w*0.45-0.04,x+w*0.5+0.16,0.86,z+w*0.45+0.04,K12.fire,K12.fire,null,1);},
  // çam: üç kat, üstü mat karlı
  ycam(mb,d){const{x,z}=d,k0=0.85+d.s*0.4,g=[H("#3f6358"),H("#4a7064"),H("#557c6e")];mb.cyl(x,-0.05,z,0.12*k0,0.1*k0,0.5*k0,5,K12.woodD,false);for(let k=0;k<4;k++){const y=(0.36+k*0.46)*k0,r=(0.78-k*0.17)*k0;mb.cyl(x,y,z,r,r*0.28,0.6*k0,7,g[Math.min(2,k)],false);mb.cyl(x,y+0.24*k0,z,r*0.71,r*0.2,0.42*k0,7,mulc(TOP,0.9+k*0.04),false);}mb.cyl(x,2.15*k0,z,0.13*k0,0,0.3*k0,6,TOP,false);},
  // kuru çöl ağacı
  ykuru(mb,d){const c=H("#5c4038"),R=rng(Math.floor(d.s*9999)),br=(m,l,r,n)=>{mb.xf(m);mb.cyl(0,0,0,r,r*0.6,l,5,mulc(c,0.9+n*0.1),false);if(n>2)return;for(let k=0;k<(n?2:3);k++)br(M4.chain(m,M4.T(0,l*(0.7+R()*0.28),0),M4.Ry(k*2.2+R()),M4.Rz(0.6+R()*0.35)),l*0.62,r*0.58,n+1);};br(M4.chain(M4.T(d.x,-0.05,d.z),M4.Rz((d.s-0.5)*0.3)),0.95+d.s*0.3,0.13,0);mb.xf(null);},
  // bataklık ağacı: kalın kökler, sarkan yosun
  ybat(mb,d){const c=H("#4d4038"),{x,z}=d,h=1.7+d.s*0.6;for(let k=0;k<5;k++){const a=k/5*6.283+d.s*5;mb.xf(M4.chain(M4.T(x+Math.cos(a)*0.4,-0.05,z+Math.sin(a)*0.4),M4.Ry(-a),M4.Rz(0.75)));mb.cyl(0,0,0,0.1,0.07,0.6,5,mulc(c,0.85),false);}mb.xf(null);mb.cyl(x,0.1,z,0.24,0.15,h,7,c,false);const g=[H("#4c6d3c"),H("#5b7d44"),H("#3f5d38")];for(let k=0;k<6;k++){const a=k/5*6.283+d.s*3,q=k===5?0:0.55,y=h+(k===5?0.25:-0.05);mb.cyl(x+Math.cos(a)*q,y,z+Math.sin(a)*q,0.52,0.3,0.24,7,g[k%3],true,0,mulc(g[k%3],1.12));mb.cyl(x+Math.cos(a)*q,y-0.12,z+Math.sin(a)*q,0.36,0.52,0.12,7,mulc(g[k%3],0.65));if(k<5){mb.box(x+Math.cos(a)*0.82-0.05,y-0.6,z+Math.sin(a)*0.82-0.02,x+Math.cos(a)*0.82+0.05,y,z+Math.sin(a)*0.82+0.02,mulc(GRS[1],0.9),mulc(GRS[1],0.8));}}},
  ymush(mb,d){mush(mb,d.x,d.z,(d.sc||1)*(0.7+d.s*0.5),Math.floor(d.s*99),d.s>0.5);if((d.sc||1)<1.4&&d.s>0.3)mush(mb,d.x+0.34,d.z+0.2,0.42,3);},
  // buz sarkıtı gibi dikilen kaya dişleri (dağ)
  ydis(mb,d){const R=rng(Math.floor(d.s*9999));for(let k=0;k<4;k++){const a=k*1.7+R(),q=k?0.35:0,h=(k?0.5:1.2)+R()*0.4;mb.xf(M4.chain(M4.T(d.x+Math.cos(a)*q,-0.05,d.z+Math.sin(a)*q),M4.Ry(-a),M4.Rz(k?-0.25:0.05)));mb.cyl(0,0,0,0.24-k*0.02,0.12,h*0.72,5,ROCK[k%3],false);mb.cyl(0,h*0.72,0,0.12,0,h*0.32,5,TOP,false);}mb.xf(null);}
 });
 // kayalık diplerindeki bitkiler: [büyük, sınır, küçük, sınır]
 const EDG=[["ypalm",0.09,"ycac",0.21],["ykuru",0.07,"ycac",0.17],["ykris0",0.10,"ykris0",0.20],["ybat",0.10,"ymush",0.24],["ycam",0.16,"ydis",0.21]];
 // yaratık bölgelerine göre büyük dekor
 const THM={akrep:["yskull",2],solucan:["yribs",2],haydut:["ykuru",2],kum_ruhu:["ykuru",3],mumya:["yskull",2],kertenkele:["ykris",3],yengec:["ykris",3],yarasa:["ykris",4],kirpi:["ykris0",5],tuz_kristali:["ykris",6],timsah:["yskull",2],kurbaga:["ymush",5],cadi:["ymush",6],sivrisinek:["ybat",3],hayalet:["ybat",4],kurt:["yskull",2],keci:["ydis",3],totem:["ydis",3],baykus:["ycam",5],kaya_devi:["ydis",6]};
 function theme(rg,R,put,ok,pr,busy){for(const z of ZN12[rg]||[]){const T=THM[z.t];if(!T)continue;const S=[];for(let k=0;k<600&&S.length<T[1];k++){const a=R()*6.283,d=3.4+R()*7,x=z.x+Math.cos(a)*d*1.2,y=z.z+Math.sin(a)*d*0.85;if(rgA(x,y)!==rg||!ok(x,y)||!ok(x+1.3,y)||!ok(x-1.3,y)||!ok(x,y+1.2)||!ok(x,y-1.2)||pr(x,y)<2.4||busy.some(c=>Math.hypot(c[0]-x,c[1]-y)<2.6)||S.some(c=>Math.hypot(c[0]-x,c[1]-y)<4))continue;S.push([x,y]);put(T[0],x,y,{a:(R()-0.5)*0.9,f:2,sc:T[0]==="ymush"?1.7:0.9});const k0=Math.floor(y)*MAP.W+Math.floor(x);if(!MAP.obj[k0])MAP.obj[k0]={t:"occ",y15:1};
   if(rg===1)for(let q=0;q<4;q++)put(q%2?"bone":"skull",x+(R()-0.5)*3,y+(R()-0.5)*2.2);else if(rg===3)put("ymush",x+0.9,y+0.7,{sc:0.7});else if(rg===2)put("ykris0",x-0.9,y+0.7);}}}
 // ---- surlar: büyük taş bloklar, çini kuşak; geçit kuleleri ----
 B12.wall=B12.wallR=(o=>function(mb,ob,i,j){const rg=rgA(i,j);if(rg<0)return o(mb,ob,i,j);const R=rng(i*91+j*57),hz=ob.hz,x=i+0.5,z=j+0.5;
  if(rg===3&&!ob.nx){const LG=(u,v,h,q,c)=>{const X=hz?i+u:x+v,Z=hz?z+v:j+u;mb.cyl(X,-0.05,Z,q,q*0.92,h,6,c,false);mb.cyl(X,h-0.05,Z,q*0.92,0,0.28,6,mulc(K12.woodL,1.15),false);};
   for(const[v,k0]of[[-0.19,0],[0.19,0.17]])for(let k=0;k<3;k++)LG((k+0.5)/3+k0-0.08,v,1.0+R()*0.42,0.185,mulc(k%2?K12.wood:K12.woodL,0.86+R()*0.2));
   const bar=(y,v)=>hz?mb.bbox(i-0.02,y,z+v-0.07,i+1.02,y+0.15,z+v+0.07,0.03,mulc(K12.woodL,1.1),K12.woodD,K12.woodD):mb.bbox(x+v-0.07,y,j-0.02,x+v+0.07,y+0.15,j+1.02,0.03,mulc(K12.woodL,1.1),K12.woodD,K12.woodD);for(const v of[-0.4,0.4])for(const y of[0.32,0.74])bar(y,v);
   if((i+j)%2===0)for(const s of[-1,1]){mb.xf(hz?M4.chain(M4.T(x,-0.05,z+s*0.82),M4.Rx(-s*0.55)):M4.chain(M4.T(x+s*0.82,-0.05,z),M4.Rz(s*0.55)));mb.cyl(0,0,0,0.11,0.09,0.98,6,K12.wood,true,0,K12.woodL);mb.xf(null);}
   if(R()<0.5)D12.ygrass(mb,{x:hz?i+R():x+0.62,z:hz?z+0.6:j+R(),s:R()});return;}
  if(ob.nx){mb.bbox(x-0.62,-0.05,z-0.62,x+0.62,0.34,z+0.62,0.08,TRM[0],TRM[1],TRM[2]);mb.bbox(x-0.5,0.34,z-0.5,x+0.5,2.1,z+0.5,0.08,PL[0],PL[0],PL[1],0,0.08);mb.box(x-0.47,1.55,z-0.47,x+0.47,1.76,z+0.47,TL,TL,TLD);
   for(const[a,b,c,e]of[[-0.2,0.6,-0.12,1.35],[-0.02,0.95,0.06,1.35],[0.14,0.6,0.22,1.35],[-0.2,0.6,0.1,0.68]])mb.box(x+a,b,z+0.44,x+c,e,z+0.505,TQ,TQ,TQ,1);
   mb.bbox(x-0.6,2.1,z-0.6,x+0.6,2.32,z+0.6,0.06,TRM[0],TRM[1],TRM[2]);for(const a of[-1,1])for(const b of[-1,1])mb.box(x+a*0.44-0.14,2.3,z+b*0.44-0.14,x+a*0.44+0.14,2.55,z+b*0.44+0.14,TRM[0],TRM[1],TRM[2]);
   mb.cyl(x,2.3,z,0.18,0.32,0.18,8,SLD,true,0,K12.dark);mb.cyl(x,2.44,z,0.24,0,0.62,7,K12.fire,false,1);mb.cyl(x+0.06,2.44,z+0.07,0.14,0,0.42,6,K12.fire2,false,1);return;}
  const h=0.85+R()*0.75,B=(u0,u1,y0,y1,w,P,b=0.06)=>hz?mb.bbox(i+u0,y0,z-w,i+u1,y1,z+w,b,P[0],P[1],P[2]):mb.bbox(x-w,y0,j+u0,x+w,y1,j+u1,b,P[0],P[1],P[2]);
  B(-0.01,1.01,-0.05,0.3,0.44,TRM,0.04);const m=0.4+R()*0.2;B(0,m-0.01,0.3,0.3+h*0.55,0.34,PL);B(m+0.01,1,0.3,0.3+h*0.5,0.34,PL2);
  if(R()<0.8){B(0.02,0.98,0.28+h*0.5,0.28+h*0.68,0.36,TRM,0.03);const u=R()*0.35;B(u,u+0.5+R()*0.1,0.28+h*0.66,0.3+h,0.31,R()<0.5?PL:PL2);if(R()<0.4)B(u+0.12,u+0.4,0.3+h,0.5+h,0.27,TRM,0.03);}
  if(R()<0.4)rockMesh(mb,i+0.2+R()*0.6,0,j+(hz?1.02:R()),0.2+R()*0.12,0.2,0.2,mulc(ROCK[2],1.05),i*3+j,null,4,6,false);if(rg===4){mb.smooth=true;mb.sph(x,0.28+h,z,hz?0.52:0.36,0.13+R()*0.07,hz?0.36:0.52,TOP,4,8,0,true);mb.smooth=false;}else if(rg===2&&R()<0.22)crysB(mb,x+(hz?0:0.55),z+(hz?0.55:0),0.5+R()*0.4,Math.floor(R()*999));})(B12.wallR);
 // ---- kayalar: dağılmış yuvarlak taş yerine küçük basamaklı kayalık ----
 B12.rock=(o=>function(mb,ob,i,j){if(rgA(i,j)<0)return o(mb,ob,i,j);const R=rng(Math.floor(ob.s*9999));mesa(mb,ob.x,-0.1,ob.z,0.56,ob.h+0.25,R,ROCK[Math.floor(ob.s*2.99)],TOP);rockMesh(mb,ob.x+0.45,-0.03,ob.z+0.35,0.22,0.24,0.2,ROCK[2],i*7+j,null,4,6,false);})(B12.rock);
 D12.stones=(o=>function(mb,d){if(rgA(d.x,d.z)<0)return o(mb,d);const R=rng(Math.floor(d.s*9999));mesa(mb,d.x,-0.05,d.z,0.3+d.s*0.12,0.3+d.s*0.15,R,ROCK[Math.floor(d.s*2.99)],TOP);rockMesh(mb,d.x+0.38,-0.02,d.z+0.18,0.14,0.14,0.13,ROCK[2],4,null,4,6,false);})(D12.stones);
 // ---- ışınlanma kapısı: basamaklı taş kaide, iki yazıtlı kule, çinili kemer ----
 const PCOL=[["#0e5f68","#1fa69e","#5fe6d4","#fff0c4",["120,245,225","255,200,110"]],["#5a2a12","#c06a1c","#ffb63d","#fff0c4",["255,190,90","255,120,70"]],["#123f7a","#2f7fd0","#7fd8ff","#ffffff",["130,220,255","190,170,255"]],["#33204f","#6a3f9a","#b58cff","#d8ffb0",["190,140,255","170,255,120"]],["#5a1f16","#b8452a","#ff9d45","#fff0c4",["255,160,80","255,230,170"]]];
 const portal0=rr=>{const z0=-0.95,R0=1.2,cy=1.5,b=new MB(),a=new MB(),l=new MB(),D=new MB(),am=H("#ffb03a");
  for(const[r,h,y,c]of[[1.62,0.1,0,SLAB[1]],[1.36,0.1,0.09,SLAB[0]],[1.05,0.07,0.18,mulc(SLAB[2],0.95)]]){b.smooth=false;b.cyl(0,y,0,r,r*0.97,h,8,mulc(c,0.7),true,0,c);}
  b.cyl(0,0.25,0,0.8,0.8,0.015,24,TQ,true,1,TQ);b.cyl(0,0.255,0,0.7,0.7,0.02,24,SLAB[1],true,0,SLAB[1]);b.cyl(0,0.275,0,0.36,0.36,0.01,8,TQ,true,1,TQ);b.cyl(0,0.28,0,0.27,0.27,0.015,8,SLAB[0],true,0,SLAB[0]);
  for(let k=0;k<8;k++){const q=k/8*6.283+0.39;b.box(Math.cos(q)*1.2-0.05,0.18,Math.sin(q)*1.2-0.05,Math.cos(q)*1.2+0.05,0.205,Math.sin(q)*1.2+0.05,TQ,TQ,TQ,1);}
  a.smooth=false;for(const s of[-1,1]){const x=s*1.42;a.bbox(x-0.44,0,z0-0.4,x+0.44,0.3,z0+0.4,0.06,TRM[0],TRM[1],TRM[2]);a.bbox(x-0.35,0.3,z0-0.32,x+0.35,2.35,z0+0.32,0.06,PL[0],PL[0],PL[1],0,0.06);a.box(x-0.33,1.75,z0-0.3,x+0.33,1.95,z0+0.31,TL,TL,TLD);a.bbox(x-0.42,2.35,z0-0.38,x+0.42,2.52,z0+0.38,0.04,TRM[0],TRM[1],TRM[2]);a.bbox(x-0.29,2.5,z0-0.26,x+0.29,2.72,z0+0.26,0.04,TRM[0],TRM[1],TRM[2]);a.bbox(x-0.17,2.7,z0-0.15,x+0.17,2.92,z0+0.15,0.03,TRM[0],TRM[1],TRM[2]);
   for(const[p,q,c,e]of[[-0.14,0.75,-0.07,1.55],[0.02,1.1,0.09,1.55],[-0.14,0.75,0.12,0.83]])a.box(x+p,q,z0+0.26,x+c,e,z0+0.335,TQ,TQ,TQ,1);}
  for(let k=0;k<11;k++){const q=(k+0.5)/11*Math.PI;a.xf(M4.chain(M4.T(Math.cos(q)*R0,cy+Math.sin(q)*R0,z0),M4.Rz(q)));const c=k===5?TRM:k%2?PL:TRM;a.bbox(-0.17,-0.19,-0.26,k===5?0.34:0.2,0.19,k===5?0.32:0.26,0.04,c[0],c[0],c[1]);if(k%2&&k!==5)a.box(-0.05,-0.07,0.2,0.09,0.07,0.275,TQ,TQ,TQ,1);}a.xf(null);
  a.box(-1.1,0.28,z0-0.08,1.1,0.4,z0+0.08,TRM[1],TRM[1]);
  a.smooth=true;const sun=(m,c,e)=>{m.smooth=true;m.xf(M4.chain(M4.T(0,cy+R0+0.1,z0+0.31),M4.Rx(Math.PI/2)));m.cyl(0,0,0,0.17,0.17,0.06,16,c,true,e,c);m.xf(null);};sun(a,am,1);sun(l,H("#4f3a38"),0);
  D.smooth=true;D.xf(M4.chain(M4.T(0,cy-0.02,z0),M4.Rx(Math.PI/2)));for(const[r,c,h]of[[1.09,PCOL[rr][0],0.05],[0.84,PCOL[rr][1],0.06],[0.56,PCOL[rr][2],0.07],[0.27,PCOL[rr][3],0.08]])D.cyl(0,-h/2,0,r,r,h,28,H(c),true,1,H(c));
  D.xf(null);D.box(-1.03,0.4,z0-0.02,1.03,cy-0.35,z0+0.02,H(PCOL[rr][0]),H(PCOL[rr][0]),null,1);
  return{base:upload(b),arch:upload(a),dead:upload(l),disc:upload(D),col:PCOL[rr][4]};};
 for(let r=0;r<NR;r++)withPal(r,()=>{PTMR[r]=portal0(r);});if(window.__IC)STY.forEach((S,r)=>{__IC[r]=[S.ROCK[2],S.ROCK[0]];});
 // ---- yerleştirme: ortası boş, kenarlar dolu ----
 function dress(rg){const R=rng(1507+rg*131),W=MAP.W,ox=OX(rg),oz=OZ(rg),ROAD=ROADS[rg],PT=PTS[rg],S=rg?{x:-99,z:-99}:SHR,put=(k,x,z,o)=>DECO.push(Object.assign({k,x,z,s:R()},o)),gr=(x,z)=>x>=ox&&z>=oz&&x<ox+N&&z<oz+N&&MAP.g[z*W+x]===GR,ok=(x,z)=>walk(Math.floor(x),Math.floor(z));
  DECO.push({k:"y0",x:-9,z:-9,s:0,n0:1});
  const busy=[];for(const q of ZN12[rg]||[])for(const c of q.camps)busy.push(c);const PB=new Map(),pr=(()=>{for(const p of ROAD)for(const q of p){const k=Math.floor(q[0]/5)*1000+Math.floor(q[1]/5);let a=PB.get(k);if(!a)PB.set(k,a=[]);a.push(q);}return(x,z)=>{let m=81;const i=Math.floor(x/5),j=Math.floor(z/5);for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const L=PB.get((i+a)*1000+j+b);if(L)for(const q of L){const d=(q[0]-x)*(q[0]-x)+(q[1]-z)*(q[1]-z);if(d<m)m=d;}}return Math.sqrt(m);};})();
  // yol taşları, kenar taşları, meşaleler. Yollar birleştiği yerde taşlar üst üste binmez
  const SL=new Map(),sk=(x,z)=>Math.floor(z)*W+Math.floor(x),hit=(x,z,d)=>{for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)for(const q of SL.get(sk(x+a,z+b))||[])if(Math.hypot(q[0]-x,q[1]-z)<d)return true;return false;},
   slab=(X,Z,r,g)=>{if(!ok(X,Z)&&!(X>1&&Z>1&&gz(Math.floor(X),Math.floor(Z)))||Math.hypot(X-S.x,Z-S.z+0.4)<2.45||Math.hypot(X-S.x,Z-S.z-1.95)<1.1||PT.x&&Math.hypot(X-PT.x,Z-PT.z)<1.0||hit(X,Z,0.47))return;const k=sk(X,Z);if(!SL.has(k))SL.set(k,[]);SL.get(k).push([X,Z]);put("yslab",X,Z,{r,g});};
  const TC=[],ED=[],NO=rg?["puz","seal","def"].map(k=>ptR(rg,k)):[PL12.well,PL12.seal];{const b=regSpots(rg);if(b&&b.boss)NO.push({x:b.boss.x,z:b.boss.z+1});}
  // muhafızın önündeki dövüş alanı ve bulmaca yerleri: ortak petek düzeninde boşluksuz taş döşeme (yollardan önce)
  const disc=(x,z,r0,r1)=>{const dz=0.505,dx=0.583;for(let q=Math.floor((z-r1)/dz);q*dz<=z+r1;q++)for(let p=Math.floor((x-r1)/dx)-1;p*dx<=x+r1;p++){const X=(p+(q&1)*0.5)*dx,Z=q*dz,d=Math.hypot(X-x,Z-z);if(d<r0||d>r1-(R()<0.5?0.3:0))continue;slab(X,Z,0.30+R()*0.02,R()<0.07);}};
  {const b=regSpots(rg);if(b&&b.boss)disc(b.boss.x+0.5,b.boss.z+1.6,0,4.3);if(!rg){disc(S.x,S.z-0.75,2.95,4.7);disc(PL12.well.x,PL12.well.z,1.5,4.1);disc(PL12.seal.x,PL12.seal.z,1.62,4.5);}
   else{const p=ptR(rg,"puz"),s=ptR(rg,"seal"),d=ptR(rg,"def");disc(p.x,p.z,1.3,4.1);disc(s.x,s.z,1.62,4.5);disc(d.x+0.5,d.z+0.5,1.3,3.6);}}
  ROAD.forEach((p,ri)=>{const w=p.w||1.1;let tc=3+ri%4,px=p[0][0],pz=p[0][1],n=0;for(let i=1;i<p.length;i++){const[x,z]=p[i],dx=x-px,dz=z-pz,l=Math.hypot(dx,dz)||1;tc+=l;px=x;pz=z;n++;const nx=-dz/l,nz=dx/l,wt=w*Math.min(1,0.45+(p.length-i)*0.12);
    for(let q=-3;q<=3;q++){const o=(q+(n%2?0.5:0))*0.555;if(Math.abs(o)>wt+0.02||R()<0.045)continue;slab(x+nx*o+(R()-0.5)*0.07,z+nz*o+(R()-0.5)*0.07,0.285+R()*0.05,R()<0.06);}
    for(const s of[-1,1])if(R()<0.4){const o=w+0.34+R()*0.2,X=x+nx*o*s,Z=z+nz*o*s;if(ok(X,Z)&&pr(X,Z)>w+0.2&&Math.hypot(X-S.x,Z-S.z)>2.8&&(!PT.x||Math.hypot(X-PT.x,Z-PT.z)>1.9))ED.push([X,Z]);}
    if(tc>8.5){const s=n%2?1:-1;for(const q of[s,-s]){const X=Math.floor(x+nx*(w+0.8)*q)+0.5,Z=Math.floor(z+nz*(w+0.8)*q)+0.5,k=Math.floor(Z)*W+Math.floor(X);if(!ok(X,Z)||MAP.obj[k]||pr(X,Z)<1.35||Math.hypot(X-S.x,Z-S.z)<3.5||PT.x&&Math.hypot(X-PT.x,Z-PT.z)<4.6||NO.some(c=>Math.hypot(c.x-X,c.z-Z)<4.7)||TC.some(c=>Math.hypot(c[0]-X,c[1]-Z)<7))continue;let c=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)if(!ok(X+a,Z+b))c++;if(c>1)continue;tc=0;TC.push([X,Z]);put("ytorch",X,Z);MAP.obj[k]={t:"occ",y15:1};break;}}}});
  for(const[X,Z]of ED)if(hit(X,Z,0.95)&&!hit(X,Z,0.46))put("yedge",X,Z);
  // ışınlanma kapısının çevresi: taş halka
  if(PT.x)for(let q=0;q<2;q++){const n=q?17:12,d=q?1.75:1.2;for(let k=0;k<n;k++){const a=(k+q*0.5)/n*6.283;slab(PT.x+Math.cos(a)*d,PT.z+Math.sin(a)*d,0.29,k%4===0);}}
  // yol kıyısına ek evler: çevresinde en az bir kare boşluk kalır, kampları ve görev yerlerini kapatmaz
  {const HN=[0,8,3,5,4][rg],HK=[[],["yev1","yev3","yev2"],["yev2","yev1"],["yhut"],["ykon","ykon","yocak"]][rg],HS=[],lr=window.__inler&&__inler[rg];for(let k=0;k<4000&&HS.length<HN;k++){const x=ox+4+Math.floor(R()*(N-11)),z=oz+4+Math.floor(R()*(N-11)),cx=x+1.5,cz=z+1.5,d=pr(cx,cz);if(d<3.3||d>5.2)continue;let f=1;for(let b=-1;b<=3&&f;b++)for(let a=-1;a<=3;a++)if(!ok(x+a,z+b)){f=0;break;}
    if(!f||busy.some(c=>Math.hypot(c[0]-cx,c[1]-cz)<4.4)||(ZN12[rg]||[]).some(q=>Math.hypot(q.x-cx,q.z-cz)<5)||NO.some(c=>Math.hypot(c.x-cx,c.z-cz)<6.5)||PT.x&&Math.hypot(PT.x-cx,PT.z-cz)<5||HS.some(c=>Math.hypot(c[0]-cx,c[1]-cz)<(HS.length%2?4.2:7))||lr&&Math.hypot(lr.x-cx,lr.z-cz)<10||RG[rg].gw.some(g=>Math.hypot(g[0]-cx,g[1]-cz)<3)||["trez","camp","find1","find2","nest","tg"].some(q=>{const p=ptR(rg,q);return Math.hypot(p.x-cx,p.z-cz)<5;})||EXT[rg].chest.some(q=>Math.hypot(ox+q.x-cx,oz+q.z-cz)<3.5)||Math.hypot(ox+EXT[rg].big.x-cx,oz+EXT[rg].big.z-cz)<6||MAP.passes.some(p=>Math.hypot(p.x-cx,p.z-cz)<8))continue;
    HS.push([cx,cz]);put(HK[HS.length%HK.length],cx,cz,{f:3,sc:1});for(let b=0;b<3;b++)for(let a=0;a<3;a++)MAP.obj[(z+b)*W+x+a]={t:"occ",y15:1};}
   for(let i=DECO.length-1;i>=0;i--){const q=DECO[i];if(HS.some(c=>Math.abs(c[0]-q.x)<1.6&&Math.abs(c[1]-q.z)<1.6)&&!/^y(ev|hut|kon|ocak)/.test(q.k))DECO.splice(i,1);}window.__hs=window.__hs||[];__hs[rg]=HS;}
  // evler ve fırın: taş ocağından çıkmış gibi, haritanın renklerinde
  for(let z=oz;z<oz+N;z++)for(let x=ox;x<ox+N;x++){const o=MAP.obj[z*W+x];if(!o||o.t!=="m"||!HM[o.k])continue;put(HM[o.k],x+o.f/2,z+o.f/2,{f:o.f,sc:o.sc||1});}
  // kayalık dipleri: palmiye, kaktüs ve kuru ot kümeleri (kayanın içinde durur, yolu kapatmaz)
  for(let z=oz+2;z<oz+N-2;z++)for(let x=ox+2;x<ox+N-2;x++){if(!gr(x,z))continue;let sx=0,sz=0,n=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)if(ok(x+a,z+b)){sx+=a;sz+=b;n++;}if(!n)continue;const l=Math.hypot(sx,sz)||1,X=x+0.5+sx/l*0.52,Z=z+0.5+sz/l*0.52,q=R();if(shPass(x,z))continue;
   const south=ok(x,z-1);if(q<EDG[rg][1]&&!south)put(EDG[rg][0],X,Z,{sc:1});else if(q<EDG[rg][3])put(EDG[rg][2],X,Z,{sc:1});else if(q<0.55)put("ygrass",x+0.5+sx/l*(0.75+R()*0.4),z+0.5+sz/l*(0.75+R()*0.4));else if(q<0.66)put("ystep",x+0.5+sx/l*0.7,z+0.5+sz/l*0.7,{r:0.6+R()*0.35});}
  // açık alanda seyrek otlar
  for(let k=0;k<150;k++){const x=ox+3+R()*(N-6),z=oz+3+R()*(N-6);if(!ok(x,z)||pr(x,z)<1.9||busy.some(c=>Math.hypot(c[0]-x,c[1]-z)<2))continue;for(let j=0;j<2+R()*2;j++)put("ygrass",x+(R()-0.5)*0.9,z+(R()-0.5)*0.7);}
  // çakal çukuru: dev kaburgalar, kafatası, kemik yığınları
  if(!rg&&JK.x){const spots=[];for(let k=0;k<500&&spots.length<3;k++){const a=R()*6.283,d=3.6+R()*6,x=JK.x+Math.cos(a)*d*1.3,z=JK.z+Math.sin(a)*d*0.8;if(!ok(x,z)||!ok(x+1.4,z)||!ok(x-1.4,z)||pr(x,z)<2.6||busy.some(c=>Math.hypot(c[0]-x,c[1]-z)<2.7)||spots.some(c=>Math.hypot(c[0]-x,c[1]-z)<5))continue;spots.push([x,z]);}
   spots.forEach(([x,z],i)=>{if(i%2===0)put("yribs",x,z,{a:(R()-0.5)*0.9});else put("yskull",x,z,{a:(R()-0.5)*0.9});for(let k=0;k<7;k++)put(k%3?"bone":"skull",x+(R()-0.5)*3.4,z+(R()-0.5)*2.4);});}
  if(rg)theme(rg,R,put,ok,pr,busy);
  for(let i=DECO.findIndex(d=>d.n0&&!d.y15);i<DECO.length;i++)DECO[i].y15=1;}
 setupSpecials=(o=>function(){o();for(let i=DECO.length-1;i>=0;i--)if(DECO[i].y15)DECO.splice(i,1);const t0=performance.now();for(let r=0;r<NR;r++)try{dress(r);}catch(e){console.warn("dekor",r,e);}for(let i=DECO.length-1;i>=0;i--){const d=DECO[i];if((d.k==="bone"||d.k==="skull")&&d.s<0.42&&rgA(d.x,d.z)>=0)DECO.splice(i,1);}window.__tD=performance.now()-t0;})(setupSpecials);
 // ---- kenarlar hafif koyu: göz ortaya gider; rüzgârla uçan kum ----
 const vg=document.createElement("div");vg.id="yvig";vg.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:1;opacity:0;transition:opacity .8s;background:radial-gradient(ellipse 78% 62% at 50% 50%,rgba(40,10,34,0) 55%,rgba(34,10,34,.5) 100%)";document.body.insertBefore(vg,document.getElementById("ov").nextSibling);
 let wt=0,von=-1;updCombat=(o=>function(dt){o(dt);const on=CURR>=0&&CURR<NR&&!ZG.on&&!ARN.on?1:0,vk=on?CURR+1:0;if(vk!==von){von=vk;vg.style.opacity=on;if(on)vg.style.background=`radial-gradient(ellipse 78% 62% at 50% 50%,rgba(${STY[CURR].vig},0) 55%,rgba(${STY[CURR].vig},.5) 100%)`;}if(!on||SETS.q===0)return;wt-=dt;if(wt<=0){wt=0.42;spr(KC.tw,cam.x-6+Math.random()*9,0.35+Math.random()*0.9,cam.z-7+Math.random()*13,0.09,0.05,2.4,{col:STY[CURR].spk,vx:2.6,vy:0.05,kp:1,a:0.7});}})(updCombat);
 window.__y15={H,poly,body,roofP,win,withPal,rgA,STY,NR,mesa,crysB,mush,get C(){return{TRM,PL,PL2,TL,TLD,TQ,GLW,RF,SLAB,SLD,TOP,ROCK,BAND};}};
 window.__yz={ROAD:ROADS[0],ROADS,JK,PT:PTS[0],PTS,n:()=>DECO.filter(d=>d.y15).length};
}
