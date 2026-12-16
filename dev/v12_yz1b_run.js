// ================= v12: rünler ve takılar — veri, güçler, düşme, birleştirme =================
// içerik: [anahtar, şekil (t üçgen, k kare, d daire), ad, simge rengi, kademe değerleri (%)]
const RC=[["atk","t",()=>L2("Saldırı gücü","Attack power"),[1,1.5,2.5,4,6,9,12]],["as","t",()=>L2("Saldırı hızı","Attack speed"),[0.5,0.8,1.2,2,3,4,5]],["heal","t",()=>L2("İyileşme azaltma","Healing reduction"),[2,3,5,8,12,16,20]],
 ["hp","k",()=>L2("Can","HP"),[1,1.5,2.5,4,6,9,12]],["res","k",()=>L2("Durum direnci","Status resistance"),[1,2,3,5,7,10,13]],["ms","k",()=>L2("Hareket hızı","Move speed"),[0.3,0.5,0.8,1.2,1.8,2.5,3.5]],
 ["critd","d",()=>L2("Kritik hasar","Crit damage"),[2,3,5,8,12,18,25]],["crit","d",()=>L2("Kritik şansı","Crit chance"),[0.3,0.5,0.8,1.2,2,3,4]]];
const RIX={};RC.forEach((q,i)=>RIX[q[0]]=i);
const ROD=[48.605,35,15,1.21,0.15,0.03,0.005];// kademe çıkma ihtimalleri (%)
const RSL={w:["t","k","d"],h:["t","k","d"],c:["t","k","d"],b:["t","k","d"],n:["k"],k:["d"],y:["t"],m:["k"]},SLS=Object.keys(RSL);
const RSN=s=>s==="t"?L2("Üçgen","Triangle"):s==="k"?L2("Kare","Square"):L2("Daire","Round");
let RUN={on:false,b:{},s:{}};try{const v=JSON.parse(localStorage.getItem("arin_run")||"null");if(v&&v.b&&v.s)RUN=v;}catch(e){}
for(const s of SLS)if(!Array.isArray(RUN.s[s]))RUN.s[s]=RSL[s].map(()=>null);
const rK=id=>id.slice(0,-1),rT=id=>+id.slice(-1),rSh=id=>RC[RIX[rK(id)]][1],rVal=id=>RC[RIX[rK(id)]][3][rT(id)],rNm=id=>RC[RIX[rK(id)]][2]();
const rOn=()=>!!RUN.on;
// ---- takılar: kolye can yeniler, küpe kritik şansı, yüzük saldırı, kemer can ----
const JS=["n","k","y","m"],JBASE={n:[0.1,0.15,0.2,0.3,0.4,0.55,0.7],k:[1,1.5,2,3,4,5,6.5],y:[2,3.5,5,7,9.5,12.5,16],m:[3,5,7.5,10.5,14,18,23]},JINC={n:0.02,k:0.01,y:0.02,m:0.02},JMAX=50;
const JNM={n:()=>L2("Kolye","Necklace"),k:()=>L2("Küpe","Earring"),y:()=>L2("Yüzük","Ring"),m:()=>L2("Kemer","Belt")};
let JEW={};for(const s of JS)JEW[s]={e:-1,o:{}};try{const v=JSON.parse(localStorage.getItem("arin_jew")||"null");if(v)for(const s of JS)if(v[s]&&v[s].o)JEW[s]=v[s];}catch(e){}
const jVal=(s,t,l)=>JBASE[s][t]*(1+JINC[s]*((l||1)-1)),jEq=s=>{const g=JEW[s];return g.e>=0&&g.o[g.e]?jVal(s,g.e,g.o[g.e]):0;},jName=(s,t)=>GSET()[t]+" "+JNM[s]();
const pc2=v=>{const n=(Math.round(v*100)/100).toString().replace(".",L2(",","."));return L2("%"+n,n+"%");};
const jEff=(s,v)=>s==="n"?L2("saniyede canın "+pc2(v)+" kadarı","+"+pc2(v)+" of HP per second"):"+"+pcT(v)+" "+(s==="k"?L2("kritik şansı","crit chance"):s==="y"?L2("saldırı gücü","attack power"):L2("can","HP"));
// yuvalar yalnız o yere eşya takılıysa çalışır
const slOn=s=>s==="w"?HASW():GEAR[s]?GEAR[s].e>=0:JEW[s].e>=0;
let RVC={};function rCalc(){const o={};for(const q of RC)o[q[0]]=0;for(const s of SLS)if(slOn(s))for(const id of RUN.s[s])if(id)o[rK(id)]+=rVal(id);RVC=o;return o;}
const rv=k=>RVC[k]||0;
const hpMul=()=>(1+gEq("c")/100)*(1+jEq("m")/100)*(1+rv("hp")/100),hpTot=()=>(hpForLv(LV.l)+STV.can*10)*hpMul(),regTot=()=>1+STV.reg+hpTot()*jEq("n")/100;
ST_crit=(o=>function(){return o()+(jEq("k")+rv("crit"))/100;})(ST_crit);
ST_cm=(o=>function(){return o()+rv("critd")/100;})(ST_cm);
ST_as=(o=>function(){return o()*(1+rv("as")/100);})(ST_as);
ST_ms=(o=>function(){return o()*(1+rv("ms")/100);})(ST_ms);
weapDamage=(o=>function(t){return Math.round(o(t)*(1+jEq("y")/100)*(1+rv("atk")/100));})(weapDamage);
applyLv=(o=>function(){const h=PL.hp;o();PL.hpMax=Math.round(PL.hpMax*(1+jEq("m")/100)*(1+rv("hp")/100));PL.hp=Math.min(h,PL.hpMax);PL.regen=1+STV.reg+PL.hpMax*jEq("n")/100;})(applyLv);
gearSync=(o=>function(){rCalc();o();})(gearSync);
const runSave=()=>{try{localStorage.setItem("arin_run",JSON.stringify(RUN));}catch(e){}},jewSave=()=>{try{localStorage.setItem("arin_jew",JSON.stringify(JEW));}catch(e){}};
function runSync(){const fl=PL.hp>=PL.hpMax-1;runSave();jewSave();gearSync();if(fl)PL.hp=PL.hpMax;}
{const fl=PL.hp>=PL.hpMax-1;gearSync();if(fl)PL.hp=PL.hpMax;}
// ---- rün kazanma ve birleştirme ----
function rRoll(min=0){let sum=0;for(let t=min;t<7;t++)sum+=ROD[t];let q=Math.random()*sum;for(let t=min;t<7;t++){q-=ROD[t];if(q<=0)return t;}return min;}
const rRnd=t=>RC[Math.floor(Math.random()*RC.length)][0]+t;
function runAdd(id,n=1){RUN.b[id]=(RUN.b[id]||0)+n;runSave();
 const sh=rSh(id);if(SLS.some(s=>slOn(s)&&RSL[s].some((q,i)=>q===sh&&(!RUN.s[s][i]||rT(RUN.s[s][i])<rT(id)))))gNew(true);return id;}
