// ================= v13: Işınlanma kapıları — her haritanın merkezinde; harita tamamen bitince açılır =================
// Kapıya basınca açık haritalar listelenir. Bitmemiş haritaya ışınlanma yok; yalnız şu an ilerlediğin haritaya, giriş kapısının yanına dönebilirsin.
const PTL={spot:{},near:-1,arm:true,lastFx:0},PK=0.7;// PK: kapının boyu (1 = ilk sürüm)window.PTL=PTL;
let ptOpen=r=>!!(PROG&&PROG.open&&PROG.open[r]);
const ptFront=()=>{for(let r=0;r<ACTIVE_REGIONS;r++)if(!ptOpen(r))return r;return -1;};// şu an ilerlenen (bitmemiş) harita
function ptSpot(r){if(PTL.spot[r]!==undefined)return PTL.spot[r];if(!MAP)return null;const g=MAP.regions.find(q=>q.r===r)||MAP.regions[r];if(!g){PTL.spot[r]=null;return null;}
 let sx=g.ox+N/2,sz=g.oz+N/2;if(r===0&&SHR){sx=SHR.x+4.5;sz=SHR.z+1.5;}
 const ok=(x,z)=>{for(let dz=-2;dz<=2;dz++)for(let dx=-2;dx<=2;dx++)if(blocked(x+dx,z+dz))return false;return true;};
 for(let R=0;R<26;R++)for(let k=0;k<Math.max(1,R*8);k++){const a=k/Math.max(1,R*8)*6.283,x=Math.floor(sx+Math.cos(a)*R),z=Math.floor(sz+Math.sin(a)*R);if(x>g.ox+3&&z>g.oz+3&&x<g.ox+N-3&&z<g.oz+N-3&&ok(x,z)){PTL.spot[r]={x:x+0.5,z:z+0.5};return PTL.spot[r];}}
 PTL.spot[r]=null;return null;}
// ---- model: taş platform, taş kemer, tepede kristal ----
const PTM=(()=>{const st=hex("#6b5a86"),sd=hex("#45375c"),dk=hex("#2c2240"),gd=hex("#e5b843"),cr=hex("#7ff0e6");
 const base=new MB();base.smooth=true;base.cyl(0,0,0,1.35,1.3,0.16,28,sd,true,0,st);base.cyl(0,0.16,0,1.12,1.08,0.06,28,gd,true,0,dk);base.smooth=false;
 for(let k=0;k<8;k++){const a=k/8*6.283;base.box(Math.cos(a)*1.2-0.07,0.05,Math.sin(a)*1.2-0.07,Math.cos(a)*1.2+0.07,0.24,Math.sin(a)*1.2+0.07,gd,gd,gd,0.2);}
 const arch=new MB();arch.smooth=false;const R=1.2,cy=1.5,z0=-0.95;
 for(let k=0;k<13;k++){const a=-Math.PI*0.5+(k+0.5)/13*Math.PI*2;if(Math.sin(a)<-0.82)continue;arch.xf(M4.chain(M4.T(Math.cos(a)*R,cy+Math.sin(a)*R,z0),M4.Rz(a)));arch.bbox(-0.17,-0.26,-0.22,0.17,0.26,0.22,0.05,st,st,sd);}
 arch.xf(null);for(const sx of[-1,1])arch.bbox(sx*1.05-0.3,0,z0-0.3,sx*1.05+0.3,0.55,z0+0.3,0.06,st,sd,dk);
 arch.smooth=true;arch.sph(0,cy+R+0.28,z0,0.16,0.26,0.16,cr,4,6,1);
 const lit=new MB();lit.smooth=true;lit.sph(0,cy+R+0.28,z0,0.16,0.26,0.16,hex("#4a4458"),4,6,0);
 const disc=new MB();disc.smooth=true;disc.xf(M4.chain(M4.T(0,cy,z0),M4.Rx(Math.PI/2)));disc.cyl(0,-0.03,0,R-0.1,R-0.1,0.06,32,hex("#5fc9e8"),true,1,hex("#8a6cf0"));disc.cyl(0,-0.035,0,R*0.55,R*0.55,0.07,24,hex("#c9f6ff"),true,1,hex("#e6dbff"));
 return{base:upload(base),arch:upload(arch),dead:upload(lit),disc:upload(disc)};})();
