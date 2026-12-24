// ================= v12: 2.–5. bölgeler — Uruşa'daki düzenin aynısı: 3 sisli bölüm, 18 görev, mekânlar, bulmacalar, savunma, gizli sandık =================
// koordinatlar bölge içi (0..53); ox/oz dünyaya taşır
const RG=[null,
 {ox:54,oz:0,vx:20,hz:23,cut:(x,z)=>x<20?0:z<23?2:1,
  n:[L2("Çölün Eşiği","Edge of the Desert"),L2("Yağmacı Vahası","Raiders' Oasis"),L2("Gömülü Kent","The Buried City")],op:[0,L2("Doğudaki moloz yıkıldı, vaha göründü","The rubble to the east fell, the oasis appears"),L2("Kuzey yolu açıldı, kumların altındaki kent uyanıyor","The north road is open, the city under the sand awakens")],
  pal:{mud:["#d9a862","#b5813f","#966831"],stone:["#d9bd8a","#b3935f","#8f7446"],rock:"#a9733e",red:"#d0692c",redD:"#9a4719",teal:"#2f8fb0",tealD:"#1f6480",sand:"#efd29a",sandD:"#cba05e"},rub:[1.02,.95,.85],
  gates:[[1,0,1,20,27,20,28],[1,0,1,20,33,20,34],[2,1,2,26,23,27,23],[2,1,2,47,23,48,23],[2,0,2,20,17,20,18]],
  pl:{nest:[12,36],find1:[13.5,47.5],camp:[42,42.5],puz:[32,43],find2:[38,12],seal:[26.5,19],trez:[49.5,4.5],def:[27,33],tg:[33,4.5]},
  goods:[[5,48.5],[17,40],[5,13],[16.5,20.5],[8.5,30.5]],paths:[[[20,28],[13,30],[12,33]],[[6,36],[8,44],[12,46]],[[34,30],[40,38]],[[29,36],[31,40]],[[27,22],[32,14],[36,13]],[[42,12],[48,8],[49,5]],[[18,18],[23,20]],[[47,22],[46,14],[41,12]]],
  type:["akrep","haydut","kum_ruhu"],mix:[["akrep","solucan"],["haydut","solucan"],["kum_ruhu","mumya"]],wave:["haydut","akrep"],
  deco:["bone","skull","stones","bush","shard","column","stones","bone"],kill:[35,50,70,60],lv:[9,13,17]},
 {ox:108,oz:0,vx:36,hz:23,cut:(x,z)=>x>=36?1:z<23?2:0,
  n:[L2("Tuz Kapısı","The Salt Gate"),L2("Tuz Ocakları","The Salt Pits"),L2("Beyaz Şehir","The White City")],op:[0,L2("Doğudaki moloz yıkıldı, ocaklar açıldı","The rubble to the east fell, the pits are open"),L2("Kuzey yolu açıldı, Beyaz Şehir seni bekliyor","The north road is open, the White City awaits")],
  pal:{mud:["#f4f7f9","#cfd8de","#b3bec6"],stone:["#eef3f6","#c6d0d7","#a6b2bb"],rock:"#d5dde2",red:"#4a8fc0",redD:"#2f6690",teal:"#37a9b8",tealD:"#22737f",sand:"#f4f1e6",sandD:"#cdd3d6",pot:"#7f9db0",potD:"#5c788a"},rub:[1.5,1.75,2.1],
  gates:[[1,0,1,36,27,36,28],[1,0,1,36,38,36,39],[2,0,2,26,23,27,23],[2,0,2,10,23,11,23],[2,1,2,36,17,36,18]],
  pl:{nest:[13.5,35],find1:[31.5,44],camp:[43.5,22],puz:[41,9.5],find2:[16.5,9.5],seal:[26.5,17.5],trez:[4,4.5],def:[27,33],tg:[32,4.5]},
  goods:[[4.5,49.5],[16,31.5],[33,48.5],[21.5,35.5],[9.5,42.5]],paths:[[[9,39],[12,37]],[[26,40],[30,42]],[[38,28],[42,25]],[[44,17],[42,12]],[[26,20],[20,14],[18,12]],[[10,21],[4,18],[4,7]],[[33,5],[28,4],[22,6],[21,16],[25,18]]],
  type:["kertenkele","yarasa","tuz_kristali"],mix:[["kertenkele","yengec"],["yarasa","kirpi"],["tuz_kristali","kirpi"]],wave:["kertenkele","yarasa"],
  deco:["stones","shard","crys","stones","crys","bone","pots","column"],kill:[45,65,90,75],lv:[21,26,31]},
 {ox:108,oz:54,vx:36,hz:24,cut:(x,z)=>x>=36?0:z<24?2:1,
  n:[L2("Sazlık Kıyısı","The Reed Shore"),L2("Cadı Bataklığı","Witch's Marsh"),L2("Batık Tapınak","The Sunken Temple")],op:[0,L2("Batıdaki kütükler kaydı, bataklığa yol açıldı","The logs to the west gave way, the marsh is open"),L2("Kuzey patikası açıldı, batık tapınak göründü","The north path is open, the sunken temple appears")],
  pal:{mud:["#9c8a5c","#7a6a42","#5d5032"],stone:["#8f9a80","#6f7a62","#55604c"],rock:"#6f7a5f",red:"#7a4f8a",redD:"#553463",teal:"#3f9c7a",tealD:"#2a6e55",sand:"#c9b87a",sandD:"#94854f",leaf:"#6f8f3e",leafD:"#4f6d2c",pot:"#8a6a42",potD:"#664c2d"},rub:[.8,.85,.62],
  gates:[[1,0,1,36,33,36,34],[1,0,1,36,48,36,49],[2,1,2,26,24,27,24],[2,1,2,5,24,6,24]],
  pl:{nest:[47.5,32],find1:[40.5,38.5],camp:[15,38.5],puz:[17,30.5],find2:[14.5,15.5],seal:[27,15.5],trez:[4.5,4.5],def:[27,33],tg:[8,20.5]},
  goods:[[49,45],[42.5,17],[46,25],[40.5,30],[38.5,44]],paths:[[[43,32],[46,32]],[[43,36],[41,37]],[[24,31],[20,31]],[[20,34],[17,36]],[[26,23],[27,18]],[[20,17],[16,17]],[[6,18],[5,12],[4,6]],[[6,22],[8,21]],[[43,28],[43,24]]],
  type:["timsah","cadi","hayalet"],mix:[["timsah","kurbaga"],["cadi","sivrisinek"],["hayalet","kurbaga"]],wave:["cadi","timsah"],
  deco:["bush","bush","shard","log","bone","bush","stones","pots"],kill:[55,80,110,90],lv:[36,41,46]},
 {ox:54,oz:54,vx:34,hz:23,cut:(x,z)=>x>=34?0:z<23?2:1,
  n:[L2("Kar Geçidi","The Snow Pass"),L2("Totem Vadisi","Totem Valley"),L2("Eski Demirhane","The Old Forge")],op:[0,L2("Batıdaki çığ temizlendi, vadi açıldı","The avalanche to the west cleared, the valley is open"),L2("Kuzey yolu açıldı, demirhanenin ateşi yanıyor","The north road is open, the forge is burning")],
  pal:{mud:["#8f959d","#70767e","#585d65"],stone:["#a0a6ae","#7a8088","#5f656d"],rock:"#868a91",red:"#b8472f",redD:"#83301f",teal:"#3d7fb5",tealD:"#295a84",sand:"#cfc3ae",sandD:"#dfe7ee",leaf:"#5e7f6a",leafD:"#456352",pot:"#7a5a48",potD:"#584034"},snow:1,rub:[.8,1.05,1.35],
  gates:[[1,0,1,34,27,34,28],[1,0,1,34,38,34,39],[2,1,2,26,23,27,23],[2,1,2,8,23,9,23],[2,0,2,34,20,34,21]],
  pl:{nest:[49,15],find1:[40.5,31.5],camp:[13.5,39],puz:[8.5,30.5],find2:[7.5,18.5],seal:[26,18.5],trez:[4,3.5],def:[27,33],tg:[31,4]},
  goods:[[50,21.5],[37.5,4],[46,49.5],[50.5,42.5],[39,17]],paths:[[[46,20],[48,17]],[[43,29],[41,30]],[[18,28],[10,29]],[[20,36],[15,37]],[[8,22],[8,20]],[[20,16],[14,19],[10,19]],[[8,17],[5,9],[4,5]],[[24,15],[21,8],[24,4],[30,4]]],
  type:["kurt","totem","kaya_devi"],mix:[["kurt","keci"],["totem","baykus"],["kaya_devi","keci"]],wave:["kurt","keci"],
  deco:["stones","bone","bush","stones","log","skull","stones","shard"],kill:[55,80,100,75],lv:[51,56,61]}];
// bölüm kaçıncı görevden sonra açılır
const RSTEP=[0,6,11],RLEN=18;
const SR=[3,1,1,1,1];// her bölgede açık bölüm sayısı
const rOfW=(x,z)=>{const g=regionOf(x,z);return g>0&&g<ACTIVE_REGIONS&&x>=0&&z>=0?g:0;};
const secR=(r,x,z)=>RG[r].cut(x-RG[r].ox,z-RG[r].oz);
const ptR=(r,k)=>{const p=RG[r].pl[k];return{x:RG[r].ox+p[0],z:RG[r].oz+p[1]};};
for(let r=1;r<RG.length;r++){const G=RG[r];G.G=G.gates.map(([s,a,b,x0,z0,x1,z1])=>({s,a,b,k:0,t:[G.ox+x0,G.oz+z0,G.ox+x1,G.oz+z1],x:G.ox+(x0+x1+1)/2,z:G.oz+(z0+z1+1)/2}));G.gw=G.goods.map(g=>[G.ox+g[0],G.oz+g[1]]);G.fog=[0,1,1];
 G.pc={};for(const k in G.pal)G.pc[k]=Array.isArray(G.pal[k])?G.pal[k].map(hex):hex(G.pal[k]);}
