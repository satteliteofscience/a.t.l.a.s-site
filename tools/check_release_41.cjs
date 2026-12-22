'use strict';
// AI-assisted. The 4.1 state of the site: the changelog entry in RU/UK/EN (the inertial system protection, its testing, its trade-offs),
// its wiring, the current-release labels, the home page block, the FAQ answers of 4.1, the configurator category and the plugin.
const assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm');
const read = p => fs.readFileSync(p, 'utf8');
const load = (p, key) => { const window = {}; vm.runInNewContext(read(p), { window }); return window[key]; };
const L = ['ru', 'uk', 'en'];
const VER = '4.1';

const r = load('data/changelog/4.1.js', 'AtlasRelease41');
assert.equal(r.version, VER); assert.equal(r.id, 'release-4-1'); assert.equal(r.channel, 'PROTECTION UPDATE');
const titles = {
  ru: [/4\.1 коротко/, /NOAID_PROT=44 вместо 40/, /компас сверяется с гироскопами/, /барометр/, /два IMU/, /Pitot/, /скорость по газу/, /зависший компас/, /Экспериментально/, /3000 часов SITL/, /Нюансы/, /Конфигуратор/, /SkyLine LRS \d+\.\d+\.\d+/, /шести плат.*Pixhawk 6X Pro/, /Проверки 4\.1/],
  uk: [/4\.1 коротко/, /NOAID_PROT=44 замість 40/, /компас звіряється з гіроскопами/, /барометр/, /два IMU/, /Піто/, /швидкість за газом/, /завислий компас/, /Експериментально/, /3000 годин SITL/, /Нюанси/, /Конфігуратор/, /SkyLine LRS \d+\.\d+\.\d+/, /шести плат.*Pixhawk 6X Pro/, /Перевірки 4\.1/],
  en: [/4\.1 in short/, /NOAID_PROT=44 instead of 40/, /compass is checked against the gyros/, /barometer/, /two IMUs/, /Pitot/, /speed from the throttle/, /frozen compass/, /Experimental/, /3000 hours of SITL/, /Nuances/, /Configurator/, /SkyLine LRS plugin \d+\.\d+\.\d+/, /six boards.*Pixhawk 6X Pro/, /Checks of 4\.1/]
};
assert.equal(r.changes.length, titles.ru.length, 'fifteen entries');
const texts = [];
for (const lang of L) {
  for (const label of ['baseLabel', 'modLabel', 'sourceLabel']) assert.ok(r[label][lang].length > 3, label + ' ' + lang);
  r.changes.forEach((c, i) => {
    assert.equal(c[lang].length, 3, 'entry ' + (i + 1) + ' ' + lang);
    assert.ok(c[lang].every(t => t.trim().length > 20));
    assert.match(c[lang][0], titles[lang][i], lang + ': title of entry ' + (i + 1));
    texts.push(...c[lang]);
  });
  texts.push(r.hint[lang], r.notice[lang].label, r.notice[lang].text, r.revisionNotice[lang]);
  assert.match(r.hint[lang], /SITL/);
  assert.ok(({ ru: /ещё предстоит/, uk: /ще попереду/, en: /still pending/ })[lang].test(r.hint[lang]), lang + ': the hardware limit in the hint');
  assert.ok(/SITL/.test(r.notice[lang].label) && /MANUAL/.test(r.notice[lang].text), lang + ': the notice above the entries');
  // the SITL hours: 3445 in the run records of 22.12.2026, 3099 without exact repeats (intermediate builds and 4.0 for comparison included), Astra 6.3 besides
  for (const t of [r.hint[lang], r.notice[lang].text, r.changes[9][lang].join(' '), r.changes[14][lang].join(' ')]) assert.ok(/3000/.test(t) && /Astra 6\.3/.test(t), lang + ': 3000 hours with Astra 6.3: ' + t.slice(0, 60));
  const all = r.changes.map(c => c[lang].join(' ')).join(' ');
  for (const name of ['NOAID_PROT', 'NOAID_SPDEST', 'NOAID_MWATCH', 'NOAID_PWATCH', 'NOAID_TRIM_THR', 'NOAID_TRIM_PTCH', 'NOAID_PROT=0', 'BAROx_WCF_ENABLE', 'RCx_OPTION 106', 'NoAID preferred IMU', 'MATEK', 'MANUAL', 'DISARM', 'DFU', 'Holybro Pixhawk 6X Pro', 'SITL'])
    assert.ok(all.includes(name), lang + ': ' + name);
  // the honest trade-offs are said, not hidden
  for (const re of ({ ru: [/позже/, /оба IMU|обоих IMU/, /рыскания/, /масштаба/, /без сообщения/], uk: [/пізніше/, /обидва IMU|обох IMU/, /рискання/, /масштабу/, /без повідомлення/], en: [/later/, /both IMUs/, /yaw axis/, /scale error/, /without a message/] })[lang])
    assert.match(all, re, lang + ': trade-off ' + re);
  assert.ok(!/XX|{{[A-Z]+}}/.test(all + r.hint[lang]), lang + ': no placeholder is left in the public text');
}
assert.equal(new Set(r.sources).size, r.sources.length);
for (const p of r.sources) assert.match(p, /^(ArduPlane|libraries)\/[\w/]+\.(cpp|h)$/);
for (const p of ['libraries/AP_NavEKF3/AP_NavEKF3_NoAidProtect.cpp', 'libraries/AP_NavEKF3/AP_NavEKF3_NoAidLaneGuard.cpp', 'ArduPlane/atlas_pitot_watch.cpp', 'ArduPlane/atlas_speed_estimate.cpp']) assert.ok(r.sources.includes(p), p);
// public wording: never thresholds, time windows, formulas or filter internals
for (const text of texts) {
  const t = text.split('Lucid H7 Wing 12S').join('Lucid H7 Wing');
  assert.ok(!/\b\d+(?:[.,]\d+)?\s*(?:с|сек|секунд\w*|s|sec|seconds?|ms|мс|м|m|метр\w*|metres?|meters?)(?![\p{L}\d])/iu.test(t), 'no threshold or time window: ' + t.slice(0, 80));
  assert.ok(!/порог|поріг|threshold|Joseph|Jacobian|ковариац|коваріац|covariance|Калман|Kalman/i.test(t), 'no filter internals: ' + t.slice(0, 80));
  assert.ok(!/[×]/.test(t), 'no formulas: ' + t.slice(0, 60));
}

