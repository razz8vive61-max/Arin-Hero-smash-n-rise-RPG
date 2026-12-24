// ================= v12: vuruş ve yetenek efektleri — Kenney "Particle Pack" (CC0) görselleri, 3D sahnenin içinde =================
// Oyunun FX listesi aynı kalır; çizimi 2D katmandan buraya taşındı. Görsel yüklenmezse eski çizim sürer.
const KC={slash:0,twirl:1,arc:2,star:3,cross:4,glow:5,tw:6,dot:7,hit:8,hit2:9,burst:10,ring:11,ring2:12,wob:13,core:14,magic:15,rune:16,fire:17,fire2:18,jet:19,blaze:20,flame:21,wisp:22,smoke:23,smoke2:24,dust:25,dirt:26,el:27,el2:28,bolt:29,streak:30,gem:31};
const KFX=(()=>{
 if(!SK.ok)return null;let Q=null,tex=null,ready=false;
 try{const p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,`attribute vec3 aP;attribute vec3 aU;attribute vec4 aC;uniform mat4 uVP;varying vec3 vU;varying vec4 vC;void main(){vU=aU;vC=aC;gl_Position=uVP*vec4(aP,1.0);}`));
  // aU.z: 0..1 = ışık (1'e yaklaştıkça altını örter: duman, toprak)
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,HP+`varying vec3 vU;varying vec4 vC;uniform sampler2D uTex;void main(){float m=texture2D(uTex,vU.xy).r;float a=m*vC.a;vec3 c=vC.rgb*a+vec3(1.0)*smoothstep(0.62,1.0,m)*0.55*min(vC.a,1.0)*(1.0-vU.z)+vec3(0.15,0.42,0.08)*smoothstep(0.3,0.85,m)*vU.z*(1.0-vU.z)*4.0*min(vC.a,1.0);gl_FragColor=vec4(c,min(1.0,a*mix(0.8,1.0,vU.z)));}`));
  ["aP","aU","aC"].forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
  Q={p,vp:gl.getUniformLocation(p,"uVP"),t:gl.getUniformLocation(p,"uTex")};
  const im=new Image();im.onload=()=>{try{tex=gl.createTexture();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,gl.LUMINANCE,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.bindTexture(gl.TEXTURE_2D,null);gl.activeTexture(gl.TEXTURE0);ready=true;}catch(e){console.warn("kfx",e);}};im.src="tex/efekt.jpg";
 }catch(e){console.warn("kfx",e);return null;}
 const vb=gl.createBuffer(),MX=760,D=new Float32Array(MX*60);let n=0,E,R,U,F;
 const cc={},rgb=s=>cc[s]||(cc[s]=s.split(",").map(v=>+v/255)),add=(a,b,k)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];
 const PAD=0.012;
 // dört köşe: c merkez, X/Y yarı eksenler (doku sağ / yukarı)
 function quad(c,X,Y,cell,col,al,op=0){if(n>=MX||al<=0.004)return;const u0=(cell%8+PAD)/8,u1=(cell%8+1-PAD)/8,v0=((cell>>3)+PAD)/4,v1=((cell>>3)+1-PAD)/4;let o=n*60;
  for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){D[o]=c[0]+X[0]*a+Y[0]*b;D[o+1]=c[1]+X[1]*a+Y[1]*b;D[o+2]=c[2]+X[2]*a+Y[2]*b;D[o+3]=a<0?u0:u1;D[o+4]=b<0?v1:v0;D[o+5]=op;D[o+6]=col[0];D[o+7]=col[1];D[o+8]=col[2];D[o+9]=al;o+=10;}n++;}
 // kameraya dönük; pull: kameraya doğru çek (modelin içinde kalmasın)
 function bb(x,y,z,s,cell,col,al,rot=0,op=0,sy=1,pull=0.7){const c=[x-F[0]*pull,y-F[1]*pull,z-F[2]*pull],a=Math.cos(rot),b=Math.sin(rot);quad(c,[(R[0]*a+U[0]*b)*s,(R[1]*a+U[1]*b)*s,(R[2]*a+U[2]*b)*s],[(U[0]*a-R[0]*b)*s*sy,(U[1]*a-R[1]*b)*s*sy,(U[2]*a-R[2]*b)*s*sy],cell,col,al,op);}
 // yere yatık; rot: dokunun sağ ekseni +x'ten rot kadar döner
 function gr(x,y,z,s,cell,col,al,rot=0,op=0,flip=1){const a=Math.cos(rot),b=Math.sin(rot);quad([x,y,z],[a*s,0,b*s],[b*s*flip,0,-a*s*flip],cell,col,al,op);}
 // dik: tabanı yerde, genişliği kameraya döner
 function up(x,y,z,w,h,cell,col,al,op=0,pull=0.25){const l=Math.hypot(R[0],R[2])||1;quad([x-F[0]*pull,y+h/2,z-F[2]*pull],[R[0]/l*w,0,R[2]/l*w],[0,h/2,0],cell,col,al,op);}
 // iki nokta arası şerit (doku boyuna)
 function seg(a,b,w,cell,col,al,op=0){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],m=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2];let s=[d[1]*F[2]-d[2]*F[1],d[2]*F[0]-d[0]*F[2],d[0]*F[1]-d[1]*F[0]];const l=Math.hypot(s[0],s[1],s[2]);if(l<1e-4)return;quad(m,[s[0]/l*w,s[1]/l*w,s[2]/l*w],[d[0]/2,d[1]/2,d[2]/2],cell,col,al,op);}
 // düz renkli dört köşe (dokunun dolu noktası): çizgi film şekilleri için
 function poly(a,b,c,d,col,al){if(n>=MX||al<=0.004)return;const u=(KC.dot%8+0.5)/8,v=((KC.dot>>3)+0.5)/4;let o=n*60;for(const p of[a,b,c,a,c,d]){D[o]=p[0];D[o+1]=p[1];D[o+2]=p[2];D[o+3]=u;D[o+4]=v;D[o+5]=1;D[o+6]=col[0];D[o+7]=col[1];D[o+8]=col[2];D[o+9]=al;o+=10;}n++;}
 const GX={poly,bb,gr,up,seg,get R(){return R;},get U(){return U;},get F(){return F;}};
 const eo=q=>1-Math.pow(1-q,3),fd=(q,k=0.45)=>q<k?1:Math.max(0,1-(q-k)/(1-k));
 const WARM=[1,0.6,0.16],WH=[1,0.93,0.72];
 function one(p,now){const q=p.t/p.life,k=p.k;if(p.yv){if(!(p.dl>0)&&q<=1&&window.YVF[k])window.YVF[k](p,q,GX);return;}const c=p.col?rgb(p.col):WARM;
  if(k==="sp"){if(p.dl>0)return;const s=p.s0+(p.s1-p.s0)*eo(q),al=(p.a||1)*Math.min(1,q*(p.fi||12))*fd(q,p.h||0.35),rot=(p.rot||0)+(p.vr||0)*p.t,y=p.y+(p.vy||0)*p.t,sa=p.sa?p.sa*p.t+p.x:0,x=(p.sa?Math.cos(sa)*p.z:p.x+(p.vx||0)*p.t)+(p.fo?P.x:0),z=(p.sa?Math.sin(sa)*p.z:p.z+(p.vz||0)*p.t)+(p.fo?P.z:0);
   if(p.m==="gr")gr(x,y,z,s,p.c,c,al,rot,p.op||0,p.fl||1);else if(p.m==="up")up(x,y,z,s,s*(p.sy||2),p.c,c,al,p.op||0);else bb(x,y,z,s,p.c,c,al,rot,p.op||0,p.sy||1,p.pl===undefined?0.7:p.pl);return;}
  if(k==="soul"){if(p.dl>0)return;// ruh: önce yükselir, sonra kıvrılarak Arin'e akar
   const at=u=>{u=Math.max(0,u);const w=Math.max(0,(u-0.28)/0.72),m=w*w*(3-2*w),s=Math.sin(u*9+p.ph)*0.38*(1-m);return[p.x+(P.x-p.x)*m+Math.cos(p.ph)*s,p.y+Math.min(1,u/0.35)*0.95*(1-m)+(1.0-p.y)*m,p.z+(P.z-p.z)*m+Math.sin(p.ph)*s];};
   const al=Math.min(1,q*7),h=at(q);for(let j=1;j<7;j++){const A=at(q-j*0.022),B=at(q-(j-1)*0.022);seg(A,B,0.34*p.s*(1-j/8),KC.streak,c,al*(1-j/7.5)*1.4);}bb(h[0],h[1],h[2],0.46*p.s,KC.glow,c,al*1.3);bb(h[0],h[1],h[2],0.2*p.s,KC.tw,WH,al,now*4);if(q>0.9)bb(P.x,1,P.z,0.7*(q-0.9)*10,KC.ring,c,(1-q)*8);return;}
  if(k==="spark"){const v=0.05;seg([p.x-p.vx*v,p.y-p.vy*v,p.z-p.vz*v],[p.x,p.y,p.z],0.055+0.02*(1-q),KC.streak,c,(1-q)*1.2);return;}
  if(k==="smoke"){bb(p.x,p.y,p.z,p.s*(1.1+q*2),p.s>0.35?KC.smoke:KC.smoke2,c,(1-q)*0.7*Math.min(1,q*8),p.s*20+q*0.5,1,1,0.2);return;}
  if(k==="flash"){const z=p.sz||1,s=(p.crit?1.25:0.8)*z,g=eo(Math.min(1,q*1.6)),h=p.col?c:WARM,a=1-q*q;
   bb(p.x,p.y,p.z,s*(0.45+0.75*g),p.crit?KC.hit2:KC.hit,h,a*1.15,p.x*9);bb(p.x,p.y,p.z,s*(1.5-0.6*q),p.crit?KC.cross:KC.star,WH,a,p.crit?0:0.4+p.z,0,1,0.8);if(p.crit){bb(p.x,p.y,p.z,s*(0.5+1.5*g),KC.ring,h,(1-q)*0.8,0,0,1,0.75);bb(p.x,p.y,p.z,s*0.75,KC.glow,WH,a*0.8,0,0,1,0.85);}return;}
  if(k==="ring"){const r=p.r0+(p.r1-p.r0)*eo(q),big=p.r1>2.2,y=Math.max(0.07,p.y);gr(p.x,y,p.z,r/(big?0.74:0.6),big?KC.ring2:KC.ring,c,(1-q)*(1-q)*(big?0.6:0.75));return;}
  if(k==="slash"){const rr=p.R||1.05,sw=p.sw||2.2,sp=sw>5,col=p.col?c:p.dark?[0.65,0.28,0.9]:[0.8,0.88,1],a=(1-q*q)*1.15*(p.al||1),g=Math.min(1,q*2.2);// yay: dokunun orta yönü hafif yukarı bakar
   const base=-(p.yaw)+Math.PI/2+0.22,r0=base+(sp?g*6.6:(g-0.5)*sw*0.75),t=Math.min(p.y,sp?0.3:0.5);
   gr(p.x,t,p.z,rr/0.8,KC.twirl,col,a,r0,0,1);if(!p.al)gr(p.x,t+0.05,p.z,rr/0.86,KC.arc,col,a*0.75,r0-0.45,0,1);if(sp)gr(p.x,t+0.02,p.z,rr/0.8,KC.twirl,col,a*0.9,r0+Math.PI,0,1);
   const e=r0+0.75;if(q<0.6&&!p.al)bb(p.x+Math.cos(e)*rr*0.95,t,p.z+Math.sin(e)*rr*0.95,0.34,KC.star,WH,a*0.8,0.3);return;}
  if(k==="thrust"){const L=(p.L||(p.short?0.95:1.7)),g=Math.min(1,q*2.6),sx=Math.sin(p.yaw),cz=Math.cos(p.yaw),a=[p.x+sx*0.25*g,p.y,p.z+cz*0.25*g],b=[p.x+sx*(0.3+L*g),p.y,p.z+cz*(0.3+L*g)],col=p.col?c:WH,al=1-q*q;seg(a,b,0.42,KC.streak,col,al*1.2);seg(a,b,0.16,KC.streak,WH,al);bb(b[0],b[1],b[2],p.short?0.42:0.6,KC.star,col,al,0.5);return;}
  if(k==="wave"){const d=0.3+p.len*Math.min(1,q*1.6),x=p.x+p.dx*d,z=p.z+p.dz*d,r=Math.atan2(p.dz,p.dx)-Math.PI/2,s=1.5+q*1.3,a=(1-q)*1.2;gr(x,0.35,z,s,KC.slash,c,a,r);gr(x-p.dx*0.3,0.2,z-p.dz*0.3,s*0.9,KC.slash,c,a*0.6,r);return;}
  if(k==="spike"){const h=p.h*Math.min(1,q*5)*1.9,a=q>0.5?(1-q)/0.5:1;up(p.x,0,p.z,p.h*0.55,h,KC.blaze,c,a);up(p.x,0.02,p.z,p.h*0.3,h*0.8,KC.jet,WH,a*0.5);return;}
  if(k==="seal"){const s=p.r*Math.min(1,q*4),a=(q<0.5?1:(1-q)/0.5)*(p.r>2.6?0.55:0.85),b=p.col?c:[0.35,0.5,1];gr(p.x,0.08,p.z,s/0.6,KC.ring,b,a*0.6);gr(p.x,0.09,p.z,s/0.88,KC.rune,[1,0.78,0.3],a,now*0.9);return;}
  if(k==="pillar"){const w=p.r*(q<0.2?q/0.2:1)*(1-q*0.4),a=q<0.6?1:(1-q)/0.4,g=p.col?c:[1,0.78,0.34];up(p.x,0,p.z,w*1.7,13,KC.streak,g,a*0.95);up(p.x,0,p.z,w*0.7,13,KC.streak,WH,a*0.9);up(p.x,0,p.z,w*1.9,w*3.4,KC.jet,g,a*0.9);gr(p.x,0.09,p.z,w*2.6,KC.wob,g,a*0.9,now*2);bb(p.x,0.7,p.z,w*1.5,KC.glow,WH,a*0.6);return;}
  if(k==="beam"){const a=[p.x+p.ux*0.5,1,p.z+p.uz*0.5],b=[p.x+p.ux*p.L,1,p.z+p.uz*p.L],al=1-q*q,w=0.95*(q<0.12?q/0.12:1)*(1-q*0.5);seg([a[0]-p.ux*1.4,1,a[2]-p.uz*1.4],[b[0]+p.ux*1.4,1,b[2]+p.uz*1.4],w,KC.streak,[1,0.74,0.3],al*1.3);seg(a,b,w*0.4,KC.streak,WH,al);for(let j=0;j<3;j++){const u=j/3,v=(j+1)/3;seg([a[0]+(b[0]-a[0])*u,1,a[2]+(b[2]-a[2])*u],[a[0]+(b[0]-a[0])*v,1,a[2]+(b[2]-a[2])*v],0.55,KC.bolt,[1,0.82,0.45],al*0.8);}bb(a[0],1,a[2],1.1,KC.cross,WH,al);return;}
  if(k==="dash"){const al=1-q;for(let j=1;j<p.pts.length;j++){const a=p.pts[j-1],b=p.pts[j],A=[a[0],1,a[1]],B=[b[0],1,b[1]];seg(A,B,0.7,KC.bolt,[1,0.8,0.36],al*1.2);seg(A,B,0.4,KC.streak,WH,al);bb(B[0],1,B[2],0.8,KC.cross,[1,0.85,0.45],al,j);}return;}
 }
 // silah izi: uçtan tabana yumuşayan şerit
 function trail(T,col,now,keep,W){const c=KC.dot,u0=(c%8+0.5)/8,u1=(c%8+0.96)/8,v=((c>>3)+0.5)/4,px=P.x,pz=P.z;
  // iki kare arası büyük açı: oyuncunun çevresinde yay olarak böl (köşe görünmesin)
  const pol=a=>[Math.atan2(a[2]-pz,a[0]-px),Math.hypot(a[0]-px,a[2]-pz),a[1]],mix=(a,b,u)=>{let d=b[0]-a[0];d-=Math.round(d/6.2832)*6.2832;const g=a[0]+d*u,r=a[1]+(b[1]-a[1])*u;return[px+Math.cos(g)*r,a[2]+(b[2]-a[2])*u,pz+Math.sin(g)*r];};
  for(let k=1;k<T.length;k++){const p=T[k-1],q=T[k];if(now-q.t>keep)continue;const pa=pol(p.a),qa=pol(q.a),pb=pol(p.b),qb=pol(q.b);let d=Math.abs(qa[0]-pa[0]);if(d>3.1416)d=6.2832-d;const N=Math.max(1,Math.min(6,Math.ceil(d/0.16)));let A=p.a,B=p.b;
   for(let z=1;z<=N;z++){if(n>=MX)return;const w=z/N,C=z===N?q.a:mix(pa,qa,w),E2=z===N?q.b:mix(pb,qb,w),f=y=>Math.max(0,1-(now-(p.t+(q.t-p.t)*y))/keep),f0=f((z-1)/N),f1=f(w),op=0;let o=n*60;
    for(const[P0,u,al]of[[A,u0,f0],[C,u0,f1],[E2,u1,f1],[A,u0,f0],[E2,u1,f1],[B,u1,f0]]){D[o]=P0[0];D[o+1]=P0[1];D[o+2]=P0[2];D[o+3]=u;D[o+4]=v;D[o+5]=op;D[o+6]=col[0];D[o+7]=col[1];D[o+8]=col[2];D[o+9]=al*al*W;o+=10;}n++;A=C;B=E2;}}}
 function draw(){if(!ready||invOpen||!MAP)return;const now=performance.now()/1000;E=eye;F=nrm([tgt[0]-E[0],tgt[1]-E[1],tgt[2]-E[2]]);R=nrm([-F[2],0,F[0]]);U=[R[1]*F[2]-R[2]*F[1],R[2]*F[0]-R[0]*F[2],R[0]*F[1]-R[1]*F[0]];n=0;
  const t=WEAP.tier,keep=0.2+t*0.03,hi=SETS.q>0;
  // koyu/örten olanlar önce, ışıklar üstte
  for(const p of FX)if((p.op||p.k==="smoke")&&!p.yv||p.k==="catlak"||p.k==="sok"||p.k==="toz")one(p,now);
  if((P.atk>0||VFX.tr[0].length)&&!(YZG&&(EQ==="sword"||EQ==="hammer")))trail(VFX.tr[0],rgb(vfxCol(0)),now,keep,0.8+t*0.06);if(EQ==="dagger")trail(VFX.tr[1],rgb(vfxCol(1)),now,keep,0.8+t*0.06);
  for(const p of FX)if(!p.op&&p.k!=="smoke"&&p.k!=="chunk"||p.yv&&p.k!=="catlak"&&p.k!=="sok"&&p.k!=="toz")one(p,now);
  if(HASW()&&PL.dead<=0){const c=rgb(vfxCol(0));if(EQ==="staff"&&VFX.orb)bb(VFX.orb[0],VFX.orb[1],VFX.orb[2],0.2+t*0.02,KC.glow,c,0.75,0,0,1,0.1);else if(t>=4&&EQ!=="bow")for(let i=0;i<(EQ==="dagger"?2:1);i++){const p=VFX.tip[i];if(p)bb(p[0],p[1],p[2],0.2+t*0.015,KC.glow,rgb(vfxCol(i)),0.4+0.1*Math.sin(now*4),0,0,1,0.1);}else if(t>=4&&P.bowW)bb(P.bowW[0],P.bowW[1],P.bowW[2],0.5,KC.glow,c,0.35,0,0,1,0.1);}
  for(const e of ENEMIES){if(!(e.elite||e.boss||e.tg||e.mid)||e.state==="dead"||e.rise>0||Math.hypot(e.x-cam.x,e.z-cam.z)>18)continue;const sc=e.sc||1,r=e.boss?0.5*sc:e.mid?1.5:e.tg?0.48*sc:0.52*sc,c=e.boss||e.mid?[1,0.28,0.16]:e.tg?[0.75,0.4,1]:[1,0.72,0.2];gr(e.x,0.06,e.z,r/0.6,KC.ring,c,0.55+0.15*Math.sin(now*3),0,0.4);}
  // gökten inen ışık (asa bitirişi): renkli şimşek
  for(const b of VFX.bm){const c=rgb(vfxCol(0)),al=Math.max(0,1-Math.max(0,b.t-0.3)/0.45),f=Math.min(1,b.t/0.1),j=Math.floor(now*22);for(let k=0;k<3;k++){const h=3.1,y0=k*h+(1-f)*9;up(b.x+(k?Math.sin(j*3+k)*0.1:0),y0,b.z,(j+k)%2?0.95:-0.95,h,KC.bolt,c,al*1.3,0,0.4);}
   up(b.x,0,b.z,0.9,10,KC.streak,c,al*0.7);if(b.hit){gr(b.x,0.1,b.z,1.9,KC.el,c,al*1.3,j*0.7);gr(b.x,0.11,b.z,2.2,KC.wob,c,al*0.8,now*3);bb(b.x,0.6,b.z,1.5,KC.cross,WH,al);}}
  // oklar
  for(const a of ARROWS){if(a.rain&&a.delay>0)continue;const c=rgb(ARROW_RGB[a.tier]),T=a.trail;if(T.length>1){const s=T[0],e=[a.x,a.y,a.z];seg(s,e,0.16+a.tier*0.035,KC.streak,c,0.9);}bb(a.x,a.y,a.z,0.26+a.tier*0.05,a.tier>=4?KC.star:KC.dot,c,0.9,now*4);}
  // yanan / kanayan düşmanlar
  for(const e of ENEMIES){if(!e.burn||e.state==="dead"||Math.hypot(e.x-cam.x,e.z-cam.z)>14)continue;const bl=e.burn.kind==="bleed",h=ETYPE[e.t].r;if(bl)continue;for(let k=0;k<(hi?3:1);k++){const f=now*2.6+k*0.37+e.seed,u=f%1,s=Math.floor(f);bb(e.x+Math.sin(s*7+k*2)*h*0.7,0.35+u*0.9,e.z+Math.cos(s*5+k)*h*0.4,0.42*(1-u*0.5),(s+k)%2?KC.flame:KC.fire,[1,0.4,0.06],Math.sin(u*3.14)*1.3,Math.sin(s)*0.3,0.75);}}
  // koruyucunun vuracağı yer: kırmızı mühür dolunca darbe iner
  for(const e of ENEMIES){if(!e.aim||!(e.atk>0)||e.hitDone||e.state==="dead")continue;const A=e.aim,u=Math.min(1,e.atk/0.58),a=Math.min(1,u*6),bl=u>0.72?0.7+0.3*Math.sin(now*40):1,c=e.tg?[0.85,0.12,0.75]:[1,0.1,0.05],gy=0.1;
   gr(A.x,gy-0.02,A.z,A.r*1.5,KC.glow,[c[0]*0.75,c[1]*0.5,c[2]*0.5],a*0.75,0,0.85);gr(A.x,gy,A.z,A.r/0.6,KC.ring,c,a*1.2*bl,0,0.8);gr(A.x,gy+0.01,A.z,A.r/0.9,KC.rune,c,a*(0.45+0.55*u)*bl,now*0.6,0.75);gr(A.x,gy+0.02,A.z,Math.max(0.05,A.r*u)/0.6,KC.ring,[1,0.75,0.4],a*bl);
   if(A.s)for(let j=0;j<3;j++){const f=(now*1.6+j/3)%1;gr(e.x,gy+0.03,e.z,A.r*(1.15-f*0.8)/0.6,KC.ring,c,f*(1-f)*2.2*a);}bb(e.x,1.3*(e.sc||2)*0.5,e.z,0.5+u*0.9,KC.glow,c,u*0.8,0,0,1,1.4);}
  // yerde kalan mühür ve krater
  for(const z of ZONES){const a=Math.min(1,z.t*1.5),c=z.kind==="crater"?[1,0.5,0.14]:[0.35,0.5,1];gr(z.x,0.08,z.z,z.r/0.8,KC.wob,c,a*0.7,now);if(z.kind==="crater"){for(let k=0;k<5;k++){const f=now*1.8+k*0.31,u=f%1,s=Math.floor(f),an=s*2.4+k*1.26;up(z.x+Math.cos(an)*z.r*0.6,0,z.z+Math.sin(an)*z.r*0.6,0.5,1.4,k%2?KC.blaze:KC.fire,[1,0.4,0.06],a*1.3*Math.sin(u*3.14),0.75);}}else gr(z.x,0.09,z.z,z.r/0.88,KC.rune,[1,0.78,0.3],a*0.6,now*0.8);}
  if(!n)return;
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.useProgram(Q.p);gl.uniformMatrix4fv(Q.vp,false,VP);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(Q.t,2);
  gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,D.subarray(0,n*60),gl.DYNAMIC_DRAW);for(let i=0;i<3;i++)gl.enableVertexAttribArray(i);gl.vertexAttribPointer(0,3,gl.FLOAT,false,40,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,40,12);gl.vertexAttribPointer(2,4,gl.FLOAT,false,40,24);gl.drawArrays(gl.TRIANGLES,0,n*6);
  gl.activeTexture(gl.TEXTURE0);gl.depthMask(true);gl.disable(gl.BLEND);gl.useProgram(MAIN.p);}
 return{draw,get on(){return ready;},get n(){return n;}};
})();
if(KFX){
 SK.drawMain=(o=>function(s,ov){o(s,ov);if(!ov)try{KFX.draw();}catch(e){if(!KFX.er){KFX.er=1;console.warn("kfx",e);}}})(SK.drawMain);
 // eski 2D efekt katmanından yalnız taş parçaları kalır; gerisi (iz, parıltı, çatlak, mühür, halka) artık 3D sahnede tek kez çizilir
 const on=()=>KFX.on&&!KFX.er,swap=(f)=>{const a=FX,t=VFX.tr,b=VFX.bm,s=VFX.spin,c=VFX.cr,p=VFX.tip,o=VFX.orb;FX=a.filter(p=>p.k==="chunk");VFX.tr=[[],[]];VFX.bm=[];VFX.spin=0;VFX.cr=[];VFX.tip=[null,null];VFX.orb=null;try{f();}finally{FX=a;VFX.tr=t;VFX.bm=b;VFX.spin=s;VFX.cr=c;VFX.tip=p;VFX.orb=o;}};
 drawFX=(o=>function(){on()?swap(o):o();})(drawFX);
 drawZones=(o=>function(){if(!on())return o();const z=ZONES;ZONES=[];try{o();}finally{ZONES=z;}})(drawZones);
 drawArrowFX=(o=>function(){if(!on())o();})(drawArrowFX);weaponGlow=(o=>function(){if(!on())o();})(weaponGlow);drawSpecials=(o=>function(){if(!on())o();})(drawSpecials);
 updFX=(function(o){return function(dt){for(const p of FX)if((p.k==="sp"||p.k==="soul")&&p.dl>0){p.dl-=dt;p.t-=dt;}o(dt);};})(updFX);
}
// tek görsel parçacık: m "bb" kameraya, "gr" yere, "up" dikey
const spr=(c,x,y,z,s0,s1,life,o={})=>{if(FX.length<260)FX.push(Object.assign({k:"sp",c,x,y,z,s0,s1,t:0,life},o));};
// ---- her vuruş: kıvılcım silahın rengini alır, silah kademesiyle büyür ----
fxHit=(function(o){return function(e,crit){const i=FX.length;o(e,crit);const t=WEAP.tier,c=vfxCol(0);for(let k=i;k<FX.length;k++){const p=FX[k];if(p.k==="ring"&&(!crit||k>i+6)){p.r1=Math.min(p.r1,1.2);}if(p.k==="flash"){p.hit=1;p.sz=(crit?0.85:0.7)+t*0.05;p.life=crit?0.34:0.22;if(t>=1)p.col=c;}}
 if(crit){spr(KC.burst,e.x,1,e.z,0.5,1.5+t*0.1,0.4,{col:t>=1?c:"255,150,50",rot:Math.random()*6,kp:1});for(let k=0;k<3;k++){const a=Math.random()*6.283;spr(KC.tw,e.x+Math.cos(a)*0.4,1+Math.random()*0.5,e.z+Math.sin(a)*0.4,0.28,0.1,0.45,{kp:1,col:"255,225,130",vx:Math.cos(a)*2.2,vz:Math.sin(a)*2.2,vy:1.2});}}};})(fxHit);
