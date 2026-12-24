#!/usr/bin/env python3
"""index.html'den deneme.html üretir: ayrı kayıt alanı (canlı oyunu etkilemez) + dev/v11_*.js yamaları."""
import json, os, re, glob, sys
LIVE = len(sys.argv) > 1 and sys.argv[1] == 'live'
TEST_ONLY = {'v11_z_harita.js', 'v11_z_hediye.js', 'v12_z_deneme.js', 'v12_zzz_perfhud.js', 'v12_zzz_acik.js'}

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(ROOT, 'dev', 'base.html'), encoding='utf-8').read()

# 1) kayıtlar "dnm_" önekiyle ayrı tutulur; ilk açılışta gerçek kayıt bir kez kopyalanır
ls = r'''<script>window.__LS=(function(){var P="dnm_";try{if(!localStorage.getItem(P+"_init")){var ks=[];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf(P)!==0)ks.push(k);}
for(var j=0;j<ks.length;j++)localStorage.setItem(P+ks[j],localStorage.getItem(ks[j]));localStorage.setItem(P+"_init","1");}}catch(e){}
return{getItem:function(k){return localStorage.getItem(P+k);},setItem:function(k,v){localStorage.setItem(P+k,v);},removeItem:function(k){localStorage.removeItem(P+k);}};})();</script>'''
out = src.replace('localStorage.getItem', '__LS.getItem').replace('localStorage.setItem', '__LS.setItem')
# S silahları: isim değişebilir, model anahtarı S'yi tanır
out = out.replace('const weapName=(t=EQ)=>', 'let weapName=(t=EQ)=>')
assert out.count('"w/"+EQ+WEAP.tier')==2
out = out.replace('"w/"+EQ+WEAP.tier', '(WEAP&&WEAP.__s?"w/s_"+EQ:"w/"+EQ+WEAP.tier)')
# silah seviye sınırı 300
out = out.replace('const WMAX=150;', 'const WMAX=300;').replace('" / 150"', '" / 300"').replace('/150 · ', '/300 · ').replace('"/ 150"','"/ 300"')
# Uruşa çöl zemini: Blender'da pişirilen doku (tex/urusa_zemin.jpg) bölge 1'in kum rengini değiştirir
def rep1(a, b):
    global out
    assert out.count(a) == 1, a
    out = out.replace(a, b)
# harita ölçüsü: yeni 66, eski 54 (arin_oldmap=1)
rep1('const N=54,GRID=3,WS=N*GRID,PASSW=3;', 'let N=54;const GRID=3,PASSW=3;let WS=N*GRID;')
rep1('const VS=`attribute vec3 aP;attribute vec3 aN;attribute vec4 aC;', 'const CELLN=(()=>{try{return __LS.getItem("arin_oldmap")==="1"?54:66;}catch(e){return 66;}})();\nconst VS=`attribute vec3 aP;attribute vec3 aN;attribute vec4 aC;')
rep1('uniform sampler2D uCov;', 'uniform sampler2D uCov;uniform sampler2D uUR;uniform float uURon;uniform sampler2D uBG;uniform float uBGon;')
rep1(' float pm=smoothstep(0.42,0.62,gd.r+(n3-0.5)*0.16);',
     ' if(rg<0.5&&uURon>0.5){vec2 tu=clamp(uv/54.0,0.0,1.0);c=texture2D(uUR,tu).rgb*0.92;PCc=c*1.12+vec3(0.02,0.015,0.0);}'
     ' else if(rg<4.5&&uBGon>0.5){float ix=rg-1.0;vec2 lc=clamp((uv-floor(uv/54.0)*54.0)/54.0,0.004,0.996);vec2 tu=(vec2(mod(ix,2.0),floor(ix/2.0))+lc)*0.5;'
     ' float mul=(rg>1.5&&rg<2.5)||rg>3.5?0.84:0.93;c=texture2D(uBG,tu).rgb*mul;PCc=(rg>2.5&&rg<3.5)?PCc*0.85:mix(PCc,c*1.1,0.5)*0.9;}\n float pm=smoothstep(0.42,0.62,gd.r+(n3-0.5)*0.16);')
rep1('"uRimD","uRimC"]);', '"uRimD","uRimC","uUR","uURon","uBG","uBGon"]);')
rep1('const DEPTH=program(DVS,DFS,["uLVP","uM"]);',
     'const DEPTH=program(DVS,DFS,["uLVP","uM"]);const ZT={};function zLoad(k,src){const t=gl.createTexture();ZT[k]={t,on:0};const im=new Image();im.onload=()=>{gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);ZT[k].on=1;};im.src=src;}zLoad("ur","tex/urusa_zemin.jpg");zLoad("bg","tex/bolgeler_zemin.jpg");')
rep1('gl.uniform1i(u.uCov,3);gl.activeTexture(gl.TEXTURE0);',
     'gl.uniform1i(u.uCov,3);gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,ZT.ur.t);gl.uniform1i(u.uUR,4);gl.uniform1f(u.uURon,ZT.ur.on);gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,ZT.bg.t);gl.uniform1i(u.uBG,5);gl.uniform1f(u.uBGon,ZT.bg.on);gl.activeTexture(gl.TEXTURE0);')
# Seçkin/muhafız halkası: kameraya çok yakın ya da ekran dışındayken dev çizilip ekranı krem sise boğuyordu
rep1('const R=ppm*(e.boss?0.67*e.sc:e.tg?0.6*e.sc:0.75);if(!Number.isFinite(R)||R<=0)continue;',
     'const R=ppm*(e.boss?0.67*e.sc:e.tg?0.6*e.sc:0.75);if(!Number.isFinite(R)||R<=0||R>Math.min(W,H)*0.35||s[0]<-R||s[0]>W+R||s[1]<-R||s[1]>H+R)continue;')
# ===== v12: Uruşa bölümleri, yeni görevler =====
# kamptaki son yaratık ölmeden de herkes kendi 10 sn'siyle doğar; "yuva dağıt" görevi kamptan 5 yaratık sayar
rep1('&&e.camp&&e.camp.id>=0&&!e.boss&&!e.tg&&!campGo(e)){e.respawn=0.3;continue;}', '&&false){continue;}')
rep1('ENEMIES.every(q=>q.camp!==e.camp||q===e||q.state==="dead"))CHN.p[r]++;}', 'campHit(e))CHN.p[r]++;}')
rep1('function campGo(e){', 'function campHit(e){const c=e.camp;c.kc=(c.kc||0)+1;if(c.kc>=5){c.kc=0;return true;}return false;}\nfunction campGo(e){')
# sayfa açılırken eski zincire göre görev tabanını sıfırlayan satır: yeni zincirlerde ilerlemeyi siliyordu
rep1('for(let r=0;r<ACTIVE_REGIONS;r++)if(CHN.b[r]===0&&chCur(r)&&(chCur(r).k==="wup"||chCur(r).k==="stat"))chBase(r);', '')
# yaratık üstü: "Sv 12 · altın" tek satırda; "Seçkin" yazısı yok
rep1('if(near)drawGoldTag(s[0],s[1]-10,goldEst(e));', 'if(near)drawMobTag(s[0],s[1]-10,e);')
i0 = out.index('  if(e.elite){const h=toScreen([e.x,ETYPE[e.t].hpY*e.sc+0.25,e.z]);'); i1 = out.index('}}}', i0)
out = out[:i0] + '}}' + out[i1+3:]
# silah yükseltme görevleri yerine yetenek görevleri
rep1('const CYC=["kill","elite","camp","type","wup","kill","stat","elite","type","camp","kill","wup"];', 'const CYC=["kill","elite","camp","type","stat","kill","stat","elite","type","camp","kill","stat"];')
# arenada küçük harita çizilmez
rep1('document.body.classList.contains("uopen")||PL.dead>0||!mmCanvas;', 'document.body.classList.contains("uopen")||PL.dead>0||!mmCanvas||(YZG&&window.ARN&&window.ARN.on);')
# hasar yazıları: yeni görünümde kendi çizimi
rep1('f.sd=Math.random()<0.5?-1:1;}if(f.num){', 'f.sd=Math.random()<0.5?-1:1;}if(window.YFLT&&window.YFLT(f))continue;if(f.num){')
# kapalı bölümlerin sisi (zemin dokusunun alfa kanalı) ve zemin süsleri
rep1(',smoothstep(0.32,0.5,bw)*0.5);a=cov*', ',smoothstep(0.32,0.5,bw)*0.5);vec2 pw=p+(vec2(noise(p*0.55+tt*0.06),noise(p*0.55+17.3-tt*0.05))-0.5)*3.0;float sec=smoothstep(0.2,0.8,1.0-texture2D(uGD,pw/uMS).a);cov=max(cov,sec*1.9);fc=mix(fc,vec3(1.1,1.02,0.89)*(0.82+0.36*nA),sec);a=cov*')
rep1('.filter(c=>c.out);', '.filter(c=>c.out||(window.SECFOGS&&c.regs.some(q=>SECFOGS[q])));')
rep1(' // clouds over undiscovered regions', ' if(window.V12DECO)V12DECO(mb,x0c,z0c);\n  // clouds over undiscovered regions')
# yaratık ölümü: gövde gürültü desenine göre eriyip dağılır (yalnız ölen yaratık için ayrı gölgelendirici)
rep1('PWD=prog(WDVS,DFS,["aP"],["uLVP","uM"]);}catch(e){ok=false;console.warn("skin shaders",e);}',
     'PWD=prog(WDVS,DFS,["aP"],["uLVP","uM"]);}catch(e){ok=false;console.warn("skin shaders",e);}\n let PX=null;if(ok)try{PX=prog(SVS,SFS.replace("void main(){","uniform vec4 uDis;uniform vec3 uDc;void main(){vec3 q=vW*uDis.z;float dn=0.5+0.5*sin(q.x*7.0+sin(q.y*9.0))*sin(q.y*8.0+sin(q.z*7.0))*sin(q.z*8.0+sin(q.x*9.0));float dd=dn*0.75+clamp((vW.y-uDis.y)*0.5*uDis.z,0.0,1.0)*0.25-uDis.x*1.05;if(dd<0.0)discard;").replace("gl_FragColor=vec4(c,uA);","c=mix(c,c*vec3(0.22,0.18,0.3),uDis.w);c+=uDc*smoothstep(0.16,0.0,dd)*1.7*min(1.0,uDis.x*6.0);gl_FragColor=vec4(c,uA);"),["aP","aN","aU","aJ","aW"],LIT.concat(["uB","uDis","uDc"]));}catch(e){PX=null;console.warn("dissolve",e);}')
