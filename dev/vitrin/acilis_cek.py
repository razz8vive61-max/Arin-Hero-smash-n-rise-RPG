import subprocess,time,json
from playwright.sync_api import sync_playwright
W='/home/claude/w/rig/kart_'
s=subprocess.Popen(['python3','/home/claude/w/rsrv.py','8190','/home/claude/arin-hero-smash-n-rise-rpg'],stdout=-3,stderr=-3);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);pg=b.new_context(viewport=dict(width=780,height=420),device_scale_factor=2,service_workers='block').new_page()
    pg.route('**/*googleapis.com/**',lambda q:q.abort());pg.route('**/*gstatic.com/**',lambda q:q.abort());pg.on('pageerror',lambda e:print('ERR',str(e)[:300]))
    src=open('/home/claude/arin-hero-smash-n-rise-rpg/deneme.html',encoding='utf8').read().replace(' window.__kule=',' window.__ev=s=>eval(s);window.__kule=')
    src=src.replace('w=Math.min(W,340),h=Math.min(H,640)','w=Math.min(W,680),h=Math.min(H,1280)').replace('Math.round(w*1.6)','Math.round(w*2)').replace('Math.round(h*1.6)','Math.round(h*2)')
    pg.route('**/deneme.html*',lambda q:q.fulfill(body=src,content_type='text/html; charset=utf-8'))
    ev=lambda j,a=None:pg.evaluate("([j,a])=>__ev('('+j+')')(a)",[j,a])
    pg.goto('http://localhost:8190/deneme.html?dbg',wait_until='domcontentloaded');pg.wait_for_function('window.__inler&&window.__v12&&__v12.E.length',timeout=120000);time.sleep(4)
    print(ev("()=>JSON.stringify([0,1,2,3,4].map(r=>{const g=MAP.regions[r];return [g.ox,g.oz,g.gate||g.boss||null,Object.keys(g)]}))"))
    ev("""()=>{const c=document.createElement('style');c.textContent='body>*:not(#gl){display:none!important}#gl{display:block!important}';document.head.appendChild(c);
      SETS.q=2;window.CAMX=null;const cv=computeVP;computeVP=function(){cv();const c=window.CAMX;if(!c)return;tgt=c.t;eye=c.e;VP=M4.mul(M4.persp(c.f,innerWidth/innerHeight,0.5,140),M4.look(eye,tgt,[0,1,0]));};
      setInterval(()=>{PL.inv=99;PL.target=null;ENEMIES.length=0;SHAKE=0},30);fpsSkip=()=>false;}""")
    import sys;exec(open('/home/claude/w/kart_is.py').read())
    b.close()
finally:s.kill()
