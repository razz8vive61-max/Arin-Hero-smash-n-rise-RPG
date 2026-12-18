// ================= v13: silah ustalıkları — kılıç ustası, suikastçı hançer, çevik okçu, ağır gürz =================
// Efekt dokuları (hepsi CC0): Cethiel "Weapon Slash" (opengameart), Brackeys VFX Bundle (CodeManu çizimleri + Unity Labs flipbook),
// Kalponic Studio "Free Stylized Sprite VFX" (ticari kullanım serbest). Hiçbir silahta ekran sarsıntısı yok.
if(FLIP){
 FLIP.reg("slb",{src:"tex/fx_slb.webp",c:8,r:8,n:64,op:0});// mavi kesikler (kılıç)
 FLIP.reg("slp",{src:"tex/fx_slp.webp",c:8,r:8,n:64,op:0});// mor kesikler (hançer)
 FLIP.reg("slg",{src:"tex/fx_slg.webp",c:8,r:8,n:64,op:0});// altın kesikler (gürz)
 FLIP.reg("hit",{src:"tex/fx_hit.webp",c:8,r:8,n:64,op:0});// vuruş, büyük vuruş, yıldız patlaması
 FLIP.reg("mag",{src:"tex/fx_mag.webp",c:8,r:16,n:128,op:0});// yükleme, girdap, mor dalga
 FLIP.reg("kal",{src:"tex/fx_kal.webp",c:8,r:8,n:64,op:0});// koyu duman
 FLIP.reg("ring",{src:"tex/fx_ring.webp",c:4,r:8,n:32,op:0,ar:0.25});// baş dönmesi yıldızları
 FLIP.reg("dust",{src:"tex/fx_cloud_01.webp",c:8,r:8,n:64,op:0});// toz bulutu
 FLIP.reg("wisp",{src:"tex/fx_wispy_smoke_01.webp",c:8,r:8,n:64,op:0});// ince toz
}
// kare aralıkları
const XR={sl:[[0,5],[8,13],[16,21],[24,29],[32,37]],hit:{imp:[0,14],big:[16,26],star:[32,57]},mag:{chg:[0,25],vor:[32,55],wav:[56,85]},kal:{smk:[32,39]},ring:{diz:[0,15]}};
const xOn=k=>FLIP&&!FLIP.er&&FLIP.has(k);
const xAdd=(k,o)=>{if(xOn(k))FLIP.add(Object.assign({s:k},o));};
const xIn=()=>!PL.dead&&!invOpen&&MAP;
const tAlive=e=>e&&e.state!=="dead"&&ENEMIES.includes(e);
const xFree=(x,z)=>MAP&&!blocked(Math.floor(x),Math.floor(z));
function xPath(x0,z0,x1,z1){for(let k=1;k<=6;k++){const q=k/6;if(!xFree(x0+(x1-x0)*q,z0+(z1-z0)*q))return false;}return true;}
// genel: ekran sarsıntısı kapalı
const XS={sw:{n:0,spin:0,spinCd:0,spinT:-1,spinHit:0,yaw0:0},dg:{cd:0,lp:null},bw:{cd:0,ds:null,n:0},hm:{n:0},waves:[],stunFx:new Map()};window.XS=XS;
// yükseklik: hançer atlayışında Arin havaya kalkar
m3HeroM=(o=>function(){const M=o();const h=XS.dg.lp?XS.dg.lp.h:0;if(h>0.001){M[13]+=h;}return M;})(m3HeroM);
// ---------------- KILIÇ USTASI ----------------
// gerçek kılıç savuruşları: asanın geniş tek el kombo hareketleri (dönüş, yatay, çapraz, bitirici)
if(typeof CMB!=="undefined"&&CMB.list){CMB.list.sword=["c_stf0","c_stf1","c_stf2","c_stf3"];}
function swFx(tg,big){const[dx,dz]=tdir(),x=P.x+dx*0.9,z=P.z+dz*0.9,n=XS.sw.n%3;
 const r=[0.3,Math.PI+0.3,-1.2][n];// her savuruşta farklı açı
 xAdd("slb",{x,y:1.0,z,size:big?1.5:1.15,life:0.26,f0:XR.sl[n===2?2:n][0],f1:XR.sl[n===2?2:n][1],add:0.55,rot:r,pl:0.9});
 if(tAlive(tg))xAdd("hit",{x:tg.x,y:0.9,z:tg.z,size:0.75,life:0.22,f0:XR.hit.imp[0],f1:XR.hit.imp[1],add:0.8,tint:[0.6,0.85,1],ta:0.6,pl:1});}
