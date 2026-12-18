// ================= v13: Arena menüsü (alt sekmeler: Savaş, Sıralama, Ödüller, Paketler) ve oyuncu vitrini =================
// ---- kopyaya vitrin bilgileri: silah seviyesi, takılar ----
aSnap=(o=>function(){const s=o();s.wl=WEAP&&WEAP.lvl|0;try{s.j={};for(const k of JS)s.j[k]=JEW[k]?JEW[k].e:-1;}catch(e){}return s;})(aSnap);
// ---- vitrin: rakibin Arin'i kuşandıklarıyla, sabit duruşta; altında eşyaları ve değerleri ----
const VTR={on:false,o:null,inst:null,view:null};window.VTR=VTR;let vDraw=false;
HASW=(o=>function(){return vDraw||o();})(HASW);
const vtEl=document.createElement("div");vtEl.id="avt";document.body.appendChild(vtEl);
["pointerdown","pointermove","pointerup","touchstart","touchmove","wheel"].forEach(t=>vtEl.addEventListener(t,e=>e.stopPropagation(),{passive:true}));
function aVitrin(o){if(!o||!o.s)return;VTR.o=o;const s=o.s,nm=String(o.n||"?").replace(/</g,"");
 const wi=s.s&&window.SIMG?SIMG[s.eq]:(WIMG[s.eq]||[])[s.t|0],wn=s.s?"S "+(WNAME[s.eq]||""):(TIER_NAMES[s.t|0]||"")+" "+(WNAME[s.eq]||"");
 const zz=GS.map((k,i)=>{const t=s.z?s.z[i]:-1;return t>=0?`<div class="vi">${zIc(k,t)}<span style="color:${TIER_COL[t]}">${gName(k,t)}</span></div>`:`<div class="vi off"><i class="vno"></i><span>${GSN[k]()} · ${L2("yok","none")}</span></div>`;}).join("");
 const jj=s.j?JS.filter(k=>s.j[k]>=0).map(k=>`<div class="vi">${jIc(k,s.j[k])}<span style="color:${TIER_COL[s.j[k]]}">${jName(k,s.j[k])}</span></div>`).join(""):"";
 const dps=Math.round((s.dmg||0)/Math.max(0.3,s.cd||1)),hp=s.v>=2?s.hp:s.hp*(window.HPK||1);
 vtEl.innerHTML=`<div class="vhd"><div class="vnm">${aBadge(o.lg|0,44)}<div><b>${nm}</b><small>${aLgName(o.lg|0)} · ${L2("Sv ","Lv ")}${o.lv}</small></div></div><i class="vx">✕</i></div>
  <div class="vview"></div>
  <div class="vbd"><div class="vpw"><small>${L2("GÜÇ","POWER")}</small><b>${fmtN(o.pw)}</b>${o.w!==undefined?`<span>${o.w|0} ${L2("galibiyet","wins")} · ${o.l|0} ${L2("yenilgi","losses")}</span>`:""}</div>
   <div class="vsc">${L2("Silah","Weapon")}</div><div class="vw">${wi?`<img src="${wi}" alt="">`:""}<div><b style="color:${s.s?"#ff8a4a":TIER_COL[s.t|0]}">${wn}</b>${s.wl?`<small>${L2("Sv ","Lv ")}${s.wl}</small>`:""}</div></div>
   <div class="vsc">${L2("Zırh","Armor")}</div><div class="vg">${zz}</div>
   ${jj?`<div class="vsc">${L2("Takılar","Jewelry")}</div><div class="vg">${jj}</div>`:""}
   <div class="vsc">${L2("Değerler","Stats")}</div><div class="vst"><div><small>${L2("Can","Health")}</small><b>${fmtN(hp)}</b></div><div><small>${L2("Hasar / sn","Damage / s")}</small><b>${fmtN(dps)}</b></div><div><small>${L2("Saldırı aralığı","Attack interval")}</small><b>${(s.cd||1).toFixed(2)} ${L2("sn","s")}</b></div></div></div>`;
 vtEl.className="show";document.body.classList.add("vtron");VTR.view=vtEl.querySelector(".vview");VTR.on=true;vtEl.querySelector(".vx").onclick=vClose;vib(10);}
