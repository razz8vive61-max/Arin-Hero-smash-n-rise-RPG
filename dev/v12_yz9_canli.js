// ================= v12: menüler açıkken oyun arkada sürer; can azalınca kırmızı uyarı =================
const chopEl=document.getElementById("chop"),lowEl=document.createElement("div");lowEl.id="lowhp";document.body.appendChild(lowEl);
// yalnız sandık açılışı, reklam, ayarlar/profil ve keşif anı oyunu durdurur
function gPause(){return chestOpen||modalOpen||window.__freeze||adBusy||(chopEl&&chopEl.classList.contains("show"));}
// vitrinde savaş duruşu görünmesin: oyun sürerken çizim anında sakin duruş gösterilir
render=(o=>function(t){if(!invOpen)return o(t);const s=[P.atk,P.hold,P.moving,P.spd,P.flash,PL.dead];P.atk=0;P.hold=0;P.moving=false;P.spd=0;P.flash=0;PL.dead=0;try{o(t);}finally{[P.atk,P.hold,P.moving,P.spd,P.flash,PL.dead]=s;}})(render);
setInterval(()=>{const ui=invOpen||UIP.k,f=PL.hpMax>0?PL.hp/PL.hpMax:1,c=ui?PL.dead>0?"dead":f<0.3?"low":"":"";if(lowEl.className!==c){lowEl.className=c;lowEl.textContent=c==="dead"?L2("Arin düştü, sunakta yeniden doğuyor…","Arin fell, reviving at the altar…"):c?L2("Canın azalıyor!","Your HP is low!"):"";if(c==="low")vib([30,60,30]);}vigEl.classList.toggle("ui",!!ui);},200);
{const css=document.createElement("style");css.textContent=`body.uopen #ov{opacity:.92!important}body.uopen #fade,body.inv #fade{visibility:hidden}#vig.ui{z-index:18}
#lowhp{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 58px);transform:translateX(-50%);z-index:19;display:none;padding:7px 16px;border-radius:16px;font:900 13px var(--fN);color:#fff;background:linear-gradient(#ff5a4a,#a81a14);border:2px solid #ffc0b0;box-shadow:0 4px 16px rgba(200,20,10,.6);pointer-events:none;white-space:nowrap}#lowhp.low{display:block;animation:lhp .7s ease-in-out infinite}#lowhp.dead{display:block;background:linear-gradient(#4b3063,#241735);border-color:#cfa8ff}@keyframes lhp{50%{transform:translateX(-50%) scale(1.07)}}`;document.head.appendChild(css);}
// ================= akıcılık =================
// ekran yenileme süresindeki küçük oynamalar yumuşatılır (titreme gider), toplam zaman korunur
function gDt(d){const S=gDt;if(!S.a||d>0.034||d<0.004||Math.abs(d-S.a)>S.a*0.45){S.a=S.a?S.a+(d-S.a)*0.2:d;S.e=0;return d;}S.a+=(d-S.a)*0.06;const o=S.a+S.e*0.15;S.e+=d-o;return o;}
// yaratık etiketleri bir kez çizilip saklanır
const TAGC=new Map();drawMobTag=(o=>function(x,y,e){if(!GTAG.complete)return o(x,y,e);const k=mobLv(e)+"|"+goldEst(e)+"|"+(e.elite?1:0)+lvCol(mobLv(e))+odpr;let c=TAGC.get(k);
 if(!c){const w=150,h=26;c=document.createElement("canvas");c.width=Math.ceil(w*odpr);c.height=Math.ceil(h*odpr);const x2=c.getContext("2d"),keep=oc;x2.setTransform(odpr,0,0,odpr,0,0);oc=x2;try{o(w/2,h/2,e);}finally{oc=keep;}if(TAGC.size>160)TAGC.delete(TAGC.keys().next().value);TAGC.set(k,c);}
 oc.drawImage(c,x-75,y-13,150,26);})(drawMobTag);
