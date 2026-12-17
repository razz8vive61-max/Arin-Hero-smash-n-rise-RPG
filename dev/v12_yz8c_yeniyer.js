// ================= v12: büyüyen haritalardaki yeni yerler — saklı sandıklar, güçlü yaratık kampı, gömülü dev =================
// ---- Uruşa: yarısı kuma gömülü dev heykel ----
B12.dev=function(mb,o){const{x,z}=o,c=[hex("#e6d5b2"),hex("#d2bd94"),hex("#b59d75")],d=hex("#8d7755"),gd=K12.gold,tl=K12.teal,td=K12.tealD,B=M4.chain(M4.T(x,-0.25,z-0.3),M4.Rz(-0.16),M4.Rx(-0.2),M4.S(1.25,1.25,1.25)),T=(...a)=>mb.xf(M4.chain(B,...a));mb.smooth=false;
 T();mb.bbox(-1.75,0,-0.75,1.75,1.25,0.75,0.28,c[0],c[1],c[2],2,0.1);mb.bbox(-1.5,1.1,-0.62,1.5,1.62,0.62,0.24,c[0],c[1],c[2],2,0.12);// omuzlar
 for(let k=0;k<5;k++)mb.box(-1.1+k*0.46,0.35,0.72,-0.8+k*0.46,1.15,0.82,k%2?gd:tl,k%2?gd:td);mb.box(-1.25,1.15,0.6,1.25,1.3,0.76,gd,gd);// gerdanlık
 mb.bbox(-0.42,1.5,-0.4,0.42,1.95,0.36,0.08,c[1],c[2],c[2]);mb.bbox(-0.82,1.8,-0.72,0.82,3.35,0.66,0.2,c[0],c[1],c[2],2,0.04);// boyun, baş
 mb.bbox(-0.66,1.35,0.42,0.66,2.35,0.98,0.14,c[1],d,d,2,0.08);for(let r=0;r<4;r++)for(let k=0;k<5;k++)mb.box(-0.58+k*0.24,1.42+r*0.22,0.96,-0.42+k*0.24,1.56+r*0.22,1.04,c[0],c[2]);// sakal
 mb.box(-0.34,2.36,0.64,0.34,2.46,0.76,d,d);mb.bbox(-0.13,2.4,0.6,0.13,2.9,0.92,0.04,c[0],c[1],c[2]);// ağız, burun
 for(const s of[-1,1]){mb.box(s*0.4-0.2,2.72,0.62,s*0.4+0.2,2.92,0.7,d,d);mb.box(s*0.4-0.11,2.75,0.68,s*0.4+0.11,2.89,0.73,hex("#7df0e2"),hex("#7df0e2"),null,1);mb.box(s*0.4-0.27,2.96,0.6,s*0.4+0.27,3.06,0.8,c[2],d);mb.bbox(s*0.95-0.16,1.75,-0.5,s*0.95+0.16,3.0,0.3,0.07,c[1],c[2],d);}// gözler, kaşlar, saç
 mb.bbox(-0.94,3.2,-0.82,0.94,3.5,0.78,0.06,gd,hex("#b9832a"),hex("#9a6a1f"));mb.smooth=true;mb.cyl(0,3.48,0,0.8,0.62,0.75,12,c[0],true,0,c[1]);mb.smooth=false;for(let k=0;k<6;k++){const a=k/6*6.283+0.52;mb.box(Math.cos(a)*0.7-0.08,3.62,Math.sin(a)*0.7-0.08,Math.cos(a)*0.7+0.08,3.95,Math.sin(a)*0.7+0.08,k%2?tl:gd,k%2?td:gd);}// taç
 // kumdan çıkan el
 mb.xf(M4.chain(M4.T(x+2.95,-0.2,z+0.45),M4.Rz(-0.22),M4.Rx(-0.1),M4.S(1.2,1.2,1.2)));mb.bbox(-0.3,0,-0.26,0.3,0.95,0.26,0.08,c[1],c[2],d);mb.box(-0.34,0.55,-0.3,0.34,0.72,0.3,gd,gd);mb.bbox(-0.36,0.92,-0.22,0.36,1.5,0.22,0.07,c[0],c[1],c[2]);for(let k=0;k<4;k++)mb.bbox(-0.35+k*0.18,1.46,-0.1,-0.2+k*0.18,[1.86,1.98,1.94,1.78][k],0.12,0.03,c[0],c[1],c[2]);mb.bbox(-0.56,1.05,-0.1,-0.34,1.5,0.12,0.03,c[0],c[1],c[2]);mb.xf(null);
 // önüne yığılmış kum ve düşen parçalar
 mb.smooth=true;mb.sph(x-0.5,-0.2,z+0.75,3.0,0.66,1.4,K12.sand,7,14,0,true);mb.sph(x+2.4,-0.2,z+0.6,1.5,0.42,0.9,K12.sandD,6,12,0,true);mb.smooth=false;rock12(mb,x-2.9,z+1.1,0.36,0.34,5);rock12(mb,x+0.9,z+1.5,0.26,0.22,9);};
