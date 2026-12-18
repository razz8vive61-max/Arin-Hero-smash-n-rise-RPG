// Forced update (Play Store app only). window.__ARIN_VC is this app's versionCode, written by prepare-www.js.
// version.json on the website says the lowest versionCode allowed to play; an older app shows a screen
// with one button that opens the game's Play Store page. No "later" button, no in-game download.
(function () {
  var C = window.Capacitor, VC = window.__ARIN_VC | 0;
  if (!C || !C.isNativePlatform || !C.isNativePlatform() || !VC) return;
  var URL_V = 'https://razz8vive61-max.github.io/arin-hero-smash-n-rise-rpg/version.json';
  var STORE = 'https://play.google.com/store/apps/details?id=com.smashnrise.arinhero';
  var shown = false, busy = false;
  function en() { return window.LANG === 'en'; }
  function show() {
    if (shown) return; shown = true;
    var d = document.createElement('div');
    d.id = 'arinupd';
    d.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;' +
      'background:rgba(14,7,23,.96);font-family:system-ui,sans-serif;touch-action:none';
    d.innerHTML = '<div style="width:min(84vw,340px);padding:26px 20px 22px;border-radius:18px;text-align:center;' +
      'background:linear-gradient(#3a2152,#1d1030);border:3px solid #e5b843;box-shadow:0 0 30px rgba(229,184,67,.35)">' +
      '<div style="font:900 22px Cinzel,Georgia,serif;color:#ffe9b8;margin-bottom:10px">' +
      (en() ? 'New version available' : 'Yeni sürüm mevcut') + '</div>' +
      '<div style="font:500 15px/1.45 system-ui;color:#e8dcf4;margin-bottom:20px">' +
      (en() ? 'Please update the game on Google Play to keep playing.' : 'Oynamaya devam etmek için oyunu Google Play\'den güncelle.') + '</div>' +
      '<b id="arinupdb" style="display:block;padding:13px 0;border-radius:12px;background:linear-gradient(#f2c14e,#b98a2c);' +
      'color:#2a1208;font:900 17px system-ui;cursor:pointer">' + (en() ? 'Update' : 'Güncelle') + '</b></div>';
    var stop = function (e) { e.stopPropagation(); };
    ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'click', 'keydown'].forEach(function (t) { d.addEventListener(t, stop); });
    document.body.appendChild(d);
    document.getElementById('arinupdb').addEventListener('click', function () { location.href = STORE; });
  }
  function check() {
    if (shown || busy || !navigator.onLine) return;
    busy = true;
    fetch(URL_V + '?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j && (j.minVersionCode | 0) > VC) show(); })
      .catch(function () {})
      .then(function () { busy = false; });
  }
  check();
  document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
})();