rep1('gl.useProgram(PS.p);setLit(PS,shOn);enable(5);\n  for(const q of QUEUE){', 'gl.useProgram(PS.p);setLit(PS,shOn);enable(5);let dq=null;\n  for(const q of QUEUE){if(PX&&q.I.dis>0){(dq=dq||[]).push(q);continue;}')
rep1('bindAttrs(pr,true,false);drawPrim(pr);}}\n  if(WQ.length){gl.useProgram(PW.p);', 'bindAttrs(pr,true,false);drawPrim(pr);}}\n  if(dq){gl.useProgram(PX.p);setLit(PX,shOn);for(const q of dq){if(q.I.dis>=1)continue;gl.uniform4fv(PX.u.uB,q.I.B);gl.uniformMatrix4fv(PX.u.uM,false,q.M);gl.uniform3fv(PX.u.uTint,q.tint||[1,1,1]);gl.uniform1f(PX.u.uA,1);gl.uniform4f(PX.u.uDis,q.I.dis,q.I.dy||0,q.I.ds||1,q.I.dk||0);gl.uniform3fv(PX.u.uDc,q.I.dc||[0.6,0.4,1]);for(const pr of q.I.m.prims){if(!pr.skinned)continue;gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,pr.tex||white());bindAttrs(pr,true,false);drawPrim(pr);}}}\n  if(WQ.length){gl.useProgram(PW.p);')
rep1('enable(3);\n  for(const q of QUEUE){gl.uniform4fv(PD.u.uB', 'enable(3);\n  for(const q of QUEUE){if(q.I.dis>0.55)continue;gl.uniform4fv(PD.u.uB')
# koruyucu ve tablet bekçisi: vuracağı yer önceden işaretlenir, oyuncu kaçabilir (BOSSA: v12_x_zolum.js)
rep1('else if(e.state==="attack"){e.tYaw=Math.atan2(P.x-e.x,P.z-e.z);', 'else if(e.state==="attack"){e.tYaw=e.atk>0&&e.aim?Math.atan2(e.aim.x-e.x,e.aim.z-e.z):Math.atan2(P.x-e.x,P.z-e.z);')
rep1('else if(e.cd<=0){e.atk=0.0001;e.hitDone=false;}', 'else if(e.cd<=0){e.atk=0.0001;e.hitDone=false;if((e.boss||e.tg)&&window.BOSSA)BOSSA(e);}')
rep1('if(e.atk>0){e.atk+=dt/0.85;', 'if(e.atk>0){e.atk+=dt/(e.aw||0.85);')
rep1('if(Math.hypot(P.x-e.x,P.z-e.z)<T.range+0.55)damagePlayer(Math.round(e.dmg*(0.85', 'if(e.aim?Math.hypot(P.x-e.aim.x,P.z-e.aim.z)<e.aim.r:Math.hypot(P.x-e.x,P.z-e.z)<T.range+0.55)damagePlayer(Math.round(e.dmg*(e.aim?e.aim.k:1)*(0.85')
# ===== hareketler (dev/v12_x_hareket.js) =====
# model hazırsa eski kutu karakter hesaplanmaz (kılıçta hata veriyor, boşuna işlemci yiyordu)
assert out.count('let chars=characterParts();') == 2
out = out.replace('let chars=characterParts();', 'let chars=SK.want("arin")?[]:characterParts();')
# koşarken vuruş: bacaklar koşu klibinden, gövde vuruş klibinden; gövde hedefe döner
rep1('  if(inst.rest)for(const i of inst.rest){const n=m.nodes[i];T[i]=n.t.slice();', '  if(inst.layer)inst.layer(m,T,R,S,sampleInto,qn);\n  if(inst.rest)for(const i of inst.rest){const n=m.nodes[i];T[i]=n.t.slice();')
rep1('  if(inst.post)inst.post(G,m);', '  if(inst.pre)inst.pre(G,m);if(inst.post)inst.post(G,m);')
# iki vuruş arasında kısa bekleme: kol bir an taşıma duruşuna dönüp titremesin; geçişler yumuşasın
rep1('SK.play(I,an,{loop:false,restart:true,fade:0.07});', 'SK.play(I,an,{loop:false,restart:true,fade:0.13});')
rep1(' else{I.la=0;const inHit=I.cur&&I.cur.name==="hit"&&I.cur.t<I.cur.dur*0.8;', ' else if(P.hold>0&&!P.moving){}\n else{I.la=0;const inHit=I.cur&&I.cur.name==="hit"&&I.cur.t<I.cur.dur*0.8;')
rep1('M3.carry+=((P.atk>0||PL.dead>0', 'M3.carry+=((P.atk>0||P.hold>0||PL.dead>0')
rep1('((P.atk<=0&&PL.dead<=0&&EQ!=="dagger"?1:0)', '((P.atk<=0&&!(P.hold>0)&&PL.dead<=0&&EQ!=="dagger"?1:0)')
rep1('"c_dag2"]},spd:1.8,', '"c_dag2"]},spd:1.6,')
# vurulan yaratık bembeyaz olmasın
rep1('SK.submit(e._sk,M,e.flash>0?[2.4,2.4,2.4]:null);', 'SK.submit(e._sk,M,e.flash>0?[1.55,1.42,1.3]:null);')
# hasar yazıları küçük
rep1('${Math.round((f.big?26:18)*sc)}px', '${Math.round((f.big?21:f.num?14:17)*sc)}px')
rep1('oc.lineWidth=f.big?5:4;', 'oc.lineWidth=f.big?4:3;')
# ===== joystick ve yürüme (dev/v12_x_hareket.js: yuru, joyPt) =====
i0 = out.index(' const mag=Math.min(1,Math.hypot(ix,iy));const target=mag*SPEED*ST_ms();'); i1 = out.index(' cam.x+=(P.x-cam.x)*Math.min(1,dt*13);cam.z+=(P.z-cam.z)*Math.min(1,dt*13);', i0)
out = out[:i0] + ' const rdt=HITSTOP>0?Math.max(dt,dtLast||dt):dt;yuru(ix,iy,rdt);\n' + out[i1:]
rep1(' cam.x+=(P.x-cam.x)*Math.min(1,dt*13);cam.z+=(P.z-cam.z)*Math.min(1,dt*13);', ' cam.x+=(P.x-cam.x)*(1-Math.exp(-rdt*13));cam.z+=(P.z-cam.z)*(1-Math.exp(-rdt*13));')
rep1('if(joy.on||busy)return;if(e.clientY<', 'if((joy.on&&!(e.isPrimary&&e.pointerId!==joy.id))||busy)return;if(e.clientY<')
i0 = out.index('const R=joyR();let dx=e.clientX-joy.ox,dy=e.clientY-joy.oy;'); i1 = out.index('e.preventDefault();});', i0)
out = out[:i0] + 'joyPt(e.clientX,e.clientY);' + out[i1:]
rep1('ov.addEventListener("pointercancel",endJ);', 'ov.addEventListener("pointercancel",endJ);ov.addEventListener("lostpointercapture",endJ);addEventListener("blur",()=>{if(joy.on)endJ({pointerId:joy.id});});')
# envanterde gerçek hız; ekstra silah yuvaları kalktı
out = out.replace('SPEED.toFixed(1)', '(SPEED*ST_ms()).toFixed(1)')
# zırh: can barı uzun miğferlerin üstünde, envanter kamerası miğferi kesmez
rep1('toScreen([P.x,1.85,P.z]);hpEl', 'toScreen([P.x,ZEQ.h>=0?2.4:2.16,P.z]);hpEl')
rep1('d=4.4,tg=[P.x,gy+0.64,P.z],ey=[P.x+Math.sin(a)*d,gy+1.3,', 'zh=ZEQ.h>=0,d=zh?5.0:4.4,tg=[P.x,gy+(zh?0.8:0.64),P.z],ey=[P.x+Math.sin(a)*d,gy+(zh?1.45:1.3),')
# yaratıkların hafif kopyaları (30 bin yerine 7 bin üçgen): models/l/
rep1('fetch(BASE+name+".glb"+(', 'fetch(BASE+(LITE.has(name)||name.indexOf("n/")===0||name.indexOf("p/")===0?"m/"+name.split("/").pop():name==="arin"?"z/arin":name)+".glb"+(')
# "seçkin" kelimesi oyuncuya gösterilmez (metinler ve İngilizce sözlük birlikte değişir)
for a, b in [('seçkin savaşçısını yen','iri yarı yaratığını yen'),('seçkin bekçiyi devir','iri yarı yaratığı devir'),('seçkin bekçi daha devir','iri yarı yaratık daha devir'),
             ('seçkin düşman yen','iri yarı yaratık yen'),('Seçkin düşmanlardan','İri yarı yaratıklardan'),('seçkin düşmanlardan','iri yarı yaratıklardan'),
             ('an elite keeper','a hulking creature'),("the region's elite warriors","the region's hulking creatures"),('another elite keeper','another hulking creature'),
             ('elite warriors of the region','hulking creatures of the region'),('more elite keepers','more hulking creatures'),('elite keepers','hulking creatures'),('elite enemies','hulking creatures'),('seçkin yaratı','iri yarı yaratı')]:
    out = out.replace(a, b)
