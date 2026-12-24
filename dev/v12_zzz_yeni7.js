// ================= küçük düzeltmeler: Arena isim sayfası, ekran ortasındaki yazılar, metinlerdeki büyük harfler =================
if(YZG){
 // Arena'ya ilk giriş: lig arması ve oyuncunun kendi Arin'i
 window.ANMH=()=>{const im=window.__a3img&&HASW()?__a3img({eq:EQ,t:WEAP.tier,s:!!WEAP.__s,z:[ZEQ.h,ZEQ.c,ZEQ.b]}):"",R=[[L2("Her gün","Every day"),L2("8 dövüş hakkı","8 fights")],[L2("10 lig","10 leagues"),L2("Tahtadan Göksel'e","Wood to Celestial")],[L2("Ödül","Rewards"),L2("Her 72 saatte bir","Every 72 hours")]];
  return`<div class="anh"><div class="anr"></div>${im}<div class="anb">${aBadge(0,92)}</div></div><div class="ani">${R.map(r=>`<span><b>${r[0]}</b>${r[1]}</span>`).join("")}</div>`;};
 const css=document.createElement("style");css.textContent=`
#toast{left:68px!important;right:68px!important;top:calc(env(safe-area-inset-top,0px) + 204px)!important}
#toast b{font-size:clamp(18px,6vw,27px)!important;line-height:1.12;text-wrap:balance}#toast span{display:block;margin-top:4px;font-size:13px!important;text-wrap:balance}
.anm{position:relative;border-radius:14px!important;background:linear-gradient(#6c5e61,#4a3f43 52%,#372e32)!important;border:2.500px solid var(--gd);box-shadow:inset 0 2px 0 rgba(255,236,205,.28),inset 0 -3px 0 rgba(0,0,0,.32),0 5px 0 #1a1416,0 14px 26px rgba(0,0,0,.45)}
.anm>b{text-align:center;font-size:18px!important}.anm input{background:#1f191c!important;border-color:var(--gd)!important;border-radius:9px!important}.anm .save{border-radius:9px!important}
.anh{position:relative;height:clamp(180px,34vh,290px);margin-bottom:10px;border-radius:10px;overflow:hidden;background:linear-gradient(rgba(24,12,18,.12),rgba(24,12,18,.62)),url(tex/arena_ust.jpg) 50% 22%/cover;box-shadow:inset 0 0 0 2px #1a1416,inset 0 -30px 40px rgba(0,0,0,.45)}
.anr{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 62%,rgba(255,200,110,.38),transparent 58%)}.anh img{position:absolute;left:50%;bottom:-3%;height:97%;transform:translateX(-50%);filter:drop-shadow(0 6px 8px rgba(0,0,0,.6));transition:opacity .3s}.anb{position:absolute;left:8px;top:6px;filter:drop-shadow(0 3px 4px rgba(0,0,0,.6))}
.ani{display:flex;gap:6px;margin-bottom:14px}.ani span{flex:1;padding:8px 4px;border-radius:9px;background:rgba(16,12,13,.5);text-align:center;font:700 10.500px/1.3 var(--fN);color:#eadccb}.ani b{display:block;font:900 12px var(--fN);color:#ffe7b4}
`;document.head.appendChild(css);

 // ---- görev şeridi: simgenin yanında tek ince kutu; biten görevin ödülü dokununca alınır ----
 let QRW=[];try{QRW=JSON.parse(localStorage.getItem("arin_qrw")||"[]");if(!Array.isArray(QRW))QRW=[];}catch(e){QRW=[];}
 const svQ=()=>{try{localStorage.setItem("arin_qrw",JSON.stringify(QRW));}catch(e){}},DN=__T("Görev tamamlandı!");
 window.__qrw=(r,i,rw)=>{if(!(rw.xp||rw.g))return false;QRW.push([rw.xp||0,rw.g||0]);svQ();return true;};
 banner=(o=>function(a,b){if(a===DN&&QRW.length)b=L2("Ödülün hazır, yeşil kutuya dokun","Your reward is ready, tap the green box");return o.call(this,a,b);})(banner);
 const qS=document.createElement("div");qS.id="qstrip";document.body.appendChild(qS);
 const qSh=x=>{const p=x.replace(/:\s*["“].*$/,"").split(/[!.]\s+/).filter(Boolean);return p[p.length-1];};// şeritte yalnız yapılacak iş yazar
 const qSum=()=>QRW.reduce((a,q)=>[a[0]+q[0],a[1]+q[1]],[0,0]);
 function qClaim(){if(!QRW.length)return false;const[x,g]=qSum();QRW=[];svQ();if(g){GOLD.g+=g;saveGold();updGold(true);}if(x)gainXP(x);
  const T=[];if(x)T.push("+"+fmtN(x)+" XP");if(g)T.push("+"+fmtN(g)+__T(" altın"));addFloat(P.x,2.5,P.z,T.join("  "),g?"#ffd35a":"#cfa8ff",true);fxSparks(P.x,0.8,P.z,22,"255,215,100",4.5);vib(35);if(window.__ses)__ses("altin",{});
  qOpen=true;qOt=performance.now();qS.__h="";updQuestUI();return true;}
 let qOt=0,qLast="";
 const tap=e=>{e.stopPropagation();e.preventDefault();if(qClaim())return;qOpen=!qOpen;qOt=performance.now();updQuestUI();};
 qS.addEventListener("pointerdown",tap);
 qEl.addEventListener("pointerdown",e=>{if(QRW.length){e.stopImmediatePropagation();tap(e);}else qOt=performance.now();},true);
 qPan.addEventListener("pointerdown",e=>{if(QRW.length){e.stopImmediatePropagation();tap(e);}},true);
 updQuestUI=(o=>function(){const now=performance.now(),r=CURR<0?0:CURR,k=r+":"+CHN.i[r];
  if(qLast&&k!==qLast&&!QRW.length){qOpen=true;qOt=now;}qLast=k;if(qOpen&&(QRW.length||now-qOt>4000))qOpen=false;
  o.apply(this,arguments);const vis=qEl.style.display!=="none"&&!qOpen||QRW.length>0,s=r<ACTIVE_REGIONS?chCur(r):null;let h="",c="";
  if(QRW.length){const[x,g]=qSum();c="on ok";h=`<span>${L2("Ödülü al","Claim reward")}${QRW.length>1?" ×"+QRW.length:""}</span><b>${x?`<em>+${fmtN(x)} XP</em>`:""}${g?`<em class="g"><i class="cn"></i>${fmtN(g)}</em>`:""}</b>`;}
  else if(vis&&s){const[v,n]=chProg(r);c="on";h=`${n>1?`<u><i style="width:${v/n*100}%"></i></u>`:""}<span><s>${r===0&&!HASW()?L2("Sandıktan silahını al","Take your weapon from the chest"):qSh(s.x)}</s></span>${n>1?`<b>${fmtN(v)}/${fmtN(n)}</b>`:""}`;}
  if(invOpen||window.__uip||mapOpen||!qEl.offsetParent&&!qEl.getBoundingClientRect().width)c="";
  const nw=qS.__h!==h||qS.className!==c;if(qS.__h!==h){qS.__h=h;qS.innerHTML=h;}if(qS.className!==c)qS.className=c;if(nw&&c==="on"){const a=qS.querySelector("span"),k=a&&a.firstChild,d=k?k.scrollWidth-a.clientWidth:0;if(d>2){k.style.setProperty("--d",-d-2+"px");k.className="ky";k.style.animationDelay=-(performance.now()%7000)+"ms";}}document.body.classList.toggle("qsn",!!c);
  if(c){const b=qEl.getBoundingClientRect();if(b.width){qS.style.left=(b.right+6)+"px";qS.style.top=(b.top+b.height/2-13.5)+"px";}}})(updQuestUI);
 const c2=document.createElement("style");c2.textContent=`
#apn .c{background:linear-gradient(#5f5255,#42383c 52%,#312a2d);border:2.500px solid var(--gd);border-radius:14px;font-family:var(--fN);box-shadow:inset 0 2px 0 rgba(255,236,205,.28),0 5px 0 #1a1416,0 14px 26px rgba(0,0,0,.5)}#apn .ty i{background:#2a2225;border-color:#7d6b5a;border-radius:7px}#apn .x{background:linear-gradient(#6c5e61,#443a3e);border:1.500px solid var(--gd);border-radius:9px}
#qstrip{position:fixed;z-index:8;left:66px;top:70px;width:min(184px,calc(100vw - 206px));height:27px;box-sizing:border-box;display:none;align-items:center;gap:6px;padding:0 8px;border-radius:8px;background:rgba(38,30,34,.88);border:1.500px solid var(--gd);box-shadow:0 2px 5px rgba(0,0,0,.35);color:#fff;touch-action:none;cursor:pointer}
#qstrip::before{content:"";position:absolute;inset:-10px 0}
#qstrip.on{display:flex}#qstrip span{position:relative;flex:1;min-width:0;font:700 11px/1.2 var(--fN);white-space:nowrap;overflow:hidden;text-shadow:0 1px 2px #000}#qstrip b{position:relative;flex:none;font:900 11px/1 var(--fN);color:#ffe08a;text-shadow:0 1px 2px #000}
#qstrip u{position:absolute;inset:2px;border-radius:5px;overflow:hidden;order:-1}#qstrip u i{display:block;height:100%;background:linear-gradient(#1f9d93,#12716c)}
#qstrip.ok{background:linear-gradient(#5cc746,#2f9a2b);border-color:#eaffc4;animation:qok 1s ease-in-out infinite}#qstrip.ok b{display:flex;gap:6px;color:#fff}#qstrip.ok em{display:flex;align-items:center;gap:3px;font-style:normal}
#qstrip s{display:inline-block;text-decoration:none}#qstrip s.ky{animation:qky 7s ease-in-out infinite}@keyframes qky{0%,22%{transform:none}50%,74%{transform:translateX(var(--d))}100%{transform:none}}
@keyframes qok{50%{box-shadow:0 0 11px rgba(150,255,110,.9)}}
body.qsn #quest u{display:none}
body.inv #qstrip,body.uopen #qstrip,body.mapo #qstrip,body.zig #qstrip,body.arn #qstrip{display:none}`;document.head.appendChild(c2);qOpen=false;updQuestUI();
 // muhafız can çubuğu görünürken ortadaki yazı onun altına iner (adlar üst üste binmesin)
 {const f=()=>{const on=+bossEl.style.opacity>0;document.body.classList.toggle("bss",on);if(on)document.documentElement.style.setProperty("--bsb",Math.round(bossEl.getBoundingClientRect().bottom+12)+"px");};new MutationObserver(f).observe(bossEl,{attributes:true,attributeFilter:["style"]});f();
  const c=document.createElement("style");c.textContent="body.bss #toast{top:var(--bsb)!important}#bossbar{width:min(70vw,300px,calc(100vw - 148px))!important}";document.head.appendChild(c);}
 // başlangıç sandığından kılıç da çıkar
 if(!SORDER.includes("sword"))SORDER.splice(1,0,"sword");
}
