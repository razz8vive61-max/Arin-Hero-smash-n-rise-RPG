// ================= v12: eşya sistemi — zırh parçaları (düşer, seviye atlar, set gücü verir) ve yeni envanter =================
SLOT_LV.splice(1);// ekstra silah yuvaları kalktı
const GS=["h","c","b"],GSN={h:()=>L2("Miğfer","Helmet"),c:()=>L2("Göğüslük","Chestplate"),b:()=>L2("Bot","Boots")};
const GSET=()=>[L2("Deri","Leather"),L2("Bakır","Copper"),L2("Bronz","Bronze"),L2("Demir","Iron"),L2("Obsidyen","Obsidian"),L2("Altın-Lapis","Gold-Lapis"),L2("Göksel","Celestial")];
const gName=(s,t)=>GSET()[t]+" "+GSN[s]();
const GMAX=50,GBASE={h:[2,3,4,5,6.5,8,10],c:[6,10,15,21,28,36,46],b:[2,3,4,5,6,7,8]},GINC={h:0.02,c:0.02,b:0.01},GSETP=[5,8,12,16,21,27,35];
let GEAR={h:{e:-1,o:{}},c:{e:-1,o:{}},b:{e:-1,o:{}}},GNEW=false;
try{const v=JSON.parse(localStorage.getItem("arin_gear")||"null");if(v)for(const s of GS)if(v[s]&&v[s].o)GEAR[s]=v[s];GNEW=localStorage.getItem("arin_gnew")==="1";}catch(e){}
const gVal=(s,t,l)=>GBASE[s][t]*(1+GINC[s]*((l||1)-1));
const gEq=s=>{const g=GEAR[s];return g.e>=0&&g.o[g.e]?gVal(s,g.e,g.o[g.e]):0;};
const gSetT=()=>{const t=GEAR.h.e;return t>=0&&GEAR.c.e===t&&GEAR.b.e===t?t:-1;};
const pcT=v=>{const n=(Math.round(v*10)/10).toString().replace(".",L2(",","."));return L2("%"+n,n+"%");},gPct=v=>"+"+pcT(v);
const gEff=(s,v)=>gPct(v)+" "+(s==="h"?L2("kritik şansı","crit chance"):s==="c"?L2("can","HP"):L2("hız","speed"));
function gearSync(){for(const s of GS){const g=GEAR[s];if(g.e>=0&&!g.o[g.e])g.e=-1;ZEQ[s]=g.e;ZLV[s]=g.e>=0?g.o[g.e]:1;}applyLv();try{localStorage.setItem("arin_gear",JSON.stringify(GEAR));}catch(e){}}
ST_crit=(o=>function(){return o()+gEq("h")/100;})(ST_crit);
ST_ms=(o=>function(){return o()*(1+gEq("b")/100);})(ST_ms);
applyLv=(o=>function(){const h=PL.hp;o();PL.hpMax=Math.round(PL.hpMax*(1+gEq("c")/100));PL.hp=Math.min(h,PL.hpMax);})(applyLv);
weapDamage=(o=>function(t){const s=gSetT();return Math.round(o(t)*(s<0?1:1+GSETP[s]/100));})(weapDamage);
{const full=PL.hp>=PL.hpMax-1;gearSync();if(full)PL.hp=PL.hpMax;}
const gNew=v=>{GNEW=v;try{localStorage.setItem("arin_gnew",v?"1":"0");}catch(e){}gDot();};
function gDot(){const b=bbar.querySelector('b[data-k="kah"]');if(!b)return;let d=b.querySelector(".gdot");if(!d){d=document.createElement("i");d.className="gdot";b.appendChild(d);}d.style.display=GNEW?"block":"none";}
// parça kazan: yeni parça / aynı parça +1 seviye / en üst seviyede altın
function gearAdd(s,t){const g=GEAR[s];let r;if(!g.o[t]){g.o[t]=1;r={s,t,kind:"new",l:1};if(g.e<0){g.e=t;r.on=true;}else if(t>g.e)gNew(true);}
 else if(g.o[t]<GMAX){g.o[t]++;r={s,t,kind:"lvl",l:g.o[t]};}
 else{const v=Math.round((GOLD_MOB[Math.min(4,t)][0]+GOLD_MOB[Math.min(4,t)][1])*10);GOLD.g+=v;saveGold();updGold(true);r={s,t,kind:"gold",g:v,l:GMAX};}
 const fl=PL.hp>=PL.hpMax-1;gearSync();if(fl)PL.hp=PL.hpMax;setTimeout(()=>setCheck(),900);return r;}