// ---- silah başına ekler ----
const dustK=(x,z,s,c="190,160,115")=>{spr(KC.dust,x,0.12,z,s*0.35,s*1.15,0.65,{m:"gr",col:c,op:1,a:0.8,rot:Math.random()*6});spr(KC.dirt,x,0.45,z,s*0.3,s*0.75,0.5,{col:"120,92,62",op:1,a:1,vy:1.4,rot:Math.random()*6,pl:0.3});spr(KC.burst,x,0.06,z,s*0.8,s*0.85,1.5,{m:"gr",col:"34,24,16",op:1,a:0.6,h:0.5,rot:Math.random()*6});};
const fireK=(x,z,n,r,c="255,110,24")=>{for(let k=0;k<n;k++){const a=k/n*6.283+Math.random(),d=r*Math.sqrt(Math.random());spr(k%3?KC.blaze:KC.fire,x+Math.cos(a)*d,0,z+Math.sin(a)*d,0.45,0.75,0.45+Math.random()*0.3,{m:"up",sy:2.2,col:c,op:0.75,a:1.25,dl:Math.random()*0.12});}spr(KC.fire2,x,0.7,z,r*0.5,r*1.25,0.5,{col:c,op:0.6,rot:Math.random()*6});spr(KC.smoke,x,1.1,z,r*0.5,r*1.2,0.9,{col:"48,38,34",op:1,a:0.5,vy:1.1,dl:0.12,pl:0.1});};
const elK=(x,z,s,c,n=2)=>{for(let k=0;k<n;k++)spr(k%2?KC.el2:KC.el,x,k?0.9:0.1,z,s*0.8,s*(k?0.9:1.25),0.26+k*0.08,{m:k%2?"bb":"gr",col:c,rot:Math.random()*6,dl:k*0.05,a:1.2});};
const PUR="176,90,255",BLU="96,140,255",GLD="255,206,96";
const BIGH=()=>!!P.special||(cmbOn()&&cmbFin());
staffFX=(function(o){return function(t,cx,cz,dx,dz){o(t,cx,cz,dx,dz);const c=vfxCol(0);if(!BIGH()){spr(KC.el,cx,0.1,cz,0.5,0.95+t*0.05,0.24,{m:"gr",col:c,rot:Math.random()*6,kp:1});return;}
 spr(KC.gem,cx,0.9,cz,0.3,0.9+t*0.07,0.3,{col:c});elK(cx,cz,0.9+t*0.12,c,t>=3?3:2);
 if(t===1)for(let k=0;k<5;k++){const a=Math.atan2(dz,dx)+(k-2)*0.42;fireK(P.x+Math.cos(a)*1.5,P.z+Math.sin(a)*1.5,2,0.35);}
 if(t===2)spr(KC.magic,cx,0.9,cz,0.3,1.2,0.4,{col:GLD});
 if(t===3)for(const s of[-0.3,0.3])spr(KC.star,cx+dz*s,1,cz-dx*s,0.8,0.2,0.3,{col:"225,235,255"});
 if(t===4){spr(KC.wob,cx,0.1,cz,0.5,2.2,0.5,{m:"gr",col:PUR,vr:3});spr(KC.smoke,cx,0.6,cz,0.6,1.5,0.8,{col:"52,24,74",op:1,a:0.6,pl:0.1});}
 if(t===5)for(let k=0;k<6;k++){const a=k*1.047;spr(KC.tw,cx+Math.cos(a)*1.6,0.3,cz+Math.sin(a)*1.6,0.45,0.15,0.7,{col:k%2?GLD:BLU,vy:1.8,dl:k*0.04});}
 if(t===6)for(let k=0;k<8;k++){const a=k*0.785;spr(KC.tw,cx+Math.cos(a)*(0.6+k%3*0.5),0.4,cz+Math.sin(a)*(0.6+k%3*0.5),0.5,0.2,0.8,{col:GLD,vy:2.4,dl:k*0.04});}};})(staffFX);
