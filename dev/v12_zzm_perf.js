// ================= v13: performans — otomatik grafik ayarı, efekt sınırı =================
// 1) İlk açılışta telefonun gücüne göre kalite seçilir (oyuncu Ayarlar'dan değiştirebilir)
const PQ={man:false,n:0,ft:0,slow:0};
try{PQ.man=localStorage.getItem("arin_qman")==="1";}catch(e){}
(function(){try{if(localStorage.getItem("arin_qauto2"))return;let q=2;const mem=navigator.deviceMemory||4,cores=navigator.hardwareConcurrency||8;let gpu="";
 try{const ext=gl.getExtension("WEBGL_debug_renderer_info");if(ext)gpu=String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)||"");}catch(e){}
 if(mem<=3||cores<=4||/Mali-(T|G5[0-2]|G7[0-2])|PowerVR|Adreno \(TM\) ([3-5]\d\d|60\d|61[0-2])/i.test(gpu))q=0;
 else if(mem<=6||/Mali-G(57|68|76|77)|Adreno \(TM\) 6[1-4]\d/i.test(gpu))q=1;
 PQ.gpu=gpu;if(IS_MOB&&!PQ.man&&q<SETS.q){SETS.q=q;saveSets();applyQ();}localStorage.setItem("arin_qauto2",String(q));}catch(e){}})();
// oyuncu kaliteyi kendisi seçerse otomatik ayar bir daha karışmaz
document.addEventListener("click",e=>{const o=e.target&&e.target.closest&&e.target.closest("#modal .op[data-q]");if(o){PQ.man=true;try{localStorage.setItem("arin_qman","1");}catch(x){}}},true);
// 2) Oyun sırasında kare hızı uzun süre düşük kalırsa kalite bir kademe düşer
(function tick(t0){requestAnimationFrame(t=>{const dt=(t-(t0||t))/1000;if(dt>0&&dt<1&&!document.hidden){PQ.ft+=dt;PQ.n++;}
 if(PQ.ft>=6){const fps=PQ.n/PQ.ft;PQ.ft=0;PQ.n=0;const busy=window.__uip||invOpen||(UIP&&UIP.k)||!MAP;
  if(!busy&&fps<32)PQ.slow++;else if(fps>45)PQ.slow=0;
  if(PQ.slow>=2&&SETS.q>0&&!PQ.man){SETS.q--;saveSets();applyQ();PQ.slow=0;try{banner(L2("Grafik kalitesi akıcılık için düşürüldü","Graphics lowered for smoother play"),"");}catch(e){}}}
 tick(t);});})();
// 3) Efekt sınırı: düşük kalitede ekranda daha az parçacık
updFX=(o=>function(dt){o(dt);if(!FX.__cap){const P0=Array.prototype.push;FX.push=function(...a){const cap=[90,170,260][SETS.q]||260;if(FX.length>=cap&&!(a[0]&&a[0].kp))return FX.length;return P0.apply(FX,a);};FX.__cap=1;}})(updFX);
// 4) Düşük kalitede silah izleri ve tozlar seyreltilir
// 5) Tarayıcıda oynarken de ekran kapanmasın (destekleyen tarayıcılarda)
(function(){let wl=null;const req=async()=>{try{if(navigator.wakeLock&&!document.hidden&&!wl){wl=await navigator.wakeLock.request("screen");wl.addEventListener("release",()=>{wl=null;});}}catch(e){wl=null;}};
 document.addEventListener("visibilitychange",req);document.addEventListener("pointerdown",req,{once:true});req();})();