let GSAID=-1;GSAID=gSetT();
function setCheck(force){const t=gSetT();if(t<0){GSAID=-1;return;}if(t===GSAID&&!force)return;GSAID=t;banner(L2("Set tamamlandı!","Set complete!"),GSET()[t]+L2(" Set · "," Set · ")+gPct(GSETP[t])+L2(" hasar"," damage"));
 if(!invOpen){const c=TIER_COL[t],v=parseInt(c.slice(1),16),q=(v>>16)+","+(v>>8&255)+","+(v&255);riseK(q,"255,244,206",1.25);FX.push({k:"pillar",x:P.x,y:0,z:P.z,t:0,life:1.1,r:0.9,col:q});vib([40,40,90]);}}
const gRoll=r=>{const t=Math.max(0,Math.min(6,r));return t>0&&Math.random()<0.25?t-1:t;};
// ---- yaratıktan düşme: normal %2, iri %15, koruyucu ve tablet bekçisi kesin ----
const colRGB=c=>{const v=parseInt(c.slice(1),16);return(v>>16)+","+(v>>8&255)+","+(v&255);};
function gearDrop(x,z,r){const s=GS[Math.floor(Math.random()*3)],t=gRoll(r),q=gearAdd(s,t),c=colRGB(TIER_COL[t]),dl=0.35;
 spr(KC.streak,x,0,z,0.75,0.45,1.5,{m:"up",sy:9,col:c,dl,h:0.6});spr(KC.rune,x,0.1,z,0.3,1,1.4,{m:"gr",col:c,vr:1.6,dl,h:0.6});spr(KC.cross,x,0.8,z,0.4,1.3,0.45,{col:"255,246,220",dl});
 for(let k=0;k<3;k++)FX.push({k:"soul",x,y:0.6,z,t:0,life:1.15,dl:dl+0.45+k*0.07,col:c,ph:k*2.1,s:1.2});setTimeout(()=>gToast(q),1300);vib(30);return q;}
onKill=(o=>function(e){o(e);const r=Math.max(0,Math.min(6,e.r|0));if(e.boss||e.tg||Math.random()<(e.elite?0.15:0.02))gearDrop(e.x,e.z,r);})(onKill);
// ---- kazanılan parça bildirimi: oyunu durdurmaz ----
const gtEl=document.createElement("div");gtEl.id="gtoast";document.body.appendChild(gtEl);
const zIc=(s,t,cls="")=>`<i class="zic ${cls}" style="background-position:${(t/6*100).toFixed(3)}% ${GS.indexOf(s)*50}%"></i>`;
function gToast(q){const c=TIER_COL[q.t],d=document.createElement("div");d.className="gti";d.style.borderColor=c;d.style.boxShadow=`0 0 14px ${c}88`;
 d.innerHTML=`${zIc(q.s,q.t)}<div><small>${q.kind==="new"?L2("Yeni zırh!","New armor!"):q.kind==="lvl"?L2("Seviye ","Level ")+q.l:L2("En üst seviyede","Max level")}</small><b style="color:${c}">${gName(q.s,q.t)}</b><span>${q.kind==="gold"?"+"+fmtN(q.g)+L2(" altın"," gold"):q.on?L2("Kuşandın · ","Equipped · ")+gEff(q.s,gVal(q.s,q.t,1)):gEff(q.s,gVal(q.s,q.t,q.l))}</span></div>`;
 gtEl.appendChild(d);while(gtEl.children.length>3)gtEl.firstChild.remove();setTimeout(()=>d.classList.add("out"),3000);setTimeout(()=>d.remove(),3400);}
