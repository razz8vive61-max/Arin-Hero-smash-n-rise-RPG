// ================= v13: Tanrıların Kulesi'nin içi (Blender, models/x/kule.glb): taş kat, büyü çemberi, ortada bekçi sahnesi, kırık sütunlar =================
const KMG=[45,135,225,315].map(a=>a*Math.PI/180);
propsSubmit=(o=>function(){o();if(!ZG.on)return;const m=SK.want("x/kule");if(!m)return;const[cx,cz]=zMid();if(!ZG.M)ZG.M=M4.T(cx,groundY(cx,cz),cz);SK.submitStatic(m,ZG.M,[0.85,0.85,0.9]);})(propsSubmit);
zGo=(o=>function(){SK.want("x/kule");return o();})(zGo);
updCombat=(o=>function(dt){o(dt);if(!ZG.on)return;ZG.kfx=(ZG.kfx||0)-dt;if(ZG.kfx>0)return;ZG.kfx=0.12;const[cx,cz]=zMid(),gy=groundY(cx,cz);
 for(const a of KMG){if(Math.random()<0.4)continue;spr(KC.flame,cx+Math.cos(a)*4.9+(Math.random()-0.5)*0.15,gy+1.15,cz-Math.sin(a)*4.9,0.38,0.12,0.5,{col:"190,120,255",vy:1.2,a:0.9,kp:1});}})(updCombat);