function secNR(r){if(PROG.open[r]||PROG.guard[r])return 3;const i=CHN.i[r];return i>=RSTEP[2]?3:i>=RSTEP[1]?2:1;}
// şekiller aynı, renk bölgeninki: K12 paleti çizim boyunca değişir
function withPal(r,f){if(!r||!RG[r])return f();const c=RG[r].pc,o={};for(const k in c){o[k]=K12[k];K12[k]=c[k];}try{f();}finally{for(const k in o)K12[k]=o[k];}}

// ---- harita ----
function mapR(r){const G=RG[r],W=MAP.W,I=(x,z)=>z*W+x,R=rng(5000+r*77),ox=G.ox,oz=G.oz;
 const kill=(x,z)=>{for(let b=0;b<4;b++)for(let a=0;a<4;a++){const X=x-a,Z=z-b;if(X<ox||Z<oz)continue;const o=MAP.obj[I(X,Z)];if(!o||o.t!=="m")continue;const f=o.f||1;if(a<f&&b<f){for(let q=0;q<f;q++)for(let p=0;p<f;p++)MAP.obj[I(X+p,Z+q)]=null;return;}}const o=MAP.obj[I(x,z)];if(o&&o.t==="occ")MAP.obj[I(x,z)]=null;};
 const land=(x,z)=>{const q=I(x,z);if(MAP.g[q]===GW)MAP.g[q]=G0;};
 const clear=(cx,cz,rr)=>{for(let z=Math.floor(cz-rr);z<=cz+rr;z++)for(let x=Math.floor(cx-rr);x<=cx+rr;x++)if(Math.hypot(x+0.5-cx,z+0.5-cz)<=rr&&x>ox+1&&z>oz+1&&x<ox+N-2&&z<oz+N-2){kill(x,z);land(x,z);}};
 const path=p=>{for(let k=0;k+1<p.length;k++){const[a,b]=p[k],[c,d]=p[k+1],n=Math.ceil(Math.hypot(c-a,d-b)*2);for(let i=0;i<=n;i++){const t=i/n,w=Math.sin(t*9+k)*0.6,v=Math.abs(d-b)>Math.abs(c-a),x=ox+Math.floor(a+(c-a)*t+(v?w:0)),z=oz+Math.floor(b+(d-b)*t+(v?0:w));for(const[dx,dz]of[[0,0],[1,0],[0,1]]){const X=x+dx,Z=z+dz,q=I(X,Z);if(X<ox+2||Z<oz+2||X>=ox+N-2||Z>=oz+N-2||MAP.lm[q])continue;kill(X,Z);if(MAP.g[q]===G0||MAP.g[q]===GW)MAP.g[q]=GP;}}}};
 const put=(x,z,k,o={})=>{const q=I(Math.floor(x),Math.floor(z));if(MAP.obj[q]||MAP.lm[q]||MAP.g[q]===GW)return false;MAP.obj[q]=Object.assign({t:"x12",k,x,z,s:R(),r},o);return true;};
 const prop=(x,z,k,sc)=>{const q=I(Math.floor(x),Math.floor(z));if(MAP.obj[q]||MAP.lm[q]||MAP.g[q]===GW)return;MAP.obj[q]={t:"m",k,sc,rot:R()*6.28,f:1};};
 const occ=(x,z)=>{const q=I(Math.floor(x),Math.floor(z));if(!MAP.obj[q])MAP.obj[q]={t:"occ"};};
 const deco=(x,z,k,o={})=>DECO.push(Object.assign({x,z,k,s:R(),r},o));
 const P=k=>ptR(r,k);
 for(const[k,d]of[["nest",3.2],["find1",3.1],["camp",4.9],["puz",3.9],["find2",4.2],["seal",3.5],["trez",1.6],["tg",2.2]])clear(P(k).x,P(k).z,d);
 for(const[x,z]of G.gw)clear(x,z,1.4);for(const g of G.G)clear(g.x,g.z,2.3);
 for(const p of G.paths)path(p);
 // duvarlar
 const gate=(x,z)=>G.G.find(g=>x>=g.t[0]&&x<=g.t[2]&&z>=g.t[1]&&z<=g.t[3]),open=SR[r];
 const wall=(x,z,h)=>{const q=I(x,z);if(MAP.lm[q]||MAP.g[q]===GR)return;const g=gate(x,z);if(g){MAP.g[q]=GP;kill(x,z);if(open<=g.s)MAP.obj[q]={t:"altar",gate:1};return;}
  if(MAP.g[q]===GW||MAP.g[q]===GB){if(MAP.g[q]===GW)return;MAP.g[q]=G0;}const o=MAP.obj[q];if(o&&(o.t==="occ"||(o.t==="m"&&(o.f||1)>1)))return;kill(x,z);MAP.obj[q]={t:"x12",k:"wallR",x,z,s:R(),r,hz:h,nx:!!gate(x+(h?1:0),z+(h?0:1))||!!gate(x-(h?1:0),z-(h?0:1))};MAP.g[q]=G0;};
 for(let z=2;z<N-2;z++)wall(ox+G.vx,oz+z,false);
 for(let x=2;x<N-2;x++)if(G.cut(x+0.5,G.hz-0.5)!==G.cut(x+0.5,G.hz+0.5)&&x!==G.vx)wall(ox+x,oz+G.hz,true);
 // ---- ortak mekânlar: yuva, kamp, ateş ----
 {const{x,z}=P("nest");put(x,z,"burrow");for(let k=0;k<6;k++){if(k===1||k===4)continue;const a=k/6*6.283+0.5;put(x+Math.cos(a)*2.4,z+Math.sin(a)*2.4,"rock",{h:0.7+R()*0.7});}for(let k=0;k<10;k++){const a=R()*6.283,d=1+R()*3;deco(x+Math.cos(a)*d,z+Math.sin(a)*d,k%3?"bone":"skull");}}
 {const{x,z}=P("camp");put(x,z,r===3?"caul":"fire");for(const[dx,dz,c]of[[-3,-2.4,0],[0.4,-3.6,1],[3.2,-2,2]]){put(x+dx,z+dz,r===4?"totem":"tent",{c});occ(x+dx,z+dz-1);}
  for(let k=0;k<9;k++){const a=Math.PI*(1.08+k*0.105);put(x+Math.cos(a)*5.4,z+Math.sin(a)*4.9,r===4?"rock":"stake",{h:0.9});}
  put(x+3.6,z+1.4,"crate",{h:0.5});put(x-3.8,z+1.2,r===4?"totem":"rack",{c:1});deco(x-1.2,z+0.9,"log");deco(x+1.3,z+0.8,"log");for(let k=0;k<6;k++)deco(x-4+R()*8,z-1+R()*4,k%2?"bone":"shard");}
 {const{x,z}=P("def");if(!MAP.obj[I(Math.floor(x),Math.floor(z))])MAP.obj[I(Math.floor(x),Math.floor(z))]={t:"x12",k:"beacon",x:x+0.5,z:z+0.5,s:0.4,r};}
 {const{x,z}=P("tg");for(const[a,b]of[[-1.6,-1.2],[1.6,-1.2]])put(x+a,z+b,"obel");}
 {const{x,z}=P("puz");put(x,z,["","obelB","well","totem","well"][r],{c:2});for(let k=0;k<8;k++){const a=R()*6.283,d=1.4+R()*2.2;deco(x+Math.cos(a)*d,z+Math.sin(a)*d,k%3?"shard":"bone");}}
 const A=P("find1"),B=P("find2");
 if(r===1){put(A.x,A.z,"ribs");for(const d of[-1,1])occ(A.x+d,A.z);for(let k=0;k<8;k++)deco(A.x-2.6+R()*5.2,A.z-2+R()*4,k%2?"bone":"stones");
  for(let k=0;k<5;k++)prop(44+ox+Math.cos(k*1.3)*3.1,36+oz+Math.sin(k*1.3)*2.2,"palm",0.9+R()*0.25);// vaha
  for(let k=0;k<9;k++){const a=k/9*6.283;if(k===2||k===6)continue;put(B.x+Math.cos(a)*3.3,B.z+Math.sin(a)*2.7,k%2?"colm":"obel");}put(B.x,B.z-0.4,"arch");occ(B.x-1,B.z-0.4);occ(B.x+1,B.z-0.4);for(let k=0;k<9;k++)deco(B.x-3.6+R()*7.2,B.z-3+R()*6,k%3?"shard":"column");}
 if(r===2){put(A.x,A.z,"cart");occ(A.x-1,A.z);occ(A.x+1,A.z);put(A.x+1.2,A.z+1.9,"sack");put(A.x-2,A.z-1.2,"sack");deco(A.x-1.6,A.z+1.6,"wheel");deco(A.x+0.2,A.z+2.2,"cloth");
  let n=0;for(let b=0;b<3;b++)for(let a=0;a<4;a++){if(b===1&&(a===1||a===2))continue;put(B.x-3+a*2,B.z-2.2+b*2.2,"stat",{n:n++});}put(B.x,B.z,"obelB");for(let k=0;k<8;k++)deco(B.x-3.6+R()*7.2,B.z-2.8+R()*5.6,k%2?"crys":"shard");
  for(let k=0;k<7;k++)prop(ox+41+R()*9,oz+42+R()*6,"kristal",1+R()*1.1);}
 if(r===3){put(A.x,A.z,"boat");occ(A.x-1,A.z);occ(A.x+1,A.z);put(A.x+1.4,A.z+1.7,"crate",{h:0.45});for(let k=0;k<8;k++)deco(A.x-2.4+R()*4.8,A.z-1.8+R()*3.6,k%2?"plank":"shard");
  let n=0;for(let b=0;b<3;b++)for(let a=0;a<4;a++){if(b===1&&(a===1||a===2))continue;put(B.x-3+a*2,B.z-2.2+b*2.2,n%3===2?"totem":"tomb",{n:n++,c:1});}put(B.x,B.z,"dead");for(let k=0;k<9;k++)deco(B.x-3.6+R()*7.2,B.z-2.8+R()*5.6,k%2?"bone":"skull");}
 if(r===4){put(A.x,A.z,"tower");occ(A.x-1,A.z);occ(A.x+1,A.z);occ(A.x,A.z-1);put(A.x+2,A.z+1.3,"rock",{h:0.6});for(let k=0;k<8;k++)deco(A.x-2.6+R()*5.2,A.z-1+R()*3.4,k%2?"plank":"stones");
  put(B.x,B.z-0.6,"smith");occ(B.x-1,B.z-0.6);occ(B.x+1,B.z-0.6);put(B.x-2.4,B.z+1.4,"rack");put(B.x+2.6,B.z+1.2,"anvil");put(B.x+2.8,B.z-1.4,"crate",{h:0.5});put(B.x-3,B.z-1.4,"crate",{h:0.45});for(let k=0;k<7;k++)deco(B.x-3.4+R()*6.8,B.z-1+R()*4,k%2?"plank":"shard");}
 // dağınık süsler
 const D0=DECO.filter(d=>d.r===r);for(let t=0,n=0;t<3000&&n<130;t++){const x=ox+3+R()*(N-6),z=oz+3+R()*(N-6),q=I(Math.floor(x),Math.floor(z));if(MAP.g[q]!==G0||MAP.obj[q]||MAP.lm[q])continue;if(D0.some(d=>Math.hypot(d.x-x,d.z-z)<2.2))continue;n++;deco(x,z,G.deco[Math.floor(R()*G.deco.length)]);D0.push(DECO[DECO.length-1]);}
 // muhafız ve tablet bekçisinin yeri geçitler kapalıyken de doğru bulunsun
 const L=MAP.regions[r].L,lx=L.x+L.F/2,free4=(x,z)=>walk(x,z)&&walk(x+1,z)&&walk(x-1,z)&&walk(x,z+1)&&walk(x,z-1);let b=null;for(let d=1;d<8&&!b;d++)for(const a of[0,1,-1,2,-2]){const X=Math.floor(lx)+a,Z=L.y+L.F+d;if(free4(X,Z)){b={x:X+0.5,z:Z+0.5};break;}}
 RSPOT[r]={boss:b||{x:lx,z:L.y+L.F+2.5},tg:P("tg")};}
