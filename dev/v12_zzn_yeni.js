// ================= v13: güncelleme tablosu — yeni sürümden sonra oyuna ilk girişte bir kez gösterilir =================
const WN={v:"2.2.0",
 tr:["5 harita baştan yapıldı: yeni zemin, taş yollar, evler, tapınaklar ve kayalıklar",
  "11 yeni yaratık ve inlerinde bekleyen 5 orta boy boss",
  "Hareketli yeni giriş ekranı ve yeni vitrin: Arin her silahı ustası gibi tutuyor",
  "Oyuna müzik ve ses efektleri geldi",
  "Yeni Arena: taş arena, seyirciler, VS ekranı, tanrı kartları ve intikam",
  "Tanrıların Kulesi'nin içi yenilendi, her 12 katta başka bölge",
  "Yeni menüler, yenilgi ekranı ve sandık kartları",
  "Google ile bağla: telefon değişince ilerlemen kaybolmaz"],
 en:["All 5 maps rebuilt: new ground, stone roads, houses, temples and cliffs",
  "11 new creatures and 5 mid-size bosses waiting in their lairs",
  "New animated title screen and new showcase: Arin holds every weapon like a master",
  "Music and sound effects added",
  "New Arena: stone arena, crowd, VS screen, god cards and revenge",
  "Tower of the Gods rebuilt inside, a new region every 12 floors",
  "New menus, defeat screen and chest cards",
  "Link with Google and keep your progress on a new phone"]};
(function(){let seen="";try{seen=localStorage.getItem("arin_wn")||"";}catch(e){}if(seen===WN.v)return;
 const t=setInterval(()=>{try{
  if(document.getElementById("intro")||!MAP||window.__uip||invOpen||(typeof modalOpen!=="undefined"&&modalOpen))return;clearInterval(t);
  // yeni başlayan oyuncuya gösterme (güncelleme değil, ilk kurulum)
  const veteran=(typeof LV!=="undefined"&&LV.l>1)||(typeof TUT!=="undefined"&&TUT.move);
  try{localStorage.setItem("arin_wn",WN.v);}catch(e){}if(!veteran)return;
  const el=document.createElement("div");el.id="wnew";const L=window.LANG==="en"?WN.en:WN.tr;
  el.innerHTML=`<div class="wnb"><div class="wnh"><small>${L2("GÜNCELLEME","UPDATE")}</small><b>${L2("Yenilikler","What's new")}</b></div><ul>${L.map(x=>`<li>${x}</li>`).join("")}</ul><div class="big12 g wnok">${L2("TAMAM","OK")}</div></div>`;
  document.body.appendChild(el);["pointerdown","touchstart"].forEach(k=>el.addEventListener(k,e=>e.stopPropagation(),{passive:true}));
  el.querySelector(".wnok").onclick=()=>{el.remove();try{vib(10);}catch(e){}};
 }catch(e){clearInterval(t);}},700);})();
{const css=document.createElement("style");css.textContent=`
 #wnew{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;background:rgba(6,4,10,.72);padding:18px}
 #wnew .wnb{width:100%;max-width:400px;max-height:86vh;overflow:auto;border-radius:20px;background:linear-gradient(#3a2152,#1d1030);border:2px solid var(--gd);box-shadow:0 14px 40px rgba(0,0,0,.6);padding:16px 16px 14px;color:#fff}
 #wnew .wnh{text-align:center;margin-bottom:8px}#wnew .wnh small{display:block;font:900 11px var(--fN);letter-spacing:3px;color:#ffdf94}#wnew .wnh b{font:900 30px/1.1 var(--fT);color:#fff2c4}
 #wnew ul{margin:6px 0 14px;padding:0;list-style:none}#wnew li{position:relative;padding:8px 8px 8px 26px;margin-bottom:6px;border-radius:12px;background:rgba(0,0,0,.28);font:700 13px/1.35 var(--fN)}
 #wnew li:before{content:"✦";position:absolute;left:9px;top:8px;color:#ffd36a}#wnew li b{color:#ffd36a}
 #wnew .wnok{display:block;text-align:center;padding:12px}`;document.head.appendChild(css);}
