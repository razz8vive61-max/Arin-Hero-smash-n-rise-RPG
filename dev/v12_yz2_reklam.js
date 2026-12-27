// ================= v12: ödüllü reklamlar — yalnız oyuncu isterse. Gerçek reklam window.ArinAds ile bağlanacak (Capacitor/AdMob) =================
// window.ArinAds.rewarded() → Promise<boolean> (izlendi mi). Yoksa test sürümünde sahte reklam; canlıda reklam düğmeleri hiç görünmez.
const AD_LIM=[5,5,5,5,5,5,2],AD_OFF=Infinity;// kenar teklifinde günlük sınır yok
let ADS={day:"",c:[0,0,0,0,0,0,0],off:0};try{const v=JSON.parse(localStorage.getItem("arin_ads")||"null");if(v&&v.c)Object.assign(ADS,v);}catch(e){}
const saveAds=()=>{try{localStorage.setItem("arin_ads",JSON.stringify(ADS));}catch(e){}};
const adDay=()=>{const t=SHAPI.today();if(ADS.day!==t){ADS.day=t;ADS.c=[0,0,0,0,0,0,0];ADS.off=0;saveAds();}};
const adsOn=()=>!!(window.ArinAds||window.__v12);
const adLeft=i=>{adDay();return AD_LIM[i]-ADS.c[i];};
let adBusy=false;
const VID='<svg class="vid" viewBox="0 0 24 24"><rect x="2" y="4.5" width="20" height="15" rx="3" fill="#fff" stroke="#2a0d06" stroke-width="1.6"/><path d="M10 8.6l5.4 3.4L10 15.4z" fill="#c0392b"/></svg>';
const adWt=document.createElement("div");adWt.id="adwait";document.body.appendChild(adWt);for(const n of["pointerdown","touchstart","click"])adWt.addEventListener(n,e=>e.stopPropagation());
// reklam boyunca oyun ve bütün sesler durur (gPause: adBusy; ses: __adSes); reklam 15 sn içinde gelmezse oyun kendiliğinden sürer
function adHold(b){adBusy=b;if(b){adWt.innerHTML=`<i></i><b>${L2("Reklam yükleniyor…","Loading ad…")}</b><u>${L2("Vazgeç","Cancel")}</u>`;adWt.querySelector("u").onclick=()=>{if(window.ArinAds&&window.ArinAds.giveUp)window.ArinAds.giveUp();};adWt.className="show";}else adWt.className="";
 try{if(window.__adSes)window.__adSes(b);}catch(e){console.warn("adses",e);}}
// reklam açılmazsa: her ekranın üstünde görünen yazı ve kısa hata kodu (banner mağaza açıkken gizli kalıyordu)
const adEr=document.createElement("div");adEr.id="aderr";document.body.appendChild(adEr);
function adErr(){const c=window.ArinAds&&window.ArinAds.lastCode?window.ArinAds.lastCode():"",none=c==="3-3",A=window.ArinAds,net=!!(A&&A.netError&&A.netError()),why=/-X$/.test(c)&&A.lastError?String(A.lastError()).replace(/^[^:]*: /,"").slice(0,90):"";
 adEr.innerHTML=`<b>${L2("Reklam yüklenemedi","Ad could not load")}</b><span>${none?L2("Şu an uygun reklam yok, biraz sonra tekrar dene","No ad right now, please try again later"):net?L2("Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene","Could not connect. Check your internet and try again"):L2("Bir sorun oldu, biraz sonra tekrar dene","Something went wrong, please try again later")}</span><small></small>`;
 adEr.querySelector("small").textContent=c?L2("Hata kodu: ","Error code: ")+c+(why?" · "+why:""):"";adEr.className="show";clearTimeout(adEr._t);adEr._t=setTimeout(()=>{adEr.className="";},6000);}
async function watchAd(cb,place){if(adBusy)return;adHold(true);let ok=false;
 try{if(window.ArinAds)ok=await window.ArinAds.rewarded(place||"sandik",{wait:15000,shown(){adWt.className="show ac";}});else if(window.__v12){adWt.className="";ok=await fakeAd();}}catch(e){ok=false;}finally{adHold(false);}
 if(ok)cb();else if(window.ArinAds&&!(window.ArinAds.cancelled&&window.ArinAds.cancelled()))adErr();}
