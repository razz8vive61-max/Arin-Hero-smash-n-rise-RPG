// ================= v12: yeni menüler — mor gece teması, tam ekran sayfalar =================
const YI={sw:'<svg viewBox="0 0 24 24"><path d="M20 3l-9 9 2 2 8-9zM9.500 13.500l-5 5 1.500 1.500 5-5zM6.500 12l5.500 5.500-1.600 1.600L4.900 13.600z" fill="#ffb45a"/></svg>',
 hp:'<svg viewBox="0 0 24 24"><path d="M12 21C4 15 2.500 10.500 4.200 7.200 6 4 10 4 12 7.300 14 4 18 4 19.800 7.200 21.500 10.500 20 15 12 21z" fill="#ff5a6a"/></svg>',
 cr:'<svg viewBox="0 0 24 24"><path d="M12 1.500l2.700 6.800 7.300.5-5.600 4.700 1.800 7L12 16.700 5.800 20.500l1.800-7L2 8.800l7.300-.5z" fill="#ffe05a"/></svg>',
 sp:'<svg viewBox="0 0 24 24"><path d="M13 2L4 14h6l-2 8 10-13h-6.500z" fill="#5ae0ff"/></svg>',
 sh:'<svg viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5.500-3.500 9-8 11-4.500-2-8-5.500-8-11V5z" fill="#9fd0ea"/></svg>',
 rg:'<svg viewBox="0 0 24 24"><path d="M12 21C4 15 2.500 10.500 4.200 7.200 6 4 10 4 12 7.300 14 4 18 4 19.800 7.200 21.500 10.500 20 15 12 21z" fill="#6fdc6a"/><path d="M12 9v7M8.500 12.500h7" stroke="#fff" stroke-width="2.400" stroke-linecap="round"/></svg>',
 cd:'<svg viewBox="0 0 24 24"><path d="M12 1l2.600 6.200L21 5l-2.400 6.200L23 15l-6.600.8L15 23l-3.600-5.600L5 21l1.200-6.800L1 11l6.500-1.600L7 3l4 3.500z" fill="#ff9a3a"/></svg>',
 as:'<svg viewBox="0 0 24 24" fill="none" stroke="#ffd76a" stroke-width="2.600" stroke-linecap="round"><path d="M4 18C5 9 10 5 19 5M8 20c1-7 4-9 11-9M13 21c.500-4 2-5 6-5"/></svg>',
 ls:'<svg viewBox="0 0 24 24"><path d="M12 2c4.500 6 7 9 7 12.500a7 7 0 0 1-14 0C5 11 7.500 8 12 2z" fill="#ff4a5a"/><path d="M9 14a3.200 3.200 0 0 0 3 3.600" stroke="#ffc0c6" stroke-width="1.800" fill="none" stroke-linecap="round"/></svg>',
 db:'<svg viewBox="0 0 24 24"><path d="M18 2L9 12l2 2L20 4zM8 13l-4 5 1.500 1.500 4.500-4.500zM6 2l9 10-2 2L4 4zM16 13l4 5-1.500 1.500-4.500-4.500z" fill="#ffd0a0"/></svg>',
 tr:'<svg viewBox="0 0 24 24" fill="none" stroke="#ffd0a0" stroke-width="2.800" stroke-linecap="round"><path d="M5 20L11 4M10.500 20l6-16M16 20l4-11"/></svg>',
 gu:'<svg viewBox="0 0 24 24"><path d="M12 2c5.500 0 9 3.800 9 8.600 0 3-1.400 5-3.500 6.400V21h-11v-4C4.400 15.600 3 13.600 3 10.600 3 5.800 6.500 2 12 2z" fill="#ffe9c0"/><circle cx="8.500" cy="11" r="2.200" fill="#3a1d4a"/><circle cx="15.500" cy="11" r="2.200" fill="#3a1d4a"/><path d="M10 21v-3M14 21v-3" stroke="#3a1d4a" stroke-width="1.600"/></svg>',
 bk:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'};
const ySt={guc:"sw",can:"hp",reg:"rg",ms:"sp",crit:"cr",critd:"cd",as:"as",ls:"ls",dbl:"db",tri:"tr"};
const yNum=n=>n<1e6?Math.round(n).toLocaleString(L2("tr-TR","en-US")):fmtN(n);
const yChips=()=>`<div class="ychs"><div class="gd chip"><i class="cn"></i><b>${fmtN(GOLD.g)}</b></div><div class="chip gmc"><i class="gm"></i><b>${fmtN(GEM.d)}</b></div></div>`;
// bütün sekmeler aynı tam ekran sayfa düzeninde
shell=function(k,title,sub,body){PAN[k].innerHTML=`<div class="panel"><div class="hd"><span>${title}</span>${yChips()}<i class="x">${YI.bk}</i></div>${sub?`<div class="tabsbar">${sub}</div>`:""}<div class="bd">${body}</div></div>`;PAN[k].querySelector(".x").onclick=closeAllPanels;};
updGold=(o=>function(b){o(b);document.querySelectorAll(".upan.show .gd:not(.tpg) b,#invui .gd b").forEach(x=>x.textContent=fmtN(GOLD.g));})(updGold);
window.updGem=(o=>function(b){o(b);document.querySelectorAll(".upan.show .gmc b,#invui .gmc b").forEach(x=>x.textContent=fmtN(GEM.d));})(window.updGem);

// ================= güç puanı =================
const wRate=(k,t)=>1/(k==="staff"?Math.max(0.7,STAFF_ATK[Math.min(t,STAFF_ATK.length-1)].dur+0.12):WATK[k].cd);
function pwNow(){const cr=Math.min(1,(EQ==="dagger"?0.25:0.15)+ST_crit()),d=HASW()?weapDamage()*(1+cr*(ST_cm()-1))*wRate(EQ,WEAP.tier)*ST_as():0;
 return(d*4+hpTot()+regTot()*6)*(1+(ST_ms()-1)*0.5)*(1+(rv("res")+rv("heal"))*0.0006);}
const yTb=s=>GEAR[s]||JEW[s],yVal=(s,t,l)=>GEAR[s]?gVal(s,t,l):jVal(s,t,l),yEf=(s,v)=>GEAR[s]?gEff(s,v):jEff(s,v);
// w:{k,s} silah, g:{h,c,b} kademe — geçici olarak takılmış gibi hesaplar
function pwWith(w,g){const e=EQ,W0=WEAP,sv={};if(w){EQ=w.k;WEAP=w.s?{tier:6,lvl:Math.max(1,WSTATE[w.k].sl),__s:true,k:w.k}:WSTATE[w.k];}if(g)for(const s in g){sv[s]=yTb(s).e;yTb(s).e=g[s];}
 try{return pwNow();}finally{EQ=e;WEAP=W0;for(const s in sv)yTb(s).e=sv[s];}}
function dmOf(w){const e=EQ,W0=WEAP;EQ=w.k;WEAP=w.s?{tier:6,lvl:Math.max(1,WSTATE[w.k].sl),__s:true,k:w.k}:WSTATE[w.k];try{return weapDamage();}finally{EQ=e;WEAP=W0;}}
const onW=()=>HASW()?{k:EQ,s:!!WEAP.__s}:null,sameW=(a,b)=>!!a&&!!b&&a.k===b.k&&!!a.s===!!b.s;
function yItems(){const P0=pwNow(),cw=onW(),r=[];
 for(const k of Object.keys(WNAME)){if(CHEST.own[k]){const w={k,s:false},on=sameW(w,cw);r.push({ty:"w",w,t:WSTATE[k].tier,l:WSTATE[k].lvl,on,up:!on&&pwWith(w)>P0*1.02});}
  if(WSTATE[k].s){const w={k,s:true},on=sameW(w,cw);r.push({ty:"w",w,t:7,l:WSTATE[k].sl,on,up:!on&&pwWith(w)>P0*1.02});}}
 for(const s of GS)for(const q in GEAR[s].o){const t=+q,on=GEAR[s].e===t;r.push({ty:"z",s,t,l:GEAR[s].o[t],on,up:!on&&pwWith(null,{[s]:t})>P0*1.0001});}
 for(const s of JS)for(const q in JEW[s].o){const t=+q,on=JEW[s].e===t;r.push({ty:"t",s,t,l:JEW[s].o[t],on,up:!on&&pwWith(null,{[s]:t})>P0*1.0001});}
 // kademe yüksekten düşüğe; aynı kademede silah, miğfer, göğüslük, bot sırası; sonra seviye
 const od=i=>i.ty==="w"?0:i.ty==="z"?1+GS.indexOf(i.s):5+JS.indexOf(i.s);return r.sort((a,b)=>b.t-a.t||od(a)-od(b)||b.l-a.l);}
// en güçlü takım: her silah ve her zırh birleşimi denenir (set gücü de sayılır)
function yBest(){const cand={};for(const s of GS){const o=Object.keys(GEAR[s].o).map(Number).sort((a,b)=>gVal(s,b,GEAR[s].o[b])-gVal(s,a,GEAR[s].o[a]));cand[s]=o.length?o:[-1];}
 let best=null,bp=-1;const cw=onW(),ws=yItems().filter(i=>i.ty==="w").map(i=>i.w);const g0={h:cand.h[0],c:cand.c[0],b:cand.b[0]};let bw=cw,wp=cw?pwWith(cw,g0)*1.02:-1;for(const w of ws){const p=pwWith(w,g0);if(!sameW(w,cw)&&p>wp){wp=p;bw=w;}}
 const sets=[g0];for(let t=0;t<7;t++)if(GS.every(s=>GEAR[s].o[t]))sets.push({h:t,c:t,b:t});
 for(const g of sets){const p=pwWith(bw,g);if(p>bp){bp=p;best={w:bw,g};}}
 if(best)for(const s of JS){const o=Object.keys(JEW[s].o).map(Number).sort((a,b)=>jVal(s,b,JEW[s].o[b])-jVal(s,a,JEW[s].o[a]));if(o.length)best.g=Object.assign({},best.g,{[s]:o[0]});}return best;}
const yCol=i=>i.ty==="w"&&i.w.s?"#ff5a2a":TIER_COL[i.t];
const YLT=["#dca578","#ff9d63","#ffd76a","#b4dcf2","#cfa8ff","#9dbcff","#fff0c0"],yTx=i=>i.ty==="w"&&i.w.s?"#ff9a6a":YLT[i.t];// koyu zeminde okunan kademe yazı renkleri
const yImg=i=>i.ty==="w"?(i.w.s?`<img class="pw" src="${(window.SIMG||{})[i.w.k]||""}" alt="">`:`<img class="pw r" src="${WIMG[i.w.k][i.t]}" alt="">`):i.ty==="t"?jIc(i.s,i.t):zIc(i.s,i.t);
const yName=i=>i.ty==="w"?(i.w.s?"S "+WNAME[i.w.k]:TIER_NAMES[i.t]+" "+WNAME[i.w.k]):i.ty==="t"?jName(i.s,i.t):gName(i.s,i.t);
const lvT=l=>L2("Sv ","Lv ")+l;
const SOC=`<span class="soc">${["M8 1.500L15 14H1z","M2 2h12v12H2z","M8 1.500a6.500 6.500 0 1 0 .01 0z"].map(d=>`<svg viewBox="0 0 16 16"><path d="${d}" fill="#24142c" stroke="#ffe08a" stroke-width="1.600"/></svg>`).join("")}</span>`;
const yCell=(i,x={})=>`<div class="it2 ${i.ty==="w"&&i.w.s?"s":""}" style="--c:${yCol(i)}" ${x.a||""}><span class="pc">${yImg(i)}</span><em>${lvT(i.l)}</em>${x.up&&i.up?'<span class="uar">▲</span>':""}${x.eq&&i.on?'<span class="eq">✓</span>':""}</div>`;
const jw2=p=>`<svg class="j" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${p}</svg>`;

// ================= kahraman ekranı =================
let YI12=false,YF="all",YS=null,YP=0;
const ySheet=document.createElement("div");ySheet.id="ysh";document.body.appendChild(ySheet);
ySheet.addEventListener("pointerdown",e=>{e.stopPropagation();if(e.target===ySheet)yClose();});
function yClose(){ySheet.classList.remove("show");YS=null;}
function yOpen(h){ySheet.innerHTML=`<div class="sheet"><i class="sx">${YI.bk}</i>${h}</div>`;ySheet.classList.add("show");ySheet.querySelector(".sx").onclick=yClose;}
renderInv=function(){const old=invUI.querySelector(".bag .gr"),top=old?old.scrollTop:0,IT=yItems(),pw=Math.round(pwNow()),n=xpNeed(LV.l),cw=IT.find(i=>i.ty==="w"&&i.on),st=gSetT();
 const emp=(k,sv)=>`<div class="it2 emp" data-e="${k}">${sv}</div>`,SV={h:zIc("h",0,"gh"),c:zIc("c",0,"gh"),b:zIc("b",0,"gh")};
 const L=(cw?yCell(cw,{a:`data-i="${IT.indexOf(cw)}"`}):emp("w",YI.sw))+GS.map(s=>{const i=IT.findIndex(q=>q.ty==="z"&&q.s===s&&q.on);return i<0?emp("z",SV[s]):yCell(IT[i],{a:`data-i="${i}"`});}).join("");
 const R=JW.map(([k,nm,p])=>{const i=IT.findIndex(q=>q.ty==="t"&&q.s===k&&q.on);return i<0?`<div class="it2 emp jw" data-e="t">${jw2(p)}<small>${nm()}</small></div>`:yCell(IT[i],{a:`data-i="${i}"`});}).join("");if(YF==="r"&&!rOn())YF="all";
 const cr=((EQ==="dagger"?25:15)+ST_crit()*100),ms=Math.round((ST_ms()-1)*100),own=t=>GS.filter(s=>GEAR[s].e===t).length,bt=st>=0?st:[6,5,4,3,2,1,0].reduce((a,t)=>own(t)>own(a)?t:a,0),nb=own(bt);
 const F=[["all",L2("Hepsi","All")],["w",YI.sw],["z",YI.sh],["t",`<svg viewBox="0 0 24 24" fill="none" stroke="#ffd76a" stroke-width="2.200">${JW[2][2]}</svg>`],...(rOn()?[["r",'<svg viewBox="0 0 24 24"><path d="M12 2l5 7-5 13L7 9z" fill="#6fd0ff"/><path d="M12 2l5 7h-5zM4 9l3 0 5 13zM20 9l-3 0-5 13z" fill="#3a86d8"/></svg>']]:[])];
 const list=IT.map((i,x)=>[i,x]).filter(([i])=>YF==="all"||i.ty===YF);let bag;
 if(YF==="t"&&!list.length)bag=`<div class="soonp">${jw2(JW[2][2])}<b>${L2("Henüz takın yok","No jewelry yet")}</b><span>${L2("İri yarı yaratıklardan, muhafızlardan ve Altın-Lapis sandığından çıkar.","Found on hulking creatures, guardians and in the Gold-Lapis chest.")}</span></div>`;
 else if(YF==="r")bag=rBag();
 else bag=`<div class="g5">${list.map(([i,x])=>yCell(i,{a:`data-i="${x}"`,up:1,eq:1})).join("")}${'<div class="it2 nil"></div>'.repeat(Math.max(0,15-list.length)+(list.length>15?(5-list.length%5)%5:0))}</div>`;
 invUI.innerHTML=`<div class="stage"><div class="view"></div><div class="htop"><div class="lvh"><small>${L2("SV","LV")}</small>${LV.l}</div><div class="nm2"><b>${PROF.nick}</b><div class="xp"><i style="width:${Math.min(100,LV.xp/n*100)}%"></i></div></div>${yChips()}<i class="x">${YI.bk}</i></div>
  <div class="pow"><small>${L2("GÜÇ","POWER")}</small><b>${yNum(YP||pw)}</b><u></u></div>
  <div class="mid12"><div class="col">${L}</div><div class="col">${R}</div></div>
  <i class="inf12">!</i><div class="pop12 ${YI12?"on":""}"><div><span>${YI.sw}${L2("Hasar","Damage")}</span><b>${fmtN(HASW()?weapDamage():0)}</b></div><div><span>${YI.hp}${L2("Can","HP")}</span><b>${fmtN(PL.hpMax)}</b></div><div><span>${YI.cr}${L2("Kritik şansı","Crit chance")}</span><b>${pcT(cr)}</b></div><div><span>${YI.sp}${L2("Hareket hızı","Move speed")}</span><b>${gPct(ms)}</b></div><u>${L2("Tüm özellikler","All stats")} ➜</u></div>
  <div class="acts"><div class="big12 bst">${L2("EN İYİYİ KUŞAN","EQUIP BEST")}</div><div class="setc" style="border-color:${nb?TIER_COL[bt]:"#6d5577"}"><div><b style="color:${nb?YLT[bt]:"#ecdcc4"}">${nb?GSET()[bt]+" Set":L2("Setler","Sets")}</b><span>${gPct(GSETP[bt])} ${L2("hasar","damage")}</span></div><div class="p">${[0,1,2].map(i=>`<i class="${i<nb?"on":""}" style="--c:${TIER_COL[bt]}"></i>`).join("")}</div></div></div></div>
  <div class="bag"><div class="flt">${F.map(([k,h])=>`<b class="${YF===k?"on":""}" data-f="${k}">${h}</b>`).join("")}</div><div class="gr">${bag}</div></div>`;
 const gr=invUI.querySelector(".gr");gr.scrollTop=top;if(GNEW)gNew(false);
 invUI.querySelector(".htop .x").onclick=closeInv;
 invUI.querySelectorAll("[data-f]").forEach(el=>el.onclick=()=>{YF=el.dataset.f;const g=invUI.querySelector(".gr");if(g)g.scrollTop=0;renderInv();});
 invUI.querySelectorAll("[data-i]").forEach(el=>el.onclick=()=>yItem(IT[+el.dataset.i]));
 invUI.querySelectorAll("[data-e]").forEach(el=>el.onclick=()=>{YF=el.dataset.e;renderInv();});
 const pq=invUI.querySelector(".pop12");invUI.querySelector(".inf12").onclick=()=>{YI12=!YI12;pq.classList.toggle("on",YI12);vib(10);};pq.querySelector("u").onclick=()=>{YI12=false;pq.classList.remove("on");yStats();};invUI.querySelector(".setc").onclick=ySets;
 invUI.querySelector(".bst").onclick=()=>{const b=yBest();if(!b)return;yWear(()=>{if(b.w&&!sameW(b.w,onW()))b.w.s?SAPI.equipS(b.w.k):equip(b.w.k);for(const s in b.g)if(b.g[s]>=0)yTb(s).e=b.g[s];});};if(YF==="r")rBind(invUI.querySelector(".bag"));
 const vw=invUI.querySelector(".view");vw.addEventListener("pointerdown",e=>{if(YI12){YI12=false;pq.classList.remove("on");}HERO.drag={x:e.clientX,id:e.pointerId};vw.setPointerCapture(e.pointerId);});
 vw.addEventListener("pointermove",e=>{if(!HERO.drag||e.pointerId!==HERO.drag.id)return;HERO.a-=(e.clientX-HERO.drag.x)*0.012;HERO.drag.x=e.clientX;});
 const end=()=>{HERO.drag=null;};vw.addEventListener("pointerup",end);vw.addEventListener("pointercancel",end);};
renderDet=function(){INV_DET=null;};
// kuşan: gücün ne kadar değiştiği sayarak görünür
function yWear(f){const a=Math.round(pwNow()),w0=onW(),fl=PL.hp>=PL.hpMax-1;f();runSync();if(fl)PL.hp=PL.hpMax;const b=Math.round(pwNow());if(!sameW(w0,onW()))showOff();yClose();vib(25);YP=a;renderInv();setCheck();
 const t0=performance.now();clearInterval(yWear.iv);const step=()=>{const q=Math.min(1,(performance.now()-t0)/650),e=1-Math.pow(1-q,3),el=invUI.querySelector(".pow b");YP=q<1?Math.round(a+(b-a)*e):0;if(el)el.textContent=yNum(q<1?YP:b);if(q>=1)clearInterval(yWear.iv);};yWear.iv=setInterval(step,33);
 const u=invUI.querySelector(".pow u");if(u){u.className=b>a?"on":b<a?"on dn":"on nt";u.textContent=b>a?"▲ +"+yNum(b-a):b<a?"▼ −"+yNum(a-b):L2("En iyisi üstünde","Already the best");}}
// eşya penceresi: eskisi ve yenisi yan yana
function yItem(i){const same=i.ty==="w"?onW():yTb(i.s).e>=0?yTb(i.s).e:null,c=yCol(i),P0=pwNow();
 const ci=i.ty==="w"?(same?{ty:"w",w:same,t:same.s?7:WSTATE[same.k].tier,l:same.s?WSTATE[same.k].sl:WSTATE[same.k].lvl}:null):same===null?null:{ty:i.ty,s:i.s,t:same,l:yTb(i.s).o[same]};
 const P1=i.on?P0:i.ty==="w"?pwWith(i.w):pwWith(null,{[i.s]:i.t}),dm=dmOf;
 const row=(ic,nm,a,b,fa,fb)=>{const d=b>a*1.0001?"gup":b<a*0.9999?"dn":"";return`<div class="cmp"><span>${ic}${nm}</span>${i.on||!ci?`<u>${fb}</u>`:`<em>${fa}</em><u class="${d}">${fb} ${d==="gup"?"▲":d==="dn"?"▼":""}</u>`}</div>`;};
 let rows="";if(i.ty==="w"){const a=ci?dm(ci.w):0,b=dm(i.w),r=w=>w.k==="staff"?STAFF_ATK[w.s?6:WSTATE[w.k].tier].range:WATK[w.k].range,s1=wRate(i.w.k,i.t===7?6:i.t),s0=ci?wRate(ci.w.k,ci.t===7?6:ci.t):0;
  rows=row(YI.sw,L2("Hasar","Damage"),a,b,fmtN(a),fmtN(b))+row(YI.as,L2("Saldırı hızı","Attack speed"),s0,s1,s0.toFixed(1)+L2("/sn","/s"),s1.toFixed(1)+L2("/sn","/s"))+row(YI.sp,L2("Menzil","Range"),ci?r(ci.w):0,r(i.w),(ci?r(ci.w):0)+" m",r(i.w)+" m");}
 else{const v=yVal(i.s,i.t,i.l),o=ci?yVal(i.s,ci.t,ci.l):0,nm={h:L2("Kritik şansı","Crit chance"),c:L2("Can","HP"),b:L2("Hareket hızı","Move speed"),n:L2("Can yenilenmesi","HP regen"),k:L2("Kritik şansı","Crit chance"),y:L2("Saldırı gücü","Attack power"),m:L2("Can","HP")}[i.s],F=x=>i.s==="n"?pc2(x)+L2(" /sn"," /s"):gPct(x);rows=row({h:YI.cr,c:YI.hp,b:YI.sp,n:YI.rg,k:YI.cr,y:YI.sw,m:YI.hp}[i.s],nm,o,v,F(o),F(v));}
 rows+=row(YI.gu,L2("Güç","Power"),P0,P1,yNum(P0),yNum(P1));
 const sk=i.ty==="w"?(i.w.s?SAPI.SSK[i.w.k]:SKILLS[i.w.k][i.t]):null,mx=i.ty==="w"?WMAX:GMAX,own=i.ty==="z"?GS.filter(q=>GEAR[q].o[i.t]).length:0;
 const bar=q=>`<div class="lbar"><i style="width:${Math.min(100,q.l/(q.ty==="w"?WMAX:GMAX)*100)}%;background:${yCol(q)}"></i></div><small class="lt">${lvT(q.l)} / ${q.ty==="w"?WMAX:GMAX}</small>`;
 const side=(q,h)=>`<div><small>${h}</small>${yCell(q)}<b style="color:${yTx(q)}">${yName(q)}</b>${bar(q)}</div>`;
 yOpen(`<div class="vs">${!i.on&&ci?side(ci,L2("ÜSTÜNDEKİ","EQUIPPED"))+'<div class="ar">➜</div>'+side(i,L2("YENİ","NEW")):side(i,i.on?L2("ÜSTÜNDEKİ","EQUIPPED"):L2("YENİ","NEW"))}</div>${rows}
  ${sk?`<div class="cmp sk"><span><b>✦ ${sk.n}</b>${sk.d}</span></div>`:i.ty==="t"?(i.l<JMAX?`<div class="cmp sk"><span>${L2("Sonraki seviye ","Next level ")}${jEff(i.s,jVal(i.s,i.t,i.l+1))}</span></div>`:""):`<div class="cmp sk"><span><b>${GSET()[i.t]} Set · ${own}/3</b>${L2("Üç parçayı da giyince ","Wear all three: ")}${gPct(GSETP[i.t])}${L2(" hasar"," damage")}${i.l<GMAX?L2(" · Sonraki seviye "," · Next level ")+gPct(gVal(i.s,i.t,i.l+1)):""}</span></div>`}
  ${rOn()?ySock(i.ty==="w"?"w":i.s,i.on):""}<p class="nt">${i.ty==="w"?(i.w.s?L2("S sandığından aynı silah çıkınca seviyesi artar.","Duplicates from the S chest raise its level."):L2("Bronz sandıktan aynı silah çıkınca seviyesi artar.","Duplicates from the Bronze chest raise its level.")):L2("Aynı parça tekrar düşünce seviyesi artar.","Duplicates raise its level.")}</p>
  <div class="big12 ${i.on?"off":"g"} wr">${i.on?"✓ "+L2("ÜSTÜNDE","EQUIPPED"):L2("KUŞAN","EQUIP")}</div>`);
 if(!i.on)ySheet.querySelector(".wr").onclick=()=>yWear(()=>{if(i.ty==="w")i.w.s?SAPI.equipS(i.w.k):equip(i.w.k);else yTb(i.s).e=i.t;});else ySheet.querySelector(".wr").onclick=yClose;ySheet.querySelectorAll("[data-sk]").forEach(el=>el.onclick=()=>rSock(i.ty==="w"?"w":i.s,+el.dataset.sk,()=>{const n=yItems().find(q=>q.on&&q.ty===i.ty&&(i.ty==="w"||q.s===i.s));if(n)yItem(n);else yClose();}));}
function yStats(){const dot=L2(" sn"," s"),R=[[YI.sw,L2("Silah hasarı","Weapon damage"),fmtN(HASW()?weapDamage():0)],[YI.hp,L2("Can","HP"),fmtN(PL.hpMax)],[YI.rg,L2("Can yenilenmesi","HP regen"),fmtN(PL.regen)+L2(" / sn"," / s")],[YI.cr,L2("Kritik şansı","Crit chance"),pcT((EQ==="dagger"?25:15)+ST_crit()*100)],[YI.cd,L2("Kritik hasarı","Crit damage"),"×"+ST_cm().toFixed(2)],[YI.as,L2("Saldırı aralığı","Attack interval"),atkCd().toFixed(2)+dot],[YI.sp,L2("Hareket hızı","Move speed"),(SPEED*ST_ms()).toFixed(1)+L2(" m/sn"," m/s")],[YI.gu,L2("Öldürülen yaratık","Creatures defeated"),fmtN(CHEST.kills)]];
 for(const s of GS)if(GEAR[s].e>=0)R.push([YI.sh,gName(s,GEAR[s].e),gEff(s,gEq(s))]);const st=gSetT();if(st>=0)R.push([YI.sh,GSET()[st]+" Set",gPct(GSETP[st])+L2(" hasar"," damage")]);
 for(const s of JS)if(JEW[s].e>=0)R.push([YI.sh,jName(s,JEW[s].e),jEff(s,jEq(s))]);if(rOn())for(const q of RC)if(rv(q[0]))R.push([`<span class="rst">${rIc(q[0]+"3")}</span>`,q[2]()+" "+L2("(rün)","(rune)"),pc2(rv(q[0]))]);
 yOpen(`<h3>${L2("Özelliklerin","Your stats")}</h3><div class="scr">${R.map(r=>`<div class="cmp"><span>${r[0]}${r[1]}</span><u>${r[2]}</u></div>`).join("")}</div>`);}
function ySets(){const st=gSetT(),top=Math.max(...GS.map(s=>Math.max(-1,...Object.keys(GEAR[s].o).map(Number))));
 yOpen(`<h3>${L2("Zırh setleri","Armor sets")}</h3><p class="nt l">${L2("Aynı setten üç parça giyince ek hasar gücü açılır.","Wear three pieces of the same set to unlock bonus damage.")}</p><div class="scr">${GSET().map((n,t)=>{const own=GS.filter(s=>GEAR[s].o[t]).length,c=TIER_COL[t],hid=t>top+1;
  return`<div class="zr2 ${st===t?"on":""}" style="--c:${own?c:"#6d5577"}"><div class="zn"><b style="color:${own?YLT[t]:"#b9a8c8"}">${hid?"???":n+" Set"}</b><small>${gPct(GSETP[t])} ${L2("hasar","damage")}</small>${st===t?`<em>✓ ${L2("Açık","Active")}</em>`:own===3?`<u data-t="${t}">${L2("Seti kuşan","Equip set")}</u>`:`<small>${own}/3</small>`}</div>${GS.map(s=>{const l=GEAR[s].o[t];return`<div class="it2 ${l?"":"emp"}" style="--c:${c}"><span class="pc">${zIc(s,t,l?"":"gh")}</span>${l?`<em>${lvT(l)}</em>`:""}</div>`;}).join("")}</div>`;}).join("")}</div>`);
 ySheet.querySelectorAll("u[data-t]").forEach(el=>el.onclick=()=>yWear(()=>{for(const s of GS)GEAR[s].e=+el.dataset.t;}));}
openInv=(o=>function(){YI12=false;YF="all";YP=0;yClose();o();})(openInv);
closeInv=(o=>function(){yClose();clearInterval(yWear.iv);YP=0;o();})(closeInv);
// kahramanın arkasında oyunun o anki görüntüsü: hafif bulanık ve koyu, üstünde mühür ışığı
{let seal=null,shot=null,pr=null,buf=null,ok=true,U={};
 const par=()=>{for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);};
 const mk=()=>{const sh=(t,s)=>{const q=gl.createShader(t);gl.shaderSource(q,s);gl.compileShader(q);return q;};pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,"attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,.999,1.);}"));
  gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,"precision mediump float;varying vec2 v;uniform sampler2D t,s;uniform vec2 px;uniform vec3 c,uq;uniform float asp,yz;void main(){vec3 g=texture2D(t,v).rgb*.2;g+=(texture2D(t,v+px*vec2(1.,.4)).rgb+texture2D(t,v+px*vec2(-.4,1.)).rgb+texture2D(t,v+px*vec2(-1.,-.4)).rgb+texture2D(t,v+px*vec2(.4,-1.)).rgb)*.12;g+=(texture2D(t,v+px*vec2(2.,-1.)).rgb+texture2D(t,v+px*vec2(1.,2.)).rgb+texture2D(t,v+px*vec2(-2.,1.)).rgb+texture2D(t,v+px*vec2(-1.,-2.)).rgb)*.08;float l=dot(g,vec3(.3,.59,.11));g=mix(vec3(l),g,.8)*mix(vec3(.5,.43,.58),vec3(.56,.52,.5),yz);vec2 d=vec2(v.x-.5,(v.y-c.x)*asp);float r=length(d);g=mix(mix(vec3(.28,.17,.4),uq*.3+vec3(.13,.1,.1),yz),g,smoothstep(.05,.62,r)*.75+.25);vec2 q=d/c.y*.5+.5;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)g+=texture2D(s,vec2(q.x,1.-q.y)).r*mix(vec3(.5,.36,.62),uq*.52+vec3(.16,.13,.1),yz)*c.z;gl_FragColor=vec4(g,1.);}"));
  gl.bindAttribLocation(pr,0,"a");gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))ok=false;for(const k of["t","s","px","c","asp","uq","yz"])U[k]=gl.getUniformLocation(pr,k);buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  seal=gl.createTexture();seal.on=0;const im=new Image();im.onload=()=>{gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,seal);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);par();gl.activeTexture(gl.TEXTURE0);seal.on=1;};im.src="tex/muhur.jpg";};
 window.HCAP=()=>{try{if(needResize||!MAP)return;render(performance.now());if(!shot)shot=gl.createTexture();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,shot);gl.copyTexImage2D(gl.TEXTURE_2D,0,gl.RGB,0,0,glc.width,glc.height,0);par();gl.activeTexture(gl.TEXTURE0);shot.on=1;}catch(e){console.warn("hcap",e);}};
 window.HBG=()=>{if(!ok||!shot||!shot.on)return;try{if(!pr)mk();if(!ok)return;const el=invUI.querySelector(".view"),r=el?el.getBoundingClientRect():{top:0,height:H*0.6};gl.useProgram(pr);gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.disable(gl.BLEND);
  gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,seal);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,shot);gl.uniform1i(U.t,2);gl.uniform1i(U.s,6);gl.uniform2f(U.px,1.6/glc.width*dpr,1.6/glc.height*dpr);gl.uniform3f(U.c,1-(r.top+r.height*0.55)/H,Math.min(0.46,r.height/W*0.42),seal.on?0.75:0);gl.uniform1f(U.asp,H/W);gl.uniform1f(U.yz,YZG?1:0);gl.uniform3fv(U.uq,[[.22,.84,.77],[1,.72,.3],[.5,.8,1],[.62,.9,.4],[1,.58,.32]][Math.max(0,Math.min(4,CURR|0))]);
  gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);for(let i=1;i<5;i++)gl.disableVertexAttribArray(i);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);for(let i=1;i<3;i++)gl.enableVertexAttribArray(i);gl.activeTexture(gl.TEXTURE0);gl.depthMask(true);gl.enable(gl.DEPTH_TEST);}catch(e){ok=false;console.warn("hbg",e);}};
 openInv=(o=>function(){if(!invOpen)HCAP();o();})(openInv);}

