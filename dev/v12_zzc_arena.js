// ================= v13: ARENA — başka oyuncuların Arin kopyalarıyla dövüş, 10 lig (I-II-III), 72 saatlik döngü, günlük ödül =================
// Rakibi yapay zekâ oynatır. Sunucu: Firestore (arena / test_arena). Rakip yetmezse sana yakın güçte "gezgin" rakipler eklenir.
const ACOL=CLD.test?"test_arena":"arena",AFREE=8,ABUY=50,ABUYMAX=5,ASEC=90,AANCH=Date.UTC(2026,11,14,21,0,0);
const aCyc=()=>Math.floor((Date.now()-AANCH)/(72*3600e3)),aDay=()=>Math.floor((Date.now()-AANCH)/864e5),aCycLeft=()=>(AANCH+(aCyc()+1)*72*3600e3-Date.now())/1000;
const ALG=[["Tahta","Wood","#9b6a3a"],["Bronz","Bronze","#cd7f32"],["Demir","Iron","#8a939e"],["Gümüş","Silver","#d5dce4"],["Altın","Gold","#f2c14e"],["Platin","Platinum","#7fe3d6"],["Elmas","Diamond","#7ab8ff"],["Usta","Master","#b07cff"],["Efsane","Legend","#ff6a4a"],["Göksel","Celestial","#fff2b0"]];
const ATOP=27;// basamak 0..26 = 9 lig × III-II-I, 27 = Göksel (bölünmez)
const aLgI=s=>Math.min(9,Math.floor(s/3)),aLgName=s=>{const L=ALG[aLgI(s)];return L2(L[0],L[1])+(s>=ATOP?"":" "+["III","II","I"][s%3]);},aLgCol=s=>ALG[aLgI(s)][2];
let aBadge=(s,sz)=>`<span class="albg" style="--c:${aLgCol(s)};width:${sz}px;height:${sz}px;font-size:${Math.round(sz*0.34)}px">${s>=ATOP?"★":["III","II","I"][s%3]}</span>`;
let ALS={day:-1,used:0,buy:0,cl:[]};try{const v=JSON.parse(localStorage.getItem("arin_arena")||"null");if(v)Object.assign(ALS,v);}catch(e){}
const alsSave=()=>{try{localStorage.setItem("arin_arena",JSON.stringify(ALS));}catch(e){}};
const alsDay=()=>{if(ALS.day!==aDay()){ALS.day=aDay();ALS.used=0;ALS.buy=0;alsSave();}};
const aLeft=()=>{alsDay();return AFREE+ALS.buy-ALS.used;};
const aOpen=()=>!!(window.__evA||PROG&&PROG.open&&PROG.open[0]);
const ARN={on:false,t:0,o:null,e:null,res:null,back:null,me:null,opps:null,st:"",err:"",rk:null,rkT:0,log:null,view:"",rfT:0,busy:false};window.ARN=ARN;
// ---- kendi Arin'inin kopyası (rakiplerin karşısına bu çıkar) ----
// gerçek saniyelik hasar: savaşta verdiğin hasar ölçülür (kombolar, özel vuruşlar dahil); veri yoksa formülden tahmin
let ADPS={d:0,t:0};try{const v=JSON.parse(localStorage.getItem("arin_dps")||"null");if(v&&v.t)ADPS=v;}catch(e){}
damageEnemy=(o=>function(e,amt,crit,op){if(!e.rv&&amt>0&&!ARN.on&&!ZG.on)ADPS.d+=amt;return o(e,amt,crit,op);})(damageEnemy);
setInterval(()=>{if(ARN.on||ZG.on||!PL.target||PL.dead>0)return;ADPS.t+=0.5;if(ADPS.t>120){ADPS.d*=0.5;ADPS.t*=0.5;}if(Math.random()<0.05)try{localStorage.setItem("arin_dps",JSON.stringify(ADPS));}catch(e){}},500);
function aDps(){const cr=Math.min(1,(EQ==="dagger"?0.25:0.15)+ST_crit()),f=HASW()?weapDamage()*(1+cr*(ST_cm()-1))*wRate(EQ,WEAP.tier)*ST_as()*1.4:10;return ADPS.t>=20?Math.max(f*0.6,Math.min(f*4,ADPS.d/ADPS.t)):f;}
function aSnap(){const cd=Math.max(0.3,atkCd());
 return{v:2,eq:EQ,t:WEAP.tier|0,s:!!WEAP.__s,z:[ZEQ.h,ZEQ.c,ZEQ.b],hp:Math.round(PL.hpMax),dmg:Math.max(1,Math.round(aDps()*cd)),cd:+Math.max(0.3,atkCd()).toFixed(2),rng:+Math.min(7,(curAtk().range||1.5)).toFixed(2),ms:+(SPEED*ST_ms()).toFixed(2),ls:+(((STV&&STV.ls)||0)*0.001).toFixed(4),rg:+(PL.regen||1).toFixed(1)};}
const aPw=()=>Math.max(1,Math.round(pwNow()));
// ---- sunucu ----
const aBase=()=>({n:PROF.nick.slice(0,16),lv:LV.l,pw:aPw(),s:aSnap(),ut:Date.now()});
async function aDoc(){const f=await fbInit();return{f,S:f.S,ref:f.S.doc(f.db,ACOL,f.uid)};}
async function aGroup(lgF,cyF,cpF,pl,pc,pp,L,X){const{f,S}=await aDoc(),col=S.collection(f.db,ACOL),out=new Map();
 const q1=await S.getDocs(S.query(col,S.where(lgF,"==",L),S.where(cyF,"==",X),S.limit(400)));q1.forEach(d=>{const v=d.data();out.set(d.id,{id:d.id,n:v.n,lv:v.lv,pw:v.pw,p:v[cpF]|0});});
 const q2=await S.getDocs(S.query(col,S.where(pl,"==",L),S.where(pc,"==",X),S.limit(400)));q2.forEach(d=>{const v=d.data();if(!out.has(d.id))out.set(d.id,{id:d.id,n:v.n,lv:v.lv,pw:v.pw,p:v[pp]|0});});
 return[...out.values()].filter(r=>r.p>0).sort((a,b)=>b.p-a.p||(a.id<b.id?-1:1));}