genWorld=(function(o){return function(){const m=o(),old=MAP;MAP=m;for(let r=1;r<RG.length;r++){SR[r]=secNR(r);RG[r].fog=[0,1,2].map(k=>k<SR[r]?0:1);try{mapR(r);}catch(e){console.warn("bolge",r,e);}}MAP=old;return m;};})(genWorld);

// ---- yeni şekiller ----
const SN12=hex("#f4f8fb");
Object.assign(B12,{
 wallR(mb,o,i,j){const G=RG[o.r];
  if(o.r===3){// sazlık: kazıklı, örme çit
   const R=rng(i*91+j*57),n=3;for(let k=0;k<n;k++){const u=(k+0.5)/n,h=o.nx?2.0+k*0.12:1.05+R()*0.5,x=o.hz?i+u:i+0.5,z=o.hz?j+0.5:j+u;mb.xf(M4.chain(M4.T(x,0,z),M4.Rz((R()-0.5)*0.14),M4.Rx((R()-0.5)*0.14)));mb.cyl(0,-0.1,0,0.13,0.11,h+0.1,7,mulc(K12.wood,0.85+R()*0.3));mb.cyl(0,h,0,0.11,0,0.24,7,K12.woodL);}mb.xf(null);
   for(const y of[0.35,0.75]){if(o.hz)mb.box(i-0.02,y,j+0.36,i+1.02,y+0.12,j+0.44,K12.rope,K12.woodD);else mb.box(i+0.56,y,j-0.02,i+0.64,y+0.12,j+1.02,K12.rope,K12.woodD);}if(o.nx){mb.smooth=true;mb.sph(i+0.5,2.35,j+0.5,0.2,0.22,0.2,K12.bone,6,9);mb.smooth=false;}return;}
  B12.wall(mb,o,i,j);
  if(o.r===4){const R=rng(i*31+j*17),y=o.nx?2.5:0.95+rng(i*91+j*57)()*1.15;mb.smooth=true;mb.sph(i+0.5,y,j+0.5,o.hz?0.56:0.46,0.16+R()*0.08,o.hz?0.46:0.56,SN12,5,9,0,true);mb.smooth=false;}
  if(o.r===2&&o.s<0.35){const R=rng(i*13+j*7);for(let k=0;k<3;k++){mb.xf(M4.chain(M4.T(i+0.2+R()*0.6,0,j+0.2+R()*0.9),M4.Rx((R()-0.5)*0.7),M4.Rz((R()-0.5)*0.7)));const h=0.5+R()*0.7;mb.cyl(0,0,0,0.1,0.1,h,6,hex("#d8ecf6"),false);mb.cyl(0,h,0,0.1,0,0.2,6,hex("#ffffff"));}mb.xf(null);}},
 beacon(mb,o){const{x,z}=o,c=K12.stone;mb.cyl(x,0,z,0.62,0.55,0.22,8,c[1],true,0,c[0]);mb.cyl(x,0.22,z,0.3,0.24,0.75,8,c[0],true,0,c[1]);mb.cyl(x,0.97,z,0.28,0.46,0.26,10,K12.gold,true,0,K12.dark);mb.cyl(x,1.12,z,0.3,0,0.75,7,K12.fire,false,1);mb.cyl(x+0.08,1.12,z+0.06,0.18,0,0.5,6,K12.fire2,false,1);for(let k=0;k<4;k++){const a=k*1.571+0.78;mb.bbox(x+Math.cos(a)*0.62-0.09,0,z+Math.sin(a)*0.62-0.09,x+Math.cos(a)*0.62+0.09,0.5,z+Math.sin(a)*0.62+0.09,0.03,K12.teal,K12.tealD,K12.tealD);}},
 obelB(mb,o){const{x,z}=o,c=K12.stone;mb.bbox(x-0.6,0,z-0.6,x+0.6,0.22,z+0.6,0.05,c[0],c[1],c[2]);mb.bbox(x-0.44,0.22,z-0.44,x+0.44,0.42,z+0.44,0.04,c[0],c[1],c[2]);mb.bbox(x-0.3,0.42,z-0.3,x+0.3,2.7,z+0.3,0.04,c[0],c[1],c[2],0,0.1);mb.cyl(x,2.7,z,0.27,0,0.4,4,K12.gold,false);for(let k=0;k<4;k++)mb.box(x-0.14,0.75+k*0.42,z+0.27-k*0.014,x+0.14,0.92+k*0.42,z+0.31-k*0.014,k%2?K12.teal:K12.gold,K12.tealD);},
 colm(mb,o){const{x,z}=o,c=K12.stone,h=0.9+o.s*1.4;mb.bbox(x-0.34,0,z-0.34,x+0.34,0.16,z+0.34,0.04,c[0],c[1],c[2]);mb.smooth=true;mb.cyl(x,0.16,z,0.24,0.21,h,10,c[0],true,0,c[1]);mb.smooth=false;if(o.s>0.45)mb.bbox(x-0.32,h+0.16,z-0.32,x+0.32,h+0.34,z+0.32,0.04,c[0],c[1],c[2]);else rock12(mb,x+0.4,z+0.3,0.22,0.2,5);},
 arch(mb,o){const{x,z}=o,c=K12.stone;for(const s of[-1,1]){mb.bbox(x+s*1.05-0.32,0,z-0.32,x+s*1.05+0.32,2.1,z+0.32,0.06,c[0],c[1],c[2],0,0.04);mb.box(x+s*1.05-0.2,0.7,z+0.3,x+s*1.05+0.2,1.5,z+0.35,K12.teal,K12.tealD);}mb.bbox(x-1.5,2.1,z-0.4,x+1.5,2.5,z+0.4,0.07,c[0],c[1],c[2]);mb.bbox(x-1.2,2.5,z-0.3,x+0.5,2.75,z+0.3,0.06,c[0],c[1],c[2]);mb.cyl(x,2.06,z+0.42,0.3,0.3,0.06,12,K12.gold,true);mb.smooth=true;mb.sph(x,-0.1,z+0.1,1.5,0.42,1.1,K12.sand,6,12,0,true);mb.smooth=false;},
 ribs(mb,o){const{x,z}=o,b=K12.bone;mb.smooth=true;mb.xf(M4.chain(M4.T(x,0.28,z),M4.Rz(Math.PI/2)));mb.cyl(0,-1.7,0,0.12,0.15,3.2,8,b);for(let k=0;k<6;k++){const u=-1.3+k*0.5,s=1-Math.abs(k-2.5)*0.12;for(const d of[-1,1]){let py=0.3,pz=0;for(let q=0;q<5;q++){const a=q/5*2.2,ny=0.3+Math.sin(a+0.25)*1.15*s,nz=d*(1-Math.cos(a+0.25))*0.75*s,l=Math.hypot(ny-py,nz-pz);mb.xf(M4.chain(M4.T(x+u,py,z+pz),M4.Rx(Math.atan2(nz-pz,ny-py))));mb.cyl(0,0,0,0.085-q*0.01,0.075-q*0.01,l+0.03,6,q%2?b:K12.boneD);py=ny;pz=nz;}}}
  mb.xf(M4.chain(M4.T(x+2.05,0.32,z),M4.Rz(-0.15)));mb.sph(0,0.12,0,0.46,0.36,0.36,b,8,12);mb.sph(0.5,-0.02,0,0.34,0.2,0.24,b,6,10);for(const d of[-1,1]){mb.sph(0.14,0.2,d*0.27,0.12,0.12,0.1,K12.dark,5,8);}mb.xf(null);mb.smooth=false;},
 sack(mb,o){const{x,z}=o,c=hex("#d9cfae");mb.smooth=true;for(const[a,b,s]of[[0,0,1],[0.42,0.16,0.8],[0.12,0.42,0.75]]){mb.sph(x+a,0.2*s,z+b,0.27*s,0.26*s,0.23*s,c,6,10);mb.cyl(x+a,0.4*s,z+b,0.07*s,0.12*s,0.12*s,7,mulc(c,0.85));}mb.smooth=false;},
 stat(mb,o){const{x,z}=o,c=hex("#eef3f6"),d=hex("#c3ced6"),br=o.n%4===2;mb.bbox(x-0.34,0,z-0.34,x+0.34,0.2,z+0.34,0.04,K12.stone[0],K12.stone[1],K12.stone[2]);mb.smooth=true;mb.cyl(x,0.2,z,0.25,0.17,0.72,10,c,true,0,d);mb.cyl(x,0.92,z,0.17,0.22,0.22,10,c);mb.sph(x,1.14,z,0.24,0.1,0.16,c,6,10);if(!br){mb.sph(x,1.36,z,0.15,0.17,0.15,c,7,10);mb.cyl(x,1.42,z,0.16,0.13,0.14,10,d);}for(const s of[-1,1]){mb.xf(M4.chain(M4.T(x+s*0.23,1.12,z),M4.Rx(o.s>0.5?-2.4:-0.6),M4.Rz(s*0.2)));mb.cyl(0,-0.36,0,0.06,0.07,0.36,7,c);}mb.xf(null);mb.smooth=false;},
 boat(mb,o){const{x,z}=o;mb.xf(M4.chain(M4.T(x,0.12,z),M4.Ry(0.3),M4.Rx(0.22)));const L=1.75,n=8,w=u=>0.56*Math.sqrt(Math.max(0,1-u*u)),y=u=>0.42+u*u*0.34;for(let k=0;k<n;k++){const a=-1+k*2/n,b=a+2/n;for(const s of[-1,1]){mb.quad([a*L,0,s*w(a)*0.45],[b*L,0,s*w(b)*0.45],[b*L,y(b),s*w(b)],[a*L,y(a),s*w(a)],k%2?K12.wood:K12.woodL,[0,0.2,0]);mb.quad([a*L,0.02,s*w(a)*0.42],[b*L,0.02,s*w(b)*0.42],[b*L,y(b),s*(w(b)-0.05)],[a*L,y(a),s*(w(a)-0.05)],K12.woodD,[0,0.4,s*3]);mb.quad([a*L,y(a),s*w(a)],[b*L,y(b),s*w(b)],[b*L,y(b),s*(w(b)-0.07)],[a*L,y(a),s*(w(a)-0.07)],K12.woodL,[0,-1,0]);}mb.quad([a*L,0.03,-w(a)*0.44],[b*L,0.03,-w(b)*0.44],[b*L,0.03,w(b)*0.44],[a*L,0.03,w(a)*0.44],K12.woodD,[0,-1,0]);}
  mb.box(-0.5,0.26,-0.5,-0.3,0.32,0.5,K12.woodL,K12.wood);mb.box(0.45,0.26,-0.48,0.65,0.32,0.48,K12.woodL,K12.wood);mb.cyl(0,0,0,0.06,0.05,1.5,6,K12.wood);mb.quad([0.05,0.7,0],[0.75,0.62,0.12],[0.6,1.1,0.1],[0.05,1.42,0],K12.sand,[0,1,-3]);mb.quad([0.05,0.7,-0.01],[0.75,0.62,0.11],[0.6,1.1,0.09],[0.05,1.42,-0.01],K12.sandD,[0,1,3]);mb.xf(null);},
 caul(mb,o){const{x,z}=o;for(let k=0;k<7;k++){const a=k/7*6.283;rock12(mb,x+Math.cos(a)*0.55,z+Math.sin(a)*0.55,0.15,0.16,k*3+1);}mb.cyl(x,0.05,z,0.34,0,0.5,7,K12.fire,false,1);mb.smooth=true;const c=hex("#34383f");mb.sph(x,0.62,z,0.5,0.4,0.5,c,8,14);mb.cyl(x,0.86,z,0.43,0.48,0.12,14,mulc(c,1.25),true,0,hex("#63e06a"));mb.smooth=false;mb.cyl(x,0.97,z,0.38,0.38,0.02,14,hex("#7dff6a"),true,1,hex("#7dff6a"));for(const[a,b,s]of[[0.12,0.08,0.09],[-0.14,-0.05,0.07],[0.02,-0.18,0.06]])mb.sph(x+a,1.02,z+b,s,s,s,hex("#c9ff9a"),4,7,1);for(const s of[-1,0,1]){mb.xf(M4.chain(M4.T(x+s*0.62,0,z-0.3+Math.abs(s)*0.55),M4.Rz(s*0.3),M4.Rx(s?-0.25:0.3)));mb.cyl(0,0,0,0.045,0.035,1.95,5,K12.wood);}mb.xf(null);},
 totem(mb,o){const{x,z}=o,cs=[K12.red,K12.teal,K12.gold],w=K12.wood;mb.bbox(x-0.36,0,z-0.36,x+0.36,0.16,z+0.36,0.04,K12.stone[0],K12.stone[1],K12.stone[2]);const n=3+((o.c||0)>1?1:0);for(let k=0;k<n;k++){const y=0.16+k*0.62,c=cs[(k+(o.c||0))%3];mb.bbox(x-0.27,y,z-0.25,x+0.27,y+0.6,z+0.25,0.06,mulc(w,1.1+k*0.05),mulc(w,1+k*0.06),w);for(const s of[-1,1]){mb.box(x+s*0.12-0.07,y+0.32,z+0.24,x+s*0.12+0.07,y+0.44,z+0.29,K12.fire2,K12.dark);}mb.box(x-0.15,y+0.12,z+0.24,x+0.15,y+0.2,z+0.29,K12.bone,K12.dark);mb.box(x-0.29,y+0.5,z-0.27,x+0.29,y+0.58,z+0.28,c,mulc(c,0.75));}
  const y=0.16+(n-1)*0.62+0.3;for(const s of[-1,1]){mb.tri([x+s*0.25,y+0.14,z],[x+s*0.95,y+0.34,z],[x+s*0.25,y-0.14,z],cs[(o.c||0)%3],[x,y,z-2]);mb.tri([x+s*0.25,y+0.14,z-0.02],[x+s*0.95,y+0.34,z-0.02],[x+s*0.25,y-0.14,z-0.02],cs[(o.c||0)%3],[x,y,z+2]);}if(RG[o.r].snow){mb.smooth=true;mb.sph(x,y+0.32,z,0.3,0.12,0.28,SN12,5,9,0,true);mb.smooth=false;}},
 tower(mb,o){const{x,z}=o,c=K12.stone,R=rng(77);for(let y=0;y<6;y++)for(let k=0;k<12;k++){const a=(k+y*0.5)/12*6.283;if(y>1&&Math.cos(a-0.6)>1.15-y*0.22)continue;if(y<3&&Math.abs(Math.sin(a)-1)<0.06)continue;mb.xf(M4.chain(M4.T(x+Math.cos(a)*1.02,y*0.46,z-0.2+Math.sin(a)*1.02),M4.Ry(-a+Math.PI/2)));mb.bbox(-0.28,0,-0.17,0.28,0.45,0.17,0.04,c[0],mulc(c[(k+y)%2],0.95+R()*0.12),c[2]);}mb.xf(null);for(let k=0;k<6;k++)rock12(mb,x+0.6+R()*1.1,z+0.4+R()*0.9,0.2+R()*0.16,0.2+R()*0.18,k*7+2);mb.xf(M4.chain(M4.T(x+0.4,0.2,z+0.9),M4.Ry(0.6),M4.Rz(0.5)));mb.box(-1,0,-0.08,1,0.14,0.08,K12.woodL,K12.wood);mb.xf(null);mb.smooth=true;mb.sph(x-0.55,2.72,z-0.5,0.5,0.16,0.42,SN12,5,9,0,true);mb.smooth=false;},
 smith(mb,o){const{x,z}=o,c=K12.stone;mb.bbox(x-1.35,0,z-0.6,x+1.35,0.8,z+0.6,0.07,c[0],c[1],c[2],2);mb.bbox(x-0.95,0.8,z-0.6,x+0.95,1.7,z+0.35,0.07,c[0],c[1],c[2],0,0.12);mb.bbox(x-0.45,1.7,z-0.5,x+0.45,2.9,z+0.2,0.06,c[0],c[1],c[2],0,0.06);mb.box(x-0.5,0.3,z+0.58,x+0.5,1.15,z+0.62,K12.dark,K12.dark);mb.cyl(x-0.18,0.35,z+0.66,0.2,0,0.55,6,K12.fire,false,1);mb.cyl(x+0.16,0.35,z+0.66,0.17,0,0.42,6,K12.fire2,false,1);mb.box(x-0.5,0.3,z+0.56,x+0.5,0.42,z+0.74,hex("#ff7a20"),hex("#ff7a20"),null,1);mb.smooth=true;mb.sph(x-1.1,0.8,z,0.3,0.1,0.5,SN12,5,9,0,true);mb.smooth=false;mb.sph(x,2.95,z-0.15,0.26,0.14,0.22,hex("#ff9a30"),3,6,1);},
 anvil(mb,o){const{x,z}=o,i=hex("#4c525c");mb.cyl(x,0,z,0.26,0.24,0.42,9,K12.wood,true,0,K12.woodL);mb.bbox(x-0.16,0.42,z-0.12,x+0.16,0.58,z+0.12,0.02,i,mulc(i,0.85),i);mb.bbox(x-0.34,0.58,z-0.15,x+0.26,0.78,z+0.15,0.03,mulc(i,1.35),i,i);mb.xf(M4.chain(M4.T(x+0.26,0.68,z),M4.Rz(-Math.PI/2)));mb.cyl(0,0,0,0.1,0,0.3,7,mulc(i,1.2));mb.xf(null);mb.box(x-0.1,0.79,z-0.04,x+0.2,0.83,z+0.04,hex("#ff8a2a"),hex("#ff8a2a"),null,1);}});
