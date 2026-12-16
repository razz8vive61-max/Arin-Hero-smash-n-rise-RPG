// ================= v12: hareketler — koşarken vuruş, hedefe dönen gövde, vuruş arası akıcılık, toplanan hasar yazıları =================
P.hold=0;
const LEGS={w:0,t:0,yaw:0,set:null};
m3Hero=(function(o){return function(dt){const I=M3.hero,was=I.cur&&I.cur.name;
 if(P.atk>0)P.hold=0.16;else P.hold=Math.max(0,P.hold-dt);
 if(I.m&&!I.layer){const m=I.m;LEGS.set=null;
  I.layer=(m,T,R,S,sample,qn)=>{const w=LEGS.w;if(w<0.01)return;const run=m.anims.run;if(!run)return;
   if(!LEGS.set){const h=SK.node(m,"mixamorig:Hips");LEGS.hip=h;LEGS.set=[...SK.subtree(m,SK.node(m,"mixamorig:LeftUpLeg")),...SK.subtree(m,SK.node(m,"mixamorig:RightUpLeg")),h];}
   const T2=T.slice(),R2=R.slice(),S2=S.slice();sample(m,run,LEGS.t%run.dur,T2,R2,S2,1);
   for(const i of LEGS.set){const a=R[i];let b=R2[i];if(a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3]<0)b=b.map(x=>-x);R[i]=qn(a.map((x,k)=>x+(b[k]-x)*w));T[i]=T[i].map((x,k)=>x+(T2[i][k]-x)*w);}};
  // gövde, koşu yönünden bağımsız olarak hedefe döner
  I.pre=(G,m)=>{const w=LEGS.w,y=LEGS.yaw*w;if(Math.abs(y)<0.02)return;for(const[n,k]of[["Spine",0.4],["Spine1",0.35],["Spine2",0.25]]){const i=SK.node(m,"mixamorig:"+n);if(i===undefined)continue;const g=G[i];rotSubM(m,G,i,axisR([0,1,0],y*k),[g[12],g[13],g[14]]);}};}
 const on=P.moving&&P.atk>0&&PL.dead<=0;LEGS.w+=((on?1:0)-LEGS.w)*Math.min(1,dt*12);if(!on&&LEGS.w<0.02)LEGS.w=0;
 if(on&&I.cur&&(was==="run"||was==="walk")&&LEGS.w<0.5)LEGS.t=I.cur.t;LEGS.t+=dt*Math.max(0.5,P.spd/3.1);
 let ty=0;if(PL.target)ty=Math.max(-1.45,Math.min(1.45,angD(Math.atan2(PL.target.x-P.x,PL.target.z-P.z),P.yaw)));LEGS.yaw+=(ty-LEGS.yaw)*Math.min(1,dt*12);
 const r=o(dt);if(I.cur&&I.cur.name==="run"&&was!=="run"&&LEGS.w>0.2)I.cur.t=LEGS.t%I.cur.dur;return r;};})(m3Hero);
// ---- hasar yazıları: aynı yere kısa arayla inenler toplanır, ekranda en çok 7 sayı kalır ----
addFloat=(function(o){return function(x,y,z,text,col,big){const m=/^(\d+)(!?)$/.exec(String(text));if(!m)return o(x,y,z,text,col,big);const v=+m[1],dot=col!=="#ffffff"&&col!=="#ffd23a",win=dot?0.75:0.4;
 for(let k=FLOATS.length-1;k>=0;k--){const f=FLOATS[k];if(f.v===undefined||f.dot!==dot||f.t>win||Math.hypot(f.ox-x,f.oz-z)>0.7)continue;f.v+=v;f.cr=f.cr||!!m[2];f.big=f.big||!!big;if(m[2])f.col=col;f.text=dmT(f.v)+(f.cr?"!":"");f.t=Math.min(f.t,0.12);return;}
 o(x,y,z,dmT(v)+m[2],col,big);const f=FLOATS[FLOATS.length-1];f.v=v;f.cr=!!m[2];f.dot=dot;f.ox=x;f.oz=z;let n=0;for(let k=FLOATS.length-1;k>=0;k--)if(FLOATS[k].v!==undefined&&++n>7){FLOATS.splice(k,1);}};})(addFloat);
const dmT=v=>v<10000?String(v):fmtN(v);

// ---- joystick: merkez parmağı izler, yarım çekişte tam hız ----
function joyPt(x,y){const R=joyR(),F=R*0.75;let dx=x-joy.ox,dy=y-joy.oy,d=Math.hypot(dx,dy);
 if(d>F){joy.ox=x-dx/d*F;joy.oy=y-dy/d*F;dx*=F/d;dy*=F/d;d=F;}
 joy.kx=joy.ox+dx;joy.ky=joy.oy+dy;const m=d/R;if(m<0.07){joy.ix=joy.iy=0;return;}const v=Math.min(1,0.4+(m-0.07)/0.3*0.6);joy.ix=dx/d*v;joy.iy=dy/d*v;}
// ---- yürüme: Arin çekilen yöne hemen gider, gövdesi arkasından döner; köşelerden kayar ----
P.vx=P.vz=0;
function yuru(ix,iy,dt){const mag=Math.min(1,Math.hypot(ix,iy)),V=SPEED*ST_ms()*(window.PSL?PSL():1),k=1-Math.exp(-dt*(mag>0.01?28:20));
 P.vx+=(ix*V-P.vx)*k;P.vz+=(iy*V-P.vz)*k;if(mag<0.01&&Math.hypot(P.vx,P.vz)<0.08)P.vx=P.vz=0;
 let sp=Math.hypot(P.vx,P.vz);if(sp>V){P.vx*=V/sp;P.vz*=V/sp;sp=V;}P.spd=mag>0.01?Math.max(sp,mag*V*0.6):sp;P.moving=P.spd>0.12;
 if(mag>0.01)P.tYaw=Math.atan2(ix,iy);P.yaw+=angD(P.tYaw,P.yaw)*(1-Math.exp(-dt*(P.moving?17:10)));
 if(!P.moving){P.phase+=(Math.round(P.phase/Math.PI)*Math.PI-P.phase)*Math.min(1,dt*8);return;}
 const n=Math.max(1,Math.ceil(sp*dt/0.12)),h=dt/n;for(let i=0;i<n;i++){const dx=P.vx*h,dz=P.vz*h,st=sp*h,bx=Math.abs(dx)>1e-5&&!free(P.x+dx,P.z),bz=Math.abs(dz)>1e-5&&!free(P.x,P.z+dz);
  if(!bx)P.x+=dx;if(!bz&&free(P.x,P.z+dz))P.z+=dz;
  // engele dayanınca: yakındaki boşluğa doğru yumuşak kay
  const slide=(ax)=>{const a=ax?dx:dz,b=ax?dz:dx,s0=b>=0?1:-1;if(Math.abs(a)<st*0.45)return;for(const o of[0.2,0.4,0.6])for(const s of[s0,-s0]){const px=ax?P.x+Math.sign(a)*0.1:P.x+s*o,pz=ax?P.z+s*o:P.z+Math.sign(a)*0.1,mx=ax?0:s*Math.min(st*0.85,o),mz=ax?s*Math.min(st*0.85,o):0;
    if(free(px,pz)&&free(P.x+mx,P.z+mz)){P.x+=mx;P.z+=mz;return;}}};
  if(bx&&!(bz))slide(true);else if(bz&&!bx)slide(false);else if(bx&&bz){slide(Math.abs(dx)>=Math.abs(dz));}}
 P.phase+=dt*P.spd/0.78*Math.PI;}