# ===== yeni menüler (dev/v12_yz4_menu.js, v12_yz5_tema.js) =====
# kahraman ekranı: arkada gece tapınağı, kahraman ekranın üst bölümünün ortasında durur
rep1('gl.viewport(vx,vy,vw,vh);gl.clearColor(0.075,0.05,0.032,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);\n CUR=MAIN;gl.useProgram(MAIN.p);const u=MAIN.u,bg=[0.075,0.05,0.032];',
     'gl.viewport(vx,vy,vw,vh);gl.clear(gl.DEPTH_BUFFER_BIT);\n CUR=MAIN;gl.useProgram(MAIN.p);const u=MAIN.u,bg=[0.26,0.17,0.36];')
rep1('gl.clearColor(0.06,0.04,0.025,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);', 'gl.clearColor(0.085,0.055,0.12,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);if(window.HBG)HBG();')
# yay: ok ayrı model, S yayı düz (dev/yay_ayir.py); sağ el oku tutar
rep1('name==="arin"?"z/arin":name)', 'name==="arin"?"z/arin":name.indexOf("w/bow")===0||name==="w/s_bow"?"z/"+name.slice(2):name)')
rep1('m3FistSetup(I,EQ==="dagger"?', 'm3FistSetup(I,EQ==="dagger"||EQ==="bow"||(invOpen&&CARRY.sh[EQ+"2"])?')
rep1('const c2=EQ==="dagger"?((sh&&CARRY.sh.dagger2)||CARRY.dagger2):null;', 'const c2=EQ==="dagger"?((sh&&CARRY.sh.dagger2)||CARRY.dagger2):sh?CARRY.sh[EQ+"2"]||null:null;')
rep1('const gx=cfg.gxT?cfg.gxT[WEAP.tier]||0:0;', 'const gx=cfg.gxT?(wv&&wv[3]!==undefined?wv[3]:WEAP.__s?-0.04:cfg.gxT[WEAP.tier]||0):0,gy=wv&&wv[4]!==undefined?wv[4]:cfg.gy;')
rep1('d=zh?5.0:4.4,tg=[P.x,gy+(zh?0.8:0.64),P.z],ey=[P.x+Math.sin(a)*d,gy+(zh?1.45:1.3),', 'd=zh?6.4:6,tg=[P.x,gy+(zh?0.95:0.86),P.z],ey=[P.x+Math.sin(a)*d,gy+(zh?1.6:1.5),')
rep1('if(UIP.k==="gor")PAN.gor.querySelector(".bd").innerHTML=questHTML();', 'if(UIP.k==="gor"&&typeof questTick==="function")questTick();')
# envanterde silahlar elde dev gibi durmasın: boy ve kalınlık ayrı küçülür, yüzü oyuncuya döner (WINV: v12_yz4_menu.js); oyun içi boy aynı
rep1('const s=cfg.s,sg=cfg.side==="Right"?-1:1,', 'const wv=invOpen&&window.WINV?WINV(EQ,WEAP):null;if(wv&&wv[2]){const ra=wv[2]*(cfg.side==="Right"||EQ==="bow"?1:-1),c=Math.cos(ra),q=Math.sin(ra),A=X;X=X.map((v,i)=>v*c+Z[i]*q);Z=Z.map((v,i)=>v*c-A[i]*q);}const s=cfg.s*(wv?wv[0]:1),sw=cfg.s*(wv?wv[1]:1),sg=cfg.side==="Right"?-1:1,')
# hafif kopyalar (models/m): yaratıklar ~3 bin, muhafızlar ~8 bin üçgen, yalnız renk dokusu
rep1('const BASE="models/";', 'const BASE="models/",LITE=new Set(["clay","salt","guard","urusa","karakum","tuz","sazlik","hayasa"]);')
rep1('return[X[0]*s,X[1]*s,X[2]*s,0,Y[0]*s,Y[1]*s,Y[2]*s,0,Z[0]*s,Z[1]*s,Z[2]*s,0,gc[0]-(Y[0]*cfg.gy+X[0]*gx)*s,gc[1]-(Y[1]*cfg.gy+X[1]*gx)*s,gc[2]-(Y[2]*cfg.gy+X[2]*gx)*s,1];',
     'return[X[0]*sw,X[1]*sw,X[2]*sw,0,Y[0]*s,Y[1]*s,Y[2]*s,0,Z[0]*sw,Z[1]*sw,Z[2]*sw,0,gc[0]-Y[0]*gy*s-X[0]*gx*sw,gc[1]-Y[1]*gy*s-X[1]*gx*sw,gc[2]-Y[2]*gy*s-X[2]*gx*sw,1];')
