// ================= v12: AUTO yol bulur — duvarın, taşın, suyun ve kapalı kapının çevresinden dolaşır =================
// Arin'in çevresindeki yürünebilir kareler bir kez taranır: hem hedefler gerçek yürüme uzaklığına göre seçilir hem yol çıkar.
const AYR=24,AYS=2*AYR+1,AYD=new Int16Array(AYS*AYS),AYP=new Int32Array(AYS*AYS),AYQ=new Int32Array(AYS*AYS),AY={ox:0,oz:0,t:-1e9,path:null,i:0,tx:0,tz:0,left:0,stuck:0,hits:0};
const AY8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
function ayScan(){const sx=Math.floor(P.x),sz=Math.floor(P.z),ok=(x,z)=>free(x+0.5,z+0.5);AY.ox=sx-AYR;AY.oz=sz-AYR;AYD.fill(-1);let h=0,e=0;const s0=AYR*AYS+AYR;AYD[s0]=0;AYP[s0]=s0;AYQ[e++]=s0;const W=new Int8Array(AYS*AYS),w=(x,z)=>{if(x<0||z<0||x>=AYS||z>=AYS)return false;const k=z*AYS+x;if(!W[k])W[k]=ok(AY.ox+x,AY.oz+z)?1:2;return W[k]===1;};
 while(h<e){const k=AYQ[h++],x=k%AYS,z=(k/AYS)|0;for(const[dx,dz]of AY8){if(!w(x+dx,z+dz))continue;const n=(z+dz)*AYS+x+dx;if(AYD[n]>=0||(dx&&dz&&(!w(x+dx,z)||!w(x,z+dz))))continue;AYD[n]=AYD[k]+1;AYP[n]=k;AYQ[e++]=n;}}AY.t=performance.now();}
// hedefe en yakın ulaşılabilir kare (hedef duvar dibindeyse komşu kareler denenir)
function ayCell(tx,tz,rg){const cx=Math.floor(tx)-AY.ox,cz=Math.floor(tz)-AY.oz,R=Math.max(1,Math.min(6,Math.ceil(rg)));let b=-1,bs=1e9;for(let z=cz-R;z<=cz+R;z++)for(let x=cx-R;x<=cx+R;x++){if(x<0||z<0||x>=AYS||z>=AYS)continue;const k=z*AYS+x;if(AYD[k]<0)continue;const d=Math.hypot(AY.ox+x+0.5-tx,AY.oz+z+0.5-tz);if(d>Math.max(rg,0.8))continue;const s=AYD[k]+d*0.3;if(s<bs){bs=s;b=k;}}return b;}
function ayPath(k){const o=[],s0=AYR*AYS+AYR;while(k!==s0){o.push([AY.ox+k%AYS+0.5,AY.oz+((k/AYS)|0)+0.5]);k=AYP[k];}return o.reverse();}
// bir noktaya yürü: görüş açıksa düz, değilse yoldan; null = varılamıyor
function ayGo(tx,tz,rg,dt){const d=Math.hypot(tx-P.x,tz-P.z)||1;if(AY.hits<=0&&LOSW(P.x,P.z,tx,tz)){AY.path=null;return[(tx-P.x)/d,(tz-P.z)/d];}
 AY.left-=dt;if(!AY.path||AY.left<=0||Math.hypot(tx-AY.tx,tz-AY.tz)>1.5){ayScan();const c=ayCell(tx,tz,rg);if(c<0)return null;AY.path=ayPath(c);AY.i=0;AY.tx=tx;AY.tz=tz;AY.left=0.7;}
 const p=AY.path;while(AY.i<p.length&&Math.hypot(p[AY.i][0]-P.x,p[AY.i][1]-P.z)<0.35)AY.i++;if(AY.i>=p.length){AY.path=null;return d>0.3&&LOSW(P.x,P.z,tx,tz)?[(tx-P.x)/d,(tz-P.z)/d]:[0,0];}
 let j=AY.i;if(AY.hits<=0)for(let a=Math.min(p.length-1,AY.i+8);a>AY.i;a--)if(LOSW(P.x,P.z,p[a][0],p[a][1])){j=a;break;}
 const dx=p[j][0]-P.x,dz=p[j][1]-P.z,l=Math.hypot(dx,dz)||1;return[dx/l,dz/l];}
autoSteer=(o=>function(dt,lock){
 if(NAV.on||joy.on||!AUTO.on||lock||!HASW()||AUTO.idle<2||keys.w||keys.a||keys.s||keys.d||keys.arrowup||keys.arrowdown||keys.arrowleft||keys.arrowright){AY.path=null;AY.stuck=0;return o(dt,lock);}
 const now=performance.now(),still=()=>{AY.stuck=0;AY.path=null;AUTO.lx=P.x;AUTO.lz=P.z;return null;};
 // yürümek isteyip yürüyemiyorsa: önce kare kare yol, hâlâ olmuyorsa başka hedef
 const go=(tx,tz,rg)=>{const mv=Math.hypot(P.x-AUTO.lx,P.z-AUTO.lz);AUTO.lx=P.x;AUTO.lz=P.z;AY.stuck=mv<SPEED*dt*0.25?AY.stuck+dt:Math.max(0,AY.stuck-dt*2);AY.hits=Math.max(0,AY.hits-dt);if(AY.stuck>0.25&&AY.hits<=0){AY.hits=1.2;AY.path=null;}if(AY.stuck>1){AY.stuck=0;AY.hits=0;AY.path=null;return null;}return ayGo(tx,tz,rg,dt);};
 const home=()=>{if(Math.hypot(AUTO.ax-P.x,AUTO.az-P.z)<=1.5)return still();const a=go(AUTO.ax,AUTO.az,1.5);if(!a){AUTO.ax=P.x;AUTO.az=P.z;return still();}return a;};
 AUTO.rest=false;
 const B=window.BIGF?BIGF():null;if(B&&AUTO.tg!==B){AUTO.tg=B;AY.path=null;AY.stuck=0;}
 const ok=e=>e&&e===B||e&&e.state!=="dead"&&e.state!=="ret2"&&!(e.rise>0)&&!e.boss&&!e.tg&&!e.mid&&Math.hypot(e.x-AUTO.ax,e.z-AUTO.az)<(window.AUTOR?AUTOR():10)&&(!window.AUTOK||AUTOK(e))&&!((AUTO.bl.get(e)||0)>now),rng=e=>curAtk().range+ETYPE[e.t].r-0.35;
 if(!ok(AUTO.tg)){AUTO.tg=null;AY.path=null;AY.stuck=0;const C=ENEMIES.filter(ok);if(C.length){let bd=1e9;for(const e of C){const d=Math.hypot(e.x-P.x,e.z-P.z);if(d<=rng(e)&&d<bd){bd=d;AUTO.tg=e;}}
   if(!AUTO.tg&&now-AY.t>200){ayScan();for(const e of C){const c=ayCell(e.x,e.z,Math.min(1.5,rng(e)));if(c<0){AUTO.bl.set(e,now+4000);continue;}const d=AYD[c]+Math.hypot(e.x-P.x,e.z-P.z)*0.2;if(AYD[c]<=34&&d<bd){bd=d;AUTO.tg=e;}}}}}
 const tg=AUTO.tg;if(!tg)return now-AY.t<200&&ENEMIES.some(ok)?null:home();
 if(Math.hypot(tg.x-P.x,tg.z-P.z)<=rng(tg))return still();
 const a=go(tg.x,tg.z,Math.min(1.5,rng(tg)));if(!a){AUTO.bl.set(tg,now+6000);AUTO.tg=null;return null;}return a;})(autoSteer);