const PTMR={};// haritaya özel kapı modelleri
gateParts=(o=>function(){const r=o();if(!MAP||ARN.on||ZG.on)return r;const W1=[1,1,1],DK=[0.55,0.55,0.62];
 for(let q=0;q<ACTIVE_REGIONS;q++){const s=ptSpot(q);if(!s||Math.hypot(P.x-s.x,P.z-s.z)>40)continue;const PTM_=PTMR[q]||PTM,on=ptOpen(q),M=M4.chain(M4.T(s.x,groundY(s.x,s.z),s.z),M4.S(PK,PK,PK));
  r.push([PTM_.base,M,on?W1:DK]);r.push([PTM_.arch,M,on?W1:DK]);if(!on)r.push([PTM_.dead,M,W1]);else{const k=0.85+0.15*Math.sin(performance.now()/300);r.push([PTM_.disc,M,[k,k,k]]);}
  if(!on)for(const sx of[-1,1])r.push([CHAIN,M4.chain(M,M4.T(sx*0.5,0,-0.95),M4.Ry(Math.PI/2)),DK]);}
 return r;})(gateParts);
// ---- efekt: kemerin içinde dönen girdap, zeminde parlayan halka ----
function ptFx(dt){if(!MAP||ARN.on||ZG.on)return;const now=performance.now();if(now-PTL.lastFx<110)return;PTL.lastFx=now;
 for(let q=0;q<ACTIVE_REGIONS;q++){const s=ptSpot(q);if(!s||!ptOpen(q)||Math.hypot(P.x-s.x,P.z-s.z)>22)continue;const gy=groundY(s.x,s.z),y=gy+1.5*PK,z=s.z-0.95*PK,t=now/1000,C=(PTMR[q]&&PTMR[q].col)||["120,230,255","190,130,255"];
  spr(KC.twirl,s.x,y,z+0.07,0.9*PK,1.15*PK,0.6,{col:Math.random()<0.5?C[0]:C[1],rot:t*3,vr:-4,a:0.9,kp:1});
  spr(KC.core,s.x,y,z+0.08,0.35*PK,0.7*PK,0.35,{col:"230,250,255",a:0.7,kp:1});
  if(Math.random()<0.5){const a=Math.random()*6.283;spr(KC.tw,s.x+Math.cos(a)*1.1*PK,y+Math.sin(a)*1.1*PK,z,0.15,0.05,0.6,{col:"160,240,255",vy:0.4,kp:1});}
  if(Math.random()<0.35)spr(KC.rune,s.x,gy+0.27*PK,s.z,2.3*PK,2.3*PK,1.1,{m:"gr",col:PTMR[q]?C[0]:"130,200,255",vr:0.3,a:0.32,h:0.5});}}
updCombat=(o=>function(dt){o(dt);ptFx(dt);ptStep();})(updCombat);
// ---- kapıya basınca ----
function ptStep(){if(!MAP||ARN.on||ZG.on||PL.dead>0||window.__freeze)return;let at=-1;
 for(let q=0;q<ACTIVE_REGIONS;q++){const s=ptSpot(q);if(s&&Math.hypot(P.x-s.x,P.z-s.z)<0.95*PK){at=q;break;}}
 if(at<0){PTL.arm=true;return;}if(!PTL.arm)return;PTL.arm=false;
 if(!ptOpen(at)){banner(L2("Işınlanma kapısı kapalı","The portal is sealed"),L2("Bu harita tamamen bitince açılır","Opens once this map is fully completed"));vib(20);return;}
 ptMenu(at);}
