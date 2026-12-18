// ================= v13: meteor — oyun tarzı: köşeli low-poly kaya, parlak kuyruk, dolan hedef dairesi, çizgi film çarpması =================
const MET=(()=>{const rk=hex("#5b4636"),rd=hex("#3d2e25"),lv=hex("#ff8a2a"),lv2=hex("#ffd26a");
 return part(mb=>{mb.smooth=false;
 // birbirine geçmiş köşeli parçalar: düzensiz kaya görünümü
 mb.sph(0,0,0,0.5,0.46,0.5,rk,3,5);mb.sph(0.16,0.12,0.1,0.38,0.34,0.36,rd,3,5);mb.sph(-0.14,-0.08,0.14,0.34,0.36,0.32,rk,3,5);mb.sph(0.04,-0.14,-0.18,0.32,0.3,0.3,rd,3,4);
 // lav çatlakları: parlayan küçük parçalar
 const sp=[[0.42,0.1,0.1],[-0.3,0.28,0.2],[0.1,-0.35,0.3],[-0.2,-0.2,-0.38],[0.25,0.32,-0.25],[0.0,0.45,0.05]];
 for(const[x,y,z]of sp){mb.sph(x,y,z,0.13,0.13,0.13,lv,2,4,1);}
 mb.sph(0,0,0,0.22,0.22,0.22,lv2,2,4,1);});})();
const MRK=[];// uçuştaki kayalar (çizim için)
metGo=function(tg){const c=fbCol(),x=tg.x,z=tg.z,R=2.3;const f={met:1,y0:7,x:x+0.8,y:7,z:z-5.5,tx:x,tz:z,tg:null,t:0,c,tier:WEAP.tier|0,dur:0.8,x0:x+0.8,z0:z-5.5,rx:Math.random()*6,rz:Math.random()*6};
 AFB.list.push(f);MRK.push(f);
 if(fbOk()){// hedef dairesi: dış halka sabit, içi meteor yaklaştıkça dolar
  spr(KC.ring2,x,0.07,z,R*1.02,R,f.dur,{m:"gr",col:"255,70,50",a:0.9,fi:20,h:0.95,kp:1});
  spr(KC.el,x,0.06,z,0.15,R*0.98,f.dur,{m:"gr",col:"255,60,40",a:0.55,fi:20,h:0.95,kp:1});
  spr(KC.rune,x,0.05,z,R*0.8,R*0.8,f.dur,{m:"gr",col:"255,120,80",a:0.35,vr:2.5,h:0.95});}};
metTrail=function(f,dt){// kalın, parlak çizgi film kuyruğu: kayanın arkasında uzanır
 let dx=f.tx-f.x0,dy=-(f.y0||7),dz=f.tz-f.z0;const l=Math.hypot(dx,dy,dz)||1;dx/=l;dy/=l;dz/=l;
 spr(KC.glow,f.x,f.y,f.z,1.5,1.6,0.06,{col:"255,140,50",a:0.8,pl:1.2});
 for(let k=1;k<=3;k++){const b=0.55*k;spr(KC.fire,f.x-dx*b,f.y-dy*b,f.z-dz*b,1.1-k*0.22,0.15,0.28,{col:k===1?"255,210,90":"255,110,30",a:1,rot:Math.random()*6,pl:0.3});}};
metImpact=function(f){const x=f.tx,z=f.tz,R=2.3;f.gone=1;const i=MRK.indexOf(f);if(i>=0)MRK.splice(i,1);
 for(const e of ENEMIES){if(e.state==="dead")continue;if(Math.hypot(e.x-x,e.z-z)<R+ETYPE[e.t].r){const crit=Math.random()<0.15+ST_crit();let dm=Math.round(staffDamage()*2.5*(0.9+Math.random()*0.2));if(crit)dm=Math.round(dm*ST_cm());damageEnemy(e,dm,crit,{nokb:true});e.slow=Math.max(e.slow||0,1.5);}}
 if(fbOk()){
  spr(KC.star,x,1.0,z,0.6,2.6,0.32,{col:"255,230,140",kp:1,rot:Math.random()*6});
  spr(KC.burst,x,0.9,z,0.5,2.2,0.3,{col:"255,140,40",kp:1,rot:Math.random()*6});
  spr(KC.ring,x,0.08,z,0.4,R*1.7,0.45,{m:"gr",col:"255,240,200",kp:1});
  spr(KC.ring,x,0.07,z,0.3,R*1.25,0.6,{m:"gr",col:"255,120,40",kp:1,dl:0.06});
  spr(KC.dirt,x,0.04,z,R*0.8,R*0.95,2.2,{m:"gr",col:"40,24,14",op:1,a:0.6,h:0.75,rot:Math.random()*6});
  for(let k=0;k<6;k++){const a=k/6*6.283+Math.random()*0.4,v=3.5+Math.random()*2;spr(KC.tw,x,0.7,z,0.25,0.45,0.35,{col:"255,210,120",vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:2,kp:1});}
  if(typeof fireK==="function")fireK(x,z,6,R*0.55,"255,120,30");}
 if(typeof fxChunks==="function")fxChunks(x,0.4,z,9,["#5b4636","#3d2e25","#ff8a2a"],4.6,1.4);
 SHAKE=Math.max(SHAKE,0.32);HITSTOP=Math.max(HITSTOP,0.08);vib(30);};
// kaya çizimi: sahnenin mesh listesine eklenir (arena ve kule dahil)
gateParts=(o=>function(){const r=o();for(let i=MRK.length-1;i>=0;i--){const f=MRK[i];if(f.gone||!AFB.list.includes(f)){MRK.splice(i,1);continue;}
 const s=1.15;r.push([MET,M4.chain(M4.T(f.x,f.y,f.z),M4.Ry(f.t*5+f.rx),M4.Rx(f.t*7+f.rz),M4.S(s,s,s)),[1.3,1.1,1]]);}return r;})(gateParts);