hammerStrike=(function(o){return function(){const t=WEAP.tier,sp=P.special,tg=PL.target,[dx,dz]=tdir(),cx=tg?tg.x:P.x+dx*1.2,cz=tg?tg.z:P.z+dz*1.2,c=vfxCol(0),B=BIGH();o();
 if(!B){const x=t===2||t===3?P.x+dx*1.1:cx,z=t===2||t===3?P.z+dz*1.1:cz;spr(KC.dust,x,0.12,z,0.4,1.15+t*0.05,0.5,{m:"gr",col:"196,164,118",op:1,a:0.7,rot:Math.random()*6,kp:1});if(t>=4)spr(KC.el,x,0.1,z,0.5,1.1,0.24,{m:"gr",col:c,rot:Math.random()*6,kp:1});return;}
 if(t===1){spr(KC.dust,P.x+dx*1.4,0.12,P.z+dz*1.4,0.6,1.6,0.5,{m:"gr",col:"205,160,110",op:1,a:0.7});return;}
 if(t===3){spr(KC.dust,P.x,0.12,P.z,0.8,2.6,0.6,{m:"gr",col:"190,190,200",op:1,a:0.6,vr:4});return;}
 const x=t===2?P.x:cx,z=t===2?P.z:cz;dustK(x,z,1.3+t*0.14);
 if(t===2){spr(KC.magic,x,0.14,z,0.5,2.6,0.6,{m:"gr",col:GLD,vr:1.5});}
 if(t===4){spr(KC.wob,x,0.1,z,0.5,1.9,0.5,{m:"gr",col:PUR,vr:3});elK(x,z,1.3,PUR,2);}
 if(t===5){elK(x,z,1.4,BLU,2);if(sp){for(let k=0;k<6;k++){const a=k*1.047;elK(P.x+Math.cos(a)*2.1,P.z+Math.sin(a)*2.1,1,BLU,1);dustK(P.x+Math.cos(a)*2.3,P.z+Math.sin(a)*2.3,0.9);}}}
 if(t===6){spr(KC.core,x,0.1,z,0.6,2.2,0.5,{m:"gr",col:GLD});if(sp){fireK(x,z,9,1.7);for(let k=0;k<3;k++)spr(KC.burst,x,0.8+k*0.5,z,0.8,2.2-k*0.4,0.5+k*0.1,{col:"255,130,40",rot:k*2,dl:k*0.05});spr(KC.smoke2,x,1.6,z,1,2.6,1.3,{col:"56,42,36",op:1,a:0.6,vy:1.2,dl:0.15,pl:0});}}};})(hammerStrike);
