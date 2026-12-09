/* A.T.L.A.S. page metadata, RU/UA/EN. Browser-tab text follows the selected interface language.
 * Social previews use the static HTML fallback: most crawlers do not execute JavaScript. */
(() => {
  'use strict';
  const pages = {
    'index.html': {
      ru: {title:'Конфигуратор A.T.L.A.S. 4.0 — ArduPlane 4.7.3', description:'A.T.L.A.S. Release 4.0 A.T.L.A.S-G.L.O.B.A.L для Matek H743-WING V3, Cube Orange Plus, Uni-IC743 Mini, CUAV X25 MEGA и TBS Lucid H7 Wing 12S: PIN-загрузки прошивок, EKF3 NoAID G.L.O.B.A.L. без GPS и веб-конфигуратор с USB/MAVLink, мастером настройки и профилем активации.'},
      uk: {title:'Конфігуратор A.T.L.A.S. 4.0 — ArduPlane 4.7.3', description:'A.T.L.A.S. Release 4.0 A.T.L.A.S-G.L.O.B.A.L для Matek H743-WING V3, Cube Orange Plus, Uni-IC743 Mini, CUAV X25 MEGA і TBS Lucid H7 Wing 12S: прошивки з PIN-захистом, EKF3 NoAID G.L.O.B.A.L. без GPS і вебконфігуратор з USB/MAVLink, майстром налаштування та профілем активації.'},
      en: {title:'Configurator A.T.L.A.S. 4.0 — ArduPlane 4.7.3', description:'A.T.L.A.S. Release 4.0 A.T.L.A.S-G.L.O.B.A.L for Matek H743-WING V3, Cube Orange Plus, Uni-IC743 Mini, CUAV X25 MEGA and TBS Lucid H7 Wing 12S; PIN-protected HEX downloads, EKF3 NoAID G.L.O.B.A.L. GPS-denied navigation, and a browser configurator with USB/MAVLink, guided setup and the activation profile.'}
    },
    'configurator.html': {
      ru: {title:'A.T.L.A.S. — Конфигуратор полётного контроллера', description:'A.T.L.A.S. — конфигуратор 4.0: USB/MAVLink, протокол П.Р.И.К.А.З, профиль EKF3 G.L.O.B.A.L., параметры, калибровки и OSD.'},
      uk: {title:'A.T.L.A.S. — Конфігуратор польотного контролера', description:'A.T.L.A.S. — конфігуратор 4.0: USB/MAVLink, протокол Н.А.К.А.З, профіль EKF3 G.L.O.B.A.L., параметри, калібрування та OSD.'},
      en: {title:'A.T.L.A.S. — Flight Controller Configurator', description:'A.T.L.A.S. Configurator 4.0: USB/MAVLink, O.R.D.E.R protocol, EKF3 G.L.O.B.A.L. profile, parameters, calibration and OSD.'}
    },
    'faq.html': {
      ru: {title:'A.T.L.A.S. — Вопросы и ответы', description:'Ответы на вопросы об EKF3 NOAID, необходимых датчиках и изменённых режимах полёта A.T.L.A.S.'},
      uk: {title:'A.T.L.A.S. — Питання та відповіді', description:'Відповіді про EKF3 NOAID, необхідні датчики та змінені режими польоту A.T.L.A.S.'},
      en: {title:'A.T.L.A.S. — Questions & Answers', description:'Answers about EKF3 NOAID, required sensors and A.T.L.A.S. modified flight modes.'}
    },
    'changelog.html': {
      ru: {title:'A.T.L.A.S. — Список изменений', description:'История A.T.L.A.S.: обновление 4.0 — точнее горизонт без GPS и восстановление после штопора; обновление 3.1 (экспериментально) — ветер в наведении без GPS; обновление 3.0 — ветер и ошибки датчиков в счислении, мягкая метка, удержание на площадке, сторож Pitot, вкладка DroneCAN; обновление 2.2 и ранние версии ниже; сравнение с ArduPlane 4.7.3.'},
      uk: {title:'A.T.L.A.S. — Список змін', description:'Історія A.T.L.A.S.: оновлення 4.0 — точніший горизонт без GPS і відновлення після штопора; оновлення 3.1 (експериментально) — вітер у наведенні без GPS; оновлення 3.0 — вітер і похибки датчиків у лічбі, м’яка мітка, утримання на майданчику, сторож Піто, вкладка DroneCAN; оновлення 2.2 і ранні версії нижче; порівняння з ArduPlane 4.7.3.'},
      en: {title:'A.T.L.A.S. — Changelog', description:'A.T.L.A.S. 4.0: a more accurate horizon without GPS and recovery after a spin; A.T.L.A.S. 3.1 (experimental): the wind in the navigation without GPS; 3.0: wind and sensor errors in dead reckoning, soft fix, pad hold, Pitot watch, a DroneCAN tab; the 2.2 update and earlier versions below; comparison with ArduPlane 4.7.3.'}
    },
    'privacy.html': {
      ru: {title:'A.T.L.A.S. — Конфиденциальность и подписки', description:'Как A.T.L.A.S. использует email и данные о полётном контроллере для добровольных рассылок прошивок и новостей.'},
      uk: {title:'A.T.L.A.S. — Конфіденційність і підписки', description:'Як A.T.L.A.S. використовує електронні адреси та дані про польотний контролер для добровільних розсилок.'},
      en: {title:'A.T.L.A.S. — Privacy & Subscriptions', description:'How A.T.L.A.S. uses subscriber emails and flight-controller selections for optional firmware news and updates.'}
    }
  };
  const pageName = document.head.querySelector('meta[name="atlas-page"]')?.content || location.pathname.split('/').pop() || 'index.html';
  const current = pages[pageName] || pages['index.html'];
  const getMeta = (selector, tag, attrs) => {
    let el = document.head.querySelector(selector);
    if (!el) { el = document.createElement(tag); for (const [k,v] of Object.entries(attrs)) el.setAttribute(k,v); document.head.append(el); }
    return el;
  };
  function update() {
    const lang = ['ru','uk','en'].includes(document.documentElement.lang) ? document.documentElement.lang : 'ru';
    const selected = current[lang];
    document.title = selected.title;
    getMeta('meta[name="description"]','meta',{name:'description'}).content=selected.description;
    getMeta('meta[property="og:title"]','meta',{property:'og:title'}).content=selected.title;
    getMeta('meta[property="og:description"]','meta',{property:'og:description'}).content=selected.description;
    // Browser-only localization: link preview crawlers read the static HTML above.
    getMeta('meta[name="twitter:title"]','meta',{name:'twitter:title'}).content=selected.title;
    getMeta('meta[name="twitter:description"]','meta',{name:'twitter:description'}).content=selected.description;
    getMeta('meta[property="og:locale"]','meta',{property:'og:locale'}).content=({ru:'ru_RU',uk:'uk_UA',en:'en_US'})[lang];
  }
  new MutationObserver(mutations=>{if(mutations.some(m=>m.attributeName==='lang')) update();})
    .observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  window.addEventListener('atlas:languagechange',update);
  window.addEventListener('atlas:language',update);
  // This also handles language set before scripts run and pages without a language selector.
  update();
  window.AtlasPageMeta={update};
})();