// ================= envanter =================
let GT="w",ZDET=null;
const JW=[["n",()=>L2("Kolye","Necklace"),'<path d="M5 4c0 8 3 11 7 11s7-3 7-11"/><path d="M12 15l3 3-3 4-3-4z"/>'],["k",()=>L2("Küpe","Earring"),'<path d="M12 8a3 3 0 1 0-3-3"/><path d="M12 8v3"/><path d="M12 11l3.5 4.5L12 21l-3.5-5.5z"/>'],["y",()=>L2("Yüzük","Ring"),'<circle cx="12" cy="15" r="6.5"/><path d="M9 8.6L8 4.5h8l-1 4.1"/>'],["m",()=>L2("Kemer","Belt"),'<rect x="2.5" y="9" width="19" height="6" rx="1.5"/><rect x="8.5" y="7" width="7" height="10" rx="1.5"/><path d="M12 10v4"/>']];
const RUNS='<u class="rn"><svg viewBox="0 0 40 12"><path d="M6 1.5L11 10.5H1z"/><rect x="15.5" y="2" width="8.5" height="8.5" rx="1"/><circle cx="34" cy="6.2" r="4.6"/></svg></u>';
const soonP=(t,x)=>`<div class="soonp"><b>${t}</b><span>${x}</span></div>`;
renderInv=(function(o){return function(){invTab="w";o();const hero=invUI.querySelector(".hero"),vw=invUI.querySelector(".view"),low=invUI.querySelector(".low");if(!hero||!vw||!low)return;
 const s4=hero.querySelector(".slots4");if(s4)s4.remove();
 const L=document.createElement("div"),R=document.createElement("div"),W=document.createElement("div");W.className="eqg";L.className=R.className="ecol";vw.parentNode.insertBefore(W,vw);W.append(L,vw,R);
 const S=HASW()&&WEAP.__s,wc=S?"#ff5a2a":TIER_COL[WEAP.tier];
 const box=(k,c,inner,lv,runs,on)=>`<div class="esl ${on?"on":""}" data-s="${k}"><div class="ebx" style="${on?`border-color:${c};box-shadow:inset 0 0 14px ${c}66`:""}">${inner}${lv?`<em style="background:${c}">${lv}</em>`:""}</div>${runs?RUNS:""}</div>`;
 L.innerHTML=box("w",wc,HASW()?(S?`<img class="wim" src="${(window.SIMG||{})[EQ]||""}" alt="">`:wImg(EQ,WEAP.tier)):"",HASW()?L2("Sv ","Lv ")+WEAP.lvl:"",true,HASW())
  +GS.map(s=>{const e=GEAR[s].e,c=e>=0?TIER_COL[e]:"#888";return box(s,c,zIc(s,Math.max(0,e),e<0?"gh":""),e>=0?L2("Sv ","Lv ")+GEAR[s].o[e]:"",true,e>=0);}).join("");
 R.innerHTML=JW.map(([k,n,p])=>`<div class="esl jw" data-s="${k}"><div class="ebx"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${p}</svg></div><small>${n()}</small></div>`).join("");
 const st=gSetT(),lv=hero.querySelector(".lv");if(st>=0){const b=document.createElement("div");b.className="setb";b.style.color=TIER_COL[st];b.innerHTML=`✦ ${GSET()[st]} ${L2("Set gücü","Set power")}: <b>${gPct(GSETP[st])} ${L2("hasar","damage")}</b>`;hero.insertBefore(b,lv);}
 const pop=hero.querySelector(".stpop");if(pop){const add=[];for(const s of GS)if(GEAR[s].e>=0)add.push([GSN[s](),gEff(s,gEq(s))]);if(st>=0)add.push([L2("Set gücü","Set power"),gPct(GSETP[st])+L2(" hasar"," damage")]);pop.innerHTML+=add.map(a=>`<div><span>${a[0]}</span><b>${a[1]}</b></div>`).join("");}
 const tb=low.querySelector(".tabsbar");tb.innerHTML=[["w",L2("Silah","Weapon")],["z",L2("Zırh","Armor")],["t",L2("Takı","Jewelry")],["r",L2("Rün","Runes")]].map(([k,n])=>`<b class="tb ${GT===k?"on":""}" data-g="${k}">${n}${k==="z"&&GNEW&&GT!=="z"?'<i class="gdot" style="display:block"></i>':""}</b>`).join("");
 const go=k=>{GT=k;INV_DET=null;ZDET=null;renderInv();};tb.querySelectorAll(".tb").forEach(el=>el.onclick=()=>go(el.dataset.g));
 const bd=low.querySelector(".bd");
 if(GT==="z"){if(GNEW)gNew(false);bd.innerHTML=zTab();bd.querySelectorAll(".zc.own").forEach(el=>el.onclick=()=>{ZDET=[el.dataset.s,+el.dataset.t];zDetail();});bd.querySelectorAll(".zall").forEach(el=>el.onclick=()=>{const t=+el.dataset.t;for(const s of GS)GEAR[s].e=t;gearSync();renderInv();setCheck();vib(30);});}
 else if(GT==="t")bd.innerHTML=soonP(L2("Takılar hazırlanıyor","Jewelry is on the way"),L2("Kolye, küpe, yüzük ve kemer çok yakında.","Necklace, earring, ring and belt are coming soon."));
 else if(GT==="r")bd.innerHTML=soonP(L2("Rünler hazırlanıyor","Runes are on the way"),L2("Silahının ve zırhının altındaki üç yuvaya takılacak.","They will go in the three sockets under your weapon and armor."));
 hero.querySelectorAll(".esl").forEach(el=>el.onclick=()=>{const k=el.dataset.s;if(k==="w"){if(HASW()&&!WEAP.__s){GT="w";ZDET=null;INV_DET=EQ;renderInv();}else go("w");}else if(GS.includes(k)){GT="z";INV_DET=null;ZDET=GEAR[k].e>=0?[k,GEAR[k].e]:null;renderInv();}else go("t");});
 if(GT!=="w"){const d=invUI.querySelector(".det");if(d)d.remove();}if(ZDET)zDetail();};})(renderInv);
