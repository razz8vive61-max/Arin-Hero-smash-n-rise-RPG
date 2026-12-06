
// ================= v11 (deneme): S sınıfı silahlar =================
{
 const ST5=["sword","staff","bow","hammer","dagger"];
 for(const k of ST5){const w=WSTATE[k];if(w&&w.s===undefined){w.s=false;w.sl=0;w.sOn=false;}}
 const hiT=()=>{let h=0;for(let t=1;t<7;t++)if(PROG.tab[t])h=t;return h;};
 const S_COL="#ff5a2a";
 const sObj=k=>({tier:6,lvl:Math.max(1,WSTATE[k].sl),__s:true,k});
 function fixW(){const w=WSTATE[EQ];WEAP=(w&&w.s&&w.sOn)?sObj(EQ):WSTATE[EQ];}
 const oEq=equip;
 equip=function(t){if(WSTATE[t])WSTATE[t].sOn=false;oEq(t);};
 function equipS(k){if(!WSTATE[k].s)return;CHEST.own[k]=true;WSTATE[k].sOn=true;oEq(k);fixW();saveWeap();saveChest();updWeapUI();}
 fixW();
 weapName=function(t=EQ){if(t===EQ&&WEAP&&WEAP.__s)return"S "+WNAME[t];return TIER_NAMES[WSTATE[t].tier]+" "+WNAME[t];};
 // S hasarı: açılan en yüksek kademenin aynı seviyedeki hasarının 2 katı
 const oWD=weapDamage;
 function sDmg(k,t){const w=WSTATE[k],sv=[w.tier,w.lvl];w.tier=hiT();w.lvl=Math.max(1,w.sl);try{return 2*oWD(t);}finally{w.tier=sv[0];w.lvl=sv[1];}}
 weapDamage=function(t){const k=t===undefined?EQ:t;if(k===EQ&&WEAP&&WEAP.__s)return sDmg(k,t);return oWD(t);};
 const sDamageOf=k=>{const e=EQ,w=WEAP;EQ=k;WEAP=sObj(k);try{return sDmg(k,k);}finally{EQ=e;WEAP=w;}};
 // sandıktan S silahı: ilk kopya silahı verir, kalanlar seviye olur
 function sGive(k,n){const w=WSTATE[k];let first=false;if(!w.s){w.s=true;w.sl=1;n--;first=true;}w.sl=Math.min(WMAX,w.sl+n);
  if(EQ===k&&WEAP&&WEAP.__s)WEAP.lvl=w.sl;saveWeap();updWeapUI();return first;}
 // S özel yeteneği: her 4. saldırıda elementli patlama
 const SSK={sword:{n:__T("Cehennem Kesiği"),d:__T("Her 4. saldırıda alev patlaması"),c:"255,110,40"},staff:{n:__T("Fırtına Küresi"),d:__T("Her 4. saldırıda şimşek çakar"),c:"150,210,255"},
  bow:{n:__T("Zümrüt Kasırgası"),d:__T("Her 4. atışta yeşil ok kasırgası"),c:"90,255,150"},hammer:{n:__T("Lav Yarığı"),d:__T("Her 4. vuruşta yerden lav fışkırır"),c:"255,140,30"},
  dagger:{n:__T("Gölge Dansı"),d:__T("Her 4. saldırıda mor gölge çoklu vuruş"),c:"190,90,255"}};
 let SN=0;
 const oWS=weapStrike;weapStrike=function(i){const r=oWS(i);if(!(WEAP&&WEAP.__s))return r;if(i>0)return r;SN++;if(SN%4)return r;
  const tg=PL.target,[dx,dz]=tdir(),cx=tg?tg.x:P.x+dx*1.8,cz=tg?tg.z:P.z+dz*1.8,S=SSK[EQ];const[d,c]=roll(1.8);let n=0;
  inCircle(cx,cz,2.3,e=>{damageEnemy(e,d,c,{nokb:EQ==="dagger"});n++;if(EQ==="sword"||EQ==="hammer")dot(e,3,Math.round(d*0.12),"burn");});
  if(EQ==="dagger")for(let k=1;k<=3;k++)setTimeout(()=>{inCircle(cx,cz,2.0,e=>damageEnemy(e,Math.round(d*0.4),false,{nokb:true}));fxSparks(cx,1,cz,10,S.c,4);},k*110);
  FX.push({k:"ring",x:cx,y:0.1,z:cz,t:0,life:0.6,r0:0.3,r1:2.6,col:S.c});FX.push({k:"flash",x:cx,y:1,z:cz,t:0,life:0.25,crit:true});
  if(EQ==="staff"||EQ==="hammer")FX.push({k:"pillar",x:cx,y:0,z:cz,t:0,life:0.7,r:1.0});
  fxSparks(cx,1,cz,26,S.c,6);SHAKE=Math.max(SHAKE,0.2);return r;};
 // envanter: S silahları ayrı hücrelerde
 const oRI=renderInv;renderInv=function(){oRI();if(invTab!=="w")return;const g=invUI.querySelector(".grid");if(!g)return;
  if(WEAP&&WEAP.__s){const c=g.querySelector(`.cell.it[data-k="${EQ}"] em`);if(c)c.remove();}
  const empties=[...g.querySelectorAll(".cell:not(.it)")];let j=0;
  for(const k of ST5){const w=WSTATE[k];if(!w.s)continue;const el=empties[j++];if(!el)break;const on=EQ===k&&WEAP.__s;
   el.className="cell it sit";el.style.borderColor=S_COL;el.style.boxShadow=`inset 0 0 14px ${S_COL}77`;
   el.innerHTML=`<img class="wim" src="${(window.SIMG||{})[k]||""}" alt=""><b style="background:${S_COL}">S</b>${on?"<em>✓</em>":""}<i class="lb"><i style="width:${w.sl/WMAX*100}%;background:${S_COL}"></i></i>`;
   el.onclick=()=>sDetail(k);}};
 const sdet=document.createElement("div");sdet.id="sdet";document.body.appendChild(sdet);
 sdet.addEventListener("pointerdown",e=>{e.stopPropagation();if(e.target===sdet)sdet.classList.remove("show");});
 function sDetail(k){const w=WSTATE[k],on=EQ===k&&WEAP.__s,S=SSK[k];
  sdet.innerHTML= __TT`<div class="sp"><i class="sx">✕</i><div class="spic"><img src="${(window.SIMG||{})[k]||""}" alt=""></div><b class="sn">S ${WNAME[k]}</b><small>S sınıfı · Sv ${w.sl} / ${WMAX}</small>
   <div class="srw"><span>Hasar</span><b>${fmtN(sDamageOf(k))}</b></div><div class="srw"><span>Kademe gücü</span><b>${TIER_NAMES[hiT()]} ×2</b></div>
   <div class="ssk">✦ ${S.n}<small>${S.d}</small></div><p class="snote">S silahı, açtığın en yüksek kademenin iki katı güçtedir; sen ilerledikçe o da güçlenir.</p>
   ${on?'<div class="sgo dis">Kuşanıldı</div>':'<div class="sgo">Kuşan</div>'}</div>`;
  sdet.classList.add("show");sdet.querySelector(".sx").onclick=()=>sdet.classList.remove("show");
  const go=sdet.querySelector(".sgo:not(.dis)");if(go)go.onclick=()=>{equipS(k);sdet.classList.remove("show");if(invOpen)renderInv();};}
 const css=document.createElement("style");css.textContent=`
 #invui .cell.sit b{color:#fff}
 #sdet{position:fixed;inset:0;z-index:32;display:none;align-items:center;justify-content:center;background:rgba(10,6,2,.6)}
 #sdet.show{display:flex}
 #sdet .sp{position:relative;width:min(320px,86vw);background:linear-gradient(#3a1a10,#200c06);border:2px solid ${S_COL};box-shadow:0 0 30px ${S_COL}66;border-radius:18px;padding:16px;color:#fff;display:flex;flex-direction:column;align-items:center;gap:6px}
 #sdet .sx{position:absolute;right:12px;top:8px;font-style:normal;font-size:18px;cursor:pointer}
 #sdet .spic{height:150px;display:flex;align-items:center}#sdet .spic img{max-height:150px}
 #sdet .sn{font-size:20px;color:${S_COL}}#sdet small{opacity:.8;font-size:12px}
 #sdet .srw{width:100%;display:flex;justify-content:space-between;background:rgba(255,255,255,.06);border-radius:9px;padding:6px 10px;font-size:13px}
 #sdet .ssk{width:100%;background:rgba(255,90,42,.12);border:1px solid rgba(255,90,42,.4);border-radius:10px;padding:7px 10px;font-weight:800;font-size:13px;display:flex;flex-direction:column;gap:2px}
 #sdet .ssk small{font-weight:500}
 #sdet .snote{font-size:11.5px;opacity:.7;text-align:center;margin:2px 0}
 #sdet .sgo{width:100%;text-align:center;padding:10px;border-radius:11px;font-weight:900;background:linear-gradient(#ff7a3a,#c0391b);box-shadow:0 2px 0 #6a1a08;cursor:pointer}
 #sdet .sgo.dis{opacity:.5;cursor:default}`;document.head.appendChild(css);
 window.SAPI={ST5,hiT,sGive,equipS,sDamageOf,S_COL,SSK};
}
