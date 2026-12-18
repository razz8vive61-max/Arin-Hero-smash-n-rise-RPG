// ================= v13: Arin'in canı 10 kat, yaratık hasarı 10 kat (yaratık savaşlarının zorluğu aynı kalır) =================
// Silah hasarı ve yaratık canları değişmez. Arena'da rakip hasarı 10 kat olmaz: dövüşler uzar.
const HPK=10;window.HPK=HPK;
applyLv=(o=>function(){const h=PL.hp,was=PL.hpMax;o();PL.hpMax=Math.round(PL.hpMax*HPK);PL.regen=(PL.regen||1)*HPK;PL.hp=Math.min(Math.max(h,0),PL.hpMax);})(applyLv);
{applyLv();if(PL.hp<PL.hpMax*0.12)PL.hp=PL.hpMax;}
// yaratıktan gelen her hasar (zehir/yanık gibi durumlar da) 10 kat; Arena dövüşünde değil
damagePlayer=(o=>function(a){if(!(window.ARN&&ARN.on))a=Math.round(a*HPK);return o(a);})(damagePlayer);
// can çalma da can ölçeğinde
damageEnemy=(o=>function(e,amt,crit,op){o(e,amt,crit,op);if(STV&&STV.ls&&PL.dead<=0&&amt>0&&!(op&&op.dot))PL.hp=Math.min(PL.hpMax,PL.hp+amt*STV.ls*0.001*(HPK-1));})(damageEnemy);