function zTab(){const st=gSetT(),top=Math.max(...GS.map(s=>Math.max(-1,...Object.keys(GEAR[s].o).map(Number))));
 return GSET().map((n,t)=>{const own=GS.filter(s=>GEAR[s].o[t]).length,c=TIER_COL[t],hid=t>top+1;
  return`<div class="zr ${st===t?"on":""}" style="${own?`border-color:${c}77`:""}"><div class="zh"><b style="color:${own?c:"#b9a58c"}">${hid?"???":n+" Set"}</b><small>${own}/3 · ${gPct(GSETP[t])} ${L2("hasar","damage")}</small>${st===t?`<em>✓ ${L2("Açık","Active")}</em>`:own===3?`<u class="zall" data-t="${t}">${L2("Seti kuşan","Equip set")}</u>`:""}</div>
   <div class="zcs">${GS.map(s=>{const l=GEAR[s].o[t],on=GEAR[s].e===t;return`<div class="zc ${l?"own":""} ${on?"eq":""}" data-s="${s}" data-t="${t}" style="${l?`border-color:${c}`:""}">${zIc(s,t,l?"":"gh")}${l?`<em style="background:${c}">${L2("Sv ","Lv ")}${l}</em>`:""}${on?"<i>✓</i>":""}</div>`;}).join("")}</div></div>`;}).join("")
  +`<p class="note">${L2("Zırh, yaratıklardan ve Obsidyen sandıktan düşer. Aynı parça tekrar çıkınca seviyesi artar. Aynı setten 3 parça giyince set gücü açılır.","Armor drops from creatures and the Obsidian chest. Duplicates raise its level. Wear 3 pieces of one set to unlock its power.")}</p>`;}
