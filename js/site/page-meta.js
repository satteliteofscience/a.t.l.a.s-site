/* A.T.L.A.S. page metadata, RU/UA/EN. Browser-tab text follows the selected interface language.
 * Social previews use the static HTML fallback: most crawlers do not execute JavaScript. */
(() => {
  'use strict';
  const pages = {
    'index.html': {
      ru: {title:'Конфигуратор A.T.L.A.S. 4.1 — ArduPlane 4.7.3', description:'A.T.L.A.S. 4.1 на базе ArduPlane 4.7.3. Результаты испытаний версии 4.1 получены только в симуляторе (SITL).'},
      uk: {title:'Конфігуратор A.T.L.A.S. 4.1 — ArduPlane 4.7.3', description:'A.T.L.A.S. 4.1 на базі ArduPlane 4.7.3. Результати випробувань версії 4.1 отримані лише в симуляторі (SITL).'},
      en: {title:'Configurator A.T.L.A.S. 4.1 — ArduPlane 4.7.3', description:'A.T.L.A.S. 4.1 is based on ArduPlane 4.7.3. Test results for version 4.1 are from simulation (SITL) only.'}
    },
    'configurator.html': {
      ru: {title:'A.T.L.A.S. — Конфигуратор полётного контроллера', description:'A.T.L.A.S. — конфигуратор 4.1: USB/MAVLink, протокол П.Р.И.К.А.З, профиль EKF3 G.L.O.B.A.L., параметры, калибровки и OSD.'},
      uk: {title:'A.T.L.A.S. — Конфігуратор польотного контролера', description:'A.T.L.A.S. — конфігуратор 4.1: USB/MAVLink, протокол Н.А.К.А.З, профіль EKF3 G.L.O.B.A.L., параметри, калібрування та OSD.'},
      en: {title:'A.T.L.A.S. — Flight Controller Configurator', description:'A.T.L.A.S. Configurator 4.1: USB/MAVLink, O.R.D.E.R protocol, EKF3 G.L.O.B.A.L. profile, parameters, calibration and OSD.'}
    },
    'faq.html': {
      ru: {title:'A.T.L.A.S. — Вопросы и ответы', description:'Ответы на вопросы об EKF3 NOAID, необходимых датчиках и изменённых режимах полёта A.T.L.A.S.'},
      uk: {title:'A.T.L.A.S. — Питання та відповіді', description:'Відповіді про EKF3 NOAID, необхідні датчики та змінені режими польоту A.T.L.A.S.'},
      en: {title:'A.T.L.A.S. — Questions & Answers', description:'Answers about EKF3 NOAID, required sensors and A.T.L.A.S. modified flight modes.'}
    },
    'changelog.html': {
      ru: {title:'A.T.L.A.S. — Список изменений', description:'История изменений A.T.L.A.S. Актуальный релиз 4.1 основан на ArduPlane 4.7.3; результаты испытаний 4.1 получены только в симуляторе (SITL).'},
      uk: {title:'A.T.L.A.S. — Список змін', description:'Історія змін A.T.L.A.S. Поточний випуск 4.1 базується на ArduPlane 4.7.3; результати випробувань 4.1 отримані лише в симуляторі (SITL).'},
      en: {title:'A.T.L.A.S. — Changelog', description:'A.T.L.A.S. changelog. The current 4.1 release is based on ArduPlane 4.7.3; test results for 4.1 are from simulation (SITL) only.'}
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
