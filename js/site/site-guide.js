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
  const blocked = /прошив|firmware|(?:^|[^a-z])pin(?:[^a-z]|$)|пін|пин[- ]?код|исходник|исходн.{0,6} код|вихідн.{0,6} код|source\s*code|\bcodes?\b|(?:^|[^\p{L}])код(?:ы|ом|а|ів|у|и)?(?=$|[^\p{L}])|серійн.{0,4} ключ|api\s*key|ключ.{0,4} доступ|ключ.{0,4} доступу|access\s*key|парол|password|token|токен|secret|скача|завантаж|download|binary|\.hex\b|\.bin\b|файл|\bfiles?\b|инструкц|інструкц|параметр|налад|обход|bypass|перехват|перехоп|intercept|глушен|spoof|jamm|dfu|mavlink|наведен|targeting|flight\s*control|debug|эксплойт|exploit/iu;
  // A local multilingual nearest-example classifier. Answers are separate from the model.
  const examples = {
    about: [
      'что это за проект атлас', 'в чем идея проекта и для чего он нужен', 'это официальный релиз ardupilot или независимый проект', 'что за штука этот atlas',
      'що це за проєкт і для чого він', 'це офіційний реліз ардупілота чи незалежний проєкт',
      'what is this project about', 'is this official ardupilot or an independent project'
    ],
    versions: [
      'почему у одного проекта два разных номера', 'чем отличается 4.0 от 4.7.3', 'на чем основан атлас', 'какая версия взята за основу',
      'чому тут два різні номери', 'на чому базується проєкт', 'що означають ці версії',
      'why are there two different numbers', 'which upstream release is it based on', 'what do 4.0 and 4.7.3 mean'
    ],
    history: [
      'где почитать что менялось от выпуска к выпуску', 'что нового в последнем релизе', 'что было раньше и что добавили', 'где список изменений',
      'де почитати що змінилось між випусками', 'що нового в останньому випуску',
      'where can i catch up on what changed between releases', 'where are the release notes and changelog', 'what is new compared with the previous update'
    ],
    sitl: [
      'это проверяли на настоящем самолете или в компьютере', 'это цифры из симулятора или из полета', 'что значит sitl и что показали испытания', 'что означают результаты испытаний',
      'це вже перевіряли поза симулятором', 'це дані з моделі чи з реального польоту', 'що означає sitl',
      'were those numbers measured in the air or in a simulator', 'is this from a real aircraft or a simulated model', 'what do the simulation results mean'
    ],
    languages: [
      'а можно по украински', 'как читать сайт на английском', 'где выбрать язык интерфейса', 'есть ли русская версия страницы',
      'де перемкнути мову сторінки', 'можна читати українською',
      'can i see the page in english', 'where is the language switch', 'can i read it in ukrainian'
    ]
  };
  // Map different expressions and word forms to concepts shared across RU, UK and EN.
  const concepts = {
    brand: /\b(?:atlas|a t l a s|ardupilot|arduplane)\b|атлас|ардуп[ліип]+[оіи]т|ардуплейн|про[еє]кт/iu,
    identity: /что такое|що таке|что это|что за|що це|що за|что собой|расскаж|розкаж|what is|what are you|tell me about|what kind/iu,
    purpose: /для чего|навіщо|для чого|в чем идея|зачем|what .* for|purpose|about this|what does .* do/iu,
    official: /официал|офіційн|official|независим|незалеж|independent|проект команды|прошл.*команд/iu,
    numbers: /два|две|дві|двох|\btwo\b|номер|цифр|numbers?|digits?/iu,
    version: /верси|версі|4[.]0|4[.]7[.]3|\bversions?\b|\breleases?\b|релиз|випуск/iu,
    base: /баз[еаиу]|базує|основ|upstream|based on|foundation|forked from|stock/iu,
    contrast: /отлича|отличи|разниц|разн|різн|відмін|чем.*от|difference|differ|compared|versus/iu,
    history: /истори|істор|changelog|release notes|список измен|перелік змін|catch up|журнал|архив новост/iu,
    delta: /что нового|що нового|що зміни|что .* ?менял|измени|змінил|зміню|изменен|поменял|добавил|оновлен|обновлен|what.s new|what changed|\bupdates?\b|added|between releases|latest/iu,
    before: /до (?:версии |версії )?\d|прошл|прежн|предыдущ|раньше|раніш|поперед|previous|earlier|before/iu,
    sim: /\bsitl\b|симуля|тренаж|в компьютере|в комп.ютері|simulat|virtual model|software model/iu,
    real: /настоящ.*самол|реальн|наживо|вживую|справжн|натурн|на борту|в небе|в воздухе|поза симулятором|на полі|в польоті|flight test|in the air|real aircraft|real flight|bench/iu,
    evidence: /результат|замер|цифр|доказ|провер|випроб|перевір|испыт|\btests?\b|\btested\b|results?|measur|evidence|evaluat/iu,
    locale: /язык|мов[ауиюні]|language|locale|локализ|переклад|translation/iu,
    langname: /украин|україн|русск|російсь|англий|англій|англоязыч|англомов|украиномов|\bukrainian\b|\benglish\b|\brussian\b|\beng\b|\buk\b|\bua\b/iu,
    switch: /переключ|перемк|смен|змін|выбрат|обрат|читать|читати|view|switch|toggle|read|select|choose/iu
  };
  const anchors = {
    about: ['identity','purpose','official'],
    versions: ['base','version','numbers','contrast'],
    history: ['history','delta','before'],
    sitl: ['sim','real','evidence'],
    languages: ['locale','langname']
  };
  const emptyWords = new Set('а и в на за по о об с у из или ли не это що це та або чи де в з у в як the a an and or of on in i to can is was were me it for from do does this that how what all there'.split(' '));
  function embed(value) {
    const normal = String(value).slice(0,300).normalize('NFKC').toLowerCase().replace(/ё/g,'е')
      .replace(/a\s*\.\s*t\s*\.\s*l\s*\.\s*a\s*\.\s*s\.?/g,'atlas').replace(/\bin plain (?:english|language)\b/g,' ').replace(/[-‘’']/g,' ');
    const vector = new Map(), seen = new Set();
    for (const [key, rx] of Object.entries(concepts)) {
      if (rx.test(normal)) {
        seen.add(key);
        vector.set('c:'+key, ['brand','switch','numbers','contrast','evidence','before','identity'].includes(key) ? 1.45 : 3);
      }
    }
    for (const word of (normal.match(/[\p{L}\p{N}]+/gu)||[])) {
      if (emptyWords.has(word) || word.length<3) continue;
      vector.set('w:'+word, .55);
      if (word.length>=4) for (let i=0;i<=word.length-3;i++) vector.set('g:'+word.slice(i,i+3), .22);
    }
    const norm = Math.hypot(...vector.values()) || 1;
    return {vector,norm,seen,normal};
  }
  const profiles = Object.entries(examples).map(([topic,rows])=>[topic, rows.map(embed)]);
  function cos(a,b) {
    let dot=0;
    for (const [key,value] of a.vector) dot+=value*(b.vector.get(key)||0);
    return dot/(a.norm*b.norm);
  }
  function infer(value) {
    const q=embed(value);
    if (!q.seen.size || /when will|release date|eta\b|когда .*?(?:выйд|следующ|новая)|коли .*?(?:вийд|наступн|новий)/iu.test(q.normal)) return 'unknown';
    const ranked=profiles.flatMap(([topic,rows])=>{
      const hits=anchors[topic].filter(k=>q.seen.has(k));
      if (!hits.length) return [];
      if (topic==='about' && !q.seen.has('brand') && !q.seen.has('official') && !/^(что это|що це|what is this)\W*$/iu.test(q.normal)) return [];
      if (topic==='versions' && hits.every(k=>k==='contrast'||k==='numbers') && hits.length<2) return [];
      if (topic==='sitl' && hits.length===1 && hits[0]==='evidence') return [];
      const near=rows.map(row=>cos(q,row)).sort((a,b)=>b-a);
      let score=near[0]*.8+near[1]*.2+Math.min(hits.length,2)*.09;
      if (topic==='languages' && (q.seen.has('locale')||q.seen.has('langname'))) score+=.16;
      if (topic==='versions' && q.seen.has('base')) score+=.16;
      if (topic==='sitl' && (q.seen.has('sim')||q.seen.has('real'))) score+=.13;
      if (topic==='history' && (q.seen.has('history')||q.seen.has('delta'))) score+=.13;
      if (topic==='history' && q.seen.has('before') && /почит|читат|read|see|find|зібр|собра|listed/iu.test(q.normal)) score+=.34;
      return [[topic,score]];
    }).sort((a,b)=>b[1]-a[1]);
    if (!ranked.length || ranked[0][1]<.43 || (ranked[1]&&ranked[0][1]-ranked[1][1]<.085)) return 'unknown';
    return ranked[0][0];
  }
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
    if (/настро|налаш|configur|setup/iu.test(text) && !/язык|мов[ауиюні]|language|locale/iu.test(text)) return 'deny';
    return infer(text);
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
