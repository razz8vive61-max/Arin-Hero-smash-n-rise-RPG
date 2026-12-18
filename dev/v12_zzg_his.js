// ================= v13: geri sekme yok (yerine yavaşlatma), asa = ateş topu + her 3. vuruş büyük top + meteor =================
// ---- geri sekme kalktı: düşman yerinde kalır, güçlü itmeler 2 sn yavaşlatmaya döndü ----
push=function(e,amt){if(e&&e.state!=="dead")e.slow=Math.max(e.slow||0,2);};
damageEnemy=(o=>function(e,amt,crit,op){if(!e)return o.apply(this,arguments);const x=e.x,z=e.z,r=o.apply(this,arguments);
 if(e.state!=="dead"&&e.x!==undefined){e.x=x;e.z=z;if(op&&op.kb>=0.5)e.slow=Math.max(e.slow||0,2);}return r;})(damageEnemy);

// ---- asa: ateş topu ----
const AFBC=["255,140,40","255,92,28","255,196,64","110,196,255","176,110,255","120,140,255","214,120,255"];
const AFBR=[1.0,1.2,1.3,1.2,1.6,2.0,2.6];
const AFB={list:[],n:0,met:0,metCd:12};window.AFB=AFB;
const fbCol=()=>AFBC[Math.max(0,Math.min(6,WEAP.tier|0))];
const fbOk=()=>typeof spr==="function"&&typeof KC!=="undefined";
// büyü pozu: asayı kaldır, ileri uzat (3. vuruşta daha geniş ve yüksek)
staffPose=function(tier,a){const ez=x=>x*x*(3-2*x),w=a<0.5?ez(a/0.5):1,s=a<0.5?0:a<0.62?ez((a-0.5)/0.12):1,rec=a<0.72?0:ez((a-0.72)/0.28),k=1-rec,B=AFB.n%3===2;
 const P0={rx:0.15,ry:0,rz:0,gx:0,gy:0,gz:0,tw:0,lift:0};if(a<=0)return P0;const m=B?1.35:1;
 return{rx:(0.15+(-0.75*m)*w*(1-s)+1.25*s)*k+0.15*rec,ry:0,rz:0.12*w*(1-s)*k,gx:0,gy:(0.32*m*w*(1-s)+0.06*s)*k,gz:(-0.08*w*(1-s)+0.55*s)*k,tw:(-0.25*w*(1-s)+0.35*s)*k,lift:(B?0.12:0.04)*w*(1-s)*k};};
staffStrike=function(){const T=STAFF_ATK[WEAP.tier],tier=WEAP.tier,tg=PL.target&&PL.target.state!=="dead"?PL.target:null;let dx=Math.sin(P.yaw),dz=Math.cos(P.yaw);
 if(tg){const l=Math.hypot(tg.x-P.x,tg.z-P.z)||1;dx=(tg.x-P.x)/l;dz=(tg.z-P.z)/l;}
 const big=AFB.n%3===2;AFB.n++;const c=fbCol();
 const sx=P.x+dx*0.55,sz=P.z+dz*0.55,sy=1.35;
 const tx=tg?tg.x:P.x+dx*Math.min(2.6,T.range),tz=tg?tg.z:P.z+dz*Math.min(2.6,T.range);
 AFB.list.push({x:sx,y:sy,z:sz,tx,tz,tg,big,c,tier,t:0,dx,dz,spd:big?12:15,sz:(0.46+tier*0.05)*(big?1.6:1)});
 if(fbOk()){spr(KC.glow,sx,sy,sz,0.2,big?1.1:0.7,0.18,{col:c,kp:1});spr(KC.burst,sx,sy,sz,0.2,big?0.9:0.55,0.16,{col:c,rot:Math.random()*6,kp:1});}
 SHAKE=Math.max(SHAKE,big?0.06:0.02);};
function fbImpact(f){const tier=f.tier,R=AFBR[tier]*(f.big?1.5:1),cx=f.x,cz=f.z,hits=[];
 for(const e of ENEMIES){if(e.state==="dead")continue;if(Math.hypot(e.x-cx,e.z-cz)<R+ETYPE[e.t].r){hits.push(e);const crit=Math.random()<0.15+ST_crit();let dm=Math.round(staffDamage()*(0.9+Math.random()*0.2));if(crit)dm=Math.round(dm*ST_cm());damageEnemy(e,dm,crit,{nokb:true});}}
 try{staffSkill(hits,cx,cz,f.dx,f.dz);}catch(e){}
 fbBoom(cx,cz,f.c,R,f.big?1.5:1);SHAKE=Math.max(SHAKE,f.big?0.16:0.07);if(hits.length)HITSTOP=Math.max(HITSTOP,f.big?0.06:0.03);}
function fbBoom(x,z,c,R,m){if(!fbOk()){FX.push({k:"ring",x,y:0.05,z,t:0,life:0.4,r0:0.2,r1:R,col:c});return;}
 spr(KC.core,x,0.8,z,0.3,0.9*m,0.16,{col:"255,250,230",kp:1});
 spr(KC.fire2,x,0.7,z,0.4*m,1.5*m,0.42,{col:c,rot:Math.random()*6,kp:1});
 spr(KC.burst,x,0.8,z,0.3,1.4*m,0.3,{col:c,rot:Math.random()*6,kp:1});
 spr(KC.ring,x,0.06,z,0.3,R*1.1,0.36,{m:"gr",col:c,kp:1});
 spr(KC.el,x,0.05,z,0.4,R*1.2,0.5,{m:"gr",col:c,rot:Math.random()*6});
 const n=m>1?7:4;for(let k=0;k<n;k++){const a=k/n*6.283+Math.random()*0.6,v=2+Math.random()*2.5*m;spr(k%2?KC.blaze:KC.fire,x,0.6,z,0.25*m,0.5*m,0.32+Math.random()*0.2,{col:c,vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:1+Math.random()*1.5,dl:Math.random()*0.04});}
 spr(KC.smoke,x,1.0,z,0.4*m,1.3*m,0.9,{col:"46,36,32",op:1,a:0.45,vy:1.0,dl:0.1,pl:0.1});
 spr(KC.dirt,x,0.04,z,R*0.7,R*0.9,2.6,{m:"gr",col:"30,18,12",op:1,a:0.55,h:0.7,rot:Math.random()*6});
 if(typeof fxSparks==="function")fxSparks(x,0.7,z,m>1?10:5,c,5*m);}
