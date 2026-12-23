// ================= v12: yaratık ölümü, koruyucu saldırıları, seviye atlama =================
// ---- ölüm: gövde kararır, kenarları parlayarak erir; gölge dumanı yükselir, ruhu Arin'e akar ----
const SOULC=["70,214,255","150,130,255","90,200,255","120,255,170","150,196,255","206,120,255","255,120,80","255,226,150"];
const soulC=e=>e.boss?"90,220,255":e.mid?"255,140,60":e.tg?"206,120,255":e.elite?"255,206,96":SOULC[Math.max(0,Math.min(7,e.r|0))];
m3Enemy=(function(o){return function(e,dt){const M=o(e,dt),I=e._sk;if(I){if(e.state==="dead"){const big=e.boss||e.tg||e.mid,t0=big?0.8:0.42,L=big?1.45:0.8;I.dis=Math.max(0,Math.min(1,(e.dead-t0)/L));if(e.dead>0.12&&I.dis<=0)I.dis=0.0001;I.dk=Math.min(0.85,e.dead/t0*0.85);I.ds=1/Math.max(1,(e.sc||1)*0.75);I.dy=groundY(e.x,e.z);I.dc=soulC(e).split(",").map(v=>v/255);}else I.dis=0;}return M;};})(m3Enemy);
fxDeath=function(e){const c=FXC[e.t],col=soulC(e),sc=e.sc||1,big=e.boss||e.tg||e.mid,x=e.x,z=e.z,low=SETS.q===0;window.V12HOLD=Math.max(window.V12HOLD||0,performance.now()+(big?2800:1100));
 FX.push({k:"flash",x,y:0.9,z,t:0,life:0.25,crit:true,sz:0.9,col});fxChunks(x,0.9,z,low?5:8,c.chunk,4,1.1);fxSparks(x,0.9,z,low?6:10,col,5);SHAKE=Math.max(SHAKE,0.12);
 // gölge dumanı ve ruh tutamları erime anında çıkar
 const t0=big?0.8:0.42,n=big?12:low?2:4;for(let k=0;k<n;k++){const a=Math.random()*6.283,r=(0.15+Math.random()*0.35)*sc;spr(k%2?KC.smoke:KC.wisp,x+Math.cos(a)*r,0.4,z+Math.sin(a)*r,0.35*sc,0.95*sc,0.9+Math.random()*0.4,{col:k%2?"34,24,48":"58,40,84",op:1,a:0.6,vy:0.9+Math.random()*0.7,vx:Math.cos(a)*0.2,vz:Math.sin(a)*0.2,vr:1,dl:t0*0.6+k*(big?0.09:0.07),pl:0.2});}
 for(let k=0;k<(big?14:low?2:5);k++){const a=Math.random()*6.283,r=Math.random()*0.5*sc;spr(KC.tw,x+Math.cos(a)*r,0.25,z+Math.sin(a)*r,0.26,0.06,0.9,{col,vy:1.2+Math.random()*1.1,vr:3,dl:t0+Math.random()*(big?1.2:0.5)});}
 spr(KC.rune,x,0.08,z,0.5*sc,1.05*sc,0.9,{m:"gr",col,vr:1.2,a:e.elite||big?1:0.6,dl:t0*0.7,h:0.5});
 const sn=big?9:e.elite?3:1;for(let k=0;k<sn;k++)if(FX.length<260)FX.push({k:"soul",x:x+(sn>1?Math.cos(k*2.1)*0.5*sc:0),y:0.5,z:z+(sn>1?Math.sin(k*2.1)*0.5*sc:0),t:0,life:(big?1.5:1.05)+k*0.05,dl:t0+k*(big?0.11:0.06),col,ph:k*1.7+Math.random()*2,s:e.elite||big?1.35:1});
 if(big){// koruyucu: zaman yavaşlar, ışık sütunu, çatlayan mühür
  SLOMO=Math.max(SLOMO,0.55);SHAKE=Math.max(SHAKE,0.35);vib([40,60,120]);FX.push({k:"pillar",x,y:0,z,t:0,life:1.5,r:1.5,col});FX.push({k:"ring",x,y:0.08,z,t:0,life:0.9,r0:0.5,r1:6,col});
  spr(KC.rune,x,0.11,z,1,4.6,2,{m:"gr",col,vr:0.8,h:0.6});spr(KC.wob,x,0.12,z,0.8,5,1,{m:"gr",col,vr:2.5});for(let k=0;k<3;k++)spr(KC.burst,x,1.2,z,0.8,3,0.6,{col,rot:k*2,dl:k*0.28});spr(KC.cross,x,1.3,z,1,3.4,0.5,{col:"255,240,205"});}};
