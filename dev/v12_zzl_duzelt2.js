// ================= v13: küçük düzeltmeler (tarama) =================
// "Yola çık" / saldırı ipucu baloncuğu menü, envanter ya da alt pencere açıkken üstte kalıyordu: o sırada gizlenir
setInterval(()=>{try{if(typeof tutEl==="undefined"||!tutEl)return;const hint=TUTON==="move"||TUTON==="atk";
 const busy=(UIP&&UIP.k)||invOpen||(typeof ySheet!=="undefined"&&ySheet&&ySheet.classList.contains("show"))||(typeof modalOpen!=="undefined"&&modalOpen)||(window.VTR&&VTR.on);
 const v=hint&&busy?"hidden":"";if(tutEl.style.visibility!==v)tutEl.style.visibility=v;}catch(e){}},200);