// ---- meteor: savaşta 8 sn'de bir, hedefin üstüne ----
function metGo(tg){const c=fbCol(),x=tg.x,z=tg.z;AFB.list.push({met:1,x:x+2.6,y:10,z:z-2.6,tx:x,tz:z,tg:null,t:0,c,tier:WEAP.tier|0,dur:0.75,x0:x+2.6,z0:z-2.6});
 if(fbOk()){spr(KC.ring2,x,0.06,z,2.4,1.9,0.8,{m:"gr",col:"255,90,40",a:0.8,kp:1});spr(KC.rune,x,0.05,z,1.6,2.0,0.8,{m:"gr",col:c,vr:2,a:0.7});}}
function metImpact(f){const x=f.tx,z=f.tz,R=2.3;const[d0]=roll(2.5);
 for(const e of ENEMIES){if(e.state==="dead")continue;if(Math.hypot(e.x-x,e.z-z)<R+ETYPE[e.t].r){const crit=Math.random()<0.15+ST_crit();let dm=Math.round(staffDamage()*2.5*(0.9+Math.random()*0.2));if(crit)dm=Math.round(dm*ST_cm());damageEnemy(e,dm,crit,{nokb:true});e.slow=Math.max(e.slow||0,1.5);}}
 fbBoom(x,z,"255,120,40",R,2.1);if(fbOk()){spr(KC.flame,x,0,z,0.8,1.3,0.45,{m:"up",sy:2.6,col:"255,150,60",a:1.1});spr(KC.ring,x,0.06,z,0.5,R*1.8,0.55,{m:"gr",col:"255,200,120"});
  for(let k=0;k<6;k++){const a=k/6*6.283+Math.random()*0.5,r=0.6+Math.random()*1.4;spr(KC.fire,x+Math.cos(a)*r,0,z+Math.sin(a)*r,0.35,0.6,0.6+Math.random()*0.4,{m:"up",sy:2,col:"255,110,30",a:0.9,h:0.6,dl:0.05*k});}}
 if(typeof fxChunks==="function")fxChunks(x,0.3,z,5,["#5a4030","#3a2a20","#ff8a3a"],4.2,1.2);
 SHAKE=Math.max(SHAKE,0.3);HITSTOP=Math.max(HITSTOP,0.07);vib(30);}
updFX=(o=>function(dt){o(dt);
 // meteor zamanlayıcısı: sadece asa kuşanılıp savaşırken işler
 if(EQ==="staff"&&HASW()&&PL.dead<=0&&PL.target&&PL.target.state!=="dead"&&Math.hypot(PL.target.x-P.x,PL.target.z-P.z)<9){AFB.met+=dt;if(AFB.met>=AFB.metCd){AFB.met=0;metGo(PL.target);}}
 const L=AFB.list;for(let i=L.length-1;i>=0;i--){const f=L[i];f.t+=dt;
  if(f.met){const q=Math.min(1,f.t/f.dur),e=q*q;f.x=f.x0+(f.tx-f.x0)*e;f.z=f.z0+(f.tz-f.z0)*e;f.y=10*(1-e)+0.3*e;
   if(fbOk()){if(!f.gone&&!(window.FLIP&&FLIP.ok))spr(KC.fire2,f.x,f.y,f.z,0.9,1.4,0.22,{col:"255,120,40",rot:Math.random()*6});spr(KC.core,f.x,f.y,f.z,0.6,0.7,0.06,{col:"255,240,200"});if(Math.random()<0.6)spr(KC.smoke,f.x,f.y+0.3,f.z,0.6,1.3,0.7,{col:"50,40,36",op:1,a:0.5,vy:0.4,pl:0.1});}
   if(q>=1){L.splice(i,1);metImpact(f);}continue;}
  if(f.tg&&f.tg.state!=="dead"){f.tx=f.tg.x;f.tz=f.tg.z;}
  const ddx=f.tx-f.x,ddz=f.tz-f.z,d=Math.hypot(ddx,ddz),st=f.spd*dt;f.y+=(0.75-f.y)*Math.min(1,dt*8);
  if(fbOk()){if(!f.flip)spr(KC.fire2,f.x,f.y,f.z,f.sz,f.sz*1.3,0.2,{col:f.c,rot:Math.random()*6});spr(KC.core,f.x,f.y,f.z,f.sz*0.6,f.sz*0.7,0.05,{col:"255,245,220"});
   spr(KC.blaze,f.x,f.y,f.z,f.sz*0.7,f.sz*0.2,0.28,{col:f.c,rot:Math.random()*6,vy:0.6});}
  if(d<=st+0.15||f.t>1.2){f.x=f.tx;f.z=f.tz;L.splice(i,1);fbImpact(f);continue;}
  f.x+=ddx/d*st;f.z+=ddz/d*st;}})(updFX);
// silah değişince ya da ölünce sayaçlar sıfırlanır
equip=(o=>function(t){AFB.n=0;AFB.met=0;return o.apply(this,arguments);})(equip);
