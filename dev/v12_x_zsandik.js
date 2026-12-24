// ================= v12: sandık açılışı — kapak açılmaz; mühür, ışık ve patlama efektiyle kaybolur =================
// Görseller: Kenney Particle Pack (tex/efekt.jpg) + kendi çizimimiz çivi yazılı mühür (tex/muhur.jpg)
window.CHFX=(()=>{
 const cv=document.createElement("canvas"),c=cv.getContext("2d");cv.id="chfx";let AT=null,SE=null,ready=false;const self={open,get ready(){return ready;},skip:null};
 // parlaklık → saydamlık; renk sonradan boyanır, parlak çekirdek beyaza döner
 const cellPx=(im,x,y,w)=>{const k=document.createElement("canvas");k.width=k.height=w;const g=k.getContext("2d",{willReadFrequently:true});g.drawImage(im,x,y,w,w,0,0,w,w);return g.getImageData(0,0,w,w);};
 const raw={},tc={};const hex=h=>{const v=parseInt(h.slice(1),16);return[v>>16,v>>8&255,v&255];};
 const px=i=>raw[i]||(raw[i]=i<0?cellPx(SE,0,0,512):cellPx(AT,(i%8)*256,(i>>3)*256,256));
 function spx(i,col){const k=i+col;if(tc[k])return tc[k];const s=px(i),w=s.width,o=new ImageData(w,w),[r,g,b]=hex(col);for(let j=0;j<s.data.length;j+=4){const m=s.data[j]/255,h=Math.min(1,Math.max(0,(m-0.6)/0.4))*0.75;o.data[j]=r+(255-r)*h;o.data[j+1]=g+(255-g)*h;o.data[j+2]=b+(255-b)*h;o.data[j+3]=m*255;}
  const q=document.createElement("canvas");q.width=q.height=w;q.getContext("2d").putImageData(o,0,0);return tc[k]=q;}
 const a=new Image(),b=new Image();let n=0;a.onload=b.onload=()=>{if(++n===2){AT=a;SE=b;ready=true;}};
 const pre=()=>{if(!a.src){a.src="tex/efekt.jpg";b.src="tex/muhur.jpg";}};setTimeout(pre,2500);
 const css=document.createElement("style");css.textContent=`#chfx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}
 #chop.fx{background:rgba(8,4,12,.84)}#chop.fx .op{position:relative;z-index:2}
 #chop.fx .stage,#chop.fx .fl{display:none}#chop.fx .sstamp{margin:0 0 -4px}
 #chop.fx .rc,#chop.fx .mc{background:linear-gradient(rgba(58,38,20,.94),rgba(34,22,11,.94))}
 #chop.fx .fp{animation-name:chrise}#chop.fx .fp.sx{animation-name:chrise,sgl}
 @keyframes chrise{0%{transform:translateY(46px) scale(.25);opacity:0;filter:brightness(4)}55%{opacity:1}100%{transform:none;opacity:1;filter:brightness(1)}}`;document.head.appendChild(css);
 let raf=0;
 function open({box,t,res,hc,lv,img,show}){cancelAnimationFrame(raf);if(window.__ses)window.__ses("sandik",{r:lv==="s"?.92:1});const one=res.length===1,S=lv==="s",hot=lv!=="n",lvl=S?7:Math.min(6,t),pw=lvl/7,low=SETS.q===0;
  // en değerli ödülün rengi: ışık patlamadan önce o renge döner
  const bc=S?"#ff5a2a":hot?(res.find(q=>q.hot)||res[0]).c:hc,c1=/^#[0-9a-f]{6}$/i.test(bc)?bc:hc,GO="#ffd27a",WH="#fff4d8";
  const im=new Image();im.src=img;box.classList.add("fx","show");box.innerHTML="";box.appendChild(cv);
  const dpr=Math.min(low?1:2,window.devicePixelRatio||1),W=innerWidth,H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;c.setTransform(dpr,0,0,dpr,0,0);
  const X=W/2,Y=H*0.47,B=Math.min(W*0.6,250),T0=performance.now(),TP=S?1.65:hot?1.45:1.2,TR=TP+0.42;// patlama ve ödül anı
  const pt=[],spk=(o)=>pt.push(Object.assign({t:0,dl:0,r:Math.random()*6.28,vr:0,g:0,fr:0},o));let last=T0,phase=0,shown=false,cards=null;const vt=[0,0,0];
  const spr=(i,col,x,y,s,al,rot=0,sy=1)=>{if(al<=0.01||s<=0)return;c.globalAlpha=Math.min(1,al);c.save();c.translate(x,y);c.scale(1,sy);c.rotate(rot);c.drawImage(spx(i,col),-s,-s,s*2,s*2);c.restore();};
  const reveal=()=>{if(shown)return;shown=true;box.onpointerup=null;show();box.insertBefore(cv,box.firstChild);cards=[...box.querySelectorAll(".fp")].map((e,i)=>({e,i,d:0}));if(performance.now()-T0<TP*1000)pop();};
  function pop(){if(phase>1)return;phase=2;tp=performance.now();vib(S?[60,40,90]:30+lvl*8);const N=Math.round((low?10:18)+lvl*(low?2:6));
   for(let i=0;i<N;i++){const a=i/N*6.283+Math.random()*0.3,v=B*(1.2+Math.random()*(1.8+pw*1.6));spk({c:KC.streak,al:1,x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,s:B*(0.16+Math.random()*0.14),L:0.5+Math.random()*0.35,col:i%3?c1:WH,dir:1,fr:2.2});}
   for(let i=0;i<N;i++){const a=Math.random()*6.283,v=B*(0.4+Math.random()*(1.6+pw));spk({c:i%4?KC.tw:KC.star,x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-B*0.5,g:B*1.5,s:B*(0.06+Math.random()*0.09),L:0.8+Math.random()*0.7,col:i%2?GO:c1,vr:2,fr:1.4});}
   for(let i=0;i<5;i++){const a=i*1.256;spk({c:KC.smoke,x:X+Math.cos(a)*B*0.2,y:Y+Math.sin(a)*B*0.12,vx:Math.cos(a)*B*0.5,vy:Math.sin(a)*B*0.25,s:B*0.4,gs:1.2,L:0.9,col:c1,al:0.28,vr:0.4});}
   fxSparks(P.x,1,P.z,S?26:14,S?"255,110,50":"255,205,70",4);}
  let tp=0;
  const warm=[[-1,hc],[KC.glow,hc],[KC.streak,hc],[KC.streak,GO],[KC.tw,GO],[KC.star,WH],[KC.tw,hc],[KC.glow,WH],[KC.cross,WH],[-1,c1],[KC.streak,c1],[KC.streak,WH],[KC.glow,c1],[KC.hit2,c1],[KC.burst,GO],[KC.ring,c1],[KC.smoke,c1],[KC.star,GO],[KC.tw,c1],[KC.star,c1]].concat(lvl>=2?[[KC.ring2,GO]]:[],lvl>=3?[[KC.wob,hc],[KC.wob,c1]]:[],lvl>=4?[[KC.twirl,c1]]:[]);
  box.onpointerup=null;setTimeout(()=>{if(!shown&&raf)box.onpointerup=reveal;},260);
  function frame(){if(!box.classList.contains("show")||cv.parentNode!==box){raf=0;box.classList.remove("fx");c.clearRect(0,0,W,H);for(const k in tc)if(Object.keys(tc).length>60)delete tc[k];return;}
   raf=requestAnimationFrame(frame);if(warm.length)spx(...warm.shift());const now=performance.now(),dt=Math.min(0.05,(now-last)/1000),t=(now-T0)/1000;last=now;
   if(t>TP&&phase<2)pop();if(t>TR&&!shown)reveal();
   const q=phase<2?0:(now-tp)/1000,ch=Math.max(0,Math.min(1,(t-0.4)/(TP-0.4))),col=hot&&ch>0.55||phase===2?c1:hc;
   // en üst sandıklarda patlama ekranı hafif sallar
   const sk=phase===2&&lvl>=4?Math.max(0,1-q/0.4)*(3+lvl):0;c.setTransform(dpr,0,0,dpr,(Math.random()-0.5)*sk*dpr,(Math.random()-0.5)*sk*dpr);c.clearRect(-20,-20,W+40,H+40);c.globalCompositeOperation="lighter";
   if(phase<2){const gy=Y+B*0.36,sh=ch>0?ch:0;
    if(vt[0]===0&&t>0.4){vt[0]=1;vib(25);}if(vt[1]===0&&t>TP*0.75){vt[1]=1;vib(40);}
    // yerde dönen mühür, arkadan sızan ışık
    spr(-1,hc,X,gy,B*(0.55+0.4*sh),sh*0.95,t*0.9+sh*sh*2,0.42);if(lvl>=3)spr(KC.wob,col,X,gy,B*(0.8+0.3*sh),sh*0.6,-t*2,0.42);
    spr(KC.glow,col,X,Y,B*(0.75+0.45*sh+0.05*Math.sin(t*22)),sh*0.75);
    const R0=low?6:10;for(let i=0;i<R0;i++){const a=i/R0*6.283+t*0.5,f=0.6+0.4*Math.sin(t*9+i*2.4),l=B*(0.5+0.75*sh*f);c.save();c.translate(X,Y);c.rotate(a);c.globalAlpha=sh*0.6*f;c.drawImage(spx(KC.streak,i%2?col:GO),-B*0.16,-l*1.25,B*0.32,l*1.5);c.restore();}
    if(hot&&ch>0.55||lvl>=6){const k=lvl>=6?ch:(ch-0.55)/0.45;c.globalAlpha=k*0.8;c.drawImage(spx(KC.streak,col),X-B*0.5*k,-H*0.35,B*k,H*1.25);}
    // enerjinin sandığa çekilmesi
    if(t>0.45&&Math.random()<(low?0.35:0.8)){const a=Math.random()*6.283,r=B*(0.9+Math.random()*0.5);spk({c:KC.tw,x:X+Math.cos(a)*r,y:Y+Math.sin(a)*r,vx:-Math.cos(a)*r*1.9,vy:-Math.sin(a)*r*1.9,s:B*0.07,L:0.45,col:Math.random()<0.5?GO:col,vr:3});}
    // sandık: düşer, sallanır, kabarır
    c.globalCompositeOperation="source-over";const d=Math.min(1,t/0.32),yy=Y-(1-d*d)*H*0.7,sq=t<0.32?1:1-0.16*Math.exp(-(t-0.32)*14)*Math.cos((t-0.32)*34),am=sh*sh*0.13+sh*0.03,rot=sh>0?Math.sin(t*46)*am:0,sc=1+sh*0.1+sh*0.03*Math.sin(t*30);
    if(im.complete&&im.naturalWidth){c.globalAlpha=1;c.save();c.translate(X+(sh?Math.sin(t*61)*sh*3:0),yy+B*0.36);c.rotate(rot);c.scale(sc*(2-sq),sc*sq);const iw=B*0.82;c.drawImage(im,-iw/2,-iw*0.86,iw,iw);
     if(sh>0.3){c.globalCompositeOperation="lighter";c.globalAlpha=(sh-0.3)*0.95;c.drawImage(im,-iw/2,-iw*0.86,iw,iw);}c.restore();}
    c.globalCompositeOperation="lighter";
    if(sh>0.2){const f=0.5+0.5*Math.sin(t*26);spr(KC.star,WH,X+B*0.02,Y+B*0.06,B*(0.1+0.22*sh)*(0.8+0.3*f),sh*0.9,t);}
   }else{const e=1-Math.pow(1-Math.min(1,q/0.55),3),f=Math.max(0,1-q/0.55),sc=0.8+0.2*pw+(S?0.15:0);
    // patlama anı: parlama, halkalar, beyazlama
    if(f>0){spr(KC.glow,WH,X,Y,B*(1+e*0.8)*sc,f*1.2);spr(KC.cross,WH,X,Y,B*(0.9+e*1.1)*sc,f);spr(KC.hit2,c1,X,Y,B*(0.5+e*1.2)*sc,f,0.5);spr(KC.burst,GO,X,Y,B*(0.5+e*0.9)*sc,f,q*2);
     spr(KC.ring,c1,X,Y,B*(0.3+e*2.1)*sc,f);if(lvl>=2)spr(KC.ring2,GO,X,Y,B*(0.2+e*1.5)*sc,f*0.8);if(lvl>=4)spr(KC.twirl,c1,X,Y,B*(0.6+e*1.6)*sc,f,q*9);
     spr(-1,c1,X,Y,B*(0.5+e*1.1)*sc,f,q*3);
     if(q<0.22){c.globalAlpha=(1-q/0.22)*(0.35+0.3*pw);c.fillStyle=WH;c.fillRect(-20,-20,W+40,H+40);}}
    // ödülün arkasında yavaş dönen mühür ve ışıklar
    const k=Math.min(1,Math.max(0,(q-0.25)/0.4)),yy=one?H*0.45:H*0.5,z=one?B*(0.95+0.15*pw):Math.min(W*0.62,330);
    if(k>0){spr(KC.glow,c1,X,yy,z*1.35,k*0.5);spr(-1,c1,X,yy,z*(0.8+0.2*k),k*(0.5+0.25*pw),q*0.25);if(lvl>=5)spr(KC.wob,GO,X,yy,z*1.25,k*0.35,-q*0.5);
     const R0=low?6:12;for(let i=0;i<R0;i++){const a=i/R0*6.283+q*0.18,fl=0.6+0.4*Math.sin(q*1.7+i*1.9);c.save();c.translate(X,yy);c.rotate(a);c.globalAlpha=k*(0.2+0.22*pw)*fl;c.drawImage(spx(KC.streak,i%2?c1:GO),-z*0.2,-z*1.7,z*0.4,z*1.7);c.restore();}
     if(Math.random()<(low?0.08:0.16+0.2*pw)){const x=X+(Math.random()-0.5)*W*0.85;spk({c:Math.random()<0.6?KC.tw:KC.dot,x,y:H*(0.5+Math.random()*0.35),vx:0,vy:-B*(0.2+Math.random()*0.3),s:B*(0.02+Math.random()*0.045),L:1.6,col:Math.random()<0.5?c1:GO,vr:1});}}
    // her kart kendi renginde parlayarak gelir
    if(cards)for(const K of cards)if(!K.d&&q>0.1){if(K.t0===undefined)K.t0=now;if(now-K.t0<K.i*110+90)continue;K.d=1;const r=K.e.getBoundingClientRect(),R=res[K.i],x=r.left+r.width/2,y=r.top+r.height/2,s=one?B*0.8:Math.max(34,(K.e.offsetWidth||60)*0.9),co=/^#[0-9a-f]{6}$/i.test(R.c)?R.c:c1,big=R.hot||R.s;
     spk({c:KC.ring,x,y,s:s*0.6,gs:1.5,L:0.4,col:co,al:big?1:0.6});spk({c:big?KC.cross:KC.star,x,y,s:s*(big?1.5:0.8),L:0.35,col:WH,al:big?1:0.7});if(big){vib(20);for(let j=0;j<8;j++){const a=j*0.785;spk({c:KC.tw,x,y,vx:Math.cos(a)*s*3,vy:Math.sin(a)*s*3,s:s*0.22,L:0.6,col:co,fr:2});}}}
   }
   for(let i=pt.length-1;i>=0;i--){const p=pt[i];p.t+=dt;if(p.t>=p.L){pt[i]=pt[pt.length-1];pt.pop();continue;}const u=p.t/p.L,fr=Math.exp(-p.fr*dt);p.vx=(p.vx||0)*fr;p.vy=(p.vy||0)*fr+p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
    const s=p.s*(1+(p.gs||0)*(1-Math.pow(1-u,3))),al=(p.al===undefined?1:p.al)*Math.min(1,u*8)*(1-u*u);if(p.dir){c.globalAlpha=al;c.save();c.translate(p.x,p.y);c.rotate(Math.atan2(p.vy,p.vx)+Math.PI/2);c.drawImage(spx(p.c,p.col),-s*0.6,-s*1.6,s*1.2,s*3.2);c.restore();}else spr(p.c,p.col,p.x,p.y,s,al,p.r+p.vr*p.t);}
   c.globalAlpha=1;c.globalCompositeOperation="source-over";}
  raf=requestAnimationFrame(frame);}
 return self;})();
