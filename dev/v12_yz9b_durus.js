// ================= v12: vitrin duruşu — Arin rahat ve dengeli ayakta durur (yalnız Kahraman ekranı; oyun içi duruşlar aynı) =================
// w: bileğin göğse göre yeri (x: Arin'in solu, y: yukarı, z: ileri), a: silahın yönü, f: elin yönü, pole: dirseğin baktığı yön
const VD={
 free:{w:[-0.185,-0.155,0.03],a:[0.25,0.1,1],f:[-0.12,-1,0.12],pole:[-0.55,0,-1]},
 sword:{w:[-0.215,-0.14,0.05],a:[-0.55,-0.62,0.55],f:[-0.1,-0.8,-0.6],pole:[-0.6,0,-1]},
 hammer:{w:[-0.215,-0.15,0.07],a:[-0.42,-0.78,0.5],f:[-0.3,-0.35,-0.7],pole:[-0.7,0,-1]},
 dagger:{w:[-0.2,-0.145,0.06],a:[-0.35,-0.6,0.75],f:[-0.1,-0.9,-0.4],pole:[-0.6,0,-1]},
 staff:{w:[-0.245,-0.095,0.1],a:[-0.02,1,0.02],f:[-0.1,0,1],pole:[-0.6,-0.6,-0.6]},
 bow:{w:[-0.205,-0.15,0.05],a:[0,1,0.12],f:[-0.3,-0.35,1],pole:[-0.6,0,-1]},
};
{const mir=c=>{const m=v=>[-v[0],v[1],v[2]];return{w:m(c.w),a:m(c.a),f:m(c.f),pole:m(c.pole)};},K=["w","a","f","pole"],RLX={a:[0.42,0.5,0.34],thumb:[0.16,0.12,0.06],palm:0.02,along:0.8};
 const T={Right:null,Left:null},FP={};let vt=0,ky=0,ALL=null,AM=null;
 const pt=(G,i)=>[G[i][12],G[i][13],G[i][14]],mv=(m,G,i,d)=>{for(const k of SK.subtree(m,i)){const g=G[k];g[12]+=d[0];g[13]+=d[1];g[14]+=d[2];}},rt=(m,G,i,ax,an)=>rotSubM(m,G,i,axisR(nz(ax),an),pt(G,i));
 // iki kemikli bacak: ayak yerinde kalır, diz öne bakar
 function leg(m,G,sd,to,yaw,keep){const id=n=>SK.node(m,"mixamorig:"+sd+n),A=id("UpLeg"),B=id("Leg"),C=id("Foot"),S=pt(G,A),E=pt(G,B),W=pt(G,C),a=v3.len(v3.sub(E,S)),b=v3.len(v3.sub(W,E));let d=v3.sub(to,S),l=v3.len(d);const mx=(a+b)*0.998;if(l>mx){d=v3.sc(d,mx/l);l=mx;}
  const u=v3.sc(d,1/l),x=(a*a-b*b+l*l)/(2*l),h=Math.sqrt(Math.max(0,a*a-x*x));let p=[Math.sin(yaw),0,Math.cos(yaw)];p=nz(v3.sub(p,v3.sc(u,v3.dot(p,u))));const E2=v3.add(S,v3.add(v3.sc(u,x),v3.sc(p,h)));
  rotSubM(m,G,A,rotBetween(v3.sub(E,S),v3.sub(E2,S)),S);const E1=pt(G,B);rotSubM(m,G,B,rotBetween(v3.sub(pt(G,C),E1),v3.sub(v3.add(S,d),E1)),E1);
  const Z=pt(G,C);for(const[k,g]of keep)G[k].set(g);const o=pt(G,C);mv(m,G,C,v3.sub(Z,o));rt(m,G,C,[0,1,0],yaw-(sd==="Left"?0.3:-0.36));}
 function stand(G,m){const id=n=>SK.node(m,"mixamorig:"+n),sn=Math.sin(vt*1.75),sl=Math.sin(vt*0.62),S=VD.st||{hx:-0.012,tilt:0.045,drop:0.004};
  const keep={};for(const sd of["Left","Right"])keep[sd]=SK.subtree(m,id(sd+"Foot")).map(k=>[k,Float32Array.from(G[k])]);
  const s=EQ==="bow"&&HASW()?-1:1;// ağırlık silah tarafındaki bacakta
  mv(m,G,id("Hips"),[S.hx*s+sl*0.0025,-S.drop+sn*0.0006,0]);rt(m,G,id("Hips"),[0,0,1],-S.tilt*s);
  rt(m,G,id("Spine"),[0,0,1],S.tilt*1.5*s);rt(m,G,id("Spine1"),[1,0,0],-0.03-sn*0.008);rt(m,G,id("Spine2"),[0,0,1],-S.tilt*0.2*s);
  for(const sd of["Left","Right"])rt(m,G,id(sd+"Shoulder"),[0,0,1],(sd==="Left"?-1:1)*(0.06-sn*0.014));
  leg(m,G,"Right",s>0?[-0.088,0.055,-0.03]:[-0.112,0.055,0.012],s>0?-0.3:-0.52,keep.Right);leg(m,G,"Left",s>0?[0.112,0.055,0.012]:[0.088,0.055,-0.03],s>0?0.52:0.3,keep.Left);
  rt(m,G,id("Neck"),[0,1,0],ky*0.4);rt(m,G,id("Head"),[0,1,0],ky*0.5);rt(m,G,id("Head"),[0,0,1],0.03*s);rt(m,G,id("Head"),[1,0,0],0.02+sn*0.006);
  for(const sd of["Right","Left"])if(T[sd])carryApply(M3.hero,G,{side:sd,w:[T[sd].w[0],T[sd].w[1]+sn*0.0022,T[sd].w[2]],a:T[sd].a,f:T[sd].f,pole:T[sd].pole},1,1);
  const F=Object.assign({},FIST);for(const sd of["Right","Left"]){const on=HASW()&&(EQ==="dagger"||(EQ==="bow")===(sd==="Left"));Object.assign(FIST,on?F:RLX);(FP[sd]||(FP[sd]=(()=>{const q={m};m3FistSetup(q,sd);return q.post;})()))(G);}Object.assign(FIST,F);}
 m3Hero=(o=>function(dt){const r=o(dt),I=M3.hero;if(!r||!invOpen||!I.m){T.Right=T.Left=null;return r;}
  if(AM!==I.m){AM=I.m;ALL=I.m.nodes.map((n,i)=>i);FP.Right=FP.Left=null;}
  vt+=dt;const w=HASW()&&VD[EQ]?VD[EQ]:VD.free,k=Math.min(1,dt*11),L=EQ==="bow"&&HASW();
  for(const sd of["Right","Left"]){const c=(sd==="Right")!==L||(EQ==="dagger"&&HASW())?w:VD.free,g=sd==="Right"?c:mir(c);if(!T[sd])T[sd]={w:g.w.slice(),a:g.a.slice(),f:g.f.slice(),pole:g.pole.slice()};else for(const q of K)T[sd][q]=v3.lerp(T[sd][q],g[q],k);}
  const a=Math.atan2(Math.sin(HERO.a),Math.cos(HERO.a)),ty=Math.abs(a)>1.5?0:Math.max(-0.55,Math.min(0.55,a));ky+=(ty-ky)*Math.min(1,dt*5);
  const p=I.post,q=I.rest;I.post=stand;I.rest=ALL;try{SK.pose(I);}finally{I.post=p;I.rest=q;}return r;})(m3Hero);}