// ---- koruyucu / tablet bekçisi: iki saldırı. Önce yerde mühür belirir, dolunca darbe iner; alanın dışına çıkan hasar almaz ----
window.BOSSA=function(e){e.an=(e.an||0)+1;const s=e.an%3===0;
 if(s){e.aw=2.35;e.aim={x:e.x,z:e.z,r:ETYPE[e.t].range+(e.boss?2.0:1.6),k:1.5,s:1};}// her üçüncüsü: çevresine geniş darbe
 else{const dx=P.x-e.x,dz=P.z-e.z,l=Math.hypot(dx,dz)||1,m=Math.min(l,ETYPE[e.t].range+1);e.aw=1.6;e.aim={x:e.x+dx/l*m,z:e.z+dz/l*m,r:e.boss?1.55:1.35,k:1};}
 if(!BOSSA.said){try{BOSSA.said=localStorage.getItem("arin_bosstip");if(!BOSSA.said){localStorage.setItem("arin_bosstip","1");BOSSA.said=1;banner(L2("Kırmızı mühürden kaç!","Dodge the red seal!"),L2("Mühür dolunca darbe iner","The blow lands when it fills"));}}catch(x){BOSSA.said=1;}}};
const ROCKB=["#8a6a44","#6e5233","#a98657"];
fxEnemyStrike=(function(o){return function(e){if(!e.aim||!(e.boss||e.tg||e.mid))return o(e);const A=e.aim,x=A.x,z=A.z,r=A.r,s=A.s,q=SETS.q===0?0.5:1,ring=(c,r1,l=0.5)=>FX.push({k:"ring",x,y:0.08,z,t:0,life:l,r0:0.3,r1,col:c});
 SHAKE=Math.max(SHAKE,s?0.42:0.26);vib(s?60:30);const R=e.tg?9:e.r|0,N=Math.round((s?9:5)*q);
 const around=(n,f)=>{for(let k=0;k<n;k++){const a=k/n*6.283+Math.random()*0.5,d=r*(s?0.55+Math.random()*0.4:Math.sqrt(Math.random())*0.8);f(x+Math.cos(a)*d,z+Math.sin(a)*d,k,a);}};
 dustK(x,z,r*(s?1:0.95));{const bc=["255,170,70","255,160,70","150,214,255","120,230,110","170,205,255","255,110,50","255,110,50","255,110,50","255,110,50","200,110,255"][R];spr(KC.burst,x,0.14,z,r*0.5,r*1.25,0.45,{m:"gr",col:bc,rot:Math.random()*6});spr(KC.hit2,x,0.8,z,r*0.4,r*0.9,0.3,{col:bc});}
 if(R===9){ring("206,120,255",r*1.1);around(N,(a,b,k)=>FX.push({k:"spike",x:a,y:0,z:b,h:0.8+Math.random()*0.5,t:0,life:0.6,col:"190,110,255"}));elK(x,z,r*0.8,PUR,2);spr(KC.wob,x,0.12,z,0.5,r*1.3,0.6,{m:"gr",col:PUR,vr:3});}
 else if(R===0){ring("255,190,96",r*1.1);fxChunks(x,0.3,z,s?16:9,ROCKB,4.5,1.5);around(N,(a,b)=>spr(KC.dirt,a,0.5,b,0.35,1.1,0.55,{col:"128,94,58",op:1,a:1,vy:1.6,rot:Math.random()*6,pl:0.2}));}
 else if(R===1){ring("255,170,80",r*1.1);for(let k=0;k<(s?5:3);k++)spr(KC.twirl,x,0.3+k*0.35,z,r*0.4,r*(0.75+k*0.12),0.6,{m:"gr",col:"232,186,120",op:0.96,vr:k%2?-13:13,rot:k*2,dl:k*0.04});around(N,(a,b)=>spr(KC.dust,a,0.5,b,0.5,1.5,0.7,{col:"214,172,112",op:1,a:0.7,vy:0.9}));}
 else if(R===2){ring("190,232,255",r*1.1);around(N+2,(a,b)=>FX.push({k:"spike",x:a,y:0,z:b,h:0.8+Math.random()*0.7,t:0,life:0.7,col:"150,214,255"}));spr(KC.cross,x,0.9,z,0.8,r*1.1,0.35,{col:"214,240,255"});fxChunks(x,0.3,z,s?12:7,FXC.salt.chunk,4,1.2);}
 else if(R===3){ring("120,230,120",r*1.1);around(N,(a,b)=>spr(KC.smoke,a,0.4,b,0.5,1.3,1.1,{col:"84,150,62",op:0.9,a:0.75,vy:0.5,vr:0.6}));around(N,(a,b,k)=>spr(KC.dot,a,0.2,b,0.22,0.1,0.6,{col:"170,255,120",vy:2.2,dl:k*0.03}));spr(KC.wob,x,0.1,z,0.5,r*1.2,0.8,{m:"gr",col:"96,220,90",vr:2});}
 else if(R===4){ring("170,210,255",r*1.1);fxChunks(x,0.3,z,s?14:8,["#7d8794","#5f6873","#dfe8f2"],4.6,1.5);elK(x,z,r*0.9,BLU,3);around(Math.ceil(N/2),(a,b)=>FX.push({k:"spike",x:a,y:0,z:b,h:1,t:0,life:0.6,col:"180,214,255"}));}
 else{ring("255,120,50",r*1.1);fireK(x,z,N+2,r*0.8);}
 if(s)FX.push({k:"ring",x,y:0.1,z,t:0,life:0.65,r0:r*0.4,r1:r*1.5,col:"255,226,180"});};})(fxEnemyStrike);