function vClose(){VTR.on=false;vtEl.className="";document.body.classList.remove("vtron");vtEl.innerHTML="";}
render=(o=>function(t){if(!VTR.on||!VTR.o)return o(t);try{vRender(t);}catch(e){console.warn("vitrin",e);vClose();o(t);}})(render);
function vRender(t){const m=SK.want("arin");if(!m)return;if(!VTR.inst)VTR.inst=SK.inst("arin");const s=VTR.o.s;
 const sP=Object.assign({},P),sL=Object.assign({},LEGS),sD=PL.dead,sEQ=EQ,sW=WEAP,sZ=ZEQ,sH=M3.hero,sk=[M3.wk,M3.carry,M3.carryR],sC=CMB.cur,sI=invOpen,qs=invUI.querySelector;
 try{P.atk=0;P.moving=false;P.spd=0;P.flash=0;P.hold=0;PL.dead=0;EQ=s.eq&&M3.W[s.eq]?s.eq:"staff";WEAP={tier:Math.max(0,Math.min(6,s.t|0)),lvl:s.wl||1,__s:!!s.s};ZEQ={h:s.z?s.z[0]:-1,c:s.z?s.z[1]:-1,b:s.z?s.z[2]:-1};
  M3.hero=VTR.inst;M3.wk=0;M3.carry=1;M3.carryR=1;CMB.cur=null;invOpen=true;vDraw=true;invUI.querySelector=function(q){return q===".view"?VTR.view:qs.call(invUI,q);};
  renderPreview(t);oc.clearRect(0,0,ov.width,ov.height);}
 finally{invUI.querySelector=qs;vDraw=false;invOpen=sI;for(const k in P)if(!(k in sP))delete P[k];Object.assign(P,sP);Object.assign(LEGS,sL);PL.dead=sD;EQ=sEQ;WEAP=sW;ZEQ=sZ;M3.hero=sH;[M3.wk,M3.carry,M3.carryR]=sk;CMB.cur=sC;}}
async function aVitrinId(id){if(!id)return;if(id===CLD.uid&&ARN.me){aVitrin(Object.assign({},ARN.me,{s:aSnap(),pw:aPw(),lv:LV.l,n:PROF.nick}));return;}
 try{const{f,S}=await aDoc();const d=await S.getDoc(S.doc(f.db,ACOL,id));if(d.exists())aVitrin(Object.assign({id},d.data()));}catch(e){banner(L2("Vitrin açılamadı","Couldn't open profile"),"");}}