function swWave(){const[dx,dz]=tdir();const w={x:P.x+dx*0.6,y:0.55,z:P.z+dz*0.6,dx,dz,t:0,hit:new Set()};XS.waves.push(w);
 xAdd("slb",{ref:w,size:1.25,life:0.5,loop:16,f0:XR.sl[0][0],f1:XR.sl[0][1],m:"gr",rot:Math.atan2(dz,dx)+Math.PI/2,add:0.5});
 xAdd("slb",{ref:w,size:0.9,life:0.5,loop:18,f0:XR.sl[2][0],f1:XR.sl[2][1],add:0.6,rot:Math.atan2(-dz,dx),pl:0.5});}
function swSpin(){XS.sw.spinT=0;XS.sw.spinHit=0;XS.sw.spinCd=6;XS.sw.yaw0=P.yaw;
 for(let k=0;k<3;k++)xAdd("slb",{x:P.x,y:0.08,z:P.z,size:2.2,life:0.45,f0:XR.sl[1][0],f1:XR.sl[1][1],m:"gr",rot:k*2.094,add:0.5,dl:k*0.06});
 if(typeof spr==="function")spr(KC.ring2,P.x,0.07,P.z,0.6,2.8,0.4,{m:"gr",col:"120,190,255",kp:1});}
// ---------------- SUİKASTÇI HANÇER ----------------
function dgFx(tg){if(!tAlive(tg))return;const n=(P.shotN2=(P.shotN2||0)+1)%2;
 xAdd("slp",{x:tg.x,y:1.0,z:tg.z,size:0.85,life:0.2,f0:XR.sl[n][0],f1:XR.sl[n][1],add:0.5,rot:n?2.6:0.4,pl:1});}
function dgLeap(tg){const dx=tg.x-P.x,dz=tg.z-P.z,l=Math.hypot(dx,dz)||1,ex=tg.x-dx/l*0.85,ez=tg.z-dz/l*0.85;
 if(!xPath(P.x,P.z,ex,ez))return false;
 XS.dg.lp={x0:P.x,z0:P.z,x1:ex,z1:ez,t:0,d:0.34,tg,h:0};XS.dg.cd=4;P.yaw=P.tYaw=Math.atan2(dx,dz);
 xAdd("kal",{x:P.x,y:0.6,z:P.z,size:1.1,life:0.5,f0:XR.kal.smk[0],f1:XR.kal.smk[1],add:0,tint:[0.45,0.25,0.6],ta:0.6,pl:0.3});
 xAdd("mag",{x:P.x,y:0.5,z:P.z,size:1.0,life:0.45,f0:XR.mag.wav[0],f1:XR.mag.wav[1],add:0.4,al:0.8});return true;}
// atlanacak hedef: Auto hedefi, yoksa seçili hedef, yoksa Arin'e saldırmaya gelen en yakın düşman (3-7 m)
function dgTarget(){const ok=e=>{if(!tAlive(e))return false;const d=Math.hypot(e.x-P.x,e.z-P.z);return d>=3&&d<=7;};
 if(typeof AUTO!=="undefined"&&AUTO.on&&ok(AUTO.tg))return AUTO.tg;if(ok(PL.target))return PL.target;
 let b=null,bd=1e9;for(const e of ENEMIES){if((e.state==="chase"||e.state==="attack"||e.t==="rival")&&ok(e)){const d=Math.hypot(e.x-P.x,e.z-P.z);if(d<bd){bd=d;b=e;}}}return b;}
