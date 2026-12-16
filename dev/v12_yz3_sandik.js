// ================= v12: sandıklar — her sandığın kendi işi var =================
// 0 Ahşap: günlük bedava  1 Bakır: tablet parçası (altın)  2 Bronz: silah (altın/anahtar)  3 Demir: rün (elmas)  4 Obsidyen: zırh (elmas)  5 Altın-Lapis: takı (elmas)  6 Göksel: karışık (koruyucudan)  7 S
const hiR=()=>{let h=0;for(let r=1;r<ACTIVE_REGIONS;r++)if(PROG.open[r-1])h=r;return h;};
window.SH12=(()=>{const A=SHAPI,ARM=50,ARM10=450;let MSG="";
 let GK={n:0,p:0};try{const v=JSON.parse(localStorage.getItem("arin_gk")||"null");if(v)Object.assign(GK,v);}catch(e){}const saveGK=()=>{try{localStorage.setItem("arin_gk",JSON.stringify(GK));}catch(e){}};
 let FR="";try{FR=localStorage.getItem("arin_free")||"";}catch(e){}
 const NM=()=>[L2("Ahşap","Wood"),L2("Bakır","Copper"),L2("Bronz","Bronze"),L2("Demir","Iron"),L2("Obsidyen","Obsidian"),L2("Altın-Lapis","Gold-Lapis"),L2("Göksel","Celestial")];
 const IN=()=>[L2("Günlük sürpriz","Daily surprise"),L2("Tablet parçası","Tablet fragments"),L2("Silah","Weapon"),L2("Rün","Rune"),L2("Zırh","Armor"),L2("Takı","Jewelry"),L2("Zırh · parça · sürpriz","Armor · fragments · surprise")];
 const avg=H=>(GOLD_MOB[Math.min(4,H)][0]+GOLD_MOB[Math.min(4,H)][1])/2,rd=v=>{const k=Math.pow(10,Math.max(0,Math.floor(Math.log10(v))-1));return Math.round(v/k)*k;};
 const pr=t=>t===1?A.CPRICE[hiR()]*10:A.CPRICE[A.hiTier()];
 const big=(c)=>`<span class="rw"><i class="${c}"></i></span>`;
 // ---- ödüller ----
 const rGold=m=>{const n=rd(avg(hiR())*m);GOLD.g+=n;saveGold();updGold(true);return{c:"#ffd35a",head:L2("Altın","Gold"),img:big("cn"),name:"+"+fmtN(n),sub:L2("altın","gold")};};
 const rGem=n=>{GEM.d+=n;saveGem();updGem(true);return{c:"#7fe0ff",head:L2("Elmas","Gems"),img:big("gm"),name:"+"+n,sub:L2("elmas","gems"),hot:n>=20};};
 const rKey=n=>{KEYS.k+=n;A.saveKeys();return{c:"#ffd35a",head:L2("Anahtar","Keys"),img:`<span class="rw">${A.KEY_SVG()}</span>`,name:"+"+n,sub:L2("anahtar","keys")};};
 const rTP=n=>{TPC.n+=n;saveTP();updTP(true);return{c:"#ffb46a",head:L2("Tablet parçası","Tablet fragments"),img:big("tp"),name:"+"+fmtN(n),sub:L2("parça","fragments")};};
 const rArm=()=>{const H=hiR(),t=H>0&&Math.random()<0.4?H-1:H,s=GS[Math.floor(Math.random()*3)],q=gearAdd(s,t);
  return{c:TIER_COL[t],head:q.kind==="new"?L2("Yeni zırh!","New armor!"):q.kind==="lvl"?L2("Seviye ","Level ")+q.l:L2("En üst seviyede","Max level"),img:`<span class="rw z">${zIc(s,t)}</span>`,name:gName(s,t),sub:q.kind==="gold"?"+"+fmtN(q.g)+L2(" altın"," gold"):gEff(s,gVal(s,t,q.l)),hot:q.kind==="new"};};
 const rS=()=>{const k=A.SPC.sel,f=SAPI.sGive(k,1);return A.resCard({k,s:true,n:1,first:f});};
 const roll={0:()=>{const q=Math.random();return[q<0.6?rGold(20+Math.random()*20):q<0.8?rKey(1+(Math.random()<0.3?1:0)):q<0.92?rTP((2+Math.floor(Math.random()*3))*TP_MUL[hiR()]):rGem(5)];},
  1:()=>[rTP((1+Math.floor(Math.random()*3))*TP_MUL[hiR()])],2:()=>[A.resCard(A.rollTier(A.hiTier()),A.hiTier())],4:()=>[rArm()],
  6:()=>{const q=Math.random();return[rArm(),rTP((6+Math.floor(Math.random()*5))*TP_MUL[hiR()]),q<0.01?rS():q<0.55?rGem(15+Math.floor(Math.random()*16)):rKey(3+Math.floor(Math.random()*3))];}};
 const many=(t,m)=>{let r=[];for(let i=0;i<m;i++)r=r.concat(roll[t]());if(t===4&&m>=10&&0)r.length=10;return r;};
 const say=m=>{MSG=m;render();};
 // ---- açma yolları: altın, anahtar, elmas, reklam, bedava, stok ----
 function open(t,m,how){A.dayFix();const gold=how==="g"||how==="k";
  if(gold&&A.CH2.n+m>A.DAY_LIM)return say(L2("Bugünkü sandık sınırına ulaştın (100)","Daily chest limit reached (100)"));
  if(how==="g"){const c=pr(t)*m;if(GOLD.g<c)return say(L2("Yeterli altının yok","Not enough gold"));GOLD.g-=c;saveGold();updGold();}
  else if(how==="k"){if(KEYS.k<m)return say(L2("Anahtarın yok · görevlerden ve muhafızlardan kazanılır","No keys · earned from quests and guardians"));KEYS.k-=m;A.saveKeys();}
  else if(how==="d"){const c=m===10?ARM10:ARM*m;if(GEM.d<c)return say(L2("Yeterli elmasın yok","Not enough gems"));GEM.d-=c;saveGem();updGem(true);}
  else if(how==="f"){if(FR===A.today())return render();FR=A.today();try{localStorage.setItem("arin_free",FR);}catch(e){}dotS();}
  else if(how==="s"){if(GK.n<m)return render();GK.n-=m;saveGK();}
  if(gold){A.CH2.n+=m;A.saveCh2();}
  const res=many(t,m);let ag=null;const one=L2("Bir tane daha aç","Open another"),ten=L2("10 Aç","Open 10");
  if(how==="g"&&GOLD.g>=pr(t)*m&&A.CH2.n+m<=A.DAY_LIM)ag={t:(m===10?ten:one)+" · "+fmtN(pr(t)*m)+" 🪙",f:()=>open(t,m,how)};
  else if(how==="k"&&KEYS.k>=m&&A.CH2.n+m<=A.DAY_LIM)ag={t:(m===10?ten:one)+" · "+m+" 🔑",f:()=>open(t,m,how)};
  else if(how==="d"&&GEM.d>=(m===10?ARM10:ARM))ag={t:(m===10?ten:one)+" · "+(m===10?ARM10:ARM)+" 💎",f:()=>open(t,m,how)};
  else if(how==="s"&&GK.n>=1)ag={t:one+" · x"+GK.n,f:()=>open(t,1,"s")};
  A.playOpen(t,res,ag);}
 const byAd=t=>{if(adLeft(t)<=0)return;watchAd(()=>{ADS.c[t]++;saveAds();open(t,1,"a");});};
 // ---- mağaza ekranı ----
 function card(t){const c=TIER_COL[t],soon=t===3||t===5,G='<i class="cn"></i>',D='<i class="gm"></i>',K=A.KEY_SVG("#2a1708"),lim=A.CH2.n,b=(cls,how,m,h,ok)=>`<u class="${cls} ${ok?"":"no"}" data-t="${t}" data-h="${how}" data-n="${m}">${h}</u>`;let bt="";
  if(t===0){const f=FR!==A.today();bt=`<div class="cbt">${f?b("opn free","f",1,L2("Bedava aç","Open free"),true):`<u class="opn no">${L2("Yarın bedava","Free tomorrow")}</u>`}</div>`;}
  else if(t===1)bt=`<div class="cbt">${b("buy","g",1,G+fmtN(pr(1)),GOLD.g>=pr(1)&&lim<A.DAY_LIM)}${b("buy","g",10,"x10 "+G+fmtN(pr(1)*10),GOLD.g>=pr(1)*10&&lim+10<=A.DAY_LIM)}</div>`;
  else if(t===2)bt=`<div class="cbt">${b("buy","g",1,G+fmtN(pr(2)),GOLD.g>=pr(2)&&lim<A.DAY_LIM)}${b("opn","k",1,K+" 1",KEYS.k>=1&&lim<A.DAY_LIM)}</div><div class="cbt sm">${b("buy","g",10,"x10 "+G+fmtN(pr(2)*10),GOLD.g>=pr(2)*10&&lim+10<=A.DAY_LIM)}${b("opn","k",10,"x10 "+K,KEYS.k>=10&&lim+10<=A.DAY_LIM)}</div>`;
  else if(t===4)bt=`<div class="cbt">${b("dia","d",1,D+ARM,GEM.d>=ARM)}${b("dia","d",10,"x10 "+D+ARM10,GEM.d>=ARM10)}</div>`;
  else if(t===6)bt=`<div class="cbt">${GK.n?b("opn free","s",1,L2("Aç","Open")+" · x"+GK.n,true):`<u class="opn no">${L2("Muhafızdan düşer","Dropped by guardians")}</u>`}</div>`;
  else bt=`<div class="cbt"><u class="opn no">${L2("Yakında","Coming soon")}</u></div>`;
  if(adsOn()&&!soon){const l=adLeft(t);bt+=`<div class="cbt"><u class="adb ${l>0?"":"no"}" data-t="${t}">${VID} ${L2("Reklamla aç","Watch to open")} <em>${l}/${AD_LIM[t]}</em></u></div>`;}
  return`<div class="chc n12 ${soon?"lk":""} ${t===6?"wide":""}" style="border-color:${soon?"rgba(255,255,255,.12)":c}">${t===6&&GK.n?`<em class="cnt">x${GK.n}</em>`:""}<i class="inf" data-t="${t}">!</i><div class="cpic">${A.chImg(t)}</div><div class="cbd"><b class="cnm" style="color:${c}">${NM()[t]}</b><small class="cin">${IN()[t]}</small>${bt}</div></div>`;}
 function render(){A.dayFix();adDay();dotS();
  const body=`<div class="shtop"><span><i class="gm"></i><b>${fmtN(GEM.d)}</b></span><span>${A.KEY_SVG()}<b>${fmtN(KEYS.k)}</b></span><span>${A.KEY_SVG("#ff6a3d")}<b>${fmtN(KEYS.s)}</b></span><span class="lim">${L2("Bugün","Today")} ${A.CH2.n}/${A.DAY_LIM}</span></div>${MSG?`<div class="shmsg">${MSG}</div>`:""}
   <div class="sec">${L2("Sandıklar","Chests")}</div><div class="chg">${[0,1,2,4,3,5,6].map(card).join("")}</div>
   <div class="sec">${L2("S Sandığı","S Chest")}</div><div class="sbox"><i class="inf" data-t="7">!</i><div class="shd"><div class="kic">${A.chImg(7)}</div><div class="kin"><b>${L2("S Sandığı","S Chest")}</b><small>${L2("Seçtiğin S silahı","Your chosen S weapon")} + ${TIER_NAMES[A.hiTier()]} ${L2("silahları","weapons")}</small></div></div>
    <div class="ssel">${SAPI.ST5.map(k=>`<i data-k="${k}" class="${A.SPC.sel===k?"on":""}"><img src="${(window.SIMG||{})[k]||""}" alt=""><small>${WNAME[k]}</small></i>`).join("")}</div>
    <div class="spit"><span>${L2("S silahı garanti","S weapon guaranteed")}: <b>${A.SPC.s}/${A.S_PITY}</b></span><span>5x: <b>${A.SPC.f}/${A.F_PITY}</b></span></div>
    <div class="cbt"><u class="sbuy ${GEM.d>=A.S_PRICE?"":"no"}" data-n="1">${L2("Aç","Open")} <i class="gm"></i>${A.S_PRICE}</u><u class="sbuy ${GEM.d>=A.S_PRICE10?"":"no"}" data-n="10">${L2("10 Aç","Open 10")} <i class="gm"></i>${fmtN(A.S_PRICE10)}</u></div>
    <div class="cbt sm"><u class="skey ${KEYS.s>=1?"":"no"}" data-n="1">${L2("Aç","Open")} ${A.KEY_SVG("#fff")} 1</u><u class="skey ${KEYS.s>=10?"":"no"}" data-n="10">${L2("10 Aç","Open 10")} ${A.KEY_SVG("#fff")} 10</u></div></div>
   <div class="sec">${L2("Anahtar","Key")}</div><div class="kyr"><div class="kic">${A.KEY_SVG()}</div><div class="kin"><b>${L2("Anahtar","Key")}</b><small>${L2("Bronz sandığı açar. Her görevden 1, her muhafızdan 2 düşer.","Opens the Bronze chest. 1 per quest, 2 per guardian.")}</small></div>
    <u class="bk ${GEM.d>=A.KEY_GEM?"":"no"}" data-n="1">x1 <i class="gm"></i>${A.KEY_GEM}</u><u class="bk ${GEM.d>=A.KEY_GEM*10?"":"no"}" data-n="10">x10 <i class="gm"></i>${A.KEY_GEM*10}</u></div>
   <p class="note">${L2("Her muhafız 5 elmas düşürür ve 1 saat sonra yeniden doğar.","Each guardian drops 5 gems and respawns after 1 hour.")}</p>`;
  const sc=PAN.mag.querySelector(".bd"),top=sc?sc.scrollTop:0;shell("mag",__T("Mağaza"),"",body);const p=PAN.mag;MSG="";const nb=p.querySelector(".bd");if(nb)nb.scrollTop=top;
  p.querySelectorAll(".inf").forEach(el=>el.onclick=e=>{e.stopPropagation();A.info(+el.dataset.t===7?A.infoS():info(+el.dataset.t));});
  p.querySelectorAll("u[data-h]").forEach(el=>el.onclick=()=>open(+el.dataset.t,+el.dataset.n,el.dataset.h));
  p.querySelectorAll(".adb").forEach(el=>el.onclick=()=>byAd(+el.dataset.t));
  p.querySelectorAll(".ssel i").forEach(el=>el.onclick=()=>{A.SPC.sel=el.dataset.k;A.saveSpc();render();});
  p.querySelectorAll(".sbuy").forEach(el=>el.onclick=()=>{const m=+el.dataset.n,c=m===10?A.S_PRICE10:A.S_PRICE;if(GEM.d<c)return say(L2("Yeterli elmasın yok","Not enough gems"));GEM.d-=c;saveGem();updGem(true);A.openS(m,"g");});
  p.querySelectorAll(".skey").forEach(el=>el.onclick=()=>{const m=+el.dataset.n;if(KEYS.s<m)return say(L2("Yeterli S anahtarın yok · geçişlerden kazanılır","Not enough S keys · earned from passes"));KEYS.s-=m;A.saveKeys();A.openS(m,"k");});
  p.querySelectorAll(".bk").forEach(el=>el.onclick=()=>{const n=+el.dataset.n,c=n*A.KEY_GEM;if(GEM.d<c)return say(L2("Yeterli elmasın yok","Not enough gems"));GEM.d-=c;saveGem();updGem(true);KEYS.k+=n;A.saveKeys();vib(20);render();});}
 // ---- (!) içindekiler ve oranlar ----
 function info(t){const c=TIER_COL[t],H=hiR(),ln=(a,b)=>`<div class="ir sm"><b>${a}</b><em>${L2(b,b.replace(/%([\d,]+)/,(m,n)=>n.replace(",",".")+"%"))}</em></div>`,hd=`<div class="ih" style="color:${c}">${NM()[t]} ${L2("Sandık","Chest")}</div>`,sec=x=>`<div class="isec">${x}</div>`,no=x=>`<p class="inote">${x}</p>`,O=sec(L2("Çıkma oranları","Drop rates")),m=TP_MUL[H],S=GSET();
  const arm=()=>H>0?ln(S[H]+" "+L2("zırh","armor"),"%60")+ln(S[H-1]+" "+L2("zırh","armor"),"%40"):ln(S[0]+" "+L2("zırh","armor"),"%100"),pc=GS.map(s=>ln(GSN[s](),"%33,3")).join("");
  if(t===0)return hd+O+ln(`${fmtN(rd(avg(H)*20))} – ${fmtN(rd(avg(H)*40))} ${L2("altın","gold")}`,"%60")+ln("1 "+L2("anahtar","key"),"%14")+ln("2 "+L2("anahtar","keys"),"%6")+ln(`${fmtN(2*m)} – ${fmtN(4*m)} ${L2("tablet parçası","fragments")}`,"%12")+ln("5 "+L2("elmas","gems"),"%8")+no(L2("Her gün bir kez bedava açılır.","Free once every day."));
  if(t===1)return hd+O+[1,2,3].map(n=>ln(fmtN(n*m)+" "+L2("tablet parçası","fragments"),"%33,3")).join("")+no(L2("Tablet parçasıyla Yetenekler bölümünde özelliklerini güçlendirirsin. Miktar, ilerlediğin bölgeye göre artar.","Use fragments to upgrade your stats. The amount grows with your region."));
  if(t===2){const T=A.hiTier();return hd+O+A.WT5.map(k=>`<div class="ir"><span class="iw">${wImg(k,T)}</span><b style="color:${TIER_COL[T]}">${TIER_NAMES[T]} ${WNAME[k]}</b><em>${L2("%20","20%")}</em></div>`).join("")+sec(L2("Aynı silah tekrar çıkarsa","Duplicate weapon"))+ln("+1 "+L2("seviye","level"),"%58,5")+ln("+2 "+L2("seviye","levels"),"%38")+ln("+3 "+L2("seviye","levels"),"%3,5")+no(L2("Her zaman açtığın en yüksek kademenin silahını verir.","Always gives weapons of your highest unlocked tier."));}
  if(t===4)return hd+O+arm()+sec(L2("Parçalar","Pieces"))+pc+no(L2("Kademe, açtığın en yüksek bölgeye göre belirlenir. Aynı parça tekrar çıkarsa seviyesi artar.","Tier follows your highest open region. Duplicates raise the piece's level."));
  if(t===6)return hd+sec(L2("Her açılışta 3 ödül","3 rewards every time"))+ln("1 "+L2("zırh parçası","armor piece"),"%100")+arm()+ln(`${fmtN(6*m)} – ${fmtN(10*m)} ${L2("tablet parçası","fragments")}`,"%100")+sec(L2("Sürpriz","Surprise"))+ln(L2("S silahı","S weapon"),"%1")+ln("15 – 30 "+L2("elmas","gems"),"%54")+ln("3 – 5 "+L2("anahtar","keys"),"%45")+no(L2(`Satılmaz. Muhafızlardan %10 ihtimalle düşer; 20 muhafızda hiç çıkmazsa sıradaki kesin verir (${GK.p}/20).`,`Not for sale. 10% drop from guardians; guaranteed after 20 without one (${GK.p}/20).`));
  return hd+no(t===3?L2("Rünler çok yakında bu sandıkta.","Runes are coming to this chest soon."):L2("Takılar çok yakında bu sandıkta.","Jewelry is coming to this chest soon."));}
 // koruyucudan %10, 20 denemede garanti
 onKill=(o=>function(e){o(e);if(!e.boss)return;GK.p++;if(Math.random()<0.1||GK.p>20){GK.n++;GK.p=0;setTimeout(()=>{banner(L2("Göksel Sandık düştü!","Celestial Chest!"),L2("Mağazadan açabilirsin","Open it in the Shop"));chBoom(e.x,e.z,"220,236,255");dotS();},2600);}saveGK();})(onKill);
 // bedava sandık ya da Göksel sandık varken mağaza sekmesinde kırmızı nokta
 function dotS(){const b=bbar.querySelector('b[data-k="mag"]');if(!b)return;let d=b.querySelector(".gdot");if(!d){d=document.createElement("i");d.className="gdot";b.appendChild(d);}d.style.display=FR!==A.today()||GK.n?"block":"none";}
 const css=document.createElement("style");css.textContent=`
 .chc.n12{padding-top:6px}.chc.n12 .cin{font-size:11px;opacity:.85;font-weight:700;margin:-2px 0 2px}.chc.n12 .cbd{width:100%;display:flex;flex-direction:column;align-items:center;gap:4px}.chc.n12 .cbt{width:100%}
 #up_mag .chc.n12.wide{grid-column:1/-1;flex-direction:row;align-items:center}#up_mag .chc.n12.wide .cpic{flex:0 0 40%}
 #up_mag .dia{background:linear-gradient(#4aa8e8,#1f5fa8);box-shadow:0 2px 0 #123c6e;color:#fff}#up_mag .opn.free{background:linear-gradient(#5fc24a,#2f8a25);box-shadow:0 2px 0 #1c5a16;color:#fff}
 #up_mag .cbt .adb{flex:1;background:linear-gradient(#b86ae0,#6a2aa0);box-shadow:0 2px 0 #3e1464;color:#fff;font-size:12px;display:flex;align-items:center;justify-content:center;gap:4px}#up_mag .adb em{font-style:normal;opacity:.85;font-size:11px}#up_mag .adb .vid{width:17px;height:17px}#up_mag u.no{filter:grayscale(.8) brightness(.75)}
 .rw{display:flex;align-items:center;justify-content:center;width:84px;height:84px}.rw i{width:64px!important;height:64px!important;display:block!important;margin:0!important;background-size:contain!important}.rw.z i{width:92px!important;height:92px!important;background-size:700% 300%!important}.rw svg{width:60px!important;height:60px!important}
 #chop .mc .rw{width:54px;height:54px}#chop .mc .rw i{width:42px!important;height:42px!important}#chop .mc .rw.z i{width:54px!important;height:54px!important}#chop .mc .rw svg{width:38px!important;height:38px!important}#chop .rc .rw{transform:scale(1.25)}`;document.head.appendChild(css);
 setTimeout(dotS,1500);return{render,open,GK,saveGK,info};})();