daggerStrike=(function(o){return function(i){const t=WEAP.tier,tg=PL.target,sp=P.special,ok=tg&&tg.state!=="dead";o(i);if(!ok)return;const c=vfxCol(i%2?1:0),r=Math.random()*6.283;
 spr(KC.slash,tg.x,1,tg.z,0.45,0.85+t*0.06,0.2,{col:c,rot:r,kp:1});if(!BIGH())return;
 if(t===1)for(let k=0;k<3;k++)spr(KC.dirt,tg.x,0.9,tg.z,0.15,0.5+k*0.1,0.35,{col:"150,14,14",op:1,a:0.9,rot:r+k,vy:0.4,pl:0.6});
 if(t===2)spr(KC.tw,tg.x,1.1,tg.z,0.9,0.2,0.3,{col:GLD});
 if(t===4){spr(KC.smoke,tg.x,0.9,tg.z,0.4,1,0.5,{col:"48,20,72",op:1,a:0.6});if(sp){spr(KC.twirl,tg.x,0.9,tg.z,0.6,1.8,0.4,{m:"gr",col:PUR,vr:-16});elK(tg.x,tg.z,1.2,PUR,2);}}
 if(t===5&&sp)spr(KC.twirl,P.x,0.7+i*0.15,P.z,1.2,2.3,0.35,{m:"gr",col:i%2?GLD:BLU,vr:-18,rot:i*1.57});
 if(t===6)spr(KC.cross,tg.x,1,tg.z,0.5,1.3,0.28,{col:GLD});};})(daggerStrike);