const aDayRew=(rk,lg)=>{const m=1+aLgI(lg)*0.25,d=rk===0?40:rk<3?30:rk<10?20:rk<15?12:6;return{d:Math.round(d*m),g:evRd(evAvg(hiR())*20)};};
const aCycRew=(mv,rk,lg)=>{if(lg>=ATOP)return rk===0?{d:500,k:10,s:1}:rk<3?{d:350,k:8}:rk<10?{d:250,k:6}:{d:150,k:4};const m=1+aLgI(lg)*0.25;return mv>0?{d:Math.round(60*m),k:3}:mv<0?{d:Math.round(10*m)}:{d:Math.round(30*m),k:1};};
async function aSync(){if(ARN.busy)return;ARN.busy=true;ARN.st="load";try{const{f,S,ref}=await aDoc();const sn=await S.getDoc(ref),C=aCyc(),D=aDay();
 if(!sn.exists()){const me=Object.assign(aBase(),{lg:0,clg:0,cy:C,cp:0,dlg:0,dy:D,dp:0,pcy:-1,pcp:0,pclg:0,pdy:-1,pdp:0,pdlg:0,w:0,l:0});await S.setDoc(ref,me);ARN.me=me;}
 else{const me=sn.data(),pops=[];
  if(me.dy!==D){if((me.dp|0)>0&&!ALS.cl.includes("d"+me.dy)){const g=await aGroup("dlg","dy","dp","pdlg","pdy","pdp",me.dlg,me.dy),rk=Math.max(0,g.findIndex(r=>r.id===f.uid));const w=aDayRew(rk,me.dlg);ALS.cl.push("d"+me.dy);pops.push([L2("Arena günlük ödülü","Arena daily reward"),w,L2(`Dünkü sıran: ${rk+1}. (${g.length} oyuncu)`,`Yesterday's rank: ${rk+1} (${g.length} players)`)]);}
   Object.assign(me,{pdy:me.dy,pdp:me.dp|0,pdlg:me.dlg,dy:D,dp:0,dlg:me.lg});}
  if(me.cy!==C){let mv=0;if((me.cp|0)>0&&!ALS.cl.includes("c"+me.cy)){const g=await aGroup("clg","cy","cp","pclg","pcy","pcp",me.clg,me.cy),n=g.length,rk=Math.max(0,g.findIndex(r=>r.id===f.uid));
    if(me.lg<ATOP&&rk<15)mv=1;else if(me.lg>0&&n>20&&rk>=n-5)mv=-1;const w=aCycRew(mv,rk,me.lg),from=me.lg;me.lg=Math.max(0,Math.min(ATOP,me.lg+mv));ALS.cl.push("c"+me.cy);
    pops.push([mv>0?L2("Lig atladın!","Promoted!"):mv<0?L2("Bir basamak düştün","Demoted one step"):L2("Arena döngüsü bitti","Arena cycle over"),w,`${aLgName(from)} → ${aLgName(me.lg)} · ${L2(`Sıran: ${rk+1}.`,`Rank: ${rk+1}`)}`]);}
   Object.assign(me,{pcy:me.cy,pcp:me.cp|0,pclg:me.clg,cy:C,cp:0,clg:me.lg,dlg:me.lg});}
  Object.assign(me,aBase());await S.setDoc(ref,me);ARN.me=me;if(ALS.cl.length>40)ALS.cl=ALS.cl.slice(-40);alsSave();
  for(const[t,w,s]of pops){evGive(w);await new Promise(r=>setTimeout(r,350));evPop(t,w,s);}}
 ARN.st="ok";ARN.err="";aLogLoad();if(!ARN.opps)aFind();if(!ARN.rk||Date.now()-ARN.rkT>60000)aRank();}
 catch(e){ARN.st="err";ARN.err=String(e&&e.message||e);console.warn("arena",e);}finally{ARN.busy=false;aRe();}}
async function aSave(){if(!ARN.me)return;try{const{S,ref}=await aDoc();Object.assign(ARN.me,aBase());await S.setDoc(ref,ARN.me);}catch(e){console.warn("arena save",e);}}
// ---- rakipler: gücü sana yakın gerçek oyuncular; yetmezse gezginler ----
const ANM=["Kaan","Elif","Mert","Zeynep","Arda","Defne","Emir","Ayşe","Burak","Selin","Deniz","Ece","Oğuz","Nil","Kerem","Duru","Leo","Mia","Noah","Luna","Ivan","Sofia","Omar","Yuki","Ravi","Lena","Malik","Aria"];
function aBot(k){const me=aSnap(),f=[0.82,0.95,1.1][k%3]*(0.97+Math.random()*0.06),ws=["staff","hammer","dagger","bow","sword"].filter(w=>WSTATE[w]),eq=ws[Math.floor(Math.random()*ws.length)]||EQ,lv=Math.max(1,LV.l+Math.round((f-1)*12));
 const s=Object.assign({},me,{eq,t:Math.max(0,Math.min(6,me.t+(f>1.05?1:0)-(f<0.9&&me.t>0?1:0))),s:false,hp:Math.round(me.hp*f),cd:eq==="hammer"?1.4:eq==="dagger"?0.55:eq==="bow"?0.8:me.cd,dmg:Math.max(1,Math.round(me.dmg/me.cd*f*(eq==="hammer"?1.4:eq==="dagger"?0.55:eq==="bow"?0.8:me.cd))),rng:eq==="bow"?6:eq==="hammer"?1.9:eq==="dagger"?1.5:me.rng});
 const nm=ANM[Math.floor(Math.random()*ANM.length)]+(Math.random()<0.5?"":String(Math.floor(Math.random()*90)+10));return{id:"bot"+k+Date.now(),bot:1,n:nm,lv,pw:Math.round(aPw()*f),lg:ARN.me?ARN.me.lg:0,s};}
async function aFind(){ARN.opps=null;aRe();const my=aPw(),L=[];try{const{f,S}=await aDoc();const q=await S.getDocs(S.query(S.collection(f.db,ACOL),S.where("pw",">=",Math.floor(my*0.7)),S.where("pw","<=",Math.ceil(my*1.35)),S.orderBy("pw"),S.limit(40)));
  q.forEach(d=>{if(d.id===f.uid)return;const v=d.data();if(v&&v.s&&v.s.hp>0)L.push({id:d.id,n:v.n,lv:v.lv,pw:v.pw,lg:v.lg|0,s:v.s});});}catch(e){console.warn("arena find",e);}
 for(let i=L.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[L[i],L[j]]=[L[j],L[i]];}const pick=L.slice(0,3);let k=0;while(pick.length<3){const b=aBot(k++);if(pick.some(q=>q.n.replace(/\d+$/,"")===b.n.replace(/\d+$/,""))&&k<20)continue;pick.push(b);}pick.sort((a,b)=>a.pw-b.pw);ARN.opps=pick;aRe();}