function zDetail(){let d=invUI.querySelector(".det.zd");if(!ZDET){if(d)d.remove();return;}if(!d){d=document.createElement("div");d.className="det zd";invUI.appendChild(d);}
 const[s,t]=ZDET,l=GEAR[s].o[t]||1,c=TIER_COL[t],on=GEAR[s].e===t,v=gVal(s,t,l),cur=gEq(s),df=v-cur,own=GS.filter(q=>GEAR[q].o[t]).length;
 d.innerHTML=`<div class="dp" style="border-color:${c}"><i class="dx">✕</i><div class="dtop"><div class="pic zp" style="border-color:${c};box-shadow:0 0 16px ${c}66,inset 0 0 24px ${c}33">${zIc(s,t)}</div>
  <div class="dmeta"><div class="nm" style="color:${c}">${gName(s,t)}</div><small>${L2("Kademe","Tier")} ${t+1}/7</small><div class="bar"><i style="width:${l/GMAX*100}%;background:${c}"></i></div><div class="st">${L2("Sv","Lv")} ${l} / ${GMAX}</div>${on?`<div class="eqtag">✓ ${L2("Kuşanıldı","Equipped")}</div>`:""}</div></div>
  <div class="srows"><div><span>${L2("Verdiği güç","Bonus")}</span><b>${gEff(s,v)}</b></div>${l<GMAX?`<div><span>${L2("Sonraki seviye","Next level")}</span><b>${gPct(gVal(s,t,l+1))}</b></div>`:""}${!on&&GEAR[s].e>=0?`<div><span>${L2("Üstündekine göre","Versus equipped")}</span><b style="color:${df>=0?"#6dff7a":"#ff7a6a"}">${df>=0?"+":"−"}${pcT(Math.abs(df))}</b></div>`:""}
  <div><span>${GSET()[t]} Set (${own}/3)</span><b>${gPct(GSETP[t])} ${L2("hasar","damage")}</b></div></div>
  <div class="rsk">${L2("Rün yuvaları","Rune sockets")}${RUNS}<small>${L2("Yakında","Soon")}</small></div>
  <div class="go ${on?"dis":""}">${on?L2("Kuşanıldı","Equipped"):L2("Kuşan","Equip")}</div></div>`;
 const cl=()=>{ZDET=null;d.remove();};d.onpointerdown=e=>{if(e.target===d)cl();};d.querySelector(".dx").onclick=cl;
 const go=d.querySelector(".go:not(.dis)");if(go)go.onclick=()=>{GEAR[s].e=t;const fl=PL.hp>=PL.hpMax-1;gearSync();if(fl)PL.hp=PL.hpMax;ZDET=null;renderInv();setCheck();vib(25);};}
openInv=(o=>function(){ZDET=null;if(GNEW)GT="z";o();})(openInv);
closeInv=(o=>function(){ZDET=null;o();})(closeInv);
{const css=document.createElement("style");css.textContent=`
 .zic{display:block;width:100%;height:100%;background:url(tex/zirh_ikon.webp) 0 0/700% 300% no-repeat;filter:drop-shadow(0 2px 3px rgba(0,0,0,.6))}.zic.gh{filter:brightness(0) invert(.75) sepia(.9);opacity:.2}body.inv #tpbtn,body.uopen #tpbtn{display:none}
 #invui .eqg{display:flex;align-items:stretch;gap:6px}#invui .eqg .view{flex:1;min-width:0;height:min(37vh,322px)!important}
 #invui .ecol{width:60px;flex:0 0 60px;display:flex;flex-direction:column;justify-content:space-between}
 #invui .esl{cursor:pointer;text-align:center;line-height:1}#invui .esl .ebx{position:relative;height:58px;border-radius:12px;border:2px solid rgba(242,193,78,.28);background:radial-gradient(circle at 50% 40%,rgba(120,40,20,.55),rgba(20,6,4,.8));display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding:3px;overflow:hidden}
 #invui .esl .ebx img.wim{max-height:50px;max-width:50px}#invui .esl .ebx svg{width:30px;height:30px;color:rgba(242,193,78,.38)}
 #invui .esl em{position:absolute;right:2px;bottom:2px;font:900 9px/13px system-ui;color:#1a0c06;border-radius:5px;padding:0 4px}
 #invui .esl small{display:block;font-size:9.5px;opacity:.6;margin-top:3px;font-weight:700}
 .rn{display:block;text-decoration:none}.rn svg{width:48px!important;height:14px!important;fill:rgba(0,0,0,.45);stroke:rgba(242,193,78,.55);stroke-width:1.2;margin-top:2px}
 #invui .setb{text-align:center;font-size:12px;font-weight:800;margin:6px 0 0}#invui .setb b{color:#ffe9a8}
 #invui .low .tb{position:relative;font-weight:800;padding:8px 0}
 .gdot{display:none;position:absolute;top:-3px;right:-2px;width:11px;height:11px;border-radius:50%;background:#ff3b30;border:2px solid #3a0e06}#bbar .gdot{top:5px;right:calc(50% - 22px);z-index:2}#bbar b.mid .gdot{top:-22px;right:calc(50% - 30px)}
 .soonp{display:flex;flex-direction:column;gap:6px;align-items:center;justify-content:center;text-align:center;padding:44px 20px}.soonp b{font-size:16px;color:#ffd35a}.soonp span{font-size:12.5px;opacity:.75;line-height:1.5}
 #invui .zr{display:flex;align-items:center;gap:8px;padding:7px 8px;border-radius:13px;background:rgba(0,0,0,.24);border:1.5px solid rgba(255,255,255,.07);margin-bottom:7px}#invui .zr.on{background:rgba(242,193,78,.12)}
 #invui .zh{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:3px}#invui .zh b{font-size:13.5px}#invui .zh small{font-size:10.5px;opacity:.75}#invui .zh em{font:800 10.5px system-ui;color:#6dff7a}
 #invui .zall{text-decoration:none;font:900 10.5px system-ui;background:linear-gradient(#5fc24a,#2f8a25);color:#fff;border-radius:8px;padding:5px 9px;cursor:pointer}
 #invui .zcs{display:flex;gap:6px}#invui .zc{position:relative;width:56px;height:56px;border-radius:11px;border:1.5px solid rgba(255,255,255,.09);background:rgba(0,0,0,.32);box-sizing:border-box;padding:3px}#invui .zc.own{cursor:pointer;background:radial-gradient(circle at 50% 35%,rgba(150,60,30,.5),rgba(0,0,0,.35))}
 #invui .zc.eq{box-shadow:0 0 10px rgba(242,193,78,.55)}#invui .zc em{position:absolute;right:2px;bottom:2px;font:900 8.5px/12px system-ui;color:#1a0c06;border-radius:4px;padding:0 3px}#invui .zc>i:last-child:not(.zic){position:absolute;right:3px;top:1px;font-style:normal;font-weight:900;font-size:12px;color:#6dff7a;text-shadow:0 0 3px #000}
 #invui .det.zd{color:#fff}#invui .pic.zp{height:108px;padding:6px;box-sizing:border-box}#invui .rsk{display:flex;align-items:center;gap:8px;font-size:12px;opacity:.75;margin:2px 0 10px}#invui .rsk small{opacity:.8}
 #gtoast{position:fixed;right:8px;top:calc(50% - 66px);z-index:9;display:flex;flex-direction:column;align-items:flex-end;gap:6px;pointer-events:none}body.inv #gtoast,body.uopen #gtoast{visibility:hidden}
 .gti{display:flex;align-items:center;gap:8px;padding:5px 12px 5px 6px;border-radius:13px;border:2px solid;background:linear-gradient(90deg,rgba(64,16,8,.95),rgba(40,10,6,.82));color:#fff;animation:gtin .35s cubic-bezier(.3,1.5,.5,1)}.gti .zic{width:46px;height:46px;flex:none}.gti div{display:flex;flex-direction:column;gap:1px}.gti small{font-size:10px;font-weight:900;color:#ffd35a;text-transform:uppercase;letter-spacing:.5px}.gti b{font-size:13.5px}.gti span{font-size:11px;opacity:.85}
 .gti.out{opacity:0;transform:translateX(30px);transition:.35s}@keyframes gtin{0%{transform:translateX(60px) scale(.7);opacity:0}}`;document.head.appendChild(css);}
gDot();
