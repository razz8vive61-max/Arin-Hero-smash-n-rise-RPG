
// ================= v11 (deneme): kademe sandıkları, anahtar, elmas =================
{
 const CPRICE=[100,500,2500,12500,62500,312500,1562500];// sandık altın fiyatı (kademe başına)
 const DAY_LIM=100,KEY_GEM=10,BOSS_KEY=2,BOSS_GEM=5,BOSS_RESP=3600e3;
 const WT5=["staff","hammer","dagger","bow","sword"];
 const tierOpen=t=>t===0||!!PROG.tab[t];
 const CHIMG=__CHEST_IMGS__;
 window.SIMG=__S_ICONS__;
 const chImg=(t,cls="cim")=>`<img class="${cls}" src="${CHIMG[t]}" alt="">`;
 window.KEYS={k:0,s:0};try{const v=JSON.parse(localStorage.getItem("arin_keys")||"null");if(v&&typeof v.k==="number")Object.assign(KEYS,v);}catch(e){}
 const saveKeys=()=>{try{localStorage.setItem("arin_keys",JSON.stringify(KEYS));}catch(e){}};
 let CH2={c:[0,0,0,0,0,0,0],day:"",n:0};try{const v=JSON.parse(localStorage.getItem("arin_ch2")||"null");if(v&&v.c)Object.assign(CH2,v);}catch(e){}
 const saveCh2=()=>{try{localStorage.setItem("arin_ch2",JSON.stringify(CH2));}catch(e){}};
 const today=()=>{const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();};
 const dayFix=()=>{const t=today();if(CH2.day!==t){CH2.day=t;CH2.n=0;saveCh2();}};
 // seviye sınırı 300'e çıktı: "silahını güçlendir" görevleri yeni ölçüye göre yeniden başlar
 try{if(!localStorage.getItem("arin_wmax300")){for(let r=0;r<ACTIVE_REGIONS;r++){const q=chCur(r);if(q&&q.k==="wup")chBase(r);}saveChain();localStorage.setItem("arin_wmax300","1");}}catch(e){}

 // ---- simgeler ----
 const KEY_SVG=(c="#ffd35a")=>`<svg viewBox="0 0 24 24" class="ksv"><circle cx="8" cy="9" r="5" fill="none" stroke="${c}" stroke-width="2.6"/><path d="M12 12 L21 21 M17 17 L19.5 14.5 M19 19 L21 17" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/></svg>`;
 const chSvg=(t,open)=>{const c=TIER_COL[t];return`<svg viewBox="0 0 120 100" class="chsvg">
  <g style="transform-origin:60px 44px;${open?"transform:rotate(-38deg) translate(-6px,-14px)":""}"><path d="M14 44 Q14 20 60 18 Q106 20 106 44 Z" fill="${c}" stroke="#2e1c0e" stroke-width="3"/><path d="M14 44 Q14 20 60 18 Q106 20 106 44 Z" fill="rgba(0,0,0,.25)"/>
  <path d="M34 20 L34 44 M86 20 L86 44" stroke="#f0c35a" stroke-width="7"/></g>
  <rect x="14" y="44" width="92" height="44" rx="4" fill="${c}" stroke="#2e1c0e" stroke-width="3"/><rect x="14" y="62" width="92" height="26" fill="rgba(0,0,0,.28)"/>
  <path d="M34 44 L34 88 M86 44 L86 88" stroke="#f0c35a" stroke-width="7"/><rect x="14" y="44" width="92" height="6" fill="#f0c35a"/>
  <rect x="52" y="50" width="16" height="16" rx="3" fill="#f0c35a" stroke="#7a4e18" stroke-width="1.5"/><circle cx="60" cy="57" r="2.5" fill="#2e1c0e"/></svg>`;};

 // ---- silah seviyesi: sandıktan aynı silah çıktıkça artar, 300'de tablet varsa kademe atlar ----
 function addLv(k,n){const s=WSTATE[k];s.lvl+=n;let up=false;
  while(s.lvl>=WMAX){if(s.tier<6&&tierOpen(s.tier+1)){s.tier++;s.lvl=1+(s.lvl-WMAX);up=true;}else{s.lvl=WMAX;break;}}return up;}
 function rollTier(T){const k=WT5[Math.floor(Math.random()*WT5.length)],s=WSTATE[k];let r;
  if(!CHEST.own[k]){CHEST.own[k]=true;s.tier=T;s.lvl=1;r={k,kind:"new"};}
  else if(s.tier<T){s.tier=T;s.lvl=1;r={k,kind:"up"};}
  else if(s.tier===T){const n=1+(Math.random()<0.35?1:0)+(Math.random()<0.1?1:0);const up=addLv(k,n);r={k,kind:up?"up":"lvl",n};}
  else{const g=Math.round(CPRICE[T]*0.5);GOLD.g+=g;saveGold();updGold(true);r={k,kind:"gold",g};}
  saveWeap();saveChest();if(k===EQ){updWeapUI();if(r.kind==="up")tierUpFX();}
  if(!HASW()&&CHEST.own[k])equip(k);
  return r;}

 // ---- mağaza ----
 const bm=bbar.querySelector('b[data-k="mag"]');if(bm)bm.classList.remove("soon");
 let SHMSG="";
 function shopHTML(){dayFix();const cards=TIER_NAMES.map((nm,t)=>{const open=tierOpen(t),c=TIER_COL[t],n=CH2.c[t];
   return`<div class="chc ${open?"":"lk"}" style="border-color:${open?c:"rgba(255,255,255,.12)"}">${n?`<em class="cnt">x${n}</em>`:""}<i class="inf" data-t="${t}">!</i><div class="cpic">${chImg(t)}${open?"":LOCK}</div><b class="cnm" style="color:${open?c:"#aaa"}">${nm}</b>
    ${open?`<div class="cbt"><u class="buy ${GOLD.g>=CPRICE[t]&&CH2.n<DAY_LIM?"":"no"}" data-t="${t}" data-n="1"><i class="cn"></i>${fmtN(CPRICE[t])}</u><u class="opn ${n&&KEYS.k?"":"no"}" data-t="${t}" data-n="1">${__T("Aç")} ${KEY_SVG("#2a1708")}</u></div>
     <div class="cbt sm"><u class="buy ${GOLD.g>=CPRICE[t]*10&&CH2.n+10<=DAY_LIM?"":"no"}" data-t="${t}" data-n="10">x10 <i class="cn"></i>${fmtN(CPRICE[t]*10)}</u><u class="opn ${n>=10&&KEYS.k>=10?"":"no"}" data-t="${t}" data-n="10">${__T("10 Aç")}</u></div>`
     :`<small>${TABLETS[t-1].n} ${__T("Tableti gerekli")}</small>`}</div>`;}).join("");
  return __TT`<div class="shtop"><span><i class="gm"></i><b>${fmtN(GEM.d)}</b></span><span>${KEY_SVG()}<b>${fmtN(KEYS.k)}</b></span><span class="lim">Bugün ${CH2.n}/${DAY_LIM}</span></div>
   ${SHMSG?`<div class="shmsg">${SHMSG}</div>`:""}
   <div class="sec">Kademe sandıkları</div><div class="chg">${cards}</div>
   <p class="note">Sandıktan o kademenin 5 silahından biri çıkar. Aynı silah tekrar çıkınca seviyesi artar; 300. seviyede tablet varsa bir üst kademeye geçer. Sandık açmak için 1 anahtar gerekir.</p>
   <div class="sec">Anahtar</div><div class="kyr"><div class="kic">${KEY_SVG()}</div><div class="kin"><b>Anahtar</b><small>Her görevden 1, her muhafızdan 2 anahtar düşer.</small></div>
    <u class="bk ${GEM.d>=KEY_GEM?"":"no"}" data-n="1">x1 <i class="gm"></i>${KEY_GEM}</u><u class="bk ${GEM.d>=KEY_GEM*10?"":"no"}" data-n="10">x10 <i class="gm"></i>${KEY_GEM*10}</u></div>
   <div class="sec">S Sandığı</div><div class="sbox"><i class="inf" data-t="7">!</i><div class="shd"><div class="kic">${chImg(7)}</div><div class="kin"><b>S Sandığı</b><small>Seçtiğin S silahı + ${TIER_NAMES[hiTier()]} silahları · anahtarsız açılır</small></div></div>
    <div class="ssel">${SAPI.ST5.map(k=>`<i data-k="${k}" class="${SPC.sel===k?"on":""}"><img src="${(window.SIMG||{})[k]||""}" alt=""><small>${WNAME[k]}</small></i>`).join("")}</div>
    <div class="spit"><span>S silahı garanti: <b>${SPC.s}/${S_PITY}</b></span><span>5x garanti: <b>${SPC.f}/${F_PITY}</b></span></div>
    <div class="cbt"><u class="sbuy ${GEM.d>=S_PRICE?"":"no"}" data-n="1">Aç <i class="gm"></i>${S_PRICE}</u><u class="sbuy ${GEM.d>=S_PRICE10?"":"no"}" data-n="10">10 Aç <i class="gm"></i>${fmtN(S_PRICE10)}</u></div></div>
   <p class="note">Elmas: her muhafız 5 elmas düşürür. Muhafızlar yenildikten 1 saat sonra yeniden doğar.</p>`;}
 function renderShop(){shell("mag",__T("Mağaza"),"",shopHTML());const P2=PAN.mag;SHMSG="";
  P2.querySelectorAll(".inf").forEach(el=>el.onclick=e=>{e.stopPropagation();showInfo(+el.dataset.t);});
  P2.querySelectorAll(".buy").forEach(el=>el.onclick=()=>{const t=+el.dataset.t,m=+el.dataset.n||1;dayFix();
   if(CH2.n+m>DAY_LIM){SHMSG=__T("Bugünkü sandık sınırına ulaştın (100)");renderShop();return;}
   if(GOLD.g<CPRICE[t]*m){SHMSG=__T("Yeterli altının yok");renderShop();return;}
   GOLD.g-=CPRICE[t]*m;saveGold();updGold();CH2.c[t]+=m;CH2.n+=m;saveCh2();vib(20);renderShop();});
  P2.querySelectorAll(".opn").forEach(el=>el.onclick=()=>{const t=+el.dataset.t,m=+el.dataset.n||1;
   if(CH2.c[t]<m){SHMSG=__T("Yeterli sandığın yok");renderShop();return;}if(KEYS.k<m){SHMSG=__T("Anahtarın yok · görevlerden ve muhafızlardan kazanılır");renderShop();return;}openTier(t,m);});
  P2.querySelectorAll(".ssel i").forEach(el=>el.onclick=()=>{SPC.sel=el.dataset.k;saveSpc();renderShop();});
  P2.querySelectorAll(".sbuy").forEach(el=>el.onclick=()=>{const m=+el.dataset.n,c=m===10?S_PRICE10:S_PRICE;if(GEM.d<c){SHMSG=__T("Yeterli elmasın yok");renderShop();return;}
   GEM.d-=c;saveGem();updGem(true);openS(m);});
  P2.querySelectorAll(".bk").forEach(el=>el.onclick=()=>{const n=+el.dataset.n,c=n*KEY_GEM;if(GEM.d<c){SHMSG=__T("Yeterli elmasın yok");renderShop();return;}
   GEM.d-=c;saveGem();updGem(true);KEYS.k+=n;saveKeys();vib(20);renderShop();});}
 // ---- (!) içindekiler ve çıkma oranları ----
 const LVP=[["+1",58.5],["+2",38],["+3",3.5]];
 const hiTier=()=>{let h=0;for(let t=0;t<7;t++)if(tierOpen(t))h=t;return h;};
 function infoHTML(t){const row=(k,tt,p,c)=>`<div class="ir"><span class="iw">${wImg(k,tt)}</span><b style="color:${c}">${tt>=0?TIER_NAMES[tt]+" ":""}${WNAME[k]}</b><em>%${p}</em></div>`;
  if(t<7){const c=TIER_COL[t];return`<div class="ih" style="color:${c}">${TIER_NAMES[t]} ${__T("Sandığı")}</div><div class="isec">${__T("İçindekiler")}</div>${WT5.map(k=>row(k,t,20,c)).join("")}
   <div class="isec">${__T("Aynı silah tekrar çıkarsa")}</div>${LVP.map(([n,p])=>`<div class="ir sm"><b>${n} ${__T("seviye")}</b><em>%${p}</em></div>`).join("")}
   <p class="inote">${__T("Elinde bu kademeden düşük bir silah varsa bu kademeye yükselir. Silahın zaten daha yüksek kademedeyse sandık fiyatının yarısı kadar altın verir.")}</p>`;}
  const h=hiTier(),c=TIER_COL[h],k=SPC.sel;
  return`<div class="ih" style="color:#ff6a3d">${__T("S Sandığı")}</div><div class="isec">${__T("Seçtiğin S silahı")}</div>
   <div class="ir"><span class="iw"><img class="wim" src="${(window.SIMG||{})[k]||""}" alt=""></span><b style="color:#ff6a3d">S ${WNAME[k]}</b><em>%0,5</em></div>
   <div class="ir sm"><b>5x S ${WNAME[k]}</b><em>1/1.000</em></div><div class="ir sm"><b>10x S ${WNAME[k]}</b><em>1/10.000</em></div>
   <div class="isec">${__T("Garantiler")}</div><div class="ir sm"><b>${__T("Her 30 sandıkta S silahı")}</b><em>${SPC.s}/${S_PITY}</em></div><div class="ir sm"><b>${__T("Her 140 sandıkta 5x")}</b><em>${SPC.f}/${F_PITY}</em></div>
   <div class="isec">${TIER_NAMES[h]} ${__T("silahları")} · %99,5</div>${WT5.map(q=>row(q,h,"19,9",c)).join("")}
   <p class="inote">${__T("S sandığı, açtığın en yüksek kademenin silahlarını da içerir. Elmasla alınır ve anahtarsız açılır.")}</p>`;}
 const chinf=document.createElement("div");chinf.id="chinf";document.body.appendChild(chinf);
 chinf.addEventListener("pointerdown",e=>{e.stopPropagation();if(e.target===chinf||e.target.classList.contains("ix"))chinf.classList.remove("show");});
 function showInfo(t){chinf.innerHTML=`<div class="ip"><i class="ix">✕</i>${infoHTML(t)}</div>`;chinf.classList.add("show");}
 const oRP=renderPanel;renderPanel=function(k){if(k==="mag")return renderShop();return oRP.apply(this,arguments);};

 // ---- S sandığı: seçmeli, %0,5 S silahı, 30'da garanti, 140'ta 5x garanti, 1/1000 5x, 1/10000 10x ----
 const S_PRICE=250,S_PRICE10=2250,S_RATE=0.005,S_PITY=30,F_PITY=140,P5=1/1000,P10=1/10000;
 let SPC={sel:"sword",s:0,f:0,tot:0};try{const v=JSON.parse(localStorage.getItem("arin_spc")||"null");if(v)Object.assign(SPC,v);}catch(e){}
 const saveSpc=()=>{try{localStorage.setItem("arin_spc",JSON.stringify(SPC));}catch(e){}};
 function rollS(){SPC.s++;SPC.f++;SPC.tot++;const k=SPC.sel;let n=0;
  if(Math.random()<P10)n=10;else if(SPC.f>=F_PITY||Math.random()<P5)n=5;else if(SPC.s>=S_PITY||Math.random()<S_RATE)n=1;
  if(n){if(n>=5)SPC.f=0;SPC.s=0;saveSpc();const first=SAPI.sGive(k,n);return{k,s:true,n,first};}
  saveSpc();return rollTier(hiTier());}
 function resCard(r,t){if(r.s){const w=WSTATE[r.k],c=SAPI.S_COL;const head=r.n>=5?r.n+"x! "+(r.first?__T("Yeni S silahı!"):""):r.first?__T("Yeni S silahı!"):"+1 "+__T("seviye");
   return{c,head,img:`<img class="wim big" src="${(window.SIMG||{})[r.k]||""}" alt="">`,name:"S "+WNAME[r.k],sub:__T("Sv ")+w.sl,hot:true};}
  const s=WSTATE[r.k],c=TIER_COL[s.tier];
  const head=r.kind==="new"?__T("Yeni silah!"):r.kind==="up"?__T("Kademe atladı!"):r.kind==="lvl"?"+"+r.n+" "+__T("seviye"):__T("Düşük kademe · altına çevrildi");
  const sub=r.kind==="gold"?"+"+fmtN(r.g)+" "+__T("altın"):__T("Sv ")+s.lvl+" · "+__T("Hasar ")+fmtN(weapDamage(r.k));
  return{c,head,img:wImg(r.k,s.tier,"big"),name:TIER_NAMES[s.tier]+" "+WNAME[r.k],sub,hot:r.kind==="new"||r.kind==="up"};}
 function showRes(img,col,res,again){const one=res.length===1;
  const cards=res.map(q=>one?`<div class="rc" style="border-color:${q.c};box-shadow:0 0 30px ${q.c}66"><small>${q.head}</small><div class="pic">${q.img}</div><b style="color:${q.c}">${q.name}</b><span>${q.sub}</span></div>`
   :`<div class="mc ${q.hot?"hot":""}" style="border-color:${q.c}"><div class="mp">${q.img}</div><b style="color:${q.c}">${q.name}</b><small>${q.head}</small></div>`).join("");
  chop.innerHTML=`<div class="op"><div class="stage ${one?"":"sm"}"><div class="rays" style="--c:${col}"></div>${img}</div>${one?cards:`<div class="mg">${cards}</div>`}
   <div class="obt">${again?`<u class="again">${again.t}</u>`:""}<u class="ok">${__T("Tamam")}</u></div></div>`;
  const done=()=>{chop.classList.remove("show");if(UIP.k==="mag")renderShop();};chop.querySelector(".ok").onclick=done;
  const ag=chop.querySelector(".again");if(ag)ag.onclick=again.f;fxSparks(P.x,1,P.z,14,"255,205,70",4);}
 function openS(m){if(opBusy)return;opBusy=true;chop.innerHTML=`<div class="op"><div class="stage shake">${chImg(7,"big")}</div></div>`;chop.classList.add("show");vib(30);
  setTimeout(()=>{const res=[];for(let i=0;i<m;i++)res.push(resCard(rollS()));opBusy=false;
   const c=m===10?S_PRICE10:S_PRICE;showRes(chImg(7,"big"),"#ff5a2a",res,GEM.d>=c?{t:(m===10?__T("10 Aç"):__T("Bir tane daha aç"))+" · "+fmtN(c)+" 💎",f:()=>{GEM.d-=c;saveGem();updGem(true);openS(m);}}:null);},950);}
 // ---- sandık açma ----
 const chop=document.createElement("div");chop.id="chop";document.body.appendChild(chop);
 chop.addEventListener("pointerdown",e=>e.stopPropagation());
 let opBusy=false;
 function openTier(t,m=1){if(opBusy||CH2.c[t]<m||KEYS.k<m)return;opBusy=true;CH2.c[t]-=m;KEYS.k-=m;saveCh2();saveKeys();
  chop.innerHTML=`<div class="op"><div class="stage shake">${chImg(t,"big")}</div></div>`;chop.classList.add("show");vib(30);
  setTimeout(()=>{const res=[];for(let i=0;i<m;i++)res.push(resCard(rollTier(t),t));opBusy=false;
   const ok=CH2.c[t]>=m&&KEYS.k>=m;showRes(chImg(t,"big"),TIER_COL[t],res,ok?{t:(m===10?__T("10 Aç"):__T("Bir tane daha aç"))+" ("+CH2.c[t]+")",f:()=>openTier(t,m)}:null);},900);}

 // ---- altınla geliştirme kalktı: silah detayında sandık bilgisi ve kademe atlama ----
 upWeap=function(k){const s=WSTATE[k];if(s.tier===6&&s.lvl>=WMAX)return 0;
  if(s.lvl>=WMAX){if(!tierOpen(s.tier+1))return 0;s.tier++;s.lvl=1;saveWeap();if(k===EQ){updWeapUI();tierUpFX();showOff();}vib(60);return 2;}
  setTimeout(()=>setTab("mag"),0);return 0;};
 fillWup=function(box,k){const s=WSTATE[k],l=box.querySelector(".wl"),b=box.querySelector(".wbtn"),sp=b.querySelector("span"),cn=b.querySelector(".cn");if(cn)cn.style.display="none";
  if(s.tier===6&&s.lvl>=WMAX){l.textContent=__T("Silah en yüksek seviyede");b.className="wbtn mx";sp.textContent="MAKS";return;}
  if(s.lvl>=WMAX){if(!tierOpen(s.tier+1)){l.innerHTML= __TT`<b>${TABLETS[s.tier].n} Tableti</b> gerekli<br><small>${TIER_NAMES[s.tier+1]} kademesine geçmek için</small>`;b.className="wbtn lk";sp.textContent=__T("Kilitli");return;}
   l.innerHTML= __TT`Kademe atla<br><small>${TIER_NAMES[s.tier]} → <b>${TIER_NAMES[s.tier+1]}</b></small>`;b.className="wbtn";sp.textContent=__T("Atla");return;}
  l.innerHTML= __TT`Sandıklardan aynı silah çıktıkça güçlenir<br><small>${TIER_NAMES[s.tier]} sandıkları · Mağaza</small>`;b.className="wbtn";sp.textContent=__T("Mağaza");};

 // ---- anahtar: her görev adımı 1 ----
 const sumI=()=>CHN.i.reduce((a,b)=>a+b,0);
 const oTick=chTick;chTick=function(){const a=sumI();const r=oTick.apply(this,arguments);const d=sumI()-a;
  if(d>0&&d<10){KEYS.k+=d;saveKeys();addFloat(P.x,2.7,P.z,"+"+d+" "+__T("anahtar"),"#ffd35a",true);}return r;};

 // ---- muhafız: 2 anahtar + 5 elmas, 1 saat sonra yeniden doğar ----
 let BOSST={};try{BOSST=JSON.parse(localStorage.getItem("arin_bosst")||"{}")||{};}catch(e){}
 const saveBossT=()=>{try{localStorage.setItem("arin_bosst",JSON.stringify(BOSST));}catch(e){}};
 onKill=(function(o){return function(e){o(e);if(e.boss){KEYS.k+=BOSS_KEY;saveKeys();GEM.d+=BOSS_GEM;saveGem();updGem(true);
  addFloat(e.x,3.2,e.z,"+"+BOSS_KEY+" "+__T("anahtar")+" · +"+BOSS_GEM+" "+__T("elmas"),"#9fe8ff",true);BOSST[e.r]=Date.now();saveBossT();e.respawn=BOSS_RESP/1000;}};})(onKill);
 function bossTick(){if(!MAP)return;const now=Date.now();
  for(let r=0;r<ACTIVE_REGIONS;r++){if(!PROG.guard[r])continue;if(BOSST[r]===undefined){BOSST[r]=now-BOSS_RESP;saveBossT();}
   if(now-BOSST[r]<BOSS_RESP)continue;const b=ENEMIES.find(e=>e.boss&&e.r===r);
   if(!b)spawnGuardian(r);else if(b.state==="dead"&&b.respawn>1)b.respawn=0.5;}}
 setInterval(bossTick,5000);setTimeout(bossTick,3000);

 // ---- stil ----
 const css=document.createElement("style");css.textContent=`
 #up_mag .shtop{display:flex;gap:8px;justify-content:space-between;align-items:center;margin:0 0 8px}
 #up_mag .shtop span{display:flex;align-items:center;gap:5px;background:rgba(0,0,0,.3);border:1px solid rgba(255,211,90,.25);border-radius:10px;padding:5px 9px;font-weight:800;font-size:13px}
 #up_mag .shtop .lim{font-weight:600;font-size:11.5px;opacity:.85}
 .ksv{width:18px;height:18px;flex:none}
 #up_mag .shmsg{background:rgba(192,57,43,.35);border:1px solid #e07a5f;border-radius:10px;padding:7px 10px;font-size:12.5px;margin:0 0 8px;text-align:center}
 #up_mag .chg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
 #up_mag .chc{position:relative;border:2px solid;border-radius:14px;background:rgba(0,0,0,.25);padding:8px 8px 9px;display:flex;flex-direction:column;align-items:center;gap:4px}
 #up_mag .chc.lk{opacity:.6}
 #up_mag .inf{position:absolute;right:6px;top:6px;width:22px;height:22px;border-radius:50%;background:linear-gradient(#f0c35a,#c48a2c);color:#2a1708;font-style:normal;font-weight:900;font-size:14px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 0 #7a4e18;cursor:pointer;z-index:2}
 #up_mag .sch{position:relative}
 #up_mag .cim{width:92px;height:92px;object-fit:contain;filter:drop-shadow(0 4px 6px rgba(0,0,0,.45))}
 #up_mag .kic .cim{width:52px;height:52px}
 #up_mag .chc.lk .cim{filter:grayscale(.85) brightness(.7)}
 #up_mag .chc .cnt{position:absolute;left:7px;top:6px;font-style:normal;font-weight:900;font-size:13px;background:#c0392b;border-radius:8px;padding:1px 7px}
 #up_mag .cpic{position:relative;width:96px;height:92px;display:flex;align-items:center;justify-content:center}
 #up_mag .cpic .chsvg{width:74px;height:62px}
 #up_mag .cpic>svg:not(.chsvg){position:absolute;width:26px;height:26px}
 #up_mag .cnm{font-size:13.5px}
 #up_mag .chc small{font-size:11px;opacity:.8;text-align:center}
 #up_mag .cbt{display:flex;gap:5px;width:100%}
 #up_mag .cbt u,#up_mag .bk{flex:1;text-decoration:none;display:flex;align-items:center;justify-content:center;gap:4px;padding:7px 4px;border-radius:9px;font-weight:800;font-size:12.5px;cursor:pointer;user-select:none;-webkit-user-select:none}
 #up_mag .buy{background:linear-gradient(#5fc24a,#2f8a25);box-shadow:0 2px 0 #1c5a16;color:#fff}
 #up_mag .opn{background:linear-gradient(#f0c35a,#c48a2c);box-shadow:0 2px 0 #7a4e18;color:#2a1708}
 #up_mag .opn .ksv{width:15px;height:15px}
 #up_mag .no{filter:grayscale(1);opacity:.55}
 #up_mag .kyr{display:flex;align-items:center;gap:8px;border:1px solid rgba(255,211,90,.3);border-radius:12px;padding:8px;background:rgba(0,0,0,.2)}
 #up_mag .kyr.soon{opacity:.6}
 #up_mag .kic{width:44px;height:44px;display:flex;align-items:center;justify-content:center;flex:none}
 #up_mag .kic svg{width:40px;height:40px}
 #up_mag .kin{flex:1;display:flex;flex-direction:column;gap:2px;font-size:13px}
 #up_mag .kin small{font-size:11px;opacity:.75}
 #up_mag .bk{flex:none;background:linear-gradient(#5aa8e0,#2a6aa8);box-shadow:0 2px 0 #1a4470;color:#fff;padding:7px 9px}
 #up_mag .cbt.sm{margin-top:4px}#up_mag .cbt.sm u{padding:5px 4px;font-size:11.5px}
 #up_mag .sbox{position:relative;border:2px solid #ff5a2a;border-radius:14px;padding:10px;background:linear-gradient(rgba(120,20,8,.35),rgba(0,0,0,.25));box-shadow:0 0 18px rgba(255,90,42,.25)}
 #up_mag .shd{display:flex;align-items:center;gap:8px;margin-bottom:8px}#up_mag .shd .kic{width:70px;height:70px}#up_mag .shd .kic .cim{width:70px;height:70px}
 #up_mag .ssel{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;margin-bottom:8px}
 #up_mag .ssel i{font-style:normal;display:flex;flex-direction:column;align-items:center;gap:2px;padding:5px 2px;border-radius:10px;border:2px solid rgba(255,255,255,.12);background:rgba(0,0,0,.25);cursor:pointer}
 #up_mag .ssel i.on{border-color:#ff5a2a;background:rgba(255,90,42,.2);box-shadow:0 0 10px rgba(255,90,42,.5)}
 #up_mag .ssel img{height:44px;max-width:100%;object-fit:contain}#up_mag .ssel small{font-size:10px}
 #up_mag .spit{display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:8px;opacity:.9}#up_mag .spit b{color:#ffb38a}
 #up_mag .sbuy{background:linear-gradient(#ff7a3a,#c0391b);box-shadow:0 2px 0 #6a1a08;color:#fff}
 #chop .stage.sm{width:120px;height:110px}#chop .stage.sm .big{width:110px;height:110px}
 #chop .mg{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;width:min(400px,94vw)}
 #chop .mc{border:2px solid;border-radius:10px;background:linear-gradient(#3a2614,#22160b);padding:4px 2px;display:flex;flex-direction:column;align-items:center;gap:1px;text-align:center;animation:chp .35s cubic-bezier(.3,1.6,.5,1) both}
 #chop .mc.hot{box-shadow:0 0 14px rgba(255,211,90,.6)}
 #chop .mc .mp{height:62px;display:flex;align-items:center}#chop .mc .mp img{max-height:62px;max-width:100%}
 #chop .mc b{font-size:9.5px;line-height:1.1}#chop .mc small{font-size:9px;opacity:.8}
 #chop .rc .pic img.wim.big{max-height:120px}
 #chop{position:fixed;inset:0;z-index:30;display:none;align-items:center;justify-content:center;background:rgba(10,6,2,.72)}
 #chop.show{display:flex}
 #chop .op{display:flex;flex-direction:column;align-items:center;gap:12px;color:#fff}
 #chop .stage{position:relative;width:170px;height:140px;display:flex;align-items:center;justify-content:center}
 #chop .stage .big{width:190px;height:190px;object-fit:contain;position:relative;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5))}
 #chop .stage{width:200px;height:190px}
 #chinf{position:fixed;inset:0;z-index:31;display:none;align-items:center;justify-content:center;background:rgba(10,6,2,.6)}
 #chinf.show{display:flex}
 #chinf .ip{position:relative;width:min(340px,88vw);max-height:80vh;overflow:auto;background:linear-gradient(#3a2614,#22160b);border:2px solid #a8742e;border-radius:16px;padding:14px 14px 12px;color:#fff}
 #chinf .ix{position:absolute;right:10px;top:8px;font-style:normal;font-size:18px;cursor:pointer;opacity:.8}
 #chinf .ih{font-weight:900;font-size:18px;margin:0 0 6px}
 #chinf .isec{font-size:11.5px;text-transform:uppercase;letter-spacing:.6px;color:#ffd35a;font-weight:800;margin:10px 0 4px}
 #chinf .ir{display:flex;align-items:center;gap:8px;padding:4px 6px;border-radius:9px;background:rgba(255,255,255,.05);margin:3px 0;font-size:13px}
 #chinf .ir.sm{padding:5px 8px}
 #chinf .ir b{flex:1}#chinf .ir em{font-style:normal;font-weight:900;color:#9be37f}
 #chinf .iw{width:30px;height:38px;display:flex;align-items:center;justify-content:center}#chinf .iw img{max-height:38px;max-width:30px}
 #chinf .inote{font-size:11.5px;opacity:.75;margin:10px 0 0;line-height:1.4}
 #chop .stage.shake{animation:chsh .18s infinite}
 @keyframes chsh{0%,100%{transform:rotate(0)}25%{transform:rotate(-4deg)}75%{transform:rotate(4deg)}}
 #chop .rays{position:absolute;inset:-40px;border-radius:50%;background:radial-gradient(circle,var(--c) 0,rgba(255,220,120,.35) 35%,transparent 70%);animation:chr 1.6s ease-out}
 @keyframes chr{0%{transform:scale(.2);opacity:0}40%{opacity:1}100%{transform:scale(1)}}
 #chop .rc{display:flex;flex-direction:column;align-items:center;gap:5px;padding:12px 20px 14px;border-radius:18px;border:2px solid;background:linear-gradient(#3a2614,#22160b);min-width:200px;text-align:center;animation:chp .35s cubic-bezier(.3,1.6,.5,1)}
 @keyframes chp{0%{transform:scale(.6);opacity:0}100%{transform:scale(1);opacity:1}}
 #chop .rc small{font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#ffd35a;font-weight:900}
 #chop .rc .pic{height:120px;display:flex;align-items:center}#chop .rc .pic img{max-height:120px}
 #chop .rc b{font-size:19px}#chop .rc span{font-size:13px;opacity:.85}
 #chop .obt{display:flex;gap:8px}
 #chop .obt u{text-decoration:none;padding:10px 16px;border-radius:11px;font-weight:800;cursor:pointer;background:linear-gradient(#f0c35a,#c48a2c);color:#2a1708;box-shadow:0 2px 0 #7a4e18}
 #chop .obt u.again{background:linear-gradient(#5fc24a,#2f8a25);color:#fff;box-shadow:0 2px 0 #1c5a16}`;
 document.head.appendChild(css);
 if(window.__d3)Object.defineProperties(window.__d3,{KEYS:{get:()=>KEYS},CH2:{get:()=>CH2},GEM:{get:()=>GEM},GOLD:{get:()=>GOLD},openTier:{get:()=>openTier},rollTier:{get:()=>rollTier},BOSST:{get:()=>BOSST}});
}