// ---- sekmeli Arena sayfası ----
ARN.tab="f";
const APK=[{n:1,c:50},{n:3,c:135},{n:5,c:210}],ABMAX=10;
const aEsc=s=>String(s||"?").replace(/</g,"");
aHTML=(o=>function(){const me=ARN.me;if(PROF.nick.charAt(0)==="#"||!me)return o();const c=aCycLeft(),T=ARN.tab;
 const hd=`<div class="evb"><u class="b back">‹</u><div><b>Arena</b><small>${L2("Döngü bitimine","Cycle ends in")} <u data-at>${mmss(c)}</u></small></div></div>`;
 const rk=ARN.rk,ri=rk?rk.findIndex(x=>x.id===CLD.uid):-1,left=aLeft();
 const hero=`<div class="ahero">${aBadge(me.lg,84)}<div class="ax"><small>${L2("LİGİN","LEAGUE")}</small><b style="color:${aLgCol(me.lg)}">${aLgName(me.lg)}</b><span>${me.cp|0} ${L2("puan","points")} · ${me.w|0}${L2("G","W")} ${me.l|0}${L2("M","L")}</span>${rk?`<div class="arb"><i style="width:${ri<0?0:Math.max(4,(1-ri/Math.max(1,rk.length-1))*100)}%"></i></div><small class="ars">${ri<0?L2("Bu döngüde henüz dövüşmedin","No fights this cycle yet"):L2(`Sıran: ${ri+1}. / ${rk.length}`,`Rank: ${ri+1} / ${rk.length}`)+(me.lg<ATOP&&ri<15?L2(" · yükselme sırasındasın"," · in promotion zone"):"")}</small>`:""}</div><i class="avme" title="vitrin">👁</i></div>`;
 let b="";
 if(T==="f"){b+=hero+`<div class="cmp afr"><span>${L2("Bugünkü dövüş hakkın","Fights left today")} <b>${left}/${AFREE+ALS.buy}</b></span>${left<=0?`<div class="big12 g agot" data-t="p">${L2("PAKETLER","PACKS")}</div>`:""}</div>
   <div class="sc2">${L2("Rakipler","Rivals")} <small>${L2("Vitrini için rakibe dokun","Tap a rival to see their gear")}</small><i class="aref ${Date.now()-ARN.rfT<10000?"off":""}">↻</i></div><div class="aops">`;
  if(!ARN.opps)b+=`<div class="anl">${L2("Rakip aranıyor…","Finding rivals…")}</div>`;
  else ARN.opps.forEach((op,i)=>{const d=op.pw/aPw(),ws=op.s||{},wi=ws.s&&window.SIMG?SIMG[ws.eq]:(WIMG[ws.eq]||[])[ws.t|0],zt=ws.z?Math.max(...ws.z):-1;
   b+=`<div class="aop"><div class="avt2" data-vo="${i}">${aBadge(op.lg|0,38)}<div class="aw">${wi?`<img src="${wi}" alt="">`:""}</div><div class="ax"><b>${aEsc(op.n)}</b><span>${aLgName(op.lg|0)} · ${L2("Sv ","Lv ")}${op.lv}</span><span>${L2("Güç","Power")} <em style="color:${d>1.1?"#ff8a7a":d<0.9?"#8df07a":"#ffe08a"}">${fmtN(op.pw)}</em>${zt>=0?` · ${L2("Zırh","Armor")} <em style="color:${TIER_COL[zt]}">${TIER_NAMES[zt]}</em>`:""}</span></div></div><div class="big12 ${left>0&&HASW()?"g":"no"} afg" data-o="${i}">${L2("SAVAŞ","FIGHT")}</div></div>`;});
  b+=`</div>`;if(ARN.log&&ARN.log.length)b+=`<div class="sc2">${L2("Sen yokken","While you were away")}</div><div class="alog">`+ARN.log.map(l=>`<div><b>${aEsc(l.n)}</b> ${l.w?L2("seni yendi","beat you"):L2("sana yenildi","lost to you")}</div>`).join("")+`</div>`;}
 else if(T==="r"){b+=`<div class="sc2">${L2("Lig sıralaması","League ranking")} <small>${aLgName(me.clg)} · ${L2("vitrin için isme dokun","tap a name for their gear")}</small></div>`;
  if(!rk)b+=`<div class="anl">${L2("Yükleniyor…","Loading…")}</div>`;
  else{const n=rk.length;b+=n?`<div class="alegend"><span class="lgu">${me.clg<ATOP?L2("İlk 15 yükselir","Top 15 move up"):L2("Göksel: sadece sıralama","Celestial: ranking only")}</span>${n>20?`<span class="lgd">${L2("Son 5 düşer","Bottom 5 move down")}</span>`:""}</div><div class="arks">`+rk.slice(0,100).map((r,i)=>`<div class="ark ${r.id===CLD.uid?"me":""} ${i<15&&me.clg<ATOP?"aku":""} ${n>20&&i>=n-5?"akd":""}" data-vid="${r.id}"><b>${i<3?["🥇","🥈","🥉"][i]:i+1}</b><span>${aEsc(r.n)}</span><small>${L2("Sv ","Lv ")}${r.lv||"?"}</small><em>${r.p}</em></div>`).join("")+`</div>`:`<div class="anl">${L2("Bu döngüde henüz kimse dövüşmedi","Nobody has fought this cycle yet")}</div>`;}}
 else if(T==="o"){const lg=me.lg,row=(a,w)=>`<div class="arw"><span>${a}</span><div class="evg s">${evIc(w)}</div></div>`;
  b+=`<div class="sc2">${L2("Günlük sıralama ödülü","Daily ranking reward")} <small>${aLgName(lg)}</small></div><div class="arws">`+
   row("🥇 1.",aDayRew(0,lg))+row("2. - 3.",aDayRew(1,lg))+row("4. - 10.",aDayRew(3,lg))+row("11. - 15.",aDayRew(10,lg))+row(L2("Diğer","Others"),aDayRew(20,lg))+`</div>`;
  b+=`<div class="sc2">${L2("Döngü sonu (72 saat)","Cycle end (72 hours)")}</div><div class="arws">`+(lg>=ATOP?row("🥇 1.",aCycRew(0,0,lg))+row("2. - 3.",aCycRew(0,1,lg))+row("4. - 10.",aCycRew(0,3,lg))+row(L2("Diğer","Others"),aCycRew(0,20,lg)):
   row(`<em class="arup">▲</em> ${L2("Yükselenler (ilk 15)","Promoted (top 15)")}`,aCycRew(1,0,lg))+row(`<em>■</em> ${L2("Ligde kalanlar","Stay")}`,aCycRew(0,0,lg))+row(`<em class="ardn">▼</em> ${L2("Düşenler (son 5)","Demoted (bottom 5)")}`,aCycRew(-1,0,lg)))+`</div>`;
  b+=`<div class="sc2">${L2("Her galibiyet","Every win")}</div><div class="arws">`+row(L2("Galibiyet","Win"),{g:evRd(evAvg(hiR())*12)})+`</div>`;
  b+=`<div class="sc2">${L2("Ligler","Leagues")}</div><div class="alads">`+ALG.map((L,i)=>`<div class="alad ${aLgI(lg)===i?"me":""}">${aBadge(i*3+(i===9?0:2),34)}<span style="color:${L[2]}">${L2(L[0],L[1])}</span></div>`).join("")+`</div><p class="nt">${L2("Ödüller ligle birlikte büyür. Günlük ödül ertesi gün, döngü ödülü döngü bitince Arena'ya girdiğinde verilir.","Rewards grow with your league. The daily reward is given the next day, the cycle reward when you open the Arena after the cycle ends.")}</p>`;}
 else{const can=ABMAX-ALS.buy;b+=`<div class="sc2">${L2("Dövüş hakkı paketleri","Fight packs")} <small>${L2(`Bugün alınabilir: ${can}`,`Can buy today: ${can}`)}</small></div><div class="apks">`+
  APK.map((p,i)=>`<div class="apk"><div class="apki">⚔<b>+${p.n}</b></div><div class="ax"><b>${p.n} ${L2("dövüş hakkı",p.n>1?"fights":"fight")}</b><span>${i?L2(`%${Math.round((1-p.c/(p.n*APK[0].c))*100)} indirimli`,`${Math.round((1-p.c/(p.n*APK[0].c))*100)}% off`):L2("Tek dövüş","Single fight")}</span></div><div class="big12 ${can>=p.n&&GEM.d>=p.c?"g":"no"} apb" data-p="${i}">${p.c} 💎</div></div>`).join("")+`</div>
  <p class="nt">${L2(`Her gün ${AFREE} ücretsiz dövüş hakkın var, gece yarısı yenilenir. Günde en fazla ${ABMAX} hak satın alınabilir.`,`You get ${AFREE} free fights every day, refilled at midnight. Up to ${ABMAX} more can be bought per day.`)}</p>`;}
 const tabs=[["f","⚔",L2("Savaş","Fight")],["r","🏆",L2("Sıralama","Ranking")],["o","🎁",L2("Ödüller","Rewards")],["p","💎",L2("Paketler","Packs")]];
 return hd+`<div class="atb">${b}</div><div class="atabs">`+tabs.map(([k,ic,nm])=>`<b class="${T===k?"on":""}" data-t="${k}"><i>${ic}</i>${nm}</b>`).join("")+`</div>`;})(aHTML);