// ================= yetenek ağacı =================
let YN="guc";
const YPOS={root:[50,91],guc:[26,72],can:[74,72],reg:[14,50],ms:[38,50],crit:[62,50],critd:[86,50],as:[24,28],ls:[50,28],dbl:[76,28],tri:[50,8]};
const YLN=[["root","guc"],["root","can"],["guc","reg"],["guc","ms"],["can","crit"],["can","critd"],["reg","as"],["ms","ls"],["crit","ls"],["critd","dbl"],["as","tri"],["ls","tri"],["dbl","tri"]];
const YNC={guc:"#ff8a4a",can:"#ff5a6a",reg:"#6fdc6a",ms:"#5ac8ff",crit:"#ffd35a",critd:"#ff9a3a",as:"#b07aff",ls:"#ff5a7a",dbl:"#b07aff",tri:"#e08aff"};
const yBr=k=>TREE.find(b=>b.k.includes(k));
const ySty=k=>{const d=STD.find(x=>x.k===k);return{d,l:STV[k],mx:STV[k]>=d.max,op:stOpen(k),c:stCost(d)};};
function yTree(){const pan=PAN.yet,nodes=STD.map(d=>{const q=ySty(d.k),p=YPOS[d.k];return`<div class="nd ${q.op?"":"lk"} ${YN===d.k?"sel":""} ${q.op&&!q.mx&&TPC.n>=q.c?"can":""}" data-k="${d.k}" style="left:${p[0]}%;top:${p[1]}%;--c:${YNC[d.k]}"><div class="o">${YI[ySt[d.k]]}${q.op?`<em>${q.mx?"MAX":lvT(q.l)}</em>`:`<s>${LOCK}</s>`}<span class="uar">▲</span></div><b>${d.n}</b></div>`;}).join("");
 return`<div class="tre"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${YLN.map(([a,b])=>{const A=YPOS[a],B=YPOS[b],on=stOpen(b),m=(A[1]+B[1])/2;return`<path d="M${A[0]} ${A[1]}C${A[0]} ${m},${B[0]} ${m},${B[0]} ${B[1]}" class="${on?"on":""}" vector-effect="non-scaling-stroke"/>`;}).join("")}</svg>
  <div class="nd root" style="left:50%;top:${YPOS.root[1]}%;--c:#37d6c5"><div class="o"><i class="tp"></i></div></div>${nodes}</div><div class="tbar"></div>`;}