D12.crys=function(mb,d){const R=rng(Math.floor(d.s*9999));for(let k=0;k<4;k++){const h=0.22+R()*0.42;mb.xf(M4.chain(M4.T(d.x+(R()-0.5)*0.5,0,d.z+(R()-0.5)*0.5),M4.Rx((R()-0.5)*0.8),M4.Rz((R()-0.5)*0.8)));mb.cyl(0,0,0,0.07,0.07,h,6,hex("#d4e9f4"),false);mb.cyl(0,h,0,0.07,0,0.13,6,hex("#ffffff"));}mb.xf(null);};
buildObj=(function(o){return function(mb,ob,i,j){if(ob.t==="x12"&&ob.r)return withPal(ob.r,()=>o(mb,ob,i,j));return o(mb,ob,i,j);};})(buildObj);
for(const k in D12){const f=D12[k];D12[k]=function(mb,d){if(d.r)withPal(d.r,()=>f(mb,d));else f(mb,d);};}

// ---- yaratıklar ----
const RT12=[{hp:0.7,dm:0.8,sc:0.92},{hp:1,dm:1,sc:1},{hp:1.5,dm:1.25,sc:1.1}];const RHP=[1,1,0.9,0.75,0.5],RDM=[1,1,0.9,0.7,0.45];// görev başına daha az yaratık kesildiği için ileri haritalar biraz yumuşak
let LOCKR=[];
function mkR(r,t,s,x,z,camp,el){const T=ETYPE[t],Q=RT12[s],o=Math.floor(Math.random()*4),mul=Math.pow(4,r),k=1+(o-1.5)*0.06,hp=Math.round(T.hp*mul*RHP[r]*Q.hp*k*(el?5:1));
 return{t,r,s12:s,lv:RG[r].lv[s]+o+(el?3:0),camp,hx:x,hz:z,x,z,yaw:Math.random()*6.28,tYaw:0,spd:0,phase:Math.random()*6,hpMax:hp,hp,dmg:Math.round(T.dmg*Math.pow(2.2,r)*RDM[r]*Q.dm*k*(el?1.8:1)),state:"idle",cd:Math.random(),atk:0,hitDone:false,dead:0,respawn:0,flash:0,wander:Math.random()*3,wx:x,wz:z,seed:Math.random()*10,showHp:0,sc:Q.sc*(el?1.35:1)*(1+(o-1.5)*0.03),elite:!!el};}
