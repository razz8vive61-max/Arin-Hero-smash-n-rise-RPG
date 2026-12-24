
// ---- sadece deneme: 5 harita da tüm bölümleriyle açık (görev ilerlemesine dokunmaz) ----
{
 let all=true,god=false;try{all=localStorage.getItem("arin_acik")!=="0";}catch(e){}
 if(all){secOpenN=()=>3;secNR=()=>3;gateBlocks=()=>false;ptOpen=()=>true;
  gateState=(o=>r=>r+1<ACTIVE_REGIONS?"open":o(r))(gateState);}
 // bütün etkinlikler görev ve seviye beklemeden açık (Kule, Arena, biletler, teklifler, rünler)
 let eva=true;try{eva=localStorage.getItem("arin_evall")!=="0";}catch(e){}window.__evA=eva;
 if(eva){const it=setInterval(()=>{if(!MAP)return;clearInterval(it);if(!HASW()){CHEST.own.staff=true;saveChest();equip("staff");}
  if(!RUN.on){RUN.on=true;for(const id of["atk0","hp0","critd0","as0","ms0","crit0"])runAdd(id);runSync();}evDot();},500);}
 // Kan Ayı denemede kendiliğinden başlamaz (menüden açılır; "şimdi başlat" düğmesi yine çalışır)
 let kan=false;try{kan=localStorage.getItem("arin_kanoto")==="1";}catch(e){}
 window.__kanOff=()=>!kan;
 updCombat=(o=>function(dt){if(god&&PL.dead<=0)PL.inv=Math.max(PL.inv,1);o(dt);})(updCombat);
 damageEnemy=(o=>function(e,n,...a){return o(e,god&&!e.rv&&!e.zg?Math.max(n,Math.ceil(e.hpMax*0.06)):n,...a);})(damageEnemy);
 // çağrılan muhafız öldürülünce harita bitmiş sayılmaz
 onKill=(o=>function(e){const r=e.r,g=PROG.guard[r],p=PROG.open[r];o(e);if(e.tst){PROG.guard[r]=g;PROG.open[r]=p;saveProg();}})(onKill);
 const pan=document.getElementById("tppan");
 new MutationObserver(()=>{const b=pan.querySelector(".tpi");if(!b||b.querySelector(".r13"))return;const x=b.querySelector(".x");
  let at=null;const mk=(t,f)=>{const u=document.createElement("u");u.className="r13";u.textContent=t;u.style.background="linear-gradient(#e0604a,#9a2f20)";u.style.color="#fff";u.onclick=f;const l=at||[...b.querySelectorAll("u[data-r]")].pop();l.after(u);at=u;};
  mk(god?L2("Ölümsüz + güçlü mod: AÇIK","Immortal + strong mode: ON"):L2("Ölümsüz + güçlü mod: KAPALI","Immortal + strong mode: OFF"),()=>{god=!god;pan.classList.remove("show");banner(god?L2("Ölümsüz + güçlü mod açık","Immortal mode on"):L2("Ölümsüz mod kapandı","Immortal mode off"),"");});
  mk(L2("Bu haritanın muhafızını çağır","Summon this map's guardian"),()=>{const r=CURR<0?0:CURR;pan.classList.remove("show");
   let e=ENEMIES.find(q=>q.boss&&q.r===r);if(e&&e.state==="dead"){ENEMIES.splice(ENEMIES.indexOf(e),1);e=null;}
   if(!e){spawnGuardian(r);e=ENEMIES.find(q=>q.boss&&q.r===r)||bornPend(r);if(e)e.tst=true;}if(!e)return;
   for(let d=6;d<14;d++)for(let k=0;k<16;k++){const a=Math.PI/2+k/16*6.283,X=e.x+Math.cos(a)*d,Z=e.z+Math.sin(a)*d;if(free(X,Z)&&regionOf(X,Z)===r){P.x=X;P.z=Z;P.spd=0;cam.x=X;cam.z=Z;return;}}});
  mk(kan?L2("Kan Ayı: saatinde başlıyor (kapat)","Blood Moon: on schedule (turn off)"):L2("Kan Ayı: KAPALI (aç)","Blood Moon: OFF (turn on)"),()=>{kan=!kan;KAN.force=0;try{localStorage.setItem("arin_kanoto",kan?"1":"0");}catch(e){}pan.classList.remove("show");banner(kan?L2("Kan Ayı saatinde başlayacak","Blood Moon on schedule"):L2("Kan Ayı kapandı","Blood Moon off"),"");});
  mk(eva?L2("Etkinlikler: hepsi açık (görevlerle açılsın)","Events: all open (lock behind quests)"):L2("Etkinlikler: görevle açılıyor (hepsini aç)","Events: quest locked (open all)"),()=>{try{localStorage.setItem("arin_evall",eva?"0":"1");}catch(e){}location.reload();});
  mk(YZG?L2("Haritalar: eski görünüme dön","Maps: old look"):L2("Haritalar: yeni görünüme geç","Maps: new look"),()=>{try{localStorage.setItem("arin_yz",YZG?"0":"1");}catch(e){}location.reload();});
  mk(all?L2("Harita kilitlerini geri getir","Bring map locks back"):L2("5 haritayı da tamamen aç","Open all 5 maps"),()=>{try{localStorage.setItem("arin_acik",all?"0":"1");}catch(e){}location.reload();});
 }).observe(pan,{childList:true});
 const css=document.createElement("style");css.textContent="#tppan .tpi{max-height:86vh;overflow-y:auto}#tppan .tpi u{flex:none}";document.head.appendChild(css);
 window.__acik=()=>({all,god});
}
