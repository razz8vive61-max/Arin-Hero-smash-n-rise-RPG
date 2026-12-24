// ================= v13: anime dövüş — Mixamo'dan yeni kombolar, kaçış (yana sıçrama), hedefe atılma =================
// Klipler models/arin.glb içinde "x_" önekiyle durur (canlı sürüm bu adları kullanmaz).
{
 const XM={"x_swd0":{"dur":1.067,"imp":0.473},"x_swd1":{"dur":1.233,"imp":0.584},"x_swd2":{"dur":1.233,"imp":0.616},"x_swd3":{"dur":1.4,"imp":0.571},
  "x_ham4":{"dur":1.333,"imp":0.519},"x_ham5":{"dur":1.3,"imp":0.515},"x_dag3":{"dur":1.933,"imp":0.718}};
 Object.assign(CMB.meta,XM);
 const has=n=>{try{return !!(M3.hero&&M3.hero.m&&M3.hero.m.anims[n]);}catch(e){return false;}};
 // kılıç: kılıç ustası kombosu; gürz: 360° dönüş + yukarıdan ezme; hançer: bitirişte hedefe sıçrayış
 const LS={sword:["x_swd0","x_swd1","x_swd2","x_swd3"],hammer:["c_ham0","c_ham1","x_ham4","x_ham5"],dagger:["c_dag0","c_dag1","x_dag3"]};
 const OLD={sword:CMB.list.sword,hammer:CMB.list.hammer,dagger:CMB.list.dagger};
 const syncL=()=>{const ok=has("x_swd0");for(const w in LS)CMB.list[w]=ok?LS[w]:OLD[w];};
 const oLen=cmbLen;cmbLen=function(w,t){if(w==="sword"&&CMB.list.sword===LS.sword)return t>=4?4:t>=2?3:2;return oLen(w,t);};
 // gürzün dönüş efekti yeni dönüş hareketinde de çalışsın
 updFX=(o=>function(dt){o(dt);if(CMB.cur==="x_ham4")VFX.spin=Math.max(0,Math.min(1,VFX.spin+((P.atk>0.15&&P.atk<0.85)?dt*9:0)));})(updFX);

 const HERO=M3.hero;
 const DG={t:0,T:0,clip:null,x0:0,z0:0,x1:0,z1:0,yaw:0,cd:0,dcd:0,kind:"",tg:null,hit:false};
 const manual=()=>joy.on||Object.keys(keys).some(k=>keys[k]);
 function pathEnd(x0,z0,x1,z1){let bx=x0,bz=z0;for(let k=1;k<=12;k++){const f=k/12,x=x0+(x1-x0)*f,z=z0+(z1-z0)*f;if(!free(x,z))break;bx=x;bz=z;}return[bx,bz];}
 function dust(x,z,c){FX.push({k:"ring",x,y:0.08,z,t:0,life:0.35,r0:0.15,r1:1.1,col:c||"255,238,205"});fxSparks(x,0.3,z,8,c||"255,238,205",3);}
 function start(kind,clip,tx,tz,T,yaw,tg){const[ex,ez]=pathEnd(P.x,P.z,tx,tz);if(Math.hypot(ex-P.x,ez-P.z)<0.4)return false;
  Object.assign(DG,{t:T,T,kind,clip,x0:P.x,z0:P.z,x1:ex,z1:ez,yaw,tg,hit:false});P.atk=0;P.hold=0;dust(P.x,P.z);return true;}
 // kaçış (yalnız Arena): rakip vuruşa kalkınca vuruş alanının dışına yana sıçrar (kısa süre dokunulmaz)
 function tryDodge(){if(DG.t>0||DG.dcd>0||PL.dead>0||busy)return;return;// kapalı: açık dünyada kaçmak oyuncunun işi; Arena'da yerine birbirinin etrafında dönme var (v12_zzp_fight.js)
  for(const e of ENEMIES){if(e.state==="dead"||!(e.atk>0)){if(e)e._dgA=false;continue;}if(e._dgA)continue;e._dgA=true;
   if(!(e.boss||e.tg||e.mid||e.elite||e._ai))continue;const T=ETYPE[e.t]||{range:1.5},d=Math.hypot(P.x-e.x,P.z-e.z),cx=e.aim?e.aim.x:e.x,cz=e.aim?e.aim.z:e.z,r=e.aim?e.aim.r+0.6:(T.range||1.5)+1.0;
   if(e.aim?Math.hypot(P.x-cx,P.z-cz)>r:d>r)continue;if(Math.random()>(e.boss||e.tg||e.mid?0.85:0.6))continue;
   const fy=Math.atan2(e.x-P.x,e.z-P.z),side=Math.random()<0.5?1:-1;let best=null;
   for(const s of[side,-side]){const a=fy+s*Math.PI/2,dist=e.aim?Math.max(2.0,r-Math.hypot(P.x-cx,P.z-cz)+0.4):2.1,tx=P.x+Math.sin(a)*dist,tz=P.z+Math.cos(a)*dist,[ex,ez]=pathEnd(P.x,P.z,tx,tz);if(Math.hypot(ex-P.x,ez-P.z)>1.2){best=[s,tx,tz];break;}}
   if(!best)continue;const big=e.boss&&has("x_air")&&Math.random()<0.35;
   if(start("dodge",big?"x_air":best[0]>0?"x_dge_l":"x_dge_r",best[1],best[2],big?0.62:0.42,fy,e)){PL.inv=Math.max(PL.inv,DG.T+0.08);DG.dcd=big?3.2:2.4;}return;}}
 // atılma: hedef menzil dışındaysa (3–8 m) takla atarak ya da hançerle sıçrayarak hedefe yetişir
 function dashTg(){const ok=e=>e&&e.state!=="dead"&&e.state!=="ret2"&&e.state!=="return"&&!(e.rise>0);if(ok(PL.target))return PL.target;if(AUTO.on&&ok(AUTO.tg))return AUTO.tg;
  let b=null,bd=8;for(const e of ENEMIES){if(!ok(e)||(e.state!=="chase"&&e.state!=="attack"))continue;const d=Math.hypot(e.x-P.x,e.z-P.z);if(d<bd){bd=d;b=e;}}return b;}
 function tryDash(){if(DG.t>0||DG.cd>0||PL.dead>0||busy||manual()||P.atk>0||!HASW())return;if(EQ==="bow"||EQ==="staff")return;const tg=dashTg();if(!tg)return;
  const T=ETYPE[tg.t]||{r:0.5},d=Math.hypot(tg.x-P.x,tg.z-P.z),rg=curAtk().range+(T.r||0.5);if(d<rg+1.4||d>8)return;
  const a=Math.atan2(tg.x-P.x,tg.z-P.z),stop=Math.max(0.6,rg-0.5),tx=tg.x-Math.sin(a)*stop,tz=tg.z-Math.cos(a)*stop;
  const leap=EQ==="dagger"&&has("x_dag3");if(start(leap?"leap":"dash",leap?"x_dag3":"x_roll",tx,tz,leap?0.78:0.44,a,tg))DG.cd=leap?3.0:2.2;}
 update=(o=>function(dt){DG.cd=Math.max(0,DG.cd-dt);DG.dcd=Math.max(0,DG.dcd-dt);
  if(DG.t>0&&!busy&&PL.dead<=0){DG.t=Math.max(0,DG.t-dt);const f=1-DG.t/DG.T,ease=DG.kind==="leap"?Math.min(1,f/XM.x_dag3.imp):1-Math.pow(1-Math.min(1,f*1.25),3);
   const nx=DG.x0+(DG.x1-DG.x0)*ease,nz=DG.z0+(DG.z1-DG.z0)*ease;if(free(nx,nz)){P.x=nx;P.z=nz;}
   const tg=DG.tg;let fy=DG.yaw;if(tg&&tg.state!=="dead")fy=Math.atan2(tg.x-P.x,tg.z-P.z);if(DG.kind!=="dodge"){P.yaw=fy;P.tYaw=fy;}else{P.tYaw=fy;P.yaw+=angD(fy,P.yaw)*Math.min(1,dt*12);}
   if(DG.kind==="leap"&&!DG.hit&&f>=XM.x_dag3.imp){DG.hit=true;if(tg&&tg.state!=="dead"&&Math.hypot(tg.x-P.x,tg.z-P.z)<2.6){const[d,c]=roll(1.4);damageEnemy(tg,d,c,{nokb:true});fxSparks(tg.x,0.9,tg.z,16,tcol(),5);}dust(P.x,P.z,tcol());}
   if(DG.t<=0)dust(P.x,P.z);
   const b=busy,j=[joy.ix,joy.iy];busy=true;joy.ix=joy.iy=0;try{o(dt);}finally{busy=b;[joy.ix,joy.iy]=j;}P.atk=0;P.spd=0;P.moving=false;
   cam.x+=(P.x-cam.x)*Math.min(1,dt*10);cam.z+=(P.z-cam.z)*Math.min(1,dt*10);return;}
  o(dt);tryDodge();tryDash();})(update);
 // görünüm: kaçış/atılma sürerken o klip oynar (arena rakibi çizilirken dokunmaz)
 m3Hero=(o=>function(dt){syncL();const I=M3.hero;if(I!==HERO||!(DG.t>0)||!I.m||!I.m.anims[DG.clip]||PL.dead>0)return o(dt);
  const c=I.m.anims[DG.clip];if(!I.cur||I.cur.name!==DG.clip)SK.play(I,DG.clip,{loop:false,restart:true,fade:0.06});
  if(I.cur)I.cur.set=Math.min(c.dur*0.999,(1-DG.t/DG.T)*c.dur);
  const sp=SK.play;SK.play=()=>{};try{return o(dt);}finally{SK.play=sp;}})(m3Hero);
 // hançer: hedefin yanındakiler de kesilir (önündeki yayda, %75 hasar), diğer silahlar gibi çoklu vuruş
 weapStrike=(o=>function(i){const tg=PL.target,r=o(i);if(EQ!=="dagger"||!tg)return r;
  const[dx,dz]=tdir();let n=0;inCone(2.1,1.05,dx,dz,e=>{if(e===tg||n>=4)return;n++;const[d,c]=roll(0.75);damageEnemy(e,d,c,{nokb:true});});
  if(n)FX.push({k:"slash",x:P.x,y:0.9,z:P.z,yaw:Math.atan2(dx,dz),t:0,life:0.2,col:"230,235,255",R:1.6,sw:2.0});return r;})(weapStrike);
 window.__dg=DG;
}