shadowStep=(function(o){return function(){const x=P.x,z=P.z;o();if(x===P.x&&z===P.z)return;for(const[a,b]of[[x,z],[P.x,P.z]]){spr(KC.smoke,a,0.8,b,0.5,1.3,0.7,{col:"44,18,70",op:1,a:0.8,pl:0.2});spr(KC.arc,a,0.3,b,1.5,0.4,0.4,{m:"gr",col:PUR,vr:-14});spr(KC.gem,a,0.9,b,0.9,0.2,0.35,{col:PUR});}};})(shadowStep);
fireArrow=(function(o){return function(tg,op){const n=ARROWS.length;o(tg,op);const a=ARROWS[n];if(!a)return;const c=ARROW_RGB[WEAP.tier];spr(KC.star,a.x,a.y,a.z,0.55+WEAP.tier*0.05,0.15,0.2,{col:c});if(WEAP.tier>=3)spr(KC.ring,a.x,a.y,a.z,0.2,0.8,0.25,{col:c});};})(fireArrow);
updArrows=(function(o){return function(dt){const L=ARROWS.slice();o(dt);for(const a of L){if(!a.done||a.rain||a.seen)continue;a.seen=1;if(a.tg&&Math.hypot(a.tg.x-a.x,a.tg.z-a.z)>1.2)continue;const x=a.x,z=a.z,c=ARROW_RGB[a.tier];
  if(a.tier===1)fireK(x,z,3,0.4);if(a.tier===2)spr(KC.tw,x,1,z,0.9,0.2,0.3,{col:GLD});if(a.tier===4)elK(x,z,0.9,PUR,2);if(a.tier===5)spr(KC.magic,x,1,z,0.3,1,0.35,{col:BLU,vr:3});if(a.tier===6)spr(KC.cross,x,1,z,0.5,1.4,0.35,{col:GLD});
  if(a.explode){fireK(x,z,7,1.3,"170,80,255");spr(KC.burst,x,0.9,z,0.8,2.2,0.5,{col:PUR});spr(KC.wob,x,0.1,z,0.6,2.5,0.55,{m:"gr",col:PUR,vr:3});}}};})(updArrows);