// wiring: 4.1 loads before 4.0 and the renderer, is the first release, opens from its link, has the newest banner; 4.0 moves to the earlier demonstrations
const page = read('changelog.html'), log = read('js/site/changelog.js');
const scripts = [...page.matchAll(/<script src="([^"?]+)/g)].map(m => m[1]);
assert.ok(scripts.indexOf('data/changelog/4.1.js') >= 0 && scripts.indexOf('data/changelog/4.1.js') < scripts.indexOf('js/site/changelog.js'), 'the 4.1 entry loads before the renderer');
assert.match(log, /const releases=\[window\.AtlasRelease41,window\.AtlasRelease40,/);
assert.match(log, /\|4-\[01\]\)/, '#release-4-1 opens its section');
assert.ok(page.indexOf('id="ch41Title"') >= 0 && page.indexOf('id="ch41Title"') < page.indexOf('ch-legacy-intro'), 'the 4.1 banner is the newest, above the earlier demonstrations');
assert.ok(page.includes('href="#release-4-1"') && page.includes('href="sitl-demo-41.html"') && page.includes('href="noaid-parameters.html#noaid_prot"'), 'the banner links the section, the hour and the parameters');
assert.ok(log.includes("release.version==='4.1'") && log.includes("demo.href='sitl-demo-41.html'") && log.includes("params.href='noaid-parameters.html#noaid_prot'"));
for (const t of ['изменения 4.1 относительно 4.0', 'зміни 4.1 відносно 4.0', 'changes 4.1 compared with 4.0', 'Release 4.1 · Разработка', 'Release 4.1 · Розробка', 'Release 4.1 · Developed', 'Предыдущие демонстрации · 4.0 /']) assert.ok(log.includes(t), t);
// the plugin named in the changelog and under the 4.1 header is the one the site offers
const offered = JSON.parse(read('data/skyline-panel.json')).version;
for (const lang of L) assert.equal(r.changes[12][lang][0].match(/\d+\.\d+\.\d+/)[0], offered, lang + ': the plugin entry names the version the site offers');
const banner41 = log.slice(log.indexOf("$('ch41Intro')"), log.indexOf("$('ch41Warn')"));
const introVersions = [...banner41.matchAll(/SkyLine LRS (?:plugin )?(\d+\.\d+\.\d+)/g)].map(m => m[1]);
assert.equal(introVersions.length, 3, 'the line under the 4.1 header names the plugin in three languages');
assert.ok(introVersions.every(v => v === offered), 'the 4.1 header names the version the site offers');

