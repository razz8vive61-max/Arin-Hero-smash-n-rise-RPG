// ================= Tanrıların Kulesi'nin yeni içi (her 12 katta bir bölgenin taşı), yenilgi ekranı, taş çerçeveli vitrin ve ödül kartı =================
if(YZG){
 const H=hex,T2=6.2832,RG=["55,214,197","255,190,80","127,216,255","166,236,106","255,157,85"];
 // ---- kule: her bölgenin kendi taşı ----
 const PAL=[
  {seam:"#4a2c33",slab:["#8d6b5d","#7f5e54","#997667"],slabD:"#5e4340",wall:["#8f5a48","#7c4b3d"],wallD:"#5c362f",trim:"#c4a07e",trimD:"#947056",band:"#2a9c92",tq:"#35e0cf",gold:"#ffc53d",out:"#241722",env:[0.92,0.82,0.75]},
  {seam:"#35293c",slab:["#94795a","#856a4d","#a28664"],slabD:"#5f4a3c",wall:["#6a5468","#584558"],wallD:"#3f3144",trim:"#cda876",trimD:"#99784f",band:"#c98526",tq:"#ffbf4a",gold:"#ffd36a",out:"#1e1826",env:[1.0,0.82,0.62]},
  {seam:"#35415c",slab:["#8d94ae","#7d86a2","#9ba2ba"],slabD:"#55607c",wall:["#7787a6","#66769a"],wallD:"#4a5878",trim:"#cdd6e6",trimD:"#98a5bf",band:"#2f6fc0",tq:"#62d6ff",gold:"#ffd36a",out:"#161d2e",env:[0.78,0.86,1.02]},
  {seam:"#26332a",slab:["#7a8a63","#6b7b57","#889872"],slabD:"#4a583f",wall:["#5b6d4e","#4c5d42"],wallD:"#37452f",trim:"#b7bd90",trimD:"#858d66",band:"#6d4aa8",tq:"#a6ec6a",gold:"#ffd36a",out:"#131d18",env:[0.86,0.92,0.72]},
  {seam:"#343245",slab:["#827a88","#736c7b","#908895"],slabD:"#514b5c",wall:["#625e70","#524e60"],wallD:"#3b3848",trim:"#bcb6c8",trimD:"#878197",band:"#b8382e",tq:"#ff9d55",gold:"#ffd36a",out:"#171623",env:[0.90,0.84,0.86]}
 ].map(o=>{const r={};for(const k in o)r[k]=k==="env"?o[k]:Array.isArray(o[k])?o[k].map(H):H(o[k]);return r;});
 const RI=9.0,SC={};
 function build(i){const c=PAL[i],mb=new MB();mb.smooth=false;const R=rng(91+i),D=[0,0,0];const Q=(a,r,y)=>[Math.cos(a)*r,y,Math.sin(a)*r];
  const arc=(a0,a1,r0,r1,y0,y1,top,inn,side,o={})=>{const m=[Math.cos((a0+a1)/2)*(r0+r1)/2,(y0+y1)/2,Math.sin((a0+a1)/2)*(r0+r1)/2];mb.quad(Q(a0,r0,y1),Q(a1,r0,y1),Q(a1,r1,y1),Q(a0,r1,y1),top,m,o.e||0);if(inn)mb.quad(Q(a0,r0,y0),Q(a1,r0,y0),Q(a1,r0,y1),Q(a0,r0,y1),inn,m,o.e||0);if(o.out)mb.quad(Q(a0,r1,y0),Q(a1,r1,y0),Q(a1,r1,y1),Q(a0,r1,y1),o.out,m);if(side){mb.quad(Q(a0,r0,y0),Q(a0,r1,y0),Q(a0,r1,y1),Q(a0,r0,y1),side,m);mb.quad(Q(a1,r0,y0),Q(a1,r1,y0),Q(a1,r1,y1),Q(a1,r0,y1),side,m);}};
  const flat=(P,y,col,e=0)=>{for(let k=1;k<P.length-1;k++)mb.tri([P[0][0],y,P[0][1]],[P[k][0],y,P[k][1]],[P[k+1][0],y,P[k+1][1]],col,null,e);};
  // zemin: koyu derz üstünde altıgen döşeme, çivi yazılı parlak taşlar
  for(let k=0;k<48;k++)mb.tri([0,0.004,0],Q(k/48*T2,RI+0.5,0.004),Q((k+1)/48*T2,RI+0.5,0.004),c.seam);
  const S=0.56,W=S*1.732,DZ=S*1.5;for(let j=-12;j<=12;j++)for(let k=-11;k<=11;k++){const x=(k+(j&1)*0.5)*W+(R()-0.5)*0.05,z=j*DZ+(R()-0.5)*0.05,d=Math.hypot(x,z);if(d<2.35||d>RI-0.62)continue;const cl=mulc(c.slab[Math.floor(R()*3)],(0.95+R()*0.11)*(1.05-0.28*Math.pow(d/RI,2))),y=0.035+R()*0.022,P=[];for(let q=0;q<6;q++){const a=(q+0.5)/6*T2+(R()-0.5)*0.12,s=S*(0.86+R()*0.08);P.push([x+Math.cos(a)*s,z+Math.sin(a)*s]);}
    flat(P,y,cl);for(let q=0;q<6;q++){const p=P[q],n=P[(q+1)%6];if(p[1]+n[1]>2*z)mb.quad([p[0],0,p[1]],[n[0],0,n[1]],[n[0],y,n[1]],[p[0],y,p[1]],mulc(cl,0.66),[x,0,z]);}
    if(R()<0.08){const g=0.19;for(const[a,b,e,f]of[[-0.7,-0.6,-0.45,0.7],[-0.1,-0.7,0.12,0.2],[0.45,-0.6,0.7,0.7],[-0.35,0.4,0.3,0.65]])flat([[x+a*g,z+b*g],[x+e*g,z+b*g],[x+e*g,z+f*g],[x+a*g,z+f*g]],y+0.008,mulc(c.tq,0.8),1);}}
  for(let k=0;k<56;k++){const a=k/56*T2,b=(k+0.93)/56*T2,y=0.08+R()*0.02;arc(a,b,RI-0.56,RI-0.04,0,y,mulc(k%2?c.slab[2]:c.slab[0],0.8+R()*0.06),c.slabD,null);if(k%4===0)arc(a+0.03,b-0.03,RI-0.4,RI-0.24,y,y+0.01,mulc(c.tq,0.75),null,null,{e:1});}
  // ortadaki yıldız mührü
  for(let k=0;k<28;k++)arc(k/28*T2,(k+0.95)/28*T2,1.84,2.24,0,0.085,mulc(c.trimD,k%2?0.96:0.86),mulc(c.slabD,0.9),null,{out:c.slabD});
  for(let k=0;k<40;k++)arc(k/40*T2,(k+1)/40*T2,1.72,1.82,0,0.075,mulc(c.tq,0.7),null,null,{e:1});
  for(let k=0;k<20;k++)arc(k/20*T2,(k+0.97)/20*T2,0,1.7,0,0.07,mulc(c.slabD,k%2?1.06:0.98),null,null);
  for(let k=0;k<8;k++){const a=k/8*T2-T2/4,l=k%2?1.12:1.6,w=k%2?0.2:0.27;flat([[Math.cos(a-w)*0.6,Math.sin(a-w)*0.6],[Math.cos(a)*l,Math.sin(a)*l],[Math.cos(a+w)*0.6,Math.sin(a+w)*0.6]],0.088+(k%2)*0.003,mulc(c.trim,k%2?0.72:0.94));}
  for(let k=0;k<20;k++){arc(k/20*T2,(k+1)/20*T2,0.42,0.56,0,0.095,mulc(c.slabD,0.8),null,null);arc(k/20*T2,(k+1)/20*T2,0,0.42,0,0.1,mulc(c.tq,0.62),null,null,{e:1});}
  // mazgallı kenar duvarı: kuzeyde yüksek, güneyde alçak; kuzeyde kapı boşluğu
  const NS=72,ST=-Math.PI/2;for(let k=0;k<NS;k++){const a=k/NS*T2,b=(k+1)/NS*T2,m=(a+b)/2,s=Math.sin(m),h=s>0.3?0.34:s>-0.1?0.62:0.95;if(Math.cos(m-ST)>0.982)continue;arc(a,b,RI,RI+0.6,-0.5,h,h>0.5?c.trim:mulc(c.trim,0.6),c.wall[k%2],c.wallD,{out:c.wallD});
   if(h>0.5){arc(a,b,RI-0.05,RI+0.02,h-0.3,h-0.18,c.band,c.band,null);if(k%2)arc(a+0.008,b-0.008,RI-0.05,RI+0.62,h,h+0.26,mulc(c.trim,1.04),mulc(c.trimD,1.05),c.trimD,{out:c.trimD});}}
  const FL=[];
  // ateşli kuleler: haritadaki kapı kuleleriyle aynı biçim
  for(let k=0;k<8;k++){const a=(k+0.5)/8*T2,x=Math.cos(a)*(RI+0.32),z=Math.sin(a)*(RI+0.32),s=z>3?0.72:1,h=1.7*s;mb.bbox(x-0.5*s,-0.3,z-0.5*s,x+0.5*s,0.3,z+0.5*s,0.07,c.trimD,c.trimD);mb.bbox(x-0.4*s,0.3,z-0.4*s,x+0.4*s,h,z+0.4*s,0.06,c.wall[0],c.wall[0],c.wall[1]);mb.box(x-0.43*s,h-0.36,z-0.43*s,x+0.43*s,h-0.2,z+0.43*s,c.band,c.band);mb.bbox(x-0.52*s,h,z-0.52*s,x+0.52*s,h+0.22,z+0.52*s,0.06,c.trim,c.trimD);
   for(const[u,v]of[[-1,-1],[1,-1],[-1,1],[1,1]])mb.box(x+u*0.38*s-0.12*s,h+0.22,z+v*0.38*s-0.12*s,x+u*0.38*s+0.12*s,h+0.42,z+v*0.38*s+0.12*s,c.trim,c.trimD);
   if(z<3)for(const[u,y0,y1]of[[-0.17,0.55,1.15],[0,0.55,0.95],[0.17,0.55,1.15]])mb.box(x+u-0.045,y0,z+0.4*s,x+u+0.045,y1,z+0.42*s,c.tq,c.tq,null,1);
   mb.cyl(x,h+0.22,z,0.1,0.26,0.2,8,c.seam,true,1,H("#ffb347"));FL.push([x,h+0.5,z]);}
  // kuzey kapısı: üst kata çıkan merdiven, taş kemer, parlayan eşik
  {const z=-(RI+0.1);for(const s of[-1,1]){mb.bbox(s*1.55-0.42,-0.3,z-1.0,s*1.55+0.42,3.0,z+0.45,0.07,c.wall[0],c.wall[0],c.wall[1]);mb.box(s*1.55-0.45,2.35,z-1.02,s*1.55+0.45,2.55,z+0.48,c.band,c.band);for(const[u,y0,y1]of[[-0.17,0.9,1.9],[0,0.9,1.5],[0.17,0.9,1.9]])mb.box(s*1.55+u-0.05,y0,z+0.45,s*1.55+u+0.05,y1,z+0.48,c.tq,c.tq,null,1);
    mb.bbox(s*2.75-0.62,0,z+0.1,s*2.75+0.62,0.42,z+1.35,0.06,c.trim,c.trimD);const X=s*2.75,Z=z+0.62,A=c.trim,B=c.trimD,C=mulc(c.trimD,0.82);// oturan aslan
    mb.bbox(X-0.32,0.42,Z-0.5,X+0.32,1.0,Z+0.35,0.08,A,B,C);mb.bbox(X-0.3,0.8,Z-0.1,X+0.3,1.62,Z+0.32,0.1,A,B,C);for(const q of[-1,1]){mb.bbox(X+q*0.2-0.09,0.42,Z+0.3,X+q*0.2+0.09,1.0,Z+0.58,0.03,A,B,C);mb.box(X+q*0.2-0.07,1.95,Z+0.02,X+q*0.2+0.07,2.12,Z+0.14,A,B);mb.box(X+q*0.12-0.05,1.72,Z+0.42,X+q*0.12+0.05,1.8,Z+0.455,c.tq,c.tq,null,1);}mb.bbox(X-0.27,1.42,Z-0.08,X+0.27,1.97,Z+0.42,0.09,A,B,C);mb.bbox(X-0.13,1.45,Z+0.38,X+0.13,1.64,Z+0.56,0.03,B,C,C);}
   mb.bbox(-2.1,3.0,z-1.05,2.1,3.55,z+0.52,0.08,c.trim,c.trim,c.trimD);for(let k=0;k<6;k++)mb.box(-1.95+k*0.7,3.55,z-1.0,-1.55+k*0.7,3.85,z+0.45,c.trim,c.trimD);
   mb.box(-1.15,0,z-0.95,1.15,3.0,z-0.85,mulc(c.seam,0.4),mulc(c.seam,0.4));for(let k=0;k<5;k++)mb.box(-1.13,0,z-0.85+k*0.0,1.13,0.22+k*0.24,z+0.5-k*0.24,mulc(c.trim,0.95-k*0.07),mulc(c.trimD,0.95-k*0.06));
   mb.xf(M4.chain(M4.T(0,3.5,z+0.56),M4.Rx(Math.PI/2)));mb.cyl(0,-0.06,0,0.62,0.62,0.14,16,mulc(c.gold,0.62),true,0,mulc(c.gold,0.86));mb.xf(null);for(let k=0;k<10;k++){const a=k/10*T2;mb.tri([Math.cos(a-0.15)*0.6,3.5+Math.sin(a-0.15)*0.6,z+0.58],[Math.cos(a)*0.92,3.5+Math.sin(a)*0.92,z+0.58],[Math.cos(a+0.15)*0.6,3.5+Math.sin(a+0.15)*0.6,z+0.58],mulc(c.gold,0.8),[0,3.5,z-3]);}}
  // aşağıda kulenin alt katları ve bulutlar
  for(const[r0,r1,y,k0]of[[RI+0.5,12.2,-3.4,0.62],[12,15.6,-7.2,0.42],[15.4,20,-11,0.28]])for(let k=0;k<40;k++){const a=k/40*T2,b=(k+1)/40*T2;arc(a,b,r0,r1,y-4,y,mulc(c.trimD,k0*0.8),null,null,{out:mulc(c.wallD,k0)});if(k%2)arc(a,b,r1-0.6,r1,y,y+0.42,mulc(c.trimD,k0),mulc(c.wallD,k0),mulc(c.wallD,k0));}
  const CL=mulc(c.out,2.1);for(let k=0;k<46;k++){const a=R()*T2,r=11.5+R()*11,y=-4.6-R()*5-(r-11)*0.3,s=1.1+R()*1.6;mb.sph(Math.cos(a)*r,y,Math.sin(a)*r,s*1.5,s*0.42,s,mulc(CL,0.72+R()*0.4),4,7);}
  for(let k=0;k<24;k++)mb.quad(Q(k/24*T2,0,-14),Q((k+1)/24*T2,0,-14),Q((k+1)/24*T2,40,-14),Q(k/24*T2,40,-14),mulc(c.out,0.8));
  return{mesh:upload(mb),fire:FL,tri:mb.d.length/30};}
 const reg=()=>zReg(Math.max(1,ZG.f||zStart()));
 const get=i=>SC[i]||(SC[i]=build(i));
 let HOLD=0,cur=-1;const on=()=>(ZG.on||performance.now()<HOLD)&&MAP;
 zGo=(o=>function(){try{get(zReg(zStart()));}catch(e){console.warn("kule",e);}return o.apply(this,arguments);})(zGo);
 zEnd=(o=>function(){if(ZG.on)HOLD=performance.now()+410;return o.apply(this,arguments);})(zEnd);
 // eski mor kat ve mor alevler çizilmez
 SK.want=(o=>function(n){return n==="x/kule"?null:o.apply(this,arguments);})(SK.want);
 visibleChunks=(o=>function(){return on()?[]:o.apply(this,arguments);})(visibleChunks);
 gateParts=(o=>function(){const r=o();if(!on())return r;const[cx,cz]=zMid();return[[get(reg()).mesh,M4.T(cx,groundY(cx,cz),cz),[1,1,1]]];})(gateParts);
 updRegion=(o=>function(dt){o(dt);if(!on())return;const c=PAL[reg()],e=c.env;ENV=Object.assign({},ENV,{sky:c.out,skyL:[0.52*e[0],0.50*e[1],0.74*e[2]],gnd:[0.40*e[0],0.30*e[1],0.32*e[2]],sun:[1.12*e[0],1.02*e[1],0.90*e[2]],amb:0.5,torch:0.22,light:nrm([0.42,0.80,0.52]),tint:[1,1,1]});})(updRegion);
 const pc=()=>RG[reg()];
 {let ft=0;updCombat=(o=>function(dt){if(ZG.on){ZG.kfx=9;ZG.fx=9;}o(dt);if(!ZG.on)return;const i=reg(),[cx,cz]=zMid(),gy=groundY(cx,cz);
   if(cur!==i){if(cur>=0)banner(L2(["Uruşa","Kara Kum","Tuz","Sazlık","Hayaşa"][i]+" katları",["Urusha","Black Sand","Salt","Marsh","Hayasha"][i]+" floors"),"");cur=i;}
   const C=[["#37d6c5","#0f7d74","#0a4d47"],["#ffc24a","#b86e14","#6b3c0a"],["#7fd8ff","#2a78bd","#17436f"],["#a6ec6a","#4c8a2a","#2a5216"],["#ff9d55","#b8451c","#6b240d"]][i];if(zEl.dataset.c!==i+""){zEl.dataset.c=i;C.forEach((v,k)=>zEl.style.setProperty("--q"+(k+1),v));}
   ft-=dt;if(ft>0)return;ft=0.12;for(const f of get(i).fire){if(Math.random()<0.45||Math.hypot(cx+f[0]-P.x,cz+f[2]-P.z)>9)continue;spr(KC.flame,cx+f[0]+(Math.random()-0.5)*0.12,gy+f[1],cz+f[2],0.42,0.14,0.5,{col:"255,150,60",vy:1.25,a:0.95,kp:1});}
   // kat temizlenince üst kata çıkan kapı ışıldar
   if(ZG.gap)spr(KC.glow,cx+(Math.random()-0.5)*1.4,gy+0.8+Math.random()*1.6,cz-RI+0.1,1.1,0.5,0.6,{col:pc(),vy:0.8,a:0.5});})(updCombat);}
 zGo=(o=>function(){cur=-1;return o.apply(this,arguments);})(zGo);
 // doğuş ışığı bölge renginde
 zSpawn=(o=>function(f){const n=FX.length;const r=o.apply(this,arguments);for(let i=n;i<FX.length;i++)if(FX[i].k==="pillar"&&FX[i].col==="170,110,255")FX[i].col=RG[zReg(f)];return r;})(zSpawn);
 window.__kule=()=>({n:Object.keys(SC).map(k=>[k,SC[k].tri]),f:ZG.f,on:ZG.on});

 // ================= yenilgi ekranı =================
 const dEl=document.createElement("div");dEl.id="ydl";document.body.appendChild(dEl);let who=null,dT=0,DS=5,shown=false;
 const go=()=>{if(!shown)return;shown=false;dEl.className="out";setTimeout(()=>{if(!shown){dEl.className="";dEl.innerHTML="";}},350);if(PL.dead>0)PL.dead=2.61;};
 const killer=()=>{let b=null,m=1e9;for(const e of ENEMIES){if(e.state==="dead"||e.rv)continue;const d=Math.hypot(e.x-P.x,e.z-P.z)-(e.boss||e.mid?3:0)-(e.state==="attack"?2:0);if((e.state==="attack"||e.state==="chase")&&d<m){m=d;b=e;}}return b;};
 function tip(){const t=[];try{const d=document.querySelector("#bbar b[data-k=kah] .gdot");if(d&&d.style.display==="block")t.push(["kah",L2("Çantanda daha güçlü bir eşya var","You have stronger gear in your bag")]);}catch(e){}
  try{if(STD.some(d=>stOpen(d.k)&&STV[d.k]<d.max&&TPC.n>=stCost(d)))t.push(["yet",L2("Tablet parçaların birikmiş, yeteneğini yükselt","You can upgrade a skill right now")]);}catch(e){}
  t.push(["mag",L2("Bronz sandıktan daha iyi silah çıkabilir","A Bronze chest may hold a better weapon")]);return t[0];}
 function show(){shown=true;dT=DS;const e=who,n=e&&ETYPE[e.t]?ETYPE[e.t].name:"",t=tip(),TB={kah:L2("KAHRAMAN","HERO"),yet:L2("YETENEKLER","SKILLS"),mag:L2("MAĞAZA","SHOP")};
  const im=window.__a3img?__a3img({eq:EQ,t:WEAP.tier,s:!!WEAP.__s,z:[ZEQ.h,ZEQ.c,ZEQ.b]}):"";
  dEl.innerHTML=`<div class="dv"></div><div class="dc"><div class="dh"><svg viewBox="0 0 220 60"><path d="M4 12h54l12-8h80l12 8h54l-14 18 14 18h-54l-12 8H70l-12-8H4l14-18z" fill="#8a2a24" stroke="#1a1416" stroke-width="4" stroke-linejoin="round"/><path d="M62 12l10-5h76l10 5v36l-10 5H72l-10-5z" fill="#b83a2e"/></svg><b>${L2("YENİLDİN","DEFEATED")}</b></div>
   <div class="dp12"><div class="dr"></div>${im}</div>${n?`<p>${L2(`<i>${n}</i> seni yere serdi`,`<i>${n}</i> took you down`)}</p>`:""}
   <div class="dt"><span>${t[1]}</span><u data-k="${t[0]}">${TB[t[0]]}</u></div><div class="big12 g db">${L2("CANLAN","REVIVE")} · <span>${DS}</span></div></div>`;dEl.className="on";
  dEl.querySelector(".db").onclick=go;dEl.querySelector("[data-k]").onclick=ev=>{const k=ev.currentTarget.dataset.k;go();setTimeout(()=>setTab(k),650);};}
 dEl.addEventListener("pointerdown",e=>e.stopPropagation());
 {
  damagePlayer=(o=>function(){const d=PL.dead;const r=o.apply(this,arguments);if(!(d>0)&&PL.dead>0)who=window.__hb&&window.__hb.state!=="dead"&&Math.hypot(window.__hb.x-P.x,window.__hb.z-P.z)<7?window.__hb:killer();return r;})(damagePlayer);
  let pre=0;updCombat=(o=>function(dt){if(!(PL.dead>0)||ARN.on||ZG.on){if(shown)go();if(!ARN.on&&PL.hp<PL.hpMax*0.5&&performance.now()-pre>4000&&window.__a3img){pre=performance.now();__a3img({eq:EQ,t:WEAP.tier,s:!!WEAP.__s,z:[ZEQ.h,ZEQ.c,ZEQ.b]});}return o(dt);}
   if(PL.dead>0.9&&!shown&&PL.dead<2.5){PL.fading=true;show();}
   if(shown){dT-=dt;PL.dead=Math.min(PL.dead,2.4);const s=dEl.querySelector(".db span"),v=String(Math.max(1,Math.ceil(dT)));if(s&&s.textContent!==v)s.textContent=v;if(dT<=0)go();}
   if(PL.dead>2.6){fadeEl.innerHTML="";}
   o(dt);})(updCombat);
  respawnPlayer=(o=>function(){o.apply(this,arguments);fadeEl.innerHTML="";fadeEl.style.opacity=0;try{riseK(RG[Math.max(0,Math.min(4,CURR|0))],"255,244,206",1);}catch(e){}})(respawnPlayer);}
 window.__olum=()=>({shown,dead:PL.dead,dT});

 // ================= biçimler =================
 const st="linear-gradient(#6c5e61,#4a3f43 52%,#372e32)",bv="inset 0 2px 0 rgba(255,236,205,.28),inset 0 -3px 0 rgba(0,0,0,.32)";
 const css=document.createElement("style");css.textContent=`
#zhud .zt i{background:linear-gradient(var(--q1),var(--q2))!important}
/* vitrin: taş çerçeveli yuvalar, bölge renginde ışık */
#invui .stage .it2{border-radius:10px;border:2px solid var(--gd)!important;box-shadow:${bv},0 0 0 1.5px #1a1416,0 3px 0 #1a1416!important}
#invui .stage .it2.emp{background:linear-gradient(#5b4f52,#352c30)!important;border-color:#94795a!important;border-style:solid!important}
#invui .stage .it2.emp small{color:#ecdcc4;text-shadow:0 1px 0 #1a1416}
#invui .acts .setc{background:${st}!important;border:2px solid var(--gd)!important;border-radius:10px;box-shadow:${bv},0 3px 0 #1a1416;color:#fff4dc;text-shadow:0 1px 0 #1a1416}
#invui .setc .p i{background:rgba(16,12,13,.6);box-shadow:inset 0 1px 1px rgba(0,0,0,.6)}#invui .setc .p i.on{background:var(--c)}
.htop .x{background:linear-gradient(#e0604a,#93291f)!important}.htop .xp i{background:linear-gradient(var(--q1),var(--q2))!important}
.htop .chip{background:${st}!important;border:1.5px solid var(--gd)!important;border-radius:9px!important;box-shadow:${bv},0 2px 0 #1a1416}
.it2{background:linear-gradient(160deg,rgba(78,68,72,.6),rgba(36,30,33,.92)),var(--c)}.it2.nil{background:rgba(16,12,13,.42)}
/* sandık ödülü: taş levha */
#chop.fx .rc,#chop.fx .mc{border-radius:12px!important;border-width:3px!important;background:radial-gradient(circle at 50% 42%,color-mix(in srgb,var(--g) 34%,transparent),transparent 62%),linear-gradient(#6c5e61,#43393d 50%,#2c2528)!important;box-shadow:inset 0 0 0 3px #1a1416,inset 0 0 0 5px var(--gd),0 5px 0 #1a1416,0 0 34px -4px var(--g)!important}
#chop.fx .rc{padding-top:20px!important}#chop.fx .rc small{display:inline-block;padding:5px 14px;border-radius:7px;background:linear-gradient(#3a3033,#241d20);border:1.5px solid var(--gd);color:#ffe7b4;letter-spacing:.5px;text-shadow:0 1px 0 #1a1416}
#chop.fx .rc b,#chop.fx .mc b{text-shadow:0 2px 0 #1a1416,0 0 2px #1a1416}#chop.fx .rc b,#chop.fx .mc b{filter:brightness(1.4)}#chop.fx .mc b{font-size:10.500px!important;letter-spacing:-.2px}#chop.fx .rc span{color:#f3e8d8}#chop.fx .mc small{color:#e4d8ca}
/* yenilgi */
#ydl{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;opacity:0;transition:opacity .3s;touch-action:none}#ydl.on,#ydl.out{display:flex}#ydl.on{opacity:1;animation:ydf .4s}@keyframes ydf{from{opacity:0}}
#ydl .dv{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 42%,rgba(60,14,16,.55),rgba(14,8,10,.93) 72%)}
#ydl .dc{position:relative;width:min(88vw,350px);box-sizing:border-box;padding:44px 16px 16px;text-align:center;border-radius:14px;background:${st};border:2.500px solid var(--gd);box-shadow:${bv},0 6px 0 #1a1416,0 18px 40px rgba(0,0,0,.6);animation:ydc .45s cubic-bezier(.2,1.3,.4,1)}@keyframes ydc{from{transform:translateY(-60px) scale(.9)}}
#ydl .dh{position:absolute;left:50%;top:-32px;width:270px;margin-left:-135px;filter:drop-shadow(0 5px 6px rgba(0,0,0,.5))}#ydl .dh svg{display:block;width:100%}#ydl .dh b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:900 25px var(--fT);color:#ffe9c8;text-shadow:0 2px 0 #4a0f0c;letter-spacing:1px}
#ydl .dp12{position:relative;height:clamp(150px,25vh,210px);margin:0 0 10px;border-radius:10px;overflow:hidden;background:radial-gradient(circle at 50% 60%,#5d3a38,#241a1d 75%);box-shadow:inset 0 0 0 2px #1a1416,inset 0 6px 18px rgba(0,0,0,.6)}
#ydl .dr{position:absolute;inset:0;background:repeating-conic-gradient(from 0deg at 50% 62%,rgba(255,170,120,.07) 0 9deg,transparent 9deg 18deg)}
#ydl .dp12 img{position:absolute;left:50%;bottom:-13%;height:113%;transform:translateX(-50%) rotate(-7deg);filter:grayscale(.75) brightness(.8) drop-shadow(0 6px 6px rgba(0,0,0,.5));transition:opacity .3s}
#ydl p{margin:0 0 10px;font:800 14.500px/1.35 var(--fN);color:#f3e6d2}#ydl p i{font-style:normal;color:#ff9b7d}
#ydl .dt{display:flex;align-items:center;gap:8px;text-align:left;padding:8px 8px 8px 11px;border-radius:9px;background:rgba(16,12,13,.5);font:700 12px/1.3 var(--fN);color:#eadccb}#ydl .dt span{flex:1}#ydl .dt u{flex:none;text-decoration:none;padding:9px 10px;border-radius:8px;background:linear-gradient(var(--q1),var(--q2));box-shadow:inset 0 2px 0 rgba(255,255,255,.4),0 2px 0 var(--q3);color:#fff;font:900 11px var(--fN);text-shadow:0 1px 1px rgba(0,0,0,.5);cursor:pointer}
#ydl .db{margin-top:12px;cursor:pointer}
`;document.head.appendChild(css);
}
