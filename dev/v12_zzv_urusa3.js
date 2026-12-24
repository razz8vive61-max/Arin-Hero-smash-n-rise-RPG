// ================= v16: beş harita — yeni sunak ve ziggurat tapınak, belirgin görev yerleri, yaratık gölgeleri ve kenar ışığı =================
// Yeni görünüm açıkken çalışır; renkler ve biçimler haritanın stilinden (STY) gelir.
if(YZG&&BIGM&&MSHAPE&&window.__y15){
 const{H,poly,body,win,withPal,rgA,STY,NR,mesa,crysB,mush,roofP}=window.__y15,W1=[1,1,1],GD=[H("#e0a93c"),H("#b67c28"),H("#8a5a1e")];
 let TRM,PLA,PL2,TL,TLD,TQ,GLW,RF,SLAB,SLD,TOP,ROCK,BAND;const sync=()=>{({TRM,PL:PLA,PL2,TL,TLD,TQ,GLW,RF,SLAB,SLD,TOP,ROCK,BAND}=window.__y15.C);};
 const mk=(fn,r=0)=>{const mb=new MB();mb.smooth=false;withPal(r,()=>{sync();fn(mb);});return upload(mb);};sync();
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
 const DOOR=[["#0e3f48","#1fa69e","#6fe9d8"],["#4a2010","#d07a1e","#ffd27a"],["#12346a","#3f95e0","#b8ecff"],["#2c1a48","#8a55cf","#d0ff9a"],["#4a1812","#d8601f","#ffd08a"]];
 const TMPF=r=>mk(mb=>{const DC=DOOR[r].map(H),b=(w,z0,z1,y,h,P,s)=>body(mb,-w,z0,w,z1,y,h,P,s);
  mb.bbox(-4.05,0,-4,4.05,0.22,4.02,0.1,TRM[0],TRM[1],TRM[2]);
  b(3.9,-3.9,2.35,0.2,1.35,PLA,5);b(3.0,-3.5,1.25,1.55,1.75,PL2,9);b(2.05,-3.1,0.25,3.3,1.15,PLA,14);b(1.15,-2.6,-0.75,4.45,0.95,PL2,21);
  // büyük merdiven ve yan duvarları
  stairs(mb,-1.05,1.05,1.2,4.0,0.2,1.6,9);for(const s of[-1,1]){mb.bbox(s*1.24-0.17,0.2,2.2,s*1.24+0.17,1.75,2.9,0.04,TRM[0],TRM[1],TRM[2]);mb.bbox(s*1.24-0.17,0.2,2.9,s*1.24+0.17,1.15,3.95,0.04,TRM[0],TRM[1],TRM[2]);flame(mb,s*1.24,1.75,2.55,1.1);flame(mb,s*1.24,1.15,3.55,0.95);}
  // kapı: iki kule, kemer, içeriden vuran turkuaz ışık
  for(const s of[-1,1]){mb.bbox(s*1.15-0.36,1.5,0.95,s*1.15+0.36,3.75,1.75,0.06,PLA[0],PLA[0],PLA[1],0,0.05);mb.box(s*1.15-0.34,3.2,0.97,s*1.15+0.34,3.4,1.73,TL,TL,TLD);mb.box(s*1.15-0.44,3.75,0.88,s*1.15+0.44,3.92,1.82,TRM[0],TRM[1],TRM[2]);mb.box(s*1.15-0.26,3.92,1.05,s*1.15+0.26,4.12,1.65,TRM[0],TRM[1],TRM[2]);glyphs(mb,s*1.15,1.85,1.7,1.25);}
  mb.box(-0.8,1.5,1.2,0.8,3.0,1.42,DC[0],DC[0]);mb.box(-0.62,1.55,1.3,0.62,2.6,1.46,DC[1],DC[1],null,1);mb.box(-0.4,1.55,1.35,0.4,2.3,1.5,DC[2],DC[2],null,1);
  for(let k=0;k<7;k++){const q=(k+0.5)/7*Math.PI;mb.xf(M4.chain(M4.T(Math.cos(q)*0.8,2.55+Math.sin(q)*0.62,1.5),M4.Rz(q)));mb.bbox(-0.14,-0.2,-0.22,0.16,0.2,0.24,0.03,k===3?GD[0]:TRM[0],k%2?PLA[0]:TRM[0],PLA[1]);}mb.xf(null);
  // ön köşelerde oturan aslan heykelleri
  for(const s of[-1,1]){const x=s*2.65,z=3.2;mb.bbox(x-0.62,0.2,z-0.72,x+0.62,0.72,z+0.72,0.06,TRM[0],TRM[1],TRM[2]);mb.box(x-0.64,0.4,z-0.74,x+0.64,0.52,z+0.74,TL,TL,TLD);const c=r?[TRM[0],TRM[1],PLA[1]]:[H("#d3a981"),H("#b0835f"),H("#8c6248")];
   mb.bbox(x-0.36,0.72,z-0.6,x+0.36,1.5,z+0.2,0.1,c[0],c[1],c[2],0,0.08);mb.bbox(x-0.3,1.2,z-0.25,x+0.3,1.85,z+0.3,0.1,c[0],c[1],c[2]);for(const q of[-1,1])mb.bbox(x+q*0.22-0.1,0.72,z+0.1,x+q*0.22+0.1,1.35,z+0.6,0.04,c[0],c[1],c[2]);
   mb.bbox(x-0.46,1.62,z-0.2,x+0.46,2.42,z+0.3,0.14,c[1],c[2],c[2]);mb.bbox(x-0.3,1.7,z+0.1,x+0.3,2.28,z+0.58,0.08,c[0],c[0],c[1]);mb.box(x-0.16,1.74,z+0.5,x+0.16,1.96,z+0.74,c[0],c[1]);for(const q of[-1,1]){mb.box(x+q*0.16-0.06,2.04,z+0.55,x+q*0.16+0.06,2.13,z+0.6,TQ,TQ,TQ,1);mb.box(x+q*0.3-0.09,2.34,z-0.02,x+q*0.3+0.09,2.58,z+0.14,c[0],c[1]);}}
  // yan katlarda ateşler, pencereler, tepede altın güneş
  for(const s of[-1,1]){flame(mb,s*3.55,1.75,2.0,1.1);flame(mb,s*2.65,3.5,0.95,1.0);win(mb,s*2.2,1.25,2.2);win(mb,s*1.3,0.25,3.7);}
  win(mb,-0.45,-0.75,4.75);win(mb,0.45,-0.75,4.75);mb.bbox(-0.5,5.4,-2.0,0.5,5.75,-1.3,0.05,TRM[0],TRM[1],TRM[2]);if(r!==2&&r!==3)sun(mb,0,6.35,-1.6,0.72);
  if(r===1)for(const s of[-1,1]){const x=s*3.55,z=3.45;mb.bbox(x-0.36,0.2,z-0.36,x+0.36,0.6,z+0.36,0.05,TRM[0],TRM[1],TRM[2]);mb.cyl(x,0.6,z,0.32,0.2,3.1,4,ROCK[2],false);mb.cyl(x,3.7,z,0.2,0,0.45,4,TQ,false,1);mb.cyl(x,1.5,z,0.3,0.285,0.16,4,TQ,false,1);mb.cyl(x,2.4,z,0.265,0.25,0.16,4,TQ,false,1);}
  if(r===2){mb.smooth=true;mb.sph(0,5.35,-1.65,1.0,1.15,1.0,TL,8,14,0,true);for(const s of[-1,1])mb.sph(s*2.45,3.3,-0.1,0.62,0.7,0.62,TL,6,12,0,true);mb.smooth=false;mb.cyl(0,6.45,-1.65,0.07,0,0.7,6,GD[0]);for(const s of[-1,1]){mb.cyl(s*2.45,3.95,-0.1,0.05,0,0.45,5,GD[0]);crysB(mb,s*3.75,3.6,1.5,11+s);crysB(mb,s*3.5,1.7,0.9,31+s);mb.xf(null);}mb.xf(M4.T(0,0.2,0));crysB(mb,-3.6,-0.5,1.6,77);crysB(mb,3.6,-0.6,1.7,79);}
  if(r===3){const v=[H("#4f7a3e"),H("#6a9448"),H("#3c5f34")],Q=rng(909);for(let k=0;k<46;k++){const T=[[3.9,2.35,1.6],[3.0,1.25,3.35],[2.05,0.25,4.5],[1.15,-0.75,5.45]][k%4],x=(Q()*2-1)*T[0],l=0.3+Q()*0.8,w=0.07+Q()*0.1;if(Math.abs(x)<1.5&&k%4<2)continue;mb.box(x-w,T[2]-l,T[1]+0.02,x+w,T[2]+0.24,T[1]+0.13,v[k%3],v[(k+1)%3]);mb.box(x-w*2.2,T[2]+0.1,T[1]-0.3,x+w*2.2,T[2]+0.27,T[1]+0.15,v[(k+1)%3],v[k%3]);}
   mush(mb,-3.6,3.75,1.7,3,true);mush(mb,3.55,3.7,1.4,8,false);mush(mb,3.1,2.95,0.9,5,true);mb.xf(M4.T(0,1.5,0));mush(mb,-3.3,1.9,1.1,4,true);mb.xf(null);mb.cyl(0,5.75,-1.65,0.5,0.62,0.3,8,TRM[0],true,0,K12.dark);mb.smooth=true;mb.sph(0,6.55,-1.65,0.55,0.55,0.55,H("#b98cff"),7,12,1);mb.smooth=false;for(const s of[-1,1])mb.cyl(s*0.62,5.7,-1.65,0.09,0.03,1.5,5,TRM[1]);}
  if(r===4){const cp=(w,z0,z1,y)=>{for(const[a,b,c,e]of[[-w,z1-0.22,w,z1+0.03],[-w-0.02,z0,-w+0.22,z1],[w-0.22,z0,w+0.02,z1],[-w,z0-0.02,w,z0+0.2]])mb.box(a,y,b,c,y+0.1,e,TOP,mulc(TOP,0.9),mulc(TOP,0.82));};cp(3.9,-3.9,2.35,1.88);cp(3.0,-3.5,1.25,3.63);cp(2.05,-3.1,0.25,4.78);cp(1.15,-2.6,-0.75,5.73);for(const s of[-1,1]){mb.box(s*1.15-0.28,4.1,1.03,s*1.15+0.28,4.2,1.67,TOP,TOP);mb.box(s*2.2-0.28,1.75,1.28,s*2.2+0.28,3.0,1.33,TL,TL);mb.box(s*2.2-0.16,2.2,1.33,s*2.2+0.16,2.5,1.36,GD[0],GD[0]);mb.tri([s*2.2-0.28,1.75,1.33],[s*2.2+0.28,1.75,1.33],[s*2.2,1.45,1.33],TLD,[s*2.2,1.7,0]);}}
 },r);
 const TMPS=[];// ilk görüldüğünde kurulur
 // ---- haritalar arası büyük geçit: iki yazıtlı kule, çinili kuşak, mazgallı üst kiriş (yerel x = geçiş yönü, z = genişlik) ----
 const GFN=r=>mk(mb=>{const w=GHW;for(const s of[-1,1]){const z=s*(w+0.72);mb.bbox(-0.95,-0.1,z-0.82,0.95,0.5,z+0.82,0.08,TRM[0],TRM[1],TRM[2]);mb.bbox(-0.78,0.5,z-0.68,0.78,4.0,z+0.68,0.08,PLA[0],PLA[0],PLA[1],0,0.1);for(const[y,h,c,e]of[[0.95,0.1,TQ,1],[2.95,0.34,TL,0],[3.36,0.1,TQ,1]])mb.box(-0.74,y,z-0.65,0.74,y+h,z+0.65,c,c,c,e);
   for(const a of[-1,1])for(const[b,c,d,e]of[[-0.3,1.3,-0.18,2.6],[-0.06,1.9,0.06,2.6],[0.18,1.3,0.3,2.6],[-0.3,1.3,0.12,1.42]]){mb.box(a*0.71-0.05,c,z+b,a*0.71+0.05,e,z+d,TQ,TQ,TQ,1);mb.box(b,c,z+a*0.61-0.05,d,e,z+a*0.61+0.05,TQ,TQ,TQ,1);}
   mb.bbox(-0.95,4.0,z-0.84,0.95,4.25,z+0.84,0.06,TRM[0],TRM[1],TRM[2]);for(const a of[-1,1])for(const b of[-1,1])mb.box(a*0.72-0.2,4.25,z+b*0.62-0.18,a*0.72+0.2,4.55,z+b*0.62+0.18,TRM[0],TRM[1],TRM[2]);flame(mb,0,4.25,z,1.5);if(r===4)mb.box(-0.6,4.25,z-0.5,0.6,4.31,z+0.5,TOP,TOP);}
  mb.bbox(-0.42,3.45,-w,0.42,4.05,w,0.06,TRM[0],PLA[0],PLA[1]);mb.box(-0.45,3.6,-w,0.45,3.8,w,TL,TL,TLD);for(let k=0;k<5;k++)mb.box(-0.42,4.05,-w+w*2*(k+0.28)/5,0.42,4.3,-w+w*2*(k+0.72)/5,TRM[0],TRM[1],TRM[2]);if(r===4)mb.box(-0.4,4.3,-w*0.95,0.4,4.35,w*0.95,TOP,TOP);
  mb.box(-0.9,-0.06,-w,0.9,0.04,w,TRM[1],TRM[2]);},r),GFS=[];
 // ---- görev taşları: iri sekizgen kaide, dolu çerçeve; sönükken kehribar, yanınca turkuaz ----
 // kaide haritanın kendi taşından; sönükken altın oluk, yanınca haritanın parlak rengi
 const ped=(r,lit)=>mk(mb=>{const g=lit?TQ:mulc(GD[0],0.92),e=lit?1:0.35,G=(q,y,h,c,t)=>mb.cyl(0,y,0,q,q*0.96,h,6,c,true,0,t);G(1.04,0,0.1,ROCK[0],ROCK[2]);G(0.9,0.09,0.13,PLA[1],TRM[1]);for(let k=0;k<6;k++){const a=(k+0.5)*1.0472,x=Math.cos(a)*0.8,z=Math.sin(a)*0.8;mb.xf(M4.chain(M4.T(x,0.2,z),M4.Ry(-a)));mb.bbox(-0.07,0,-0.16,0.07,0.1,0.16,0.03,TRM[0],TRM[1],TRM[2]);mb.xf(null);}
   mb.cyl(0,0.215,0,0.68,0.68,0.02,6,g,true,e,g);mb.cyl(0,0.23,0,0.57,0.57,0.025,6,SLAB[0],true,0,lit?mulc(SLAB[0],1.12):mulc(SLAB[0],0.96));},r),
  gem=(r,lit)=>mk(mb=>{const a=lit?TQ:GD[0],b=lit?mulc(TQ,0.68):GD[1],e=lit?1:0.55;mb.cyl(0,0,0,0.25,0,0.46,4,a,false,e);mb.cyl(0,-0.34,0,0,0.25,0.34,4,b,false,e);},r),
  LZ=f=>{const m={};return(r,l)=>m[r*2+l]||(m[r*2+l]=f(r,l));},PD=LZ(ped),GM=LZ(gem);
 // mühür: tapınağın önünde yere gömülü büyük disk
 const SEALF=r=>mk(mb=>{const D=(r,y,c,e=0)=>mb.cyl(0,y,0,r,r,0.012,24,c,true,e,c);mb.cyl(0,0,0,1.42,1.36,0.07,16,PL2[1],true,0,TRM[1]);D(1.22,0.07,TQ,1);D(1.13,0.076,mulc(TRM[0],0.95));D(0.72,0.082,TQ,1);D(0.64,0.088,PLA[0]);for(let k=0;k<8;k++){mb.xf(M4.chain(M4.T(0,0.09,0),M4.Ry(k/8*6.283)));mb.box(-0.045,0,0.78,0.045,0.012,1.06,GD[0],GD[0],null,0.6);}mb.xf(null);D(0.3,0.095,GD[0],0.7);},r),SEALS=[];
 B12.well=(o=>function(mb,ob,i,j){if(rgA(i,j)<0)return o(mb,ob,i,j);sync();const{x,z}=ob;mb.smooth=false;
  for(let y=0;y<2;y++)for(let k=0;k<10;k++){const a=(k+y*0.5)/10*6.283;mb.xf(M4.chain(M4.T(x+Math.cos(a)*0.8,y*0.23,z+Math.sin(a)*0.8),M4.Ry(-a+Math.PI/2)));mb.bbox(-0.25,0,-0.15,0.25,0.225,0.15,0.04,y?TRM[0]:PLA[0],(k+y)%2?PLA[0]:PL2[0],PLA[1]);}mb.xf(null);
  // çatı kuyunun arkasında durur: su önden görünür
  const zc=z-0.62;for(const s of[-1,1]){mb.bbox(x+s*0.86-0.13,0,zc-0.13,x+s*0.86+0.13,0.35,zc+0.13,0.03,TRM[0],TRM[1],TRM[2]);mb.cyl(x+s*0.86,0.3,zc,0.085,0.075,1.6,6,K12.wood);}
  mb.xf(M4.chain(M4.T(x-0.88,1.5,zc),M4.Rz(-Math.PI/2)));mb.cyl(0,0,0,0.055,0.055,1.76,6,K12.woodL);mb.cyl(0,0.66,0,0.11,0.11,0.44,8,K12.rope);mb.xf(null);
  const RW=4,HX=1.08;for(const s of[1,-1])for(let k=0;k<RW;k++){const t0=k/RW,t1=(k+1)/RW,z0=zc+s*0.74*(1-t0),z1=zc+s*0.74*(1-t1),y0=1.78+0.5*t0,y1=1.78+0.5*t1+0.05;for(let q=0;q<7;q++){const u0=x-HX+2*HX*q/7,u1=x-HX+2*HX*(q+1)/7-0.03;mb.quad([u0,y0+0.05,z0+s*0.05],[u1,y0+0.05,z0+s*0.05],[u1,y1,z1],[u0,y1,z1],mulc((q+k)%2?TL:TLD,s>0?1.06:0.9),[x,0,zc]);if(s>0)mb.quad([u0,y0-0.03,z0+0.05],[u1,y0-0.03,z0+0.05],[u1,y0+0.05,z0+0.05],[u0,y0+0.05,z0+0.05],mulc(TLD,0.75),[x,1,zc-3]);}}
  mb.bbox(x-HX-0.06,2.27,zc-0.09,x+HX+0.06,2.42,zc+0.09,0.03,TRM[0],TRM[1],TRM[2]);for(const s of[-1,1])mb.tri([x+s*(HX-0.05),1.8,zc-0.7],[x+s*(HX-0.05),1.8,zc+0.7],[x+s*(HX-0.05),2.27,zc],K12.wood,[x,1.9,zc]);
  mb.cyl(x+1.05,0,z+0.62,0.17,0.22,0.3,8,K12.wood,true,0,K12.dark);mb.cyl(x,0.3,z,0.6,0.6,0.02,14,H("#1fa69e"),true,1,H("#2bc4b8"));mb.cyl(x,0.31,z,0.34,0.34,0.02,12,H("#8ff3e6"),true,1,H("#8ff3e6"));
  for(let k=0;k<12;k++){const a=k/12*6.283;mb.box(x+Math.cos(a)*0.86-0.05,0.36,z+Math.sin(a)*0.86-0.05,x+Math.cos(a)*0.86+0.05,0.5,z+Math.sin(a)*0.86+0.05,TQ,TQ,TQ,1);}})(B12.well);
 // orta boss inleri ve büyük mekânlar: sivri kaya yerine haritanın basamaklı kayası
 {const RM=rockMesh,sw=fn=>{rockMesh=function(mb,x,y,z,rx,ry,rz,c,sd,snow,...a){sync();if(ry<0.62)return RM(mb,x,y,z,rx,ry,rz,snow?TOP:mulc(ROCK[sd%3],1.05),sd,null,...a);mb.smooth=false;mesa(mb,x,y,z,Math.max(rx,rz)*0.95,ry*0.9,rng(sd*7+3),ROCK[sd%3],TOP);};try{fn();}finally{rockMesh=RM;}};
  for(const k of["inkaya","inark","selale","magara"])if(B12[k])B12[k]=(o=>function(mb,ob,i,j){if(rgA(ob.x,ob.z)<0)return o(mb,ob,i,j);sw(()=>o(mb,ob,i,j));})(B12[k]);}
 // büyük iskelet ve donmuş şelale: yuvarlak yerine köşeli yüzeyler
 for(const k of["iskelet","selale"])if(B12[k])B12[k]=(o=>function(mb,ob,i,j){if(rgA(ob.x,ob.z)<0)return o(mb,ob,i,j);const sp=mb.sph;Object.defineProperty(mb,"smooth",{get:()=>false,set(){},configurable:true});mb.sph=function(x,y,z,a,b,c,col,ls,lo,...q){return sp.call(this,x,y,z,a,b,c,col,Math.min(ls||4,5),Math.min(lo||7,8),...q);};try{o(mb,ob,i,j);}finally{delete mb.smooth;delete mb.sph;mb.smooth=false;}})(B12[k]);
 const near=(x,z,d)=>Math.hypot(x-cam.x,z-(cam.z-3))<d;
 // her haritanın bulmaca yerleri: [ad, bulmaca, bölüm, konum işlevi]
 const pzL=r=>r?[["puz",PZR[r].puz,1],["seal",PZR[r].seal,2]]:[["well",PUZ.well,1],["seal",PUZ.seal,2]],secO=r=>r?SR[r]:SECO,posQ=(r,q,i)=>r?pPos(q,i):pzPos(q,i),hint=(r,id,q)=>r?pHint(id,q):pzHint(id,q);
 const qAct=(r,id)=>{const s=chCur(r);return!!(s&&s.k==="puz"&&s.at===id);},qFin=(r,id)=>!qAct(r,id)&&CHN.i[r]>(r?(id==="puz"?7:16):(id==="well"?5:13));
 gateParts=(o=>function(){const p=o();if(!MAP||ARN.on||ZG.on)return p;const tt=performance.now()/1000;
  if(SHR&&near(SHR.x,SHR.z,24))p.push([ALT,M4.T(SHR.x,0,SHR.z),W1]);
  for(const q of p){const s=GFR.indexOf(q[0]);if(s>=0&&s<NR)q[0]=GFS[s]||(GFS[s]=GFN(s));else if(GLF.indexOf(q[0])===2)q[2]=[0.62,0.52,0.52];}
  for(let i=p.length-1;i>=0;i--)if(p[i][0]===PED12||p[i][0]===PEL12){const m=p[i][1];if(rgA(m[12],m[14])>=0)p.splice(i,1);}
  for(let r=0;r<NR;r++){const g=MAP.regions[r],L=g.L,tx=L.x+L.F/2,tz=L.y+L.F/2;if(Math.abs(cam.x-g.ox-N/2)>N/2+28||Math.abs(cam.z-g.oz-N/2)>N/2+28)continue;
   if(near(tx,tz,30)){const k=L.F/8;p.push([TMPS[r]||(TMPS[r]=TMPF(r)),k===1?M4.T(tx,0,tz):M4.chain(M4.T(tx,0,tz),M4.S(k,k,k)),W1]);}
   for(const[id,q,sc]of pzL(r)){if(sc>=secO(r)||!near(q.p.x,q.p.z,24))continue;const act=qAct(r,id),fin=qFin(r,id),hi=act?hint(r,id,q):-1;if(id==="seal")p.push([SEALS[r]||(SEALS[r]=SEALF(r)),M4.T(q.p.x,0.01,q.p.z),W1]);
    for(let i=0;i<q.n;i++){const[x,z]=posQ(r,q,i),on=fin||q.on[i]&&(act||q.won),u=0.5+0.5*Math.sin(tt*6),k=i===hi?1.3+u*0.7:act?1+0.18*Math.sin(tt*3+i):0.92;p.push([PD(r,on?1:0),M4.T(x,0,z),[k,k,k]]);
     if(!fin)p.push([GM(r,on?1:0),M4.chain(M4.T(x,1.45+Math.sin(tt*2+i*1.6)*0.1,z),M4.Ry(tt*1.4+i)),[k,k,k]]);}}}
  return p;})(gateParts);
 // görev yerinde ışık huzmesi ve parıltı (gizli sandık görevinde yer söylenmez)
 let bm=null,qt=0;
 updCombat=(o=>function(dt){o(dt);if(!MAP||!WORLD)return;const r=CURR,on=r>=0&&r<NR&&!ZG.on&&!ARN.on,s=on?chCur(r):null;let t=null;if(s&&!CINE&&HASW()){if(s.k==="puz"){const q=(r?PZR[r]:PUZ)[s.at];if(q&&!q.won)t=q.p;}else if(s.k==="find")t=r?ptR(r,s.at):PL12[s.at];else if(s.k==="def"){if(r){const d=ptR(r,"def");t={x:d.x+0.5,z:d.z+0.5};}else t={x:SHR.x,z:SHR.z-1.5};}}
  if(t&&Math.hypot(P.x-t.x,P.z-t.z)>34)t=null;
  if(bm){const i=WORLD.beams.indexOf(bm);if(i>=0)WORLD.beams.splice(i,1);bm=null;}if(t)WORLD.beams.push(bm=[t.x,0.4,t.z]);
  if(!on)return;qt-=dt;if(qt>0)return;qt=0.28;
  for(const[id,q,sc]of pzL(r)){if(sc>=secO(r))continue;const d=Math.hypot(P.x-q.p.x,P.z-q.p.z);if(d>20||qFin(r,id))continue;const a=Math.random()*6.283,l=id==="seal"?1.1:0.6;spr(KC.tw,q.p.x+Math.cos(a)*l,0.5,q.p.z+Math.sin(a)*l,0.2,0.06,1.3,{col:"120,245,225",vy:1.1,kp:1});const i=Math.floor(Math.random()*q.n),[x,z]=posQ(r,q,i);spr(KC.tw,x+(Math.random()-0.5)*0.8,0.35,z+(Math.random()-0.5)*0.8,0.15,0.04,0.9,{col:q.on[i]?"120,245,225":"255,190,90",vy:0.7,kp:1});}})(updCombat);
 // ---- yaratıkların altındaki yumuşak gölge: her grafik ayarında çalışır (Düşük'te asıl gölgeler kapalı olduğundan daha koyu ve uzun) ----
 const CT={balcik:[1.08,1.10,1.10],kup:[1.02,1.04,1.04],cakal:[1.08,1.08,1.02],yengec:[0.74,0.80,0.92],tuz_kristali:[0.66,0.76,0.92],kirpi:[0.95,0.9,0.98],kertenkele:[0.86,0.92,1.0],salt:[0.8,0.86,0.96],totem:[0.92,0.86,0.80]},CT0=[1.07,1.07,1.06];
 window.__crT=e=>CURR<NR&&!ZG.on&&!ARN.on?CT[e.t]||CT0:null;
 window.__rk=()=>CURR>=0&&CURR<NR&&!ZG.on&&!ARN.on?[1,0.85,0.45,1,0.75][CURR]:0;
 window.__blob=(L)=>{if(!(CURR>=0&&CURR<NR)||ZG.on||ARN.on)return;const low=!(shadowOK&&SETS.q>0),B=[0,0,0];const one=(x,z,r)=>{const y=0.075;if(low){draw(PT.shadow,M4.chain(M4.T(x-r*0.55,y,z-r*0.32),M4.Ry(0.55),M4.S(r*5.0,1,r*3.0)),B,0.17);draw(PT.shadow,M4.chain(M4.T(x-r*0.3,y,z-r*0.18),M4.Ry(0.55),M4.S(r*3.9,1,r*2.7)),B,0.2);}else draw(PT.shadow,M4.chain(M4.T(x,y,z),M4.S(r*3.4,1,r*2.7)),B,0.2);draw(PT.shadow,M4.chain(M4.T(x,y,z),M4.S(r*2.5,1,r*2.0)),B,0.2);};
  for(const e of L){if(e.rise>0||e.state==="dead"&&e.dead>0.8)continue;one(e.x,e.z,(ETYPE[e.t]?ETYPE[e.t].r:0.35)*(e.sc||1)*1.15);}if(low&&PL.dead<=0)one(P.x,P.z,0.3);};
 window.__y16={qAct,qFin};
}