// the home page: the 4.1 block, its boards (six), its numbers and the current-release labels
const home = read('index.html'), i18n = read('js/site/i18n.js');
const block = home.slice(home.indexOf('<section class="r40" id="update-4-1"'), home.indexOf('</section>', home.indexOf('id="update-4-1"')));
assert.ok(block.includes('data-release="4.1"') && block.includes('ЗАЩИТА ИНЕРЦИАЛЬНОЙ СИСТЕМЫ') && block.includes('<b>4.1</b>'), 'the 4.1 block on the home page');
assert.ok(!/XX/.test(block), 'the numbers of the block are filled in');
assert.ok(/3000 часов/.test(block) && /Astra 6\.3/.test(block), 'the block states the 3000 SITL hours with Astra 6.3');
const boards = [...block.matchAll(/data-r40-board="([^"]+)"/g)].map(m => m[1]);
assert.deepEqual(boards.sort(), ['cube-orange-plus', 'cuav-x25-mega', 'holybro-pixhawk-6x-pro', 'matek-h743-wing-v3', 'tbs-lucid-h7-wing', 'uni-ic743-mini'].sort());
for (const href of ['href="changelog.html#release-4-1"', 'href="sitl-demo-41.html"', 'href="noaid-parameters.html#noaid_prot"', 'href="#downloads"']) assert.ok(block.includes(href), href);
// every Russian text of the block has its Ukrainian and English translation
for (const t of ['ЗАЩИТА ИНЕРЦИАЛЬНОЙ СИСТЕМЫ', 'ПЛАТФОРМЫ 4.1', 'Скачать обновление 4.1', 'Час без GPS: 4.0 и 4.1 ↗']) assert.ok(i18n.split(JSON.stringify(t) + ':').length === 3, 'uk and en translations: ' + t);
assert.ok(read('js/site/app.js').includes("document.querySelector('.r40[data-release]')?.dataset.release"), 'the board marks follow the release of the block');
assert.ok(read('js/site/release40.js').includes('fillText(releaseText'), 'the burst draws the release of the block');
for (const t of ['RELEASE 4.1 · A.T.L.A.S-G.L.O.B.A.L', 'Release <span>4.1</span>', 'Актуальная версия A.T.L.A.S. — 4.1', 'Release 4.1 A.T.L.A.S-G.L.O.B.A.L by Oleksandr', 'Основные возможности A.T.L.A.S. 4.1.', 'для шести плат', '<title>Конфигуратор A.T.L.A.S. 4.1 — ArduPlane 4.7.3</title>']) assert.ok(home.includes(t), t);
assert.ok(!/Release (2\.[012]|3\.[01]|4\.0) A\.T\.L\.A\.S-G|RELEASE (2\.[012]|3\.[01]|4\.0)|Release <span>4\.0<|A\.T\.L\.A\.S\. 4\.0 на базе/.test(home), 'the home page has no older current-release label');
assert.ok(home.includes('GPL-3.0-or-later'), 'the license name is untouched');
assert.ok(i18n.includes('Актуальная версия A.T.L.A.S. — 4.1') && i18n.includes('Core A.T.L.A.S. 4.1 features.') && i18n.includes('six boards'), 'translations follow the home page');