const wkR=(r,x,z,s)=>{const i=Math.floor(x),j=Math.floor(z),G=RG[r];if(x<G.ox+2.5||z<G.oz+2.5||x>G.ox+N-2.5||z>G.oz+N-2.5||secR(r,x,z)!==s)return false;return walk(i,j)&&walk(i+1,j)&&walk(i-1,j)&&walk(i,j+1)&&walk(i,j-1);};
function campsR(r){const G=RG[r],R=rng(900+r),out=[],P=k=>ptR(r,k),C=G.mix,S0=MAP.regions[r].S;
 const ent=MAP.passes.filter(p=>p.a===r-1||p.a===r);
 // önce mekânlar, sonra eşit aralıklı kamplar
 out.push({s:secR(r,P("nest").x,P("nest").z),t:G.type[0],x:P("nest").x,z:P("nest").z+2});out.push({s:1,t:G.type[1],x:P("camp").x,z:P("camp").z+2.2,el:1});out.push({s:2,t:G.type[2],x:P("find2").x,z:P("find2").z+3.2,el:1});
 const X=BIGM&&EXT[r];if(X)X.camp.forEach((q,i)=>out.push({s:X.cs[i],t:G.type[X.cs[i]],x:G.ox+q[0],z:G.oz+q[1],ex:1,el:i?2:0}));
 const far=(x,z)=>!X||(Math.hypot(G.ox+X.big.x-x,G.oz+X.big.z-z)>5.8&&X.chest.every(q=>Math.hypot(G.ox+q.x-x,G.oz+q.z-z)>3.5));
 for(const[s,n]of[[0,8],[1,8],[2,8]]){let c=out.filter(q=>q.s===s&&!q.ex).length,el=s===0?0:1;for(let t=0;t<5000&&c<n;t++){const x=G.ox+3+R()*(N-6),z=G.oz+3+R()*(N-6);if(!wkR(r,x,z,s)||!far(x,z))continue;const d=t<2500?7.5:5.5;if(out.some(q=>Math.hypot(q.x-x,q.z-z)<d)||ent.some(p=>Math.hypot(p.x-x,p.z-z)<7)||G.G.some(g=>Math.hypot(g.x-x,g.z-z)<3.5)||["puz","seal","trez","tg","find1","def"].some(k=>Math.hypot(P(k).x-x,P(k).z-z)<(k==="def"?6:4.6)))continue;
   out.push({s,t:c%2===0?G.type[s]:C[s][1+((c>>1)%(C[s].length-1))],x,z,el:s>0&&c===4?1:0});c++;}}return out;}
setupSpecials=(function(o){return function(){o();ENEMIES=ENEMIES.filter(e=>!(e.r>=1&&!e.boss&&!e.tg));LOCKR=[];let id=1000;
 for(let r=1;r<RG.length;r++)for(const c of campsR(r)){const[x,z]=near12(c.x,c.z,(a,b)=>wkR(r,a,b,c.s)),camp={x,z,field:null,s:c.s,id:id++};
  for(let k=0,cn=c.n||5;k<cn;k++){const a=k/cn*6.283+Math.random()*0.5,d=(k?(cn>5?1.4:1)+Math.random()*0.6:0.2)*(ETYPE[c.t].hp>250||c.t==='kum_ruhu'?1.75:1),[ex,ez]=near12(x+Math.cos(a)*d,z+Math.sin(a)*d,(p,q)=>free(p,q)&&secR(r,p,q)===c.s),e=mkR(r,c.t,c.s,ex,ez,camp,c.el&&k===0);if(c.el===2&&k===0)bigE(e);(c.s<SR[r]?ENEMIES:LOCKR).push(e);}}};})(setupSpecials);
// önceki bölgeden daha az yaratık kesildiği için muhafızın canı Uruşa'daki gibi kısaltıldı
spawnGuardian=(function(o){return function(r){const n=ENEMIES.length;o(r);if(r>0&&r<RG.length&&ENEMIES.length>n){const e=ENEMIES[ENEMIES.length-1];if(e.boss){e.hpMax=e.hp=Math.round(e.hpMax*[1,0.3,0.18,0.09,0.05][r]);e.dmg=Math.round(e.dmg*0.55*RDM[r]);e.lv=LVREQ[r]+2;}}};})(spawnGuardian);
spawnTGuard=(function(o){return function(r){const n=ENEMIES.length;o(r);if(r>0&&ENEMIES.length>n){const e=ENEMIES[ENEMIES.length-1];if(e.tg){e.hpMax=e.hp=Math.round(e.hpMax*[1,0.35,0.28,0.16,0.055][r]);e.dmg=Math.round(e.dmg*0.55*RDM[r]);e.lv=RG[r].lv[2]+4;}}};})(spawnTGuard);

// ---- sis ----
let GDR=[];
function fogR(r){const D=GDR[r];if(!D)return;let any=false;const f=RG[r].fog;for(let k=0;k<N*N;k++){const v=f[D.s[k]];if(v>0.01)any=true;D.d[k*4+3]=Math.round(255*(1-v));}window.SECFOGS=window.SECFOGS||[];SECFOGS[r]=any;
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,gdTex);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texSubImage2D(gl.TEXTURE_2D,0,RG[r].ox,RG[r].oz,N,N,gl.RGBA,gl.UNSIGNED_BYTE,D.d);gl.activeTexture(gl.TEXTURE0);}
uploadGD=(function(o){return function(){const ti=gl.texImage2D;let keep=null;gl.texImage2D=function(...a){if(a[3]===MAP.W&&a[8]&&a[8].length===MAP.W*MAP.H*4)keep=a[8];return ti.apply(gl,a);};try{o();}finally{delete gl.texImage2D;if(gl.texImage2D!==ti)gl.texImage2D=ti;}if(!keep)return;
 for(let r=1;r<RG.length;r++){const G=RG[r],d=new Uint8Array(N*N*4),s=new Int8Array(N*N);for(let z=0;z<N;z++)for(let x=0;x<N;x++){const a=((z+G.oz)*MAP.W+x+G.ox)*4,b=(z*N+x)*4;d[b]=keep[a];d[b+1]=keep[a+1];d[b+2]=keep[a+2];d[b+3]=255;let v=G.cut(x+0.5,z+0.5);if(x===G.vx)v=Math.min(G.cut(x-0.5,z+0.5),v);if(z===G.hz)v=Math.min(v,G.cut(x+0.5,z-0.5));s[z*N+x]=v;}GDR[r]={d,s};fogR(r);}};})(uploadGD);
buildMinimap=(function(o){return function(){o();if(!mmCanvas)return;const x=mmCanvas.getContext("2d");x.fillStyle="#cdd0d6";for(let r=1;r<RG.length;r++){const G=RG[r];for(let j=0;j<N;j++)for(let i=0;i<N;i++)if(G.cut(i+0.5,j+0.5)>=SR[r])x.fillRect(G.ox+i,G.oz+j,1,1);}};})(buildMinimap);

// ---- bölüm açılışı ----
function openSecR(r){const G=RG[r],s=SR[r];SR[r]=s+1;for(const g of G.G)if(g.s===s){g.k=0.001;for(let z=g.t[1];z<=g.t[3];z++)for(let x=g.t[0];x<=g.t[2];x++)MAP.obj[z*MAP.W+x]=null;}
 // iki yanı da açık değilse (ör. giriş ile derin bölüm arası) geçit sırasını bekler
 FLOW=null;const add=LOCKR.filter(e=>e.r===r&&e.s12<SR[r]);LOCKR=LOCKR.filter(e=>!(e.r===r&&e.s12<SR[r]));for(const e of add){e.state="idle";e.rise=0.7;ENEMIES.push(e);}buildMinimap();
 const a=secR(r,P.x,P.z),g=G.G.filter(q=>q.s===s).sort((p,q)=>(q.a===a)-(p.a===a)||Math.hypot(p.x-P.x,p.z-P.z)-Math.hypot(q.x-P.x,q.z-P.z))[0],t=ptR(r,s===1?"camp":"find2");
 CINE={t:0,s,r,g,to:t,fx:cam.x,fz:cam.z,hit:false,gs:G.G,nm:G.n[s],sub:G.op[s],fog:G.fog,fup:()=>fogR(r)};joy.on=false;joy.ix=joy.iy=0;}

