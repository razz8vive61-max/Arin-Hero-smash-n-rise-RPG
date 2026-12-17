// Native ads bridge (AdMob via Capacitor). window.__ARIN_ADS is written by prepare-www.js:
// live=false -> Google's official test ads only; live=true -> the real ad units (Play Store build only).
(function () {
  var C = window.Capacitor, CFG = window.__ARIN_ADS || { live: false };
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var AdMob = C.Plugins && C.Plugins.AdMob;
  if (!AdMob) return;

  var LIVE = CFG.live === true;
  var TEST_ID = 'ca-app-pub-3940256099942544/5224354917'; // Google test rewarded unit
  var lastError = '', cancelled = false, privacy = false, canAsk = false, inited = null;

  function errText(stage, e) {
    var m = (e && (e.message || e.errorMessage || e.code)) || String(e);
    return stage + ': ' + m;
  }
  function take(i) {
    canAsk = !!(i && i.canRequestAds);
    privacy = !!i && i.privacyOptionsRequirementStatus === 'REQUIRED';
    return i;
  }
  function init() {
    if (!inited) inited = AdMob.initialize({ initializeForTesting: !LIVE, maxAdContentRating: 'Teen' })
      .then(null, function (e) { inited = null; throw e; });
    return inited;
  }
  // Consent (Google UMP): the state is refreshed at launch, the form itself only opens
  // when the player first chooses to watch an ad, and only where the law requires it.
  function refresh() { return AdMob.requestConsentInfo({}).then(take); }
  var first = refresh().then(function () { if (canAsk) return init(); }).then(null, function () {});
  function consent() {
    return first.then(function () {
      if (canAsk) return;
      return refresh().then(function () { if (!canAsk) return AdMob.showConsentForm().then(take); })
        .then(null, function (e) { if (LIVE) throw e; }); // Google's test app id has no form of its own
    }).then(function () { if (LIVE && !canAsk) throw new Error('no consent'); });
  }

  window.ArinAds = {
    live: LIVE,
    lastError: function () { return lastError; },
    cancelled: function () { return cancelled; },
    privacyNeeded: function () { return privacy; },
    privacy: function () { return AdMob.showPrivacyOptionsForm().then(refresh).then(function () {}, function () {}); },
    // place: "sandik" (chests) or "kenar" (side offer). Resolves true only if the reward was earned.
    rewarded: function (place) {
      var id = LIVE ? (CFG.units[place] || CFG.units.sandik) : TEST_ID;
      var stage = 'İZİN', closed, sub;
      lastError = ''; cancelled = false;
      var gone = new Promise(function (r) { closed = r; });
      return consent().then(function () { stage = 'BAŞLATMA'; return init(); })
        .then(function () { stage = 'YÜKLEME'; return AdMob.prepareRewardVideoAd({ adId: id, isTesting: !LIVE, immersiveMode: true }); })
        .then(function () { return AdMob.addListener('onRewardedVideoAdDismissed', closed); })
        .then(function (s) { sub = s; stage = 'GÖSTERME'; return AdMob.showRewardVideoAd(); })
        .then(function () { return gone; }) // reward earned: give it when the ad is closed, not behind it
        .then(function () { return true; }, function (e) {
          cancelled = !!e && e.code === 'REWARDED_AD_CANCELLED';
          lastError = errText(stage, e); return false;
        })
        .then(function (ok) { if (sub && sub.remove) sub.remove(); return ok; });
    }
  };
  window.ArinAds.showRewarded = window.ArinAds.rewarded;
})();
