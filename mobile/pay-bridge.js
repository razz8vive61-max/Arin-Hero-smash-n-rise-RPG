// Google Play purchases (Play Store build only). The game talks to window.ArinPay:
//   ready()      -> true once Play has returned the products (until then the packs stay hidden)
//   price(id)    -> the price Play shows this player, e.g. "₺49,99"; "" if the product is not on sale
//   buy(id)      -> {ok:true,id,token} | {ok:false,why:"cancel"|"pending"|"owned"|"error",msg}
//   owned()      -> purchases Play still holds: [{id,token,paid,ack}] (rejects if Play cannot be asked)
//   done(id,tok) -> tells Play the item was delivered: passes are acknowledged, everything else is consumed
// Nothing is finished automatically: the game first saves the reward, then calls done().
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var P = C.Plugins && C.Plugins.NativePurchases;
  if (!P) return;
  var IDS = ['gem1', 'gem2', 'gem3', 'gem4', 'gem5', 'gem6', 'gem_card', 'boost7_50', 'boost7_100', 'boost30_50', 'boost30_100',
    'offer_start', 'offer_ch2', 'offer_ch3', 'offer_ch4', 'offer_ch5', 'pass_lv', 'pass_s'];
  var KEEP = { pass_lv: 1, pass_s: 1 };
  var prices = null, loading = false, wait = 5000;

  // The plugin keeps one billing connection, so calls go one after another.
  var last = Promise.resolve();
  function queue(f, ms) {
    var run = function () {
      var p = f();
      return !ms ? p : Promise.race([p, new Promise(function (_, no) { setTimeout(function () { no(new Error('timeout')); }, ms); })]);
    };
    var r = last.then(run, run);
    last = r.then(function () {}, function () {});
    return r;
  }
  function txt(e) { return String((e && (e.code || '')) + ' ' + ((e && e.message) || e)).trim(); }

  queue(function () { return P.configure({ autoFinishTransactions: false }); }, 10000).catch(function () {});

  function load() {
    if (prices || loading) return;
    loading = true;
    queue(function () { return P.getProducts({ productIdentifiers: IDS, productType: 'inapp' }); }, 30000).then(function (r) {
      var m = {}, n = 0;
      ((r && r.products) || []).forEach(function (q) { if (q.identifier && q.priceString && !m[q.identifier]) { m[q.identifier] = q.priceString; n++; } });
      if (!n) throw new Error('no products');
      prices = m;
    }).catch(function (e) {
      console.warn('pay products', txt(e));
      setTimeout(load, wait); wait = Math.min(wait * 2, 300000);
    }).then(function () { loading = false; });
  }
  load();
  window.addEventListener('online', load);

  window.ArinPay = {
    ready: function () { return !!prices; },
    price: function (id) { return (prices && prices[id]) || ''; },
    buy: function (id) {
      return queue(function () {
        return P.purchaseProduct({ productIdentifier: id, productType: 'inapp', quantity: 1, isConsumable: !KEEP[id], autoAcknowledgePurchases: false });
      }).then(function (t) {
        if (!t || !t.purchaseToken) return { ok: false, why: 'error', msg: 'no token' };
        return { ok: true, id: t.productIdentifier || id, token: t.purchaseToken };
      }, function (e) {
        var m = txt(e);
        return { ok: false, msg: m, why: /CANCEL/i.test(m) ? 'cancel' : /PENDING/i.test(m) ? 'pending' : /ALREADY_OWNED/i.test(m) ? 'owned' : 'error' };
      });
    },
    owned: function () {
      return queue(function () { return P.getPurchases({ productType: 'inapp' }); }, 30000).then(function (r) {
        return ((r && r.purchases) || []).filter(function (t) { return t.productIdentifier && t.purchaseToken; }).map(function (t) {
          return { id: t.productIdentifier, token: t.purchaseToken, paid: String(t.purchaseState) === '1', ack: !!t.isAcknowledged };
        });
      });
    },
    done: function (id, token) {
      return queue(function () { return KEEP[id] ? P.acknowledgePurchase({ purchaseToken: token }) : P.consumePurchase({ purchaseToken: token }); }, 30000);
    },
    onUpdate: function (f) { try { var r = P.addListener('transactionUpdated', f); if (r && r.catch) r.catch(function () {}); } catch (e) {} }
  };
})();