lightBeam=(function(o){return function(tg){o(tg);const dx=tg.x-P.x,dz=tg.z-P.z,l=Math.hypot(dx,dz)||1;for(let k=1;k<7;k++)spr(KC.tw,P.x+dx/l*k*1.1,0.9,P.z+dz/l*k*1.1,0.6,0.15,0.5,{col:GLD,vy:1.2,dl:k*0.03});};})(lightBeam);
// seri bitirişi: silaha göre büyük kapanış
cmbFinFX=(function(o){return function(){o();const t=WEAP.tier,[dx,dz]=tdir(),x=P.x+dx*1.1,z=P.z+dz*1.1,c=vfxCol(0);if(EQ==="hammer"){dustK(x,z,2.1+t*0.12);spr(KC.burst,x,0.7,z,0.7,1.9+t*0.1,0.45,{col:c});if(t>=4)elK(x,z,2,c,2);}else if(EQ==="dagger")for(let k=0;k<3;k++)spr(KC.twirl,P.x,0.6+k*0.25,P.z,1.4,2.6,0.4,{m:"gr",col:vfxCol(k%2),vr:(k%2?16:-16),rot:k*2.1,fl:k%2?-1:1,dl:k*0.05});else if(EQ==="staff")for(let k=0;k<3;k++){const a=k*2.094;elK(P.x+Math.cos(a)*2.2,P.z+Math.sin(a)*2.2,0.8,c,1);}};})(cmbFinFX);

