// ================= yeni vuruş efektleri: çizgi film tarzı dolgun şekiller (kesik izi, vuruş yıldızı, yer çatlağı, kritik yazısı, uçan altınlar) =================
if(YZG&&KFX){
 const on=()=>KFX.on&&!KFX.er,ez=q=>1-Math.pow(1-q,3),cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=q=>q*q*(3-2*q);
 const A=1.15,WHT=[1,0.98,0.9],dk=(c,k)=>[c[0]*k,c[1]*k,c[2]*k],mx=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];
 const SWC=[[1,0.66,0.3],[1,0.6,0.26],[1,0.7,0.12],[0.5,0.82,1],[0.78,0.42,1],[0.36,0.6,1],[1,0.72,0.2]];
 const V=window.YVF={},CRK=[0.15,0.075,0.075];
 // ---- hilal kesik izi: ucu önde koşar, kuyruğu arkadan toplanır; koyu dış çizgi + renk + beyaz çekirdek ----
 V.hilal=(p,q,g)=>{const h=ez(cl(q/0.42)),t=sm(cl((q-0.22)/0.78)),S=p.sw,N=SETS.q===0?9:14;if(h-t<0.02)return;
  const cy=Math.cos(p.yaw),sy=Math.sin(p.yaw),ct=Math.cos(p.tilt),st=Math.sin(p.tilt),fw=[sy,0,cy],sd=[cy*ct,st,-sy*ct];
  const pt=(u,r)=>{const a=(u-0.5)*S*p.dir;const f=Math.cos(a)*r,s=Math.sin(a)*r;return[p.x+fw[0]*f+sd[0]*s,p.y+sd[1]*s,p.z+fw[2]*f+sd[2]*s];};
  const w=v=>p.w*Math.pow(Math.sin(Math.PI*Math.pow(cl(v),1.7)),0.75);
  const lay=(o0,i0,c)=>{for(let k=0;k<N;k++){const v0=k/N,v1=(k+1)/N,u0=t+(h-t)*v0,u1=t+(h-t)*v1,a=w(v0),b=w(v1);g.poly(pt(u0,p.R+o0*a),pt(u1,p.R+o0*b),pt(u1,p.R-i0*b),pt(u0,p.R-i0*a),c,A);}};
  lay(0.16,1.14,dk(p.c,0.24));lay(0.02,0.98,p.c);lay(-0.12,0.42,mx(p.c,WHT,0.88));};
 // ---- yaratığın üstünde tek kesik çizgi (iki ucu sivri) ----
 V.kes=(p,q,g)=>{const L=p.L*(0.5+0.5*ez(cl(q*3))),w=p.w*(1-q)*(1-q*0.3),c=[p.x-g.F[0]*0.9,p.y-g.F[1]*0.9,p.z-g.F[2]*0.9],a=Math.cos(p.r),b=Math.sin(p.r),X=[0,1,2].map(i=>g.R[i]*a+g.U[i]*b),Y=[0,1,2].map(i=>g.U[i]*a-g.R[i]*b);
  const o=(k,m)=>[c[0]+X[0]*k+Y[0]*m,c[1]+X[1]*k+Y[1]*m,c[2]+X[2]*k+Y[2]*m],d=(l,w2,col)=>g.poly(o(-l,0),o(0,w2),o(l,0),o(0,-w2),col,A);d(L*1.08,w+0.05*(1-q),dk(p.c,0.22));d(L,w*0.8,p.c);d(L*0.86,w*0.42,WHT);};
 // ---- vuruş yıldızı: sivri uçlu, hızla açılıp içeri çekilir ----
 V.yildiz=(p,q,g)=>{const n=p.n,s=p.s*(q<0.3?0.45+0.55*ez(q/0.3):1)*(q<0.3?1:Math.pow(1-(q-0.3)/0.7,0.7)),c=[p.x-g.F[0]*0.8,p.y-g.F[1]*0.8,p.z-g.F[2]*0.8];if(s<0.02)return;
  const at=(a,r)=>{const x=Math.cos(a)*r,y=Math.sin(a)*r;return[c[0]+g.R[0]*x+g.U[0]*y,c[1]+g.R[1]*x+g.U[1]*y,c[2]+g.R[2]*x+g.U[2]*y];},st=6.283/n;
  const lay=(k,ad,col)=>{for(let i=0;i<n;i++){const a=p.r+i*st,l=s*(i%2?0.72:1)*k+ad,m=s*0.36*k+ad*0.6;g.poly(c,at(a-st/2,m),at(a,l),at(a+st/2,m),col,A);}};
  lay(1,0.07,dk(p.c,0.22));lay(1,0,p.c);lay(0.6,0,WHT);};
 // ---- yer çatlağı: darbe yerinden dallanır, içi bir an parlar, sonra yavaşça kapanır ----
 V.catlak=(p,q,g)=>{const grw=ez(cl(p.t/0.13)),f=q<0.55?1:1-(q-0.55)/0.45,hot=cl(1-p.t/0.38),y=0.075;{const C=p.b.core,k=ez(cl(p.t/0.08))*(0.35+0.65*f),pt=(q,m)=>[p.x+Math.cos(q[0])*q[1]*k*m,y,p.z+Math.sin(q[0])*q[1]*k*m];for(let i=0;i<C.length;i+=2)g.poly([p.x,y,p.z],pt(C[(i+C.length-1)%C.length],1),pt(C[i],1),pt(C[i+1],1),CRK,A*0.95);}
  for(let L=0;L<2;L++){if(L&&hot<=0.02)break;for(const B of p.b){let d=0;for(let i=1;i<B.length;i++){const a=B[i-1],b=B[i],s0=(i-1)/(B.length-1),s1=i/(B.length-1);if(s0>grw)break;const k=cl((grw-s0)/(s1-s0)),e=[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k],dx=e[0]-a[0],dz=e[1]-a[1],l=Math.hypot(dx,dz)||1,nx=-dz/l,nz=dx/l;
    const m=L?0.5*hot:1,W=p.w*(B.w||1),w0=W*(1-s0*0.7)*f*m,w1=i===B.length-1?0:W*(1-s1*0.7)*f*m,yy=y+L*0.006;g.poly([p.x+a[0]+nx*w0,yy,p.z+a[1]+nz*w0],[p.x+e[0]+nx*w1,yy,p.z+e[1]+nz*w1],[p.x+e[0]-nx*w1,yy,p.z+e[1]-nz*w1],[p.x+a[0]-nx*w0,yy,p.z+a[1]-nz*w0],L?mx(p.c,WHT,0.25):CRK,L?A*Math.min(1,hot*1.6):A*0.95);}}}};
 // ---- şok halkası: yere yatık, kalın başlar incelerek açılır ----
 V.sok=(p,q,g)=>{const r=p.r0+(p.r1-p.r0)*ez(q),w=p.w*Math.pow(1-q,1.3),N=SETS.q===0?14:20;if(w<0.01)return;for(let k=0;k<N;k++){const a=k/N*6.2832,b=(k+1)/N*6.2832,P2=(an,R)=>[p.x+Math.cos(an)*R,0.09,p.z+Math.sin(an)*R];g.poly(P2(a,r),P2(b,r),P2(b,r-w),P2(a,r-w),p.c,A*cl((1-q)*2.2));}};
 // ---- toz topakları: yuvarlak, küçülerek kaybolur ----
 V.toz=(p,q,g)=>{const e=ez(q);for(let i=0;i<p.n;i++){const a=p.r+i/p.n*6.283,k=0.75+0.5*Math.abs(Math.sin(i*2.7+p.r)),d=p.d*(0.35+0.65*e)*k,s=p.s*k*(q<0.25?0.5+2*q:1-(q-0.25)/0.75);if(s>0.02)g.bb(p.x+Math.cos(a)*d,0.16+0.35*e*k,p.z+Math.sin(a)*d,s*1.9,KC.dot,p.c,A,0,1,1,0.1);}};
 // ---- altın: saçılır, yerde seker, sonra Arin'e uçar ----
 const cPos=p=>{const t=p.t,T=p.gt;if(t<T){const x=p.x+p.vx*Math.min(t,0.55),z=p.z+p.vz*Math.min(t,0.55);let y;if(t<p.f1)y=p.y+p.vy*t-9*t*t;else{const u=t-p.f1;y=0.16+Math.max(0,2.1*u-9*u*u);}return[x,Math.max(0.16,y),z];}
   const g=cl((t-T)/p.fl),k=g*g,x0=p.x+p.vx*0.55,z0=p.z+p.vz*0.55;return[x0+(P.x-x0)*k,0.16+(0.95-0.16)*k+Math.sin(g*3.14)*0.7,z0+(P.z-z0)*k];};
 V.para=(p,q,g)=>{const c=cPos(p),r=0.17*p.s*(p.t<0.1?p.t*10:1),sp=Math.cos(p.t*11+p.ph),sx=Math.max(0.16,Math.abs(sp)),o=[c[0]-g.F[0]*0.35,c[1]-g.F[1]*0.35,c[2]-g.F[2]*0.35];
  const at=(x,y)=>[o[0]+g.R[0]*x+g.U[0]*y,o[1]+g.R[1]*x+g.U[1]*y,o[2]+g.R[2]*x+g.U[2]*y],oct=(R,sX,col)=>{const v=i=>at(Math.cos(i*0.7854+0.3927)*R*sX,Math.sin(i*0.7854+0.3927)*R);g.poly(v(0),v(1),v(2),v(3),col,A);g.poly(v(0),v(3),v(4),v(7),col,A);g.poly(v(4),v(5),v(6),v(7),col,A);};
  oct(r+0.045,sx+0.12,[0.34,0.15,0.03]);oct(r,sx,[1,0.7,0.1]);if(sx>0.4)oct(r*0.6,sx,[1,0.88,0.38]);};
 // ---------------- kuranlar ----------------
 const put=o=>{o.yv=1;o.op=1;o.kp=1;if(FX.length<300)FX.push(o);};
 const col=()=>SWC[cl(WEAP.tier|0,0,6)];let sd=1;
 function crack(x,z,R,w,c){let k=0;for(let i=FX.length-1;i>=0;i--)if(FX[i].k==="catlak"&&++k>2)FX.splice(i,1);const b=[],n=R>1.3?9:7,a0=Math.random()*6.28,core=[];
  for(let i=0;i<n;i++){const a1=a0+i/n*6.283+(Math.random()-0.5)*0.3,L=R*(i%2?0.55+Math.random()*0.2:0.85+Math.random()*0.3),pt=[[0,0]],K=L>R*0.8?5:4;for(let j=1;j<=K;j++){const l=L*j/K,o=(j%2?1:-1)*L*(j===K?0.02:0.055)*(0.6+Math.random()*0.8);pt.push([Math.cos(a1)*l-Math.sin(a1)*o,Math.sin(a1)*l+Math.cos(a1)*o]);}b.push(pt);
   core.push([a1,R*(0.2+Math.random()*0.08)]);core.push([a1+3.1416/n,R*0.12]);
   if(i%2===0){const q=pt[2],a=a1+(Math.random()<0.5?-1:1)*0.7,l=L*0.3;const t=[[q[0],q[1]],[q[0]+Math.cos(a)*l*0.5,q[1]+Math.sin(a)*l*0.5],[q[0]+Math.cos(a+0.25)*l,q[1]+Math.sin(a+0.25)*l]];t.w=0.55;b.push(t);}}
  b.core=core;
  put({k:"catlak",x,z,y:0,b,w,c,t:0,life:R>1.3?1.9:1.2});}
 const SAND=[1,0.84,0.6];
 function clean(n){if(n>FX.length)return;const N=FX.splice(n);for(const p of N){if(!p.yv&&!p.dth&&(OLD[p.k]||(p.k==="sp"&&OC.has(p.c))))continue;FX.push(p);}}
 const mel=()=>on()&&(EQ==="sword"||EQ==="hammer");
 // eski ince izler kılıç ve çekiçte çizilmez; ölüm, ruh ve kademe özel güçleri kalır
 let inD=0;fxDeath=(o=>function(e){const n=FX.length;inD++;try{return o.apply(this,arguments);}finally{inD--;for(let i=n;i<FX.length;i++)FX[i].dth=1;if(on())coins(e);}})(fxDeath);
 const OLD={slash:1,thrust:1,ring:1,spark:1,pillar:1,seal:1},OC=new Set([KC.slash,KC.twirl,KC.arc,KC.dust,KC.dirt,KC.burst,KC.tw,KC.wob,KC.ring,KC.ring2,KC.cross,KC.glow,KC.star,KC.el,KC.magic,KC.gem,KC.hit,KC.hit2,KC.core]);
 // ikili/üçlü saldırı ve seri bitirişi gecikmeli çağırır: temizlik işlevin kendisinde
 const wrapC=o=>function(){if(!mel())return o.apply(this,arguments);const n=FX.length,r=o.apply(this,arguments);clean(n);return r;};hammerStrike=wrapC(hammerStrike);vfxHit=wrapC(vfxHit);cmbFinFX=wrapC(cmbFinFX);
 weapStrike=(o=>function(i){if(!on()||invOpen||(EQ!=="sword"&&EQ!=="hammer"))return o.apply(this,arguments);
  const B=BIGH(),n=FX.length,tg=PL.target,[dx,dz]=tdir(),yaw=Math.atan2(dx,dz),t=WEAP.tier|0,c=col(),px=P.x,pz=P.z,ok=tg&&tg.state!=="dead";const r=o.apply(this,arguments);
  clean(n);
  if(EQ==="sword"){sd=-sd;put({k:"hilal",x:px,y:0.85,z:pz,yaw,dir:sd,tilt:sd*(0.22+Math.random()*0.16),R:(B?2.15:1.75)+t*0.03,w:(B?0.62:0.42)+t*0.012,sw:B?3.7:2.7,c,t:0,life:B?0.36:0.27});
   if(B)put({k:"hilal",x:px,y:0.6,z:pz,yaw,dir:-sd,tilt:-sd*0.3,R:1.7+t*0.03,w:0.4,sw:3.2,c:mx(c,WHT,0.25),t:0,dl:0,life:0.44});
   if(ok)put({k:"kes",x:tg.x,y:0.75*(tg.sc||1),z:tg.z,r:sd*0.6+(Math.random()-0.5)*0.4,L:(B?1.15:0.8)*Math.min(1.6,tg.sc||1),w:B?0.15:0.1,c,t:0,life:0.2});}
  else{const self=t===2||t===3,x=self?px+dx*0.9:ok?tg.x:px+dx*1.2,z=self?pz+dz*0.9:ok?tg.z:pz+dz*1.2,E=mx(c,SAND,0.75);
   crack(x,z,B?1.75+t*0.06:1.0+t*0.03,B?0.17:0.12,c);put({k:"sok",x,z,y:0,r0:0.25,r1:B?2.5:1.45,w:B?0.5:0.3,c:E,t:0,life:B?0.42:0.3});put({k:"toz",x,z,y:0,n:B?9:6,d:B?1.9:1.15,s:B?0.3:0.2,r:Math.random()*6,c:[0.86,0.68,0.48],t:0,life:B?0.62:0.45});fxChunks(x,0.15,z,B?7:3,["#a8825c","#7d5a44","#d8b48a"],B?4:3,B?1.5:1.15);}
  return r;})(weapStrike);
 // vuruş yıldızı: yakın dövüş silahlarında parıltının yerine
 fxHit=(o=>function(e,crit){const n=FX.length;o.apply(this,arguments);if(!on()||EQ==="staff")return;const N=FX.splice(n);for(const p of N){if(p.k==="flash"||p.k==="ring"||(p.k==="sp"&&!p.yv)||(p.k==="spark"&&!crit&&Math.random()<0.6))continue;FX.push(p);}
  const dx=P.x-e.x,dz=P.z-e.z,l=Math.hypot(dx,dz)||1,r=(ETYPE[e.t].r||0.4)*0.6*(e.sc||1),c=crit?[1,0.56,0.12]:[1,0.84,0.36];put({k:"yildiz",x:e.x+dx/l*r,y:(crit?0.95:0.8)*Math.min(1.5,e.sc||1),z:e.z+dz/l*r,n:crit?10:8,s:crit?0.72:0.4,r:Math.random()*6,c,t:0,life:crit?0.3:0.19});})(fxHit);
 // boss alan vuruşu: mührün indiği yer çatlar, halka mührün kenarına kadar açılır
 fxEnemyStrike=(o=>function(e){const r=o.apply(this,arguments);if(on()&&e.aim&&(e.boss||e.tg||e.mid)){const A2=e.aim,c=e.tg?[0.8,0.36,1]:[1,0.42,0.16];crack(A2.x,A2.z,A2.r*0.92,A2.s?0.26:0.19,c);put({k:"sok",x:A2.x,z:A2.z,y:0,r0:0.3,r1:A2.r*1.05,w:A2.s?0.75:0.5,c:mx(c,SAND,0.6),t:0,life:A2.s?0.5:0.38});put({k:"toz",x:A2.x,z:A2.z,y:0,n:A2.s?14:9,d:A2.r*0.95,s:A2.s?0.4:0.3,r:Math.random()*6,c:[0.8,0.62,0.45],t:0,life:0.7});}return r;})(fxEnemyStrike);
 // ---------------- altınlar ----------------
 let last=0;window.__para=()=>performance.now()-last<60;
 function coins(e){if(ARN.on||!e)return;let have=0;for(const p of FX)if(p.k==="para")have++;const n=Math.min(e.boss||e.tg?14:e.mid?11:e.elite?6:3,26-have);if(n<=0)return;last=performance.now();
  const a0=Math.random()*6.28;for(let i=0;i<n;i++){const a=a0+i/n*6.283+Math.random()*0.5,v=1.1+Math.random()*(n>4?2.2:1.1),vy=4.2+Math.random()*1.6,y=0.7,f1=(vy+Math.sqrt(vy*vy+36*(y-0.16)))/18,gt=0.85+i*0.045;put({k:"para",x:e.x,y,z:e.z,vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy,f1,gt,fl:0.34,ph:Math.random()*6,s:e.boss||e.mid||e.tg?1.25:1,t:0,life:gt+0.34});}}
 updFX=(o=>function(dt){const L=[];for(const p of FX)if(p.k==="para"&&p.t+dt>=p.life)L.push(p);o(dt);if(L.length){if(window.__ses)window.__ses("altin",{v:0.85,r:1+Math.random()*0.12});spr(KC.star,P.x,1.05,P.z,0.3,0.62,0.18,{col:"255,214,90",kp:1});}})(updFX);
 // ---------------- hasar yazıları ----------------
 if(/[?&]dbg/.test(location.search))window.__FXL=()=>FX;
 window.YFLT=f=>{if(!f.num)return false;const s=toScreen([f.x+f.dx*f.t*0.6,f.y,f.z]);if(s[2]<0)return true;if(!f.yd){f.yd=1;const q=toScreen([P.x,1,P.z]),d=s[0]-q[0];if(Math.abs(d)>8)f.sd=d>0?1:-1;}if(f.big&&f.bg===undefined){let k=0;for(const o of FLOATS)if(o!==f&&o.big&&o.bg&&o.t<0.45)k++;f.bg=k?0:1;}const big=f.big,bz=f.bg?26:18,red=/^#(ff5a4a|e|f[0-4])/.test(f.col)&&/^-/.test(f.text),t=f.t;
  const x=s[0]+f.sd*((big?50:36)+20*ez(cl(t/0.35))),y=s[1]+6-(big?34:22)*ez(cl(t/0.5)),pop=t<0.09?0.5+t/0.09*(big?1.15:0.8):t<0.2?1+(big?0.65:0.3)*(1-(t-0.09)/0.11):1,z=Math.round((big?bz:15)*pop);
  oc.save();oc.globalAlpha=cl((1.05-t)*3.5);oc.translate(x,y);if(big)oc.rotate(-f.sd*0.12);oc.lineJoin="round";oc.font=`900 ${z}px system-ui`;
  if(big){oc.lineWidth=z*0.3;oc.strokeStyle="#4a0d08";oc.strokeText(f.text,0,z*0.05);const g=oc.createLinearGradient(0,-z*0.45,0,z*0.45);g.addColorStop(0,"#fff6b8");g.addColorStop(0.45,"#ffd02e");g.addColorStop(1,"#ff7a14");oc.fillStyle=g;}
  else{oc.lineWidth=z*0.28;oc.strokeStyle=red?"rgba(60,6,6,.95)":"rgba(28,14,16,.92)";oc.strokeText(f.text,0,0);oc.fillStyle=f.col;}
  oc.fillText(f.text,0,0);oc.restore();return true;};
}
