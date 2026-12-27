// Native ads bridge (AdMob via Capacitor). window.__ARIN_ADS is written by prepare-www.js:
// live=false -> Google's official test ads only; live=true -> the real ad units (Play Store build only).
(function () {
  var C = window.Capacitor, CFG = window.__ARIN_ADS || { live: false };
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var AdMob = C.Plugins && C.Plugins.AdMob;
  if (!AdMob) return;

  var LIVE = CFG.live === true;
  var TEST_ID = 'ca-app-pub-3940256099942544/5224354917'; // Google test rewarded unit
  var lastError = '', lastCode = '', cancelled = false, privacy = false, canAsk = false, inited = null, giveUp = null, ready = {};

  // Short code the player can send us: step number + Google's own error number (3-3 = no ad right now, 3-2 = network, x-T = no answer in time).
  var STEPS = { 'İZİN': 1, 'BAŞLATMA': 2, 'YÜKLEME': 3, 'DİNLEME': 4, 'GÖSTERME': 5 };
  function codeOf(stage, e) {
    var c = e && e.code != null && e.code !== '' ? String(e.code) : 'X';
    return (STEPS[stage] || 0) + '-' + c.slice(0, 24);
  }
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
  // Up to 3 tries of 4 s each (stays under the 15 s limit); callers share a run in progress.
  // A late answer still counts: take() sets canAsk whenever it arrives.
  var asking = null;
  function refreshTry() {
    if (asking) return asking;
    function go(left) {
      return new Promise(function (ok, no) {
        var t = setTimeout(function () { no({ code: 'T', message: 'consent request timed out' }); }, 4000);
        refresh().then(function (i) { clearTimeout(t); ok(i); }, function (e) { clearTimeout(t); no(e); });
      }).then(null, function (e) {
        if (canAsk) return;
        if (left <= 1) throw e;
        return new Promise(function (r) { setTimeout(r, 600); }).then(function () { if (!canAsk) return go(left - 1); });
      });
    }
    asking = go(3);
    var clear = function () { asking = null; };
    asking.then(clear, clear);
    return asking;
  }
  refreshTry().then(function () { if (canAsk) return init(); }).then(null, function () {});
  function consent(form) {
    return Promise.resolve().then(function () {
      if (canAsk) return;
      return refreshTry().then(function () { if (canAsk) return;
        form(true); // the player is reading the form: no time limit
        return AdMob.showConsentForm().then(take).then(function () { form(false); }, function (e) { form(false); throw e; }); })
        .then(null, function (e) { if (LIVE) throw e; }); // Google's test app id has no form of its own
    }).then(function () { if (LIVE && !canAsk) throw new Error('no consent'); });
  }

  window.ArinAds = {
    live: LIVE,
    lastError: function () { return lastError; },
    lastCode: function () { return lastCode; },
    // true only when the failure really looks like a connection problem
    netError: function () { return lastCode === '3-2' || /-T$/.test(lastCode) || (/-X$/.test(lastCode) && /making request|network|internet|connect|time[d ]*out|unable to resolve|host/i.test(lastError)); },
    cancelled: function () { return cancelled; },
    privacyNeeded: function () { return privacy; },
    privacy: function () { return AdMob.showPrivacyOptionsForm().then(refresh).then(function () {}, function () {}); },
    // place: "sandik" (chests) or "kenar" (side offer). Always settles; true only if the reward was earned.
    // h.wait: ms allowed for each silent step before the ad is on screen; h.shown(): the ad is on screen.
    // After settling, a late ad is kept for the next time and never pops up over the game.
    rewarded: function (place, h) {
      h = h || {};
      var id = LIVE ? (CFG.units[place] || CFG.units.sandik) : TEST_ID;
      var stage = 'İZİN', subs = [], over = false, shown = false, earned = false, left = false, back = 0, timer = 0, poll = 0, settle;
      lastError = ''; lastCode = ''; cancelled = false;
      var result = new Promise(function (r) { settle = r; });
      function end(ok, err, quiet) {
        if (over) return;
        over = true; giveUp = null;
        clearTimeout(timer); clearInterval(poll);
        window.removeEventListener('blur', onBlur); document.removeEventListener('pointerdown', onTouch, true);
        subs.forEach(function (s) { try { if (s && s.remove) s.remove(); } catch (e) {} });
        cancelled = !!quiet; if (err) lastError = err;
        settle(ok);
      }
      function arm() { clearTimeout(timer); if (!over) timer = setTimeout(function () { lastCode = (STEPS[stage] || 0) + '-T'; end(earned, stage + ': zaman aşımı'); }, h.wait || 15000); }
      function step(name) { if (over) throw new Error('over'); stage = name; arm(); }
      function onShown() { if (shown || over) return; shown = true; clearTimeout(timer); if (h.shown) try { h.shown(); } catch (e) {} }
      function closed() { end(earned, '', !earned); }
      // If the "closed" event never comes: the game has the focus again (or is being touched), so the ad is gone.
      function onBlur() { left = true; back = 0; }
      function onTouch(e) { if (shown && e.isTrusted) setTimeout(closed, 1500); }
      // C.Plugins.X.addListener returns a plain { remove }, not a promise (native-bridge.js).
      function listen(n, f) { return Promise.resolve(AdMob.addListener(n, f)).then(function (s) { if (over) { if (s && s.remove) s.remove(); } else subs.push(s); }); }
      giveUp = function () { if (!shown) end(false, '', true); };
      arm();
      consent(function (open) { if (open) clearTimeout(timer); else arm(); })
        .then(function () { step('BAŞLATMA'); return init(); })
        .then(function () {
          step('YÜKLEME');
          if (ready[id] && Date.now() - ready[id] < 3000000) return;
          return AdMob.prepareRewardVideoAd({ adId: id, isTesting: !LIVE, immersiveMode: true }).then(function () { ready[id] = Date.now(); });
        })
        .then(function () { step('DİNLEME'); return listen('onRewardedVideoAdDismissed', closed); })
        .then(function () { return listen('onRewardedVideoAdShowed', onShown); })
        .then(function () { return listen('onRewardedVideoAdReward', function () { earned = true; onShown(); }); })
        .then(function () {
          step('GÖSTERME'); delete ready[id];
          window.addEventListener('blur', onBlur); document.addEventListener('pointerdown', onTouch, true);
          poll = setInterval(function () {
            if (!shown || !left) return;
            if (document.hidden || !document.hasFocus()) { back = 0; return; }
            if (++back >= 12) closed();
          }, 250);
          return AdMob.showRewardVideoAd({ adId: id });
        })
        .then(function () { earned = true; onShown(); }) // the reward is given when the ad is closed, not behind it
        .then(null, function (e) { if (!over) lastCode = codeOf(stage, e); end(false, errText(stage, e), !!e && e.code === 'REWARDED_AD_CANCELLED'); });
      return result;
    },
    giveUp: function () { if (giveUp) giveUp(); }
  };
  window.ArinAds.showRewarded = window.ArinAds.rewarded;
})();