# haritalar: mor sis, altın çerçeve
assert out.count('rgba(205,208,214,${0.93*cv})') == 2
out = out.replace('rgba(205,208,214,${0.93*cv})', 'rgba(52,35,72,${0.95*cv})').replace('rgba(90,92,100,${0.9*cv})', 'rgba(214,194,236,${0.75*cv})')
rep1('oc.fillStyle="rgba(8,6,4,.78)";oc.fillRect(0,0,W,H);', 'oc.fillStyle="rgba(24,14,36,.93)";oc.fillRect(0,0,W,H);')
rep1('oc.lineWidth=2;oc.strokeStyle="rgba(255,255,255,.7)";oc.strokeRect(x0,y0,S,S);', 'oc.lineWidth=4;oc.strokeStyle="#e5b843";oc.beginPath();oc.roundRect?oc.roundRect(x0,y0,S,S,14):oc.rect(x0,y0,S,S);oc.stroke();')
rep1('oc.fillStyle="#fff";oc.font="800 18px system-ui";oc.textAlign="center";oc.textBaseline="bottom";oc.fillText(__T("Dünya Haritası")', 'oc.fillStyle="#ffe9b8";oc.font="900 23px Cinzel,Georgia,serif";oc.textAlign="center";oc.textBaseline="bottom";oc.fillText(__T("Dünya Haritası")')
rep1('oc.fillStyle="#2a1208";oc.fill();oc.clip();', 'oc.fillStyle="#24163a";oc.fill();oc.clip();')
rep1('oc.lineWidth=6;oc.strokeStyle="#5a1a0c";oc.beginPath();oc.arc(cx,cy,R+2,0,7);', 'oc.lineWidth=6;oc.strokeStyle="#2c1a42";oc.beginPath();oc.arc(cx,cy,R+2,0,7);')
rep1('oc.fillStyle="#7a2112";oc.strokeStyle="#f2c14e";oc.lineWidth=2;', 'oc.fillStyle="#432a5c";oc.strokeStyle="#e5b843";oc.lineWidth=2;')
for a, b in [('oc.strokeStyle="#5a1a0c"', 'oc.strokeStyle="#2c1a42"'), ('oc.strokeStyle="#3a0e06"', 'oc.strokeStyle="#22123a"'), ('stroke="#3a0e06"', 'stroke="#22123a"')]:
    out = out.replace(a, b)