function fakeAd(){return new Promise(res=>{const d=document.createElement("div");d.id="fakead";d.innerHTML=`<div class="fb"><b>${L2("DENEME REKLAMI","TEST AD")}</b><span>${L2("Gerçek reklam burada açılacak","The real ad will play here")}</span><i><u></u></i><em>5</em><s>✕</s></div>`;document.body.appendChild(d);d.addEventListener("pointerdown",e=>e.stopPropagation());window.__uip=true;
 const t0=performance.now();let done=false;const end=ok=>{if(done)return;done=true;clearInterval(iv);d.remove();window.__uip=!!UIP.k;res(ok);};
 const iv=setInterval(()=>{const q=(performance.now()-t0)/5000;d.querySelector("u").style.width=Math.min(100,q*100)+"%";d.querySelector("em").textContent=Math.max(0,Math.ceil(5-q*5));if(q>=1)end(true);},100);d.querySelector("s").onclick=()=>end(false);});}
// ---- Ayarlar: reklam izni tercihi (yalnız yasanın istediği ülkelerde görünür) ----
renderModal=(o=>function(kind){const r=o.apply(this,arguments);if(kind!=="set"||!window.ArinAds||!window.ArinAds.privacyNeeded||!window.ArinAds.privacyNeeded())return r;
 const bd=modal.querySelector(".sbd");if(!bd)return r;const d=document.createElement("div");d.className="row adpr";d.innerHTML=`<span>${L2("Reklam gizliliği","Ad privacy")}</span><b class="lnk">${L2("Değiştir","Change")}</b>`;d.querySelector("b").onclick=()=>window.ArinAds.privacy();bd.appendChild(d);return r;})(renderModal);
// ---- kenarda 3 dakikada bir beliren teklif: 30 saniye geri sayar, basılmazsa gider ----
const AO={t:0,left:0,o:null,ask:false};
const adEl=document.createElement("div");adEl.id="adof";document.body.appendChild(adEl);
const adAsk=document.createElement("div");adAsk.id="adask";document.body.appendChild(adAsk);
const COINS='<span class="pile"><i class="cn"></i><i class="cn"></i><i class="cn"></i><i class="cn"></i><i class="cn"></i></span>';
function adRoll(){const H=hiR(),q=Math.random(),g=GOLD_MOB[Math.min(4,H)];
 if(q<0.5){const n=Math.round((g[0]+g[1])/2*(50+Math.random()*30)/50)*50;return{ic:COINS,tx:fmtN(n),nm:L2(" altın"," gold"),f(){GOLD.g+=n;saveGold();updGold(true);}};}
 if(q<0.8){const n=8+Math.floor(Math.random()*5);return{ic:'<span class="one"><i class="gm"></i></span>',tx:"+"+n,nm:L2(" elmas"," gems"),f(){GEM.d+=n;saveGem();updGem(true);}};}
 const n=(3+Math.floor(Math.random()*3))*TP_MUL[H];return{ic:'<span class="one"><i class="tp"></i></span>',tx:"+"+fmtN(n),nm:L2(" tablet parçası"," tablet fragments"),f(){TPC.n+=n;saveTP();updTP(true);}};}
