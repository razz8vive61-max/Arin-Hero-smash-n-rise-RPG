#!/usr/bin/env python3
"""index.html'den deneme.html üretir: ayrı kayıt alanı (canlı oyunu etkilemez) + dev/v11_*.js yamaları."""
import json, os, re, glob, sys
LIVE = len(sys.argv) > 1 and sys.argv[1] == 'live'
TEST_ONLY = {'v11_z_harita.js', 'v11_z_hediye.js'}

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
head = out.find('<head>') + len('<head>')
out = out[:head] + ls + out[head:]

# 2) yamalar ana betiğin sonuna (aynı blok içine) eklenir
icons = json.load(open(os.path.join(ROOT, 'dev', 'icons.json')))
patch = ''
for f in sorted(glob.glob(os.path.join(ROOT, 'dev', 'v11_*.js'))):
    if LIVE and os.path.basename(f) in TEST_ONLY: continue
    patch += open(f, encoding='utf-8').read()
ch = json.load(open(os.path.join(ROOT, 'dev', 'chests.json')))
patch = patch.replace('__CHEST_IMGS__', json.dumps([ch[k] for k in ['sandik_0_ahsap','sandik_1_bakir','sandik_2_bronz','sandik_3_demir','sandik_4_obsidyen','sandik_5_altinlapis','sandik_6_goksel','sandik_S']]))
patch = patch.replace('__SWORD_ICONS__', json.dumps([icons['sword%d' % i] for i in range(7)]))
patch = patch.replace('__S_ICONS__', json.dumps({k: icons['s_' + k] for k in ['sword', 'staff', 'bow', 'hammer', 'dagger']}))
end = out.find('\n}\n</script>\n<script>if("serviceWorker"')
assert end > 0
out = out[:end] + '\n' + patch + out[end:]

# 2b) İngilizce çeviriler sözlüğe eklenir
tr=json.load(open(os.path.join(ROOT,'dev','tr_en.json'),encoding='utf-8'))
anchor='"Hançer": "Dagger",'
assert anchor in out
out=out.replace(anchor,anchor+''.join(' %s: %s,'%(json.dumps(k,ensure_ascii=False),json.dumps(v,ensure_ascii=False)) for k,v in tr.items()),1)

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
    # 3) DENEME etiketi
    badge = '<div id="dnmtag" style="position:fixed;left:50%;transform:translateX(-50%);top:2px;z-index:99;background:#c0392b;color:#fff;font:700 10px system-ui;padding:2px 8px;border-radius:8px;pointer-events:none;opacity:.85">DENEME</div>'
    out = out.replace('</body>', badge + '</body>', 1)
    out = re.sub(r'<title>(.*?)</title>', r'<title>DENEME · \1</title>', out, count=1)
    open(os.path.join(ROOT, 'deneme.html'), 'w', encoding='utf-8').write(out)
    print('deneme.html', len(out))
