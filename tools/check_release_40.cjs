'use strict';
// AI-assisted. The 4.0 state of the site: the changelog entry in RU/UK/EN (what changes, why it is better, where it is not, what no
// firmware can fix without GPS), its wiring, the current-release labels, the 4.0 answers of the FAQ and the two new NoAID parameters.
const assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm');
const read = p => fs.readFileSync(p, 'utf8');
const load = (p, key) => { const window = {}; vm.runInNewContext(read(p), { window }); return window[key]; };
const L = ['ru', 'uk', 'en'];

const r = load('data/changelog/4.0.js', 'AtlasRelease40');
assert.equal(r.version, '4.0'); assert.equal(r.id, 'release-4-0'); assert.equal(r.channel, 'GLOBAL UPDATE');
const titles = {
  ru: [/4\.0 коротко/, /NOAID_VMODEL/, /NOAID_TILT_REC/, /один IMU/, /запуск: стук и качание/, /серии бочек/, /После штопора/, /400 часов SITL/, /ложное смещение акселерометра/, /на что обратить внимание/, /остаётся оценкой без GPS/, /плагин.* \d+\.\d+\.\d+/i, /пяти поддерживаемых плат/, /Проверки 4\.0/],
  uk: [/4\.0 коротко/, /NOAID_VMODEL/, /NOAID_TILT_REC/, /один IMU/, /запуск: стукіт і хитання/, /серії бочок/, /Після штопора/, /400 годин SITL/, /хибне зміщення акселерометра/, /на що звернути увагу/, /лишається оцінкою без GPS/, /плагін.* \d+\.\d+\.\d+/i, /п’яти підтримуваних плат/, /Перевірки 4\.0/],
  en: [/4\.0 in short/, /NOAID_VMODEL/, /NOAID_TILT_REC/, /one IMU/, /launch: knocks and swinging/, /series of rolls/, /After a spin/, /400 hours of SITL/, /false accelerometer bias/, /what to keep in mind/, /stays an estimate without GPS/, /plugin \d+\.\d+\.\d+/i, /five supported boards/, /4\.0 checks/]
};
assert.equal(r.changes.length, titles.ru.length, 'fourteen entries: the filter changes, the two fixes of the 400-hour test, the test itself, the bias carried from GPS into NoAID, the caveats and the limits');
const texts = [];
for (const lang of L) {
  for (const label of ['baseLabel', 'modLabel', 'sourceLabel']) assert.ok(r[label][lang].length > 3, label + ' ' + lang);
  r.changes.forEach((c, i) => {
    assert.equal(c[lang].length, 3, 'entry ' + (i + 1) + ' ' + lang);
    assert.ok(c[lang].every(t => t.trim().length > 20));
    assert.match(c[lang][0], titles[lang][i], lang + ': title of entry ' + (i + 1));
    texts.push(...c[lang]);
  });
  texts.push(r.hint[lang], r.notice[lang].label, r.notice[lang].text);
  assert.match(r.hint[lang], /SITL/, lang + ': the hint states how the version was tested');
  assert.ok(({ ru: /ещё предстоит/, uk: /ще попереду/, en: /still pending/ })[lang].test(r.hint[lang]), lang + ': the hardware limit in the hint');
  assert.ok(/SITL/.test(r.notice[lang].label) && /MANUAL/.test(r.notice[lang].text), lang + ': the notice above the entries');
  const all = r.changes.map(c => c[lang].join(' ')).join(' ');
  for (const name of ['NOAID_VMODEL=0', 'NOAID_TILT_REC', 'NOAID_WIND', 'NOAID_SOFT_LAND', 'NOAID_SOFT_LCH', 'NOAID motion rejected', 'EKF3 lane switch', 'NOAID attitude recovered', 'NOAID heading recovered', 'MANUAL', 'FBWA', 'DCM', 'Pitot', 'SITL', 'SHA-256', '761', '421']) assert.ok(all.includes(name), lang + ': ' + name);
  // the 400-hour test: the numbers of the two fixes and of the test are quoted as measured (units: the horizon error in degrees ten seconds after a series, never "seconds")
  for (const needle of ['6,2°', '2,0°', '11,6°', '4,2°', '24,8°', '23,8°', '6,9°', '11,7°', '1,25°', '19,5°'].map(n => lang === 'en' ? n.replace(',', '.') : n)) assert.ok(all.includes(needle), lang + ': measured value ' + needle);
  assert.ok(!/6[.,]2\s*(?:с|s)(?![\p{L}\d])/u.test(all), lang + ': 6.2 is degrees, not seconds');
  assert.ok(!/{{[A-Z]+}}/.test(all), lang + ': no placeholder is left in the public text');
}
// the bias carried from GPS into NoAID: what happens, the SITL numbers' source, the advice to fly calmly, and the warning not to reset it
for (const [lang, reset] of [['ru', /не сбрасывайте/i], ['uk', /не скидайте/i], ['en', /do not reset/i]]) {
  const bias = r.changes[8][lang].join(' ');
  assert.ok(/XKF2\.AX/.test(bias) && /NoAID/.test(bias) && /SITL/.test(bias) && reset.test(bias), lang + ': the bias entry says what to do and what not to do');
  assert.ok(/Не сбрасывайте|Не скидайте|do not reset/i.test(r.revisionNotice[lang]) && /SITL/.test(r.revisionNotice[lang]), lang + ': the note under the release');
}
assert.equal(new Set(r.sources).size, r.sources.length);
for (const p of r.sources) assert.match(p, /^(ArduPlane|libraries)\/[\w/]+\.(cpp|h)$/);
for (const p of ['AP_NavEKF3_NoAidBodyModel.cpp', 'AP_NavEKF3_NoAidTiltGuard.cpp', 'AP_NavEKF3_NoAidLaneGuard.cpp', 'AP_NavEKF3_NoAidLaunch.h']) assert.ok(r.sources.includes('libraries/AP_NavEKF3/' + p), p);
// public wording: what changes and why in words, never thresholds, time windows, counts of samples or formulas, nothing about filter internals
for (const text of texts) {
  const t = text.split('Lucid H7 Wing 12S').join('Lucid H7 Wing');        // a board name, not a time
  assert.ok(!/generated|сгенерир|згенерова/i.test(t), 'no "generated" wording: ' + t.slice(0, 60));
  assert.ok(!/\b\d+(?:[.,]\d+)?\s*(?:с|сек|секунд\w*|s|sec|seconds?|ms|мс|м|m|метр\w*|metres?|meters?)(?![\p{L}\d])/iu.test(t), 'no threshold or time window: ' + t.slice(0, 80));
  assert.ok(!/порог|поріг|threshold|Joseph|Jacobian|ковариац|коваріац|covariance|Калман|Kalman/i.test(t), 'no filter internals: ' + t.slice(0, 80));
  assert.ok(!/[×]/.test(t), 'no formulas: ' + t.slice(0, 60));
}

