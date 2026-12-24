// ================= v14: doğuş sahneleri — orta boss, muhafız, tablet bekçisi ve geçit açılışı aynı kamera animasyonuyla =================
// Kamera hedefe gider; boss'lar yerden yavaş yavaş çıkar (ekran hafif sarsılır), geçitte mühür kırılır; sonra kamera Arin'e döner.
{
 const RT=2.6,T_GO=0.9;// yerden çıkış süresi, kameranın gidiş süresi
 const PEND=[];// sıradaki sahneler
 const es=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
 const calm=()=>!(CINE||invOpen||modalOpen||mapOpen||chestOpen||UIP.k||window.__freeze||window.__uip||(TUTON&&tutEl.classList.contains("blk"))||ZG.on||ARN.on||PL.dead>0||(window.V12HOLD>performance.now()));
 const inList=e=>ENEMIES.includes(e);
 const pull=e=>{const i=ENEMIES.indexOf(e);if(i>=0)ENEMIES.splice(i,1);};
 const born=(e,slow)=>{e.state="idle";e.atk=0;e.spd=0;e.dead=0;if(slow){e.riseT=e.rise=RT;}else{e.riseT=0;e.rise=0.7;}if(!inList(e))ENEMIES.push(e);};
 const qE=(e,w,o)=>{pull(e);PEND.push(Object.assign({e,x:e.x,z:e.z,r:e.r,w,t0:0},o));};
 const pendE=f=>PEND.some(q=>q.e&&f(q.e))||!!(CINE&&CINE.cut&&CINE.q.e&&!CINE.up&&f(CINE.q.e));
 // ---- sahne ----
 function start(q){CINE={cut:true,t:0,q,fx:cam.x,fz:cam.z,up:false,hit:false,wait:0};joy.on=false;joy.ix=joy.iy=0;AUTO.tg=null;}
 const dust=(x,z,R,n)=>{for(let k=0;k<n;k++){const a=Math.random()*6.283,d=R*(0.5+Math.random()*0.6);fxSmoke(x+Math.cos(a)*d,0.15,z+Math.sin(a)*d,1,"190,165,130");}fxChunks(x+(Math.random()-0.5)*R,0.2,z+(Math.random()-0.5)*R,2,["#b89a6a","#8d8a84","#6e5d45"],3,1);};
 function gateFx(r){const p=MAP.passes.find(q=>q.a===r);if(!p)return;GANIM[r]=0.0001;fxChunks(p.x,1.9,p.z,26,["#ff8a5a","#ffd35a","#8d8a84"],6,1.4);fxSmoke(p.x,0.3,p.z,14,"205,185,150");fxSparks(p.x,1.6,p.z,22,"255,150,80",6);FX.push({k:"flash",x:p.x,y:1.9,z:p.z,t:0,life:0.4,crit:true});}
 update=(o=>function(dt){if(!CINE||!CINE.cut){o(dt);return;}
  const C=CINE,q=C.q,b0=busy;busy=true;PL.inv=Math.max(PL.inv,0.6);try{o(dt);}finally{busy=b0;}
  // model inmediyse kamera hedefte bekler (en çok 4 sn)
  const nm=q.e?m3Name(q.e):null,rdy=!nm||SK.want(nm)||C.wait>4;
  if(C.t>=T_GO&&!C.up&&!rdy)C.wait+=dt;else C.t+=dt;
  const L=q.e?T_GO+RT+1.0:T_GO+2.0,B=0.8;let x,z;
  if(C.t<T_GO){const k=es(C.t/T_GO);x=C.fx+(q.x-C.fx)*k;z=C.fz+(q.z-C.fz)*k;}else if(C.t<L){x=q.x;z=q.z;}else{const k=es((C.t-L)/B);x=q.x+(P.x-q.x)*k;z=q.z+(P.z-q.z)*k;}
  cam.x=x;cam.z=z;
  if(C.t>=T_GO&&!C.up&&rdy){C.up=true;
   if(q.e){born(q.e,true);const R=q.e.mid?2:2.4;spr(KC.rune,q.x,0.1,q.z,1,R*2.1,RT+0.8,{m:"gr",col:q.e.tg?"190,120,255":"255,110,50",vr:0.8,h:0.6});FX.push({k:"ring",x:q.x,y:0.08,z:q.z,t:0,life:1,r0:0.4,r1:R*1.7,col:"230,190,130"});vib([60,60,60,60,120]);}
   else{gateFx(q.gate);vib(120);banner(L2("Mühür kırıldı!","The seal is broken!"),L2(THEMES[q.gate+1].name+" yolu açıldı","The way to "+THEMES[q.gate+1].name+" is open"));}}
  if(C.up&&q.e&&C.t<T_GO+RT){SHAKE=Math.max(SHAKE,0.13);C.d=(C.d||0)-dt;if(C.d<=0){C.d=0.13;dust(q.x,q.z,q.e.mid?1.5:1.9,SETS.q===0?1:2);}}
  else if(C.up&&!q.e&&C.t<T_GO+0.5)SHAKE=Math.max(SHAKE,0.08);
  if(q.e&&!C.hit&&C.t>=T_GO+RT-0.15){C.hit=true;q.e.met=1;fxSparks(q.x,0.8,q.z,20,q.e.tg?"200,140,255":"255,150,70",5);FX.push({k:"ring",x:q.x,y:0.08,z:q.z,t:0,life:0.7,r0:0.6,r1:5,col:"255,170,90"});banner(q.n,q.s);vib(80);}
  if(C.t>=L+B){CINE=null;PL.target=null;}})(update);
 // sahne sırasında kamera biraz geriden bakar
 let CK=1;camZ=(o=>function(){const t=CINE&&CINE.cut&&CINE.t<T_GO+RT+1?(CINE.q.e?1.2:1.12):1;CK+=(t-CK)*Math.min(1,(dtLast||0.016)*2.4);return o()*CK;})(camZ);
 // ---- muhafız ve tablet bekçisi: oyun sırasında doğarsa sahneyle doğar ----
 let READY=0;setupSpecials=(o=>function(){READY=0;PEND.length=0;o();READY=performance.now()+5000;})(setupSpecials);
 const live=r=>READY&&performance.now()>READY&&CURR===r;
 const gN=r=>THEMES[r].name+L2(" Muhafızı"," Guardian");
 spawnGuardian=(o=>function(r){if(pendE(e=>e.boss&&e.r===r))return;const n=ENEMIES.length;o(r);if(ENEMIES.length<=n)return;const e=ENEMIES[ENEMIES.length-1];if(e.boss&&live(r))qE(e,0.7,{n:gN(r),s:L2("Uyandı · Tapınağın önünde seni bekliyor","Has awakened · Awaits you before the temple")});})(spawnGuardian);
 spawnTGuard=(o=>function(r){if(pendE(e=>e.tg&&e.r===r))return;const n=ENEMIES.length;o(r);if(ENEMIES.length<=n)return;const e=ENEMIES[ENEMIES.length-1];if(e.tg&&live(r)){const tb=TABLETS[TAB_OF[r]];qE(e,0.7,{n:L2(tb.n+" Tableti'nin bekçisi","Keeper of the "+tb.n+" Tablet"),s:L2("Uyandı · Yasak söz onun elinde","Has awakened · It holds the forbidden word")});}})(spawnTGuard);
 // eski kısa yazı yerine sahnenin kendi yazısı çıkar
 const quiet=f=>function(r){if(!live(r))return f(r);const b=banner;banner=()=>{};try{return f(r);}finally{banner=b;}};spawnGuardian=quiet(spawnGuardian);spawnTGuard=quiet(spawnTGuard);
 window.bornPend=(r)=>{const q=PEND.find(q=>q.e&&q.e.boss&&q.r===r);return q?q.e:null;};
 // ---- geçit: muhafız düştükten sonra kamera geçide gider, mühür orada kırılır ----
 checkProgress=(o=>function(){const b=PROG.open.slice();o();for(let r=0;r+1<ACTIVE_REGIONS;r++)if(PROG.open[r]&&!b[r]&&live(r)){const p=MAP.passes.find(q=>q.a===r);if(p)PEND.push({gate:r,x:p.x,z:p.z,r,w:2,t0:0});}})(checkProgress);
 // ---- orta boss: ilk başta görünmez; inin kapısında işaret, yaklaşınca doğar ----
 const mk=r=>{const L=LAIR[r];return L?{x:L.x+L.ux*(L.ro+0.9),z:L.z+L.uz*(L.ro+0.9)}:null;};
 const opn=r=>(r?SR[r]:SECO)>1,left=r=>Math.max(0,(MIDT[r]-Date.now())/1000),there=r=>ENEMIES.some(e=>e.mid&&e.r===r)||pendE(e=>e.mid&&e.r===r);
 const marks=()=>{const o=[];if(MAP&&BIGM&&!ARN.on&&!ZG.on)for(let r=0;r<5;r++)if(LAIR[r]&&opn(r)&&!there(r))o.push(r);return o;};
 window.MIDMK=()=>marks().map(r=>({r,mid:true,state:"idle",x:LAIR[r].x,z:LAIR[r].z}));
 window.midMark=mk;
 let fxT=0;
 updCombat=(o=>function(dt){o(dt);if(!MAP)return;
  // geri gelen muhafız: yakındaysan yine yerden doğar
  for(let i=ENEMIES.length-1;i>=0;i--){const e=ENEMIES[i];if(e.mid&&e.state==="dead"&&e.dead>3.5){ENEMIES.splice(i,1);continue;}
   if(e.boss&&e.wasDead&&e.state!=="dead"&&e.rise>0&&live(e.r)&&Math.hypot(e.x-P.x,e.z-P.z)<26&&!CINE)qE(e,0.2,{n:gN(e.r),s:L2("Geri döndü","Has returned")});e.wasDead=e.state==="dead";}
  for(const q of PEND)if(q.gate!==undefined)GANIM[q.gate]=0.0001;if(CINE&&CINE.cut&&CINE.q.gate!==undefined&&!CINE.up)GANIM[CINE.q.gate]=0.0001;
  if(PEND.length){const q=PEND[0];q.t0+=dt;
   if(CURR!==q.r||ARN.on||ZG.on||q.t0>25){PEND.shift();if(q.e)born(q.e);else gateFx(q.gate);}
   else if(q.t0>=q.w&&calm()){PEND.shift();start(q);}}
  // işaret ve tetik
  fxT-=dt;const fx=fxT<=0;if(fx)fxT=0.35;
  for(const r of marks()){const m=mk(r),d=Math.hypot(m.x-P.x,m.z-P.z);if(d>24)continue;const w=left(r)>0;
   if(d<16)SK.want("l/"+MIDS[r].t);
   if(fx&&d<18){spr(KC.rune,m.x,0.12,m.z,2.5,2.5,0.9,{m:"gr",col:w?"150,150,165":"255,80,60",vr:0.4,a:w?0.35:0.75,h:0.5});if(!w)spr(KC.tw,m.x+(Math.random()-0.5)*1.6,0.2,m.z+(Math.random()-0.5)*1.6,0.16,0.05,0.9,{col:"255,140,90",vy:0.9,kp:1});}
   if(!w&&(d<1.9||Math.hypot(LAIR[r].x-P.x,LAIR[r].z-P.z)<LAIR[r].ri)&&calm()&&!PEND.length){const e=window.mkMid12(r);e.x=e.hx;e.z=e.hz;PEND.push({e,x:e.x,z:e.z,r,w:0,t0:0,n:ETYPE[e.t].name,s:L2("İninden çıktı · Vurmadan saldırmaz","Rises from its lair · It won't strike first")});}}
 })(updCombat);
 // kapıdaki işaret: kafatası mührü, boss dönmediyse kalan süre
 drawGates=(o=>function(){o();if(!MAP||CINE)return;const tt=performance.now()/1000;for(const r of marks()){const m=mk(r);if(Math.hypot(m.x-cam.x,m.z-cam.z)>22)continue;const w=left(r),s=toScreen([m.x,3.0+Math.sin(tt*2)*0.12,m.z]);if(s[2]<0)continue;const[,ppm]=ppmAt(m.x,2,m.z),R=Math.max(15,ppm*0.62),c=w>0?"150,152,170":"255,84,60";
   oc.save();oc.translate(s[0],s[1]);oc.globalCompositeOperation="lighter";const g=oc.createRadialGradient(0,0,R*0.3,0,0,R*1.9);g.addColorStop(0,`rgba(${c},${w>0?0.25:0.5+0.15*Math.sin(tt*3)})`);g.addColorStop(1,`rgba(${c},0)`);oc.fillStyle=g;oc.beginPath();oc.arc(0,0,R*1.9,0,7);oc.fill();oc.globalCompositeOperation="source-over";
   oc.fillStyle=w>0?"#2c2836":"#3a0f16";oc.strokeStyle=`rgb(${c})`;oc.lineWidth=Math.max(2,R*0.1);oc.beginPath();oc.arc(0,0,R,0,7);oc.fill();oc.stroke();
   if(w>0){oc.fillStyle="#e8e4f0";oc.font=`800 ${Math.round(R*0.62)}px system-ui`;oc.textAlign="center";oc.textBaseline="middle";oc.fillText(Math.floor(w/60)+":"+String(Math.floor(w%60)).padStart(2,"0"),0,R*0.04);}
   else{oc.fillStyle="#ffe9d0";for(const q of[-1,1]){oc.beginPath();oc.moveTo(q*R*0.3,-R*0.42);oc.quadraticCurveTo(q*R*0.72,-R*0.5,q*R*0.66,-R*0.86);oc.quadraticCurveTo(q*R*0.4,-R*0.7,q*R*0.1,-R*0.5);oc.fill();}
    oc.beginPath();oc.arc(0,-R*0.1,R*0.46,0,7);oc.fill();oc.fillRect(-R*0.25,R*0.2,R*0.5,R*0.34);oc.fillStyle="#3a0f16";for(const q of[-1,1]){oc.beginPath();oc.ellipse(q*R*0.18,-R*0.08,R*0.13,R*0.15,q*0.3,0,7);oc.fill();oc.fillRect(q*R*0.1-R*0.025,R*0.3,R*0.05,R*0.24);}oc.beginPath();oc.moveTo(0,R*0.06);oc.lineTo(-R*0.07,R*0.19);oc.lineTo(R*0.07,R*0.19);oc.fill();}
   oc.restore();const y=s[1]-R*1.5;oc.save();oc.font="800 12px system-ui";oc.textAlign="center";oc.textBaseline="middle";oc.lineWidth=3;oc.strokeStyle="rgba(0,0,0,.75)";oc.strokeText(ETYPE[MIDS[r].t].name,s[0],y);oc.fillStyle=w>0?"#c9c5d6":"#ffd9b0";oc.fillText(ETYPE[MIDS[r].t].name,s[0],y);oc.restore();}})(drawGates);
 // görev oku kapıdaki işarete götürür
 chTarget=(o=>function(r){const t=o(r),s=chCur(r);if(s&&s.k==="mid"&&t&&LAIR[r]&&!there(r)&&Math.hypot(t.x-LAIR[r].x,t.z-LAIR[r].z)<LAIR[r].ri)return mk(r);return t;})(chTarget);
 // ---- sahne boyunca oyun durur: oklar, büyüler, yaratıkların hareketleri donar; sahne bitince kaldığı yerden sürer ----
 updArrows=(o=>function(dt){if(!CINE)o(dt);})(updArrows);updZones=(o=>function(dt){if(!CINE)o(dt);})(updZones);
 m3Enemy=(o=>function(e,dt){return o(e,CINE&&!(e.rise>0)&&!(CINE.cut&&CINE.q.e===e)?0:dt);})(m3Enemy);
 window.__dogus=()=>({p:PEND.map(q=>q.gate!==undefined?"gecit":q.e.t),c:CINE&&CINE.cut?+CINE.t.toFixed(2):null,m:marks()});
}
