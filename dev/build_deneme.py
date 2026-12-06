#!/usr/bin/env python3
"""index.html'den deneme.html üretir: ayrı kayıt alanı (canlı oyunu etkilemez) + dev/v11_*.js yamaları."""
import json, os, re, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()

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
head = out.find('<head>') + len('<head>')
out = out[:head] + ls + out[head:]

# 2) yamalar ana betiğin sonuna (aynı blok içine) eklenir
icons = json.load(open(os.path.join(ROOT, 'dev', 'icons.json')))
patch = ''
for f in sorted(glob.glob(os.path.join(ROOT, 'dev', 'v11_*.js'))):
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

# yamalar dahil tüm kayıtlar ayrı alana
out = out.replace('localStorage.getItem', '__LS.getItem').replace('localStorage.setItem', '__LS.setItem')
out = out.replace('__LS.getItem(P+', 'localStorage.getItem(P+').replace('__LS.setItem(P+', 'localStorage.setItem(P+').replace('__LS.getItem(ks[j])', 'localStorage.getItem(ks[j])')
# 3) DENEME etiketi
badge = '<div id="dnmtag" style="position:fixed;left:50%;transform:translateX(-50%);top:2px;z-index:99;background:#c0392b;color:#fff;font:700 10px system-ui;padding:2px 8px;border-radius:8px;pointer-events:none;opacity:.85">DENEME</div>'
out = out.replace('</body>', badge + '</body>', 1)
out = re.sub(r'<title>(.*?)</title>', r'<title>DENEME · \1</title>', out, count=1)
open(os.path.join(ROOT, 'deneme.html'), 'w', encoding='utf-8').write(out)
print('deneme.html', len(out))
