
// ================= v12: Uruşa 3 bölüm, seviyeler, 15 yeni görev, mekânlar =================
const L2=(t,e)=>window.LANG==="en"?e:t;
// ---- yaratık seviyesi ve tek satırlık etiket ----
const RLV=[4,12,26,41,56,70,85,100,110];
function mobLv(e){if(e.lv)return e.lv;const r=Math.min(8,e.r|0);return e.boss?(LVREQ[r]||110):RLV[r]+(e.elite?5:e.tg?6:0);}
function lvCol(v){const d=v-LV.l;return d>=3?"#ff6a55":d<=-2?"#7dff7a":"#ffffff";}
function drawMobTag(x,y,e){const g=fmtN(goldEst(e)),lv=mobLv(e),a=__T("Sv ")+lv,big=e.elite?1.18:1,fs=Math.round(11*big);
 oc.font="800 "+fs+"px system-ui";const wa=oc.measureText(a).width,wg=oc.measureText(g).width,ic=12*big,w=wa+wg+ic+20*big,h=15*big,x0=x-w/2,y0=y-(h-15)/2;
 oc.fillStyle="rgba(0,0,0,.6)";oc.beginPath();oc.roundRect?oc.roundRect(x0,y0-h/2,w,h,h/2):oc.rect(x0,y0-h/2,w,h);oc.fill();
 oc.textAlign="left";oc.textBaseline="middle";oc.fillStyle=lvCol(lv);oc.fillText(a,x0+6*big,y0+0.5);
 const gx=x0+6*big+wa+5*big;if(GTAG.complete)oc.drawImage(GTAG,gx,y0-ic/2,ic,ic);oc.fillStyle="#ffd35a";oc.fillText(g,gx+ic+3,y0+0.5);oc.textAlign="center";}
updBossBar=(function(o){return function(){o();let b=null;for(const e of ENEMIES)if((e.boss||e.tg)&&e.state!=="dead"&&Math.hypot(e.x-P.x,e.z-P.z)<16)b=e;
 if(b&&!invOpen){const el=bossEl.querySelector("b");el.textContent=__T("Sv ")+mobLv(b)+" · "+el.textContent;}};})(updBossBar);

// ---- bölümler: 0 Giriş, 1 Orta (doğu), 2 Derin (kuzey ve nehrin öte yakası) ----
const SEC_STEP=[0,4,9];// bölüm kaçıncı görevden sonra açılır
const SEC_N=[L2("Uruşa Girişi","Urusha Outskirts"),L2("Sırtlan Yuvası","Hyena Den"),L2("Eski Mezarlık ve Tapınak","Old Graveyard and Temple")];
let SWX=38,SWZ=23,RVX=14,WX0=12;const SEC0={x:27.5,z:26.5};
function secAt(x,z){if(x<0||z<0||x>=N||z>=N)return -1;if(x>=SWX)return 1;if(z<SWZ)return 2;
 // nehrin batı yakası Derin bölüme bağlı (tek köprü orada)
 const zi=Math.floor(z);let rv=-1;if(MAP)for(let i=2;i<RVX;i++){const t=MAP.g[zi*MAP.W+i];if(t===GW||t===GB){rv=i;break;}}return rv>=0&&x<rv?2:0;}
function secOpenN(){if(PROG.open[0]||PROG.guard[0])return 3;const i=CHN.i[0];return i>=SEC_STEP[2]?3:i>=SEC_STEP[1]?2:1;}
let SECO=1;window.SECFOG=true;
// geçitler: [x0,z0,x1,z1], hangi bölümle açılır
const SGATE=[{s:1,a:0,b:1,t:[38,30,38,31]},{s:1,a:0,b:1,t:[38,35,38,36]},{s:1,a:0,b:1,t:[38,48,38,49]},
 {s:2,a:0,b:2,t:[26,23,27,23]},{s:2,a:0,b:2,t:[13,23,14,23]},{s:2,a:1,b:2,t:[38,5,38,6]},{s:2,a:1,b:2,t:[38,15,38,16]}].map(g=>Object.assign(g,{x:(g.t[0]+g.t[2]+1)/2,z:(g.t[1]+g.t[3]+1)/2,k:0}));
// ---- mekânlar ----
const PL12={nest:{x:21.5,z:39.5},cart:{x:35,z:43.5},camp:{x:44.5,z:34},well:{x:42.5,z:12.5},grave:{x:17.5,z:11.5},seal:{x:22,z:19},trez:{x:3.5,z:38.5}};
const GOODS=[[31.5,37.5],[34.5,48.5],[24.5,45.5],[29.5,50],[36,35.5]];
const DECO=[];
// küçük yardımcılar: bölge 0 haritası dünya köşesinde (0,0) başlar
function v12Map(){const W=MAP.W,I=(x,z)=>z*W+x,R=rng(1212);
 const kill=(x,z)=>{// bu kareyi kaplayan nesneyi bütünüyle kaldır
  for(let b=0;b<4;b++)for(let a=0;a<4;a++){const X=x-a,Z=z-b;if(X<0||Z<0)continue;const o=MAP.obj[I(X,Z)];if(!o||o.t!=="m")continue;const f=o.f||1;if(a<f&&b<f){for(let q=0;q<f;q++)for(let p=0;p<f;p++)MAP.obj[I(X+p,Z+q)]=null;return;}}
  const o=MAP.obj[I(x,z)];if(o&&o.t==="occ")MAP.obj[I(x,z)]=null;};
 const clear=(cx,cz,r)=>{for(let z=Math.floor(cz-r);z<=cz+r;z++)for(let x=Math.floor(cx-r);x<=cx+r;x++)if(Math.hypot(x+0.5-cx,z+0.5-cz)<=r&&x>1&&z>1&&x<N-2&&z<N-2)kill(x,z);};
 const path=(...p)=>{for(let k=0;k+1<p.length;k++){const[a,b]=p[k],[c,d]=p[k+1],n=Math.ceil(Math.hypot(c-a,d-b)*2);for(let i=0;i<=n;i++){const t=i/n,w=Math.sin(t*9+k)*0.6,x=Math.floor(a+(c-a)*t+(Math.abs(d-b)>Math.abs(c-a)?w:0)),z=Math.floor(b+(d-b)*t+(Math.abs(d-b)>Math.abs(c-a)?0:w));
   for(const[dx,dz]of[[0,0],[1,0],[0,1]]){const q=I(x+dx,z+dz);if(MAP.g[q]===G0&&!MAP.lm[q])MAP.g[q]=GP;}}}};
 const put=(x,z,k,o={})=>{const q=I(Math.floor(x),Math.floor(z));if(MAP.obj[q]||MAP.lm[q])return false;MAP.obj[q]=Object.assign({t:"x12",k,x,z,s:R()},o);return true;};
 const occ=(x,z)=>{const q=I(Math.floor(x),Math.floor(z));if(!MAP.obj[q])MAP.obj[q]={t:"occ"};};
 const deco=(x,z,k,o={})=>DECO.push(Object.assign({x,z,k,s:R()},o));
 DECO.length=0;
 const Q=PL12;
 clear(Q.nest.x,Q.nest.z,3.2);clear(Q.cart.x,Q.cart.z,2.6);clear(Q.camp.x,Q.camp.z,5);clear(Q.well.x,Q.well.z,3.9);clear(Q.grave.x,Q.grave.z,3.6);clear(Q.seal.x,Q.seal.z,3.4);
 for(const[x,z]of GOODS)clear(x,z,1.3);
 for(const g of SGATE)clear(g.x,g.z,2.2);
 // duvarlar: yıkık kerpiç sur
 const gate=(x,z)=>SGATE.find(g=>x>=g.t[0]&&x<=g.t[2]&&z>=g.t[1]&&z<=g.t[3]);
 const wall=(x,z,h)=>{const q=I(x,z);if(MAP.g[q]===GW||MAP.g[q]===GR||MAP.g[q]===GB)return;const g=gate(x,z);if(g){MAP.g[q]=GP;kill(x,z);if(SECO<=g.s)MAP.obj[q]={t:"altar",gate:1};return;}
  const o=MAP.obj[q];if(o&&(o.t==="occ"||(o.t==="m"&&(o.f||1)>1)))return;kill(x,z);MAP.obj[q]={t:"x12",k:"wall",x,z,s:R(),hz:h,nx:!!gate(x+(h?1:0),z+(h?0:1))||!!gate(x-(h?1:0),z-(h?0:1))};MAP.g[q]=G0;};
 for(let x=2;x<=SWX;x++)if(secAt(x,SWZ+0.5)!==2||x>=12)wall(x,SWZ,true);
 for(let z=2;z<N-2;z++)if(z!==SWZ)wall(SWX,z,false);
 // patikalar
 path([27,36],[22,38],[21,41]);path([29,36],[34,40],[34,44]);path([34,44],[33,49]);path([39,31],[44,33]);path([39,36],[43,36]);path([41,30],[41,20],[42,15]);path([49,33],[47,36]);
 path([27,21],[22,20],[18,14]);path([39,16],[41,14]);path([12,21],[14,14]);path([38,6],[42,9]);
 // --- akrep yuvası: kabuklu kaya halkası, ortada kovuk, kemikler
 {const{x,z}=Q.nest;put(x,z,"burrow");for(let k=0;k<6;k++){const a=k/6*6.283+0.5;if(k===1||k===4)continue;put(x+Math.cos(a)*2.3,z+Math.sin(a)*2.3,"rock",{h:0.7+R()*0.6});}
  for(let k=0;k<10;k++){const a=R()*6.283,r=1+R()*3;deco(x+Math.cos(a)*r,z+Math.sin(a)*r,k%3?"bone":"skull");}}
 // --- yıkık kervan
 {const{x,z}=Q.cart;put(x,z,"cart");occ(x-1,z);occ(x+1,z);put(x+1.2,z+1.9,"crate",{h:0.5});put(x-2,z-1.2,"crate",{h:0.42});deco(x-1.6,z+1.6,"wheel");deco(x+0.2,z+2.2,"cloth");for(let k=0;k<9;k++){const a=R()*6.283,r=1.6+R()*1.8;deco(x+Math.cos(a)*r,z+Math.sin(a)*r,k%2?"plank":"shard");}}
 // --- haydut kampı: çadırlar, ateş, kazıklı çit
 {const{x,z}=Q.camp;put(x,z,"fire");for(const[dx,dz,c]of[[-3,-2.4,0],[0.4,-3.6,1],[3.2,-2,2]]){put(x+dx,z+dz,"tent",{c});occ(x+dx-1,z+dz);occ(x+dx+1,z+dz);occ(x+dx,z+dz-1);}
  for(let k=0;k<9;k++){const a=Math.PI*(1.08+k*0.105);put(x+Math.cos(a)*5.6,z+Math.sin(a)*5.1,"stake");}
  put(x+3.6,z+1.4,"crate",{h:0.5});put(x-3.8,z+1.2,"rack");deco(x-1.2,z+0.9,"log");deco(x+1.3,z+0.8,"log");deco(x+2.4,z+2.4,"shard");for(let k=0;k<6;k++)deco(x-4+R()*8,z-1+R()*4,k%2?"bone":"shard");}
 // --- kuru kuyu
 {const{x,z}=Q.well;put(x,z,"well");for(let k=0;k<8;k++){const a=R()*6.283,r=1.4+R()*2.2;deco(x+Math.cos(a)*r,z+Math.sin(a)*r,k%3?"shard":"bone");}}
 // --- eski mezarlık
 {const{x,z}=Q.grave;let n=0;for(let b=0;b<3;b++)for(let a=0;a<4;a++){const gx=x-3+a*2,gz=z-2.2+b*2.2;if(b===1&&(a===1||a===2))continue;put(gx,gz,n%4===3?"obel":"tomb",{n:n++});deco(gx,gz+0.75,"mound");}
  put(x,z,"dead");for(let k=0;k<8;k++)deco(x-3.6+R()*7.2,z-2.8+R()*5.6,k%2?"bone":"skull");}
 // --- gizli köşe: nehrin öte yakası
 for(let k=0;k<5;k++)deco(2.6+R()*2.2,27+k*4.5,k%2?"shard":"bone");
 // --- dağınık zemin süsleri: yoldan ve mekânlardan uzak boş kareler
 const kinds=["pots","bone","bush","stones","bush","pots","skull","column","stones"];
 for(let t=0,n=0;t<2600&&n<150;t++){const x=3+R()*(N-6),z=3+R()*(N-6),q=I(Math.floor(x),Math.floor(z));if(MAP.g[q]!==G0||MAP.obj[q]||MAP.lm[q])continue;if(DECO.some(d=>Math.hypot(d.x-x,d.z-z)<2.1))continue;n++;deco(x,z,kinds[Math.floor(R()*kinds.length)]);}}
