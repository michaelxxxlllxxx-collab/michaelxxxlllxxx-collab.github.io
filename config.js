/* ===== Pixel World — настройки сайта. Меняйте только этот файл. =====
   Пустые кавычки '' = функция выключена: кнопка или блок просто не показываются. */
window.PW_SITE = {
  donateUrl: '',      // ссылка для донатов: банка monobank (https://send.monobank.ua/jar/...) или другая страница оплаты
  channelUrl: '',     // ваш канал: https://t.me/..., https://youtube.com/@..., https://tiktok.com/@...
  contact: '',        // для вопросов по покупкам: e-mail или @username в Telegram

  payUrl: '',         // адрес сервера оплаты (Cloudflare Worker), например 'https://pixel-world-pay.имя.workers.dev'
                      // включайте, когда подключите LiqPay; без него раздел «Премиум» скрыт

  adsenseClient: 'ca-pub-1083302276511241',  // AdSense: ваш идентификатор вида 'ca-pub-1234567890123456' (после одобрения сайта)
  adsenseSlot: '',    // AdSense: номер рекламного блока для главной страницы; пусто = только автоматическая реклама
  h5Ads: false,       // true — когда Google одобрит H5 Games Ads: тогда в игре появятся ролики и бонусы за рекламу
  adsTest: false,     // true — тестовые объявления Google, пока проверяете настройку

  scenario: 'peace'   // 'peace' — игра начинается без активных войн (безопаснее для рекламы Google); 'real' — мир ноября 2026 с войной
};
/* для игры (play.html) — не меняйте */
window.PW_CONFIG = Object.assign(window.PW_CONFIG || {}, {
  platform: (window.PW_SITE.adsenseClient && window.PW_SITE.h5Ads) ? 'web' : 'none',
  adsenseClient: window.PW_SITE.adsenseClient,
  h5Ads: !!window.PW_SITE.h5Ads,
  adsTest: !!window.PW_SITE.adsTest,
  payUrl: window.PW_SITE.payUrl,
  donateUrl: window.PW_SITE.donateUrl,
  channelUrl: window.PW_SITE.channelUrl,
  scenario: window.PW_SITE.scenario || 'real'
});
