// ================= v13: AUTO kademeleri — 1 ücretsiz (çevredeki 4 m), 2 elmasla (en yakın kamp, 10 m), 3 elmasla (kesilecek yaratığı seç) =================
{
 const AT={lv:0,type:null},PRICE=[0,200,500];
 try{const v=JSON.parse(__LS.getItem("arin_autot")||"null");if(v)Object.assign(AT,v);}catch(e){}
 const saveAT=()=>{try{__LS.setItem("arin_autot",JSON.stringify(AT));}catch(e){}};
 window.AUTOR=()=>AT.lv>=1?10:4;
 window.AUTOK=e=>AT.lv<2||!AT.type||e.t===AT.type;
 const st=document.createElement("style");
 st.textContent=`#abg{position:fixed;right:calc(10vw - 30px);bottom:calc(env(safe-area-inset-bottom,0px) + 112px);width:24px;height:24px;border-radius:50%;background:#2a1a40;border:1.5px solid #d9a24a;color:#e9cf9a;font:900 12px system-ui;display:flex;align-items:center;justify-content:center;z-index:9;box-shadow:0 2px 6px rgba(0,0,0,.5)}
body.inv #abg,body.uopen #abg,body.arn #abg{display:none}
#apn{position:fixed;inset:0;z-index:60;background:rgba(10,5,18,.72);display:none;align-items:center;justify-content:center}#apn.show{display:flex}
#apn .c{width:min(88vw,360px);background:linear-gradient(#3a2152,#1d1030);border:2px solid #d9a24a;border-radius:16px;padding:14px;color:#f3e6c8;font:14px system-ui;box-shadow:0 10px 30px rgba(0,0,0,.6)}
#apn h3{margin:0 0 10px;text-align:center;color:#ffd75a;letter-spacing:1px}#apn .r{display:flex;align-items:center;gap:8px;background:rgba(0,0,0,.25);border-radius:10px;padding:9px;margin:6px 0}
#apn .r div{flex:1}#apn .r b{display:block}#apn .r small{opacity:.75}#apn .ok{color:#8df07a;font-weight:900}
#apn u{text-decoration:none;background:linear-gradient(#ffd75a,#e09a16);color:#3a1d00;font-weight:900;border-radius:9px;padding:6px 10px;white-space:nowrap}#apn u.no{filter:grayscale(1);opacity:.6}
#apn .ty{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}#apn .ty i{font-style:normal;padding:5px 9px;border-radius:8px;background:#2a1a40;border:1px solid #6a4a8a}#apn .ty i.s{background:#1fb5a8;border-color:#7ff3e4;color:#fff}
#apn .x{display:block;text-align:center;margin-top:10px;padding:8px;border-radius:10px;background:#4b3063;font-weight:900}`;
 document.head.appendChild(st);
 const g=document.createElement("div");g.id="abg";g.textContent="⚙";document.body.appendChild(g);
 const pn=document.createElement("div");pn.id="apn";document.body.appendChild(pn);
 const gem='<svg viewBox="0 0 24 24" width="13" height="13" style="vertical-align:-2px"><path d="M6 3h12l4 6-10 12L2 9z" fill="#7fe3ff" stroke="#1a5a7a"/></svg>';
 const types=()=>{try{return(REGION_EN[CURR]||[]).filter(t=>ETYPE[t]);}catch(e){return[];}};
 function draw(){const rows=[[L2("Çevredeki yaratıklar","Nearby creatures"),L2("4 m içindekilere saldırır","Fights creatures within 4 m")],[L2("En yakın kamp","Nearest camp"),L2("10 m içindeki kampa kendi gider","Walks to the nearest camp within 10 m")],[L2("Yaratık seç","Pick a creature"),L2("Sadece seçtiğin yaratığı keser","Hunts only the creature you pick")]];
  let h=`<div class="c"><h3>AUTO</h3>`;
  rows.forEach((r,i)=>{const own=AT.lv>=i,next=i===AT.lv+1;h+=`<div class="r"><div><b>${i+1}. ${r[0]}</b><small>${r[1]}</small></div>${own?`<span class="ok">✓</span>`:`<u data-b="${i}" class="${next&&GEM.d>=PRICE[i]?"":"no"}">${gem} ${PRICE[i]}</u>`}</div>`;
   if(i===2&&own){h+=`<div class="ty"><i data-t="" class="${AT.type?"":"s"}">${L2("Hepsi","All")}</i>`+types().map(t=>`<i data-t="${t}" class="${AT.type===t?"s":""}">${ETYPE[t].name}</i>`).join("")+`</div>`;}});
  h+=`<div class="x">${L2("KAPAT","CLOSE")}</div></div>`;pn.innerHTML=h;
  pn.querySelectorAll("u[data-b]").forEach(u=>u.onclick=()=>{const i=+u.dataset.b;if(i!==AT.lv+1){banner(L2("Önce önceki kademe","Unlock the previous tier first"),"");return;}
   if(GEM.d<PRICE[i]){banner(L2("Elmas yetmiyor","Not enough gems"),PRICE[i]+" "+L2("elmas gerekli","gems needed"));return;}
   GEM.d-=PRICE[i];saveGem();try{updGem(true);}catch(e){}AT.lv=i;saveAT();AUTO.tg=null;banner(L2("AUTO geliştirildi!","AUTO upgraded!"),rows[i][0]);draw();});
  pn.querySelectorAll(".ty i").forEach(t=>t.onclick=()=>{AT.type=t.dataset.t||null;saveAT();AUTO.tg=null;draw();});
  pn.querySelector(".x").onclick=()=>pn.classList.remove("show");}
 const stop=e=>{e.stopPropagation();};
 g.addEventListener("pointerdown",e=>{e.stopPropagation();e.preventDefault();dn=false;draw();pn.classList.add("show");});
 let dn=false;// yalnız dokunuş da dışarıda başladıysa kapanır: ⚙ düğmesinden kalkan parmak pencereyi kapatmasın
 pn.addEventListener("pointerdown",e=>{e.stopPropagation();dn=e.target===pn;});pn.addEventListener("click",e=>{if(e.target===pn&&dn)pn.classList.remove("show");dn=false;});
 // seçilen yaratık başka bölgede kaldıysa filtre boşa düşmesin
 setInterval(()=>{if(AT.type&&!types().includes(AT.type)){AT.type=null;saveAT();}},3000);
}
