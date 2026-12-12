/* Pixel World site: languages, links from config.js, card payments (LiqPay) and ads. */
(function () {
  'use strict';
  var CFG = window.PW_SITE || {};
  var T = {
    ru: {
      title: 'Pixel World — стратегия о мире 2026 года',
      desc: 'Бесплатная пиксельная стратегия в браузере: правьте любой из 199 стран, управляйте экономикой, армией, законами и союзами.',
      play: 'Играть', donate: '♥ Поддержать', channel: 'Наш канал',
      lead: 'Стань правителем любой из 199 стран и проведи её через 2020-е: экономика, армия, законы, союзы и войны. Один ход — один месяц.',
      free: 'Бесплатно, прямо в браузере — на компьютере и на телефоне.',
      tick: ['Ноябрь 2026: вы стали правителем Польши.', 'Нефть по $75: электричество и топливо дорожают.', 'Журналисты опубликовали расследование о коррупции.', 'Генералы недовольны: лояльность армии падает.', 'Неурожай: цены на продукты растут.', 'Подписано торговое соглашение с соседями.', 'Оппозиция выводит людей на улицы.', 'Разведка собрала досье на соседнюю страну.'],
      featT: 'Что ты решаешь',
      f1t: 'Экономика', f1: 'Налоги, бюджет, долг и инфляция. Перегнёшь — получишь кризис и протесты.',
      f2t: 'Армия', f2: 'Призыв, техника, базы и снабжение. Войну легко начать и трудно закончить.',
      f3t: 'События', f3: 'Каждый месяц — новости и решения: контракты, скандалы, катастрофы, выборы.',
      f4t: 'Мир и союзы', f4: 'Союзы, торговля, санкции и разведка, голосования в ООН и саммиты.',
      modes: 'Режимы: классика, «Климат» и песочница. Сценарии: «Мирный старт», «Многополярный мир» и «Мировой кризис».',
      shotsT: 'Как это выглядит', s1: 'Экономика и бюджет', s2: 'Решение в событии', s3: 'Армия', s4: 'Дипломатия в теме «Неон»',
      premT: 'Премиум',
      premNote: 'Игра полностью бесплатная. Покупки — по желанию: они убирают рекламу и добавляют оформление и сценарии. Оплата картой через LiqPay (ПриватБанк).',
      premCode: 'После оплаты вы получите код покупки. С ним покупка восстанавливается на любом устройстве: в игре Меню → Магазин → «У меня есть код».',
      it_noads: 'Без рекламы', itd_noads: 'Обычной рекламы больше нет, бонусы — без роликов',
      it_themes: 'Набор тем', itd_themes: 'Терминал, Старая карта и Неон',
      it_scen: 'Набор сценариев', itd_scen: '«Многополярный мир» и «Мировой кризис» без рекламы',
      it_all: 'Всё сразу', itd_all: 'Без рекламы, темы и сценарии со скидкой',
      it_tip: 'Поддержать разработчика', itd_tip: 'Деньги идут на новые сценарии и обновления',
      buy: 'Купить', owned: 'Куплено', cur: 'грн',
      adLabel: 'Реклама',
      faqT: 'Вопросы',
      q1: 'Это бесплатно?', a1: 'Да. Вся игра бесплатна. Сайт живёт за счёт рекламы и поддержки игроков.',
      q2: 'Где хранится прогресс?', a2: 'В вашем браузере на этом устройстве. Если очистить данные сайта, сохранения пропадут.',
      q3: 'Работает на телефоне?', a3: 'Да, в горизонтальной ориентации. На большом экране играть удобнее.',
      q4: 'Можно начать без войн?', a4: 'Да: «Новая игра» → «Сценарии» → «Мирный старт».',
      q5: 'Как восстановить покупку?', a5: 'Откройте игру: Меню → Магазин → «У меня есть код» — и введите код покупки.',
      privacy: 'Политика конфиденциальности', contact: 'Связь', back: '← На главную',
      paidT: 'Оплата', paidWait: 'Проверяем оплату…', paidOk: 'Оплата получена. Ваш код покупки:',
      paidSave: 'Сохраните код — с ним покупка восстанавливается на другом устройстве. На этом устройстве она уже включена в игре.',
      paidSlow: 'Банк ещё подтверждает платёж. Страницу можно закрыть: покупка включится в игре сама, когда платёж пройдёт.',
      paidFail: 'Оплата не прошла. Если деньги списались, банк вернёт их автоматически. Попробуйте ещё раз.',
      paidNo: 'Заказ не найден. Проверьте ссылку или откройте игру.',
      errPay: 'Оплата сейчас недоступна. Попробуйте позже.',
      privT: 'Политика конфиденциальности'
    },
    uk: {
      title: 'Pixel World — стратегія про світ 2026 року',
      desc: 'Безкоштовна піксельна стратегія в браузері: керуйте будь-якою зі 199 країн, її економікою, армією, законами та союзами.',
      play: 'Грати', donate: '♥ Підтримати', channel: 'Наш канал',
      lead: 'Стань правителем будь-якої зі 199 країн і проведи її крізь 2020-ті: економіка, армія, закони, союзи та війни. Один хід — один місяць.',
      free: 'Безкоштовно, просто в браузері — на комп’ютері й на телефоні.',
      tick: ['Листопад 2026: ви стали правителем Польщі.', 'Нафта по $75: електрика й пальне дорожчають.', 'Журналісти оприлюднили розслідування про корупцію.', 'Генерали незадоволені: лояльність армії падає.', 'Неврожай: ціни на продукти зростають.', 'Підписано торговельну угоду із сусідами.', 'Опозиція виводить людей на вулиці.', 'Розвідка зібрала досьє на сусідню країну.'],
      featT: 'Що ти вирішуєш',
      f1t: 'Економіка', f1: 'Податки, бюджет, борг та інфляція. Перегнеш — отримаєш кризу й протести.',
      f2t: 'Армія', f2: 'Призов, техніка, бази й постачання. Війну легко почати й важко закінчити.',
      f3t: 'Події', f3: 'Щомісяця — новини й рішення: контракти, скандали, катастрофи, вибори.',
      f4t: 'Світ і союзи', f4: 'Союзи, торгівля, санкції та розвідка, голосування в ООН і саміти.',
      modes: 'Режими: класика, «Клімат» і пісочниця. Сценарії: «Мирний старт», «Багатополярний світ» і «Світова криза».',
      shotsT: 'Як це виглядає', s1: 'Економіка й бюджет', s2: 'Рішення в події', s3: 'Армія', s4: 'Дипломатія в темі «Неон»',
      premT: 'Преміум',
      premNote: 'Гра повністю безкоштовна. Покупки — за бажанням: вони прибирають рекламу й додають оформлення та сценарії. Оплата карткою через LiqPay (ПриватБанк).',
      premCode: 'Після оплати ви отримаєте код покупки. З ним покупка відновлюється на будь-якому пристрої: у грі Меню → Магазин → «У мене є код».',
      it_noads: 'Без реклами', itd_noads: 'Звичайної реклами більше немає, бонуси — без роликів',
      it_themes: 'Набір тем', itd_themes: 'Термінал, Стара мапа і Неон',
      it_scen: 'Набір сценаріїв', itd_scen: '«Багатополярний світ» і «Світова криза» без реклами',
      it_all: 'Усе одразу', itd_all: 'Без реклами, теми та сценарії зі знижкою',
      it_tip: 'Підтримати розробника', itd_tip: 'Гроші підуть на нові сценарії та оновлення',
      buy: 'Купити', owned: 'Куплено', cur: 'грн',
      adLabel: 'Реклама',
      faqT: 'Питання',
      q1: 'Це безкоштовно?', a1: 'Так. Уся гра безкоштовна. Сайт живе за рахунок реклами й підтримки гравців.',
      q2: 'Де зберігається прогрес?', a2: 'У вашому браузері на цьому пристрої. Якщо очистити дані сайту, збереження зникнуть.',
      q3: 'Чи працює на телефоні?', a3: 'Так, у горизонтальній орієнтації. На великому екрані грати зручніше.',
      q4: 'Чи можна почати без воєн?', a4: 'Так: «Нова гра» → «Сценарії» → «Мирний старт».',
      q5: 'Як відновити покупку?', a5: 'Відкрийте гру: Меню → Магазин → «У мене є код» — і введіть код покупки.',
      privacy: 'Політика конфіденційності', contact: 'Зв’язок', back: '← На головну',
      paidT: 'Оплата', paidWait: 'Перевіряємо оплату…', paidOk: 'Оплату отримано. Ваш код покупки:',
      paidSave: 'Збережіть код — з ним покупка відновлюється на іншому пристрої. На цьому пристрої вона вже ввімкнена в грі.',
      paidSlow: 'Банк ще підтверджує платіж. Сторінку можна закрити: покупка ввімкнеться в грі сама, коли платіж пройде.',
      paidFail: 'Оплата не пройшла. Якщо гроші списалися, банк поверне їх автоматично. Спробуйте ще раз.',
      paidNo: 'Замовлення не знайдено. Перевірте посилання або відкрийте гру.',
      errPay: 'Оплата зараз недоступна. Спробуйте пізніше.',
      privT: 'Політика конфіденційності'
    },
    en: {
      title: 'Pixel World — a strategy game about the world of 2026',
      desc: 'A free pixel-art strategy game in your browser: rule any of 199 countries and run its economy, army, laws and alliances.',
      play: 'Play', donate: '♥ Support', channel: 'Our channel',
      lead: 'Rule any of 199 countries and steer it through the 2020s: economy, army, laws, alliances and wars. One turn is one month.',
      free: 'Free, right in your browser — on a computer or a phone.',
      tick: ['November 2026: you became the ruler of Poland.', 'Oil at $75: electricity and fuel get pricier.', 'Journalists published a corruption investigation.', 'The generals are unhappy: army loyalty is falling.', 'Crop failure: food prices are rising.', 'A trade deal with the neighbours is signed.', 'The opposition takes people to the streets.', 'Intelligence compiled a dossier on a neighbour.'],
      featT: 'What you decide',
      f1t: 'Economy', f1: 'Taxes, budget, debt and inflation. Push too hard and you get a crisis and protests.',
      f2t: 'Army', f2: 'Conscription, equipment, bases and supply. Wars are easy to start and hard to end.',
      f3t: 'Events', f3: 'News and decisions every month: contracts, scandals, disasters, elections.',
      f4t: 'World and alliances', f4: 'Alliances, trade, sanctions and spies, UN votes and summits.',
      modes: 'Modes: classic, Climate and sandbox. Scenarios: Peaceful start, Multipolar world and Global crisis.',
      shotsT: 'What it looks like', s1: 'Economy and budget', s2: 'A decision in an event', s3: 'Army', s4: 'Diplomacy in the Neon theme',
      premT: 'Premium',
      premNote: 'The game is completely free. Purchases are optional: they remove ads and add themes and scenarios. Card payment via LiqPay (PrivatBank).',
      premCode: 'After paying you get a purchase code. It restores the purchase on any device: in the game, Menu → Shop → “I have a code”.',
      it_noads: 'No ads', itd_noads: 'No more ad breaks, bonuses without videos',
      it_themes: 'Theme pack', itd_themes: 'Terminal, Old map and Neon',
      it_scen: 'Scenario pack', itd_scen: 'Multipolar world and Global crisis without ads',
      it_all: 'Everything', itd_all: 'No ads, themes and scenarios, discounted',
      it_tip: 'Support the developer', itd_tip: 'It funds new scenarios and updates',
      buy: 'Buy', owned: 'Owned', cur: 'UAH',
      adLabel: 'Advertisement',
      faqT: 'Questions',
      q1: 'Is it free?', a1: 'Yes. The whole game is free. The site is kept going by ads and players’ support.',
      q2: 'Where is my progress saved?', a2: 'In your browser on this device. Clearing the site’s data deletes the saves.',
      q3: 'Does it work on a phone?', a3: 'Yes, in landscape. A bigger screen is more comfortable.',
      q4: 'Can I start without wars?', a4: 'Yes: New game → Scenarios → Peaceful start.',
      q5: 'How do I restore a purchase?', a5: 'Open the game: Menu → Shop → “I have a code” — and enter your purchase code.',
      privacy: 'Privacy policy', contact: 'Contact', back: '← Home',
      paidT: 'Payment', paidWait: 'Checking the payment…', paidOk: 'Payment received. Your purchase code:',
      paidSave: 'Keep this code — it restores the purchase on another device. On this device it is already on in the game.',
      paidSlow: 'The bank is still confirming the payment. You can close this page: the purchase turns on in the game by itself once it goes through.',
      paidFail: 'The payment did not go through. If money was taken, the bank returns it automatically. Please try again.',
      paidNo: 'Order not found. Check the link or open the game.',
      errPay: 'Payment is unavailable right now. Please try again later.',
      privT: 'Privacy policy'
    }
  };
  var ITEMS = [{ id: 'noads', uah: 99 }, { id: 'themes', uah: 39 }, { id: 'scen', uah: 59 }, { id: 'all', uah: 149 }, { id: 'tip', uah: 50 }];
  var GRANTS = { noads: ['noads'], themes: ['themes'], scen: ['scen'], all: ['noads', 'themes', 'scen'], tip: ['supporter'] };

  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function jget(k, d) { try { var v = JSON.parse(ls(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  var payUrl = String(CFG.payUrl || '').trim().replace(/\/+$/, '');
  var isLink = function (u) { return /^https?:\/\//i.test(String(u || '')); };

  /* language: ?lang=, then the saved choice, then the browser */
  function pickLang() {
    var q = (location.search.match(/[?&]lang=(ru|uk|en)\b/) || [])[1];
    if (q) return q;
    var s = ls('pw_site_lang') || ls('g26_lang');
    if (s && T[s]) return s;
    var n = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    n = String(n).toLowerCase().slice(0, 2);
    return n === 'uk' ? 'uk' : (['ru', 'be', 'kk', 'ky', 'tg'].indexOf(n) >= 0 ? 'ru' : 'en');
  }
  var L = pickLang();
  function t(k) { return (T[L] && T[L][k] != null) ? T[L][k] : T.en[k]; }

  function apply() {
    document.documentElement.lang = L;
    var page = document.body.getAttribute('data-page');
    document.title = page === 'privacy' ? t('privT') + ' — Pixel World' : page === 'paid' ? t('paidT') + ' — Pixel World' : t('title');
    var md = document.querySelector('meta[name=description]'); if (md) md.setAttribute('content', t('desc'));
    [].forEach.call(document.querySelectorAll('[data-t]'), function (el) { el.textContent = t(el.getAttribute('data-t')); });
    [].forEach.call(document.querySelectorAll('[data-alt]'), function (el) { el.setAttribute('alt', t(el.getAttribute('data-alt'))); });
    [].forEach.call(document.querySelectorAll('[data-img]'), function (el) { el.src = el.getAttribute('data-img') + '-' + (L === 'ru' ? 'ru' : 'en') + '.webp'; });
    [].forEach.call(document.querySelectorAll('[data-lang]'), function (el) { el.hidden = el.getAttribute('data-lang') !== L; });
    [].forEach.call(document.querySelectorAll('.langs button'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-l') === L)); });
    var tr = document.querySelector('.ticker .track');
    if (tr) { // two copies of the headlines, so the line loops without a jump
      tr.innerHTML = t('tick').map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') +
        t('tick').map(function (s) { return '<span class="dup" aria-hidden="true">' + esc(s) + '</span>'; }).join('');
    }
    renderItems();
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function setLang(l) { L = l; ls('pw_site_lang', l); ls('g26_lang', l); apply(); }

  /* links from config.js */
  function links() {
    [['donate', CFG.donateUrl], ['channel', CFG.channelUrl]].forEach(function (p) {
      [].forEach.call(document.querySelectorAll('[data-link=' + p[0] + ']'), function (a) { if (isLink(p[1])) { a.href = p[1]; a.hidden = false; } });
    });
    var c = String(CFG.contact || '').trim();
    [].forEach.call(document.querySelectorAll('[data-contact]'), function (el) {
      if (!c) return;
      el.hidden = false;
      var v = el.querySelector('.v'); if (!v) return;
      if (/^@/.test(c)) v.innerHTML = '<a href="https://t.me/' + esc(c.slice(1)) + '" rel="noopener">' + esc(c) + '</a>';
      else if (/@/.test(c)) v.innerHTML = '<a href="mailto:' + esc(c) + '">' + esc(c) + '</a>';
      else v.textContent = c;
    });
    if (!payUrl) [].forEach.call(document.querySelectorAll('[data-needs=pay]'), function (el) { el.hidden = true; });
    if (!String(CFG.adsenseClient || '').trim()) [].forEach.call(document.querySelectorAll('[data-needs=ads]'), function (el) { el.hidden = true; });
  }

  /* premium list on the home page */
  function owned(id) { var e = jget('pw_ent', []); return id === 'tip' ? false : GRANTS[id].every(function (g) { return e.indexOf(g) >= 0; }); }
  function renderItems() {
    var ul = document.getElementById('items'); if (!ul || !payUrl) return;
    ul.innerHTML = ITEMS.map(function (it) {
      var own = owned(it.id);
      return '<li><b>' + esc(t('it_' + it.id)) + '</b><span class="price">' + it.uah + ' ' + esc(t('cur')) + '</span>' +
        '<button class="btn" type="button" data-buy="' + it.id + '"' + (own ? ' disabled' : '') + '>' + esc(own ? t('owned') : t('buy')) + '</button>' +
        '<small>' + esc(t('itd_' + it.id)) + '</small></li>';
    }).join('');
    [].forEach.call(ul.querySelectorAll('[data-buy]'), function (b) { b.onclick = function () { buy(b.getAttribute('data-buy'), b); }; });
  }
  function say(id, text, kind) { var m = document.getElementById(id); if (!m) return; m.textContent = text; m.className = 'msg' + (kind ? ' ' + kind : ''); m.hidden = false; }
  function buy(item, btn) {
    btn.disabled = true;
    fetch(payUrl + '/order', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ item: item, lang: L }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.ok || !j.url) throw new Error(j.error || r.status); return j; }); })
      .then(function (j) { ls('pw_pending', JSON.stringify({ id: j.orderId, item: item, t: Date.now() })); location.href = j.url; })
      .catch(function () { btn.disabled = false; say('premMsg', t('errPay'), 'bad'); });
  }
  function catalog() {
    if (!payUrl) return;
    fetch(payUrl + '/catalog').then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.catalog) { ITEMS.forEach(function (it) { if (j.catalog[it.id]) it.uah = j.catalog[it.id]; }); renderItems(); }
    }).catch(function () {});
  }

  /* AdSense: the script only after you set adsenseClient in config.js */
  function ads() {
    var client = String(CFG.adsenseClient || '').trim(); if (!client) return;
    if (!document.querySelector('script[src*="adsbygoogle.js"]')) {
      var s = document.createElement('script'); s.async = true; s.crossOrigin = 'anonymous';
      s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(client);
      document.head.appendChild(s);
    }
    var box = document.getElementById('adbox'), slot = String(CFG.adsenseSlot || '').trim();
    if (!box) return;
    if (!slot) { var w = box.closest('[data-needs=ads]'); if (w) w.hidden = true; return; } // auto ads only
    box.innerHTML = '<ins class="adsbygoogle" style="display:block" data-ad-client="' + esc(client) + '" data-ad-slot="' + esc(slot) + '" data-ad-format="auto" data-full-width-responsive="true"></ins>';
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
  }

  /* the page LiqPay returns to */
  function paidPage() {
    var st = document.getElementById('st'); if (!st) return;
    var order = (location.search.match(/[?&]order=(pw[a-z0-9]+)/) || [])[1];
    if (!payUrl || !order) { st.textContent = t('paidNo'); return; }
    var tries = 0;
    (function poll() {
      tries++;
      fetch(payUrl + '/status?order=' + encodeURIComponent(order)).then(function (r) { return r.json(); }).then(function (j) {
        if (!j.ok) { st.textContent = t('paidNo'); return; }
        if (j.status === 'paid') {
          var e = jget('pw_ent', []); (j.items || []).forEach(function (x) { if (e.indexOf(x) < 0) e.push(x); }); ls('pw_ent', JSON.stringify(e));
          var cs = jget('pw_codes', []); if (j.code && cs.indexOf(j.code) < 0) { cs.push(j.code); ls('pw_codes', JSON.stringify(cs)); }
          ls('pw_pending', null);
          st.setAttribute('data-t', 'paidOk'); st.textContent = t('paidOk');
          document.getElementById('code').textContent = j.code; document.getElementById('codebox').hidden = false;
          return;
        }
        if (j.status === 'failed' || j.status === 'refunded') { ls('pw_pending', null); st.setAttribute('data-t', 'paidFail'); st.textContent = t('paidFail'); return; }
        if (!jget('pw_pending', null)) ls('pw_pending', JSON.stringify({ id: order, item: j.item, t: Date.now() })); // the game keeps checking later
        if (tries < 72) setTimeout(poll, 2500); else { st.setAttribute('data-t', 'paidSlow'); st.textContent = t('paidSlow'); }
      }).catch(function () { if (tries < 72) setTimeout(poll, 4000); else { st.textContent = t('paidSlow'); } });
    })();
  }

  [].forEach.call(document.querySelectorAll('.langs button'), function (b) { b.onclick = function () { setLang(b.getAttribute('data-l')); }; });
  links();
  apply();
  catalog();
  ads();
  paidPage();
  window.addEventListener('storage', function (e) { if (e.key === 'pw_ent') renderItems(); });
})();
