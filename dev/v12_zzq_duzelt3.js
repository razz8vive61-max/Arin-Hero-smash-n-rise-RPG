// ================= v13: test geri bildirimi düzeltmeleri =================
{
 // ---- zırh: her karakterin (oyuncu / Arena rakibi / vitrin) kendi kemik tamponu olur ----
 // eskiden tampon zırh türüne göre ortaktı: rakibin pozu (ölümü dahil) oyuncunun zırhına da biniyordu
 zPose=function(m,key){const H=M3.hero,hm=H.m,n=m.jk.length,C=H._ZB||(H._ZB={});
  let z=C[key];if(!z||z.m!==m)z=C[key]={m,B:new Float32Array(SK.MAXJ*12),ix:m.jk.map(k=>SK.node(hm,m.nodes[m.joints[k]].name))};
  const B=z.B,ix=z.ix,J=zPose.j||(zPose.j=new Float32Array(16));
  for(let i=0;i<n;i++){const k=m.jk[i],g=H.G[ix[i]];if(!g)continue;SK.mul(g,m.ibm.subarray(k*16,k*16+16),J);for(let r=0;r<3;r++){B[i*12+r*4]=J[r];B[i*12+r*4+1]=J[4+r];B[i*12+r*4+2]=J[8+r];B[i*12+r*4+3]=J[12+r];}}return B;};

 // ---- asa: hedef yoksa boşa ateş etmez; hedef öldüyse menzildeki en yakın düşmana döner ----
 staffStrike=(o=>function(){let tg=PL.target&&PL.target.state!=="dead"?PL.target:null;
  if(!tg){const T=STAFF_ATK[WEAP.tier]||{range:4};let b=null,bd=(T.range||4)+1.2;for(const e of ENEMIES){if(e.state==="dead"||e.rise>0)continue;const d=Math.hypot(e.x-P.x,e.z-P.z);if(d<bd){bd=d;b=e;}}
   if(!b)return;PL.target=b;P.yaw=P.tYaw=Math.atan2(b.x-P.x,b.z-P.z);}
  return o();})(staffStrike);

 // ---- yakın dövüş daha çok vurur (yakına girme riski ödüllenir): hançer +%35, kılıç ve gürz +%20 ----
 WFACT.dagger=+(WFACT.dagger*1.35).toFixed(3);WFACT.sword=+(WFACT.sword*1.2).toFixed(3);WFACT.hammer=+(WFACT.hammer*1.2).toFixed(3);
}

// ---- asa: vuruş yerindeki patlama/duman yarı boyutta; saldırı hızı yüksekken iki vuruşta bir çıkar (büyük patlama/meteor aynı) ----
{let n=0;fbBoom=(o=>function(x,z,c,R,m){if(m>1.6)return o(x,z,c,R,m);n++;if(ST_as()>=1.4&&n%2===0)return;return o(x,z,c,R*0.5,m);})(fbBoom);}

// ---- yaratıklar vurulmadan saldırmaz; vurulanın kampındaki yakın yaratıklar %60 ihtimalle yardıma gelir ----
// AUTO'da yaratık seçiliyse alan hasarı saldırmayan başka türlere dokunmaz
damageEnemy=(o=>function(e,amt,crit,op){
 if(e&&!e.boss&&!e.tg&&!e.rv&&window.AUTOK&&AUTO.on&&!AUTOK(e)&&(e.state==="idle"||e.state==="return"))return;
 const was=e&&(e.state==="idle"||e.state==="return");const r=o(e,amt,crit,op||{});
 if(was&&e.camp&&e.camp.id>=0&&!e.boss&&!e.tg&&e.state!=="dead")for(const q of ENEMIES){if(q===e||q.camp!==e.camp||q.state!=="idle"||q.rise>0)continue;if(Math.hypot(q.x-e.x,q.z-e.z)<6&&Math.random()<0.6)q.state="chase";}
 return r;})(damageEnemy);
