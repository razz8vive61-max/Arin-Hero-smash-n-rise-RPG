
// ---- sadece deneme: Uruşa'yı baştan aç / sıfırdan başla ----
{
 const pan=document.getElementById("tppan");
 new MutationObserver(()=>{const b=pan.querySelector(".tpi");if(!b||b.querySelector(".r12"))return;
  const mk=(t,f)=>{const u=document.createElement("u");u.className="r12";u.textContent=t;u.style.background="linear-gradient(#35b8a8,#136f66)";u.style.color="#fff";u.onclick=f;b.insertBefore(u,b.querySelector(".x"));};
  mk(L2("Uruşa'yı baştan oyna","Replay Urusha"),()=>{PROG.guard[0]=false;PROG.open[0]=false;PROG.altar=false;PROG.disc[0]=false;CHN.i[0]=0;CHN.p[0]=0;CHN.b[0]=0;saveProg();saveChain();try{localStorage.setItem("arin_crg","0");localStorage.setItem("arin_ch12","1");}catch(e){}location.reload();});
  mk(L2("Sıfırdan başla (deneme)","New game (test)"),()=>{if(!confirm(L2("Deneme kaydın silinir, canlı oyunun etkilenmez. Emin misin?","Your test save will be erased, the live game is not affected. Sure?")))return;const lang=localStorage.getItem("arin_lang");__v12wipe();try{localStorage.setItem("arin_lang",lang||"tr");}catch(e){}location.reload();});
 }).observe(pan,{childList:true});
 window.__v12={chain:CHN,get s(){return SECO;},get E(){return ENEMIES;},secAt,done0,PUZ,DEF,PL12,SGATE,GOODS,get cine(){return CINE;},LV,get TPC(){return TPC;},upStat,get trz(){return TRZ;},set trzT(v){trzT=v;},free,walk,tgt:()=>chTarget(0),prog:()=>chProg(0),open:()=>openStarter(),AUTO,joy,keys,spots:regSpots,G:()=>GOLD.g,equipS:k=>equip(k)};
}
