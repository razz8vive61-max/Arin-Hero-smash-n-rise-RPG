// ================= v13: kare kare (flipbook) efektler — Unity Labs VFX görüntü dizileri (CC0) =================
// fb: uçan ateş topu (8x8), ex1: patlama (5x5), ex2: büyük patlama (5x5), fl: alev (16x4)
const FLIP=(()=>{
 if(!SK.ok)return null;
 const SH={fb:{src:"tex/fx_fb.jpg",c:8,r:8,n:64,op:1},ex1:{src:"tex/fx_ex1.webp",c:5,r:5,n:25,op:0},ex2:{src:"tex/fx_ex2.webp",c:5,r:5,n:25,op:0},fl:{src:"tex/fx_fl.webp",c:16,r:4,n:64,op:0}};
 let Q=null;
 try{const p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,`attribute vec3 aP;attribute vec4 aU;attribute vec4 aC;uniform mat4 uVP;varying vec4 vU;varying vec4 vC;void main(){vU=aU;vC=aC;gl_Position=uVP*vec4(aP,1.0);}`));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,HP+`varying vec4 vU;varying vec4 vC;uniform sampler2D uTex;uniform float uOp;void main(){vec4 t=texture2D(uTex,vU.xy);float a=uOp>0.5?smoothstep(0.02,0.5,max(t.r,max(t.g,t.b))):t.a;vec3 c=t.rgb;float l=dot(c,vec3(0.3,0.59,0.11));c=mix(c,vC.rgb*(0.25+l*1.9),vU.w);gl_FragColor=vec4(c*a*vC.a,a*vC.a*(1.0-vU.z));}`));
  ["aP","aU","aC"].forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
  Q={p,vp:gl.getUniformLocation(p,"uVP"),t:gl.getUniformLocation(p,"uTex"),op:gl.getUniformLocation(p,"uOp")};
  for(const k in SH){const s=SH[k];const im=new Image();im.onload=()=>{try{s.tex=gl.createTexture();gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,s.tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   gl.bindTexture(gl.TEXTURE_2D,null);gl.activeTexture(gl.TEXTURE0);s.ok=1;}catch(e){console.warn("flip",e);}};im.src=s.src;}
 }catch(e){console.warn("flip",e);return null;}
 const L=[],vb=gl.createBuffer(),MX=160,D=new Float32Array(MX*66);let E,F,R,U;
 // o: {s, x,y,z | ref, size, life, loop(fps), m:"bb"|"up"|"gr", add, tint:[r,g,b], ta, al, dl, f0,f1 (kare aralığı), sy}
 function add(o){if(L.length<MX)L.push(Object.assign({t:0,al:1,add:0,ta:0,tint:[1,1,1],m:"bb",dl:0},o));}
 function upd(dt){for(let i=L.length-1;i>=0;i--){const p=L[i];if(p.dl>0){p.dl-=dt;continue;}p.t+=dt;if(p.ref?(p.ref.gone||p.t>(p.life||9)):p.t>=p.life)L.splice(i,1);}}
 function quad(B,n,c,X,Y,cell,S,p,al){const u0=(cell%S.c)/S.c,u1=u0+1/S.c,v0=Math.floor(cell/S.c)/S.r,v1=v0+1/S.r;let o=n*66;const tc=p.tint;
  for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){B[o]=c[0]+X[0]*a+Y[0]*b;B[o+1]=c[1]+X[1]*a+Y[1]*b;B[o+2]=c[2]+X[2]*a+Y[2]*b;B[o+3]=a<0?u0:u1;B[o+4]=b<0?v1:v0;B[o+5]=p.add;B[o+6]=p.ta;B[o+7]=tc[0];B[o+8]=tc[1];B[o+9]=tc[2];B[o+10]=al;o+=11;}}
 function draw(){if(!L.length||invOpen||!MAP)return;E=eye;F=nrm([tgt[0]-E[0],tgt[1]-E[1],tgt[2]-E[2]]);R=nrm([-F[2],0,F[0]]);U=[R[1]*F[2]-R[2]*F[1],R[2]*F[0]-R[0]*F[2],R[0]*F[1]-R[1]*F[0]];
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.useProgram(Q.p);gl.uniformMatrix4fv(Q.vp,false,VP);gl.activeTexture(gl.TEXTURE3);gl.uniform1i(Q.t,3);gl.bindBuffer(gl.ARRAY_BUFFER,vb);for(let i=0;i<3;i++)gl.enableVertexAttribArray(i);
  for(const k in SH){const S=SH[k];if(!S.ok)continue;let n=0;
   for(const p of L){if(p.s!==k||p.dl>0)continue;const q=p.life?Math.min(1,p.t/p.life):0,f0=p.f0||0,f1=p.f1===undefined?S.n-1:p.f1;
    const cell=p.loop?f0+Math.floor(p.t*p.loop+(p.ph||0))%(f1-f0+1):Math.min(f1,f0+Math.floor(q*(f1-f0+1)));
    const al=p.al*(p.fo?Math.min(1,(1-q)/p.fo):1)*(p.fi?Math.min(1,q/p.fi):1);if(al<=0.003)continue;
    const x=p.ref?p.ref.x:p.x,y=p.ref?p.ref.y:p.y,z=p.ref?p.ref.z:p.z,s=p.size*(p.g?1+p.g*q:1);
    if(p.m==="up"){const l=Math.hypot(R[0],R[2])||1,h=s*(p.sy||2);quad(D,n,[x-F[0]*0.25,y+h/2,z-F[2]*0.25],[R[0]/l*s,0,R[2]/l*s],[0,h/2,0],cell,S,p,al);}
    else if(p.m==="gr"){const a=Math.cos(p.rot||0),b=Math.sin(p.rot||0);quad(D,n,[x,y,z],[a*s,0,b*s],[b*s,0,-a*s],cell,S,p,al);}
    else{const pl=p.pl===undefined?0.6:p.pl,a=Math.cos(p.rot||0),b=Math.sin(p.rot||0);quad(D,n,[x-F[0]*pl,y-F[1]*pl,z-F[2]*pl],[(R[0]*a+U[0]*b)*s,(R[1]*a+U[1]*b)*s,(R[2]*a+U[2]*b)*s],[(U[0]*a-R[0]*b)*s,(U[1]*a-R[1]*b)*s,(U[2]*a-R[2]*b)*s],cell,S,p,al);}
    if(++n>=MX)break;}
   if(!n)continue;gl.bindTexture(gl.TEXTURE_2D,S.tex);gl.uniform1f(Q.op,S.op);gl.bufferData(gl.ARRAY_BUFFER,D.subarray(0,n*66),gl.DYNAMIC_DRAW);
   gl.vertexAttribPointer(0,3,gl.FLOAT,false,44,0);gl.vertexAttribPointer(1,4,gl.FLOAT,false,44,12);gl.vertexAttribPointer(2,4,gl.FLOAT,false,44,28);gl.drawArrays(gl.TRIANGLES,0,n*6);}
  for(let i=0;i<3;i++)gl.disableVertexAttribArray(i);gl.bindTexture(gl.TEXTURE_2D,null);gl.activeTexture(gl.TEXTURE0);gl.depthMask(true);gl.disable(gl.BLEND);gl.useProgram(MAIN.p);}
 return{add,upd,draw,get ok(){return SH.fb.ok&&SH.ex1.ok;},L};
})();
window.FLIP=FLIP;
if(FLIP){SK.drawMain=(o=>function(s,ov){o(s,ov);if(!ov)try{FLIP.draw();}catch(e){if(!FLIP.er){FLIP.er=1;console.warn("flip",e);}}})(SK.drawMain);
 updFX=(o=>function(dt){o(dt);FLIP.upd(dt);})(updFX);}