// ---- görevler ----
const TN=t=>ETYPE[t].name;
const QTX=[null,
 {a:["{n} Dev Akrep'i yenip geçit yolunu güvene al","Defeat {n} Giant Scorpions to secure the pass"],f1:["Kuma gömülü dev iskeleti bul","Find the giant skeleton buried in the sand"],co:["Kaybolan 5 su tulumunu topla","Gather the 5 lost waterskins"],it:["Su tulumu alındı","Waterskin taken"],b:["Vahayı ele geçiren {n} Çöl Yağmacısı'nı yen","Defeat {n} Desert Raiders who seized the oasis"],p:["Dikilitaşın sırrını çöz","Solve the secret of the obelisk"],e:["Yağmacıların iri yarı reisini yen","Defeat the raiders' hulking chief"],d:["Yağmacılar ateşi söndürmeye geliyor! Kutsal ateşi savun","Raiders are coming to put out the fire! Defend the sacred flame"],f2:["Kumların altından çıkan Gömülü Kent'i keşfet","Discover the Buried City rising from the sand"],g:["Gömülü Kent çevresinden {n} yaratığı temizle","Clear {n} creatures around the Buried City"],z:["Gizli sandığı bul: \"Kentin en uzak köşesinde, iki duvarın buluştuğu yerde\"","Find the hidden chest: \"At the city's farthest corner, where two walls meet\""],c:["{n} Kum Ruhu'nu rüzgâra geri gönder","Send {n} Sand Spirits back to the wind"],dw:["Yağmacılar dört yandan geliyor","Raiders are coming from all sides"],
  cl:["İlk yanan sudur. Yılan, yıldızdan hemen önce yanar. Güneş en sona kalır.","Water lights first. The snake comes right before the star. The sun is left for last."]},
 {a:["{n} Tuz Kertenkelesi'ni yenip kapıyı aç","Defeat {n} Salt Lizards and clear the gate"],f1:["Devrilen tuz kervanını bul","Find the overturned salt caravan"],co:["Dağılan 5 tuz çuvalını topla","Gather the 5 scattered salt sacks"],it:["Tuz çuvalı alındı","Salt sack taken"],b:["Ocakları basan {n} Kristal Yarasa'yı yen","Defeat {n} Crystal Bats swarming the pits"],p:["Tuz kuyusunun sırrını çöz","Solve the secret of the salt well"],e:["Ocağın iri yarı bekçisini yen","Defeat the hulking keeper of the pits"],d:["Yaratıklar ateşe yürüyor! Kutsal ateşi savun","Creatures march on the fire! Defend the sacred flame"],f2:["Taş kesilmiş halkın bahçesini keşfet","Discover the garden of the petrified people"],g:["Beyaz Şehir'den {n} yaratığı temizle","Clear {n} creatures from the White City"],z:["Gizli sandığı bul: \"Evlerin ardında, güneşin en geç vurduğu köşede\"","Find the hidden chest: \"Behind the houses, in the corner the sun reaches last\""],c:["{n} Tuz Kristali Canavarı'nı parçala","Shatter {n} Salt Crystal Monsters"],dw:["Yaratıklar dört yandan geliyor","Creatures are coming from all sides"],
  cl:["Su en son yanar. Yılan, güneşten sonra gelir. Yıldız ilk yanandır.","Water lights last. The snake comes after the sun. The star is first."]},
 {a:["Kıyıdaki {n} Bataklık Timsahı'nı yen","Defeat {n} Marsh Crocodiles on the shore"],f1:["Kıyıya vuran batık sandalı bul","Find the wrecked boat on the shore"],co:["Şifacının 5 otunu topla","Gather the healer's 5 herbs"],it:["Şifalı ot alındı","Herb taken"],b:["Bataklığı zehirleyen {n} Saz Cadısı'nı yen","Defeat {n} Reed Witches poisoning the marsh"],p:["Eski totemin sırrını çöz","Solve the secret of the old totem"],e:["Cadıların iri yarı başını yen","Defeat the hulking head of the witches"],d:["Cadılar ateşi boğmaya geliyor! Kutsal ateşi savun","The witches are coming to smother the fire! Defend the sacred flame"],f2:["Sisin içindeki batık mezarlığı keşfet","Discover the sunken graveyard in the mist"],g:["Batık Tapınak çevresinden {n} yaratığı temizle","Clear {n} creatures around the Sunken Temple"],z:["Gizli sandığı bul: \"Sazların bittiği, suyun sustuğu köşede\"","Find the hidden chest: \"In the corner where reeds end and water falls silent\""],c:["{n} Bataklık Hayaleti'ni huzura kavuştur","Lay {n} Marsh Ghosts to rest"],dw:["Cadılar dört yandan geliyor","Witches are coming from all sides"],
  cl:["Güneş en son yanar. Yılan, suyun hemen ardından gelir. İlk yanan su değildir.","The sun lights last. The snake comes right after the water. Water is not first."]},
 {a:["Geçidi kesen {n} Dağ Kurdu'nu yen","Defeat {n} Mountain Wolves blocking the pass"],f1:["Yıkılan nöbetçi kulesini bul","Find the ruined watchtower"],co:["Kardaki 5 demir külçesini topla","Gather the 5 iron ingots in the snow"],it:["Demir külçesi alındı","Iron ingot taken"],b:["Vadiyi ezen {n} Yuvarlanan Taş Totem'i kır","Break {n} Rolling Stone Totems crushing the valley"],p:["Donmuş kuyunun sırrını çöz","Solve the secret of the frozen well"],e:["Vadinin iri yarı bekçisini yen","Defeat the hulking keeper of the valley"],d:["Sürü ateşe geliyor! Kutsal ateşi savun","The pack is coming for the fire! Defend the sacred flame"],f2:["Ateşi hâlâ yanan Eski Demirhane'yi keşfet","Discover the Old Forge, its fire still burning"],g:["Demirhane çevresinden {n} yaratığı temizle","Clear {n} creatures around the forge"],z:["Gizli sandığı bul: \"Dağın en yüksek köşesinde, karın hiç erimediği yerde\"","Find the hidden chest: \"At the mountain's highest corner, where snow never melts\""],c:["{n} Kaya Devi'ni yere ser","Bring down {n} Rock Giants"],dw:["Sürü dört yandan geliyor","The pack is coming from all sides"],
  cl:["Yıldız, yılandan hemen önce yanar. Güneş sudan önce gelir. İlk yanan güneş, son yanan yılan değildir.","The star lights right before the snake. The sun comes before the water. The first is not the sun, the last is not the snake."]}];
const DEFN=[45,45,50,55,60];
chainFor=(function(o){const c={},f=function(r){if(!(r>=1&&r<RG.length))return o(r);if(c[r])return c[r];const G=RG[r],Q=QTX[r],K=G.kill,T=(k,n)=>L2(Q[k][0],Q[k][1]).replace("{n}",n),tb=TABLETS[TAB_OF[r]],st=n=>({k:"stat",n,x:L2("Özelliklerini "+n+" kez yükselt","Raise your stats "+n+" times")});
 return c[r]=[{k:"enter",x:L2("Geçitten geç, "+THEMES[r].name+" topraklarına adım at","Cross the pass into "+THEMES[r].name)},
  {k:"type",t:G.type[0],n:K[0],x:T("a",K[0])},{k:"find",at:"find1",x:T("f1")},{k:"coll",n:5,tp:2+r,x:T("co")},st(1+r),{k:"type",t:G.mix[0][1],n:Math.round(K[0]*0.6/5)*5,x:L2(Math.round(K[0]*0.6/5)*5+" "+TN(G.mix[0][1])+" devir","Defeat "+Math.round(K[0]*0.6/5)*5+" "+qPl(TN(G.mix[0][1])))},
  {k:"type",t:G.type[1],n:K[1],x:T("b",K[1])},{k:"puz",at:"puz",tp:2,x:T("p")},{k:"elite",n:1,tp:3+r,x:T("e")},{k:"def",n:DEFN[r],x:T("d")},{k:"mid",n:1,tp:8+2*r,x:L2("İnindeki "+ETYPE[MIDS[r].t].name+"'"+MIDS[r].ac+" yere ser","Take down the "+ETYPE[MIDS[r].t].name+" in its lair")},
  {k:"find",at:"find2",x:T("f2")},{k:"deep",n:K[2],x:T("g",K[2])},{k:"trez",tp:4+r,x:T("z")},{k:"tab",x:L2(tb.n+" Tableti'ni bekçisinden al","Take the "+tb.n+" Tablet from its keeper")},{k:"type",t:G.type[2],n:K[3],x:T("c",K[3])},
  {k:"puz",at:"seal",tp:4,x:L2("Tapınağın mührünü aç","Open the temple seal")},{k:"boss",x:L2("Uyanan "+THEMES[r].name+" Muhafızı'nı yere ser","Defeat the awakened Guardian of "+THEMES[r].name)}];};f.c=o.c;f.c0=o.c0;return f;})(chainFor);