async function aRank(){if(!ARN.me)return;try{ARN.rk=await aGroup("clg","cy","cp","pclg","pcy","pcp",ARN.me.clg,ARN.me.cy);}catch(e){ARN.rk=[];}ARN.rkT=Date.now();aRe();}
async function aLogLoad(){try{const{f,S}=await aDoc();const q=await S.getDocs(S.query(S.collection(f.db,ACOL,f.uid,"log"),S.orderBy("t","desc"),S.limit(8)));const L=[];q.forEach(d=>L.push(d.data()));ARN.log=L;aRe();}catch(e){ARN.log=[];}}
// ---- dövüş: kulenin arena alanında; rakip bir düşman gibi davranır, Arin modeliyle çizilir ----
ETYPE.rival={name:L2("Rakip","Rival"),hp:1,dmg:1,speed:4,range:1.5,cd:1,r:0.32,hpY:2.25};FXC.rival=FXC.haydut||FXC.guard;
const ahEl=document.createElement("div");ahEl.id="ahud";ahEl.innerHTML=`<div class="ah1"><b class="an1"></b><div class="ab"><i></i><span></span></div></div><div class="aht"><small>${L2("SÜRE","TIME")}</small><b></b></div><div class="ah1 r"><b class="an2"></b><div class="ab"><i></i><span></span></div></div><u>✕</u>`;document.body.appendChild(ahEl);
ahEl.querySelector("u").addEventListener("pointerdown",e=>{e.stopPropagation();e.preventDefault();if(ARN.on&&!ARN.res)aFinish(false,L2("Dövüşten çekildin","You left the fight"));});
function aGo(o){if(ARN.on||ZG.on||PL.dead>0||!HASW())return;if(aLeft()<=0){banner(L2("Bugünkü hakların bitti","No fights left today"),L2("Yarın yenilenir","Refills tomorrow"));return;}
 ALS.used++;alsSave();closeAllPanels();const[cx,cz]=zMid();fadeEl.innerHTML="";fadeEl.style.opacity=1;window.__freeze=true;
 setTimeout(()=>{ARN.on=true;ARN.res=null;ARN.o=o;ARN.t=ASEC;ARN.back=[P.x,P.z];ARN.pk=PROF.nick;navOff();P.x=cx-3;P.z=cz;P.vx=P.vz=0;P.spd=0;P.yaw=P.tYaw=Math.PI/2;cam.x=P.x;cam.z=P.z;PL.target=null;PL.hp=PL.hpMax;PL.dead=0;PL.inv=1;
  AUTO.ax=cx;AUTO.az=cz;FLOW=null;updRegion(0.001);ENVS=null;updRegion(0.6);THEMES[ZR].name=nameEl.textContent="Arena";streamChunks(60);document.body.classList.add("arn");window.__freeze=false;fadeEl.style.opacity=0;ARN.wait=true;toastEl.style.opacity=0;aIntro(o,()=>{if(!ARN.on||ARN.o!==o||ARN.res){avEl.className="";return;}ARN.wait=false;aSpawn(o,cx+3,cz);});},380);}
const avEl=document.createElement("div");avEl.id="avs";document.body.appendChild(avEl);
function aIntro(o,done){const me=ARN.me,ml=me?me.lg:0,ol=o.lg|0,pc=(n,lg,lv,pw,r)=>`<div class="avp ${r?"r":""}">${aBadge(lg,58)}<b>${String(n).replace(/</g,"")}</b><small>${aLgName(lg)}</small><span>${L2("Sv ","Lv ")}${lv} · ${L2("Güç","Power")} ${fmtN(pw)}</span></div>`;
 avEl.innerHTML=`<div class="avc">${pc(PROF.nick,ml,LV.l,aPw(),0)}<div class="avx">VS</div>${pc(o.n,ol,o.lv,o.pw,1)}</div><div class="avn"></div>`;avEl.className="show";vib([30,40,60]);
 const n=avEl.querySelector(".avn"),seq=["3","2","1",L2("SAVAŞ!","FIGHT!")];let i=0;
 setTimeout(function step(){if(i===0)avEl.classList.add("cnt");n.textContent=seq[i];n.classList.remove("pop");void n.offsetWidth;n.classList.add("pop");vib(i<3?15:[40,30,80]);i++;if(i<seq.length)setTimeout(step,650);else setTimeout(()=>{avEl.className="";done();},600);},1500);}
function aSpawn(o,x,z){const s=Object.assign({},o.s);if(!(s.v>=2)){s.hp=s.hp*(window.HPK||1);s.rg=(s.rg||1)*(window.HPK||1);}o.s=s;const T=ETYPE.rival;T.speed=Math.max(2.6,Math.min(5,s.ms||4));T.range=Math.max(1.2,Math.min(6.5,s.rng||1.5));T.cd=Math.max(0.35,s.cd||1);
 const e={t:"rival",r:Math.min(4,hiR()),rv:o,tmp:true,lv:o.lv,camp:{x,z,field:null,id:-1},hx:x,hz:z,x,z,yaw:-Math.PI/2,tYaw:-Math.PI/2,spd:0,phase:0,hpMax:s.hp,hp:s.hp,dmg:s.dmg,state:"chase",cd:1.2,atk:0,hitDone:false,dead:0,respawn:1e9,flash:0,wander:1,wx:x,wz:z,seed:1,showHp:9,sc:1,elite:false,rise:0,aw:Math.min(0.85,Math.max(0.3,T.cd*0.8))};
 ARN.e=e;ENEMIES.push(e);FX.push({k:"pillar",x,y:0,z,t:0,life:0.8,r:0.8,col:"255,120,60"});}
function aTick(dt){if(!ARN.on)return;const[cx,cz]=zMid(),e=ARN.e;if(Math.hypot(P.x-cx,P.z-cz)>ZRAD+1.5){P.x=cx;P.z=cz;}if(ARN.wait){aHud();return;}
 if(e){if(e.state!=="dead"){if(e.state==="return"||e.state==="idle")e.state="chase";e.showHp=9;if(Math.hypot(e.x-cx,e.z-cz)>ZRAD+1){e.x=cx;e.z=cz;}e.hp=Math.min(e.hpMax,e.hp+(e.rv.s.rg||0)*dt);}
  else if(!ARN.res)aFinish(true,L2("Rakibi yendin!","You beat your rival!"));if(e.state!=="dead"&&e.hp<=0){e.hp=0;e.dead=0.001;e.state="dead";}}
 if(!ARN.res){ARN.t-=dt;if(ARN.t<=0){const a=PL.hp/PL.hpMax,b=e?e.hp/e.hpMax:0;aFinish(a>b,a>b?L2("Süre doldu, canın daha fazla","Time up, you had more health"):L2("Süre doldu, rakibin canı daha fazla","Time up, your rival had more health"));}}
 aHud();}