// configurator, metadata, catalogue, DFU list, FAQ labels
const config = read('configurator.html'), code = read('js/configurator/configurator.js'), meta = read('js/site/page-meta.js');
assert.match(config, /CONFIGURATOR 4\.1/); assert.ok(!/CONFIGURATOR (2\.0|3\.[01]|4\.0)|КОНФИГУРАТОР (2\.0|3\.[01]|4\.0)|КОНФІГУРАТОР (2\.0|3\.[01]|4\.0)/.test(config + code), 'no older configurator label');
for (const t of ['Конфигуратор A.T.L.A.S. 4.1', 'Конфігуратор A.T.L.A.S. 4.1', 'Configurator A.T.L.A.S. 4.1', 'A.T.L.A.S. 4.1 is based on ArduPlane 4.7.3.', 'Актуальный релиз 4.1']) assert.ok(meta.includes(t), t);
assert.ok(!/4\.0/.test(meta), 'no 4.0 label in the page metadata');
for (const html of ['index.html', 'configurator.html', 'changelog.html', 'faq.html']) assert.ok(read(html).includes('js/site/page-meta.js?v=') && !read(html).includes('page-meta.js?v=release-4.0'), 'metadata cache refreshed: ' + html);
const catalog = JSON.parse(read('data/releases.json'));
assert.equal(catalog.project.latest_release, VER, 'the newest release is announced; a card stays "coming soon" until its HEX is published');
assert.equal(catalog.project.release_names[VER], 'A.T.L.A.S-G.L.O.B.A.L');
for (const board of catalog.boards) for (const lang of L) {
  const text = board.version_descriptions?.[VER]?.[lang];
  assert.ok(text && text.includes('Release ' + VER) && text.includes('NOAID_PROT=44') && /3000/.test(text), `${board.id}: a ${lang} text of release ${VER}`);
}
assert.ok(code.includes(`toast('A.T.L.A.S. Control Center · Release ${VER} A.T.L.A.S-G.L.O.B.A.L')`));
assert.ok(read('js/configurator/dfu-ui.js').includes(`const ANNOUNCED_RELEASE='${VER}';`));
// the configurator category "NoAID protection" with the recommended values of the MATEK 4.1 file
for (const [name, rec] of [['NOAID_PROT', 44], ['NOAID_SPDEST', 1], ['NOAID_MWATCH', 0], ['NOAID_PWATCH', 7], ['NOAID_TRIM_THR', 0], ['NOAID_TRIM_PTCH', 0]])
  assert.ok(code.includes(`{key:'${name}',group:'noaid',rec:${rec},desc:[`), name + ': in the NoAID protection category, recommended ' + rec);
assert.ok(config.includes('data-group="noaid" data-t="noaidProt"'), 'the category button');

const faqScript = read('js/site/faq.js'), faqPage = read('faq.html');
assert.ok(faqPage.includes('RELEASE 4.1</p>') && !faqPage.includes('RELEASE 4.0</p>'), 'the FAQ page names 4.1');
for (const t of ['РУКОВОДСТВО / RELEASE 4.1', 'ПОСІБНИК / RELEASE 4.1', 'USER GUIDE / RELEASE 4.1', 'Актуальный релиз — A.T.L.A.S. 4.1', 'Актуальний реліз — A.T.L.A.S. 4.1', 'The current release is A.T.L.A.S. 4.1']) assert.ok(faqScript.includes(t), t);
const items = load('data/faq-20.js', 'AtlasFaq20');
for (const [id, needle] of [['release-20', /3000/], ['protect-41', /NOAID_PROT=44/], ['profile44-41', /NOAID_PROT=44[^]*TRIM_THROTTLE/], ['baro-41', /check height/], ['test700-41', /3000/], ['limits-41', /NOAID_PROT=0/], ['install-20', /4\.1/]]) {
  const item = items.find(i => i.id === id);
  assert.ok(item, 'FAQ item ' + id);
  for (const lang of L) assert.ok(item[lang].length === 2 && needle.test(item[lang][0] + item[lang][1]), id + ' ' + lang);
}
for (const id of ['release-20', 'test700-41']) for (const lang of L) assert.match(items.find(i => i.id === id)[lang][1], /Astra 6\.3/, id + ' ' + lang + ': Astra 6.3');
console.log('PASS: 4.1 changelog in RU/UK/EN, its wiring, the home page block, the current-release labels, the configurator category and the FAQ answers.');
