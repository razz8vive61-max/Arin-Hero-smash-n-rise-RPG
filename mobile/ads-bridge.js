// Native ads bridge (AdMob via Capacitor). TEST MODE: Google's official test ad units.
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var AdMob = C.Plugins && C.Plugins.AdMob;
  if (!AdMob) return;

  var REWARDED_ID = 'ca-app-pub-3940256099942544/5224354917'; // Google test rewarded unit
  var ready = false;

  AdMob.initialize({ initializeForTesting: true }).then(function () { ready = true; });

  // Game code can call: ArinAds.showRewarded().then(function (ok) { if (ok) giveReward(); })
  window.ArinAds = {
    showRewarded: function () {
      if (!ready) return Promise.resolve(false);
      var rewarded = false;
      var sub = AdMob.addListener('onRewardedVideoAdReward', function () { rewarded = true; });
      return AdMob.prepareRewardVideoAd({ adId: REWARDED_ID, isTesting: true })
        .then(function () { return AdMob.showRewardVideoAd(); })
        .then(function (item) { return rewarded || !!(item && (item.amount !== undefined || item.type !== undefined)); }, function () { return false; })
        .then(function (ok) { Promise.resolve(sub).then(function (s) { s && s.remove && s.remove(); }); return ok; });
    }
  };

  // Test-only button to check that ads work on the phone.
  function addTestButton() {
    var b = document.createElement('button');
    b.textContent = 'REKLAM TEST';
    b.style.cssText = 'position:fixed;left:8px;top:45%;z-index:99999;padding:8px 10px;border-radius:10px;' +
      'border:2px solid #d4a24c;background:#8b2e1a;color:#fff;font:bold 12px sans-serif;opacity:.85';
    b.onclick = function () {
      b.disabled = true; b.textContent = '...';
      window.ArinAds.showRewarded().then(function (ok) {
        b.disabled = false; b.textContent = 'REKLAM TEST';
        alert(ok ? 'Reklam izlendi, ödül verilecekti ✓' : 'Reklam gösterilemedi / yarıda kapatıldı');
      });
    };
    document.body.appendChild(b);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addTestButton);
  else addTestButton();
})();