genWorld=(function(o){return function(){const m=o(),old=MAP;MAP=m;SECO=secOpenN();try{v12Map();}catch(e){console.warn(e);}MAP=old;return m;};})(genWorld);

// ---- yeni nesnelerin şekilleri (az köşeli, düz renk) ----
const K12={rock:hex("#b98552"),mud:["#dcae78","#bb8552","#9c6b41"].map(hex),stone:["#b9a88c","#97866c","#7c6c55"].map(hex),wood:hex("#8a5a30"),woodD:hex("#633d1f"),woodL:hex("#ab7742"),rope:hex("#d9b779"),bone:hex("#efe3c8"),boneD:hex("#cdbd9c"),red:hex("#c6432c"),redD:hex("#93301f"),teal:hex("#22a79b"),tealD:hex("#167a72"),sand:hex("#e6c88f"),sandD:hex("#c39a5f"),dark:hex("#2a1a10"),pot:hex("#c8683a"),potD:hex("#9a4a26"),leaf:hex("#8d9a4e"),leafD:hex("#6c7a38"),gold:hex("#e8b23a"),fire:hex("#ff8a2a"),fire2:hex("#ffd36a")};
function bone12(mb,x,z,yaw,l){mb.xf(M4.chain(M4.T(x,0.05,z),M4.Ry(yaw),M4.Rz(Math.PI/2)));mb.smooth=true;mb.cyl(0,-l/2,0,0.035,0.035,l,6,K12.bone);for(const s of[-1,1])for(const d of[-1,1])mb.sph(d*0.03,s*l/2,0,0.045,0.045,0.045,K12.bone,4,6);mb.smooth=false;mb.xf(null);}
function pot12(mb,x,z,s,br){mb.xf(br?M4.chain(M4.T(x,0.1*s,z),M4.Ry(x*7),M4.Rz(1.35)):M4.T(x,0,z));mb.smooth=true;mb.cyl(0,0,0,0.1*s,0.19*s,0.2*s,9,K12.pot,false);mb.cyl(0,0.2*s,0,0.19*s,0.09*s,0.16*s,9,K12.pot,false);mb.cyl(0,0.36*s,0,0.09*s,0.12*s,0.06*s,9,K12.potD,true,0,K12.dark);mb.smooth=false;mb.xf(null);}
function rock12(mb,x,z,r,h,sd){rockMesh(mb,x,0,z,r,h,r*0.9,mulc(K12.rock,0.92+(sd%7)*0.02),sd,null,6,9,false);}
const B12={
 wall(mb,o,i,j){const R=rng(i*91+j*57),c=K12.mud,h=o.nx?2.3:0.95+R()*1.15,a=0.16;// geçit yanındaki direkler yüksek
  const x0=o.hz&&!o.nx?i-0.01:i+(o.nx?0.02:a),x1=o.hz&&!o.nx?i+1.01:i+1-(o.nx?0.02:a),z0=o.hz||o.nx?j+(o.nx?0.02:a):j-0.01,z1=o.hz||o.nx?j+1-(o.nx?0.02:a):j+1.01;
  mb.bbox(x0,-0.05,z0,x1,h,z1,0.05,c[0],c[1],c[2],2,0.03);
  if(o.nx){mb.bbox(x0-0.06,h,z0-0.06,x1+0.06,h+0.16,z1+0.06,0.04,K12.teal,K12.tealD,K12.tealD);mb.bbox(x0+0.2,h+0.16,z0+0.2,x1-0.2,h+0.4,z1-0.2,0.04,c[0],c[1],c[2],2);}
  else{const u=R();if(o.hz)mb.bbox(i+u*0.5,h,z0+0.03,i+u*0.5+0.45,h+0.25+R()*0.35,z1-0.03,0.04,c[0],c[1],c[2],2);else mb.bbox(x0+0.03,h,j+u*0.5,x1-0.03,h+0.25+R()*0.35,j+u*0.5+0.45,0.04,c[0],c[1],c[2],2);
   if(R()<0.5)rock12(mb,i+0.2+R()*0.6,j+(o.hz?0.95:R()),0.2+R()*0.12,0.2+R()*0.12,i*3+j);}},
 rock(mb,o){rock12(mb,o.x,o.z,0.62,o.h,Math.floor(o.s*99));rock12(mb,o.x+0.45,o.z+0.3,0.3,0.35,7);},
 burrow(mb,o){const{x,z}=o;mb.smooth=true;mb.sph(x,-0.12,z-0.1,1.3,0.6,1.1,mulc(K12.sandD,0.92),8,14,0,true);mb.smooth=false;mb.xf(M4.chain(M4.T(x,0.2,z+0.72),M4.Rx(0.75)));mb.cyl(0,0,0,0.5,0.5,0.06,14,K12.dark,true,0,K12.dark);mb.xf(null);
  for(let k=0;k<7;k++){const a=k/7*Math.PI*1.1-0.15;rock12(mb,x+Math.cos(a)*0.72,z+0.72+Math.sin(a)*0.3-0.1,0.19,0.24,k*5+2);}},
 cart(mb,o){const{x,z}=o;const M=M4.chain(M4.T(x,0.42,z),M4.Ry(0.25),M4.Rz(-0.2));mb.xf(M);mb.bbox(-1.15,0,-0.55,1.15,0.12,0.55,0.03,K12.woodL,K12.wood,K12.woodD);
  for(const s of[-1,1]){mb.box(-1.15,0.12,s*0.52-0.04,1.15,0.4,s*0.52+0.04,K12.woodL,K12.wood);}mb.box(-1.15,0.12,-0.5,-1.07,0.45,0.5,K12.woodL,K12.wood);
  for(const u of[-0.8,0,0.75]){for(let k=0;k<7;k++){const a=Math.PI*k/7,b=Math.PI*(k+1)/7,r=0.56;if(u>0.5&&k>3)break;mb.box(u-0.03,0.3+Math.sin(a)*r*1.15,Math.min(Math.cos(a),Math.cos(b))*r,u+0.03,0.36+Math.sin(b)*r*1.15,Math.max(Math.cos(a),Math.cos(b))*r,K12.woodL,K12.wood);}}
  for(let k=1;k<6;k++){const a=Math.PI*k/7,b=Math.PI*(k+1)/7,r=0.6;mb.quad([-0.85,0.34+Math.sin(a)*r*1.15,Math.cos(a)*r],[0.05,0.34+Math.sin(a)*r*1.15,Math.cos(a)*r],[0.05,0.34+Math.sin(b)*r*1.15,Math.cos(b)*r],[-0.85,0.34+Math.sin(b)*r*1.15,Math.cos(b)*r],k%2?K12.red:K12.sand,[0,0,0]);}
  mb.xf(M4.chain(M,M4.T(1.15,0.05,0)));mb.box(0,0,-0.35,1.2,0.07,-0.28,K12.woodL,K12.wood);mb.xf(null);
  const wh=(wx,wz,ty)=>{mb.xf(M4.chain(M4.T(wx,0.42,wz),M4.Ry(0.25+ty),M4.Rx(Math.PI/2)));for(let k=0;k<12;k++){const a=k/12*6.283,b=(k+1)/12*6.283,r=0.4;mb.quad([Math.cos(a)*r,-0.05,Math.sin(a)*r],[Math.cos(b)*r,-0.05,Math.sin(b)*r],[Math.cos(b)*r,0.05,Math.sin(b)*r],[Math.cos(a)*r,0.05,Math.sin(a)*r],K12.woodD,[0,0,0]);mb.quad([Math.cos(a)*r,0.05,Math.sin(a)*r],[Math.cos(b)*r,0.05,Math.sin(b)*r],[Math.cos(b)*0.31,0.05,Math.sin(b)*0.31],[Math.cos(a)*0.31,0.05,Math.sin(a)*0.31],K12.wood,[0,-1,0]);}
   for(let k=0;k<3;k++){const a=k/3*Math.PI;mb.xf(M4.chain(M4.T(wx,0.42,wz),M4.Ry(0.25+ty),M4.Rx(Math.PI/2),M4.Ry(a)));mb.box(-0.36,-0.03,-0.03,0.36,0.03,0.03,K12.wood,K12.wood);}mb.xf(null);};
  wh(x-0.55,z+0.75,0);wh(x-0.8,z-0.6,0);},
 crate(mb,o){const s=o.h,x=o.x,z=o.z;mb.xf(M4.chain(M4.T(x,0,z),M4.Ry(o.s*1.5)));mb.box(-s*0.6,0,-s*0.6,s*0.6,s*1.1,s*0.6,K12.woodL,K12.wood,K12.woodD);for(const a of[-1,1]){mb.box(a*s*0.6-0.04,0,-s*0.63,a*s*0.6+0.04,s*1.13,s*0.63,K12.woodD,K12.woodD);}mb.box(-s*0.63,s*0.48,-s*0.63,s*0.63,s*0.62,s*0.63,K12.woodD,K12.woodD);mb.xf(null);},
 fire(mb,o){const{x,z}=o;for(let k=0;k<9;k++){const a=k/9*6.283;rock12(mb,x+Math.cos(a)*0.5,z+Math.sin(a)*0.5,0.16,0.18,k*3+1);}for(let k=0;k<4;k++){mb.xf(M4.chain(M4.T(x,0.08,z),M4.Ry(k*0.8),M4.Rz(Math.PI/2-0.35)));mb.cyl(0,-0.42,0,0.06,0.05,0.84,6,K12.woodD);}mb.xf(null);
  mb.cyl(x,0.1,z,0.24,0,0.75,7,K12.fire,false,1);mb.cyl(x+0.1,0.1,z+0.08,0.15,0,0.5,6,K12.fire2,false,1);mb.cyl(x-0.12,0.1,z+0.02,0.13,0,0.42,6,K12.fire2,false,1);},
 tent(mb,o){const{x,z}=o,c=[[K12.red,K12.redD],[K12.sand,K12.sandD],[K12.teal,K12.tealD]][o.c];const n=8,r=1.3,h=1.9;
  for(let k=0;k<n;k++){const a=k/n*6.283+0.39,b=(k+1)/n*6.283+0.39,p=[x+Math.cos(a)*r,0,z+Math.sin(a)*r],q=[x+Math.cos(b)*r,0,z+Math.sin(b)*r],m=Math.sin((a+b)/2)>0.9;
   const col=k%2?c[0]:mulc(K12.sand,1.03),t=0.55,P1=(u)=>[x+(u[0]-x)*0.72,h*0.42,z+(u[2]-z)*0.72];mb.quad(p,q,P1(q),P1(p),m?K12.dark:col,[x,0,z]);mb.tri(P1(p),P1(q),[x,h,z],col,[x,0,z]);}
  mb.cyl(x,h-0.15,z,0.04,0.03,0.45,5,K12.woodD);mb.tri([x,h+0.28,z],[x,h+0.02,z],[x+0.45,h+0.15,z+0.05],c[0],[x,h,z-1]);mb.tri([x,h+0.28,z-0.01],[x,h+0.02,z-0.01],[x+0.45,h+0.15,z+0.04],c[1],[x,h,z+1]);
  for(const s of[-1,1]){mb.xf(M4.chain(M4.T(x+s*0.36,0,z+r*0.98),M4.Rz(s*0.12)));mb.cyl(0,0,0,0.045,0.035,0.95,5,K12.wood);}mb.xf(null);},
 stake(mb,o){const R=rng(Math.floor(o.s*9999));for(let k=-1;k<=1;k++){const h=1.0+R()*0.45;mb.xf(M4.chain(M4.T(o.x+k*0.27,0,o.z+(R()-0.5)*0.1),M4.Rz((R()-0.5)*0.16),M4.Rx((R()-0.5)*0.16)));mb.cyl(0,0,0,0.11,0.1,h,6,mulc(K12.wood,0.9+R()*0.25));mb.cyl(0,h,0,0.1,0,0.26,6,K12.woodL);}mb.xf(null);mb.box(o.x-0.42,0.5,o.z+0.07,o.x+0.42,0.58,o.z+0.14,K12.rope,K12.rope);},
 rack(mb,o){const{x,z}=o;for(const s of[-1,1])mb.cyl(x+s*0.5,0,z,0.05,0.04,1.1,6,K12.wood);mb.box(x-0.6,0.85,z-0.04,x+0.6,0.93,z+0.04,K12.woodL,K12.wood);for(let k=0;k<4;k++){mb.xf(M4.chain(M4.T(x-0.36+k*0.24,0,z+0.16),M4.Rx(-0.16)));mb.cyl(0,0,0,0.02,0.02,1.15,5,K12.woodL);mb.cyl(0,1.15,0,0.06,0,0.22,4,hex("#b9bec6"));}mb.xf(null);},
 well(mb,o){const{x,z}=o,n=12;for(let y=0;y<3;y++)for(let k=0;k<n;k++){const a=(k+y*0.5)/n*6.283;mb.xf(M4.chain(M4.T(x+Math.cos(a)*0.72,y*0.22,z+Math.sin(a)*0.72),M4.Ry(-a+Math.PI/2)));mb.bbox(-0.19,0,-0.13,0.19,0.215,0.13,0.03,K12.stone[0],mulc(K12.stone[(k+y)%3],1.05),K12.stone[2]);}mb.xf(null);
  mb.cyl(x,0.1,z,0.62,0.62,0.02,14,K12.dark,true,0,K12.dark);for(const s of[-1,1])mb.cyl(x+s*0.82,0,z,0.07,0.06,1.75,6,K12.wood);
  mb.xf(M4.chain(M4.T(x-0.95,1.45,z),M4.Rz(-Math.PI/2)));mb.cyl(0,0,0,0.05,0.05,1.9,7,K12.woodL);mb.cyl(0,0.7,0,0.09,0.09,0.45,8,K12.rope);mb.xf(null);
  mb.quad([x-1.1,1.72,z-0.72],[x+1.1,1.72,z-0.72],[x+1.1,2.25,z],[x-1.1,2.25,z],K12.red,[x,1,z]);mb.quad([x-1.1,1.72,z+0.72],[x+1.1,1.72,z+0.72],[x+1.1,2.25,z],[x-1.1,2.25,z],K12.redD,[x,1,z]);
  mb.cyl(x+0.95,0,z+0.75,0.17,0.22,0.3,9,K12.wood,true,0,K12.dark);},
 tomb(mb,o){const{x,z}=o,t=(o.s-0.5)*0.3,c=K12.stone;mb.xf(M4.chain(M4.T(x,0,z),M4.Ry((o.s-0.5)*0.5),M4.Rz(t)));mb.bbox(-0.42,-0.05,-0.2,0.42,0.14,0.2,0.04,c[0],c[1],c[2]);mb.bbox(-0.3,0.1,-0.1,0.3,0.78,0.1,0.05,c[0],c[1],c[2]);mb.xf(M4.chain(M4.T(x,0,z),M4.Ry((o.s-0.5)*0.5),M4.Rz(t),M4.T(0,0.78,0),M4.Rx(Math.PI/2)));mb.cyl(0,-0.1,0,0.3,0.3,0.2,12,c[1],true,0,c[0]);mb.xf(M4.chain(M4.T(x,0,z),M4.Ry((o.s-0.5)*0.5),M4.Rz(t)));mb.box(-0.14,0.5,0.1,0.14,0.56,0.12,c[2],c[2]);mb.box(-0.1,0.36,0.1,0.1,0.41,0.12,c[2],c[2]);mb.xf(null);},
 obel(mb,o){const{x,z}=o,c=K12.stone;mb.bbox(x-0.36,0,z-0.36,x+0.36,0.2,z+0.36,0.04,c[0],c[1],c[2]);mb.bbox(x-0.2,0.2,z-0.2,x+0.2,1.7,z+0.2,0.03,c[0],c[1],c[2],0,0.06);mb.cyl(x,1.7,z,0.19,0,0.26,4,K12.gold,false);},
 dead(mb,o){const{x,z}=o,w=hex("#6b4a30");mb.smooth=true;const br=(m,l,r,d,sd)=>{mb.xf(m);mb.cyl(0,0,0,r,r*0.62,l,7,mulc(w,0.85+d*0.06),false);if(d>=3)return;const R=rng(sd);for(let k=0;k<(d?2:4);k++){br(M4.chain(m,M4.T(0,l*(0.75+R()*0.22),0),M4.Ry(k*(d?3.1:1.6)+R()),M4.Rz(0.55+R()*0.45)),l*0.62,r*0.55,d+1,sd*3+k);}};br(M4.chain(M4.T(x,0,z),M4.Rz(0.08)),1.15,0.17,0,5);mb.smooth=false;mb.xf(null);}};
