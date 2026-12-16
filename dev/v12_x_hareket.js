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