function ptMenu(at){joy.on=false;joy.ix=joy.iy=0;const fr=ptFront(),rows=[];
 for(let r=0;r<ACTIVE_REGIONS;r++){const nm=THEMES[r].name,here=r===at,ok=ptOpen(r)||r===fr;
  rows.push(`<div class="prow ${here?"phere":ok?"":"plk"}" ${ok&&!here?`data-pt="${r}"`:""}><i class="ptn">${r+1}</i><div><b>${nm}</b><small>${here?L2("Buradasın","You are here"):ptOpen(r)?L2("Kapıya ışınlan","To the portal"):r===fr?L2("Şu anki haritan · giriş kapısına","Your current map · to its entrance"):L2("Henüz bitmedi","Not completed yet")}</small></div>${here?"":ok?`<span class="big12 g">${L2("GİT","GO")}</span>`:`<span class="ptl">🔒</span>`}</div>`);}
 yOpen(`<h3 style="margin:4px 0 2px;text-align:center">${L2("Işınlanma Kapısı","Portal")}</h3><p class="nt" style="text-align:center;margin-top:0">${L2("Nereye gitmek istersin?","Where do you want to go?")}</p><div class="ptl0">${rows.join("")}</div>`);
 ySheet.querySelectorAll("[data-pt]").forEach(el=>el.onclick=()=>{const r=+el.dataset.pt;yClose();ptGo(r);});}
function ptDest(r){if(ptOpen(r)){const s=ptSpot(r);if(s)return{x:s.x,z:s.z+1.6};}
 const p=MAP.passes.find(q=>q.a===r-1);if(!p)return SHR?{x:SHR.x,z:SHR.z+1.9}:null;const d={E:[1,0],W:[-1,0],S:[0,1],N:[0,-1]}[p.dir];
 for(let k=3;k<9;k++){const x=p.x+d[0]*k,z=p.z+d[1]*k;if(free(x,z))return{x,z};}return{x:p.x+d[0]*3,z:p.z+d[1]*3};}
function ptGo(r){const t=ptDest(r);if(!t)return;navOff();fadeEl.innerHTML="";fadeEl.style.opacity=1;window.__freeze=true;vib([30,30,60]);
 riseK("140,220,255","230,250,255",0.9);
 setTimeout(()=>{P.x=t.x;P.z=t.z;P.vx=P.vz=0;P.spd=0;P.yaw=P.tYaw=0;cam.x=P.x;cam.z=P.z;PL.target=null;AUTO.ax=P.x;AUTO.az=P.z;FLOW=null;ENVS=null;updRegion(0.6);streamChunks(60);PTL.arm=false;save();window.__freeze=false;fadeEl.style.opacity=0;
  FX.push({k:"pillar",x:P.x,y:0,z:P.z,t:0,life:0.8,r:0.9,col:"140,220,255"});banner(THEMES[r].name,L2("Işınlandın","You teleported"));},420);}
// harita bitince kapı açılır
checkProgress=(o=>function(){const b=PROG.open.slice();o();for(let r=0;r<ACTIVE_REGIONS;r++)if(PROG.open[r]&&!b[r]){const s=ptSpot(r);setTimeout(()=>{banner(L2("Işınlanma kapısı açıldı!","Portal unlocked!"),L2(THEMES[r].name+" merkezindeki kapıdan haritalar arasında ışınlanabilirsin",`Use the portal in the heart of ${THEMES[r].name} to travel between maps`));if(s){FX.push({k:"pillar",x:s.x,y:0,z:s.z,t:0,life:1.2,r:1.3,col:"140,220,255"});}},3400);}})(checkProgress);
{const css=document.createElement("style");css.textContent=`
 .ptl0{display:flex;flex-direction:column;gap:7px;margin-top:8px}.prow{display:flex;align-items:center;gap:11px;padding:9px 10px;border-radius:14px;background:rgba(27,16,41,.92);border:1.5px solid rgba(127,240,230,.25);cursor:pointer}.prow>div{flex:1;min-width:0}.prow b{display:block;font:900 15px var(--fT);color:#ffe9b8}.prow small{font:700 11.5px var(--fN);opacity:.85}.prow .big12{flex:none;padding:9px 15px;font-size:13px}
 .prow.phere{border-color:#7ff0e6;box-shadow:0 0 12px rgba(127,240,230,.35);cursor:default}.prow.plk{opacity:.5;cursor:default}.ptn{width:30px;height:30px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;font:900 14px var(--fN);font-style:normal;background:radial-gradient(circle at 35% 30%,#bff8ff,#3aa7c0 60%,#1d4a66);color:#0d2030}.ptl{font-size:18px}`;document.head.appendChild(css);}