// wiring: the data file loads before the renderer, the newest release is the first, the section opens from its link, the banner and the demonstration
const page = read('changelog.html'), log = read('js/site/changelog.js');
const scripts = [...page.matchAll(/<script src="([^"?]+)/g)].map(m => m[1]);
assert.ok(scripts.includes('data/changelog/4.0.js') && scripts.indexOf('data/changelog/4.0.js') < scripts.indexOf('js/site/changelog.js'), 'the 4.0 entry loads before the renderer');
assert.match(log, /const releases=\[window\.AtlasRelease40,/);
assert.match(log, /\|4-0\)/, '#release-4-0 opens its section');
assert.ok(page.includes('href="#release-4-0"') && page.includes('href="sitl-demo-40.html"') && log.includes('sitl-demo-40.html'), 'the banner links the section and the hour demonstration');
for (const t of ['Release 4.0 · Разработка', 'Release 4.0 · Розробка', 'Release 4.0 · Developed']) assert.ok(log.includes(t), t);
// the plugin version named in the changelog (the title of its entry and the line under the 4.0 header) is the one the site offers for download:
// a new plugin release has to update both, otherwise the changelog goes stale (it did, 1.15.0 against 1.18.4)
const offered = JSON.parse(read('data/skyline-panel.json')).version;
for (const lang of L) assert.equal(r.changes[11][lang][0].match(/\d+\.\d+\.\d+/)[0], offered, lang + ': the plugin entry names the version the site offers');
const introVersions = [...log.matchAll(/SkyLine LRS (?:plugin )?(\d+\.\d+\.\d+)/g)].map(m => m[1]);
assert.equal(introVersions.length, 3, 'the line under the 4.0 header names the plugin in three languages');
assert.ok(introVersions.every(v => v === offered), 'the line under the 4.0 header names the version the site offers: ' + introVersions.join(', ') + ' against ' + offered);
const home = read('index.html');
assert.ok(home.includes('css/release40.css') && home.includes('js/site/release40.js') && home.includes('href="sitl-demo-40.html"'), 'the home page announces 4.0');

