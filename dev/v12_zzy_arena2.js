// ================= Tanrıların Arenası: altıgen taş zemin, güneş mührü, taş duvar, sütunlar, tribün ve seyirciler, tanrı heykeli =================
// Arena açıkken haritanın geri kalanı çizilmez; yalnız bu sahne çizilir. Eski arena: arin_yz=0
if(YZG){
 const H=hex,T2=6.2832,RI=6.1,FR=5.25;// iç yarıçap, dövüş alanı yarıçapı
 // lig kademesine göre renkler (şimdilik taş arena; ahşap, obsidyen ve göksel sonra eklenecek)
 const PAL=[{seam:"#4a2c33",slab:["#8a6a5e","#7c5d55","#967568"],slabD:"#5e4340",seal:["#b89a7c","#a88a6e"],sealD:"#6a4038",tq:"#35e0cf",gold:"#ffc53d",wall:["#8f5a48","#7c4b3d"],wallD:"#5c362f",trim:"#c4a07e",trimD:"#947056",band:"#2a9c92",tier:["#855647","#73483e","#613c37","#4f302f"],tierT:["#a67a60","#916a56","#7c5a4c","#684a42"],stat:["#b98d6a","#9a7056","#7c5746"],dark:"#2a1620",wood:"#5c3a2c"}].map(o=>{const r={};for(const k in o)r[k]=Array.isArray(o[k])?o[k].map(H):H(o[k]);return r;});
 const BLU=[H("#2f66c8"),H("#234c98")],RED=[H("#c23a3a"),H("#93282e")],GLD=H("#ffd36a");
 let SC=null;
 function build(c){const mb=new MB();mb.smooth=false;const R=rng(77);
  const Q=(a,r,y)=>[Math.cos(a)*r,y,Math.sin(a)*r];
  // yay bloğu: a0-a1 açıları, r0-r1 yarıçap, y0-y1 yükseklik
  const arc=(a0,a1,r0,r1,y0,y1,top,inn,side,o={})=>{const m=[Math.cos((a0+a1)/2)*(r0+r1)/2,(y0+y1)/2,Math.sin((a0+a1)/2)*(r0+r1)/2];mb.quad(Q(a0,r0,y1),Q(a1,r0,y1),Q(a1,r1,y1),Q(a0,r1,y1),top,m,o.e||0);if(inn)mb.quad(Q(a0,r0,y0),Q(a1,r0,y0),Q(a1,r0,y1),Q(a0,r0,y1),inn,m,o.e||0);if(o.out)mb.quad(Q(a0,r1,y0),Q(a1,r1,y0),Q(a1,r1,y1),Q(a0,r1,y1),o.out,m);if(side){mb.quad(Q(a0,r0,y0),Q(a0,r1,y0),Q(a0,r1,y1),Q(a0,r0,y1),side,m);mb.quad(Q(a1,r0,y0),Q(a1,r1,y0),Q(a1,r1,y1),Q(a1,r0,y1),side,m);}};
  const flat=(P,y,col,e=0)=>{for(let i=1;i<P.length-1;i++)mb.tri([P[0][0],y,P[0][1]],[P[i][0],y,P[i][1]],[P[i+1][0],y,P[i+1][1]],col,null,e);};
  // ---- zemin: koyu derz üstünde altıgen döşeme ----
  for(let k=0;k<48;k++)mb.tri([0,0.004,0],Q(k/48*T2,RI+0.5,0.004),Q((k+1)/48*T2,RI+0.5,0.004),c.seam);
  const S=0.5,W=S*1.732,DZ=S*1.5;for(let j=-9;j<=9;j++)for(let i=-8;i<=8;i++){const x=(i+(j&1)*0.5)*W+(R()-0.5)*0.05,z=j*DZ+(R()-0.5)*0.05,d=Math.hypot(x,z);if(d<2.75||d>RI-0.55)continue;const cl=mulc(c.slab[Math.floor(R()*3)],(0.96+R()*0.1)*(1.04-0.3*Math.pow(d/RI,2))),y=0.035+R()*0.02,P=[];for(let k=0;k<6;k++){const a=(k+0.5)/6*T2+(R()-0.5)*0.12,q=S*(0.86+R()*0.08);P.push([x+Math.cos(a)*q,z+Math.sin(a)*q]);}
    flat(P,y,cl);for(let k=0;k<6;k++){const p=P[k],q=P[(k+1)%6];if(p[1]+q[1]>2*z)mb.quad([p[0],0,p[1]],[q[0],0,q[1]],[q[0],y,q[1]],[p[0],y,p[1]],mulc(cl,0.66),[x,0,z]);}
    if(R()<0.09){const g=0.17;for(const[a,b,e,f]of[[-0.7,-0.6,-0.45,0.7],[-0.1,-0.7,0.12,0.2],[0.45,-0.6,0.7,0.7],[-0.35,0.4,0.3,0.65]])flat([[x+a*g,z+b*g],[x+e*g,z+b*g],[x+e*g,z+f*g],[x+a*g,z+f*g]],y+0.008,mulc(c.tq,0.8),1);}}
  // kenar taşları
  for(let k=0;k<44;k++){const a=k/44*T2,b=(k+0.93)/44*T2,y=0.07+R()*0.02;arc(a,b,RI-0.5,RI-0.04,0,y,mulc(k%2?c.slab[2]:c.slab[0],0.8+R()*0.06),c.slabD,null);if(k%4===0)arc(a+0.04,b-0.04,RI-0.36,RI-0.2,y,y+0.01,mulc(c.tq,0.75),null,null,{e:1});}
  // ---- güneş mührü ----
  for(let k=0;k<32;k++){const a=k/32*T2,b=(k+0.95)/32*T2;arc(a,b,2.2,2.66,0,0.085,mulc(c.seal[k%2],0.86),mulc(c.sealD,0.9),null,{out:c.slabD});if(k%2===0){const m=(a+b)/2,u=0.035;for(const q of[-1,0,1])flat([[Math.cos(m+q*0.045-0.012)*2.32,Math.sin(m+q*0.045-0.012)*2.32],[Math.cos(m+q*0.045+0.012)*2.32,Math.sin(m+q*0.045+0.012)*2.32],[Math.cos(m+q*0.045+0.016)*(2.46+0.06*(q===0)),Math.sin(m+q*0.045+0.016)*(2.46+0.06*(q===0))],[Math.cos(m+q*0.045-0.016)*(2.46+0.06*(q===0)),Math.sin(m+q*0.045-0.016)*(2.46+0.06*(q===0))]],0.092,c.sealD);}}
  for(let k=0;k<48;k++)arc(k/48*T2,(k+1)/48*T2,2.07,2.18,0,0.075,mulc(c.tq,0.72),null,null,{e:1});
  for(let k=0;k<24;k++)arc(k/24*T2,(k+0.97)/24*T2,1.25,2.05,0,0.07,mulc(c.seal[k%2],1),null,null);
  for(let k=0;k<24;k++)arc(k/24*T2,(k+1)/24*T2,0,1.22,0,0.075,mulc(c.sealD,1.12),null,null);
  for(let k=0;k<16;k++){const a=k/16*T2,l=k%2?1.5:1.92,w=k%2?0.09:0.13;flat([[Math.cos(a-w)*0.72,Math.sin(a-w)*0.72],[Math.cos(a)*l,Math.sin(a)*l],[Math.cos(a+w)*0.72,Math.sin(a+w)*0.72]],0.086+(k%2)*0.003,k%2?mulc(c.gold,0.58):mulc(c.gold,0.74));}
  for(let k=0;k<28;k++){arc(k/28*T2,(k+1)/28*T2,0.6,0.74,0,0.094,mulc(c.sealD,0.8),null,null);arc(k/28*T2,(k+1)/28*T2,0,0.6,0,0.1,mulc(c.gold,k%2?0.66:0.7),null,null);}
  // ---- duvar: kuzey ve yanlar yüksek, güney (kameraya yakın) alçak ----
  const NS=60,hAt=a=>{const s=Math.sin(a);return s>0.25?0.34:1.18;};// s>0: güney
  for(let k=0;k<NS;k++){const a=k/NS*T2,b=(k+1)/NS*T2,m=(a+b)/2,h=hAt(m),gate=Math.abs(Math.sin(m))<0.13;if(gate)continue;const w=c.wall[k%2];arc(a,b,RI,RI+0.62,0,h,h>1?c.trim:mulc(c.trim,0.5),w,h>1&&Math.abs(Math.sin(m))<0.24?c.wallD:null);
   if(h>1){arc(a,b,RI-0.05,RI+0.02,0,0.2,c.trimD,c.trimD,null);arc(a,b,RI-0.04,RI+0.02,h-0.34,h-0.2,c.band,c.band,null);arc(a,b,RI-0.07,RI+0.66,h-0.05,h+0.07,c.trim,c.trimD,null);if(k%2){arc(a+0.02,b-0.02,RI-0.03,RI+0.24,h+0.07,h+0.27,mulc(c.trim,1.04),mulc(c.trimD,1.05),c.trimD,{out:c.trimD});}}
   else{arc(a,b,RI-0.05,RI+0.67,h-0.02,h+0.06,mulc(c.trim,0.5),mulc(c.trimD,0.6),null,{out:mulc(c.wallD,0.7)});}}
  // yan kapılar: solda mavi (sen), sağda kızıl (rakip)
  for(const s of[-1,1]){const X=s*(RI+0.35),t=s<0?BLU:RED;mb.bbox(X-0.42,0,-1.05,X+0.42,2.35,-0.68,0.05,c.trim,c.trimD);mb.bbox(X-0.42,0,0.68,X+0.42,2.35,1.05,0.05,c.trim,c.trimD);mb.bbox(X-0.46,2.1,-1.12,X+0.46,2.62,1.12,0.06,c.trim,c.wall[0],c.trimD);mb.box(X-0.47,2.26,-1.13,X+0.47,2.42,1.13,t[0],t[0],t[1]);mb.box(X-0.1,0,-0.7,X+0.1,2.15,0.7,c.dark,c.dark);
    for(let q=0;q<5;q++){const z=-0.54+q*0.27;mb.box(X-s*0.14-0.03,0,z-0.03,X-s*0.14+0.03,2.1,z+0.03,c.wood,c.wood);}for(const y of[0.7,1.4])mb.box(X-s*0.15-0.03,y,-0.66,X-s*0.15+0.03,y+0.07,0.66,c.wood,c.wood);mb.box(X-s*0.36-0.02,0.0,-0.68,X+s*0.3+0.02,0.05,0.68,mulc(t[1],0.9),t[1]);}
  // ---- tribün basamakları ----
  const TA=-Math.PI-0.16,TB=0.16,TN=46,ST=Math.PI/2;const tr=k=>RI+0.75+k*0.82,ty=k=>0.95+k*0.62;
  for(let q=0;q<4;q++)for(let k=0;k<TN;k++){const a=TA+(TB-TA)*k/TN,b=TA+(TB-TA)*(k+1)/TN,m=(a+b)/2;if(Math.abs(Math.sin(m))<0.17&&q<2)continue;const st=Math.abs(m+ST)<[0,0.26,0.24,0.22][q];if(st)continue;arc(a,b,tr(q)-0.1,tr(q)+0.82,0,ty(q),mulc(c.tierT[q],0.97+(k%3)*0.03),c.tier[q],k===0||k===TN-1||Math.abs(Math.sin(m))<0.24?c.tier[3]:null);}
  // üst sıra: kemerli koyu duvar
  for(let k=0;k<TN;k++){const a=TA+(TB-TA)*k/TN,b=TA+(TB-TA)*(k+1)/TN,m=(a+b)/2;if(Math.abs(m+ST)<0.2)continue;arc(a,b,tr(4)-0.05,tr(4)+0.5,0,ty(3)+1.15,mulc(c.tierT[3],0.9),k%2?mulc(c.tier[3],0.9):c.dark,null);arc(a,b,tr(4)-0.1,tr(4)+0.55,ty(3)+1.1,ty(3)+1.32,mulc(c.trimD,0.8),mulc(c.trimD,0.7),null);}
  // ---- sütunlar ----
  const col=(x,z,h,f)=>{mb.bbox(x-0.3,0,z-0.3,x+0.3,0.26,z+0.3,0.05,c.trim,c.trimD);mb.cyl(x,0.26,z,0.2,0.17,h-0.5,8,c.trim,false);mb.cyl(x,0.5,z,0.215,0.215,0.12,8,c.band,false);mb.cyl(x,h-0.5,z,0.21,0.21,0.1,8,c.band,false);mb.bbox(x-0.27,h-0.3,z-0.27,x+0.27,h,z+0.27,0.05,c.trim,c.trimD);if(f){mb.cyl(x,h,z,0.12,0.3,0.22,8,c.wood,true,0,H("#ff8a2a"));mb.cyl(x,h+0.2,z,0.24,0.2,0.05,8,H("#ffb347"),true,1,H("#ffb347"));}};
  const FL=[];for(const[d,f]of[[24,1],[47,0],[66,1],[114,1],[133,0],[156,1]]){const a=-d*Math.PI/180,x=Math.cos(a)*(RI+0.3),z=Math.sin(a)*(RI+0.3);col(x,z,2.75,f);if(f)FL.push([x,3.05,z]);}
  for(const s of[-1,1]){const a=0.62,x=s*Math.cos(a)*(RI+0.3),z=Math.sin(a)*(RI+0.3);mb.bbox(x-0.3,0,z-0.3,x+0.3,0.75,z+0.3,0.06,c.trim,c.trimD);mb.cyl(x,0.75,z,0.13,0.32,0.22,8,c.wood,true,1,H("#ffb347"));FL.push([x,1.05,z]);}
  // ---- sancaklar: duvarın iç yüzüne asılı ----
  for(const[d,t]of[[35.5,RED],[56.5,RED],[123.5,BLU],[144.5,BLU]]){const a=-d*Math.PI/180,w=0.075,r=RI-0.1,y0=1.86,y1=0.3,m=[0,1,0];mb.quad(Q(a-w,r,y0),Q(a+w,r,y0),Q(a+w,r,y1),Q(a-w,r,y1),t[0],[Math.cos(a)*9,1,Math.sin(a)*9]);mb.tri(Q(a-w,r,y1),Q(a+w,r,y1),Q(a,r,y1-0.24),t[1],[Math.cos(a)*9,1,Math.sin(a)*9]);const e=r-0.07;mb.quad(Q(a-w,e,y0-0.1),Q(a+w,e,y0-0.1),Q(a+w,e,y0-0.18),Q(a-w,e,y0-0.18),GLD,[Math.cos(a)*9,1,Math.sin(a)*9]);const s=0.3,cy=1.08;for(let k=0;k<8;k++){const q=k/8*T2,g=(u,l)=>Q(a+Math.cos(u)*l/r,e,cy+Math.sin(u)*l);mb.tri(g(q-0.3,s*0.45),g(q,s),g(q+0.3,s*0.45),GLD,[Math.cos(a)*9,1,Math.sin(a)*9]);mb.tri(g(q-0.4,s*0.5),g(q+0.4,s*0.5),g(q,0),GLD,[Math.cos(a)*9,1,Math.sin(a)*9]);}
    mb.xf(M4.chain(M4.T(...Q(a,r-0.03,1.9)),M4.Ry(-a-Math.PI/2)));mb.box(-0.6,-0.035,-0.035,0.6,0.035,0.035,c.wood,c.wood);mb.xf(null);}
  // ---- tanrı heykeli: kanatlı güneş önünde oturan taş dev ----
  {const z=-(RI+2.35),[A,B,D]=c.stat;mb.bbox(-1.75,0,z-0.9,1.75,1.75,z+1.05,0.1,c.trim,c.wall[0],c.trimD);mb.box(-1.77,1.28,z-0.92,1.77,1.45,z+1.07,c.band,c.band);mb.bbox(-1.2,1.75,z-0.8,1.2,2.0,z+0.9,0.08,A,B,D);
   // kanatlı güneş
   const wy=4.35,wz=z-0.55;for(const s of[-1,1])for(let k=0;k<6;k++){const x0=s*(0.7+k*0.42),x1=s*(1.1+k*0.42),t=1-k*0.07;mb.box(Math.min(x0,x1),wy-0.62*t+k*0.05,wz-0.08,Math.max(x0,x1)-0.03,wy+0.5*t+k*0.05,wz+0.08,k%2?mulc(c.gold,0.62):mulc(c.gold,0.74),k%2?mulc(c.gold,0.62):mulc(c.gold,0.74));}
   mb.xf(M4.chain(M4.T(0,wy,wz+0.02),M4.Rx(Math.PI/2)));mb.cyl(0,-0.12,0,1.12,1.12,0.24,18,mulc(c.gold,0.6),true,0,mulc(c.gold,0.86));mb.xf(null);for(let k=0;k<12;k++){const a=k/12*T2;mb.tri([Math.cos(a-0.12)*1.1,wy+Math.sin(a-0.12)*1.1,wz],[Math.cos(a)*1.5,wy+Math.sin(a)*1.5,wz],[Math.cos(a+0.12)*1.1,wy+Math.sin(a+0.12)*1.1,wz],mulc(c.gold,0.8),[0,wy,wz-3]);}
   // beden, sakal, baş, boynuzlu taç
   mb.bbox(-0.95,2.0,z-0.45,0.95,2.75,z+0.75,0.12,A,B,D);mb.bbox(-0.78,2.6,z-0.4,0.78,3.75,z+0.3,0.14,A,B,D);for(const s of[-1,1]){mb.bbox(s*1.0-0.26,2.55,z-0.34,s*1.0+0.26,3.72,z+0.28,0.1,A,B,D);mb.bbox(s*0.9-0.22,2.55,z,s*0.9+0.22,2.92,z+0.95,0.08,A,B,D);mb.sph(s*1.0,3.62,z-0.03,0.34,0.26,0.34,A,4,7);}
   for(let k=0;k<4;k++)mb.box(-0.6,2.14+k*0.15,z+0.755,0.6,2.2+k*0.15,z+0.79,D,D);mb.box(-0.8,2.92,z+0.3,0.8,3.06,z+0.36,mulc(c.gold,0.8),mulc(c.gold,0.7));
   mb.bbox(-0.44,3.75,z-0.3,0.44,4.62,z+0.36,0.12,A,B,D);mb.bbox(-0.4,3.12,z+0.24,0.4,3.98,z+0.52,0.08,D,D,D);for(let k=0;k<4;k++)mb.box(-0.4,3.24+k*0.18,z+0.52,0.4,3.31+k*0.18,z+0.55,B,B);
   for(const s of[-1,1]){mb.box(s*0.2-0.1,4.24,z+0.33,s*0.2+0.1,4.34,z+0.385,c.tq,c.tq,null,1);mb.box(s*0.2-0.14,4.37,z+0.34,s*0.2+0.14,4.44,z+0.42,D,D);}mb.bbox(-0.08,4.04,z+0.34,0.08,4.34,z+0.47,0.03,A,A,B);
   mb.cyl(0,4.6,z,0.5,0.4,0.55,10,mulc(c.gold,0.82),true,0,mulc(c.gold,0.95));for(let k=0;k<3;k++)for(const s of[-1,1]){const y=4.68+k*0.16,r=0.52-k*0.05;mb.tri([s*r*0.7,y,z+0.36],[s*(r+0.2),y+0.2,z+0.2],[s*r*0.85,y+0.12,z+0.3],c.trim,[0,y,z-2]);}mb.sph(0,5.22,z,0.2,0.16,0.2,c.tq,4,7,1);
   // elinde asa ve halka
   for(const s of[-1,1]){if(s>0){mb.cyl(s*1.0,1.9,z+1.0,0.07,0.07,2.5,6,mulc(c.gold,0.75));mb.sph(s*1.0,4.45,z+1.0,0.18,0.22,0.18,c.tq,4,7,1);}else mb.cyl(s*0.95,2.92,z+0.72,0.2,0.2,0.26,8,mulc(c.gold,0.85),true,0,c.tq);}
   for(const s of[-1,1]){mb.bbox(s*1.45-0.24,1.75,z+0.6,s*1.45+0.24,2.0,z+1.02,0.05,c.trim,c.trimD);mb.cyl(s*1.45,2.0,z+0.8,0.14,0.32,0.24,8,c.wood,true,1,H("#ffb347"));FL.push([s*1.45,2.3,z+0.8]);}}
  // dış karanlık zemin
  for(let k=0;k<24;k++)mb.quad(Q(k/24*T2,RI+0.5,-0.02),Q((k+1)/24*T2,RI+0.5,-0.02),Q((k+1)/24*T2,26,-0.02),Q(k/24*T2,26,-0.02),mulc(c.seam,0.55));
  // ---- seyirciler: dört gruba ayrılır, her grup kendi ritminde zıplar ----
  const G=[0,1,2,3].map(()=>{const m=new MB();m.smooth=false;return m;}),CL=["#c9583c","#2f8f8a","#d9a94a","#7a4a8c","#3a62a8","#e2cfa6","#a13c52","#5c8a4a"].map(H),SKN=["#c98a62","#a86c48","#e0aa80","#8a5436"].map(H),HR=["#2a1a18","#4a2c1e","#1c1416"].map(H);let np=0;
  const man=(m,x,y,z,s,up)=>{const cl=mulc(CL[Math.floor(R()*8)],0.72+R()*0.22),sk=mulc(SKN[Math.floor(R()*4)],0.92),hr=HR[Math.floor(R()*3)];m.cyl(x,y-0.12,z,0.2*s,0.13*s,0.5*s,5,cl,false);m.cyl(x,y+0.36*s,z,0.105*s,0.12*s,0.17*s,5,sk,false);m.cyl(x,y+0.5*s,z,0.135*s,0.09*s,0.09*s,5,hr);
   if(up)for(const q of[-1,1]){const X=x+q*0.17*s,Y=y+0.3*s,o=[x,Y,z-1];m.quad([X,Y,z+0.02],[X+q*0.07*s,Y,z+0.02],[X+q*0.13*s,Y+0.42*s,z+0.02],[X+q*0.06*s,Y+0.42*s,z+0.02],sk,o);}np++;};
  for(let q=0;q<4;q++){const r=tr(q)+0.38,n=Math.floor((TB-TA)*r/0.44);for(let k=0;k<n;k++){const a=TA+0.05+(TB-TA-0.1)*(k+0.5)/n+(R()-0.5)*0.02;if(Math.abs(a+ST)<[0.3,0.27,0.25,0.23][q])continue;if(Math.abs(Math.sin(a))<0.2&&q<2)continue;if(R()<0.07)continue;const g=Math.floor(R()*4);man(G[g],Math.cos(a)*r,ty(q),Math.sin(a)*r,1.05+R()*0.2,R()<0.34);}}
  // güneyde sırtı dönük birkaç koyu silüet
  for(const x of[-3.9,-3.3,-2.6,2.7,3.4,4.0]){const m=G[Math.floor(R()*4)],z=Math.sqrt(Math.max(0,(RI+1.25)**2-x*x)),cl=mulc(H("#3a2230"),0.9);m.cyl(x,-0.1,z,0.24,0.15,0.62,5,cl,false);m.cyl(x,0.48,z,0.12,0.14,0.2,5,mulc(cl,1.3),false);m.cyl(x,0.66,z,0.15,0.1,0.1,5,mulc(cl,0.7));}
  return{mesh:upload(mb),crowd:G.map(upload),fire:FL,tri:(mb.d.length+G.reduce((a,m)=>a+m.d.length,0))/30,np};}
 // dövüşürken yalnız can çubukları, AUTO ve çıkış kalır
 {const c=document.createElement("style");c.textContent=`body.arn:not(.uopen) #hband,body.arn:not(.uopen) #top,body.arn:not(.uopen) #bbar,body.arn:not(.uopen) #dbtn,body.arn:not(.uopen) #cur,body.arn:not(.uopen) #menubtn,body.arn:not(.uopen) #pkbar,body.arn:not(.uopen) #loc{visibility:hidden!important;pointer-events:none!important}body.arn:not(.uopen) #bbar *,body.arn:not(.uopen) #top *,body.arn:not(.uopen) #cur *,body.arn:not(.uopen) #pkbar *,body.arn:not(.uopen) #dbtn *{visibility:hidden!important}body.arn #ahud{top:calc(env(safe-area-inset-top,0px) + 10px)}body.arn #abtn{bottom:calc(env(safe-area-inset-bottom,0px) + 22px)}`;document.head.appendChild(c);}
 // dövüş bitince ekran kararana kadar sahne ve sade görünüm kalır
 let HOLD=0;aEnd=(o=>function(){const w=ARN.on;if(w)HOLD=performance.now()+400;o.apply(this,arguments);if(w){document.body.classList.add("arn");setTimeout(()=>{if(!ARN.on)document.body.classList.remove("arn");},410);}})(aEnd);
 const on=()=>(ARN.on||performance.now()<HOLD)&&MAP;const get=()=>SC||(SC=build(PAL[0]));window.__arena2=()=>SC&&{tri:SC.tri,np:SC.np};
 aGo=(o=>function(op){try{get();}catch(e){console.warn("arena",e);}HYPE=0;HEAT=0;return o(op);})(aGo);
 // ---- sahne: haritanın parçaları yerine yalnız arena ----
 let HYPE=0,HEAT=0,CXY=null,fT=0,cT=0;
 const O={mesh:null,fx:null,cx:0,cz:0};const isl=m=>m;// arena kendi merkezine göre kurulur, çizerken kaydırılır
 visibleChunks=(o=>function(){return on()?[]:o.apply(this,arguments);})(visibleChunks);
 gateParts=(o=>function(){const r=o();if(!on())return r;const s=get(),[cx,cz]=zMid(),gy=groundY(cx,cz),t=performance.now()/1000,out=[[s.mesh,M4.T(cx,gy,cz),[1,1,1]]];
  s.crowd.forEach((m,i)=>{const w=3.1+i*0.55,h=(0.035+0.26*HYPE)*Math.abs(Math.sin(t*(w+HYPE*3.2)+i*1.7));out.push([m,M4.T(cx,gy+h,cz),[1,1,1]]);});return out;})(gateParts);
 const EV={sky:H("#1a1020"),skyL:[0.66,0.54,0.84],gnd:[0.46,0.28,0.30],sun:[1.10,0.88,0.66],amb:0.52,torch:0.2,light:nrm([0.42,0.80,0.52]),tint:[1,1,1]};
 updRegion=(o=>function(dt){o(dt);if(on())ENV=Object.assign({},ENV,EV);})(updRegion);
 // kamera: iki dövüşçünün ortası ile arenanın ortası arasında durur, biraz geriden bakar
 let CM=1;camZ=(o=>function(){const t=on()?1.22:1;CM+=(t-CM)*Math.min(1,(dtLast||0.016)*(on()?3:20));return o()*CM;})(camZ);
 update=(o=>function(dt){o(dt);if(!on()){CXY=null;return;}const[cx,cz]=zMid(),e=ARN.e;
  // dövüş alanının dışına taşma yok
  for(const q of[P,e]){if(!q)continue;const dx=q.x-cx,dz=q.z-cz,d=Math.hypot(dx,dz);if(d>FR){q.x=cx+dx/d*FR;q.z=cz+dz/d*FR;}}
  const mx=e?(P.x+e.x)/2:P.x,mz=e?(P.z+e.z)/2:P.z,tx=cx+(mx-cx)*0.6,tz=cz+(mz-cz)*0.6-1.25;if(!CXY)CXY=[tx,tz];const k=Math.min(1,dt*3);CXY[0]+=(tx-CXY[0])*k;CXY[1]+=(tz-CXY[1])*k;cam.x=CXY[0];cam.z=CXY[1];
  HYPE=Math.max(ARN.wait?0.25:0,HYPE-dt*0.55);if(ARN.res&&ARN.res.win)HYPE=1;
  const hot=e&&!ARN.wait?1-Math.min(PL.hp/PL.hpMax,e.hp/e.hpMax):0;HEAT+=(hot-HEAT)*Math.min(1,dt*1.5);
  fT-=dt;if(fT<=0&&SC){fT=0.11;const gy=groundY(cx,cz);for(const f of SC.fire){if(Math.random()<0.4)continue;spr(KC.flame,cx+f[0]+(Math.random()-0.5)*0.12,gy+f[1],cz+f[2],0.4,0.14,0.5,{col:"255,150,60",vy:1.25,a:0.95,kp:1});}
   // mührün çizgileri dövüş kızıştıkça parlar
   if(HEAT>0.12)spr(KC.ring,cx,gy+0.11,cz,3.5,3.55,0.5,{m:"gr",col:"53,224,207",a:0.35+0.65*HEAT,h:0.4});}
  cT-=dt;})(update);
 window.__hype=(v,snd)=>{if(!on())return;HYPE=Math.max(HYPE,v);if(snd&&window.__ses&&cT<=0){cT=2.2;window.__ses("tezahurat",{v:0.6+0.5*v});}};
 damageEnemy=(o=>function(e,a,crit,op){const h=e&&e.rv?e.hp:0,r=o.apply(this,arguments);if(e&&e.rv&&!(op&&op.dot)){const f=(h-e.hp)/e.hpMax;if(crit||f>0.06)__hype(crit?0.8:0.6,crit);}return r;})(damageEnemy);
 damagePlayer=(o=>function(){const h=PL.hp,r=o.apply(this,arguments);if(on()&&h-PL.hp>PL.hpMax*0.05)__hype(0.55,false);return r;})(damagePlayer);
 aFinish=(o=>function(w,y){const b=ARN.res;o(w,y);if(!b&&ARN.res){cT=0;__hype(1,true);}})(aFinish);
 aSpawn=(o=>function(){const r=o.apply(this,arguments);cT=0;__hype(0.9,true);return r;})(aSpawn);
}
