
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
    ${open?`<div class="cbt"><u class="buy ${GOLD.g>=CPRICE[t]&&CH2.n<DAY_LIM?"":"no"}" data-t="${t}" data-n="1"><i class="cn"></i>${fmtN(CPRICE[t])}</u><u class="opn ${KEYS.k&&CH2.n<DAY_LIM?"":"no"}" data-t="${t}" data-n="1">${KEY_SVG("#2a1708")} 1</u></div>
     <div class="cbt sm"><u class="buy ${GOLD.g>=CPRICE[t]*10&&CH2.n+10<=DAY_LIM?"":"no"}" data-t="${t}" data-n="10">x10 <i class="cn"></i>${fmtN(CPRICE[t]*10)}</u><u class="opn ${KEYS.k>=10&&CH2.n+10<=DAY_LIM?"":"no"}" data-t="${t}" data-n="10">x10 ${KEY_SVG("#2a1708")}</u></div>`
     :`<small>${TABLETS[t-1].n} ${__T("Tableti gerekli")}</small>`}</div>`;}).join("");
  return __TT`<div class="shtop"><span><i class="gm"></i><b>${fmtN(GEM.d)}</b></span><span>${KEY_SVG()}<b>${fmtN(KEYS.k)}</b></span><span>${KEY_SVG("#ff6a3d")}<b>${fmtN(KEYS.s)}</b></span><span class="lim">Bugün ${CH2.n}/${DAY_LIM}</span></div>
   ${SHMSG?`<div class="shmsg">${SHMSG}</div>`:""}
   <div class="sec">Kademe sandıkları</div><div class="chg">${cards}</div>
   <p class="note">Sandıktan o kademenin 5 silahından biri çıkar. Aynı silah tekrar çıkınca seviyesi artar; 300. seviyede tablet varsa bir üst kademeye geçer. Sandığı altınla ya da 1 anahtarla açabilirsin.</p>
   <div class="sec">Anahtar</div><div class="kyr"><div class="kic">${KEY_SVG()}</div><div class="kin"><b>Anahtar</b><small>Her görevden 1, her muhafızdan 2 anahtar düşer.</small></div>
    <u class="bk ${GEM.d>=KEY_GEM?"":"no"}" data-n="1">x1 <i class="gm"></i>${KEY_GEM}</u><u class="bk ${GEM.d>=KEY_GEM*10?"":"no"}" data-n="10">x10 <i class="gm"></i>${KEY_GEM*10}</u></div>
   <div class="sec">S Sandığı</div><div class="sbox"><i class="inf" data-t="7">!</i><div class="shd"><div class="kic">${chImg(7)}</div><div class="kin"><b>S Sandığı</b><small>Seçtiğin S silahı + ${TIER_NAMES[hiTier()]} silahları · elmasla ya da S anahtarıyla açılır</small></div></div>
    <div class="ssel">${SAPI.ST5.map(k=>`<i data-k="${k}" class="${SPC.sel===k?"on":""}"><img src="${(window.SIMG||{})[k]||""}" alt=""><small>${WNAME[k]}</small></i>`).join("")}</div>
    <div class="spit"><span>S silahı garanti: <b>${SPC.s}/${S_PITY}</b></span><span>5x garanti: <b>${SPC.f}/${F_PITY}</b></span></div>
    <div class="cbt"><u class="sbuy ${GEM.d>=S_PRICE?"":"no"}" data-n="1">Aç <i class="gm"></i>${S_PRICE}</u><u class="sbuy ${GEM.d>=S_PRICE10?"":"no"}" data-n="10">10 Aç <i class="gm"></i>${fmtN(S_PRICE10)}</u></div>
    <div class="cbt sm"><u class="skey ${KEYS.s>=1?"":"no"}" data-n="1">Aç ${KEY_SVG("#fff")} 1</u><u class="skey ${KEYS.s>=10?"":"no"}" data-n="10">10 Aç ${KEY_SVG("#fff")} 10</u></div></div>
   <p class="note">Elmas: her muhafız 5 elmas düşürür. Muhafızlar yenildikten 1 saat sonra yeniden doğar.</p>`;}
 function renderShop(){if(window.SH12)return SH12.render();sprLoad();shell("mag",__T("Mağaza"),"",shopHTML());const P2=PAN.mag;SHMSG="";
  P2.querySelectorAll(".inf").forEach(el=>el.onclick=e=>{e.stopPropagation();showInfo(+el.dataset.t);});
  P2.querySelectorAll(".buy").forEach(el=>el.onclick=()=>{const t=+el.dataset.t,m=+el.dataset.n||1;dayFix();
   if(CH2.n+m>DAY_LIM){SHMSG=__T("Bugünkü sandık sınırına ulaştın (100)");renderShop();return;}
   if(GOLD.g<CPRICE[t]*m){SHMSG=__T("Yeterli altının yok");renderShop();return;}
   openTier(t,m,"g");});
  P2.querySelectorAll(".opn").forEach(el=>el.onclick=()=>{const t=+el.dataset.t,m=+el.dataset.n||1;dayFix();
   if(CH2.n+m>DAY_LIM){SHMSG=__T("Bugünkü sandık sınırına ulaştın (100)");renderShop();return;}
   if(KEYS.k<m){SHMSG=__T("Anahtarın yok · görevlerden ve muhafızlardan kazanılır");renderShop();return;}openTier(t,m,"k");});
  P2.querySelectorAll(".skey").forEach(el=>el.onclick=()=>{const m=+el.dataset.n;if(KEYS.s<m){SHMSG=__T("Yeterli S anahtarın yok · geçişlerden kazanılır");renderShop();return;}
   KEYS.s-=m;saveKeys();openS(m,"k");});
  P2.querySelectorAll(".ssel i").forEach(el=>el.onclick=()=>{SPC.sel=el.dataset.k;saveSpc();renderShop();});
  P2.querySelectorAll(".sbuy").forEach(el=>el.onclick=()=>{const m=+el.dataset.n,c=m===10?S_PRICE10:S_PRICE;if(GEM.d<c){SHMSG=__T("Yeterli elmasın yok");renderShop();return;}
   GEM.d-=c;saveGem();updGem(true);openS(m,"g");});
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
   <p class="inote">${__T("S sandığı, açtığın en yüksek kademenin silahlarını da içerir. Elmasla ya da S anahtarıyla açılır.")}</p>`;}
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
   return{c,head,img:`<img class="wim big" src="${(window.SIMG||{})[r.k]||""}" alt="">`,name:"S "+WNAME[r.k],sub:__T("Sv ")+w.sl,hot:true,s:true};}
  const s=WSTATE[r.k],c=TIER_COL[s.tier];
  const head=r.kind==="new"?__T("Yeni silah!"):r.kind==="up"?__T("Kademe atladı!"):r.kind==="lvl"?"+"+r.n+" "+__T("seviye"):__T("Düşük kademe · altına çevrildi");
  const sub=r.kind==="gold"?"+"+fmtN(r.g)+" "+__T("altın"):__T("Sv ")+s.lvl+" · "+__T("Hasar ")+fmtN(weapDamage(r.k));
  return{c,head,img:wImg(r.k,s.tier,"big"),name:TIER_NAMES[s.tier]+" "+WNAME[r.k],sub,hot:r.kind==="new"||r.kind==="up"};}
 // ---- açılış animasyonu: düşüş → titreme → patlama → kartlar tek tek dönerek açılır ----
 const SPR=t=>`<div class="spr" data-t="${t}" style="background-image:url(tex/sandik3d/s${t}.webp)"></div>`;
 const setF=(el,k)=>{if(el)el.style.backgroundPosition=`${(k%6)*20}% ${Math.floor(k/6)*33.3333}%`;};
 let sprPre=false;const sprLoad=()=>{if(sprPre||window.CHFX)return;sprPre=true;for(let i=0;i<8;i++){const im=new Image();im.src=`tex/sandik3d/s${i}.webp`;}};
 function burstHTML(n,c){let h="";for(let i=0;i<n;i++){const a=Math.round(i*360/n+Math.random()*10),d=90+Math.round(Math.random()*110),z=4+Math.round(Math.random()*6);
  h+=`<i style="--a:${a}deg;--d:${d}px;--z:${z}px;background:${i%3?c:"#fff6c8"}"></i>`;}return h;}
 const CHCOL=["#ffa640","#ff7a2e","#ffc84d","#4de6ff","#b84dff","#5a8cff","#d6e8ff","#ff4714"];
 function playOpen(t,res,again){const one=res.length===1;
  const lv=res.some(q=>q.s)?"s":res.some(q=>q.hot)?"hot":"n",hc=lv==="s"&&t<7?"#ff5a2a":CHCOL[t];
  if(window.CHFX&&CHFX.ready)return CHFX.open({box:chop,t,res,hc,lv,img:CHIMG[t],show:()=>showRes(t,hc,lv,res,again)});
  chop.innerHTML=`<div class="op"><div class="st2 ${lv}" style="--c:${hc}"><div class="halo"></div><div class="rays2"></div><div class="chw">${SPR(t)}</div><div class="bst"></div></div></div><div class="fl"></div>`;
  chop.classList.add("show");const st=chop.querySelector(".st2");let fin=false;const T=[];
  const reveal=()=>{if(fin)return;fin=true;T.forEach(clearTimeout);T.forEach(clearInterval);clearInterval(jig);chop.onpointerup=null;showRes(t,hc,lv,res,again);};
  const sp=st.querySelector(".spr");setF(sp,0);let jig=null;
  T.push(setTimeout(()=>{st.classList.add("shk");vib(25);},420));
  T.push(setTimeout(()=>{st.classList.add("shk2");vib(40);let k=1;jig=setInterval(()=>{setF(sp,k);k=k%8+1;},65);},1000));
  T.push(setTimeout(()=>{clearInterval(jig);st.classList.remove("shk","shk2");st.classList.add("pop");let k=9;const an=setInterval(()=>{setF(sp,k);k++;if(k>23)clearInterval(an);},32);T.push(an);},1550));
  T.push(setTimeout(()=>{chop.querySelector(".fl").classList.add("go");st.querySelector(".bst").innerHTML=burstHTML(lv==="s"?40:28,hc);vib(lv==="s"?[60,40,90]:70);
   fxSparks(P.x,1,P.z,lv==="s"?26:14,lv==="s"?"255,110,50":"255,205,70",4);},1740));
  T.push(setTimeout(reveal,2200));
  setTimeout(()=>{chop.onpointerup=()=>reveal();},250);}
 function showRes(t,hc,lv,res,again){const one=res.length===1;
  const cards=res.map((q,i)=>one?`<div class="rc fp ${q.s?"sx":q.hot?"hot":""}" style="border-color:${q.c};--g:${q.c}"><small>${q.head}</small><div class="pic">${q.img}</div><b style="color:${q.c}">${q.name}</b><span>${q.sub}</span></div>`
   :`<div class="mc fp ${q.s?"sx":q.hot?"hot":""}" style="border-color:${q.c};--g:${q.c};animation-delay:${(i*0.11).toFixed(2)}s"><div class="mp">${q.img}</div><b style="color:${q.c}">${q.name}</b><small>${q.head}</small></div>`).join("");
  chop.innerHTML=`<div class="op"><div class="stage ${one?"":"sm"}"><div class="rays2 on" style="--c:${hc}"></div><div class="chw open">${SPR(t)}</div></div>${lv==="s"?`<div class="sstamp">S!</div>`:""}${one?cards:`<div class="mg" ${res.length<5?`style="grid-template-columns:repeat(${res.length},92px);justify-content:center"`:""}>${cards}</div>`}
   <div class="obt" style="animation-delay:${one?0.35:(res.length*0.11+0.3).toFixed(2)}s">${again?`<u class="again">${again.t}</u>`:""}<u class="ok">${__T("Tamam")}</u></div></div>`;
  chop.classList.add("show");setF(chop.querySelector(".chw.open .spr"),23);
  const done=()=>{chop.classList.remove("show");if(UIP.k==="mag")renderShop();};chop.querySelector(".ok").onclick=done;
  const ag=chop.querySelector(".again");if(ag)ag.onclick=again.f;}
 function openS(m,pay){if(opBusy)return;opBusy=true;
  const res=[];for(let i=0;i<m;i++)res.push(resCard(rollS()));opBusy=false;
  const c=m===10?S_PRICE10:S_PRICE;let ag=null;
  if(pay==="k"){if(KEYS.s>=m)ag={t:(m===10?__T("10 Aç"):__T("Bir tane daha aç"))+" · "+m+" 🔑",f:()=>{KEYS.s-=m;saveKeys();openS(m,"k");}};}
  else if(GEM.d>=c)ag={t:(m===10?__T("10 Aç"):__T("Bir tane daha aç"))+" · "+fmtN(c)+" 💎",f:()=>{GEM.d-=c;saveGem();updGem(true);openS(m,"g");}};
  playOpen(7,res,ag);}
 // ---- sandık açma: altınla (alıp hemen açar) ya da 1 anahtarla ----
 const chop=document.createElement("div");chop.id="chop";document.body.appendChild(chop);
 chop.addEventListener("pointerdown",e=>e.stopPropagation());
 let opBusy=false;
 // eski sürümde alınıp açılmamış sandıklar altın olarak geri verilir
 try{const r=CH2.c.reduce((a,n,t)=>a+n*CPRICE[t],0);if(r>0){GOLD.g+=r;saveGold();CH2.c=[0,0,0,0,0,0,0];saveCh2();}}catch(e){}
 const canPay=(t,m,pay)=>{dayFix();return CH2.n+m<=DAY_LIM&&(pay==="k"?KEYS.k>=m:GOLD.g>=CPRICE[t]*m);};
 function openTier(t,m=1,pay="g"){if(opBusy||!canPay(t,m,pay))return;opBusy=true;
  if(pay==="k"){KEYS.k-=m;saveKeys();}else{GOLD.g-=CPRICE[t]*m;saveGold();updGold();}
  CH2.n+=m;saveCh2();
  const res=[];for(let i=0;i<m;i++)res.push(resCard(rollTier(t),t));opBusy=false;
  const lbl=(m===10?__T("10 Aç"):__T("Bir tane daha aç"))+" · "+(pay==="k"?m+" 🔑":fmtN(CPRICE[t]*m)+" 🪙");
  playOpen(t,res,canPay(t,m,pay)?{t:lbl,f:()=>openTier(t,m,pay)}:null);}

 // ---- altınla geliştirme kalktı: silah detayında sandık bilgisi ve kademe atlama ----
 upWeap=function(k){const s=WSTATE[k];if(s.tier===6&&s.lvl>=WMAX)return 0;
  if(s.lvl>=WMAX){if(!tierOpen(s.tier+1))return 0;s.tier++;s.lvl=1;saveWeap();if(k===EQ){updWeapUI();tierUpFX();showOff();}vib(60);return 2;}
  setTimeout(()=>setTab("mag"),0);return 0;};
 fillWup=function(box,k){const s=WSTATE[k],l=box.querySelector(".wl"),b=box.querySelector(".wbtn"),sp=b.querySelector("span"),cn=b.querySelector(".cn");if(cn)cn.style.display="none";
  if(s.tier===6&&s.lvl>=WMAX){l.textContent=__T("Silah en yüksek seviyede");b.className="wbtn mx";sp.textContent="MAKS";return;}
  if(s.lvl>=WMAX){if(!tierOpen(s.tier+1)){l.innerHTML= __TT`<b>${TABLETS[s.tier].n} Tableti</b> gerekli<br><small>${TIER_NAMES[s.tier+1]} kademesine geçmek için</small>`;b.className="wbtn lk";sp.textContent=__T("Kilitli");return;}
   l.innerHTML= __TT`Kademe atla<br><small>${TIER_NAMES[s.tier]} → <b>${TIER_NAMES[s.tier+1]}</b></small>`;b.className="wbtn";sp.textContent=__T("Atla");return;}
  l.innerHTML= __TT`Sandıklardan aynı silah çıktıkça güçlenir<br><small>${window.SH12?L2("Bronz sandık","Bronze chest"):TIER_NAMES[s.tier]+__T(" sandıkları")} · Mağaza</small>`;b.className="wbtn";sp.textContent=__T("Mağaza");};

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
 #chop .obt u.again{background:linear-gradient(#5fc24a,#2f8a25);color:#fff;box-shadow:0 2px 0 #1c5a16}
 #up_mag .skey{background:linear-gradient(#b8452a,#6a1a08);box-shadow:0 2px 0 #3a0c02;color:#fff}#up_mag .skey .ksv{width:14px;height:14px}
 #chop .st2{position:relative;width:230px;height:230px;display:flex;align-items:center;justify-content:center}
 #chop .chw{position:relative;z-index:2;animation:chdrop .45s cubic-bezier(.5,0,.6,1.5) both}
 #chop .chw .big{width:190px;height:190px;object-fit:contain;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5))}
 @keyframes chdrop{0%{transform:translateY(-120vh) scale(.8)}70%{transform:translateY(0) scale(1.08,.86)}85%{transform:scale(.96,1.06)}100%{transform:scale(1)}}
 #chop .halo{position:absolute;inset:10px;border-radius:50%;background:radial-gradient(circle,var(--c) 0,transparent 68%);opacity:0;transition:opacity .4s}
 #chop .st2.shk .halo{opacity:.55;animation:hpl .5s ease-in-out infinite alternate}
 #chop .st2.shk2 .halo{opacity:.9;animation-duration:.2s}
 @keyframes hpl{from{transform:scale(.85)}to{transform:scale(1.15)}}
 #chop .st2.shk .chw{animation:chsh2 .16s linear infinite}
 #chop .st2.shk2 .chw{animation:chsh3 .08s linear infinite;filter:brightness(1.25)}
 @keyframes chsh2{0%,100%{transform:rotate(0)}25%{transform:rotate(-5deg) translateX(-3px)}75%{transform:rotate(5deg) translateX(3px)}}
 @keyframes chsh3{0%,100%{transform:rotate(0) scale(1.06)}25%{transform:rotate(-8deg) translate(-5px,-3px) scale(1.1)}75%{transform:rotate(8deg) translate(5px,-3px) scale(1.1)}}
 #chop .st2.pop .chw{animation:chpop .5s ease-out forwards}
 @keyframes chpop{0%{transform:scale(1)}40%{transform:scale(1.12)}100%{transform:scale(1.08)}}
 #chop .spr{width:230px;height:230px;background-size:600% 400%;background-repeat:no-repeat;filter:drop-shadow(0 8px 12px rgba(0,0,0,.55))}
 #chop .stage .spr{width:200px;height:200px}#chop .stage.sm .spr{width:120px;height:120px}
 #chop .rays2{position:absolute;inset:-70px;border-radius:50%;opacity:0;background:repeating-conic-gradient(from 0deg,var(--c) 0 7deg,transparent 7deg 22deg);-webkit-mask:radial-gradient(circle,#000 0,#000 25%,transparent 68%);mask:radial-gradient(circle,#000 0,#000 25%,transparent 68%)}
 #chop .st2.pop .rays2,#chop .rays2.on{opacity:.75;animation:rspin 6s linear infinite,rin .4s ease-out}
 #chop .st2.s .rays2,#chop .st2.s.pop .rays2{inset:-110px}
 @keyframes rspin{to{transform:rotate(360deg)}}@keyframes rin{from{opacity:0}}
 #chop .stage .rays2.on{inset:-80px}
 #chop .chw.open{animation:none;opacity:.55;transform:scale(.85)}
 #chop .bst{position:absolute;left:50%;top:50%;z-index:3}
 #chop .bst i{position:absolute;left:0;top:0;width:var(--z);height:var(--z);margin:calc(var(--z)/-2);border-radius:50%;box-shadow:0 0 8px currentColor;animation:bfly .75s cubic-bezier(.1,.8,.3,1) forwards}
 @keyframes bfly{0%{transform:rotate(var(--a)) translateY(0) scale(1.4);opacity:1}100%{transform:rotate(var(--a)) translateY(calc(-1*var(--d))) scale(.2);opacity:0}}
 #chop .fl{position:fixed;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:4}
 #chop .fl.go{animation:flsh .45s ease-out}
 @keyframes flsh{0%{opacity:0}15%{opacity:.9}100%{opacity:0}}
 #chop .fp{animation:cflip .5s cubic-bezier(.3,1.5,.5,1) both}
 @keyframes cflip{0%{transform:perspective(500px) rotateY(100deg) scale(.5);opacity:0;filter:brightness(3)}60%{opacity:1}100%{transform:perspective(500px) rotateY(0) scale(1);filter:brightness(1)}}
 #chop .fp.hot{box-shadow:0 0 16px var(--g)}
 #chop .fp.sx{box-shadow:0 0 22px #ff5a2a,0 0 44px rgba(255,90,42,.5);animation:cflip .5s cubic-bezier(.3,1.5,.5,1) both,sgl 1s ease-in-out .5s infinite alternate}
 @keyframes sgl{to{box-shadow:0 0 30px #ffb38a,0 0 60px rgba(255,90,42,.8)}}
 #chop .sstamp{font:900 54px system-ui;color:#ff6a3d;text-shadow:0 0 18px #ff5a2a,0 3px 0 #6a1a08;margin:-30px 0 -10px;animation:stmp .5s cubic-bezier(.3,1.8,.5,1) both}
 @keyframes stmp{0%{transform:scale(3) rotate(-15deg);opacity:0}100%{transform:scale(1) rotate(-6deg);opacity:1}}
 #chop .obt{animation:chp .3s ease-out both}`;
 document.head.appendChild(css);
 window.SHAPI={CPRICE,DAY_LIM,KEY_GEM,S_PRICE,S_PRICE10,S_PITY,F_PITY,CH2,saveCh2,dayFix,today,tierOpen,hiTier,rollTier,resCard,playOpen:(...a)=>playOpen(...a),openS,SPC,saveSpc,saveKeys,chImg,KEY_SVG,WT5,info:h=>{chinf.innerHTML=`<div class="ip"><i class="ix">✕</i>${h}</div>`;chinf.classList.add("show");},infoS:()=>infoHTML(7)};
 if(window.__d3)Object.defineProperties(window.__d3,{KEYS:{get:()=>KEYS},CH2:{get:()=>CH2},GEM:{get:()=>GEM},GOLD:{get:()=>GOLD},openTier:{get:()=>openTier},rollTier:{get:()=>rollTier},BOSST:{get:()=>BOSST},playOpen:{get:()=>playOpen},resCard:{get:()=>resCard}});
}
