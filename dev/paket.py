#!/usr/bin/env python3
"""Play Store paketi: onceki imzali .aab icindeki web dosyalarini yenisiyle degistirir (IMZASIZ cikar).
paket.py ONCEKI.aab CANLI_KLASOR CIKTI.aab SURUM KOD [ADMOB_UYGULAMA BIRIM_SANDIK BIRIM_KENAR]
Reklam kimlikleri verilmezse Google'in TEST reklamlari kalir."""
import sys,re,os,json,zipfile
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'simge'));from yap import simgeler,acilis
SM={'base/'+k:v for k,v in simgeler().items()};used=set()
def sm(n,d):
    if n in SM:used.add(n);return SM[n]
    return acilis(d) if n.startswith('base/res/') and n.endswith('/splash.png') else d
old,live,out,ver,code=sys.argv[1:6];ads=sys.argv[6:9];code=int(code)
P='base/assets/public/';zi=zipfile.ZipFile(old);oh=zi.read(P+'index.html').decode()
h=open(live+'/index.html',encoding='utf8').read()
# uygulamaya ozel bolum: reklam koprusu + zorunlu guncelleme
br=[s for s in re.findall(r'<script>.*?</script>',oh,flags=re.S) if 'window.__ARIN_ADS=' in s];assert len(br)==1;br=br[0]
ov=int(re.search(r'__ARIN_VC=(\d+)',br)[1]);assert code>ov,(code,ov)
br=re.sub(r'__ARIN_VC=\d+','__ARIN_VC=%d'%code,br)
cfg={"live":False}
if ads:
    assert len(ads)==3 and re.fullmatch(r'ca-app-pub-\d{16}~\d{10}',ads[0]) and all(re.fullmatch(r'ca-app-pub-\d{16}/\d{10}',a) for a in ads[1:]),ads
    assert len({a[11:27] for a in ads})==1 and '3940256099942544' not in ads[0]
    cfg={"live":True,"units":{"sandik":ads[1],"kenar":ads[2]}}
br,n=re.subn(r'__ARIN_ADS=\{[^\n]*\};',lambda m:'__ARIN_ADS='+json.dumps(cfg,separators=(',',':'))+';',br,count=1);assert n==1
i=h.index('<script');h=h[:i]+br+'\n'+h[i:]
h,n=re.subn(r'navigator\.serviceWorker\.register\([^)]*\)','Promise.resolve()',h);assert n==1,n
def var(x):
    o=b''
    while x>127:o+=bytes([x&127|128]);x>>=7
    return o+bytes([x])
m=zi.read('base/manifest/AndroidManifest.xml');name=re.search(rb'versionName\x1a(.)([\d.]+)\(',m,re.S)[2]
a,b=str(ov).encode(),str(code).encode();assert len(a)==len(b) and len(name)==len(ver) and code<128
x=b'versionCode\x1a'+bytes([len(a)])+a;assert m.count(x)==1;p=m.index(x);q=m.index(b'\x3a\x02\x30'+var(ov),p);assert q-p<40
m=m[:q+3]+var(code)+m[q+4:];m=m.replace(x,b'versionCode\x1a'+bytes([len(b)])+b)
m=m.replace(b'versionName\x1a'+bytes([len(name)])+name,b'versionName\x1a'+bytes([len(ver)])+ver.encode())
if ads:
    t=b'ca-app-pub-3940256099942544~3347511713';assert m.count(t)>=1;m=m.replace(t,ads[0].encode())
LITE={'clay','salt','guard','urusa','karakum','tuz','sazlik','hayasa','arin'}
def need(f):   # oyunun hic istemedigi agir kopyalar pakete girmez (want() yol kurallari)
    k=f.split('/')
    if k[0] not in('models','tex','ses','lib'):return f in('manifest.json','privacy.html','icon-192.png','icon-512.png','icon-maskable-512.png')
    if k[0]=='models':
        if len(k)==2:return k[1][:-4] not in LITE
        return k[1] not in('n','p') and not(k[1]=='w' and re.match(r'(bow\d|s_bow)\.',k[2]))
    return True
new={P+'index.html':h.encode()}
for d,_,fs in os.walk(live):
    for f in fs:
        r=os.path.relpath(os.path.join(d,f),live)
        if '.git' not in r.split('/')[0] and need(r):new[P+r]=open(os.path.join(d,f),'rb').read()
with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as zo:
    for e in zi.infolist():
        if e.filename.startswith('META-INF/') or (e.filename.startswith(P) and e.filename not in(P+'cordova.js',P+'cordova_plugins.js')):continue
        zo.writestr(e,m if e.filename.endswith('base/manifest/AndroidManifest.xml') else sm(e.filename,zi.read(e)),compress_type=e.compress_type)
    for k in sorted(new):zo.writestr(zipfile.ZipInfo(k,(2026,1,1,0,0,0)),sm(k,new[k]),compress_type=zipfile.ZIP_DEFLATED)
assert used==set(SM),set(SM)-used
print(out,round(os.path.getsize(out)/1e6),'MB',ver,code,'reklam:','GERCEK' if ads else 'TEST')