// haritadaki sandıklar (başlangıç sandığı ve gizli sandık): aynı mühür ve patlama, 3D sahnede
const chBoom=(x,z,c="255,206,96")=>{spr(KC.rune,x,0.1,z,0.6,2.3,1.5,{m:"gr",col:c,vr:1.4,h:0.6});spr(KC.wob,x,0.12,z,0.4,2.6,0.7,{m:"gr",col:c,vr:3});spr(KC.glow,x,0.8,z,0.6,2,0.4,{col:"255,240,200"});spr(KC.cross,x,0.9,z,0.8,2.2,0.4,{col:"255,240,200"});spr(KC.burst,x,0.8,z,0.5,1.9,0.5,{col:c});
 spr(KC.smoke,x,0.6,z,0.6,1.5,0.8,{col:"150,120,84",op:1,a:0.5,pl:0});for(let k=0;k<12;k++){const a=k*0.524,v=0.8+Math.random()*1.4;spr(k%3?KC.tw:KC.star,x+Math.cos(a)*0.3,0.6,z+Math.sin(a)*0.3,0.35,0.1,0.8+Math.random()*0.5,{col:k%2?c:"255,244,214",vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:1.6+Math.random()*1.6});}};
chFX=(function(o){return function(p){o(p);chBoom(p.x,p.z);};})(chFX);
openStarter=(function(o){return function(){const s=SCH,had=s&&nextStarter();const r=o.apply(this,arguments);if(had)chBoom(s.x,s.z);return r;};})(openStarter);
