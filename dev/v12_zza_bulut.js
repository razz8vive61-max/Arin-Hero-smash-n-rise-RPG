// ================= v13: Bulut kayıt (Firebase: otomatik giriş + Firestore) =================
// Oyuncu bir şey yapmadan anonim kimlik alır; kayıt birkaç dakikada bir ve oyun arka plana geçince buluta yazılır.
// Firebase dosyaları oyunla birlikte gelir (lib/fb/), internet yoksa oyun aynen çalışır, bulut sessizce bekler.
const FBC={apiKey:"AIzaSyBHrAiI24IzLgN5MCqkiT41mD-nUi-ezpQ",authDomain:"arin-hero.firebaseapp.com",projectId:"arin-hero",storageBucket:"arin-hero.firebasestorage.app",messagingSenderId:"257664786607",appId:"1:257664786607:web:a4a71140a0b63508d6745a"};
const RLS=window["local"+"Storage"],LSP=(()=>{try{return typeof window["__"+"LS"]!=="undefined"?"dnm_":"";}catch(e){return"";}})();
const CLD={st:"wait",uid:null,t:0,h:"",err:"",test:!!LSP};window.CLD=CLD;
let FB=null,FBP=null;
function fbInit(){if(FBP)return FBP;FBP=(async()=>{const b=new URL("lib/fb/",location.href).href;const[A,U,S]=await Promise.all([import(b+"app.js"),import(b+"auth.js"),import(b+"store.js")]);
 const app=A.initializeApp(FBC);let auth;try{auth=U.initializeAuth(app,{persistence:[U.indexedDBLocalPersistence,U.browserLocalPersistence]});}catch(e){auth=U.getAuth(app);}
 await auth.authStateReady();if(!auth.currentUser)await U.signInAnonymously(auth);const db=S.getFirestore(app);FB={A,U,S,app,auth,db,uid:auth.currentUser.uid};CLD.uid=FB.uid;return FB;})();
 FBP.catch(e=>{FBP=null;CLD.st="err";CLD.err=String(e&&e.message||e);});return FBP;}
window.fbInit=fbInit;
// kayıt anahtarları: oyunun tüm "arin_" ve "stc3d_" kayıtları (deneme sürümünde "dnm_" önekli olanlar)
function cldPack(){const m={};for(let i=0;i<RLS.length;i++){const k=RLS.key(i);if(!k||k.indexOf(LSP)!==0)continue;const q=k.slice(LSP.length);if(!/^(arin_|stc3d_)/.test(q)||q==="arin_cld")continue;m[q]=RLS.getItem(k);}return m;}
const cldHash=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return h+":"+s.length;};
async function cldSave(force){try{const f=await fbInit();const m=cldPack(),d=JSON.stringify(m),h=cldHash(d);if(!force&&h===CLD.h)return true;
 const S=f.S;await S.setDoc(S.doc(f.db,(CLD.test?"test_users":"users"),f.uid),{d,ct:Date.now(),t:S.serverTimestamp(),lv:LV.l,v:1,dv:window.__cldDev&&__cldDev()||""});CLD.h=h;CLD.t=Date.now();CLD.st="ok";CLD.err="";return true;}
 catch(e){CLD.st="err";CLD.err=String(e&&e.message||e);return false;}}
window.cldSave=cldSave;
// ilk açılışta biraz bekle (oyun yüklensin), sonra 3 dakikada bir ve arka plana geçince
setTimeout(()=>{if(navigator.onLine!==false)cldSave(true);},8000);
setInterval(()=>{if(!document.hidden&&navigator.onLine!==false)cldSave(false);},180000);
document.addEventListener("visibilitychange",()=>{if(document.hidden)cldSave(false);});
// Profil penceresi: bulut kayıt durumu ve oyuncu kimliği
renderModal=(o=>function(kind){o(kind);if(kind==="set")return;const bd=modal.querySelector(".bd");if(!bd)return;
 const tm=CLD.t?new Date(CLD.t).toLocaleTimeString(window.LANG==="en"?"en-GB":"tr-TR",{hour:"2-digit",minute:"2-digit"}):"";
 const st=CLD.st==="ok"?`<b style="color:#8df07a">✓ ${L2("Kaydedildi","Saved")} ${tm}</b>`:CLD.st==="err"?`<b style="color:#ffb070">${L2("Bağlantı yok, sonra denenecek","Offline, will retry")}</b>`:`<b style="opacity:.8">${L2("Bağlanıyor…","Connecting…")}</b>`;
 const d=document.createElement("div");d.innerHTML=`<div class="sec">${L2("Bulut kayıt","Cloud save")}</div><div class="stats"><div><span>${L2("Durum","Status")}</span>${st}</div><div><span>${L2("Oyuncu kimliği","Player ID")}</span><b style="font-size:11px;letter-spacing:.5px">${CLD.uid?CLD.uid.slice(0,10).toUpperCase():"…"}</b></div></div>
  <div class="nkrow" style="margin-top:8px"><b class="save cldnow" style="flex:1;text-align:center">${L2("Şimdi kaydet","Save now")}</b></div><p class="note">${L2("İlerlemen otomatik olarak buluta kaydedilir. Telefon değiştirince taşımak için Google ile bağlama yakında geliyor.","Your progress is saved to the cloud automatically. Linking with Google, to move it to a new phone, is coming soon.")}</p>`;
 bd.appendChild(d);const b=d.querySelector(".cldnow");b.onclick=async()=>{b.textContent=L2("Kaydediliyor…","Saving…");const ok=await cldSave(true);if(modalOpen)renderModal(kind);};})(renderModal);
