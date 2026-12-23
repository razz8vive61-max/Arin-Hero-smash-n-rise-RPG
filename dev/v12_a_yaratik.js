// ================= v14: 11 yeni yaratık + 5 orta boss (modeller models/n|l|m, hareketler dosyanın içinde) =================
{
 const LX=(t,e)=>window.LANG==="en"?e:t;
 const Y={// ad, can, hasar, hız, menzil, bekleme, yarıçap, boy, uçuş yüksekliği payı, parça renkleri, kıvılcım
  akbaba:["Çöl Akbabası","Desert Vulture",120,40,3.1,1.35,1.2,0.34,1.3,0.75,["#8a6a48","#4e3c2c","#c8603a"],"255,200,130"],
  engerek:["Boynuzlu Engerek","Horned Viper",150,52,2.6,1.5,1.3,0.34,1.1,0,["#d2a860","#8a6030","#f0dca8"],"190,255,120"],
  kup:["Lanetli Küp","Cursed Urn",190,44,2.0,1.25,1.5,0.4,1.25,0,["#d07038","#9a4a22","#2a9a90"],"200,120,255"],
  solucan:["Kum Solucanı","Sand Worm",230,56,1.7,1.7,1.7,0.44,1.95,0,["#d8a860","#b05a24","#8a6030"],"255,190,110"],
  mumya:["Sargılı Mumya","Wrapped Mummy",240,60,1.7,1.4,1.7,0.33,1.85,0,["#d8c8a0","#a89468","#4a3c30"],"120,240,230"],
  yengec:["Tuz Yengeci","Salt Crab",220,54,1.8,1.45,1.6,0.46,1.1,0,["#ffffff","#f0d0c8","#e0a8a0"],"255,226,220"],
  kirpi:["Kristal Kirpi","Crystal Hedgehog",170,60,2.4,1.35,1.4,0.42,1.05,0,["#e070d8","#7a3a9a","#ffc0ff"],"240,150,255"],
  kurbaga:["Zehirli Kurbağa","Poison Toad",220,58,2.3,1.6,1.6,0.46,1.0,0,["#3a6a38","#a8c030","#244a28"],"190,255,90"],
  sivrisinek:["Dev Sivrisinek","Giant Mosquito",130,54,3.0,1.4,1.1,0.32,1.0,0.35,["#2a7a6a","#e04028","#8ac0a0"],"255,120,100"],
  keci:["Buz Keçisi","Ice Ibex",210,64,2.9,1.5,1.5,0.4,1.35,0,["#c8e4f0","#90b8d0","#ffffff"],"180,230,255"],
  baykus:["Kar Baykuşu","Snow Owl",160,60,3.1,1.35,1.2,0.34,1.15,0.65,["#ffffff","#a8d8f8","#6a6a78"],"190,234,255"]};
 for(const k in Y){const[a,b,hp,dmg,speed,range,cd,r,H,fly,chunk,spark]=Y[k];ETYPE[k]={name:LX(a,b),hp,dmg,speed,range,cd,r,hpY:H+fly+0.35,m3:1};FXC[k]={chunk,spark};M3.ET[k]="n/"+k;M3.H["n/"+k]=H;M3.IMPN["n/"+k]=k==="mumya"?0.45:0.57;}
 // orta boss'lar: boy = oyundaki gerçek boy (ortalama yaratığın ~3 katı); 7 bin üçgenlik kopya kullanılır (models/l)
 window.MIDS=[
  {t:"sirtlan",ac:"ni",n:["Sırtlan Reisi","Hyena Chief"],H:3.3,sp:3.5,rg:2.1,cd:1.0,k:0.9,chunk:["#b08850","#2a2420","#e8c070"],spark:"255,210,120"},
  {t:"akrep_adam",ac:"ı",n:["Akrep Adam","Scorpion Man"],H:4.9,sp:2.4,rg:2.9,cd:1.4,k:1.15,chunk:["#2a2a30","#c89a40","#5a7a5a"],spark:"255,110,80"},
  {t:"boga",ac:"nı",n:["Tuz Boğası","Salt Bull"],H:3.9,sp:3.0,rg:2.5,cd:1.4,k:1,chunk:["#ffffff","#c8c4b8","#a0d8f0"],spark:"200,236,255"},
  {t:"yilan",ac:"nı",n:["Bataklık Yılanı","Marsh Hydra"],H:4.7,sp:2.0,rg:3.0,cd:1.5,k:1.15,chunk:["#3a6a30","#24481f","#a0c040"],spark:"150,255,120"},
  {t:"ayi",ac:"nı",n:["Dağ Ayısı","Mountain Bear"],H:4.1,sp:2.5,rg:2.6,cd:1.5,k:1.05,chunk:["#4ab0e0","#3a3430","#c0ecff"],spark:"150,220,255"}];
 for(const m of MIDS){ETYPE[m.t]={name:LX(m.n[0],m.n[1]),hp:300,dmg:60,speed:m.sp,range:m.rg,cd:m.cd,r:0.9,hpY:m.H+0.3,m3:1};FXC[m.t]={chunk:m.chunk,spark:m.spark};M3.ET[m.t]="l/"+m.t;M3.H["l/"+m.t]=m.H;M3.IMPN["l/"+m.t]=0.57;}
 // haritanın kendi yaratıkları (muhafız askerler yalnız tapınak önünde bekçi)
 window.REG0=REGION_EN.map(a=>a.slice());
 REGION_EN[0]=["cakal","akbaba","balcik","kup","engerek","guard"];
 REGION_EN[1]=["akrep","solucan","haydut","kum_ruhu","mumya","clay"];
 REGION_EN[2]=["kertenkele","yengec","yarasa","kirpi","tuz_kristali","salt"];
 REGION_EN[3]=["timsah","kurbaga","cadi","sivrisinek","hayalet","clay"];
 REGION_EN[4]=["kurt","keci","totem","baykus","kaya_devi","guard"];
}