buildObj=(function(o){return function(mb,ob,i,j){if(ob.t==="x12"){mb.xf(null);mb.smooth=false;const f=B12[ob.k];if(f)f(mb,ob,i,j);mb.xf(null);mb.smooth=false;return;}return o(mb,ob,i,j);};})(buildObj);
const D12={bone(mb,d){bone12(mb,d.x,d.z,d.s*6.283,0.42+d.s*0.2);if(d.s>0.5)bone12(mb,d.x+0.2,d.z+0.14,d.s*9,0.32);},
 skull(mb,d){mb.xf(M4.chain(M4.T(d.x,0.13,d.z),M4.Ry(d.s*6.283)));mb.smooth=true;mb.sph(0,0.03,0,0.16,0.15,0.18,K12.bone,6,9);mb.smooth=false;mb.box(-0.08,-0.13,0.06,0.08,-0.02,0.17,K12.boneD,K12.boneD);for(const s of[-1,1])mb.sph(s*0.065,0.03,0.145,0.042,0.05,0.04,K12.dark,4,6);mb.xf(null);},
 wheel(mb,d){mb.xf(M4.chain(M4.T(d.x,0.06,d.z),M4.Rx(0.08)));for(let k=0;k<12;k++){const a=k/12*6.283,b=(k+1)/12*6.283;mb.quad([Math.cos(a)*0.4,0.04,Math.sin(a)*0.4],[Math.cos(b)*0.4,0.04,Math.sin(b)*0.4],[Math.cos(b)*0.31,0.04,Math.sin(b)*0.31],[Math.cos(a)*0.31,0.04,Math.sin(a)*0.31],K12.wood,[0,-1,0]);mb.quad([Math.cos(a)*0.4,-0.05,Math.sin(a)*0.4],[Math.cos(b)*0.4,-0.05,Math.sin(b)*0.4],[Math.cos(b)*0.4,0.04,Math.sin(b)*0.4],[Math.cos(a)*0.4,0.04,Math.sin(a)*0.4],K12.woodD,[0,0,0]);}for(let k=0;k<3;k++){const a=k*1.047,dx=Math.cos(a)*0.33,dz=Math.sin(a)*0.33,px=-dz*0.1,pz=dx*0.1;mb.quad([-dx-px,0.03,-dz-pz],[dx-px,0.03,dz-pz],[dx+px,0.03,dz+pz],[-dx+px,0.03,-dz+pz],K12.wood,[0,-1,0]);}mb.xf(null);},
 cloth(mb,d){const{x,z}=d;mb.quad([x-0.6,0.03,z-0.3],[x+0.5,0.05,z-0.4],[x+0.65,0.03,z+0.35],[x-0.5,0.04,z+0.3],K12.red,[x,-1,z]);mb.quad([x-0.2,0.06,z-0.34],[x+0.05,0.06,z-0.36],[x+0.1,0.06,z+0.31],[x-0.12,0.06,z+0.3],K12.sand,[x,-1,z]);},
 plank(mb,d){mb.xf(M4.chain(M4.T(d.x,0.03,d.z),M4.Ry(d.s*6.283)));mb.box(-0.36,0,-0.07,0.36,0.05,0.07,K12.woodL,K12.wood);mb.xf(null);},
 shard(mb,d){for(let k=0;k<4;k++){const a=d.s*9+k*1.7;mb.xf(M4.chain(M4.T(d.x+Math.cos(a)*0.2,0.03,d.z+Math.sin(a)*0.2),M4.Ry(a*2),M4.Rz(0.3)));mb.box(-0.08,-0.01,-0.05,0.07,0.03,0.05,k%2?K12.pot:K12.potD,K12.potD);}mb.xf(null);},
 log(mb,d){mb.xf(M4.chain(M4.T(d.x-0.4,0.13,d.z),M4.Ry((d.s-0.5)*0.9),M4.Rz(-Math.PI/2)));mb.cyl(0,0,0,0.14,0.13,0.85,8,K12.wood,true,0,K12.woodL);mb.xf(null);},
 mound(mb,d){mb.smooth=true;mb.sph(d.x,-0.05,d.z,0.4,0.15,0.6,hex('#8f7148'),6,12,0,true);mb.smooth=false;},
 pots(mb,d){pot12(mb,d.x,d.z,0.9+d.s*0.6);pot12(mb,d.x+0.36,d.z+0.12,0.8,d.s>0.4);if(d.s>0.6)pot12(mb,d.x+0.08,d.z+0.38,0.65);},
 bush(mb,d){const R=rng(Math.floor(d.s*9999));for(let k=0;k<13;k++){const a=k/13*6.283+R()*0.3,h=0.28+R()*0.3,l=0.2+R()*0.16,w=0.045,dx=Math.cos(a),dz=Math.sin(a),c=k%2?K12.leaf:K12.leafD;mb.triN([d.x-dz*w,0,d.z+dx*w],[d.x+dz*w,0,d.z-dx*w],[d.x+dx*l,h,d.z+dz*l],[dx*0.4,1,dz*0.4],[dx*0.4,1,dz*0.4],[dx*0.4,1,dz*0.4],c,0);}},
 stones(mb,d){rock12(mb,d.x,d.z,0.26+d.s*0.14,0.24+d.s*0.16,Math.floor(d.s*90));rock12(mb,d.x+0.34,d.z+0.16,0.15,0.14,4);rock12(mb,d.x-0.2,d.z+0.3,0.1,0.1,9);},
 column(mb,d){const c=K12.stone;mb.xf(M4.chain(M4.T(d.x-0.5,0.2,d.z),M4.Ry(d.s*3),M4.Rz(-Math.PI/2)));mb.cyl(0,0,0,0.2,0.19,1.1,9,c[0],true,0,c[1]);mb.cyl(0,0.2,0,0.23,0.23,0.1,9,c[1]);mb.xf(null);}};
