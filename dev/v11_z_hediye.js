// ---- deneme hediyesi: bir kez +100.000 altın ve +100.000 elmas ----
try{if(!localStorage.getItem("arin_gift1")){GOLD.g+=100000;saveGold();updGold(true);GEM.d+=100000;saveGem();updGem(true);localStorage.setItem("arin_gift1","1");}}catch(e){}
