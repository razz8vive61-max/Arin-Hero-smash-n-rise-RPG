// ================= TEST SÜRÜMÜ: performans sayacı (canlı sürüme girmez) =================
{const h=document.createElement("div");h.id="perfhud";h.style.cssText="position:fixed;left:4px;bottom:calc(env(safe-area-inset-bottom,0px) + 64px);z-index:999;pointer-events:none;font:700 10px/1.25 monospace;color:#bfffb0;background:rgba(0,0,0,.55);padding:3px 5px;border-radius:6px;white-space:pre";document.body.appendChild(h);
 let n=0,t0=performance.now(),worst=0,last=performance.now();
 (function f(){requestAnimationFrame(()=>{const now=performance.now();worst=Math.max(worst,now-last);last=now;n++;
  if(now-t0>=1000){const fps=n*1000/(now-t0);let mem="";try{if(performance.memory)mem=" "+Math.round(performance.memory.usedJSHeapSize/1048576)+"MB";}catch(e){}
   h.textContent=`${Math.round(fps)} FPS  en kötü ${Math.round(worst)}ms\nkalite ${["düşük","orta","yüksek"][SETS.q]}${mem}\nfx ${FX.length}  flip ${window.FLIP?FLIP.L.length:0}`;
   n=0;t0=now;worst=0;}f();});})();}