function yBar(){const b=PAN.yet.querySelector(".tbar");if(!b)return;const q=ySty(YN),br=yBr(YN);
 b.innerHTML=`<div class="nd sm ${q.op?"":"lk"}" style="--c:${YNC[YN]}"><div class="o">${YI[ySt[YN]]}${q.op?"":`<s>${LOCK}</s>`}</div></div><div class="ti"><b>${q.d.n}</b> <small>${lvT(q.l)} / ${q.d.max}</small><span>${q.op?`${q.d.v(q.l)}${q.mx?"":` <u>➜ ${q.d.v(q.l+1)}</u>`}`:TABLETS[br.t].n+L2(" Tableti ile açılır"," Tablet unlocks this")}</span></div>${q.op?`<div class="big12 ${q.mx?"off":TPC.n>=q.c?"g":"no"} upb">${q.mx?"MAX":`<i class="tp"></i>${fmtN(q.c)}`}</div>`:""}`;
 const u=b.querySelector(".upb");if(u&&!q.mx)bindHold(u,()=>{if(!upStat(YN)){u.classList.remove("shk");void u.offsetWidth;u.classList.add("shk");return false;}yTick();const p=PAN.yet.querySelector(`.nd[data-k="${YN}"] .o`);if(p){p.classList.remove("pls");void p.offsetWidth;p.classList.add("pls");}return STV[YN]<q.d.max;});}