function aHud(){const h=ahEl,e=ARN.e,o=ARN.o;h.querySelector(".an1").textContent=PROF.nick;h.querySelector(".an2").textContent=o?o.n:"";const bi=h.querySelectorAll(".ab i"),bs=h.querySelectorAll(".ab span");
 bi[0].style.width=Math.max(0,PL.hp/PL.hpMax*100)+"%";bs[0].textContent=fmtN(Math.max(0,Math.round(PL.hp)))+" / "+fmtN(PL.hpMax);
 const sh=o?(o.s.v>=2?o.s.hp:o.s.hp*(window.HPK||1)):1,eh=e?e.hp:sh,em=e?e.hpMax:sh;bi[1].style.width=Math.max(0,eh/em*100)+"%";bs[1].textContent=fmtN(Math.max(0,Math.round(eh)))+" / "+fmtN(em);
 const t=Math.max(0,Math.ceil(ARN.t)),tb=h.querySelector(".aht b");tb.textContent=t;tb.classList.toggle("lo",t<=10&&!ARN.wait);}
function aFinish(win,why){if(ARN.res)return;ARN.wait=false;avEl.className="";ARN.res={win,why};PL.target=null;if(ARN.e&&ARN.e.state!=="dead"){ARN.e.state="ret2";ARN.e.atk=0;}if(win){riseK("255,214,90","255,244,206",1);vib([40,30,90]);}banner(win?L2("ZAFER!","VICTORY!"):L2("YENİLGİ","DEFEAT"),why);setTimeout(aEnd,1700);}
function aEnd(){if(!ARN.on)return;const r=ARN.res||{win:false,why:""},o=ARN.o,b=ARN.back;ENEMIES=ENEMIES.filter(x=>x!==ARN.e);ARN.e=null;ARN.on=false;document.body.classList.remove("arn");fadeEl.innerHTML="";fadeEl.style.opacity=1;window.__freeze=true;
 setTimeout(()=>{P.x=b[0];P.z=b[1];P.vx=P.vz=0;P.spd=0;cam.x=P.x;cam.z=P.z;PL.hp=PL.hpMax;PL.dead=0;PL.inv=2;PL.target=null;AUTO.ax=P.x;AUTO.az=P.z;FLOW=null;ENVS=null;updRegion(0.6);THEMES[ZR].name=ZNM;DISC[ZR]=false;COV[ZR]=1;save();streamChunks(60);window.__freeze=false;fadeEl.style.opacity=0;
  const up=o&&(o.lg>(ARN.me?ARN.me.lg:0)||o.pw>aPw()*1.15),dp=r.win?(o&&o.rvg?35:20+(up?10:0)):-8,w=r.win?{g:evRd(evAvg(hiR())*12)}:{};if(r.win)evGive(w);
  if(ARN.me){const m=ARN.me;m.cp=Math.max(0,(m.cp|0)+dp);m.dp=Math.max(0,(m.dp|0)+dp);if(r.win)m.w=(m.w|0)+1;else m.l=(m.l|0)+1;aSave();if(o&&!o.bot)aLog(o,r.win);}
  ARN.opps=null;setTimeout(()=>{aResult(r,dp,w);EVN="arn";if(aOpen())aFind();},450);},420);}
const arEl=document.createElement("div");arEl.id="ares";document.body.appendChild(arEl);arEl.addEventListener("pointerdown",e=>e.stopPropagation());
function aResult(r,dp,w){const me=ARN.me,pts=me?me.cp|0:0;
 arEl.innerHTML=`<div class="arcd ${r.win?"w":"l"}"><div class="artx">${r.win?L2("ZAFER","VICTORY"):L2("YENİLGİ","DEFEAT")}</div><p>${r.why}</p>
  <div class="arp"><b class="${dp>0?"up":"dn"}">${dp>0?"+":""}${dp}</b><span>${L2("puan","points")}</span></div>
  <div class="arl">${aBadge(me?me.lg:0,40)}<div><b>${me?aLgName(me.lg):""}</b><small>${L2("Bu döngüdeki puanın","Your points this cycle")}: ${pts}</small><div class="arb"><i style="width:0%"></i></div><small class="ark2">${L2("Sıran hesaplanıyor…","Checking your rank…")}</small></div></div>
  ${w&&w.g?`<div class="evg">${evIc(w)}</div>`:""}<div class="big12 g arok">${L2("TAMAM","OK")}</div></div>`;
 arEl.className="show";vib(r.win?[40,30,90]:60);arEl.querySelector(".arok").onclick=()=>{arEl.className="";};
 (async()=>{await aRank();const L=ARN.rk||[],n=L.length,i=L.findIndex(x=>x.id===CLD.uid),k=arEl.querySelector(".ark2"),b=arEl.querySelector(".arb i");if(!k)return;
  if(i<0){k.textContent=L2("Henüz sıralamaya girmedin","Not ranked yet");return;}const top=me&&me.lg>=ATOP;
  k.textContent=top?L2(`Göksel sıralaması: ${i+1}. / ${n}`,`Celestial rank: ${i+1} / ${n}`):i<15?L2(`Sıran: ${i+1}. / ${n} · döngü bitince yükselirsin!`,`Rank ${i+1} / ${n} · you'll move up when the cycle ends!`):L2(`Sıran: ${i+1}. / ${n} · ilk 15'e ${L[14]?L[14].p-pts+1:"?"} puan kaldı`,`Rank ${i+1} / ${n} · ${L[14]?L[14].p-pts+1:"?"} points to the top 15`);
  b.style.width=Math.max(4,Math.min(100,n<=1?100:(1-i/(n-1))*100))+"%";})();}
