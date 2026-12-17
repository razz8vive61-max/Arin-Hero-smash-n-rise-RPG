// Native ads bridge (AdMob via Capacitor). TEST MODE: Google's official test ad units.
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var AdMob = C.Plugins && C.Plugins.AdMob;
  if (!AdMob) return;

  var REWARDED_ID = 'ca-app-pub-3940256099942544/5224354917'; // Google test rewarded unit
  var lastError = '';

  function errText(stage, e) {
    var m = (e && (e.message || e.errorMessage || e.code)) || String(e);
    try { if (e && typeof e === 'object') m += ' ' + JSON.stringify(e); } catch (x) {}
    return stage + ': ' + m;
  }

  var initPromise = AdMob.initialize({ initializeForTesting: true })
    .then(function () { return true; }, function (e) { lastError = errText('BAŞLATMA', e); return false; });

  window.ArinAds = {
    lastError: function () { return lastError; },
    // Game code: ArinAds.showRewarded().then(function (ok) { if (ok) giveReward(); })
    showRewarded: function () {
      var initErr = lastError;
      var rewarded = false;
      var sub = AdMob.addListener('onRewardedVideoAdReward', function () { rewarded = true; });
      function cleanup() { Promise.resolve(sub).then(function (s) { s && s.remove && s.remove(); }); }
      return initPromise.then(function (ok) {
        if (!ok) { lastError = initErr; return false; }
        lastError = '';
        return AdMob.prepareRewardVideoAd({ adId: REWARDED_ID, isTesting: true, immersiveMode: true })
          .then(null, function (e) { lastError = errText('YÜKLEME', e); throw e; })
          .then(function () { return AdMob.showRewardVideoAd(); })
          .then(function (item) {
            return rewarded || !!(item && (item.amount !== undefined || item.type !== undefined));
          }, function (e) { if (!lastError) lastError = errText('GÖSTERME', e); return false; });
      }).then(function (ok) { cleanup(); return ok; });
    }
  };

  // The game calls this name.
  window.ArinAds.rewarded = window.ArinAds.showRewarded;
})();
