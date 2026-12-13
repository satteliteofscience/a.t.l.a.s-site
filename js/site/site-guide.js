(() => {
  'use strict';
  // Scope: fixed summaries of the public landing page and release history.
  // No network, telemetry, storage, dynamic links, or generated HTML.
  const copies = {
  "ru": {
    "title": "Путеводитель по сайту",
    "intro": "Справка по публичным страницам. Запросы остаются в браузере.",
    "label": "Вопрос о сайте",
    "placeholder": "Например: что такое SITL?",
    "ask": "Спросить",
    "examples": "Примеры вопросов",
    "prompts": {
      "about": "Что такое A.T.L.A.S.?",
      "versions": "Что значат 4.0 и 4.7.3?",
      "sitl": "Что такое SITL?"
    },
    "answers": {
      "about": "A.T.L.A.S. Control Center — сайт независимого проекта, основанного на ArduPlane. Здесь опубликованы обзор проекта и история изменений.",
      "versions": "4.0 — версия A.T.L.A.S., а 4.7.3 — версия ArduPlane, взятая за основу. История версий есть в разделе «Список изменений».",
      "sitl": "SITL — испытания в программном симуляторе. Раздел обновления 4.0 описывает результаты для модели в симуляторе. Эти результаты не следует переносить на реальный полёт без отдельной проверки.",
      "languages": "В шапке можно переключить язык: UA — украинский, ENG — английский, RU — русский.",
      "history": "История обновлений находится в разделе «Список изменений». В обзоре 4.0 на главной описано, как в симуляции оценивали горизонт и его восстановление после манёвров."
    },
    "deny": "Я здесь только как путеводитель по публичным страницам и описаниям испытаний в SITL. Я не выдаю коды, исходники, прошивки или файлы и не даю инструкций по настройке полёта.",
    "unknown": "На этот вопрос у меня нет подтверждённого ответа на сайте. Попробуй спросить о проекте, версиях, результатах SITL или переключении языка."
  },
  "uk": {
    "title": "Путівник сайтом",
    "intro": "Довідка за публічними сторінками. Запити залишаються у браузері.",
    "label": "Запитання про сайт",
    "placeholder": "Наприклад: що таке SITL?",
    "ask": "Запитати",
    "examples": "Приклади запитань",
    "prompts": {
      "about": "Що таке A.T.L.A.S.?",
      "versions": "Що означають 4.0 і 4.7.3?",
      "sitl": "Що таке SITL?"
    },
    "answers": {
      "about": "A.T.L.A.S. Control Center — сайт незалежного проєкту на базі ArduPlane. Тут опубліковано огляд проєкту та історію змін.",
      "versions": "4.0 — версія A.T.L.A.S., а 4.7.3 — версія ArduPlane, яку взяли за основу. Історія версій є в розділі «Список змін».",
      "sitl": "SITL — випробування в програмному симуляторі. Розділ оновлення 4.0 описує результати для моделі в симуляторі. Ці результати не слід переносити на реальний політ без окремої перевірки.",
      "languages": "У шапці можна перемкнути мову: UA — українська, ENG — англійська, RU — російська.",
      "history": "Історія оновлень є в розділі «Список змін». В огляді 4.0 на головній описано, як у симуляції оцінювали горизонт і його відновлення після маневрів."
    },
    "deny": "Я лише путівник публічними сторінками й описами випробувань у SITL. Не видаю коди, вихідні тексти, прошивки чи файли і не даю інструкцій з налаштування польоту.",
    "unknown": "На це запитання немає підтвердженої відповіді на сайті. Спробуй запитати про проєкт, версії, результати SITL або перемикання мови."
  },
  "en": {
    "title": "Site guide",
    "intro": "Help based on public pages. Questions stay in your browser.",
    "label": "Question about the site",
    "placeholder": "For example: what is SITL?",
    "ask": "Ask",
    "examples": "Example questions",
    "prompts": {
      "about": "What is A.T.L.A.S.?",
      "versions": "What do 4.0 and 4.7.3 mean?",
      "sitl": "What is SITL?"
    },
    "answers": {
      "about": "A.T.L.A.S. Control Center is the site for an independent project based on ArduPlane. It publishes an overview and a release history.",
      "versions": "4.0 is the A.T.L.A.S. version; 4.7.3 is the ArduPlane version it is based on. The changelog lists the release history.",
      "sitl": "SITL means testing in a software simulator. The 4.0 overview describes results for a simulated model. Those results do not establish real-flight performance without separate evaluation.",
      "languages": "The language controls in the header switch between UA (Ukrainian), ENG (English), and RU (Russian).",
      "history": "The changelog lists past updates. The 4.0 overview describes how horizon estimation and recovery after maneuvers were evaluated in simulation."
    },
    "deny": "I can only guide you through the public site and its descriptions of SITL experiments. I do not provide codes, source code, firmware, files, or flight configuration instructions.",
    "unknown": "I don't have a confirmed answer to that on the site. Try asking about the project, release versions, SITL results, or languages."
  }
};
  const blocked = /прошив|firmware|(?:^|[^a-z])pin(?:[^a-z]|$)|пін|пин[- ]?код|исходник|исходн.{0,6} код|вихідн.{0,6} код|source\s*code|\bcodes?\b|(?:^|[^\p{L}])код(?:ы|ом|а|ів|у|и)?(?=$|[^\p{L}])|серійн.{0,4} ключ|api\s*key|парол|password|token|токен|secret|скача|завантаж|download|binary|\.hex\b|\.bin\b|файл|\bfiles?\b|инструкц|інструкц|параметр|налад|настро|налаш|configur|setup|обход|bypass|перехват|перехоп|intercept|глушен|spoof|jamm|dfu|mavlink|наведен|targeting|flight\s*control|debug|эксплойт|exploit/iu;
  const matchers = [
    ['sitl', /sitl|симуля|simulat|испытан|випробув|\btests?\b/iu],
    ['languages', /язык|мов|language/iu],
    ['history', /что нового|що нового|what.s new|истори|істор|изменен|змін|changelog|updates?|оновлен|обновлен|release notes/iu],
    ['versions', /верси|версі|versions?|4\.0|4\.7\.3|релиз|випуск/iu],
    ['about', /atlas|a\.t\.l\.a\.s|проект|проєкт|\bproject\b|ardup[lL]ane/iu]
  ];
  const $ = id => document.getElementById(id);
  const form = $('atlasGuideForm');
  const question = $('atlasGuideQuestion');
  const ask = $('atlasGuideAsk');
  const answer = $('atlasGuideAnswer');
  const topics = $('atlasGuideTopics');
  if (!form || !question || !ask || !answer || !topics) return;
  const presets = [...topics.querySelectorAll('[data-guide-topic]')];
  let last = '';
  const lang = () => {
    const id = document.documentElement.lang.split('-')[0];
    return Object.hasOwn(copies, id) ? id : 'ru';
  };
  const route = value => {
    const text = value.normalize('NFKC').trim().slice(0,300);
    if (blocked.test(text)) return 'deny';
    return matchers.find(([,rx]) => rx.test(text))?.[0] || 'unknown';
  };
  function show(topic) {
    last = topic;
    const c = copies[lang()];
    answer.textContent = Object.hasOwn(c.answers, topic) ? c.answers[topic] : c[topic] || c.unknown;
  }
  function update() {
    const c = copies[lang()];
    $('atlasGuideTitle').textContent = c.title;
    $('atlasGuideIntro').textContent = c.intro;
    $('atlasGuideLabel').textContent = c.label;
    question.placeholder = c.placeholder;
    ask.textContent = c.ask;
    topics.setAttribute('aria-label', c.examples);
    for (const button of presets) button.textContent = c.prompts[button.dataset.guideTopic];
    if (last) show(last);
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (question.value.trim()) show(route(question.value));
  });
  for (const button of presets) {
    button.addEventListener('click', () => show(button.dataset.guideTopic));
    button.disabled = false;
  }
  question.disabled = ask.disabled = false;
  window.addEventListener('atlas:languagechange', update);
  update();
})();