async function aLog(o,win){try{const{f,S}=await aDoc();await S.addDoc(S.collection(f.db,ACOL,o.id,"log"),{a:f.uid,n:PROF.nick.slice(0,16),w:!!win,t:Date.now()});}catch(e){console.warn("arena log",e);}}
updCombat=(o=>function(dt){o(dt);aTick(dt);})(updCombat);
damagePlayer=(o=>function(a){if(ARN.on){if(ARN.res)return;if(KAN.on)a=Math.round(a/1.2);if(PL.hp-a<=0&&!(PL.inv>0)){PL.hp=1;PL.inv=5;aFinish(false,L2("Arin yere düştü","Arin went down"));return;}}o(a);})(damagePlayer);
onKill=(o=>function(e){if(e.rv)return;o(e);})(onKill);
let aNoXp=false;gainXP=(o=>function(n,e){if(aNoXp||(e&&e.rv))return;o(n,e);})(gainXP);
damageEnemy=(o=>function(e,amt,crit,op){if(!e.rv)return o(e,amt,crit,op);if(ARN.res)return;aNoXp=true;try{o(e,amt,crit,op);}finally{aNoXp=false;}})(damageEnemy);
goldEst=(o=>function(e){return e&&e.rv?0:o(e);})(goldEst);
// rakibin üstünde adı ve ligi
drawMobTag=(o=>function(x,y,e){if(!e.rv)return o(x,y,e);oc.save();oc.font="900 13px system-ui";oc.textAlign="center";oc.textBaseline="bottom";oc.lineWidth=4;oc.strokeStyle="rgba(20,10,30,.9)";const t=e.rv.n+"  ·  "+L2("Sv ","Lv ")+e.rv.lv;oc.strokeText(t,x,y);oc.fillStyle="#ffd0c4";oc.fillText(t,x,y);oc.restore();})(drawMobTag);
// rakip Arin modeliyle çizilir: oyuncunun çizim durumu bir anlığına rakibinkiyle değiştirilir
enemyParts=(o=>function(e){return e.rv?[]:o(e);})(enemyParts);
m3Enemy=(o=>function(e,dt){if(!e.rv)return o(e,dt);try{aDraw(e,dt);}catch(x){console.warn("rival draw",x);}return null;})(m3Enemy);
function aDraw(e,dt){const m=SK.want("arin");if(!m)return;if(!e._ai)e._ai=SK.inst("arin");const s=e.rv.s;
 const sP=Object.assign({},P),sL=Object.assign({},LEGS),sD=PL.dead,sEQ=EQ,sW=WEAP,sZ=ZEQ,sH=M3.hero,sk=[M3.wk,M3.carry,M3.carryR],sC=CMB.cur;
 try{P.x=e.x;P.z=e.z;P.yaw=e.yaw;P.tYaw=e.tYaw;P.spd=e.spd;P.moving=e.spd>0.12;P.atk=e.atk>0?Math.min(0.999,e.atk):0;P.flash=e.flash;P.hold=0;PL.dead=e.state==="dead"?Math.max(0.001,e.dead):0;
  EQ=s.eq&&M3.W[s.eq]?s.eq:"staff";WEAP={tier:Math.max(0,Math.min(6,s.t|0)),lvl:1,__s:!!s.s};ZEQ={h:s.z?s.z[0]:-1,c:s.z?s.z[1]:-1,b:s.z?s.z[2]:-1};M3.hero=e._ai;if(e._lg)Object.assign(LEGS,e._lg);M3.wk=e._wk||0;M3.carry=e._cr||0;M3.carryR=e._crr||0;CMB.cur=null;
  if(m3Hero(dt)){const Mh=m3HeroM();SK.submit(M3.hero,Mh,e.flash>0?[2.2,1.4,1.3]:[1.12,0.92,0.9]);m3Weapon(Mh);}
  e._wk=M3.wk;e._cr=M3.carry;e._crr=M3.carryR;e._lg=Object.assign({},LEGS);}
 finally{for(const k in P)if(!(k in sP))delete P[k];Object.assign(P,sP);Object.assign(LEGS,sL);PL.dead=sD;EQ=sEQ;WEAP=sW;ZEQ=sZ;M3.hero=sH;[M3.wk,M3.carry,M3.carryR]=sk;CMB.cur=sC;}}
// ---- Etkinlik sekmesi: Arena kartı ve sayfası ----
const aRe=()=>{if(UIP.k==="etk"&&EV==="arn")renderPanel("etk");};
const aBad=/amk|aq\b|orospu|piç|pic\b|sik|yarra|göt|got\b|ibne|fuck|shit|bitch|nigg|whore|cunt|dick/i;
evHome=(o=>function(){const h=o();if(!aOpen())return h;const me=ARN.me,t=me?`${aLgName(me.lg)} · ${me.cp|0} ${L2("puan","pts")}`:L2("Başka oyuncuların Arin'leriyle dövüş","Fight other players' Arins");
 return evCard("arn","ar",L2("Arena","Arena"),t+` · <em>${aLeft()}/${AFREE+ALS.buy}</em>`,[L2("GİR","ENTER")],aLeft()>0)+h;})(evHome);