// ---- güçlü yaratık: iri, sağlam, iyi ganimet ----
setupSpecials=(o=>function(){o();if(!BIGM)return;const c=EXT[0].camp[1];for(const L of[ENEMIES,LOCK12])for(const e of L)if(e.r===0&&e.elite&&Math.hypot(e.camp.x-c[0],e.camp.z-c[1])<5){e.big12=1;e.hpMax=e.hp=Math.round(e.hpMax*1.9);e.dmg=Math.round(e.dmg*1.25);e.lv=11;e.sc*=1.22;}})(setupSpecials);
onKill=(o=>function(e){o(e);if(!e.big12)return;const r=Math.max(0,Math.min(6,e.r|0));TPC.n+=3;saveTP();updTP(true);addFloat(e.x,2.6,e.z,"+3"+L2(" tablet parçası"," tablet fragments"),"#ffcf7a",true);if(Math.random()<0.35)setTimeout(()=>gearDrop(e.x+0.8,e.z,r),250);})(onKill);
// ---- saklı sandıklar: bir kez açılır; yaklaşınca parıldar ----
let HZD=[];try{HZD=JSON.parse(localStorage.getItem("arin_hz")||"[]")||[];}catch(e){}
const hzL=[];EXT.forEach((E,r)=>E.chest.forEach(c=>hzL.push(Object.assign({r},c))));const hzP=c=>{const g=MAP.regions[c.r];return{x:g.ox+c.x,z:g.oz+c.z};},hzOn=c=>BIGM&&!HZD.includes(c.id)&&(c.r?SR[c.r]:SECO)>c.s;
let hzT=0;progTick=(o=>function(dt){o(dt);if(!MAP||!BIGM||PL.dead>0||(hzT-=dt)>0)return;hzT=0.12;for(const c of hzL){if(c.r!==CURR||!hzOn(c))continue;const p=hzP(c),d=Math.hypot(P.x-p.x,P.z-p.z);if(d<7&&Math.random()<0.25)fxSparks(p.x,0.7,p.z,3,"255,220,120",1.6);
  if(d<1.35){HZD.push(c.id);try{localStorage.setItem("arin_hz",JSON.stringify(HZD));}catch(e){}evGive(c.w);chFX(p);const w=c.w,t=[];if(w.g)t.push(fmtN(w.g)+L2(" altın"," gold"));if(w.k)t.push(w.k+L2(" anahtar"," keys"));if(w.t)t.push(w.t+L2(" tablet parçası"," tablet fragments"));const A=hzL.filter(q=>q.r===c.r),n=A.filter(q=>HZD.includes(q.id)).length;banner(L2("Saklı sandık bulundu! ","Hidden chest found! ")+n+"/"+A.length,"+"+t.join(" · +"));}}})(progTick);
gateParts=(o=>function(){const r=o();if(!MAP||!BIGM)return r;const tt=performance.now()/1000;for(const c of hzL){if(!hzOn(c))continue;const p=hzP(c);if(Math.hypot(p.x-cam.x,p.z-cam.z)<18)r.push([CHM,M4.chain(M4.T(p.x,0,p.z),M4.Ry(Math.sin(tt*1.3)*0.12),M4.S(1.15,1.15,1.15)),[1.1,1.05,1]]);}return r;})(gateParts);
