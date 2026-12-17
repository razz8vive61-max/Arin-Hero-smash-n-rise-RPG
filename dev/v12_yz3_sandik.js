// ================= v12: sandıklar — her sandığın kendi işi var =================
// 0 Ahşap: günlük bedava  1 Bakır: tablet parçası (altın)  2 Bronz: silah (altın/anahtar)  3 Demir: rün (elmas)  4 Obsidyen: zırh (elmas)  5 Altın-Lapis: takı (elmas)  6 Göksel: karışık (koruyucudan)  7 S
const hiR=()=>{let h=0;for(let r=1;r<ACTIVE_REGIONS;r++)if(PROG.open[r-1])h=r;return h;};
window.SH12=(()=>{const A=SHAPI,ARM=50,ARM10=450,DP={3:[40,360],4:[50,450],5:[50,450]};let MSG="";
 let GK={n:0,p:0};try{const v=JSON.parse(localStorage.getItem("arin_gk")||"null");if(v)Object.assign(GK,v);}catch(e){}const saveGK=()=>{try{localStorage.setItem("arin_gk",JSON.stringify(GK));}catch(e){}};
 let FR="";try{FR=localStorage.getItem("arin_free")||"";}catch(e){}
 const NM=()=>[L2("Ahşap","Wood"),L2("Bakır","Copper"),L2("Bronz","Bronze"),L2("Demir","Iron"),L2("Obsidyen","Obsidian"),L2("Altın-Lapis","Gold-Lapis"),L2("Göksel","Celestial")];
 const IN=()=>[L2("Günlük sürpriz","Daily surprise"),L2("Tablet parçası","Tablet fragments"),L2("Silah","Weapon"),L2("Rün","Rune"),L2("Zırh","Armor"),L2("Takı","Jewelry"),rOn()?L2("Zırh · rün · sürpriz","Armor · rune · surprise"):L2("Zırh · parça · sürpriz","Armor · fragments · surprise")];
 const avg=H=>(GOLD_MOB[Math.min(4,H)][0]+GOLD_MOB[Math.min(4,H)][1])/2,rd=v=>{const k=Math.pow(10,Math.max(0,Math.floor(Math.log10(v))-1));return Math.round(v/k)*k;};
 const pr=t=>t===1?A.CPRICE[hiR()]*10:A.CPRICE[A.hiTier()];
 // günlük altın sınırı: Bakır 100; Bronz haritayla büyür. Anahtarla, elmasla, reklamla açılanlar sayılmaz.
 const BLIM=[100,150,200,250,300],lim=t=>t===1?100:BLIM[Math.min(BLIM.length-1,hiR())];
 const gd=()=>{const d=A.today();if(!A.CH2.g||A.CH2.g.day!==d)A.CH2.g={day:d,1:0,2:0};return A.CH2.g;},lf=t=>Math.max(0,lim(t)-gd()[t]);
 const big=(c)=>`<span class="rw"><i class="${c}"></i></span>`;
 // ---- ödüller ----
 const rGold=m=>{const n=rd(avg(hiR())*m);GOLD.g+=n;saveGold();updGold(true);return{c:"#ffd35a",head:L2("Altın","Gold"),img:big("cn"),name:"+"+fmtN(n),sub:L2("altın","gold")};};
 const rGem=n=>{GEM.d+=n;saveGem();updGem(true);return{c:"#7fe0ff",head:L2("Elmas","Gems"),img:big("gm"),name:"+"+n,sub:L2("elmas","gems"),hot:n>=20};};
 const rKey=n=>{KEYS.k+=n;A.saveKeys();return{c:"#ffd35a",head:L2("Anahtar","Keys"),img:`<span class="rw">${A.KEY_SVG()}</span>`,name:"+"+n,sub:L2("anahtar","keys")};};
 const rTP=n=>{TPC.n+=n;saveTP();updTP(true);return{c:"#ffb46a",head:L2("Tablet parçası","Tablet fragments"),img:big("tp"),name:"+"+fmtN(n),sub:L2("parça","fragments")};};
 const rArm=()=>{const H=hiR(),t=H>0&&Math.random()<0.4?H-1:H,s=GS[Math.floor(Math.random()*3)],q=gearAdd(s,t);
  return{c:TIER_COL[t],head:q.kind==="new"?L2("Yeni zırh!","New armor!"):q.kind==="lvl"?L2("Seviye ","Level ")+q.l:L2("En üst seviyede","Max level"),img:`<span class="rw z">${zIc(s,t)}</span>`,name:gName(s,t),sub:q.kind==="gold"?"+"+fmtN(q.g)+L2(" altın"," gold"):gEff(s,gVal(s,t,q.l)),hot:q.kind==="new"};};
 const rS=()=>{const k=A.SPC.sel,f=SAPI.sGive(k,1);return A.resCard({k,s:true,n:1,first:f});};
 const rRun=t=>{const id=runAdd(rRnd(t)),k=rT(id);return{c:rTxC[k],head:L2((k+1)+". kademe","Tier "+(k+1)),img:`<span class="rw z">${rIc(id)}</span>`,name:rName(id),sub:rEff(id),hot:k>=3,run:k,id};};
 const rJew=()=>{const H=hiR(),t=H>0&&Math.random()<0.4?H-1:H,s=JS[Math.floor(Math.random()*4)],q=jewAdd(s,t);
  return{c:TIER_COL[t],head:q.kind==="new"?L2("Yeni takı!","New jewelry!"):q.kind==="lvl"?L2("Seviye ","Level ")+q.l:L2("En üst seviyede","Max level"),img:`<span class="rw z">${jIc(s,t)}</span>`,name:jName(s,t),sub:q.kind==="gold"?"+"+fmtN(q.g)+L2(" altın"," gold"):jEff(s,jVal(s,t,q.l)),hot:q.kind==="new"};};
 const roll={0:()=>{const q=Math.random();return[q<0.6?rGold(20+Math.random()*20):q<0.8?rKey(1+(Math.random()<0.3?1:0)):q<0.92?rTP((2+Math.floor(Math.random()*3))*TP_MUL[hiR()]):rGem(5)];},
  1:()=>[rTP((1+Math.floor(Math.random()*3))*TP_MUL[hiR()])],2:()=>[A.resCard(A.rollTier(A.hiTier()),A.hiTier())],3:()=>[rRun(rRoll())],4:()=>[rArm()],5:()=>[rJew()],
  6:()=>{const q=Math.random();return[rArm(),rOn()?rRun(rRoll(2)):rTP((6+Math.floor(Math.random()*5))*TP_MUL[hiR()]),q<0.01?rS():q<0.55?rGem(15+Math.floor(Math.random()*16)):rKey(3+Math.floor(Math.random()*3))];}};
 const many=(t,m)=>{let r=[];for(let i=0;i<m;i++)r=r.concat(roll[t]());if(t===3&&m>=10&&!r.some(q=>q.run>=3)){runTake(r.pop().id);r.push(rRun(3));}return r;};
 const say=m=>{MSG=m;render();};
 // ---- açma yolları: altın, anahtar, elmas, reklam, bedava, stok ----
 function open(t,m,how){A.dayFix();
  if(how==="g"&&m>lf(t))return say(lf(t)?L2(`Bugün altınla ${lf(t)} sandık daha açabilirsin`,`You can open ${lf(t)} more with gold today`):t===2?L2("Bugünkü altın sınırı doldu · anahtarla açmaya devam edebilirsin","Daily gold limit reached · you can keep opening with keys"):L2("Bugünkü altın sınırı doldu","Daily gold limit reached"));
  if(how==="g"){const c=pr(t)*m;if(GOLD.g<c)return say(L2("Yeterli altının yok","Not enough gold"));GOLD.g-=c;saveGold();updGold();}
  else if(how==="k"){if(KEYS.k<m)return say(L2("Anahtarın yok · görevlerden ve muhafızlardan kazanılır","No keys · earned from quests and guardians"));KEYS.k-=m;A.saveKeys();}
  else if(how==="d"){const c=m===10?DP[t][1]:DP[t][0]*m;if(GEM.d<c)return say(L2("Yeterli elmasın yok","Not enough gems"));GEM.d-=c;saveGem();updGem(true);}
  else if(how==="f"){if(FR===A.today())return render();FR=A.today();try{localStorage.setItem("arin_free",FR);}catch(e){}dotS();}
  else if(how==="s"){if(GK.n<m)return render();GK.n-=m;saveGK();}
  if(how==="g"){gd()[t]+=m;A.saveCh2();}
  const res=many(t,m);let ag=null;const one=L2("Bir tane daha aç","Open another"),ten=L2("10 Aç","Open 10");
  if(how==="g"&&GOLD.g>=pr(t)*m&&lf(t)>=m)ag={t:(m===10?ten:one)+" · "+fmtN(pr(t)*m)+" 🪙",f:()=>open(t,m,how)};
  else if(how==="k"&&KEYS.k>=m)ag={t:(m===10?ten:one)+" · "+m+" 🔑",f:()=>open(t,m,how)};
  else if(how==="d"&&GEM.d>=DP[t][m===10?1:0])ag={t:(m===10?ten:one)+" · "+DP[t][m===10?1:0]+" 💎",f:()=>open(t,m,how)};
  else if(how==="s"&&GK.n>=1)ag={t:one+" · x"+GK.n,f:()=>open(t,1,"s")};
  A.playOpen(t,res,ag);}
 const byAd=t=>{if(adLeft(t)<=0)return;watchAd(()=>{ADS.c[t]++;saveAds();open(t,1,"a");});};
 // ---- mağaza ekranı ----
 function card(t){const c=TIER_COL[t],soon=t===3&&!rOn(),G='<i class="cn"></i>',D='<i class="gm"></i>',K=A.KEY_SVG("#3a1a04"),b=(cls,how,m,h,ok)=>`<u class="${cls} ${ok?"":"no"}" data-t="${t}" data-h="${how}" data-n="${m}">${h}</u>`;let bt="";
  if(t===0){const f=FR!==A.today();bt=f?b("b f","f",1,L2("BEDAVA","FREE"),true):`<u class="b off">${L2("Yarın bedava","Free tomorrow")}</u>`;}
  else if(t===1)bt=b("b","g",1,G+fmtN(pr(1)),GOLD.g>=pr(1)&&lf(1)>0)+`<div class="two">${b("b s","g",10,"x10 "+G+fmtN(pr(1)*10),GOLD.g>=pr(1)*10&&lf(1)>=10)}</div>`;
  else if(t===2){const k=KEYS.k>=10?10:1;bt=b("b","g",1,G+fmtN(pr(2)),GOLD.g>=pr(2)&&lf(2)>0)+`<div class="two">${b("b s","g",10,"x10",GOLD.g>=pr(2)*10&&lf(2)>=10)}${b("b s k","k",k,K+k,KEYS.k>=k)}</div>`;}
  else if(DP[t]&&!soon)bt=b("b d","d",1,D+DP[t][0],GEM.d>=DP[t][0])+`<div class="two">${b("b d s","d",10,"x10 "+D+DP[t][1],GEM.d>=DP[t][1])}</div>`;
  else if(t===6)bt=GK.n?b("b f","s",1,L2("AÇ","OPEN")+" · x"+GK.n,true):`<u class="b off">x0</u>`;
  else bt=`<u class="b off">${L2("4. haritada","Map 4")}</u>`;
  const l=adsOn()&&!soon?adLeft(t):-1,ad=l<0?"":`<u class="adb ${l>0?"":"no"}" data-t="${t}">${VID}<span>${L2("Aç","Open")}</span><em>${l}/${AD_LIM[t]}</em></u>`;
  if(t===6)return`<div class="sc wide" style="--c:#efe3b8"><i class="inf" data-t="6">i</i><div class="cpic">${A.chImg(6)}</div><div class="tx"><b>${L2("Göksel Sandık","Celestial Chest")}</b><small>${L2("3 ödül birden · Muhafızlardan düşer","3 rewards at once · Dropped by guardians")}</small><div class="two">${bt}${ad}</div></div></div>`;
  return`<div class="sc ${soon?"soon":""}" style="--c:${soon?"#6d5577":c}"><i class="inf" data-t="${t}">i</i><div class="cpic">${A.chImg(t)}</div><b>${NM()[t]}</b><small>${soon?"???":IN()[t]}</small>${t===1||t===2?`<small class="gl ${lf(t)?"":"z"}">${L2("Altınla","Gold")} ${gd()[t]}/${lim(t)}</small>`:""}${bt}${ad}</div>`;}
 function render(){A.dayFix();adDay();dotS();if(window.PKT&&PKT.shop())return;const sp=A.SPC,D='<i class="gm"></i>';
  const sc0=PAN.mag.querySelector(".bd"),top=sc0?sc0.scrollTop:0;
  const body=`<div class="shtop"><span>${A.KEY_SVG()}<b>${fmtN(KEYS.k)}</b> ${L2("anahtar","keys")}</span><span>${A.KEY_SVG("#ff6a3d")}<b>${fmtN(KEYS.s)}</b> ${L2("S anahtarı","S keys")}</span></div>${MSG?`<div class="shmsg">${MSG}</div>`:""}
   <div class="ban"><i class="inf" data-t="7">i</i>${A.chImg(7)}<b class="bt">${L2("S Sandığı","S Chest")}</b><small>${L2("S ","S ")}${WNAME[sp.sel]} ${L2(A.S_PITY+" açılışta garanti","guaranteed in "+A.S_PITY+" opens")}</small><div class="pb"><i style="width:${sp.s/A.S_PITY*100}%"></i><span>${sp.s} / ${A.S_PITY}</span></div>
    <div class="bb"><u class="b sbuy ${GEM.d>=A.S_PRICE?"":"no"}" data-n="1">${D}${A.S_PRICE}</u><u class="b sbuy ${GEM.d>=A.S_PRICE10?"":"no"}" data-n="10">x10 ${D}${fmtN(A.S_PRICE10)}</u>${KEYS.s>=1?`<u class="b r skey" data-n="${KEYS.s>=10?10:1}">${A.KEY_SVG("#fff")}${KEYS.s>=10?10:1}</u>`:""}</div>
    <div class="ssel">${SAPI.ST5.map(k=>`<i data-k="${k}" class="${sp.sel===k?"on":""}"><img src="${(window.SIMG||{})[k]||""}" alt=""><small>${WNAME[k]}</small></i>`).join("")}</div></div>
   <div class="sc2">${L2("Sandıklar","Chests")}</div><div class="g3">${[0,1,2,4,3,5,6].map(card).join("")}</div>
   <div class="sc2">${L2("Anahtar","Keys")}</div><div class="kyr"><div class="kic">${A.KEY_SVG()}</div><div class="kin"><b>${L2("Bronz sandığı açar","Opens the Bronze chest")}</b><small>${L2("Her görevden 1, her muhafızdan 2 düşer.","1 per quest, 2 per guardian.")}</small></div>
    <u class="b d bk ${GEM.d>=A.KEY_GEM?"":"no"}" data-n="1">x1 ${D}${A.KEY_GEM}</u><u class="b d bk ${GEM.d>=A.KEY_GEM*10?"":"no"}" data-n="10">x10 ${D}${A.KEY_GEM*10}</u></div>
   <p class="note">${L2("Her muhafız 5 elmas düşürür ve 1 saat sonra yeniden doğar.","Each guardian drops 5 gems and respawns after 1 hour.")}</p>`;
  shell("mag",__T("Mağaza"),window.PKT?PKT.tabs():"",body);const p=PAN.mag;if(window.PKT)PKT.wire(p);MSG="";const nb=p.querySelector(".bd");if(nb)nb.scrollTop=top;
  p.querySelectorAll(".inf").forEach(el=>el.onclick=e=>{e.stopPropagation();A.info(+el.dataset.t===7?A.infoS():info(+el.dataset.t));});
  p.querySelectorAll("u[data-h]").forEach(el=>el.onclick=()=>open(+el.dataset.t,+el.dataset.n,el.dataset.h));
  p.querySelectorAll(".adb").forEach(el=>el.onclick=()=>byAd(+el.dataset.t));
  p.querySelectorAll(".ssel i").forEach(el=>el.onclick=()=>{A.SPC.sel=el.dataset.k;A.saveSpc();render();});
  p.querySelectorAll(".sbuy").forEach(el=>el.onclick=()=>{const m=+el.dataset.n,c=m===10?A.S_PRICE10:A.S_PRICE;if(GEM.d<c)return say(L2("Yeterli elmasın yok","Not enough gems"));GEM.d-=c;saveGem();updGem(true);A.openS(m,"g");});
  p.querySelectorAll(".skey").forEach(el=>el.onclick=()=>{const m=+el.dataset.n;if(KEYS.s<m)return render();KEYS.s-=m;A.saveKeys();A.openS(m,"k");});
  p.querySelectorAll(".bk").forEach(el=>el.onclick=()=>{const n=+el.dataset.n,c=n*A.KEY_GEM;if(GEM.d<c)return say(L2("Yeterli elmasın yok","Not enough gems"));GEM.d-=c;saveGem();updGem(true);KEYS.k+=n;A.saveKeys();vib(20);render();});}
 // ---- (!) içindekiler ve oranlar ----
 function info(t){const c=TIER_COL[t],H=hiR(),ln=(a,b)=>`<div class="ir sm"><b>${a}</b><em>${L2(b,b.replace(/%([\d,]+)/,(m,n)=>n.replace(",",".")+"%"))}</em></div>`,hd=`<div class="ih" style="color:${c}">${NM()[t]} ${L2("Sandık","Chest")}</div>`,sec=x=>`<div class="isec">${x}</div>`,no=x=>`<p class="inote">${x}</p>`,O=sec(L2("Çıkma oranları","Drop rates")),m=TP_MUL[H],S=GSET();
  const arm=()=>H>0?ln(S[H]+" "+L2("zırh","armor"),"%60")+ln(S[H-1]+" "+L2("zırh","armor"),"%40"):ln(S[0]+" "+L2("zırh","armor"),"%100"),pc=GS.map(s=>ln(GSN[s](),"%33,3")).join("");
  if(t===0)return hd+O+ln(`${fmtN(rd(avg(H)*20))} – ${fmtN(rd(avg(H)*40))} ${L2("altın","gold")}`,"%60")+ln("1 "+L2("anahtar","key"),"%14")+ln("2 "+L2("anahtar","keys"),"%6")+ln(`${fmtN(2*m)} – ${fmtN(4*m)} ${L2("tablet parçası","fragments")}`,"%12")+ln("5 "+L2("elmas","gems"),"%8")+no(L2("Her gün bir kez bedava açılır.","Free once every day."));
  if(t===1)return hd+O+[1,2,3].map(n=>ln(fmtN(n*m)+" "+L2("tablet parçası","fragments"),"%33,3")).join("")+no(L2("Tablet parçasıyla Yetenekler bölümünde özelliklerini güçlendirirsin. Miktar, ilerlediğin bölgeye göre artar. Altınla günde 100 tane açılır.","Use fragments to upgrade your stats. The amount grows with your region. Up to 100 a day with gold."));
  if(t===2){const T=A.hiTier();return hd+O+A.WT5.map(k=>`<div class="ir"><span class="iw">${wImg(k,T)}</span><b style="color:${TIER_COL[T]}">${TIER_NAMES[T]} ${WNAME[k]}</b><em>${L2("%20","20%")}</em></div>`).join("")+sec(L2("Aynı silah tekrar çıkarsa","Duplicate weapon"))+ln("+1 "+L2("seviye","level"),"%58,5")+ln("+2 "+L2("seviye","levels"),"%38")+ln("+3 "+L2("seviye","levels"),"%3,5")+no(L2(`Her zaman açtığın en yüksek kademenin silahını verir. Altınla günde ${lim(2)} tane açılır, yeni haritalar bu sınırı 300'e kadar büyütür. Anahtarla sınır yok.`,`Always gives weapons of your highest unlocked tier. Up to ${lim(2)} a day with gold; new maps raise this to 300. No limit with keys.`));}
  if(t===4)return hd+O+arm()+sec(L2("Parçalar","Pieces"))+pc+no(L2("Kademe, açtığın en yüksek bölgeye göre belirlenir. Aynı parça tekrar çıkarsa seviyesi artar.","Tier follows your highest open region. Duplicates raise the piece's level."));
  if(t===6)return hd+sec(L2("Her açılışta 3 ödül","3 rewards every time"))+ln("1 "+L2("zırh parçası","armor piece"),"%100")+arm()+(rOn()?ln(L2("En az 3. kademe rün","Tier 3+ rune"),"%100"):ln(`${fmtN(6*m)} – ${fmtN(10*m)} ${L2("tablet parçası","fragments")}`,"%100"))+sec(L2("Sürpriz","Surprise"))+ln(L2("S silahı","S weapon"),"%1")+ln("15 – 30 "+L2("elmas","gems"),"%54")+ln("3 – 5 "+L2("anahtar","keys"),"%45")+no(L2(`Satılmaz. Muhafızlardan %10 ihtimalle düşer; 20 muhafızda hiç çıkmazsa sıradaki kesin verir (${GK.p}/20).`,`Not for sale. 10% drop from guardians; guaranteed after 20 without one (${GK.p}/20).`));
  const pct=v=>"%"+String(v).replace(".",",");
  if(t===3)return rOn()?hd+O+ROD.map((v,k)=>ln(`${k+1}. ${L2("kademe rün","tier rune")}`,pct(v))).join("")+sec(L2("İçerik","Power"))+RC.map(q=>ln(q[2](),"%12,5")).join("")+no(L2("10'lu açılışta en az bir tane 4. kademe rün garanti.","Opening 10 guarantees at least one tier 4 rune.")):hd+no(L2("Bu sandığın sırrı 4. haritada çözülecek.","This chest's secret will be revealed on map 4."));
  const jw=H>0?ln(S[H]+" "+L2("takı","jewelry"),"%60")+ln(S[H-1]+" "+L2("takı","jewelry"),"%40"):ln(S[0]+" "+L2("takı","jewelry"),"%100");
  return hd+O+jw+sec(L2("Parçalar","Pieces"))+JS.map(q=>ln(JNM[q](),"%25")).join("")+no(L2("Aynı takı tekrar çıkarsa seviyesi artar.","Duplicates raise the piece's level."));}
 // koruyucudan %10, 20 denemede garanti
 onKill=(o=>function(e){o(e);if(!e.boss)return;GK.p++;if(Math.random()<0.1||GK.p>20){GK.n++;GK.p=0;setTimeout(()=>{banner(L2("Göksel Sandık düştü!","Celestial Chest!"),L2("Mağazadan açabilirsin","Open it in the Shop"));chBoom(e.x,e.z,"220,236,255");dotS();},2600);}saveGK();})(onKill);
 // bedava sandık ya da Göksel sandık varken mağaza sekmesinde kırmızı nokta
 function dotS(){const b=bbar.querySelector('b[data-k="mag"]');if(!b)return;let d=b.querySelector(".gdot");if(!d){d=document.createElement("i");d.className="gdot";b.appendChild(d);}d.style.display=FR!==A.today()||GK.n?"block":"none";}
 const css=document.createElement("style");css.textContent=`
 .rw{display:flex;align-items:center;justify-content:center;width:84px;height:84px}.rw i{width:64px!important;height:64px!important;display:block!important;margin:0!important;background-size:contain!important}.rw.z i{width:92px!important;height:92px!important;background-size:700% 300%!important}.rw.z i.ric{background-size:800% 700%!important}.rw.z i.jic{background-size:700% 400%!important}.rw svg{width:60px!important;height:60px!important}
  #up_mag .sc .gl{margin-top:-2px;font-size:10.5px;color:#ffe08a;opacity:1}#up_mag .sc .gl.z{color:#ff9a86}
 #chop .mg{width:min(430px,96vw);gap:8px 6px}#chop .mc{position:relative;min-width:0;padding:7px 3px 8px;gap:3px;border-radius:14px}#chop .mc .mp{height:66px}#chop .mc b{font:800 11px/1.15 var(--fN);min-height:2.3em;display:flex;align-items:center;justify-content:center}#chop .mc small{font:700 9.5px/1.15 var(--fN);opacity:.85}#chop .op{gap:20px}#chop .mc .rw{width:54px;height:54px}#chop .mc .rw i{width:42px!important;height:42px!important}#chop .mc .rw.z i{width:54px!important;height:54px!important}#chop .mc .rw svg{width:38px!important;height:38px!important}#chop .rc .rw{transform:scale(1.25)}`;document.head.appendChild(css);
 setTimeout(dotS,1500);return{render,open,many,lim,lf,GK,saveGK,info};})();
