// ================= v13: "fight" hissi — vuruşta kamera yaklaşması, büyük kesikler, bitirişte ağır çekim, iri kritikler, Arena halkası/atılma/3 kat ödül =================
{
 const DGs=window.__dg;
 // ---- vuruş hissi: oyuncunun vuruşu kamerayı bir an yaklaştırır, düşman beyaz parlar, kesik izi büyür ----
 let kickT=0;
 const melee=()=>EQ==="sword"||EQ==="hammer"||EQ==="dagger";
 damageEnemy=(o=>function(e,amt,crit,op){const r=o(e,amt,crit,op||{});
  try{if(e&&(P.atk>0||(DGs&&DGs.t>0))&&!(op&&op.dot)){e.flash=Math.max(e.flash||0,crit?0.22:0.16);
   const now=performance.now();if(now-kickT>110){kickT=now;CAMA=Math.min(CAMA,crit?0.93:0.955);
    if(melee()){const yaw=Math.atan2(e.x-P.x,e.z-P.z),c=WEAP.tier>=3?vfxCol(0):"255,240,215";FX.push({k:"slash",x:P.x,y:0.95,z:P.z,yaw,t:0,life:crit?0.26:0.2,col:c,R:crit?1.9:1.5,sw:EQ==="hammer"?3.0:2.4});}
    fxSparks(e.x,0.9,e.z,crit?14:7,crit?"255,214,90":"255,245,225",crit?5:3);}}}catch(x){}
  return r;})(damageEnemy);
 // ---- kombonun son vuruşu: çok kısa ağır çekim, büyük patlama, kamera daha çok yaklaşır ----
 cmbFinFX=(o=>function(){o();SLOMO=Math.max(SLOMO,0.14);CAMA=Math.min(CAMA,0.9);const c=WEAP.tier>=3?vfxCol(0):"255,214,110";
  FX.push({k:"ring",x:P.x,y:0.1,z:P.z,t:0,life:0.5,r0:0.5,r1:4.0,col:c});fxSparks(P.x,1.0,P.z,30,c,9);})(cmbFinFX);
 // ---- hasar sayıları: kritikler sarı ve iri ----
 addFloat=(o=>function(x,y,z,text,col,big){const s=String(text);if(/^\d[\d.,]*[KMBT]?!$/.test(s)||/!$/.test(s)&&col==="#ffffff"){col="#ffd23a";big=true;}return o(x,y,z,text,col,big);})(addFloat);

 // ---- Arena: başta iki taraf birbirine atılır ----
 let wasWait=false,rush=0;
 update=(o=>function(dt){o(dt);if(typeof ARN==="undefined"||!ARN.on)return;const[cx,cz]=zMid();
  // geri sayım bitince iki taraf birbirine atılır
  if(wasWait&&!ARN.wait&&ARN.e&&ARN.e.state!=="dead"&&DGs){const e=ARN.e,a=Math.atan2(e.x-P.x,e.z-P.z),d=Math.hypot(e.x-P.x,e.z-P.z),mid=d/2-0.9;
   if(mid>0.6){Object.assign(DGs,{t:0.42,T:0.42,kind:"dash",clip:EQ==="dagger"?"x_dag3":"x_roll",x0:P.x,z0:P.z,x1:P.x+Math.sin(a)*mid,z1:P.z+Math.cos(a)*mid,yaw:a,tg:e,hit:true});if(DGs.clip==="x_dag3")DGs.T=DGs.t=0.6;rush=0.42;e._rx=-Math.sin(a)*mid/0.42;e._rz=-Math.cos(a)*mid/0.42;}}
  wasWait=!!ARN.wait;
  if(rush>0&&ARN.e){const e=ARN.e,s=Math.min(dt,rush);rush-=dt;const nx=e.x+(e._rx||0)*s,nz=e.z+(e._rz||0)*s;if(free(nx,nz)){e.x=nx;e.z=nz;}e.yaw=e.tYaw=Math.atan2(P.x-e.x,P.z-e.z);
   if(rush<=0){fxSparks((P.x+e.x)/2,1,(P.z+e.z)/2,26,"255,230,160",8);FX.push({k:"ring",x:(P.x+e.x)/2,y:0.1,z:(P.z+e.z)/2,t:0,life:0.45,r0:0.3,r1:3,col:"255,240,200"});CAMA=Math.min(CAMA,0.88);}}})(update);
 // ---- Arena: vuruşlar arasında iki taraf birbirine dönük, yan adımlarla birbirinin etrafında döner (yana yürüme klibiyle, kayma yok) ----
 const HERO=M3.hero,ORB={dir:1,flip:2.5,sp:1.75,ph:0,fight:0,wasA:false};// ph>0: iki taraf ayrılıp birbirinin etrafında döner (vuruş yok), sonra yine çarpışır
 const LEFT=(yaw)=>[Math.cos(yaw),-Math.sin(yaw)];// karakterin sol yanı (dünya x,z)
 function stfClip(yaw,tx,tz){const l=LEFT(yaw);return (l[0]*tx+l[1]*tz)>0?"x_stf_l":"x_stf_r";}
 update=(o=>function(dt){o(dt);HERO._stf=null;const e=typeof ARN!=="undefined"&&ARN.on?ARN.e:null;if(e&&e._ai)e._ai._stf=null;
  if(!e||ARN.wait||ARN.res||e.state==="dead"||PL.dead>0||busy||(DGs&&DGs.t>0)||rush>0)return;
  const dx=e.x-P.x,dz=e.z-P.z,d=Math.hypot(dx,dz);if(d<0.3||d>4.5)return;const ux=dx/d,uz=dz/d,tx=-uz*ORB.dir,tz=ux*ORB.dir;
  ORB.flip-=dt;if(ORB.flip<=0){ORB.flip=1.8+Math.random()*1.6;ORB.dir*=-1;}
  // ritim: ~2,4 sn çarpışma → ~1 sn ayrılıp dönme (bu sırada iki taraf da vuruşa başlamaz)
  if(ORB.ph>0){ORB.ph-=dt;PL.atkCd=Math.max(PL.atkCd,0.06);e.cd=Math.max(e.cd||0,0.12);if(ORB.ph<=0){ORB.fight=0;ORB.dir*=-1;}}
  else{ORB.fight+=dt;if(ORB.fight>2.4&&!(P.atk>0)&&!(e.atk>0)){ORB.ph=0.9+Math.random()*0.5;ORB.dir=Math.random()<0.5?1:-1;}}
  const want=Math.max(1.3,Math.min(3.2,curAtk().range+(ETYPE[e.t]?ETYPE[e.t].r:0.4)-0.35))+(ORB.ph>0?0.8:0),rad=(d-want)*(ORB.ph>0?2.2:0.9);
  // oyuncu: vurmuyorken yan adım
  if(!(P.atk>0)&&!joy.on){const vx=(tx*ORB.sp+ux*rad)*dt,vz=(tz*ORB.sp+uz*rad)*dt;if(free(P.x+vx,P.z+vz)){P.x+=vx;P.z+=vz;}const fy=Math.atan2(e.x-P.x,e.z-P.z);P.yaw=P.tYaw=fy;HERO._stf=stfClip(fy,tx,tz);}
  // rakip: vurmuyorken ters yönde yan adım (ikisi ortak merkez etrafında döner)
  if(!(e.atk>0)&&e.state!=="ret2"){const vx=(-tx*ORB.sp-ux*rad)*dt,vz=(-tz*ORB.sp-uz*rad)*dt;if(free(e.x+vx,e.z+vz)){e.x+=vx;e.z+=vz;}const fy=Math.atan2(P.x-e.x,P.z-e.z);e.yaw=e.tYaw=fy;if(e._ai)e._ai._stf=stfClip(fy,-tx,-tz);}})(update);
 m3Hero=(o=>function(dt){const I=M3.hero,c=I&&I._stf;if(!c||P.atk>0||PL.dead>0||!I.m||!I.m.anims[c])return o(dt);
  if(!I.cur||I.cur.name!==c)SK.play(I,c,{loop:true,fade:0.15,rate:1.1});const sp=SK.play;SK.play=()=>{};try{return o(dt);}finally{SK.play=sp;}})(m3Hero);
 // ---- Arena sonucu: kazanınca ödülü reklamla 3 kat al ----
 aResult=(o=>function(r,dp,w){o(r,dp,w);try{if(!r.win||!w||!w.g||!adsOn())return;const ok=arEl.querySelector(".arok");if(!ok||arEl.querySelector(".ar3"))return;
  const b=document.createElement("div");b.className="big12 ar3";b.style.cssText="background:linear-gradient(#ffd75a,#e09a16);color:#3a1d00;margin-bottom:8px";b.innerHTML=VID+" "+L2("3 KAT AL","CLAIM x3");ok.parentNode.insertBefore(b,ok);
  b.onclick=()=>watchAd(()=>{evGive({g:w.g*2});b.remove();banner(L2("3 kat ödül!","Triple reward!"),"+"+fmtN(w.g*2));},"arena");}catch(x){console.warn("ar3",x);}})(aResult);
}