// basılı tutarken düğme yerinde kalsın diye yalnız yazılar değişir
function yTick(){const pan=PAN.yet;pan.querySelectorAll(".nd[data-k]").forEach(el=>{const q=ySty(el.dataset.k),e=el.querySelector("em");if(e)e.textContent=q.mx?"MAX":lvT(q.l);el.classList.toggle("can",q.op&&!q.mx&&TPC.n>=q.c);});
 const q=ySty(YN),b=pan.querySelector(".tbar");if(!b)return;b.querySelector(".ti small").textContent=lvT(q.l)+" / "+q.d.max;b.querySelector(".ti span").innerHTML=`${q.d.v(q.l)}${q.mx?"":` <u>➜ ${q.d.v(q.l+1)}</u>`}`;const u=b.querySelector(".upb");if(u){u.innerHTML=q.mx?"MAX":`<i class="tp"></i>${fmtN(q.c)}`;u.className="big12 upb "+(q.mx?"off":TPC.n>=q.c?"g":"no");}}
function yTabl(){let got=0;const L=TABLETS.map((tb,i)=>{const r=TAB_OF.indexOf(i),ok=r>0&&PROG.tab[r];if(ok)got++;const br=TREE.find(b=>b.t===i);
  return`<div class="tbc ${ok?"ok":""}"><div class="ti2"><img src="${TABIMG[i]}" alt="">${ok?"":LOCK}</div><b>${tb.n} ${L2("Tableti","Tablet")}</b><small>${ok?L2("Senin","Yours"):r>0&&r<ACTIVE_REGIONS?THEMES[r].name:L2("Çok yakında","Coming soon")}</small>${br?`<small class="u">${br.k.map(k=>STD.find(d=>d.k===k).n).join(" · ")}</small>`:""}</div>`;}).join("");
 return`<div class="sc2">${L2("Kutsal tabletler","Sacred tablets")} <em>${got}/7</em></div><p class="nt l">${L2("Her bölgenin tabletini bir bekçi korur. Tableti alınca silahların üst kademeye geçer ve ağaçta yeni yetenekler açılır.","A keeper guards each region's tablet. Take it to raise your weapons' tier and unlock new abilities in the tree.")}</p><div class="tbg">${L}</div>`;}