// tier rengi: 0-2 doğal ateş, üstü renge boyanır
const flTint=t=>{const c=AFBC[Math.max(0,Math.min(6,t|0))].split(",").map(v=>+v/255);return{tint:c,ta:t>=3?0.85:0};};
const flOn=()=>FLIP&&!FLIP.er&&FLIP.ok;
// ---- ateş topu: uçarken kare kare dönen alev ----
fbBoom=(o=>function(x,z,c,R,m){if(!flOn())return o(x,z,c,R,m);const big=m>1.6,tt=flTint(WEAP.tier);
 FLIP.add(Object.assign({s:big?"ex2":"ex1",x,y:0.9*Math.min(m,1.6),z,size:R*(big?0.87:1.0),life:big?0.75:0.45,add:big?0.45:0.6,fo:0.45,f0:big?2:0,f1:big?13:8,pl:0.9,al:big?0.85:1},tt));
 if(!big){spr(KC.core,x,0.8,z,0.3,0.8*m,0.14,{col:"255,250,230",kp:1});spr(KC.ring,x,0.06,z,0.3,R*1.1,0.36,{m:"gr",col:c,kp:1});spr(KC.dirt,x,0.04,z,R*0.7,R*0.9,2.6,{m:"gr",col:"30,18,12",op:1,a:0.55,h:0.7,rot:Math.random()*6});if(typeof fxSparks==="function")fxSparks(x,0.7,z,m>1?8:4,c,5*m);}
 else{spr(KC.ring,x,0.06,z,0.4,R*1.2,0.4,{m:"gr",col:"255,170,90",kp:1});if(typeof fxSparks==="function")fxSparks(x,0.7,z,8,"255,170,90",6);}})(fbBoom);
staffStrike=(o=>function(){const n=AFB.list.length;o();if(!flOn())return;const f=AFB.list[AFB.list.length-1];if(!f||AFB.list.length===n)return;const tt=flTint(f.tier);
 FLIP.add(Object.assign({s:"fb",ref:f,size:f.sz*1.35,loop:40,ph:Math.random()*64,add:1,life:2,pl:0.4},tt));f.flip=1;})(staffStrike);
metGo=(o=>function(tg){const n=AFB.list.length;o(tg);if(!flOn())return;const f=AFB.list[AFB.list.length-1];if(!f||!f.met)return;
 FLIP.add({s:"fb",ref:f,size:1.5,loop:36,add:1,life:3,pl:0.3,tint:[1,0.55,0.2],ta:0.3});})(metGo);
metImpact=(o=>function(f){o(f);if(!flOn())return;const x=f.tx,z=f.tz;
 for(let k=0;k<4;k++){const a=k/4*6.283+Math.random()*0.5,r=0.7+Math.random()*1.3;FLIP.add({s:"fl",x:x+Math.cos(a)*r,y:0,z:z+Math.sin(a)*r,m:"up",sy:1.9,size:0.42+Math.random()*0.2,loop:30,ph:Math.random()*64,life:0.8+Math.random()*0.4,fo:0.4,fi:0.08,add:0.45,dl:0.08+k*0.05});}})(metImpact);
// uçarken eski parlak iz azaltılır (yeni alev zaten görünüyor), patlama ve meteor yerine kare kare animasyon
updFX=(o=>function(dt){const L=AFB.list,keep=[];if(flOn())for(const f of L)if(f.flip||f.met){keep.push(f);}
 o(dt);for(const f of keep)if(!AFB.list.includes(f))f.gone=1;})(updFX);
