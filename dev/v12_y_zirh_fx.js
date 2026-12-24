// ================= v12: zırh efektleri — set güçlendikçe gösteriş artar =================
// Tek parça: yalnız o parçanın yüzeyi parlar. 3 parça aynı set: aura, halka, duman, hale, iz açılır.
let ZLV={h:1,c:1,b:1};// parça seviyeleri: parıltı seviyeyle güçlenir
// vitrin stüdyosu: yumuşak kutu ışıkları ve gezen ışık; metaller bunu yansıtır (zırh ve silah ortak kullanır)
const VENV_GL=`float vbx(float v,float c,float w,float s){return smoothstep(w+s,max(0.0,w-s),abs(v-c))*min(1.0,w/(w+s*0.55)+0.12);}
vec3 VENV(vec3 d,vec3 f,float r,float T){vec3 R=normalize(cross(vec3(0.0,1.0,0.0),f));float x=dot(d,R),y=d.y,z=dot(d,f),s=0.05+r*0.75;
 vec3 c=mix(vec3(0.13,0.085,0.17),vec3(0.50,0.42,0.62),smoothstep(-0.7,0.95,y));c+=vec3(0.75,0.50,0.24)*smoothstep(-0.15,-0.95,y)*0.55;
 c+=vec3(1.0,0.95,0.86)*2.9*vbx(x,-0.52,0.2,s)*vbx(y,0.42,0.42,s);c+=vec3(0.82,0.86,1.0)*2.1*vbx(x,0.74,0.09,s)*vbx(y,0.15,0.75,s);c+=vec3(1.0,0.97,0.92)*1.3*smoothstep(0.72-s*0.5,1.0,y);
 float q=x*0.9+y*0.45,m=mod(T*0.55,4.2)-2.1;c+=vec3(1.0,0.96,0.88)*2.0*vbx(q,m,0.07,s*0.8);return c;}
`;
const ZFX=(()=>{
 if(!SK.ok)return null;
 const mk=(vs,fs,at,un)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,vs));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));at.forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const u={};for(const n of un)u[n]=gl.getUniformLocation(p,n);return{p,u};};
 const J=SK.MAXJ*3;let A=null,Q=null;
 try{
 A=mk(`attribute vec3 aP;attribute vec3 aN;attribute vec2 aU;attribute vec4 aJ;attribute vec4 aW;uniform mat4 uVP;uniform mat4 uM;uniform vec4 uB[${J}];varying vec3 vW;varying vec3 vN;varying vec2 vU;varying vec3 vO;
mat4 bm(float j){int i=int(j+0.5)*3;vec4 a=uB[i],b=uB[i+1],c=uB[i+2];return mat4(a.x,b.x,c.x,0.0,a.y,b.y,c.y,0.0,a.z,b.z,c.z,0.0,a.w,b.w,c.w,1.0);}
void main(){mat4 S=bm(aJ.x)*aW.x+bm(aJ.y)*aW.y+bm(aJ.z)*aW.z+bm(aJ.w)*aW.w;vec4 w=uM*(S*vec4(aP,1.0));vW=w.xyz;vN=(uM*(S*vec4(aN,0.0))).xyz;vU=aU;vO=aP;gl_Position=uVP*w;}`,
 HP+VENV_GL+`varying vec3 vW;varying vec3 vN;varying vec2 vU;varying vec3 vO;uniform float uV;uniform sampler2D uTex;uniform vec3 uEye;uniform float uK;uniform float uT;uniform float uPw;
float swp(float per,float w){float d=vO.y+vO.x*0.55;float p=fract(uT/per)*per*0.95-0.2;return exp(-pow((d-p)/w,2.0));}
void main(){vec3 n=normalize(vN),v=normalize(uEye-vW);if(dot(n,v)<-0.2)n=-n;vec3 t=texture2D(uTex,vU).rgb;float lu=dot(t,vec3(0.299,0.587,0.114));
 float fr=pow(1.0-max(dot(n,v),0.0),2.2);vec3 c=vec3(0.0);
 if(uK<1.5){c=vec3(1.0,0.62,0.4)*swp(3.6,0.05)*(0.25+lu)*0.75;}
 else if(uK<2.5){c=vec3(1.0,0.78,0.36)*swp(3.0,0.06)*(0.3+lu)*0.95;float m=smoothstep(0.085,0.03,distance(vO.xy,vec2(-0.002,0.621)))*step(0.02,vO.z);c+=m*vec3(1.0,0.66,0.22)*(0.25+lu)*(0.5+0.3*sin(uT*2.2));}
 else if(uK<3.5){c=vec3(0.75,0.9,1.0)*swp(2.6,0.045)*(0.3+lu)*1.15+vec3(0.35,0.62,1.0)*fr*(0.42+0.12*sin(uT*1.8));}
 else if(uK<4.5){float m=smoothstep(0.07,0.24,t.b-t.g);float pu=0.5+0.5*sin(uT*2.6-vO.y*10.0);c=vec3(0.72,0.25,1.0)*m*(0.7+1.7*pu)+vec3(0.5,0.18,0.95)*fr*(0.35+0.3*pu);}
 else if(uK<5.5){float m=smoothstep(0.16,0.36,t.r-t.b);c=vec3(1.0,0.74,0.26)*m*(0.2+0.14*sin(uT*2.4+vO.y*14.0)+1.1*swp(2.2,0.07));float s=smoothstep(0.075,0.015,distance(vO.xy,vec2(0.0,0.596)))*step(0.02,vO.z);c+=s*vec3(1.0,0.82,0.4)*(0.55+0.3*sin(uT*3.0));c+=vec3(1.0,0.74,0.3)*fr*0.42+vec3(0.2,0.4,1.0)*(1.0-m)*fr*0.3;}
 else{float m=smoothstep(0.14,0.34,t.r-t.b)*smoothstep(0.5,0.78,lu);float pu=0.5+0.5*sin(uT*2.2-vO.y*8.0);c=vec3(1.0,0.8,0.38)*m*(0.55+0.75*pu)+vec3(1.0,0.92,0.72)*fr*(0.6+0.15*pu)+vec3(1.0,0.95,0.82)*swp(2.0,0.07)*0.6;float s=smoothstep(0.09,0.02,distance(vO.xy,vec2(0.0,0.62)))*step(0.02,vO.z);c+=s*vec3(1.0,0.78,0.35)*(0.4+0.2*pu);}
 c*=uPw;if(uV>0.5){float k=floor(uK+0.5),mt=k<3.5?0.85:k<4.5?0.75:k<5.5?smoothstep(0.10,0.32,t.r-t.b)*0.75+0.3:0.26;float rg=k<2.5?0.36:k<3.5?0.28:k<4.5?0.16:k<5.5?0.2:0.26;vec3 e=VENV(reflect(-v,n),v,rg,uT);c=c*(k>5.5?0.55:0.7)+e*(t*t*1.15+vec3(k<3.5?0.02:k<4.5?0.075:0.03))*mt;}
 gl_FragColor=vec4(c,0.0);}`,["aP","aN","aU","aJ","aW"],["uVP","uM","uB","uTex","uEye","uK","uT","uPw","uV"]);
 // parçacık, hale, halka: tek tampon; s = biçim (0 yumuşak ışık, 1 yıldız, 2 duman, 3 tüy, 4 zemin halkası, 5 ışın halesi, 6 iz şeridi)
 Q=mk(`attribute vec3 aP;attribute vec3 aU;attribute vec4 aC;uniform mat4 uVP;varying vec3 vU;varying vec4 vC;void main(){vU=aU;vC=aC;gl_Position=uVP*vec4(aP,1.0);}`,
 HP+`varying vec3 vU;varying vec4 vC;uniform float uT;
float h1(float n){return fract(sin(n*12.9898)*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);float a=i.x+i.y*57.0;return mix(mix(h1(a),h1(a+1.0),f.x),mix(h1(a+57.0),h1(a+58.0),f.x),f.y);}
void main(){vec2 p=vU.xy;float s=vU.z,r=length(p),a=0.0,w=0.0,op=0.0;
 if(s<0.5){a=pow(max(0.0,1.0-r),2.2);w=pow(max(0.0,1.0-r*2.2),2.0)*0.8;}
 else if(s<1.5){float q=max(0.0,1.0-r);a=q*q*q+q*(0.045/(abs(p.x)+0.045))*(0.12/(abs(p.y)*0.5+0.12))*0.75+q*(0.045/(abs(p.y)+0.045))*(0.12/(abs(p.x)*0.5+0.12))*0.75;w=q*q*q*q;}
 else if(s<2.5){float q=ns(p*2.2+vec2(vC.a*7.0,-uT*0.5+vC.a*3.0))*0.65+ns(p*4.7-vec2(uT*0.3,vC.a*5.0))*0.35;a=smoothstep(1.0,0.15,r)*smoothstep(0.28,0.75,q);op=0.75;}
 else if(s<3.5){float y=p.y,k=(1.0-y*y);float e=abs(p.x-y*y*0.12)/(0.30*k*(0.75+0.25*y)+0.001);a=step(abs(y),1.0)*smoothstep(1.0,0.45,e)*(0.75+0.25*smoothstep(0.0,0.10,e))*(0.94+0.06*sin(y*16.0+abs(p.x)*26.0))*smoothstep(-1.0,-0.4,y);w=0.3*a;op=0.4;}
 else if(s<4.5){float an=atan(p.y,p.x);float R1=exp(-pow((r-0.90)/0.022,2.0)),R2=exp(-pow((r-0.70)/0.014,2.0));float tk=smoothstep(0.55,0.95,cos((an+uT*0.35)*24.0))*smoothstep(0.05,0.0,abs(r-0.80)-0.045);float st=smoothstep(0.05,0.0,abs(r-(0.40+0.27*pow(abs(cos((an-uT*0.5)*4.0)),3.0)))-0.008);
  a=(R1*1.1+R2*0.9+tk*0.85+st*0.8+0.2*smoothstep(1.0,0.35,r)*(1.0-smoothstep(0.95,1.0,r)));op=0.55;w=0.3*(R1+R2);}
 else if(s<5.5){float an=atan(p.y,p.x);float ry=pow(0.5+0.5*cos((an+uT*0.55)*12.0),7.0)+0.65*pow(0.5+0.5*cos((an-uT*0.35)*8.0),11.0);float q=max(0.0,1.0-r);a=exp(-pow((r-0.40)/0.04,2.0))*0.9+ry*q*q*1.5*smoothstep(0.24,0.42,r)+pow(q,3.0)*0.45;w=0.3*a;op=0.15;}
 else{float q=1.0-abs(p.y);a=pow(max(0.0,q),1.2)*pow(clamp(p.x,0.0,1.0),1.3)*1.15;w=a*0.45;op=0.5;}
 float k=s>1.5&&s<2.5?1.0:vC.a;if(s>1.5&&s<2.5)a*=1.0;a=clamp(a*k,0.0,1.5);gl_FragColor=vec4((vC.rgb+vec3(w))*a,min(1.0,a*op));}`,["aP","aU","aC"],["uVP","uT"]);
 }catch(e){console.warn("zfx",e);return null;}
 const vb=gl.createBuffer(),MAXQ=220,D=new Float32Array(MAXQ*60);let nq=0,ps=[],tr=[],last=0,inv=null,full0=-2,burst=0,acc=0,stp=0;
 const V=(a,b,k)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];
 function quad(c,X,Y,s,col,al){if(nq>=MAXQ)return;let o=nq*60;for(const[u,v]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){D[o]=c[0]+X[0]*u+Y[0]*v;D[o+1]=c[1]+X[1]*u+Y[1]*v;D[o+2]=c[2]+X[2]*u+Y[2]*v;D[o+3]=u;D[o+4]=v;D[o+5]=s;D[o+6]=col[0];D[o+7]=col[1];D[o+8]=col[2];D[o+9]=al;o+=10;}nq++;}
 function strip(a0,a1,b0,b1,u0,u1,col,al){if(nq>=MAXQ)return;let o=nq*60;for(const[p,u,v]of[[a0,u0,-1],[b0,u1,-1],[b1,u1,1],[a0,u0,-1],[b1,u1,1],[a1,u0,1]]){D[o]=p[0];D[o+1]=p[1];D[o+2]=p[2];D[o+3]=u;D[o+4]=v;D[o+5]=6;D[o+6]=col[0];D[o+7]=col[1];D[o+8]=col[2];D[o+9]=al;o+=10;}nq++;}
 // model uzayındaki noktayı (kemikle birlikte hareket ederek) dünyaya taşır
 const tmp=new Float32Array(16);function bonePt(Mh,bone,p){const I=M3.hero,m=I.m,i=SK.node(m,"mixamorig:"+bone),k=m.joints.indexOf(i);if(i===undefined||k<0||!I.G)return M4.xp(Mh,p);SK.mul(I.G[i],m.ibm.subarray(k*16,k*16+16),tmp);return M4.xp(Mh,[tmp[0]*p[0]+tmp[4]*p[1]+tmp[8]*p[2]+tmp[12],tmp[1]*p[0]+tmp[5]*p[1]+tmp[9]*p[2]+tmp[13],tmp[2]*p[0]+tmp[6]*p[1]+tmp[10]*p[2]+tmp[14]]);}
 const rn=(a,b)=>a+Math.random()*(b-a);
 const COL=[null,[1,.6,.4],[1,.75,.35],[.6,.82,1],[.66,.26,1],[1,.76,.3],[1,.9,.62]];
 const fullSet=()=>ZEQ.h>=0&&ZEQ.h===ZEQ.c&&ZEQ.c===ZEQ.b?ZEQ.h:-1;
 const lvK=s=>Math.min(1.6,1+0.06*((ZLV[s]||1)-1));
 function spawn(F,Mh,gy,dt,hi,now){const run=P.moving&&!inv,x=P.x,z=P.z,ring=(r0,r1)=>{const a=rn(0,6.283),r=rn(r0,r1);return[x+Math.cos(a)*r,z+Math.sin(a)*r];};
  const want=[0,0,0,run?16:0,hi?9:5,hi?11:6,hi?10:6][F];acc=Math.min(4,acc+dt*want);
  while(acc>=1&&ps.length<70){acc--;
   if(F===3){const s=Math.random()<.5?"Left":"Right",q=bonePt(Mh,s+"Foot",[s==="Left"?.11:-.1,.02,-.03]);ps.push({p:[q[0],gy+.05,q[2]],v:[rn(-1,1)-Math.sin(P.yaw)*1.5,rn(.9,2.2),rn(-1,1)-Math.cos(P.yaw)*1.5],g:-7,l:rn(.2,.42),t:0,s:0,r:.055,c:Math.random()<.5?[1,.8,.45]:[.7,.88,1],a:1});}
   else if(F===4){const q=ring(.2,.46);ps.push({p:[q[0],gy+rn(.1,1.1),q[1]],v:[rn(-.08,.08),rn(.22,.5),rn(-.08,.08)],g:0,l:rn(1.1,1.8),t:0,s:2,r:rn(.16,.28),gr:.16,c:[.34,.1,.55],a:rn(.05,.95),sm:1});if(Math.random()<.5)ps.push({p:[q[0],gy+rn(.2,1.3),q[1]],v:[rn(-.1,.1),rn(.3,.6),rn(-.1,.1)],g:0,l:rn(.6,1.1),t:0,s:1,r:.07,c:[.8,.4,1],a:.9});}
   else if(F===5){const q=ring(.2,.62);ps.push({p:[q[0],gy+rn(.05,.9),q[1]],v:[rn(-.08,.08),rn(.25,.6),rn(-.08,.08)],g:0,l:rn(.9,1.6),t:0,s:Math.random()<.45?1:0,r:rn(.035,.085),c:[1,.78,.32],a:1,sw:rn(0,6)});}
   else if(F===6){if(Math.random()<.3)ps.push({p:(q=>[q[0],gy+rn(1.3,2),q[1]])(ring(.28,.65)),v:[rn(-.1,.1),-rn(.3,.48),rn(-.1,.1)],g:0,l:rn(1.6,2.4),t:0,s:3,r:rn(.05,.075),c:[1,.9,.68],a:.8,sw:rn(0,6),ro:rn(0,6)});else{const q=ring(.15,.6);ps.push({p:[q[0],gy+rn(.1,1.6),q[1]],v:[0,rn(.15,.4),0],g:0,l:rn(.7,1.3),t:0,s:1,r:rn(.05,.1),c:[1,.86,.5],a:1});}}
  }}
 function boom(F){const c=COL[F]||[1,.8,.6],gy=MAP?groundY(P.x,P.z):0;burst=1;for(let k=0;k<10+F*4;k++){const a=k/(10+F*4)*6.283+rn(-.1,.1),s=rn(1.2,2.6);ps.push({p:[P.x,gy+.8,P.z],v:[Math.cos(a)*s,rn(.2,2.4),Math.sin(a)*s],g:-2.5,l:rn(.5,1),t:0,s:k%2,r:rn(.06,.13),c,a:1});}}
 function draw(ov,tint){const H=M3.hero;if(!H.m||!H.G||PL.dead>0)return;const now=performance.now()/1000,dt=Math.min(.05,Math.max(0,now-last));last=now;
  if(inv!==!!ov){inv=!!ov;ps=[];tr=[];}
  const E=ov?ov.eye:eye,TG=ov?ov.tgt:tgt,vp=ov?ov.VP:VP,Mh=m3HeroM(),gy=MAP?groundY(P.x,P.z):0,hi=SETS.q>0,F=fullSet();
  if(window.__nb){full0=F;ps=[];burst=0;}if(F!==full0){if(F>=0&&full0!==-2)boom(F);full0=F;}
  if(ZEQ.h<1&&ZEQ.c<1&&ZEQ.b<1&&!ps.length)return;
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
  // 1) yüzey parıltısı (takılı parçalar)
  gl.useProgram(A.p);gl.uniform1f(A.u.uV,ov?1:0);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(-1,-2);gl.depthFunc(gl.LEQUAL);for(let i=0;i<5;i++)gl.enableVertexAttribArray(i);
  gl.uniformMatrix4fv(A.u.uVP,false,vp);gl.uniformMatrix4fv(A.u.uM,false,Mh);gl.uniform3fv(A.u.uEye,E);gl.uniform1f(A.u.uT,now%1000);gl.uniform1i(A.u.uTex,1);gl.activeTexture(gl.TEXTURE1);
  for(const s of["h","c","b"]){const z=ZEQ[s];if(z<1)continue;const key="z/"+ZN[z]+"_"+s,m=SK.want(key);if(!m||!ZB[key])continue;gl.uniform1f(A.u.uK,z);gl.uniform1f(A.u.uPw,lvK(s)*(F===z?1:.8)*(ov?1:z===6?.45:.85)+burst*.8);gl.uniform4fv(A.u.uB,ZB[key].B);
   for(const pr of m.prims){gl.bindTexture(gl.TEXTURE_2D,pr.tex);gl.bindBuffer(gl.ARRAY_BUFFER,pr.vb);const st=pr.st*4;gl.vertexAttribPointer(0,3,gl.FLOAT,false,st,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,st,12);gl.vertexAttribPointer(2,2,gl.FLOAT,false,st,24);gl.vertexAttribPointer(3,4,gl.FLOAT,false,st,32);gl.vertexAttribPointer(4,4,gl.FLOAT,false,st,48);if(pr.ib){gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,pr.ib);gl.drawElements(gl.TRIANGLES,pr.ic,pr.it,0);}else gl.drawArrays(gl.TRIANGLES,0,pr.nv);}}
  gl.disable(gl.POLYGON_OFFSET_FILL);gl.disableVertexAttribArray(3);gl.disableVertexAttribArray(4);
  // 2) ışık katmanı (tam set)
  nq=0;const f=nrm([TG[0]-E[0],TG[1]-E[1],TG[2]-E[2]]),R=nrm([-f[2],0,f[0]]),U=[R[1]*f[2]-R[2]*f[1],R[2]*f[0]-R[0]*f[2],R[0]*f[1]-R[1]*f[0]],sc=(v,k)=>[v[0]*k,v[1]*k,v[2]*k];
  const bb=(p,r,s,c,a)=>quad(p,sc(R,r),sc(U,r),s,c,a);
  if(F>=4){const c=COL[F],pu=.5+.5*Math.sin(now*2.2),K=(F===4?.34:F===5?.36:.55)*(ov?1:.85)*lvK("c")+burst*.4;quad(V([P.x,gy+.85,P.z],f,.45),sc(R,.85+F*.04),sc(U,1.15+F*.04),0,c,K*(.8+.2*pu));}
  if(F>=5){const r=F===6?.82:.7,g=gy+(ov?.012:.06);quad([P.x,g,P.z],[r,0,0],[0,0,r],4,F===6?[1,.86,.48]:[1,.68,.18],(ov?.75:.95)*(.85+.15*Math.sin(now*2)));}
  if(F===5){const q=bonePt(Mh,"Spine2",[0,.596,.125]),tw=.7+.3*Math.sin(now*3);bb(q,.2*tw+.06,1,[1,.8,.35],.85);for(let k=0;k<3;k++){const a=(k-1)*.62,t2=Math.max(0,Math.sin(now*2.1+k*2.1));if(t2>.05)bb(bonePt(Mh,"Head",[Math.sin(a)*.1,.985-Math.abs(k-1)*.012,Math.cos(a)*.1]),.13*t2,1,[1,.85,.45],t2);}}
  if(F===6){const c=bonePt(Mh,"Head",[.002,.965,ZH[2]]),x=bonePt(Mh,"Head",[1.002,.965,ZH[2]]),y=bonePt(Mh,"Head",[.002,1.965,ZH[2]]),r=.2*(1+.04*Math.sin(now*2));const X=[(x[0]-c[0])*r,(x[1]-c[1])*r,(x[2]-c[2])*r],Y=[(y[0]-c[0])*r,(y[1]-c[1])*r,(y[2]-c[2])*r];quad(c,X,Y,5,[1,.84,.42],.95);
   bb(bonePt(Mh,"Spine2",[0,.62,.12]),.16+.03*Math.sin(now*2.2),1,[1,.82,.42],.6);}
  if(F>=0&&dt>0)spawn(F,Mh,gy,dt,hi,now);
  // koşarken arkada kalan ışık izi (Göksel)
  if(F===6&&!ov){if(P.moving){tr.push({x:P.x,y:gy,z:P.z,sx:Math.cos(P.yaw),sz:-Math.sin(P.yaw),t:now});}while(tr.length&&now-tr[0].t>.55)tr.shift();while(tr.length>26)tr.shift();
   for(let k=1;k<tr.length;k++){const a=tr[k-1],b=tr[k],u0=1-(now-a.t)/.55,u1=1-(now-b.t)/.55;for(const s of[-1,1]){const w=.16,h=.42;strip([a.x+a.sx*w*s,a.y+h-.2*u0,a.z+a.sz*w*s],[a.x+a.sx*w*s,a.y+h+.2*u0,a.z+a.sz*w*s],[b.x+b.sx*w*s,b.y+h-.2*u1,b.z+b.sz*w*s],[b.x+b.sx*w*s,b.y+h+.2*u1,b.z+b.sz*w*s],u0,u1,[1,.84,.45],.9);}}}else if(tr.length)tr=[];
  if(burst>0){burst=Math.max(0,burst-dt*1.6);const c=COL[Math.max(1,F)]||[1,1,1],e=1-burst;quad([P.x,gy+.07,P.z],[.4+e*1.8,0,0],[0,0,.4+e*1.8],0,c,burst*.9);bb([P.x,gy+.9,P.z],.5+e*1.4,0,c,burst*.8);}
  for(const p of ps){p.t+=dt;p.v[1]+=p.g*dt;const sw=p.sw!==undefined?Math.sin(now*2.2+p.sw)*.12:0;p.p[0]+=(p.v[0]+sw)*dt;p.p[1]+=p.v[1]*dt;p.p[2]+=(p.v[2]+sw*.5)*dt;const q=p.t/p.l;if(q>=1)continue;const k=Math.min(1,q*5)*Math.min(1,(1-q)*2.2),r=p.r+(p.gr||0)*q;
   if(p.sm){quad(p.p,sc(R,r),sc(U,r*1.25),2,sc(p.c,k),p.a);}
   else if(p.s===3){const a=Math.sin(now*1.7+p.ro)*.9+p.ro*.2,ca=Math.cos(a),sa=Math.sin(a);quad(p.p,[(R[0]*ca+U[0]*sa)*r,(R[1]*ca+U[1]*sa)*r,(R[2]*ca+U[2]*sa)*r],[(U[0]*ca-R[0]*sa)*r*1.7,(U[1]*ca-R[1]*sa)*r*1.7,(U[2]*ca-R[2]*sa)*r*1.7],3,p.c,k*p.a);}
   else bb(p.p,r*(p.s===1?1.35:1),p.s,p.c,k*p.a);}
  ps=ps.filter(p=>p.t<p.l);
  if(nq){gl.useProgram(Q.p);gl.uniformMatrix4fv(Q.u.uVP,false,vp);gl.uniform1f(Q.u.uT,now%1000);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,D.subarray(0,nq*60),gl.DYNAMIC_DRAW);gl.vertexAttribPointer(0,3,gl.FLOAT,false,40,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,40,12);gl.vertexAttribPointer(2,4,gl.FLOAT,false,40,24);gl.drawArrays(gl.TRIANGLES,0,nq*6);}
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,null);gl.activeTexture(gl.TEXTURE0);gl.depthFunc(gl.LESS);gl.depthMask(true);gl.disable(gl.BLEND);gl.useProgram(MAIN.p);}
 const ZH=[0,.965,-.03];
 return{draw,boom,get n(){return nq;},get ps(){return ps.length;},get tr(){return tr.length;} ,COL,fullSet};
})();
if(ZFX)SK.drawMain=(o=>function(s,ov){o(s,ov);try{ZFX.draw(ov);}catch(e){if(!ZFX.er){ZFX.er=1;console.warn("zfx",e);}}})(SK.drawMain);