renderPanel=(o=>function(k){if(k==="etk"){shell("etk",__T("Etkinlik"),"",`<div class="ysoon"><div class="sl"></div>${ICO.etk}<b>${__T("Etkinlikler çok yakında")}</b><small>${__T("Özel etkinlikler ve ödüller burada olacak.")}</small></div>`);return;}
 if(k!=="yet"){const r=o.apply(this,arguments);if(k==="gor")questTick(true);return r;}
 const p=PAN.yet,keep=p.querySelector(".bd"),top=keep?keep.scrollTop:0;shell("yet",__T("Yetenekler"),subT([["ozl",__T("Özellikler")],["soz",__T("Sözler")]],YT,"y"),YT==="soz"?yTabl():yTree());
 p.querySelector(".ychs").innerHTML=`<div class="gd tpg chip"><i class="tp"></i><b>${fmtN(TPC.n)}</b></div>`;const bd=p.querySelector(".bd");bd.classList.toggle("tr",YT!=="soz");if(YT==="soz")bd.scrollTop=top;
 p.querySelectorAll("[data-y]").forEach(el=>el.onclick=()=>{YT=el.dataset.y;renderPanel("yet");});
 if(YT!=="soz"){p.querySelectorAll(".nd[data-k]").forEach(el=>el.onclick=()=>{YN=el.dataset.k;p.querySelectorAll(".nd[data-k]").forEach(x=>x.classList.toggle("sel",x===el));yBar();vib(10);});yBar();}})(renderPanel);

