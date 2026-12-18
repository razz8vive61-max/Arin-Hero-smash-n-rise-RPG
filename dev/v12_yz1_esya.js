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
const gCap=(s,t)=>{const o=GEAR[s].o;let h=-1;for(let k=0;k<7;k++)if(o[k])h=k;return Math.min(t,h<0?0:h+(o[h]>=GMAX?1:0));};
const gRoll=r=>{const t=Math.max(0,Math.min(6,r));return t>0&&Math.random()<0.25?t-1:t;};
// ---- yaratıktan düşme: normal %2, iri %15, koruyucu ve tablet bekçisi kesin ----
const colRGB=c=>{const v=parseInt(c.slice(1),16);return(v>>16)+","+(v>>8&255)+","+(v&255);};
function gearDrop(x,z,r){const s=GS[Math.floor(Math.random()*3)],t=gCap(s,gRoll(r)),q=gearAdd(s,t),c=colRGB(TIER_COL[t]),dl=0.35;
 spr(KC.streak,x,0,z,0.75,0.45,1.5,{m:"up",sy:9,col:c,dl,h:0.6});spr(KC.rune,x,0.1,z,0.3,1,1.4,{m:"gr",col:c,vr:1.6,dl,h:0.6});spr(KC.cross,x,0.8,z,0.4,1.3,0.45,{col:"255,246,220",dl});
 for(let k=0;k<3;k++)FX.push({k:"soul",x,y:0.6,z,t:0,life:1.15,dl:dl+0.45+k*0.07,col:c,ph:k*2.1,s:1.2});setTimeout(()=>gToast(q),1300);vib(30);return q;}
onKill=(o=>function(e){o(e);const r=Math.max(0,Math.min(6,e.r|0));if(e.boss||e.tg||Math.random()<(e.elite?0.15:0.02))gearDrop(e.x,e.z,r);})(onKill);
// ---- kazanılan parça bildirimi: oyunu durdurmaz ----
const gtEl=document.createElement("div");gtEl.id="gtoast";document.body.appendChild(gtEl);
const zIc=(s,t,cls="")=>`<i class="zic ${cls}" style="background-position:${(t/6*100).toFixed(3)}% ${GS.indexOf(s)*50}%"></i>`;
function gToast(q){const c=TIER_COL[q.t],d=document.createElement("div");d.className="gti";d.style.borderColor=c;d.style.boxShadow=`0 0 14px ${c}88`;
 d.innerHTML=`${zIc(q.s,q.t)}<div><small>${q.kind==="new"?L2("Yeni zırh!","New armor!"):q.kind==="lvl"?L2("Seviye ","Level ")+q.l:L2("En üst seviyede","Max level")}</small><b style="color:${c}">${gName(q.s,q.t)}</b><span>${q.kind==="gold"?"+"+fmtN(q.g)+L2(" altın"," gold"):q.on?L2("Kuşandın · ","Equipped · ")+gEff(q.s,gVal(q.s,q.t,1)):gEff(q.s,gVal(q.s,q.t,q.l))}</span></div>`;
 gtEl.appendChild(d);while(gtEl.children.length>3)gtEl.firstChild.remove();setTimeout(()=>d.classList.add("out"),3000);setTimeout(()=>d.remove(),3400);}
const JW=[["n",()=>L2("Kolye","Necklace"),'<path d="M5 3c0 8 3 11 7 11s7-3 7-11"/><path d="M12 14l3.500 3.500L12 22l-3.500-4.500z" fill="currentColor"/>'],["k",()=>L2("Küpe","Earring"),'<path d="M12 8a3 3 0 1 0-3-3M12 8v3"/><path d="M12 11l4 5-4 6-4-6z" fill="currentColor"/>'],["y",()=>L2("Yüzük","Ring"),'<circle cx="12" cy="15" r="6.500"/><path d="M8.500 9L8 4.500h8L15.500 9z" fill="currentColor"/>'],["m",()=>L2("Kemer","Belt"),'<rect x="2" y="9" width="20" height="6" rx="1.500"/><rect x="8" y="6.500" width="8" height="11" rx="1.500" fill="currentColor"/>']];
// envanter ekranı: v12_yz4_menu.js
{const css=document.createElement("style");css.textContent=`
 .zic{display:block;width:100%;height:100%;background:url(tex/zirh_ikon.webp) 0 0/700% 300% no-repeat;filter:drop-shadow(0 2px 3px rgba(0,0,0,.6))}.zic.gh{filter:brightness(0) invert(.75);opacity:.2}body.inv #tpbtn,body.uopen #tpbtn{display:none}
 .gdot{display:none;position:absolute;top:-3px;right:-2px;width:11px;height:11px;border-radius:50%;background:#ff3b30;border:2px solid #1d1030}#bbar .gdot{top:5px;right:calc(50% - 22px);z-index:2}#bbar b.mid .gdot{top:-22px;right:calc(50% - 30px)}
 #gtoast{position:fixed;right:8px;top:calc(50% - 66px);z-index:9;display:flex;flex-direction:column;align-items:flex-end;gap:6px;pointer-events:none}body.inv #gtoast,body.uopen #gtoast{visibility:hidden}
 .gti{display:flex;align-items:center;gap:8px;padding:5px 12px 5px 6px;border-radius:13px;border:2px solid;background:linear-gradient(90deg,rgba(64,16,8,.95),rgba(40,10,6,.82));color:#fff;animation:gtin .35s cubic-bezier(.3,1.5,.5,1)}.gti .zic{width:46px;height:46px;flex:none}.gti div{display:flex;flex-direction:column;gap:1px}.gti small{font-size:10px;font-weight:900;color:#ffd35a;text-transform:uppercase;letter-spacing:.5px}.gti b{font-size:13.5px}.gti span{font-size:11px;opacity:.85}
 .gti.out{opacity:0;transform:translateX(30px);transition:.35s}@keyframes gtin{0%{transform:translateX(60px) scale(.7);opacity:0}}`;document.head.appendChild(css);}
gDot();