// daha az ama daha dolu görev: toplam ödül eski zincirle aynı kalır
stepReward=(function(o){return function(r,i){const w=o(r,i);if(r>=1&&r<RG.length){const k=CH_LEN[r]/RLEN;if(w.xp)w.xp=Math.round(w.xp*k*[1,1,1.4,1.5,1.5][r]);if(w.g)w.g=Math.round(w.g*k/10)*10;}return w;};})(stepReward);
// eski kayıtlar: ilerleme oranına göre yeni zincire taşınır
let RST={c:[0,0,0,0,0]};try{const s=JSON.parse(localStorage.getItem("arin_rst")||"null");if(s&&Array.isArray(s.c))RST=s;}catch(e){}
const saveRST=()=>{try{localStorage.setItem("arin_rst",JSON.stringify(RST));}catch(e){}};
try{if(!localStorage.getItem("arin_ch13")){for(let r=1;r<RG.length;r++){const i=CHN.i[r];if(PROG.guard[r]||PROG.open[r])CHN.i[r]=RLEN;else if(i>0){let n=Math.max(1,Math.min(RLEN-2,Math.floor(i/CH_LEN[r]*RLEN)));if(PROG.tab[r])n=Math.max(n,15);else n=Math.min(n,14);CHN.i[r]=n;chBase(r);}}saveChain();localStorage.setItem("arin_ch13","1");}}catch(e){}
for(let r=1;r<RG.length;r++)if(PROG.guard[r]||PROG.open[r])CHN.i[r]=RLEN;else if(CHN.i[r]>=RLEN)CHN.i[r]=RLEN-1;
const inR=r=>r>=1&&r<RG.length;
chProg=(function(o){return function(r){const s=chCur(r);if(inR(r)&&s&&K0.includes(s.k))return[Math.min(s.n||1,Math.floor(CHN.p[r])),s.n||1];return o(r);};})(chProg);
function doneR(r,v=1){CHN.p[r]+=v;saveChain();chTick();updQuestUI();}
function tpFillR(r){const s=chCur(r);if(!s||s.k!=="stat")return;const left=s.n-chProg(r)[0],need=tpNeed(left);if(TPC.n<need){const g=need-TPC.n;TPC.n=need;saveTP();updTP(true);addFloat(P.x,2.9,P.z,"+"+g+L2(" tablet parçası"," tablet fragments"),"#ffcf7a",true);}}
chTick=(function(o){return function(){const i0=CHN.i.slice(),q=o.apply(this,arguments);if(!MAP)return q;
 for(let r=1;r<RG.length;r++){if(CHN.i[r]>i0[r]){for(let i=i0[r];i<CHN.i[r]&&i<RLEN;i++){const s=chainFor(r)[i];if(s.tp){TPC.n+=s.tp;saveTP();updTP(true);addFloat(P.x,2.9,P.z,"+"+s.tp+L2(" tablet parçası"," tablet fragments"),"#ffcf7a",true);}if(s.k==="coll"||s.k==="enter"){RST.c[r]=0;saveRST();}}tpFillR(r);qPop();}}
 const r=CURR;if(inR(r)&&secNR(r)>SR[r]&&!CINE&&!(window.V12HOLD>performance.now())&&PL.dead<=0&&!window.__uip&&!invOpen&&!modalOpen)openSecR(r);return q;};})(chTick);
onKill=(function(o){return function(e){const r=e.r;if(inR(r)){const s=chCur(r);if(s&&s.k==="deep"&&e.s12===2&&!e.boss&&!e.tg)CHN.p[r]++;}o(e);if(e.tmp)e.respawn=1e9;};})(onKill);
// hedef ve yönlendirme
const campR=(r,f)=>{let b=null,d=1e9;for(const e of ENEMIES){if(e.r!==r||e.state==="dead"||e.boss||e.tg||!f(e))continue;let q=Math.hypot(e.x-P.x,e.z-P.z);if(secR(r,e.x,e.z)!==secR(r,P.x,P.z))q+=25;if(q<d){d=q;b=e;}}return b?{x:b.x,z:b.z}:null;};
chTarget=(function(o){return function(r){const s=chCur(r);if(!inR(r)||!s||!MAP||s.k==="enter")return o(r);let t=null;const G=RG[r];
 if(s.k==="type")t=campR(r,e=>e.t===s.t);else if(s.k==="elite")t=campR(r,e=>e.elite&&!e.big12);else if(s.k==="deep")t=campR(r,e=>e.s12===2);else if(s.k==="camp")t=campR(r,e=>!e.tmp);
 else if(s.k==="find"||s.k==="puz")t=ptR(r,s.at);else if(s.k==="coll"){let d=1e9;G.gw.forEach((g,i)=>{if(RST.c[r]&(1<<i))return;const q=Math.hypot(g[0]-P.x,g[1]-P.z);if(q<d){d=q;t={x:g[0],z:g[1]};}});}
 else if(s.k==="def"){const D=ptR(r,"def");t={x:D.x+0.5,z:D.z+2};}else if(s.k==="trez")return null;else t=o(r);
 if(!t||regionOf(P.x,P.z)!==r)return t;const a=secR(r,P.x,P.z),b=secR(r,t.x,t.z);if(a!==b){let bg=null,bd=1e9;
  const D=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z),op=G.G.filter(g=>g.s<SR[r]);for(const g of op){if((g.a===a&&g.b===b)||(g.a===b&&g.b===a)){const d=D(g,P)+D(g,t);if(d<bd){bd=d;bg=g;}}
   else if(g.a===a||g.b===a){const m=g.a===a?g.b:g.a;for(const h of op)if((h.a===m&&h.b===b)||(h.b===m&&h.a===b)){const d=D(g,P)+D(g,h)+D(h,t);if(d<bd){bd=d;bg=g;}}}}
  if(bg&&D(bg,P)>1.6)return{x:bg.x,z:bg.z};}return t;};})(chTarget);

// ---- bulmaca, savunma, hazine ----
const ORD=[null,[1,2,3,0],[3,0,2,1],[3,1,2,0],[3,2,0,1]],SOT=[null,[2,0,3,1],[1,3,0,2],[0,2,1,3],[3,1,0,2]],SEAL0=[null,[0,1,0,0],[1,0,0,1,0],[0,0,1,0,0],[1,0,1,1,0]];
const PZR=RG.map((G,r)=>r?{puz:{p:ptR(r,"puz"),r:2.9,n:4,on:[0,0,0,0],st:SOT[r],seq:[],ord:ORD[r],t:0,in:-1,clue:L2(QTX[r].cl[0],QTX[r].cl[1])},seal:{p:ptR(r,"seal"),r:2.5,n:SEAL0[r].length,on:SEAL0[r].slice(),t:0,in:-1,clue:L2("Her taş kendini ve iki komşusunu değiştirir. Hepsini birden yak.","Each stone flips itself and its two neighbors. Light them all at once.")}}:null);
const pPos=(q,i)=>{const a=-Math.PI/2+i/q.n*6.283+0.785;return[q.p.x+Math.cos(a)*q.r,q.p.z+Math.sin(a)*q.r];};
function sealSol(q){const n=q.n;let best=-1,bc=99;for(let m=1;m<1<<n;m++){const v=q.on.slice();let c=-1,k=0;for(let i=0;i<n;i++)if(m&(1<<i)){if(c<0)c=i;k++;for(const d of[0,1,n-1])v[(i+d)%n]^=1;}if(k<bc&&v.every(Boolean)){bc=k;best=c;}}return best;}
const pHint=(id,q,f)=>!f&&q.t<75?-1:id==="puz"?q.st.indexOf(q.ord[q.seq.length]):sealSol(q);
function pStep(r,id,q,i){vib(25);const[x,z]=pPos(q,i);
 if(id==="puz"){const v=q.st[i];if(q.on[i])return;if(q.ord[q.seq.length]===v){q.seq.push(v);q.on[i]=1;fxSparks(x,0.5,z,14,"90,240,220",3.5);}else{q.seq=[];q.on=[0,0,0,0];fxSparks(x,0.5,z,12,"255,90,60",3);banner(L2("Taşlar söndü","The stones went dark"),L2("Sıra yanlış, yazıyı bir daha oku","Wrong order, read the inscription again"));}}
 else{for(const d of[0,1,q.n-1])q.on[(i+d)%q.n]^=1;fxSparks(x,0.5,z,12,"90,240,220",3.5);}
 if(q.on.every(Boolean)){for(let k=0;k<q.n;k++){const c=pPos(q,k);FX.push({k:"pillar",x:c[0],y:0,z:c[1],t:0,life:1.1,r:0.6});}FX.push({k:"pillar",x:q.p.x,y:0,z:q.p.z,t:0,life:1.4,r:1.4});SHAKE=Math.max(SHAKE,0.3);q.won=true;setTimeout(()=>{const s=chCur(r);if(s&&s.k==="puz"&&s.at===id)doneR(r);},700);}}
