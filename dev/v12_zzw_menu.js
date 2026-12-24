// ================= v17: taş menü — alt bar, üst plakalar, yan düğmeler, küçük harita ve pencereler yeni haritalarla aynı tarzda =================
// Çerçeve her haritada aynı koyu taş + kumtaşı; yalnız parlayan renk (--q1..3) haritaya göre değişir. arin_yz=0 ile eski görünüm döner.
if(YZG){
 // ---- bütün ekranların mor renkleri koyu taşa çevrilir ----
 const MAPC={"#4b3063":"#51464a","#241735":"#2a2327","#1f132d":"#251f22","#7a55a0":"#76676b","#3d2556":"#42383c","#1d1030":"#1b1618","#432a5c":"#4d4246","#1d112b":"#231d20","#37234c":"#443a3e","#1c1128":"#211b1e","#5a3a6e":"#6e5c56","#2c1c40":"#3a3032","#150d1d":"#191416","#33204a":"#3d3337","#7d62a0":"#9b8674","#43245c":"#2c1c14","#24123a":"#2a2326","#1d1230":"#241d20","#2a1a3e":"#302729","#1a0e26":"#1c1618","#7d6a92":"#9b8a80","#6b5a7c":"#7a6d6b","#453655":"#50474a","#2a1f36":"#2a2325","#4a3a5c":"#544a4c","#22152f":"#2a2326","#3b2a78":"#4d4246","#170f33":"#231d20","#3f2136":"#4d4246","#2c1834":"#2d2529","#6a5480":"#7a6a62","#9a86b0":"#b39c86","#d9c9e6":"#eadccb","#e9dcf5":"#f3e8d8","#cbbcd8":"#d8cbbd","#c9b8d8":"#d3c5b6","#d9cce6":"#e4d8ca","#cdb8e0":"#d9c8b4","#e6cf9a":"#ecd6a6",
  "#37d6c5":"var(--q1)","#0f7d74":"var(--q2)","#0f857b":"var(--q2)","#0a4d47":"var(--q3)"},
  MAPR=[["27,16,41","41,34,37"],["34,20,52","44,37,40"],["54,34,78","62,53,56"],["75,48,99","84,73,77"],["10,4,16","16,12,13"],["14,7,22","20,15,17"],["18,10,28","24,19,21"],["16,8,26","20,15,17"],["21,10,30","26,20,22"],["40,24,58","56,47,50"],["59,42,120","84,73,77"],["23,15,51","36,30,33"],["60,36,80","84,73,77"],["22,13,32","34,28,30"],["20,10,28","28,22,24"],["138,92,240","170,120,70"]];
 const re=new RegExp(Object.keys(MAPC).join("|"),"gi"),fix=s=>{s=s.replace(re,m=>MAPC[m.toLowerCase()]);for(const[a,b]of MAPR)s=s.split("rgba("+a+",").join("rgba("+b+",");return s;};
 for(const st of document.querySelectorAll("style"))if(/#4b3063|#7a55a0|27,16,41|34,20,52|10,4,16|#37d6c5|#33204a|59,42,120/i.test(st.textContent))st.textContent=fix(st.textContent);
 // ---- haritanın parlayan rengi ----
 const QC=[["#37d6c5","#0f7d74","#0a4d47","55,214,197"],["#ffc24a","#b86e14","#6b3c0a","255,190,80"],["#7fd8ff","#2a78bd","#17436f","127,216,255"],["#a6ec6a","#4c8a2a","#2a5216","166,236,106"],["#ff9d55","#b8451c","#6b240d","255,157,85"]];
 let qr=-1;const setQ=()=>{const r=Math.max(0,Math.min(4,CURR|0));if(r===qr)return;qr=r;const s=document.documentElement.style;QC[r].forEach((c,i)=>s.setProperty(i===3?"--qg":"--q"+(i+1),c));};setQ();setInterval(setQ,400);
 // ---- dolgun, renkli simgeler ----
 const O='stroke="#2b1710" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"',S=b=>`<svg class="ix" viewBox="0 0 32 32" fill="none">${b}</svg>`;
 const IC={
  yet:S(`<path d="M18.500 2.500 6 18h8l-2.500 11.500L26 12.500h-8.500z" fill="#ffc83a" ${O}/><path d="M17 6.500 10 15.500h4" stroke="#fff3b8" stroke-width="2" stroke-linecap="round"/>`),
  gor:S(`<path d="M8 5h17v20a3 3 0 0 1-3 3H8z" fill="#f3dcae" ${O}/><path d="M4 8a3 3 0 0 1 6 0v3H4z" fill="#c9965a" ${O}/><path d="M22 28a3 3 0 0 0 3-3v-1.500h3.500V25a3 3 0 0 1-3 3z" fill="#c9965a" ${O}/><path d="M13 11h8.500M13 15.500h8.500M13 20h5" stroke="#a8642e" stroke-width="2" stroke-linecap="round"/><circle cx="21" cy="21.500" r="2.600" fill="#d8402e" stroke="#7a1a12" stroke-width="1"/>`),
  kah:S(`<path d="M16 2.500 4.500 6.500v9c0 7 4.700 11.800 11.500 14 6.800-2.200 11.500-7 11.500-14v-9z" fill="#ffd257" ${O}/><path d="M16 6.500 8 9.200v6.500c0 5 3.200 8.500 8 10.300z" fill="#fff0c0"/><path d="M16 6.500l8 2.700v6.500c0 5-3.200 8.500-8 10.300z" fill="#e0932a"/><path d="M16 10l1.900 3.900 4.300.6-3.100 3 .7 4.300-3.800-2-3.800 2 .7-4.300-3.100-3 4.300-.6z" fill="#fff" stroke="#7a4210" stroke-width="1.200" stroke-linejoin="round"/>`),
  etk:S(`<path d="M16 2.500l4 8.600 9.300 1.100-6.900 6.400 1.900 9.300L16 23.200l-8.300 4.700 1.900-9.300-6.900-6.400 9.300-1.100z" fill="#ff7d3c" ${O}/><path d="M16 7.500l2.500 5.600 6 .7-4.400 4.100 1.200 6L16 20.800z" fill="#ffb35a"/><path d="M13.500 11.500l-1 2-2.500.4" stroke="#ffe3b0" stroke-width="1.800" stroke-linecap="round"/>`),
  mag:S(`<path d="M5 14h22v13.500H5z" fill="#e7c08a" ${O}/><path d="M3.500 13 6.500 4.500h19l3 8.500a3.100 3.100 0 0 1-6.200 0 3.100 3.100 0 0 1-6.300 0 3.100 3.100 0 0 1-6.300 0 3.100 3.100 0 0 1-6.200 0z" fill="#e2463a" ${O}/><path d="M11.200 5.500 9.800 13a3 3 0 0 0 6.200 0V5.500zM21 5.500l1.300 7.500a3 3 0 0 0 5.200 1.500L24.700 5.500z" fill="#fff2dc"/><path d="M6.500 4.500h19" ${O}/><path d="M18 19h5.500v8.500H18z" fill="#8a4f2a" ${O}/><path d="M8 19h6.500v4.500H8z" fill="#8fe3f0" ${O}/>`),
  gift:S(`<path d="M5 14h22v14H5z" fill="#e2463a" ${O}/><path d="M3.500 9.500h25V15h-25z" fill="#ff6a50" ${O}/><path d="M13.500 9.500h5V28h-5z" fill="#ffd257" ${O}/><path d="M16 9.500C13 3 6.500 3 7.500 7c.5 2 4.500 2.500 8.500 2.500 4 0 8-.5 8.500-2.500 1-4-5.500-4-8.500 2.500z" fill="#ffe08a" ${O}/>`),
  map:S(`<path d="M3 7.500 11.500 4l9 3.500L29 4v20.500L20.500 28l-9-3.500L3 28z" fill="#f3dcae" ${O}/><path d="M11.500 4v20.500l9 3.500V7.500z" fill="#d9b27a"/><path d="M11.500 4v20.500M20.500 7.500V28" stroke="#2b1710" stroke-width="1.500"/><path d="M6 20c3-1 3-5 6-5s3 4 6 3" stroke="#a8642e" stroke-width="2" stroke-dasharray="2.500 2.500" stroke-linecap="round"/><path d="M24 9.500a3.400 3.400 0 0 1 3.400 3.400c0 2.600-3.400 6-3.400 6s-3.400-3.400-3.400-6A3.400 3.400 0 0 1 24 9.500z" fill="#e2463a" stroke="#2b1710" stroke-width="1.400"/>`),
  men:S(`<path d="M5 8h22M5 16h22M5 24h22" stroke="#2b1710" stroke-width="6" stroke-linecap="round"/><path d="M5 8h22M5 16h22M5 24h22" stroke="#f6e3bd" stroke-width="3" stroke-linecap="round"/>`)};
 const put=(el,ic)=>{if(!el)return;const s=el.querySelector(":scope>svg,:scope>.ring>svg");if(s&&!s.classList.contains("ix"))s.outerHTML=ic;};
 const icons=()=>{for(const b of bbar.querySelectorAll("b[data-k]"))put(b,IC[b.dataset.k]);put(document.getElementById("dbtn"),IC.gift);put(document.getElementById("menubtn"),IC.men);put(document.getElementById("quest"),IC.gor);const t=document.getElementById("tpbtn");if(t&&!t.querySelector("svg"))t.innerHTML=IC.map;};
 icons();setInterval(icons,1000);// görev düğmesi yeniden çizilince simge yenilenir
 // ---- biçimler ----
 const st="linear-gradient(#6c5e61,#4a3f43 52%,#372e32)",bv="inset 0 2px 0 rgba(255,236,205,.28),inset 0 -3px 0 rgba(0,0,0,.32)",oct="polygon(29% 0,71% 0,100% 29%,100% 71%,71% 100%,29% 100%,0 71%,0 29%)";
 const css=document.createElement("style");css.textContent=`
:root{--gd:#d9ae66;--sd:#c9a273}
/* alt bar: sur gibi mazgallı taş sıra */
#bbar{background:linear-gradient(#3d3438,#1f191c);border-top:0;box-shadow:0 -6px 16px rgba(0,0,0,.35);padding-left:5px;padding-right:5px;gap:5px}
#bbar::before{content:"";position:absolute;left:0;right:0;top:-10px;height:14px;background:linear-gradient(rgba(255,240,210,.35),transparent 4px) 0 0/100% 100%,repeating-linear-gradient(90deg,#c9a273 0 17px,#8a6a48 17px 18.500px,transparent 18.500px 30px);-webkit-mask:linear-gradient(#000 0 10px,transparent 10px),linear-gradient(#000,#000);-webkit-mask:repeating-linear-gradient(90deg,#000 0 18.500px,transparent 18.500px 30px);mask:repeating-linear-gradient(90deg,#000 0 18.500px,transparent 18.500px 30px)}
#bbar::after{content:"";position:absolute;left:0;right:0;top:0;height:6px;background:linear-gradient(#dcb98a,#a47f55 60%,#6f5236);box-shadow:0 2px 0 rgba(0,0,0,.35)}
#bbar b{margin:10px 0 5px;border-radius:9px;background:${st};box-shadow:${bv},0 0 0 1.5px #1a1416;font-size:10.5px;color:#f3e6d2;gap:1px;text-shadow:0 1px 0 #1a1416,0 0 3px #1a1416;z-index:1}
#bbar b svg{width:29px;height:29px;filter:drop-shadow(0 2px 0 rgba(0,0,0,.35))}
#bbar b.soon{opacity:1;color:#f3e6d2}#bbar b[data-k="etk"]{color:#f3e6d2}
#bbar b.on,#bbar b[data-k="etk"].on{color:#fff;background:linear-gradient(var(--q1),var(--q2));box-shadow:inset 0 2px 0 rgba(255,255,255,.5),inset 0 -3px 0 var(--q3),0 0 0 1.5px #1a1416,0 0 16px rgba(var(--qg),.7)}#bbar b.on svg{color:inherit;filter:drop-shadow(0 2px 0 rgba(0,0,0,.35))}
#bbar b.on::after{display:none}
#bbar b.mid,#bbar b.mid.on{background:none;box-shadow:none;margin:0;padding-bottom:8px;flex:1.15;z-index:2;color:#ffe9b8}
#bbar b.mid .ring,#bbar b.mid.on .ring{position:relative;width:70px;height:70px;margin-top:-42px;border:0;border-radius:0;background:none;box-shadow:none;filter:drop-shadow(0 4px 0 #1a1416) drop-shadow(0 0 9px rgba(var(--qg),.55))}
#bbar b.mid .ring:before{content:"";position:absolute;inset:0;clip-path:${oct};background:linear-gradient(#ffe3a0,#c98f3c 55%,#8a5a22)}
#bbar b.mid .ring:after{content:"";position:absolute;inset:5px;clip-path:${oct};background:radial-gradient(circle at 50% 32%,var(--q1),var(--q2) 72%)}#bbar b.mid.on .ring:after{background:radial-gradient(circle at 50% 32%,#fff,var(--q1) 55%,var(--q2))}
#bbar b.mid .ring svg,#bbar b.mid.on .ring svg{position:relative;z-index:1;width:40px;height:40px}
#bbar .gdot{top:-3px;right:-2px}#bbar b.mid .gdot{top:-24px;right:calc(50% - 32px);z-index:3}
/* üst: boydan boya şerit yerine ayrı taş plakalar */
#hband{background:none;border:0}
#hrow1{width:max-content;padding:5px 11px 5px 5px;margin-top:-1px;border-radius:12px;background:${st};border:2px solid var(--gd);box-shadow:${bv},0 3px 0 #1a1416,0 6px 12px rgba(0,0,0,.35);box-sizing:border-box}
#pport{width:40px;height:40px;border-radius:9px;border:2px solid #fff0c4;box-shadow:inset 0 2px 0 rgba(255,255,255,.4),0 2px 0 var(--q3)}
#nick{font-size:13px;max-width:26vw;color:#fff4dc}#pcol #xpb{width:min(29vw,118px);height:13px;border:1.5px solid #1a1416;border-radius:5px;background:#1f191c}#pcol #xpb i{background:linear-gradient(var(--q1),var(--q2))}#pcol #xpb span{line-height:10px}
#cur #gold,#cur #gem,#cur #tpc{border-radius:9px;background:${st};border:1.5px solid var(--gd);box-shadow:${bv},0 2px 0 #1a1416;color:#fff6e2;text-shadow:0 1px 0 #1a1416}#cur .plus{border-radius:6px}
#menubtn{border-radius:9px;background:${st};box-shadow:${bv},0 3px 0 #1a1416}#menubtn svg{width:20px;height:20px}
/* yan düğmeler: hepsi aynı taş blok */
#quest,#hrow2 #quest,#pkbar .pb12,#pkbar #tpbtn,#dbtn,#abtn{width:48px;height:48px;box-sizing:border-box;border-radius:11px;background:${st};border:2px solid var(--gd);box-shadow:${bv},0 4px 0 #1a1416,0 7px 12px rgba(0,0,0,.35)}
#quest svg,#hrow2 #quest svg,#pkbar .pb12 svg,#pkbar #tpbtn svg,#dbtn svg{width:32px;height:32px;filter:drop-shadow(0 2px 0 rgba(0,0,0,.35))}#pkbar #tpbtn{display:flex;align-items:center;justify-content:center;padding:0}
#quest u,#pkbar .pb12 u{background:#2a2225;border:1.5px solid var(--gd);border-radius:6px;color:#ffe7b4}
#pkbar{gap:17px;top:calc(env(safe-area-inset-top,0px) + 142px)}#pkbar [data-k=pkt]{background:linear-gradient(#d8584a,#7d2226);box-shadow:inset 0 2px 0 rgba(255,220,190,.45),inset 0 -3px 0 rgba(0,0,0,.3),0 4px 0 #1a1416,0 0 12px rgba(255,190,90,.5)}
#abtn{color:#fff0d0;font-size:12px;text-shadow:0 1px 0 #1a1416}#abtn.on{background:linear-gradient(var(--q1),var(--q2));color:#fff;border-color:#fff0c4;box-shadow:inset 0 2px 0 rgba(255,255,255,.5),0 4px 0 var(--q3),0 0 18px rgba(var(--qg),.75)}
#dbtn,#abtn{bottom:calc(env(safe-area-inset-bottom,0px) + 88px)}#abg{bottom:calc(env(safe-area-inset-bottom,0px) + 122px);border-radius:7px;background:#42383c;border-color:var(--gd);color:#ffe7b4}
/* pencereler */
.upan .hd{padding:11px 12px 11px 16px;background:${st};border-bottom:3px solid var(--sd);box-shadow:${bv},0 4px 0 #1a1416,0 8px 16px rgba(0,0,0,.35);margin-bottom:12px;z-index:2;text-shadow:0 2px 0 #1a1416}
.upan .x,.htop .x,.sheet .sx,#modal .x{border-radius:9px;background:linear-gradient(#e0604a,#93291f);border:2px solid #ffd9b0;box-shadow:inset 0 2px 0 rgba(255,255,255,.35),0 2px 0 #1a1416}
.upan .tabsbar{border-radius:11px;border:2px solid #1a1416;background:#2c2528}.upan .tb,.flt b,.spg b{border-radius:8px}.upan .tb.on,.flt b.on,.spg b.on{box-shadow:inset 0 2px 0 rgba(255,255,255,.4),0 2px 0 var(--q3);text-shadow:0 1px 1px rgba(0,0,0,.5)}
.big12,#up_mag .b,.adb{border-radius:10px;border:1.5px solid rgba(26,20,22,.75);text-shadow:none}
.evc,.q1,.ban,.sc,.evh,.pko,.pkc,.pkf{border-radius:13px!important}.evc{border-width:2.500px;box-shadow:${bv},0 4px 0 #1a1416,0 8px 14px rgba(0,0,0,.35)}.evc .ex b{text-shadow:0 2px 0 #1a1416}
.cmp,.zr,.km,.evb,.evp,.evn,.pw1,.path>div,.zr2,.kbf div,.tbc,#up_dly .dd,#up_mag .kyr{border-radius:10px}
.bag,.sheet,.tbar{border-radius:14px 14px 0 0;box-shadow:0 -4px 0 var(--sd),0 -10px 26px rgba(0,0,0,.4)}
#menudd,#qpan,#q12,#adask,#tut .tb,#tppan .tpi,.gti{border-radius:13px}.it2{border-radius:11px}.it2 .pc{border-radius:8px}
#invui .bag,.bag{background:linear-gradient(#51464a,#251f22)!important}
#wnew .wnb{background:linear-gradient(#51464a,#2a2327)!important;border-radius:14px!important;border-color:var(--gd)!important}#wnew li{background:rgba(16,12,13,.45)!important;border-radius:9px!important}
body.uopen #perfhud,body.inv #perfhud{display:none!important}#perfhud{bottom:calc(env(safe-area-inset-bottom,0px) + 148px)!important}
#toast b{text-shadow:0 2px 0 #1a1416,0 3px 12px #000}`;document.head.appendChild(css);
 // ---- küçük harita: yeni haritaların renkleri, taş çerçeve ----
 const hx=s=>hex(s),MG=[["#8b6046","#cdb08a","#6e3428"],["#4d4358","#c4a067","#2c2433"],["#788a9f","#bdbbc8","#47637f"],["#3c4d37","#98a084","#26332b"],["#8b97ab","#a39c9e","#4e5162"]];
 window.__mmP=r=>r<5?{g:hx(MG[r][0]),p:hx(MG[r][1]),r:hx(MG[r][2]),l:hx(QC[r][0]),o:mulc(hx(MG[r][0]),0.62)}:null;
 window.__mmF=()=>({a:"#231c1f",b:"#e2bd84",c:"#7d5c3c",p:"#42383c",q:QC[Math.max(0,qr)][0]});
}