// ================= görevler =================
const YGO={pray:1,chest:1,find:1,puz:1,coll:1,def:1,kill:1,type:1,elite:1,deep:1,camp:1,tab:1,boss:1,enter:1,go:1,disc:1};
// hedefi belli olmayan "şu kadar yaratık yen" görevlerinde en yakın yaratığa gidilir
function yTarget(){const r=CURR<0?0:CURR,s=r<ACTIVE_REGIONS?chCur(r):null;let t=chArrowTarget();
 if(!s&&t){const p=MAP.passes.find(q=>q.a===r),d=p&&{E:[1,0],W:[-1,0],S:[0,1],N:[0,-1]}[p.dir];if(d)return{x:p.x+d[0]*3.5,z:p.z+d[1]*3.5};}// geçidin öbür yanına kadar
 if(!t&&s&&s.k==="kill"){let d=1e9;for(const e of ENEMIES){if(e.state==="dead"||e.r!==r||e.boss||e.tg)continue;const q=Math.hypot(e.x-P.x,e.z-P.z);if(q<d){d=q;t={x:e.x,z:e.z,e:1};}}}return t;}
const yBtn=(r,s)=>!s?["go",L2("GÖTÜR ➜","GO ➜")]:s.k==="stat"?["yet",L2("YÜKSELT ➜","UPGRADE ➜")]:s.k==="wup"?["mag",L2("SANDIKLAR ➜","CHESTS ➜")]:YGO[s.k]?["go",L2("GÖTÜR ➜","GO ➜")]:null;
questHTML=function(){const r=CURR<0?0:CURR;if(r>=ACTIVE_REGIONS)return`<p class="note">${__T("Bu bölge yakında açılacak.")}</p>`;
 const S=chainFor(r),ci=CHN.i[r],s=chCur(r),[v,n]=s?chProg(r):[1,1],pct=Math.round(Math.min(ci,S.length)/S.length*100);
 const rw=i=>{const w=stepReward(r,i);return w.xp?`<em class="xp">+${fmtN(w.xp)} XP</em>`:`<em><i class="cn"></i>${fmtN(w.g)}</em>`;};
 const tx=s?(r===0&&!HASW()?L2("Önce sunağın yanındaki sandıktan silahını al","First take your weapon from the chest by the altar"):s.x):r+1<ACTIVE_REGIONS?L2(`Açılan geçitten ${THEMES[r+1].name} yoluna çık`,`Take the open pass to ${THEMES[r+1].name}`):L2("Bu bölgeyi bitirdin","You finished this region"),B=s||r+1<ACTIVE_REGIONS?yBtn(r,s):null;
 let h=`<div class="chs12"><span>${Math.min(ci,S.length)}/${S.length}</span><div class="pb"><i style="width:${pct}%"></i></div><div class="gic" style="--c:${TIER_COL[Math.min(6,r)]}">${YI.gu}</div></div>
  <div class="q1"><div class="pic" style="background-image:linear-gradient(rgba(40,30,34,0) 55%,${YZG?"#4d4246":"#3f2136"}),url(tex/${YZG?"gorev":"bolge"}${r}.jpg)"><span>${L2("ŞİMDİKİ GÖREV","CURRENT QUEST")}</span></div><div class="in"><div class="t">${tx}</div>${n>1?`<div class="pb lg"><i style="width:${v/n*100}%"></i><span>${fmtN(v)} / ${fmtN(n)}</span></div>`:""}
  <div class="rwd">${s?(()=>{const w=stepReward(r,ci);return`<div class="r">${w.xp?`<b class="xpb">XP</b>${fmtN(w.xp)}`:`<i class="cn"></i>${fmtN(w.g)}`}</div><div class="r">${SHAPI.KEY_SVG()}1</div>${s.tp?`<div class="r"><i class="tp"></i>${fmtN(s.tp)}</div>`:""}`;})():""}${B?`<div class="big12 g" data-go="${B[0]}">${B[1]}</div>`:""}</div></div></div>`;
 const row=(i,c)=>`<div class="${c}" data-n="${i+1}"><span>${S[i].x}</span>${c==="dn"?"":rw(i)}</div>`;let p="";
 for(let i=Math.max(0,ci-2);i<Math.min(ci,S.length);i++)p+=row(i,"dn");for(let i=ci+1;i<Math.min(S.length-1,ci+4);i++)p+=row(i,"");const left=S.length-1-(ci+4);
 if(left>0)p+=`<div class="hd2" data-n="?"><span>${L2(`Sonra ${left} görev daha`,`${left} more quests after that`)}</span></div>`;if(ci<S.length-1)p+=`<div class="bs" data-n="${S.length}"><span>${S[S.length-1].x}</span>${YI.gu}</div>`;
 return h+`<div class="path">${p}</div>`;};