function adOffer(now){adDay();if(!adsOn()||AO.left>0||(ADS.off>=AD_OFF&&!now))return;AO.o=adRoll();AO.left=30;adEl.className="show";adEl.innerHTML=`<div class="ray"></div>${AO.o.ic}${VID}<b>${AO.o.tx}</b><div class="tmr"><i></i><span>30s</span></div>`;}
function adHide(){AO.left=0;AO.o=null;AO.ask=false;AO.t=0;adEl.className="";adAsk.className="";}
adEl.addEventListener("pointerdown",e=>{e.stopPropagation();e.preventDefault();if(!AO.o||AO.ask)return;AO.ask=true;vib(15);
 adAsk.innerHTML=`<div class="ax">${AO.o.ic}<div><b>${AO.o.tx}${AO.o.nm}</b><small>${L2("Kısa bir reklam izle, ödülü al","Watch a short ad to claim it")}</small></div></div><div class="ab"><u class="no">${L2("Vazgeç","No thanks")}</u><u class="ok">${VID}${L2("İzle","Watch")}</u></div>`;adAsk.className="show";
 adAsk.querySelector(".no").onclick=()=>{AO.ask=false;adAsk.className="";};
 adAsk.querySelector(".ok").onclick=()=>{const o=AO.o;adAsk.className="";adEl.className="";watchAd(()=>{ADS.off++;saveAds();o.f();addFloat(P.x,2.6,P.z,o.tx+o.nm,"#ffd35a",true);riseK("255,206,96","255,244,206",0.8);vib([30,30,60]);},"kenar").finally(adHide);};});