function dgLand(lp){const tg=lp.tg;
 xAdd("hit",{x:P.x,y:0.4,z:P.z,size:1.3,life:0.35,f0:XR.hit.big[0],f1:XR.hit.big[1],add:0.7,tint:[0.75,0.4,1],ta:0.8,pl:0.6});
 if(typeof spr==="function")spr(KC.ring,P.x,0.06,P.z,0.3,1.4,0.35,{m:"gr",col:"190,120,255",kp:1});
 if(tAlive(tg)){const[d]=roll(1);damageEnemy(tg,Math.round(d*ST_cm()),true,{nokb:true});// kesin kritik
  xAdd("slp",{x:tg.x,y:1.0,z:tg.z,size:1.35,life:0.28,f0:XR.sl[2][0],f1:XR.sl[2][1],add:0.5,rot:0.8,pl:1});
  xAdd("slp",{x:tg.x,y:1.0,z:tg.z,size:1.2,life:0.28,f0:XR.sl[3][0],f1:XR.sl[3][1],add:0.5,rot:2.4,pl:1,dl:0.05});}
 PL.atkCd=Math.min(PL.atkCd||0,0.05);}
// ---------------- ÇEVİK OKÇU ----------------
function bwDash(){let near=null,nd=1e9;for(const e of ENEMIES){if(e.state==="dead")continue;const d=Math.hypot(e.x-P.x,e.z-P.z);if(d<nd){nd=d;near=e;}}
 if(!near||nd>1.5)return false;const bx=P.x-near.x,bz=P.z-near.z,bl=Math.hypot(bx,bz)||1;const base=Math.atan2(bz/bl,bx/bl);
 for(const da of[0,0.6,-0.6,1.2,-1.2]){const a=base+da,ex=P.x+Math.cos(a)*2.8,ez=P.z+Math.sin(a)*2.8;if(xPath(P.x,P.z,ex,ez)){
  XS.bw.ds={x0:P.x,z0:P.z,x1:ex,z1:ez,t:0,d:0.22};XS.bw.cd=5;
  xAdd("wisp",{x:P.x,y:0.3,z:P.z,size:1.0,life:0.6,add:0.1,tint:[0.95,0.9,0.8],ta:0.5,al:0.55,pl:0.2});
  if(typeof spr==="function")spr(KC.trace||KC.glow,P.x,0.6,P.z,0.5,1.4,0.25,{col:"170,230,255",kp:1});return true;}}
 return false;}
bowRelease=(o=>function(){const tg=PL.target;o();if(!tAlive(tg))return;XS.bw.n++;
 // her 6. atışta Legolas usulü hızlı çoklu atış: iki ok daha (biri başka hedefe)
 if(XS.bw.n%6===0){const others=ENEMIES.filter(e=>e!==tg&&e.state!=="dead"&&Math.hypot(e.x-P.x,e.z-P.z)<WATK.bow.range+1);
  setTimeout(()=>{if(tAlive(tg))fireArrow(tg,{mult:0.6});},70);setTimeout(()=>{const t2=others[0]||tg;if(tAlive(t2))fireArrow(t2,{mult:0.6});},140);}
 const st=P.nock||[P.x,1.05,P.z];xAdd("mag",{x:st[0],y:st[1],z:st[2],size:0.45,life:0.18,f0:XR.mag.chg[0]+12,f1:XR.mag.chg[1],add:0.8,pl:0.8});})(bowRelease);