let qTk="";function questTick(f){const b=PAN.gor.querySelector(".bd");if(!b)return;const h=questHTML();if(h===qTk&&!f)return;qTk=h;if(b.innerHTML!==h)b.innerHTML=h;const t=PAN.gor.querySelector(".hd span"),r=CURR<0?0:CURR;if(t&&r<ACTIVE_REGIONS)t.innerHTML=`${THEMES[r].name}<small>${L2("Bölüm ","Chapter ")}${r+1} · ${CH_TITLE[r]}</small>`;}
PAN.gor.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(!b)return;vib(15);if(b.dataset.go==="go"){closeAllPanels();navGo();}else setTab(b.dataset.go);});

// ================= "Götür": Arin göreve kendisi yürür; oyuncu joystiğe dokununca bırakır =================
const NAV={on:false,path:null,i:0,t:0,tx:0,tz:0,stuck:0,lx:0,lz:0,age:0};
const navEl=document.createElement("div");navEl.id="navp";navEl.innerHTML=`<b>➜</b><span>${L2("Göreve gidiyor","Heading to the quest")}</span><i>✕</i>`;document.body.appendChild(navEl);
const navOff=()=>{NAV.on=false;NAV.path=null;navEl.className="";};
navEl.addEventListener("pointerdown",e=>{e.stopPropagation();e.preventDefault();navOff();});
function navGo(){const t=yTarget();if(!t||PL.dead>0){banner(L2("Yakında hedef yok","No target nearby"),L2("Haritada biraz dolaş","Explore the map a little"));return;}if(Math.hypot(t.x-P.x,t.z-P.z)<2){banner(L2("Zaten buradasın","You are already here"),"");return;}NAV.on=true;NAV.key=CURR+":"+CHN.i[Math.max(0,CURR)];NAV.path=null;NAV.t=0;NAV.stuck=0;NAV.age=0;NAV.lx=P.x;NAV.lz=P.z;navEl.className="on";}
const LOSW=(x0,z0,x1,z1)=>{const d=Math.hypot(x1-x0,z1-z0),n=Math.ceil(d/0.25);for(let i=1;i<=n;i++)if(!free(x0+(x1-x0)*i/n,z0+(z1-z0)*i/n))return false;return true;};
function navPath(tx,tz){const W0=MAP.W,H0=MAP.H,sx=Math.floor(P.x),sz=Math.floor(P.z),R=Math.min(110,Math.ceil(Math.max(Math.abs(tx-P.x),Math.abs(tz-P.z)))+16),S=2*R+1,ox=sx-R,oz=sz-R,pv=new Int32Array(S*S).fill(-1),q=new Int32Array(S*S);let h=0,e=0;const s0=R*S+R;pv[s0]=s0;q[e++]=s0;let best=s0,bd=1e9;
 while(h<e){const k=q[h++],x=k%S,z=(k/S)|0,d=Math.hypot(ox+x+0.5-tx,oz+z+0.5-tz);if(d<bd){bd=d;best=k;if(d<0.75)break;}
  for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const nx=x+dx,nz=z+dz;if(nx<0||nz<0||nx>=S||nz>=S)continue;const nk=nz*S+nx,wx=ox+nx,wz=oz+nz;if(pv[nk]>=0||wx<0||wz<0||wx>=W0||wz>=H0||!walk(wx,wz))continue;if(dx&&dz&&(!walk(wx,oz+z)||!walk(ox+x,wz)))continue;pv[nk]=k;q[e++]=nk;}}
 const o=[];let k=best;while(k!==s0){o.push([ox+k%S+0.5,oz+((k/S)|0)+0.5]);k=pv[k];}return{p:o.reverse(),d:bd};}
function navDir(dt){NAV.age+=dt;const t=yTarget();if(!t||NAV.age>180||NAV.key!==CURR+":"+CHN.i[Math.max(0,CURR)]){navOff();return null;}const d=Math.hypot(t.x-P.x,t.z-P.z);NAV.t-=dt;
 const r0=CURR<0?0:CURR,s0=r0<ACTIVE_REGIONS?chCur(r0):null,near=s0&&["kill","type","elite","deep","camp","boss","tab"].includes(s0.k)&&PL.target&&Math.hypot(PL.target.x-t.x,PL.target.z-t.z)<3;if(d<1.35||near){navOff();return null;}
 if(!NAV.path||NAV.t<=0||Math.hypot(t.x-NAV.tx,t.z-NAV.tz)>2.5){const r=navPath(t.x,t.z);NAV.path=r.p;NAV.i=0;NAV.t=1.2;NAV.tx=t.x;NAV.tz=t.z;NAV.end=r.d;}
 const p=NAV.path;while(NAV.i<p.length&&Math.hypot(p[NAV.i][0]-P.x,p[NAV.i][1]-P.z)<0.45)NAV.i++;
 if(NAV.i>=p.length){if(d<2.2&&LOSW(P.x,P.z,t.x,t.z))return[(t.x-P.x)/d,(t.z-P.z)/d];navOff();return null;}
 let j=NAV.i;for(let a=Math.min(p.length-1,NAV.i+7);a>NAV.i;a--)if(LOSW(P.x,P.z,p[a][0],p[a][1])){j=a;break;}
 const dx=p[j][0]-P.x,dz=p[j][1]-P.z,l=Math.hypot(dx,dz)||1,mv=Math.hypot(P.x-NAV.lx,P.z-NAV.lz);NAV.lx=P.x;NAV.lz=P.z;NAV.stuck=mv<SPEED*dt*0.2?NAV.stuck+dt:0;if(NAV.stuck>0.8){NAV.t=0;NAV.i=Math.min(NAV.i,p.length-1);if(NAV.stuck>3){navOff();return null;}if(NAV.i<p.length){const a=p[NAV.i],q=Math.hypot(a[0]-P.x,a[1]-P.z)||1;return[(a[0]-P.x)/q,(a[1]-P.z)/q];}}
 return[dx/l,dz/l];}
autoSteer=(o=>function(dt,lock){if(!NAV.on)return o(dt,lock);if(PL.dead>0||joy.on||keys.w||keys.a||keys.s||keys.d||keys.arrowup||keys.arrowdown||keys.arrowleft||keys.arrowright){navOff();return o(dt,lock);}if(lock||invOpen||UIP.k||modalOpen||CINE)return null;const a=navDir(dt);if(!NAV.on){AUTO.ax=P.x;AUTO.az=P.z;}return a;})(autoSteer);

