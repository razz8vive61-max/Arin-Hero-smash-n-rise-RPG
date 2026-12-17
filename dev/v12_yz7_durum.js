// ================= v12: durum etkileri — zehir, yanma, yavaşlama; muhafızların kendini iyileştirmesi =================
// hangi yaratık ne yapar: [etki, normal vuruşta ihtimal]
const STE={akrep:["zehir",0.25],cadi:["zehir",0.3],timsah:["zehir",0.12],kum_ruhu:["yanik",0.25],ates_topu:["yanik",0.4],hayalet:["yavas",0.25],tuz_kristali:["yavas",0.22],kurt:["yavas",0.18],totem:["yavas",0.2],kaya_devi:["yavas",0.2]},STB=["","yanik","yavas","zehir","yavas"];
const STI={zehir:{t:4,k:0.6,c:"#8dff5a",rgb:"130,240,80",n:()=>L2("Zehirlendin!","Poisoned!")},yanik:{t:3,k:0.66,c:"#ff9a3a",rgb:"255,130,40",n:()=>L2("Yanıyorsun!","Burning!")},yavas:{t:2.5,k:0,c:"#8fd4ff",rgb:"150,214,255",n:()=>L2("Yavaşladın!","Slowed!")}};
const PST={};// {zehir:{t,max,dps,tk}}
window.PSL=()=>PST.yavas?0.65:1;
function stApply(k,hit){const I=STI[k],d=I.t*(1-Math.min(0.8,rv("res")/100));const o=PST[k];PST[k]={t:d,max:d,dps:I.k?Math.max(1,hit*I.k/I.t):0,tk:o?o.tk:0.5};
 if(!o)addFloat(P.x,2.3,P.z,I.n(),I.c,true);
 try{const q=localStorage.getItem("arin_sttip")||"";if(!q.includes(k[0]+k[1])){localStorage.setItem("arin_sttip",q+k[0]+k[1]+" ");banner(I.n(),k==="yavas"?L2("Bir süre daha yavaş yürürsün","You walk slower for a while"):L2("Bir süre canın azalır, sunağa dönersen geçer","You lose HP for a while, the altar cures it"));}}catch(e){}}
damagePlayer=(o=>function(a){const h=PL.hp;o(a);const e=window.__hb;if(!(PL.hp<h)||!e||PL.dead>0)return;const b=e.boss||e.tg,k=b?STB[Math.min(4,e.r|0)]:(STE[e.t]||[])[0];if(!k)return;
 if(Math.random()<(b?0.5:STE[e.t][1]*(e.elite?1.6:1)))stApply(k,a);})(damagePlayer);
const pstEl=document.createElement("div");pstEl.id="pst";document.body.appendChild(pstEl);let pstK="";
const PSI={zehir:'<path d="M12 2c4.500 6 7 9 7 12.500a7 7 0 0 1-14 0C5 11 7.500 8 12 2z" fill="#6fe03a"/><circle cx="9.500" cy="14" r="1.500" fill="#174a08"/><circle cx="14" cy="16.500" r="1.200" fill="#174a08"/>',yanik:'<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2.500-7 1.500 1 2 2 2.200 3.500C12 8 12.500 5 12 2z" fill="#ff8a2a"/><path d="M12 12c.5 2 2.500 2.500 2.500 5a2.500 2.500 0 0 1-5 0c0-2 2-3 2.500-5z" fill="#ffe05a"/>',yavas:'<path d="M12 2v20M3.500 7l17 10M20.500 7l-17 10M9 3.500l3 2.500 3-2.500M9 20.500l3-2.500 3 2.500" fill="none" stroke="#8fe0ff" stroke-width="2.200" stroke-linecap="round"/>'};
function stTick(dt){if(PL.dead>0||(SHR&&Math.hypot(P.x-SHR.x,P.z-SHR.z)<2.3))for(const k in PST)delete PST[k];
 for(const k in PST){const s=PST[k];s.t-=dt;s.tk-=dt;if(s.tk<=0){s.tk+=0.5;const I=STI[k];
   if(s.dps&&!(PL.inv>0)){const d=Math.max(1,Math.round(s.dps*0.5));if(PL.hp>1){const g=Math.min(d,Math.floor(PL.hp-1));PL.hp-=g;if(g>0)addFloat(P.x+(Math.random()-0.5)*0.5,1.7,P.z,"-"+fmtN(g),I.c,false);}}
   if(SETS.q>0||Math.random()<0.5)spr(k==="yanik"?KC.blaze:k==="zehir"?KC.dot:KC.tw,P.x+(Math.random()-0.5)*0.5,k==="yanik"?0.2:0.4+Math.random()*0.8,P.z+(Math.random()-0.5)*0.5,0.28,0.14,0.6,k==="yanik"?{m:"up",sy:2,col:I.rgb,op:0.7}:{col:I.rgb,vy:k==="zehir"?1:-0.4});}
  if(s.t<=0)delete PST[k];}
 const ks=Object.keys(PST).join();if(ks!==pstK){pstK=ks;pstEl.innerHTML=Object.keys(PST).map(k=>`<i data-k="${k}"><svg viewBox="0 0 24 24">${PSI[k]}</svg></i>`).join("");}
 if(ks){for(const el of pstEl.children){const s=PST[el.dataset.k];if(s)el.style.setProperty("--p",Math.max(0,s.t/s.max*100)+"%");}}}
