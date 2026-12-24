"""Ayri kurulan TEST uygulamasi: test_apk.py ESKI_TEST.apk YENI.aab CIKTI_ham.apk (imzasiz, hizali)"""
import zipfile,os,re,struct,sys
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'simge'));from yap import simgeler,acilis
z=zipfile.ZipFile(sys.argv[1]);b=zipfile.ZipFile(sys.argv[2]);SM=simgeler();P='assets/public/';ST={'png','jpg','webp','mp3','ogg','mp4','m4a','wav','arsc','so'};used=set()
out=open(sys.argv[3],'wb');zo=zipfile.ZipFile(out,'w')
def put(n,d,ct):
    if n in SM:d=SM[n];used.add(n)
    elif n.startswith('res/') and n.endswith('/splash.png'):d=acilis(d)
    i=zipfile.ZipInfo(n,(2026,1,1,0,0,0));i.compress_type=ct;i.external_attr=0o644<<16
    if ct==0:
        al=16384 if n.endswith('.so') else 4;off=out.tell()+30+len(n.encode());pad=(-(off+6))%al
        i.extra=struct.pack('<HHH',0xD935,2+pad,al)+b'\0'*pad
    zo.writestr(i,d)
for e in z.infolist():
    if e.filename.startswith(P) or re.match(r'META-INF/([^/]+\.(SF|RSA|DSA|EC)|MANIFEST\.MF)$',e.filename):continue
    put(e.filename,z.read(e),e.compress_type)
for e in b.infolist():
    n=e.filename
    if not n.startswith('base/'+P):continue
    d=b.read(e)
    if n.endswith('public/index.html'):d,k=re.subn(rb'__ARIN_VC=\d+',b'__ARIN_VC=0',d);assert k==1
    put(n[5:],d,0 if n.rsplit('.',1)[-1].lower() in ST else 8)
zo.close();out.close();assert used==set(SM),set(SM)-used;print('simge',len(used))