renderPanel=(o=>function(k){o.apply(this,arguments);if(k!=="etk"||EV!=="arn")return;const p=PAN.etk;
 p.querySelectorAll("[data-t]").forEach(el=>el.onclick=()=>{ARN.tab=el.dataset.t;vib(8);if(ARN.tab==="r"&&(!ARN.rk||Date.now()-ARN.rkT>30000))aRank();renderPanel("etk");const bd=p.querySelector(".bd");if(bd)bd.scrollTop=0;});
 p.querySelectorAll("[data-vo]").forEach(el=>el.onclick=()=>{const op=ARN.opps&&ARN.opps[+el.dataset.vo];if(op)aVitrin(op);});
 p.querySelectorAll("[data-vid]").forEach(el=>el.onclick=()=>aVitrinId(el.dataset.vid));
 const me=p.querySelector(".avme");if(me)me.onclick=()=>aVitrinId(CLD.uid);
 p.querySelectorAll(".apb").forEach(el=>el.onclick=()=>{const pk=APK[+el.dataset.p];if(ALS.buy+pk.n>ABMAX){banner(L2("Bugünkü satın alma sınırı doldu","Today's purchase limit reached"),"");return;}if(GEM.d<pk.c){banner(L2("Yeterli elmas yok","Not enough gems"),"");return;}
  GEM.d-=pk.c;saveGem();updGem(true);ALS.buy+=pk.n;alsSave();vib([20,20,40]);banner(L2(`+${pk.n} dövüş hakkı`,`+${pk.n} fights`),"");renderPanel("etk");});})(renderPanel);