// ---- iyileşme: muhafız ve tablet bekçisi canı üçte bire inince bir kez; saz cadısı ve rahip de ----
const HLM={cadi:0.25,priest:0.2};
function healTick(dt){for(const e of ENEMIES){if(e.state==="dead"){e.hl=null;e.hld=0;continue;}if(e.hld&&!e.hl&&e.hp>=e.hpMax)e.hld=0;
  if(e.hl){const q=Math.min(dt,e.hl.t);e.hl.t-=q;e.hp=Math.min(e.hpMax,e.hp+e.hl.r*q);e.showHp=4;e.hl.a+=e.hl.r*q;e.hl.k-=dt;if(e.hl.k<=0){e.hl.k=0.6;addFloat(e.x,ETYPE[e.t].hpY*(e.sc||1),e.z,"+"+fmtN(e.hl.a),"#6dff7a",false);e.hl.a=0;spr(KC.ring2,e.x,0.12,e.z,0.4*(e.sc||1),1.5*(e.sc||1),0.7,{m:"gr",col:"90,255,120"});for(let j=0;j<3;j++)spr(KC.tw,e.x+(Math.random()-0.5)*(e.sc||1),0.4,e.z+(Math.random()-0.5)*(e.sc||1),0.3,0.1,0.8,{col:"120,255,140",vy:1.6});}if(e.hl.t<=0)e.hl=null;continue;}
  if(e.hld||e.state!=="attack"&&e.state!=="chase")continue;const B=e.boss||e.tg,f=B?0.2:HLM[e.t];if(!f||e.hp>e.hpMax*(B?0.35:0.4)||Math.hypot(e.x-P.x,e.z-P.z)>16)continue;
  e.hld=1;const cut=Math.min(0.9,rv("heal")/100);e.hl={t:3,r:e.hpMax*f*(1-cut)/3,a:0,k:0.1};
  if(B)banner(L2("Kendini iyileştiriyor!","It is healing!"),cut>0?L2("Rünlerin iyileşmeyi %"+Math.round(cut*100)+" azalttı","Your runes cut the healing by "+Math.round(cut*100)+"%"):L2("Durma, vurmaya devam et","Keep hitting it"));}}
updCombat=(o=>function(dt){o(dt);stTick(dt);healTick(dt);})(updCombat);
respawnPlayer=(o=>function(){o();for(const k in PST)delete PST[k];})(respawnPlayer);
render=(o=>function(t){o(t);if(!pstK){if(pstEl.style.display!=="none")pstEl.style.display="none";return;}if(invOpen||mapOpen){pstEl.style.display="none";return;}pstEl.style.display="flex";pstEl.style.transform=hpEl.style.transform;})(render);
{const css=document.createElement("style");css.textContent=`#pst{position:fixed;left:0;top:0;display:none;gap:3px;pointer-events:none;margin:-38px 0 0 -2px;z-index:1}#pst i{width:20px;height:20px;border-radius:50%;margin-left:-10px;margin-right:10px;background:conic-gradient(rgba(255,255,255,.75) var(--p,100%),rgba(0,0,0,.35) 0);display:flex;align-items:center;justify-content:center}#pst svg{width:16px;height:16px;border-radius:50%;background:rgba(14,7,22,.9);padding:1px;box-sizing:border-box}body.uopen #pst,body.inv #pst{visibility:hidden}`;document.head.appendChild(css);}