window.V12DECO=function(mb,x0,z0){for(const d of DECO)if(d.x>=x0&&d.x<x0+CH&&d.z>=z0&&d.z<z0+CH){mb.xf(null);mb.smooth=false;D12[d.k](mb,d);mb.xf(null);mb.smooth=false;}};

// ---- yaratıklar: Giriş zayıf, Orta normal, Derin güçlü ----
const TIER12=[{hp:0.5,dm:0.5,lv:[1,2,3],g:0.8,sc:0.88},{hp:1,dm:0.85,lv:[4,5,6],g:1.2,sc:1},{hp:2,dm:1.35,lv:[7,8,9],g:1.7,sc:1.13}];
const CAMP12=[[0,"cakal",22,36.5],[0,"cakal",18.5,41],[0,"akbaba",25,40.5],[0,"cakal",33,34],[0,"akbaba",30,47],[0,"cakal",18,48],[0,"cakal",35.5,48.5],[0,"akbaba",15.5,30],
 [1,"kup",44,37.5],[1,"balcik",48,33],[1,"kup",41,32],[1,"balcik",41,20],[1,"kup",46,48.5],[1,"balcik",48,21],[1,"kup",48,8],[1,"balcik",41,42],
 [2,"guard",34.5,12],[2,"kup",34.5,19],[2,"engerek",16,18.5],[2,"engerek",24,4],[2,"kup",18,14.5],[2,"engerek",13.5,20.5],[2,"engerek",14.5,9.5]];
let LOCK12=[];
function mk12(t,s,x,z,camp,el){const T=ETYPE[t],Q=TIER12[s],base=Math.min(190,T.hp),dm=Math.min(48,T.dmg),lv=Q.lv[Math.floor(Math.random()*3)],k=1+(lv-Q.lv[1])*0.12;
 const hp=Math.round(base*Q.hp*k*(el?5:1));return{t,r:0,s12:s,lv:el?Q.lv[2]+2:lv,camp,hx:x,hz:z,x,z,yaw:Math.random()*6.28,tYaw:0,spd:0,phase:Math.random()*6,hpMax:hp,hp,dmg:Math.round(dm*Q.dm*k*(el?1.7:1)),
  state:"idle",cd:Math.random(),atk:0,hitDone:false,dead:0,respawn:0,flash:0,wander:Math.random()*3,wx:x,wz:z,seed:Math.random()*10,showHp:0,sc:Q.sc*(el?1.35:1)*(1+(lv-Q.lv[1])*0.05),elite:!!el};}
