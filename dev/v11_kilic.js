
// ================= v11 (deneme): kılıç — 5. silah türü =================
{
 const SW="sword";
 WNAME.sword=__T("Kılıç");
 WFACT.sword=1.2;
 WMODELS.sword=DAGGER;// eski çizim yolu için yedek (3D model "w/sword0..6")
 WATK.sword={dur:0.5,cd:0.7,range:2.0,area:"cone",r:2.2,ang:1.0};
 if(!WSTATE.sword)WSTATE.sword={tier:0,lvl:1};
 if(CHEST.own.sword===undefined)CHEST.own.sword=false;
 SKILLS.sword=[{n:__T("Keskin Kenar"),d:__T("Vuruşlar %20 ihtimalle iki kez keser")},{n:__T("Kanatma"),d:__T("Kesik düşmanı 3 sn kanatır")},{n:__T("Yay Kesik"),d:__T("Önündeki tüm düşmanları geniş bir yayla keser")},
  {n:__T("Zırh Delen"),d:__T("Her 3. saldırı iki kat hasar verir")},{n:__T("Gölge Kesiği"),d:__T("Her 4. saldırıda mor kristal patlaması")},{n:__T("Lapis Dalgası"),d:__T("Her 3. saldırıda ileri giden mavi dalga")},
  {n:__T("Göksel Hüküm"),d:__T("Her 4. saldırıda ışık yarığı, vurdukça can verir")}];
 WICON.sword='<path d="M12 2 L14 13 L12 15 L10 13 Z"/><path d="M7 15 H17 M12 15 V21" stroke-width="2.2" stroke-linecap="round"/>';
 BODY.sword={W:0.2,F:0.11,hip:0.48,lean:0.18,crouch:0.08,step:0.13};
 CARRY.sword=Object.assign({},CARRY.dagger);CARRY.sh.sword=Object.assign({},CARRY.sh.dagger);
 M3.W.sword={side:"Right",gy:-0.37,s:0.66,D:[0,-0.85,0.5],k:0,ka:0};
 GRIP.sword=GRIP.dagger;
 SREST.sword=Object.assign({},SREST.dagger);delete SREST.sword.L;
 SSEQ.sword=[{d:0.3,p:{gy:-0.02,rx:1.2}},{d:0.35,p:{gx:0.12,gy:0.2,gz:0.12,rx:0.4}},{d:0.16,p:{gz:0.42,gy:0.08,rx:1.5},fx:"flash"},{d:0.3,p:{}},{d:0.45,p:"rest4t"}];
 CMB.list.sword=CMB.list.dagger.slice();
 const oLen=cmbLen;cmbLen=function(w,t){if(w===SW)return t>=4?3:2;return oLen(w,t);};
 const oIS=isSpecial;isSpecial=function(type,t,n){if(type===SW)return(t===3&&n%3===0)||(t===4&&n%4===0)||(t===5&&n%3===0)||(t===6&&n%4===0);return oIS(type,t,n);};
 const oCur=cmbBase.cur,oCd=cmbBase.cd;
 cmbBase.cur=function(){if(EQ===SW)return{dur:WATK.sword.dur,range:WATK.sword.range};return oCur();};
 cmbBase.cd=function(){if(EQ===SW)return WATK.sword.cd;return oCd();};
 const oHT=hitTimes;hitTimes=function(){if(EQ===SW)return[0.5];return oHT();};
 const oPose=weapPose;weapPose=function(a){if(EQ!==SW)return oPose(a);const e=EQ;EQ="dagger";try{const r=daggerPose(Math.min(WEAP.tier,2),a);return r;}finally{EQ=e;}};
 function swordStrike(){const t=WEAP.tier,tg=PL.target,[dx,dz]=tdir(),col=tcol(),yaw=Math.atan2(dx,dz),lv=1+WEAP.lvl/100;
  const wide=t>=2?1.25:0.85,rng=t>=2?2.6:2.2,mult=(t===3&&P.special)?2:1;const[d,c]=roll(mult);const hs=[];
  inCone(rng,wide,dx,dz,e=>{damageEnemy(e,d,c);hs.push(e);});
  if(!hs.length&&tg&&tg.state!=="dead"&&Math.hypot(tg.x-P.x,tg.z-P.z)<rng+ETYPE[tg.t].r){damageEnemy(tg,d,c);hs.push(tg);}
  FX.push({k:"thrust",x:P.x,y:1,z:P.z,yaw,t:0,life:0.18,col});
  if(t===0)for(const e of hs)if(Math.random()<0.2)setTimeout(()=>{if(e.state!=="dead"){const[d2,c2]=roll(0.8);damageEnemy(e,d2,c2,{nokb:true});}},110);
  if(t>=1)for(const e of hs)dot(e,3,Math.round(weapDamage()*0.25*lv),"bleed");
  if(P.special){
   if(t===4){const cx=P.x+dx*1.6,cz=P.z+dz*1.6;const[d2,c2]=roll(1.2);inCircle(cx,cz,1.8,e=>damageEnemy(e,d2,c2));FX.push({k:"ring",x:cx,y:0.3,z:cz,t:0,life:0.5,r0:0.3,r1:1.9,col:"190,120,255"});fxSparks(cx,0.8,cz,16,"190,120,255",4);SHAKE=Math.max(SHAKE,0.12);}
   if(t===5){const[d2,c2]=roll(1);for(let k=1;k<=4;k++){const px=P.x+dx*k*0.9,pz=P.z+dz*k*0.9;setTimeout(()=>{inCircle(px,pz,1.0,e=>damageEnemy(e,d2,c2,{nokb:true}));FX.push({k:"ring",x:px,y:0.1,z:pz,t:0,life:0.4,r0:0.2,r1:1.1,col:"90,140,255"});},k*70);}}
   if(t===6){const cx=tg?tg.x:P.x+dx*1.5,cz=tg?tg.z:P.z+dz*1.5;const[d2,c2]=roll(1.5);let n=0;inCircle(cx,cz,2.0,e=>{damageEnemy(e,d2,c2);n++;});FX.push({k:"pillar",x:cx,y:0,z:cz,t:0,life:0.7,r:0.9});heal(Math.round(PL.hpMax*0.015*n));SHAKE=Math.max(SHAKE,0.18);}}}
 const oStrike=weapStrike;weapStrike=function(i){if(EQ===SW)return swordStrike(i);return oStrike(i);};
 // 3D ikonlar (Tripo modellerinden)
 Object.assign(WIMG,{sword:__SWORD_ICONS__});
 // deneme: kılıcı başlangıç sandığının sırasına ekle (sunağın yanındaki sandıktan çıkar)
 if(SORDER.indexOf(SW)<0)SORDER.push(SW);
 saveWeap();saveChest();
}