// the current-release labels
const config = read('configurator.html'), code = read('js/configurator/configurator.js'), meta = read('js/site/page-meta.js'), i18n = read('js/site/i18n.js');
assert.match(config, /CONFIGURATOR 4\.0/); assert.ok(!/CONFIGURATOR (2\.0|3\.[01])|КОНФИГУРАТОР (2\.0|3\.[01])|КОНФІГУРАТОР (2\.0|3\.[01])/.test(config + code), 'no older configurator label');
assert.ok(code.includes("experimental:'КОНФІГУРАТОР 4.0'") && code.includes("experimental:'КОНФИГУРАТОР 4.0'") && code.includes("experimental:'CONFIGURATOR 4.0'"));
for (const t of ['Конфигуратор A.T.L.A.S. 4.0', 'Конфігуратор A.T.L.A.S. 4.0', 'Configurator A.T.L.A.S. 4.0', 'A.T.L.A.S. 4.0 is based on ArduPlane 4.7.3.']) assert.ok(meta.includes(t), t);
assert.ok(!/Release (2\.[012]|3\.[01])|конфигуратор (2\.[012]|3\.[01])|Configurator (2\.[012]|3\.[01])|Конфигуратор A\.T\.L\.A\.S\. (2\.[012]|3\.[01])/.test(meta), 'no older label in the page metadata');
for (const html of ['index.html', 'configurator.html', 'changelog.html', 'faq.html']) {
 const tag = ['index.html','changelog.html'].includes(html) ? 'audit-metadata-1' : 'release-4.0';
 assert.ok(read(html).includes('js/site/page-meta.js?v='+tag), 'metadata cache refreshed: ' + html);
}
for (const t of ['RELEASE 4.0 · A.T.L.A.S-G.L.O.B.A.L', 'Release <span>4.0</span>', 'Актуальная версия A.T.L.A.S. — 4.0', 'Release 4.0 A.T.L.A.S-G.L.O.B.A.L by Oleksandr']) assert.ok(home.includes(t), t);
assert.ok(!/Release (2\.[012]|3\.[01]) A\.T\.L\.A\.S-G|RELEASE (2\.[012]|3\.[01])/.test(home), 'the home page has no older current-release label');
assert.ok(home.includes('GPL-3.0-or-later'), 'the license name is untouched');
assert.ok(i18n.includes('Актуальная версия A.T.L.A.S. — 4.0') && i18n.includes('Core A.T.L.A.S. 4.0 features.') && !/Release (2\.[012]|3\.[01]) A\.T\.L\.A\.S-G/.test(i18n), 'translations follow the home page');
assert.ok(/faq\.js\?v=release-4\.0/.test(read('faq.html')) && /data\/faq-20\.js\?v=release-4\.0/.test(read('faq.html')) && /i18n\.js\?v=audit-accessibility-1/.test(home));
const catalog = JSON.parse(read('data/releases.json'));
assert.equal(catalog.project.latest_release, '4.0', 'the newest release is announced; a card stays "coming soon" until its HEX is published');
for (const v of ['3.0', '3.1', '4.0']) assert.equal(catalog.project.release_names[v], 'A.T.L.A.S-G.L.O.B.A.L', v);
// the cards of the boards (home page and configurator) describe the version that is chosen: every named release has its own text, and the text of a board names none
const latest = catalog.project.latest_release;
for (const board of catalog.boards) {
  // X25 MEGA and TBS Lucid were introduced in 3.1; do not fabricate prior release histories.
  const versions = ['cuav-x25-mega', 'tbs-lucid-h7-wing'].includes(board.id) ? ['3.1', latest] : Object.keys(catalog.project.release_names);
  for (const v of versions) for (const lang of L) assert.ok(board.version_descriptions?.[v]?.[lang]?.includes('Release ' + v), `${board.id}: a ${lang} text of release ${v}`);
  for (const key of ['description', 'description_uk', 'description_en']) assert.ok(board[key] && !/Release \d/.test(board[key]), `${board.id} ${key} names no release: it stands in for versions without a text`);
}
// the configurator without a board speaks of the newest release too
assert.ok(code.includes(`toast('A.T.L.A.S. Control Center · Release ${latest} A.T.L.A.S-G.L.O.B.A.L')`), 'the start message of the configurator');
assert.ok(read('js/configurator/dfu-ui.js').includes(`const ANNOUNCED_RELEASE='${latest}';`), 'the release announced as coming soon in the DFU list');