const runTake=(id,n=1)=>{RUN.b[id]=(RUN.b[id]||0)-n;if(RUN.b[id]<=0)delete RUN.b[id];};
const runIds=()=>Object.keys(RUN.b).filter(id=>RUN.b[id]>0).sort((a,b)=>rT(b)-rT(a)||RIX[rK(a)]-RIX[rK(b)]);
const runCnt=t=>runIds().reduce((n,id)=>n+(rT(id)===t?RUN.b[id]:0),0);
// üç aynı kademe her zaman bir üst kademe verir; içeriği rastgele
function runMerge(ids){if(ids.length!==3)return null;const t=rT(ids[0]);if(t>5||ids.some(i=>rT(i)!==t))return null;const c={};for(const i of ids)c[i]=(c[i]||0)+1;for(const i in c)if((RUN.b[i]||0)<c[i])return null;for(const i of ids)runTake(i);const r=rRnd(t+1);runAdd(r);return r;}
// önce en çok biriken rünler kullanılır, elde çeşit kalır
function runPick(t){const c={};for(const id of runIds())if(rT(id)===t)c[id]=RUN.b[id];const o=[];while(o.length<3){const k=Object.keys(c).filter(i=>c[i]>0).sort((a,b)=>c[b]-c[a])[0];if(!k)break;c[k]--;o.push(k);}return o;}
function runSet(s,i,id){const old=RUN.s[s][i];if(id){if(!(RUN.b[id]>0)||rSh(id)!==RSL[s][i])return false;runTake(id);}RUN.s[s][i]=id||null;if(old)RUN.b[old]=(RUN.b[old]||0)+1;runSync();return true;}
// ---- takı kazanma ----
function jewAdd(s,t){const g=JEW[s];let r;if(!g.o[t]){g.o[t]=1;r={s,t,kind:"new",l:1};if(g.e<0){g.e=t;r.on=true;}else if(t>g.e)gNew(true);}
 else if(g.o[t]<JMAX){g.o[t]++;r={s,t,kind:"lvl",l:g.o[t]};}
 else{const v=Math.round((GOLD_MOB[Math.min(4,t)][0]+GOLD_MOB[Math.min(4,t)][1])*10);GOLD.g+=v;saveGold();updGold(true);r={s,t,kind:"gold",g:v,l:JMAX};}
 runSync();return r;}