function aHTML(){const me=ARN.me,c=aCycLeft(),hd=`<div class="evb"><u class="b back">‹</u><div><b>Arena</b><small>${L2("Döngü bitimine","Cycle ends in")} <u data-at>${mmss(c)}</u></small></div></div>`;
 if(PROF.nick.charAt(0)==="#")return hd+`<div class="anm">${window.ANMH?ANMH():""}<b>${L2("Arenada görünecek adını seç","Choose your arena name")}</b><div class="nkrow"><input id="anin" maxlength="16" placeholder="${L2("Adın","Your name")}"><b class="save asv">${L2("Kaydet","Save")}</b></div><small class="aer"></small></div>`;
 if(!me)return hd+`<div class="anl">${ARN.st==="err"?L2("Sunucuya bağlanılamadı. İnternetini kontrol et.","Couldn't reach the server. Check your connection.")+`<div class="big12 g arty" style="margin-top:12px">${L2("TEKRAR DENE","RETRY")}</div>`:L2("Arena yükleniyor…","Loading arena…")}</div>`;
 const left=aLeft(),cb=ABUY,can=ALS.buy<ABUYMAX;
 const rk=ARN.rk,ri=rk?rk.findIndex(x=>x.id===CLD.uid):-1;
 let h=hd+`<div class="ahero"><div class="alb">${aBadge(me.lg,84)}</div><div class="ax"><small>${L2("LİGİN","LEAGUE")}</small><b style="color:${aLgCol(me.lg)}">${aLgName(me.lg)}</b><span>${me.cp|0} ${L2("puan","points")} · ${me.w|0}${L2("G","W")} ${me.l|0}${L2("M","L")}</span>${rk?`<div class="arb"><i style="width:${ri<0?0:Math.max(4,(1-ri/Math.max(1,rk.length-1))*100)}%"></i></div><small class="ars">${ri<0?L2("Bu döngüde henüz dövüşmedin","No fights this cycle yet"):L2(`Sıran: ${ri+1}. / ${rk.length}`,`Rank: ${ri+1} / ${rk.length}`)+(me.lg<ATOP?(ri<15?L2(" · yükselme sırasındasın"," · in promotion zone"):""):"")}</small>`:""}</div></div>
  <div class="cmp afr"><span>${L2("Bugünkü dövüş hakkın","Fights left today")} <b>${left}/${AFREE+ALS.buy}</b></span>${left<=0&&can?`<div class="big12 g abuy">+1 · ${cb} 💎</div>`:""}</div>
  <div class="sc2">${L2("Rakipler","Rivals")} <i class="aref ${Date.now()-ARN.rfT<10000?"off":""}">↻</i></div><div class="aops">`;
 if(!ARN.opps)h+=`<div class="anl">${L2("Rakip aranıyor…","Finding rivals…")}</div>`;
 else for(let i=0;i<ARN.opps.length;i++){const o=ARN.opps[i],d=o.pw/aPw();const ws=o.s||{},wi=ws.s&&window.SIMG?SIMG[ws.eq]:(WIMG[ws.eq]||[])[ws.t|0],zt=ws.z?Math.max(...ws.z):-1;
  h+=`<div class="aop">${aBadge(o.lg|0,38)}<div class="aw">${wi?`<img src="${wi}" alt="">`:""}</div><div class="ax"><b>${o.n.replace(/</g,"")}</b><span>${aLgName(o.lg|0)} · ${L2("Sv ","Lv ")}${o.lv}</span><span>${L2("Güç","Power")} <em style="color:${d>1.1?"#ff8a7a":d<0.9?"#8df07a":"#ffe08a"}">${fmtN(o.pw)}</em>${zt>=0?` · ${L2("Zırh","Armor")} <em style="color:${TIER_COL[zt]}">${TIER_NAMES[zt]}</em>`:""}</span></div><div class="big12 ${left>0&&HASW()?"g":"no"} afg" data-o="${i}">${L2("SAVAŞ","FIGHT")}</div></div>`;}
 h+=`</div><div class="sc2">${L2("Lig sıralaması","League ranking")} <small>${aLgName(me.clg)}</small></div>`;
 if(ARN.view!=="rank")h+=`<div class="pall" style="position:static"><div class="big12 arkb">${L2("SIRALAMAYI GÖSTER","SHOW RANKING")}</div></div>`;
 else if(!ARN.rk)h+=`<div class="anl">${L2("Yükleniyor…","Loading…")}</div>`;
 else{const L=ARN.rk,n=L.length;h+=`<div class="arks">`+(n?L.slice(0,50).map((r,i)=>`<div class="ark ${r.id===CLD.uid?"me":""} ${i<15&&me.clg<ATOP?"aku":""} ${n>20&&i>=n-5?"akd":""}"><b>${i+1}</b><span>${String(r.n||"?").replace(/</g,"")}</span><em>${r.p}</em></div>`).join(""):`<div class="anl">${L2("Bu döngüde henüz kimse dövüşmedi","Nobody has fought this cycle yet")}</div>`)+`</div>`;}
 if(ARN.log&&ARN.log.length){h+=`<div class="sc2">${L2("Sen yokken","While you were away")}</div><div class="alog">`+ARN.log.map(l=>`<div><b>${String(l.n||"?").replace(/</g,"")}</b> ${l.w?L2("seni yendi","beat you"):L2("sana yenildi","lost to you")}</div>`).join("")+`</div>`;}
 h+=`<p class="nt">${L2("Her 72 saatte bir döngü biter: ligindeki ilk 15 bir basamak yükselir, son 5 bir basamak düşer. Her gün sıralamana göre ödül alırsın. Göksel ligde sadece sıralama vardır. Galibiyet +20 puan (güçlü rakibe +30), yenilgi −8.","Every 72 hours a cycle ends: the top 15 of your league move up a step, the bottom 5 move down. You get a reward every day by your rank. Celestial league is ranking only. Win +20 points (+30 vs a stronger rival), loss −8.")}</p>`;return h;}
renderPanel=(o=>function(k){if(k!=="etk"||EV!=="arn")return o.apply(this,arguments);if(!aOpen()){EV=null;return o.apply(this,arguments);}
 const b0=PAN.etk.querySelector(".bd"),top=b0&&b0.dataset.ev==="arn"?b0.scrollTop:-1;shell("etk",__T("Etkinlik"),"",aHTML());const p=PAN.etk,bd=p.querySelector(".bd");bd.dataset.ev="arn";
 const re=()=>{renderPanel("etk");};p.querySelector(".back").onclick=()=>{EV=null;ARN.view="";renderPanel("etk");};
 const sv=p.querySelector(".asv");if(sv)sv.onclick=()=>{const v=p.querySelector("#anin").value.trim().replace(/\s+/g," ");const er=p.querySelector(".aer");if(v.length<3||v.length>16||!/^[\p{L}\p{N} _.-]+$/u.test(v)){er.textContent=L2("3-16 harf ya da rakam olmalı","Use 3-16 letters or digits");return;}if(aBad.test(v)){er.textContent=L2("Bu ad kullanılamaz","This name can't be used");return;}PROF.nick=v;saveProf();updHUD();ARN.syncT=0;re();};
 const rt=p.querySelector(".arty");if(rt)rt.onclick=()=>{ARN.st="";ARN.syncT=Date.now();aSync();re();};
 const rf=p.querySelector(".aref");if(rf)rf.onclick=()=>{if(Date.now()-ARN.rfT<10000)return;ARN.rfT=Date.now();vib(10);aFind();};
 const by=p.querySelector(".abuy");if(by)by.onclick=()=>{if(ALS.buy>=ABUYMAX||GEM.d<ABUY){banner(L2("Yeterli elmas yok","Not enough gems"),"");return;}GEM.d-=ABUY;saveGem();updGem(true);ALS.buy++;alsSave();vib(20);re();};
 const rk=p.querySelector(".arkb");if(rk)rk.onclick=()=>{ARN.view="rank";aRank();};
 p.querySelectorAll(".afg").forEach(el=>el.onclick=()=>{const op=ARN.opps&&ARN.opps[+el.dataset.o];if(!op)return;if(!HASW()){banner(L2("Önce bir silah kuşan","Equip a weapon first"),"");return;}if(aLeft()<=0){banner(L2("Bugünkü hakların bitti","No fights left today"),L2("Elmasla hak alabilirsin","You can buy more with gems"));return;}aGo(op);});
 // sayfa açılınca sunucudan tazelenir (dakikada en çok bir kez)
 if(!ARN.busy&&ARN.st!=="err"&&PROF.nick.charAt(0)!=="#"&&Date.now()-(ARN.syncT||0)>60000){ARN.syncT=Date.now();setTimeout(aSync,0);}
 if(top>=0)bd.scrollTop=top;})(renderPanel);