# ===== menüler açıkken oyun sürer, durum etkileri (v12_yz7_durum.js, v12_yz9_canli.js) =====
rep1('if(!chestOpen&&!invOpen&&!modalOpen&&!window.__uip){try{update(dt*gs);}', 'if(!gPause()){try{update(dt*gs);}')
rep1('if(!window.__uip){try{render(t);}', 'if(!gPause()||invOpen){try{render(t);}')
rep1('if(!window.__uip&&!invOpen&&!modalOpen&&MAP)bossFX(dt);', 'if(MAP&&!gPause())bossFX(dt);')
rep1('if(UIP.k==="yet")renderPanel("yet");}};})(onKill);', 'if(UIP.k==="yet"&&typeof yTick==="function"){yTick();const g=PAN.yet.querySelector(".tpg b");if(g)g.textContent=fmtN(TPC.n);}}};})(onKill);')
rep1('if(e.atk>0){e.atk+=dt/(e.aw||0.85);', 'if(e.atk>0){window.__hb=e;e.atk+=dt/(e.aw||0.85);')
# harita şekli (v12_yz8b_sekil.js): kayalık yüksekliği
rep1('rh[k]=SH[st]*(0.7+', 'rh[k]=(window.SHH?SHH(k,x,z,SH[st]):SH[st])*(0.7+')
# ===== akıcılık: kare süresi yumuşatılır, yürünen yöndeki zemin önceden ve küçük parçalarla hazırlanır =====
rep1('function loop(t){if(needResize){needResize=false;resize();}const dt=Math.max(0,Math.min(0.05,(t-last)/1000));', 'function loop(t){if(fpsSkip(t)){requestAnimationFrame(loop);return;}if(needResize){needResize=false;resize();}const dt=gDt(Math.max(0,Math.min(0.05,(t-last)/1000)));')
rep1('const d=Math.hypot((ci+0.5)*CH-px,(cj+0.5)*CH-pz);const key=ci+","+cj;', 'const d0=Math.hypot((ci+0.5)*CH-px,(cj+0.5)*CH-pz),d=d0<14.5?d0:Math.max(14.5,Math.min(d0,Math.hypot((ci+0.5)*CH-px-(P.vx||0)*1.5,(cj+0.5)*CH-pz-(P.vz||0)*1.5)+2));const key=ci+","+cj;')
rep1('ov=document.getElementById("ov"),oc=ov.getContext("2d");', 'ov=document.getElementById("ov");let oc=ov.getContext("2d");')
rep1('let budget=need.length&&need[0][0]<22?8:4;', 'let budget=sBud(need.length?need[0][0]:99);')
# Arin modeline anime dövüş klipleri (x_*) eklendi: önbellek yenilensin
assert out.count('{arin:2,')==2
out = out.replace('{arin:2,', '{arin:4,')
# yaratıklar 18–24 sn'de, teker teker doğar (10 sn çok hızlıydı)
rep1('e.state="dead";e.respawn=10;fxDeath(e);', 'e.state="dead";e.respawn=18+Math.random()*6;fxDeath(e);')
# kampın ortasında savaşan oyuncu yeniden doğmayı kilitlemesin: yer bulunamazsa daha geniş alanda aranır, yine olmazsa evine doğar
rep1('if(!ok){e.respawn=1;continue;}}', 'if(!ok){for(let k=0;k<16&&!ok;k++){const a=Math.random()*6.283,rr=1.5+Math.random()*4.5,nx=e.camp.x+Math.cos(a)*rr,nz=e.camp.z+Math.sin(a)*rr;if(Math.hypot(nx-P.x,nz-P.z)>=1.8&&free(nx,nz)){sx=nx;sz=nz;ok=true;}}}}')
# yaratıklar vurulmadan saldırmaz (boss, muhafız ve Arena rakibi hariç); vurulanın kampındakiler gelebilir (v12_zzq_duzelt3.js)
rep1('if(e.state==="idle"){if(dP<4&&PL.dead===0){', 'if(e.state==="idle"){if(dP<4&&PL.dead===0&&(e.boss||e.tg||e.rv)){')
# AUTO'da yaratık seçiliyse Arin başka türü hedef almaz (üstüne gelen hariç)
rep1('if(!tg){let bs=1e9;for(const e of ENEMIES){if(e.state==="dead"||e.rise>0)continue;', 'if(!tg){let bs=1e9;for(const e of ENEMIES){if(e.state==="dead"||e.rise>0)continue;if(window.AUTOK&&AUTO.on&&!AUTOK(e)&&e.state!=="chase"&&e.state!=="attack")continue;')
# ===== v14: orta boss'lar (dev/v12_a_yaratik.js, v12_zzs_inler.js) =====
rep1('if((e.boss||e.tg)&&window.BOSSA)BOSSA(e);', 'if((e.boss||e.tg||e.mid)&&window.BOSSA)BOSSA(e);')
rep1('else if(dP<=T.range+0.1){', 'else if(dP<=T.range+(e.rx||0)+0.1){')
rep1('if(dP>T.range+0.5)e.state="chase";', 'if(dP>T.range+(e.rx||0)+0.5)e.state="chase";')
rep1('if(e.boss){if(e.state!=="ret2"&&Math.hypot(e.x-e.hx,e.z-e.hz)>14)', 'if(e.boss||e.mid){if(e.state!=="ret2"&&(Math.hypot(e.x-e.hx,e.z-e.hz)>(e.mid?9:14)||(e.mid&&(e.state==="return"||(e.state!=="idle"&&Math.hypot(P.x-e.hx,P.z-e.hz)>13)))))')
rep1('if(dP<0.55&&dP>0){const push=(0.55-dP);', 'const pR=e.mid?1.15:e.boss?1.2:0.55;if(dP<pR&&dP>0){const push=Math.min(0.12,pR-dP);')
rep1('if(e.state==="dead"||e.boss)continue;const near=', 'if(e.state==="dead"||e.boss||e.mid)continue;const near=')
rep1('if(!(e.elite||e.boss||e.tg)||e.state==="dead")continue;const s=toScreen([e.x,0.05,e.z]);', 'if(!(e.elite||e.boss||e.tg||e.mid)||e.state==="dead")continue;const s=toScreen([e.x,0.05,e.z]);')
rep1('const R=ppm*(e.boss?0.67*e.sc:e.tg?0.6*e.sc:0.75);', 'const R=ppm*(e.boss?0.67*e.sc:e.mid?1.7:e.tg?0.6*e.sc:0.55*e.sc);')
rep1('if(e.tg||e.boss||e.elite){oc.fillStyle=e.tg?"#c77dff":e.boss?"#ff7a2e":"#ffd35a";', 'if(e.tg||e.boss||e.mid||e.elite){oc.fillStyle=e.tg?"#c77dff":e.boss?"#ff7a2e":e.mid?"#ff3d7f":"#ffd35a";')
rep1('oc.arc(ex,ez,e.boss?4:3.2,0,7)', 'oc.arc(ex,ez,e.boss||e.mid?4.4:3.2,0,7)')
rep1('showHp:0,boss:true,sc:2.7,', 'showHp:0,boss:true,sc:3.45,rx:1.4,')
rep1('if(window.AUTOK&&AUTO.on&&!AUTOK(e)&&e.state!=="chase"&&e.state!=="attack")continue;', 'if(((window.AUTOK&&!AUTOK(e))||e.mid)&&AUTO.on&&e.state!=="chase"&&e.state!=="attack")continue;')
# v14: boss'lar yerden kendi boyları kadar aşağıdan yavaşça çıkar; ini kapalı orta boss haritada işaretli
rep1('rs=e.rise>0?Math.min(1,e.rise/0.7):0,sink=', 'rl=e.riseT>0&&e.rise>0?Math.min(1,e.rise/e.riseT):0,rs=!rl&&e.rise>0?Math.min(1,e.rise/0.7):0,sink=rl?rl*rl*(3-2*rl)*M3.H[name]*sc*1.08:')
rep1('for(const e of ENEMIES){if(e.state==="dead"||COV[e.r]>0.5)continue;const ex=px(e.x),ez=pz(e.z);if(Math.hypot(ex-cx,ez-cy)>R)continue;', 'for(const e of window.MIDMK?ENEMIES.concat(MIDMK()):ENEMIES){if(e.state==="dead"||COV[e.r]>0.5)continue;const ex=px(e.x),ez=pz(e.z);if(Math.hypot(ex-cx,ez-cy)>R)continue;')
# v14: sahne (kamera animasyonu) sürerken dünya durur; yalnız yerden çıkanlar hareket eder
rep1('for(const e of ENEMIES){const T=ETYPE[e.t];e.flash=', 'for(const e of ENEMIES){if(CINE&&!(e.rise>0))continue;const T=ETYPE[e.t];e.flash=')
rep1(' if(PL.hp<PL.hpMax)PL.hp=Math.min(PL.hpMax,PL.hp+PL.regen*dt);', ' if(PL.hp<PL.hpMax&&!CINE)PL.hp=Math.min(PL.hpMax,PL.hp+PL.regen*dt);')
rep1('if(PL.target&&PL.atkCd<=0&&P.atk<=0&&HASW())', 'if(!CINE&&PL.target&&PL.atkCd<=0&&P.atk<=0&&HASW())')
rep1(' if(P.atk>0){P.atk+=dt*ST_as()', ' if(P.atk>0&&!CINE){P.atk+=dt*ST_as()')
# v15: Uruşa'nın oyun tarzı zemini (mat, düz renk kum katmanları; keskin kenarlı yol)
rep1('const VS=`attribute vec3 aP;attribute vec3 aN;attribute vec4 aC;', 'const YZG=(()=>{try{return __LS.getItem("arin_yz")!=="0";}catch(e){return true;}})();\nconst VS=`attribute vec3 aP;attribute vec3 aN;attribute vec4 aC;')
rep1('SK.submit(e._sk,M,e.flash>0?[1.55,1.42,1.3]:null);continue;}','BLB.push(e);SK.submit(e._sk,M,e.flash>0?[1.55,1.42,1.3]:window.__crT?__crT(e):null);continue;}')
rep1('e.flash>0?[1.55,1.42,1.3]:window.__crT','e.flash>0?(window.__crT&&__crT(e)||[1.1,1.0,0.92]).map(v=>v*1.42):window.__crT')
rep1('WC*0.85,wdepth)*uTint;','WC*0.85,wdepth)*uTint;${YZG?"if(rA>2.5&&rA<3.5)col*=vec3(0.40,0.52,0.48);":""}')
rep1('GATEP=gateParts();propsSubmit();const ens=[];','GATEP=gateParts();propsSubmit();const ens=[];BLB.length=0;')
rep1('function render(t){placeMenu();','const BLB=[];// bu karede çizilen yaratıklar (gölge için)\nfunction render(t){placeMenu();')
rep1('draw(PT.shadow,M4.chain(M4.T(P.x,0.02,P.z),M4.S(1,1,0.85)),[0,0,0],0.16);','draw(PT.shadow,M4.chain(M4.T(P.x,0.02,P.z),M4.S(1,1,0.85)),[0,0,0],0.16);if(window.__blob)__blob(BLB);')
rep1('try{PS=prog(SVS,SFS,["aP","aN","aU","aJ","aW"],LIT.concat(["uB"]))','const SFR=YZG?SFS.replace("uniform float uTorch;","uniform float uTorch;uniform float uRk;").replace("*fr*0.55;","*fr*0.55;{float rm=smoothstep(0.40,0.80,1.0-max(dot(n,v),0.0));c+=uRk*vec3(1.0,0.86,0.66)*rm*(0.26+0.30*clamp(n.y+0.35,0.0,1.0));}").replace("c=mix(vec3(lu),c,1.08);","c=mix(vec3(lu),c,1.08+0.12*uRk);"):SFS;try{PS=prog(SVS,SFR,["aP","aN","aU","aJ","aW"],LIT.concat(["uB","uRk"]))')
rep1('PX=prog(SVS,SFS.replace(','PX=prog(SVS,SFR.replace(')
rep1('LIT.concat(["uB","uDis","uDc"])','LIT.concat(["uB","uDis","uDc","uRk"])')
rep1('gl.useProgram(PS.p);setLit(PS,shOn);','gl.useProgram(PS.p);setLit(PS,shOn);const rk=!ov&&window.__rk?__rk():0;gl.uniform1f(PS.u.uRk,rk);')
rep1('gl.useProgram(PX.p);setLit(PX,shOn);','gl.useProgram(PX.p);setLit(PX,shOn);gl.uniform1f(PX.u.uRk,rk);')
rep1('SK.submit(M3.hero,Mh,P.flash>0?[2.2,1.3,1.2]:null);m3Weapon(Mh);chars=[];}GATEP','SK.submit(M3.hero,Mh,P.flash>0?[2.2,1.3,1.2]:window.__rk&&__rk()?[1.17,1.12,1.07]:null);m3Weapon(Mh);chars=[];}GATEP')
rep1('gl.uniform4fv(PS.u.uB,q.I.B);','gl.uniform4fv(PS.u.uB,q.I.B);gl.uniform1f(PS.u.uRk,q.I===M3.hero?rk*1.8:rk);')
# Kanlı Ay: Arin ve yaratıklar kendi ışığının çoğunu korur, yalnız çevre kızarır
rep1('gl.uniform1f(PS.u.uRk,q.I===M3.hero?rk*1.8:rk);','gl.uniform1f(PS.u.uRk,q.I===M3.hero?rk*1.8:rk);if(kn&&!ov)kanL(PS,q.I===M3.hero?1:0.62);')
rep1('gl.uniform4fv(PX.u.uB,q.I.B);','gl.uniform4fv(PX.u.uB,q.I.B);if(kn&&!ov)kanL(PX,0.62);')
rep1('if(WQ.length){gl.useProgram(PW.p);setLit(PW,shOn);','if(WQ.length){gl.useProgram(PW.p);setLit(PW,shOn);if(kn&&!ov)kanL(PW,0.9);')
rep1('gl.useProgram(PS.p);setLit(PS,shOn);const rk=','gl.useProgram(PS.p);setLit(PS,shOn);const kn=ENV._k>0.01,kanL=(Q,a)=>{const E=ENV._e;for(const[u,k]of[["uSky","skyL"],["uGnd","gnd"],["uSun","sun"]])gl.uniform3fv(Q.u[u],ENV[k].map((v,i)=>v+(E[k][i]*(a>0.95?1.08:1)-v)*a));gl.uniform1f(Q.u.uAmb,ENV.amb+(E.amb-ENV.amb)*a);};const rk=')
# zemin gürültüsü: telefon ekran kartlarında komşu kareler aynı köşeye farklı değer veriyor, çizgiler basamak gibi kırılıyordu.
# Yalnız tam sayılarla çalışan (24 bite sığan) karma her kartta aynı sonucu verir.
rep1('float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\nfloat noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),f.x),f.y);}',
 'vec4 m289(vec4 x){return x-floor(x/289.0)*289.0;}vec4 perm(vec4 x){return m289((x*34.0+1.0)*x);}\nfloat hash(vec2 p){vec4 i=m289(vec4(floor(p+0.5),0.0,0.0));return fract((perm(vec4(perm(i.xxxx).x+i.y)).x+0.5)/289.0);}\nfloat noise(vec2 p){vec2 b=floor(p),f=p-b;f=f*f*(3.0-2.0*f);vec4 i=m289(vec4(b,b+1.0));vec4 h=perm(vec4(perm(i.xzxz).xy,perm(i.xzxz).xy)+i.yyww);h=fract((h+0.5)/289.0);vec2 m=mix(h.xz,h.yw,f.x);return mix(m.x,m.y,f.y);}')