function near12(x,z,ok){for(let r=0;r<8;r+=0.5)for(let k=0;k<16;k++){const a=k/16*6.283,X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r;if(ok(X,Z))return[X,Z];if(!r)break;}return[x,z];}
const wk12=(x,z,s)=>{const i=Math.floor(x),j=Math.floor(z);return secAt(x,z)===s&&walk(i,j)&&walk(i+1,j)&&walk(i-1,j)&&walk(i,j+1)&&walk(i,j-1);};
setupSpecials=(function(o){return function(){ENEMIES=ENEMIES.filter(e=>e.r!==0);const add=[];LOCK12=[];
 for(const[s,t,cx,cz,el,cn=5]of CAMP12){const[x,z]=near12(cx,cz,(a,b)=>wk12(a,b,s)&&Math.hypot(a-SHR.x,b-SHR.z)>6),camp={x,z,field:null,s};
  for(let k=0;k<cn;k++){const a=k/cn*6.283+Math.random()*0.5,r=k?(cn>5?1.5:1)+Math.random()*0.6:0.2,[ex,ez]=near12(x+Math.cos(a)*r,z+Math.sin(a)*r,(p,q)=>free(p,q)&&secAt(p,q)===s);add.push(mk12(t,s,ex,ez,camp,el&&k===0));}}
 ENEMIES=add.concat(ENEMIES);o();LOCK12=ENEMIES.filter(e=>e.r===0&&e.s12>=SECO);ENEMIES=ENEMIES.filter(e=>!(e.r===0&&e.s12>=SECO));};})(setupSpecials);
m3Preload=(function(o){return function(){o();if(CURR<=0)for(const t of["cakal","akbaba","sirtlan"])if(M3.ET[t])SK.want(M3.ET[t]);};})(m3Preload);
goldFor=(function(o){return function(e){const g=o(e);return e.s12!==undefined?Math.round(g*TIER12[e.s12].g):g;};})(goldFor);
goldEst=(function(o){return function(e){const g=o(e);return e.s12!==undefined?Math.round(g*TIER12[e.s12].g):g;};})(goldEst);
// ilk muhafız: oyuna ısınma bölgesi olduğu için daha kısa dövüş
spawnGuardian=(function(o){return function(r){const n=ENEMIES.length;o(r);if(r===0&&ENEMIES.length>n){const e=ENEMIES[ENEMIES.length-1];if(e.boss){e.hpMax=3000;e.hp=3000;e.dmg=55;e.lv=10;}}};})(spawnGuardian);

// ---- sis: kapalı bölümler zemin dokusunun alfa kanalında tutulur ----
let GD12=null;const FOG12=[1,1,1];
function fogUp(){if(!GD12)return;let any=false;for(let z=0;z<N;z++)for(let x=0;x<N;x++){const s=GD12.s[z*N+x],f=s<0?0:FOG12[s];if(f>0.01)any=true;GD12.d[(z*N+x)*4+3]=Math.round(255*(1-f));}
 window.SECFOG=any;window.SECFOGS=window.SECFOGS||[];SECFOGS[0]=any;gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,gdTex);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,N,N,gl.RGBA,gl.UNSIGNED_BYTE,GD12.d);gl.activeTexture(gl.TEXTURE0);}
uploadGD=(function(o){return function(){const ti=gl.texImage2D;let keep=null;gl.texImage2D=function(...a){if(a[3]===MAP.W&&a[8]&&a[8].length===MAP.W*MAP.H*4)keep=a[8];return ti.apply(gl,a);};try{o();}finally{delete gl.texImage2D;if(gl.texImage2D!==ti)gl.texImage2D=ti;}
 if(!keep)return;const d=new Uint8Array(N*N*4),s=new Int8Array(N*N);for(let z=0;z<N;z++)for(let x=0;x<N;x++){const a=(z*MAP.W+x)*4,b=(z*N+x)*4;d[b]=keep[a];d[b+1]=keep[a+1];d[b+2]=keep[a+2];d[b+3]=255;let v=secAt(x+0.5,z+0.5);if((x===SWX||z===SWZ)&&x>=WX0){const q=x===SWX?[secAt(x-0.5,z+0.5),1]:[secAt(x+0.5,z-0.5),0];v=Math.min(q[0],q[1]);}s[z*N+x]=v;}
 GD12={d,s};for(let k=0;k<3;k++)FOG12[k]=k<SECO?0:1;fogUp();};})(uploadGD);
function mm12(){if(!mmCanvas)return;const x=mmCanvas.getContext("2d");x.fillStyle="#cdd0d6";for(let j=0;j<N;j++)for(let i=0;i<N;i++){const s=secAt(i+0.5,j+0.5);if(s>=SECO)x.fillRect(i,j,1,1);}}
buildMinimap=(function(o){return function(){o();mm12();};})(buildMinimap);

// ---- geçit molozu ve bölüm açılışı ----
const RUB12=part(mb=>{mb.smooth=false;for(const[x,z,r,h,s]of[[0,0,0.62,0.95,3],[-0.55,0.3,0.42,0.6,11],[0.5,0.32,0.45,0.7,17],[0.1,0.5,0.34,0.4,23],[-0.2,-0.4,0.45,0.75,31],[0.45,-0.35,0.36,0.5,41]])rock12(mb,x,z,r,h,s);mb.xf(M4.chain(M4.T(-0.3,0.35,0.35),M4.Ry(0.6),M4.Rz(0.5)));mb.bbox(-0.1,-0.5,-0.08,0.1,0.6,0.08,0.02,K12.woodL,K12.wood,K12.woodD);mb.xf(null);},false);
const CRT12=part(mb=>{B12.crate(mb,{x:0,z:0,h:0.4,s:0.2});mb.box(-0.1,0.2,0.26,0.1,0.34,0.28,K12.gold,K12.gold);},false);
const PED12=part(mb=>{const c=K12.stone;mb.cyl(0,0,0,0.5,0.44,0.14,10,c[1],true,0,c[0]);mb.cyl(0,0.14,0,0.34,0.3,0.1,10,c[2],true,0,c[0]);},false);
const PEL12=part(mb=>{const c=hex("#39e0cd");mb.cyl(0,0,0,0.5,0.44,0.14,10,K12.stone[1],true,0,K12.stone[0]);mb.cyl(0,0.14,0,0.34,0.3,0.1,10,c,true,1,c);},false);
let CINE=null;
function gateOpen12(s){const ck=new Set();for(const g of SGATE)if(g.s===s){g.k=0.001;for(let z=g.t[1];z<=g.t[3];z++)for(let x=g.t[0];x<=g.t[2];x++)MAP.obj[z*MAP.W+x]=null;}FLOW=null;}
function openSec(s){SECO=Math.max(SECO,s+1);gateOpen12(s);const add=LOCK12.filter(e=>e.s12<SECO);LOCK12=LOCK12.filter(e=>e.s12>=SECO);for(const e of add){e.state="idle";e.rise=0.7;ENEMIES.push(e);}
 buildMinimap();const g=SGATE.filter(q=>q.s===s&&q.a===secAt(P.x,P.z)||q.s===s).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z))[0],t=s===1?PL12.camp:PL12.grave;
 CINE={t:0,s,g,to:t,fx:cam.x,fz:cam.z,hit:false};joy.on=false;joy.ix=joy.iy=0;}
update=(function(o){return function(dt){if(!CINE||CINE.cut){o(dt);return;}const C=CINE,b0=busy;C.t+=dt;busy=true;PL.inv=Math.max(PL.inv,0.5);const fr=[cam.x,cam.z];o(dt);busy=b0;
 const es=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};let a=[C.fx,C.fz],x,z;// oyuncu → geçit → yeni yer → oyuncu
 if(C.t<0.8){const k=es(C.t/0.8);x=C.fx+(C.g.x-C.fx)*k;z=C.fz+(C.g.z-C.fz)*k;}else if(C.t<1.9){x=C.g.x;z=C.g.z;}else if(C.t<3.1){const k=es((C.t-1.9)/1.2);x=C.g.x+(C.to.x-C.g.x)*k;z=C.g.z+(C.to.z-C.g.z)*k;}else if(C.t<4.2){x=C.to.x;z=C.to.z;}else{const k=es((C.t-4.2)/0.9);x=C.to.x+(P.x-C.to.x)*k;z=C.to.z+(P.z-C.to.z)*k;}
 cam.x=x;cam.z=z;
 if(!C.hit&&C.t>0.9){C.hit=true;SHAKE=Math.max(SHAKE,0.45);vib(120);for(const g of C.gs||SGATE)if(g.s===C.s)fxSparks(g.x,0.6,g.z,16,"235,190,120",5);if(C.r)banner(C.nm+L2(" açıldı!"," is open!"),C.sub);else banner(SEC_N[C.s]+L2(" açıldı!"," is open!"),C.s===1?L2("Doğudaki moloz yıkıldı, yol açık","The rubble to the east has fallen"):L2("Kuzeydeki yol açıldı, tapınak seni bekliyor","The northern road is open, the temple awaits"));}
 const fg=C.r?C.fog:FOG12,fu=C.r?C.fup:fogUp;if(C.t>1.0&&fg[C.s]>0){fg[C.s]=Math.max(0,1-(C.t-1.0)/1.9);fu();}
 if(C.t>=5.1){fg[C.s]=0;fu();CINE=null;}};})(update);