// ---- kılıç ----
weapStrike=(function(o){return function(i){if(EQ!=="sword")return o(i);const t=WEAP.tier,tg=PL.target,[dx,dz]=tdir(),yaw=Math.atan2(dx,dz),c=vfxCol(0),B=BIGH();o(i);
 FX.push({k:"slash",x:P.x,y:0.5,z:P.z,yaw,R:1.45+t*(B?0.09:0.03),sw:2.3,col:c,t:0,life:0.24,al:B?0:0.55,kp:1});
 if(!tg||tg.state==="dead")return;spr(KC.slash,tg.x,1,tg.z,0.45,0.8+t*0.05,0.2,{col:c,rot:Math.random()*6.283,kp:1});if(!B)return;
 if(t>=3)spr(KC.twirl,P.x,0.4,P.z,1.6,2.4+t*0.1,0.3,{m:"gr",col:c,rot:-yaw+1.79,a:0.7,vr:3});
 if(t===4)elK(tg.x,tg.z,1,PUR,2);if(t===5){elK(tg.x,tg.z,1.1,BLU,2);spr(KC.rune,tg.x,0.1,tg.z,0.5,1.5,0.5,{m:"gr",col:GLD,vr:2});}
 if(t===6){spr(KC.cross,tg.x,1,tg.z,0.6,1.6,0.32,{col:GLD});for(let k=0;k<5;k++)spr(KC.tw,P.x+dx*(0.8+k*0.4),0.9,P.z+dz*(0.8+k*0.4),0.5,0.15,0.5,{col:GLD,vy:1.2,dl:k*0.03});}};})(weapStrike);
