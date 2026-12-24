// ================= küçük düzeltmeler: Arena isim sayfası, ekran ortasındaki yazılar, metinlerdeki büyük harfler =================
if(YZG){
 // Arena'ya ilk giriş: lig arması ve oyuncunun kendi Arin'i
 window.ANMH=()=>{const im=window.__a3img&&HASW()?__a3img({eq:EQ,t:WEAP.tier,s:!!WEAP.__s,z:[ZEQ.h,ZEQ.c,ZEQ.b]}):"",R=[[L2("Her gün","Every day"),L2("8 dövüş hakkı","8 fights")],[L2("10 lig","10 leagues"),L2("Tahtadan Göksel'e","Wood to Celestial")],[L2("Ödül","Rewards"),L2("Her 72 saatte bir","Every 72 hours")]];
  return`<div class="anh"><div class="anr"></div>${im}<div class="anb">${aBadge(0,92)}</div></div><div class="ani">${R.map(r=>`<span><b>${r[0]}</b>${r[1]}</span>`).join("")}</div>`;};
 const css=document.createElement("style");css.textContent=`
#toast{left:68px!important;right:68px!important;top:calc(env(safe-area-inset-top,0px) + 204px)!important}
#toast b{font-size:clamp(18px,6vw,27px)!important;line-height:1.12;text-wrap:balance}#toast span{display:block;margin-top:4px;font-size:13px!important;text-wrap:balance}
.anm{position:relative;border-radius:14px!important;background:linear-gradient(#6c5e61,#4a3f43 52%,#372e32)!important;border:2.500px solid var(--gd);box-shadow:inset 0 2px 0 rgba(255,236,205,.28),inset 0 -3px 0 rgba(0,0,0,.32),0 5px 0 #1a1416,0 14px 26px rgba(0,0,0,.45)}
.anm>b{text-align:center;font-size:18px!important}.anm input{background:#1f191c!important;border-color:var(--gd)!important;border-radius:9px!important}.anm .save{border-radius:9px!important}
.anh{position:relative;height:clamp(180px,34vh,290px);margin-bottom:10px;border-radius:10px;overflow:hidden;background:linear-gradient(rgba(24,12,18,.12),rgba(24,12,18,.62)),url(tex/arena_ust.jpg) 50% 22%/cover;box-shadow:inset 0 0 0 2px #1a1416,inset 0 -30px 40px rgba(0,0,0,.45)}
.anr{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 62%,rgba(255,200,110,.38),transparent 58%)}.anh img{position:absolute;left:50%;bottom:-3%;height:97%;transform:translateX(-50%);filter:drop-shadow(0 6px 8px rgba(0,0,0,.6));transition:opacity .3s}.anb{position:absolute;left:8px;top:6px;filter:drop-shadow(0 3px 4px rgba(0,0,0,.6))}
.ani{display:flex;gap:6px;margin-bottom:14px}.ani span{flex:1;padding:8px 4px;border-radius:9px;background:rgba(16,12,13,.5);text-align:center;font:700 10.500px/1.3 var(--fN);color:#eadccb}.ani b{display:block;font:900 12px var(--fN);color:#ffe7b4}
`;document.head.appendChild(css);
}