// the FAQ: the page names 4.0, and the two questions of 4.0 are answered in three languages
const faqScript = read('js/site/faq.js'), faqPage = read('faq.html');
assert.ok(faqPage.includes('RELEASE 4.0</p>') && !faqPage.includes('Release 3.1'), 'the FAQ page names 4.0');
for (const t of ['РУКОВОДСТВО / RELEASE 4.0', 'ПОСІБНИК / RELEASE 4.0', 'USER GUIDE / RELEASE 4.0', 'Актуальный релиз — A.T.L.A.S. 4.0', 'Актуальний реліз — A.T.L.A.S. 4.0', 'The current release is A.T.L.A.S. 4.0']) assert.ok(faqScript.includes(t), t);
const items = load('data/faq-20.js', 'AtlasFaq20');
for (const [id, parameter] of [['horizon-40', 'NOAID_VMODEL'], ['spin-40', 'NOAID_TILT_REC'], ['test400-40', 'NOAID_SOFT_LCH'], ['launch-40', 'NOAID_SOFT_LCH'], ['rolls-40', 'NOAID_VMODEL'], ['limits-40', 'NOAID_VMODEL']]) {
  const item = items.find(i => i.id === id);
  assert.ok(item, 'FAQ item ' + id);
  for (const lang of L) assert.ok(item[lang].length === 2 && (item[lang][0] + item[lang][1]).includes(parameter), id + ' ' + lang);
}
// the two new parameters on the NoAID parameter page: default 1, the three blocks, switching in flight
const params = load('data/noaid-parameters.js', 'AtlasNoaidParameters');
const rows = Object.values(params).flat();
for (const name of ['NOAID_VMODEL', 'NOAID_TILT_REC']) {
  const row = rows.find(e => e[0].split(' / ')[0] === name);
  assert.ok(row, 'parameter row ' + name);
  assert.match(row[1], /default 1/, name + ': the default');
  for (const [lang, column, words] of [['ru', 2, /в полёте|в воздухе/], ['uk', 3, /в польоті|в повітрі/], ['en', 4, /in flight|in the air/]]) assert.match(row[column], words, name + ' ' + lang);
}
console.log('PASS: 4.0 changelog in RU/UK/EN, its wiring, the current-release labels, the FAQ answers and the two new NoAID parameters.');