// ---- görevler ----
const PZ_N=[L2("güneş","sun"),L2("su","water"),L2("yılan","snake"),L2("yıldız","star")];
chainFor=(function(o){const f=function(r){if(r!==0)return o(r);if(f.c0)return f.c0;return f.c0=[
 {k:"type",t:"cakal",n:12,x:L2("Kasabaya dadanan 12 çakalı yen","Defeat the 12 jackals troubling the town")},
 {k:"find",at:"cart",x:L2("Saldırıya uğrayan kervanı bul","Find the caravan that was attacked")},
 {k:"coll",n:5,tp:2,x:L2("Kervanın etrafa saçılan 5 yükünü topla","Gather the caravan's 5 scattered crates")},
 {k:"stat",n:1,x:L2("Yetenekler'den bir özelliğini yükselt","Raise one of your stats in Skills")},
 {k:"type",t:"kup",n:20,x:L2("Kervandan düşen küpler lanetlenmiş! 20 Lanetli Küp kır","The caravan's urns are cursed! Smash 20 Cursed Urns")},
 {k:"puz",at:"well",x:L2("Kuru kuyunun sırrını çöz","Solve the secret of the dry well")},
 {k:"elite",n:1,tp:3,x:L2("Sürüsünün ortasındaki iri yarı yaratığı yen","Defeat the hulking creature amid its pack")},
 {k:"mid",n:1,tp:6,x:L2("İnindeki Sırtlan Reisi'ni yere ser","Take down the Hyena Chief in his den")},
 {k:"def",n:45,x:L2("Sürü intikama geliyor! Sunağı 45 saniye savun","The pack wants revenge! Defend the altar for 45 seconds")},
 {k:"find",at:"grave",x:L2("Sislerin ardındaki eski mezarlığı keşfet","Discover the old graveyard beyond the mist")},
 {k:"deep",n:30,x:L2("Mezarlık ve tapınak çevresinden 30 yaratığı temizle","Clear 30 creatures around the graveyard and temple")},
 {k:"trez",tp:4,x:L2("Gizli sandığı bul: \"Suyun öte yakasında, kimsenin yürümediği yerde\"","Find the hidden chest: \"Beyond the water, where no one walks\"")},
 {k:"stat",n:3,x:L2("Özelliklerini 3 kez daha yükselt","Raise your stats 3 more times")},
 {k:"puz",at:"seal",x:L2("Tapınağın mührünü aç","Open the temple seal")},
 {k:"boss",x:L2("Uyanan Uruşa Muhafızı'nı yere ser","Defeat the awakened Guardian of Urusha")}];};f.c=o.c;return f;})(chainFor);
// eski Uruşa zinciri yeni listeye uymaz: bitmemişse baştan başlar; diğer bölgelerde silah görevi yetenek görevine döner
try{if(!localStorage.getItem("arin_ch12")){if(PROG.guard[0]||PROG.open[0])CHN.i[0]=15;else{CHN.i[0]=0;CHN.p[0]=0;CHN.b[0]=0;}
 for(let r=1;r<ACTIVE_REGIONS;r++){const s=chCur(r);if(s&&s.k==="stat")chBase(r);}saveChain();localStorage.setItem("arin_ch12","1");}}catch(e){}
if(PROG.guard[0]||PROG.open[0])CHN.i[0]=15;
const K0=["find","coll","puz","def","deep","trez"];
const cur0=()=>chCur(0);
chProg=(function(o){return function(r){const s=chCur(r);if(r===0&&s&&K0.includes(s.k))return[Math.min(s.n||1,Math.floor(CHN.p[0])),s.n||1];return o(r);};})(chProg);
function done0(v=1){CHN.p[0]+=v;saveChain();chTick();updQuestUI();}
// parça ödülü: sıradaki yetenek görevine yetecek kadar parça garanti
function tpNeed(n){let a=STD.filter(d=>stOpen(d.k)&&STV[d.k]<d.max).map(stCost).sort((x,y)=>x-y);return a.length?a[0]*n+n-1:0;}
function tpFill(){const s=cur0();if(!s||s.k!=="stat")return;const left=s.n-chProg(0)[0],need=tpNeed(left);if(TPC.n<need){const g=need-TPC.n;TPC.n=need;saveTP();updTP(true);addFloat(P.x,2.9,P.z,"+"+g+L2(" tablet parçası"," tablet fragments"),"#ffcf7a",true);}}
chTick=(function(o){return function(){const i0=CHN.i[0],r=o.apply(this,arguments);if(!MAP)return r;
 if(CHN.i[0]>i0){for(let i=i0;i<CHN.i[0]&&i<15;i++){const s=chainFor(0)[i];if(s.tp){TPC.n+=s.tp;saveTP();updTP(true);addFloat(P.x,2.9,P.z,"+"+s.tp+L2(" tablet parçası"," tablet fragments"),"#ffcf7a",true);}}tpFill();qPop();}
 const n=secOpenN();if(n>SECO&&!CINE&&!(window.V12HOLD>performance.now())&&PL.dead<=0&&!window.__uip&&!invOpen&&!modalOpen)openSec(SECO);return r;};})(chTick);
onKill=(function(o){return function(e){const s=cur0();if(s&&e.r===0&&s.k==="deep"&&e.s12===2&&!e.boss)CHN.p[0]++;o(e);if(e.tmp)e.respawn=1e9;};})(onKill);
// hedefler; duvarın öte yanındaki hedefe en yakın açık geçitten gidilir
const campOf=f=>{let b=null,d=1e9;for(const e of ENEMIES){if(e.r!==0||e.state==="dead"||!f(e))continue;const q=Math.hypot(e.x-P.x,e.z-P.z);if(q<d){d=q;b=e;}}return b?{x:b.x,z:b.z}:null;};
chTarget=(function(o){return function(r){const s=chCur(r);if(r!==0||!s||!MAP)return o(r);let t=null;
 if(!HASW())return SCH?{x:SCH.x,z:SCH.z}:null;
 if(s.k==="type")t=campOf(e=>e.t===s.t);else if(s.k==="elite")t=campOf(e=>e.elite&&!e.big12);else if(s.k==="deep")t=campOf(e=>e.s12===2);
 else if(s.k==="find"||s.k==="puz")t=PL12[s.at];else if(s.k==="coll"){let d=1e9;GOODS.forEach((g,i)=>{if(CRG&(1<<i))return;const q=Math.hypot(g[0]-P.x,g[1]-P.z);if(q<d){d=q;t={x:g[0],z:g[1]};}});}
 else if(s.k==="def")t={x:SHR.x,z:SHR.z+1.5};else if(s.k==="trez")return null;else t=o(r);
 if(!t)return null;const a=secAt(P.x,P.z),b=secAt(t.x,t.z);if(a>=0&&b>=0&&a!==b){let bg=null,bd=1e9;for(const g of SGATE){if(g.s>=SECO||!((g.a===a&&g.b===b)||(g.a===b&&g.b===a)))continue;const d=Math.hypot(g.x-P.x,g.z-P.z)+Math.hypot(g.x-t.x,g.z-t.z);if(d<bd){bd=d;bg=g;}}
  if(bg){const d=Math.hypot(bg.x-P.x,bg.z-P.z);if(d>1.6)return{x:bg.x,z:bg.z};}}return t;};})(chTarget);

// ---- toplama, bulmacalar, savunma, gizli sandık ----
let CRG=0;try{CRG=+(localStorage.getItem("arin_crg")||0)||0;}catch(e){}
const PUZ={well:{p:PL12.well,r:2.9,n:4,on:[0,0,0,0],st:[1,3,0,2],seq:[],ord:[0,1,2,3],t:0,in:-1,
  clue:L2("Yıldız en son yanar. Su, güneşin hemen ardından gelir. İlk yanan yılan değildir.","The star lights last. Water comes right after the sun. The snake is not first.")},
 seal:{p:PL12.seal,r:2.5,n:4,on:[1,0,0,0],t:0,in:-1,clue:L2("Her taş kendini ve iki komşusunu değiştirir. Dördünü birden yak.","Each stone flips itself and its two neighbors. Light all four at once.")}};
const pzPos=(q,i)=>{const a=-Math.PI/2+i/q.n*6.283+(q===PUZ.well?0.785:0.785);return[q.p.x+Math.cos(a)*q.r,q.p.z+Math.sin(a)*q.r];};
function sealHint(q){for(let m=1;m<16;m++){const v=q.on.slice();let c=-1;for(let i=0;i<4;i++)if(m&(1<<i)){if(c<0)c=i;for(const d of[0,1,3])v[(i+d)%4]^=1;}if(v.every(Boolean))return c;}return -1;}
const pzHint=(id,q)=>q.t<75?-1:id==="well"?q.st.indexOf(q.ord[q.seq.length]):sealHint(q);
function pzStep(id,q,i){vib(25);const[x,z]=pzPos(q,i);
 if(id==="well"){const v=q.st[i];if(q.on[i])return;if(q.ord[q.seq.length]===v){q.seq.push(v);q.on[i]=1;fxSparks(x,0.5,z,14,"90,240,220",3.5);}else{q.seq=[];q.on=[0,0,0,0];fxSparks(x,0.5,z,12,"255,90,60",3);banner(L2("Taşlar söndü","The stones went dark"),L2("Sıra yanlış, yazıyı bir daha oku","Wrong order, read the inscription again"));}}
 else{for(const d of[0,1,3])q.on[(i+d)%4]^=1;fxSparks(x,0.5,z,12,"90,240,220",3.5);}
 if(q.on.every(Boolean)){for(let k=0;k<4;k++){const c=pzPos(q,k);FX.push({k:"pillar",x:c[0],y:0,z:c[1],t:0,life:1.1,r:0.6});}FX.push({k:"pillar",x:q.p.x,y:0,z:q.p.z,t:0,life:1.4,r:1.4});SHAKE=Math.max(SHAKE,0.3);q.won=true;setTimeout(()=>done0(),700);}}