setInterval(()=>{if(UIP.k==="etk"&&EV==="arn"){const t=PAN.etk.querySelector("[data-at]");if(t)t.textContent=mmss(aCycLeft());}},1000);
// açılış duyurusu: Uruşa bitince bir kez
{let was=aOpen();setInterval(()=>{const n=aOpen();if(n&&!was&&!window.__evA){setTimeout(()=>banner(L2("Arena açıldı!","Arena unlocked!"),L2("Etkinlik sekmesinde başka oyuncularla dövüş","Fight other players in the Events tab")),3200);}was=n;},2000);}
{const css=document.createElement("style");css.textContent=`
 .evc.ar{background:linear-gradient(100deg,#8a1d2c,#2a0d18);border-color:#ffb070}.ar .ea{background:radial-gradient(circle at 50% 50%,rgba(255,120,80,.5),transparent 66%)}.ar .ea:after{content:"⚔";position:absolute;left:0;right:0;top:50%;margin-top:-30px;text-align:center;font:900 52px/60px system-ui;color:#ffe0b0;text-shadow:0 0 18px rgba(255,140,80,.9),0 3px 0 #5a1a0c}
 .albg{display:inline-flex;align-items:center;justify-content:center;flex:none;border-radius:50%;font-weight:900;font-family:var(--fN);color:#1b1029;background:radial-gradient(circle at 35% 30%,#fff,var(--c) 45%,color-mix(in srgb,var(--c) 55%,#000));border:2px solid rgba(255,255,255,.85);box-shadow:0 0 12px var(--c),0 3px 0 rgba(0,0,0,.45)}
 .ahero{display:flex;align-items:center;gap:14px;margin:0 2px 10px;padding:14px;border-radius:20px;border:2px solid var(--gd);background:linear-gradient(100deg,#4b1d3a,#1d1230)}.ahero .ax small{display:block;font:800 10.5px var(--fN);letter-spacing:2px;color:#ffdf94}.ahero .ax b{display:block;font:900 24px/1.15 var(--fT)}.ahero .ax span{display:block;margin-top:3px;font:700 12.5px var(--fN);opacity:.9}
 .afr{display:flex;align-items:center;justify-content:space-between;padding:10px 12px!important;border-radius:14px}.afr b{color:#ffe08a}.abuy{padding:8px 12px!important;font-size:12.5px!important}
 .sc2 .aref{float:right;font-style:normal;cursor:pointer;width:28px;height:24px;line-height:24px;text-align:center;border-radius:9px;background:rgba(122,85,160,.6)}.sc2 .aref.off{opacity:.35}.sc2 small{font:700 11px var(--fN);opacity:.75;margin-left:6px}
 .aops{display:flex;flex-direction:column;gap:8px;margin:0 2px 10px}.aop{display:flex;align-items:center;gap:11px;padding:9px 10px;border-radius:15px;background:rgba(27,16,41,.92);border:1.5px solid rgba(255,255,255,.08)}.aop .ax{flex:1;min-width:0}.aop .ax b{display:block;font:900 15px var(--fN);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.aop .ax span{font:700 11.5px var(--fN);opacity:.85}.aop .ax em{font-style:normal}.aop .big12{flex:none;padding:10px 14px;font-size:13px}
 .anl{padding:18px;text-align:center;font:700 13px/1.5 var(--fN);border-radius:14px;background:rgba(27,16,41,.85);margin:0 2px 10px}
 .anm .nkrow{display:flex;gap:8px}.anm input{flex:1;min-width:0;padding:11px 12px;border-radius:12px;border:2px solid #7d6a92;background:#140b20;color:#fff;font:700 15px var(--fN)}.anm .save{padding:11px 16px;border-radius:12px;background:linear-gradient(#7be45c,#2c9a22);color:#fff;font:900 14px var(--fN);cursor:pointer}
 .anm{padding:16px;border-radius:16px;background:rgba(27,16,41,.92);margin:0 2px}.anm>b{display:block;font:900 16px var(--fT);color:#ffe9b8;margin-bottom:10px}.anm .aer{display:block;margin-top:8px;color:#ff9a8a;font:700 12px var(--fN)}
 .arks{display:flex;flex-direction:column;gap:4px;margin:0 2px 10px}.ark{display:flex;align-items:center;gap:10px;padding:7px 11px;border-radius:11px;background:rgba(27,16,41,.85);font:700 13px var(--fN)}.ark b{width:28px;text-align:center;font-weight:900}.ark span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ark em{font-style:normal;font-weight:900;color:#ffe08a}.ark.aku{box-shadow:inset 3px 0 0 #7be45c}.ark.akd{box-shadow:inset 3px 0 0 #ff6a5a}.ark.me{background:rgba(122,85,160,.75)}
 .alog{margin:0 2px 10px;padding:8px 12px;border-radius:13px;background:rgba(27,16,41,.85);font:600 12.5px/1.8 var(--fN)}.alog b{color:#ffd0c4}
 #ahud{position:fixed;left:8px;right:8px;top:calc(env(safe-area-inset-top,0px) + 70px);z-index:9;display:none;align-items:center;gap:8px;padding:8px 10px;border-radius:17px;background:linear-gradient(rgba(90,26,44,.94),rgba(30,12,30,.94));border:2px solid var(--gd);color:#fff;box-shadow:0 5px 16px rgba(0,0,0,.45)}body.arn #ahud{display:flex}body.uopen #ahud,body.inv #ahud{display:none}
 #ahud .ah1{flex:1;min-width:0}#ahud .ah1 b{display:block;font:900 12px var(--fN);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#ahud .ah1.r{text-align:right}#ahud .ab{height:11px;margin-top:4px;border-radius:6px;background:rgba(0,0,0,.55);overflow:hidden}#ahud .ab i{display:block;height:100%;background:linear-gradient(90deg,#3ad16a,#9cf07a);transition:width .15s}#ahud .ah1.r .ab i{background:linear-gradient(90deg,#ff7a5a,#e0283a);margin-left:auto}
 #ahud .ab{position:relative;height:16px!important}#ahud .ab span{position:absolute;inset:0;text-align:center;font:800 10.5px/16px var(--fN);text-shadow:0 1px 2px #000}#ahud .aht b.lo{color:#ff6a5a;animation:alo .5s ease-in-out infinite alternate}@keyframes alo{to{transform:scale(1.18)}}
 #avs{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;flex-direction:column;background:radial-gradient(circle at 50% 45%,rgba(122,21,38,.82),rgba(14,7,23,.94));pointer-events:auto}#avs.show{display:flex}
 .avc{display:flex;align-items:center;gap:12px;animation:avin .45s cubic-bezier(.2,1.4,.5,1)}@keyframes avin{from{transform:scale(.6);opacity:0}}.avp{width:128px;display:flex;flex-direction:column;align-items:center;gap:5px;text-align:center;color:#fff}.avp b{font:900 17px var(--fT);color:#ffe9b8;max-width:128px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.avp small{font:800 11px var(--fN);color:#ffdf94}.avp span{font:700 11px var(--fN);opacity:.85}.avp.r b{color:#ffc0b0}
 .avx{font:900 44px var(--fT);color:#ffd35a;text-shadow:0 0 22px #ff6a3d,0 4px 0 #5a1a0c}#avs .avn{height:90px;margin-top:26px;font:900 72px/90px var(--fT);color:#fff;text-shadow:0 0 30px #ffb04a,0 5px 0 #7a2112}#avs .avn.pop{animation:avp .6s ease-out}@keyframes avp{from{transform:scale(2.2);opacity:0}30%{opacity:1}}#avs.cnt .avc{opacity:.45;transform:scale(.85);transition:.3s}
 #ares{position:fixed;inset:0;z-index:61;display:none;align-items:center;justify-content:center;background:rgba(10,5,18,.78)}#ares.show{display:flex}.arcd{width:min(86vw,350px);padding:22px 18px 18px;border-radius:22px;text-align:center;color:#fff;border:3px solid var(--gd);background:linear-gradient(#3a2152,#1d1030);box-shadow:0 0 40px rgba(229,184,67,.35);animation:avin .45s cubic-bezier(.2,1.4,.5,1)}.arcd.l{border-color:#8a6f9e;box-shadow:0 0 30px rgba(120,80,160,.35)}
 .artx{font:900 40px var(--fT);letter-spacing:2px;color:#ffd35a;text-shadow:0 0 24px #ff9a3d,0 4px 0 #6a2a0c}.arcd.l .artx{color:#c9b8dc;text-shadow:0 4px 0 #2a1a3e}.arcd p{margin:4px 0 12px;font:700 12.5px var(--fN);opacity:.85}.arp b{font:900 44px/1 var(--fN)}.arp b.up{color:#8df07a}.arp b.dn{color:#ff8a7a}.arp span{display:block;font:800 12px var(--fN);opacity:.8;margin-bottom:10px}
 .arl{display:flex;align-items:center;gap:12px;text-align:left;padding:10px 12px;border-radius:15px;background:rgba(0,0,0,.28);margin-bottom:8px}.arl>div{flex:1;min-width:0}.arl b{display:block;font:900 15px var(--fT);color:#ffe9b8}.arl small{display:block;font:700 11px var(--fN);opacity:.85}.arb{height:9px;margin:6px 0 4px;border-radius:5px;background:rgba(0,0,0,.5);overflow:hidden}.arb i{display:block;height:100%;background:linear-gradient(90deg,#e5b843,#ffe08a);transition:width .8s}.arcd .big12{margin-top:6px}
 .ahero .arb{width:170px;max-width:100%}.ars{display:block;font:700 11px var(--fN);opacity:.85}.aop .aw{width:42px;height:42px;flex:none;border-radius:11px;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center}.aop .aw img{max-width:38px;max-height:38px}.aop .ax span{display:block}
 #ahud .aht{width:46px;text-align:center}#ahud .aht small{display:block;font:800 8.5px var(--fN);letter-spacing:1px;color:#ffdf94}#ahud .aht b{font:900 20px/1 var(--fN)}#ahud u{width:28px;height:28px;flex:none;border-radius:50%;background:rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center;text-decoration:none;font:900 13px system-ui;cursor:pointer}
 body.arn #quest,body.arn #qpan,body.arn #q12,body.arn #adof,body.arn #gate,body.arn #tpbtn,body.arn #sbtn,body.arn #khud{visibility:hidden!important}`;document.head.appendChild(css);}