adAsk.addEventListener("pointerdown",e=>e.stopPropagation());
setInterval(()=>{if(document.hidden||!MAP||adBusy||!adsOn())return;const ui=invOpen||modalOpen||mapOpen||UIP.k||CINE||PL.dead>0;
 if(AO.left>0){if(ui||AO.ask)return;AO.left-=0.25;const s=Math.ceil(AO.left),i=adEl.querySelector(".tmr i"),t=adEl.querySelector(".tmr span");if(i)i.style.width=AO.left/30*100+"%";if(t)t.textContent=s+"s";adEl.classList.toggle("hur",s<=10);if(AO.left<=0)adHide();return;}
 if(ui||ADS.off>=AD_OFF||!HASW())return;AO.t+=0.25;if(AO.t>=180&&!ENEMIES.some(e=>(e.boss||e.tg||e.mid)&&e.state!=="dead"&&Math.hypot(e.x-P.x,e.z-P.z)<14))adOffer();},250);
{const css=document.createElement("style");css.textContent=`
 #aderr{position:fixed;left:50%;top:38%;transform:translate(-50%,-50%);z-index:99998;width:min(82vw,330px);box-sizing:border-box;display:none;flex-direction:column;gap:7px;padding:18px 16px;border-radius:14px;text-align:center;color:#fff;background:linear-gradient(#51464a,#251f22);border:2px solid #e2bd84;box-shadow:0 8px 30px rgba(0,0,0,.6);pointer-events:none}#aderr.show{display:flex}#aderr b{font:800 18px/1.25 var(--fT);color:#ffd35a}#aderr span{font:600 14px/1.4 var(--fN)}#aderr small{font:700 13px/1.2 var(--fN);opacity:.8}
 #adwait{position:fixed;inset:0;z-index:99999;display:none;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:rgba(14,8,10,.82);color:#fff;touch-action:none}#adwait.show{display:flex}#adwait.ac{background:#0e080a}#adwait.ac>*{display:none}
 #adwait i{width:46px;height:46px;border-radius:50%;border:5px solid rgba(255,226,170,.25);border-top-color:#ffd35a;animation:rspin 1s linear infinite}#adwait b{font:800 19px/1.3 var(--fT)}#adwait u{text-decoration:none;font:800 15px/1 var(--fN);padding:13px 26px;border-radius:12px;background:#51464a;border:2px solid #e2bd84;cursor:pointer}
 #adof{position:fixed;left:8px;top:calc(50% - 8px);width:66px;z-index:9;display:none;text-align:center;cursor:pointer;touch-action:none}#adof.show{display:block;animation:adin .5s cubic-bezier(.3,1.6,.5,1)}
 body.inv #adof,body.uopen #adof,body.mapo #adof,body.inv #adask,body.uopen #adask{display:none!important}
 #adof .ray{position:absolute;left:50%;top:27px;width:96px;height:96px;margin:-48px;border-radius:50%;background:repeating-conic-gradient(rgba(255,226,120,.75) 0 12deg,transparent 12deg 30deg);-webkit-mask:radial-gradient(circle,#000 20%,transparent 66%);mask:radial-gradient(circle,#000 20%,transparent 66%);animation:rspin 9s linear infinite}
 .pile,.one{position:relative;display:block;width:60px;height:52px;margin:0 auto}.pile .cn{position:absolute!important;width:30px!important;height:30px!important;margin:0!important;background-size:contain!important;filter:drop-shadow(0 2px 1px rgba(60,25,0,.7))}
 .pile .cn:nth-child(1){left:4px;top:16px}.pile .cn:nth-child(2){left:27px;top:16px}.pile .cn:nth-child(3){left:15px;top:3px}.pile .cn:nth-child(4){left:0;top:25px;transform:scale(.8)}.pile .cn:nth-child(5){left:17px;top:22px}
 .one i{display:block!important;width:46px!important;height:46px!important;margin:3px auto 0!important;background-size:contain!important;filter:drop-shadow(0 2px 3px rgba(0,0,0,.6))}
 #adof .pile,#adof .one{animation:adbob 1.4s ease-in-out infinite}
 .vid{width:20px;height:20px;vertical-align:middle}#adof .vid{position:absolute;left:-2px;top:-5px;width:23px;height:23px;z-index:2}
 #adof>b{position:relative;display:block;margin-top:-9px;font:900 15px system-ui;color:#ffe05a;-webkit-text-stroke:3.5px #4a1c06;paint-order:stroke fill;white-space:nowrap}
 #adof .tmr{position:relative;height:13px;border-radius:7px;background:rgba(20,8,4,.8);border:1.5px solid #2a0d06;overflow:hidden;margin:2px 3px 0}#adof .tmr i{position:absolute;left:0;top:0;bottom:0;width:100%;background:linear-gradient(#8dec6a,#3fa830);transition:width .25s linear}
 #adof .tmr span{position:relative;display:block;font:900 10px/13px system-ui;color:#fff;text-shadow:0 1px 1px #000,0 0 2px #000}#adof.hur .tmr i{background:linear-gradient(#ff8a6a,#d63a24)}#adof.hur .pile,#adof.hur .one{animation:adshk .35s linear infinite}
 @keyframes adin{0%{transform:translateX(-80px)}}@keyframes adbob{50%{transform:translateY(-3px) scale(1.04)}}@keyframes adshk{25%{transform:rotate(-5deg)}75%{transform:rotate(5deg)}}
 #adask{position:fixed;left:82px;top:calc(50% - 30px);z-index:10;display:none;width:min(62vw,236px);box-sizing:border-box;padding:10px;border-radius:15px;border:2px solid #f2c14e;background:linear-gradient(#7a2012,#3a0e06);color:#fff;box-shadow:0 8px 26px rgba(0,0,0,.55)}#adask.show{display:block;animation:chp .25s ease-out}
 #adask .ax{display:flex;align-items:center;gap:8px}#adask .ax .pile,#adask .ax .one{flex:none;margin:0}#adask .ax>div{display:flex;flex-direction:column;gap:2px}#adask .ax b{font-size:15px;color:#ffe05a}#adask small{font-size:11px;opacity:.85}
 #adask .ab{display:flex;gap:7px;margin-top:9px}#adask u{flex:1;text-decoration:none;text-align:center;padding:9px 0;border-radius:10px;font:900 13.5px system-ui;cursor:pointer;background:rgba(0,0,0,.35)}#adask .ok{background:linear-gradient(#5fc24a,#2f8a25);box-shadow:0 2px 0 #1c5a16}#adask .ok .vid{margin-right:5px}
 #fakead{position:fixed;inset:0;z-index:60;background:#0b0b12;display:flex;align-items:center;justify-content:center;color:#fff}#fakead .fb{position:relative;width:80vw;max-width:320px;padding:60px 16px 26px;text-align:center;display:flex;flex-direction:column;gap:12px;border:2px dashed #555;border-radius:16px}#fakead b{font-size:21px}#fakead span{opacity:.7;font-size:13px}#fakead i{display:block;height:8px;border-radius:4px;background:#333;overflow:hidden}#fakead u{display:block;height:100%;width:0;background:#5fc24a}#fakead em{position:absolute;left:14px;top:12px;font:900 18px system-ui}#fakead s{position:absolute;right:14px;top:10px;font-size:20px;text-decoration:none;cursor:pointer}`;document.head.appendChild(css);}
