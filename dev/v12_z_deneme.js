
// ---- sadece deneme: Uruşa'yı baştan aç / sıfırdan başla ----
{
 const pan=document.getElementById("tppan");
 new MutationObserver(()=>{const b=pan.querySelector(".tpi");if(!b||b.querySelector(".r12"))return;
  const mk=(t,f)=>{const u=document.createElement("u");u.className="r12";u.textContent=t;u.style.background="linear-gradient(#35b8a8,#136f66)";u.style.color="#fff";u.onclick=f;b.insertBefore(u,b.querySelector(".x"));};
  mk(L2("Uruşa'yı baştan oyna","Replay Urusha"),()=>{PROG.guard[0]=false;PROG.open[0]=false;PROG.altar=false;PROG.disc[0]=false;CHN.i[0]=0;CHN.p[0]=0;CHN.b[0]=0;saveProg();saveChain();try{localStorage.setItem("arin_crg","0");localStorage.setItem("arin_hz","[]");localStorage.setItem("arin_ch12","1");}catch(e){}location.reload();});
  mk(L2("Sıfırdan başla (deneme)","New game (test)"),()=>{if(!confirm(L2("Deneme kaydın silinir, canlı oyunun etkilenmez. Emin misin?","Your test save will be erased, the live game is not affected. Sure?")))return;const lang=localStorage.getItem("arin_lang");__v12wipe();try{localStorage.setItem("arin_lang",lang||"tr");}catch(e){}location.reload();});
  // deneme: sıradaki haritaya atla (o haritaya uygun seviye ve silahla)
  const nr=Math.max(CURR,PROG.open.findIndex((o,i)=>i<ACTIVE_REGIONS-1&&!o));if(nr>=0&&nr+1<ACTIVE_REGIONS)mk(L2("Atla: ","Skip to: ")+THEMES[nr+1].name,()=>{const r=nr+1;if(!confirm(L2("Deneme: "+THEMES[r].name+" haritasına geçilsin mi? Önceki haritalar bitmiş sayılır.","Test: go to "+THEMES[r].name+"? Earlier maps will count as finished.")))return;
   __v12.warp(r,1);for(const k in CHEST.own)CHEST.own[k]=true;saveChest();const lv=Math.max(LV.l,LVREQ[r-1]);try{localStorage.setItem("arin_lvl",JSON.stringify({l:lv,xp:0}));const o={};for(const k in WSTATE)o[k]=WSTATE[k].tier>=r?WSTATE[k]:{tier:r,lvl:30};localStorage.setItem("arin_weap2",JSON.stringify({s:o,eq:EQ}));
    const p=MAP.passes.find(q=>q.a===r-1),d={E:[1,0],W:[-1,0],S:[0,1],N:[0,-1]}[p.dir];sessionStorage.setItem("arin_rpos",JSON.stringify({x:p.x+d[0]*3,z:p.z+d[1]*3}));}catch(e){}location.reload();});
  mk(L2("Zırh ver: sıradaki set","Give armor: next set"),()=>{let t=0;while(t<6&&GEAR.h.o[t]&&GEAR.c.o[t]&&GEAR.b.o[t])t++;for(const k of["h","c","b"]){gearAdd(k,t);GEAR[k].e=t;}gearSync();setCheck(true);});
  mk(L2("Takı ver: sıradaki set","Give jewelry: next set"),()=>{let t=0;while(t<6&&JS.every(k=>JEW[k].o[t]))t++;for(const k of JS){jewAdd(k,t);JEW[k].e=t;}runSync();});
  mk(L2("Rünleri aç ve 60 rün ver","Unlock runes, give 60"),()=>{RUN.on=true;for(let i=0;i<60;i++)runAdd(rRnd(Math.min(6,Math.floor(i/9))));runSync();banner(L2("Rünler verildi","Runes given"),"");});
  mk(L2("Kan Ayı'nı şimdi başlat (20 dk)","Start Blood Moon now (20 min)"),()=>{KAN.force=Date.now()+1200000;hpClose();});
  mk(L2("Ücretli bilet sırasını aç (deneme)","Unlock premium pass rows (test)"),()=>{PASS.pl=PASS.ps=true;passSave();evDot();banner(L2("Biletler açıldı","Passes unlocked"),"");});
  mk(MSHAPE?L2("Eski küçük haritaya dön","Switch back to old small maps"):L2("Yeni büyük haritaya geç","Switch to new big maps"),()=>{try{localStorage.setItem("arin_oldmap",MSHAPE?"1":"0");}catch(e){}location.reload();});
  mk(L2("10 seviye atla","Gain 10 levels"),()=>{for(let i=0;i<10;i++)gainXP(xpNeed(LV.l));applyLv();updHUD();});
  mk(L2("Sandık dene: elmas, anahtar, Göksel ver","Chests: give gems, keys, Celestial"),()=>{GEM.d+=5000;saveGem();updGem(true);KEYS.k+=50;SHAPI.saveKeys();SH12.GK.n+=5;SH12.saveGK();GOLD.g+=1e7;saveGold();updGold(true);});
  mk(L2("Paketleri sıfırla (teklifler baştan gelir)","Reset packs (offers start over)"),()=>{PKT.reset();hpClose();});
  mk(L2("Reklam teklifini şimdi göster","Show ad offer now"),()=>{hpClose();adOffer(true);});
 }).observe(pan,{childList:true});
 try{localStorage.removeItem("arin_ztest");}catch(e){}
 const hpClose=()=>{const q=pan;q.classList.remove("show");};
 window.__v12={PKT,AY,FPR,fpsSkip:t=>fpsSkip(t),SETS,atkR:e=>curAtk().range+ETYPE[e.t].r-0.35,gainXP:(n,e)=>gainXP(n,e),goldFor:e=>goldFor(e),stepReward:(r,i)=>stepReward(r,i),get PROG(){return PROG;},get TUTON(){return TUTON;},get MAP(){return MAP;},walk:(x,z)=>walk(x,z),blocked:(x,z)=>blocked(x,z),ptRR:(r,k)=>ptR(r,k),RGG:()=>RG,SRR:SR,RSPOT,ZG,ZIG,KAN,PASS,get KP(){return KP;},zGo,zEnd,pWait,evDot:()=>evDot(),PST,st:(k,h)=>stApply(k,h),RUN,JEW,RVC:()=>RVC,runAdd,runSet,runMerge,runPick,runCnt,runSync,jewAdd,runFound,rRoll,rBest,pw:()=>pwNow(),PL,CARRY,VD,HERO,SAPI,FIST,FV,M3,get m3m(){return M3.hero;},get GEAR(){return GEAR;},gearAdd,gearSync,gearDrop,adOffer,ADS,setCheck,levelUpFX:()=>levelUpFX(),tierUpFX:()=>tierUpFX(),SK,damageEnemy:(e,n,c)=>damageEnemy(e,n,c),spawnG:r=>spawnGuardian(r),chBoom,chFX:p=>chFX(p),KFX,get FXL(){return FX.length;},CMB,RG,STV,get LVo(){return LV;},WSTATE,applyLv:()=>applyLv(),WD:()=>weapDamage(),SR,PZR,ptR,secR,RST,DFR,get LOCKR(){return LOCKR;},pPos,pHint,tgtR:r=>chTarget(r),progR:r=>chProg(r),cur:r=>chCur(r),warp(r,i){for(let q=0;q<r;q++){PROG.guard[q]=PROG.open[q]=true;CHN.i[q]=chainFor(q).length;if(q)PROG.tab[q]=true;}CHN.i[r]=i||0;CHN.p[r]=0;chBase(r);saveProg();saveChain();},Z:ZEQ,ZLV,ZFX,chain:CHN,get s(){return SECO;},get E(){return ENEMIES;},secAt,done0,PUZ,DEF,PL12,SGATE,GOODS,get cine(){return CINE;},LV,get TPC(){return TPC;},upStat,get trz(){return TRZ;},set trzT(v){trzT=v;},free,walk,tgt:()=>chTarget(0),prog:()=>chProg(0),open:()=>openStarter(),oSec:s=>openSec(s),oSecR:r=>openSecR(r),pzH:(r,k)=>{const id=["puz","seal"][k];return PZR[r][id].won?-1:pHint(id,PZR[r][id],true);},pzR:r=>["puz","seal"].map(k=>{const q=PZR[r][k];return Array.from({length:q.n},(_,i)=>pPos(q,i));}),yer:()=>({PL12,GOODS,SG:SGATE,C:CAMP12,EXT,pz:["well","seal"].map(k=>[0,1,2,3].map(i=>pzPos(PUZ[k],i)))}),HZD,big:()=>BIGM,AUTO,joy,keys,spots:regSpots,G:()=>GOLD.g,equipS:k=>equip(k)};
}

// ---- sadece deneme: saldırı hızı (Sv 200), çift ve üçlü saldırı (Sv 20) en üst seviyede ----
{STV.as=200;STV.dbl=20;STV.tri=20;saveStats();applyLv();}