const DFR={on:0,t:0,w:0};
function waveR(r,n){const D=ptR(r,"def");for(let k=0;k<n;k++)for(let t=0;t<40;t++){const a=Math.random()*6.283,d=6+Math.random()*2.5,x=D.x+0.5+Math.cos(a)*d,z=D.z+0.5+Math.sin(a)*d;if(!free(x,z)||secR(r,x,z)!==secR(r,D.x,D.z))continue;const e=mkR(r,RG[r].wave[k%3===2?1:0],0,x,z,{x:D.x,z:D.z+2,field:null,id:-1},false);e.hp=e.hpMax=Math.round(e.hpMax*0.75);e.tmp=true;e.state="chase";e.rise=0.5;ENEMIES.push(e);break;}}
let TZR=null,tzT=70;const avgG=r=>{const g=GOLD_MOB[Math.min(4,r)];return(g[0]+g[1])/2;};
function tickR(dt){const r=CURR;if(!MAP||!inR(r)){if(DFR.on){DFR.on=0;defStop(true);}TZR=null;return;}const G=RG[r],s=chCur(r);let h="";for(const g of G.G)if(g.k>0&&g.k<1)g.k=Math.min(1,g.k+dt/1.1);
 if(ENEMIES.some(e=>e.tmp&&e.state==="dead"&&e.dead>2.4))ENEMIES=ENEMIES.filter(e=>!(e.tmp&&e.state==="dead"&&e.dead>2.4));
 if(!s||PL.dead>0){if(DFR.on){DFR.on=0;defStop();}card("");}
 else{if(s.k!=="def"&&DFR.on){DFR.on=0;defStop(true);}
  if(s.k==="stat"&&TPC.n<tpNeed(1))tpFillR(r);
  if(s.k==="find"){const q=ptR(r,s.at);if(Math.hypot(P.x-q.x,P.z-q.z)<4.3)doneR(r);}
  else if(s.k==="coll")G.gw.forEach((g,i)=>{if(RST.c[r]&(1<<i)||Math.hypot(P.x-g[0],P.z-g[1])>1.15)return;RST.c[r]|=1<<i;saveRST();fxSparks(g[0],0.5,g[1],14,"255,205,70",4);vib(25);addFloat(g[0],1.4,g[1],L2(QTX[r].it[0],QTX[r].it[1]),"#ffe08a",false);doneR(r);});
  else if(s.k==="puz"){const q=PZR[r][s.at],d=Math.hypot(P.x-q.p.x,P.z-q.p.z);if(d<6.5&&!q.won){q.t+=dt;h=`<b>${L2("Taştaki yazı","The inscription")}</b><span>${q.clue}</span>${q.t>=75?`<em>${L2("İpucu: parlayan taşa bas","Hint: step on the glowing stone")}</em>`:""}`;let at=-1;for(let i=0;i<q.n;i++){const[x,z]=pPos(q,i);if(Math.hypot(P.x-x,P.z-z)<0.75)at=i;}if(at>=0&&at!==q.in)pStep(r,s.at,q,at);q.in=at;}}
  else if(s.k==="def"){const D=ptR(r,"def"),T=DEFN[r],d=Math.hypot(P.x-D.x-0.5,P.z-D.z-0.5);if(!DFR.on){if(d<5&&HASW()){DFR.on=1;DFR.t=0;DFR.w=0;CHN.p[r]=0;banner(L2("Kutsal ateşi savun!","Defend the sacred flame!"),L2(QTX[r].dw[0],QTX[r].dw[1]));}}
   else{if(d<9)DFR.t+=dt;DFR.w-=dt;if(DFR.w<=0&&DFR.t<T-4){DFR.w=8;waveR(r,3);}for(const e of ENEMIES)if(e.tmp&&(e.state==="return"||e.state==="idle"))e.state="chase";CHN.p[r]=Math.min(T-0.1,DFR.t);
    h=`<b>${L2("Kutsal ateşi savun","Defend the sacred flame")} · ${Math.max(0,Math.ceil(T-DFR.t))}</b><span>${d<9?L2("Ateşten uzaklaşma","Stay close to the fire"):L2("Ateşe dön! Süre durdu","Return to the fire! The timer has stopped")}</span>`;if(DFR.t>=T){DFR.on=0;defStop(true);CHN.p[r]=T;doneR(r,0);}}}
  else if(s.k==="trez"){const T=ptR(r,"trez"),d=Math.hypot(P.x-T.x,P.z-T.z),w=d<6?0:d<14?1:d<24?2:3;h=`<b>${[L2("Çok sıcak!","Burning hot!"),L2("Sıcak","Hot"),L2("Ilık","Warm"),L2("Soğuk","Cold")][w]}</b><span>${L2("Sandığa yaklaştıkça ısınırsın","You get warmer as you near the chest")}</span>`;
   if(d<1.5){const g=Math.round(avgG(r)*40/100)*100;GOLD.g+=g;saveGold();updGold(true);KEYS.k+=2+(r>2?1:0);try{localStorage.setItem("arin_keys",JSON.stringify(KEYS));}catch(e){}chFX(T);banner(L2("Gizli sandık bulundu!","Hidden chest found!"),"+"+fmtN(g)+L2(" altın · +"+(2+(r>2?1:0))+" anahtar"," gold · +"+(2+(r>2?1:0))+" keys"));doneR(r);}}
  card(h);}
 if(TZR&&TZR.r!==r)TZR=null;
 if(!TZR){tzT-=dt;if(tzT<=0&&HASW()){for(let k=0;k<60;k++){const x=G.ox+4+Math.random()*(N-8),z=G.oz+4+Math.random()*(N-8),sc=secR(r,x,z),d=Math.hypot(x-P.x,z-P.z);if(sc>=SR[r]||d<10||d>26||!wkR(r,x,z,sc))continue;TZR={x,z,s:sc,r};banner(L2("Yakınlarda bir hazine belirdi","A treasure appeared nearby"),L2("Mini haritadaki parlak noktayı izle","Follow the bright dot on the minimap"));break;}tzT=20;}}
 else if(Math.hypot(P.x-TZR.x,P.z-TZR.z)<1.3){const g=Math.round(avgG(r)*[9,14,20][TZR.s]/10)*10;GOLD.g+=g;saveGold();updGold(true);chFX(TZR);addFloat(TZR.x,1.8,TZR.z,"+"+fmtN(g)+L2(" altın"," gold"),"#ffd35a",true);TZR=null;tzT=150;}}
progTick=(function(o){return function(dt){o(dt);if(!CINE)tickR(dt);else if(CINE.r&&CINE.t>0.9)for(const g of RG[CINE.r].G)if(g.k>0&&g.k<1)g.k=Math.min(1,g.k+dt/1.1);};})(progTick);
// toplanan eşyalar
const IT12=[null,part(mb=>{mb.smooth=true;const c=hex("#a8672f");mb.sph(0,0.24,0,0.24,0.26,0.18,c,8,12);mb.cyl(0,0.44,0,0.08,0.06,0.16,8,mulc(c,0.8));mb.smooth=false;mb.cyl(0,0.58,0,0.07,0.07,0.05,8,hex("#e8d6a0"));},false),
 part(mb=>{B12.sack(mb,{x:-0.15,z:-0.15});},false),
 part(mb=>{const g=hex("#4fae4a");for(let k=0;k<9;k++){const a=k/9*6.283,l=0.24;mb.triN([-Math.sin(a)*0.06,0,Math.cos(a)*0.06],[Math.sin(a)*0.06,0,-Math.cos(a)*0.06],[Math.cos(a)*l,0.42+(k%3)*0.08,Math.sin(a)*l],[0,1,0],[0,1,0],[0,1,0],mulc(g,0.85+(k%3)*0.15),0);}mb.sph(0,0.5,0,0.08,0.08,0.08,hex("#ff6fb0"),5,8,0.4);mb.sph(0.16,0.42,0.06,0.06,0.06,0.06,hex("#ffd35a"),5,8,0.4);mb.sph(-0.14,0.4,-0.06,0.06,0.06,0.06,hex("#ff6fb0"),5,8,0.4);},false),
 part(mb=>{const c=hex("#8d98a8");for(const[x,y,z]of[[-0.16,0,0],[0.16,0,0.02],[0,0.15,0.01]])mb.bbox(x-0.15,y,z-0.22,x+0.15,y+0.14,z+0.22,0.04,mulc(c,1.3),c,mulc(c,0.8));},false)];
gateParts=(function(o){return function(){const p=o(),r=CURR;if(!MAP)return p;const tt=performance.now()/1000,W1=[1,1,1];
 for(let q=1;q<RG.length;q++){const G=RG[q];if(Math.abs(cam.x-G.ox-N/2)>N/2+25||Math.abs(cam.z-G.oz-N/2)>N/2+25)continue;for(const g of G.G){const op=g.s<SR[q];if(op&&!(g.k>0&&g.k<1))continue;if(Math.hypot(g.x-cam.x,g.z-cam.z)>24)continue;const y=op?-1.3*g.k*g.k:0;for(let z=g.t[1];z<=g.t[3];z++)for(let x=g.t[0];x<=g.t[2];x++)p.push([RUB12,M4.chain(M4.T(x+0.5+(op?Math.sin(tt*60+x)*0.04:0),y,z+0.5),M4.Ry((x*7+z*3)%6),M4.S(1.15,1.5,1.15)),G.rub]);}}
 if(!inR(r))return p;const G=RG[r],s=chCur(r);
 if(s){if(s.k==="coll")G.gw.forEach((g,i)=>{if(RST.c[r]&(1<<i)||Math.hypot(g[0]-cam.x,g[1]-cam.z)>22)return;p.push([IT12[r],M4.chain(M4.T(g[0],0.06+Math.abs(Math.sin(tt*2.4+i))*0.14,g[1]),M4.Ry(tt*0.7+i),M4.S(1.35,1.35,1.35)),[1.15,1.1,1.05]]);});
  if(s.k==="trez"){const T=ptR(r,"trez");if(Math.hypot(P.x-T.x,P.z-T.z)<14)p.push([CHM,M4.chain(M4.T(T.x,0,T.z),M4.Ry(0.4),M4.S(1.3,1.3,1.3)),W1]);}}
 for(const id of["puz","seal"]){const q=PZR[r][id],st=id==="puz"?1:2;if(st>=SR[r]||Math.hypot(q.p.x-cam.x,q.p.z-cam.z)>20)continue;const act=s&&s.k==="puz"&&s.at===id,fin=!act&&CHN.i[r]>(id==="puz"?7:16),hi=act?pHint(id,q):-1;
  for(let i=0;i<q.n;i++){const[x,z]=pPos(q,i),on=fin||q.on[i]&&(act||q.won),u=0.5+0.5*Math.sin(tt*6);p.push([on?PEL12:PED12,M4.T(x,0,z),i===hi?[1.3+u*0.7,1.2+u*0.5,0.7]:W1]);}}
 if(TZR)p.push([CHM,M4.chain(M4.T(TZR.x,0,TZR.z),M4.Ry(Math.sin(tt)*0.3),M4.S(1.1,1.1,1.1)),[1.2,1.15,1]]);return p;};})(gateParts);
drawGates=(function(o){return function(){o();const r=CURR;if(!inR(r)||SR[r]<2)return;const q=PZR[r].puz;if(Math.hypot(q.p.x-cam.x,q.p.z-cam.z)<16)for(let i=0;i<4;i++){const[x,z]=pPos(q,i),[s,ppm]=ppmAt(x,0.26,z);if(s[2]>0)glyph12(s[0],s[1],ppm*0.3,q.st[i],q.on[i]||CHN.i[r]>7);}};})(drawGates);
drawOverlay=(function(o){return function(){o();if(!TZR||mapOpen||!MM.R||invOpen)return;const sc=MM.R/17;let dx=(TZR.x-P.x)*sc,dz=(TZR.z-P.z)*sc;const l=Math.hypot(dx,dz),m=MM.R-5;if(l>m){dx*=m/l;dz*=m/l;}const p=1+0.25*Math.sin(performance.now()/200);oc.fillStyle="#ffe14a";oc.strokeStyle="#5a1a0c";oc.lineWidth=1.5;oc.beginPath();oc.arc(MM.cx+dx,MM.cy+dz,4.2*p,0,7);oc.fill();oc.stroke();};})(drawOverlay);
updQuestUI();