rep1('if(rw.xp)gainXP(rw.xp);else if(rw.g){','if(window.__qrw&&__qrw(r,i,rw));else if(rw.xp)gainXP(rw.xp);else if(rw.g){')
# uzun harita adları ekranın sağından taşmasın
rep1('tw=oc.measureText(nm).width+16,ty=cy+R-2;','tw=oc.measureText(nm).width+16,ty=cy+R-2,nx=Math.min(cx,innerWidth-5-tw/2);')
rep1('oc.roundRect(cx-tw/2,ty,tw,17,4):oc.rect(cx-tw/2,ty,tw,17)','oc.roundRect(nx-tw/2,ty,tw,17,4):oc.rect(nx-tw/2,ty,tw,17)')
rep1('oc.fillText(nm,cx,ty+9);','oc.fillText(nm,nx,ty+9);')
# küçük harita: taş menüyle aynı çerçeve ve yeni harita renkleri
rep1('const pal=THEMES.map(th=>{','const pal=THEMES.map((th,ri)=>{')
rep1('o:mulc(g,0.55),l:hex(th.lm.c[1])};});','...(window.__mmP&&__mmP(ri)||{}),o:mulc(g,0.55),l:hex(th.lm.c[1]),...(window.__mmP&&__mmP(ri)||{})};});')
rep1('else if(t===GR)col=mulc(q.g,0.6);','else if(t===GR)col=q.r||mulc(q.g,0.6);')
rep1('oc.lineWidth=6;oc.strokeStyle="#2c1a42";','const mF=window.__mmF?__mmF():null;oc.lineWidth=mF?10:6;oc.strokeStyle=mF?mF.a:"#2c1a42";')
rep1('gr.addColorStop(0,"#ffe38a");gr.addColorStop(1,"#b9801f");oc.lineWidth=3.5;','gr.addColorStop(0,mF?mF.b:"#ffe38a");gr.addColorStop(1,mF?mF.c:"#b9801f");oc.lineWidth=mF?5:3.5;')
rep1('oc.fillStyle="#432a5c";oc.strokeStyle="#e5b843";oc.lineWidth=2;','if(mF){for(let k=0;k<4;k++){const a=k*Math.PI/2-Math.PI/2;if(k===2)continue;const X=cx+Math.cos(a)*(R+2),Z=cy+Math.sin(a)*(R+2);oc.save();oc.translate(X,Z);oc.rotate(Math.PI/4);oc.fillStyle=mF.a;oc.fillRect(-5.5,-5.5,11,11);oc.fillStyle=mF.q;oc.fillRect(-3.5,-3.5,7,7);oc.restore();}}oc.fillStyle=mF?mF.p:"#432a5c";oc.strokeStyle=mF?mF.b:"#e5b843";oc.lineWidth=2;')
rep1('SK.submitStatic(m,p.M,null);}}','SK.submitStatic(m,p.M,p.tint||null);}}')
rep1('float hcheap(vec2 uv,float k){', 'float hcheap(vec2 uv,float k){${YZG?"if(k<4.5)return noise(uv*0.18)*0.3;":""}')
rep1(' if(rg<0.5&&uURon>0.5){vec2 tu=', """ ${YZG?`if(rg<4.5){hgt=0.0;vec3 cA=vec3(0.545,0.376,0.274),cB=vec3(0.452,0.292,0.232),cC=vec3(0.350,0.218,0.200),cD=vec3(0.610,0.436,0.314),cE=vec3(0.285,0.180,0.172),cP=vec3(0.455,0.345,0.280),cS=vec3(0.56,0.46,0.62);float rs=1.0;
  if(rg>3.5){cA=vec3(0.545,0.590,0.670);cB=vec3(0.465,0.505,0.600);cC=vec3(0.350,0.352,0.415);cD=vec3(0.605,0.645,0.715);cE=vec3(0.285,0.285,0.350);cP=vec3(0.420,0.400,0.435);cS=vec3(0.55,0.56,0.74);rs=0.45;}
  else if(rg>2.5){cA=vec3(0.235,0.300,0.215);cB=vec3(0.215,0.222,0.222);cC=vec3(0.185,0.158,0.215);cD=vec3(0.300,0.375,0.235);cE=vec3(0.125,0.145,0.135);cP=vec3(0.285,0.280,0.225);cS=vec3(0.52,0.50,0.70);rs=0.0;}
  else if(rg>1.5){cA=vec3(0.470,0.540,0.625);cB=vec3(0.400,0.470,0.565);cC=vec3(0.330,0.395,0.500);cD=vec3(0.545,0.605,0.680);cE=vec3(0.285,0.340,0.450);cP=vec3(0.440,0.490,0.570);cS=vec3(0.55,0.58,0.78);rs=0.0;}
  else if(rg>0.5){cA=vec3(0.300,0.262,0.345);cB=vec3(0.248,0.212,0.302);cC=vec3(0.198,0.168,0.256);cD=vec3(0.375,0.322,0.380);cE=vec3(0.152,0.128,0.202);cP=vec3(0.322,0.280,0.328);cS=vec3(0.55,0.48,0.72);rs=1.25;}
  vec2 w=uv+(vec2(noise(uv*0.34),noise(uv*0.34+17.3))-0.5)*3.4;float a1=noise(w*0.17+3.1)*0.68+noise(w*0.52)*0.32,a2=noise(w*0.21+41.7)*0.7+noise(w*0.6+9.0)*0.3;
  vec3 s=cA;s=mix(s,cB,smoothstep(0.585,0.600,a1));s=mix(s,cC,smoothstep(0.700,0.715,a1));s=mix(s,cD,smoothstep(0.585,0.600,a2)*step(a1,0.585));
  float rm=smoothstep(0.52,0.60,noise(uv*0.29+71.0))*(1.0-smoothstep(0.35,0.5,gd.r))*rs;float rl=sin(uv.y*7.5+noise(uv*0.55)*7.0+uv.x*0.5);s*=1.0+0.085*smoothstep(0.80,0.90,rl)*rm-0.075*smoothstep(0.80,0.90,-rl)*rm;
  if(rg>1.5&&rg<2.5){vec2 v=vor(uv*0.5);s*=1.0-0.17*(1.0-smoothstep(0.018,0.040,v.y-v.x));}
  else if(rg>2.5&&rg<3.5){float pd=noise(uv*0.42+53.0)*0.75+noise(uv*1.1+7.0)*0.25,pk=1.0-smoothstep(0.30,0.42,gd.r);s=mix(s,vec3(0.105,0.150,0.140),smoothstep(0.655,0.665,pd)*pk);s=mix(s,vec3(0.150,0.225,0.215),smoothstep(0.685,0.695,pd)*pk);s*=1.0+0.10*step(0.78,noise(uv*3.2))*(1.0-smoothstep(0.655,0.665,pd));}
  float pq=gd.r+(noise(uv*2.1)-0.5)*0.10;s=mix(s,cE,smoothstep(0.36,0.38,pq)*0.75);s=mix(s,cP,smoothstep(0.47,0.49,pq));
  s=mix(s,s*0.62,smoothstep(0.12,0.4,gd.g));s*=mix(vec3(1.0),cS,smoothstep(0.08,0.75,ao)*0.62);s*=1.0-0.13*smoothstep(0.52,0.66,noise(uv*0.075+vec2(uTime*0.022,uTime*0.009)));if(rg<0.5)s=mix(vec3(dot(s,vec3(0.3,0.59,0.11))),s,0.80)*vec3(0.89,0.85,0.94);return s;}`:""}
 if(rg<0.5&&uURon>0.5){vec2 tu=""")
