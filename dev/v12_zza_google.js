// ================= Google ile hesap bağlama: kayıt Google hesabına bağlanır, yeni telefonda geri gelir; hesap silme =================
{
 const GCID="257664786607-e46b8ebd7525e491odrn700q5jnomf5n.apps.googleusercontent.com",DVK="ahdev";
 const SL=()=>{const c=window.Capacitor;return c&&c.isNativePlatform&&c.isNativePlatform()&&c.Plugins&&c.Plugins.SocialLogin||null;};
 let dev=null;try{dev=RLS.getItem(DVK);if(!dev){dev=Math.random().toString(36).slice(2)+Date.now().toString(36);RLS.setItem(DVK,dev);}}catch(e){}
 const col=()=>CLD.test?"test_users":"users",esc=s=>String(s||"").replace(/[<>&"]/g,"");
 const gUser=()=>{const u=FB&&FB.auth.currentUser;return u&&(u.providerData||[]).find(p=>p.providerId==="google.com")||null;};
 const css=document.createElement("style");css.textContent=`
#gsec{position:fixed;inset:0;z-index:2147483000;background:rgba(10,6,8,.78);display:flex;align-items:center;justify-content:center;touch-action:none}
#gsec .c{width:min(88vw,360px);padding:16px 14px 14px;border-radius:14px;background:linear-gradient(#5f5255,#42383c 52%,#312a2d);border:2.500px solid var(--gd);box-shadow:inset 0 2px 0 rgba(255,236,205,.28),0 5px 0 #1a1416,0 14px 26px rgba(0,0,0,.5);color:#fff;font:600 13px/1.4 var(--fN);text-align:center}
#gsec h3{margin:0 0 6px;font:900 19px var(--fT);color:#ffe7b4}#gsec p{margin:0 0 12px;color:#eadccb}
#gsec .k{display:flex;align-items:center;gap:10px;margin-bottom:9px;padding:11px 12px;border-radius:10px;background:rgba(16,12,13,.5);border:1.500px solid #7d6b5a;text-align:left}#gsec .k div{flex:1}#gsec .k b{display:block;font:900 15px var(--fN);color:#ffe7b4}#gsec .k small{color:#d9cbbb}
#gsec u{flex:none;text-decoration:none;padding:9px 13px;border-radius:9px;background:linear-gradient(#6fd653,#2f9a2b);color:#fff;font-weight:900;text-shadow:0 1px 2px rgba(0,40,0,.6)}
#gsec .v{display:block;padding:10px;border-radius:9px;background:linear-gradient(#6c5e61,#443a3e);border:1.500px solid var(--gd);font-weight:900;margin-top:4px}#gsec .v.r{background:linear-gradient(#d6563f,#9a2c20);border-color:#ffc9b4}
#modal .gdel{background:none;color:#ffb39e;text-decoration:underline;padding:4px 0;font-size:11.500px}`;document.head.appendChild(css);
 // tek pencere: seçenek döndürür (null = vazgeç)
 function ask(h,btn){return new Promise(res=>{const d=document.createElement("div");d.id="gsec";d.innerHTML=`<div class="c">${h}</div>`;const t0=performance.now();
  for(const ev of["pointerdown","pointerup","touchstart","touchend"])d.addEventListener(ev,e=>e.stopPropagation());
  d.addEventListener("click",e=>{e.stopPropagation();const b=e.target.closest("[data-v]");if(!b||performance.now()-t0<350)return;d.remove();res(b.dataset.v||null);});document.body.appendChild(d);});}
 const sure=(t,x,y)=>ask(`<h3>${t}</h3><p>${x}</p><b class="v r" data-v="1">${y}</b><b class="v" data-v="">${L2("Vazgeç","Cancel")}</b>`);
 const say=(t,x)=>ask(`<h3>${t}</h3><p>${x}</p><b class="v" data-v="">${L2("Tamam","OK")}</b>`);
 const when=ms=>ms?new Date(ms).toLocaleString(window.LANG==="en"?"en-GB":"tr-TR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}):"";
 const num=(m,k,f)=>{try{const v=JSON.parse(m[k]||"null");return v?f(v):0;}catch(e){return 0;}};
 const card=(n,lv,sub,v)=>`<div class="k"><div><b>${n}</b>${L2("Seviye","Level")} ${lv}<br><small>${sub}</small></div><u data-v="${v}">${L2("Bunu seç","Choose")}</u></div>`;
 async function pick(c){for(;;){const m=JSON.parse(c.d),v=await ask(`<h3>${L2("Hangi kayıt kalsın?","Which save do you keep?")}</h3><p>${L2("Google hesabında başka bir kayıt var. Birini seç, oyuna onunla devam et.","Your Google account already has a save. Choose the one to continue with.")}</p>`+
   card(L2("Google'daki kayıt","Google save"),num(m,"arin_lvl",x=>x.l)||c.lv||1,when(c.ct),"c")+card(L2("Bu telefondaki kayıt","This phone's save"),LV.l,L2("Şu an oynadığın","The one you are playing"),"p")+`<b class="v" data-v="">${L2("Vazgeç","Cancel")}</b>`);
  if(!v)return null;if(await sure(L2("Emin misin?","Are you sure?"),v==="c"?L2("Bu telefondaki kayıt silinecek, Google'daki kayıt yüklenecek.","The save on this phone will be deleted and the Google save will be loaded."):L2("Google'daki eski kayıt silinecek, bu telefondaki kayıt onun yerine geçecek.","The old Google save will be deleted and replaced with this phone's save."),v==="c"?L2("Google kaydını yükle","Load Google save"):L2("Bu kaydı tut","Keep this save")))return v;}}
 // buluttaki kaydı bu telefona yazar ve oyunu yeniden açar; yeniden açılana kadar başka hiçbir şey kayda yazamaz
 function restore(c){const m=JSON.parse(c.d),K=[];if(!m||typeof m!=="object"||!Object.keys(m).length)throw new Error("empty save");CLD.hold=true;
  for(let i=0;i<RLS.length;i++){const k=RLS.key(i);if(k&&k.indexOf(LSP)===0&&/^(arin_|stc3d_)/.test(k.slice(LSP.length)))K.push(k);}
  K.forEach(k=>RLS.removeItem(k));for(const k in m)if(/^(arin_|stc3d_)/.test(k)&&typeof m[k]==="string")RLS.setItem(LSP+k,m[k]);
  RLS.setItem(DVK+"_t",String(Date.now()));Storage.prototype.setItem=function(){};Storage.prototype.removeItem=function(){};location.reload();}
 const read=async(S,db,uid)=>{const q=await S.getDoc(S.doc(db,col(),uid)),v=q.exists()?q.data():null;return v&&typeof v.d==="string"&&v.d.length>2?v:null;};
 // bağlı hesap iki telefonda: başka telefon daha yeni kaydettiyse üstüne yazmadan sorar
 let busy=false;
 cldSave=(o=>async function(force){if(CLD.hold||busy)return false;const f=FB;
  if(f&&gUser()){try{busy=true;const c=await read(f.S,f.db,f.uid),mine=Math.max(CLD.t,+(RLS.getItem(DVK+"_t")||0));
    if(c&&c.dv&&c.dv!==dev&&(c.ct||0)>mine){CLD.hold=true;let v=null;while(!v)v=await pick(c);if(v==="c"){restore(c);return true;}CLD.hold=false;CLD.t=Date.now();}}
   catch(e){CLD.hold=false;CLD.st="err";CLD.err=String(e&&e.message||e);return false;}finally{busy=false;}}
  const ok=await o(force);if(ok)try{RLS.setItem(DVK+"_t",String(Date.now()));}catch(e){}return ok;})(cldSave);window.cldSave=cldSave;window.__cldDev=()=>dev;
 async function link(){const P=SL();if(!P){await say(L2("Telefon uygulamasında","In the phone app"),L2("Google ile bağlama yalnız Google Play'den indirilen oyunda çalışır.","Linking with Google works only in the app from Google Play."));return;}
  if(navigator.onLine===false){await say(L2("İnternet yok","No internet"),L2("Bağlanmak için internet gerekiyor.","You need internet to link."));return;}
  let tok;try{await P.initialize({google:{webClientId:GCID,mode:"online",skipAuthOnlyAuthorizationAfterSignIn:true}});const r=await P.login({provider:"google",options:{}});tok=r&&r.result&&r.result.idToken;if(!tok)throw new Error("no token");}
  catch(e){const m=String(e&&e.message||e);if(/cancel|dismiss|\b12501\b/i.test(m))return;console.warn("google",m);await say(L2("Bağlanamadı","Could not link"),L2("Google girişi tamamlanmadı, biraz sonra tekrar dene.","Google sign-in did not finish, try again in a moment.")+`<br><small style="opacity:.6">${esc(m).slice(0,140)}</small>`);return;}
  CLD.hold=true;let g=null;try{const f=await fbInit(),{A,U,S}=f,cr=()=>U.GoogleAuthProvider.credential(tok);
   try{await U.linkWithCredential(f.auth.currentUser,cr());CLD.hold=false;await cldSave(true);await say(L2("Bağlandı!","Linked!"),L2("Kaydın artık Google hesabında. Yeni telefonda aynı hesapla girince geri gelir.","Your save is now on your Google account. Sign in with it on a new phone to get it back."));return;}
   catch(e){if(!/credential-already-in-use|email-already-in-use/.test(String(e&&e.code)))throw e;}
   // bu Google hesabının kaydı var: ayrı bir bağlantıyla bakılır, seçim yapılana kadar bu telefondaki kimlik değişmez
   g=A.initializeApp(FBC,"g"+Date.now());const ga=U.initializeAuth(g,{persistence:U.inMemoryPersistence}),gu=(await U.signInWithCredential(ga,cr())).user,c=await read(S,S.getFirestore(g),gu.uid),v=c?await pick(c):"p";if(!v)return;
   await U.signInWithCredential(f.auth,cr());f.uid=f.auth.currentUser.uid;CLD.uid=f.uid;
   if(v==="c"){restore(c);return;}CLD.t=Date.now();CLD.h="";CLD.hold=false;const ok=await cldSave(true);await say(ok?L2("Bağlandı!","Linked!"):L2("Kaydedilemedi","Not saved"),ok?L2("Bu telefondaki kayıt Google hesabına yazıldı.","This phone's save is now on your Google account."):L2("İnternet gelince kendiliğinden tekrar denenecek.","It will retry when you are online."));}
  catch(e){console.warn("google",e);await say(L2("Bağlanamadı","Could not link"),L2("Bir sorun oldu, kaydın olduğu gibi duruyor. Biraz sonra tekrar dene.","Something went wrong, your save is unchanged. Try again in a moment.")+`<br><small style="opacity:.6">${esc(e&&(e.code||e.message)).slice(0,140)}</small>`);}
  finally{if(!RELOAD())CLD.hold=false;if(g)try{A_DEL(g);}catch(e){}}}
 const RELOAD=()=>Storage.prototype.setItem.toString().length<20,A_DEL=g=>{const f=FB;if(f&&f.A.deleteApp)f.A.deleteApp(g);};
 async function wipe(){if(!await sure(L2("Hesap silinsin mi?","Delete account?"),L2("Buluttaki kaydın, Arena sıran ve bu telefondaki ilerlemen kalıcı olarak silinir. Geri alınamaz.","Your cloud save, Arena rank and the progress on this phone are deleted for good. This cannot be undone."),L2("Evet, devam et","Yes, continue")))return;
  if(!await sure(L2("Son kez soruyorum","Last check"),L2("Her şey silinecek ve oyun baştan başlayacak.","Everything will be deleted and the game starts over."),L2("Hepsini sil","Delete everything")))return;
  CLD.hold=true;try{const f=await fbInit(),{U,S}=f,u=f.auth.currentUser;await S.deleteDoc(S.doc(f.db,col(),f.uid));
    try{const L=await S.getDocs(S.collection(f.db,ACOL,f.uid,"log"));for(const d of L.docs)await S.deleteDoc(d.ref);await S.deleteDoc(S.doc(f.db,ACOL,f.uid));}catch(e){console.warn("arena sil",e);}
    try{await U.deleteUser(u);}catch(e){if(/requires-recent-login/.test(String(e&&e.code)))await U.signOut(f.auth);else throw e;}
    const P=SL();if(P)try{await P.logout({provider:"google"});}catch(e){}
    const K=[];for(let i=0;i<RLS.length;i++){const k=RLS.key(i);if(k&&k.indexOf(LSP)===0&&/^(arin_|stc3d_)/.test(k.slice(LSP.length)))K.push(k);}K.forEach(k=>RLS.removeItem(k));RLS.removeItem(DVK+"_t");Storage.prototype.setItem=function(){};location.reload();}
  catch(e){CLD.hold=false;await say(L2("Silinemedi","Could not delete"),L2("İnternetini kontrol edip tekrar dene.","Check your internet and try again.")+`<br><small style="opacity:.6">${esc(e&&(e.code||e.message)).slice(0,140)}</small>`);}}
 renderModal=(o=>function(kind){o(kind);
  if(kind!=="set"){modal.querySelectorAll(".note").forEach(n=>{if(/Google/.test(n.textContent))n.textContent=L2("İlerlemen otomatik olarak buluta kaydedilir. Telefon değiştirince taşımak için Ayarlar'dan Google hesabını bağla.","Your progress is saved to the cloud automatically. Link your Google account in Settings to move it to a new phone.");});return;}
  const row=[...modal.querySelectorAll(".row")].find(r=>/Google Play Games/.test(r.textContent));if(!row)return;const u=gUser(),nt=row.nextElementSibling;
  row.innerHTML=u?`<span>Google<br><small style="opacity:.75">${esc(u.email)}</small></span><b style="color:#8df07a">✓ ${L2("Bağlı","Linked")}</b>`:`<span>Google</span><b class="lnk gl">${L2("Google ile bağla","Link with Google")}</b>`;
  if(nt&&nt.classList.contains("note"))nt.innerHTML=(u?L2("Kaydın Google hesabında. Yeni telefonda aynı hesapla gir.","Your save is on your Google account. Sign in with it on a new phone."):L2("Bağlarsan telefon değiştirince ilerlemen kaybolmaz.","Link it so you keep your progress on a new phone."))+`<br><b class="lnk gdel">${L2("Hesabımı ve verilerimi sil","Delete my account and data")}</b>`;
  {const sc=row.previousElementSibling,bd=row.parentElement;if(sc&&sc.classList.contains("sec")&&bd.firstElementChild!==sc){const f=bd.firstElementChild;for(const e of[sc,row,nt])if(e)bd.insertBefore(e,f);}}// hesap bölümü en üstte dursun
  const b=row.querySelector(".gl");if(b)b.onclick=async()=>{if(b.dataset.w)return;b.dataset.w=1;b.textContent="…";try{await link();}finally{if(modalOpen)renderModal("set");}};
  const d=nt&&nt.querySelector(".gdel");if(d)d.onclick=wipe;})(renderModal);
 window.__gl={link,wipe,gUser};
}