// ---- resimler ----
const rIc=(id,cls="")=>`<i class="ric ${cls}" style="background-position:${(RIX[rK(id)]/7*100).toFixed(3)}% ${(rT(id)/6*100).toFixed(3)}%"></i>`;
const jIc=(s,t,cls="")=>`<i class="jic ${cls}" style="background-position:${(t/6*100).toFixed(3)}% ${(JS.indexOf(s)/3*100).toFixed(3)}%"></i>`;
const rEff=id=>(rK(id)==="res"||rK(id)==="heal"?"":"+")+pc2(rVal(id))+" "+rNm(id).toLocaleLowerCase(L2("tr","en")),rName=id=>rNm(id).split(" ").map(w=>w[0].toLocaleUpperCase(L2("tr","en"))+w.slice(1)).join(" ")+" "+L2("Rünü","Rune");
// ---- düşme ve bildirim ----
function dropToast(c,ic,small,name,sub){const d=document.createElement("div");d.className="gti";d.style.borderColor=c;d.style.boxShadow=`0 0 14px ${c}88`;d.innerHTML=`${ic}<div><small>${small}</small><b style="color:${c}">${name}</b><span>${sub}</span></div>`;
 gtEl.appendChild(d);while(gtEl.children.length>3)gtEl.firstChild.remove();setTimeout(()=>d.classList.add("out"),3000);setTimeout(()=>d.remove(),3400);}
function dropFx(x,z,c,big){const dl=0.35;spr(KC.streak,x,0,z,big?0.8:0.55,0.4,1.3,{m:"up",sy:big?9:6,col:c,dl,h:0.6});spr(KC.rune,x,0.1,z,0.3,0.9,1.3,{m:"gr",col:c,vr:1.6,dl,h:0.6});for(let k=0;k<3;k++)FX.push({k:"soul",x,y:0.6,z,t:0,life:1.15,dl:dl+0.45+k*0.07,col:c,ph:k*2.1,s:1.1});}
const rTxC=["#c9b9a6","#ff9d63","#ffd76a","#dff2ff","#cfa8ff","#9dbcff","#fff0c0"];
function runDrop(x,z,t){const id=runAdd(rRnd(t===undefined?rRoll():t)),c=rTxC[rT(id)];dropFx(x,z,colRGB(c),rT(id)>=3);setTimeout(()=>dropToast(c,rIc(id),(rT(id)+1)+L2(". kademe rün","  tier rune").replace("  "," "),rName(id),rEff(id)),1300);if(rT(id)>=3)vib([30,30,60]);return id;}
function jewDrop(x,z,r){const s=JS[Math.floor(Math.random()*4)],t=gRoll(r),q=jewAdd(s,t),c=TIER_COL[t];dropFx(x,z,colRGB(c),true);vib(30);
 setTimeout(()=>dropToast(c,jIc(s,t),q.kind==="new"?L2("Yeni takı!","New jewelry!"):q.kind==="lvl"?L2("Seviye ","Level ")+q.l:L2("En üst seviyede","Max level"),jName(s,t),q.kind==="gold"?"+"+fmtN(q.g)+L2(" altın"," gold"):(q.on?L2("Kuşandın · ","Equipped · "):"")+jEff(s,jVal(s,t,q.l))),1500);return q;}
// rün: normal %2, iri %25, muhafız 3, tablet bekçisi 1 — takı: iri %3, muhafız ve bekçi 1
onKill=(o=>function(e){o(e);const r=Math.max(0,Math.min(6,e.r|0)),m=window.KAN&&KAN.on?2:1;
 if(rOn()){const n=e.boss?3:e.tg?1:Math.random()<(e.elite?0.25:0.02)*m?1:0;for(let k=0;k<n;k++)setTimeout(()=>runDrop(e.x+(k-1)*0.7*(n>1?1:0),e.z),k*350);}
 if(e.boss||e.tg||(e.elite&&Math.random()<0.03*m))jewDrop(e.x,e.z,r);})(onKill);
