// ================= ses: efektler (ses/efekt.mp3 tek dosya) ve müzikler (kodla bestelendi) =================
{
 const DIR="ses/",SP={"altin":[[0.05,0.386],[0.516,0.426],[1.021,0.356],[1.457,0.445]],"asa":[[1.982,0.884],[2.947,0.775],[3.801,0.83],[4.711,0.805]],"canyak":[[5.595,0.2],[5.875,0.22],[6.175,0.235],[6.489,0.275]],"cekic":[[6.844,0.551],[7.475,0.402],[7.957,0.782],[8.819,0.666]],"gorev":[[9.564,1.031],[10.676,0.976]],"hancer":[[11.732,0.286],[12.097,0.359],[12.537,0.3]],"isabet":[[12.916,0.196],[13.192,0.22],[13.492,0.196]],"isinla":[[13.768,1.196],[15.044,1.236]],"kilic":[[16.36,0.357],[16.797,0.496],[17.373,0.376],[17.829,0.591]],"kritik":[[18.5,0.451],[19.031,0.471],[19.581,0.481],[20.142,0.501]],"mini":[[20.723,1.426],[22.229,1.471]],"muhafiz":[[23.78,1.476],[25.336,1.586]],"muhur":[[27.002,2.141],[29.223,2.48]],"olum":[[31.783,0.701],[32.564,0.756],[33.4,0.676],[34.155,0.766]],"patla":[[35.001,1.066],[36.147,1.031],[37.258,0.991],[38.33,0.956]],"sandik":[[39.366,1.521],[40.967,1.206]],"seviye":[[42.253,1.396],[43.729,1.237]],"tik":[[45.046,0.111]],"yay":[[45.237,0.286],[45.603,0.291],[45.974,0.401],[46.455,0.292]]};
 // [ses düzeyi, en az aralık ms, aynı anda en çok]
 const K={kilic:[.55,90,2],cekic:[.75,120,2],asa:[.5,90,2],patla:[.5,110,2],yay:[.5,80,2],hancer:[.5,60,3],isabet:[.42,65,2],kritik:[.62,110,2],olum:[.5,110,2],altin:[.42,140,1],seviye:[.8,900,1],tik:[.5,50,1],muhafiz:[.9,1500,1],mini:[.85,1500,1],sandik:[.8,600,1],muhur:[.9,1500,1],gorev:[.75,900,1],canyak:[.5,380,1],isinla:[.7,900,1]};
 const LEN={m1:83.478,m2:76.8,m3:75.789,m4:80,m5:80,d_boss:58.182,d_mini:48,d_arena:60.952,d_kule:65.455,d_kan:60};
 const VOL={m1:.42,m2:.4,m3:.42,m4:.44,m5:.4,d_boss:.5,d_mini:.46,d_arena:.46,d_kule:.42,d_kan:.44};
 let cx=null,buf=null,out=null,armed=false,live=0;const lastT={},cnt={},lastI={},LOG=[];
 const now=()=>performance.now();
 function arm(){if(armed){if(cx&&cx.state==="suspended"&&!document.hidden)cx.resume().catch(()=>{});return;}armed=true;
  try{cx=new(window.AudioContext||window.webkitAudioContext)();out=cx.createDynamicsCompressor();out.threshold.value=-14;out.ratio.value=5;out.attack.value=.003;out.release.value=.18;out.connect(cx.destination);
   fetch(DIR+"efekt.mp3").then(r=>r.arrayBuffer()).then(a=>cx.decodeAudioData(a,b=>{buf=b;},()=>{}));cx.resume&&cx.resume().catch(()=>{});}catch(e){cx=null;}}
 // x,z verilirse sesin yeri ve uzaklığı duyulur
 function play(k,o={}){if(!SETX.sfx||!cx||!buf||document.hidden)return;const q=K[k],V=SP[k],t=now();if(t-(lastT[k]||-1e9)<q[1]||(cnt[k]||0)>=q[2]||live>=10)return;
  let v=q[0]*(o.v||1),pan=0;if(o.x!==undefined){const dx=o.x-P.x,d=Math.hypot(dx,o.z-P.z);v*=Math.max(0,1-d/20);if(v<.02)return;pan=Math.max(-.6,Math.min(.6,dx/14));}
  lastT[k]=t;let i=Math.floor(Math.random()*V.length);if(V.length>1&&i===lastI[k])i=(i+1)%V.length;lastI[k]=i;
  const s=cx.createBufferSource(),g=cx.createGain(),r=(o.r||1)*(k==="seviye"||k==="gorev"?1:.95+Math.random()*.1);s.buffer=buf;s.playbackRate.value=r;g.gain.value=v;s.connect(g);
  if(cx.createStereoPanner&&pan){const p=cx.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(out);}else g.connect(out);
  cnt[k]=(cnt[k]||0)+1;live++;s.onended=()=>{cnt[k]--;live--;try{g.disconnect();}catch(e){}};s.start(cx.currentTime+(o.d||0),V[i][0],V[i][1]);LOG.push(k);if(LOG.length>400)LOG.shift();}
 // ---- müzik: her parçanın iki çaları var; biri biterken öteki baştan girer, kuyruk kesilmez ----
 const TR={};let want=null,cur=null,duck=1,duckT=0,st=null;
 const mk=n=>TR[n]||(TR[n]={n,a:[0,1].map(()=>{const e=new Audio();e.preload="auto";e.src=DIR+n+".mp3";e.volume=0;return e;}),i:0,v:0,on:false,tm:0});
 const go=e=>{const p=e.play();if(p&&p.catch)p.catch(()=>{});};
 function start(n){const T=mk(n);if(!T.on){T.on=true;go(T.a[T.i]);}return T;}
 function stopT(T){T.on=false;clearTimeout(T.tm);T.tm=0;T.a.forEach((e,i)=>{e.pause();if(i!==T.i)e.currentTime=0;});}
 function swap(T){T.tm=0;if(!T.on)return;const o=T.a[T.i];T.i^=1;const e=T.a[T.i];e.currentTime=0;e.volume=o.volume;go(e);}
 // giriş müzikleri bellekte durur: bölgeye girince iner, sahneyle birebir aynı anda patlar
 const SB={},HIT=2.45;function load(n){if(!cx||SB[n])return;SB[n]=1;fetch(DIR+n+".mp3").then(r=>r.arrayBuffer()).then(a=>cx.decodeAudioData(a,b=>{SB[n]=b;},()=>{SB[n]=0;})).catch(()=>{SB[n]=0;});}
 function sPlay(n,off){if(!cx||!SB[n]||SB[n]===1)return null;const s=cx.createBufferSource(),g=cx.createGain();s.buffer=SB[n];g.gain.value=.8;s.connect(g);g.connect(out);s.start(cx.currentTime,off);return{n,s,g,off,t:cx.currentTime};}
 const sOff=()=>{if(st){try{st.s.stop();}catch(e){}st=null;}},sPos=()=>st?st.off+cx.currentTime-st.t:0;
 function sting(n){if(!SETX.mus)return;duck=0;duckT=now()+20000;sOff();st=sPlay(n,0);LOG.push(n);}
 // telefon yavaşsa sahne geride kalır: müzik patlama anından önce susar, boss belirince patlar
 function stWait(){if(st&&st.s&&sPos()>HIT-.1){try{st.s.stop();}catch(e){}st.s=null;}}
 function stHit(n){if(!SETX.mus)return;duckT=now()+(n[0]==="g"?4600:2700);if(st&&st.s&&Math.abs(sPos()-HIT)<.12)return;if(st&&st.s)sOff();st=sPlay(n,HIT);}
 let hold=null,holdT=0;
 function pick(){if(ARN.on)return"d_arena";if(ZG.on)return"d_kule";
  if(CINE&&CINE.cut)return want;
  const b=window.BIGF?window.BIGF():null;if(b&&PL.dead<=0){hold=b.mid?"d_mini":"d_boss";holdT=now()+3500;}
  if(hold&&now()<holdT)return hold;hold=null;if(KAN.on)return"d_kan";return"m"+(Math.max(0,Math.min(4,CURR))+1);}
 let lt=now(),pre=-1;
 function tick(){const t=now(),dt=Math.min(.5,(t-lt)/1000);lt=t;if(!armed||!MAP)return;
  if(document.hidden||!SETX.mus){for(const n in TR)if(TR[n].on){stopT(TR[n]);TR[n].v=0;}want=null;return;}
  if(CURR>=0&&CURR<5&&CURR!==pre){pre=CURR;load("g"+(CURR+1));load("i"+(CURR+1));}
  want=pick();if(want)start(want);
  duck+=((t<duckT?0:1)-duck)*Math.min(1,dt*(t<duckT?9:1.6));
  for(const n in TR){const T=TR[n];if(!T.on)continue;const fight=n[0]==="d";T.v=n===want?Math.min(1,T.v+dt/(fight?.5:2)):Math.max(0,T.v-dt/(want&&want[0]==="d"?.7:1.6));
   const e=T.a[T.i],v=Math.max(0,Math.min(1,T.v*T.v*VOL[n]*(.04+.96*duck)*(PL.dead>0?.45:1)));T.a.forEach(x=>{x.volume=v;});
   if(n!==want&&T.v<=0){stopT(T);if(fight)T.a[T.i].currentTime=0;continue;}
   if(e.paused&&!T.tm)go(e);const left=LEN[n]-e.currentTime;if(!T.tm&&left<.6)T.tm=setTimeout(()=>swap(T),Math.max(0,left*1000));}}
 setInterval(tick,120);
 document.addEventListener("visibilitychange",()=>{if(document.hidden){tick();try{cx&&cx.suspend();}catch(e){}}else if(cx)cx.resume().catch(()=>{});});
 for(const n of["pointerdown","touchend","keydown","click"])addEventListener(n,arm,{capture:true,passive:true});
 // ---- düğme sesi ----
 addEventListener("click",ev=>{let e=ev.target;for(let i=0;e&&e.nodeType===1&&i<5;i++,e=e.parentElement){if(e.tagName==="BUTTON"||e.onclick||(e.parentElement&&e.parentElement.id==="bbar")){play("tik");return;}}},{capture:true,passive:true});
 // ---- dövüş ----
 weapStrike=(o=>function(i){if(!invOpen)play(EQ==="sword"?"kilic":EQ==="hammer"?"cekic":EQ==="bow"?"yay":EQ==="dagger"?"hancer":"asa");return o.apply(this,arguments);})(weapStrike);
 fxHit=(o=>function(e,crit){const p={x:e.x,z:e.z};if(crit)play("kritik",p);else play(EQ==="staff"?"patla":"isabet",p);return o.apply(this,arguments);})(fxHit);
 fxDeath=(o=>function(e){const big=e.boss||e.tg||e.mid;if(big)play(e.mid?"mini":"muhafiz",{r:.78,x:e.x,z:e.z});else play("olum",{x:e.x,z:e.z,r:e.elite?.82:e.sc>1.2?.9:1.04});return o.apply(this,arguments);})(fxDeath);
 damagePlayer=(o=>function(){const h=PL.hp,r=o.apply(this,arguments);if(PL.hp<h)play("canyak");return r;})(damagePlayer);
 // ---- ödüller ----
 addGold=(o=>function(g,e){if(g>0)play("altin",{d:e?.16:0});return o.apply(this,arguments);})(addGold);
 levelUpFX=(o=>function(){play("seviye");return o.apply(this,arguments);})(levelUpFX);
 {const Q=__T("Görev tamamlandı!"),I=L2("Işınlandın","You teleported");banner=(o=>function(a,b){if(a===Q)play("gorev");else if(b===I)play("isinla");return o.apply(this,arguments);})(banner);}
 window.__ses=play;
 // ---- doğuş sahneleri: müzik kısılır, giriş müziği boss belirdiği anda patlar ----
 let sc=null;update=(o=>function(dt){o(dt);const C=CINE;if(!C||!C.cut){if(sc&&!sc.hit&&duckT>now()+9000)duckT=0;sc=null;return;}const q=C.q,e=q.e,n=e?(e.mid?"i":"g")+(q.r+1):null;
  if(!sc||sc.C!==C){sc={C,up:0,hit:0};if(n&&armed)load(n);}
  if(C.up&&!sc.up){sc.up=1;if(!armed)return;if(e)sting(n);else play("muhur");}
  if(sc.up&&!C.hit&&e)stWait();
  if(C.hit&&!sc.hit){sc.hit=1;if(e)stHit(n);if(e)play(e.mid?"mini":"muhafiz");}})(update);
 window.__sesD={LOG,TR,play,arm,sting,get want(){return want},get buf(){return!!buf},get cx(){return cx},get st(){return st&&[st.n,st.s?+sPos().toFixed(1):'BEKLE']},get duck(){return duck}};
}
