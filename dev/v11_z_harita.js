// ---- sadece deneme: harita seç / ışınlan ----
{
 const hb=document.createElement("div");hb.id="tpbtn";hb.textContent="🗺";document.body.appendChild(hb);
 const hp=document.createElement("div");hp.id="tppan";document.body.appendChild(hp);
 const spot=r=>{const g=MAP.regions.find(q=>q.r===r);if(!g)return null;
  let sx,sz;const pe=MAP.passes.find(p=>p.a===r-1);// bölümler kapalıyken geçidin hemen içine
  if(r>0&&SR[r]<3&&pe){const d={E:[1,0],W:[-1,0],S:[0,1],N:[0,-1]}[pe.dir];sx=Math.floor(pe.x+d[0]*4);sz=Math.floor(pe.z+d[1]*4);}else if(g.S){sx=g.S.x;sz=g.S.y+3;}else if(g.L){sx=Math.floor(g.L.x+g.L.F/2);sz=Math.floor(g.L.y+g.L.F+2);}else{sx=g.ox+(N>>1);sz=g.oz+(N>>1);}
  const ok=(x,z)=>x>g.ox+1&&x<g.ox+N-2&&z>g.oz+1&&z<g.oz+N-2&&walk(x,z)&&walk(x+1,z)&&walk(x-1,z)&&walk(x,z+1)&&walk(x,z-1);
  for(let d=0;d<30;d++)for(let a=-d;a<=d;a++)for(let b=-d;b<=d;b++){if(Math.max(Math.abs(a),Math.abs(b))!==d)continue;if(ok(sx+a,sz+b))return[sx+a+0.5,sz+b+0.5];}
  return[g.ox+N/2,g.oz+N/2];};
 function go(r){const s=spot(r);if(!s)return;P.x=s[0];P.z=s[1];P.spd=0;cam.x=P.x;cam.z=P.z;hp.classList.remove("show");vib(30);}
 function open(){hp.innerHTML=`<div class="tpi"><b>${__T("Harita Seç")}</b>${Array.from({length:ACTIVE_REGIONS},(_,r)=>`<u data-r="${r}">${r+1}. ${THEMES[r].name}</u>`).join("")}<u class="x">${__T("Kapat")}</u></div>`;
  hp.classList.add("show");hp.querySelectorAll("u[data-r]").forEach(el=>el.onclick=()=>go(+el.dataset.r));hp.querySelector(".x").onclick=()=>hp.classList.remove("show");}
 hb.addEventListener("pointerdown",e=>{e.stopPropagation();open();});
 hp.addEventListener("pointerdown",e=>{e.stopPropagation();if(e.target===hp)hp.classList.remove("show");});
 const css=document.createElement("style");css.textContent=`
 #tpbtn{position:fixed;left:10px;top:38%;z-index:9;width:44px;height:44px;border-radius:50%;background:linear-gradient(#c0392b,#7a1f14);border:2px solid #ffd35a;display:flex;align-items:center;justify-content:center;font-size:22px;box-shadow:0 3px 0 #3a0c02;cursor:pointer}
 #tppan{position:fixed;inset:0;z-index:40;display:none;align-items:center;justify-content:center;background:rgba(10,6,2,.6)}#tppan.show{display:flex}
 #tppan .tpi{width:min(300px,84vw);background:linear-gradient(#3a2614,#22160b);border:2px solid #a8742e;border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:7px;color:#fff}
 #tppan b{font-size:17px;text-align:center;color:#ffd35a;margin-bottom:3px}
 #tppan u{text-decoration:none;padding:10px;border-radius:10px;background:linear-gradient(#f0c35a,#c48a2c);color:#2a1708;font-weight:800;text-align:center;cursor:pointer}
 #tppan u.x{background:rgba(255,255,255,.12);color:#fff}`;document.head.appendChild(css);
 window.__TP=go;window.__TPpos=()=>[P.x,P.z];
}