// ---- keşif: 4. haritada batık sandalı bulunca rünlerin gücü uyanır; öncesinde rünle ilgili hiçbir şey görünmez ----
const RUN_R=3,RUN_STEP=3;
const rfEl=document.createElement("div");rfEl.id="rfound";document.body.appendChild(rfEl);rfEl.addEventListener("pointerdown",e=>e.stopPropagation());
function runFound(){if(RUN.on)return;RUN.on=true;const g=["atk0","hp0","critd0","as0","ms0","crit0"];for(const id of g)runAdd(id);runSync();
 joy.on=false;joy.ix=joy.iy=0;window.__uip=true;window.__freeze=true;vib([40,40,120]);
 rfEl.innerHTML=`<div class="rfs"></div><div class="rfi">${rIc("critd6")}</div><div class="rfx"><small>${L2("Batık sandalın içinde, çamurun altında eski bir taş parlıyor…","Inside the sunken boat, an ancient stone glows beneath the mud…")}</small><h2>${L2("Rünlerin gücü uyandı!","The power of runes awakens!")}</h2><p>${L2("Artık yaratıklardan rün düşer. Silahına, zırhına ve takılarına takıp güçlen.","Creatures now drop runes. Set them into your weapon, armor and jewelry.")}</p><div class="rfg">${g.map(id=>`<span>${rIc(id)}</span>`).join("")}</div><div class="big12 g">${L2("RÜNLERİ AL","TAKE THE RUNES")}</div></div>`;rfEl.className="show";
 rfEl.querySelector(".big12").onclick=()=>{rfEl.className="";rfEl.innerHTML="";window.__freeze=false;window.__uip=!!UIP.k;riseK("120,200,255","255,244,206",1.2);banner(L2("Rün sekmesi açıldı","Runes unlocked"),L2("Kahraman ekranında ◆ simgesine bak","Look for the ◆ tab on the Hero screen"));gNew(true);};}
setInterval(()=>{if(RUN.on||!MAP||!(CHN.i[RUN_R]>=RUN_STEP||PROG.open[RUN_R])||CINE||invOpen||modalOpen||mapOpen||UIP.k||window.__uip||PL.dead>0||(CURR!==RUN_R&&!PROG.open[RUN_R]))return;if(ENEMIES.some(e=>(e.boss||e.tg)&&e.state==="attack"))return;runFound();},400);
{const css=document.createElement("style");css.textContent=`
 .ric,.jic{display:block;width:100%;height:100%;flex:none}.ric{background:url(tex/run.webp) 0 0/800% 700% no-repeat}.jic{background:url(tex/taki.webp) 0 0/700% 400% no-repeat}.jic.gh{filter:brightness(0) invert(.75);opacity:.2}
 .gti .ric,.gti .jic{width:46px;height:46px}
 #rfound{position:fixed;inset:0;z-index:40;display:none;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 38%,rgba(58,40,96,.94),rgba(14,8,24,.97) 70%);color:#fff;text-align:center;padding:20px;box-sizing:border-box;overflow:hidden}#rfound.show{display:flex;animation:yfd .6s}
 .rfs{position:absolute;left:50%;top:calc(50% - 190px);width:min(112vw,560px);aspect-ratio:1;margin-left:calc(min(112vw,560px)/-2);margin-top:calc(min(112vw,560px)/-2 + 60px);background:url(tex/muhur.jpg) center/contain no-repeat;mix-blend-mode:screen;opacity:.42;animation:rspin 40s linear infinite}
 .rfi{position:relative;width:170px;height:170px;animation:rfb 2.6s ease-in-out infinite;filter:drop-shadow(0 0 26px rgba(120,190,255,.9))}@keyframes rfb{50%{transform:translateY(-12px) scale(1.05)}}
 .rfx{position:relative;max-width:360px;margin-top:22px}.rfx small{font:600 13px/1.5 var(--fN);opacity:.8}.rfx h2{font:900 25px/1.2 var(--fT);color:#ffe9b8;margin:12px 0 8px;text-shadow:0 2px 0 #43245c,0 0 20px rgba(120,190,255,.7)}.rfx p{font:600 14px/1.5 var(--fN);margin:0 0 14px}.rfg{display:flex;justify-content:center;gap:4px;margin-bottom:18px}.rfg span{width:50px;height:50px}@media(max-height:600px){.rfi{width:96px;height:96px;flex:none}.rfx{margin-top:8px}#ysh .sheet{max-height:100%;overflow-y:auto;box-sizing:border-box;touch-action:pan-y}}`;document.head.appendChild(css);}