# v14: dövüşe girmiş büyük düşman menzildeyse hedef odur; elle oynarken menzildeki muhafız küçüklerden önce gelir
rep1('  if(!tg){let bs=1e9;for(const e of ENEMIES)', '  {const B=window.BIGF&&BIGF();if(B&&Math.hypot(B.x-P.x,B.z-P.z)<R0+ETYPE[B.t].r+0.4)tg=B;}\n  if(!tg){let bs=1e9;for(const e of ENEMIES)')
rep1('const sc=(e.hp/e.hpMax)*10+d;', 'const sc=(e.hp/e.hpMax)*10+d-((e.boss||e.tg)&&!AUTO.on?50:0);')
head = out.find('<head>') + len('<head>')
out = out[:head] + ls + out[head:]

# 2) yamalar ana betiğin sonuna (aynı blok içine) eklenir
icons = json.load(open(os.path.join(ROOT, 'dev', 'icons.json')))
patch = ''
for f in sorted(glob.glob(os.path.join(ROOT, 'dev', 'v1[12]_*.js'))):
    if LIVE and os.path.basename(f) in TEST_ONLY: continue
    patch += open(f, encoding='utf-8').read()
ch = json.load(open(os.path.join(ROOT, 'dev', 'chests.json')))
patch = patch.replace('__CHEST_IMGS__', json.dumps([ch[k] for k in ['sandik_0_ahsap','sandik_1_bakir','sandik_2_bronz','sandik_3_demir','sandik_4_obsidyen','sandik_5_altinlapis','sandik_6_goksel','sandik_S']]))
patch = patch.replace('__SWORD_ICONS__', json.dumps([icons['sword%d' % i] for i in range(7)]))
patch = patch.replace('__S_ICONS__', json.dumps({k: icons['s_' + k] for k in ['sword', 'staff', 'bow', 'hammer', 'dagger']}))
end = out.find('\n}\n</script>\n<script>if("serviceWorker"')
assert end > 0
out = out[:end] + '\n' + patch + out[end:]

# eski kırmızı/kahve arayüz renkleri her stil bloğunda mor geceye çevrilir (3B dünya renklerine dokunmaz)
PAL = {'#3a0e06':'#1d1030','#7a2112':'#4b3063','#5a1a0c':'#301d46','#9a2c18':'#573778','#d4573a':'#7a55a0','#3a2614':'#432a58','#22160b':'#1d112b','#a8742e':'#e5b843','#2a0805':'#120919',
       '#6a4520':'#5d3c7c','#2a1a0c':'#22143a','#3e2915':'#432a58','#1b1108':'#1b1029','#2a0c06':'#3a2152','#0a0302':'#0e0717','#7a2012':'#4b3063','#2a0d06':'#1a0e28','#b8402a':'#7a55a0','#6d1d10':'#3d2556',
       '#2a1208':'#1d1030','#3a1a10':'#432a50','#200c06':'#1f132d','#5a4a3a':'#5c4c6e','#3a2e24':'#3c2f4a','#241a12':'#241a30','#6a5a4a':'#6a5a7c','#7a1f14':'#4b3063','#3a0c02':'#1d1030','#f2c14e':'#e5b843','#b9801f':'#b98a2c',
       'rgba(90,26,14':'rgba(72,45,100','rgba(58,14,6':'rgba(34,20,52','rgba(10,8,6':'rgba(24,14,36','rgba(6,4,2':'rgba(10,5,18','rgba(10,6,2':'rgba(12,6,20','rgba(10,3,2':'rgba(12,6,20','rgba(22,14,6':'rgba(26,15,38',
       'rgba(58,38,20':'rgba(64,42,88','rgba(34,22,11':'rgba(30,18,44','rgba(120,40,20':'rgba(100,66,140','rgba(20,6,4':'rgba(22,12,34','rgba(150,60,30':'rgba(110,74,150','rgba(64,16,8':'rgba(60,38,84','rgba(40,10,6':'rgba(32,18,48',
       'rgba(40,18,8':'rgba(34,20,52','rgba(20,8,4':'rgba(22,12,34'}
patch_fog = out.count('fillStyle="#cdd0d6"'); assert patch_fog == 2
out = out.replace('fillStyle="#cdd0d6"', 'fillStyle="#342348"')
def recolor(m):
    s = m.group(0)
    for a, b in PAL.items(): s = s.replace(a, b)
    return s
out = re.sub(r'<style>.*?</style>', recolor, out, flags=re.S)
out = re.sub(r'textContent=`[^`]*`', recolor, out)
out = re.sub(r'st\.textContent="#abtn[^"]*"', recolor, out)

# gölgelendiricideki bölge ölçüsü haritayla aynı
assert len(re.findall(r'(?<![\d.])54\.0(?!\d)', out)) >= 6
out = re.sub(r'(?<![\d.])54\.0(?!\d)', '${CELLN}.0', out); out = re.sub(r'(?<![\d.])162\.0(?!\d)', '${CELLN*3}.0', out)
# 2b) İngilizce çeviriler sözlüğe eklenir
tr=json.load(open(os.path.join(ROOT,'dev','tr_en.json'),encoding='utf-8'))
anchor='"Hançer": "Dagger",'
assert anchor in out
out=out.replace(anchor,anchor+''.join(' %s: %s,'%(json.dumps(k,ensure_ascii=False),json.dumps(v,ensure_ascii=False)) for k,v in tr.items()),1)

