// ================= v13 düzeltmeler =================
// haftalık "özellik geliştir" görevleri sayılmıyordu: yetenek ağacı upStat'ı yeniden tanımlayınca haftalık sayaç sarmalayıcısı düşmüştü
upStat=(o=>function(k){const r=o(k);if(r){weekCheck();WEEK.ups=(WEEK.ups|0)+1;saveWeek();}return r;})(upStat);
// kapılarda çizgi çizgi titreme: kanat üstündeki demir bantlar kanadın yüzeyiyle aynı düzlemdeydi (z-fighting).
// bantlar ve perçinler biraz dışarı alınır; kapı parçaları gölge haritasına hafif itilerek yazılır (gölge çizgileri olmasın)
gateLeaf=function(s){const mb=new MB();mb.smooth=false;const D=hex(s.d),Dd=hex(s.dd),B=hex(s.band);
 mb.box(-0.2,0,0,0.2,3.5,GHW,D,Dd,Dd,0);mb.box(-0.245,3.5,0,0.245,3.62,GHW,B,B,B,0);for(let i=1;i<6;i++)mb.box(-0.17,0.02,i*GHW/6-0.03,0.17,3.48,i*GHW/6+0.03,Dd,Dd,Dd,0);
 for(const y of[0.45,1.75,3.05])mb.box(-0.225,y,0.05,0.225,y+0.18,GHW-0.05,B,B,B,0);
 for(const y of[0.45,1.75,3.05])for(const zz of[0.35,GHW*0.5,GHW-0.35])for(const sx of[-1,1])mb.sph(sx*0.235,y+0.09,zz,0.045,0.045,0.045,Dd,4,6);
 mb.smooth=true;return upload(mb);};
for(let i=0;i<GLF.length;i++)GLF[i]=gateLeaf(GSTYLE[i]);
{const GM=new Set([...GFR,...GLF,SEAL,CHAIN]);
 draw=(o=>function(mesh,m,tint,alpha){if(CUR===DEPTH&&mesh&&GM.has(mesh)){gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(2.5,8);try{return o(mesh,m,tint,alpha);}finally{gl.disable(gl.POLYGON_OFFSET_FILL);}}return o(mesh,m,tint,alpha);})(draw);}
// kapı çerçevesi duvarla aynı yere düşen yüzlerde duvarın önünde çizilir
for(const m of GFR)if(m)m.po=true;