// ================= oyun içi bar =================
{const pp=document.getElementById("pport");pp.innerHTML=`<small>${L2("SV","LV")}</small><b></b>`;const b=pp.querySelector("b");updHUD=(o=>function(){o();b.textContent=LV.l;})(updHUD);updHUD();
 menuDD.innerHTML=`<div data-m="set"><svg viewBox="0 0 24 24" fill="none" stroke="#ffd76a" stroke-width="2"><circle cx="12" cy="12" r="3.200"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M18.700 5.300l-2.100 2.100M7.400 16.600l-2.100 2.100" stroke-linecap="round"/></svg>${__T("Ayarlar")}</div><div data-m="prof"><svg viewBox="0 0 24 24" fill="none" stroke="#ffd76a" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3.500-7 8-7s8 2 8 7"/></svg>${__T("Profil")}</div>`;
 const gl0=document.getElementById("gem");if(gl0)gl0.style.pointerEvents="auto",gl0.addEventListener("pointerdown",e=>{e.stopPropagation();e.preventDefault();setTab("mag");});
 const m=document.querySelector('meta[name="theme-color"]');if(m)m.content="#2a1a3c";}
// ================= vitrin: envanterde silahın ölçüsü ve duruşu (oyun içi aynı kalır) =================
// [boy, kalınlık, kendi ekseninde dönüş] — yüzü oyuncuya bakar; asa kademelerinin kalınlığı modele göre ayrı
const WZ={staff:[1.1,0.58,0,0,0.085],hammer:[0.9,0.7,1.57,0,-0.26],dagger:[0.95,0.85,1.57],bow:[0.92,0.85,1.2,-0.014,0.26],sword:[0.76,0.66,1.57,0,-0.355]},WZT=[0.5,0.4,0.52,0.5,0.54,0.52,0.56];
window.WINV=(k,w)=>window.__WZ?window.__WZ[k]:k==="staff"&&!w.__s?[1.1,WZT[w.tier],0,0,0.085]:k==="bow"&&!w.__s?[0.92,0.85,1.2,BGX[w.tier],0.26]:WZ[k];
// yay üst kolundan tutulur, alt ucu yere değer: tutulan yerin eksenden uzaklığı (modelden ölçüldü)
const BGX=[-0.07,-0.074,-0.066,-0.033,-0.055,-0.041,-0.083];
{const P0=[-0.8,-0.3,-0.6],pz=(w,a,f,s)=>({side:s||"Right",w,a,f,pole:s?[0.8,-0.3,-0.6]:P0,atkRot:0});
 const hip=()=>pz([0.2,-0.3,0.05],[0,0.15,1],[-1,-0.15,0.1],"Left");
 CARRY.sh.sword=pz([-0.23,-0.1,0.17],[-0.35,1,0.1],[0.25,-0.2,1]);CARRY.sh.sword2=hip();// kılıç: yana açık, sol el belde
 CARRY.sh.hammer=pz([-0.19,-0.12,0.17],[-0.42,0.85,-0.32],[0.3,0.2,1]);CARRY.sh.hammer2=hip();// çekiç: omuzda
 CARRY.sh.dagger=pz([-0.08,-0.13,0.22],[0.65,0.75,0.05],[0.7,-0.6,0.4]);CARRY.sh.dagger.pole=[-0.9,-0.3,-0.3];CARRY.sh.dagger2=pz([0.08,-0.13,0.25],[-0.65,0.75,0.05],[-0.7,-0.6,0.4],"Left");CARRY.sh.dagger2.pole=[0.9,-0.3,-0.3];// hançer: göğüste çapraz
 CARRY.sh.staff2=hip();CARRY.sh.staff=pz([-0.235,-0.19,0.17],[0.05,1,0],[0.25,0,1]);CARRY.sh.bow=pz([0.235,-0.19,0.17],[-0.05,1,0],[-0.25,0,1],"Left");CARRY.sh.bow2=pz([-0.2,-0.3,0.05],[0,0.15,1],[1,-0.15,0.1]);CARRY.sh.bow2.pole=[-1,0,-0.6];}
// vitrinde parmaklar kabzayı sarar (oyun içindeki yumruk aynı)
const FV={staff:{a:[0.85,0.66,0.6],thumb:[0.3,0.2,0.1],palm:0.025,along:0.8},bow:{a:[0.85,0.66,0.6],thumb:[0.3,0.2,0.1],palm:0.026,along:0.8},sword:{a:[0.8,0.66,0.62],thumb:[0.3,0.2,0.1],palm:0.027,along:0.79},hammer:{a:[0.82,0.66,0.6],thumb:[0.3,0.2,0.1],palm:0.026,along:0.79}},F0=Object.assign({},FIST);
m3Hero=(o=>function(dt){Object.assign(FIST,invOpen&&HASW()&&FV[EQ]||F0);return o(dt);})(m3Hero);
// ok sağ elde durur; yay gerilirken elden kabzaya uzanır, atılınca kaybolur
{const A={side:"Right",gy:-0.12,s:0.5,D:[0,1,0.1],k:0,ka:0},N=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l];};
 m3Weapon=(o=>function(Mh){o(Mh);if(EQ!=="bow"||!HASW()||invOpen)return;// vitrinde ok yok
  const m=SK.want("z/ok_"+(WEAP.__s?7:WEAP.tier));if(!m)return;
  if(P.atk>0&&!invOpen){if(P.atkHit)return;const I=M3.hero,i=SK.node(I.m,"mixamorig:RightHandMiddle1"),j=SK.node(I.m,"mixamorig:LeftHandMiddle1");if(i===undefined||j===undefined)return;const a=I.G[i],b=I.G[j],h=[a[12],a[13],a[14]],d=[b[12]-h[0],b[13]-h[1],b[14]-h[2]],Y=N(d),X=N([Y[2],0,-Y[0]]),Z=[X[1]*Y[2]-X[2]*Y[1],X[2]*Y[0]-X[0]*Y[2],X[0]*Y[1]-X[1]*Y[0]],s=A.s;
   SK.submitStatic(m,M4.mul(Mh,[X[0]*s,X[1]*s,X[2]*s,0,Y[0]*s,Y[1]*s,Y[2]*s,0,Z[0]*s,Z[1]*s,Z[2]*s,0,h[0]+Y[0]*s*0.46,h[1]+Y[1]*s*0.46,h[2]+Y[2]*s*0.46,1]),null);return;}
  const L=m3WeapL(M3.hero,A,0);if(L)SK.submitStatic(m,M4.mul(Mh,L),null);})(m3Weapon);}
// menü açıkken telefon kilitlenip açılırsa arkadaki oyun görüntüsü boş kalmasın
{const rd=()=>{if(UIP.k&&!document.hidden&&MAP)setTimeout(()=>{if(UIP.k)try{render(performance.now());}catch(e){}},120);};document.addEventListener("visibilitychange",rd);addEventListener("resize",rd);}
// Kahraman ekranından başka sekmeye geçince arkaya yine oyun gelir
setTab=(o=>function(k){const w=invOpen;o(k);if(w&&UIP.k&&MAP)try{render(performance.now());}catch(e){}})(setTab);
// her silahın kendi bakış açısı
const VA={sword:0.28,hammer:0.25,staff:-0.28,bow:-0.32,dagger:0};openInv=(o=>function(){o();if(HASW())HERO.a=VA[EQ]||0;})(openInv);showOff=(o=>function(){o();if(invOpen&&!HERO.drag)HERO.a=VA[EQ]||0;})(showOff);