rep1('    mb.bbox(x-0.18,0,z-0.18,x+0.18,1.5,z+0.18,0.04,hex("#8a8076")', '    if(window.YPST&&YPST(mb,x,z))continue;mb.bbox(x-0.18,0,z-0.18,x+0.18,1.5,z+0.18,0.04,hex("#8a8076")')
# harita adı İngilizcede noktalı İ olmasın
rep1('.name.toLocaleUpperCase("tr");oc.font=', '.name.toLocaleUpperCase(window.LANG==="en"?"en":"tr");oc.font=')
# ipuçları "Yenilikler" penceresi kapanınca çıkar
rep1(' if(TUTON||busyUI)return;\n if(!TUT.move)', ' if(TUTON||busyUI||document.getElementById("wnew"))return;\n if(!TUT.move)')
# v18: giriş ekranı — kullanıcının Arin videosu (tex/intro.mp4, kesintisiz döner), çarparak inen logo, taş çubuk. Hareketler CSS ile: oyun yüklenirken takılmaz
_i0=out.index('<div class="stg s2">');_i1=out.index('<div class="skip">',_i0)
_sp=''.join('<i style="left:%d%%;--d:%.2fs;--t:%.2fs;--x:%dpx;--s:%.1fpx"></i>'%((k*37+7)%100,-(k*0.83)%5,3.2+(k*0.61)%2.6,(k*53)%90-45,3+(k*1.7)%4) for k in range(22))
out=out[:_i0]+'<div class="stg s2"><div class="cam"><video muted playsinline loop preload="auto" poster="tex/intro.jpg" src="tex/intro.mp4" disablepictureinpicture></video><div class="alv"></div></div><div class="spk">'+_sp+'</div><div class="lg"><div class="hl"></div><img src="tex/logo.webp" alt="Arin Hero"><div class="sh"></div></div><div class="fl"></div><div class="ld"><div class="ldb"><i></i></div><div class="ldt">Yükleniyor…</div></div></div>\n '+out[_i1:]
rep1('<div id="intro">', '''<style>
#intro{background:#171114!important}
#intro .s1{background:radial-gradient(ellipse at 50% 45%,#3a2c2a,#171114 75%);z-index:2}
#intro .s2{display:block;background:#2a1a16 url(tex/intro.jpg) 50% 50%/cover;transition:opacity .45s}
#intro .cam{--w:max(100vw,56.25vh);--w:max(100vw,56.25dvh);position:absolute;top:50%;left:calc((100vw - var(--w))*.38);width:var(--w);height:calc(var(--w)*1.7778);margin-top:calc(var(--w)*-.8889);transform-origin:44% 48%}
#intro .cam video{position:absolute;inset:0;width:100%;height:100%;object-fit:fill}
#intro .s2.on .cam{animation:inCam 7s cubic-bezier(.2,.6,.3,1) both,inHit .38s linear 1.72s}
@keyframes inCam{from{transform:scale(1.13)}to{transform:scale(1)}}@keyframes inHit{0%,100%{translate:0 0}20%{translate:-5px 7px}45%{translate:5px -5px}70%{translate:-3px 3px}}
#intro .alv{position:absolute;left:-14%;top:22%;width:72%;height:42%;background:radial-gradient(ellipse at 50% 50%,rgba(255,150,50,.75),rgba(255,90,20,.25) 42%,transparent 68%);mix-blend-mode:screen;opacity:0}
#intro .s2.on .alv{animation:inAlv 3.58s ease-in-out infinite}@keyframes inAlv{0%,38%{opacity:.18}46%{opacity:.4}58%{opacity:.95}72%{opacity:.55}100%{opacity:.18}}
#intro .spk{position:absolute;inset:0;overflow:hidden;pointer-events:none}#intro .spk i{position:absolute;bottom:-12px;width:var(--s);height:var(--s);border-radius:50%;background:#ffd98a;box-shadow:0 0 8px 2px #ff7a22;opacity:0;animation:inSpk var(--t) linear var(--d) infinite}
@keyframes inSpk{0%{transform:translate(0,0);opacity:0}12%{opacity:.95}60%{opacity:.7}100%{transform:translate(var(--x),-78vh) scale(.3);opacity:0}}
#intro .lg{position:absolute;left:50%;top:calc(env(safe-area-inset-top,0px) + 3.6vh);width:min(88vw,58vh,560px);transform:translateX(-50%)}#intro .lg img{display:block;width:100%;opacity:0}
#intro .s2.on .lg img{animation:inSlam .36s cubic-bezier(.55,0,.9,.5) 1.38s forwards,inPuls 2.4s ease-in-out 2.3s infinite}
@keyframes inSlam{0%{opacity:0;transform:scale(3.4) rotate(-5deg)}35%{opacity:1}100%{opacity:1;transform:scale(1) rotate(0)}}@keyframes inPuls{0%,100%{transform:scale(1)}50%{transform:scale(1.022)}}
#intro .lg .hl{position:absolute;left:50%;top:50%;width:150%;aspect-ratio:2.2;transform:translate(-50%,-50%) scale(.2);background:radial-gradient(ellipse,rgba(255,236,170,.95),rgba(255,170,60,.45) 35%,transparent 68%);opacity:0}
#intro .s2.on .hl{animation:inHl .8s ease-out 1.72s forwards}@keyframes inHl{0%{opacity:1;transform:translate(-50%,-50%) scale(.3)}100%{opacity:0;transform:translate(-50%,-50%) scale(1.25)}}
#intro .lg .sh{position:absolute;inset:0;-webkit-mask:url(tex/logo.webp) 0 0/100% 100%;mask:url(tex/logo.webp) 0 0/100% 100%;overflow:hidden}#intro .lg .sh:before{content:"";position:absolute;top:-20%;bottom:-20%;left:0;width:26%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.85),transparent);transform:translateX(-160%) skewX(-14deg)}
#intro .s2.on .sh:before{animation:inSh 3.2s ease-in-out 2.3s infinite}@keyframes inSh{0%{transform:translateX(-160%) skewX(-14deg)}38%,100%{transform:translateX(520%) skewX(-14deg)}}
#intro .fl{position:absolute;inset:0;background:#fff3d0;opacity:0;pointer-events:none}#intro .s2.on .fl{animation:inFl .45s ease-out 1.72s}@keyframes inFl{0%{opacity:.6}100%{opacity:0}}
#intro .ld{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 42px);width:min(78vw,340px);margin-left:calc(min(78vw,340px)/-2)}
#intro .ldb{height:24px;box-sizing:border-box;padding:3px;border-radius:9px;background:#1a1416;border:3px solid #d9ae66;box-shadow:inset 0 2px 5px rgba(0,0,0,.8),0 0 0 2px #1a1416,0 5px 0 #1a1416,0 10px 18px rgba(0,0,0,.45);overflow:hidden}
#intro .ldb i{width:100%!important;transform:scaleX(0);transform-origin:0 50%;border-radius:4px;background:linear-gradient(#ffe08a,#f0a02c 55%,#b86414);box-shadow:inset 0 2px 0 rgba(255,255,255,.55)}
#intro .s2.on .ldb i{animation:inLd 4.3s ease-in-out .4s forwards}@keyframes inLd{0%{transform:scaleX(0)}45%{transform:scaleX(.52)}70%{transform:scaleX(.74)}100%{transform:scaleX(1)}}
#intro .ldt{margin-top:-20px;position:relative;line-height:16px;color:#fff6e2;font-size:12.5px;text-shadow:0 2px 0 #1a1416,0 0 6px #1a1416}
#intro .skip{z-index:3;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);color:rgba(255,240,214,.8);text-shadow:0 1px 3px #000,0 0 6px #1a1416}
#intro.out{transition:opacity .55s ease-in,transform .55s ease-in;transform:scale(1.25)}
@media (min-aspect-ratio:3/4){#intro .s2{background-size:cover}#intro .s2:before{content:"";position:absolute;inset:0;backdrop-filter:blur(18px) brightness(.6);-webkit-backdrop-filter:blur(18px) brightness(.6)}#intro .cam{--w:56.25vh;left:calc(50vw - 28.125vh)}}
</style>
<div id="intro">''')
rep1('<meta charset="utf-8">', '<meta charset="utf-8"><link rel="preload" as="image" href="tex/intro.jpg"><link rel="preload" as="image" href="tex/logo.webp">')
rep1('T.push(setTimeout(()=>{s1.classList.add("off");},2100));', 'T.push(setTimeout(()=>{s1.classList.add("off");},1650));const vd=el.querySelector("video");')
rep1('T.push(setTimeout(()=>s2.classList.add("on"),2450));', 'T.push(setTimeout(()=>{s2.classList.add("on");try{vd.currentTime=0;const p=vd.play();if(p&&p.catch)p.catch(()=>{vd.style.display="none";});}catch(e){}},1800));')
rep1('t.textContent=__T("Hazır!");},5300));T.push(setTimeout(end,5700));', 't.textContent=__T("Hazır!");},6550));T.push(setTimeout(end,6950));')

if LIVE:
    # canlı: gerçek kayıt alanı (önek yok), DENEME etiketi yok
    out = out.replace('__LS.getItem', 'localStorage.getItem').replace('__LS.setItem', 'localStorage.setItem').replace('__LS.removeItem', 'localStorage.removeItem')
    out = out.replace(ls, '', 1)
    assert '__LS' not in out
    open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8').write(out)
    print('index.html (CANLI)', len(out))
else:
    # yamalar dahil tüm kayıtlar ayrı alana
    out = out.replace('localStorage.getItem', '__LS.getItem').replace('localStorage.setItem', '__LS.setItem')
    out = out.replace('__LS.getItem(P+', 'localStorage.getItem(P+').replace('__LS.setItem(P+', 'localStorage.setItem(P+').replace('__LS.getItem(ks[j])', 'localStorage.getItem(ks[j])')
    # deneme kaydını silen yardımcı: yalnız "dnm_" önekli anahtarlar (canlı kayda dokunmaz)
    out = out.replace('__v12wipe()', '(function(){for(var i=localStorage.length-1;i>=0;i--){var k=localStorage.key(i);if(k&&k.indexOf("dnm_")===0&&k!=="dnm__init")localStorage.removeItem(k);}})()')
    # 3) DENEME etiketi
    badge = '<div id="dnmtag" style="position:fixed;left:50%;transform:translateX(-50%);top:2px;z-index:99;background:#c0392b;color:#fff;font:700 10px system-ui;padding:2px 8px;border-radius:8px;pointer-events:none;opacity:.85">DENEME</div>'
    out = out.replace('</body>', badge + '</body>', 1)
    out = re.sub(r'<title>(.*?)</title>', r'<title>DENEME · \1</title>', out, count=1)
    open(os.path.join(ROOT, 'deneme.html'), 'w', encoding='utf-8').write(out)
    print('deneme.html', len(out))