const DEF={on:false,t:0,w:0};
function defStop(all){DEF.on=false;for(const e of ENEMIES)if(e.tmp&&e.state!=="dead"){e.state="dead";e.dead=0.001;e.respawn=1e9;if(all)fxDeath(e);}}
function defWave(n){for(let k=0;k<n;k++){for(let t=0;t<30;t++){const a=Math.random()*6.283,r=6+Math.random()*2,x=SHR.x+Math.cos(a)*r,z=SHR.z+Math.sin(a)*r;if(!free(x,z)||secAt(x,z)!==0)continue;const e=mk12(k%3===2?"akbaba":"cakal",0,x,z,{x:SHR.x,z:SHR.z+2,field:null,id:-1},false);e.tmp=true;e.state="chase";e.rise=0.5;e.lv+=2;ENEMIES.push(e);break;}}}
// nadir hazine: açık bölümlerden birinde ara sıra belirir
let TRZ=null,trzT=70;
const card12=document.createElement("div");card12.id="q12";document.body.appendChild(card12);
let cardS="";function card(h){if(h===cardS)return;cardS=h;card12.innerHTML=h;card12.className=h?"on":"";}
function tick12(dt){if(!MAP||CURR!==0){if(!(CURR>0&&CURR<ACTIVE_REGIONS))card("");return;}const s=cur0();let h="";for(const g of SGATE)if(g.k>0&&g.k<1)g.k=Math.min(1,g.k+dt/1.1);
 if(ENEMIES.some(e=>e.tmp&&e.state==="dead"&&e.dead>2.4))ENEMIES=ENEMIES.filter(e=>!(e.tmp&&e.state==="dead"&&e.dead>2.4));
 if(!s||PL.dead>0){if(DEF.on)defStop();card("");}
 else{if(s.k!=="def"&&DEF.on)defStop(true);
  if(s.k==="stat"&&TPC.n<tpNeed(1))tpFill();
  if(s.k==="find"&&Math.hypot(P.x-PL12[s.at].x,P.z-PL12[s.at].z)<4.2)done0();
  else if(s.k==="coll"){if(CHN.p[0]===0&&CRG){CRG=0;}GOODS.forEach((g,i)=>{if(CRG&(1<<i)||Math.hypot(P.x-g[0],P.z-g[1])>1.1)return;CRG|=1<<i;try{localStorage.setItem("arin_crg",String(CRG));}catch(e){}fxSparks(g[0],0.5,g[1],14,"255,205,70",4);vib(25);addFloat(g[0],1.4,g[1],L2("Yük alındı","Crate taken"),"#ffe08a",false);done0();});}
  else if(s.k==="puz"){const q=PUZ[s.at],d=Math.hypot(P.x-q.p.x,P.z-q.p.z);if(d<6.5&&!q.won){q.t+=dt;h=`<b>${L2("Taştaki yazı","The inscription")}</b><span>${q.clue}</span>${q.t>=75?`<em>${L2("İpucu: parlayan taşa bas","Hint: step on the glowing stone")}</em>`:""}`;
    let at=-1;for(let i=0;i<q.n;i++){const[x,z]=pzPos(q,i);if(Math.hypot(P.x-x,P.z-z)<0.75)at=i;}if(at>=0&&at!==q.in)pzStep(s.at,q,at);q.in=at;}}
  else if(s.k==="def"){const d=Math.hypot(P.x-SHR.x,P.z-SHR.z);if(!DEF.on){if(d<5&&HASW()){DEF.on=true;DEF.t=0;DEF.w=0;CHN.p[0]=0;banner(L2("Sunağı savun!","Defend the altar!"),L2("Çakallar dört yandan geliyor","Jackals are coming from all sides"));}}
   else{PL.healCd=1;if(d<9)DEF.t+=dt;DEF.w-=dt;if(DEF.w<=0&&DEF.t<41){DEF.w=8;defWave(3);}for(const e of ENEMIES)if(e.tmp&&(e.state==="return"||e.state==="idle"))e.state="chase";CHN.p[0]=Math.min(44.9,DEF.t);
    h=`<b>${L2("Sunağı savun","Defend the altar")} · ${Math.ceil(45-DEF.t)}</b><span>${d<9?L2("Sunaktan uzaklaşma","Stay close to the altar"):L2("Sunağa dön! Süre durdu","Return to the altar! The timer has stopped")}</span>`;if(DEF.t>=45){defStop(true);CHN.p[0]=45;done0(0);}}}
  else if(s.k==="trez"){const T=PL12.trez,d=Math.hypot(P.x-T.x,P.z-T.z),w=d<6?0:d<14?1:d<24?2:3;h=`<b>${[L2("Çok sıcak!","Burning hot!"),L2("Sıcak","Hot"),L2("Ilık","Warm"),L2("Soğuk","Cold")][w]}</b><span>${L2("Sandığa yaklaştıkça ısınırsın","You get warmer as you near the chest")}</span>`;
   if(d<1.5){const g=1200;GOLD.g+=g;saveGold();updGold(true);KEYS.k+=2;try{localStorage.setItem("arin_keys",JSON.stringify(KEYS));}catch(e){}chFX(T);banner(L2("Gizli sandık bulundu!","Hidden chest found!"),"+"+fmtN(g)+L2(" altın · +2 anahtar"," gold · +2 keys"));done0();}}
  card(h);}
 // nadir hazine
 if(!TRZ){trzT-=dt;if(trzT<=0&&HASW()){for(let k=0;k<60;k++){const x=4+Math.random()*(N-8),z=4+Math.random()*(N-8),sc=secAt(x,z),d=Math.hypot(x-P.x,z-P.z);if(sc<0||sc>=SECO||x<RVX||d<10||d>26||!wk12(x,z,sc))continue;TRZ={x,z,s:sc};banner(L2("Yakınlarda bir hazine belirdi","A treasure appeared nearby"),L2("Mini haritadaki parlak noktayı izle","Follow the bright dot on the minimap"));break;}trzT=20;}}
 else if(Math.hypot(P.x-TRZ.x,P.z-TRZ.z)<1.3){const g=[300,500,800][TRZ.s];GOLD.g+=g;saveGold();updGold(true);chFX(TRZ);addFloat(TRZ.x,1.8,TRZ.z,"+"+g+L2(" altın"," gold"),"#ffd35a",true);TRZ=null;trzT=150;}}
function chFX(p){FX.push({k:"pillar",x:p.x,y:0,z:p.z,t:0,life:1.1,r:1});fxSparks(p.x,0.6,p.z,26,"255,205,70",5);SHAKE=Math.max(SHAKE,0.2);vib(50);}
progTick=(function(o){return function(dt){o(dt);if(!CINE)tick12(dt);else for(const g of SGATE)if(g.k>0&&g.k<1&&CINE.t>0.9)g.k=Math.min(1,g.k+dt/1.1);};})(progTick);
gateParts=(function(o){return function(){const r=o();if(!MAP||CURR!==0&&P.x>N+14)return r;const tt=performance.now()/1000,W1=[1,1,1];
 for(const g of SGATE){const op=g.s<SECO;if(op&&!(g.k>0&&g.k<1))continue;if(Math.hypot(g.x-cam.x,g.z-cam.z)>24)continue;const y=op?-1.3*g.k*g.k:0;for(let z=g.t[1];z<=g.t[3];z++)for(let x=g.t[0];x<=g.t[2];x++)r.push([RUB12,M4.chain(M4.T(x+0.5+(op?Math.sin(tt*60+x)*0.04:0),y,z+0.5),M4.Ry((x*7+z*3)%6),M4.S(1.15,1.5,1.15)),W1]);}
 const s=cur0();if(s){if(s.k==="coll")GOODS.forEach((g,i)=>{if(CRG&(1<<i))return;r.push([CRT12,M4.chain(M4.T(g[0],0.06+Math.abs(Math.sin(tt*2.4+i))*0.14,g[1]),M4.Ry(tt*0.7+i)),[1.15,1.1,1]]);});
  if(s.k==="trez"){const T=PL12.trez;if(Math.hypot(P.x-T.x,P.z-T.z)<14)r.push([CHM,M4.chain(M4.T(T.x,0,T.z),M4.Ry(0.4),M4.S(1.3,1.3,1.3)),W1]);}}
 for(const id of["well","seal"]){const q=PUZ[id],st=id==="well"?1:2;if(st>=SECO||Math.hypot(q.p.x-cam.x,q.p.z-cam.z)>20)continue;const act=s&&s.k==="puz"&&s.at===id,fin=!act&&CHN.i[0]>(id==="well"?5:13),hi=act?pzHint(id,q):-1;
  for(let i=0;i<q.n;i++){const[x,z]=pzPos(q,i),on=fin||q.on[i]&&(act||q.won),p=0.5+0.5*Math.sin(tt*6);r.push([on?PEL12:PED12,M4.T(x,0,z),i===hi?[1.3+p*0.7,1.2+p*0.5,0.7]:W1]);}}
 if(TRZ)r.push([CHM,M4.chain(M4.T(TRZ.x,0,TRZ.z),M4.Ry(Math.sin(tt)*0.3),M4.S(1.1,1.1,1.1)),[1.2,1.15,1]]);return r;};})(gateParts);