// okun isabetinde mavi kıvılcım
fireArrow=(o=>function(tg,opt){o(tg,opt);const a=ARROWS[ARROWS.length-1];if(a)a._x=1;})(fireArrow);
// ---------------- AĞIR GÜRZ ----------------
function hmFx(tg,slam){if(!tAlive(tg)&&!slam)return;const x=tg?tg.x:P.x,z=tg?tg.z:P.z,n=XS.hm.n%2;
 xAdd("slg",{x:(P.x+x)/2,y:1.0,z:(P.z+z)/2,size:1.4,life:0.25,f0:XR.sl[n][0],f1:XR.sl[n][1],add:0.5,rot:n?3.6:0.6,pl:0.9});
 if(!slam){xAdd("hit",{x,y:0.6,z,size:0.9,life:0.25,f0:XR.hit.star[0],f1:XR.hit.star[0]+14,add:0.6,al:0.9,pl:0.8});return;}
 // yere vurma: toz dalgası, çatlak, taşlar, sersemletme
 xAdd("dust",{x,y:0.35,z,size:1.9,life:1.0,add:0.05,tint:[0.85,0.72,0.55],ta:0.75,al:0.8,f0:4,f1:40,fo:0.5,pl:0.2});
 xAdd("hit",{x,y:0.5,z,size:1.5,life:0.45,f0:XR.hit.star[0],f1:XR.hit.star[1],add:0.6,pl:0.6});
 if(typeof spr==="function"){spr(KC.ring,x,0.07,z,0.4,2.6,0.45,{m:"gr",col:"240,215,170",kp:1});spr(KC.ring,x,0.06,z,0.3,1.8,0.55,{m:"gr",col:"200,170,120",kp:1,dl:0.08});
  spr(KC.dirt,x,0.04,z,1.6,1.9,3,{m:"gr",col:"40,28,18",op:1,a:0.7,h:0.75,rot:Math.random()*6});
  if(KC.crack)spr(KC.crack,x,0.05,z,1.5,1.7,3,{m:"gr",col:"30,20,12",op:1,a:0.8,h:0.75,rot:Math.random()*6});}
 if(typeof fxChunks==="function")fxChunks(x,0.3,z,10,["#8d7a62","#6b5a45","#b89a6a"],4.2,1.2);
 const st=ARN&&ARN.on?0.5:1;inCircle(x,z,2.4,e=>{const[d,c]=roll(0.6);damageEnemy(e,d,c,{nokb:true});stun(e,st);XS.stunFx.set(e,st);});}
// ---------------- vuruş anı ----------------
weapStrike=(o=>function(i){const tg=PL.target,eq=EQ;
 if(eq==="sword"){XS.sw.n++;
  // kalabalıkta dönerek saldırı
  let near=0;for(const e of ENEMIES)if(e.state!=="dead"&&Math.hypot(e.x-P.x,e.z-P.z)<2.6)near++;
  if(near>=3&&XS.sw.spinCd<=0&&XS.sw.spinT<0){swSpin();return;}
  const r=o(i);swFx(tg,XS.sw.n%4===0);if(XS.sw.n%4===0)swWave();return r;}
 if(eq==="hammer"){XS.hm.n++;const sh=SHAKE;const r=o(i);SHAKE=sh;hmFx(tg,XS.hm.n%4===0);return r;}
 const r=o(i);if(eq==="dagger")dgFx(tg);return r;})(weapStrike);