// sıralama yüklenince sekme yenilensin
aRank=(o=>async function(){await o();if(UIP.k==="etk"&&EV==="arn"&&(ARN.tab==="r"||ARN.tab==="f"))renderPanel("etk");})(aRank);
{const css=document.createElement("style");css.textContent=`
 .atb{min-height:calc(100vh - 290px);padding-bottom:8px}.atabs{position:sticky;bottom:-12px;z-index:5;display:flex;gap:5px;margin:0 -2px;padding:7px 6px calc(7px + env(safe-area-inset-bottom,0px));border-radius:18px 18px 0 0;background:linear-gradient(#3a2152,#1d1030);border:2px solid var(--gd);border-bottom:0;box-shadow:0 -6px 18px rgba(0,0,0,.5)}
 .atabs b{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 0 5px;border-radius:12px;font:800 11px var(--fN);color:#cdbbe0;cursor:pointer}.atabs b i{font-style:normal;font-size:19px;line-height:22px;filter:grayscale(.6)}.atabs b.on{background:linear-gradient(#8a1d2c,#4a0f1a);color:#ffe08a;box-shadow:inset 0 0 0 1.5px #ffb070}.atabs b.on i{filter:none}
 .ahero{position:relative}.avme{position:absolute;right:10px;top:10px;font-style:normal;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.35);cursor:pointer;font-size:16px}
 .aop .avt2{flex:1;min-width:0;display:flex;align-items:center;gap:11px;cursor:pointer}.sc2 small{display:inline}
 .ark{cursor:pointer}.ark small{font:700 11px var(--fN);opacity:.7}.alegend{display:flex;gap:8px;margin:0 2px 8px;font:800 11px var(--fN)}.alegend span{padding:4px 9px;border-radius:9px;background:rgba(27,16,41,.9)}.alegend .lgu{box-shadow:inset 3px 0 0 #7be45c}.alegend .lgd{box-shadow:inset 3px 0 0 #ff6a5a}
 .arws{display:flex;flex-direction:column;gap:6px;margin:0 2px 12px}.arw{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:13px;background:rgba(27,16,41,.9);font:800 13px var(--fN)}.arw>span{flex:none;min-width:96px}.arw em{font-style:normal}.arw em.arup{color:#7be45c}.arw em.ardn{color:#ff6a5a}
 .alads{display:grid;grid-template-columns:repeat(5,1fr);gap:7px;margin:0 2px 8px}.alad{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 2px;border-radius:13px;background:rgba(27,16,41,.85);font:800 10.5px var(--fN);text-align:center}.alad.me{box-shadow:0 0 0 2px #ffe08a,0 0 14px rgba(255,224,138,.4)}
 .apks{display:flex;flex-direction:column;gap:9px;margin:0 2px 10px}.apk{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:16px;background:linear-gradient(100deg,#4b1d3a,#1d1230);border:1.5px solid rgba(255,176,112,.45)}.apk .ax{flex:1}.apk .ax b{display:block;font:900 15px var(--fT);color:#ffe9b8}.apk .ax span{font:700 11.5px var(--fN);color:#8df07a}.apki{width:50px;height:50px;flex:none;border-radius:14px;background:radial-gradient(circle at 40% 35%,#ff9a6a,#8a1d2c);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:18px;line-height:20px;color:#fff}.apki b{font:900 13px var(--fN)}.apk .big12{flex:none;padding:10px 12px;font-size:13px}
 body.vtron>*:not(#avt):not(#gl):not(style):not(script){visibility:hidden!important}
 #avt{position:fixed;inset:0;z-index:58;display:none;flex-direction:column;background:transparent;color:#fff}#avt.show{display:flex}
 #avt .vhd{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 12px) 14px 10px;background:linear-gradient(#3a2152,#24143a);border-bottom:2px solid var(--gd)}.vnm{flex:1;display:flex;align-items:center;gap:10px;min-width:0}.vnm b{display:block;font:900 19px var(--fT);color:#ffe9b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vnm small{font:700 12px var(--fN);opacity:.85}.vx{font-style:normal;width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.4);font:900 16px system-ui;cursor:pointer}
 #avt .vview{flex:none;height:40vh;border-bottom:2px solid var(--gd)}#avt .vbd{flex:1;overflow:auto;padding:12px 12px 24px;background:linear-gradient(#24143a,#140b20)}
 .vpw{text-align:center;margin-bottom:6px}.vpw small{display:block;font:800 10.5px var(--fN);letter-spacing:2px;color:#ffdf94}.vpw b{font:900 30px/1.1 var(--fN);color:#fff2c4}.vpw span{display:block;font:700 12px var(--fN);opacity:.8}
 .vsc{margin:12px 0 6px;font:900 12px var(--fN);letter-spacing:1px;color:#ffdf94;text-transform:uppercase}.vw{display:flex;align-items:center;gap:12px;padding:9px 12px;border-radius:14px;background:rgba(0,0,0,.3)}.vw img{width:52px;height:52px;object-fit:contain}.vw b{display:block;font:900 15px var(--fT)}.vw small{font:700 12px var(--fN);opacity:.85}
 .vg{display:grid;grid-template-columns:1fr 1fr;gap:6px}.vi{display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:12px;background:rgba(0,0,0,.3);font:800 11.5px var(--fN)}.vi i{width:30px!important;height:30px!important;flex:none}.vi.off{opacity:.45}.vno{border-radius:8px;background:rgba(255,255,255,.08)}
 .vst{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px}.vst div{padding:8px 4px;border-radius:12px;background:rgba(0,0,0,.3);text-align:center}.vst small{display:block;font:700 10.5px var(--fN);opacity:.8}.vst b{font:900 15px var(--fN);color:#ffe08a}`;document.head.appendChild(css);}

setInterval(()=>{if(VTR.on&&(ARN.on||!(UIP.k==="etk"&&EV==="arn")))vClose();},300);
