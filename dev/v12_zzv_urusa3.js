// ================= v16: Uruşa — yeni sunak ve ziggurat tapınak, belirgin görev yerleri, yaratık gölgeleri ve kenar ışığı =================
// Yalnız Uruşa'da (bölge 0) ve yeni görünüm açıkken çalışır.
if(YZG&&BIGM&&MSHAPE&&window.__y15){
 const{H,TRM,PL:PLA,PL2,TL,TLD,TQ,GLW,RF,SLAB,SLD,poly,body,win,withPal}=window.__y15,W1=[1,1,1],GD=[H("#e0a93c"),H("#b67c28"),H("#8a5a1e")];
 const mk=fn=>{const mb=new MB();mb.smooth=false;withPal(()=>fn(mb));return upload(mb);};
 const flame=(mb,x,y,z,s=1)=>{mb.cyl(x,y,z,0.17*s,0.3*s,0.17*s,8,GD[1],true,0,K12.dark);mb.cyl(x,y+0.13*s,z,0.23*s,0,0.62*s,7,K12.fire,false,1);mb.cyl(x+0.06*s,y+0.13*s,z+0.07*s,0.13*s,0,0.42*s,6,K12.fire2,false,1);};
 const glyphs=(mb,x,y,z,s)=>{for(const[a,b,c,e]of[[-0.2,0,-0.11,0.8],[-0.03,0.35,0.06,0.8],[0.14,0,0.23,0.8],[-0.2,0,0.1,0.09]])mb.box(x+a*s,y+b*s,z-0.02,x+c*s,y+e*s,z+0.03,TQ,TQ,TQ,1);};
 const sun=(mb,x,y,z,r,rays=12)=>{for(let k=0;k<rays;k++){mb.xf(M4.chain(M4.T(x,y,z),M4.Rz(k/rays*6.283)));mb.box(-0.05*r,r*0.72,-0.03,0.05*r,r*(k%2?1.12:1.32),0.04,GD[0],GD[1]);}mb.xf(M4.chain(M4.T(x,y,z),M4.Rx(Math.PI/2)));mb.cyl(0,-0.05,0,r*0.78,r*0.78,0.12,18,GD[1],true,0,GD[0]);mb.cyl(0,0.05,0,r*0.5,r*0.5,0.06,14,H("#ffd277"),true,1,H("#ffd277"));mb.xf(null);};
 const stairs=(mb,x0,x1,z0,z1,y0,y1,n)=>{for(let k=0;k<n;k++){const a=z1-(z1-z0)*k/n,y=y0+(y1-y0)*(k+1)/n;mb.box(x0,y0,z0,x1,y,a,k%2?TRM[0]:mulc(TRM[0],0.93),TRM[1],TRM[2]);}};
 // ---- ana sunak: (0,0) = Arin'in dua ettiği taş; arkasındaki yükselti engel karelerinin üstünde ----
 const ALT=mk(mb=>{mb.cyl(0,0,-0.75,2.75,2.7,0.05,12,mulc(SLAB[1],0.6),true,0,mulc(SLAB[1],0.8));mb.cyl(0,0.05,-0.75,2.42,2.38,0.045,12,TL,true,0,mulc(SLAB[0],0.93));
  const C=-1.5;mb.bbox(-1.55,0,C-1.05,1.55,0.42,C+1.0,0.08,TRM[0],PLA[0],PLA[1]);mb.box(-1.57,0.16,C-1.07,1.57,0.27,C+1.02,TL,TL,TLD);mb.bbox(-1.12,0.42,C-0.8,1.12,0.76,C+0.66,0.07,TRM[0],PL2[0],PL2[1]);
  stairs(mb,-0.55,0.55,C+0.62,C+1.95,0.02,0.72,5);for(const s of[-1,1])mb.bbox(s*0.68-0.12,0,C+0.95,s*0.68+0.12,0.36,C+1.9,0.04,TRM[0],TRM[1],TRM[2]);
  // sunak taşı ve büyük ateş
  mb.bbox(-0.62,0.76,C-0.42,0.62,1.32,C+0.38,0.06,PLA[0],PLA[0],PLA[1]);mb.box(-0.64,1.08,C-0.44,0.64,1.2,C+0.4,TL,TL,TLD);mb.bbox(-0.74,1.32,C-0.52,0.74,1.46,C+0.48,0.04,TRM[0],TRM[1],TRM[2]);glyphs(mb,0,0.82,C+0.41,0.3);
  mb.cyl(0,1.46,C,0.3,0.6,0.34,12,GD[1],true,0,K12.dark);mb.cyl(0,1.74,C,0.62,0.62,0.07,12,GD[0]);mb.cyl(0,1.72,C,0.48,0,1.05,9,K12.fire,false,1);mb.cyl(0.14,1.72,C+0.16,0.28,0,0.75,7,K12.fire2,false,1);mb.cyl(-0.18,1.72,C+0.1,0.22,0,0.6,6,K12.fire2,false,1);
  // dört kule
  for(const a of[-1,1])for(const b of[-1,1]){const x=a*1.38,z=C+b*0.86,h=b<0?2.15:1.45;mb.bbox(x-0.3,0,z-0.3,x+0.3,0.55,z+0.3,0.05,TRM[0],TRM[1],TRM[2]);mb.bbox(x-0.23,0.55,z-0.23,x+0.23,h,z+0.23,0.04,PLA[0],PLA[0],PLA[1],0,0.03);mb.box(x-0.22,h-0.32,z-0.22,x+0.22,h-0.2,z+0.22,TL,TL,TLD);if(b>0)glyphs(mb,x,0.68,z+0.21,0.42);mb.box(x-0.3,h,z-0.3,x+0.3,h+0.12,z+0.3,TRM[0],TRM[1],TRM[2]);flame(mb,x,h+0.12,z,0.85);}
  // Arin'in doğduğu yerdeki güneş işareti
  const zy=1.95;mb.cyl(0,0.03,zy,0.86,0.86,0.05,20,mulc(SLAB[1],0.7),true,0,mulc(SLAB[1],0.92));mb.cyl(0,0.082,zy,0.78,0.78,0.004,24,TQ,true,1,TQ);mb.cyl(0,0.088,zy,0.71,0.71,0.004,24,SLAB[0],true,0,mulc(SLAB[0],0.95));for(let k=0;k<12;k++){mb.xf(M4.chain(M4.T(0,0.092,zy),M4.Ry(k/12*6.283)));mb.box(-0.035,0,0.32,0.035,0.008,k%2?0.5:0.62,GD[0],GD[0],null,0.6);}mb.xf(null);mb.cyl(0,0.092,zy,0.25,0.25,0.012,16,GD[0],true,0.7,GD[0]);});
 // ---- tapınak: dört katlı ziggurat; (0,0) = 8×8'lik alanın ortası, ön taraf +z ----
 const TMP=mk(mb=>{const b=(w,z0,z1,y,h,P,s)=>body(mb,-w,z0,w,z1,y,h,P,s);
  mb.bbox(-4.05,0,-4,4.05,0.22,4.02,0.1,TRM[0],TRM[1],TRM[2]);
  b(3.9,-3.9,2.35,0.2,1.35,PLA,5);b(3.0,-3.5,1.25,1.55,1.75,PL2,9);b(2.05,-3.1,0.25,3.3,1.15,PLA,14);b(1.15,-2.6,-0.75,4.45,0.95,PL2,21);
  // büyük merdiven ve yan duvarları
  stairs(mb,-1.05,1.05,1.2,4.0,0.2,1.6,9);for(const s of[-1,1]){mb.bbox(s*1.24-0.17,0.2,2.2,s*1.24+0.17,1.75,2.9,0.04,TRM[0],TRM[1],TRM[2]);mb.bbox(s*1.24-0.17,0.2,2.9,s*1.24+0.17,1.15,3.95,0.04,TRM[0],TRM[1],TRM[2]);flame(mb,s*1.24,1.75,2.55,1.1);flame(mb,s*1.24,1.15,3.55,0.95);}
  // kapı: iki kule, kemer, içeriden vuran turkuaz ışık
  for(const s of[-1,1]){mb.bbox(s*1.15-0.36,1.5,0.95,s*1.15+0.36,3.75,1.75,0.06,PLA[0],PLA[0],PLA[1],0,0.05);mb.box(s*1.15-0.34,3.2,0.97,s*1.15+0.34,3.4,1.73,TL,TL,TLD);mb.box(s*1.15-0.44,3.75,0.88,s*1.15+0.44,3.92,1.82,TRM[0],TRM[1],TRM[2]);mb.box(s*1.15-0.26,3.92,1.05,s*1.15+0.26,4.12,1.65,TRM[0],TRM[1],TRM[2]);glyphs(mb,s*1.15,1.85,1.7,1.25);}
  mb.box(-0.8,1.5,1.2,0.8,3.0,1.42,H("#0e3f48"),H("#0e3f48"));mb.box(-0.62,1.55,1.3,0.62,2.6,1.46,H("#1fa69e"),H("#1fa69e"),null,1);mb.box(-0.4,1.55,1.35,0.4,2.3,1.5,H("#6fe9d8"),H("#6fe9d8"),null,1);
  for(let k=0;k<7;k++){const q=(k+0.5)/7*Math.PI;mb.xf(M4.chain(M4.T(Math.cos(q)*0.8,2.55+Math.sin(q)*0.62,1.5),M4.Rz(q)));mb.bbox(-0.14,-0.2,-0.22,0.16,0.2,0.24,0.03,k===3?GD[0]:TRM[0],k%2?PLA[0]:TRM[0],PLA[1]);}mb.xf(null);
  // ön köşelerde oturan aslan heykelleri
  for(const s of[-1,1]){const x=s*2.65,z=3.2;mb.bbox(x-0.62,0.2,z-0.72,x+0.62,0.72,z+0.72,0.06,TRM[0],TRM[1],TRM[2]);mb.box(x-0.64,0.4,z-0.74,x+0.64,0.52,z+0.74,TL,TL,TLD);const c=[H("#d3a981"),H("#b0835f"),H("#8c6248")];
   mb.bbox(x-0.36,0.72,z-0.6,x+0.36,1.5,z+0.2,0.1,c[0],c[1],c[2],0,0.08);mb.bbox(x-0.3,1.2,z-0.25,x+0.3,1.85,z+0.3,0.1,c[0],c[1],c[2]);for(const q of[-1,1])mb.bbox(x+q*0.22-0.1,0.72,z+0.1,x+q*0.22+0.1,1.35,z+0.6,0.04,c[0],c[1],c[2]);
   mb.bbox(x-0.46,1.62,z-0.2,x+0.46,2.42,z+0.3,0.14,c[1],c[2],c[2]);mb.bbox(x-0.3,1.7,z+0.1,x+0.3,2.28,z+0.58,0.08,c[0],c[0],c[1]);mb.box(x-0.16,1.74,z+0.5,x+0.16,1.96,z+0.74,c[0],c[1]);for(const q of[-1,1]){mb.box(x+q*0.16-0.06,2.04,z+0.55,x+q*0.16+0.06,2.13,z+0.6,TQ,TQ,TQ,1);mb.box(x+q*0.3-0.09,2.34,z-0.02,x+q*0.3+0.09,2.58,z+0.14,c[0],c[1]);}}
  // yan katlarda ateşler, pencereler, tepede altın güneş
  for(const s of[-1,1]){flame(mb,s*3.55,1.75,2.0,1.1);flame(mb,s*2.65,3.5,0.95,1.0);win(mb,s*2.2,1.25,2.2);win(mb,s*1.3,0.25,3.7);}
  win(mb,-0.45,-0.75,4.75);win(mb,0.45,-0.75,4.75);mb.bbox(-0.5,5.4,-2.0,0.5,5.75,-1.3,0.05,TRM[0],TRM[1],TRM[2]);sun(mb,0,6.35,-1.6,0.72);});
 // ---- görev taşları: iri sekizgen kaide, dolu çerçeve; sönükken kehribar, yanınca turkuaz ----
 const ped=(rim,em)=>mk(mb=>{const t=H(rim);const k1=H("#3a2230"),k2=H("#553240");mb.cyl(0,0,0,1.02,0.98,0.08,8,k1,true,0,k2);mb.cyl(0,0.08,0,0.82,0.78,0.1,8,k1,true,0,k1);mb.cyl(0,0.18,0,0.74,0.74,0.045,8,t,true,em,t);mb.cyl(0,0.2,0,0.54,0.54,0.05,8,TRM[2],true,0,H("#f0d8b4"));for(let k=0;k<4;k++){const a=k*1.571+0.785;mb.box(Math.cos(a)*0.84-0.06,0.08,Math.sin(a)*0.84-0.06,Math.cos(a)*0.84+0.06,0.26,Math.sin(a)*0.84+0.06,t,t,t,em);}}),
  gem=(c,d)=>mk(mb=>{const a=H(c),b=H(d);mb.cyl(0,0,0,0.27,0,0.46,4,a,false,1);mb.cyl(0,-0.34,0,0,0.27,0.34,4,b,false,1);});
 const PO=ped("#ff8a1e",1),PN=ped("#35e0cf",1),GO=gem("#ffa02e","#d2561a"),GN=gem("#9ff7ea","#22b3a6");
 // mühür: tapınağın önünde yere gömülü büyük disk
 const SEAL=mk(mb=>{const D=(r,y,c,e=0)=>mb.cyl(0,y,0,r,r,0.012,24,c,true,e,c);mb.cyl(0,0,0,1.42,1.36,0.07,16,PL2[1],true,0,TRM[1]);D(1.22,0.07,TQ,1);D(1.13,0.076,mulc(TRM[0],0.95));D(0.72,0.082,TQ,1);D(0.64,0.088,PLA[0]);for(let k=0;k<8;k++){mb.xf(M4.chain(M4.T(0,0.09,0),M4.Ry(k/8*6.283)));mb.box(-0.045,0,0.78,0.045,0.012,1.06,GD[0],GD[0],null,0.6);}mb.xf(null);D(0.3,0.095,GD[0],0.7);});
 B12.well=(o=>function(mb,ob,i,j){o(mb,ob,i,j);if(i>=N||j>=N||i<0||j<0)return;const{x,z}=ob;mb.xf(null);mb.cyl(x,0.3,z,0.6,0.6,0.02,14,H("#1fa69e"),true,1,H("#2bc4b8"));mb.cyl(x,0.31,z,0.34,0.34,0.02,12,H("#8ff3e6"),true,1,H("#8ff3e6"));
  for(let k=0;k<12;k++){const a=k/12*6.283;mb.box(x+Math.cos(a)*0.86-0.05,0.36,z+Math.sin(a)*0.86-0.05,x+Math.cos(a)*0.86+0.05,0.5,z+Math.sin(a)*0.86+0.05,TQ,TQ,TQ,1);}})(B12.well);
 // eski sunak ve tapınak modeli yerine yenileri
 propsInit=(o=>function(){o();PROPS=PROPS.filter(p=>!(p.big&&p.x<N&&p.z<N));})(propsInit);
 const near=(x,z,d)=>Math.hypot(x-cam.x,z-(cam.z-3))<d;
 const qAct=id=>{const s=cur0();return!!(s&&s.k==="puz"&&s.at===id);},qFin=id=>!qAct(id)&&CHN.i[0]>(id==="well"?5:13);
 gateParts=(o=>function(){const r=o();if(!MAP||ARN.on||ZG.on||cam.x>N+14)return r;const L=MAP.regions[0].L,tt=performance.now()/1000;
  if(SHR&&near(SHR.x,SHR.z,24))r.push([ALT,M4.T(SHR.x,0,SHR.z),W1]);const tx=L.x+L.F/2,tz=L.y+L.F/2;if(near(tx,tz,28))r.push([TMP,M4.T(tx,0,tz),W1]);
  for(let i=r.length-1;i>=0;i--)if(r[i][0]===PED12||r[i][0]===PEL12){const m=r[i][1];if(m[12]<N&&m[14]<N)r.splice(i,1);}
  for(const id of["well","seal"]){const q=PUZ[id];if((id==="well"?1:2)>=SECO||!near(q.p.x,q.p.z,24))continue;const act=qAct(id),fin=qFin(id),hi=act?pzHint(id,q):-1;if(id==="seal")r.push([SEAL,M4.T(q.p.x,0.01,q.p.z),W1]);
   for(let i=0;i<q.n;i++){const[x,z]=pzPos(q,i),on=fin||q.on[i]&&(act||q.won),p=0.5+0.5*Math.sin(tt*6),k=i===hi?1.3+p*0.7:act?1+0.18*Math.sin(tt*3+i):0.92;r.push([on?PN:PO,M4.T(x,0,z),[k,k,k]]);
    if(!fin)r.push([on?GN:GO,M4.chain(M4.T(x,1.45+Math.sin(tt*2+i*1.6)*0.1,z),M4.Ry(tt*1.4+i)),[k,k,k]]);}}
  return r;})(gateParts);
 // görev yerinde ışık huzmesi ve parıltı (gizli sandık görevinde yer söylenmez)
 let bm=null,qt=0;
 updCombat=(o=>function(dt){o(dt);if(!MAP||!WORLD)return;const on=CURR===0&&!ZG.on&&!ARN.on,s=on?cur0():null;let t=null;if(s&&!CINE&&HASW()){if(s.k==="puz"&&!(PUZ[s.at]&&PUZ[s.at].won)||s.k==="find")t=PL12[s.at];else if(s.k==="def")t={x:SHR.x,z:SHR.z-1.5};}
  if(t&&Math.hypot(P.x-t.x,P.z-t.z)>34)t=null;
  if(bm){const i=WORLD.beams.indexOf(bm);if(i>=0)WORLD.beams.splice(i,1);bm=null;}if(t)WORLD.beams.push(bm=[t.x,0.4,t.z]);
  if(!on)return;qt-=dt;if(qt>0)return;qt=0.28;
  for(const id of["well","seal"]){if((id==="well"?1:2)>=SECO)continue;const q=PUZ[id],d=Math.hypot(P.x-q.p.x,P.z-q.p.z);if(d>20||qFin(id))continue;const a=Math.random()*6.283,l=id==="well"?0.6:1.1;spr(KC.tw,q.p.x+Math.cos(a)*l,0.5,q.p.z+Math.sin(a)*l,0.2,0.06,1.3,{col:"120,245,225",vy:1.1,kp:1});const i=Math.floor(Math.random()*4),[x,z]=pzPos(q,i);spr(KC.tw,x+(Math.random()-0.5)*0.8,0.35,z+(Math.random()-0.5)*0.8,0.15,0.04,0.9,{col:q.on[i]?"120,245,225":"255,190,90",vy:0.7,kp:1});}})(updCombat);
 // ---- yaratıkların altındaki yumuşak gölge: her grafik ayarında çalışır (Düşük'te asıl gölgeler kapalı olduğundan daha koyu ve uzun) ----
 const CT={balcik:[1.08,1.10,1.10],kup:[1.02,1.04,1.04],cakal:[1.08,1.08,1.02]},CT0=[1.07,1.07,1.06];
 window.__crT=e=>CURR===0&&e.x<N&&e.z<N?CT[e.t]||CT0:null;
 window.__rk=()=>CURR===0&&!ZG.on&&!ARN.on?1:0;
 window.__blob=(L)=>{if(CURR!==0||ZG.on||ARN.on)return;const low=!(shadowOK&&SETS.q>0),B=[0,0,0];const one=(x,z,r)=>{const y=0.075;if(low){draw(PT.shadow,M4.chain(M4.T(x-r*0.55,y,z-r*0.32),M4.Ry(0.55),M4.S(r*5.0,1,r*3.0)),B,0.17);draw(PT.shadow,M4.chain(M4.T(x-r*0.3,y,z-r*0.18),M4.Ry(0.55),M4.S(r*3.9,1,r*2.7)),B,0.2);}else draw(PT.shadow,M4.chain(M4.T(x,y,z),M4.S(r*3.4,1,r*2.7)),B,0.2);draw(PT.shadow,M4.chain(M4.T(x,y,z),M4.S(r*2.5,1,r*2.0)),B,0.2);};
  for(const e of L){if(e.rise>0||e.state==="dead"&&e.dead>0.8)continue;one(e.x,e.z,(ETYPE[e.t]?ETYPE[e.t].r:0.35)*(e.sc||1)*1.15);}if(low&&PL.dead<=0)one(P.x,P.z,0.3);};
 window.__y16={qAct,qFin};
}