// ---- Blender'da yapılan Arena (models/x/arena.glb): kum zemin, kızıl duvar, kuzeyde tribünler, güneyde giriş, mangallar ----
const AMG=[-67.5,-22.5,22.5,67.5,112.5,157.5,202.5,247.5].map(a=>a*Math.PI/180).filter(a=>!(Math.abs(Math.cos(a)*10.3)<2.6&&Math.sin(a)<0));
propsSubmit=(o=>function(){o();if(!ARN.on||YZG)return;const m=SK.want("x/arena");if(!m)return;const[cx,cz]=zMid();if(!ARN.M)ARN.M=M4.T(cx,groundY(cx,cz),cz);SK.submitStatic(m,ARN.M,[0.6,0.58,0.58]);})(propsSubmit);
aGo=(o=>function(op){if(!YZG)SK.want("x/arena");return o(op);})(aGo);
updCombat=(o=>function(dt){o(dt);if(!ARN.on||YZG)return;ARN.fx=(ARN.fx||0)-dt;if(ARN.fx>0)return;ARN.fx=0.12;const[cx,cz]=zMid(),gy=groundY(cx,cz);
 for(const a of AMG){if(Math.random()<0.45)continue;const x=cx+Math.cos(a)*10.3,z=cz-Math.sin(a)*10.3;spr(KC.flame,x+(Math.random()-0.5)*0.15,gy+1.95,z,0.35,0.12,0.5,{col:"255,150,60",vy:1.2,a:0.9,kp:1});}})(updCombat);
// Arena'da sıcak gün batımı ışığı (kulenin mor gecesi yerine), kum ve kızıl taş doğru renginde görünsün
updRegion=(o=>function(dt){o(dt);if(!ARN.on)return;ENV=Object.assign({},ENVR[0],{tint:[1,1,1]});})(updRegion);