// ---------------- her kare ----------------
updFX=(o=>function(dt){o(dt);SHAKE=0;
 XS.sw.spinCd=Math.max(0,XS.sw.spinCd-dt);XS.dg.cd=Math.max(0,XS.dg.cd-dt);XS.bw.cd=Math.max(0,XS.bw.cd-dt);
 // kılıç dönüşü
 if(XS.sw.spinT>=0){XS.sw.spinT+=dt;const q=Math.min(1,XS.sw.spinT/0.45);P.yaw=P.tYaw=XS.sw.yaw0+q*6.283;
  if(!XS.sw.spinHit&&q>0.4){XS.sw.spinHit=1;inCircle(P.x,P.z,2.8,e=>{const[d,c]=roll(1.5);damageEnemy(e,d,c,{nokb:true});
   xAdd("hit",{x:e.x,y:0.9,z:e.z,size:0.7,life:0.22,f0:XR.hit.imp[0],f1:XR.hit.imp[1],add:0.8,tint:[0.6,0.85,1],ta:0.6,pl:1});});}
  if(q>=1){XS.sw.spinT=-1;P.yaw=P.tYaw=XS.sw.yaw0;}}
 // kılıç enerji dalgası
 for(let i=XS.waves.length-1;i>=0;i--){const w=XS.waves[i];w.t+=dt;w.x+=w.dx*13*dt;w.z+=w.dz*13*dt;
  for(const e of ENEMIES){if(e.state==="dead"||w.hit.has(e))continue;if(Math.hypot(e.x-w.x,e.z-w.z)<1.0+ETYPE[e.t].r){w.hit.add(e);const[d,c]=roll(1.2);damageEnemy(e,d,c,{nokb:true});}}
  if(w.t>0.5||!xFree(w.x,w.z)){w.gone=1;XS.waves.splice(i,1);}}
 // hançer atlayışı
 const lp=XS.dg.lp;
 if(lp){lp.t+=dt;const q=Math.min(1,lp.t/lp.d),e=q*q*(3-2*q);P.x=lp.x0+(lp.x1-lp.x0)*e;P.z=lp.z0+(lp.z1-lp.z0)*e;lp.h=Math.sin(q*Math.PI)*1.15;cam.x+=(P.x-cam.x)*0.5;cam.z+=(P.z-cam.z)*0.5;
  if(Math.random()<0.8)xAdd("kal",{x:P.x,y:0.6+lp.h,z:P.z,size:0.7,life:0.35,f0:XR.kal.smk[0],f1:XR.kal.smk[1],tint:[0.4,0.2,0.55],ta:0.6,al:0.7,pl:0.3});
  if(q>=1){XS.dg.lp=null;dgLand(lp);}}
 else if(EQ==="dagger"&&XS.dg.cd<=0&&xIn()&&HASW()){const tg=dgTarget();if(tg)dgLeap(tg);}
 // okçu dash
 const ds=XS.bw.ds;
 if(ds){ds.t+=dt;const q=Math.min(1,ds.t/ds.d),e=1-(1-q)*(1-q);P.x=ds.x0+(ds.x1-ds.x0)*e;P.z=ds.z0+(ds.z1-ds.z0)*e;
  if(q>=1){XS.bw.ds=null;PL.atkCd=0;xAdd("wisp",{x:P.x,y:0.25,z:P.z,size:0.8,life:0.5,add:0.1,tint:[0.95,0.9,0.8],ta:0.5,al:0.45,pl:0.2});}}
 else if(EQ==="bow"&&XS.bw.cd<=0&&xIn()&&HASW())bwDash();
 // gürz: sersemleyen düşmanın başında dönen yıldızlar
 for(const[e,t]of XS.stunFx){const nt=t-dt;if(nt<=0||e.state==="dead"){XS.stunFx.delete(e);continue;}XS.stunFx.set(e,nt);
  if(!e._dz||e._dz<performance.now()){e._dz=performance.now()+500;xAdd("ring",{x:e.x,y:ETYPE[e.t].hpY+0.05,z:e.z,size:0.55,life:0.5,loop:24,f0:XR.ring.diz[0],f1:XR.ring.diz[1],add:0.3,pl:0.6});}}
 // ok isabet kıvılcımı
 for(const a of ARROWS){if(a._x&&!a._h&&a.tg&&Math.hypot(a.x-a.tg.x,a.z-a.tg.z)<0.7){a._h=1;xAdd("hit",{x:a.tg.x,y:0.9,z:a.tg.z,size:0.55,life:0.2,f0:XR.hit.imp[0],f1:XR.hit.imp[1],add:0.8,tint:[0.7,0.9,1],ta:0.5,pl:1});}}
})(updFX);
// silah değişince yarım kalan hareketler iptal
equip=(o=>function(t){XS.dg.lp=null;XS.bw.ds=null;XS.sw.spinT=-1;XS.waves.length=0;return o.apply(this,arguments);})(equip);
// ---------------- ASA: ateş topu atılırken asanın ucunda büyü parıltısı ----------------
staffStrike=(o=>function(){o();const f=AFB.list[AFB.list.length-1];if(!f||f.met)return;const c=AFBC[Math.max(0,Math.min(6,f.tier|0))].split(",").map(v=>+v/255);
 xAdd("mag",{x:f.x,y:f.y,z:f.z,size:0.55,life:0.22,f0:XR.mag.chg[0]+10,f1:XR.mag.chg[1],add:0.85,tint:c,ta:0.7,pl:0.8});})(staffStrike);
