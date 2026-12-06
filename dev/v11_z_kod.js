// ---- Ayarlar: Hediye Kodu ----
{
 const CODES={ARINHERO:{gem:100000}};
 let USED={};try{USED=JSON.parse(localStorage.getItem("arin_codes")||"{}")||{};}catch(e){}
 const saveUsed=()=>{try{localStorage.setItem("arin_codes",JSON.stringify(USED));}catch(e){}};
 const norm=s=>String(s||"").replace(/İ/g,"I").replace(/ı/g,"i").toUpperCase().replace(/\s+/g,"");
 function redeem(raw){const c=norm(raw);if(!c)return[false,__T("Kodu yaz")];
  const r=CODES[c];if(!r)return[false,__T("Geçersiz kod")];if(USED[c])return[false,__T("Bu kodu zaten kullandın")];
  if(r.gem){GEM.d+=r.gem;saveGem();updGem(true);}USED[c]=Date.now();saveUsed();vib(40);
  return[true,"+"+fmtN(r.gem)+" "+__T("elmas")+" 💎"];}
 const oRM2=renderModal;
 renderModal=function(kind){const r=oRM2.apply(this,arguments);if(kind!=="set")return r;
  const bd=modal.querySelector(".sbd");if(!bd)return r;
  const box=document.createElement("div");box.className="gcbox";
  box.innerHTML=`<div class="sec">${__T("Hediye Kodu")}</div><div class="gcr"><input class="gci" type="text" maxlength="24" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${__T("Kodu gir")}"><b class="gcb">${__T("Kullan")}</b></div><p class="gcm"></p>`;
  const secs=[...bd.querySelectorAll(".sec")];const hs=secs[secs.length-1];
  if(hs)bd.insertBefore(box,hs);else bd.appendChild(box);
  const inp=box.querySelector(".gci"),msg=box.querySelector(".gcm");
  ["pointerdown","keydown","keyup"].forEach(ev=>inp.addEventListener(ev,e=>e.stopPropagation()));
  const go=()=>{const[ok,t]=redeem(inp.value);msg.textContent=t;msg.className="gcm "+(ok?"ok":"no");if(ok)inp.value="";};
  box.querySelector(".gcb").onclick=go;inp.addEventListener("keydown",e=>{if(e.key==="Enter")go();});
  return r;};
 const css=document.createElement("style");css.textContent=`
 #modal .gcr{display:flex;gap:6px;align-items:center}
 #modal .gci{flex:1;min-width:0;padding:9px 10px;border-radius:10px;border:2px solid rgba(255,211,90,.45);background:rgba(0,0,0,.35);color:#fff;font:800 14px system-ui;letter-spacing:1px;text-transform:uppercase;outline:none}
 #modal .gci:focus{border-color:#ffd35a}
 #modal .gcb{padding:9px 14px;border-radius:10px;font-weight:900;cursor:pointer;background:linear-gradient(#5fc24a,#2f8a25);box-shadow:0 2px 0 #1c5a16;color:#fff;user-select:none}
 #modal .gcm{margin:6px 0 0;font-size:12.5px;min-height:16px}#modal .gcm.ok{color:#9be37f;font-weight:800}#modal .gcm.no{color:#ff9a7a}`;
 document.head.appendChild(css);
}
