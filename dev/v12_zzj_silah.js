// ================= v13: silah efektleri — şimdilik sadece asa (diğer silahlar yeni animasyonlarla yeniden yapılacak) =================
// Efekt dokusu (CC0): Brackeys VFX Bundle (CodeManu çizimleri). Hiçbir silahta ekran sarsıntısı yok.
if(FLIP){FLIP.reg("mag",{src:"tex/fx_mag.webp",c:8,r:16,n:128,op:0});}
const XR={mag:{chg:[0,25]}};
const xOn=k=>FLIP&&!FLIP.er&&FLIP.has(k);
const xAdd=(k,o)=>{if(xOn(k))FLIP.add(Object.assign({s:k},o));};
// genel: ekran sarsıntısı kapalı
updFX=(o=>function(dt){o(dt);SHAKE=0;})(updFX);
// ASA: ateş topu atılırken asanın ucunda büyü parıltısı
staffStrike=(o=>function(){o();const f=AFB.list[AFB.list.length-1];if(!f||f.met)return;const c=AFBC[Math.max(0,Math.min(6,f.tier|0))].split(",").map(v=>+v/255);
 xAdd("mag",{x:f.x,y:f.y,z:f.z,size:0.55,life:0.22,f0:XR.mag.chg[0]+10,f1:XR.mag.chg[1],add:0.85,tint:c,ta:0.7,pl:0.8});})(staffStrike);