// taşların üstündeki işaretler
function glyph12(x,y,r,k,on){oc.save();oc.translate(x,y);oc.scale(1,0.72);oc.strokeStyle=on?"#0b3a36":"#4a3520";oc.fillStyle=oc.strokeStyle;oc.lineWidth=Math.max(1.5,r*0.16);oc.lineCap="round";oc.lineJoin="round";oc.beginPath();
 if(k===0){oc.arc(0,0,r*0.4,0,7);oc.fill();oc.beginPath();for(let i=0;i<8;i++){const a=i*0.7854;oc.moveTo(Math.cos(a)*r*0.6,Math.sin(a)*r*0.6);oc.lineTo(Math.cos(a)*r*0.95,Math.sin(a)*r*0.95);}oc.stroke();}
 else if(k===1){oc.moveTo(0,-r*0.9);oc.bezierCurveTo(r*0.85,r*0.1,r*0.6,r*0.85,0,r*0.85);oc.bezierCurveTo(-r*0.6,r*0.85,-r*0.85,r*0.1,0,-r*0.9);oc.fill();}
 else if(k===2){oc.lineWidth*=1.5;oc.moveTo(-r*0.9,r*0.5);oc.bezierCurveTo(-r*0.5,-r*0.9,-r*0.1,r*1.2,r*0.3,-r*0.1);oc.bezierCurveTo(r*0.45,-r*0.6,r*0.7,-r*0.7,r*0.85,-r*0.4);oc.stroke();}
 else{for(let i=0;i<10;i++){const a=-Math.PI/2+i*0.6283,q=i%2?r*0.4:r*0.95;oc[i?"lineTo":"moveTo"](Math.cos(a)*q,Math.sin(a)*q);}oc.closePath();oc.fill();}
 oc.restore();}
drawGates=(function(o){return function(){o();if(CURR!==0||SECO<2)return;const q=PUZ.well;if(Math.hypot(q.p.x-cam.x,q.p.z-cam.z)<16)for(let i=0;i<4;i++){const[x,z]=pzPos(q,i),[s,ppm]=ppmAt(x,0.26,z);if(s[2]>0)glyph12(s[0],s[1],ppm*0.3,q.st[i],q.on[i]||CHN.i[0]>5);}};})(drawGates);
// mini haritada hazine
drawOverlay=(function(o){return function(){o();if(!TRZ||mapOpen||!MM.R||CURR!==0)return;const sc=MM.R/17;let dx=(TRZ.x-P.x)*sc,dz=(TRZ.z-P.z)*sc;const l=Math.hypot(dx,dz),m=MM.R-5;if(l>m){dx*=m/l;dz*=m/l;}const p=1+0.25*Math.sin(performance.now()/200);
 oc.fillStyle="#ffe14a";oc.strokeStyle="#5a1a0c";oc.lineWidth=1.5;oc.beginPath();oc.arc(MM.cx+dx,MM.cy+dz,4.2*p,0,7);oc.fill();oc.stroke();};})(drawOverlay);

// ---- görev simgesi: tek dokunuşluk yer kaplar; dokununca oyunun önünde açılır ----
qOpen=false;let qT=0;
const QIC='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#ffe7a0" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="M6 4h11a2 2 0 0 1 2 2v11M6 4a2 2 0 0 0-2 2v2h4V6a2 2 0 0 0-2-2zM8 8v10a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-1H12v1a2 2 0 0 1-2 2"/><path d="M11 8.5h5M11 12.5h5"/></svg>';
const qPan=document.createElement("div");qPan.id="qpan";document.body.appendChild(qPan);
function qPop(){qEl.classList.remove("pop");void qEl.offsetWidth;qEl.classList.add("pop");}
qPan.addEventListener("pointerdown",e=>{e.stopPropagation();qOpen=false;updQuestUI();});
updQuestUI=function(){const r=CURR<0?0:CURR;qR=r;const hid=()=>{qEl.style.display="none";qPan.className="";};if(r>=ACTIVE_REGIONS){hid();return;}
 const S=chainFor(r),s=chCur(r);let t,x,bar="",rw="",bd="";
 if(!s){if(!(PROG.open[r]&&r+1<ACTIVE_REGIONS)){hid();return;}t=__TT`Bölüm ${r+1} tamam`;x=__TT`Açılan geçitten ${THEMES[r+1].name} yoluna çık`;bd="✓";}
 else{const[v,n]=chProg(r);t=`${__T("Bölüm ")}${r+1} · ${CHN.i[r]+1}/${S.length}`;x=r===0&&!HASW()?L2("Önce sunağın yanındaki sandıktan silahını al","First take your weapon from the chest by the altar"):s.x;if(n>1){bd=fmtN(v)+"/"+fmtN(n);bar=`<div class="qb"><i style="width:${v/n*100}%"></i><span>${fmtN(v)} / ${fmtN(n)}</span></div>`;}else bd="!";
  rw=`<div class="qr">${__T("Ödül: ")}${RWI(r,CHN.i[r])}${s.tp?`<em class="rt"><i class="tp"></i>${s.tp}</em>`:""}</div>`;}
 qEl.style.display="";const h=QIC+`<u>${bd}</u>`;if(qEl.__h!==h){qEl.__h=h;qEl.innerHTML=h;}
 const p=qOpen?`<b>${t}<i>✕</i></b><span>${x}</span>${bar}${rw}`:"";if(qPan.__h!==p){qPan.__h=p;qPan.innerHTML=p;}
 const b=qEl.getBoundingClientRect();qPan.style.left=b.left+"px";qPan.style.top=(b.bottom+8)+"px";qPan.className=qOpen&&!invOpen&&!window.__uip&&!mapOpen?"on":"";};
setInterval(()=>updQuestUI(),500);
const css12=document.createElement("style");css12.textContent=`
#hrow2 #quest,#quest{width:46px;height:46px;box-sizing:border-box;padding:0;max-width:none;overflow:visible;border-radius:14px;background:linear-gradient(#b8402a,#6d1d10);border:2px solid #f2c14e;display:flex;align-items:center;justify-content:center;position:relative;box-shadow:0 3px 8px rgba(0,0,0,.45)}
#quest u{position:absolute;left:50%;bottom:-9px;transform:translateX(-50%);text-decoration:none;white-space:nowrap;background:#2a1208;border:1.5px solid #f2c14e;border-radius:8px;padding:0 6px;font:800 10.5px/15px system-ui;color:#ffe08a;min-width:8px;text-align:center}
#quest.pop{animation:q12p .5s 3}@keyframes q12p{50%{transform:scale(1.18);box-shadow:0 0 18px rgba(255,215,90,.95)}}
#qpan{position:fixed;z-index:12;width:min(64vw,260px);box-sizing:border-box;display:none;flex-direction:column;gap:6px;padding:9px 11px 10px;border-radius:12px;background:rgba(58,14,6,.93);border:2px solid #f2c14e;box-shadow:0 6px 18px rgba(0,0,0,.5);color:#fff;cursor:pointer}
#qpan.on{display:flex}#qpan b{display:flex;justify-content:space-between;font:900 12px Cinzel,serif;color:#ffe08a}#qpan b i{font-style:normal;opacity:.8}#qpan span{font:600 13px/1.35 system-ui}
#qpan .qb{position:relative;height:15px;border-radius:8px;background:rgba(0,0,0,.45);overflow:hidden}#qpan .qb i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(#35d8c6,#158e82)}#qpan .qb span{position:absolute;inset:0;text-align:center;font:800 10.5px/15px system-ui}
#qpan .qr{font:600 12px system-ui;display:flex;gap:8px;align-items:center}#qpan .qr em{font-style:normal;display:inline-flex;gap:3px;align-items:center;font-weight:800}
#bossbar{margin-top:78px}
body.uopen .m12{display:none!important}
#q12{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 132px);z-index:8;width:min(70vw,300px);box-sizing:border-box;display:none;flex-direction:column;gap:3px;text-align:center;padding:9px 12px;border-radius:12px;background:rgba(40,18,8,.86);border:2px solid #b9801f;color:#fff;pointer-events:none}
#q12.on{display:flex}#q12 b{font:900 14px Cinzel,serif;color:#ffe08a}#q12 span{font:600 13px/1.35 system-ui}#q12 em{font:800 12px system-ui;color:#7af0e2}
body.inv #q12,body.uopen #q12,body.inv #qpan,body.uopen #qpan{display:none}`;document.head.appendChild(css12);
menuBtn.classList.add("m12");updQuestUI();
// silahlar artık sandıktan güçlendiği için günlük/haftalık "silah geliştir" görevleri ilerleyemiyordu: yetenek görevine döndü
for(const[L,n]of[[DTASK,30],[WTASK,200]])for(const q of L)if(q.k==="wu"){q.k="ups";q.n=n;q.t=L2(n+" kez özellik geliştir","Upgrade stats "+n+" times");}