// ---- seviye atlama: Arin'i izleyen altın mühür, ışık sütunu, çevresinde dönerek yükselen yıldızlar ----
const riseK=(c1,c2,k=1)=>{const n=SETS.q===0?8:16,o={m:"gr",fo:1};
 spr(KC.rune,0,0.1,0,0.4,1.9*k,1.9,Object.assign({col:c1,vr:1.5,h:0.65},o));spr(KC.ring2,0,0.12,0,0.3,3*k,0.8,Object.assign({col:c2},o));spr(KC.wob,0,0.11,0,0.4,2.3*k,1.1,Object.assign({col:c1,vr:3},o));
 for(let j=0;j<3;j++)spr(KC.twirl,0,0.25+j*0.55,0,1.5*k,0.7,0.8,Object.assign({col:j%2?c2:c1,vr:11,rot:j*2.1,vy:0.9,dl:j*0.13},o));
 spr(KC.cross,0,1,0,0.6,2.3*k,0.45,{fo:1,col:"255,246,214"});spr(KC.glow,0,0.9,0,1.5,0.8,1.3,{fo:1,col:c1,a:0.7});spr(KC.streak,0,0,0,1.1,0.5,1.1,{fo:1,m:"up",sy:10,col:c1,h:0.4});
 for(let j=0;j<n;j++)spr(j%3?KC.tw:KC.star,j/n*12.566,0.1,0.75+(j%2)*0.35,0.32,0.1,1.1,{fo:1,sa:4.2,vy:1.9,col:j%2?c1:c2,dl:j*0.045,vr:2});};
levelUpFX=(function(o){return function(){const n=FX.length;o.apply(this,arguments);for(let i=FX.length-1;i>=n;i--)if(FX[i].k==="pillar"||FX[i].k==="ring")FX.splice(i,1);riseK("255,206,96","255,244,206");addFloat(P.x,2.75,P.z,L2("SEVİYE ","LEVEL ")+LV.l,"#ffd35a",true);SHAKE=Math.max(SHAKE,0.1);};})(levelUpFX);
tierUpFX=(function(o){return function(){o();riseK(vfxCol(0),"255,244,206",1.15);};})(tierUpFX);