// ---- ölçü: normal vuruş sade, özel vuruş ve seri bitirişi gösterişli ----
function fxTrim(n,B){if(n>=FX.length)return;const N=FX.slice(n),c={},L=B?{ring:2,seal:1,flash:4,spark:22,chunk:10,smoke:3,slash:3,thrust:3,pillar:3,spike:10}:{ring:0,seal:0,flash:3,spark:7,chunk:4,smoke:1,slash:1,thrust:1,pillar:0,spike:0};let sl=N.some(p=>p.k==="slash");
 N.sort((a,b)=>(b.kp?1:0)-(a.kp?1:0)||(b.hit?1:0)-(a.hit?1:0)||((b.r1||b.r||0)-(a.r1||a.r||0)));FX.length=n;
 for(const p of N){if(p.k==="soul"||p.keep){FX.push(p);continue;}if(p.k==="sp"){if(B||p.kp)FX.push(p);continue;}if(p.k==="flash"&&!p.hit&&!B)continue;if(p.k==="thrust"&&sl&&!B)continue;if(!B&&p.k==="slash"&&!p.kp){p.al=0.55;p.R=Math.min(p.R||1.05,1.7);}
  const m=L[p.k];c[p.k]=(c[p.k]||0)+1;if(m===undefined||c[p.k]<=m)FX.push(p);}}
let inStrike=0;
weapStrike=(o=>function(i){const B=BIGH(),n=FX.length,sh=SHAKE,hs=HITSTOP;inStrike=1;try{return o(i);}finally{inStrike=0;if(KFX&&KFX.on){fxTrim(n,B);if(!B){SHAKE=Math.max(sh,Math.min(SHAKE,0.05));HITSTOP=Math.max(hs,Math.min(HITSTOP,0.045));}else SHAKE=Math.max(sh,Math.min(SHAKE,0.3));}}})(weapStrike);
vfxSample=(o=>function(a,b,i){const n=FX.length;o(a,b,i);if(FX.length>n&&!BIGH()&&Math.random()<0.75)FX.length=n;})(vfxSample);
