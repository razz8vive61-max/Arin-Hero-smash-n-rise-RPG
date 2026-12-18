// ================= v13: rün basma — 3 aynı seviye rün basılır, sonuç şansa bağlıdır =================
// iç kademe 0..6 = 1..7. seviye. Her satır: basılan kademe -> {çıkan kademe: yüzde}
const RPR=[{0:60,1:34,2:5,3:0.9,4:0.08,5:0.015,6:0.005},
 {0:10,1:55,2:30,3:4.5,4:0.4,5:0.07,6:0.03},
 {1:10,2:55,3:30,4:4,5:0.9,6:0.1},
 {2:10,3:60,4:25,5:4,6:1},
 {3:10,4:65,5:20,6:5},
 {4:10,5:80,6:10}];
function rPress(t){const T=RPR[t];let r=Math.random()*100;
 for(const k of Object.keys(T).map(Number).sort((a,b)=>b-a)){r-=T[k];if(r<0)return k;}return t;}
runMerge=function(ids){if(ids.length!==3)return null;const t=rT(ids[0]);if(t>5||ids.some(i=>rT(i)!==t))return null;const c={};for(const i of ids)c[i]=(c[i]||0)+1;for(const i in c)if((RUN.b[i]||0)<c[i])return null;
 for(const i of ids)runTake(i);const r=rRnd(rPress(t));runAdd(r);return r;};
// ---- "!" düğmesi: basma oranları ----
const rOddsHTML=()=>{const pc=v=>{const s=(v>=1?String(v):String(v)).replace(".",L2(",","."));return L2("%"+s,s+"%");};
 return`<div class="rodd"><div class="rodh"><b>${L2("Basma oranları","Press odds")}</b><i class="rodx">✕</i></div>
 <p>${L2("Aynı seviyeden 3 rün bas. Çıkan rünün seviyesi şansa bağlı, türü rastgele.","Press 3 runes of the same tier. The result's tier is down to luck, its type is random.")}</p>
 <table><tr><th>${L2("Basılan","Pressed")}</th>${[1,2,3,4,5,6,7].map(l=>`<th style="color:${TIER_COL[l-1]}">${l}</th>`).join("")}</tr>
 ${RPR.map((T,t)=>`<tr><td>3 × ${t+1}</td>${[0,1,2,3,4,5,6].map(k=>`<td class="${k===t?"same":k>t?"rup":"rdn"}">${T[k]!==undefined?pc(T[k]):"–"}</td>`).join("")}</tr>`).join("")}</table>
 <small>${L2("Sütunlar çıkan rünün seviyesi. 7. seviye rünler basılamaz.","Columns are the resulting tier. Tier 7 runes can't be pressed.")}</small></div>`;};
function rOddsBind(root){const h=root.querySelector("h3");if(!h||h.querySelector(".rinf"))return;const b=document.createElement("i");b.className="rinf";b.textContent="!";h.appendChild(b);
 b.onclick=e=>{e.stopPropagation();let o=root.querySelector(".rodd");if(o){o.remove();return;}root.insertAdjacentHTML("beforeend",rOddsHTML());o=root.querySelector(".rodd");o.querySelector(".rodx").onclick=()=>o.remove();vib(8);};}
rMDraw=(o=>function(res){o(res);try{const h=ySheet.querySelector("h3");if(h)h.textContent=L2("Rün bas","Press runes");rOddsBind(ySheet);
 const T=RPR[RMT];if(!res){const sp=ySheet.querySelector(".mrc span");if(sp)sp.textContent="?";const mt=ySheet.querySelector(".mtx");if(mt&&T){const up=Object.keys(T).filter(k=>+k>RMT).reduce((a,k)=>a+T[k],0);
  mt.innerHTML=L2(`3 tane ${RMT+1}. seviye rün bas · <b>yükselme şansı %${(Math.round(up*100)/100+"").replace(".",",")}</b>`,`Press 3 tier ${RMT+1} runes · <b>${Math.round(up*100)/100}% chance to rank up</b>`);}}
 else{const mt=ySheet.querySelector(".mtx");const d=rT(res)-RMT;if(mt){const tag=d>0?L2("YÜKSELDİ!","RANKED UP!"):d<0?L2("Bir seviye düştü","Dropped a tier"):L2("Aynı seviye","Same tier");mt.insertAdjacentHTML("afterbegin",`<em class="rres ${d>0?"rup":d<0?"rdn":""}">${tag}</em>`);}}const g=ySheet.querySelector(".mgo");if(g&&!res)g.textContent=L2("BAS","PRESS");else if(g)g.textContent=L2("BİR DAHA BAS","PRESS AGAIN");}catch(e){}})(rMDraw);
{const css=document.createElement("style");css.textContent=`
 .rinf{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;margin-left:10px;border-radius:50%;background:linear-gradient(#ffd36a,#d88a1e);color:#3a1a00;font:900 15px var(--fN);font-style:normal;vertical-align:middle;cursor:pointer;box-shadow:0 2px 0 #8a4f0c}
 .rodd{position:fixed;left:12px;right:12px;top:50%;transform:translateY(-50%);z-index:9;padding:12px 12px 10px;border-radius:16px;background:linear-gradient(#2d1a44,#1a0f2a);border:2px solid var(--gd);box-shadow:0 10px 30px rgba(0,0,0,.6);color:#fff}
 .rodh{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px}.rodh b{font:900 16px var(--fT);color:#ffe9b8}.rodx{font-style:normal;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.4);cursor:pointer}
 .rodd p{margin:0 0 8px;font:700 12px var(--fN);opacity:.9}.rodd small{display:block;margin-top:6px;font:700 11px var(--fN);opacity:.7}
 .rodd table{width:100%;border-collapse:collapse;font:800 11px var(--fN)}.rodd th,.rodd td{padding:5px 2px;text-align:center;border-bottom:1px solid rgba(255,255,255,.08)}.rodd th{font:900 13px var(--fN)}
 .rres{display:block;font-style:normal;font:900 15px var(--fT);margin-bottom:2px;color:#ffe08a}.rres.rup{color:#8df07a;text-shadow:0 0 10px rgba(120,255,120,.6)}.rres.rdn{color:#ff8a7a}
 .rodd td:first-child{text-align:left;white-space:nowrap;color:#ffdf94}.rodd td.same{color:#fff}.rodd td.rup{color:#8df07a}.rodd td.rdn{color:#ff8a7a}`;document.head.appendChild(css);}
