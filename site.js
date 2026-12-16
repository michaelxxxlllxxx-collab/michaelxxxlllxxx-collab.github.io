/* Pixel World site: language choice, links from config.js, an optional ad unit and the page LiqPay returns to.
   All page text is static HTML; this script only adds small extras. */
(function () {
  'use strict';
  var CFG = window.PW_SITE || {};
  var doc = document, body = doc.body;
  var page = body.getAttribute('data-page') || '';
  var pageLang = String(doc.documentElement.lang || 'en').slice(0, 2);

  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function jget(k, d) { try { var v = JSON.parse(ls(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function isLink(u) { return /^https?:\/\//i.test(String(u || '')); }
  function browserLang() {
    var n = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    n = String(n).toLowerCase().slice(0, 2);
    return n === 'uk' ? 'uk' : (['ru', 'be', 'kk', 'ky', 'tg'].indexOf(n) >= 0 ? 'ru' : 'en');
  }
  function remember(l) { ls('pw_site_lang', l); ls('g26_lang', l); }

  /* the language the visitor picks is remembered, also for the game */
  [].forEach.call(doc.querySelectorAll('.langs a[hreflang]'), function (a) {
    a.addEventListener('click', function () { remember(a.getAttribute('hreflang')); });
  });

  /* offer this page in the visitor's language, without redirecting */
  var HINT = {
    en: ['This page is also available in English.', 'Open in English', 'Close'],
    ru: ['Эта страница есть на русском.', 'Открыть на русском', 'Закрыть'],
    uk: ['Ця сторінка є українською.', 'Відкрити українською', 'Закрити']
  };
  function hint() {
    if (page === 'paid') return;
    var want = ls('pw_site_lang') || browserLang();
    if (!HINT[want] || want === pageLang) return;
    var alt = doc.querySelector('link[rel=alternate][hreflang="' + want + '"]');
    if (!alt) return;
    var h = HINT[want], bar = doc.createElement('div');
    bar.className = 'langhint'; bar.lang = want;
    bar.innerHTML = '<span>' + esc(h[0]) + '</span><a href="' + esc(alt.getAttribute('href')) + '" hreflang="' + want + '">' + esc(h[1]) + '</a><button type="button" aria-label="' + esc(h[2]) + '">×</button>';
    bar.querySelector('a').addEventListener('click', function () { remember(want); });
    bar.querySelector('button').addEventListener('click', function () { remember(pageLang); bar.parentNode.removeChild(bar); });
    var top = doc.querySelector('header.top');
    body.insertBefore(bar, top || body.firstChild);
  }

  /* buttons and blocks that depend on config.js */
  function links() {
    [['donate', CFG.donateUrl], ['channel', CFG.channelUrl]].forEach(function (p) {
      [].forEach.call(doc.querySelectorAll('[data-link=' + p[0] + ']'), function (a) { if (isLink(p[1])) { a.href = p[1]; a.hidden = false; } });
    });
    if (String(CFG.payUrl || '').trim()) [].forEach.call(doc.querySelectorAll('[data-needs=pay]'), function (el) { el.hidden = false; });
  }

  /* Auto ads come from the AdSense script in the page head. A fixed unit is added only when config.js has a slot. */
  function adslot() {
    if (!body.hasAttribute('data-ads')) return;
    var client = String(CFG.adsenseClient || '').trim(), slot = String(CFG.adsenseSlot || '').trim();
    if (!client || !slot) return;
    [].forEach.call(doc.querySelectorAll('[data-adslot]'), function (box) {
      box.innerHTML = '<ins class="adsbygoogle" style="display:block" data-ad-client="' + esc(client) + '" data-ad-slot="' + esc(slot) + '" data-ad-format="auto" data-full-width-responsive="true"></ins>';
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
    });
  }

  /* the page LiqPay returns to after a card payment */
  var PAID = {
    en: { title: 'Payment', play: 'Play', home: 'Home', wait: 'Checking the payment…', ok: 'Payment received. Your purchase code:',
      save: 'Keep this code: it restores the purchase on another device. On this device it is already on in the game.',
      slow: 'The bank is still confirming the payment. You can close this page: the purchase turns on in the game by itself once it goes through.',
      fail: 'The payment did not go through. If money was taken, the bank returns it automatically. Please try again.',
      none: 'Order not found. Check the link or open the game.' },
    ru: { title: 'Оплата', play: 'Играть', home: 'На главную', wait: 'Проверяем оплату…', ok: 'Оплата получена. Ваш код покупки:',
      save: 'Сохраните код: с ним покупка восстанавливается на другом устройстве. На этом устройстве она уже включена в игре.',
      slow: 'Банк ещё подтверждает платёж. Страницу можно закрыть: покупка включится в игре сама, когда платёж пройдёт.',
      fail: 'Оплата не прошла. Если деньги списались, банк вернёт их автоматически. Попробуйте ещё раз.',
      none: 'Заказ не найден. Проверьте ссылку или откройте игру.' },
    uk: { title: 'Оплата', play: 'Грати', home: 'На головну', wait: 'Перевіряємо оплату…', ok: 'Оплату отримано. Ваш код покупки:',
      save: 'Збережіть код: з ним покупка відновлюється на іншому пристрої. На цьому пристрої вона вже ввімкнена в грі.',
      slow: 'Банк ще підтверджує платіж. Сторінку можна закрити: покупка ввімкнеться в грі сама, коли платіж пройде.',
      fail: 'Оплата не пройшла. Якщо гроші списалися, банк поверне їх автоматично. Спробуйте ще раз.',
      none: 'Замовлення не знайдено. Перевірте посилання або відкрийте гру.' }
  };
  function paidPage() {
    if (page !== 'paid') return;
    var L = ls('pw_site_lang') || ls('g26_lang') || browserLang(); if (!PAID[L]) L = 'en';
    var P = PAID[L], payUrl = String(CFG.payUrl || '').trim().replace(/\/+$/, '');
    doc.documentElement.lang = L;
    doc.title = P.title + ' — Pixel World';
    [].forEach.call(doc.querySelectorAll('[data-t]'), function (el) { el.textContent = P[el.getAttribute('data-t')]; });
    var play = doc.querySelector('a[data-play]'); if (play) play.href = 'play.html?lang=' + L;
    var home = doc.querySelector('a[data-home]'); if (home) home.href = L === 'en' ? './' : L + '.html';
    var st = doc.getElementById('st'); if (!st) return;
    var order = (location.search.match(/[?&]order=(pw[a-z0-9]+)/) || [])[1];
    if (!payUrl || !order) { st.textContent = P.none; return; }
    var tries = 0;
    (function poll() {
      tries++;
      fetch(payUrl + '/status?order=' + encodeURIComponent(order)).then(function (r) { return r.json(); }).then(function (j) {
        if (!j.ok) { st.textContent = P.none; return; }
        if (j.status === 'paid') {
          var e = jget('pw_ent', []); (j.items || []).forEach(function (x) { if (e.indexOf(x) < 0) e.push(x); }); ls('pw_ent', JSON.stringify(e));
          var cs = jget('pw_codes', []); if (j.code && cs.indexOf(j.code) < 0) { cs.push(j.code); ls('pw_codes', JSON.stringify(cs)); }
          ls('pw_pending', null);
          st.textContent = P.ok;
          doc.getElementById('code').textContent = j.code; doc.getElementById('codebox').hidden = false;
          return;
        }
        if (j.status === 'failed' || j.status === 'refunded') { ls('pw_pending', null); st.textContent = P.fail; return; }
        if (!jget('pw_pending', null)) ls('pw_pending', JSON.stringify({ id: order, item: j.item, t: Date.now() })); // the game keeps checking later
        if (tries < 72) setTimeout(poll, 2500); else st.textContent = P.slow;
      }).catch(function () { if (tries < 72) setTimeout(poll, 4000); else st.textContent = P.slow; });
    })();
  }

  links();
  hint();
  adslot();
  paidPage();
})();
